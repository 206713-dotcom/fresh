// Distance, midpoint and perpendicular lines (0580 E3.4, E3.7; 0607 C4.3, E4.3, E4.6): the length and midpoint
// of a line segment from coordinates; perpendicular gradients (m1 × m2 = −1), the equation of a perpendicular line
// and of a perpendicular bisector. Gradient from two points, y = mx + c and parallel lines are taught in
// `coordinates` and only used here; circles in coordinate geometry belong to `circle-coordinates` (0606).
import {tex, gcd, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** "4 - (-1)": a subtraction of coordinates, negatives bracketed. */
const sub = (a, b) => `${tex.num(a)} - ${par(b)}`;
/** "y - 3", "y + 2", or just "y" when n = 0. */
const minus = (v, n) => (n === 0 ? v : n > 0 ? `${v} - ${tex.num(n)}` : `${v} + ${tex.num(-n)}`);
/** A constant term joined on: " + 4", " - 4", or '' for 0. */
const plusC = n => (n === 0 ? '' : n > 0 ? ` + ${tex.num(n)}` : ` - ${tex.num(-n)}`);
/** p/q in lowest terms as TeX, sign in front; whole numbers stay whole. */
function frac(p, q) {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(Math.abs(p), q);
  p /= g; q /= g;
  return q === 1 ? tex.num(p) : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`;
}
/** The same fraction in brackets when it is negative (for products). */
const pfrac = (p, q) => (p * q < 0 ? `\\left(${frac(p, q)}\\right)` : frac(p, q));
/** The x-term of a line with gradient p/q: x, −x, 3x, −\frac{2}{3}x. */
function mx(p, q) {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(Math.abs(p), q);
  p /= g; q /= g;
  return q === 1 ? tex.coef(p, 'x', true) : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}x`;
}
/** A constant n/d joined on as a fraction: " + \frac{1}{2}". */
const plusFrac = (n, d) => (n === 0 ? '' : ` ${n * d < 0 ? '-' : '+'} ${frac(Math.abs(n), Math.abs(d))}`);
/** y = (p/q)x + c as TeX, and in parser syntax for an answer value. */
const lineTex = (p, q, c) => `y = ${mx(p, q)}${plusC(c)}`;
function linePlain(p, q, c) {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(Math.abs(p), q);
  p /= g; q /= g;
  const xt = q !== 1 ? `${p}/${q}*x` : p === 1 ? 'x' : p === -1 ? '-x' : `${p}*x`;
  return `${xt}${c === 0 ? '' : c > 0 ? `+${c}` : `${c}`}`;
}
/** "y - y1 = m(x - x1)" with gradient p/q, tidied for m = ±1 and x1 = 0. */
function pointSlope(p, q, x0, y0) {
  const m = frac(p, q);
  const rhs = x0 === 0 ? mx(p, q) : `${m === '1' ? '' : m === '-1' ? '-' : m}(${minus('x', x0)})`;
  return `${minus('y', y0)} = ${rhs}`;
}
const isSquare = n => Number.isInteger(Math.sqrt(n));
/** No zero coordinates (they make working like "6 - 0" or "0 + 4"). */
const noZero = (...xs) => xs.every(v => v !== 0);
/** Calculator display: 7.615… */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
const shown = (x, spec) => (spec.sf ? Number(x.toPrecision(spec.sf)).toPrecision(spec.sf) : roundTo(x, spec.dp ?? 0).toFixed(Math.max(0, spec.dp ?? 0)));
const howRound = s => (s.sf ? `${s.sf} significant figures` : `${s.dp} decimal place${s.dp === 1 ? '' : 's'}`);
const shortRound = s => (s.sf ? `${s.sf} s.f.` : `${s.dp} d.p.`);
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29], [12, 16, 20]];
const LETTERS = [['A', 'B'], ['P', 'Q'], ['C', 'D'], ['E', 'F']];

/** Axes figure for a practice card: grid lines every 1 (every 2 on a long axis). */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'],
  ticks: [view[1] - view[0] > 13 ? 2 : 1, view[3] - view[2] > 13 ? 2 : 1], items});
/** Two labelled points joined by a segment, with the axes in view. pts = [[labelTex, x, y], [labelTex, x, y]]. */
function twoPoints(pts) {
  const xs = pts.map(p => p[1]), ys = pts.map(p => p[2]);
  const view = [Math.floor(Math.min(...xs, 0) - 1.5), Math.ceil(Math.max(...xs, 0) + 1.5),
    Math.floor(Math.min(...ys, 0) - 1.5), Math.ceil(Math.max(...ys, 0) + 1.5)];
  // Label each point on the side away from the other point (clear of the segment), or above/below it when a
  // side label would sit across the y-axis.
  const anchor = (x, y, ox, oy) => {
    const side = ox > x ? 'w' : 'e';
    const acrossAxis = side === 'w' ? x > 0 && x < 1.8 : x < 0 && x > -1.8;
    return acrossAxis ? (y < oy ? 's' : 'n') : side;
  };
  return grid(view, [{seg: [[xs[0], ys[0]], [xs[1], ys[1]]], color: 'blue'},
    ...pts.map(([t, x, y], i) => ({point: [x, y], color: 'white', label: t, anchor: anchor(x, y, xs[1 - i], ys[1 - i])}))]);
}

// Video pieces. The running example is A(1, 2), B(7, 10): across 6, up 8, AB = 10, midpoint M(4, 6), gradient 4/3,
// perpendicular bisector y = −3/4 x + 9 (through P(8, 3), which is √50 from both A and B).
// Colours: AB blue, across green, up pink, midpoint yellow, perpendicular orange.
const VIEW = {view: [-1, 9, -1, 11], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true};
const vA = () => ({point: [1, 2], id: 'A', color: 'white', label: '$A(1, 2)$', anchor: 'se'});
const vB = () => ({point: [7, 10], id: 'B', color: 'white', label: '$B(7, 10)$', anchor: 'e'});
const vAB = () => ({seg: [[1, 2], [7, 10]], id: 'AB', color: 'blue'});
const vLegs = () => [{seg: [[1, 2], [7, 2]], id: 'ac', color: 'green', dashed: true},
  {seg: [[7, 2], [7, 10]], id: 'up', color: 'pink', dashed: true},
  {angle: [[1, 2], [7, 2], [7, 10]], right: true, color: 'muted'}];
const vM = (label = '$M$', anchor = 'w') => ({point: [4, 6], id: 'M', color: 'yellow', label, anchor});
const vPerp = () => ({fn: '-0.75x+9', id: 'perp', color: 'orange'});
const vRight = () => ({angle: [[7, 10], [4, 6], [8, 3]], right: true, color: 'orange'});

