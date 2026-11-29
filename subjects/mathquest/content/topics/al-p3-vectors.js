// Vectors in 3D (9709 P3 3.7): notation, position/displacement vectors, magnitude, unit vectors, midpoints; the line
// r = a + tb; parallel, intersecting or skew lines; the scalar product for angles, perpendiculars and the foot of a
// perpendicular (cuboids). The vector product and the distance between skew lines are not in the syllabus.
import {tex, roundTo, gcd, simplify} from '../../js/gen.js';

// ---- Helpers (pure) -------------------------------------------------------------------------------
// Bold unit vectors in a TeX fragment: V('2i - j') = 2\mathbf{i} - \mathbf{j}. Write "a k", not "ak".
const V = s => s.replace(/(?<![A-Za-z\\])([ijk])(?![A-Za-z])/g, '\\mathbf{$1}');
const U = ['\\mathbf{i}', '\\mathbf{j}', '\\mathbf{k}'];
const XYZ = ['x', 'y', 'z'];
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
const add = (u, v) => u.map((x, i) => x + v[i]);
const sub = (u, v) => u.map((x, i) => x - v[i]);
const mul = (k, u) => u.map(x => k * x + 0);
const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const isZero = u => u.every(x => x === 0);
const parallel = (u, v) => isZero(cross(u, v));
const isSquare = n => Number.isInteger(Math.sqrt(n));
const root = n => (isSquare(n) ? tex.num(Math.sqrt(n)) : `\\sqrt{${n}}`);
const deg = x => (x * 180) / Math.PI;
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;   // calculator display
const ijk = v => {                       // 2i - j + 3k, zero components dropped
  let out = '';
  v.forEach((c, i) => { if (c) out += tex.coef(c, U[i], out === ''); });
  return out || '\\mathbf{0}';
};
const ijkSym = (v, k, sym) => {          // component k is the unknown: 2i + pj - k
  let out = '';
  v.forEach((c, i) => {
    if (i === k) out += `${out === '' ? '' : '+'}${sym}${U[i]}`;
    else if (c) out += tex.coef(c, U[i], out === '');
  });
  return out;
};
const show = x => (typeof x === 'number' ? tex.num(x) : x);
const col = v => `\\begin{pmatrix} ${v.map(show).join(' \\\\ ')} \\end{pmatrix}`;
const pt = v => `(${v.map(show).join(', ')})`;
const lin = (c0, c1, v = 't') => (c1 === 0 ? tex.num(c0) : c0 === 0 ? tex.coef(c1, v, true) : `${tex.num(c0)}${tex.coef(c1, v)}`);  // c0 + c1·v
const prods = (u, v) => u.map((x, i) => `(${tex.num(x)})(${tex.num(v[i])})`).join(' + ');
const prodSum = (u, v) => u.map((x, i) => x * v[i]).map((p, i) => (i === 0 ? tex.num(p) : `${p < 0 ? '-' : '+'} ${tex.num(Math.abs(p))}`)).join(' ');
const subst = (p, q, t) => (q ? `${tex.num(p)} + ${par(q)} \\times ${par(t)} = ${tex.num(p + q * t)}` : tex.num(p));   // p + qt
const lineIjk = (a, b, p = 't') => `\\mathbf{r} = ${isZero(a) ? '' : `${ijk(a)} + `}${p}(${ijk(b)})`;
const lineCol = (a, b, p = 't') => `\\mathbf{r} = ${col(a)} + ${p}${col(b)}`;
const eqsLine = (a, b, c, d, T, S) => XYZ.map((n, q) => `$${n}$: $${lin(a[q], b[q], T)} = ${lin(c[q], d[q], S)}$`).join(', ');
const vec3 = (r, lo, hi) => [r.int(lo, hi), r.int(lo, hi), r.int(lo, hi)];
const nz3 = (r, m) => [r.nonzero(-m, m), r.nonzero(-m, m), r.nonzero(-m, m)];
const dir3 = r => {                      // components -3..3, at most one zero
  for (;;) { const v = vec3(r, -3, 3); if (v.filter(x => x === 0).length <= 1) return v; }
};
// Lines a + tb, c + sd meeting at X (t0, s0); equations i, j fix t and s, equation k is the check.
function meetingLines(r) {
  const X = vec3(r, -4, 5);
  let b, d;
  do { b = dir3(r); d = dir3(r); } while (parallel(b, d));
  const t0 = r.nonzero(-3, 3), s0 = r.nonzero(-3, 3);
  let p = [0, 1, 2];
  for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) if (d[i] * b[j] - b[i] * d[j] !== 0) { p = [i, j, 3 - i - j]; break; }
  return {X, b, d, t0, s0, a: sub(X, mul(t0, b)), c: sub(X, mul(s0, d)), i: p[0], j: p[1], k: p[2]};
}
// x^2 + y^2 + z^2 = n^2
const QUADS = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 5, 14, 15], [2, 10, 11, 15]];

// ---- Figures -------------------------------------------------------------------------------------
const r3 = x => Math.round(x * 1000) / 1000;
const AX = ([x, y, z]) => [r3(y - 0.55 * x), r3(z - 0.42 * x)];    // axes view: x towards the viewer
const BX = ([x, y, z]) => [r3(x + 0.5 * y), r3(z + 0.33 * y)];     // box view: y going back
const nm = (point, l, anchor, color = 'white') => ({point, label: `$${l}$`, anchor, color});   // a named point
const arrow = (to, l, anchor, color, extra = {}) => ({vector: [[0, 0], to], color, label: l, anchor, ...extra});

// Cuboid OABCDEFG on [0, w] x [0, d] x [0, h] in the box view; D, E, F, G above O, A, B, C; C is hidden.
function cuboid(w, d, h) {
  const Vx = {O: [0, 0, 0], A: [w, 0, 0], B: [w, d, 0], C: [0, d, 0], D: [0, 0, h], E: [w, 0, h], F: [w, d, h], G: [0, d, h]};
  const P = {};
  for (const k of Object.keys(Vx)) P[k] = BX(Vx[k]);
  const s = (e, more) => ({seg: [P[e[0]], P[e[1]]], color: 'white', ...more});
  return {P, items: [...['OA', 'AE', 'ED', 'DO', 'AB', 'BF', 'FE', 'DG', 'GF'].map(e => s(e)), ...['OC', 'CB', 'CG'].map(e => s(e, {color: 'muted', dashed: true}))]};
}
const VB = cuboid(5, 3, 3);
const BOXVIEW = {view: [-0.5, 7, -0.6, 4.6], equal: true};
const edge = (e, id, color) => ({seg: [VB.P[e[0]], VB.P[e[1]]], id, color});

// The line picture: O, A on the line, direction b, points A + kb.
const LA = [1.5, 2.5], LB = [1.5, 0.9];
const along = k => [r3(LA[0] + k * LB[0]), r3(LA[1] + k * LB[1])];
const LN = {line: {seg: [along(-1.4), along(2.9)], color: 'muted'}, a: arrow(LA, '$\\mathbf{a}$', 'e', 'blue'),
  b: {vector: [LA, along(1)], color: 'green', label: '$\\mathbf{b}$', anchor: 'se'}, O: nm([0, 0], 'O', 'sw'), A: nm(LA, 'A', 'nw')};

// Foot of a perpendicular: line L0L1, point FP, foot FH.
const L0 = [-0.6, 0.9], L1 = [6.4, 2.3], FP = [2.2, 4.9];
const FH = (() => {
  const d = sub(L1, L0), w = sub(FP, L0), k = (d[0] * w[0] + d[1] * w[1]) / (d[0] ** 2 + d[1] ** 2);
  return [r3(L0[0] + k * d[0]), r3(L0[1] + k * d[1])];
})();

function cuboidQ13() {                    // OA = 6, OC = 4, OD = 3; M the midpoint of DG
  const {P, items} = cuboid(6, 4, 3), M = BX([0, 2, 3]);
  const names = {O: 'sw', A: 'se', B: 'e', C: 'se', D: 'w', E: 'nw', F: 'ne', G: 'n'};
  return {view: [-1.3, 9.3, -0.9, 5.2], equal: true, items: [...items, {seg: [M, P.A], color: 'pink'}, {seg: [M, P.C], color: 'pink'},
    ...Object.keys(names).map(k => nm(P[k], k, names[k])), nm(M, 'M', 'nw', 'yellow'),
    nm(BX([3, 0, 0]), '6', 's', 'muted'), nm(BX([0, 2, 0]), '4', 'se', 'muted'), nm(BX([0, 0, 1.5]), '3', 'w', 'muted')]};
}

