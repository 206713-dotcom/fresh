// 3D geometry: cuboids and the space diagonal, surface area and volume, painted cubes, stacks, nets and shortest
// paths on the surface of a box, cylinders, cones and spheres, similar solids (k, k², k³) and Euler's formula.
import {gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const r3 = x => Math.round(x * 1000) / 1000;
const rad = d => (d * Math.PI) / 180;
const pt = (name, p, anchor, color = 'white') => ({point: p, label: `$${name}$`, anchor, color});
const lbl = (p, text, anchor, color = 'white') => ({label: p, text, anchor, color});

// Oblique projection: x to the right, y (depth) drawn up and to the right at 40° and half length, z up.
const DC = 0.5 * Math.cos(rad(40)), DS = 0.5 * Math.sin(rad(40));
const pr = ([x, y, z]) => [r3(x + DC * y), r3(z + DS * y)];

/** A cuboid a (wide) × b (deep) × c (tall) with its corner at o: three visible faces filled, hidden edges dashed. */
function boxItems(a, b, c, {o = [0, 0, 0], color = 'blue', id} = {}) {
  const V = (i, j, k) => pr([o[0] + i * a, o[1] + j * b, o[2] + k * c]);
  const tag = s => (id ? {id: `${id}-${s}`} : {});
  return [
    {seg: [V(0, 1, 0), V(1, 1, 0)], color: 'muted', dashed: true, ...tag('h1')},
    {seg: [V(0, 0, 0), V(0, 1, 0)], color: 'muted', dashed: true, ...tag('h2')},
    {seg: [V(0, 1, 0), V(0, 1, 1)], color: 'muted', dashed: true, ...tag('h3')},
    {poly: [V(0, 0, 0), V(1, 0, 0), V(1, 0, 1), V(0, 0, 1)], color, fill: true, ...tag('f')},
    {poly: [V(1, 0, 0), V(1, 1, 0), V(1, 1, 1), V(1, 0, 1)], color, fill: true, ...tag('r')},
    {poly: [V(0, 0, 1), V(1, 0, 1), V(1, 1, 1), V(0, 1, 1)], color, fill: true, ...tag('t')}
  ];
}
/** Corner of the box drawn by boxItems, as a 2D point. */
const corner = (a, b, c, i, j, k, o = [0, 0, 0]) => pr([o[0] + i * a, o[1] + j * b, o[2] + k * c]);

/** Ellipse points for a horizontal circle of radius r at height h, centre x = cx, from angle a0 to a1. */
const ell = (cx, h, r, a0, a1, n = 24) => Array.from({length: n + 1}, (_, i) => {
  const t = rad(a0 + ((a1 - a0) * i) / n);
  return [r3(cx + r * Math.cos(t)), r3(h + 0.35 * r * Math.sin(t))];
});
function cylinderItems(cx, r, h, color = 'blue') {
  return [
    {poly: [...ell(cx, 0, r, 180, 360), ...ell(cx, h, r, 0, 180)], color, fill: true},
    {poly: ell(cx, h, r, 0, 360, 36), color},
    {poly: ell(cx, 0, r, 0, 180), open: true, color: 'muted', dashed: true}
  ];
}
function coneItems(cx, r, h, color = 'green') {
  return [
    {poly: [...ell(cx, 0, r, 180, 360), [cx, h]], color, fill: true},
    {poly: ell(cx, 0, r, 0, 180), open: true, color: 'muted', dashed: true}
  ];
}
function sphereItems(c, r, color = 'pink') {
  return [
    {circle: [c, r], color, fill: true},
    {poly: ell(c[0], c[1], r, 180, 360), open: true, color},
    {poly: ell(c[0], c[1], r, 0, 180), open: true, color: 'muted', dashed: true}
  ];
}

/** √n simplified: {tex, plain}. */
function root(n) {
  let k = 1, m = n;
  for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; }
  return m === 1 ? {tex: `${k}`, plain: `${k}`} : {tex: `${k === 1 ? '' : k}\\sqrt{${m}}`, plain: `${k === 1 ? '' : k}sqrt(${m})`};
}
/** p/q · π as TeX and as a plain expression. */
function piq(p, q = 1) {
  const g = gcd(p, q) || 1, a = p / g, b = q / g;
  return {tex: b === 1 ? `${a === 1 ? '' : a}\\pi` : `\\frac{${a === 1 ? '' : a}\\pi}{${b}}`, plain: b === 1 ? `${a}pi` : `${a}pi/${b}`};
}

/** Painted a×b×c block cut into unit cubes: counts with 0, 1, 2, 3 painted faces. */
function paintCounts(a, b, c) {
  const cnt = [0, 0, 0, 0];
  for (let x = 0; x < a; x++) for (let y = 0; y < b; y++) for (let z = 0; z < c; z++)
    cnt[(x === 0 || x === a - 1 ? 1 : 0) + (y === 0 || y === b - 1 ? 1 : 0) + (z === 0 || z === c - 1 ? 1 : 0)]++;
  return cnt;
}

/** Fold a net (cells [x, y] → face index) and return opp[i] = the index of the face opposite face i. */
function foldNet(cells) {
  const key = c => `${c[0]},${c[1]}`;
  const at = new Map(cells.map((c, i) => [key(c), i]));
  const roll = {
    e: o => ({b: o.e, e: o.t, t: o.w, w: o.b, n: o.n, s: o.s}), w: o => ({b: o.w, w: o.t, t: o.e, e: o.b, n: o.n, s: o.s}),
    n: o => ({b: o.n, n: o.t, t: o.s, s: o.b, e: o.e, w: o.w}), s: o => ({b: o.s, s: o.t, t: o.n, n: o.b, e: o.e, w: o.w})
  };
  const step = {e: [1, 0], w: [-1, 0], n: [0, 1], s: [0, -1]};
  const face = new Array(cells.length), seen = new Set([0]), stack = [[0, {b: 'B', t: 'T', n: 'N', s: 'S', e: 'E', w: 'W'}]];
  while (stack.length) {
    const [i, o] = stack.pop();
    face[i] = o.b;
    for (const d of Object.keys(step)) {
      const j = at.get(key([cells[i][0] + step[d][0], cells[i][1] + step[d][1]]));
      if (j !== undefined && !seen.has(j)) { seen.add(j); stack.push([j, roll[d](o)]); }
    }
  }
  const OPP = {B: 'T', T: 'B', N: 'S', S: 'N', E: 'W', W: 'E'};
  return face.map(f => face.indexOf(OPP[f]));
}
const NETS = [
  [[1, 2], [0, 1], [1, 1], [2, 1], [3, 1], [1, 0]],
  [[0, 2], [0, 1], [1, 1], [2, 1], [2, 0], [3, 0]],
  [[0, 2], [1, 2], [1, 1], [2, 1], [2, 0], [3, 0]],
  [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0], [4, 0]],
  [[2, 2], [0, 1], [1, 1], [2, 1], [3, 1], [0, 0]],
  [[0, 2], [1, 2], [2, 2], [2, 1], [3, 1], [4, 1]]
];
function netFig(cells, labels) {
  const xs = cells.map(c => c[0]), ys = cells.map(c => c[1]);
  return {view: [Math.min(...xs) - 0.4, Math.max(...xs) + 1.4, Math.min(...ys) - 0.4, Math.max(...ys) + 1.4], equal: true,
    items: cells.map((c, i) => ({rect: [c, 1, 1], label: `$${labels[i]}$`, color: 'blue', fill: true}))};
}
/** Top view of a stack: the number on each square is the height of its column. */
function stackFig(H) {
  const rows = H.length, cols = H[0].length, items = [];
  H.forEach((row, i) => row.forEach((h, j) => items.push({rect: [[j, rows - 1 - i], 1, 1], label: `$${h}$`, color: h ? 'blue' : 'muted', fill: h > 0})));
  return {view: [-0.4, cols + 0.4, -0.4, rows + 0.4], equal: true, items};
}

// Integer cuboids with an integer space diagonal
const DIAG = [];
for (let a = 1; a <= 12; a++) for (let b = a; b <= 12; b++) for (let c = b; c <= 16; c++) {
  const d = Math.sqrt(a * a + b * b + c * c);
  if (Number.isInteger(d) && gcd(gcd(a, b), c) <= 2) DIAG.push([a, b, c, d]);
}

// Figures for questions
const DIAG_FIG = (() => {
  const B = boxItems(6, 3, 2);
  const P = corner(6, 3, 2, 0, 0, 0), Q = corner(6, 3, 2, 1, 1, 1);
  return {view: [-1, 8.3, -0.9, 3.6], equal: true, items: [...B, {seg: [P, Q], color: 'pink'},
    lbl([3, 0], '$6$', 's'), lbl([0, 1], '$2$', 'w'), lbl(r3mid(corner(6, 3, 2, 1, 0, 0), corner(6, 3, 2, 1, 1, 0)), '$3$', 'se')]};
})();
function r3mid(A, B) { return [r3((A[0] + B[0]) / 2), r3((A[1] + B[1]) / 2)]; }
const ANT_FIG = (() => {
  const B = boxItems(8, 4, 2);
  return {view: [-1, 10.4, -1, 4.2], equal: true, items: [...B,
    pt('A', corner(8, 4, 2, 0, 0, 0), 'sw', 'yellow'), pt('B', corner(8, 4, 2, 1, 1, 1), 'ne', 'yellow'),
    lbl([4, 0], '$8$', 's'), lbl([0, 1], '$2$', 'w'), lbl(r3mid(corner(8, 4, 2, 1, 0, 0), corner(8, 4, 2, 1, 1, 0)), '$4$', 'se')]};
})();

