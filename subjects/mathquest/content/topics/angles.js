// Angles, parallel lines and polygons (0580 C4.1/C4.6, 0607 C5.1/C5.5): angle types, three-letter notation, lines
// and points, parallel lines, triangles, quadrilaterals and REGULAR polygons, with reasons. Irregular polygons
// (E4.6.3) and circle theorems (circle-angles, circle-right) are left out.
import {tex} from '../../js/gen.js';

const R3 = x => Math.round(x * 1000) / 1000;
const rad = d => (d * Math.PI) / 180;
/** The point at distance r from p in direction d (degrees, anticlockwise from east). */
const at = (p, d, r = 1) => [R3(p[0] + r * Math.cos(rad(d))), R3(p[1] + r * Math.sin(rad(d)))];
const sum = list => list.reduce((s, t) => s + t, 0);
const NAMES = {5: 'pentagon', 6: 'hexagon', 8: 'octagon', 10: 'decagon'};
const polyName = n => (NAMES[n] ? `regular ${NAMES[n]}` : `regular polygon with $${n}$ sides`);
const lin = (a, c) => tex.poly([a, c]);                                         // ax + c
const br = (a, c) => (c ? `(${lin(a, c)})` : lin(a, 0));                       // (2x+15) or 3x
const angLab = (a, c) => `$${br(a, c)}^\\circ$`;

/** Angle mark at V from direction d1 anticlockwise to d2 (< 180°), as items; narrow/long labels (or `far`) pushed out. */
function ang(V, d1, d2, label, color = 'yellow', id, far) {
  const s = d2 - d1, it = {angle: [at(V, d1, 2), V, at(V, d2, 2)], color, ...(id ? {id} : {})};
  if (!label) return [it];
  const long = label.length > 10;
  if (s >= 55 && !long && !far) return [{...it, label}];
  const D = far || Math.max(long ? 1.6 : 0.8, (long ? 0.85 : 0.4) / Math.sin(rad(Math.min(s, 120) / 2)));
  return [it, {label: at(V, (d1 + d2) / 2, D), text: label, color}];
}
const rt = (V, d1, d2) => ({angle: [at(V, d1, 2), V, at(V, d2, 2)], right: true, color: 'muted'});
const ws = (a, b, o) => ({seg: [a, b], color: 'white', ...o});                         // a white segment
const arw = (x, y) => ws([x, y], [x + 0.45, y], {arrow: true});                          // parallel-line arrow
const lab = ([t, p, anchor]) => ({point: p, label: `$${t}$`, anchor, color: 'white'});  // a named point
/** Equal-side dash across the middle of PQ. */
function tick(P, Q) {
  const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], d = (Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180) / Math.PI + 90;
  return ws(at(m, d, 0.2), at(m, d + 180, 0.2));
}

/** Angles side by side at O: on a straight line (line = true, 0° to 180°) or all round a point (from `start`). */
function fan(spans, labels, line = false, start = 0) {
  const O = [0, 0], dirs = [line ? 0 : start];
  spans.forEach(s => dirs.push(dirs[dirs.length - 1] + s));
  const items = line ? [ws([-2.9, 0], [2.9, 0])] : [];
  (line ? dirs.slice(1, -1) : dirs.slice(0, -1)).forEach(t => items.push(ws(O, at(O, t, 2.5))));
  spans.forEach((s, i) => labels[i] && items.push(...ang(O, dirs[i], dirs[i + 1], ...labels[i])));
  items.push({point: O, color: 'white'});
  return {view: line ? [-3.3, 3.3, -0.7, 2.9] : [-3, 3, -2.9, 2.9], equal: true, items};
}

/** Two straight lines crossing at O, at directions d0 and d0 + a; labels for the four angles anticlockwise. */
function cross(d0, a, labels) {
  const O = [0, 0], dirs = [d0, d0 + a, d0 + 180, d0 + 180 + a, d0 + 360];
  const items = [ws(at(O, d0, 2.7), at(O, d0 + 180, 2.7)), ws(at(O, d0 + a, 2.7), at(O, d0 + a + 180, 2.7))];
  labels.forEach((l, i) => l && items.push(...ang(O, dirs[i], dirs[i + 1], ...l)));
  return {view: [-3, 3, -2.8, 2.8], equal: true, items};
}

/** Parallel lines y = 0, y = gap; transversal at phi crossing at P (top) and Q; angles ur/ul/ll/lr at each. */
const SPAN = {ur: f => [0, f], ul: f => [f, 180], ll: f => [180, 180 + f], lr: f => [180 + f, 360]};
function parallel(phi, gap = 2.4, w = 3.6) {
  const c = 1 / Math.tan(rad(phi)), e = 1.3;
  const P = [R3((gap * c) / 2), gap], Q = [R3((-gap * c) / 2), 0];
  const base = [ws([-w, gap], [w, gap]), ws([-w, 0], [w, 0]), arw(w - 1.05, gap), arw(w - 1.05, 0),
    {seg: [[R3(Q[0] - e * c), -e], [R3(P[0] + e * c), gap + e]], color: 'blue'}];
  const mark = (pt, pos, label, color, id) => ang(pt === 'P' ? P : Q, ...SPAN[pos](phi), label, color, id);
  return {base, mark, view: [-w - 0.4, w + 0.4, -e - 0.3, gap + e + 0.3]};
}
const parFig = (phi, marks) => {
  const F = parallel(phi);
  return {view: F.view, equal: true, items: [...F.base, ...marks.flatMap(m => F.mark(...m))]};
};

/** Triangle with base angles al (left) and be (right) on the x-axis, at most 6 across and 4 high. */
function triPts(al, be) {
  const ca = 1 / Math.tan(rad(al)), cb = 1 / Math.tan(rad(be));
  let base = 6, h = base / (ca + cb);
  if (h > 4) { base *= 4 / h; h = 4; }
  return [[0, 0], [R3(base), 0], [R3(h * ca), R3(h)]];
}
/** Triangle figure: marks [left, right, top] = [label, colour] | 'right' | null; names [left, right, top, end]. */
function triFig(al, be, marks, {names, ticks, ext} = {}) {
  const V = triPts(al, be), [A, B, C] = V, span = [[0, al], [180 - be, 180], [180 + al, 360 - be]];
  const items = [{poly: V, color: 'blue', fill: true}];
  if (ticks) items.push(tick(A, C), tick(B, C));
  const D = [R3(B[0] + 2.2), 0];
  if (ext) items.push(ws(B, D), ...ang(B, 0, 180 - be, ...ext));
  marks.forEach((m, i) => m && items.push(...(m === 'right' ? [rt(V[i], ...span[i])] : ang(V[i], ...span[i], ...m))));
  if (names) items.push(...[...V, ...(ext ? [D] : [])].map((p, i) => lab([names[i], p, ['sw', 'se', 'n', 's'][i]])));
  const xs = V.map(p => p[0]);
  return {view: [Math.min(...xs) - 1.2, Math.max(...xs) + (ext ? 2.7 : 1.2), -0.9, C[1] + 0.8], equal: true, items};
}

/** Regular n-gon of circumradius R about c, bottom side horizontal; vertices anticlockwise from bottom left. */
const regPts = (n, R = 2.2, c = [0, 0]) => Array.from({length: n}, (_, k) => at(c, -90 - 180 / n + (k * 360) / n, R));
/** Regular polygon with the bottom side extended at V1: `inner`/`outer` label the interior/exterior angle there. */
function polyFig(n, {inner, outer}) {
  const V = regPts(n, 2.2), e = 360 / n, items = [{poly: V, color: 'blue', fill: true}];
  if (outer) items.push(ws(V[1], at(V[1], 0, 1.6), {dashed: true}), ...ang(V[1], 0, e, outer, 'pink'));
  if (inner) items.push(...ang(V[1], e, 180, inner, 'pink'));
  return {view: [-2.8, outer ? 4.2 : 2.8, -2.6, 2.6], equal: true, items};
}

/** AB ∥ CD (AB on top, y = 3) and a zigzag A → P → C: angle BAP = a, angle PCD = c. labs = [at A, at C, at P]. */
function zigFig(a, c, labs) {
  const P = [4, 1.5], A = [R3(4 - 1.5 / Math.tan(rad(a))), 3], C = [R3(4 - 1.5 / Math.tan(rad(c))), 0];
  const x0 = R3(Math.min(A[0], C[0]) - 1.3), x1 = 6.2;
  const pts = [['A', A, 'n'], ['B', [x1 - 0.3, 3], 'n'], ['C', C, 's'], ['D', [x1 - 0.3, 0], 's'], ['P', P, 'e']];
  return {view: [x0 - 0.4, x1 + 0.4, -0.9, 3.9], equal: true, items: [
    ws([x0, 3], [x1, 3]), ws([x0, 0], [x1, 0]), arw(x0 + 0.4, 3), arw(x0 + 0.4, 0), {seg: [A, P], color: 'blue'}, {seg: [P, C], color: 'blue'},
    ...ang(A, 360 - a, 360, ...labs[0]), ...ang(C, 0, c, ...labs[1]), ...ang(P, 180 - a, 180 + c, ...labs[2]), ...pts.map(lab)]};
}

