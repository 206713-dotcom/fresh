// Rounding, estimation and bounds (0580 C1.9 and C1.10, the same as E1.9 for Extended; 0607 C1.9/E1.9): rounding to
// decimal places, significant figures and the nearest 10/100/1000, estimating by rounding to 1 s.f., sensible
// rounding in context, and the upper and lower bounds of ONE rounded value. Bounds of calculations (E1.10.2) are
// left to `combined-bounds`.
import {tex, roundTo, sigfig} from '../../js/gen.js';

// Helpers ---------------------------------------
/** Decimal exponent: 4386 → 3, 0.0048 → −3. */
const expOf = x => Number(Math.abs(x).toExponential().split('e')[1]);
/** Thin-space groups in a whole part of 5+ digits, as tex.num does. */
const grp = s => {
  const [i, f] = s.split('.');
  const g = i.length >= 5 ? i.replace(/\B(?=(\d{3})+$)/g, '\\,') : i;
  return f === undefined ? g : `${g}.${f}`;
};
/** x rounded to d decimal places with trailing zeros kept: fixed(3.96, 1) → "4.0". */
const fixed = (x, d) => grp(roundTo(x, d).toFixed(Math.max(0, d)));
/** x rounded to k significant figures, trailing zeros kept: 0.04096 → "0.0410", 34567 → "35 000". */
const sfStr = (x, k) => {
  const s = sigfig(x, k);
  return fixed(s, Math.max(0, k - 1 - expOf(s)));
};
const n = x => tex.num(roundTo(x, 9));
/** Significant figures needed to write x exactly. */
const sfCount = x => {
  const y = roundTo(x, 9);
  if (y === 0) return 1;
  for (let p = 1; p <= 15; p++) if (Number(y.toPrecision(p)) === y) return p;
  return 15;
};
/** Exact number answer; a long one (23 499, 12.465) gets a tiny tol, meaning only "no rounding". */
const exact = (v, unit) => ({type: 'number', value: roundTo(v, 9), ...(sfCount(v) > 4 ? {tol: 1e-6} : {}), ...(unit ? {unit} : {})});
const dpW = d => `$${d}$ decimal place${d === 1 ? '' : 's'}`;
const sfW = k => `$${k}$ significant figure${k === 1 ? '' : 's'}`;
/** A digit string with a bar after the first i characters: the digits kept | the rest. */
const cut = (s, i) => `${s.slice(0, i)}\\,|\\,${s.slice(i)}`;
/** A quotient as a calculator shows it, cut to 2 d.p. with "…" unless it stops there. */
const disp = v => (roundTo(v, 2) === roundTo(v, 9) ? n(v) : `${(Math.floor(roundTo(v * 100, 6)) / 100).toFixed(2)}\\ldots`);
/** What the next digit does to the kept digit. */
const nextLine = (keep, next, what = 'the kept digits') => (next < 5
  ? `The next digit is $${next}$, which is less than $5$, so ${what} stay as they are.`
  : keep === 9 ? `The next digit is $${next}$, which is $5$ or more, so round up: the $9$ becomes $10$, so write $0$ and carry $1$.`
    : `The next digit is $${next}$, which is $5$ or more, so the $${keep}$ rounds up to $${keep + 1}$.`);

/** A 2–3 s.f. number (not A) that rounds to A at 1 s.f.; minStep 1 keeps counts whole, 0.01 keeps cents. */
function near(r, A, minStep = 0) {
  const step = Math.max(10 ** (expOf(A) - 2), minStep);
  for (let t = 0; t < 80; t++) {
    const a = roundTo(A + r.int(-45, 45) * step, 6);
    const f = a / 10 ** expOf(a) % 1; // fractional part of the mantissa: exactly 0.5 is a rounding tie, so skip it
    if (a !== A && a > 0 && sigfig(a, 1) === A && Math.abs(f - 0.5) > 1e-6) return a;
  }
  return roundTo(A + 3 * step, 6);
}

// Contexts --------------------------------------
const DP_ASK = [
  {ok: () => true, ask: (s, w) => `Round $${s}$ to ${w}.`},
  {ok: () => true, ask: (s, w) => `Write $${s}$ correct to ${w}.`},
  {ok: (whole, d) => whole >= 10 && whole <= 99 && d <= 2, unit: 's', ask: (s, w) => `A swimmer's time for one length of a pool is $${s}$ seconds. Write this time correct to ${w}.`},
  {ok: whole => whole >= 1 && whole <= 40, unit: 'kg', ask: (s, w) => `A suitcase has a mass of $${s}$ kg. Write its mass correct to ${w}.`},
  {ok: whole => whole >= 1, unit: 'm', ask: (s, w) => `A length of wire is $${s}$ m long. Write its length correct to ${w}.`}
];

const PLACES = [null, {name: 'ten', digit: 'tens'}, {name: 'hundred', digit: 'hundreds'}, {name: 'thousand', digit: 'thousands'}];

const MEASURES = [
  {say: x => `A pencil is $${x}$ cm long`, of: 'its length', v: 'L', unit: 'cm', word: 'centimetre', range: [8, 19], us: [1, 0.1]},
  {say: x => `A bag of potatoes has a mass of $${x}$ kg`, of: 'its mass', v: 'm', unit: 'kg', word: 'kilogram', range: [2, 25], us: [1, 0.1]},
  {say: x => `A runner's time for a race is $${x}$ seconds`, of: 'the time', v: 't', unit: 's', word: 'second', range: [10, 59], us: [1, 0.1, 0.01]},
  {say: x => `The distance between two towns is $${x}$ km`, of: 'the distance', v: 'd', unit: 'km', word: 'kilometre', range: [30, 900], us: [1, 10]},
  {say: x => `A bottle holds $${x}$ ml of water`, of: 'the volume', v: 'V', unit: 'ml', word: 'millilitre', range: [200, 990], us: [1, 10]},
  {say: x => `A puppy has a mass of $${x}$ g`, of: 'its mass', v: 'm', unit: 'g', word: 'gram', range: [300, 990], us: [10, 100]}
];
const dpOf = u => (u >= 1 ? 0 : Math.round(-Math.log10(u)));
const shownAs = (x, u) => (u >= 1 ? tex.num(x) : x.toFixed(dpOf(u)));
const accWords = (u, M) => (u === 1 ? `to the nearest ${M.word}` : u < 1 ? `correct to ${dpW(dpOf(u))}` : `to the nearest $${u}$ ${M.unit}`);

const SF_ASK = {
  big: [X => `Write $${X}$ correct to`, X => `Round $${X}$ to`, X => `The population of a town is $${X}$. Write this number correct to`,
    X => `A football stadium holds $${X}$ people. Write this number correct to`],
  small: [X => `Write $${X}$ correct to`, X => `Round $${X}$ to`, X => `A grain of sand has a mass of $${X}$ g. Write this mass correct to`],
  mid: [X => `Write $${X}$ correct to`, X => `Round $${X}$ to`, X => `A calculator display shows $${X}$. Write this number correct to`]
};

const COUNTS = [
  {say: N => `There were $${N}$ people at a concert`, what: 'people at the concert', range: [2000, 60000], us: [100, 1000]},
  {say: N => `A car park has spaces for $${N}$ cars`, what: 'spaces in the car park', range: [200, 900], us: [10]},
  {say: N => `A school has $${N}$ students`, what: 'students at the school', range: [400, 2000], us: [10, 100]}
];
const PLACE_WORD = {10: 'ten', 100: 'hundred', 1000: 'thousand'};

const CONVERTS = [
  {say: X => `A bag of rice has a mass of $${X}$ kg`, of: 'its mass', U: 'kg', Uw: 'kilograms', accs: [[100, 'g', 0.1], [10, 'g', 0.01]], range: [1, 25]},
  {say: X => `A car is $${X}$ m long`, of: 'its length', U: 'm', Uw: 'metres', accs: [[10, 'cm', 0.1], [1, 'cm', 0.01]], range: [3, 6]}
];

// Video figures ---------------------------------
// Number lines run from x = 0 to 10; digit tiles are 0.8 wide, 0.95 apart. Colours: the number being rounded
// yellow, "rounds to" green, the deciding digit pink, lower bound blue (included), upper bound orange (not).
const ticksAt = (y, xs, len = 0.2, color = 'white') => xs.map(x => ({seg: [[x, y - len], [x, y + len]], color}));
const minorTicks = (y, step) => ticksAt(y, Array.from({length: Math.round(10 / step) - 1}, (_, i) => roundTo((i + 1) * step, 6)), 0.1, 'muted');
/** A number line at height y: labelled ticks [[x, tex], …], minor ticks every `step`. */
const numLine = (y, labels, step = 0) => [
  {seg: [[0, y], [10, y]], color: 'white'},
  ...(step ? minorTicks(y, step) : []),
  ...ticksAt(y, labels.map(l => l[0])),
  ...labels.map(([x, t]) => ({label: [x, y - 0.25], text: `$${t}$`, anchor: 's'}))
];
/** The interval from x1 (filled dot: included) to x2 (open circle: not included), drawn at height y. */
const band = (x1, x2, y, id) => [{seg: [[x1, y], [x2 - 0.15, y]], color: 'yellow', id}, {point: [x1, y], color: 'blue'}, {circle: [[x2, y], 0.15], color: 'orange', id: `${id}o`}];
/** A green dot on the end it rounds to. */
const ring = (x, y) => ({point: [x, y], color: 'green'});

