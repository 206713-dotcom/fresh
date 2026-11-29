// Modulus, polynomials, partial fractions and binomial series (9709 Paper 3, 3.1 Algebra): |ax + b| equations and
// inequalities; division by linear/quadratic divisors, factor and remainder theorems; the three partial-fraction forms;
// (1 + x)^n for rational n, adapted to (a + bx)^n, with validity. Finite expansions are Paper 1 (al-p1-series).
import {tex, plain, gcd, simplify} from '../../js/gen.js';

// --- Helpers ---
const grid = (view, items, ticks = 1) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks, items});

// Exact fractions as [numerator, denominator], denominator > 0, lowest terms.
const Q = (n, d = 1) => simplify(n, d);
const qadd = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const qmul = (a, b) => Q(a[0] * b[0], a[1] * b[1]);
const qdiv = (a, b) => Q(a[0] * b[1], a[1] * b[0]);
const qpow = (a, k) => Q(a[0] ** k, a[1] ** k);
const qval = a => a[0] / a[1];
const qint = a => a[1] === 1;
const qtex = a => tex.frac(a[0], a[1]);
const qplain = a => (a[1] === 1 ? String(a[0]) : `${a[0]}/${a[1]}`);
/** A fraction in brackets when it is negative: −3/4 → (−3/4). */
const qpar = a => (a[0] < 0 ? `\\left(${qtex(a)}\\right)` : qtex(a));

/** One term c·x^p with a fraction coefficient, in TeX: \frac{3}{8}x^{2}, -x, +5. */
function qterm(c, p, first = false, v = 'x') {
  if (c[0] === 0) return '';
  const sign = c[0] < 0 ? '-' : first ? '' : '+';
  const a = Math.abs(c[0]), pw = p === 0 ? '' : p === 1 ? v : `${v}^{${p}}`;
  if (c[1] === 1) return sign + (a === 1 && pw ? pw : a + pw);
  return `${sign}\\frac{${a}}{${c[1]}}${pw}`;
}
/** Ascending series c0 + c1 x + c2 x² … in TeX. */
const qseries = cs => { let s = ''; cs.forEach((c, p) => { s += qterm(c, p, s === ''); }); return s || '0'; };
/** The same series in parser syntax for answer values: 1+(1/2)x-(1/8)x^2. */
function qseriesPlain(cs) {
  let s = '';
  cs.forEach((c, p) => {
    if (!c[0]) return;
    const a = Math.abs(c[0]), pw = p === 0 ? '' : p === 1 ? 'x' : `x^${p}`;
    const mag = c[1] === 1 ? (a === 1 && pw ? '' : String(a)) : `(${a}/${c[1]})`;
    s += (c[0] < 0 ? '-' : s ? '+' : '') + mag + pw;
  });
  return s || '0';
}
/** A fraction times a letter: 3A, −A, \frac{5A}{2}, \frac{k}{4}. */
function qletter(q, L) {
  const s = q[0] < 0 ? '-' : '', a = Math.abs(q[0]);
  if (q[1] === 1) return s + (a === 1 ? L : a + L);
  return `${s}\\frac{${a === 1 ? '' : a}${L}}{${q[1]}}`;
}
/** First coefficients of (1 + u)^n for a fraction n: [1, n, n(n−1)/2, n(n−1)(n−2)/6]. */
function binom(n) {
  const c2 = qmul(qmul(n, qadd(n, [-1, 1])), [1, 2]);
  return [[1, 1], n, c2, qmul(qmul(c2, qadd(n, [-2, 1])), [1, 3])];
}
/** (1 + u)^n written the way an exam paper might: a root or a reciprocal, or as a power. */
function shownPower(base, n, asPower) {
  const N = qtex(n);
  if (!asPower) {
    if (n[0] === 1 && n[1] === 2) return `\\sqrt{${base}}`;
    if (n[0] === -1 && n[1] === 2) return `\\dfrac{1}{\\sqrt{${base}}}`;
    if (n[0] === 1 && n[1] === 3) return `\\sqrt[3]{${base}}`;
    if (n[0] === -1 && n[1] === 1) return `\\dfrac{1}{${base}}`;
    if (n[1] === 1 && n[0] < 0) return `\\dfrac{1}{(${base})^{${-n[0]}}}`;
  }
  return `(${base})^{${N}}`;
}

// Polynomials as coefficient arrays, highest power first.
const mulP = (p, q) => { const out = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { out[i + j] += a * b; })); return out; };
const addP = (p, q) => { const n = Math.max(p.length, q.length), P = [...Array(n - p.length).fill(0), ...p], R = [...Array(n - q.length).fill(0), ...q]; return P.map((v, i) => v + R[i]); };
/** Polynomial evaluated at a fraction. */
const evalQ = (cs, t) => cs.reduce((s, c) => qadd(qmul(s, t), [c, 1]), [0, 1]);
/** Substitution line c(t)^3 + … at a whole number t. */
function substituted(cs, t) {
  const deg = cs.length - 1;
  let s = '';
  cs.forEach((c, i) => {
    const p = deg - i;
    if (!c) return;
    const mag = Math.abs(c) === 1 && p > 0 ? '' : String(Math.abs(c));
    const pw = p === 0 ? '' : p === 1 ? `(${tex.num(t)})` : `(${tex.num(t)})^{${p}}`;
    s += `${c < 0 ? '-' : s ? '+' : ''}${mag}${pw}`;
  });
  return s;
}
/** A list of numbers joined with signs: −16 − 12 + 10. */
const joinNums = vals => vals.map((v, i) => (i === 0 ? tex.num(v) : v < 0 ? ` - ${tex.num(-v)}` : ` + ${tex.num(v)}`)).join('');
/** ±n over a bracket: −\dfrac{3}{x + 2}. */
const dfrac = (n, F, first) => `${n < 0 ? '-' : first ? '' : '+'}\\dfrac{${Math.abs(n)}}{${F}}`;
/** s + tx written in ascending order: 1 - 2x, 2 + x. */
const asc = ([s, t]) => `${s}${tex.coef(t, 'x')}`;

