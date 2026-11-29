// Similar and congruent shapes (0580 C4.1/C4.4, 0607 C5.1/C5.3): meaning of similar/congruent, scale factors, missing
// lengths (turned shapes, parallel line in a triangle, crossing lines, shadows). Congruence criteria are no longer in the
// syllabus; proving similarity (E4.4.3) and area/volume factors (E4.4.2) are Extended ('similar-solids').
import {tex, gcd, roundTo} from '../../js/gen.js';

// ---- Helpers ----
const R3 = x => Math.round(x * 1000) / 1000;
const num = x => tex.num(roundTo(x, 6));
const DIRS = ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'];
/** Compass anchor pointing along (dx, dy). */
const dirOf = (dx, dy) => DIRS[((Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) % 8) + 8) % 8];
/** Labels that are an unknown ($x$, $y$, $h$, $?$) are drawn in pink. */
const isVar = t => /^\$([a-z]|\?)\$$/.test(t);
const lerp = (P, Q, t) => [R3(P[0] + t * (Q[0] - P[0])), R3(P[1] + t * (Q[1] - P[1]))];
const mid = (P, Q) => lerp(P, Q, 0.5);
const box = pts => [Math.min(...pts.map(p => p[0])), Math.max(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[1]))];

/** Triangle: base b on the x-axis, l from the left end to the apex, r from the right end. */
function triFrom(b, l, r) {
  const x = (b * b + l * l - r * r) / (2 * b);
  return [[0, 0], [b, 0], [x, Math.sqrt(Math.max(0, l * l - x * x))]];
}

/** Scale, mirror, turn `rot`°, then put the bounding box's lower-left corner at `at`. */
function place(V, {s = 1, flip = false, rot = 0, at = [0, 0]} = {}) {
  const c = Math.cos(rot * Math.PI / 180), sn = Math.sin(rot * Math.PI / 180);
  const P = V.map(([x, y]) => [(flip ? -x : x) * s, y * s]).map(([x, y]) => [x * c - y * sn, x * sn + y * c]);
  const [mx, , my] = box(P);
  return P.map(([x, y]) => [R3(x - mx + at[0]), R3(y - my + at[1])]);
}

/** Outward anchor for the side PQ of a shape whose centre is G. */
function outward(P, Q, G) {
  const M = mid(P, Q);
  let nx = Q[1] - P[1], ny = P[0] - Q[0];
  if (nx * (M[0] - G[0]) + ny * (M[1] - G[1]) < 0) { nx = -nx; ny = -ny; }
  return dirOf(nx, ny);
}

/** Triangle V: sides[i] labels side Vi→Vi+1 outside, arcs[i] colours an angle mark at Vi, names[i] a vertex letter. */
function triItems(V, {sides = [], color = 'blue', id = '', arcs = [], names = [], fill = true} = {}) {
  const G = [(V[0][0] + V[1][0] + V[2][0]) / 3, (V[0][1] + V[1][1] + V[2][1]) / 3];
  const tag = (o, sfx) => (id ? {...o, id: id + sfx} : o);
  const items = [tag({poly: V, color, fill}, '')];
  for (let i = 0; i < 3; i++) {
    const P = V[i], Q = V[(i + 1) % 3];
    if (sides[i]) items.push(tag({label: mid(P, Q), text: sides[i], anchor: outward(P, Q, G), color: isVar(sides[i]) ? 'pink' : 'white'}, `-s${i}`));
  }
  for (let i = 0; i < 3; i++) if (arcs[i]) items.push(tag({angle: [V[(i + 2) % 3], V[i], V[(i + 1) % 3]], color: arcs[i]}, `-a${i}`));
  for (let i = 0; i < 3; i++) if (names[i]) items.push({point: V[i], label: `$${names[i]}$`, anchor: dirOf(V[i][0] - G[0], V[i][1] - G[1]), color: 'white'});
  return items;
}
const labelsOf = (V, opts) => triItems(V, opts).filter(it => !it.poly);
const arcsOf = (V, arcs, id = '') => triItems(V, {arcs, id}).filter(it => it.angle);

/** A triangle [base, left, right] and a copy scaled by k (maybe flipped/turned) beside it, one scale, ~9 × 4 units. */
function pairFig(sides, k, {lab1 = [], lab2 = [], names1 = [], names2 = [], arcs = [], flip = false, rot = 0}) {
  const T = triFrom(...sides);
  const b1 = box(place(T)), b2 = box(place(T, {s: k, flip, rot}));
  const w1 = b1[1] - b1[0], h1 = b1[3] - b1[2], w2 = b2[1] - b2[0], h2 = b2[3] - b2[2];
  const s = Math.min(8.4 / (w1 + w2), 4.2 / Math.max(h1, h2)), gap = 2.6;
  const V1 = place(T, {s}), V2 = place(T, {s: s * k, flip, rot, at: [R3(w1 * s + gap), 0]});
  return {view: [-1.5, R3(w1 * s + gap + w2 * s + 1.5), -1, R3(Math.max(h1, h2) * s + 0.9)], equal: true, items: [
    ...triItems(V1, {sides: lab1, names: names1, arcs}), ...triItems(V2, {sides: lab2, names: names2, arcs})]};
}

/** Two similar rectangles side by side (w1 × h1 and w2 × h2), labels = [w1, h1, w2, h2] as TeX. */
function rectPair(w1, h1, w2, h2, labels) {
  const s = Math.min(8.4 / (w1 + w2), 4.2 / Math.max(h1, h2)), gap = 2.3;
  const W1 = R3(w1 * s), H1 = R3(h1 * s), W2 = R3(w2 * s), H2 = R3(h2 * s), x2 = R3(W1 + gap);
  const lab = (at, text, anchor) => ({label: at, text, anchor, color: isVar(text) ? 'pink' : 'white'});
  return {view: [-1.7, R3(x2 + W2 + 0.8), -1, R3(Math.max(H1, H2) + 0.7)], equal: true, items: [
    {rect: [[0, 0], W1, H1], color: 'blue', fill: true}, {rect: [[x2, 0], W2, H2], color: 'blue', fill: true},
    lab([R3(W1 / 2), 0], labels[0], 's'), lab([0, R3(H1 / 2)], labels[1], 'w'),
    lab([R3(x2 + W2 / 2), 0], labels[2], 's'), lab([x2, R3(H2 / 2)], labels[3], 'w')]};
}

/** Triangle ABC (angle B = theta), D on AB and E on AC with AD = t·AB and DE ∥ BC; `lab` = {ad, db, ae, ec, de, bc}. */
function nestedFig({AB, BC, t, theta = 60, names = 'ABCDE', lab = {}}) {
  const th = theta * Math.PI / 180, ax = AB * Math.cos(th), ay = AB * Math.sin(th);
  const s = Math.min(6.4 / Math.max(BC, ax), 4.2 / ay);
  const B = [0, 0], C = [R3(BC * s), 0], A = [R3(ax * s), R3(ay * s)];
  const D = lerp(A, B, t), E = lerp(A, C, t);
  const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const items = [{poly: [A, B, C], color: 'blue', fill: true}, {seg: [D, E], color: 'orange'}];
  const L = (P, Q, text, anchor) => text && items.push({label: mid(P, Q), text, anchor: anchor || outward(P, Q, G), color: isVar(text) ? 'pink' : 'white'});
  L(A, D, lab.ad); L(D, B, lab.db); L(A, E, lab.ae); L(E, C, lab.ec); L(D, E, lab.de, 's'); L(B, C, lab.bc);
  const nm = (P, n, anchor) => items.push({point: P, label: `$${n}$`, anchor, color: 'white'});
  nm(A, names[0], 'n'); nm(B, names[1], 'sw'); nm(C, names[2], 'se'); nm(D, names[3], outward(A, B, G)); nm(E, names[4], outward(A, C, G));
  return {view: [-1.5, R3(Math.max(C[0], A[0]) + 1.5), -1, R3(A[1] + 0.9)], equal: true, items};
}

/** AB ∥ DE, AE and BD cross at C, EDC = ABC × k (A↔E, B↔D); `lab` = {ab, ac, bc, de, ce, cd}. */
function hourglassFig({AB, AC, BC, k, lab = {}}) {
  const T = triFrom(AB, AC, BC), x = T[2][0], y = T[2][1];
  let A = [-x, y], B = [AB - x, y], E = [k * x, -k * y], D = [-k * (AB - x), -k * y];
  const bb = box([A, B, D, E, [0, 0]]);
  const s = Math.min(4.6 / (bb[3] - bb[2]), 8 / (bb[1] - bb[0]));
  const f = P => [R3((P[0] - bb[0]) * s), R3((P[1] - bb[2]) * s)];
  const C = f([0, 0]);
  [A, B, D, E] = [A, B, D, E].map(f);
  const top = triItems([A, B, C], {sides: [lab.ab, lab.bc, lab.ac]});
  const bot = triItems([D, E, C], {sides: [lab.de, lab.ce, lab.cd]});
  const Gt = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], Gb = [(D[0] + E[0] + C[0]) / 3, (D[1] + E[1] + C[1]) / 3];
  const nm = (P, n, anchor) => ({point: P, label: `$${n}$`, anchor, color: 'white'});
  return {view: [-1.5, R3((bb[1] - bb[0]) * s + 1.5), -1, R3((bb[3] - bb[2]) * s + 0.9)], equal: true, items: [...top, ...bot,
    nm(A, 'A', dirOf(A[0] - Gt[0], A[1] - Gt[1])), nm(B, 'B', dirOf(B[0] - Gt[0], B[1] - Gt[1])), nm(C, 'C', 'e'),
    nm(D, 'D', dirOf(D[0] - Gb[0], D[1] - Gb[1])), nm(E, 'E', dirOf(E[0] - Gb[0], E[1] - Gb[1]))]};
}

