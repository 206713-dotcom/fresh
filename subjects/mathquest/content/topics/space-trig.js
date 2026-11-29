// 3D trigonometry and elevation (0580 E6.2.4 and E6.6, 0607 E7.2 elevation/depression): angles of elevation and
// depression, space diagonals of cuboids, the angle between a line and a plane, and pyramids with a square base.
// All Extended. Sine and cosine rules in 3D are left to oblique-trig; bearings have their own topic.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const RAD = Math.PI / 180;
const tanD = d => Math.tan(d * RAD);
const atanD = x => Math.atan(x) / RAD;
const sq = n => tex.num(roundTo(n * n, 6));
/** Calculator display: truncated (not rounded) to `d` decimal places, then "…". */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
const dp1 = x => roundTo(x, 1).toFixed(1);
const isSquare = n => Number.isInteger(Math.sqrt(n));
const notWhole1 = x => !Number.isInteger(roundTo(x, 1));

// ---- Cuboid ABCDEFGH drawn in oblique projection (ABCD is the base, E above A, F above B, ...) ----
const V = {A: [0, 0], B: [5, 0], C: [6.8, 1.3], D: [1.8, 1.3], E: [0, 3], F: [5, 3], G: [6.8, 4.3], H: [1.8, 4.3]};
const EDGES = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'];
const HIDDEN = ['CD', 'DA', 'DH'];
const VANCH = {A: 'sw', B: 'se', C: 'se', D: 'nw', E: 'nw', F: 'n', G: 'ne', H: 'n'};
const EANCH = {AB: 's', BC: 'se', CD: 'n', DA: 'nw', EF: 'n', FG: 'ne', GH: 'n', HE: 'nw', AE: 'w', BF: 'w', CG: 'e', DH: 'e'};
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];

const cubeEdges = (color = 'white') => EDGES.map(e => ({seg: [V[e[0]], V[e[1]]], color, dashed: HIDDEN.includes(e)}));
const cubeLabels = (names = 'ABCDEFGH') => names.split('').map(k => ({point: V[k], label: `$${k}$`, anchor: VANCH[k], color: 'white'}));

/** Practice-card cuboid. lab: edge → TeX text; lines: [{a, b, color, dashed, label, anchor}]; ang: {at, from, to, label}. */
function cuboid({lab = {}, lines = [], ang = null, names = 'ABCDEFGH', unknown = ''} = {}) {
  const items = [...cubeEdges(), ...cubeLabels(names)];
  for (const [e, text] of Object.entries(lab)) {
    items.push({label: mid(V[e[0]], V[e[1]]), text, anchor: EANCH[e], color: text === unknown ? 'pink' : 'white'});
  }
  for (const l of lines) items.push({seg: [V[l.a], V[l.b]], color: l.color || 'orange', dashed: !!l.dashed, ...(l.label ? {label: l.label, anchor: l.anchor || 'n'} : {})});
  if (ang) items.push({angle: [V[ang.from], V[ang.at], V[ang.to]], color: 'yellow', ...(ang.label ? {label: ang.label} : {})});
  return {view: [-1.3, 8.6, -1, 5.7], equal: true, items};
}

// ---- Square-based pyramid VABCD, O the centre of the base ----
const P = {A: [0, 0], B: [5, 0], C: [6.6, 1.4], D: [1.6, 1.4], O: [3.3, 0.7], V: [3.3, 4.4]};
const PEDGES = ['AB', 'BC', 'CD', 'DA', 'VA', 'VB', 'VC', 'VD'];
const PHIDDEN = ['CD', 'DA', 'VD'];
const PANCH = {A: 'sw', B: 'se', C: 'se', D: 'ne', V: 'n'};

const pyrEdges = (color = 'white') => PEDGES.map(e => ({seg: [P[e[0]], P[e[1]]], color, dashed: PHIDDEN.includes(e)}));
const pyrLabels = () => ['A', 'B', 'C', 'D', 'V'].map(k => ({point: P[k], label: `$${k}$`, anchor: PANCH[k], color: 'white'}));

/** Practice-card pyramid: height VO dashed, OA dashed, angle between VA and the base marked. */
function pyramid({base = '', height = '', slant = '', ang = '', unknown = ''} = {}) {
  const items = [...pyrEdges(), ...pyrLabels(), {point: P.O, label: '$O$', anchor: 's', color: 'white'},
    {seg: [P.V, P.O], color: 'muted', dashed: true}, {seg: [P.O, P.A], color: 'muted', dashed: true}];
  if (base) items.push({label: mid(P.A, P.B), text: base, anchor: 's', color: base === unknown ? 'pink' : 'white'});
  if (height) items.push({label: mid(P.V, P.O), text: height, anchor: 'e', color: height === unknown ? 'pink' : 'white'});
  if (slant) items.push({label: mid(P.V, P.A), text: slant, anchor: 'nw', color: slant === unknown ? 'pink' : 'white'});
  if (ang) items.push({angle: [P.V, P.A, P.O], color: 'yellow', label: ang});
  return {view: [-1.6, 8.2, -1, 5.6], equal: true, items};
}

// ---- Elevation / depression picture ----
/** kind 'elev': observer on the ground looks up at the top; 'dep': observer at the top of a cliff looks down. */
function sight({kind, angle = '', across = '', up = '', unknown = ''}) {
  const clr = t => (t === unknown ? 'pink' : 'white');
  const G = [[-1.4, 0], [7.8, 0]];
  if (kind === 'elev') {
    const O = [0, 0], F = [6.4, 0], T = [6.4, 3];
    return {view: [-1.6, 8.4, -0.9, 3.9], equal: true, items: [
      {seg: G, color: 'white'}, {seg: [F, T], color: 'white'}, {angle: [O, F, T], right: true, color: 'muted'},
      {seg: [O, T], color: 'orange'}, {point: O, color: 'white'}, {point: T, color: 'white'},
      {angle: [F, O, T], color: 'yellow'}, ...(angle ? [{label: [1.1, 0.2], text: angle, anchor: 'e', color: 'yellow'}] : []),
      ...(across ? [{label: [3.2, 0], text: across, anchor: 's', color: clr(across)}] : []),
      ...(up ? [{label: [6.4, 1.5], text: up, anchor: 'e', color: clr(up)}] : [])]};
  }
  const T = [0, 3], S = [6.4, 0], O = [0, 0];
  return {view: [-1.9, 8.4, -0.9, 3.9], equal: true, items: [
    {poly: [[-1.4, 0], O, T, [-1.4, 3]], color: 'blue', fill: true}, {seg: G, color: 'white'},
    {seg: [T, [7.4, 3]], color: 'muted', dashed: true}, {seg: [T, S], color: 'orange'},
    {angle: [S, O, T], right: true, color: 'muted'},
    {point: T, color: 'white'}, {point: S, color: 'white'},
    {angle: [[7.4, 3], T, S], color: 'yellow'}, ...(angle ? [{label: [1.2, 2.55], text: angle, anchor: 'e', color: 'yellow'}] : []),
    ...(across ? [{label: [3.2, 0], text: across, anchor: 's', color: clr(across)}] : []),
    ...(up ? [{label: [0, 1.5], text: up, anchor: 'e', color: clr(up)}] : [])]};
}

