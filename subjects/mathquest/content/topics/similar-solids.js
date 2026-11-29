// Areas and volumes of similar shapes (0580 E4.4.2–3, 0607 E5.3): with length scale factor k, areas (including
// surface areas) scale by k² and volumes (and masses or capacities of the same material) by k³; working back from
// an area or volume ratio with a square or cube root; area ↔ volume through k; map areas, frustums of cones.
// Lengths of similar shapes and proving triangles similar are in the prerequisite topic `similarity`.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const r3 = v => Math.round(v * 1000) / 1000;
/** k = p/q as TeX: a whole number when q = 1. */
const frac = (p, q) => (q === 1 ? `${p}` : `\\frac{${p}}{${q}}`);
/** (p/q)^n as TeX, bracketed when it is a fraction. */
const fracPow = (p, q, n) => (q === 1 ? `${p}^${n}` : `\\left(\\frac{${p}}{${q}}\\right)^${n}`);
/** N/D as TeX, followed by its simplest form p/q when that is different. */
const ratio = (N, D, p, q) => `\\frac{${tex.num(N)}}{${tex.num(D)}}${N === p && D === q ? '' : ` = ${frac(p, q)}`}`;
/** Calculator display: truncated (not rounded) to `d` decimal places, then "…". */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
const shown3 = x => Number(x.toPrecision(3)).toPrecision(3);
/** Length scale factors p/q (larger ÷ smaller) that give whole-number areas and volumes. */
const KS = [[2, 1], [3, 1], [3, 2], [5, 2], [4, 3], [5, 3], [5, 4]];

// Solids are drawn in oblique projection: one unit of depth goes this far right and up.
const DEPTH = [0.42, 0.3];

/** Front, top and side faces of a cuboid whose front-bottom-left corner is [x, y]. */
function cuboid([x, y], w, h, d, color = 'blue') {
  const dx = r3(d * DEPTH[0]), dy = r3(d * DEPTH[1]);
  const face = poly => ({poly: poly.map(([a, b]) => [r3(a), r3(b)]), color, fill: true});
  return [
    face([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]),
    face([[x, y + h], [x + w, y + h], [x + w + dx, y + h + dy], [x + dx, y + h + dy]]),
    face([[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]])
  ];
}

/** Lines dividing the visible faces of a cube of side s (corner [x, y]) into n × n × n small cubes. */
function cubeGrid([x, y], s, n, color = 'white') {
  const dx = s * DEPTH[0], dy = s * DEPTH[1], u = s / n, segs = [];
  for (let i = 1; i < n; i++) {
    const f = i / n;
    segs.push([[x + i * u, y], [x + i * u, y + s]], [[x, y + i * u], [x + s, y + i * u]],
      [[x + i * u, y + s], [x + i * u + dx, y + s + dy]], [[x + f * dx, y + s + f * dy], [x + s + f * dx, y + s + f * dy]],
      [[x + s + f * dx, y + f * dy], [x + s + f * dx, y + s + f * dy]], [[x + s, y + i * u], [x + s + dx, y + i * u + dy]]);
  }
  return segs.map(seg => ({seg: seg.map(([a, b]) => [r3(a), r3(b)]), color}));
}

/** Points on an ellipse from angle t0 to t1 (radians). */
const arcPts = (cx, cy, rx, ry, t0, t1, n = 16) =>
  Array.from({length: n + 1}, (_, i) => { const t = t0 + (t1 - t0) * i / n; return [r3(cx + rx * Math.cos(t)), r3(cy + ry * Math.sin(t))]; });
/** The hidden back half of a base ellipse, dashed. */
const backArc = (cx, cy, rx, ry) => ({param: [`${r3(cx)}+${r3(rx)}cos(t)`, `${r3(cy)}+${r3(ry)}sin(t)`], t: [0, 3.1416], color: 'muted', dashed: true});

/** A cylinder standing on its base: centre of the base [cx, y0], radius r, height h. */
function cylinder(cx, y0, r, h, color = 'blue') {
  const ry = 0.28 * r;
  return [
    {poly: [...arcPts(cx, y0, r, ry, Math.PI, 2 * Math.PI), ...arcPts(cx, y0 + h, r, ry, 0, Math.PI)], color, fill: true},
    {poly: arcPts(cx, y0 + h, r, ry, 0, 2 * Math.PI, 24).slice(0, -1), color, fill: true},
    backArc(cx, y0, r, ry)
  ];
}

/** A cone standing on its base: centre of the base [cx, y0], radius r, height h. */
function cone(cx, y0, r, h, color = 'blue') {
  const ry = 0.28 * r;
  return [{poly: [[r3(cx), r3(y0 + h)], ...arcPts(cx, y0, r, ry, 0, -Math.PI)], color, fill: true}, backArc(cx, y0, r, ry)];
}

/** A bottle: body of radius r, shoulders, a neck; total height h. */
function bottle(cx, y0, r, h, color = 'blue') {
  const ry = 0.28 * r, rn = 0.38 * r, yS = y0 + 0.62 * h, yN = y0 + 0.82 * h, yT = y0 + h;
  return [
    {poly: [...arcPts(cx, y0, r, ry, Math.PI, 2 * Math.PI), [r3(cx + r), r3(yS)], [r3(cx + rn), r3(yN)],
      ...arcPts(cx, yT, rn, 0.28 * rn, 0, Math.PI, 8), [r3(cx - rn), r3(yN)], [r3(cx - r), r3(yS)]], color, fill: true},
    {poly: arcPts(cx, yT, rn, 0.28 * rn, 0, 2 * Math.PI, 16).slice(0, -1), color, fill: true},
    backArc(cx, y0, r, ry)
  ];
}

/** A height marker: a vertical line with end ticks at x, from y0 up h, labelled on the left (or right). */
function heightLine(x, y0, h, text, {anchor = 'w', color = 'white', id} = {}) {
  const items = [{seg: [[r3(x), r3(y0)], [r3(x), r3(y0 + h)]], color: 'muted'},
    {seg: [[r3(x - 0.12), r3(y0)], [r3(x + 0.12), r3(y0)]], color: 'muted'},
    {seg: [[r3(x - 0.12), r3(y0 + h)], [r3(x + 0.12), r3(y0 + h)]], color: 'muted'}];
  if (text) items.push({label: [r3(x), r3(y0 + h / 2)], text, anchor, color, ...(id ? {id} : {})});
  return items;
}

/**
 * Practice-card figure: two similar solids side by side, drawn to scale (the larger 3.6 units tall), each with
 * its height marked on the left. kind: 'cuboid' | 'cylinder' | 'cone'; hs, hl: TeX height labels (the one
 * equal to `unknown` is pink).
 */
function solidPair(kind, k, hs, hl, unknown = '') {
  const H = 3.6, h1 = H / k;
  const width = h => (kind === 'cuboid' ? h + 0.7 * h * DEPTH[0] : 0.75 * h);
  const shape = (x, h, color) => {
    if (kind === 'cuboid') return cuboid([x, 0], h, h, 0.7 * h, color);
    const r = 0.375 * h;
    return kind === 'cone' ? cone(x + r, 0, r, h, color) : cylinder(x + r, 0, r, h, color);
  };
  const xl = 0.3 + width(h1) + 1.6;
  const top = kind === 'cuboid' ? H + 0.7 * H * DEPTH[1] : kind === 'cylinder' ? H + 0.28 * 0.375 * H : H;
  return {view: [-1.2, r3(xl + 0.3 + width(H) + 0.3), -0.75, r3(top + 0.35)], equal: true, items: [
    ...shape(0.3, h1, 'blue'), ...heightLine(0, 0, h1, hs, {color: hs === unknown ? 'pink' : 'white'}),
    ...shape(xl + 0.3, H, 'green'), ...heightLine(xl, 0, H, hl, {color: hl === unknown ? 'pink' : 'white'})
  ]};
}

