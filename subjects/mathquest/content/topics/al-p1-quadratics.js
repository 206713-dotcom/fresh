// 1.1 Quadratics (9709 Paper 1, section 1.1): completing the square for ax^2 + bx + c and using it (vertex,
// greatest/least value, sketch); the discriminant (number of real roots, repeated roots, conditions on a
// constant); solving quadratic equations (factorising, completing the square, formula) and inequalities;
// linear-quadratic simultaneous equations by substitution, including tangency; equations quadratic in x^2 or
// sqrt(x). Trigonometric equations in disguise are left to the trigonometry topic, ranges to al-p1-functions.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3). */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** "+ 3" / "- 3" for joining a term. */
const sg = n => (n < 0 ? `- ${tex.num(-n)}` : `+ ${tex.num(n)}`);
/** " + 3", or '' when n is 0. */
const sg0 = n => (n ? ` ${sg(n)}` : '');
/** (x − h)^2, or x^2 when h = 0. */
const sq = h => (h ? `(x ${sg(-h)})^2` : 'x^2');
/** The factor (x − p), or x when p = 0. */
const fac = p => (p ? `(x ${sg(-p)})` : 'x');
/** (x − p)(x − q) with a lone x written first. */
const prod = (p, q) => (q === 0 ? `x${fac(p)}` : `${fac(p)}${fac(q)}`);
/** A number in front of a bracket: 1 → '', −1 → '-'. */
const lead = a => (a === 1 ? '' : a === -1 ? '-' : tex.num(a));
/** a(x − h)^2 + k. */
const cs = (a, h, k) => `${lead(a)}${sq(h)}${sg0(k)}`;
/** ± √x term with coefficient c. */
const rootTerm = c => (c === 1 ? '+ \\sqrt{x}' : c === -1 ? '- \\sqrt{x}' : `${sg(c)}\\sqrt{x}`);

