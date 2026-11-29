// Circles, arcs and sectors (0580 C5.3, 0607 C6.3): circle vocabulary, circumference and area (forwards and
// backwards), arc length, sector area and sector perimeter as fractions of the circle, with the sector angle a
// factor of 360°; answers exact in terms of π or rounded. Major sectors and other angles are Extended (E5.3);
// radians and segment areas belong to 'radians'; volumes of cylinders to 'solids'.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const D2R = Math.PI / 180;
const r3 = x => Math.round(x * 1000) / 1000;
const range = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);
/** Point at angle a (degrees) on the circle centre c, radius r. */
const polar = (c, r, a) => [r3(c[0] + r * Math.cos(a * D2R)), r3(c[1] + r * Math.sin(a * D2R))];
const arcPts = (c, r, a0, a1, n) => Array.from({length: n + 1}, (_, i) => polar(c, r, a0 + (a1 - a0) * i / n));
/** A sector as a polygon: the centre, then points along the arc from a0 to a1. */
const sectorPoly = (c, r, a0, a1, n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 6))) => [c, ...arcPts(c, r, a0, a1, n)];
const COMPASS = ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'];
/** The compass anchor nearest to the direction a (degrees). */
const compass = a => COMPASS[((Math.round(a / 45) % 8) + 8) % 8];

/** kπ in TeX and in parser syntax (π alone when k = 1). */
const piTex = k => (k === 1 ? '\\pi' : `${tex.num(k)}\\pi`);
const piPlain = k => (k === 1 ? 'pi' : `${k}pi`);
/** Calculator display: truncated (not rounded) to `d` decimal places, then "…". */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
/** x rounded as an answer spec asks, trailing zeros kept (7.96, 25.1, 3850, 12 100). */
function shown(x, spec) {
  if (spec.sf) {
    const v = Number(x.toPrecision(spec.sf)), digits = Math.floor(Math.log10(Math.abs(v))) + 1;
    return digits >= spec.sf ? tex.num(v) : v.toFixed(spec.sf - digits);
  }
  return roundTo(x, spec.dp ?? 0).toFixed(Math.max(0, spec.dp ?? 0));
}
const howRound = spec => (spec.sf ? `${spec.sf} significant figures` : `${spec.dp} decimal place${spec.dp === 1 ? '' : 's'}`);
const shortRound = spec => (spec.sf ? `${spec.sf} s.f.` : `${spec.dp} d.p.`);
const howAsk = (exact, spec) => (exact ? 'Give your answer in terms of $\\pi$.' : `Give your answer correct to ${howRound(spec)}.`);

/** Sector angles that are factors of 360°, with n = 360 ÷ angle (the sector is 1/n of the circle). */
const ANGLES = [[30, 12], [36, 10], [40, 9], [45, 8], [60, 6], [72, 5], [90, 4], [120, 3]];
/** Contexts for whole circles: the given length (radius or diameter) is a whole number from lo to hi. */
const CONTEXTS = [
  {text: 'A circle', u: 'cm', lo: 2, hi: 15, fig: true},
  {text: 'A circle', u: 'm', lo: 2, hi: 12, fig: true},
  {text: 'A circular plate', u: 'cm', lo: 8, hi: 15},
  {text: 'A circular pond', u: 'm', lo: 2, hi: 9},
  {text: 'A coin', u: 'mm', lo: 8, hi: 14},
  {text: 'A round clock face', u: 'cm', lo: 10, hi: 20}
];

// ----- practice-card figures -----

/** A circle with its radius (given 'r') or diameter (given 'd') labelled. */
function circleFigure(given, text) {
  const items = [{circle: [[0, 0], 3], color: 'blue', fill: true}, {point: [0, 0], color: 'white'}];
  if (given === 'd') items.push({seg: [[-3, 0], [3, 0]], color: 'orange'}, {label: [1.5, 0], text, anchor: 'n'});
  else items.push({seg: [[0, 0], polar([0, 0], 3, 35)], color: 'pink'}, {label: polar([0, 0], 1.5, 35), text, anchor: 'nw'});
  return {view: [-4, 4, -3.6, 3.6], equal: true, items};
}