/** Digit tiles for `str` (left edge x0, bottom y); tile i is grey when muted(i). */
function tileRow(str, x0, y, muted = () => false, s = 1) {
  const items = [], xs = [];
  let x = x0;
  [...str].forEach((ch, i) => {
    if (ch === '.') { items.push({point: [x + 0.1 * s, y + 0.1], color: 'white'}); xs.push(x); x += 0.35 * s; return; }
    items.push({rect: [[x, y], 0.8 * s, 0.9 * s], color: muted(i) ? 'muted' : 'blue', fill: true, label: `$${ch}$`});
    xs.push(x + 0.4 * s);
    x += 0.95 * s;
  });
  return {items, xs, y, h: 0.9 * s};
}
/** Yellow 1, 2, 3 … above the significant tiles. */
const sfNums = (row, idx) => idx.map((i, k) => ({label: [row.xs[i], row.y + row.h + 0.45], text: `$${k + 1}$`, color: 'yellow'}));
/** A pink cut after tile a, and a pink outline round the deciding tile b. */
const cutAt = (row, a, b) => [
  {seg: [[(row.xs[a] + row.xs[b]) / 2, row.y - 0.3], [(row.xs[a] + row.xs[b]) / 2, row.y + 1.2]], color: 'pink', dashed: true},
  {rect: [[row.xs[b] - 0.4, row.y], 0.8, 0.9], color: 'pink'}
];
const T1 = tileRow('0.004786', 1.575, 1.1, i => i < 4);
const T1R = tileRow('0.0048', 1.575, -0.65, i => i < 4);
const T2 = tileRow('34567', 2.7, 1.1);
const T2R = tileRow('35000', 2.7, -0.65, i => i >= 2);
const T3 = tileRow('0.04096', 2.05, 1.1, i => i < 3);
const T3R = tileRow('0.0410', 2.05, -0.65, i => i < 3);
const RECAP_TILES = tileRow('0.004786', 0.4, 2.2, i => i < 4, 1.35);

const PLANK = [[0, '81'], [2.5, '81.5'], [5, '82'], [7.5, '82.5'], [10, '83']];

/** An estimating number line: ends and halfway labelled, the number as a yellow point. */
const estLine = (y, [lo, mid, hi], px, ptex, anchor = 'n') => [...numLine(y, [[0, lo], [5, mid], [10, hi]]), {point: [px, y], color: 'yellow', label: `$${ptex}$`, anchor}];

const CAR = [
  {poly: [[0.6, 3.75], [0.6, 6.9], [9.6, 6.9], [9.6, 3.75]], open: true, color: 'white'},
  {seg: [[0, 3.75], [10.2, 3.75]], color: 'muted'},
  {label: [5.1, 6.9], text: 'garage $4.36$ m', anchor: 'n'},
  {rect: [[1.6, 4.3], 6.6, 1.1], color: 'blue', fill: true, label: 'car $4.3$ m'},
  {poly: [[3, 5.4], [3.9, 6.2], [6.3, 6.2], [7.1, 5.4]], color: 'blue', fill: true},
  {circle: [[2.5, 4.2], 0.42], color: 'white', fill: true},
  {circle: [[7.3, 4.2], 0.42], color: 'white', fill: true}
];

