// Shapes, constructions and symmetry (0580 C4.1, C4.2, C4.5; 0607 C5.1, C5.2, C5.4): shape vocabulary, line and
// rotational symmetry in 2D and the properties they explain, triangles from three sides (ruler and compasses), nets.
// Not here: bisector constructions (not required, C4.2 note), symmetry of solids (Extended E4.5.2), angle facts
// (`angles`), scale drawings (`bearings`), volume and surface area in depth (`solids`).

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const R3 = x => Math.round(x * 1000) / 1000;
const rad = d => d * Math.PI / 180;
const pt = (r, deg) => [R3(r * Math.cos(rad(deg))), R3(r * Math.sin(rad(deg)))];
/** Corners of a regular n-gon with circumradius R, centred on the origin, first corner at `start` degrees. */
const ngon = (n, R, start = 90) => Array.from({length: n}, (_, i) => pt(R, start + 360 * i / n));
/** Points turned through d degrees about the origin. */
const rot = (pts, d) => pts.map(([x, y]) => [R3(x * Math.cos(rad(d)) - y * Math.sin(rad(d))), R3(x * Math.sin(rad(d)) + y * Math.cos(rad(d)))]);
const mid = (P, Q) => [R3((P[0] + Q[0]) / 2), R3((P[1] + Q[1]) / 2)];
const article = w => (/^[aeiou]/i.test(w) ? 'an' : 'a');
const cap = s => s[0].toUpperCase() + s.slice(1);
// Style shorthands: filled blue shape, dashed yellow (symmetry) line, dashed muted line, white ink.
const BF = {color: 'blue', fill: true}, YD = {color: 'yellow', dashed: true}, MD = {color: 'muted', dashed: true}, W = {color: 'white'};

/** Equal-length marks: k short strokes across the middle of side PQ. */
function ticks(P, Q, k = 1, len = 0.3, color = 'white') {
  const [mx, my] = mid(P, Q), L = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
  const ux = (Q[0] - P[0]) / L, uy = (Q[1] - P[1]) / L, nx = -uy * len / 2, ny = ux * len / 2, gap = len * 0.45;
  return Array.from({length: k}, (_, i) => {
    const o = (i - (k - 1) / 2) * gap, cx = mx + ux * o, cy = my + uy * o;
    return {seg: [[R3(cx - nx), R3(cy - ny)], [R3(cx + nx), R3(cy + ny)]], color};
  });
}
/** A view around some points with margin m. */
function fitView(pts, m = 0.8) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return [R3(Math.min(...xs) - m), R3(Math.max(...xs) + m), R3(Math.min(...ys) - m), R3(Math.max(...ys) + m)];
}
const shapeFig = (pts, turn = 0) => { const p = rot(pts, turn); return {view: fitView(p), equal: true, items: [{poly: p, ...BF}]}; };

// Parametric outlines for "tracings" that turn smoothly: the parameter a (degrees) turns them about the origin.
// CX, SY trace the diamond |x| + |y| = 1 (corners at t = 0, π/2, π, 3π/2); SQX, SQY the square max(|x|, |y|) = 1.
const CX = 'cos(t)*abs(cos(t))', SY = 'sin(t)*abs(sin(t))';
const SQX = `(${CX} - ${SY})`, SQY = `(${CX} + ${SY})`;
const turned = (x, y) => [`(${x})*cosd(a) - (${y})*sind(a)`, `(${x})*sind(a) + (${y})*cosd(a)`];
const ring = (x, y, r = 0.2) => turned(`${x} + ${r}*cos(t)`, `${y} + ${r}*sin(t)`);
const HEXR = '(2.6*cos(pi/6)/cos(pi/6 - acos(cos(6*t))/6))';   // polar radius of a regular hexagon, corner at t = 0
const tracing = (param, id, color = 'orange') => ({param, t: [0, 6.2832], params: {a: 0}, id, color});

const POLY_NAME = {3: 'equilateral triangle', 4: 'square', 5: 'regular pentagon', 6: 'regular hexagon', 8: 'regular octagon', 10: 'regular decagon'};
const polyFig = n => {
  const p = ngon(n, 2, n % 2 ? 90 : 90 + 180 / n);
  return {view: fitView(p, 0.6), equal: true, items: [{poly: p, ...BF}]};
};

const HALF = 'It fits after a half turn and after a full turn, but not after a quarter turn: order $2$.';
const ONCE = 'It fits only after a full turn, back at the start. That counts once: order $1$ (not $0$).';
const QUADS = {
  square: {pts: [[0, 0], [3, 0], [3, 3], [0, 3]], lines: 4, order: 4,
    whyLines: ['Two lines join the midpoints of opposite sides, and both diagonals work too: $4$ lines.'],
    whyOrder: ['It fits after every quarter turn: $90^\\circ$, $180^\\circ$, $270^\\circ$, $360^\\circ$. Order $4$.']},
  rectangle: {pts: [[0, 0], [5, 0], [5, 2.6], [0, 2.6]], lines: 2, order: 2,
    whyLines: ['The lines through the midpoints of opposite sides work; the diagonals do not: $2$ lines.'], whyOrder: [HALF]},
  rhombus: {pts: [[0, 0], [3, 0], [4.8, 2.4], [1.8, 2.4]], lines: 2, order: 2,
    whyLines: ['The two diagonals work (each makes two matching isosceles triangles); folds through midpoints of sides do not: $2$ lines.'], whyOrder: [HALF]},
  parallelogram: {pts: [[0, 0], [4, 0], [5.4, 2.4], [1.4, 2.4]], lines: 0, order: 2,
    whyLines: ['No fold works, not even along a diagonal: $0$ lines.'], whyOrder: [HALF + ' (It has no lines of symmetry.)']},
  kite: {pts: [[0, 0], [1.3, 1.5], [5, 0], [1.3, -1.5]], lines: 1, order: 1,
    whyLines: ['Only the diagonal through the corners where the equal sides meet: $1$ line.'], whyOrder: [ONCE]},
  'isosceles trapezium': {pts: [[0, 0], [5, 0], [3.8, 2.4], [1.2, 2.4]], lines: 1, order: 1,
    whyLines: ['Only the line joining the midpoints of the two parallel sides: $1$ line.'], whyOrder: [ONCE]}
};

/** Net of an L × W × H cuboid (a cross), scaled to fit; the three edge lengths labelled once each. */
function cuboidNet(L, W, H) {
  const k = Math.min(9 / (2 * H + 2 * L), 5 / (2 * H + W));
  const l = R3(L * k), w = R3(W * k), h = R3(H * k);
  const faces = [[[0, h], h, w], [[h, h], l, w], [[R3(h + l), h], h, w], [[R3(2 * h + l), h], l, w], [[h, 0], l, h], [[h, R3(h + w)], l, h]];
  return {view: [-1.6, R3(2 * h + 2 * l + 0.6), -1, R3(2 * h + w + 0.6)], equal: true, items: [
    ...faces.map(([p, a, b]) => ({rect: [p, a, b], ...BF})),
    {label: [R3(h + l / 2), 0], text: `$${L}$ cm`, anchor: 's'},
    {label: [R3(h + l), R3(h / 2)], text: `$${H}$ cm`, anchor: 'e'},
    {label: [0, R3(h + w / 2)], text: `$${W}$ cm`, anchor: 'w'}]};
}

/** Kite ABCD with line of symmetry AC (horizontal): angle BAD = al, angle BCD = ga. show = {A, B, C}: label text or 'unknown'. */
function kiteAnglesFig(al, ga, show) {
  const L = 5.6, s = L * Math.sin(rad(ga / 2)) / Math.sin(rad(al / 2 + ga / 2));
  const A = [0, 0], C = [L, 0], B = [R3(s * Math.cos(rad(al / 2))), R3(s * Math.sin(rad(al / 2)))], D = [B[0], -B[1]];
  const items = [{poly: [A, B, C, D], ...BF}, {seg: [A, C], ...MD},
    {point: A, label: '$A$', anchor: 'w', ...W}, {point: B, label: '$B$', anchor: 'n', ...W},
    {point: C, label: '$C$', anchor: 'e', ...W}, {point: D, label: '$D$', anchor: 's', ...W}];
  const mark = (corner, text, anchor) => items.push(text === 'unknown' ? {angle: corner, color: 'pink'} : {angle: corner, label: text, color: 'yellow', anchor});
  if (show.A) mark([B, A, D], show.A, 'n');
  if (show.B) mark([A, B, C], show.B);
  if (show.C) mark([D, C, B], show.C, 'n');
  return {view: [-1.2, L + 1.2, R3(-B[1] - 1), R3(B[1] + 1)], equal: true, items};
}

