// Polynomials and their roots: remainder and factor theorems, division by linear and quadratic divisors,
// Vieta's formulas for cubics and quartics, symmetric functions and power sums of roots (Newton's identities
// for p2, p3, p4), P(1) and P(−1) for coefficient sums, the rational root theorem, comparing coefficients,
// and building a polynomial from its values (P(x) − g(x) has known roots).
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** "x - 3", "x + 2", "x" for the divisor x − a. */
const lin = a => (a === 0 ? 'x' : a < 0 ? `x + ${-a}` : `x - ${a}`);
/** Value of a polynomial (coefficients highest power first) at x. */
const evalPoly = (c, x) => c.reduce((s, k) => s * x + k, 0);
/** A number ready to be substituted: −3 → (−3). */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Monic cubic x³ − e1 x² + e2 x − e3 as TeX. */
const cubic = (e1, e2, e3) => tex.poly([1, -e1, e2, -e3]);
/** "(x - 3)" as a factor, or a bare "x". */
const fac = a => (a === 0 ? 'x' : `(${lin(a)})`);
/** Linear combination of [coefficient, symbol] pairs as TeX, zero terms skipped. */
const lc = pairs => pairs.filter(([c]) => c !== 0).map(([c, v], i) => tex.coef(c, v, i === 0)).join(' ') || '0';
/** "3p + q", "-p + q", "q": the remainder px + q evaluated at x = a. */
const pq = a => (a === 0 ? 'q' : `${tex.term(a, 'p', 1)} + q`);

