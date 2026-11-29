// Calculator skills, density and pressure (0580 C1.14, C1.12.2; 0607 C1.13): brackets for fraction bars, roots,
// negatives and standard form; full accuracy until the end; reading money and decimal hours; density, pressure and
// population density. Speed and timetables: `rates-time`; rounding rules: `estimation`; bounds: `combined-bounds`.
import {tex, roundTo, sigfig} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const tidy = x => Number(x.toPrecision(12));   // float noise off: 41.300000000001 → 41.3
const sigs = x => { for (let p = 1; p <= 15; p++) if (Number(x.toPrecision(p)) === tidy(x)) return p; return 15; };
/** What a calculator shows: cut (not rounded) to 7 significant figures, with … when digits were dropped. */
function disp(x) {
  const t = tidy(x);
  if (Number(t.toPrecision(7)) === t) return tex.num(t);
  const e = Math.floor(Math.log10(Math.abs(t)));
  const d = Math.max(0, 6 - e);
  return `${t.toFixed(d + 4).slice(0, -4)}\\ldots`;
}
/** A value rounded as a spec asks, written with its trailing zeros: 6.10, 15.5, 1230. */
const shown = (x, spec) => {
  if (spec.sf) { const v = sigfig(x, spec.sf); return Math.abs(v) >= 10 ** (spec.sf - 1) ? tex.num(v) : v.toPrecision(spec.sf); }
  return roundTo(x, spec.dp).toFixed(spec.dp);
};
const sf3 = x => shown(x, {sf: 3});
const howRound = spec => (spec.sf ? `${spec.sf} significant figures` : `${spec.dp} decimal place${spec.dp === 1 ? '' : 's'}`);
const shortRound = spec => (spec.sf ? `${spec.sf} s.f.` : `${spec.dp} d.p.`);
/** True when x has more figures than the spec keeps, so the question really tests rounding. */
const needsRound = (x, spec) => (spec.sf ? sigs(x) > spec.sf : tidy(roundTo(x, spec.dp)) !== tidy(x));
const cap = s => s[0].toUpperCase() + s.slice(1);
const WORDS = {3: 'Three', 6: 'Six', 7: 'Seven', 9: 'Nine', 11: 'Eleven', 12: 'Twelve'};

/** Every reasonable way to type a duration of h hours and m minutes. */
function accHM(h, m) {
  const out = [`${h} h ${m} min`];
  for (const a of ['h', 'hr', 'hrs', 'hour', 'hours']) {
    for (const b of ['min', 'mins', 'minute', 'minutes', 'm']) out.push(`${h} ${a} ${m} ${b}`, `${h} ${a} and ${m} ${b}`);
  }
  out.push(`${h}:${String(m).padStart(2, '0')}`);
  return [...new Set(out)];
}

/** Oblique cuboid: front w × h, depth d drawn back at 45°, half scale; faces `${id}f`, `${id}t`, `${id}s`. */
function cuboidItems({w, h, d, across, up, depth, mid, color = 'blue', id = 'cb'}) {
  const k = roundTo(d * 0.5 * Math.SQRT1_2, 3), R = x => roundTo(x, 3);
  const items = [
    {poly: [[0, 0], [R(w), 0], [R(w), R(h)], [0, R(h)]], id: `${id}f`, color, fill: true, ...(mid ? {label: mid} : {})},
    {poly: [[0, R(h)], [R(w), R(h)], [R(w + k), R(h + k)], [k, R(h + k)]], id: `${id}t`, color, fill: true},
    {poly: [[R(w), 0], [R(w + k), k], [R(w + k), R(h + k)], [R(w), R(h)]], id: `${id}s`, color, fill: true}
  ];
  if (across) items.push({label: [R(w / 2), 0], text: across, anchor: 's'});
  if (up) items.push({label: [0, R(h / 2)], text: up, anchor: 'w'});
  if (depth) items.push({label: [R(w + k / 2), R(k / 2)], text: depth, anchor: 'se'});
  return {items, k};
}
/** A practice-card cuboid: real lengths l (across), m (back) and n (up), scaled to fit about 5.5 × 2.6. */
function cuboidFigure(l, m, n, labels) {
  const s = Math.min(5.5 / l, 2.6 / n, 7 / m);
  const w = roundTo(l * s, 3), h = roundTo(n * s, 3), d = roundTo(m * s, 3);
  const {items, k} = cuboidItems({w, h, d, ...labels});
  return {view: [-1.9, roundTo(w + k + 2.1, 2), -0.9, roundTo(h + k + 0.4, 2)], equal: true, items};
}

/** Clock sector for a fraction f of an hour, from 12 o'clock clockwise (same corner count for every f). */
const sector = (f, rad = 2.4, n = 30) => [[0, 0], ...Array.from({length: n + 1}, (_, i) => {
  const a = (90 - 360 * f * i / n) * Math.PI / 180;
  return [roundTo(rad * Math.cos(a), 3), roundTo(rad * Math.sin(a), 3)];
})];
/** Where the minutes label of a sector goes: half-way round, part-way out. */
const midLabel = (f, rad = 1.35) => { const a = (90 - 180 * f) * Math.PI / 180; return [roundTo(rad * Math.cos(a), 2), roundTo(rad * Math.sin(a), 2)]; };

const MATERIALS = [
  {name: 'aluminium', d: 2.7}, {name: 'titanium', d: 4.5}, {name: 'steel', d: 7.8}, {name: 'copper', d: 8.9},
  {name: 'brass', d: 8.5}, {name: 'silver', d: 10.5}, {name: 'lead', d: 11.3}, {name: 'gold', d: 19.3},
  {name: 'glass', d: 2.5}, {name: 'ice', d: 0.92}, {name: 'oak', d: 0.75}, {name: 'cork', d: 0.24}
];
const METALS = MATERIALS.slice(0, 8);
const AREAS = [0.2, 0.25, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5];
const PLACES = ['A district', 'An island', 'A county', 'A province', 'A region'];

// Video figures. Calculator screens for the hook (split panel, view 0…7 × 0…7.2):
const SCREEN = (y, who, keys, result, color) => [
  {rect: [[0.2, y], 6.6, 2.6], color: 'muted', fill: true},
  {label: [0.35, y + 2.95], text: who, anchor: 'e', color: 'white'},
  {label: [0.5, y + 1.85], text: keys, anchor: 'e', color: 'white'},
  {label: [6.5, y + 0.6], text: result, anchor: 'w', color}
];
// Blocks for "Keep every digit" (1 unit per cm) and the exam box (4 per metre; height not given).
const BLOCK = cuboidItems({w: 7.3, h: 2.6, d: 4.1, across: '$7.3$ cm', up: '$2.6$ cm', depth: '$4.1$ cm', mid: '$500$ g', id: 'b1'}).items;
const BLOCK2 = cuboidItems({w: 4.1, h: 2.5, d: 3.2, across: '$4.1$ cm', up: '$2.5$ cm', depth: '$3.2$ cm', mid: '$250$ g', color: 'green', id: 'b2'}).items;
const BOX = cuboidItems({w: 4.8, h: 2.4, d: 3.2, across: '$1.2$ m', depth: '$0.8$ m', mid: '$960$ N', id: 'bx'}).items;
const CUBES = [];   // the density grid: eleven more centimetre cubes
for (let row = 0; row < 3; row++) for (let col = 0; col < 4; col++) {
  if (row === 2 && col === 0) continue;
  CUBES.push({rect: [[1.5 * col, 1.5 * row], 1.5, 1.5], color: 'blue', fill: true, label: '$2.7$ g'});
}
const arrows = (xs, color) => xs.map(x => ({vector: [[x, 0], [x, -0.75]], color}));