/** AB ∥ CD with E on AB (y = 3), F and G on CD: angle AEF = p, angle BEG = q (so EFG = p and EGF = q). */
function triPar(p, q) {
  const E = [0, 3], F = [R3(-3 / Math.tan(rad(p))), 0], G = [R3(3 / Math.tan(rad(q))), 0];
  const w = R3(Math.max(-F[0], G[0]) + 1.7);
  const span = {AEF: [E, 180, 180 + p], FEG: [E, 180 + p, 360 - q], BEG: [E, 360 - q, 360], EFG: [F, 0, p], EGF: [G, 180 - q, 180]};
  const pts = [['A', [-w + 0.3, 3], 'n'], ['B', [w - 0.3, 3], 'n'], ['C', [-w + 0.3, 0], 's'], ['D', [w - 0.3, 0], 's'], ['E', E, 'n'], ['F', F, 's'], ['G', G, 's']];
  const base = [ws([-w, 3], [w, 3]), ws([-w, 0], [w, 0]), arw(w - 1.2, 3), arw(w - 1.2, 0), {poly: [E, F, G], color: 'blue', fill: true}, ...pts.map(lab)];
  return {E, F, G, base, view: [-w - 0.5, w + 0.5, -0.9, 3.9], m: (k, label, color, id, far) => ang(...span[k], label, color, id, far)};
}

// Video: given angles yellow, unknowns pink, a second family green; railway crossing at 65°.
const RW = parallel(65, 2.6);
RW.view = [-3, 3, -1.4, 3.9];   // tighter than the default so labels read larger
const rw = RW.mark;
const RW_ALL = [['P', 'ur', 65], ['P', 'ul', 115], ['P', 'll', 65], ['P', 'lr', 115], ['Q', 'ur', 65], ['Q', 'ul', 115], ['Q', 'll', 65], ['Q', 'lr', 115]];
const RW_FULL = RW_ALL.flatMap(([p, s, v]) => rw(p, s, `$${v}^\\circ$`, v === 65 ? 'yellow' : 'pink'));
const O = [0, 0];
const [TA, TB, TC] = triPts(55, 45);
const ISO = [[1, 0], [5, 0], [3, 4.289]];
const P5 = regPts(5, 2.4), P5R = regPts(5, 2.4, [0, 1.3]);
const fivePieces = V => [{poly: [V[0], V[1], V[2]], color: 'blue', fill: true, label: '$180^\\circ$'},
  {poly: [V[0], V[2], V[3]], color: 'green', fill: true, label: '$180^\\circ$'}, {poly: [V[0], V[3], V[4]], color: 'pink', fill: true, label: '$180^\\circ$'}];
const H6 = regPts(6, 2), O8 = regPts(8, 2.1);
const TP = triPar(62, 62);

