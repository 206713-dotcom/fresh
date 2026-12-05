// Triangle centres, Ceva & mass points: centroid and medians, incentre and inradius (area = rs), circumcentre and
// R = abc/4K, orthocentre and the Euler line, Ceva's theorem, Menelaus' theorem, mass points and area ratios with cevians.
import {tex, gcd, simplify} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const r3 = x => Math.round(x * 1000) / 1000;
const pt = (name, p, anchor, color = 'white') => ({point: p.map(r3), label: `$${name}$`, anchor, color});
const lbl = (p, text, anchor, color = 'white') => ({label: p.map(r3), text, anchor, color});
const P2 = p => `(${tex.num(p[0])}, ${tex.num(p[1])})`;
const lerp = (P, Q, t) => [r3(P[0] + t * (Q[0] - P[0])), r3(P[1] + t * (Q[1] - P[1]))];
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
/** Intersection of line P1P2 with line P3P4. */
function meet(P1, P2, P3, P4) {
  const d = (P1[0] - P2[0]) * (P3[1] - P4[1]) - (P1[1] - P2[1]) * (P3[0] - P4[0]);
  const a = P1[0] * P2[1] - P1[1] * P2[0], b = P3[0] * P4[1] - P3[1] * P4[0];
  return [r3((a * (P3[0] - P4[0]) - (P1[0] - P2[0]) * b) / d), r3((a * (P3[1] - P4[1]) - (P1[1] - P2[1]) * b) / d)];
}
/** Foot of the perpendicular from P to line QR. */
function foot(P, Q, R) {
  const dx = R[0] - Q[0], dy = R[1] - Q[1], t = ((P[0] - Q[0]) * dx + (P[1] - Q[1]) * dy) / (dx * dx + dy * dy);
  return [r3(Q[0] + t * dx), r3(Q[1] + t * dy)];
}
/** Centres of triangle ABC: centroid G, incentre I and inradius r, circumcentre O and radius R, orthocentre H. */
function centres(A, B, C) {
  const a = dist(B, C), b = dist(C, A), c = dist(A, B), p = a + b + c;
  const K = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) / 2;
  const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const I = [(a * A[0] + b * B[0] + c * C[0]) / p, (a * A[1] + b * B[1] + c * C[1]) / p];
  const D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
  const s2 = P => P[0] * P[0] + P[1] * P[1];
  const O = [(s2(A) * (B[1] - C[1]) + s2(B) * (C[1] - A[1]) + s2(C) * (A[1] - B[1])) / D, (s2(A) * (C[0] - B[0]) + s2(B) * (A[0] - C[0]) + s2(C) * (B[0] - A[0])) / D];
  const H = [A[0] + B[0] + C[0] - 2 * O[0], A[1] + B[1] + C[1] - 2 * O[1]];
  return {G: G.map(r3), I: I.map(r3), r: r3((2 * K) / p), O: O.map(r3), R: r3(dist(O, A)), H: H.map(r3)};
}
/** An exact fraction p/q for answers and TeX. */
function fr(p, q) {
  const [a, b] = simplify(p, q);
  return {tex: tex.frac(a, b), value: a / b, exact: b === 1 ? true : `${a}/${b}`, a, b};
}
const numAns = f => ({type: 'number', value: f.value, exact: f.exact});
/** √n simplified: {tex, plain}. */
function root(n) {
  let k = 1, m = n;
  for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; }
  return m === 1 ? {tex: `${k}`, plain: `${k}`, k, m} : {tex: `${k === 1 ? '' : k}\\sqrt{${m}}`, plain: `${k === 1 ? '' : k}sqrt(${m})`, k, m};
}

// Heronian triangles (integer sides and area), sides up to 30
const HERON = [];
for (let a = 3; a <= 30; a++) for (let b = a; b <= 30; b++) for (let c = b; c < a + b && c <= 30; c++) {
  if ((a + b + c) % 2) continue;
  const s = (a + b + c) / 2, K2 = s * (s - a) * (s - b) * (s - c), K = Math.round(Math.sqrt(K2));
  if (K * K === K2 && gcd(gcd(a, b), c) <= 2 && !(a * a + b * b === c * c && gcd(gcd(a, b), c) === 2)) HERON.push([a, b, c, K]);
}
const RIGHT = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];

// Figures
const T1 = {A: [2, 4.8], B: [0, 0], C: [5.6, 0]};           // 13-14-15 scaled by 0.4
const C1 = centres(T1.A, T1.B, T1.C);
const T1M = {a: lerp(T1.B, T1.C, 0.5), b: lerp(T1.C, T1.A, 0.5), c: lerp(T1.A, T1.B, 0.5)};
const T1F = {a: foot(C1.I, T1.B, T1.C), b: foot(C1.I, T1.C, T1.A), c: foot(C1.I, T1.A, T1.B)};
const T2 = {A: [1, 6], B: [0, 0], C: [8, 0]};               // for the Euler line
const C2 = centres(T2.A, T2.B, T2.C);
const T2F = {a: foot(T2.A, T2.B, T2.C), b: foot(T2.B, T2.C, T2.A), c: foot(T2.C, T2.A, T2.B)};
const T3 = {A: [1.6, 4.6], B: [0, 0], C: [6, 0]};           // cevian figures
const CEVA = (() => {
  const D = lerp(T3.B, T3.C, 2 / 5), E = lerp(T3.C, T3.A, 4 / 9), P = meet(T3.A, D, T3.B, E), F = meet(T3.C, P, T3.A, T3.B);
  return {D, E, P, F};
})();
const MASS = (() => {
  const D = lerp(T3.B, T3.C, 1 / 3), E = lerp(T3.A, T3.C, 1 / 2), P = meet(T3.A, D, T3.B, E);
  return {D, E, P};
})();
const SEVENTH = (() => {
  const {A, B, C} = T3;
  const D = lerp(B, C, 1 / 3), E = lerp(C, A, 1 / 3), F = lerp(A, B, 1 / 3);
  return {D, E, F, P: meet(A, D, B, E), Q: meet(B, E, C, F), R: meet(C, F, A, D)};
})();
const MEN = (() => {
  const A = [2.6, 4.4], B = [0.8, 0], C = [6.2, 0];
  const F = lerp(A, B, 2 / 3), E = lerp(C, A, 3 / 4), D = meet(F, E, B, C);
  return {A, B, C, F, E, D};
})();
const triItems = (T, color = 'white') => [{poly: [T.A, T.B, T.C], color}, pt('A', T.A, 'n'), pt('B', T.B, 'sw'), pt('C', T.C, 'se')];