export default {
  id: 'al-p1-quadratics',
  title: '1.1 Quadratics',
  unit: 'al-p1',
  tier: 'pure1',
  requires: [],
  syllabus: {'9709': ['1.1']},
  summary: 'Complete the square, use the discriminant, and solve quadratic equations, inequalities and line–curve problems.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Quadratics run through the whole of A Level: the path of a ball, the point where a line just touches a curve, the range of a function. Three tools crack almost every question about them: the completed square, the discriminant and a quick sketch.',
    sections: [
      {
        title: 'Completing the square',
        body: [
          'Any quadratic $ax^2 + bx + c$ can be written in **completed square form** $a(x + p)^2 + q$. When $a = 1$, halve the coefficient of $x$ to get $p$, then subtract $p^2$: $x^2 + 6x + 11 = (x + 3)^2 - 9 + 11 = (x + 3)^2 + 2$.',
          'Why it works: $(x + 3)^2 = x^2 + 6x + 9$ has the right $x^2$ and $x$ terms but an extra $9$, so you take the $9$ away again.',
          'When $a \\ne 1$, take $a$ out of the $x^2$ and $x$ terms first: $2x^2 - 12x + 23 = 2(x^2 - 6x) + 23 = 2[(x - 3)^2 - 9] + 23 = 2(x - 3)^2 + 5$.',
          'A square is never negative. So $y = a(x - h)^2 + k$ has its **vertex** (turning point) at $(h, k)$ and line of symmetry $x = h$. It is a minimum when $a > 0$ and a maximum when $a < 0$.'
        ],
        formula: 'y = a(x - h)^2 + k \\quad\\text{has vertex } (h,\\, k)',
        tip: 'Check a completed square by putting $x = 0$ into both forms: they must give the same number.'
      },
      {
        title: 'The discriminant',
        body: [
          'In the quadratic formula, the part under the square root, $b^2 - 4ac$, is the **discriminant**. It tells you how many real roots $ax^2 + bx + c = 0$ has without solving it.',
          'If $b^2 - 4ac > 0$ there are two distinct real roots: the graph crosses the $x$-axis twice. If $b^2 - 4ac = 0$ there is one **repeated root**: the graph touches the axis at its vertex. If $b^2 - 4ac < 0$ there are no real roots, because a negative number has no real square root: the graph misses the axis.',
          'When the equation contains an unknown constant $k$, the condition on the discriminant becomes an equation or an inequality in $k$.'
        ],
        formula: 'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
        tip: 'Read the wording: "real roots" means $b^2 - 4ac \\ge 0$, but "two distinct real roots" means $b^2 - 4ac > 0$.'
      },
      {
        title: 'Equations and inequalities',
        body: [
          'Solve $ax^2 + bx + c = 0$ by factorising when you can, otherwise by the formula or by completing the square. Leave surds in when exact answers are asked for.',
          'For a quadratic **inequality**, first find the critical values, where it equals $0$. Then sketch the parabola. For a U-shaped graph with roots $\\alpha < \\beta$, the expression is negative between the roots, $\\alpha < x < \\beta$, and positive outside them: $x < \\alpha$ or $x > \\beta$.',
          'Some equations are **quadratic in disguise**. In $x^4 - 5x^2 + 4 = 0$ let $u = x^2$; in $x - 5\\sqrt{x} + 6 = 0$ let $u = \\sqrt{x}$. Solve for $u$, go back to $x$, and reject impossible values such as $\\sqrt{x} = -2$.'
        ],
        tip: 'Never square-root both sides of an inequality: $x^2 < 9$ means $-3 < x < 3$, not $x < 3$.'
      },
      {
        title: 'Where a line meets a curve',
        body: [
          'To solve a linear and a quadratic equation together, make $x$ or $y$ the subject of the linear one and substitute it into the quadratic. Solve, then find the partner value for each root from the linear equation.',
          'The quadratic you get also describes the meeting: discriminant $> 0$, the line cuts the curve at two points; $= 0$, the line is a **tangent** (one point of contact); $< 0$, they do not meet.'
        ],
        tip: 'Find each partner value from the linear equation: it gives exactly one $y$ for each $x$, and it is quicker.'
      }
    ],
    keyFacts: [
      {label: 'Completing the square', tex: 'x^2 + bx + c = \\left(x + \\tfrac{b}{2}\\right)^2 - \\left(\\tfrac{b}{2}\\right)^2 + c'},
      {label: 'Vertex from completed square form', tex: 'y = a(x - h)^2 + k \\quad\\Rightarrow\\quad \\text{vertex } (h,\\, k)'},
      {label: 'Quadratic formula', tex: 'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'},
      {label: 'Discriminant of $ax^2 + bx + c$', tex: 'b^2 - 4ac:\\ > 0 \\text{ two roots},\\ = 0 \\text{ repeated root},\\ < 0 \\text{ no real roots}'},
      {label: 'Quadratic inequality, roots $\\alpha < \\beta$', tex: '(x - \\alpha)(x - \\beta) < 0 \\iff \\alpha < x < \\beta'},
      {label: 'Line meets curve: substitute, then', tex: 'b^2 - 4ac = 0 \\iff \\text{the line is a tangent}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Completing the square with a number in front',
      level: 1,
      question: 'Express $2x^2 - 12x + 23$ in the form $a(x + b)^2 + c$. Hence state the coordinates of the vertex of $y = 2x^2 - 12x + 23$, and whether it is a minimum or a maximum.',
      steps: [
        {text: 'Take the coefficient of $x^2$ out of the first two terms only. The constant stays outside.', tex: '2x^2 - 12x + 23 = 2(x^2 - 6x) + 23'},
        {text: 'Complete the square inside the bracket: halve $-6$ to get $-3$, and subtract $(-3)^2 = 9$ so the value does not change.', tex: '= 2[(x - 3)^2 - 9] + 23'},
        {text: 'Multiply out the square bracket. The $-9$ is inside it, so it is multiplied by $2$ as well.', tex: '= 2(x - 3)^2 - 18 + 23 = 2(x - 3)^2 + 5'},
        {text: 'A square is never negative, so $2(x - 3)^2 \\ge 0$ and $y \\ge 5$. The least value, $5$, happens when the bracket is zero, at $x = 3$.', tex: 'y_{\\min} = 5 \\text{ at } x = 3'},
        {text: 'Check with $x = 0$: the original gives $23$, and $2 \\times 9 + 5 = 23$ as well.'}
      ],
      answer: '$2(x - 3)^2 + 5$ (so $a = 2$, $b = -3$, $c = 5$). The vertex is $(3, 5)$, a minimum point.'
    },
    {
      title: 'A condition on the discriminant',
      level: 2,
      question: 'Find the set of values of $k$ for which the equation $x^2 + (k - 3)x + k = 0$ has no real roots.',
      steps: [
        {text: 'No real roots means the discriminant is negative. Identify $a$, $b$ and $c$ first: $b$ is the whole bracket.', tex: 'a = 1,\\quad b = k - 3,\\quad c = k'},
        {text: 'Write the condition $b^2 - 4ac < 0$.', tex: '(k - 3)^2 - 4k < 0'},
        {text: 'Expand and simplify. This is now a quadratic inequality in $k$.', tex: 'k^2 - 10k + 9 < 0'},
        {text: 'Factorise to find the critical values, where it equals zero.', tex: '(k - 1)(k - 9) = 0 \\quad\\Rightarrow\\quad k = 1 \\text{ or } k = 9'},
        {text: 'The graph of $k^2 - 10k + 9$ is U-shaped, so it is negative between the critical values.', tex: '1 < k < 9'},
        {text: 'Check with $k = 5$: the equation is $x^2 + 2x + 5 = 0$, with $b^2 - 4ac = 4 - 20 = -16 < 0$. No real roots, as expected.'}
      ],
      answer: '$1 < k < 9$'
    },
    {
      title: 'Exam-style: a tangent to a curve',
      level: 3,
      question: 'A curve has equation $y = x^2 - 4x + 13$ and a line has equation $y = 2x + k$, where $k$ is a constant. (a) Find the value of $k$ for which the line is a tangent to the curve, and find the coordinates of the point of contact. (b) State the set of values of $k$ for which the line meets the curve at two distinct points.',
      steps: [
        {text: 'Where the line meets the curve, the $y$-values are equal. Equate them and collect everything on one side.', tex: 'x^2 - 4x + 13 = 2x + k \\quad\\Rightarrow\\quad x^2 - 6x + (13 - k) = 0'},
        {text: 'A tangent touches the curve at exactly one point, so this quadratic has a repeated root: its discriminant is zero.', tex: '(-6)^2 - 4(13 - k) = 0'},
        {text: 'Solve for $k$.', tex: '36 - 52 + 4k = 0 \\quad\\Rightarrow\\quad k = 4'},
        {text: 'Put $k = 4$ back in. The quadratic is a perfect square, which confirms the repeated root. Find $y$ from the line.', tex: 'x^2 - 6x + 9 = (x - 3)^2 = 0 \\quad\\Rightarrow\\quad x = 3,\\quad y = 2(3) + 4 = 10'},
        {text: '(b) Two distinct points need a positive discriminant.', tex: '36 - 4(13 - k) > 0 \\quad\\Rightarrow\\quad 4k > 16 \\quad\\Rightarrow\\quad k > 4'},
        {text: 'Sense check: a larger $k$ lifts the line up into the U of the curve, so it cuts the curve twice. On the curve, $x = 3$ gives $9 - 12 + 13 = 10$, so $(3, 10)$ is on both.'}
      ],
      answer: '(a) $k = 4$, touching at $(3, 10)$. (b) $k > 4$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Forgetting to multiply the subtracted square by the number in front: $2x^2 + 12x + 5 = 2(x + 3)^2 - 9 + 5 = 2(x + 3)^2 - 4$.',
      right: '$2x^2 + 12x + 5 = 2[(x + 3)^2 - 9] + 5 = 2(x + 3)^2 - 18 + 5 = 2(x + 3)^2 - 13$.',
      why: 'The $-9$ is inside the bracket that is multiplied by $2$. Test with $x = 0$: the original is $5$, but $2(3)^2 - 4 = 14$. The correct form gives $18 - 13 = 5$.'
    },
    {
      wrong: 'Solving $x^2 < 9$ by square-rooting both sides: $x < 3$ (or "$x < \\pm 3$").',
      right: 'The critical values are $x = \\pm 3$. The graph of $y = x^2 - 9$ is below the axis between them, so $-3 < x < 3$.',
      why: 'Test $x = -5$: it satisfies $x < 3$, but $(-5)^2 = 25$ is not less than $9$. A quadratic inequality is solved with its graph: the answer is either between the roots or outside them.'
    },
    {
      wrong: 'Stopping at the substitution: for $x^4 - 13x^2 + 36 = 0$, letting $u = x^2$, finding $u = 4$ or $u = 9$, and writing "$x = 4$ or $x = 9$".',
      right: 'Go back to $x$: $x^2 = 4$ or $x^2 = 9$, so $x = \\pm 2$ or $x = \\pm 3$, four solutions.',
      why: 'The question is about $x$, not $u$. Test $x = 4$: $256 - 208 + 36 = 84 \\ne 0$. (With $u = \\sqrt{x}$, also reject any negative $u$: a square root is never negative.)'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Express $x^2 + 6x + 11$ in the form $(x + a)^2 + b$. Hence write down the coordinates of the vertex of the curve $y = x^2 + 6x + 11$.',
      answer: {type: 'point', value: [-3, 2]},
      hint: 'Halve the coefficient of $x$ to find $a$, then subtract $a^2$ so the expression keeps its value. The vertex is where the bracket is zero.',
      solution: ['$x^2 + 6x = (x + 3)^2 - 9$', '$x^2 + 6x + 11 = (x + 3)^2 - 9 + 11 = (x + 3)^2 + 2$', 'The bracket is zero when $x = -3$, and then $y = 2$: the vertex is $(-3, 2)$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'By completing the square, find the minimum value of $x^2 - 10x + 11$.',
      answer: {type: 'number', value: -14},
      hint: 'Write it as $(x - p)^2 + q$. A square is never negative, so the expression is smallest when the bracket is zero.',
      solution: ['$x^2 - 10x + 11 = (x - 5)^2 - 25 + 11 = (x - 5)^2 - 14$', '$(x - 5)^2 \\ge 0$, so the least value is $-14$, when $x = 5$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find the value of the discriminant of $3x^2 - 5x + 4$.',
      answer: {type: 'number', value: -23},
      hint: 'The discriminant of $ax^2 + bx + c$ is $b^2 - 4ac$. Here $b$ is negative, so square it in brackets.',
      solution: ['$a = 3$, $b = -5$, $c = 4$', '$b^2 - 4ac = (-5)^2 - 4 \\times 3 \\times 4 = 25 - 48 = -23$', 'It is negative, so $3x^2 - 5x + 4 = 0$ has no real roots.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'How many real roots does the equation $4x^2 - 12x + 9 = 0$ have?',
      answer: {type: 'mcq', choices: ['One repeated root', 'Two distinct real roots', 'No real roots'], correct: 0,
        why: {1: 'The discriminant is $(-12)^2 - 4 \\times 4 \\times 9 = 144 - 144 = 0$. Zero, not positive: the two roots are equal.',
          2: 'Square the $-12$ in brackets: $(-12)^2 = +144$, not $-144$. Then $144 - 144 = 0$, which means a repeated root.'}},
      hint: 'Work out $b^2 - 4ac$ and look at its sign.',
      solution: ['$b^2 - 4ac = (-12)^2 - 4 \\times 4 \\times 9 = 144 - 144 = 0$', 'Zero means one repeated root. Indeed $4x^2 - 12x + 9 = (2x - 3)^2$, so $x = \\frac{3}{2}$ twice.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Solve $2x^2 + 5x - 3 = 0$.',
      answer: {type: 'set', values: ['1/2', -3]},
      hint: 'Look for two numbers that multiply to $2 \\times (-3) = -6$ and add to $5$, then split the middle term.',
      solution: ['$6$ and $-1$ multiply to $-6$ and add to $5$: $2x^2 + 6x - x - 3 = 0$', '$2x(x + 3) - (x + 3) = 0$, so $(2x - 1)(x + 3) = 0$', '$x = \\frac{1}{2}$ or $x = -3$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Express $2x^2 - 8x + 3$ in the form $a(x + b)^2 + c$. Hence state the coordinates of the vertex of the curve $y = 2x^2 - 8x + 3$.',
      answer: {type: 'point', value: [2, -5]},
      hint: 'Take the $2$ out of the first two terms, complete the square inside the bracket, and remember the number you subtract is multiplied by $2$ as well.',
      solution: ['$2x^2 - 8x + 3 = 2(x^2 - 4x) + 3$', '$= 2[(x - 2)^2 - 4] + 3 = 2(x - 2)^2 - 8 + 3$', '$= 2(x - 2)^2 - 5$, so the vertex is $(2, -5)$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Which of these is $2x^2 + 12x + 5$ written in completed square form?',
      answer: {type: 'mcq', choices: ['$2(x + 3)^2 - 13$', '$2(x + 3)^2 - 4$', '$2(x + 6)^2 - 67$', '$(2x + 3)^2 - 4$'], correct: 0,
        why: {1: 'Inside the bracket $x^2 + 6x = (x + 3)^2 - 9$, and that $-9$ is multiplied by $2$ too: $5 - 18 = -13$, not $5 - 9$.',
          2: 'After taking out the $2$, the bracket is $x^2 + 6x$: halve $6$, not $12$.',
          3: '$(2x + 3)^2 = 4x^2 + 12x + 9$ starts with $4x^2$, not $2x^2$. The $2$ goes outside the bracket.'}},
      hint: 'Take out the $2$ first: $2(x^2 + 6x) + 5$. Then complete the square inside the bracket.',
      solution: ['$2x^2 + 12x + 5 = 2(x^2 + 6x) + 5$', '$= 2[(x + 3)^2 - 9] + 5 = 2(x + 3)^2 - 18 + 5$', '$= 2(x + 3)^2 - 13$. Check at $x = 0$: $2 \\times 9 - 13 = 5$ $\\checkmark$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The curve $y = x^2 + bx + c$ has its vertex at $(3, -4)$. Find the value of $c$.',
      answer: {type: 'number', value: 5},
      hint: 'A vertex at $(h, k)$ means the curve is $y = (x - h)^2 + k$. Expand that and compare.',
      solution: ['The vertex is $(3, -4)$, so $y = (x - 3)^2 - 4$.', '$= x^2 - 6x + 9 - 4 = x^2 - 6x + 5$', 'So $b = -6$ and $c = 5$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the values of the constant $k$ for which the equation $x^2 + kx + 9 = 0$ has a repeated root.',
      answer: {type: 'set', values: [-6, 6], var: 'k'},
      hint: 'A repeated root means the discriminant is zero. Here $b$ is $k$.',
      solution: ['$b^2 - 4ac = k^2 - 4 \\times 1 \\times 9 = k^2 - 36$', '$k^2 - 36 = 0$, so $k^2 = 36$', '$k = 6$ or $k = -6$. Check: $x^2 + 6x + 9 = (x + 3)^2$ $\\checkmark$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The graph of $y = 2x^2 - 5x - 3$ is shown. Solve the inequality $2x^2 - 5x - 3 \\le 0$.',
      figure: {view: [-2, 4.5, -7, 5], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y'], aspect: 1.2,
        items: [{fn: '2x^2-5x-3', color: 'blue', label: '$y = 2x^2 - 5x - 3$'}]},
      answer: {type: 'mcq', choices: ['$-\\frac{1}{2} \\le x \\le 3$', '$x \\le -\\frac{1}{2}$ or $x \\ge 3$', '$-\\frac{1}{2} < x < 3$', '$-3 \\le x \\le \\frac{1}{2}$'], correct: 0,
        why: {1: 'That is where the curve is on or **above** the axis. "$\\le 0$" means on or below it, which is between the roots.',
          2: 'The sign is $\\le$, so the roots themselves, where the expression equals $0$, are included.',
          3: 'The roots come from $(2x + 1)(x - 3) = 0$: $x = -\\frac{1}{2}$ and $x = 3$. You have changed their signs.'}},
      hint: 'Factorise to find where the curve crosses the $x$-axis. Then decide: is "$\\le 0$" on or below the axis, or above it?',
      solution: ['$2x^2 - 5x - 3 = (2x + 1)(x - 3)$, which is zero at $x = -\\frac{1}{2}$ and $x = 3$.', 'The curve is U-shaped, so it is on or below the $x$-axis from one root to the other.', '$-\\frac{1}{2} \\le x \\le 3$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the number of integers $x$ that satisfy $x^2 - 2x - 15 < 0$.',
      answer: {type: 'number', value: 7},
      hint: 'Find the critical values first, then decide whether the solution lies between them or outside them. Are the critical values themselves included?',
      solution: ['$x^2 - 2x - 15 = (x + 3)(x - 5)$, which is zero at $x = -3$ and $x = 5$.', 'The U-shaped curve is below the axis between them: $-3 < x < 5$.', 'The integers are $-2, -1, 0, 1, 2, 3, 4$: that is $7$ integers.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Solve the equation $x^4 - 5x^2 + 4 = 0$.',
      answer: {type: 'set', values: [-2, -1, 1, 2]},
      hint: 'This is a quadratic in $x^2$. Let $u = x^2$, solve for $u$, then go back to $x$.',
      solution: ['Let $u = x^2$: $u^2 - 5u + 4 = 0$', '$(u - 1)(u - 4) = 0$, so $u = 1$ or $u = 4$', '$x^2 = 1$ or $x^2 = 4$, so $x = \\pm 1$ or $x = \\pm 2$']
    },
    {
      id: 'q13', level: 2, calc: true,
      prompt: 'Solve $3x^2 - 7x + 1 = 0$, giving your answers correct to 3 significant figures.',
      answer: {type: 'set', values: [(7 + Math.sqrt(37)) / 6, (7 - Math.sqrt(37)) / 6], sf: 3},
      hint: 'The discriminant is not a perfect square, so it will not factorise. Use the quadratic formula with $a = 3$, $b = -7$, $c = 1$.',
      solution: ['$x = \\dfrac{7 \\pm \\sqrt{(-7)^2 - 4 \\times 3 \\times 1}}{2 \\times 3} = \\dfrac{7 \\pm \\sqrt{37}}{6}$', '$x = 2.180\\ldots$ or $x = 0.1528\\ldots$', '$x = 2.18$ or $x = 0.153$ (3 s.f.)']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Find the values of the constant $m$ for which the line $y = mx + 1$ is a tangent to the curve $y = x^2 + 2x + 10$.',
      answer: {type: 'set', values: [-4, 8], var: 'm'},
      hint: 'Equate the two expressions for $y$ and rearrange into a quadratic in $x$. A tangent touches once, so that quadratic has a repeated root.',
      solution: ['$x^2 + 2x + 10 = mx + 1 \\Rightarrow x^2 + (2 - m)x + 9 = 0$', 'Repeated root: $(2 - m)^2 - 4 \\times 1 \\times 9 = 0$', '$(2 - m)^2 = 36$, so $2 - m = 6$ or $2 - m = -6$', '$m = -4$ or $m = 8$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Find the set of values of $k$ for which the line $y = kx - 3$ does not meet the curve $y = x^2 + 1$.',
      answer: {type: 'mcq', choices: ['$-4 < k < 4$', '$k < -4$ or $k > 4$', '$-4 \\le k \\le 4$', '$k < 4$'], correct: 0,
        why: {1: 'Those values make $k^2 - 16 > 0$, so the line meets the curve twice. "Does not meet" needs $k^2 - 16 < 0$.',
          2: 'At $k = \\pm 4$ the discriminant is $0$ and the line is a tangent: it touches the curve, so it does meet it. The inequality must be strict.',
          3: '$k^2 < 16$ does not mean $k < 4$: for $k = -5$, $k^2 = 25$. You need $k > -4$ as well.'}},
      hint: 'Equate the two expressions for $y$. "Does not meet" means that quadratic in $x$ has no real roots.',
      solution: ['$x^2 + 1 = kx - 3 \\Rightarrow x^2 - kx + 4 = 0$', 'No real roots: $(-k)^2 - 4 \\times 1 \\times 4 < 0$, so $k^2 < 16$', '$-4 < k < 4$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Solve the equation $6x + \\sqrt{x} - 1 = 0$.',
      answer: {type: 'set', values: ['1/9']},
      hint: 'This is a quadratic in $\\sqrt{x}$: let $u = \\sqrt{x}$, so $x = u^2$. Remember that $\\sqrt{x}$ is never negative.',
      solution: ['Let $u = \\sqrt{x}$: $6u^2 + u - 1 = 0$', '$(3u - 1)(2u + 1) = 0$, so $u = \\frac{1}{3}$ or $u = -\\frac{1}{2}$', '$\\sqrt{x}$ cannot be negative, so reject $u = -\\frac{1}{2}$.', '$\\sqrt{x} = \\frac{1}{3}$, so $x = \\frac{1}{9}$']
    },
    {
      id: 'q17', level: 3, calc: true,
      prompt: 'The line $x + y + 1 = 0$ meets the curve $x^2 + y^2 = 25$ at the points $A$ and $B$. Find the length of $AB$, giving your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.sqrt(98), sf: 3},
      hint: 'Make $y$ the subject of the linear equation and substitute it into the curve. Solve for $x$, then find each $y$ from the line.',
      solution: ['$y = -x - 1$, so $x^2 + (x + 1)^2 = 25$', '$2x^2 + 2x - 24 = 0 \\Rightarrow x^2 + x - 12 = 0 \\Rightarrow (x + 4)(x - 3) = 0$', '$x = -4$ gives $y = 3$; $x = 3$ gives $y = -4$. So $A(-4, 3)$ and $B(3, -4)$.', '$AB = \\sqrt{7^2 + 7^2} = \\sqrt{98} = 9.90$ (3 s.f.)']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'A ball is thrown upwards. Its height after $t$ seconds is $h = 20t - 5t^2$ metres. For how long is the ball more than $15$ metres above the ground?',
      answer: {type: 'number', value: 2, unit: 's'},
      hint: 'Write the condition as an inequality, rearrange so that one side is $0$, and solve it. The answer is the length of that time interval.',
      solution: ['$20t - 5t^2 > 15 \\Rightarrow 5t^2 - 20t + 15 < 0 \\Rightarrow t^2 - 4t + 3 < 0$', '$(t - 1)(t - 3) < 0$, so $1 < t < 3$', 'The ball is above $15$ m for $3 - 1 = 2$ seconds.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Completed square form of x² + bx + c or −x² + bx + c: vertex, least/greatest value, p and q
      id: 'g-vertex', level: 1,
      make(r) {
        const s = r.chance(0.75) ? 1 : -1, h = r.nonzero(-6, 6);
        let k = r.nonzero(-9, 9);
        if (s * h * h + k === 0) k += s;                       // avoid a zero constant term
        const b = -2 * s * h, c = s * h * h + k, poly = tex.poly([s, b, c]), form = cs(s, h, k);
        const ask = r.pick(['vertex', 'value', 'p', 'q']), word = s > 0 ? 'minimum' : 'maximum';
        const work = s > 0 ? [`$${poly} = ${sq(h)} - ${h * h}${sg0(c)} = ${form}$`]
          : [`$${poly} = -(${tex.poly([1, -2 * h, 0])})${sg0(c)}$`, `$= -\\left[${sq(h)} - ${h * h}\\right]${sg0(c)} = -${sq(h)} + ${h * h}${sg0(c)} = ${form}$`];
        const end = {
          vertex: `$${s > 0 ? '' : '-'}${sq(h)} ${s > 0 ? '\\ge' : '\\le'} 0$, so the ${word} is at $x = ${tex.num(h)}$: the vertex is $${pt(h, k)}$.`,
          value: `$${s > 0 ? '' : '-'}${sq(h)} ${s > 0 ? '\\ge' : '\\le'} 0$, so the ${word} value is $${tex.num(k)}$, when $x = ${tex.num(h)}$.`,
          p: `Comparing with $${s > 0 ? '' : '-'}(x + p)^2 + q$: $p = ${tex.num(-h)}$ and $q = ${tex.num(k)}$.`,
          q: `Comparing with $${s > 0 ? '' : '-'}(x + p)^2 + q$: $p = ${tex.num(-h)}$ and $q = ${tex.num(k)}$.`
        }[ask];
        const form0 = `$${s > 0 ? '' : '-'}(x + p)^2 + q$, where $p$ and $q$ are constants`;
        return {
          level: 1, calc: false,
          prompt: {vertex: `By completing the square, find the coordinates of the vertex of the curve $y = ${poly}$.`,
            value: `By completing the square, find the ${word} value of $${poly}$.`,
            p: `Express $${poly}$ in the form ${form0}. Find the value of $p$.`,
            q: `Express $${poly}$ in the form ${form0}. Find the value of $q$.`}[ask],
          answer: ask === 'vertex' ? {type: 'point', value: [h, k]} : {type: 'number', value: ask === 'p' ? -h : k},
          hint: (s > 0 ? 'Halve the coefficient of $x$ for the bracket, then subtract the square of that half so the value stays the same.'
            : 'Take out $-1$ from the first two terms, then complete the square inside the bracket.') + (ask === 'vertex' || ask === 'value' ? ' A square is never negative.' : ''),
          solution: [...work, end]
        };
      }
    },
    {
      // The discriminant: its value, or how many distinct real roots
      id: 'g-disc', level: 1,
      make(r) {
        const kind = r.pick([2, 1, 0]);
        let a, b, c;
        if (kind === 1) {
          const p = r.int(1, 3), q = r.nonzero(-5, 5), f = r.chance(0.25) ? -1 : 1;
          [a, b, c] = [f * p * p, f * 2 * p * q, f * q * q];
        } else {
          do { a = r.nonzero(-3, 5); b = r.nonzero(-9, 9); c = r.nonzero(-9, 9); }
          while (kind === 2 ? b * b - 4 * a * c <= 0 : b * b - 4 * a * c >= 0);
        }
        const D = b * b - 4 * a * c, poly = tex.poly([a, b, c]), askD = r.chance(0.5);
        return {
          level: 1, calc: false,
          prompt: askD ? `Find the value of the discriminant of $${poly}$.` : `Use the discriminant to find how many distinct real roots the equation $${poly} = 0$ has.`,
          answer: {type: 'number', value: askD ? D : kind},
          hint: 'For $ax^2 + bx + c$ the discriminant is $b^2 - 4ac$. Put negative values in brackets before you square or multiply.',
          solution: [`$a = ${tex.num(a)}$, $b = ${tex.num(b)}$, $c = ${tex.num(c)}$`,
            `$b^2 - 4ac = ${par(b)}^2 - 4 \\times ${par(a)} \\times ${par(c)} = ${b * b}${sg0(-4 * a * c)} = ${tex.num(D)}$`,
            D > 0 ? `$${tex.num(D)} > 0$, so there are two distinct real roots.` : D === 0 ? 'The discriminant is $0$, so there is one (repeated) real root.' : `$${tex.num(D)} < 0$, so there are no real roots.`]
        };
      }
    },
    {
      // Completed square form a(x + b)² + c with a ≠ ±1
      id: 'g-cts-a', level: 2,
      make(r) {
        const a = r.pick([2, 3, 4, 5, -2, -3]), h = r.nonzero(-4, 4);
        let k = r.nonzero(-12, 12);
        if (a * h * h + k === 0) k += 1;
        const c = a * h * h + k, poly = tex.poly([a, -2 * a * h, c]), form = cs(a, h, k);
        const ask = r.pick(['vertex', 'b', 'c', 'value']), word = a > 0 ? 'least' : 'greatest';
        const inForm = `Express $${poly}$ in the form $a(x + b)^2 + c$, where $a$, $b$ and $c$ are constants.`;
        const sign = `$${tex.num(a)}${sq(h)} ${a > 0 ? '\\ge' : '\\le'} 0$`;
        return {
          level: 2, calc: false,
          prompt: {vertex: `${inForm} Hence state the coordinates of the vertex of the curve $y = ${poly}$.`,
            b: `${inForm} Find the value of $b$.`, c: `${inForm} Find the value of $c$.`,
            value: `By completing the square, find the ${word} value of $f(x) = ${poly}$.`}[ask],
          answer: ask === 'vertex' ? {type: 'point', value: [h, k]} : {type: 'number', value: ask === 'b' ? -h : k},
          hint: `Take the factor $${tex.num(a)}$ out of the $x^2$ and $x$ terms first. The square you subtract inside the bracket is multiplied by $${tex.num(a)}$ too.`,
          solution: [`$${poly} = ${tex.num(a)}(${tex.poly([1, -2 * h, 0])})${sg0(c)}$`,
            `$= ${tex.num(a)}\\left[${sq(h)} - ${h * h}\\right]${sg0(c)} = ${tex.num(a)}${sq(h)}${sg0(-a * h * h)}${sg0(c)}$`,
            `$= ${form}$`,
            ask === 'value' ? `${sign}, so the ${word} value is $${tex.num(k)}$, when $x = ${tex.num(h)}$.`
              : `So $a = ${tex.num(a)}$, $b = ${tex.num(-h)}$, $c = ${tex.num(k)}$${ask === 'vertex' ? `, and the vertex is $${pt(h, k)}$` : ''}.`]
        };
      }
    },
    {
      // A condition on the discriminant gives an equation or inequality for a constant k
      id: 'g-k-roots', level: 2,
      make(r) {
        const kind = r.pick(['kb', 'kc', 'greatest']);
        if (kind === 'kb') {
          const a = r.pick([1, 1, 2, 3]), s = r.int(1, 5), c = a * s * s, t = 2 * a * s;
          const how = r.pick(['has a repeated root', 'has two equal real roots']);
          return {
            level: 2, calc: false,
            prompt: `Find the values of the constant $k$ for which the equation $${lead(a)}x^2 + kx + ${c} = 0$ ${how}.`,
            answer: {type: 'set', values: [-t, t], var: 'k'},
            hint: 'Equal roots means the discriminant, $b^2 - 4ac$, is zero. Here $b$ is $k$.',
            solution: [`$b^2 - 4ac = k^2 - 4 \\times ${a} \\times ${c} = k^2 - ${4 * a * c}$`, `$k^2 = ${4 * a * c}$, so $k = \\pm ${t}$`,
              `Check: $${tex.poly([a, t, c])} = ${lead(a)}(x + ${s})^2$ $\\checkmark$`]
          };
        }
        if (kind === 'kc') {
          const a = r.pick([1, 2, 3, -1, -2]), t = r.nonzero(-5, 5), b = 2 * a * t, k = a * t * t;
          return {
            level: 2, calc: false,
            prompt: `The equation $${tex.poly([a, b, 0])} + k = 0$, where $k$ is a constant, has a repeated root. Find the value of $k$.`,
            answer: {type: 'number', value: k},
            hint: 'A repeated root means the discriminant, $b^2 - 4ac$, is zero. Here $c$ is $k$.',
            solution: [`$b^2 - 4ac = ${par(b)}^2 - 4 \\times ${par(a)} \\times k = ${b * b} ${a > 0 ? '-' : '+'} ${4 * Math.abs(a)}k$`,
              `Repeated root: $${b * b} ${a > 0 ? '-' : '+'} ${4 * Math.abs(a)}k = 0$, so $k = ${tex.num(k)}$`,
              `Check: $${tex.poly([a, b, k])} = ${lead(a)}${sq(-t)}$ $\\checkmark$`]
          };
        }
        const a = r.pick([1, 2, 3]), b = r.sign() * r.int(3, 9), K = b * b / (4 * a);
        const ans = Number.isInteger(K) ? K - 1 : Math.floor(K), Kt = tex.frac(b * b, 4 * a);
        return {
          level: 2, calc: false,
          prompt: `Find the greatest integer value of the constant $k$ for which the equation $${tex.poly([a, b, 0])} + k = 0$ has two distinct real roots.`,
          answer: {type: 'number', value: ans},
          hint: 'Two distinct real roots means the discriminant is positive. Solve that inequality for $k$, then think about which integers fit.',
          solution: [`Two distinct real roots: $b^2 - 4ac > 0$, so $${par(b)}^2 - 4 \\times ${a} \\times k > 0$`,
            `$${b * b} - ${4 * a}k > 0 \\Rightarrow k < ${Kt}${Number.isInteger(K) ? '' : Number.isInteger(K * 1000) ? ` = ${tex.num(K)}` : ` \\approx ${tex.num(roundTo(K, 2))}`}$`,
            Number.isInteger(K) ? `$k = ${K}$ itself gives a repeated root, so the greatest integer is $${ans}$.` : `The greatest integer below $${Kt}$ is $${ans}$.`]
        };
      }
    },
    {
      // Solve a quadratic inequality: critical values, a sketch, then between or outside
      id: 'g-ineq', level: 2,
      make(r) {
        const s = r.chance(0.3) ? -1 : 1, p = r.int(-6, 3);
        let q = p + r.int(2, 7);
        if (p + q === 0) q++;
        const op = r.pick(['<', '>', '\\le', '\\ge']), strict = op === '<' || op === '>', less = op === '<' || op === '\\le';
        const between = (s > 0) === less;
        const [lt, gt, lt2, gt2] = strict ? ['<', '>', '\\le', '\\ge'] : ['\\le', '\\ge', '<', '>'];
        const inn = (u, v, l) => `$${tex.num(u)} ${l} x ${l} ${tex.num(v)}$`;
        const out = (u, v, l, g) => `$x ${l} ${tex.num(u)}$ or $x ${g} ${tex.num(v)}$`;
        const right = between ? inn(p, q, lt) : out(p, q, lt, gt);
        const poly = tex.poly([s, -s * (p + q), s * p * q]), shape = s > 0 ? 'U-shaped' : '$\\cap$-shaped';
        const where = `${strict ? '' : 'on or '}${less ? 'below' : 'above'} the $x$-axis ${between ? 'between' : 'outside'} the critical values`;
        const sol = [`$${poly} = ${s < 0 ? '-' : ''}${prod(p, q)}$, which is zero at $x = ${tex.num(p)}$ and $x = ${tex.num(q)}$.`,
          `The graph is ${shape}, so it is ${where}.`];
        const hint = 'Factorise to find the critical values, then sketch the graph. Which part of it is above or below the $x$-axis?';
        if (between && r.chance(0.4)) {
          const ints = [];
          for (let x = strict ? p + 1 : p; x <= (strict ? q - 1 : q); x++) ints.push(x);
          return {
            level: 2, calc: false,
            prompt: `Find the number of integers $x$ that satisfy $${poly} ${op} 0$.`,
            answer: {type: 'number', value: ints.length},
            hint,
            solution: [...sol, `So ${right}. The integers are $${ints.map(tex.num).join(', ')}$: that is $${ints.length}$.`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `Solve the inequality $${poly} ${op} 0$.`,
          answer: {type: 'mcq', choices: [right, between ? out(p, q, lt, gt) : inn(p, q, lt), between ? inn(p, q, lt2) : out(p, q, lt2, gt2), between ? inn(-q, -p, lt) : out(-q, -p, lt, gt)], correct: 0,
            why: {1: `Those are the values where the expression is ${less ? 'positive' : 'negative'}. The curve is ${shape}, so it is ${less ? 'below' : 'above'} the axis ${between ? 'between' : 'outside'} the critical values.`,
              2: strict ? 'The inequality is strict, so the critical values themselves, where the expression is $0$, are not included.' : 'The inequality includes "equal to", so the critical values, where the expression is $0$, are included.',
              3: `The critical values are where the brackets are zero: $x = ${tex.num(p)}$ and $x = ${tex.num(q)}$. You have changed their signs.`}},
          hint,
          solution: [...sol, `So ${right}.`]
        };
      }
    },
    {
      // Equations that are quadratic in x² or in √x
      id: 'g-disguised', level: 2,
      make(r) {
        const kind = r.pick(['x4', 'x4neg', 'root', 'rootneg', 'root2']);
        const ask = r.pick(['Solve the equation', 'Find all the real solutions of']);
        const hx = 'The equation contains only $x^4$ and $x^2$. Let $u = x^2$, solve for $u$, then go back to $x$.';
        const hr = 'Let $u = \\sqrt{x}$, so that $x = u^2$. Remember that $\\sqrt{x}$ can never be negative.';
        if (kind === 'x4' || kind === 'x4neg') {
          const m = r.int(1, 4), n = r.pick([1, 2, 3, 4, 5].filter(v => v !== m));
          const B = kind === 'x4' ? -(m * m + n * n) : n * n - m * m, C = kind === 'x4' ? m * m * n * n : -m * m * n * n;
          const u2 = kind === 'x4' ? n * n : -n * n;
          return {
            level: 2, calc: false,
            prompt: `${ask} $${tex.poly([1, 0, B, 0, C])} = 0$.`,
            answer: {type: 'set', values: kind === 'x4' ? [-m, m, -n, n] : [-m, m]},
            hint: hx,
            solution: [`Let $u = x^2$: $${tex.poly([1, B, C], 'u')} = 0$`, `$(u - ${m * m})(u ${sg(-u2)}) = 0$, so $u = ${m * m}$ or $u = ${tex.num(u2)}$`,
              kind === 'x4' ? `$x^2 = ${m * m}$ or $x^2 = ${n * n}$, so $x = \\pm ${m}$ or $x = \\pm ${n}$`
                : `$x^2 = ${tex.num(u2)}$ is impossible (a square is never negative), so $x^2 = ${m * m}$ and $x = \\pm ${m}$`]
          };
        }
        if (kind === 'root2') {
          const p = r.pick([2, 3]), q = r.int(2, 5);
          return {
            level: 2, calc: false,
            prompt: `${ask} $${p}x - ${p * q + 1}\\sqrt{x} + ${q} = 0$.`,
            answer: {type: 'set', values: [`1/${p * p}`, q * q]},
            hint: hr,
            solution: [`Let $u = \\sqrt{x}$: $${p}u^2 - ${p * q + 1}u + ${q} = 0$`, `$(${p}u - 1)(u - ${q}) = 0$, so $u = \\frac{1}{${p}}$ or $u = ${q}$`,
              `Both are positive, so square them: $x = \\frac{1}{${p * p}}$ or $x = ${q * q}$`]
          };
        }
        const a = r.int(1, 6), b = r.pick([1, 2, 3, 4, 5, 6].filter(v => v !== a));
        const neg = kind === 'rootneg', lo = Math.min(a, b), hi = Math.max(a, b);
        const B = neg ? b - a : -(a + b), C = neg ? -a * b : a * b;
        return {
          level: 2, calc: false,
          prompt: `${ask} $x ${rootTerm(B)}${sg0(C)} = 0$.`,
          answer: {type: 'set', values: neg ? [a * a] : [lo * lo, hi * hi]},
          hint: hr,
          solution: [`Let $u = \\sqrt{x}$: $${tex.poly([1, B, C], 'u')} = 0$`,
            neg ? `$(u - ${a})(u + ${b}) = 0$, so $u = ${a}$ or $u = -${b}$` : `$(u - ${lo})(u - ${hi}) = 0$, so $u = ${lo}$ or $u = ${hi}$`,
            neg ? `$\\sqrt{x}$ cannot be negative, so reject $u = -${b}$. Then $\\sqrt{x} = ${a}$ gives $x = ${a * a}$.` : `Square them: $x = ${lo * lo}$ or $x = ${hi * hi}$`]
        };
      }
    },
    {
      // A line that is a tangent to a parabola: the discriminant is zero
      id: 'g-tangent', level: 3,
      make(r) {
        const hint = 'Equate the two expressions for $y$ and collect the terms on one side. A tangent touches the curve once, so that quadratic has a repeated root.';
        if (r.chance(0.6)) {
          const x0 = r.nonzero(-3, 4), m = r.nonzero(-4, 6), b = m - 2 * x0, d = r.nonzero(-4, 9);
          const k = d - x0 * x0, y0 = m * x0 + k, B = b - m, curve = tex.poly([1, b, d]), line = `${tex.coef(m, 'x', true)} + k`;
          const askPt = r.chance(0.5);
          return {
            level: 3, calc: false,
            prompt: `The line $y = ${line}$ is a tangent to the curve $y = ${curve}$. ${askPt ? 'Find the coordinates of the point where the line touches the curve.' : 'Find the value of the constant $k$.'}`,
            answer: askPt ? {type: 'point', value: [x0, y0]} : {type: 'number', value: k},
            hint,
            solution: [`$${curve} = ${line} \\Rightarrow x^2${tex.coef(B, 'x')} + (${tex.num(d)} - k) = 0$`,
              `Repeated root: $${par(B)}^2 - 4(${tex.num(d)} - k) = 0$, so $${B * B}${sg0(-4 * d)} + 4k = 0$ and $k = ${tex.num(k)}$`,
              `Then $${tex.poly([1, B, x0 * x0])} = ${sq(x0)} = 0$, so $x = ${tex.num(x0)}$`,
              `$y = ${m === 1 ? '' : m === -1 ? '-' : `${tex.num(m)} \\times `}${m === 1 ? tex.num(x0) : par(x0)}${sg0(k)} = ${tex.num(y0)}$: the line touches the curve at $${pt(x0, y0)}$.`]
          };
        }
        const t = r.int(1, 4), c0 = r.int(-5, 5), b = r.int(-4, 4), d = c0 + t * t, curve = tex.poly([1, b, d]);
        const D = b > 0 ? `(${b} - m)^2` : b < 0 ? `(${-b} + m)^2` : 'm^2';
        return {
          level: 3, calc: false,
          prompt: `Find the values of the constant $m$ for which the line $y = mx${sg0(c0)}$ is a tangent to the curve $y = ${curve}$.`,
          answer: {type: 'set', values: [b - 2 * t, b + 2 * t], var: 'm'},
          hint,
          solution: [`$${curve} = mx${sg0(c0)} \\Rightarrow x^2 ${b > 0 ? `+ (${b} - m)x` : b < 0 ? `- (${-b} + m)x` : '- mx'} + ${t * t} = 0$`, `Repeated root: $${D} - 4 \\times ${t * t} = 0$`,
            `$${D} = ${4 * t * t}$, so $${b > 0 ? `${b} - m` : b < 0 ? `${-b} + m` : 'm'} = \\pm ${2 * t}$`, `$m = ${tex.num(b - 2 * t)}$ or $m = ${tex.num(b + 2 * t)}$`]
        };
      }
    },
    {
      // A line meets a curve: substitute, solve, then find the partner values
      id: 'g-intersect', level: 3,
      make(r) {
        const hint = 'Use the linear equation to replace $y$ in the other equation. Solve the quadratic, then find each $y$ from the line.';
        if (r.chance(0.55)) {
          const x1 = r.int(-4, 2), x2 = x1 + r.int(1, 5), m = r.nonzero(-3, 3), c = r.int(-5, 5);
          const b = m - (x1 + x2), d = c + x1 * x2, y1 = m * x1 + c, y2 = m * x2 + c;
          const curve = tex.poly([1, b, d]), line = tex.poly([m, c]), askMid = r.chance(0.5);
          const sol = [`$${curve} = ${line} \\Rightarrow ${tex.poly([1, b - m, d - c])} = 0$`, `$${prod(x1, x2)} = 0$, so $x = ${tex.num(x1)}$ or $x = ${tex.num(x2)}$`];
          return {
            level: 3, calc: false,
            prompt: `The line $y = ${line}$ meets the curve $y = ${curve}$ at the points $A$ and $B$. ${askMid ? 'Find the coordinates of the mid-point of $AB$.' : 'Find the $x$-coordinates of $A$ and $B$.'}`,
            answer: askMid ? {type: 'point', value: [(x1 + x2) / 2, (y1 + y2) / 2]} : {type: 'set', values: [x1, x2]},
            hint,
            solution: askMid ? [...sol, `From the line, $y = ${tex.num(y1)}$ and $y = ${tex.num(y2)}$: $A${pt(x1, y1)}$ and $B${pt(x2, y2)}$`,
              `Mid-point: $\\left(\\dfrac{${tex.num(x1)}${sg0(x2)}}{2},\\ \\dfrac{${tex.num(y1)}${sg0(y2)}}{2}\\right) = ${pt((x1 + x2) / 2, (y1 + y2) / 2)}$`] : sol
          };
        }
        const x1 = r.int(-5, 3), x2 = x1 + r.int(1, 6), s = x1 + x2, R = x1 * x1 + x2 * x2, askLen = r.chance(0.5);
        const lineTex = r.chance(0.5) ? `x + y = ${tex.num(s)}` : `y = ${tex.poly([-1, s])}`, dd = x2 - x1, L = Math.sqrt(2) * dd;
        return {
          level: 3, calc: askLen,
          prompt: `The line $${lineTex}$ meets the curve $x^2 + y^2 = ${R}$ at the points $A$ and $B$. ${askLen ? 'Find the length of $AB$, giving your answer correct to 3 significant figures.' : 'Find the $x$-coordinates of $A$ and $B$.'}`,
          answer: askLen ? {type: 'number', value: L, sf: 3} : {type: 'set', values: [x1, x2]},
          hint,
          solution: [`$y = ${tex.poly([-1, s])}$, so $x^2 + (${tex.poly([-1, s])})^2 = ${R}$`, `$${tex.poly([2, -2 * s, s * s - R])} = 0 \\Rightarrow ${tex.poly([1, -s, (s * s - R) / 2])} = 0$`,
            `$${prod(x1, x2)} = 0$, so $x = ${tex.num(x1)}$ or $x = ${tex.num(x2)}$`,
            ...(askLen ? [`$A${pt(x1, x2)}$ and $B${pt(x2, x1)}$, so $AB = \\sqrt{${dd}^2 + ${dd}^2} = \\sqrt{${2 * dd * dd}} = ${L.toPrecision(3)}$ (3 s.f.)`] : [])]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running pictures: y = x² − 6x + 5 = (x − 3)² − 4; the area model of x² + 6x (x = 4.5 units, 1 = 0.6);
  // y = x² − 4x + c with c sliding 1 → 4 → 7; y = x² − 2x − 8 for inequalities; the tangent y = 2x + 4 to
  // y = x² − 4x + 13. Curves blue, lines yellow, key points pink, x-terms green.
  video: {
    scenes: [
      {
        chapter: 'Three questions',
        layout: 'split',
        figure: {view: [-1, 7, -5, 7], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Every quadratic graph is a parabola. Three questions unlock most exam questions about it.',
            do: [{title: 'Quadratics'}, {draw: {fn: 'x^2-6x+5', color: 'blue', label: '$y = x^2 - 6x + 5$'}}]},
          {say: 'Where is the vertex? How often does it cross the x axis? Where is it below the axis?',
            do: [{list: ['Where is the vertex?', 'How many roots?', 'Where is it below the axis?']},
              {draw: [{point: [3, -4], color: 'pink'}, {point: [1, 0], color: 'pink'}, {point: [5, 0], color: 'pink'}]},
              {draw: {shade: {fn: 'x^2-6x+5', from: 1, to: 5}, color: 'green'}}]},
          {say: 'Three tools answer them: completing the square, the discriminant, and a sketch.',
            do: [{text: 'Tools: completing the square, the discriminant, a sketch.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Completing the square',
        layout: 'split',
        figure: {view: [-1.2, 8.7, -1, 7.3], equal: true},
        beats: [
          {say: 'Picture x squared plus six x as an area: an x by x square, and a strip six by x.',
            do: [{title: 'Completing the square'}, {math: 'x^2 + 6x', id: 'e'},
              {draw: [{rect: [[0, 0], 4.5, 4.5], color: 'blue', fill: true, label: '$x^2$'}, {rect: [[4.5, 0], 3.6, 4.5], id: 's6', color: 'green', fill: true, label: '$6x$'},
                {label: [2.25, -0.45], text: '$x$'}, {label: [-0.45, 2.25], text: '$x$'}, {label: [6.3, -0.45], text: '$6$', id: 'l6'}]}]},
          {say: 'Cut the strip in half: two strips, each three by x.',
            do: [{fade: 's6'}, {fade: 'l6'},
              {draw: [{poly: [[4.5, 0], [6.3, 0], [6.3, 4.5], [4.5, 4.5]], color: 'green', fill: true, label: '$3x$'},
                {poly: [[6.3, 0], [8.1, 0], [8.1, 4.5], [6.3, 4.5]], id: 'sb', color: 'green', fill: true, label: '$3x$'},
                {label: [5.4, -0.45], text: '$3$'}, {label: [7.2, -0.45], text: '$3$', id: 'l3'}]}]},
          {say: 'Now swing one half round, to sit along the top of the square.',
            do: [{fade: 'l3'}, {animate: {id: 'sb', to: {poly: [[4.5, 4.5], [4.5, 6.3], [0, 6.3], [0, 4.5]]}, dur: 1.8}},
              {draw: {label: [-0.45, 5.4], text: '$3$'}, at: 2.2}]},
          {say: 'It is nearly a square of side x plus three, missing only a corner: three by three, nine.',
            do: [{draw: [{rect: [[4.5, 4.5], 1.8, 1.8], color: 'pink', dashed: true, label: '$9$'}, {label: [3.15, 6.75], text: '$x + 3$'}]}]},
          {say: 'So x squared plus six x is x plus three, all squared, minus nine.',
            do: [{math: '= (x + 3)^2 - 9', id: 'ans'}, {box: 'ans'}]},
          {say: 'The rule: halve the coefficient of x, then subtract the square of that half.',
            do: [{math: 'x^2 + bx = \\left(x + \\tfrac{b}{2}\\right)^2 - \\left(\\tfrac{b}{2}\\right)^2', id: 'rule'}, {text: 'Halve, square, subtract.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'The vertex',
        layout: 'split',
        figure: {view: [-1, 7, -6, 26], axes: true, grid: true, ticks: [1, 4], axisLabels: ['x', 'y']},
        beats: [
          {say: 'For x squared minus six x plus five, halve the minus six: x minus three, squared, minus nine, plus five.',
            do: [{title: 'Finding the vertex'}, {math: 'y = x^2 - 6x + 5', id: 'e1'}, {math: '= (x - 3)^2 - 9 + 5', id: 'e2'}, {draw: {fn: 'x^2-6x+5', color: 'blue'}}]},
          {say: 'That is x minus three, squared, minus four.',
            do: [{math: '= (x - 3)^2 - 4', id: 'e3'}, {box: 'e3'}]},
          {say: 'A square is never negative, so y is least when the bracket is zero: the vertex, three, minus four.',
            do: [{draw: {seg: [[3, -5.8], [3, 25]], color: 'muted', dashed: true}},
              {draw: {point: [3, -4], color: 'pink', label: '$(3, -4)$', anchor: 'se'}}]},
          {say: 'With a number in front, take it out of the first two terms first.',
            do: [{clear: 'all'}, {math: 'y = 2x^2 - 12x + 23', id: 'f1'}, {math: '= 2(x^2 - 6x) + 23', id: 'f2'}, {draw: {fn: '2x^2-12x+23', color: 'green'}}]},
          {say: 'Complete the square inside. The minus nine is in the bracket, so it is doubled: minus eighteen.',
            do: [{math: '= 2[(x - 3)^2 - 9] + 23', id: 'f3'}, {math: '= 2(x - 3)^2 - 18 + 23', id: 'f4', note: 'the $-9$ is doubled'}]},
          {say: 'So it is two lots of x minus three squared, plus five: vertex three, five.',
            do: [{math: '= 2(x - 3)^2 + 5', id: 'f5'}, {box: 'f5'},
              {draw: {point: [3, 5], color: 'pink', label: '$(3, 5)$', anchor: 'se'}}]}
        ]
      },
      {
        chapter: 'The discriminant',
        layout: 'split',
        figure: {view: [-2, 6, -4, 8], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'In the quadratic formula, the part under the square root, b squared minus four a c, is the discriminant.',
            do: [{title: 'The discriminant'}, {math: 'x = \\dfrac{-b \\pm \\sqrt{\\cpink{b^2 - 4ac}}}{2a}', id: 'qf'},
              {draw: {fn: 'x^2-4x+c', params: {c: 1}, id: 'P', color: 'blue'}}]},
          {say: 'For x squared minus four x plus one, it is sixteen minus four: twelve. Positive: two roots, crossing the axis twice.',
            do: [{math: 'x^2 - 4x + 1', id: 'eq'}, {math: 'b^2 - 4ac = 16 - 4 = 12 > 0', id: 'd'}]},
          {say: 'Raise the constant to four. Sixteen minus sixteen is zero: the curve just touches the axis. One repeated root.',
            do: [{animate: {id: 'P', to: {params: {c: 4}}, dur: 1.8}}, {replace: 'eq', math: 'x^2 - 4x + 4'},
              {replace: 'd', math: 'b^2 - 4ac = 16 - 16 = 0'}, {draw: {point: [2, 0], id: 'T', color: 'pink'}, at: 2}]},
          {say: 'Raise it to seven: minus twelve. A negative has no real square root, so no real roots. The curve misses the axis.',
            do: [{fade: 'T'}, {animate: {id: 'P', to: {params: {c: 7}}, dur: 1.8}}, {replace: 'eq', math: 'x^2 - 4x + 7'},
              {replace: 'd', math: 'b^2 - 4ac = 16 - 28 = -12 < 0'}]},
          {say: 'So the sign decides: positive, two distinct roots; zero, one repeated root; negative, none.',
            do: [{fade: 'qf'}, {list: ['$> 0$: two distinct real roots', '$= 0$: one repeated root', '$< 0$: no real roots']}]}
        ]
      },
      {
        chapter: 'Inequalities',
        layout: 'split',
        figure: {view: [-4, 6, -10, 8], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'To solve x squared minus two x minus eight less than zero, first solve it equal to zero: minus two, or four.',
            do: [{title: 'Quadratic inequalities'}, {math: 'x^2 - 2x - 8 < 0', id: 'i'}, {math: '(x + 2)(x - 4) = 0 \\Rightarrow x = -2,\\ 4', id: 'cv', note: 'critical values'}, {draw: [{point: [-2, 0], color: 'pink'}, {point: [4, 0], color: 'pink'}]}]},
          {say: 'Sketch the U shape through those critical values.',
            do: [{draw: {fn: 'x^2-2x-8', color: 'blue', label: '$y = x^2 - 2x - 8$'}}]},
          {say: 'Less than zero means below the axis: between the critical values.',
            do: [{draw: {shade: {fn: 'x^2-2x-8', from: -2, to: 4}, color: 'green'}}, {math: '-2 < x < 4', id: 'a1'}, {box: 'a1'}]},
          {say: 'Greater than zero would be the outer parts: x less than minus two, or greater than four.',
            do: [{draw: [{fn: 'x^2-2x-8', domain: [-4, -2], color: 'orange'}, {fn: 'x^2-2x-8', domain: [4, 6], color: 'orange'}]},
              {math: 'x < -2 \\text{ or } x > 4', id: 'a2', note: 'for $> 0$'}]},
          {say: 'Never square root an inequality. x squared less than nine is not x less than three: minus five squared is twenty five.',
            do: [{math: '\\cmuted{x^2 < 9 \\Rightarrow x < 3}', id: 'w', note: 'wrong'}, {strike: 'w'}, {math: 'x^2 < 9 \\Rightarrow -3 < x < 3', id: 'r'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-7, 7, -20, 30], axes: true, grid: true, ticks: [2, 10], axisLabels: ['k', 'y']},
        beats: [
          {say: 'Your turn. For which k does x squared plus k x plus four equal zero have two distinct real roots?',
            do: [{title: 'Your turn'}, {math: 'x^2 + kx + 4 = 0', id: 'q'},
              {try: 'Find the set of values of $k$ for which $x^2 + kx + 4 = 0$ has two distinct real roots.', seconds: 8}]},
          {say: 'You need a positive discriminant: k squared minus sixteen, greater than zero.',
            do: [{answer: '$k^2 - 16 > 0$, so $k < -4$ or $k > 4$'}, {math: 'k^2 - 4 \\times 1 \\times 4 > 0', id: 'd1'}, {math: 'k^2 - 16 > 0', id: 'd2'},
              {draw: {fn: 'x^2-16', color: 'blue', label: '$y = k^2 - 16$'}}]},
          {say: 'That is a quadratic inequality in k, with critical values minus four and four.',
            do: [{draw: [{point: [-4, 0], color: 'pink'}, {point: [4, 0], color: 'pink'}]}]},
          {say: 'It is positive outside them: k less than minus four, or k greater than four.',
            do: [{draw: [{fn: 'x^2-16', domain: [-7, -4], color: 'orange'}, {fn: 'x^2-16', domain: [4, 7], color: 'orange'}]},
              {math: 'k < -4 \\text{ or } k > 4', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1, 7, -1, 21], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Exam style. The line y equals two x plus k is a tangent to this curve. Find k, and the point of contact.',
            do: [{title: 'Exam-style'}, {text: 'The line $y = 2x + k$ is a tangent to $y = x^2 - 4x + 13$. Find $k$ and the point of contact.'},
              {draw: [{fn: 'x^2-4x+13', color: 'blue'}, {fn: '2x+k', params: {k: 8}, id: 'L', color: 'yellow', label: '$y = 2x + k$', labelAt: 0.5, anchor: 'se'}]}]},
          {say: 'Where they meet, the y values are equal. Collect everything on one side.',
            do: [{math: 'x^2 - 4x + 13 = 2x + k', id: 'm1'}, {math: 'x^2 - 6x + (13 - k) = 0', id: 'm2'},
              {draw: [{point: [1, 10], id: 'p1', color: 'pink'}, {point: [5, 18], id: 'p2', color: 'pink'}]}]},
          {say: 'Here the line cuts the curve twice. Lower it until it just touches: that is a tangent.',
            do: [{fade: 'p1'}, {fade: 'p2'}, {animate: {id: 'L', to: {params: {k: 4}}, dur: 2.2}}]},
          {say: 'Touching once means a repeated root, so the discriminant is zero.',
            do: [{math: '36 - 4(13 - k) = 0', id: 'm3', note: 'repeated root'}]},
          {say: 'Thirty six minus fifty two plus four k is zero, so k equals four.',
            do: [{math: '36 - 52 + 4k = 0 \\Rightarrow k = 4', id: 'k'}, {box: 'k'}]},
          {say: 'With k equal to four, x minus three, squared, is zero: x is three, and y is ten.',
            do: [{math: 'x^2 - 6x + 9 = (x - 3)^2 = 0', id: 'm5'}, {math: 'x = 3,\\quad y = 2(3) + 4 = 10', id: 'm6'}, {box: 'm6'},
              {draw: {point: [3, 10], color: 'pink', label: '$(3, 10)$', anchor: 'nw'}}]},
          {say: 'For k less than four, the line misses the curve.',
            do: [{animate: {id: 'L', to: {params: {k: 1}}, dur: 1.8}}, {text: '$k < 4$: they do not meet. $k > 4$: two points.', tone: 'muted'}]}
        ]
      },
      {
        chapter: 'In disguise',
        layout: 'board',
        beats: [
          {say: 'Some equations are quadratics in disguise. In x to the four minus five x squared plus four, let u equal x squared.',
            do: [{title: 'Quadratics in disguise'}, {math: 'x^4 - 5x^2 + 4 = 0', id: 'e'}, {math: 'u = x^2:\\quad u^2 - 5u + 4 = 0', id: 'u'}]},
          {say: 'It factorises, so u is one or four.',
            do: [{math: '(u - 1)(u - 4) = 0 \\quad\\Rightarrow\\quad u = 1 \\text{ or } u = 4', id: 'uf'}]},
          {say: 'Do not stop at u. x squared is one or four, so x is plus or minus one, or plus or minus two.',
            do: [{math: '\\cmuted{x = 1 \\text{ or } x = 4}', id: 'w', note: 'wrong: these are $u$'}, {strike: 'w'},
              {math: 'x^2 = 1 \\text{ or } 4 \\quad\\Rightarrow\\quad x = \\pm 1,\\ \\pm 2', id: 'a'}, {box: 'a'}]},
          {say: 'Your turn. Solve x minus five root x plus six equals zero.',
            do: [{clear: 'board'}, {math: 'x - 5\\sqrt{x} + 6 = 0', id: 't'}, {try: 'Solve $x - 5\\sqrt{x} + 6 = 0$. Let $u = \\sqrt{x}$.', seconds: 8}]},
          {say: 'With u as root x, u is two or three. Square them: x is four or nine.',
            do: [{answer: '$u = 2$ or $u = 3$, so $x = 4$ or $x = 9$'}, {math: 'u^2 - 5u + 6 = (u - 2)(u - 3) = 0', id: 't2'}, {math: 'x = 4 \\text{ or } x = 9', id: 't3'}]},
          {say: 'If u comes out negative, reject it: a square root is never negative.',
            do: [{text: 'Reject any negative value of $u = \\sqrt{x}$.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-2, 6, -4, 8], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap. Complete the square to find the vertex: take out a, halve, and subtract the square.',
            do: [{title: 'Recap'}, {text: 'Completed square $a(x - h)^2 + k$: vertex $(h, k)$'},
              {draw: [{fn: 'x^2-4x+1', color: 'blue'}, {point: [2, -3], color: 'pink', label: '$(2, -3)$', anchor: 'se'}]}]},
          {say: 'The discriminant counts the roots, and a tangent means it is zero.',
            do: [{text: '$b^2 - 4ac$: $> 0$ two roots, $= 0$ repeated root (tangent), $< 0$ none'},
              {draw: [{fn: 'x^2-4x+4', color: 'green'}, {fn: 'x^2-4x+7', color: 'yellow'}]}]},
          {say: 'For inequalities: critical values, a sketch, then between or outside. Now try the practice questions.',
            do: [{text: 'Inequalities: critical values, sketch, then between or outside.'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