export default {
  id: 'al-p3-vectors',
  title: 'Vectors and straight lines in three dimensions',
  unit: 'al-p3',
  tier: 'pure3',
  requires: [],
  syllabus: {'9709': ['3.7']},
  summary: 'Use position and direction vectors in three dimensions, decide whether two lines are parallel, intersect or are skew, and use the scalar product for angles and perpendiculars.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Air-traffic control, game engines and robot arms ask the same questions about straight paths in space: do two paths cross, at what angle, and how close does a point come to a line? Vectors turn each one into arithmetic.',
    sections: [
      {
        title: 'Position vectors, displacement and magnitude',
        body: [
          `$${V('i')}$, $${V('j')}$ and $${V('k')}$ are unit vectors along the $x$-, $y$- and $z$-axes. The point $P(2, 3, 6)$ has **position vector** $\\overrightarrow{OP} = ${V('2i + 3j + 6k')}$, or the column $${col([2, 3, 6])}$.`,
          'To travel from $A$ to $B$, go back from $A$ to $O$, then out to $B$: $\\overrightarrow{AB} = -\\mathbf{a} + \\mathbf{b} = \\mathbf{b} - \\mathbf{a}$, "end minus start". Vectors are added, subtracted and scaled component by component.',
          'The **magnitude** $|\\mathbf{v}|$ is the length: Pythagoras used twice gives $\\sqrt{x^2 + y^2 + z^2}$. A **unit vector** has magnitude $1$: divide a vector by its magnitude. The midpoint of $AB$ has position vector $\\tfrac{1}{2}(\\mathbf{a} + \\mathbf{b})$.'
        ],
        formula: '\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}, \\qquad |\\mathbf{v}| = \\sqrt{x^2 + y^2 + z^2}',
        tip: '"$OABC$ is a parallelogram" is a statement about vectors: $\\overrightarrow{OC} = \\overrightarrow{AB}$, so $\\mathbf{c} = \\mathbf{b} - \\mathbf{a}$. Sketch the shape and follow the arrows.'
      },
      {
        title: 'The equation of a line',
        body: [
          'A line is fixed by one point on it and its direction. If the line passes through $A$ and is parallel to $\\mathbf{b}$, its points have position vectors $\\mathbf{r} = \\mathbf{a} + t\\mathbf{b}$: start at $A$, then travel $t$ lots of $\\mathbf{b}$.',
          'Each real value of the **parameter** $t$ gives one point: $t = 0$ is $A$ itself, and negative values go the other way. Through $A$ and $B$, use $\\overrightarrow{AB}$ as the direction. Any point of the line and any non-zero multiple of the direction give the same line.',
          'Is a point on a line? Find $t$ from one coordinate, then check that the same $t$ gives the other two.'
        ],
        formula: '\\mathbf{r} = \\mathbf{a} + t\\mathbf{b}',
        tip: `Cancel common factors in a direction vector: $${V('6i - 2j + 4k')}$ and $${V('3i - j + 2k')}$ point the same way, and smaller numbers mean fewer slips.`
      },
      {
        title: 'Parallel, intersecting or skew',
        body: [
          'In a plane, two different lines are parallel or they cross. In three dimensions there is a third option: **skew** lines are not parallel and never meet, like a road and a railway bridge over it.',
          'First compare the directions. If one direction vector is a multiple of the other, the lines are parallel.',
          'If not, give the lines different parameters, say $t$ and $s$, and set the coordinates equal: three equations in two unknowns. Solve two of them, then **check the third**. If it holds, the lines intersect (substitute to find the point); if it fails, they are skew.'
        ],
        tip: 'Use different letters for the two parameters: with the same letter you would be asking for both moving points to be in the same place at the same "time", which is usually false.'
      },
      {
        title: 'The scalar product: angles and perpendiculars',
        body: [
          'The **scalar product** of $\\mathbf{a}$ and $\\mathbf{b}$ is a number: $\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3$. It also equals $|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$, where $\\theta$ is the angle between them, so it finds angles.',
          'If $\\mathbf{a} \\cdot \\mathbf{b} = 0$ (neither vector zero), then $\\cos\\theta = 0$: the vectors are **perpendicular**. A negative scalar product means an obtuse angle.',
          'The angle between two lines is the angle between their **direction** vectors. Crossing lines make two angles adding to $180^\\circ$; questions usually want the acute one.',
          'The **foot of the perpendicular** from $P$ to a line is its point $H$ closest to $P$. Write $H$ in terms of $t$ and solve $\\overrightarrow{PH} \\cdot \\mathbf{b} = 0$. The perpendicular distance is $|\\overrightarrow{PH}|$.'
        ],
        formula: '\\cos\\theta = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{a}|\\,|\\mathbf{b}|}',
        tip: 'For an angle at a vertex, both vectors must start there: for angle $ABC$ use $\\overrightarrow{BA}$ and $\\overrightarrow{BC}$. Using $\\overrightarrow{AB}$ instead gives $180^\\circ$ minus the angle.'
      }
    ],
    keyFacts: [
      {label: 'Displacement from $A$ to $B$', tex: '\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}'},
      {label: 'Magnitude of a vector', tex: `|x\\mathbf{i} + y\\mathbf{j} + z\\mathbf{k}| = \\sqrt{x^2 + y^2 + z^2}`},
      {label: 'Midpoint of $AB$', tex: '\\tfrac{1}{2}(\\mathbf{a} + \\mathbf{b})'},
      {label: 'Line through $\\mathbf{a}$ with direction $\\mathbf{b}$', tex: '\\mathbf{r} = \\mathbf{a} + t\\mathbf{b}'},
      {label: 'Scalar product', tex: '\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3 = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta'},
      {label: 'Perpendicular vectors', tex: '\\mathbf{a} \\cdot \\mathbf{b} = 0'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Displacement, distance and a unit vector',
      level: 1,
      question: `The points $A$ and $B$ have position vectors $\\mathbf{a} = ${V('4i - j + 2k')}$ and $\\mathbf{b} = ${V('6i + 5j - 7k')}$. Find $\\overrightarrow{AB}$, the distance $AB$, and the unit vector in the direction of $\\overrightarrow{AB}$.`,
      steps: [
        {text: 'A displacement is "end minus start": subtract the position vector of $A$ from that of $B$, component by component.', tex: V('\\overrightarrow{AB} = (6 - 4)i + (5 - (-1))j + (-7 - 2)k')},
        {text: 'Tidy each component, watching the signs.', tex: V('\\overrightarrow{AB} = 2i + 6j - 9k')},
        {text: 'The distance is the magnitude: Pythagoras in three dimensions. Squaring makes the negative component positive.', tex: 'AB = \\sqrt{2^2 + 6^2 + (-9)^2} = \\sqrt{121} = 11'},
        {text: 'Dividing by the magnitude keeps the direction but makes the length $1$.', tex: V('\\tfrac{1}{11}(2i + 6j - 9k)')}
      ],
      answer: `$\\overrightarrow{AB} = ${V('2i + 6j - 9k')}$, $AB = 11$, unit vector $${V('\\tfrac{1}{11}(2i + 6j - 9k)')}$`
    },
    {
      title: 'Parallel, intersecting or skew?',
      level: 2,
      question: `Determine whether the lines $$l: ${lineCol([2, 0, 1], [1, 2, -1])} \\quad\\text{and}\\quad m: ${lineCol([1, 4, -2], [1, -1, 2], 's')}$$ are parallel, intersect or are skew.`,
      steps: [
        {text: 'Compare the directions first: equal $x$-components but different $y$-components, so neither is a multiple of the other. Not parallel.'},
        {text: 'Give the lines different parameters and set the coordinates equal: one equation each for $x$, $y$ and $z$.', tex: '2 + t = 1 + s, \\quad 2t = 4 - s, \\quad 1 - t = -2 + 2s'},
        {text: 'Solve the first two. The first gives $s = t + 1$; substitute it into the second.', tex: '2t = 4 - (t + 1) \\Rightarrow 3t = 3 \\Rightarrow t = 1, \\ s = 2'},
        {text: 'Now the vital step: test these values in the third equation, which we have not used yet.', tex: '1 - 1 = 0 \\quad \\text{but} \\quad -2 + 2(2) = 2'},
        {text: '$0 \\ne 2$, so no values of $t$ and $s$ satisfy all three equations. The lines are not parallel and do not meet.'}
      ],
      answer: 'The lines are skew.'
    },
    {
      title: 'Exam-style: the foot of a perpendicular',
      level: 3,
      question: `The line $l$ has equation $\\mathbf{r} = ${V('2i - j + k + t(i + 2j + 2k)')}$ and the point $P$ has position vector $${V('7i - 3j + 5k')}$. (a) Find the position vector of the foot of the perpendicular from $P$ to $l$. (b) Hence find the perpendicular distance from $P$ to $l$.`,
      steps: [
        {text: 'The foot $H$ is on $l$, so it is a general point of the line: write it with the unknown $t$.', tex: V('\\overrightarrow{OH} = (2 + t)i + (-1 + 2t)j + (1 + 2t)k')},
        {text: 'Find $\\overrightarrow{PH}$ as "end minus start", still in terms of $t$.', tex: V('\\overrightarrow{PH} = (t - 5)i + (2t + 2)j + (2t - 4)k')},
        {text: `$PH$ is perpendicular to $l$, so its scalar product with the direction $${V('i + 2j + 2k')}$ is zero.`, tex: '(t - 5) + 2(2t + 2) + 2(2t - 4) = 0'},
        {text: 'Expand and collect: the $t$ terms make $9t$ and the numbers make $-9$.', tex: '9t - 9 = 0 \\Rightarrow t = 1'},
        {text: 'Substitute $t = 1$ into $\\overrightarrow{OH}$ for part (a).', tex: V('\\overrightarrow{OH} = 3i + j + 3k')},
        {text: 'For part (b), the distance is the length of $\\overrightarrow{PH}$ when $t = 1$. Check: $-4 + 8 - 4 = 0$, so it is perpendicular.', tex: V('\\overrightarrow{PH} = -4i + 4j - 2k, \\quad |\\overrightarrow{PH}| = \\sqrt{16 + 16 + 4} = 6')}
      ],
      answer: `(a) $${V('3i + j + 3k')}$ (b) $6$`
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Solving only two of the three equations: "the $x$- and $y$-equations give $t = 1$ and $s = 2$, so the lines intersect."',
      right: 'Substitute the values into the third equation. If it holds, the lines meet; if it fails, they are skew.',
      why: 'Unless the lines are parallel, any two of the three equations can be solved, so it is the third that decides. In the skew example above, $t = 1$ and $s = 2$ give $z$-coordinates $0$ and $2$.'
    },
    {
      wrong: `$\\overrightarrow{AB} = \\mathbf{a} - \\mathbf{b}$: for $A(1, 2, -1)$ and $B(4, 0, 3)$, writing $\\overrightarrow{AB} = ${V('-3i + 2j - 4k')}$.`,
      right: `$\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a} = ${V('3i - 2j + 4k')}$: end minus start.`,
      why: 'Travel from $A$ to $B$ through $O$: $-\\mathbf{a} + \\mathbf{b}$. The other order gives $\\overrightarrow{BA}$, which points backwards; its magnitude is the same, so the slip hides until an angle or a line comes out wrong.'
    },
    {
      wrong: 'Giving the obtuse angle as the angle between two lines: $\\cos\\theta = -\\tfrac{4}{9}$, so "the angle is $116.4^\\circ$".',
      right: 'Crossing lines make angles of $116.4^\\circ$ and $180^\\circ - 116.4^\\circ = 63.6^\\circ$; the acute angle is $63.6^\\circ$.',
      why: 'Reversing one direction vector describes the same line but changes the sign of the scalar product, swapping the two angles. Using $|\\mathbf{a} \\cdot \\mathbf{b}|$ in the formula gives the acute angle directly.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The points $A$ and $B$ have coordinates $(1, 2, -1)$ and $(3, 5, 5)$. Find the distance $AB$.',
      answer: {type: 'number', value: 7},
      hint: 'Find $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$ first. Then square its components, add, and take the square root.',
      solution: [`$\\overrightarrow{AB} = ${V('(3 - 1)i + (5 - 2)j + (5 - (-1))k = 2i + 3j + 6k')}$`, '$AB = \\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{49} = 7$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: `Find the scalar product of $\\mathbf{a} = ${V('i + 2j - 2k')}$ and $\\mathbf{b} = ${V('3i - j + 2k')}$.`,
      answer: {type: 'number', value: -3},
      hint: `Multiply matching components ($${V('i')}$ with $${V('i')}$, and so on), then add the three products. Watch the signs.`,
      solution: ['$\\mathbf{a} \\cdot \\mathbf{b} = 1 \\times 3 + 2 \\times (-1) + (-2) \\times 2$', '$= 3 - 2 - 4 = -3$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: `Find the unit vector in the direction of $${V('2i - j + 2k')}$.`,
      answer: {type: 'mcq', choices: [`$${V('\\tfrac{1}{3}(2i - j + 2k)')}$`, `$${V('\\tfrac{1}{9}(2i - j + 2k)')}$`, `$${V('\\tfrac{1}{3}(-2i + j - 2k)')}$`, `$${V('\\tfrac{1}{5}(2i - j + 2k)')}$`], correct: 0,
        why: {1: 'You divided by $|\\mathbf{v}|^2 = 9$. The magnitude is the square root: $\\sqrt{9} = 3$.',
          2: 'This has length $1$ but points the opposite way. Dividing by a positive magnitude keeps every sign.',
          3: '$5$ is $2 + 1 + 2$, the components added without squaring. The magnitude is $\\sqrt{2^2 + (-1)^2 + 2^2} = 3$.'}},
      hint: 'A unit vector has length $1$. Find the magnitude first, then divide every component by it.',
      solution: [`$|${V('2i - j + 2k')}| = \\sqrt{4 + 1 + 4} = 3$`, `Unit vector: $${V('\\tfrac{1}{3}(2i - j + 2k)')}$`]
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The points $A(3, -1, 4)$ and $B(-1, 5, 2)$ are the ends of a line segment. Find the coordinates of its midpoint $M$.',
      answer: {type: 'point', value: [1, 2, 3]},
      hint: 'The midpoint has position vector $\\tfrac{1}{2}(\\mathbf{a} + \\mathbf{b})$: add the position vectors, then halve.',
      solution: [`$\\overrightarrow{OM} = \\tfrac{1}{2}(\\mathbf{a} + \\mathbf{b}) = ${V('\\tfrac{1}{2}(2i + 4j + 6k) = i + 2j + 3k')}$`, '$M = (1, 2, 3)$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The line $l$ passes through the points $A(1, 2, -1)$ and $B(4, 0, 3)$. Which of these is a vector equation of $l$?',
      answer: {type: 'mcq', choices: [`$\\mathbf{r} = ${V('i + 2j - k + t(3i - 2j + 4k)')}$`, `$\\mathbf{r} = ${V('3i - 2j + 4k + t(i + 2j - k)')}$`,
        `$\\mathbf{r} = ${V('i + 2j - k + t(5i + 2j + 2k)')}$`, `$\\mathbf{r} = ${V('i + 2j - k + t(4i + 3k)')}$`], correct: 0,
        why: {1: 'The two parts are swapped. The fixed vector must be the position of a point on the line, and the vector multiplied by $t$ is the direction.',
          2: 'You added the position vectors. The direction from $A$ to $B$ is $\\mathbf{b} - \\mathbf{a}$.',
          3: `$${V('4i + 3k')}$ is the position vector of $B$, which points from $O$, not along the line. The direction is $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$.`}},
      hint: 'You need a point on the line (either $A$ or $B$) and a direction along it, $\\overrightarrow{AB}$.',
      solution: [`Direction: $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a} = ${V('3i - 2j + 4k')}$`, `Through $A$: $\\mathbf{r} = ${V('i + 2j - k + t(3i - 2j + 4k)')}$`]
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: `The point $(7, p, 7)$ lies on the line $\\mathbf{r} = ${V('i + 2j - k + t(3i - 2j + 4k)')}$. Find the value of $p$.`,
      answer: {type: 'number', value: -2},
      hint: 'Use the $x$-coordinate to find the value of $t$ at this point. The same $t$ gives the $y$-coordinate.',
      solution: ['$x$: $1 + 3t = 7$, so $t = 2$.', '$y$: $p = 2 - 2 \\times 2 = -2$', 'Check $z$: $-1 + 4 \\times 2 = 7$ \\checkmark']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: `Find the angle between the vectors $${V('2i + j - 2k')}$ and $${V('6i + 2j + 3k')}$, correct to 1 decimal place.`,
      answer: {type: 'number', value: deg(Math.acos(8 / 21)), dp: 1, unit: '°'},
      hint: 'Find the scalar product and both magnitudes, then use $\\cos\\theta = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}$.',
      solution: ['$\\mathbf{a} \\cdot \\mathbf{b} = 12 + 2 - 6 = 8$', '$|\\mathbf{a}| = \\sqrt{4 + 1 + 4} = 3$, $|\\mathbf{b}| = \\sqrt{36 + 4 + 9} = 7$', '$\\cos\\theta = \\dfrac{8}{3 \\times 7} = \\dfrac{8}{21}$, so $\\theta = 67.607\\ldots = 67.6^\\circ$ (1 d.p.)']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: `The vectors $${V('p i + 3j + k')}$ and $${V('p i - j - 2p k')}$ are perpendicular. Find the possible values of $p$.`,
      answer: {type: 'set', values: [3, -1], var: 'p'},
      hint: 'Perpendicular vectors have a scalar product of zero. Here that gives a quadratic equation in $p$.',
      solution: ['Scalar product: $p \\times p + 3 \\times (-1) + 1 \\times (-2p) = p^2 - 2p - 3$', 'Perpendicular, so $p^2 - 2p - 3 = 0$', '$(p - 3)(p + 1) = 0$, so $p = 3$ or $p = -1$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: `Show that the lines $\\mathbf{r} = ${V('i + 2j + t(i - j + 2k)')}$ and $\\mathbf{r} = ${V('2j + k + s(2i - j + k)')}$ intersect, and find the coordinates of the point of intersection.`,
      answer: {type: 'point', value: [2, 1, 2]},
      hint: 'Set the $x$-, $y$- and $z$-coordinates equal. Solve two of the equations for $t$ and $s$, then check the third.',
      solution: ['$x$: $1 + t = 2s$, $y$: $2 - t = 2 - s$, $z$: $2t = 1 + s$', 'From $y$: $s = t$. Then $x$: $1 + t = 2t$, so $t = 1$ and $s = 1$.', 'Check $z$: $2 \\times 1 = 2$ and $1 + 1 = 2$ \\checkmark', 'The point is $(1 + 1, 2 - 1, 2) = (2, 1, 2)$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: `Determine whether the lines $$l_1: ${lineCol([1, 1, 0], [2, 1, -1])} \\quad\\text{and}\\quad l_2: ${lineCol([4, 1, 3], [1, -1, 2], 's')}$$ are parallel, intersect or are skew.`,
      answer: {type: 'mcq', choices: ['They are skew.', 'They intersect at $(3, 2, -1)$.', 'They are parallel.'], correct: 0,
        why: {1: '$t = 1$, $s = -1$ fit the $x$- and $y$-equations but not the $z$-equation: $z = -1$ on $l_1$ but $1$ on $l_2$. Always check the third equation.',
          2: 'Parallel lines have direction vectors that are multiples of each other, and these two are not.'}},
      hint: 'Compare the directions first. If they are not parallel, set the coordinates equal (with $t$ and $s$), solve two equations and test the third.',
      solution: ['The directions are not multiples of each other: not parallel.', '$x$: $1 + 2t = 4 + s$, $y$: $1 + t = 1 - s$, $z$: $-t = 3 + 2s$', 'From $y$: $s = -t$. Then $x$: $1 + 2t = 4 - t$, so $t = 1$, $s = -1$.', 'Check $z$: $-1$ on $l_1$ but $3 + 2(-1) = 1$ on $l_2$. They do not meet: **skew**.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Relative to the origin $O$, the points $A$ and $B$ have coordinates $(1, 3, 2)$ and $(4, 5, -1)$. $OABC$ is a parallelogram. Find the coordinates of $C$.',
      figure: {view: [-1.1, 6.7, -0.8, 3.7], equal: true, items: [
        {poly: [[0, 0], [4, 0.6], [5.6, 3], [1.6, 2.4]], color: 'blue', fill: true},
        nm([0, 0], 'O', 'sw'), nm([4, 0.6], 'A', 'se'), nm([5.6, 3], 'B', 'ne'), nm([1.6, 2.4], 'C', 'nw', 'pink')]},
      answer: {type: 'point', value: [3, 2, -3]},
      hint: 'In parallelogram $OABC$, the side $OC$ is parallel to $AB$ and the same length, so $\\overrightarrow{OC} = \\overrightarrow{AB}$.',
      solution: ['In parallelogram $OABC$, $\\overrightarrow{OC} = \\overrightarrow{AB}$.', `$\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a} = ${V('(4 - 1)i + (5 - 3)j + (-1 - 2)k = 3i + 2j - 3k')}$`, `So $C = (3, 2, -3)$. Check: $\\mathbf{a} + \\mathbf{c} = ${V('4i + 5j - k')} = \\mathbf{b}$ \\checkmark`]
    },
    {
      id: 'q12', level: 2, calc: true,
      prompt: `Find the acute angle between the lines $\\mathbf{r} = ${V('3i + j + t(i - 2j + 2k)')}$ and $\\mathbf{r} = ${V('-j + 4k + s(2i + 2j - k)')}$, correct to 1 decimal place.`,
      answer: {type: 'number', value: deg(Math.acos(4 / 9)), dp: 1, unit: '°'},
      hint: 'Only the direction vectors matter for the angle. If your angle comes out obtuse, the acute angle is $180^\\circ$ minus it.',
      solution: [`Directions: $(${V('i - 2j + 2k')}) \\cdot (${V('2i + 2j - k')}) = 2 - 4 - 2 = -4$`, 'Both directions have magnitude $3$, so $\\cos\\theta = \\dfrac{-4}{3 \\times 3} = -\\dfrac{4}{9}$ and $\\theta = 116.387\\ldots^\\circ$', 'This is obtuse, so the acute angle is $180^\\circ - 116.387\\ldots^\\circ = 63.6^\\circ$ (1 d.p.)']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: `The diagram shows a cuboid $OABCDEFG$ with $OA = 6$ units, $OC = 4$ units and $OD = 3$ units. $D$, $E$, $F$ and $G$ are vertically above $O$, $A$, $B$ and $C$. Unit vectors $${V('i')}$, $${V('j')}$ and $${V('k')}$ are parallel to $OA$, $OC$ and $OD$. $M$ is the midpoint of $DG$. Use a scalar product to find angle $AMC$, correct to 1 decimal place.`,
      figure: cuboidQ13(),
      answer: {type: 'number', value: deg(Math.acos(5 / (7 * Math.sqrt(13)))), dp: 1, unit: '°'},
      hint: 'Write down the coordinates of $A$, $C$ and $M$. Both vectors must start at $M$: use $\\overrightarrow{MA}$ and $\\overrightarrow{MC}$.',
      solution: ['$A = (6, 0, 0)$, $C = (0, 4, 0)$ and $M = (0, 2, 3)$.', `$\\overrightarrow{MA} = ${V('6i - 2j - 3k')}$ and $\\overrightarrow{MC} = ${V('2j - 3k')}$`,
        '$\\overrightarrow{MA} \\cdot \\overrightarrow{MC} = 0 - 4 + 9 = 5$, $|\\overrightarrow{MA}| = \\sqrt{49} = 7$, $|\\overrightarrow{MC}| = \\sqrt{13}$', '$\\cos AMC = \\dfrac{5}{7\\sqrt{13}}$, so angle $AMC = 78.573\\ldots = 78.6^\\circ$ (1 d.p.)']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: `The lines $l: \\mathbf{r} = ${V('i + 2k + s(2i + j + a k)')}$ and $m: \\mathbf{r} = ${V('2i + 4j + k + t(i + j - k)')}$ intersect. Find the value of the constant $a$.`,
      answer: {type: 'number', value: -2},
      hint: 'The constant $a$ appears only in the $z$-equation. Use the $x$- and $y$-equations to find $s$ and $t$ first.',
      solution: ['$x$: $1 + 2s = 2 + t$, $y$: $s = 4 + t$, $z$: $2 + as = 1 - t$', 'Subtract the $y$-equation from the $x$-equation: $1 + s = -2$, so $s = -3$ and $t = -7$.', 'The lines meet, so the $z$-equation holds too: $2 - 3a = 1 + 7 = 8$.', '$a = -2$ (and the lines meet at $(-5, -3, 8)$).']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: `The line $l$ has equation $\\mathbf{r} = ${V('i + 2j - k + t(2i - j + 2k)')}$ and the point $P$ has coordinates $(7, 2, 2)$. The point $N$ on $l$ is such that $PN$ is perpendicular to $l$. Find the coordinates of $N$.`,
      answer: {type: 'point', value: [5, 0, 3]},
      hint: 'Write $N$ as a general point of $l$ in terms of $t$. Then $\\overrightarrow{PN}$ must have zero scalar product with the direction of $l$.',
      solution: [`$N = (1 + 2t, 2 - t, -1 + 2t)$, so $\\overrightarrow{PN} = ${V('(2t - 6)i')} - t\\mathbf{j} + ${V('(2t - 3)k')}$`, `$\\overrightarrow{PN} \\cdot (${V('2i - j + 2k')}) = 2(2t - 6) + t + 2(2t - 3) = 9t - 18 = 0$`, '$t = 2$, so $N = (5, 0, 3)$.', `Check: $\\overrightarrow{PN} = ${V('-2i - 2j + k')}$, and $-4 + 2 + 2 = 0$ \\checkmark`]
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'The points $A$, $B$ and $C$ have coordinates $(1, 2, 3)$, $(3, 3, 1)$ and $(4, 0, 5)$. Use a scalar product to show that angle $BAC = 90^\\circ$, and hence find the area of triangle $ABC$, correct to 3 significant figures.',
      answer: {type: 'number', value: 1.5 * Math.sqrt(17), sf: 3},
      hint: 'Both vectors must start at $A$. With a right angle at $A$, the area is half the product of the two sides that meet there.',
      solution: [`$\\overrightarrow{AB} = ${V('2i + j - 2k')}$ and $\\overrightarrow{AC} = ${V('3i - 2j + 2k')}$`, 'Their scalar product is $6 - 2 - 4 = 0$, so angle $BAC = 90^\\circ$.', '$AB = \\sqrt{9} = 3$ and $AC = \\sqrt{17}$', 'Area $= \\tfrac{1}{2} \\times 3 \\times \\sqrt{17} = 6.184\\ldots = 6.18$ (3 s.f.)']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Distance between two points, magnitude of a vector, or the unit vector in its direction (exact lengths)
      id: 'g-magnitude', level: 1,
      make(r) {
        const q = r.pick(QUADS), len = q[3], d = r.shuffle(q.slice(0, 3)).map(c => c * r.sign());
        const kind = r.pick(['points', 'pv', 'vec', 'unit']);
        const sqs = `\\sqrt{${d.map(c => `${par(c)}^2`).join(' + ')}} = \\sqrt{${len * len}} = ${len}`;
        if (kind === 'vec' || kind === 'unit') {
          const name = r.pick(['\\mathbf{v}', '\\mathbf{u}', '\\mathbf{w}']), mag = `$|${name}| = ${sqs}$`;
          if (kind === 'vec') {
            return {
              level: 1, calc: false,
              prompt: `Find the magnitude of the vector $${name} = ${r.chance(0.5) ? ijk(d) : col(d)}$.`,
              answer: {type: 'number', value: len},
              hint: 'Square each component (the squares are never negative), add them, then take the square root.',
              solution: [mag]
            };
          }
          const fr = c => { const [p, s] = simplify(c, len); return s === 1 ? `${p}` : `${p}/${s}`; };
          return {
            level: 1, calc: false,
            prompt: `Find the unit vector in the direction of $${name} = ${ijk(d)}$. Write its components as $(x, y, z)$, using fractions.`,
            answer: {type: 'point', value: d.map(fr)},
            hint: 'A unit vector has length $1$: find the magnitude, then divide every component by it.',
            solution: [mag, `Divide by the magnitude: $\\tfrac{1}{${len}}(${ijk(d)})$`, `Components: $${pt(d.map(c => tex.frac(c, len)))}$`]
          };
        }
        let A, B;
        do { A = vec3(r, -5, 5); B = add(A, d); } while (isZero(A) || isZero(B));
        const useCol = r.chance(0.4);
        return {
          level: 1, calc: false,
          prompt: kind === 'points' ? `Find the distance between the points $A${pt(A)}$ and $B${pt(B)}$.`
            : `The points $A$ and $B$ have position vectors $${useCol ? col(A) : ijk(A)}$ and $${useCol ? col(B) : ijk(B)}$. Find $|\\overrightarrow{AB}|$.`,
          answer: {type: 'number', value: len},
          hint: 'Find $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$ (end minus start), then square its components, add, and take the square root.',
          solution: [`$\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a} = ${ijk(d)}$`, `$|\\overrightarrow{AB}| = ${sqs}$`]
        };
      }
    },
    {
      // Scalar product of two vectors (or of AB and AC from three points)
      id: 'g-scalar', level: 1,
      make(r) {
        const a = nz3(r, 5);
        let b;
        do { b = nz3(r, 5); } while (parallel(a, b));
        const d = dot(a, b), kind = r.pick(['ijk', 'col', 'points']);
        const tail = d === 0 ? ['The scalar product is $0$, so these vectors are perpendicular.'] : [];
        if (kind === 'points') {
          const A = vec3(r, -4, 4), B = add(A, a), C = add(A, b);
          return {
            level: 1, calc: false,
            prompt: `The points $A$, $B$ and $C$ have coordinates $${pt(A)}$, $${pt(B)}$ and $${pt(C)}$. Find $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`,
            answer: {type: 'number', value: d},
            hint: 'Find $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$ first (end minus start). Then multiply matching components and add.',
            solution: [`$\\overrightarrow{AB} = ${ijk(a)}$ and $\\overrightarrow{AC} = ${ijk(b)}$`, `$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${prods(a, b)}$`, `$= ${prodSum(a, b)} = ${tex.num(d)}$`, ...tail]
          };
        }
        return {
          level: 1, calc: false,
          prompt: kind === 'ijk' ? `Find $\\mathbf{a} \\cdot \\mathbf{b}$, where $\\mathbf{a} = ${ijk(a)}$ and $\\mathbf{b} = ${ijk(b)}$.` : `Find the scalar product of $${col(a)}$ and $${col(b)}$.`,
          answer: {type: 'number', value: d},
          hint: 'Multiply matching components, then add the three products. Take care with the signs.',
          solution: [`${kind === 'ijk' ? '$\\mathbf{a} \\cdot \\mathbf{b}' : 'Scalar product $'} = ${prods(a, b)}$`, `$= ${prodSum(a, b)} = ${tex.num(d)}$`, ...tail]
        };
      }
    },
    {
      // A point on a line r = a + tb: find t, or a missing coordinate
      id: 'g-on-line', level: 1,
      make(r) {
        let a;
        do { a = vec3(r, -4, 5); } while (isZero(a));
        const b = nz3(r, 4), t0 = r.pick([-3, -2, -1, 2, 3, 4]), P = add(a, mul(t0, b));
        const k = r.int(0, 2), [o1, o2] = [0, 1, 2].filter(i => i !== k);
        const lineTxt = r.chance(0.4) ? `$$${lineCol(a, b)}.$$` : `$${lineIjk(a, b)}$.`;
        const find = `$${XYZ[k]}$: $${lin(a[k], b[k])} = ${tex.num(P[k])}$, so $t = ${t0}$.`;
        if (r.chance(0.35)) {
          return {
            level: 1, calc: false,
            prompt: `Show that the point $P${pt(P)}$ lies on the line ${lineTxt} Find the value of $t$ at $P$.`,
            answer: {type: 'number', value: t0},
            hint: 'Use one coordinate to find $t$, then check that the same value of $t$ gives the other two coordinates.',
            solution: [find, `Check: $${XYZ[o1]}$: $${subst(a[o1], b[o1], t0)}$ and $${XYZ[o2]}$: $${subst(a[o2], b[o2], t0)}$ \\checkmark`]
          };
        }
        const ask = r.pick(['p', 'q']), j = ask === 'p' ? o1 : o2;
        const shown = [0, 1, 2].map(i => (i === k ? P[i] : i === o1 ? 'p' : 'q'));
        return {
          level: 1, calc: false,
          prompt: `The point $${pt(shown)}$ lies on the line ${lineTxt} Find the value of $${ask}$.`,
          answer: {type: 'number', value: P[j]},
          hint: `Use the coordinate you know to find the value of $t$ at this point. The same $t$ gives $${ask}$.`,
          solution: [find, `$${XYZ[j]}$: $${ask} = ${subst(a[j], b[j], t0)}$`]
        };
      }
    },
    {
      // Find an unknown component that makes two vectors perpendicular
      id: 'g-perpendicular', level: 2,
      make(r) {
        const sym = r.pick(['p', 'q', 'c', '\\lambda']);
        let a = [2, -1, 4], b = [1, 2, 0], k = 1;          // fallback
        for (let n = 0; n < 400; n++) {
          const bb = nz3(r, 5), kk = r.int(0, 2), [i1, i2] = [0, 1, 2].filter(i => i !== kk), aa = [0, 0, 0];
          aa[kk] = r.nonzero(-6, 6); aa[i1] = r.nonzero(-5, 5);
          const rem = -(aa[kk] * bb[kk] + aa[i1] * bb[i1]);
          if (rem % bb[i2] !== 0 || rem === 0 || Math.abs(rem / bb[i2]) > 9) continue;
          aa[i2] = rem / bb[i2]; a = aa; b = bb; k = kk;
          break;
        }
        const p = a[k], c = dot(a, b) - p * b[k], kind = r.pick(['vectors', 'col', 'oab']);
        const terms = a.map((x, i) => `${i === k ? sym : par(x)} \\times ${par(b[i])}`).join(' + ');
        const aS = kind === 'col' ? col(a.map((x, i) => (i === k ? sym : x))) : ijkSym(a, k, sym), bS = kind === 'col' ? col(b) : ijk(b);
        return {
          level: 2, calc: false,
          prompt: kind === 'oab' ? `Relative to the origin $O$, the points $A$ and $B$ have position vectors $${aS}$ and $${bS}$. Given that angle $AOB = 90^\\circ$, find the value of $${sym}$.`
            : `The vectors $${aS}$ and $${bS}$ are perpendicular. Find the value of $${sym}$.`,
          answer: {type: 'number', value: p},
          hint: `Perpendicular vectors have a scalar product of zero. Write the scalar product in terms of $${sym}$ and solve.`,
          solution: [`Perpendicular, so the scalar product is $0$: $${terms} = 0$`, `$${lin(c, b[k], sym)} = 0$`, `$${sym} = ${p}$`]
        };
      }
    },
    {
      // Angle between two vectors, the acute angle between two lines, or an angle ABC at a vertex
      id: 'g-angle', level: 2,
      make(r) {
        let a = [1, 2, 2], b = [4, 1, 3], th = deg(Math.acos(12 / (3 * Math.sqrt(26))));
        for (let n = 0; n < 400; n++) {
          const u = vec3(r, -4, 4), v = vec3(r, -4, 4);
          if (u.filter(x => x).length < 2 || v.filter(x => x).length < 2 || parallel(u, v) || dot(u, v) === 0) continue;
          const t = deg(Math.acos(dot(u, v) / Math.sqrt(dot(u, u) * dot(v, v))));
          if (Math.abs(t * 10 - Math.round(t * 10)) < 1e-6) continue;   // nothing to round
          a = u; b = v; th = t;
          break;
        }
        const d = dot(a, b), ma = dot(a, a), mb = dot(b, b), kind = r.pick(['vectors', 'lines', 'vertex']);
        const acute = kind === 'lines' && d < 0, ans = acute ? 180 - th : th;
        let prompt, u = '\\mathbf{a}', v = '\\mathbf{b}', first;
        if (kind === 'vectors') {
          prompt = `Find the angle between the vectors $${ijk(a)}$ and $${ijk(b)}$, correct to 1 decimal place.`;
          first = `Let $\\mathbf{a} = ${ijk(a)}$ and $\\mathbf{b} = ${ijk(b)}$.`;
        } else if (kind === 'lines') {
          prompt = `Find the acute angle between the lines $${lineIjk(vec3(r, -3, 4), a, 't')}$ and $${lineIjk(vec3(r, -3, 4), b, 's')}$, correct to 1 decimal place.`;
          [u, v] = ['\\mathbf{d}_1', '\\mathbf{d}_2'];
          first = `Only the directions matter: $\\mathbf{d}_1 = ${ijk(a)}$ and $\\mathbf{d}_2 = ${ijk(b)}$.`;
        } else {
          const B = vec3(r, -3, 4);
          prompt = `The points $A$, $B$ and $C$ have coordinates $${pt(add(B, a))}$, $${pt(B)}$ and $${pt(add(B, b))}$. Find angle $ABC$, correct to 1 decimal place.`;
          [u, v] = ['\\overrightarrow{BA}', '\\overrightarrow{BC}'];
          first = `Both vectors start at $B$: $\\overrightarrow{BA} = ${ijk(a)}$ and $\\overrightarrow{BC} = ${ijk(b)}$.`;
        }
        return {
          level: 2, calc: true,
          prompt,
          answer: {type: 'number', value: ans, dp: 1, unit: '°'},
          hint: kind === 'lines' ? 'Use the direction vectors only. If your angle is obtuse, the acute angle is $180^\\circ$ minus it.'
            : kind === 'vertex' ? 'Both vectors must start at the vertex $B$: use $\\overrightarrow{BA}$ and $\\overrightarrow{BC}$.' : 'Find the scalar product and both magnitudes, then $\\cos\\theta$.',
          solution: [first, `$${u} \\cdot ${v} = ${prods(a, b)} = ${d}$`, `$|${u}| = ${root(ma)}$ and $|${v}| = ${root(mb)}$`,
            `$\\cos\\theta = \\dfrac{${d}}{${root(ma)} \\times ${root(mb)}}$, so $\\theta = ${calc(th)}^\\circ$`,
            acute ? `This is obtuse, so the acute angle between the lines is $180^\\circ - ${calc(th)}^\\circ = ${roundTo(ans, 1).toFixed(1)}^\\circ$ (1 d.p.)`
              : `$\\theta = ${roundTo(ans, 1).toFixed(1)}^\\circ$ (1 d.p.)`]
        };
      }
    },
    {
      // Two lines that meet: show they intersect and find the point
      id: 'g-intersect', level: 2,
      make(r) {
        const {X, a, b, c, d, t0, s0, i, j, k} = meetingLines(r);
        const [T, S] = r.pick([['t', 's'], ['t', 's'], ['\\lambda', '\\mu']]);
        const lines = r.chance(0.5) ? `$$l: ${lineCol(a, b, T)}, \\qquad m: ${lineCol(c, d, S)}$$` : `$l: ${lineIjk(a, b, T)}$ and $m: ${lineIjk(c, d, S)}$`;
        return {
          level: 2, calc: false,
          prompt: `Show that the lines ${lines} intersect, and find the coordinates of the point of intersection.`,
          answer: {type: 'point', value: X},
          hint: 'Set the coordinates equal: one equation each for $x$, $y$ and $z$. Solve two of them, then check the third.',
          solution: [eqsLine(a, b, c, d, T, S), `Solving the $${XYZ[i]}$- and $${XYZ[j]}$-equations together: $${T} = ${t0}$ and $${S} = ${s0}$.`,
            `Check $${XYZ[k]}$: $${subst(a[k], b[k], t0)}$ and $${subst(c[k], d[k], s0)}$ \\checkmark`, `The lines meet at $${pt(X)}$.`]
        };
      }
    },
    {
      // Classify two lines: parallel, intersecting or skew
      id: 'g-classify', level: 3,
      make(r) {
        const kind = r.pick(['parallel', 'meet', 'skew', 'skew']);
        const [T, S] = r.pick([['t', 's'], ['\\lambda', '\\mu']]);
        const choices = ['The lines are parallel.', 'The lines intersect.', 'The lines are skew.'];
        const q = (a, b, c, d, correct, why, solution) => ({level: 3, calc: false,
          prompt: `Determine whether the lines $$l: ${lineCol(a, b, T)} \\quad\\text{and}\\quad m: ${lineCol(c, d, S)}$$ are parallel, intersect or are skew.`,
          answer: {type: 'mcq', choices, correct, why}, solution,
          hint: 'Compare the directions first. If they are not parallel, solve two of the coordinate equations and test the third.'});
        const notPar = 'Parallel lines have direction vectors that are multiples of each other, and these are not.';
        if (kind === 'parallel') {
          const a = vec3(r, -4, 5), b = dir3(r), m = r.pick([-3, -2, -1, 2, 3]), d = mul(m, b);
          let c;
          do { c = vec3(r, -4, 5); } while (parallel(sub(c, a), b));
          return q(a, b, c, d, 0, {1: 'The direction vectors are multiples of each other, so the lines are parallel, and distinct parallel lines never meet.',
            2: `Skew lines are not parallel, but here the direction of $m$ is $${m}$ times the direction of $l$.`},
          [`$${col(d)} = ${m === -1 ? '-' : m}${col(b)}$, so the lines are **parallel**.`,
            `From $${pt(a)}$ on $l$ to $${pt(c)}$ on $m$ is $${ijk(sub(c, a))}$, not a multiple of the direction, so they are not the same line.`]);
        }
        const {X, a, b, c, d, t0, s0, i, j, k} = meetingLines(r);
        if (kind === 'skew') c[k] += r.nonzero(-3, 3);       // breaks only the check equation
        const lhs = subst(a[k], b[k], t0), rhs = subst(c[k], d[k], s0);
        const work = ['The direction vectors are not multiples of each other, so the lines are not parallel.', eqsLine(a, b, c, d, T, S),
          `The $${XYZ[i]}$- and $${XYZ[j]}$-equations give $${T} = ${t0}$ and $${S} = ${s0}$.`];
        if (kind === 'meet') {
          return q(a, b, c, d, 1, {0: notPar, 2: `Solve two of the equations and test the third: here it holds, so the lines do meet, at $${pt(X)}$.`},
            [...work, `Check $${XYZ[k]}$: $${lhs}$ and $${rhs}$ \\checkmark`, `The lines **intersect**, at $${pt(X)}$.`]);
        }
        return q(a, b, c, d, 2, {0: notPar, 1: `Two of the equations can always be solved (here $${T} = ${t0}$, $${S} = ${s0}$), but the $${XYZ[k]}$-equation fails for these values, so the lines do not meet.`},
          [...work, `Check $${XYZ[k]}$: $${lhs}$ but $${rhs}$, which is different.`, 'No values satisfy all three equations and the lines are not parallel, so they are **skew**.']);
      }
    },
    {
      // Foot of the perpendicular from a point to a line, or the perpendicular distance
      id: 'g-foot', level: 3,
      make(r) {
        let b = [1, 2, 2], v = [2, -2, 1];
        for (let n = 0; n < 400; n++) {
          const bb = dir3(r), w = cross(bb, vec3(r, -2, 2));
          if (isZero(w)) continue;
          const g = gcd(gcd(w[0], w[1]), w[2]), vv = w.map(x => x / g + 0);
          if (Math.max(...vv.map(Math.abs)) > 5 || dot(vv, vv) < 5) continue;
          b = bb; v = vv;
          break;
        }
        v = mul(r.pick([1, 1, 2, -1]), v);
        let a;
        do { a = vec3(r, -4, 5); } while (isZero(a));
        const t0 = r.pick([-2, -1, 1, 2, 3]), H = add(a, mul(t0, b)), P = add(H, v);
        const B2 = dot(b, b), C = dot(b, sub(a, P));
        const isFoot = r.chance(0.6), F = isFoot ? r.pick(['H', 'N', 'F']) : 'H';
        const ph = sub(a, P).map((x, q) => lin(x, b[q]));
        const eq = b.map((x, q) => [x, q]).filter(([x]) => x !== 0)
          .map(([x, q], n) => `${n === 0 ? (x < 0 ? '-' : '') : x < 0 ? ' - ' : ' + '}${Math.abs(x) === 1 ? '' : Math.abs(x)}(${ph[q]})`).join('');
        const work = [`$${F} = ${pt(a.map((x, q) => lin(x, b[q])))}$ for some $t$, so $\\overrightarrow{P${F}} = ${col(ph)}$`,
          `$\\overrightarrow{P${F}} \\cdot ${col(b)} = 0$: $${eq} = 0$`, `$${tex.coef(B2, 't', true)}${tex.signed(C)} = 0$, so $t = ${t0}$`];
        const stem = `The line $l$ has equation $${lineIjk(a, b)}$ and the point $P$ has coordinates $${pt(P)}$.`;
        const how = `a general point of $l$ in terms of $t$. Then $\\overrightarrow{P${F}}$ must have zero scalar product with the direction of $l$.`;
        if (isFoot) {
          return {
            level: 3, calc: false,
            prompt: `${stem} The point $${F}$ on $l$ is the foot of the perpendicular from $P$ to $l$. Find the coordinates of $${F}$.`,
            answer: {type: 'point', value: H},
            hint: `Write $${F}$ as ${how}`,
            solution: [...work, `$${F} = ${pt(H)}$`]
          };
        }
        const L2 = dot(v, v), exact = isSquare(L2), L = Math.sqrt(L2);
        return {
          level: 3, calc: !exact,
          prompt: `${stem} Find the perpendicular distance from $P$ to $l$${exact ? '' : ', correct to 3 significant figures'}.`,
          answer: exact ? {type: 'number', value: L} : {type: 'number', value: L, sf: 3},
          hint: `Find the foot $H$ of the perpendicular first: write $H$ as ${how}`,
          solution: [...work, `$${F} = ${pt(H)}$ and $\\overrightarrow{P${F}} = ${ijk(mul(-1, v))}$`,
            `Distance $= \\sqrt{${L2}} = ${exact ? tex.num(L) : `${calc(L)} = ${Number(L.toPrecision(3)).toPrecision(3)}$ (3 s.f.)`}${exact ? '$' : ''}`]
        };
      }
    }
  ],

  // Colours: position vectors blue, directions green, displacements orange.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: BOXVIEW,
        beats: [
          {say: 'Picture two straight paths in space, like these two edges of a box.',
            do: [{title: 'Lines in three dimensions'}, {draw: VB.items}, {draw: [edge('DE', 'h1', 'pink'), edge('BF', 'h2', 'pink')]}]},
          {say: 'They are not parallel, and yet they never meet.',
            do: [{text: 'Not parallel, and they never meet.'}, {highlight: 'h1'}, {highlight: 'h2'}]},
          {say: 'On a flat page that is impossible, but in space it is common. Such lines are called skew.',
            do: [{text: 'Such lines are **skew**.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Position vectors',
        layout: 'split',
        figure: {view: [-2.6, 5.0, -2.0, 7.5], equal: true},
        beats: [
          {say: 'In three dimensions, i, j and k are unit vectors along the x, y and z axes.',
            do: [{title: 'Position vectors'},
              {draw: [arrow(AX([3.4, 0, 0]), '$x$', 'sw', 'muted', {labelAt: 1}), arrow(AX([0, 4.4, 0]), '$y$', 'e', 'muted', {labelAt: 1}),
                arrow(AX([0, 0, 6.9]), '$z$', 'n', 'muted', {labelAt: 1}), nm([0, 0], 'O', 'se')]},
              {draw: [arrow(AX([1, 0, 0]), '$\\mathbf{i}$', 'nw', 'yellow', {id: 'ui', labelAt: 1}), arrow(AX([0, 1, 0]), '$\\mathbf{j}$', 'n', 'yellow', {id: 'uj', labelAt: 1}),
                arrow(AX([0, 0, 1]), '$\\mathbf{k}$', 'w', 'yellow', {id: 'uk', labelAt: 1})]},
              {text: `$${V('i')}$, $${V('j')}$, $${V('k')}$: unit vectors along the axes`}]},
          {say: 'To reach P, go two along x, three along y, then six up.',
            do: [{fade: 'ui'}, {fade: 'uj'}, {fade: 'uk'},
              {draw: [{seg: [[0, 0], AX([2, 0, 0])], color: 'blue', label: '$2$', anchor: 'nw'},
                {seg: [AX([2, 0, 0]), AX([2, 3, 0])], color: 'green', label: '$3$', anchor: 's'},
                {seg: [AX([2, 3, 0]), AX([2, 3, 6])], color: 'pink', label: '$6$', anchor: 'e'},
                nm(AX([2, 3, 6]), 'P(2, 3, 6)', 'ne')]}]},
          {say: 'So the position vector of P is two i plus three j plus six k, or this column.',
            do: [{draw: {vector: [[0, 0], AX([2, 3, 6])], id: 'op', color: 'orange'}},
              {math: `\\overrightarrow{OP} = ${V('2i + 3j + 6k')} = ${col([2, 3, 6])}`, id: 'op1'}]},
          {say: 'Its magnitude is Pythagoras in three dimensions: the root of four plus nine plus thirty six, which is seven.',
            do: [{highlight: 'op'}, {math: '|\\overrightarrow{OP}| = \\sqrt{2^2 + 3^2 + 6^2} = 7', id: 'mag'}, {box: 'mag'}]},
          {say: 'To travel from A to B, go back to the origin, then out to B.',
            do: [{clear: 'all'},
              {draw: [{vector: [[-1.6, -1.2], [3.8, 0.6]], color: 'blue', label: '$\\mathbf{a}$', anchor: 'se'},
                {vector: [[-1.6, -1.2], [0.4, 5.8]], color: 'green', label: '$\\mathbf{b}$', anchor: 'w'},
                nm([-1.6, -1.2], 'O', 'sw'), nm([3.8, 0.6], 'A', 'e'), nm([0.4, 5.8], 'B', 'n')]},
              {draw: {vector: [[3.8, 0.6], [0.4, 5.8]], color: 'orange', label: '$\\mathbf{b} - \\mathbf{a}$', labelAt: 0.3, anchor: 'ne'}},
              {math: '\\overrightarrow{AB} = -\\mathbf{a} + \\mathbf{b}', id: 'ab0'}]},
          {say: 'So A B is b minus a: end minus start. The midpoint of A B is a half of a plus b.',
            do: [{math: '\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}', id: 'ab', note: 'end minus start'}, {box: 'ab'},
              {draw: [{seg: [[-1.6, -1.2], [2.1, 3.2]], color: 'yellow', dashed: true}, nm([2.1, 3.2], 'M', 'ne', 'yellow')]},
              {math: '\\overrightarrow{OM} = \\tfrac{1}{2}(\\mathbf{a} + \\mathbf{b})', id: 'mid'}]}
        ]
      },
      {
        chapter: 'The equation of a line',
        layout: 'split',
        figure: {view: [-1, 6.6, -0.8, 5.8], equal: true},
        beats: [
          {say: 'A line is fixed by one point on it and a direction.',
            do: [{title: 'The equation of a line'}, {draw: [LN.O, LN.a, LN.A]}]},
          {say: 'Here, A is on the line, and the line is parallel to the vector b.',
            do: [{draw: [LN.line, LN.b]}]},
          {say: 'Start at A, then travel t lots of b. When t is one, you reach this point. When t is two, twice as far.',
            do: [{draw: {point: along(1), id: 'R', label: '$R$', anchor: 'nw', color: 'yellow'}, at: 2.4}, {math: 't = 1', id: 'tv', at: 2.6},
              {animate: {id: 'R', to: {point: along(2)}, dur: 1.4}, at: 4.9}, {replace: 'tv', math: 't = 2', at: 5.2}]},
          {say: 'Negative t goes the other way. Every real value of t gives exactly one point on the line.',
            do: [{animate: {id: 'R', to: {point: along(-1)}, dur: 2}}, {replace: 'tv', math: 't = -1', at: 1.2}]},
          {say: 'So the vector equation of the line is r equals a plus t b, and t is called the parameter.',
            do: [{fade: 'tv'}, {math: '\\mathbf{r} = \\mathbf{a} + t\\mathbf{b}', id: 'eq', note: '$t$ is the parameter'}, {box: 'eq'}]},
          {say: 'Through two points? Use the vector between them as the direction, here two i plus four j minus k.',
            do: [{text: 'Through $A(1, 0, 3)$ and $B(3, 4, 2)$:'}, {math: `\\overrightarrow{AB} = ${V('2i + 4j - k')}`, id: 'd2'},
              {math: `\\mathbf{r} = ${V('i + 3k + t(2i + 4j - k)')}`, id: 'eq2'}]}
        ]
      },
      {
        chapter: 'The scalar product',
        layout: 'split',
        figure: {view: [-1.6, 5.4, -0.8, 4.8], equal: true},
        beats: [
          {say: 'The scalar product of two vectors is a number: multiply matching components, then add.',
            do: [{title: 'The scalar product'},
              {draw: [{vector: [[0, 0], [4.5, 0.8]], id: 'va', color: 'blue', label: '$\\mathbf{a}$', labelAt: 0.75, anchor: 'se'},
                {vector: [[0, 0], [2.17, 3.5]], id: 'vb', color: 'green', label: '$\\mathbf{b}$', labelAt: 0.75, anchor: 'nw'}]},
              {math: '\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3', id: 'def'}]},
          {say: 'It also equals the two lengths multiplied, times the cosine of the angle between them.',
            do: [{draw: {arc: [[0, 0], 1.1, 10.08, 58.28], id: 'th', color: 'yellow', label: '$\\theta$'}},
              {math: '\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta', id: 'cosf'}, {box: 'cosf'}]},
          {say: 'So it finds angles. Take a equals i plus two j plus two k, and b equals four i plus three k.',
            do: [{math: `\\mathbf{a} = ${V('i + 2j + 2k')}, \\quad \\mathbf{b} = ${V('4i + 3k')}`, id: 'ab'}]},
          {say: 'A dot b is four plus zero plus six, which is ten. The lengths are three and five.',
            do: [{math: '\\mathbf{a} \\cdot \\mathbf{b} = 4 + 0 + 6 = 10', id: 'dt'}, {math: '|\\mathbf{a}| = 3, \\quad |\\mathbf{b}| = 5', id: 'ls'}]},
          {say: 'So cos theta is ten fifteenths, or two thirds, and theta is forty eight point two degrees.',
            do: [{math: '\\cos\\theta = \\tfrac{10}{15} = \\tfrac{2}{3}, \\quad \\theta = 48.2^\\circ', id: 'ang'}, {box: 'ang'}]},
          {say: 'When the scalar product is zero, cos theta is zero: the vectors are perpendicular.',
            do: [{fade: 'th'}, {animate: {id: 'vb', to: {vector: [[0, 0], [-0.721, 4.055]]}, dur: 1.6}},
              {draw: {angle: [[4.5, 0.8], [0, 0], [-0.721, 4.055]], right: true, color: 'yellow'}, at: 2.1},
              {math: '\\mathbf{a} \\cdot \\mathbf{b} = 0 \\iff \\text{perpendicular}', id: 'perp'}]},
          {say: 'Your turn. Are three i minus j plus two k, and i plus five j plus k, perpendicular?',
            do: [{clear: 'board'}, {math: V('3i - j + 2k \\quad \\text{and} \\quad i + 5j + k'), id: 'tq'}, {try: 'Are these vectors perpendicular?', seconds: 8}]},
          {say: 'Three, minus five, plus two makes zero. So yes, they are.',
            do: [{answer: '$3 - 5 + 2 = 0$, so yes: they are perpendicular.'}]}
        ]
      },
      {
        chapter: 'Meet, parallel or skew?',
        layout: 'split',
        figure: BOXVIEW,
        beats: [
          {say: 'Back to the box. These two edges point the same way, so they are parallel.',
            do: [{title: 'Meet, parallel or skew?'}, {draw: VB.items}, {draw: [edge('DG', 'p1', 'blue'), edge('AB', 'p2', 'blue')]},
              {text: '**Parallel**: directions are multiples.'}]},
          {say: 'These two meet at a corner: they intersect.',
            do: [{fade: 'p1'}, {fade: 'p2'}, {draw: [edge('OA', 'm1', 'green'), edge('AE', 'm2', 'green'), {point: VB.P.A, id: 'mA', color: 'yellow'}]},
              {text: '**Intersect**: one shared point.'}]},
          {say: 'And these two are skew.',
            do: [{fade: 'm1'}, {fade: 'm2'}, {fade: 'mA'}, {draw: [edge('DE', 's1', 'pink'), edge('BF', 's2', 'pink')]}]},
          {say: 'With vectors, compare the directions first. If one is a multiple of the other, the lines are parallel.',
            do: [{clear: 'board'}, {list: ['Directions multiples? **Parallel**.']}]},
          {say: 'If not, give each line its own parameter, t and s, and set the coordinates equal.',
            do: [{list: ['If not: use $t$ and $s$, set $x$, $y$, $z$ equal.']}]},
          {say: 'That gives three equations. Solve two, then check the third: if it works, they meet; if not, they are skew.',
            do: [{list: ['Solve two, then **check the third**.', 'Works: **intersect**. Fails: **skew**.']}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'Do these lines meet? The directions are not multiples, so they are not parallel.',
            do: [{title: 'Do the lines meet?'}, {math: `l: ${lineCol([2, 1, 3], [1, 1, -1])} \\qquad m: ${lineCol([1, 6, 0], [1, -2, 1], 's')}`, id: 'lm', note: 'not parallel'}]},
          {say: 'Set the coordinates equal, with t for the first line and s for the second.',
            do: [{math: '\\begin{aligned} x: \\ \\ 2 + t &= 1 + s \\\\ y: \\ \\ 1 + t &= 6 - 2s \\\\ z: \\ \\ 3 - t &= s \\end{aligned}', id: 'eqs'}]},
          {say: 'The z equation gives s equals three minus t. Then the x equation gives t equals one, so s is two.',
            do: [{fade: 'lm'}, {math: '2 + t = 1 + (3 - t) \\Rightarrow t = 1, \\ s = 2', id: 'ts'}]},
          {say: 'Now the vital check in the y equation: two on both sides. It works.',
            do: [{math: 'y: \\ \\ 1 + 1 = 2, \\quad 6 - 2(2) = 2 \\ \\checkmark', id: 'chk', note: 'the third equation holds'}]},
          {say: 'So the lines meet. Put t equals one into line l: the point is three, two, two.',
            do: [{math: '\\text{They meet at } (3, 2, 2)', id: 'pt'}, {box: 'pt'}]},
          {say: 'Never stop after two equations: they can always be solved. The third one decides.',
            do: [{text: 'Two equations can always be solved: the **third** decides.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1, 6.8, -0.6, 5.8], equal: true},
        beats: [
          {say: 'Exam style. Find the foot of the perpendicular from P, eight, one, minus one, to the line l.',
            do: [{title: 'Exam-style'}, {math: `l: \\mathbf{r} = ${V('3j + k + t(2i - 2j + k)')}`, id: 'l'},
              {draw: [{seg: [L0, L1], color: 'blue', label: '$l$', labelAt: 0.94, anchor: 'n'},
                {vector: [[-0.04, 1.012], [1.5, 1.32]], color: 'green', label: '$\\mathbf{b}$', anchor: 's'},
                nm(FP, 'P(8, 1, -1)', 'n')]}]},
          {say: 'The foot, H, is the point of l closest to P, where P H meets l at a right angle.',
            do: [{draw: [{seg: [FP, FH], color: 'pink', dashed: true}, {angle: [L1, FH, FP], right: true, color: 'muted'},
              nm(FH, 'H', 'se', 'yellow')]}]},
          {say: 'H is on l, so write it using t. Then P H is H minus P.',
            do: [{clear: 'board'}, {math: 'H = (2t, \\ 3 - 2t, \\ 1 + t)', id: 'h'}, {math: `\\overrightarrow{PH} = ${col(['2t - 8', '2 - 2t', '2 + t'])}`, id: 'ph'}]},
          {say: 'P H is perpendicular to the direction, so their scalar product is zero: nine t minus eighteen is zero, and t is two.',
            do: [{math: '2(2t - 8) - 2(2 - 2t) + (2 + t) = 0', id: 'dp', note: '$\\overrightarrow{PH} \\cdot \\mathbf{b} = 0$'}, {math: '9t - 18 = 0 \\Rightarrow t = 2', id: 't2'}]},
          {say: 'So H is four, minus one, three, and the distance P H is six.',
            do: [{clear: 'board'}, {math: 'H = (4, -1, 3)', id: 'hh'}, {math: '|\\overrightarrow{PH}| = \\sqrt{16 + 4 + 16} = 6', id: 'dist'}, {box: 'hh'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-1, 6.6, -0.8, 5.8], equal: true},
        beats: [
          {say: 'To recap: A B is b minus a, and a magnitude is the root of the sum of the squares.',
            do: [{title: 'Recap'}, {draw: [LN.line, LN.O, LN.a, LN.b, LN.A, nm(along(2), 'R', 'nw', 'yellow')]},
              {list: ['$\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$', '$|\\mathbf{v}| = \\sqrt{x^2 + y^2 + z^2}$']}]},
          {say: 'A line is r equals a plus t b. For two lines, compare directions, then solve two equations and check the third.',
            do: [{list: ['Line: $\\mathbf{r} = \\mathbf{a} + t\\mathbf{b}$', 'Directions, then solve two, **check the third**']}]},
          {say: 'The scalar product finds angles, and is zero for perpendicular vectors. Now try the practice questions.',
            do: [{list: ['$\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$; zero means perpendicular']},
              {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
