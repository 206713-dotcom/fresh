// Calculations with bounds (0580 E1.10): bounds of a rounded value (recapped from `estimation`, which covers
// C1.10), then upper and lower bounds of sums, differences, products, quotients and simple formulae built from
// rounded data (perimeter, area, speed, density, rates, "how many fit", circles and cubes). Exact quantities
// (counts, the 2 in 2(l + w), π) are never bounded. 0607 has no limits-of-accuracy content, so no 0607 codes.
import {tex, roundTo, sigfig} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Significant figures needed to write x exactly (after removing float noise). */
const sfCount = x => {
  const y = Number(x.toPrecision(12));
  if (y === 0) return 1;
  for (let p = 1; p <= 15; p++) if (Number(y.toPrecision(p)) === y) return p;
  return 15;
};
/** A value that ends within 4 significant figures can be asked for exactly; anything else is rounded. */
const isTidy = x => sfCount(x) <= 4;
/** Exact number answer. Long exact bounds (106.25, 30.7975) get a tiny tol, which only says "no rounding". */
const exactAns = (v, unit) => ({type: 'number', value: roundTo(v, 9), ...(isTidy(v) ? {} : {tol: 1e-6}), ...(unit ? {unit} : {})});
/** Number answer: exact when tidy, otherwise to 3 significant figures. */
const roundAns = (v, unit) => (isTidy(v) ? exactAns(v, unit) : {type: 'number', value: v, sf: 3, ...(unit ? {unit} : {})});
const ROUND_3SF = ' Give your answer correct to 3 significant figures.';
/** Calculator display: truncated to about 5 significant figures, then "…". */
const calc = x => {
  const d = Math.max(2, 4 - Math.floor(Math.log10(Math.abs(x))));
  return `${(Math.floor(roundTo(x * 10 ** d, 6)) / 10 ** d).toFixed(d)}\\ldots`;
};
/** x to 3 significant figures, trailing zeros kept (6.10, 131, 1540). */
const sf3 = x => {
  const s = sigfig(x, 3), d = Math.max(0, 2 - Math.floor(Math.log10(Math.abs(s))));
  return d ? s.toFixed(d) : tex.num(s);
};
/** The value of a calculation and, when it is not tidy, its rounding: "420.25 ≈ 420", "7.3584… ≈ 7.36". */
const valueTex = x => (isTidy(x) ? tex.num(roundTo(x, 9)) : `${sfCount(x) <= 8 ? tex.num(roundTo(x, 9)) : calc(x)} \\approx ${sf3(x)}`);
/** A measured value as written in the question: 6 → "6", 2.4 (to 0.1) → "2.4", 3 (to 0.1) → "3.0". */
const dpOf = u => (u >= 1 ? 0 : Math.round(-Math.log10(u)));
const shownAs = (x, u) => (u >= 1 ? tex.num(x) : x.toFixed(dpOf(u)));
const lo = (x, u) => roundTo(x - u / 2, 6);
const hi = (x, u) => roundTo(x + u / 2, 6);
const n = x => tex.num(roundTo(x, 9));
const WORD = {cm: 'centimetre', m: 'metre', mm: 'millimetre', km: 'kilometre', kg: 'kilogram', g: 'gram', s: 'second', h: 'hour', litres: 'litre', 'cm³': 'cubic centimetre'};
/** "to the nearest centimetre", "to the nearest $10$ m", "correct to 1 decimal place". */
const accWords = (u, unit) => (u === 1 ? `to the nearest ${WORD[unit] || unit}`
  : u < 1 ? (u === 0.1 ? 'correct to 1 decimal place' : `correct to ${dpOf(u)} decimal places`)
    : `to the nearest $${u}$ ${unit}`);
