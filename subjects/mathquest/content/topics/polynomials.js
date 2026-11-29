// Polynomial division, remainder and factor theorems (0606 Additional Mathematics section 3: 3.1 remainder and
// factor theorems, 3.2 find factors of polynomials, 3.3 solve cubic equations). Cubics are first split into a
// linear factor times a quadratic, "by observation or by algebraic long division" (matching coefficients is used
// here, which is the same job). Sketching cubic graphs (4.4) is left to the curve-sketching topics.
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers (coefficients are always listed highest power first)
// ---------------------------------------------------------------------------------------------------
/** A number ready to be multiplied: −3 → (−3). */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Value of the polynomial with coefficients cs at x (Horner). */
const evalP = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
/** Multiply the polynomial cs by (a x + b). */
const times = (cs, a, b) => {
  const out = new Array(cs.length + 1).fill(0);
  cs.forEach((c, i) => { out[i] += a * c; out[i + 1] += b * c; });
  return out;
};
/** Monic-or-not polynomial with the given roots. */
const fromRoots = (rs, lead = 1) => rs.reduce((cs, r) => times(cs, 1, -r), [lead]);
/** Quotient of cs by (x − r), assuming the remainder is zero (synthetic division). */
const quotient = (cs, r) => {
  const q = [cs[0]];
  for (let i = 1; i < cs.length - 1; i++) q.push(cs[i] + r * q[i - 1]);
  return q;
};
const F = cs => tex.poly(cs, 'x');
/** The bracket (x − r) as TeX, e.g. (x+3) for r = −3. */
const lin = r => `(x${tex.signed(-r)})`;
const linPlain = r => `(${plain.poly([1, -r], 'x')})`;
/** Join pieces [{neg, s}] as "a + b - c". */
const joinSigned = items => items.map((it, i) => (i === 0 ? (it.neg ? '-' : '') : (it.neg ? ' - ' : ' + ')) + it.s).join('');
/** f evaluated by substituting xs (TeX string, bracketed if negative): 2 \times (-3)^{3} - ... */
const subst = (cs, xs) => {
  const N = cs.length - 1;
  return joinSigned(cs.map((k, i) => ({k, p: N - i})).filter(o => o.k !== 0).map(({k, p}) => {
    const mag = Math.abs(k);
    const xp = p === 0 ? '' : p === 1 ? xs : `${xs}^{${p}}`;
    const s = p === 0 ? `${mag}` : mag === 1 ? xp : `${mag} \\times ${xp}`;
    return {neg: k < 0, s};
  }));
};
/** The same terms with each power worked out (integer x). */
const termValues = (cs, x) => {
  const N = cs.length - 1;
  return joinSigned(cs.map((k, i) => k * x ** (N - i)).filter(v => v !== 0).map(v => ({neg: v < 0, s: tex.num(Math.abs(v))})));
};
/** Terms at x = n/d as fractions. */
const termFracs = (cs, n, d) => {
  const N = cs.length - 1;
  return joinSigned(cs.map((k, i) => ({v: k * n ** (N - i), den: d ** (N - i)})).filter(o => o.v !== 0)
    .map(o => ({neg: o.v < 0, s: tex.frac(Math.abs(o.v), o.den)})));
};
const fracSum = (cs, n, d) => {
  const N = cs.length - 1;
  return {num: cs.reduce((s, k, i) => s + k * n ** (N - i) * d ** i, 0), den: d ** N};
};
/** Divisor text for (a x + b). */
const divTex = (a, b) => `(${tex.poly([a, b], 'x')})`;
const NAMES = ['f', 'p', 'g'];

// A static figure: the graph of a cubic with its axes.
const cubicFig = (expr, view) => ({view, axes: true, grid: true, items: [{fn: expr, color: 'blue'}]});