/** Kite ABCD with AB = AD = p (short sides, angle 100° at A) and CB = CD drawn 1.6 times as long. */
function kiteSidesFig(p) {
  const By = Math.sin(rad(50)), Bx = Math.cos(rad(50)), q = 1.6;
  const Cx = Bx + Math.sqrt(q * q - By * By), k = 5.2 / Cx;
  const A = [0, 0], B = [R3(Bx * k), R3(By * k)], C = [R3(Cx * k), 0], D = [B[0], -B[1]];
  return {view: [-1.6, R3(Cx * k + 1), R3(-By * k - 1), R3(By * k + 1)], equal: true, items: [
    {poly: [A, B, C, D], ...BF}, {seg: [A, C], ...MD},
    ...ticks(A, B, 1, 0.3), ...ticks(A, D, 1, 0.3), ...ticks(C, B, 2, 0.3), ...ticks(C, D, 2, 0.3),
    {point: A, label: '$A$', anchor: 'w', ...W}, {point: B, label: '$B$', anchor: 'n', ...W},
    {point: C, label: '$C$', anchor: 'e', ...W}, {point: D, label: '$D$', anchor: 's', ...W},
    {label: mid(A, B), text: `$${p}$ cm`, anchor: 'nw'}]};
}

/** Four candidate nets of a cube; only net 3 (a row of four with one square above and one below) folds up. */
function cubeNets() {
  const s = 0.9, items = [];
  const nets = [
    {name: '1', at: [0, 4], sq: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]},
    {name: '2', at: [5, 4], sq: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]]},
    {name: '3', at: [0, 0], sq: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 2], [1, 0]]},
    {name: '4', at: [5, 0], sq: [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1]]}
  ];
  for (const n of nets) {
    for (const [i, j] of n.sq) items.push({rect: [[R3(n.at[0] + i * s), R3(n.at[1] + j * s)], s, s], ...BF});
    const rows = Math.max(...n.sq.map(q => q[1])) + 1;
    items.push({label: [n.at[0] - 0.2, R3(n.at[1] + rows * s / 2)], text: `$\\text{${n.name}}$`, anchor: 'w'});
  }
  return {view: [-1.1, 9.8, -0.4, 6.2], equal: true, items};
}

// Video shapes
const KA = [0, 4.4], KB = [2, 2.8], KC = [0, -1.4], KD = [-2, 2.8];          // hook kite, symmetric about x = 0
const RECT_C = [[-2.5, -1.5], [2.5, -1.5], [2.5, 1.5], [-2.5, 1.5]];          // rectangle centred on the origin
const KITE_R = [[0, 1.4], [1.6, 0], [0, -2.8], [-1.6, 0]];                    // kite turned about the origin
const TA = [0, 4.4], TB = [-1.6, 0], TC = [1.6, 0];                           // isosceles triangle, top angle 40°
const CA = [0, 0], CB = [6, 0], CC = [3.75, 3.307];                           // construction: AB 6, AC 5, BC 4
const HEX = ngon(6, 2.6, 0), PENT = ngon(5, 2.5, 90);
const hexLines = [0, 60, 120].map(d => ({seg: [pt(2.95, d), pt(2.95, d + 180)], ...YD}))
  .concat([30, 90, 150].map(d => ({seg: [pt(2.6, d), pt(2.6, d + 180)], color: 'green', dashed: true})));
const pentLines = [90, 162, 234, 306, 18].map(d => ({seg: [pt(2.8, d), pt(2.35, d + 180)], ...YD}));
const constructionItems = [
  {seg: [CA, CB], ...W}, {arc: [CA, 5, 38, 58], color: 'green'}, {arc: [CB, 4, 106, 128], color: 'pink'},
  {seg: [CA, CC], color: 'blue'}, {seg: [CB, CC], color: 'blue'},
  {point: CA, label: '$A$', anchor: 'sw', ...W}, {point: CB, label: '$B$', anchor: 'se', ...W},
  {point: CC, label: '$C$', anchor: 'n', ...W}];