// Video coordinates
const V1 = {a: 4, b: 4, c: 7};
const V1P = (i, j, k) => corner(V1.a, V1.b, V1.c, i, j, k);
// painted 4-cube
const N4 = 4;
const P4 = p => pr(p);
const cellPoly = (face, i, j) => ({
  front: [[i, 0, j], [i + 1, 0, j], [i + 1, 0, j + 1], [i, 0, j + 1]],
  right: [[N4, i, j], [N4, i + 1, j], [N4, i + 1, j + 1], [N4, i, j + 1]],
  top: [[i, j, N4], [i + 1, j, N4], [i + 1, j + 1, N4], [i, j + 1, N4]]
})[face].map(P4);
function gridZig(face, dir) {
  const pts = [];
  for (let k = 1; k < N4; k++) {
    const ends = {
      front: dir ? [[k, 0, 0], [k, 0, N4]] : [[0, 0, k], [N4, 0, k]],
      right: dir ? [[N4, k, 0], [N4, k, N4]] : [[N4, 0, k], [N4, N4, k]],
      top: dir ? [[k, 0, N4], [k, N4, N4]] : [[0, k, N4], [N4, k, N4]]
    }[face];
    pts.push(...(k % 2 ? ends : ends.reverse()).map(P4));
  }
  return {poly: pts, open: true, color: 'muted'};
}
// ant on a 4 × 2 × 1 box (wide 4, deep 2, tall 1), from the front-bottom-left corner to the back-top-right corner
const ANT = {a: 4, b: 2, c: 1};
const AV = (i, j, k) => corner(ANT.a, ANT.b, ANT.c, i, j, k);

