// Quadratics and Vieta’s formulas for contests: factorising (including ax² + bx + c), completing the square and
// the minimum or maximum of a quadratic, the discriminant, sum and product of the roots (Vieta) with the
// symmetric expressions α² + β², 1/α + 1/β, (α − β)², α³ + β³, building a quadratic from given roots, and
// integer-root problems (factor pairs, Simon’s favourite factoring trick).
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Lowest-terms 'p/q' for an `exact` answer. */
const fr = (p, q) => { const g = gcd(p, q) || 1; let a = p / g, b = q / g; if (b < 0) { a = -a; b = -b; } return b === 1 ? `${a}` : `${a}/${b}`; };
/** (x − p) factor in TeX: p = 3 → 'x - 3', p = −2 → 'x + 2', p = 0 → 'x'. */
const fac = p => (p === 0 ? 'x' : `x ${p > 0 ? '-' : '+'} ${Math.abs(p)}`);
/** Plain polynomial string for an expr answer: [1, -7, 9] → 'x^2-7x+9'. */
const plainPoly = ([a, b, c]) => {
  let s = a === 1 ? 'x^2' : a === -1 ? '-x^2' : `${a}x^2`;
  if (b) s += `${b < 0 ? '-' : '+'}${Math.abs(b) === 1 ? '' : Math.abs(b)}x`;
  if (c) s += `${c < 0 ? '-' : '+'}${Math.abs(c)}`;
  return s;
};
/** Distinct values of b for which x² + bx + c has two integer roots (c ≠ 0). */
const integerBs = c => {
  const out = new Set();
  for (let r = -Math.abs(c); r <= Math.abs(c); r++) if (r !== 0 && c % r === 0) out.add(-(r + c / r));
  return [...out].sort((x, y) => x - y);
};
const axes = view => ({view, axes: true, grid: true, axisLabels: ['x', 'y']});

