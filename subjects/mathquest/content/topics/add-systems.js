// Nonlinear systems and intersections (0606 Additional Mathematics 5.1, 8.1, 8.2): solve a linear equation with a
// curve (circle, parabola, xy = k, symmetric pairs, ratios such as xy^2 / xy) by substitution; use the
// discriminant to decide whether a line is a chord (two points), a tangent (one) or misses; tangency conditions
// with a parameter; circle (x-a)^2 + (y-b)^2 = r^2 with a line, chord length. The Extended basics (whole-number
// and rounded answers, no discriminant) belong to `nonlinear-systems`. Circle tangents and two circles are left out.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** Axes figure for a practice card. */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: view[3] - view[2] > 24 ? 5 : view[3] - view[2] > 11 ? 2 : 1, equal: true, items});
/** "x + 2" style: a line y = mx + c in TeX. */
const lineTex = (m, c) => `y = ${tex.poly([m, c])}`;

const TRIPLES = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [4, 3, 5], [12, 5, 13]];

/**
 * Every "nice" line-and-circle pair x² + y² = R2 and y = mx + c that meet at two lattice points, built once.
 * Each entry: {R2, m, c, a: [x1, y1], b: [x2, y2]} with x1 < x2.
 */
const CHORDS = (() => {
  const out = [], seen = new Set();
  for (const R2 of [10, 13, 20, 25, 26, 29, 34, 37, 40, 41, 45, 50, 52, 53, 58, 61, 65]) {
    const pts = [];
    for (let x = -8; x <= 8; x++) for (let y = -8; y <= 8; y++) if (x * x + y * y === R2) pts.push([x, y]);
    for (const [x1, y1] of pts) {
      for (const m of [-3, -2, -1, 1, 2, 3]) {
        const c = y1 - m * x1;
        if (c === 0) continue;
        const x2 = (-2 * m * c) / (1 + m * m) - x1;
        if (!Number.isInteger(x2) || x2 === x1) continue;
        const y2 = m * x2 + c, key = `${R2}|${m}|${c}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const [a, b] = x1 < x2 ? [[x1, y1], [x2, y2]] : [[x2, y2], [x1, y1]];
        out.push({R2, m, c, a, b});
      }
    }
  }
  return out;
})();

export default {
  id: 'add-systems',
  title: 'Nonlinear systems and intersections',
  unit: 'systems',
  tier: 'additional',
  requires: ['nonlinear-systems', 'quad-inequalities'],
  syllabus: {'0606': ['5.1', '8.1', '8.2']},
  summary: 'Solve a line with a circle or curve by substitution, and use the discriminant to tell a chord from a tangent from a miss.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Where does a straight path meet a circular pond, or a signal beam touch a curved dish? Each time the answer is a pair of simultaneous equations with one of them curved, and the discriminant tells you before you solve whether there is anything to find.',
    sections: [
      {
        title: 'Substitute, solve, pair up',
        body: [
          'When one equation is linear and the other is curved, **substitution** always works. Make $y$ (or $x$) the subject of the **linear** equation, put that expression into the curved one, and you get a single equation in one unknown: usually a quadratic.',
          'Solve the quadratic. Then use the **linear** equation again to find the partner of each root. Every solution is a **pair** $(x, y)$, and each pair is a point where the two graphs cross.',
          'Put the substituted expression in brackets. $x^2 + y^2 = 13$ with $y = 5 - x$ becomes $x^2 + (5 - x)^2 = 13$, and $(5 - x)^2 = 25 - 10x + x^2$ has a middle term.'
        ],
        tip: 'Use the linear equation to find $y$. If you use the curve instead, you will invent extra pairs that do not lie on the line.'
      },
      {
        title: 'Awkward-looking pairs',
        body: [
          'Some pairs look different but still reduce to a quadratic. For $x + y = 5$ and $xy = 6$, substitute $y = 5 - x$ into $xy = 6$ and you get $5x - x^2 = 6$, which rearranges to $x^2 - 5x + 6 = 0$.',
          'For $xy^2 = 4$ and $xy = 3$, **divide** the equations: $\\dfrac{xy^2}{xy} = y = \\dfrac{4}{3}$. Then $x = \\dfrac{3}{y}$. Dividing removes a whole unknown in one step. Fractions are cleared by multiplying through by the denominators first: for example $\\dfrac{x}{y} + \\dfrac{y}{x} = 2$ becomes $x^2 + y^2 = 2xy$ after multiplying by $xy$.'
        ]
      },
      {
        title: 'Chord, tangent or miss: the discriminant',
        body: [
          'After substituting you have $ax^2 + bx + c = 0$. Its **discriminant** $b^2 - 4ac$ tells you how many crossing points there are, without solving.',
          '$b^2 - 4ac > 0$: two points, so the line is a **chord** (it cuts the curve twice). $b^2 - 4ac = 0$: a repeated root, one point: the line is a **tangent**, it just touches. $b^2 - 4ac < 0$: no real roots, so the line misses the curve.',
          'To make a line a tangent for an unknown $k$, form the quadratic with $k$ in it, set $b^2 - 4ac = 0$ and solve for $k$. For a line to meet a curve, use $b^2 - 4ac \\ge 0$; to miss it, $b^2 - 4ac < 0$.'
        ],
        formula: 'b^2 - 4ac \\;\\begin{cases} > 0 & \\text{two points (chord)} \\\\ = 0 & \\text{one point (tangent)} \\\\ < 0 & \\text{no points} \\end{cases}',
        tip: 'A repeated root means the two answers have collapsed into one. That is exactly what touching looks like on a graph.'
      },
      {
        title: 'Circles',
        body: [
          'A circle with centre $(a, b)$ and radius $r$ has equation $(x - a)^2 + (y - b)^2 = r^2$. With the centre at the origin it is $x^2 + y^2 = r^2$.',
          'To find where a line meets it, substitute the line and solve as before. If the line meets the circle at $A$ and $B$, the chord length is the distance between them: $AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.'
        ],
        formula: '(x - a)^2 + (y - b)^2 = r^2'
      }
    ],
    keyFacts: [
      {label: 'Circle, centre $(a, b)$, radius $r$', tex: '(x - a)^2 + (y - b)^2 = r^2'},
      {label: 'Line and curve: number of intersections from $ax^2 + bx + c = 0$', tex: 'b^2 - 4ac > 0,\\ =0,\\ <0 \\;\\Rightarrow\\; 2,\\ 1,\\ 0'},
      {label: 'A tangent gives a repeated root', tex: 'b^2 - 4ac = 0'},
      {label: 'Length of a chord $AB$', tex: 'AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A line and a circle',
      level: 1,
      question: 'Solve the simultaneous equations $y = x - 1$ and $x^2 + y^2 = 25$.',
      steps: [
        {text: 'The line is already $y = \\dots$, so substitute it into the circle. Use brackets so the whole expression is squared.', tex: 'x^2 + (x - 1)^2 = 25'},
        {text: 'Expand the bracket: $(x - 1)^2 = x^2 - 2x + 1$. There is a middle term.', tex: 'x^2 + x^2 - 2x + 1 = 25'},
        {text: 'Collect everything on one side and divide by $2$ to make the quadratic simpler.', tex: '2x^2 - 2x - 24 = 0 \\;\\Rightarrow\\; x^2 - x - 12 = 0'},
        {text: 'Factorise and solve.', tex: '(x - 4)(x + 3) = 0 \\;\\Rightarrow\\; x = 4 \\text{ or } x = -3'},
        {text: 'Find each partner $y$ from the **linear** equation, $y = x - 1$.', tex: 'x = 4: y = 3 \\qquad x = -3: y = -4'},
        {text: 'Check one pair in the circle: $4^2 + 3^2 = 25$ and $(-3)^2 + (-4)^2 = 25$.'}
      ],
      answer: '$(4, 3)$ and $(-3, -4)$'
    },
    {
      title: 'Dividing the equations',
      level: 2,
      question: 'Solve $xy^2 = 4$ and $xy = 3$.',
      steps: [
        {text: 'There is no linear equation, but both have the same factors. Dividing the first equation by the second cancels $x$ and one $y$.', tex: '\\dfrac{xy^2}{xy} = \\dfrac{4}{3} \\;\\Rightarrow\\; y = \\dfrac{4}{3}'},
        {text: 'Put this into the simpler equation $xy = 3$ to find $x$.', tex: 'x \\times \\dfrac{4}{3} = 3 \\;\\Rightarrow\\; x = \\dfrac{9}{4}'},
        {text: 'Check in the first equation: $\\dfrac{9}{4} \\times \\dfrac{16}{9} = 4$.'}
      ],
      answer: '$x = \\dfrac{9}{4},\\ y = \\dfrac{4}{3}$'
    },
    {
      title: 'Exam-style: finding when a line is a tangent',
      level: 3,
      question: 'The line $y = 2x + k$ is a tangent to the circle $x^2 + y^2 = 20$. Find the two possible values of $k$ and the coordinates of the point of contact for $k > 0$.',
      steps: [
        {text: 'Substitute the line into the circle to get a quadratic in $x$.', tex: 'x^2 + (2x + k)^2 = 20'},
        {text: 'Expand and collect. Keep $k$ as a letter.', tex: '5x^2 + 4kx + k^2 - 20 = 0'},
        {text: 'A tangent touches once, so there is a repeated root: the discriminant is zero. Here $a = 5$, $b = 4k$, $c = k^2 - 20$.', tex: '(4k)^2 - 4(5)(k^2 - 20) = 0'},
        {text: 'Simplify: $16k^2 - 20k^2 + 400 = 0$, so $4k^2 = 400$.', tex: 'k^2 = 100 \\;\\Rightarrow\\; k = 10 \\text{ or } k = -10'},
        {text: 'For $k = 10$ the quadratic is $5x^2 + 40x + 80 = 0$, which is $5(x + 4)^2 = 0$, so $x = -4$. Then $y = 2(-4) + 10 = 2$.', tex: '(-4, 2)'},
        {text: 'Check on the circle: $(-4)^2 + 2^2 = 16 + 4 = 20$.'}
      ],
      answer: '$k = 10$ or $k = -10$; the point of contact for $k = 10$ is $(-4, 2)$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Squaring a bracket term by term: $x^2 + (5 - x)^2 = 13$ becomes $x^2 + 25 - x^2 = 13$.',
      right: '$(5 - x)^2 = 25 - 10x + x^2$, so $2x^2 - 10x + 12 = 0$.',
      why: 'The bracket is multiplied by itself, so there are four products and the two middle ones make $-10x$. Test $x = 1$: $(5 - 1)^2 = 16$, but $25 - 1 = 24$.'
    },
    {
      wrong: 'Stopping when you have the $x$ values, or pairing each $x$ with both $y$ values: "$x = 2$ or $3$, $y = 2$ or $3$".',
      right: 'Find each $y$ from the linear equation: $x = 2$ gives $y = 3$, and $x = 3$ gives $y = 2$. Answer: $(2, 3)$ and $(3, 2)$.',
      why: 'The solutions are points. Only the pairs that satisfy the line are on it, and $(2, 2)$ is not: $2 + 2 \\neq 5$.'
    },
    {
      wrong: 'Saying a discriminant of $0$ means "no intersection".',
      right: '$b^2 - 4ac = 0$ means exactly one point (a tangent). It is $b^2 - 4ac < 0$ that means no intersection.',
      why: 'A zero discriminant gives a repeated root such as $(x - 2)^2 = 0$, which still has the solution $x = 2$. The line touches the curve there.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The line $y = x + 2$ meets the curve $y = x^2$ at two points. Find the $x$-coordinates of the points.',
      figure: grid([-3, 4, -1, 9], [{fn: 'x^2', color: 'blue'}, {fn: 'x+2', color: 'yellow'}]),
      answer: {type: 'set', values: [-1, 2]},
      hint: 'At a crossing point both $y$-values are equal, so set $x^2 = x + 2$ and rearrange to zero.',
      solution: ['$x^2 = x + 2$, so $x^2 - x - 2 = 0$.', '$(x - 2)(x + 1) = 0$, so $x = 2$ or $x = -1$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The line $y = 3$ meets the circle $x^2 + y^2 = 25$. Find the $x$-coordinates of the points where they meet.',
      figure: grid([-7, 7, -6, 6], [{circle: [[0, 0], 5], color: 'blue'}, {fn: '3', color: 'yellow'}]),
      answer: {type: 'set', values: [-4, 4]},
      hint: 'Substitute $y = 3$ into the circle equation.',
      solution: ['$x^2 + 3^2 = 25$, so $x^2 = 16$.', '$x = 4$ or $x = -4$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Substitute $y = x + 1$ into $x^2 + y^2 = 13$. Which equation do you get?',
      answer: {type: 'mcq', choices: ['$2x^2 + 2x - 12 = 0$', '$2x^2 + 1 - 13 = 0$', '$x^2 + x + 1 = 13$', '$2x^2 + 2x + 1 = 0$'], correct: 0,
        why: {1: 'You squared $(x + 1)$ as $x^2 + 1$ and missed the middle term $2x$.',
          2: 'You replaced $y^2$ with $y$ (the $x + 1$) instead of squaring the bracket, giving $x^2 + x + 1$.',
          3: 'You did not subtract $13$ from both sides: $2x^2 + 2x + 1 = 13$ becomes $2x^2 + 2x - 12 = 0$.'}},
      hint: 'Replace $y$ by $(x + 1)$ in brackets, expand $(x + 1)^2$, then move the $13$ across.',
      solution: ['$x^2 + (x + 1)^2 = 13$', '$x^2 + x^2 + 2x + 1 = 13$, so $2x^2 + 2x - 12 = 0$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Solve $x + y = 7$ and $xy = 12$. Give the two values of $x$.',
      answer: {type: 'set', values: [3, 4]},
      hint: 'Make $y$ the subject of the linear equation and substitute it into $xy = 12$.',
      solution: ['$y = 7 - x$, so $x(7 - x) = 12$.', '$x^2 - 7x + 12 = 0$, so $(x - 3)(x - 4) = 0$.', '$x = 3$ or $x = 4$ (the pairs are $(3, 4)$ and $(4, 3)$).']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The line $y = 2x$ meets the curve $xy = 8$ in two places. Find the coordinates of the point in the first quadrant (where $x > 0$ and $y > 0$).',
      answer: {type: 'point', value: [2, 4]},
      hint: 'Replace $y$ by $2x$ in $xy = 8$. You will get $x^2 = $ something, with two roots: choose the positive one.',
      solution: ['$x(2x) = 8$, so $2x^2 = 8$ and $x^2 = 4$.', '$x > 0$ gives $x = 2$, and $y = 2x = 4$.', 'The point is $(2, 4)$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'The line $y = x + 1$ meets the circle $x^2 + y^2 = 25$ at two points. Find the coordinates of the point where $x > 0$.',
      figure: grid([-7, 7, -6, 6], [{circle: [[0, 0], 5], color: 'blue'}, {fn: 'x+1', color: 'yellow'}]),
      answer: {type: 'point', value: [3, 4]},
      hint: 'Substitute $y = x + 1$, expand, and collect to a quadratic. Divide by $2$ before factorising.',
      solution: ['$x^2 + (x + 1)^2 = 25$, so $2x^2 + 2x - 24 = 0$.', '$x^2 + x - 12 = 0$, so $(x + 4)(x - 3) = 0$.', '$x > 0$ gives $x = 3$, and $y = 3 + 1 = 4$. The point is $(3, 4)$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'How many points do the line $y = x + 5$ and the circle $x^2 + y^2 = 9$ have in common?',
      answer: {type: 'mcq', choices: ['None', 'One: the line is a tangent', 'Two', 'It depends on $x$'], correct: 0,
        why: {1: 'A tangent needs the discriminant to be exactly $0$. Here it is negative.',
          2: 'Two points need a positive discriminant. Here it is negative, so there are no real roots.',
          3: 'The number of points is fixed by the two equations: the discriminant decides it.'}},
      hint: 'Substitute, simplify to $ax^2 + bx + c = 0$ and find $b^2 - 4ac$.',
      solution: ['$x^2 + (x + 5)^2 = 9$, so $2x^2 + 10x + 16 = 0$, which is $x^2 + 5x + 8 = 0$.', '$b^2 - 4ac = 25 - 32 = -7 < 0$.', 'No real roots: the line misses the circle.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The line $y = 4x + k$ is a tangent to the curve $y = x^2 + 2$. Find the value of $k$.',
      answer: {type: 'number', value: -2},
      hint: 'Equate the two $y$ expressions, rearrange to $x^2 + \\dots = 0$ and make the discriminant zero.',
      solution: ['$x^2 + 2 = 4x + k$, so $x^2 - 4x + (2 - k) = 0$.', 'Tangent: $b^2 - 4ac = 16 - 4(2 - k) = 0$.', '$8 + 4k = 0$, so $k = -2$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The line $y = 2x - 1$ touches the curve $y = x^2 - 4x + 8$ at exactly one point. Find the coordinates of the point.',
      figure: grid([-1, 6, -2, 12], [{fn: 'x^2-4x+8', color: 'blue'}, {fn: '2x-1', color: 'yellow'}]),
      answer: {type: 'point', value: [3, 5]},
      hint: 'Equate the two expressions for $y$. A tangent gives a repeated root: a perfect square.',
      solution: ['$x^2 - 4x + 8 = 2x - 1$, so $x^2 - 6x + 9 = 0$.', '$(x - 3)^2 = 0$, so $x = 3$ and $y = 2(3) - 1 = 5$.', 'The point is $(3, 5)$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Solve the simultaneous equations $xy^2 = 4$ and $xy = 3$. Find the value of $x$.',
      answer: {type: 'number', value: 2.25, exact: '9/4'},
      hint: 'Divide the first equation by the second to find $y$, then use $xy = 3$.',
      solution: ['$\\dfrac{xy^2}{xy} = \\dfrac{4}{3}$, so $y = \\dfrac{4}{3}$.', '$x \\times \\dfrac{4}{3} = 3$, so $x = \\dfrac{9}{4}$.']
    },
    {
      id: 'q11', level: 3, calc: true,
      prompt: 'The line $x + y = 8$ meets the circle $x^2 + y^2 = 50$ at the points $A$ and $B$. Find the length of $AB$, correct to 3 significant figures.',
      figure: grid([-9, 10, -9, 10], [{circle: [[0, 0], Math.sqrt(50)], color: 'blue'}, {fn: '8-x', color: 'yellow'}]),
      answer: {type: 'number', value: Math.sqrt(72), sf: 3},
      hint: 'Find both points first. Make $y$ the subject of the line, substitute, solve for $x$, then use the distance formula.',
      solution: ['$y = 8 - x$, so $x^2 + (8 - x)^2 = 50$, giving $2x^2 - 16x + 14 = 0$.', '$x^2 - 8x + 7 = 0$, so $(x - 1)(x - 7) = 0$: $A(1, 7)$ and $B(7, 1)$.', '$AB = \\sqrt{(7 - 1)^2 + (1 - 7)^2} = \\sqrt{72} = 8.49$ (3 s.f.).']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'The line $y = x + k$ is a tangent to the circle $x^2 + y^2 = 8$. Find the two possible values of $k$.',
      answer: {type: 'set', values: [-4, 4], var: 'k'},
      hint: 'Substitute, simplify to $ax^2 + bx + c = 0$ with $k$ inside $b$ and $c$, and put $b^2 - 4ac = 0$.',
      solution: ['$x^2 + (x + k)^2 = 8$, so $2x^2 + 2kx + k^2 - 8 = 0$.', '$b^2 - 4ac = (2k)^2 - 8(k^2 - 8) = 64 - 4k^2 = 0$.', '$k^2 = 16$, so $k = 4$ or $k = -4$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The line $y = 2x + k$ does not meet the curve $y = x^2 + 5$, where $k$ is an integer. Find the largest possible value of $k$.',
      answer: {type: 'number', value: 3},
      hint: 'No intersection means the discriminant is negative. Form the quadratic first and keep $k$ in it.',
      solution: ['$x^2 + 5 = 2x + k$, so $x^2 - 2x + (5 - k) = 0$.', '$b^2 - 4ac = 4 - 4(5 - k) = 4k - 16 < 0$, so $k < 4$.', 'The largest integer is $k = 3$. (At $k = 4$ the line is a tangent, so it does meet the curve.)']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The line $y = x + 1$ meets the circle $(x - 1)^2 + (y - 2)^2 = 8$ at $A$ and $B$, where $A$ has the greater $x$-coordinate. Find the coordinates of $A$.',
      figure: grid([-4, 6, -2, 6], [{circle: [[1, 2], Math.sqrt(8)], color: 'blue'}, {fn: 'x+1', color: 'yellow'}]),
      answer: {type: 'point', value: [3, 4]},
      hint: 'Substitute $y = x + 1$ into the circle. Notice that $y - 2 = x - 1$, so you get a neat equation.',
      solution: ['$(x - 1)^2 + (x + 1 - 2)^2 = 8$, so $2(x - 1)^2 = 8$.', '$(x - 1)^2 = 4$, so $x = 3$ or $x = -1$.', 'The greater is $x = 3$, with $y = 3 + 1 = 4$. $A = (3, 4)$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // A line crossing y = x² : the quadratic has whole-number roots p and q
      id: 'g-parabola-line', level: 1,
      make(r) {
        let p, q;
        do { p = r.int(-4, 4); q = r.int(-4, 4); } while (p === q || p + q === 0 || p * q === 0);
        const s = p + q, d = p * q;
        const line = lineTex(s, -d);
        const ask = r.chance(0.5);
        return {
          level: 1, calc: false,
          prompt: ask
            ? `The line $${line}$ meets the curve $y = x^2$ at two points. Find the $x$-coordinates of the points.`
            : `Find the $x$-values where the graphs of $y = x^2$ and $${line}$ cross.`,
          answer: {type: 'set', values: [p, q]},
          hint: 'At a crossing point the two $y$-values are equal. Set them equal, rearrange so the right-hand side is zero, then factorise.',
          solution: [`$x^2 = ${tex.poly([s, -d])}$`, `$${tex.poly([1, -s, d])} = 0$`, `$(x ${tex.signed(-p)})(x ${tex.signed(-q)}) = 0$, so $x = ${tex.num(p)}$ or $x = ${tex.num(q)}$.`]
        };
      }
    },
    {
      // A horizontal or vertical line cutting x² + y² = r² (Pythagorean triple)
      id: 'g-circle-axis-line', level: 1,
      make(r) {
        const [a, b, R] = r.pick(TRIPLES);
        const sg = r.sign();
        const horizontal = r.chance(0.5);
        const k = sg * b;
        const item = horizontal ? {fn: String(k), color: 'yellow'} : {seg: [[k, -R - 1], [k, R + 1]], color: 'yellow'};
        return {
          level: 1, calc: false,
          prompt: horizontal
            ? `The line $y = ${tex.num(k)}$ meets the circle $x^2 + y^2 = ${R * R}$. Find the $x$-coordinates of the points where they meet.`
            : `The line $x = ${tex.num(k)}$ meets the circle $x^2 + y^2 = ${R * R}$. Find the $y$-coordinates of the points where they meet.`,
          figure: grid([-R - 2, R + 2, -R - 2, R + 2], [{circle: [[0, 0], R], color: 'blue'}, item]),
          answer: {type: 'set', values: [-a, a], var: horizontal ? 'x' : 'y'},
          hint: `Substitute ${horizontal ? '$y' : '$x'} = ${tex.num(k)}$ into the circle equation, then take the square root (there are two roots).`,
          solution: [horizontal ? `$x^2 + ${par(k)}^2 = ${R * R}$, so $x^2 = ${R * R} - ${b * b} = ${a * a}$.` : `$${par(k)}^2 + y^2 = ${R * R}$, so $y^2 = ${R * R} - ${b * b} = ${a * a}$.`,
            `${horizontal ? '$x' : '$y'} = ${a}$ or ${horizontal ? '$x' : '$y'} = -${a}$.`]
        };
      }
    },
    {
      // x + y = s with x² + y² = t: symmetric pair with whole-number roots u and v
      id: 'g-sum-squares', level: 2,
      make(r) {
        let u, v;
        do { u = r.int(-5, 6); v = r.int(-5, 6); } while (u === v || u + v === 0 || u * v === 0);
        const s = u + v, t = u * u + v * v, uv = u * v;
        return {
          level: 2, calc: false,
          prompt: `Solve the simultaneous equations $x + y = ${tex.num(s)}$ and $x^2 + y^2 = ${t}$. Give the two values of $x$.`,
          answer: {type: 'set', values: [u, v]},
          hint: 'Make $y$ the subject of the linear equation and substitute into the other. Expand $(\\ldots - x)^2$ carefully, including the middle term.',
          solution: [`$y = ${tex.num(s)} - x$, so $x^2 + (${tex.num(s)} - x)^2 = ${t}$.`,
            `$${tex.poly([2, -2 * s, 2 * uv])} = 0$, so $${tex.poly([1, -s, uv])} = 0$.`,
            `$(x ${tex.signed(-u)})(x ${tex.signed(-v)}) = 0$, so $x = ${tex.num(u)}$ or $x = ${tex.num(v)}$.`]
        };
      }
    },
    {
      // Tangent: find k so that y = mx + k touches y = x² + bx + c
      id: 'g-tangent-k', level: 2,
      make(r) {
        let b, c, e, m;
        do { b = r.int(-5, 5); c = r.int(-4, 8); e = r.nonzero(-4, 4); m = b - 2 * e; } while (m === 0);
        const k = c - e * e, curve = tex.poly([1, b, c]);
        const ck = c === 0 ? '-k' : c > 0 ? `${c} - k` : `-${-c} - k`;
        const quadLine = `x^2 ${e > 0 ? '+' : '-'} ${2 * Math.abs(e)}x ${c === 0 ? '- k' : c > 0 ? `+ ${c} - k` : `- ${-c} - k`} = 0`;
        const expanded = `${4 * e * e}${c === 0 ? '' : ` ${c > 0 ? '-' : '+'} ${4 * Math.abs(c)}`} + 4k = 0`;
        return {
          level: 2, calc: false,
          prompt: `The line $y = ${tex.poly([m, 0])} + k$ is a tangent to the curve $y = ${curve}$. Find the value of $k$.`,
          answer: {type: 'number', value: k},
          hint: 'Equate the two expressions for $y$ and rearrange to $x^2 + \\ldots = 0$. A tangent gives a repeated root, so the discriminant is zero.',
          solution: [`$${curve} = ${tex.poly([m, 0])} + k$, so $${quadLine}$.`,
            `Tangent: $b^2 - 4ac = (${tex.num(2 * e)})^2 - 4(${ck}) = 0$, so $${expanded}$.`,
            `$4k = ${tex.num(4 * k)}$, so $k = ${tex.num(k)}$.`]
        };
      }
    },
    {
      // How many points does 3x + 4y = k meet x² + y² = r² in? (discriminant 64(25r² − k²))
      id: 'g-count-points', level: 2,
      make(r) {
        const R = r.int(1, 6), d = r.pick([-3, 0, 3]), sg = r.sign();
        const k = sg * (5 * R + d), D = 64 * (25 * R * R - k * k);
        const n = d < 0 ? 2 : d === 0 ? 1 : 0;
        const kk = k * k - 16 * R * R;
        return {
          level: 2, calc: true,
          prompt: `How many points do the line $3x + 4y = ${tex.num(k)}$ and the circle $x^2 + y^2 = ${R * R}$ have in common? Give $0$, $1$ or $2$.`,
          answer: {type: 'number', value: n},
          hint: 'Make $y$ the subject, substitute, and tidy to $ax^2 + bx + c = 0$. Then work out $b^2 - 4ac$.',
          solution: [`$y = \\dfrac{${tex.num(k)} - 3x}{4}$, so $x^2 + \\dfrac{(${tex.num(k)} - 3x)^2}{16} = ${R * R}$.`,
            `Multiply by $16$: $16x^2 + (${tex.num(k)} - 3x)^2 = ${16 * R * R}$, so $${tex.poly([25, -6 * k, kk])} = 0$.`,
            `$b^2 - 4ac = ${par(-6 * k)}^2 - 4(25)(${par(kk)}) = ${tex.num(D)}$.`,
            n === 2 ? 'This is positive: two points.' : n === 1 ? 'This is zero: one point (the line is a tangent).' : 'This is negative: no points (the line misses the circle).']
        };
      }
    },
    {
      // A line meeting a circle at two lattice points: find a point or the chord length
      id: 'g-chord', level: 3,
      make(r) {
        const {R2, m, c, a, b} = r.pick(CHORDS);
        const A = 1 + m * m, B = 2 * m * c, C = c * c - R2;
        const dx = b[0] - a[0], dy = b[1] - a[1], N = dx * dx + dy * dy;
        const line = lineTex(m, c);
        const mx = tex.poly([m, c]);
        const common = [`$x^2 + (${mx})^2 = ${R2}$, which simplifies to $${tex.poly([A, B, C])} = 0$.`,
          `Solving: $x = ${tex.num(a[0])}$ or $x = ${tex.num(b[0])}$.`,
          `Using $${line}$: $y = ${tex.num(a[1])}$ and $y = ${tex.num(b[1])}$. The points are $${pt(...a)}$ and $${pt(...b)}$.`];
        const f = Math.sqrt(N);
        const wantLength = r.chance(0.5) && !Number.isInteger(f);
        const dxs = Math.abs(dx), dys = Math.abs(dy);
        const view = [-Math.ceil(Math.sqrt(R2)) - 2, Math.ceil(Math.sqrt(R2)) + 2, -Math.ceil(Math.sqrt(R2)) - 2, Math.ceil(Math.sqrt(R2)) + 2];
        return {
          level: 3, calc: wantLength,
          prompt: wantLength
            ? `The line $${line}$ meets the circle $x^2 + y^2 = ${R2}$ at $A$ and $B$. Find the length of $AB$, correct to 3 significant figures.`
            : `The line $${line}$ meets the circle $x^2 + y^2 = ${R2}$ at $A$ and $B$, where $A$ has the greater $x$-coordinate. Find the coordinates of $A$.`,
          figure: grid(view, [{circle: [[0, 0], Math.sqrt(R2)], color: 'blue'}, {fn: plain(m, c), color: 'yellow'}]),
          answer: wantLength ? {type: 'number', value: f, sf: 3} : {type: 'point', value: b},
          hint: 'Substitute the line into the circle equation and solve the quadratic for $x$; the linear equation then gives each $y$.',
          solution: wantLength
            ? [...common, `$AB = \\sqrt{${dxs}^2 + ${dys}^2} = \\sqrt{${N}} = ${roundTo(f, 2).toFixed(2)}$ (3 s.f.: ${Number(f.toPrecision(3))}).`]
            : [...common, `$A$ has the greater $x$-coordinate, so $A = ${pt(...b)}$.`]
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
        figure: {view: [-6.5, 6.5, -5.5, 5.5], equal: true},
        beats: [
          {say: 'A straight path crosses a circular pond. Where exactly does it meet the edge? That is a pair of simultaneous equations, with one of them curved.',
            do: [{title: 'Line meets curve'}, {draw: [{circle: [[0, 0], 5], id: 'pond', color: 'blue'}, {seg: [[-5.5, -4.5], [4.5, 5.5]], id: 'path', color: 'yellow'}]}]},
          {say: 'The crossing points fit both equations at once. Here they are: three, four, and minus four, minus three.',
            do: [{math: 'x^2 + y^2 = 25', id: 'c'}, {math: 'y = x + 1', id: 'l'}, {draw: [{point: [3, 4], id: 'p1', color: 'pink', label: '$(3, 4)$', anchor: 'e'}, {point: [-4, -3], id: 'p2', color: 'pink', label: '$(-4, -3)$', anchor: 'w'}]}]},
          {say: 'The plan is always the same. Substitute the line into the curve, solve, then find each partner.',
            do: [{clear: 'board'}, {title: 'The plan'}, {list: ['Substitute the line into the curve', 'Solve the quadratic', 'Find each partner from the line']}]}
        ]
      },
      {
        chapter: 'Substitution',
        layout: 'split',
        figure: {view: [-5, 5, -5, 5], equal: true},
        beats: [
          {say: 'Take x plus y equals five, and x squared plus y squared equals thirteen. A circle, and a line.',
            do: [{title: 'Substituting'}, {math: 'x + y = 5', id: 'a'}, {math: 'x^2 + y^2 = 13', id: 'b'},
              {draw: [{circle: [[0, 0], 3.606], id: 'circ', color: 'blue'}, {fn: '5-x', id: 'ln', color: 'yellow'}]}]},
          {say: 'The line is the simple one. Make y the subject: y equals five minus x.',
            do: [{math: 'y = 5 - x', id: 'c'}]},
          {say: 'Replace y in the circle, in brackets: x squared plus, five minus x, all squared.',
            do: [{clear: 'board'}, {math: 'x^2 + (5 - x)^2 = 13', id: 'd'}]},
          {say: 'Expand carefully. Five minus x, squared, is twenty five, minus ten x, plus x squared. The middle term matters.',
            do: [{math: 'x^2 + 25 - 10x + x^2 = 13', id: 'e'}]},
          {say: 'Collect to one side and divide by two: x squared minus five x plus six equals zero.',
            do: [{math: '2x^2 - 10x + 12 = 0', id: 'f'}, {math: 'x^2 - 5x + 6 = 0', id: 'g'}]},
          {say: 'That factorises into x minus two, times x minus three. So x is two, or x is three.',
            do: [{math: '(x - 2)(x - 3) = 0', id: 'h'}, {math: 'x = 2 \\text{ or } x = 3', id: 'i'}]},
          {say: 'Now the partners, from the line. When x is two, y is three. When x is three, y is two.',
            do: [{clear: 'board'}, {math: '\\begin{array}{l} x = 2: \\; y = 3 \\\\ x = 3: \\; y = 2 \\end{array}', id: 'k'},
              {draw: [{point: [2, 3], id: 'q1', color: 'pink', label: '$(2, 3)$', anchor: 'ne'}, {point: [3, 2], id: 'q2', color: 'pink', label: '$(3, 2)$', anchor: 'ne'}]}]},
          {say: 'Two roots give two crossing points. Always write the answers as pairs.',
            do: [{text: 'Solutions are points: $(2, 3)$ and $(3, 2)$', tone: 'good'}, {highlight: 'q1'}, {highlight: 'q2'}]}
        ]
      },
      {
        chapter: 'Awkward pairs',
        layout: 'board',
        beats: [
          {say: 'Sometimes there is no linear equation. Look at x y squared equals four, and x y equals three.',
            do: [{title: 'Divide the equations'}, {math: 'xy^2 = 4', id: 'a'}, {math: 'xy = 3', id: 'b'}]},
          {say: 'Divide the first by the second. The x cancels, and so does one y. That leaves y equals four thirds.',
            do: [{math: '\\dfrac{xy^2}{xy} = \\dfrac{4}{3}', id: 'c'}, {math: 'y = \\dfrac{4}{3}', id: 'd'}]},
          {say: 'Now put that into x y equals three. So x is nine over four.',
            do: [{math: 'x \\times \\dfrac{4}{3} = 3 \\;\\Rightarrow\\; x = \\dfrac{9}{4}', id: 'e'}, {box: 'e'}]}
        ]
      },
      {
        chapter: 'Chord, tangent, miss',
        layout: 'split',
        figure: {view: [-5, 5, -4, 6], equal: true},
        beats: [
          {say: 'A line can cut a circle twice, touch it once, or miss it completely. Watch the line y equals x plus c, as c changes.',
            do: [{title: 'How many points?'}, {math: 'x^2 + y^2 = 8', id: 'a'}, {math: 'y = x + c', id: 'b'},
              {draw: [{circle: [[0, 0], 2.828], id: 'circ', color: 'blue'}, {fn: 'x+c', params: {c: 2}, id: 'L', color: 'yellow'}]}]},
          {say: 'Substitute and you get a quadratic in x. Its discriminant decides the number of crossing points.',
            do: [{clear: 'board'}, {math: '2x^2 + 2cx + c^2 - 8 = 0', id: 'q'}, {math: 'b^2 - 4ac = 64 - 4c^2', id: 'disc'}]},
          {say: 'With c equal to two, the discriminant is forty eight. Positive: two points. The line is a chord.',
            do: [{math: 'c = 2: \\; 48 > 0', id: 'r1', note: 'two points'}]},
          {say: 'Slide the line up to c equals four. The discriminant is zero: one repeated root. The line only touches, a tangent.',
            do: [{animate: {id: 'L', to: {params: {c: 4}}, dur: 1.8}}, {draw: {point: [-2, 2], id: 'tp', color: 'pink'}},
              {math: 'c = 4: \\; 0', id: 'r2', note: 'tangent'}]},
          {say: 'At c equal to five it is minus thirty six. Negative: no real roots. The line misses.',
            do: [{animate: {id: 'L', to: {params: {c: 5}}, dur: 1.8}}, {fade: 'tp'}, {math: 'c = 5: \\; -36 < 0', id: 'r3', note: 'no points'}]},
          {say: 'So: positive, two points. Zero, one point, a tangent. Negative, none.',
            do: [{clear: 'board'}, {list: ['$b^2 - 4ac > 0$: two points', '$b^2 - 4ac = 0$: tangent', '$b^2 - 4ac < 0$: no points']}]}
        ]
      },
      {
        chapter: 'Showing a tangent',
        layout: 'split',
        figure: {view: [-1, 5, -1, 12]},
        beats: [
          {say: 'Show that the line y equals two x plus one touches the curve y equals x squared minus two x plus five.',
            do: [{title: 'Show it is a tangent'}, {math: 'y = x^2 - 2x + 5', id: 'a'}, {math: 'y = 2x + 1', id: 'b'},
              {draw: [{fn: 'x^2-2x+5', id: 'cv', color: 'blue'}, {fn: '2x+1', id: 'ln', color: 'yellow'}]}]},
          {say: 'Set the two y values equal, then rearrange to zero: x squared minus four x plus four.',
            do: [{clear: 'board'}, {math: 'x^2 - 2x + 5 = 2x + 1', id: 'c'}, {math: 'x^2 - 4x + 4 = 0', id: 'd'}]},
          {say: 'The discriminant is sixteen minus sixteen, which is zero. A repeated root: so it is a tangent.',
            do: [{math: 'b^2 - 4ac = 16 - 16 = 0', id: 'e'}, {box: 'e'}]},
          {say: 'The quadratic is x minus two, squared. So x is two, and y is five: the point of contact.',
            do: [{math: '(x - 2)^2 = 0 \\;\\Rightarrow\\; (2, 5)', id: 'f'}, {draw: {point: [2, 5], id: 'tp', color: 'pink', label: '$(2, 5)$', anchor: 'nw'}}]}
        ]
      },
      {
        chapter: 'Exam-style chord',
        layout: 'split',
        figure: {view: [-6, 7, -5, 6], equal: true},
        beats: [
          {say: 'Exam style. The line x plus three y equals ten meets the circle x squared plus y squared equals twenty at A and B. Find the length A B.',
            do: [{title: 'Chord length'}, {math: 'x + 3y = 10', id: 'a'}, {math: 'x^2 + y^2 = 20', id: 'b'},
              {draw: [{circle: [[0, 0], 4.472], id: 'circ', color: 'blue'}, {fn: '(10-x)/3', id: 'ln', color: 'yellow'}]}]},
          {say: 'Here x has no number in front, so make x the subject. It will avoid fractions.',
            do: [{clear: 'board'}, {math: 'x = 10 - 3y', id: 'c'}, {math: '(10 - 3y)^2 + y^2 = 20', id: 'd'}]},
          {say: 'Expand, giving one hundred minus sixty y plus nine y squared, and then the extra y squared. Collect to zero.',
            do: [{math: '100 - 60y + 10y^2 = 20', id: 'e'}, {math: '10y^2 - 60y + 80 = 0', id: 'f'}]},
          {say: 'Your turn. Divide by ten and solve for y.',
            do: [{clear: 'board'}, {math: '10y^2 - 60y + 80 = 0', id: 'g'}, {try: 'Divide by $10$ and solve for $y$.', seconds: 7}]},
          {say: 'The quadratic is y squared minus six y plus eight. That is y minus two, times y minus four. So y is two or four.',
            do: [{answer: '$y^2 - 6y + 8 = (y - 2)(y - 4)$, so $y = 2$ or $y = 4$'}]},
          {say: 'Now x from ten minus three y. Two gives four, and four gives minus two. So A is four, two, and B is minus two, four.',
            do: [{clear: 'board'}, {math: 'y = 2: \\; x = 4', id: 'h'}, {math: 'y = 4: \\; x = -2', id: 'i'},
              {draw: [{point: [4, 2], id: 'pa', color: 'pink', label: '$A$', anchor: 'se'}, {point: [-2, 4], id: 'pb', color: 'pink', label: '$B$', anchor: 'nw'}]}]},
          {say: 'The length is across six and up two. Root thirty six plus four is root forty: about six point three two.',
            do: [{math: 'AB = \\sqrt{6^2 + 2^2} = \\sqrt{40} \\approx 6.32', id: 'j'}, {box: 'j'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Two slips to avoid. First, squaring a bracket term by term. Five minus x, squared, is not twenty five minus x squared.',
            do: [{title: 'Watch out'}, {math: '(5 - x)^2 \\neq 25 - x^2', id: 'w', note: 'wrong: no middle term'}]},
          {say: 'It is twenty five minus ten x plus x squared. Test x equal to one: four squared is sixteen, but the wrong version gives twenty four.',
            do: [{math: '(5 - x)^2 = 25 - 10x + x^2', id: 'r', note: 'test $x = 1$: $16$'}, {box: 'r'}]},
          {say: 'Second slip: stopping at the x values. Each x needs its partner y, found from the line, and the pair written together.',
            do: [{clear: 'board'}, {text: 'Find $y$ from the **linear** equation', tone: 'accent'}, {text: 'Write each answer as a pair', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Substitute the line into the curve, keeping brackets, and expand carefully.',
            do: [{title: 'Recap'}, {list: ['Substitute the line, with brackets', 'Solve the quadratic', 'Partners come from the line']}]},
          {say: 'Use the discriminant to count crossings: positive, two. Zero, tangent. Negative, none.',
            do: [{math: 'b^2 - 4ac \\;>0,\\ =0,\\ <0 \\;\\Rightarrow\\; 2,\\ 1,\\ 0 \\text{ points}', id: 'z'}, {box: 'z'}]},
          {say: 'For a tangent with an unknown k, form the quadratic with k inside, and make the discriminant equal to zero.',
            do: [{text: 'Tangent with unknown $k$: set $b^2 - 4ac = 0$ and solve for $k$', tone: 'accent'}]}
        ]
      }
    ]
  }
};

// Parser-syntax line for a figure: y = mx + c
function plain(m, c) { return `${m}*x${c < 0 ? '' : '+'}${c}`; }