export default {
  id: 'ge-centres',
  title: 'Triangle centres, Ceva & mass points',
  unit: 'geometry',
  tier: 'advanced',
  requires: ['ge-trig'],
  contests: ['AMC 12', 'AIME', 'UKMT Senior', 'BMO1'],
  summary: 'Know the centroid, incentre, circumcentre and orthocentre with their key formulas, and split sides and cevians in the right ratios with Ceva, Menelaus and mass points.',

  learn: {
    intro: 'Every triangle has four classical centres where three special lines meet: medians at the centroid, angle bisectors at the incentre, perpendicular bisectors at the circumcentre and altitudes at the orthocentre. Each comes with a formula that contest problems love, such as $K = rs$ and $R = \\frac{abc}{4K}$. Lines from a vertex to the opposite side (**cevians**) are handled by Ceva\'s theorem, Menelaus\' theorem and the quick bookkeeping of **mass points**.',
    sections: [
      {
        title: 'The centroid and the medians',
        body: [
          'A **median** joins a vertex to the midpoint of the opposite side. The three medians meet at the **centroid** $G$, which divides each median in the ratio $2 : 1$, the longer part next to the vertex.',
          'In coordinates, $G$ is the average of the vertices: $\\left(\\frac{x_1 + x_2 + x_3}{3}, \\frac{y_1 + y_2 + y_3}{3}\\right)$. The three medians cut the triangle into **six small triangles of equal area**, each $\\frac{1}{6}$ of the whole, so $[GBC] = \\frac{1}{3}[ABC]$.',
          'In a right triangle the median to the hypotenuse is half the hypotenuse (the midpoint of the hypotenuse is the circumcentre), so the centroid is $\\frac{2}{3} \\times \\frac{c}{2} = \\frac{c}{3}$ from the right angle.'
        ],
        formula: 'AG : GM = 2 : 1, \\quad G = \\tfrac{1}{3}(A + B + C)'
      },
      {
        title: 'The incentre: area = rs',
        body: [
          'The angle bisectors meet at the **incentre** $I$, the centre of the circle touching all three sides. Joining $I$ to the vertices splits the triangle into three triangles with bases $a$, $b$, $c$ and the same height $r$, so the area is $K = \\frac{1}{2}r(a + b + c) = rs$, where $s$ is the semi-perimeter.',
          '**Tangent lengths.** The two tangents from a vertex to the incircle are equal. If the incircle touches $BC$ at $D$, then $BD = s - b$ and $CD = s - c$. For a right triangle with legs $a$, $b$ and hypotenuse $c$ this gives $r = \\frac{a + b - c}{2}$.',
          'The bisector from $A$ meets $BC$ at $D$ with $\\frac{BD}{DC} = \\frac{c}{b}$, and the incentre divides it in the ratio $AI : ID = (b + c) : a$.'
        ],
        formula: 'K = rs, \\quad BD = s - b'
      },
      {
        title: 'The circumcentre: R = abc / 4K',
        body: [
          'The perpendicular bisectors of the sides meet at the **circumcentre** $O$, equidistant from the three vertices; the circle through them has radius $R$. It is inside an acute triangle, on the hypotenuse of a right triangle (so $R = \\frac{c}{2}$) and outside an obtuse one.',
          'From the extended sine rule $a = 2R\\sin A$ and the area $K = \\frac{1}{2}bc\\sin A$ we get $R = \\frac{abc}{4K}$. For the $13, 14, 15$ triangle, $K = 84$, so $R = \\frac{2730}{336} = \\frac{65}{8}$ and $r = \\frac{84}{21} = 4$.',
          '**Euler\'s formula** links the two circles: $OI^2 = R(R - 2r)$, which shows that $R \\ge 2r$, with equality only for an equilateral triangle.'
        ],
        formula: 'R = \\frac{abc}{4K}, \\quad OI^2 = R(R - 2r)'
      },
      {
        title: 'The orthocentre and the Euler line',
        body: [
          'The three **altitudes** meet at the **orthocentre** $H$. In coordinates, find two altitudes (each perpendicular to a side through the opposite vertex) and intersect them. In a right triangle, $H$ is the right-angle vertex.',
          'The centroid, circumcentre and orthocentre lie on one line, the **Euler line**, with $G$ between $O$ and $H$ and $HG = 2\\,GO$. In vectors from any origin, $H = A + B + C - 2O$, so $G = \\frac{2O + H}{3}$.',
          'In an equilateral triangle all four centres coincide; there, $r = \\frac{s\\sqrt{3}}{6}$ and $R = 2r$ for side $s$.'
        ],
        formula: 'O,\\; G,\\; H \\text{ collinear}, \\quad HG = 2\\,GO'
      },
      {
        title: 'Ceva, Menelaus and mass points',
        body: [
          '**Ceva\'s theorem.** Cevians $AD$, $BE$, $CF$ (with $D$, $E$, $F$ on $BC$, $CA$, $AB$) all pass through one point exactly when $\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1$. Go round the triangle, vertex to point to vertex.',
          '**Menelaus\' theorem.** A straight line crossing the lines $AB$, $BC$, $CA$ at $F$, $D$, $E$ (one or three of them on extensions) satisfies the same product: $\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1$, using lengths.',
          '**Mass points.** Put weights on the vertices so that each cevian foot is a balance point: if $BD : DC = m : n$, give $B$ mass $n$ and $C$ mass $m$, and $D$ gets mass $m + n$. When two cevians are balanced with consistent masses, they cross at $P$ with $AP : PD = \\text{mass}(D) : \\text{mass}(A)$. Then areas follow from shared heights.'
        ],
        formula: '\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1',
        tip: 'A famous result to check mass points against: if each side is cut at its trisection point and joined to the opposite vertex, the three cevians enclose a triangle with exactly $\\frac{1}{7}$ of the area.'
      }
    ],
    keyFacts: [
      {label: 'Centroid', tex: 'G = \\tfrac{1}{3}(A + B + C), \\quad AG : GM = 2 : 1'},
      {label: 'Inradius', tex: 'K = rs, \\quad \\text{right triangle: } r = \\tfrac{a + b - c}{2}'},
      {label: 'Tangent lengths', tex: 'BD = s - b, \\quad CD = s - c'},
      {label: 'Circumradius', tex: 'R = \\frac{abc}{4K}, \\quad \\text{right triangle: } R = \\tfrac{c}{2}'},
      {label: 'Euler line', tex: 'H = A + B + C - 2O, \\quad HG = 2\\,GO'},
      {label: 'Ceva and Menelaus', tex: '\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1'},
      {label: 'Mass points', tex: 'BD : DC = m : n \\;\\Rightarrow\\; m_B : m_C = n : m'}
    ]
  },

  examples: [
    {
      title: 'Both radii of the 13, 14, 15 triangle',
      level: 2,
      question: 'A triangle has sides $13$, $14$, $15$. Find its inradius $r$ and its circumradius $R$.',
      steps: [
        {text: 'Both radii come from the area, so find it first. Heron\'s formula with semi-perimeter $s = 21$:', tex: 'K = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84'},
        {text: 'The incentre splits the triangle into three triangles of height $r$ on the three sides, so $K = rs$.', tex: 'r = \\frac{84}{21} = 4'},
        {text: 'Combining $a = 2R\\sin A$ with $K = \\frac{1}{2}bc\\sin A$ gives $R = \\frac{abc}{4K}$.', tex: 'R = \\frac{13 \\cdot 14 \\cdot 15}{4 \\cdot 84} = \\frac{2730}{336} = \\frac{65}{8}'}
      ],
      answer: '$r = 4$, $R = \\frac{65}{8}$'
    },
    {
      title: 'The centroid in a right triangle',
      level: 1,
      question: 'A right triangle has legs $6$ and $8$. How far is its centroid from the right-angle vertex?',
      steps: [
        {text: 'The hypotenuse is $10$. The median from the right angle goes to the midpoint of the hypotenuse, which is the circumcentre, so this median is a radius of the circumcircle.', tex: 'm = \\tfrac{10}{2} = 5'},
        {text: 'The centroid lies on this median, two thirds of the way from the vertex, because it divides every median $2 : 1$.', tex: '\\tfrac{2}{3} \\times 5 = \\tfrac{10}{3}'},
        {text: 'Check with coordinates: the vertices $(0, 0)$, $(6, 0)$, $(0, 8)$ average to $\\left(2, \\frac{8}{3}\\right)$, at distance $\\sqrt{4 + \\frac{64}{9}} = \\frac{10}{3}$.'}
      ],
      answer: '$\\frac{10}{3}$'
    },
    {
      title: 'Ceva\'s theorem',
      level: 2,
      question: 'Cevians $AD$, $BE$, $CF$ of triangle $ABC$ meet at a point. $BD : DC = 2 : 3$ and $CE : EA = 4 : 5$. Find $AF : FB$.',
      steps: [
        {text: 'Because the cevians are concurrent, Ceva\'s theorem applies. Go round the triangle $A \\to F \\to B \\to D \\to C \\to E \\to A$.', tex: '\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1'},
        {text: 'Substitute the two known ratios.', tex: '\\frac{AF}{FB} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 1'},
        {text: 'Solve for the unknown ratio.', tex: '\\frac{AF}{FB} = \\frac{15}{8}'}
      ],
      answer: '$AF : FB = 15 : 8$'
    },
    {
      title: 'Mass points',
      level: 2,
      question: 'In triangle $ABC$, $D$ is on $BC$ with $BD : DC = 1 : 2$ and $E$ is the midpoint of $AC$. The segments $AD$ and $BE$ meet at $P$. Find $AP : PD$ and $BP : PE$.',
      steps: [
        {text: 'Make $D$ the balance point of $BC$: the heavier mass sits nearer, so with $BD : DC = 1 : 2$ put mass $2$ at $B$ and $1$ at $C$.', tex: 'm_B = 2, \\; m_C = 1, \\; m_D = 3'},
        {text: '$E$ is the midpoint of $AC$, so $A$ needs the same mass as $C$. This is consistent with the masses already chosen.', tex: 'm_A = 1, \\; m_E = 2'},
        {text: '$P$ is the balance point of $AD$ and of $BE$, and on each segment the distances are in the inverse ratio of the end masses.', tex: 'AP : PD = m_D : m_A = 3 : 1, \\quad BP : PE = m_E : m_B = 1 : 1'}
      ],
      answer: '$AP : PD = 3 : 1$, $BP : PE = 1 : 1$'
    },
    {
      title: 'Orthocentre and the Euler line',
      level: 3,
      question: 'A triangle has vertices $(0, 0)$, $(6, 0)$ and $(2, 4)$. Find its orthocentre $H$ and its circumcentre $O$, and check that the centroid divides $HO$ in the ratio $2 : 1$.',
      steps: [
        {text: 'The altitude from $(2, 4)$ to the horizontal side is the vertical line $x = 2$. The side from $(6, 0)$ to $(2, 4)$ has gradient $-1$, so the altitude from $(0, 0)$ has gradient $1$: $y = x$.', tex: 'H = (2, 2)'},
        {text: 'The circumcentre is on the perpendicular bisector $x = 3$ of the bottom side, and equidistant from $(0, 0)$ and $(2, 4)$: $9 + y^2 = 1 + (y - 4)^2$.', tex: 'y = 1, \\quad O = (3, 1)'},
        {text: 'The centroid is the average of the vertices. It should be $\\frac{2O + H}{3}$, one third of the way from $O$ to $H$.', tex: 'G = \\left(\\tfrac{8}{3}, \\tfrac{4}{3}\\right) = \\tfrac{1}{3}\\left(2(3, 1) + (2, 2)\\right) \\;\\checkmark'}
      ],
      answer: '$H = (2, 2)$, $O = (3, 1)$'
    }
  ],

  mistakes: [
    {
      wrong: 'The centroid divides each median in half.',
      right: 'It divides each median in the ratio $2 : 1$, with the longer part from the vertex: $AG = \\frac{2}{3}$ of the median.',
      why: 'The midpoint of a median is not special. The $2 : 1$ ratio comes from the similar triangles formed by the midpoint segment, which is half the base.'
    },
    {
      wrong: 'With masses $m_B$ at $B$ and $m_C$ at $C$, the balance point $D$ has $BD : DC = m_B : m_C$.',
      right: 'It is the other way round: $BD : DC = m_C : m_B$. The heavier mass sits nearer the balance point.',
      why: 'Think of a see-saw: a heavy child must sit closer to the pivot. Getting this backwards inverts every ratio.'
    },
    {
      wrong: 'In Ceva\'s theorem, $\\frac{AF}{FB} \\cdot \\frac{DC}{BD} \\cdot \\frac{CE}{EA} = 1$.',
      right: 'Go consistently round the triangle: $\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1$, vertex to point to vertex each time.',
      why: 'Mixing directions turns one ratio upside down, and the product is no longer $1$ for concurrent cevians.'
    },
    {
      wrong: 'The inradius of a right triangle with legs $5$ and $12$ is half the hypotenuse, $6.5$.',
      right: 'That is the circumradius. The inradius is $\\frac{5 + 12 - 13}{2} = 2$ (or $\\frac{K}{s} = \\frac{30}{15} = 2$).',
      why: 'The incircle touches the sides (radius $r = \\frac{K}{s}$); the circumcircle passes through the vertices (radius $R = \\frac{abc}{4K}$). Keep the two circles apart.'
    },
    {
      wrong: 'The orthocentre of a triangle is always inside it.',
      right: 'It is inside for an acute triangle, at the right-angle vertex for a right triangle, and outside for an obtuse triangle.',
      why: 'For an obtuse triangle, two altitudes fall outside the triangle and meet beyond the obtuse vertex. Do not assume a position: compute it.'
    }
  ],

  questions: [
    {
      id: 'q-centroid', level: 1, calc: false,
      prompt: 'Find the centroid of the triangle with vertices $(1, 2)$, $(7, 4)$ and $(4, 9)$.',
      answer: {type: 'point', value: [4, 5]},
      hint: 'The centroid is the average of the three vertices.',
      solution: ['$x = \\frac{1 + 7 + 4}{3} = 4$ and $y = \\frac{2 + 4 + 9}{3} = 5$.', 'The centroid is $(4, 5)$.']
    },
    {
      id: 'q-six', level: 1, calc: false,
      prompt: 'Triangle $ABC$ has area $72$. $M$ is the midpoint of $BC$ and $G$ is the centroid. Find the area of triangle $GBM$.',
      figure: {view: [-0.6, 6.2, -0.7, 5.4], equal: true, items: [...triItems(T1), {seg: [T1.A, T1M.a], color: 'muted'}, {seg: [T1.B, T1M.b], color: 'muted'}, {seg: [T1.C, T1M.c], color: 'muted'},
        {poly: [C1.G, T1.B, T1M.a], color: 'blue', fill: true}, pt('G', C1.G, 'e', 'yellow'), pt('M', T1M.a, 's')]},
      answer: {type: 'number', value: 12},
      hint: 'The three medians cut the triangle into six pieces of equal area.',
      solution: ['$[ABM] = \\frac{1}{2} \\times 72 = 36$, since $BM = MC$.', '$G$ is two thirds of the way from $A$ to $M$, so $GM = \\frac{1}{3}AM$ and $[GBM] = \\frac{1}{3}[ABM] = 12$.', 'This is one of the six equal pieces: $\\frac{72}{6} = 12$.']
    },
    {
      id: 'q-inr-right', level: 1, calc: false,
      prompt: 'A right triangle has legs $8$ and $15$. Find the radius of its inscribed circle.',
      answer: {type: 'number', value: 3},
      hint: 'Find the hypotenuse, then use $r = \\frac{K}{s}$ or $r = \\frac{a + b - c}{2}$.',
      solution: ['The hypotenuse is $\\sqrt{64 + 225} = 17$.', 'Area $K = 60$ and $s = 20$, so $r = \\frac{60}{20} = 3$. (Or $\\frac{8 + 15 - 17}{2} = 3$.)']
    },
    {
      id: 'q-r-plus-R', level: 1, calc: false,
      prompt: 'A right triangle has sides $7$, $24$, $25$. Find $r + R$, the sum of its inradius and circumradius.',
      answer: {type: 'number', value: 15.5, exact: '31/2'},
      hint: 'In a right triangle the hypotenuse is a diameter of the circumcircle.',
      solution: ['$R = \\frac{25}{2}$, because the hypotenuse is a diameter.', '$r = \\frac{7 + 24 - 25}{2} = 3$.', '$r + R = 3 + \\frac{25}{2} = \\frac{31}{2}$, which is also the mean of the two legs.']
    },
    {
      id: 'q-equi-r', level: 1, calc: false,
      prompt: 'Find the inradius of an equilateral triangle with side $12$.',
      answer: {type: 'expr', value: '2sqrt(3)', vars: []},
      hint: 'In an equilateral triangle the incentre is the centroid, a third of the way up each median.',
      solution: ['Each median is also an altitude, of length $\\frac{\\sqrt{3}}{2} \\times 12 = 6\\sqrt{3}$.', 'The incentre is the centroid, so $r = \\frac{1}{3} \\times 6\\sqrt{3} = 2\\sqrt{3}$.']
    },
    {
      id: 'q-tangent', level: 2, calc: false,
      prompt: 'In triangle $ABC$, $AB = 13$, $BC = 14$ and $CA = 15$. The incircle touches $BC$ at $D$. Find $BD$.',
      figure: {view: [-0.6, 6.2, -0.8, 5.4], equal: true, items: [...triItems(T1), {circle: [C1.I, C1.r], color: 'green'}, pt('D', T1F.a, 's', 'yellow')]},
      answer: {type: 'number', value: 6},
      hint: 'The two tangents from each vertex are equal. Call them $x$, $y$, $z$.',
      solution: ['Let the tangent lengths from $A$, $B$, $C$ be $x$, $y$, $z$. Then $x + y = 13$, $y + z = 14$, $z + x = 15$.', 'Adding: $x + y + z = 21 = s$.', '$BD = y = 21 - 15 = 6$, that is $s - CA$.']
    },
    {
      id: 'q-R', level: 2, calc: false,
      prompt: 'Find the circumradius of the triangle with sides $13$, $14$ and $15$.',
      answer: {type: 'number', value: 8.125, exact: '65/8'},
      hint: 'Find the area with Heron\'s formula, then use $R = \\frac{abc}{4K}$.',
      solution: ['$s = 21$ and $K = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84$.', '$R = \\frac{13 \\cdot 14 \\cdot 15}{4 \\cdot 84} = \\frac{2730}{336} = \\frac{65}{8}$.']
    },
    {
      id: 'q-ceva', level: 2, calc: false,
      prompt: 'Cevians $AD$, $BE$ and $CF$ of triangle $ABC$ meet at a point $P$. $BD : DC = 2 : 3$ and $CE : EA = 4 : 5$. Find $\\frac{AF}{FB}$.',
      figure: {view: [-0.6, 6.6, -0.8, 5.3], equal: true, items: [...triItems(T3), {seg: [T3.A, CEVA.D], color: 'blue'}, {seg: [T3.B, CEVA.E], color: 'blue'}, {seg: [T3.C, CEVA.F], color: 'blue'},
        pt('D', CEVA.D, 's'), pt('E', CEVA.E, 'ne'), pt('F', CEVA.F, 'w'), pt('P', CEVA.P, 'se', 'yellow')]},
      answer: {type: 'number', value: 1.875, exact: '15/8'},
      hint: 'Ceva: $\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1$.',
      solution: ['By Ceva\'s theorem, $\\frac{AF}{FB} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 1$.', 'So $\\frac{AF}{FB} = \\frac{15}{8}$.']
    },
    {
      id: 'q-mass', level: 2, calc: false,
      prompt: 'In triangle $ABC$, $D$ lies on $BC$ with $BD : DC = 1 : 2$, and $E$ is the midpoint of $AC$. $AD$ and $BE$ meet at $P$. Find $\\frac{AP}{PD}$.',
      figure: {view: [-0.6, 6.6, -0.8, 5.3], equal: true, items: [...triItems(T3), {seg: [T3.A, MASS.D], color: 'blue'}, {seg: [T3.B, MASS.E], color: 'blue'},
        pt('D', MASS.D, 's'), pt('E', MASS.E, 'ne'), pt('P', MASS.P, 'e', 'yellow')]},
      answer: {type: 'number', value: 3},
      hint: 'Mass points: put masses on $B$ and $C$ so that $D$ balances, then make $E$ balance too.',
      solution: ['$BD : DC = 1 : 2$, so put mass $2$ at $B$ and $1$ at $C$; $D$ has mass $3$.', '$E$ is the midpoint of $AC$, so $A$ has the same mass as $C$, namely $1$.', '$P$ balances $A$ (mass $1$) and $D$ (mass $3$), so $AP : PD = 3 : 1$.']
    },
    {
      id: 'q-menelaus', level: 2, calc: false,
      prompt: 'A straight line meets side $AB$ of triangle $ABC$ at $F$, side $CA$ at $E$, and the line $BC$ extended at $D$. If $AF : FB = 2 : 1$ and $CE : EA = 3 : 1$, find $\\frac{BD}{DC}$.',
      figure: {view: [-1.2, 6.8, -0.8, 5], equal: true, items: [{poly: [MEN.A, MEN.B, MEN.C], color: 'white'}, {seg: [MEN.D, MEN.C], color: 'muted', dashed: true},
        {seg: [MEN.D, MEN.E], color: 'pink'}, pt('A', MEN.A, 'n'), pt('B', MEN.B, 's'), pt('C', MEN.C, 'se'), pt('D', MEN.D, 's', 'yellow'), pt('E', MEN.E, 'ne'), pt('F', MEN.F, 'nw')]},
      answer: {type: 'number', value: 1 / 6, exact: '1/6'},
      hint: 'Menelaus: $\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1$ for a straight line crossing the three side lines.',
      solution: ['By Menelaus\' theorem, $\\frac{2}{1} \\cdot \\frac{BD}{DC} \\cdot \\frac{3}{1} = 1$.', 'So $\\frac{BD}{DC} = \\frac{1}{6}$: $D$ lies beyond $B$, with $DC = 6\\,DB$.']
    },
    {
      id: 'q-ortho', level: 2, calc: false,
      prompt: 'Find the orthocentre of the triangle with vertices $(0, 0)$, $(6, 0)$ and $(2, 4)$.',
      answer: {type: 'point', value: [2, 2]},
      hint: 'Intersect two altitudes. The one from $(2, 4)$ is easy.',
      solution: ['The altitude from $(2, 4)$ to the bottom side is $x = 2$.', 'The side from $(6, 0)$ to $(2, 4)$ has gradient $-1$, so the altitude from $(0, 0)$ is $y = x$.', 'They meet at $(2, 2)$.']
    },
    {
      id: 'q-euler', level: 2, calc: false,
      prompt: 'A triangle has circumcentre $O(1, 2)$ and orthocentre $H(7, 8)$. Find its centroid.',
      answer: {type: 'point', value: [3, 4]},
      hint: 'On the Euler line, $G$ lies between $O$ and $H$ with $HG = 2\\,GO$.',
      solution: ['$G$ is one third of the way from $O$ to $H$: $G = \\frac{2O + H}{3}$.', '$G = \\left(\\frac{2 + 7}{3}, \\frac{4 + 8}{3}\\right) = (3, 4)$.']
    },
    {
      id: 'q-ai-id', level: 2, calc: false,
      prompt: 'In triangle $ABC$, $AB = 13$, $BC = 14$ and $CA = 15$. The bisector of angle $A$ meets $BC$ at $D$, and $I$ is the incentre. Find $\\frac{AI}{ID}$.',
      answer: {type: 'number', value: 2},
      hint: 'Find $BD$ with the angle bisector theorem, then use the bisector of angle $B$ in triangle $ABD$.',
      solution: ['By the angle bisector theorem, $BD : DC = 13 : 15$, so $BD = \\frac{13}{28} \\times 14 = \\frac{13}{2}$.', '$BI$ bisects angle $B$ of triangle $ABD$, so $AI : ID = AB : BD = 13 : \\frac{13}{2} = 2$.', 'In general $AI : ID = (b + c) : a = 28 : 14$.']
    },
    {
      id: 'q-cg', level: 2, calc: false,
      prompt: 'A right triangle has legs $6$ and $8$. How far is its centroid from the vertex at the right angle?',
      answer: {type: 'number', value: 10 / 3, exact: '10/3'},
      hint: 'The median from the right angle is half the hypotenuse.',
      solution: ['The hypotenuse is $10$ and the median to it is $5$ (its midpoint is the circumcentre).', 'The centroid is $\\frac{2}{3}$ of the way along: $\\frac{2}{3} \\times 5 = \\frac{10}{3}$.']
    },
    {
      id: 'q-seventh', level: 3, calc: false,
      prompt: 'Points $D$, $E$, $F$ lie on sides $BC$, $CA$, $AB$ of triangle $ABC$ with $BD = \\frac{1}{3}BC$, $CE = \\frac{1}{3}CA$ and $AF = \\frac{1}{3}AB$. The segments $AD$, $BE$, $CF$ enclose a small triangle. If $ABC$ has area $49$, find the area of the small triangle.',
      figure: {view: [-0.6, 6.6, -0.8, 5.3], equal: true, items: [...triItems(T3), {seg: [T3.A, SEVENTH.D], color: 'muted'}, {seg: [T3.B, SEVENTH.E], color: 'muted'}, {seg: [T3.C, SEVENTH.F], color: 'muted'},
        {poly: [SEVENTH.P, SEVENTH.Q, SEVENTH.R], color: 'pink', fill: true}, pt('D', SEVENTH.D, 's'), pt('E', SEVENTH.E, 'ne'), pt('F', SEVENTH.F, 'w')]},
      answer: {type: 'number', value: 7},
      hint: 'Use mass points to find how $AD$ is cut by $BE$ and by $CF$, then subtract three equal corner pieces from the triangle.',
      solution: ['Let $P = AD \\cap BE$. Masses: $BD : DC = 1 : 2$ gives $m_B = 2$, $m_C = 1$; $CE : EA = 1 : 2$ gives $m_A = \\frac{1}{2}$. Scaling by $2$: $m_A = 1$, $m_B = 4$, $m_C = 2$, so $AP : PD = 6 : 1$ and $BP : PE = 3 : 4$.',
        '$[ABE] = \\frac{2}{3}[ABC]$ and $[ABP] = \\frac{3}{7}[ABE] = \\frac{2}{7}[ABC]$. By symmetry $[BCQ] = [CAR] = \\frac{2}{7}[ABC]$ for the other two crossing points.',
        'The small triangle has area $49\\left(1 - 3 \\times \\frac{2}{7}\\right) = 7$, one seventh of the whole.']
    },
    {
      id: 'q-oi', level: 3, calc: false,
      prompt: 'Find the distance between the incentre and the circumcentre of the triangle with sides $13$, $14$ and $15$.',
      answer: {type: 'expr', value: 'sqrt(65)/8', vars: []},
      hint: 'Use $r = 4$, $R = \\frac{65}{8}$ and Euler\'s formula $OI^2 = R(R - 2r)$. Or use coordinates.',
      solution: ['$K = 84$ and $s = 21$, so $r = 4$ and $R = \\frac{65}{8}$.', '$OI^2 = R(R - 2r) = \\frac{65}{8}\\left(\\frac{65}{8} - 8\\right) = \\frac{65}{8} \\cdot \\frac{1}{8} = \\frac{65}{64}$.',
        '$OI = \\frac{\\sqrt{65}}{8}$. (Check with $B(0, 0)$, $C(14, 0)$, $A(5, 12)$: $I = (6, 4)$ and $O = \\left(7, \\frac{33}{8}\\right)$.)']
    },
    {
      id: 'q-mass-area', level: 3, calc: false,
      prompt: 'Triangle $ABC$ has area $60$. $D$ is on $BC$ with $BD : DC = 2 : 1$ and $E$ is on $CA$ with $CE : EA = 1 : 2$. $AD$ and $BE$ meet at $P$. Find the area of triangle $ABP$.',
      answer: {type: 'number', value: 30},
      hint: 'Mass points give $AP : PD$. Then use shared heights: first $[ABD]$, then $[ABP]$.',
      solution: ['Masses: $BD : DC = 2 : 1$ gives $m_B = 1$, $m_C = 2$; $CE : EA = 1 : 2$ gives $m_A = 1$ (since $m_C \\cdot CE = m_A \\cdot EA$). So $m_D = 3$ and $AP : PD = 3 : 1$.',
        '$[ABD] = \\frac{2}{3} \\times 60 = 40$, because the triangles $ABD$ and $ADC$ share the height from $A$.', '$[ABP] = \\frac{3}{4}[ABD] = 30$.']
    }
  ],

  generators: [
    {
      // Centroid from vertices, or a missing vertex from the centroid
      id: 'g-centroid', level: 1,
      make(r) {
        const G = [r.int(-5, 6), r.int(-5, 6)], A = [r.int(-8, 9), r.int(-8, 9)], B = [r.int(-8, 9), r.int(-8, 9)];
        const C = [3 * G[0] - A[0] - B[0], 3 * G[1] - A[1] - B[1]];
        if (r.chance(0.5)) return {calc: false,
          prompt: `Find the centroid of the triangle with vertices $${P2(A)}$, $${P2(B)}$ and $${P2(C)}$.`,
          answer: {type: 'point', value: G},
          hint: 'Average the three vertices.',
          solution: [`$x = \\frac{${A[0]} + ${B[0]} + ${C[0]}}{3} = ${G[0]}$ and $y = \\frac{${A[1]} + ${B[1]} + ${C[1]}}{3} = ${G[1]}$.`.replace(/\+ -/g, '- '), `The centroid is $${P2(G)}$.`]};
        return {calc: false,
          prompt: `A triangle has vertices $${P2(A)}$, $${P2(B)}$ and $C$, and its centroid is $${P2(G)}$. Find $C$.`,
          answer: {type: 'point', value: C},
          hint: 'The three vertices add up to three times the centroid.',
          solution: [`$A + B + C = 3G = ${P2([3 * G[0], 3 * G[1]])}$.`, `$C = ${P2([3 * G[0], 3 * G[1]])} - ${P2(A)} - ${P2(B)} = ${P2(C)}$.`]};
      }
    },
    {
      // Areas cut off by the medians
      id: 'g-medians', level: 1,
      make(r) {
        const K = 6 * r.int(2, 30);
        const kind = r.pick(['GBC', 'GBM', 'quad', 'AGM']);
        const ask = {GBC: ['triangle $GBC$', K / 3, 'Triangle $GBC$ is two of the six equal pieces.'],
          GBM: ['triangle $GBM$', K / 6, 'Triangle $GBM$ is one of the six equal pieces.'],
          quad: ['quadrilateral $BMGN$', K / 3, 'The quadrilateral is made of two of the six equal pieces, $GBM$ and $GBN$.'],
          AGM: ['triangle $AGC$', K / 3, 'Triangle $AGC$ is two of the six equal pieces.']}[kind];
        return {calc: false,
          prompt: `Triangle $ABC$ has area $${K}$ and centroid $G$. $M$ is the midpoint of $BC$ and $N$ is the midpoint of $AB$. Find the area of ${ask[0]}.`,
          answer: {type: 'number', value: ask[1]},
          hint: 'The three medians cut the triangle into six small triangles of equal area.',
          solution: [`The medians cut the triangle into six pieces of area $\\frac{${K}}{6} = ${K / 6}$ each.`, `${ask[2]} So the area is $${ask[1]}$.`]};
      }
    },
    {
      // Right triangles: r, R, centroid distance, OI
      id: 'g-right', level: 1,
      make(r) {
        const [p, q, h] = r.pick(RIGHT), k = r.pick([1, 1, 2, 3]);
        const a = p * k, b = q * k, c = h * k, rr = (a + b - c) / 2, R = fr(c, 2);
        const kind = r.pick(['r', 'R', 'sum', 'cg', 'oi']);
        const sides = `$${a}$, $${b}$ and $${c}$`;
        if (kind === 'r') return {calc: false, prompt: `Find the inradius of the right triangle with sides ${sides}.`, answer: {type: 'number', value: rr},
          hint: 'Use $r = \\frac{K}{s}$, or the right-triangle shortcut $\\frac{a + b - c}{2}$.',
          solution: [`$K = \\frac{1}{2} \\times ${a} \\times ${b} = ${a * b / 2}$ and $s = ${(a + b + c) / 2}$.`, `$r = \\frac{${a * b / 2}}{${(a + b + c) / 2}} = ${rr}$.`]};
        if (kind === 'R') return {calc: false, prompt: `Find the circumradius of the right triangle with sides ${sides}.`, answer: numAns(R),
          hint: 'In a right triangle, the hypotenuse is a diameter of the circumcircle.', solution: [`$R = \\frac{${c}}{2}${R.b === 1 ? ` = ${R.tex}` : ''}$, because the hypotenuse is a diameter.`]};
        if (kind === 'sum') { const S = fr(2 * rr + c, 2);
          return {calc: false, prompt: `A right triangle has sides ${sides}. Find $r + R$, the sum of its inradius and circumradius.`, answer: numAns(S),
            hint: 'Find each radius separately.', solution: [`$R = \\frac{${c}}{2}$ and $r = \\frac{${a} + ${b} - ${c}}{2} = ${rr}$.`, `$r + R = ${S.tex}$, which equals $\\frac{a + b}{2}$.`]}; }
        if (kind === 'cg') { const D = fr(c, 3);
          return {calc: false, prompt: `A right triangle has legs $${a}$ and $${b}$. How far is its centroid from the right-angle vertex?`, answer: numAns(D),
            hint: 'The median from the right angle is half the hypotenuse.',
            solution: [`The hypotenuse is $${c}$, so the median from the right angle is $\\frac{${c}}{2}$.`, `The centroid is $\\frac{2}{3}$ of the way along it: $\\frac{${c}}{3}${D.b === 1 ? ` = ${D.tex}` : ''}$.`]}; }
        const n = c * (c - 4 * rr), rt = root(n);
        return {calc: false, prompt: `A right triangle has sides ${sides}. Find the distance between its incentre and its circumcentre.`,
          answer: {type: 'expr', value: `${rt.plain}/2`, vars: []},
          hint: 'Use Euler\'s formula $OI^2 = R(R - 2r)$.',
          solution: [`$R = \\frac{${c}}{2}$ and $r = ${rr}$.`, `$OI^2 = \\frac{${c}}{2}\\left(\\frac{${c}}{2} - ${2 * rr}\\right) = \\frac{${n}}{4}$, so $OI = \\frac{${rt.tex}}{2}$.`]};
      }
    },
    {
      // Inradius and circumradius of Heronian triangles
      id: 'g-heron', level: 2,
      make(r) {
        const [a, b, c, K] = r.pick(HERON);
        const s = (a + b + c) / 2;
        const kind = r.pick(['r', 'R', 'tan']);
        const sides = `$${a}$, $${b}$ and $${c}$`;
        const heron = `$s = ${s}$ and Heron\'s formula gives $K = \\sqrt{${s} \\cdot ${s - a} \\cdot ${s - b} \\cdot ${s - c}} = ${K}$.`;
        if (kind === 'r') { const v = fr(K, s);
          return {calc: false, prompt: `Find the inradius of the triangle with sides ${sides}.`, answer: numAns(v),
            hint: 'Find the area, then use $K = rs$.', solution: [heron, `$r = \\frac{K}{s} = \\frac{${K}}{${s}} = ${v.tex}$.`]}; }
        if (kind === 'R') { const v = fr(a * b * c, 4 * K);
          return {calc: false, prompt: `Find the circumradius of the triangle with sides ${sides}.`, answer: numAns(v),
            hint: 'Find the area, then use $R = \\frac{abc}{4K}$.', solution: [heron, `$R = \\frac{${a} \\cdot ${b} \\cdot ${c}}{4 \\cdot ${K}} = ${v.tex}$.`]}; }
        const [X, Y, Z] = r.pick([['A', 'B', 'C'], ['P', 'Q', 'R']]);
        return {calc: false,
          prompt: `In triangle $${X}${Y}${Z}$, $${X}${Y} = ${c}$, $${Y}${Z} = ${a}$ and $${Z}${X} = ${b}$. The incircle touches $${Y}${Z}$ at $T$. Find $${Y}T$.`,
          answer: {type: 'number', value: s - b},
          hint: 'Tangents from a point to a circle are equal. Name the three tangent lengths and add the equations.',
          solution: [`The tangent lengths $x, y, z$ from $${X}$, $${Y}$, $${Z}$ satisfy $x + y = ${c}$, $y + z = ${a}$, $z + x = ${b}$, so $x + y + z = ${s}$.`, `$${Y}T = y = ${s} - ${b} = ${s - b}$.`]};
      }
    },
    {
      // Ceva's theorem
      id: 'g-ceva', level: 2,
      make(r) {
        let p, q, m, n;
        for (let i = 0; i < 40; i++) {
          [p, q, m, n] = [r.int(1, 7), r.int(1, 7), r.int(1, 7), r.int(1, 7)];
          if (gcd(p, q) === 1 && gcd(m, n) === 1 && p * m !== q * n) break;
        }
        const ans = fr(q * n, p * m);
        const order = r.pick(['F', 'D', 'E']);
        const given = {
          F: [`$BD : DC = ${p} : ${q}$ and $CE : EA = ${m} : ${n}$`, '\\frac{AF}{FB}', `\\frac{AF}{FB} \\cdot \\frac{${p}}{${q}} \\cdot \\frac{${m}}{${n}} = 1`],
          D: [`$CE : EA = ${p} : ${q}$ and $AF : FB = ${m} : ${n}$`, '\\frac{BD}{DC}', `\\frac{${m}}{${n}} \\cdot \\frac{BD}{DC} \\cdot \\frac{${p}}{${q}} = 1`],
          E: [`$AF : FB = ${p} : ${q}$ and $BD : DC = ${m} : ${n}$`, '\\frac{CE}{EA}', `\\frac{${p}}{${q}} \\cdot \\frac{${m}}{${n}} \\cdot \\frac{CE}{EA} = 1`]
        }[order];
        return {calc: false,
          prompt: `Cevians $AD$, $BE$ and $CF$ of triangle $ABC$ pass through a common point, with $D$, $E$, $F$ on $BC$, $CA$, $AB$. Given ${given[0]}, find $${given[1]}$.`,
          answer: numAns(ans),
          hint: 'Ceva: $\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1$.',
          solution: [`By Ceva's theorem, $${given[2]}$.`, `So $${given[1]} = ${ans.tex}$.`]};
      }
    },
    {
      // Mass points: two cevians
      id: 'g-mass', level: 2,
      make(r) {
        let m, n, p, q;
        for (let i = 0; i < 40; i++) {
          [m, n, p, q] = [r.int(1, 5), r.int(1, 5), r.int(1, 5), r.int(1, 5)];
          if (gcd(m, n) === 1 && gcd(p, q) === 1) break;
        }
        // BD : DC = m : n, CE : EA = p : q  →  masses B = nq, C = mq, A = mp
        const mB = n * q, mC = m * q, mA = m * p;
        const g = gcd(gcd(mA, mB), mC);
        const [a1, b1, c1] = [mA / g, mB / g, mC / g];
        const askAD = r.chance(0.5);
        const ans = askAD ? fr(b1 + c1, a1) : fr(c1 + a1, b1);
        return {calc: false,
          prompt: `In triangle $ABC$, $D$ is on $BC$ with $BD : DC = ${m} : ${n}$, and $E$ is on $CA$ with $CE : EA = ${p} : ${q}$. The segments $AD$ and $BE$ meet at $P$. Find $${askAD ? '\\frac{AP}{PD}' : '\\frac{BP}{PE}'}$.`,
          answer: numAns(ans),
          hint: 'Mass points: choose masses at $B$ and $C$ so that $D$ balances, then a mass at $A$ so that $E$ balances.',
          solution: [`For $D$ to balance $BC$ with $BD : DC = ${m} : ${n}$, and $E$ to balance $CA$ with $CE : EA = ${p} : ${q}$, take $m_A = ${a1}$, $m_B = ${b1}$, $m_C = ${c1}$ (the heavier mass sits nearer).`,
            askAD ? `$m_D = m_B + m_C = ${b1 + c1}$, and $AP : PD = m_D : m_A = ${b1 + c1} : ${a1}$.` : `$m_E = m_C + m_A = ${c1 + a1}$, and $BP : PE = m_E : m_B = ${c1 + a1} : ${b1}$.`,
            `So the ratio is $${ans.tex}$.`]};
      }
    },
    {
      // Orthocentre from coordinates
      id: 'g-ortho', level: 2,
      make(r) {
        let b, c, h;
        for (let i = 0; i < 80; i++) {
          b = r.int(4, 10); c = r.int(1, b - 1); h = r.int(2, 8);
          if ((c * (b - c)) % h === 0) break;
        }
        if ((c * (b - c)) % h) { b = 6; c = 2; h = 4; }
        const u = r.int(-4, 4), v = r.int(-4, 4);
        const A = [u, v], B = [u + b, v], C = [u + c, v + h], Hy = (c * (b - c)) / h, H = [u + c, v + Hy];
        return {calc: false,
          prompt: `Find the orthocentre of the triangle with vertices $${P2(A)}$, $${P2(B)}$ and $${P2(C)}$.`,
          answer: {type: 'point', value: H},
          hint: 'Intersect two altitudes. The side from the first vertex to the second is horizontal.',
          solution: [`The altitude from $${P2(C)}$ to the horizontal side is the vertical line $x = ${u + c}$.`,
            `The side from $${P2(B)}$ to $${P2(C)}$ has gradient $${tex.frac(h, c - b)}$, so the altitude from $${P2(A)}$ has gradient $${tex.frac(b - c, h)}$.`,
            `At $x = ${u + c}$ that altitude has $y = ${v} + ${tex.frac(b - c, h)} \\times ${c} = ${v + Hy}$. So $H = ${P2(H)}$.`.replace('+ -', '- ')]};
      }
    },
    {
      // Euler line: O, G, H
      id: 'g-euler', level: 3,
      make(r) {
        const O = [r.int(-6, 6), r.int(-6, 6)], G = [O[0] + r.nonzero(-4, 4), O[1] + r.nonzero(-4, 4)];
        const H = [3 * G[0] - 2 * O[0], 3 * G[1] - 2 * O[1]];
        const kind = r.pick(['H', 'G', 'O']);
        const q = {H: [`circumcentre $O${P2(O)}$ and centroid $G${P2(G)}$`, 'orthocentre', H, `$H = 3G - 2O = ${P2(H)}$.`],
          G: [`circumcentre $O${P2(O)}$ and orthocentre $H${P2(H)}$`, 'centroid', G, `$G = \\frac{2O + H}{3} = ${P2(G)}$.`],
          O: [`centroid $G${P2(G)}$ and orthocentre $H${P2(H)}$`, 'circumcentre', O, `$O = \\frac{3G - H}{2} = ${P2(O)}$.`]}[kind];
        return {calc: false,
          prompt: `A triangle has ${q[0]}. Find its ${q[1]}.`,
          answer: {type: 'point', value: q[2]},
          hint: 'On the Euler line, $G$ lies between $O$ and $H$ with $HG = 2\\,GO$.',
          solution: ['$O$, $G$, $H$ are collinear with $G$ one third of the way from $O$ to $H$, so $G = \\frac{2O + H}{3}$.', q[3]]};
      }
    },
    {
      // Menelaus' theorem
      id: 'g-menelaus', level: 3,
      make(r) {
        let p, q, s, t;
        for (let i = 0; i < 40; i++) {
          [p, q, s, t] = [r.int(1, 6), r.int(1, 6), r.int(1, 6), r.int(1, 6)];
          if (gcd(p, q) === 1 && gcd(s, t) === 1 && q * t !== p * s) break;
        }
        if (q * t === p * s) { p = 2; q = 1; s = 3; t = 1; }
        const ans = fr(q * t, p * s);
        return {calc: false,
          prompt: `A straight line crosses side $AB$ of triangle $ABC$ at $F$ and side $CA$ at $E$, and meets the line $BC$ (extended) at $D$. Given $AF : FB = ${p} : ${q}$ and $CE : EA = ${s} : ${t}$, find $\\frac{BD}{DC}$.`,
          answer: numAns(ans),
          hint: 'Menelaus: $\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1$.',
          solution: [`By Menelaus' theorem, $\\frac{${p}}{${q}} \\cdot \\frac{BD}{DC} \\cdot \\frac{${s}}{${t}} = 1$.`,
            `So $\\frac{BD}{DC} = \\frac{${q} \\cdot ${t}}{${p} \\cdot ${s}} = ${ans.tex}$; $D$ lies beyond ${ans.value < 1 ? '$B$' : '$C$'}.`]};
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Four famous points',
        layout: 'split',
        figure: {view: [-0.6, 6.2, -0.8, 5.4], equal: true},
        beats: [
          {say: 'In every triangle, certain triples of lines always meet at a single point. These are the triangle centres.',
            do: [{title: 'Triangle centres, Ceva & mass points'}, {draw: triItems(T1)}]},
          {say: 'Medians meet at the centroid. Angle bisectors meet at the incentre. Perpendicular bisectors meet at the circumcentre. Altitudes meet at the orthocentre.',
            do: [{table: [['Lines', 'Centre'], ['medians', '$G$'], ['angle bisectors', '$I$'], ['perp. bisectors', '$O$'], ['altitudes', '$H$']], id: 'tb'}]}
        ]
      },
      {
        chapter: 'The centroid',
        layout: 'split',
        figure: {view: [-0.6, 6.2, -0.8, 5.4], equal: true},
        beats: [
          {say: 'A median joins a vertex to the midpoint of the opposite side. Draw all three, and they meet at the centroid, G.',
            do: [{title: 'The centroid'}, {draw: triItems(T1)}, {draw: [{seg: [T1.A, T1M.a], color: 'blue'}, {seg: [T1.B, T1M.b], color: 'blue'}, {seg: [T1.C, T1M.c], color: 'blue'}, pt('G', C1.G, 'e', 'yellow')]}]},
          {say: 'The centroid cuts each median in the ratio two to one, with the long part next to the vertex.',
            do: [{draw: [{seg: [T1.A, C1.G], color: 'orange'}, pt('M', T1M.a, 's')]}, {math: 'AG : GM = 2 : 1', id: 'g1'}, {box: 'g1'}]},
          {say: 'In coordinates it is simply the average of the three vertices.',
            do: [{math: 'G = \\left(\\tfrac{x_1 + x_2 + x_3}{3}, \\tfrac{y_1 + y_2 + y_3}{3}\\right)', id: 'g2'}]},
          {say: 'And the three medians cut the triangle into six small triangles, all with the same area.',
            do: [{draw: [{poly: [C1.G, T1.B, T1M.a], color: 'pink', fill: true}, {poly: [C1.G, T1.C, T1M.b], color: 'pink', fill: true}, {poly: [C1.G, T1.A, T1M.c], color: 'pink', fill: true}]},
              {math: '\\text{each piece} = \\tfrac{1}{6}[ABC]', id: 'g3'}]}
        ]
      },
      {
        chapter: 'The incircle: area equals r s',
        layout: 'split',
        figure: {view: [-0.6, 6.2, -0.8, 5.4], equal: true},
        beats: [
          {say: 'Here is the thirteen, fourteen, fifteen triangle. The angle bisectors meet at the incentre, the centre of the circle that touches all three sides.',
            do: [{title: 'The incircle'}, {draw: [...triItems(T1), {circle: [C1.I, C1.r], color: 'green'}, pt('I', C1.I, 'e', 'yellow')]}]},
          {say: 'Join the incentre to the corners. That makes three triangles, each with height r, on bases a, b and c.',
            do: [{draw: [{seg: [C1.I, T1.A], color: 'muted'}, {seg: [C1.I, T1.B], color: 'muted'}, {seg: [C1.I, T1.C], color: 'muted'},
              {seg: [C1.I, T1F.a], color: 'orange'}, {seg: [C1.I, T1F.b], color: 'orange'}, {seg: [C1.I, T1F.c], color: 'orange'}]},
              {math: 'K = \\tfrac{1}{2}r(a + b + c) = rs', id: 'i1'}, {box: 'i1'}]},
          {say: 'The semi perimeter is twenty one, and Heron gives area eighty four. So r is eighty four over twenty one, which is four.',
            do: [{math: 's = 21, \\quad K = 84', id: 'i2'}, {math: 'r = \\tfrac{84}{21} = 4', id: 'i3'}]},
          {say: 'The two tangents from each corner are equal. So the incircle touches B C at a distance s minus b from B: twenty one minus fifteen, which is six.',
            do: [{draw: pt('D', T1F.a, 's', 'yellow')}, {math: 'BD = s - b = 21 - 15 = 6', id: 'i4'}]},
          {say: 'For a right triangle there is a shortcut: r is half of the two legs minus the hypotenuse.',
            do: [{math: '\\text{right triangle: } r = \\tfrac{a + b - c}{2}', id: 'i5'}]}
        ]
      },
      {
        chapter: 'The circumcircle',
        layout: 'split',
        figure: {view: [-0.6, 6.2, -1.8, 5.3], equal: true},
        beats: [
          {say: 'The perpendicular bisectors of the sides meet at the circumcentre O, the centre of the circle through all three vertices.',
            do: [{title: 'The circumcircle'}, {draw: [...triItems(T1), {circle: [C1.O, C1.R], color: 'blue'}, pt('O', C1.O, 'e', 'yellow'), {seg: [C1.O, T1.B], color: 'orange'}]}]},
          {say: 'Its radius is a b c over four times the area. That comes from the sine rule and the formula one half b c sine A.',
            do: [{math: 'R = \\frac{abc}{4K}', id: 'o1'}, {box: 'o1'}]},
          {say: 'For our triangle, thirteen times fourteen times fifteen over three hundred and thirty six is sixty five eighths.',
            do: [{math: 'R = \\frac{13 \\cdot 14 \\cdot 15}{4 \\cdot 84} = \\frac{65}{8}', id: 'o2'}]},
          {say: 'In a right triangle the hypotenuse is a diameter, so R is half the hypotenuse.',
            do: [{math: '\\text{right triangle: } R = \\tfrac{c}{2}', id: 'o3'}]}
        ]
      },
      {
        chapter: 'Orthocentre and the Euler line',
        layout: 'split',
        figure: {view: [-0.8, 8.8, -1, 6.8], equal: true},
        beats: [
          {say: 'The three altitudes meet at the orthocentre, H.',
            do: [{title: 'The Euler line'}, {draw: [...triItems(T2), {seg: [T2.A, T2F.a], color: 'muted', dashed: true}, {seg: [T2.B, T2F.b], color: 'muted', dashed: true},
              {seg: [T2.C, T2F.c], color: 'muted', dashed: true}, pt('H', C2.H, 'se', 'pink')]}]},
          {say: 'Now add the centroid G and the circumcentre O. Remarkably, all three lie on one straight line, the Euler line.',
            do: [{draw: [pt('G', C2.G, 's', 'yellow'), pt('O', C2.O, 's', 'green'), {line: [C2.H, C2.O], color: 'orange'}]}]},
          {say: 'G sits between them, and H G is exactly twice G O. In vector form, H equals A plus B plus C minus two O.',
            do: [{math: 'HG = 2\\,GO', id: 'e1'}, {math: 'H = A + B + C - 2O', id: 'e2'}, {box: 'e1'}]},
          {say: 'Your turn. A triangle has circumcentre one, two and orthocentre seven, eight. Where is its centroid?',
            do: [{try: '$O(1, 2)$, $H(7, 8)$. Find the centroid $G$.', seconds: 8}]},
          {say: 'G is one third of the way from O to H. Add one third of six, six to one, two.',
            do: [{answer: '$G = (3, 4)$'}]}
        ]
      },
      {
        chapter: 'Ceva\'s theorem',
        layout: 'split',
        figure: {view: [-0.6, 6.6, -0.8, 5.3], equal: true},
        beats: [
          {say: 'A cevian joins a vertex to a point on the opposite side. When three cevians meet at one point, their ratios are linked.',
            do: [{title: 'Ceva\'s theorem'}, {draw: [...triItems(T3), {seg: [T3.A, CEVA.D], color: 'blue'}, {seg: [T3.B, CEVA.E], color: 'blue'}, {seg: [T3.C, CEVA.F], color: 'blue'},
              pt('D', CEVA.D, 's'), pt('E', CEVA.E, 'ne'), pt('F', CEVA.F, 'w'), pt('P', CEVA.P, 'se', 'yellow')]}]},
          {say: 'Go round the triangle: A to F over F to B, times B to D over D to C, times C to E over E to A. The product is one.',
            do: [{math: '\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1', id: 'c1'}, {box: 'c1'}]},
          {say: 'Example. B D to D C is two to three, and C E to E A is four to five. Then A F over F B is fifteen eighths.',
            do: [{math: '\\frac{AF}{FB} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 1 \\;\\Rightarrow\\; \\frac{AF}{FB} = \\frac{15}{8}', id: 'c2'}]},
          {say: 'The converse is true too. If the product is one, the three cevians must meet. That is why the medians are concurrent: each ratio is one.',
            do: [{math: '1 \\cdot 1 \\cdot 1 = 1', id: 'c3'}]}
        ]
      },
      {
        chapter: 'Mass points',
        layout: 'split',
        figure: {view: [-0.6, 6.6, -0.8, 5.3], equal: true},
        beats: [
          {say: 'Mass points turn ratios into weights. D divides B C in the ratio one to two, and E is the midpoint of A C. Where do A D and B E cross?',
            do: [{title: 'Mass points'}, {draw: [...triItems(T3), {seg: [T3.A, MASS.D], color: 'blue'}, {seg: [T3.B, MASS.E], color: 'blue'},
              pt('D', MASS.D, 'sw'), pt('E', MASS.E, 'ne'), pt('P', MASS.P, 'e', 'yellow')]}]},
          {say: 'Balance B C at D. The heavier mass sits nearer, so B gets two and C gets one. D carries the total, three.',
            do: [{draw: [lbl(T3.B, '$2$', 'nw', 'orange'), lbl(T3.C, '$1$', 'ne', 'orange'), lbl(MASS.D, '$3$', 'se', 'orange')]}, {math: 'm_B = 2, \\; m_C = 1, \\; m_D = 3', id: 'm1'}]},
          {say: 'E is the midpoint of A C, so A needs the same mass as C, which is one.',
            do: [{draw: lbl(T3.A, '$1$', 'w', 'orange')}, {math: 'm_A = 1', id: 'm2'}]},
          {say: 'P balances A against D, so the distances are in the inverse ratio of the masses. A P to P D is three to one.',
            do: [{math: 'AP : PD = m_D : m_A = 3 : 1', id: 'm3'}, {box: 'm3'}]},
          {say: 'Your turn. Using the same masses, find the ratio B P to P E.',
            do: [{try: 'Same triangle: find $BP : PE$.', seconds: 7}]},
          {say: 'E carries one plus one, which is two, and B carries two. So B P to P E is one to one.',
            do: [{answer: '$BP : PE = 2 : 2 = 1 : 1$'}]}
        ]
      },
      {
        chapter: 'Menelaus and the one seventh triangle',
        layout: 'split',
        figure: {view: [-1.2, 6.8, -0.8, 5.3], equal: true},
        beats: [
          {say: 'Menelaus is Ceva\'s twin. A straight line that cuts the three side lines, one of them extended, gives the same product of ratios.',
            do: [{title: 'Menelaus'}, {draw: [{poly: [MEN.A, MEN.B, MEN.C], color: 'white'}, {seg: [MEN.D, MEN.C], color: 'muted', dashed: true}, {seg: [MEN.D, MEN.E], color: 'pink'},
              pt('A', MEN.A, 'n'), pt('B', MEN.B, 's'), pt('C', MEN.C, 'se'), pt('D', MEN.D, 's', 'yellow'), pt('E', MEN.E, 'ne'), pt('F', MEN.F, 'nw')]},
              {math: '\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1', id: 'n1'}]},
          {say: 'With A F to F B two to one and C E to E A three to one, B D over D C is one sixth. D lies beyond B.',
            do: [{math: '2 \\cdot \\frac{BD}{DC} \\cdot 3 = 1 \\;\\Rightarrow\\; \\frac{BD}{DC} = \\frac{1}{6}', id: 'n2'}, {box: 'n2'}]},
          {say: 'A classic. Join each vertex to the point one third of the way along the next side. The three cevians enclose a small triangle.',
            do: [{clear: 'all'}, {title: 'The one-seventh triangle'}, {draw: [...triItems(T3), {seg: [T3.A, SEVENTH.D], color: 'muted'}, {seg: [T3.B, SEVENTH.E], color: 'muted'}, {seg: [T3.C, SEVENTH.F], color: 'muted'},
              {poly: [SEVENTH.P, SEVENTH.Q, SEVENTH.R], color: 'pink', fill: true}]}]},
          {say: 'Mass points show that each cevian is cut in the ratio three to three to one. Each corner triangle is two sevenths, so the middle is one seventh.',
            do: [{math: '1 - 3 \\times \\tfrac{2}{7} = \\tfrac{1}{7}', id: 'n3'}, {box: 'n3'}]}
        ]
      },
      {
        chapter: 'Traps and recap',
        layout: 'board',
        beats: [
          {say: 'Three traps. The centroid splits medians two to one, not in half. Heavier masses sit nearer the balance point. And keep r and R apart.',
            do: [{title: 'Traps'}, {list: ['$AG : GM = 2 : 1$', '$BD : DC = m : n \\Rightarrow m_B : m_C = n : m$', '$r = \\frac{K}{s}$, $R = \\frac{abc}{4K}$']}]},
          {say: 'To recap. The centroid is the average of the vertices. Area is r s. The circumradius is a b c over four K.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['$G = \\frac{1}{3}(A + B + C)$', '$K = rs$, $R = \\frac{abc}{4K}$', 'Euler line: $HG = 2\\,GO$']}]},
          {say: 'For cevians, use Ceva, Menelaus and mass points, then shared heights for areas. Now try the practice questions.',
            do: [{list: ['Ceva and Menelaus: product $= 1$', 'Mass points, then areas']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