/** A sector of radius 3 from angle `start`, with optional radius, angle and vertex labels. */
function sectorFigure({angle, start = 0, rText = '', angleText = '', names = false, whole = false}) {
  const R = 3, O = [0, 0], end = start + angle, mid = start + angle / 2;
  const A = polar(O, R, start), B = polar(O, R, end), pts = sectorPoly(O, R, start, end);
  const items = [];
  if (whole) items.push({circle: [O, R], color: 'muted'});
  items.push({poly: pts, color: 'blue', fill: true});
  if (angle === 90) items.push({angle: [A, O, B], right: true, color: 'muted'});
  else if (angleText) items.push({angle: [A, O, B], label: angleText, color: 'yellow'});
  if (rText) items.push({label: polar(O, R / 2, start), text: rText, anchor: compass(start - 90)});
  if (names) {
    items.push({point: O, label: '$O$', anchor: compass(mid + 180), color: 'white'},
      {point: A, label: '$A$', anchor: compass(start - 20), color: 'white'},
      {point: B, label: '$B$', anchor: compass(end + 20), color: 'white'});
  }
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const box = whole ? [-R, R, -R, R] : [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return {view: [r3(box[0] - 1.4), r3(box[1] + 1.4), r3(box[2] - 1.1), r3(box[3] + 1.1)], equal: true, items};
}

/** A semicircle with its diameter labelled underneath. */
function semicircleFigure(text) {
  return {view: [-4, 4, -1.2, 3.8], equal: true, items: [
    {poly: sectorPoly([0, 0], 3, 0, 180, 30), color: 'blue', fill: true}, {label: [0, 0], text, anchor: 's'}]};
}

/** A rectangle L × W with a semicircle on its right-hand W end (to scale). */
function lawnFigure(L, W, {len, wid}) {
  const k = Math.min(6 / (L + W / 2), 3.6 / W), l = r3(L * k), w = r3(W * k), h = r3(w / 2);
  return {view: [-1.5, r3(l + h + 0.7), -1.1, r3(w + 0.7)], equal: true, items: [
    {rect: [[0, 0], l, w], color: 'green', fill: true},
    {poly: sectorPoly([l, h], h, -90, 90, 16), color: 'green', fill: true},
    {label: [r3(l / 2), 0], text: len, anchor: 's'}, {label: [0, h], text: wid, anchor: 'w'}]};
}

/** A circular pond (radius a) inside a path of width b, drawn to scale. */
function ringFigure(a, b, {inner, width}) {
  const k = 3.4 / (a + b), A = r3(a * k), B = r3((a + b) * k);
  return {view: [-B - 0.7, B + 0.7, -B - 0.7, B + 0.7], equal: true, items: [
    {circle: [[0, 0], B], color: 'green', fill: true}, {circle: [[0, 0], A], color: 'blue', fill: true},
    {seg: [[0, 0], [A, 0]], color: 'white'}, {seg: [[A, 0], [B, 0]], color: 'pink'}, {point: [0, 0], color: 'white'},
    {label: [r3(A / 2), 0], text: inner, anchor: 's'}, {label: [r3((A + B) / 2), 0], text: width, anchor: 'n', color: 'pink'}]};
}

/** A square with a quarter circle centred at its bottom-left corner; the part outside the quarter circle is shaded. */
function squareQuarterFigure(text) {
  const S = 4;
  return {view: [-1.3, 5.1, -1.1, 4.8], equal: true, items: [
    {poly: [[S, S], ...arcPts([0, 0], S, 90, 0, 18)], color: 'green', fill: true},
    {rect: [[0, 0], S, S], color: 'white'}, {arc: [[0, 0], S, 0, 90], color: 'blue'},
    {label: [S / 2, 0], text, anchor: 's'}, {label: [0, S / 2], text, anchor: 'w'}]};
}

// ----- video geometry -----
const O = [0, 0];
// Area proof: a circle of radius 2 cut into 8 slices of 45°. Top-half slices (blue, k = 0…3) turn to point down
// with their apexes on y = −1; bottom-half slices (green, k = 4…7) turn to point up and slot in between.
const RA = 2, WA = 2 * RA * Math.sin(22.5 * D2R), HA = RA * Math.cos(22.5 * D2R), XA = 4.2, YA = -1;
const slice = k => sectorPoly(O, RA, 45 * k, 45 * k + 45, 8);
function sliceRow(k) {
  const top = k < 4, phi = (top ? 67.5 - 45 * k : 247.5 - 45 * k) * D2R;
  const apex = top ? [XA + (3 - k) * WA, YA] : [XA + WA / 2 + (k - 4) * WA, YA + HA];
  const c = Math.cos(phi), s = Math.sin(phi);
  return slice(k).map(([x, y]) => [r3(apex[0] + x * c - y * s), r3(apex[1] + x * s + y * c)]);
}
const ROW_MID = r3(XA + 1.75 * WA);
const TWO_PI = r3(2 * Math.PI);
// The wheel used in the opening, the worked example and the recap.
const WHEEL_R = polar(O, 3, 120);
// Exam-style sector: radius 5 (drawn), from 20° to 60°.
const EA = polar(O, 5, 20), EB = polar(O, 5, 60);

export default {
  id: 'circles',
  title: 'Circles, arcs and sectors',
  unit: 'mensuration',
  tier: 'core',
  requires: ['plane-measures'],
  syllabus: {'0580': ['C5.3'], '0607': ['C6.3']},
  summary: 'Use $C = \\pi d$ and $A = \\pi r^2$ for a circle, and take a fraction of them for arcs and sectors.',

  learn: {
    intro: 'Wheels, pizzas, running tracks, clock faces: circles are everywhere. Two formulas tell you how far it is round a circle and how much space it covers, and one simple fraction does the same for any slice of it.',
    sections: [
      {
        title: 'The parts of a circle',
        body: [
          'The **radius** $r$ goes from the centre to the edge. The **diameter** $d$ goes right across, through the centre, so it is two radii end to end: $d = 2r$.',
          'The **circumference** is the distance all the way round. An **arc** is part of the circumference, and a **sector** is a slice between two radii and an arc, like a slice of pizza. A **semicircle** is half a circle.',
          'A **chord** is a straight line joining two points on the circle. The region between a chord and its arc is a **segment** (not a sector).'
        ],
        formula: 'd = 2r',
        tip: 'Read the question twice: is the length you are given the radius or the diameter? Most circle mistakes start right there.'
      },
      {
        title: 'Circumference',
        body: [
          'Roll a circle along a line for one full turn and its circumference is laid out flat. It always comes to just over three diameters: $3.14159\\ldots$ of them. That number is called $\\pi$ (pi).',
          'So $C = \\pi d$. Because $d = 2r$, this is the same as $C = 2\\pi r$.',
          'A circle of radius $5$ cm has $C = 2 \\times \\pi \\times 5 = 10\\pi$ cm. If the question says "in terms of $\\pi$", stop there. Otherwise use the $\\pi$ key: $31.4$ cm to 3 significant figures.'
        ],
        formula: 'C = \\pi d = 2\\pi r',
        tip: 'Sense check: the circumference is a little more than three times the diameter.'
      },
      {
        title: 'Area',
        body: [
          'Cut a circle into thin slices and lay them in a row, alternately pointing down and up. They make a shape that is almost a rectangle: its height is the radius $r$, and its length is half the circumference, $\\pi r$.',
          'So the area is $\\pi r \\times r = \\pi r^2$. Square the radius first, then multiply by $\\pi$.',
          'A circle of diameter $10$ cm has radius $5$ cm, so $A = \\pi \\times 5^2 = 25\\pi = 78.5$ cm² (3 s.f.).',
          'You can work backwards too. If the area is $49\\pi$ cm², then $\\pi r^2 = 49\\pi$, so $r^2 = 49$ and $r = 7$ cm.'
        ],
        formula: 'A = \\pi r^2',
        tip: 'Circumference is a length (cm); area is a surface (cm²). Ask yourself: am I going round the edge, or covering the inside?'
      },
      {
        title: 'Arcs and sectors',
        body: [
          'A sector with angle $\\theta$ at the centre is the fraction $\\frac{\\theta}{360}$ of the whole circle. A $60^\\circ$ sector is $\\frac{60}{360} = \\frac{1}{6}$ of the circle: six of them would fill it.',
          'So its **arc length** is that fraction of the circumference, and its **area** is that fraction of the area of the circle.',
          'The **perimeter** of a sector is the arc **plus the two radii**. The perimeter of a semicircle is half the circumference plus the diameter.'
        ],
        formula: '\\text{arc} = \\frac{\\theta}{360} \\times 2\\pi r \\qquad \\text{sector} = \\frac{\\theta}{360} \\times \\pi r^2',
        tip: 'Simplify the fraction first: $\\frac{90}{360} = \\frac{1}{4}$, $\\frac{120}{360} = \\frac{1}{3}$, $\\frac{40}{360} = \\frac{1}{9}$. The rest of the working is then easy.'
      }
    ],
    keyFacts: [
      {label: 'Diameter and radius', tex: 'd = 2r'},
      {label: 'Circumference of a circle', tex: 'C = \\pi d = 2\\pi r'},
      {label: 'Area of a circle', tex: 'A = \\pi r^2'},
      {label: 'Arc length, angle $\\theta$ at the centre', tex: '\\frac{\\theta}{360} \\times 2\\pi r'},
      {label: 'Sector area, angle $\\theta$ at the centre', tex: '\\frac{\\theta}{360} \\times \\pi r^2'},
      {label: 'Perimeter of a sector', tex: '\\text{arc length} + 2r'}
    ]
  },

  examples: [
    {
      title: 'Circumference and area',
      level: 1,
      question: 'A circular plate has diameter $26$ cm. Find (a) its circumference, (b) its area. Give each answer correct to 3 significant figures.',
      steps: [
        {text: 'The diameter is given, so use $C = \\pi d$ directly.', tex: 'C = \\pi \\times 26 = 81.681\\ldots'},
        {text: 'Round only at the end, to 3 significant figures.', tex: 'C \\approx 81.7 \\text{ cm}'},
        {text: 'The area formula needs the radius, so halve the diameter first.', tex: 'r = 26 \\div 2 = 13'},
        {text: 'Square the radius, then multiply by $\\pi$.', tex: 'A = \\pi \\times 13^2 = 169\\pi = 530.92\\ldots'},
        {text: 'Round, and use square units because an area covers a surface.', tex: 'A \\approx 531 \\text{ cm}^2'}
      ],
      answer: '(a) $81.7$ cm (b) $531$ cm²'
    },
    {
      title: 'Arc length and sector area',
      level: 2,
      question: 'A sector has radius $6$ cm and angle $120^\\circ$. Find (a) its arc length, (b) its area. Give your answers in terms of $\\pi$.',
      steps: [
        {text: 'A sector is a fraction of the whole circle. Find the fraction first and simplify it.', tex: '\\frac{120}{360} = \\frac{1}{3}'},
        {text: 'The arc is part of the circumference, so find the whole circumference.', tex: '2 \\times \\pi \\times 6 = 12\\pi'},
        {text: 'The arc is one third of it.', tex: '\\text{arc} = \\tfrac{1}{3} \\times 12\\pi = 4\\pi \\text{ cm}'},
        {text: 'The sector is part of the area, so find the area of the whole circle.', tex: '\\pi \\times 6^2 = 36\\pi'},
        {text: 'The sector is one third of that.', tex: '\\text{sector} = \\tfrac{1}{3} \\times 36\\pi = 12\\pi \\text{ cm}^2'}
      ],
      answer: '(a) $4\\pi$ cm (b) $12\\pi$ cm²'
    },
    {
      title: 'Exam-style: a window',
      level: 3,
      question: 'A window is a rectangle $120$ cm high and $80$ cm wide, with a semicircle on top. The diameter of the semicircle is the top edge of the rectangle. Find (a) the area of the window, (b) the perimeter of the window. Give each answer correct to 3 significant figures.',
      steps: [
        {text: 'Split the window into two shapes you know: a rectangle and a semicircle.', tex: '\\text{area} = 120 \\times 80 + \\tfrac{1}{2}\\pi r^2'},
        {text: 'The semicircle sits on the $80$ cm edge, so $80$ cm is its diameter and the radius is half of it.', tex: 'r = 80 \\div 2 = 40'},
        {text: 'A semicircle is half of a circle, so halve $\\pi r^2$.', tex: '\\tfrac{1}{2} \\times \\pi \\times 40^2 = 800\\pi = 2513.27\\ldots'},
        {text: 'Add the rectangle, and round only at the end.', tex: '9600 + 2513.27\\ldots = 12\\,113.27\\ldots \\approx 12\\,100 \\text{ cm}^2'},
        {text: 'For the perimeter, go round the outside only: three edges of the rectangle (its top edge is inside the window) and the curved half of the circumference.', tex: 'P = 120 + 80 + 120 + \\tfrac{1}{2} \\times \\pi \\times 80'},
        {text: 'Half the circumference is $40\\pi = 125.66\\ldots$ cm. Add it on.', tex: 'P = 320 + 125.66\\ldots = 445.66\\ldots \\approx 446 \\text{ cm}'}
      ],
      answer: '(a) $12\\,100$ cm² (b) $446$ cm'
    }
  ],

  mistakes: [
    {
      wrong: 'Using the diameter in the area formula: a circle of diameter $10$ cm has area $\\pi \\times 10^2 = 314$ cm².',
      right: 'Halve it first: $r = 5$ cm, so $A = \\pi \\times 5^2 = 25\\pi = 78.5$ cm².',
      why: '$A = \\pi r^2$ uses the radius. Squaring the diameter makes the answer four times too big: $314 \\div 78.5 = 4$.'
    },
    {
      wrong: 'The perimeter of a quarter circle of radius $8$ cm is $\\frac{1}{4} \\times 16\\pi = 4\\pi$ cm.',
      right: 'Perimeter $=$ arc $+$ two radii $= 4\\pi + 8 + 8 = 16 + 4\\pi \\approx 28.6$ cm.',
      why: '$4\\pi$ is only the curved edge. Trace round the shape with your finger: you also travel along two straight radii.'
    },
    {
      wrong: 'Working out $\\pi r^2$ as $(\\pi r)^2$: for $r = 3$, typing $(\\pi \\times 3)^2 = 88.8$.',
      right: 'Square only the radius: $\\pi \\times 3^2 = 9\\pi \\approx 28.3$.',
      why: 'In $\\pi r^2$ only $r$ is squared. Squaring $\\pi$ as well multiplies the answer by another $3.14\\ldots$: $88.8 \\div 28.3 \\approx 3.14$.'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: true,
      prompt: 'A circle has radius $5$ cm. Find its circumference. Give your answer correct to 1 decimal place.',
      figure: circleFigure('r', '$5$ cm'),
      answer: {type: 'number', value: 10 * Math.PI, dp: 1, unit: 'cm'},
      hint: 'Use $C = 2\\pi r$, or double the radius to get the diameter and use $C = \\pi d$.',
      solution: ['$C = 2\\pi r = 2 \\times \\pi \\times 5 = 10\\pi$', '$C = 31.415\\ldots$', '$C = 31.4$ cm (1 d.p.)']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A circle has radius $3$ cm. Find its area. Give your answer in terms of $\\pi$.',
      answer: {type: 'expr', value: '9pi', vars: []},
      hint: 'Use $A = \\pi r^2$: square the radius, and leave $\\pi$ as it is.',
      solution: ['$A = \\pi r^2 = \\pi \\times 3^2$', '$A = 9\\pi$ cm²']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: '$O$ is the centre of the circle. What is the name of the shaded shape $OAB$?',
      figure: sectorFigure({angle: 70, start: 25, names: true, whole: true}),
      answer: {type: 'mcq', choices: ['A sector', 'A segment', 'An arc', 'A semicircle'], correct: 0,
        why: {1: 'A segment is cut off by a chord (a straight line across the circle). This shape is bounded by two radii and an arc.',
          2: 'An arc is only the curved edge $AB$. The shaded region also has two straight radii as edges.',
          3: 'A semicircle is exactly half a circle. This slice is much smaller than half.'}},
      hint: 'Look at the edges of the shaded shape: two of them go to the centre.',
      solution: ['The shape is bounded by two radii, $OA$ and $OB$, and the arc $AB$.', 'A slice like this is a **sector**.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A circle has diameter $14$ cm. Which of these is its circumference?',
      answer: {type: 'mcq', choices: ['$14\\pi$ cm', '$28\\pi$ cm', '$49\\pi$ cm', '$196\\pi$ cm'], correct: 0,
        why: {1: 'You doubled the diameter. $C = \\pi d$ uses the diameter as it is (or $2\\pi r$ with $r = 7$).',
          2: '$49\\pi = \\pi \\times 7^2$ is the area, not the distance round.',
          3: '$196\\pi = \\pi \\times 14^2$: that is the area formula with the diameter instead of the radius.'}},
      hint: 'Circumference $= \\pi \\times$ diameter.',
      solution: ['$C = \\pi d = \\pi \\times 14$', '$C = 14\\pi$ cm']
    },
    {
      id: 'q5', level: 1, calc: true,
      prompt: 'A circle has diameter $10$ cm. Find its area, correct to 3 significant figures.',
      figure: circleFigure('d', '$10$ cm'),
      answer: {type: 'number', value: 25 * Math.PI, sf: 3, unit: 'cm²'},
      hint: 'The area formula uses the radius. What is the radius when the diameter is $10$ cm?',
      solution: ['$r = 10 \\div 2 = 5$ cm', '$A = \\pi \\times 5^2 = 25\\pi = 78.539\\ldots$', '$A = 78.5$ cm² (3 s.f.)']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'A sector has radius $9$ cm and angle $120^\\circ$. Find its arc length. Give your answer in terms of $\\pi$.',
      figure: sectorFigure({angle: 120, start: 30, rText: '$9$ cm', angleText: '$120^\\circ$'}),
      answer: {type: 'expr', value: '6pi', vars: []},
      hint: 'What fraction of the whole circle is a $120^\\circ$ sector? Take that fraction of the circumference.',
      solution: ['$\\frac{120}{360} = \\frac{1}{3}$ of the circle.', 'Whole circumference: $2 \\times \\pi \\times 9 = 18\\pi$', 'Arc $= \\frac{1}{3} \\times 18\\pi = 6\\pi$ cm']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'A sector has radius $8$ cm and angle $45^\\circ$. Find the area of the sector, correct to 3 significant figures.',
      figure: sectorFigure({angle: 45, start: 20, rText: '$8$ cm', angleText: '$45^\\circ$'}),
      answer: {type: 'number', value: 8 * Math.PI, sf: 3, unit: 'cm²'},
      hint: 'Find the fraction of the circle first, then take that fraction of $\\pi r^2$.',
      solution: ['$\\frac{45}{360} = \\frac{1}{8}$ of the circle.', 'Whole area: $\\pi \\times 8^2 = 64\\pi$', 'Sector $= \\frac{1}{8} \\times 64\\pi = 8\\pi = 25.132\\ldots$', '$= 25.1$ cm² (3 s.f.)']
    },
    {
      id: 'q8', level: 2, calc: true,
      prompt: 'Find the perimeter of a semicircle with diameter $10$ cm. Give your answer correct to 1 decimal place.',
      figure: semicircleFigure('$10$ cm'),
      answer: {type: 'number', value: 10 + 5 * Math.PI, dp: 1, unit: 'cm'},
      hint: 'The perimeter is the curved edge plus the straight edge. The curved edge is half of a full circumference.',
      solution: ['Curved edge: $\\frac{1}{2} \\times \\pi \\times 10 = 5\\pi = 15.707\\ldots$ cm', 'Straight edge: the diameter, $10$ cm', 'Perimeter $= 10 + 5\\pi = 25.707\\ldots = 25.7$ cm (1 d.p.)']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A circle has area $64\\pi$ cm². Find its circumference. Give your answer in terms of $\\pi$.',
      answer: {type: 'expr', value: '16pi', vars: []},
      hint: 'Use the area to find the radius first: $\\pi r^2 = 64\\pi$.',
      solution: ['$\\pi r^2 = 64\\pi$, so $r^2 = 64$ and $r = 8$ cm.', '$C = 2 \\times \\pi \\times 8 = 16\\pi$ cm']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'The circumference of a circle is $50$ cm. Find its radius, correct to 3 significant figures.',
      answer: {type: 'number', value: 50 / (2 * Math.PI), sf: 3, unit: 'cm'},
      hint: 'Put the circumference into $C = 2\\pi r$, then divide both sides by $2\\pi$.',
      solution: ['$2\\pi r = 50$', '$r = \\frac{50}{2\\pi} = 7.957\\ldots$', '$r = 7.96$ cm (3 s.f.)']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the perimeter of a quarter circle with radius $8$ cm.',
      figure: sectorFigure({angle: 90, start: 0, rText: '$8$ cm'}),
      answer: {type: 'mcq', choices: ['$16 + 4\\pi$ cm', '$4\\pi$ cm', '$8 + 4\\pi$ cm', '$16 + 16\\pi$ cm'], correct: 0,
        why: {1: 'That is only the curved arc. The perimeter also includes the two straight edges.',
          2: 'There are two straight edges, and both are radii of $8$ cm.',
          3: 'The arc is only a quarter of the circumference: $\\frac{1}{4} \\times 16\\pi = 4\\pi$, not the whole $16\\pi$.'}},
      hint: 'Trace round the shape: one curved edge and two straight edges.',
      solution: ['Arc $= \\frac{1}{4} \\times 2 \\times \\pi \\times 8 = 4\\pi$', 'Straight edges: $8 + 8 = 16$', 'Perimeter $= 16 + 4\\pi$ cm']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'The diagram shows a sector $OAB$ of a circle with centre $O$ and radius $12$ cm. Angle $AOB = 30^\\circ$. Find the perimeter of the sector. Give your answer correct to 3 significant figures.',
      figure: sectorFigure({angle: 30, start: 15, rText: '$12$ cm', angleText: '$30^\\circ$', names: true}),
      answer: {type: 'number', value: 24 + 2 * Math.PI, sf: 3, unit: 'cm'},
      hint: 'The perimeter goes all the way round the sector: the arc and both straight edges.',
      solution: ['$\\frac{30}{360} = \\frac{1}{12}$ of the circle.', 'Arc $AB = \\frac{1}{12} \\times 2 \\times \\pi \\times 12 = 2\\pi = 6.283\\ldots$ cm', 'Perimeter $= 12 + 12 + 2\\pi = 30.283\\ldots = 30.3$ cm (3 s.f.)']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'A sector of a circle with radius $10$ cm has area $25\\pi$ cm². Find the angle of the sector.',
      answer: {type: 'number', value: 90, unit: '°'},
      hint: 'Compare the sector with the whole circle: what fraction of the full area $\\pi r^2$ is it?',
      solution: ['Whole circle: $\\pi \\times 10^2 = 100\\pi$ cm²', '$\\frac{25\\pi}{100\\pi} = \\frac{1}{4}$ of the circle', 'Angle $= \\frac{1}{4} \\times 360^\\circ = 90^\\circ$']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'A lawn is a rectangle $12$ m long and $8$ m wide, with a semicircle on one of the $8$ m ends. Find the area of the lawn, correct to 3 significant figures.',
      figure: lawnFigure(12, 8, {len: '$12$ m', wid: '$8$ m'}),
      answer: {type: 'number', value: 96 + 8 * Math.PI, sf: 3, unit: 'm²'},
      hint: 'Split the lawn into a rectangle and a semicircle. Which length is the diameter of the semicircle?',
      solution: ['Rectangle: $12 \\times 8 = 96$ m²', 'Semicircle: diameter $8$ m, so $r = 4$ m. Area $= \\frac{1}{2} \\times \\pi \\times 4^2 = 8\\pi = 25.132\\ldots$ m²', 'Total $= 96 + 8\\pi = 121.13\\ldots = 121$ m² (3 s.f.)']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'A bicycle wheel has diameter $70$ cm. How many complete turns does the wheel make when the bicycle travels $1$ km?',
      answer: {type: 'number', value: 454},
      hint: 'In one turn the bicycle moves forward one circumference. Change $1$ km into centimetres first.',
      solution: ['One turn: $C = \\pi \\times 70 = 219.911\\ldots$ cm', '$1$ km $= 100\\,000$ cm', '$100\\,000 \\div 219.911\\ldots = 454.72\\ldots$', 'So the wheel makes $454$ complete turns (the $455$th is not finished).']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'A circular pond of radius $4$ m is surrounded by a path $3$ m wide. Find the area of the path. Give your answer in terms of $\\pi$.',
      figure: ringFigure(4, 3, {inner: '$4$ m', width: '$3$ m'}),
      answer: {type: 'expr', value: '33pi', vars: []},
      hint: 'The path is the big circle with the pond taken away. What is the radius of the big circle?',
      solution: ['Outer radius: $4 + 3 = 7$ m', 'Path $= \\pi \\times 7^2 - \\pi \\times 4^2 = 49\\pi - 16\\pi$', 'Path $= 33\\pi$ m²']
    }
  ],

  generators: [
    {
      // Circumference from the radius or the diameter, exact or rounded
      id: 'g-circumference', level: 1,
      make(r) {
        const c = r.pick(CONTEXTS), useD = r.chance(0.5), n = r.int(c.lo, c.hi), exact = r.chance(0.4);
        const spec = r.chance(0.5) ? {dp: 1} : {sf: 3}, u = c.u, k = useD ? n : 2 * n, C = k * Math.PI;
        return {
          level: 1, calc: !exact,
          prompt: `${c.text} has ${useD ? 'diameter' : 'radius'} $${n}$ ${u}. Find its circumference. ${howAsk(exact, spec)}`,
          ...(c.fig ? {figure: circleFigure(useD ? 'd' : 'r', `$${n}$ ${u}`)} : {}),
          answer: exact ? {type: 'expr', value: piPlain(k), vars: []} : {type: 'number', value: C, ...spec, unit: u},
          hint: useD ? 'You know the diameter, so use $C = \\pi d$.' : 'You know the radius, so use $C = 2\\pi r$ (the diameter is two radii).',
          solution: [useD ? `$C = \\pi d = \\pi \\times ${n} = ${piTex(k)}$` : `$C = 2\\pi r = 2 \\times \\pi \\times ${n} = ${piTex(k)}$`,
            ...(exact ? [`$C = ${piTex(k)}$ ${u}`] : [`$C = ${calc(C)}$`, `$C = ${shown(C, spec)}$ ${u} (${shortRound(spec)})`])]
        };
      }
    },
    {
      // Area from the radius or the diameter (halve it first), exact or rounded
      id: 'g-area', level: 1,
      make(r) {
        const c = r.pick(CONTEXTS), useD = r.chance(0.5), exact = r.chance(0.4);
        const rad = useD ? r.int(Math.max(2, Math.ceil(c.lo / 2)), Math.floor(c.hi / 2)) : r.int(c.lo, c.hi);
        const n = useD ? 2 * rad : rad, spec = r.chance(0.5) ? {dp: 1} : {sf: 3}, u = c.u, k = rad * rad, A = k * Math.PI;
        return {
          level: 1, calc: !exact,
          prompt: `${c.text} has ${useD ? 'diameter' : 'radius'} $${n}$ ${u}. Find its area. ${howAsk(exact, spec)}`,
          ...(c.fig ? {figure: circleFigure(useD ? 'd' : 'r', `$${n}$ ${u}`)} : {}),
          answer: exact ? {type: 'expr', value: piPlain(k), vars: []} : {type: 'number', value: A, ...spec, unit: `${u}²`},
          hint: useD ? 'The area formula uses the radius, so halve the diameter first.' : 'Use $A = \\pi r^2$: square the radius first, then multiply by $\\pi$.',
          solution: [...(useD ? [`$r = ${n} \\div 2 = ${rad}$ ${u}`] : []), `$A = \\pi r^2 = \\pi \\times ${rad}^2 = ${piTex(k)}$`,
            ...(exact ? [`$A = ${piTex(k)}$ ${u}²`] : [`$A = ${calc(A)}$`, `$A = ${shown(A, spec)}$ ${u}² (${shortRound(spec)})`])]
        };
      }
    },
    {
      // Arc length or sector area as a fraction of the circle (angle a factor of 360°)
      id: 'g-sector', level: 2,
      make(r) {
        const [theta, n] = r.pick(ANGLES), arc = r.chance(0.5), exact = r.chance(0.5);
        const ok = x => (arc ? (2 * x) % n === 0 : (x * x) % n === 0);
        const rad = exact ? r.pick(range(3, 20).filter(ok)) : r.int(3, 15);
        const spec = r.chance(0.5) ? {sf: 3} : {dp: 1}, style = r.pick(['fig', 'fig', 'words', 'pizza']);
        const u = style === 'pizza' ? 'cm' : r.pick(['cm', 'cm', 'm']), unit = arc ? u : `${u}²`;
        const whole = arc ? 2 * rad : rad * rad, k = whole / n, val = k * Math.PI;
        const what = arc ? 'the arc length' : 'the area of the sector';
        let prompt;
        if (style === 'pizza') prompt = `A round pizza of radius $${rad}$ cm is cut into $${n}$ equal slices. Find ${arc ? 'the length of the curved crust of one slice' : 'the area of one slice'}. ${howAsk(exact, spec)}`;
        else if (style === 'words') prompt = `A sector of a circle has radius $${rad}$ ${u} and angle $${theta}^\\circ$ at the centre. Find ${what}. ${howAsk(exact, spec)}`;
        else prompt = `The diagram shows a sector of a circle with radius $${rad}$ ${u} and angle $${theta}^\\circ$. Find ${what}. ${howAsk(exact, spec)}`;
        const name = style === 'pizza' ? (arc ? 'Crust' : 'Slice') : (arc ? 'Arc' : 'Sector');
        const start = r.pick([0, 15, 30, 90 - theta / 2]);
        return {
          level: 2, calc: !exact,
          prompt,
          ...(style === 'fig' ? {figure: sectorFigure({angle: theta, start, rText: `$${rad}$ ${u}`, angleText: `$${theta}^\\circ$`})} : {}),
          answer: exact ? {type: 'expr', value: piPlain(k), vars: []} : {type: 'number', value: val, ...spec, unit},
          hint: `What fraction of the whole circle is ${style === 'pizza' ? 'one slice' : 'the sector'}? Take that fraction of the ${arc ? 'circumference' : 'area of the circle'}.`,
          solution: [style === 'pizza' ? `Each slice is $\\frac{1}{${n}}$ of the pizza (an angle of $${theta}^\\circ$).` : `$\\frac{${theta}}{360} = \\frac{1}{${n}}$ of the circle.`,
            arc ? `Whole circumference: $2 \\times \\pi \\times ${rad} = ${piTex(whole)}$` : `Whole area: $\\pi \\times ${rad}^2 = ${piTex(whole)}$`,
            exact ? `${name} $= \\frac{1}{${n}} \\times ${piTex(whole)} = ${piTex(k)}$ ${unit}` : `${name} $= \\frac{1}{${n}} \\times ${piTex(whole)} = ${calc(val)}$`,
            ...(exact ? [] : [`${name} $= ${shown(val, spec)}$ ${unit} (${shortRound(spec)})`])]
        };
      }
    },
    {
      // Working backwards: radius or diameter from the area or circumference, or one from the other
      id: 'g-reverse', level: 2,
      make(r) {
        const kind = r.pick(['A-r', 'C-A', 'A-C', 'C-r', 'A-r-round']), u = r.pick(['cm', 'cm', 'm']);
        if (kind === 'C-r') {
          const C = r.int(20, 150), askD = r.chance(0.5), v = askD ? C / Math.PI : C / (2 * Math.PI);
          const lead = r.chance(0.5) ? `The circumference of a circle is $${C}$ ${u}.` : `A piece of wire $${C}$ ${u} long is bent to make a complete circle.`;
          return {
            level: 2, calc: true,
            prompt: `${lead} Find the ${askD ? 'diameter' : 'radius'} of the circle, correct to 3 significant figures.`,
            answer: {type: 'number', value: v, sf: 3, unit: u},
            hint: askD ? 'Use $C = \\pi d$ and divide both sides by $\\pi$.' : 'Use $C = 2\\pi r$ and divide both sides by $2\\pi$.',
            solution: askD ? [`$\\pi d = ${C}$`, `$d = \\frac{${C}}{\\pi} = ${calc(v)}$`, `$d = ${shown(v, {sf: 3})}$ ${u} (3 s.f.)`]
              : [`$2\\pi r = ${C}$`, `$r = \\frac{${C}}{2\\pi} = ${calc(v)}$`, `$r = ${shown(v, {sf: 3})}$ ${u} (3 s.f.)`]
          };
        }
        if (kind === 'A-r-round') {
          const A = r.int(20, 400), q = A / Math.PI, v = Math.sqrt(q);
          return {
            level: 2, calc: true,
            prompt: `A circle has area $${A}$ ${u}². Find its radius, correct to 3 significant figures.`,
            answer: {type: 'number', value: v, sf: 3, unit: u},
            hint: 'Set $\\pi r^2$ equal to the area. Divide by $\\pi$, then take the square root.',
            solution: [`$\\pi r^2 = ${A}$`, `$r^2 = \\frac{${A}}{\\pi} = ${calc(q)}$`, `$r = ${calc(v)}$`, `$r = ${shown(v, {sf: 3})}$ ${u} (3 s.f.)`]
          };
        }
        const rad = r.int(2, 15), a = rad * rad;
        if (kind === 'A-r') {
          const askD = r.chance(0.4);
          return {
            level: 2, calc: false,
            prompt: `A circle has area $${piTex(a)}$ ${u}². Find its ${askD ? 'diameter' : 'radius'}.`,
            answer: {type: 'number', value: askD ? 2 * rad : rad, unit: u},
            hint: 'Set $\\pi r^2$ equal to the area, then divide both sides by $\\pi$.',
            solution: [`$\\pi r^2 = ${piTex(a)}$`, `$r^2 = ${a}$, so $r = \\sqrt{${a}} = ${rad}$ ${u}`, ...(askD ? [`$d = 2r = ${2 * rad}$ ${u}`] : [])]
          };
        }
        if (kind === 'C-A') {
          return {
            level: 2, calc: false,
            prompt: `A circle has circumference $${piTex(2 * rad)}$ ${u}. Find its area. Give your answer in terms of $\\pi$.`,
            answer: {type: 'expr', value: piPlain(a), vars: []},
            hint: 'Use the circumference to find the radius first.',
            solution: [`$2\\pi r = ${piTex(2 * rad)}$, so $r = ${rad}$ ${u}`, `$A = \\pi \\times ${rad}^2 = ${piTex(a)}$ ${u}²`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `A circle has area $${piTex(a)}$ ${u}². Find its circumference. Give your answer in terms of $\\pi$.`,
          answer: {type: 'expr', value: piPlain(2 * rad), vars: []},
          hint: 'Use the area to find the radius first.',
          solution: [`$\\pi r^2 = ${piTex(a)}$, so $r^2 = ${a}$ and $r = ${rad}$ ${u}`, `$C = 2 \\times \\pi \\times ${rad} = ${piTex(2 * rad)}$ ${u}`]
        };
      }
    },
    {
      // Perimeter of a sector, quarter circle or semicircle: arc plus the straight edges
      id: 'g-perimeter', level: 3,
      make(r) {
        const kind = r.pick(['sector', 'sector', 'quarter', 'semi']), exact = r.chance(0.4);
        const spec = r.chance(0.5) ? {sf: 3} : {dp: 1}, u = r.pick(['cm', 'cm', 'm']);
        const finish = (straight, k, lines, prompt, figure, hint) => {
          const P = straight + k * Math.PI, arcStr = Number.isInteger(k * 100) ? piTex(k) : calc(k * Math.PI);
          return {
            level: 3, calc: !exact, prompt, figure,
            answer: exact ? {type: 'expr', value: `${straight}+${piPlain(k)}`, vars: []} : {type: 'number', value: P, ...spec, unit: u},
            hint,
            solution: [...lines, exact ? `Perimeter $= ${straight} + ${piTex(k)}$ ${u}`
              : `Perimeter $= ${straight} + ${arcStr} = ${calc(P)} = ${shown(P, spec)}$ ${u} (${shortRound(spec)})`]
          };
        };
        if (kind === 'semi') {
          const d = 2 * r.int(3, 12), k = d / 2;
          return finish(d, k, [`Curved edge: $\\frac{1}{2} \\times \\pi \\times ${d} = ${piTex(k)}$`, `Straight edge: the diameter, $${d}$ ${u}`],
            `A semicircle has diameter $${d}$ ${u}. Find its perimeter. ${howAsk(exact, spec)}`, semicircleFigure(`$${d}$ ${u}`),
            'The perimeter is the curved edge (half of a full circumference) plus the straight diameter.');
        }
        if (kind === 'quarter') {
          const rad = exact ? 2 * r.int(2, 8) : r.int(3, 15), k = rad / 2;
          return finish(2 * rad, k, [`Arc: $\\frac{1}{4} \\times 2 \\times \\pi \\times ${rad} = ${piTex(k)}$`, `Straight edges: two radii, $${rad} + ${rad} = ${2 * rad}$ ${u}`],
            `The diagram shows a quarter circle of radius $${rad}$ ${u}. Find its perimeter. ${howAsk(exact, spec)}`,
            sectorFigure({angle: 90, start: r.pick([0, 90, 180, 270]), rText: `$${rad}$ ${u}`}),
            'The perimeter is the whole boundary: the curved arc and the two straight radii.');
        }
        const [theta, n] = r.pick(ANGLES.filter(([t]) => t !== 90));
        const rad = exact ? r.pick(range(3, 20).filter(x => (2 * x) % n === 0)) : r.int(3, 15), k = 2 * rad / n;
        const arcStr = Number.isInteger(k * 100) ? piTex(k) : calc(k * Math.PI);
        return finish(2 * rad, k, [`$\\frac{${theta}}{360} = \\frac{1}{${n}}$ of the circle.`, `Arc $AB = \\frac{1}{${n}} \\times 2 \\times \\pi \\times ${rad} = ${arcStr}$`,
          `Straight edges: $OA + OB = ${rad} + ${rad} = ${2 * rad}$ ${u}`],
        `The diagram shows a sector $OAB$ of a circle with centre $O$ and radius $${rad}$ ${u}. Angle $AOB = ${theta}^\\circ$. Find the perimeter of the sector. ${howAsk(exact, spec)}`,
        sectorFigure({angle: theta, start: r.pick([0, 15, 30, 90 - theta / 2]), rText: `$${rad}$ ${u}`, angleText: `$${theta}^\\circ$`, names: true}),
        'The perimeter is the whole boundary: the arc plus the two straight edges, which are both radii.');
      }
    },
    {
      // Backwards from a sector: the angle (or the radius) from an arc length or sector area in terms of π
      id: 'g-angle', level: 3,
      make(r) {
        const [theta, n] = r.pick(ANGLES), arc = r.chance(0.5), askAngle = r.chance(0.6), u = r.pick(['cm', 'cm', 'm']);
        const ok = x => (arc ? (2 * x) % n === 0 : (x * x) % n === 0);
        const rad = r.pick(range(3, 20).filter(ok)), whole = arc ? 2 * rad : rad * rad, k = whole / n;
        const given = `${arc ? 'arc length' : 'area'} $${piTex(k)}$ ${arc ? u : `${u}²`}`;
        if (askAngle) {
          return {
            level: 3, calc: false,
            prompt: `A sector of a circle with radius $${rad}$ ${u} has ${given}. Find the angle of the sector.`,
            answer: {type: 'number', value: theta, unit: '°'},
            hint: `Compare the sector with the whole circle: what fraction of the ${arc ? 'circumference' : 'area of the circle'} is it?`,
            solution: [arc ? `Whole circumference: $2 \\times \\pi \\times ${rad} = ${piTex(whole)}$` : `Whole circle: $\\pi \\times ${rad}^2 = ${piTex(whole)}$`,
              `Fraction: $\\frac{${piTex(k)}}{${piTex(whole)}} = \\frac{1}{${n}}$`, `Angle $= \\frac{1}{${n}} \\times 360^\\circ = ${theta}^\\circ$`]
          };
        }
        return {
          level: 3, calc: false,
          prompt: `A sector of a circle has angle $${theta}^\\circ$ and ${given}. Find the radius of the circle.`,
          answer: {type: 'number', value: rad, unit: u},
          hint: `The sector is a fraction of the circle. Use that fraction to find the whole ${arc ? 'circumference' : 'area'} first.`,
          solution: [`$\\frac{${theta}}{360} = \\frac{1}{${n}}$, so the whole ${arc ? 'circumference' : 'circle'} is $${n} \\times ${piTex(k)} = ${piTex(whole)}$`,
            arc ? `$2\\pi r = ${piTex(whole)}$, so $r = ${rad}$ ${u}` : `$\\pi r^2 = ${piTex(whole)}$, so $r^2 = ${whole}$ and $r = ${rad}$ ${u}`]
        };
      }
    },
    {
      // Problems in context: a lawn with a semicircular end, a path round a pond, a turning wheel, a square minus a quarter circle
      id: 'g-composite', level: 3,
      make(r) {
        const kind = r.pick(['lawn', 'path', 'wheel', 'square']);
        if (kind === 'lawn') {
          const W = r.pick([4, 6, 8, 10, 12]), L = r.int(W + 2, 20), h = W / 2, area = r.chance(0.5);
          const fig = lawnFigure(L, W, {len: `$${L}$ m`, wid: `$${W}$ m`});
          if (area) {
            const semi = h * h / 2, total = L * W + semi * Math.PI;
            return {
              level: 3, calc: true,
              prompt: `A lawn is a rectangle $${L}$ m long and $${W}$ m wide, with a semicircle on one of the $${W}$ m ends. Find the area of the lawn, correct to 3 significant figures.`,
              figure: fig,
              answer: {type: 'number', value: total, sf: 3, unit: 'm²'},
              hint: 'Split the lawn into a rectangle and a semicircle. Which length is the diameter of the semicircle?',
              solution: [`Rectangle: $${L} \\times ${W} = ${L * W}$ m²`, `Semicircle: radius $${h}$ m, area $\\frac{1}{2} \\times \\pi \\times ${h}^2 = ${piTex(semi)} = ${calc(semi * Math.PI)}$ m²`,
                `Total $= ${L * W} + ${piTex(semi)} = ${calc(total)} = ${shown(total, {sf: 3})}$ m² (3 s.f.)`]
            };
          }
          const P = 2 * L + W + h * Math.PI;
          return {
            level: 3, calc: true,
            prompt: `A lawn is a rectangle $${L}$ m long and $${W}$ m wide, with a semicircle on one of the $${W}$ m ends. A fence goes all the way round the edge of the lawn. Find the length of the fence, correct to 3 significant figures.`,
            figure: fig,
            answer: {type: 'number', value: P, sf: 3, unit: 'm'},
            hint: 'Go round the outside: which straight edges are on the boundary, and how long is the curved edge?',
            solution: [`Straight edges: $${L} + ${L} + ${W} = ${2 * L + W}$ m (the edge where the semicircle joins is inside the lawn)`,
              `Curved edge: $\\frac{1}{2} \\times \\pi \\times ${W} = ${piTex(h)} = ${calc(h * Math.PI)}$ m`,
              `Fence $= ${2 * L + W} + ${piTex(h)} = ${calc(P)} = ${shown(P, {sf: 3})}$ m (3 s.f.)`]
          };
        }
        if (kind === 'path') {
          const a = r.int(2, 6), b = r.int(1, 4), R = a + b, k = R * R - a * a, exact = r.chance(0.5);
          const [thing, path] = r.pick([['circular pond', 'path'], ['circular flower bed', 'gravel path'], ['round fountain', 'paved path']]);
          return {
            level: 3, calc: !exact,
            prompt: `A ${thing} of radius $${a}$ m is surrounded by a ${path} $${b}$ m wide. Find the area of the ${path}. ${howAsk(exact, {sf: 3})}`,
            figure: ringFigure(a, b, {inner: `$${a}$ m`, width: `$${b}$ m`}),
            answer: exact ? {type: 'expr', value: piPlain(k), vars: []} : {type: 'number', value: k * Math.PI, sf: 3, unit: 'm²'},
            hint: `The ${path} is the big circle with the middle taken away. What is the radius of the big circle?`,
            solution: [`Outer radius: $${a} + ${b} = ${R}$ m`, `Area $= \\pi \\times ${R}^2 - \\pi \\times ${a}^2 = ${piTex(R * R)} - ${piTex(a * a)} = ${piTex(k)}$`,
              exact ? `Area $= ${piTex(k)}$ m²` : `Area $= ${calc(k * Math.PI)} = ${shown(k * Math.PI, {sf: 3})}$ m² (3 s.f.)`]
          };
        }
        if (kind === 'wheel') {
          const d = r.pick([50, 55, 60, 64, 65, 70, 72, 75]), C = d * Math.PI;
          if (r.chance(0.5)) {
            // complete turns: pick a distance whose turn count is not close to a whole number
            const dists = r.shuffle([1, 1.2, 1.5, 2, 2.5, 3, 4, 5]);
            const D = dists.find(x => { const f = x * 100000 / C % 1; return f > 0.1 && f < 0.9; }) ?? dists[0];
            const cm = D * 100000, turns = cm / C;
            return {
              level: 3, calc: true,
              prompt: `A bicycle wheel has diameter $${d}$ cm. How many complete turns does the wheel make when the bicycle travels $${tex.num(D)}$ km?`,
              answer: {type: 'number', value: Math.floor(turns)},
              hint: 'In one turn the bicycle moves forward one circumference. Change the distance into centimetres first.',
              solution: [`One turn: $C = \\pi \\times ${d} = ${calc(C)}$ cm`, `$${tex.num(D)}$ km $= ${tex.num(cm)}$ cm`,
                `$${tex.num(cm)} \\div ${calc(C)} = ${calc(turns, 2)}$`, `So $${Math.floor(turns)}$ complete turns.`]
            };
          }
          const N = r.int(20, 200), m = N * C / 100;
          return {
            level: 3, calc: true,
            prompt: `A bicycle wheel has diameter $${d}$ cm. How far does the bicycle travel when the wheel turns $${N}$ times? Give your answer in metres, correct to 3 significant figures.`,
            answer: {type: 'number', value: m, sf: 3, unit: 'm'},
            hint: 'Each turn moves the bicycle one circumference. Find that first, then multiply.',
            solution: [`One turn: $C = \\pi \\times ${d} = ${calc(C)}$ cm`, `$${N}$ turns: $${N} \\times ${calc(C)} = ${calc(N * C)}$ cm`,
              `$= ${calc(m)}$ m $= ${shown(m, {sf: 3})}$ m (3 s.f.)`]
          };
        }
        const s = r.int(4, 20), q = s * s / 4, shaded = s * s - q * Math.PI;
        return {
          level: 3, calc: true,
          prompt: `The diagram shows a square of side $${s}$ cm. A quarter circle with radius $${s}$ cm and centre at one corner of the square is drawn inside it. Find the area of the shaded region, correct to 3 significant figures.`,
          figure: squareQuarterFigure(`$${s}$ cm`),
          answer: {type: 'number', value: shaded, sf: 3, unit: 'cm²'},
          hint: 'Shaded area = square − quarter circle. The quarter circle is a quarter of a whole circle of radius equal to the side.',
          solution: [`Square: $${s}^2 = ${s * s}$ cm²`, `Quarter circle: $\\frac{1}{4} \\times \\pi \\times ${s}^2 = ${piTex(q)} = ${calc(q * Math.PI)}$ cm²`,
            `Shaded $= ${s * s} - ${calc(q * Math.PI)} = ${calc(shaded)} = ${shown(shaded, {sf: 3})}$ cm² (3 s.f.)`]
        };
      }
    }
  ],

  // Colours: arcs yellow, radius pink, diameter orange. Rolling: the unpainted arc runs from −90° to 270° − θ.
  video: {
    scenes: [
      {
        chapter: 'The parts of a circle',
        layout: 'split',
        figure: {view: [-3.9, 3.9, -3.5, 3.6], equal: true},
        beats: [
          {say: 'A bicycle wheel is seventy centimetres across. When it turns once, how far does the bicycle move forward?',
            do: [{title: 'Circles, arcs and sectors'}, {text: 'A $70$ cm wheel turns once. How far does the bicycle move?'},
              {draw: [{seg: [[-3.8, -3], [3.8, -3]], color: 'muted'}, {circle: [O, 3], id: 'wheel', color: 'yellow'}]},
              {draw: [{seg: [[-3, 0], [3, 0]], id: 'dia', color: 'orange'}, {label: [1.5, 0], text: '$70$ cm', anchor: 'n', color: 'orange'}]}]},
          {say: 'First, the parts of a circle. The radius goes from the centre to the edge.',
            do: [{draw: [{point: O, label: '$O$', anchor: 'se', color: 'white'}, {seg: [O, WHEEL_R], id: 'rad', color: 'pink', label: '$r$', anchor: 'ne'}]},
              {text: 'The **radius** $r$ goes from the centre $O$ to the edge.'}]},
          {say: 'The diameter goes right across, through the centre. It is two radii, so d equals two r.',
            do: [{highlight: 'dia'}, {math: 'd = 2r', id: 'd2r', note: 'the **diameter** is two radii'}]},
          {say: 'The distance all the way round is the circumference: exactly how far the wheel rolls in one turn.',
            do: [{highlight: 'wheel'}, {text: 'The **circumference** is the distance all the way round.'},
              {draw: {arc: [O, 3, 90, 91], id: 'rimtrace', color: 'pink'}},
              {animate: {id: 'rimtrace', to: {arc: [O, 3, 90, 449]}, dur: 2.6}, at: 0.3}]},
          {say: 'A slice between two radii is a sector, and its curved edge is an arc.',
            do: [{draw: [{poly: sectorPoly(O, 3, 200, 250, 10), id: 'sec', color: 'blue', fill: true}, {arc: [O, 3, 200, 250], color: 'green'},
              {label: polar(O, 1.95, 225), text: 'sector', color: 'blue'}, {label: polar(O, 3, 225), text: 'arc', anchor: 'sw', color: 'green'}]},
            {text: 'A **sector** is a slice between two radii. Its curved edge is an **arc**.'}]}
        ]
      },
      {
        chapter: 'Circumference',
        layout: 'figure',
        figure: {view: [-1.5, 7.9, -1.15, 2.4], equal: true},
        beats: [
          {say: 'Take a circle with diameter d. Paint its edge, then roll it along the floor for exactly one turn.',
            do: [{title: 'Unrolling the circumference'},
              {draw: [{seg: [[-1.4, 0], [7.8, 0]], color: 'muted'}, {circle: [[0, 1], 1], color: 'muted'},
                {seg: [[-1, 1], [1, 1]], id: 'd0', color: 'orange', label: '$d$', anchor: 'n'}]},
              {draw: [{circle: [[0, 1], 1], id: 'roll', color: 'muted'}, {arc: [[0, 1], 1, -90, 270], id: 'rim', color: 'yellow'},
                {seg: [[0, 0], [0.01, 0]], id: 'trail', color: 'yellow'}]}]},
          {say: 'The paint prints a straight line. After one full turn, that line is exactly the circumference.',
            do: [{animate: {id: 'rim', to: {arc: [[TWO_PI, 1], 1, -90, -90]}, dur: 3.4}, at: 0.3},
              {animate: {id: 'trail', to: {seg: [[0, 0], [TWO_PI, 0]]}, dur: 3.4}, at: 0.3},
              {animate: {id: 'roll', to: {circle: [[TWO_PI, 1], 1]}, dur: 3.4}, at: 0.3},
              {draw: {label: [r3(Math.PI), 0], text: '$C$', anchor: 'n', color: 'yellow'}, at: 3.9}]},
          {say: 'How long is it? Lay copies of the diameter beside it. One, two, three diameters, and a little bit more.',
            do: [{draw: [{seg: [[0, -0.42], [2, -0.42]], color: 'orange', label: '$d$', anchor: 's'}, {seg: [[0, -0.3], [0, -0.54]], color: 'orange'}, {seg: [[2, -0.3], [2, -0.54]], color: 'orange'}], at: 2.4},
              {draw: [{seg: [[2, -0.42], [4, -0.42]], color: 'orange', label: '$d$', anchor: 's'}, {seg: [[4, -0.3], [4, -0.54]], color: 'orange'}], at: 3.1},
              {draw: [{seg: [[4, -0.42], [6, -0.42]], color: 'orange', label: '$d$', anchor: 's'}, {seg: [[6, -0.3], [6, -0.54]], color: 'orange'}], at: 3.8}]},
          {say: 'For every circle, the circumference is about three point one four diameters. That number is called pi.',
            do: [{math: 'C \\div d = \\pi = 3.14159\\ldots', id: 'pi'}]},
          {say: 'So the circumference is pi times d. And since the diameter is two radii, it is also two pi r.',
            do: [{math: 'C = \\pi d = 2\\pi r', id: 'cf'}, {box: 'cf'}]}
        ]
      },
      {
        chapter: 'Area',
        layout: 'figure',
        figure: {view: [-2.6, 10.9, -2.4, 2.4], equal: true},
        beats: [
          {say: 'Now the area, the space inside. Cut a circle of radius r into eight equal slices, like a pizza.',
            do: [{title: 'The area of a circle'},
              {draw: [{circle: [O, RA], color: 'muted'}, {seg: [O, [0, RA]], color: 'pink', label: '$r$', anchor: 'e'}]},
              {draw: range(0, 7).map(k => ({poly: slice(k), id: `s${k}`, color: k < 4 ? 'blue' : 'green', fill: true}))}]},
          {say: 'Fan out the blue top half into a row, with every slice pointing down.',
            do: [3, 2, 1, 0].map((k, i) => ({animate: {id: `s${k}`, to: {poly: sliceRow(k)}, dur: 1.5}, at: 0.2 + 0.5 * i}))},
          {say: 'Then slot the green slices in between, pointing up. Nothing is added or lost, so the area stays the same.',
            do: [4, 5, 6, 7].map((k, i) => ({animate: {id: `s${k}`, to: {poly: sliceRow(k)}, dur: 1.5}, at: 0.2 + 0.5 * i}))},
          {say: 'It is nearly a rectangle. Its height is the radius, and its length is the blue arcs: half the circumference, pi r.',
            do: [{draw: {seg: [[3.0, YA], [3.0, YA + RA]], color: 'pink', dashed: true, label: '$r$', anchor: 'w'}},
              {draw: {label: [ROW_MID, YA + RA], text: '$\\frac{1}{2} \\times 2\\pi r = \\pi r$', anchor: 'n', color: 'yellow'}, at: 1.6}]},
          {say: 'Thinner slices make it a perfect rectangle. Length times height is pi r times r: the area is pi r squared.',
            do: [{math: 'A = \\pi r \\times r = \\pi r^2', id: 'af'}, {box: 'af'}]}
        ]
      },
      {
        chapter: 'Using the formulas',
        layout: 'split',
        figure: {view: [-3.9, 3.9, -3.6, 3.6], equal: true},
        beats: [
          {say: 'Back to the wheel. Its diameter is seventy centimetres, so one turn is pi times seventy.',
            do: [{title: 'Using the formulas'},
              {draw: [{circle: [O, 3], color: 'yellow'}, {seg: [[-3, 0], [3, 0]], color: 'orange'}, {point: O, color: 'white'},
                {label: [1.5, 0], text: '$70$ cm', anchor: 'n', color: 'orange'}]},
              {math: 'C = \\pi d = \\pi \\times 70', id: 'c1'}]},
          {say: 'Exactly, that is seventy pi. Using the pi key, it is about two hundred and twenty centimetres.',
            do: [{math: '= 70\\pi = 219.91\\ldots', id: 'c2'}, {math: 'C \\approx 220 \\text{ cm}', id: 'c3', note: '3 s.f.'}, {box: 'c3'}]},
          {say: 'For the area, use the radius: half of seventy is thirty five.',
            do: [{clear: 'board'}, {draw: {seg: [O, WHEEL_R], color: 'pink', label: '$35$ cm', anchor: 'ne'}}, {math: 'r = 70 \\div 2 = 35', id: 'a1'}]},
          {say: 'Pi times thirty five squared is one thousand two hundred and twenty five pi: about three thousand eight hundred and fifty square centimetres.',
            do: [{math: 'A = \\pi \\times 35^2 = 1225\\pi', id: 'a2'}, {math: '\\approx 3850 \\text{ cm}^2', id: 'a3', note: '3 s.f.'}, {box: 'a3'}]},
          {say: 'Squaring seventy instead gives four times the right area. Always ask: radius or diameter?',
            do: [{math: '\\pi \\times 70^2 \\approx 15\\,400', id: 'w1', note: 'wrong: used the diameter'}, {strike: 'w1'}]}
        ]
      },
      {
        chapter: 'Arcs and sectors',
        layout: 'split',
        figure: {view: [-3.7, 3.7, -3.7, 3.7], equal: true},
        beats: [
          {say: 'This sector has radius six centimetres and an angle of sixty degrees at the centre.',
            do: [{title: 'Arcs and sectors'},
              {draw: [{circle: [O, 3], color: 'muted'}, {poly: sectorPoly(O, 3, 0, 60, 10), id: 'sec', color: 'blue', fill: true},
                {angle: [[3, 0], O, polar(O, 3, 60)], color: 'yellow'}, {label: polar(O, 1.7, 30), text: '$60^\\circ$', color: 'yellow'}, {label: [2.3, 0], text: '$6$ cm', anchor: 's'}]},
              {text: 'Radius $6$ cm, angle $60^\\circ$ at the centre.'}]},
          {say: 'Six of these slices fill the whole circle, because sixty out of three hundred and sixty is one sixth.',
            do: [{draw: [120, 180, 240, 300].map(a => ({seg: [O, polar(O, 3, a)], color: 'muted', dashed: true}))},
              {math: '\\frac{60}{360} = \\frac{1}{6}', id: 'f', note: 'of the circle'}]},
          {say: 'The arc is one sixth of the circumference. That is one sixth of twelve pi: two pi centimetres.',
            do: [{draw: {arc: [O, 3, 0, 60], id: 'arc', color: 'yellow'}}, {math: 'C = 2\\pi \\times 6 = 12\\pi', id: 'c'},
              {math: '\\text{arc} = \\tfrac{1}{6} \\times 12\\pi = 2\\pi \\text{ cm}', id: 'a1'}]},
          {say: 'The sector’s area is one sixth of the circle’s area: one sixth of thirty six pi, which is six pi.',
            do: [{highlight: 'sec'}, {math: '\\text{area} = \\tfrac{1}{6} \\times 36\\pi = 6\\pi \\text{ cm}^2', id: 'a2'}, {box: 'a2'}]},
          {say: 'Every sector works this way: the angle over three hundred and sixty, times the whole circle.',
            do: [{clear: 'board'}, {math: '\\text{arc} = \\frac{\\theta}{360} \\times 2\\pi r', id: 'g1'},
              {math: '\\text{sector} = \\frac{\\theta}{360} \\times \\pi r^2', id: 'g2'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-1.4, 5.4, -1.3, 5.2], equal: true},
        beats: [
          {say: 'Your turn. This quarter circle has a radius of eight centimetres.',
            do: [{title: 'Your turn'}, {text: 'A quarter circle has radius $8$ cm.'},
              {draw: [{poly: sectorPoly(O, 4, 0, 90, 12), color: 'blue', fill: true}, {angle: [[4, 0], O, [0, 4]], right: true, color: 'white'},
                {label: [2, 0], text: '$8$ cm', anchor: 's'}]}]},
          {say: 'Find its area, in terms of pi. Start with the fraction of the circle.',
            do: [{try: 'Find the area of the quarter circle, in terms of $\\pi$.', seconds: 8}]},
          {say: 'Ninety degrees is a quarter. The whole circle is sixty four pi, so the quarter is sixteen pi square centimetres.',
            do: [{answer: '$\\frac{1}{4} \\times \\pi \\times 8^2 = \\frac{1}{4} \\times 64\\pi = 16\\pi$ cm²'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1.3, 6.3, -1.1, 5.5], equal: true},
        beats: [
          {say: 'Exam style. Sector O A B has radius nine centimetres and angle forty degrees. Find its perimeter, to three significant figures.',
            do: [{title: 'Exam-style'}, {text: 'Find the perimeter of sector $OAB$, correct to 3 s.f.'},
              {draw: [{poly: sectorPoly(O, 5, 20, 60, 10), color: 'blue', fill: true}, {angle: [EA, O, EB], label: '$40^\\circ$', color: 'yellow'},
                {label: polar(O, 2.5, 20), text: '$9$ cm', anchor: 's'}, {label: polar(O, 2.5, 60), text: '$9$ cm', anchor: 'nw'}]},
              {draw: [{point: O, label: '$O$', anchor: 'sw', color: 'white'}, {point: EA, label: '$A$', anchor: 'e', color: 'white'},
                {point: EB, label: '$B$', anchor: 'n', color: 'white'}]}]},
          {say: 'First, the fraction. Forty out of three hundred and sixty is one ninth.',
            do: [{math: '\\frac{40}{360} = \\frac{1}{9}', id: 'f', note: 'of the circle'}]},
          {say: 'The whole circumference is eighteen pi, so the arc is one ninth of that: two pi, or six point two eight three.',
            do: [{draw: {arc: [O, 5, 20, 60], id: 'arc', color: 'yellow'}}, {math: '\\text{arc} = \\tfrac{1}{9} \\times 18\\pi = 2\\pi = 6.283\\ldots', id: 'a1'}]},
          {say: 'Here is the trap. The perimeter goes all the way round, so add both straight edges: nine plus nine plus the arc.',
            do: [{draw: [{seg: [O, EA], color: 'pink'}, {seg: [O, EB], color: 'pink'}]}, {math: 'P = 9 + 9 + 2\\pi', id: 'p1', note: 'arc **and** two radii'}]},
          {say: 'That makes twenty four point two eight, so the perimeter is twenty four point three centimetres.',
            do: [{math: '= 24.28\\ldots \\approx 24.3 \\text{ cm}', id: 'ans', note: '3 s.f.'}, {box: 'ans'}]},
          {say: 'Giving just the arc loses marks. Trace round the shape with your finger to check.',
            do: [{math: 'P = 6.28', id: 'w', note: 'wrong: arc only'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Watch out',
        layout: 'split',
        figure: {view: [-3.6, 3.6, -3.6, 3.6], equal: true},
        beats: [
          {say: 'One more trap. Pi r squared means square the radius first, then multiply by pi. The circle holds just over three of these squares.',
            do: [{title: 'Watch out'}, {math: '\\pi r^2 = \\pi \\times r^2', id: 'm1', note: 'only $r$ is squared'},
              {draw: [{circle: [O, 3], id: 'circ', color: 'yellow'}, {rect: [[0, 0], 3, 3], color: 'pink', fill: true, label: '$r^2$'},
                {label: [1.5, 0], text: '$r$', anchor: 's', color: 'pink'}]}]},
          {say: 'For radius three, that is nine pi, about twenty eight point three. Squaring pi times three gives eighty eight point eight: wrong.',
            do: [{math: '\\pi \\times 3^2 = 9\\pi \\approx 28.3', id: 'r1'}, {math: '(\\pi \\times 3)^2 \\approx 88.8', id: 'w1', note: 'wrong: $\\pi$ squared too'}, {strike: 'w1'}]},
          {say: 'Check the units too. Circumference is a length, in centimetres. Area covers the surface, in square centimetres.',
            do: [{highlight: 'circ'}, {math: 'C = 2\\pi r', id: 'u1', note: 'a length: cm'}, {draw: {circle: [O, 3], color: 'blue', fill: true}, at: 2.6},
              {math: 'A = \\pi r^2', id: 'u2', note: 'a surface: cm²'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-3.9, 3.9, -3.6, 3.6], equal: true},
        beats: [
          {say: 'To recap. The diameter is two radii. The circumference is pi d, or two pi r. The area is pi r squared, using the radius.',
            do: [{title: 'Recap'}, {list: ['$d = 2r$', '$C = \\pi d = 2\\pi r$', '$A = \\pi r^2$ (with the radius)']},
              {draw: [{circle: [O, 3], color: 'yellow'}, {seg: [[-3, 0], [3, 0]], color: 'orange'}, {label: [1.5, 0], text: '$d$', anchor: 'n', color: 'orange'},
                {seg: [O, WHEEL_R], color: 'pink', label: '$r$', anchor: 'ne'}]},
              {draw: [{poly: sectorPoly(O, 3, 200, 250, 10), color: 'blue', fill: true}, {arc: [O, 3, 200, 250], color: 'green'},
                {angle: [polar(O, 3, 200), O, polar(O, 3, 250)], label: '$\\theta$', color: 'yellow'}]}]},
          {say: 'For a sector, take angle over three hundred and sixty of the circle. For its perimeter, add two radii.',
            do: [{list: ['Arc or sector: $\\frac{\\theta}{360}$ of the circle', 'Sector perimeter: arc $+ 2r$']}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
