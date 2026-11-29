// 1.3 Coordinate geometry (9709 P1 1.3): gradient, length, midpoint; line forms; parallel/perpendicular; circles in both
// forms; tangent ⟂ radius, angle in a semicircle; lines meeting circles/curves via the discriminant.
// Tangents to curves by differentiation belong to al-p1-differentiation (implicit differentiation is excluded).
import {tex, plain, gcd, simplify} from '../../js/gen.js';

// ---- Helpers
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** u + v written out for working, without "+ 0". */
const sum = (u, v) => (v === 0 ? tex.num(u) : u === 0 ? tex.num(v) : `${tex.num(u)} + ${par(v)}`);
/** u − v written out for working, without "− 0". */
const diff = (u, v) => (v === 0 ? tex.num(u) : `${tex.num(u)} - ${par(v)}`);
/** v − n with the sign folded in: ('y', −3) → 'y + 3', ('x', 0) → 'x'. */
const minus = (v, n) => (n === 0 ? v : n < 0 ? `${v} + ${tex.num(-n)}` : `${v} - ${tex.num(n)}`);
/** (x − a)² with the sign folded in; x² when a = 0. */
const sq = (v, a) => (a === 0 ? `${v}^2` : `(${minus(v, a)})^2`);
/** A rational p/q in lowest terms, as [p, q] with q > 0. */
const Q = (p, q = 1) => simplify(p, q);
/** A rational [p, q] as TeX. */
const fracTex = ([p, q]) => (q === 1 ? tex.num(p) : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`);
/** The same, in brackets when negative (after a ×). */
const fracPar = f => (f[0] < 0 ? `\\left(${fracTex(f)}\\right)` : fracTex(f));
/** A rational coefficient of v in TeX ('+' unless first; '' for 0). */
function coefTex([p, q], v, first) {
  if (p === 0) return '';
  const s = p < 0 ? '-' : first ? '' : '+', a = Math.abs(p);
  return `${s}${q === 1 ? (a === 1 && v ? '' : tex.num(a)) : `\\frac{${a}}{${q}}`}${v}`;
}
/** The same in parser syntax ('-3x/4'). */
function coefPlain([p, q], v, first) {
  if (p === 0) return '';
  const s = p < 0 ? '-' : first ? '' : '+', a = Math.abs(p);
  return `${s}${a === 1 && v ? '' : a}${v}${q === 1 ? '' : `/${q}`}`;
}
/** y = mx + c (m ≠ 0) for TeX, and its right-hand side for an answer value. */
const lineTex = (m, c) => `y = ${coefTex(m, 'x', true)}${coefTex(c, '', false)}`;
const linePlain = (m, c) => `${coefPlain(m, 'x', true)}${coefPlain(c, '', false)}`;
/** c in y = mx + c for the line with gradient m through (x0, y0). */
const through = (m, x0, y0) => Q(m[1] * y0 - m[0] * x0, m[1]);
/** Point–gradient form y − y₀ = m(x − x₀), tidied. */
function pointForm(m, x0, y0) {
  const X = x0 === 0 ? 'x' : `(${minus('x', x0)})`;
  const rhs = m[1] === 1 && m[0] === 1 ? (x0 === 0 ? 'x' : minus('x', x0))
    : `${m[1] === 1 && m[0] === -1 ? '-' : fracTex(m)}${X}`;
  return `${minus('y', y0)} = ${rhs}`;
}
/** Point–gradient form, then y = mx + c unless they are the same line of TeX. */
const lineSteps = (m, x0, y0, c) => [`$${pointForm(m, x0, y0)}$`, ...(pointForm(m, x0, y0) === lineTex(m, c) ? [] : [`$${lineTex(m, c)}$`])];
/** "u − v = d" for a coordinate change, or just "u" when v = 0. */
const diffEq = (u, v) => (v === 0 ? tex.num(u) : `${diff(u, v)} = ${tex.num(u - v)}`);
/** √s as k√n. */
function surd(s) {
  let k = 1, n = s;
  for (let f = 2; f * f <= n; f++) while (n % (f * f) === 0) { n /= f * f; k *= f; }
  return [k, n];
}
const surdTex = ([k, n]) => (n === 1 ? tex.num(k) : `${k === 1 ? '' : k}\\sqrt{${n}}`);
const surdPlain = ([k, n]) => (n === 1 ? String(k) : `${k === 1 ? '' : `${k}*`}sqrt(${n})`);
const isSquare = n => Number.isInteger(Math.sqrt(n));
/** Circle centre (a, b), r² = R2: centre–radius form and expanded form (times `lead`). */
const circleStd = (a, b, R2) => `${sq('x', a)} + ${sq('y', b)} = ${R2}`;
function circleExp(a, b, R2, lead = 1) {
  const c = a * a + b * b - R2, L = lead === 1 ? '' : lead;
  return `${L}x^2 + ${L}y^2${tex.coef(-2 * a * lead, 'x')}${tex.coef(-2 * b * lead, 'y')}${tex.coef(c * lead, '')} = 0`;
}
/** Completing the square on x² + y² − 2ax − 2by + c = 0 (a, b ≠ 0), as solution lines. */
function completeSteps(a, b, R2) {
  const c = a * a + b * b - R2;
  return [
    `Group the $x$ terms and the $y$ terms: $(x^2${tex.coef(-2 * a, 'x')}) + (y^2${tex.coef(-2 * b, 'y')}) = ${tex.num(-c)}$`,
    `Complete each square: $${sq('x', a)} - ${a * a} + ${sq('y', b)} - ${b * b} = ${tex.num(-c)}$`,
    `So $${sq('x', a)} + ${sq('y', b)} = ${tex.num(-c)} + ${a * a} + ${b * b} = ${R2}$`
  ];
}
/** Anchor pointing in the direction (dx, dy). */
const dirAnchor = (dx, dy) => `${dy >= 0 ? 'n' : 's'}${dx >= 0 ? 'e' : 'w'}`;
/** Practice-card figure of a circle on a grid (axes always in view). */
function circleFig(a, b, R, items) {
  const x0 = Math.floor(Math.min(a - R - 1.2, -1)), x1 = Math.ceil(Math.max(a + R + 1.2, 1));
  const y0 = Math.floor(Math.min(b - R - 1.2, -1)), y1 = Math.ceil(Math.max(b + R + 1.2, 1));
  return {view: [x0, x1, y0, y1], axes: true, grid: true, equal: true, axisLabels: ['x', 'y'], ticks: Math.max(x1 - x0, y1 - y0) > 13 ? 2 : 1, items};
}
/** Lattice points (x, y) with x² + y² = R2. */
function lattice(R2) {
  const out = [];
  for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) if (x * x + y * y === R2) out.push([x, y]);
  return out;
}

// Video: A(1, 2), B(7, 10), M(4, 6); circle on diameter AB (centre M, r = 5) through C(8, 3); tangent at B 3x + 4y = 61.
const VIEW = {view: [-1.5, 10.5, -1, 12], axes: true, grid: true, equal: true, ticks: 2, axisLabels: ['x', 'y']};
const A = (label = '$A$', anchor) => ({point: [1, 2], id: 'A', color: 'white', label, ...(anchor ? {anchor} : {})});
const B = (label = '$B$', anchor) => ({point: [7, 10], id: 'B', color: 'white', label, ...(anchor ? {anchor} : {})});
const LINE_AB = {line: [[1, 2], [7, 10]], id: 'AB', color: 'blue'};
const CIRCLE = {circle: [[4, 6], 5], id: 'circ', color: 'green'};
const PERP = {seg: [[-1.2, 9.9], [9.6, 1.8]], id: 'perp', color: 'yellow'};

export default {
  id: 'al-p1-coordinates',
  title: '1.3 Coordinate geometry',
  unit: 'al-p1',
  tier: 'pure1',
  requires: ['al-p1-quadratics'],
  syllabus: {'9709': ['1.3']},
  summary: 'Find gradients, lengths, midpoints and equations of lines; work with circles and tangents; and find where lines meet circles and curves.',

  // ----
  learn: {
    intro: 'Coordinate geometry turns shapes into algebra. Once a line or circle has an equation, "do these lines meet at right angles?" or "does this line touch the circle?" become calculations you can check, and they appear on almost every Paper 1.',
    sections: [
      {
        title: 'Gradient, length and midpoint',
        body: [
          'Between $A(x_1, y_1)$ and $B(x_2, y_2)$ the line goes $x_2 - x_1$ across and $y_2 - y_1$ up. The **gradient** is the rise divided by the run. Subtract in the same order on the top and the bottom, or the sign comes out wrong.',
          'The run and the rise are the two shorter sides of a right-angled triangle with $AB$ as its hypotenuse, so the length $AB$ comes straight from Pythagoras.',
          'The **midpoint** is halfway in both directions: average the $x$-coordinates, then average the $y$-coordinates.'
        ],
        formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}, \\qquad AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
        tip: 'Leave lengths exact unless the question asks for a decimal: $\\sqrt{45} = 3\\sqrt{5}$.'
      },
      {
        title: 'Equations of straight lines',
        body: [
          'If $(x, y)$ is any point on the line through $(x_1, y_1)$ with gradient $m$, the gradient between the two points is $m$: $\\dfrac{y - y_1}{x - x_1} = m$. Multiplying up gives the **point–gradient form** $y - y_1 = m(x - x_1)$, the quickest way to write down a line.',
          'Rearrange it to $y = mx + c$ or to $ax + by + c = 0$ with whole numbers, whichever the question asks for. To read the gradient from $ax + by + c = 0$, make $y$ the subject.',
          'Parallel lines have equal gradients. Where two lines meet, both equations are true, so solve them simultaneously.'
        ],
        formula: 'y - y_1 = m(x - x_1)',
        tip: 'Always check your final equation with a second point you know is on the line.'
      },
      {
        title: 'Perpendicular lines',
        body: [
          'Turn a rise-and-run triangle through a right angle: "$3$ across, $4$ up" becomes "$4$ across, $3$ down". So a gradient of $\\frac{4}{3}$ becomes $-\\frac{3}{4}$: flip the fraction **and** change the sign.',
          'That is why perpendicular gradients multiply to $-1$: $\\frac{4}{3} \\times \\left(-\\frac{3}{4}\\right) = -1$. The **perpendicular bisector** of $AB$ goes through the midpoint of $AB$ at right angles to it; every point on it is the same distance from $A$ as from $B$.'
        ],
        formula: 'm_1 m_2 = -1',
        tip: 'Horizontal and vertical lines are perpendicular too, even though "$0 \\times$ undefined" does not make $-1$.'
      },
      {
        title: 'Circles, tangents and intersections',
        body: [
          'Every point $(x, y)$ on a circle with centre $(a, b)$ and radius $r$ is a distance $r$ from the centre, so Pythagoras gives $(x - a)^2 + (y - b)^2 = r^2$. Expanded, a circle looks like $x^2 + y^2 + 2gx + 2fy + c = 0$: **complete the square** in $x$ and in $y$ to find the centre and radius.',
          'Three facts from geometry do most of the work: a **tangent** is perpendicular to the radius at the point where it touches; the angle in a semicircle is a right angle; the perpendicular bisector of any chord passes through the centre.',
          'To find where a line meets a circle or curve, substitute the line into the other equation to get a quadratic. Its discriminant decides: $b^2 - 4ac > 0$, two points; $= 0$, a tangent; $< 0$, no points.'
        ],
        formula: '(x - a)^2 + (y - b)^2 = r^2',
        tip: 'The signs in the brackets are the opposite of the centre: $(x + 2)^2 + (y - 3)^2 = 16$ has centre $(-2, 3)$ and radius $4$, not $16$.'
      }
    ],
    keyFacts: [
      {label: 'Gradient of the line through $(x_1, y_1)$ and $(x_2, y_2)$', tex: 'm = \\frac{y_2 - y_1}{x_2 - x_1}'},
      {label: 'Distance between $(x_1, y_1)$ and $(x_2, y_2)$', tex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'},
      {label: 'Midpoint of $(x_1, y_1)$ and $(x_2, y_2)$', tex: '\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)'},
      {label: 'Line through $(x_1, y_1)$ with gradient $m$', tex: 'y - y_1 = m(x - x_1)'},
      {label: 'Perpendicular lines', tex: 'm_1 m_2 = -1'},
      {label: 'Circle, centre $(a, b)$, radius $r$; $x^2 + y^2 + 2gx + 2fy + c = 0$ has centre $(-g, -f)$', tex: '(x - a)^2 + (y - b)^2 = r^2, \\quad r = \\sqrt{g^2 + f^2 - c}'}
    ]
  },

  // ----
  examples: [
    {
      title: 'Gradient, length, midpoint and equation',
      level: 1,
      question: 'The points $A(1, 2)$ and $B(7, 10)$ are given. Find the gradient of $AB$, the length of $AB$, the midpoint of $AB$, and the equation of the line $AB$ in the form $ax + by + c = 0$.',
      steps: [
        {text: 'From $A$ to $B$ the line goes $6$ across and $8$ up. The gradient is rise over run, subtracting in the same order on the top and the bottom.', tex: 'm = \\frac{10 - 2}{7 - 1} = \\frac{8}{6} = \\frac{4}{3}'},
        {text: 'The run $6$ and the rise $8$ are the shorter sides of a right-angled triangle with $AB$ as the hypotenuse, so use Pythagoras.', tex: 'AB = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10'},
        {text: 'The midpoint is halfway in both directions, so average each coordinate.', tex: 'M = \\left(\\frac{1 + 7}{2}, \\frac{2 + 10}{2}\\right) = (4, 6)'},
        {text: 'Every point on the line has gradient $\\frac{4}{3}$ from $A$, so use the point–gradient form with $A$.', tex: 'y - 2 = \\tfrac{4}{3}(x - 1)'},
        {text: 'Multiply by $3$ to clear the fraction, then collect everything on one side.', tex: '3y - 6 = 4x - 4 \\quad\\Rightarrow\\quad 4x - 3y + 2 = 0'},
        {text: 'Check with $B$, the point we did not use: $4(7) - 3(10) + 2 = 28 - 30 + 2 = 0$. $\\checkmark$'}
      ],
      answer: '$m = \\frac{4}{3}$, $AB = 10$, midpoint $(4, 6)$, and $AB$ is $4x - 3y + 2 = 0$.'
    },
    {
      title: 'Centre and radius from the expanded form',
      level: 2,
      question: 'Find the centre and radius of the circle $x^2 + y^2 - 6x + 4y - 12 = 0$.',
      steps: [
        {text: 'Group the $x$ terms and the $y$ terms, and move the number to the other side.', tex: '(x^2 - 6x) + (y^2 + 4y) = 12'},
        {text: 'Complete each square. $(x - 3)^2 = x^2 - 6x + 9$ brings an extra $9$, so subtract it again; likewise $(y + 2)^2$ brings an extra $4$.', tex: '(x - 3)^2 - 9 + (y + 2)^2 - 4 = 12'},
        {text: 'Move the $9$ and the $4$ across to balance the equation.', tex: '(x - 3)^2 + (y + 2)^2 = 25'},
        {text: 'Compare with $(x - a)^2 + (y - b)^2 = r^2$. Since $y + 2 = y - (-2)$, $b = -2$. The right-hand side is $r^2$, so take its square root.', tex: '\\text{centre } (3, -2), \\quad r = \\sqrt{25} = 5'},
        {text: 'Check with the shortcut: $2g = -6$ and $2f = 4$, so the centre is $(-g, -f) = (3, -2)$ and $r = \\sqrt{9 + 4 + 12} = 5$. $\\checkmark$'}
      ],
      answer: 'Centre $(3, -2)$, radius $5$.'
    },
    {
      title: 'Exam-style: a tangent to a circle',
      level: 3,
      question: 'The circle $C$ has equation $x^2 + y^2 - 6x + 4y - 12 = 0$. (a) Show that the point $P(6, 2)$ lies on $C$. (b) Find the equation of the tangent to $C$ at $P$, giving your answer in the form $ax + by = c$. (c) The tangent meets the $y$-axis at $T$. Find the length $PT$.',
      steps: [
        {text: '(a) A point lies on the circle exactly when its coordinates satisfy the equation, so substitute.', tex: '6^2 + 2^2 - 6(6) + 4(2) - 12 = 36 + 4 - 36 + 8 - 12 = 0 \\quad\\checkmark'},
        {text: '(b) From the previous example the centre is $(3, -2)$. Find the gradient of the radius to $P$.', tex: 'm_{\\text{radius}} = \\frac{2 - (-2)}{6 - 3} = \\frac{4}{3}'},
        {text: 'A tangent is perpendicular to the radius at the point of contact, so its gradient is the negative reciprocal.', tex: 'm_{\\text{tangent}} = -\\frac{3}{4}, \\quad\\text{since } \\tfrac{4}{3} \\times \\left(-\\tfrac{3}{4}\\right) = -1'},
        {text: 'Write the line through $P$, multiply by $4$ and rearrange into the form asked for.', tex: 'y - 2 = -\\tfrac{3}{4}(x - 6) \\;\\Rightarrow\\; 4y - 8 = -3x + 18 \\;\\Rightarrow\\; 3x + 4y = 26'},
        {text: 'Check with $P$: $3(6) + 4(2) = 18 + 8 = 26$. $\\checkmark$'},
        {text: '(c) On the $y$-axis $x = 0$, so $4y = 26$ and $T$ is $(0, 6.5)$. Then use the distance formula.', tex: 'PT = \\sqrt{(6 - 0)^2 + (2 - 6.5)^2} = \\sqrt{36 + 20.25} = \\sqrt{56.25} = 7.5'}
      ],
      answer: '(b) $3x + 4y = 26$; (c) $PT = 7.5$'
    }
  ],

  // ----
  mistakes: [
    {
      wrong: 'A line has gradient $\\frac{4}{3}$, so a perpendicular line has gradient $-\\frac{4}{3}$ (or $\\frac{3}{4}$).',
      right: 'Flip the fraction **and** change the sign: the perpendicular gradient is $-\\frac{3}{4}$.',
      why: 'Perpendicular gradients multiply to $-1$. Test: $\\frac{4}{3} \\times \\left(-\\frac{4}{3}\\right) = -\\frac{16}{9}$ and $\\frac{4}{3} \\times \\frac{3}{4} = 1$, but $\\frac{4}{3} \\times \\left(-\\frac{3}{4}\\right) = -1$.'
    },
    {
      wrong: '$(x + 2)^2 + (y - 3)^2 = 25$ has centre $(2, -3)$ and radius $25$.',
      right: 'Centre $(-2, 3)$ and radius $\\sqrt{25} = 5$.',
      why: '$(x + 2)^2$ is zero when $x = -2$, so the centre has $x = -2$: the signs in the brackets are the opposite of the centre. The right-hand side is $r^2$. Check: $(3, 3)$ is $5$ to the right of $(-2, 3)$, and $(3 + 2)^2 + 0^2 = 25$.'
    },
    {
      wrong: 'Completing the square on $x^2 + y^2 - 6x + 4y - 12 = 0$ to get $(x - 3)^2 + (y + 2)^2 = 12$.',
      right: '$(x - 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25$.',
      why: '$(x - 3)^2$ is $x^2 - 6x + 9$: it adds a $9$ that was not in the original equation, and $(y + 2)^2$ adds a $4$. Both must be balanced on the other side.'
    }
  ],

  // ----
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the gradient of the line through the points $(-1, 5)$ and $(3, -3)$.',
      answer: {type: 'number', value: -2},
      hint: 'Change in $y$ divided by change in $x$. Subtract in the same order on the top and the bottom.',
      solution: ['$m = \\dfrac{-3 - 5}{3 - (-1)} = \\dfrac{-8}{4}$', '$m = -2$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Find the distance between the points $P(-2, 1)$ and $Q(4, 9)$.',
      answer: {type: 'number', value: 10},
      hint: 'How far across and how far up is it from $P$ to $Q$? Those are two sides of a right-angled triangle.',
      solution: ['Across: $4 - (-2) = 6$. Up: $9 - 1 = 8$.', '$PQ = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find the coordinates of the midpoint of the line segment joining $A(-3, 7)$ and $B(5, -1)$.',
      answer: {type: 'point', value: [1, 3]},
      hint: 'Average the two $x$-coordinates, then average the two $y$-coordinates.',
      solution: ['$x = \\dfrac{-3 + 5}{2} = 1$ and $y = \\dfrac{7 + (-1)}{2} = 3$', 'The midpoint is $(1, 3)$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The line $l$ has gradient $\\frac{2}{3}$. Which is the gradient of a line perpendicular to $l$?',
      answer: {type: 'mcq', choices: ['$-\\frac{3}{2}$', '$-\\frac{2}{3}$', '$\\frac{3}{2}$', '$\\frac{2}{3}$'], correct: 0,
        why: {1: 'You changed the sign but did not flip the fraction: $\\frac{2}{3} \\times \\left(-\\frac{2}{3}\\right) = -\\frac{4}{9}$, not $-1$.',
          2: 'You flipped the fraction but kept the sign: $\\frac{2}{3} \\times \\frac{3}{2} = +1$, not $-1$.',
          3: 'Equal gradients make parallel lines, not perpendicular ones.'}},
      hint: 'Perpendicular gradients multiply to $-1$.',
      solution: ['Flip the fraction and change the sign: $-\\frac{3}{2}$.', 'Check: $\\frac{2}{3} \\times \\left(-\\frac{3}{2}\\right) = -1$ $\\checkmark$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Find the equation of the line with gradient $3$ that passes through the point $(2, -1)$. Give your answer in the form $y = mx + c$.',
      answer: {type: 'expr', value: '3x-7', vars: ['x']},
      hint: 'Use $y - y_1 = m(x - x_1)$ with the point you are given, then make $y$ the subject.',
      solution: ['$y - (-1) = 3(x - 2)$', '$y + 1 = 3x - 6$', '$y = 3x - 7$']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'A circle has equation $(x + 2)^2 + (y - 5)^2 = 49$. Which gives its centre and radius?',
      answer: {type: 'mcq', choices: ['Centre $(-2, 5)$, radius $7$', 'Centre $(2, -5)$, radius $7$', 'Centre $(-2, 5)$, radius $49$', 'Centre $(2, -5)$, radius $49$'], correct: 0,
        why: {1: '$(x + 2)^2$ is zero when $x = -2$, so the centre has $x = -2$: the signs in the brackets are the opposite of the centre.',
          2: 'The right-hand side is $r^2$, so the radius is $\\sqrt{49} = 7$.',
          3: 'Two slips: the centre\'s signs are flipped, and $49$ is $r^2$, not $r$.'}},
      hint: 'Compare with $(x - a)^2 + (y - b)^2 = r^2$. What is $a$ when the bracket says $x + 2$?',
      solution: ['$x + 2 = x - (-2)$ and $y - 5$, so the centre is $(-2, 5)$.', '$r^2 = 49$, so $r = 7$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the equation of the line through the points $(-2, 7)$ and $(4, -2)$. Give your answer in the form $y = mx + c$.',
      answer: {type: 'expr', value: '-3x/2+4', vars: ['x']},
      hint: 'Find the gradient first, then use $y - y_1 = m(x - x_1)$ with either point.',
      solution: ['$m = \\dfrac{-2 - 7}{4 - (-2)} = \\dfrac{-9}{6} = -\\dfrac{3}{2}$', '$y - 7 = -\\frac{3}{2}(x + 2) = -\\frac{3}{2}x - 3$', '$y = -\\frac{3}{2}x + 4$', 'Check $(4, -2)$: $-6 + 4 = -2$ $\\checkmark$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find the equation of the line through $(1, 4)$ that is perpendicular to the line $2x + 3y = 6$. Give your answer in the form $y = mx + c$.',
      answer: {type: 'expr', value: '3x/2+5/2', vars: ['x']},
      hint: 'Make $y$ the subject of $2x + 3y = 6$ to read off its gradient. Then use the perpendicular gradient.',
      solution: ['$3y = -2x + 6$, so $y = -\\frac{2}{3}x + 2$: the gradient is $-\\frac{2}{3}$.', 'The perpendicular gradient is $\\frac{3}{2}$.', '$y - 4 = \\frac{3}{2}(x - 1) = \\frac{3}{2}x - \\frac{3}{2}$', '$y = \\frac{3}{2}x + \\frac{5}{2}$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the coordinates of the centre of the circle $x^2 + y^2 - 8x + 2y + 8 = 0$.',
      answer: {type: 'point', value: [4, -1]},
      hint: 'Complete the square in $x$ and in $y$ separately.',
      solution: ['$(x^2 - 8x) + (y^2 + 2y) = -8$', '$(x - 4)^2 - 16 + (y + 1)^2 - 1 = -8$', '$(x - 4)^2 + (y + 1)^2 = 9$, so the centre is $(4, -1)$ (and the radius is $3$).']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Find the radius of the circle $x^2 + y^2 + 6x - 10y + 9 = 0$.',
      answer: {type: 'number', value: 5},
      hint: 'Complete both squares and remember the right-hand side is $r^2$.',
      solution: ['$(x + 3)^2 - 9 + (y - 5)^2 - 25 + 9 = 0$', '$(x + 3)^2 + (y - 5)^2 = 25$', '$r = \\sqrt{25} = 5$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the coordinates of the point where the lines $y = 2x - 1$ and $3x + 2y = 12$ meet.',
      answer: {type: 'point', value: [2, 3]},
      hint: 'At the meeting point both equations are true. Substitute the first into the second.',
      solution: ['$3x + 2(2x - 1) = 12$', '$7x - 2 = 12$, so $x = 2$.', '$y = 2(2) - 1 = 3$: the lines meet at $(2, 3)$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The point $P(k, 3)$, where $k > 0$, lies on the circle $(x - 1)^2 + (y + 1)^2 = 25$. Find the value of $k$.',
      answer: {type: 'number', value: 4},
      hint: 'A point on the circle satisfies its equation. Substitute $x = k$ and $y = 3$.',
      solution: ['$(k - 1)^2 + (3 + 1)^2 = 25$', '$(k - 1)^2 = 9$, so $k - 1 = 3$ or $k - 1 = -3$.', '$k = 4$ or $k = -2$. Since $k > 0$, $k = 4$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The circle $(x - 1)^2 + (y + 2)^2 = 25$ has centre $C$ and passes through the point $P(4, 2)$. Find the equation of the tangent to the circle at $P$, giving your answer in the form $y = mx + c$.',
      figure: {view: [-5, 7, -8, 4], axes: true, grid: true, equal: true, ticks: 1, axisLabels: ['x', 'y'], items: [
        {circle: [[1, -2], 5], color: 'blue'}, {point: [1, -2], label: '$C$', anchor: 'sw', color: 'white'},
        {point: [4, 2], label: '$P(4, 2)$', anchor: 'ne', color: 'pink'}]},
      answer: {type: 'expr', value: '-3x/4+5', vars: ['x']},
      hint: 'The tangent is perpendicular to the radius $CP$. Find the gradient of $CP$ first.',
      solution: ['The centre is $C(1, -2)$. Gradient of $CP$: $\\dfrac{2 - (-2)}{4 - 1} = \\dfrac{4}{3}$', 'The tangent is perpendicular to $CP$, so its gradient is $-\\frac{3}{4}$.', '$y - 2 = -\\frac{3}{4}(x - 4) = -\\frac{3}{4}x + 3$', '$y = -\\frac{3}{4}x + 5$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The line $x + y = 4$ meets the circle $x^2 + y^2 = 10$ at the points $A$ and $B$. Find the exact length of $AB$.',
      figure: {view: [-4.5, 5.5, -4, 5], axes: true, equal: true, ticks: [0, 0], axisLabels: ['x', 'y'], items: [
        {circle: [[0, 0], Math.sqrt(10)], color: 'blue'}, {fn: '4-x', color: 'orange'}, {label: [3.3, -2.2], text: '$x + y = 4$', anchor: 'e', color: 'orange'},
        {point: [1, 3], label: '$A$', anchor: 'ne', color: 'white'}, {point: [3, 1], label: '$B$', anchor: 'ne', color: 'white'}]},
      answer: {type: 'expr', value: '2*sqrt(2)', vars: []},
      hint: 'Substitute $y = 4 - x$ into the circle to find the $x$-coordinates of $A$ and $B$.',
      solution: ['$x^2 + (4 - x)^2 = 10 \\Rightarrow 2x^2 - 8x + 6 = 0 \\Rightarrow x^2 - 4x + 3 = 0$', '$(x - 1)(x - 3) = 0$, so the points are $(1, 3)$ and $(3, 1)$.', '$AB = \\sqrt{2^2 + 2^2} = \\sqrt{8} = 2\\sqrt{2}$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Find the set of values of $k$ for which the line $y = 2x + k$ meets the curve $y = x^2 + 4$ at two distinct points.',
      answer: {type: 'mcq', choices: ['$k > 3$', '$k \\ge 3$', '$k < 3$', '$k < -3$'], correct: 0,
        why: {1: 'When $k = 3$ the discriminant is $0$: the line is a tangent and meets the curve at one point only.',
          2: 'For $k < 3$ the discriminant $4k - 12$ is negative, so the line misses the curve.',
          3: 'The constant term is $4 - k$, not $4 + k$: moving $k$ to the other side changes its sign.'}},
      hint: 'Set the equations equal and rearrange to a quadratic $= 0$. Two distinct points means the discriminant is positive.',
      solution: ['$x^2 + 4 = 2x + k \\Rightarrow x^2 - 2x + (4 - k) = 0$', '$b^2 - 4ac = 4 - 4(4 - k) = 4k - 12$', 'Two distinct points: $4k - 12 > 0$, so $k > 3$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The points $A(2, 1)$ and $B(8, 5)$ are given. The perpendicular bisector of $AB$ meets the $x$-axis at $P$. Find the coordinates of $P$.',
      answer: {type: 'point', value: [7, 0]},
      hint: 'The perpendicular bisector passes through the midpoint of $AB$, at right angles to $AB$. On the $x$-axis, $y = 0$.',
      solution: ['Midpoint $(5, 3)$; gradient of $AB$ is $\\frac{4}{6} = \\frac{2}{3}$, so the bisector has gradient $-\\frac{3}{2}$.', '$y - 3 = -\\frac{3}{2}(x - 5)$', 'Put $y = 0$: $-3 = -\\frac{3}{2}(x - 5)$, so $x - 5 = 2$ and $P$ is $(7, 0)$.', 'Check: $PA^2 = 25 + 1 = 26$ and $PB^2 = 1 + 25 = 26$ $\\checkmark$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The points $A(-1, 1)$ and $B(7, 7)$ are the ends of a diameter of a circle. Find the $y$-coordinates of the points where the circle meets the $y$-axis.',
      answer: {type: 'set', values: [0, 8], var: 'y'},
      hint: 'The centre is the midpoint of $AB$ and the radius is half of $AB$. Then put $x = 0$ into the equation of the circle.',
      solution: ['Centre: the midpoint $(3, 4)$. $AB = \\sqrt{8^2 + 6^2} = 10$, so $r = 5$.', 'Circle: $(x - 3)^2 + (y - 4)^2 = 25$', 'Put $x = 0$: $9 + (y - 4)^2 = 25$, so $(y - 4)^2 = 16$ and $y - 4 = \\pm 4$.', '$y = 0$ or $y = 8$']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'The line $y = x + k$ is a tangent to the circle $x^2 + y^2 = 8$. Find the possible values of $k$.',
      answer: {type: 'set', values: [-4, 4], var: 'k'},
      hint: 'Substitute the line into the circle. A tangent meets the circle once, so the quadratic has a zero discriminant.',
      solution: ['$x^2 + (x + k)^2 = 8 \\Rightarrow 2x^2 + 2kx + k^2 - 8 = 0$', 'Tangent: $(2k)^2 - 4(2)(k^2 - 8) = 0$', '$4k^2 - 8k^2 + 64 = 0$, so $k^2 = 16$.', '$k = 4$ or $k = -4$']
    }
  ],

  // ----
  generators: [
    {
      // Gradient, length or midpoint of a segment, or the other end from a midpoint
      id: 'g-measure', level: 1,
      make(r) {
        const [P, R] = r.pick([['A', 'B'], ['P', 'Q'], ['C', 'D'], ['R', 'S']]);
        const kind = r.pick(['gradient', 'length', 'length', 'midpoint', 'end']);
        const x1 = r.int(-6, 5), y1 = r.int(-6, 5);
        if (kind === 'gradient') {
          const dx = r.nonzero(-6, 6), dy = r.nonzero(-8, 8), x2 = x1 + dx, y2 = y1 + dy, m = Q(dy, dx);
          const raw = tex.frac(dy, dx, true);
          return {
            level: 1, calc: false,
            prompt: `Find the gradient of the line through the points $${P}${pt(x1, y1)}$ and $${R}${pt(x2, y2)}$.`,
            answer: m[1] === 1 ? {type: 'number', value: m[0]} : {type: 'number', value: dy / dx, exact: plain.frac(dy, dx)},
            hint: 'Change in $y$ divided by change in $x$. Subtract in the same order on the top and the bottom.',
            solution: [`$m = \\dfrac{${diff(y2, y1)}}{${diff(x2, x1)}} = ${raw}$`, ...(raw === fracTex(m) ? [] : [`$m = ${fracTex(m)}$`])]
          };
        }
        if (kind === 'length') {
          const exact = r.chance(0.5);
          let dx, dy;
          if (exact) [dx, dy] = r.pick([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5]]);
          else { do { dx = r.int(1, 7); dy = r.int(1, 7); } while (isSquare(dx * dx + dy * dy)); }
          dx *= r.sign(); dy *= r.sign();
          const x2 = x1 + dx, y2 = y1 + dy, s = dx * dx + dy * dy, sr = surd(s);
          return {
            level: 1, calc: false,
            prompt: exact ? `Find the distance between the points $${P}${pt(x1, y1)}$ and $${R}${pt(x2, y2)}$.`
              : `Find the exact length of the line segment joining $${P}${pt(x1, y1)}$ and $${R}${pt(x2, y2)}$.`,
            answer: exact ? {type: 'number', value: Math.sqrt(s)} : {type: 'expr', value: surdPlain(sr), vars: []},
            hint: 'Work out how far across and how far up (or down) it is from one point to the other, then use Pythagoras.',
            solution: [`Across: $${diffEq(x2, x1)}$. Up: $${diffEq(y2, y1)}$.`, `$${P}${R}^2 = ${par(dx)}^2 + ${par(dy)}^2 = ${dx * dx} + ${dy * dy} = ${s}$`,
              `$${P}${R} = \\sqrt{${s}}${sr[0] === 1 ? '' : ` = ${surdTex(sr)}`}$`]
          };
        }
        if (kind === 'midpoint') {
          const dx = r.nonzero(-8, 8), dy = r.nonzero(-8, 8), x2 = x1 + dx, y2 = y1 + dy;
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          return {
            level: 1, calc: false,
            prompt: `Find the coordinates of the midpoint of the line segment joining $${P}${pt(x1, y1)}$ and $${R}${pt(x2, y2)}$.`,
            answer: {type: 'point', value: [mx, my]},
            hint: 'Average the two $x$-coordinates, then average the two $y$-coordinates.',
            solution: [`$\\left(\\dfrac{${sum(x1, x2)}}{2}, \\dfrac{${sum(y1, y2)}}{2}\\right) = \\left(\\dfrac{${tex.num(x1 + x2)}}{2}, \\dfrac{${tex.num(y1 + y2)}}{2}\\right)$`,
              `The midpoint is $${pt(mx, my)}$.`]
          };
        }
        const u = r.nonzero(-4, 4), v = r.nonzero(-4, 4), mx = x1 + u, my = y1 + v, xB = mx + u, yB = my + v;
        const step = (n, d) => `${tex.num(n)} ${d < 0 ? '-' : '+'} ${Math.abs(d)}`;
        return {
          level: 1, calc: false,
          prompt: `The midpoint of $${P}${R}$ is $M${pt(mx, my)}$. Given that $${P}$ is the point $${pt(x1, y1)}$, find the coordinates of $${R}$.`,
          answer: {type: 'point', value: [xB, yB]},
          hint: `$M$ is halfway, so the step from $${P}$ to $M$ also takes you from $M$ to $${R}$.`,
          solution: [`From $${P}$ to $M$, $x$ ${u > 0 ? 'increases' : 'decreases'} by $${Math.abs(u)}$ and $y$ ${v > 0 ? 'increases' : 'decreases'} by $${Math.abs(v)}$.`,
            `Make the same change again from $M$: $${R} = (${step(mx, u)}, ${step(my, v)}) = ${pt(xB, yB)}$`]
        };
      }
    },
    {
      // Line through a point with a given gradient (or parallel to a given line), as y = mx + c
      id: 'g-point-grad', level: 1,
      make(r) {
        const m = r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [-1, 1], [-2, 1], [-3, 1], [-4, 1], [1, 2], [-1, 2], [3, 2], [-3, 2], [1, 3], [-2, 3]]);
        const x1 = m[1] * r.int(-3, 3), y1 = r.int(-6, 6), c = through(m, x1, y1);
        const parallel = r.chance(0.4);
        let d = r.int(-6, 6);
        if (d === c[0]) d += 3;
        const mx1 = -m[0] * x1 / m[1];
        const expanded = `y = ${coefTex(m, 'x', true)}${tex.coef(mx1, '')}${tex.coef(y1, '')}`;
        return {
          level: 1, calc: false,
          prompt: parallel
            ? `Find the equation of the line through $${pt(x1, y1)}$ that is parallel to the line $${lineTex(m, Q(d))}$. Give your answer in the form $y = mx + c$.`
            : `Find the equation of the line with gradient $${fracTex(m)}$ that passes through the point $${pt(x1, y1)}$. Give your answer in the form $y = mx + c$.`,
          answer: {type: 'expr', value: linePlain(m, c), vars: ['x']},
          hint: parallel ? 'Parallel lines have the same gradient. Then use $y - y_1 = m(x - x_1)$.' : 'Use $y - y_1 = m(x - x_1)$ with the point you are given, then make $y$ the subject.',
          solution: [...(parallel ? [`Parallel lines have equal gradients, so $m = ${fracTex(m)}$.`] : []),
            `$${pointForm(m, x1, y1)}$`, ...(expanded === lineTex(m, c) || pointForm(m, x1, y1) === lineTex(m, c) ? [] : [`$${expanded}$`]), ...lineSteps(m, x1, y1, c).slice(1)]
        };
      }
    },
    {
      // Line through two points as y = mx + c, or a missing coordinate of a third point on it
      id: 'g-two-points', level: 2,
      make(r) {
        let dx, dy, m;
        do { dx = r.nonzero(-6, 6); dy = r.nonzero(-8, 8); m = Q(dy, dx); } while (m[1] > 4);
        const x1 = r.int(-5, 5), y1 = r.int(-5, 5), x2 = x1 + dx, y2 = y1 + dy, c = through(m, x1, y1);
        const [P, R] = r.pick([['A', 'B'], ['P', 'Q'], ['C', 'D']]);
        const raw = tex.frac(dy, dx, true);
        const grad = `$m = \\dfrac{${diff(y2, y1)}}{${diff(x2, x1)}} = ${raw}${raw === fracTex(m) ? '' : ` = ${fracTex(m)}`}$`;
        if (r.chance(0.35)) {
          const g = dx / m[1], t = r.pick([-2, -1, 2, 3].filter(n => n !== g)), x3 = x1 + t * m[1], k = y1 + t * m[0];
          return {
            level: 2, calc: false,
            prompt: `The point $(${tex.num(x3)}, k)$ lies on the line through $${P}${pt(x1, y1)}$ and $${R}${pt(x2, y2)}$. Find the value of $k$.`,
            answer: {type: 'number', value: k},
            hint: `The gradient from $${P}$ to $(${tex.num(x3)}, k)$ is the same as the gradient of $${P}${R}$.`,
            solution: [grad, `The gradient from $${P}$ to $(${tex.num(x3)}, k)$ is also $${fracTex(m)}$: $\\dfrac{${minus('k', y1)}}{${diff(x3, x1)}} = ${fracTex(m)}$`,
              `$k = ${y1 ? `${tex.num(y1)} + ` : ''}${fracPar(m)} \\times ${par(x3 - x1)} = ${tex.num(k)}$`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `Find the equation of the line through the points $${P}${pt(x1, y1)}$ and $${R}${pt(x2, y2)}$. Give your answer in the form $y = mx + c$.`,
          answer: {type: 'expr', value: linePlain(m, c), vars: ['x']},
          hint: 'Find the gradient first, then use $y - y_1 = m(x - x_1)$ with either point.',
          solution: [grad, ...lineSteps(m, x1, y1, c),
            `Check with $${R}$: $${fracTex(m)} \\times ${par(x2)}${c[0] ? ` ${c[0] < 0 ? '-' : '+'} ${fracTex([Math.abs(c[0]), c[1]])}` : ''} = ${tex.num(y2)}$ $\\checkmark$`]
        };
      }
    },
    {
      // Perpendicular line through a point, or the perpendicular bisector of AB, as y = mx + c
      id: 'g-perp', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          let a, b;
          do { a = r.int(1, 5); b = r.nonzero(-5, 5); } while (gcd(a, Math.abs(b)) !== 1);
          const d = r.int(-12, 12), mGiven = Q(-a, b), mPerp = Q(b, a);
          const x1 = a * r.int(-2, 2), y1 = r.int(-6, 6), c = through(mPerp, x1, y1);
          return {
            level: 2, calc: false,
            prompt: `Find the equation of the line through $${pt(x1, y1)}$ that is perpendicular to the line $${tex.coef(a, 'x', true)}${tex.coef(b, 'y')} = ${tex.num(d)}$. Give your answer in the form $y = mx + c$.`,
            answer: {type: 'expr', value: linePlain(mPerp, c), vars: ['x']},
            hint: 'Make $y$ the subject of the given line to read off its gradient. Perpendicular gradients multiply to $-1$.',
            solution: [`Rearrange the given line: $${tex.coef(b, 'y', true)} = ${tex.poly([-a, d])}$, so its gradient is $${fracTex(mGiven)}$.`,
              `The perpendicular gradient is $${fracTex(mPerp)}$, because $${fracTex(mGiven)} \\times ${fracPar(mPerp)} = -1$.`,
              ...lineSteps(mPerp, x1, y1, c)]
          };
        }
        const x1 = r.int(-5, 4), y1 = r.int(-5, 4), u = r.nonzero(-3, 3), v = r.nonzero(-3, 3);
        const x2 = x1 + 2 * u, y2 = y1 + 2 * v, Mx = x1 + u, My = y1 + v;
        const mAB = Q(v, u), mPerp = Q(-u, v), c = through(mPerp, Mx, My);
        return {
          level: 2, calc: false,
          prompt: `The points $A${pt(x1, y1)}$ and $B${pt(x2, y2)}$ are given. Find the equation of the perpendicular bisector of $AB$, giving your answer in the form $y = mx + c$.`,
          answer: {type: 'expr', value: linePlain(mPerp, c), vars: ['x']},
          hint: 'The perpendicular bisector passes through the midpoint of $AB$, at right angles to $AB$.',
          solution: [`Midpoint of $AB$: $${pt(Mx, My)}$`,
            `Gradient of $AB$: $${tex.frac(2 * v, 2 * u, true)} = ${fracTex(mAB)}$, so the perpendicular gradient is $${fracTex(mPerp)}$.`,
            ...lineSteps(mPerp, Mx, My, c)]
        };
      }
    },
    {
      // Centre or radius of a circle in expanded form, or r² from the centre and a point
      id: 'g-circle', level: 2,
      make(r) {
        const kind = r.pick(['centre', 'radius', 'radius', 'through']);
        const a = r.nonzero(-6, 6), b = r.nonzero(-6, 6);
        if (kind === 'through') {
          const p = r.nonzero(-5, 5), q = r.nonzero(-5, 5), k = p * p + q * q;
          return {
            level: 2, calc: false,
            prompt: `A circle has centre $${pt(a, b)}$ and passes through the point $${pt(a + p, b + q)}$. Its equation is $${sq('x', a)} + ${sq('y', b)} = k$. Find the value of $k$.`,
            answer: {type: 'number', value: k},
            hint: '$k$ is $r^2$: the square of the distance from the centre to the point.',
            solution: ['$k = r^2$, the squared distance from the centre to the point on the circle.',
              `$r^2 = (${diff(a + p, a)})^2 + (${diff(b + q, b)})^2 = ${par(p)}^2 + ${par(q)}^2 = ${k}$`, `$k = ${k}$`]
          };
        }
        const R = r.int(2, 9), R2 = R * R, lead = r.chance(0.25) ? 2 : 1, eq = circleExp(a, b, R2, lead);
        return {
          level: 2, calc: false,
          prompt: kind === 'centre' ? `Find the coordinates of the centre of the circle $${eq}$.` : `Find the radius of the circle $${eq}$.`,
          answer: kind === 'centre' ? {type: 'point', value: [a, b]} : {type: 'number', value: R},
          hint: lead === 2 ? 'Divide every term by $2$ first. Then complete the square in $x$ and in $y$.' : 'Complete the square in $x$ and in $y$ separately.',
          solution: [...(lead === 2 ? [`Divide by $2$: $${circleExp(a, b, R2)}$`] : []), ...completeSteps(a, b, R2),
            kind === 'centre' ? `The centre is $${pt(a, b)}$.` : `The radius is $\\sqrt{${R2}} = ${R}$.`]
        };
      }
    },
    {
      // Tangent (or normal) to a circle at a given point, as y = mx + c
      id: 'g-tangent', level: 3,
      make(r) {
        const a = r.int(-3, 3), b = r.int(-3, 3), p = r.nonzero(-4, 4), q = r.nonzero(-4, 4);
        const R2 = p * p + q * q, Px = a + p, Py = b + q;
        const expanded = a !== 0 && b !== 0 && r.chance(0.5), normal = r.chance(0.25);
        const mR = Q(q, p), m = normal ? mR : Q(-p, q), c = through(m, Px, Py);
        const raw = tex.frac(q, p, true);
        return {
          level: 3, calc: false,
          prompt: `The point $P${pt(Px, Py)}$ lies on the circle $${expanded ? circleExp(a, b, R2) : circleStd(a, b, R2)}$. Find the equation of the ${normal ? 'normal' : 'tangent'} to the circle at $P$, giving your answer in the form $y = mx + c$.`,
          figure: circleFig(a, b, Math.sqrt(R2), [{circle: [[a, b], Math.sqrt(R2)], color: 'blue'},
            {point: [a, b], label: '$C$', anchor: `${b >= 0 ? 'n' : 's'}${a === 0 || p < 0 ? 'e' : 'w'}`, color: 'white'},
            {point: [Px, Py], label: '$P$', anchor: Px === 0 && Py !== 0 ? (p > 0 ? 'e' : 'w') : Py === 0 && Px !== 0 ? `n${p > 0 ? 'e' : 'w'}` : dirAnchor(p, q), color: 'pink'}]),
          answer: {type: 'expr', value: linePlain(m, c), vars: ['x']},
          hint: normal ? 'The normal at $P$ is perpendicular to the tangent, so it lies along the radius through $P$.' : 'The tangent is perpendicular to the radius at $P$. Find the centre first.',
          solution: [expanded ? `Complete the square: $${circleStd(a, b, R2)}$, so the centre is $C${pt(a, b)}$.` : `The centre is $C${pt(a, b)}$.`,
            `Gradient of the radius $CP$: $\\dfrac{${diff(Py, b)}}{${diff(Px, a)}} = ${raw}${raw === fracTex(mR) ? '' : ` = ${fracTex(mR)}`}$`,
            normal ? `The normal lies along the radius, so its gradient is $${fracTex(m)}$.` : `The tangent is perpendicular to the radius, so its gradient is $${fracTex(m)}$.`,
            ...lineSteps(m, Px, Py, c)]
        };
      }
    },
    {
      // Tangency and the discriminant: a line and a parabola or a circle
      id: 'g-touch', level: 3,
      make(r) {
        const kind = r.pick(['parabola', 'parabola-set', 'circle']);
        if (kind === 'circle') {
          const [m, R2] = r.pick([[1, 18], [1, 32], [1, 50], [-1, 18], [-1, 32], [-1, 50], [2, 5], [-2, 5], [2, 20], [-2, 20], [2, 45], [-2, 45], [3, 10], [-3, 10], [3, 40], [-3, 40], [4, 17], [-4, 17], [7, 2], [-7, 2], [7, 8], [-7, 8]]);
          const k2 = (1 + m * m) * R2, K = Math.sqrt(k2), mx = tex.coef(m, 'x', true);
          return {
            level: 3, calc: false,
            prompt: `The line $y = ${mx} + k$ is a tangent to the circle $x^2 + y^2 = ${R2}$. Find the possible values of $k$.`,
            answer: {type: 'set', values: [K, -K], var: 'k'},
            hint: 'Substitute the line into the circle. A tangent meets the circle once, so the discriminant of the quadratic is zero.',
            solution: [`$x^2 + (${mx} + k)^2 = ${R2} \\Rightarrow ${tex.coef(1 + m * m, 'x^2', true)}${tex.coef(2 * m, 'kx')} + k^2 - ${R2} = 0$`,
              `Tangent: $(${tex.coef(2 * m, 'k', true)})^2 - 4(${1 + m * m})(k^2 - ${R2}) = 0$`,
              `$${4 * m * m}k^2 - ${4 * (1 + m * m)}k^2 + ${4 * (1 + m * m) * R2} = 0$, so $4k^2 = ${4 * k2}$ and $k^2 = ${k2}$.`,
              `$k = ${tex.num(K)}$ or $k = ${tex.num(-K)}$`]
          };
        }
        const m = r.nonzero(-3, 3);
        let b, c;
        do { b = r.int(-5, 5); } while ((b - m) % 2 !== 0 || b === m);
        const D = (b - m) * (b - m);
        do { c = r.int(-5, 5); } while (4 * c === D);
        const k0 = c - D / 4, mx = tex.coef(m, 'x', true), curve = tex.poly([1, b, c]);
        const quad = `x^2${tex.coef(b - m, 'x')}${c ? tex.coef(c, '') : ''} - k = 0`;
        const disc = `${par(b - m)}^2 - 4(${c ? `${tex.num(c)} - k` : '-k'})`;
        const rest = D - 4 * c;
        if (kind === 'parabola') {
          return {
            level: 3, calc: false,
            prompt: `The line $y = ${mx} + k$ is a tangent to the curve $y = ${curve}$. Find the value of $k$.`,
            answer: {type: 'number', value: k0},
            hint: 'Set the equations equal to get a quadratic in $x$. A tangent meets the curve once, so the discriminant is zero.',
            solution: [`$${curve} = ${mx} + k \\Rightarrow ${quad}$`, `Tangent, so the discriminant is zero: $${disc} = 0$`,
              `$${tex.num(rest)} + 4k = 0$, so $k = ${tex.num(k0)}$`]
          };
        }
        const two = r.chance(0.5), K = tex.num(k0), nK = tex.num(-k0);
        const slip = `The constant term is $${c ? `${tex.num(c)} - k` : '-k'}$, not $${c ? `${tex.num(c)} + k` : 'k'}$: using $${c ? `${tex.num(c)} + k` : 'k'}$ gives discriminant $${tex.num(rest)} - 4k$ instead of $${tex.num(rest)} + 4k$.`;
        return {
          level: 3, calc: false,
          prompt: `Find the set of values of $k$ for which the line $y = ${mx} + k$ ${two ? 'meets the curve' : 'does not meet the curve'} $y = ${curve}$${two ? ' at two distinct points' : ''}.`,
          answer: two
            ? {type: 'mcq', choices: [`$k > ${K}$`, `$k \\ge ${K}$`, `$k < ${K}$`, `$k < ${nK}$`], correct: 0,
              why: {1: `When $k = ${K}$ the discriminant is zero: the line is a tangent and meets the curve only once.`,
                2: `For $k < ${K}$ the discriminant is negative, so the line misses the curve.`,
                3: slip}}
            : {type: 'mcq', choices: [`$k < ${K}$`, `$k \\le ${K}$`, `$k > ${K}$`, `$k > ${nK}$`], correct: 0,
              why: {1: `When $k = ${K}$ the discriminant is zero: the line touches the curve, so it does meet it.`,
                2: `For $k > ${K}$ the discriminant is positive: the line meets the curve twice.`,
                3: slip}},
          hint: `Set the equations equal and rearrange to a quadratic $= 0$. ${two ? 'Two distinct points means the discriminant is positive.' : 'No meeting points means the discriminant is negative.'}`,
          solution: [`$${curve} = ${mx} + k \\Rightarrow ${quad}$`, `$b^2 - 4ac = ${disc} = ${tex.num(rest)} + 4k$`,
            two ? `Two distinct points: $${tex.num(rest)} + 4k > 0$, so $k > ${K}$.` : `No points: $${tex.num(rest)} + 4k < 0$, so $k < ${K}$.`]
        };
      }
    },
    {
      // Where a line meets a circle: x-coordinates, midpoint of the chord, or its exact length
      id: 'g-line-circle', level: 3,
      make(r) {
        const R2 = r.pick([5, 10, 13, 25, 25]), pts = lattice(R2), pairs = [];
        for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[j][0] - pts[i][0], dy = pts[j][1] - pts[i][1];
          if (dx !== 0 && dy % dx === 0 && dy !== 0 && Math.abs(dy / dx) <= 3) pairs.push([pts[i], pts[j], dy / dx]);
        }
        const [o1, o2, m] = r.pick(pairs);
        const a = r.int(-3, 3), b = r.int(-3, 3);
        let x1 = a + o1[0], x2 = a + o2[0];
        if (x1 > x2) [x1, x2] = [x2, x1];
        const c = b + o1[1] - m * (a + o1[0]), y1 = m * x1 + c, y2 = m * x2 + c;
        const kind = r.pick(['xs', 'mid', 'len']);
        const expanded = a !== 0 && b !== 0 && r.chance(0.4), alt = r.chance(0.4);
        const line = alt ? `y${tex.coef(-m, 'x')} = ${tex.num(c)}` : `y = ${tex.poly([m, c])}`;
        const e = c - b, L = 1 + m * m, Bq = 2 * m * e - 2 * a, Cq = a * a + e * e - R2;
        const ysq = e === 0 ? `${m * m === 1 ? '' : m * m}x^2` : `(${tex.poly([m, e])})^2`;
        const fact = (u, w) => (u === 0 ? `x(${minus('x', w)})` : w === 0 ? `x(${minus('x', u)})` : `(${minus('x', u)})(${minus('x', w)})`);
        const s = (x2 - x1) ** 2 + (y2 - y1) ** 2, sr = surd(s);
        const ask = {xs: 'Find the $x$-coordinates of $A$ and $B$.', mid: 'Find the coordinates of the midpoint of $AB$.', len: 'Find the exact length of $AB$.'}[kind];
        const prep = [expanded ? `complete the square: $${circleStd(a, b, R2)}$` : '', alt ? `the line is $y = ${tex.poly([m, c])}$` : ''].filter(Boolean).join('; ');
        const steps = [...(prep ? [`First, ${prep}.`] : []),
          `Substitute: $${sq('x', a)} + ${ysq} = ${R2} \\Rightarrow ${tex.poly([L, Bq, Cq])} = 0$`,
          `Divide by $${L}$: $${tex.poly([1, -(x1 + x2), x1 * x2])} = 0$, so $${fact(x1, x2)} = 0$ and $x = ${tex.num(x1)}$ or $x = ${tex.num(x2)}$.`];
        if (kind !== 'xs') steps.push(`From the line, the points are $${pt(x1, y1)}$ and $${pt(x2, y2)}$.`);
        if (kind === 'mid') steps.push(`Midpoint: $\\left(\\dfrac{${sum(x1, x2)}}{2}, \\dfrac{${sum(y1, y2)}}{2}\\right) = ${pt((x1 + x2) / 2, (y1 + y2) / 2)}$`);
        if (kind === 'len') steps.push(`$AB = \\sqrt{${par(x2 - x1)}^2 + ${par(y2 - y1)}^2} = \\sqrt{${s}}${sr[0] === 1 ? '' : ` = ${surdTex(sr)}`}$`);
        return {
          level: 3, calc: false,
          prompt: `The line $${line}$ meets the circle $${expanded ? circleExp(a, b, R2) : circleStd(a, b, R2)}$ at the points $A$ and $B$. ${ask}`,
          answer: kind === 'xs' ? {type: 'set', values: [x1, x2]}
            : kind === 'mid' ? {type: 'point', value: [(x1 + x2) / 2, (y1 + y2) / 2]}
              : sr[1] === 1 ? {type: 'number', value: sr[0]} : {type: 'expr', value: surdPlain(sr), vars: []},
          hint: 'Substitute the line into the circle to get a quadratic in $x$, then solve it.',
          solution: steps
        };
      }
    }
  ],

  // ----
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'Coordinate geometry turns pictures into algebra. Here are two points: A is one, two, and B is seven, ten.',
            do: [{title: 'Coordinate geometry'}, {draw: [A('$A(1, 2)$'), B('$B(7, 10)$')]}, {text: 'Two points: $A(1, 2)$ and $B(7, 10)$.'}]},
          {say: 'From these two points we can find a line, a line at right angles, and a circle.',
            do: [{draw: [LINE_AB, {...PERP, dashed: true}, CIRCLE]}]},
          {say: 'Let us build the tools one at a time.',
            do: [{list: ['Gradient, length, midpoint', 'Equations of lines', 'Perpendicular lines', 'Circles and tangents']}]}
        ]
      },
      {
        chapter: 'Gradient, length, midpoint',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'First, the gradient. From A to B is six across and eight up.',
            do: [{title: 'Gradient, length, midpoint'},
              {draw: [A('$A$', 's'), B('$B$', 'n'), {seg: [[1, 2], [7, 10]], id: 'ab', color: 'blue'},
                {seg: [[1, 2], [7, 2]], id: 'run', color: 'green', dashed: true, label: '$6$', anchor: 's'},
                {seg: [[7, 2], [7, 10]], id: 'rise', color: 'pink', dashed: true, label: '$8$', anchor: 'e'}]}]},
          {say: 'Gradient is rise over run: eight over six, or four thirds. Subtract in the same order, top and bottom.',
            do: [{math: 'm = \\frac{10 - 2}{7 - 1} = \\frac{8}{6} = \\frac{4}{3}', id: 'm'}]},
          {say: 'The run and rise form a right-angled triangle, so the length A B comes from Pythagoras.',
            do: [{draw: {angle: [[1, 2], [7, 2], [7, 10]], right: true, color: 'muted'}}, {math: 'AB = \\sqrt{6^2 + 8^2}', id: 'd'}]},
          {say: 'Thirty six plus sixty four is a hundred, so A B is ten.',
            do: [{math: '= \\sqrt{100} = 10', id: 'd2'}, {box: 'd2'}]},
          {say: 'The midpoint averages the coordinates: halfway from one to seven is four, and from two to ten is six.',
            do: [{draw: {point: [4, 6], id: 'M', color: 'yellow', label: '$M(4, 6)$', anchor: 'w'}},
              {math: 'M = \\left(\\frac{1 + 7}{2}, \\frac{2 + 10}{2}\\right) = (4, 6)', id: 'mid'}]}
        ]
      },
      {
        chapter: 'Equation of a line',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'Now the equation of line A B. Any point x, y on it has gradient four thirds from A.',
            do: [{title: 'Equation of a line'}, {draw: [LINE_AB, A('$A$', 'nw'), B('$B$', 'nw'), {point: [5.5, 8], id: 'P', color: 'yellow', label: '$(x, y)$', anchor: 'nw'}]},
              {math: '\\frac{y - 2}{x - 1} = \\frac{4}{3}', id: 'g'}]},
          {say: 'Multiply up to get the point gradient form: y minus y one equals m, times x minus x one.',
            do: [{math: 'y - 2 = \\tfrac{4}{3}(x - 1)', id: 'pg', note: '$y - y_1 = m(x - x_1)$'}]},
          {say: 'Multiply by three and collect terms: four x minus three y plus two equals zero.',
            do: [{math: '3y - 6 = 4x - 4', id: 's1'}, {math: '4x - 3y + 2 = 0', id: 'ans'}, {box: 'ans'}]},
          {say: 'Check with B: twenty eight, minus thirty, plus two, is zero.',
            do: [{math: '4(7) - 3(10) + 2 = 0', id: 'chk', note: '$B$ fits $\\checkmark$'}, {highlight: 'B'}]}
        ]
      },
      {
        chapter: 'Perpendicular lines',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'Next, a line at right angles to A B, through the midpoint. Along A B, three across goes four up.',
            do: [{title: 'Perpendicular lines'},
              {draw: [LINE_AB, {point: [4, 6], id: 'M', color: 'white', label: '$M$', anchor: 'w'},
                {seg: [[4, 6], [7, 6]], id: 'r1', color: 'green', dashed: true, label: '$3$', anchor: 's'},
                {seg: [[7, 6], [7, 10]], id: 'u1', color: 'pink', dashed: true, label: '$4$', anchor: 'e'}]}]},
          {say: 'Turn the triangle through a right angle: four across, three down. The gradient is minus three quarters.',
            do: [{fade: 'r1'}, {fade: 'u1'},
              {draw: [{seg: [[4, 6], [8, 6]], id: 'r2', color: 'green', dashed: true, label: '$4$', anchor: 'n'},
                {seg: [[8, 6], [8, 3]], id: 'u2', color: 'pink', dashed: true, label: '$3$', anchor: 'e'},
                PERP, {angle: [[7, 10], [4, 6], [8, 3]], right: true, color: 'white'}]},
              {math: 'm_2 = -\\tfrac{3}{4}', id: 'm2'}]},
          {say: 'Flip the fraction and change the sign. Perpendicular gradients multiply to minus one.',
            do: [{math: 'm_1 m_2 = \\tfrac{4}{3} \\times \\left(-\\tfrac{3}{4}\\right) = -1', id: 'prod'}, {box: 'prod'}]},
          {say: 'A common slip is changing only the sign. Minus four thirds fails the test: the product is minus sixteen ninths.',
            do: [{math: 'm_2 = -\\tfrac{4}{3}', id: 'w', note: 'product $-\\tfrac{16}{9} \\ne -1$'}, {strike: 'w'}]},
          {say: 'This yellow line is the perpendicular bisector of A B. Through four, six, it is three x plus four y equals thirty six.',
            do: [{math: 'y - 6 = -\\tfrac{3}{4}(x - 4)', id: 'pb'}, {math: '3x + 4y = 36', id: 'pb2'}, {box: 'pb2'}]}
        ]
      },
      {
        chapter: 'Circles',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'Every point on a circle is the same distance from its centre. Here the centre is four, six, and the radius five.',
            do: [{title: 'Circles'}, {draw: [CIRCLE, {point: [4, 6], id: 'M', color: 'white', label: '$(4, 6)$', anchor: 'w'},
              {seg: [[4, 6], [8, 9]], id: 'rad', color: 'yellow', label: '$5$', anchor: 'nw'}]}]},
          {say: 'A point x, y on it is x minus four across from the centre, and y minus six up.',
            do: [{draw: [{point: [8, 9], id: 'P', color: 'yellow', label: '$(x, y)$', anchor: 'ne'},
              {seg: [[4, 6], [8, 6]], color: 'green', dashed: true, label: '$x - 4$', anchor: 's'},
              {seg: [[8, 6], [8, 9]], color: 'pink', dashed: true, label: '$y - 6$', labelAt: 0.25, anchor: 'w'}]}]},
          {say: 'So Pythagoras gives the equation: x minus four, squared, plus y minus six, squared, equals twenty five.',
            do: [{math: '(x - 4)^2 + (y - 6)^2 = 25', id: 'eq'}, {box: 'eq'}]},
          {say: 'In general: centre a, b, radius r. Watch the signs, and remember the right side is r squared.',
            do: [{math: '(x - a)^2 + (y - b)^2 = r^2', id: 'gen', note: 'centre $(a, b)$, radius $r$'}]},
          {say: 'Expanding gives the other form you must recognise.',
            do: [{math: 'x^2 + y^2 - 8x - 12y + 27 = 0', id: 'exp'}]},
          {say: 'A B is a diameter. For any other point C on the circle, like eight, three, the angle at C is a right angle.',
            do: [{clear: 'figure'}, {draw: [{...CIRCLE, id: 'circ2'}, {point: [4, 6], color: 'white'}, A('$A$', 'sw'), B('$B$', 'ne'), {point: [8, 3], id: 'C', color: 'white', label: '$C$', anchor: 'se'},
              {seg: [[1, 2], [7, 10]], color: 'muted', dashed: true}, {seg: [[1, 2], [8, 3]], color: 'blue'}, {seg: [[7, 10], [8, 3]], color: 'blue'}, {angle: [[1, 2], [8, 3], [7, 10]], right: true, color: 'white'}]},
              {math: 'm_{AC} \\times m_{BC} = \\tfrac{1}{7} \\times (-7) = -1', id: 'semi', note: 'angle in a semicircle'}]}
        ]
      },
      {
        chapter: 'Completing the square',
        layout: 'board',
        beats: [
          {say: 'To go back to the centre and radius, complete the square. Group the x terms and the y terms.',
            do: [{title: 'From expanded form to centre'}, {math: '(x^2 - 8x) + (y^2 - 12y) + 27 = 0', id: 'e1'}]},
          {say: 'x squared minus eight x is x minus four, squared, minus sixteen. Likewise for y: y minus six, squared, minus thirty six.',
            do: [{math: '(x - 4)^2 - 16 + (y - 6)^2 - 36 + 27 = 0', id: 'e2'}]},
          {say: 'Sixteen plus thirty six minus twenty seven is twenty five. Centre four, six; radius five.',
            do: [{math: '(x - 4)^2 + (y - 6)^2 = 25', id: 'e3', note: 'centre $(4, 6)$, $r = 5$'}, {box: 'e3'}]},
          {say: 'Your turn. Find the centre and radius of x squared plus y squared plus six x minus two y minus fifteen equals zero.',
            do: [{clear: 'board'}, {math: 'x^2 + y^2 + 6x - 2y - 15 = 0', id: 'tq'},
              {try: 'Find the centre and radius of the circle $x^2 + y^2 + 6x - 2y - 15 = 0$.', seconds: 8}]},
          {say: 'x plus three, squared, plus y minus one, squared, equals twenty five. Centre minus three, one; radius five.',
            do: [{answer: '$(x + 3)^2 + (y - 1)^2 = 15 + 9 + 1 = 25$: centre $(-3, 1)$, radius $5$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'Exam style. Find the tangent to this circle at B, seven, ten.',
            do: [{title: 'Exam-style: a tangent'}, {draw: [CIRCLE, {point: [4, 6], id: 'M', color: 'white', label: '$M$', anchor: 'w'}, B('$B(7, 10)$', 'ne')]},
              {text: 'Find the tangent to $(x - 4)^2 + (y - 6)^2 = 25$ at $B(7, 10)$.'}]},
          {say: 'A tangent is perpendicular to the radius at the point where it touches.',
            do: [{draw: [{seg: [[4, 6], [7, 10]], id: 'rad', color: 'blue'}, {line: [[7, 10], [11, 7]], id: 'tan', color: 'yellow'},
              {angle: [[4, 6], [7, 10], [11, 7]], right: true, color: 'white'}]}]},
          {say: 'The radius has gradient four over three. So the tangent has gradient minus three quarters.',
            do: [{math: 'm_{MB} = \\frac{10 - 6}{7 - 4} = \\frac{4}{3}', id: 'mr'}, {math: 'm = -\\tfrac{3}{4}', id: 'mt', note: 'perpendicular'}]},
          {say: 'Through B: y minus ten equals minus three quarters, times x minus seven.',
            do: [{math: 'y - 10 = -\\tfrac{3}{4}(x - 7)', id: 'pf'}]},
          {say: 'Multiply by four and rearrange: three x plus four y equals sixty one. Check: twenty one plus forty is sixty one.',
            do: [{math: '3x + 4y = 61', id: 'ans', note: '$21 + 40 = 61$ $\\checkmark$'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Lines meeting curves',
        layout: 'split',
        figure: {view: [-4.5, 4.5, -4.5, 4.5], axes: true, grid: true, equal: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'To find where a line meets a circle, substitute. Here, y equals x plus k meets x squared plus y squared equals eight.',
            do: [{title: 'Where lines meet curves'},
              {draw: [{circle: [[0, 0], 2.8284], id: 'c8', color: 'green', label: '$x^2 + y^2 = 8$'}, {fn: 'x+k', params: {k: 1}, id: 'L', color: 'blue'}]},
              {math: 'x^2 + (x + k)^2 = 8', id: 's'},
              {text: 'Here $k = 1$. Changing $k$ slides the line up or down.'}]},
          {say: 'Expand and collect: a quadratic in x.',
            do: [{math: '2x^2 + 2kx + k^2 - 8 = 0', id: 'q'}]},
          {say: 'Its discriminant counts the meeting points: positive for two, zero for a tangent, negative for none.',
            do: [{list: ['$b^2 - 4ac > 0$: two points', '$b^2 - 4ac = 0$: a tangent', '$b^2 - 4ac < 0$: no points']}]},
          {say: 'Here, b squared minus four a c is sixty four, minus four k squared.',
            do: [{math: '(2k)^2 - 8(k^2 - 8) = 64 - 4k^2', id: 'd'}]},
          {say: 'For a tangent it is zero, so k is plus or minus four. Watch the line slide until it just touches.',
            do: [{math: '64 - 4k^2 = 0 \\Rightarrow k = \\pm 4', id: 'k'}, {box: 'k'}, {animate: {id: 'L', to: {params: {k: 4}}, dur: 2.2}},
              {draw: {point: [-2, 2], id: 'T', color: 'yellow'}, at: 3.2}]},
          {say: 'Slide further and it misses. The same method works for a line and a parabola.',
            do: [{fade: 'T'}, {animate: {id: 'L', to: {params: {k: 5.6}}, dur: 1.8}}, {text: 'For $k > 4$ or $k < -4$: no meeting points.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'To recap. Gradient is rise over run, length is Pythagoras, and the midpoint averages the coordinates.',
            do: [{title: 'Recap'}, {draw: [LINE_AB, {point: [1, 2], color: 'white'}, {point: [7, 10], color: 'white'}, {seg: [[1, 2], [7, 2]], color: 'green', dashed: true}, {seg: [[7, 2], [7, 10]], color: 'pink', dashed: true}]},
              {list: ['$m = \\frac{\\text{rise}}{\\text{run}}$; length by Pythagoras', 'Line: $y - y_1 = m(x - x_1)$', 'Perpendicular: $m_1 m_2 = -1$']}]},
          {say: 'Use y minus y one equals m, times x minus x one, and perpendicular gradients multiply to minus one.',
            do: [{draw: [{...PERP, dashed: true}]}]},
          {say: 'Circles: x minus a, squared, plus y minus b, squared, equals r squared. Tangents meet radii at right angles. Now try the practice questions.',
            do: [{draw: [CIRCLE, {line: [[7, 10], [11, 7]], color: 'yellow'}]},
              {list: ['Circle: $(x - a)^2 + (y - b)^2 = r^2$', 'Tangent $\\perp$ radius', 'Substitute; $b^2 - 4ac$ counts the points']}]}
        ]
      }
    ]
  }
};