export default {
  id: 'distance-midpoint',
  title: 'Distance, midpoint and perpendicular lines',
  unit: 'coordinates',
  tier: 'extended',
  requires: ['coordinates', 'pythagoras'],
  syllabus: {'0580': ['E3.4', 'E3.7'], '0607': ['C4.3', 'E4.3', 'E4.6']},
  summary: 'Find the length and midpoint of a line segment, and the equation of a perpendicular line or perpendicular bisector.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Give two places coordinates, on a map, a game screen or a building plan, and you can work out how far apart they are, exactly where halfway is, and the line of points that are equally far from both. All three come from tools you already have: Pythagoras, averages and gradients.',
    sections: [
      {
        title: 'The length of a line segment',
        body: [
          'Join $A(1, 2)$ to $B(7, 10)$ and draw a right-angled triangle underneath: across from $A$, then up to $B$. The across side is $7 - 1 = 6$ and the up side is $10 - 2 = 8$. Subtracting the coordinates gives the two shorter sides.',
          '$AB$ is the **hypotenuse**, so Pythagoras gives $AB^2 = 6^2 + 8^2 = 100$ and $AB = 10$. Doing the same with letters gives the distance formula below.',
          'The order you subtract in does not matter, because squaring makes a negative positive: $(-6)^2 = 36$. What matters is subtracting both coordinates in the same order and bracketing negatives: $4 - (-2) = 6$.'
        ],
        formula: 'AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
        tip: 'Sense check: the length is longer than both the across and the up distances, but shorter than the two added together.'
      },
      {
        title: 'The midpoint',
        body: [
          'The **midpoint** of $AB$ is halfway across and halfway up. Halfway between two numbers is their mean, so add the coordinates and halve.',
          'For $A(1, 2)$ and $B(7, 10)$: $\\left(\\frac{1 + 7}{2}, \\frac{2 + 10}{2}\\right) = (4, 6)$.',
          'To find an end point from the midpoint, use the step. From $A(1, 2)$ to $M(4, 6)$ is $3$ across and $4$ up, so the same step again from $M$ lands on $B(7, 10)$.'
        ],
        formula: 'M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)',
        tip: 'Length and gradient **subtract** coordinates; the midpoint **adds** them. Halving the difference gives the step to the middle, not the middle itself.'
      },
      {
        title: 'Perpendicular gradients',
        body: [
          'Draw the gradient triangle of a line: $3$ across and $4$ up gives gradient $\\frac{4}{3}$. Turn the picture through $90^\\circ$ and the triangle becomes $4$ across and $3$ down: gradient $-\\frac{3}{4}$.',
          'So the gradient of a **perpendicular** line is the **negative reciprocal**: flip the fraction and change its sign. The two gradients always multiply to $-1$: $\\frac{4}{3} \\times \\left(-\\frac{3}{4}\\right) = -1$.',
          'Read the gradient from $y = mx + c$ only once $y$ is the subject. For $2y = 3x + 1$, divide by $2$ first: $y = \\frac{3}{2}x + \\frac{1}{2}$, so $m = \\frac{3}{2}$ and a perpendicular gradient is $-\\frac{2}{3}$.'
        ],
        formula: 'm_1 \\times m_2 = -1',
        tip: 'Write a whole-number gradient as a fraction first: $5 = \\frac{5}{1}$, so the perpendicular gradient is $-\\frac{1}{5}$. Horizontal and vertical lines are perpendicular too, even though a vertical line has no gradient.'
      },
      {
        title: 'Perpendicular lines and bisectors',
        body: [
          'To find the equation of a line you need its gradient and one point on it. Put them into $y - y_1 = m(x - x_1)$ and rearrange to $y = mx + c$, or substitute the point into $y = mx + c$ to find $c$.',
          'The **perpendicular bisector** of $AB$ cuts it in half at right angles, so it passes through the midpoint of $AB$ with the perpendicular gradient. Every point on it is the same distance from $A$ as from $B$.',
          'For $A(1, 2)$ and $B(7, 10)$: the midpoint is $(4, 6)$ and $AB$ has gradient $\\frac{4}{3}$, so $y - 6 = -\\frac{3}{4}(x - 4)$, which gives $y = -\\frac{3}{4}x + 9$.'
        ],
        formula: 'y - y_1 = m(x - x_1)',
        tip: 'Check an equation with the point it must pass through. For $y = -\\frac{3}{4}x + 9$ at $x = 4$: $-3 + 9 = 6$ $\\checkmark$'
      }
    ],
    keyFacts: [
      {label: 'Length of the line from $(x_1, y_1)$ to $(x_2, y_2)$', tex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'},
      {label: 'Midpoint of the line from $(x_1, y_1)$ to $(x_2, y_2)$', tex: 'M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)'},
      {label: 'Gradient of the line through two points', tex: 'm = \\dfrac{y_2 - y_1}{x_2 - x_1}'},
      {label: 'Perpendicular lines: the gradients multiply to $-1$', tex: 'm_1 \\times m_2 = -1 \\quad\\Leftrightarrow\\quad m_2 = -\\dfrac{1}{m_1}'},
      {label: 'Line with gradient $m$ through $(x_1, y_1)$', tex: 'y - y_1 = m(x - x_1)'},
      {label: 'Perpendicular bisector of $AB$', tex: '\\text{through the midpoint of } AB, \\text{ gradient } -\\dfrac{1}{m_{AB}}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Length and midpoint',
      level: 1,
      question: '$A$ is the point $(-2, 1)$ and $B$ is the point $(4, 9)$. Find the length of $AB$ and the coordinates of its midpoint.',
      steps: [
        {text: 'Work out how far across and how far up it is from $A$ to $B$. Subtract in the same order ($B$ minus $A$) and bracket the negative.', tex: '\\text{across} = 4 - (-2) = 6, \\quad \\text{up} = 9 - 1 = 8'},
        {text: '$AB$ is the hypotenuse of a right-angled triangle with these two shorter sides, so use Pythagoras.', tex: 'AB^2 = 6^2 + 8^2 = 36 + 64 = 100'},
        {text: 'Square-root to get the length.', tex: 'AB = \\sqrt{100} = 10'},
        {text: 'The midpoint is halfway across and halfway up, so take the mean of each pair of coordinates: add and halve.', tex: 'M = \\left(\\dfrac{-2 + 4}{2}, \\dfrac{1 + 9}{2}\\right) = (1, 5)'},
        {text: 'Sense check: $10$ is longer than both $6$ and $8$, but shorter than $6 + 8 = 14$, as a straight shortcut should be.'}
      ],
      answer: '$AB = 10$ units, and the midpoint is $(1, 5)$.'
    },
    {
      title: 'A line perpendicular to a given line',
      level: 2,
      question: 'Find the equation of the line that is perpendicular to $2y = 3x + 1$ and passes through $(6, 1)$. Give your answer in the form $y = mx + c$.',
      steps: [
        {text: 'The gradient is the number in front of $x$ only when $y$ is the subject, so divide every term by $2$ first. The gradient is not $3$.', tex: 'y = \\tfrac{3}{2}x + \\tfrac{1}{2} \\quad\\Rightarrow\\quad m = \\tfrac{3}{2}'},
        {text: 'Perpendicular gradients multiply to $-1$, so flip the fraction and change its sign.', tex: 'm_\\perp = -\\tfrac{2}{3} \\qquad \\tfrac{3}{2} \\times \\left(-\\tfrac{2}{3}\\right) = -1'},
        {text: 'Now you have a gradient and a point, $(6, 1)$, on the line. Put them into $y - y_1 = m(x - x_1)$.', tex: 'y - 1 = -\\tfrac{2}{3}(x - 6)'},
        {text: 'Expand the bracket: $-\\tfrac{2}{3} \\times (-6) = +4$. Then add $1$ to both sides to get $y$ on its own.', tex: 'y = -\\tfrac{2}{3}x + 4 + 1 = -\\tfrac{2}{3}x + 5'},
        {text: 'Check that the line really passes through $(6, 1)$.', tex: '-\\tfrac{2}{3}(6) + 5 = -4 + 5 = 1 \\quad\\checkmark'}
      ],
      answer: '$y = -\\tfrac{2}{3}x + 5$'
    },
    {
      title: 'Exam-style: a perpendicular bisector',
      level: 3,
      question: 'Find the equation of the perpendicular bisector of the line joining the points $A(-3, 8)$ and $B(9, -2)$.',
      steps: [
        {text: 'The perpendicular bisector cuts $AB$ in half, so it passes through the midpoint of $AB$.', tex: 'M = \\left(\\dfrac{-3 + 9}{2}, \\dfrac{8 + (-2)}{2}\\right) = (3, 3)'},
        {text: 'Find the gradient of $AB$: the change in $y$ over the change in $x$, both subtracted in the same order.', tex: 'm_{AB} = \\dfrac{-2 - 8}{9 - (-3)} = \\dfrac{-10}{12} = -\\dfrac{5}{6}'},
        {text: 'The bisector is at right angles to $AB$, so its gradient is the negative reciprocal.', tex: 'm = \\dfrac{6}{5} \\qquad -\\dfrac{5}{6} \\times \\dfrac{6}{5} = -1'},
        {text: 'Use the midpoint and the new gradient.', tex: 'y - 3 = \\dfrac{6}{5}(x - 3)'},
        {text: 'Multiply both sides by $5$ to clear the fraction, then tidy up.', tex: '5y - 15 = 6x - 18 \\quad\\Rightarrow\\quad 5y = 6x - 3'},
        {text: 'Sense check: $(8, 9)$ is on this line, since $5 \\times 9 = 45 = 6 \\times 8 - 3$. It is $\\sqrt{11^2 + 1^2} = \\sqrt{122}$ from $A$ and $\\sqrt{1^2 + 11^2} = \\sqrt{122}$ from $B$: equally far, as every point on a perpendicular bisector should be.'}
      ],
      answer: '$y = \\dfrac{6}{5}x - \\dfrac{3}{5}$, or $5y = 6x - 3$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'For $A(-2, 1)$ and $B(4, 9)$: across $= 4 - 2 = 2$, so $AB = \\sqrt{2^2 + 8^2} = \\sqrt{68}$.',
      right: 'Across $= 4 - (-2) = 6$, so $AB = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$.',
      why: 'Subtracting a negative adds: from $-2$ to $4$ is $6$ steps along the $x$-axis, not $2$. Count the squares on a grid to check.'
    },
    {
      wrong: 'A line perpendicular to gradient $\\frac{2}{3}$ has gradient $\\frac{3}{2}$ (flipped only) or $-\\frac{2}{3}$ (sign changed only).',
      right: 'Flip **and** change the sign: $-\\frac{3}{2}$.',
      why: 'Test the product. $\\frac{2}{3} \\times \\frac{3}{2} = 1$ and $\\frac{2}{3} \\times \\left(-\\frac{2}{3}\\right) = -\\frac{4}{9}$, but perpendicular gradients must multiply to $-1$: $\\frac{2}{3} \\times \\left(-\\frac{3}{2}\\right) = -1$.'
    },
    {
      wrong: 'The midpoint of $(2, 3)$ and $(8, 11)$ is $\\left(\\frac{8 - 2}{2}, \\frac{11 - 3}{2}\\right) = (3, 4)$.',
      right: 'Add and halve: $\\left(\\frac{2 + 8}{2}, \\frac{3 + 11}{2}\\right) = (5, 7)$.',
      why: 'Half the difference, $(3, 4)$, is the step from one end to the middle, not where the middle is. Adding that step to the first point gives the midpoint: $(2 + 3, 3 + 4) = (5, 7)$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the coordinates of the midpoint of the line segment joining $A(2, 3)$ and $B(8, 11)$.',
      answer: {type: 'point', value: [5, 7]},
      hint: 'Halfway between two numbers is their mean: add them and halve. Do the $x$-coordinates, then the $y$-coordinates.',
      solution: ['$x$: $\\dfrac{2 + 8}{2} = 5$', '$y$: $\\dfrac{3 + 11}{2} = 7$', 'The midpoint is $(5, 7)$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'What is the midpoint of $(-3, 1)$ and $(5, 7)$?',
      answer: {type: 'mcq', choices: ['$(1, 4)$', '$(4, 3)$', '$(2, 8)$', '$(4, 4)$'], correct: 0,
        why: {1: 'That is half the **difference**: $\\frac{5 - (-3)}{2} = 4$ and $\\frac{7 - 1}{2} = 3$. It is the step from one end to the middle, not the middle itself.',
          2: 'You added the coordinates but forgot to halve: $-3 + 5 = 2$ and $1 + 7 = 8$.',
          3: 'The minus sign on $-3$ was lost: $\\frac{-3 + 5}{2} = 1$, not $\\frac{3 + 5}{2} = 4$.'}},
      hint: 'Add the two $x$-coordinates and halve, then do the same with the $y$-coordinates. Watch the negative.',
      solution: ['$x$: $\\dfrac{-3 + 5}{2} = \\dfrac{2}{2} = 1$', '$y$: $\\dfrac{1 + 7}{2} = \\dfrac{8}{2} = 4$', 'The midpoint is $(1, 4)$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The diagram shows the points $A(2, 1)$ and $B(5, 5)$. Calculate the length of $AB$.',
      figure: twoPoints([['$A(2, 1)$', 2, 1], ['$B(5, 5)$', 5, 5]]),
      answer: {type: 'number', value: 5},
      hint: 'Make a right-angled triangle: how far across is it from $A$ to $B$, and how far up? Then use Pythagoras.',
      solution: ['Across: $5 - 2 = 3$. Up: $5 - 1 = 4$.', '$AB^2 = 3^2 + 4^2 = 9 + 16 = 25$', '$AB = \\sqrt{25} = 5$ units']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A line has gradient $-\\frac{2}{3}$. What is the gradient of a line perpendicular to it?',
      answer: {type: 'mcq', choices: ['$\\frac{3}{2}$', '$-\\frac{3}{2}$', '$\\frac{2}{3}$', '$-\\frac{2}{3}$'], correct: 0,
        why: {1: 'You flipped the fraction but kept the sign. Check: $-\\frac{2}{3} \\times \\left(-\\frac{3}{2}\\right) = +1$, not $-1$.',
          2: 'You changed the sign but did not flip the fraction. Check: $-\\frac{2}{3} \\times \\frac{2}{3} = -\\frac{4}{9}$, not $-1$.',
          3: 'That is the same gradient, so the lines would be **parallel**, not perpendicular.'}},
      hint: 'Perpendicular gradients multiply to $-1$.',
      solution: ['Flip $-\\frac{2}{3}$ to get $-\\frac{3}{2}$, then change the sign: $\\frac{3}{2}$.', 'Check: $-\\frac{2}{3} \\times \\frac{3}{2} = -1$ $\\checkmark$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Write down the gradient of a line perpendicular to $y = 4x - 1$.',
      answer: {type: 'number', value: -0.25, exact: '-1/4'},
      hint: 'The gradient of $y = 4x - 1$ is the number in front of $x$. Write it as a fraction, flip it, and change its sign.',
      solution: ['The gradient of $y = 4x - 1$ is $4 = \\frac{4}{1}$.', 'Flip and change the sign: $-\\frac{1}{4}$.', 'Check: $4 \\times \\left(-\\frac{1}{4}\\right) = -1$ $\\checkmark$']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'The diagram shows the points $P(-2, -1)$ and $Q(4, 3)$. Find the coordinates of the midpoint of $PQ$.',
      figure: twoPoints([['$P(-2, -1)$', -2, -1], ['$Q(4, 3)$', 4, 3]]),
      answer: {type: 'point', value: [1, 1]},
      hint: 'Take the mean of the $x$-coordinates, then the mean of the $y$-coordinates. You can check your answer on the grid.',
      solution: ['$x$: $\\dfrac{-2 + 4}{2} = 1$', '$y$: $\\dfrac{-1 + 3}{2} = 1$', 'The midpoint is $(1, 1)$: on the grid it is exactly halfway along $PQ$.']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'Calculate the length of the line segment joining $A(-3, 2)$ and $B(4, -1)$. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.sqrt(58), sf: 3},
      hint: 'Find the change in $x$ and the change in $y$, bracketing the negatives, then use Pythagoras.',
      solution: ['Change in $x$: $4 - (-3) = 7$. Change in $y$: $-1 - 2 = -3$.', '$AB^2 = 7^2 + (-3)^2 = 49 + 9 = 58$', '$AB = \\sqrt{58} = 7.615\\ldots = 7.62$ (3 s.f.)']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: '$M(3, -1)$ is the midpoint of the line segment $AB$, and $A$ is the point $(-1, 4)$. Find the coordinates of $B$.',
      answer: {type: 'point', value: [7, -6]},
      hint: 'Going from $A$ to $M$ is half the journey. Take the same step again from $M$.',
      solution: ['$x$: from $-1$ to $3$ is a step of $+4$, and $3 + 4 = 7$.', '$y$: from $4$ to $-1$ is a step of $-5$, and $-1 - 5 = -6$.', '$B = (7, -6)$. Check: $\\dfrac{-1 + 7}{2} = 3$ and $\\dfrac{4 + (-6)}{2} = -1$ $\\checkmark$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the gradient of a line perpendicular to $2y = 3x + 1$.',
      answer: {type: 'number', value: -2 / 3, exact: '-2/3'},
      hint: 'Make $y$ the subject first: the gradient of this line is not $3$.',
      solution: ['Divide by $2$: $y = \\frac{3}{2}x + \\frac{1}{2}$, so the gradient is $\\frac{3}{2}$.', 'Flip and change the sign: $-\\frac{2}{3}$.', 'Check: $\\frac{3}{2} \\times \\left(-\\frac{2}{3}\\right) = -1$ $\\checkmark$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Find the equation of the line that passes through $(2, 5)$ and is perpendicular to $y = 2x + 3$. Give your answer in the form $y = mx + c$.',
      answer: {type: 'expr', value: '-(1/2)*x+6', vars: ['x']},
      hint: 'Find the perpendicular gradient first. Then use the point $(2, 5)$ to find $c$.',
      solution: ['The gradient of $y = 2x + 3$ is $2$, so the perpendicular gradient is $-\\frac{1}{2}$.', '$y - 5 = -\\frac{1}{2}(x - 2)$', '$y = -\\frac{1}{2}x + 1 + 5$', '$y = -\\frac{1}{2}x + 6$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the length of $PQ$, where $P$ is the point $(-4, 3)$ and $Q$ is the point $(1, -9)$.',
      answer: {type: 'number', value: 13},
      hint: 'Subtract the $x$-coordinates and the $y$-coordinates, bracketing the negatives. Then use Pythagoras.',
      solution: ['Change in $x$: $1 - (-4) = 5$. Change in $y$: $-9 - 3 = -12$.', '$PQ^2 = 5^2 + (-12)^2 = 25 + 144 = 169$', '$PQ = \\sqrt{169} = 13$ units']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The line $L$ is perpendicular to the line $3x + 4y = 12$. Find the gradient of $L$.',
      answer: {type: 'number', value: 4 / 3, exact: '4/3'},
      hint: 'Rearrange $3x + 4y = 12$ into the form $y = mx + c$ to find its gradient first.',
      solution: ['$4y = -3x + 12$, so $y = -\\frac{3}{4}x + 3$.', 'The gradient is $-\\frac{3}{4}$. Flip and change the sign: $\\frac{4}{3}$.', 'Check: $-\\frac{3}{4} \\times \\frac{4}{3} = -1$ $\\checkmark$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: '$A$ is the point $(1, 2)$ and $B$ is the point $(7, 6)$. Find the equation of the perpendicular bisector of $AB$. Give your answer in the form $y = mx + c$.',
      answer: {type: 'expr', value: '-(3/2)*x+10', vars: ['x']},
      hint: 'The perpendicular bisector passes through the midpoint of $AB$, at right angles to $AB$.',
      solution: ['Midpoint: $\\left(\\dfrac{1 + 7}{2}, \\dfrac{2 + 6}{2}\\right) = (4, 4)$', 'Gradient of $AB$: $\\dfrac{6 - 2}{7 - 1} = \\dfrac{4}{6} = \\dfrac{2}{3}$, so the perpendicular gradient is $-\\dfrac{3}{2}$.', '$y - 4 = -\\frac{3}{2}(x - 4)$', '$y = -\\frac{3}{2}x + 6 + 4 = -\\frac{3}{2}x + 10$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The point $A$ is $(2, k)$ and the point $B$ is $(8, 9)$. The length of $AB$ is $10$ units. Find the two possible values of $k$.',
      answer: {type: 'set', values: [1, 17], var: 'k'},
      hint: 'Write Pythagoras with $k$ in it: the change in $x$ is $8 - 2$ and the change in $y$ is $9 - k$. A square root can be positive or negative.',
      solution: ['$(8 - 2)^2 + (9 - k)^2 = 10^2$', '$36 + (9 - k)^2 = 100$, so $(9 - k)^2 = 64$.', '$9 - k = 8$ or $9 - k = -8$', '$k = 1$ or $k = 17$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The vertices of triangle $ABC$ are $A(1, 1)$, $B(5, 3)$ and $C(3, 7)$. By finding the gradients of $AB$ and $BC$, show that angle $ABC = 90^\\circ$. Hence find the area of triangle $ABC$.',
      figure: grid([-1, 7, -1, 8], [{poly: [[1, 1], [5, 3], [3, 7]], color: 'blue', fill: true},
        {point: [1, 1], color: 'white', label: '$A$', anchor: 'nw'}, {point: [5, 3], color: 'white', label: '$B$', anchor: 'e'},
        {point: [3, 7], color: 'white', label: '$C$', anchor: 'n'}]),
      answer: {type: 'number', value: 10},
      hint: 'If the gradients multiply to $-1$, then $AB$ and $BC$ are the base and the height of the triangle. Find their lengths.',
      solution: ['$m_{AB} = \\dfrac{3 - 1}{5 - 1} = \\dfrac{1}{2}$ and $m_{BC} = \\dfrac{7 - 3}{3 - 5} = -2$.', '$\\dfrac{1}{2} \\times (-2) = -1$, so $AB$ is perpendicular to $BC$: angle $ABC = 90^\\circ$.',
        '$AB = \\sqrt{4^2 + 2^2} = \\sqrt{20}$ and $BC = \\sqrt{(-2)^2 + 4^2} = \\sqrt{20}$.', 'Area $= \\frac{1}{2} \\times \\sqrt{20} \\times \\sqrt{20} = \\frac{1}{2} \\times 20 = 10$ square units.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'On a map, two towns are at $P(-1, 2)$ and $Q(5, 10)$. A straight road is built so that every point on it is the same distance from $P$ as from $Q$. Find the coordinates of the point where the road crosses the $y$-axis.',
      answer: {type: 'point', value: [0, 7.5]},
      hint: 'Points that are equally far from $P$ and $Q$ lie on the perpendicular bisector of $PQ$. Find its equation, then put $x = 0$.',
      solution: ['Midpoint of $PQ$: $\\left(\\dfrac{-1 + 5}{2}, \\dfrac{2 + 10}{2}\\right) = (2, 6)$.', 'Gradient of $PQ$: $\\dfrac{10 - 2}{5 - (-1)} = \\dfrac{8}{6} = \\dfrac{4}{3}$, so the road has gradient $-\\dfrac{3}{4}$.',
        '$y - 6 = -\\frac{3}{4}(x - 2)$, so $y = -\\frac{3}{4}x + 1.5 + 6 = -\\frac{3}{4}x + 7.5$.', 'At $x = 0$, $y = 7.5$: the road crosses the $y$-axis at $(0, 7.5)$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Midpoint of two points (whole or half-unit answers), in words, on a diagram or in a context
      id: 'g-midpoint', level: 1,
      make(r) {
        const [P, Q] = r.pick(LETTERS);
        let x1, y1, x2, y2;
        for (let i = 0; ; i++) {
          x1 = r.nonzero(-6, 7); y1 = r.nonzero(-6, 7); x2 = r.nonzero(-6, 9); y2 = r.nonzero(-6, 9);
          if ((x1 !== x2 && y1 !== y2 && Math.abs(x2 - x1) + Math.abs(y2 - y1) >= 6) || i > 40) break;
        }
        const mxv = (x1 + x2) / 2, myv = (y1 + y2) / 2;
        const style = r.int(0, 3);
        const prompt = [
          `Find the coordinates of the midpoint of the line segment joining $${P}${pt(x1, y1)}$ and $${Q}${pt(x2, y2)}$.`,
          `$${P}$ is the point $${pt(x1, y1)}$ and $${Q}$ is the point $${pt(x2, y2)}$. Find the coordinates of the midpoint of $${P}${Q}$.`,
          `The diagram shows the points $${P}${pt(x1, y1)}$ and $${Q}${pt(x2, y2)}$. Find the coordinates of the midpoint of $${P}${Q}$.`,
          `On a map grid, a café is at $${pt(x1, y1)}$ and a bus stop is at $${pt(x2, y2)}$. A bench is placed exactly halfway between them. Find the coordinates of the bench.`
        ][style];
        return {
          level: 1, calc: false, prompt,
          ...(style === 2 ? {figure: twoPoints([[`$${P}$`, x1, y1], [`$${Q}$`, x2, y2]])} : {}),
          answer: {type: 'point', value: [mxv, myv]},
          hint: 'Halfway between two numbers is their mean: add the two $x$-coordinates and halve, then do the same with the $y$-coordinates.',
          solution: [`$x$: $\\dfrac{${tex.num(x1)} + ${par(x2)}}{2} = \\dfrac{${tex.num(x1 + x2)}}{2} = ${tex.num(mxv)}$`,
            `$y$: $\\dfrac{${tex.num(y1)} + ${par(y2)}}{2} = \\dfrac{${tex.num(y1 + y2)}}{2} = ${tex.num(myv)}$`,
            `The midpoint is $${pt(mxv, myv)}$.`]
        };
      }
    },
    {
      // Gradient of a perpendicular line, from a gradient or from an equation (including 2y = 3x + 1 forms)
      id: 'g-perp-gradient', level: 1,
      make(r) {
        let p, q;
        if (r.chance(0.5)) { p = r.nonzero(-5, 5); q = 1; } else {
          q = r.int(2, 5);
          p = r.nonzero(-5, 5);
          while (gcd(Math.abs(p), q) !== 1) p = p > 0 ? p - 1 : p + 1;
          if (p === 0) p = 1;
        }
        const c = r.nonzero(-7, 7);
        const style = q > 1 ? r.int(0, 3) : r.int(0, 2);
        const m = frac(p, q), ans = frac(-q, p);
        // the perpendicular gradient −q/p: whole number, or an exact fraction
        const value = -q / p, exact = Number.isInteger(value) ? undefined : `${p < 0 ? q : -q}/${Math.abs(p)}`;
        const eq2 = `${q}y = ${tex.coef(p, 'x', true)}${plusC(c)}`;
        const prompt = [
          `A line has gradient $${m}$. Write down the gradient of a line perpendicular to it.`,
          `Find the gradient of a line that is perpendicular to $${lineTex(p, q, c)}$.`,
          `The line $L_1$ has equation $${lineTex(p, q, c)}$. The line $L_2$ is perpendicular to $L_1$. Find the gradient of $L_2$.`,
          `Find the gradient of a line that is perpendicular to $${eq2}$.`
        ][style];
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value, ...(exact ? {exact} : {})},
          hint: style === 3 ? `Make $y$ the subject first (divide by $${q}$) to find the gradient. Then flip it and change its sign.`
            : 'Perpendicular gradients multiply to $-1$: write the gradient as a fraction, flip it, and change its sign.',
          solution: [
            ...(style === 3 ? [`Divide by $${q}$: $y = ${mx(p, q)}${plusFrac(c, q)}$.`] : []),
            q === 1 ? `The gradient is $${m}$, which is $${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{1}$ as a fraction.` : `The gradient is $${m}$.`,
            `Flip it and change the sign: $${ans}$.`,
            `Check: $${m} \\times ${pfrac(-q, p)} = -1$ $\\checkmark$`]
        };
      }
    },
    {
      // Exact length of a segment (Pythagorean triples), non-negative coordinates
      id: 'g-length-exact', level: 1,
      make(r) {
        const [a, b, c] = r.pick(TRIPLES);
        const [dx, dy] = r.chance(0.5) ? [a, b] : [b, a];
        const x0 = r.int(1, 5), y0 = r.int(1, 5), down = r.chance(0.5);
        let p1 = [x0, down ? y0 + dy : y0], p2 = [x0 + dx, down ? y0 : y0 + dy];
        if (r.chance(0.5)) [p1, p2] = [p2, p1];
        const [P, Q] = r.pick(LETTERS);
        const style = r.int(0, 3), unit = style === 3 ? ' km' : '';
        const prompt = [
          `Find the length of the line segment joining $${pt(...p1)}$ and $${pt(...p2)}$.`,
          `Calculate the distance between the points $${P}${pt(...p1)}$ and $${Q}${pt(...p2)}$.`,
          `The diagram shows the points $${P}${pt(...p1)}$ and $${Q}${pt(...p2)}$. Calculate the length of $${P}${Q}$.`,
          `On a map grid where $1$ unit is $1$ km, a boat sails in a straight line from $${pt(...p1)}$ to $${pt(...p2)}$. How far does it sail?`
        ][style];
        const ddx = p2[0] - p1[0], ddy = p2[1] - p1[1];
        return {
          level: 1, calc: false, prompt,
          ...(style === 2 ? {figure: twoPoints([[`$${P}$`, ...p1], [`$${Q}$`, ...p2]])} : {}),
          answer: {type: 'number', value: c, ...(unit ? {unit: 'km'} : {})},
          hint: 'Make a right-angled triangle: find the change in $x$ and the change in $y$, then use Pythagoras.',
          solution: [`Change in $x$: $${sub(p2[0], p1[0])} = ${tex.num(ddx)}$. Change in $y$: $${sub(p2[1], p1[1])} = ${tex.num(ddy)}$.`,
            `$d^2 = ${par(ddx)}^2 + ${par(ddy)}^2 = ${ddx * ddx} + ${ddy * ddy} = ${c * c}$`,
            `$d = \\sqrt{${c * c}} = ${c}$${unit || ' units'}`]
        };
      }
    },
    {
      // Length with negative coordinates, rounded (calculator)
      id: 'g-length-round', level: 2,
      make(r) {
        const spec = r.pick([{sf: 3}, {sf: 3}, {dp: 1}, {dp: 2}]);
        let x1, y1, dx, dy, len;
        for (let i = 0; ; i++) {
          x1 = r.int(-6, 6); y1 = r.int(-6, 6); dx = r.nonzero(-9, 9); dy = r.nonzero(-9, 9);
          len = Math.sqrt(dx * dx + dy * dy);
          const s = shown(len, spec);
          const ok = !isSquare(dx * dx + dy * dy) && Math.min(x1, y1, x1 + dx, y1 + dy) < 0 && !/\.\d*0$/.test(s) && noZero(x1, y1, x1 + dx, y1 + dy);
          if (ok || i > 40) break;
        }
        const x2 = x1 + dx, y2 = y1 + dy, s2 = dx * dx + dy * dy;
        const [P, Q] = r.pick(LETTERS);
        const style = r.int(0, 2), unit = style === 2 ? ' m' : '';
        const prompt = [
          `Calculate the length of the line segment $${P}${Q}$, where $${P}$ is $${pt(x1, y1)}$ and $${Q}$ is $${pt(x2, y2)}$. Give your answer correct to ${howRound(spec)}.`,
          `Find the distance between the points $${pt(x1, y1)}$ and $${pt(x2, y2)}$. Give your answer correct to ${howRound(spec)}.`,
          `On a grid measured in metres, a drone flies in a straight line from $${pt(x1, y1)}$ to $${pt(x2, y2)}$. Find the distance it flies, correct to ${howRound(spec)}.`
        ][style];
        return {
          level: 2, calc: true, prompt,
          answer: {type: 'number', value: len, ...spec, ...(unit ? {unit: 'm'} : {})},
          hint: 'Find the change in $x$ and the change in $y$ (bracket the negatives), then use Pythagoras.',
          solution: [`Change in $x$: $${sub(x2, x1)} = ${tex.num(dx)}$. Change in $y$: $${sub(y2, y1)} = ${tex.num(dy)}$.`,
            `$d^2 = ${par(dx)}^2 + ${par(dy)}^2 = ${dx * dx} + ${dy * dy} = ${s2}$`,
            `$d = \\sqrt{${s2}} = ${calc(len)}$`,
            `$d = ${shown(len, spec)}$${unit} (${shortRound(spec)})`]
        };
      }
    },
    {
      // The other end of a segment, given one end and the midpoint
      id: 'g-other-end', level: 2,
      make(r) {
        const [P, Q] = r.pick(LETTERS);
        let x1, y1, hx, hy;
        for (let i = 0; ; i++) {
          x1 = r.nonzero(-6, 6); y1 = r.nonzero(-6, 6); hx = r.nonzero(-5, 5); hy = r.nonzero(-5, 5);
          if ((noZero(x1 + hx, y1 + hy, x1 + 2 * hx, y1 + 2 * hy) && Math.max(Math.abs(x1 + 2 * hx), Math.abs(y1 + 2 * hy)) <= 11) || i > 40) break;
        }
        const mxv = x1 + hx, myv = y1 + hy, x2 = mxv + hx, y2 = myv + hy;
        const style = r.int(0, 2);
        const prompt = [
          `The midpoint of $${P}${Q}$ is $M${pt(mxv, myv)}$, and $${P}$ is the point $${pt(x1, y1)}$. Find the coordinates of $${Q}$.`,
          `$M${pt(mxv, myv)}$ is the midpoint of the line segment $${P}${Q}$. $${P}$ has coordinates $${pt(x1, y1)}$. Find the coordinates of $${Q}$.`,
          `The centre of a straight footbridge is at $${pt(mxv, myv)}$ on a map grid. One end of the bridge is at $${pt(x1, y1)}$. Find the coordinates of the other end.`
        ][style];
        const step = (a, m, h, b) => `from $${tex.num(a)}$ to $${tex.num(m)}$ is a step of $${tex.num(h)}$, and $${tex.num(m)}${plusC(h)} = ${tex.num(b)}$.`;
        return {
          level: 2, calc: false, prompt,
          answer: {type: 'point', value: [x2, y2]},
          hint: 'The midpoint is halfway. Work out the step from the known end to the midpoint, then take the same step again.',
          solution: [`$x$: ${step(x1, mxv, hx, x2)}`, `$y$: ${step(y1, myv, hy, y2)}`,
            `The other end is $${pt(x2, y2)}$. Check: $\\dfrac{${tex.num(x1)} + ${par(x2)}}{2} = ${tex.num(mxv)}$ and $\\dfrac{${tex.num(y1)} + ${par(y2)}}{2} = ${tex.num(myv)}$ $\\checkmark$`]
        };
      }
    },
    {
      // Equation of the line through a point, perpendicular to a given line (y = mx + c, qy = px + c or ax + by = c)
      id: 'g-perp-line', level: 2,
      make(r) {
        let p, q;
        if (r.chance(0.5)) { p = r.nonzero(-4, 4); q = 1; } else { q = r.pick([2, 3]); p = r.pick([-5, -4, -2, -1, 1, 2, 4, 5].filter(v => gcd(Math.abs(v), q) === 1)); }
        const k = r.nonzero(-2, 2), x0 = p * k, y0 = r.int(-5, 6);
        const cNew = q * k + y0;                          // y = (−q/p)x + qk + y0
        const style = q === 1 ? r.pick([0, 2]) : r.int(0, 2);
        const c0 = r.nonzero(-6, 6), c1 = r.nonzero(-9, 9);
        let orig;
        if (style === 0) orig = lineTex(p, q, c0);
        else if (style === 1) orig = `${q}y = ${tex.coef(p, 'x', true)}${plusC(c1)}`;
        else {                                            // −px + qy = c1, tidied so x has a positive coefficient
          let a = -p, b = q, d = c1;
          if (a < 0) { a = -a; b = -b; d = -d; }
          orig = `${a === 1 ? '' : a}x ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${tex.num(d)}`;
        }
        const prompt = r.chance(0.5)
          ? `Find the equation of the line that is perpendicular to $${orig}$ and passes through the point $${pt(x0, y0)}$. Give your answer in the form $y = mx + c$.`
          : `The line $L$ passes through $${pt(x0, y0)}$ and is perpendicular to the line $${orig}$. Find the equation of $L$ in the form $y = mx + c$.`;
        const rearr = style === 0 ? `The gradient of $${orig}$ is $${frac(p, q)}$.`
          : `Make $y$ the subject: $y = ${mx(p, q)}${plusFrac(c1, q)}$, so the gradient is $${frac(p, q)}$.`;
        return {
          level: 2, calc: false, prompt,
          answer: {type: 'expr', value: linePlain(-q, p, cNew), vars: ['x']},
          hint: style === 0 ? 'Find the perpendicular gradient first (flip and change the sign), then use the point to find $c$.'
            : 'Rearrange the equation to $y = \\ldots$ to read off its gradient. Flip it, change its sign, then use the point.',
          solution: [rearr, `The perpendicular gradient is $${frac(-q, p)}$.`,
            `$${pointSlope(-q, p, x0, y0)}$`,
            ...(y0 === 0 ? [] : [`$y = ${mx(-q, p)}${plusC(q * k)}${plusC(y0)}$`]),
            `$y = ${mx(-q, p)}${plusC(cNew)}$`]
        };
      }
    },
    {
      // Perpendicular bisector of two points (whole-number midpoint and intercept), plain or in a context
      id: 'g-perp-bisector', level: 3,
      make(r) {
        let h = r.int(1, 4), k = r.nonzero(-4, 4);
        while (gcd(h, Math.abs(k)) !== 1) h = h === 1 ? 2 : h - 1;
        const s = Math.max(h, Math.abs(k)) <= 2 && r.chance(0.5) ? 2 : 1;
        const H = s * h, K = s * k;
        let mxv, myv;
        for (let i = 0; ; i++) {
          mxv = Math.abs(k) === 1 ? r.int(-4, 5) : Math.abs(k) * r.nonzero(-2, 2); myv = r.int(-3, 6);
          if (noZero(mxv - H, mxv + H, myv - K, myv + K) || i > 40) break;
        }
        const cNew = myv + (h * mxv) / k;                 // y = (−h/k)x + c through the midpoint
        const L = [mxv - H, myv - K], R = [mxv + H, myv + K];
        const [A, B] = r.chance(0.5) ? [L, R] : [R, L];
        const [P, Q] = r.pick(LETTERS);
        const style = r.int(0, 2);
        const prompt = [
          `$${P}$ is the point $${pt(...A)}$ and $${Q}$ is the point $${pt(...B)}$. Find the equation of the perpendicular bisector of $${P}${Q}$. Give your answer in the form $y = mx + c$.`,
          `Find the equation of the perpendicular bisector of the line segment joining $${P}${pt(...A)}$ and $${Q}${pt(...B)}$, in the form $y = mx + c$.`,
          `Two phone masts stand at $${P}${pt(...A)}$ and $${Q}${pt(...B)}$ on a map grid. A straight cable trench is dug so that every point on it is the same distance from both masts. Find the equation of the line of the trench, in the form $y = mx + c$.`
        ][style];
        const mid = (h * mxv) / k;
        return {
          level: 3, calc: false, prompt,
          answer: {type: 'expr', value: linePlain(-h, k, cNew), vars: ['x']},
          hint: style === 2 ? 'Every point the same distance from two points lies on their perpendicular bisector: through the midpoint, at right angles to the line joining them.'
            : 'The perpendicular bisector goes through the midpoint, with a gradient perpendicular to the gradient of the segment.',
          solution: [`Midpoint: $\\left(\\dfrac{${tex.num(A[0])} + ${par(B[0])}}{2}, \\dfrac{${tex.num(A[1])} + ${par(B[1])}}{2}\\right) = ${pt(mxv, myv)}$`,
            `Gradient of $${P}${Q}$: $\\dfrac{${sub(R[1], L[1])}}{${sub(R[0], L[0])}} = \\dfrac{${tex.num(2 * K)}}{${tex.num(2 * H)}} = ${frac(k, h).replace('\\frac', '\\dfrac')}$`,
            `Perpendicular gradient: $${frac(-h, k)}$, through $${pt(mxv, myv)}$.`,
            `$${pointSlope(-h, k, mxv, myv)}$`,
            ...(mid === 0 || myv === 0 ? [] : [`$y = ${mx(-h, k)}${plusC(mid)}${plusC(myv)}$`]),
            `$y = ${mx(-h, k)}${plusC(cNew)}$`]
        };
      }
    },
    {
      // A missing coordinate from a given length: two answers (±)
      id: 'g-find-k', level: 3,
      make(r) {
        const [t1, t2, d] = r.pick(TRIPLES.slice(0, 3));
        const [a, b] = r.chance(0.5) ? [t1, t2] : [t2, t1];   // a: known change, b: unknown change
        let x1, y1, sA;
        for (let i = 0; ; i++) {
          x1 = r.nonzero(-4, 6); y1 = r.nonzero(-4, 6); sA = r.sign();
          if (noZero(x1 + sA * a, y1 + sA * a) || i > 40) break;
        }
        const unknownY = r.chance(0.6);
        const [P, Q] = r.pick(LETTERS);
        const v = r.pick(['k', 'a', 'p']);
        const known = unknownY ? x1 + sA * a : y1 + sA * a, base = unknownY ? y1 : x1;
        const qTex = unknownY ? `(${tex.num(known)}, ${v})` : `(${v}, ${tex.num(known)})`;
        const kTerm = minus(v, base), sqK = base === 0 ? `${v}^2` : `(${kTerm})^2`;
        const kn = unknownY ? sub(known, x1) : sub(known, y1);
        const prompt = r.chance(0.5)
          ? `The distance between $${P}${pt(x1, y1)}$ and $${Q}${qTex}$ is $${d}$ units. Find the two possible values of $${v}$.`
          : `$${P}$ is the point $${pt(x1, y1)}$ and $${Q}$ is the point $${qTex}$. The length of $${P}${Q}$ is $${d}$ units. Find the two possible values of $${v}$.`;
        return {
          level: 3, calc: false, prompt,
          answer: {type: 'set', values: [base - b, base + b], var: v},
          hint: `Write Pythagoras with $${v}$ in it, using the length $${d}$. A square root can be positive or negative, so expect two answers.`,
          solution: [`$(${kn})^2 + ${sqK} = ${d}^2$`, `$${a * a} + ${sqK} = ${d * d}$, so $${sqK} = ${b * b}$.`,
            `$${kTerm} = ${b}$ or $${kTerm} = -${b}$`, `$${v} = ${tex.num(base + b)}$ or $${v} = ${tex.num(base - b)}$`]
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
        figure: {...VIEW},
        beats: [
          {say: 'Here are two points on a grid: A is one, two, and B is seven, ten. From these coordinates alone, we can find out a lot.',
            do: [{title: 'Two points, three questions'}, {draw: [vA(), vB()]}]},
          {say: 'How long is the line A B? Where is its midpoint? And which line crosses it at right angles, through that midpoint?',
            do: [{draw: vAB()}, {list: ['How long is $AB$?', 'Where is its midpoint?', 'Which line crosses it at right angles?']}]},
          {say: 'You already know the tools: Pythagoras for the length, averages for the midpoint, and gradients for the right angle.',
            do: [{text: 'Tools: Pythagoras, averages and gradients', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Length',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'To find the length, make a right-angled triangle. Go straight across from A, then straight up to B.',
            do: [{title: 'The length of a line segment'}, {draw: [vA(), vB(), vAB()]}, {draw: vLegs()}]},
          {say: 'Across: seven minus one is six. Up: ten minus two is eight. Subtracting coordinates gives the shorter sides.',
            do: [{draw: [{label: [4.8, 1.6], text: '$6$', anchor: 's', color: 'green'}, {label: [7, 6], text: '$8$', anchor: 'e', color: 'pink'}]},
              {math: '\\text{across} = 7 - 1 = 6', id: 'acr'}, {math: '\\text{up} = 10 - 2 = 8', id: 'upw'}]},
          {say: 'A B is the hypotenuse, so use Pythagoras. A B squared is six squared plus eight squared, which is one hundred.',
            do: [{math: 'AB^2 = 6^2 + 8^2 = 100', id: 'py'}, {highlight: 'AB'}]},
          {say: 'So A B is ten units. Sense check: longer than eight, but shorter than six plus eight.',
            do: [{math: 'AB = \\sqrt{100} = 10', id: 'ans'}, {box: 'ans'}, {draw: {label: [4, 6], text: '$10$', anchor: 'nw', color: 'blue'}}]},
          {say: 'In general: subtract the x coordinates, subtract the y coordinates, square both, add, and take the square root.',
            do: [{math: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}', id: 'f'}, {box: 'f'}]}
        ]
      },
      {
        chapter: 'Midpoint',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'The midpoint is halfway across and halfway up. Halfway from one to seven is four: add them and halve.',
            do: [{title: 'The midpoint'}, {draw: [vA(), vB(), vAB(), ...vLegs()]},
              {draw: [{point: [4, 2], color: 'green'}, {seg: [[4, 2], [4, 6]], color: 'green', dashed: true}]},
              {math: 'x: \\ \\dfrac{1 + 7}{2} = 4', id: 'mx'}]},
          {say: 'Halfway from two to ten is six. So the midpoint, M, is the point four, six.',
            do: [{draw: [{point: [7, 6], color: 'pink'}, {seg: [[7, 6], [4, 6]], color: 'pink', dashed: true}]},
              {math: 'y: \\ \\dfrac{2 + 10}{2} = 6', id: 'my'}, {draw: vM('$M(4, 6)$', 'nw')}]},
          {say: 'So the midpoint is the average of the two points: add the coordinates, and halve.',
            do: [{math: 'M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)', id: 'f'}, {box: 'f'}]},
          {say: 'A common slip is halving the difference instead. That gives three, four: not even on the line. It is only the step from A to M.',
            do: [{math: '\\left(\\tfrac{7 - 1}{2}, \\tfrac{10 - 2}{2}\\right) = (3, 4)', id: 'w', note: 'wrong'}, {strike: 'w'},
              {draw: {point: [3, 4], id: 'bad', color: 'orange', label: '$(3, 4)$', anchor: 'w'}}]}
        ]
      },
      {
        chapter: 'Perpendicular gradients',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'Now the right angle. From M to B, the line goes three across and four up. So its gradient is four thirds.',
            do: [{title: 'Perpendicular gradients'}, {draw: [vA(), vB(), vAB(), vM()]},
              {draw: [{poly: [[4, 6], [7, 6], [7, 10]], id: 'tri', color: 'green', fill: true},
                {label: [5.5, 6], text: '$3$', id: 'l3', anchor: 's', color: 'green'}, {label: [7, 8], text: '$4$', id: 'l4', anchor: 'e', color: 'green'}]},
              {math: 'm_{AB} = \\dfrac{4}{3}', id: 'm1'}]},
          {say: 'Turn this triangle through a right angle, about the point M.',
            do: [{fade: 'l3'}, {fade: 'l4'},
              {animate: {id: 'tri', to: {poly: [[4, 6], [6.121, 3.879], [8.95, 6.707]]}, dur: 0.9}, at: 0.7},
              {animate: {id: 'tri', to: {poly: [[4, 6], [4, 3], [8, 3]]}, dur: 0.9}, at: 1.6}]},
          {say: 'Now it goes four across and three down. The new gradient is minus three quarters: the fraction flipped, with its sign changed.',
            do: [{draw: [{label: [6, 3], text: '$4$', anchor: 's', color: 'green'}, {label: [4, 4.5], text: '$3$', anchor: 'w', color: 'green'}]},
              {math: 'm_\\perp = -\\dfrac{3}{4}', id: 'm2'}, {draw: vPerp()}]},
          {say: 'Multiply the two gradients: four thirds times minus three quarters is minus one. That is true for every pair of perpendicular lines.',
            do: [{math: '\\dfrac{4}{3} \\times \\left(-\\dfrac{3}{4}\\right) = -1', id: 'prod'}, {box: 'prod'}, {draw: vRight()}]},
          {say: 'So flip and change the sign. Flipping alone gives three quarters; changing the sign alone gives minus four thirds. Neither works.',
            do: [{math: 'm_1 \\times m_2 = -1', id: 'rule', note: 'flip **and** change the sign'},
              {text: '$\\tfrac{3}{4}$ or $-\\tfrac{4}{3}$? Products $1$ and $-\\tfrac{16}{9}$: not $-1$.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Perpendicular bisector',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'This orange line goes through the midpoint, at right angles to A B. It is the perpendicular bisector: it cuts A B in half, at ninety degrees.',
            do: [{title: 'The perpendicular bisector'}, {draw: [vA(), vB(), vAB(), vM()]}, {draw: [vPerp(), vRight()]},
              {text: 'Through the midpoint $M$, at $90^\\circ$ to $AB$', tone: 'accent'}]},
          {say: 'For its equation, use the gradient, minus three quarters, and the point M, four, six. y minus six equals minus three quarters, times x minus four.',
            do: [{math: 'y - y_1 = m(x - x_1)', id: 'gen'}, {math: 'y - 6 = -\\tfrac{3}{4}(x - 4)', id: 's1'}]},
          {say: 'Expand: minus three quarters times minus four is plus three. Add six to both sides. So y equals minus three quarters x, plus nine.',
            do: [{math: 'y = -\\tfrac{3}{4}x + 3 + 6', id: 's2'}, {math: 'y = -\\tfrac{3}{4}x + 9', id: 'ans'}, {box: 'ans'}]},
          {say: 'Check with M: minus three quarters of four is minus three, and minus three plus nine is six. It works.',
            do: [{math: '-\\tfrac{3}{4}(4) + 9 = 6 \\ \\checkmark', id: 'chk'}]},
          {say: 'Every point on this line is the same distance from A and from B. From P, at eight, three, both distances are the square root of fifty.',
            do: [{draw: [{seg: [[8, 3], [1, 2]], color: 'yellow', dashed: true}, {seg: [[8, 3], [7, 10]], color: 'yellow', dashed: true},
              {point: [8, 3], id: 'P', color: 'white', label: '$P$', anchor: 'ne'}]}, {math: 'P(8, 3): \\ PA = PB = \\sqrt{50}', id: 'eq'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-2, 5, -5, 10], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Your turn. P is the point minus one, minus three, and Q is the point four, nine.',
            do: [{title: 'Your turn'}, {text: '$P(-1, -3)$ and $Q(4, 9)$'},
              {draw: [{seg: [[-1, -3], [4, 9]], color: 'blue'}, {point: [-1, -3], color: 'white', label: '$P$', anchor: 'w'}, {point: [4, 9], color: 'white', label: '$Q$', anchor: 'e'}]}]},
          {say: 'Find the length of P Q, and the coordinates of its midpoint.',
            do: [{try: 'Find the length of $PQ$ and the midpoint of $PQ$.', seconds: 9}]},
          {say: 'Across is five, and up is twelve. Five squared plus twelve squared is one hundred and sixty nine, so P Q is thirteen.',
            do: [{answer: '$PQ = 13$, midpoint $(1.5, 3)$'},
              {draw: [{seg: [[-1, -3], [4, -3]], color: 'green', dashed: true, label: '$5$', anchor: 's'}, {seg: [[4, -3], [4, 9]], color: 'pink', dashed: true, label: '$12$', labelAt: 0.75, anchor: 'e'}]}]},
          {say: 'Midpoint: minus one plus four, halved, is one and a half. Minus three plus nine, halved, is three. So it is one and a half, three.',
            do: [{math: 'M = \\left(\\tfrac{-1 + 4}{2}, \\tfrac{-3 + 9}{2}\\right) = (1.5, 3)', id: 'm'},
              {draw: {point: [1.5, 3], color: 'yellow', label: '$M$', anchor: 'e'}}]},
          {say: 'Watch those negatives. Four minus minus one is five, not three: subtracting a negative adds.',
            do: [{math: '4 - (-1) = 5', id: 'neg', note: 'not $4 - 1 = 3$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1, 8, -1, 7], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Exam style. Find the equation of the line perpendicular to two y equals three x plus one, which passes through the point six, one.',
            do: [{title: 'Exam-style'}, {text: 'Find the line perpendicular to $2y = 3x + 1$ through $(6, 1)$.'},
              {draw: [{fn: '1.5x+0.5', id: 'L', color: 'blue', label: '$2y = 3x + 1$'}, {point: [6, 1], color: 'yellow', label: '$(6, 1)$', anchor: 'ne'}]}]},
          {say: 'First make y the subject: divide every term by two. The gradient is the number in front of x: three halves, not three.',
            do: [{math: 'y = \\tfrac{3}{2}x + \\tfrac{1}{2}', id: 'r', note: '$m = \\tfrac{3}{2}$'}]},
          {say: 'The perpendicular gradient is the negative reciprocal: minus two thirds.',
            do: [{math: 'm_\\perp = -\\tfrac{2}{3}', id: 'm'}]},
          {say: 'Use the point six, one. y minus one equals minus two thirds, times x minus six.',
            do: [{math: 'y - 1 = -\\tfrac{2}{3}(x - 6)', id: 's1'}]},
          {say: 'Minus two thirds times minus six is plus four. Add one, and y equals minus two thirds x, plus five.',
            do: [{math: 'y = -\\tfrac{2}{3}x + 5', id: 'ans', note: '$+4 + 1$'}, {box: 'ans'},
              {draw: [{fn: '-2x/3+5', id: 'N', color: 'orange'}, {angle: [[3, 5], [27 / 13, 47 / 13], [6, 1]], right: true, color: 'orange'}]}]},
          {say: 'Check: when x is six, y is minus four plus five, which is one. It passes through six, one.',
            do: [{math: '-\\tfrac{2}{3}(6) + 5 = 1 \\ \\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {...VIEW},
        beats: [
          {say: 'To recap. For the length, subtract the coordinates, then use Pythagoras. For the midpoint, add the coordinates and halve.',
            do: [{title: 'Recap'}, {draw: [vA(), vB(), vAB(), ...vLegs(), vM(), {label: [4.8, 1.6], text: '$6$', anchor: 's', color: 'green'}, {label: [7, 6], text: '$8$', anchor: 'e', color: 'pink'}]},
              {math: 'AB = \\sqrt{6^2 + 8^2} = 10', id: 'r1', note: 'subtract, square, add, root'}, {math: 'M = (4, 6)', id: 'r2', note: 'add and halve'}]},
          {say: 'Perpendicular gradients multiply to minus one: flip and change the sign. The perpendicular bisector goes through the midpoint, at right angles.',
            do: [{draw: [vPerp(), vRight()]}, {math: 'm_1 \\times m_2 = -1', id: 'r3', note: 'flip and change the sign'},
              {math: 'y = -\\tfrac{3}{4}x + 9', id: 'r4', note: 'perpendicular bisector'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