export default {
  id: 'constructions',
  title: 'Shapes, constructions and symmetry',
  unit: 'geometry',
  tier: 'core',
  requires: ['angles'],
  syllabus: {'0580': ['C4.1', 'C4.2', 'C4.5', 'C4.6', 'E4.1', 'E4.2', 'E4.5', 'E4.6'], '0607': ['C5.1', 'C5.2', 'C5.4', 'C5.5', 'E5.1', 'E5.2', 'E5.4', 'E5.5']},
  summary: 'Name shapes by their properties, find lines of symmetry and the order of rotational symmetry, and construct a triangle from three sides with a ruler and compasses.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Designers, engineers and tilers use symmetry to make shapes that balance and fit together, and accurate constructions to draw them exactly. Symmetry also explains why shapes behave as they do: why a kite has two equal angles, and why a rhombus’s diagonals cross at right angles.',
    sections: [
      {
        title: 'Naming shapes by their properties',
        body: [
          'A shape’s name is a promise about its properties. **Triangles**: equilateral (three equal sides and three $60^\\circ$ angles), isosceles (two equal sides), scalene (no equal sides) and right-angled (one $90^\\circ$ angle).',
          '**Quadrilaterals**: a square has four equal sides and four right angles; a rectangle has four right angles; a rhombus has four equal sides; a parallelogram has two pairs of parallel sides; a kite has two pairs of equal sides next to each other; a trapezium has exactly one pair of parallel sides (an isosceles trapezium also has its two non-parallel sides equal).',
          '**Polygons** are named by their number of sides: pentagon $5$, hexagon $6$, octagon $8$, decagon $10$. A **regular** polygon has all sides equal and all angles equal.'
        ],
        tip: 'Shapes come in families. A square is a special rectangle and a special rhombus, so it has every property of both.'
      },
      {
        title: 'Line symmetry and rotational symmetry',
        body: [
          'A **line of symmetry** (mirror line) is a fold that makes one half land exactly on the other. Test every fold, including the diagonals: a rectangle’s diagonals are **not** lines of symmetry, but a square’s are.',
          'For **rotational symmetry**, turn a tracing of the shape about its centre. The **order** is the number of times it fits in one full turn. The start counts once (at $360^\\circ$), so the order is never $0$: no rotational symmetry means order $1$.',
          'A regular polygon with $n$ sides has $n$ lines of symmetry and order $n$. A shape of order $n$ first fits after a turn of $360^\\circ \\div n$.'
        ],
        formula: '\\text{smallest turn} = 360^\\circ \\div \\text{order}',
        tip: 'Line and rotational symmetry are separate checks. A parallelogram has order $2$ but no lines of symmetry.'
      },
      {
        title: 'Symmetry explains properties',
        body: [
          'An isosceles triangle has one line of symmetry. Folding along it puts one base angle on the other, so the **base angles are equal**.',
          'A rhombus’s lines of symmetry are its diagonals, so they cross at right angles and cut each other in half. A kite’s one line of symmetry gives it one pair of equal angles.',
          '$$\\begin{array}{l|c|c} \\text{shape} & \\text{lines} & \\text{order} \\\\ \\hline \\text{square} & 4 & 4 \\\\ \\text{rectangle, rhombus} & 2 & 2 \\\\ \\text{parallelogram} & 0 & 2 \\\\ \\text{kite, isosceles trapezium} & 1 & 1 \\end{array}$$'
        ],
        tip: 'Forgotten a row? Sketch the shape and fold it in your head, one line at a time.'
      },
      {
        title: 'Constructions and nets',
        body: [
          'To **construct** a triangle from three sides, use a ruler and compasses only. Draw the longest side. Draw an arc from one end with radius the second side, and an arc from the other end with radius the third side. Where they cross is the third corner. Join it up and leave the arcs showing.',
          'Why it works: every point on an arc is the radius away from its centre, so the crossing point is the right distance from **both** ends. If the two shorter sides add up to no more than the longest, the arcs never cross: no triangle. A rhombus is two isosceles triangles sharing a diagonal.',
          'A **net** is a flat shape that folds into a solid. A cube’s net has $6$ squares; a cuboid’s has three pairs of matching rectangles, so you can read its length, width and height from it.'
        ],
        tip: 'Use a sharp pencil. Measure lengths to the nearest millimetre, and angles to the nearest degree with the protractor’s zero line along one arm.'
      }
    ],
    keyFacts: [
      {label: 'Order of rotational symmetry (never $0$)', tex: '\\text{order} = \\text{number of fits in one full turn}'},
      {label: 'Regular polygon with $n$ sides', tex: 'n \\text{ lines of symmetry, rotational order } n'},
      {label: 'Smallest turn that fits, for order $n$', tex: '360^\\circ \\div n'},
      {label: 'Quadrilaterals: (lines of symmetry, order)', tex: '\\text{square } (4, 4) \\quad \\text{rectangle } (2, 2) \\quad \\text{rhombus } (2, 2) \\quad \\text{parallelogram } (0, 2) \\quad \\text{kite } (1, 1)'},
      {label: 'Sides $a \\le b \\le c$ make a triangle only if', tex: 'a + b > c'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Symmetry of a rhombus',
      level: 1,
      question: 'A rhombus is not a square. Write down (a) its number of lines of symmetry, (b) its order of rotational symmetry.',
      steps: [
        {text: 'Fold along a diagonal. All four sides are equal, so the diagonal makes two matching isosceles triangles that land on each other. Both diagonals work.'},
        {text: 'A fold through the midpoints of opposite sides puts the slanted sides in the wrong place (it works only for right-angled corners).', tex: '\\text{(a) } 2 \\text{ lines of symmetry}'},
        {text: 'Turn a tracing about the centre. A quarter turn does not fit, because the angles are not all equal. A half turn fits, and so does the full turn.', tex: '\\text{(b) order } 2'}
      ],
      answer: '(a) $2$ (b) $2$'
    },
    {
      title: 'Constructing a triangle from three sides',
      level: 2,
      question: 'Using a ruler and compasses only, construct triangle $ABC$ with $AB = 8$ cm, $AC = 6$ cm and $BC = 5$ cm. Then measure angle $BAC$.',
      steps: [
        {text: 'Draw the longest side first, with a ruler, as the base.', tex: 'AB = 8 \\text{ cm}'},
        {text: '$C$ must be $6$ cm from $A$, and every point on an arc of radius $6$ cm centred at $A$ is exactly that far. So draw that arc above $AB$.'},
        {text: '$C$ must also be $5$ cm from $B$: draw an arc of radius $5$ cm centred at $B$, crossing the first arc.'},
        {text: 'The crossing point is $6$ cm from $A$ and $5$ cm from $B$: it is $C$. Join $AC$ and $BC$, and leave the arcs showing.'},
        {text: 'Put the protractor’s centre on $A$, zero line along $AB$, and read where $AC$ crosses the scale.', tex: '\\angle BAC \\approx 39^\\circ'},
        {text: 'Sense check: angle $BAC$ is opposite the shortest side, $BC$, so it should be the smallest angle. It is.'}
      ],
      answer: 'Angle $BAC \\approx 39^\\circ$ (a careful drawing gives $38^\\circ$ to $40^\\circ$)'
    },
    {
      title: 'Exam-style: a rhombus from two triangles',
      level: 3,
      question: 'Using a ruler and compasses only, construct a rhombus $ABCD$ with sides of $5$ cm and diagonal $AC = 8$ cm. Measure the length of the other diagonal, $BD$.',
      steps: [
        {text: 'A rhombus is two isosceles triangles sharing a diagonal, so start with the diagonal you know.', tex: 'AC = 8 \\text{ cm}'},
        {text: '$B$ is $5$ cm from both $A$ and $C$: draw arcs of radius $5$ cm centred at $A$ and at $C$, above the line. They cross at $B$.'},
        {text: 'Do the same below the line to find $D$. Join the points: four $5$ cm sides make a rhombus.'},
        {text: 'Measure $BD$ with a ruler.', tex: 'BD = 6 \\text{ cm}'},
        {text: 'Check: the diagonals are the rhombus’s lines of symmetry, so $BD$ should cross $AC$ at right angles, $4$ cm from $A$.'}
      ],
      answer: '$BD = 6$ cm'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'A kite has rotational symmetry of order $0$.',
      right: 'A kite has rotational symmetry of order $1$: it fits onto itself only once in a full turn, back where it started.',
      why: 'The order counts how many times the shape fits onto itself in one full turn, and the starting position always counts once (at $360^\\circ$). A shape with "no rotational symmetry" has order $1$, never $0$.'
    },
    {
      wrong: 'A rectangle has $4$ lines of symmetry: two through the middle and the two diagonals.',
      right: 'A rectangle that is not a square has $2$ lines of symmetry, through the midpoints of opposite sides.',
      why: 'Fold a $6$ cm by $2$ cm rectangle along a diagonal: the top half sticks out past the edge and leaves a corner uncovered. Only in a square do the diagonals work.'
    },
    {
      wrong: 'To construct $PQR$ with $PQ = 7$ cm, $PR = 5$ cm and $QR = 4$ cm: draw $PQ$, then an arc of radius $4$ cm centred at $P$ and an arc of radius $5$ cm centred at $Q$.',
      right: 'The arc centred at $P$ has radius $PR = 5$ cm, and the arc centred at $Q$ has radius $QR = 4$ cm.',
      why: 'Every point on an arc is the radius away from its **centre**. $R$ must be $5$ cm from $P$, so the $5$ cm arc goes round $P$. Swap the radii and you construct a different triangle, with $PR = 4$ cm.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'How many lines of symmetry does this regular hexagon have?',
      figure: {view: [-2.7, 2.7, -2.3, 2.3], equal: true, items: [{poly: ngon(6, 2, 0), ...BF}]},
      answer: {type: 'number', value: 6},
      hint: 'Some fold lines go through two opposite corners; others go through the midpoints of two opposite sides. Count both kinds.',
      solution: ['$3$ lines join opposite corners.', '$3$ lines join the midpoints of opposite sides.', '$3 + 3 = 6$ lines of symmetry. (A regular polygon with $n$ sides has $n$ lines of symmetry.)']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Write down the order of rotational symmetry of this parallelogram.',
      figure: shapeFig(QUADS.parallelogram.pts),
      answer: {type: 'number', value: 2},
      hint: 'Picture a tracing turned about the centre. How many times does it fit in one full turn, counting the finish once?',
      solution: ['It fits after a half turn ($180^\\circ$).', 'It fits again after a full turn ($360^\\circ$), back at the start.', 'So the order of rotational symmetry is $2$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'How many lines of symmetry does this parallelogram have?',
      figure: shapeFig([[0, 0], [4.2, 0], [3.2, 2.4], [-1, 2.4]]),
      answer: {type: 'number', value: 0},
      hint: 'Try every possible fold, including the two diagonals. Does one half land exactly on the other?',
      solution: ['A fold through the midpoints of opposite sides puts the slanted sides in the wrong places.', 'A fold along a diagonal does not work either: the corners do not land on each other.', 'So this parallelogram has $0$ lines of symmetry, even though it has rotational symmetry of order $2$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Which quadrilateral has exactly two lines of symmetry and rotational symmetry of order $2$, but does **not** have four right angles?',
      answer: {type: 'mcq', choices: ['Rhombus', 'Rectangle', 'Parallelogram', 'Kite'], correct: 0,
        why: {1: 'A rectangle does have two lines of symmetry and order $2$, but all four of its angles are right angles.',
          2: 'A parallelogram has order $2$ but **no** lines of symmetry: its diagonals are not mirror lines.',
          3: 'A kite has only one line of symmetry, and rotational symmetry of order $1$.'}},
      hint: 'For each shape, count the lines of symmetry first. Then look at the angles.',
      solution: ['Two lines of symmetry and order $2$: a rectangle or a rhombus (a square has $4$ of each).', 'A rectangle has four right angles; a rhombus that is not a square does not.', 'So the answer is the rhombus. Its lines of symmetry are its diagonals.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'You are constructing triangle $PQR$ with $PQ = 7$ cm, $QR = 4$ cm and $PR = 6$ cm. You have drawn $PQ$ with a ruler. What radius should you set your compasses to for the arc centred at $P$?',
      answer: {type: 'number', value: 6, unit: 'cm'},
      hint: 'Every point on the arc centred at $P$ is the same distance from $P$. How far from $P$ must $R$ be?',
      solution: ['$R$ must be $PR = 6$ cm from $P$.', 'So the arc centred at $P$ has radius $6$ cm. (The arc centred at $Q$ has radius $QR = 4$ cm, and $R$ is where the arcs cross.)']
    },
    {
      id: 'q7', level: 1, calc: false,
      prompt: 'Write down the order of rotational symmetry of this kite.',
      figure: shapeFig(QUADS.kite.pts, 90),
      answer: {type: 'number', value: 1},
      hint: 'Turn a tracing through a full turn. How many times does it fit onto the kite, counting the finish once?',
      solution: ['A kite fits onto itself only when the tracing is back where it started, after a full turn.', 'That counts once, so the order is $1$ (not $0$).']
    },
    {
      id: 'q8', level: 1, calc: false,
      prompt: 'How many edges does a triangular prism have?',
      figure: {view: [-0.8, 5.4, -0.7, 3.6], equal: true, items: [
        {poly: [[0, 0], [3, 0], [1.5, 2]], ...BF},
        {seg: [[3, 0], [4.6, 1]], ...W}, {seg: [[1.5, 2], [3.1, 3]], ...W}, {seg: [[4.6, 1], [3.1, 3]], ...W},
        {seg: [[0, 0], [1.6, 1]], ...MD}, {seg: [[1.6, 1], [4.6, 1]], ...MD},
        {seg: [[1.6, 1], [3.1, 3]], ...MD}]},
      answer: {type: 'number', value: 9},
      hint: 'Count the edges round each triangular end, then the edges that join the two ends.',
      solution: ['Each triangular end has $3$ edges: $3 + 3 = 6$.', '$3$ more edges join the corners of the two ends.', '$6 + 3 = 9$ edges. (It also has $5$ faces and $6$ vertices.)']
    },
    {
      id: 'q9', level: 1, calc: false,
      prompt: 'A quadrilateral has exactly one pair of parallel sides. What is its special name?',
      answer: {type: 'text', accept: ['trapezium', 'a trapezium']},
      hint: 'It is not a parallelogram: a parallelogram has two pairs of parallel sides.',
      solution: ['A quadrilateral with exactly one pair of parallel sides is a **trapezium**.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Write down the order of rotational symmetry of this pattern of four triangles.',
      figure: {view: [-3, 3, -3, 3], equal: true, items: [0, 90, 180, 270].map(d => ({poly: rot([[0, 0], [2.4, 0], [2.4, 1.2]], d), ...BF}))},
      answer: {type: 'number', value: 4},
      hint: 'Follow one triangle as you turn the pattern about its centre. After how much of a turn does the pattern first look the same?',
      solution: ['The pattern first looks the same after a quarter turn, $90^\\circ$.', '$360^\\circ \\div 90^\\circ = 4$, so it fits $4$ times in a full turn: order $4$.', 'It has **no** lines of symmetry: a shape can have rotational symmetry without line symmetry.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'An isosceles triangle has an angle of $44^\\circ$ between its two equal sides. Find the size of each of the other two angles.',
      answer: {type: 'number', value: 68, unit: '°'},
      hint: 'The line of symmetry shows that the other two angles are equal. The three angles add up to $180^\\circ$.',
      solution: ['The two base angles share $180^\\circ - 44^\\circ = 136^\\circ$.', 'They are equal, so each is $136^\\circ \\div 2 = 68^\\circ$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Can you construct a triangle with sides of $3$ cm, $4$ cm and $8$ cm?',
      answer: {type: 'mcq', choices: ['No: $3 + 4 = 7$, which is less than $8$, so the arcs never meet.', 'Yes: any three lengths make a triangle.',
        'Yes: draw the $8$ cm side first, and the other two arcs will cross.', 'No: $3^2 + 4^2$ does not equal $8^2$.'], correct: 0,
      why: {1: 'Draw an $8$ cm base: arcs of radius $3$ cm and $4$ cm reach only $3 + 4 = 7$ cm along it, so they cannot meet.',
        2: 'Starting with the longest side is right, but the arcs reach only $3$ cm and $4$ cm from the ends, $7$ cm in total: short of $8$ cm.',
        3: 'That is the test for a **right angle**. A triangle does not need one: $3$, $4$ and $6$ make a triangle even though $9 + 16 \\ne 36$.'}},
      hint: 'Draw the $8$ cm side in your head and picture the two arcs from its ends. Can they reach each other?',
      solution: ['Draw the $8$ cm side. The arcs from its ends have radii $3$ cm and $4$ cm.', 'Together they reach only $3 + 4 = 7$ cm, less than $8$ cm, so they never cross.', 'No triangle is possible: the two shorter sides must add up to **more** than the longest side.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'Which of the four nets, numbered 1 to 4, folds up to make a cube?',
      figure: cubeNets(),
      answer: {type: 'mcq', choices: ['Net 3', 'Net 1', 'Net 2', 'Net 4'], correct: 0,
        why: {1: 'Net 1 is a $2$ by $3$ block: folded, squares overlap and gaps are left. Not every six joined squares make a cube.',
          2: 'Net 2 has five squares in a row. Four in a row wrap all the way round, so the fifth lands on the first.',
          3: 'In net 4 both extra squares are on the same side of the row. Both fold up to the top, so they overlap and there is no bottom.'}},
      hint: 'A row of four squares wraps round four sides of a cube. Then you need one square on each side of that row.',
      solution: ['In net 3, the row of four folds round to make four sides.', 'The squares above and below the row fold over to make the top and the bottom: no overlaps, no gaps.']
    },
    {
      id: 'q15', level: 2, calc: false,
      prompt: 'The diagram shows the net of a cuboid with edges of $6$ cm, $3$ cm and $2$ cm. Find the volume of the cuboid.',
      figure: cuboidNet(6, 3, 2),
      answer: {type: 'number', value: 36, unit: 'cm³'},
      hint: 'Read the length, width and height of the cuboid from the net. Each one appears on more than one face.',
      solution: ['When the net is folded, the cuboid is $6$ cm long, $3$ cm wide and $2$ cm high.', 'Volume $= 6 \\times 3 \\times 2 = 36$ cm³']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Ana wants to construct a triangle with sides of $6$ cm, $9$ cm and $x$ cm, where $x$ is a whole number. Find the largest possible value of $x$.',
      answer: {type: 'number', value: 14},
      hint: 'Picture $x$ as the longest side, drawn as the base. The arcs from its two ends must be able to reach each other.',
      solution: ['If $x$ is the longest side, the other two sides must add up to more than $x$: $x < 6 + 9 = 15$.', '$x$ is a whole number, so the largest value is $x = 14$.', 'At $x = 15$ the arcs would only just touch on the base, making a flat "triangle".']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'In quadrilateral $ABCD$, the diagonal $AC$ is a line of symmetry. Angle $BAD = 80^\\circ$ and angle $ABC = 115^\\circ$. Find angle $BCD$.',
      figure: kiteAnglesFig(80, 50, {A: '$80^\\circ$', B: '$115^\\circ$', C: 'unknown'}),
      answer: {type: 'number', value: 50, unit: '°'},
      hint: 'Use the line of symmetry to find angle $ADC$ first. The angles of a quadrilateral add up to $360^\\circ$.',
      solution: ['$AC$ is a line of symmetry, so angle $ADC$ = angle $ABC = 115^\\circ$.', 'Angle $BCD = 360^\\circ - 80^\\circ - 115^\\circ - 115^\\circ = 50^\\circ$']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Mia constructs a rhombus $PQRS$ by drawing two triangles. All four sides are $6$ cm, and the diagonal $QS$ is also $6$ cm. Find angle $PQR$.',
      figure: {view: [-1.2, 6.6, -1.1, 4.1], equal: true, items: [
        {poly: [[0, 0], [3.6, 0], [5.4, 3.118], [1.8, 3.118]], ...BF}, {seg: [[3.6, 0], [1.8, 3.118]], ...YD},
        ...ticks([0, 0], [3.6, 0]), ...ticks([3.6, 0], [5.4, 3.118]), ...ticks([5.4, 3.118], [1.8, 3.118]), ...ticks([1.8, 3.118], [0, 0]),
        {point: [0, 0], label: '$P$', anchor: 'sw', ...W}, {point: [3.6, 0], label: '$Q$', anchor: 'se', ...W},
        {point: [5.4, 3.118], label: '$R$', anchor: 'ne', ...W}, {point: [1.8, 3.118], label: '$S$', anchor: 'nw', ...W},
        {label: [1.1, 0], text: '$6$ cm', anchor: 's'}, {label: [2.95, 1.13], text: '$6$ cm', anchor: 'e'}]},
      answer: {type: 'number', value: 120, unit: '°'},
      hint: 'Look at the two triangles on either side of $QS$. What kind of triangle has all three sides equal?',
      solution: ['Triangle $PQS$ has $PQ = PS = QS = 6$ cm, so it is equilateral: angle $PQS = 60^\\circ$.', 'Triangle $QRS$ also has three $6$ cm sides, so angle $SQR = 60^\\circ$.', 'Angle $PQR = 60^\\circ + 60^\\circ = 120^\\circ$']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'Using a ruler and compasses only, construct triangle $ABC$ with $AB = 9$ cm, $AC = 7$ cm and $BC = 5$ cm, leaving in your construction arcs. Then measure angle $ABC$ with a protractor, to the nearest degree.',
      answer: {type: 'number', value: 51, tol: 2, unit: '°'},
      hint: 'Draw $AB$ first. The arc centred at $A$ uses the length of $AC$; the arc centred at $B$ uses the length of $BC$.',
      solution: ['Draw $AB = 9$ cm. Arc of radius $7$ cm centred at $A$ (as $AC = 7$ cm), arc of radius $5$ cm centred at $B$ (as $BC = 5$ cm). They cross at $C$.', 'Join $AC$ and $BC$, then measure the angle at $B$: about $51^\\circ$ ($49^\\circ$ to $53^\\circ$ shows a careful construction).']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Lines of symmetry or rotational order of a regular polygon, with or without a picture
      id: 'g-regular', level: 1,
      make(r) {
        const n = r.pick([3, 4, 5, 6, 8, 10]), name = POLY_NAME[n], ask = r.pick(['lines', 'order']), pic = r.chance(0.6);
        const what = pic ? `this ${name}` : `${article(name)} ${name}`;
        const lines = n % 2 ? `Each line joins a corner to the midpoint of the opposite side: $${n}$ lines of symmetry.`
          : `$${n / 2}$ lines join opposite corners and $${n / 2}$ join the midpoints of opposite sides: $${n}$ lines of symmetry.`;
        return {
          level: 1, calc: false,
          prompt: ask === 'lines' ? `How many lines of symmetry does ${what} have?` : `Write down the order of rotational symmetry of ${what}.`,
          ...(pic ? {figure: polyFig(n)} : {}),
          answer: {type: 'number', value: n},
          hint: ask === 'lines' ? 'Every line of symmetry passes through the centre, and through a corner or the midpoint of a side. Count the sides first.'
            : 'Picture a tracing turned about the centre. How many times does it fit in one full turn, counting the finish once?',
          solution: ask === 'lines' ? [`${cap(article(name))} ${name} has $${n}$ equal sides and $${n}$ equal angles.`, lines]
            : [`It fits onto itself after every turn of $360^\\circ \\div ${n} = ${360 / n}^\\circ$.`, `That is $${n}$ fits in one full turn, so the order of rotational symmetry is $${n}$.`]
        };
      }
    },
    {
      // Lines of symmetry or rotational order of a special quadrilateral (sometimes turned, sometimes in words)
      id: 'g-quad', level: 1,
      make(r) {
        const kind = r.pick(Object.keys(QUADS)), Q = QUADS[kind], ask = r.pick(['lines', 'order']), pic = r.chance(0.7);
        const what = pic ? `this ${kind}` : `${article(kind)} ${kind}`;
        return {
          level: 1, calc: false,
          prompt: ask === 'lines' ? `How many lines of symmetry does ${what} have?` : `Write down the order of rotational symmetry of ${what}.`,
          ...(pic ? {figure: shapeFig(Q.pts, r.pick([0, 0, 15, -20, 90]))} : {}),
          answer: {type: 'number', value: ask === 'lines' ? Q.lines : Q.order},
          hint: ask === 'lines' ? 'Imagine folding it. Which folds make one half land exactly on the other? Check the diagonals carefully.'
            : 'Picture a tracing turned about the centre. How many times does it fit in one full turn, counting the finish once?',
          solution: ask === 'lines' ? Q.whyLines : Q.whyOrder
        };
      }
    },
    {
      // Which radius goes round which end when constructing a triangle from three sides
      id: 'g-radius', level: 1,
      make(r) {
        const [A, B, C] = r.pick([['A', 'B', 'C'], ['P', 'Q', 'R'], ['X', 'Y', 'Z'], ['D', 'E', 'F'], ['L', 'M', 'N']]);
        const base = r.int(7, 11), ac = r.int(4, base - 1);
        let bc = r.int(3, base - 1);
        while (bc === ac || ac + bc <= base) bc = bc < base - 1 ? bc + 1 : 3;
        const atA = r.chance(0.5), X = atA ? A : B, Y = atA ? B : A;
        const want = atA ? ac : bc, other = atA ? bc : ac, XC = atA ? `${A}${C}` : `${B}${C}`, YC = atA ? `${B}${C}` : `${A}${C}`;
        const sides = r.shuffle([`$${A}${B} = ${base}$ cm`, `$${B}${C} = ${bc}$ cm`, `$${A}${C} = ${ac}$ cm`]);
        return {
          level: 1, calc: false,
          prompt: `You are constructing triangle $${A}${B}${C}$ with ${sides[0]}, ${sides[1]} and ${sides[2]}. You have drawn $${A}${B}$ with a ruler. What radius should you set your compasses to for the arc centred at $${X}$?`,
          answer: {type: 'number', value: want, unit: 'cm'},
          hint: `Every point on that arc is the same distance from $${X}$. How far from $${X}$ must $${C}$ be?`,
          solution: [`$${C}$ must be $${XC} = ${want}$ cm from $${X}$.`,
            `So the arc centred at $${X}$ has radius $${want}$ cm. (The arc centred at $${Y}$ has radius $${YC} = ${other}$ cm, and $${C}$ is where the two arcs cross.)`]
        };
      }
    },
    {
      // Largest or smallest whole-number third side so that the triangle can be constructed
      id: 'g-third-side', level: 2,
      make(r) {
        const small = r.int(3, 9), big = small + r.int(2, 7);
        const [a, b] = r.shuffle([small, big]);
        const ask = r.pick(['largest', 'smallest']), who = r.pick(['Ana', 'Ravi', 'Mei', 'Tom', 'Zara', 'Omar']);
        const val = ask === 'largest' ? a + b - 1 : big - small + 1;
        return {
          level: 2, calc: false,
          prompt: `${who} wants to construct a triangle with sides of $${a}$ cm, $${b}$ cm and $x$ cm, where $x$ is a whole number. Find the ${ask} possible value of $x$.`,
          answer: {type: 'number', value: val},
          hint: ask === 'largest' ? 'Picture $x$ as the longest side, drawn as the base. The arcs from its two ends must be able to reach each other.'
            : 'Picture the longest given side as the base. The arc of radius $x$ and the arc for the other given side must reach each other across it.',
          solution: ask === 'largest'
            ? [`If $x$ is the longest side, the other two sides must add up to more than $x$: $x < ${a} + ${b} = ${a + b}$.`, `The largest whole number less than $${a + b}$ is $${val}$, so $x = ${val}$.`]
            : [`The longest side is $${big}$ cm, so $x + ${small}$ must be more than $${big}$: $x > ${big} - ${small} = ${big - small}$.`, `The smallest whole number greater than $${big - small}$ is $${val}$, so $x = ${val}$.`]
        };
      }
    },
    {
      // Order of rotational symmetry and the smallest angle of turn, both ways round
      id: 'g-turn', level: 2,
      make(r) {
        if (r.chance(0.6)) {
          const th = r.pick([
            {n: [3, 4, 5, 6], s: n => `A ceiling fan has $${n}$ identical blades, equally spaced round its centre.`},
            {n: [5, 6, 8, 10, 12], s: n => `A wheel has $${n}$ identical spokes, equally spaced.`},
            {n: [5, 6, 8], s: n => `A star-shaped badge has $${n}$ identical points, equally spaced.`},
            {n: [4, 5, 6, 8, 9], s: n => `A flower pattern has $${n}$ identical petals, equally spaced round its centre.`}]);
          const n = r.pick(th.n), ang = 360 / n;
          return {
            level: 2, calc: false,
            prompt: `${th.s(n)} What is the smallest angle it can be turned through, about its centre, so that it looks exactly the same?`,
            answer: {type: 'number', value: ang, unit: '°'},
            hint: 'It fits once for each identical part in a full turn, and those turns are all the same size.',
            solution: [`It has rotational symmetry of order $${n}$: it fits $${n}$ times in one full turn.`, `Smallest turn $= 360^\\circ \\div ${n} = ${ang}^\\circ$`]
          };
        }
        const n = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), ang = 360 / n, thing = r.pick(['A logo', 'A tile pattern', 'A shape', 'A window design']);
        return {
          level: 2, calc: false,
          prompt: `${thing} looks exactly the same again after it is turned through $${ang}^\\circ$ about its centre, but not after any smaller turn. Write down its order of rotational symmetry.`,
          answer: {type: 'number', value: n},
          hint: 'How many turns of that size make one full turn?',
          solution: ['One full turn is $360^\\circ$.', `$360^\\circ \\div ${ang}^\\circ = ${n}$, so it fits $${n}$ times in a full turn: order $${n}$.`]
        };
      }
    },
    {
      // Volume or surface area from the net of a cuboid
      id: 'g-net', level: 2,
      make(r) {
        let L = r.int(5, 9), H = r.int(1, 4);
        const W = r.int(3, 5);
        if (H === W) H = W - 1;
        if (L === W) L++;
        const vol = r.chance(0.5), V = L * W * H, S = 2 * (L * W + L * H + W * H);
        return {
          level: 2, calc: false,
          prompt: `The diagram shows the net of a cuboid with edges of $${L}$ cm, $${W}$ cm and $${H}$ cm. Find the ${vol ? 'volume' : 'total surface area'} of the cuboid.`,
          figure: cuboidNet(L, W, H),
          answer: {type: 'number', value: vol ? V : S, unit: vol ? 'cm³' : 'cm²'},
          hint: vol ? 'Folded up, the net makes a cuboid: which edge is the length, which the width and which the height? Multiply them.'
            : 'Add the areas of all six rectangles in the net. They come in three matching pairs.',
          solution: vol ? [`Folded up, the cuboid is $${L}$ cm long, $${W}$ cm wide and $${H}$ cm high.`, `Volume $= ${L} \\times ${W} \\times ${H} = ${V}$ cm³`]
            : [`The net has two rectangles of each size: $${L} \\times ${W} = ${L * W}$, $${L} \\times ${H} = ${L * H}$ and $${W} \\times ${H} = ${W * H}$ (cm²).`,
              `Surface area $= 2 \\times (${L * W} + ${L * H} + ${W * H}) = 2 \\times ${L * W + L * H + W * H} = ${S}$ cm²`]
        };
      }
    },
    {
      // Kites: use the line of symmetry to find a missing angle or side (exam style)
      id: 'g-kite', level: 3,
      make(r) {
        const kind = r.pick(['angleC', 'angleB', 'side']);
        if (kind === 'side') {
          const p = r.int(3, 8), q = p + r.int(2, 7), P = 2 * (p + q);
          return {
            level: 3, calc: false,
            prompt: `$ABCD$ is a kite, and the diagonal $AC$ is its line of symmetry. $AB = ${p}$ cm and the perimeter of the kite is $${P}$ cm. Find the length of $BC$.`,
            figure: kiteSidesFig(p),
            answer: {type: 'number', value: q, unit: 'cm'},
            hint: 'The line of symmetry tells you which sides are equal. The perimeter is then two short sides plus two long sides.',
            solution: [`$AC$ is a line of symmetry, so $AD = AB = ${p}$ cm and $CD = BC$.`, `$2 \\times ${p} + 2 \\times BC = ${P}$, so $2 \\times BC = ${P} - ${2 * p} = ${2 * q}$.`, `$BC = ${q}$ cm`]
          };
        }
        const al = r.pick([40, 50, 60, 70, 80, 90, 100, 110]);
        let ga = r.pick([30, 40, 50, 60, 70, 80, 90, 100]);
        while (ga === al) ga = ga === 100 ? 30 : ga + 10;
        const be = (360 - al - ga) / 2;
        if (kind === 'angleC') {
          return {
            level: 3, calc: false,
            prompt: `In quadrilateral $ABCD$, the diagonal $AC$ is a line of symmetry. Angle $BAD = ${al}^\\circ$ and angle $ABC = ${be}^\\circ$. Find angle $BCD$.`,
            figure: kiteAnglesFig(al, ga, {A: `$${al}^\\circ$`, B: `$${be}^\\circ$`, C: 'unknown'}),
            answer: {type: 'number', value: ga, unit: '°'},
            hint: 'Use the line of symmetry to find angle $ADC$ first. The angles of a quadrilateral add up to a full turn.',
            solution: [`$AC$ is a line of symmetry, so angle $ADC$ = angle $ABC = ${be}^\\circ$.`, `Angle $BCD = 360^\\circ - ${al}^\\circ - ${be}^\\circ - ${be}^\\circ = ${ga}^\\circ$`]
          };
        }
        return {
          level: 3, calc: false,
          prompt: `In kite $ABCD$, the diagonal $AC$ is the line of symmetry. Angle $BAD = ${al}^\\circ$ and angle $BCD = ${ga}^\\circ$. Find angle $ABC$.`,
          figure: kiteAnglesFig(al, ga, {A: `$${al}^\\circ$`, B: 'unknown', C: `$${ga}^\\circ$`}),
          answer: {type: 'number', value: be, unit: '°'},
          hint: 'The line of symmetry makes angle $ABC$ equal to another angle. The angles of a quadrilateral add up to a full turn.',
          solution: ['$AC$ is a line of symmetry, so angle $ABC$ = angle $ADC$.', `These two equal angles share $360^\\circ - ${al}^\\circ - ${ga}^\\circ = ${360 - al - ga}^\\circ$.`, `Angle $ABC = ${360 - al - ga}^\\circ \\div 2 = ${be}^\\circ$`]
        };
      }
    },
    {
      // From lines of symmetry (or rotational order) of a regular polygon to its angles
      id: 'g-polygon-angle', level: 3,
      make(r) {
        const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 36]), ext = 360 / n, int = 180 - ext;
        const byLines = r.chance(0.5), ask = r.pick(['interior', 'exterior']);
        const given = byLines ? `$${n}$ lines of symmetry` : `rotational symmetry of order $${n}$`;
        return {
          level: 3, calc: false,
          prompt: `A regular polygon has ${given}. Find the size of one of its ${ask} angles.`,
          answer: {type: 'number', value: ask === 'interior' ? int : ext, unit: '°'},
          hint: `A regular polygon has as many sides as ${byLines ? 'lines of symmetry' : 'its order of rotational symmetry'}. Its exterior angles add up to a full turn.`,
          solution: [`A regular polygon with ${given} has $${n}$ sides.`, `Each exterior angle $= 360^\\circ \\div ${n} = ${ext}^\\circ$.`,
            ...(ask === 'interior' ? [`Each interior angle $= 180^\\circ - ${ext}^\\circ = ${int}^\\circ$.`] : [])]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: shapes blue; lines of symmetry and fold flaps yellow (a wrong fold pink); turning tracings
  // orange with a yellow ring marking one corner; construction arcs green (first) and pink (second).
  // Tracings are param outlines turned by params.a (degrees), so they rotate rigidly.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-3, 3, -2.3, 5.3], equal: true},
        beats: [
          {say: 'Fold a kite along its long diagonal. The left half lands exactly on the right: that fold is a line of symmetry.',
            do: [{title: 'Shapes and symmetry'},
              {draw: [{poly: [KA, KB, KC, KD], ...BF}, {seg: [[0, 5], [0, -2]], id: 'm', ...YD},
                {poly: [KA, KD, KC], id: 'flap', color: 'yellow', fill: true}]},
              {animate: {id: 'flap', to: {poly: [KA, KB, KC]}, dur: 1.6}, at: 1.6},
              {text: 'A **line of symmetry** folds a shape exactly onto itself.'}]},
          {say: 'So the short sides are equal, the long sides are equal, and the angles either side of the fold are equal.',
            do: [{fade: 'flap'},
              {draw: [...ticks(KA, KB, 1, 0.28), ...ticks(KA, KD, 1, 0.28), ...ticks(KC, KB, 2, 0.28), ...ticks(KC, KD, 2, 0.28)]},
              {draw: [{angle: [KA, KB, KC], color: 'pink'}, {angle: [KC, KD, KA], color: 'pink'}]},
              {text: 'Symmetry shows which sides and angles are **equal**.'}]},
          {say: 'In this video: line symmetry, rotational symmetry, and constructing a triangle with a ruler and compasses.',
            do: [{list: ['Line symmetry', 'Rotational symmetry', 'Constructing a triangle']}]}
        ]
      },
      {
        chapter: 'Line symmetry',
        layout: 'split',
        figure: {view: [-1, 6, -2, 4.4], equal: true},
        beats: [
          {say: 'Here is a rectangle that is not a square. Where can you fold it so that the halves match?',
            do: [{title: 'Line symmetry'}, {draw: {poly: [[0, 0], [5, 0], [5, 3], [0, 3]], ...BF}},
              {text: 'Where can you fold it so the halves match?'}]},
          {say: 'Top to bottom works, and so does left to right. That makes two lines of symmetry.',
            do: [{draw: [{seg: [[-0.6, 1.5], [5.6, 1.5]], ...YD}, {seg: [[2.5, -0.6], [2.5, 3.6]], ...YD}]},
              {text: 'Across the middle, both ways: **2** lines.'}]},
          {say: 'What about a diagonal? Many students count it. Let’s fold along it and see.',
            do: [{draw: {seg: [[0, 0], [5, 3]], id: 'diag', color: 'pink', dashed: true}},
              {draw: {poly: [[0, 0], [5, 3], [0, 3]], id: 'rflap', color: 'pink', fill: true}}]},
          {say: 'It sticks out and misses a corner. The halves don’t match, so a diagonal is not a line of symmetry.',
            do: [{animate: {id: 'rflap', to: {poly: [[0, 0], [5, 3], [2.647, -1.412]]}, dur: 1.8}},
              {math: '\\text{diagonal} = \\text{line of symmetry}', id: 'w', note: 'wrong'}, {strike: 'w'}]},
          {say: 'So a rectangle has two lines of symmetry. In a square the diagonals work too, so a square has four.',
            do: [{fade: 'rflap'}, {fade: 'diag'}, {text: 'Rectangle: **2** lines. Square: **4** (the diagonals work too).', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Rotational symmetry',
        layout: 'split',
        figure: {view: [-3.4, 3.4, -3.3, 3.3], equal: true},
        beats: [
          {say: 'Now turn a shape instead. Trace the rectangle, pin the tracing at its centre, and rotate it.',
            do: [{title: 'Rotational symmetry'},
              {draw: [{poly: RECT_C, ...BF}, {point: [0, 0], ...W}]},
              {draw: [tracing(turned(`2.5*${SQX}`, `1.5*${SQY}`), 'tr'), tracing(ring(1.9, 0.9), 'dot', 'yellow')]},
              {text: 'Turn a tracing about the centre. Count the **fits**.'}]},
          {say: 'A quarter turn: no fit. The rectangle is lying down, but the tracing is standing up.',
            do: [{animate: {id: 'tr', to: {params: {a: 90}}, dur: 2.2}, at: 0.2}, {animate: {id: 'dot', to: {params: {a: 90}}, dur: 2.2}, at: 0.2},
              {text: '$90^\\circ$: no fit', tone: 'warn'}]},
          {say: 'A half turn: it fits exactly. That’s one match.',
            do: [{animate: {id: 'tr', to: {params: {a: 180}}, dur: 2.2}, at: 0.2}, {animate: {id: 'dot', to: {params: {a: 180}}, dur: 2.2}, at: 0.2},
              {text: '$180^\\circ$: fits (match $1$)', tone: 'good'}]},
          {say: 'Three quarters: no fit. A full turn: it fits again, back at the start. Two matches.',
            do: [{animate: {id: 'tr', to: {params: {a: 360}}, dur: 3.6}, at: 0.2}, {animate: {id: 'dot', to: {params: {a: 360}}, dur: 3.6}, at: 0.2},
              {text: '$360^\\circ$: fits (match $2$)', tone: 'good'}]},
          {say: 'The number of fits in a full turn is the order of rotational symmetry. A rectangle has order two.',
            do: [{math: '\\text{order of rotational symmetry} = 2', id: 'ord'}, {box: 'ord'}]},
          {say: 'Now a kite. Turn its tracing all the way round.',
            do: [{clear: 'figure'},
              {draw: [{poly: KITE_R, ...BF},
                tracing(turned(`1.6*${CX}`, `2.1*${SY} - 0.7*sin(t)^2`), 'kt'), tracing(ring(0.5, -1.2), 'kd', 'yellow')]},
              {animate: {id: 'kt', to: {params: {a: 360}}, dur: 4}, at: 2.1}, {animate: {id: 'kd', to: {params: {a: 360}}, dur: 4}, at: 2.1}]},
          {say: 'It only fits back where it started. That counts once, so a kite has order one, not zero.',
            do: [{math: '\\text{kite: order } 0', id: 'k0', note: 'wrong'}, {strike: 'k0'}, {math: '\\text{kite: order } 1', id: 'k1'}, {box: 'k1'}]}
        ]
      },
      {
        chapter: 'Regular polygons',
        layout: 'split',
        figure: {view: [-3.2, 3.2, -3, 3], equal: true},
        beats: [
          {say: 'A regular polygon has all its sides equal and all its angles equal, like this regular hexagon.',
            do: [{title: 'Regular polygons'}, {draw: {poly: HEX, ...BF}},
              {text: '**Regular**: all sides equal, all angles equal.'}]},
          {say: 'Three lines of symmetry join opposite corners, and three join the midpoints of opposite sides. Six lines.',
            do: [{draw: hexLines.slice(0, 3)}, {draw: hexLines.slice(3)}, {math: '\\text{lines of symmetry} = 6', id: 'l6'}]},
          {say: 'Its tracing fits after every sixty degrees: six times in a full turn. So its order is six too.',
            do: [{draw: tracing(turned(`${HEXR}*cos(t)`, `${HEXR}*sin(t)`), 'ht')},
              {animate: {id: 'ht', to: {params: {a: 60}}, dur: 2}, at: 1.4}, {math: '\\text{order} = 6', id: 'o6'}]},
          {say: 'Every regular polygon works like this. With n sides, it has n lines of symmetry and order n.',
            do: [{math: 'n \\text{ sides: } n \\text{ lines, order } n', id: 'rule'}, {box: 'rule'}]},
          {say: 'Your turn. How many lines of symmetry does a regular pentagon have? And what is its order?',
            do: [{clear: 'all'}, {draw: {poly: PENT, ...BF}}, {text: 'A regular **pentagon**: $5$ equal sides.'},
              {try: 'Lines of symmetry? Order of rotational symmetry?', seconds: 7}]},
          {say: 'Five lines, order five. With an odd number of sides, each line joins a corner to the middle of the opposite side.',
            do: [{draw: pentLines}, {answer: '$5$ lines of symmetry, rotational order $5$'}]}
        ]
      },
      {
        chapter: 'Symmetry gives properties',
        layout: 'split',
        figure: {view: [-2.8, 2.8, -1, 5.2], equal: true},
        beats: [
          {say: 'Symmetry explains properties. An isosceles triangle has two equal sides, and one line of symmetry down the middle.',
            do: [{title: 'Isosceles triangles'},
              {draw: [{poly: [TA, TB, TC], ...BF}, ...ticks(TA, TB, 1, 0.28), ...ticks(TA, TC, 1, 0.28)]},
              {draw: {seg: [[0, 5], [0, -0.6]], id: 'tm', ...YD}},
              {text: 'Two equal sides: **one** line of symmetry.'}]},
          {say: 'Fold along it, and each base angle lands exactly on the other.',
            do: [{draw: {poly: [TA, TB, [0, 0]], id: 'tf', color: 'yellow', fill: true}},
              {animate: {id: 'tf', to: {poly: [TA, TC, [0, 0]]}, dur: 1.6}, at: 0.6}, {fade: 'tf', at: 2.6},
              {draw: [{angle: [TC, TB, TA], color: 'pink'}, {angle: [TA, TC, TB], color: 'pink'}], at: 2.7}]},
          {say: 'So the two base angles of an isosceles triangle are always equal.',
            do: [{fade: 'tm'}, {math: '\\text{base angles are equal}', id: 'eq'}, {box: 'eq'}]},
          {say: 'Your turn. The top angle of an isosceles triangle is forty degrees. Find each base angle.',
            do: [{clear: 'board'}, {draw: [{angle: [TB, TA, TC], color: 'pink'}, {label: [0, 2.3], text: '$40^\\circ$', color: 'pink'}]},
              {text: 'Isosceles triangle: the top angle is $40^\\circ$.'}, {try: 'Find each base angle.', seconds: 7}]},
          {say: 'One hundred and eighty minus forty is one hundred and forty. Shared equally: seventy degrees each.',
            do: [{answer: '$180^\\circ - 40^\\circ = 140^\\circ$, so each base angle is $70^\\circ$'},
              {draw: [{label: [-0.7, 0.6], text: '$70^\\circ$', color: 'pink'}, {label: [0.7, 0.6], text: '$70^\\circ$', color: 'pink'}]}]}
        ]
      },
      {
        chapter: 'Constructing a triangle',
        layout: 'split',
        figure: {view: [-0.9, 6.9, -1.1, 4.5], equal: true},
        beats: [
          {say: 'Let’s construct triangle A B C with sides six, five and four centimetres. First, draw the longest side, A B, with a ruler.',
            do: [{title: 'Constructing a triangle'}, {text: '$AB = 6$ cm, $AC = 5$ cm, $BC = 4$ cm'},
              {draw: [{seg: [CA, CB], ...W}, {point: CA, label: '$A$', anchor: 'sw', ...W}, {point: CB, label: '$B$', anchor: 'se', ...W},
                {label: [3, 0], text: '$6$ cm', anchor: 's'}]},
              {text: '1. Draw $AB = 6$ cm with a ruler.'}]},
          {say: 'Open the compasses to five centimetres, point on A, and draw an arc. Every point on it is five centimetres from A.',
            do: [{draw: {seg: [CA, [3.214, 3.83]], id: 'armA', color: 'green', dashed: true, label: '$5$ cm', anchor: 'se'}},
              {draw: {arc: [CA, 5, 38, 58], id: 'arcA', color: 'green'}}, {text: '2. Arc: centre $A$, radius $5$ cm.'}]},
          {say: 'Now four centimetres, point on B, and draw an arc that crosses the first one.',
            do: [{fade: 'armA'}, {draw: {seg: [CB, [4.31, 3.625]], id: 'armB', color: 'pink', dashed: true, label: '$4$ cm', anchor: 'sw'}},
              {draw: {arc: [CB, 4, 106, 128], id: 'arcB', color: 'pink'}}, {text: '3. Arc: centre $B$, radius $4$ cm.'}]},
          {say: 'The crossing point is C: five centimetres from A and four from B. Join it to A and to B.',
            do: [{fade: 'armB'},
              {draw: [{point: CC, label: '$C$', anchor: 'n', ...W}, {seg: [CA, CC], color: 'blue'}, {seg: [CB, CC], color: 'blue'},
                {label: mid(CA, CC), text: '$5$ cm', anchor: 'nw'}, {label: mid(CB, CC), text: '$4$ cm', anchor: 'ne'}]},
              {text: '4. Join $C$ to $A$ and to $B$.'}]},
          {say: 'Leave the arcs showing. They show your method, and they earn marks.',
            do: [{highlight: 'arcA'}, {highlight: 'arcB'}, {text: 'Leave the arcs showing.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'When the arcs miss',
        layout: 'split',
        figure: {view: [-0.9, 6.9, -1, 3.6], equal: true},
        beats: [
          {say: 'Can any three lengths make a triangle? Try two, three and six centimetres, with the six as the base.',
            do: [{title: 'When the arcs miss'}, {text: 'Sides $2$ cm, $3$ cm and $6$ cm?'},
              {draw: [{seg: [CA, CB], ...W}, {point: CA, label: '$A$', anchor: 'sw', ...W}, {point: CB, label: '$B$', anchor: 'se', ...W},
                {label: [4.6, 0], text: '$6$ cm', anchor: 's'}]}]},
          {say: 'Arcs of two from A and three from B never meet. There’s a gap, so there’s no triangle.',
            do: [{draw: {arc: [CA, 2, 0, 100], color: 'green'}}, {draw: {arc: [CB, 3, 80, 180], color: 'pink'}},
              {draw: {seg: [[2, 0], [3, 0]], color: 'yellow', label: 'gap', anchor: 'n'}}, {text: 'The arcs never meet: no triangle.', tone: 'warn'}]},
          {say: 'The two shorter sides must add up to more than the longest. Two plus three is only five.',
            do: [{math: '2 + 3 = 5 < 6', id: 'no', note: 'too short'},
              {text: 'The two shorter sides must add up to **more** than the longest.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1, 9, -3.9, 3.9], equal: true},
        beats: [
          {say: 'Exam style: construct a rhombus with sides of five centimetres and a diagonal of eight. Start with the diagonal, A C.',
            do: [{title: 'Exam-style'}, {text: 'Construct rhombus $ABCD$: sides $5$ cm, diagonal $AC = 8$ cm.'},
              {draw: [{seg: [[0, 0], [8, 0]], ...W}, {point: [0, 0], label: '$A$', anchor: 'w', ...W},
                {point: [8, 0], label: '$C$', anchor: 'e', ...W}, {label: [3, 0], text: '$8$ cm', anchor: 's'}]}]},
          {say: 'B is five centimetres from both A and C, so draw arcs of radius five from A and from C.',
            do: [{draw: [{arc: [[0, 0], 5, 24, 50], color: 'green'}, {arc: [[8, 0], 5, 130, 156], color: 'green'}]},
              {draw: {point: [4, 3], label: '$B$', anchor: 'n', ...W}},
              {text: 'Arcs of radius $5$ cm from $A$ and $C$ meet at $B$.'}]},
          {say: 'Do the same below the line to find D. Join the points: four equal sides make a rhombus.',
            do: [{draw: [{arc: [[0, 0], 5, -50, -24], color: 'pink'}, {arc: [[8, 0], 5, 204, 230], color: 'pink'}, {point: [4, -3], label: '$D$', anchor: 's', ...W}]},
              {draw: {poly: [[0, 0], [4, 3], [8, 0], [4, -3]], ...BF}},
              {text: 'Same below for $D$. Four $5$ cm sides: a rhombus.'}]},
          {say: 'Now measure the other diagonal, B D. It is six centimetres.',
            do: [{draw: {seg: [[4, 3], [4, -3]], ...YD, label: '$6$ cm', anchor: 'e', labelAt: 0.25}},
              {math: 'BD = 6 \\text{ cm}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Notice the symmetry. A rhombus’s diagonals are its lines of symmetry, so they cross at right angles and cut each other in half.',
            do: [{draw: [{angle: [[8, 0], [4, 0], [4, 3]], right: true, ...W},
              ...ticks([0, 0], [4, 0], 1, 0.3), ...ticks([4, 0], [8, 0], 1, 0.3), ...ticks([4, 3], [4, 0], 2, 0.3), ...ticks([4, 0], [4, -3], 2, 0.3)]},
              {text: 'Diagonals: at right angles, and cut in half.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.9, 6.9, -1.1, 4.5], equal: true},
        beats: [
          {say: 'To recap. A line of symmetry folds a shape onto itself. The order of rotational symmetry counts fits in a full turn, and is never zero.',
            do: [{title: 'Recap'},
              {draw: [{poly: [[0.5, 0.3], [5.5, 0.3], [5.5, 3.3], [0.5, 3.3]], ...BF},
                {seg: [[-0.1, 1.8], [6.1, 1.8]], ...YD}, {seg: [[3, -0.3], [3, 3.9]], ...YD}]},
              {list: ['Line of symmetry: a fold where the halves match', 'Order: fits in a full turn, never $0$', 'Regular, $n$ sides: $n$ lines, order $n$']}]},
          {say: 'To construct a triangle, draw the longest side, then an arc from each end. The arcs cross at the third corner.',
            do: [{clear: 'figure'}, {draw: constructionItems},
              {list: ['Longest side first, with a ruler', 'An arc from each end, radius = that side', 'The arcs cross at the third corner']}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