export default {
  id: 'al-p3-algebra',
  title: 'Modulus, polynomials, partial fractions and binomial series',
  unit: 'al-p3',
  tier: 'pure3',
  requires: [],
  syllabus: {'9709': ['3.1']},
  summary: 'Solve modulus problems, divide polynomials, use the factor and remainder theorems, find partial fractions and expand binomial series for rational powers.',

  // ---
  learn: {
    intro: 'These tools turn awkward expressions into simple ones. The factor theorem cracks cubic equations, and partial fractions with the binomial series let you approximate, and later integrate, rational functions.',
    sections: [
      {
        title: 'The modulus',
        body: [
          'The **modulus** $|x|$ is the distance of $x$ from zero, so it is never negative: $|5| = 5$ and $|-5| = 5$. In the same way, $|x - a|$ is the distance between $x$ and $a$ on the number line.',
          'The graph of $y = |ax + b|$ is the line $y = ax + b$ with the part below the $x$-axis reflected upwards: a V with its corner on the $x$-axis where $ax + b = 0$.',
          'When both sides are moduli, both are non-negative, so squaring is safe: $|a| = |b| \\iff a^2 = b^2$. So $|3x - 2| = |2x + 7|$ becomes a quadratic with no cases to track, and $|x - 2| > |2x + 1|$ squares the same way.',
          'A distance less than $b$ means "within $b$ of $a$": $|x - a| < b \\iff a - b < x < a + b$. When one side is **not** a modulus, as in $2x + 5 < |x + 1|$, do not square: use the cases $x \\ge -1$ and $x < -1$, or a sketch.'
        ],
        formula: '|x - a| < b \\iff a - b < x < a + b',
        tip: 'Sketch the V and the other graph, even roughly. The picture tells you whether the answer is one interval or two pieces, and it exposes impossible solutions.'
      },
      {
        title: 'Dividing polynomials: remainders and factors',
        body: [
          'To divide by a linear or quadratic polynomial, remove the highest power each time. For $x^3 + 2x^2 - 5x + 1$ divided by $x - 2$, take $x^2$ lots of $(x - 2)$, then $4x$ lots, then $3$ lots: $7$ is left, so the result is $(x - 2)(x^2 + 4x + 3) + 7$.',
          'Stop when what is left has a lower degree than the divisor: dividing by a quadratic, the **remainder** can be linear, like $x + 3$.',
          'Why the **remainder theorem** works: in $p(x) = (x - a)q(x) + R$, putting $x = a$ makes the bracket zero, so $p(a) = R$. For a divisor $ax + b$, substitute $x = -\\frac{b}{a}$, the value that makes it zero.',
          'The **factor theorem** is the case $R = 0$: $(ax + b)$ is a factor of $p(x)$ exactly when $p\\left(-\\frac{b}{a}\\right) = 0$. Use it to find factors, to solve cubic equations and to find unknown coefficients: each fact about a factor or a remainder gives one equation.'
        ],
        formula: 'p(x) = (x - a)\\,q(x) + p(a)',
        tip: 'Hunting for a factor of a cubic? Try values of $x$ that divide the constant term: $\\pm 1, \\pm 2, \\ldots$'
      },
      {
        title: 'Partial fractions',
        body: [
          '**Partial fractions** reverse adding fractions: $\\dfrac{5x + 1}{(x - 1)(x + 2)} = \\dfrac{2}{x - 1} + \\dfrac{3}{x + 2}$. The form you write depends on the factors of the denominator.',
          'Distinct linear factors get one constant each: $\\dfrac{A}{ax + b} + \\dfrac{B}{cx + d} + \\dfrac{C}{ex + f}$. A repeated factor $(cx + d)^2$ gets a fraction for **each** power: $\\dfrac{A}{ax + b} + \\dfrac{B}{cx + d} + \\dfrac{C}{(cx + d)^2}$. A quadratic factor $cx^2 + d$ that does not factorise gets a linear numerator: $\\dfrac{A}{ax + b} + \\dfrac{Bx + C}{cx^2 + d}$.',
          'Multiply through by the denominator. The result is an **identity**, true for every $x$. The value that makes one factor zero wipes out every term containing that factor; comparing coefficients finds the rest.',
          'If the numerator has the same degree as the denominator, divide first, or start the form with a constant: $\\dfrac{x^2 + x + 4}{(x - 1)(x + 2)} = 1 + \\dfrac{2}{x - 1} - \\dfrac{2}{x + 2}$.'
        ],
        tip: 'Check your constants by putting a value such as $x = 0$ into both sides: they must agree.'
      },
      {
        title: 'The binomial series',
        body: [
          'For any rational power $n$, negative or a fraction, $(1 + x)^n$ expands as an endless series. Only when $n$ is a positive whole number does it stop.',
          'The series is valid only for $|x| < 1$: inside that range the terms shrink and the sum settles on the true value. For example $(1 - x)^{-1} = 1 + x + x^2 + \\ldots$, but at $x = 2$ the terms $1 + 2 + 4 + 8 + \\ldots$ grow for ever, while $\\frac{1}{1 - 2} = -1$.',
          'To adapt the series, replace $x$ by the whole term, in brackets: $(1 - 2x)^{-3}$ uses $u = -2x$, valid for $|2x| < 1$, so $|x| < \\frac{1}{2}$. If the bracket does not start with $1$, take the number out **with its power**: $(4 - x)^{\\frac{1}{2}} = 4^{\\frac{1}{2}}\\left(1 - \\frac{x}{4}\\right)^{\\frac{1}{2}} = 2\\left(1 - \\frac{x}{4}\\right)^{\\frac{1}{2}}$, valid for $|x| < 4$.',
          'Partial fractions and the series work as a team: split, expand each piece, add. The result is valid where **every** piece is valid.'
        ],
        formula: '(1 + x)^n = 1 + nx + \\frac{n(n - 1)}{2!}x^2 + \\frac{n(n - 1)(n - 2)}{3!}x^3 + \\ldots, \\quad |x| < 1',
        tip: 'Bracket the term you substitute. With $u = -2x$, $u^2 = (-2x)^2 = 4x^2$, not $-4x^2$.'
      }
    ],
    keyFacts: [
      {label: 'Modulus inequality', tex: '|x - a| < b \\iff a - b < x < a + b'},
      {label: 'Two moduli: square both sides', tex: '|a| = |b| \\iff a^2 = b^2'},
      {label: 'Remainder theorem', tex: 'p(x) = (x - a)\\,q(x) + p(a)'},
      {label: 'Factor theorem', tex: '(ax + b) \\text{ is a factor of } p(x) \\iff p\\left(-\\tfrac{b}{a}\\right) = 0'},
      {label: 'Partial fractions with a repeated factor', tex: '\\frac{A}{ax + b} + \\frac{B}{cx + d} + \\frac{C}{(cx + d)^2}'},
      {label: 'Binomial series, valid for |x| < 1', tex: '(1 + x)^n = 1 + nx + \\frac{n(n - 1)}{2!}x^2 + \\ldots'}
    ]
  },

  // ---
  examples: [
    {
      title: 'The factor theorem',
      level: 1,
      question: 'Show that $(x + 2)$ is a factor of $p(x) = x^3 - 3x^2 - 6x + 8$, and hence factorise $p(x)$ completely.',
      steps: [
        {text: 'By the factor theorem, $(x + 2)$ is a factor exactly when $p(-2) = 0$, because $x = -2$ is the value that makes $x + 2$ zero.', tex: 'p(-2) = -8 - 12 + 12 + 8 = 0'},
        {text: 'So $(x + 2)$ is a factor. To find the other factor, divide, removing the highest power each time: $x^2(x + 2) = x^3 + 2x^2$ takes care of the $x^3$.', tex: 'x^3 - 3x^2 - 6x + 8 = x^2(x + 2) - 5x^2 - 6x + 8'},
        {text: 'Carry on: $-5x(x + 2) = -5x^2 - 10x$ leaves $4x + 8$, which is exactly $4(x + 2)$. The remainder is $0$, as the factor theorem promised.', tex: '= (x + 2)(x^2 - 5x + 4)'},
        {text: 'Factorise the quadratic: $-1$ and $-4$ multiply to $4$ and add to $-5$.', tex: 'p(x) = (x + 2)(x - 1)(x - 4)'}
      ],
      answer: '$p(x) = (x + 2)(x - 1)(x - 4)$'
    },
    {
      title: 'Two moduli: square both sides',
      level: 2,
      question: 'Solve the inequality $|2x - 1| > |x + 4|$.',
      steps: [
        {text: 'Both sides are moduli, so non-negative, and squaring non-negative numbers keeps an inequality the right way round.', tex: '(2x - 1)^2 > (x + 4)^2'},
        {text: 'Expand both sides and collect everything on the left.', tex: '4x^2 - 4x + 1 > x^2 + 8x + 16 \\iff 3x^2 - 12x - 15 > 0'},
        {text: 'Divide by $3$ (positive, so the sign stays) and factorise to find the critical values $-1$ and $5$.', tex: 'x^2 - 4x - 5 > 0 \\iff (x - 5)(x + 1) > 0'},
        {text: 'This quadratic is positive outside its roots. Check the middle with $x = 0$: $|-1| = 1$ is not greater than $|4| = 4$, so the middle is correctly excluded.', tex: 'x < -1 \\quad \\text{or} \\quad x > 5'}
      ],
      answer: '$x < -1$ or $x > 5$'
    },
    {
      title: 'Exam-style: partial fractions, then a series',
      level: 3,
      question: 'Let $f(x) = \\dfrac{5x^2 + 3x + 1}{(x + 2)(x^2 + 1)}$. (a) Express $f(x)$ in partial fractions. (b) Hence obtain the expansion of $f(x)$ in ascending powers of $x$, up to and including the term in $x^2$.',
      steps: [
        {text: '$x^2 + 1$ does not factorise, so it gets a linear numerator; $(x + 2)$ gets a constant.', tex: '\\frac{5x^2 + 3x + 1}{(x + 2)(x^2 + 1)} = \\frac{A}{x + 2} + \\frac{Bx + C}{x^2 + 1}'},
        {text: 'Multiply through by the denominator. This is an identity, true for every value of $x$.', tex: '5x^2 + 3x + 1 = A(x^2 + 1) + (Bx + C)(x + 2)'},
        {text: 'Put $x = -2$: the second term vanishes, giving $A$. Then compare the $x^2$ terms and the constant terms.', tex: '15 = 5A \\Rightarrow A = 3, \\quad 5 = A + B \\Rightarrow B = 2, \\quad 1 = A + 2C \\Rightarrow C = -1'},
        {text: 'Each piece must now become a number times $(1 + u)^n$.', tex: 'f(x) = \\frac{3}{x + 2} + \\frac{2x - 1}{x^2 + 1}'},
        {text: 'For the first piece take out the $2$, with its power: $2^{-1} = \\frac{1}{2}$. Then use $(1 + u)^{-1} = 1 - u + u^2 - \\ldots$ with $u = \\frac{x}{2}$.', tex: '\\frac{3}{x + 2} = \\frac{3}{2}\\left(1 + \\frac{x}{2}\\right)^{-1} = \\frac{3}{2} - \\frac{3}{4}x + \\frac{3}{8}x^2 - \\ldots'},
        {text: 'For the second, $(1 + x^2)^{-1} = 1 - x^2 + \\ldots$, here with $u = x^2$. Multiply by $(2x - 1)$ and keep the terms up to $x^2$.', tex: '(2x - 1)(1 - x^2 + \\ldots) = -1 + 2x + x^2 + \\ldots'},
        {text: 'Add the two series. Check: $f(0) = \\frac{1}{2}$, the constant term. The pieces need $|x| < 2$ and $|x| < 1$, so this is valid for $|x| < 1$.', tex: 'f(x) = \\frac{1}{2} + \\frac{5}{4}x + \\frac{11}{8}x^2 + \\ldots'}
      ],
      answer: '(a) $f(x) = \\dfrac{3}{x + 2} + \\dfrac{2x - 1}{x^2 + 1}$. (b) $f(x) = \\dfrac{1}{2} + \\dfrac{5}{4}x + \\dfrac{11}{8}x^2 + \\ldots$'
    }
  ],

  // ---
  mistakes: [
    {
      wrong: 'Squaring when one side might be negative: $2x + 5 < |x + 1| \\Rightarrow (2x + 5)^2 < (x + 1)^2 \\Rightarrow -4 < x < -2$.',
      right: 'Split into cases. For $x \\ge -1$: $2x + 5 < x + 1$ gives $x < -4$, impossible. For $x < -1$: $2x + 5 < -x - 1$ gives $x < -2$. The answer is $x < -2$.',
      why: 'Squaring only keeps an inequality true when both sides are non-negative, and $2x + 5$ is negative for $x < -2.5$. Test $x = -5$: $-5 < |-4| = 4$ is true, yet $-5$ is not in $-4 < x < -2$.'
    },
    {
      wrong: 'Taking a number out of the bracket without its power: $(4 - x)^{\\frac{1}{2}} = 4\\left(1 - \\frac{x}{4}\\right)^{\\frac{1}{2}}$.',
      right: '$(4 - x)^{\\frac{1}{2}} = 4^{\\frac{1}{2}}\\left(1 - \\frac{x}{4}\\right)^{\\frac{1}{2}} = 2\\left(1 - \\frac{x}{4}\\right)^{\\frac{1}{2}}$.',
      why: 'The power applies to everything in the bracket, so the $4$ you take out must be raised to it too: $(ab)^n = a^n b^n$. Test $x = 0$: $\\sqrt{4} = 2$, not $4$.'
    },
    {
      wrong: 'One fraction for a repeated factor: $\\dfrac{3x + 1}{(x + 1)(x - 2)^2} = \\dfrac{A}{x + 1} + \\dfrac{B}{(x - 2)^2}$.',
      right: 'Give every power of the repeated factor its own fraction: $\\dfrac{A}{x + 1} + \\dfrac{B}{x - 2} + \\dfrac{C}{(x - 2)^2}$.',
      why: 'The numerator over $(x + 1)(x - 2)^2$ can be any quadratic: three coefficients to match. Two constants cannot do that in general.'
    }
  ],

  // ---
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The diagram shows $y = |2x - 5|$ and $y = 9$. Solve the equation $|2x - 5| = 9$.',
      figure: grid([-4, 9, -1, 12], [{fn: 'abs(2x-5)', color: 'blue', label: '$y = |2x - 5|$'}, {fn: '9', color: 'orange', label: '$y = 9$', labelAt: 2.5}], [1, 2]),
      answer: {type: 'set', values: [7, -2]},
      hint: 'The expression inside the modulus is either $9$ or $-9$. Solve both equations.',
      solution: ['$2x - 5 = 9$ gives $2x = 14$, so $x = 7$.', '$2x - 5 = -9$ gives $2x = -4$, so $x = -2$.', 'So $x = 7$ or $x = -2$: the two points where the line $y = 9$ meets the V.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Solve the inequality $|x - 3| < 5$. Write the solution in the form $p < x < q$ and give the values of $p$ and $q$.',
      answer: {type: 'set', values: [-2, 8], var: null},
      hint: '$|x - 3|$ is the distance of $x$ from $3$. Which numbers are less than $5$ away from $3$?',
      solution: ['$|x - 3| < 5 \\iff -5 < x - 3 < 5$', 'Add $3$ to every part: $-2 < x < 8$.', 'So $p = -2$ and $q = 8$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find the remainder when $x^3 - 4x^2 + 2x + 7$ is divided by $(x - 3)$.',
      answer: {type: 'number', value: 4},
      hint: 'By the remainder theorem, the remainder is the value of the polynomial at the $x$ that makes $x - 3$ zero.',
      solution: ['Let $p(x) = x^3 - 4x^2 + 2x + 7$. By the remainder theorem the remainder is $p(3)$.', '$p(3) = 27 - 36 + 6 + 7 = 4$', 'The remainder is $4$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Which is the correct form for expressing $\\dfrac{3x + 1}{(x + 1)(x - 2)^2}$ in partial fractions?',
      answer: {type: 'mcq', choices: ['$\\dfrac{A}{x + 1} + \\dfrac{B}{x - 2} + \\dfrac{C}{(x - 2)^2}$', '$\\dfrac{A}{x + 1} + \\dfrac{B}{(x - 2)^2}$', '$\\dfrac{A}{x + 1} + \\dfrac{B}{x - 2}$', '$\\dfrac{A}{x + 1} + \\dfrac{B}{x - 2} + \\dfrac{C}{x + 2}$'], correct: 0,
        why: {1: 'A repeated factor needs a fraction for **each** power: $\\dfrac{B}{x - 2}$ as well as $\\dfrac{C}{(x - 2)^2}$.',
          2: 'Fractions over $(x + 1)$ and $(x - 2)$ add up to a fraction over $(x + 1)(x - 2)$: they can never produce the $(x - 2)^2$.',
          3: '$(x - 2)^2$ means $(x - 2)(x - 2)$, not $(x - 2)(x + 2)$.'}},
      hint: 'Count the factors: $(x - 2)$ appears twice. A repeated factor needs one fraction for each power of it.',
      solution: ['$(x + 1)$ is a distinct linear factor: one constant over it.', '$(x - 2)^2$ is a repeated factor: one fraction over $(x - 2)$ and one over $(x - 2)^2$.', 'So the form is $\\dfrac{A}{x + 1} + \\dfrac{B}{x - 2} + \\dfrac{C}{(x - 2)^2}$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Expand $(1 + x)^{-2}$ in ascending powers of $x$, up to and including the term in $x^2$.',
      answer: {type: 'expr', value: '1-2x+3x^2', vars: ['x']},
      hint: 'Use $(1 + x)^n = 1 + nx + \\frac{n(n - 1)}{2}x^2 + \\ldots$ with $n = -2$. Watch the signs in $n(n - 1)$.',
      solution: ['With $n = -2$: $nx = -2x$ and $\\frac{n(n - 1)}{2} = \\frac{(-2)(-3)}{2} = 3$.', '$(1 + x)^{-2} = 1 - 2x + 3x^2 + \\ldots$, valid for $|x| < 1$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Solve the equation $|3x - 2| = |2x + 7|$.',
      answer: {type: 'set', values: [9, -1]},
      hint: 'Both sides are non-negative, so you can square them. Or solve the two cases: the insides are equal, or one is minus the other.',
      solution: ['Either $3x - 2 = 2x + 7$, so $x = 9$,', 'or $3x - 2 = -(2x + 7) = -2x - 7$, so $5x = -5$ and $x = -1$.', 'Check: $|25| = |25|$ and $|-5| = |5|$. So $x = 9$ or $x = -1$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Solve the inequality $2x + 5 < |x + 1|$.',
      answer: {type: 'mcq', choices: ['$x < -2$', '$-4 < x < -2$', '$x < -4$', '$x > -2$'], correct: 0,
        why: {1: 'Squaring is only safe when both sides are non-negative, and $2x + 5$ is negative for $x < -2.5$. Test $x = -5$: $-5 < |-4|$ is true, but $-5$ is not in $-4 < x < -2$.',
          2: '$x < -4$ comes from $2x + 5 < x + 1$, which only applies when $x \\ge -1$, so that case gives nothing. The other case, $x < -1$, gives $2x + 5 < -x - 1$, so $x < -2$.',
          3: 'Test $x = 0$: $5 < |1|$ is false, so values above $-2$ do not work.'}},
      hint: 'Split into the cases $x \\ge -1$ and $x < -1$, or sketch $y = 2x + 5$ and $y = |x + 1|$. Is squaring safe here?',
      solution: ['If $x \\ge -1$: $2x + 5 < x + 1$ gives $x < -4$, which contradicts $x \\ge -1$: no solutions.', 'If $x < -1$: $2x + 5 < -(x + 1)$ gives $3x < -6$, so $x < -2$.', 'The solution is $x < -2$: the line $y = 2x + 5$ crosses the V only once, at $(-2, 1)$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find the remainder when $x^4 + 2x^3 - x^2 + 3x + 1$ is divided by $x^2 + 1$.',
      answer: {type: 'expr', value: 'x+3', vars: ['x']},
      hint: 'Divide the leading term by $x^2$, subtract that multiple of $x^2 + 1$, and repeat until what is left has degree less than $2$.',
      solution: ['$x^2(x^2 + 1) = x^4 + x^2$; subtract to leave $2x^3 - 2x^2 + 3x + 1$.', '$2x(x^2 + 1) = 2x^3 + 2x$; subtract to leave $-2x^2 + x + 1$.', '$-2(x^2 + 1) = -2x^2 - 2$; subtract to leave $x + 3$, which has degree less than $2$.', 'The quotient is $x^2 + 2x - 2$ and the remainder is $x + 3$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The polynomial $p(x) = 2x^3 + ax^2 + bx - 6$, where $a$ and $b$ are constants, has $(x - 2)$ as a factor. When $p(x)$ is divided by $(x + 1)$ the remainder is $-12$. Find $a$ and $b$, giving your answer as $(a, b)$.',
      answer: {type: 'point', value: [-3, 1]},
      hint: 'The factor theorem gives $p(2) = 0$ and the remainder theorem gives $p(-1) = -12$: two equations in $a$ and $b$.',
      solution: ['$p(2) = 16 + 4a + 2b - 6 = 0$, so $2a + b = -5$.', '$p(-1) = -2 + a - b - 6 = -12$, so $a - b = -4$.', 'Add the two equations: $3a = -9$, so $a = -3$, and then $b = 1$.', '$(a, b) = (-3, 1)$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Express $\\dfrac{7x - 4}{(x - 2)(2x + 1)}$ in partial fractions.',
      answer: {type: 'expr', value: '2/(x-2)+3/(2x+1)', vars: ['x'], form: 'expanded'},
      hint: 'Write it as $\\dfrac{A}{x - 2} + \\dfrac{B}{2x + 1}$, multiply through, then choose values of $x$ that make one bracket zero.',
      solution: ['$7x - 4 = A(2x + 1) + B(x - 2)$', '$x = 2$: $10 = 5A$, so $A = 2$.', '$x = -\\frac{1}{2}$: $-\\frac{15}{2} = -\\frac{5}{2}B$, so $B = 3$.', '$\\dfrac{7x - 4}{(x - 2)(2x + 1)} = \\dfrac{2}{x - 2} + \\dfrac{3}{2x + 1}$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Expand $\\sqrt{4 - x}$ in ascending powers of $x$, up to and including the term in $x^2$, simplifying the coefficients.',
      answer: {type: 'expr', value: '2-x/4-x^2/64', vars: ['x']},
      hint: 'Take out the $4$ first, and remember that it is raised to the power $\\frac{1}{2}$ as well.',
      solution: ['$\\sqrt{4 - x} = 4^{\\frac{1}{2}}\\left(1 - \\frac{x}{4}\\right)^{\\frac{1}{2}} = 2\\left(1 - \\frac{x}{4}\\right)^{\\frac{1}{2}}$', '$\\left(1 - \\frac{x}{4}\\right)^{\\frac{1}{2}} = 1 + \\frac{1}{2}\\left(-\\frac{x}{4}\\right) + \\frac{\\frac{1}{2}\\left(-\\frac{1}{2}\\right)}{2}\\left(-\\frac{x}{4}\\right)^2 + \\ldots$', '$= 1 - \\frac{x}{8} - \\frac{x^2}{128} + \\ldots$', 'Multiply by $2$: $\\sqrt{4 - x} = 2 - \\frac{x}{4} - \\frac{x^2}{64} + \\ldots$, valid for $|x| < 4$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'For which values of $x$ is the binomial expansion of $(2 - 5x)^{-1}$ valid?',
      answer: {type: 'mcq', choices: ['$|x| < \\frac{2}{5}$', '$|x| < 1$', '$|x| < \\frac{5}{2}$', '$|x| < 2$'], correct: 0,
        why: {1: 'The condition $|u| < 1$ is about the $u$ in $(1 + u)^n$. Here $(2 - 5x)^{-1} = \\frac{1}{2}\\left(1 - \\frac{5x}{2}\\right)^{-1}$, so $u = -\\frac{5x}{2}$, not $x$.',
          2: 'You need $\\left|\\frac{5x}{2}\\right| < 1$, so $|x| < \\frac{2}{5}$: your fraction is the wrong way up.',
          3: 'Taking out the $2$ leaves $1 - \\frac{5}{2}x$, so the $5$ matters as well as the $2$.'}},
      hint: 'First write $(2 - 5x)^{-1}$ as a number times $(1 + u)^{-1}$. The series is valid when $|u| < 1$.',
      solution: ['$(2 - 5x)^{-1} = 2^{-1}\\left(1 - \\frac{5x}{2}\\right)^{-1}$', 'Valid when $\\left|\\frac{5x}{2}\\right| < 1$, so $|x| < \\frac{2}{5}$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Express $\\dfrac{x^2 - 4x + 13}{(x + 1)(x - 2)^2}$ in the form $\\dfrac{A}{x + 1} + \\dfrac{B}{x - 2} + \\dfrac{C}{(x - 2)^2}$. Give the constants as $(A, B, C)$.',
      answer: {type: 'point', value: [2, -1, 3]},
      hint: 'Multiply through by $(x + 1)(x - 2)^2$. Substituting $x = 2$ and $x = -1$ finds two of the constants; compare the $x^2$ terms for the third.',
      solution: ['$x^2 - 4x + 13 = A(x - 2)^2 + B(x + 1)(x - 2) + C(x + 1)$', '$x = 2$: $9 = 3C$, so $C = 3$. $\\quad x = -1$: $18 = 9A$, so $A = 2$.', 'Compare the $x^2$ terms: $1 = A + B$, so $B = -1$.', '$(A, B, C) = (2, -1, 3)$: the expression is $\\dfrac{2}{x + 1} - \\dfrac{1}{x - 2} + \\dfrac{3}{(x - 2)^2}$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Let $f(x) = \\dfrac{6 + 7x}{(1 + 2x)(2 - x)}$. Express $f(x)$ in partial fractions, and hence obtain the expansion of $f(x)$ in ascending powers of $x$, up to and including the term in $x^2$.',
      answer: {type: 'expr', value: '3-x+9x^2/2', vars: ['x']},
      hint: 'Find $A$ and $B$ in $\\dfrac{A}{1 + 2x} + \\dfrac{B}{2 - x}$ first. For the second fraction, take out the $2$ before you expand.',
      solution: ['$6 + 7x = A(2 - x) + B(1 + 2x)$. $\\quad x = 2$: $20 = 5B$, so $B = 4$. $\\quad x = -\\frac{1}{2}$: $\\frac{5}{2} = \\frac{5}{2}A$, so $A = 1$.', '$f(x) = \\dfrac{1}{1 + 2x} + \\dfrac{4}{2 - x}$', '$(1 + 2x)^{-1} = 1 - 2x + 4x^2 - \\ldots$', '$\\dfrac{4}{2 - x} = 2\\left(1 - \\frac{x}{2}\\right)^{-1} = 2\\left(1 + \\frac{x}{2} + \\frac{x^2}{4} + \\ldots\\right) = 2 + x + \\frac{x^2}{2} + \\ldots$', 'Add: $f(x) = 3 - x + \\frac{9}{2}x^2 + \\ldots$, valid for $|x| < \\frac{1}{2}$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The polynomial $p(x) = 2x^3 + ax^2 - 13x + 6$, where $a$ is a constant, has $(x - 2)$ as a factor. Find the value of $a$, and hence solve the equation $p(x) = 0$. Type the three solutions.',
      answer: {type: 'set', values: [2, 0.5, -3]},
      hint: 'Use $p(2) = 0$ to find $a$. Then divide $p(x)$ by $(x - 2)$ and factorise the quadratic that is left.',
      solution: ['$p(2) = 16 + 4a - 26 + 6 = 0$, so $4a = 4$ and $a = 1$.', '$2x^3 + x^2 - 13x + 6 = (x - 2)(2x^2 + 5x - 3)$', '$2x^2 + 5x - 3 = (2x - 1)(x + 3)$', 'So $x = 2$, $x = \\frac{1}{2}$ or $x = -3$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Solve the inequality $|x - 2| > |2x + 1|$. The solution is an interval $p < x < q$: give the values of $p$ and $q$.',
      answer: {type: 'set', values: [-3, '1/3'], var: null},
      hint: 'Both sides are non-negative, so squaring is safe. Collect everything on one side and factorise.',
      solution: ['$(x - 2)^2 > (2x + 1)^2$', '$x^2 - 4x + 4 > 4x^2 + 4x + 1$, so $3x^2 + 8x - 3 < 0$', '$(3x - 1)(x + 3) < 0$, so $-3 < x < \\frac{1}{3}$', '$p = -3$ and $q = \\frac{1}{3}$. Check $x = 0$: $|-2| = 2 > 1 = |1|$ $\\checkmark$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Express $\\dfrac{x^2 + x + 4}{(x - 1)(x + 2)}$ in partial fractions.',
      answer: {type: 'expr', value: '1+2/(x-1)-2/(x+2)', vars: ['x'], form: 'expanded'},
      hint: 'The numerator and the denominator have the same degree, so divide first: the answer starts with a constant.',
      solution: ['$(x - 1)(x + 2) = x^2 + x - 2$, so $\\dfrac{x^2 + x + 4}{x^2 + x - 2} = 1 + \\dfrac{6}{(x - 1)(x + 2)}$.', '$6 = B(x + 2) + C(x - 1)$. $\\quad x = 1$: $6 = 3B$, so $B = 2$. $\\quad x = -2$: $6 = -3C$, so $C = -2$.', 'So the expression is $1 + \\dfrac{2}{x - 1} - \\dfrac{2}{x + 2}$.']
    }
  ],

  // ---
  generators: [
    {
      // |ax + b| = k, or < k / > k, with whole-number answers
      id: 'g-mod-basic', level: 1,
      make(r) {
        let a, x1, x2, b, k;
        do {
          a = r.pick([1, 2, 2, 3, 4]);
          x2 = r.int(-8, 3); x1 = r.int(x2 + 2, x2 + 12);
          if ((a * (x1 + x2)) % 2 !== 0) x1++;
          b = -a * (x1 + x2) / 2; k = a * (x1 - x2) / 2;
        } while (b === 0);
        const lin = tex.poly([a, b]), ax = tex.term(a, 'x');
        const solveFor = (rhs, rel, xv) => (a === 1 ? `$x ${rel} ${tex.num(xv)}$` : `$${ax} ${rel} ${tex.num(rhs - b)}$, so $x ${rel} ${tex.num(xv)}$`);
        const kind = r.pick(['eq', 'eq', 'lt', 'le', 'gt', 'ge']);
        if (kind === 'eq') {
          return {
            level: 1, calc: false,
            prompt: r.chance(0.5) ? `Solve $|${lin}| = ${k}$.` : `Find the values of $x$ for which $|${lin}| = ${k}$.`,
            answer: {type: 'set', values: [x1, x2]},
            hint: `The expression inside the modulus is either $${k}$ or $-${k}$. Solve both equations.`,
            solution: [`$${lin} = ${k}$ gives ${solveFor(k, '=', x1)}.`, `$${lin} = -${k}$ gives ${solveFor(-k, '=', x2)}.`, `So $x = ${tex.num(x1)}$ or $x = ${tex.num(x2)}$.`]
          };
        }
        const strict = kind === 'lt' || kind === 'gt', s = strict ? '<' : '\\le', g = strict ? '>' : '\\ge';
        if (kind === 'lt' || kind === 'le') {
          const lines = [`$|${lin}| ${s} ${k} \\iff -${k} ${s} ${lin} ${s} ${k}$`,
            `${b > 0 ? `Subtract $${b}$ from` : `Add $${-b}$ to`} every part: $${tex.num(-k - b)} ${s} ${ax} ${s} ${tex.num(k - b)}$`];
          if (a !== 1) lines.push(`Divide every part by $${a}$: $${tex.num(x2)} ${s} x ${s} ${tex.num(x1)}$`);
          lines.push(`So $p = ${tex.num(x2)}$ and $q = ${tex.num(x1)}$.`);
          return {
            level: 1, calc: false,
            prompt: `Solve the inequality $|${lin}| ${s} ${k}$. Write the solution in the form $p ${s} x ${s} q$ and give the values of $p$ and $q$.`,
            answer: {type: 'set', values: [x2, x1], var: null},
            hint: 'Less than means close to zero: the expression inside the modulus lies between the negative and the positive value.',
            solution: lines
          };
        }
        return {
          level: 1, calc: false,
          prompt: `Solve the inequality $|${lin}| ${g} ${k}$. The solution has the form $x ${s} p$ or $x ${g} q$: give the values of $p$ and $q$.`,
          answer: {type: 'set', values: [x2, x1], var: null},
          hint: 'Greater than means far from zero: the expression inside is above the positive value or below the negative one.',
          solution: [`$${lin} ${g} ${k}$ gives ${solveFor(k, g, x1)}.`, `$${lin} ${s} -${k}$ gives ${solveFor(-k, s, x2)}.`,
            `So $x ${s} ${tex.num(x2)}$ or $x ${g} ${tex.num(x1)}$: $p = ${tex.num(x2)}$ and $q = ${tex.num(x1)}$.`]
        };
      }
    },
    {
      // Remainder theorem with a divisor (x − t)
      id: 'g-remainder', level: 1,
      make(r) {
        const deg = r.chance(0.25) ? 4 : 3;
        const cs = [r.pick([1, 1, 2, 3])];
        for (let i = 1; i < deg; i++) cs.push(r.int(-6, 6));
        cs.push(r.nonzero(-9, 9));
        const t = r.nonzero(-3, 3), name = r.pick(['p', 'f']);
        const P = tex.poly(cs), div = `(${tex.poly([1, -t])})`;
        const vals = cs.map((c, i) => c * t ** (deg - i)).filter((v, i) => cs[i] !== 0);
        const R = vals.reduce((s, v) => s + v, 0);
        const named = r.chance(0.5);
        return {
          level: 1, calc: false,
          prompt: named ? `$${name}(x) = ${P}$. Use the remainder theorem to find the remainder when $${name}(x)$ is divided by $${div}$.`
            : `Find the remainder when $${P}$ is divided by $${div}$.`,
          answer: {type: 'number', value: R},
          hint: `Which value of $x$ makes $${div}$ zero? Substitute it into the polynomial.`,
          solution: [`${named ? '' : `Let $${name}(x) = ${P}$. `}By the remainder theorem, the remainder is $${name}(${tex.num(t)})$, because $x = ${tex.num(t)}$ makes $${div}$ zero.`,
            `$${name}(${tex.num(t)}) = ${substituted(cs, t)}$`, `$= ${joinNums(vals)} = ${tex.num(R)}$`,
            R === 0 ? `The remainder is $0$, so $${div}$ is a factor.` : `The remainder is $${tex.num(R)}$.`]
        };
      }
    },
    {
      // |ax + b| = |cx + d|, or the inequality with < or >
      id: 'g-mod-two', level: 2,
      make(r) {
        let a, b, c, d, X1, X2, lo, hi;
        for (;;) {
          a = r.int(1, 4); c = r.int(1, 4); b = r.nonzero(-7, 7); d = r.nonzero(-7, 7);
          if (a === c) continue;
          X1 = Q(d - b, a - c); X2 = Q(-(b + d), a + c);
          if (X1[1] > 3 || X2[1] > 3 || qval(X1) === qval(X2) || Math.abs(qval(X1)) > 10 || Math.abs(qval(X2)) > 10) continue;
          [lo, hi] = qval(X1) < qval(X2) ? [X1, X2] : [X2, X1];
          if (Math.floor(qval(lo)) + 1 < qval(hi)) break;
        }
        const L1 = tex.poly([a, b]), L2 = tex.poly([c, d]);
        const cases = [`Either $${L1} = ${L2}$, so $${tex.poly([a - c, b - d])} = 0$ and $x = ${qtex(X1)}$,`,
          `or $${L1} = -(${L2})$, so $${tex.poly([a + c, b + d])} = 0$ and $x = ${qtex(X2)}$.`];
        const fracs = !qint(X1) || !qint(X2);
        if (r.chance(0.6)) {
          return {
            level: 2, calc: false,
            prompt: `Solve the equation $|${L1}| = |${L2}|$.${fracs ? ' Give any answer that is not a whole number as a fraction.' : ''}`,
            answer: {type: 'set', values: [qplain(X1), qplain(X2)]},
            hint: 'Both sides are non-negative, so you can square them. Or solve the two cases: the insides are equal, or one is minus the other.',
            solution: [...cases, `So $x = ${qtex(X1)}$ or $x = ${qtex(X2)}$.`]
          };
        }
        const sym = r.pick(['<', '>']);
        const between = (sym === '<') === (a > c);
        const m = qval(lo) < 0 && qval(hi) > 0 ? 0 : Math.floor(qval(lo)) + 1;
        const v1 = a * m + b, v2 = c * m + d;
        return {
          level: 2, calc: false,
          prompt: `Solve the inequality $|${L1}| ${sym} |${L2}|$. ${between ? 'Write the solution in the form $p < x < q$ and give $p$ and $q$.' : 'The solution has the form $x < p$ or $x > q$: give $p$ and $q$.'}${fracs ? ' Give any value that is not a whole number as a fraction.' : ''}`,
          answer: {type: 'set', values: [qplain(lo), qplain(hi)], var: null},
          hint: 'First find the critical values, where the two moduli are equal. Then test one value of $x$ between them.',
          solution: [`The critical values are where $|${L1}| = |${L2}|$.`, ...cases,
            `Test $x = ${m}$, between them: $|${tex.num(v1)}| = ${Math.abs(v1)}$ and $|${tex.num(v2)}| = ${Math.abs(v2)}$, so the inequality is ${between ? 'true' : 'false'} between the critical values.`,
            between ? `So $${qtex(lo)} < x < ${qtex(hi)}$.` : `So $x < ${qtex(lo)}$ or $x > ${qtex(hi)}$.`]
        };
      }
    },
    {
      // Factor theorem: find an unknown coefficient, divisor (x − t) or (dx − e)
      id: 'g-factor', level: 2,
      make(r) {
        const [d, e] = r.pick([[1, 1], [1, -1], [1, 2], [1, -2], [1, 3], [1, -3], [2, 1], [2, -1], [2, 3], [2, -3], [3, 1], [3, -1], [3, 2], [3, -2]]);
        const t = Q(e, d);
        let cs, j;
        do {
          const A = d === 1 ? r.pick([1, 2, 3]) : 1, B = r.int(-4, 4), C = r.nonzero(-5, 5);
          cs = [d * A, d * B - e * A, d * C - e * B, -e * C];
          j = r.pick([1, 2, 3]);
        } while (cs[j] === 0);
        const k = cs[j], L = r.pick(['k', 'a']), div = `(${tex.poly([d, -e])})`, T = qtex(t);
        const Tb = qint(t) ? `(${T})` : `\\left(${T}\\right)`;
        let px = '', sub = '', ev = '';
        let S = [0, 1], nk = 0;
        cs.forEach((c, i) => {
          const p = 3 - i, xp = p === 0 ? '' : p === 1 ? 'x' : `x^{${p}}`, tp = p === 0 ? '' : p === 1 ? Tb : `${Tb}^{${p}}`;
          if (i === j) {
            px += `${px ? '+' : ''}${L}${xp}`;
            sub += `${sub ? '+' : ''}${L}${tp}`;
            const s = qletter(qpow(t, p), L);
            ev += (ev && !s.startsWith('-') ? '+' : '') + s;
            return;
          }
          if (!c) return;
          px += tex.term(c, 'x', p, px === '');
          sub += `${c < 0 ? '-' : sub ? '+' : ''}${Math.abs(c) === 1 && p > 0 ? '' : Math.abs(c)}${tp}`;
          const v = qmul([c, 1], qpow(t, p));
          ev += qterm(v, 0, ev === '');
          S = qadd(S, v); nk++;
        });
        const w = qpow(t, 3 - j), rhs = Q(-S[0], S[1]);
        const lines = [`By the factor theorem, $p(${T}) = 0$, since $x = ${T}$ makes $${div}$ zero.`, `$${sub} = 0$`, `$${ev} = 0$`];
        if (nk > 1 && S[0] !== 0) lines.push(`$${qletter(w, L)}${qterm(S, 0)} = 0$`);
        if (!(w[0] === 1 && w[1] === 1)) lines.push(`$${qletter(w, L)} = ${qtex(rhs)}$`);
        lines.push(`$${L} = ${tex.num(k)}$`);
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `$${div}$ is a factor of $p(x) = ${px}$. Find the value of the constant $${L}$.`
            : `Given that $${div}$ is a factor of $p(x) = ${px}$, find the value of $${L}$.`,
          answer: {type: 'number', value: k},
          hint: `Use the factor theorem: substitute the value of $x$ that makes $${div}$ zero, and set the result equal to $0$.`,
          solution: lines
        };
      }
    },
    {
      // Divide a cubic or quartic by a quadratic: quotient or remainder
      id: 'g-divide', level: 2,
      make(r) {
        const D = [1, r.pick([0, 0, 1, -1, 2, -2, 3, -3]), r.nonzero(-4, 4)];
        const Qt = r.chance(0.5) ? [r.pick([1, 2]), r.int(-4, 4), r.int(-5, 5)] : [r.pick([1, 2, 3]), r.nonzero(-5, 5)];
        let R;
        do { R = [r.int(-5, 5), r.int(-6, 6)]; } while (!R[0] && !R[1]);
        const P = addP(mulP(Qt, D), R), Dt = tex.poly(D);
        let rem = P.slice();
        const steps = [];
        for (;;) {
          while (rem.length > 2 && rem[0] === 0) rem.shift();
          if (rem.length <= 2) break;
          const tc = rem[0], pw = rem.length - 3;
          const sub = mulP([tc, ...Array(pw).fill(0)], D);
          rem = addP(rem, sub.map(v => -v)).slice(1);
          const lead = pw === 0 ? (tc === 1 ? '1 \\times ' : tc === -1 ? '-' : tex.num(tc)) : tex.term(tc, 'x', pw);
          steps.push(`$${lead}(${Dt}) = ${tex.poly(sub)}$; subtract to leave $${tex.poly(rem)}$.`);
        }
        const ask = r.pick(['quotient', 'remainder']);
        return {
          level: 2, calc: false,
          prompt: `Find the ${ask} when $${tex.poly(P)}$ is divided by $${Dt}$.`,
          answer: {type: 'expr', value: plain.poly(ask === 'quotient' ? Qt : R), vars: ['x']},
          hint: `Divide the leading term by $x^2$ each time and subtract that multiple of $${Dt}$. Stop when what is left has degree less than $2$.`,
          solution: [...steps, `The quotient is $${tex.poly(Qt)}$ and the remainder is $${tex.poly(R)}$.`]
        };
      }
    },
    {
      // Partial fractions with two distinct linear factors
      id: 'g-partial', level: 2,
      make(r) {
        let a1, p1, p2;
        do { a1 = r.pick([1, 1, 2, 3]); p1 = r.nonzero(-5, 5); p2 = r.nonzero(-5, 5); }
        while (gcd(a1, Math.abs(p1)) !== 1 || p1 === a1 * p2);
        const A = r.nonzero(-5, 5), B = r.nonzero(-4, 5);
        const N = [A + B * a1, A * p2 + B * p1];                 // A(x + p2) + B(a1·x + p1)
        const F1 = tex.poly([a1, p1]), F2 = tex.poly([1, p2]), Nt = tex.poly(N);
        const den = r.chance(0.5) ? `(${F2})(${F1})` : `(${F1})(${F2})`;
        const r1 = Q(-p1, a1), r2 = [-p2, 1];
        const N1 = evalQ(N, r1), F2r1 = evalQ([1, p2], r1), N2 = evalQ(N, r2), F1r2 = evalQ([a1, p1], r2);
        const ansTex = dfrac(A, F1, true) + dfrac(B, F2, false);
        return {
          level: 2, calc: false,
          prompt: `Express $\\dfrac{${Nt}}{${den}}$ in partial fractions.`,
          answer: {type: 'expr', value: `${A}/(${plain.poly([a1, p1])})${B < 0 ? '-' : '+'}${Math.abs(B)}/(${plain.poly([1, p2])})`, vars: ['x'], form: 'expanded'},
          hint: `Write it as $\\dfrac{A}{${F1}} + \\dfrac{B}{${F2}}$ and multiply through by $${den}$. Which values of $x$ make each bracket zero?`,
          solution: [`$${Nt} = A(${F2}) + B(${F1})$`,
            `Put $x = ${qtex(r1)}$: $${qtex(N1)} = ${qletter(F2r1, 'A')}$, so $A = ${A}$.`,
            `Put $x = ${qtex(r2)}$: $${qtex(N2)} = ${qletter(F1r2, 'B')}$, so $B = ${B}$.`,
            `So $\\dfrac{${Nt}}{${den}} = ${ansTex}$.`]
        };
      }
    },
    {
      // (1 + kx)^n for rational n: first three terms, or one coefficient
      id: 'g-binomial', level: 2,
      make(r) {
        let n, k, c;
        do {
          n = r.pick([[-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [1, 3], [3, 2], [-1, 3]]);
          k = r.pick([[1, 1], [-1, 1], [2, 1], [-2, 1], [3, 1], [-3, 1], [1, 2], [-1, 2], [1, 3]]);
          c = binom(n).slice(0, 3).map((q, i) => qmul(q, qpow(k, i)));
        } while (c[2][1] > 32);
        const base = `1${qterm(k, 1, false)}`, N = qtex(n), U = qterm(k, 1, true);
        const shown = shownPower(base, n, r.chance(0.5)), coef = r.chance(0.35);
        const lines = shown === `(${base})^{${N}}` ? [] : [`$${shown} = (${base})^{${N}}$`];
        lines.push(`Use $(1 + u)^n = 1 + nu + \\frac{n(n - 1)}{2!}u^2 + \\ldots$ with $n = ${N}$ and $u = ${U}$:`,
          `$${coef ? '' : `1 + (${N})(${U}) + `}\\frac{(${N})(${qtex(qadd(n, [-1, 1]))})}{2}(${U})^2${coef ? ` = ${qterm(c[2], 2, true)}` : ' + \\ldots'}$`);
        const valid = `valid for $|${U}| < 1$${U === 'x' ? '' : `, that is $|x| < ${qtex(Q(k[1], Math.abs(k[0])))}$`}`;
        if (!coef) {
          lines.push(`$= ${qseries(c)} + \\ldots$, ${valid}.`);
          return {
            level: 2, calc: false,
            prompt: `Expand $${shown}$ in ascending powers of $x$, up to and including the term in $x^2$.`,
            answer: {type: 'expr', value: qseriesPlain(c), vars: ['x']},
            hint: 'Write it as $(1 + u)^n$ and use the binomial series. Put $u$ in brackets when you square it.',
            solution: lines
          };
        }
        lines.push(`So the coefficient of $x^2$ is $${qtex(c[2])}$ (the series is ${valid}).`);
        return {
          level: 2, calc: false,
          prompt: `Find the coefficient of $x^2$ in the expansion of $${shown}$ in ascending powers of $x$.`,
          answer: qint(c[2]) ? {type: 'number', value: c[2][0]} : {type: 'number', value: qval(c[2]), exact: qplain(c[2])},
          hint: `Use the $u^2$ term of $(1 + u)^n$ with $n = ${N}$. Bracket $u$ before you square it.`,
          solution: lines
        };
      }
    },
    {
      // (a + bx)^n: take a^n out first; expand, or one coefficient of (c + dx)(a + bx)^n
      id: 'g-binomial-a', level: 3,
      make(r) {
        const [a, n, an] = r.pick([[2, [-1, 1], [1, 2]], [3, [-1, 1], [1, 3]], [4, [-1, 1], [1, 4]], [2, [-2, 1], [1, 4]], [3, [-2, 1], [1, 9]],
          [4, [1, 2], [2, 1]], [9, [1, 2], [3, 1]], [4, [-1, 2], [1, 2]], [9, [-1, 2], [1, 3]], [8, [1, 3], [2, 1]], [2, [-3, 1], [1, 8]]]);
        const b = r.pick([1, -1, 2, -2, 3, -3]), u = Q(b, a), bc = binom(n);
        const inner = [0, 1, 2].map(i => qmul(bc[i], qpow(u, i))), e = inner.map(q => qmul(q, an));
        const N = qtex(n), base = `${a}${tex.coef(b, 'x')}`, U = qterm(u, 1, true), oneU = `1${qterm(u, 1, false)}`;
        const anT = qtex(an), shown = shownPower(base, n, r.chance(0.4));
        const lines = [`$(${base})^{${N}} = ${a}^{${N}}\\left(${oneU}\\right)^{${N}} = ${anT}\\left(${oneU}\\right)^{${N}}$`,
          `$\\left(${oneU}\\right)^{${N}} = 1 + (${N})(${U}) + \\frac{(${N})(${qtex(qadd(n, [-1, 1]))})}{2}(${U})^2 + \\ldots = ${qseries(inner)} + \\ldots$`,
          `Multiply by $${anT}$: $${shown} = ${qseries(e)} + \\ldots$`];
        const valid = `Valid for $|${U}| < 1$, that is $|x| < ${qtex(Q(a, Math.abs(b)))}$.`;
        if (r.chance(0.5)) {
          return {
            level: 3, calc: false,
            prompt: `Expand $${shown}$ in ascending powers of $x$, up to and including the term in $x^2$, simplifying the coefficients.`,
            answer: {type: 'expr', value: qseriesPlain(e), vars: ['x']},
            hint: `Take the $${a}$ out of the bracket first, and raise it to the power $${N}$ as well.`,
            solution: [...lines, valid]
          };
        }
        let c0, d1, pw, coef;
        do {
          c0 = r.pick([1, 2, 3]); d1 = r.nonzero(-3, 3); pw = r.pick([1, 2]);
          coef = qadd(qmul([c0, 1], e[pw]), qmul([d1, 1], e[pw - 1]));
        } while (coef[0] === 0);
        const front = `${c0}${tex.coef(d1, 'x')}`;
        const disp = n[1] === 1 && n[0] < 0 ? `\\dfrac{${front}}{${n[0] === -1 ? base : `(${base})^{${-n[0]}}`}}` : `(${front})${shown}`;
        const xp = pw === 1 ? 'x' : 'x^2';
        return {
          level: 3, calc: false,
          prompt: `Find the coefficient of $${xp}$ in the expansion of $${disp}$ in ascending powers of $x$.`,
          answer: qint(coef) ? {type: 'number', value: coef[0]} : {type: 'number', value: qval(coef), exact: qplain(coef)},
          hint: `Expand the power part first (take the $${a}$ out with its power). Then two products give a term in $${xp}$.`,
          solution: [...lines,
            `In $(${front})\\left(${qseries(e)} + \\ldots\\right)$ the $${xp}$ terms come from $${c0} \\times ${qpar(e[pw])}${xp}$ and $${tex.term(d1, 'x')} \\times ${qpar(e[pw - 1])}${pw === 2 ? 'x' : ''}$.`,
            `Coefficient: $${c0} \\times ${qpar(e[pw])} + ${d1 < 0 ? `(${d1})` : d1} \\times ${qpar(e[pw - 1])} = ${qtex(coef)}$`]
        };
      }
    },
    {
      // Partial fractions, then expand each piece and add (Cambridge 'hence' question)
      id: 'g-pf-series', level: 3,
      make(r) {
        const FACT = [[1, 1], [1, -1], [1, 2], [1, -2], [1, 3], [1, -3], [2, 1], [2, -1]];
        const ser = ([s, t], C) => [0, 1, 2].map(i => qmul(Q(C, s), qpow(Q(-t, s), i)));
        let f1, f2, A, B, e1, e2, S;
        for (;;) {
          f1 = r.pick(FACT); f2 = r.pick(FACT);
          if (f1[0] * f2[1] === f2[0] * f1[1]) continue;           // same root
          A = r.nonzero(-4, 4); B = r.nonzero(-4, 4);
          e1 = ser(f1, A); e2 = ser(f2, B);
          S = [0, 1, 2].map(i => qadd(e1[i], e2[i]));
          if (S.every(q => q[0] !== 0 && q[1] <= 16)) break;
        }
        const N = [A * f2[0] + B * f1[0], A * f2[1] + B * f1[1]];   // constant, x coefficient
        const Nt = N[0] === 0 ? tex.term(N[1], 'x') : `${N[0]}${tex.coef(N[1], 'x')}`;
        const F1 = asc(f1), F2 = asc(f2);
        const r1 = Q(-f1[0], f1[1]), r2 = Q(-f2[0], f2[1]);
        const lin = (f, x) => qadd([f[0], 1], qmul([f[1], 1], x));
        const Nat = x => qadd([N[0], 1], qmul([N[1], 1], x));
        const piece = ([s, t], C, ee) => {
          const pre = Q(C, s), preT = pre[0] === 1 && pre[1] === 1 ? '' : pre[0] === -1 && pre[1] === 1 ? '-' : qtex(pre);
          return `$${dfrac(C, F(s, t), true)} = ${preT}\\left(1${qterm(Q(t, s), 1, false)}\\right)^{-1} = ${qseries(ee)} + \\ldots$`;
        };
        const F = (s, t) => asc([s, t]);
        const lim = [f1, f2].map(([s, t]) => Q(s, Math.abs(t))).sort((p, q) => qval(p) - qval(q))[0];
        return {
          level: 3, calc: false,
          prompt: `Let $f(x) = \\dfrac{${Nt}}{(${F1})(${F2})}$. Express $f(x)$ in partial fractions, and hence obtain the expansion of $f(x)$ in ascending powers of $x$, up to and including the term in $x^2$.`,
          answer: {type: 'expr', value: qseriesPlain(S), vars: ['x']},
          hint: `Find $A$ and $B$ in $\\dfrac{A}{${F1}} + \\dfrac{B}{${F2}}$ first. Then write each fraction as a number times $(1 + u)^{-1}$ and expand.`,
          solution: [`$${Nt} = A(${F2}) + B(${F1})$`,
            `$x = ${qtex(r1)}$: $${qtex(Nat(r1))} = ${qletter(lin(f2, r1), 'A')}$, so $A = ${A}$. $\\quad x = ${qtex(r2)}$: $${qtex(Nat(r2))} = ${qletter(lin(f1, r2), 'B')}$, so $B = ${B}$.`,
            `$f(x) = ${dfrac(A, F1, true)}${dfrac(B, F2, false)}$`,
            piece(f1, A, e1), piece(f2, B, e2),
            `Add: $f(x) = ${qseries(S)} + \\ldots$, valid for $|x| < ${qtex(lim)}$.`]
        };
      }
    }
  ],

  // ---
  // Colours: the V of |2x − 3| yellow, |x + 1| green; curves blue; key points and solution sets pink.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'board',
        beats: [
          {say: 'Paper three algebra gives you four tools: the modulus, dividing polynomials, partial fractions and the binomial series.',
            do: [{title: 'Four algebra tools'}, {list: ['The modulus: distance from zero', 'Dividing polynomials: remainders and factors', 'Partial fractions', 'The binomial series for any rational power']}]},
          {say: 'They work as a team. Partial fractions split one hard fraction into two simple ones.',
            do: [{math: '\\frac{5x + 1}{(x - 1)(x + 2)} = \\frac{2}{x - 1} + \\frac{3}{x + 2}', id: 'pf'}]},
          {say: 'Then the binomial series turns each one into powers of x.',
            do: [{math: '\\frac{2}{x - 1} = -2 - 2x - 2x^2 - \\ldots', id: 'ser', note: 'valid for $|x| < 1$'}]}
        ]
      },
      {
        chapter: 'Modulus',
        layout: 'split',
        figure: {view: [-3, 8, -1.5, 8], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'The modulus is distance from zero, so never negative. Start with y equals two x minus three.',
            do: [{title: 'The modulus'}, {draw: {fn: '2x-3', id: 'L', color: 'blue', label: '$y = 2x - 3$'}}, {math: 'y = 2x - 3', id: 'g'}]},
          {say: 'The modulus flips the part below the axis upwards: a V, with its corner where two x minus three is zero.',
            do: [{fade: 'L'}, {draw: [{fn: 'abs(2x-3)', id: 'V', color: 'yellow'}, {label: [4.3, 1.4], text: '$y = |2x - 3|$', anchor: 'e', color: 'yellow'}, {point: [1.5, 0], color: 'pink'}]},
              {replace: 'g', math: 'y = |2x - 3|'}]},
          {say: 'Add a second V: y equals the modulus of x plus one. Where do the two graphs cross?',
            do: [{draw: [{fn: 'abs(x+1)', color: 'green'}, {label: [4.3, 3.3], text: '$y = |x + 1|$', anchor: 'e', color: 'green'}]}, {math: '|2x - 3| = |x + 1|', id: 'eq'}]},
          {say: 'Both sides are never negative, so squaring is safe: equal moduli means equal squares.',
            do: [{math: '(2x - 3)^2 = (x + 1)^2', id: 'sq', note: '$|a| = |b| \\iff a^2 = b^2$'}]},
          {say: 'Expand, collect and factorise. x is two thirds or four: exactly where the graphs cross.',
            do: [{math: '3x^2 - 14x + 8 = 0', id: 'qd'}, {math: '(3x - 2)(x - 4) = 0', id: 'fq'},
              {draw: [{seg: [[0.6667, 0], [0.6667, 1.6667]], color: 'muted', dashed: true}, {seg: [[4, 0], [4, 5]], color: 'muted', dashed: true},
                {point: [0.6667, 1.6667], color: 'pink'}, {point: [4, 5], color: 'pink', label: '$(4, 5)$', anchor: 'se'}]},
              {math: 'x = \\tfrac{2}{3} \\quad \\text{or} \\quad x = 4', id: 'ans'}]},
          {say: 'Between the crossings the yellow V is lower. So two thirds is less than x is less than four.',
            do: [{draw: [{shade: {fn: 'abs(x+1)', from: 0.6667, to: 4, to2: 'abs(2x-3)'}, id: 'gap', color: 'pink'}, {seg: [[0.6667, 0], [4, 0]], color: 'pink'}]},
              {math: '|2x - 3| < |x + 1| \\iff \\tfrac{2}{3} < x < 4', id: 'ineq'}, {box: 'ineq'}]}
        ]
      },
      {
        chapter: 'Dividing polynomials',
        layout: 'split',
        figure: {view: [-4, 3, -5, 18], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Divide x cubed plus two x squared minus five x plus one by x minus two. Remove the highest power each time.',
            do: [{title: 'Dividing polynomials'}, {math: 'f(x) = x^3 + 2x^2 - 5x + 1', id: 'f'},
              {draw: {fn: 'x^3+2x^2-5x+1', domain: [-3.7, 2.55], id: 'C', color: 'blue', label: '$y = f(x)$'}}]},
          {say: 'x squared lots of x minus two removes the x cubed. Then four x lots, then three lots. Seven is left over.',
            do: [{math: '= x^2(x - 2) + 4x^2 - 5x + 1', id: 's1'}, {math: '= x^2(x - 2) + 4x(x - 2) + 3x + 1', id: 's2'},
              {math: '= x^2(x - 2) + 4x(x - 2) + 3(x - 2) + 7', id: 's3'}]},
          {say: 'So the quotient is x squared plus four x plus three, and the remainder is seven.',
            do: [{math: '= (x - 2)(x^2 + 4x + 3) + 7', id: 'res'}, {box: 'res'}]},
          {say: 'Put x equals two: the bracket vanishes, so f of two is the remainder. That is the remainder theorem.',
            do: [{math: 'f(2) = 0 + 7 = 7', id: 'rt', note: 'remainder theorem'},
              {draw: [{seg: [[2, 0], [2, 7]], color: 'pink', dashed: true}, {point: [2, 7], id: 'P', color: 'pink', label: '$(2, 7)$', anchor: 'nw'}]}]},
          {say: 'If f of a is zero, x minus a is a factor: the factor theorem.',
            do: [{math: 'f(a) = 0 \\iff (x - a) \\text{ is a factor}', id: 'ft', note: 'factor theorem'}]},
          {say: 'Your turn. What is the remainder when f of x is divided by x plus two?',
            do: [{clear: 'board'}, {math: 'f(x) = x^3 + 2x^2 - 5x + 1', id: 'tq', note: 'divide by $(x + 2)$'},
              {try: 'Find the remainder when $f(x)$ is divided by $(x + 2)$.', seconds: 7}]},
          {say: 'Put x equals minus two: minus eight plus eight plus ten plus one. The remainder is eleven.',
            do: [{answer: '$f(-2) = -8 + 8 + 10 + 1 = 11$'},
              {draw: [{seg: [[-2, 0], [-2, 11]], color: 'pink', dashed: true}, {point: [-2, 11], color: 'pink', label: '$(-2, 11)$', anchor: 'n'}]}]}
        ]
      },
      {
        chapter: 'Partial fractions',
        layout: 'board',
        beats: [
          {say: 'Partial fractions undo adding fractions. Give each factor of the denominator its own fraction.',
            do: [{title: 'Partial fractions'}, {math: '\\frac{5x + 1}{(x - 1)(x + 2)} = \\frac{A}{x - 1} + \\frac{B}{x + 2}', id: 'form'}]},
          {say: 'Multiply through by the denominator. This identity is true for every x.',
            do: [{math: '5x + 1 = A(x + 2) + B(x - 1)', id: 'id', note: 'true for every $x$'}]},
          {say: 'Put x equals one, and the B term vanishes: six equals three A, so A is two.',
            do: [{math: 'x = 1: \\quad 6 = 3A \\Rightarrow A = 2', id: 'a'}]},
          {say: 'Put x equals minus two: minus nine equals minus three B, so B is three.',
            do: [{math: 'x = -2: \\quad -9 = -3B \\Rightarrow B = 3', id: 'b'},
              {math: '\\frac{5x + 1}{(x - 1)(x + 2)} = \\frac{2}{x - 1} + \\frac{3}{x + 2}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Other denominators: a repeated factor needs a fraction for each power.',
            do: [{clear: 'board'}, {text: 'Other denominators', tone: 'accent'},
              {math: '\\frac{\\ldots}{(ax + b)(cx + d)^2} = \\frac{A}{ax + b} + \\frac{B}{cx + d} + \\frac{C}{(cx + d)^2}', id: 'rep'}]},
          {say: 'A quadratic factor that will not factorise gets a linear numerator: B x plus C.',
            do: [{math: '\\frac{\\ldots}{(ax + b)(cx^2 + d)} = \\frac{A}{ax + b} + \\frac{Bx + C}{cx^2 + d}', id: 'quad'}]}
        ]
      },
      {
        chapter: 'Binomial series',
        layout: 'split',
        figure: {view: [-3, 3, -3, 6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'For any rational n, one plus x to the n has an endless series, valid only when the modulus of x is less than one.',
            do: [{title: 'The binomial series'}, {math: '(1 + x)^n = 1 + nx + \\frac{n(n - 1)}{2!}x^2 + \\ldots', id: 'bs'},
              {math: '\\text{valid for } |x| < 1', id: 'v'}]},
          {say: 'With n equals minus one, and minus x in place of x, every coefficient is one.',
            do: [{math: '(1 - x)^{-1} = 1 + x + x^2 + x^3 + \\ldots', id: 'geo'},
              {draw: [{fn: '1/(1-x)', domain: [-3, 0.83], color: 'blue'}, {fn: '1/(1-x)', domain: [1.34, 3], color: 'blue'},
                {label: [-2.9, 2], text: '$y = \\frac{1}{1 - x}$', anchor: 'e', color: 'blue'}]}]},
          {say: 'Four terms of the series, in pink, follow the curve closely near zero, inside the shaded band.',
            do: [{draw: [{shade: {fn: '6', from: -1, to: 1, to2: '-3'}, id: 'band', color: 'green'}, {fn: '1+x+x^2+x^3', id: 'S', color: 'pink'}, {label: [-2.9, 5], text: '$1 + x + x^2 + x^3$', anchor: 'e', color: 'pink'}]}]},
          {say: 'Towards the edges of the band they drift apart, and outside it they part company. So every expansion must say where it is valid.',
            do: [{highlight: 'S'}, {text: 'Outside $|x| < 1$ the series runs away.', tone: 'warn'}]},
          {say: 'Your turn. Use n equals one half to expand the square root of one plus x, up to x squared.',
            do: [{clear: 'board'}, {math: '(1 + x)^{\\frac{1}{2}}', id: 'tq'}, {try: 'Expand $(1 + x)^{\\frac{1}{2}}$ up to the term in $x^2$.', seconds: 8}]},
          {say: 'n times n minus one, over two, is minus an eighth. So: one plus a half x, minus an eighth x squared.',
            do: [{answer: '$(1 + x)^{\\frac{1}{2}} = 1 + \\tfrac{1}{2}x - \\tfrac{1}{8}x^2 + \\ldots$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. Expand our f of x in ascending powers of x, up to the term in x squared.',
            do: [{title: 'Exam-style'}, {math: 'f(x) = \\frac{5x + 1}{(x - 1)(x + 2)} = \\frac{2}{x - 1} + \\frac{3}{x + 2}', id: 'f'}]},
          {say: 'Each bracket must start with one. The first is minus two, times one minus x, to the minus one.',
            do: [{math: '\\frac{2}{x - 1} = -2(1 - x)^{-1} = -2 - 2x - 2x^2 - \\ldots', id: 'p1'}]},
          {say: 'For the second, take out the two. Raised to the power minus one, it becomes one half.',
            do: [{math: '\\frac{3}{x + 2} = \\frac{3}{2}\\left(1 + \\frac{x}{2}\\right)^{-1}', id: 'p2', note: '$2^{-1} = \\frac{1}{2}$'}]},
          {say: 'Its series is one minus a half x plus a quarter x squared. Times three halves gives this.',
            do: [{replace: 'p2', math: '\\frac{3}{x + 2} = \\frac{3}{2}\\left(1 + \\frac{x}{2}\\right)^{-1} = \\frac{3}{2} - \\frac{3}{4}x + \\frac{3}{8}x^2 - \\ldots'}]},
          {say: 'Add the two series: minus a half, minus eleven quarters x, minus thirteen eighths x squared.',
            do: [{fade: 'f'}, {math: 'f(x) = -\\frac{1}{2} - \\frac{11}{4}x - \\frac{13}{8}x^2 - \\ldots', id: 'ans'}, {box: 'ans'}]},
          {say: 'The first series needs the modulus of x below one, the second below two. So the answer is valid below one.',
            do: [{math: '|x| < 1 \\ \\text{and} \\ \\left|\\tfrac{x}{2}\\right| < 1 \\Rightarrow |x| < 1', id: 'val'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'split',
        figure: {view: [-7, 2, -6, 7], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'A classic trap: two x plus five is less than the modulus of x plus one. Why not square both sides?',
            do: [{title: 'Common mistake'}, {math: '2x + 5 < |x + 1|', id: 'q'},
              {draw: [{fn: 'abs(x+1)', color: 'yellow'}, {fn: '2x+5', color: 'blue'}, {label: [0.15, 3.9], text: '$y = |x + 1|$', anchor: 'e', color: 'yellow'},
                {label: [-3.6, -4.6], text: '$y = 2x + 5$', anchor: 'e', color: 'blue'}]}]},
          {say: 'Squaring gives minus four is less than x is less than minus two. But that is wrong.',
            do: [{math: '(2x + 5)^2 < (x + 1)^2', id: 'sq'}, {math: '-4 < x < -2', id: 'w', note: 'wrong'}, {strike: 'w'}]},
          {say: 'The graphs show the truth: the line is below the V for every x less than minus two, even minus six.',
            do: [{draw: [{shade: {fn: 'abs(x+1)', from: -7, to: -2, to2: '2x+5'}, id: 'sol', color: 'pink'}, {point: [-2, 1], color: 'pink'}]},
              {math: 'x < -2', id: 'r'}, {box: 'r'}]},
          {say: 'Squaring is only safe when both sides are non-negative. At minus four the line is at minus three, not plus three.',
            do: [{draw: [{seg: [[-4, -3], [-4, 3]], color: 'muted', dashed: true}, {point: [-4, -3], color: 'blue'}, {point: [-4, 3], color: 'yellow'}]},
              {text: 'Square only when both sides are $\\ge 0$.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Two moduli: square both sides. Otherwise, use cases or a sketch.',
            do: [{title: 'Recap'}, {list: ['Two moduli: square both sides. Otherwise use cases or a sketch.']}]},
          {say: 'Dividing by x minus a leaves f of a. Partial fractions give each factor, and each power, its own fraction.',
            do: [{list: ['Dividing by $(x - a)$ leaves the remainder $f(a)$.', 'Partial fractions: a fraction for each factor and each power.']}]},
          {say: 'Take the constant out with its power, and state where each series is valid. Now try the practice questions.',
            do: [{list: ['Series: take out the constant with its power, and state $|x| < \\ldots$']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