/** A short object (h1 tall, shadow s1) and a tall one (h2, shadow s2), drawn to one scale; lab = [h1, s1, h2, s2]. */
function shadowFig(h1, s1, h2, s2, lab) {
  const gap = 2.6, sc = Math.min(4 / h2, (9 - gap) / (s1 + s2));
  const x2 = R3(s1 * sc + gap), P = [[0, 0], [0, R3(h1 * sc)], [R3(s1 * sc), 0]], T = [[x2, 0], [x2, R3(h2 * sc)], [R3(x2 + s2 * sc), 0]];
  const L = (at, text, anchor) => ({label: at, text, anchor, color: isVar(text) ? 'pink' : 'white'});
  return {view: [-1.7, R3(T[2][0] + 0.9), -1, R3(h2 * sc + 0.7)], equal: true, items: [
    {seg: [[0, 0], [R3(P[2][0] + 0.4), 0]], color: 'muted'}, {seg: [[x2, 0], [R3(T[2][0] + 0.4), 0]], color: 'muted'},
    {seg: [P[0], P[1]], color: 'orange'}, {seg: [T[0], T[1]], color: 'green'},
    {seg: [P[1], P[2]], color: 'yellow', dashed: true}, {seg: [T[1], T[2]], color: 'yellow', dashed: true},
    {angle: [P[2], P[0], P[1]], right: true, color: 'muted'}, {angle: [T[2], T[0], T[1]], right: true, color: 'muted'},
    L([0, R3(h1 * sc / 2)], lab[0], 'w'), L([R3(s1 * sc / 2), 0], lab[1], 's'),
    L([x2, R3(h2 * sc / 2)], lab[2], 'w'), L([R3(x2 + s2 * sc / 2), 0], lab[3], 's')]};
}

/** p/q as TeX: a decimal if it has at most 2 d.p., else a fraction. */
const kTex = (p, q) => (Number.isInteger(roundTo(p / q * 100, 6)) ? num(p / q) : `\\dfrac{${p / gcd(p, q)}}{${q / gcd(p, q)}}`);

// [base, left, right] with angles about 40°–85°.
const SHAPES = [[6, 4, 5], [7, 5, 6], [8, 5, 7], [8, 6, 7], [9, 7, 8], [7, 6, 5], [6, 5, 4], [10, 8, 7]];

// ---- Video figures (coordinates computed once from the helpers above) ----
/** A "photo" of a house, 3 × 2 units before scaling by sx across and sy up, lower-left corner at o. */
function photo([x, y], sx, sy, id) {
  return [
    {rect: [[x, y], R3(3 * sx), R3(2 * sy)], color: 'white', id: `${id}-f`},
    {rect: [[R3(x + 0.95 * sx), R3(y + 0.15 * sy)], R3(1.1 * sx), R3(0.85 * sy)], color: 'orange', fill: true},
    {rect: [[R3(x + 1.35 * sx), R3(y + 0.15 * sy)], R3(0.3 * sx), R3(0.45 * sy)], color: 'yellow', fill: true},
    {poly: [[R3(x + 0.75 * sx), R3(y + 1.0 * sy)], [R3(x + 1.5 * sx), R3(y + 1.7 * sy)], [R3(x + 2.25 * sx), R3(y + 1.0 * sy)]], color: 'pink', fill: true}
  ];
}
const TRI2 = triFrom(4, 3, 3.5);                                   // sides 4 (base), 3.5 (right), 3 (left)
const V2s = place(TRI2, {s: 0.8, at: [0, 5.6]}), V2b = place(TRI2, {s: 1.6, at: [0, 0]});
const V2c = place(TRI2, {s: 0.8, flip: true, at: [4.4, 5.6]});
const ARCS = ['yellow', 'pink', 'green'];
const TRI3 = triFrom(6, 4, 5);                                     // sides 6 (base), 5 (right), 4 (left)
const V3s = place(TRI3, {s: 0.7, at: [0, 4.8]}), V3b = place(TRI3, {s: 1.05, at: [0, 0]});
const TRI4 = triFrom(7, 5, 6);                                     // AB = 7, BC = 6, CA = 5
const V4s = place(TRI4, {s: 0.55, at: [0, 4.9]}), V4b = place(TRI4, {s: 0.825, rot: 200, at: [1.4, 0]});
const [B6, C6, A6] = place(triFrom(12.5, 10, 11), {s: 0.64});     // BC = 12.5, AB = 10 (AD 4 + DB 6)
const D6 = lerp(A6, B6, 0.4), E6 = lerp(A6, C6, 0.4);
const shift = (P, dx, dy) => [R3(P[0] + dx), R3(P[1] + dy)];
const [A6c, D6c, E6c] = [A6, D6, E6].map(P => shift(P, 3.6, 3.4));
const G6 = [(A6[0] + B6[0] + C6[0]) / 3, (A6[1] + B6[1] + C6[1]) / 3];