export default {
  id: 'polynomials',
  title: 'Remainder and factor theorems',
  unit: 'polynomials',
  tier: 'additional',
  requires: ['quadratics', 'algebra-fractions'],
  syllabus: {'0606': ['3.1', '3.2', '3.3']},
  summary: 'Find remainders without dividing, use the factor theorem, factorise cubics and solve cubic equations.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Factorising a cubic is how you find where its graph crosses the axis, and solving cubic equations turns up in volumes, motion and design. The remainder and factor theorems let you test a factor in seconds, with no long division at all.',
    sections: [
      {
        title: 'The remainder theorem',
        body: [
          'Divide $17$ by $5$ and you get $3$ remainder $2$, which we write as $17 = 5 \\times 3 + 2$. Polynomials divide in exactly the same way: dividing $f(x)$ by $(x - a)$ gives a **quotient** $Q(x)$ and a **remainder** $R$, so $f(x) = (x - a)Q(x) + R$.',
          'Now put $x = a$. The bracket $(x - a)$ becomes $0$, so the whole first part disappears and $f(a) = R$. **The remainder is just $f(a)$.** For example, if $f(x) = x^3 - 4x^2 + 2x + 5$ is divided by $(x - 3)$, the remainder is $f(3) = 27 - 36 + 6 + 5 = 2$.',
          'For a divisor such as $(x + 1)$ or $(2x - 1)$, substitute the value that makes the divisor **zero**: $x = -1$ for $(x + 1)$, and $x = \\tfrac{1}{2}$ for $(2x - 1)$.'
        ],
        formula: '\\text{Remainder when } f(x) \\text{ is divided by } (ax + b) = f\\left(-\\tfrac{b}{a}\\right)',
        tip: 'Ask "what value of $x$ makes the divisor zero?" and substitute that. $(x + 2)$ means $x = -2$, never $x = 2$.'
      },
      {
        title: 'The factor theorem',
        body: [
          'If the remainder is $0$, the division is exact and the divisor is a **factor**. So $(x - a)$ is a factor of $f(x)$ exactly when $f(a) = 0$.',
          'To find a factor of a cubic, try small whole numbers that divide the constant term: $\\pm 1, \\pm 2, \\pm 3, \\ldots$. The first one that gives $f(x) = 0$ is a root, and $(x - \\text{root})$ is a factor.',
          'Geometrically, $f(a) = 0$ means the graph of $y = f(x)$ passes through $(a, 0)$: it crosses the $x$-axis at $x = a$.'
        ],
        formula: 'f(a) = 0 \\iff (x - a) \\text{ is a factor of } f(x)',
        tip: 'A factor $(x - 3)$ gives the root $x = +3$; a factor $(x + 3)$ gives the root $x = -3$. The sign flips.'
      },
      {
        title: 'Factorising and solving a cubic',
        body: [
          'Once you know one factor, write the cubic as that factor times a quadratic with unknown coefficients, such as $(x - 1)(x^2 + ax + b)$. Multiply out, then **match coefficients** of $x^2$, $x$ and the constant. (Long division gives the same quadratic.)',
          'Factorise the quadratic, and you have three linear factors. To solve $f(x) = 0$, set each bracket equal to zero.',
          'Examiners also give you unknown coefficients: "$(x - 2)$ is a factor and the remainder on dividing by $(x + 1)$ is $-6$". Each condition is one equation in the unknowns, so two conditions give two simultaneous equations.'
        ],
        formula: 'f(x) = (x - a)(x - b)(x - c) \\;\\Rightarrow\\; x = a,\\; b,\\; c',
        tip: 'Check your quadratic: the constant in the linear bracket times the constant in the quadratic must equal the cubic\'s constant (here $(-1) \\times (-8) = 8$).'
      }
    ],
    keyFacts: [
      {label: 'Remainder theorem', tex: '\\text{remainder of } f(x) \\div (x - a) \\text{ is } f(a)'},
      {label: 'Divisor $ax + b$', tex: '\\text{remainder of } f(x) \\div (ax + b) \\text{ is } f\\left(-\\tfrac{b}{a}\\right)'},
      {label: 'Factor theorem', tex: 'f(a) = 0 \\iff (x - a) \\text{ is a factor}'},
      {label: 'Division statement', tex: 'f(x) = (x - a)Q(x) + R'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Finding a remainder by substitution',
      level: 1,
      question: 'Find the remainder when $f(x) = x^3 - 4x^2 + 2x + 5$ is divided by (a) $(x - 3)$, (b) $(x + 1)$.',
      steps: [
        {text: 'By the remainder theorem, the remainder on dividing by $(x - 3)$ is $f(3)$, because $(x - 3)$ is zero when $x = 3$.'},
        {text: 'Substitute $x = 3$, working out each power carefully.', tex: 'f(3) = 3^3 - 4(3)^2 + 2(3) + 5 = 27 - 36 + 6 + 5 = 2'},
        {text: 'For (b), $(x + 1)$ is zero when $x = -1$, so we need $f(-1)$. Bracket the negative number so every sign is right.', tex: 'f(-1) = (-1)^3 - 4(-1)^2 + 2(-1) + 5 = -1 - 4 - 2 + 5 = -2'},
        {text: 'Neither remainder is zero, so neither bracket is a factor.'}
      ],
      answer: '(a) $2$  (b) $-2$'
    },
    {
      title: 'Factorising a cubic',
      level: 2,
      question: 'Show that $(x - 1)$ is a factor of $f(x) = x^3 + x^2 - 10x + 8$, and hence factorise $f(x)$ completely.',
      steps: [
        {text: 'To show a bracket is a factor, show that the remainder is zero. The divisor is zero at $x = 1$.', tex: 'f(1) = 1 + 1 - 10 + 8 = 0'},
        {text: 'The remainder is $0$, so by the factor theorem $(x - 1)$ is a factor. The other factor is a quadratic with unknown coefficients.', tex: 'x^3 + x^2 - 10x + 8 = (x - 1)(x^2 + ax + b)'},
        {text: 'Multiply out the right-hand side so we can compare it with the left.', tex: '(x - 1)(x^2 + ax + b) = x^3 + (a - 1)x^2 + (b - a)x - b'},
        {text: 'Match the $x^2$ terms: $a - 1 = 1$, so $a = 2$. Match the $x$ terms: $b - a = -10$, so $b = -8$. The constant term checks: $-b = 8$.'},
        {text: 'The quadratic $x^2 + 2x - 8$ factorises into two brackets multiplying to $-8$ and adding to $2$.', tex: 'x^2 + 2x - 8 = (x + 4)(x - 2)'},
        {text: 'Put all three factors together. As a check, they give roots $1$, $-4$ and $2$, where the graph crosses the axis.', tex: 'f(x) = (x - 1)(x + 4)(x - 2)'}
      ],
      answer: '$f(x) = (x - 1)(x + 4)(x - 2)$'
    },
    {
      title: 'Unknown coefficients and a cubic equation',
      level: 3,
      question: 'The polynomial $f(x) = x^3 + ax^2 + bx - 12$ has a factor $(x - 2)$ and leaves a remainder of $-6$ when divided by $(x + 1)$. Find $a$ and $b$, and then solve $f(x) = 0$.',
      steps: [
        {text: 'A factor $(x - 2)$ means $f(2) = 0$. Substituting $x = 2$ gives an equation in $a$ and $b$.', tex: '8 + 4a + 2b - 12 = 0 \\;\\Rightarrow\\; 2a + b = 2'},
        {text: 'A remainder of $-6$ on dividing by $(x + 1)$ means $f(-1) = -6$, because $(x + 1)$ is zero at $x = -1$.', tex: '-1 + a - b - 12 = -6 \\;\\Rightarrow\\; a - b = 7'},
        {text: 'Add the two equations: the $b$ terms cancel, which is the quickest way to eliminate.', tex: '3a = 9 \\;\\Rightarrow\\; a = 3, \\quad b = 2 - 6 = -4'},
        {text: 'Now $f(x) = x^3 + 3x^2 - 4x - 12$. We know $(x - 2)$ is a factor, so write $f(x) = (x - 2)(x^2 + px + q)$ and match coefficients: $p - 2 = 3$ gives $p = 5$, and $-2q = -12$ gives $q = 6$.', tex: 'f(x) = (x - 2)(x^2 + 5x + 6) = (x - 2)(x + 2)(x + 3)'},
        {text: 'Set each bracket to zero to solve $f(x) = 0$.', tex: 'x = 2, \\quad x = -2, \\quad x = -3'}
      ],
      answer: '$a = 3$, $b = -4$; $x = 2$, $-2$ or $-3$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Remainder when $x^2 + 3x - 4$ is divided by $(x + 2)$: $f(2) = 4 + 6 - 4 = 6$.',
      right: '$f(-2) = 4 - 6 - 4 = -6$, so the remainder is $-6$.',
      why: '$(x + 2)$ equals zero when $x = -2$, not $x = 2$. The sign inside the bracket flips. A quick test: long division by $(x + 2)$ gives $x + 1$ remainder $-6$, since $(x + 2)(x + 1) = x^2 + 3x + 2$ and $-4 - 2 = -6$.'
    },
    {
      wrong: 'Remainder when $f(x)$ is divided by $(2x - 1)$: "substitute $x = 1$".',
      right: 'Substitute $x = \\tfrac{1}{2}$, the value that makes $2x - 1 = 0$.',
      why: 'The divisor is zero when $2x = 1$, so $x = \\tfrac{1}{2}$. Substituting the number in the bracket ($1$) or its negative ignores the $2$ in front of $x$.'
    },
    {
      wrong: '"$f(1) = 0$, so $f(x) = (x - 1)(x^2 + 2x - 8) = 0$ gives $x = 1$."',
      right: '$x^2 + 2x - 8 = (x + 4)(x - 2)$, so the solutions are $x = 1$, $x = -4$ and $x = 2$.',
      why: 'Finding one factor is only the first step. A cubic can have up to three roots, and the quadratic factor holds the other two. Always factorise (or solve) the quadratic too.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1 ----
    {id: 'q1', level: 1, calc: false,
      prompt: 'Find the remainder when $x^3 + 2x^2 - 5x + 1$ is divided by $(x - 2)$.',
      answer: {type: 'number', value: 7},
      hint: 'The remainder theorem says the remainder is the value of the polynomial at the number that makes the divisor zero.',
      solution: ['$(x - 2)$ is zero when $x = 2$, so the remainder is $f(2)$.', '$f(2) = 2^3 + 2(2)^2 - 5(2) + 1 = 8 + 8 - 10 + 1 = 7$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Which of these is a factor of $f(x) = x^3 - 2x^2 - 5x + 6$?',
      answer: {type: 'mcq', choices: ['$(x - 1)$', '$(x + 1)$', '$(x - 2)$', '$(x + 3)$'], correct: 0,
        why: {1: '$(x + 1)$ needs $f(-1) = 0$, but $f(-1) = -1 - 2 + 5 + 6 = 8$. You tested $x = 1$ but then wrote the wrong sign in the bracket.',
          2: '$f(2) = 8 - 8 - 10 + 6 = -4$, not $0$, so $(x - 2)$ is not a factor.',
          3: '$(x + 3)$ needs $f(-3) = 0$, but $f(-3) = -27 - 18 + 15 + 6 = -24$.'}},
      hint: 'A bracket $(x - a)$ is a factor exactly when $f(a) = 0$. Test the roots one at a time.',
      solution: ['$f(1) = 1 - 2 - 5 + 6 = 0$, so $(x - 1)$ is a factor.', 'The others give $f(-1) = 8$, $f(2) = -4$, $f(-3) = -24$, none of which is $0$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'Find the remainder when $2x^2 - 5x + 3$ is divided by $(x + 1)$.',
      answer: {type: 'number', value: 10},
      hint: 'What value of $x$ makes $x + 1$ equal to zero? Use a bracket round the negative number when you substitute.',
      solution: ['$(x + 1)$ is zero when $x = -1$, so the remainder is $f(-1)$.', '$f(-1) = 2(-1)^2 - 5(-1) + 3 = 2 + 5 + 3 = 10$']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Given that $(x - 3)$ is a factor of $x^2 + kx - 12$, find the value of $k$.',
      answer: {type: 'number', value: 1},
      hint: 'A factor $(x - 3)$ means the polynomial equals $0$ when $x = 3$. Substitute, then solve for $k$.',
      solution: ['$f(3) = 0$, so $3^2 + 3k - 12 = 0$.', '$9 + 3k - 12 = 0$, so $3k = 3$ and $k = 1$.']},
    // ---- Level 2 ----
    {id: 'q5', level: 2, calc: false,
      prompt: 'Find the remainder when $2x^3 - 3x^2 + x - 5$ is divided by $(2x - 1)$.',
      answer: {type: 'number', value: -5},
      hint: 'Solve $2x - 1 = 0$ to find the value to substitute. It is not a whole number.',
      solution: ['$2x - 1 = 0$ when $x = \\tfrac{1}{2}$, so the remainder is $f\\left(\\tfrac{1}{2}\\right)$.', '$f\\left(\\tfrac{1}{2}\\right) = 2 \\times \\tfrac{1}{8} - 3 \\times \\tfrac{1}{4} + \\tfrac{1}{2} - 5 = \\tfrac{1}{4} - \\tfrac{3}{4} + \\tfrac{1}{2} - 5$', '$= 0 - 5 = -5$']},
    {id: 'q6', level: 2, calc: false,
      prompt: 'Given that $(x - 2)$ is a factor of $x^3 + px^2 - 5x + 6$, find the value of $p$.',
      answer: {type: 'number', value: -1},
      hint: 'Substitute $x = 2$ and set the result equal to $0$. You will get a simple equation in $p$.',
      solution: ['$f(2) = 0$, so $8 + 4p - 10 + 6 = 0$.', '$4 + 4p = 0$, so $p = -1$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'Given that $(x - 1)$ is a factor of $x^3 - 2x^2 - 5x + 6$, find the quadratic factor $x^2 + ax + b$ such that $x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 + ax + b)$. Give the quadratic.',
      answer: {type: 'expr', value: 'x^2-x-6', vars: ['x']},
      hint: 'Multiply out $(x - 1)(x^2 + ax + b)$ and compare the $x^2$ and the constant terms with the cubic.',
      solution: ['$(x - 1)(x^2 + ax + b) = x^3 + (a - 1)x^2 + (b - a)x - b$', 'Compare $x^2$: $a - 1 = -2$, so $a = -1$. Compare the constant: $-b = 6$, so $b = -6$.', 'The quadratic factor is $x^2 - x - 6$. (Check the $x$ term: $b - a = -6 + 1 = -5$.)']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'Given that $(x - 2)$ is a factor of $f(x) = x^3 - 3x^2 - 10x + 24$, factorise $f(x)$ completely.',
      answer: {type: 'expr', value: '(x-2)(x-4)(x+3)', vars: ['x'], form: 'factorised'},
      hint: 'Write $f(x) = (x - 2)(x^2 + ax + b)$, find $a$ and $b$ by matching coefficients, then factorise the quadratic.',
      solution: ['$(x - 2)(x^2 + ax + b) = x^3 + (a - 2)x^2 + (b - 2a)x - 2b$', '$a - 2 = -3$ gives $a = -1$; $-2b = 24$ gives $b = -12$. So the quadratic is $x^2 - x - 12$.', '$x^2 - x - 12 = (x - 4)(x + 3)$, so $f(x) = (x - 2)(x - 4)(x + 3)$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'Find the remainder when $x^2 + 3x - 4$ is divided by $(x + 2)$.',
      answer: {type: 'mcq', choices: ['$-6$', '$6$', '$-4$', '$-2$'], correct: 0,
        why: {1: 'You substituted $x = 2$. The divisor $(x + 2)$ is zero when $x = -2$.',
          2: '$-4$ is the constant term, which is the value at $x = 0$, not the remainder on dividing by $(x + 2)$.',
          3: '$-2$ is the value that makes the divisor zero, but the remainder is the value of the polynomial there, $f(-2)$.'}},
      hint: 'The divisor $(x + 2)$ is zero when $x = -2$. Substitute that into the polynomial.',
      solution: ['$f(-2) = (-2)^2 + 3(-2) - 4 = 4 - 6 - 4 = -6$.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'The graph of $y = x^3 - x^2 - 4x + 4$ is shown. Solve $x^3 - x^2 - 4x + 4 = 0$.',
      figure: cubicFig('x^3-x^2-4x+4', [-3, 3.2, -8, 10]),
      answer: {type: 'set', values: [-2, 1, 2]},
      hint: 'Test $x = 1$ first, then match coefficients, or read where the graph meets the $x$-axis and check by substitution.',
      solution: ['$f(1) = 1 - 1 - 4 + 4 = 0$, so $(x - 1)$ is a factor.', '$x^3 - x^2 - 4x + 4 = (x - 1)(x^2 - 4) = (x - 1)(x - 2)(x + 2)$.', 'So $x = 1$, $x = 2$ or $x = -2$, matching the three crossings.']},
    // ---- Level 3 ----
    {id: 'q11', level: 3, calc: false,
      prompt: 'The polynomial $f(x) = 2x^3 + ax^2 + bx + 6$ has a factor $(x - 2)$ and leaves a remainder of $6$ when divided by $(x + 1)$. Find the values of $a$ and $b$. Give your answer as the point $(a, b)$.',
      answer: {type: 'point', value: [-3, -5]},
      hint: 'Each condition gives an equation: one from $f(2) = 0$ and one from $f(-1) = 6$. Then solve them together.',
      solution: ['$f(2) = 0$: $16 + 4a + 2b + 6 = 0$, so $2a + b = -11$.', '$f(-1) = 6$: $-2 + a - b + 6 = 6$, so $a - b = 2$.', 'Add the equations: $3a = -9$, so $a = -3$, and then $b = a - 2 = -5$.', '$(a, b) = (-3, -5)$']},
    {id: 'q12', level: 3, calc: false,
      prompt: '$f(x) = 2x^3 + x^2 - 13x + 6$. (a) Show that $(x - 2)$ is a factor of $f(x)$. (b) Hence solve $f(x) = 0$. Give any non-integer answer as a fraction or a decimal.',
      answer: {type: 'set', values: [-3, 0.5, 2]},
      hint: 'After showing $f(2) = 0$, write $f(x) = (x - 2)(2x^2 + px + q)$ and match coefficients. The quadratic then factorises.',
      solution: ['$f(2) = 16 + 4 - 26 + 6 = 0$, so $(x - 2)$ is a factor.', '$(x - 2)(2x^2 + px + q) = 2x^3 + (p - 4)x^2 + (q - 2p)x - 2q$: $p - 4 = 1$ gives $p = 5$, and $-2q = 6$ gives $q = -3$.', '$2x^2 + 5x - 3 = (2x - 1)(x + 3)$, so $f(x) = (x - 2)(2x - 1)(x + 3)$.', '$x = 2$, $x = \\tfrac{1}{2}$ or $x = -3$.']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'A cuboid has sides of length $x$ cm, $(x + 2)$ cm and $(x + 3)$ cm, and its volume is $40$ cm³. Find the value of $x$.',
      answer: {type: 'number', value: 2, unit: 'cm'},
      hint: 'Form an equation from the volume: expand $x(x + 2)(x + 3)$ and set it equal to $40$. Then try small whole numbers using the factor theorem.',
      solution: ['$x(x + 2)(x + 3) = x(x^2 + 5x + 6) = x^3 + 5x^2 + 6x$, and this equals $40$, so $x^3 + 5x^2 + 6x - 40 = 0$.', '$f(2) = 8 + 20 + 12 - 40 = 0$, so $(x - 2)$ is a factor: $f(x) = (x - 2)(x^2 + 7x + 20)$.', 'The quadratic has discriminant $49 - 80 = -31 < 0$, so it has no real roots. The only solution is $x = 2$ cm.']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Remainder on dividing by (x - a) or (x + a): substitute the root
      id: 'g-rem-lin', level: 1,
      make(r) {
        const name = r.pick(NAMES);
        const deg = r.pick([2, 3, 3]);
        let a = r.nonzero(-4, 4);
        const lead = r.pick([1, 1, 1, 2, 3]);
        const cs = [lead];
        for (let i = 1; i <= deg; i++) cs.push(r.nonzero(-6, 6));
        let rem = evalP(cs, a);
        while (rem === 0) { cs[deg] += 1; rem = evalP(cs, a); }
        const xs = par(a);
        return {
          level: 1, calc: false,
          prompt: r.chance(0.5)
            ? `Find the remainder when $${F(cs)}$ is divided by $(x${tex.signed(-a)})$.`
            : `The polynomial $${name}(x) = ${F(cs)}$ is divided by $(x${tex.signed(-a)})$. Find the remainder.`,
          answer: {type: 'number', value: rem},
          hint: `What value of $x$ makes $x${tex.signed(-a)}$ equal to zero? Substitute that value into the polynomial.`,
          solution: [`$(x${tex.signed(-a)})$ is zero when $x = ${a}$, so the remainder is $${name}(${a})$.`,
            `$${name}(${a}) = ${subst(cs, xs)} = ${termValues(cs, a)}$`,
            `The remainder is $${rem}$.`]
        };
      }
    },
    {
      // Is (x - a) a factor? yes/no by the factor theorem
      id: 'g-factor-check', level: 1,
      make(r) {
        const roots = r.shuffle([-4, -3, -2, -1, 1, 2, 3, 4]).slice(0, 3);
        const cs = fromRoots(roots);
        const yes = r.chance(0.5);
        let a;
        if (yes) a = r.pick(roots);
        else { do { a = r.nonzero(-4, 4); } while (roots.includes(a)); }
        const val = evalP(cs, a);
        const xs = par(a);
        return {
          level: 1, calc: false,
          prompt: `Use the factor theorem to decide whether $(x${tex.signed(-a)})$ is a factor of $f(x) = ${F(cs)}$. Type yes or no.`,
          answer: {type: 'text', accept: yes ? ['yes', 'Yes', 'y'] : ['no', 'No', 'n']},
          hint: `$(x${tex.signed(-a)})$ is a factor only if $f(${a}) = 0$. Work out $f(${a})$.`,
          solution: [`$f(${a}) = ${subst(cs, xs)} = ${termValues(cs, a)} = ${val}$`,
            yes ? `The value is $0$, so $(x${tex.signed(-a)})$ is a factor: yes.` : `The value is $${val}$, not $0$, so $(x${tex.signed(-a)})$ is not a factor: no.`]
        };
      }
    },
    {
      // Remainder on dividing by (ax + b): substitute -b/a (built so the remainder is a whole number)
      id: 'g-rem-ab', level: 2,
      make(r) {
        const a = r.pick([2, 2, 3]);
        let b;
        do { b = r.nonzero(-5, 5); } while (b % a === 0);
        const Q = [r.pick([1, 2]), r.nonzero(-4, 4), r.nonzero(-4, 4)];
        const R = r.nonzero(-9, 9);
        const cs = times(Q, a, b);
        cs[3] += R;
        const n = -b;
        const {num, den} = fracSum(cs, n, a);
        const check = num / den;
        const name = "f";
        const root = tex.frac(n, a);
        return {
          level: 2, calc: false,
          prompt: `Find the remainder when $${F(cs)}$ is divided by $${divTex(a, b)}$.`,
          answer: {type: 'number', value: check},
          hint: `Solve $${tex.poly([a, b], 'x')} = 0$ to find the value of $x$ to substitute. It is a fraction.`,
          solution: [`$${tex.poly([a, b], 'x')} = 0$ when $x = ${root}$, so the remainder is $${name}\\left(${root}\\right)$.`,
            `$${name}\\left(${root}\\right) = ${subst(cs, `\\left(${root}\\right)`)}$`,
            `$= ${termFracs(cs, n, a)} = ${check}$`]
        };
      }
    },
    {
      // Find an unknown coefficient k from the factor theorem
      id: 'g-find-k', level: 2,
      make(r) {
        const a = r.nonzero(-4, 4);
        let p, q, k;
        do { p = r.nonzero(-6, 6); q = r.nonzero(-6, 6); k = -evalP([1, p, q, 0], a); } while (k === 0);
        const base = [1, p, q, 0];
        const f0 = -k;
        const body = `${tex.poly(base, 'x')}+k`;
        return {
          level: 2, calc: false,
          prompt: `Given that $(x${tex.signed(-a)})$ is a factor of $${body}$, find the value of $k$.`,
          answer: {type: 'number', value: k},
          hint: `A factor $(x${tex.signed(-a)})$ means the polynomial is $0$ when $x = ${a}$. Substitute and solve for $k$.`,
          solution: [`$f(${a}) = 0$, so $${subst(base, par(a))} + k = 0$.`,
            `$${f0} + k = 0$`,
            `$k = ${k}$`]
        };
      }
    },
    {
      // Given one factor, factorise the cubic completely
      id: 'g-factorise', level: 2,
      make(r) {
        const roots = r.shuffle([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]).slice(0, 3);
        const cs = fromRoots(roots);
        const given = roots[0];
        const rest = roots.slice(1);
        const qd = quotient(cs, given);
        const xs = par(given);
        return {
          level: 2, calc: false,
          prompt: `Given that $(x${tex.signed(-given)})$ is a factor of $f(x) = ${F(cs)}$, factorise $f(x)$ completely.`,
          answer: {type: 'expr', value: roots.map(linPlain).join(''), vars: ['x'], form: 'factorised'},
          hint: `Write $f(x) = (x${tex.signed(-given)})(x^2 + ax + b)$, match coefficients to find the quadratic, then factorise it.`,
          solution: [`Check: $f(${given}) = ${subst(cs, xs)} = 0$.`,
            `$f(x) = (x${tex.signed(-given)})(${F(qd)})$ (by matching coefficients or long division).`,
            `$${F(qd)} = ${lin(rest[0])}${lin(rest[1])}$`,
            `$f(x) = ${roots.map(lin).join('')}$`]
        };
      }
    },
    {
      // Solve a cubic equation: find a root by trial, divide, solve the quadratic
      id: 'g-solve', level: 3,
      make(r) {
        const first = r.pick([-2, -1, 1, 2]);
        let others;
        do { others = [r.nonzero(-4, 4), r.nonzero(-4, 4)]; }
        while (others[0] === others[1] || others.includes(first));
        const roots = [first, ...others];
        const cs = fromRoots(roots);
        // trial order
        const order = [1, -1, 2, -2, 3, -3, 4, -4];
        const found = order.find(t => evalP(cs, t) === 0);
        const tried = order.slice(0, order.indexOf(found));
        const qd = quotient(cs, found);
        const rest = roots.filter(x => x !== found);
        const trialTxt = tried.map(t => `f(${t}) = ${evalP(cs, t)}`).join(', ');
        const showThat = r.chance(0.5);
        return {
          level: 3, calc: false,
          prompt: showThat
            ? `$f(x) = ${F(cs)}$. Show that $(x${tex.signed(-found)})$ is a factor of $f(x)$, and hence solve $f(x) = 0$.`
            : `Solve the equation $${F(cs)} = 0$.`,
          answer: {type: 'set', values: roots},
          hint: showThat
            ? `Work out $f(${found})$ to show it is zero, then match coefficients to find the quadratic factor.`
            : 'Try $x = 1, -1, 2, -2, \\ldots$ in $f(x)$ until you find one that gives $0$. That gives a factor to divide out.',
          solution: [tried.length ? `Trying values: $${trialTxt}$, and $f(${found}) = ${evalP(cs, found)}$ (substituting $${subst(cs, par(found))} = ${termValues(cs, found)}$).`
            : `$f(${found}) = ${subst(cs, par(found))} = ${termValues(cs, found)} = 0$.`,
          `So $(x${tex.signed(-found)})$ is a factor and $f(x) = (x${tex.signed(-found)})(${F(qd)})$.`,
          `$${F(qd)} = ${lin(rest[0])}${lin(rest[1])}$, so $f(x) = ${[found, ...rest].map(lin).join('')}$.`,
          `$x = ${found}$, $x = ${rest[0]}$ or $x = ${rest[1]}$.`]
        };
      }
    },
    {
      // Two conditions, two unknowns: factor + remainder give simultaneous equations
      id: 'g-pq', level: 3,
      make(r) {
        let p, q, c;
        do { p = r.nonzero(-5, 5); q = r.nonzero(-5, 5); c = -1 - p - q; } while (q === -1 || c === 0);
        const R = -2 - 2 * q;
        const S = -1 - c;       // p + q
        const T = R + 1 - c;    // p - q
        return {
          level: 3, calc: false,
          prompt: `The polynomial $f(x) = x^{3} + px^{2} + qx ${c < 0 ? "-" : "+"} ${Math.abs(c)}$ has a factor $(x - 1)$ and leaves a remainder of $${R}$ when divided by $(x + 1)$. Find the values of $p$ and $q$. Give your answer as the point $(p, q)$.`,
          answer: {type: 'point', value: [p, q]},
          hint: 'The factor gives one equation ($f(1) = 0$) and the remainder gives another ($f(-1)$ equals the remainder). Solve them simultaneously.',
          solution: [`$f(1) = 0$: $1 + p + q ${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0$, so $p + q = ${S}$.`,
            `$f(-1) = ${R}$: $-1 + p - q ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${R}$, so $p - q = ${T}$.`,
            `Add the equations: $2p = ${S + T}$, so $p = ${p}$. Then $q = ${S} - ${par(p)} = ${q}$.`,
            `$(p, q) = (${p}, ${q})$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Division with a remainder',
        layout: 'board',
        beats: [
          {say: 'Divide seventeen by five. You get three, remainder two. In other words, seventeen equals five times three, plus two.',
            do: [{title: 'The remainder theorem'}, {math: '17 = 5 \\times 3 + 2', id: 'n'}]},
          {say: 'Polynomials divide the same way. Divide f of x by x minus a, and you get a quotient and a remainder.',
            do: [{math: 'f(x) = (x - a)\\,Q(x) + R', id: 'd'}]},
          {say: 'Now put x equal to a. The bracket x minus a becomes zero, and the whole first part vanishes.',
            do: [{math: 'f(a) = (a - a)\\,Q(a) + R = 0 + R', id: 'z'}]},
          {say: 'So the remainder is simply f of a. No division needed.',
            do: [{math: 'R = f(a)', id: 'r'}, {box: 'r'}]}
        ]
      },
      {
        chapter: 'A remainder is a height',
        layout: 'split',
        figure: {view: [-2, 4.5, -8, 16], axes: true, grid: true, ticks: [1, 4]},
        beats: [
          {say: 'Take f of x equals x cubed, minus four x squared, plus two x, plus five. Here is its graph.',
            do: [{title: 'Substitute, do not divide'}, {math: 'f(x) = x^3 - 4x^2 + 2x + 5', id: 'f'},
              {draw: {fn: 'x^3-4x^2+2x+5', id: 'c', color: 'blue'}}]},
          {say: 'Divide by x minus three. The bracket is zero at three, so the remainder is f of three.',
            do: [{math: 'f(3) = 27 - 36 + 6 + 5', id: 'a'}]},
          {say: 'Twenty seven, minus thirty six, plus six, plus five. The remainder is two.',
            do: [{math: '= 2', id: 'b'}, {box: 'b'}]},
          {say: 'On the graph, that is simply the height of the curve at x equals three.',
            do: [{draw: [{seg: [[3, 0], [3, 2]], color: 'green', dashed: true}, {point: [3, 2], id: 'P', color: 'yellow', label: '$(3, 2)$', anchor: 'e'}]}]},
          {say: 'Now divide by x plus one. Careful: that bracket is zero when x is minus one, so we need f of minus one.',
            do: [{clear: 'board'}, {math: 'x + 1 = 0 \\Rightarrow x = -1', id: 'e', note: 'the sign flips'}]},
          {say: 'Minus one, minus four, minus two, plus five. The remainder is minus two.',
            do: [{math: 'f(-1) = -1 - 4 - 2 + 5 = -2', id: 'g'}, {box: 'g'},
              {draw: {point: [-1, -2], color: 'pink', label: '$(-1, -2)$', anchor: 'e'}}]}
        ]
      },
      {
        chapter: 'The factor theorem',
        layout: 'split',
        figure: {view: [-5, 3.4, -12, 28], axes: true, grid: true, ticks: [1, 4]},
        beats: [
          {say: 'What if the remainder is zero? Then the division is exact, and the bracket is a factor.',
            do: [{title: 'The factor theorem'}, {math: 'f(a) = 0 \\iff (x - a) \\text{ is a factor}', id: 'ft'},
              {draw: {fn: 'x^3+x^2-10x+8', color: 'blue'}}]},
          {say: 'Try f of x equals x cubed, plus x squared, minus ten x, plus eight. Its graph crosses the axis at one.',
            do: [{math: 'f(x) = x^3 + x^2 - 10x + 8', id: 'f2'},
              {draw: [{point: [1, 0], color: 'yellow', label: '$1$', anchor: 'n'}]}]},
          {say: 'Test it. One plus one, minus ten, plus eight is zero. So x minus one is a factor.',
            do: [{math: 'f(1) = 1 + 1 - 10 + 8 = 0', id: 't'}, {box: 't'}]},
          {say: 'The curve crosses twice more, at two and at minus four. Division will find them.',
            do: [{draw: [{point: [2, 0], color: 'yellow', label: '$2$', anchor: 'n'}, {point: [-4, 0], color: 'yellow', label: '$-4$', anchor: 'n'}]}]}
        ]
      },
      {
        chapter: 'Finding the quadratic',
        layout: 'board',
        beats: [
          {say: 'Write the cubic as x minus one, times a quadratic with unknown numbers a and b.',
            do: [{title: 'Matching coefficients'}, {math: 'x^3 + x^2 - 10x + 8 = (x - 1)(x^2 + ax + b)', id: 'e1'}]},
          {say: 'Multiply out the right side: x cubed, plus a minus one lots of x squared, plus b minus a lots of x, minus b.',
            do: [{math: '= x^3 + (a - 1)x^2 + (b - a)x - b', id: 'e2'}]},
          {say: 'Match the x squared terms. A minus one is one, so a is two.',
            do: [{math: 'a - 1 = 1 \\Rightarrow a = 2', id: 'e3'}]},
          {say: 'Match the x terms. B minus a, which is b minus two, is minus ten, so b is minus eight. The constant checks: minus b is eight.',
            do: [{math: 'b - a = -10 \\Rightarrow b - 2 = -10 \\Rightarrow b = -8', id: 'e4'}]},
          {say: 'The quadratic is x squared plus two x minus eight. It factorises as x plus four, times x minus two.',
            do: [{clear: 'board'}, {math: 'x^2 + 2x - 8 = (x + 4)(x - 2)', id: 'e5'}]},
          {say: 'So the cubic is three brackets multiplied together.',
            do: [{math: 'f(x) = (x - 1)(x + 4)(x - 2)', id: 'e6'}, {box: 'e6'}]},
          {say: 'Set each bracket to zero to solve the equation: one, minus four and two, just where the graph crossed.',
            do: [{math: 'x = 1, \\quad x = -4, \\quad x = 2', id: 'e7'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Time to practise. Remember the question to ask: what value of x makes the divisor zero? Then substitute it.',
            do: [{title: 'Your turn'}, {text: 'Divisor zero at $x = a$, so remainder $= f(a)$.', tone: 'accent'}]},
          {say: 'Find the remainder when x cubed, minus three x, plus four, is divided by x minus two.',
            do: [{clear: 'board'}, {math: 'f(x) = x^3 - 3x + 4', id: 'q'}, {math: '\\text{divisor } (x - 2)', id: 'qd'},
              {try: 'Find the remainder when $x^3 - 3x + 4$ is divided by $(x - 2)$', seconds: 8}]},
          {say: 'Substitute two: eight, minus six, plus four. The remainder is six, so x minus two is not a factor.',
            do: [{answer: '$f(2) = 8 - 6 + 4 = 6$'}]}
        ]
      },
      {
        chapter: 'Exam style',
        layout: 'board',
        beats: [
          {say: 'Exam style. f of x is x cubed, plus a x squared, plus b x, minus twelve. X minus two is a factor, and dividing by x plus one leaves minus six.',
            do: [{text: '$(x - 2)$ is a factor; remainder $-6$ on dividing by $(x + 1)$. Find $a$ and $b$.'}, {math: 'f(x) = x^3 + ax^2 + bx - 12', id: 'x1'}]},
          {say: 'A factor means f of two is zero. Eight, plus four a, plus two b, minus twelve.',
            do: [{math: 'f(2) = 8 + 4a + 2b - 12 = 0', id: 'x2'}]},
          {say: 'Tidy up and divide by two: two a plus b equals two.',
            do: [{math: '2a + b = 2', id: 'x3'}]},
          {say: 'Remainder minus six means f of minus one is minus six. Minus one, plus a, minus b, minus twelve.',
            do: [{math: 'f(-1) = -1 + a - b - 12 = -6', id: 'x4'}]},
          {say: 'Tidy up: a minus b equals seven.',
            do: [{math: 'a - b = 7', id: 'x5'}]},
          {say: 'Add the equations and the b terms cancel. Three a is nine, so a is three, and b is minus four.',
            do: [{math: 'a = 3, \\quad b = -4', id: 'x6'}, {box: 'x6'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'board',
        beats: [
          {say: 'A classic slip. Divide x squared plus three x minus four by x plus two, and substitute two.',
            do: [{title: 'Watch the sign'}, {math: 'f(2) = 4 + 6 - 4 = 6', id: 'w', note: 'wrong'}]},
          {say: 'But x plus two is zero when x is minus two. Substitute that instead.',
            do: [{strike: 'w'}, {math: 'f(-2) = 4 - 6 - 4 = -6', id: 'r1'}, {box: 'r1'}]},
          {say: 'And with two x minus one, the zero is a half, not one.',
            do: [{math: '2x - 1 = 0 \\Rightarrow x = \\tfrac{1}{2}', id: 'h'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-5, 3.4, -12, 28], axes: true, grid: true, ticks: [1, 4]},
        beats: [
          {say: 'To recap. Divide by x minus a, and the remainder is f of a.',
            do: [{title: 'Recap'}, {math: 'R = f(a)', id: 'k1'},
              {draw: {fn: 'x^3+x^2-10x+8', color: 'blue'}}]},
          {say: 'Divide by a x plus b, and the remainder is f of minus b over a.',
            do: [{math: 'R = f\\left(-\\tfrac{b}{a}\\right)', id: 'k2'}]},
          {say: 'If it is zero, you have found a factor, and the graph crosses the axis there.',
            do: [{math: 'f(a) = 0 \\Rightarrow (x - a)\\text{ factor}', id: 'k3'},
              {draw: [{point: [1, 0], color: 'yellow'}, {point: [2, 0], color: 'yellow'}, {point: [-4, 0], color: 'yellow'}]}]},
          {say: 'Then divide to get a quadratic, factorise it, and read off every root.',
            do: [{math: 'f(x) = (x - 1)(x + 4)(x - 2)', id: 'k4'}, {box: 'k4'}]}
        ]
      }
    ]
  }
};
