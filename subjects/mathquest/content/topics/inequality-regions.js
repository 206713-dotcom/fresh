// Regions on graphs (0580/0607 E2.6.3–4): solid/broken boundaries, test points, shading the UNWANTED side, several
// inequalities, integer points, and the inequalities that define a region. Linear programming is excluded.
import {tex, plain, roundTo} from '../../js/gen.js';

// --- Helpers ---
/** m x + c with spaced signs: 2x - 4, -x + 6. */
const lin = mc => tex.poly(mc).replace(/([x0-9])([+-])/g, '$1 $2 ');
const SIGN = {le: '\\le', lt: '<', ge: '\\ge', gt: '>'};
const FLIP = {le: 'ge', lt: 'gt', ge: 'le', gt: 'lt'};      // the other direction, same strictness
const TOGGLE = {le: 'lt', lt: 'le', ge: 'gt', gt: 'ge'};    // same direction, other strictness
const isStrict = op => op === 'lt' || op === 'gt';
const isUp = op => op === 'ge' || op === 'gt';               // wanted side is above (or to the right of) the boundary
const holds = (op, s) => (op === 'le' ? s <= 1e-9 : op === 'lt' ? s < -1e-9 : op === 'ge' ? s >= -1e-9 : s > 1e-9);
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** m × a, substituted: 2 \times (−3), −(4), (−3). */
const times = (m, a) => (m === 1 ? par(a) : m === -1 ? `-${par(a)}` : `${tex.num(m)} \\times ${par(a)}`);
/** m·a + c, substituted. */
const subst = (m, c, a) => `${times(m, a)}${c ? ` ${c < 0 ? '-' : '+'} ${tex.num(Math.abs(c))}` : ''}`;
/** "y = m·a + c = value", without a pointless "(−1) = −1" when m = 1 and c = 0. */
const yAt = (m, c, a) => (m === 1 && c === 0 ? tex.num(a) : `${subst(m, c, a)} = ${tex.num(m * a + c)}`);
/** "+ 3" / "- 3" joined to a previous term. */
const join = n => `${n < 0 ? '-' : '+'} ${tex.num(Math.abs(n))}`;

// Inequalities: f(x, y) = left − right grows upwards (or rightwards), so ≥, > want f ≥ 0 / f > 0.
/** x op v: a vertical boundary. */
const vert = (v, op) => ({kind: 'v', v, op, f: x => x - v, tex: `x ${SIGN[op]} ${tex.num(v)}`, eq: `x = ${tex.num(v)}`});
/** y op h: a horizontal boundary. */
const horiz = (h, op) => ({kind: 'h', h, op, f: (x, y) => y - h, tex: `y ${SIGN[op]} ${tex.num(h)}`, eq: `y = ${tex.num(h)}`, fn: String(h)});
/** y op mx + c: a sloping boundary. */
const slope = (m, c, op) => ({kind: 's', m, c, op, f: (x, y) => y - (m * x + c), tex: `y ${SIGN[op]} ${lin([m, c])}`,
  eq: `y = ${lin([m, c])}`, fn: plain.poly([m, c])});
/** x + y op k. */
const sum = (k, op) => ({kind: 'k', k, op, f: (x, y) => x + y - k, tex: `x + y ${SIGN[op]} ${tex.num(k)}`, eq: `x + y = ${tex.num(k)}`,
  fn: plain.poly([-1, k])});
const inAll = (qs, x, y) => qs.every(q => holds(q.op, q.f(x, y)));
const mkSame = (q, op) => (q.kind === 'v' ? vert(q.v, op) : q.kind === 'h' ? horiz(q.h, op) : q.kind === 's' ? slope(q.m, q.c, op) : sum(q.k, op));

/** Centre of the part of the view where every inequality holds (a good spot for the label R). */
function centre(view, qs) {
  let sx = 0, sy = 0, n = 0;
  const nx = Math.round((view[1] - view[0]) * 10), ny = Math.round((view[3] - view[2]) * 10);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const x = view[0] + (i + 0.5) / 10, y = view[2] + (j + 0.5) / 10;
    if (inAll(qs, x, y)) { sx += x; sy += y; n++; }
  }
  return n ? [roundTo(sx / n, 2), roundTo(sy / n, 2)] : null;
}

/** Spot for the label R: the half-integer point (off axes, grid and lattice points) clear of every line, nearest the centre. */
function labelSpot(view, qs) {
  const c = centre(view, qs);
  if (!c) return null;
  const norm = q => (q.kind === 's' ? Math.hypot(1, q.m) : q.kind === 'k' ? Math.SQRT2 : 1);
  for (const gap of [0.9, 0]) {   // first keep clear of the axes and their numbers
    let best = null, bd = Infinity;
    for (let x = Math.ceil(view[0]) + 0.5; x < view[1] - 0.4; x++) for (let y = Math.ceil(view[2]) + 0.5; y < view[3] - 0.4; y++) {
      const d = Math.hypot(x - c[0], y - c[1]);
      if (d < bd && Math.abs(x) >= gap && Math.abs(y) >= gap && qs.every(q => holds(q.op, q.f(x, y)) && Math.abs(q.f(x, y)) / norm(q) >= 0.3)) { bd = d; best = [x, y]; }
    }
    if (best) return best;
  }
  return c;
}

const COLS = ['blue', 'green', 'orange'];
/** Practice-card grid: each boundary (solid or broken) with its unwanted side shaded pink; R is the clear part. */
function regionFig(view, qs, {labels = true, R = null} = {}) {
  const shades = [], lines = [];
  const top = String(view[3]), bottom = String(view[2]);   // shade out to the edges of the view
  qs.forEach((q, i) => {
    const up = isUp(q.op), dash = isStrict(q.op) ? {dashed: true} : {}, lab = labels ? {label: `$${q.eq}$`} : {};
    if (q.kind === 'v') {
      shades.push({shade: up ? {fn: top, to2: bottom, to: q.v} : {fn: top, to2: bottom, from: q.v}, color: 'pink'});
      lines.push({line: [[q.v, 0], [q.v, 1]], color: COLS[i % 3], ...dash, ...lab});
    } else {
      // Clipping reaches 8 px past the plot, so shades stay inside the view (line → far edge only where the line is in view).
      const [m, c] = q.kind === 's' ? [q.m, q.c] : q.kind === 'k' ? [-1, q.k] : [0, q.h];
      const far = up ? view[2] : view[3], near = up ? view[3] : view[2];
      if (!m) shades.push({shade: {fn: q.fn, to2: String(far)}, color: 'pink'});
      else {
        const xf = (far - c) / m, xn = (near - c) / m, a = Math.max(view[0], Math.min(xf, xn)), b = Math.min(view[1], Math.max(xf, xn));
        if (b > a) shades.push({shade: {fn: q.fn, to2: String(far), from: roundTo(a, 4), to: roundTo(b, 4)}, color: 'pink'});
        if (xn > view[0] && xn < view[1]) shades.push({shade: {fn: top, to2: bottom, ...(xn > xf ? {from: roundTo(xn, 4)} : {to: roundTo(xn, 4)})}, color: 'pink'});
      }
      lines.push({fn: q.fn, color: COLS[i % 3], ...dash, ...lab});
    }
  });
  const items = [...shades, ...lines];
  const c = R || labelSpot(view, qs);
  if (c) items.push({label: c, text: '$R$'});
  return {view, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], aspect: 1.3, items};
}

/** Integer points of a region, column by column: [[x, [y, …]], …] (searched over −20…20). */
function columns(qs) {
  const out = [];
  for (let x = -20; x <= 20; x++) {
    const ys = [];
    for (let y = -20; y <= 20; y++) if (inAll(qs, x, y)) ys.push(y);
    if (ys.length) out.push([x, ys]);
  }
  return out;
}
const colText = cols => cols.map(([x, ys]) => `$x = ${tex.num(x)}$: $y = ${ys.map(tex.num).join(', ')}$`).join('; ');
const colSum = cols => `${cols.map(c => c[1].length).join(' + ')} = ${cols.reduce((s, c) => s + c[1].length, 0)}`;
/** A view around some corner points, always including the axes. */
function viewFor(pts) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return [Math.min(-1, Math.floor(Math.min(...xs)) - 1), Math.max(1, Math.ceil(Math.max(...xs)) + 1),
    Math.min(-1, Math.floor(Math.min(...ys)) - 1), Math.max(1, Math.ceil(Math.max(...ys)) + 1)];
}