/** A cone of height H with a small cone of height h cut off the top (shaded pink), drawn 4.2 units tall. */
function frustumFigure(H, h, labH, labh) {
  const S = 4.2, R = 1.75, yc = S * (1 - h / H), rc = R * h / H;
  return {view: [-3.3, 3.3, -0.9, 4.6], equal: true, items: [
    ...cone(0, 0, R, S, 'blue'),
    {poly: [[0, S], ...arcPts(0, yc, rc, 0.28 * rc, 0, -Math.PI)], color: 'pink', fill: true},
    backArc(0, yc, rc, 0.28 * rc),
    ...heightLine(-R - 0.35, 0, S, labH),
    ...heightLine(rc + 0.45, yc, S - yc, labh, {anchor: 'e'})
  ]};
}

// Video pictures (fixed coordinates, shared by several scenes)
const twoCubes = () => [
  {draw: [...cuboid([0, 0], 1.2, 1.2, 1.2, 'blue'), {label: [0.6, 0], text: '$1$', anchor: 's'}]},
  {draw: [...cuboid([2.4, 0], 2.4, 2.4, 2.4, 'green'), {label: [3.6, 0], text: '$2$', anchor: 's'}]}
];

export default {
  id: 'similar-solids',
  title: 'Areas and volumes of similar shapes',
  unit: 'geometry',
  tier: 'extended',
  requires: ['similarity'],
  syllabus: {'0580': ['E4.4'], '0607': ['E5.3']},
  summary: 'If lengths are multiplied by $k$, areas are multiplied by $k^2$ and volumes by $k^3$. Use this both ways: from lengths to areas and volumes, and back again.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Double every length of a box and it does not hold twice as much: it holds eight times as much. Model makers, engineers and packaging designers use this every day, from the paint on a scale model to the price of a bigger tin.',
    sections: [
      {
        title: 'Three scale factors from one',
        body: [
          'When two shapes are **similar**, one is an enlargement of the other: every length is multiplied by the same **length scale factor** $k$.',
          'Area has two dimensions, and both are stretched by $k$, so areas are multiplied by $k \\times k = k^2$. A rectangle enlarged by $3$ holds $3 \\times 3 = 9$ copies of the original.',
          'Volume has three dimensions, so volumes are multiplied by $k^3$. A cube enlarged by $3$ holds $3 \\times 3 \\times 3 = 27$ of the small cubes.'
        ],
        formula: '\\text{area factor} = k^2 \\qquad \\text{volume factor} = k^3',
        tip: 'Surface area is an area, so it uses $k^2$ even though the shape is solid. Mass and capacity behave like volume, as long as the material is the same.'
      },
      {
        title: 'Lengths first',
        body: [
          'Always start with two matching lengths and find $k$: $k = \\dfrac{\\text{length on the new shape}}{\\text{length on the old shape}}$.',
          'Tins of heights $6$ cm and $9$ cm have $k = 9 \\div 6 = 1.5$. So the surface area of the large tin is $1.5^2 = 2.25$ times as big, and its volume $1.5^3 = 3.375$ times as big.',
          'Going from the small shape to the large one, multiply. Going from large to small, divide (or use $k$ the other way up).'
        ],
        tip: 'Sense check: the larger shape must have the larger area and volume, and its volume grows fastest.'
      },
      {
        title: 'Working backwards',
        body: [
          'Sometimes you are given two areas or two volumes. Divide them to get the area factor or the volume factor, then undo the power to find $k$.',
          'Areas $18$ and $50$: the area factor is $\\frac{50}{18} = \\frac{25}{9}$, so $k = \\sqrt{\\frac{25}{9}} = \\frac{5}{3}$. Volumes $40$ and $135$: the volume factor is $3.375$, so $k = \\sqrt[3]{3.375} = 1.5$.',
          'To go from areas to volumes, travel through $k$: square-root the area factor, then cube the result.'
        ],
        formula: 'k = \\sqrt{\\text{area factor}} = \\sqrt[3]{\\text{volume factor}}',
        tip: 'Square roots undo areas; cube roots undo volumes. Never square an area factor to get a volume factor.'
      },
      {
        title: 'In context',
        body: [
          'Maps and models: a map scale of $1 : 25\\,000$ means lengths are multiplied by $25\\,000$, so areas are multiplied by $25\\,000^2$.',
          'Cones cut parallel to the base: the small cone cut off the top is similar to the whole cone, so its volume is $k^3$ times the whole volume. The **frustum** left behind is the difference.',
          'Costs: the cost of paint depends on the surface area ($k^2$); the cost of the metal in a solid depends on its volume ($k^3$).'
        ]
      }
    ],
    keyFacts: [
      {label: 'Length scale factor of similar shapes', tex: 'k = \\frac{\\text{new length}}{\\text{original length}}'},
      {label: 'Areas and surface areas of similar shapes', tex: '\\frac{\\text{area of } B}{\\text{area of } A} = k^2'},
      {label: 'Volumes (and masses, capacities) of similar solids', tex: '\\frac{\\text{volume of } B}{\\text{volume of } A} = k^3'},
      {label: 'Length scale factor from areas or volumes', tex: 'k = \\sqrt{\\text{area factor}} = \\sqrt[3]{\\text{volume factor}}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Volume from two lengths',
      level: 1,
      question: 'Two mathematically similar cylinders have heights $4$ cm and $12$ cm. The smaller cylinder has a volume of $50$ cm³. Find the volume of the larger cylinder.',
      steps: [
        {text: 'Start with the length scale factor: the heights are matching lengths.', tex: 'k = \\frac{12}{4} = 3'},
        {text: 'Volume has three dimensions, each multiplied by $3$, so the volume is multiplied by $k^3$.', tex: 'k^3 = 3^3 = 27'},
        {text: 'We are going from small to large, so multiply.', tex: 'V = 50 \\times 27 = 1350 \\text{ cm}^3'},
        {text: 'Sense check: tripling every length makes $27$ copies of the small cylinder\'s volume, not $3$.'}
      ],
      answer: '$1350$ cm³'
    },
    {
      title: 'A length from two areas',
      level: 2,
      question: 'Two similar triangles have areas of $18$ cm² and $50$ cm². The shortest side of the smaller triangle is $6$ cm. Find the shortest side of the larger triangle.',
      steps: [
        {text: 'Divide the areas to get the area factor.', tex: '\\frac{50}{18} = \\frac{25}{9}'},
        {text: 'The area factor is $k^2$, so the length scale factor is its square root.', tex: 'k = \\sqrt{\\frac{25}{9}} = \\frac{5}{3}'},
        {text: 'Lengths are multiplied by $k$ itself.', tex: '6 \\times \\frac{5}{3} = 10 \\text{ cm}'},
        {text: 'Check: $\\left(\\frac{10}{6}\\right)^2 = \\frac{100}{36} = \\frac{25}{9}$, the area factor we started with.'}
      ],
      answer: '$10$ cm'
    },
    {
      title: 'Exam-style: from surface areas to capacity',
      level: 3,
      question: 'Two mathematically similar bottles have surface areas of $180$ cm² and $405$ cm². The larger bottle holds $1.35$ litres. Find the capacity of the smaller bottle, in millilitres.',
      steps: [
        {text: 'We are given areas but want a volume, so we must go through the length scale factor. First the area factor:', tex: '\\frac{405}{180} = 2.25'},
        {text: 'The area factor is $k^2$, so square-root it.', tex: 'k = \\sqrt{2.25} = 1.5'},
        {text: 'Capacity is a volume, so it uses $k^3$.', tex: 'k^3 = 1.5^3 = 3.375'},
        {text: 'Change litres to millilitres, then divide, because we are going from the larger bottle to the smaller one.', tex: '1350 \\div 3.375 = 400 \\text{ ml}'},
        {text: 'Check: $400 \\times 3.375 = 1350$, and the smaller bottle holds less. ✓'}
      ],
      answer: '$400$ ml'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Using the length scale factor for a volume: heights $5$ cm and $10$ cm, small volume $40$ cm³, so the large volume is $40 \\times 2 = 80$ cm³.',
      right: 'Volumes use $k^3$: $40 \\times 2^3 = 40 \\times 8 = 320$ cm³.',
      why: 'Doubling every length doubles the length, the width **and** the height. Test with cubes: a $2$ cm cube holds $2 \\times 2 \\times 2 = 8$ cubes of side $1$ cm, not $2$.'
    },
    {
      wrong: 'Squaring the area ratio to get the volume ratio: surface areas $4 : 9$, so volumes $16 : 81$.',
      right: 'Go through lengths: $\\sqrt{4} : \\sqrt{9} = 2 : 3$, then cube: volumes $8 : 27$.',
      why: 'The area factor is $k^2$. Squaring it gives $k^4$, but volume needs $k^3$. Always find $k$ first.'
    },
    {
      wrong: 'Multiplying when going from the large solid to the small one: large volume $540$ cm³, $k = 1.5$, so small volume $= 540 \\times 3.375 = 1822.5$ cm³.',
      right: 'Large to small, divide: $540 \\div 3.375 = 160$ cm³.',
      why: 'The smaller solid must have the smaller volume. If your answer for the small one is bigger than the large one, the factor is the wrong way up.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Two mathematically similar solids have lengths in the ratio $1 : 3$. What is the ratio of their volumes?',
      answer: {type: 'mcq', choices: ['$1 : 27$', '$1 : 3$', '$1 : 9$', '$1 : 6$'], correct: 0,
        why: {1: 'That is the ratio of the lengths. Volume has three dimensions, and each one is multiplied by $3$.',
          2: 'That is the ratio of the areas, $3^2$. Volumes use the cube: $3^3$.',
          3: '$3^3$ means $3 \\times 3 \\times 3$, not $3 \\times 2$.'}},
      hint: 'Volume has three dimensions: length, width and height. Each one is multiplied by the scale factor.',
      solution: ['$k = 3$', 'Volume factor $= k^3 = 3 \\times 3 \\times 3 = 27$', 'The volumes are in the ratio $1 : 27$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Shape $B$ is an enlargement of shape $A$ with scale factor $4$. The area of shape $A$ is $7$ cm². Find the area of shape $B$.',
      answer: {type: 'number', value: 112, unit: 'cm²'},
      hint: 'Area has two dimensions, and both are multiplied by the scale factor.',
      solution: ['Area factor $= k^2 = 4^2 = 16$', 'Area of $B = 7 \\times 16 = 112$ cm²']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'These two cuboids are mathematically similar. The smaller is $2$ cm tall and the larger is $6$ cm tall. The volume of the smaller cuboid is $30$ cm³. Find the volume of the larger cuboid.',
      figure: solidPair('cuboid', 3, '$2$ cm', '$6$ cm'),
      answer: {type: 'number', value: 810, unit: 'cm³'},
      hint: 'Find the length scale factor from the heights. Volumes are multiplied by its cube.',
      solution: ['$k = \\frac{6}{2} = 3$', 'Volume factor $= 3^3 = 27$', 'Volume $= 30 \\times 27 = 810$ cm³']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A model car is made to a scale of $1 : 20$. The windscreen of the model has an area of $18$ cm². Find the area of the windscreen on the real car, in cm².',
      answer: {type: 'number', value: 7200, unit: 'cm²'},
      hint: 'Every length on the real car is $20$ times the model length. What happens to an area?',
      solution: ['Length scale factor $k = 20$', 'Area factor $= 20^2 = 400$', 'Real area $= 18 \\times 400 = 7200$ cm²']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Every length of a solid is multiplied by $5$. By what number is its surface area multiplied?',
      answer: {type: 'number', value: 25},
      hint: 'Surface area is an area, even though the shape is solid. How many dimensions does an area have?',
      solution: ['Surface area is an area, so it is multiplied by $k^2$.', '$5^2 = 25$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Two similar triangles have areas of $12$ cm² and $75$ cm². The base of the smaller triangle is $4$ cm. Find the base $x$ of the larger triangle.',
      figure: {view: [-0.6, 8.6, -0.9, 4.4], equal: true, items: [
        {poly: [[0, 0], [2, 0], [0.6, 1.6]], color: 'blue', fill: true}, {poly: [[3, 0], [8, 0], [4.5, 4]], color: 'green', fill: true, label: '$75$ cm²'},
        {label: [1, 0], text: '$4$ cm', anchor: 's'}, {label: [5.5, 0], text: '$x$', anchor: 's', color: 'pink'},
        {label: [0.9, 1.75], text: '$12$ cm²', anchor: 'ne'}]},
      answer: {type: 'number', value: 10, unit: 'cm'},
      hint: 'Divide the areas to get the area factor. The length scale factor is its square root.',
      solution: ['Area factor $= \\frac{75}{12} = 6.25$', '$k = \\sqrt{6.25} = 2.5$', '$x = 4 \\times 2.5 = 10$ cm']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Two similar cones have volumes of $54$ cm³ and $250$ cm³. The smaller cone is $6$ cm tall. Find the height $h$ of the larger cone.',
      figure: solidPair('cone', 5 / 3, '$6$ cm', '$h$', '$h$'),
      answer: {type: 'number', value: 10, unit: 'cm'},
      hint: 'Divide the volumes and simplify the fraction. Which root undoes a cube?',
      solution: ['Volume factor $= \\frac{250}{54} = \\frac{125}{27}$', '$k = \\sqrt[3]{\\frac{125}{27}} = \\frac{5}{3}$', '$h = 6 \\times \\frac{5}{3} = 10$ cm']
    },
    {
      id: 'q8', level: 2, calc: true,
      prompt: 'Two mathematically similar jugs are $10$ cm and $15$ cm tall. The larger jug holds $1080$ cm³. How much does the smaller jug hold?',
      answer: {type: 'number', value: 320, unit: 'cm³'},
      hint: 'Capacity is a volume. You are going from the larger jug to the smaller one, so the answer must be smaller.',
      solution: ['$k = \\frac{15}{10} = 1.5$', 'Volume factor $= 1.5^3 = 3.375$', 'Smaller jug: $1080 \\div 3.375 = 320$ cm³']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Two mathematically similar statues have surface areas in the ratio $4 : 9$. What is the ratio of their volumes?',
      answer: {type: 'mcq', choices: ['$8 : 27$', '$16 : 81$', '$4 : 9$', '$2 : 3$'], correct: 0,
        why: {1: 'You squared the area ratio. Areas are already $k^2$: square-root them to get the lengths, $2 : 3$, then cube.',
          2: 'Areas and volumes do not scale by the same factor: areas use $k^2$, volumes use $k^3$.',
          3: '$2 : 3$ is the ratio of the lengths. Cube it to get the volumes.'}},
      hint: 'Find the ratio of the lengths first. Then decide which power volumes need.',
      solution: ['Lengths: $\\sqrt{4} : \\sqrt{9} = 2 : 3$', 'Volumes: $2^3 : 3^3 = 8 : 27$']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'Two mathematically similar cylinders have volumes of $16$ cm³ and $250$ cm³. The radius of the larger cylinder is $5$ cm. Find the radius of the smaller cylinder.',
      answer: {type: 'number', value: 2, unit: 'cm'},
      hint: 'Divide the volumes to get the volume factor, then undo the cube. Large to small means divide.',
      solution: ['Volume factor $= \\frac{250}{16} = 15.625$', '$k = \\sqrt[3]{15.625} = 2.5$', 'Radius $= 5 \\div 2.5 = 2$ cm']
    },
    {
      id: 'q11', level: 2, calc: true,
      prompt: 'A photograph is $8$ cm wide and has an area of $80$ cm². It is enlarged to a similar photograph with an area of $180$ cm². How wide is the enlarged photograph?',
      answer: {type: 'number', value: 12, unit: 'cm'},
      hint: 'The areas give you $k^2$. Find $k$, then use it on the width.',
      solution: ['Area factor $= \\frac{180}{80} = 2.25$', '$k = \\sqrt{2.25} = 1.5$', 'Width $= 8 \\times 1.5 = 12$ cm']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'Two mathematically similar containers have surface areas of $96$ cm² and $216$ cm². The volume of the smaller container is $160$ cm³. Find the volume of the larger container.',
      answer: {type: 'number', value: 540, unit: 'cm³'},
      hint: 'You cannot go straight from areas to volumes. Find the length scale factor first, then cube it.',
      solution: ['Area factor $= \\frac{216}{96} = 2.25$, so $k = \\sqrt{2.25} = 1.5$', 'Volume factor $= 1.5^3 = 3.375$', 'Volume $= 160 \\times 3.375 = 540$ cm³']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'Two mathematically similar ornaments are made of the same glass. The smaller one is $8$ cm tall and has a mass of $240$ g. The larger one has a mass of $1.5$ kg. Find the height of the larger ornament. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: 8 * Math.cbrt(6.25), sf: 3, unit: 'cm'},
      hint: 'Use the same units for both masses. With the same material, mass behaves like volume.',
      solution: ['$1.5$ kg $= 1500$ g, so the mass factor is $\\frac{1500}{240} = 6.25$', 'Mass works like volume: $k^3 = 6.25$, so $k = \\sqrt[3]{6.25} = 1.842\\ldots$', 'Height $= 8 \\times 1.842\\ldots = 14.73\\ldots$', '$= 14.7$ cm (3 s.f.)']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'A solid cone has height $12$ cm and volume $540$ cm³. A cut parallel to the base removes a small cone of height $4$ cm from the top. Find the volume of the frustum that is left.',
      figure: frustumFigure(12, 4, '$12$ cm', '$4$ cm'),
      answer: {type: 'number', value: 520, unit: 'cm³'},
      hint: 'The small cone is similar to the whole cone. Find its volume, then subtract.',
      solution: ['Small cone: $k = \\frac{4}{12} = \\frac{1}{3}$, so the volume factor is $\\frac{1}{27}$.', 'Small cone volume $= 540 \\times \\frac{1}{27} = 20$ cm³', 'Frustum $= 540 - 20 = 520$ cm³']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'Two mathematically similar statues are $1.2$ m and $3$ m tall. It costs \\$48 to paint the smaller statue. The cost is proportional to the area painted. Find the cost of painting the larger statue.',
      answer: {type: 'number', value: 300, unit: '$'},
      hint: 'Paint covers a surface. Which power of the length scale factor do areas use?',
      solution: ['$k = \\frac{3}{1.2} = 2.5$', 'Area factor $= 2.5^2 = 6.25$', 'Cost $= \\$48 \\times 6.25 = \\$300$']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'A map has a scale of $1 : 25\\,000$. A lake has an area of $6$ cm² on the map. Find the real area of the lake in km².',
      answer: {type: 'number', value: 0.375, unit: 'km²'},
      hint: 'Write $1$ cm on the map as a real distance in km first. Then remember that areas use the square.',
      solution: ['$1$ cm on the map is $25\\,000$ cm $= 0.25$ km', 'So $1$ cm² on the map is $0.25^2 = 0.0625$ km²', 'Lake: $6 \\times 0.0625 = 0.375$ km²']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Area or surface area of one shape from the other, given two matching lengths
      id: 'g-area', level: 1,
      make(r) {
        const k = r.pick([2, 3, 4, 5, 1.5, 2.5]), half = !Number.isInteger(k);
        const a = half ? 2 * r.int(2, 6) : r.int(3, k >= 4 ? 5 : 9), b = roundTo(a * k, 6), k2 = roundTo(k * k, 6);
        const A1 = half ? 4 * r.int(3, 15) : k >= 4 ? r.int(3, 20) : r.int(5, 40), A2 = roundTo(A1 * k2, 6);
        const up = r.chance(0.6), given = up ? A1 : A2, want = up ? A2 : A1, S = up ? 'smaller' : 'larger', W = up ? 'larger' : 'smaller';
        const ctx = r.pick(['triangle', 'shape', 'solid', 'solid']);
        let prompt;
        if (ctx === 'triangle') prompt = `Two similar triangles have corresponding sides of $${a}$ cm and $${b}$ cm. The area of the ${S} triangle is $${tex.num(given)}$ cm². Find the area of the ${W} triangle.`;
        else if (ctx === 'shape') prompt = `Shapes $P$ and $Q$ are similar. A side of $P$ is $${a}$ cm long, and the matching side of $Q$ is $${b}$ cm. ${up ? `$P$ has an area of $${given}$ cm². Find the area of $Q$.` : `$Q$ has an area of $${tex.num(given)}$ cm². Find the area of $P$.`}`;
        else {
          const [pl, sg] = r.pick([['cylinders', 'cylinder'], ['cones', 'cone'], ['vases', 'vase'], ['bottles', 'bottle'], ['statues', 'statue']]);
          prompt = `Two mathematically similar ${pl} have heights of $${a}$ cm and $${b}$ cm. The surface area of the ${S} ${sg} is $${tex.num(given)}$ cm². Find the surface area of the ${W} ${sg}.`;
        }
        return {
          level: 1, calc: half,
          prompt,
          answer: {type: 'number', value: want, unit: 'cm²'},
          hint: up ? 'Find the length scale factor from the two lengths. Areas are multiplied by its square.'
            : 'Find the length scale factor and square it. You are going from the larger shape to the smaller one, so divide.',
          solution: [`Length scale factor: $k = \\frac{${b}}{${a}} = ${tex.num(k)}$`, `Area factor: $k^2 = ${tex.num(k)}^2 = ${tex.num(k2)}$`,
            up ? `Area $= ${given} \\times ${tex.num(k2)} = ${tex.num(want)}$ cm²` : `Area $= ${tex.num(given)} \\div ${tex.num(k2)} = ${want}$ cm²`]
        };
      }
    },
    {
      // Volume, capacity or mass of one solid from the other, given two matching lengths
      id: 'g-volume', level: 1,
      make(r) {
        const k = r.pick([2, 3, 4, 1.5, 2.5]), half = !Number.isInteger(k);
        const a = half ? 2 * r.int(2, 6) : r.int(3, k === 4 ? 5 : 8), b = roundTo(a * k, 6), k3 = roundTo(k ** 3, 6);
        const kind = r.pick(['box', 'tin', 'cone', 'jug', 'statue']);
        const scale = kind === 'jug' || kind === 'statue' ? 10 : 1;
        const V1 = scale * (half ? 8 * r.int(1, 6) : k === 2 ? r.int(5, 40) : k === 3 ? r.int(2, 15) : r.int(2, 6));
        const V2 = roundTo(V1 * k3, 6), up = r.chance(0.6), given = up ? V1 : V2, want = up ? V2 : V1;
        const S = up ? 'smaller' : 'larger', W = up ? 'larger' : 'smaller', g = tex.num(given);
        const [prompt, unit, shape] = {
          box: [`Two mathematically similar boxes are $${a}$ cm and $${b}$ cm tall. The volume of the ${S} box is $${g}$ cm³. Find the volume of the ${W} box.`, 'cm³', 'cuboid'],
          tin: [`Two mathematically similar tins have heights of $${a}$ cm and $${b}$ cm. The ${S} tin has a volume of $${g}$ cm³. Find the volume of the ${W} tin.`, 'cm³', 'cylinder'],
          cone: [`Two similar cones have heights of $${a}$ cm and $${b}$ cm. The volume of the ${S} cone is $${g}$ cm³. Find the volume of the ${W} cone.`, 'cm³', 'cone'],
          jug: [`Two mathematically similar jugs are $${a}$ cm and $${b}$ cm tall. The ${S} jug holds $${g}$ ml. How much does the ${W} jug hold?`, 'ml', null],
          statue: [`Two similar statues are made of the same metal. They are $${a}$ cm and $${b}$ cm tall. The ${S} statue has a mass of $${g}$ g. Find the mass of the ${W} statue.`, 'g', null]
        }[kind];
        const what = kind === 'statue' ? 'Same metal, so the mass' : kind === 'jug' ? 'Capacity is a volume, so it' : 'The volume';
        return {
          level: 1, calc: half,
          prompt,
          ...(shape && r.chance(0.7) ? {figure: solidPair(shape, k, `$${a}$ cm`, `$${b}$ cm`)} : {}),
          answer: {type: 'number', value: want, unit},
          hint: up ? 'Find the length scale factor from the two heights. Volumes use its cube.'
            : 'Find the length scale factor and cube it. You are going from the larger solid to the smaller one, so divide.',
          solution: [`Length scale factor: $k = \\frac{${b}}{${a}} = ${tex.num(k)}$`, `${what} is multiplied by $k^3 = ${tex.num(k)}^3 = ${tex.num(k3)}$`,
            up ? `$${g} \\times ${tex.num(k3)} = ${tex.num(want)}$ ${unit}` : `$${g} \\div ${tex.num(k3)} = ${tex.num(want)}$ ${unit}`]
        };
      }
    },
    {
      // Ratios of lengths, surface areas and volumes of similar solids (whole-number scale factors)
      id: 'g-ratio', level: 2,
      make(r) {
        const n = r.int(2, 9);
        const [from, to] = r.pick([['lengths', 'surface areas'], ['lengths', 'volumes'], ['surface areas', 'lengths'], ['volumes', 'lengths'],
          ['surface areas', 'volumes'], ['volumes', 'surface areas'], ['surface areas', 'volumes']]);
        const pow = w => (w === 'lengths' ? 1 : w === 'volumes' ? 3 : 2);
        const G = n ** pow(from), N = n ** pow(to);
        const root = pow(from) === 3 ? `\\sqrt[3]{${G}}` : `\\sqrt{${G}}`;
        const cap = w => w[0].toUpperCase() + w.slice(1);
        return {
          level: 2, calc: false,
          prompt: `Two mathematically similar solids have ${from} in the ratio $1 : ${tex.num(G)}$. Their ${to} are in the ratio $1 : n$. Find $n$.`,
          answer: {type: 'number', value: N},
          hint: from === 'lengths' ? `The length scale factor is given. ${cap(to)} use a power of it: which one?`
            : `First find the length scale factor $k$ by undoing the ${pow(from) === 3 ? 'cube' : 'square'}.`,
          solution: [
            from === 'lengths' ? `The length scale factor is $k = ${n}$.` : `${cap(from)} are multiplied by $k^${pow(from)}$, so $k^${pow(from)} = ${G}$ and $k = ${root} = ${n}$.`,
            to === 'lengths' ? `Lengths are multiplied by $k$ itself, so the lengths are in the ratio $1 : ${n}$.` : `${cap(to)} are multiplied by $k^${pow(to)} = ${n}^${pow(to)} = ${N}$.`,
            `$n = ${N}$`]
        };
      }
    },
    {
      // A length from the areas of two similar shapes (square root of the area factor)
      id: 'g-len-area', level: 2,
      make(r) {
        // area ≈ m × length², so the shapes have sensible proportions
        const [p, q] = r.pick(KS), m = r.int(2, 4), t = q === 1 ? r.int(2, 5) : q === 2 ? r.int(1, 3) : r.int(1, 2);
        const A1 = q * q * m * t * t, A2 = p * p * m * t * t, a = q * t, b = p * t, up = r.chance(0.5);
        const S = up ? 'smaller' : 'larger', W = up ? 'larger' : 'smaller', given = up ? a : b;
        const prompt = {
          tri: `Two similar triangles have areas of $${A1}$ cm² and $${A2}$ cm². The shortest side of the ${S} triangle is $${given}$ cm. Find the shortest side of the ${W} triangle.`,
          shape: `Shapes $P$ and $Q$ are similar. $P$ has an area of $${A1}$ cm² and $Q$ has an area of $${A2}$ cm². ${up ? `The width of $P$ is $${a}$ cm. Find the width of $Q$.` : `The width of $Q$ is $${b}$ cm. Find the width of $P$.`}`,
          cone: `Two similar cones have curved surface areas of $${tex.num(A1)}$ cm² and $${tex.num(A2)}$ cm². The ${S} cone is $${given}$ cm tall. Find the height of the ${W} cone.`,
          statue: `Two mathematically similar statues have surface areas of $${A1}$ cm² and $${A2}$ cm². The ${S} statue is $${given}$ cm tall. How tall is the ${W} statue?`
        }[r.pick(['tri', 'shape', 'cone', 'statue'])];
        return {
          level: 2, calc: q > 1,
          prompt,
          answer: {type: 'number', value: up ? b : a, unit: 'cm'},
          hint: 'Divide the areas to get the area factor. The length scale factor is its square root.',
          solution: [`Area factor $= ${ratio(A2, A1, p * p, q * q)}$`, `Length scale factor $k = \\sqrt{${frac(p * p, q * q)}} = ${frac(p, q)}$`,
            up ? `Length $= ${a} \\times ${frac(p, q)} = ${b}$ cm` : `Length $= ${b} \\div ${frac(p, q)} = ${a}$ cm`]
        };
      }
    },
    {
      // A length from the volumes (or masses) of two similar solids (cube root of the volume factor)
      id: 'g-len-vol', level: 2,
      make(r) {
        const [p, q] = r.pick(KS.slice(0, 6));
        const kind = r.pick(['cone', 'cyl', 'jug', 'statue', 'box']), scale = kind === 'statue' || kind === 'jug' ? 10 : 1;
        // jugs and statues hold or weigh ten times more, so they are drawn taller too
        const m = q === 1 ? r.int(2, p === 2 ? 12 : 6) : r.int(1, 4), t = scale > 1 ? (q === 1 ? r.int(5, 12) : r.int(3, 6)) : q === 1 ? r.int(2, 6) : r.int(1, 3);
        const V1 = scale * q ** 3 * m, V2 = scale * p ** 3 * m, a = q * t, b = p * t, up = r.chance(0.5);
        const S = up ? 'smaller' : 'larger', W = up ? 'larger' : 'smaller', given = up ? a : b;
        const v1 = tex.num(V1), v2 = tex.num(V2);
        const prompt = {
          cone: `Two similar cones have volumes of $${v1}$ cm³ and $${v2}$ cm³. The ${S} cone is $${given}$ cm tall. Find the height $h$ of the ${W} cone.`,
          cyl: `Two mathematically similar cylinders have volumes of $${v1}$ cm³ and $${v2}$ cm³. The radius of the ${S} cylinder is $${given}$ cm. Find the radius of the ${W} cylinder.`,
          jug: `Two mathematically similar jugs hold $${v1}$ ml and $${v2}$ ml. The ${S} jug is $${given}$ cm tall. Find the height of the ${W} jug.`,
          statue: `Two similar solid statues are made of the same metal. Their masses are $${v1}$ g and $${v2}$ g. The ${S} statue is $${given}$ cm tall. How tall is the ${W} statue?`,
          box: `Two mathematically similar boxes have volumes of $${v1}$ cm³ and $${v2}$ cm³. The ${S} box is $${given}$ cm wide. Find the width of the ${W} box.`
        }[kind];
        return {
          level: 2, calc: q > 1,
          prompt,
          ...(kind === 'cone' ? {figure: solidPair('cone', p / q, up ? `$${a}$ cm` : '$h$', up ? '$h$' : `$${b}$ cm`, '$h$')} : {}),
          answer: {type: 'number', value: up ? b : a, unit: 'cm'},
          hint: `Divide the ${kind === 'statue' ? 'masses' : 'volumes'} to get the volume factor. Which root undoes a cube?`,
          solution: [`${kind === 'statue' ? 'Same metal, so the mass factor is the volume factor' : 'Volume factor'}: $${ratio(V2, V1, p ** 3, q ** 3)}$`,
            `Length scale factor $k = \\sqrt[3]{${frac(p ** 3, q ** 3)}} = ${frac(p, q)}$`,
            `${kind === 'cone' ? '' : 'Length '}$${kind === 'cone' ? 'h ' : ''}= ${up ? `${a} \\times` : `${b} \\div`} ${frac(p, q)} = ${up ? b : a}$ cm`]
        };
      }
    },
    {
      // Surface areas → a volume, or volumes → a surface area, through the length scale factor
      id: 'g-area-volume', level: 3,
      make(r) {
        const [p, q] = r.pick(KS);
        const m = q === 1 ? r.int(4, 30) : q === 2 ? r.int(3, 20) : r.int(2, q === 3 ? 12 : 9);
        const n = q === 1 ? r.int(5, 30) : q === 2 ? r.int(2, 14) : r.int(1, q === 3 ? 9 : 6);
        const S1 = q * q * m, S2 = p * p * m, V1 = q ** 3 * n, V2 = p ** 3 * n;
        const fromArea = r.chance(0.6), up = r.chance(0.5);
        const S = up ? 'smaller' : 'larger', W = up ? 'larger' : 'smaller';
        const [pl, sg] = r.pick([['containers', 'container'], ['bottles', 'bottle'], ['vases', 'vase'], ['jugs', 'jug'], ['buckets', 'bucket']]);
        const f2 = frac(p * p, q * q), f3 = frac(p ** 3, q ** 3), k = frac(p, q);
        if (fromArea) {
          return {
            level: 3, calc: true,
            prompt: `Two mathematically similar ${pl} have surface areas of $${S1}$ cm² and $${S2}$ cm². The volume of the ${S} ${sg} is $${tex.num(up ? V1 : V2)}$ cm³. Find the volume of the ${W} ${sg}.`,
            answer: {type: 'number', value: up ? V2 : V1, unit: 'cm³'},
            hint: 'Areas give you $k^2$, but volumes need $k^3$. Find the length scale factor $k$ first.',
            solution: [`Area factor $= ${ratio(S2, S1, p * p, q * q)}$, so $k = \\sqrt{${f2}} = ${k}$`, `Volume factor $= k^3 = ${fracPow(p, q, 3)} = ${f3}$`,
              up ? `Volume $= ${tex.num(V1)} \\times ${f3} = ${tex.num(V2)}$ cm³` : `Volume $= ${tex.num(V2)} \\div ${f3} = ${tex.num(V1)}$ cm³`]
          };
        }
        return {
          level: 3, calc: true,
          prompt: `Two mathematically similar ${pl} have volumes of $${tex.num(V1)}$ cm³ and $${tex.num(V2)}$ cm³. The surface area of the ${S} ${sg} is $${up ? S1 : S2}$ cm². Find the surface area of the ${W} ${sg}.`,
          answer: {type: 'number', value: up ? S2 : S1, unit: 'cm²'},
          hint: 'Volumes give you $k^3$, but areas need $k^2$. Find the length scale factor $k$ first.',
          solution: [`Volume factor $= ${ratio(V2, V1, p ** 3, q ** 3)}$, so $k = \\sqrt[3]{${f3}} = ${k}$`, `Area factor $= k^2 = ${fracPow(p, q, 2)} = ${f2}$`,
            up ? `Surface area $= ${S1} \\times ${f2} = ${S2}$ cm²` : `Surface area $= ${S2} \\div ${f2} = ${S1}$ cm²`]
        };
      }
    },
    {
      // Problems in context: a cone's frustum, an area on a map, a height from masses (3 s.f.), the cost of paint
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['frustum', 'map', 'mass', 'paint']);
        if (kind === 'frustum') {
          const [a, b] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]), t = r.int(2, 5);
          const m = b === 2 ? r.int(5, 25) : b === 3 ? r.int(2, 12) : r.int(2, 6);
          const H = b * t, h = a * t, V = b ** 3 * m, small = a ** 3 * m;
          return {
            level: 3, calc: true,
            prompt: `A solid cone has height $${H}$ cm and volume $${V}$ cm³. A cut parallel to the base removes a small cone of height $${h}$ cm from the top. Find the volume of the frustum that is left.`,
            figure: frustumFigure(H, h, `$${H}$ cm`, `$${h}$ cm`),
            answer: {type: 'number', value: V - small, unit: 'cm³'},
            hint: 'The small cone is similar to the whole cone. Find its volume, then subtract.',
            solution: [`The small cone is similar to the whole cone, with $k = \\frac{${h}}{${H}} = \\frac{${a}}{${b}}$.`,
              `Volume factor $= k^3 = \\frac{${a ** 3}}{${b ** 3}}$, so the small cone has volume $${V} \\times \\frac{${a ** 3}}{${b ** 3}} = ${small}$ cm³.`,
              `Frustum $= ${V} - ${small} = ${V - small}$ cm³`]
          };
        }
        if (kind === 'map') {
          const n = r.pick([10000, 20000, 25000, 50000]), A = r.int(2, 12), s = n / 100000, s2 = roundTo(s * s, 8), real = roundTo(A * s2, 8);
          const place = r.pick(['A lake', 'A forest', 'A park', 'A farm', 'A nature reserve']);
          return {
            level: 3, calc: true,
            prompt: `A map has a scale of $1 : ${tex.num(n)}$. ${place} covers an area of $${A}$ cm² on the map. Find its real area in km².`,
            answer: {type: 'number', value: real, unit: 'km²'},
            hint: 'Change the map scale into km first: what real distance is $1$ cm on the map? Then remember that areas use the square.',
            solution: [`$1$ cm on the map is $${tex.num(n)}$ cm $= ${tex.num(s)}$ km in real life.`, `So $1$ cm² on the map is $${tex.num(s)}^2 = ${tex.num(s2)}$ km².`,
              `Real area $= ${A} \\times ${tex.num(s2)} = ${tex.num(real)}$ km²`]
          };
        }
        if (kind === 'mass') {
          const R = r.pick([2, 3, 4, 5, 6, 7, 9, 10]), m1 = r.pick([40, 60, 80, 120, 150, 200, 250]), m2 = R * m1, h1 = r.int(4, 12);
          const k = Math.cbrt(R), h2 = h1 * k, kg = m2 >= 1000;
          const thing = r.pick([['ornaments', 'ornament', 'glass'], ['statues', 'statue', 'bronze'], ['chess pieces', 'chess piece', 'wood']]);
          return {
            level: 3, calc: true,
            prompt: `Two mathematically similar ${thing[0]} are made of the same ${thing[2]}. The smaller one is $${h1}$ cm tall and has a mass of $${m1}$ g. The larger one has a mass of $${kg ? tex.num(m2 / 1000) : m2}$ ${kg ? 'kg' : 'g'}. Find the height of the larger ${thing[1]}. Give your answer correct to 3 significant figures.`,
            answer: {type: 'number', value: h2, sf: 3, unit: 'cm'},
            hint: 'With the same material, mass behaves like volume. Divide the masses (in the same units), then undo the cube.',
            solution: [kg ? `$${tex.num(m2 / 1000)}$ kg $= ${m2}$ g, so the mass factor is $\\frac{${m2}}{${m1}} = ${R}$.` : `Mass factor $= \\frac{${m2}}{${m1}} = ${R}$`,
              `Same material, so mass works like volume: $k^3 = ${R}$ and $k = \\sqrt[3]{${R}} = ${calc(k)}$`,
              `Height $= ${h1} \\times ${calc(k)} = ${calc(h2)}$`, `$= ${shown3(h2)}$ cm (3 s.f.)`]
          };
        }
        const [p, q] = r.pick([[3, 2], [5, 2], [2, 1], [3, 1], [4, 3], [5, 4]]);
        const t = q === 1 ? r.int(10, 30) : q === 2 ? r.int(5, 15) : r.int(4, 10), c = r.int(2, 12);
        const h1 = q * t, h2 = p * t, c1 = q * q * c, c2 = p * p * c;
        return {
          level: 3, calc: true,
          prompt: `Two mathematically similar statues are $${h1}$ cm and $${h2}$ cm tall. It costs \\$${c1} to paint the smaller statue. The cost is proportional to the area painted. Find the cost of painting the larger statue.`,
          answer: {type: 'number', value: c2, unit: '$'},
          hint: 'Paint covers a surface, so the cost scales like an area. Which power of the length scale factor is that?',
          solution: [`$k = \\frac{${h2}}{${h1}} = ${frac(p, q)}$`, `Paint covers an area, so the cost is multiplied by $k^2 = ${frac(p * p, q * q)}$`,
            `Cost $= \\$${c1} \\times ${frac(p * p, q * q)} = \\$${c2}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: the smaller shape blue, the larger green; unknowns pink. Scales in the pictures are true:
  // tins and cones 0.4 units per cm (heights 6 and 9 cm), boxes 0.3 units per cm (4 and 10 cm).
  video: {
    scenes: [
      {
        chapter: 'Twice the size?',
        layout: 'split',
        figure: {view: [-0.6, 6.4, -0.9, 3.7], equal: true},
        beats: [
          {say: 'A sweet shop sells two boxes of the same shape. The big box is twice as long, twice as wide and twice as tall.',
            do: [{title: 'Twice the size?'}, {text: 'The big box is twice as long, twice as wide and twice as tall.'}, ...twoCubes()]},
          {say: 'It costs four times as much, because the cardboard is proportional to surface area. Most people guess it holds twice as many sweets. Is that right?',
            do: [{text: 'It costs $4$ times as much (cardboard $\\propto$ surface area). Does it hold $2$ times as many sweets?'}]},
          {say: 'Fill the big box with small boxes. Two along, two deep, and two layers: eight small boxes fit inside.',
            do: [{draw: cubeGrid([2.4, 0], 2.4, 2)}, {math: '2 \\times 2 \\times 2 = 8', id: 'eight', note: 'small boxes'}, {box: 'eight'}]},
          {say: 'So it holds eight times as many sweets, for four times the price. Lengths, areas and volumes grow by different amounts.',
            do: [{text: 'Lengths, areas and volumes grow by **different** amounts.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Areas',
        layout: 'split',
        figure: {view: [-1.3, 7, -1, 5.9], equal: true},
        beats: [
          {say: 'Start with a flat shape: a rectangle two centimetres by one. Enlarge it by scale factor three, so every length is multiplied by three.',
            do: [{title: 'Area scale factor'},
              {draw: [{rect: [[0, 4.2], 2, 1], color: 'blue', fill: true, label: '$2$ cm²'}, {label: [1, 5.2], text: '$2$ cm', anchor: 'n'}, {label: [0, 4.7], text: '$1$ cm', anchor: 'w'}]},
              {draw: [{rect: [[0, 0], 6, 3], color: 'green', fill: true}, {label: [3, 0], text: '$6$ cm', anchor: 's'}, {label: [0, 1.5], text: '$3$ cm', anchor: 'w'}]},
              {math: 'k = 3', id: 'k', note: 'length scale factor'}]},
          {say: 'How many copies of the small rectangle fit inside the big one? Three along, and three up.',
            do: [{draw: [{seg: [[2, 0], [2, 3]], color: 'white', dashed: true}, {seg: [[4, 0], [4, 3]], color: 'white', dashed: true},
              {seg: [[0, 1], [6, 1]], color: 'white', dashed: true}, {seg: [[0, 2], [6, 2]], color: 'white', dashed: true}]}]},
          {say: 'Three times three is nine. The area is nine times as big: three squared.',
            do: [{math: '\\text{area factor} = 3 \\times 3 = 3^2 = 9', id: 'af'}, {box: 'af'}]},
          {say: 'Check: the small area is two. The big one is six times three, eighteen, which is nine times two.',
            do: [{math: '6 \\times 3 = 18 = 9 \\times 2', id: 'chk', note: '$\\checkmark$'}]},
          {say: 'Area has two dimensions, and both are multiplied by k. So areas are multiplied by k squared, and that includes surface areas.',
            do: [{math: '\\text{area factor} = k^2', id: 'rule'}, {box: 'rule'}, {text: 'This includes surface areas of solids.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Volumes',
        layout: 'split',
        figure: {view: [-0.7, 7.3, -0.9, 3.9], equal: true},
        beats: [
          {say: 'Now a solid. Here is a one centimetre cube, and the same cube enlarged by scale factor three.',
            do: [{title: 'Volume scale factor'}, {draw: [...cuboid([0, 0], 0.9, 0.9, 0.9, 'blue'), {label: [0.45, 0], text: '$1$ cm', anchor: 's'}]},
              {draw: [...cuboid([2.9, 0], 2.7, 2.7, 2.7, 'green'), {label: [4.25, 0], text: '$3$ cm', anchor: 's'}, {label: [2.9, 1.35], text: '$3$ cm', anchor: 'w'},
                {label: [6.167, 0.405], text: '$3$ cm', anchor: 'se'}]},
              {math: 'k = 3', id: 'k'}]},
          {say: 'Count the small cubes inside. The front layer is three by three: nine cubes.',
            do: [{draw: cubeGrid([2.9, 0], 2.7, 3)}, {math: '3 \\times 3 = 9', id: 'layer', note: 'one layer'}]},
          {say: 'There are three layers, so twenty seven cubes. The volume is multiplied by three cubed.',
            do: [{math: '9 \\times 3 = 27', id: 'n27', note: 'three layers'}, {math: '\\text{volume factor} = 3^3 = 27', id: 'vf'}, {box: 'vf'}]},
          {say: 'Volume has three dimensions: length, width and height. Each is multiplied by k, so volumes are multiplied by k cubed.',
            do: [{math: '\\text{volume factor} = k^3', id: 'rule'}, {box: 'rule'}, {text: 'Masses and capacities too, for the same material.', tone: 'accent'}]},
          {say: 'So one length scale factor gives you all three: k for lengths, k squared for areas, and k cubed for volumes.',
            do: [{clear: 'board'}, {math: '\\begin{array}{l|c} \\text{lengths} & \\times k \\\\ \\text{areas} & \\times k^2 \\\\ \\text{volumes} & \\times k^3 \\end{array}', id: 'tab'}, {box: 'tab'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'split',
        figure: {view: [-1.3, 7, -1.7, 4.4], equal: true},
        beats: [
          {say: 'Two similar tins are six and nine centimetres tall. The small tin has a surface area of eighty square centimetres, and a volume of sixty four cubic centimetres.',
            do: [{title: 'Worked example'},
              {draw: [...cylinder(1.2, 0, 0.9, 2.4, 'blue'), ...heightLine(0, 0, 2.4, '$6$ cm'), {label: [1.2, -0.2], text: '$80$ cm²', anchor: 's'}, {label: [1.2, -0.75], text: '$64$ cm³', anchor: 's'}]},
              {draw: [...cylinder(5.35, 0, 1.35, 3.6, 'green'), ...heightLine(3.7, 0, 3.6, '$9$ cm'), {label: [5.35, 2.3], text: '$?$', id: 'qa', color: 'pink'},
                {label: [5.35, 1.4], text: '$?$', id: 'qv', color: 'pink'}]}]},
          {say: 'Step one, always: the length scale factor, from two matching lengths. Nine divided by six is one point five.',
            do: [{math: 'k = \\frac{9}{6} = 1.5', id: 'k'}, {box: 'k'}]},
          {say: 'Surface area is an area, so multiply by k squared. One point five squared is two point two five, giving one hundred and eighty square centimetres.',
            do: [{math: '80 \\times 1.5^2 = 80 \\times 2.25', id: 'a1'}, {math: '= 180 \\text{ cm}^2', id: 'a2'}, {fade: 'qa'},
              {draw: {label: [5.35, 2.3], text: '$180$ cm²', color: 'pink'}}]},
          {say: 'For volume, multiply by k cubed: three point three seven five. Sixty four times that is two hundred and sixteen cubic centimetres.',
            do: [{math: '64 \\times 1.5^3 = 64 \\times 3.375', id: 'v1'}, {math: '= 216 \\text{ cm}^3', id: 'v2'}, {fade: 'qv'},
              {draw: {label: [5.35, 1.4], text: '$216$ cm³', color: 'pink'}}]},
          {say: 'Sense check: the large tin has more of everything, and its volume grew fastest.',
            do: [{text: 'The volume grew fastest.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Working backwards',
        layout: 'split',
        figure: {view: [-1.3, 7, -1.25, 4], equal: true},
        beats: [
          {say: 'Now backwards. Two similar cones have volumes of forty and one hundred and thirty five cubic centimetres. The small one is six centimetres tall. How tall is the large one?',
            do: [{title: 'Working backwards'},
              {draw: [...cone(1.2, 0, 0.9, 2.4, 'blue'), ...heightLine(0, 0, 2.4, '$6$ cm'), {label: [1.2, -0.3], text: '$40$ cm³', anchor: 's'}]},
              {draw: [...cone(5.35, 0, 1.35, 3.6, 'green'), ...heightLine(3.7, 0, 3.6, '$h$', {color: 'pink', id: 'hl'}), {label: [5.35, -0.42], text: '$135$ cm³', anchor: 's'}]}]},
          {say: 'Divide the volumes to get the volume scale factor: three point three seven five.',
            do: [{math: 'k^3 = \\frac{135}{40} = 3.375', id: 'v'}]},
          {say: 'That is k cubed, so undo it with a cube root. k is one point five.',
            do: [{math: 'k = \\sqrt[3]{3.375} = 1.5', id: 'k', note: 'cube root'}]},
          {say: 'Multiply the height by k: six times one point five is nine centimetres.',
            do: [{math: 'h = 6 \\times 1.5 = 9 \\text{ cm}', id: 'ans'}, {box: 'ans'}, {fade: 'hl'},
              {draw: {label: [3.7, 1.8], text: '$9$ cm', anchor: 'w', color: 'pink'}}]},
          {say: 'Careful. A square root here gives about one point eight four, and the wrong height. Square roots undo areas; cube roots undo volumes.',
            do: [{math: '\\sqrt{3.375} \\approx 1.84', id: 'w', note: 'wrong root'}, {strike: 'w'}, {text: 'Area factor: square root. Volume factor: **cube** root.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-1.3, 8, -0.9, 3.9], equal: true},
        beats: [
          {say: 'Your turn. Two similar boxes are four and ten centimetres tall. The small box has a volume of twenty four cubic centimetres.',
            do: [{title: 'Your turn'},
              {draw: [...cuboid([0.3, 0], 1.2, 1.2, 0.72, 'blue'), ...heightLine(0, 0, 1.2, '$4$ cm'), {label: [0.9, 0], text: '$24$ cm³', anchor: 's'}]},
              {draw: [...cuboid([4, 0], 3, 3, 1.8, 'green'), ...heightLine(3.7, 0, 3, '$10$ cm'), {label: [5.5, 0], text: '$?$', anchor: 's', id: 'q6', color: 'pink'}]},
              {text: 'Heights $4$ cm and $10$ cm. The small box has volume $24$ cm³.'}]},
          {say: 'Find the volume of the large box. Start with the length scale factor.',
            do: [{try: 'Find the volume of the large box.', seconds: 8}]},
          {say: 'k is ten over four, two point five. Cubed, that is fifteen point six two five. Twenty four times that is three hundred and seventy five cubic centimetres.',
            do: [{answer: '$k = 2.5$, $k^3 = 15.625$, volume $= 24 \\times 15.625 = 375$ cm³'}, {fade: 'q6'},
              {draw: {label: [5.5, 0], text: '$375$ cm³', anchor: 's', color: 'pink'}}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.5, 6, -1.3, 4], equal: true},
        beats: [
          {say: 'Exam style. Two similar bottles have surface areas of forty eight and one hundred and eight square centimetres. The larger holds two hundred and seventy cubic centimetres.',
            do: [{title: 'Exam-style'},
              {draw: [...bottle(1, 0, 0.9, 2.4, 'blue'), {label: [1, -0.3], text: '$48$ cm²', anchor: 's'}, {label: [1, 0.9], text: '$V$', color: 'pink', id: 'V7'}]},
              {draw: [...bottle(4.2, 0, 1.35, 3.6, 'green'), {label: [4.2, -0.42], text: '$108$ cm²', anchor: 's'}, {label: [4.2, 1.2], text: '$270$ cm³'}]}]},
          {say: 'Find the volume of the smaller bottle. We have areas but want a volume, so go through k. The area factor is two point two five.',
            do: [{math: 'k^2 = \\frac{108}{48} = 2.25', id: 's1', note: 'area factor'}]},
          {say: 'Square root to get k: one point five. Then cube it: the volume scale factor is three point three seven five.',
            do: [{math: 'k = \\sqrt{2.25} = 1.5', id: 's2'}, {math: 'k^3 = 1.5^3 = 3.375', id: 's3'}]},
          {say: 'Going from large to small, divide. Two hundred and seventy divided by three point three seven five is eighty cubic centimetres.',
            do: [{math: 'V = 270 \\div 3.375 = 80 \\text{ cm}^3', id: 'ans'}, {box: 'ans'}, {fade: 'V7'},
              {draw: {label: [1, 0.9], text: '$80$ cm³', color: 'pink'}}]},
          {say: 'A common slip is squaring the area factor. Two point two five squared is about five point zero six, not three point three seven five.',
            do: [{math: '2.25^2 \\approx 5.06', id: 'w', note: 'wrong: that is $k^4$'}, {strike: 'w'}]},
          {say: 'Always come back to k: square root the area factor, then cube it.',
            do: [{text: 'Area factor $\\to$ square root $\\to k \\to$ cube.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.6, 6.4, -0.9, 3.7], equal: true},
        beats: [
          {say: 'To recap. Find the length scale factor k from two matching lengths.',
            do: [{title: 'Recap'}, ...twoCubes(), {math: 'k = \\frac{\\text{new length}}{\\text{old length}}', id: 'k'}]},
          {say: 'Areas, including surface areas, are multiplied by k squared. Volumes, masses and capacities are multiplied by k cubed.',
            do: [{draw: cubeGrid([2.4, 0], 2.4, 2)}, {list: ['Areas: $\\times k^2$', 'Volumes, masses, capacities: $\\times k^3$']}]},
          {say: 'Working backwards, square root an area factor, or cube root a volume factor. Now try the practice questions.',
            do: [{list: ['From areas: $k = \\sqrt{\\text{area factor}}$', 'From volumes: $k = \\sqrt[3]{\\text{volume factor}}$']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