// Whole-number space diagonals a² + b² + c² = d²
const QUADS = [[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [4, 8, 8, 12], [2, 10, 11, 15], [6, 10, 15, 19]];
const ANGLES = [18, 20, 22, 24, 25, 26, 28, 32, 34, 35, 36, 38, 40, 42, 52, 55, 58, 62, 65];

export default {
  id: 'space-trig',
  title: '3D trigonometry and elevation',
  unit: 'trigonometry',
  tier: 'extended',
  requires: ['right-trig', 'pythagoras'],
  syllabus: {'0580': ['E6.2', 'E6.6'], '0607': ['E7.2', 'E7.6']},
  summary: 'Turn angles of elevation and depression, and diagonals and angles inside solids, into right-angled triangles you can solve.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Surveyors, pilots and architects cannot measure a tall tower or the inside of a building with a tape. They measure an angle and a distance, then use a right-angled triangle. The same idea finds the longest rod that fits in a box.',
    sections: [
      {
        title: 'Angles of elevation and depression',
        body: [
          'The **angle of elevation** is the angle you look **up** from the horizontal. The **angle of depression** is the angle you look **down** from the horizontal. Both are measured from a level line, never from the vertical.',
          'Stand at the top of a cliff and look down at a boat at $25^\\circ$. Draw a horizontal line from your eyes: the horizontal at the bottom is parallel to it, so the angle at the boat, looking back up, is also $25^\\circ$ (alternate angles).',
          'So when you meet a depression angle, copy it down to the ground. It becomes an angle inside your right-angled triangle.'
        ],
        tip: 'Always sketch the situation: a horizontal line, a vertical line, the line of sight. Mark the angle from the horizontal, then pick sine, cosine or tangent as usual.'
      },
      {
        title: 'Finding right-angled triangles inside a solid',
        body: [
          'Pythagoras and trigonometry only work in a **flat** right-angled triangle. In a cuboid, you hunt for one: the diagonal of the base, then a vertical edge standing on it.',
          'For a cuboid with sides $l$, $w$ and $h$, the base diagonal has $d^2 = l^2 + w^2$. The space diagonal (corner to opposite corner) stands on that: $D^2 = d^2 + h^2$, so $D^2 = l^2 + w^2 + h^2$.',
          'A cuboid $8$ by $6$ by $5$: the base diagonal is $\\sqrt{64 + 36} = 10$, and the space diagonal is $\\sqrt{100 + 25} = \\sqrt{125} = 11.2$ to 1 d.p.'
        ],
        formula: 'D^2 = l^2 + w^2 + h^2',
        tip: 'Two steps, always: across the floor first, then up. Draw each triangle on its own, flat, with the right angle marked.'
      },
      {
        title: 'The angle between a line and a plane',
        body: [
          'A line meets a flat surface (a **plane**) at the angle it makes with its own **shadow** on that surface, the projection you would see looking straight down at it.',
          'For the diagonal $AG$ of a cuboid, the shadow on the base $ABCD$ is $AC$. The angle between $AG$ and the base is the angle $GAC$, in the right-angled triangle $ACG$ (the right angle is at $C$, where the vertical edge $CG$ meets the base).',
          'Here $\\tan \\theta = \\dfrac{CG}{AC} = \\dfrac{5}{10}$, so $\\theta = \\tan^{-1} 0.5 = 26.6^\\circ$.'
        ],
        tip: 'The angle to a plane uses the shadow of the line, not one of the edges. Ask: where does the line\'s other end sit on the plane directly below it?'
      },
      {
        title: 'Pyramids',
        body: [
          'A pyramid with a square base has its apex $V$ directly above the centre $O$ of the base, so $VO$ is vertical. The right-angled triangle $VOA$ links the height, the half-diagonal $OA$ and the sloping edge $VA$.',
          'The half-diagonal is half of the diagonal of the base square: $OA = \\tfrac{1}{2}AC$. For a square of side $12$, $AC = \\sqrt{288} = 16.97\\ldots$, so $OA = 8.485\\ldots$',
          'The angle between the sloping edge $VA$ and the base is the angle $VAO$.'
        ],
        tip: 'Always check which line is the shadow. For a sloping edge it runs to the centre of the base, so you need half the diagonal, not the whole of it and not the side.'
      }
    ],
    keyFacts: [
      {label: 'Space diagonal of a cuboid', tex: 'D = \\sqrt{l^2 + w^2 + h^2}'},
      {label: 'Diagonal of a rectangular face', tex: 'd = \\sqrt{l^2 + w^2}'},
      {label: 'Angle between a line and a plane (height $h$, shadow $s$)', tex: '\\tan \\theta = \\dfrac{h}{s}'},
      {label: 'Angle of depression from a point equals the angle of elevation back to it', tex: '\\text{depression} = \\text{elevation}'},
      {label: 'Distance from a height $h$ and an angle $\\theta$ from the horizontal', tex: 'd = \\dfrac{h}{\\tan \\theta}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A cliff and a boat',
      level: 1,
      question: 'From the top of a vertical cliff $42$ m high, the angle of depression of a boat is $28^\\circ$. Find how far the boat is from the foot of the cliff, correct to 1 decimal place.',
      steps: [
        {text: 'Sketch the cliff, a horizontal line from the top and the line of sight. The $28^\\circ$ is measured down from the horizontal.'},
        {text: 'The horizontal line at the top is parallel to the sea, so the angle at the boat is also $28^\\circ$ (alternate angles). Now we have a right-angled triangle.', tex: '\\text{angle at the boat} = 28^\\circ'},
        {text: 'The cliff ($42$ m) is opposite the $28^\\circ$ angle and the distance $d$ we want is adjacent to it, so we use tangent.', tex: '\\tan 28^\\circ = \\dfrac{42}{d}'},
        {text: '$d$ is on the bottom, so rearrange: multiply by $d$, then divide by $\\tan 28^\\circ$.', tex: 'd = \\dfrac{42}{\\tan 28^\\circ} = \\dfrac{42}{0.5317\\ldots}'},
        {text: 'Round only at the end.', tex: 'd = 78.99\\ldots \\approx 79.0 \\text{ m}'},
        {text: 'Sense check: the angle is fairly small, so the boat should be much further out than the cliff is high: $79$ is nearly twice $42$.'}
      ],
      answer: '$79.0$ m'
    },
    {
      title: 'Diagonal and angle in a cuboid',
      level: 2,
      question: 'ABCDEFGH is a cuboid. $AB = 8$ cm, $BC = 6$ cm and $CG = 5$ cm. Find (a) the length $AG$, (b) the angle between $AG$ and the base $ABCD$, each correct to 1 decimal place.',
      steps: [
        {text: '$AG$ is not a side of a flat right-angled triangle yet. First go across the base: triangle $ABC$ has a right angle at $B$.', tex: 'AC^2 = 8^2 + 6^2 = 100, \\quad AC = 10'},
        {text: 'Now stand up triangle $ACG$. $CG$ is vertical, so the angle at $C$ is $90^\\circ$ and $AG$ is its hypotenuse.', tex: 'AG^2 = AC^2 + CG^2 = 10^2 + 5^2 = 125'},
        {text: 'Take the square root for part (a).', tex: 'AG = \\sqrt{125} = 11.18\\ldots = 11.2 \\text{ cm}'},
        {text: 'For part (b), the shadow of $AG$ on the base is $AC$, so the angle we want is $GAC$. Relative to it, $CG$ is opposite and $AC$ is adjacent: tangent.', tex: '\\tan \\theta = \\dfrac{CG}{AC} = \\dfrac{5}{10} = 0.5'},
        {text: 'Use the inverse tangent.', tex: '\\theta = \\tan^{-1} 0.5 = 26.56\\ldots = 26.6^\\circ'}
      ],
      answer: '$AG = 11.2$ cm and the angle is $26.6^\\circ$'
    },
    {
      title: 'A pyramid',
      level: 3,
      question: 'A pyramid $VABCD$ has a horizontal square base $ABCD$ of side $12$ cm. The apex $V$ is $8$ cm vertically above the centre $O$ of the base. Find the angle between $VA$ and the base, correct to 1 decimal place.',
      steps: [
        {text: 'The shadow of $VA$ on the base is $OA$, so the angle is $VAO$ in triangle $VOA$, which has a right angle at $O$ because $VO$ is vertical.'},
        {text: 'We need $OA$, which is half the diagonal $AC$ of the square base. First the whole diagonal.', tex: 'AC^2 = 12^2 + 12^2 = 288, \\quad AC = 16.97\\ldots'},
        {text: '$O$ is the midpoint of $AC$, so halve it. Keep the full calculator value.', tex: 'OA = \\tfrac{1}{2} \\times 16.97\\ldots = 8.485\\ldots'},
        {text: 'In triangle $VOA$ the height $VO$ is opposite the angle and $OA$ is adjacent.', tex: '\\tan \\theta = \\dfrac{VO}{OA} = \\dfrac{8}{8.485\\ldots}'},
        {text: 'Now the inverse tangent.', tex: '\\theta = \\tan^{-1}(0.9428\\ldots) = 43.3^\\circ'},
        {text: 'Check: the height is a little less than $OA$, so the angle should be a bit under $45^\\circ$. It is.'}
      ],
      answer: '$43.3^\\circ$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'From the top of a cliff the angle of depression of a boat is $20^\\circ$, so the angle at the top of the cliff between the cliff and the line of sight is $20^\\circ$.',
      right: 'The $20^\\circ$ is measured down from the **horizontal**. The angle at the foot of the line of sight (the boat) is $20^\\circ$, and the angle next to the cliff is $90^\\circ - 20^\\circ = 70^\\circ$.',
      why: 'Elevation and depression always start at a level line. The two horizontals are parallel, so the depression at the top equals the elevation at the bottom. Check with a sketch: a $20^\\circ$ depression is a gentle slope, almost flat.'
    },
    {
      wrong: 'In the cuboid, $AG = \\sqrt{8^2 + 6^2} = 10$ cm.',
      right: '$AC = 10$ is only across the base. $AG^2 = 10^2 + 5^2 = 125$, so $AG = 11.2$ cm.',
      why: '$AC$ lies on the floor, but $G$ is $5$ cm above the floor, so $AG$ is longer than $AC$. A space diagonal needs all three dimensions: $l^2 + w^2 + h^2$.'
    },
    {
      wrong: 'Angle between $AG$ and the base: $\\tan \\theta = \\dfrac{5}{8}$, using the edge $AB$.',
      right: '$\\tan \\theta = \\dfrac{5}{10}$, using $AC$, the shadow of $AG$ on the base.',
      why: 'The angle at $A$ in triangle $ACG$ sits between $AG$ and $AC$, not between $AG$ and $AB$. The adjacent side must be the side of the same triangle that touches the angle and the right angle: $AC$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: true,
      prompt: 'From a point $50$ m from the foot of a vertical tower on level ground, the angle of elevation of the top of the tower is $35^\\circ$. Find the height of the tower, correct to 1 decimal place.',
      figure: sight({kind: 'elev', angle: '$35^\\circ$', across: '$50$ m', up: '$h$', unknown: '$h$'}),
      answer: {type: 'number', value: 50 * tanD(35), dp: 1, unit: 'm'},
      hint: 'The height is opposite the angle and the $50$ m is adjacent to it. Which ratio uses opposite and adjacent?',
      solution: ['$\\tan 35^\\circ = \\dfrac{h}{50}$', '$h = 50 \\times \\tan 35^\\circ = 50 \\times 0.7002\\ldots = 35.01\\ldots$', 'The tower is $35.0$ m high.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'From the top of a $45$ m cliff, a swimmer is seen at an angle of depression of $20^\\circ$. What is the angle of elevation of the top of the cliff from the swimmer?',
      answer: {type: 'mcq', choices: ['$20^\\circ$', '$70^\\circ$', '$160^\\circ$', '$45^\\circ$'], correct: 0,
        why: {1: 'That is the angle between the line of sight and the vertical cliff. Elevation and depression are measured from the horizontal, not the vertical.',
          2: 'This treats the angles as supplementary ($180^\\circ - 20^\\circ$). The horizontals are parallel, so they are alternate angles and equal.',
          3: '$45$ m is the height of the cliff, not an angle.'}},
      hint: 'Draw a horizontal line at the top and one at the sea. They are parallel: what does that say about the angle at the swimmer?',
      solution: ['The horizontal at the top of the cliff and the sea are parallel lines.', 'The angle of depression and the angle of elevation are alternate angles, so they are equal.', 'The angle of elevation is $20^\\circ$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'A cuboid measures $3$ cm by $4$ cm by $12$ cm. Find the length of its space diagonal $AG$.',
      figure: cuboid({lab: {AB: '$4$ cm', BC: '$3$ cm', CG: '$12$ cm'}, lines: [{a: 'A', b: 'G'}]}),
      answer: {type: 'number', value: 13, unit: 'cm'},
      hint: 'Find the diagonal of the base first, then use it with the height.',
      solution: ['$AC^2 = 4^2 + 3^2 = 25$, so $AC = 5$', '$AG^2 = AC^2 + CG^2 = 5^2 + 12^2 = 169$', '$AG = 13$ cm']},
    {id: 'q4', level: 1, calc: true,
      prompt: 'A cube has edges of length $10$ cm. Find the length of a diagonal $AC$ of one of its square faces, correct to 1 decimal place.',
      figure: cuboid({lab: {AB: '$10$ cm', BC: '$10$ cm', CG: '$10$ cm'}, lines: [{a: 'A', b: 'C', color: 'orange'}]}),
      answer: {type: 'number', value: Math.sqrt(200), dp: 1, unit: 'cm'},
      hint: '$ABC$ is a right-angled triangle with the right angle at $B$.',
      solution: ['$AC^2 = 10^2 + 10^2 = 200$', '$AC = \\sqrt{200} = 14.142\\ldots$', '$AC = 14.1$ cm']},
    {id: 'q5', level: 1, calc: true,
      prompt: 'A vertical pole $6$ m tall casts a shadow $8$ m long on level ground. Find the angle of elevation of the Sun, correct to 1 decimal place.',
      figure: sight({kind: 'elev', angle: '$\\theta$', across: '$8$ m', up: '$6$ m'}),
      answer: {type: 'number', value: atanD(6 / 8), dp: 1, unit: '°'},
      hint: 'The angle is at the tip of the shadow. You know the opposite and adjacent sides, so use tangent and then the inverse.',
      solution: ['$\\tan \\theta = \\dfrac{6}{8} = 0.75$', '$\\theta = \\tan^{-1} 0.75 = 36.87\\ldots$', '$\\theta = 36.9^\\circ$']},
    {id: 'q6', level: 2, calc: true,
      prompt: 'A window is $15$ m above level ground. The angle of depression of a car on the ground, from the window, is $32^\\circ$. Find the horizontal distance from the car to the building, correct to 1 decimal place.',
      figure: sight({kind: 'dep', angle: '$32^\\circ$', across: '$d$', up: '$15$ m', unknown: '$d$'}),
      answer: {type: 'number', value: 15 / tanD(32), dp: 1, unit: 'm'},
      hint: 'Copy the $32^\\circ$ down to the car (alternate angles). Then the $15$ m is opposite and $d$ is adjacent.',
      solution: ['The angle of elevation at the car is also $32^\\circ$.', '$\\tan 32^\\circ = \\dfrac{15}{d}$, so $d = \\dfrac{15}{\\tan 32^\\circ} = \\dfrac{15}{0.6248\\ldots}$', '$d = 24.00\\ldots = 24.0$ m']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'ABCDEFGH is a cuboid with $AB = 9$ cm, $BC = 12$ cm and $CG = 20$ cm. Find the length of $AG$.',
      figure: cuboid({lab: {AB: '$9$ cm', BC: '$12$ cm', CG: '$20$ cm'}, lines: [{a: 'A', b: 'G'}, {a: 'A', b: 'C', color: 'muted', dashed: true}]}),
      answer: {type: 'number', value: 25, unit: 'cm'},
      hint: 'Work across the base to find $AC$ first. Look for a $3, 4, 5$ triangle.',
      solution: ['$AC^2 = 9^2 + 12^2 = 225$, so $AC = 15$', '$AG^2 = 15^2 + 20^2 = 225 + 400 = 625$', '$AG = 25$ cm']},
    {id: 'q8', level: 2, calc: true,
      prompt: 'ABCDEFGH is a cuboid with $AB = 12$ cm, $BC = 5$ cm and $CG = 4$ cm. Find the angle between the diagonal $AG$ and the base $ABCD$, correct to 1 decimal place.',
      figure: cuboid({lab: {AB: '$12$ cm', BC: '$5$ cm', CG: '$4$ cm'}, lines: [{a: 'A', b: 'G'}, {a: 'A', b: 'C', color: 'muted', dashed: true}], ang: {at: 'A', from: 'G', to: 'C', label: '$\\theta$'}}),
      answer: {type: 'number', value: atanD(4 / 13), dp: 1, unit: '°'},
      hint: 'The shadow of $AG$ on the base is $AC$. Find $AC$ first, then use triangle $ACG$.',
      solution: ['$AC^2 = 12^2 + 5^2 = 169$, so $AC = 13$', '$\\tan \\theta = \\dfrac{CG}{AC} = \\dfrac{4}{13}$', '$\\theta = \\tan^{-1}\\left(\\dfrac{4}{13}\\right) = 17.10\\ldots = 17.1^\\circ$']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'ABCDEFGH is a cuboid. Which triangle contains the angle between the line $AG$ and the base $ABCD$?',
      figure: cuboid({lines: [{a: 'A', b: 'G'}]}),
      answer: {type: 'mcq', choices: ['Triangle $ACG$, at $A$', 'Triangle $ABG$, at $A$', 'Triangle $AEG$, at $A$', 'Triangle $ABC$, at $A$'], correct: 0,
        why: {1: 'Angle $GAB$ is between $AG$ and the edge $AB$. The shadow of $AG$ on the base is $AC$, not $AB$.',
          2: 'Angle $GAE$ is between $AG$ and the vertical edge $AE$. The base is horizontal, so that is $90^\\circ$ minus the angle we want.',
          3: 'Triangle $ABC$ lies in the base and does not contain $G$, so it cannot contain the line $AG$.'}},
      hint: 'Where is $G$ directly above on the base? The line from $A$ to that point is the shadow.',
      solution: ['$G$ is directly above $C$, so the shadow of $AG$ on the base is $AC$.', 'The angle between the line and the base is the angle between $AG$ and $AC$.', 'That angle is in triangle $ACG$, at $A$.']},
    {id: 'q10', level: 2, calc: true,
      prompt: 'ABCDEFGH is a cuboid with $AB = 7$ cm, $BC = 4$ cm and $CG = 5$ cm. Find the length of $AG$, correct to 3 significant figures.',
      figure: cuboid({lab: {AB: '$7$ cm', BC: '$4$ cm', CG: '$5$ cm'}, lines: [{a: 'A', b: 'G'}]}),
      answer: {type: 'number', value: Math.sqrt(90), sf: 3, unit: 'cm'},
      hint: 'The space diagonal squared is the sum of the squares of the three edges.',
      solution: ['$AG^2 = 7^2 + 4^2 + 5^2 = 49 + 16 + 25 = 90$', '$AG = \\sqrt{90} = 9.486\\ldots$', '$AG = 9.49$ cm']},
    {id: 'q11', level: 3, calc: true,
      prompt: 'A boat is seen from the top of a vertical cliff $80$ m above sea level. The angle of depression of the boat is $25^\\circ$. The boat sails directly towards the cliff until the angle of depression is $40^\\circ$. Find the distance the boat sails, correct to 1 decimal place.',
      answer: {type: 'number', value: 80 / tanD(25) - 80 / tanD(40), dp: 1, unit: 'm'},
      hint: 'Make two right-angled triangles with the same height $80$ m. Find the boat\'s distance from the cliff each time, then subtract.',
      solution: ['At first, $d_1 = \\dfrac{80}{\\tan 25^\\circ} = 171.56\\ldots$ m', 'Later, $d_2 = \\dfrac{80}{\\tan 40^\\circ} = 95.34\\ldots$ m', 'Distance sailed $= d_1 - d_2 = 76.2$ m (keep full calculator values until the end).']},
    {id: 'q12', level: 3, calc: true,
      prompt: 'A pyramid $VABCD$ has a horizontal square base $ABCD$ of side $10$ cm. The apex $V$ is $12$ cm vertically above the centre $O$ of the base. Find the angle between $VA$ and the base, correct to 1 decimal place.',
      figure: pyramid({base: '$10$ cm', height: '$12$', ang: '$\\theta$'}),
      answer: {type: 'number', value: atanD(12 / (Math.sqrt(200) / 2)), dp: 1, unit: '°'},
      hint: 'The angle is $VAO$. You need $OA$, which is half of the diagonal of the square base.',
      solution: ['$AC^2 = 10^2 + 10^2 = 200$, so $AC = 14.142\\ldots$ and $OA = 7.071\\ldots$', '$\\tan \\theta = \\dfrac{VO}{OA} = \\dfrac{12}{7.071\\ldots} = 1.697\\ldots$', '$\\theta = \\tan^{-1}(1.697\\ldots) = 59.5^\\circ$']},
    {id: 'q13', level: 3, calc: true,
      prompt: 'A pyramid $VABCD$ has a horizontal square base of side $16$ cm. Each sloping edge, such as $VA$, is $17$ cm long. The apex $V$ is vertically above the centre $O$ of the base. Find the height $VO$ of the pyramid, correct to 1 decimal place.',
      figure: pyramid({base: '$16$ cm', slant: '$17$ cm', height: '$h$', unknown: '$h$'}),
      answer: {type: 'number', value: Math.sqrt(289 - 128), dp: 1, unit: 'cm'},
      hint: 'Triangle $VOA$ has a right angle at $O$ and $VA$ is its hypotenuse. First work out $OA^2$ from the base.',
      solution: ['$AC^2 = 16^2 + 16^2 = 512$, so $OA^2 = \\left(\\tfrac{1}{2}AC\\right)^2 = \\dfrac{512}{4} = 128$', '$VO^2 = VA^2 - OA^2 = 289 - 128 = 161$', '$VO = \\sqrt{161} = 12.69\\ldots = 12.7$ cm']},
    {id: 'q14', level: 3, calc: true,
      prompt: 'ABCDEFGH is a cuboid with $AB = 8$ cm, $BC = 6$ cm and $CG = 5$ cm. Find the angle between $AG$ and the face $CDHG$, correct to 1 decimal place.',
      figure: cuboid({lab: {AB: '$8$ cm', BC: '$6$ cm', CG: '$5$ cm'}, lines: [{a: 'A', b: 'G'}, {a: 'D', b: 'G', color: 'muted', dashed: true}], ang: {at: 'G', from: 'A', to: 'D'}}),
      answer: {type: 'number', value: atanD(6 / Math.sqrt(89)), dp: 1, unit: '°'},
      hint: '$AD$ is perpendicular to the face $CDHG$, so the shadow of $A$ on that face is $D$. The shadow of $AG$ is $DG$.',
      solution: ['$AD$ is perpendicular to the face $CDHG$, so the angle is $AGD$, in triangle $ADG$ (right angle at $D$).', '$DG^2 = DC^2 + CG^2 = 8^2 + 5^2 = 89$, so $DG = 9.434\\ldots$', '$\\tan \\theta = \\dfrac{AD}{DG} = \\dfrac{6}{9.434\\ldots}$, so $\\theta = 32.5^\\circ$']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Height from a distance and an angle of elevation
      id: 'g-elev-height', level: 1,
      make(r) {
        const thing = r.pick(['tower', 'tree', 'flagpole', 'building', 'lamp post']);
        const d = r.int(8, 40) * 2;
        let a = r.pick(ANGLES);
        let h = d * tanD(a);
        while (!notWhole1(h)) { a += 1; h = d * tanD(a); }
        const a2 = a;
        return {
          level: 1, calc: true,
          prompt: `From a point $${d}$ m from the foot of a vertical ${thing} on level ground, the angle of elevation of the top of the ${thing} is $${a2}^\\circ$. Find the height of the ${thing}, correct to 1 decimal place.`,
          figure: sight({kind: 'elev', angle: `$${a2}^\\circ$`, across: `$${d}$ m`, up: '$h$', unknown: '$h$'}),
          answer: {type: 'number', value: h, dp: 1, unit: 'm'},
          hint: `The height is opposite the angle and the $${d}$ m is adjacent to it. Which ratio links opposite and adjacent?`,
          solution: [`$\\tan ${a2}^\\circ = \\dfrac{h}{${d}}$`, `$h = ${d} \\times \\tan ${a2}^\\circ = ${d} \\times ${calc(tanD(a2), 4)} = ${calc(h)}$`, `The ${thing} is $${dp1(h)}$ m high.`]
        };
      }
    },
    {
      // Space diagonal of a cuboid with whole-number answer
      id: 'g-space-diag', level: 1,
      make(r) {
        const q = r.pick(QUADS);
        const [x, y, z] = r.shuffle(q.slice(0, 3));
        const D = q[3], u = r.pick(['cm', 'cm', 'm']);
        const ac2 = x * x + y * y;
        const room = u === 'm' && r.chance(0.5);
        return {
          level: 1, calc: false,
          prompt: room
            ? `A rectangular room is $${x}$ m long, $${y}$ m wide and $${z}$ m high. Find the length of the longest straight rod that fits inside it, from one corner to the opposite corner.`
            : `ABCDEFGH is a cuboid with $AB = ${x}$ ${u}, $BC = ${y}$ ${u} and $CG = ${z}$ ${u}. Find the length of the space diagonal $AG$.`,
          figure: cuboid({lab: {AB: `$${x}$ ${u}`, BC: `$${y}$ ${u}`, CG: `$${z}$ ${u}`}, lines: [{a: 'A', b: 'G'}]}),
          answer: {type: 'number', value: D, unit: u},
          hint: 'Find the diagonal of the base first, then use it with the height in a second right-angled triangle.',
          solution: [`$AC^2 = ${x}^2 + ${y}^2 = ${sq(x)} + ${sq(y)} = ${ac2}$ (across the base)`, `$AG^2 = AC^2 + ${z}^2 = ${ac2} + ${sq(z)} = ${D * D}$`, `$AG = \\sqrt{${D * D}} = ${D}$ ${u}`]
        };
      }
    },
    {
      // Angle or distance from a depression angle
      id: 'g-depression', level: 2,
      make(r) {
        const h = r.int(4, 18) * 5;
        const place = r.pick(['cliff', 'tower', 'lighthouse']);
        const [obj, where] = r.pick([['a boat', 'at sea'], ['a car', 'on level ground'], ['a swimmer', 'in the sea']]);
        if (r.chance(0.5)) {
          let a = r.pick(ANGLES);
          let d = h / tanD(a);
          while (!notWhole1(d)) { a += 1; d = h / tanD(a); }
          return {
            level: 2, calc: true,
            prompt: `From the top of a vertical ${place} $${h}$ m high, the angle of depression of ${obj} ${where} is $${a}^\\circ$. Find the horizontal distance from ${obj} to the foot of the ${place}, correct to 1 decimal place.`,
            figure: sight({kind: 'dep', angle: `$${a}^\\circ$`, across: '$d$', up: `$${h}$ m`, unknown: '$d$'}),
            answer: {type: 'number', value: d, dp: 1, unit: 'm'},
            hint: `Copy the $${a}^\\circ$ down to ${obj} (alternate angles). Then the $${h}$ m is opposite that angle and $d$ is adjacent.`,
            solution: [`The angle of elevation at ${obj} is also $${a}^\\circ$ (alternate angles).`, `$\\tan ${a}^\\circ = \\dfrac{${h}}{d}$, so $d = \\dfrac{${h}}{\\tan ${a}^\\circ} = \\dfrac{${h}}{${calc(tanD(a), 4)}} = ${calc(d)}$`, `$d = ${dp1(d)}$ m`]
          };
        }
        let d = r.int(5, 30) * 5, th = atanD(h / d);
        while (!notWhole1(th) || d === h) { d += 5; th = atanD(h / d); }
        return {
          level: 2, calc: true,
          prompt: `${obj[0].toUpperCase() + obj.slice(1)} ${where} is $${d}$ m from the foot of a vertical ${place} $${h}$ m high. Find the angle of depression of ${obj} from the top of the ${place}, correct to 1 decimal place.`,
          figure: sight({kind: 'dep', angle: '$\\theta$', across: `$${d}$ m`, up: `$${h}$ m`}),
          answer: {type: 'number', value: th, dp: 1, unit: '°'},
          hint: 'The angle of depression equals the angle of elevation at the bottom. There, the height is opposite and the distance is adjacent.',
          solution: [`The angle of elevation at ${obj} equals the angle of depression $\\theta$ (alternate angles).`, `$\\tan \\theta = \\dfrac{${h}}{${d}} = ${calc(h / d)}$`, `$\\theta = \\tan^{-1}\\left(\\dfrac{${h}}{${d}}\\right) = ${calc(th)}$, so $\\theta = ${dp1(th)}^\\circ$`]
        };
      }
    },
    {
      // Angle between the space diagonal and the base of a cuboid
      id: 'g-cuboid-angle', level: 2,
      make(r) {
        let l, w, h, ac, th;
        do {
          l = r.int(3, 12); w = r.int(3, 12); h = r.int(3, 12);
          ac = Math.sqrt(l * l + w * w); th = atanD(h / ac);
        } while (!notWhole1(th) || l === w || isSquare(l * l + w * w));
        const u = r.pick(['cm', 'cm', 'm']);
        return {
          level: 2, calc: true,
          prompt: `ABCDEFGH is a cuboid with $AB = ${l}$ ${u}, $BC = ${w}$ ${u} and $CG = ${h}$ ${u}. Find the angle between the diagonal $AG$ and the base $ABCD$, correct to 1 decimal place.`,
          figure: cuboid({lab: {AB: `$${l}$ ${u}`, BC: `$${w}$ ${u}`, CG: `$${h}$ ${u}`}, lines: [{a: 'A', b: 'G'}, {a: 'A', b: 'C', color: 'muted', dashed: true}], ang: {at: 'A', from: 'G', to: 'C', label: '$\\theta$'}}),
          answer: {type: 'number', value: th, dp: 1, unit: '°'},
          hint: 'The shadow of $AG$ on the base is $AC$. Find $AC$ first, then use the right-angled triangle $ACG$.',
          solution: [`$AC^2 = ${l}^2 + ${w}^2 = ${l * l + w * w}$, so $AC = ${calc(ac)}$`, `$\\tan \\theta = \\dfrac{CG}{AC} = \\dfrac{${h}}{${calc(ac)}}$`, `$\\theta = ${calc(th)}$, so $\\theta = ${dp1(th)}^\\circ$`]
        };
      }
    },
    {
      // Square-based pyramid: angle of a sloping edge or its length
      id: 'g-pyramid', level: 3,
      make(r) {
        const s = r.int(3, 8) * 2, h = r.int(5, 15);
        const oa2 = s * s / 2, oa = Math.sqrt(oa2);
        const u = r.pick(['cm', 'cm', 'm']);
        const lead = `A pyramid $VABCD$ has a horizontal square base $ABCD$ of side $${s}$ ${u}. The apex $V$ is $${h}$ ${u} vertically above the centre $O$ of the base.`;
        if (r.chance(0.5)) {
          const th = atanD(h / oa);
          if (!notWhole1(th)) return this.make(r);
          return {
            level: 3, calc: true,
            prompt: `${lead} Find the angle between $VA$ and the base, correct to 1 decimal place.`,
            figure: pyramid({base: `$${s}$ ${u}`, height: `$${h}$`, ang: '$\\theta$'}),
            answer: {type: 'number', value: th, dp: 1, unit: '°'},
            hint: 'The angle is $VAO$. You need $OA$, half of the diagonal of the square base.',
            solution: [`$AC^2 = ${s}^2 + ${s}^2 = ${2 * s * s}$, so $AC = ${calc(Math.sqrt(2 * s * s))}$ and $OA = ${calc(oa)}$`, `$\\tan \\theta = \\dfrac{VO}{OA} = \\dfrac{${h}}{${calc(oa)}} = ${calc(h / oa)}$`, `$\\theta = ${calc(th)}$, so $\\theta = ${dp1(th)}^\\circ$`]
          };
        }
        const va = Math.sqrt(oa2 + h * h);
        if (isSquare(oa2 + h * h) || !notWhole1(va)) return this.make(r);
        return {
          level: 3, calc: true,
          prompt: `${lead} Find the length of the sloping edge $VA$, correct to 1 decimal place.`,
          figure: pyramid({base: `$${s}$ ${u}`, height: `$${h}$`, slant: '$VA$', unknown: '$VA$'}),
          answer: {type: 'number', value: va, dp: 1, unit: u},
          hint: 'Triangle $VOA$ has a right angle at $O$. $OA$ is half of the diagonal of the base.',
          solution: [`$AC^2 = ${s}^2 + ${s}^2 = ${2 * s * s}$, so $OA^2 = \\left(\\tfrac{1}{2}AC\\right)^2 = \\dfrac{${2 * s * s}}{4} = ${oa2}$`, `$VA^2 = OA^2 + VO^2 = ${oa2} + ${h * h} = ${oa2 + h * h}$`, `$VA = ${calc(va)}$, so $VA = ${dp1(va)}$ ${u}`]
        };
      }
    },
    {
      // Two angles of depression: distance moved
      id: 'g-two-depressions', level: 3,
      make(r) {
        const h = r.int(4, 12) * 10;
        const a1 = r.pick([18, 20, 22, 24, 26, 28]), a2 = r.pick([38, 40, 42, 44, 46, 48]);
        const d1 = h / tanD(a1), d2 = h / tanD(a2), diff = d1 - d2;
        if (!notWhole1(diff)) return this.make(r);
        const place = r.pick(['cliff', 'tower', 'lighthouse']);
        const obj = r.pick(['boat', 'ship']);
        return {
          level: 3, calc: true,
          prompt: `A ${obj} is seen from the top of a vertical ${place} $${h}$ m above sea level, at an angle of depression of $${a1}^\\circ$. The ${obj} sails directly towards the ${place} until the angle of depression is $${a2}^\\circ$. Find the distance the ${obj} sails, correct to 1 decimal place.`,
          answer: {type: 'number', value: diff, dp: 1, unit: 'm'},
          hint: `Make two right-angled triangles with the same height $${h}$ m. Find the ${obj}'s distance from the ${place} each time, then subtract.`,
          solution: [`At first, $d_1 = \\dfrac{${h}}{\\tan ${a1}^\\circ} = ${calc(d1)}$ m`, `Later, $d_2 = \\dfrac{${h}}{\\tan ${a2}^\\circ} = ${calc(d2)}$ m`, `Distance sailed $= d_1 - d_2 = ${dp1(diff)}$ m (full calculator values kept until the end).`]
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
        figure: {view: [-1.9, 8.4, -0.9, 3.9], equal: true},
        beats: [
          {say: 'A lifeguard sits thirty metres up a tower and spots a swimmer, looking down at twenty degrees. How far away is the swimmer?',
            do: [{title: '3D trigonometry and elevation'}, {text: 'A lifeguard is $30$ m up. The swimmer is seen at $20^\\circ$ **below** the horizontal. How far away?'},
              {draw: [{poly: [[-1.4, 0], [0, 0], [0, 3], [-1.4, 3]], color: 'blue', fill: true}, {seg: [[-1.4, 0], [7.8, 0]], color: 'white'}]},
              {draw: [{seg: [[0, 3], [6.4, 0]], id: 'sight', color: 'orange'}, {point: [6.4, 0], color: 'pink'}]}]},
          {say: 'Angles like this, and diagonals inside boxes, come down to one skill.',
            do: [{highlight: 'sight'}, {text: 'One skill: find a **right-angled triangle**.', tone: 'accent'}]},
          {say: 'First, what does that twenty degrees mean?',
            do: [{text: 'Where is the angle measured from?', tone: 'muted'}]}
        ]
      },
      {
        chapter: 'Elevation and depression',
        layout: 'split',
        figure: {view: [-1.6, 8.4, -0.9, 4.9], equal: true},
        beats: [
          {say: 'Stand on the ground and look up at the top of a tower. The angle above the horizontal is the angle of elevation.',
            do: [{title: 'Elevation and depression'},
              {draw: [{seg: [[-1, 0], [7.8, 0]], color: 'white'}, {seg: [[7, 0], [7, 4]], color: 'white'}, {point: [0.5, 0], color: 'white'}, {point: [7, 4], color: 'white'}]},
              {draw: [{seg: [[0.5, 0], [7, 4]], id: 'up', color: 'orange'}, {angle: [[7, 0], [0.5, 0], [7, 4]], id: 'elev', color: 'yellow', label: '$x$'}]}]},
          {say: 'Now stand at the top and look down at the observer. The angle below the horizontal is the angle of depression.',
            do: [{draw: {seg: [[0.5, 4], [7, 4]], id: 'hz', color: 'muted', dashed: true}}, {draw: {angle: [[0.5, 4], [7, 4], [0.5, 0]], id: 'dep', color: 'pink', label: '$y$'}}]},
          {say: 'Both are measured from the horizontal, never from the vertical.',
            do: [{text: 'Measure from the **horizontal**, never the vertical.', tone: 'warn'}]},
          {say: 'The horizontals are parallel, so these alternate angles are equal: depression from the top equals elevation from the bottom.',
            do: [{math: '\\cpink{y} = \\cyellow{x}', id: 'alt', note: 'alternate angles'}, {box: 'alt'}]},
          {say: 'So copy any depression down to the ground, to put it inside your triangle.',
            do: [{text: 'Copy a depression angle down to the ground.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'split',
        figure: {view: [-1.9, 8.4, -0.9, 3.9], equal: true},
        beats: [
          {say: 'Back to the lifeguard. The thirty metre tower, the ground and the line of sight make a right-angled triangle.',
            do: [{title: 'The lifeguard'},
              {draw: [{poly: [[0, 0], [0, 3], [6.4, 0]], color: 'blue', fill: true}, {angle: [[6.4, 0], [0, 0], [0, 3]], right: true, color: 'white'}]},
              {draw: [{label: [0, 1.5], text: '$30$ m', anchor: 'w'}, {label: [3.2, 0], text: '$d$', anchor: 's', color: 'pink'}]}]},
          {say: 'The depression is twenty degrees, measured from a horizontal line. Copy it down, and there is twenty degrees at the swimmer.',
            do: [{draw: [{seg: [[0, 3], [7.4, 3]], color: 'muted', dashed: true}, {angle: [[7.4, 3], [0, 3], [6.4, 0]], color: 'yellow'}]},
              {draw: [{angle: [[0, 0], [6.4, 0], [0, 3]], color: 'yellow'}, {label: [5.5, 0.25], text: '$20^\\circ$', anchor: 'w', color: 'yellow'}]}]},
          {say: 'Thirty is opposite the angle and d is next to it. Opposite and adjacent: that is tangent.',
            do: [{math: '\\tan 20^\\circ = \\dfrac{30}{d}', id: 'e1'}]},
          {say: 'd is underneath, so swap places: d equals thirty divided by tan twenty.',
            do: [{math: 'd = \\dfrac{30}{\\tan 20^\\circ}', id: 'e2'}]},
          {say: 'Thirty divided by tan twenty is eighty two point four two four, and so on.',
            do: [{math: '= 82.424\\ldots', id: 'e3'}]},
          {say: 'The swimmer is about eighty two point four metres away, to one decimal place.',
            do: [{math: 'd = 82.4 \\text{ m}', id: 'e4'}, {box: 'e4'}]}
        ]
      },
      {
        chapter: 'Inside a box',
        layout: 'split',
        figure: {view: [-1.3, 8.6, -1, 5.7], equal: true},
        beats: [
          {say: 'Now solids. This box is eight centimetres long, six wide and five tall. How long is the diagonal A G?',
            do: [{title: 'The space diagonal'},
              {draw: [...cubeEdges(), ...cubeLabels()]},
              {draw: [{label: [2.5, 0], text: '$8$', anchor: 's'}, {label: [5.9, 0.65], text: '$6$', anchor: 'se'}, {label: [6.8, 2.8], text: '$5$', anchor: 'e'}, {seg: [V.A, V.G], id: 'ag', color: 'orange'}]}]},
          {say: 'Pythagoras needs a flat right-angled triangle, and A G is not the side of one yet. So we build one, in two steps.',
            do: [{highlight: 'ag'}, {text: 'Build flat right-angled triangles.'}]},
          {say: 'Step one: across the base. A B C has its right angle at B.',
            do: [{draw: {seg: [V.A, V.C], id: 'ac', color: 'pink', dashed: true}}, {highlight: 'ac'}]},
          {say: 'A C squared is eight squared plus six squared, which is a hundred. So A C is ten.',
            do: [{math: 'AC^2 = 8^2 + 6^2 = 100', id: 'a1'}, {math: 'AC = 10', id: 'a2'}]},
          {say: 'Step two: stand a triangle up on A C. C G is vertical, so the angle at C is a right angle.',
            do: [{draw: [{poly: [V.A, V.C, V.G], color: 'pink', fill: true}, {angle: [V.A, V.C, V.G], right: true, color: 'white'}]}]},
          {say: 'A G squared is ten squared plus five squared, a hundred and twenty five. A G is eleven point two centimetres.',
            do: [{math: 'AG^2 = 10^2 + 5^2 = 125', id: 'a3'}, {math: 'AG = 11.2 \\text{ cm}', id: 'a4'}, {box: 'a4'}]},
          {say: 'In short: across the floor, then up. Diagonal squared is length squared plus width squared plus height squared.',
            do: [{clear: 'board'}, {math: 'D^2 = l^2 + w^2 + h^2', id: 'f'}, {box: 'f'}]}
        ]
      },
      {
        chapter: 'The angle to a plane',
        layout: 'split',
        figure: {view: [-1.3, 8.6, -1, 5.7], equal: true},
        beats: [
          {say: 'What is the angle between A G and the base? A line meets a plane at the angle it makes with its shadow on the plane.',
            do: [{title: 'Angle between a line and a plane'},
              {draw: [...cubeEdges(), ...cubeLabels(), {seg: [V.A, V.G], color: 'orange'}]}]},
          {say: 'Shine a light from above. The shadow of A G is A C, so the angle we want is at A, between A G and A C.',
            do: [{draw: [{seg: [V.A, V.C], color: 'pink', dashed: true}, {angle: [V.G, V.A, V.C], color: 'yellow', label: '$\\theta$'}]}]},
          {say: 'Triangle A C G has its right angle at C. Opposite theta is C G, which is five. Adjacent is A C, which is ten.',
            do: [{draw: [{poly: [V.A, V.C, V.G], color: 'pink', fill: true}, {angle: [V.A, V.C, V.G], right: true, color: 'white'}]}, {math: '\\tan\\theta = \\dfrac{5}{10}', id: 't1'}]},
          {say: 'Tangent theta is a half, so theta is the inverse tangent of a half: twenty six point six degrees.',
            do: [{math: '\\theta = \\tan^{-1}(0.5) = 26.6^\\circ', id: 't2'}, {box: 't2'}]},
          {say: 'A common slip is using eight, the edge A B. But A B is not the shadow of A G. A C is.',
            do: [{math: '\\tan\\theta = \\dfrac{5}{8}', id: 'w', note: 'wrong: $AB$ is not the shadow'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. A box measures three by four by twelve centimetres.',
            do: [{title: 'Your turn'}, {text: 'A cuboid is $3$ cm by $4$ cm by $12$ cm.'}]},
          {say: 'Find its space diagonal. Across the base first, then up.',
            do: [{try: 'Find the space diagonal of a $3$ by $4$ by $12$ cm cuboid.', seconds: 10}]},
          {say: 'Across the base: three squared plus four squared is twenty five, so five. Then five squared plus twelve squared is a hundred and sixty nine. The diagonal is thirteen centimetres.',
            do: [{answer: '$5^2 + 12^2 = 169$, so the diagonal is $13$ cm'}]}
        ]
      },
      {
        chapter: 'Exam style: a pyramid',
        layout: 'split',
        figure: {view: [-1.6, 8.2, -1, 5.6], equal: true},
        beats: [
          {say: 'Exam style. A pyramid has a square base of side twelve centimetres, and apex V eight centimetres above the centre O. Find the angle between V A and the base.',
            do: [{title: 'A pyramid'}, {draw: [...pyrEdges(), ...pyrLabels(), {point: P.O, label: '$O$', anchor: 'se', color: 'white'}]},
              {draw: [{label: mid(P.A, P.B), text: '$12$', anchor: 's'}, {seg: [P.V, P.O], id: 'vo', color: 'muted', dashed: true, label: '$8$', anchor: 'e'}]}]},
          {say: 'V O is vertical and O is the centre, so triangle V O A has a right angle at O. The shadow of V A on the base is O A.',
            do: [{draw: [{seg: [P.O, P.A], id: 'oa', color: 'pink', dashed: true}, {angle: [P.V, P.O, P.A], right: true, color: 'white'}, {angle: [P.V, P.A, P.O], color: 'yellow'}, {label: [1.3, 0.8], text: '$\\theta$', anchor: 'c', color: 'yellow'}]}]},
          {say: 'We need O A, half the base diagonal. First the whole diagonal: twelve squared plus twelve squared is two hundred and eighty eight.',
            do: [{math: 'AC^2 = 12^2 + 12^2 = 288', id: 'p1'}, {math: 'AC = 16.97\\ldots', id: 'p2'}]},
          {say: 'O is the middle of A C, so O A is half of it: eight point four eight five.',
            do: [{math: 'OA = 8.485\\ldots', id: 'p3'}]},
          {say: 'A common slip is using twelve, or the whole diagonal. The shadow runs only to the centre.',
            do: [{math: '\\tan\\theta = \\dfrac{8}{12}', id: 'pw', note: 'wrong: not the shadow'}, {strike: 'pw'}]},
          {say: 'The height is opposite theta and O A is adjacent. Tangent theta is eight over eight point four eight five.',
            do: [{math: '\\tan\\theta = \\dfrac{8}{8.485\\ldots}', id: 'p4'}]},
          {say: 'Theta is the inverse tangent: forty three point three degrees, a bit under forty five, as expected.',
            do: [{math: '\\theta = 43.3^\\circ', id: 'p5'}, {box: 'p5'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Elevation and depression are measured from the horizontal, and a depression equals the elevation back at the ground.',
            do: [{title: 'Recap'}, {text: 'Elevation and depression: from the **horizontal**. Depression = elevation.'}]},
          {say: 'In a solid, find a flat right-angled triangle: across the base, then up. An angle to a plane uses the shadow of the line.',
            do: [{math: 'D^2 = l^2 + w^2 + h^2', id: 'r1'}, {math: '\\tan\\theta = \\dfrac{\\text{height}}{\\text{shadow}}', id: 'r2'}]},
          {say: 'Sketch it, draw the triangle flat, label it, and then use Pythagoras or tangent.',
            do: [{text: 'Sketch, flatten the triangle, label, then calculate.', tone: 'accent'}]}
        ]
      }
    ]
  }
};