export default {
  id: 'al-quadratics',
  title: 'Quadratics & Vieta’s formulas',
  unit: 'algebra',
  tier: 'contest',
  requires: ['al-equations'],
  contests: ['UKMT Intermediate', 'AMC 10', 'AMC 12', 'AIME'],
  summary: 'Factorise and complete the square, read the discriminant, and use the sum and product of the roots to find symmetric expressions, build new quadratics and pin down integer roots, often without solving at all.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'School quadratics ask you to find the roots. Contest quadratics usually do not: they ask for $\\alpha^2 + \\beta^2$, or the smallest value, or how many integers $k$ make the roots whole numbers. The tools are completing the square, the discriminant, and above all **Vieta’s formulas**, which give the sum and product of the roots straight from the coefficients.',
    sections: [
      {
        title: 'Factorising and solving',
        body: [
          'To factorise $x^2 + bx + c$, find two numbers with **product** $c$ and **sum** $b$. For $x^2 - 7x + 12$ they are $-3$ and $-4$, so $x^2 - 7x + 12 = (x - 3)(x - 4)$, and the roots are $3$ and $4$ because a product is zero only when a factor is zero.',
          'For $ax^2 + bx + c$, find two numbers with product $ac$ and sum $b$, split the middle term and factorise in pairs: $2x^2 + 7x + 3 = 2x^2 + x + 6x + 3 = (2x + 1)(x + 3)$.',
          'Always rearrange to $\\dots = 0$ first. When nothing factorises, the formula gives the roots: $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.'
        ],
        formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'
      },
      {
        title: 'Completing the square: maxima and minima',
        body: [
          'Halve the coefficient of $x$ and square: $x^2 - 6x + 14 = (x - 3)^2 - 9 + 14 = (x - 3)^2 + 5$. A square is never negative, so the **minimum** value is $5$, reached when $x = 3$. The graph is a parabola with its vertex at $(3, 5)$.',
          'If the $x^2$ coefficient is not $1$, take it out first: $2x^2 - 12x + 23 = 2(x^2 - 6x) + 23 = 2(x - 3)^2 + 5$. With a negative leading coefficient the parabola opens downwards and there is a **maximum** instead.',
          'Many optimisation problems are quadratics in disguise: with $60$ m of fencing for three sides of a pen against a wall, the area $x(60 - 2x) = -2(x - 15)^2 + 450$ is largest at $450$ m$^2$. And a sum of squares equal to zero forces each square to be zero: $(x - 3)^2 + (y + 2)^2 = 0$ means $x = 3$, $y = -2$.'
        ],
        formula: 'x^2 + bx + c = \\left(x + \\tfrac{b}{2}\\right)^2 + c - \\tfrac{b^2}{4}',
        tip: 'The vertex of $y = ax^2 + bx + c$ is at $x = -\\dfrac{b}{2a}$, halfway between the roots.'
      },
      {
        title: 'The discriminant',
        body: [
          'The number $\\Delta = b^2 - 4ac$ under the square root decides how many real roots there are: two if $\\Delta > 0$, one repeated root if $\\Delta = 0$ (the parabola touches the axis), none if $\\Delta < 0$.',
          'For **rational** roots (with integer coefficients) $\\Delta$ must be a perfect square. So $x^2 + 6x + k$ has exactly one root when $36 - 4k = 0$, that is $k = 9$, and $x^2 + mx + 9$ has no real roots when $m^2 < 36$: the eleven integers $-5 \\le m \\le 5$.'
        ],
        formula: '\\Delta = b^2 - 4ac'
      },
      {
        title: 'Vieta’s formulas',
        body: [
          'If $\\alpha$ and $\\beta$ are the roots of $ax^2 + bx + c$, then $ax^2 + bx + c = a(x - \\alpha)(x - \\beta) = a\\left(x^2 - (\\alpha + \\beta)x + \\alpha\\beta\\right)$. Matching coefficients gives **Vieta’s formulas**: $\\alpha + \\beta = -\\dfrac{b}{a}$ and $\\alpha\\beta = \\dfrac{c}{a}$. Watch the minus sign on the sum.',
          'Any **symmetric** expression (unchanged when $\\alpha$ and $\\beta$ swap) can be written in terms of the sum and product, so you never need the roots themselves: $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$, $\\dfrac1\\alpha + \\dfrac1\\beta = \\dfrac{\\alpha + \\beta}{\\alpha\\beta}$, $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta$ and $\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)$.',
          'Run it backwards to **build** a quadratic: the monic quadratic with roots $p$ and $q$ is $x^2 - (p + q)x + pq$. For roots $\\alpha + 1$ and $\\beta + 1$, find their sum and product from Vieta and write them in.'
        ],
        formula: '\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}'
      },
      {
        title: 'Integer roots',
        body: [
          'If $x^2 + bx + c$ has integer roots $r$ and $s$, then $rs = c$ and $r + s = -b$. So the possible $b$ come from the **factor pairs** of $c$: for $c = 12$ the pairs $(1, 12), (2, 6), (3, 4)$ and their negatives give six values of $b$.',
          'When $k$ appears in both coefficients, eliminate it between the two Vieta equations and factorise. For $x^2 + kx + 2k$: $r + s = -k$ and $rs = 2k$ give $rs + 2r + 2s = 0$, and adding $4$ factorises it as $(r + 2)(s + 2) = 4$. This is **Simon’s favourite factoring trick**; now just list the factor pairs of $4$.',
          'The same trick handles prime roots: if the roots $r, s$ of $x^2 - px + q$ are primes with $p + q = 59$, then $r + s + rs = 59$, so $(r + 1)(s + 1) = 60$.'
        ],
        tip: 'Remember negative factor pairs. They are the most commonly missed solutions.'
      }
    ],
    keyFacts: [
      {label: 'Vieta: sum and product of the roots of $ax^2 + bx + c$', tex: '\\alpha + \\beta = -\\tfrac{b}{a}, \\quad \\alpha\\beta = \\tfrac{c}{a}'},
      {label: 'Sum of squares of the roots', tex: '\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta'},
      {label: 'Sum of reciprocals', tex: '\\tfrac1\\alpha + \\tfrac1\\beta = \\tfrac{\\alpha + \\beta}{\\alpha\\beta}'},
      {label: 'Quadratic with roots $p$ and $q$', tex: 'x^2 - (p + q)x + pq'},
      {label: 'Discriminant', tex: '\\Delta = b^2 - 4ac \\;\\; (>0: 2,\\ =0: 1,\\ <0: 0 \\text{ real roots})'},
      {label: 'Completed square: minimum $c - \\tfrac{b^2}{4}$ at $x = -\\tfrac b2$', tex: 'x^2 + bx + c = \\left(x + \\tfrac b2\\right)^2 + c - \\tfrac{b^2}{4}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'The minimum by completing the square',
      level: 1,
      question: 'Find the smallest value of $2x^2 - 12x + 23$ for real $x$.',
      steps: [
        {text: 'Take out the $2$ from the $x$ terms, so the bracket starts with a plain $x^2$ that we can complete.', tex: '2(x^2 - 6x) + 23'},
        {text: 'Half of $-6$ is $-3$, and $(x - 3)^2 = x^2 - 6x + 9$. So $x^2 - 6x = (x - 3)^2 - 9$.', tex: '2\\left((x - 3)^2 - 9\\right) + 23 = 2(x - 3)^2 + 5'},
        {text: 'A square is never negative, so $2(x - 3)^2 \\ge 0$, with equality exactly when $x = 3$. The expression is therefore at least $5$, and it equals $5$ at $x = 3$.', tex: '2(x - 3)^2 + 5 \\ge 5'}
      ],
      answer: '$5$ (when $x = 3$)'
    },
    {
      title: 'Symmetric expressions without the roots',
      level: 2,
      question: 'The roots of $x^2 - 6x + 4 = 0$ are $\\alpha$ and $\\beta$. Find $\\alpha^2 + \\beta^2$ and $\\dfrac1\\alpha + \\dfrac1\\beta$.',
      steps: [
        {text: 'The roots are $3 \\pm \\sqrt5$, which are messy. Both expressions are symmetric, so use Vieta instead. Here $a = 1$, $b = -6$, $c = 4$.', tex: '\\alpha + \\beta = 6, \\qquad \\alpha\\beta = 4'},
        {text: '$(\\alpha + \\beta)^2 = \\alpha^2 + 2\\alpha\\beta + \\beta^2$ contains the cross term $2\\alpha\\beta$; subtract it.', tex: '\\alpha^2 + \\beta^2 = 6^2 - 2 \\times 4 = 28'},
        {text: 'For the reciprocals, add the fractions over a common denominator $\\alpha\\beta$.', tex: '\\frac1\\alpha + \\frac1\\beta = \\frac{\\alpha + \\beta}{\\alpha\\beta} = \\frac{6}{4} = \\frac32'}
      ],
      answer: '$\\alpha^2 + \\beta^2 = 28$ and $\\dfrac1\\alpha + \\dfrac1\\beta = \\dfrac32$'
    },
    {
      title: 'Building a new quadratic',
      level: 2,
      question: 'The roots of $x^2 - 3x + 1 = 0$ are $\\alpha$ and $\\beta$. Find the quadratic $x^2 + px + q$ whose roots are $\\alpha^2$ and $\\beta^2$.',
      steps: [
        {text: 'A monic quadratic with roots $u$ and $v$ is $x^2 - (u + v)x + uv$, so we only need the sum and product of the **new** roots. Start from Vieta for the old ones.', tex: '\\alpha + \\beta = 3, \\qquad \\alpha\\beta = 1'},
        {text: 'New sum: use the identity for $\\alpha^2 + \\beta^2$.', tex: '\\alpha^2 + \\beta^2 = 3^2 - 2 \\times 1 = 7'},
        {text: 'New product: $\\alpha^2\\beta^2 = (\\alpha\\beta)^2$.', tex: '\\alpha^2\\beta^2 = 1'},
        {text: 'Write the new sum and product into the template. (Check: the roots of $x^2 - 3x + 1$ are about $2.62$ and $0.38$; their squares are about $6.85$ and $0.15$, which add to $7$.)', tex: 'x^2 - 7x + 1'}
      ],
      answer: '$x^2 - 7x + 1$'
    },
    {
      title: 'Integer roots with Simon’s trick',
      level: 3,
      question: 'Find all positive integers $k$ for which $x^2 - kx + 3k = 0$ has two integer roots (possibly equal).',
      steps: [
        {text: 'Call the integer roots $r$ and $s$. Vieta gives two equations, both containing $k$.', tex: 'r + s = k, \\qquad rs = 3k'},
        {text: 'Eliminate $k$: substitute the first into the second. Every term then involves only $r$ and $s$.', tex: 'rs = 3(r + s) \\;\\Rightarrow\\; rs - 3r - 3s = 0'},
        {text: 'Add $9$ to both sides so the left factorises (Simon’s favourite factoring trick). Now $r - 3$ and $s - 3$ are integers multiplying to $9$.', tex: '(r - 3)(s - 3) = 9'},
        {text: 'List the factor pairs of $9$, including negatives: $(1, 9)$, $(3, 3)$, $(-1, -9)$, $(-3, -3)$. They give $(r, s) = (4, 12), (6, 6), (2, -6), (0, 0)$, so $k = r + s = 16, 12, -4, 0$.', tex: 'k \\in \\{16, 12, -4, 0\\}'},
        {text: 'Only the positive ones count. Check $k = 12$: $x^2 - 12x + 36 = (x - 6)^2$. Check $k = 16$: $x^2 - 16x + 48 = (x - 4)(x - 12)$.'}
      ],
      answer: '$k = 12$ or $k = 16$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'The roots of $x^2 - 5x + 6$ add up to $-5$.',
      right: 'They add up to $-\\dfrac{b}{a} = +5$ (the roots are $2$ and $3$).',
      why: 'Expanding $(x - \\alpha)(x - \\beta)$ gives $x^2 - (\\alpha + \\beta)x + \\alpha\\beta$: the coefficient of $x$ is **minus** the sum.'
    },
    {
      wrong: 'For $2x^2 - 7x + 4$, the product of the roots is $4$.',
      right: 'The product is $\\dfrac{c}{a} = \\dfrac42 = 2$, and the sum is $\\dfrac72$.',
      why: 'Vieta needs the quadratic divided by its leading coefficient first: $2x^2 - 7x + 4 = 2\\left(x^2 - \\tfrac72 x + 2\\right)$.'
    },
    {
      wrong: '$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2$.',
      right: '$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$.',
      why: '$(\\alpha + \\beta)^2 = \\alpha^2 + 2\\alpha\\beta + \\beta^2$ includes the cross term. Test with $\\alpha = 1, \\beta = 2$: $5 \\neq 9$.'
    },
    {
      wrong: '$x^2 + 6x + 14 = (x + 3)^2 + 5$, so the minimum is at $x = 3$.',
      right: 'The minimum is $5$ at $x = -3$, where the bracket $(x + 3)$ is zero.',
      why: 'The square is smallest when the **inside** is zero. $(x + 3)^2 = 0$ means $x = -3$.'
    },
    {
      wrong: 'Counting the integer $b$ for which $x^2 + bx + 12$ has integer roots, and finding only $b = -7, -8, -13$.',
      right: 'Negative factor pairs count too: $b = \\pm 7, \\pm 8, \\pm 13$, six values.',
      why: '$12 = (-3)(-4)$ as well as $3 \\times 4$. Negative roots give positive $b$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Solve $x^2 - 7x + 12 = 0$.',
      figure: {...axes([-1, 6, -1, 6]), items: [{fn: 'x^2-7x+12', color: 'blue'}]},
      answer: {type: 'set', values: [3, 4]},
      hint: 'Find two numbers with product $12$ and sum $-7$.',
      solution: ['$-3 \\times -4 = 12$ and $-3 + (-4) = -7$, so $x^2 - 7x + 12 = (x - 3)(x - 4)$.', 'A product is zero only when a factor is zero: $x = 3$ or $x = 4$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'One root of $x^2 + bx + 20 = 0$ is $4$. What is the other root?',
      answer: {type: 'number', value: 5},
      hint: 'You do not need $b$. What is the product of the roots?',
      solution: ['The product of the roots is $20$.', 'So the other root is $20 \\div 4 = 5$ (and $b = -9$).']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'What is the smallest value that $x^2 - 6x + 14$ can take for real $x$?',
      answer: {type: 'number', value: 5},
      hint: 'Complete the square.',
      solution: ['$x^2 - 6x + 14 = (x - 3)^2 + 5$.', 'A square is at least $0$, so the smallest value is $5$, when $x = 3$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'For which value of $k$ does $x^2 + 6x + k = 0$ have exactly one solution?',
      answer: {type: 'number', value: 9},
      hint: 'One solution means a repeated root: the discriminant is zero.',
      solution: ['$b^2 - 4ac = 36 - 4k = 0$.', 'So $k = 9$, and then $x^2 + 6x + 9 = (x + 3)^2$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Solve $x^2 = 5x + 24$.',
      answer: {type: 'set', values: [8, -3]},
      hint: 'Rearrange to $\\dots = 0$ first, then factorise.',
      solution: ['$x^2 - 5x - 24 = 0$.', '$8 \\times (-3) = -24$ and $8 + (-3) = 5$, so $(x - 8)(x + 3) = 0$.', '$x = 8$ or $x = -3$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'The roots of $x^2 - 5x + 2 = 0$ are $\\alpha$ and $\\beta$. Find $\\alpha^2 + \\beta^2$.',
      answer: {type: 'number', value: 21},
      hint: 'Use $\\alpha + \\beta$ and $\\alpha\\beta$, and the identity for $(\\alpha + \\beta)^2$.',
      solution: ['Vieta: $\\alpha + \\beta = 5$ and $\\alpha\\beta = 2$.', '$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = 25 - 4 = 21$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The roots of $2x^2 - 7x + 4 = 0$ are $\\alpha$ and $\\beta$. Find $\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta}$.',
      answer: {type: 'number', value: 7 / 4, exact: '7/4'},
      hint: 'Add the fractions over $\\alpha\\beta$. Remember to divide by the leading coefficient in Vieta.',
      solution: ['Vieta: $\\alpha + \\beta = \\tfrac72$ and $\\alpha\\beta = \\tfrac42 = 2$.', '$\\dfrac1\\alpha + \\dfrac1\\beta = \\dfrac{\\alpha + \\beta}{\\alpha\\beta} = \\dfrac{7/2}{2} = \\dfrac74$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The roots of $x^2 - 5x + 3 = 0$ are $\\alpha$ and $\\beta$. Find the quadratic $x^2 + px + q$ whose roots are $\\alpha + 1$ and $\\beta + 1$.',
      answer: {type: 'expr', value: 'x^2-7x+9'},
      hint: 'Find the sum and product of the new roots, then use $x^2 - (\\text{sum})x + \\text{product}$.',
      solution: ['Vieta: $\\alpha + \\beta = 5$, $\\alpha\\beta = 3$.', 'New sum: $(\\alpha + 1) + (\\beta + 1) = 7$. New product: $\\alpha\\beta + (\\alpha + \\beta) + 1 = 3 + 5 + 1 = 9$.', 'So the quadratic is $x^2 - 7x + 9$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A farmer has $60$ m of fencing to make three sides of a rectangular pen; the fourth side is a long wall. What is the largest area, in m$^2$, that the pen can have?',
      figure: {view: [-1, 11, -1.5, 6.5], equal: true, items: [{seg: [[-0.5, 5], [10.5, 5]], color: 'muted', label: 'wall', anchor: 'n'}, {poly: [[1, 5], [1, 1], [9, 1], [9, 5]], open: true, color: 'yellow'}, {label: [0.6, 3], text: '$x$', anchor: 'e'}, {label: [9.4, 3], text: '$x$', anchor: 'w'}, {label: [5, 0.6], text: '$60 - 2x$', anchor: 'n'}]},
      answer: {type: 'number', value: 450},
      hint: 'If the two sides at right angles to the wall are $x$, how long is the third side?',
      solution: ['The sides are $x$, $x$ and $60 - 2x$, so the area is $x(60 - 2x) = 60x - 2x^2$.', 'Complete the square: $-2(x^2 - 30x) = -2(x - 15)^2 + 450$.', 'The largest area is $450$ m$^2$, when $x = 15$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'For how many integers $b$ does the equation $x^2 + bx + 12 = 0$ have two integer roots?',
      answer: {type: 'number', value: 6},
      hint: 'The roots multiply to $12$. List the factor pairs, including negative ones.',
      solution: ['Integer roots $r, s$ have $rs = 12$ and $b = -(r + s)$.', 'Pairs: $(1, 12), (2, 6), (3, 4)$ give $b = -13, -8, -7$; their negatives give $b = 13, 8, 7$.', 'That is $6$ values of $b$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The roots of $x^2 - 8x + 13 = 0$ are $\\alpha$ and $\\beta$. Find $(\\alpha - \\beta)^2$.',
      answer: {type: 'number', value: 12},
      hint: '$(\\alpha - \\beta)^2$ and $(\\alpha + \\beta)^2$ differ by $4\\alpha\\beta$.',
      solution: ['Vieta: $\\alpha + \\beta = 8$, $\\alpha\\beta = 13$.', '$(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta = 64 - 52 = 12$.', '(Indeed the roots are $4 \\pm \\sqrt3$, which differ by $2\\sqrt3$.)']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'For how many integers $m$ does $x^2 + mx + 9 = 0$ have no real solutions?',
      answer: {type: 'number', value: 11},
      hint: 'No real solutions means the discriminant is negative.',
      solution: ['$m^2 - 36 < 0$, so $m^2 < 36$ and $-6 < m < 6$.', 'The integers are $-5, -4, \\dots, 5$: there are $11$ of them.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Real numbers $x$ and $y$ satisfy $x^2 + y^2 - 6x + 4y + 13 = 0$. Find $x + y$.',
      answer: {type: 'number', value: 1},
      hint: 'Complete the square in $x$ and in $y$ separately.',
      solution: ['$x^2 - 6x + y^2 + 4y + 13 = (x - 3)^2 + (y + 2)^2$.', 'Two squares add to $0$ only if both are $0$: $x = 3$, $y = -2$.', '$x + y = 1$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The roots of $x^2 - 3x + 1 = 0$ are $\\alpha$ and $\\beta$. Find $\\alpha^3 + \\beta^3$.',
      answer: {type: 'number', value: 18},
      hint: 'Expand $(\\alpha + \\beta)^3$ and see what is left over.',
      solution: ['$(\\alpha + \\beta)^3 = \\alpha^3 + \\beta^3 + 3\\alpha\\beta(\\alpha + \\beta)$.', 'So $\\alpha^3 + \\beta^3 = 3^3 - 3 \\times 1 \\times 3 = 27 - 9 = 18$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The equation $x^2 - px + q = 0$ has two different roots, both prime numbers, and $p + q = 59$. Find $q$.',
      answer: {type: 'number', value: 38},
      hint: 'If the roots are $r$ and $s$, then $p + q = r + s + rs$. Add $1$ and factorise.',
      solution: ['Vieta: $p = r + s$ and $q = rs$, so $r + s + rs = 59$ and $(r + 1)(s + 1) = 60$.', 'With $r < s$ prime, $r + 1 \\ge 3$: the pairs $(3, 20), (4, 15), (5, 12), (6, 10)$ give $(r, s) = (2, 19), (3, 14), (4, 11), (5, 9)$, and only $(2, 19)$ are both prime.', 'So $q = 2 \\times 19 = 38$ (and $p = 21$).']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Find the sum of all integers $k$ for which $x^2 + kx + 2k = 0$ has two integer roots (possibly equal).',
      answer: {type: 'number', value: 16},
      hint: 'Write the roots as $r, s$, eliminate $k$ from the two Vieta equations, and use Simon’s favourite factoring trick.',
      solution: ['$r + s = -k$ and $rs = 2k$, so $rs = -2(r + s)$, that is $rs + 2r + 2s = 0$, so $(r + 2)(s + 2) = 4$.', 'Pairs $(1, 4), (2, 2), (-1, -4), (-2, -2)$ give $(r, s) = (-1, 2), (0, 0), (-3, -6), (-4, -4)$ and $k = -1, 0, 9, 8$.', 'The sum is $-1 + 0 + 9 + 8 = 16$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'What is the smallest value of $(x - 1)(x - 3)(x - 5)(x - 7)$ for real $x$?',
      answer: {type: 'number', value: -16},
      hint: 'Pair the outer two factors and the inner two factors. What do you notice about the two products?',
      solution: ['$(x - 1)(x - 7) = x^2 - 8x + 7$ and $(x - 3)(x - 5) = x^2 - 8x + 15$.', 'Let $u = x^2 - 8x + 11$, halfway between them: the product is $(u - 4)(u + 4) = u^2 - 16 \\ge -16$.', 'The value $-16$ is reached when $u = 0$, which happens for real $x = 4 \\pm \\sqrt5$. So the minimum is $-16$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Solve a factorisable quadratic, sometimes written rearranged or with a common factor
      id: 'g-solve', level: 1,
      make(r) {
        let p, q;
        do { p = r.int(-9, 9); q = r.int(-9, 9); } while (p === q || p === 0 || q === 0);
        const k = r.pick([1, 1, 1, 2, 3]);
        const b = -(p + q), c = p * q;
        const form = r.int(0, 2);
        const lhs = tex.poly([k, k * b, k * c]);
        const prompt = form === 0 ? `Solve $${lhs} = 0$.`
          : form === 1 ? `Solve $${tex.poly([k, 0, 0])} = ${tex.poly([-k * b, -k * c])}$.`
            : `Find all $x$ such that $${tex.poly([k, k * b, 0])} = ${tex.num(-k * c)}$.`;
        return {
          calc: false,
          prompt,
          answer: {type: 'set', values: [p, q]},
          hint: `Rearrange to $\\dots = 0$${k > 1 ? `, divide by $${k}$` : ''}, then find two numbers with product $${c}$ and sum $${b}$.`,
          solution: [`$${tex.poly([1, b, c])} = 0$${k > 1 || form ? ' after rearranging' + (k > 1 ? ` and dividing by $${k}$` : '') : ''}.`,
            `$${p} \\times ${q < 0 ? `(${q})` : q} = ${c}$ and $${p} + ${q < 0 ? `(${q})` : q} = ${-b}$, so $(${fac(p)})(${fac(q)}) = 0$.`,
            `$x = ${p}$ or $x = ${q}$.`]
        };
      }
    },
    {
      // One root given: the other from the product (or the sum)
      id: 'g-other-root', level: 1,
      make(r) {
        let p, q;
        do { p = r.nonzero(-9, 12); q = r.nonzero(-9, 12); } while (p === q);
        const b = -(p + q), c = p * q;
        if (r.chance(0.5)) {
          return {
            calc: false,
            prompt: `One root of $x^2 + bx ${c < 0 ? '-' : '+'} ${Math.abs(c)} = 0$ is $${p}$. What is the other root?`,
            answer: {type: 'number', value: q},
            hint: 'The product of the roots is the constant term.',
            solution: [`The roots multiply to $${c}$.`, `So the other root is $${c} \\div ${p < 0 ? `(${p})` : p} = ${q}$ (and $b = ${b}$).`]
          };
        }
        return {
          calc: false,
          prompt: `One root of $${tex.poly([1, b, 0])} + c = 0$ is $${p}$. What is the other root?`,
          answer: {type: 'number', value: q},
          hint: 'The sum of the roots is minus the coefficient of $x$.',
          solution: [`The roots add to $${-b}$.`, `So the other root is $${-b} - ${p < 0 ? `(${p})` : p} = ${q}$ (and $c = ${c}$).`]
        };
      }
    },
    {
      // Minimum or maximum by completing the square
      id: 'g-extreme', level: 2,
      make(r) {
        const a = r.pick([1, 1, 2, 3, -1, -2]), h = r.nonzero(-6, 6), k = r.int(-15, 20);
        const B = -2 * a * h, C = a * h * h + k;
        const expr = tex.poly([a, B, C]);
        const word = a > 0 ? 'smallest' : 'largest';
        const askX = r.chance(0.3);
        return {
          calc: false,
          prompt: askX ? `For which real $x$ does $${expr}$ take its ${word} value?` : `What is the ${word} value of $${expr}$ for real $x$?`,
          answer: {type: 'number', value: askX ? h : k},
          hint: a === 1 ? 'Complete the square: halve the coefficient of $x$.' : `Take out the factor $${a}$ from the $x$ terms first, then complete the square.`,
          solution: [`$${expr} = ${a === 1 ? '' : a === -1 ? '-' : a}(${fac(h)})^2${k === 0 ? '' : ` ${k < 0 ? '-' : '+'} ${Math.abs(k)}`}$.`,
            `The square is never negative, so ${a > 0 ? 'the expression is at least' : 'the expression is at most'} $${k}$, with equality when $x = ${h}$.`,
            askX ? `So the ${word} value occurs at $x = ${h}$.` : `So the ${word} value is $${k}$.`]
        };
      }
    },
    {
      // Discriminant: a repeated root, or counting integers giving no real roots
      id: 'g-discriminant', level: 2,
      make(r) {
        if (r.chance(0.55)) {
          const a = r.int(1, 4), m = r.nonzero(-6, 6), b = 2 * a * m, c = a * m * m;
          return {
            calc: false,
            prompt: `For which value of $c$ does $${tex.poly([a, b, 0])} + c = 0$ have exactly one real solution?`,
            answer: {type: 'number', value: c},
            hint: 'Exactly one solution means a repeated root, so $b^2 - 4ac = 0$.',
            solution: [`$${b < 0 ? `(${b})` : b}^2 - 4 \\times ${a} \\times c = 0$, so $${b * b} = ${4 * a}c$.`, `$c = ${c}$, and then the quadratic is $${a === 1 ? '' : a}(${fac(-m)})^2$.`]
          };
        }
        const n = r.int(2, 12), lead = r.pick([1, 1, 4]);
        // x² + mx + n² (lead 1): m² < 4n² ⇔ |m| < 2n; 4x² + mx + n²: m² < 16n² ⇔ |m| < 4n
        const lim = lead === 1 ? 2 * n : 4 * n, count = 2 * lim - 1;
        return {
          calc: false,
          prompt: `For how many integers $m$ does $${lead === 1 ? '' : lead}x^2 + mx + ${n * n} = 0$ have no real solutions?`,
          answer: {type: 'number', value: count},
          hint: 'No real solutions means the discriminant is negative.',
          solution: [`$m^2 - 4 \\times ${lead} \\times ${n * n} < 0$, so $m^2 < ${4 * lead * n * n}$ and $-${lim} < m < ${lim}$.`, `The integers $-${lim - 1}, \\dots, ${lim - 1}$: there are $${count}$.`]
        };
      }
    },
    {
      // Symmetric functions of the roots via Vieta
      id: 'g-vieta', level: 2,
      make(r) {
        let a, b, c;
        do { a = r.pick([1, 1, 1, 2, 3]); b = r.nonzero(-12, 12); c = r.nonzero(-12, 12); } while (b * b - 4 * a * c <= 0 || gcd(gcd(a, b), c) !== 1);
        const what = r.pick(['sq', 'recip', 'diff', 'cube']);
        const st = tex.frac(-b, a), pt = tex.frac(c, a);
        const eq = `${tex.poly([a, b, c])} = 0`;
        const intro = [`Vieta: $\\alpha + \\beta = ${st}$ and $\\alpha\\beta = ${pt}$.`];
        let q, val, sol;
        if (what === 'sq') {
          q = '\\alpha^2 + \\beta^2'; val = [b * b - 2 * a * c, a * a];
          sol = `$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = ${tex.frac(b * b - 2 * a * c, a * a)}$.`;
        } else if (what === 'recip') {
          q = '\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta}'; val = [-b, c];
          sol = `$\\dfrac1\\alpha + \\dfrac1\\beta = \\dfrac{\\alpha + \\beta}{\\alpha\\beta} = ${tex.frac(-b, c)}$.`;
        } else if (what === 'diff') {
          q = '(\\alpha - \\beta)^2'; val = [b * b - 4 * a * c, a * a];
          sol = `$(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta = ${tex.frac(b * b - 4 * a * c, a * a)}$.`;
        } else {
          // α³ + β³ = S³ − 3PS = (−b³ + 3abc)/a³
          q = '\\alpha^3 + \\beta^3'; val = [-b * b * b + 3 * a * b * c, a * a * a];
          sol = `$\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta) = ${tex.frac(val[0], val[1])}$.`;
        }
        return {
          calc: false,
          level: what === 'cube' ? 3 : 2,
          prompt: `The roots of $${eq}$ are $\\alpha$ and $\\beta$. Find $${q}$.`,
          answer: {type: 'number', value: val[0] / val[1], exact: fr(val[0], val[1])},
          hint: 'Do not solve the equation. Write the expression in terms of $\\alpha + \\beta$ and $\\alpha\\beta$.',
          solution: [...intro, sol]
        };
      }
    },
    {
      // Build the monic quadratic whose roots are transformed roots of a given one
      id: 'g-build', level: 2,
      make(r) {
        let s, p;
        do { s = r.int(-9, 9); p = r.nonzero(-9, 9); } while (s * s - 4 * p <= 0 || s === 0);
        const kind = r.pick(['scale', 'shift', 'square']);
        const k = kind === 'scale' ? r.pick([2, 3, -1, -2]) : r.nonzero(-4, 4);
        let newS, newP, desc, steps;
        if (kind === 'scale') {
          newS = k * s; newP = k * k * p; desc = `$${k === -1 ? '-' : k}\\alpha$ and $${k === -1 ? '-' : k}\\beta$`;
          steps = [`New sum: $${k === -1 ? '-' : k}(\\alpha + \\beta) = ${newS}$. New product: $${k * k === 1 ? '' : k * k}\\alpha\\beta = ${newP}$.`];
        } else if (kind === 'shift') {
          newS = s + 2 * k; newP = p + k * s + k * k; desc = `$\\alpha ${k < 0 ? '-' : '+'} ${Math.abs(k)}$ and $\\beta ${k < 0 ? '-' : '+'} ${Math.abs(k)}$`;
          steps = [`New sum: $(\\alpha + \\beta) ${k < 0 ? '-' : '+'} ${2 * Math.abs(k)} = ${newS}$.`, `New product: $\\alpha\\beta ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}(\\alpha + \\beta) + ${k * k} = ${newP}$.`];
        } else {
          newS = s * s - 2 * p; newP = p * p; desc = '$\\alpha^2$ and $\\beta^2$';
          steps = [`New sum: $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = ${newS}$. New product: $(\\alpha\\beta)^2 = ${newP}$.`];
        }
        return {
          calc: false,
          prompt: `The roots of $${tex.poly([1, -s, p])} = 0$ are $\\alpha$ and $\\beta$. Find the quadratic $x^2 + px + q$ whose roots are ${desc}.`,
          answer: {type: 'expr', value: plainPoly([1, -newS, newP])},
          hint: 'Find the sum and the product of the new roots, then write $x^2 - (\\text{sum})x + \\text{product}$.',
          solution: [`Vieta: $\\alpha + \\beta = ${s}$ and $\\alpha\\beta = ${p}$.`, ...steps, `So the quadratic is $${tex.poly([1, -newS, newP])}$.`]
        };
      }
    },
    {
      // How many integers b give x² + bx + c two integer roots?
      id: 'g-integer-roots', level: 3,
      make(r) {
        let c;
        do { c = r.nonzero(-72, 72); } while (Math.abs(c) < 6);
        const bs = integerBs(c);
        const pos = [];
        for (let d = 1; d * d <= Math.abs(c); d++) if (Math.abs(c) % d === 0) pos.push([d, Math.abs(c) / d]);
        const ask = r.chance(0.7) ? 'count' : 'max';
        const pairs = pos.map(([x, y]) => `(${x}, ${y})`).join(', ');
        return {
          calc: false,
          prompt: ask === 'count'
            ? `For how many integers $b$ does $x^2 + bx ${c < 0 ? '-' : '+'} ${Math.abs(c)} = 0$ have two integer roots (possibly equal)?`
            : `What is the largest integer $b$ for which $x^2 + bx ${c < 0 ? '-' : '+'} ${Math.abs(c)} = 0$ has two integer roots?`,
          answer: {type: 'number', value: ask === 'count' ? bs.length : bs[bs.length - 1]},
          hint: `The roots multiply to $${c}$ and $b$ is minus their sum. List the factor pairs, with signs.`,
          solution: [`Integer roots $r, s$ satisfy $rs = ${c}$ and $b = -(r + s)$.`,
            `Positive factor pairs of $${Math.abs(c)}$: $${pairs}$. ${c > 0 ? 'Both roots have the same sign, giving $b = \\mp(\\text{sum of the pair})$.' : 'The roots have opposite signs, so $b = \\pm(\\text{difference of the pair})$.'}`,
            `The possible values are $b = ${bs.join(', ')}$, so the answer is $${ask === 'count' ? bs.length : bs[bs.length - 1]}$.`]
        };
      }
    },
    {
      // Optimisation problems that are quadratics in disguise
      id: 'g-optimise', level: 2,
      make(r) {
        const mode = r.pick(['wall', 'perimeter', 'product', 'ball']);
        if (mode === 'wall') {
          const L = 4 * r.int(5, 40), x = L / 4, A = L * L / 8;
          return {
            calc: false,
            prompt: `A gardener has $${L}$ m of fencing to make three sides of a rectangular plot; a straight wall forms the fourth side. What is the largest possible area of the plot, in m$^2$?`,
            answer: {type: 'number', value: A},
            hint: 'Let the two sides at right angles to the wall be $x$. Write the area as a quadratic and complete the square.',
            solution: [`Area $= x(${L} - 2x) = -2x^2 + ${L}x$.`, `$= -2(x - ${x})^2 + ${A}$.`, `The largest area is $${A}$ m$^2$, when $x = ${x}$.`]
          };
        }
        if (mode === 'perimeter') {
          const P = 4 * r.int(3, 30), s = P / 4;
          return {
            calc: false,
            prompt: `A rectangle has perimeter $${P}$ cm. What is the largest area it can have, in cm$^2$?`,
            answer: {type: 'number', value: s * s},
            hint: 'If one side is $x$, the other is half the perimeter minus $x$.',
            solution: [`Sides $x$ and $${P / 2} - x$, so area $= x(${P / 2} - x) = -(x - ${s})^2 + ${s * s}$.`, `The largest area is $${s * s}$ cm$^2$ (a square of side $${s}$).`]
          };
        }
        if (mode === 'product') {
          const S = r.int(4, 60) * (r.chance(0.5) ? 2 : 1);
          const best = S % 2 === 0 ? (S / 2) ** 2 : (S * S - 1) / 4;
          return {
            calc: false,
            prompt: `Two ${S % 2 ? 'integers' : 'real numbers'} add up to $${S}$. What is the largest possible value of their product?`,
            answer: {type: 'number', value: best},
            hint: 'Write the numbers as $x$ and the total minus $x$, then complete the square.',
            solution: S % 2 === 0
              ? [`Product $= x(${S} - x) = -(x - ${S / 2})^2 + ${best}$.`, `The largest product is $${best}$, when both numbers are $${S / 2}$.`]
              : [`Product $= x(${S} - x) = -\\left(x - \\tfrac{${S}}{2}\\right)^2 + \\tfrac{${S * S}}{4}$, largest when $x$ is as close as possible to $\\tfrac{${S}}{2}$.`, `For integers take $${(S - 1) / 2}$ and $${(S + 1) / 2}$: the product is $${best}$.`]
          };
        }
        const u = 10 * r.int(1, 6), H = u * u / 20, t = u / 10;
        return {
          calc: false,
          prompt: `A ball is thrown upwards so that its height after $t$ seconds is $${u}t - 5t^2$ metres. What is its greatest height, in metres?`,
          answer: {type: 'number', value: H},
          hint: 'Complete the square in $t$.',
          solution: [`$${u}t - 5t^2 = -5(t^2 - ${2 * t}t) = -5(t - ${t})^2 + ${H}$.`, `The greatest height is $${H}$ m, after $${t}$ second${t === 1 ? '' : 's'}.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: axes([-0.5, 6.5, -2, 8]),
        beats: [
          {say: 'A quadratic like x squared minus six x plus eight draws a parabola. Its roots are where the curve crosses the x axis: here, at two and four.',
            do: [{title: 'Quadratics'}, {math: 'y = x^2 - 6x + 8', id: 'q'},
              {draw: [{fn: 'x^2-6x+8', id: 'par', color: 'blue'}, {point: [2, 0], id: 'r1', color: 'pink', label: '$2$', anchor: 'nw'}, {point: [4, 0], id: 'r2', color: 'pink', label: '$4$', anchor: 'ne'}]}]},
          {say: 'At school you are asked to find the roots. In contests you are more often asked about them, without finding them.',
            do: [{list: ['the sum or product of the roots', 'the smallest value', 'when the roots are whole numbers']}]},
          {say: 'Three tools do almost everything. Factorising and completing the square, the discriminant, and Vieta’s formulas for the sum and product of the roots.',
            do: [{clear: 'board'}, {list: ['Factorise / complete the square', 'Discriminant $b^2 - 4ac$', 'Vieta: $\\alpha + \\beta$, $\\alpha\\beta$']}]}
        ]
      },
      {
        chapter: 'Factorising',
        layout: 'board',
        beats: [
          {say: 'To factorise x squared minus six x plus eight, look for two numbers that multiply to eight and add to minus six.',
            do: [{title: 'Factorising'}, {math: 'x^2 - 6x + 8', id: 'a'}, {table: [['product $8$', 'sum $-6$'], ['$-2, -4$', '$\\checkmark$']]}]},
          {say: 'They are minus two and minus four. So it is x minus two, times x minus four. A product is zero only when one factor is zero, so x is two or four.',
            do: [{math: '(x - 2)(x - 4) = 0 \\;\\Rightarrow\\; x = 2 \\text{ or } 4', id: 'f'}, {box: 'f'}]},
          {say: 'With a number in front, like two x squared plus seven x plus three, multiply the ends: two times three is six. Find two numbers with product six and sum seven: one and six.',
            do: [{clear: 'board'}, {math: '2x^2 + 7x + 3', id: 'b'}, {math: '2x^2 + x + 6x + 3', id: 'c'}]},
          {say: 'Split the middle term and factorise in pairs. You get two x plus one, times x plus three.',
            do: [{math: 'x(2x + 1) + 3(2x + 1) = (2x + 1)(x + 3)', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Completing the square',
        layout: 'split',
        figure: axes([-0.5, 6.5, -1, 9]),
        beats: [
          {say: 'What is the smallest value of x squared minus six x plus eleven? Complete the square. Halve the minus six to get minus three.',
            do: [{title: 'Completing the square'}, {math: 'x^2 - 6x + 11', id: 'e'}, {draw: {fn: 'x^2-6x+11', id: 'p', color: 'blue'}}]},
          {say: 'x minus three, all squared, is x squared minus six x plus nine. We need eleven, so add two more.',
            do: [{math: '= (x - 3)^2 + 2', id: 'cs'}, {box: 'cs'}]},
          {say: 'A square is never negative. So the expression is always at least two, and it equals two exactly when x is three. That is the vertex of the parabola.',
            do: [{draw: {point: [3, 2], id: 'v', color: 'yellow', label: '$(3, 2)$', anchor: 's'}}, {math: '\\min = 2 \\text{ at } x = 3', id: 'm'}, {highlight: 'v'}]},
          {say: 'Careful with the sign. The minimum is where the inside of the bracket is zero. For x plus three, all squared, that is at x equals minus three.',
            do: [{text: '$(x + 3)^2 + 5$: minimum at $x = -3$, not $3$', tone: 'accent'}]},
          {say: 'Many contest maximum problems are quadratics in disguise. Sixty metres of fence for three sides of a pen gives area x times sixty minus two x, which peaks at 450.',
            do: [{clear: 'board'}, {math: 'x(60 - 2x) = -2(x - 15)^2 + 450', id: 'fence'}, {box: 'fence'}]}
        ]
      },
      {
        chapter: 'The discriminant',
        layout: 'split',
        figure: axes([-1, 5, -3, 6]),
        beats: [
          {say: 'Now slide a parabola up and down. Here is x squared minus four x plus c, with c equal to one.',
            do: [{title: 'The discriminant'}, {math: 'x^2 - 4x + c', id: 'q'}, {draw: {fn: 'x^2-4x+c', params: {c: 1}, id: 'P', color: 'blue'}}]},
          {say: 'The number b squared minus four a c decides how many roots there are. Here it is sixteen minus four c. With c equal to one it is twelve: positive, so two roots.',
            do: [{math: '\\Delta = b^2 - 4ac = 16 - 4c', id: 'd'}, {math: 'c = 1: \\; \\Delta = 12 > 0', id: 'd1', note: 'two roots'}]},
          {say: 'Raise it to c equals four. The discriminant is zero, and the curve just touches the axis. One repeated root, at x equals two.',
            do: [{animate: {id: 'P', to: {params: {c: 4}}, dur: 1.8}}, {draw: {point: [2, 0], id: 't', color: 'pink'}}, {math: 'c = 4: \\; \\Delta = 0', id: 'd2', note: 'one root'}]},
          {say: 'At c equals six, the discriminant is minus eight. Negative: the parabola floats above the axis, and there are no real roots.',
            do: [{animate: {id: 'P', to: {params: {c: 6}}, dur: 1.8}}, {fade: 't'}, {math: 'c = 6: \\; \\Delta = -8 < 0', id: 'd3', note: 'no roots'}]},
          {say: 'So for x squared plus six x plus k to have exactly one root, set thirty six minus four k equal to zero. k is nine.',
            do: [{clear: 'board'}, {math: '36 - 4k = 0 \\;\\Rightarrow\\; k = 9', id: 'k'}, {box: 'k'}]}
        ]
      },
      {
        chapter: 'Vieta’s formulas',
        layout: 'board',
        beats: [
          {say: 'Here is the star of the show. If the roots are alpha and beta, the quadratic is x minus alpha, times x minus beta.',
            do: [{title: 'Vieta’s formulas'}, {math: '(x - \\alpha)(x - \\beta) = x^2 - (\\alpha + \\beta)x + \\alpha\\beta', id: 'v'}]},
          {say: 'Compare coefficients. The sum of the roots is minus b over a. The product is c over a. Notice the minus sign on the sum.',
            do: [{math: '\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}', id: 'f'}, {box: 'f'}]},
          {say: 'Take x squared minus five x plus two. The roots are messy surds. But their sum is five and their product is two.',
            do: [{clear: 'board'}, {math: 'x^2 - 5x + 2: \\quad \\alpha + \\beta = 5,\\ \\alpha\\beta = 2', id: 'e'}]},
          {say: 'To find alpha squared plus beta squared, square the sum. That gives alpha squared plus beta squared plus two alpha beta, so take off the cross term.',
            do: [{math: '\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta', id: 'id'}]},
          {say: 'That is twenty five minus four, which is twenty one. We never found the roots.',
            do: [{math: '= 25 - 4 = 21', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Building quadratics',
        layout: 'board',
        beats: [
          {say: 'Vieta works backwards too. The quadratic with roots p and q is x squared, minus the sum times x, plus the product.',
            do: [{title: 'Building a quadratic'}, {math: 'x^2 - (p + q)x + pq', id: 'b'}, {box: 'b'}]},
          {say: 'Say alpha and beta are the roots of x squared minus five x plus three. For roots alpha plus one and beta plus one, the new sum is seven, and the new product is three plus five plus one, which is nine.',
            do: [{math: '\\text{sum} = 5 + 2 = 7, \\quad \\text{product} = 3 + 5 + 1 = 9', id: 's'}, {math: 'x^2 - 7x + 9', id: 'n'}]},
          {say: 'Your turn. For x squared minus five x plus two, find one over alpha plus one over beta.',
            do: [{clear: 'board'}, {math: 'x^2 - 5x + 2: \\quad \\frac1\\alpha + \\frac1\\beta = \\,?', id: 't'}, {try: 'Write it over a common denominator first.', seconds: 7}]},
          {say: 'Over a common denominator it is the sum over the product. Five over two.',
            do: [{answer: '$\\dfrac{\\alpha + \\beta}{\\alpha\\beta} = \\dfrac52$'}]}
        ]
      },
      {
        chapter: 'Integer roots',
        layout: 'board',
        beats: [
          {say: 'For how many integers b does x squared plus b x plus twelve have integer roots? The roots multiply to twelve, and b is minus their sum.',
            do: [{title: 'Integer roots'}, {math: 'rs = 12, \\qquad b = -(r + s)', id: 'a'}]},
          {say: 'List the factor pairs. One and twelve, two and six, three and four, and do not forget the negative pairs. That gives six values of b.',
            do: [{table: [['$(1, 12)$', '$(2, 6)$', '$(3, 4)$'], ['$b = \\mp 13$', '$b = \\mp 8$', '$b = \\mp 7$']]}]},
          {say: 'Harder: which k make x squared minus k x plus three k have integer roots? Now k is in both coefficients. Vieta says r plus s is k, and r s is three k.',
            do: [{clear: 'board'}, {math: 'r + s = k, \\quad rs = 3k \\;\\Rightarrow\\; rs - 3r - 3s = 0', id: 's'}]},
          {say: 'Add nine to both sides, and the left factorises. This is Simon’s favourite factoring trick. Now r minus three and s minus three are factors of nine.',
            do: [{math: '(r - 3)(s - 3) = 9', id: 'sf'}, {box: 'sf'}]},
          {say: 'The pairs one and nine, and three and three, give k equals sixteen and twelve. The negative pairs give minus four and zero.',
            do: [{math: '(4, 12),\\ (6, 6),\\ (2, -6),\\ (0, 0) \\;\\Rightarrow\\; k = 16, 12, -4, 0', id: 'k'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'One trap to finish. The sum of the roots of x squared minus five x plus six is plus five, not minus five. And divide by a before you use Vieta.',
            do: [{title: 'Watch out'}, {math: '\\alpha + \\beta = -\\frac{b}{a} = +5', id: 'w'}, {text: 'Divide by the leading coefficient first', tone: 'accent'}]},
          {say: 'To recap. Complete the square to find a minimum or maximum. The discriminant counts the real roots.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['Complete the square for max / min', '$b^2 - 4ac$ counts real roots']}]},
          {say: 'Vieta gives the sum and product of the roots. Write symmetric expressions in terms of them, and build new quadratics from a new sum and product.',
            do: [{list: ['Vieta: sum $-\\tfrac ba$, product $\\tfrac ca$', 'Build: $x^2 - (\\text{sum})x + \\text{product}$']}]},
          {say: 'For integer roots, use factor pairs, with their negatives, and Simon’s trick when k is everywhere. Now try the practice questions.',
            do: [{list: ['Integer roots: factor pairs, signs, Simon’s trick']}, {text: 'Now try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
