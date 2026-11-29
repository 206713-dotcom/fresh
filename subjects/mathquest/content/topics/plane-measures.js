// Units, perimeter and area (0580 C5.1/C5.2/C5.5, 0607 C6.1/C6.2/C6.5): metric units of length, mass,
// capacity, area and volume and converting between them; perimeter and area of rectangles, triangles,
// parallelograms and trapezia; compound shapes made from them. Circles, arcs and sectors are left to
// 'circles'; surface area and volume of solids to 'solids'.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const UNITS = ['cm', 'cm', 'm', 'mm'];
const n = x => tex.num(roundTo(x, 6));
const cap = s => s[0].toUpperCase() + s.slice(1);
/** Calculator display: truncated (not rounded) to `d` decimal places, then "…". */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
/** A quotient as a calculator shows it: exact with at most 3 decimal places, else truncated with "…". */
const quot = x => (Number.isInteger(roundTo(x * 1000, 6)) ? n(x) : calc(x));
/** Scale factor so a W × H shape fits in mw × mh units (practice cards stay landscape). */
const fit = (W, H, mw = 6, mh = 4) => Math.min(mw / W, mh / H);
const ink = (text, unknown) => (text === unknown ? 'pink' : 'white');
const lab = (items, at, text, anchor, color = 'white') => { if (text) items.push({label: at, text, anchor, color}); };

/** Rectangle l across by w up, to scale. */
function rectFig(l, w, {across = '', up = '', unknown = ''} = {}) {
  const k = fit(l, w), L = Math.max(1.6, l * k), W = Math.max(1.2, w * k);
  const items = [{rect: [[0, 0], L, W], color: 'blue', fill: true}];
  lab(items, [L / 2, 0], across, 's', ink(across, unknown));
  lab(items, [0, W / 2], up, 'w', ink(up, unknown));
  return {view: [-1.9, L + 0.6, -1, W + 0.5], equal: true, items};
}

/** Triangle on base b with its apex above the point p along the base (p > b: the height falls outside, on the
 *  base extended), perpendicular height h dashed in yellow; `left` labels the side from the first corner. */
function triFig(b, h, p, {base = '', height = '', left = '', names = null, unknown = ''} = {}) {
  const k = fit(Math.max(b, p), h), B = b * k, H = h * k, P = p * k;
  const items = [{poly: [[0, 0], [B, 0], [P, H]], color: 'blue', fill: true},
    {seg: [[P, 0], [P, H]], color: 'yellow', dashed: true}, {angle: [[0, 0], [P, 0], [P, H]], right: true, color: 'muted'}];
  if (P > B) items.push({seg: [[B, 0], [P, 0]], color: 'muted', dashed: true});
  lab(items, [B / 2, 0], base, 's', ink(base, unknown));
  lab(items, [P, H / 2], height, P > B || P < B / 2 ? 'e' : 'w', unknown === height ? 'pink' : 'yellow');
  lab(items, [P / 2, H / 2], left, 'nw', ink(left, unknown));
  if (names) {
    items.push({point: [0, 0], label: `$${names[0]}$`, anchor: 'sw', color: 'white'}, {point: [B, 0], label: `$${names[1]}$`, anchor: 's', color: 'white'},
      {point: [P, H], label: `$${names[2]}$`, anchor: 'n', color: 'white'});
  }
  return {view: [-1.4, Math.max(B, P) + 1.9, -1, H + 0.7], equal: true, items};
}

/** Parallelogram: base b, perpendicular height h, top edge shifted right by `off` (off < b). */
function paraFig(b, h, off, {base = '', height = '', side = '', unknown = ''} = {}) {
  const k = fit(b + off, h), B = b * k, H = h * k, S = off * k;
  const items = [{poly: [[0, 0], [B, 0], [B + S, H], [S, H]], color: 'blue', fill: true},
    {seg: [[S, 0], [S, H]], color: 'yellow', dashed: true}, {angle: [[B, 0], [S, 0], [S, H]], right: true, color: 'muted'}];
  lab(items, [B / 2, 0], base, 's', ink(base, unknown));
  lab(items, [S, H / 2], height, 'e', unknown === height ? 'pink' : 'yellow');
  lab(items, [B + S / 2, H / 2], side, 'e', ink(side, unknown));
  return {view: [-0.9, B + S + 1.9, -1, H + 0.6], equal: true, items};
}

/** Trapezium: top a, bottom b, height h; the top starts `s` along from the bottom-left corner (0 ≤ s ≤ b − a). */
function trapFig(a, b, h, s, {top = '', bottom = '', height = '', unknown = ''} = {}) {
  const k = fit(b, h), A = a * k, B = b * k, H = h * k, S = s * k, slant = S > 0.01;
  const items = [{poly: [[0, 0], [B, 0], [S + A, H], [S, H]], color: 'blue', fill: true}];
  if (slant) items.push({seg: [[S, 0], [S, H]], color: 'yellow', dashed: true});
  items.push({angle: [[B, 0], [S, 0], [S, H]], right: true, color: 'muted'});
  lab(items, [S + A / 2, H], top, 'n', ink(top, unknown));
  lab(items, [B / 2, 0], bottom, 's', ink(bottom, unknown));
  lab(items, slant ? [S, H / 2] : [0, H / 2], height, slant ? 'e' : 'w', unknown === height ? 'pink' : 'yellow');
  return {view: [slant ? -0.9 : -1.9, B + 0.9, -1, H + 0.6], equal: true, items};
}

/** L-shape: a W × H rectangle with a w × h corner cut from the top right (mirror: top left). */
function lFig(W, H, w, h, {mirror = false, bottom = '', side = '', top = '', short = ''} = {}) {
  const k = fit(W, H, 5.5, 4.2), X = x => (mirror ? (W - x) * k : x * k), Y = y => y * k;
  const pts = [[0, 0], [W, 0], [W, H - h], [W - w, H - h], [W - w, H], [0, H]].map(([x, y]) => [X(x), Y(y)]);
  const items = [{poly: pts, color: 'blue', fill: true}];
  lab(items, [X(W / 2), 0], bottom, 's');
  lab(items, [X(0), Y(H / 2)], side, mirror ? 'e' : 'w');
  lab(items, [X((W - w) / 2), Y(H)], top, 'n');
  lab(items, [X(W), Y((H - h) / 2)], short, mirror ? 'w' : 'e');
  return {view: [-1.9, W * k + 1.9, -1, H * k + 0.6], equal: true, items};
}

/** Video: a zigzag tracing the 9 inner grid lines of a 6 × 6 square, one way (vertical) or the other. */
const zig = vertical => {
  const pts = [];
  for (let i = 1; i <= 9; i++) for (const e of i % 2 ? [0, 6] : [6, 0]) pts.push(vertical ? [roundTo(0.6 * i, 2), e] : [e, roundTo(0.6 * i, 2)]);
  return pts;
};
const PARA = [[0, 0], [6, 0], [8, 4], [2, 4]];
const LROOM = [[0, 0], [6, 0], [6, 3], [3, 3], [3, 5], [0, 5]];

// Conversions: [big, small, factor, big word, small word, "1 big" word, context]
const CONV = [
  ['km', 'm', 1000, 'kilometres', 'metres', 'km', q => `A cycle route is ${q} long.`],
  ['m', 'cm', 100, 'metres', 'centimetres', 'm', q => `A plank of wood is ${q} long.`],
  ['cm', 'mm', 10, 'centimetres', 'millimetres', 'cm', q => `A screw is ${q} long.`],
  ['m', 'mm', 1000, 'metres', 'millimetres', 'm', q => `A shelf is ${q} long.`],
  ['kg', 'g', 1000, 'kilograms', 'grams', 'kg', q => `A bag of rice has a mass of ${q}.`],
  ['litres', 'ml', 1000, 'litres', 'millilitres', 'litre', q => `A bottle holds ${q} of water.`]
];