export default {
  id: 'al-polynomials',
  title: 'Polynomials & their roots',
  unit: 'algebra',
  tier: 'advanced',
  requires: ['al-quadratics'],
  contests: ['AMC 12', 'AIME', 'UKMT Senior', 'Euclid', 'BMO1'],
  summary: 'Use the remainder theorem, Vieta’s formulas and the values P(1) and P(−1) to answer questions about roots and coefficients without ever finding the roots.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Contest polynomial problems almost never want you to solve the equation. They ask for the sum of the squares of the roots, a remainder, or the sum of the coefficients of something enormous, and each has a one-line route through a single idea: a root is a factor, the coefficients are symmetric functions of the roots, and plugging in a clever value of $x$ reads off information for free.',
    sections: [
      {
        title: 'The remainder and factor theorems',
        body: [
          'Dividing $P(x)$ by $x - a$ gives a quotient $Q(x)$ and a constant remainder $R$: $P(x) = (x - a)Q(x) + R$. Put $x = a$ and the first term vanishes, so $R = P(a)$. This is the **remainder theorem**. In particular $x - a$ is a factor exactly when $P(a) = 0$: the **factor theorem**.',
          'Dividing by a quadratic leaves a remainder of degree at most $1$, say $px + q$. If the quadratic is $(x - a)(x - b)$ with $a \\ne b$, then $P(a) = pa + q$ and $P(b) = pb + q$: two equations for the two unknowns. You never need to do the long division.',
          'Watch the sign: dividing by $x + 2$ means $a = -2$, so the remainder is $P(-2)$.'
        ],
        formula: 'P(x) = (x - a)\\,Q(x) + P(a)',
        tip: 'For huge powers, such as $x^{100}$ divided by $x^2 - 1$, evaluate at the roots $\\pm 1$ of the divisor: only the remainder survives.'
      },
      {
        title: 'Vieta’s formulas',
        body: [
          'If $ax^3 + bx^2 + cx + d$ has roots $r, s, t$, then it equals $a(x - r)(x - s)(x - t)$. Expanding and comparing coefficients gives **Vieta’s formulas** (named after François Viète): $r + s + t = -\\tfrac{b}{a}$, $rs + st + tr = \\tfrac{c}{a}$ and $rst = -\\tfrac{d}{a}$. The signs alternate, starting with a minus.',
          'For a quartic $ax^4 + bx^3 + cx^2 + dx + e$ the pattern continues: the sum of the roots is $-\\tfrac{b}{a}$, the sum of products of pairs is $\\tfrac{c}{a}$, of triples is $-\\tfrac{d}{a}$, and the product of all four is $\\tfrac{e}{a}$.',
          'Vieta’s formulas hold for complex roots too, so you can use them even when the roots are not real.'
        ],
        formula: 'r + s + t = -\\frac{b}{a}, \\quad rs + st + tr = \\frac{c}{a}, \\quad rst = -\\frac{d}{a}'
      },
      {
        title: 'Symmetric expressions and power sums',
        body: [
          'Any expression that stays the same when the roots are swapped can be written using the three Vieta sums $e_1 = r + s + t$, $e_2 = rs + st + tr$, $e_3 = rst$. The workhorses are $r^2 + s^2 + t^2 = e_1^2 - 2e_2$ and $\\tfrac1r + \\tfrac1s + \\tfrac1t = \\tfrac{e_2}{e_3}$.',
          'For higher powers, use the equation itself. Each root satisfies $r^3 = e_1 r^2 - e_2 r + e_3$; add the three versions and you get **Newton’s identity** $p_3 = e_1 p_2 - e_2 p_1 + 3e_3$, where $p_k = r^k + s^k + t^k$. Multiplying by $r$ first gives $p_4 = e_1 p_3 - e_2 p_2 + e_3 p_1$.',
          'Products like $(r + s)(s + t)(t + r)$ yield to a trick: $r + s = e_1 - t$, so the product is $(e_1 - r)(e_1 - s)(e_1 - t)$, which is the monic polynomial evaluated at $e_1$.'
        ],
        formula: 'p_3 = e_1 p_2 - e_2 p_1 + 3e_3'
      },
      {
        title: 'Plugging in special values',
        body: [
          '$P(1)$ is the **sum of the coefficients**, because every power of $1$ is $1$. $P(0)$ is the constant term. $P(-1)$ is the **alternating sum** $a_0 - a_1 + a_2 - \\dots$.',
          'Adding and subtracting separates the even and odd coefficients: $a_0 + a_2 + a_4 + \\dots = \\tfrac{P(1) + P(-1)}{2}$ and $a_1 + a_3 + \\dots = \\tfrac{P(1) - P(-1)}{2}$. This works on $(x^2 - x + 2)^5$ without expanding a thing.'
        ],
        formula: 'a_0 + a_2 + a_4 + \\dots = \\frac{P(1) + P(-1)}{2}'
      },
      {
        title: 'Rational roots and building polynomials',
        body: [
          'The **rational root theorem**: if $\\tfrac{p}{q}$ in lowest terms is a root of a polynomial with integer coefficients, then $p$ divides the constant term and $q$ divides the leading coefficient. For a monic polynomial every rational root is an integer dividing the constant term. Test the candidates, then divide out the factor you find.',
          'To **build** a polynomial from conditions, look for a related polynomial whose roots you know. If a monic cubic has $P(1) = 1$, $P(2) = 2$, $P(3) = 3$, then $P(x) - x$ is a monic cubic with roots $1, 2, 3$, so $P(x) = (x - 1)(x - 2)(x - 3) + x$.',
          'Two polynomials that agree for every $x$ have the same coefficients. **Comparing coefficients** turns an identity such as $x^3 + ax + b = (x - 1)^2(x + c)$ into simple equations.'
        ],
        tip: 'Degree is information: a polynomial of degree $n$ that has more than $n$ roots must be the zero polynomial.'
      }
    ],
    keyFacts: [
      {label: 'Remainder theorem', tex: 'P(x) \\div (x - a) \\text{ leaves } P(a)'},
      {label: 'Vieta for $ax^3 + bx^2 + cx + d$', tex: 'e_1 = -\\tfrac{b}{a},\\; e_2 = \\tfrac{c}{a},\\; e_3 = -\\tfrac{d}{a}'},
      {label: 'Sum of squares of the roots', tex: 'r^2 + s^2 + t^2 = e_1^2 - 2e_2'},
      {label: 'Sum of reciprocals of the roots', tex: '\\tfrac1r + \\tfrac1s + \\tfrac1t = \\tfrac{e_2}{e_3}'},
      {label: 'Sum of coefficients; even coefficients', tex: 'P(1), \\quad \\tfrac{P(1) + P(-1)}{2}'},
      {label: 'Rational root $\\tfrac{p}{q}$ of $a_n x^n + \\dots + a_0$', tex: 'p \\mid a_0, \\quad q \\mid a_n'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A remainder from a quadratic divisor',
      level: 1,
      question: 'When $P(x)$ is divided by $x - 1$ the remainder is $5$, and when it is divided by $x + 3$ the remainder is $-3$. Find the remainder when $P(x)$ is divided by $(x - 1)(x + 3)$.',
      steps: [
        {text: 'The divisor has degree $2$, so the remainder has degree at most $1$. Call it $px + q$ and write the division out.', tex: 'P(x) = (x - 1)(x + 3)Q(x) + px + q'},
        {text: 'Put $x = 1$: the product term vanishes, and the remainder theorem says $P(1) = 5$.', tex: 'p + q = 5'},
        {text: 'Put $x = -3$ for the same reason; $P(-3) = -3$.', tex: '-3p + q = -3'},
        {text: 'Subtract the second equation from the first to eliminate $q$: $4p = 8$.', tex: 'p = 2, \\quad q = 3'}
      ],
      answer: 'The remainder is $2x + 3$.'
    },
    {
      title: 'Power sums of the roots',
      level: 2,
      question: 'Let $r, s, t$ be the roots of $x^3 - 5x^2 + 2x + 7 = 0$. Find $r^2 + s^2 + t^2$ and $r^3 + s^3 + t^3$.',
      steps: [
        {text: 'Read off Vieta’s sums. The signs alternate, starting with a minus, so the $-5$ gives $e_1 = 5$ and the $+7$ gives $e_3 = -7$.', tex: 'e_1 = 5, \\quad e_2 = 2, \\quad e_3 = -7'},
        {text: 'Square the sum of the roots. The square contains every $r^2$ once and every product $rs$ twice, so subtract $2e_2$.', tex: 'p_2 = e_1^2 - 2e_2 = 25 - 4 = 21'},
        {text: 'Each root satisfies the equation, so $r^3 = 5r^2 - 2r - 7$. Adding the three copies turns each power into a power sum.', tex: 'p_3 = 5p_2 - 2p_1 - 3 \\times 7'},
        {text: 'Substitute $p_2 = 21$ and $p_1 = e_1 = 5$.', tex: 'p_3 = 105 - 10 - 21 = 74'}
      ],
      answer: '$r^2 + s^2 + t^2 = 21$ and $r^3 + s^3 + t^3 = 74$.'
    },
    {
      title: 'Building a polynomial from its values',
      level: 2,
      question: '$P(x)$ is a monic cubic with $P(1) = 1$, $P(2) = 2$ and $P(3) = 3$. Find $P(4)$.',
      steps: [
        {text: 'Three values fit the line $y = x$, so look at the difference $D(x) = P(x) - x$. It is still a monic cubic, because subtracting $x$ does not touch the $x^3$ term.', tex: 'D(1) = D(2) = D(3) = 0'},
        {text: 'A monic cubic with roots $1, 2, 3$ is fixed completely by the factor theorem.', tex: 'P(x) - x = (x - 1)(x - 2)(x - 3)'},
        {text: 'Put $x = 4$.', tex: 'P(4) = 3 \\times 2 \\times 1 + 4 = 10'}
      ],
      answer: '$P(4) = 10$ (not $4$: the pattern breaks after three values).'
    },
    {
      title: 'Rational roots',
      level: 2,
      question: 'Solve $2x^3 - 3x^2 - 11x + 6 = 0$.',
      steps: [
        {text: 'By the rational root theorem a rational root $\\tfrac{p}{q}$ has $p \\mid 6$ and $q \\mid 2$, so the candidates are $\\pm 1, \\pm 2, \\pm 3, \\pm 6, \\pm \\tfrac12, \\pm \\tfrac32$.'},
        {text: 'Test the small ones. $x = 3$ gives $54 - 27 - 33 + 6 = 0$, so $x - 3$ is a factor.', tex: 'P(3) = 0'},
        {text: 'Divide out the factor (or compare coefficients) to get a quadratic.', tex: '2x^3 - 3x^2 - 11x + 6 = (x - 3)(2x^2 + 3x - 2)'},
        {text: 'Factorise the quadratic: $2x^2 + 3x - 2 = (2x - 1)(x + 2)$.', tex: 'x = 3, \\; \\tfrac12, \\; -2'}
      ],
      answer: '$x = 3$, $x = \\tfrac12$ or $x = -2$.'
    },
    {
      title: 'Roots in arithmetic progression',
      level: 3,
      question: 'The roots of $x^3 - 9x^2 + kx - 15 = 0$ form an arithmetic progression. Find $k$.',
      steps: [
        {text: 'Name the roots symmetrically, $m - d$, $m$, $m + d$, so that their sum is simply $3m$.', tex: '3m = 9 \\;\\Rightarrow\\; m = 3'},
        {text: 'So $3$ is a root, and the factor theorem gives an equation for $k$.', tex: '27 - 81 + 3k - 15 = 0 \\;\\Rightarrow\\; k = 23'},
        {text: 'Check by factorising: $x^3 - 9x^2 + 23x - 15 = (x - 1)(x - 3)(x - 5)$, and $1, 3, 5$ is indeed an arithmetic progression with product $15$.'}
      ],
      answer: '$k = 23$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'For $x^3 - 6x^2 + 5x + 4$, “the sum of the roots is $-6$ and the product is $4$”.',
      right: 'The sum is $+6$ and the product is $-4$: the signs alternate, $e_1 = -\\tfrac{b}{a}$ and $e_3 = -\\tfrac{d}{a}$.',
      why: 'Expanding $(x - r)(x - s)(x - t)$ gives $x^3 - (r + s + t)x^2 + \\dots - rst$, so the coefficient of $x^2$ is minus the sum and the constant is minus the product.'
    },
    {
      wrong: 'The remainder when $P(x)$ is divided by $x + 2$ is $P(2)$.',
      right: 'It is $P(-2)$: write $x + 2$ as $x - (-2)$.',
      why: 'The remainder theorem puts in the value of $x$ that makes the divisor zero, and $x + 2 = 0$ at $x = -2$.'
    },
    {
      wrong: '$r^2 + s^2 + t^2 = (r + s + t)^2$.',
      right: '$r^2 + s^2 + t^2 = (r + s + t)^2 - 2(rs + st + tr)$.',
      why: 'Squaring a sum creates every cross term twice. With roots $1, 2, 3$: $(1 + 2 + 3)^2 = 36$, but $1 + 4 + 9 = 14 = 36 - 2 \\times 11$.'
    },
    {
      wrong: 'The remainder on dividing by $x^2 - 1$ is a constant, so it is $P(1)$.',
      right: 'The remainder is $px + q$, found from both $P(1) = p + q$ and $P(-1) = -p + q$.',
      why: 'A remainder has smaller degree than the divisor: less than $2$ here, so it can contain an $x$ term.'
    },
    {
      wrong: 'The sum of the coefficients of $P(x)$ is $P(0)$.',
      right: 'It is $P(1)$. $P(0)$ is only the constant term.',
      why: 'At $x = 1$ every term $a_k x^k$ becomes $a_k$; at $x = 0$ every term except $a_0$ becomes $0$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the remainder when $x^3 - 4x^2 + 5x - 1$ is divided by $x - 3$.',
      answer: {type: 'number', value: 5},
      hint: 'By the remainder theorem you only need one value of the polynomial.',
      solution: ['The remainder on division by $x - 3$ is $P(3)$.', '$P(3) = 27 - 36 + 15 - 1 = 5$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: '$x - 2$ is a factor of $x^3 + kx^2 - 4x + 4$. Find $k$.',
      answer: {type: 'number', value: -1},
      hint: 'A factor $x - 2$ means the polynomial is zero at $x = 2$.',
      solution: ['By the factor theorem $P(2) = 0$.', '$8 + 4k - 8 + 4 = 0$, so $4k = -4$ and $k = -1$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'When $(x^3 - 2x + 3)^4$ is expanded, what is the sum of all the coefficients?',
      answer: {type: 'number', value: 16},
      hint: 'Which value of $x$ turns every term into just its coefficient?',
      solution: ['The sum of the coefficients of a polynomial is its value at $x = 1$.', 'At $x = 1$ the bracket is $1 - 2 + 3 = 2$, so the sum is $2^4 = 16$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Find the product of the three roots of $2x^3 - 7x^2 + 4x + 12 = 0$.',
      answer: {type: 'number', value: -6},
      hint: 'Vieta: for $ax^3 + bx^2 + cx + d$ the product of the roots is $-\\tfrac{d}{a}$.',
      solution: ['The polynomial is $2(x - r)(x - s)(x - t)$, whose constant term is $-2rst$.', 'So $-2rst = 12$ and $rst = -6$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Which of these is the remainder when a polynomial $P(x)$ is divided by $x + 2$?',
      answer: {type: 'mcq', choices: ['$P(-2)$', '$P(2)$', '$-P(2)$', '$P(0) + 2$'], correct: 0,
        why: {1: '$x + 2$ is zero at $x = -2$, not at $x = 2$.', 2: 'The remainder is a value of $P$, and $-P(2)$ is not in general equal to $P(-2)$.', 3: 'The constant term $P(0)$ has nothing to do with this divisor.'}},
      hint: 'Write the division as $P(x) = (x + 2)Q(x) + R$ and choose $x$ to kill the first term.',
      solution: ['$P(x) = (x + 2)Q(x) + R$.', 'At $x = -2$ the first term is $0$, so $R = P(-2)$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Let $r$, $s$ and $t$ be the roots of $x^3 - 3x^2 - 5x + 1 = 0$. Find $r^2 + s^2 + t^2$.',
      answer: {type: 'number', value: 19},
      hint: 'Square $r + s + t$ and remove the cross terms.',
      solution: ['By Vieta, $r + s + t = 3$ and $rs + st + tr = -5$.', '$r^2 + s^2 + t^2 = 3^2 - 2(-5) = 9 + 10 = 19$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Let $r$, $s$ and $t$ be the roots of $x^3 + 2x^2 - 5x - 4 = 0$. Find $\\dfrac1r + \\dfrac1s + \\dfrac1t$.',
      answer: {type: 'number', value: -5 / 4},
      hint: 'Put the three fractions over the common denominator $rst$.',
      solution: ['$\\dfrac1r + \\dfrac1s + \\dfrac1t = \\dfrac{st + tr + rs}{rst}$.', 'By Vieta, $rs + st + tr = -5$ and $rst = 4$.', 'So the sum is $-\\dfrac54$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'When $P(x)$ is divided by $x - 2$ the remainder is $7$, and when it is divided by $x + 1$ the remainder is $-2$. Find the remainder when $P(x)$ is divided by $x^2 - x - 2$.',
      answer: {type: 'expr', value: '3x+1'},
      hint: '$x^2 - x - 2 = (x - 2)(x + 1)$, and the remainder has the form $px + q$.',
      solution: ['Write $P(x) = (x - 2)(x + 1)Q(x) + px + q$.', '$x = 2$: $2p + q = 7$. $x = -1$: $-p + q = -2$.', 'Subtracting, $3p = 9$, so $p = 3$ and $q = 1$. The remainder is $3x + 1$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find all the real roots of $x^3 - x^2 - 8x + 12 = 0$.',
      answer: {type: 'set', values: [2, -3]},
      hint: 'Any integer root divides $12$. Try the small divisors first, and remember a root can repeat.',
      solution: ['$P(2) = 8 - 4 - 16 + 12 = 0$, so $x - 2$ is a factor.', 'Dividing, $P(x) = (x - 2)(x^2 + x - 6) = (x - 2)(x - 2)(x + 3)$.', 'The roots are $2$ (twice) and $-3$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: '$x^3 + ax + b$ is divisible by $(x - 1)^2$. Find $a^2 + b^2$.',
      answer: {type: 'number', value: 13},
      hint: 'The third factor is linear: write $x^3 + ax + b = (x - 1)^2(x + c)$ and compare coefficients.',
      solution: ['$(x - 1)^2(x + c) = x^3 + (c - 2)x^2 + (1 - 2c)x + c$.', 'There is no $x^2$ term, so $c = 2$; then $a = 1 - 4 = -3$ and $b = 2$.', '$a^2 + b^2 = 9 + 4 = 13$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the remainder when $x^{100} - 2x^{51} + 3$ is divided by $x^2 - 1$.',
      answer: {type: 'expr', value: '-2x+4'},
      hint: 'The remainder is $px + q$. Evaluate at the two roots of $x^2 - 1$.',
      solution: ['$P(x) = (x^2 - 1)Q(x) + px + q$.', '$P(1) = 1 - 2 + 3 = 2$, so $p + q = 2$. $P(-1) = 1 + 2 + 3 = 6$, so $-p + q = 6$.', 'So $q = 4$ and $p = -2$: the remainder is $-2x + 4$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Write $(x^2 - x + 2)^5 = a_{10}x^{10} + a_9 x^9 + \\dots + a_1 x + a_0$. Find $a_0 + a_2 + a_4 + a_6 + a_8 + a_{10}$.',
      answer: {type: 'number', value: 528},
      hint: 'Compare $P(1)$ and $P(-1)$: in their sum the odd coefficients cancel.',
      solution: ['$P(1) = 2^5 = 32$ is the sum of all coefficients; $P(-1) = 4^5 = 1024$ is the alternating sum.', 'Adding cancels the odd coefficients and doubles the even ones.', 'The even coefficients sum to $\\dfrac{32 + 1024}{2} = 528$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Let $r$, $s$ and $t$ be the roots of $x^3 - 2x^2 + 3x - 5 = 0$. Find $r^3 + s^3 + t^3$.',
      answer: {type: 'number', value: 5},
      hint: 'Each root satisfies $r^3 = 2r^2 - 3r + 5$. Add the three versions.',
      solution: ['By Vieta, $e_1 = 2$, $e_2 = 3$, $e_3 = 5$, so $p_1 = 2$ and $p_2 = 4 - 6 = -2$.', 'Adding $r^3 = 2r^2 - 3r + 5$ over the three roots: $p_3 = 2p_2 - 3p_1 + 15$.', '$p_3 = -4 - 6 + 15 = 5$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: '$P(x)$ is a monic polynomial of degree $4$ with $P(1) = 1$, $P(2) = 4$, $P(3) = 9$ and $P(4) = 16$. Find $P(6)$.',
      answer: {type: 'number', value: 156},
      hint: 'The values are $k^2$. What can you say about $P(x) - x^2$?',
      solution: ['$P(x) - x^2$ is monic of degree $4$ and vanishes at $1, 2, 3, 4$.', 'So $P(x) = (x - 1)(x - 2)(x - 3)(x - 4) + x^2$.', '$P(6) = 5 \\times 4 \\times 3 \\times 2 + 36 = 156$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Let $r$, $s$ and $t$ be the roots of $x^3 - 5x^2 + 3x + 2 = 0$. Find $(r + s)(s + t)(t + r)$.',
      answer: {type: 'number', value: 17},
      hint: 'Since $r + s + t = 5$, each bracket is $5$ minus a root.',
      solution: ['$r + s = 5 - t$ and so on, so the product is $(5 - r)(5 - s)(5 - t)$.', 'With $P(x) = (x - r)(x - s)(x - t)$ this is $P(5)$.', '$P(5) = 125 - 125 + 15 + 2 = 17$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Find all the roots of $3x^3 - 4x^2 - 17x + 6 = 0$.',
      answer: {type: 'set', values: [3, 1 / 3, -2]},
      hint: 'A rational root $\\tfrac{p}{q}$ has $p \\mid 6$ and $q \\mid 3$. Find one root, then divide.',
      solution: ['$P(3) = 81 - 36 - 51 + 6 = 0$, so $x - 3$ is a factor.', 'Comparing coefficients, $P(x) = (x - 3)(3x^2 + 5x - 2) = (x - 3)(3x - 1)(x + 2)$.', 'The roots are $3$, $\\tfrac13$ and $-2$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The roots of $x^3 - 9x^2 + kx - 15 = 0$ form an arithmetic progression. Find $k$.',
      answer: {type: 'number', value: 23},
      hint: 'Call the roots $m - d$, $m$, $m + d$. Their sum tells you one root at once.',
      solution: ['The roots sum to $3m = 9$, so $m = 3$ is a root.', '$P(3) = 27 - 81 + 3k - 15 = 0$, so $k = 23$.', 'Check: $x^3 - 9x^2 + 23x - 15 = (x - 1)(x - 3)(x - 5)$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Remainder theorem: P(a) for a cubic or quartic
      id: 'g-remainder', level: 1,
      make(r) {
        const deg = r.pick([3, 4]);
        const c = [r.pick([1, 1, 2])];
        for (let i = 0; i < deg; i++) c.push(r.int(-6, 6));
        if (c[deg] === 0) c[deg] = r.nonzero(-7, 7);
        const a = r.nonzero(-3, 3), val = evalPoly(c, a);
        const terms = c.map((k, i) => k * a ** (deg - i)).filter(v => v !== 0);
        const sum = terms.map((v, i) => (i === 0 ? tex.num(v) : v < 0 ? `- ${tex.num(-v)}` : `+ ${tex.num(v)}`)).join(' ');
        const P = tex.poly(c);
        const story = r.pick([
          `Find the remainder when $${P}$ is divided by $${lin(a)}$.`,
          `$P(x) = ${P}$. What is the remainder when $P(x)$ is divided by $${lin(a)}$?`,
          `A polynomial division $(${P}) \\div (${lin(a)})$ leaves a constant remainder. Find it.`
        ]);
        return {
          calc: false, prompt: story,
          answer: {type: 'number', value: val},
          hint: `By the remainder theorem the remainder is $P(${a})$: the value of $x$ that makes $${lin(a)}$ zero.`,
          solution: [`$${lin(a)} = 0$ when $x = ${a}$, so the remainder is $P(${a})$.`, `$P(${a}) = ${sum || '0'} = ${tex.num(val)}$.`]
        };
      }
    },
    {
      // Factor theorem: find the unknown coefficient k
      id: 'g-factor-k', level: 1,
      make(r) {
        let a, k, b, c;
        do { a = r.nonzero(-3, 3); k = r.int(-6, 6); b = r.int(-9, 9); c = -(a ** 3 + k * a * a + b * a); } while (c === 0 || Math.abs(c) > 60);
        const P = `x^3 + kx^2 ${tex.coef(b, 'x')} ${tex.coef(c, '')}`;
        const rest = a ** 3 + b * a + c;
        return {
          calc: false,
          prompt: r.chance(0.5) ? `$${lin(a)}$ is a factor of $${P}$. Find $k$.` : `The polynomial $${P}$ has a root at $x = ${a}$. Find $k$.`,
          answer: {type: 'number', value: k},
          hint: `The factor theorem says the polynomial is zero at $x = ${a}$.`,
          solution: [`Put $x = ${a}$: $${par(a)}^3 + k \\cdot ${par(a)}^2 ${b ? `${b < 0 ? '-' : '+'} ${Math.abs(b)} \\cdot ${par(a)}` : ''} ${tex.coef(c, '')} = 0$.`,
            `That is $${tex.term(a * a, 'k', 1)} ${tex.coef(rest, '')} = 0$, so $k = ${tex.num(k)}$.`]
        };
      }
    },
    {
      // Vieta for a monic cubic: a symmetric function of the roots
      id: 'g-vieta-sym', level: 2,
      make(r) {
        const e1 = r.int(-6, 6), e2 = r.int(-8, 8), e3 = r.nonzero(-9, 9);
        const kind = r.pick(['squares', 'recip', 'pairs', 'recipsq']);
        const P = cubic(e1, e2, e3);
        const vieta = `By Vieta, $r + s + t = ${e1}$, $rs + st + tr = ${e2}$ and $rst = ${e3}$.`;
        const spec = {
          squares: {ask: 'r^2 + s^2 + t^2', val: e1 * e1 - 2 * e2, num: null,
            sol: [vieta, `$r^2 + s^2 + t^2 = (r + s + t)^2 - 2(rs + st + tr) = ${par(e1)}^2 - 2 \\times ${par(e2)} =${e1 * e1 - 2 * e2}$.`]},
          recip: {ask: '\\dfrac1r + \\dfrac1s + \\dfrac1t', val: e2 / e3,
            sol: [vieta, `$\\dfrac1r + \\dfrac1s + \\dfrac1t = \\dfrac{rs + st + tr}{rst} = ${tex.frac(e2, e3)}$.`]},
          pairs: {ask: '(r + s)(s + t)(t + r)', val: e1 * e2 - e3,
            sol: [vieta, `Each bracket is $${e1}$ minus a root, so the product is $(${e1} - r)(${e1} - s)(${e1} - t) = P(${e1})$ for $P(x) = (x - r)(x - s)(x - t)$.`, `$P(${e1}) = ${e1} \\times ${par(e2)} - ${par(e3)} = ${e1 * e2 - e3}$ (the $x^3$ and $x^2$ terms cancel at $x = e_1$).`]},
          recipsq: {ask: '\\dfrac1{r^2} + \\dfrac1{s^2} + \\dfrac1{t^2}', val: (e2 * e2 - 2 * e1 * e3) / (e3 * e3),
            sol: [vieta, 'The reciprocals have sum $\\dfrac{e_2}{e_3}$ and pairwise products summing to $\\dfrac{r + s + t}{rst} = \\dfrac{e_1}{e_3}$.', `So the answer is $\\left(\\dfrac{e_2}{e_3}\\right)^2 - \\dfrac{2e_1}{e_3} = \\dfrac{${e2 * e2} - ${par(2 * e1 * e3)}}{${e3 * e3}} = ${tex.frac(e2 * e2 - 2 * e1 * e3, e3 * e3)}$.`]}
        }[kind];
        return {
          calc: false,
          prompt: `Let $r$, $s$ and $t$ be the roots of $${P} = 0$. Find $${spec.ask}$.`,
          answer: {type: 'number', value: spec.val},
          hint: 'Write the expression using only $r + s + t$, $rs + st + tr$ and $rst$, then use Vieta (the signs alternate).',
          solution: spec.sol
        };
      }
    },
    {
      // Remainder on division by (x − a)(x − b) from two remainders
      id: 'g-rem-quad', level: 2,
      make(r) {
        let a, b;
        do { a = r.int(-4, 4); b = r.int(-4, 4); } while (a === b);
        const p = r.nonzero(-5, 5), q = r.int(-6, 6);
        const u = p * a + q, v = p * b + q;
        const D = tex.poly([1, -(a + b), a * b]);
        return {
          calc: false,
          prompt: `When $P(x)$ is divided by $${lin(a)}$ the remainder is $${tex.num(u)}$, and when it is divided by $${lin(b)}$ the remainder is $${tex.num(v)}$. Find the remainder when $P(x)$ is divided by $${D}$.`,
          answer: {type: 'expr', value: plain.poly([p, q]), vars: ['x']},
          hint: `$${D} = ${fac(a)}${fac(b)}$, and the remainder has the form $px + q$.`,
          solution: [`Write $P(x) = ${fac(a)}${fac(b)}Q(x) + px + q$.`,
            `$x = ${a}$: $${pq(a)} = ${tex.num(u)}$. $x = ${b}$: $${pq(b)} = ${tex.num(v)}$.`,
            `Subtracting, $${tex.coef(a - b, 'p', true)} =${tex.num(u - v)}$, so $p = ${tex.num(p)}$ and $q = ${tex.num(q)}$. The remainder is $${tex.poly([p, q])}$.`]
        };
      }
    },
    {
      // Sums of coefficients: P(1), P(−1), even and odd parts
      id: 'g-coeff-sums', level: 2,
      make(r) {
        let m, n, A, B;
        do { m = r.int(-3, 3); n = r.int(-3, 3); A = 1 + m + n; B = 1 - m + n; } while (A === B || Math.abs(A) > 3 || Math.abs(B) > 4 || (A === 0 && B === 0));
        const k = r.int(2, 5), N = 2 * k;
        const P1 = A ** k, Pm = B ** k;
        const kind = r.pick(['all', 'even', 'odd', 'alt']);
        const every2 = i0 => { const ix = []; for (let i = i0; i <= N; i += 2) ix.push(i); return ix.length <= 4 ? ix.map(i => `a_{${i}}`).join(' + ') : `a_{${ix[0]}} + a_{${ix[1]}} + a_{${ix[2]}} + \\dots + a_{${ix[ix.length - 1]}}`; };
        const ask = {all: `a_{${N}} + a_{${N - 1}} + \\dots + a_1 + a_0`, even: every2(0),
          odd: every2(1), alt: `a_0 - a_1 + a_2 - a_3 + \\dots + a_{${N}}`}[kind];
        const val = {all: P1, even: (P1 + Pm) / 2, odd: (P1 - Pm) / 2, alt: Pm}[kind];
        const Q = tex.poly([1, m, n]);
        const last = {all: `The sum of all the coefficients is $P(1) = ${tex.num(P1)}$.`, alt: `The alternating sum is $P(-1) = ${tex.num(Pm)}$.`,
          even: `Adding cancels the odd coefficients: the even ones sum to $\\dfrac{${tex.num(P1)} + ${par(Pm)}}{2} = ${tex.num(val)}$.`,
          odd: `Subtracting cancels the even coefficients: the odd ones sum to $\\dfrac{${tex.num(P1)} - ${par(Pm)}}{2} = ${tex.num(val)}$.`}[kind];
        return {
          calc: false,
          prompt: `Write $(${Q})^{${k}} = a_{${N}}x^{${N}} + a_{${N - 1}}x^{${N - 1}} + \\dots + a_1 x + a_0$. Find $${ask}$.`,
          answer: {type: 'number', value: val},
          hint: 'Do not expand. Compare the values of the polynomial at $x = 1$ and $x = -1$.',
          solution: [`$P(1) = (${A})^{${k}} = ${tex.num(P1)}$ and $P(-1) = (${B})^{${k}} = ${tex.num(Pm)}$.`, last]
        };
      }
    },
    {
      // Power sums p3 or p4 by Newton's identities
      id: 'g-newton', level: 3,
      make(r) {
        const e1 = r.int(-4, 4), e2 = r.int(-5, 5), e3 = r.nonzero(-6, 6);
        const four = r.chance(0.35);
        const p1 = e1, p2 = e1 * e1 - 2 * e2, p3 = e1 * p2 - e2 * p1 + 3 * e3, p4 = e1 * p3 - e2 * p2 + e3 * p1;
        const P = cubic(e1, e2, e3);
        const sol = [`By Vieta, $e_1 = ${e1}$, $e_2 = ${e2}$, $e_3 = ${e3}$, so $p_1 = ${p1}$ and $p_2 = e_1^2 - 2e_2 = ${p2}$.`,
          `Each root satisfies $x^3 = ${tex.poly([e1, -e2, e3])}$; adding over the roots, $p_3 = ${lc([[e1, 'p_2'], [-e2, 'p_1'], [3 * e3, '']])} = ${p3}$.`];
        if (four) sol.push(`Multiplying by $x$ first: $p_4 = ${lc([[e1, 'p_3'], [-e2, 'p_2'], [e3, 'p_1']])} = ${p4}$.`);
        return {
          calc: false,
          prompt: `Let $r$, $s$ and $t$ be the roots of $${P} = 0$. Find $${four ? 'r^4 + s^4 + t^4' : 'r^3 + s^3 + t^3'}$.`,
          answer: {type: 'number', value: four ? p4 : p3},
          hint: 'Find $r^2 + s^2 + t^2$ first. Then use the equation: each root’s cube is a combination of lower powers.',
          solution: sol
        };
      }
    },
    {
      // Build P from its values: P(x) − g(x) has roots 1, 2, …, n
      id: 'g-construct', level: 3,
      make(r) {
        const n = r.pick([3, 4]);
        const kind = r.pick(['lin', 'const', 'sq']);
        const c = r.nonzero(-3, 3), d = r.int(-5, 5);
        const g = x => (kind === 'lin' ? c * x + d : kind === 'const' ? d : x * x);
        const gTex = kind === 'lin' ? tex.poly([c, d]) : kind === 'const' ? tex.num(d) : 'x^2';
        const sub = kind === 'lin' ? `(${gTex})` : gTex;
        const minus = kind === 'const' ? (d === 0 ? '' : d < 0 ? ` + ${-d}` : ` - ${d}`) : ` - ${sub}`;
        const plus = kind === 'const' ? (d === 0 ? '' : d < 0 ? ` - ${-d}` : ` + ${d}`) : ` + ${sub}`;
        const m = r.pick([0, n + 1, n + 2, -1]);
        let prod = 1;
        for (let k = 1; k <= n; k++) prod *= m - k;
        const val = prod + g(m);
        const vals = Array.from({length: n}, (_, i) => `P(${i + 1}) = ${tex.num(g(i + 1))}`).join(', ');
        const factors = Array.from({length: n}, (_, i) => `(x - ${i + 1})`).join('');
        return {
          calc: false,
          prompt: `$P(x)$ is a monic polynomial of degree $${n}$ with $${vals}$. Find $P(${m})$.`,
          answer: {type: 'number', value: val},
          hint: `The values fit $y = ${gTex}$. Look at $P(x)${minus}$.`,
          solution: [`$P(x)${minus}$ is monic of degree $${n}$ and is zero at $x = 1, \\dots, ${n}$.`,
            `So $P(x) = ${factors}${plus}$.`,
            `$P(${m}) = ${tex.num(prod)} + ${par(g(m))} = ${tex.num(val)}$.`]
        };
      }
    },
    {
      // Roots in arithmetic or geometric progression
      id: 'g-progression', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          let m, d;
          do { m = r.int(1, 6); d = r.int(1, 4); } while (m === d);
          const k = 3 * m * m - d * d, c = m * (m * m - d * d);
          return {
            calc: false,
            prompt: `The roots of $x^3 - ${3 * m}x^2 + kx ${tex.coef(-c, '')} = 0$ form an arithmetic progression. Find $k$.`,
            answer: {type: 'number', value: k},
            hint: 'Call the roots $m - d$, $m$, $m + d$. Their sum gives one root straight away.',
            solution: [`The roots sum to $3m = ${3 * m}$, so $m = ${m}$ is a root.`,
              `$P(${m}) = ${m ** 3} - ${3 * m * m * m} + ${m === 1 ? '' : m}k${tex.coef(-c, '')} = 0$, so $k = ${k}$.`,
              `Check: the roots are $${m - d}, ${m}, ${m + d}$.`]
          };
        }
        const p = r.int(1, 3), q = r.pick([2, 3, -2]);
        const roots = [p, p * q, p * q * q];
        const a = roots[0] + roots[1] + roots[2], c = roots[0] * roots[1] * roots[2], mid = p * q, b = mid * a;
        return {
          calc: false,
          prompt: `The roots of $x^3 ${tex.coef(-a, 'x^2')} + bx ${tex.coef(-c, '')} = 0$ are real and form a geometric progression. Find $b$.`,
          answer: {type: 'number', value: b},
          hint: 'Call the roots $\\tfrac{g}{q}$, $g$, $gq$. What is their product? Then factor $g$ out of the sum of pairwise products.',
          solution: [`The product of the roots is $g^3 = ${tex.num(c)}$, so the middle root is $g = ${mid}$.`,
            `The pairwise products are $g \\cdot \\tfrac{g}{q} + g \\cdot gq + \\tfrac{g}{q} \\cdot gq = g\\left(\\tfrac{g}{q} + g + gq\\right)$, which is $g$ times the sum of the roots.`,
            `So $b = ${mid} \\times ${par(a)} = ${tex.num(b)}$. (The roots are $${roots.join(', ')}$.)`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Roots are factors',
        layout: 'split',
        figure: {view: [-3.5, 4.5, -10, 10], axes: true, grid: true},
        beats: [
          {say: 'Here is a cubic. It crosses the x axis three times: at minus two, at one, and at three.',
            do: [{title: 'Roots and factors'}, {draw: [{fn: 'x^3-2*x^2-5*x+6', id: 'P', color: 'blue'}]},
              {draw: [{point: [-2, 0], id: 'r1', color: 'pink'}, {point: [1, 0], id: 'r2', color: 'pink'}, {point: [3, 0], id: 'r3', color: 'pink'}]}]},
          {say: 'Every root gives a factor. A root at three means x minus three divides the polynomial. So the cubic is a product of three brackets.',
            do: [{math: 'P(x) = x^3 - 2x^2 - 5x + 6', id: 'a'}, {math: '= (x + 2)(x - 1)(x - 3)', id: 'b'}, {highlight: 'r3'}]},
          {say: 'Contest problems rarely want the roots themselves. They ask about sums, products and remainders, and those come straight from the coefficients.',
            do: [{text: 'Goal: facts about the roots **without** finding them', tone: 'accent'}]},
          {say: 'Three tools do almost everything: the remainder theorem, Vieta’s formulas, and plugging in clever values.',
            do: [{clear: 'board'}, {title: 'Three tools'}, {list: ['Remainder theorem', 'Vieta’s formulas', 'Special values like $P(1)$']}]}
        ]
      },
      {
        chapter: 'The remainder theorem',
        layout: 'board',
        beats: [
          {say: 'Divide P of x by x minus a. You get a quotient, and a constant remainder.',
            do: [{title: 'Remainder theorem'}, {math: 'P(x) = (x - a)\\,Q(x) + R', id: 'a'}]},
          {say: 'Now put x equal to a. The bracket becomes zero, so the whole first term disappears, and the remainder is just P of a.',
            do: [{math: 'P(a) = 0 \\cdot Q(a) + R = R', id: 'b'}, {box: 'b'}]},
          {say: 'Try it on x to the fifth, minus three x cubed, plus two x, minus seven, divided by x minus two. The remainder is P of two: thirty two minus twenty four plus four minus seven, which is five.',
            do: [{clear: 'board'}, {math: 'P(x) = x^5 - 3x^3 + 2x - 7', id: 'c'}, {math: 'P(2) = 32 - 24 + 4 - 7 = 5', id: 'd'}]},
          {say: 'Dividing by a quadratic leaves a linear remainder, p x plus q. So use both roots of the divisor.',
            do: [{clear: 'board'}, {math: 'P(x) = (x - 1)(x + 3)Q(x) + px + q', id: 'e'}]},
          {say: 'If P of one is five and P of minus three is minus three, then p plus q is five and minus three p plus q is minus three. So p is two, q is three, and the remainder is two x plus three.',
            do: [{math: 'p + q = 5, \\quad -3p + q = -3', id: 'f'}, {math: '\\Rightarrow\\; 2x + 3', id: 'g'}, {box: 'g'}]}
        ]
      },
      {
        chapter: 'Vieta’s formulas',
        layout: 'split',
        figure: {view: [-0.5, 5, -4, 3], axes: true, grid: true},
        beats: [
          {say: 'This cubic has roots one, two and four. Multiply out the three brackets and watch where the roots end up.',
            do: [{title: 'Vieta’s formulas'}, {draw: [{fn: '(x-1)*(x-2)*(x-4)', id: 'P', color: 'blue'}]},
              {draw: [{point: [1, 0], color: 'pink', label: '$1$', anchor: 'n'}, {point: [2, 0], color: 'pink', label: '$2$', anchor: 's'}, {point: [4, 0], color: 'pink', label: '$4$', anchor: 'n'}]},
              {math: '(x - 1)(x - 2)(x - 4) = x^3 - 7x^2 + 14x - 8', id: 'a'}]},
          {say: 'The x squared coefficient is minus seven, and seven is the sum of the roots.',
            do: [{math: '1 + 2 + 4 = \\cblue{7}', id: 'b'}]},
          {say: 'The x coefficient is fourteen: the sum of the products in pairs. Two, plus four, plus eight.',
            do: [{math: '1\\cdot 2 + 2 \\cdot 4 + 4 \\cdot 1 = \\cyellow{14}', id: 'c'}]},
          {say: 'And the constant, minus eight, is minus the product of the roots. The signs alternate, starting with minus.',
            do: [{math: '1 \\cdot 2 \\cdot 4 = \\cpink{8}', id: 'd'}]},
          {say: 'In general, for a x cubed plus b x squared plus c x plus d, the sum is minus b over a, the pair sum is c over a, and the product is minus d over a.',
            do: [{clear: 'board'}, {math: 'r + s + t = -\\tfrac{b}{a}', id: 'e'}, {math: 'rs + st + tr = \\tfrac{c}{a}', id: 'f'}, {math: 'rst = -\\tfrac{d}{a}', id: 'g'}, {box: 'g'}]}
        ]
      },
      {
        chapter: 'Power sums',
        layout: 'board',
        beats: [
          {say: 'Let r, s and t be the roots of x cubed minus five x squared plus two x plus seven. Find the sum of their squares.',
            do: [{title: 'Sums of powers'}, {math: 'x^3 - 5x^2 + 2x + 7 = 0', id: 'a'}, {math: 'e_1 = 5, \\; e_2 = 2, \\; e_3 = -7', id: 'b'}]},
          {say: 'Square the sum of the roots. That gives every square once and every pair product twice, so take away two lots of the pair sum.',
            do: [{math: 'r^2 + s^2 + t^2 = e_1^2 - 2e_2 = 25 - 4 = 21', id: 'c'}, {box: 'c'}]},
          {say: 'For cubes, use the equation itself. Each root satisfies r cubed equals five r squared minus two r minus seven.',
            do: [{clear: 'board'}, {math: 'r^3 = 5r^2 - 2r - 7', id: 'd'}, {text: 'Add the same line for $s$ and $t$', tone: 'accent'}]},
          {say: 'Your turn. Add the three versions, and use the sum of squares, twenty one, and the sum, five.',
            do: [{math: 'p_3 = 5p_2 - 2p_1 - 21', id: 'e'}, {try: 'Find $r^3 + s^3 + t^3$.', seconds: 7}]},
          {say: 'Five times twenty one is one hundred and five. Take away ten, then twenty one. The sum of the cubes is seventy four.',
            do: [{answer: '$p_3 = 105 - 10 - 21 = 74$'}]}
        ]
      },
      {
        chapter: 'Special values',
        layout: 'board',
        beats: [
          {say: 'Here is the cheapest trick in the subject. Put x equal to one, and every term becomes its coefficient. So P of one is the sum of the coefficients.',
            do: [{title: 'Plug in $1$ and $-1$'}, {math: 'P(1) = a_n + \\dots + a_1 + a_0', id: 'a'}]},
          {say: 'Put x equal to minus one, and the signs alternate. Add the two, and the odd coefficients cancel.',
            do: [{math: 'P(-1) = a_0 - a_1 + a_2 - \\dots', id: 'b'}, {math: 'a_0 + a_2 + \\dots = \\tfrac{P(1) + P(-1)}{2}', id: 'c'}, {box: 'c'}]},
          {say: 'Take x squared minus x plus two, all to the fifth. At one it is two to the fifth, thirty two. At minus one it is four to the fifth, one thousand and twenty four.',
            do: [{clear: 'board'}, {math: '(x^2 - x + 2)^5', id: 'd'}, {math: 'P(1) = 32, \\quad P(-1) = 1024', id: 'e'}]},
          {say: 'So the even coefficients add up to half of one thousand and fifty six: five hundred and twenty eight. No expanding at all.',
            do: [{math: '\\tfrac{32 + 1024}{2} = 528', id: 'f'}, {box: 'f'}]}
        ]
      },
      {
        chapter: 'Building a polynomial',
        layout: 'split',
        figure: {view: [-0.3, 4.6, -1.5, 11], axes: true, grid: true},
        beats: [
          {say: 'A monic cubic has P of one equal one, P of two equal two, and P of three equal three. What is P of four?',
            do: [{title: 'Build it from its values'}, {draw: [{fn: 'x', id: 'L', color: 'yellow', label: '$y = x$'}]},
              {draw: [{point: [1, 1], color: 'pink'}, {point: [2, 2], color: 'pink'}, {point: [3, 3], color: 'pink'}]}]},
          {say: 'It is tempting to say four. But the three points lie on the line y equals x, and a cubic can cross that line three times.',
            do: [{draw: [{fn: '(x-1)*(x-2)*(x-3)+x', id: 'P', color: 'blue', label: '$P$'}]}, {text: 'Not necessarily $4$!', tone: 'warn'}]},
          {say: 'So subtract the line. P of x minus x is a monic cubic with roots one, two and three, which pins it down completely.',
            do: [{math: 'P(x) - x = (x - 1)(x - 2)(x - 3)', id: 'a'}]},
          {say: 'At four: three times two times one, plus four. P of four is ten.',
            do: [{math: 'P(4) = 6 + 4 = 10', id: 'b'}, {draw: {point: [4, 10], id: 'p4', color: 'green', label: '$(4, 10)$', anchor: 'w'}}, {box: 'b'}]},
          {say: 'The same idea finds rational roots. A rational root p over q must have p dividing the constant term and q dividing the leading coefficient. Test those, then factor.',
            do: [{clear: 'board'}, {math: '\\tfrac{p}{q} \\text{ root} \\;\\Rightarrow\\; p \\mid a_0,\\; q \\mid a_n', id: 'c'}]}
        ]
      },
      {
        chapter: 'A contest problem',
        layout: 'board',
        beats: [
          {say: 'The roots of x cubed minus nine x squared plus k x minus fifteen form an arithmetic progression. Find k.',
            do: [{title: 'Roots in progression'}, {math: 'x^3 - 9x^2 + kx - 15 = 0', id: 'a'}]},
          {say: 'Name the roots symmetrically: m minus d, m, and m plus d. Then the d’s cancel in the sum.',
            do: [{math: '(m - d) + m + (m + d) = 3m = 9', id: 'b'}]},
          {say: 'So m is three, and three is a root. Put x equal to three and the equation gives k.',
            do: [{math: '27 - 81 + 3k - 15 = 0', id: 'c'}, {math: 'k = 23', id: 'd'}, {box: 'd'}]},
          {say: 'Check: the roots are one, three and five. They are in progression, and their product is fifteen.',
            do: [{math: '(x - 1)(x - 3)(x - 5)', id: 'e', note: 'product $15$'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Trap one: signs in Vieta. For x cubed minus six x squared, the sum of the roots is plus six, not minus six.',
            do: [{title: 'Common traps'}, {math: 'r + s + t = -\\tfrac{b}{a}', id: 'a'}]},
          {say: 'Trap two: dividing by x plus two. The remainder is P of minus two, because that is where x plus two is zero.',
            do: [{math: '\\div (x + 2) \\;\\Rightarrow\\; P(-2)', id: 'b'}]},
          {say: 'Trap three: the sum of the squares is not the square of the sum. Always subtract twice the pair sum.',
            do: [{math: 'p_2 = e_1^2 \\,\\cpink{- 2e_2}', id: 'c'}, {box: 'c'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. The remainder on dividing by x minus a is P of a. For a quadratic divisor, use both of its roots.',
            do: [{title: 'Recap'}, {list: ['Remainder on $\\div (x - a)$ is $P(a)$', 'Vieta: signs alternate', '$p_2 = e_1^2 - 2e_2$; use the equation for $p_3$', '$P(1)$ and $P(-1)$ read off coefficient sums', 'Subtract the pattern to build a polynomial']}]},
          {say: 'Vieta turns coefficients into sums and products of roots. Power sums follow from the equation. And P of one and P of minus one give coefficient sums for free.',
            do: [{math: 'P(x) = a(x - r)(x - s)(x - t)', id: 'z'}, {box: 'z'}]}
        ]
      }
    ]
  }
};
