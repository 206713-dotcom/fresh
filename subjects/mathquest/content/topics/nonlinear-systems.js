// Nonlinear simultaneous equations (0580 Extended E2.5.5, with E2.5.6 to solve the quadratic and E2.10.2 for
// the picture): one linear equation with one equation of degree two (y = quadratic in x, x² + y² = r², xy = k),
// solved by substitution, with whole-number, surd-free rounded (2 d.p.) and context answers; what the solutions
// mean as crossing points, including a line that touches (repeated root) or misses (no real roots). Conditions
// on a parameter for tangency (the discriminant) belong to Additional Mathematics (add-systems).
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be multiplied or squared: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** Whole-number square test. */
const isSq = n => n >= 0 && Number.isInteger(Math.sqrt(n));
/** One factor (x − r): x, (x − 3), (x + 2). */
const fac = r => (r === 0 ? 'x' : `(x ${r > 0 ? '-' : '+'} ${tex.num(Math.abs(r))})`);
/** (x − r1)(x − r2) with a lone x written first, and a repeated root as a square. */
const factored = (r1, r2) => (r1 === r2 ? `${fac(r1)}^2` : r2 === 0 ? `x${fac(r1)}` : `${fac(r1)}${fac(r2)}`);
/** m times a value as written when substituting: 2(3), (−1), −(4). */
const mul = (m, v) => (v === 0 ? '0' : m === 1 ? par(v) : m === -1 ? `-${par(v)}` : `${tex.num(m)}(${tex.num(v)})`);
/** " + 3" / " − 3" / "" for a constant joined on. */
const addC = d => (d ? ` ${d < 0 ? '-' : '+'} ${tex.num(Math.abs(d))}` : '');
/** The line y = mx + d evaluated at x = v, unworked: 2(3) + 1. */
const lineAt = (m, d, v) => `${mul(m, v)}${addC(d)}`;
/** Calculator display, cut (not rounded) to 4 d.p.: 2.5615… */
const calc = x => `${(Math.trunc(x * 1e4) / 1e4).toFixed(4)}\\ldots`;
/** Rounded to 2 d.p. as written. */
const dp2 = x => roundTo(x, 2).toFixed(2);
/** Axes figure for a practice card. */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: view[3] - view[2] > 11 ? [1, 2] : 1, items});

/**
 * The linear equation y = mx + d as an exam might print it. `rearr` says whether the student must first make
 * y the subject.
 */
function lineForm(r, m, d) {
  if (m < 0 && r.chance(0.45)) return {eq: `${tex.coef(-m, 'x', true)} + y = ${tex.num(d)}`, rearr: true};   // 2x + y = 5
  if (m > 0 && r.chance(0.3)) return {eq: `y - ${tex.coef(m, 'x', true)} = ${tex.num(d)}`, rearr: true};    // y − 2x = 1
  return {eq: `y = ${tex.poly([m, d])}`, rearr: false};
}

/**
 * Circles x² + y² = R2 and lines y = mx + c (m = ±1, ±2, ±3, c ≠ 0) that meet them at two whole-number
 * points P (smaller x) and Q. Built once; generators pick from it.
 */
const CIRCLE_CASES = (() => {
  const out = [];
  for (const R2 of [5, 10, 13, 17, 20, 25, 26, 29, 34, 50, 65]) {
    const pts = [];
    for (let x = -Math.floor(Math.sqrt(R2)); x <= Math.floor(Math.sqrt(R2)); x++) {
      const y2 = R2 - x * x;
      if (isSq(y2)) { const y = Math.sqrt(y2); pts.push([x, y]); if (y) pts.push([x, -y]); }
    }
    for (const P of pts) for (const Q of pts) {
      if (P[0] >= Q[0]) continue;
      const m = (Q[1] - P[1]) / (Q[0] - P[0]);
      if (![1, -1, 2, -2, 3, -3].includes(m)) continue;
      const c = P[1] - m * P[0];
      if (c !== 0) out.push({R2, m, c, P, Q});
    }
  }
  return out;
})();

/** A rectangle (not to scale) for the context questions; `diag` labels its diagonal. */
const rectFig = diag => ({
  view: [-1.4, 8.4, -1.1, 4.5], equal: true,
  items: [
    {rect: [[0, 0], 6.6, 3.4], color: 'blue', fill: true},
    ...(diag ? [{seg: [[0, 0], [6.6, 3.4]], color: 'orange', label: diag, anchor: 'nw'}] : []),
    {label: [3.3, 0], text: '$x$', anchor: 's'},
    {label: [6.6, 1.7], text: '$y$', anchor: 'e'}
  ]
});