export default {
  id: 'plane-measures',
  title: 'Units, perimeter and area',
  unit: 'mensuration',
  tier: 'core',
  requires: ['ratio'],
  syllabus: {'0580': ['C5.1', 'C5.2', 'C5.5', 'E5.1', 'E5.2', 'E5.5'], '0607': ['C6.1', 'C6.2', 'C6.5', 'E6.1', 'E6.2', 'E6.5']},
  summary: 'Convert between metric units, including units of area, and find the perimeter and area of rectangles, triangles, parallelograms, trapezia and compound shapes.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'How much fencing goes round a garden, how much turf covers it, how many tiles fit on a floor: these are perimeter and area questions. Getting the units right is half the job.',
    sections: [
      {
        title: 'Metric units and converting',
        body: [
          'Length is measured in millimetres, centimetres, metres and kilometres; mass in grams and kilograms; capacity in millilitres and litres.',
          'The units are linked by $10$, $100$ or $1000$: $1$ cm $= 10$ mm, $1$ m $= 100$ cm, $1$ km $= 1000$ m, $1$ kg $= 1000$ g and $1$ litre $= 1000$ ml.',
          'To change to a **smaller** unit, multiply: you need more of the smaller pieces. To change to a **bigger** unit, divide. So $3.7$ km $= 3700$ m and $450$ g $= 0.45$ kg.'
        ],
        tip: 'Sense check: the same amount in a smaller unit is a bigger number. $85$ mm is $8.5$ cm, not $850$ cm.'
      },
      {
        title: 'Units of area and volume',
        body: [
          'Area is counted in squares: mm², cm², m², km². A square $1$ cm by $1$ cm is $10$ mm by $10$ mm, so it holds $10 \\times 10 = 100$ squares of $1$ mm². So $1$ cm² $= 100$ mm², not $10$.',
          'In the same way $1$ m² $= 100 \\times 100 = 10\\,000$ cm² and $1$ km² $= 1000 \\times 1000 = 1\\,000\\,000$ m². For area, **square the length factor**.',
          'Volume has three lengths, so cube the factor: $1$ m³ $= 100^3 = 1\\,000\\,000$ cm³. For capacity, $1$ cm³ $= 1$ ml, so $1$ litre $= 1000$ cm³ and $1$ m³ $= 1000$ litres.'
        ],
        formula: '1 \\text{ m}^2 = 100^2 \\text{ cm}^2 = 10\\,000 \\text{ cm}^2',
        tip: 'Put every length in the same unit before you multiply: a strip $2$ m by $45$ cm is $200 \\times 45 = 9000$ cm², not $90$.'
      },
      {
        title: 'Perimeter and area of the basic shapes',
        body: [
          '**Perimeter** is the distance all the way round the edge: add the lengths of every side. It is a length, so it is measured in cm, m, …',
          '**Area** is the amount of surface inside, counted in unit squares. A rectangle $5$ cm by $3$ cm holds three rows of five $1$ cm squares, so its area is $5 \\times 3 = 15$ cm².',
          'A **parallelogram** can be cut and rearranged into a rectangle: slice a triangle off one end and slide it to the other. So $A = bh$, where $h$ is the **perpendicular height**, measured at right angles to the base, not along the sloping side.',
          'A diagonal cuts a parallelogram into two identical triangles, so a **triangle** has half the area: $A = \\frac{1}{2}bh$.'
        ],
        formula: 'A = bh \\qquad A = \\tfrac{1}{2}bh',
        tip: 'The height always meets the base at a right angle. In a triangle with an obtuse angle, it can fall outside the triangle, on the base extended.'
      },
      {
        title: 'Trapezia and compound shapes',
        body: [
          'A **trapezium** has one pair of parallel sides, $a$ and $b$, a perpendicular distance $h$ apart. Two copies, one turned upside down, fit together into a parallelogram with base $a + b$. So one trapezium has area $\\frac{1}{2}(a + b)h$.',
          'A **compound shape** is made from simpler ones. Work out any missing lengths from the ones you know, split the shape into rectangles and triangles, and add the areas. Sometimes it is quicker to subtract: a big rectangle minus the piece that is missing.',
          'For the perimeter of a compound shape, go all the way round and add every side, including the ones you had to work out.'
        ],
        formula: 'A = \\tfrac{1}{2}(a + b)h',
        tip: 'In context questions, read what is asked: boxes and tins come in whole numbers, so if you need $12.5$ boxes, you must buy $13$.'
      }
    ],
    keyFacts: [
      {label: 'Rectangle', tex: 'A = l \\times w'},
      {label: 'Parallelogram ($h$ perpendicular to $b$)', tex: 'A = bh'},
      {label: 'Triangle', tex: 'A = \\tfrac{1}{2}bh'},
      {label: 'Trapezium (parallel sides $a$ and $b$)', tex: 'A = \\tfrac{1}{2}(a + b)h'},
      {label: 'Length and area units', tex: '1 \\text{ m} = 100 \\text{ cm}, \\quad 1 \\text{ m}^2 = 10\\,000 \\text{ cm}^2'},
      {label: 'Volume and capacity', tex: '1 \\text{ cm}^3 = 1 \\text{ ml}, \\quad 1 \\text{ m}^3 = 1000 \\text{ litres}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Area and perimeter of a parallelogram',
      level: 1,
      question: 'A parallelogram has a base of $9$ cm, sloping sides of $7$ cm and a perpendicular height of $5$ cm. Find (a) its area, (b) its perimeter.',
      steps: [
        {text: 'For the area we need the height at right angles to the base, which is $5$ cm. The sloping side, $7$ cm, is not the height.', tex: 'A = b \\times h = 9 \\times 5'},
        {text: 'Multiply. Area counts squares, so the unit is cm².', tex: 'A = 45 \\text{ cm}^2'},
        {text: 'The perimeter is the distance round the edge: two bases and two sloping sides. The height is not an edge, so it is not used here.', tex: 'P = 9 + 7 + 9 + 7 = 32 \\text{ cm}'}
      ],
      answer: '(a) $45$ cm² (b) $32$ cm'
    },
    {
      title: 'A trapezium, in two units',
      level: 2,
      question: 'A flower bed is a trapezium. Its parallel sides are $3.5$ m and $6.5$ m, and they are $2.4$ m apart. Find its area (a) in m², (b) in cm².',
      steps: [
        {text: 'The parallel sides are $a$ and $b$; the distance between them is the perpendicular height $h$.', tex: 'A = \\tfrac{1}{2}(a + b)h = \\tfrac{1}{2}(3.5 + 6.5) \\times 2.4'},
        {text: 'Add the parallel sides first (the bracket), halve, then multiply by the height.', tex: 'A = \\tfrac{1}{2} \\times 10 \\times 2.4 = 5 \\times 2.4 = 12 \\text{ m}^2'},
        {text: 'A square metre is $100$ cm by $100$ cm, which is $10\\,000$ cm². Square centimetres are smaller, so multiply.', tex: '12 \\times 10\\,000 = 120\\,000 \\text{ cm}^2'},
        {text: 'Sense check: the area in cm² should be a much bigger number than the same area in m². It is.'}
      ],
      answer: '(a) $12$ m² (b) $120\\,000$ cm²'
    },
    {
      title: 'Exam-style: tiling an L-shaped floor',
      level: 3,
      question: 'An L-shaped room is made by removing a $3$ m by $2$ m rectangle from one corner of a $6$ m by $5$ m rectangle. (a) Find the perimeter of the room. (b) Find the area of the floor. (c) The floor is covered with square tiles of side $40$ cm, sold in boxes of $12$. Assuming no tiles are wasted, how many boxes must be bought?',
      steps: [
        {text: 'Cutting out a corner does not change the perimeter: the two edges removed ($3$ m and $2$ m) are replaced by two new edges of exactly the same lengths. Adding all six sides confirms it.', tex: 'P = 6 + 3 + 3 + 2 + 3 + 5 = 22 \\text{ m}'},
        {text: 'For the area, take the big rectangle and subtract the corner that is missing.', tex: 'A = 6 \\times 5 - 3 \\times 2 = 30 - 6 = 24 \\text{ m}^2'},
        {text: 'Work in one unit. Each tile is $40$ cm $= 0.4$ m square.', tex: '0.4 \\times 0.4 = 0.16 \\text{ m}^2'},
        {text: 'Divide the floor area by the area of one tile.', tex: '24 \\div 0.16 = 150 \\text{ tiles}'},
        {text: 'You cannot buy half a box, and $12$ boxes would not be enough, so round **up**.', tex: '150 \\div 12 = 12.5 \\Rightarrow 13 \\text{ boxes}'}
      ],
      answer: '(a) $22$ m (b) $24$ m² (c) $13$ boxes'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Converting an area with the length factor: $2.5$ m² $= 2.5 \\times 100 = 250$ cm².',
      right: '$1$ m² $= 100 \\times 100 = 10\\,000$ cm², so $2.5$ m² $= 25\\,000$ cm².',
      why: 'A square metre is $100$ cm long **and** $100$ cm wide, so it holds $100$ rows of $100$ squares. Multiplying by $100$ converts only one of the two lengths.'
    },
    {
      wrong: 'Using the sloping side as the height: a parallelogram with base $10$ cm, sloping sides $7$ cm and height $5$ cm has area $10 \\times 7 = 70$ cm².',
      right: '$A = b \\times h = 10 \\times 5 = 50$ cm², with the perpendicular height.',
      why: 'Cutting and sliding the parallelogram makes a rectangle $10$ by $5$, not $10$ by $7$. The more it leans, the longer the sloping side, but the height and the area do not change.'
    },
    {
      wrong: 'Multiplying lengths in different units: a strip $2$ m long and $45$ cm wide has area $2 \\times 45 = 90$ cm².',
      right: 'Convert first: $200 \\times 45 = 9000$ cm², or $2 \\times 0.45 = 0.9$ m².',
      why: 'Both lengths must be in the same unit before you multiply. $90$ cm² is less than a $10$ cm by $10$ cm square: far too small for a strip $2$ m long.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Convert $3.7$ km to metres.',
      answer: {type: 'number', value: 3700, unit: 'm'},
      hint: 'Metres are smaller than kilometres, so you need more of them. How many metres make $1$ km?',
      solution: ['$1$ km $= 1000$ m. Metres are smaller, so multiply.', '$3.7 \\times 1000 = 3700$ m']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A jug holds $1.25$ litres of water. How many millilitres is this?',
      answer: {type: 'number', value: 1250, unit: 'ml'},
      hint: 'Millilitres are smaller than litres, so the number gets bigger. How many millilitres make one litre?',
      solution: ['$1$ litre $= 1000$ ml, so multiply by $1000$.', '$1.25 \\times 1000 = 1250$ ml']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find the perimeter of a rectangle $8$ cm long and $5$ cm wide.',
      figure: rectFig(8, 5, {across: '$8$ cm', up: '$5$ cm'}),
      answer: {type: 'number', value: 26, unit: 'cm'},
      hint: 'Perimeter is the distance all the way round. A rectangle has four sides: two of each length.',
      solution: ['$P = 8 + 5 + 8 + 5$', '$P = 26$ cm']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A triangle has a base of $12$ cm and a perpendicular height of $7$ cm. Find its area.',
      figure: triFig(12, 7, 4, {base: '$12$ cm', height: '$7$ cm'}),
      answer: {type: 'number', value: 42, unit: 'cm²'},
      hint: 'A triangle is half of a parallelogram with the same base and height.',
      solution: ['$A = \\tfrac{1}{2} \\times b \\times h = \\tfrac{1}{2} \\times 12 \\times 7$', '$A = \\tfrac{1}{2} \\times 84 = 42$ cm²']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A parallelogram has a base of $10$ cm, sloping sides of $7$ cm and a perpendicular height of $5$ cm. What is its area?',
      figure: paraFig(10, 5, Math.sqrt(24), {base: '$10$ cm', height: '$5$ cm', side: '$7$ cm'}),
      answer: {type: 'mcq', choices: ['$50$ cm²', '$70$ cm²', '$25$ cm²', '$34$ cm²'], correct: 0,
        why: {1: 'That is $10 \\times 7$, base times sloping side. The height must be measured at right angles to the base: $5$ cm.',
          2: 'There is no half for a parallelogram: slide the end triangle across and it is a whole rectangle. The half is for triangles.',
          3: '$34$ cm is the perimeter, $10 + 7 + 10 + 7$: a length, not an area.'}},
      hint: 'Which of the lengths meets the base at a right angle?',
      solution: ['Use the perpendicular height, not the sloping side.', '$A = b \\times h = 10 \\times 5 = 50$ cm²']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Convert $2.5$ m² to cm².',
      answer: {type: 'mcq', choices: ['$25\\,000$ cm²', '$250$ cm²', '$2500$ cm²', '$0.000\\,25$ cm²'], correct: 0,
        why: {1: 'You multiplied by $100$, the length factor. An area has two lengths: $1$ m² $= 100 \\times 100 = 10\\,000$ cm².',
          2: 'There is no $1000$ between metres and centimetres. $1$ m² $= 100 \\times 100 = 10\\,000$ cm².',
          3: 'Square centimetres are smaller than square metres, so you need more of them: multiply, do not divide.'}},
      hint: 'Picture $1$ m² as a square $100$ cm by $100$ cm. How many cm² fit inside it?',
      solution: ['$1$ m² $= 100 \\times 100 = 10\\,000$ cm²', '$2.5 \\times 10\\,000 = 25\\,000$ cm²']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Convert $4600$ cm² to m².',
      answer: {type: 'number', value: 0.46, unit: 'm²'},
      hint: 'Square metres are bigger, so the number gets smaller. How many cm² make $1$ m²?',
      solution: ['$1$ m² $= 100 \\times 100 = 10\\,000$ cm²', 'Square metres are bigger, so divide: $4600 \\div 10\\,000 = 0.46$ m²']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find the area of a trapezium with parallel sides of $7$ cm and $11$ cm, which are $4$ cm apart.',
      figure: trapFig(7, 11, 4, 1.5, {top: '$7$ cm', bottom: '$11$ cm', height: '$4$ cm'}),
      answer: {type: 'number', value: 36, unit: 'cm²'},
      hint: 'Use $A = \\tfrac{1}{2}(a + b)h$, where $a$ and $b$ are the parallel sides.',
      solution: ['$A = \\tfrac{1}{2}(7 + 11) \\times 4$', '$A = \\tfrac{1}{2} \\times 18 \\times 4 = 9 \\times 4 = 36$ cm²']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A square has an area of $49$ cm². Find its perimeter.',
      answer: {type: 'number', value: 28, unit: 'cm'},
      hint: 'Find the length of one side first: which number multiplied by itself gives $49$?',
      solution: ['Side $= \\sqrt{49} = 7$ cm', '$P = 4 \\times 7 = 28$ cm']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A trapezium has an area of $45$ cm². Its parallel sides are $6$ cm and $12$ cm. Find the perpendicular distance between them.',
      answer: {type: 'number', value: 5, unit: 'cm'},
      hint: 'Put what you know into $A = \\tfrac{1}{2}(a + b)h$, then solve for $h$.',
      solution: ['$\\tfrac{1}{2}(6 + 12) \\times h = 45$', '$9h = 45$', '$h = 45 \\div 9 = 5$ cm']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'A strip of carpet is $2.4$ m long and $35$ cm wide. Find its area in cm².',
      answer: {type: 'number', value: 8400, unit: 'cm²'},
      hint: 'Both lengths must be in the same unit before you multiply.',
      solution: ['$2.4$ m $= 240$ cm', '$A = 240 \\times 35 = 8400$ cm²']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A rectangle has a perimeter of $34$ cm and a length of $12$ cm. Find its area.',
      answer: {type: 'number', value: 60, unit: 'cm²'},
      hint: 'Find the width first: the perimeter is two lengths plus two widths.',
      solution: ['The two lengths make $2 \\times 12 = 24$ cm, so the two widths make $34 - 24 = 10$ cm.', 'Width $= 10 \\div 2 = 5$ cm', '$A = 12 \\times 5 = 60$ cm²']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'A fish tank holds $0.06$ m³ of water. How many litres is this?',
      answer: {type: 'number', value: 60, unit: 'litres'},
      hint: 'How many litres would fill a cube $1$ m long on every side? Remember $1$ cm³ is $1$ ml.',
      solution: ['$1$ m³ $= 100^3 = 1\\,000\\,000$ cm³ $= 1\\,000\\,000$ ml $= 1000$ litres', '$0.06 \\times 1000 = 60$ litres']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'In triangle $ABC$, the base $AB$ is $5$ cm and the side $AC$ is $8.5$ cm. The perpendicular height from $C$ to the line $AB$ extended is $4$ cm. Find the area of the triangle.',
      figure: triFig(5, 4, 7.5, {base: '$5$ cm', height: '$4$ cm', left: '$8.5$ cm', names: ['A', 'B', 'C']}),
      answer: {type: 'mcq', choices: ['$10$ cm²', '$21.25$ cm²', '$20$ cm²', '$15$ cm²'], correct: 0,
        why: {1: 'That uses the sloping side $AC$ as the height. The height must be at right angles to the base.',
          2: 'You forgot the half: a triangle is half of a parallelogram with the same base and height.',
          3: 'The base is $AB = 5$ cm. The dashed line only extends the base to meet the height; it is not part of the triangle.'}},
      hint: 'The base is $AB$. The height is the dashed line at right angles to it, even though it is outside the triangle.',
      solution: ['Base $AB = 5$ cm; perpendicular height $4$ cm.', '$A = \\tfrac{1}{2} \\times 5 \\times 4 = 10$ cm²']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The diagram shows a shape made from rectangles. All the corners are right angles. It is $12$ cm wide and $9$ cm tall; the top edge is $5$ cm and the short right-hand edge is $4$ cm. Find the area of the shape.',
      figure: lFig(12, 9, 7, 5, {bottom: '$12$ cm', side: '$9$ cm', top: '$5$ cm', short: '$4$ cm'}),
      answer: {type: 'number', value: 73, unit: 'cm²'},
      hint: 'Work out the two missing lengths first. Then split the shape into two rectangles, or take the missing corner away from the full rectangle.',
      solution: ['Missing sides: $12 - 5 = 7$ cm across and $9 - 4 = 5$ cm up.', 'Split: bottom rectangle $12 \\times 4 = 48$ cm², top rectangle $5 \\times 5 = 25$ cm².',
        'Area $= 48 + 25 = 73$ cm². Check: $12 \\times 9 - 7 \\times 5 = 108 - 35 = 73$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The diagram shows the plan of an L-shaped garden. All the corners are right angles. It is $14$ m wide and $10$ m long; the top edge is $6$ m and the short side edge is $4$ m. A fence is put all the way round the garden. How long is the fence?',
      figure: lFig(14, 10, 8, 6, {mirror: true, bottom: '$14$ m', side: '$10$ m', top: '$6$ m', short: '$4$ m'}),
      answer: {type: 'number', value: 48, unit: 'm'},
      hint: 'Two sides are not labelled. Work them out from the sides you know, then add all six.',
      solution: ['Missing sides: $14 - 6 = 8$ m across and $10 - 4 = 6$ m up.', '$P = 14 + 4 + 8 + 6 + 6 + 10 = 48$ m',
        'Check: this equals the perimeter of the full $14$ by $10$ rectangle, $2 \\times (14 + 10) = 48$.']
    },
    {
      id: 'q17', level: 3, calc: true,
      prompt: 'A lawn is a trapezium with parallel sides of $12$ m and $18$ m, which are $8$ m apart. One box of lawn feed covers $35$ m². How many boxes are needed to feed the whole lawn?',
      figure: trapFig(12, 18, 8, 3, {top: '$12$ m', bottom: '$18$ m', height: '$8$ m'}),
      answer: {type: 'number', value: 4},
      hint: 'Find the area of the lawn first. You cannot buy part of a box.',
      solution: ['$A = \\tfrac{1}{2}(12 + 18) \\times 8 = 15 \\times 8 = 120$ m²', '$120 \\div 35 = 3.428\\ldots$', '$3$ boxes would not be enough, so $4$ boxes are needed.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'A photograph $40$ cm by $30$ cm is mounted on a rectangular card $50$ cm by $42$ cm. Find the area of card that can still be seen. Give your answer in m².',
      answer: {type: 'number', value: 0.09, unit: 'm²'},
      hint: 'Subtract the area of the photograph from the area of the card, then convert from cm² to m².',
      solution: ['Card: $50 \\times 42 = 2100$ cm². Photograph: $40 \\times 30 = 1200$ cm².', 'Visible card: $2100 - 1200 = 900$ cm²', '$1$ m² $= 10\\,000$ cm², so $900 \\div 10\\,000 = 0.09$ m²']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'A rectangular floor is $4.2$ m long and $3.6$ m wide. It is covered with square tiles of side $30$ cm, with no gaps and no cutting. How many tiles are needed?',
      figure: rectFig(4.2, 3.6, {across: '$4.2$ m', up: '$3.6$ m'}),
      answer: {type: 'number', value: 168},
      hint: 'Change the floor lengths to centimetres. How many tiles fit along each edge?',
      solution: ['$4.2$ m $= 420$ cm and $3.6$ m $= 360$ cm.', 'Along: $420 \\div 30 = 14$ tiles. Across: $360 \\div 30 = 12$ tiles.', 'Total: $14 \\times 12 = 168$ tiles']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Length, mass and capacity: multiply to a smaller unit, divide to a bigger one
      id: 'g-convert', level: 1,
      make(r) {
        const [big, small, f, bigW, smallW, one, ctx] = r.pick(CONV);
        const down = r.chance(0.5);
        const v = down ? (f === 10 ? r.int(11, 99) / 10 : r.chance(0.5) ? r.int(11, 99) / 10 : r.int(101, 499) / 100)
          : f === 10 ? r.int(12, 98) : f === 100 ? r.int(105, 980) : r.int(12, 995) * 10;
        const ans = roundTo(down ? v * f : v / f, 6), from = down ? big : small, to = down ? small : big;
        const q = `$${n(v)}$ ${from}`, toW = down ? smallW : bigW;
        return {
          level: 1, calc: false,
          prompt: r.chance(0.5) ? `Convert ${q} to ${toW}.` : `${ctx(q)} Write this in ${toW}.`,
          answer: {type: 'number', value: ans, unit: to},
          hint: down ? `${cap(smallW)} are smaller than ${bigW}, so you need more of them. How many ${smallW} make $1$ ${one}?`
            : `${cap(bigW)} are bigger than ${smallW}, so you need fewer of them. How many ${smallW} make $1$ ${one}?`,
          solution: [`$1$ ${one} $= ${f}$ ${small}`, down ? `${cap(smallW)} are smaller, so multiply: $${n(v)} \\times ${f} = ${n(ans)}$ ${small}`
            : `${cap(bigW)} are bigger, so divide: $${n(v)} \\div ${f} = ${n(ans)}$ ${big}`]
        };
      }
    },
    {
      // Area (or perimeter) of a rectangle, triangle or parallelogram from a labelled diagram
      id: 'g-area', level: 1,
      make(r) {
        const kind = r.pick(['rect', 'rect', 'tri', 'para']), u = r.pick(UNITS), u2 = `${u}²`;
        if (kind === 'rect') {
          const l = r.int(4, 15), w = r.int(2, l - 1), per = r.chance(0.4);
          return {
            level: 1, calc: false,
            prompt: `Find the ${per ? 'perimeter' : 'area'} of a rectangle $${l}$ ${u} long and $${w}$ ${u} wide.`,
            figure: rectFig(l, w, {across: `$${l}$ ${u}`, up: `$${w}$ ${u}`}),
            answer: per ? {type: 'number', value: 2 * (l + w), unit: u} : {type: 'number', value: l * w, unit: u2},
            hint: per ? 'Perimeter is the distance all the way round: four sides, two of each length.' : 'Area counts the unit squares inside: rows times columns, so length times width.',
            solution: per ? [`$P = ${l} + ${w} + ${l} + ${w}$`, `$P = ${2 * (l + w)}$ ${u}`] : [`$A = l \\times w = ${l} \\times ${w}$`, `$A = ${l * w}$ ${u2}`]
          };
        }
        if (kind === 'tri') {
          const b = r.int(4, 16), h = r.int(3, 12), p = r.pick([0.25, 0.4, 0.6, 0.75]) * b;
          return {
            level: 1, calc: false,
            prompt: `A triangle has a base of $${b}$ ${u} and a perpendicular height of $${h}$ ${u}. Find its area.`,
            figure: triFig(b, h, p, {base: `$${b}$ ${u}`, height: `$${h}$ ${u}`}),
            answer: {type: 'number', value: b * h / 2, unit: u2},
            hint: 'A triangle is half of a parallelogram with the same base and height.',
            solution: [`$A = \\tfrac{1}{2} \\times ${b} \\times ${h}$`, `$A = \\tfrac{1}{2} \\times ${b * h} = ${n(b * h / 2)}$ ${u2}`]
          };
        }
        const h = r.int(3, 9), s = h + r.int(1, 3), off = Math.sqrt(s * s - h * h);
        let b = r.int(5, 14);
        while (b < off + 1.5) b++;
        return {
          level: 1, calc: false,
          prompt: `A parallelogram has a base of $${b}$ ${u}, sloping sides of $${s}$ ${u} and a perpendicular height of $${h}$ ${u}. Find its area.`,
          figure: paraFig(b, h, off, {base: `$${b}$ ${u}`, height: `$${h}$ ${u}`, side: `$${s}$ ${u}`}),
          answer: {type: 'number', value: b * h, unit: u2},
          hint: 'Only one of the given lengths meets the base at a right angle. Use that one.',
          solution: ['The sloping side is not the height: use the perpendicular height.', `$A = b \\times h = ${b} \\times ${h} = ${b * h}$ ${u2}`]
        };
      }
    },
    {
      // Converting units of area: square the length factor
      id: 'g-area-units', level: 2,
      make(r) {
        const [big, small, f] = r.pick([['m', 'cm', 100], ['m', 'cm', 100], ['cm', 'mm', 10], ['km', 'm', 1000]]);
        const down = big === 'km' || r.chance(0.5), F = f * f;
        const v = down ? (big === 'km' ? r.int(2, 48) / 10 : r.int(12, 95) / 10) : f === 100 ? r.int(5, 98) * 100 : r.int(12, 99) * 10;
        const ans = roundTo(down ? v * F : v / F, 8), from = `${down ? big : small}²`, to = `${down ? small : big}²`;
        const ctx = {m: down ? 'A rug has an area of' : 'A poster has an area of', cm: down ? 'A postage stamp has an area of' : 'A computer chip has an area of',
          km: 'A lake has an area of'}[big];
        const q = `$${n(v)}$ ${from}`;
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `Convert ${q} to ${to}.` : `${ctx} ${q}. Write this area in ${to}.`,
          answer: {type: 'number', value: ans, unit: to},
          hint: `Picture a square $1$ ${big} by $1$ ${big}. Each side is $${n(f)}$ ${small} long, so how many ${small}² fit inside it?`,
          solution: [`$1$ ${big}² $= ${n(f)} \\times ${n(f)} = ${n(F)}$ ${small}²`,
            down ? `${small}² are smaller, so multiply: $${n(v)} \\times ${n(F)} = ${n(ans)}$ ${small}²` : `${big}² are bigger, so divide: $${n(v)} \\div ${n(F)} = ${n(ans)}$ ${big}²`]
        };
      }
    },
    {
      // Trapezium: area from the parallel sides and height, or the height from the area
      id: 'g-trapezium', level: 2,
      make(r) {
        const u = r.pick(UNITS), a = r.int(3, 10), b = a + r.int(2, 8);
        if (r.chance(0.6)) {
          const h = r.int(2, 9), A = (a + b) * h / 2, s = r.pick([0, 0.25, 0.5, 0.75]) * (b - a);
          return {
            level: 2, calc: false,
            prompt: `A trapezium has parallel sides of $${a}$ ${u} and $${b}$ ${u}, which are $${h}$ ${u} apart. Find its area.`,
            figure: trapFig(a, b, h, s, {top: `$${a}$ ${u}`, bottom: `$${b}$ ${u}`, height: `$${h}$ ${u}`}),
            answer: {type: 'number', value: A, unit: `${u}²`},
            hint: 'Add the two parallel sides, halve the total, then multiply by the perpendicular height.',
            solution: [`$A = \\tfrac{1}{2}(${a} + ${b}) \\times ${h}$`, `$A = \\tfrac{1}{2} \\times ${a + b} \\times ${h} = ${n(A)}$ ${u}²`]
          };
        }
        let h = r.int(2, 9);
        if ((a + b) * h % 2) h++;
        const A = (a + b) * h / 2, m = (a + b) / 2;
        return {
          level: 2, calc: false,
          prompt: `A trapezium has an area of $${A}$ ${u}². Its parallel sides are $${a}$ ${u} and $${b}$ ${u}. Find the perpendicular distance between them.`,
          answer: {type: 'number', value: h, unit: u},
          hint: 'Put what you know into $A = \\tfrac{1}{2}(a + b)h$, then solve for $h$.',
          solution: [`$\\tfrac{1}{2}(${a} + ${b}) \\times h = ${A}$`, `$${n(m)}h = ${A}$`, `$h = ${A} \\div ${n(m)} = ${h}$ ${u}`]
        };
      }
    },
    {
      // Working backwards: a missing length from an area or perimeter
      id: 'g-reverse', level: 2,
      make(r) {
        const u = r.pick(UNITS), u2 = `${u}²`, kind = r.pick(['square', 'rect', 'perim', 'tri', 'para']);
        const out = (prompt, value, unit, hint, solution) => ({level: 2, calc: false, prompt, answer: {type: 'number', value, unit}, hint, solution});
        if (kind === 'square') {
          const s = r.int(3, 15);
          return out(`A square has an area of $${s * s}$ ${u2}. Find its perimeter.`, 4 * s, u,
            'Find the length of one side first: which number multiplied by itself gives the area?',
            [`Side $= \\sqrt{${s * s}} = ${s}$ ${u}`, `$P = 4 \\times ${s} = ${4 * s}$ ${u}`]);
        }
        if (kind === 'rect') {
          const l = r.int(5, 16), w = r.int(2, l - 1);
          return out(`A rectangle has an area of $${l * w}$ ${u2} and a length of $${l}$ ${u}. Find its width.`, w, u,
            'Length times width gives the area. Which operation undoes the multiplication?',
            [`$${l} \\times w = ${l * w}$`, `$w = ${l * w} \\div ${l} = ${w}$ ${u}`]);
        }
        if (kind === 'perim') {
          const l = r.int(6, 16), w = r.int(2, l - 1), P = 2 * (l + w);
          return out(`A rectangle has a perimeter of $${P}$ ${u} and a length of $${l}$ ${u}. Find its area.`, l * w, u2,
            'Find the width first: the perimeter is two lengths plus two widths.',
            [`The two widths make $${P} - 2 \\times ${l} = ${P - 2 * l}$ ${u}, so the width is $${w}$ ${u}.`, `$A = ${l} \\times ${w} = ${l * w}$ ${u2}`]);
        }
        if (kind === 'tri') {
          const b = r.int(4, 16);
          let h = r.int(3, 12);
          if (b * h % 2) h++;
          const A = b * h / 2;
          return out(`A triangle has an area of $${A}$ ${u2} and a base of $${b}$ ${u}. Find its perpendicular height.`, h, u,
            'Use $A = \\tfrac{1}{2}bh$: half the base, times the height, gives the area.',
            [`$\\tfrac{1}{2} \\times ${b} \\times h = ${A}$`, `$${n(b / 2)}h = ${A}$`, `$h = ${A} \\div ${n(b / 2)} = ${h}$ ${u}`]);
        }
        const b = r.int(4, 15), h = r.int(3, 12);
        return out(`A parallelogram has an area of $${b * h}$ ${u2} and a perpendicular height of $${h}$ ${u}. Find the length of its base.`, b, u,
          'For a parallelogram, the area is the base times the perpendicular height.',
          [`$b \\times ${h} = ${b * h}$`, `$b = ${b * h} \\div ${h} = ${b}$ ${u}`]);
      }
    },
    {
      // Compound L-shapes: find the missing sides, then the area or the perimeter
      id: 'g-compound', level: 3,
      make(r) {
        const u = r.pick(['cm', 'm', 'm']), W = r.int(8, 15), H = r.int(6, 11), w = r.int(2, W - 3), h = r.int(2, H - 3);
        const per = r.chance(0.35), mirror = r.chance(0.5);
        const ctx = u === 'cm' ? r.pick(['a shape made from two rectangles', 'a metal plate']) : r.pick(['the plan of an L-shaped room', 'an L-shaped garden']);
        const missing = `Missing sides: $${W} - ${W - w} = ${w}$ ${u} across and $${H} - ${H - h} = ${h}$ ${u} up.`;
        return {
          level: 3, calc: false,
          prompt: `The diagram shows ${ctx}. All the corners are right angles. The full width is $${W}$ ${u} and the full height is $${H}$ ${u}; the top edge is $${W - w}$ ${u} and the short side edge is $${H - h}$ ${u}. Find ${per ? 'the perimeter' : 'the area'}.`,
          figure: lFig(W, H, w, h, {mirror, bottom: `$${W}$ ${u}`, side: `$${H}$ ${u}`, top: `$${W - w}$ ${u}`, short: `$${H - h}$ ${u}`}),
          answer: per ? {type: 'number', value: 2 * (W + H), unit: u} : {type: 'number', value: W * H - w * h, unit: `${u}²`},
          hint: per ? 'Two sides are not labelled. Work them out first, then go all the way round adding all six sides.'
            : 'Work out the missing sides, then split the shape into two rectangles (or subtract the missing corner from the full rectangle).',
          solution: per ? [missing, `$P = ${W} + ${H - h} + ${w} + ${h} + ${W - w} + ${H} = ${2 * (W + H)}$ ${u}`]
            : [missing, `Split into two rectangles: $${W} \\times ${H - h} = ${W * (H - h)}$ and $${W - w} \\times ${h} = ${(W - w) * h}$.`,
              `Area $= ${W * (H - h)} + ${(W - w) * h} = ${W * H - w * h}$ ${u}²`]
        };
      }
    },
    {
      // Problems in context: tiling a floor, boxes of lawn feed or tins of paint (round up), a mounted photograph in m²
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['tiles', 'lawn', 'wall', 'mount']);
        if (kind === 'tiles') {
          const t = r.pick([20, 25, 30, 40, 50]), nL = r.int(8, 20), nW = r.int(5, nL - 1), L = nL * t, Wd = nW * t;
          return {
            level: 3, calc: false,
            prompt: `A rectangular floor is $${n(L / 100)}$ m long and $${n(Wd / 100)}$ m wide. It is covered with square tiles of side $${t}$ cm, with no gaps and no cutting. How many tiles are needed?`,
            figure: rectFig(L, Wd, {across: `$${n(L / 100)}$ m`, up: `$${n(Wd / 100)}$ m`}),
            answer: {type: 'number', value: nL * nW},
            hint: 'Change the floor lengths to centimetres. How many tiles fit along each edge?',
            solution: [`$${n(L / 100)}$ m $= ${L}$ cm and $${n(Wd / 100)}$ m $= ${Wd}$ cm.`, `Along: $${L} \\div ${t} = ${nL}$ tiles. Across: $${Wd} \\div ${t} = ${nW}$ tiles.`,
              `Total: $${nL} \\times ${nW} = ${nL * nW}$ tiles`]
          };
        }
        if (kind === 'lawn') {
          // c must not divide a + b: with a + b = 25 and c = 25 (or 35 and 35) every even h gives an area that
          // is a whole number of boxes, and the search for h below would never end.
          const a = r.int(6, 14), b = a + r.int(2, 10), c = r.pick([20, 25, 30, 35, 40].filter(v => (a + b) % v !== 0));
          let h = r.int(5, 12);
          while ((a + b) * h % 2 || ((a + b) * h / 2) % c === 0) h++;
          const A = (a + b) * h / 2, k = Math.ceil(A / c);
          return {
            level: 3, calc: true,
            prompt: `A lawn is a trapezium with parallel sides of $${a}$ m and $${b}$ m, which are $${h}$ m apart. One box of lawn feed covers $${c}$ m². How many boxes are needed to feed the whole lawn?`,
            figure: trapFig(a, b, h, r.pick([0, 0.5]) * (b - a), {top: `$${a}$ m`, bottom: `$${b}$ m`, height: `$${h}$ m`}),
            answer: {type: 'number', value: k},
            hint: 'Find the area of the lawn first. You cannot buy part of a box.',
            solution: [`$A = \\tfrac{1}{2}(${a} + ${b}) \\times ${h} = ${A}$ m²`, `$${A} \\div ${c} = ${quot(A / c)}$`, `$${k - 1}$ boxes would not be enough, so $${k}$ boxes are needed.`]
          };
        }
        if (kind === 'wall') {
          const W = r.int(4, 9), H = r.pick([2.4, 2.5, 3]), ww = r.pick([1.2, 1.5, 2]), wh = r.pick([1, 1.2]), c = r.pick([5, 6, 8]);
          const A = roundTo(W * H - ww * wh, 6), k = Math.ceil(roundTo(A / c, 6));
          return {
            level: 3, calc: true,
            prompt: `A wall is $${W}$ m wide and $${n(H)}$ m high. It has a window $${n(ww)}$ m by $${n(wh)}$ m, which is not painted. One tin of paint covers $${c}$ m². How many tins are needed to paint the wall?`,
            answer: {type: 'number', value: k},
            hint: 'Find the area to be painted: the wall minus the window. Then think about how to round.',
            solution: [`Wall: $${W} \\times ${n(H)} = ${n(W * H)}$ m². Window: $${n(ww)} \\times ${n(wh)} = ${n(ww * wh)}$ m².`, `Area to paint: $${n(W * H)} - ${n(ww * wh)} = ${n(A)}$ m²`,
              Number.isInteger(roundTo(A / c, 6)) ? `$${n(A)} \\div ${c} = ${n(A / c)}$, so exactly $${k}$ tins.` : `$${n(A)} \\div ${c} = ${quot(A / c)}$, so $${k}$ tins (round up).`]
          };
        }
        const P1 = 5 * r.int(4, 8), P2 = 5 * r.int(3, P1 / 5 - 1), C1 = P1 + 10 * r.int(1, 2), C2 = P2 + 2 * r.int(3, 6);
        const vis = C1 * C2 - P1 * P2;
        return {
          level: 3, calc: false,
          prompt: `A photograph $${P1}$ cm by $${P2}$ cm is mounted on a rectangular card $${C1}$ cm by $${C2}$ cm. Find the area of card that can still be seen. Give your answer in m².`,
          answer: {type: 'number', value: roundTo(vis / 10000, 8), unit: 'm²'},
          hint: 'Subtract the area of the photograph from the area of the card, then convert from cm² to m².',
          solution: [`Card: $${C1} \\times ${C2} = ${n(C1 * C2)}$ cm². Photograph: $${P1} \\times ${P2} = ${n(P1 * P2)}$ cm².`, `Visible card: $${n(C1 * C2)} - ${n(P1 * P2)} = ${n(vis)}$ cm²`,
            `$1$ m² $= 10\\,000$ cm², so $${n(vis)} \\div 10\\,000 = ${n(vis / 10000)}$ m²`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: perimeter orange; areas filled blue (a second copy green); the perpendicular height a dashed
  // yellow line; working out missing sides pink.
  video: {
    scenes: [
      {
        chapter: 'Perimeter and area',
        layout: 'split',
        figure: {view: [-1.5, 6.3, -1.2, 4.0], equal: true, grid: true, ticks: 1},
        beats: [
          {say: 'Here is a rectangle on centimetre squared paper. It is five centimetres long and three centimetres wide.',
            do: [{title: 'Perimeter and area'}, {text: 'A rectangle $5$ cm long and $3$ cm wide.'},
              {draw: [{rect: [[0, 0], 5, 3], color: 'white'}, {label: [2.5, 0], text: '$5$ cm', anchor: 's'}, {label: [0, 1.5], text: '$3$ cm', anchor: 'w'}]}]},
          {say: 'Its perimeter is the distance all the way round the edge: five plus three plus five plus three is sixteen centimetres.',
            do: [{draw: {rect: [[0, 0], 5, 3], id: 'edge', color: 'orange'}}, {math: 'P = 5 + 3 + 5 + 3 = 16 \\text{ cm}', id: 'p'}]},
          {say: 'Its area is the space inside, counted in squares. Three rows of five centimetre squares make fifteen square centimetres.',
            do: [{draw: {rect: [[0, 0], 5, 3], id: 'in', color: 'blue', fill: true}},
              {draw: [{seg: [[1, 0], [1, 3]], color: 'muted'}, {seg: [[2, 0], [2, 3]], color: 'muted'}, {seg: [[3, 0], [3, 3]], color: 'muted'}, {seg: [[4, 0], [4, 3]], color: 'muted'},
                {seg: [[0, 1], [5, 1]], color: 'muted'}, {seg: [[0, 2], [5, 2]], color: 'muted'}]}, {math: 'A = 5 \\times 3 = 15 \\text{ cm}^2', id: 'a'}]},
          {say: 'So perimeter is a length, in centimetres. Area counts squares, so it is in square centimetres.',
            do: [{list: ['Perimeter is a length: $\\text{cm}$', 'Area counts squares: $\\text{cm}^2$']}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Converting units',
        layout: 'figure',
        figure: {view: [-0.6, 14.6, -1.3, 2.8], equal: true},
        beats: [
          {say: 'Metric units are linked by tens, hundreds and thousands. A kilometre is a thousand metres, a metre is a hundred centimetres, a centimetre ten millimetres.',
            do: [{title: 'Converting units'},
              {draw: [{rect: [[0, 0], 2, 1.4], color: 'blue', fill: true, label: '$\\text{km}$'}, {rect: [[4, 0], 2, 1.4], color: 'blue', fill: true, label: '$\\text{m}$'},
                {rect: [[8, 0], 2, 1.4], color: 'blue', fill: true, label: '$\\text{cm}$'}, {rect: [[12, 0], 2, 1.4], color: 'blue', fill: true, label: '$\\text{mm}$'}]},
              {draw: [{vector: [[2.2, 1.05], [3.8, 1.05]], id: 'v1', color: 'green', label: '$\\times 1000$', anchor: 'n'},
                {vector: [[6.2, 1.05], [7.8, 1.05]], color: 'green', label: '$\\times 100$', anchor: 'n'},
                {vector: [[10.2, 1.05], [11.8, 1.05]], color: 'green', label: '$\\times 10$', anchor: 'n'}]}]},
          {say: 'To change to a smaller unit, you need more of them, so multiply: three point seven kilometres is three thousand seven hundred metres.',
            do: [{highlight: 'v1'}, {math: '3.7 \\text{ km} = 3.7 \\times 1000 = 3700 \\text{ m}', id: 'c1', note: 'smaller unit: multiply'}]},
          {say: 'To change to a bigger unit, you need fewer, so divide. Eighty five millimetres is eight point five centimetres.',
            do: [{draw: [{vector: [[3.8, 0.35], [2.2, 0.35]], color: 'pink', label: '$\\div 1000$', anchor: 's'},
              {vector: [[7.8, 0.35], [6.2, 0.35]], color: 'pink', label: '$\\div 100$', anchor: 's'},
              {vector: [[11.8, 0.35], [10.2, 0.35]], id: 'w3', color: 'pink', label: '$\\div 10$', anchor: 's'}]},
              {highlight: 'w3'}, {math: '85 \\text{ mm} = 85 \\div 10 = 8.5 \\text{ cm}', id: 'c2', note: 'bigger unit: divide'}]},
          {say: 'Mass and capacity work the same way: a kilogram is a thousand grams, a litre a thousand millilitres.',
            do: [{math: '1 \\text{ kg} = 1000 \\text{ g} \\qquad 1 \\text{ litre} = 1000 \\text{ ml}', id: 'c3'}]}
        ]
      },
      {
        chapter: 'Area units',
        layout: 'split',
        figure: {view: [-1.9, 7.0, -1.3, 6.9], equal: true},
        beats: [
          {say: 'How many square millimetres make one square centimetre? Many people guess ten. Let’s check.',
            do: [{title: 'Area units'}, {text: 'How many $\\text{mm}^2$ make $1 \\text{ cm}^2$?', id: 'qq'},
              {draw: [{rect: [[0, 0], 6, 6], color: 'white'}, {label: [3, 0], text: '$1 \\text{ cm} = 10 \\text{ mm}$', anchor: 's'},
                {label: [0, 3], text: '$10 \\text{ mm}$', anchor: 'w'}]}]},
          {say: 'Each side is ten millimetres, so the square cuts into ten rows of ten tiny squares.',
            do: [{draw: [{poly: zig(true), open: true, color: 'muted'}, {poly: zig(false), open: true, color: 'muted'}]}]},
          {say: 'Ten times ten is one hundred. So one square centimetre is one hundred square millimetres, not ten.',
            do: [{draw: {rect: [[0, 0], 6, 6], color: 'blue', fill: true}}, {math: '1 \\text{ cm}^2 = 10 \\times 10 = 100 \\text{ mm}^2', id: 'u1'}, {box: 'u1'}]},
          {say: 'Likewise, a square metre is a hundred centimetres by a hundred centimetres: ten thousand square centimetres.',
            do: [{fade: 'qq'}, {math: '1 \\text{ m}^2 = 100 \\times 100 = 10\\,000 \\text{ cm}^2', id: 'u2'}, {box: 'u2'}]},
          {say: 'So for area, square the length factor. Two point five square metres is twenty five thousand square centimetres.',
            do: [{math: '2.5 \\text{ m}^2 = 2.5 \\times 10\\,000', id: 'u3', note: 'square the factor'}, {math: '= 25\\,000 \\text{ cm}^2', id: 'u4'}, {box: 'u4'}]},
          {say: 'The classic mistake is multiplying by a hundred. That converts only one length, but an area has two.',
            do: [{math: '2.5 \\times 100 = 250 \\text{ cm}^2', id: 'w', note: 'only one length converted'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Areas of shapes',
        layout: 'split',
        figure: {view: [-1.0, 9.0, -1.2, 5.0], equal: true},
        beats: [
          {say: 'A rectangle’s area is length times width. But what about a parallelogram, which leans over?',
            do: [{title: 'Areas of shapes'}, {math: '\\text{Rectangle: } A = l \\times w', id: 'r'},
              {draw: [{poly: PARA, id: 'para', color: 'blue', fill: true}, {label: [3, 0], text: '$b$', anchor: 's'}]}]},
          {say: 'Mark its perpendicular height, h: the distance straight up from the base, at right angles to it.',
            do: [{draw: [{seg: [[2, 0], [2, 4]], color: 'yellow', dashed: true}, {angle: [[6, 0], [2, 0], [2, 4]], right: true, color: 'muted'},
              {label: [2, 2], text: '$h$', anchor: 'e', color: 'yellow'}]}]},
          {say: 'Cut off the triangle on the left and slide it to the other end. Now it’s a rectangle, b by h.',
            do: [{fade: 'para'}, {draw: [{poly: [[0, 0], [2, 0], [2, 4]], id: 't', color: 'blue', fill: true}, {poly: [[2, 0], [6, 0], [8, 4], [2, 4]], color: 'blue', fill: true}]},
              {animate: {id: 't', to: {poly: [[6, 0], [8, 0], [8, 4]]}, dur: 1.6}, at: 1.6}]},
          {say: 'Nothing was added or taken away, so the area is the same: base times perpendicular height.',
            do: [{math: '\\text{Parallelogram: } A = b \\times h', id: 'pa', note: '$h$ at right angles to $b$'}, {box: 'pa'}]},
          {say: 'Now cut a parallelogram along a diagonal. The two triangles are identical, so each is half of it.',
            do: [{clear: 'figure'}, {draw: [{poly: PARA, color: 'white'}, {poly: [[0, 0], [6, 0], [2, 4]], id: 'tri', color: 'green', fill: true}, {label: [3, 0], text: '$b$', anchor: 's'}]},
              {draw: [{seg: [[2, 0], [2, 4]], color: 'yellow', dashed: true}, {angle: [[6, 0], [2, 0], [2, 4]], right: true, color: 'muted'},
                {label: [2, 2], text: '$h$', anchor: 'e', color: 'yellow'}]}]},
          {say: 'Each triangle has the same base and height, so a triangle’s area is a half, times base, times height.',
            do: [{math: '\\text{Triangle: } A = \\tfrac{1}{2} \\times b \\times h', id: 'tr'}, {box: 'tr'}, {highlight: 'tri'}]}
        ]
      },
      {
        chapter: 'The trapezium',
        layout: 'figure',
        figure: {view: [-0.8, 17.8, -1.1, 3.9], equal: true},
        beats: [
          {say: 'A trapezium has one pair of parallel sides, a and b. The perpendicular distance between them is h.',
            do: [{title: 'The trapezium'},
              {draw: [{poly: [[0, 0], [7, 0], [5, 3], [1, 3]], id: 'T1', color: 'blue', fill: true}, {label: [3, 3], text: '$a$', anchor: 'n'}, {label: [3.5, 0], text: '$b$', anchor: 's'}]},
              {draw: [{seg: [[1, 0], [1, 3]], color: 'yellow', dashed: true}, {angle: [[7, 0], [1, 0], [1, 3]], right: true, color: 'muted'},
                {label: [1, 1.5], text: '$h$', anchor: 'e', color: 'yellow'}]}]},
          {say: 'Take an identical copy, turn it upside down, and slide it in alongside.',
            do: [{draw: {poly: [[17, 3], [10, 3], [12, 0], [16, 0]], id: 'T2', color: 'green', fill: true}},
              {animate: {id: 'T2', to: {poly: [[12, 3], [5, 3], [7, 0], [11, 0]]}, dur: 1.8}, at: 1.5}]},
          {say: 'Together they make a parallelogram. Its base is a plus b, and its height is still h.',
            do: [{draw: [{label: [8.5, 3], text: '$b$', anchor: 'n'}, {label: [9, 0], text: '$a$', anchor: 's'}]},
              {math: '\\text{both together: } A = (a + b) \\times h', id: 'two'}]},
          {say: 'One trapezium is half of that. So add the parallel sides, halve, and multiply by the height.',
            do: [{highlight: 'T1'}, {math: 'A = \\tfrac{1}{2}(a + b)h', id: 'tz', note: 'half of the parallelogram'}, {box: 'tz'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'split',
        figure: {view: [-1.3, 7.8, -1.1, 3.3], equal: true},
        beats: [
          {say: 'A flower bed is a trapezium with parallel sides of three point five and six point five metres, two point four metres apart. Find its area.',
            do: [{title: 'Worked example'},
              {draw: [{poly: [[0, 0], [6.5, 0], [5, 2.4], [1.5, 2.4]], color: 'blue', fill: true}, {label: [3.25, 2.4], text: '$3.5$ m', anchor: 'n'},
                {label: [3.25, 0], text: '$6.5$ m', anchor: 's'}]},
              {draw: [{seg: [[1.5, 0], [1.5, 2.4]], color: 'yellow', dashed: true}, {angle: [[6.5, 0], [1.5, 0], [1.5, 2.4]], right: true, color: 'muted'},
                {label: [1.5, 1.2], text: '$2.4$ m', anchor: 'e', color: 'yellow'}]},
              {text: 'Find the area in $\\text{m}^2$, then in $\\text{cm}^2$.'}]},
          {say: 'Add the parallel sides to get ten. Half of ten is five, and five times two point four is twelve square metres.',
            do: [{math: 'A = \\tfrac{1}{2}(3.5 + 6.5) \\times 2.4', id: 'w1'}, {math: '= 5 \\times 2.4 = 12 \\text{ m}^2', id: 'w2'}, {box: 'w2'}]},
          {say: 'In square centimetres? Each square metre is ten thousand square centimetres, so that’s one hundred and twenty thousand.',
            do: [{math: '12 \\times 10\\,000 = 120\\,000 \\text{ cm}^2', id: 'w3', note: '$1 \\text{ m}^2 = 10\\,000 \\text{ cm}^2$'}, {box: 'w3'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-1.0, 9.8, -1.2, 3.8], equal: true},
        beats: [
          {say: 'Your turn. This parallelogram has base nine centimetres, sloping sides of eight, and perpendicular height six centimetres.',
            do: [{title: 'Your turn'}, {text: 'Base $9$ cm, sloping side $8$ cm, perpendicular height $6$ cm.'},
              {draw: [{poly: [[0, 0], [4.5, 0], [7.15, 3], [2.65, 3]], color: 'blue', fill: true}, {label: [2.25, 0], text: '$9$ cm', anchor: 's'},
                {label: [5.83, 1.5], text: '$8$ cm', anchor: 'e'}]},
              {draw: [{seg: [[2.65, 0], [2.65, 3]], color: 'yellow', dashed: true}, {angle: [[4.5, 0], [2.65, 0], [2.65, 3]], right: true, color: 'muted'},
                {label: [2.65, 1.5], text: '$6$ cm', anchor: 'e', color: 'yellow'}]}]},
          {say: 'Find its area. Think carefully about which length to multiply by the base.',
            do: [{try: 'Find the area of the parallelogram.', seconds: 8}]},
          {say: 'Use the perpendicular height: nine times six is fifty four square centimetres. Nine times eight is a trap, because eight is the sloping side.',
            do: [{answer: '$A = 9 \\times 6 = 54$ cm². Not $9 \\times 8$: the sloping side is not the height.'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1.5, 7.6, -1.2, 5.8], equal: true},
        beats: [
          {say: 'Exam style. Here is the plan of an L-shaped room, in metres. Find its perimeter and area, then how many tiles are needed.',
            do: [{title: 'Exam-style'},
              {draw: [{poly: LROOM, color: 'blue', fill: true}, {label: [3, 0], text: '$6$ m', anchor: 's'}, {label: [0, 2.5], text: '$5$ m', anchor: 'w'},
                {label: [1.5, 5], text: '$3$ m', anchor: 'n'}, {label: [6, 1.5], text: '$3$ m', anchor: 'e'}]},
              {text: 'Find the perimeter, the area, and the number of $40$ cm square tiles needed.', id: 'eq'}]},
          {say: 'First, the two missing sides. Across: six minus three is three metres. Up: five minus three is two metres.',
            do: [{draw: [{label: [4.5, 3], text: '$3$ m', anchor: 's', color: 'pink'}, {label: [3, 4], text: '$2$ m', anchor: 'e', color: 'pink'}]},
              {math: '6 - 3 = 3 \\qquad 5 - 3 = 2', id: 'e1', note: 'missing sides'}]},
          {say: 'For the perimeter, go all the way round and add all six sides: twenty two metres.',
            do: [{draw: {poly: LROOM, color: 'orange'}}, {math: 'P = 6 + 3 + 3 + 2 + 3 + 5 = 22 \\text{ m}', id: 'e2'}]},
          {say: 'For the area, cut it into two rectangles. Six times three is eighteen, and three times two is six: twenty four square metres.',
            do: [{draw: [{rect: [[0, 0], 6, 3], color: 'green', fill: true, label: '$18$'}, {rect: [[0, 3], 3, 2], color: 'yellow', fill: true, label: '$6$'}]},
              {math: 'A = 6 \\times 3 + 3 \\times 2 = 24 \\text{ m}^2', id: 'e3'}, {box: 'e3'}]},
          {say: 'The tiles are squares of side forty centimetres, or zero point four metres. Each covers zero point one six square metres.',
            do: [{fade: 'eq'}, {math: '0.4 \\times 0.4 = 0.16 \\text{ m}^2', id: 'e4', note: '$40$ cm $= 0.4$ m'}]},
          {say: 'Twenty four divided by zero point one six is one hundred and fifty tiles. In boxes of twelve, that is thirteen boxes.',
            do: [{math: '24 \\div 0.16 = 150 \\text{ tiles}', id: 'e5'}, {math: '150 \\div 12 = 12.5 \\to 13 \\text{ boxes}', id: 'e6'}, {box: 'e6'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.6, 10.8, -0.3, 9.3], equal: true},
        beats: [
          {say: 'To recap. Perimeter is the distance round the edge. Area counts squares; for area units, square the length factor.',
            do: [{title: 'Recap'}, {list: ['Perimeter: add the sides', 'Area: count squares, in $\\text{cm}^2$ or $\\text{m}^2$', '$1 \\text{ m}^2 = 10\\,000 \\text{ cm}^2$']},
              {draw: [{poly: [[0, 5.6], [4, 5.6], [5.5, 8.6], [1.5, 8.6]], color: 'blue', fill: true}, {seg: [[1.5, 5.6], [1.5, 8.6]], color: 'yellow', dashed: true},
                {poly: [[6.2, 5.6], [10.2, 5.6], [6.9, 8.6]], color: 'green', fill: true}, {seg: [[6.9, 5.6], [6.9, 8.6]], color: 'yellow', dashed: true},
                {poly: [[1, 0.5], [9, 0.5], [7, 3.8], [3, 3.8]], color: 'orange', fill: true}, {seg: [[3, 0.5], [3, 3.8]], color: 'yellow', dashed: true}]}]},
          {say: 'Parallelogram: base times height. Triangle: half base times height. Trapezium: half the sum of the parallel sides, times height. Always the perpendicular height.',
            do: [{math: 'A = bh \\qquad A = \\tfrac{1}{2}bh', id: 'f1'}, {math: 'A = \\tfrac{1}{2}(a + b)h', id: 'f2'},
              {draw: [{label: [3, 7.1], text: '$bh$'}, {label: [8.1, 6.5], text: '$\\tfrac{1}{2}bh$'}, {label: [5.5, 2.1], text: '$\\tfrac{1}{2}(a + b)h$'}]}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
