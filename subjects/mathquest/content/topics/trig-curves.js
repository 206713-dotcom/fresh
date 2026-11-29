// Exact values, trig graphs and equations (0580 E6.3, E6.4; 0607 E7.3, E7.4): exact sin/cos at 0°, 30°, 45°,
// 60°, 90° and tan at 0°, 30°, 45°, 60° from the two special triangles; the graphs of y = sin x, cos x, tan x for
// 0° ≤ x ≤ 360° (shape, range, repeats, asymptotes); solving sin x = k, cos x = k, tan x = k (after rearranging)
// in that range. Right-angled SOH CAH TOA is `right-trig`; obtuse angles in the sine/cosine rules are
// `oblique-trig`; stretched and shifted trig graphs belong to Additional Maths (`trig-identities` and later).
import {tex, gcd, roundTo, sigfig} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const FN = {sin: '\\sin', cos: '\\cos', tan: '\\tan'};
const COL = {sin: 'blue', cos: 'yellow', tan: 'green'};
const RAD = Math.PI / 180;
const T = {sin: x => Math.sin(x * RAD), cos: x => Math.cos(x * RAD), tan: x => Math.tan(x * RAD)};
const INV = {sin: k => Math.asin(k) / RAD, cos: k => Math.acos(k) / RAD, tan: k => Math.atan(k) / RAD};
const RANGE = '$0^\\circ \\le x \\le 360^\\circ$';
/** 30 → '30^\circ' (TeX, no $). */
const deg = n => `${tex.num(n)}^\\circ`;
/** Calculator display, truncated: 19.4712… → '19.471\ldots' (sign kept). */
const calc = x => `${x < 0 ? '-' : ''}${(Math.floor(Math.abs(x) * 1000 + 1e-9) / 1000).toFixed(3)}\\ldots`;
/** p/q in lowest terms as TeX: −2/6 → '-\frac{1}{3}', 4/2 → '2'. */
function frac(p, q) {
  const g = gcd(p, q) || 1;
  p /= g; q /= g;
  if (q < 0) { p = -p; q = -q; }
  return q === 1 ? tex.num(p) : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`;
}
/** A number ×10 that is (almost) whole would not test rounding to 1 d.p. */
const tooRound = x => Math.abs(x * 10 - Math.round(x * 10)) < 1e-6;

// Exact values as [n, d, s] meaning (n/d)·√s.
const EXACT = {
  sin: {0: [0, 1, 1], 30: [1, 2, 1], 45: [1, 2, 2], 60: [1, 2, 3], 90: [1, 1, 1]},
  cos: {0: [1, 1, 1], 30: [1, 2, 3], 45: [1, 2, 2], 60: [1, 2, 1], 90: [0, 1, 1]},
  tan: {0: [0, 1, 1], 30: [1, 3, 3], 45: [1, 1, 1], 60: [1, 1, 3]}
};
/** (n/d)√s in lowest terms: {tex, plain (parser syntax), value, rational, n, d}. */
function surd(n, d, s) {
  const g = gcd(n, d) || 1;
  n /= g; d /= g;
  const value = (n / d) * Math.sqrt(s), sign = n < 0 ? '-' : '', a = Math.abs(n);
  if (s === 1) return {tex: d === 1 ? tex.num(n) : `${sign}\\frac{${a}}{${d}}`, plain: d === 1 ? `${n}` : `${n}/${d}`, value, rational: true, n, d};
  const top = `${a === 1 ? '' : a}\\sqrt{${s}}`;
  return {tex: `${sign}${d === 1 ? top : `\\frac{${top}}{${d}}`}`, plain: `${sign}${a === 1 ? '' : `${a}*`}sqrt(${s})${d === 1 ? '' : `/${d}`}`, value, rational: false, n, d};
}

/** Both solutions of f(x) = k in 0°–360° (k strictly between −1 and 1 for sin/cos, k ≠ 0), ascending. */
function solve(f, k) {
  const P = INV[f](k);
  let xs;
  if (f === 'sin') xs = k > 0 ? [P, 180 - P] : [180 - P, 360 + P];
  else if (f === 'cos') xs = [P, 360 - P];
  else xs = k > 0 ? [P, P + 180] : [P + 180, P + 360];
  return {P, xs};
}
/** Solution lines from the calculator angle P to both answers; `show` formats an angle (exact or 19.471…). */
function partnerSteps(f, k, P, show) {
  const d = x => `${show(x)}^\\circ`;
  if (f === 'sin' && k > 0) return [`The sine wave is symmetrical about $90^\\circ$, so the second solution is $180^\\circ - ${d(P)} = ${d(180 - P)}$.`];
  if (f === 'sin') return [`$${d(P)}$ is outside the range. Sine is negative between $180^\\circ$ and $360^\\circ$, and the key angle is $${d(-P)}$.`,
    `$x = 180^\\circ + ${d(-P)} = ${d(180 - P)}$ or $x = 360^\\circ - ${d(-P)} = ${d(360 + P)}$`];
  if (f === 'cos') return [`The cosine wave is symmetrical about $180^\\circ$, so the second solution is $360^\\circ - ${d(P)} = ${d(360 - P)}$.`];
  if (k > 0) return [`Tangent repeats every $180^\\circ$, so the second solution is $${d(P)} + 180^\\circ = ${d(P + 180)}$.`];
  return [`$${d(P)}$ is outside the range. Tangent repeats every $180^\\circ$, so add $180^\\circ$ and $360^\\circ$.`,
    `$x = ${d(P)} + 180^\\circ = ${d(P + 180)}$ or $x = ${d(P)} + 360^\\circ = ${d(P + 360)}$`];
}
const whole = x => tex.num(Math.round(x) || 0);
const oneDp = x => roundTo(x, 1).toFixed(1);

/** Practice-card graph of one or more of sin/cos/tan for 0°–360° (tan: dashed asymptotes unless asym is false). */
function trigGraph(fs, extra = [], asym = true) {
  const hasTan = fs.includes('tan');
  const items = fs.map(f => ({fn: `${f}d(x)`, domain: [0, 360], color: COL[f], label: `$y = ${FN[f]} x$`}));
  if (hasTan && asym) items.push({seg: [[90, -4.4], [90, 4.4]], color: 'muted', dashed: true}, {seg: [[270, -4.4], [270, 4.4]], color: 'muted', dashed: true});
  return {view: hasTan ? [-30, 380, -4.5, 4.5] : [-30, 380, -1.6, 1.6], axes: true, grid: true, ticks: hasTan ? [90, 1] : [90, 0.5],
    axisLabels: ['x', 'y'], items: [...items, ...extra]};
}

// The exact-value table built up in the video (phantoms keep its width while columns are filled in).
const V30 = ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}', '\\frac{1}{\\sqrt{3}}'];
const V45 = ['\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{2}}{2}', '1'];
const V60 = ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}', '\\sqrt{3}'];
const ph = col => col.map(v => `\\phantom{${v}}`);
const exactTable = (a, b, c) => `\\begin{array}{c|ccc} & 30^\\circ & 45^\\circ & 60^\\circ \\\\ \\hline \\sin & ${a[0]} & ${b[0]} & ${c[0]} \\\\ \\cos & ${a[1]} & ${b[1]} & ${c[1]} \\\\ \\tan & ${a[2]} & ${b[2]} & ${c[2]} \\end{array}`;

// Video figures. The circle-and-wave picture: unit circle at the origin, the wave's axes start at x = 2 with
// 60° per unit, so the height of the point and the height of the wave share one scale.
const WAVE_AXES = [
  {vector: [[1.85, 0], [8.65, 0]], color: 'muted'}, {vector: [[2, -1.3], [2, 1.4]], color: 'muted'},
  {seg: [[3.5, -0.06], [3.5, 0.06]], color: 'muted'}, {seg: [[5, -0.06], [5, 0.06]], color: 'muted'},
  {seg: [[6.5, -0.06], [6.5, 0.06]], color: 'muted'}, {seg: [[8, -0.06], [8, 0.06]], color: 'muted'},
  {seg: [[1.94, 1], [2.06, 1]], color: 'muted'}, {seg: [[1.94, -1], [2.06, -1]], color: 'muted'},
  {label: [3.5, 0], text: '$90^\\circ$', anchor: 's'}, {label: [5, 0], text: '$180^\\circ$', anchor: 'sw'},
  {label: [6.5, 0], text: '$270^\\circ$', anchor: 'n'}, {label: [8, 0], text: '$360^\\circ$', anchor: 'n'},
  {label: [2, 1], text: '$1$', anchor: 'w'}, {label: [2, -1], text: '$-1$', anchor: 'w'}
];
const SC = {view: [-30, 380, -1.6, 1.6], axes: true, grid: true, ticks: [90, 0.5], axisLabels: ['x', 'y']};
const TN = {view: [-30, 380, -4.5, 4.5], axes: true, grid: true, ticks: [90, 1], axisLabels: ['x', 'y']};
const SIN = {fn: 'sind(x)', domain: [0, 360], color: 'blue', label: '$y = \\sin x$'};
const COS = {fn: 'cosd(x)', domain: [0, 360], color: 'yellow', label: '$y = \\cos x$'};
const TAN = {fn: 'tand(x)', domain: [0, 360], color: 'green', label: '$y = \\tan x$'};
const ASYM = [{seg: [[90, -4.4], [90, 4.4]], id: 'as1', color: 'muted', dashed: true}, {seg: [[270, -4.4], [270, 4.4]], id: 'as2', color: 'muted', dashed: true}];
/** A solution point on the line y = k with a dashed drop to the x-axis. */
const drop = (x, y) => [{point: [x, y], color: 'pink'}, {seg: [[x, y], [x, 0]], color: 'pink', dashed: true}];

export default {
  id: 'trig-curves',
  title: 'Exact values, trig graphs and equations',
  unit: 'trigonometry',
  tier: 'extended',
  requires: ['right-trig', 'number-indices'],
  syllabus: {'0580': ['E6.3', 'E6.4'], '0607': ['E7.3', 'E7.4']},
  summary: 'Know the exact trig values, sketch the sine, cosine and tangent graphs, and use them to find every solution of a trig equation.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Sine, cosine and tangent are not only for triangles: they describe anything that goes round or up and down, from a big wheel to the tides. A few exact values and the shapes of the three graphs let you find **every** solution of a trig equation, not just the one your calculator shows.',
    sections: [
      {
        title: 'Exact values from two triangles',
        body: [
          'Cut an equilateral triangle with sides $2$ in half. Each half has angles $30^\\circ$, $60^\\circ$ and $90^\\circ$, a base of $1$, a hypotenuse of $2$ and, by Pythagoras, a height of $\\sqrt{2^2 - 1^2} = \\sqrt{3}$.',
          'A right-angled triangle with two sides of $1$ has two $45^\\circ$ angles and a hypotenuse of $\\sqrt{1^2 + 1^2} = \\sqrt{2}$.',
          'Reading opposite, adjacent and hypotenuse from these triangles gives the **exact values**: $$\\begin{array}{c|ccccc} & 0^\\circ & 30^\\circ & 45^\\circ & 60^\\circ & 90^\\circ \\\\ \\hline \\sin & 0 & \\frac{1}{2} & \\frac{\\sqrt{2}}{2} & \\frac{\\sqrt{3}}{2} & 1 \\\\ \\cos & 1 & \\frac{\\sqrt{3}}{2} & \\frac{\\sqrt{2}}{2} & \\frac{1}{2} & 0 \\\\ \\tan & 0 & \\frac{1}{\\sqrt{3}} & 1 & \\sqrt{3} & \\text{--} \\end{array}$$',
          '$\\frac{1}{\\sqrt{2}}$ and $\\frac{\\sqrt{2}}{2}$ are the same number (multiply the top and bottom by $\\sqrt{2}$), and so are $\\frac{1}{\\sqrt{3}}$ and $\\frac{\\sqrt{3}}{3}$. Either form is fine.'
        ],
        tip: 'A pattern for sine at $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$: $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$. Cosine is the same list backwards, and $\\tan = \\sin \\div \\cos$.'
      },
      {
        title: 'The sine and cosine graphs',
        body: [
          'Picture a point going round a circle of radius $1$, at an angle $x$ measured anticlockwise from the right. The right-angled triangle under it has hypotenuse $1$, so its height is $\\sin x$ and its distance across is $\\cos x$. As the point goes round, each of these traces out a wave.',
          '$y = \\sin x$ starts at $0$, rises to $1$ at $90^\\circ$, falls through $0$ at $180^\\circ$ to $-1$ at $270^\\circ$, and is back to $0$ at $360^\\circ$. $y = \\cos x$ is the same wave $90^\\circ$ earlier: $1$ at $0^\\circ$, $0$ at $90^\\circ$, $-1$ at $180^\\circ$, $0$ at $270^\\circ$ and $1$ at $360^\\circ$.',
          'Both waves stay between $-1$ and $1$ and repeat every $360^\\circ$. So equations such as $\\sin x = 2$ or $\\cos x = -1.5$ have **no** solutions.'
        ],
        tip: 'The sine wave is symmetrical about $x = 90^\\circ$ (and about $x = 270^\\circ$), so $\\sin(180^\\circ - x) = \\sin x$. The cosine wave is symmetrical about $x = 180^\\circ$, so $\\cos(360^\\circ - x) = \\cos x$.'
      },
      {
        title: 'The tangent graph',
        body: [
          'In the circle picture, tan is opposite over adjacent, so $\\tan x = \\dfrac{\\sin x}{\\cos x}$. Where $\\cos x = 0$, at $90^\\circ$ and $270^\\circ$, tan has no value. The graph has vertical **asymptotes** there: lines it gets closer and closer to but never touches.',
          '$y = \\tan x$ is $0$ at $0^\\circ$, $180^\\circ$ and $360^\\circ$, equals $1$ at $45^\\circ$, and repeats every $180^\\circ$. Unlike sine and cosine, it can take any value at all.'
        ],
        tip: 'To sketch $y = \\tan x$, draw the asymptotes $x = 90^\\circ$ and $x = 270^\\circ$ first as dashed lines, then draw each branch rising from left to right towards them.'
      },
      {
        title: 'Solving trig equations',
        body: [
          'To solve an equation such as $2\\cos x + 1 = 0$ for $0^\\circ \\le x \\le 360^\\circ$, rearrange to get the trig function on its own, $\\cos x = -\\tfrac{1}{2}$. Then find one angle from the exact values or with the inverse key on your calculator: $\\cos^{-1}(-\\tfrac{1}{2}) = 120^\\circ$.',
          'The calculator gives only one angle, but a horizontal line usually crosses the sine or cosine wave **twice** between $0^\\circ$ and $360^\\circ$. Use the symmetry of the graph to find the partner: here $360^\\circ - 120^\\circ = 240^\\circ$.',
          'For a negative number, $\\sin^{-1}$ and $\\tan^{-1}$ give a negative angle, which is outside the range. Use it (without the sign) as a key angle, and read the solutions from the part of the graph below the axis.'
        ],
        formula: '\\sin x = k:\\ x,\\ 180^\\circ - x \\qquad \\cos x = k:\\ x,\\ 360^\\circ - x \\qquad \\tan x = k:\\ x,\\ x + 180^\\circ',
        tip: 'Sketch the graph with the line $y = k$ before you start. It shows how many solutions to expect and roughly where they are, which is a quick check on your answers.'
      }
    ],
    keyFacts: [
      {label: 'Exact values at $30^\\circ$', tex: '\\sin 30^\\circ = \\tfrac{1}{2},\\ \\cos 30^\\circ = \\tfrac{\\sqrt{3}}{2},\\ \\tan 30^\\circ = \\tfrac{1}{\\sqrt{3}}'},
      {label: 'Exact values at $45^\\circ$', tex: '\\sin 45^\\circ = \\cos 45^\\circ = \\tfrac{\\sqrt{2}}{2},\\ \\tan 45^\\circ = 1'},
      {label: 'Exact values at $60^\\circ$', tex: '\\sin 60^\\circ = \\tfrac{\\sqrt{3}}{2},\\ \\cos 60^\\circ = \\tfrac{1}{2},\\ \\tan 60^\\circ = \\sqrt{3}'},
      {label: 'Sine solutions come in pairs', tex: '\\sin(180^\\circ - x) = \\sin x'},
      {label: 'Cosine solutions come in pairs', tex: '\\cos(360^\\circ - x) = \\cos x'},
      {label: 'Tangent repeats every $180^\\circ$ (asymptotes at $90^\\circ$, $270^\\circ$)', tex: '\\tan(x + 180^\\circ) = \\tan x'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Exact values from a triangle',
      level: 1,
      question: 'Without a calculator, find the exact value of $\\sin 60^\\circ \\times \\cos 30^\\circ + \\tan 45^\\circ$.',
      steps: [
        {text: 'Sketch half of an equilateral triangle with sides $2$. Its base is $1$, its hypotenuse is $2$, and by Pythagoras its height is $\\sqrt{2^2 - 1^2} = \\sqrt{3}$.', tex: '\\text{sides } 1,\\ \\sqrt{3},\\ 2 \\qquad \\text{angles } 30^\\circ,\\ 60^\\circ,\\ 90^\\circ'},
        {text: 'The side opposite $60^\\circ$ is $\\sqrt{3}$, and it is also the side adjacent to $30^\\circ$. So these two ratios are equal.', tex: '\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}, \\qquad \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}'},
        {text: 'In a right-angled triangle with two $45^\\circ$ angles, the two shorter sides are equal, so opposite ÷ adjacent is $1$.', tex: '\\tan 45^\\circ = 1'},
        {text: 'Substitute and work it out. A square root times itself gives the number inside: $\\sqrt{3} \\times \\sqrt{3} = 3$.', tex: '\\frac{\\sqrt{3}}{2} \\times \\frac{\\sqrt{3}}{2} + 1 = \\frac{3}{4} + 1 = \\frac{7}{4}'}
      ],
      answer: '$\\dfrac{7}{4}$ (or $1\\tfrac{3}{4}$)'
    },
    {
      title: 'Solving with the sine graph',
      level: 2,
      question: 'Solve $2\\sin x + 1 = 0$ for $0^\\circ \\le x \\le 360^\\circ$.',
      steps: [
        {text: 'Get $\\sin x$ on its own: subtract $1$, then divide by $2$.', tex: '\\sin x = -\\tfrac{1}{2}'},
        {text: 'The value is between $-1$ and $1$, so there are solutions. Ignoring the sign, $\\sin 30^\\circ = \\tfrac{1}{2}$, so the key angle is $30^\\circ$.'},
        {text: 'Sketch $y = \\sin x$ and the line $y = -\\tfrac{1}{2}$. The line is below the axis, so it meets the wave where sine is negative: twice, between $180^\\circ$ and $360^\\circ$.'},
        {text: 'The dip below the axis is symmetrical about $270^\\circ$, so the crossings are $30^\\circ$ after $180^\\circ$ and $30^\\circ$ before $360^\\circ$.', tex: 'x = 180^\\circ + 30^\\circ = 210^\\circ \\quad\\text{or}\\quad x = 360^\\circ - 30^\\circ = 330^\\circ'},
        {text: 'Check with a calculator: $\\sin 210^\\circ = -0.5$ and $\\sin 330^\\circ = -0.5$. The calculator\'s own answer, $\\sin^{-1}(-0.5) = -30^\\circ$, is outside the range.'}
      ],
      answer: '$x = 210^\\circ$ or $x = 330^\\circ$'
    },
    {
      title: 'Exam-style: an equation that needs a calculator',
      level: 3,
      question: 'Solve $5\\cos x + 2 = 0$ for $0^\\circ \\le x \\le 360^\\circ$. Give your answers correct to 1 decimal place.',
      steps: [
        {text: 'Rearrange: subtract $2$, then divide by $5$.', tex: '\\cos x = -\\frac{2}{5} = -0.4'},
        {text: 'Use inverse cos on the calculator. For cosine it always gives an angle between $0^\\circ$ and $180^\\circ$, so this one is in the range.', tex: 'x = \\cos^{-1}(-0.4) = 113.578\\ldots^\\circ'},
        {text: 'The cosine wave is symmetrical about $180^\\circ$, so the second solution is the same distance before $360^\\circ$ as the first is after $0^\\circ$.', tex: 'x = 360^\\circ - 113.578\\ldots^\\circ = 246.421\\ldots^\\circ'},
        {text: 'Round only at the end, so that the second answer is not thrown off by an early rounding.', tex: 'x = 113.6^\\circ \\quad\\text{or}\\quad x = 246.4^\\circ'},
        {text: 'Sense check: $\\cos x$ is negative between $90^\\circ$ and $270^\\circ$, and both answers lie in that interval.'}
      ],
      answer: '$x = 113.6^\\circ$ or $x = 246.4^\\circ$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Solving $\\sin x = 0.5$ and stopping at the calculator\'s answer: $x = 30^\\circ$.',
      right: '$x = 30^\\circ$ or $x = 180^\\circ - 30^\\circ = 150^\\circ$.',
      why: 'The calculator gives only one angle, but the line $y = 0.5$ crosses the sine wave twice between $0^\\circ$ and $360^\\circ$. Check: $\\sin 150^\\circ = 0.5$ as well.'
    },
    {
      wrong: 'Solving $\\tan x = -1$ and writing $x = -45^\\circ$.',
      right: '$x = 135^\\circ$ or $x = 315^\\circ$.',
      why: '$-45^\\circ$ is outside the range $0^\\circ \\le x \\le 360^\\circ$. Tangent repeats every $180^\\circ$, so add $180^\\circ$ and $360^\\circ$: $-45^\\circ + 180^\\circ = 135^\\circ$ and $-45^\\circ + 360^\\circ = 315^\\circ$.'
    },
    {
      wrong: 'Using the sine partner for cosine: $\\cos x = 0.5$, so $x = 60^\\circ$ or $x = 180^\\circ - 60^\\circ = 120^\\circ$.',
      right: '$x = 60^\\circ$ or $x = 360^\\circ - 60^\\circ = 300^\\circ$.',
      why: 'Test it: $\\cos 120^\\circ = -0.5$, not $0.5$. The cosine wave is symmetrical about $180^\\circ$, not $90^\\circ$, so its partner is $360^\\circ - x$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Write down the exact value of $\\cos 30^\\circ$.',
      answer: {type: 'expr', value: 'sqrt(3)/2', vars: []},
      hint: 'Use half of an equilateral triangle with sides $2$. Which side is adjacent to the $30^\\circ$ angle?',
      solution: ['Half of an equilateral triangle with sides $2$ has sides $1$, $\\sqrt{3}$ and $2$, with the $30^\\circ$ angle at the top.', 'The side adjacent to $30^\\circ$ is $\\sqrt{3}$ and the hypotenuse is $2$.', '$\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'What is the exact value of $\\tan 60^\\circ$?',
      answer: {type: 'mcq', choices: ['$\\sqrt{3}$', '$\\dfrac{\\sqrt{3}}{2}$', '$\\dfrac{1}{\\sqrt{3}}$', '$\\dfrac{1}{2}$'], correct: 0,
        why: {1: 'That is $\\sin 60^\\circ$ (opposite over hypotenuse). Tangent is opposite over adjacent.',
          2: 'That is $\\tan 30^\\circ$: you used adjacent over opposite for $60^\\circ$.',
          3: 'That is $\\cos 60^\\circ$ (adjacent over hypotenuse).'}},
      hint: 'Tangent is opposite ÷ adjacent. In half of an equilateral triangle with sides $2$, which sides are opposite and adjacent to $60^\\circ$?',
      solution: ['In the half-equilateral triangle, the side opposite $60^\\circ$ is $\\sqrt{3}$ and the side adjacent to it is $1$.', '$\\tan 60^\\circ = \\dfrac{\\sqrt{3}}{1} = \\sqrt{3}$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Without a calculator, find the value of $4\\sin 30^\\circ + \\tan 45^\\circ$.',
      answer: {type: 'number', value: 3},
      hint: 'Replace each trig value by its exact value first.',
      solution: ['$\\sin 30^\\circ = \\tfrac{1}{2}$ and $\\tan 45^\\circ = 1$.', '$4 \\times \\tfrac{1}{2} + 1 = 2 + 1 = 3$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The graph of $y = \\cos x$ for $0^\\circ \\le x \\le 360^\\circ$ is shown. Write down the coordinates of the lowest point on the graph.',
      figure: trigGraph(['cos']),
      answer: {type: 'point', value: [180, -1]},
      hint: 'Find the bottom of the wave, then read down to the $x$-axis and across to the $y$-axis.',
      solution: ['The smallest value of $\\cos x$ is $-1$.', 'It happens at $x = 180^\\circ$, so the lowest point is $(180, -1)$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The graph of $y = \\tan x$ repeats itself every $p$ degrees. Find $p$.',
      answer: {type: 'number', value: 180, unit: '°'},
      hint: 'Picture the graph between two neighbouring asymptotes. How far along is the next identical branch?',
      solution: ['$\\tan x = 0$ at $0^\\circ$, $180^\\circ$ and $360^\\circ$, and the branches between the asymptotes are identical.', 'So the graph repeats every $180^\\circ$: $p = 180$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Which of these could **not** be a value of $\\sin x$?',
      answer: {type: 'mcq', choices: ['$1.2$', '$-0.9$', '$-1$', '$0.99$'], correct: 0,
        why: {1: 'Sine can be negative: the wave is below the axis between $180^\\circ$ and $360^\\circ$, and $-0.9$ is above its lowest value.',
          2: '$\\sin 270^\\circ = -1$: it is the lowest point of the wave, so $-1$ is possible.',
          3: '$0.99$ is between $-1$ and $1$, just below the top of the wave, so it is possible.'}},
      hint: 'Think of the sine wave: how high and how low does it go?',
      solution: ['The sine wave stays between $-1$ and $1$: $-1 \\le \\sin x \\le 1$.', '$1.2$ is bigger than $1$, so $\\sin x = 1.2$ has no solutions.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Solve $\\sin x = \\dfrac{\\sqrt{3}}{2}$ for $0^\\circ \\le x \\le 360^\\circ$.',
      answer: {type: 'set', values: [60, 120]},
      hint: 'Which special angle has this sine? Then use the symmetry of the sine wave about $90^\\circ$.',
      solution: ['From the exact values, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, so $x = 60^\\circ$ is one solution.', 'The sine wave is symmetrical about $90^\\circ$, so the other is $180^\\circ - 60^\\circ = 120^\\circ$.', '$x = 60^\\circ$ or $x = 120^\\circ$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Solve $2\\cos x - \\sqrt{3} = 0$ for $0^\\circ \\le x \\le 360^\\circ$.',
      answer: {type: 'set', values: [30, 330]},
      hint: 'Get $\\cos x$ on its own first. Then use the exact values and the symmetry of the cosine wave about $180^\\circ$.',
      solution: ['$2\\cos x = \\sqrt{3}$, so $\\cos x = \\frac{\\sqrt{3}}{2}$.', '$\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, so $x = 30^\\circ$ is one solution.', 'The cosine wave is symmetrical about $180^\\circ$: the other is $360^\\circ - 30^\\circ = 330^\\circ$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Solve $\\tan x = -1$ for $0^\\circ \\le x \\le 360^\\circ$.',
      answer: {type: 'set', values: [135, 315]},
      hint: '$\\tan 45^\\circ = 1$. Where is the tangent graph negative?',
      solution: ['The key angle is $45^\\circ$, because $\\tan 45^\\circ = 1$. (A calculator gives $\\tan^{-1}(-1) = -45^\\circ$, which is outside the range.)', 'Tangent is negative between $90^\\circ$ and $180^\\circ$, and again between $270^\\circ$ and $360^\\circ$.', '$x = 180^\\circ - 45^\\circ = 135^\\circ$ or $x = 360^\\circ - 45^\\circ = 315^\\circ$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The graph of $y = \\cos x$ and a line $y = k$ are shown. One solution of $\\cos x = k$ is $x = 50^\\circ$. What is the other solution between $0^\\circ$ and $360^\\circ$?',
      figure: trigGraph(['cos'], [{fn: String(roundTo(Math.cos(50 * RAD), 4)), color: 'orange', label: '$y = k$', labelAt: 200}, {point: [50, Math.cos(50 * RAD)], color: 'pink'}]),
      answer: {type: 'mcq', choices: ['$310^\\circ$', '$130^\\circ$', '$230^\\circ$', '$40^\\circ$'], correct: 0,
        why: {1: '$180^\\circ - x$ is the partner for **sine**. $\\cos 130^\\circ$ is negative, but $k$ is positive.',
          2: 'Adding $180^\\circ$ is the rule for **tangent**. $\\cos 230^\\circ$ is negative.',
          3: '$\\sin 40^\\circ = \\cos 50^\\circ$, but you need another angle with the same **cosine**, and $\\cos 40^\\circ \\ne \\cos 50^\\circ$.'}},
      hint: 'The cosine wave is symmetrical about $180^\\circ$. Where does the line meet the wave again?',
      solution: ['The cosine graph is symmetrical about $x = 180^\\circ$.', 'So the other crossing is as far before $360^\\circ$ as the first is after $0^\\circ$: $360^\\circ - 50^\\circ = 310^\\circ$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The graph of $y = \\tan x$ for $0^\\circ \\le x \\le 360^\\circ$ is shown. Write down the equations of its two asymptotes.',
      figure: trigGraph(['tan'], [], false),
      answer: {type: 'set', values: [90, 270]},
      hint: 'An asymptote is a vertical line that the graph gets closer and closer to but never touches. Where does $\\cos x = 0$?',
      solution: ['$\\tan x = \\dfrac{\\sin x}{\\cos x}$ has no value where $\\cos x = 0$.', 'That happens at $90^\\circ$ and $270^\\circ$, so the asymptotes are the lines $x = 90$ and $x = 270$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Find the exact value of $\\dfrac{\\sin 60^\\circ}{\\tan 30^\\circ}$.',
      answer: {type: 'number', value: 1.5, exact: '3/2'},
      hint: 'Replace each one by its exact value. Dividing by a fraction is the same as multiplying by its reciprocal.',
      solution: ['$\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ and $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$.', '$\\dfrac{\\sqrt{3}}{2} \\div \\dfrac{1}{\\sqrt{3}} = \\dfrac{\\sqrt{3}}{2} \\times \\sqrt{3} = \\dfrac{3}{2}$']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'Solve $3\\sin x + 1 = 0$ for $0^\\circ \\le x \\le 360^\\circ$. Give your answers correct to 1 decimal place.',
      answer: {type: 'set', values: [180 + INV.sin(1 / 3), 360 - INV.sin(1 / 3)], dp: 1},
      hint: 'Get $\\sin x$ on its own. The calculator\'s angle will be negative: use it without the sign as a key angle, and look where the sine wave is below the axis.',
      solution: ['$3\\sin x = -1$, so $\\sin x = -\\frac{1}{3}$.', '$\\sin^{-1}(-\\frac{1}{3}) = -19.471\\ldots^\\circ$ is outside the range. The key angle is $19.471\\ldots^\\circ$.',
        'Sine is negative between $180^\\circ$ and $360^\\circ$: $x = 180^\\circ + 19.471\\ldots^\\circ = 199.471\\ldots^\\circ$ or $x = 360^\\circ - 19.471\\ldots^\\circ = 340.528\\ldots^\\circ$', '$x = 199.5^\\circ$ or $x = 340.5^\\circ$ (1 d.p.)']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Given that $\\sin 40^\\circ = 0.643$, correct to 3 significant figures, find the two angles $x$ between $0^\\circ$ and $360^\\circ$ for which $\\sin x = -0.643$.',
      answer: {type: 'set', values: [220, 320]},
      hint: 'Sketch the sine wave. Where is it as far below the axis as it is above the axis at $40^\\circ$?',
      solution: ['$\\sin x$ is negative, so $x$ is between $180^\\circ$ and $360^\\circ$, with key angle $40^\\circ$.', 'The dip below the axis has the same shape as the hump above it, $180^\\circ$ later: $x = 180^\\circ + 40^\\circ = 220^\\circ$.', 'The dip is symmetrical about $270^\\circ$: $x = 360^\\circ - 40^\\circ = 320^\\circ$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The graphs of $y = \\sin x$ and $y = \\cos x$ for $0^\\circ \\le x \\le 360^\\circ$ are shown. Find the exact values of $x$ where the two graphs cross.',
      figure: trigGraph(['sin', 'cos']),
      answer: {type: 'set', values: [45, 225]},
      hint: 'Where the graphs cross, $\\sin x = \\cos x$. Which special angle has equal sine and cosine?',
      solution: ['Where the graphs cross, $\\sin x = \\cos x$.', '$\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$, so $x = 45^\\circ$ is one crossing.',
        'Dividing $\\sin x = \\cos x$ by $\\cos x$ gives $\\tan x = 1$, and tangent repeats every $180^\\circ$: the other crossing is $x = 45^\\circ + 180^\\circ = 225^\\circ$.', 'Check: $\\sin 225^\\circ = \\cos 225^\\circ = -\\frac{\\sqrt{2}}{2}$ $\\checkmark$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'A seat on a big wheel is $h$ metres above the ground, where $h = 20 - 18\\cos x$ and $x^\\circ$ is the angle the wheel has turned through since the seat was at the bottom. Find the values of $x$, for $0 \\le x \\le 360$, when the seat is $11$ m above the ground.',
      answer: {type: 'set', values: [60, 300]},
      hint: 'Substitute $h = 11$ and rearrange to get $\\cos x$ on its own.',
      solution: ['$20 - 18\\cos x = 11$, so $18\\cos x = 9$ and $\\cos x = \\frac{1}{2}$.', '$\\cos 60^\\circ = \\frac{1}{2}$, so $x = 60$: the seat is on its way up.', 'The cosine wave is symmetrical about $180^\\circ$: $x = 360 - 60 = 300$, on the way down.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Exact value of k·sin/cos/tan at a special angle
      id: 'g-exact', level: 1,
      make(r) {
        const f = r.pick(['sin', 'cos', 'tan', 'sin', 'cos']);
        let a = r.pick(f === 'tan' ? [0, 30, 45, 60] : [0, 30, 45, 60, 90]);
        const k = r.pick([1, 1, 2, 2, 4, 6]);
        if (k > 1 && (a === 0 || a === 90)) a = r.pick([30, 45, 60]);
        const [n, d, s] = EXACT[f][a];
        const base = surd(n, d, s), val = surd(k * n, d, s);
        const what = `${k > 1 ? k : ''}${FN[f]} ${deg(a)}`;
        const ask = r.pick(['Write down the exact value of', 'Without using a calculator, find the exact value of', 'Find the exact value of']);
        const hint = a === 45 ? 'Sketch a right-angled triangle with two $45^\\circ$ angles and both shorter sides one unit long. Its hypotenuse is $\\sqrt{2}$.'
          : a === 30 || a === 60 ? 'Sketch half of an equilateral triangle with sides $2$: its sides are one unit, $\\sqrt{3}$ and $2$, and its angles are $30^\\circ$, $60^\\circ$ and $90^\\circ$.'
            : `Picture the graph of $y = ${FN[f]} x$. Where is it at $${deg(a)}$?`;
        const why = a === 0 || a === 90 ? `The graph of $y = ${FN[f]} x$ is at height $${base.tex}$ when $x = ${deg(a)}$.`
          : a === 45 ? 'In the $45^\\circ$ triangle the shorter sides are both $1$ and the hypotenuse is $\\sqrt{2}$.'
            : `In the half-equilateral triangle the side opposite $${deg(a)}$ is ${a === 30 ? '$1$' : '$\\sqrt{3}$'}, the side adjacent is ${a === 30 ? '$\\sqrt{3}$' : '$1$'} and the hypotenuse is $2$.`;
        const raw = {sin: {30: '\\frac{1}{2}', 45: '\\frac{1}{\\sqrt{2}}', 60: '\\frac{\\sqrt{3}}{2}'}, cos: {30: '\\frac{\\sqrt{3}}{2}', 45: '\\frac{1}{\\sqrt{2}}', 60: '\\frac{1}{2}'},
          tan: {30: '\\frac{1}{\\sqrt{3}}', 45: '\\frac{1}{1}', 60: '\\frac{\\sqrt{3}}{1}'}}[f][a];
        const solution = [why, raw && raw !== base.tex ? `$${FN[f]} ${deg(a)} = ${raw} = ${base.tex}$` : `$${FN[f]} ${deg(a)} = ${base.tex}$`];
        if (k > 1) solution.push(`$${k} \\times ${base.tex} = ${val.tex}$`);
        return {
          level: 1, calc: false,
          prompt: `${ask} $${what}$.`,
          answer: val.rational ? {type: 'number', value: val.value, ...(val.d !== 1 ? {exact: `${val.n}/${val.d}`} : {})} : {type: 'expr', value: val.plain, vars: []},
          hint, solution
        };
      }
    },
    {
      // Read a key feature off the graph of sin, cos or tan
      id: 'g-features', level: 1,
      make(r) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const f = r.pick(['sin', 'cos']), x0 = r.pick([0, 90, 180, 270, 360]);
          const y0 = Math.round(T[f](x0)) || 0;
          return {
            level: 1, calc: false,
            prompt: `The graph of $y = ${FN[f]} x$ for ${RANGE} is shown. Use the graph to write down the value of $${FN[f]} ${deg(x0)}$.`,
            figure: trigGraph([f]),
            answer: {type: 'number', value: y0},
            hint: `Find $${x0}$ on the $x$-axis and read the height of the graph there.`,
            solution: [`At $x = ${deg(x0)}$ the graph is at height $${y0}$.`, `So $${FN[f]} ${deg(x0)} = ${y0}$.`]
          };
        }
        if (kind === 1) {
          const [f, word, x, y] = r.pick([['sin', 'highest', 90, 1], ['sin', 'lowest', 270, -1], ['cos', 'lowest', 180, -1]]);
          return {
            level: 1, calc: false,
            prompt: `The graph of $y = ${FN[f]} x$ for ${RANGE} is shown. Write down the coordinates of the ${word} point on the graph.`,
            figure: trigGraph([f]),
            answer: {type: 'point', value: [x, y]},
            hint: `Find the ${word === 'highest' ? 'top' : 'bottom'} of the wave, then read down to the $x$-axis and across to the $y$-axis.`,
            solution: [`The ${word === 'highest' ? 'largest' : 'smallest'} value of $${FN[f]} x$ is $${y}$, at $x = ${deg(x)}$.`, `So the ${word} point is $(${x}, ${y})$.`]
          };
        }
        if (kind === 2) {
          const f = r.pick(['sin', 'cos', 'tan', 'tan']);
          const asym = f === 'tan' && r.chance(0.5);
          const xs = asym || f === 'cos' ? [90, 270] : [0, 180, 360];
          const list = xs.map(deg).join(',\\ ');
          return {
            level: 1, calc: false,
            prompt: asym ? `The graph of $y = \\tan x$ for ${RANGE} is shown. Write down the equations of its two asymptotes.`
              : `The graph of $y = ${FN[f]} x$ for ${RANGE} is shown. Write down all the values of $x$ where the graph meets the $x$-axis.`,
            figure: trigGraph([f], [], !asym),
            answer: {type: 'set', values: xs},
            hint: asym ? 'An asymptote is a vertical line that the graph gets closer and closer to but never touches.'
              : 'On the $x$-axis, $y = 0$. Find every point where the graph touches or crosses the axis, including the ends.',
            solution: asym ? ['$\\tan x = \\dfrac{\\sin x}{\\cos x}$ has no value where $\\cos x = 0$: at $90^\\circ$ and $270^\\circ$.', 'The asymptotes are the lines $x = 90$ and $x = 270$.']
              : [`The graph meets the $x$-axis at $x = ${list}$.`, `Check one: $${FN[f]} ${deg(xs[1])} = 0$ $\\checkmark$`]
          };
        }
        const f = r.pick(['sin', 'cos', 'tan']), p = f === 'tan' ? 180 : 360;
        return {
          level: 1, calc: false,
          prompt: `The graph of $y = ${FN[f]} x$ for ${RANGE} is shown. Every how many degrees does the graph repeat itself?`,
          figure: trigGraph([f]),
          answer: {type: 'number', value: p, unit: '°'},
          hint: f === 'tan' ? 'Compare the branch between the two asymptotes with the parts either side of it.' : 'Picture the point going round the circle. How far must it turn to be back where it started?',
          solution: f === 'tan' ? ['The branches between the asymptotes are identical, and $\\tan 0^\\circ = \\tan 180^\\circ = \\tan 360^\\circ = 0$.', 'So the graph repeats every $180^\\circ$.']
            : ['After a full turn the point on the circle is back where it started, so the wave starts again.', 'So the graph repeats every $360^\\circ$.']
        };
      }
    },
    {
      // Solve sin/cos/tan x = an exact value (possibly negative, possibly after rearranging)
      id: 'g-solve-exact', level: 2,
      make(r) {
        const f = r.pick(['sin', 'cos', 'tan']), a = r.pick([30, 45, 60]), sg = r.pick([1, -1]);
        const [n, d, s] = EXACT[f][a];
        const k = sg * (n / d) * Math.sqrt(s);
        const absTex = f === 'tan' && a === 30 ? '\\frac{1}{\\sqrt{3}}' : surd(n, d, s).tex;
        const kTex = `${sg < 0 ? '-' : ''}${absTex}`;
        const sign = sg > 0 ? '-' : '+';
        let eq = `${FN[f]} x = ${kTex}`;
        const linear = r.chance(0.6);
        if (linear) {
          if (f === 'tan') eq = a === 30 ? `\\sqrt{3}\\tan x ${sign} 1 = 0` : `\\tan x ${sign} ${a === 45 ? '1' : '\\sqrt{3}'} = 0`;
          else eq = `2${FN[f]} x ${sign} ${s === 1 ? '1' : `\\sqrt{${s}}`} = 0`;
        }
        const {P, xs} = solve(f, k);
        const sols = xs.map(x => Math.round(x));
        const key = `$${FN[f]} ${deg(a)} = ${absTex}$, so the key angle is $${deg(a)}$.`;
        const exact = n => tex.num(Math.round(n));
        const steps = partnerSteps(f, k, P, exact);
        // For negative sine/tangent the exact method skips the calculator's negative angle: say it in words.
        const lines = f !== 'cos' && sg < 0
          ? [f === 'sin' ? `Sine is negative between $180^\\circ$ and $360^\\circ$: $x = 180^\\circ + ${deg(a)} = ${deg(sols[0])}$ or $x = 360^\\circ - ${deg(a)} = ${deg(sols[1])}$`
            : `Tangent is negative between $90^\\circ$ and $180^\\circ$ and again $180^\\circ$ later: $x = 180^\\circ - ${deg(a)} = ${deg(sols[0])}$ or $x = 360^\\circ - ${deg(a)} = ${deg(sols[1])}$`]
          : f === 'cos' && sg < 0
            ? [`Cosine is negative between $90^\\circ$ and $270^\\circ$, symmetrical about $180^\\circ$: $x = 180^\\circ - ${deg(a)} = ${deg(sols[0])}$ or $x = 180^\\circ + ${deg(a)} = ${deg(sols[1])}$`]
            : [`So $x = ${deg(a)}$ is one solution.`, ...steps];
        return {
          level: 2, calc: false,
          prompt: `${r.pick(['Solve', 'Without a calculator, solve', 'Find all the solutions of'])} $${eq}$ for ${RANGE}.`,
          answer: {type: 'set', values: sols},
          hint: `${linear ? `Get $${FN[f]} x$ on its own first. ` : ''}Find the key angle from the exact values${sg < 0 ? ', ignoring the minus sign. Then look where the graph is below the $x$-axis' : ', then use the symmetry of the graph for the second solution'}.`,
          solution: [...(linear ? [`Rearrange: $${FN[f]} x = ${kTex}$`] : []), key, ...lines]
        };
      }
    },
    {
      // Given one solution of sin/cos/tan x = k, find the partner in 0°–360°
      id: 'g-partner', level: 2,
      make(r) {
        const f = r.pick(['sin', 'cos', 'tan']);
        let a = r.int(5, 355);
        while (a % 90 === 0) a += 7;
        const p = f === 'sin' ? (a < 180 ? 180 - a : 540 - a) : f === 'cos' ? 360 - a : (a < 180 ? a + 180 : a - 180);
        const v = sigfig(T[f](a), 3);
        const given = r.chance(0.5);
        const vs = v.toPrecision(3);
        const prompt = given
          ? `Given that $${FN[f]} ${deg(a)} = ${vs}$, correct to 3 significant figures, find another angle $x$ between $0^\\circ$ and $360^\\circ$ for which $${FN[f]} x = ${vs}$.`
          : `One solution of the equation $${FN[f]} x = k$ is $x = ${deg(a)}$. Find the other solution with ${RANGE}.`;
        const solution = f === 'sin'
          ? (a < 180 ? [`The sine wave is symmetrical about $90^\\circ$, so the partner is $180^\\circ - ${deg(a)} = ${deg(p)}$.`]
            : [`The partner $180^\\circ - ${deg(a)} = ${deg(180 - a)}$ is outside the range, so add $360^\\circ$.`, `$${deg(180 - a)} + 360^\\circ = ${deg(p)}$`])
          : f === 'cos' ? [`The cosine wave is symmetrical about $180^\\circ$, so the partner is $360^\\circ - ${deg(a)} = ${deg(p)}$.`]
            : a < 180 ? [`Tangent repeats every $180^\\circ$, so the partner is $${deg(a)} + 180^\\circ = ${deg(p)}$.`]
              : [`Tangent repeats every $180^\\circ$. Adding $180^\\circ$ would pass $360^\\circ$, so subtract instead: $${deg(a)} - 180^\\circ = ${deg(p)}$.`];
        solution.push(`Check: $${FN[f]} ${deg(p)} = ${FN[f]} ${deg(a)}$ $\\checkmark$`);
        return {
          level: 2, calc: false,
          prompt,
          answer: {type: 'number', value: p, unit: '°'},
          hint: f === 'sin' ? 'The sine wave is symmetrical about $90^\\circ$ (and its dip about $270^\\circ$).'
            : f === 'cos' ? 'The cosine wave is symmetrical about $180^\\circ$.' : 'The tangent graph repeats every $180^\\circ$.',
          solution
        };
      }
    },
    {
      // Solve a·f(x) + b = c with a calculator, both answers to 1 d.p.
      id: 'g-solve-calc', level: 3,
      make(r) {
        const f = r.pick(['sin', 'cos', 'tan']);
        let A = 3, m = 1, sol = solve(f, 1 / 3);
        for (let tries = 0; tries < 60; tries++) {
          A = f === 'tan' ? r.int(2, 5) : r.int(3, 8);
          m = f === 'tan' ? r.nonzero(-9, 9) : r.nonzero(1 - A, A - 1);
          if (gcd(m, A) !== 1) continue;
          sol = solve(f, m / A);
          if (!sol.xs.some(tooRound)) break;
        }
        const k = m / A, F = FN[f];
        const mode = r.pick(['zero', 'plain', 'both']);
        let b = 0, c = m;
        if (mode === 'zero') { b = -m; c = 0; }
        if (mode === 'both') { b = r.nonzero(-6, 6); if (b === -m) b = -b; c = m + b; }
        const eq = `${A}${F} x${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''} = ${tex.num(c)}`;
        const first = b ? `$${A}${F} x = ${tex.num(c)} ${b < 0 ? '+' : '-'} ${Math.abs(b)} = ${tex.num(m)}$, so $${F} x = ${frac(m, A)}$.` : `$${F} x = ${frac(m, A)}$`;
        const [x1, x2] = sol.xs;
        return {
          level: 3, calc: true,
          prompt: `Solve $${eq}$ for ${RANGE}. Give your answers correct to 1 decimal place.`,
          answer: {type: 'set', values: [x1, x2], dp: 1},
          hint: `Get $${F} x$ on its own, then use $${F}^{-1}$ on your calculator. The graph's symmetry gives the second solution.`,
          solution: [first, `$${F}^{-1}\\left(${frac(m, A)}\\right) = ${calc(sol.P)}^\\circ$`, ...partnerSteps(f, k, sol.P, calc), `$x = ${oneDp(x1)}^\\circ$ or $x = ${oneDp(x2)}^\\circ$ (1 d.p.)`]
        };
      }
    },
    {
      // A big wheel (h = A − B cos x) or a tide (d = A + B sin x): find the angles for a given height or depth
      id: 'g-context', level: 3,
      make(r) {
        const wheel = r.chance(0.5), f = wheel ? 'cos' : 'sin';
        const exact = r.chance(0.4);
        let B, A, c, sol;
        if (wheel) { B = r.pick([10, 12, 14, 16, 18, 20, 24]); A = B + r.int(2, 6); }
        else { B = exact ? r.pick([2, 4, 6]) : r.pick([3, 4, 5, 6, 8]); A = r.int(B + 2, 12); }
        if (exact) { c = wheel ? r.pick([B / 2, -B / 2, 0]) : r.pick([B / 2, -B / 2]); sol = solve(f, c / B); }
        else {
          for (let tries = 0; tries < 60; tries++) {
            c = r.nonzero(1 - B, B - 1);
            if (2 * Math.abs(c) === B) continue;
            sol = solve(f, c / B);
            if (!sol.xs.some(tooRound)) break;
          }
        }
        const k = c / B, H = wheel ? A - c : A + c;
        const show = exact ? whole : calc;
        const [x1, x2] = sol.xs;
        const round = exact ? '' : ' Give your answers correct to 1 decimal place.';
        const prompt = wheel
          ? `A big wheel turns at a steady speed. A seat on it is $h$ metres above the ground, where $h = ${A} - ${B}\\cos x$ and $x^\\circ$ is the angle the wheel has turned through since the seat was at the bottom. Find the values of $x$, for $0 \\le x \\le 360$, when the seat is $${H}$ m above the ground.${round}`
          : `The depth of water at a harbour entrance is $d$ metres, where $d = ${A} + ${B}\\sin x$ and $x^\\circ$ goes from $0$ to $360$ during one tide. Find the values of $x$ for which the depth is $${H}$ m.${round}`;
        const first = wheel
          ? `$${A} - ${B}\\cos x = ${H}$, so $${B}\\cos x = ${A} - ${H} = ${tex.num(c)}$ and $\\cos x = ${frac(c, B)}$.`
          : `$${A} + ${B}\\sin x = ${H}$, so $${B}\\sin x = ${H} - ${A} = ${tex.num(c)}$ and $\\sin x = ${frac(c, B)}$.`;
        return {
          level: 3, calc: !exact,
          prompt,
          answer: exact ? {type: 'set', values: [Math.round(x1), Math.round(x2)]} : {type: 'set', values: [x1, x2], dp: 1},
          hint: `Substitute $${wheel ? 'h' : 'd'} = ${H}$ and rearrange to get $${FN[f]} x$ on its own.`,
          solution: [first, `$${FN[f]}^{-1}\\left(${frac(c, B)}\\right) = ${show(sol.P)}^\\circ$`, ...partnerSteps(f, k, sol.P, show),
            exact ? `$x = ${whole(x1)}$ or $x = ${whole(x2)}$` : `$x = ${oneDp(x1)}$ or $x = ${oneDp(x2)}$ (1 d.p.)`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code throughout: sine blue, cosine yellow, tangent green, lines y = k orange, solutions pink.
  video: {
    scenes: [
      {
        chapter: 'Where the waves come from',
        layout: 'figure',
        figure: {view: [-1.45, 8.95, -1.45, 1.6], equal: true},
        beats: [
          {say: 'A seat on a big wheel rises and falls again and again. That is a sine wave.',
            do: [{title: 'Where the waves come from'},
              {draw: [{circle: [[0, 0], 1], color: 'muted'}, {seg: [[-1.3, 0], [1.3, 0]], color: 'muted'}, {seg: [[0, -1.3], [0, 1.3]], color: 'muted'}]},
              {draw: [{param: ['t*cosd(a)', 't*sind(a)'], t: [0, 1], params: {a: 30}, id: 'rad', color: 'white', label: '$1$', labelAt: 0.55},
                {arc: [[0, 0], 0.32, 0, 30], id: 'ang', color: 'white', label: '$x$'}]}]},
          {say: 'Drop a line down to make a triangle with hypotenuse one. Its height is sine x, and the distance across is cos x.',
            do: [{draw: [{param: ['cosd(a)', 't*sind(a)'], t: [0, 1], params: {a: 30}, id: 'ht', color: 'blue', label: '$\\sin x$', labelAt: 0.5, anchor: 'e'},
              {param: ['t*cosd(a)', '0'], t: [0, 1], params: {a: 30}, id: 'acr', color: 'yellow', label: '$\\cos x$', labelAt: 0.5, anchor: 's'}]}]},
          {say: 'At thirty degrees the height is one half, so plot thirty across and one half up.',
            do: [{fade: 'acr'}, {fade: 'ang'}, {draw: WAVE_AXES},
              {draw: [{param: ['cosd(a)+t*(2+a/60-cosd(a))', 'sind(a)'], t: [0, 1], params: {a: 30}, id: 'proj', color: 'muted', dashed: true},
                {fn: 'sind(60*(x-2))', domain: [2, 2.5], id: 'wave', color: 'blue'}, {point: [2.5, 0.5], color: 'pink'}]}]},
          {say: 'Now send the point round. The height rises to one at ninety degrees, falls to minus one at two hundred and seventy, and is back to zero at three hundred and sixty.',
            do: [{fade: 'ht'}, {animate: {id: 'rad', to: {params: {a: 360}}, dur: 9}, at: 0.3},
              {animate: {id: 'proj', to: {params: {a: 360}}, dur: 9}, at: 0.3}, {animate: {id: 'wave', to: {domain: [2, 8]}, dur: 9}, at: 0.3}]},
          {say: 'That is the graph of y equals sine x. It repeats every three hundred and sixty degrees.',
            do: [{draw: {label: [3.5, 1.02], text: '$y = \\sin x$', anchor: 'n', color: 'blue'}},
              {text: 'The height of the point traces $y = \\sin x$, repeating every $360^\\circ$.'}]}
        ]
      },
      {
        chapter: 'Exact values',
        layout: 'split',
        figure: {view: [-0.6, 3.8, -0.6, 3.3], equal: true},
        beats: [
          {say: 'Some angles have exact values. Start with an equilateral triangle with sides of two. Every angle is sixty degrees.',
            do: [{title: 'Exact values'},
              {draw: [{poly: [[0, 0], [3.2, 0], [1.6, 2.771]], id: 'eq', color: 'white'}, {label: [1.6, 0], text: '$2$', anchor: 's', id: 'lb'},
                {label: [0.8, 1.386], text: '$2$', anchor: 'nw'}, {angle: [[3.2, 0], [0, 0], [1.6, 2.771]], id: 'a60', label: '$60^\\circ$', color: 'yellow'}]}]},
          {say: 'Cut it in half. The base is one, the angle is thirty degrees, and by Pythagoras the height is root three.',
            do: [{fade: 'eq'}, {fade: 'lb'},
              {draw: [{poly: [[0, 0], [1.6, 0], [1.6, 2.771]], id: 'half', color: 'blue', fill: true}, {angle: [[0, 0], [1.6, 0], [1.6, 2.771]], right: true, color: 'muted'},
                {angle: [[0, 0], [1.6, 2.771], [1.6, 0]], label: '$30^\\circ$', color: 'pink'}, {label: [0.8, 0], text: '$1$', anchor: 's'},
                {label: [1.6, 1.386], text: '$\\sqrt{3}$', anchor: 'e'}]},
              {math: 'h = \\sqrt{2^2 - 1^2} = \\sqrt{3}', id: 'h'}]},
          {say: 'Read the ratios for thirty degrees. Sine thirty is one half, cos thirty is root three over two, and tan thirty is one over root three.',
            do: [{math: exactTable(V30, ph(V45), ph(V60)), id: 'tab'}]},
          {say: 'For sixty degrees, opposite and adjacent swap over. Sine sixty is root three over two, cos sixty is one half, and tan sixty is root three.',
            do: [{replace: 'tab', math: exactTable(V30, ph(V45), V60)}, {highlight: 'a60'}]},
          {say: 'For forty five degrees, use a right-angled triangle with two sides of one. The hypotenuse is root two, so sine and cos are root two over two, and tan is one.',
            do: [{clear: 'figure'},
              {draw: [{poly: [[0.2, 0], [3, 0], [3, 2.8]], color: 'green', fill: true}, {angle: [[0.2, 0], [3, 0], [3, 2.8]], right: true, color: 'muted'},
                {angle: [[3, 0], [0.2, 0], [3, 2.8]], label: '$45^\\circ$', color: 'yellow'}, {label: [1.6, 0], text: '$1$', anchor: 's'},
                {label: [3, 1.4], text: '$1$', anchor: 'e'}, {label: [1.6, 1.4], text: '$\\sqrt{2}$', anchor: 'nw'}]},
              {replace: 'tab', math: exactTable(V30, V45, V60)}]},
          {say: 'A pattern helps: sine of zero to ninety degrees is root zero, one, two, three, four, all over two. Cos is the same list backwards.',
            do: [{fade: 'h'}, {math: '\\sin:\\ \\tfrac{\\sqrt{0}}{2},\\ \\tfrac{\\sqrt{1}}{2},\\ \\tfrac{\\sqrt{2}}{2},\\ \\tfrac{\\sqrt{3}}{2},\\ \\tfrac{\\sqrt{4}}{2}', id: 'pat', note: '$\\cos$: backwards'}]}
        ]
      },
      {
        chapter: 'Sine and cosine graphs',
        layout: 'split',
        figure: SC,
        beats: [
          {say: 'Here is y equals sine x. It peaks at one at ninety degrees, and bottoms out at minus one at two hundred and seventy.',
            do: [{title: 'Sine and cosine graphs'}, {draw: [{...SIN, id: 'sin'}, {point: [90, 1], color: 'pink'}, {point: [270, -1], color: 'pink'}]},
              {math: 'y = \\sin x', id: 'e1'}, {text: 'Highest $(90^\\circ, 1)$, lowest $(270^\\circ, -1)$'}]},
          {say: 'Cos x is the same wave, starting ninety degrees earlier. It starts at one, falls to minus one at one hundred and eighty, and returns to one.',
            do: [{draw: [{...COS, id: 'cos'}, {point: [0, 1], color: 'pink'}, {point: [180, -1], color: 'pink'}, {point: [360, 1], color: 'pink'}]},
              {math: 'y = \\cos x', id: 'e2'}, {text: 'Highest $(0^\\circ, 1)$ and $(360^\\circ, 1)$, lowest $(180^\\circ, -1)$'}]},
          {say: 'Both waves stay between minus one and one. So sine x equals two has no solutions at all.',
            do: [{math: '-1 \\le \\sin x \\le 1', id: 'rng', note: 'and the same for $\\cos x$'}, {text: '$\\sin x = 2$ has **no** solutions.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'The tangent graph',
        layout: 'split',
        figure: TN,
        beats: [
          {say: 'Tangent is different. Tan x is sine x over cos x, and cos x is zero at ninety and two hundred and seventy degrees. You can\'t divide by zero, so tan has no value there.',
            do: [{title: 'The tangent graph'}, {math: '\\tan x = \\dfrac{\\sin x}{\\cos x}', id: 'def'}, {draw: {...TAN, id: 'tan'}}]},
          {say: 'The graph climbs towards these dashed lines, called asymptotes, but never touches them.',
            do: [{draw: ASYM}, {text: 'Asymptotes: $x = 90^\\circ$ and $x = 270^\\circ$'}, {highlight: 'as1'}, {highlight: 'as2'}]},
          {say: 'Tan x equals zero at zero, one hundred and eighty and three hundred and sixty degrees. And it repeats every one hundred and eighty degrees: tan forty five and tan two hundred and twenty five are both one.',
            do: [{draw: [{point: [0, 0], color: 'pink'}, {point: [180, 0], color: 'pink'}, {point: [360, 0], color: 'pink'}, {point: [45, 1], color: 'orange'}, {point: [225, 1], color: 'orange'}]},
              {math: '\\tan 45^\\circ = \\tan 225^\\circ = 1', id: 'rep', note: 'repeats every $180^\\circ$'}]}
        ]
      },
      {
        chapter: 'Solving with the graph',
        layout: 'split',
        figure: SC,
        beats: [
          {say: 'Solve sine x equals one half, for x from zero to three hundred and sixty degrees.',
            do: [{title: 'Solving with the graph'}, {draw: SIN}, {math: '\\sin x = \\tfrac{1}{2}', id: 'eq'}]},
          {say: 'Draw the line y equals one half. It crosses twice, so there are two solutions.',
            do: [{draw: {fn: '0.5', color: 'orange', label: '$y = \\tfrac{1}{2}$', labelAt: 300}}]},
          {say: 'Inverse sine gives the first one: thirty degrees.',
            do: [{draw: drop(30, 0.5)}, {math: 'x = \\sin^{-1}(\\tfrac{1}{2}) = 30^\\circ', id: 'x1'}]},
          {say: 'The wave is symmetrical about ninety, so the other solution is one hundred and eighty minus thirty: one hundred and fifty.',
            do: [{draw: [{seg: [[90, -1.5], [90, 1.5]], color: 'muted', dashed: true}, ...drop(150, 0.5)]}, {math: 'x = 180^\\circ - 30^\\circ = 150^\\circ', id: 'x2'}]},
          {say: 'So x is thirty or one hundred and fifty degrees. The calculator alone would miss the second.',
            do: [{math: 'x = 30^\\circ \\text{ or } x = 150^\\circ', id: 'ans'}, {box: 'ans'}]},
          {say: 'Now sine x equals minus one half. The calculator gives minus thirty degrees, but that is outside the range.',
            do: [{clear: 'all'}, {draw: [SIN, {fn: '-0.5', color: 'orange', label: '$y = -\\tfrac{1}{2}$', labelAt: 60}]},
              {math: '\\sin x = -\\tfrac{1}{2}', id: 'eq2'}, {math: '\\sin^{-1}(-\\tfrac{1}{2}) = -30^\\circ', id: 'w', note: 'not in the range'}]},
          {say: 'The line meets the wave below the axis. Use thirty as the key angle: one hundred and eighty plus thirty, and three hundred and sixty minus thirty.',
            do: [{strike: 'w'}, {draw: [...drop(210, -0.5), ...drop(330, -0.5)]}, {math: 'x = 180^\\circ + 30^\\circ = 210^\\circ', id: 'y1'}, {math: 'x = 360^\\circ - 30^\\circ = 330^\\circ', id: 'y2'}]},
          {say: 'Always sketch first: it shows how many solutions there are.',
            do: [{text: 'Sketch the graph: it shows how many solutions, and where.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: SC,
        beats: [
          {say: 'Exam style. Solve two cos x plus one equals zero, for x from zero to three hundred and sixty degrees.',
            do: [{title: 'Exam-style'}, {text: 'Solve $2\\cos x + 1 = 0$ for $0^\\circ \\le x \\le 360^\\circ$.'}, {draw: COS}]},
          {say: 'First isolate cos x: subtract one, then divide by two, giving minus one half.',
            do: [{math: '2\\cos x = -1', id: 's1'}, {math: '\\cos x = -\\tfrac{1}{2}', id: 's2'}]},
          {say: 'Draw the line y equals minus one half. It crosses the cosine wave twice.',
            do: [{draw: {fn: '-0.5', color: 'orange', label: '$y = -\\tfrac{1}{2}$', labelAt: 330}}]},
          {say: 'Inverse cos gives one hundred and twenty degrees.',
            do: [{fade: 's1'}, {draw: drop(120, -0.5)}, {math: 'x = \\cos^{-1}(-\\tfrac{1}{2}) = 120^\\circ', id: 's3'}]},
          {say: 'Cosine is symmetrical about one hundred and eighty degrees, so the partner is three hundred and sixty minus one hundred and twenty: two hundred and forty.',
            do: [{draw: [{seg: [[180, -1.5], [180, 1.5]], color: 'muted', dashed: true}, ...drop(240, -0.5)]}, {math: 'x = 360^\\circ - 120^\\circ = 240^\\circ', id: 's4'}]},
          {say: 'So x is one hundred and twenty or two hundred and forty. Not one hundred and eighty minus x, which is the sine partner.',
            do: [{math: 'x = 120^\\circ \\text{ or } x = 240^\\circ', id: 'ans'}, {box: 'ans'}, {text: 'Not $180^\\circ - 120^\\circ = 60^\\circ$: $\\cos 60^\\circ = +\\tfrac{1}{2}$', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: TN,
        beats: [
          {say: 'Your turn. Here is the tangent graph, with the line y equals one.',
            do: [{title: 'Your turn'}, {draw: [TAN, ...ASYM, {fn: '1', color: 'orange', label: '$y = 1$', labelAt: 320}]}, {text: 'The graph of $y = \\tan x$ and the line $y = 1$.'}]},
          {say: 'Solve tan x equals one, for x from zero to three hundred and sixty degrees.',
            do: [{math: '\\tan x = 1', id: 'q'}, {try: 'Solve $\\tan x = 1$ for $0^\\circ \\le x \\le 360^\\circ$.', seconds: 7}]},
          {say: 'Tan forty five is one, and tan repeats every one hundred and eighty, so the other solution is two hundred and twenty five.',
            do: [{answer: '$x = 45^\\circ$ or $x = 225^\\circ$'}, {draw: [...drop(45, 1), ...drop(225, 1)]}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: SC,
        beats: [
          {say: 'To recap. Exact values come from two special triangles. Sine and cosine repeat every three hundred and sixty degrees. Tan repeats every one hundred and eighty.',
            do: [{title: 'Recap'}, {list: ['Exact values: two special triangles', '$\\sin$, $\\cos$: between $-1$ and $1$, repeat every $360^\\circ$', '$\\tan$: asymptotes at $90^\\circ$, $270^\\circ$; repeats every $180^\\circ$']},
              {draw: [SIN, COS]}]},
          {say: 'To solve, find one angle from the exact values or the calculator. Then use the graph to find its partner.',
            do: [{math: '\\begin{array}{ll} \\sin x = k: & x,\\ 180^\\circ - x \\\\ \\cos x = k: & x,\\ 360^\\circ - x \\\\ \\tan x = k: & x,\\ x + 180^\\circ \\end{array}', id: 'rules'}, {box: 'rules'},
              {draw: [{fn: '0.5', color: 'orange'}, {point: [30, 0.5], color: 'pink'}, {point: [150, 0.5], color: 'pink'}]}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
