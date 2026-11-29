// Quadratic equations (0580 Extended E2.2.4–5, E2.5.6, E2.11 turning points; 0607 Extended E2.2, E2.5):
// factorising x² + bx + c, ax² + bx + c and the difference of two squares, solving by factorising, completing
// the square (surd form, turning points) and the quadratic formula. The discriminant appears only as "how many
// roots?"; parameter problems are left to quad-parameters, inequalities to quad-inequalities, line-and-curve
// systems to nonlinear-systems and equations with algebraic fractions to algebra-fractions.
import {tex, plain, gcd, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be multiplied or squared: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** A bracket like (x + 3) or (2x − 5) as TeX. */
const br = (a, b, v = 'x') => `(${tex.poly([a, b], v)})`;
/** The same bracket in plain text for answer values. */
const brPlain = (a, b, v = 'x') => `(${plain.poly([a, b], v)})`;
/** Terms [[coef, power], …] in v written out WITHOUT collecting, e.g. 2x^{2}+6x-x-3. */
const terms = (list, v = 'x') => list.map(([c, p], i) => tex.term(c, v, p, i === 0)).join('');
/** Calculator display, truncated: 2.765… */
const calc = (x, d = 3) => `${(Math.trunc(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
/** A value rounded as asked. */
const shown = (x, spec) => (spec.sf ? Number(x.toPrecision(spec.sf)).toPrecision(spec.sf) : roundTo(x, spec.dp ?? 0).toFixed(Math.max(0, spec.dp ?? 0)));
const howRound = spec => (spec.sf ? `${spec.sf} significant figures` : `${spec.dp} decimal places`);
const shortRound = spec => (spec.sf ? `${spec.sf} s.f.` : `${spec.dp} d.p.`);
const isSquare = n => n >= 0 && Number.isInteger(Math.sqrt(n));
/** Signed join for a constant: "+ 5" or "- 5" with spaces. */
const join = n => (n < 0 ? `- ${tex.num(-n)}` : `+ ${tex.num(n)}`);

/** A shaded rectangle w × h (drawing units, not to scale) with a label under it and one to its right. */
const rectFigure = (w, h, bottom, side) => ({
  view: [-0.5, w + 3.4, -1.3, h + 0.5], equal: true,
  items: [
    {rect: [[0, 0], w, h], color: 'blue', fill: true},
    {label: [w / 2, -0.65], text: bottom},
    {label: [w + 0.3, h / 2], text: side, anchor: 'e'}
  ]
});

/** Right-angled triangle with the right angle bottom-right, at most 6 across and 3.6 up. */
const triFigure = (across, up, bottom, side, hyp) => {
  const s = Math.min(6 / across, 3.6 / up), W = roundTo(across * s, 2), H = roundTo(up * s, 2);
  return {
    view: [-0.8, W + 2.6, -1.1, H + 0.6], equal: true,
    items: [
      {poly: [[0, 0], [W, 0], [W, H]], color: 'blue', fill: true},
      {angle: [[0, 0], [W, 0], [W, H]], right: true, color: 'muted'},
      {label: [W / 2, 0], text: bottom, anchor: 's'},
      {label: [W, H / 2], text: side, anchor: 'e'},
      {label: [W / 2, H / 2], text: hyp, anchor: 'nw'}
    ]
  };
};

// Pythagorean triples [short, long, hypotenuse] for the triangle context (the other root is always negative).
const TRIPLES = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29], [12, 16, 20], [9, 40, 41]];

// Rectangles for g-context: each has its own full sentence.
const RECTS = [
  {u: 'cm', noun: 'rectangle', say: (k, A) => `A rectangle is $${k}$ cm longer than it is wide. Its area is $${A}$ cm².`},
  {u: 'm', noun: 'garden', say: (k, A) => `A rectangular garden is $${k}$ m longer than it is wide. Its area is $${A}$ m².`},
  {u: 'm', noun: 'playground', say: (k, A) => `The length of a rectangular playground is $${k}$ m more than its width, and its area is $${A}$ m².`},
  {u: 'cm', noun: 'tile', say: (k, A) => `A rectangular tile has an area of $${A}$ cm². Its length is $${k}$ cm more than its width.`}
];

// Graph used in the opening and the recap: y = x² − x − 6 = (x − 3)(x + 2).
const GRAPH = {view: [-4, 5, -8, 8], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']};
const CURVE = {fn: 'x^2-x-6', domain: [-3.2, 4.2], id: 'curve', color: 'blue', label: '$y = x^2 - x - 6$'};

export default {
  id: 'quadratics',
  title: 'Quadratic equations',
  unit: 'algebra',
  tier: 'extended',
  requires: ['expand-factor', 'linear-equations'],
  syllabus: {'0580': ['E2.2', 'E2.5', 'E2.11'], '0607': ['E2.2', 'E2.5']},
  summary: 'Factorise quadratics and solve quadratic equations by factorising, completing the square or the quadratic formula.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Quadratic equations appear whenever something is squared: the area of a shape, the path of a thrown ball, a profit that rises and then falls. Solving $ax^2 + bx + c = 0$ finds where the curve $y = ax^2 + bx + c$ crosses the $x$-axis, and there are three reliable ways to do it.',
    sections: [
      {
        title: 'Factorising quadratic expressions',
        body: [
          'Factorising reverses expanding. Since $(x + 2)(x + 3) = x^2 + 5x + 6$, factorising $x^2 + 5x + 6$ means finding those brackets again. In $(x + p)(x + q) = x^2 + (p + q)x + pq$, the number term is the **product** $pq$ and the coefficient of $x$ is the **sum** $p + q$.',
          'So to factorise $x^2 + bx + c$, find two numbers that multiply to $c$ and add to $b$. For $x^2 - 2x - 15$: $-5 \\times 3 = -15$ and $-5 + 3 = -2$, so $x^2 - 2x - 15 = (x - 5)(x + 3)$. When $c$ is negative the two numbers have opposite signs.',
          'When $x^2$ has a coefficient, as in $ax^2 + bx + c$, find two numbers that multiply to $ac$ and add to $b$, and use them to split the middle term. For $2x^2 + 7x + 3$: $ac = 6$ and $6 + 1 = 7$, so $2x^2 + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3)$.',
          'Two special cases are worth spotting. A **difference of two squares** has no middle term: $x^2 - 49 = (x + 7)(x - 7)$ and $4x^2 - 25 = (2x + 5)(2x - 5)$. A perfect square has a repeated bracket: $x^2 + 6x + 9 = (x + 3)^2$.'
        ],
        formula: 'x^2 + (p + q)x + pq = (x + p)(x + q)',
        tip: 'Expand your brackets in your head to check. The middle term is the one that usually goes wrong.'
      },
      {
        title: 'Solving by factorising',
        body: [
          'If two numbers multiply to give $0$, at least one of them must be $0$. That single fact is why factorising solves equations: from $(x - 5)(x + 2) = 0$, either $x - 5 = 0$ or $x + 2 = 0$, so $x = 5$ or $x = -2$. Notice the signs: the bracket $(x + 2)$ gives $x = -2$.',
          'The rule only works with zero, so first rearrange the equation so that one side is $0$. To solve $x^2 - 5x = 6$, write $x^2 - 5x - 6 = 0$; then $(x - 6)(x + 1) = 0$, so $x = 6$ or $x = -1$.',
          'The solutions are called the **roots**. They are the $x$-values where the graph of $y = x^2 - 3x - 10$ crosses the $x$-axis, because $y = 0$ there. A quadratic equation has at most two roots.'
        ],
        formula: 'pq = 0 \\quad\\Rightarrow\\quad p = 0 \\text{ or } q = 0',
        tip: 'Never divide both sides by $x$: in $x^2 = 4x$ it throws away the root $x = 0$. Factorise instead: $x(x - 4) = 0$, so $x = 0$ or $x = 4$.'
      },
      {
        title: 'Completing the square',
        body: [
          'Picture $x^2 + 6x$ as an $x$-by-$x$ square with two strips, each $3$ by $x$, along two of its sides. Together they almost make a square of side $x + 3$; only a $3$-by-$3$ corner is missing. So $x^2 + 6x = (x + 3)^2 - 9$.',
          'In general, halve the coefficient of $x$ to get the bracket, then subtract the square of that half. For example, $x^2 - 6x + 2 = (x - 3)^2 - 9 + 2 = (x - 3)^2 - 7$.',
          'Completed square form solves any quadratic: $(x - 3)^2 - 7 = 0$ gives $(x - 3)^2 = 7$, so $x - 3 = \\pm\\sqrt{7}$ and $x = 3 \\pm \\sqrt{7}$. Leaving $\\sqrt{7}$ unrounded is called **surd form**.',
          'It also gives the turning point. A square is never negative, so $y = (x - 3)^2 - 7$ is smallest when $x = 3$: the turning point is $(3, -7)$. If $x^2$ has a coefficient, take it out of the $x$ terms first: $2x^2 + 12x + 5 = 2(x^2 + 6x) + 5 = 2(x + 3)^2 - 18 + 5 = 2(x + 3)^2 - 13$.'
        ],
        formula: 'x^2 + bx + c = \\left(x + \\tfrac{b}{2}\\right)^2 - \\left(\\tfrac{b}{2}\\right)^2 + c',
        tip: 'When you square-root both sides, write $\\pm$ straight away. Forgetting it loses one of the two roots.'
      },
      {
        title: 'The quadratic formula',
        body: [
          'Completing the square on $ax^2 + bx + c = 0$ in general gives a formula that solves every quadratic. It is on the list of formulas in the exam, so the skill is using it accurately.',
          'Read off $a$, $b$ and $c$ with their signs, then substitute with brackets round negative numbers. For $2x^2 - 3x - 7 = 0$: $a = 2$, $b = -3$ and $c = -7$, so $x = \\dfrac{3 \\pm \\sqrt{9 + 56}}{4} = \\dfrac{3 \\pm \\sqrt{65}}{4}$, which gives $x = 2.77$ or $x = -1.27$ to 2 decimal places.',
          'Use the formula when the quadratic does not factorise. A question that asks for answers to 2 decimal places or 3 significant figures is a strong hint that the roots are not whole numbers.',
          'The number under the square root, $b^2 - 4ac$, tells you how many roots there are: positive gives two, zero gives one repeated root, and negative gives none, because no real number squares to a negative.'
        ],
        formula: 'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
        tip: 'The whole top is divided by $2a$, not just the square root. On a calculator, put brackets round the top and round the bottom.'
      }
    ],
    keyFacts: [
      {label: 'Factorising a quadratic', tex: 'x^2 + (p + q)x + pq = (x + p)(x + q)'},
      {label: 'Difference of two squares', tex: 'a^2 - b^2 = (a + b)(a - b)'},
      {label: 'Solving: one factor must be zero', tex: 'pq = 0 \\Rightarrow p = 0 \\text{ or } q = 0'},
      {label: 'Completing the square', tex: 'x^2 + bx + c = \\left(x + \\tfrac{b}{2}\\right)^2 - \\left(\\tfrac{b}{2}\\right)^2 + c'},
      {label: 'Quadratic formula', tex: 'ax^2 + bx + c = 0 \\Rightarrow x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'},
      {label: 'Turning point from completed square form', tex: 'y = (x + p)^2 + q \\text{ has turning point } (-p,\\, q)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Solve by factorising',
      level: 1,
      question: 'Solve $x^2 - 3x - 10 = 0$.',
      steps: [
        {text: 'One side is already $0$, so factorise the other. Look for two numbers that multiply to $-10$ (the number term) and add to $-3$ (the coefficient of $x$).', tex: '-5 \\times 2 = -10, \\qquad -5 + 2 = -3'},
        {text: 'Those numbers go in the brackets. Expanding gives back $x^2 + 2x - 5x - 10 = x^2 - 3x - 10$, so the factorising is right.', tex: '(x - 5)(x + 2) = 0'},
        {text: 'Two numbers multiply to make $0$ only if one of them is $0$, so one of the brackets must be zero.', tex: 'x - 5 = 0 \\quad\\text{or}\\quad x + 2 = 0'},
        {text: 'Solve each one. Check $x = -2$ in the original: $(-2)^2 - 3(-2) - 10 = 4 + 6 - 10 = 0$.', tex: 'x = 5 \\quad\\text{or}\\quad x = -2'}
      ],
      answer: '$x = 5$ or $x = -2$'
    },
    {
      title: 'Completing the square',
      level: 2,
      question: 'Write $x^2 - 6x + 2$ in the form $(x - p)^2 - q$. Hence solve $x^2 - 6x + 2 = 0$, giving your answers in surd form.',
      steps: [
        {text: 'Halve the coefficient of $x$: half of $-6$ is $-3$. Squaring $(x - 3)$ gives the $x^2 - 6x$ we want, plus an extra $9$.', tex: '(x - 3)^2 = x^2 - 6x + 9'},
        {text: 'So take the extra $9$ away again, then add the $2$.', tex: 'x^2 - 6x + 2 = (x - 3)^2 - 9 + 2 = (x - 3)^2 - 7'},
        {text: 'Now solve. Set the expression equal to zero and move the $7$ across, so the square is on its own.', tex: '(x - 3)^2 = 7'},
        {text: 'Square-root both sides. A number and its negative have the same square, so write $\\pm$.', tex: 'x - 3 = \\pm\\sqrt{7}'},
        {text: 'Add $3$. Surd form means leaving $\\sqrt{7}$ as it is rather than rounding it.', tex: 'x = 3 \\pm \\sqrt{7}'}
      ],
      answer: '$x^2 - 6x + 2 = (x - 3)^2 - 7$, so $p = 3$ and $q = 7$; $x = 3 + \\sqrt{7}$ or $x = 3 - \\sqrt{7}$'
    },
    {
      title: 'Exam-style: area of a rectangle',
      level: 3,
      question: 'A rectangle has length $(2x + 3)$ cm and width $(x - 1)$ cm. Its area is $30$ cm². (a) Show that $2x^2 + x - 33 = 0$. (b) Solve this equation, giving your answers correct to 2 decimal places. (c) Find the length of the rectangle.',
      steps: [
        {text: '(a) Area is length times width, so multiply the brackets: four products, then collect the $x$ terms.', tex: '(2x + 3)(x - 1) = 2x^2 - 2x + 3x - 3 = 2x^2 + x - 3'},
        {text: 'Set this equal to $30$, then subtract $30$ from both sides so that one side is zero, as required.', tex: '2x^2 + x - 3 = 30 \\quad\\Rightarrow\\quad 2x^2 + x - 33 = 0'},
        {text: '(b) No two whole numbers multiply to $2 \\times (-33) = -66$ and add to $1$, so use the formula with $a = 2$, $b = 1$ and $c = -33$.', tex: 'x = \\dfrac{-1 \\pm \\sqrt{1^2 - 4(2)(-33)}}{2(2)} = \\dfrac{-1 \\pm \\sqrt{265}}{4}'},
        {text: 'Work out the $+$ and the $-$ separately, and round only at the end.', tex: 'x = 3.819\\ldots = 3.82 \\quad\\text{or}\\quad x = -4.319\\ldots = -4.32'},
        {text: '(c) The width $x - 1$ must be positive, so reject the negative root. Use the unrounded value of $x$ for the length.', tex: '2x + 3 = 2(3.8197\\ldots) + 3 = 10.639\\ldots'}
      ],
      answer: '(b) $x = 3.82$ or $x = -4.32$ (2 d.p.); (c) the length is $10.64$ cm (2 d.p.)'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Using the zero rule when the equation does not equal zero: $x(x - 5) = 6$, so $x = 6$ or $x - 5 = 6$.',
      right: 'Make one side zero first: $x^2 - 5x - 6 = 0$, so $(x - 6)(x + 1) = 0$ and $x = 6$ or $x = -1$.',
      why: 'Only zero forces one of the factors to be zero. Two numbers can multiply to $6$ in endless ways ($2 \\times 3$, $12 \\times \\frac{1}{2}$, …). Test the "answer" $x = 11$: $11 \\times 6 = 66$, not $6$.'
    },
    {
      wrong: 'Dividing both sides by $x$: $x^2 = 3x$, so $x = 3$.',
      right: 'Rearrange and factorise: $x^2 - 3x = 0$, so $x(x - 3) = 0$ and $x = 0$ or $x = 3$.',
      why: 'Dividing by $x$ is only allowed when $x \\ne 0$, so it throws away the root $x = 0$. Check: $0^2 = 3 \\times 0$ is true.'
    },
    {
      wrong: 'Sign slips in the formula: for $x^2 - 7x + 3 = 0$, writing $x = \\dfrac{-7 \\pm \\sqrt{-49 - 12}}{2}$.',
      right: '$b = -7$, so $-b = 7$ and $b^2 = (-7)^2 = 49$: $x = \\dfrac{7 \\pm \\sqrt{49 - 12}}{2} = \\dfrac{7 \\pm \\sqrt{37}}{2}$.',
      why: 'Substitute with brackets: $-(-7) = +7$, and $(-7)^2 = +49$ because a negative times a negative is positive. Typing $-7^2$ into a calculator gives $-49$, which is why the brackets matter.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Factorise $x^2 + 7x + 12$.',
      answer: {type: 'expr', value: '(x+3)(x+4)', vars: ['x'], form: 'factorised'},
      hint: 'Find two numbers that multiply to $12$ and add to $7$.',
      solution: ['Pairs that multiply to $12$: $1$ and $12$, $2$ and $6$, $3$ and $4$.', 'Only $3 + 4 = 7$, so $x^2 + 7x + 12 = (x + 3)(x + 4)$.',
        'Check: $(x + 3)(x + 4) = x^2 + 4x + 3x + 12 = x^2 + 7x + 12$ $\\checkmark$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Factorise $x^2 - 2x - 15$.',
      answer: {type: 'expr', value: '(x-5)(x+3)', vars: ['x'], form: 'factorised'},
      hint: 'You need two numbers that multiply to $-15$ and add to $-2$. One of them must be negative.',
      solution: ['$-5 \\times 3 = -15$ and $-5 + 3 = -2$.', 'So $x^2 - 2x - 15 = (x - 5)(x + 3)$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Factorise $x^2 - 49$.',
      answer: {type: 'expr', value: '(x+7)(x-7)', vars: ['x'], form: 'factorised'},
      hint: 'There is no $x$ term and $49$ is a square number: this is a difference of two squares.',
      solution: ['$x^2 - 49 = x^2 - 7^2$, a difference of two squares.', 'So $x^2 - 49 = (x + 7)(x - 7)$.', 'Check: when you expand, the middle terms $-7x$ and $+7x$ cancel.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Solve $(x - 4)(x + 9) = 0$.',
      answer: {type: 'set', values: [4, -9]},
      hint: 'If two brackets multiply to give $0$, one of them must be $0$. Set each bracket equal to zero.',
      solution: ['$x - 4 = 0$ or $x + 9 = 0$', '$x = 4$ or $x = -9$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Solve $x^2 + 5x + 6 = 0$.',
      answer: {type: 'set', values: [-2, -3]},
      hint: 'Factorise first: two numbers that multiply to $6$ and add to $5$. Then set each bracket equal to zero.',
      solution: ['$2 \\times 3 = 6$ and $2 + 3 = 5$, so $x^2 + 5x + 6 = (x + 2)(x + 3)$.', '$(x + 2)(x + 3) = 0$, so $x + 2 = 0$ or $x + 3 = 0$.', '$x = -2$ or $x = -3$']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Solve $x^2 - 4x = 0$.',
      answer: {type: 'mcq', choices: ['$x = 0$ or $x = 4$', '$x = 4$', '$x = 2$ or $x = -2$', '$x = 0$ or $x = -4$'], correct: 0,
        why: {1: 'Dividing both sides by $x$ loses a root: $x = 0$ works too, since $0^2 - 4(0) = 0$. Factorise instead: $x(x - 4) = 0$.',
          2: 'That would solve $x^2 = 4$. This equation is $x^2 = 4x$, so factorise: $x(x - 4) = 0$.',
          3: '$x - 4 = 0$ gives $x = +4$. Check: $(-4)^2 - 4(-4) = 16 + 16 = 32$, not $0$.'}},
      hint: 'Both terms contain $x$, so take $x$ out as a common factor. Do not divide by $x$.',
      solution: ['$x^2 - 4x = x(x - 4) = 0$', '$x = 0$ or $x - 4 = 0$', '$x = 0$ or $x = 4$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Factorise $2x^2 + 7x + 3$.',
      answer: {type: 'expr', value: '(2x+1)(x+3)', vars: ['x'], form: 'factorised'},
      hint: 'Multiply the first and last numbers: $2 \\times 3 = 6$. Which two numbers multiply to $6$ and add to $7$? Use them to split the $7x$.',
      solution: ['$2 \\times 3 = 6$, and $6 \\times 1 = 6$, $6 + 1 = 7$.', 'Split the middle term: $2x^2 + 6x + x + 3 = 2x(x + 3) + 1(x + 3)$', '$= (2x + 1)(x + 3)$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Factorise $4x^2 - 25$.',
      answer: {type: 'expr', value: '(2x+5)(2x-5)', vars: ['x'], form: 'factorised'},
      hint: 'Both $4x^2$ and $25$ are perfect squares. What is $4x^2$ the square of?',
      solution: ['$4x^2 = (2x)^2$ and $25 = 5^2$.', '$4x^2 - 25 = (2x)^2 - 5^2 = (2x + 5)(2x - 5)$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Solve $x^2 - 5x = 14$.',
      answer: {type: 'set', values: [7, -2]},
      hint: 'The zero rule only works when one side is $0$. Subtract $14$ from both sides first.',
      solution: ['$x^2 - 5x - 14 = 0$', '$-7 \\times 2 = -14$ and $-7 + 2 = -5$, so $(x - 7)(x + 2) = 0$.', '$x = 7$ or $x = -2$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Solve $3x^2 - 10x - 8 = 0$.',
      answer: {type: 'set', values: ['-2/3', 4]},
      hint: '$3 \\times (-8) = -24$. Find two numbers that multiply to $-24$ and add to $-10$, then split the middle term.',
      solution: ['$-12 \\times 2 = -24$ and $-12 + 2 = -10$.', '$3x^2 - 12x + 2x - 8 = 3x(x - 4) + 2(x - 4) = (3x + 2)(x - 4)$', '$3x + 2 = 0$ or $x - 4 = 0$', '$x = -\\frac{2}{3}$ or $x = 4$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Which of these is $x^2 + 8x - 3$ written in the form $(x + p)^2 + q$?',
      answer: {type: 'mcq', choices: ['$(x + 4)^2 - 19$', '$(x + 4)^2 - 3$', '$(x + 8)^2 - 67$', '$(x + 4)^2 + 13$'], correct: 0,
        why: {1: '$(x + 4)^2 = x^2 + 8x + 16$ brings an extra $16$ with it, so you must subtract it: $-16 - 3 = -19$.',
          2: 'Halve the coefficient of $x$: $(x + 8)^2$ would give $16x$, not $8x$.',
          3: 'The $16$ in $(x + 4)^2$ is extra, so subtract it rather than add it: $-3 - 16 = -19$.'}},
      hint: 'Halve the coefficient of $x$ to find the number in the bracket. Then subtract the extra number that squaring the bracket brings with it.',
      solution: ['Half of $8$ is $4$, and $(x + 4)^2 = x^2 + 8x + 16$.', 'So $x^2 + 8x - 3 = (x + 4)^2 - 16 - 3 = (x + 4)^2 - 19$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Given that $x^2 + 10x + 7 = (x + a)^2 + b$, find the value of $b$.',
      answer: {type: 'number', value: -18},
      hint: 'Find $a$ by halving the $10$. Then compare $(x + a)^2$ with $x^2 + 10x + 7$: what has to be taken away?',
      solution: ['Half of $10$ is $5$, so $a = 5$ and $(x + 5)^2 = x^2 + 10x + 25$.', '$x^2 + 10x + 7 = (x + 5)^2 - 25 + 7 = (x + 5)^2 - 18$', 'So $b = -18$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'By completing the square, find the coordinates of the turning point of $y = x^2 - 8x + 9$.',
      answer: {type: 'point', value: [4, -7]},
      hint: 'Write $x^2 - 8x + 9$ in completed square form. A square is never negative, so $y$ is smallest when the bracket is $0$.',
      solution: ['$x^2 - 8x + 9 = (x - 4)^2 - 16 + 9 = (x - 4)^2 - 7$', '$(x - 4)^2 \\ge 0$, so $y$ is smallest when $x = 4$, and then $y = -7$.', 'The turning point is $(4, -7)$.']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'Solve $2x^2 - 3x - 7 = 0$. Show all your working and give your answers correct to 2 decimal places.',
      answer: {type: 'set', values: [(3 + Math.sqrt(65)) / 4, (3 - Math.sqrt(65)) / 4], dp: 2},
      hint: 'It does not factorise, so use the quadratic formula with $a = 2$, $b = -3$ and $c = -7$. Careful: $-b$ is $+3$.',
      solution: ['$a = 2$, $b = -3$, $c = -7$', '$x = \\dfrac{3 \\pm \\sqrt{(-3)^2 - 4 \\times 2 \\times (-7)}}{2 \\times 2} = \\dfrac{3 \\pm \\sqrt{65}}{4}$',
        '$x = 2.765\\ldots$ or $x = -1.265\\ldots$', '$x = 2.77$ or $x = -1.27$ (2 d.p.)']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Solve $x^2 - 6x + 4 = 0$ by completing the square. Give your answers in surd form.',
      answer: {type: 'mcq', choices: ['$x = 3 \\pm \\sqrt{5}$', '$x = -3 \\pm \\sqrt{5}$', '$x = 3 + \\sqrt{5}$ only', '$x = 8$ or $x = -2$'], correct: 0,
        why: {1: '$(x - 3)^2 = 5$ gives $x - 3 = \\pm\\sqrt{5}$. Add $3$ to both sides: the bracket $(x - 3)$ is zero when $x = +3$.',
          2: 'A square root has two values: $(\\sqrt{5})^2$ and $(-\\sqrt{5})^2$ are both $5$. Write $\\pm$.',
          3: 'You need the square root of $5$, not $5$ itself: $x - 3 = \\pm\\sqrt{5}$.'}},
      hint: 'Halve the $-6$ to get the bracket and subtract the extra square number. Then get the squared bracket on its own before you square-root.',
      solution: ['$x^2 - 6x + 4 = (x - 3)^2 - 9 + 4 = (x - 3)^2 - 5$', '$(x - 3)^2 = 5$', '$x - 3 = \\pm\\sqrt{5}$', '$x = 3 \\pm \\sqrt{5}$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'A rectangle is $3$ cm longer than it is wide, and its area is $40$ cm². Taking the width as $w$ cm, show that $w^2 + 3w - 40 = 0$. Solve this equation and find the perimeter of the rectangle.',
      figure: rectFigure(6, 2.6, '$(w + 3)$ cm', '$w$ cm'),
      answer: {type: 'number', value: 26, unit: 'cm'},
      hint: 'The length is $w + 3$, so the area gives $w(w + 3) = 40$. A width cannot be negative.',
      solution: ['$w(w + 3) = 40$, so $w^2 + 3w - 40 = 0$.', '$8 \\times (-5) = -40$ and $8 + (-5) = 3$, so $(w + 8)(w - 5) = 0$: $w = -8$ or $w = 5$.',
        'A width cannot be negative, so $w = 5$ and the rectangle is $5$ cm by $8$ cm.', 'Perimeter $= 2(5 + 8) = 26$ cm']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'A right-angled triangle has shorter sides of $x$ cm and $(x + 7)$ cm. Its hypotenuse is $(x + 8)$ cm. Use Pythagoras’ theorem to form an equation in $x$, and solve it to find the length of the hypotenuse.',
      figure: triFigure(12, 5, '$(x + 7)$ cm', '$x$ cm', '$(x + 8)$ cm'),
      answer: {type: 'number', value: 13, unit: 'cm'},
      hint: 'Pythagoras gives $x^2 + (x + 7)^2 = (x + 8)^2$. Expand both squared brackets, then collect everything on one side.',
      solution: ['$x^2 + (x + 7)^2 = (x + 8)^2$', '$x^2 + x^2 + 14x + 49 = x^2 + 16x + 64$', '$x^2 - 2x - 15 = 0$, so $(x - 5)(x + 3) = 0$',
        'A length cannot be $-3$, so $x = 5$ and the hypotenuse is $5 + 8 = 13$ cm. Check: $5^2 + 12^2 = 169 = 13^2$ $\\checkmark$']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'The product of two consecutive odd numbers is $143$. Both numbers are positive. Form a quadratic equation and solve it to find the two numbers.',
      answer: {type: 'set', values: [11, 13], var: null},
      hint: 'Call the smaller number $n$. The next odd number is $n + 2$, not $n + 1$.',
      solution: ['$n(n + 2) = 143$, so $n^2 + 2n - 143 = 0$.', '$13 \\times (-11) = -143$ and $13 + (-11) = 2$, so $(n + 13)(n - 11) = 0$.',
        '$n = 11$ or $n = -13$. The numbers are positive, so $n = 11$.', 'The numbers are $11$ and $13$. Check: $11 \\times 13 = 143$ $\\checkmark$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Factorise x² + bx + c (two numbers: product c, sum b), a perfect square, or a difference of two squares
      id: 'g-factorise', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 'x', 'y', 'a', 'n']);
        const kind = r.pick(['pq', 'pq', 'pq', 'pq', 'pq', 'dots', 'dots', 'square']);
        if (kind === 'dots') {
          const k = r.int(2, 12);
          return {
            level: 1, calc: false,
            prompt: `Factorise $${v}^2 - ${k * k}$.`,
            answer: {type: 'expr', value: `${brPlain(1, k, v)}${brPlain(1, -k, v)}`, vars: [v], form: 'factorised'},
            hint: `There is no $${v}$ term, and $${k * k}$ is a square number: this is a difference of two squares.`,
            solution: [`$${v}^2 - ${k * k} = ${v}^2 - ${k}^2$, a difference of two squares.`, `So $${v}^2 - ${k * k} = ${br(1, k, v)}${br(1, -k, v)}$.`,
              `Check: when you expand, the middle terms $${tex.term(-k, v)}$ and $${tex.term(k, v)}$ cancel.`]
          };
        }
        if (kind === 'square') {
          const p = r.nonzero(-9, 9);
          const expr = tex.poly([1, 2 * p, p * p], v);
          return {
            level: 1, calc: false,
            prompt: `Factorise $${expr}$.`,
            answer: {type: 'expr', value: `${brPlain(1, p, v)}^2`, vars: [v], form: 'factorised'},
            hint: `Find two numbers that multiply to $${p * p}$ and add to $${tex.num(2 * p)}$.`,
            solution: [`$${par(p)} \\times ${par(p)} = ${p * p}$ and $${tex.num(p)} + ${par(p)} = ${tex.num(2 * p)}$: the same number twice.`,
              `So $${expr} = ${br(1, p, v)}${br(1, p, v)} = ${br(1, p, v)}^2$, a perfect square.`]
          };
        }
        const p = r.nonzero(-9, 9);
        let q = r.nonzero(-9, 9);
        while (q === p || q === -p) q = q >= 9 ? -8 : q === -1 ? 2 : q + 1;
        const b = p + q, c = p * q, expr = tex.poly([1, b, c], v);
        return {
          level: 1, calc: false,
          prompt: `Factorise $${expr}$.`,
          answer: {type: 'expr', value: `${brPlain(1, p, v)}${brPlain(1, q, v)}`, vars: [v], form: 'factorised'},
          hint: `Find two numbers that multiply to $${tex.num(c)}$ and add to $${tex.num(b)}$.${c < 0 ? ' The product is negative, so one number is negative.' : ''}`,
          solution: [`$${tex.num(p)} \\times ${par(q)} = ${tex.num(c)}$ and $${tex.num(p)} + ${par(q)} = ${tex.num(b)}$.`,
            `So $${expr} = ${br(1, p, v)}${br(1, q, v)}$.`]
        };
      }
    },
    {
      // Solve a monic quadratic that is = 0: already factorised, a trinomial, or a common factor of x
      id: 'g-solve-factor', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 'x', 'y', 'n']);
        const kind = r.pick(['tri', 'tri', 'tri', 'given', 'given', 'common']);
        if (kind === 'common') {
          const k = r.nonzero(-9, 9);
          const expr = tex.poly([1, k, 0], v);
          return {
            level: 1, calc: false,
            prompt: `Solve $${expr} = 0$.`,
            answer: {type: 'set', values: [0, -k], var: v},
            hint: `Both terms contain $${v}$, so take $${v}$ out as a common factor. Do not divide by $${v}$: that loses a root.`,
            solution: [`$${expr} = ${v}${br(1, k, v)} = 0$`, `$${v} = 0$ or $${tex.poly([1, k], v)} = 0$`, `$${v} = 0$ or $${v} = ${tex.num(-k)}$`]
          };
        }
        const p = r.nonzero(-9, 9);
        let q = r.nonzero(-9, 9);
        while (q === p || q === -p) q = q >= 9 ? -8 : q === -1 ? 2 : q + 1;
        const b = p + q, c = p * q, factored = `${br(1, p, v)}${br(1, q, v)}`;
        const last = [`$${tex.poly([1, p], v)} = 0$ or $${tex.poly([1, q], v)} = 0$`, `$${v} = ${tex.num(-p)}$ or $${v} = ${tex.num(-q)}$`];
        if (kind === 'given') {
          return {
            level: 1, calc: false,
            prompt: `Solve $${factored} = 0$.`,
            answer: {type: 'set', values: [-p, -q], var: v},
            hint: 'If two brackets multiply to give $0$, one of them must be $0$. Set each bracket equal to zero, and watch the signs.',
            solution: last
          };
        }
        const expr = tex.poly([1, b, c], v);
        return {
          level: 1, calc: false,
          prompt: `Solve $${expr} = 0$.`,
          answer: {type: 'set', values: [-p, -q], var: v},
          hint: `Factorise first: two numbers that multiply to $${tex.num(c)}$ and add to $${tex.num(b)}$. Then set each bracket equal to zero.`,
          solution: [`$${tex.num(p)} \\times ${par(q)} = ${tex.num(c)}$ and $${tex.num(p)} + ${par(q)} = ${tex.num(b)}$, so $${expr} = ${factored}$.`,
            `$${factored} = 0$, so ${last[0]}.`, last[1]]
        };
      }
    },
    {
      // Rearrange to = 0 first, then factorise: x² + bx = k, x² = bx + c, x(x + b) = k, x² + c = bx
      id: 'g-rearrange', level: 2,
      make(r) {
        const v = r.pick(['x', 'x', 'y', 'n']);
        const p = r.nonzero(-9, 9);
        let q = r.nonzero(-9, 9);
        while (q === p || q === -p) q = q >= 9 ? -8 : q === -1 ? 2 : q + 1;
        const B = p + q, C = p * q, zero = tex.poly([1, B, C], v);
        const form = r.pick(['A', 'B', 'C', 'D']);
        let eq, first;
        if (form === 'A') { eq = `${tex.poly([1, B, 0], v)} = ${tex.num(-C)}`; first = C < 0 ? `Subtract $${-C}$ from both sides: $${zero} = 0$` : `Add $${C}$ to both sides: $${zero} = 0$`; }
        else if (form === 'B') { eq = `${v}^2 = ${tex.poly([-B, -C], v)}`; first = `Bring every term to the left-hand side: $${zero} = 0$`; }
        else if (form === 'C') { eq = `${v}${br(1, B, v)} = ${tex.num(-C)}`; first = `Expand: $${tex.poly([1, B, 0], v)} = ${tex.num(-C)}$, so $${zero} = 0$`; }
        else { eq = `${v}^2 ${join(C)} = ${tex.term(-B, v)}`; first = `Bring the $${v}$ term to the left-hand side: $${zero} = 0$`; }
        return {
          level: 2, calc: false,
          prompt: `Solve $${eq}$.`,
          answer: {type: 'set', values: [-p, -q], var: v},
          hint: 'The zero rule only works when one side is $0$. Rearrange first, then factorise.',
          solution: [first, `$${tex.num(p)} \\times ${par(q)} = ${tex.num(C)}$ and $${tex.num(p)} + ${par(q)} = ${tex.num(B)}$, so $${br(1, p, v)}${br(1, q, v)} = 0$.`,
            `$${v} = ${tex.num(-p)}$ or $${v} = ${tex.num(-q)}$`]
        };
      }
    },
    {
      // ax² + bx + c with a > 1: factorise or solve by splitting the middle term
      id: 'g-nonmonic', level: 2,
      make(r) {
        const a = r.pick([2, 2, 3, 3, 5]);
        let p = r.nonzero(-7, 7);
        while (gcd(a, p) !== 1) p = p >= 7 ? -7 : p === -1 ? 1 : p + 1;
        let q = r.nonzero(-6, 6);
        if (a * q + p === 0) q = q === 6 ? -6 : q === -1 ? 1 : q + 1;
        const B = a * q + p, C = p * q, m1 = a * q, m2 = p;
        const expr = tex.poly([a, B, C]);
        const factored = `${br(a, p)}${br(1, q)}`;
        const steps = [
          (() => {
            const prod1 = `${a} \\times ${par(C)} = ${tex.num(a * C)}`, prod2 = `${tex.num(m1)} \\times ${par(m2)} = ${tex.num(a * C)}`;
            return prod1 === prod2
              ? `$${prod1}$, and $${tex.num(m1)} + ${par(m2)} = ${tex.num(B)}$.`
              : `$${prod1}$, and $${prod2}$, $${tex.num(m1)} + ${par(m2)} = ${tex.num(B)}$.`;
          })(),
          `Split the middle term: $${terms([[a, 2], [m1, 1], [m2, 1], [C, 0]])}$`,
          `Factorise in pairs: $${a}x${br(1, q)} ${m2 < 0 ? '-' : '+'} ${Math.abs(m2)}${br(1, q)} = ${factored}$`
        ];
        const hint = `Multiply the first and last numbers: $${a} \\times ${par(C)}$. Find two numbers that multiply to that and add to $${tex.num(B)}$, then split the middle term.`;
        if (r.chance(0.5)) {
          return {
            level: 2, calc: false,
            prompt: `Factorise $${expr}$.`,
            answer: {type: 'expr', value: `${brPlain(a, p)}${brPlain(1, q)}`, vars: ['x'], form: 'factorised'},
            hint, solution: steps
          };
        }
        return {
          level: 2, calc: false,
          prompt: `Solve $${expr} = 0$.`,
          answer: {type: 'set', values: [plain.frac(-p, a), -q]},
          hint,
          solution: [...steps, `$${tex.poly([a, p])} = 0$ or $${tex.poly([1, q])} = 0$`, `$x = ${tex.frac(-p, a)}$ or $x = ${tex.num(-q)}$`]
        };
      }
    },
    {
      // Completing the square: find b, the turning point, the minimum value, or solve to 2 d.p.
      id: 'g-complete-square', level: 2,
      make(r) {
        const kind = r.pick(['b', 'tp', 'tp', 'min', 'solve']);
        const h = r.nonzero(-6, 6), h2 = h * h;
        let c;
        if (kind === 'solve') {
          c = r.int(h2 - 20, h2 - 1);
          while (c === 0 || isSquare(h2 - c)) c = c <= h2 - 20 ? h2 - 2 : c - 1;
        } else {
          c = r.int(-12, 15);
          while (c === 0 || c === h2) c++;
        }
        const q = c - h2, poly = tex.poly([1, 2 * h, c]);
        const sq = br(1, h), done = `${sq}^2 ${join(q)}`;
        const work = [`Half of $${tex.num(2 * h)}$ is $${tex.num(h)}$, and $${sq}^2 = ${tex.poly([1, 2 * h, h2])}$.`,
          `So $${poly} = ${sq}^2 - ${h2} ${join(c)} = ${done}$.`];
        const hint = 'Halve the coefficient of $x$ to get the number in the bracket. Then subtract its square, because squaring the bracket adds it on.';
        if (kind === 'b') {
          return {
            level: 2, calc: false,
            prompt: `Given that $${poly} = (x + a)^2 + b$, find the value of $b$.`,
            answer: {type: 'number', value: q},
            hint, solution: [...work, `So $a = ${tex.num(h)}$ and $b = ${tex.num(q)}$.`]
          };
        }
        if (kind === 'tp') {
          return {
            level: 2, calc: false,
            prompt: `By completing the square, find the coordinates of the turning point of the curve $y = ${poly}$.`,
            answer: {type: 'point', value: [-h, q]},
            hint, solution: [...work, `$${sq}^2 \\ge 0$, so $y$ is smallest when $x = ${tex.num(-h)}$, and then $y = ${tex.num(q)}$.`, `The turning point is $(${tex.num(-h)}, ${tex.num(q)})$.`]
          };
        }
        if (kind === 'min') {
          return {
            level: 2, calc: false,
            prompt: `By writing $${poly}$ in the form $(x + a)^2 + b$, find the minimum value of $${poly}$.`,
            answer: {type: 'number', value: q},
            hint, solution: [...work, `$${sq}^2$ is never negative, so the expression is smallest when the bracket is $0$: the minimum value is $${tex.num(q)}$.`]
          };
        }
        const x1 = -h + Math.sqrt(-q), x2 = -h - Math.sqrt(-q), spec = {dp: 2};
        return {
          level: 2, calc: true,
          prompt: `By completing the square, solve $${poly} = 0$. Give your answers correct to 2 decimal places.`,
          answer: {type: 'set', values: [x1, x2], dp: 2},
          hint, solution: [...work, `$${sq}^2 = ${-q}$, so $${tex.poly([1, h])} = \\pm\\sqrt{${-q}}$`,
            `$x = ${tex.num(-h)} \\pm \\sqrt{${-q}}$, so $x = ${calc(x1)}$ or $x = ${calc(x2)}$`, `$x = ${shown(x1, spec)}$ or $x = ${shown(x2, spec)}$ (2 d.p.)`]
        };
      }
    },
    {
      // The quadratic formula with rounding (2 d.p. or 3 s.f.); sometimes the equation must be rearranged first
      id: 'g-formula', level: 3,
      make(r) {
        let a = 1, b = 3, c = -2, D = 17;
        for (let k = 0; k < 60; k++) {
          const A = r.pick([1, 1, 2, 2, 3, 4, 5]), Bv = r.nonzero(-9, 9), Cv = r.nonzero(-9, 9), Dv = Bv * Bv - 4 * A * Cv;
          if (Dv <= 0 || isSquare(Dv) || gcd(gcd(A, Bv), Cv) > 1) continue;   // two real, irrational roots; no common factor to divide out
          const lo = Math.min(Math.abs((-Bv + Math.sqrt(Dv)) / (2 * A)), Math.abs((-Bv - Math.sqrt(Dv)) / (2 * A)));
          if (lo < 0.1) continue;
          a = A; b = Bv; c = Cv; D = Dv;
          break;
        }
        const x1 = (-b + Math.sqrt(D)) / (2 * a), x2 = (-b - Math.sqrt(D)) / (2 * a);
        const spec = r.chance(0.7) ? {dp: 2} : {sf: 3};
        const moved = r.chance(0.35);
        const zero = `${tex.poly([a, b, c])} = 0`;
        const eq = moved ? `${tex.poly([a, b, 0])} = ${tex.num(-c)}` : zero;
        return {
          level: 3, calc: true,
          prompt: `Solve the equation $${eq}$. Show all your working and give your answers correct to ${howRound(spec)}.`,
          answer: {type: 'set', values: [x1, x2], ...spec},
          hint: moved ? 'First rearrange so that one side is $0$. It does not factorise, so use the quadratic formula, with brackets round negative numbers.'
            : 'It does not factorise, so use the quadratic formula. Read off $a$, $b$ and $c$ with their signs.',
          solution: [
            ...(moved ? [`Make one side zero: $${zero}$`] : []),
            `$a = ${a}$, $b = ${tex.num(b)}$, $c = ${tex.num(c)}$`,
            `$x = \\dfrac{${tex.num(-b)} \\pm \\sqrt{${par(b)}^2 - 4 \\times ${a} \\times ${par(c)}}}{2 \\times ${a}} = \\dfrac{${tex.num(-b)} \\pm \\sqrt{${D}}}{${2 * a}}$`,
            `$x = ${calc(x1)}$ or $x = ${calc(x2)}$`,
            `$x = ${shown(x1, spec)}$ or $x = ${shown(x2, spec)}$ (${shortRound(spec)})`
          ]
        };
      }
    },
    {
      // Form and solve a quadratic from a context: rectangle area, consecutive numbers, Pythagoras
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['rect', 'rect', 'numbers', 'triangle', 'triangle']);
        if (kind === 'rect') {
          const ctx = r.pick(RECTS), u = ctx.u;
          const w = r.int(3, 12), k = r.int(2, 9), A = w * (w + k);
          const ask = r.pick(['perimeter', 'perimeter', 'length', 'width']);
          const value = ask === 'perimeter' ? 2 * (2 * w + k) : ask === 'length' ? w + k : w;
          const final = ask === 'perimeter' ? `Perimeter $= 2(${w} + ${w + k}) = ${value}$ ${u}` : ask === 'length' ? `Length $= ${w} + ${k} = ${value}$ ${u}` : `Width $= ${value}$ ${u}`;
          return {
            level: 3, calc: false,
            prompt: `${ctx.say(k, A)} Taking the width as $x$ ${u}, form an equation in $x$ and solve it to find the ${ask} of the ${ctx.noun}.`,
            figure: rectFigure(6, 2.6, `$(x + ${k})$ ${u}`, `$x$ ${u}`),
            answer: {type: 'number', value, unit: u},
            hint: 'Write the length in terms of $x$, then use length $\\times$ width $=$ area. Make one side zero before you factorise.',
            solution: [`The length is $(x + ${k})$ ${u}, so $x(x + ${k}) = ${A}$.`, `$x^2 + ${k}x - ${A} = 0$, so $(x - ${w})(x + ${w + k}) = 0$: $x = ${w}$ or $x = -${w + k}$.`,
              `A width cannot be negative, so $x = ${w}$: the ${ctx.noun} is $${w}$ ${u} by $${w + k}$ ${u}.`, final]
          };
        }
        if (kind === 'numbers') {
          const type = r.pick(['whole', 'even', 'odd']);
          const d = type === 'whole' ? 1 : 2;
          let m = r.int(5, 19);
          if (type === 'even' && m % 2) m++;
          if (type === 'odd' && m % 2 === 0) m++;
          const P = m * (m + d);
          const words = type === 'whole' ? 'two consecutive whole numbers' : `two consecutive ${type} numbers`;
          return {
            level: 3, calc: false,
            prompt: `The product of ${words} is $${P}$. Both numbers are positive. Form a quadratic equation and solve it to find the two numbers.`,
            answer: {type: 'set', values: [m, m + d], var: null},
            hint: d === 1 ? 'Call the smaller number $n$, so the next whole number is $n + 1$. Multiply them and make one side zero.'
              : `Call the smaller number $n$. The next ${type} number is $n + 2$, not $n + 1$.`,
            solution: [`$n(n + ${d}) = ${P}$, so $${tex.poly([1, d, -P], 'n')} = 0$.`,
              `$${m + d} \\times (-${m}) = -${P}$ and $${m + d} + (-${m}) = ${d}$, so $(n - ${m})(n + ${m + d}) = 0$.`,
              `$n = ${m}$ or $n = -${m + d}$. The numbers are positive, so $n = ${m}$.`,
              `The numbers are $${m}$ and $${m + d}$. Check: $${m} \\times ${m + d} = ${P}$ $\\checkmark$`]
          };
        }
        const [a, b, c] = r.pick(TRIPLES);
        const d1 = b - a, d2 = c - a, o = 2 * (d2 - d1) - a;   // o: the other (negative) root
        const ask = r.pick(['hypotenuse', 'perimeter', 'area']);
        const value = ask === 'hypotenuse' ? c : ask === 'perimeter' ? a + b + c : (a * b) / 2;
        const unit = ask === 'area' ? 'cm²' : 'cm';
        const what = ask === 'hypotenuse' ? 'the length of the hypotenuse' : `the ${ask} of the triangle`;
        const final = ask === 'hypotenuse' ? `The hypotenuse is $${a} + ${d2} = ${c}$ cm.`
          : ask === 'perimeter' ? `The sides are $${a}$, $${b}$ and $${c}$ cm, so the perimeter is $${a + b + c}$ cm.`
            : `The shorter sides are $${a}$ cm and $${b}$ cm, so the area is $\\frac{1}{2} \\times ${a} \\times ${b} = ${tex.num(value)}$ cm².`;
        return {
          level: 3, calc: false,
          prompt: `A right-angled triangle has shorter sides of $x$ cm and $(x + ${d1})$ cm. Its hypotenuse is $(x + ${d2})$ cm. Use Pythagoras’ theorem to form an equation in $x$, and solve it to find ${what}.`,
          figure: triFigure(b, a, `$(x + ${d1})$ cm`, '$x$ cm', `$(x + ${d2})$ cm`),
          answer: {type: 'number', value, unit},
          hint: 'The two shorter sides squared add up to the hypotenuse squared. Expand each squared bracket, then collect everything on one side.',
          solution: [`$x^2 + (x + ${d1})^2 = (x + ${d2})^2$`, `$x^2 + ${tex.poly([1, 2 * d1, d1 * d1])} = ${tex.poly([1, 2 * d2, d2 * d2])}$`,
            `$${tex.poly([1, -2 * (d2 - d1), -(d2 * d2 - d1 * d1)])} = 0$, so $(x - ${a})(x + ${-o}) = 0$`,
            `$x = ${a}$, because a length cannot be $${o}$.`, final]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Area-model colour code (as in expand-factor): x² blue, x terms green, numbers pink.
  // Scale: x is drawn 4.5 units long; each 1 of a number is 0.6 units (2 → 1.2, 3 → 1.8).
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: GRAPH,
        beats: [
          {say: 'A quadratic has an x squared term, like x squared minus x minus six. Its graph is a U shaped curve: a parabola.',
            do: [{title: 'Quadratic equations'}, {math: 'y = x^2 - x - 6', id: 'eq'}, {draw: CURVE}]},
          {say: 'Solving x squared minus x minus six equals zero means finding where the curve crosses the x axis.',
            do: [{math: 'x^2 - x - 6 = 0', id: 'e0', note: 'where $y = 0$'},
              {draw: [{point: [-2, 0], id: 'r1', color: 'pink'}, {point: [3, 0], id: 'r2', color: 'pink'}]}]},
          {say: 'Factorised, that\'s x minus three, times x plus two, equals zero. When two numbers multiply to zero, one must be zero.',
            do: [{math: '(x - 3)(x + 2) = 0', id: 'f'}, {text: 'If $pq = 0$, then $p = 0$ or $q = 0$.', tone: 'accent'}]},
          {say: 'So x equals three or minus two: exactly where the curve crosses.',
            do: [{math: 'x = 3 \\quad\\text{or}\\quad x = -2', id: 'ans'}, {box: 'ans'}, {highlight: 'r1'}, {highlight: 'r2'}]}
        ]
      },
      {
        chapter: 'Factorising',
        layout: 'split',
        figure: {view: [-1.0, 6.9, -0.4, 6.6], equal: true},
        beats: [
          {say: 'How do we find the brackets? Build x squared plus five x plus six as a rectangle, starting with an x by x square.',
            do: [{title: 'Factorising'}, {math: 'x^2 + 5x + 6', id: 'q'},
              {draw: [{rect: [[0, 0], 6.3, 5.7], color: 'muted', dashed: true}, {rect: [[0, 1.2], 4.5, 4.5], color: 'blue', fill: true, label: '$x^2$'},
                {label: [2.25, 6.15], text: '$x$'}, {label: [-0.45, 3.45], text: '$x$'}]}]},
          {say: 'The six ones fill the corner, so its two sides multiply to six.',
            do: [{draw: [{rect: [[4.5, 0], 1.8, 1.2], id: 'six', color: 'pink', fill: true, label: '$6$'},
              {label: [5.4, 6.15], text: '$?$', color: 'pink'}, {label: [-0.45, 0.6], text: '$?$', color: 'pink'}]},
            {text: 'The two sides multiply to $6$.', id: 'rule'}]},
          {say: 'The green strips make five x, so the same two sides add to five.',
            do: [{draw: [{rect: [[4.5, 1.2], 1.8, 4.5], color: 'green', fill: true}, {rect: [[0, 0], 4.5, 1.2], color: 'green', fill: true}]},
              {replace: 'rule', text: 'Multiply to $6$, add to $5$.'}]},
          {say: 'One and six add to seven. Two and three add to five: that\'s the pair.',
            do: [{math: '2 \\times 3 = 6, \\quad 2 + 3 = 5', id: 'pair', note: 'not $1$ and $6$: they add to $7$'}]},
          {say: 'So the sides are x plus two and x plus three. That\'s the factorised form.',
            do: [{clear: 'figure'},
              {draw: [{rect: [[0, 1.2], 4.5, 4.5], color: 'blue', fill: true, label: '$x^2$'}, {rect: [[4.5, 1.2], 1.8, 4.5], color: 'green', fill: true, label: '$3x$'},
                {rect: [[0, 0], 4.5, 1.2], color: 'green', fill: true, label: '$2x$'}, {rect: [[4.5, 0], 1.8, 1.2], color: 'pink', fill: true, label: '$6$'},
                {label: [2.25, 6.15], text: '$x$'}, {label: [5.4, 6.15], text: '$3$'}, {label: [-0.45, 3.45], text: '$x$'}, {label: [-0.45, 0.6], text: '$2$'}]},
              {math: 'x^2 + 5x + 6 = (x + 2)(x + 3)', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Harder factorising',
        layout: 'board',
        beats: [
          {say: 'With a number in front of x squared, as in two x squared plus five x minus three, multiply two by minus three: minus six.',
            do: [{title: 'When $x^2$ has a coefficient'}, {math: '2x^2 + 5x - 3 = 0', id: 'h1', note: '$2 \\times (-3) = -6$'}]},
          {say: 'Six and minus one multiply to minus six and add to five. So split five x into six x minus x.',
            do: [{math: '2x^2 + 6x - x - 3 = 0', id: 'h2', note: '$6 \\times (-1) = -6$ and $6 + (-1) = 5$'}]},
          {say: 'Factorise each pair. Both give x plus three, so take that bracket out.',
            do: [{math: '2x(x + 3) - 1(x + 3) = 0', id: 'h3'}, {math: '(2x - 1)(x + 3) = 0', id: 'h4'}]},
          {say: 'So x equals one half, or x equals minus three.',
            do: [{math: 'x = \\tfrac{1}{2} \\quad\\text{or}\\quad x = -3', id: 'h5', note: 'from $2x - 1 = 0$ and $x + 3 = 0$'}, {box: 'h5'}]},
          {say: 'Your turn. Solve x squared minus two x minus fifteen equals zero.',
            do: [{clear: 'board'}, {math: 'x^2 - 2x - 15 = 0', id: 'tq'}, {try: 'Solve $x^2 - 2x - 15 = 0$.', seconds: 8}]},
          {say: 'Minus five and three multiply to minus fifteen and add to minus two. So x equals five or minus three.',
            do: [{answer: '$(x - 5)(x + 3) = 0$, so $x = 5$ or $x = -3$'}]}
        ]
      },
      {
        chapter: 'Completing the square',
        layout: 'split',
        figure: {view: [-1.0, 6.9, -0.4, 7.2], equal: true},
        beats: [
          {say: 'Some quadratics won\'t factorise, like x squared plus six x plus two. Then we complete the square.',
            do: [{title: 'Completing the square'}, {math: 'x^2 + 6x + 2 = 0', id: 'q', note: 'no whole numbers work'}]},
          {say: 'Picture x squared plus six x: an x by x square, with six x split into two strips of three x.',
            do: [{draw: [{rect: [[0, 1.8], 4.5, 4.5], color: 'blue', fill: true, label: '$x^2$'},
              {rect: [[4.5, 1.8], 1.8, 4.5], color: 'green', fill: true, label: '$3x$'}, {rect: [[0, 0], 4.5, 1.8], color: 'green', fill: true, label: '$3x$'},
              {label: [2.25, 6.75], text: '$x$'}, {label: [5.4, 6.75], text: '$3$'}, {label: [-0.45, 4.05], text: '$x$'}, {label: [-0.45, 0.9], text: '$3$'}]}]},
          {say: 'That\'s nearly a square of side x plus three. Only the corner is missing: three by three, or nine.',
            do: [{draw: {rect: [[4.5, 0], 1.8, 1.8], id: 'gap', color: 'pink', dashed: true, label: '$9$'}}, {highlight: 'gap'}]},
          {say: 'So x squared plus six x is x plus three, all squared, minus nine.',
            do: [{math: 'x^2 + 6x = (x + 3)^2 - 9', id: 's1', note: 'minus the missing corner'}]},
          {say: 'Add the two back on: x plus three, all squared, minus seven, equals zero.',
            do: [{math: '(x + 3)^2 - 7 = 0', id: 's2', note: '$-9 + 2 = -7$'}]},
          {say: 'So x plus three, squared, is seven. Square root both sides, remembering plus or minus.',
            do: [{math: '(x + 3)^2 = 7', id: 's3'}, {math: 'x + 3 = \\pm\\sqrt{7}', id: 's4'}]},
          {say: 'x equals minus three plus or minus root seven. An exact answer like this is in surd form.',
            do: [{math: 'x = -3 \\pm \\sqrt{7}', id: 's5', note: 'surd form'}, {box: 's5'}]}
        ]
      },
      {
        chapter: 'The formula',
        layout: 'split',
        figure: {view: [-3.5, 2.5, -6, 8], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'The quadratic formula solves any quadratic, and it\'s on the formula list.',
            do: [{title: 'The quadratic formula'}, {math: 'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', id: 'f'}, {box: 'f'}]},
          {say: 'For two x squared plus three x minus four equals zero, a is two, b is three, and c is minus four.',
            do: [{math: '2x^2 + 3x - 4 = 0', id: 'q', note: '$a = 2,\\ b = 3,\\ c = -4$'},
              {draw: {fn: '2x^2+3x+c', params: {c: -4}, domain: [-3.1, 1.75], id: 'P', color: 'blue'}}]},
          {say: 'Substitute, with brackets round the negative. Under the root, nine minus minus thirty two is forty one.',
            do: [{math: 'x = \\dfrac{-3 \\pm \\sqrt{3^2 - 4(2)(-4)}}{2(2)}', id: 's1'}, {math: '= \\dfrac{-3 \\pm \\sqrt{41}}{4}', id: 's2'}]},
          {say: 'Plus and minus give two roots: zero point eight five and minus two point three five, to two decimal places.',
            do: [{math: 'x = 0.85 \\quad\\text{or}\\quad x = -2.35', id: 'ans'}, {box: 'ans'},
              {draw: [{point: [0.8508, 0], id: 'p1', color: 'pink'}, {point: [-2.3508, 0], id: 'p2', color: 'pink'}]}]},
          {say: 'If b squared minus four a c is negative, there are no real roots. Change c to plus three: the curve lifts off the axis.',
            do: [{fade: 'p1'}, {fade: 'p2'}, {fade: 'q'}, {animate: {id: 'P', to: {params: {c: 3}}, dur: 2}}]},
          {say: 'Here b squared minus four a c is nine minus twenty four, which is negative, so there are no real roots.',
            do: [{math: '2x^2 + 3x + 3 = 0', id: 'q2'}, {math: 'b^2 - 4ac = 9 - 24 < 0 \\quad\\Rightarrow\\quad \\text{no real roots}', id: 'none'}, {box: 'none'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.4, 8.9, -1.2, 4.4], equal: true},
        beats: [
          {say: 'Exam style. A rectangle is two x plus three centimetres long and x minus one wide. Its area is thirty square centimetres.',
            do: [{title: 'Exam-style'},
              {draw: [{rect: [[0.2, 0.3], 6, 3.6], id: 'rect', color: 'blue', fill: true, label: 'area $30$ cm²'},
                {label: [3.2, 0.3], text: '$(2x + 3)$ cm', anchor: 's'}, {label: [6.2, 2.1], text: '$(x - 1)$ cm', anchor: 'e'}]}]},
          {say: 'Show that two x squared plus x minus thirty three equals zero. Area is length times width.',
            do: [{text: 'Show that $2x^2 + x - 33 = 0$.', id: 'task'}, {math: '(2x + 3)(x - 1) = 30', id: 'a1'}]},
          {say: 'Expand and collect, then subtract thirty from both sides. That\'s what we had to show.',
            do: [{math: '2x^2 + x - 3 = 30', id: 'a2', note: 'expand and collect'}, {math: '2x^2 + x - 33 = 0', id: 'a3', note: '$\\checkmark$'}]},
          {say: 'It won\'t factorise, so use the formula: x is three point eight two, or minus four point three two.',
            do: [{fade: 'a1'}, {math: 'x = \\dfrac{-1 \\pm \\sqrt{1 + 264}}{4}', id: 'a4'}, {math: 'x = 3.82 \\quad\\text{or}\\quad x = -4.32', id: 'a5'}]},
          {say: 'The width, x minus one, must be positive, so x is three point eight two, and the length is about ten point six four centimetres.',
            do: [{replace: 'a5', math: 'x = 3.82 \\quad (\\text{width } x - 1 > 0)'}, {math: '2x + 3 = 2(3.819\\ldots) + 3 = 10.64\\text{ cm}', id: 'len'}, {box: 'len'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'split',
        figure: {view: [-2.5, 7.5, -7.5, 9.5], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'A classic mistake. Solving x squared minus five x equals six means finding where this curve meets the line y equals six.',
            do: [{title: 'Make one side zero'}, {math: 'x^2 - 5x = 6', id: 'q'},
              {draw: [{fn: 'x^2-5x', domain: [-1.4, 6.4], color: 'blue', label: '$y = x^2 - 5x$', labelAt: 2.5}, {fn: '6', color: 'yellow', label: '$y = 6$', labelAt: 2.5}]}]},
          {say: 'Some people factorise the left side and set each part to six. That gives six, or eleven.',
            do: [{math: 'x(x - 5) = 6', id: 'w1'}, {math: 'x = 6 \\quad\\text{or}\\quad x - 5 = 6', id: 'w2', note: 'so $x = 11$?'}]},
          {say: 'But that rule only works with zero. Check eleven: one hundred and twenty one, minus fifty five, is sixty six.',
            do: [{strike: 'w2'}, {math: '11^2 - 5(11) = 66 \\ne 6', id: 'chk', note: '$11$ is not a root'}]},
          {say: 'Make one side zero first. Then it factorises: x minus six, times x plus one.',
            do: [{math: 'x^2 - 5x - 6 = 0', id: 'r1'}, {math: '(x - 6)(x + 1) = 0', id: 'r2'}]},
          {say: 'So x equals six or minus one: exactly where the curve meets the line.',
            do: [{math: 'x = 6 \\quad\\text{or}\\quad x = -1', id: 'r3'}, {box: 'r3'},
              {draw: [{point: [-1, 6], color: 'pink'}, {point: [6, 6], color: 'pink'},
                {seg: [[-1, 6], [-1, 0]], color: 'pink', dashed: true}, {seg: [[6, 6], [6, 0]], color: 'pink', dashed: true}]}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: GRAPH,
        beats: [
          {say: 'To recap. Make one side zero. If it factorises, set each bracket to zero. If not, complete the square or use the formula.',
            do: [{title: 'Recap'}, {list: ['Make one side $0$', 'Factorise, then set each bracket to $0$', 'Or complete the square', 'Or use the formula']}, {draw: CURVE}]},
          {say: 'The roots are where the curve crosses the x axis. Always check them by substituting back.',
            do: [{draw: [{point: [-2, 0], id: 'r1', color: 'pink'}, {point: [3, 0], id: 'r2', color: 'pink'}]},
              {math: 'x = 3 \\quad\\text{or}\\quad x = -2', id: 'r', note: 'check by substituting'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