export default {
  id: 'similarity',
  title: 'Similar and congruent shapes',
  unit: 'geometry',
  tier: 'core',
  requires: ['ratio', 'angles'],
  syllabus: {'0580': ['C4.1', 'C4.4', 'E4.1', 'E4.4'], '0607': ['C5.1', 'C5.3', 'E5.1', 'E5.3']},
  summary: 'Recognise similar and congruent shapes, and use the scale factor between similar shapes to find missing lengths.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Maps, scale models, photo prints and architects’ plans all rely on one idea: change the size, keep the shape. Similar shapes let you work out lengths you cannot measure directly, like the height of a tree from the length of its shadow.',
    sections: [
      {
        title: 'Similar and congruent',
        body: [
          'Two shapes are **similar** when one is an enlargement of the other. Matching angles are equal, and every length is multiplied by the same number, the **scale factor**.',
          'A rectangle $3$ cm by $2$ cm and a rectangle $6$ cm by $4$ cm are similar: every length is multiplied by $2$. A rectangle $6$ cm by $2$ cm is not similar to them, because only one direction was stretched, so the shape has changed.',
          'Two shapes are **congruent** when they are exactly the same shape and the same size. One may be turned round or flipped over, but every side and every angle matches. Congruent shapes are similar shapes with scale factor $1$.'
        ],
        tip: 'Enlarging never changes angles. A $40^\\circ$ angle stays $40^\\circ$, whatever the scale factor.'
      },
      {
        title: 'Scale factor and missing lengths',
        body: [
          'Find one pair of matching sides where you know both lengths. The scale factor is the new length divided by the matching old length.',
          'Multiply any other length by the scale factor to find its match on the new shape. To go back from the new shape to the old one, divide by the scale factor instead.',
          'If $4$ cm matches $10$ cm, the scale factor is $10 \\div 4 = 2.5$, and a side of $6$ cm matches $6 \\times 2.5 = 15$ cm.'
        ],
        formula: 'k = \\dfrac{\\text{new length}}{\\text{matching old length}}',
        tip: 'Sense check: a scale factor bigger than $1$ makes every length bigger, and a scale factor between $0$ and $1$ makes every length smaller.'
      },
      {
        title: 'Which sides match?',
        body: [
          'Matching sides are not always in the same position on the page: one shape may be turned or flipped. Use the angles. A side matches the side that lies between the same two angles.',
          'When triangles are named, the order of the letters tells you. If triangle $ABC$ is similar to triangle $PQR$, then $A$ matches $P$, $B$ matches $Q$ and $C$ matches $R$, so $AB$ matches $PQ$, $BC$ matches $QR$ and $AC$ matches $PR$.',
          'The shortest side always matches the shortest side, and the longest matches the longest.'
        ],
        tip: 'Sketch the two shapes the same way round and label the matching sides before you calculate.'
      },
      {
        title: 'Triangles inside triangles',
        body: [
          'A line drawn parallel to one side of a triangle cuts off a small triangle that is similar to the big one. They share one angle, and the parallel lines make the other angles equal.',
          'The sides of the big triangle are **whole** sides. If $AD = 4$ cm and $DB = 6$ cm, the side matching $AD$ is $AB = 10$ cm, not $6$ cm.',
          'Shadows work the same way: at the same moment, a stick and a tree make similar triangles with their shadows, so you can find the tree’s height without climbing it.'
        ],
        tip: 'Draw the small triangle again on its own, beside the big one, before you match the sides.'
      }
    ],
    keyFacts: [
      {label: 'Scale factor', tex: 'k = \\dfrac{\\text{new length}}{\\text{matching old length}}'},
      {label: 'Similar shapes', tex: '\\text{matching angles equal, every length} \\times k'},
      {label: 'Congruent shapes', tex: '\\text{same shape and same size } (k = 1)'},
      {label: 'A length on the new shape', tex: '\\text{new} = \\text{old} \\times k'},
      {label: 'A length on the original shape', tex: '\\text{old} = \\text{new} \\div k'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Finding a length with a whole-number scale factor',
      level: 1,
      question: 'A triangle has sides $3$ cm, $4$ cm and $6$ cm. A similar triangle has its shortest side $9$ cm. Find the length of its longest side.',
      steps: [
        {text: 'Similar shapes keep their sides in the same order of size, so the shortest side matches the shortest side: $3$ cm matches $9$ cm.'},
        {text: 'The scale factor is the new length divided by the matching old length.', tex: 'k = \\dfrac{9}{3} = 3'},
        {text: 'Every length is multiplied by the same scale factor, so the longest side becomes $6 \\times 3$.', tex: '6 \\times 3 = 18'},
        {text: 'Check: the middle side becomes $4 \\times 3 = 12$ cm, and $9 < 12 < 18$, so the order of sizes is kept.'}
      ],
      answer: '$18$ cm'
    },
    {
      title: 'Going to a smaller triangle',
      level: 2,
      question: 'Triangles $ABC$ and $PQR$ are similar, with $A$, $B$ and $C$ matching $P$, $Q$ and $R$. $AB = 12$ cm, $BC = 9$ cm and $PQ = 8$ cm. Find $QR$.',
      steps: [
        {text: 'The order of the letters gives the matching sides: $PQ$ matches $AB$, and $QR$ matches $BC$.'},
        {text: 'We know both $AB$ and $PQ$, so they give the scale factor from $ABC$ to $PQR$. It is less than $1$ because $PQR$ is the smaller triangle.', tex: 'k = \\dfrac{8}{12} = \\dfrac{2}{3}'},
        {text: 'Multiply the matching side by the scale factor.', tex: 'QR = 9 \\times \\dfrac{2}{3} = 6'},
        {text: 'Another way to see it: in triangle $ABC$, $BC$ is $\\frac{3}{4}$ of $AB$. Similar shapes keep these ratios, so $QR = \\frac{3}{4} \\times 8 = 6$ too.'}
      ],
      answer: '$QR = 6$ cm'
    },
    {
      title: 'Exam-style: a parallel line inside a triangle',
      level: 3,
      question: 'In triangle $ABC$, $D$ lies on $AB$ and $E$ lies on $AC$, with $DE$ parallel to $BC$. Triangle $ADE$ is similar to triangle $ABC$. $AD = 3$ cm, $DB = 5$ cm and $DE = 4.5$ cm. (a) Find $BC$. (b) $AC = 9.6$ cm. Find $EC$.',
      steps: [
        {text: '$AD$ in the small triangle matches $AB$ in the big triangle, and $AB$ is the **whole** side.', tex: 'AB = 3 + 5 = 8'},
        {text: 'The scale factor from the small triangle to the big one is new length over old length.', tex: 'k = \\dfrac{8}{3}'},
        {text: '(a) $BC$ matches $DE$, so multiply by the scale factor.', tex: 'BC = 4.5 \\times \\dfrac{8}{3} = 12'},
        {text: '(b) $AE$ matches $AC$. Going from the big triangle back to the small one, divide by the scale factor.', tex: 'AE = 9.6 \\div \\dfrac{8}{3} = 9.6 \\times \\dfrac{3}{8} = 3.6'},
        {text: '$EC$ is the rest of the side $AC$.', tex: 'EC = 9.6 - 3.6 = 6'},
        {text: 'Check: $AE : EC = 3.6 : 6 = 3 : 5$, the same as $AD : DB$, as it should be when $DE$ is parallel to $BC$.'}
      ],
      answer: '(a) $12$ cm (b) $6$ cm'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'A $4$ cm by $6$ cm rectangle is enlarged so that $4$ cm becomes $10$ cm. "That is $6$ more, so $6$ cm becomes $12$ cm."',
      right: 'Scale factor $10 \\div 4 = 2.5$, so $6$ cm becomes $6 \\times 2.5 = 15$ cm.',
      why: 'Similar shapes are enlargements: every length is **multiplied** by the same number. Adding the same amount changes the shape: a $4$ by $6$ rectangle has sides in the ratio $2:3$, but adding $6$ to each side gives $10$ by $12$, which is $5:6$.'
    },
    {
      wrong: '$DE$ is parallel to $BC$, $AD = 4$, $DB = 6$ and $DE = 5$: "scale factor $6 \\div 4 = 1.5$, so $BC = 7.5$."',
      right: 'The side matching $AD$ is the whole of $AB = 4 + 6 = 10$. Scale factor $10 \\div 4 = 2.5$, so $BC = 5 \\times 2.5 = 12.5$.',
      why: 'The big triangle is $ABC$, so its sides are whole sides such as $AB$. $DB$ is only part of a side: it is not a side of either triangle.'
    },
    {
      wrong: 'Matching sides by where they sit on the page: "both are at the bottom, so they match", when one triangle has been turned round.',
      right: 'Match sides using the angles (or the order of the letters): a side matches the side between the same two angles.',
      why: 'Turning or flipping a shape moves its sides around the page but does not change which angles each side joins. Check: the shortest side must match the shortest side.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Rectangle $A$ is $6$ cm long and $4$ cm high. Rectangle $B$ is similar to $A$. It is $10$ cm high and $x$ cm long. Find $x$.',
      figure: rectPair(6, 4, 15, 10, ['$6$ cm', '$4$ cm', '$x$', '$10$ cm']),
      answer: {type: 'number', value: 15, unit: 'cm'},
      hint: 'Use the two heights, which you know for both rectangles, to find the scale factor first.',
      solution: ['Heights: $4 \\to 10$, so the scale factor is $10 \\div 4 = 2.5$.', '$x = 6 \\times 2.5 = 15$ cm']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A rectangle measures $3$ cm by $5$ cm. It is enlarged to a similar rectangle whose shorter side is $6$ cm. How long is the longer side of the new rectangle?',
      answer: {type: 'mcq', choices: ['$10$ cm', '$8$ cm', '$2.5$ cm', '$30$ cm'], correct: 0,
        why: {1: 'You added $3$ to each side. Similar shapes are made by **multiplying**: $3 \\to 6$ is $\\times 2$, so $5 \\to 10$. A $6$ by $8$ rectangle is a different shape.',
          2: 'You divided by the scale factor. The new rectangle is bigger, so its longer side must be more than $5$ cm.',
          3: 'You multiplied by $6$, the new length. The scale factor is $6 \\div 3 = 2$.'}},
      hint: 'How many times bigger is the shorter side now? Every length grows by that same factor.',
      solution: ['Shorter side: $3 \\to 6$, so the scale factor is $6 \\div 3 = 2$.', 'Longer side: $5 \\times 2 = 10$ cm']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Triangles $ABC$ and $PQR$ are similar, with $A$, $B$ and $C$ matching $P$, $Q$ and $R$. Every side of $PQR$ is twice as long as the matching side of $ABC$. Angle $B = 64^\\circ$. Find angle $Q$.',
      answer: {type: 'number', value: 64, unit: '°'},
      hint: 'An enlargement multiplies lengths. What does it do to angles?',
      solution: ['Enlarging a shape multiplies every length by the scale factor, but the shape stays the same, so the angles do not change.', 'Angle $Q$ matches angle $B$, so angle $Q = 64^\\circ$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Triangle $P$ has sides $4$ cm, $5$ cm and $6$ cm. Triangle $Q$ has sides $8$ cm, $10$ cm and $12$ cm. Triangle $R$ has sides $6$ cm, $4$ cm and $5$ cm, and is drawn the other way round. Which statement is true?',
      figure: (() => {
        const T = triFrom(6, 4, 5);
        const P = place(T, {s: 0.45}), R = place(T, {s: 0.45, flip: true, rot: 160, at: [4, 0]}), Q = place(T, {s: 0.9, at: [7.6, 0]});
        return {view: [-0.8, R3(box(Q)[1] + 0.8), -0.8, R3(box(Q)[3] + 0.8)], equal: true, items: [
          {poly: P, color: 'blue', fill: true, label: '$P$'}, {poly: R, color: 'blue', fill: true, label: '$R$'}, {poly: Q, color: 'blue', fill: true, label: '$Q$'}]};
      })(),
      answer: {type: 'mcq', choices: ['$P$ and $R$ are congruent, and $P$ and $Q$ are similar.', '$P$ and $Q$ are congruent.',
        '$P$ and $R$ are not congruent, because $R$ is the other way round.', '$P$ and $Q$ are not similar, because their sides are different lengths.'], correct: 0,
      why: {1: 'Congruent shapes are the same size as well as the same shape. $Q$ is twice as big as $P$.',
        2: 'Turning or flipping a shape does not change its size or shape. $R$ has the same three sides as $P$, so it is congruent to $P$.',
        3: 'Similar shapes can be different sizes. Every side of $Q$ is $2 \\times$ the matching side of $P$, so they are similar.'}},
      hint: 'Congruent means same shape and same size. Similar means every length is multiplied by the same number.',
      solution: ['$R$ has exactly the same sides as $P$ ($4$, $5$ and $6$ cm), just turned round, so $P$ and $R$ are congruent.', 'Each side of $Q$ is $2 \\times$ the matching side of $P$: $4 \\to 8$, $5 \\to 10$, $6 \\to 12$. So $P$ and $Q$ are similar (but not congruent).']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Triangles $ABC$ and $PQR$ are similar, with $A$, $B$ and $C$ matching $P$, $Q$ and $R$. $AB = 8$ cm, $AC = 6$ cm, $PQ = 12$ cm and $PR = x$ cm. Find $x$.',
      figure: pairFig([8, 6, 7], 1.5, {lab1: ['$8$ cm', '', '$6$ cm'], lab2: ['$12$ cm', '', '$x$'], names1: ['A', 'B', 'C'], names2: ['P', 'Q', 'R'], flip: true}),
      answer: {type: 'number', value: 9, unit: 'cm'},
      hint: 'The letters tell you which sides match: $PQ$ matches $AB$. Which side matches $PR$?',
      solution: ['$PQ$ matches $AB$, so the scale factor is $12 \\div 8 = 1.5$.', '$PR$ matches $AC$: $x = 6 \\times 1.5 = 9$ cm']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Two triangles are similar. A side of $18$ cm on the larger triangle matches a side of $12$ cm on the smaller triangle. Another side of the larger triangle is $21$ cm. Find the matching side of the smaller triangle.',
      answer: {type: 'number', value: 14, unit: 'cm'},
      hint: 'Going from the larger triangle to the smaller one, the scale factor is less than $1$.',
      solution: ['Scale factor from larger to smaller: $k = \\dfrac{12}{18} = \\dfrac{2}{3}$', '$21 \\times \\dfrac{2}{3} = 14$ cm', 'Check: $14 < 21$, as it should be on the smaller triangle.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The two triangles are similar. Equal angles are marked in the same colour. The small triangle has sides $5$ cm, $7$ cm and $8$ cm. Two sides of the large triangle are $10$ cm and $y$ cm. Find $y$.',
      figure: pairFig([8, 5, 7], 2, {lab1: ['$8$ cm', '$7$ cm', '$5$ cm'], lab2: ['', '$y$', '$10$ cm'], arcs: ARCS, rot: 205, flip: true}),
      answer: {type: 'number', value: 14, unit: 'cm'},
      hint: 'Match each side by the two angles at its ends. Which side of the small triangle lies between the same two angles as $10$ cm?',
      solution: ['$10$ cm lies between the same two angles as the $5$ cm side, so the scale factor is $10 \\div 5 = 2$.', '$y$ lies between the same two angles as the $7$ cm side (not the $8$ cm side).', '$y = 7 \\times 2 = 14$ cm']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A photo is $15$ cm wide and $10$ cm tall. It is enlarged to a similar photo that is $24$ cm wide. How tall is the enlarged photo?',
      figure: rectPair(15, 10, 24, 16, ['$15$ cm', '$10$ cm', '$24$ cm', '$h$']),
      answer: {type: 'number', value: 16, unit: 'cm'},
      hint: 'Find the scale factor from the two widths, then use it on the height.',
      solution: ['Scale factor $= 24 \\div 15 = 1.6$', 'Height $= 10 \\times 1.6 = 16$ cm', 'Or: the height is $\\frac{2}{3}$ of the width, so $\\frac{2}{3} \\times 24 = 16$ cm.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Which of these pairs of shapes are **always** similar?',
      answer: {type: 'mcq', choices: ['Any two squares', 'Any two rectangles', 'Any two isosceles triangles', 'Any two right-angled triangles'], correct: 0,
        why: {1: 'A $1$ by $2$ rectangle and a $1$ by $5$ rectangle have equal angles, but their sides are not in the same ratio, so they are different shapes.',
          2: 'Isosceles triangles can have very different angles: one could be tall and thin, another short and wide.',
          3: 'Only the right angles have to match. The other two angles can be different, for example $30^\\circ$ and $60^\\circ$, or $45^\\circ$ and $45^\\circ$.'}},
      hint: 'Similar needs equal angles **and** every length multiplied by the same number. Which shape has all its angles and side ratios fixed?',
      solution: ['Every square has four right angles and four equal sides.', 'So any square is an enlargement of any other square: the scale factor is one side length divided by the other.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'In triangle $ABC$, $D$ lies on $AB$ and $E$ lies on $AC$, with $DE$ parallel to $BC$. Triangle $ADE$ is similar to triangle $ABC$. $AD = 6$ cm, $DB = 4$ cm and $DE = 9$ cm. Find $BC$.',
      figure: nestedFig({AB: 10, BC: 15, t: 0.6, theta: 58, lab: {ad: '$6$ cm', db: '$4$ cm', de: '$9$ cm'}}),
      answer: {type: 'number', value: 15, unit: 'cm'},
      hint: 'In the big triangle, the side matching $AD$ is the whole of $AB$, not $DB$.',
      solution: ['$AB = 6 + 4 = 10$ cm matches $AD = 6$ cm.', 'Scale factor $k = \\dfrac{10}{6} = \\dfrac{5}{3}$', '$BC = 9 \\times \\dfrac{5}{3} = 15$ cm']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'In triangle $ABC$, $D$ lies on $AB$ and $E$ lies on $AC$, with $DE$ parallel to $BC$. Triangle $ADE$ is similar to triangle $ABC$. $AD = 5$ cm, $DE = 4$ cm and $BC = 10$ cm. Find $DB$.',
      figure: nestedFig({AB: 12.5, BC: 10, t: 0.4, theta: 66, lab: {ad: '$5$ cm', de: '$4$ cm', bc: '$10$ cm'}}),
      answer: {type: 'number', value: 7.5, unit: 'cm'},
      hint: 'Use $DE$ and $BC$ to find the scale factor, then find the whole side $AB$ first.',
      solution: ['$BC$ matches $DE$, so the scale factor is $k = 10 \\div 4 = 2.5$.', '$AB$ matches $AD$: $AB = 5 \\times 2.5 = 12.5$ cm', '$DB = AB - AD = 12.5 - 5 = 7.5$ cm']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: '$AB$ is parallel to $DE$. The straight lines $AE$ and $BD$ cross at $C$. Triangles $ABC$ and $EDC$ are similar, with $A$ matching $E$ and $B$ matching $D$. $AB = 6$ cm, $DE = 9$ cm, $AC = 4$ cm and $BC = 5$ cm. Find $CE$.',
      figure: hourglassFig({AB: 6, AC: 4, BC: 5, k: 1.5, lab: {ab: '$6$ cm', ac: '$4$ cm', bc: '$5$ cm', de: '$9$ cm'}}),
      answer: {type: 'number', value: 6, unit: 'cm'},
      hint: '$C$ matches $C$ and $E$ matches $A$, so $CE$ matches $CA$. Find the scale factor from $AB$ and $DE$.',
      solution: ['$DE$ matches $AB$, so the scale factor is $9 \\div 6 = 1.5$.', '$CE$ matches $CA$: $CE = 4 \\times 1.5 = 6$ cm', 'Check: $5$ cm matches $CD = 5 \\times 1.5 = 7.5$ cm, which is the other side, not $CE$.']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'At the same time of day, a vertical pole $2$ m tall casts a shadow $3.2$ m long on horizontal ground, and a tree casts a shadow $12$ m long. The triangles formed by each object, its shadow and the sun’s rays are similar. Find the height of the tree.',
      figure: shadowFig(2, 3.2, 7.5, 12, ['$2$ m', '$3.2$ m', '$h$', '$12$ m']),
      answer: {type: 'number', value: 7.5, unit: 'm'},
      hint: 'The shadows match each other, and the heights match each other. Find the scale factor from the shadows.',
      solution: ['Scale factor $= 12 \\div 3.2 = 3.75$', 'Height of tree $= 2 \\times 3.75 = 7.5$ m', 'Check: the tree’s shadow is a bit more than $1\\frac{1}{2}$ times its height, just like the pole’s.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'A model of a building is similar to the real building, with a scale of $1 : 250$. The model is $18$ cm tall. How tall is the real building, in metres?',
      answer: {type: 'number', value: 45, unit: 'm'},
      hint: 'A scale of $1 : 250$ means every real length is $250$ times the model length. Then change centimetres to metres.',
      solution: ['Real height $= 18 \\times 250 = 4500$ cm', '$4500 \\div 100 = 45$ m']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Scale factor from one pair of matching lengths (including reductions), or an angle that does not change
      id: 'g-sf', level: 1,
      make(r) {
        const [A, B] = r.pick([['A', 'B'], ['P', 'Q'], ['X', 'Y'], ['F', 'G']]);
        if (r.chance(0.25)) {
          const shape = r.pick(['triangle', 'pentagon', 'kite', 'parallelogram', 'trapezium']);
          const k = r.pick([2, 3, 4, 1.5, 2.5, 0.5]), angle = r.int(35, 125);
          return {
            level: 1, calc: false,
            prompt: `${shape[0].toUpperCase() + shape.slice(1)} $${B}$ is the image of ${shape} $${A}$ under an enlargement with scale factor $${num(k)}$. One angle of ${shape} $${A}$ is $${angle}^\\circ$. Find the matching angle of ${shape} $${B}$.`,
            answer: {type: 'number', value: angle, unit: '°'},
            hint: 'An enlargement multiplies lengths. What does it do to angles?',
            solution: ['Enlarging a shape multiplies every length by the scale factor, but the shape stays the same, so the angles do not change.', `The matching angle is $${angle}^\\circ$.`]
          };
        }
        const shape = r.pick(['Triangles', 'Rectangles', 'Pentagons', 'Kites', 'Parallelograms', 'Trapeziums']);
        const k = r.pick([2, 3, 4, 5, 1.5, 2.5, 0.5, 0.25]);
        const a = k === 0.25 ? 4 * r.int(2, 6) : k === 0.5 ? 2 * r.int(2, 9) : k % 1 ? 2 * r.int(1, 7) : r.int(2, 12);
        const b = roundTo(a * k, 6), u = r.pick(['cm', 'cm', 'mm', 'm']);
        const exact = {1.5: '3/2', 2.5: '5/2', 0.5: '1/2', 0.25: '1/4'}[k];
        return {
          level: 1, calc: false,
          prompt: `${shape} $${A}$ and $${B}$ are similar. A side of $${a}$ ${u} on $${A}$ matches a side of $${num(b)}$ ${u} on $${B}$. Find the scale factor from $${A}$ to $${B}$.`,
          answer: exact ? {type: 'number', value: k, exact} : {type: 'number', value: k},
          hint: `Divide the length on $${B}$ by the matching length on $${A}$: new length $\\div$ old length.`,
          solution: [`$k = \\dfrac{\\text{new}}{\\text{old}} = \\dfrac{${num(b)}}{${a}} = ${num(k)}$`,
            k < 1 ? `The scale factor is less than $1$, so $${B}$ is smaller than $${A}$.` : `Check: $${a} \\times ${num(k)} = ${num(b)}$`]
        };
      }
    },
    {
      // Similar rectangles with a whole-number scale factor: find a missing side (multiply, or divide going back)
      id: 'g-rect', level: 1,
      make(r) {
        const k = r.pick([2, 3, 4]), w = r.int(3, 9);
        let h = r.int(Math.ceil(w / 2), Math.min(2 * w, 9));
        if (h === w) h = w > 3 ? w - 1 : w + 1;
        const W = w * k, H = h * k, back = r.chance(0.35), findW = r.chance(0.5);
        const intro = r.pick(['These two rectangles are similar.', 'These two photos are similar rectangles.', 'Two flags are similar rectangles.', 'Two windows are similar rectangles.', 'These two tiles are similar rectangles.']);
        const [kn1, kn2] = findW ? [h, H] : [w, W];               // the matching pair known on both
        const ans = back ? (findW ? w : h) : (findW ? W : H), from = back ? (findW ? W : H) : (findW ? w : h);
        const labs = [`$${w}$ cm`, `$${h}$ cm`, `$${W}$ cm`, `$${H}$ cm`];
        labs[(back ? 0 : 2) + (findW ? 0 : 1)] = '$x$';
        return {
          level: 1, calc: false,
          prompt: `${intro} ${back ? `The larger one is $${W}$ cm wide and $${H}$ cm tall. The smaller one is $${kn1}$` : `The smaller one is $${w}$ cm wide and $${h}$ cm tall. The larger one is $${kn2}$`} cm ${findW ? 'tall' : 'wide'}. Find its ${findW ? 'width' : 'height'}, $x$.`,
          figure: rectPair(w, h, W, H, labs),
          answer: {type: 'number', value: ans, unit: 'cm'},
          hint: back ? 'Find the scale factor from small to large. Going back to the smaller rectangle, do you multiply or divide?' : `You know the ${findW ? 'heights' : 'widths'} of both rectangles. Use them to find the scale factor.`,
          solution: [`${findW ? 'Heights' : 'Widths'}: $${kn1} \\to ${kn2}$, so the scale factor from small to large is $${kn2} \\div ${kn1} = ${k}$.`,
            back ? `Going back to the smaller rectangle, divide: $x = ${from} \\div ${k} = ${ans}$ cm` : `$x = ${from} \\times ${k} = ${ans}$ cm`]
        };
      }
    },
    {
      // Named similar triangles (second one turned or flipped): match sides by the letters, find a side either way
      id: 'g-tri-pair', level: 2,
      make(r) {
        const [p, q] = r.pick([[3, 2], [5, 2], [3, 1], [1, 2], [4, 3], [2, 3]]);
        const shape = r.pick(q === 3 ? SHAPES.filter(s => s[0] <= 8) : SHAPES);
        const m = q === 3 ? 3 : p === 1 ? 2 : 1;
        const s1 = shape.map(v => v * m), s2 = s1.map(v => roundTo(v * p / q, 6));
        const [a, b, c, P, Q, Rn] = r.pick([['A', 'B', 'C', 'P', 'Q', 'R'], ['A', 'B', 'C', 'D', 'E', 'F'], ['L', 'M', 'N', 'X', 'Y', 'Z'], ['P', 'Q', 'R', 'S', 'T', 'U']]);
        // side 0 = base (first–second letter), 1 = right (second–third), 2 = left (first–third)
        const nm1 = [`${a}${b}`, `${b}${c}`, `${a}${c}`], nm2 = [`${P}${Q}`, `${Q}${Rn}`, `${P}${Rn}`];
        const i = r.int(0, 2);
        let j = r.int(0, 1);
        if (j >= i) j++;
        const extra = 3 - i - j, showExtra = r.chance(0.5), kt = kTex(p, q), big = p > q;
        const given = [i, j, ...(showExtra ? [extra] : [])].sort((x, y) => x - y).map(n => `$${nm1[n]} = ${num(s1[n])}$ cm`);
        const lab1 = [0, 1, 2].map(n => (n === i || n === j || (showExtra && n === extra) ? `$${num(s1[n])}$ cm` : ''));
        const lab2 = [0, 1, 2].map(n => (n === i ? `$${num(s2[n])}$ cm` : n === j ? '$?$' : ''));
        return {
          level: 2, calc: false,
          prompt: `Triangles $${a}${b}${c}$ and $${P}${Q}${Rn}$ are similar, with $${a}$, $${b}$ and $${c}$ matching $${P}$, $${Q}$ and $${Rn}$. ${given.join(', ')}, and $${nm2[i]} = ${num(s2[i])}$ cm. Find $${nm2[j]}$.`,
          figure: pairFig([shape[0], shape[2], shape[1]], p / q, {lab1, lab2, names1: [a, b, c], names2: [P, Q, Rn], flip: r.chance(0.5), rot: r.pick([0, 0, 180, 200, 160])}),
          answer: {type: 'number', value: s2[j], unit: 'cm'},
          hint: `The letters show the matching sides: $${nm2[i]}$ matches $${nm1[i]}$. Use that pair to find the scale factor.`,
          solution: [`$${nm2[i]}$ matches $${nm1[i]}$, so the scale factor from $${a}${b}${c}$ to $${P}${Q}${Rn}$ is $\\dfrac{${num(s2[i])}}{${num(s1[i])}} = ${kt}$.`,
            `$${nm2[j]}$ matches $${nm1[j]}$: $${nm2[j]} = ${num(s1[j])} \\times ${kt} = ${num(s2[j])}$ cm`,
            `Check: $${P}${Q}${Rn}$ is the ${big ? 'bigger' : 'smaller'} triangle, and $${num(s2[j])}$ is ${big ? 'more' : 'less'} than $${num(s1[j])}$.`]
        };
      }
    },
    {
      // Similar shapes in context: photo prints, similar containers, perimeters of similar polygons
      id: 'g-context', level: 2,
      make(r) {
        const kind = r.pick(['photo', 'bottle', 'perimeter']);
        if (kind === 'photo') {
          const [w, h] = r.pick([[15, 10], [12, 8], [9, 6], [10, 8], [20, 15], [16, 12], [14, 10], [18, 12], [6, 4], [8, 5]]);
          const k = r.pick([0.5, 1.5, 2, 2.5, 3]);
          const W = roundTo(w * k, 6), H = roundTo(h * k, 6), askH = r.chance(0.5);
          return {
            level: 2, calc: false,
            prompt: `A photo is $${w}$ cm wide and $${h}$ cm tall. It is ${k > 1 ? 'enlarged' : 'reduced'} to a similar print that is $${num(askH ? W : H)}$ cm ${askH ? 'wide' : 'tall'}. How ${askH ? 'tall' : 'wide'} is the print?`,
            answer: {type: 'number', value: askH ? H : W, unit: 'cm'},
            hint: `You know the ${askH ? 'width' : 'height'} of both pictures. Use it to find the scale factor, then apply it to the other length.`,
            solution: askH ? [`Scale factor $= ${num(W)} \\div ${w} = ${num(k)}$`, `Height $= ${h} \\times ${num(k)} = ${num(H)}$ cm`]
              : [`Scale factor $= ${num(H)} \\div ${h} = ${num(k)}$`, `Width $= ${w} \\times ${num(k)} = ${num(W)}$ cm`]
          };
        }
        if (kind === 'bottle') {
          const noun = r.pick(['bottles', 'vases', 'jugs', 'cans', 'glasses']);
          const h1 = r.pick([8, 10, 12, 14, 16, 20]), d1 = r.pick([4, 5, 6, 8]), k = r.pick([1.5, 2, 2.5, 3]);
          const h2 = roundTo(h1 * k, 6), d2 = roundTo(d1 * k, 6), back = r.chance(0.4);
          return {
            level: 2, calc: false,
            prompt: `Two ${noun} are similar in shape. The ${back ? 'larger' : 'smaller'} one is $${num(back ? h2 : h1)}$ cm tall and its base has a diameter of $${num(back ? d2 : d1)}$ cm. The ${back ? 'smaller' : 'larger'} one is $${num(back ? h1 : h2)}$ cm tall. Find the diameter of its base.`,
            answer: {type: 'number', value: back ? d1 : d2, unit: 'cm'},
            hint: back ? 'Find the scale factor from the heights. Going to the smaller one, do you multiply or divide?' : 'The heights match, so they give the scale factor. The diameter grows by the same factor.',
            solution: back ? [`Scale factor from small to large $= ${num(h2)} \\div ${h1} = ${num(k)}$`, `Going back to the smaller one, divide: $${num(d2)} \\div ${num(k)} = ${d1}$ cm`]
              : [`Scale factor $= ${num(h2)} \\div ${h1} = ${num(k)}$`, `Diameter $= ${d1} \\times ${num(k)} = ${num(d2)}$ cm`]
          };
        }
        const [poly, n] = r.pick([['triangles', 3], ['quadrilaterals', 4], ['pentagons', 5], ['hexagons', 6]]);
        const P1 = r.pick([18, 20, 24, 30, 36]), k = r.pick([1.5, 2, 2.5, 3, 0.5]);
        const amax = Math.ceil(P1 / n) - 1, a = r.int(Math.max(2, Math.floor(amax / 2)), amax);
        const P2 = roundTo(P1 * k, 6), b = roundTo(a * k, 6);
        return {
          level: 2, calc: false,
          prompt: `Two ${poly} are similar. Their perimeters are $${P1}$ cm and $${num(P2)}$ cm. The shortest side of the first is $${a}$ cm. Find the shortest side of the second.`,
          answer: {type: 'number', value: b, unit: 'cm'},
          hint: 'A perimeter is a length too, so it is multiplied by the same scale factor as every side.',
          solution: [`Scale factor $= ${num(P2)} \\div ${P1} = ${num(k)}$`, `Shortest side $= ${a} \\times ${num(k)} = ${num(b)}$ cm`]
        };
      }
    },
    {
      // A line parallel to one side of a triangle: find BC, DE or DB (the whole side AB is the trap)
      id: 'g-nested', level: 3,
      make(r) {
        let a = 4, b = 6, d = 5, ok = false;
        for (let t = 0; t < 80 && !ok; t++) {
          a = r.int(2, 8); b = r.int(2, 9); d = r.int(3, 12);
          const AB = a + b, BC = d * AB / a, f = a / AB;
          ok = Number.isInteger(roundTo(BC * 2, 6)) && BC / AB >= 0.75 && BC / AB <= 1.7 && BC <= 30 && f >= 0.3 && f <= 0.7 && d !== a;
        }
        if (!ok) { a = 4; b = 6; d = 5; }
        const AB = a + b, BC = roundTo(d * AB / a, 6);
        const kt = kTex(AB, a), eq = (raw) => (raw === kt ? raw : `${raw} = ${kt}`);
        const [A, B, C, D, E] = r.pick([['A', 'B', 'C', 'D', 'E'], ['P', 'Q', 'R', 'S', 'T'], ['V', 'W', 'X', 'Y', 'Z']]);
        const ask = r.pick(['BC', 'DE', 'DB']);
        const setup = `In triangle $${A}${B}${C}$, $${D}$ lies on $${A}${B}$ and $${E}$ lies on $${A}${C}$, with $${D}${E}$ parallel to $${B}${C}$. Triangle $${A}${D}${E}$ is similar to triangle $${A}${B}${C}$.`;
        const fig = lab => nestedFig({AB, BC, t: a / AB, theta: r.pick([56, 60, 64]), names: [A, B, C, D, E], lab});
        const whole = `$${A}${B} = ${a} + ${b} = ${AB}$ cm: the whole side, which matches $${A}${D}$.`;
        if (ask === 'BC') {
          return {
            level: 3, calc: true,
            prompt: `${setup} $${A}${D} = ${a}$ cm, $${D}${B} = ${b}$ cm and $${D}${E} = ${d}$ cm. Find $${B}${C}$.`,
            figure: fig({ad: `$${a}$ cm`, db: `$${b}$ cm`, de: `$${d}$ cm`}),
            answer: {type: 'number', value: BC, unit: 'cm'},
            hint: `In the big triangle, the side matching $${A}${D}$ is the whole of $${A}${B}$, not $${D}${B}$.`,
            solution: [whole, `Scale factor $k = ${eq(`\\dfrac{${AB}}{${a}}`)}$`, `$${B}${C}$ matches $${D}${E}$: $${B}${C} = ${d} \\times ${kt} = ${num(BC)}$ cm`]
          };
        }
        if (ask === 'DE') {
          return {
            level: 3, calc: true,
            prompt: `${setup} $${A}${D} = ${a}$ cm, $${D}${B} = ${b}$ cm and $${B}${C} = ${num(BC)}$ cm. Find $${D}${E}$.`,
            figure: fig({ad: `$${a}$ cm`, db: `$${b}$ cm`, bc: `$${num(BC)}$ cm`}),
            answer: {type: 'number', value: d, unit: 'cm'},
            hint: `Find the whole side $${A}${B}$ first. Going from the big triangle to the small one, the scale factor is less than $1$.`,
            solution: [whole, `Scale factor from $${A}${B}${C}$ to $${A}${D}${E}$: $\\dfrac{${a}}{${AB}}${kTex(a, AB) === `\\dfrac{${a}}{${AB}}` ? '' : ` = ${kTex(a, AB)}`}$`,
              `$${D}${E}$ matches $${B}${C}$: $${D}${E} = ${num(BC)} \\times ${kTex(a, AB)} = ${d}$ cm`]
          };
        }
        return {
          level: 3, calc: true,
          prompt: `${setup} $${A}${D} = ${a}$ cm, $${D}${E} = ${d}$ cm and $${B}${C} = ${num(BC)}$ cm. Find $${D}${B}$.`,
          figure: fig({ad: `$${a}$ cm`, de: `$${d}$ cm`, bc: `$${num(BC)}$ cm`}),
          answer: {type: 'number', value: b, unit: 'cm'},
          hint: `Use $${D}${E}$ and $${B}${C}$ for the scale factor. Then find the whole side $${A}${B}$, and subtract.`,
          solution: [`$${B}${C}$ matches $${D}${E}$, so the scale factor is $k = ${eq(`\\dfrac{${num(BC)}}{${d}}`)}$.`,
            `$${A}${B}$ matches $${A}${D}$: $${A}${B} = ${a} \\times ${kt} = ${AB}$ cm`, `$${D}${B} = ${A}${B} - ${A}${D} = ${AB} - ${a} = ${b}$ cm`]
        };
      }
    },
    {
      // Crossing lines (hourglass) and shadows: similar triangles in exam-style settings
      id: 'g-cross', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          const shape = r.pick([[6, 4, 5], [7, 5, 6], [8, 5, 7], [8, 6, 7], [9, 7, 8], [6, 5, 4]]);   // AB, AC, BC
          const [p, q] = r.pick([[3, 2], [5, 2], [2, 1], [3, 1], [1, 2], [4, 3]]);
          const m = q === 3 ? 3 : 1, k = p / q, kt = kTex(p, q);
          const [AB, AC, BC] = shape.map(v => v * m), [DE, CE, CD] = [AB, AC, BC].map(v => roundTo(v * k, 6));
          const ask = r.pick(['CE', 'CD', 'DE']);
          const setup = '$AB$ is parallel to $DE$. The straight lines $AE$ and $BD$ cross at $C$. Triangles $ABC$ and $EDC$ are similar, with $A$ matching $E$ and $B$ matching $D$.';
          const fig = lab => hourglassFig({AB, AC, BC, k, lab});
          const L = v => `$${num(v)}$ cm`;
          if (ask === 'CE' || ask === 'CD') {
            const ce = ask === 'CE';
            return {
              level: 3, calc: true,
              prompt: `${setup} $AB = ${AB}$ cm, $DE = ${num(DE)}$ cm and $${ce ? 'AC' : 'BC'} = ${ce ? AC : BC}$ cm. Find $${ask}$.`,
              figure: fig({ab: L(AB), de: L(DE), ...(ce ? {ac: L(AC)} : {bc: L(BC)})}),
              answer: {type: 'number', value: ce ? CE : CD, unit: 'cm'},
              hint: `$C$ matches $C$, and ${ce ? '$E$ matches $A$, so $CE$ matches $CA$' : '$D$ matches $B$, so $CD$ matches $CB$'}. Find the scale factor from $AB$ and $DE$.`,
              solution: [`$DE$ matches $AB$, so the scale factor is $\\dfrac{${num(DE)}}{${AB}} = ${kt}$.`,
                `$${ask}$ matches $${ce ? 'CA' : 'CB'}$: $${ask} = ${ce ? AC : BC} \\times ${kt} = ${num(ce ? CE : CD)}$ cm`]
            };
          }
          return {
            level: 3, calc: true,
            prompt: `${setup} $AB = ${AB}$ cm, $AC = ${AC}$ cm and $CE = ${num(CE)}$ cm. Find $DE$.`,
            figure: fig({ab: L(AB), ac: L(AC), ce: L(CE)}),
            answer: {type: 'number', value: DE, unit: 'cm'},
            hint: '$CE$ matches $CA$, so those two sides give the scale factor.',
            solution: [`$CE$ matches $CA$, so the scale factor is $\\dfrac{${num(CE)}}{${AC}} = ${kt}$.`, `$DE$ matches $AB$: $DE = ${AB} \\times ${kt} = ${num(DE)}$ cm`]
          };
        }
        const [small, h1] = r.pick([['A vertical stick', r.pick([1, 1.2, 1.5])], ['A vertical post', r.pick([1.5, 2, 2.5])], ['A person', r.pick([1.5, 1.6, 1.8])]]);
        const [tall, k] = r.pick([['tree', r.pick([3, 4, 4.5, 5, 6])], ['flagpole', r.pick([3, 4, 5, 6, 7.5])], ['building', r.pick([8, 10, 12, 15])], ['lamp post', r.pick([2.5, 3, 3.5, 4])]]);
        const s1 = r.pick([0.8, 1.2, 1.5, 2, 2.4, 2.5]);
        const h2 = roundTo(h1 * k, 6), s2 = roundTo(s1 * k, 6), findH = r.chance(0.6);
        const intro = `At the same time of day, ${small[0].toLowerCase() + small.slice(1)} $${num(h1)}$ m tall casts a shadow $${num(s1)}$ m long on horizontal ground.`;
        return {
          level: 3, calc: true,
          prompt: findH ? `${intro} A ${tall} nearby casts a shadow $${num(s2)}$ m long. The triangles formed by each object, its shadow and the sun’s rays are similar. Find the height of the ${tall}.`
            : `${intro} A ${tall} nearby is $${num(h2)}$ m tall. The triangles formed by each object, its shadow and the sun’s rays are similar. Find the length of the ${tall}’s shadow.`,
          figure: shadowFig(h1, s1, h2, s2, [`$${num(h1)}$ m`, `$${num(s1)}$ m`, findH ? '$h$' : `$${num(h2)}$ m`, findH ? `$${num(s2)}$ m` : '$s$']),
          answer: {type: 'number', value: findH ? h2 : s2, unit: 'm'},
          hint: findH ? 'The two shadows match each other. Use them to find the scale factor, then apply it to the height.' : 'The two heights match each other. Use them to find the scale factor, then apply it to the shadow.',
          solution: findH ? [`Scale factor $= ${num(s2)} \\div ${num(s1)} = ${num(k)}$`, `Height of the ${tall} $= ${num(h1)} \\times ${num(k)} = ${num(h2)}$ m`]
            : [`Scale factor $= ${num(h2)} \\div ${num(h1)} = ${num(k)}$`, `Shadow of the ${tall} $= ${num(s1)} \\times ${num(k)} = ${num(s2)}$ m`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: shapes blue; matching angles yellow, pink and green; the unknown pink; matched sides orange.
  video: {
    scenes: [
      {
        chapter: 'Same shape?',
        layout: 'split',
        figure: {view: [-1.1, 10.7, -0.9, 8.1], equal: true},
        beats: [
          {say: 'When you resize a photo with two fingers, it keeps its shape. Here is a photo, three units wide and two units tall.',
            do: [{title: 'Same shape, different size'},
              {draw: [...photo([0, 5.6], 1, 1, 'p1'), {label: [1.5, 5.6], text: '$3$', anchor: 's'}, {label: [0, 6.6], text: '$2$', anchor: 'w'}]}]},
          {say: 'Enlarge it properly and every length doubles: six wide and four tall. The house still looks right.',
            do: [{draw: [...photo([0, 0], 2, 2, 'p2'), {label: [3, 0], text: '$6$', anchor: 's'}, {label: [0, 2], text: '$4$', anchor: 'w'}]},
              {text: 'Every length $\\times 2$: the same shape.', tone: 'good'}]},
          {say: 'Now stretch only the width: six wide, but still two tall. The house looks squashed, because the shape has changed.',
            do: [{draw: [...photo([4.4, 5.6], 2, 1, 'p3'), {label: [7.4, 5.6], text: '$6$', anchor: 's'}, {label: [4.4, 6.6], text: '$2$', anchor: 'w'}]},
              {text: 'Only the width $\\times 2$: a different shape.', tone: 'warn'}]},
          {say: 'The first photo and its proper enlargement are called similar: the same shape, but a different size.',
            do: [{highlight: 'p1-f'}, {highlight: 'p2-f'}, {text: 'Same shape, different size: **similar**.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Similar and congruent',
        layout: 'split',
        figure: {view: [-1.1, 8.7, -0.9, 8.3], equal: true},
        beats: [
          {say: 'Here is a triangle with sides four, three point five, and three.',
            do: [{title: 'Similar shapes'}, {draw: triItems(V2s, {sides: ['$4$', '$3.5$', '$3$'], id: 's'})}]},
          {say: 'Enlarge it with scale factor two. Every side is multiplied by two, so the sides become eight, seven and six.',
            do: [{draw: {poly: V2s, id: 'grow', color: 'blue', fill: true}},
              {animate: {id: 'grow', to: {poly: V2b}, dur: 1.6}, at: 0.4},
              {draw: labelsOf(V2b, {sides: ['$8$', '$7$', '$6$']}), at: 2.2},
              {math: '4 \\to 8 \\quad 3.5 \\to 7 \\quad 3 \\to 6', id: 'x2', note: 'all $\\times 2$'}]},
          {say: 'But the angles do not change at all. Each angle in the big triangle equals the matching angle in the small one.',
            do: [{draw: [...arcsOf(V2s, ARCS), ...arcsOf(V2b, ARCS)]}, {text: 'Matching angles are **equal**.'}]},
          {say: 'So similar shapes have equal angles, and every length is multiplied by the same number: the scale factor, k. It is a new length divided by the matching old one.',
            do: [{math: 'k = \\dfrac{\\text{new length}}{\\text{old length}}', id: 'k'}, {box: 'k'}]},
          {say: 'If the scale factor is one, the copy is the same size too. Then the shapes are congruent: identical, even if one is flipped over.',
            do: [{draw: triItems(V2c, {sides: ['$4$', '$3.5$', '$3$'], color: 'orange'})},
              {text: 'Scale factor $1$: **congruent**, an exact copy.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Finding a missing length',
        layout: 'split',
        figure: {view: [-1.1, 7.4, -0.9, 7.9], equal: true},
        beats: [
          {say: 'These two triangles are similar. Let’s find the length x.',
            do: [{title: 'Finding a missing length'},
              {draw: triItems(V3s, {sides: ['$6$', '$5$', '$4$']})}, {draw: triItems(V3b, {sides: ['$9$', '', '$x$']})},
              {text: 'The triangles are similar. Find $x$.'}]},
          {say: 'First, find a pair of matching sides where you know both lengths. Here, it is the bases: six and nine.',
            do: [{draw: [{seg: [V3s[0], V3s[1]], id: 'm1', color: 'orange'}, {seg: [V3b[0], V3b[1]], id: 'm2', color: 'orange'}]}, {highlight: 'm1'}, {highlight: 'm2'}]},
          {say: 'The scale factor is the new length divided by the old one. Nine divided by six is one point five.',
            do: [{math: 'k = 9 \\div 6 = 1.5', id: 'k'}]},
          {say: 'x matches the side of four, so multiply it by the scale factor. Four times one point five is six.',
            do: [{draw: [{seg: [V3s[2], V3s[0]], id: 'l1', color: 'pink'}, {seg: [V3b[2], V3b[0]], id: 'l2', color: 'pink'}]},
              {math: 'x = 4 \\times 1.5 = 6', id: 'ans'}, {box: 'ans'}]},
          {say: 'Sense check: the second triangle is bigger, so x must be more than four. Six is.',
            do: [{text: 'Check: bigger triangle, so $x > 4$ $\\checkmark$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Matching sides',
        layout: 'split',
        figure: {view: [-1.1, 7.9, -0.9, 8], equal: true},
        beats: [
          {say: 'Harder. These triangles are similar, but the big one has been turned round. Which sides match?',
            do: [{title: 'Matching sides'},
              {draw: triItems(V4s, {sides: ['$7$', '$6$', '$5$']})}, {draw: triItems(V4b, {sides: ['$y$', '$9$', '']})}]},
          {say: 'Use the angles. Matching angles are equal, so mark them in matching colours.',
            do: [{draw: [...arcsOf(V4s, ARCS), ...arcsOf(V4b, ARCS)]}, {text: 'Equal angles: same colour.'}]},
          {say: 'The side of six sits between the pink and green angles. In the big triangle, nine sits between pink and green too. So six matches nine.',
            do: [{draw: [{seg: [V4s[1], V4s[2]], id: 'n1', color: 'orange'}, {seg: [V4b[1], V4b[2]], id: 'n2', color: 'orange'}]},
              {highlight: 'n1'}, {highlight: 'n2'}, {math: '6 \\leftrightarrow 9', id: 'p1'}]},
          {say: 'And y sits between the yellow and pink angles, just like the side of seven. So y matches seven.',
            do: [{draw: [{seg: [V4s[0], V4s[1]], id: 'o1', color: 'pink'}, {seg: [V4b[0], V4b[1]], id: 'o2', color: 'pink'}]},
              {highlight: 'o1'}, {highlight: 'o2'}, {math: '7 \\leftrightarrow y', id: 'p2'}]},
          {say: 'The scale factor is nine divided by six, one point five. So y is seven times one point five, which is ten point five.',
            do: [{math: 'k = 9 \\div 6 = 1.5', id: 'k'}, {math: 'y = 7 \\times 1.5 = 10.5', id: 'ans'}, {box: 'ans'}]},
          {say: 'So match sides by the angles at their ends, never by where they sit on the page.',
            do: [{text: 'Match sides by their **angles**, not their position.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-1.7, 6, -0.9, 7.3], equal: true},
        beats: [
          {say: 'Your turn. A photo twelve centimetres wide and eight centimetres tall is reduced to a similar print, nine centimetres wide.',
            do: [{title: 'Your turn'},
              {draw: [{rect: [[0, 0], 4.8, 3.2], color: 'blue', fill: true}, {label: [2.4, 0], text: '$12$ cm', anchor: 's'}, {label: [0, 1.6], text: '$8$ cm', anchor: 'w'}]},
              {draw: [{rect: [[0, 4.4], 3.6, 2.4], color: 'blue', fill: true}, {label: [1.8, 4.4], text: '$9$ cm', anchor: 's'}, {label: [0, 5.6], text: '$h$', anchor: 'w', color: 'pink'}]},
              {list: ['Photo: $12$ cm wide, $8$ cm tall', 'Similar print: $9$ cm wide']}]},
          {say: 'How tall is the print? Work out the scale factor first.',
            do: [{try: 'Find the height $h$ of the print.', seconds: 8}]},
          {say: 'Nine divided by twelve is nought point seven five. Eight times nought point seven five is six centimetres: smaller, as it should be.',
            do: [{answer: '$k = 9 \\div 12 = 0.75$, so $h = 8 \\times 0.75 = 6$ cm'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1.4, 9.9, -1, 9.5], equal: true},
        beats: [
          {say: 'Exam style. D E is parallel to B C. A D is four centimetres, D B is six, and D E is five. Find B C.',
            do: [{title: 'Exam-style'},
              {draw: [{poly: [A6, B6, C6], color: 'blue', fill: true}, {seg: [D6, E6], color: 'orange'},
                {label: mid(A6, D6), text: '$4$', anchor: outward(A6, B6, G6)}, {label: mid(D6, B6), text: '$6$', anchor: outward(A6, B6, G6)},
                {label: mid(D6, E6), text: '$5$', anchor: 's'}]},
              {draw: [[A6, 'A', 'n'], [B6, 'B', 'sw'], [C6, 'C', 'se'], [D6, 'D', 'w'], [E6, 'E', 'e']].map(([P, n, anchor]) => ({point: P, label: `$${n}$`, anchor, color: 'white'}))},
              {text: '$DE$ is parallel to $BC$. Find $BC$.'}]},
          {say: 'Because D E is parallel to B C, the angles match, so triangle A D E is similar to triangle A B C.',
            do: [{draw: [{angle: [A6, D6, E6], color: 'yellow'}, {angle: [A6, B6, C6], color: 'yellow'},
              {angle: [D6, E6, A6], color: 'pink'}, {angle: [B6, C6, A6], color: 'pink'}, {angle: [B6, A6, C6], color: 'green'}]}]},
          {say: 'Slide the small triangle out, so you can see the two triangles separately.',
            do: [{draw: {poly: [A6, D6, E6], id: 'cp', color: 'green', fill: true}},
              {animate: {id: 'cp', to: {poly: [A6c, D6c, E6c]}, dur: 1.4}, at: 0.5},
              {draw: [{label: mid(A6c, D6c), text: '$4$', anchor: outward(A6c, D6c, mid(D6c, E6c))}, {label: mid(D6c, E6c), text: '$5$', anchor: 's'}], at: 2.1}]},
          {say: 'The side that matches A D is the whole of A B. That is four plus six, which is ten.',
            do: [{math: 'AB = 4 + 6 = 10', id: 'ab'}]},
          {say: 'Using just D B, six, is the classic mistake. D B is not a side of either triangle.',
            do: [{math: 'k = 6 \\div 4', id: 'w', note: 'wrong: $DB$ is only part of a side'}, {strike: 'w'}]},
          {say: 'The real scale factor is ten divided by four, which is two point five.',
            do: [{math: 'k = 10 \\div 4 = 2.5', id: 'k'}]},
          {say: 'B C matches D E. Five times two point five is twelve point five centimetres.',
            do: [{math: 'BC = 5 \\times 2.5 = 12.5 \\text{ cm}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'split',
        figure: {view: [-1, 10.4, -0.9, 6.4], equal: true},
        beats: [
          {say: 'Here is the most common mistake. A rectangle two by four is enlarged, and the two becomes four.',
            do: [{title: 'Add or multiply?'},
              {draw: [{rect: [[0, 0], 1.44, 2.88], color: 'blue', fill: true}, {label: [0.72, 0], text: '$2$', anchor: 's'}, {label: [0, 1.44], text: '$4$', anchor: 'w'}]},
              {math: '2 \\to 4', id: 'g'}]},
          {say: 'Adding two to every side gives four by six. But look: that rectangle is fatter. It is a different shape.',
            do: [{draw: [{rect: [[3.1, 0], 2.88, 4.32], color: 'pink', fill: true}, {label: [4.54, 0], text: '$4$', anchor: 's'}, {label: [3.1, 2.16], text: '$6$', anchor: 'w'}]},
              {math: '4 + 2 = 6', id: 'w', note: 'wrong: added'}, {strike: 'w'}]},
          {say: 'The two was multiplied by two, so multiply the four by two as well: four by eight. The same shape. Similar means multiply.',
            do: [{draw: [{rect: [[8.84, 0], 2.88, 5.76], color: 'green', fill: true}, {label: [8.84, 0], text: '$4$', anchor: 's'}, {label: [7.4, 2.88], text: '$8$', anchor: 'w'}]},
              {math: '4 \\times 2 = 8', id: 'r'}, {box: 'r'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-1.1, 7.6, -0.9, 8.3], equal: true},
        beats: [
          {say: 'To recap. Similar shapes have equal angles, and every length is multiplied by the same scale factor.',
            do: [{title: 'Recap'},
              {draw: [...triItems(V2s, {sides: ['$4$', '$3.5$', '$3$'], arcs: ARCS}), ...triItems(V2b, {sides: ['$8$', '$7$', '$6$'], arcs: ARCS})]},
              {math: 'k = \\dfrac{\\text{new length}}{\\text{old length}}', id: 'k'}, {box: 'k'}]},
          {say: 'Match the sides using the angles. Find the scale factor from one known pair, then multiply. Inside a triangle, use whole sides.',
            do: [{list: ['Match sides by their angles', 'Scale factor: new $\\div$ old, then multiply', 'Triangle inside a triangle: use **whole** sides']}]},
          {say: 'Congruent shapes are exact copies, with scale factor one. Now try the practice questions.',
            do: [{text: 'Congruent: same shape **and** size ($k = 1$).'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
