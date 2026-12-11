// Areas, circles & composite shapes: base × height and shared heights, trapezia and composite areas, sectors, arcs
// and shaded regions (exact answers in π and surds), Pick's theorem and the shoelace formula.
import {tex, plain, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const r3 = x => Math.round(x * 1000) / 1000;
const rad = d => (d * Math.PI) / 180;
const pt = (name, p, anchor, color = 'white') => ({point: p, label: `$${name}$`, anchor, color});
const lerp = (P, Q, t) => [r3(P[0] + t * (Q[0] - P[0])), r3(P[1] + t * (Q[1] - P[1]))];
/** Points on the circle (c, r) from angle a0 to a1 (degrees), n steps. */
const arcPts = (c, r, a0, a1, n = 18) => Array.from({length: n + 1}, (_, i) => {
  const a = rad(a0 + ((a1 - a0) * i) / n);
  return [r3(c[0] + r * Math.cos(a)), r3(c[1] + r * Math.sin(a))];
});
const sector = (c, r, a0, a1, n = 18) => [c, ...arcPts(c, r, a0, a1, n)];

/** Coefficient times π as TeX: 12\pi, \frac{5}{2}\pi, \pi. */
const piTex = (p, q = 1) => {
  const [a, b] = simplifyQ(p, q);
  if (a === 0) return '0';
  const s = a < 0 ? '-' : '';
  const A = Math.abs(a);
  return b === 1 ? `${s}${A === 1 ? '' : A}\\pi` : `${s}\\frac{${A === 1 ? '' : A}\\pi}{${b}}`;
};
/** The same as a plain expression: '12pi', '5pi/2'. */
const piPlain = (p, q = 1) => {
  const [a, b] = simplifyQ(p, q);
  const A = a === 1 ? '' : a === -1 ? '-' : a;
  return b === 1 ? `${A}pi` : `${A}pi/${b}`;
};
function simplifyQ(p, q) { const g = gcd(p, q) || 1; return q / g < 0 ? [-p / g, -q / g] : [p / g, q / g]; }

/** Twice the signed area (shoelace) and the boundary lattice-point count of a lattice polygon. */
function lattice(P) {
  let A2 = 0, B = 0;
  for (let i = 0; i < P.length; i++) {
    const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length];
    A2 += x1 * y2 - x2 * y1;
    B += gcd(Math.abs(x2 - x1), Math.abs(y2 - y1));
  }
  return {A2: Math.abs(A2), B, I: (Math.abs(A2) - B + 2) / 2};
}
const half = n => (n % 2 === 0 ? `${n / 2}` : `\\frac{${n}}{2}`);
const ptList = P => P.map(p => `(${p[0]}, ${p[1]})`).join(', ');

/** Dot-grid figure for a lattice polygon. */
function latticeFig(P, color = 'blue') {
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const x0 = Math.min(...xs) - 1, x1 = Math.max(...xs) + 1, y0 = Math.min(...ys) - 1, y1 = Math.max(...ys) + 1;
  const dots = [];
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) dots.push({point: [x, y], color: 'muted'});
  return {view: [x0 - 0.4, x1 + 0.4, y0 - 0.4, y1 + 0.4], equal: true, items: [...dots, {poly: P, color, fill: true}, ...P.map(p => ({point: p, color: 'yellow'}))]};
}

// Shaded-region figures (side 4 drawing units)
const SQ4 = [[0, 0], [4, 0], [4, 4], [0, 4]];
const LENS4 = [...arcPts([0, 0], 4, 0, 90), ...arcPts([4, 4], 4, 180, 270)];
/** Four petals of the flower in the square [-s, s]² (semicircles of radius s on each side, drawn inwards). */
function petals(s) {
  const C = {b: [0, -s], r: [s, 0], t: [0, s], l: [-s, 0]};
  return [
    [...arcPts(C.b, s, 90, 0, 10), ...arcPts(C.r, s, 270, 180, 10)],
    [...arcPts(C.r, s, 180, 90, 10), ...arcPts(C.t, s, 0, -90, 10)],
    [...arcPts(C.t, s, 270, 180, 10), ...arcPts(C.l, s, 90, 0, 10)],
    [...arcPts(C.l, s, 0, -90, 10), ...arcPts(C.b, s, 180, 90, 10)]
  ];
}
/** The curvy triangle between three touching circles of radius r centred at the corners of an equilateral triangle. */
function curvyTri(r) {
  const A = [-r, 0], B = [r, 0], C = [0, r3(r * Math.sqrt(3))];
  return {A, B, C, region: [...arcPts(A, r, 0, 60, 10), ...arcPts(C, r, 240, 300, 10), ...arcPts(B, r, 120, 180, 10)]};
}
const COINS = curvyTri(2);

// Video coordinates
const SQ = {view: [-4, 4, -4, 4], equal: true};
const BH = {B: [-3, -2], C: [3, -2], A1: [-1.6, 1.8], A2: [2.4, 1.8]};
const SH = {A: [-1.2, 2.6], B: [-3.2, -2.4], C: [3.2, -2.4]};
SH.D = lerp(SH.B, SH.C, 1 / 3); SH.E = lerp(SH.A, SH.D, 0.5);
const PICK = [[0, 0], [4, 0], [6, 3], [2, 5], [0, 3]];
const PICK_V = PICK.map(([x, y]) => [x - 3, y - 2.5]);
const PICK_IN = (() => {
  const out = [];
  const inside = (x, y) => { let c = false; for (let i = 0, j = PICK.length - 1; i < PICK.length; j = i++) { const [xi, yi] = PICK[i], [xj, yj] = PICK[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  const onEdge = (x, y) => PICK.some((p, i) => { const q = PICK[(i + 1) % PICK.length]; return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) === 0 && Math.min(p[0], q[0]) <= x && x <= Math.max(p[0], q[0]) && Math.min(p[1], q[1]) <= y && y <= Math.max(p[1], q[1]); });
  for (let x = 0; x <= 6; x++) for (let y = 0; y <= 5; y++) if (!onEdge(x, y) && inside(x, y)) out.push([x - 3, y - 2.5]);
  return out;
})();
const PICK_B = (() => {
  const out = [];
  PICK.forEach((p, i) => { const q = PICK[(i + 1) % PICK.length], g = gcd(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])); for (let k = 0; k < g; k++) out.push([p[0] + ((q[0] - p[0]) * k) / g - 3, p[1] + ((q[1] - p[1]) * k) / g - 2.5]); });
  return out;
})();