// Video grids: no `equal`, so shading can stop at the view's edges; views ≈ 8 × 8.5 like the split panel.
const grid = view => ({view, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']});
const V = [-1, 7, -1, 7.5];   // the 0 ≤ x, y ≤ 6 picture used in several scenes
const V4 = [-0.5, 6, -0.5, 6.5];   // closer view of the triangle x ≥ 1, y > x, x + y ≤ 6

export default {
  id: 'inequality-regions',
  title: 'Inequalities and regions on graphs',
  unit: 'algebra',
  tier: 'extended',
  requires: ['inequalities', 'graphs'],
  syllabus: {'0580': ['E2.6'], '0607': ['E2.6']},
  summary: 'Draw the region an inequality describes, shade what is not wanted, and write down the inequalities that define a region.',

  // ---
  learn: {
    intro: 'Real plans come with limits: at least two teachers on a trip, at most RM 500 to spend. Each limit is an inequality, and on a graph each one cuts the grid in two, so you can see every combination that obeys all the limits at once.',
    sections: [
      {
        title: 'An inequality is a region',
        body: [
          'On a number line, $x < 3$ is a stretch of numbers. With two letters, an inequality such as $x + y \\le 6$ is true for a whole **region** of points: $(2, 3)$ is in it because $2 + 3 = 5 \\le 6$, but $(5, 4)$ is not, because $5 + 4 = 9$.',
          'The points where the two sides are exactly equal, $x + y = 6$, make a straight line called the **boundary**. Every point on one side of it makes the inequality true, and every point on the other side makes it false.',
          'Horizontal and vertical boundaries are the simplest: $y \\ge 2$ is the line $y = 2$ and everything above it, and $x < -1$ is everything to the left of the vertical line $x = -1$.'
        ],
        tip: '$x = 3$ is a **vertical** line (every point on it has $x$-coordinate $3$), and $y = 3$ is a horizontal line. Mixing them up is the quickest way to lose a mark.'
      },
      {
        title: 'Solid or broken boundary',
        body: [
          'If the sign includes "equal to" ($\\le$ or $\\ge$), points on the boundary are in the region, so draw it as a **solid line**.',
          'If the sign is strict ($<$ or $>$), points on the boundary are not in the region, so draw a **broken line** (dashes).',
          'It is the same idea as on a number line, where a filled circle means the end is included and an open circle means it is not.'
        ],
        tip: 'Solid for $\\le$ and $\\ge$; broken for $<$ and $>$.'
      },
      {
        title: 'Which side? Test a point',
        body: [
          'Draw the boundary first: replace the inequality sign with $=$ and plot two or three points. For $2x + 3y = 12$, putting $x = 0$ gives $y = 4$, and putting $y = 0$ gives $x = 6$.',
          'Then choose a **test point** that is not on the line; $(0, 0)$ is usually easiest. Substitute it into the inequality. If the result is true, the region is on the same side as the test point; if it is false, the region is on the other side.',
          'Cambridge questions ask you to **shade the unwanted region**, unless they say otherwise. With several inequalities, the region you want is then the part left clear, which is easy to see. Label it $R$ if asked.'
        ],
        tip: 'If the boundary passes through $(0, 0)$, choose a different test point, such as $(1, 0)$ or $(0, 1)$.'
      },
      {
        title: 'Several inequalities, and reading a region',
        body: [
          'For a set of inequalities, draw and shade them one at a time. The region left unshaded is where they are **all** true.',
          'To write down the inequalities that define a given region, work one edge at a time: find the equation of the line (for a sloping line, use $y = mx + c$ with the gradient and the $y$-intercept), decide whether it is solid or broken, then test a point inside the region to choose the sign.',
          'To find the points with integer coordinates in a region, go column by column. Count points on solid lines, and leave out points on broken lines.'
        ],
        tip: 'Substitute one point inside the region into each inequality: it gives you every sign.'
      }
    ],
    keyFacts: [
      {label: 'Solid boundary: points on the line are included', tex: '\\le \\quad \\text{or} \\quad \\ge'},
      {label: 'Broken boundary: points on the line are not included', tex: '< \\quad \\text{or} \\quad >'},
      {label: 'Above a line, and below a line', tex: 'y > mx + c \\qquad y < mx + c'},
      {label: 'Right of, and left of, the vertical line $x = a$', tex: 'x > a \\qquad x < a'},
      {label: 'Choose the side with a test point', tex: '(0, 0):\\ 0 + 0 \\le 6 \\text{ is true, so keep the side with } (0, 0)'},
      {label: 'Exam convention', tex: '\\text{shade the unwanted side; } R \\text{ is the region left clear}'}
    ]
  },

  // ---
  examples: [
    {
      title: 'One inequality on a grid',
      level: 1,
      question: 'Show the region $y \\ge 2x - 1$ on a grid, shading the unwanted region.',
      steps: [
        {text: 'The boundary is where the two sides are equal, so replace $\\ge$ with $=$.', tex: 'y = 2x - 1'},
        {text: 'Work out a few points on it, plot them and join them with a ruler.', tex: 'x = 0:\\ y = -1 \\qquad x = 1:\\ y = 1 \\qquad x = 2:\\ y = 3'},
        {text: 'The sign $\\ge$ includes "equal to", so points on the line belong to the region: draw it solid.'},
        {text: 'Test a point that is not on the line. $(0, 0)$ is easiest.', tex: '0 \\ge 2(0) - 1 \\quad\\Rightarrow\\quad 0 \\ge -1 \\quad \\checkmark'},
        {text: 'It is true, so the region is on the same side as the origin, which is above the line. Shade the other side, below the line.'}
      ],
      answer: 'A solid line $y = 2x - 1$ with the region below it shaded. The required region is on and above the line.'
    },
    {
      title: 'Three inequalities and the integer points',
      level: 2,
      question: 'Show the region $R$ defined by $x \\ge 1$, $y > x$ and $x + y \\le 6$, shading the unwanted regions. List the points with integer coordinates in $R$.',
      steps: [
        {text: 'Draw each boundary. $x = 1$ is vertical, $y = x$ goes through $(0, 0)$, $(1, 1)$, $(2, 2)$, …, and $x + y = 6$ goes through $(0, 6)$ and $(6, 0)$.', tex: 'x = 1 \\qquad y = x \\qquad x + y = 6'},
        {text: 'Only $y > x$ is strict, so $y = x$ is a broken line and the other two lines are solid.'},
        {text: 'Choose the sides. Keep the right of $x = 1$. Test $(0, 1)$ in $y > x$: $1 > 0$ is true, so keep above $y = x$. Test $(0, 0)$ in $x + y \\le 6$: true, so keep below. Shade the other sides.'},
        {text: 'The clear region $R$ is the triangle with corners $(1, 1)$, $(1, 5)$ and $(3, 3)$.'},
        {text: 'Go column by column. At $x = 1$: $y = 2, 3, 4, 5$. At $x = 2$: $y = 3, 4$. The corners $(1, 1)$ and $(3, 3)$ are on the broken line, so they do not count.', tex: '(1, 2),\\ (1, 3),\\ (1, 4),\\ (1, 5),\\ (2, 3),\\ (2, 4)'}
      ],
      answer: 'Six points: $(1, 2)$, $(1, 3)$, $(1, 4)$, $(1, 5)$, $(2, 3)$ and $(2, 4)$.'
    },
    {
      title: 'Exam-style: the inequalities that define a region',
      level: 3,
      question: 'The unshaded region $R$ is a triangle with corners $(0, 1)$, $(3, 1)$ and $(3, 7)$. The side from $(3, 1)$ to $(3, 7)$ is a broken line and the other two sides are solid. Write down the three inequalities that define $R$.',
      steps: [
        {text: 'The bottom side joins $(0, 1)$ and $(3, 1)$: every point on it has $y = 1$. $R$ is above this solid line.', tex: 'y \\ge 1'},
        {text: 'The right side joins $(3, 1)$ and $(3, 7)$: the vertical line $x = 3$. $R$ is to its left, and the line is broken, so the sign is strict.', tex: 'x < 3'},
        {text: 'The sloping side joins $(0, 1)$ and $(3, 7)$: it goes up $6$ for $3$ across, so the gradient is $2$, and it crosses the $y$-axis at $1$.', tex: 'y = 2x + 1'},
        {text: 'Test a point inside $R$, such as $(2, 2)$: $2 \\le 2(2) + 1 = 5$ is true, so $R$ is on or below this solid line.', tex: 'y \\le 2x + 1'},
        {text: 'Check the line with a corner: $(3, 7)$ gives $2(3) + 1 = 7$ $\\checkmark$'}
      ],
      answer: '$y \\ge 1$, $x < 3$ and $y \\le 2x + 1$'
    }
  ],

  // ---
  mistakes: [
    {
      wrong: 'Drawing the boundary of $y < x + 1$ as a solid line.',
      right: 'Draw a broken (dashed) line, because points on the line are not in the region.',
      why: 'Test $(1, 2)$, which is on the line: $2 < 1 + 1$ means $2 < 2$, which is false. So the line is left out, like an open circle on a number line.'
    },
    {
      wrong: 'Seeing $\\ge$ in $2x - y \\ge 4$ and keeping the region above the line $y = 2x - 4$.',
      right: 'Test $(0, 0)$, which is above the line: $2(0) - 0 = 0 \\ge 4$ is false. So the region is on or below the line: $y \\le 2x - 4$.',
      why: 'Making $y$ the subject means dividing by $-1$, which flips the sign. A test point always works.'
    },
    {
      wrong: 'Shading the region you want, and calling the shaded part $R$.',
      right: 'Shade the side of each line you do **not** want. $R$ is the region left clear, unless the question tells you to shade it.',
      why: 'With three or four inequalities, the answer is then the one clear patch, which is easy to see. Shading the wanted sides gives a confusing overlap instead.'
    }
  ],

  // ---
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The boundary of the region $R$ is the line $y = 2$, and $R$ is unshaded. Which inequality describes $R$?',
      figure: regionFig([-3, 4, -2, 5], [horiz(2, 'lt')]),
      answer: {type: 'mcq', choices: ['$y < 2$', '$y > 2$', '$y \\le 2$', '$x < 2$'], correct: 0,
        why: {1: 'The shaded side is the part that is **not** wanted. $R$ is the clear side, below the line.',
          2: 'The line is broken, so points on it are not in $R$: use $<$, not $\\le$.',
          3: 'The line $y = 2$ is horizontal: every point on it has $y$-coordinate $2$, so the inequality is about $y$.'}},
      hint: 'Which side of the line is clear? Is the line solid or broken?',
      solution: ['$R$ is the unshaded side, below the line $y = 2$.', 'The line is broken, so points on it are not in $R$.', '$R$: $y < 2$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'You are drawing the region $y \\ge 3x - 1$ on a grid. Should the boundary line $y = 3x - 1$ be solid or broken? (Type solid or broken.)',
      answer: {type: 'text', accept: ['solid', 'solid line', 'a solid line', 'unbroken', 'continuous']},
      hint: 'Does the sign include "equal to"? If it does, points on the line belong to the region.',
      solution: ['$\\ge$ means "greater than or equal to", so points on the line are in the region.', 'A boundary that is included is drawn as a **solid** line, like a filled circle on a number line.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The point $(2, k)$ lies in the region $y > 3x - 2$, and $k$ is an integer. Find the smallest possible value of $k$.',
      answer: {type: 'number', value: 5},
      hint: 'Work out the height of the boundary line at this $x$-coordinate first. Is a point exactly on the line allowed?',
      solution: ['On the boundary line, $y = 3 \\times 2 - 2 = 4$.', 'The sign $>$ is strict, so $k = 4$ (on the broken line) is not allowed: $k > 4$.', 'The smallest integer is $k = 5$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The point $(a, 3)$ lies in the region $x + y \\le 8$. Find the largest possible value of $a$.',
      answer: {type: 'number', value: 5},
      hint: 'Substitute the $y$-coordinate you know, then solve the inequality for $a$.',
      solution: ['Substitute $y = 3$: $a + 3 \\le 8$.', 'Subtract $3$ from both sides: $a \\le 5$.', 'The sign includes "equal to", so $a = 5$ is allowed: the point $(5, 3)$ is on the solid line.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The region $R$ is defined by $x < 4$ and $y \\ge -2$. Write down the coordinates of the corner where its two boundary lines meet.',
      answer: {type: 'point', value: [4, -2]},
      hint: 'The boundary of $x < 4$ is a vertical line and the boundary of $y \\ge -2$ is a horizontal line.',
      solution: ['$x = 4$ is the vertical line through $4$ on the $x$-axis.', '$y = -2$ is the horizontal line through $-2$ on the $y$-axis.', 'They meet at $(4, -2)$. This corner is not in $R$ itself, because $x < 4$ is strict.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'The region $R$ is defined by $y \\ge 1$, $y < x$ and $x + y \\le 6$, and is shown unshaded in the diagram. How many points with integer coordinates lie in $R$?',
      figure: regionFig([-1, 7, -1, 6], [horiz(1, 'ge'), slope(1, 0, 'lt'), sum(6, 'le')], {labels: false}),
      answer: {type: 'number', value: 6},
      hint: 'Work up one column at a time. A point on a solid line counts; a point on a broken line does not.',
      solution: ['Count column by column. Points on the broken line $y = x$ do not count; points on the solid lines do.',
        '$x = 2$: $y = 1$; $x = 3$: $y = 1, 2$; $x = 4$: $y = 1, 2$; $x = 5$: $y = 1$',
        '$1 + 2 + 2 + 1 = 6$ points']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Two of the boundary lines of a region $R$ are $y = 2x - 1$ and $x + y = 8$. Find the coordinates of the vertex of $R$ where these two lines meet.',
      answer: {type: 'point', value: [3, 5]},
      hint: 'At the vertex both equations are true at once: substitute one into the other.',
      solution: ['Substitute $y = 2x - 1$ into $x + y = 8$: $x + (2x - 1) = 8$.', '$3x - 1 = 8$, so $3x = 9$ and $x = 3$.', '$y = 2 \\times 3 - 1 = 5$, so the vertex is $(3, 5)$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The region $R$ is defined by $x > -2$, $x + y < 5$ and $y \\ge 2x - 4$. The point $(x, 2)$ lies in $R$ and $x$ is an integer. Find all the possible values of $x$.',
      answer: {type: 'set', values: [-1, 0, 1, 2]},
      hint: 'Put $y = 2$ into each inequality to get a condition on $x$. Then list the integers that satisfy all three, watching the strict signs.',
      solution: ['$x > -2$ already gives a condition on $x$.', '$x + 2 < 5$, so $x < 3$.', '$2 \\ge 2x - 4$, so $2x \\le 6$ and $x \\le 3$.', 'Together: $-2 < x < 3$, so $x = -1, 0, 1, 2$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Which statement describes the region $2x - y \\ge 4$?',
      answer: {type: 'mcq', choices: ['On or below the line $y = 2x - 4$', 'On or above the line $y = 2x - 4$', 'Below the line $y = 2x - 4$, not including the line', 'On or below the line $y = 4 - 2x$'], correct: 0,
        why: {1: 'The $y$ has a minus sign in front of it. Test $(0, 0)$, which is above the line: $0 \\ge 4$ is false, so above is not wanted.',
          2: '$\\ge$ includes "equal to", so points on the line are in the region.',
          3: 'From $-y = 4 - 2x$, dividing by $-1$ changes every sign: the boundary is $y = 2x - 4$.'}},
      hint: 'Test the point $(0, 0)$. Is it in the region? Is it above or below the boundary line?',
      solution: ['The boundary $2x - y = 4$ is the line $y = 2x - 4$.', 'Test $(0, 0)$, which is above this line: $2(0) - 0 = 0 \\ge 4$ is false.', 'So the region is on or below the line. Rearranged: $-y \\ge 4 - 2x$, and dividing by $-1$ flips the sign: $y \\le 2x - 4$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Which point lies in the region defined by $x \\ge 1$, $y > x$ and $x + y \\le 6$?',
      answer: {type: 'mcq', choices: ['$(2, 4)$', '$(3, 3)$', '$(1, 6)$', '$(0, 3)$'], correct: 0,
        why: {1: '$(3, 3)$ is on the broken line $y = x$: $3 > 3$ is false, so it is not included.',
          2: '$1 + 6 = 7$, which is more than $6$. Check every inequality, not just the first two.',
          3: '$x = 0$ is not at least $1$: this point is to the left of the line $x = 1$.'}},
      hint: 'Substitute each point into all three inequalities. Watch the strict sign.',
      solution: ['$(2, 4)$: $2 \\ge 1$, $4 > 2$ and $2 + 4 = 6 \\le 6$, all true.', '$(3, 3)$ fails $y > x$, $(1, 6)$ fails $x + y \\le 6$, and $(0, 3)$ fails $x \\ge 1$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Pens cost RM 2 each and notebooks cost RM 3 each. Leo buys $x$ pens and $y$ notebooks and spends at most RM 18. Which inequality shows this?',
      answer: {type: 'mcq', choices: ['$2x + 3y \\le 18$', '$2x + 3y < 18$', '$2x + 3y \\ge 18$', '$3x + 2y \\le 18$'], correct: 0,
        why: {1: '"At most RM 18" allows spending exactly RM 18, so the sign must include "equal to".',
          2: '"At most" means the total cannot be more than RM 18, so the total is $\\le 18$.',
          3: 'The $x$ pens cost RM 2 each, so they cost $2x$; the $y$ notebooks cost $3y$.'}},
      hint: 'Write the total cost in terms of $x$ and $y$. Does "at most" allow exactly RM 18?',
      solution: ['Pens cost $2x$ and notebooks cost $3y$, so the total is $2x + 3y$.', '"At most RM 18" means the total is less than or equal to $18$.', '$2x + 3y \\le 18$']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'The unshaded region $R$ in the diagram is a triangle with corners $(1, 0)$, $(1, 4)$ and $(5, 4)$. Which three inequalities define $R$?',
      figure: regionFig([-1, 7, -2, 6], [vert(1, 'ge'), horiz(4, 'lt'), slope(1, -1, 'ge')], {labels: false}),
      answer: {type: 'mcq', choices: ['$x \\ge 1,\\ y < 4,\\ y \\ge x - 1$', '$x \\ge 1,\\ y \\le 4,\\ y \\ge x - 1$', '$x \\ge 1,\\ y < 4,\\ y \\le x - 1$', '$y \\ge 1,\\ x < 4,\\ y \\ge x - 1$'], correct: 0,
        why: {1: 'The line $y = 4$ is broken, so points on it are not in $R$: $y < 4$.',
          2: '$R$ is above the sloping line. Test $(2, 3)$, inside $R$: $3 \\ge 2 - 1$ is true, so the sign is $\\ge$.',
          3: '$D$ swaps $x$ and $y$: the vertical edge is $x = 1$ (so $x \\ge 1$) and the horizontal edge is $y = 4$ (so $y < 4$).'}},
      hint: 'Find the equation of each edge, decide solid or broken, then test a point inside $R$, such as $(2, 3)$.',
      solution: ['Left edge: the solid vertical line $x = 1$, with $R$ to its right: $x \\ge 1$.', 'Top edge: the broken line $y = 4$, with $R$ below it: $y < 4$.',
        'Sloping edge: through $(1, 0)$ and $(5, 4)$, so the gradient is $1$ and the line is $y = x - 1$.', '$(2, 3)$ is inside $R$ and $3 \\ge 2 - 1$, so $R$ is on or above this solid line: $y \\ge x - 1$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The region $R$ is defined by $x \\ge 0$, $y \\le 3$ and $y > x - 1$, and is shown unshaded in the diagram. Find the area of $R$, in square units.',
      figure: regionFig([-2, 6, -3, 5], [vert(0, 'ge'), horiz(3, 'le'), slope(1, -1, 'gt')], {labels: false}),
      answer: {type: 'number', value: 8},
      hint: '$R$ is a triangle. Find its corners where the boundary lines meet, then use one half times base times height.',
      solution: ['$y = x - 1$ meets $y = 3$ when $x = 4$, and meets $x = 0$ when $y = -1$.', 'So the corners of $R$ are $(0, -1)$, $(0, 3)$ and $(4, 3)$.',
        'It is a right-angled triangle with base $4$ (along $y = 3$) and height $4$ (along the $y$-axis).', 'Area $= \\frac{1}{2} \\times 4 \\times 4 = 8$ square units.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Mina buys $x$ pens and $y$ notebooks. She wants at least $2$ pens and at least $1$ notebook, she can carry no more than $7$ items altogether, and she wants more pens than notebooks. How many different pairs $(x, y)$ are possible?',
      answer: {type: 'number', value: 9},
      hint: 'Write the four conditions as inequalities. Then count the whole-number pairs, one value of $x$ at a time.',
      solution: ['As inequalities: $x \\ge 2$, $y \\ge 1$, $x + y \\le 7$ and $x > y$.', '$x$ and $y$ are whole numbers, so count the points with integer coordinates in this region:',
        '$x = 2$: $y = 1$; $x = 3$: $y = 1, 2$; $x = 4$: $y = 1, 2, 3$; $x = 5$: $y = 1, 2$; $x = 6$: $y = 1$', '$1 + 2 + 3 + 2 + 1 = 9$ pairs']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The region $R$ is defined by $y \\ge 0$, $y \\le x + 2$ and $x + y \\le 6$. Find the coordinates of the vertex of $R$ that does not lie on the $x$-axis.',
      answer: {type: 'point', value: [2, 4]},
      hint: 'The vertex you want is where the two sloping lines meet: solve their equations simultaneously.',
      solution: ['Two vertices are on $y = 0$: $(-2, 0)$ and $(6, 0)$.', 'The third is where $y = x + 2$ meets $x + y = 6$: $x + (x + 2) = 6$, so $2x = 4$ and $x = 2$.', '$y = 2 + 2 = 4$, so the vertex is $(2, 4)$.']
    }
  ],

  // ---
  generators: [
    {
      // Smallest / largest integer coordinate that keeps a point in a region (boundary included or not)
      id: 'g-test-point', level: 1,
      make(r) {
        const kind = r.pick(['above', 'below', 'sum', 'twoX', 'twoY']);
        const hintLine = 'Find the height of the boundary line at this $x$ first. Is a point on the line allowed?';
        const hintSolve = 'Substitute the coordinate you know and solve for $k$. Is the boundary value itself allowed?';
        if (kind === 'above' || kind === 'below') {
          const m = r.pick([1, 2, 3, -1, -2]), c = r.int(-4, 5), a = r.nonzero(-3, 4);
          const op = kind === 'above' ? r.pick(['ge', 'gt']) : r.pick(['le', 'lt']);
          const b = m * a + c, strict = isStrict(op);
          const k = kind === 'above' ? (strict ? b + 1 : b) : (strict ? b - 1 : b);
          const word = kind === 'above' ? 'smallest' : 'largest';
          return {
            level: 1, calc: false,
            prompt: `The point $(${tex.num(a)}, k)$ lies in the region $y ${SIGN[op]} ${lin([m, c])}$, and $k$ is an integer. Find the ${word} possible value of $k$.`,
            answer: {type: 'number', value: k},
            hint: hintLine,
            solution: [`On the boundary line, $y = ${subst(m, c, a)} = ${tex.num(b)}$.`,
              strict ? `The sign $${SIGN[op]}$ is strict, so $k = ${tex.num(b)}$ (on the broken line) is not allowed: $k ${SIGN[op]} ${tex.num(b)}$.`
                : `The sign $${SIGN[op]}$ includes "equal to", so $k = ${tex.num(b)}$ (on the solid line) is allowed: $k ${SIGN[op]} ${tex.num(b)}$.`,
              `The ${word} integer is $k = ${tex.num(k)}$.`]
          };
        }
        if (kind === 'sum') {
          const K = r.int(3, 10), a = r.nonzero(-3, 6), op = r.pick(['le', 'lt']), askX = r.chance(0.5);
          const b = K - a, strict = isStrict(op), k = strict ? b - 1 : b;
          return {
            level: 1, calc: false,
            prompt: `The point $${askX ? `(k, ${tex.num(a)})` : `(${tex.num(a)}, k)`}$ lies in the region $x + y ${SIGN[op]} ${K}$, and $k$ is an integer. Find the largest possible value of $k$.`,
            answer: {type: 'number', value: k},
            hint: hintSolve,
            solution: [askX ? `$k ${join(a)} ${SIGN[op]} ${K}$` : `$${tex.num(a)} + k ${SIGN[op]} ${K}$`,
              `$k ${SIGN[op]} ${K} - ${par(a)}$, so $k ${SIGN[op]} ${tex.num(b)}$.`,
              strict ? `$k = ${tex.num(b)}$ would be on the broken line, which is not allowed, so the largest integer is $k = ${tex.num(k)}$.`
                : `$k = ${tex.num(b)}$ is on the solid line, which is allowed, so the largest integer is $k = ${tex.num(k)}$.`]
          };
        }
        // 2x + y ≥ K with (k, a): smallest k;  x + 2y ≤ K with (a, k): largest k
        const twoX = kind === 'twoX';
        const K = r.int(3, 12), a = r.nonzero(-3, 5), op = twoX ? r.pick(['ge', 'gt']) : r.pick(['le', 'lt']);
        const d = K - a, bound = d / 2, strict = isStrict(op), whole = Number.isInteger(bound);
        const k = twoX ? (whole ? (strict ? bound + 1 : bound) : Math.ceil(bound)) : (whole ? (strict ? bound - 1 : bound) : Math.floor(bound));
        const word = twoX ? 'smallest' : 'largest';
        const ineq = twoX ? `2x + y ${SIGN[op]} ${K}` : `x + 2y ${SIGN[op]} ${K}`;
        return {
          level: 1, calc: false,
          prompt: `The point $${twoX ? `(k, ${tex.num(a)})` : `(${tex.num(a)}, k)`}$ lies in the region $${ineq}$, and $k$ is an integer. Find the ${word} possible value of $k$.`,
          answer: {type: 'number', value: k},
          hint: hintSolve,
          solution: [twoX ? `$2k ${join(a)} ${SIGN[op]} ${K}$` : `$${tex.num(a)} + 2k ${SIGN[op]} ${K}$`,
            `$2k ${SIGN[op]} ${tex.num(d)}$, so $k ${SIGN[op]} ${tex.num(bound)}$.`,
            whole ? (strict ? `$k = ${tex.num(bound)}$ is not allowed (the sign is strict), so the ${word} integer is $k = ${tex.num(k)}$.`
              : `$k = ${tex.num(bound)}$ is allowed (the sign includes "equal to"), so the ${word} integer is $k = ${tex.num(k)}$.`)
              : `$${tex.num(bound)}$ is not a whole number, so the ${word} integer is $k = ${tex.num(k)}$.`]
        };
      }
    },
    {
      // How to draw one inequality: solid or broken, and which side to shade (the unwanted one)
      id: 'g-draw-choice', level: 1,
      make(r) {
        const kind = r.pick(['s', 'h', 'v', 'k']), op = r.pick(['le', 'lt', 'ge', 'gt']);
        const q = kind === 's' ? slope(r.pick([1, 2, 3, -1, -2, -3]), r.nonzero(-4, 5), op)
          : kind === 'h' ? horiz(r.nonzero(-3, 5), op) : kind === 'v' ? vert(r.nonzero(-3, 5), op) : sum(r.int(2, 9), op);
        const [pos, neg] = kind === 'v' ? ['to the right of', 'to the left of'] : ['above', 'below'];
        const want = isUp(op) ? pos : neg, shade = isUp(op) ? neg : pos;
        const solid = !isStrict(op), L = s => (s ? 'solid' : 'broken');
        const choice = (s, side) => `A ${L(s)} line, with the region ${side} it shaded`;
        const f0 = q.f(0, 0), truth = holds(op, f0), originSide = f0 > 0 ? pos : neg;
        const test = `0 ${SIGN[op]} ${tex.num(kind === 'k' ? q.k : kind === 's' ? q.c : kind === 'h' ? q.h : q.v)}`;
        return {
          level: 1, calc: false,
          prompt: `The region $${q.tex}$ is to be shown on a grid by shading the unwanted region. How should it be drawn?`,
          answer: {type: 'mcq', choices: [choice(solid, shade), choice(!solid, shade), choice(solid, want), choice(!solid, want)], correct: 0,
            why: {1: solid ? 'The sign includes "equal to", so points on the line are in the region: draw a solid line.' : 'The sign is strict, so points on the line are not in the region: draw a broken line.',
              2: `That shades the side you want. The convention is to shade the unwanted side, ${shade} the line.`,
              3: `Two slips: the line should be ${L(solid)}, and the shading goes on the unwanted side, ${shade} the line.`}},
          hint: 'Does the sign include "equal to"? Then test the point $(0, 0)$ to find which side you keep.',
          solution: [`$${SIGN[op]}$ ${solid ? 'includes' : 'does not include'} "equal to", so the boundary $${q.eq}$ is a ${L(solid)} line.`,
            `Test $(0, 0)$, which is ${originSide} the line: ${kind === 'k' ? '$x + y$ is $0$ there, and ' : ''}$${test}$ is ${truth ? 'true' : 'false'}.`,
            `So the region you want is ${want} the line, and you shade ${shade} it.`]
        };
      }
    },
    {
      // Read one inequality from a diagram: which side is clear, solid or broken, x or y
      id: 'g-read-region', level: 2,
      make(r) {
        const kind = r.pick(['s', 'h', 'v', 'k']), op = r.pick(['le', 'lt', 'ge', 'gt']);
        const q = kind === 's' ? slope(r.pick([1, 2, -1, -2]), r.int(-2, 3), op)
          : kind === 'h' ? horiz(r.nonzero(-2, 4), op) : kind === 'v' ? vert(r.nonzero(-3, 3), op) : sum(r.int(2, 4), op);
        const alt = kind === 'h' ? `x ${SIGN[op]} ${tex.num(q.h)}` : kind === 'v' ? `y ${SIGN[op]} ${tex.num(q.v)}` : mkSame(q, TOGGLE[FLIP[op]]).tex;
        const solid = !isStrict(op);
        const [pos, neg] = kind === 'v' ? ['to the right of', 'to the left of'] : ['above', 'below'];
        const want = isUp(op) ? pos : neg;
        return {
          level: 2, calc: false,
          prompt: `The boundary of the region $R$ is the line $${q.eq}$, and $R$ is unshaded. Which inequality describes $R$?`,
          figure: regionFig([-4, 5, -3, 6], [q]),
          answer: {type: 'mcq', choices: [q.tex, mkSame(q, FLIP[op]).tex, mkSame(q, TOGGLE[op]).tex, alt].map(t => `$${t}$`), correct: 0,
            why: {1: 'That is the shaded side. Shading marks the part that is **not** wanted; $R$ is the clear side.',
              2: solid ? 'The line is solid, so points on it are in $R$: the sign must include "equal to".' : 'The line is broken, so points on it are not in $R$: use a strict sign, $<$ or $>$.',
              3: kind === 'h' || kind === 'v' ? `$${q.eq}$ is a ${kind === 'h' ? 'horizontal' : 'vertical'} line, so the inequality is about $${kind === 'h' ? 'y' : 'x'}$.`
                : 'Two slips: that is the shaded side, and the sign does not match the kind of line (solid or broken).'}},
          hint: 'Which side of the line is clear? And is the line solid or broken?',
          solution: [`$R$ is the unshaded side, ${want} the line $${q.eq}$.`,
            `The line is ${solid ? 'solid, so points on it are in $R$' : 'broken, so points on it are not in $R$'}.`,
            `So $R$ is $${q.tex}$.`]
        };
      }
    },
    {
      // A point (x, h) in a region of three inequalities: list the possible integer x
      id: 'g-list-x', level: 2,
      make(r) {
        let h, q1, q2, q3, xs;
        for (let t = 0; t < 200; t++) {
          h = r.nonzero(-2, 4);
          q1 = vert(r.int(-3, 1), r.pick(['ge', 'gt']));
          q2 = sum(r.int(3, 8), r.pick(['le', 'lt']));
          q3 = slope(r.pick([1, 2]), r.int(-4, 3), r.pick(['le', 'lt', 'ge', 'gt']));
          xs = [];
          for (let x = -12; x <= 12; x++) if (inAll([q1, q2, q3], x, h)) xs.push(x);
          if (xs.length >= 2 && xs.length <= 5) break;
          xs = null;
        }
        if (!xs) { h = 2; q1 = vert(-1, 'ge'); q2 = sum(5, 'le'); q3 = slope(2, -4, 'lt'); xs = [-1, 0, 1, 2]; }
        const {m, c} = q3, back = SIGN[FLIP[q3.op]], b3 = (h - c) / m;
        const line3 = m === 1 ? `$${tex.num(h)} ${SIGN[q3.op]} ${q3.eq.slice(4)}$, so $x ${back} ${tex.num(h - c)}$.`
          : `$${tex.num(h)} ${SIGN[q3.op]} ${q3.eq.slice(4)}$, so $${m}x ${back} ${tex.num(h - c)}$ and $x ${back} ${tex.num(b3)}$.`;
        return {
          level: 2, calc: false,
          prompt: `The region $R$ is defined by $${q1.tex}$, $${q2.tex}$ and $${q3.tex}$. The point $(x, ${tex.num(h)})$ lies in $R$ and $x$ is an integer. Find all the possible values of $x$.`,
          answer: {type: 'set', values: xs},
          hint: 'Substitute the known $y$-coordinate into each inequality to get a condition on $x$. Keep the integers that satisfy all three, and watch the strict signs.',
          solution: [`$${q1.tex}$ already gives a condition on $x$.`,
            `$x ${join(h)} ${SIGN[q2.op]} ${q2.k}$, so $x ${SIGN[q2.op]} ${tex.num(q2.k - h)}$.`,
            line3,
            `The integers that satisfy all three are $${xs.map(tex.num).join(', ')}$.`]
        };
      }
    },
    {
      // Count the points with integer coordinates in a triangular region (diagram given)
      id: 'g-count', level: 2,
      make(r) {
        let qs, corners, cols;
        for (let t = 0; t < 200; t++) {
          const tpl = r.pick([1, 2, 3]);
          if (tpl === 1) {
            const a = r.int(-1, 1), b = r.int(-1, 1), L = r.int(3, 5);
            qs = [vert(a, r.pick(['ge', 'gt'])), horiz(b, r.pick(['ge', 'gt'])), sum(a + b + L, r.pick(['le', 'lt']))];
            corners = [[a, b], [a + L, b], [a, b + L]];
          } else if (tpl === 2) {
            const b = r.int(-1, 2), x0 = r.int(-1, 2), d = r.int(2, 3), m = r.pick([1, 2]);
            qs = [horiz(b, r.pick(['ge', 'gt'])), slope(m, b - m * x0, r.pick(['le', 'lt'])), vert(x0 + d, r.pick(['le', 'lt']))];
            corners = [[x0, b], [x0 + d, b], [x0 + d, b + m * d]];
          } else {
            const a = r.int(-1, 1), d = r.int(2, 3), m = r.pick([1, 2]), c = r.int(-3, 1);
            const h = m * (a + d) + c;
            qs = [vert(a, r.pick(['ge', 'gt'])), horiz(h, r.pick(['le', 'lt'])), slope(m, c, r.pick(['ge', 'gt']))];
            corners = [[a, m * a + c], [a, h], [a + d, h]];
          }
          cols = columns(qs);
          const n = cols.reduce((s, c) => s + c[1].length, 0);
          if (n >= 3 && n <= 12 && cols.length >= 2 && cols.length <= 5) break;
          cols = null;
        }
        if (!cols) { qs = [horiz(1, 'ge'), slope(1, 0, 'lt'), sum(6, 'le')]; corners = [[1, 1], [5, 1], [3, 3]]; cols = columns(qs); }
        const n = cols.reduce((s, c) => s + c[1].length, 0);
        return {
          level: 2, calc: false,
          prompt: `The region $R$ is defined by $${qs[0].tex}$, $${qs[1].tex}$ and $${qs[2].tex}$, and is shown unshaded in the diagram. How many points with integer coordinates lie in $R$?`,
          figure: regionFig(viewFor(corners), qs, {labels: false}),
          answer: {type: 'number', value: n},
          hint: 'Work up one column at a time. A point on a solid line counts; a point on a broken line does not.',
          solution: ['Count column by column. Points on a solid line count; points on a broken line do not.', colText(cols), `$${colSum(cols)}$ points`]
        };
      }
    },
    {
      // The vertex where two boundary lines meet (simultaneous linear equations)
      id: 'g-vertex', level: 2,
      make(r) {
        const pair = r.pick(['sum', 'two', 'flat']);
        const X = r.pick([-2, -1, 1, 2, 3, 4]), Y = r.int(-1, 6);
        const hint = 'At the vertex both equations are true at the same time: solve them simultaneously.';
        const ask = (e1, e2) => `Two of the boundary lines of a region $R$ are $${e1}$ and $${e2}$. Find the coordinates of the vertex of $R$ where these two lines meet.`;
        if (pair === 'sum') {
          const m = r.pick([1, 2, 3, -2]), c = Y - m * X, K = X + Y, d = m + 1, p = lin([m, c]);
          return {
            level: 2, calc: false, prompt: ask(`y = ${p}`, `x + y = ${K}`),
            answer: {type: 'point', value: [X, Y]}, hint,
            solution: [`Substitute $y = ${p}$ into $x + y = ${K}$: $x + ${c || m < 0 ? `(${p})` : p} = ${K}$.`,
              c ? `$${lin([d, c])} = ${K}$, so $${tex.coef(d, 'x', true)} = ${tex.num(K - c)}$ and $x = ${tex.num(X)}$.` : `$${tex.coef(d, 'x', true)} = ${K}$, so $x = ${tex.num(X)}$.`,
              `$y = ${K} - ${par(X)} = ${tex.num(Y)}$, so the vertex is $${pt(X, Y)}$.`]
          };
        }
        if (pair === 'two') {
          const [m1, m2] = r.shuffle([1, 2, 3, -1, -2]).slice(0, 2);
          const c1 = Y - m1 * X, c2 = Y - m2 * X, d = m1 - m2, p1 = lin([m1, c1]), p2 = lin([m2, c2]);
          return {
            level: 2, calc: false, prompt: ask(`y = ${p1}`, `y = ${p2}`),
            answer: {type: 'point', value: [X, Y]}, hint,
            solution: [`Both lines give the same $y$ at the vertex, so set them equal: $${p1} = ${p2}$.`,
              d === 1 ? `Collect the $x$ terms on one side: $x = ${c1 ? `${tex.num(c2)} - ${par(c1)} = ` : ''}${tex.num(X)}$.` : `Collect the $x$ terms on one side: $${tex.coef(d, 'x', true)} = ${tex.num(c2 - c1)}$, so $x = ${tex.num(X)}$.`,
              `$y = ${subst(m1, c1, X)} = ${tex.num(Y)}$, so the vertex is $${pt(X, Y)}$.`]
          };
        }
        const m = r.pick([1, 2, 3, -1, -2]), c = Y - m * X, p = lin([m, c]);
        return {
          level: 2, calc: false, prompt: ask(`y = ${p}`, `y = ${Y}`),
          answer: {type: 'point', value: [X, Y]}, hint,
          solution: [`Every point on $y = ${Y}$ has $y = ${Y}$, so put $y = ${Y}$ into the other equation: $${Y} = ${p}$.`,
            m === 1 ? `$x = ${c ? `${tex.num(Y)} - ${par(c)} = ` : ''}${tex.num(X)}$.` : `$${tex.coef(m, 'x', true)} = ${tex.num(Y - c)}$, so $x = ${tex.num(X)}$.`,
            `The vertex is $${pt(X, Y)}$.`]
        };
      }
    },
    {
      // Area of a triangular region: find the corners from the boundary lines, then ½ × base × height
      id: 'g-area', level: 3,
      make(r) {
        const tpl = r.pick([1, 2, 3]);
        const S = ops => r.pick(ops);
        let qs, corners, base, height, lines;
        if (tpl === 1) {
          const a = r.int(-1, 2), b = r.int(-1, 2), L = r.int(2, 6), K = a + b + L;
          qs = [vert(a, S(['ge', 'gt'])), horiz(b, S(['ge', 'gt'])), sum(K, S(['le', 'lt']))];
          corners = [[a, b], [a + L, b], [a, b + L]];
          base = L; height = L;
          lines = [`$x + y = ${K}$ meets $y = ${b}$ at $x = ${a + L}$, and meets $x = ${a}$ at $y = ${b + L}$.`,
            `$R$ is a right-angled triangle with base $${L}$ (along $y = ${b}$) and height $${L}$ (along $x = ${a}$).`];
        } else if (tpl === 2) {
          const b = r.int(-1, 2), x0 = r.int(-1, 2), d = r.int(2, 4), m = r.pick([1, 2]), c = b - m * x0, v = x0 + d;
          qs = [horiz(b, S(['ge', 'gt'])), slope(m, c, S(['le', 'lt'])), vert(v, S(['le', 'lt']))];
          corners = [[x0, b], [v, b], [v, b + m * d]];
          base = d; height = m * d;
          lines = [`$${qs[1].eq}$ meets $y = ${b}$ at $x = ${x0}$, and meets $x = ${v}$ at $y = ${yAt(m, c, v)}$.`,
            `$R$ is a right-angled triangle with base $${d}$ (along $y = ${b}$) and height $${m * d}$ (along $x = ${v}$).`];
        } else {
          const a = r.int(-1, 1), d = r.int(2, 4), m = r.pick([1, 2]), c = r.int(-3, 1), h = m * (a + d) + c;
          qs = [vert(a, S(['ge', 'gt'])), horiz(h, S(['le', 'lt'])), slope(m, c, S(['ge', 'gt']))];
          corners = [[a, m * a + c], [a, h], [a + d, h]];
          base = d; height = m * d;
          lines = [`$${qs[2].eq}$ meets $x = ${a}$ at $y = ${yAt(m, c, a)}$, and meets $y = ${h}$ at $x = ${a + d}$.`,
            `$R$ is a right-angled triangle with base $${d}$ (along $y = ${h}$) and height $${m * d}$ (along $x = ${a}$).`];
        }
        const A = base * height / 2;
        return {
          level: 3, calc: false,
          prompt: `The region $R$ is defined by $${qs[0].tex}$, $${qs[1].tex}$ and $${qs[2].tex}$, and is shown unshaded in the diagram. Find the area of $R$, in square units.`,
          figure: regionFig(viewFor(corners), qs, {labels: false}),
          answer: {type: 'number', value: A},
          hint: '$R$ is a triangle. Find its corners where the boundary lines meet, then use one half times base times height.',
          solution: [lines[0], `So the corners of $R$ are $${corners.map(p => pt(...p)).join('$, $')}$.`, lines[1],
            `Area $= \\frac{1}{2} \\times ${base} \\times ${height} = ${tex.num(A)}$ square units.`]
        };
      }
    },
    {
      // Context: turn sentences into inequalities, then count the whole-number pairs
      id: 'g-context', level: 3,
      make(r) {
        const ctx = r.pick([
          {say: (a, b, K) => `A school is booking $x$ minibuses and $y$ coaches for a trip. It needs at least $${a}$ minibuses and at least $${b}$ coaches, and the car park has room for no more than $${K}$ vehicles.`, nx: 'minibuses', ny: 'coaches'},
          {say: (a, b, K) => `A florist makes $x$ small bouquets and $y$ large bouquets each morning. She makes at least $${a}$ small and at least $${b}$ large bouquets, and has time for at most $${K}$ bouquets altogether.`, nx: 'small bouquets', ny: 'large bouquets'},
          {say: (a, b, K) => `Ali buys $x$ pens and $y$ notebooks. He wants at least $${a}$ pens and at least $${b}$ notebooks, and he can carry no more than $${K}$ items.`, nx: 'pens', ny: 'notebooks'},
          {say: (a, b, K) => `A gardener plants $x$ rows of beans and $y$ rows of peas. There must be at least $${a}$ rows of beans and at least $${b}$ rows of peas, and the plot has room for at most $${K}$ rows.`, nx: 'rows of beans', ny: 'rows of peas'}
        ]);
        let a, b, K, rel, cols;
        for (let t = 0; t < 200; t++) {
          a = r.int(2, 4); b = r.int(2, 3); K = a + b + r.int(2, 5); rel = r.pick(['gt', 'ge', 'none']);
          const qs = [vert(a, 'ge'), horiz(b, 'ge'), sum(K, 'le')];
          if (rel !== 'none') qs.push(slope(1, 0, rel === 'gt' ? 'lt' : 'le'));
          cols = columns(qs);
          const n = cols.reduce((s, c) => s + c[1].length, 0);
          if (n >= 3 && n <= 15 && cols.length >= 2 && cols.length <= 5) break;
          cols = null;
        }
        if (!cols) { a = 2; b = 2; K = 7; rel = 'none'; cols = columns([vert(2, 'ge'), horiz(2, 'ge'), sum(7, 'le')]); }
        const n = cols.reduce((s, c) => s + c[1].length, 0);
        const relSay = rel === 'gt' ? ` The number of ${ctx.nx} must be greater than the number of ${ctx.ny}.` : rel === 'ge' ? ` There must be at least as many ${ctx.nx} as ${ctx.ny}.` : '';
        const relTex = rel === 'gt' ? ' and $x > y$' : rel === 'ge' ? ' and $x \\ge y$' : '';
        return {
          level: 3, calc: false,
          prompt: `${ctx.say(a, b, K)}${relSay} How many different pairs $(x, y)$ are possible?`,
          answer: {type: 'number', value: n},
          hint: 'Write each condition as an inequality in $x$ and $y$. Then count the whole-number pairs, one value of $x$ at a time.',
          solution: [`As inequalities: $x \\ge ${a}$, $y \\ge ${b}$, $x + y \\le ${K}$${relTex}.`,
            '$x$ and $y$ are whole numbers, so count the points with integer coordinates in this region, column by column:',
            colText(cols), `$${colSum(cols)}$ pairs`]
        };
      }
    }
  ],

  // ---
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: grid(V),
        beats: [
          {say: 'Here is a rule: x plus y is at most six. Which points on the grid obey it?',
            do: [{title: 'Inequalities make regions'}, {math: 'x + y \\le 6', id: 'rule'}]},
          {say: 'Two, three: two plus three is five, which is at most six. It obeys the rule.',
            do: [{draw: {point: [2, 3], id: 'A', color: 'green'}}, {math: '(2, 3):\\ 2 + 3 = 5 \\le 6', id: 'a1', note: 'obeys'}]},
          {say: 'Five, four: five plus four is nine, more than six. It breaks the rule.',
            do: [{draw: {point: [5, 4], id: 'B', color: 'pink'}}, {math: '(5, 4):\\ 5 + 4 = 9 > 6', id: 'b1', note: 'breaks it'}]},
          {say: 'Test lots more, and a pattern appears: the green points all sit on one side of a straight line.',
            do: [{draw: [[0, 0], [0, 3], [3, 0], [1, 4], [4, 1], [2, 2], [0, 5], [5, 0], [3, 2], [1, 3]].map(p => ({point: p, color: 'green'}))
              .concat([[6, 6], [4, 4], [3, 5], [5, 3], [6, 2], [4, 6], [6, 4], [5, 5], [6, 3], [5, 6]].map(p => ({point: p, color: 'pink'})))}]},
          {say: 'That line is x plus y equals six, where the total is exactly six: the boundary.',
            do: [{draw: [{fn: '6-x', id: 'L', color: 'blue'}, {label: [2.8, 6.8], text: '$x + y = 6$', color: 'blue'}]}, {math: 'x + y = 6', id: 'bd', note: 'the boundary'}]},
          {say: 'In the exam, shade the side you don’t want. The clear region is the one you want, called R.',
            do: [{draw: [{shade: {fn: '6-x', to2: '7.5'}, id: 'sh', color: 'pink'}, {label: [1.3, 1.5], text: '$R$', id: 'R'}]},
              {text: 'Shade what you **don’t** want. $R$ is left clear.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Solid or broken',
        layout: 'split',
        figure: grid(V),
        beats: [
          {say: 'Is the boundary included? For at most six, yes: two, four adds to exactly six. So the line is solid.',
            do: [{title: 'Solid or broken?'}, {math: 'x + y \\le 6', id: 'r1', note: 'solid line'},
              {draw: [{fn: '6-x', id: 'Ls', color: 'blue'}, {point: [2, 4], id: 'P', color: 'green'}]}]},
          {say: 'For x plus y less than six, exactly six is not allowed. No point on the line counts, so draw it broken.',
            do: [{math: 'x + y < 6', id: 'r2', note: 'broken line'}, {fade: 'Ls'}, {fade: 'P'},
              {draw: [{fn: '6-x', id: 'Lb', color: 'blue', dashed: true}, {circle: [[2, 4], 0.16], id: 'Po', color: 'pink'}]}]},
          {say: 'It is like a number line: a filled circle for included, an open circle for not included.',
            do: [{text: 'Solid line, like a filled circle: $\\le$ or $\\ge$'}, {text: 'Broken line, like an open circle: $<$ or $>$'}]},
          {say: 'Boundaries can be upright too. x less than two is everything left of the broken line x equals two.',
            do: [{clear: 'figure'}, {math: 'x < 2', id: 'r3'},
              {draw: [{shade: {fn: '7.5', to2: '-1', from: 2}, id: 'sx', color: 'pink'}, {line: [[2, 0], [2, 1]], id: 'Lx', color: 'yellow', dashed: true, label: '$x = 2$', labelAt: 0.2}]}]},
          {say: 'And y at least five is on or above the solid line y equals five. Only the top left corner stays clear.',
            do: [{math: 'y \\ge 5', id: 'r4'},
              {draw: [{shade: {fn: '5', to2: '-1'}, id: 'sy', color: 'pink'}, {fn: '5', id: 'Ly', color: 'green', label: '$y = 5$', labelAt: 5}, {label: [0.5, 6], text: '$R$', id: 'R2'}]}]}
        ]
      },
      {
        chapter: 'Test a point',
        layout: 'split',
        figure: grid([-1, 7, -1.5, 7]),
        beats: [
          {say: 'Now the method, on two x plus three y is at least twelve. First, the boundary: where the two sides are equal.',
            do: [{title: 'Which side? Test a point'}, {math: '2x + 3y \\ge 12', id: 'q'}, {math: '2x + 3y = 12', id: 'bd', note: 'boundary'}]},
          {say: 'When x is zero, three y is twelve, so y is four. When y is zero, x is six.',
            do: [{math: 'x = 0 \\Rightarrow y = 4', id: 'p1'}, {math: 'y = 0 \\Rightarrow x = 6', id: 'p2'},
              {draw: [{point: [0, 4], color: 'yellow'}, {point: [6, 0], color: 'yellow'}]}]},
          {say: 'At least includes equal to, so join the points with a solid line.',
            do: [{draw: {fn: '(12-2x)/3', id: 'L', color: 'blue', label: '$2x + 3y = 12$', labelAt: 4.5}}]},
          {say: 'Then test a point off the line, like the origin. Two zeros plus three zeros is zero. Is zero at least twelve? No.',
            do: [{draw: {point: [0, 0], id: 'O', color: 'yellow'}}, {highlight: 'O'}, {math: '2(0) + 3(0) = 0 \\ge 12\\,?', id: 't', note: 'false'}]},
          {say: 'False, so the origin’s side is unwanted. Shade it. R is the clear side, above the line.',
            do: [{draw: [{shade: {fn: '(12-2x)/3', to2: '-1.5'}, id: 'sh', color: 'pink'}, {label: [4.5, 4.5], text: '$R$', id: 'R'}]}]},
          {say: 'Never guess from the sign. Test a point: true, keep its side; false, shade it.',
            do: [{text: 'Test a point: **true**, keep its side; **false**, shade it.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Three at once',
        layout: 'split',
        figure: grid(V4),
        beats: [
          {say: 'Now three at once: x at least one, y greater than x, and x plus y at most six.',
            do: [{title: 'Several inequalities'}, {math: 'x \\ge 1, \\quad y > x, \\quad x + y \\le 6', id: 'q'}]},
          {say: 'x at least one: a solid vertical line. Keep the right, so shade the left.',
            do: [{draw: [{shade: {fn: '6.5', to2: '-0.5', to: 1}, id: 's1', color: 'pink'}, {line: [[1, 0], [1, 1]], id: 'L1', color: 'yellow', label: '$x = 1$', labelAt: 0.9}]},
              {math: 'x \\ge 1', id: 'i1', note: 'shade the left'}]},
          {say: 'y greater than x: a broken line through the origin. We want above it, so shade below.',
            do: [{draw: [{shade: {fn: 'x', to2: '-0.5'}, id: 's2', color: 'pink'}, {fn: 'x', id: 'L2', color: 'green', dashed: true, label: '$y = x$', labelAt: 5.5}]},
              {math: 'y > x', id: 'i2', note: 'shade below'}]},
          {say: 'x plus y at most six: a solid line. The origin passes the test, so shade the side away from it.',
            do: [{draw: [{shade: {fn: '6-x', to2: '6.5'}, id: 's3', color: 'pink'}, {fn: '6-x', id: 'L3', color: 'blue', label: '$x + y = 6$', labelAt: 4.4}]},
              {math: 'x + y \\le 6', id: 'i3', note: 'shade above'}]},
          {say: 'The triangle left clear is R, the only place where all three are true.',
            do: [{draw: {label: [1.45, 3.5], text: '$R$', id: 'R'}}, {highlight: 'R'}]},
          {say: 'Which points with whole number coordinates are in R? At x equals one: two, three, four and five.',
            do: [{draw: [[1, 2], [1, 3], [1, 4], [1, 5]].map(p => ({point: p, color: 'green'}))}, {math: 'x = 1:\\ y = 2, 3, 4, 5', id: 'c1'}]},
          {say: 'At x equals two: three and four. One, one and three, three are on the broken line, so they don’t count.',
            do: [{draw: [{point: [2, 3], color: 'green'}, {point: [2, 4], color: 'green'}, {circle: [[1, 1], 0.16], color: 'pink'}, {circle: [[3, 3], 0.16], color: 'pink'}]},
              {math: 'x = 2:\\ y = 3, 4', id: 'c2'}]},
          {say: 'That makes six points altogether.',
            do: [{math: '6 \\text{ points}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: grid([-3, 4, -2, 5.4]),
        beats: [
          {say: 'Your turn. The region R is unshaded, and its boundary is the broken line y equals x plus one.',
            do: [{title: 'Your turn'},
              {draw: [{shade: {fn: 'x+1', to2: '-2'}, color: 'pink'}, {fn: 'x+1', color: 'blue', dashed: true, label: '$y = x + 1$', labelAt: 2.6}, {label: [-1.5, 3], text: '$R$'}]},
              {text: 'The boundary is $y = x + 1$, and $R$ is unshaded.'}]},
          {say: 'Write down the inequality that describes R.',
            do: [{try: 'Write down the inequality that describes $R$.', seconds: 7}]},
          {say: 'R is above the line, so y is greater than x plus one: strictly greater, because the line is broken.',
            do: [{answer: '$y > x + 1$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: grid([-1, 7.5, -1, 8]),
        beats: [
          {say: 'Exam style. Find the three inequalities that define the unshaded region R.',
            do: [{title: 'Exam-style'}, {text: 'Find the three inequalities that define the unshaded region $R$.'},
              {draw: [{shade: {fn: '1', to2: '-1'}, color: 'pink'}, {shade: {fn: '8', to2: '-1', from: 3}, color: 'pink'}, {shade: {fn: '2x+1', to2: '8', to: 3.5}, color: 'pink'},
                {fn: '1', id: 'La', color: 'green'}, {line: [[3, 0], [3, 1]], id: 'Lb', color: 'yellow', dashed: true}, {fn: '2x+1', id: 'Lc', color: 'blue'},
                {label: [2.6, 1.5], text: '$R$'}]}]},
          {say: 'The bottom edge is the solid line y equals one. R is above it, so y is at least one.',
            do: [{highlight: 'La'}, {math: 'y \\ge 1', id: 'e1', note: 'solid, $R$ above'}]},
          {say: 'The right edge is the broken line x equals three. R is to its left, so x is less than three.',
            do: [{highlight: 'Lb'}, {math: 'x < 3', id: 'e2', note: 'broken, $R$ to the left'}]},
          {say: 'The sloping edge crosses the y axis at one and goes up two for every one across: y equals two x plus one.',
            do: [{draw: [{point: [0, 1], color: 'yellow'}, {seg: [[1, 3], [2, 3]], color: 'muted', dashed: true, label: '$1$', anchor: 's'},
              {seg: [[2, 3], [2, 5]], color: 'muted', dashed: true, label: '$2$', anchor: 'e'}]}, {math: 'y = 2x + 1', id: 'e3', note: 'gradient $2$'}]},
          {say: 'Test a point inside R, like two, two: two is at most five. So y is at most two x plus one.',
            do: [{draw: {point: [2, 2], id: 'T', color: 'yellow'}}, {math: '(2, 2):\\ 2 \\le 2(2) + 1', id: 't', note: 'true, so $\\le$'}]},
          {say: 'So R is: y at least one, x less than three, and y at most two x plus one.',
            do: [{math: 'y \\ge 1, \\quad x < 3, \\quad y \\le 2x + 1', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Watch out',
        layout: 'split',
        figure: grid([-2, 5.5, -5, 3]),
        beats: [
          {say: 'Watch out for two x minus y is at least four. Its boundary is a solid line.',
            do: [{title: 'Watch out'}, {math: '2x - y \\ge 4', id: 'q'}, {draw: {fn: '2x-4', id: 'L', color: 'blue', label: '$2x - y = 4$', labelAt: 0.6}}]},
          {say: 'At least sounds like above. But test the origin: zero is not at least four.',
            do: [{draw: {point: [0, 0], id: 'O', color: 'yellow'}}, {math: '2(0) - 0 = 0 \\ge 4\\,?', id: 't', note: 'false'}]},
          {say: 'The origin is above the line, so above is unwanted. Shade it, and R is below.',
            do: [{draw: [{shade: {fn: '2x-4', to2: '3', from: -0.5, to: 3.5}, color: 'pink'}, {shade: {fn: '3', to2: '-5', to: -0.5}, color: 'pink'}, {label: [3.2, -2.5], text: '$R$'}]}]},
          {say: 'Rearranging shows why. Making y the subject means dividing by minus one, which flips the sign.',
            do: [{math: '-y \\ge 4 - 2x', id: 'r1'}, {math: 'y \\le 2x - 4', id: 'r2', note: 'sign flips'}]},
          {say: 'And remember: shade the unwanted side, unless the question tells you otherwise.',
            do: [{text: 'Shade the **unwanted** side, unless told otherwise.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: grid(V4),
        beats: [
          {say: 'To recap. Draw each boundary: solid when the sign includes equal to, broken when it is strict.',
            do: [{title: 'Recap'}, {text: 'Boundary: **solid** for $\\le$, $\\ge$; **broken** for $<$, $>$'},
              {draw: [{fn: '6-x', color: 'blue'}, {fn: 'x', color: 'green', dashed: true}, {line: [[1, 0], [1, 1]], color: 'yellow'}]}]},
          {say: 'Test a point to choose the side, and shade the side you don’t want.',
            do: [{text: 'Test a point; shade the side you **don’t** want.'},
              {draw: [{shade: {fn: '6.5', to2: '-0.5', to: 1}, color: 'pink'}, {shade: {fn: 'x', to2: '-0.5'}, color: 'pink'}, {shade: {fn: '6-x', to2: '6.5'}, color: 'pink'}]}]},
          {say: 'The clear region R is where every inequality is true. Now try the practice questions.',
            do: [{draw: {label: [1.5, 3.5], text: '$R$'}}, {text: '$R$, the clear region: every inequality is true. Now practise!', tone: 'good'}]}
        ]
      }
    ]
  }
};