const half = u => n(u / 2);
const listAnd = xs => (xs.length === 1 ? xs[0] : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const avoidZeroDigit = (k, base = 10) => (k % base === 0 ? k + 1 : k);

/**
 * Practice-card rectangle drawn to scale (at most 6 across and 3.6 up, at least 1.6 by 1.2), with its length
 * labelled underneath and its width on the right.
 */
function rectFigure(l, w, labL, labW) {
  const k = Math.min(6 / l, 3.6 / w);
  const W = Math.max(1.6, l * k), H = Math.max(1.2, w * k);
  return {view: [-0.9, W + 2.1, -1, H + 0.6], equal: true, items: [
    {rect: [[0, 0], W, H], color: 'blue', fill: true},
    {label: [W / 2, 0], text: labL, anchor: 's'},
    {label: [W, H / 2], text: labW, anchor: 'e'}
  ]};
}

/** Practice-card circle with a labelled radius. */
const circleFigure = lab => ({view: [-3.8, 3.8, -2.5, 2.5], equal: true, items: [
  {circle: [[0, 0], 2.1], color: 'blue', fill: true},
  {seg: [[0, 0], [2.1, 0]], color: 'orange', label: lab, anchor: 'n'},
  {point: [0, 0], color: 'white'}
]});

// Video pictures -------------------------------------------------------------------------------------
const FLOOR_VIEW = {view: [-1.5, 10.3, -1.1, 6.5], equal: true};
/** The measured 8 m × 5 m floor (white outline, labels underneath and on the left). */
const floor = (dashed = false) => [{rect: [[0, 0], 8, 5], color: 'white', dashed}, {label: [4, 0], text: '$8$ m', anchor: 's'}, {label: [0, 2.5], text: '$5$ m', anchor: 'w'}];
const bigFloor = [{rect: [[0, 0], 8.5, 5.5], id: 'big', color: 'orange', fill: true}, {label: [4.25, 5.5], text: '$8.5$', anchor: 'n', color: 'orange'},
  {label: [8.5, 2.75], text: '$5.5$', anchor: 'e', color: 'orange'}];
const smallFloor = [{rect: [[0, 0], 7.5, 4.5], id: 'small', color: 'blue', fill: true}, {label: [3.75, 4.5], text: '$7.5$', anchor: 's', color: 'blue'},
  {label: [7.5, 2.25], text: '$4.5$', anchor: 'w', color: 'blue'}];
/** A home-made number line: ticks at x = 1, 3, 5, 7, 9 carrying the five labels. */
const numberLine = labels => [{seg: [[0, 0], [10, 0]], color: 'white'},
  ...[1, 3, 5, 7, 9].map(x => ({seg: [[x, -0.15], [x, 0.15]], color: 'white'})),
  ...labels.map((t, i) => ({label: [1 + 2 * i, -0.2], text: `$${t}$`, anchor: 's'}))];
/** The interval from the tick at 3 (filled dot: included) to the tick at 7 (open circle: not included). */
const band = [{seg: [[3, 0.7], [6.85, 0.7]], color: 'yellow'}, {point: [3, 0.7], color: 'blue'}, {circle: [[7, 0.7], 0.15], color: 'orange'}];
/** The bracket showing the gap a − b between two points on the subtraction number line. */
const gap = (b, a) => [[b, 0.8], [b, 1.5], [a, 1.5], [a, 0.8]];

export default {
  id: 'combined-bounds',
  title: 'Calculations with bounds',
  unit: 'number',
  tier: 'extended',
  requires: ['estimation'],
  syllabus: {'0580': ['E1.10']},
  summary: 'Find the upper and lower bounds of sums, differences, products and quotients of rounded measurements, such as areas, speeds and densities.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Every measurement is rounded, so its true value lies in a range. When you calculate with rounded measurements the uncertainty carries through to the answer. Bounds tell you the smallest and largest the answer could really be: whether you have bought enough tiles, or whether a lift could be overloaded.',
    sections: [
      {
        title: 'Bounds of one measurement',
        body: [
          'A length of $8$ m **to the nearest metre** could really be anything from $7.5$ m up to (but not including) $8.5$ m: every value in that range rounds to $8$. We write $7.5 \\le L < 8.5$.',
          '$7.5$ is the **lower bound** and $8.5$ is the **upper bound**. Go half a unit of accuracy either way: $2.4$ h correct to 1 decimal place gives $2.35 \\le t < 2.45$, and $60$ km to the nearest $10$ km gives $55 \\le d < 65$.',
          'The upper bound is written as $8.5$, even though $8.5$ itself would round up to $9$: the true length can get as close to $8.5$ as you like.'
        ],
        formula: '\\text{bounds} = \\text{value} \\pm \\tfrac{1}{2} \\times \\text{accuracy}',
        tip: 'Find the bounds of every measurement before you calculate anything, and never round the bounds.'
      },
      {
        title: 'Adding and multiplying',
        body: [
          'To make a total or a product of positive measurements as **large** as possible, make every measurement as large as possible. For the smallest, use every lower bound.',
          'A floor $8$ m by $5$ m (each to the nearest metre) has an area of at most $8.5 \\times 5.5 = 46.75$ m² and at least $7.5 \\times 4.5 = 33.75$ m². The estimate $8 \\times 5 = 40$ m² lies in between.',
          'Do **not** calculate $8 \\times 5 = 40$ first and then bound the answer: the errors in both lengths are multiplied, so the area can be far more than $0.5$ m² out.'
        ],
        formula: '\\text{UB}(a + b) = \\text{UB}_a + \\text{UB}_b \\qquad \\text{UB}(a \\times b) = \\text{UB}_a \\times \\text{UB}_b',
        tip: 'Exact numbers have no bounds: the $2$ in $2(l + w)$, the $4$ sides of a square, a count of $25$ apples and $\\pi$ stay exactly as they are.'
      },
      {
        title: 'Subtracting and dividing',
        body: [
          'Here the second number works **against** you. Taking away less leaves more, so the largest difference is the largest first number minus the **smallest** second number.',
          'Dividing by a smaller number gives a bigger answer, so the largest quotient is the largest top divided by the **smallest** bottom. For the smallest quotient, swap both choices.',
          'For a formula with several steps, such as $\\dfrac{a - b}{c}$, ask for each letter separately: does making it bigger push the answer up or down?'
        ],
        formula: '\\text{UB}(a - b) = \\text{UB}_a - \\text{LB}_b \\qquad \\text{UB}\\left(\\frac{a}{b}\\right) = \\frac{\\text{UB}_a}{\\text{LB}_b}',
        tip: 'Sense check: the value worked out from the rounded measurements always lies between your lower and upper bounds.'
      },
      {
        title: 'Bounds in context',
        body: [
          'Speed $= \\dfrac{\\text{distance}}{\\text{time}}$ and density $= \\dfrac{\\text{mass}}{\\text{volume}}$ are quotients. The greatest speed covers the most distance in the least time.',
          'Keep every digit through the calculation and round only the final answer, as the question asks (often to 3 significant figures).',
          '"How many will fit for certain?" questions use the worst case and then round **down**: a lift that holds at least $595$ kg, with boxes of up to $24.5$ kg, can take $595 \\div 24.5 = 24.2\\ldots$, so $24$ boxes for certain.'
        ],
        tip: 'Before you choose a bound, say the sentence out loud: "for the smallest speed I want the shortest distance and the longest time".'
      }
    ],
    keyFacts: [
      {label: 'Bounds of a value rounded to the nearest $u$', tex: 'x - \\tfrac{u}{2} \\le \\text{true value} < x + \\tfrac{u}{2}'},
      {label: 'Sum and product (positive values)', tex: '\\text{UB}(a+b) = \\text{UB}_a + \\text{UB}_b, \\quad \\text{LB}(a+b) = \\text{LB}_a + \\text{LB}_b, \\quad \\text{UB}(a \\times b) = \\text{UB}_a \\times \\text{UB}_b, \\quad \\text{LB}(a \\times b) = \\text{LB}_a \\times \\text{LB}_b'},
      {label: 'Upper bound of a difference', tex: '\\text{UB}(a - b) = \\text{UB}_a - \\text{LB}_b'},
      {label: 'Lower bound of a difference', tex: '\\text{LB}(a - b) = \\text{LB}_a - \\text{UB}_b'},
      {label: 'Bounds of a quotient', tex: '\\text{UB}\\left(\\frac{a}{b}\\right) = \\frac{\\text{UB}_a}{\\text{LB}_b}, \\quad \\text{LB}\\left(\\frac{a}{b}\\right) = \\frac{\\text{LB}_a}{\\text{UB}_b}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Bounds of an area',
      level: 1,
      question: 'A rectangle measures $8$ cm by $5$ cm, each correct to the nearest centimetre. Find the lower and upper bounds of its area.',
      steps: [
        {text: 'Bound each measurement first: to the nearest centimetre means half a centimetre either way.', tex: '7.5 \\le l < 8.5 \\qquad 4.5 \\le w < 5.5'},
        {text: 'Area is a product of two positive lengths, so the largest area uses both upper bounds.', tex: '\\text{UB} = 8.5 \\times 5.5 = 46.75'},
        {text: 'The smallest area uses both lower bounds.', tex: '\\text{LB} = 7.5 \\times 4.5 = 33.75'},
        {text: 'Sense check: the area from the rounded lengths, $8 \\times 5 = 40$, lies between them.', tex: '33.75 \\le A < 46.75'}
      ],
      answer: 'Lower bound $33.75$ cm², upper bound $46.75$ cm²'
    },
    {
      title: 'Bounds of a difference',
      level: 2,
      question: 'Two prize marrows, $A$ and $B$, have masses of $8.4$ kg and $6.2$ kg, each correct to 1 decimal place. Find the upper and lower bounds of the difference in their masses, $A - B$.',
      steps: [
        {text: 'Correct to 1 decimal place means to the nearest $0.1$ kg, so go $0.05$ kg either way.', tex: '8.35 \\le A < 8.45 \\qquad 6.15 \\le B < 6.25'},
        {text: 'For the **largest** difference, make $A$ as big as possible and take away as **little** as possible: the lower bound of $B$.', tex: '\\text{UB} = 8.45 - 6.15 = 2.3'},
        {text: 'For the smallest difference, do the opposite: the smallest $A$ minus the largest $B$.', tex: '\\text{LB} = 8.35 - 6.25 = 2.1'},
        {text: 'Check: $8.4 - 6.2 = 2.2$ lies between $2.1$ and $2.3$.'}
      ],
      answer: 'Upper bound $2.3$ kg, lower bound $2.1$ kg'
    },
    {
      title: 'Exam-style: average speed',
      level: 3,
      question: 'A cyclist travels $46$ km, correct to the nearest kilometre, in $2.4$ hours, correct to the nearest $0.1$ hour. (a) Write down the lower bound of the time. (b) Calculate the upper bound of the average speed. Give your answer correct to 3 significant figures.',
      steps: [
        {text: '(a) To the nearest $0.1$ hour means $0.05$ hours either way.', tex: '2.4 - 0.05 = 2.35 \\text{ h}'},
        {text: '(b) Speed is distance divided by time. The greatest speed covers the most distance in the least time, so we need the upper bound of the distance.', tex: '46 + 0.5 = 46.5 \\text{ km}'},
        {text: 'Divide the upper bound of the distance by the **lower** bound of the time: a smaller bottom makes a bigger answer.', tex: '\\text{UB of speed} = \\frac{46.5}{2.35} = 19.787\\ldots'},
        {text: 'Round only now, at the very end.', tex: '\\approx 19.8 \\text{ km/h}'},
        {text: 'Sense check: $46 \\div 2.4 = 19.166\\ldots$ km/h, which is a little below our upper bound, as it should be.'}
      ],
      answer: '(a) $2.35$ hours (b) $19.8$ km/h (3 s.f.)'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Upper bound of $15 - 7$ (each to the nearest cm) as upper bound minus upper bound: $15.5 - 7.5 = 8$ cm.',
      right: 'Take away the **smallest** possible amount: $15.5 - 6.5 = 9$ cm.',
      why: 'Taking away more leaves less. On a number line the gap between the two lengths is widest when the first is at its top and the second is at its bottom.'
    },
    {
      wrong: 'Upper bound of a speed as upper bound over upper bound: $60.5 \\div 2.05$ for $60$ km (nearest km) in $2.0$ h (nearest $0.1$ h).',
      right: 'Divide by the **lower** bound of the time: $60.5 \\div 1.95 = 31.0\\ldots$ km/h.',
      why: 'Dividing by a bigger number gives a smaller answer: $60.5 \\div 2.05 = 29.5\\ldots$ is less than $60 \\div 2 = 30$, so it cannot be the upper bound.'
    },
    {
      wrong: 'Working out the answer from the rounded values and then bounding it: $8 \\times 5 = 40$, so the upper bound of the area is $40.5$ cm².',
      right: 'Bound each measurement first, then calculate: $8.5 \\times 5.5 = 46.75$ cm².',
      why: 'The uncertainty in each length is multiplied too. Half a centimetre more on both sides adds far more than half a square centimetre to the area.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'A rectangle measures $9$ cm by $6$ cm, each correct to the nearest centimetre. Find the upper bound of its area.',
      figure: rectFigure(9, 6, '$9$ cm', '$6$ cm'),
      answer: {type: 'number', value: 61.75, unit: 'cm²'},
      hint: 'For the largest possible area, how long could each side really be?',
      solution: ['Upper bounds: $9.5$ cm and $6.5$ cm.', 'Upper bound of the area $= 9.5 \\times 6.5 = 61.75$ cm²']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The sides of a rectangular floor are $5$ m and $3$ m, each correct to the nearest metre. Find the lower bound of the area of the floor.',
      answer: {type: 'number', value: 11.25, unit: 'm²'},
      hint: 'Find the smallest each side could be, then multiply.',
      solution: ['Lower bounds: $4.5$ m and $2.5$ m.', 'Lower bound of the area $= 4.5 \\times 2.5 = 11.25$ m²']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Three bags of flour have masses $1.4$ kg, $1.6$ kg and $2.3$ kg, each correct to 1 decimal place. Find the lower bound of their total mass.',
      answer: {type: 'number', value: 5.15, unit: 'kg'},
      hint: 'Correct to 1 decimal place means the nearest $0.1$ kg. How much lighter could each bag really be?',
      solution: ['Each bag could be up to $0.05$ kg lighter: $1.35$ kg, $1.55$ kg and $2.25$ kg.', 'Lower bound of the total $= 1.35 + 1.55 + 2.25 = 5.15$ kg']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A rectangle measures $12$ cm by $7$ cm, each correct to the nearest centimetre. Which calculation gives the upper bound of its area?',
      answer: {type: 'mcq', choices: ['$12.5 \\times 7.5$', '$12.5 \\times 6.5$', '$12 \\times 7 + 0.5$', '$13 \\times 8$'], correct: 0,
        why: {1: 'Pairing an upper bound with a lower bound is for subtracting and dividing. For the largest product, both lengths must be as large as possible.',
          2: 'That bounds the answer, not the measurements. Each side could be half a centimetre longer, which adds much more than $0.5$ cm² to the area.',
          3: 'To the nearest centimetre means up to half a centimetre either way, not a whole centimetre.'}},
      hint: 'For the largest area, how long could each side be?',
      solution: ['The upper bounds of the sides are $12.5$ cm and $7.5$ cm.', 'The largest area uses both: $12.5 \\times 7.5 = 93.75$ cm².']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Each side of a square is $6$ cm, correct to the nearest centimetre. Find the lower bound of the perimeter of the square.',
      answer: {type: 'number', value: 22, unit: 'cm'},
      hint: 'Only the length of a side is rounded. The number of sides is exact.',
      solution: ['Lower bound of one side $= 6 - 0.5 = 5.5$ cm.', 'A square has exactly $4$ sides, so the lower bound of the perimeter $= 4 \\times 5.5 = 22$ cm.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Two lengths are $15$ cm and $7$ cm, each correct to the nearest centimetre. Find the upper bound of the difference between them.',
      answer: {type: 'number', value: 9, unit: 'cm'},
      hint: 'To make the difference as big as possible, the first length should be as long as possible. What about the one you take away?',
      solution: ['Upper bound of $15$ cm is $15.5$ cm; lower bound of $7$ cm is $6.5$ cm.', 'Take away as little as possible: $15.5 - 6.5 = 9$ cm']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'A full bucket has a mass of $7.3$ kg. The empty bucket has a mass of $2.8$ kg. Both masses are correct to 1 decimal place. Find the lower bound of the mass of the contents.',
      answer: {type: 'number', value: 4.4, unit: 'kg'},
      hint: 'Contents $=$ full $-$ empty. For the smallest answer, which bound of each mass do you need?',
      solution: ['Lower bound of the full bucket: $7.25$ kg. Upper bound of the empty bucket: $2.85$ kg.', 'Lower bound of the contents $= 7.25 - 2.85 = 4.4$ kg']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A distance is $60$ km, correct to the nearest kilometre, and the time taken is $2.0$ hours, correct to the nearest $0.1$ hour. Which calculation gives the upper bound of the average speed?',
      answer: {type: 'mcq', choices: ['$60.5 \\div 1.95$', '$60.5 \\div 2.05$', '$59.5 \\div 2.05$', '$60.5 \\div 1.5$'], correct: 0,
        why: {1: 'Dividing by a bigger time gives a smaller speed. For the greatest speed, divide by the smallest possible time.',
          2: 'That is the lower bound: the shortest distance over the longest time.',
          3: 'The time is to the nearest $0.1$ hour, so it is at least $2.0 - 0.05 = 1.95$ hours, not $1.5$ hours.'}},
      hint: 'The greatest speed covers the most distance in the least time.',
      solution: ['Most distance: $60.5$ km. Least time: $2.0 - 0.05 = 1.95$ h.', 'Upper bound of the speed $= 60.5 \\div 1.95 = 31.0\\ldots$ km/h']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A runner covers $200$ m, correct to the nearest $10$ m, in $19$ seconds, correct to the nearest second. Find the lower bound of the runner’s average speed.',
      answer: {type: 'number', value: 10, unit: 'm/s'},
      hint: 'The slowest speed is the least distance covered in the most time.',
      solution: ['Lower bound of the distance: $195$ m. Upper bound of the time: $19.5$ s.', 'Lower bound of the speed $= 195 \\div 19.5 = 10$ m/s']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A rectangle measures $12.3$ cm by $4.7$ cm, each correct to 1 decimal place. Find the upper bound of its perimeter.',
      figure: rectFigure(12.3, 4.7, '$12.3$ cm', '$4.7$ cm'),
      answer: {type: 'number', value: 34.2, unit: 'cm'},
      hint: 'The perimeter is twice the length plus the width. The $2$ is exact; only the lengths are rounded.',
      solution: ['Upper bounds: $12.35$ cm and $4.75$ cm.', 'Upper bound of the perimeter $= 2(12.35 + 4.75) = 2 \\times 17.1 = 34.2$ cm']
    },
    {
      id: 'q11', level: 2, calc: true,
      prompt: 'A metal block has a mass of $250$ g, correct to the nearest $10$ g, and a volume of $40$ cm³, correct to the nearest cm³. Find the lower bound of its density, in g/cm³. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: 245 / 40.5, sf: 3, unit: 'g/cm³'},
      hint: 'Density $=$ mass $\\div$ volume. For the smallest density, you want a small top and a large bottom.',
      solution: ['Lower bound of the mass: $245$ g. Upper bound of the volume: $40.5$ cm³.', 'Lower bound of the density $= 245 \\div 40.5 = 6.0493\\ldots$', '$= 6.05$ g/cm³ (3 s.f.)']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The total mass of $25$ apples is $4.2$ kg, correct to the nearest $0.1$ kg. Find the upper bound of the mean mass of one apple, in grams.',
      answer: {type: 'number', value: 170, unit: 'g'},
      hint: 'The number of apples is counted exactly, so it has no bounds. Only the total mass is rounded.',
      solution: ['Upper bound of the total mass: $4.25$ kg $= 4250$ g.', 'The $25$ is exact, so the upper bound of the mean $= 4250 \\div 25 = 170$ g']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'A car travels $125$ km, correct to the nearest $5$ km, in $1.6$ hours, correct to the nearest $0.1$ hour. Calculate the lower bound of the average speed of the car. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: 122.5 / 1.65, sf: 3, unit: 'km/h'},
      hint: 'Be careful with the different accuracies: half of $5$ km, and half of $0.1$ hour. Then decide which bound of each you need.',
      solution: ['Lower bound of the distance $= 125 - 2.5 = 122.5$ km. Upper bound of the time $= 1.6 + 0.05 = 1.65$ h.',
        'Lower bound of the speed $= 122.5 \\div 1.65 = 74.242\\ldots$', '$= 74.2$ km/h (3 s.f.)']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'A rope is $50$ m long, correct to the nearest metre. Pieces of length $1.2$ m, correct to the nearest $0.1$ m, are cut from it. Find the largest possible number of complete pieces that could be cut.',
      answer: {type: 'number', value: 43},
      hint: 'For the most pieces you want the longest possible rope and the shortest possible pieces. Only complete pieces count.',
      solution: ['Longest rope: $50.5$ m. Shortest piece: $1.15$ m.', '$50.5 \\div 1.15 = 43.91\\ldots$', 'Only complete pieces count, so round down: $43$ pieces.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A water tank holds $250$ litres, correct to the nearest $10$ litres. Then $85$ litres, correct to the nearest $5$ litres, are used. Find the lower bound of the amount of water left in the tank.',
      answer: {type: 'number', value: 157.5, unit: 'litres'},
      hint: 'The two amounts have different accuracies, so their bounds are different distances away. For the least water left, start small and take away a lot.',
      solution: ['Lower bound of the full tank $= 250 - 5 = 245$ litres.', 'Upper bound of the water used $= 85 + 2.5 = 87.5$ litres.', 'Lower bound left $= 245 - 87.5 = 157.5$ litres']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'The radius of a circle is $6.4$ cm, correct to 1 decimal place. Calculate the upper bound of the area of the circle. Give your answer correct to 3 significant figures.',
      figure: circleFigure('$6.4$ cm'),
      answer: {type: 'number', value: Math.PI * 6.45 * 6.45, sf: 3, unit: 'cm²'},
      hint: 'Area $= \\pi r^2$. The radius is the only measurement; $\\pi$ is exact.',
      solution: ['Upper bound of the radius $= 6.45$ cm.', 'Upper bound of the area $= \\pi \\times 6.45^2 = 130.69\\ldots$', '$= 131$ cm² (3 s.f.)']
    },
    {
      id: 'q17', level: 3, calc: true,
      prompt: '$P = \\dfrac{a - b}{c}$, where $a = 9.6$, $b = 2.4$ and $c = 1.5$, each correct to 1 decimal place. Which calculation gives the upper bound of $P$?',
      answer: {type: 'mcq', choices: ['$\\dfrac{9.65 - 2.35}{1.45}$', '$\\dfrac{9.65 - 2.45}{1.45}$', '$\\dfrac{9.65 - 2.35}{1.55}$', '$\\dfrac{9.6 - 2.4}{1.5} + 0.05$'], correct: 0,
        why: {1: 'Taking away the upper bound of $b$ makes the top smaller. For the largest top, take away as little as possible: $2.35$.',
          2: 'Dividing by a bigger number makes the answer smaller. For the largest $P$, divide by the smallest $c$: $1.45$.',
          3: 'Bound each measurement first, then calculate. Adding $0.05$ to the answer at the end does not give a bound.'}},
      hint: 'Deal with one letter at a time: does making it bigger push $P$ up or down?',
      solution: ['The top $a - b$ is largest with the largest $a$ and the smallest $b$: $9.65 - 2.35 = 7.3$.', 'The bottom should be as small as possible: $1.45$.', 'Upper bound of $P = 7.3 \\div 1.45 = 5.03\\ldots$']
    },
    {
      id: 'q18', level: 3, calc: true,
      prompt: 'The maximum load of a lift is $600$ kg, correct to the nearest $10$ kg. Boxes each have a mass of $24$ kg, correct to the nearest kilogram. Find the greatest number of boxes that can go in the lift so that it is certain not to be overloaded.',
      answer: {type: 'number', value: 24},
      hint: 'To be certain, assume the worst: the lift can take as little as possible, and every box is as heavy as possible.',
      solution: ['Worst case: maximum load $595$ kg; each box $24.5$ kg.', '$595 \\div 24.5 = 24.28\\ldots$', 'Round down to whole boxes: $24$ boxes. (Check: $24 \\times 24.5 = 588 \\le 595$, but $25 \\times 24.5 = 612.5$.)']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Bounds of a total: several masses or distances, or a perimeter (sums; exact multipliers stay exact)
      id: 'g-sum', level: 1,
      make(r) {
        const kind = r.pick(['bags', 'walk', 'triangle', 'garden']);
        const up = r.chance(0.5), B = up ? 'upper' : 'lower', sgn = up ? 1 : -1;
        if (kind === 'bags' || kind === 'walk') {
          const k = r.int(2, 4), u = 0.1;
          const vals = Array.from({length: k}, () => avoidZeroDigit(r.int(kind === 'bags' ? 6 : 12, kind === 'bags' ? 49 : 68)) / 10);
          const unit = kind === 'bags' ? 'kg' : 'km';
          const bnd = vals.map(v => roundTo(v + sgn * u / 2, 6)), tot = roundTo(bnd.reduce((s, x) => s + x, 0), 6);
          const items = listAnd(vals.map(v => `$${shownAs(v, u)}$ ${unit}`));
          const prompt = kind === 'bags'
            ? `${['', '', 'Two', 'Three', 'Four'][k]} parcels have masses ${items}, each correct to 1 decimal place. Find the ${B} bound of their total mass.`
            : `A walk has ${['', '', 'two', 'three', 'four'][k]} stages of ${items}, each correct to 1 decimal place. Find the ${B} bound of the total length of the walk.`;
          return {
            level: 1, calc: false, prompt,
            answer: exactAns(tot, unit),
            hint: `Correct to 1 decimal place means to the nearest $0.1$ ${unit}. How much ${up ? 'more' : 'less'} could each one really be?`,
            solution: [`Each value could be up to $0.05$ ${unit} ${up ? 'more' : 'less'}: ${listAnd(bnd.map(x => `$${n(x)}$`))} ${unit}.`,
              `${up ? 'Upper' : 'Lower'} bound of the total $= ${bnd.map(n).join(' + ')} = ${n(tot)}$ ${unit}`]
          };
        }
        if (kind === 'triangle') {
          let a = r.int(4, 14), b = r.int(4, 14);
          const c = r.int(Math.abs(a - b) + 2, a + b - 2);
          if (a === b && b === c) a += 1;
          const bnd = [a, b, c].map(v => v + sgn * 0.5), tot = bnd.reduce((s, x) => s + x, 0);
          return {
            level: 1, calc: false,
            prompt: `The sides of a triangle are $${a}$ cm, $${b}$ cm and $${c}$ cm, each correct to the nearest centimetre. Find the ${B} bound of the perimeter of the triangle.`,
            answer: exactAns(tot, 'cm'),
            hint: `For the ${up ? 'largest' : 'smallest'} perimeter, every side must be as ${up ? 'long' : 'short'} as it could be.`,
            solution: [`${up ? 'Upper' : 'Lower'} bounds of the sides: ${listAnd(bnd.map(x => `$${n(x)}$`))} cm.`, `${up ? 'Upper' : 'Lower'} bound of the perimeter $= ${bnd.map(n).join(' + ')} = ${n(tot)}$ cm`]
          };
        }
        const l = r.int(6, 25), w = r.int(3, l - 2), L = l + sgn * 0.5, W = w + sgn * 0.5;
        return {
          level: 1, calc: false,
          prompt: `A rectangular garden measures $${l}$ m by $${w}$ m, each correct to the nearest metre. A fence is put all the way round it. Find the ${B} bound of the length of the fence.`,
          answer: exactAns(2 * (L + W), 'm'),
          hint: 'The fence goes round all four sides: perimeter $= 2(l + w)$. The $2$ is exact; only the lengths are rounded.',
          solution: [`${up ? 'Upper' : 'Lower'} bounds of the sides: $${n(L)}$ m and $${n(W)}$ m.`, `${up ? 'Upper' : 'Lower'} bound of the perimeter $= 2(${n(L)} + ${n(W)}) = 2 \\times ${n(L + W)} = ${n(2 * (L + W))}$ m`]
        };
      }
    },
    {
      // Bounds of the area of a rectangle (product: upper with upper, lower with lower)
      id: 'g-area', level: 1,
      make(r) {
        const kind = r.pick(['cm', 'm', 'field', 'tile']);
        const up = r.chance(0.5), B = up ? 'upper' : 'lower', sgn = up ? 1 : -1;
        let l, w, u, unit, noun;
        if (kind === 'cm') { l = r.int(6, 15); w = r.int(3, l - 1); u = 1; unit = 'cm'; noun = 'A rectangle'; }
        else if (kind === 'm') { l = r.int(4, 12); w = r.int(2, l - 1); u = 1; unit = 'm'; noun = r.pick(['A rectangular floor', 'A rectangular patio', 'A rectangular room']); }
        else if (kind === 'field') { l = r.int(6, 20) * 10; w = r.int(3, l / 10 - 1) * 10; u = 10; unit = 'm'; noun = 'A rectangular field'; }
        else { l = avoidZeroDigit(r.int(101, 299)) / 10; w = avoidZeroDigit(r.int(51, Math.round(l * 10) - 3)) / 10; u = 0.1; unit = 'cm'; noun = 'A rectangular tile'; }
        const L = roundTo(l + sgn * u / 2, 6), W = roundTo(w + sgn * u / 2, 6), A = roundTo(L * W, 9);
        const diagram = r.chance(0.5);
        const acc = u === 0.1 ? 'each correct to 1 decimal place' : `each ${accWords(u, unit)}`;
        const dims = `$${shownAs(l, u)}$ ${unit} by $${shownAs(w, u)}$ ${unit}`;
        return {
          level: 1, calc: kind === 'tile',
          prompt: diagram ? `The diagram shows ${noun.toLowerCase()} measuring ${dims}, ${acc}. Find the ${B} bound of its area.`
            : `${noun} measures ${dims}, ${acc}. Find the ${B} bound of its area.`,
          ...(diagram ? {figure: rectFigure(l, w, `$${shownAs(l, u)}$ ${unit}`, `$${shownAs(w, u)}$ ${unit}`)} : {}),
          answer: exactAns(A, `${unit}²`),
          hint: `Area is length times width. For the ${up ? 'largest' : 'smallest'} area, how ${up ? 'long' : 'short'} could each side really be?`,
          solution: [`Each side could be up to $${half(u)}$ ${unit} ${up ? 'longer' : 'shorter'}: $${n(L)}$ ${unit} and $${n(W)}$ ${unit}.`,
            `${up ? 'Upper' : 'Lower'} bound of the area $= ${n(L)} \\times ${n(W)} = ${n(A)}$ ${unit}²`]
        };
      }
    },
    {
      // Bounds of a difference (upper = UB − LB, lower = LB − UB), sometimes with two different accuracies
      id: 'g-difference', level: 2,
      make(r) {
        const kind = r.pick(['plank', 'bucket', 'tank', 'heights']);
        const up = r.chance(0.5), B = up ? 'upper' : 'lower';
        let a, b, ua, ub, unit, prompt, names;
        if (kind === 'plank') {
          a = r.int(120, 300); b = r.int(30, a - 40); ua = ub = 1; unit = 'cm'; names = ['the plank', 'the piece cut off'];
          prompt = `A plank is $${a}$ cm long. A piece $${b}$ cm long is cut off. Both lengths are correct to the nearest centimetre. Find the ${B} bound of the length of plank that is left.`;
        } else if (kind === 'bucket') {
          a = avoidZeroDigit(r.int(52, 120)) / 10; b = avoidZeroDigit(r.int(11, 39)) / 10; ua = ub = 0.1; unit = 'kg'; names = ['the full bucket', 'the empty bucket'];
          prompt = `A full bucket has a mass of $${shownAs(a, 0.1)}$ kg. The empty bucket has a mass of $${shownAs(b, 0.1)}$ kg. Both masses are correct to 1 decimal place. Find the ${B} bound of the mass of the contents.`;
        } else if (kind === 'tank') {
          a = r.int(15, 50) * 10; b = r.int(4, Math.floor(a / 10) - 2) * 5; ua = 10; ub = 5; unit = 'litres'; names = ['the full tank', 'the water used'];
          if (b % 10 === 0) b += 5;
          prompt = `A tank holds $${a}$ litres of water, correct to the nearest $10$ litres. Then $${b}$ litres, correct to the nearest $5$ litres, are used. Find the ${B} bound of the amount of water left in the tank.`;
        } else {
          a = r.int(150, 195); b = r.int(120, a - 8); ua = ub = 1; unit = 'cm';
          const [p, q] = r.pick([['Ali', 'Ben'], ['Mei', 'Sara'], ['Tom', 'Raj']]);
          names = [`${p}’s height`, `${q}’s height`];
          prompt = `${p} is $${a}$ cm tall and ${q} is $${b}$ cm tall, each correct to the nearest centimetre. Find the ${B} bound of the difference in their heights.`;
        }
        const A = up ? hi(a, ua) : lo(a, ua), Bv = up ? lo(b, ub) : hi(b, ub), d = roundTo(A - Bv, 6);
        return {
          level: 2, calc: false, prompt,
          answer: exactAns(d, unit),
          hint: up ? 'To make a difference as big as possible, start as big as possible and take away as little as possible.'
            : 'To make a difference as small as possible, start as small as possible and take away as much as possible.',
          solution: [`${up ? 'Upper' : 'Lower'} bound of ${names[0]} $= ${shownAs(a, ua)} ${up ? '+' : '-'} ${half(ua)} = ${n(A)}$ ${unit}.`,
            `${up ? 'Lower' : 'Upper'} bound of ${names[1]} $= ${shownAs(b, ub)} ${up ? '-' : '+'} ${half(ub)} = ${n(Bv)}$ ${unit}.`,
            `${up ? 'Upper' : 'Lower'} bound of the difference $= ${n(A)} - ${n(Bv)} = ${n(d)}$ ${unit}`]
        };
      }
    },
    {
      // Bounds of a quotient in context: speed, density, fuel economy (upper = UB ÷ LB, lower = LB ÷ UB)
      id: 'g-quotient', level: 2,
      make(r) {
        const kind = r.pick(['run', 'drive', 'density', 'fuel']);
        const up = r.chance(0.5), B = up ? 'upper' : 'lower';
        let a, b, ua, ub, unit, units, prompt, what;
        if (kind === 'run') {
          a = r.int(10, 40) * 10; b = Math.max(9, Math.round(a / r.float(4, 8, 1))); ua = 10; ub = 1; unit = 'm/s'; units = ['m', 's']; what = ['distance', 'time'];
          prompt = `A runner covers $${a}$ m, correct to the nearest $10$ m, in $${b}$ seconds, correct to the nearest second. Find the ${B} bound of the runner’s average speed.`;
        } else if (kind === 'drive') {
          a = r.int(30, 180); b = avoidZeroDigit(r.int(8, 39)) / 10; ua = 1; ub = 0.1; unit = 'km/h'; units = ['km', 'h']; what = ['distance', 'time'];
          prompt = `A car travels $${a}$ km, correct to the nearest kilometre, in $${shownAs(b, 0.1)}$ hours, correct to the nearest $0.1$ hour. Find the ${B} bound of its average speed.`;
        } else if (kind === 'density') {
          b = r.int(12, 90); a = Math.round(b * r.float(1.5, 11, 1) / 10) * 10; ua = 10; ub = 1; unit = 'g/cm³'; units = ['g', 'cm³']; what = ['mass', 'volume'];
          const stuff = a / b < 2 ? 'plastic' : a / b < 4 ? 'stone' : 'metal';
          prompt = `A block of ${stuff} has a mass of $${a}$ g, correct to the nearest $10$ g, and a volume of $${b}$ cm³, correct to the nearest cm³. Find the ${B} bound of its density, in g/cm³.`;
        } else {
          a = r.int(20, 70) * 10; b = r.int(18, 55); ua = 10; ub = 1; unit = 'km per litre'; units = ['km', 'litres']; what = ['distance', 'fuel used'];
          prompt = `A car travels $${a}$ km, correct to the nearest $10$ km, using $${b}$ litres of fuel, correct to the nearest litre. Find the ${B} bound of the number of kilometres it travels per litre.`;
        }
        const top = up ? hi(a, ua) : lo(a, ua), bot = up ? lo(b, ub) : hi(b, ub), v = top / bot, tidy = isTidy(v);
        return {
          level: 2, calc: true,
          prompt: prompt + (tidy ? '' : ROUND_3SF),
          answer: roundAns(v, unit === 'km per litre' ? '' : unit),
          hint: up ? `For the greatest value, divide the largest possible ${what[0]} by the smallest possible ${what[1]}.`
            : `For the smallest value, divide the smallest possible ${what[0]} by the largest possible ${what[1]}.`,
          solution: [`${up ? 'Upper' : 'Lower'} bound of the ${what[0]}: $${n(top)}$ ${units[0]}. ${up ? 'Lower' : 'Upper'} bound of the ${what[1]}: $${n(bot)}$ ${units[1]}.`,
            `${up ? 'Upper' : 'Lower'} bound $= ${n(top)} \\div ${n(bot)} = ${valueTex(v)}$ ${unit}${tidy ? '' : ' (3 s.f.)'}`]
        };
      }
    },
    {
      // "How many?" in the best or the worst case: divide, then round down to whole pieces or boxes
      id: 'g-pieces', level: 3,
      make(r) {
        const kind = r.pick(['most', 'sure', 'lift']);
        let big, small, bigU, smallU, top, bot, prompt, hint, why;
        if (kind === 'lift') {
          big = r.int(40, 100) * 10; small = r.int(15, 60); bigU = 10; smallU = 1;
          top = lo(big, bigU); bot = hi(small, smallU);
          while (Number.isInteger(roundTo(top / bot, 9))) { small += 1; bot = hi(small, smallU); }
          const things = r.pick(['boxes', 'crates', 'sacks']);
          prompt = `The maximum load of a lift is $${big}$ kg, correct to the nearest $10$ kg. ${things[0].toUpperCase() + things.slice(1)} each have a mass of $${small}$ kg, correct to the nearest kilogram. Find the greatest number of ${things} that can go in the lift so that it is certain not to be overloaded.`;
          hint = `To be certain, assume the worst: the lift takes as little as possible and all the ${things} are as heavy as possible.`;
          why = [`Worst case: maximum load $${n(top)}$ kg; each of the ${things} $${n(bot)}$ kg.`];
        } else {
          big = r.int(20, 80); small = r.int(35, 150); bigU = 1; smallU = 1;
          const most = kind === 'most', thing = r.pick(['rope', 'ribbon', 'length of wire']);
          top = (most ? hi(big, bigU) : lo(big, bigU)) * 100; bot = most ? lo(small, smallU) : hi(small, smallU);
          while (Number.isInteger(roundTo(top / bot, 9))) { small += 1; bot = most ? lo(small, smallU) : hi(small, smallU); }
          prompt = `A ${thing} is $${big}$ m long, correct to the nearest metre. Pieces $${small}$ cm long, correct to the nearest centimetre, are cut from it. `
            + (most ? 'Find the largest possible number of complete pieces that could be cut.' : 'Find the greatest number of complete pieces that can be cut for certain, whatever the true lengths are.');
          hint = most ? 'For the most pieces, use the longest possible length and the shortest possible pieces. Work in centimetres.'
            : 'To be certain, assume the worst: the shortest possible length and the longest possible pieces. Work in centimetres.';
          why = [`${most ? 'Longest' : 'Shortest'} possible length: $${n(top / 100)}$ m $= ${n(top)}$ cm. ${most ? 'Shortest' : 'Longest'} possible piece: $${n(bot)}$ cm.`];
        }
        const q = top / bot, k = Math.floor(q);
        return {
          level: 3, calc: true, prompt,
          answer: {type: 'number', value: k},
          hint,
          solution: [...why, `$${n(top)} \\div ${n(bot)} = ${isTidy(q) ? n(q) : calc(q)}$`, `Only whole ones count, so round down: $${k}$.`]
        };
      }
    },
    {
      // Bounds through a power: area or circumference of a circle, area of a square, volume of a cube
      id: 'g-power', level: 3,
      make(r) {
        const kind = r.pick(['circle', 'circum', 'square', 'cube']);
        const up = r.chance(0.5), B = up ? 'upper' : 'lower';
        const dec = r.chance(0.5), u = dec ? 0.1 : 1;
        const x = dec ? avoidZeroDigit(r.int(21, 99)) / 10 : r.int(3, 20);
        const X = up ? hi(x, u) : lo(x, u);
        const acc = dec ? 'correct to 1 decimal place' : 'correct to the nearest centimetre';
        const Xs = n(X);
        let v, unit, prompt, line, what;
        if (kind === 'circle') {
          v = Math.PI * X * X; unit = 'cm²'; what = 'radius'; line = `\\pi \\times ${Xs}^2`;
          prompt = `The radius of a circle is $${shownAs(x, u)}$ cm, ${acc}. Calculate the ${B} bound of the area of the circle.`;
        } else if (kind === 'circum') {
          v = Math.PI * X; unit = 'cm'; what = 'diameter'; line = `\\pi \\times ${Xs}`;
          prompt = `The diameter of a circular plate is $${shownAs(x, u)}$ cm, ${acc}. Calculate the ${B} bound of its circumference.`;
        } else if (kind === 'square') {
          v = X * X; unit = 'cm²'; what = 'side'; line = `${Xs}^2`;
          prompt = `Each side of a square is $${shownAs(x, u)}$ cm, ${acc}. Calculate the ${B} bound of the area of the square.`;
        } else {
          v = X * X * X; unit = 'cm³'; what = 'edge'; line = `${Xs}^3`;
          prompt = `Each edge of a cube is $${shownAs(x, u)}$ cm, ${acc}. Calculate the ${B} bound of the volume of the cube.`;
        }
        v = roundTo(v, 9);
        const tidy = isTidy(v);
        return {
          level: 3, calc: true,
          prompt: prompt + (tidy ? '' : ROUND_3SF),
          ...(kind === 'circle' ? {figure: circleFigure(`$${shownAs(x, u)}$ cm`)} : {}),
          answer: roundAns(v, unit),
          hint: `Only the ${what} is a measurement${kind.startsWith('c') && kind !== 'cube' ? '; $\\pi$ is exact' : ''}. Which bound of it gives the ${up ? 'largest' : 'smallest'} answer?`,
          solution: [`${up ? 'Upper' : 'Lower'} bound of the ${what} $= ${shownAs(x, u)} ${up ? '+' : '-'} ${half(u)} = ${Xs}$ cm.`,
            `${up ? 'Upper' : 'Lower'} bound $= ${line} = ${valueTex(v)}$ ${unit}${tidy ? '' : ' (3 s.f.)'}`]
        };
      }
    },
    {
      // Bounds of a formula with two operations: (a ± b)/c, a/(b − c) or ab/c, letter by letter
      id: 'g-formula', level: 3,
      make(r) {
        const kind = r.pick(['diffTop', 'sumTop', 'diffBot', 'prod']);
        const up = r.chance(0.5), B = up ? 'upper' : 'lower';
        const [P, x, y, z] = r.pick([['P', 'a', 'b', 'c'], ['T', 'p', 'q', 'r'], ['W', 'x', 'y', 'z'], ['K', 'u', 'v', 'w']]);
        const d1 = () => avoidZeroDigit(r.int(11, 99)) / 10;
        let a = d1(), b = d1(), c = d1();
        // keep differences positive and comfortably away from zero
        if (kind === 'diffTop' && a - b < 1.5) a = roundTo(b + r.int(15, 60) / 10, 1);
        if (kind === 'diffBot' && b - c < 1.5) b = roundTo(c + r.int(15, 60) / 10, 1);
        [a, b, c] = [a, b, c].map(t => (Math.round(t * 10) % 10 === 0 ? roundTo(t + 0.1, 1) : t));
        const L = t => lo(t, 0.1), H = t => hi(t, 0.1);
        let formula, top, bot, v, steps;
        const big = up ? 'largest' : 'smallest', small = up ? 'smallest' : 'largest';
        if (kind === 'diffTop') {
          formula = `\\dfrac{${x} - ${y}}{${z}}`;
          const A = up ? H(a) : L(a), Bv = up ? L(b) : H(b), C = up ? L(c) : H(c);
          top = roundTo(A - Bv, 6); bot = C; v = top / bot;
          steps = [`The top $${x} - ${y}$ is ${big} with the ${big} $${x}$ and the ${small} $${y}$: $${n(A)} - ${n(Bv)} = ${n(top)}$.`,
            `Dividing by a smaller number gives a bigger answer, so use the ${small} $${z}$: $${n(C)}$.`];
        } else if (kind === 'sumTop') {
          formula = `\\dfrac{${x} + ${y}}{${z}}`;
          const A = up ? H(a) : L(a), Bv = up ? H(b) : L(b), C = up ? L(c) : H(c);
          top = roundTo(A + Bv, 6); bot = C; v = top / bot;
          steps = [`The top $${x} + ${y}$ is ${big} when both are ${big}: $${n(A)} + ${n(Bv)} = ${n(top)}$.`,
            `Dividing by a smaller number gives a bigger answer, so use the ${small} $${z}$: $${n(C)}$.`];
        } else if (kind === 'diffBot') {
          formula = `\\dfrac{${x}}{${y} - ${z}}`;
          const A = up ? H(a) : L(a), Bv = up ? L(b) : H(b), C = up ? H(c) : L(c);
          top = A; bot = roundTo(Bv - C, 6); v = top / bot;
          steps = [`Use the ${big} $${x}$ on top: $${n(A)}$.`,
            `The bottom $${y} - ${z}$ must be as ${up ? 'small' : 'large'} as possible: the ${small} $${y}$ minus the ${big} $${z}$, $${n(Bv)} - ${n(C)} = ${n(bot)}$.`];
        } else {
          formula = `\\dfrac{${x}${y}}{${z}}`;
          const A = up ? H(a) : L(a), Bv = up ? H(b) : L(b), C = up ? L(c) : H(c);
          top = roundTo(A * Bv, 9); bot = C; v = top / bot;
          steps = [`The top $${x}${y}$ is ${big} when both are ${big}: $${n(A)} \\times ${n(Bv)} = ${n(top)}$.`,
            `Dividing by a smaller number gives a bigger answer, so use the ${small} $${z}$: $${n(C)}$.`];
        }
        const tidy = isTidy(v);
        return {
          level: 3, calc: true,
          prompt: `$${P} = ${formula}$, where $${x} = ${a.toFixed(1)}$, $${y} = ${b.toFixed(1)}$ and $${z} = ${c.toFixed(1)}$, each correct to 1 decimal place. Find the ${B} bound of $${P}$.${tidy ? '' : ROUND_3SF}`,
          answer: roundAns(v),
          hint: `Take one letter at a time: does making it bigger push $${P}$ up or down? Then choose its bound.`,
          solution: [...steps, `${up ? 'Upper' : 'Lower'} bound of $${P} = ${n(top)} \\div ${n(bot)} = ${valueTex(v)}$${tidy ? '' : ' (3 s.f.)'}`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: lower bounds blue, upper bounds orange, the measured value white, ranges yellow.
  // Floor picture: 8 × 5 measured (white), 8.5 × 5.5 largest (orange), 7.5 × 4.5 smallest (blue), sharing a corner.
  // Subtraction: a in green, b in pink, the gap a − b as a yellow bracket. Division: a distance–time graph with
  // the box of possible (t, d) values; speed is the gradient of the line from the origin.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: FLOOR_VIEW,
        beats: [
          {say: 'A floor is eight metres by five metres, to the nearest metre. Eight times five is forty, so you buy forty square metres of tiles. Is that enough?',
            do: [{title: 'Calculations with bounds'}, {text: 'A floor is $8$ m by $5$ m, each to the nearest metre.'},
              {draw: floor()}, {math: '8 \\times 5 = 40 \\text{ m}^2', id: 'est', note: 'enough tiles?'}]},
          {say: 'Maybe not. Each length could be up to half a metre longer, so the floor could be bigger.',
            do: [{draw: {rect: [[0, 0], 8.5, 5.5], id: 'big', color: 'orange', dashed: true}}, {text: 'Each length could be up to $0.5$ m longer.'}]},
          {say: 'Rounded measurements make answers uncertain. Bounds tell you the smallest and largest an answer could really be.',
            do: [{text: '**Bounds**: the smallest and largest the answer could really be.', tone: 'accent'}, {highlight: 'big'}]}
        ]
      },
      {
        chapter: 'One measurement',
        layout: 'figure',
        figure: {view: [-0.6, 10.6, -1, 1.8], equal: true},
        beats: [
          {say: 'Start with one measurement: eight metres, to the nearest metre.',
            do: [{title: 'Bounds of one measurement'}, {draw: [...numberLine(['7', '7.5', '8', '8.5', '9']), {point: [5, 0.7], color: 'white'}]},
              {math: 'L = 8 \\text{ m, to the nearest metre}', id: 'm1'}]},
          {say: 'Any length from seven point five up to eight point five rounds to eight: half a metre either side.',
            do: [{draw: band}, {math: '7.5 \\le L < 8.5', id: 'm2', note: 'half a metre either side'}]},
          {say: 'Seven point five is the lower bound. Eight point five is the upper bound, though it would itself round up to nine.',
            do: [{draw: [{label: [3, 1], text: 'lower bound', anchor: 'n', color: 'blue'}, {label: [7, 1], text: 'upper bound', anchor: 'n', color: 'orange'}]},
              {math: '\\cblue{\\text{LB} = 7.5} \\qquad \\corange{\\text{UB} = 8.5}', id: 'm3'}]},
          {say: 'This works for any accuracy. Two point four hours, to the nearest tenth, is between two point three five and two point four five.',
            do: [{clear: 'figure'}, {draw: [...numberLine(['2.3', '2.35', '2.4', '2.45', '2.5']), ...band]},
              {math: '2.4 \\text{ h to 1 d.p.:}\\quad 2.35 \\le t < 2.45', id: 'm4', note: 'half of $0.1$ either side'}]}
        ]
      },
      {
        chapter: 'Adding and multiplying',
        layout: 'split',
        figure: FLOOR_VIEW,
        beats: [
          {say: 'Back to the floor. The length is between seven point five and eight point five; the width, between four point five and five point five.',
            do: [{title: 'Adding and multiplying'}, {draw: floor(true)}, {math: '7.5 \\le l < 8.5 \\qquad 4.5 \\le w < 5.5', id: 'lw'}]},
          {say: 'The biggest floor uses both upper bounds: eight point five times five point five is forty six point seven five.',
            do: [{draw: bigFloor}, {math: '\\corange{\\text{UB} = 8.5 \\times 5.5 = 46.75}', id: 'ub'}]},
          {say: 'The smallest uses both lower bounds: seven point five times four point five is thirty three point seven five.',
            do: [{draw: smallFloor}, {math: '\\cblue{\\text{LB} = 7.5 \\times 4.5 = 33.75}', id: 'lb'}]},
          {say: 'The true area lies in this range, so forty square metres of tiles might not be enough.',
            do: [{math: '33.75 \\le A < 46.75', id: 'range', note: 'in m²'}, {box: 'range'}]},
          {say: 'Don’t work out eight times five and then add a half. Bound each measurement first, then calculate.',
            do: [{math: '40 + 0.5 = 40.5', id: 'wrong', note: 'wrong: bound the lengths, not the answer'}, {strike: 'wrong'}]},
          {say: 'Adding works the same way. The biggest perimeter is two lots of eight point five plus five point five: twenty eight metres.',
            do: [{math: '\\text{UB}(P) = 2(8.5 + 5.5) = 28 \\text{ m}', id: 'per'}, {highlight: 'big'}]}
        ]
      },
      {
        chapter: 'Subtracting',
        layout: 'figure',
        figure: {view: [4.6, 17.4, -0.9, 2.3], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'Subtracting is different. Two lengths are fifteen and seven centimetres, both to the nearest centimetre.',
            do: [{title: 'Subtracting'},
              {draw: [{rect: [[14.5, 0.35], 1, 0.3], color: 'green', fill: true}, {rect: [[6.5, 0.35], 1, 0.3], color: 'pink', fill: true},
                {label: [14.25, 0.5], text: '$a$', anchor: 'w', color: 'green'}, {label: [6.25, 0.5], text: '$b$', anchor: 'w', color: 'pink'}]},
              {draw: [{point: [15, 0.5], id: 'A', color: 'green'}, {point: [7, 0.5], id: 'B', color: 'pink'}]},
              {math: 'a = 15, \\quad b = 7 \\quad \\text{(each to the nearest cm)}', id: 's1'}]},
          {say: 'Their difference is the gap between them on the number line. Right now, it is eight.',
            do: [{draw: [{poly: gap(7, 15), open: true, id: 'gap', color: 'yellow'}, {label: [11, 1.5], text: '$a - b$', anchor: 'n', color: 'yellow'}]},
              {math: 'a - b = 15 - 7 = 8', id: 's2'}]},
          {say: 'For the biggest gap, push a up to fifteen point five and pull b down to six point five. The gap is nine.',
            do: [{animate: {id: 'A', to: {point: [15.5, 0.5]}, dur: 1.6}, at: 0.3}, {animate: {id: 'B', to: {point: [6.5, 0.5]}, dur: 1.6}, at: 0.3},
              {animate: {id: 'gap', to: {poly: gap(6.5, 15.5)}, dur: 1.6}, at: 0.3}, {math: '\\corange{\\text{UB} = 15.5 - 6.5 = 9}', id: 's3', at: 2}]},
          {say: 'For the smallest gap, do the opposite. Fourteen point five minus seven point five is seven.',
            do: [{animate: {id: 'A', to: {point: [14.5, 0.5]}, dur: 1.6}, at: 0.3}, {animate: {id: 'B', to: {point: [7.5, 0.5]}, dur: 1.6}, at: 0.3},
              {animate: {id: 'gap', to: {poly: gap(7.5, 14.5)}, dur: 1.6}, at: 0.3}, {math: '\\cblue{\\text{LB} = 14.5 - 7.5 = 7}', id: 's4', at: 2}]},
          {say: 'A common mistake is upper bound minus upper bound. That gives eight: not the biggest gap.',
            do: [{animate: {id: 'A', to: {point: [15.5, 0.5]}, dur: 1.2}, at: 0.3}, {animate: {id: 'gap', to: {poly: gap(7.5, 15.5)}, dur: 1.2}, at: 0.3},
              {math: '15.5 - 7.5 = 8', id: 'w', note: 'wrong: UB minus UB', at: 1.6}, {strike: 'w', at: 2.8}]},
          {say: 'So the upper bound of a difference is the biggest first number minus the smallest second.',
            do: [{animate: {id: 'B', to: {point: [6.5, 0.5]}, dur: 1.2}, at: 0.3}, {animate: {id: 'gap', to: {poly: gap(6.5, 15.5)}, dur: 1.2}, at: 0.3},
              {math: '\\text{UB}(a - b) = \\text{UB}_a - \\text{LB}_b', id: 'rule', at: 1.6}, {box: 'rule', at: 2.8}]}
        ]
      },
      {
        chapter: 'Dividing',
        layout: 'split',
        figure: {view: [-0.4, 3.3, -8, 58], axes: true, grid: true, ticks: [0.5, 10], axisLabels: ['t', 'd']},
        beats: [
          {say: 'Now dividing. A cyclist rides forty kilometres, to the nearest ten, in two hours, to the nearest hour.',
            do: [{title: 'Dividing'}, {text: '$40$ km (to the nearest $10$ km) in $2$ hours (to the nearest hour).'}, {draw: {point: [2, 40], color: 'white'}}]},
          {say: 'The distance is between thirty five and forty five, and the time between one and a half and two and a half. That makes this box.',
            do: [{math: '35 \\le d < 45 \\qquad 1.5 \\le t < 2.5', id: 'r'}, {draw: {rect: [[1.5, 35], 1, 10], id: 'box', color: 'yellow', fill: true}}]},
          {say: 'Speed is the gradient of the line from the origin. The steepest reaches the top left corner: most distance, least time. That’s thirty.',
            do: [{draw: [{seg: [[0, 0], [1.8, 54]], id: 'steep', color: 'orange'}, {point: [1.5, 45], color: 'orange'}]},
              {math: '\\corange{\\text{UB} = 45 \\div 1.5 = 30}', id: 'ub', note: 'km/h'}]},
          {say: 'The shallowest reaches the bottom right: least distance, most time. Thirty five over two and a half is fourteen.',
            do: [{draw: [{seg: [[0, 0], [3.2, 44.8]], id: 'shallow', color: 'blue'}, {point: [2.5, 35], color: 'blue'}]},
              {math: '\\cblue{\\text{LB} = 35 \\div 2.5 = 14}', id: 'lb', note: 'km/h'}]},
          {say: 'Upper over upper, forty five over two and a half, gives only eighteen. Not the steepest line.',
            do: [{draw: [{seg: [[0, 0], [3, 54]], id: 'uu', color: 'muted', dashed: true}, {point: [2.5, 45], color: 'muted'}]},
              {math: '45 \\div 2.5 = 18', id: 'w', note: 'wrong: UB over UB'}, {strike: 'w'}]},
          {say: 'To make a fraction as big as possible, make the top as big as possible and the bottom as small as possible.',
            do: [{math: '\\text{UB}\\left(\\dfrac{a}{b}\\right) = \\dfrac{\\text{UB}_a}{\\text{LB}_b}', id: 'rule'}, {box: 'rule'}, {highlight: 'steep'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. A runner covers one hundred and twenty metres, to the nearest ten metres, in thirteen seconds, to the nearest second.',
            do: [{title: 'Your turn'}, {text: 'A runner covers $120$ m, to the nearest $10$ m, in $13$ s, to the nearest second.'},
              {math: '\\text{speed} = \\text{distance} \\div \\text{time}', id: 'f'}]},
          {say: 'Find the upper bound of the runner’s average speed.',
            do: [{try: 'Find the upper bound of the average speed.', seconds: 8}]},
          {say: 'Biggest distance over smallest time: one hundred and twenty five over twelve point five. That’s ten metres per second.',
            do: [{answer: '$125 \\div 12.5 = 10$ m/s'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. Sam runs four hundred metres, to the nearest metre, in fifty two point four seconds, to the nearest tenth of a second.',
            do: [{title: 'Exam-style'}, {text: 'Sam runs $400$ m, to the nearest metre, in $52.4$ s, to the nearest $0.1$ s.'}]},
          {say: 'Find the lower bound of his speed, to three significant figures. That needs the shortest distance and the longest time.',
            do: [{text: 'Find the lower bound of his average speed, to 3 significant figures.'},
              {math: '\\text{LB of speed} = \\dfrac{\\text{LB of distance}}{\\text{UB of time}}', id: 'plan'}]},
          {say: 'To the nearest metre, so the lower bound of the distance is three hundred and ninety nine point five.',
            do: [{math: '\\cblue{\\text{LB of distance} = 400 - 0.5 = 399.5 \\text{ m}}', id: 'd'}]},
          {say: 'To the nearest tenth, so add half a tenth: the upper bound of the time is fifty two point four five.',
            do: [{math: '\\corange{\\text{UB of time} = 52.4 + 0.05 = 52.45 \\text{ s}}', id: 't'}]},
          {say: 'Divide, keeping every digit: seven point six one six seven, and so on. Then round: seven point six two metres per second.',
            do: [{fade: 'plan'}, {math: '\\dfrac{399.5}{52.45} = 7.6167\\ldots', id: 'div'}, {math: '\\approx 7.62 \\text{ m/s}', id: 'ans', note: '3 s.f.'}, {box: 'ans'}]},
          {say: 'Check: four hundred over fifty two point four is about seven point six three. The lower bound is just below it.',
            do: [{text: 'Check: $400 \\div 52.4 = 7.63\\ldots$, just above the lower bound.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: FLOOR_VIEW,
        beats: [
          {say: 'To recap. Find the bounds of each measurement first: half a unit either side.',
            do: [{title: 'Recap'}, {text: 'Bound each measurement first: half a unit either side.'}, {draw: [...bigFloor, ...smallFloor]}]},
          {say: 'To add or multiply, pair upper with upper. To subtract or divide, pair the upper bound with the lower bound.',
            do: [{math: '\\text{UB}(a + b) = \\text{UB}_a + \\text{UB}_b', id: 'k1'}, {math: '\\text{UB}(a - b) = \\text{UB}_a - \\text{LB}_b', id: 'k2'},
              {math: '\\text{UB}\\left(\\dfrac{a}{b}\\right) = \\dfrac{\\text{UB}_a}{\\text{LB}_b}', id: 'k3'}]},
          {say: 'Keep every digit and round only at the end. Now try the practice questions.',
            do: [{text: 'Keep every digit; round only at the end.', tone: 'accent'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