export default {
  id: 'calculator',
  title: 'Calculator skills, density and pressure',
  unit: 'number',
  tier: 'core',
  requires: ['rates-time'],
  syllabus: {'0580': ['C1.12', 'C1.14', 'E1.12', 'E1.14'], '0607': ['C1.13', 'E1.13']},
  summary: 'Type calculations with the right brackets, keep full accuracy until the end, read the display correctly, and calculate with density, pressure and population density.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'On a calculator paper, many lost marks have nothing to do with the maths: a missing bracket, a number rounded too soon, or a display misread. Fix those habits here, then use them on **compound measures** such as density and pressure, which engineers and geographers use every day.',
    sections: [
      {
        title: 'Brackets: tell the calculator what you mean',
        body: [
          'A calculator follows the order of operations exactly: powers first, then $\\times$ and $\\div$, then $+$ and $-$. It cannot see a fraction bar, so typing $38.4 + 21.7 \\div 5.82 - 1.94$ divides only $21.7$ by $5.82$.',
          'A fraction bar works like two invisible brackets: all of the top, divided by all of the bottom. So $\\dfrac{38.4 + 21.7}{5.82 - 1.94}$ is typed as $(38.4 + 21.7) \\div (5.82 - 1.94)$. Many calculators also have a fraction key that builds the brackets for you.',
          'A square root covers everything under it, so close its bracket after the whole sum: $\\sqrt{3.2^2 + 4.5^2} = \\sqrt{30.49} = 5.52\\ldots$, not $\\sqrt{3.2^2} + 4.5^2 = 23.45$. A negative number that is squared needs brackets too: $(-3)^2 = 9$, but typing $-3^2$ gives $-9$, because the calculator squares first.',
          'Enter standard form with the $\\times 10^x$ key (on some calculators EXP). Each number then stays in one piece: $\\dfrac{6.3 \\times 10^4}{2.1 \\times 10^{-2}} = 3 \\times 10^6$.'
        ],
        formula: '\\dfrac{a + b}{c - d} \\quad\\longrightarrow\\quad (a + b) \\div (c - d)',
        tip: 'Before you press $=$, round each number to $1$ significant figure and estimate. For the fraction above, $\\dfrac{40 + 20}{6 - 2} = 15$: if the display says $40.19$, a bracket is missing.'
      },
      {
        title: 'Keep every digit until the end',
        body: [
          'In a calculation with several steps, do not round one step before you use it in the next: each rounding loses accuracy, and the error is carried forward.',
          'For example, a block of mass $500$ g has volume $77.818$ cm³, so its density is $500 \\div 77.818 \\approx 6.43$ g/cm³. Round the volume to $78$ first and you get $6.41$: wrong.',
          'Use the **Ans** key (or the memory) to carry the full value forward, and write $4$ or $5$ figures in your working. Round only the final answer, as the question asks; when it does not say, Cambridge expects $3$ significant figures.'
        ],
        tip: 'Write the display down with a few extra figures, like $6.4252\\ldots$, then round. It shows your method.'
      },
      {
        title: 'Reading the display',
        body: [
          '**Money** has two decimal places, one for each digit of the cents. A display of $4.8$ for a cost in dollars means \\$4.80, and $16.666\\ldots$ means \\$16.67 to the nearest cent.',
          '**Time:** when a calculator gives a time in hours, the decimal part is a fraction of an hour, and an hour has $60$ minutes, not $100$. So $3.25$ hours is $3$ h $15$ min, because $0.25 \\times 60 = 15$, and $3.35$ hours is $3$ h $21$ min, not $3$ h $35$ min.',
          "Going the other way, enter $2$ hours $30$ minutes as $2.5$ hours, or as $2 + 30 \\div 60$. Many calculators also have a degrees–minutes–seconds key that takes $2^\\circ\\,30'\\,0''$ directly."
        ],
        tip: 'Ask whether the answer makes sense in its context: a number of people is a whole number, and a price is never written as \\$4.8.'
      },
      {
        title: 'Compound measures: density, pressure and population density',
        body: [
          'A **compound measure** combines two measurements, like speed. "Per" means "divided by", so the units tell you the formula.',
          '**Density** is the mass of each cubic centimetre of a material: density $=$ mass $\\div$ volume, in g/cm³ or kg/m³. Aluminium has density $2.7$ g/cm³, so every cubic centimetre of it has a mass of $2.7$ g.',
          '**Pressure** is the force on each square metre: pressure $=$ force $\\div$ area, in N/m² (newtons per square metre, also called pascals, Pa). The same force on a smaller area gives a bigger pressure, which is why a sharp knife cuts.',
          '**Population density** is the number of people per square kilometre: population density $=$ population $\\div$ area.',
          'Each formula rearranges like any rate: mass $=$ density $\\times$ volume, volume $=$ mass $\\div$ density, force $=$ pressure $\\times$ area and area $=$ force $\\div$ pressure. The exam gives the formula; you choose which way round to use it.'
        ],
        formula: '\\text{density} = \\dfrac{\\text{mass}}{\\text{volume}} \\qquad \\text{pressure} = \\dfrac{\\text{force}}{\\text{area}}',
        tip: 'Let the units check your working: g $\\div$ cm³ gives g/cm³, and N $\\div$ N/m² gives m². If the units come out wrong, you have divided the wrong way round.'
      }
    ],
    keyFacts: [
      {label: 'A fraction on a calculator', tex: '\\dfrac{a + b}{c + d} = (a + b) \\div (c + d)'},
      {label: 'Decimal hours to minutes', tex: '\\text{minutes} = \\text{decimal part of the hours} \\times 60'},
      {label: 'Money on the display', tex: '4.8 \\to \\$4.80'},
      {label: 'Density', tex: '\\text{density} = \\dfrac{\\text{mass}}{\\text{volume}}'},
      {label: 'Pressure', tex: '\\text{pressure} = \\dfrac{\\text{force}}{\\text{area}}, \\quad 1\\text{ N/m}^2 = 1\\text{ Pa}'},
      {label: 'Population density', tex: '\\text{population density} = \\dfrac{\\text{population}}{\\text{area}}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A fraction on the calculator',
      level: 1,
      question: 'Use your calculator to work out $\\dfrac{38.4 + 21.7}{5.82 - 1.94}$. Give your answer correct to 3 significant figures.',
      steps: [
        {text: 'The calculator cannot see the fraction bar, so put brackets round the whole top and the whole bottom.', tex: '(38.4 + 21.7) \\div (5.82 - 1.94)'},
        {text: 'Write down the display with a few extra figures, so your rounding can be seen. (The top is $60.1$ and the bottom $3.88$.)', tex: '= 15.489\\,69\\ldots'},
        {text: 'For 3 significant figures, look at the 4th figure. It is $8$, so the $4$ rounds up to $5$.', tex: '\\approx 15.5'},
        {text: 'Sense check: rounding every number to 1 significant figure gives an estimate of $15$, which is close.', tex: '\\dfrac{40 + 20}{6 - 2} = 15 \\quad \\checkmark'}
      ],
      answer: '$15.5$ (3 s.f.)'
    },
    {
      title: 'Density without rounding too soon',
      level: 2,
      question: 'A metal block is a cuboid measuring $7.3$ cm by $4.1$ cm by $2.6$ cm. Its mass is $500$ g. Find the density of the metal, correct to 3 significant figures. [Density $=$ mass $\\div$ volume]',
      steps: [
        {text: 'Density needs the volume first: length $\\times$ width $\\times$ height for a cuboid.', tex: 'V = 7.3 \\times 4.1 \\times 2.6 = 77.818\\text{ cm}^3'},
        {text: 'Do not round the volume. Keep it on the calculator (the Ans key) and divide the mass by it.', tex: 'D = \\dfrac{500}{77.818} = 6.425\\,248\\ldots'},
        {text: 'Round once, at the end. The 4th significant figure is $5$, so the $2$ rounds up.', tex: 'D \\approx 6.43\\text{ g/cm}^3'},
        {text: 'Rounding the volume first would give $500 \\div 78 = 6.41$: wrong in the third figure.'}
      ],
      answer: '$6.43$ g/cm³ (3 s.f.)'
    },
    {
      title: 'Exam-style: pressure both ways round',
      level: 3,
      question: 'A box weighs $960$ N. It rests on the floor on a rectangular face measuring $1.2$ m by $0.8$ m. (a) Find the pressure on the floor. (b) The box is turned onto a smaller face, and the pressure on the floor becomes $2000$ N/m². Find the area of this face. [Pressure $=$ force $\\div$ area]',
      steps: [
        {text: '(a) The force is the weight of the box. The area is the face it rests on: length times width.', tex: 'A = 1.2 \\times 0.8 = 0.96\\text{ m}^2'},
        {text: 'Pressure is force divided by area. Newtons divided by square metres gives N/m², the unit we want.', tex: 'P = \\dfrac{960}{0.96} = 1000\\text{ N/m}^2'},
        {text: '(b) Now the pressure is known and the area is not. Rearrange the formula: area $=$ force $\\div$ pressure.', tex: 'A = \\dfrac{F}{P} = \\dfrac{960}{2000} = 0.48\\text{ m}^2'},
        {text: 'Sense check: the pressure has doubled, so the same force must be on half the area. Half of $0.96$ is $0.48$.', tex: '\\tfrac{1}{2} \\times 0.96 = 0.48 \\quad \\checkmark'}
      ],
      answer: '(a) $1000$ N/m² (b) $0.48$ m²'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Typing a fraction straight in: $\\dfrac{38.4 + 21.7}{5.82 - 1.94}$ as $38.4 + 21.7 \\div 5.82 - 1.94 = 40.19$.',
      right: 'Bracket the whole top and the whole bottom: $(38.4 + 21.7) \\div (5.82 - 1.94) = 15.5$ (3 s.f.).',
      why: 'The calculator divides before it adds and subtracts, so it divides only $21.7$ by $5.82$. An estimate catches it: $\\dfrac{40 + 20}{6 - 2} = 15$, nowhere near $40$.'
    },
    {
      wrong: 'Rounding in the middle: volume $= 77.818 \\approx 78$ cm³, so density $= 500 \\div 78 = 6.41$ g/cm³.',
      right: 'Keep the full volume: $500 \\div 77.818 = 6.4252\\ldots \\approx 6.43$ g/cm³ (3 s.f.).',
      why: 'Rounding $77.818$ up to $78$ makes the volume too big, and the error is carried into the density, enough to change the third figure. Use the Ans key and round once, at the end.'
    },
    {
      wrong: 'Reading $3.35$ hours as $3$ hours $35$ minutes.',
      right: '$0.35$ of an hour is $0.35 \\times 60 = 21$ minutes, so $3.35$ hours $= 3$ h $21$ min.',
      why: 'Decimals count in hundredths, but an hour has $60$ minutes. Test with an easy one: $0.5$ hours is half an hour, which is $30$ minutes, not $50$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: true,
      prompt: 'Use your calculator to work out $\\dfrac{9.4 + 6.2}{1.6 \\times 3}$.',
      answer: {type: 'number', value: 3.25},
      hint: 'Put brackets round the whole top and the whole bottom before you divide.',
      solution: ['Type $(9.4 + 6.2) \\div (1.6 \\times 3)$.', 'Top: $9.4 + 6.2 = 15.6$. Bottom: $1.6 \\times 3 = 4.8$.', '$15.6 \\div 4.8 = 3.25$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Which key sequence works out $\\dfrac{15 + 9}{4 + 2}$ correctly?',
      answer: {type: 'mcq', choices: ['$(15 + 9) \\div (4 + 2)$', '$15 + 9 \\div 4 + 2$', '$(15 + 9) \\div 4 + 2$', '$15 + 9 \\div (4 + 2)$'], correct: 0,
        why: {1: 'Without brackets the calculator divides first: $15 + 2.25 + 2 = 19.25$. The fraction bar groups the whole top and the whole bottom.',
          2: 'The bottom needs brackets too. This divides by $4$ and then adds $2$, giving $8$ instead of $4$.',
          3: 'The top needs brackets too. Only the $9$ is divided, giving $16.5$ instead of $4$.'}},
      hint: 'A fraction bar means "all of the top, divided by all of the bottom".',
      solution: ['The fraction bar groups $15 + 9$ and $4 + 2$, so both need brackets.', '$(15 + 9) \\div (4 + 2) = 24 \\div 6 = 4$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Lee works out a cost in dollars on his calculator. The display shows $4.8$. How should he write the cost?',
      answer: {type: 'mcq', choices: ['\\$4.80', '\\$4.08', '\\$4.8', '\\$0.48'], correct: 0,
        why: {1: 'The $8$ is in the tenths column. Eight tenths of a dollar is $80$ cents, not $8$ cents.',
          2: 'The amount is right, but only the format is wrong: money is written with two decimal places, one for each digit of the cents.',
          3: 'The display is already in dollars, so $4.8$ means more than four dollars.'}},
      hint: 'Money is written in dollars and cents. How many cents is $0.8$ of a dollar?',
      solution: ['$0.8$ of a dollar is $80$ cents.', 'Money has two decimal places, so the cost is \\$4.80.']
    },
    {
      id: 'q4', level: 1, calc: true,
      prompt: 'A stone has a mass of $351$ g and a volume of $130$ cm³. Find the density of the stone. [Density $=$ mass $\\div$ volume]',
      answer: {type: 'number', value: 2.7, unit: 'g/cm³'},
      hint: 'Divide the mass in grams by the volume in cubic centimetres.',
      solution: ['Density $= \\dfrac{\\text{mass}}{\\text{volume}} = \\dfrac{351}{130}$', '$= 2.7$ g/cm³']
    },
    {
      id: 'q5', level: 1, calc: true,
      prompt: 'A force of $80$ N acts on an area of $0.4$ m². Find the pressure, in N/m². [Pressure $=$ force $\\div$ area]',
      answer: {type: 'number', value: 200, unit: 'N/m²'},
      hint: 'Divide the force in newtons by the area in square metres. Dividing by a number less than $1$ makes the answer bigger.',
      solution: ['Pressure $= \\dfrac{\\text{force}}{\\text{area}} = \\dfrac{80}{0.4}$', '$= 200$ N/m²']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'A calculator gives the time for a journey as $3.35$ hours. What is this in hours and minutes?',
      answer: {type: 'mcq', choices: ['$3$ h $21$ min', '$3$ h $35$ min', '$3$ h $58$ min'], correct: 0,
        why: {1: 'The decimal part is a fraction of an hour, not a number of minutes. An hour has $60$ minutes, so $0.35$ h $= 0.35 \\times 60 = 21$ min.',
          2: '$35 \\div 60 \\approx 0.58$ turns minutes into hours, the wrong way round. To turn hours into minutes, multiply by $60$.'}},
      hint: 'An hour has $60$ minutes, not $100$. What is $0.35$ of $60$ minutes?',
      solution: ['$0.35$ h $= 0.35 \\times 60 = 21$ min', 'So $3.35$ hours $= 3$ h $21$ min.']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'Work out $\\dfrac{\\sqrt{52.4 - 6.8}}{1.7^2}$. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.sqrt(45.6) / 2.89, sf: 3},
      hint: 'The square root covers all of $52.4 - 6.8$, so close its bracket after the $6.8$. Round only at the end.',
      solution: ['Top: $\\sqrt{52.4 - 6.8} = \\sqrt{45.6} = 6.752\\,777\\ldots$', 'Bottom: $1.7^2 = 2.89$', '$6.752\\,777\\ldots \\div 2.89 = 2.336\\,601\\ldots$', '$= 2.34$ (3 s.f.)']
    },
    {
      id: 'q8', level: 2, calc: true,
      prompt: 'Gold has a density of $19.3$ g/cm³. A gold bar has a volume of $45$ cm³. Find the mass of the bar. [Density $=$ mass $\\div$ volume]',
      answer: {type: 'number', value: 868.5, unit: 'g'},
      hint: 'Rearrange the formula to make mass the subject: mass $=$ density $\\times$ volume.',
      solution: ['Mass $=$ density $\\times$ volume', '$= 19.3 \\times 45 = 868.5$ g']
    },
    {
      id: 'q9', level: 2, calc: true,
      prompt: 'A piece of cork has a mass of $36$ g. The density of cork is $0.24$ g/cm³. Find the volume of the piece of cork. [Density $=$ mass $\\div$ volume]',
      answer: {type: 'number', value: 150, unit: 'cm³'},
      hint: 'Rearrange the formula: volume $=$ mass $\\div$ density. Cork is light, so expect a big volume for its mass.',
      solution: ['Volume $= \\dfrac{\\text{mass}}{\\text{density}} = \\dfrac{36}{0.24}$', '$= 150$ cm³', 'Check: $0.24 \\times 150 = 36$ g $\\checkmark$']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'Mangoes cost \\$3.79 per kilogram. Find the cost of $2.35$ kg of mangoes, giving your answer to the nearest cent.',
      answer: {type: 'number', value: 8.9065, dp: 2, unit: '$'},
      hint: 'Multiply, then round to $2$ decimal places, because money is written in dollars and cents.',
      solution: ['$2.35 \\times 3.79 = 8.9065$', 'To the nearest cent means $2$ decimal places. The third decimal place is $6$, so round up.', 'Cost $= \\$8.91$']
    },
    {
      id: 'q11', level: 2, calc: true,
      prompt: 'An island has an area of $1240$ km² and a population of $89\\,280$. Find the population density of the island. [Population density $=$ population $\\div$ area]',
      answer: {type: 'number', value: 72, unit: 'people/km²'},
      hint: 'Divide the number of people by the area in square kilometres.',
      solution: ['Population density $= \\dfrac{89\\,280}{1240}$', '$= 72$ people per km²']
    },
    {
      id: 'q12', level: 2, calc: true,
      prompt: 'Use your calculator to work out $\\dfrac{6.3 \\times 10^{4}}{2.1 \\times 10^{-2}}$. Give your answer in standard form.',
      answer: {type: 'number', value: 3e6, form: 'standard'},
      hint: 'Use the $\\times 10^x$ key, or put brackets round each number, so the calculator divides by the whole bottom number.',
      solution: ['Type $(6.3 \\times 10^{4}) \\div (2.1 \\times 10^{-2})$.', 'The display shows $3\\,000\\,000$.', '$3\\,000\\,000 = 3 \\times 10^{6}$', 'Without the brackets the calculator divides by $2.1$ and then multiplies by $10^{-2}$, giving $300$.']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'A crate is a cuboid measuring $1.5$ m by $0.6$ m by $0.5$ m. It weighs $1800$ N. Find the greatest pressure the crate can exert on a flat floor. [Pressure $=$ force $\\div$ area]',
      figure: cuboidFigure(1.5, 0.6, 0.5, {across: '$1.5$ m', depth: '$0.6$ m', up: '$0.5$ m', mid: '$1800$ N'}),
      answer: {type: 'number', value: 6000, unit: 'N/m²'},
      hint: 'The force is the same whichever face the crate stands on. Which face makes the area smallest?',
      solution: ['The face areas are $1.5 \\times 0.6 = 0.9$ m², $1.5 \\times 0.5 = 0.75$ m² and $0.6 \\times 0.5 = 0.3$ m².', 'The greatest pressure comes from the smallest area, $0.3$ m².', 'Pressure $= 1800 \\div 0.3 = 6000$ N/m²']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: '$300$ cm³ of a liquid with density $0.8$ g/cm³ is mixed with $200$ cm³ of a liquid with density $1.2$ g/cm³. Find the density of the mixture. [Density $=$ mass $\\div$ volume]',
      answer: {type: 'number', value: 0.96, unit: 'g/cm³'},
      hint: 'Find the mass of each liquid, then the total mass and the total volume. Do not just average the two densities.',
      solution: ['Masses: $0.8 \\times 300 = 240$ g and $1.2 \\times 200 = 240$ g.', 'Total mass $= 480$ g, total volume $= 500$ cm³.', 'Density $= 480 \\div 500 = 0.96$ g/cm³', 'The mean of the densities, $1.0$, is wrong: there is more of the lighter liquid.']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'A gold coin is a cylinder with radius $1.1$ cm and thickness $0.24$ cm. Gold has a density of $19.3$ g/cm³ and costs \\$85.50 per gram. Find the value of the gold in the coin, to the nearest dollar. [Volume of a cylinder $= \\pi r^2 h$, density $=$ mass $\\div$ volume]',
      answer: {type: 'number', value: Math.PI * 1.21 * 0.24 * 19.3 * 85.5, dp: 0, unit: '$'},
      hint: 'Volume first, then mass, then value. Keep every figure on the calculator until the last step.',
      solution: ['Volume $= \\pi \\times 1.1^2 \\times 0.24 = 0.912\\,318\\ldots$ cm³', 'Mass $= 19.3 \\times 0.912\\,318\\ldots = 17.607\\,74\\ldots$ g', 'Value $= 17.607\\,74\\ldots \\times 85.50 = 1505.46\\ldots$', 'To the nearest dollar: \\$1505. (Rounding the volume to $0.91$ first would give \\$1502.)']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // A fraction typed with brackets, rounded
      id: 'g-fraction', level: 1,
      make(r) {
        const form = r.int(0, 3), spec = r.chance(0.6) ? {sf: 3} : {dp: 2};
        let a, b, c, d, T, B, v;
        for (let i = 0; i < 30; i++) {
          if (form === 0) { a = r.float(10, 60, 1); b = r.float(2, 30, 1); c = r.float(4.5, 9.9, 2); d = r.float(0.5, 3.5, 2); T = a + b; B = c - d; }
          else if (form === 1) { a = r.float(30, 90, 1); b = r.float(2, 25, 1); c = r.float(1.2, 4.8, 1); d = r.float(1.5, 6, 1); T = a - b; B = c * d; }
          else if (form === 2) { a = r.float(10, 60, 1); b = r.float(5, 40, 1); c = r.float(1.5, 6.5, 2); d = r.float(0.5, 4.5, 2); T = a + b; B = c + d; }
          else { a = r.float(20, 99, 1); c = r.float(5, 12, 2); d = r.float(0.5, 3.5, 2); T = a; B = c - d; }
          T = tidy(T); B = tidy(B); v = T / B;
          if (needsRound(v, spec)) break;
        }
        const n = tex.num;
        const top = form === 0 || form === 2 ? `${n(a)} + ${n(b)}` : form === 1 ? `${n(a)} - ${n(b)}` : n(a);
        const bot = form === 0 || form === 3 ? `${n(c)} - ${n(d)}` : form === 1 ? `${n(c)} \\times ${n(d)}` : `${n(c)} + ${n(d)}`;
        const keys = form === 3 ? `${top} \\div (${bot})` : `(${top}) \\div (${bot})`;
        const frac = `\\dfrac{${top}}{${bot}}`;
        const prompt = r.pick([
          `Use your calculator to work out $${frac}$. Give your answer correct to ${howRound(spec)}.`,
          `Work out $${frac}$, giving your answer correct to ${howRound(spec)}.`,
          `Calculate the value of $${frac}$. Write your answer correct to ${howRound(spec)}.`
        ]);
        return {
          level: 1, calc: true, prompt,
          answer: {type: 'number', value: v, ...spec},
          hint: form === 3 ? 'The bottom is a subtraction, so it needs brackets. Otherwise the calculator divides by the first number only.'
            : 'The fraction bar groups the whole top and the whole bottom. Put brackets round each before you divide.',
          solution: [form === 3 ? `Bracket the bottom: $${keys}$` : `Bracket the top and the bottom: $${keys}$`,
            `Top $= ${n(T)}$, bottom $= ${n(B)}$`,
            `$${n(T)} \\div ${n(B)} = ${disp(v)}$`,
            `$= ${shown(v, spec)}$ (${shortRound(spec)})`]
        };
      }
    },
    {
      // Density, pressure or population density
      id: 'g-measure', level: 1,
      make(r) {
        const kind = r.pick(['density', 'density', 'pressure', 'pressure', 'people']);
        if (kind === 'density') {
          const mat = r.pick(MATERIALS), V = r.int(12, 240), m = tidy(mat.d * V);
          return {
            level: 1, calc: true,
            prompt: `A block of ${mat.name} has a mass of $${tex.num(m)}$ g and a volume of $${V}$ cm³. Find the density of ${mat.name}. [Density $=$ mass $\\div$ volume]`,
            answer: {type: 'number', value: mat.d, unit: 'g/cm³'},
            hint: 'Divide the mass in grams by the volume in cubic centimetres.',
            solution: [`Density $= \\dfrac{\\text{mass}}{\\text{volume}} = \\dfrac{${tex.num(m)}}{${V}}$`, `$= ${tex.num(mat.d)}$ g/cm³`]
          };
        }
        if (kind === 'pressure') {
          const A = r.pick(AREAS), P = 50 * r.int(4, 80), F = tidy(P * A);
          const ctx = r.pick([
            `A crate presses on the floor with a force of $${tex.num(F)}$ N. The area of its base is $${tex.num(A)}$ m².`,
            `A statue weighing $${tex.num(F)}$ N stands on a base of area $${tex.num(A)}$ m².`,
            `A force of $${tex.num(F)}$ N acts evenly over an area of $${tex.num(A)}$ m².`
          ]);
          return {
            level: 1, calc: true,
            prompt: `${ctx} Find the pressure, in N/m². [Pressure $=$ force $\\div$ area]`,
            answer: {type: 'number', value: P, unit: 'N/m²'},
            hint: 'Divide the force in newtons by the area in square metres.',
            solution: [`Pressure $= \\dfrac{\\text{force}}{\\text{area}} = \\dfrac{${tex.num(F)}}{${tex.num(A)}}$`, `$= ${tex.num(P)}$ N/m²`]
          };
        }
        const A = 10 * r.int(15, 300), d = r.int(12, 480), pop = A * d, place = r.pick(PLACES);
        return {
          level: 1, calc: true,
          prompt: `${place} has an area of $${tex.num(A)}$ km² and a population of $${tex.num(pop)}$. Find its population density. [Population density $=$ population $\\div$ area]`,
          answer: {type: 'number', value: d, unit: 'people/km²'},
          hint: 'Divide the number of people by the area in square kilometres.',
          solution: [`Population density $= \\dfrac{${tex.num(pop)}}{${tex.num(A)}}$`, `$= ${d}$ people per km²`]
        };
      }
    },
    {
      // Rearranging: mass, volume, force, area or population
      id: 'g-rearrange', level: 2,
      make(r) {
        const kind = r.pick(['mass', 'volume', 'force', 'area', 'people']);
        const lvl = {level: 2, calc: true};
        if (kind === 'mass' || kind === 'volume') {
          const mat = r.pick(MATERIALS);
          let V = r.int(15, 250), m = tidy(mat.d * V);
          while (sigs(m) > 4) { V++; m = tidy(mat.d * V); }
          const rule = '[Density $=$ mass $\\div$ volume]';
          if (kind === 'mass') {
            return {...lvl,
              prompt: `${cap(mat.name)} has a density of $${tex.num(mat.d)}$ g/cm³. Find the mass of a piece of ${mat.name} with a volume of $${V}$ cm³. ${rule}`,
              answer: {type: 'number', value: m, unit: 'g'},
              hint: 'Rearrange the formula: mass $=$ density $\\times$ volume.',
              solution: ['Mass $=$ density $\\times$ volume', `$= ${tex.num(mat.d)} \\times ${V} = ${tex.num(m)}$ g`]};
          }
          return {...lvl,
            prompt: `A piece of ${mat.name} has a mass of $${tex.num(m)}$ g. The density of ${mat.name} is $${tex.num(mat.d)}$ g/cm³. Find the volume of the piece. ${rule}`,
            answer: {type: 'number', value: V, unit: 'cm³'},
            hint: 'Rearrange the formula: volume $=$ mass $\\div$ density.',
            solution: [`Volume $= \\dfrac{\\text{mass}}{\\text{density}} = \\dfrac{${tex.num(m)}}{${tex.num(mat.d)}}$`, `$= ${V}$ cm³`, `Check: $${tex.num(mat.d)} \\times ${V} = ${tex.num(m)}$ g $\\checkmark$`]};
        }
        if (kind === 'force' || kind === 'area') {
          const P = 50 * r.int(4, 80), A = r.pick(AREAS), F = tidy(P * A);
          const rule = '[Pressure $=$ force $\\div$ area]';
          if (kind === 'force') {
            const ctx = r.chance(0.5)
              ? `The pressure under a crate is $${tex.num(P)}$ N/m², and its base has an area of $${tex.num(A)}$ m². Find the weight of the crate, in newtons.`
              : `A pressure of $${tex.num(P)}$ N/m² acts on an area of $${tex.num(A)}$ m². Find the force, in newtons.`;
            return {...lvl, prompt: `${ctx} ${rule}`,
              answer: {type: 'number', value: F, unit: 'N'},
              hint: 'Rearrange the formula: force $=$ pressure $\\times$ area.',
              solution: ['Force $=$ pressure $\\times$ area', `$= ${tex.num(P)} \\times ${tex.num(A)} = ${tex.num(F)}$ N`]};
          }
          return {...lvl,
            prompt: `A force of $${tex.num(F)}$ N produces a pressure of $${tex.num(P)}$ N/m². Find the area it acts on, in m². ${rule}`,
            answer: {type: 'number', value: A, unit: 'm²'},
            hint: 'Rearrange the formula: area $=$ force $\\div$ pressure. Check the units: N $\\div$ N/m² gives m².',
            solution: [`Area $= \\dfrac{\\text{force}}{\\text{pressure}} = \\dfrac{${tex.num(F)}}{${tex.num(P)}}$`, `$= ${tex.num(A)}$ m²`]};
        }
        const A = 10 * r.int(2, 90);
        let d = r.int(40, 900);
        while (sigs(A * d) > 4) d++;
        const pop = A * d;
        return {...lvl,
          prompt: `${r.pick(PLACES)} has an area of $${tex.num(A)}$ km² and a population density of $${d}$ people per km². Find its population. [Population density $=$ population $\\div$ area]`,
          answer: {type: 'number', value: pop},
          hint: 'Rearrange the formula: population $=$ population density $\\times$ area.',
          solution: ['Population $=$ population density $\\times$ area', `$= ${d} \\times ${tex.num(A)} = ${tex.num(pop)}$`]};
      }
    },
    {
      // Decimal hours ↔ hours and minutes; money to the nearest cent
      id: 'g-display', level: 2,
      make(r) {
        const kind = r.pick(['hm', 'hm', 'dec', 'money', 'money']);
        if (kind === 'hm') {
          const h = r.int(1, 9), m = 3 * r.int(1, 19), part = tidy(m / 60), dec = tidy(h + m / 60);
          const prompt = r.pick([
            `A calculator gives the time for a journey as $${tex.num(dec)}$ hours. Write this time in hours and minutes.`,
            `Sam's calculator says a job takes $${tex.num(dec)}$ hours. Change this to hours and minutes.`,
            `A flight takes $${tex.num(dec)}$ hours. Write this in hours and minutes.`
          ]);
          return {
            level: 2, calc: true, prompt,
            answer: {type: 'text', accept: accHM(h, m)},
            hint: 'An hour has $60$ minutes, not $100$. Multiply the decimal part by $60$.',
            solution: [`The decimal part, $${tex.num(part)}$, is a fraction of an hour.`, `$${tex.num(part)} \\times 60 = ${m}$ minutes`, `So $${tex.num(dec)}$ hours $= ${h}$ h $${m}$ min`]
          };
        }
        if (kind === 'dec') {
          const film = r.chance(0.4), h = film ? r.int(1, 2) : r.int(1, 9), m = r.pick([6, 12, 15, 18, 24, 36, 42, 45, 48, 54]);
          const val = tidy(h + m / 60);
          return {
            level: 2, calc: true,
            prompt: film ? `A film lasts $${h}$ h $${m}$ min. Write this time in hours, as a decimal.`
              : `Write $${h}$ hours $${m}$ minutes as a number of hours, ready to type into a calculator.`,
            answer: {type: 'number', value: val, unit: 'h'},
            hint: 'Divide the minutes by $60$ to turn them into a fraction of an hour.',
            solution: [`$${m}$ minutes $= \\dfrac{${m}}{60}$ of an hour $= ${tex.num(tidy(m / 60))}$ h`, `So $${h}$ h $${m}$ min $= ${tex.num(val)}$ h`]
          };
        }
        const spec = {dp: 2};
        let prompt, calcLine, v;
        const kg = r.chance(0.5);
        for (let i = 0; i < 30; i++) {
          if (kg) {
            const q = r.float(1.05, 4.95, 2), p = r.float(1.2, 9.9, 2), fruit = r.pick(['Tomatoes', 'Apples', 'Grapes', 'Cherries']);
            if (q === p) continue;
            v = q * p;
            prompt = `${fruit} cost \\$${p.toFixed(2)} per kilogram. Find the cost of $${tex.num(q)}$ kg of ${fruit.toLowerCase()}, giving your answer to the nearest cent.`;
            calcLine = `$${tex.num(q)} \\times ${p.toFixed(2)} = ${disp(v)}$`;
          } else {
            const n = r.pick([3, 6, 7, 9, 11, 12]), B = r.float(40, 150, 2);
            v = B / n;
            prompt = `${WORDS[n]} friends share a bill of \\$${B.toFixed(2)} equally. How much does each person pay, to the nearest cent?`;
            calcLine = `$${B.toFixed(2)} \\div ${n} = ${disp(v)}$`;
          }
          if (needsRound(v, spec)) break;
        }
        return {
          level: 2, calc: true, prompt,
          answer: {type: 'number', value: v, dp: 2, unit: '$'},
          hint: 'Work it out, then round to $2$ decimal places, because money is written in dollars and cents.',
          solution: [calcLine, 'To the nearest cent means $2$ decimal places.', `So it is \\$${shown(v, spec)}.`]
        };
      }
    },
    {
      // Roots, powers and standard form typed correctly
      id: 'g-keys', level: 2,
      make(r) {
        const form = r.pick(['rootTop', 'rootAll', 'squares', 'standard']);
        const n = tex.num;
        if (form === 'standard') {
          let B, k, A;
          do { B = r.pick([1.2, 1.5, 1.6, 2, 2.4, 2.5, 3.2, 4]); k = r.pick([2, 3, 4, 5, 1.5, 0.4, 0.25, 0.6]); A = tidy(B * k); } while (A < 1 || A >= 10);
          const p = r.int(2, 8), q = r.nonzero(-5, 5);
          const lead = k >= 1 ? k : tidy(k * 10), pow = k >= 1 ? p - q : p - q - 1;
          const value = tidy(lead * 10 ** pow);
          return {
            level: 2, calc: true,
            prompt: `Use your calculator to work out $\\dfrac{${n(A)} \\times 10^{${p}}}{${n(B)} \\times 10^{${q}}}$. Give your answer in standard form.`,
            answer: {type: 'number', value, form: 'standard'},
            hint: 'Use the $\\times 10^x$ key, or put brackets round each number, so the calculator divides by the whole bottom number.',
            solution: [`Type $(${n(A)} \\times 10^{${p}}) \\div (${n(B)} \\times 10^{${q}})$.`,
              `$${n(A)} \\div ${n(B)} = ${n(k)}$ and $10^{${p}} \\div 10^{${q}} = 10^{${p - q}}$`,
              k >= 1 ? `$= ${n(k)} \\times 10^{${p - q}}$` : `$${n(k)} \\times 10^{${p - q}} = ${n(lead)} \\times 10^{${pow}}$`]
          };
        }
        const spec = r.chance(0.6) ? {sf: 3} : {dp: 2};
        let a, b, c, d, v, expr, lines;
        for (let i = 0; i < 30; i++) {
          if (form === 'rootTop') {
            a = r.float(30, 90, 1); b = r.float(2, 25, 1); c = r.float(1.2, 3.9, 1);
            const s = tidy(a - b), top = Math.sqrt(s), c2 = tidy(c * c); v = top / c2;
            expr = `\\dfrac{\\sqrt{${n(a)} - ${n(b)}}}{${n(c)}^2}`;
            lines = [`Top: $\\sqrt{${n(a)} - ${n(b)}} = \\sqrt{${n(s)}} = ${disp(top)}$`, `Bottom: $${n(c)}^2 = ${n(c2)}$`, `$${disp(top)} \\div ${n(c2)} = ${disp(v)}$`];
          } else if (form === 'rootAll') {
            a = r.float(20, 99, 1); b = r.float(1.5, 6.5, 2); c = r.float(0.5, 3, 2);
            const s = tidy(b + c), in1 = a / s; v = Math.sqrt(in1);
            expr = `\\sqrt{\\dfrac{${n(a)}}{${n(b)} + ${n(c)}}}`;
            lines = [`The root covers the whole fraction: type $\\sqrt{(${n(a)} \\div (${n(b)} + ${n(c)}))}$.`, `$${n(a)} \\div ${n(s)} = ${disp(in1)}$`, `$\\sqrt{${disp(in1)}} = ${disp(v)}$`];
          } else {
            a = r.float(2.1, 9.9, 1); b = r.float(1.1, 8.9, 1); c = r.float(1.5, 6.5, 1); d = r.float(1.2, 4.8, 1);
            const T = tidy(a * a + b * b), B = tidy(c * d); v = T / B;
            expr = `\\dfrac{${n(a)}^2 + ${n(b)}^2}{${n(c)} \\times ${n(d)}}`;
            lines = [`Type $(${n(a)}^2 + ${n(b)}^2) \\div (${n(c)} \\times ${n(d)})$.`, `Top $= ${n(T)}$, bottom $= ${n(B)}$`, `$${n(T)} \\div ${n(B)} = ${disp(v)}$`];
          }
          if (needsRound(v, spec)) break;
        }
        return {
          level: 2, calc: true,
          prompt: `Work out $${expr}$. Give your answer correct to ${howRound(spec)}.`,
          answer: {type: 'number', value: v, ...spec},
          hint: form === 'rootAll' ? 'The square root covers the whole fraction, so work out the fraction first, then take the root.'
            : form === 'rootTop' ? 'The square root covers all of the subtraction, so close its bracket after the second number.'
              : 'The fraction bar groups the whole top and the whole bottom, so bracket each. Squares are done before adding.',
          solution: [...lines, `$= ${shown(v, spec)}$ (${shortRound(spec)})`]
        };
      }
    },
    {
      // Volume of a cuboid or cylinder, then density or mass; round only at the end
      id: 'g-solid', level: 3,
      make(r) {
        const kind = r.pick(['cubeDensity', 'cubeMass', 'cylMass', 'cylDensity']);
        const spec = {sf: 3}, cube = kind.startsWith('cube');
        const mat = r.pick(cube && kind === 'cubeDensity' ? MATERIALS : METALS);
        let l, w, h, rad, V, m, D, ans, early;
        for (let i = 0; i < 30; i++) {
          if (cube) { l = r.float(3, 12, 1); w = r.float(2, 8, 1); h = r.float(1.5, 6, 1); V = tidy(l * w * h); }
          else { rad = r.float(1.5, 6, 1); h = r.float(2, 15, 1); V = Math.PI * rad * rad * h; }
          if (kind.endsWith('Density')) { m = Math.round(mat.d * V * (1 + r.int(-3, 3) / 100)); D = m / V; ans = D; early = m / sigfig(V, 3); }
          else { ans = mat.d * V; early = mat.d * sigfig(V, 3); }
          if (needsRound(ans, spec) && (cube || needsRound(V, spec))) break;
        }
        const n = tex.num;
        const shape = cube ? `a cuboid measuring $${n(l)}$ cm by $${n(w)}$ cm by $${n(h)}$ cm` : `a cylinder with radius $${n(rad)}$ cm and height $${n(h)}$ cm`;
        const vol = cube ? `Volume $= ${n(l)} \\times ${n(w)} \\times ${n(h)} = ${n(V)}$ cm³` : `Volume $= \\pi \\times ${n(rad)}^2 \\times ${n(h)} = ${disp(V)}$ cm³`;
        const Vs = cube ? n(V) : disp(V);
        const rules = cube ? '[Density $=$ mass $\\div$ volume]' : '[Volume of a cylinder $= \\pi r^2 h$, density $=$ mass $\\div$ volume]';
        const tail = sf3(early) !== sf3(ans) ? [`Rounding the volume to $${sf3(V)}$ first would give $${sf3(early)}$, which is wrong.`] : [];
        const figure = cube ? cuboidFigure(l, w, h, {across: `$${n(l)}$ cm`, depth: `$${n(w)}$ cm`, up: `$${n(h)}$ cm`, ...(kind === 'cubeDensity' ? {mid: `$${m}$ g`} : {})}) : undefined;
        if (kind.endsWith('Density')) {
          return {
            level: 3, calc: true,
            prompt: `A solid ${cube ? 'block' : 'object'} is ${shape}. Its mass is $${m}$ g. Find the density of the material it is made of, correct to 3 significant figures. ${rules}`,
            ...(figure ? {figure} : {}),
            answer: {type: 'number', value: D, ...spec, unit: 'g/cm³'},
            hint: 'Find the volume first and keep every figure of it. Then divide the mass by the volume.',
            solution: [`${vol} (keep it all)`, `Density $= \\dfrac{${m}}{${Vs}} = ${disp(D)}$`, `$= ${sf3(D)}$ g/cm³ (3 s.f.)`, ...tail]
          };
        }
        return {
          level: 3, calc: true,
          prompt: `A solid piece of ${mat.name} is ${shape}. The density of ${mat.name} is $${n(mat.d)}$ g/cm³. Find the mass of the piece, correct to 3 significant figures. ${rules}`,
          ...(figure ? {figure} : {}),
          answer: {type: 'number', value: ans, ...spec, unit: 'g'},
          hint: 'Find the volume first and keep every figure of it. Then use mass $=$ density $\\times$ volume.',
          solution: [`${vol} (keep it all)`, `Mass $= ${n(mat.d)} \\times ${Vs} = ${disp(ans)}$`, `$= ${sf3(ans)}$ g (3 s.f.)`, ...tail]
        };
      }
    },
    {
      // A cuboid on different faces: greatest or least pressure, or the pressure after turning it
      id: 'g-block', level: 3,
      make(r) {
        const kind = r.pick(['greatest', 'least', 'turn', 'turn']);
        let L, M, S, big, small, W, P, P2, ok = false;
        for (let i = 0; i < 40 && !ok; i++) {
          [L, M, S] = r.pickN([0.2, 0.25, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5], 3).sort((x, y) => y - x);
          big = tidy(L * M); small = tidy(M * S);
          if (kind === 'turn') {
            W = 10 * r.int(5, 200); P = tidy(W / big); P2 = tidy(W / small);
            ok = sigs(P) <= 4 && Number.isInteger(tidy(P * 10)) && sigs(P2) <= 4 && Number.isInteger(tidy(P2 * 10));
          } else {
            P = 50 * r.int(4, 160); W = tidy(P * (kind === 'least' ? big : small));
            ok = W >= 30 && sigs(W) <= 4;
          }
        }
        if (!ok) { L = 1.2; M = 0.5; S = 0.4; big = 0.6; small = 0.2; W = 240; P = kind === 'least' ? 400 : 1200; P2 = 1200; if (kind === 'turn') P = 400; }
        const mid = tidy(L * S), n = tex.num;
        const shape = `A solid block is a cuboid measuring $${n(L)}$ m by $${n(M)}$ m by $${n(S)}$ m.`;
        const rule = '[Pressure $=$ force $\\div$ area]';
        const faces = `The faces have areas $${n(L)} \\times ${n(M)} = ${n(big)}$ m², $${n(L)} \\times ${n(S)} = ${n(mid)}$ m² and $${n(M)} \\times ${n(S)} = ${n(small)}$ m².`;
        const figure = cuboidFigure(L, M, S, {across: `$${n(L)}$ m`, depth: `$${n(M)}$ m`, up: `$${n(S)}$ m`});
        const q = {level: 3, calc: true, figure};
        if (kind === 'greatest' || kind === 'least') {
          const most = kind === 'greatest', A = most ? small : big;
          return {...q,
            prompt: `${shape} Its weight is $${n(W)}$ N. Find the ${kind} pressure the block can exert when it rests on a flat floor. ${rule}`,
            answer: {type: 'number', value: P, unit: 'N/m²'},
            hint: `The weight is the same on every face. Pressure is ${most ? 'greatest when the area is smallest' : 'least when the area is largest'}, so compare the face areas.`,
            solution: [faces, `The ${kind} pressure comes from the ${most ? 'smallest' : 'largest'} face, $${n(A)}$ m².`, `Pressure $= ${n(W)} \\div ${n(A)} = ${n(P)}$ N/m²`]};
        }
        return {...q,
          prompt: `${shape} When it rests on its largest face, the pressure on the floor is $${n(P)}$ N/m². Find the pressure when it rests on its smallest face. ${rule}`,
          answer: {type: 'number', value: P2, unit: 'N/m²'},
          hint: 'The weight does not change when the block is turned. Find the weight from the first pressure, then divide by the new area.',
          solution: [`Largest face: $${n(L)} \\times ${n(M)} = ${n(big)}$ m², smallest face: $${n(M)} \\times ${n(S)} = ${n(small)}$ m²`,
            `Weight $=$ pressure $\\times$ area $= ${n(P)} \\times ${n(big)} = ${n(W)}$ N`,
            `New pressure $= ${n(W)} \\div ${n(small)} = ${n(P2)}$ N/m²`]};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [0, 7, 0, 7.2], equal: true},
        beats: [
          {say: 'Two friends type this fraction into their calculators. Watch what they get.',
            do: [{title: 'One fraction, two answers'}, {math: '\\dfrac{38.4 + 21.7}{5.82 - 1.94}', id: 'q'}]},
          {say: 'Ali types it straight in. His calculator shows forty point one eight eight.',
            do: [{draw: SCREEN(3.9, 'Ali', '$38.4+21.7\\div 5.82-1.94$', '$40.188\\,52\\ldots$', 'pink')}]},
          {say: 'Bea puts brackets round the top and the bottom. Hers shows fifteen point four nine.',
            do: [{draw: SCREEN(0.3, 'Bea', '$(38.4+21.7)\\div(5.82-1.94)$', '$15.489\\,69\\ldots$', 'green')}]},
          {say: 'Who is right? Estimate: the top is about sixty and the bottom about four. Sixty over four is fifteen.',
            do: [{math: '\\approx \\dfrac{40 + 20}{6 - 2} = 15', id: 'est', note: 'estimate first'}]},
          {say: 'So Bea is right. Ali\'s calculator divided first: only twenty one point seven by five point eight two.',
            do: [{draw: [{label: [6.45, 6.2], text: '$\\times$', color: 'pink'}, {label: [6.45, 2.6], text: '$\\checkmark$', color: 'green'}]},
              {text: 'The calculator cannot see the fraction bar.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Brackets',
        layout: 'split',
        figure: {view: [-2.6, 2.6, -3.2, 2.5], equal: true},
        beats: [
          {say: 'A fraction bar is like two invisible brackets: all of the top, divided by all of the bottom.',
            do: [{title: 'Brackets for the fraction bar'},
              {draw: [{label: [0, 1.9], text: '$38.4 + 21.7$', color: 'blue'}, {seg: [[-1.6, 1.35], [1.6, 1.35]], color: 'white'}, {label: [0, 0.8], text: '$5.82 - 1.94$', color: 'pink'}]}]},
          {say: 'So on the calculator, put brackets round the whole top and the whole bottom.',
            do: [{draw: [{rect: [[-1.1, 1.58], 2.2, 0.64], color: 'blue', dashed: true}, {rect: [[-1.1, 0.48], 2.2, 0.64], color: 'pink', dashed: true},
              {label: [0, -0.2], text: '$\\cblue{(}38.4 + 21.7\\cblue{)} \\div \\cpink{(}5.82 - 1.94\\cpink{)}$'}]},
              {math: '(38.4 + 21.7) \\div (5.82 - 1.94)', id: 'k'}, {math: '= 60.1 \\div 3.88 \\approx 15.5', id: 'r1'}]},
          {say: 'A square root covers the whole sum under it, so close its bracket after the sum.',
            do: [{draw: [{poly: [[-1.75, -2.3], [-1.55, -2.15], [-1.3, -2.85], [-1.0, -1.75], [1.55, -1.75]], open: true, color: 'white'},
              {label: [0.25, -2.25], text: '$3.2^2 + 4.5^2$', color: 'green'}, {rect: [[-0.7, -2.57], 1.9, 0.64], color: 'green', dashed: true}]},
              {math: '\\sqrt{3.2^2 + 4.5^2} = \\sqrt{30.49} = 5.52\\ldots', id: 'root', note: 'close it after the sum'}]},
          {say: 'Close it too early and you get twenty three point four five: far too big.',
            do: [{math: '\\sqrt{3.2^2} + 4.5^2 = 23.45', id: 'bad', note: 'bracket closed too early'}, {strike: 'bad'}]}
        ]
      },
      {
        chapter: 'Reading the display',
        layout: 'split',
        figure: {view: [-3.4, 3.4, -3.4, 3.4], equal: true},
        beats: [
          {say: 'Calculators give times in decimal hours. Three point two five hours is three hours and a quarter.',
            do: [{title: 'Reading the display'}, {math: '3.25\\text{ h}', id: 'd1'},
              {draw: [{circle: [[0, 0], 2.4], color: 'white'}, {label: [0, 2.85], text: '$0$'}, {label: [2.95, 0], text: '$15$'}, {label: [0, -2.85], text: '$30$'}, {label: [-2.95, 0], text: '$45$'}]},
              {draw: {poly: sector(0.25), id: 'sec', color: 'blue', fill: true}}]},
          {say: 'A quarter of sixty minutes is fifteen minutes. So multiply the decimal part by sixty.',
            do: [{draw: {label: midLabel(0.25), text: '$15$ min', id: 'l1'}}, {math: '0.25 \\times 60 = 15\\text{ min}', id: 'm1'},
              {math: '3.25\\text{ h} = 3\\text{ h } 15\\text{ min}', id: 'a1'}, {box: 'a1'}]},
          {say: 'Now three point three five hours. That is not three hours thirty five minutes: it is more than a quarter.',
            do: [{fade: 'l1'}, {animate: {id: 'sec', to: {poly: sector(0.35)}, dur: 1.6}},
              {math: '3.35\\text{ h} = 3\\text{ h } 35\\text{ min}', id: 'w', note: 'no!'}, {strike: 'w'}]},
          {say: 'Nought point three five times sixty is twenty one. So it is three hours, twenty one minutes.',
            do: [{draw: {label: midLabel(0.35), text: '$21$ min', id: 'l2'}}, {math: '0.35 \\times 60 = 21\\text{ min}', id: 'm2'},
              {math: '3.35\\text{ h} = 3\\text{ h } 21\\text{ min}', id: 'a2'}, {box: 'a2'}]},
          {say: 'Your turn. Write two point six hours in hours and minutes.',
            do: [{clear: 'all'}, {draw: [{circle: [[0, 0], 2.4], color: 'white'}, {label: [0, 2.85], text: '$0$'}, {label: [2.95, 0], text: '$15$'}, {label: [0, -2.85], text: '$30$'}, {label: [-2.95, 0], text: '$45$'}, {poly: sector(0), id: 'sec', color: 'blue', fill: true}]}, {math: '2.6\\text{ h} = \\quad ?', id: 'tq'}, {try: 'Write $2.6$ hours in hours and minutes.', seconds: 7}]},
          {say: 'Nought point six times sixty is thirty six: two hours, thirty six minutes.',
            do: [{animate: {id: 'sec', to: {poly: sector(0.6)}, dur: 1.4}}, {draw: {label: midLabel(0.6), text: '$36$ min'}},
              {answer: '$0.6 \\times 60 = 36$, so $2$ h $36$ min'}]},
          {say: 'Money has two decimal places, for the cents. A display of four point eight dollars means four dollars eighty.',
            do: [{clear: 'all'},
              {draw: [{rect: [[-2, 0.5], 4, 1.4], color: 'muted', fill: true}, {label: [-2, 2.3], text: 'display', anchor: 'e', color: 'muted'}, {label: [1.75, 1.2], text: '$4.8$', anchor: 'w'},
                {vector: [[0, 0.3], [0, -0.6]], color: 'white'}, {label: [0, -1.1], text: '$\\$4.80$', color: 'green'}]},
              {math: '4.8 \\to \\$4.80', id: 'mon', note: 'two decimal places'}, {box: 'mon'}]}
        ]
      },
      {
        chapter: 'Density',
        layout: 'split',
        figure: {view: [-0.5, 6.5, -0.6, 5.5], equal: true},
        beats: [
          {say: 'Density is the mass of each cubic centimetre. For aluminium, each centimetre cube has a mass of two point seven grams.',
            do: [{title: 'Density'}, {draw: [{rect: [[0, 3], 1.5, 1.5], color: 'blue', fill: true, label: '$2.7$ g'}, {label: [0.75, 4.95], text: '$1\\text{ cm}^3$'}]},
              {math: '2.7\\text{ g/cm}^3', id: 'al', note: 'aluminium'}]},
          {say: 'So twelve of these cubes have a mass of twelve lots of two point seven: thirty two point four grams.',
            do: [{draw: CUBES}, {math: '\\text{mass} = 12 \\times 2.7 = 32.4\\text{ g}', id: 'm'}]},
          {say: 'Turn that round: density is mass divided by volume. Thirty two point four over twelve is two point seven.',
            do: [{math: '\\text{density} = \\text{mass} \\div \\text{volume}', id: 'f'}, {box: 'f'}, {math: '32.4 \\div 12 = 2.7\\text{ g/cm}^3', id: 'back'}]},
          {say: 'The units agree: grams per cubic centimetre means grams divided by cubic centimetres. And mass is density times volume.',
            do: [{clear: 'board'}, {math: '\\text{g/cm}^3 = \\text{g} \\div \\text{cm}^3', id: 'u', note: '"per" means divide'}, {math: '\\text{mass} = \\text{density} \\times \\text{volume}', id: 'rm'}]},
          {say: 'Population density works the same way: people per square kilometre, so population divided by area.',
            do: [{math: '\\text{population density} = \\text{population} \\div \\text{area}', id: 'pd'}, {box: 'pd'}]}
        ]
      },
      {
        chapter: 'Keep every digit',
        layout: 'split',
        figure: {view: [-1.4, 10, -0.9, 4.4], equal: true},
        beats: [
          {say: 'A metal block measures seven point three by four point one by two point six centimetres. Its mass is five hundred grams.',
            do: [{title: 'Keep every digit'}, {draw: BLOCK}, {text: 'Density to $3$ significant figures?', id: 'task'}]},
          {say: 'First the volume: seventy seven point eight one eight cubic centimetres. Do not round it.',
            do: [{math: 'V = 7.3 \\times 4.1 \\times 2.6 = 77.818\\text{ cm}^3', id: 'v'}]},
          {say: 'Divide the mass by the full volume. The Ans key keeps every digit.',
            do: [{math: 'D = 500 \\div 77.818 = 6.4252\\ldots', id: 'd'}]},
          {say: 'Round only at the end: six point four three grams per cubic centimetre.',
            do: [{math: 'D \\approx 6.43\\text{ g/cm}^3', id: 'ans', note: '3 s.f.'}, {box: 'ans'}]},
          {say: 'Round the volume to seventy eight first, and you get six point four one: wrong in the last figure.',
            do: [{math: '500 \\div 78 = 6.410\\ldots', id: 'early', note: 'rounded too early'}, {strike: 'early'}]},
          {say: 'Your turn. Find the density of this block, to three significant figures.',
            do: [{clear: 'all'}, {draw: BLOCK2}, {text: 'Block $3.2$ cm by $2.5$ cm by $4.1$ cm, mass $250$ g.', id: 'tq'},
              {try: 'Find the density, correct to $3$ significant figures.', seconds: 9}]},
          {say: 'The volume is thirty two point eight. Two hundred and fifty divided by that is seven point six two.',
            do: [{answer: '$V = 32.8$ cm³, and $250 \\div 32.8 = 7.621\\ldots \\approx 7.62$ g/cm³'}]}
        ]
      },
      {
        chapter: 'Pressure',
        layout: 'figure',
        figure: {view: [-0.4, 13.8, -1.6, 4.4], equal: true},
        beats: [
          {say: 'Pressure is the force on each square metre. This box weighs two hundred and forty newtons, and lies on nought point six square metres.',
            do: [{title: 'Pressure'},
              {draw: [{seg: [[-0.2, 0], [13.6, 0]], color: 'muted'}, {rect: [[0.6, 0], 4.2, 1.4], color: 'blue', fill: true, label: '$240$ N'}, {label: [2.7, 1.95], text: 'lying flat', color: 'muted'}]},
              {draw: [...arrows([1.1, 2.15, 3.25, 4.3], 'yellow'), {label: [2.7, -1.2], text: '$0.6\\text{ m}^2$', color: 'yellow'}]}]},
          {say: 'Two hundred and forty divided by nought point six: four hundred newtons per square metre.',
            do: [{math: '\\text{pressure} = 240 \\div 0.6 = 400\\text{ N/m}^2', id: 'p1'}]},
          {say: 'Stand the same box on its end. Now the same weight presses on just nought point two square metres.',
            do: [{draw: [{rect: [[9.2, 0], 1.4, 4.2], color: 'pink', fill: true, label: '$240$ N'}, {label: [10.85, 3.6], text: 'on its end', anchor: 'e', color: 'muted'}]},
              {draw: [...arrows([9.35, 9.7, 10.1, 10.45], 'yellow'), {label: [9.9, -1.2], text: '$0.2\\text{ m}^2$', color: 'yellow'}]}]},
          {say: 'Two hundred and forty over nought point two is twelve hundred. Smaller area, bigger pressure.',
            do: [{math: '\\text{pressure} = 240 \\div 0.2 = 1200\\text{ N/m}^2', id: 'p2'}]},
          {say: 'That is why sharp knives cut and snowshoes stop you sinking. One newton per square metre is one pascal.',
            do: [{math: '\\text{pressure} = \\text{force} \\div \\text{area}, \\quad 1\\text{ N/m}^2 = 1\\text{ Pa}', id: 'p3'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.5, 6.9, -0.8, 3.8], equal: true},
        beats: [
          {say: 'Exam style. A box weighing nine hundred and sixty newtons rests on a base, one point two by nought point eight metres.',
            do: [{title: 'Exam-style'}, {draw: BOX}, {text: '(a) Find the pressure on the floor.', id: 'ta'}]},
          {say: 'Part a. The base area is one point two times nought point eight: nought point nine six square metres.',
            do: [{math: 'A = 1.2 \\times 0.8 = 0.96\\text{ m}^2', id: 'a'}]},
          {say: 'Pressure is force over area: nine hundred and sixty over nought point nine six is one thousand.',
            do: [{math: 'P = 960 \\div 0.96 = 1000\\text{ N/m}^2', id: 'pa'}, {box: 'pa'}]},
          {say: 'Careful: area over force gives one thousandth. Newtons per square metre means newtons on top.',
            do: [{math: '0.96 \\div 960 = 0.001', id: 'wr', note: 'wrong way round'}, {strike: 'wr'}]},
          {say: 'Part b. On its end, the pressure is two thousand newtons per square metre. Find the area of the end.',
            do: [{fade: 'wr'}, {draw: {poly: [[4.8, 0], [5.931, 1.131], [5.931, 3.531], [4.8, 2.4]], id: 'end', color: 'pink', fill: true}},
              {text: '(b) Pressure now $2000$ N/m². Area of the end?', id: 'tb'}]},
          {say: 'Area is force over pressure: nine hundred and sixty over two thousand is nought point four eight square metres.',
            do: [{math: 'A = 960 \\div 2000 = 0.48\\text{ m}^2', id: 'b'}, {box: 'b'}]},
          {say: 'Check: double the pressure means half the area.',
            do: [{math: '\\tfrac{1}{2} \\times 0.96 = 0.48 \\quad \\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap: bracket fractions and estimate, keep every digit until the end, and turn decimal hours into minutes by multiplying by sixty.',
            do: [{title: 'Recap'}, {list: ['Fraction: brackets round the top and the bottom; estimate to check', 'Keep every digit; round only the final answer', 'Hours: decimal part $\\times 60$ = minutes. Money: $2$ d.p.']}]},
          {say: 'Density is mass over volume, and pressure is force over area. Let the units guide you.',
            do: [{math: '\\text{density} = \\text{mass} \\div \\text{volume} \\qquad \\text{pressure} = \\text{force} \\div \\text{area}', id: 'f1'}, {box: 'f1'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
