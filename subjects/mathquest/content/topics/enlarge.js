// Enlargements from a centre (0580 C7.1 item 3, 0607 C8.1 item 3): draw and describe an enlargement with a positive or
// fractional scale factor, find the scale factor and the centre from an object and its image, and know that lengths
// are multiplied while angles stay the same. Negative scale factors are Extended (see advanced-transform); the
// effect of a scale factor on areas and volumes belongs to the similarity topics, so areas here are only found by
// working out the new lengths first.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const pt = p => `(${tex.num(p[0])}, ${tex.num(p[1])})`;
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Scale factor [numerator, denominator] as TeX. */
const kTex = ([n, d]) => (d === 1 ? `${n}` : `\\frac{${n}}{${d}}`);
const kVal = ([n, d]) => n / d;

/**
 * Grid figure (axes and grid, equal scale) with polygons and labelled points. shapes = [{pts, color}],
 * marks = [{p, label, anchor, color}]. The view always contains the axes' origin region and every point.
 */
function gridFig(shapes, marks = [], {rays = []} = {}) {
  const all = [...shapes.flatMap(s => s.pts), ...marks.map(m => m.p)];
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
  const x0 = Math.min(0, ...xs) - 1, x1 = Math.max(...xs) + 1.2, y0 = Math.min(0, ...ys) - 1, y1 = Math.max(...ys) + 1.2;
  const items = [
    ...shapes.map(s => ({poly: s.pts, color: s.color, fill: true})),
    ...rays.map(([a, b]) => ({seg: [a, b], color: 'muted', dashed: true})),
    ...marks.map(m => ({point: m.p, label: m.label, anchor: m.anchor || 'ne', color: m.color || 'white'}))
  ];
  return {view: [x0, x1, y0, y1], axes: true, grid: true, ticks: 1, equal: true, items};
}

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'enlarge',
  title: 'Enlargements from a centre',
  unit: 'vectors',
  tier: 'core',
  requires: ['transform', 'similarity'],
  syllabus: {'0580': ['C7.1'], '0607': ['C8.1']},
  summary: 'Draw and describe enlargements from a centre, with whole-number and fractional scale factors.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Photocopiers, maps, scale models and the zoom on a phone all make a copy of a shape that is bigger or smaller but looks exactly the same. An enlargement is the maths behind every one of them.',
    sections: [
      {
        title: 'Centre and scale factor',
        body: [
          'An **enlargement** needs two things: a **centre of enlargement** (a fixed point that never moves) and a **scale factor** (how many times bigger every length becomes).',
          'Every length in the image is the scale factor times the matching length in the object, so a scale factor of $3$ turns a $4$ cm side into $12$ cm. The angles do not change at all, which is why the image looks the same shape.',
          'Each point of the image lies on a straight line from the centre through the matching point of the object. That line is your guide when you draw.'
        ],
        tip: 'Lengths are multiplied by the scale factor. Never add it.'
      },
      {
        title: 'Drawing an enlargement',
        body: [
          'Start at the centre and look at how far across and up the corner is. Multiply both numbers by the scale factor, then count that new journey from the centre. This keeps the image corner on the line through the centre, exactly the right distance away.',
          'If the centre is the origin, the journey from the centre is just the coordinates, so you multiply each coordinate by the scale factor.',
          'Do this for every corner, join them up, and check that each side is the scale factor times its original.'
        ],
        formula: 'P^\\prime = C + k\\,(P - C)'
      },
      {
        title: 'Fractional scale factors and describing',
        body: [
          'A scale factor between $0$ and $1$, such as $\\frac{1}{2}$, makes the image **smaller**. It is still called an enlargement, and the method is the same: each corner is half as far from the centre as before.',
          'To **describe** an enlargement fully, give three things: it is an enlargement, the scale factor, and the centre. Find the scale factor by comparing two matching lengths (image divided by object). Find the centre by drawing a line through each corner and its image: the lines all cross at the centre.',
          'To find a new area, first work out the new lengths and then multiply them. The area is not simply the old area times the scale factor.'
        ],
        tip: 'Sense check: a scale factor above $1$ gives a bigger image, below $1$ a smaller one.'
      }
    ],
    keyFacts: [
      {label: 'Image of a point under an enlargement', tex: 'P^\\prime = C + k\\,(P - C)'},
      {label: 'Finding the scale factor', tex: 'k = \\dfrac{\\text{image length}}{\\text{object length}}'},
      {label: 'Enlargement about the origin', tex: '(x, y) \\to (kx, ky)'},
      {label: 'Describing an enlargement', tex: '\\text{scale factor } k \\text{ and centre } (a, b)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Enlarging from the origin', level: 1,
      question: 'Triangle $ABC$ has vertices $A(1, 1)$, $B(3, 1)$ and $C(3, 2)$. Enlarge it with scale factor $2$, centre $(0, 0)$. Write down the image vertices.',
      steps: [
        {text: 'The centre is the origin, so the journey from the centre to each corner is just its coordinates. Multiply each coordinate by the scale factor $2$.'},
        {text: 'Corner $A$ doubles.', tex: 'A(1, 1) \\to A^\\prime(2, 2)'},
        {text: 'Corner $B$ doubles.', tex: 'B(3, 1) \\to B^\\prime(6, 2)'},
        {text: 'Corner $C$ doubles.', tex: 'C(3, 2) \\to C^\\prime(6, 4)'},
        {text: 'Check: $AB = 2$ and $A^\\prime B^\\prime = 4$, so the side has doubled, as it should.'}
      ],
      answer: '$A^\\prime(2, 2)$, $B^\\prime(6, 2)$, $C^\\prime(6, 4)$'
    },
    {
      title: 'A centre that is not the origin', level: 2,
      question: 'Enlarge the point $P(9, 5)$ with scale factor $\\frac{1}{3}$, centre $C(3, -1)$.',
      steps: [
        {text: 'The centre is not the origin, so first find the journey from the centre to $P$: across $9 - 3$ and up $5 - (-1)$.', tex: 'P - C = (6, 6)'},
        {text: 'Multiply that journey by the scale factor. A third of each number gives a shorter journey.', tex: '\\tfrac{1}{3}(6, 6) = (2, 2)'},
        {text: 'Now start again at the centre and make the new journey, so the image is $2$ across and $2$ up from $C$.', tex: 'P^\\prime = (3, -1) + (2, 2) = (5, 1)'},
        {text: 'Sense check: the scale factor is below $1$, so $P^\\prime$ should be closer to $C$ than $P$ is. It is.'}
      ],
      answer: '$P^\\prime(5, 1)$'
    },
    {
      title: 'Describe fully', level: 3,
      question: 'Triangle $T$ has vertices $(2, 2)$, $(6, 2)$ and $(6, 4)$. Its image $T^\\prime$ has vertices $(2, 1)$, $(4, 1)$ and $(4, 2)$. Describe fully the single transformation that maps $T$ to $T^\\prime$.',
      steps: [
        {text: 'The shape has changed size but not shape, so it is an enlargement. Compare a matching length for the scale factor: the bottom edge goes from $4$ to $2$.', tex: 'k = \\dfrac{2}{4} = \\dfrac{1}{2}'},
        {text: 'To find the centre, draw a line through each corner and its image. The corners $(2, 2)$ and $(2, 1)$ give the vertical line $x = 2$.'},
        {text: 'The corners $(6, 4)$ and $(4, 2)$ give a line that goes down two for every two across. Continue it down to $x = 2$.', tex: '(6, 4) \\to (4, 2) \\to (2, 0)'},
        {text: 'The lines cross at $(2, 0)$. A third line, through $(6, 2)$ and $(4, 1)$, also passes through it, which confirms the centre.'},
        {text: 'Check: $(2, 2)$ is $2$ up from the centre and its image $(2, 1)$ is $1$ up, which is half as far.'}
      ],
      answer: 'An enlargement, scale factor $\\frac{1}{2}$, centre $(2, 0)$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Scale factor $3$: a side of $4$ cm becomes $4 + 3 = 7$ cm.',
      right: 'A side of $4$ cm becomes $4 \\times 3 = 12$ cm.',
      why: 'The scale factor says how many times bigger, so you multiply. Adding gives the wrong shape: a $2$ by $4$ rectangle with $3$ added to each side becomes $5$ by $7$, which is not a copy of the original (the ratio of the sides has changed).'
    },
    {
      wrong: 'Enlarge $P(4, 3)$ by scale factor $2$ about $C(1, 1)$: $P^\\prime = (8, 6)$.',
      right: '$P - C = (3, 2)$, doubled is $(6, 4)$, and $P^\\prime = (1, 1) + (6, 4) = (7, 5)$.',
      why: 'Doubling the coordinates only works when the centre is the origin. Otherwise the distances must be measured from the centre. Check: $(8, 6)$ is $7$ across and $5$ up from $C$, which is more than double the original $3$ across and $2$ up.'
    },
    {
      wrong: 'A $3$ cm by $2$ cm rectangle is enlarged by scale factor $2$. Its area is $6 \\times 2 = 12$ cm$^2$.',
      right: 'The new rectangle is $6$ cm by $4$ cm, so its area is $6 \\times 4 = 24$ cm$^2$.',
      why: 'Both the length and the width are doubled, so the area is not just doubled. Always find the new lengths first, then work out the area.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'A shape is enlarged. A side of length $4$ cm in the object becomes $12$ cm in the image. Find the scale factor.',
      answer: {type: 'number', value: 3},
      hint: 'The scale factor tells you how many times bigger the length is. Divide the image length by the object length.',
      solution: ['$k = \\dfrac{\\text{image}}{\\text{object}} = \\dfrac{12}{4}$', '$k = 3$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Enlarge the point $(2, 3)$ with scale factor $2$ and centre $(0, 0)$. Write down the image point.',
      answer: {type: 'point', value: [4, 6]},
      hint: 'The centre is the origin, so multiply each coordinate by the scale factor.',
      solution: ['Multiply each coordinate by $2$: $(2 \\times 2,\\ 3 \\times 2)$', '$(4, 6)$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'A triangle is enlarged with scale factor $3$. Which of these stays the same?',
      answer: {type: 'mcq', choices: ['The angles', 'The side lengths', 'The perimeter', 'The area'], correct: 0,
        why: {1: 'Every side length is multiplied by $3$.', 2: 'The perimeter is the sum of the sides, and each side is $3$ times longer, so it is $3$ times bigger.', 3: 'The area gets much bigger: every length grows, so the area is not unchanged.'}},
      hint: 'The image is the same shape as the object, just a different size.',
      solution: ['Lengths, perimeter and area all change.', 'The angles do not change, so the shape stays the same: the angles stay the same.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'A rectangle has a side of $5$ cm. It is enlarged with scale factor $4$. Find the length of the matching side of the image.',
      answer: {type: 'number', value: 20, unit: 'cm'},
      hint: 'Each length is multiplied by the scale factor.',
      solution: ['Image length = scale factor $\\times$ object length', '$4 \\times 5 = 20$ cm']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'A triangle has a side of $12$ cm. It is enlarged with scale factor $\\frac{1}{3}$. Find the length of the matching side of the image.',
      answer: {type: 'number', value: 4, unit: 'cm'},
      hint: 'Multiplying by $\\frac{1}{3}$ is the same as dividing by $3$.',
      solution: ['$\\frac{1}{3} \\times 12 = 12 \\div 3$', '$= 4$ cm']},
    {id: 'q6', level: 1, calc: false,
      prompt: 'An enlargement has scale factor $0.4$. What happens to the shape?',
      answer: {type: 'mcq', choices: ['It becomes smaller', 'It becomes bigger', 'It stays the same size', 'It is turned round'], correct: 0,
        why: {1: 'Only a scale factor bigger than $1$ makes the shape bigger.', 2: 'Only a scale factor of exactly $1$ leaves the size unchanged.', 3: 'An enlargement does not rotate anything; it only changes size.'}},
      hint: 'Compare $0.4$ with $1$.',
      solution: ['$0.4$ is less than $1$, so every length is multiplied by something smaller than $1$.', 'The image is smaller than the object.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'Enlarge the point $A(3, 4)$ with scale factor $2$ and centre $C(1, 1)$. Write down the image point.',
      answer: {type: 'point', value: [5, 7]},
      hint: 'First find the journey from $C$ to $A$, then double it and start again from $C$.',
      solution: ['$A - C = (3 - 1,\\ 4 - 1) = (2, 3)$', 'Doubled: $(4, 6)$', '$A^\\prime = (1, 1) + (4, 6) = (5, 7)$']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'Enlarge the point $P(8, 2)$ with scale factor $\\frac{1}{2}$ and centre $C(2, -2)$. Write down the image point.',
      answer: {type: 'point', value: [5, 0]},
      hint: 'Find $P - C$, halve it, and add it back to $C$.',
      solution: ['$P - C = (8 - 2,\\ 2 - (-2)) = (6, 4)$', 'Halved: $(3, 2)$', '$P^\\prime = (2, -2) + (3, 2) = (5, 0)$']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'Triangle $ABC$ is shown. It is enlarged with scale factor $3$ and centre $(0, 0)$. Find the coordinates of the image of $B$.',
      figure: gridFig([{pts: [[1, 1], [3, 1], [1, 2]], color: 'blue'}],
        [{p: [1, 1], label: '$A$', anchor: 'sw'}, {p: [3, 1], label: '$B$', anchor: 'se'}, {p: [1, 2], label: '$C$', anchor: 'nw'}, {p: [0, 0], label: '$O$', anchor: 'sw', color: 'yellow'}]),
      answer: {type: 'point', value: [9, 3]},
      hint: 'Read the coordinates of $B$ from the grid, then multiply by the scale factor.',
      solution: ['$B$ is at $(3, 1)$ and the centre is the origin.', '$B^\\prime = (3 \\times 3,\\ 1 \\times 3) = (9, 3)$']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'A triangle has sides $3$ cm, $4$ cm and $5$ cm. It is enlarged with scale factor $2$. Find the perimeter of the image.',
      answer: {type: 'number', value: 24, unit: 'cm'},
      hint: 'Find the new length of each side first, then add them.',
      solution: ['New sides: $6$ cm, $8$ cm and $10$ cm', 'Perimeter $= 6 + 8 + 10 = 24$ cm']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'An enlargement with scale factor $2$ maps the point $A(3, 2)$ to $A^\\prime(5, 2)$. Find the centre of enlargement.',
      answer: {type: 'point', value: [1, 2]},
      hint: 'The image is twice as far from the centre as $A$ is, on the same line. Here the line is horizontal.',
      solution: ['The centre is on the line through $A$ and $A^\\prime$, which is $y = 2$.', 'Let the centre be $(c, 2)$. Then $5 - c = 2(3 - c)$, so $5 - c = 6 - 2c$ and $c = 1$.', 'The centre is $(1, 2)$. Check: $A$ is $2$ from the centre and $A^\\prime$ is $4$ from it.']},
    {id: 'q12', level: 3, calc: false,
      prompt: 'Triangle $P$ has vertices $(1, 1)$, $(3, 1)$ and $(3, 2)$. Triangle $Q$ has vertices $(2, 2)$, $(6, 2)$ and $(6, 4)$. $Q$ is an enlargement of $P$. Find the scale factor.',
      figure: gridFig([{pts: [[1, 1], [3, 1], [3, 2]], color: 'blue'}, {pts: [[2, 2], [6, 2], [6, 4]], color: 'green'}],
        [{p: [3, 1.5], label: '$P$', anchor: 'e'}, {p: [6, 3], label: '$Q$', anchor: 'e'}]),
      answer: {type: 'number', value: 2},
      hint: 'Compare the length of the bottom edge of each triangle. Divide the image length by the object length.',
      solution: ['Bottom edge of $P$ is $3 - 1 = 2$; bottom edge of $Q$ is $6 - 2 = 4$.', '$k = \\dfrac{4}{2} = 2$']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'Triangle $P$ has vertices $(2, 2)$, $(6, 2)$ and $(6, 4)$. Triangle $Q$ has vertices $(2, 1)$, $(4, 1)$ and $(4, 2)$. $Q$ is an enlargement of $P$ with scale factor $\\frac{1}{2}$. Find the centre of the enlargement.',
      figure: gridFig([{pts: [[2, 2], [6, 2], [6, 4]], color: 'blue'}, {pts: [[2, 1], [4, 1], [4, 2]], color: 'green'}],
        [{p: [6, 3], label: '$P$', anchor: 'e'}, {p: [3, 1], label: '$Q$', anchor: 's'}]),
      answer: {type: 'point', value: [2, 0]},
      hint: 'Draw a line through $(2, 2)$ and $(2, 1)$, and another through $(6, 4)$ and $(4, 2)$. Where do they cross?',
      solution: ['The line through $(2, 2)$ and $(2, 1)$ is $x = 2$.', 'The line through $(6, 4)$ and $(4, 2)$ goes down $2$ for every $2$ across, so it reaches $(2, 0)$.', 'They cross at $(2, 0)$, so the centre is $(2, 0)$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'A rectangular photograph measures $8$ cm by $6$ cm. It is enlarged with scale factor $2.5$. Find the area of the enlarged photograph.',
      answer: {type: 'number', value: 300, unit: 'cm²'},
      hint: 'Find the new length and width first. Do not just multiply the old area by $2.5$.',
      solution: ['New length: $8 \\times 2.5 = 20$ cm; new width: $6 \\times 2.5 = 15$ cm', 'Area $= 20 \\times 15 = 300$ cm$^2$']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'A photograph is $8$ cm wide and $6$ cm tall. It is enlarged so that the width becomes $20$ cm. Find the height of the enlarged photograph.',
      answer: {type: 'number', value: 15, unit: 'cm'},
      hint: 'Work out the scale factor from the widths first, then apply it to the height.',
      solution: ['Scale factor $= \\dfrac{20}{8} = 2.5$', 'New height $= 6 \\times 2.5 = 15$ cm']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'Triangle $ABC$ has $A(2, 1)$, $B(4, 1)$ and $C(4, 3)$. It is enlarged with scale factor $3$ and centre $(1, 0)$. Find the coordinates of $C^\\prime$, the image of $C$.',
      figure: gridFig([{pts: [[2, 1], [4, 1], [4, 3]], color: 'blue'}],
        [{p: [2, 1], label: '$A$', anchor: 'nw'}, {p: [4, 1], label: '$B$', anchor: 'se'}, {p: [4, 3], label: '$C$', anchor: 'ne'}, {p: [1, 0], label: 'centre', anchor: 'se', color: 'yellow'}]),
      answer: {type: 'point', value: [10, 9]},
      hint: 'The centre is not the origin: find the journey from the centre to $C$ before you multiply.',
      solution: ['$C - \\text{centre} = (4 - 1,\\ 3 - 0) = (3, 3)$', 'Multiply by $3$: $(9, 9)$', '$C^\\prime = (1, 0) + (9, 9) = (10, 9)$']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Scale factor from a pair of lengths (whole, decimal and fractional factors)
      id: 'g-sf-lengths', level: 1,
      make(r) {
        const K = r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [1, 2], [1, 3], [1, 4]]);
        const m = r.int(2, 6), a = K[1] * m, b = K[0] * m;
        const u = r.pick(['cm', 'cm', 'm', 'mm']);
        const ctx = r.pick([
          `A photograph is enlarged. A side of length $${a}$ ${u} becomes $${b}$ ${u}.`,
          `A shape is enlarged from a centre. A line of length $${a}$ ${u} in the object is $${b}$ ${u} long in the image.`,
          `A model of a bridge is made to scale. A beam of length $${a}$ ${u} on the original is $${b}$ ${u} on the model.`
        ]);
        return {
          level: 1, calc: false,
          prompt: `${ctx} Find the scale factor of the enlargement. Give it as a whole number, a decimal or a fraction.`,
          answer: K[1] === 1 ? {type: 'number', value: K[0]} : {type: 'number', value: kVal(K), exact: `${K[0]}/${K[1]}`},
          hint: 'Divide the image length by the matching object length.',
          solution: [`$k = \\dfrac{\\text{image}}{\\text{object}} = \\dfrac{${b}}{${a}}$`, K[1] === 1 ? `$k = ${K[0]}$` : K[0] < K[1] ? `$k = ${kTex(K)}$ (below $1$, so the image is smaller)` : `$k = ${kTex(K)} = ${tex.num(kVal(K))}$`]
        };
      }
    },
    {
      // Image length from an object length and a scale factor
      id: 'g-image-length', level: 1,
      make(r) {
        const K = r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [1, 2], [1, 3], [1, 4], [5, 2]]);
        const m = r.int(2, 8), a = K[1] * m, b = K[0] * m;
        const u = r.pick(['cm', 'cm', 'm', 'mm']);
        const noun = r.pick(['A flag', 'A triangle', 'A logo', 'A rectangle']);
        const kt = K[1] === 1 ? `${K[0]}` : (K[1] === 3 || K[1] === 4 || r.chance(0.5)) ? kTex(K) : tex.num(kVal(K));
        return {
          level: 1, calc: false,
          prompt: `${noun} has a side of length $${a}$ ${u}. It is enlarged with scale factor $${kt}$. Find the length of the matching side of the image.`,
          answer: {type: 'number', value: b, unit: u},
          hint: 'Multiply the object length by the scale factor.',
          solution: [`Image length $= k \\times \\text{object length} = ${kt} \\times ${a}$`, `$= ${b}$ ${u}`]
        };
      }
    },
    {
      // Image of a point when the centre is the origin
      id: 'g-origin-point', level: 2,
      make(r) {
        const K = r.pick([[2, 1], [3, 1], [4, 1], [1, 2], [1, 3], [3, 2], [5, 2]]);
        const u = K[1];
        const x = u * r.nonzero(-5, 5), y = u * r.nonzero(-5, 5);
        const ix = roundTo(x * K[0] / K[1], 6), iy = roundTo(y * K[0] / K[1], 6);
        const nm = r.pick(['A', 'P', 'Q', 'T']);
        const kt = kTex(K);
        return {
          level: 2, calc: false,
          prompt: `Point $${nm}$ is at $${pt([x, y])}$. It is enlarged with scale factor $${kt}$ and centre $(0, 0)$. Write down the coordinates of the image of $${nm}$.`,
          answer: {type: 'point', value: [ix, iy]},
          hint: 'The centre is the origin, so just multiply each coordinate by the scale factor.',
          solution: [`$(${tex.num(x)} \\times ${kt},\\ ${tex.num(y)} \\times ${kt})$`, `$= ${pt([ix, iy])}$`]
        };
      }
    },
    {
      // Image of a vertex of a drawn triangle, centre not the origin
      id: 'g-centre-point', level: 2,
      make(r) {
        const K = r.pick([[2, 1], [3, 1], [2, 1], [1, 2]]);
        const u = K[1] === 2 ? 2 : 1;
        const C = [r.int(0, 2), r.int(0, 2)];
        const a = u * r.int(1, 2), b = u * r.int(1, 2), w = u * r.int(1, 2), h = u * r.int(1, 2);
        const V = {P: [C[0] + a, C[1] + b], Q: [C[0] + a + w, C[1] + b], R: [C[0] + a, C[1] + b + h]};
        const nm = r.pick(['P', 'Q', 'R']);
        const v = V[nm], d = [v[0] - C[0], v[1] - C[1]], k = kVal(K);
        const nd = [roundTo(d[0] * k, 6), roundTo(d[1] * k, 6)], img = [C[0] + nd[0], C[1] + nd[1]];
        const kt = kTex(K);
        return {
          level: 2, calc: false,
          prompt: `Triangle $PQR$ is shown, with the centre of enlargement $C$ at $${pt(C)}$. The triangle is enlarged with scale factor $${kt}$. Find the coordinates of the image of $${nm}$.`,
          figure: gridFig([{pts: [V.P, V.Q, V.R], color: 'blue'}],
            [{p: V.P, label: '$P$', anchor: 'nw'}, {p: V.Q, label: '$Q$', anchor: 'se'}, {p: V.R, label: '$R$', anchor: 'nw'}, {p: C, label: '$C$', anchor: 'se', color: 'yellow'}]),
          answer: {type: 'point', value: img},
          hint: `Find the journey from $C$ to $${nm}$, multiply it by the scale factor, then start again from $C$.`,
          solution: [`$${nm} - C = ${pt(d)}$`, `Multiply by $${kt}$: $${pt(nd)}$`, `$${nm}^\\prime = ${pt(C)} + ${pt(nd)} = ${pt(img)}$`]
        };
      }
    },
    {
      // Find the centre from a point, its image and the scale factor
      id: 'g-find-centre', level: 3,
      make(r) {
        const K = r.pick([[2, 1], [3, 1], [1, 2]]);
        const u = K[1] === 2 ? 2 : 1;
        const C = [r.int(-3, 4), r.int(-3, 4)];
        let d;
        do { d = [u * r.int(-3, 3), u * r.int(-3, 3)]; } while (d[0] === 0 && d[1] === 0);
        const k = kVal(K);
        const A = [C[0] + d[0], C[1] + d[1]], B = [C[0] + roundTo(d[0] * k, 6), C[1] + roundTo(d[1] * k, 6)];
        const kt = kTex(K), km1 = K[0] === 1 ? '-\\frac{1}{2}' : `${K[0] - 1}`;
        const AB = [B[0] - A[0], B[1] - A[1]], CA = [roundTo(AB[0] / (k - 1), 6), roundTo(AB[1] / (k - 1), 6)];
        return {
          level: 3, calc: false,
          prompt: `An enlargement with scale factor $${kt}$ maps the point $A${pt(A)}$ to $A^\\prime${pt(B)}$. Find the coordinates of the centre of the enlargement.`,
          answer: {type: 'point', value: C},
          hint: 'The centre, $A$ and $A^\\prime$ lie on one line. Think about how far $A^\\prime$ has moved from $A$ compared with how far $A$ is from the centre.',
          solution: [`The centre $C$, $A$ and $A^\\prime$ lie on one line, and $A^\\prime$ is ${kt} times as far from $C$ as $A$ is: $C A^\\prime = ${kt}\\, CA$. So the move from $A$ to $A^\\prime$ is $(${kt} - 1)\\, CA = ${km1}\\, CA$.`, `$A^\\prime - A = ${pt(AB)}$, so $A - C = ${pt(AB)} \\div ${par(K[0] === 1 ? -0.5 : K[0] - 1)} = ${pt(CA)}$`, `$C = A - ${pt(CA)} = ${pt(C)}$`]
        };
      }
    },
    {
      // Area or a side of an enlarged rectangle (work out the new lengths first)
      id: 'g-rect-area', level: 3,
      make(r) {
        const K = r.pick([[2, 1], [3, 1], [3, 2], [5, 2], [4, 1]]);
        const e = K[1] === 2 ? 2 : 1;
        const a = e * r.int(2, 6), b = e * r.int(2, 5);
        if (a === b) return this.make(r);
        const k = kVal(K), A = a * k, B = b * k;
        const kt = K[1] === 1 ? `${K[0]}` : tex.num(k);
        const noun = r.pick(['photograph', 'poster', 'tile', 'flag']);
        const what = r.pick(['area', 'perimeter']);
        const ans = what === 'area' ? roundTo(A * B, 6) : roundTo(2 * (A + B), 6);
        return {
          level: 3, calc: false,
          prompt: `A rectangular ${noun} measures $${a}$ cm by $${b}$ cm. It is enlarged with scale factor $${kt}$. Find the ${what} of the enlarged ${noun}.`,
          answer: {type: 'number', value: ans, unit: what === 'area' ? 'cm²' : 'cm'},
          hint: 'Find the new length and width first, then work out the' + (what === 'area' ? ' area' : ' perimeter') + '.',
          solution: [`New length: $${a} \\times ${kt} = ${tex.num(A)}$ cm; new width: $${b} \\times ${kt} = ${tex.num(B)}$ cm`,
            what === 'area' ? `Area $= ${tex.num(A)} \\times ${tex.num(B)} = ${tex.num(ans)}$ cm$^2$` : `Perimeter $= 2(${tex.num(A)} + ${tex.num(B)}) = ${tex.num(ans)}$ cm`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The big idea', layout: 'figure', figure: {view: [-0.6, 10.2, -0.6, 4], equal: true},
        beats: [
          {say: 'Photocopiers and maps make copies of a shape, bigger or smaller, with exactly the same look.',
            do: [{title: 'Enlargement'}, {draw: [{rect: [[0, 0], 2, 1.5], color: 'blue', fill: true}, {label: [1, -0.1], text: '$2$', anchor: 's'}, {label: [2.1, 0.75], text: '$1.5$', anchor: 'e'}]}]},
          {say: 'Enlarge it by a scale factor of two, and every length doubles. Two becomes four, one point five becomes three.',
            do: [{draw: [{rect: [[4, 0], 4, 3], color: 'green', fill: true}, {label: [6, -0.1], text: '$4$', anchor: 's'}, {label: [8.1, 1.5], text: '$3$', anchor: 'e'}]}]},
          {say: 'The shape looks the same. Lengths are multiplied by the scale factor, but angles never change.',
            do: [{text: 'Lengths $\\times$ scale factor. Angles stay the same.', tone: 'accent'}]},
          {say: 'But where does the copy go? That depends on a special fixed point, the centre of enlargement.',
            do: [{text: 'An enlargement needs a **centre** and a **scale factor**.'}]}
        ]
      },
      {
        chapter: 'Drawing it', layout: 'split', figure: {view: [-0.5, 8, -0.5, 5.5], equal: true, axes: true, grid: true, ticks: 1}, beats: [
          {say: 'The centre is at one, one. Enlarge triangle P Q R by scale factor two.',
            do: [{title: 'Enlarge by scale factor 2'}, {draw: [{poly: [[2, 2], [4, 2], [2, 3]], color: 'blue', fill: true}, {point: [1, 1], color: 'yellow', label: '$C$', anchor: 'sw'}, {point: [2, 2], label: '$P$', anchor: 'sw', color: 'white'}, {point: [4, 2], label: '$Q$', anchor: 'se', color: 'white'}, {point: [2, 3], label: '$R$', anchor: 'nw', color: 'white'}]}]},
          {say: 'First draw a straight line from the centre through each corner. The image corners will sit on these lines.',
            do: [{draw: [{seg: [[1, 1], [3, 3]], color: 'muted', dashed: true}, {seg: [[1, 1], [7, 3]], color: 'muted', dashed: true}, {seg: [[1, 1], [3, 5]], color: 'muted', dashed: true}]}]},
          {say: 'P is one across and one up from the centre. Doubled, that is two across and two up, so P dash is at three, three.',
            do: [{math: 'P: (1, 1) \\times 2 = (2, 2)', id: 'p1'}, {math: 'P^\\prime = (3, 3)', id: 'p2'}, {draw: {point: [3, 3], color: 'pink', label: '$P^\\prime$', anchor: 'ne'}}]},
          {say: 'Q is three across and one up. Doubled, that is six across and two up, so Q dash is at seven, three.',
            do: [{math: 'Q: (3, 1) \\times 2 = (6, 2)', id: 'q1'}, {math: 'Q^\\prime = (7, 3)', id: 'q2'}, {draw: {point: [7, 3], color: 'pink', label: '$Q^\\prime$', anchor: 'se'}}]},
          {say: 'R is one across and two up. Doubled, it is two across and four up, which gives R dash at three, five.',
            do: [{math: 'R: (1, 2) \\times 2 = (2, 4)', id: 'r1'}, {math: 'R^\\prime = (3, 5)', id: 'r2'}, {draw: {point: [3, 5], color: 'pink', label: '$R^\\prime$', anchor: 'e'}}]},
          {say: 'Join the three new corners, and the enlargement is complete.',
            do: [{clear: 'board'}, {draw: {poly: [[3, 3], [7, 3], [3, 5]], color: 'green', fill: true}}]},
          {say: 'Check: P Q is two long, and P dash Q dash is four long. Twice as long.',
            do: [{math: 'PQ = 2,\\quad P^\\prime Q^\\prime = 4', id: 'chk'}, {box: 'chk'}]}
        ]
      },
      {
        chapter: 'The method', layout: 'board', beats: [
          {say: 'Find the journey from the centre to the point. Multiply it by the scale factor. Then start at the centre again.',
            do: [{title: 'Image of a point'}, {math: 'P^\\prime = C + k\\,(P - C)', id: 'f'}, {box: 'f'}]},
          {say: 'Enlarge the point four, three by scale factor three, centre one, two. The journey from the centre is three across, one up.',
            do: [{math: 'P(4, 3),\\ C(1, 2),\\ k = 3', id: 'e1'}, {math: 'P - C = (3, 1)', id: 'e2'}]},
          {say: 'Multiply the journey by three, to get nine across and three up. Add it to the centre: ten, five.',
            do: [{math: '3 \\times (3, 1) = (9, 3)', id: 'e3'}, {math: 'P^\\prime = (1, 2) + (9, 3) = (10, 5)', id: 'e4'}, {box: 'e4'}]},
          {say: 'Be careful. If the centre is not the origin, you cannot just multiply the coordinates. That gives twelve, nine, which is wrong.',
            do: [{math: '(4, 3) \\to (12, 9)', id: 'w', note: 'wrong: centre is not the origin'}, {strike: 'w'}]},
          {say: 'Your turn. Enlarge five, one by scale factor two, with centre three, zero.',
            do: [{clear: 'board'}, {math: 'P(5, 1),\\ C(3, 0),\\ k = 2', id: 't1'}, {try: 'Find $P^\\prime$.', seconds: 8}]},
          {say: 'The journey is two across and one up. Doubled it is four and two, and from the centre that lands on seven, two.',
            do: [{answer: '$(5,1)-(3,0) = (2,1)$, doubled $(4,2)$, so $P^\\prime = (3,0)+(4,2) = (7,2)$'}]}
        ]
      },
      {
        chapter: 'Fractions', layout: 'split', figure: {view: [-1, 7.5, -1, 7], equal: true, axes: true, grid: true, ticks: 1}, beats: [
          {say: 'What if the scale factor is a half? Now each corner moves to half its distance from the centre, here the origin.',
            do: [{title: 'Scale factor one half'}, {draw: [{poly: [[2, 2], [6, 2], [6, 6]], color: 'blue', fill: true}, {point: [0, 0], color: 'yellow', label: '$O$', anchor: 'sw'}]}, {text: 'Centre: the origin.'}]},
          {say: 'The corner at six, six is six across and six up. Half of that is three across and three up.',
            do: [{draw: {seg: [[0, 0], [6, 6]], color: 'muted', dashed: true}}, {math: '(6, 6) \\times \\tfrac{1}{2} = (3, 3)', id: 'h1'}]},
          {say: 'The corner at six, two halves to three, one. And the corner at two, two halves to one, one.',
            do: [{math: '(6, 2) \\to (3, 1)', id: 'h2'}, {math: '(2, 2) \\to (1, 1)', id: 'h3'}, {draw: [{seg: [[0, 0], [6, 2]], color: 'muted', dashed: true}, {seg: [[0, 0], [2, 2]], color: 'muted', dashed: true}]}]},
          {say: 'Join them up. The image is a smaller copy sitting closer to the centre.',
            do: [{draw: {poly: [[1, 1], [3, 1], [3, 3]], color: 'green', fill: true}}]},
          {say: 'A scale factor between zero and one makes the shape smaller. It is still called an enlargement.',
            do: [{text: 'Scale factor below $1$: smaller image.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Finding the centre', layout: 'figure', figure: {view: [-1, 8, -1.5, 5], equal: true, axes: true, grid: true, ticks: 1}, beats: [
          {say: 'Sometimes you are given both shapes and must find the centre. Here is the big triangle in blue and its image in green.',
            do: [{title: 'Find the centre'}, {draw: [{poly: [[2, 2], [6, 2], [6, 4]], color: 'blue', fill: true}, {poly: [[2, 1], [4, 1], [4, 2]], color: 'green', fill: true}]}]},
          {say: 'Draw a line through the top left corner and its image, and carry on.',
            do: [{draw: {line: [[2, 2], [2, 1]], id: 'l1', color: 'yellow'}}]},
          {say: 'Now a line through the top right corner and its image.',
            do: [{draw: {line: [[6, 4], [4, 2]], id: 'l2', color: 'yellow'}}]},
          {say: 'And a third line, through the bottom right corner and its image. All three lines meet at one point, two, zero.',
            do: [{draw: [{line: [[6, 2], [4, 1]], id: 'l3', color: 'yellow'}, {point: [2, 0], color: 'pink', label: '$(2, 0)$', anchor: 'se'}]}]},
          {say: 'That point is the centre. The bottom edge shrinks from four to two, so the scale factor is two over four, one half.',
            do: [{math: 'k = \\dfrac{2}{4} = \\dfrac{1}{2}', id: 'k'}]},
          {say: 'So the full description is: an enlargement, scale factor one half, centre two, zero.',
            do: [{math: '\\text{Enlargement, } k = \\tfrac{1}{2},\\ \\text{centre } (2, 0)', id: 'full'}, {box: 'full'}]}
        ]
      },
      {
        chapter: 'Common slips', layout: 'split', figure: {view: [-0.4, 10.4, -0.5, 4.5], equal: true}, beats: [
          {say: 'Two slips to avoid. This rectangle is three by two. Enlarge it by scale factor two, and the image is six by four.',
            do: [{title: 'Multiply, do not add'}, {draw: [{rect: [[0, 0], 3, 2], color: 'blue', fill: true}, {rect: [[4, 0], 6, 4], color: 'green', fill: true}]},
              {draw: [{label: [1.5, -0.1], text: '$3$', anchor: 's'}, {label: [3.1, 1], text: '$2$', anchor: 'e'}, {label: [7, -0.1], text: '$6$', anchor: 's'}, {label: [10.1, 2], text: '$4$', anchor: 'e'}]}]},
          {say: 'Slip one: adding the scale factor. Three plus two is five, not six. A scale factor multiplies.',
            do: [{math: '3 + 2 = 5', id: 'a1', note: 'wrong: add'}, {strike: 'a1'}, {math: '3 \\times 2 = 6', id: 'a2'}]},
          {say: 'Slip two: the area. The area is six times four, which is twenty four, not six times two.',
            do: [{math: '6 \\times 2 = 12', id: 'b1', note: 'wrong: area'}, {strike: 'b1'}, {math: '6 \\times 4 = 24', id: 'b2'}, {draw: [{label: [1.5, 1], text: 'area $6$', anchor: 'c'}, {label: [7, 2], text: 'area $24$', anchor: 'c'}]}]},
          {say: 'So always find the new lengths first, and then work out the area from them.',
            do: [{text: 'New lengths first. Then the area.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Exam question', layout: 'board', beats: [
          {say: 'Exam style. Triangle A B C has corners two, one, four, one and four, three. Enlarge it by scale factor three, centre one, zero.',
            do: [{title: 'Exam question'}, {math: 'A(2,1),\\ B(4,1),\\ C(4,3)', id: 'x1'}, {math: 'k = 3,\\ C_0 = (1, 0)', id: 'x2'}]},
          {say: 'Take corner C. The journey from the centre is three across and three up.',
            do: [{math: 'C - C_0 = (3, 3)', id: 'x3'}]},
          {say: 'Multiply by three to get nine and nine. Add the centre, and C dash is at ten, nine.',
            do: [{math: '3 \\times (3, 3) = (9, 9)', id: 'x4'}, {math: 'C^\\prime = (1, 0) + (9, 9) = (10, 9)', id: 'x5'}, {box: 'x5'}]},
          {say: 'Corner A is one across and one up, giving A dash at four, three. Side A B is two, so A dash B dash is six.',
            do: [{math: 'A^\\prime = (1, 0) + (3, 3) = (4, 3)', id: 'x6'}, {math: 'A^\\prime B^\\prime = 3 \\times 2 = 6', id: 'x7'}]}
        ]
      },
      {
        chapter: 'Recap', layout: 'board', beats: [
          {say: 'To recap. An enlargement has a centre and a scale factor. Lengths are multiplied, angles stay the same.',
            do: [{clear: 'board'}, {title: 'Recap'}, {math: 'P^\\prime = C + k\\,(P - C)', id: 'r1'}, {box: 'r1'}]},
          {say: 'Above one the shape grows, below one it shrinks. To find the scale factor, divide image length by object length.',
            do: [{text: '$k > 1$ bigger, $k < 1$ smaller.'}, {math: 'k = \\dfrac{\\text{image}}{\\text{object}}', id: 'r2'}]},
          {say: 'To find the centre, join each corner to its image: the lines cross at the centre.',
            do: [{text: 'Lines through matching corners meet at the **centre**.', tone: 'accent'}]}
        ]
      }
    ]
  }
};