export default {
  id: 'ge-3d',
  title: '3D geometry',
  unit: 'geometry',
  tier: 'contest',
  requires: ['ge-similarity'],
  contests: ['AMC 8', 'AMC 10', 'UKMT Intermediate', 'Math Kangaroo'],
  summary: 'Work with boxes, cubes, cylinders, cones and spheres: space diagonals, painted cubes, nets and shortest paths, similar solids and Euler\'s formula.',

  learn: {
    intro: 'Contest solid geometry is mostly flat geometry in disguise. A space diagonal is Pythagoras twice, a shortest path on a box is a straight line on a net, and a painted cube is a counting problem sorted by position. Learn the handful of volume formulas, the scale factor rule for similar solids, and Euler\'s formula, and draw a quick sketch every time.',
    sections: [
      {
        title: 'Cuboids and the space diagonal',
        body: [
          'A cuboid with edges $a$, $b$, $c$ has volume $abc$ and surface area $2(ab + bc + ca)$: three pairs of equal rectangles. A cube of edge $s$ has volume $s^3$, surface area $6s^2$ and $12$ edges of total length $12s$.',
          'The **space diagonal** joins opposite corners through the inside. The diagonal of the base is $\\sqrt{a^2 + b^2}$; it is at right angles to the vertical edge $c$, so Pythagoras again gives $\\sqrt{a^2 + b^2 + c^2}$. A cube of edge $s$ has space diagonal $s\\sqrt{3}$.',
          'If you know the three face areas $ab$, $bc$, $ca$, multiply them: the product is $(abc)^2$, so the volume is its square root.'
        ],
        formula: 'd = \\sqrt{a^2 + b^2 + c^2}',
        tip: 'Integer boxes with integer diagonals are popular: $1, 2, 2 \\to 3$; $2, 3, 6 \\to 7$; $1, 4, 8 \\to 9$; $4, 4, 7 \\to 9$; $3, 4, 12 \\to 13$.'
      },
      {
        title: 'Painted cubes and stacks',
        body: [
          'An $n \\times n \\times n$ cube is painted on the outside and cut into $n^3$ unit cubes. Sort the small cubes by where they sit: the $8$ **corners** have $3$ painted faces; each of the $12$ edges has $n - 2$ cubes with $2$ painted faces; each of the $6$ faces has $(n - 2)^2$ cubes with $1$; and the hidden core of $(n - 2)^3$ cubes has none.',
          'For an $a \\times b \\times c$ block the same idea works: the unpainted core is $(a - 2)(b - 2)(c - 2)$. Always check that your four counts add up to the total number of cubes.',
          'For a stack of cubes, draw the **top view** and write the height of each column on its square. The total number of cubes is the sum of the heights; front and side views show the largest height in each row or column.'
        ],
        formula: '8, \\quad 12(n - 2), \\quad 6(n - 2)^2, \\quad (n - 2)^3'
      },
      {
        title: 'Nets and shortest paths on a surface',
        body: [
          'A **net** is a flat pattern that folds into the solid. In a net of a cube, two squares that are separated by exactly one square in a straight row end up on **opposite** faces.',
          'To find the shortest path along the surface of a box, unfold the faces the path crosses into one flat rectangle and draw a straight line. From one corner of an $a \\times b \\times c$ box to the opposite corner there are three ways to unfold, giving $\\sqrt{(a + b)^2 + c^2}$, $\\sqrt{(b + c)^2 + a^2}$ and $\\sqrt{(c + a)^2 + b^2}$; the shortest puts the **longest** edge on its own.',
          'The same trick unrolls a cylinder: a curved surface becomes a rectangle whose width is the circumference, so a string wound round it becomes a straight line.'
        ],
        formula: '\\text{corner to corner} = \\sqrt{(a + b)^2 + c^2} \\quad (c \\text{ longest})'
      },
      {
        title: 'Cylinders, cones and spheres',
        body: [
          'A **cylinder** of radius $r$ and height $h$ has volume $\\pi r^2 h$ and curved surface $2\\pi r h$ (unroll it into a rectangle). Add $2\\pi r^2$ for the two ends.',
          'A **cone** has volume $\\frac{1}{3}\\pi r^2 h$, a third of the cylinder around it, and curved surface $\\pi r l$, where $l = \\sqrt{r^2 + h^2}$ is the **slant height**. A pyramid is likewise $\\frac{1}{3} \\times \\text{base} \\times \\text{height}$.',
          'A **sphere** has volume $\\frac{4}{3}\\pi r^3$ and surface area $4\\pi r^2$. Archimedes\' discovery: a sphere in its snug cylinder, and the cone in that cylinder, have volumes in the ratio $2 : 3 : 1$ (sphere : cylinder : cone).',
          'When a solid is melted and recast, the volume stays the same: set the two volume formulas equal.'
        ],
        formula: 'V_{\\text{cyl}} = \\pi r^2 h, \\quad V_{\\text{cone}} = \\tfrac{1}{3}\\pi r^2 h, \\quad V_{\\text{sph}} = \\tfrac{4}{3}\\pi r^3'
      },
      {
        title: 'Similar solids and Euler\'s formula',
        body: [
          'If every length of a solid is multiplied by $k$, every area is multiplied by $k^2$ and every volume by $k^3$. A plane parallel to the base of a cone or pyramid cuts off a small similar copy at the top; the leftover piece is a **frustum**.',
          '**Euler\'s formula.** For any convex polyhedron, $V - E + F = 2$, where $V$, $E$, $F$ count the vertices, edges and faces. Count edges by adding up the sides of all the faces and halving, since every edge borders two faces; count vertices by adding the corners of all faces and dividing by the number of faces meeting at each vertex.',
          'A prism on an $n$-gon has $2n$ vertices, $3n$ edges and $n + 2$ faces; a pyramid on an $n$-gon has $n + 1$ vertices, $2n$ edges and $n + 1$ faces.'
        ],
        formula: 'V - E + F = 2',
        tip: 'A football (truncated icosahedron) has $12$ pentagons and $20$ hexagons: $F = 32$, $E = \\frac{60 + 120}{2} = 90$, $V = \\frac{180}{3} = 60$, and $60 - 90 + 32 = 2$.'
      }
    ],
    keyFacts: [
      {label: 'Cuboid', tex: 'V = abc, \\quad S = 2(ab + bc + ca)'},
      {label: 'Space diagonal', tex: 'd = \\sqrt{a^2 + b^2 + c^2}, \\quad \\text{cube: } s\\sqrt{3}'},
      {label: 'Painted n-cube', tex: '8,\\; 12(n - 2),\\; 6(n - 2)^2,\\; (n - 2)^3'},
      {label: 'Cylinder and cone', tex: '\\pi r^2 h, \\quad \\tfrac{1}{3}\\pi r^2 h, \\quad \\text{curved } 2\\pi r h,\\; \\pi r l'},
      {label: 'Sphere', tex: 'V = \\tfrac{4}{3}\\pi r^3, \\quad S = 4\\pi r^2'},
      {label: 'Similar solids', tex: '\\text{lengths} \\times k, \\; \\text{areas} \\times k^2, \\; \\text{volumes} \\times k^3'},
      {label: 'Euler', tex: 'V - E + F = 2'}
    ]
  },

  examples: [
    {
      title: 'Pythagoras twice',
      level: 1,
      question: 'A box measures $3 \\times 4 \\times 12$. How long is the longest straight rod that fits inside it?',
      steps: [
        {text: 'The longest rod runs along the space diagonal, from a bottom corner to the opposite top corner. First cross the $3 \\times 4$ base: its diagonal is the hypotenuse of a right triangle with legs $3$ and $4$.', tex: '\\sqrt{3^2 + 4^2} = 5'},
        {text: 'That base diagonal is horizontal and the edge of length $12$ is vertical, so they meet at a right angle. Pythagoras again finishes the job.', tex: '\\sqrt{5^2 + 12^2} = 13'},
        {text: 'In one line: $\\sqrt{9 + 16 + 144} = \\sqrt{169} = 13$.'}
      ],
      answer: '$13$'
    },
    {
      title: 'The painted cube',
      level: 2,
      question: 'A $6 \\times 6 \\times 6$ cube is painted red on the outside and cut into $216$ unit cubes. How many small cubes have exactly one red face, and how many have none?',
      steps: [
        {text: 'A small cube has exactly one red face when it lies on a face of the big cube but not on an edge. On each face that is the inner $4 \\times 4$ square, because the outer ring of each face touches an edge.', tex: '6 \\times 4^2 = 96'},
        {text: 'A cube has no red face when it is hidden in the core, which is what is left after peeling one layer off every side: a $4 \\times 4 \\times 4$ cube.', tex: '4^3 = 64'},
        {text: 'Check the total. There are $8$ corner cubes (three faces) and $12 \\times 4 = 48$ edge cubes (two faces). Every cube is counted exactly once.', tex: '8 + 48 + 96 + 64 = 216 \\;\\checkmark'}
      ],
      answer: '$96$ with one red face, $64$ with none'
    },
    {
      title: 'The ant on the box',
      level: 2,
      question: 'A box is $4$ wide, $2$ deep and $1$ tall. An ant walks on the surface from a bottom front corner to the opposite top back corner. How long is the shortest route?',
      steps: [
        {text: 'Any route on the surface crosses two faces. Unfold those two faces so that they lie flat side by side; the route becomes a path in a rectangle, and the shortest path in a rectangle is a straight line.'},
        {text: 'Going over the front face (height $1$) and then the top (depth $2$) unfolds into a $4 \\times 3$ rectangle.', tex: '\\sqrt{4^2 + (1 + 2)^2} = 5'},
        {text: 'The other unfoldings pair different edges, so compare them all. Putting the longest edge $4$ on its own is best.', tex: '\\sqrt{(4 + 1)^2 + 2^2} = \\sqrt{29}, \\quad \\sqrt{(4 + 2)^2 + 1^2} = \\sqrt{37}'},
        {text: 'Both are more than $5$, so the shortest route has length $5$.'}
      ],
      answer: '$5$'
    },
    {
      title: 'A cone from its slant height',
      level: 2,
      question: 'A cone has base radius $5$ and slant height $13$. Find its volume and its curved surface area, in terms of $\\pi$.',
      steps: [
        {text: 'The volume needs the perpendicular height, not the slant height. The height, the radius and the slant height form a right triangle with the slant height as hypotenuse.', tex: 'h = \\sqrt{13^2 - 5^2} = 12'},
        {text: 'A cone is a third of the cylinder with the same base and height.', tex: 'V = \\tfrac{1}{3}\\pi \\times 5^2 \\times 12 = 100\\pi'},
        {text: 'The curved surface unrolls into a sector, with area $\\pi r l$, and here the slant height is exactly what we want.', tex: '\\pi \\times 5 \\times 13 = 65\\pi'}
      ],
      answer: '$V = 100\\pi$, curved surface $65\\pi$'
    },
    {
      title: 'Euler and the football',
      level: 3,
      question: 'A polyhedron has $12$ pentagonal faces and $20$ hexagonal faces, with exactly three faces meeting at every vertex. How many vertices and edges does it have? Check with Euler\'s formula.',
      steps: [
        {text: 'Count edges through faces: the faces have $12 \\times 5 + 20 \\times 6 = 180$ sides in total, and each edge is a side of exactly two faces.', tex: 'E = \\tfrac{180}{2} = 90'},
        {text: 'Count vertices through faces too: the $180$ face corners are shared out three to a vertex, since three faces meet at each.', tex: 'V = \\tfrac{180}{3} = 60'},
        {text: 'With $F = 32$ faces, Euler\'s formula holds, which is a good check on the counting.', tex: 'V - E + F = 60 - 90 + 32 = 2'}
      ],
      answer: '$60$ vertices and $90$ edges'
    }
  ],

  mistakes: [
    {
      wrong: 'A $5 \\times 5 \\times 5$ painted cube has $12 \\times 5 = 60$ small cubes with exactly two painted faces.',
      right: 'Each edge has $5 - 2 = 3$ such cubes, so there are $12 \\times 3 = 36$.',
      why: 'The two cubes at the ends of each edge are corner cubes with three painted faces. Leave them out, or you count the $8$ corners three times each.'
    },
    {
      wrong: 'Doubling every edge of a box doubles its volume.',
      right: 'Doubling every length multiplies areas by $2^2 = 4$ and volumes by $2^3 = 8$.',
      why: 'Volume has three length factors, and each one doubles. Similar solids scale with $k$, $k^2$, $k^3$ for length, area and volume.'
    },
    {
      wrong: 'The longest rod in a $2 \\times 3 \\times 6$ box is $\\sqrt{3^2 + 6^2} = \\sqrt{45}$.',
      right: 'Use all three edges: $\\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{49} = 7$.',
      why: '$\\sqrt{3^2 + 6^2}$ is only the diagonal of one face. The space diagonal needs Pythagoras a second time with the third edge.'
    },
    {
      wrong: 'A cone with radius $3$ and slant height $5$ has volume $\\frac{1}{3}\\pi \\times 3^2 \\times 5 = 15\\pi$.',
      right: 'The height is $\\sqrt{5^2 - 3^2} = 4$, so the volume is $\\frac{1}{3}\\pi \\times 9 \\times 4 = 12\\pi$.',
      why: 'The volume uses the perpendicular height. The slant height belongs in the curved surface area $\\pi r l$.'
    },
    {
      wrong: 'The shortest route on the surface of a box between opposite corners always crosses the front face then the top.',
      right: 'Try all three unfoldings and take the smallest; it is the one that keeps the longest edge on its own.',
      why: 'Different unfoldings give different rectangles. The obvious one is often not the shortest.'
    }
  ],

  questions: [
    {
      id: 'q-diag', level: 1, calc: false,
      prompt: 'A cuboid measures $2 \\times 3 \\times 6$. How long is its space diagonal?',
      figure: DIAG_FIG,
      answer: {type: 'number', value: 7},
      hint: 'Use Pythagoras across the base, then again up the height, or use $\\sqrt{a^2 + b^2 + c^2}$ at once.',
      solution: ['The space diagonal is $\\sqrt{a^2 + b^2 + c^2}$, Pythagoras applied twice.', '$\\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$.']
    },
    {
      id: 'q-net', level: 1, calc: false,
      prompt: 'The net is folded to make a cube. Which number ends up on the face opposite the face marked $1$?',
      figure: netFig(NETS[1], [1, 2, 3, 4, 5, 6]),
      answer: {type: 'number', value: 5},
      hint: 'Two squares separated by exactly one square in a straight line end up opposite each other.',
      solution: ['Fold the net with $3$ as the base. $2$ and $4$ lie on either side of $3$ in a straight row, so they become the left and right walls, opposite each other.', '$1$, hanging off $2$, folds up to be the back wall, and $5$, hanging off $4$, becomes the front wall. Finally $6$ folds over the top as the lid, opposite $3$.', 'So $1$ is opposite $5$.']
    },
    {
      id: 'q-euler', level: 1, calc: false,
      prompt: 'A convex polyhedron has $8$ faces and $12$ vertices. How many edges does it have?',
      answer: {type: 'number', value: 18},
      hint: 'Euler\'s formula: $V - E + F = 2$.',
      solution: ['$V - E + F = 2$ gives $12 - E + 8 = 2$.', 'So $E = 18$. (A hexagonal prism is an example.)']
    },
    {
      id: 'q-stack', level: 1, calc: false,
      prompt: 'The diagram is a view from above of a stack of identical cubes on a table. The number on each square is how many cubes are stacked there. How many more cubes are needed to turn the stack into a solid $3 \\times 3 \\times 4$ block?',
      figure: stackFig([[3, 1, 2], [2, 4, 1], [1, 0, 2]]),
      answer: {type: 'number', value: 20},
      hint: 'Count the cubes already there by adding the numbers.',
      solution: ['The stack has $3 + 1 + 2 + 2 + 4 + 1 + 1 + 0 + 2 = 16$ cubes.', 'A $3 \\times 3 \\times 4$ block has $36$ cubes, so $36 - 16 = 20$ more are needed.']
    },
    {
      id: 'q-face-areas', level: 1, calc: false,
      prompt: 'Three faces of a cuboid that meet at a corner have areas $6$, $10$ and $15$. What is the volume of the cuboid?',
      answer: {type: 'number', value: 30},
      hint: 'Multiply the three areas together. What do you get in terms of the edges $a$, $b$, $c$?',
      solution: ['With edges $a$, $b$, $c$ the areas are $ab$, $bc$, $ca$, and their product is $(abc)^2$.', '$(abc)^2 = 6 \\times 10 \\times 15 = 900$, so the volume is $abc = 30$ (the edges are $2$, $3$, $5$).']
    },
    {
      id: 'q-paint2', level: 2, calc: false,
      prompt: 'A $5 \\times 5 \\times 5$ cube is painted blue on the outside and then cut into $125$ unit cubes. How many of the unit cubes have exactly two blue faces?',
      answer: {type: 'number', value: 36},
      hint: 'Two painted faces means on an edge but not at a corner.',
      solution: ['A unit cube has two painted faces when it lies on one of the $12$ edges but is not a corner.', 'Each edge has $5$ cubes, of which $2$ are corners, leaving $3$.', 'So there are $12 \\times 3 = 36$.']
    },
    {
      id: 'q-paint0', level: 2, calc: false,
      prompt: 'A $3 \\times 4 \\times 5$ block is painted on the outside and cut into $60$ unit cubes. How many unit cubes have no paint at all?',
      answer: {type: 'number', value: 6},
      hint: 'Peel one layer off every side. What block is left?',
      solution: ['The unpainted cubes form the core, which loses one cube from each end of every dimension.', 'The core is $(3 - 2) \\times (4 - 2) \\times (5 - 2) = 1 \\times 2 \\times 3 = 6$.']
    },
    {
      id: 'q-cyl', level: 2, calc: false,
      prompt: 'A closed cylinder has radius $3$ and height $8$. Find its total surface area, in terms of $\\pi$.',
      figure: {view: [-3.8, 3.8, -1.6, 9.4], equal: true, items: [...cylinderItems(0, 3, 8), {seg: [[0, 8], [3, 8]], color: 'yellow'}, lbl([1.5, 8], '$3$', 'n', 'yellow'), lbl([3, 4], '$8$', 'e')]},
      answer: {type: 'expr', value: '66pi', vars: []},
      hint: 'Two circles plus a curved surface that unrolls into a rectangle.',
      solution: ['The two ends have area $2 \\times \\pi \\times 3^2 = 18\\pi$.', 'The curved surface unrolls into a rectangle $2\\pi \\times 3 = 6\\pi$ wide and $8$ tall: $48\\pi$.', 'The total is $18\\pi + 48\\pi = 66\\pi$.']
    },
    {
      id: 'q-cone', level: 2, calc: false,
      prompt: 'A cone has base radius $8$ and slant height $17$. Find its volume, in terms of $\\pi$.',
      answer: {type: 'expr', value: '320pi', vars: []},
      hint: 'First find the perpendicular height from the slant height.',
      solution: ['The height is $\\sqrt{17^2 - 8^2} = \\sqrt{225} = 15$.', 'The volume is $\\frac{1}{3}\\pi \\times 8^2 \\times 15 = 320\\pi$.']
    },
    {
      id: 'q-melt', level: 2, calc: false,
      prompt: 'A solid metal sphere of radius $6$ is melted down and recast as a solid cylinder of radius $4$. How tall is the cylinder?',
      answer: {type: 'number', value: 18},
      hint: 'The volume does not change. Set the two volumes equal.',
      solution: ['The sphere has volume $\\frac{4}{3}\\pi \\times 6^3 = 288\\pi$.', 'The cylinder has volume $\\pi \\times 4^2 \\times h = 16\\pi h$.', '$16\\pi h = 288\\pi$ gives $h = 18$.']
    },
    {
      id: 'q-similar', level: 2, calc: false,
      prompt: 'Two similar vases have surface areas in the ratio $9 : 16$. The smaller vase holds $54$ cl. How much does the larger hold?',
      answer: {type: 'number', value: 128},
      hint: 'Areas scale by $k^2$. Find $k$, then use $k^3$ for volumes.',
      solution: ['Areas scale by $k^2 = \\frac{16}{9}$, so lengths scale by $k = \\frac{4}{3}$.', 'Volumes scale by $k^3 = \\frac{64}{27}$.', 'The larger vase holds $54 \\times \\frac{64}{27} = 128$ cl.']
    },
    {
      id: 'q-ant', level: 2, calc: false,
      prompt: 'A box is $8$ long, $4$ deep and $2$ tall. An ant walks on the surface from corner $A$ to the opposite corner $B$. How long is its shortest route?',
      figure: ANT_FIG,
      answer: {type: 'number', value: 10},
      hint: 'Unfold two faces into a flat rectangle. Which edge should be on its own?',
      solution: ['Unfold the front and the top into one rectangle $8$ long and $2 + 4 = 6$ wide; the straight line across it has length $\\sqrt{8^2 + 6^2} = 10$.',
        'The other unfoldings give $\\sqrt{(8 + 2)^2 + 4^2} = \\sqrt{116}$ and $\\sqrt{(8 + 4)^2 + 2^2} = \\sqrt{148}$, both longer.', 'The shortest route is $10$.']
    },
    {
      id: 'q-football', level: 2, calc: false,
      prompt: 'A polyhedron has only triangular and square faces: $8$ triangles and $6$ squares. Exactly four faces meet at every vertex. How many vertices does it have?',
      answer: {type: 'number', value: 12},
      hint: 'Count the face corners in total, then share them out among the vertices.',
      solution: ['The faces have $8 \\times 3 + 6 \\times 4 = 48$ corners altogether.', 'Each vertex is a corner of four faces, so $V = \\frac{48}{4} = 12$.', 'Check: $E = \\frac{48}{2} = 24$, $F = 14$, and $12 - 24 + 14 = 2$.']
    },
    {
      id: 'q-string', level: 3, calc: false,
      prompt: 'A cylinder has height $24$ and circumference $6$. A string is wound tightly around it, making exactly $3$ complete turns from a point on the bottom rim to the point directly above it on the top rim. How long is the string?',
      answer: {type: 'number', value: 30},
      hint: 'Unroll the cylinder. Three turns means three widths of the rectangle.',
      solution: ['Unroll the curved surface three times side by side: the string becomes a straight line across a rectangle $3 \\times 6 = 18$ wide and $24$ tall.', 'Its length is $\\sqrt{18^2 + 24^2} = \\sqrt{900} = 30$.']
    },
    {
      id: 'q-tetra', level: 3, calc: false,
      prompt: 'Four vertices of a cube of edge $6$, no two of them joined by an edge of the cube, are the corners of a regular tetrahedron. Find the volume of the tetrahedron.',
      answer: {type: 'number', value: 72},
      hint: 'The cube is the tetrahedron plus four corner pieces. Each corner piece is a pyramid with a right-angled corner.',
      solution: ['Each cut-off corner is a pyramid with a right-triangle base of area $\\frac{1}{2} \\times 6 \\times 6 = 18$ and height $6$, so volume $\\frac{1}{3} \\times 18 \\times 6 = 36$.',
        'There are four such corners, so the tetrahedron has volume $216 - 4 \\times 36 = 72$, exactly a third of the cube.']
    },
    {
      id: 'q-paint-eq', level: 3, calc: false,
      prompt: 'An $n \\times n \\times n$ cube is painted on the outside and cut into unit cubes. The number of unit cubes with no paint equals the number with exactly one painted face. Find $n$.',
      answer: {type: 'number', value: 8},
      hint: 'Write both counts in terms of $n - 2$.',
      solution: ['Unpainted cubes: $(n - 2)^3$. Cubes with one painted face: $6(n - 2)^2$.', '$(n - 2)^3 = 6(n - 2)^2$ with $n > 2$ gives $n - 2 = 6$.', 'So $n = 8$ (both counts are $216$).']
    },
    {
      id: 'q-octa', level: 3, calc: false,
      prompt: 'The centres of the six faces of a cube of edge $6$ are the vertices of a regular octahedron. Find the volume of the octahedron.',
      answer: {type: 'number', value: 36},
      hint: 'The octahedron is two square pyramids glued base to base. Where is their common square?',
      solution: ['The four face centres around the middle form a square whose diagonals are $6$, so its area is $\\frac{1}{2} \\times 6 \\times 6 = 18$.',
        'The other two face centres are $3$ above and below that square, so each pyramid has volume $\\frac{1}{3} \\times 18 \\times 3 = 18$.', 'The octahedron has volume $36$, one sixth of the cube.']
    },
    {
      id: 'q-frustum', level: 3, calc: false,
      prompt: 'A solid cone has volume $81$. A cut parallel to the base, one third of the way down from the apex to the base, splits it into a small cone and a frustum. Find the volume of the frustum.',
      figure: {view: [-3.6, 3.6, -1.6, 6.6], equal: true, items: [...coneItems(0, 3, 6), {poly: ell(0, 4, 1, 0, 360, 24), color: 'yellow'}]},
      answer: {type: 'number', value: 78},
      hint: 'The small cone on top is similar to the whole cone. What is the scale factor?',
      solution: ['The small cone is similar to the whole cone with length scale $\\frac{1}{3}$.', 'Its volume is $\\left(\\frac{1}{3}\\right)^3 \\times 81 = 3$.', 'The frustum has volume $81 - 3 = 78$.']
    }
  ],

  generators: [
    {
      // Space diagonal of a cuboid, or a missing edge from the diagonal
      id: 'g-diag', level: 1,
      make(r) {
        const [a, b, c, d] = r.pick(DIAG);
        const [x, y, z] = r.shuffle([a, b, c]);
        const thing = r.pick(['box', 'room', 'crate', 'fish tank']);
        if (r.chance(0.5)) return {calc: false,
          prompt: `A ${thing} is a cuboid measuring $${x} \\times ${y} \\times ${z}$. How long is the longest straight stick that fits inside it?`,
          answer: {type: 'number', value: d},
          hint: 'The longest stick lies along the space diagonal: Pythagoras twice.',
          solution: [`The space diagonal is $\\sqrt{${x}^2 + ${y}^2 + ${z}^2}$.`, `$\\sqrt{${x * x} + ${y * y} + ${z * z}} = \\sqrt{${d * d}} = ${d}$.`]};
        return {calc: false,
          prompt: `A cuboid has two edges of length $${x}$ and $${y}$, and its space diagonal has length $${d}$. How long is the third edge?`,
          answer: {type: 'number', value: z},
          hint: 'Write $d^2 = a^2 + b^2 + c^2$ and solve for the missing edge.',
          solution: [`$${d}^2 = ${x}^2 + ${y}^2 + c^2$, so $c^2 = ${d * d} - ${x * x} - ${y * y} = ${z * z}$.`, `The third edge is $${z}$.`]};
      }
    },
    {
      // Cube facts: volume, surface area, edge total, space diagonal
      id: 'g-cube', level: 1,
      make(r) {
        const s = r.int(2, 12);
        const facts = [
          ['volume', `${s ** 3}`, s ** 3], ['surface area', `${6 * s * s}`, 6 * s * s], ['total edge length', `${12 * s}`, 12 * s]
        ];
        const [gName, gTex] = r.pick(facts);
        const want = r.pick(['volume', 'surface area', 'total edge length', 'space diagonal'].filter(w => w !== gName));
        const how = {volume: `s^3 = ${s ** 3}`, 'surface area': `6s^2 = ${6 * s * s}`, 'total edge length': `12s = ${12 * s}`};
        const first = `From the ${gName}: $${how[gName]}$, so the edge is $s = ${s}$.`;
        if (want === 'space diagonal') return {calc: false,
          prompt: `A cube has ${gName} $${gTex}$. Find the length of its space diagonal.`,
          answer: {type: 'expr', value: `${s}sqrt(3)`, vars: []},
          hint: 'Find the edge first. The space diagonal of a cube of edge $s$ is $s\\sqrt{3}$.',
          solution: [first, `The space diagonal is $\\sqrt{s^2 + s^2 + s^2} = ${s}\\sqrt{3}$.`]};
        const val = {volume: s ** 3, 'surface area': 6 * s * s, 'total edge length': 12 * s}[want];
        return {calc: false,
          prompt: `A cube has ${gName} $${gTex}$. Find its ${want}.`,
          answer: {type: 'number', value: val},
          hint: 'Find the edge length first.',
          solution: [first, `So the ${want} is $${how[want].split(' = ')[0]} = ${val}$.`]};
      }
    },
    {
      // Nets of a cube: which face is opposite?
      id: 'g-net', level: 1,
      make(r) {
        const cells = r.pick(NETS);
        const labels = r.shuffle([1, 2, 3, 4, 5, 6]);
        const opp = foldNet(cells);
        const i = r.int(0, 5);
        const ans = labels[opp[i]];
        const pairs = [0, 1, 2, 3, 4, 5].filter(k => k < opp[k]).map(k => `$${labels[k]}$ and $${labels[opp[k]]}$`);
        if (r.chance(0.4)) return {calc: false,
          prompt: `The net is folded to make a cube. What is the sum of the four numbers on the faces that share an edge with face $${labels[i]}$?`,
          figure: netFig(cells, labels),
          answer: {type: 'number', value: 21 - labels[i] - ans},
          hint: 'Every face except the face itself and the opposite face shares an edge with it.',
          solution: [`The opposite pairs are ${pairs.join(', ')}.`, `Face $${labels[i]}$ touches every face except itself and the opposite face $${ans}$.`,
            `The sum is $21 - ${labels[i]} - ${ans} = ${21 - labels[i] - ans}$.`]};
        return {calc: false,
          prompt: r.pick([`The net is folded to make a cube. Which number is on the face opposite $${labels[i]}$?`,
            `When this net is folded into a cube, which face is parallel to face $${labels[i]}$?`]),
          figure: netFig(cells, labels),
          answer: {type: 'number', value: ans},
          hint: 'Squares separated by exactly one square in a straight row end up opposite. Otherwise imagine folding round one square at a time.',
          solution: ['Fold the net one square at a time around a fixed base (or use the rule that squares one apart in a straight row are opposite).',
            `The opposite pairs are ${pairs.join(', ')}.`, `So $${ans}$ is opposite $${labels[i]}$.`]};
      }
    },
    {
      // Euler's formula, prisms and pyramids
      id: 'g-euler', level: 1,
      make(r) {
        const n = r.int(3, 20);
        const NAME = {3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon'};
        const base = NAME[n] ? `a ${NAME[n]} ($${n}$ sides)` : `a polygon with $${n}$ sides`;
        const kind = r.pick(['prism', 'pyramid', 'given']);
        if (kind === 'given') {
          let V = 8, F = 6;
          for (let i = 0; i < 50; i++) { V = r.int(5, 30); F = r.int(5, 30); if (2 * V >= F + 4 && 2 * F >= V + 4) break; }
          if (!(2 * V >= F + 4 && 2 * F >= V + 4)) { V = 8; F = 6; }
          const E = V + F - 2;
          const ask = r.pick(['E', 'V', 'F']);
          const val = {E, V, F}[ask];
          const known = {E: `$${F}$ faces and $${V}$ vertices`, V: `$${F}$ faces and $${E}$ edges`, F: `$${V}$ vertices and $${E}$ edges`}[ask];
          const word = {E: 'edges', V: 'vertices', F: 'faces'}[ask];
          return {calc: false, prompt: `A convex polyhedron has ${known}. How many ${word} does it have?`,
            answer: {type: 'number', value: val}, hint: 'Use Euler\'s formula $V - E + F = 2$.',
            solution: [`$V - E + F = 2$ with the two known counts.`, `So it has $${val}$ ${word}.`]};
        }
        const V = kind === 'prism' ? 2 * n : n + 1, E = kind === 'prism' ? 3 * n : 2 * n, F = kind === 'prism' ? n + 2 : n + 1;
        const ask = r.pick(['V', 'E', 'F', 'sum']);
        const val = {V, E, F, sum: V + E + F}[ask];
        const what = {V: 'vertices', E: 'edges', F: 'faces', sum: 'vertices, edges and faces altogether'}[ask];
        return {calc: false,
          prompt: `A ${kind} has ${base} as its base. How many ${what} does it have?`,
          answer: {type: 'number', value: val},
          hint: kind === 'prism' ? 'A prism has two copies of the base joined by side rectangles.' : 'A pyramid has one base and a triangle on each side meeting at the apex.',
          solution: [kind === 'prism' ? `Two bases of $${n}$ vertices give $V = ${V}$; there are $${n}$ edges on each base plus $${n}$ joining them, $E = ${E}$; and $${n}$ side faces plus $2$ bases, $F = ${F}$.`
            : `The base has $${n}$ vertices plus the apex, $V = ${V}$; $${n}$ base edges plus $${n}$ to the apex, $E = ${E}$; and $${n}$ triangles plus the base, $F = ${F}$.`,
          `Check: $${V} - ${E} + ${F} = 2$. The answer is $${val}$.`]};
      }
    },
    {
      // Stacks of cubes from a top view
      id: 'g-stack', level: 1,
      make(r) {
        const kind = r.pick(['total', 'fill', 'remove']);
        const R = r.int(2, 3), C = r.int(3, 4), N = R * C;
        const who = r.pick(['Ana', 'Ben', 'Chloe', 'Dev', 'Ella', 'Femi']);
        const lo = kind === 'remove' ? 1 : 0;
        const H = Array.from({length: R}, () => Array.from({length: C}, () => r.int(lo, 4)));
        if (H.flat().every(h => h === H[0][0])) H[0][0] = H[0][0] === 4 ? 2 : H[0][0] + 1;
        const sum = H.flat().reduce((t, h) => t + h, 0), top = Math.max(...H.flat()), lowest = Math.min(...H.flat());
        const terms = H.flat().join(' + ');
        const intro = `${who} stacks identical cubes on a $${R} \\times ${C}$ board. The diagram is the view from above, and each number is the height of the column on that square.`;
        if (kind === 'total') return {calc: false,
          prompt: `${intro} How many cubes has ${who} used?`,
          figure: stackFig(H), answer: {type: 'number', value: sum}, hint: 'Add up the heights.',
          solution: [`$${terms} = ${sum}$.`]};
        if (kind === 'fill') return {calc: false,
          prompt: `${intro} How many more cubes are needed to make a solid $${R} \\times ${C} \\times ${top}$ block?`,
          figure: stackFig(H), answer: {type: 'number', value: N * top - sum}, hint: 'Count the cubes there now and compare with the full block.',
          solution: [`The stack has $${terms} = ${sum}$ cubes.`, `The block has $${N} \\times ${top} = ${N * top}$, so $${N * top - sum}$ more are needed.`]};
        return {calc: false,
          prompt: `${intro} Cubes are taken off the tops of columns until every column is as short as the shortest one. How many cubes are taken off?`,
          figure: stackFig(H), answer: {type: 'number', value: sum - N * lowest}, hint: 'How many cubes remain at the end?',
          solution: [`The stack has $${terms} = ${sum}$ cubes and the shortest column has $${lowest}$.`, `At the end there are $${N} \\times ${lowest} = ${N * lowest}$, so $${sum - N * lowest}$ are taken off.`]};
      }
    },
    {
      // Painted blocks
      id: 'g-paint', level: 2,
      make(r) {
        const cube = r.chance(0.5);
        const [a, b, c] = cube ? (n => [n, n, n])(r.int(3, 10)) : [r.int(3, 6), r.int(3, 7), r.int(4, 9)].sort((x, y) => x - y);
        const cnt = paintCounts(a, b, c);
        const k = r.pick(cube ? [0, 1, 2] : [0, 1, 2, 0]);
        const dims = `${a} \\times ${b} \\times ${c}`;
        const ask = {0: 'no paint at all', 1: 'exactly one painted face', 2: 'exactly two painted faces'}[k];
        const how = {
          0: `The unpainted cubes form the core $(${a} - 2)(${b} - 2)(${c} - 2) = ${(a - 2) * (b - 2) * (c - 2)}$.`,
          1: cube ? `Each face has an inner $${a - 2} \\times ${a - 2}$ square of such cubes: $6 \\times ${(a - 2) ** 2} = ${cnt[1]}$.`
            : `Each face loses its outer ring: $2[(${a} - 2)(${b} - 2) + (${b} - 2)(${c} - 2) + (${c} - 2)(${a} - 2)] = ${cnt[1]}$.`,
          2: cube ? `Each of the $12$ edges has $${a} - 2 = ${a - 2}$ cubes that are not corners: $12 \\times ${a - 2} = ${cnt[2]}$.`
            : `The edges, without their corners, have $4(${a} - 2) + 4(${b} - 2) + 4(${c} - 2) = ${cnt[2]}$ cubes.`
        }[k];
        return {calc: false,
          prompt: `A $${dims}$ ${cube ? 'cube' : 'block'} is painted on the outside and cut into $${a * b * c}$ unit cubes. How many unit cubes have ${ask}?`,
          answer: {type: 'number', value: cnt[k]},
          hint: {0: 'Peel one layer off every side.', 1: 'One painted face: on a face, but not on an edge.', 2: 'Two painted faces: on an edge, but not at a corner.'}[k],
          solution: [how, `Check: $8 + ${cnt[2]} + ${cnt[1]} + ${cnt[0]} = ${a * b * c}$, so the answer is $${cnt[k]}$.`]};
      }
    },
    {
      // Cylinders, cones and spheres in terms of π
      id: 'g-round', level: 2,
      make(r) {
        const kind = r.pick(['cyl', 'cone', 'sphere', 'melt']);
        if (kind === 'cyl') {
          const rr = r.int(2, 9), h = r.int(2, 12), ask = r.pick(['V', 'S']);
          const v = ask === 'V' ? rr * rr * h : 2 * rr * rr + 2 * rr * h;
          return {calc: false,
            prompt: `A closed cylinder has radius $${rr}$ and height $${h}$. Find its ${ask === 'V' ? 'volume' : 'total surface area'}, in terms of $\\pi$.`,
            answer: {type: 'expr', value: `${v}pi`, vars: []},
            hint: ask === 'V' ? 'Base area times height.' : 'Two circular ends plus the curved surface, which unrolls into a rectangle.',
            solution: ask === 'V' ? [`$V = \\pi r^2 h = \\pi \\times ${rr * rr} \\times ${h} = ${v}\\pi$.`]
              : [`Ends: $2\\pi \\times ${rr}^2 = ${2 * rr * rr}\\pi$. Curved: $2\\pi \\times ${rr} \\times ${h} = ${2 * rr * h}\\pi$.`, `Total: $${v}\\pi$.`]};
        }
        if (kind === 'cone') {
          const [p, q, s] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20], [20, 21, 29]]);
          const [rr, h] = r.chance(0.5) ? [p, q] : [q, p];
          const ask = r.pick(['V', 'C']);
          const V = piq(rr * rr * h, 3), C = piq(rr * s);
          return {calc: false,
            prompt: `A cone has base radius $${rr}$ and slant height $${s}$. Find its ${ask === 'V' ? 'volume' : 'curved surface area'}, in terms of $\\pi$.`,
            answer: {type: 'expr', value: ask === 'V' ? V.plain : C.plain, vars: []},
            hint: ask === 'V' ? 'The volume needs the perpendicular height. Use Pythagoras with the slant height.' : 'The curved surface of a cone is $\\pi r l$.',
            solution: ask === 'V' ? [`$h = \\sqrt{${s}^2 - ${rr}^2} = ${h}$.`, `$V = \\frac{1}{3}\\pi \\times ${rr}^2 \\times ${h} = ${V.tex}$.`]
              : [`Curved surface $= \\pi r l = \\pi \\times ${rr} \\times ${s} = ${C.tex}$.`]};
        }
        if (kind === 'sphere') {
          const rr = r.int(1, 12), ask = r.pick(['V', 'S']);
          const V = piq(4 * rr ** 3, 3), S = piq(4 * rr * rr);
          return {calc: false,
            prompt: `Find the ${ask === 'V' ? 'volume' : 'surface area'} of a sphere of ${r.chance(0.5) ? `radius $${rr}$` : `diameter $${2 * rr}$`}, in terms of $\\pi$.`,
            answer: {type: 'expr', value: ask === 'V' ? V.plain : S.plain, vars: []},
            hint: ask === 'V' ? '$V = \\frac{4}{3}\\pi r^3$.' : '$S = 4\\pi r^2$.',
            solution: [ask === 'V' ? `$\\frac{4}{3}\\pi \\times ${rr}^3 = ${V.tex}$.` : `$4\\pi \\times ${rr}^2 = ${S.tex}$.`]};
        }
        // a sphere melted into a cylinder or cone of integer height
        let R0, rc, h, into;
        for (let i = 0; i < 60; i++) {
          R0 = r.int(2, 9); rc = r.int(2, 9); into = r.pick(['cylinder', 'cone']);
          const num = (into === 'cylinder' ? 4 : 12) * R0 ** 3, den = 3 * rc * rc;
          if (num % den === 0) { h = num / den; break; }
        }
        if (!h) { R0 = 3; rc = 6; into = 'cylinder'; h = 1; }
        return {calc: false,
          prompt: `A solid sphere of radius $${R0}$ is melted and recast as a solid ${into} with base radius $${rc}$. Find the height of the ${into}.`,
          answer: {type: 'number', value: h},
          hint: 'The volume is unchanged. Set the two volume formulas equal.',
          solution: [`Sphere: $\\frac{4}{3}\\pi \\times ${R0}^3 = ${piq(4 * R0 ** 3, 3).tex}$.`,
            into === 'cylinder' ? `Cylinder: $\\pi \\times ${rc}^2 \\times h = ${rc * rc}\\pi h$.` : `Cone: $\\frac{1}{3}\\pi \\times ${rc}^2 \\times h = ${piq(rc * rc, 3).tex.replace('\\pi', '\\pi h')}$.`,
            `Solving gives $h = ${h}$.`]};
      }
    },
    {
      // Similar solids: k, k², k³
      id: 'g-similar', level: 2,
      make(r) {
        const [p, q] = r.pick([[1, 2], [2, 3], [3, 4], [1, 3], [2, 5], [3, 5], [4, 5], [1, 4]]);
        const unit = r.pick([['jugs', 'ml'], ['statues', 'kg'], ['tins', 'g'], ['boxes', 'g']]);
        const kind = r.pick(['len', 'area', 'mass']);
        const m = r.int(1, 6);
        if (kind === 'len') {
          const small = m * p ** 3, big = m * q ** 3;
          return {calc: false,
            prompt: `Two similar ${unit[0]} have heights $${p * 3}$ and $${q * 3}$. The smaller one has volume $${small}$. Find the volume of the larger one.`,
            answer: {type: 'number', value: big},
            hint: 'Find the length scale factor $k$; volumes scale by $k^3$.',
            solution: [`$k = \\frac{${q * 3}}{${p * 3}} = \\frac{${q}}{${p}}$, so volumes scale by $\\frac{${q ** 3}}{${p ** 3}}$.`, `$${small} \\times \\frac{${q ** 3}}{${p ** 3}} = ${big}$.`]};
        }
        if (kind === 'area') {
          const small = m * p ** 3, big = m * q ** 3;
          return {calc: false,
            prompt: `Two similar ${unit[0]} have surface areas in the ratio $${p * p} : ${q * q}$. The smaller has volume $${small}$. Find the volume of the larger.`,
            answer: {type: 'number', value: big},
            hint: 'Areas scale by $k^2$, so take a square root to find $k$, then cube it.',
            solution: [`$k^2 = \\frac{${q * q}}{${p * p}}$ gives $k = \\frac{${q}}{${p}}$.`, `The volume is $${small} \\times \\left(\\frac{${q}}{${p}}\\right)^3 = ${big}$.`]};
        }
        const sm = m * p * p, bg = m * q * q, wS = r.int(1, 4) * p ** 3, wB = wS / p ** 3 * q ** 3;
        return {calc: false,
          prompt: `Two similar solid ${unit[0]} are made of the same material. Their surface areas are $${sm}$ and $${bg}$. The smaller weighs $${wS}$ ${unit[1]}. How much does the larger weigh?`,
          answer: {type: 'number', value: wB},
          hint: 'Weight is proportional to volume. Get $k$ from the areas.',
          solution: [`$k^2 = \\frac{${bg}}{${sm}} = \\frac{${q * q}}{${p * p}}$, so $k = \\frac{${q}}{${p}}$.`, `Weight scales like volume, by $k^3$: $${wS} \\times \\frac{${q ** 3}}{${p ** 3}} = ${wB}$.`]};
      }
    },
    {
      // Shortest route on the surface of a box between opposite corners
      id: 'g-ant', level: 3,
      make(r) {
        const [a, b, c] = [r.int(1, 9), r.int(1, 9), r.int(2, 15)];
        const opts = [[a + b, c, `(${a} + ${b})^2 + ${c}^2`], [b + c, a, `(${b} + ${c})^2 + ${a}^2`], [c + a, b, `(${c} + ${a})^2 + ${b}^2`]]
          .map(([u, v, t]) => ({N: u * u + v * v, t}));
        opts.sort((x, y) => x.N - y.N);
        const best = opts[0], rt = root(best.N);
        const bug = r.pick(['An ant', 'A spider', 'A beetle', 'A ladybird']);
        return {calc: false,
          prompt: `${bug} walks on the surface of a closed box measuring $${a} \\times ${b} \\times ${c}$, from one corner to the opposite corner. How long is the shortest possible route?`,
          answer: {type: 'expr', value: rt.plain, vars: []},
          hint: 'Unfold two faces into a rectangle and draw a straight line. Try all three ways of pairing the edges.',
          solution: [`The three unfoldings give $\\sqrt{${opts[0].t}}$, $\\sqrt{${opts[1].t}}$ and $\\sqrt{${opts[2].t}}$, that is $\\sqrt{${opts[0].N}}$, $\\sqrt{${opts[1].N}}$, $\\sqrt{${opts[2].N}}$.`,
            `The shortest is $\\sqrt{${best.N}}${rt.tex === `\\sqrt{${best.N}}` ? '' : ` = ${rt.tex}`}$.`]};
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Pythagoras in three dimensions',
        layout: 'split',
        figure: {view: [-1.2, 7, -1, 9.2], equal: true},
        beats: [
          {say: 'Solid geometry in contests is mostly flat geometry in disguise. Here is a box, four wide, four deep and seven tall.',
            do: [{title: '3D geometry'}, {draw: boxItems(V1.a, V1.b, V1.c)},
              {draw: [lbl([2, 0], '$4$', 's'), lbl(r3mid(V1P(1, 0, 0), V1P(1, 1, 0)), '$4$', 'se'), lbl([0, 3.5], '$7$', 'w')]}]},
          {say: 'How long is the space diagonal, from a bottom corner to the opposite top corner? First cross the floor of the box.',
            do: [{draw: {seg: [V1P(0, 0, 0), V1P(1, 1, 0)], id: 'fd', color: 'orange', dashed: true}}, {math: '\\text{floor: } \\sqrt{4^2 + 4^2} = \\sqrt{32}', id: 'd1'}]},
          {say: 'That floor diagonal is horizontal, and the edge of seven goes straight up. They meet at a right angle, so use Pythagoras again.',
            do: [{draw: [{seg: [V1P(1, 1, 0), V1P(1, 1, 1)], color: 'orange'}, {seg: [V1P(0, 0, 0), V1P(1, 1, 1)], id: 'sd', color: 'pink'}]},
              {math: 'd^2 = 32 + 7^2 = 81', id: 'd2'}]},
          {say: 'The space diagonal is nine. In general it is the square root of a squared plus b squared plus c squared.',
            do: [{math: 'd = \\sqrt{a^2 + b^2 + c^2} = 9', id: 'd3'}, {box: 'd3'}]},
          {say: 'Remember the volume is a times b times c, and the surface area is twice the sum of the three different face areas.',
            do: [{math: 'V = abc, \\quad S = 2(ab + bc + ca)', id: 'd4'}]}
        ]
      },
      {
        chapter: 'Painted cubes',
        layout: 'split',
        figure: {view: [-0.8, 6.4, -0.8, 6.2], equal: true},
        beats: [
          {say: 'A four by four by four cube is painted and cut into sixty four little cubes. How many little cubes have three, two, one or no painted faces?',
            do: [{title: 'Painted cubes'},
              {draw: [{poly: [P4([0, 0, 0]), P4([4, 0, 0]), P4([4, 0, 4]), P4([0, 0, 4])], color: 'blue', fill: true},
                {poly: [P4([4, 0, 0]), P4([4, 4, 0]), P4([4, 4, 4]), P4([4, 0, 4])], color: 'blue', fill: true},
                {poly: [P4([0, 0, 4]), P4([4, 0, 4]), P4([4, 4, 4]), P4([0, 4, 4])], color: 'blue', fill: true},
                gridZig('front', true), gridZig('front', false), gridZig('right', true), gridZig('right', false), gridZig('top', true), gridZig('top', false)]}]},
          {say: 'Sort the cubes by position. The eight corner cubes have three painted faces.',
            do: [{draw: [{poly: cellPoly('front', 3, 3), color: 'yellow', fill: true}, {poly: cellPoly('right', 0, 3), color: 'yellow', fill: true}, {poly: cellPoly('top', 3, 0), color: 'yellow', fill: true}]},
              {math: '\\text{three faces: } 8', id: 'p1'}]},
          {say: 'Along each of the twelve edges, the cubes between the corners have two painted faces. There are four minus two of them on each edge.',
            do: [{draw: [{poly: cellPoly('front', 1, 3), color: 'pink', fill: true}, {poly: cellPoly('front', 2, 3), color: 'pink', fill: true},
              {poly: cellPoly('top', 1, 0), color: 'pink', fill: true}, {poly: cellPoly('top', 2, 0), color: 'pink', fill: true}]},
              {math: '\\text{two faces: } 12 \\times 2 = 24', id: 'p2'}]},
          {say: 'In the middle of each face sits a two by two square of cubes with just one painted face.',
            do: [{draw: [1, 2].flatMap(i => [1, 2].map(j => ({poly: cellPoly('front', i, j), color: 'green', fill: true})))},
              {math: '\\text{one face: } 6 \\times 2^2 = 24', id: 'p3'}]},
          {say: 'And the hidden core, a two by two by two cube, has no paint. Check: eight plus twenty four plus twenty four plus eight is sixty four.',
            do: [{math: '\\text{none: } 2^3 = 8', id: 'p4'}, {math: '8 + 24 + 24 + 8 = 64 \\;\\checkmark', id: 'p5'}, {box: 'p5'}]},
          {say: 'For an n cube the pattern is eight, twelve times n minus two, six times n minus two squared, and n minus two cubed.',
            do: [{clear: 'board'}, {math: '8, \\;\\; 12(n - 2), \\;\\; 6(n - 2)^2, \\;\\; (n - 2)^3', id: 'p6'}, {box: 'p6'}]}
        ]
      },
      {
        chapter: 'Unfold to find the shortest path',
        layout: 'split',
        figure: {view: [-0.8, 5.6, -0.8, 5.2], equal: true},
        beats: [
          {say: 'An ant on a box four wide, two deep and one tall walks from a bottom front corner to the opposite top back corner.',
            do: [{title: 'Shortest paths on a box'}, {draw: boxItems(ANT.a, ANT.b, ANT.c)},
              {draw: [pt('A', AV(0, 0, 0), 'sw', 'yellow'), pt('B', AV(1, 1, 1), 'ne', 'yellow')]}]},
          {say: 'It cannot go through the box. It must cross two faces, say the front and then the top. Its best route bends at the top front edge.',
            do: [{draw: {seg: [AV(0, 0, 0), pr([4 / 3, 0, 1]), AV(1, 1, 1)], color: 'pink'}}]},
          {say: 'Unfold the top face so it lies flat above the front face. Together they make a rectangle four wide and three tall.',
            do: [{clear: 'figure'}, {draw: [{rect: [[0, 0], 4, 1], color: 'blue', fill: true}, {rect: [[0, 1], 4, 2], color: 'green', fill: true},
              pt('A', [0, 0], 'sw', 'yellow'), pt('B', [4, 3], 'ne', 'yellow'), lbl([2, 0], '$4$', 's'), lbl([4, 0.5], '$1$', 'e'), lbl([4, 2], '$2$', 'e')]}]},
          {say: 'On a flat rectangle the shortest path is a straight line. Its length is the square root of four squared plus three squared, which is five.',
            do: [{draw: {seg: [[0, 0], [4, 3]], color: 'pink'}}, {math: '\\sqrt{4^2 + (1 + 2)^2} = 5', id: 'a1'}, {box: 'a1'}]},
          {say: 'Always compare the other unfoldings. They give root twenty nine and root thirty seven, both longer. The best one keeps the longest edge on its own.',
            do: [{math: '\\sqrt{5^2 + 2^2} = \\sqrt{29}, \\quad \\sqrt{6^2 + 1^2} = \\sqrt{37}', id: 'a2'}]},
          {say: 'Your turn. A box measures two by three by twelve. How far is it from corner to opposite corner along the surface?',
            do: [{try: 'Box $2 \\times 3 \\times 12$: shortest surface path between opposite corners?', seconds: 8}]},
          {say: 'Keep the twelve on its own. Two plus three is five, and five, twelve, thirteen is a Pythagorean triple.',
            do: [{answer: '$\\sqrt{5^2 + 12^2} = 13$'}]}
        ]
      },
      {
        chapter: 'Cylinders, cones and spheres',
        layout: 'split',
        figure: {view: [-3.4, 3.4, -1.4, 7.6], equal: true},
        beats: [
          {say: 'A cylinder has volume pi r squared h. Its curved surface unrolls into a rectangle, two pi r wide and h tall.',
            do: [{title: 'Round solids'}, {draw: cylinderItems(0, 2.4, 6)}, {math: 'V = \\pi r^2 h, \\quad \\text{curved } 2\\pi r h', id: 'c1'}]},
          {say: 'A cone in the same cylinder holds exactly a third as much. Its curved surface is pi r l, where l is the slant height.',
            do: [{draw: coneItems(0, 2.4, 6)}, {math: 'V = \\tfrac{1}{3}\\pi r^2 h, \\quad \\text{curved } \\pi r l', id: 'c2'}]},
          {say: 'Example. A cone has radius five and slant height thirteen. The height is twelve, by Pythagoras, so the volume is one hundred pi.',
            do: [{math: 'h = \\sqrt{13^2 - 5^2} = 12', id: 'c3'}, {math: 'V = \\tfrac{1}{3}\\pi \\times 25 \\times 12 = 100\\pi', id: 'c4'}, {box: 'c4'}]},
          {say: 'A sphere has volume four thirds pi r cubed, and surface area four pi r squared.',
            do: [{clear: 'all'}, {draw: [{poly: [[-2.4, 0.6], [2.4, 0.6], [2.4, 5.4], [-2.4, 5.4]], color: 'muted', dashed: true}, ...sphereItems([0, 3], 2.4)]},
              {math: 'V = \\tfrac{4}{3}\\pi r^3, \\quad S = 4\\pi r^2', id: 'c5'}]},
          {say: 'Archimedes was proudest of this. A sphere fills exactly two thirds of its snug cylinder, so cone, sphere and cylinder are in the ratio one to two to three.',
            do: [{math: '\\text{cone} : \\text{sphere} : \\text{cylinder} = 1 : 2 : 3', id: 'c6'}, {box: 'c6'}]}
        ]
      },
      {
        chapter: 'Similar solids',
        layout: 'split',
        figure: {view: [-0.8, 6.4, -0.8, 5.6], equal: true},
        beats: [
          {say: 'Double every length of a cube. Each face becomes four times as big, and the volume becomes eight times as big.',
            do: [{title: 'Similar solids'}, {draw: boxItems(1.2, 1.2, 1.2, {color: 'green'})}, {draw: boxItems(2.4, 2.4, 2.4, {o: [2.4, 0, 0]})},
              {math: '\\text{area} \\times 2^2 = 4, \\quad \\text{volume} \\times 2^3 = 8', id: 's1'}]},
          {say: 'In general, scale lengths by k, and areas scale by k squared, volumes by k cubed.',
            do: [{math: k3tex(), id: 's2'}, {box: 's2'}]},
          {say: 'Example. A cone of volume eighty one is cut parallel to its base, a third of the way down from the tip. The little cone on top is similar, with k one third.',
            do: [{clear: 'all'}, {draw: [...coneItems(2.8, 2.4, 4.8), {poly: ell(2.8, 3.2, 0.8, 0, 360, 24), color: 'yellow'}]},
              {math: '\\text{top: } \\left(\\tfrac{1}{3}\\right)^3 \\times 81 = 3', id: 's3'}]},
          {say: 'So the bottom piece, the frustum, has volume eighty one minus three, which is seventy eight.',
            do: [{math: '\\text{frustum} = 81 - 3 = 78', id: 's4'}, {box: 's4'}]},
          {say: 'Your turn. Two similar jugs have heights six and nine. The small one holds sixteen cups. How much does the big one hold?',
            do: [{try: 'Similar jugs, heights $6$ and $9$. Small holds $16$. Big?', seconds: 8}]},
          {say: 'The scale factor is three halves. Cube it to get twenty seven eighths, and sixteen times that is fifty four cups.',
            do: [{answer: '$16 \\times \\frac{27}{8} = 54$'}]}
        ]
      },
      {
        chapter: 'Euler\'s formula',
        layout: 'split',
        figure: {view: [-0.6, 5.4, -0.8, 4.6], equal: true},
        beats: [
          {say: 'Count the vertices, edges and faces of a cube: eight, twelve and six. Eight minus twelve plus six is two.',
            do: [{title: 'Euler\'s formula'}, {draw: boxItems(3, 3, 3)}, {math: '\\text{cube: } 8 - 12 + 6 = 2', id: 'e1'}]},
          {say: 'A square based pyramid has five vertices, eight edges and five faces. Again, the answer is two.',
            do: [{clear: 'figure'}, {draw: [
              {seg: [pr([0, 3, 0]), pr([0, 0, 0])], color: 'muted', dashed: true}, {seg: [pr([0, 3, 0]), pr([3, 3, 0])], color: 'muted', dashed: true},
              {seg: [pr([0, 3, 0]), pr([1.5, 1.5, 3.4])], color: 'muted', dashed: true},
              {poly: [pr([0, 0, 0]), pr([3, 0, 0]), pr([1.5, 1.5, 3.4])], color: 'blue', fill: true},
              {poly: [pr([3, 0, 0]), pr([3, 3, 0]), pr([1.5, 1.5, 3.4])], color: 'blue', fill: true}]},
              {math: '\\text{pyramid: } 5 - 8 + 5 = 2', id: 'e2'}]},
          {say: 'This always happens for a convex polyhedron. It is Euler\'s formula: vertices minus edges plus faces equals two.',
            do: [{math: 'V - E + F = 2', id: 'e3'}, {box: 'e3'}]},
          {say: 'A football has twelve pentagons and twenty hexagons. That is one hundred and eighty face sides, and each edge is shared by two faces, so ninety edges.',
            do: [{clear: 'board'}, {math: 'F = 32, \\quad E = \\tfrac{60 + 120}{2} = 90', id: 'e4'}]},
          {say: 'Three faces meet at each vertex, so there are one hundred and eighty over three, sixty vertices. And sixty minus ninety plus thirty two is two.',
            do: [{math: 'V = \\tfrac{180}{3} = 60, \\quad 60 - 90 + 32 = 2', id: 'e5'}, {box: 'e5'}]}
        ]
      },
      {
        chapter: 'Traps and recap',
        layout: 'board',
        beats: [
          {say: 'Three traps. Edge cubes of a painted cube exclude the corners. The volume of a cone uses the height, not the slant height. And doubling lengths multiplies volume by eight.',
            do: [{title: 'Traps'}, {list: ['Edges: $n - 2$ cubes each, not $n$', 'Cone volume: perpendicular height', 'Lengths $\\times 2$ means volume $\\times 8$']}]},
          {say: 'To recap. Space diagonals are Pythagoras twice. Paths on a surface are straight lines on a net.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['$d = \\sqrt{a^2 + b^2 + c^2}$', 'Unfold, then draw a straight line']}]},
          {say: 'Know the round solid formulas, scale by k, k squared and k cubed, and check counts with Euler. Now try the practice questions.',
            do: [{list: ['$\\pi r^2 h$, $\\frac{1}{3}\\pi r^2 h$, $\\frac{4}{3}\\pi r^3$', '$V - E + F = 2$']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};

function k3tex() { return '\\text{length} \\times k, \\;\\; \\text{area} \\times k^2, \\;\\; \\text{volume} \\times k^3'; }