export default {
  id: 'nonlinear-systems',
  title: 'Nonlinear simultaneous equations',
  unit: 'algebra',
  tier: 'extended',
  requires: ['quadratics', 'linear-systems'],
  syllabus: {'0580': ['E2.5', 'E2.10']},
  summary: 'Solve a linear equation together with a quadratic one by substitution, and find every pair of values: the points where a line meets a curve.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Where does a straight path cross a curved one: a laser beam and a lens, a ball’s flight and a slope, a road and a roundabout? Each crossing point is a pair of numbers that fits two equations at once, one straight and one curved, and this topic shows you how to find them exactly.',
    sections: [
      {
        title: 'What the solutions are',
        body: [
          'In this topic one equation is **linear** (its graph is a straight line, like $y = x + 3$) and the other has a squared term ($x^2$, $y^2$ or $xy$), so its graph is a curve: a parabola, a circle or a two-branched hyperbola.',
          'A solution is a **pair** of values, $x$ and $y$, that makes both equations true. On a graph it is a point that lies on the line **and** on the curve: a crossing point. A straight line can cross these curves at most twice, so there are at most two pairs.',
          'For example, $y = x^2 + 1$ and $y = x + 3$ cross at $(2, 5)$ and $(-1, 2)$. Check $(2, 5)$: $2^2 + 1 = 5$ and $2 + 3 = 5$.'
        ],
        tip: 'A point on the curve that is not on the line is **not** a solution. Every pair must fit both equations.'
      },
      {
        title: 'The method: substitute',
        body: [
          'Elimination does not work here, because nothing in the linear equation can cancel an $x^2$. Instead, use the linear equation to say what $y$ is, and **substitute** it into the other equation. That leaves one equation in $x$ alone: a quadratic.',
          '1. Make $y$ (or $x$) the subject of the linear equation. 2. Substitute it into the other equation, in brackets. 3. Rearrange so that one side is $0$ and solve the quadratic, by factorising or with the formula. 4. Put each $x$ into the **linear** equation to find its own $y$. 5. Write the answers as pairs and check them in the other equation.',
          'Why the linear equation for $y$? It gives exactly one $y$ for each $x$. The curve can give two: on $x^2 + y^2 = 25$, $x = 3$ gives $y = 4$ or $y = -4$, but only one of them is on the line.'
        ],
        tip: 'If both equations start "$y = \\ldots$", the two right-hand sides are equal where the graphs meet: write $x^2 + 1 = x + 3$ straight away.'
      },
      {
        title: 'Squares and brackets',
        body: [
          'When you substitute into $x^2 + y^2 = 25$ or $xy = 12$, the whole expression replaces $y$, so put it in brackets. A squared bracket has a middle term: $(x + 1)^2 = (x + 1)(x + 1) = x^2 + 2x + 1$, not $x^2 + 1$.',
          'Never divide both sides by $x$. From $x^2 = 3x$, dividing gives only $x = 3$ and loses $x = 0$. Rearrange to $x^2 - 3x = 0$ and factorise: $x(x - 3) = 0$, so $x = 0$ or $x = 3$.'
        ],
        formula: '(x + a)^2 = x^2 + 2ax + a^2',
        tip: 'If every term of the quadratic shares a factor, divide it out first: $2x^2 + 2x - 24 = 0$ becomes $x^2 + x - 12 = 0$. That is safe, because you divide by a number, not by $x$.'
      },
      {
        title: 'Two, one or no solutions',
        body: [
          'The quadratic tells you how the line and the curve meet. Two different roots: the line crosses the curve twice. One repeated root, like $(x - 1)^2 = 0$: the line just **touches** the curve, at one point. No real roots: the line misses the curve, so there are no solutions.',
          'You can spot "no real roots" in the quadratic formula: the number under the square root, $b^2 - 4ac$, is negative. When the question says "give your answers correct to 2 decimal places", the quadratic will not factorise, so go straight to the formula.'
        ],
        tip: 'Find $y$ from the unrounded calculator value of $x$, then round both at the end. Rounding $x$ first can change the second decimal place of $y$.'
      }
    ],
    keyFacts: [
      {label: 'Where a line meets a curve, the $y$-values are equal', tex: 'y = x^2 + 1,\\ y = x + 3 \\ \\Rightarrow\\ x^2 + 1 = x + 3'},
      {label: 'Substitute the linear equation, in brackets', tex: 'x^2 + y^2 = 25,\\ y = x + 1 \\ \\Rightarrow\\ x^2 + (x + 1)^2 = 25'},
      {label: 'Squaring a bracket', tex: '(x + a)^2 = x^2 + 2ax + a^2'},
      {label: 'Quadratic formula, for $ax^2 + bx + c = 0$', tex: 'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'},
      {label: 'Solutions are crossing points', tex: '2 \\text{ roots: crosses twice}\\quad 1 \\text{ repeated root: touches}\\quad 0 \\text{ roots: misses}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A line and a parabola',
      level: 1,
      question: 'Solve the simultaneous equations $y = x^2 + 1$ and $y = x + 3$.',
      steps: [
        {text: 'Both equations say what $y$ is. Where they are both true, the two expressions for $y$ must be equal.', tex: 'x^2 + 1 = x + 3'},
        {text: 'Make one side zero, so that the quadratic can be factorised: subtract $x$ and subtract $3$ from both sides.', tex: 'x^2 - x - 2 = 0'},
        {text: 'Two numbers that multiply to $-2$ and add to $-1$ are $-2$ and $1$.', tex: '(x - 2)(x + 1) = 0 \\quad\\Rightarrow\\quad x = 2 \\ \\text{or}\\ x = -1'},
        {text: 'Each $x$ has its own $y$. Find it from the linear equation $y = x + 3$, which gives exactly one $y$ for each $x$.', tex: 'x = 2:\\ y = 5 \\qquad x = -1:\\ y = 2'},
        {text: 'Check both pairs in the other equation: $2^2 + 1 = 5$ and $(-1)^2 + 1 = 2$. Both fit, so they are the two crossing points of the line and the curve.'}
      ],
      answer: '$x = 2,\\ y = 5$ or $x = -1,\\ y = 2$'
    },
    {
      title: 'A line and a circle',
      level: 2,
      question: 'Solve the simultaneous equations $x^2 + y^2 = 25$ and $y = x + 1$.',
      steps: [
        {text: 'The linear equation already gives $y$. Replace $y$ in the circle equation by the whole expression, in brackets, because all of it is squared.', tex: 'x^2 + (x + 1)^2 = 25'},
        {text: 'Expand the bracket properly: $(x + 1)^2 = x^2 + 2x + 1$. The middle term $2x$ is easy to forget.', tex: 'x^2 + x^2 + 2x + 1 = 25'},
        {text: 'Collect terms and subtract $25$ so one side is zero. Every term is even, so divide by $2$ to make the numbers smaller.', tex: '2x^2 + 2x - 24 = 0 \\quad\\Rightarrow\\quad x^2 + x - 12 = 0'},
        {text: 'Factorise: $4 \\times (-3) = -12$ and $4 + (-3) = 1$.', tex: '(x + 4)(x - 3) = 0 \\quad\\Rightarrow\\quad x = 3 \\ \\text{or}\\ x = -4'},
        {text: 'Use the line, not the circle, for $y$. The circle would give two $y$ values for each $x$, and only one of them is on the line.', tex: 'x = 3:\\ y = 4 \\qquad x = -4:\\ y = -3'},
        {text: 'Check in the circle: $3^2 + 4^2 = 9 + 16 = 25$ and $(-4)^2 + (-3)^2 = 16 + 9 = 25$.'}
      ],
      answer: '$x = 3,\\ y = 4$ or $x = -4,\\ y = -3$'
    },
    {
      title: 'Exam-style: answers to 2 decimal places',
      level: 3,
      question: 'Solve the simultaneous equations $y = x^2 - 3x + 1$ and $2x + y = 5$. Give your answers correct to 2 decimal places.',
      steps: [
        {text: 'The linear equation is not in the form $y = \\ldots$ yet. Make $y$ the subject, ready to substitute.', tex: 'y = 5 - 2x'},
        {text: 'Set the two expressions for $y$ equal, then collect everything on the left.', tex: 'x^2 - 3x + 1 = 5 - 2x \\quad\\Rightarrow\\quad x^2 - x - 4 = 0'},
        {text: 'No two whole numbers multiply to $-4$ and add to $-1$, and the question asks for 2 decimal places, so use the formula with $a = 1$, $b = -1$, $c = -4$.', tex: 'x = \\dfrac{1 \\pm \\sqrt{(-1)^2 - 4(1)(-4)}}{2(1)} = \\dfrac{1 \\pm \\sqrt{17}}{2}'},
        {text: 'Work out both values on a calculator and keep them unrounded for now.', tex: 'x = 2.5615\\ldots \\quad\\text{or}\\quad x = -1.5615\\ldots'},
        {text: 'Find each $y$ from $y = 5 - 2x$ using the full value of $x$, then round everything at the end.', tex: 'y = 5 - 2(2.5615\\ldots) = -0.1231\\ldots \\qquad y = 5 - 2(-1.5615\\ldots) = 8.1231\\ldots'},
        {text: 'Sense check: there are two answers, and the curve and the line do cross twice; $x = 2.56$ and $y = -0.12$ give $2x + y = 5.00$.'}
      ],
      answer: '$x = 2.56,\\ y = -0.12$ or $x = -1.56,\\ y = 8.12$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Squaring a bracket term by term: substituting $y = x + 1$ into $x^2 + y^2 = 25$ and writing $x^2 + x^2 + 1 = 25$.',
      right: '$(x + 1)^2 = (x + 1)(x + 1) = x^2 + 2x + 1$, so the equation is $x^2 + x^2 + 2x + 1 = 25$, which simplifies to $x^2 + x - 12 = 0$.',
      why: 'Squaring a sum is not the same as squaring each part: the two middle products, $x \\times 1$ and $1 \\times x$, are missing. Test with $x = 3$: $(3 + 1)^2 = 16$, but $3^2 + 1 = 10$.'
    },
    {
      wrong: 'Dividing by $x$: solving $y = x^2$ and $y = 3x$ by writing $x^2 = 3x$, so $x = 3$, and stopping there.',
      right: 'Rearrange to $x^2 - 3x = 0$ and factorise: $x(x - 3) = 0$, so $x = 0$ or $x = 3$. The solutions are $(0, 0)$ and $(3, 9)$.',
      why: 'You cannot divide by $x$ when $x$ might be $0$, and here it is: $0^2 = 3 \\times 0$. The line $y = 3x$ really does pass through the origin, which is on the curve $y = x^2$ too.'
    },
    {
      wrong: 'Finding $y$ from the curve, or mixing up the pairs: for $x^2 + y^2 = 25$ and $y = x + 1$, putting $x = 3$ into the circle to get $y = \\pm 4$, and giving $(3, -4)$ as a solution.',
      right: 'Put each $x$ into the **linear** equation: $x = 3$ gives $y = 4$, and $x = -4$ gives $y = -3$. The solutions are $(3, 4)$ and $(-4, -3)$.',
      why: 'The point $(3, -4)$ is on the circle but not on the line: $3 + 1 = 4$, not $-4$. Every solution must fit both equations, and the linear equation gives exactly one $y$ for each $x$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The line $y = 4$ meets the curve $y = x^2 - 5$ at two points. Find the $x$-coordinates of these points.',
      answer: {type: 'set', values: [-3, 3]},
      hint: 'Where they meet, the $y$-values are equal: set $x^2 - 5$ equal to $4$. A square root has two answers.',
      solution: ['$x^2 - 5 = 4$', '$x^2 = 9$', '$x = 3$ or $x = -3$, because both $3^2$ and $(-3)^2$ are $9$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Which pair of values is a solution of the simultaneous equations $y = x^2$ and $y = x + 6$?',
      answer: {type: 'mcq', choices: ['$x = 3,\\ y = 9$', '$x = 3,\\ y = 4$', '$x = -3,\\ y = 9$', '$x = 2,\\ y = 4$'], correct: 0,
        why: {1: '$x = 3$ is right, but $y = 4$ belongs to the other solution, $x = -2$. Find each $y$ from its own $x$: $y = 3 + 6 = 9$.',
          2: 'This pair fits $y = x^2$, but not the line: $-3 + 6 = 3$, not $9$. A solution must fit both equations.',
          3: 'This pair fits $y = x^2$, but not the line: $2 + 6 = 8$. Check the factors: $x^2 - x - 6 = (x - 3)(x + 2)$, not $(x + 3)(x - 2)$.'}},
      hint: 'A solution must fit both equations. Test each pair in $y = x^2$ and in $y = x + 6$.',
      solution: ['Set $x^2 = x + 6$, so $x^2 - x - 6 = 0$ and $(x - 3)(x + 2) = 0$.', 'So $x = 3,\\ y = 9$ or $x = -2,\\ y = 4$.', 'Of the choices, only $x = 3,\\ y = 9$ fits: $3^2 = 9$ and $3 + 6 = 9$ $\\checkmark$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The line $y = 2x$ meets the curve $y = x^2$ at the origin and at one other point. Find the coordinates of the other point.',
      answer: {type: 'point', value: [2, 4]},
      hint: 'Set $x^2 = 2x$. Bring everything to one side and factorise; do not divide by $x$.',
      solution: ['$x^2 = 2x$, so $x^2 - 2x = 0$.', '$x(x - 2) = 0$, so $x = 0$ (the origin) or $x = 2$.', 'When $x = 2$: $y = 2 \\times 2 = 4$. The other point is $(2, 4)$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'How many points of intersection do the curve $y = x^2 + 3$ and the line $y = 1$ have?',
      answer: {type: 'mcq', choices: ['$0$', '$1$', '$2$', 'infinitely many'], correct: 0,
        why: {1: 'One point would mean the line just touches the curve at its lowest point, $(0, 3)$. But the line $y = 1$ is below that point.',
          2: '$x^2 + 3 = 1$ gives $x^2 = -2$. No real number squared is negative, so there is no solution: $\\sqrt{2}$ squared is $+2$, not $-2$.',
          3: 'Infinitely many would need the two graphs to be the same. A straight line meets a U-shaped curve at most twice.'}},
      hint: 'Set the $y$-values equal and solve. Can a number squared be negative?',
      solution: ['$x^2 + 3 = 1$ gives $x^2 = -2$.', 'A square is never negative, so there is no solution. The curve is never lower than $y = 3$, so it never reaches the line $y = 1$.', 'They have $0$ points of intersection.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The curve $y = x^2 + 1$ meets the line $y = 10$ at the points $P$ and $Q$. Find the distance $PQ$.',
      figure: grid([-4.5, 4.5, -1, 12], [{fn: 'x^2+1', color: 'blue', label: '$y = x^2 + 1$'}, {fn: '10', color: 'orange', label: '$y = 10$', labelAt: 0},
        {point: [-3, 10], color: 'pink', label: '$P$', anchor: 'nw'}, {point: [3, 10], color: 'pink', label: '$Q$', anchor: 'ne'}]),
      answer: {type: 'number', value: 6},
      hint: 'Find both $x$-coordinates. $P$ and $Q$ are on the same horizontal line, so $PQ$ is the gap between their $x$-coordinates.',
      solution: ['$x^2 + 1 = 10$, so $x^2 = 9$ and $x = -3$ or $x = 3$.', '$P$ is $(-3, 10)$ and $Q$ is $(3, 10)$.', '$PQ = 3 - (-3) = 6$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'The line $y = 2x + 4$ meets the curve $y = x^2 - x$ at two points. Find the $y$-coordinates of these points.',
      answer: {type: 'set', values: [2, 12], var: 'y'},
      hint: 'Set the two expressions for $y$ equal and solve for $x$ first. Then use the line to find each $y$.',
      solution: ['$x^2 - x = 2x + 4$, so $x^2 - 3x - 4 = 0$.', '$(x - 4)(x + 1) = 0$, so $x = 4$ or $x = -1$.', 'Use the line: $y = 2(4) + 4 = 12$ and $y = 2(-1) + 4 = 2$.', 'Check in the curve: $4^2 - 4 = 12$ and $(-1)^2 - (-1) = 2$ $\\checkmark$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'One solution of the simultaneous equations $y = x^2 - 3$ and $y = x - 1$ is $x = 2$, $y = 1$. Find the other solution, as coordinates $(x, y)$.',
      answer: {type: 'point', value: [-1, -2]},
      hint: 'Solve $x^2 - 3 = x - 1$. Since $x = 2$ is one root, you already know one of the factors.',
      solution: ['$x^2 - 3 = x - 1$, so $x^2 - x - 2 = 0$.', '$x = 2$ is a root, so $(x - 2)$ is a factor: $(x - 2)(x + 1) = 0$.', 'The other root is $x = -1$, and then $y = -1 - 1 = -2$.', 'The other solution is $(-1, -2)$. Check: $(-1)^2 - 3 = -2$ $\\checkmark$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The line $y = x - 1$ meets the circle $x^2 + y^2 = 25$ at two points. Find the coordinates of the point where $x$ is positive.',
      answer: {type: 'point', value: [4, 3]},
      hint: 'Replace $y$ with $(x - 1)$ in the circle equation, and expand the bracket carefully.',
      solution: ['$x^2 + (x - 1)^2 = 25$', '$x^2 + x^2 - 2x + 1 = 25$, so $2x^2 - 2x - 24 = 0$; divide by $2$: $x^2 - x - 12 = 0$.', '$(x - 4)(x + 3) = 0$, so $x = 4$ or $x = -3$.', 'For $x = 4$: $y = 4 - 1 = 3$. The point is $(4, 3)$.', 'Check: $4^2 + 3^2 = 16 + 9 = 25$ $\\checkmark$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Substitute $y = x + 1$ into $x^2 + y^2 = 13$ and collect all the terms on the left-hand side. Which equation do you get?',
      answer: {type: 'mcq', choices: ['$2x^2 + 2x - 12 = 0$', '$2x^2 - 12 = 0$', '$x^2 + x - 12 = 0$', '$2x^2 + x - 12 = 0$'], correct: 0,
        why: {1: 'You squared $(x + 1)$ as $x^2 + 1$. In fact $(x + 1)^2 = x^2 + 2x + 1$: the middle term $2x$ is missing.',
          2: 'You replaced $y^2$ with $x + 1$, but $y^2$ is $(x + 1)^2$: the whole bracket must be squared.',
          3: '$(x + 1)^2$ has two middle products, $x \\times 1$ and $1 \\times x$, so its middle term is $2x$, not $x$.'}},
      hint: 'Replace $y$ with the whole bracket $(x + 1)$, then square the bracket by multiplying it by itself.',
      solution: ['$x^2 + (x + 1)^2 = 13$', '$(x + 1)^2 = x^2 + 2x + 1$, so $x^2 + x^2 + 2x + 1 = 13$.', 'Subtract $13$: $2x^2 + 2x - 12 = 0$ (which halves to $x^2 + x - 6 = 0$).']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Solve the simultaneous equations $xy = 12$ and $x + y = 7$. Write down the possible values of $x$.',
      answer: {type: 'set', values: [3, 4]},
      hint: 'Make $y$ the subject of the linear equation, then substitute it into $xy = 12$, using a bracket.',
      solution: ['$y = 7 - x$, so $x(7 - x) = 12$.', '$7x - x^2 = 12$, so $x^2 - 7x + 12 = 0$.', '$(x - 3)(x - 4) = 0$, so $x = 3$ or $x = 4$.', 'The solutions are $x = 3,\\ y = 4$ and $x = 4,\\ y = 3$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The line $y = 2x - 1$ touches the curve $y = x^2$ at exactly one point. Find the coordinates of this point.',
      answer: {type: 'point', value: [1, 1]},
      hint: 'Set $x^2 = 2x - 1$ and rearrange. A line that touches the curve gives a repeated root.',
      solution: ['$x^2 = 2x - 1$, so $x^2 - 2x + 1 = 0$.', '$(x - 1)^2 = 0$: one repeated root, $x = 1$.', '$y = 2(1) - 1 = 1$. The point is $(1, 1)$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Amir solves the simultaneous equations $y = x^2 + 3x$ and $y = 5x$. He writes $x^2 + 3x = 5x$, divides by $x$ to get $x + 3 = 5$, and says $x = 2$. His answer is incomplete. Find all the values of $x$.',
      answer: {type: 'set', values: [0, 2]},
      hint: 'Instead of dividing, bring everything to one side and factorise.',
      solution: ['$x^2 + 3x - 5x = 0$, so $x^2 - 2x = 0$.', '$x(x - 2) = 0$, so $x = 0$ or $x = 2$.', 'Dividing by $x$ threw away $x = 0$. Check: when $x = 0$, both equations give $y = 0$ $\\checkmark$']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'Solve the simultaneous equations $y = x^2 - 4x + 2$ and $x + y = 4$. Find the $x$-values of the solutions, giving your answers correct to 2 decimal places.',
      answer: {type: 'set', values: [(3 + Math.sqrt(17)) / 2, (3 - Math.sqrt(17)) / 2], dp: 2},
      hint: 'Make $y$ the subject of $x + y = 4$ and substitute. The quadratic you get does not factorise, so use the formula.',
      solution: ['$y = 4 - x$, so $x^2 - 4x + 2 = 4 - x$.', '$x^2 - 3x - 2 = 0$, with $a = 1$, $b = -3$, $c = -2$.', '$x = \\dfrac{3 \\pm \\sqrt{(-3)^2 - 4(1)(-2)}}{2} = \\dfrac{3 \\pm \\sqrt{17}}{2}$', '$x = 3.5615\\ldots$ or $x = -0.5615\\ldots$', '$x = 3.56$ or $x = -0.56$ (to 2 d.p.). The matching $y$-values, from $y = 4 - x$, are $0.44$ and $4.56$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A rectangle has sides of $x$ cm and $y$ cm. Its perimeter is $34$ cm and its diagonal is $13$ cm long. Find the length of the longer side of the rectangle. The diagram is not drawn to scale.',
      figure: rectFig('$13$ cm'),
      answer: {type: 'number', value: 12, unit: 'cm'},
      hint: 'Write one equation for the perimeter and one using Pythagoras on the diagonal. Then substitute for $y$.',
      solution: ['$2x + 2y = 34$, so $x + y = 17$. By Pythagoras, $x^2 + y^2 = 13^2 = 169$.', 'Substitute $y = 17 - x$: $x^2 + (17 - x)^2 = 169$.', '$x^2 + 289 - 34x + x^2 = 169$, so $2x^2 - 34x + 120 = 0$ and $x^2 - 17x + 60 = 0$.', '$(x - 5)(x - 12) = 0$, so the sides are $5$ cm and $12$ cm (either way round).', 'The longer side is $12$ cm. Check: $5^2 + 12^2 = 169$ $\\checkmark$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A rectangular field has a perimeter of $46$ m and an area of $120$ m². Find the length of its shorter side.',
      answer: {type: 'number', value: 8, unit: 'm'},
      hint: 'Call the sides $x$ and $y$. The perimeter gives $x + y = 23$ and the area gives $xy = 120$. Substitute for $y$.',
      solution: ['$2x + 2y = 46$, so $y = 23 - x$. Also $xy = 120$.', '$x(23 - x) = 120$, so $23x - x^2 = 120$ and $x^2 - 23x + 120 = 0$.', '$(x - 8)(x - 15) = 0$, so $x = 8$ or $x = 15$.', 'The sides are $8$ m and $15$ m, so the shorter side is $8$ m. Check: $8 \\times 15 = 120$ $\\checkmark$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The line $y = x + 2$ meets the curve $y = x^2 - 4$ at the points $A$ and $B$. Find the coordinates of the midpoint of $AB$.',
      figure: {view: [-3.5, 4.5, -5.5, 7.5], axes: true, axisLabels: ['x', 'y'], items: [
        {fn: 'x^2-4', color: 'blue', label: '$y = x^2 - 4$'}, {fn: 'x+2', color: 'orange', label: '$y = x + 2$'},
        {point: [-2, 0], color: 'pink', label: '$A$', anchor: 'nw'}, {point: [3, 5], color: 'pink', label: '$B$', anchor: 'se'}]},
      answer: {type: 'point', value: [0.5, 2.5]},
      hint: 'Find $A$ and $B$ first. The midpoint has the mean of their $x$-coordinates and the mean of their $y$-coordinates.',
      solution: ['$x^2 - 4 = x + 2$, so $x^2 - x - 6 = 0$ and $(x - 3)(x + 2) = 0$.', '$x = -2$ gives $y = 0$, and $x = 3$ gives $y = 5$: $A(-2, 0)$ and $B(3, 5)$.', 'Midpoint: $\\left(\\dfrac{-2 + 3}{2}, \\dfrac{0 + 5}{2}\\right) = (0.5, 2.5)$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // A parabola y = ±x² + c (or 2x² + c) cut by a horizontal line: x = ±s
      id: 'g-horizontal', level: 1,
      make(r) {
        const a = r.pick([1, 1, 1, -1, 2]), s = a === 2 ? r.int(1, 4) : r.int(1, 6), c = r.int(-6, 6);
        const k = a * s * s + c;
        const curve = a === -1 ? `${c ? `${tex.num(c)} - ` : '-'}x^2` : `${a === 2 ? '2' : ''}x^2${addC(c)}`;
        const ask = r.pick(['x', 'x', 'gap', 'pt']);
        const opening = r.pick([`The line $y = ${tex.num(k)}$ meets the curve $y = ${curve}$ at two points`,
          `The curve $y = ${curve}$ and the line $y = ${tex.num(k)}$ meet at two points`]);
        const prompt = ask === 'x' ? `${opening}. Find the $x$-coordinates of these points.`
          : ask === 'gap' ? `${opening}, $P$ and $Q$. Find the distance $PQ$.`
            : `${opening}. Find the coordinates of the point with the positive $x$-coordinate.`;
        // working: isolate x²
        const lhsK = a === -1 ? `${curve} = ${tex.num(k)}` : `${curve} = ${tex.num(k)}`;
        const iso = a === -1 ? `x^2 = ${tex.num(c)} - ${par(k)} = ${s * s}` : a === 2 ? `2x^2 = ${tex.num(k)} - ${par(c)} = ${2 * s * s}$, so $x^2 = ${s * s}` : `x^2 = ${tex.num(k)} - ${par(c)} = ${s * s}`;
        const isoShort = a === 1 && c === 0 ? `x^2 = ${s * s}` : iso;
        return {
          level: 1, calc: false, prompt,
          answer: ask === 'x' ? {type: 'set', values: [-s, s]} : ask === 'gap' ? {type: 'number', value: 2 * s} : {type: 'point', value: [s, k]},
          hint: `Where they meet, the $y$-values are equal, so set $${curve}$ equal to $${tex.num(k)}$. Remember that a square root has two answers.`,
          solution: [`$${lhsK}$`, `$${isoShort}$`, `$x = ${s}$ or $x = -${s}$, because both square to $${s * s}$.`,
            ask === 'x' ? `The $x$-coordinates are $${s}$ and $-${s}$.`
              : ask === 'gap' ? `$P$ and $Q$ are $${pt(-s, k)}$ and $${pt(s, k)}$, so $PQ = ${s} - (-${s}) = ${2 * s}$.`
                : `The point with positive $x$ is $${pt(s, k)}$.`]
        };
      }
    },
    {
      // A line through the origin y = mx and a parabola y = x² + bx: the other crossing point (no dividing by x)
      id: 'g-origin', level: 1,
      make(r) {
        const t = r.nonzero(-4, 5), m = r.nonzero(-3, 4), b = m - t;   // x² + bx = mx  ⇔  x(x − t) = 0
        const curve = tex.poly([1, b, 0]), line = tex.coef(m, 'x', true), Y = m * t;
        const askPoint = r.chance(0.6);
        return {
          level: 1, calc: false,
          prompt: askPoint
            ? `The line $y = ${line}$ meets the curve $y = ${curve}$ at the origin and at one other point. Find the coordinates of the other point.`
            : `Solve the simultaneous equations $y = ${curve}$ and $y = ${line}$. Write down both values of $x$.`,
          answer: askPoint ? {type: 'point', value: [t, Y]} : {type: 'set', values: [0, t]},
          hint: `Set $${curve} = ${line}$. Bring everything to one side and factorise; do not divide by $x$.`,
          solution: [`$${curve} = ${line}$, so $${tex.poly([1, -t, 0])} = 0$.`, `$${factored(t, 0)} = 0$, so $x = 0$ or $x = ${tex.num(t)}$.`,
            askPoint ? `When $x = ${tex.num(t)}$: $y = ${Math.abs(m) === 1 ? tex.num(Y) : `${mul(m, t)} = ${tex.num(Y)}`}$. The other point is $${pt(t, Y)}$.`
              : `Both values work: $x = 0$ gives $y = 0$ in both equations, and $x = ${tex.num(t)}$ gives $y = ${tex.num(Y)}$ in both.`]
        };
      }
    },
    {
      // A line and a parabola meeting at two whole-number points
      id: 'g-line-quad', level: 2,
      make(r) {
        const r1 = r.int(-5, 3), r2 = Math.min(r1 + r.int(1, 6), 6);
        const m = r.nonzero(-3, 3), d = r.int(-5, 6);
        const b = m - (r1 + r2), c = d + r1 * r2;                       // x² + bx + c = mx + d  ⇔  (x − r1)(x − r2) = 0
        const curve = tex.poly([1, b, c]), lineY = tex.poly([m, d]), L = lineForm(r, m, d);
        const y1 = m * r1 + d, y2 = m * r2 + d;
        const ask = r.pick(['x', 'y', 'A', 'B']);
        const meet = r.chance(0.5) ? `The line $${L.eq}$ meets the curve $y = ${curve}$` : `The curve $y = ${curve}$ and the line $${L.eq}$ meet`;
        const prompt = ask === 'x' ? `${meet} at two points. Find the $x$-coordinates of these points.`
          : ask === 'y' ? `${meet} at two points. Find the $y$-coordinates of these points.`
            : `${meet} at the points $A$ and $B$, where $A$ has the smaller $x$-coordinate. Find the coordinates of $${ask}$.`;
        const sol = [];
        if (L.rearr) sol.push(`Make $y$ the subject of the linear equation: $y = ${lineY}$.`);
        sol.push(`Where they meet, the $y$-values are equal: $${curve} = ${lineY}$.`);
        sol.push(`Make one side zero: $${tex.poly([1, b - m, c - d])} = 0$, so $${factored(r1, r2)} = 0$ and $x = ${tex.num(r1)}$ or $x = ${tex.num(r2)}$.`);
        sol.push(`Use the line for each $y$: $y = ${lineAt(m, d, r1)} = ${tex.num(y1)}$ and $y = ${lineAt(m, d, r2)} = ${tex.num(y2)}$.`);
        sol.push(ask === 'x' ? `The points are $${pt(r1, y1)}$ and $${pt(r2, y2)}$, so the $x$-coordinates are $${tex.num(r1)}$ and $${tex.num(r2)}$.`
          : ask === 'y' ? `The points are $${pt(r1, y1)}$ and $${pt(r2, y2)}$, so the $y$-coordinates are $${tex.num(y1)}$ and $${tex.num(y2)}$.`
            : `$A$ is $${pt(r1, y1)}$ and $B$ is $${pt(r2, y2)}$.`);
        return {
          level: 2, calc: false, prompt,
          answer: ask === 'x' ? {type: 'set', values: [r1, r2]} : ask === 'y' ? {type: 'set', values: [y1, y2], var: 'y'}
            : {type: 'point', value: ask === 'A' ? [r1, y1] : [r2, y2]},
          hint: L.rearr ? 'First make $y$ the subject of the linear equation. Then set the two expressions for $y$ equal, make one side zero and factorise.'
            : 'Set the two expressions for $y$ equal, make one side zero and factorise. Then find each $y$ from the line.',
          solution: sol
        };
      }
    },
    {
      // A line and a circle x² + y² = r² meeting at two whole-number points
      id: 'g-circle', level: 2,
      make(r) {
        const {R2, m, c, P, Q} = r.pick(CIRCLE_CASES);
        const lineY = tex.poly([m, c]);
        const L = m === -1 && r.chance(0.5) ? {eq: `x + y = ${tex.num(c)}`, rearr: true}
          : m === 1 && r.chance(0.4) ? {eq: `y - x = ${tex.num(c)}`, rearr: true} : {eq: `y = ${lineY}`, rearr: false};
        const ask = r.pick(['x', 'y', 'big', 'small']);
        const prompt = ask === 'x' ? `Solve the simultaneous equations $x^2 + y^2 = ${R2}$ and $${L.eq}$. Write down the two values of $x$.`
          : ask === 'y' ? `The line $${L.eq}$ meets the circle $x^2 + y^2 = ${R2}$ at two points. Find the $y$-coordinates of these points.`
            : `The line $${L.eq}$ meets the circle $x^2 + y^2 = ${R2}$ at two points. Find the coordinates of the point with the ${ask === 'big' ? 'larger' : 'smaller'} $x$-coordinate.`;
        const k = 1 + m * m, s = P[0] + Q[0], p = P[0] * Q[0];
        const sol = [];
        if (L.rearr) sol.push(`Make $y$ the subject: $y = ${lineY}$.`);
        sol.push(`Substitute into the circle, in brackets: $x^2 + (${lineY})^2 = ${R2}$.`);
        sol.push(`Expand: $x^2 + ${tex.poly([m * m, 2 * m * c, c * c])} = ${R2}$, so $${tex.poly([k, 2 * m * c, c * c - R2])} = 0$.`);
        sol.push(`Divide by $${k}$: $${tex.poly([1, -s, p])} = 0$, so $${factored(P[0], Q[0])} = 0$ and $x = ${tex.num(P[0])}$ or $x = ${tex.num(Q[0])}$.`);
        sol.push(`Use the line for $y$: $y = ${lineAt(m, c, P[0])} = ${tex.num(P[1])}$ and $y = ${lineAt(m, c, Q[0])} = ${tex.num(Q[1])}$.`);
        sol.push(ask === 'x' ? `The solutions are $${pt(...P)}$ and $${pt(...Q)}$, so $x = ${tex.num(P[0])}$ or $x = ${tex.num(Q[0])}$.`
          : ask === 'y' ? `The points are $${pt(...P)}$ and $${pt(...Q)}$, so the $y$-coordinates are $${tex.num(P[1])}$ and $${tex.num(Q[1])}$.`
            : `The points are $${pt(...P)}$ and $${pt(...Q)}$; the one asked for is $${pt(...(ask === 'big' ? Q : P))}$.`);
        return {
          level: 2, calc: false, prompt,
          answer: ask === 'x' ? {type: 'set', values: [P[0], Q[0]]} : ask === 'y' ? {type: 'set', values: [P[1], Q[1]], var: 'y'}
            : {type: 'point', value: ask === 'big' ? Q : P},
          hint: `${L.rearr ? 'Make $y$ the subject of the linear equation, then substitute' : 'Substitute the linear expression for $y$'} into the circle equation, in brackets. Expand the squared bracket carefully: it has a middle term.`,
          solution: sol
        };
      }
    },
    {
      // A line that touches a parabola: one repeated root
      id: 'g-tangent', level: 2,
      make(r) {
        const t = r.nonzero(-3, 3), m = r.nonzero(-4, 4), d = r.int(-4, 4);
        const b = m - 2 * t, c = d + t * t;                               // x² + bx + c − (mx + d) = (x − t)²
        const curve = tex.poly([1, b, c]), line = tex.poly([m, d]), Y = m * t + d;
        const prompt = r.chance(0.5)
          ? `The line $y = ${line}$ touches the curve $y = ${curve}$ at exactly one point. Find the coordinates of this point.`
          : `Show that the line $y = ${line}$ meets the curve $y = ${curve}$ at only one point, and find the coordinates of that point.`;
        return {
          level: 2, calc: false, prompt,
          answer: {type: 'point', value: [t, Y]},
          hint: 'Set the two expressions for $y$ equal and make one side zero. A line that only touches the curve gives a repeated root.',
          solution: [`$${curve} = ${line}$, so $${tex.poly([1, -2 * t, t * t])} = 0$.`,
            `$${factored(t, t)} = 0$: one repeated root, $x = ${tex.num(t)}$, so the line meets the curve at just one point.`,
            `$y = ${lineAt(m, d, t)} = ${tex.num(Y)}$, so the point is $${pt(t, Y)}$.`]
        };
      }
    },
    {
      // A hyperbola xy = k (or y = k/x) with a line
      id: 'g-product', level: 2,
      make(r) {
        const sum = r.chance(0.5);                     // x + y = s, or y = x + d
        let r1, r2, k, L, lineY, sub;
        if (sum) {
          r1 = r.int(1, 6); r2 = r1 + r.int(1, 4); k = r1 * r2;
          const s = r1 + r2;
          L = `x + y = ${s}`; lineY = `${s} - x`; sub = `x(${s} - x) = ${k}`;
        } else {
          r1 = -r.int(1, 6); r2 = r.int(1, 6);
          if (r1 === -r2) r2 = r2 === 6 ? 5 : r2 + 1;
          k = -r1 * r2;
          const d = -(r1 + r2);
          L = `y = ${tex.poly([1, d])}`; lineY = tex.poly([1, d]); sub = `x(${tex.poly([1, d])}) = ${k}`;
        }
        const P = [r1, k / r1], Q = [r2, k / r2];
        const frac = r.chance(0.4);
        const curve = frac ? `y = \\dfrac{${k}}{x}` : `xy = ${k}`;
        const ask = r.pick(['x', 'x', 'big', 'y']);
        const prompt = ask === 'x' ? `Solve the simultaneous equations $${curve}$ and $${L}$. Write down the two values of $x$.`
          : ask === 'y' ? `The line $${L}$ meets the curve $${curve}$ at two points. Find the $y$-coordinates of these points.`
            : `The line $${L}$ meets the curve $${curve}$ at two points. Find the coordinates of the point with the larger $x$-coordinate.`;
        const quad = tex.poly([1, -(r1 + r2), r1 * r2]);
        return {
          level: 2, calc: false, prompt,
          answer: ask === 'x' ? {type: 'set', values: [r1, r2]} : ask === 'y' ? {type: 'set', values: [P[1], Q[1]], var: 'y'} : {type: 'point', value: Q},
          hint: frac ? 'Substitute the linear expression for $y$, then multiply both sides by $x$ to clear the fraction. Make one side zero and factorise.'
            : 'Substitute the linear expression for $y$ into $xy$, using a bracket. Make one side zero and factorise.',
          solution: [`From the line, $y = ${lineY}$. Substitute: $${sub}$.`, `Expand and make one side zero: $${quad} = 0$.`,
            `$${factored(r1, r2)} = 0$, so $x = ${tex.num(r1)}$ or $x = ${tex.num(r2)}$.`,
            `Use the line for $y$: the points are $${pt(...P)}$ and $${pt(...Q)}$.`,
            ask === 'x' ? `$x = ${tex.num(r1)}$ or $x = ${tex.num(r2)}$` : ask === 'y' ? `The $y$-coordinates are $${tex.num(P[1])}$ and $${tex.num(Q[1])}$.` : `The point with the larger $x$-coordinate is $${pt(...Q)}$.`]
        };
      }
    },
    {
      // Exam-style: the quadratic does not factorise; answers correct to 2 decimal places
      id: 'g-formula', level: 3,
      make(r) {
        const p = r.nonzero(-5, 5);
        let q = r.int(-6, 3);
        while (p * p - 4 * q <= 0 || isSq(p * p - 4 * q)) q--;
        const disc = p * p - 4 * q;
        let m = r.nonzero(-3, 3), d = r.int(-4, 5);
        const x1 = (-p + Math.sqrt(disc)) / 2, x2 = (-p - Math.sqrt(disc)) / 2;
        // keep every rounded value clear of 0.00 (no "−0.00")
        while (Math.min(Math.abs(m * x1 + d), Math.abs(m * x2 + d)) < 0.05) d++;
        const b = p + m, c = q + d;                                   // x² + bx + c = mx + d  ⇔  x² + px + q = 0
        const curve = tex.poly([1, b, c]), lineY = tex.poly([m, d]), L = lineForm(r, m, d);
        const y1 = m * x1 + d, y2 = m * x2 + d;
        const ask = r.pick(['x', 'x', 'y', 'pt']);
        const how = 'Give your answers correct to 2 decimal places.';
        const prompt = ask === 'x' ? `Solve the simultaneous equations $y = ${curve}$ and $${L.eq}$. Find the two values of $x$. ${how}`
          : ask === 'y' ? `The line $${L.eq}$ meets the curve $y = ${curve}$ at two points. Find the $y$-coordinates of these points. ${how}`
            : `The line $${L.eq}$ meets the curve $y = ${curve}$ at two points. Find the coordinates of the point with the larger $x$-coordinate, giving each coordinate correct to 2 decimal places.`;
        const sol = [];
        if (L.rearr) sol.push(`Make $y$ the subject: $y = ${lineY}$.`);
        sol.push(`$${curve} = ${lineY}$, so $${tex.poly([1, p, q])} = 0$. This does not factorise.`);
        sol.push(`Use the formula with $a = 1$, $b = ${tex.num(p)}$, $c = ${tex.num(q)}$: $x = \\dfrac{${tex.num(-p)} \\pm \\sqrt{${par(p)}^2 - 4(1)${par(q)}}}{2} = \\dfrac{${tex.num(-p)} \\pm \\sqrt{${disc}}}{2}$`);
        sol.push(`$x = ${calc(x1)}$ or $x = ${calc(x2)}$`);
        if (ask !== 'x') sol.push(`Use the unrounded $x$ in $y = ${lineY}$: $y = ${calc(y1)}$ or $y = ${calc(y2)}$.`);
        sol.push(ask === 'x' ? `$x = ${dp2(x1)}$ or $x = ${dp2(x2)}$ (to 2 d.p.)`
          : ask === 'y' ? `$y = ${dp2(y1)}$ or $y = ${dp2(y2)}$ (to 2 d.p.)` : `The point is $(${dp2(x1)}, ${dp2(y1)})$ (to 2 d.p.).`);
        return {
          level: 3, calc: true, prompt,
          answer: ask === 'x' ? {type: 'set', values: [x1, x2], dp: 2} : ask === 'y' ? {type: 'set', values: [y1, y2], var: 'y', dp: 2}
            : {type: 'point', value: [x1, y1], dp: 2},
          hint: `${L.rearr ? 'Make $y$ the subject of the linear equation first. ' : ''}Set the expressions for $y$ equal and make one side zero. It will not factorise, so use the quadratic formula${ask === 'x' ? '' : ', and keep the full value of $x$ when you work out $y$'}.`,
          solution: sol
        };
      }
    },
    {
      // Contexts: form the two equations, then solve (rectangles, two numbers)
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['area', 'diag', 'diff', 'squares']);
        if (kind === 'area') {
          const a = r.int(2, 9), bb = a + r.int(1, 8), s = a + bb, A = a * bb;
          const [what, u] = r.pick([['A rectangular garden', 'm'], ['A rectangular field', 'm'], ['A rectangular photo', 'cm'], ['A rectangular tile', 'cm'], ['A rectangular car park', 'm']]);
          const longer = r.chance(0.5);
          return {
            level: 3, calc: false,
            prompt: `${what} has a perimeter of $${2 * s}$ ${u} and an area of $${A}$ ${u}². Its sides are $x$ ${u} and $y$ ${u}. Find the length of its ${longer ? 'longer' : 'shorter'} side.`,
            figure: rectFig(null),
            answer: {type: 'number', value: longer ? bb : a, unit: u},
            hint: `Write one equation from the perimeter and one from the area. Make $y$ the subject of the first and substitute it into the second.`,
            solution: [`$2x + 2y = ${2 * s}$, so $x + y = ${s}$ and $y = ${s} - x$. The area gives $xy = ${A}$.`,
              `$x(${s} - x) = ${A}$, so $${s}x - x^2 = ${A}$ and $x^2 - ${s}x + ${A} = 0$.`,
              `$${factored(a, bb)} = 0$, so $x = ${a}$ or $x = ${bb}$.`,
              `Either way round, the sides are $${a}$ ${u} and $${bb}$ ${u}. Check: $${a} \\times ${bb} = ${A}$ $\\checkmark$`,
              `The ${longer ? 'longer' : 'shorter'} side is $${longer ? bb : a}$ ${u}.`]
          };
        }
        if (kind === 'diag') {
          const [a, bb, h] = r.pick([[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [5, 12, 13], [10, 24, 26], [8, 15, 17], [7, 24, 25], [20, 21, 29], [15, 20, 25]]);
          const s = a + bb, u = r.pick(['cm', 'cm', 'm']), longer = r.chance(0.5);
          return {
            level: 3, calc: false,
            prompt: `A rectangle has sides of $x$ ${u} and $y$ ${u}. Its perimeter is $${2 * s}$ ${u} and its diagonal is $${h}$ ${u} long. Find the length of the ${longer ? 'longer' : 'shorter'} side of the rectangle.`,
            figure: rectFig(`$${h}$ ${u}`),
            answer: {type: 'number', value: longer ? bb : a, unit: u},
            hint: 'Write one equation for the perimeter and one using Pythagoras on the diagonal. Then substitute for $y$.',
            solution: [`$2x + 2y = ${2 * s}$, so $x + y = ${s}$. By Pythagoras, $x^2 + y^2 = ${h}^2 = ${h * h}$.`,
              `Substitute $y = ${s} - x$: $x^2 + (${s} - x)^2 = ${h * h}$.`,
              `$x^2 + ${s * s} - ${2 * s}x + x^2 = ${h * h}$, so $2x^2 - ${2 * s}x + ${s * s - h * h} = 0$ and $x^2 - ${s}x + ${a * bb} = 0$.`,
              `$${factored(a, bb)} = 0$, so the sides are $${a}$ ${u} and $${bb}$ ${u} (either way round).`,
              `The ${longer ? 'longer' : 'shorter'} side is $${longer ? bb : a}$ ${u}. Check: $${a}^2 + ${bb}^2 = ${h * h}$ $\\checkmark$`]
          };
        }
        if (kind === 'diff') {
          const a = r.int(2, 9), dd = r.int(1, 6), bb = a + dd, P = a * bb, larger = r.chance(0.5);
          return {
            level: 3, calc: false,
            prompt: `The difference between two positive numbers is $${dd}$ and their product is $${P}$. Find the ${larger ? 'larger' : 'smaller'} number.`,
            answer: {type: 'number', value: larger ? bb : a},
            hint: 'Call the larger number $x$ and the smaller $y$. Write $x - y$ and $xy$ as equations, then substitute for $y$. Remember that both numbers are positive.',
            solution: [`$x - y = ${dd}$ and $xy = ${P}$, where $x$ is the larger number.`,
              `$y = x - ${dd}$, so $x(x - ${dd}) = ${P}$ and $${tex.poly([1, -dd, -P])} = 0$.`,
              `$${factored(bb, -a)} = 0$, so $x = ${bb}$ or $x = -${a}$.`,
              `The numbers are positive, so $x = ${bb}$ and $y = ${bb} - ${dd} = ${a}$. Check: $${bb} \\times ${a} = ${P}$ $\\checkmark$`,
              `The ${larger ? 'larger' : 'smaller'} number is $${larger ? bb : a}$.`]
          };
        }
        const a = r.int(1, 8), bb = a + r.int(1, 7), s = a + bb, Q2 = a * a + bb * bb;
        return {
          level: 3, calc: false,
          prompt: `Two numbers add up to $${s}$, and the sum of their squares is $${Q2}$. Find the two numbers.`,
          answer: {type: 'set', values: [a, bb]},
          hint: 'Call the numbers $x$ and $y$. Write $x + y$ and $x^2 + y^2$ as equations, then substitute $y = \\ldots$ into the second one.',
          solution: [`$x + y = ${s}$ and $x^2 + y^2 = ${Q2}$.`, `Substitute $y = ${s} - x$: $x^2 + (${s} - x)^2 = ${Q2}$.`,
            `$2x^2 - ${2 * s}x + ${s * s - Q2} = 0$, so $x^2 - ${s}x + ${a * bb} = 0$.`,
            `$${factored(a, bb)} = 0$: $x = ${a}$ (then $y = ${bb}$) or $x = ${bb}$ (then $y = ${a}$).`,
            `The numbers are $${a}$ and $${bb}$. Check: $${a}^2 + ${bb}^2 = ${Q2}$ $\\checkmark$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running example: y = x² + 1 (blue) and y = x + 3 (yellow) cross at (−1, 2) and (2, 5) (pink). Lines are
  // always yellow, curves blue, solutions pink. Later scenes: a sliding line (two, one, no points), the circle
  // x² + y² = 25 with y = x + 1, the hyperbola xy = 6 (try), the 2 d.p. exam question, and dividing by x.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-3.5, 3.5, -1.5, 8.5], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Here is a line, y equals x plus three, and a curve, y equals x squared plus one.',
            do: [{title: 'Where a line meets a curve'}, {math: 'y = x^2 + 1', id: 'c'}, {math: 'y = x + 3', id: 'l'},
              {draw: [{fn: 'x^2+1', id: 'curve', color: 'blue', label: '$y = x^2 + 1$'}, {fn: 'x+3', id: 'line', color: 'yellow', label: '$y = x + 3$'}]}]},
          {say: 'They cross at two points. At each, the same x and y make both equations true.',
            do: [{draw: [{point: [-1, 2], id: 'p1', color: 'pink'}, {point: [2, 5], id: 'p2', color: 'pink'}]}, {highlight: 'p1'}, {highlight: 'p2'},
              {text: 'A crossing point fits **both** equations.', tone: 'accent'}]},
          {say: 'Solving the equations together finds those points exactly.',
            do: [{text: 'Solve them together to find the crossing points.'}]}
        ]
      },
      {
        chapter: 'Substitute and solve',
        layout: 'split',
        figure: {view: [-3.5, 3.5, -1.5, 8.5], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Both equations say what y is. Where the graphs meet the y values are equal, so set the expressions equal.',
            do: [{title: 'Substitute and solve'},
              {draw: [{fn: 'x^2+1', color: 'blue', label: '$y = x^2 + 1$'}, {fn: 'x+3', color: 'yellow', label: '$y = x + 3$'}]},
              {math: 'x^2 + 1 = x + 3', id: 'e1', note: 'both equal $y$'}]},
          {say: 'Make one side zero, by taking away x and three. That gives x squared minus x minus two equals zero.',
            do: [{math: 'x^2 - x - 2 = 0', id: 'e2'}]},
          {say: 'Factorise: x minus two, times x plus one. So x is two, or x is minus one.',
            do: [{math: '(x - 2)(x + 1) = 0', id: 'f'}, {math: 'x = 2 \\quad\\text{or}\\quad x = -1', id: 'xs'},
              {draw: [{seg: [[2, 0], [2, 5]], color: 'pink', dashed: true}, {seg: [[-1, 0], [-1, 2]], color: 'pink', dashed: true}]}]},
          {say: 'Each x needs its own y, and the line gives it. Two plus three is five. Minus one plus three is two.',
            do: [{math: 'y = 2 + 3 = 5, \\quad y = -1 + 3 = 2', id: 'ys'},
              {draw: [{point: [2, 5], color: 'pink', label: '$(2, 5)$', anchor: 'se'}, {point: [-1, 2], color: 'pink', label: '$(-1, 2)$', anchor: 'w'}]}]},
          {say: 'So the solutions are the pairs two, five and minus one, two: exactly the crossing points.',
            do: [{math: '(2, 5) \\ \\text{and}\\ (-1, 2)', id: 'ans'}, {box: 'ans'}]},
          {say: 'Check them in the curve. Two squared plus one is five, and minus one, squared, plus one is two.',
            do: [{text: 'Check: $2^2 + 1 = 5$ and $(-1)^2 + 1 = 2$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Two, one or none',
        layout: 'split',
        figure: {view: [-3, 4, -2.5, 9], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'A line can meet a curve twice, once, or not at all. Here, y equals two x plus two crosses the curve twice.',
            do: [{title: 'Two, one or none'}, {math: 'y = 2x + 2', id: 'eq'},
              {draw: [{fn: 'x^2+1', color: 'blue', label: '$y = x^2 + 1$'}, {fn: '2x+c', params: {c: 2}, id: 'L', color: 'yellow'}]},
              {draw: [{point: [2.414, 6.828], id: 'p1', color: 'pink'}, {point: [-0.414, 1.172], id: 'p2', color: 'pink'}]}]},
          {say: 'Its quadratic, x squared minus two x minus one equals zero, has two solutions.',
            do: [{math: 'x^2 - 2x - 1 = 0', id: 'q1', note: 'two solutions'}]},
          {say: 'Slide the line down to y equals two x. Now it just touches the curve, at one point.',
            do: [{fade: 'p1'}, {fade: 'p2'}, {animate: {id: 'L', to: {params: {c: 0}}, dur: 1.8}}, {replace: 'eq', math: 'y = 2x'}]},
          {say: 'Its quadratic is x minus one, all squared, equals zero: one repeated root, so one point, at one, two.',
            do: [{fade: 'q1'}, {math: '(x - 1)^2 = 0', id: 'q2', note: 'one repeated root'}, {draw: {point: [1, 2], id: 'T', color: 'pink', label: '$(1, 2)$', anchor: 'se'}}]},
          {say: 'Lower still, and the line misses. The number under the square root is minus eight, so there are no solutions.',
            do: [{fade: 'T'}, {animate: {id: 'L', to: {params: {c: -2}}, dur: 1.8}}, {replace: 'eq', math: 'y = 2x - 2'},
              {replace: 'q2', math: 'x^2 - 2x + 3 = 0 \\quad (b^2 - 4ac = -8)'}]},
          {say: 'So the number of solutions is the number of crossing points: two, one or none.',
            do: [{text: 'Solutions = crossing points: $2$, $1$ or $0$', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'A circle',
        layout: 'split',
        figure: {view: [-6.5, 6.5, -6.5, 6.5], axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'x squared plus y squared equals twenty five is a circle, centred on the origin, with radius five.',
            do: [{title: 'A line and a circle'}, {math: 'x^2 + y^2 = 25', id: 'e1'},
              {draw: {circle: [[0, 0], 5], id: 'C', color: 'blue'}}]},
          {say: 'Take the line y equals x plus one. Replace y by x plus one, in brackets, because all of it gets squared.',
            do: [{draw: {fn: 'x+1', color: 'yellow', label: '$y = x + 1$'}}, {math: 'x^2 + (x + 1)^2 = 25', id: 's'}]},
          {say: 'Expand properly. x plus one, all squared, is x squared plus two x plus one, not x squared plus one.',
            do: [{math: 'x^2 + x^2 + 2x + 1 = 25', id: 'ex', note: '$(x + 1)^2 \\ne x^2 + 1$'}]},
          {say: 'Collect terms, and take twenty five from both. Halve every term: x squared plus x minus twelve equals zero.',
            do: [{math: 'x^2 + x - 12 = 0', id: 'q', note: 'collect, then $\\div 2$'}]},
          {say: 'Factorise: x plus four, times x minus three. So x is three, or x is minus four.',
            do: [{math: '(x + 4)(x - 3) = 0 \\Rightarrow x = 3 \\text{ or } -4', id: 'f'}]},
          {say: 'Use the line for y. Three plus one is four, and minus four plus one is minus three.',
            do: [{math: '(3, 4) \\ \\text{and}\\ (-4, -3)', id: 'ans', note: 'from $y = x + 1$'}, {box: 'ans'},
              {draw: [{point: [3, 4], color: 'pink', label: '$(3, 4)$', anchor: 'ne'}, {point: [-4, -3], color: 'pink', label: '$(-4, -3)$'}]}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-6, 6, -6, 6], axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Your turn. The curve x y equals six has two separate branches. The line is y equals x plus one.',
            do: [{title: 'Your turn'}, {math: 'xy = 6', id: 'c'}, {math: 'y = x + 1', id: 'l'},
              {draw: [{fn: '6/x', color: 'blue', label: '$xy = 6$'}, {fn: 'x+1', color: 'yellow', label: '$y = x + 1$'}]}]},
          {say: 'Substitute for y, solve the quadratic, and find both pairs of values.',
            do: [{try: 'Solve $xy = 6$ and $y = x + 1$.', seconds: 8}]},
          {say: 'x times x plus one is six, so x squared plus x minus six is zero. So x is two and y is three, or x is minus three and y is minus two.',
            do: [{answer: '$x^2 + x - 6 = 0$, so $(x + 3)(x - 2) = 0$: $(2, 3)$ or $(-3, -2)$'},
              {draw: [{point: [2, 3], color: 'pink', label: '$(2, 3)$'}, {point: [-3, -2], color: 'pink', label: '$(-3, -2)$', anchor: 'sw'}]}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-3, 5, -2, 10], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Solve y equals x squared minus three x plus one, and two x plus y equals five, to two decimal places.',
            do: [{title: 'Exam-style'}, {math: 'y = x^2 - 3x + 1', id: 'c'}, {math: '2x + y = 5', id: 'l'},
              {draw: {fn: 'x^2-3x+1', color: 'blue', label: '$y = x^2 - 3x + 1$'}}]},
          {say: 'The linear equation is not in y equals form, so make y the subject: y equals five minus two x.',
            do: [{math: 'y = 5 - 2x', id: 'y', note: 'take $2x$ from both sides'}, {draw: {fn: '5-2x', color: 'yellow', label: '$2x + y = 5$'}}]},
          {say: 'Set the expressions for y equal, and collect everything on the left: x squared minus x minus four equals zero.',
            do: [{math: 'x^2 - 3x + 1 = 5 - 2x', id: 'e'}, {math: 'x^2 - x - 4 = 0', id: 'q'}]},
          {say: 'No whole numbers multiply to minus four and add to minus one, so use the quadratic formula.',
            do: [{math: 'x = \\dfrac{1 \\pm \\sqrt{17}}{2}', id: 'fm', note: '$a = 1,\\ b = -1,\\ c = -4$'}]},
          {say: 'On a calculator, x is two point five six one five, and so on, or minus one point five six one five.',
            do: [{math: 'x = 2.5615\\ldots \\ \\text{or}\\ -1.5615\\ldots', id: 'xs'}]},
          {say: 'Find each y from five minus two x, using the unrounded x. Round only at the very end.',
            do: [{math: 'y = -0.1231\\ldots \\ \\text{or}\\ 8.1231\\ldots', id: 'ys', note: 'unrounded $x$'},
              {draw: [{point: [2.5616, -0.1231], color: 'pink'}, {point: [-1.5616, 8.1231], color: 'pink'}]}]},
          {say: 'So x equals two point five six with y minus nought point one two, or x equals minus one point five six with y eight point one two.',
            do: [{math: '(2.56, -0.12) \\ \\text{and}\\ (-1.56, 8.12)', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'split',
        figure: {view: [-2.5, 4.5, -1.5, 10.5], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'A classic slip. Solving y equals x squared with y equals three x gives x squared equals three x. Dividing by x leaves only x equals three.',
            do: [{title: 'Common mistakes'}, {math: 'x^2 = 3x', id: 'e'}, {math: 'x = 3', id: 'w', note: 'wrong: divided by $x$'}, 
              {draw: [{fn: 'x^2', color: 'blue', label: '$y = x^2$'}, {fn: '3x', color: 'yellow', label: '$y = 3x$'}]}]},
          {say: 'But the graphs meet twice: at three, nine, and at the origin. Dividing by x threw away x equals zero.',
            do: [{draw: [{point: [3, 9], color: 'pink', label: '$(3, 9)$', anchor: 'e'}, {point: [0, 0], id: 'O', color: 'pink', label: '$(0, 0)$', anchor: 'se'}]}, {highlight: 'O'}, {strike: 'w'}]},
          {say: 'Instead, bring everything to one side, and factorise: x times x minus three equals zero. So x is zero or three.',
            do: [{math: 'x^2 - 3x = 0', id: 'r'}, {math: 'x(x - 3) = 0 \\Rightarrow x = 0 \\text{ or } 3', id: 'ok'}, {box: 'ok'}]},
          {say: 'The other slip is mixing up pairs. Find each y from its own x, using the linear equation.',
            do: [{math: '(0, 0) \\ \\text{and}\\ (3, 9)', id: 'pairs', note: 'each $y$ from its own $x$'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-3.5, 3.5, -1.5, 8.5], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap. Make y the subject of the linear equation, and substitute it into the other one, in brackets.',
            do: [{title: 'Recap'}, {text: '1. Rearrange the linear equation; substitute it in brackets.'},
              {draw: [{fn: 'x^2+1', color: 'blue', label: '$y = x^2 + 1$'}, {fn: 'x+3', color: 'yellow', label: '$y = x + 3$'}]}]},
          {say: 'Make one side zero and solve the quadratic, by factorising or with the formula. Never divide by x.',
            do: [{text: '2. Make one side zero and solve. Never divide by $x$.'}]},
          {say: 'Find each y from the linear equation, and write the answers as pairs. Each pair is a crossing point.',
            do: [{text: '3. Find each $y$ from the line; write pairs.'},
              {draw: [{point: [2, 5], color: 'pink', label: '$(2, 5)$', anchor: 'se'}, {point: [-1, 2], color: 'pink', label: '$(-1, 2)$', anchor: 'w'}]}]},
          {say: 'Two, one or no crossing points means two, one or no solutions. Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