export default {
  id: 'estimation',
  title: 'Rounding, estimation and bounds',
  unit: 'number',
  tier: 'core',
  requires: ['operations'],
  syllabus: {'0580': ['C1.9', 'C1.10', 'E1.9'], '0607': ['C1.9', 'E1.9']},
  summary: 'Round to decimal places or significant figures, estimate calculations, and write the bounds of a rounded measurement.',

  // ---------------------------------------
  learn: {
    intro: 'Almost every number you meet has been rounded: a crowd of $50\\,000$, a plank of $82$ cm, a journey of "about $3$ hours". Rounding makes numbers easier to use, an estimate checks a calculator answer in seconds, and bounds tell you how far a rounded measurement could be from the truth.',
    sections: [
      {
        title: 'Rounding to decimal places and to the nearest 10, 100 or 1000',
        body: [
          'Find the last digit you want to keep, then look at the **next digit** along. If it is $5$ or more, the kept digit rounds up; if it is less than $5$, the kept digit stays as it is. Everything after the kept digit goes.',
          'Why it works: on a number line $12.386$ lies between $12.38$ and $12.39$, past the halfway point $12.385$, so it is nearer $12.39$. The next digit, $6$, tells you that at a glance: $12.386 = 12.39$ to $2$ decimal places (2 d.p.).',
          'Rounding a $9$ up carries, as in adding: $3.96 = 4.0$ to 1 d.p. Keep that final zero: it shows the accuracy. For whole numbers, zeros fill the places after the kept digit, so $5764 = 6000$ to the nearest thousand, not $6$.'
        ],
        tip: 'Always round the original number, once. Rounding in steps goes wrong: $3.446 \\to 3.45 \\to 3.5$, but $3.446$ is $3.4$ to 1 d.p.'
      },
      {
        title: 'Significant figures',
        body: [
          'The **significant figures** (s.f.) of a number start at its first non-zero digit. The zeros at the front of $0.004786$ only show place value, so its first significant figure is the $4$.',
          'Round in the same way: count the figures you keep, then look at the next digit. $0.004786 = 0.0048$ (2 s.f.) and $34\\,567 = 35\\,000$ (2 s.f.). The zeros in $35\\,000$ fill the places up to the units.',
          'Zeros between other digits do count: $0.04096$ has four significant figures, and $0.04096 = 0.0410$ (3 s.f.). The last zero stays, because it is the third significant figure.'
        ],
        tip: 'Rounding never changes the size of a number: check that your answer is roughly as big as the number you started with.'
      },
      {
        title: 'Estimating and sensible answers',
        body: [
          'To **estimate** a calculation, round every number to $1$ significant figure, then work out the easier calculation in your head. The sign $\\approx$ means "is approximately equal to".',
          '$\\dfrac{41.3}{9.79 \\times 0.765} \\approx \\dfrac{40}{10 \\times 0.8} = \\dfrac{40}{8} = 5$. A calculator gives $5.514\\ldots$: the right size. That is how an estimate catches a slip such as typing $97.9$ for $9.79$.',
          'Round answers to suit the problem, and only at the end of a calculation. Give $3$ significant figures unless told otherwise, money to the nearest cent, and counts as whole numbers: round **up** if everyone must fit in the buses, **down** if only full boxes count.'
        ],
        tip: 'Dividing by a decimal? Multiply the top and bottom by $10$ first: $\\dfrac{80}{0.4} = \\dfrac{800}{4} = 200$.'
      },
      {
        title: 'Upper and lower bounds',
        body: [
          'A length of $82$ cm **to the nearest centimetre** could really be anything that rounds to $82$: from $81.5$ cm up to, but not including, $82.5$ cm. We write $81.5 \\le L < 82.5$.',
          '$81.5$ is the **lower bound** and $82.5$ is the **upper bound**. Halve the accuracy, then go that far below and above: $250$ ml to the nearest $10$ ml gives $245 \\le V < 255$, and $3.6$ kg to 1 d.p. (the nearest $0.1$ kg) gives $3.55 \\le m < 3.65$.',
          'Why $<$ at the top? $82.5$ itself would round up to $83$, so the length can get as close as you like to $82.5$ but never equal it. The upper bound is still $82.5$.',
          'Counts are whole numbers: $23\\,000$ people to the nearest thousand means from $22\\,500$ up to $23\\,499$ people.'
        ],
        formula: 'x - \\tfrac{u}{2} \\le \\text{true value} < x + \\tfrac{u}{2}',
        tip: 'Put the accuracy in the same unit as the measurement before you halve it: $4.3$ m to the nearest $10$ cm is to the nearest $0.1$ m, so the bounds are $4.25$ m and $4.35$ m.'
      }
    ],
    keyFacts: [
      {label: 'Rounding: look at the next digit', tex: '\\text{next digit} \\ge 5 \\;\\Rightarrow\\; \\text{round up}'},
      {label: 'Significant figures start at the first non-zero digit', tex: '0.004786 = 0.0048 \\text{ (2 s.f.)}, \\quad 34\\,567 = 35\\,000 \\text{ (2 s.f.)}'},
      {label: 'Estimate: round every number to 1 s.f.', tex: '\\dfrac{41.3}{9.79 \\times 0.765} \\approx \\dfrac{40}{10 \\times 0.8} = 5'},
      {label: 'Bounds of a value $x$ rounded to the nearest $u$', tex: 'x - \\tfrac{u}{2} \\le \\text{true value} < x + \\tfrac{u}{2}'},
      {label: 'Example: $82$ cm to the nearest cm', tex: '81.5 \\le L < 82.5'}
    ]
  },

  // ---------------------------------------
  examples: [
    {
      title: 'One number, three roundings',
      level: 1,
      question: 'Write $4385.72$ correct to (a) the nearest hundred, (b) $1$ decimal place, (c) $2$ significant figures.',
      steps: [
        {text: '(a) The hundreds digit is $3$ and the next digit is $8$, which is $5$ or more, so the $3$ rounds up. Zeros fill the tens and units, so the size stays right.', tex: '43\\,|\\,85.72 \\to 4400'},
        {text: '(b) Keep one digit after the point. The next digit is $2$, less than $5$, so the $7$ stays.', tex: '4385.7\\,|\\,2 \\to 4385.7'},
        {text: '(c) Significant figures start at the first non-zero digit, the $4$. Keep $4$ and $3$; the next digit is $8$, so round up and fill with zeros.', tex: '43\\,|\\,85.72 \\to 4400'},
        {text: '(a) and (c) agree: in a number in the thousands, the second significant figure is the hundreds digit.'}
      ],
      answer: '(a) $4400$ (b) $4385.7$ (c) $4400$'
    },
    {
      title: 'Estimate a calculation',
      level: 2,
      question: 'By writing each number correct to $1$ significant figure, estimate the value of $\\dfrac{41.3}{9.79 \\times 0.765}$.',
      steps: [
        {text: 'Round every number to $1$ significant figure, so that the calculation becomes one you can do in your head.', tex: '41.3 \\approx 40, \\quad 9.79 \\approx 10, \\quad 0.765 \\approx 0.8'},
        {text: 'Take care: in $9.79$ the $7$ rounds the $9$ up, which carries to $10$. In $0.765$ the first significant figure is the $7$, and the $6$ rounds it up.'},
        {text: 'Work out the bottom first, then divide.', tex: '\\dfrac{40}{10 \\times 0.8} = \\dfrac{40}{8} = 5'},
        {text: 'Sense check: a calculator gives $5.514\\ldots$, close to $5$. A display of $55.1$ or $0.551$ would tell you a number had been typed wrongly.'}
      ],
      answer: '$\\dfrac{41.3}{9.79 \\times 0.765} \\approx 5$'
    },
    {
      title: 'Exam-style: will it fit?',
      level: 3,
      question: 'The length of a car is $4.3$ m, correct to the nearest $10$ cm. A garage is $4.36$ m long. (a) Write down the lower bound and the upper bound of the length of the car. (b) Will the car always fit in the garage? Give a reason.',
      steps: [
        {text: 'Work in one unit. The accuracy is $10$ cm, which is $0.1$ m.', tex: '10 \\text{ cm} = 0.1 \\text{ m}'},
        {text: 'The true length can be up to half of the accuracy below or above $4.3$ m.', tex: '\\tfrac{1}{2} \\times 0.1 = 0.05 \\text{ m}'},
        {text: 'Subtract and add the half. The upper bound is not included: $4.35$ m would itself round up to $4.4$ m.', tex: '4.25 \\le L < 4.35'},
        {text: 'Compare the longest possible car with the garage: the car is shorter than $4.35$ m, and $4.35 < 4.36$, so it always fits. Compare with the bound, not the rounded $4.3$.'}
      ],
      answer: '(a) Lower bound $4.25$ m, upper bound $4.35$ m. (b) Yes: the car is less than $4.35$ m long, and the garage is $4.36$ m long.'
    }
  ],

  // ---------------------------------------
  mistakes: [
    {
      wrong: 'Counting the zeros at the start as significant figures: $0.04786$ to $2$ s.f. written as $0.05$.',
      right: 'Start counting at the first non-zero digit: $0.047\\,|\\,86 \\to 0.048$ (2 s.f.).',
      why: 'Zeros in front of the first non-zero digit only show place value, so they are never significant. $0.05$ has just $1$ significant figure.'
    },
    {
      wrong: 'Rounding in steps: $3.446 \\to 3.45 \\to 3.5$ to 1 d.p.',
      right: 'Round the original number once: $3.4\\,|\\,46 \\to 3.4$ (1 d.p.).',
      why: 'The first step pushes the number up to the halfway point, $3.45$, which it never reached. $3.446$ is below $3.45$, so it is nearer $3.4$ than $3.5$.'
    },
    {
      wrong: 'Using a whole unit for the bounds: $250$ ml to the nearest $10$ ml gives $240 \\le V < 260$.',
      right: 'Go half the accuracy either side: $245 \\le V < 255$.',
      why: 'A volume of $242$ ml rounds to $240$ ml, not $250$ ml. Only values within $5$ ml of $250$ ml round to $250$ ml.'
    }
  ],

  // ---------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Round $12.386$ to $2$ decimal places.',
      answer: {type: 'number', value: 12.386, dp: 2},
      hint: 'Keep two digits after the decimal point, then look at the digit straight after them.',
      solution: ['Keep two decimal places: $12.38\\,|\\,6$.', 'The next digit is $6$, which is $5$ or more, so the $8$ rounds up to $9$.', '$12.386 = 12.39$ (2 d.p.)']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The attendance at a concert was $5764$. Write this number correct to the nearest thousand.',
      answer: {type: 'number', value: 5764, dp: -3},
      hint: 'The thousands digit is $5$. Look at the hundreds digit to decide whether it goes up.',
      solution: ['The thousands digit is $5$ and the digit after it is $7$: $5\\,|\\,764$.', '$7$ is $5$ or more, so the $5$ rounds up to $6$.', 'Zeros fill the other places so the number keeps its size: $5764 = 6000$ (nearest thousand).']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Round $3.96$ to $1$ decimal place.',
      answer: {type: 'number', value: 3.96, dp: 1},
      hint: 'The next digit makes the $9$ round up. What happens when a $9$ goes up by one?',
      solution: ['Keep one decimal place: $3.9\\,|\\,6$.', 'The next digit is $6$, so the $9$ rounds up to $10$: write $0$ and carry $1$ to the units.', '$3.96 = 4.0$ (1 d.p.). Keep the $0$: it shows the answer is correct to 1 decimal place.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Write $0.04786$ correct to $2$ significant figures.',
      answer: {type: 'mcq', choices: ['$0.048$', '$0.05$', '$0.047$', '$48$'], correct: 0,
        why: {1: 'You counted a zero at the start as a significant figure. Zeros in front only hold place value, so start at the $4$ and keep $4$ and $7$.',
          2: 'You cut the number off instead of rounding it. The next digit is $8$, so the $7$ rounds up.',
          3: 'Rounding keeps the size of a number. $48$ is a thousand times too big: keep the zeros that hold the place value.'}},
      hint: 'The first significant figure is the first digit that is not zero.',
      solution: ['The zeros at the start are not significant. The first two significant figures are $4$ and $7$: $0.047\\,|\\,86$.', 'The next digit is $8$, so the $7$ rounds up to $8$.', '$0.04786 = 0.048$ (2 s.f.)']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A plank is $82$ cm long, correct to the nearest centimetre. Write down the lower bound of its length.',
      answer: {type: 'number', value: 81.5, unit: 'cm'},
      hint: 'Every length that rounds to $82$ cm counts. How far below $82$ cm can you go?',
      solution: ['The accuracy is $1$ cm, so the true length can be up to half of that, $0.5$ cm, below or above $82$ cm.', 'Lower bound $= 82 - 0.5 = 81.5$ cm']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Write $0.04096$ correct to $3$ significant figures.',
      answer: {type: 'number', value: 0.04096, sf: 3},
      hint: 'Zeros at the start do not count, but a zero between other digits does.',
      solution: ['The first significant figure is the $4$. The $0$ after it is between non-zero digits, so it counts: $0.0409\\,|\\,6$.', 'The next digit is $6$, so the $9$ rounds up, which carries: $409 \\to 410$.', '$0.04096 = 0.0410$ (3 s.f.). The final $0$ is the third significant figure, so it stays.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'By rounding each number to $1$ significant figure, estimate the value of $\\dfrac{39.8 \\times 6.1}{2.02}$.',
      answer: {type: 'number', value: 120},
      hint: 'Round $39.8$, $6.1$ and $2.02$ first, then work out the easier calculation.',
      solution: ['$39.8 \\approx 40, \\quad 6.1 \\approx 6, \\quad 2.02 \\approx 2$', '$\\dfrac{40 \\times 6}{2} = \\dfrac{240}{2} = 120$', 'A calculator gives $120.19\\ldots$, so the estimate is very close.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A volume $V$ is $250$ ml, correct to the nearest $10$ ml. Which inequality shows the possible values of $V$?',
      answer: {type: 'mcq', choices: ['$245 \\le V < 255$', '$245 < V \\le 255$', '$240 \\le V < 260$', '$249.5 \\le V < 250.5$'], correct: 0,
        why: {1: 'The signs are the wrong way round: $245$ rounds up to $250$, so it is included ($\\le$); $255$ rounds up to $260$, so it is not ($<$).',
          2: 'Go half of $10$ ml either side, not a whole $10$ ml: $242$ ml rounds to $240$ ml, not $250$ ml.',
          3: 'Those are the bounds for the nearest $1$ ml. Here the accuracy is $10$ ml, so go $5$ ml either side.'}},
      hint: 'Halve the accuracy, then go that far below and above $250$ ml. Which end is included?',
      solution: ['Half of $10$ ml is $5$ ml.', 'Lower bound $250 - 5 = 245$ ml; upper bound $250 + 5 = 255$ ml.', '$245 \\le V < 255$: $245$ rounds up to $250$, so it is included; $255$ rounds up to $260$, so it is not.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A minibus can carry $15$ students. How many minibuses are needed to take $128$ students on a trip?',
      answer: {type: 'number', value: 9},
      hint: 'Divide first. Then think about the students who are left over.',
      solution: ['$128 \\div 15 = 8.53\\ldots$', '$8$ minibuses carry only $8 \\times 15 = 120$ students, so $8$ students would be left behind.', 'Round up: $9$ minibuses.']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'Work out $\\dfrac{2.83 \\times 61.4}{0.495}$. Give your answer correct to $3$ significant figures.',
      answer: {type: 'number', value: 2.83 * 61.4 / 0.495, sf: 3},
      hint: 'Do the whole calculation on your calculator and round only at the end. Check it with an estimate.',
      solution: ['$2.83 \\times 61.4 = 173.762$', '$173.762 \\div 0.495 = 351.03\\ldots$', '$= 351$ (3 s.f.)', 'Check: $\\dfrac{3 \\times 60}{0.5} = 360$, which is close.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Which is $3.446$ correct to $1$ decimal place?',
      answer: {type: 'mcq', choices: ['$3.4$', '$3.5$', '$3.45$'], correct: 0,
        why: {1: 'You rounded in two steps: $3.446 \\to 3.45 \\to 3.5$. Round the original number once: the digit after the first decimal place is $4$, so it rounds down.',
          2: 'That has $2$ decimal places. The question asks for $1$.'}},
      hint: 'Look only at the digit straight after the first decimal place, in the original number.',
      solution: ['Keep one decimal place: $3.4\\,|\\,46$.', 'The next digit is $4$, which is less than $5$, so the $4$ stays as it is.', '$3.446 = 3.4$ (1 d.p.). It is below the halfway point $3.45$, so it is nearer $3.4$ than $3.5$.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'By writing each number correct to $1$ significant figure, estimate the value of $\\dfrac{58.3 + 21.6}{0.38}$.',
      answer: {type: 'number', value: 200},
      hint: 'Round each number first. To divide by a decimal, multiply the top and the bottom by $10$.',
      solution: ['$58.3 \\approx 60, \\quad 21.6 \\approx 20, \\quad 0.38 \\approx 0.4$', '$\\dfrac{60 + 20}{0.4} = \\dfrac{80}{0.4}$', '$\\dfrac{80}{0.4} = \\dfrac{800}{4} = 200$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'A number $n$ is $400$ when it is written correct to $1$ significant figure. What is the smallest possible value of $n$?',
      answer: {type: 'number', value: 350},
      hint: 'Correct to $1$ significant figure, $400$ means to the nearest what?',
      solution: ['$400$ to $1$ significant figure means $400$ to the nearest $100$.', 'Half of $100$ is $50$, so the smallest possible value is $400 - 50 = 350$.', 'Check: $350$ rounds up to $400$, but anything below $350$ rounds down to $300$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'There were $23\\,000$ people at a football match, correct to the nearest thousand. What is the largest possible number of people at the match?',
      answer: {type: 'mcq', choices: ['$23\\,499$', '$23\\,500$', '$23\\,999$', '$24\\,000$'], correct: 0,
        why: {1: '$23\\,500$ is the upper bound, but $23\\,500$ people would round up to $24\\,000$. People are counted in whole numbers, so the largest is one fewer.',
          2: 'Go only half a thousand above $23\\,000$: $23\\,999$ is nearer $24\\,000$.',
          3: '$24\\,000$ people would be written as $24\\,000$, not $23\\,000$. The number must be less than $23\\,500$.'}},
      hint: 'People are counted in whole numbers. Which whole numbers round to $23\\,000$?',
      solution: ['To the nearest thousand, the number is at least $22\\,500$ and less than $23\\,500$.', '$23\\,500$ itself would round up to $24\\,000$.', 'The number of people is a whole number, so the largest possible is $23\\,499$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A bag of rice has a mass of $5$ kg, correct to the nearest $100$ g. Write down the lower bound of its mass, in kilograms.',
      answer: {type: 'number', value: 4.95, unit: 'kg'},
      hint: 'Write $100$ g in kilograms first, then halve it.',
      solution: ['$100$ g $= 0.1$ kg, and half of $0.1$ kg is $0.05$ kg.', 'Lower bound $= 5 - 0.05 = 4.95$ kg']
    }
  ],

  // ---------------------------------------
  generators: [
    {
      // Round a decimal to 1, 2 or 3 decimal places, sometimes with a carry (3.96 → 4.0)
      id: 'g-round-dp', level: 1,
      make(r) {
        const d = r.pick([1, 1, 2, 2, 3]);
        const k = d + r.int(1, 2);
        const whole = r.pick([r.int(0, 9), r.int(1, 30), r.int(10, 999)]);
        const D = Array.from({length: k}, () => r.int(0, 9));
        if (r.chance(0.25)) { D[d - 1] = 9; D[d] = r.int(5, 9); }
        if (D[k - 1] === 0) D[k - 1] = r.int(1, 9);
        if (k === d + 1 && D[d] === 5) D[d] = r.pick([4, 6]); // no bare half-way case at level 1
        const s = `${whole}.${D.join('')}`, x = Number(s), ans = fixed(x, d);
        const ctx = r.pick(DP_ASK.filter(c => c.ok(whole, d)));
        const u = ctx.unit ? ` ${ctx.unit}` : '';
        return {
          level: 1, calc: false,
          prompt: ctx.ask(s, dpW(d)),
          answer: {type: 'number', value: x, dp: d, ...(ctx.unit ? {unit: ctx.unit} : {})},
          hint: `Keep ${dpW(d)}, then look at the digit straight after the last one you keep.`,
          solution: [`Keep ${dpW(d)}: $${cut(s, s.indexOf('.') + 1 + d)}$.`,
            nextLine(D[d - 1], D[d], `the $${D[d - 1]}$ and the digits before it`),
            `$${s} = ${ans}$${u} (${d} d.p.)${ans.endsWith('0') ? `. Keep the final $0$: it is one of the ${d} decimal place${d === 1 ? '' : 's'}.` : ''}`]
        };
      }
    },
    {
      // Round a whole number to the nearest 10, 100 or 1000
      id: 'g-round-place', level: 1,
      make(r) {
        const p = r.pick([1, 2, 2, 3, 3]), pl = PLACES[p];
        const L = Math.min(6, p + r.int(1, 3));
        const D = [r.int(1, 9), ...Array.from({length: L - 1}, () => r.int(0, 9))];
        if (r.chance(0.2)) { D[L - 1 - p] = 9; D[L - p] = r.int(5, 9); }
        if (D.slice(L - p).every(v => v === 0)) D[L - 1] = r.int(1, 9);
        const s = D.join(''), keep = D[L - 1 - p], next = D[L - p];
        const x = Number(s), X = tex.num(x), ans = tex.num(roundTo(x, -p));
        const ask = r.pick([{t: `Round $${X}$ to the nearest ${pl.name}.`}, {t: `Write $${X}$ correct to the nearest ${pl.name}.`},
          {t: `A pilot flew $${X}$ km last year. Write this distance correct to the nearest $${10 ** p}$ km.`, unit: 'km'},
          ...(p >= 2 && x >= 1000 ? [{t: `There were $${X}$ people at a football match. Write this number correct to the nearest ${pl.name}.`}] : [])]);
        return {
          level: 1, calc: false,
          prompt: ask.t,
          answer: {type: 'number', value: x, dp: -p, ...(ask.unit ? {unit: ask.unit} : {})},
          hint: `Find the ${pl.digit} digit, then look at the digit straight after it.`,
          solution: [`The ${pl.digit} digit is $${keep}$ and the digit after it is $${next}$: $${cut(s, L - p)}$.`,
            nextLine(keep, next, `the $${keep}$ and the digits before it`),
            `Zeros fill the places after the ${pl.digit} digit, so the number keeps its size: $${X} = ${ans}$ (nearest ${pl.name}).`]
        };
      }
    },
    {
      // Lower and/or upper bound of one measurement rounded to the nearest 1, 10, 100, 0.1 or 0.01
      id: 'g-bound-one', level: 1,
      make(r) {
        const M = r.pick(MEASURES), u = r.pick(M.us);
        const x = roundTo(u * r.int(Math.ceil(M.range[0] / u), Math.floor(M.range[1] / u)), 6);
        const xs = shownAs(x, u), h = roundTo(u / 2, 6), lo = roundTo(x - h, 6), hi = roundTo(x + h, 6);
        const which = r.pick(['lower', 'upper', 'lower', 'upper', 'both']);
        const U = M.unit;
        const answer = which === 'both'
          ? {type: 'set', values: [lo, hi], var: null, ...(Math.max(sfCount(lo), sfCount(hi)) > 4 ? {tol: 1e-6} : {})}
          : exact(which === 'lower' ? lo : hi, U);
        return {
          level: 1, calc: false,
          prompt: `${M.say(xs)}, ${accWords(u, M)}. Write down ${which === 'both' ? `the lower bound and the upper bound of ${M.of}` : `the ${which} bound of ${M.of}`}.`,
          answer,
          hint: which === 'both' ? `Halve the accuracy, then go that far below and above $${xs}$ ${U}.`
            : `Every value that rounds to $${xs}$ ${U} counts. How far ${which === 'lower' ? 'below' : 'above'} $${xs}$ ${U} can you go?`,
          solution: [`The accuracy is $${n(u)}$ ${U}, so the true value can be up to half of that, $${n(h)}$ ${U}, below or above $${xs}$ ${U}.`,
            ...(which !== 'upper' ? [`Lower bound $= ${xs} - ${n(h)} = ${n(lo)}$ ${U}`] : []),
            ...(which !== 'lower' ? [`Upper bound $= ${xs} + ${n(h)} = ${n(hi)}$ ${U}`] : []),
            `So $${n(lo)} \\le ${M.v} < ${n(hi)}$.`]
        };
      }
    },
    {
      // Round to 1, 2 or 3 significant figures: big whole numbers, small decimals (leading zeros), in between
      id: 'g-round-sf', level: 2,
      make(r) {
        const k = r.pick([1, 2, 2, 3, 3]);
        const kind = r.pick(['big', 'big', 'small', 'small', 'mid']);
        const T = kind === 'big' ? r.int(Math.max(4, k + 1), 6) : k + r.int(1, 2);
        const D = [r.int(1, 9), ...Array.from({length: T - 1}, () => r.int(0, 9))];
        if (k >= 2 && r.chance(0.3)) D[1] = 0;
        if (r.chance(0.2)) { D[k - 1] = 9; D[k] = r.int(5, 9); }
        if (kind !== 'big' && D[T - 1] === 0) D[T - 1] = r.int(1, 9);
        if (D.slice(k).every(v => v === 0)) D[T - 1] = r.int(1, 9);
        let s;
        if (kind === 'big') s = D.join('');
        else if (kind === 'small') s = `0.${'0'.repeat(r.int(1, 3))}${D.join('')}`;
        else { const i = r.int(1, Math.min(2, T - 1)); s = `${D.slice(0, i).join('')}.${D.slice(i).join('')}`; }
        const x = Number(s), X = kind === 'big' ? tex.num(x) : s, ans = sfStr(x, k);
        // position just after the k-th significant digit in s
        let at = s.search(/[1-9]/);
        for (let c = 0; c < k; at++) if (s[at] !== '.') c++;
        const zero = k >= 2 && D[1] === 0;
        const ask = r.pick(SF_ASK[kind]);
        return {
          level: 2, calc: false,
          prompt: `${ask(X)} ${sfW(k)}.`,
          answer: {type: 'number', value: x, sf: k, ...(ask(X).includes('sand') ? {unit: 'g'} : {})},
          hint: kind === 'small' ? 'Zeros at the start are not significant: start counting at the first non-zero digit.'
            : kind === 'big' ? 'Count from the first digit, round, then fill the places up to the units with zeros.'
              : 'Count from the first non-zero digit. The decimal point is not a figure.',
          solution: [
            kind === 'small' ? `The zeros at the start only show place value, so the first significant figure is the $${D[0]}$.`
              : `The first significant figure is the first digit, $${D[0]}$.`,
            `Keep ${sfW(k)}: $${cut(s, at)}$.${zero ? ` The $0$ after the $${D[0]}$ counts as a significant figure.` : ''}`,
            nextLine(D[k - 1], D[k]),
            kind === 'big' ? `Zeros fill the places up to the units, so the number keeps its size: $${X} = ${ans}$ (${k} s.f.)`
              : `$${s} = ${ans}$ (${k} s.f.)${ans.includes('.') && ans.endsWith('0') ? '. The final $0$ is significant, so it stays.'
                : !ans.includes('.') && ans.endsWith('0') ? '. The $0$ holds the units place.' : ''}`
          ]
        };
      }
    },
    {
      // Estimate a × b, (a × b) ÷ c, a ÷ (b × c) or (a + b) ÷ c by rounding to 1 s.f.
      id: 'g-estimate', level: 2,
      make(r) {
        const BIG = [20, 30, 40, 50, 60, 70, 80, 90, 200, 300, 400, 500, 600, 700, 800];
        const SMALL = [2, 3, 4, 5, 6, 7, 8, 9], DEC = [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8];
        let form = r.pick(['prod', 'frac', 'frac', 'over', 'sum']), A, B, C, E, ok = false;
        for (let t = 0; t < 200 && !ok; t++) {
          C = undefined;
          if (form === 'prod') { A = r.pick([...SMALL, 20, 30, 40, 50]); B = r.pick([...BIG, ...DEC]); E = A * B; }
          else if (form === 'frac') { A = r.pick(BIG); B = r.pick([...SMALL, ...DEC]); C = r.pick([2, 3, 4, 5, 6, 8, 0.2, 0.5]); E = A * B / C; }
          else if (form === 'over') { A = r.pick(BIG); B = r.pick([2, 3, 4, 5, 10, 20]); C = r.pick([...SMALL, ...DEC]); E = A / (B * C); }
          else { A = r.pick([20, 30, 40, 50, 60, 70, 80]); B = r.pick([...SMALL, 20, 30, 40]); C = r.pick([2, 3, 4, 5, 0.2, 0.4, 0.5]); E = (A + B) / C; }
          E = roundTo(E, 9);
          ok = Number.isInteger(E) && E >= 2 && E <= 10000;
        }
        if (!ok) { form = 'frac'; A = 40; B = 6; C = 2; E = 120; }
        const a = near(r, A), b = near(r, B), c = C === undefined ? undefined : near(r, C);
        const top = form === 'sum' ? A + B : form === 'over' ? A : A * B;
        const V = form === 'prod' ? a * b : form === 'frac' ? a * b / c : form === 'over' ? a / (b * c) : (a + b) / c;
        const shape = (p, q, w) => (form === 'prod' ? `${p} \\times ${q}` : form === 'frac' ? `\\dfrac{${p} \\times ${q}}{${w}}`
          : form === 'over' ? `\\dfrac{${p}}{${q} \\times ${w}}` : `\\dfrac{${p} + ${q}}{${w}}`);
        const e = shape(n(a), n(b), c === undefined ? '' : n(c));
        const bottom = form === 'over' ? B * C : C;
        const steps = form === 'prod' ? `${n(A)} \\times ${n(B)} = ${n(E)}`
          : `${shape(n(A), n(B), n(C))} = \\dfrac{${n(top)}}{${n(bottom)}}${bottom < 1 ? ` = \\dfrac{${n(top * 10)}}{${n(bottom * 10)}}` : ''} = ${n(E)}`;
        const asks = [`By rounding each number to $1$ significant figure, estimate the value of $${e}$.`,
          `Estimate the value of $${e}$ by writing each number correct to $1$ significant figure.`,
          `Without a calculator, estimate $${e}$. Round each number to $1$ significant figure and show the rounded numbers.`];
        return {
          level: 2, calc: false,
          prompt: r.pick(asks),
          answer: {type: 'number', value: E},
          hint: `Round every number to $1$ significant figure first. What is left can be done without a calculator.${bottom < 1 ? ' To divide by a decimal, multiply the top and the bottom by $10$.' : ''}`,
          solution: [`Round each number: $${n(a)} \\approx ${n(A)}, \\quad ${n(b)} \\approx ${n(B)}${c === undefined ? '' : `, \\quad ${n(c)} \\approx ${n(C)}`}$`,
            `$${steps}$`,
            `A calculator gives $${sfStr(V, 3)}$ (3 s.f.), the same size as the estimate.`]
        };
      }
    },
    {
      // Rounding an answer to suit the context: buses round up, full boxes round down, money to the nearest cent
      id: 'g-context-round', level: 2,
      make(r) {
        const kind = r.pick(['bus', 'bus', 'boxes', 'boxes', 'share']);
        if (kind === 'bus') {
          const coach = r.chance(0.5), cap = coach ? r.pick([45, 49, 52, 57]) : r.pick([12, 14, 15, 16]);
          let N = coach ? r.int(100, 480) : r.int(40, 150);
          if (N % cap === 0) N++;
          const q = Math.floor(N / cap), veh = coach ? 'coach' : 'minibus', vehs = coach ? 'coaches' : 'minibuses';
          const who = r.pick(['students', 'fans', 'passengers']);
          return {
            level: 2, calc: false,
            prompt: `A ${veh} can carry $${cap}$ ${who}. How many ${vehs} are needed to take $${N}$ ${who} on a trip?`,
            answer: {type: 'number', value: q + 1},
            hint: `Divide first. Then think about the ${who} who are left over.`,
            solution: [`$${N} \\div ${cap} = ${disp(N / cap)}$`,
              `$${q}$ ${vehs} carry only $${q} \\times ${cap} = ${q * cap}$ ${who}, so $${N - q * cap}$ would be left behind.`,
              `Round up: $${q + 1}$ ${vehs}.`]
          };
        }
        if (kind === 'boxes') {
          const P = r.pick([
            {b: [6, 12], t: (N, b) => `A farmer packs $${N}$ eggs into boxes that hold $${b}$ eggs each. How many boxes can she fill completely?`, box: 'boxes', item: 'eggs'},
            {b: [4, 6], t: (N, b) => `A baker puts $${N}$ cakes into boxes of $${b}$. How many full boxes can he make?`, box: 'boxes', item: 'cakes'},
            {b: [24], t: (N, b) => `A shop packs $${N}$ cans of drink into trays of $${b}$. How many full trays can it make?`, box: 'trays', item: 'cans'}]);
          const b = r.pick(P.b);
          let N = r.int(50, 400);
          if (N % b === 0) N++;
          const q = Math.floor(N / b);
          return {
            level: 2, calc: false,
            prompt: P.t(N, b),
            answer: {type: 'number', value: q},
            hint: `Divide first. Does a part-filled one count?`,
            solution: [`$${N} \\div ${b} = ${disp(N / b)}$`, `Only full ${P.box} count, so round down: $${q}$ ${P.box}, with $${N - q * b}$ ${P.item} left over.`]
          };
        }
        const T = r.pick([10, 20, 25, 40, 50, 80, 100]), m = r.pick([3, 6, 7, 9, 11]);
        return {
          level: 2, calc: false,
          prompt: `A bill of \\$${T} is shared equally between $${m}$ friends. How much should each friend pay? Give your answer correct to the nearest cent.`,
          answer: {type: 'number', value: T / m, dp: 2},
          hint: 'Divide, then round to $2$ decimal places: one cent is $0.01$ dollars.',
          solution: [`$${T} \\div ${m} = ${(Math.floor(roundTo(T / m * 10000, 6)) / 10000).toFixed(4)}\\ldots$`, `The nearest cent is $2$ decimal places: \\$${fixed(T / m, 2)}`]
        };
      }
    },
    {
      // Bounds read backwards: from significant figures, for whole-number counts, and across units (g → kg)
      id: 'g-bounds-reverse', level: 3,
      make(r) {
        const kind = r.pick(['sf', 'sf', 'count', 'unit', 'unit']);
        const which = r.pick(['lower', 'upper']);
        if (kind === 'sf') {
          const k = r.pick([1, 1, 2]);
          const lead = k === 1 ? r.int(2, 9) : r.int(2, 9) * 10 + r.int(1, 9);
          const e = r.pick(k === 1 ? [-2, -1, 1, 2, 3] : [-3, -2, -1, 0, 1]);
          const X = roundTo(lead * 10 ** e, 9), u = roundTo(10 ** e, 9), h = roundTo(u / 2, 9);
          const B = roundTo(which === 'lower' ? X - h : X + h, 9);
          const prompt = which === 'lower' && r.chance(0.5)
            ? `When a number $x$ is rounded to ${sfW(k)}, the answer is $${n(X)}$. What is the smallest possible value of $x$?`
            : `A number $n$ is written correct to ${sfW(k)} as $${n(X)}$. Write down the ${which} bound of $n$.`;
          return {
            level: 3, calc: false,
            prompt,
            answer: exact(B),
            hint: `For $${n(X)}$, what does ${sfW(k)} mean: correct to the nearest what?`,
            solution: [`$${n(X)}$ correct to ${sfW(k)} means correct to the nearest $${n(u)}$.`, `Half of $${n(u)}$ is $${n(h)}$.`,
              `${which === 'lower' ? 'Lower' : 'Upper'} bound $= ${n(X)} ${which === 'lower' ? '-' : '+'} ${n(h)} = ${n(B)}$`]
          };
        }
        if (kind === 'count') {
          const C = r.pick(COUNTS), u = r.pick(C.us);
          const N = u * r.int(Math.ceil(C.range[0] / u), Math.floor(C.range[1] / u));
          const lo = N - u / 2, top = N + u / 2;
          const big = which === 'upper';
          return {
            level: 3, calc: false,
            prompt: `${C.say(n(N))}, correct to the nearest ${PLACE_WORD[u]}. What is the ${big ? 'largest' : 'smallest'} possible number of ${C.what}?`,
            answer: exact(big ? top - 1 : lo),
            hint: `The number is a whole number. Which whole numbers round to $${n(N)}$?`,
            solution: [`To the nearest ${PLACE_WORD[u]}, the number is at least $${n(lo)}$ and less than $${n(top)}$.`,
              big ? `$${n(top)}$ would round up to $${n(N + u)}$, and the number is a whole number, so the largest possible is $${n(top - 1)}$.`
                : `$${n(lo)}$ rounds up to $${n(N)}$, so the smallest possible number is $${n(lo)}$.`]
          };
        }
        const C = r.pick(CONVERTS), [a, au, u] = r.pick(C.accs);
        const X = roundTo(u * r.int(Math.ceil(C.range[0] / u), Math.floor(C.range[1] / u)), 6), h = roundTo(u / 2, 6);
        const B = roundTo(which === 'lower' ? X - h : X + h, 6);
        const acc = a === 1 ? 'to the nearest centimetre' : `correct to the nearest $${a}$ ${au}`;
        return {
          level: 3, calc: false,
          prompt: `${C.say(n(X))}, ${acc}. Write down the ${which} bound of ${C.of}, in ${C.Uw}.`,
          answer: exact(B, C.U),
          hint: 'Write the accuracy in the same unit as the measurement first, then halve it.',
          solution: [`$${a}$ ${au} $= ${n(u)}$ ${C.U}, and half of $${n(u)}$ ${C.U} is $${n(h)}$ ${C.U}.`,
            `${which === 'lower' ? 'Lower' : 'Upper'} bound $= ${n(X)} ${which === 'lower' ? '-' : '+'} ${n(h)} = ${n(B)}$ ${C.U}`]
        };
      }
    },
    {
      // Exam-style estimates: square roots, money and average speed in context
      id: 'g-estimate-exam', level: 3,
      make(r) {
        const kind = r.pick(['root', 'root', 'cost', 'speed']);
        const pickUntil = (f, fallback) => { for (let t = 0; t < 200; t++) { const v = f(); if (v) return v; } return fallback; };
        if (kind === 'root') {
          const S = pickUntil(() => {
            const A = r.pick([3, 4, 5, 6, 7, 8, 9, 20, 30, 40, 50, 60, 70, 80]), B = r.pick([20, 30, 40, 50, 60, 70, 80, 90, 0.2, 0.4, 0.5, 0.6, 0.8]);
            const [C, root] = r.pick([[4, 2], [9, 3], [400, 20], [900, 30], [0.04, 0.2], [0.09, 0.3]]);
            const E = roundTo(A * B / root, 9);
            return Number.isInteger(E) && E >= 2 && E <= 5000 ? {A, B, C, root, E} : null;
          }, {A: 6, B: 20, C: 4, root: 2, E: 60});
          const a = near(r, S.A), b = near(r, S.B), c = near(r, S.C);
          const e = `\\dfrac{${n(a)} \\times ${n(b)}}{\\sqrt{${n(c)}}}`;
          return {
            level: 3, calc: false,
            prompt: `By writing each number correct to $1$ significant figure, estimate the value of $${e}$.`,
            answer: {type: 'number', value: S.E},
            hint: 'Round each number inside the root first (to $1$ s.f.), then take the square root: it is one you know.',
            solution: [`$${n(a)} \\approx ${n(S.A)}, \\quad ${n(b)} \\approx ${n(S.B)}, \\quad ${n(c)} \\approx ${n(S.C)}$`, `$\\sqrt{${n(S.C)}} = ${n(S.root)}$`,
              `$\\dfrac{${n(S.A)} \\times ${n(S.B)}}{${n(S.root)}} = \\dfrac{${n(S.A * S.B)}}{${n(S.root)}} = ${n(S.E)}$`]
          };
        }
        if (kind === 'cost') {
          const P = r.pick([2, 3, 4, 5, 6, 7, 8]), Q = r.pick([20, 30, 40, 50, 60, 70, 80]);
          const p = near(r, P, 0.01), q = near(r, Q);
          const ctx = r.pick([
            `Petrol costs \\$${p.toFixed(2)} per litre. Sam buys $${n(q)}$ litres.`,
            `Cheese costs \\$${p.toFixed(2)} per kilogram. A café buys $${n(q)}$ kg.`,
            `Fabric costs \\$${p.toFixed(2)} per metre. Aisha buys $${n(q)}$ m.`]);
          return {
            level: 3, calc: false,
            prompt: `${ctx} By rounding each number to $1$ significant figure, estimate the total cost, in dollars.`,
            answer: {type: 'number', value: P * Q},
            hint: 'Round the price and the amount first, then multiply.',
            solution: [`\\$${p.toFixed(2)} $\\approx$ \\$${P} and $${n(q)} \\approx ${Q}$`, `$${P} \\times ${Q} = ${P * Q}$`, `The total cost is about \\$${P * Q}. (A calculator gives \\$${(roundTo(p * q, 2)).toFixed(2)}.)`]
          };
        }
        const S = pickUntil(() => {
          const D = r.pick([200, 300, 400, 500, 600, 800, 900]), T = r.pick([2, 3, 4, 5, 6]);
          return Number.isInteger(D / T) ? {D, T} : null;
        }, {D: 300, T: 3});
        const d = near(r, S.D, 1), t = near(r, S.T, 0.1);
        return {
          level: 3, calc: false,
          prompt: `A train travels $${n(d)}$ km in $${n(t)}$ hours. By rounding each number to $1$ significant figure, estimate its average speed in km/h.`,
          answer: {type: 'number', value: S.D / S.T, unit: 'km/h'},
          hint: 'Average speed = distance ÷ time. Round both numbers first.',
          solution: [`$${n(d)} \\approx ${S.D}$ km and $${n(t)} \\approx ${S.T}$ hours`, `Speed $\\approx ${S.D} \\div ${S.T} = ${S.D / S.T}$ km/h`]
        };
      }
    }
  ],

  // ---------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Why round?',
        layout: 'figure',
        figure: {view: [-1.2, 11.2, -1.1, 2.4], equal: true},
        beats: [
          {say: 'Forty nine thousand, eight hundred and twelve fans came to a match. The headline said fifty thousand. That\'s rounding.',
            do: [{title: 'Rounding, estimation and bounds'}, {draw: numLine(0, [[0, '49\\,000'], [5, '49\\,500'], [10, '50\\,000']], 1)},
              {draw: {point: [8.12, 0], color: 'yellow', label: '$49\\,812$', anchor: 'n'}}, {math: '49\\,812 \\text{ fans} \\approx 50\\,000'}]},
          {say: 'It\'s between forty nine thousand and fifty thousand, but much nearer fifty thousand, so it rounds up.',
            do: [{draw: [{seg: [[0, 1.2], [8.1, 1.2]], color: 'muted', label: '$812$ away', anchor: 'n'},
              {seg: [[8.14, 1.2], [10, 1.2]], id: 'near', color: 'green', label: '$188$ away', anchor: 'n'}]}, {highlight: 'near'}]},
          {say: 'Halfway is forty nine thousand, five hundred. From halfway up, round up. Below it, round down.',
            do: [{draw: [{seg: [[5, -0.2], [5, 1.85]], color: 'pink', dashed: true}, {label: [5, 1.9], text: 'halfway', anchor: 'n', color: 'pink'}]},
              {math: '\\text{halfway} = 49\\,500', note: 'from halfway up, round up'}]},
          {say: 'Or just look at the next digit along. Five or more rounds up.',
            do: [{math: '49\\,|\\,\\cpink{8}12: \\quad 8 \\ge 5, \\text{ so round up}', note: 'nearest thousand'}]}
        ]
      },
      {
        chapter: 'Decimal places',
        layout: 'board',
        beats: [
          {say: 'Round twelve point three eight six to two decimal places. Keep two digits after the point; the next digit decides.',
            do: [{title: 'Decimal places'}, {math: '12.386 \\text{ to 2 d.p.}'}, {math: '12.38\\,|\\,\\cpink{6}', note: 'the next digit decides'}]},
          {say: 'It\'s a six, five or more, so the eight rounds up: twelve point three nine.',
            do: [{math: '12.386 = 12.39 \\text{ (2 d.p.)}', id: 'a1', note: '$6 \\ge 5$: round up'}, {box: 'a1'}]},
          {say: 'Three point nine six to one decimal place: the nine rounds up, so carry. Four point nought: keep the zero.',
            do: [{math: '3.9\\,|\\,\\cpink{6} \\to 4.0 \\text{ (1 d.p.)}', id: 'a2', note: 'keep the zero'}, {box: 'a2'}]},
          {say: 'Five thousand seven hundred and sixty four, to the nearest thousand, is six thousand. Zeros hold the places.',
            do: [{math: '5\\,|\\,\\cpink{7}64 \\to 6000', id: 'a3', note: 'nearest thousand: zeros hold the places'}, {box: 'a3'}]},
          {say: 'Your turn. Round seven point nought four four nine to two decimal places.',
            do: [{clear: 'board'}, {math: '7.0449'}, {try: 'Round $7.0449$ to $2$ decimal places.', seconds: 6}]},
          {say: 'The next digit is four, less than five, so nothing changes: seven point nought four.',
            do: [{answer: '$7.04\\,|\\,\\cpink{4}9 \\to 7.04$ (2 d.p.)'}]}
        ]
      },
      {
        chapter: 'Significant figures',
        layout: 'figure',
        figure: {view: [-0.6, 10.6, -1.1, 2.8], equal: true},
        beats: [
          {say: 'Significant figures start at the first digit that isn\'t zero. Here, the front zeros only hold place value.',
            do: [{title: 'Significant figures'}, {draw: T1.items}, {math: '0.004786', note: 'front zeros hold place value'}]},
          {say: 'So four is the first significant figure. For two, keep four and seven; the eight rounds the seven up.',
            do: [{draw: sfNums(T1, [4, 5, 6, 7])}, {draw: cutAt(T1, 5, 6)}, {math: '0.0047\\,|\\,\\cpink{8}6'}]},
          {say: 'Nought point nought nought four eight. The front zeros stay, so the size is right.',
            do: [{draw: T1R.items}, {math: '0.004786 = 0.0048 \\text{ (2 s.f.)}'}]},
          {say: 'Thirty four thousand, five hundred and sixty seven, to two significant figures, is thirty five thousand.',
            do: [{clear: 'figure'}, {draw: [...T2.items, ...sfNums(T2, [0, 1]), ...cutAt(T2, 1, 2)]}, {draw: T2R.items},
              {math: '34\\,567 = 35\\,000 \\text{ (2 s.f.)}', note: 'zeros fill the places'}]},
          {say: 'Zeros between other digits do count. Here, that zero is the second significant figure.',
            do: [{clear: 'figure'}, {draw: [...T3.items, ...sfNums(T3, [3, 4, 5, 6])]}, {math: '0.04096 \\text{ to 3 s.f.}', note: 'the zero after the $4$ counts'}]},
          {say: 'To three significant figures, the six rounds the nine up and carries: nought point nought four one nought.',
            do: [{draw: cutAt(T3, 5, 6)}, {draw: T3R.items}, {math: '0.0409\\,|\\,\\cpink{6} \\to 0.0410 \\text{ (3 s.f.)}'}]}
        ]
      },
      {
        chapter: 'Estimating',
        layout: 'split',
        figure: {view: [-0.8, 10.8, 0.1, 8.9], equal: true},
        beats: [
          {say: 'To estimate, round every number to one significant figure. Forty one point three is much nearer forty than fifty.',
            do: [{title: 'Estimating'}, {math: '\\dfrac{41.3}{9.79 \\times 0.765}'},
              {draw: [...estLine(7.8, ['40', '45', '50'], 1.3, '41.3'), {seg: [[1.3, 7.8], [0.15, 7.8]], arrow: true, color: 'green'}, ring(0, 7.8)]},
              {math: '41.3 \\approx 40', id: 'r'}]},
          {say: 'Nine point seven nine is nearer ten than nine.',
            do: [{draw: [...estLine(4.6, ['9', '9.5', '10'], 7.9, '9.79'), {seg: [[7.9, 4.6], [9.85, 4.6]], arrow: true, color: 'green'}, ring(10, 4.6)]},
              {replace: 'r', math: '41.3 \\approx 40 \\quad 9.79 \\approx 10'}]},
          {say: 'In nought point seven six five, the seven comes first. It\'s past halfway, so it rounds to nought point eight.',
            do: [{draw: [...estLine(1.4, ['0.7', '0.75', '0.8'], 6.5, '0.765'), {seg: [[6.5, 1.4], [9.85, 1.4]], arrow: true, color: 'green'}, ring(10, 1.4)]},
              {replace: 'r', math: '41.3 \\approx 40 \\quad 9.79 \\approx 10 \\quad 0.765 \\approx 0.8'}]},
          {say: 'Ten times nought point eight is eight. Forty divided by eight is five.',
            do: [{math: '\\dfrac{40}{10 \\times 0.8} = \\dfrac{40}{8}'}, {math: '= 5', id: 'e'}, {box: 'e'}]},
          {say: 'A calculator gives five point five one. Close to five, so it\'s sensible.',
            do: [{math: '\\text{calculator: } 5.51\\ldots', note: 'close to $5$: sensible'}]},
          {say: 'Your turn. Estimate thirty nine point eight times six point one, divided by two point nought two.',
            do: [{clear: 'all'},
              {draw: [...estLine(7.8, ['30', '35', '40'], 9.8, '39.8'), ...estLine(4.6, ['6', '6.5', '7'], 1, '6.1'), ...estLine(1.4, ['2', '2.5', '3'], 0.2, '2.02', 'ne')]},
              {math: '\\dfrac{39.8 \\times 6.1}{2.02}'}, {try: 'Estimate this by rounding each number to $1$ s.f.', seconds: 6}]},
          {say: 'Forty times six is two hundred and forty. Divided by two, that\'s one hundred and twenty.',
            do: [{draw: [ring(10, 7.8), ring(0, 4.6), ring(0, 1.4)]}, {answer: '$\\dfrac{40 \\times 6}{2} = \\dfrac{240}{2} = 120$'}]}
        ]
      },
      {
        chapter: 'Bounds',
        layout: 'figure',
        figure: {view: [-1.2, 11.2, -1.1, 1.9], equal: true},
        beats: [
          {say: 'Measurements are rounded too. A plank is eighty two centimetres, to the nearest centimetre. How long could it be?',
            do: [{title: 'Limits of accuracy'}, {draw: [...numLine(0, PLANK, 0.5), {point: [5, 0], color: 'white'}]},
              {math: 'L = 82 \\text{ cm, to the nearest cm}'}]},
          {say: 'Anything from eighty one point five up to eighty two point five rounds to eighty two: half a centimetre either side.',
            do: [{draw: band(2.5, 7.5, 0.55, 'bd')}, {math: '81.5 \\le L < 82.5', note: 'half a cm either side'}]},
          {say: 'Eighty one point five is the lower bound. Eighty two point five is the upper bound.',
            do: [{draw: [{label: [2.5, 0.85], text: 'lower bound', anchor: 'n', color: 'blue'}, {label: [7.5, 0.85], text: 'upper bound', anchor: 'n', color: 'orange'}]},
              {math: '\\cblue{\\text{lower bound } 81.5} \\qquad \\corange{\\text{upper bound } 82.5}'}]},
          {say: 'Why less than? Eighty two point five would round up to eighty three.',
            do: [{highlight: 'bdo'}, {math: '82.5 \\to 83, \\text{ so } L < 82.5', note: 'never quite reached'}]},
          {say: 'Your turn. A mass is three point six kilograms, to one decimal place. Write down its bounds.',
            do: [{clear: 'figure'}, {draw: [...numLine(0, [[0, '3.5'], [2.5, '3.55'], [5, '3.6'], [7.5, '3.65'], [10, '3.7']], 0.5), {point: [5, 0], color: 'white'}]},
              {math: 'm = 3.6 \\text{ kg, to 1 d.p.}'}, {try: 'Write down the lower and upper bounds of $m$.', seconds: 6}]},
          {say: 'Half of nought point one is nought point nought five: three point five five up to three point six five.',
            do: [{draw: band(2.5, 7.5, 0.55, 'bm')}, {answer: '$3.55 \\le m < 3.65$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.8, 10.8, -0.6, 7.6], equal: true},
        beats: [
          {say: 'Exam style. A car is four point three metres, to the nearest ten centimetres. Will it always fit a garage four point three six metres long?',
            do: [{title: 'Exam-style'}, {text: 'Car: $4.3$ m, to the nearest $10$ cm.'}, {draw: CAR},
              {text: 'Garage: $4.36$ m. Will it always fit?', tone: 'accent'}]},
          {say: 'Work in metres. Ten centimetres is nought point one metres; half of that is nought point nought five.',
            do: [{math: '10 \\text{ cm} = 0.1 \\text{ m}'}, {math: '\\tfrac{1}{2} \\times 0.1 = 0.05 \\text{ m}', note: 'half the accuracy'}]},
          {say: 'So the car is at least four point two five metres, but less than four point three five.',
            do: [{draw: [...numLine(0.6, [[0, '4.2'], [2.5, '4.25'], [5, '4.3'], [7.5, '4.35'], [10, '4.4']], 0.5), ...band(2.5, 7.5, 1.15, 'cb')]},
              {math: '4.25 \\le L < 4.35'}]},
          {say: 'Even the longest possible car is shorter than the garage.',
            do: [{draw: [{seg: [[8, 0.3], [8, 2.9]], color: 'pink', dashed: true}, {label: [8.15, 2.7], text: 'garage $4.36$', anchor: 'ne', color: 'pink'}]},
              {math: '4.35 < 4.36', note: 'longest car < garage'}]},
          {say: 'So yes, it always fits. Compare with the bound, not the rounded value.',
            do: [{text: 'Yes: the car always fits.', tone: 'good', id: 'y'}, {box: 'y'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'figure',
        figure: {view: [-1.2, 11.2, -1.1, 2.3], equal: true},
        beats: [
          {say: 'A common mistake: rounding in steps. Round three point four four six to one decimal place.',
            do: [{title: 'Rounding in steps'}, {draw: numLine(0, [[0, '3.4'], [5, '3.45'], [10, '3.5']], 1)}, {math: '3.446 \\text{ to 1 d.p.}'}]},
          {say: 'Some people go to three point four five, then three point five. Wrong.',
            do: [{math: '3.446 \\to 3.45 \\to 3.5', id: 'w', note: 'wrong: rounded twice'}, {strike: 'w'}]},
          {say: 'The number line shows why. Three point four four six is just below halfway, so it\'s nearer three point four.',
            do: [{draw: [{seg: [[5, -0.2], [5, 1.5]], color: 'pink', dashed: true}, {label: [5, 1.55], text: 'halfway', anchor: 'n', color: 'pink'},
              {point: [4.6, 0], color: 'yellow', label: '$3.446$', anchor: 'nw'}]}, {draw: {seg: [[4.6, 0], [0.12, 0]], arrow: true, color: 'green'}}]},
          {say: 'Round the original number once: the next digit is four, so three point four.',
            do: [{math: '3.4\\,|\\,\\cpink{4}6 \\to 3.4 \\text{ (1 d.p.)}', id: 'r'}, {box: 'r'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.8, 10.8, -1.3, 4.9], equal: true},
        beats: [
          {say: 'To recap. Five or more rounds up. Zeros at the front are not significant.',
            do: [{title: 'Recap'}, {list: ['Next digit $5$ or more: round up', 'Zeros at the front are not significant']},
              {draw: [...RECAP_TILES.items, ...sfNums(RECAP_TILES, [4, 5, 6, 7])]}]},
          {say: 'Estimate with one significant figure. For bounds, go half a unit down and half a unit up.',
            do: [{list: ['Estimate: round every number to $1$ s.f.', 'Bounds: half a unit either side']},
              {draw: [...numLine(0, PLANK, 0.5), ...band(2.5, 7.5, 0.55, 'rb')]}, {math: '81.5 \\le L < 82.5', id: 'rl'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