export default {
  id: 'angles',
  title: 'Angles, parallel lines and polygons',
  unit: 'geometry',
  tier: 'core',
  requires: [],
  syllabus: {'0580': ['C4.1', 'C4.6', 'E4.1', 'E4.6'], '0607': ['C5.1', 'C5.5', 'E5.1', 'E5.5']},
  summary: 'Use angle facts on straight lines, at a point, with parallel lines, and in triangles and polygons, giving a reason for each step.',

  learn: {
    intro: 'Angle facts let you work out angles you cannot measure: where a road crosses railway tracks, or why hexagon tiles fit with no gaps. Each fact is also a reason, and Cambridge expects you to write it next to your working.',
    sections: [
      {
        title: 'Angles on a line and at a point',
        body: [
          'An angle measures turning. A full turn is $360^\\circ$, a straight line $180^\\circ$ and a **right angle** $90^\\circ$. Angles under $90^\\circ$ are **acute**, between $90^\\circ$ and $180^\\circ$ **obtuse**, and over $180^\\circ$ **reflex**.',
          'So angles on a straight line add up to $180^\\circ$, and angles around a point add up to $360^\\circ$.',
          'When two lines cross, opposite angles are **vertically opposite** and equal: each makes a straight line with the same neighbour.',
          'Angle $ABC$ is the angle at $B$, the **middle** letter, between the lines $BA$ and $BC$.'
        ],
        tip: 'Give a reason for every angle, in words: "angles on a straight line add up to $180^\\circ$".'
      },
      {
        title: 'Parallel lines',
        body: [
          'Arrows mark parallel lines. A line crossing them is a **transversal**: it crosses both at the same slant, so the four angles at one crossing copy the four at the other.',
          '**Corresponding angles** are in matching positions at the two crossings (an F shape). They are equal.',
          '**Alternate angles** are between the lines, on opposite sides of the transversal (a Z shape). They are equal.',
          '**Co-interior angles** are between the lines, on the same side of the transversal (a C shape). They add up to $180^\\circ$: usually one acute and one obtuse (unless both are right angles).'
        ],
        tip: 'Use the letter shapes to spot the pairs, but write the proper names: "alternate angles are equal", not "Z angles".'
      },
      {
        title: 'Triangles and quadrilaterals',
        body: [
          'The angles in a triangle add up to $180^\\circ$. Why: draw a line through the top corner parallel to the base. Alternate angles copy the base angles to the top, where all three sit on a straight line.',
          'An **isosceles** triangle has two equal sides, and the base angles opposite them are equal. An **equilateral** triangle has three angles of $60^\\circ$.',
          'A diagonal cuts a quadrilateral into two triangles, so its angles add up to $360^\\circ$.',
          'Extend one side of a triangle: the **exterior angle** makes a straight line with the angle next to it, and equals the other two angles added.'
        ],
        formula: 'a + b + c = 180^\\circ',
        tip: 'The equal angles of an isosceles triangle are opposite the equal sides: not always the two at the bottom.'
      },
      {
        title: 'Polygons',
        body: [
          'A pentagon has $5$ sides, a hexagon $6$, an octagon $8$, a decagon $10$. A **regular** polygon has all sides equal and all angles equal.',
          'Diagonals from one corner cut an $n$-sided polygon into $n - 2$ triangles, so its **interior angles** add up to $(n - 2) \\times 180^\\circ$. Pentagon: $3 \\times 180^\\circ = 540^\\circ$.',
          'An **exterior angle** is the turn at a corner as you walk round: between one side, extended, and the next. One lap is one full turn, so the exterior angles add up to $360^\\circ$.',
          'Regular, $n$ sides: each exterior angle is $360^\\circ \\div n$ and each interior angle is $180^\\circ$ minus that. Backwards: sides $= 360^\\circ \\div$ exterior angle.'
        ],
        formula: '\\text{interior} + \\text{exterior} = 180^\\circ',
        tip: 'Start from the exterior angle: it is quicker. Sense check: more sides means interior angles closer to $180^\\circ$.'
      }
    ],
    keyFacts: [
      {label: 'Angles on a straight line', tex: 'a + b = 180^\\circ'},
      {label: 'Angles around a point; vertically opposite angles', tex: 'a + b + c + d = 360^\\circ; \\quad a = c'},
      {label: 'Parallel lines: corresponding, alternate angles equal; co-interior', tex: 'a + b = 180^\\circ'},
      {label: 'Angles in a triangle; in a quadrilateral', tex: '180^\\circ; \\quad 360^\\circ'},
      {label: 'Sum of the interior angles of an $n$-sided polygon', tex: '(n - 2) \\times 180^\\circ'},
      {label: 'Regular polygon with $n$ sides', tex: '\\text{exterior} = \\dfrac{360^\\circ}{n}, \\quad \\text{interior} = 180^\\circ - \\text{exterior}'}
    ]
  },

  examples: [
    {
      title: 'Two lines crossing',
      level: 1,
      question: 'Two straight lines cross at a point. One of the four angles they make is $64^\\circ$. Find the other three angles, giving a reason for each.',
      steps: [
        {text: 'The angle next to $64^\\circ$ is on a straight line with it: angles on a straight line add up to $180^\\circ$.', tex: '180^\\circ - 64^\\circ = 116^\\circ'},
        {text: 'The angle opposite $64^\\circ$: vertically opposite angles are equal.', tex: '64^\\circ'},
        {text: 'The last angle is vertically opposite the $116^\\circ$ angle.', tex: '116^\\circ'},
        {text: 'Check: the four angles go round the point, and $64 + 116 + 64 + 116 = 360$.'}
      ],
      answer: '$116^\\circ$, $64^\\circ$ and $116^\\circ$'
    },
    {
      title: 'A triangle between parallel lines',
      level: 2,
      question: '$AB$ is parallel to $CD$ ($A$ and $C$ on the left). $E$ is on $AB$; $F$ and $G$ are on $CD$, $F$ left of $G$. Angle $AEF = 58^\\circ$ and angle $BEG = 66^\\circ$. Find angles $FEG$ and $EFG$, giving reasons.',
      steps: [
        {text: 'Angle $FEG$ is at $E$, between angles $AEF$ and $BEG$ on the straight line $AB$. Angles on a straight line add up to $180^\\circ$.', tex: '\\angle FEG = 180^\\circ - 58^\\circ - 66^\\circ = 56^\\circ'},
        {text: '$EF$ crosses the parallel lines. $AEF$ and $EFG$ are between them, on opposite sides of $EF$: alternate angles are equal.', tex: '\\angle EFG = 58^\\circ'},
        {text: 'Check: angle $EGF = 66^\\circ$ (alternate to $BEG$), and $58^\\circ + 66^\\circ + 56^\\circ = 180^\\circ$. This is why any triangle’s angles add up to $180^\\circ$.'}
      ],
      answer: 'Angle $FEG = 56^\\circ$ and angle $EFG = 58^\\circ$'
    },
    {
      title: 'Exam-style: a regular polygon',
      level: 3,
      question: 'Each interior angle of a regular polygon is $156^\\circ$. (a) Find the number of sides. (b) Find the sum of its interior angles.',
      steps: [
        {text: 'The interior and exterior angles at a corner make a straight line (a side extended).', tex: '\\text{exterior} = 180^\\circ - 156^\\circ = 24^\\circ'},
        {text: 'Exterior angles add up to $360^\\circ$ and here they are all equal: how many $24^\\circ$ turns make a full turn?', tex: 'n = 360^\\circ \\div 24^\\circ = 15'},
        {text: '(b) Diagonals from one corner cut it into $15 - 2 = 13$ triangles.', tex: '13 \\times 180^\\circ = 2340^\\circ'},
        {text: 'Check: $15 \\times 156^\\circ = 2340^\\circ$, the same.'}
      ],
      answer: '(a) $15$ sides (b) $2340^\\circ$'
    }
  ],

  mistakes: [
    {
      wrong: 'Treating co-interior angles as equal: "one is $70^\\circ$, so the other is $70^\\circ$ too".',
      right: 'Co-interior angles add up to $180^\\circ$, so the other is $180^\\circ - 70^\\circ = 110^\\circ$.',
      why: 'Look at the picture: one co-interior angle is acute, the other obtuse. Only corresponding, alternate and vertically opposite angles are equal.'
    },
    {
      wrong: 'Using $n \\times 180^\\circ$ for the angle sum: "a pentagon adds up to $5 \\times 180^\\circ = 900^\\circ$".',
      right: 'A pentagon cuts into $3$ triangles: $(5 - 2) \\times 180^\\circ = 540^\\circ$.',
      why: 'One corner gives only $n - 2$ triangles. Test on a triangle: $3 \\times 180^\\circ = 540^\\circ$ is clearly wrong; $(3 - 2) \\times 180^\\circ = 180^\\circ$ is right.'
    },
    {
      wrong: 'In triangle $ABC$ with $AB = AC$ and angle $A = 40^\\circ$, taking angle $B = 40^\\circ$ as well.',
      right: 'The equal angles are $B$ and $C$, opposite the equal sides: each is $(180^\\circ - 40^\\circ) \\div 2 = 70^\\circ$.',
      why: 'Angle $A$ is between the two equal sides, so it is the odd one out. The base angles are opposite the equal sides.'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Angles of $47^\\circ$ and $x$ lie together on a straight line. Find $x$.',
      figure: fan([47, 133], [['$47^\\circ$'], ['$x$', 'pink']], true),
      answer: {type: 'number', value: 133, unit: '°'},
      hint: 'The two angles make a straight line. What do angles on a straight line add up to?',
      solution: ['Angles on a straight line add up to $180^\\circ$.', '$x = 180^\\circ - 47^\\circ = 133^\\circ$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Four angles meet at a point: $110^\\circ$, $95^\\circ$, $80^\\circ$ and $x$. Find $x$.',
      figure: fan([110, 95, 80, 75], [['$110^\\circ$'], ['$95^\\circ$'], ['$80^\\circ$'], ['$x$', 'pink']], false, 10),
      answer: {type: 'number', value: 75, unit: '°'},
      hint: 'The angles go all the way round the point: one full turn.',
      solution: ['Angles around a point add up to $360^\\circ$.', '$110^\\circ + 95^\\circ + 80^\\circ = 285^\\circ$', '$x = 360^\\circ - 285^\\circ = 75^\\circ$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Two angles of a triangle are $48^\\circ$ and $67^\\circ$. Find the third angle, $x$.',
      figure: triFig(48, 67, [['$48^\\circ$'], ['$67^\\circ$'], ['$x$', 'pink']]),
      answer: {type: 'number', value: 65, unit: '°'},
      hint: 'What do the three angles of a triangle add up to?',
      solution: ['The angles in a triangle add up to $180^\\circ$.', '$x = 180^\\circ - 48^\\circ - 67^\\circ = 65^\\circ$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'An angle measures $205^\\circ$. What type of angle is it?',
      answer: {type: 'mcq', choices: ['Reflex', 'Obtuse', 'Acute'], correct: 0,
        why: {1: 'Obtuse angles are between $90^\\circ$ and $180^\\circ$; $205^\\circ$ is more than a half turn.',
          2: 'Did you take away $180^\\circ$? The angle itself is $205^\\circ$, more than a straight line.'}},
      hint: 'Compare $205^\\circ$ with a straight line, $180^\\circ$.',
      solution: ['$205^\\circ$ is more than $180^\\circ$ (a half turn), so it is a **reflex** angle.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Two straight lines cross. One of the angles is $124^\\circ$. Find the angle $y$, directly opposite it.',
      figure: cross(15, 124, [['$124^\\circ$'], null, ['$y$', 'pink'], null]),
      answer: {type: 'number', value: 124, unit: '°'},
      hint: '$y$ is not next to the given angle on a straight line: it is opposite it.',
      solution: ['$y$ and the given angle are vertically opposite, and vertically opposite angles are equal.', '$y = 124^\\circ$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'The two lines marked with arrows are parallel. One angle is $64^\\circ$. Find the angle $x$.',
      figure: parFig(116, [['Q', 'ul', '$64^\\circ$'], ['P', 'll', '$x$', 'pink']]),
      answer: {type: 'number', value: 116, unit: '°'},
      hint: 'Both angles are between the parallel lines, on the same side of the transversal. Are they equal?',
      solution: ['Co-interior angles add up to $180^\\circ$:', '$x = 180^\\circ - 64^\\circ = 116^\\circ$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The two lines marked with arrows are parallel. Which reason explains why $a = b$?',
      figure: parFig(70, [['P', 'll', '$a$'], ['Q', 'ur', '$b$', 'green']]),
      answer: {type: 'mcq', choices: ['Alternate angles are equal', 'Corresponding angles are equal', 'Co-interior angles add up to $180^\\circ$', 'Vertically opposite angles are equal'], correct: 0,
        why: {1: 'Corresponding angles are in matching positions: here $a$ is below its line and $b$ above its line.',
          2: 'Co-interior angles are on the same side of the transversal, and are not equal.',
          3: 'Vertically opposite angles are at the same crossing; $a$ and $b$ are at different crossings.'}},
      hint: 'Both angles are between the parallel lines. Same side of the transversal, or opposite sides?',
      solution: ['$a$ and $b$ are between the lines, on opposite sides of the transversal (a Z shape): **alternate angles**, which are equal.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Triangle $ABC$ is isosceles with $AB = AC$. Angle $ABC = 68^\\circ$. Find angle $BAC$, marked $x$.',
      figure: triFig(68, 68, [['$68^\\circ$'], null, ['$x$', 'pink']], {names: ['B', 'C', 'A'], ticks: true}),
      answer: {type: 'number', value: 44, unit: '°'},
      hint: 'Which angle is equal to angle $ABC$? It is the one opposite the other equal side.',
      solution: ['$AB = AC$, so the base angles are equal: angle $ACB = 68^\\circ$.', 'Angles in a triangle: $x = 180^\\circ - 68^\\circ - 68^\\circ = 44^\\circ$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the size of each interior angle of a regular decagon.',
      answer: {type: 'number', value: 144, unit: '°'},
      hint: 'A decagon has $10$ sides. Find one exterior angle first.',
      solution: ['Each exterior angle $= 360^\\circ \\div 10 = 36^\\circ$', 'Each interior angle $= 180^\\circ - 36^\\circ = 144^\\circ$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Each exterior angle of a regular polygon is $30^\\circ$. How many sides does the polygon have?',
      answer: {type: 'number', value: 12},
      hint: 'The exterior angles of any polygon add up to $360^\\circ$, and here they are all the same.',
      solution: ['The exterior angles add up to $360^\\circ$.', 'Number of sides $= 360^\\circ \\div 30^\\circ = 12$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The angles of a quadrilateral are $75^\\circ$, $x$, $2x$ and $105^\\circ$. Find $x$.',
      figure: {view: [-0.9, 6.9, -0.8, 3], equal: true, items: [
        {poly: [[0, 0], [6, 0], [4.7, 2.252], [0.603, 2.252]], color: 'blue', fill: true},
        ...ang([0, 0], 0, 75, '$75^\\circ$'), ...ang([6, 0], 120, 180, '$x$', 'pink'),
        ...ang([4.7, 2.252], 180, 300, '$2x$', 'pink'), ...ang([0.603, 2.252], 255, 360, '$105^\\circ$')]},
      answer: {type: 'number', value: 60, unit: '°'},
      hint: 'Add up all four angles and set the total equal to the angle sum of a quadrilateral.',
      solution: ['The angles in a quadrilateral add up to $360^\\circ$.', '$75 + x + 2x + 105 = 360$', '$3x + 180 = 360$, so $3x = 180$', '$x = 60^\\circ$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'What is the sum of the interior angles of a pentagon?',
      answer: {type: 'mcq', choices: ['$540^\\circ$', '$900^\\circ$', '$360^\\circ$', '$720^\\circ$'], correct: 0,
        why: {1: '$900^\\circ = 5 \\times 180^\\circ$, but a pentagon cuts into only $5 - 2 = 3$ triangles.',
          2: '$360^\\circ$ is the sum for a quadrilateral (and for exterior angles).',
          3: '$720^\\circ = 4 \\times 180^\\circ$ is for a hexagon. A pentagon makes $3$ triangles.'}},
      hint: 'Draw diagonals from one corner. How many triangles do you get?',
      solution: ['A pentagon has $5$ sides, so it cuts into $5 - 2 = 3$ triangles.', '$3 \\times 180^\\circ = 540^\\circ$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: '$AB$ is parallel to $CD$. Angle $BAP = 35^\\circ$ and angle $PCD = 50^\\circ$. Find angle $APC$, marked $x$.',
      figure: zigFig(35, 50, [['$35^\\circ$'], ['$50^\\circ$'], ['$x$', 'pink']]),
      answer: {type: 'number', value: 85, unit: '°'},
      hint: 'Draw a line through $P$ parallel to $AB$. It splits angle $APC$ into two parts: look for alternate angles.',
      solution: ['Draw a line through $P$ parallel to $AB$ and $CD$.', 'Alternate angles are equal: the part of $x$ above it is $35^\\circ$, the part below is $50^\\circ$.', '$x = 35^\\circ + 50^\\circ = 85^\\circ$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: '$ABCDEF$ is a regular hexagon and $ABGH$ is a square. They share the side $AB$. Find angle $BCG$.',
      figure: {view: [-2.6, 4.6, -2.8, 2.8], equal: true, items: [
        {poly: [[1.732, 1], [1.732, -1], [0, -2], [-1.732, -1], [-1.732, 1], [0, 2]], color: 'blue', fill: true},
        {poly: [[1.732, 1], [1.732, -1], [3.732, -1], [3.732, 1]], color: 'green', fill: true},
        {seg: [[0, -2], [3.732, -1]], color: 'pink', dashed: true},
        ...[['A', [1.732, 1], 'n'], ['B', [1.732, -1], 'w'], ['C', [0, -2], 's'], ['D', [-1.732, -1], 'sw'], ['E', [-1.732, 1], 'nw'], ['F', [0, 2], 'n'],
          ['G', [3.732, -1], 'se'], ['H', [3.732, 1], 'ne']].map(lab)]},
      answer: {type: 'number', value: 15, unit: '°'},
      hint: 'Find angle $CBG$ first, using the angles around the point $B$. Then look at triangle $BCG$: which two of its sides are equal?',
      solution: ['Regular hexagon: angle $ABC = 180^\\circ - 360^\\circ \\div 6 = 120^\\circ$. Square: angle $ABG = 90^\\circ$.',
        'Angles around a point: angle $CBG = 360^\\circ - 120^\\circ - 90^\\circ = 150^\\circ$.', '$BC = AB = BG$, so triangle $BCG$ is isosceles:', 'angle $BCG = (180^\\circ - 150^\\circ) \\div 2 = 15^\\circ$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Each interior angle of a regular polygon is $4$ times as big as each exterior angle. How many sides does the polygon have?',
      answer: {type: 'number', value: 10},
      hint: 'An interior angle and an exterior angle together make a straight line. Call the exterior angle $e$.',
      solution: ['Let each exterior angle be $e$. Then each interior angle is $4e$, and $e + 4e = 180^\\circ$.', '$5e = 180^\\circ$, so $e = 36^\\circ$.', 'Number of sides $= 360^\\circ \\div 36^\\circ = 10$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'In triangle $ABC$, angle $BAC = 2x^\\circ$ and angle $ABC = (x + 15)^\\circ$. The side $BC$ is extended to $D$, and angle $ACD = 105^\\circ$. Find $x$.',
      figure: triFig(45, 75, [['$(x + 15)^\\circ$'], null, ['$2x^\\circ$']], {names: ['B', 'C', 'A', 'D'], ext: ['$105^\\circ$']}),
      answer: {type: 'number', value: 30},
      hint: 'First find angle $ACB$ from the straight line $BCD$. Then use the angle sum of triangle $ABC$ to make an equation.',
      solution: ['Angles on a straight line: angle $ACB = 180^\\circ - 105^\\circ = 75^\\circ$.', 'Angles in a triangle: $2x + x + 15 + 75 = 180$',
        '$3x + 90 = 180$, so $3x = 90$ and $x = 30$.', 'Check: the angles are $60^\\circ$, $45^\\circ$ and $75^\\circ$, which add up to $180^\\circ$.']
    }
  ],

  generators: [
    {
      // Angles on a straight line, around a point, and vertically opposite angles
      id: 'g-line-point', level: 1,
      make(r) {
        const kind = r.pick(['line', 'line', 'point', 'cross']), v = r.pick(['x', 'y', 'a', 'p']), U = [`$${v}$`, 'pink'];
        if (kind === 'line') {
          const parts = r.chance(0.5) ? [r.int(35, 145)] : [r.int(35, 70), r.int(35, 70)];
          if (parts.length === 1 && Math.abs(parts[0] - 90) < 6) parts[0] += 12;
          const x = 180 - sum(parts), vals = r.shuffle([...parts, null]);
          return {
            level: 1, calc: false,
            prompt: parts.length === 1 ? `Angles of $${parts[0]}^\\circ$ and $${v}$ lie together on a straight line. Find $${v}$.`
              : `Three angles lie together on a straight line: $${parts[0]}^\\circ$, $${parts[1]}^\\circ$ and $${v}$. Find $${v}$.`,
            figure: fan(vals.map(t => t ?? x), vals.map(t => (t === null ? U : [`$${t}^\\circ$`])), true),
            answer: {type: 'number', value: x, unit: '°'},
            hint: 'The angles fill a straight line. What do angles on a straight line add up to?',
            solution: ['Angles on a straight line add up to $180^\\circ$.', `$${v} = 180^\\circ - ${parts.map(t => `${t}^\\circ`).join(' - ')} = ${x}^\\circ$`]
          };
        }
        if (kind === 'point') {
          const a = r.int(60, 120), b = r.int(60, 120), c = r.int(Math.max(60, 210 - a - b), Math.min(120, 315 - a - b));
          const x = 360 - a - b - c, vals = r.shuffle([a, b, c, null]);
          return {
            level: 1, calc: false,
            prompt: `Four angles meet at a point: $${a}^\\circ$, $${b}^\\circ$, $${c}^\\circ$ and $${v}$. Find $${v}$.`,
            figure: fan(vals.map(t => t ?? x), vals.map(t => (t === null ? U : [`$${t}^\\circ$`])), false, r.int(0, 40)),
            answer: {type: 'number', value: x, unit: '°'},
            hint: 'The angles go all the way round the point. What do angles around a point add up to?',
            solution: ['Angles around a point add up to $360^\\circ$.', `$${v} = 360^\\circ - ${a}^\\circ - ${b}^\\circ - ${c}^\\circ = ${x}^\\circ$`]
          };
        }
        let a = r.int(40, 140);
        if (Math.abs(a - 90) < 8) a += 15;
        const opp = r.chance(0.5), slot = opp ? 2 : r.pick([1, 3]);
        const labels = [[`$${a}^\\circ$`], null, null, null];
        labels[slot] = U;
        return {
          level: 1, calc: false,
          prompt: `Two straight lines cross. One of the angles is $${a}^\\circ$. Find the angle $${v}$.`,
          figure: cross(r.int(-15, 25), a, labels),
          answer: {type: 'number', value: opp ? a : 180 - a, unit: '°'},
          hint: `Is $${v}$ opposite the given angle, or next to it on a straight line?`,
          solution: opp ? [`$${v}$ and the $${a}^\\circ$ angle are vertically opposite.`, `Vertically opposite angles are equal, so $${v} = ${a}^\\circ$.`]
            : [`$${v}$ and the $${a}^\\circ$ angle lie together on a straight line, so they add up to $180^\\circ$.`, `$${v} = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$`]
        };
      }
    },
    {
      // The third angle of a triangle (sometimes right-angled)
      id: 'g-triangle', level: 1,
      make(r) {
        const v = r.pick(['x', 'y', 'p', 'z']), right = r.chance(0.3);
        let A, B;
        if (right) { A = 90; B = r.int(30, 60); } else { A = r.int(40, 80); B = r.int(40, 80); if (A + B > 145) B = 145 - A; }
        const vals = [A, B, 180 - A - B], u = right ? r.pick([1, 2]) : r.int(0, 2), x = vals[u];
        const marks = vals.map((t, i) => (i === u ? [`$${v}$`, 'pink'] : right && i === 0 ? 'right' : [`$${t}^\\circ$`]));
        const giv = vals.filter((_, i) => i !== u), o = r.chance(0.5) ? [1, 0, 2] : [0, 1, 2];
        return {
          level: 1, calc: false,
          prompt: right ? `This triangle has a right angle and an angle of $${giv[1]}^\\circ$. Find $${v}$.`
            : `Two angles of a triangle are $${giv[0]}^\\circ$ and $${giv[1]}^\\circ$. Find the third angle, $${v}$.`,
          figure: triFig(vals[o[0]], vals[o[1]], o.map(i => marks[i])),
          answer: {type: 'number', value: x, unit: '°'},
          hint: 'What do the three angles of a triangle add up to?',
          solution: ['The angles in a triangle add up to $180^\\circ$.', `$${v} = 180^\\circ - ${giv[0]}^\\circ - ${giv[1]}^\\circ = ${x}^\\circ$`]
        };
      }
    },
    {
      // Parallel lines: corresponding, alternate or co-interior angles, or two steps via vertically opposite
      id: 'g-parallel', level: 2,
      make(r) {
        const rel = r.pick(['corr', 'alt', 'co', 'two']);
        let g = r.int(50, 130);
        if (Math.abs(g - 90) < 10) g += g < 90 ? -12 : 12;
        const pairs = {corr: [['P', 'ur', 'Q', 'ur'], ['P', 'ul', 'Q', 'ul'], ['P', 'll', 'Q', 'll'], ['P', 'lr', 'Q', 'lr']],
          alt: [['P', 'll', 'Q', 'ur'], ['P', 'lr', 'Q', 'ul']], co: [['P', 'll', 'Q', 'ul'], ['P', 'lr', 'Q', 'ur']],
          two: [['P', 'ur', 'Q', 'll'], ['P', 'ul', 'Q', 'lr']]};
        let [p1, s1, p2, s2] = r.pick(pairs[rel]);
        if (r.chance(0.5)) [p1, s1, p2, s2] = [p2, s2, p1, s1];
        const phi = s1 === 'ur' || s1 === 'll' ? g : 180 - g, ans = rel === 'co' ? 180 - g : g, v = r.pick(['x', 'y', 'a', 'b']);
        const name = {corr: 'corresponding angles, and corresponding angles are equal', alt: 'alternate angles, and alternate angles are equal',
          co: 'co-interior angles, which add up to $180^\\circ$'}[rel];
        const hint = {corr: 'The angles are in matching positions at the two crossings.', alt: 'Between the lines, opposite sides of the transversal: which pair?',
          co: 'Between the lines, same side of the transversal: are they equal?', two: 'First find the angle in the matching position at the other crossing.'}[rel];
        return {
          level: 2, calc: false,
          prompt: `${r.pick(['The lines marked with arrows are parallel.', 'The two horizontal lines are parallel.', 'A transversal crosses two parallel lines.'])} One angle is $${g}^\\circ$. Find the angle $${v}$.`,
          figure: parFig(phi, [[p1, s1, `$${g}^\\circ$`], [p2, s2, `$${v}$`, 'pink']]),
          answer: {type: 'number', value: ans, unit: '°'},
          hint,
          solution: rel === 'two' ? [`The angle matching $${g}^\\circ$ at the other crossing is $${g}^\\circ$ (corresponding angles are equal).`,
            `$${v}$ is vertically opposite it, so $${v} = ${g}^\\circ$ (vertically opposite angles are equal).`]
            : [`$${v}$ and the $${g}^\\circ$ angle are ${name}.`, rel === 'co' ? `$${v} = 180^\\circ - ${g}^\\circ = ${ans}^\\circ$` : `$${v} = ${g}^\\circ$`]
        };
      }
    },
    {
      // Isosceles triangles: base angles from the apex, the apex from a base angle, or an exterior angle
      id: 'g-isosceles', level: 2,
      make(r) {
        const kind = r.pick(['apex', 'base', 'ext']), [T, L, Rv] = r.pick([['A', 'B', 'C'], ['P', 'Q', 'R'], ['X', 'Y', 'Z'], ['K', 'L', 'M']]);
        let t = 2 * r.int(18, 60), b;
        if (t === 60) t = 64;
        b = (180 - t) / 2;
        if (kind === 'base') { b = r.int(30, 72); t = 180 - 2 * b; }
        const X = ['$x$', 'pink'], ext = kind === 'ext', base = kind === 'base';
        const eq = `$${T}${L} = ${T}${Rv}$, so the base angles at $${L}$ and $${Rv}$ are equal.`;
        return {
          level: 2, calc: false,
          prompt: `Triangle $${T}${L}${Rv}$ is isosceles, with $${T}${L} = ${T}${Rv}$. ${base ? `Angle $${T}${L}${Rv} = ${b}^\\circ$. Find angle $${L}${T}${Rv}$`
            : `Angle $${L}${T}${Rv} = ${t}^\\circ$. ${ext ? `The side $${L}${Rv}$ is extended to $D$. Find angle $${T}${Rv}D$` : `Find angle $${T}${L}${Rv}$`}`}, marked $x$.`,
          figure: triFig(b, b, base ? [[`$${b}^\\circ$`], null, X] : [ext ? null : X, null, [`$${t}^\\circ$`]], {names: [L, Rv, T, 'D'], ticks: true, ext: ext && X}),
          answer: {type: 'number', value: base ? t : ext ? 180 - b : b, unit: '°'},
          hint: base ? 'Which other angle is the same size as this one? Then use the angle sum of a triangle.' : 'The equal base angles are opposite the equal sides. Together they make what is left of $180^\\circ$.',
          solution: base ? [eq, `Angles in a triangle: $x = 180^\\circ - ${b}^\\circ - ${b}^\\circ = ${t}^\\circ$`]
            : [eq, `Angles in a triangle: ${ext ? 'each base angle' : '$x$'} $= (180^\\circ - ${t}^\\circ) \\div 2 = ${b}^\\circ$`, ...(ext ? [`Angles on a straight line: $x = 180^\\circ - ${b}^\\circ = ${180 - b}^\\circ$`] : [])]
        };
      }
    },
    {
      // Regular polygons: exterior and interior angles, angle sums, and the number of sides
      id: 'g-polygon', level: 2,
      make(r) {
        const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), e = 360 / n, i = 180 - e;
        const ask = r.pick(['ext', 'int', 'sum', 'n-ext', 'n-int']), pic = n <= 8 && (ask === 'ext' || ask === 'int');
        const base = {level: 2, calc: false};
        if (ask === 'ext' || ask === 'int') {
          return {...base,
            prompt: `Find the size of each ${ask === 'ext' ? 'exterior' : 'interior'} angle of a ${polyName(n)}${pic ? ', marked $x$' : ''}.`,
            ...(pic ? {figure: polyFig(n, ask === 'ext' ? {outer: '$x$'} : {inner: '$x$'})} : {}),
            answer: {type: 'number', value: ask === 'ext' ? e : i, unit: '°'},
            hint: ask === 'ext' ? 'The exterior angles of a polygon add up to $360^\\circ$, and here they are all equal.' : 'Find one exterior angle first. Interior and exterior angles make a straight line.',
            solution: ['The exterior angles add up to $360^\\circ$, and here they are all equal.', `Each exterior angle $= 360^\\circ \\div ${n} = ${e}^\\circ$`,
              ...(ask === 'int' ? [`Each interior angle $= 180^\\circ - ${e}^\\circ = ${i}^\\circ$`] : [])]};
        }
        if (ask === 'sum') {
          return {...base,
            prompt: `Find the sum of the interior angles of ${NAMES[n] ? `${n === 8 ? 'an' : 'a'} ${NAMES[n]}` : `a polygon with $${n}$ sides`}.`,
            answer: {type: 'number', value: (n - 2) * 180, unit: '°'},
            hint: 'Diagonals from one corner cut the polygon into triangles. How many?',
            solution: [`From one corner, the polygon cuts into $${n} - 2 = ${n - 2}$ triangles.`, `$${n - 2} \\times 180^\\circ = ${tex.num((n - 2) * 180)}^\\circ$`]};
        }
        return {...base,
          prompt: `Each ${ask === 'n-ext' ? `exterior angle of a regular polygon is $${e}^\\circ$` : `interior angle of a regular polygon is $${i}^\\circ$`}. How many sides does the polygon have?`,
          answer: {type: 'number', value: n},
          hint: ask === 'n-ext' ? 'All the exterior angles together make one full turn.' : 'Find the exterior angle first: interior and exterior angles make a straight line.',
          solution: [...(ask === 'n-int' ? [`Each exterior angle $= 180^\\circ - ${i}^\\circ = ${e}^\\circ$`] : []), 'The exterior angles add up to $360^\\circ$.',
            `Number of sides $= 360^\\circ \\div ${e}^\\circ = ${n}$`]};
      }
    },
    {
      // Exam-style, several steps: a zigzag or a triangle between parallel lines, and regular polygon puzzles
      id: 'g-exam', level: 3,
      make(r) {
        const kind = r.pick(['zig', 'tri', 'ratio', 'share']), back = r.chance(0.4), X = ['$x$', 'pink'];
        if (kind === 'zig') {
          const a = r.int(30, 70);
          let c = r.int(30, 70);
          if (c === a) c += c < 60 ? 7 : -7;
          const m = a + c, A = [`$${a}^\\circ$`];
          return {
            level: 3, calc: false,
            prompt: back ? `$AB$ is parallel to $CD$. Angle $BAP = ${a}^\\circ$ and angle $APC = ${m}^\\circ$. Find angle $PCD$, marked $x$.`
              : `$AB$ is parallel to $CD$. Angle $BAP = ${a}^\\circ$ and angle $PCD = ${c}^\\circ$. Find angle $APC$, marked $x$.`,
            figure: zigFig(a, c, back ? [A, X, [`$${m}^\\circ$`]] : [A, [`$${c}^\\circ$`], X]),
            answer: {type: 'number', value: back ? c : m, unit: '°'},
            hint: 'Draw a line through $P$ parallel to $AB$. It splits angle $APC$ into two parts: look for alternate angles.',
            solution: ['Draw a line through $P$ parallel to $AB$ and $CD$.', `Alternate angles are equal: the part of angle $APC$ above it is $${a}^\\circ$, and the part below equals angle $PCD$.`,
              back ? `$x = ${m}^\\circ - ${a}^\\circ = ${c}^\\circ$` : `$x = ${a}^\\circ + ${c}^\\circ = ${m}^\\circ$`]
          };
        }
        if (kind === 'tri') {
          const p = r.int(45, 75), q = r.int(45, 75), m = 180 - p - q, F = triPar(p, q);
          const lab = t => [`$${t}^\\circ$`];
          return {
            level: 3, calc: false,
            prompt: `$AB$ is parallel to $CD$. $E$ is on $AB$, and $F$ and $G$ are on $CD$. Angle $AEF = ${p}^\\circ$ and angle ${back ? `$FEG = ${m}^\\circ$. Find angle $EGF$` : `$EGF = ${q}^\\circ$. Find angle $FEG$`}, marked $x$.`,
            figure: {view: F.view, equal: true, items: [...F.base, ...F.m('AEF', ...lab(p)), ...(back ? [...F.m('FEG', ...lab(m)), ...F.m('EGF', ...X)] : [...F.m('EGF', ...lab(q)), ...F.m('FEG', ...X)])]},
            answer: {type: 'number', value: back ? q : m, unit: '°'},
            hint: '$EF$ crosses the parallel lines. Which angle inside the triangle is equal to angle $AEF$?',
            solution: [`Angle $EFG = ${p}^\\circ$ (alternate to angle $AEF$; alternate angles are equal).`, 'The angles in triangle $EFG$ add up to $180^\\circ$:',
              back ? `$x = 180^\\circ - ${p}^\\circ - ${m}^\\circ = ${q}^\\circ$` : `$x = 180^\\circ - ${p}^\\circ - ${q}^\\circ = ${m}^\\circ$`]
          };
        }
        if (kind === 'ratio') {
          const n = r.pick([6, 8, 10, 12, 18, 20, 24, 30, 36]), e = 360 / n, k = (180 - e) / e, d = 180 - 2 * e, diff = back && n <= 20;
          return {level: 3, calc: false,
            prompt: `Each interior angle of a regular polygon is ${diff ? `$${d}^\\circ$ bigger than` : `$${k}$ times as big as`} each exterior angle. How many sides does the polygon have?`,
            answer: {type: 'number', value: n},
            hint: 'An interior angle and an exterior angle together make a straight line. Call the exterior angle $e$.',
            solution: [`Let each exterior angle be $e$. Interior and exterior make a straight line: $e + ${diff ? `e + ${d}` : `${k}e`} = 180$`,
              diff ? `$2e = ${180 - d}$, so $e = ${e}^\\circ$` : `$${k + 1}e = 180$, so $e = ${e}^\\circ$`, `Number of sides $= 360^\\circ \\div ${e}^\\circ = ${n}$`]};
        }
        const [n, m] = r.pick([[5, 4], [6, 4], [8, 4], [10, 4], [12, 4], [8, 3], [10, 3], [12, 3]]);
        const iA = 180 - 360 / n, iB = m === 4 ? 90 : 60, gap = 360 - iA - iB, other = m === 4 ? 'square' : 'equilateral triangle';
        return {level: 3, calc: false,
          prompt: `A ${polyName(n)} and ${m === 4 ? 'a' : 'an'} ${other} share a side, without overlapping. At one end of that side, find the angle between them, outside both shapes.`,
          answer: {type: 'number', value: gap, unit: '°'},
          hint: 'Find an interior angle of each shape. The three angles at the shared corner go all the way round a point.',
          solution: [`Each angle of the ${NAMES[n] ?? 'polygon'}: $180^\\circ - 360^\\circ \\div ${n} = ${iA}^\\circ$. Each angle of the ${other}: $${iB}^\\circ$.`,
            `Angles around a point: $360^\\circ - ${iA}^\\circ - ${iB}^\\circ = ${gap}^\\circ$`]};
      }
    },
    {
      // Forming and solving an equation from an angle fact
      id: 'g-algebra', level: 3,
      make(r) {
        const kind = r.pick(['line', 'tri', 'ext']);
        let x = 20, a = 3, b = 1, p = 10, ok = false;
        if (kind === 'line') {
          let A1 = 70;
          for (let k = 0; k < 40 && !ok; k++) { x = r.int(12, 32); a = r.int(2, 4); p = r.int(-20, 30); A1 = a * x + p; ok = p !== 0 && A1 >= 40 && A1 <= 140; }
          if (!ok) { x = 20; a = 3; p = 10; A1 = 70; }
          b = r.int(1, 3);
          const q = 180 - A1 - b * x, big = A1 !== 180 - A1 && r.chance(0.3);
          return {
            level: 3, calc: false,
            prompt: `Two angles, ${angLab(a, p)} and ${angLab(b, q)}, lie together on a straight line. ${big ? 'Find the size of the larger angle.' : 'Find $x$.'}`,
            figure: fan([A1, 180 - A1], [[angLab(a, p)], [angLab(b, q)]], true),
            answer: big ? {type: 'number', value: Math.max(A1, 180 - A1), unit: '°'} : {type: 'number', value: x},
            hint: 'Angles on a straight line add up to $180^\\circ$. Write that as an equation in $x$.',
            solution: [`Angles on a straight line: $${br(a, p)} + ${br(b, q)} = 180$`, p + q ? `$${lin(a + b, p + q)} = 180$, so $${a + b}x = ${180 - p - q}$` : `$${a + b}x = 180$`,
              `$x = ${x}$`, ...(big ? [`The angles are $${A1}^\\circ$ and $${180 - A1}^\\circ$, so the larger is $${Math.max(A1, 180 - A1)}^\\circ$.`] : [])]
          };
        }
        if (kind === 'tri') {
          let C3 = 60;
          for (let k = 0; k < 40 && !ok; k++) { x = r.int(15, 30); a = r.int(2, 3); p = r.int(5, 40); C3 = 180 - a * x - x - p; ok = C3 >= 35 && C3 <= 100 && a * x >= 35 && x + p >= 35; }
          if (!ok) { x = 25; a = 2; p = 20; C3 = 85; }
          b = r.int(1, 2);
          const q = C3 - b * x, angs = [[a * x, angLab(a, 0)], [x + p, angLab(1, p)], [C3, angLab(b, q)]];
          const order = [0, 1, 2].sort((i, j) => angs[i][0] - angs[j][0]), [i1, i2] = r.shuffle([order[0], order[1]]);
          return {
            level: 3, calc: false,
            prompt: `The angles of a triangle are ${angs[0][1]}, ${angs[1][1]} and ${angs[2][1]}. Find $x$.`,
            figure: triFig(angs[i1][0], angs[i2][0], [[angs[i1][1]], [angs[i2][1]], [angs[order[2]][1]]]),
            answer: {type: 'number', value: x},
            hint: 'Add the three angles and set the total equal to $180$. Collect the $x$ terms and the numbers.',
            solution: [`Angles in a triangle: $${br(a, 0)} + ${br(1, p)} + ${br(b, q)} = 180$`, p + q ? `$${lin(a + 1 + b, p + q)} = 180$, so $${a + 1 + b}x = ${180 - p - q}$` : `$${a + 1 + b}x = 180$`,
              `$x = ${x}$ (the angles are $${a * x}^\\circ$, $${x + p}^\\circ$ and $${C3}^\\circ$)`]
          };
        }
        let Cc = 60;
        for (let k = 0; k < 40 && !ok; k++) { x = r.int(14, 38); a = r.int(2, 3); p = r.int(4, 46); Cc = 180 - a * x - x - p; ok = Cc >= 35 && Cc <= 85 && x + p <= 90 && x + p >= 35 && a * x >= 35; }
        if (!ok) { x = 30; a = 2; p = 15; Cc = 75; }
        const e = 180 - Cc;
        return {
          level: 3, calc: false,
          prompt: `In triangle $ABC$, angle $BAC = ${br(a, 0)}^\\circ$ and angle $ABC = ${br(1, p)}^\\circ$. The side $BC$ is extended to $D$, and angle $ACD = ${e}^\\circ$. Find $x$.`,
          figure: triFig(x + p, Cc, [[angLab(1, p)], null, [angLab(a, 0)]], {names: ['B', 'C', 'A', 'D'], ext: [`$${e}^\\circ$`]}),
          answer: {type: 'number', value: x},
          hint: 'Find angle $ACB$ from the straight line $BCD$ first. Then use the angle sum of the triangle.',
          solution: [`Angles on a straight line: angle $ACB = 180^\\circ - ${e}^\\circ = ${Cc}^\\circ$.`, `Angles in a triangle: $${br(a, 0)} + ${br(1, p)} + ${Cc} = 180$`,
            `$${lin(a + 1, p + Cc)} = 180$, so $${a + 1}x = ${180 - p - Cc}$`, `$x = ${x}$`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: RW.view, equal: true},
        beats: [
          {say: 'A straight road crosses two parallel railway tracks, at sixty five degrees to the first one.',
            do: [{title: 'Angles, parallel lines and polygons'}, {text: 'A road crosses two parallel tracks at $65^\\circ$.'}, {draw: RW.base}, {draw: rw('P', 'ur', '$65^\\circ$')}]},
          {say: 'That makes seven more angles. Can you find them all, without a protractor?',
            do: [{draw: [RW_ALL[1], RW_ALL[4], RW_ALL[7]].flatMap(([p, s]) => rw(p, s, '$?$', 'muted'))}, {text: 'Find the other angles, without measuring.'}]},
          {say: 'You can, with a few angle facts, and a reason for each one.',
            do: [{text: 'Every angle fact is also a **reason**.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Lines and points',
        layout: 'split',
        figure: {view: [-3.2, 3.2, -2.9, 3.1], equal: true},
        beats: [
          {say: 'Angles measure turning. One full turn is three hundred and sixty degrees.',
            do: [{title: 'Angles on a line and at a point'},
              {draw: [{seg: [O, [2.6, 0]], color: 'white'}, {arc: [O, 0.9, 0, 359.9], color: 'yellow'}, {label: [-1.3, 1], text: '$360^\\circ$', color: 'yellow'}]},
              {math: '\\text{full turn} = 360^\\circ'}]},
          {say: 'A quarter turn is a right angle. Less is acute, between ninety and one eighty is obtuse, and more is reflex.',
            do: [{draw: [{seg: [O, [0, 2.6]], color: 'white'}, rt(O, 0, 90)]},
              {list: ['acute: less than $90^\\circ$', 'obtuse: between $90^\\circ$ and $180^\\circ$', 'reflex: more than $180^\\circ$']}]},
          {say: 'Half a turn is a straight line, so angles on a straight line add up to one eighty.',
            do: [{clear: 'all'}, {draw: [{seg: [[-2.9, 0], [2.9, 0]], color: 'white'}, {seg: [O, at(O, 60, 2.6)], color: 'blue', id: 'ray'},
              ...ang(O, 0, 60, '$b$', 'green', 'b'), ...ang(O, 60, 180, '$a$', 'pink', 'a')]}, {math: 'a + b = 180^\\circ', id: 'sl'}, {box: 'sl'}]},
          {say: 'Swing the line round. As b grows, the other angle shrinks: together they still make one eighty.',
            do: [{animate: {id: 'ray', to: {seg: [O, at(O, 120, 2.6)]}, dur: 2.2}, at: 0.3},
              {animate: {id: 'a', to: {angle: [at(O, 120, 2), O, at(O, 180, 2)]}, dur: 2.2}, at: 0.3},
              {animate: {id: 'b', to: {angle: [at(O, 0, 2), O, at(O, 120, 2)]}, dur: 2.2}, at: 0.3}]},
          {say: 'Angles around a point make a full turn. So x is three sixty minus three hundred and five: fifty five degrees.',
            do: [{clear: 'all'}, {draw: fan([100, 120, 85, 55], [['$100^\\circ$'], ['$120^\\circ$'], ['$85^\\circ$'], ['$x$', 'pink']], false, 20).items},
              {math: '100 + 120 + 85 + x = 360'}, {math: 'x = 55^\\circ'}]},
          {say: 'When two lines cross, opposite angles are equal: vertically opposite angles.',
            do: [{clear: 'all'}, {draw: cross(20, 105, [['$a$', 'yellow', 'ca'], ['$b$', 'green'], ['$c$', 'yellow', 'cc'], null]).items},
              {math: 'a = c', id: 'vo', note: 'vertically opposite'}, {box: 'vo'}]},
          {say: 'Why? a and c each make a straight line with b, so both are one eighty minus b.',
            do: [{math: 'a + b = 180^\\circ'}, {math: 'c + b = 180^\\circ'}, {highlight: 'ca'}, {highlight: 'cc'}]}
        ]
      },
      {
        chapter: 'Parallel lines',
        layout: 'split',
        figure: {view: RW.view, equal: true},
        beats: [
          {say: 'Arrows mark parallel lines. A line crossing them is a transversal.',
            do: [{title: 'Parallel lines'}, {draw: RW.base}, {text: 'A **transversal** crosses both parallel lines.'}]},
          {say: 'It crosses both lines at the same slant, so the top crossing slides down onto the bottom one exactly.',
            do: [{draw: rw('P', 'ur', '$65^\\circ$', 'yellow', 'top')}, {draw: rw('P', 'ur', '$65^\\circ$', 'yellow', 'slide')},
              {animate: {id: 'slide', to: {angle: rw('Q', 'ur')[0].angle}, dur: 2}, at: 1.4}]},
          {say: 'Angles in matching positions are corresponding angles. They are equal.',
            do: [{highlight: 'top'}, {highlight: 'slide'}, {text: '**Corresponding** angles are equal.'}]},
          {say: 'Opposite the top sixty five is another sixty five. With the bottom one, it makes a Z: alternate angles, which are equal.',
            do: [{draw: rw('P', 'll', '$65^\\circ$', 'green', 'alt')}, {highlight: 'alt'}, {highlight: 'slide'}, {text: '**Alternate** angles are equal.'}]},
          {say: 'Next to it on the line is one hundred and fifteen. With the bottom sixty five, it is co-interior: same side, between the lines. They add to one eighty.',
            do: [{draw: rw('P', 'lr', '$115^\\circ$', 'pink', 'co')}, {highlight: 'co'}, {highlight: 'slide'}, {math: '115^\\circ + 65^\\circ = 180^\\circ', note: 'co-interior'}]},
          {say: 'Careful: co-interior angles are not equal. One is acute, one obtuse.',
            do: [{math: '115^\\circ \\ne 65^\\circ', id: 'ne', note: 'co-interior angles are not equal'}, {highlight: 'co'}]},
          {say: 'So every angle here is sixty five or one hundred and fifteen. In an exam, write the fact as your reason.',
            do: [{clear: 'board'}, {draw: [...rw('P', 'ul', '$115^\\circ$', 'pink'), ...rw('Q', 'ul', '$115^\\circ$', 'pink'), ...rw('Q', 'll', '$65^\\circ$'), ...rw('Q', 'lr', '$115^\\circ$', 'pink')]},
              {list: ['Corresponding angles: equal', 'Alternate angles: equal', 'Co-interior angles: add to $180^\\circ$']}, {text: 'Write the reason in words.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Triangles',
        layout: 'split',
        figure: {view: [-0.9, 6.9, -0.8, 4.6], equal: true},
        beats: [
          {say: 'Why do the angles of a triangle add up to one eighty? Draw a line through the top, parallel to the base.',
            do: [{title: 'Angles in a triangle'},
              {draw: [{poly: [TA, TB, TC], color: 'blue', fill: true}, ...ang(TA, 0, 55, '$a$', 'pink'), ...ang(TB, 135, 180, '$b$', 'green', 0, 1.1), ...ang(TC, 235, 315, '$c$')]},
              {draw: [ws([-0.6, TC[1]], [6.6, TC[1]], {dashed: true}), arw(5.2, TC[1]), arw(3.6, 0)]}]},
          {say: 'Alternate angles copy a and b up to the top.',
            do: [{draw: [...ang(TC, 180, 235, '$a$', 'pink'), ...ang(TC, 315, 360, '$b$', 'green', 0, 1.1)]}, {text: 'Alternate angles copy $a$ and $b$ to the top.'}]},
          {say: 'Now a, c and b make a straight line. So the angles in a triangle add up to one hundred and eighty.',
            do: [{math: 'a + b + c = 180^\\circ', id: 'tri'}, {box: 'tri'}]},
          {say: 'A diagonal cuts a quadrilateral into two triangles, so its angles add up to three sixty.',
            do: [{clear: 'figure'}, {draw: [{poly: [[0.2, 0], [5.6, 0], [6.5, 3.4]], color: 'blue', fill: true, label: '$180^\\circ$'}, {poly: [[0.2, 0], [6.5, 3.4], [1.2, 3]], color: 'green', fill: true, label: '$180^\\circ$'}]},
              {math: '2 \\times 180^\\circ = 360^\\circ', note: 'quadrilateral'}]},
          {say: 'An isosceles triangle has two equal sides, and the base angles opposite them are equal.',
            do: [{clear: 'figure'}, {draw: [{poly: ISO, color: 'blue', fill: true}, tick(ISO[0], ISO[2]), tick(ISO[1], ISO[2]), ...ang(ISO[0], 0, 65, '$x$', 'green'), ...ang(ISO[1], 115, 180, '$x$', 'green')]},
              {text: '**Isosceles**: two equal sides, two equal base angles.'}]},
          {say: 'If the top angle is fifty, the base angles share one hundred and thirty: sixty five each.',
            do: [{draw: ang(ISO[2], 245, 295, '$50^\\circ$', 'yellow', 0, 1.3)}, {math: '2x = 180^\\circ - 50^\\circ = 130^\\circ'}, {math: 'x = 65^\\circ', id: 'iso'}, {box: 'iso'}]}
        ]
      },
      {
        chapter: 'Polygons',
        layout: 'split',
        figure: {view: [-3.2, 3.2, -2.7, 3], equal: true},
        beats: [
          {say: 'Diagonals from one corner cut this pentagon into three triangles.',
            do: [{title: 'Angles in polygons'}, {draw: fivePieces(P5)}, {text: 'A pentagon cuts into $3$ triangles.'}]},
          {say: 'Three lots of one eighty: a pentagon’s angles add up to five hundred and forty.',
            do: [{math: '3 \\times 180^\\circ = 540^\\circ', id: 'pent'}, {box: 'pent'}]},
          {say: 'There are always two fewer triangles than sides. So n sides give n minus two, times one eighty.',
            do: [{math: '(n - 2) \\times 180^\\circ', id: 'sum', note: 'not $n \\times 180^\\circ$'}, {box: 'sum'}]},
          {say: 'Now walk round the outside. At each corner, you turn through an exterior angle.',
            do: [{clear: 'all'}, {draw: [{poly: H6, color: 'blue', fill: true}, ...H6.map((V, k) => ({seg: [V, at(V, (k - 1) * 60, 0.9)], color: 'muted', dashed: true}))]},
              {draw: H6.flatMap((V, k) => ang(V, (k - 1) * 60, k * 60))}, {text: 'An **exterior angle** is the turn at a corner.'}]},
          {say: 'All the way round is one full turn, so exterior angles always add up to three sixty.',
            do: [{math: '\\text{exterior angles add up to } 360^\\circ', id: 'ext'}, {box: 'ext'}]},
          {say: 'In a regular hexagon, each exterior angle is three sixty over six: sixty. So each interior angle is one hundred and twenty.',
            do: [{draw: [...ang(H6[1], 0, 60, '$60^\\circ$'), ...ang(H6[1], 60, 180, '$120^\\circ$', 'pink')]},
              {math: '360^\\circ \\div 6 = 60^\\circ', note: 'exterior'}, {math: '180^\\circ - 60^\\circ = 120^\\circ', note: 'interior'}]},
          {say: 'Backwards: exterior angles of twenty four degrees mean three sixty over twenty four: fifteen sides.',
            do: [{math: '360^\\circ \\div 24^\\circ = 15', id: 'n15', note: 'sides'}, {box: 'n15'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-2.6, 3.1, -2.5, 2.5], equal: true},
        beats: [
          {say: 'Your turn. Here is a regular octagon: eight equal sides and eight equal angles.',
            do: [{title: 'Your turn'}, {draw: [{poly: O8, color: 'blue', fill: true}, ...ang(O8[1], 45, 180, '$y$', 'pink')]}, {text: 'A **regular octagon**: $8$ equal sides, $8$ equal angles.'}]},
          {say: 'Find y, each interior angle. Start with the exterior angle.',
            do: [{try: 'Find $y$, each interior angle of a regular octagon.', seconds: 8}]},
          {say: 'Three sixty over eight is forty five. So y is one eighty minus forty five: one hundred and thirty five degrees.',
            do: [{answer: 'Exterior: $360^\\circ \\div 8 = 45^\\circ$, so $y = 180^\\circ - 45^\\circ = 135^\\circ$'},
              {draw: [{seg: [O8[1], at(O8[1], 0, 1.3)], color: 'muted', dashed: true}, ...ang(O8[1], 0, 45, '$45^\\circ$')]}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: TP.view, equal: true},
        beats: [
          {say: 'Exam style. A B is parallel to C D, and E F equals E G. Angle A E F is sixty two degrees. Find angle F E G.',
            do: [{title: 'Exam-style'}, {draw: [...TP.base, tick(TP.E, TP.F), tick(TP.E, TP.G)]},
              {draw: [...TP.m('AEF', '$62^\\circ$', 'yellow', 'aef', 1.05), ...TP.m('FEG', '$x$', 'pink')]},
              {text: '$AB \\parallel CD$, $EF = EG$, angle $AEF = 62^\\circ$. Find angle $FEG$.'}]},
          {say: 'Angle A E F is the angle at E, the middle letter. Angle E F G is sixty two: alternate angles are equal.',
            do: [{highlight: 'aef'}, {draw: TP.m('EFG', '$62^\\circ$', 'green', 0, 1.05)}, {math: '\\angle EFG = 62^\\circ', note: 'alternate angles are equal'}]},
          {say: 'E F equals E G, so the base angles are equal. Angle E G F is sixty two too.',
            do: [{draw: TP.m('EGF', '$62^\\circ$', 'green', 0, 1.05)}, {math: '\\angle EGF = 62^\\circ', note: 'isosceles triangle'}]},
          {say: 'Angles in a triangle add up to one eighty, so x is fifty six degrees.',
            do: [{math: 'x = 180^\\circ - 62^\\circ - 62^\\circ', note: 'angles in a triangle'}, {math: 'x = 56^\\circ', id: 'ans'}, {box: 'ans'}]},
          {say: 'Check: B E G is sixty two, alternate to E G F, and sixty two, fifty six and sixty two make a straight line.',
            do: [{draw: TP.m('BEG', '$62^\\circ$', 'yellow', 0, 1.05)}, {text: 'Check: $62^\\circ + 56^\\circ + 62^\\circ = 180^\\circ$ along $AB$.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: RW.view, equal: true},
        beats: [
          {say: 'To recap: one eighty on a straight line, three sixty around a point, and vertically opposite angles are equal.',
            do: [{title: 'Recap'}, {draw: [...RW.base, ...RW_FULL]}, {list: ['Straight line: $180^\\circ$', 'Around a point: $360^\\circ$', 'Vertically opposite angles: equal']}]},
          {say: 'With parallel lines, corresponding and alternate angles are equal; co-interior angles add to one eighty.',
            do: [{list: ['Corresponding, alternate: equal', 'Co-interior: add to $180^\\circ$']}]},
          {say: 'Triangles make one eighty, n sided polygons n minus two lots of one eighty, and exterior angles three sixty. Now try the practice questions.',
            do: [{clear: 'all'}, {draw: fivePieces(P5R)}, {list: ['Triangle $180^\\circ$, quadrilateral $360^\\circ$', 'Polygon: $(n - 2) \\times 180^\\circ$', 'Exterior angles: $360^\\circ$']},
              {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