export default {
  id: 'ge-areas',
  title: 'Areas, circles & composite shapes',
  unit: 'geometry',
  tier: 'contest',
  requires: ['ge-similarity'],
  contests: ['UKMT Intermediate', 'AMC 10', 'Kangaroo', 'AMC 12'],
  summary: 'Find areas by base and height, shared heights and ratios, sectors and shaded regions, Pick\'s theorem and the shoelace formula, giving exact answers.',

  learn: {
    intro: 'Contest area problems rarely want a formula plugged in. They want you to see that two triangles share a height, that a shaded shape is a sector minus a triangle, or that a lattice polygon can be measured by counting dots. Answers are exact: $8\\pi - 16$, not $9.13$.',
    sections: [
      {
        title: 'Triangles: base, height and shared heights',
        body: [
          'The area of a triangle is $\\frac{1}{2} \\times \\text{base} \\times \\text{height}$, where the height is the perpendicular distance from the opposite corner to the line of the base. Slide the top corner along a line parallel to the base and the area does not change.',
          '**Shared heights.** Triangles with the same apex and bases on the same line have the same height, so their areas are in the ratio of their bases. If $D$ is on $BC$ with $BD : DC = 1 : 2$, then $[ABD] : [ADC] = 1 : 2$. In particular a median cuts a triangle into two halves.',
          'As an aside, two sides $a$, $b$ and the angle $C$ between them give area $\\frac{1}{2}ab\\sin C$; this is the same formula, with height $b \\sin C$.'
        ],
        formula: '[ABD] : [ADC] = BD : DC',
        tip: 'Square brackets $[ABC]$ mean "the area of $ABC$". Write the areas you know on the diagram and chase ratios, just as you chase angles.'
      },
      {
        title: 'Trapezia and composite shapes',
        body: [
          'A trapezium with parallel sides $a$ and $b$ at distance $h$ has area $\\frac{1}{2}(a + b)h$: two copies, one turned round, make a parallelogram with base $a + b$.',
          'For a composite shape, either **add** pieces you can measure or **subtract** pieces from a simple shape that contains it. In a rectangle, a point $P$ joined to the four corners makes four triangles; the two on opposite sides always add up to half the rectangle.',
          'Inside a parallelogram, any triangle with one side of the parallelogram as its base and its apex on the opposite side has exactly half the area.'
        ],
        formula: '\\text{trapezium} = \\tfrac{1}{2}(a + b)h'
      },
      {
        title: 'Circles, sectors and arcs',
        body: [
          'A circle of radius $r$ has area $\\pi r^2$ and circumference $2\\pi r$. A sector with angle $\\theta$ is the fraction $\\frac{\\theta}{360}$ of the circle, for both its area and its arc length.',
          'A **segment** (between a chord and its arc) is a sector minus a triangle. With a $90^\\circ$ angle at the centre it is $\\frac{\\pi r^2}{4} - \\frac{r^2}{2}$.',
          'Classic shaded regions: the **lens** where two quarter circles overlap in a square of side $s$ is two segments, $\\left(\\frac{\\pi}{2} - 1\\right)s^2$; the region between three touching coins of radius $r$ is an equilateral triangle minus three $60^\\circ$ sectors, $\\sqrt{3}\\,r^2 - \\frac{\\pi r^2}{2}$.'
        ],
        formula: '\\text{sector} = \\frac{\\theta}{360} \\pi r^2, \\quad \\text{arc} = \\frac{\\theta}{360} \\cdot 2\\pi r',
        tip: 'Type exact answers with pi and sqrt, such as 8pi - 16 or 4sqrt(3) - 2pi.'
      },
      {
        title: 'Pick\'s theorem',
        body: [
          'A **lattice polygon** has all its corners at points with whole-number coordinates. If it has $I$ lattice points strictly inside and $B$ on its boundary, then its area is $I + \\frac{B}{2} - 1$.',
          'On a segment from $(x_1, y_1)$ to $(x_2, y_2)$ there are $\\gcd(|x_2 - x_1|, |y_2 - y_1|) + 1$ lattice points, counting both ends. This lets you find $B$ without a diagram, and then Pick\'s theorem run backwards counts interior points.'
        ],
        formula: 'A = I + \\frac{B}{2} - 1'
      },
      {
        title: 'The shoelace formula',
        body: [
          'For a polygon with vertices $(x_1, y_1), \\dots, (x_n, y_n)$ listed in order round the boundary, the area is half the absolute value of $\\sum (x_i y_{i+1} - x_{i+1} y_i)$, wrapping round from the last vertex to the first.',
          'For a triangle: $\\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|$. It works for any simple polygon, convex or not, as long as the vertices go round in order.'
        ],
        formula: 'A = \\tfrac{1}{2}\\left|\\textstyle\\sum (x_i y_{i+1} - x_{i+1} y_i)\\right|'
      }
    ],
    keyFacts: [
      {label: 'Triangle', tex: '\\tfrac{1}{2} \\times \\text{base} \\times \\text{height} = \\tfrac{1}{2}ab\\sin C'},
      {label: 'Same height: areas in the ratio of the bases', tex: '[ABD] : [ADC] = BD : DC'},
      {label: 'Trapezium', tex: '\\tfrac{1}{2}(a + b)h'},
      {label: 'Sector and arc', tex: '\\tfrac{\\theta}{360}\\pi r^2, \\quad \\tfrac{\\theta}{360} \\cdot 2\\pi r'},
      {label: 'Pick\'s theorem', tex: 'A = I + \\tfrac{B}{2} - 1'},
      {label: 'Shoelace', tex: 'A = \\tfrac{1}{2}\\left|\\textstyle\\sum (x_i y_{i+1} - x_{i+1} y_i)\\right|'}
    ]
  },

  examples: [
    {
      title: 'Chasing area ratios',
      level: 2,
      question: 'Triangle $ABC$ has area $60$. $D$ lies on $BC$ with $BD : DC = 1 : 2$, and $E$ is the midpoint of $AD$. Find the area of triangle $BED$.',
      steps: [
        {text: 'Triangles $ABD$ and $ADC$ share the apex $A$ and have bases on $BC$, so they have the same height and their areas are in the ratio $BD : DC = 1 : 2$.', tex: '[ABD] = \\tfrac{1}{3} \\times 60 = 20'},
        {text: 'Now look from $B$: triangles $BAE$ and $BED$ share the apex $B$ and have bases $AE$ and $ED$ on the same line $AD$. These are equal, so the areas are equal.', tex: '[BED] = \\tfrac{1}{2} \\times 20 = 10'}
      ],
      answer: '$[BED] = 10$'
    },
    {
      title: 'The lens',
      level: 2,
      question: 'A square has side $4$. Quarter circles of radius $4$ are drawn inside it, centred at two opposite corners. Find the area of the region inside both quarter circles.',
      steps: [
        {text: 'The diagonal joining the other two corners cuts the lens into two equal pieces, each a segment of one of the circles.'},
        {text: 'Each segment is a quarter circle minus a right triangle with legs $4$ and $4$.', tex: '\\tfrac{1}{4}\\pi \\times 4^2 - \\tfrac{1}{2} \\times 4 \\times 4 = 4\\pi - 8'},
        {text: 'The lens is two such segments.', tex: '2(4\\pi - 8) = 8\\pi - 16'}
      ],
      answer: '$8\\pi - 16$'
    },
    {
      title: 'Counting dots',
      level: 1,
      question: 'A lattice polygon has $7$ lattice points strictly inside it and $10$ on its boundary. What is its area?',
      steps: [
        {text: 'Pick\'s theorem gives the area of any lattice polygon from these two counts.', tex: 'A = I + \\tfrac{B}{2} - 1'},
        {text: 'Substitute $I = 7$ and $B = 10$.', tex: 'A = 7 + 5 - 1 = 11'}
      ],
      answer: '$11$'
    },
    {
      title: 'The shoelace formula',
      level: 3,
      question: 'Find the area of the triangle with vertices $(1, 2)$, $(7, 4)$ and $(3, 9)$.',
      steps: [
        {text: 'The shoelace formula needs only the coordinates in order round the triangle. Multiply each $x$ by the difference of the other two $y$s, cycling round.', tex: '1(4 - 9) + 7(9 - 2) + 3(2 - 4) = -5 + 49 - 6 = 38'},
        {text: 'Take half the absolute value.', tex: 'A = \\tfrac{1}{2} \\times 38 = 19'},
        {text: 'Check by boxing: the $6 \\times 7$ rectangle around it has area $42$, minus three right triangles of areas $6$, $10$ and $7$, leaves $19$.'}
      ],
      answer: '$19$'
    }
  ],

  mistakes: [
    {
      wrong: 'A triangle has sides $5$, $5$ and $6$, so its area is $\\frac{1}{2} \\times 6 \\times 5 = 15$.',
      right: 'The height to the base $6$ is $\\sqrt{5^2 - 3^2} = 4$, so the area is $\\frac{1}{2} \\times 6 \\times 4 = 12$.',
      why: 'The height must be perpendicular to the base. A slanted side is only the height when the triangle has a right angle there.'
    },
    {
      wrong: 'A $90^\\circ$ sector of radius $6$ has perimeter $\\frac{1}{4} \\times 2\\pi \\times 6 = 3\\pi$.',
      right: 'The perimeter is the arc plus two radii: $3\\pi + 12$.',
      why: 'The boundary of a sector is not just its arc. Read the question: perimeter, arc length or area are three different things.'
    },
    {
      wrong: 'Pick\'s theorem with $B$ = the number of vertices: a triangle with corners $(0, 0)$, $(4, 0)$, $(0, 4)$ has $B = 3$.',
      right: 'Count every lattice point on the edges: $B = 4 + 4 + 4 = 12$, and then $I = 8 - 6 + 1 = 3$.',
      why: 'Each edge carries $\\gcd(\\Delta x, \\Delta y)$ lattice points besides its starting corner, not just its ends.'
    },
    {
      wrong: 'Shoelace with the vertices of a quadrilateral taken in the order $A, C, B, D$.',
      right: 'List the vertices in order round the boundary, $A, B, C, D$, and take half the absolute value of the sum.',
      why: 'Out of order, the path crosses itself and the formula subtracts part of the area from the rest.'
    }
  ],

  questions: [
    {
      id: 'q-trap', level: 1, calc: false,
      prompt: 'A trapezium has parallel sides of length $7$ and $13$, which are $6$ apart. Find its area.',
      figure: {view: [-0.8, 13.8, -1.4, 7.2], equal: true, items: [
        {poly: [[0, 0], [13, 0], [9.5, 6], [2.5, 6]], color: 'blue', fill: true}, {seg: [[2.5, 6], [2.5, 0]], color: 'muted', dashed: true},
        {label: [6.5, 0], text: '$13$', anchor: 's'}, {label: [6, 6], text: '$7$', anchor: 'n'}, {label: [2.5, 3], text: '$6$', anchor: 'e'}]},
      answer: {type: 'number', value: 60},
      hint: 'Average the parallel sides, then multiply by the distance between them.',
      solution: ['Area $= \\frac{1}{2}(a + b)h = \\frac{1}{2}(7 + 13) \\times 6$.', '$= 10 \\times 6 = 60$.']
    },
    {
      id: 'q-rect-apex', level: 1, calc: false,
      prompt: 'A rectangle $ABCD$ is $8$ wide and $5$ tall. $P$ is any point on the top side $CD$. What is the area of triangle $ABP$?',
      figure: {view: [-0.8, 8.8, -0.9, 5.9], equal: true, items: [
        {poly: [[0, 0], [8, 0], [8, 5], [0, 5]], color: 'white'}, {poly: [[0, 0], [8, 0], [5.6, 5]], color: 'blue', fill: true},
        pt('A', [0, 0], 'sw'), pt('B', [8, 0], 'se'), pt('C', [8, 5], 'ne'), pt('D', [0, 5], 'nw'), pt('P', [5.6, 5], 'n')]},
      answer: {type: 'number', value: 20},
      hint: 'Wherever $P$ is, what is the height of triangle $ABP$ above the base $AB$?',
      solution: ['The base is $AB = 8$ and the height is the distance from $P$ to $AB$, which is always $5$.', 'Area $= \\frac{1}{2} \\times 8 \\times 5 = 20$: half the rectangle, wherever $P$ is.']
    },
    {
      id: 'q-sector', level: 1, calc: false,
      prompt: 'Find the area of a sector of a circle with radius $6$ and angle $120^\\circ$. Give your answer in terms of $\\pi$.',
      figure: {view: [-4, 7, -1.2, 6.6], equal: true, items: [
        {poly: sector([0, 0], 6, 0, 120), color: 'blue', fill: true}, {label: [3, 0], text: '$6$', anchor: 's'},
        {angle: [[6, 0], [0, 0], [-3, 5.196]], label: '$120^\\circ$', color: 'yellow'}]},
      answer: {type: 'expr', value: '12pi', vars: []},
      hint: 'What fraction of a full turn is $120^\\circ$?',
      solution: ['The sector is $\\frac{120}{360} = \\frac{1}{3}$ of the circle.', 'Area $= \\frac{1}{3} \\times \\pi \\times 6^2 = 12\\pi$.']
    },
    {
      id: 'q-sector-perim', level: 1, calc: false,
      prompt: 'A sector of a circle has radius $8$ and angle $45^\\circ$. Find its perimeter, in terms of $\\pi$.',
      answer: {type: 'expr', value: '16 + 2pi', vars: []},
      hint: 'The perimeter is the arc plus the two straight edges.',
      solution: ['The arc is $\\frac{45}{360} \\times 2\\pi \\times 8 = \\frac{1}{8} \\times 16\\pi = 2\\pi$.', 'The perimeter is $8 + 8 + 2\\pi = 16 + 2\\pi$.']
    },
    {
      id: 'q-square-circle', level: 1, calc: false,
      prompt: 'A circle fits exactly inside a square of side $10$, touching all four sides. Find the area of the part of the square outside the circle.',
      figure: {view: [-6, 6, -6, 6], equal: true, items: [
        ...[[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]].map(([sx, sy, a]) => ({poly: [[5 * sx, 5 * sy], ...arcPts([0, 0], 5, a, a + 90, 12)], color: 'blue', fill: true})),
        {poly: [[-5, -5], [5, -5], [5, 5], [-5, 5]], color: 'white'}, {circle: [[0, 0], 5], color: 'white'}, {label: [0, -5], text: '$10$', anchor: 's'}]},
      answer: {type: 'expr', value: '100 - 25pi', vars: []},
      hint: 'The circle has diameter $10$. Subtract its area from the square.',
      solution: ['The radius is $5$, so the circle has area $25\\pi$.', 'The shaded part is $100 - 25\\pi$.']
    },
    {
      id: 'q-shared', level: 2, calc: false,
      prompt: 'Triangle $ABC$ has area $72$. $D$ is on $BC$ with $BD = 2 \\times DC$, and $E$ is on $AD$ with $AE = 3 \\times ED$. Find the area of triangle $CDE$.',
      figure: (() => {
        const A = [1.2, 4.2], B = [0, 0], C = [6, 0], D = lerp(B, C, 2 / 3), E = lerp(A, D, 3 / 4);
        return {view: [-0.8, 6.8, -0.8, 4.9], equal: true, items: [
          {poly: [A, B, C], color: 'white'}, {seg: [A, D], color: 'white'}, {poly: [C, D, E], color: 'blue', fill: true},
          pt('A', A, 'n'), pt('B', B, 'sw'), pt('C', C, 'se'), pt('D', D, 's'), pt('E', E, 'w')]};
      })(),
      answer: {type: 'number', value: 6},
      hint: 'First find $[ADC]$ using the bases on $BC$. Then look from $C$ at the bases on $AD$.',
      solution: ['Triangles $ABD$ and $ADC$ have the same height from $A$, so $[ADC] = \\frac{DC}{BC} \\times 72 = \\frac{1}{3} \\times 72 = 24$.',
        'Triangles $CAE$ and $CED$ have the same height from $C$, and $ED = \\frac{1}{4} AD$.', 'So $[CDE] = \\frac{1}{4} \\times 24 = 6$.']
    },
    {
      id: 'q-flower', level: 2, calc: false,
      prompt: 'Four semicircles are drawn inside a square of side $2$, one on each side as diameter. They overlap in four petals. Find the total area of the petals.',
      figure: {view: [-1.5, 1.5, -1.5, 1.5], equal: true, items: [
        {poly: [[-1, -1], [1, -1], [1, 1], [-1, 1]], color: 'white'},
        ...petals(1).map(P => ({poly: P, color: 'pink', fill: true})),
        {arc: [[0, -1], 1, 0, 180], color: 'muted'}, {arc: [[1, 0], 1, 90, 270], color: 'muted'}, {arc: [[0, 1], 1, 180, 360], color: 'muted'}, {arc: [[-1, 0], 1, -90, 90], color: 'muted'}]},
      answer: {type: 'expr', value: '2pi - 4', vars: []},
      hint: 'Add the areas of the four semicircles. Which parts of the square have been counted twice?',
      solution: ['The four semicircles have radius $1$, so together they have area $4 \\times \\frac{\\pi}{2} = 2\\pi$.',
        'They cover the whole square, and the petals are exactly the parts covered twice.', 'So $2\\pi = 4 + \\text{petals}$, and the petals have area $2\\pi - 4$.']
    },
    {
      id: 'q-segment', level: 2, calc: false,
      prompt: 'A chord of a circle of radius $6$ subtends a right angle at the centre. Find the area of the smaller segment cut off by the chord.',
      figure: {view: [-4.4, 4.4, -4.4, 4.4], equal: true, items: [
        {circle: [[0, 0], 4], color: 'white'}, {poly: arcPts([0, 0], 4, 0, 90), color: 'blue', fill: true},
        {seg: [[0, 0], [4, 0]], color: 'orange'}, {seg: [[0, 0], [0, 4]], color: 'orange'}, {angle: [[4, 0], [0, 0], [0, 4]], right: true, color: 'muted'},
        {label: [2, 0], text: '$6$', anchor: 's'}, pt('O', [0, 0], 'sw')]},
      answer: {type: 'expr', value: '9pi - 18', vars: []},
      hint: 'Segment $=$ sector $-$ triangle.',
      solution: ['The quarter-circle sector has area $\\frac{1}{4} \\pi \\times 6^2 = 9\\pi$.', 'The right triangle with legs $6$ and $6$ has area $18$.', 'The segment has area $9\\pi - 18$.']
    },
    {
      id: 'q-pick', level: 2, calc: false,
      prompt: 'Find the area of the polygon drawn on the grid of unit dots.',
      figure: latticeFig([[0, 0], [4, 0], [6, 2], [3, 5], [0, 4]]),
      answer: {type: 'number', value: 22},
      hint: 'Count the dots on the boundary and the dots strictly inside, then use Pick\'s theorem.',
      solution: ['Boundary dots: $4 + 2 + 3 + 1 + 4 = 14$ (each edge contributes $\\gcd(\\Delta x, \\Delta y)$).', 'Interior dots: $16$.', 'Pick\'s theorem: $A = 16 + \\frac{14}{2} - 1 = 22$.']
    },
    {
      id: 'q-rect-point', level: 2, calc: false,
      prompt: 'A point $P$ inside rectangle $ABCD$ is joined to the four corners. Triangles $PAB$, $PBC$ and $PDA$ have areas $5$, $11$ and $8$. Find the area of triangle $PCD$.',
      figure: (() => {
        const A = [0, 0], B = [7, 0], C = [7, 4.2], D = [0, 4.2], P = [2.9, 1.4];
        return {view: [-0.8, 7.8, -0.8, 5], equal: true, items: [
          {poly: [A, B, C, D], color: 'white'}, {poly: [P, A, B], color: 'blue', fill: true}, {poly: [P, C, D], color: 'pink', fill: true},
          {seg: [P, B], color: 'white'}, {seg: [P, C], color: 'white'}, {seg: [P, D], color: 'white'}, {seg: [P, A], color: 'white'},
          {label: [3.3, 0.45], text: '$5$'}, {label: [5.6, 1.9], text: '$11$'}, {label: [0.9, 2.2], text: '$8$'}, {label: [3.6, 3.2], text: '$?$', color: 'pink'},
          pt('A', A, 'sw'), pt('B', B, 'se'), pt('C', C, 'ne'), pt('D', D, 'nw'), pt('P', P, 's')]};
      })(),
      answer: {type: 'number', value: 14},
      hint: 'Triangles on opposite sides of the rectangle have heights that add up to the full width or height.',
      solution: ['$[PAB] + [PCD] = \\frac{1}{2} AB \\times (\\text{height of } P \\text{ above } AB + \\text{height below } CD) = \\frac{1}{2} \\times$ the rectangle.',
        'Likewise $[PBC] + [PDA] = \\frac{1}{2} \\times$ the rectangle, so $5 + [PCD] = 11 + 8$.', '$[PCD] = 14$.']
    },
    {
      id: 'q-arbelos', level: 2, calc: false,
      prompt: '$C$ is a point on the segment $AB$ with $AC = 4$ and $CB = 8$. Semicircles are drawn on the same side of $AB$ with diameters $AB$, $AC$ and $CB$. Find the area inside the big semicircle but outside the two small ones.',
      figure: {view: [-3.5, 3.5, -0.9, 3.5], equal: true, items: [
        {poly: [...arcPts([0, 0], 3, 0, 180, 30), ...arcPts([-2, 0], 1, 180, 0, 12), ...arcPts([1, 0], 2, 180, 0, 20)], color: 'blue', fill: true},
        pt('A', [-3, 0], 's'), pt('C', [-1, 0], 's'), pt('B', [3, 0], 's')]},
      answer: {type: 'expr', value: '8pi', vars: []},
      hint: 'A semicircle on a diameter $d$ has area $\\frac{\\pi d^2}{8}$.',
      solution: ['A semicircle with diameter $d$ has area $\\frac{1}{2}\\pi\\left(\\frac{d}{2}\\right)^2 = \\frac{\\pi d^2}{8}$.',
        'The region is $\\frac{\\pi}{8}(12^2 - 4^2 - 8^2) = \\frac{\\pi}{8} \\times 64 = 8\\pi$.']
    },
    {
      id: 'q-hexagon', level: 2, calc: false,
      prompt: 'A regular hexagon $ABCDEF$ has area $60$. Find the area of triangle $ACE$.',
      figure: (() => {
        const H = [0, 1, 2, 3, 4, 5].map(i => [r3(2.4 * Math.cos(rad(60 * i))), r3(2.4 * Math.sin(rad(60 * i)))]);
        return {view: [-3.2, 3.2, -2.8, 2.8], equal: true, items: [
          {poly: H, color: 'white'}, {poly: [H[0], H[2], H[4]], color: 'blue', fill: true},
          ...['A', 'B', 'C', 'D', 'E', 'F'].map((n, i) => pt(n, H[i], ['e', 'ne', 'nw', 'w', 'sw', 'se'][i]))]};
      })(),
      answer: {type: 'number', value: 30},
      hint: 'Each of the three triangles cut off, like $ABC$, is congruent. How does $ABC$ compare with one of the six triangles at the centre?',
      solution: ['Split the hexagon into six equilateral triangles from the centre $O$, each of area $10$.',
        'Triangle $ABC$ has the same area as triangle $OAB$: $ABCO$ is a rhombus and $AC$ cuts it in half. So each of the three corner triangles has area $10$.',
        '$[ACE] = 60 - 3 \\times 10 = 30$.']
    },
    {
      id: 'q-square-diag', level: 3, calc: false,
      prompt: 'Square $ABCD$ has side $12$. $E$ is the midpoint of $BC$, and $AE$ meets the diagonal $BD$ at $P$. Find the area of the quadrilateral $PECD$.',
      figure: (() => {
        const A = [0, 0], B = [4, 0], C = [4, 4], D = [0, 4], E = [4, 2], P = [8 / 3, 4 / 3];
        return {view: [-0.8, 4.8, -0.8, 4.8], equal: true, items: [
          {poly: [A, B, C, D], color: 'white'}, {poly: [P, E, C, D], color: 'blue', fill: true}, {seg: [A, E], color: 'orange'}, {seg: [B, D], color: 'orange'},
          pt('A', A, 'sw'), pt('B', B, 'se'), pt('C', C, 'ne'), pt('D', D, 'nw'), pt('E', E, 'e'), pt('P', [r3(P[0]), r3(P[1])], 's')]};
      })(),
      answer: {type: 'number', value: 60},
      hint: 'Triangles $PBE$ and $PDA$ form an hourglass. In what ratio does $P$ divide $BD$?',
      solution: ['$BE \\parallel AD$, so triangles $PBE$ and $PDA$ are similar with ratio $BE : DA = 6 : 12 = 1 : 2$. Hence $BP = \\frac{1}{3} BD$.',
        'Triangle $BCD$ has area $72$. Triangle $PBE$ has $BP = \\frac{1}{3}BD$ and $BE = \\frac{1}{2}BC$, so $[PBE] = \\frac{1}{3} \\times \\frac{1}{2} \\times 72 = 12$.',
        '$[PECD] = [BCD] - [PBE] = 72 - 12 = 60$.']
    },
    {
      id: 'q-coins', level: 3, calc: false,
      prompt: 'Three coins of radius $2$ lie flat on a table, each touching the other two. Find the area of the region enclosed between the three coins.',
      figure: {view: [-4.4, 4.4, -2.4, 5.8], equal: true, items: [
        {circle: [COINS.A, 2], color: 'white'}, {circle: [COINS.B, 2], color: 'white'}, {circle: [COINS.C, 2], color: 'white'},
        {poly: COINS.region, color: 'pink', fill: true}, {poly: [COINS.A, COINS.B, COINS.C], color: 'muted'}]},
      answer: {type: 'expr', value: '4sqrt(3) - 2pi', vars: []},
      hint: 'Join the three centres. What shape is the triangle, and what is cut out of it at each corner?',
      solution: ['The centres form an equilateral triangle of side $4$, with area $\\frac{\\sqrt{3}}{4} \\times 4^2 = 4\\sqrt{3}$.',
        'At each corner a $60^\\circ$ sector of a coin lies inside the triangle; the three together make half a coin: $\\frac{1}{2} \\pi \\times 2^2 = 2\\pi$.',
        'The region is $4\\sqrt{3} - 2\\pi$.']
    },
    {
      id: 'q-shoelace', level: 3, calc: false,
      prompt: 'Find the area of the quadrilateral with vertices $(0, 0)$, $(7, 1)$, $(5, 6)$ and $(1, 4)$, in that order.',
      answer: {type: 'number', value: 25.5, exact: '51/2'},
      hint: 'Use the shoelace formula, going round the vertices in the order given.',
      solution: ['Shoelace sum: $(0 \\cdot 1 - 7 \\cdot 0) + (7 \\cdot 6 - 5 \\cdot 1) + (5 \\cdot 4 - 1 \\cdot 6) + (1 \\cdot 0 - 0 \\cdot 4) = 0 + 37 + 14 + 0 = 51$.',
        'The area is $\\frac{1}{2} \\times 51 = \\frac{51}{2}$.']
    },
    {
      id: 'q-pick-count', level: 3, calc: false,
      prompt: 'How many points with whole-number coordinates lie strictly inside the triangle with vertices $(0, 0)$, $(20, 0)$ and $(0, 15)$?',
      answer: {type: 'number', value: 131},
      hint: 'Find the area and the number of boundary lattice points, then run Pick\'s theorem backwards.',
      solution: ['The area is $\\frac{1}{2} \\times 20 \\times 15 = 150$.', 'Boundary points: $20 + 15 + \\gcd(20, 15) = 20 + 15 + 5 = 40$.',
        'Pick: $150 = I + 20 - 1$, so $I = 131$.']
    },
    {
      id: 'q-lens', level: 3, calc: false,
      prompt: 'Two circles of radius $6$ are drawn so that each passes through the centre of the other. Find the area of the region inside both circles.',
      figure: {view: [-6.5, 9.5, -6.6, 6.6], equal: true, items: [
        {poly: [...arcPts([0, 0], 6, -60, 60, 16), ...arcPts([6, 0], 6, 120, 240, 16)], color: 'blue', fill: true},
        {circle: [[0, 0], 6], color: 'white'}, {circle: [[6, 0], 6], color: 'white'}, {seg: [[0, 0], [6, 0]], color: 'orange'},
        {seg: [[3, 5.196], [3, -5.196]], color: 'muted', dashed: true}, pt('O', [0, 0], 'w'), pt('P', [6, 0], 'e')]},
      answer: {type: 'expr', value: '24pi - 18sqrt(3)', vars: []},
      hint: 'The two crossing points and the two centres make two equilateral triangles. Each half of the lens is a $120^\\circ$ segment.',
      solution: ['Each crossing point is $6$ from both centres, so the centres and crossing points form two equilateral triangles; the lens subtends $120^\\circ$ at each centre.',
        'One half of the lens is a $120^\\circ$ sector minus a triangle: $\\frac{1}{3}\\pi \\times 36 - \\frac{1}{2} \\times 6 \\times 6 \\times \\sin 120^\\circ = 12\\pi - 9\\sqrt{3}$.',
        'The lens is twice that: $24\\pi - 18\\sqrt{3}$.']
    }
  ],

  generators: [
    {
      // Sector area, arc length or perimeter in terms of π
      id: 'g-sector', level: 1,
      make(r) {
        const th = r.pick([30, 40, 45, 60, 72, 80, 90, 120, 135, 150, 180, 210, 240, 270, 300]);
        const rr = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]);
        const kind = r.pick(['area', 'arc', 'perim']);
        const A = [th * rr * rr, 360], L = [th * 2 * rr, 360];
        if (kind === 'area') return {calc: false,
          prompt: `Find the area of a sector of a circle with radius $${rr}$ and angle $${th}^\\circ$, in terms of $\\pi$.`,
          answer: {type: 'expr', value: piPlain(...A), vars: []},
          hint: `The sector is the fraction $\\frac{${th}}{360}$ of the whole circle.`,
          solution: [`The whole circle has area $\\pi \\times ${rr}^2 = ${rr * rr}\\pi$.`, `The sector is $\\frac{${th}}{360} \\times ${rr * rr}\\pi = ${piTex(...A)}$.`]};
        if (kind === 'arc') return {calc: false,
          prompt: `Find the length of the arc of a sector with radius $${rr}$ and angle $${th}^\\circ$, in terms of $\\pi$.`,
          answer: {type: 'expr', value: piPlain(...L), vars: []},
          hint: `The arc is the fraction $\\frac{${th}}{360}$ of the circumference.`,
          solution: [`The circumference is $2\\pi \\times ${rr} = ${2 * rr}\\pi$.`, `The arc is $\\frac{${th}}{360} \\times ${2 * rr}\\pi = ${piTex(...L)}$.`]};
        return {calc: false,
          prompt: `A sector has radius $${rr}$ and angle $${th}^\\circ$. Find its perimeter, in terms of $\\pi$.`,
          answer: {type: 'expr', value: `${2 * rr} + ${piPlain(...L)}`, vars: []},
          hint: 'The perimeter of a sector is its arc plus two radii.',
          solution: [`The arc is $\\frac{${th}}{360} \\times 2\\pi \\times ${rr} = ${piTex(...L)}$.`, `The perimeter is $${rr} + ${rr} + ${piTex(...L)} = ${2 * rr} + ${piTex(...L)}$.`]};
      }
    },
    {
      // Trapezium area or missing measurement
      id: 'g-trap', level: 1,
      make(r) {
        const a = r.int(2, 15), b = a + r.int(1, 12);
        let h = r.int(2, 12);
        if ((a + b) * h % 2) h++;
        const S = (a + b) * h / 2;
        const kind = r.pick(['area', 'h', 'side']);
        const fig = {view: [-0.8, b + 0.8, -1.2, h * 0.6 + 1.2], equal: true, items: [
          {poly: [[0, 0], [b, 0], [(b + a) / 2, h * 0.6], [(b - a) / 2, h * 0.6]], color: 'blue', fill: true},
          {seg: [[(b - a) / 2, h * 0.6], [(b - a) / 2, 0]], color: 'muted', dashed: true},
          {label: [b / 2, 0], text: kind === 'side' ? '$x$' : `$${b}$`, anchor: 's', color: kind === 'side' ? 'pink' : 'white'},
          {label: [b / 2, h * 0.6], text: `$${a}$`, anchor: 'n'},
          {label: [(b - a) / 2, h * 0.3], text: kind === 'h' ? '$h$' : `$${h}$`, anchor: 'e', color: kind === 'h' ? 'pink' : 'white'}]};
        if (kind === 'area') return {calc: false, prompt: `A trapezium has parallel sides $${a}$ and $${b}$, a distance $${h}$ apart. Find its area.`, figure: fig,
          answer: {type: 'number', value: S}, hint: 'Average the parallel sides and multiply by the height.',
          solution: [`Area $= \\frac{1}{2}(${a} + ${b}) \\times ${h} = ${S}$.`]};
        if (kind === 'h') return {calc: false, prompt: `A trapezium has area $${S}$ and parallel sides $${a}$ and $${b}$. How far apart are the parallel sides?`, figure: fig,
          answer: {type: 'number', value: h}, hint: 'Put the numbers into $\\frac{1}{2}(a + b)h$ and solve for $h$.',
          solution: [`$\\frac{1}{2}(${a} + ${b})h = ${S}$, so $${(a + b) / 2}h = ${S}$.`, `$h = ${h}$.`]};
        return {calc: false, prompt: `A trapezium has area $${S}$, height $${h}$, and one parallel side of length $${a}$. Find the other parallel side.`, figure: fig,
          answer: {type: 'number', value: b}, hint: 'The average of the parallel sides is the area divided by the height.',
          solution: [`$\\frac{1}{2}(${a} + x) \\times ${h} = ${S}$ gives $${a} + x = ${a + b}$.`, `$x = ${b}$.`]};
      }
    },
    {
      // Shared heights: area ratios along two cevians
      id: 'g-shared', level: 2,
      make(r) {
        const CO = [[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [4, 1], [3, 4], [4, 3]];
        const [m, n] = r.pick(CO), [p, q] = r.pick(CO), k = r.int(1, 4);
        const S = (m + n) * (p + q) * k;
        const kind = r.pick(['BDE', 'CDE', 'ABE', 'ACE']);
        const [A, B, C] = r.pick([['A', 'B', 'C'], ['P', 'Q', 'R'], ['X', 'Y', 'Z']]), [D, E] = r.pick([['D', 'E'], ['M', 'N'], ['S', 'T']]);
        const ABD = m * (p + q) * k, ADC = n * (p + q) * k;
        const val = {BDE: m * q * k, CDE: n * q * k, ABE: m * p * k, ACE: n * p * k}[kind];
        const side = kind === 'BDE' || kind === 'ABE' ? 'ABD' : 'ADC';
        const big = side === 'ABD' ? ABD : ADC;
        const near = kind === 'BDE' || kind === 'CDE';
        const tri = {BDE: `${B}${D}${E}`, CDE: `${C}${D}${E}`, ABE: `${A}${B}${E}`, ACE: `${A}${C}${E}`}[kind];
        const pA = [1.4, 4.2], pB = [0, 0], pC = [6, 0], pD = lerp(pB, pC, m / (m + n)), pE = lerp(pA, pD, p / (p + q));
        const fill = {BDE: [pB, pD, pE], CDE: [pC, pD, pE], ABE: [pA, pB, pE], ACE: [pA, pC, pE]}[kind];
        return {calc: false,
          prompt: `Triangle $${A}${B}${C}$ has area $${S}$. $${D}$ is on $${B}${C}$ with $${B}${D} : ${D}${C} = ${m} : ${n}$, and $${E}$ is on $${A}${D}$ with $${A}${E} : ${E}${D} = ${p} : ${q}$. Find the area of triangle $${tri}$.`,
          figure: {view: [-0.8, 6.8, -0.8, 4.9], equal: true, items: [
            {poly: [pA, pB, pC], color: 'white'}, {seg: [pA, pD], color: 'white'}, {poly: fill, color: 'blue', fill: true},
            pt(A, pA, 'n'), pt(B, pB, 'sw'), pt(C, pC, 'se'), pt(D, pD, 's'), pt(E, pE, 'w')]},
          answer: {type: 'number', value: val},
          hint: `First split the area along $${B}${C}$ (same height from $${A}$), then along $${A}${D}$.`,
          solution: [`Triangles $${A}${B}${D}$ and $${A}${D}${C}$ share the height from $${A}$, so their areas are in the ratio $${m} : ${n}$: $[${A}${side === 'ABD' ? `${B}${D}` : `${D}${C}`}] = \\frac{${side === 'ABD' ? m : n}}{${m + n}} \\times ${S} = ${big}$.`,
            `Within that triangle, the two parts on $${A}${D}$ share a height, in the ratio $${A}${E} : ${E}${D} = ${p} : ${q}$.`,
            `$[${tri}] = \\frac{${near ? q : p}}{${p + q}} \\times ${big} = ${val}$.`]};
      }
    },
    {
      // Shaded regions with circles: exact answers in π
      id: 'g-shaded', level: 2,
      make(r) {
        const kind = r.pick(['corners', 'quarter', 'lens', 'flower', 'ring']);
        const s = r.pick([2, 4, 6, 8, 10, 12]);
        if (kind === 'corners') return {calc: false,
          prompt: `A circle is drawn inside a square of side $${s}$, touching all four sides. Find the area inside the square but outside the circle.`,
          figure: {view: [-1.4, 1.4, -1.4, 1.4], equal: true, items: [...[[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]].map(([sx, sy, a]) => ({poly: [[sx, sy], ...arcPts([0, 0], 1, a, a + 90, 10)], color: 'blue', fill: true})),
            {poly: [[-1, -1], [1, -1], [1, 1], [-1, 1]], color: 'white'}, {circle: [[0, 0], 1], color: 'white'}, {label: [0, -1], text: `$${s}$`, anchor: 's'}]},
          answer: {type: 'expr', value: `${s * s} - ${piPlain(s * s, 4)}`, vars: []},
          hint: 'The circle has diameter equal to the side of the square.',
          solution: [`The radius is $${s / 2}$, so the circle has area $${piTex(s * s, 4)}$.`, `The shaded area is $${s * s} - ${piTex(s * s, 4)}$.`]};
        if (kind === 'quarter') return {calc: false,
          prompt: `A quarter circle of radius $${s}$ is drawn inside a square of side $${s}$, centred at one corner. Find the area of the square outside the quarter circle.`,
          figure: {view: [-0.4, 2.4, -0.4, 2.4], equal: true, items: [{poly: [[2, 2], ...arcPts([0, 0], 2, 0, 90, 14)], color: 'blue', fill: true},
            {poly: [[0, 0], [2, 0], [2, 2], [0, 2]], color: 'white'}, {arc: [[0, 0], 2, 0, 90], color: 'white'}, {label: [1, 0], text: `$${s}$`, anchor: 's'}]},
          answer: {type: 'expr', value: `${s * s} - ${piPlain(s * s, 4)}`, vars: []},
          hint: 'Square minus quarter circle.',
          solution: [`The quarter circle has area $\\frac{1}{4}\\pi \\times ${s}^2 = ${piTex(s * s, 4)}$.`, `The shaded area is $${s * s} - ${piTex(s * s, 4)}$.`]};
        if (kind === 'lens') return {calc: false,
          prompt: `Two quarter circles of radius $${s}$ are drawn inside a square of side $${s}$, centred at opposite corners. Find the area of the region inside both.`,
          figure: {view: [-0.6, 4.6, -0.6, 4.6], equal: true, items: [{poly: LENS4, color: 'blue', fill: true}, {poly: SQ4, color: 'white'},
            {arc: [[0, 0], 4, 0, 90], color: 'white'}, {arc: [[4, 4], 4, 180, 270], color: 'white'}, {label: [2, 0], text: `$${s}$`, anchor: 's'}]},
          answer: {type: 'expr', value: `${piPlain(s * s, 2)} - ${s * s}`, vars: []},
          hint: 'The other diagonal splits the lens into two segments. Each is a quarter circle minus a triangle.',
          solution: [`Each segment is $${piTex(s * s, 4)} - ${s * s / 2}$ (quarter circle minus right triangle).`, `The lens is twice that: $${piTex(s * s, 2)} - ${s * s}$.`]};
        if (kind === 'flower') return {calc: false,
          prompt: `Four semicircles are drawn inside a square of side $${s}$, each on one side as diameter. Find the total area of the four petals where they overlap.`,
          figure: {view: [-1.5, 1.5, -1.5, 1.5], equal: true, items: [{poly: [[-1, -1], [1, -1], [1, 1], [-1, 1]], color: 'white'},
            ...petals(1).map(P => ({poly: P, color: 'pink', fill: true}))]},
          answer: {type: 'expr', value: `${piPlain(s * s, 2)} - ${s * s}`, vars: []},
          hint: 'The four semicircles cover the square, and the petals are covered twice.',
          solution: [`Each semicircle has area $\\frac{1}{2}\\pi \\left(\\frac{${s}}{2}\\right)^2 = ${piTex(s * s, 8)}$, so the four make $${piTex(s * s, 2)}$.`,
            `That is the square plus the petals, so the petals have area $${piTex(s * s, 2)} - ${s * s}$.`]};
        const R = r.int(3, 12), q = r.int(1, R - 1);
        const ch = 2 * Math.sqrt(R * R - q * q);
        if (!Number.isInteger(ch)) return {calc: false,
          prompt: `Two circles have the same centre and radii $${R}$ and $${q}$. Find the area of the ring between them.`,
          answer: {type: 'expr', value: piPlain(R * R - q * q), vars: []},
          hint: 'Big circle minus small circle.', solution: [`$\\pi \\times ${R}^2 - \\pi \\times ${q}^2 = ${piTex(R * R - q * q)}$.`]};
        return {calc: false,
          prompt: `A chord of the larger of two concentric circles is $${ch}$ long and just touches the smaller circle. Find the area of the ring between the circles.`,
          answer: {type: 'expr', value: piPlain(ch * ch, 4), vars: []},
          hint: 'You do not need either radius. The radius to the touching point is perpendicular to the chord.',
          solution: [`With radii $R$ and $r$, the tangent radius bisects the chord at right angles, so $R^2 - r^2 = \\left(\\frac{${ch}}{2}\\right)^2 = ${ch * ch / 4}$.`,
            `The ring has area $\\pi(R^2 - r^2) = ${piTex(ch * ch, 4)}$.`]};
      }
    },
    {
      // Rectangle with an interior point joined to the corners: opposite triangles sum to half
      id: 'g-rect-point', level: 2,
      make(r) {
        const W = 2 * r.int(2, 6), H = 2 * r.int(2, 5);
        const x = r.int(1, W - 1), y = r.int(1, H - 1);
        const areas = {AB: W * y / 2, BC: H * (W - x) / 2, CD: W * (H - y) / 2, DA: H * x / 2};
        const keys = ['AB', 'BC', 'CD', 'DA'], miss = r.pick(keys);
        const opp = {AB: 'CD', CD: 'AB', BC: 'DA', DA: 'BC'}[miss];
        const others = keys.filter(k => k !== miss && k !== opp);
        const triName = k => `P${k}`;
        const known = keys.filter(k => k !== miss);
        const sc = 6 / Math.max(W, H * 1.2), pp = [x * sc, y * sc], C4 = [[0, 0], [W * sc, 0], [W * sc, H * sc], [0, H * sc]];
        return {calc: false,
          prompt: `A point $P$ inside rectangle $ABCD$ is joined to the four corners. Triangles ${known.map(k => `$${triName(k)}$`).join(', ').replace(/, ([^,]*)$/, ' and $1')} have areas ${known.map(k => `$${tex.num(areas[k])}$`).join(', ').replace(/, ([^,]*)$/, ' and $1')}. Find the area of triangle $${triName(miss)}$.`,
          figure: {view: [-0.8, W * sc + 0.8, -0.8, H * sc + 0.8], equal: true, items: [
            {poly: C4, color: 'white'}, ...C4.map(c => ({seg: [pp, c], color: 'white'})),
            pt('A', C4[0], 'sw'), pt('B', C4[1], 'se'), pt('C', C4[2], 'ne'), pt('D', C4[3], 'nw'), pt('P', [r3(pp[0]), r3(pp[1])], 's')]},
          answer: {type: 'number', value: areas[miss], exact: true},
          hint: 'Two triangles on opposite sides of the rectangle together make half of it.',
          solution: [`$[P${miss}] + [P${opp}] = [P${others[0]}] + [P${others[1]}]$, because each pair is half the rectangle (their heights add up to the full width or height).`,
            `$[P${miss}] = ${tex.num(areas[others[0]])} + ${tex.num(areas[others[1]])} - ${tex.num(areas[opp])} = ${tex.num(areas[miss])}$.`]};
      }
    },
    {
      // Pick's theorem: a lattice triangle or quadrilateral on a dot grid
      id: 'g-pick', level: 2,
      make(r) {
        let P, L;
        for (let i = 0; i < 80; i++) {
          P = [[r.int(0, 2), r.int(0, 2)], [r.int(4, 7), r.int(0, 3)], [r.int(2, 6), r.int(4, 6)]];
          L = lattice(P);
          if (L.A2 >= 8 && L.I >= 1) break;
        }
        if (!(L.A2 >= 8 && L.I >= 1)) { P = [[0, 0], [6, 2], [3, 5]]; L = lattice(P); }
        const ask = r.pick(['area', 'inside']);
        return {calc: false,
          prompt: ask === 'area' ? `A triangle has vertices ${ptList(P)}. Find its area by counting lattice points and using Pick's theorem.`
            : `How many points with whole-number coordinates lie strictly inside the triangle with vertices ${ptList(P)}?`,
          figure: latticeFig(P),
          answer: ask === 'area' ? {type: 'number', value: L.A2 / 2, exact: true} : {type: 'number', value: L.I},
          hint: ask === 'area' ? 'Count the boundary dots $B$ and the interior dots $I$; then $A = I + \\frac{B}{2} - 1$.' : 'Find the area (for example by the shoelace formula) and $B$ from the gcds of the edges, then solve Pick\'s formula for $I$.',
          solution: [`Boundary points: each edge has $\\gcd(\\Delta x, \\Delta y)$ points besides its start, giving $B = ${L.B}$.`,
            ask === 'area' ? `Interior points: $I = ${L.I}$.` : `The shoelace formula gives area $${half(L.A2)}$.`,
            ask === 'area' ? `$A = ${L.I} + \\frac{${L.B}}{2} - 1 = ${half(L.A2)}$.` : `Pick: $${half(L.A2)} = I + \\frac{${L.B}}{2} - 1$, so $I = ${L.I}$.`]};
      }
    },
    {
      // Shoelace formula for a triangle or quadrilateral
      id: 'g-shoelace', level: 3,
      make(r) {
        const quad = r.chance(0.5);
        let P = [];
        for (let i = 0; i < 60; i++) {
          if (quad) {
            const base = [[r.int(-6, -2), r.int(-6, -2)], [r.int(2, 7), r.int(-6, -1)], [r.int(3, 8), r.int(2, 7)], [r.int(-5, 0), r.int(1, 6)]];
            P = base;
          } else P = [[r.int(-5, 2), r.int(-5, 1)], [r.int(3, 9), r.int(-4, 3)], [r.int(-2, 6), r.int(4, 9)]];
          if (lattice(P).A2 > 6) break;
        }
        const A2 = lattice(P).A2;
        const terms = P.map((p, i) => { const q = P[(i + 1) % P.length]; return p[0] * q[1] - q[0] * p[1]; });
        return {calc: false,
          prompt: `Find the area of the ${quad ? 'quadrilateral' : 'triangle'} with vertices ${ptList(P)}${quad ? ', in that order' : ''}.`,
          answer: {type: 'number', value: A2 / 2, exact: true},
          hint: 'Shoelace: add $x_i y_{i+1} - x_{i+1} y_i$ going round the vertices in order, then halve the absolute value.',
          solution: [`The terms $x_i y_{i+1} - x_{i+1} y_i$ are ${terms.map(t => `$${t}$`).join(', ')}, with sum $${terms.reduce((s, t) => s + t, 0)}$.`,
            `The area is $\\frac{1}{2} \\times ${A2} = ${half(A2)}$.`]};
      }
    },
    {
      // Circular segments: sector minus triangle, with π and √3
      id: 'g-segment', level: 3,
      make(r) {
        const th = r.pick([60, 90, 120]);
        const R = r.pick([2, 3, 4, 6, 8, 10, 12]);
        const k = R * R;
        const tri = th === 90 ? tex.frac(k, 2) : `${k === 4 ? '' : tex.frac(k, 4)}\\sqrt{3}`;
        const q4 = plain.frac(k, 4);
        const triPlain = th === 90 ? plain.frac(k, 2) : q4.includes('/') ? `(${q4})sqrt(3)` : `${k === 4 ? '' : q4}sqrt(3)`;
        const sec = [th * k, 360];
        const major = th === 60 && r.chance(0.4);
        if (major) return {calc: false,
          prompt: `A chord of a circle of radius $${R}$ is equal in length to the radius. Find the area of the larger segment cut off by the chord.`,
          answer: {type: 'expr', value: `${piPlain(300 * k, 360)} + ${triPlain}`, vars: []},
          hint: 'The chord and two radii form an equilateral triangle. The larger segment is the reflex sector plus that triangle.',
          solution: [`The chord and the radii make an equilateral triangle, so the chord subtends $60^\\circ$ and the reflex angle is $300^\\circ$.`,
            `The larger segment is the $300^\\circ$ sector plus the triangle: $${piTex(300 * k, 360)} + ${tri}$.`]};
        return {calc: false,
          prompt: `A chord of a circle of radius $${R}$ subtends an angle of $${th}^\\circ$ at the centre. Find the area of the smaller segment.`,
          answer: {type: 'expr', value: `${piPlain(...sec)} - ${triPlain}`, vars: []},
          hint: 'Segment $=$ sector $-$ triangle, and the triangle has area $\\frac{1}{2}r^2 \\sin\\theta$.',
          solution: [`The sector has area $\\frac{${th}}{360}\\pi \\times ${R}^2 = ${piTex(...sec)}$.`,
            `The triangle has area $\\frac{1}{2} \\times ${R}^2 \\times \\sin ${th}^\\circ = ${tri}$.`, `The segment is $${piTex(...sec)} - ${tri}$.`]};
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Half base times height',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'The area of a triangle is half the base times the height, and the height is measured at right angles to the base.',
            do: [{title: 'Areas, circles & composite shapes'},
              {draw: [{seg: [[-3.8, 1.8], [3.8, 1.8]], color: 'muted', dashed: true}, {poly: [BH.A1, BH.B, BH.C], id: 'tri', color: 'blue', fill: true},
                {seg: [BH.A1, [BH.A1[0], -2]], id: 'ht', color: 'pink', dashed: true}]},
              {math: '[ABC] = \\tfrac{1}{2} \\times \\text{base} \\times \\text{height}', id: 'b1'}]},
          {say: 'Slide the top corner along a line parallel to the base. The base stays the same, the height stays the same, so the area never changes.',
            do: [{animate: {id: 'tri', to: {poly: [BH.A2, BH.B, BH.C]}, dur: 2}, at: 0.3}, {animate: {id: 'ht', to: {seg: [BH.A2, [BH.A2[0], -2]]}, dur: 2}, at: 0.3}]},
          {say: 'This is why contest problems care about shared heights. Put a point D on the base. Triangles A B D and A D C have the same height from A.',
            do: [{clear: 'all'}, {title: 'Shared heights'},
              {draw: [{poly: [SH.A, SH.B, SH.C], color: 'white'}, {poly: [SH.A, SH.B, SH.D], color: 'blue', fill: true}, {poly: [SH.A, SH.D, SH.C], color: 'green', fill: true},
                pt('A', SH.A, 'n'), pt('B', SH.B, 'sw'), pt('C', SH.C, 'se'), pt('D', SH.D, 's')]},
              {math: '[ABD] : [ADC] = BD : DC', id: 's1'}, {box: 's1'}]},
          {say: 'Example. The whole triangle has area sixty, and B D to D C is one to two. So triangle A B D has area twenty.',
            do: [{math: '[ABD] = \\tfrac{1}{3} \\times 60 = 20', id: 's2'}]},
          {say: 'E is the midpoint of A D. Now look from B: triangles B A E and B E D have equal bases on the same line, so each is ten.',
            do: [{draw: [{poly: [SH.B, SH.E, SH.D], color: 'pink', fill: true}, pt('E', SH.E, 'e')]}, {math: '[BED] = \\tfrac{1}{2} \\times 20 = 10', id: 's3'}, {box: 's3'}]}
        ]
      },
      {
        chapter: 'Composite shapes',
        layout: 'split',
        figure: {view: [-0.8, 7.8, -0.8, 5], equal: true},
        beats: [
          {say: 'Join a point P inside a rectangle to the four corners. You get four triangles.',
            do: [{title: 'Opposite triangles'},
              {draw: [{poly: [[0, 0], [7, 0], [7, 4.2], [0, 4.2]], color: 'white'}, {poly: [[2.9, 1.4], [0, 0], [7, 0]], id: 'bot', color: 'blue', fill: true},
                {poly: [[2.9, 1.4], [7, 4.2], [0, 4.2]], id: 'top', color: 'blue', fill: true}, {poly: [[2.9, 1.4], [7, 0], [7, 4.2]], id: 'rt', color: 'green', fill: true},
                {poly: [[2.9, 1.4], [0, 4.2], [0, 0]], id: 'lt', color: 'green', fill: true}, {point: [2.9, 1.4], id: 'P', color: 'white', label: '$P$', anchor: 's'}]}]},
          {say: 'The bottom and top triangles share the width as their base, and their heights add up to the full height. So together they make half the rectangle, wherever P is.',
            do: [{math: '[\\text{bottom}] + [\\text{top}] = \\tfrac{1}{2} \\times \\text{rectangle}', id: 'c1'}]},
          {say: 'Move P, and the two blue triangles still make half. So do the two green ones.',
            do: [{animate: {id: 'P', to: {point: [5.4, 2.9]}, dur: 1.8}, at: 0},
              {animate: {id: 'bot', to: {poly: [[5.4, 2.9], [0, 0], [7, 0]]}, dur: 1.8}, at: 0}, {animate: {id: 'top', to: {poly: [[5.4, 2.9], [7, 4.2], [0, 4.2]]}, dur: 1.8}, at: 0},
              {animate: {id: 'rt', to: {poly: [[5.4, 2.9], [7, 0], [7, 4.2]]}, dur: 1.8}, at: 0}, {animate: {id: 'lt', to: {poly: [[5.4, 2.9], [0, 4.2], [0, 0]]}, dur: 1.8}, at: 0},
              {math: '\\text{blue} = \\text{green} = \\tfrac{1}{2} \\times \\text{rectangle}', id: 'c2'}, {box: 'c2'}]},
          {say: 'A trapezium works the same way. Two copies, one turned round, make a parallelogram, so its area is half the sum of the parallel sides, times the height.',
            do: [{math: '\\text{trapezium} = \\tfrac{1}{2}(a + b)h', id: 'c3'}]}
        ]
      },
      {
        chapter: 'Sectors and arcs',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'A circle of radius r has area pi r squared and circumference two pi r.',
            do: [{title: 'Sectors and arcs'}, {draw: [{circle: [[0, 0], 3], color: 'white'}, {point: [0, 0], color: 'white'}]},
              {math: '\\text{area } \\pi r^2, \\quad \\text{circumference } 2\\pi r', id: 'r1'}]},
          {say: 'A sector is a slice. Its angle tells you what fraction of the circle it is. Sixty degrees is one sixth.',
            do: [{draw: {poly: sector([0, 0], 3, 0, 60, 24), id: 'sec', color: 'blue', fill: true}}, {math: '\\text{sector} = \\frac{\\theta}{360} \\times \\pi r^2', id: 'r2'}]},
          {say: 'Open it up to one hundred and twenty degrees and the area doubles. The arc length grows in exactly the same proportion.',
            do: [{animate: {id: 'sec', to: {poly: sector([0, 0], 3, 0, 120, 24)}, dur: 1.8}, at: 0}, {math: '\\text{arc} = \\frac{\\theta}{360} \\times 2\\pi r', id: 'r3'}]},
          {say: 'A segment is the region between a chord and its arc. It is a sector minus a triangle.',
            do: [{draw: {poly: arcPts([0, 0], 3, 180, 270, 20), color: 'pink', fill: true}}, {math: '\\text{segment} = \\text{sector} - \\text{triangle}', id: 'r4'}, {box: 'r4'}]}
        ]
      },
      {
        chapter: 'Shaded regions',
        layout: 'split',
        figure: {view: [-0.8, 4.8, -0.8, 4.8], equal: true},
        beats: [
          {say: 'A square of side four. Quarter circles of radius four are drawn from two opposite corners. Find the area of the lens where they overlap.',
            do: [{title: 'The lens'},
              {draw: [{poly: SQ4, color: 'white'}, {arc: [[0, 0], 4, 0, 90], color: 'white'}, {arc: [[4, 4], 4, 180, 270], color: 'white'}, {poly: LENS4, id: 'lens', color: 'blue', fill: true}]}]},
          {say: 'Draw the other diagonal. It cuts the lens into two segments.',
            do: [{draw: {seg: [[4, 0], [0, 4]], color: 'orange'}}]},
          {say: 'Each segment is a quarter circle, four pi, minus a right triangle of area eight.',
            do: [{draw: {poly: [[0, 0], [4, 0], [0, 4]], color: 'muted', dashed: true}}, {math: '\\tfrac{1}{4}\\pi \\times 16 - 8 = 4\\pi - 8', id: 'l1'}]},
          {say: 'Two segments make the lens: eight pi minus sixteen. Exact answers like this are what contests expect.',
            do: [{math: '2(4\\pi - 8) = 8\\pi - 16', id: 'l2'}, {box: 'l2'}]},
          {say: 'Your turn. Three coins of radius two touch each other. Find the area of the gap between them.',
            do: [{clear: 'figure'},
              {draw: [{circle: [[2, 1.2], 1], color: 'white'}, {circle: [[0, 1.2], 1], color: 'white'}, {circle: [[1, 2.932], 1], color: 'white'},
                {poly: curvyTri(1).region.map(([x, y]) => [r3(x + 1), r3(y + 1.2)]), color: 'pink', fill: true}]},
              {try: 'Three coins of radius $2$ touch. Find the gap between them.', seconds: 9}]},
          {say: 'Join the centres: an equilateral triangle of side four, area four root three. The three corner sectors make half a coin, two pi.',
            do: [{answer: '$4\\sqrt{3} - 2\\pi$'}]}
        ]
      },
      {
        chapter: 'Pick\'s theorem',
        layout: 'split',
        figure: {view: [-3.7, 3.7, -3.2, 3.2], equal: true},
        beats: [
          {say: 'On a grid of dots, a polygon with its corners on dots is a lattice polygon. Its area can be found just by counting.',
            do: [{title: 'Pick\'s theorem'},
              {draw: [...Array.from({length: 7}, (_, i) => Array.from({length: 6}, (_, j) => ({point: [i - 3, j - 2.5], color: 'muted'}))).flat(),
                {poly: PICK_V, color: 'blue', fill: true}]}]},
          {say: 'Count the dots on the boundary. There are twelve.',
            do: [{draw: PICK_B.map(p => ({point: p, color: 'yellow'}))}, {math: 'B = 12', id: 'k1'}]},
          {say: 'Now count the dots strictly inside. There are sixteen.',
            do: [{draw: PICK_IN.map(p => ({point: p, color: 'pink'}))}, {math: 'I = 16', id: 'k2'}]},
          {say: 'Pick says the area is I plus half of B, minus one. Sixteen plus six minus one is twenty one.',
            do: [{math: 'A = I + \\frac{B}{2} - 1 = 16 + 6 - 1 = 21', id: 'k3'}, {box: 'k3'}]},
          {say: 'Each edge carries a number of boundary dots equal to the highest common factor of its across and up steps. So you can find B without a picture.',
            do: [{math: '\\text{dots on an edge} = \\gcd(\\Delta x, \\Delta y)', id: 'k4'}]}
        ]
      },
      {
        chapter: 'The shoelace formula',
        layout: 'split',
        figure: {view: [-0.6, 8.4, -0.6, 9.8], axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'With coordinates, the shoelace formula finds any polygon\'s area. Take the triangle with corners one two, seven four and three nine.',
            do: [{title: 'The shoelace formula'},
              {draw: [{poly: [[1, 2], [7, 4], [3, 9]], color: 'blue', fill: true}, {point: [1, 2], label: '$(1, 2)$', anchor: 'sw'}, {point: [7, 4], label: '$(7, 4)$', anchor: 'e'}, {point: [3, 9], label: '$(3, 9)$', anchor: 'n'}]}]},
          {say: 'Multiply each x by the difference of the next two ys, going round in order, and add.',
            do: [{math: '1(4 - 9) + 7(9 - 2) + 3(2 - 4)', id: 'h1'}, {math: '= -5 + 49 - 6 = 38', id: 'h2'}]},
          {say: 'Halve it, ignoring any minus sign. The area is nineteen.',
            do: [{math: 'A = \\tfrac{1}{2} \\times 38 = 19', id: 'h3'}, {box: 'h3'}]},
          {say: 'Check by boxing it in: the six by seven rectangle, minus three right triangles of six, ten and seven, also leaves nineteen.',
            do: [{draw: {poly: [[1, 2], [7, 2], [7, 9], [1, 9]], color: 'muted', dashed: true}}, {math: '42 - 6 - 10 - 7 = 19', id: 'h4'}]}
        ]
      },
      {
        chapter: 'Traps and recap',
        layout: 'board',
        beats: [
          {say: 'Three traps. The height must be perpendicular to the base. The perimeter of a sector includes two radii. And in Pick\'s theorem B counts every boundary dot, not just the corners.',
            do: [{title: 'Traps'}, {list: ['Height $\\perp$ base', 'Sector perimeter $=$ arc $+ 2r$', 'Pick: $B$ counts all boundary dots']}]},
          {say: 'To recap. Shared heights turn areas into ratios of bases. Sectors are fractions of circles, and shaded regions are sums and differences of simple pieces.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['$[ABD] : [ADC] = BD : DC$', 'Sector $\\frac{\\theta}{360}\\pi r^2$; segment $=$ sector $-$ triangle']}]},
          {say: 'On a grid, use Pick\'s theorem or the shoelace formula. Now try the practice questions.',
            do: [{list: ['$A = I + \\frac{B}{2} - 1$', 'Shoelace: $\\frac{1}{2}\\left|\\sum (x_i y_{i+1} - x_{i+1} y_i)\\right|$']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
