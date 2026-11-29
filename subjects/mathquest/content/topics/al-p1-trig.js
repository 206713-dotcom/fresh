// 1.5 Trigonometry (9709 P1 1.5): sin, cos, tan of any angle (degrees or radians); exact values at 30, 45, 60 degrees
// and related angles; graphs and simple transformations (a sin bx + c, 1 - cos 2x, tan(x + pi/4)); principal values;
// tan = sin/cos and sin^2 + cos^2 = 1; all solutions in an interval. Radians are `al-p1-circular`; sec/cosec/cot,
// compound and double angles are Paper 3 (3.3); general solutions are not required.
import {tex, gcd, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const RAD = Math.PI / 180;
const WORD = {sin: 'sine', cos: 'cosine', tan: 'tangent'};
const ORD = ['', 'first', 'second', 'third', 'fourth'];
/** Quadrants where each function is positive (CAST). */
const POS = {sin: [1, 2], cos: [1, 4], tan: [1, 3]};
const norm = d => ((d % 360) + 360) % 360;
/** Quadrant of an angle in degrees that is not on an axis. */
const quadOf = d => Math.floor(norm(d) / 90) + 1;
const sgnIn = (f, q) => (POS[f].includes(q) ? 1 : -1);
/** 240 → 240^\circ (TeX). */
const deg = d => `${tex.num(d)}^\\circ`;
const degList = xs => xs.map(deg).join(',\\ ');
/** −30 → (−30°) when it follows a minus sign. */
const pdeg = d => (d < 0 ? `(${deg(d)})` : deg(d));
const sgnT = (s, t) => (s < 0 ? `-${t}` : t);

/** An angle in degrees as a multiple of π in TeX: 240 → \dfrac{4\pi}{3}, −180 → −\pi. */
function piTex(d) {
  if (d === 0) return '0';
  const g = gcd(Math.abs(d), 180), n = d / g, m = 180 / g, s = n < 0 ? '-' : '', a = Math.abs(n);
  if (m === 1) return `${s}${a === 1 ? '' : a}\\pi`;
  return `${s}\\dfrac{${a === 1 ? '' : a}\\pi}{${m}}`;
}
/** The same in parser syntax: 240 → 4*pi/3. */
function piPlain(d) {
  if (d === 0) return '0';
  const g = gcd(Math.abs(d), 180), n = d / g, m = 180 / g;
  const top = n === 1 ? 'pi' : n === -1 ? '-pi' : `${n}*pi`;
  return m === 1 ? top : `${top}/${m}`;
}

/** Exact values: TeX, parser syntax, value, and an equation form M·f(x) = R that gives it. */
const EXACT = {
  h: {t: '\\tfrac{1}{2}', p: '1/2', v: 0.5, M: '2', R: '1'},
  r2: {t: '\\tfrac{1}{\\sqrt{2}}', p: '1/sqrt(2)', v: Math.SQRT1_2, M: '\\sqrt{2}', R: '1'},
  r3h: {t: '\\tfrac{\\sqrt{3}}{2}', p: 'sqrt(3)/2', v: Math.sqrt(3) / 2, M: '2', R: '\\sqrt{3}'},
  one: {t: '1', p: '1', v: 1, M: '', R: '1'},
  i3: {t: '\\tfrac{1}{\\sqrt{3}}', p: '1/sqrt(3)', v: 1 / Math.sqrt(3), M: '\\sqrt{3}', R: '1'},
  r3: {t: '\\sqrt{3}', p: 'sqrt(3)', v: Math.sqrt(3), M: '', R: '\\sqrt{3}'}
};
const RATIO = {sin: {30: 'h', 45: 'r2', 60: 'r3h'}, cos: {30: 'r3h', 45: 'r2', 60: 'h'}, tan: {30: 'i3', 45: 'one', 60: 'r3'}};

/** Every u in [lo, hi] (degrees) with f(u) = k, sorted, plus the principal value. Exact cases come out whole. */
function solveDeg(f, k, lo, hi) {
  const a = (f === 'sin' ? Math.asin(k) : f === 'cos' ? Math.acos(k) : Math.atan(k)) / RAD;
  const base = f === 'sin' ? [a, 180 - a] : f === 'cos' ? [a, -a] : [a];
  const per = f === 'tan' ? 180 : 360, out = [];
  for (const b of base) {
    for (let n = -8; n <= 8; n++) {
      const u = roundTo(b + n * per, 6);
      if (u >= lo - 1e-9 && u <= hi + 1e-9 && !out.some(w => Math.abs(w - u) < 1e-6)) out.push(u);
    }
  }
  return {alpha: roundTo(a, 6), sols: out.sort((x, y) => x - y)};
}
/** The same in radians, unrounded. */
function solveRad(f, k, lo, hi) {
  const a = f === 'sin' ? Math.asin(k) : f === 'cos' ? Math.acos(k) : Math.atan(k);
  const base = f === 'sin' ? [a, Math.PI - a] : f === 'cos' ? [a, -a] : [a];
  const per = f === 'tan' ? Math.PI : 2 * Math.PI, out = [];
  for (const b of base) {
    for (let n = -8; n <= 8; n++) {
      const u = b + n * per;
      if (u >= lo - 1e-9 && u <= hi + 1e-9 && !out.some(w => Math.abs(w - u) < 1e-9)) out.push(u);
    }
  }
  return {alpha: a, sols: out.sort((x, y) => x - y)};
}
/** Calculator display, cut (not rounded) to 4 d.p.: −0.33983… → −0.3398\ldots */
const cut4 = x => `${(Math.trunc(x * 1e4) / 1e4).toFixed(4)}\\ldots`;
const sf3 = x => Number(x.toPrecision(3)).toPrecision(3);
/** A fraction in TeX: (−5, 13) → −\frac{5}{13}; (3, 1) → 3. */
const fr = (n, d) => (d === 1 ? tex.num(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`);
const tfr = (n, d) => (d === 1 ? tex.num(n) : `${n < 0 ? '-' : ''}\\tfrac{${Math.abs(n)}}{${d}}`);
/** A trig term c·f^pow(v) in TeX; `first` drops a leading +. */
function trigTerm(c, f, pow, v, first) {
  if (c === 0) return '';
  const a = Math.abs(c), body = `${a === 1 ? '' : a}\\${f}${pow === 2 ? '^2' : ''} ${v}`;
  return first ? `${c < 0 ? '-' : ''}${body}` : ` ${c < 0 ? '-' : '+'} ${body}`;
}
const constTerm = c => (c === 0 ? '' : ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}`);

/** A degree graph for a practice card: 0°–360° with grid lines every 90° across. */
const degGraph = (ymin, ymax, items) => ({view: [-25, 385, ymin, ymax], axes: true, grid: true, ticks: [90, 1], axisLabels: ['x', 'y'], aspect: 2, items});

// Video: unit-circle radius, across (cos) and height (sin) as param curves of the angle `a`, so they turn smoothly.
const vRad = a => ({param: ['t*cosd(a)', 't*sind(a)'], t: [0, 1], params: {a}, id: 'rad', color: 'white', label: '$P$', labelAt: 1});
const vAng = a => ({param: ['0.28*cosd(t*a)', '0.28*sind(t*a)'], t: [0, 1], params: {a}, id: 'ang', color: 'yellow', label: '$\\theta$'});
const vAc = a => ({param: ['t*cosd(a)', '0'], t: [0, 1], params: {a}, id: 'ac', color: 'green', dashed: true});
const vUp = a => ({param: ['cosd(a)', 't*sind(a)'], t: [0, 1], params: {a}, id: 'up', color: 'pink', dashed: true});
// Exact-value table, filled column by column.
const PH = '\\phantom{\\tfrac{\\sqrt{3}}{2}}';
const C0 = [PH, PH, PH];
const C30 = ['\\tfrac{1}{2}', '\\tfrac{\\sqrt{3}}{2}', '\\tfrac{1}{\\sqrt{3}}'];
const C45 = ['\\tfrac{1}{\\sqrt{2}}', '\\tfrac{1}{\\sqrt{2}}', '1'];
const C60 = ['\\tfrac{\\sqrt{3}}{2}', '\\tfrac{1}{2}', '\\sqrt{3}'];
const pink = c => c.map(x => `\\cpink{${x}}`);
const table = (a, b, c) => `\\begin{array}{c|ccc} & 30^\\circ & 45^\\circ & 60^\\circ \\\\ \\hline \\sin & ${a[0]} & ${b[0]} & ${c[0]} \\\\ \\cos & ${a[1]} & ${b[1]} & ${c[1]} \\\\ \\tan & ${a[2]} & ${b[2]} & ${c[2]} \\end{array}`;
const R3 = Math.sqrt(3);
const SINFIG = {view: [-25, 385, -1.6, 1.6], axes: true, grid: true, ticks: [90, 0.5], axisLabels: ['x', 'y']};

export default {
  id: 'al-p1-trig',
  title: '1.5 Trigonometry',
  unit: 'al-p1',
  tier: 'pure1',
  requires: ['al-p1-circular'],
  syllabus: {'9709': ['1.5']},
  summary: 'Use exact values, graphs and identities to solve trigonometric equations over a stated interval.',

  learn: {
    intro: 'Anything that repeats, such as tides, sound waves or a turning wheel, is modelled with sine and cosine. Here trigonometry works for angles of any size, so you can sketch those waves and find every solution of their equations.',
    sections: [
      {
        title: 'Angles of any size',
        body: [
          'Turn a radius of a unit circle through $\\theta$, anticlockwise from the positive $x$-axis. It lands at $(\\cos\\theta, \\sin\\theta)$: **cosine** is the distance across and **sine** the height. For acute angles this is SOH CAH TOA with hypotenuse $1$; now it works for any angle, including negative (clockwise) ones.',
          'The signs follow from the coordinates: sine is positive above the $x$-axis (quadrants 1 and 2), cosine to the right of the $y$-axis (1 and 4), and $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ where they agree (1 and 3). Read anticlockwise from quadrant 4, the positive ones spell **CAST**.',
          'The size comes from the **reference angle**, the acute angle to the $x$-axis: $150^\\circ$ is $30^\\circ$ from the axis, in quadrant 2 where cosine is negative, so $\\cos 150^\\circ = -\\cos 30^\\circ$.'
        ],
        tip: 'Sketch the angle on a quick pair of axes every time: it shows both the reference angle and the sign.'
      },
      {
        title: 'Exact values',
        body: [
          'Half an equilateral triangle of side $2$ has angles $30^\\circ$ and $60^\\circ$, sides $1$, $\\sqrt{3}$ and $2$. Half a unit square has two $45^\\circ$ angles, sides $1$, $1$ and $\\sqrt{2}$. SOH CAH TOA on these gives the exact values ($\\frac{\\pi}{6}$, $\\frac{\\pi}{4}$, $\\frac{\\pi}{3}$ in radians).',
          '$$\\begin{array}{c|ccc} & 30^\\circ = \\frac{\\pi}{6} & 45^\\circ = \\frac{\\pi}{4} & 60^\\circ = \\frac{\\pi}{3} \\\\ \\hline \\sin & \\frac{1}{2} & \\frac{1}{\\sqrt{2}} & \\frac{\\sqrt{3}}{2} \\\\ \\cos & \\frac{\\sqrt{3}}{2} & \\frac{1}{\\sqrt{2}} & \\frac{1}{2} \\\\ \\tan & \\frac{1}{\\sqrt{3}} & 1 & \\sqrt{3} \\end{array}$$',
          'For related angles add the sign: $\\frac{4\\pi}{3} = \\pi + \\frac{\\pi}{3}$ is in quadrant 3, where sine is negative, so $\\sin\\frac{4\\pi}{3} = -\\frac{\\sqrt{3}}{2}$.'
        ],
        tip: '$\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$ and $\\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$: both forms are exact.'
      },
      {
        title: 'Graphs of sine, cosine and tangent',
        body: [
          '$y = \\sin x$ and $y = \\cos x$ are waves between $-1$ and $1$ with **period** $360^\\circ$ ($2\\pi$). Cosine is sine moved $90^\\circ$ left, so it starts at its maximum. $y = \\tan x$ has period $180^\\circ$ ($\\pi$) and vertical **asymptotes** where $\\cos x = 0$ ($x = \\pm 90^\\circ, \\pm 270^\\circ, \\ldots$).',
          'In $y = a\\sin bx + c$, $a$ stretches vertically (negative $a$ also reflects in the $x$-axis), $b$ squashes horizontally so the period is $\\frac{360^\\circ}{b}$, and $c$ moves it up: $y = 1 - \\cos 2x$ has period $180^\\circ$ and runs from $0$ to $2$. Adding inside moves it sideways: $y = \\tan(x + \\frac{\\pi}{4})$ is $\\tan x$ moved $\\frac{\\pi}{4}$ left.'
        ],
        formula: 'y = a\\sin bx + c:\\quad \\text{period } \\frac{360^\\circ}{b},\\quad c - |a| \\le y \\le c + |a|',
        tip: 'For the greatest value of $3 - 2\\cos x$, ask which value of $\\cos x$ makes it biggest: $\\cos x = -1$ gives $3 + 2 = 5$.'
      },
      {
        title: 'Principal values, identities and equations',
        body: [
          'The graphs repeat, so an equation has many solutions, but $\\sin^{-1}$, $\\cos^{-1}$, $\\tan^{-1}$ give one, the **principal value**: $\\sin^{-1}x$ in $[-90^\\circ, 90^\\circ]$, $\\cos^{-1}x$ in $[0^\\circ, 180^\\circ]$, $\\tan^{-1}x$ strictly between $\\pm 90^\\circ$.',
          'For every solution: make the function the subject, find the principal value $\\alpha$, use symmetry for the partner ($180^\\circ - \\alpha$ for sine, $-\\alpha$ for cosine), then add or subtract the period. For $2x$ or $x - 30^\\circ$, change the interval first: $0^\\circ \\le x \\le 360^\\circ$ means $0^\\circ \\le 2x \\le 720^\\circ$.',
          'Pythagoras on the unit circle gives $\\sin^2\\theta + \\cos^2\\theta \\equiv 1$, and $\\tan\\theta \\equiv \\frac{\\sin\\theta}{\\cos\\theta}$ ($\\equiv$: true for every angle). Use them to simplify, to prove identities (work from the harder side) and to turn an equation into one function, often a quadratic.'
        ],
        tip: 'Never divide by $\\sin x$ or $\\cos x$: it might be zero, and you would lose solutions. Rearrange to $= 0$ and factorise.'
      }
    ],
    keyFacts: [
      {label: 'Pythagorean identity', tex: '\\sin^2\\theta + \\cos^2\\theta \\equiv 1'},
      {label: 'Tangent from sine and cosine', tex: '\\tan\\theta \\equiv \\dfrac{\\sin\\theta}{\\cos\\theta}'},
      {label: 'Exact values at $30^\\circ$, $45^\\circ$, $60^\\circ$ (cosine: the sine list reversed)', tex: '\\sin:\\ \\tfrac{1}{2},\\ \\tfrac{1}{\\sqrt{2}},\\ \\tfrac{\\sqrt{3}}{2} \\qquad \\tan:\\ \\tfrac{1}{\\sqrt{3}},\\ 1,\\ \\sqrt{3}'},
      {label: 'Principal values', tex: '-90^\\circ \\le \\sin^{-1}x \\le 90^\\circ,\\quad 0^\\circ \\le \\cos^{-1}x \\le 180^\\circ,\\quad -90^\\circ < \\tan^{-1}x < 90^\\circ'},
      {label: 'Partner of the principal value $\\alpha$', tex: '\\sin:\\ 180^\\circ - \\alpha \\qquad \\cos:\\ 360^\\circ - \\alpha \\qquad \\tan:\\ \\alpha + 180^\\circ'},
      {label: 'Period of $y = a\\sin bx + c$ (and $a\\cos bx + c$)', tex: '\\dfrac{360^\\circ}{b} = \\dfrac{2\\pi}{b}'}
    ]
  },

  examples: [
    {
      title: 'Exact values of related angles',
      level: 1,
      question: 'Find the exact values of $\\sin 240^\\circ$ and $\\cos\\dfrac{3\\pi}{4}$.',
      steps: [
        {text: '$240^\\circ$ is $60^\\circ$ past the negative $x$-axis, in the third quadrant: the reference angle is $60^\\circ$.', tex: '240^\\circ = 180^\\circ + 60^\\circ'},
        {text: 'In the third quadrant the point is below the axis, so the sine (the height) is negative; the size comes from $60^\\circ$.', tex: '\\sin 240^\\circ = -\\sin 60^\\circ = -\\dfrac{\\sqrt{3}}{2}'},
        {text: '$\\frac{3\\pi}{4}$ is $\\frac{\\pi}{4}$ short of $\\pi$: second quadrant, reference angle $\\frac{\\pi}{4}$.', tex: '\\dfrac{3\\pi}{4} = \\pi - \\dfrac{\\pi}{4}'},
        {text: 'There the point is left of the $y$-axis, so the cosine is negative.', tex: '\\cos\\dfrac{3\\pi}{4} = -\\cos\\dfrac{\\pi}{4} = -\\dfrac{1}{\\sqrt{2}}'},
        {text: 'Calculator check: $\\sin 240^\\circ = -0.866\\ldots$ and $\\cos\\frac{3\\pi}{4} = -0.707\\ldots$ (radian mode).'}
      ],
      answer: '$\\sin 240^\\circ = -\\dfrac{\\sqrt{3}}{2}$ and $\\cos\\dfrac{3\\pi}{4} = -\\dfrac{1}{\\sqrt{2}} = -\\dfrac{\\sqrt{2}}{2}$'
    },
    {
      title: 'An equation with a multiple angle',
      level: 2,
      question: 'Solve $2\\sin 2x = \\sqrt{3}$ for $0^\\circ \\le x \\le 360^\\circ$.',
      steps: [
        {text: 'Make the sine the subject, so you can see which exact value it is.', tex: '\\sin 2x = \\dfrac{\\sqrt{3}}{2}'},
        {text: 'Call the angle $u = 2x$. As $x$ runs over $360^\\circ$, $u$ runs over twice that: two full cycles.', tex: 'u = 2x,\\quad 0^\\circ \\le u \\le 720^\\circ'},
        {text: 'Principal value $60^\\circ$; sine is positive in quadrant 2 too, so $180^\\circ - 60^\\circ = 120^\\circ$. Add $360^\\circ$ for the second cycle.', tex: 'u = 60^\\circ,\\ 120^\\circ,\\ 420^\\circ,\\ 480^\\circ'},
        {text: 'Undo $u = 2x$ by halving every value.', tex: 'x = 30^\\circ,\\ 60^\\circ,\\ 210^\\circ,\\ 240^\\circ'},
        {text: 'Check $x = 210^\\circ$: $2x = 420^\\circ$, the same direction as $60^\\circ$, and $2\\sin 60^\\circ = \\sqrt{3}$ $\\checkmark$'}
      ],
      answer: '$x = 30^\\circ,\\ 60^\\circ,\\ 210^\\circ$ or $240^\\circ$'
    },
    {
      title: 'Exam-style: a quadratic in disguise',
      level: 3,
      question: 'Show that the equation $3\\sin^2\\theta - 5\\cos\\theta - 1 = 0$ can be written as $3\\cos^2\\theta + 5\\cos\\theta - 2 = 0$. Hence solve the equation for $0^\\circ \\le \\theta \\le 360^\\circ$, giving your answers correct to 1 decimal place.',
      steps: [
        {text: 'Two functions are mixed. $\\sin^2\\theta = 1 - \\cos^2\\theta$ leaves only $\\cos\\theta$.', tex: '3(1 - \\cos^2\\theta) - 5\\cos\\theta - 1 = 0'},
        {text: 'Expand, collect, and multiply by $-1$ so the squared term is positive: the required form.', tex: '3\\cos^2\\theta + 5\\cos\\theta - 2 = 0'},
        {text: 'A quadratic in $\\cos\\theta$ (think $3c^2 + 5c - 2$): factorise.', tex: '(3\\cos\\theta - 1)(\\cos\\theta + 2) = 0'},
        {text: '$\\cos\\theta = -2$ is impossible, since $-1 \\le \\cos\\theta \\le 1$.', tex: '\\cos\\theta = \\tfrac{1}{3}'},
        {text: 'The calculator gives the principal value; cosine is also positive in quadrant 4, so the partner is $360^\\circ$ minus it.', tex: '\\theta = 70.528\\ldots^\\circ \\quad\\text{or}\\quad 360^\\circ - 70.528\\ldots^\\circ = 289.471\\ldots^\\circ'},
        {text: 'Round only at the end.', tex: '\\theta = 70.5^\\circ \\quad\\text{or}\\quad \\theta = 289.5^\\circ'}
      ],
      answer: '$\\theta = 70.5^\\circ$ or $\\theta = 289.5^\\circ$'
    }
  ],

  mistakes: [
    {
      wrong: 'Solving $\\sin x = -\\frac{1}{2}$ for $0^\\circ \\le x \\le 360^\\circ$ and writing the calculator value, $x = -30^\\circ$.',
      right: 'Use the reference angle $30^\\circ$ where sine is negative: $x = 180^\\circ + 30^\\circ = 210^\\circ$ or $360^\\circ - 30^\\circ = 330^\\circ$.',
      why: '$-30^\\circ$ is not in the interval, and the calculator gives only the principal value. Sketch $y = \\sin x$ and $y = -\\frac{1}{2}$: they cross twice.'
    },
    {
      wrong: 'For $\\sin 2x = \\frac{\\sqrt{3}}{2}$, $0^\\circ \\le x \\le 360^\\circ$: finding $2x = 60^\\circ$ or $120^\\circ$ and stopping at $x = 30^\\circ, 60^\\circ$.',
      right: 'Change the interval first: $0^\\circ \\le 2x \\le 720^\\circ$, so $2x = 60^\\circ, 120^\\circ, 420^\\circ, 480^\\circ$ and $x = 30^\\circ, 60^\\circ, 210^\\circ, 240^\\circ$.',
      why: '$\\sin 2x$ runs through two cycles as $x$ goes from $0^\\circ$ to $360^\\circ$. Check: $\\sin(2 \\times 210^\\circ) = \\sin 420^\\circ = \\sin 60^\\circ$.'
    },
    {
      wrong: 'Dividing by a trig function: from $2\\sin^2 x = \\sin x$, cancelling $\\sin x$ to get $\\sin x = \\frac{1}{2}$, so $x = 30^\\circ$ or $150^\\circ$ only.',
      right: 'Factorise: $\\sin x(2\\sin x - 1) = 0$. Then $\\sin x = 0$ also gives $x = 0^\\circ, 180^\\circ, 360^\\circ$.',
      why: 'Dividing by $\\sin x$ assumes $\\sin x \\ne 0$, which throws those solutions away. Test $x = 0^\\circ$: $2(0)^2 = 0$ $\\checkmark$'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the exact value of $\\cos 150^\\circ$.',
      answer: {type: 'expr', value: '-sqrt(3)/2', vars: []},
      hint: 'Which quadrant is $150^\\circ$ in, and what acute angle does it make with the $x$-axis? Is cosine positive there?',
      solution: ['$150^\\circ$ is in the second quadrant, $30^\\circ$ short of $180^\\circ$, so the reference angle is $30^\\circ$.', 'Cosine (the distance across) is negative in the second quadrant.', '$\\cos 150^\\circ = -\\cos 30^\\circ = -\\dfrac{\\sqrt{3}}{2}$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'What is the exact value of $\\sin\\dfrac{7\\pi}{6}$?',
      answer: {type: 'mcq', choices: ['$-\\dfrac{1}{2}$', '$\\dfrac{1}{2}$', '$-\\dfrac{\\sqrt{3}}{2}$', '$\\dfrac{\\sqrt{3}}{2}$'], correct: 0,
        why: {1: '$\\frac{7\\pi}{6} = \\pi + \\frac{\\pi}{6}$ is in the third quadrant, below the $x$-axis, so the sine is negative.',
          2: 'The sign is right, but $\\frac{\\sqrt{3}}{2}$ is $\\sin\\frac{\\pi}{3}$. The reference angle is $\\frac{\\pi}{6}$, and $\\sin\\frac{\\pi}{6} = \\frac{1}{2}$.',
          3: 'Two slips: $\\frac{\\sqrt{3}}{2}$ belongs to $\\frac{\\pi}{3}$, and sine is negative in the third quadrant.'}},
      hint: 'Write $\\frac{7\\pi}{6}$ as $\\pi$ plus a bit. Which quadrant is that, and what is the sine of the bit?',
      solution: ['$\\dfrac{7\\pi}{6} = \\pi + \\dfrac{\\pi}{6}$: third quadrant, reference angle $\\dfrac{\\pi}{6}$ ($30^\\circ$).', 'Sine is negative in the third quadrant.', '$\\sin\\dfrac{7\\pi}{6} = -\\sin\\dfrac{\\pi}{6} = -\\dfrac{1}{2}$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find the exact value, in radians, of $\\sin^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)$.',
      answer: {type: 'expr', value: '-pi/3', vars: []},
      hint: 'Which acute angle has sine $\\frac{\\sqrt{3}}{2}$? The principal value of $\\sin^{-1}$ lies between $-\\frac{\\pi}{2}$ and $\\frac{\\pi}{2}$.',
      solution: ['$\\sin\\dfrac{\\pi}{3} = \\dfrac{\\sqrt{3}}{2}$, so the reference angle is $\\dfrac{\\pi}{3}$.', 'The principal value of $\\sin^{-1}$ lies in $-\\dfrac{\\pi}{2} \\le x \\le \\dfrac{\\pi}{2}$, so a negative input gives a negative angle.', '$\\sin^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right) = -\\dfrac{\\pi}{3}$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Simplify $\\dfrac{1 - \\cos^2\\theta}{\\sin\\theta}$.',
      answer: {type: 'expr', value: 'sin(theta)', vars: ['theta']},
      hint: 'Rearrange $\\sin^2\\theta + \\cos^2\\theta \\equiv 1$ to replace the top.',
      solution: ['From $\\sin^2\\theta + \\cos^2\\theta \\equiv 1$: $1 - \\cos^2\\theta \\equiv \\sin^2\\theta$.', '$\\dfrac{\\sin^2\\theta}{\\sin\\theta} = \\sin\\theta$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Solve $2\\cos x + \\sqrt{3} = 0$ for $0^\\circ \\le x \\le 360^\\circ$.',
      answer: {type: 'set', values: [150, 210]},
      hint: 'Make $\\cos x$ the subject. Which acute angle has cosine $\\frac{\\sqrt{3}}{2}$, and where is cosine negative?',
      solution: ['$\\cos x = -\\dfrac{\\sqrt{3}}{2}$: the reference angle is $30^\\circ$.', 'Cosine is negative in the second and third quadrants.', '$x = 180^\\circ - 30^\\circ = 150^\\circ$ or $x = 180^\\circ + 30^\\circ = 210^\\circ$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Solve $2\\cos 2x = 1$ for $0^\\circ \\le x \\le 180^\\circ$.',
      answer: {type: 'set', values: [30, 150]},
      hint: 'Let $u = 2x$ and work out the interval for $u$ before you solve $\\cos u = \\frac{1}{2}$.',
      solution: ['$\\cos 2x = \\dfrac{1}{2}$. With $u = 2x$: $0^\\circ \\le u \\le 360^\\circ$.', '$u = 60^\\circ$ or $u = 360^\\circ - 60^\\circ = 300^\\circ$', 'Halve: $x = 30^\\circ$ or $x = 150^\\circ$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Given that $\\sin\\theta = \\dfrac{5}{13}$ and that $\\theta$ is obtuse, find the exact value of $\\tan\\theta$.',
      answer: {type: 'number', value: -5 / 12, exact: '-5/12'},
      hint: 'Use $\\sin^2\\theta + \\cos^2\\theta = 1$ to find $\\cos\\theta$, then choose its sign: an obtuse angle is in the second quadrant.',
      solution: ['$\\cos^2\\theta = 1 - \\dfrac{25}{169} = \\dfrac{144}{169}$, so $\\cos\\theta = \\pm\\dfrac{12}{13}$.', 'Obtuse means second quadrant, where cosine is negative: $\\cos\\theta = -\\dfrac{12}{13}$.', '$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{5}{13} \\div \\left(-\\dfrac{12}{13}\\right) = -\\dfrac{5}{12}$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The graph of $y = 3 - 2\\cos x$ for $0^\\circ \\le x \\le 360^\\circ$ is shown. Find the coordinates of its maximum point, with $x$ in degrees.',
      figure: degGraph(-0.6, 5.8, [{fn: '3-2*cosd(x)', domain: [0, 360], color: 'blue', label: '$y = 3 - 2\\cos x$'}]),
      answer: {type: 'point', value: [180, 5]},
      hint: '$\\cos x$ lies between $-1$ and $1$. Which makes $3 - 2\\cos x$ largest, and where?',
      solution: ['$y$ is greatest when $\\cos x = -1$, at $x = 180^\\circ$: $y = 3 - 2(-1) = 5$.', 'Maximum point: $(180, 5)$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Which equation could the graph shown, for $0^\\circ \\le x \\le 360^\\circ$, be the graph of?',
      figure: degGraph(-0.6, 2.6, [{fn: '1-cosd(2*x)', domain: [0, 360], color: 'blue'}]),
      answer: {type: 'mcq', choices: ['$y = 1 - \\cos 2x$', '$y = 1 - \\cos\\frac{1}{2}x$', '$y = 1 + \\cos 2x$', '$y = 2 - \\cos 2x$'], correct: 0,
        why: {1: 'The graph repeats every $180^\\circ$, so the multiplier is $\\frac{360^\\circ}{180^\\circ} = 2$. $\\cos\\frac{1}{2}x$ would take $720^\\circ$ to repeat.',
          2: 'At $x = 0$, $1 + \\cos 0 = 2$, a maximum, but this graph starts at its minimum, $0$.',
          3: '$2 - \\cos 2x$ runs from $1$ to $3$, but this graph runs from $0$ to $2$.'}},
      hint: 'Read its value at $x = 0$, its period, and its greatest and least values.',
      solution: ['Period $180^\\circ = \\dfrac{360^\\circ}{2}$, so it is a function of $2x$.', 'It runs from $0$ to $2$ and starts at its minimum: $-\\cos 2x$ moved up $1$, so $y = 1 - \\cos 2x$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'It is given that $(\\sin\\theta + \\cos\\theta)^2 + (\\sin\\theta - \\cos\\theta)^2 \\equiv k$ for all values of $\\theta$, where $k$ is a constant. Find $k$.',
      answer: {type: 'number', value: 2},
      hint: 'Expand both brackets. Which terms cancel, and what is $\\sin^2\\theta + \\cos^2\\theta$?',
      solution: ['Expanding gives $\\sin^2\\theta \\pm 2\\sin\\theta\\cos\\theta + \\cos^2\\theta$; the middle terms cancel when you add.', '$2\\sin^2\\theta + 2\\cos^2\\theta = 2(\\sin^2\\theta + \\cos^2\\theta) = 2$, so $k = 2$.']
    },
    {
      id: 'q13', level: 2, calc: true,
      prompt: 'One solution of $\\cos x = -0.6$ is $x = 126.9^\\circ$, correct to 1 decimal place. Which is the other solution in the interval $0^\\circ \\le x \\le 360^\\circ$?',
      answer: {type: 'mcq', choices: ['$233.1^\\circ$', '$53.1^\\circ$', '$306.9^\\circ$', '$-126.9^\\circ$'], correct: 0,
        why: {1: '$180^\\circ - x$ is the partner for sine, not cosine: $\\cos 53.1^\\circ = +0.6$.',
          2: '$180^\\circ + x$ is the pattern for tangent: $306.9^\\circ$ is in quadrant 4, where cosine is positive.',
          3: '$\\cos(-126.9^\\circ) = -0.6$, but $-126.9^\\circ$ is outside the interval: add $360^\\circ$.'}},
      hint: 'The cosine graph is symmetrical about the $y$-axis.',
      solution: ['By symmetry, $\\cos(-126.9^\\circ) = -0.6$ too.', 'Add $360^\\circ$: $360^\\circ - 126.9^\\circ = 233.1^\\circ$ (quadrant 3, where cosine is negative).']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'Solve $2\\sin^2 x = \\sin x$ for $0^\\circ \\le x \\le 360^\\circ$.',
      answer: {type: 'set', values: [0, 30, 150, 180, 360]},
      hint: 'Do not divide by $\\sin x$: it might be zero. Bring everything to one side and factorise.',
      solution: ['$2\\sin^2 x - \\sin x = 0$, so $\\sin x(2\\sin x - 1) = 0$.', '$\\sin x = 0$: $x = 0^\\circ, 180^\\circ, 360^\\circ$. $\\sin x = \\frac{1}{2}$: $x = 30^\\circ, 150^\\circ$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Solve the equation $2\\cos^2\\theta + 3\\sin\\theta = 3$ for $0^\\circ \\le \\theta \\le 360^\\circ$.',
      answer: {type: 'set', values: [30, 90, 150], var: 'theta'},
      hint: 'Replace $\\cos^2\\theta$ using $\\sin^2\\theta + \\cos^2\\theta = 1$, so the equation is a quadratic in $\\sin\\theta$.',
      solution: ['$2(1 - \\sin^2\\theta) + 3\\sin\\theta = 3$, so $2\\sin^2\\theta - 3\\sin\\theta + 1 = 0$.', '$(2\\sin\\theta - 1)(\\sin\\theta - 1) = 0$', '$\\sin\\theta = \\frac{1}{2}$: $\\theta = 30^\\circ, 150^\\circ$. $\\sin\\theta = 1$: $\\theta = 90^\\circ$.']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'Solve the equation $3\\sin 2x + 1 = 0$ for $-\\pi < x < \\pi$. Give your answers correct to 3 significant figures.',
      answer: {type: 'set', values: [Math.asin(-1 / 3) / 2, (Math.PI - Math.asin(-1 / 3)) / 2, (-Math.PI - Math.asin(-1 / 3)) / 2, (2 * Math.PI + Math.asin(-1 / 3)) / 2], sf: 3},
      hint: 'Make $\\sin 2x$ the subject. If $-\\pi < x < \\pi$, what interval does $2x$ lie in? It is twice as long, so expect twice as many answers.',
      solution: ['$\\sin 2x = -\\dfrac{1}{3}$. Let $u = 2x$; then $-2\\pi < u < 2\\pi$.', 'Principal value: $u = \\sin^{-1}\\left(-\\dfrac{1}{3}\\right) = -0.3398\\ldots$', 'The others: $\\pi - u = 3.4814\\ldots$, $-\\pi - u = -2.8017\\ldots$, $2\\pi + u = 5.9433\\ldots$', 'Halve each: $x = -0.170,\\ 1.74,\\ -1.40,\\ 2.97$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Solve the equation $2\\sin x\\tan x = 3$ for $0^\\circ < x < 360^\\circ$.',
      answer: {type: 'set', values: [60, 300]},
      hint: 'Write $\\tan x$ as $\\frac{\\sin x}{\\cos x}$ and multiply by $\\cos x$. Then use $\\sin^2 x = 1 - \\cos^2 x$.',
      solution: ['$2\\sin x \\cdot \\dfrac{\\sin x}{\\cos x} = 3$, so $2\\sin^2 x = 3\\cos x$.', '$2(1 - \\cos^2 x) = 3\\cos x$, so $2\\cos^2 x + 3\\cos x - 2 = 0$.', '$(2\\cos x - 1)(\\cos x + 2) = 0$; $\\cos x = -2$ is impossible.', '$\\cos x = \\dfrac{1}{2}$: $x = 60^\\circ$ or $x = 360^\\circ - 60^\\circ = 300^\\circ$']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'It is given that $\\dfrac{\\cos\\theta}{1 + \\sin\\theta} + \\dfrac{\\cos\\theta}{1 - \\sin\\theta} \\equiv \\dfrac{2}{\\cos\\theta}$. Hence solve $\\dfrac{\\cos\\theta}{1 + \\sin\\theta} + \\dfrac{\\cos\\theta}{1 - \\sin\\theta} = 2\\sqrt{2}$ for $0^\\circ \\le \\theta \\le 360^\\circ$.',
      answer: {type: 'set', values: [45, 315], var: 'theta'},
      hint: 'Use the identity to replace the left-hand side by something much simpler, then solve for $\\cos\\theta$.',
      solution: ['(Proof: over $1 - \\sin^2\\theta = \\cos^2\\theta$ the top is $2\\cos\\theta$, giving $\\frac{2}{\\cos\\theta}$.)', '$\\dfrac{2}{\\cos\\theta} = 2\\sqrt{2}$, so $\\cos\\theta = \\dfrac{1}{\\sqrt{2}}$.', '$\\theta = 45^\\circ$ or $\\theta = 360^\\circ - 45^\\circ = 315^\\circ$']
    }
  ],

  generators: [
    {
      // Exact value of sin, cos or tan of a related angle, in degrees or radians
      id: 'g-exact', level: 1,
      make(r) {
        const f = r.pick(['sin', 'cos', 'tan']), al = r.pick([30, 45, 60]), q = r.pick([2, 2, 3, 3, 4, 4, 1]);
        const d = [al, 180 - al, 180 + al, 360 - al][q - 1] + r.pick([0, 0, 0, 0, -360, 360]);
        const rad = r.chance(0.4), s = sgnIn(f, q), E = EXACT[RATIO[f][al]];
        const ang = rad ? piTex(d) : deg(d), ref = rad ? piTex(al) : deg(al);
        const fx = rad || d < 0 ? `\\${f}\\left(${ang}\\right)` : `\\${f} ${ang}`;
        const same = d !== norm(d) ? ` (the same direction as $${rad ? piTex(norm(d)) : deg(norm(d))}$)` : '';
        return {
          level: 1, calc: false,
          prompt: `Find the exact value of $${fx}$.`,
          answer: {type: 'expr', value: s < 0 ? `-(${E.p})` : E.p, vars: []},
          hint: `Which quadrant is $${ang}$ in, and what acute angle does it make with the $x$-axis? What sign has ${WORD[f]} there?`,
          solution: [`$${ang}$ is in the ${ORD[q]} quadrant${same}, where ${WORD[f]} is ${s > 0 ? 'positive' : 'negative'}.`,
            `It makes an angle of $${ref}$ with the $x$-axis, so the reference angle is $${ref}$.`,
            `$${fx} = ${s < 0 ? '-' : ''}\\${f} ${ref} = ${sgnT(s, E.t)}$`]
        };
      }
    },
    {
      // Period, greatest or least value of y = a sin bx + c (or tan bx)
      id: 'g-graph', level: 1,
      make(r) {
        const f = r.pick(['sin', 'cos', 'sin', 'cos', 'tan']), b = r.pick([2, 3, 4, 0.5]);
        const bT = b === 0.5 ? '\\tfrac{1}{2}' : String(b);
        const a = f === 'tan' ? r.pick([1, 2, 3]) : r.pick([2, 3, 4, 5, -2, -3]);
        const c = f === 'tan' ? 0 : r.int(-3, 4);
        const ask = f === 'tan' ? r.pick(['deg', 'rad']) : r.pick(['deg', 'rad', 'max', 'min']);
        const trig = `\\${f} ${bT}x`, aT = Math.abs(a) === 1 ? '' : Math.abs(a), aFull = `${a < 0 ? '-' : ''}${aT}${trig}`;
        const eq = c !== 0 && r.chance(0.5) ? `${c} ${a < 0 ? '-' : '+'} ${aT}${trig}` : `${aFull}${constTerm(c)}`;
        const base = f === 'tan' ? 180 : 360, A = Math.abs(a);
        if (ask === 'deg' || ask === 'rad') {
          const inRad = ask === 'rad';
          const per = base / b;
          const bShow = b === 0.5 ? '\\frac{1}{2}' : String(b);
          const baseT = inRad ? (f === 'tan' ? '\\pi' : '2\\pi') : `${base}^\\circ`;
          const perT = inRad ? piTex(per) : deg(per);
          return {
            level: 1, calc: false,
            prompt: inRad ? `State the period of $y = ${eq}$, where $x$ is in radians. Give your answer in terms of $\\pi$.` : `State the period, in degrees, of $y = ${eq}$.`,
            answer: inRad ? {type: 'expr', value: piPlain(per), vars: []} : {type: 'number', value: per, unit: 'deg'},
            hint: `$\\${f} u$ repeats every $${baseT}$. Here $u = ${bT}x$: how far must $x$ move for $u$ to move that far?`,
            solution: [`$\\${f} u$ repeats every $${baseT}$, and $u = ${bT}x$ changes ${b > 1 ? `$${b}$ times as fast as` : 'half as fast as'} $x$${A > 1 || c ? ' (the stretch and shift do not change the period)' : ''}.`,
              `Period $= \\dfrac{${baseT}}{${bShow}} = ${perT}$`]
          };
        }
        const big = ask === 'max', val = big ? c + A : c - A, at = (big ? 1 : -1) * Math.sign(a);
        return {
          level: 1, calc: false,
          prompt: `Find the ${big ? 'greatest' : 'least'} value of $y = ${eq}$.`,
          answer: {type: 'number', value: val},
          hint: `$${trig}$ always lies between $-1$ and $1$. Which of those two makes $${aFull}$ as ${big ? 'large' : 'small'} as possible?`,
          solution: [`$-1 \\le ${trig} \\le 1$, so $${-A} \\le ${aFull} \\le ${A}$.`,
            `The ${big ? 'greatest' : 'least'} value is when $${trig} = ${at}$: $y = ${tex.num(c)} ${big ? '+' : '-'} ${A} = ${tex.num(val)}$`]
        };
      }
    },
    {
      // Principal value of an inverse trig function at an exact value
      id: 'g-principal', level: 1,
      make(r) {
        const f = r.pick(['sin', 'cos', 'tan']), al = r.pick([30, 45, 60]), s = r.pick([1, -1, -1]);
        const E = EXACT[RATIO[f][al]], arg = sgnT(s, E.t);
        const ans = f === 'cos' ? (s > 0 ? al : 180 - al) : s * al;
        const rad = r.chance(0.5);
        const A = rad ? piTex : deg;
        const range = {sin: `${A(-90)} \\le \\sin^{-1} x \\le ${A(90)}`, cos: `0 \\le \\cos^{-1} x \\le ${A(180)}`, tan: `${A(-90)} < \\tan^{-1} x < ${A(90)}`}[f];
        const why = s > 0 ? 'A positive input gives the acute angle itself.'
          : f === 'cos' ? `A negative input gives an obtuse angle: $${A(180)} - ${A(al)}$.` : 'A negative input gives the negative angle.';
        return {
          level: 1, calc: false,
          prompt: rad ? `Find the exact value, in radians, of $\\${f}^{-1}\\left(${arg}\\right)$.` : `Find the value, in degrees, of $\\${f}^{-1}\\left(${arg}\\right)$.`,
          answer: rad ? {type: 'expr', value: piPlain(ans), vars: []} : {type: 'number', value: ans, unit: 'deg'},
          hint: `Which acute angle has ${WORD[f]} $${E.t}$? Then remember where the principal values of $\\${f}^{-1}$ lie.`,
          solution: [`$\\${f} ${A(al)} = ${E.t}$, so the reference angle is $${A(al)}$.`, `Principal values: $${range}$. ${why}`,
            `$\\${f}^{-1}\\left(${arg}\\right) = ${A(ans)}$`]
        };
      }
    },
    {
      // Solve f(x) = exact value in degrees, after rearranging
      id: 'g-solve', level: 2,
      make(r) {
        const f = r.pick(['sin', 'cos', 'tan']), al = r.pick([30, 45, 60]), s = r.sign();
        const key = RATIO[f][al], E = EXACT[key], kT = sgnT(s, E.t), v = r.pick(['x', 'x', '\\theta']);
        const fv = `\\${f} ${v}`;
        const form = r.int(0, key === 'h' ? 2 : 1);
        let eq;
        if (form === 0) eq = `${E.M}${fv} = ${sgnT(s, E.R)}`;
        else if (form === 1) eq = `${E.M}${fv} ${s > 0 ? '-' : '+'} ${E.R} = 0`;
        else {   // (2 + j) f + c1 = j f + c2 with c2 − c1 = s, so 2f = s
          const j = r.int(1, 3), c1 = r.nonzero(-4, 4), c2 = c1 + s;
          eq = `${2 + j}${fv}${constTerm(c1)} = ${j === 1 ? '' : j}${fv}${constTerm(c2)}`;
        }
        let [lo, hi] = r.pick([[0, 360], [0, 360], [-180, 180], [0, 180]]);
        let sol = solveDeg(f, s * E.v, lo, hi);
        if (sol.sols.length < 2) { [lo, hi] = [0, 360]; sol = solveDeg(f, s * E.v, lo, hi); }
        const {alpha, sols} = sol, inside = alpha >= lo && alpha <= hi;
        const partner = f === 'sin' ? `Sine takes the same value at $180^\\circ - ${pdeg(alpha)} = ${deg(180 - alpha)}$; add or subtract $360^\\circ$ for more.`
          : f === 'cos' ? `Cosine is symmetrical about the $y$-axis, so $${deg(-alpha)}$ works too; add or subtract $360^\\circ$ for more.`
            : 'Tangent repeats every $180^\\circ$, so add or subtract $180^\\circ$.';
        return {
          level: 2, calc: false,
          prompt: `Solve $${eq}$ for $${deg(lo)} \\le ${v} \\le ${deg(hi)}$.`,
          answer: {type: 'set', values: sols, var: v === 'x' ? 'x' : 'theta'},
          hint: `Get $${fv}$ on its own, then sketch the graph: the calculator value may not be the only answer.`,
          solution: [`Rearrange: $${fv} = ${kT}$.`, `Principal value: $\\${f}^{-1}\\left(${kT}\\right) = ${deg(alpha)}$${inside ? '' : ', which is outside the interval'}.`,
            partner, `In the interval: $${v} = ${degList(sols)}$`]
        };
      }
    },
    {
      // Given one of sin, cos, tan exactly and the quadrant, find another
      id: 'g-given', level: 2,
      make(r) {
        const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
        const [p, q] = r.chance(0.5) ? [a, b] : [b, a];   // |sin θ| = p/c, |cos θ| = q/c
        const Q = r.pick([2, 3, 4, 2, 3, 4, 1]);
        const ss = sgnIn('sin', Q), cs = sgnIn('cos', Q);
        const val = {sin: [ss * p, c], cos: [cs * q, c], tan: [ss * cs * p, q]};
        const given = r.pick(['sin', 'cos', 'tan']), find = r.pick(['sin', 'cos', 'tan'].filter(x => x !== given));
        const A = r.chance(0.3) ? piTex : deg;
        const rangeT = Q === 1 ? 'that $\\theta$ is acute' : Q === 2 && r.chance(0.5) ? 'that $\\theta$ is obtuse'
          : `that $${A(90 * Q - 90)} < \\theta < ${A(90 * Q)}$`;
        const [gn, gd] = val[given], [an, ad] = val[find];
        const sign = (f, sg) => `In the ${ORD[Q]} quadrant ${WORD[f]} is ${sg > 0 ? 'positive' : 'negative'}`;
        let solution;
        if (given === 'tan') {
          solution = [`Triangle: opposite $${p}$, adjacent $${q}$, hypotenuse $\\sqrt{${p * p} + ${q * q}} = ${c}$.`,
            `${sign(find, find === 'sin' ? ss : cs)}.`, `$\\${find}\\theta = ${fr(an, ad)}$`];
        } else {
          const other = given === 'sin' ? 'cos' : 'sin', [on, od] = val[other], om = Math.abs(on);
          solution = [`$\\${other}^2\\theta = 1 - \\${given}^2\\theta = 1 - \\frac{${gn * gn}}{${c * c}} = \\frac{${om * om}}{${c * c}}$, so $\\${other}\\theta = \\pm\\frac{${om}}{${c}}$.`,
            `${sign(other, other === 'sin' ? ss : cs)}, so $\\${other}\\theta = ${fr(on, od)}$.`];
          if (find === 'tan') solution.push(`$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{${tfr(val.sin[0], c)}}{${tfr(val.cos[0], c)}} = ${fr(an, ad)}$`);
        }
        return {
          level: 2, calc: false,
          prompt: `Given that $\\${given}\\theta = ${fr(gn, gd)}$ and ${rangeT}, find the exact value of $\\${find}\\theta$.`,
          answer: {type: 'number', value: an / ad, exact: `${an}/${ad}`},
          hint: given === 'tan' ? `Draw a right-angled triangle with tangent $\\frac{${p}}{${q}}$, find its hypotenuse, then fix the sign.`
            : 'Use $\\sin^2\\theta + \\cos^2\\theta = 1$, then choose the sign for the quadrant.',
          solution
        };
      }
    },
    {
      // Equations with a multiple angle (2x, 3x) or a shift (x ± 30°): change the interval first
      id: 'g-multiple', level: 2,
      make(r) {
        const f = r.pick(['sin', 'cos', 'tan']), al = r.pick([30, 45, 60]), s = r.sign();
        const E = EXACT[RATIO[f][al]], kT = sgnT(s, E.t);
        const shifted = r.chance(0.35);
        let k = 1, sh = 0, hi = 360;
        if (shifted) sh = r.pick([30, 45, 60, -30, -45, -60, 20, -20]);
        else { k = r.pick([2, 2, 3]); hi = k === 3 ? 180 : r.pick([360, 180]); }
        const argT = shifted ? `x ${sh > 0 ? '+' : '-'} ${deg(Math.abs(sh))}` : `${k}x`;
        const fArg = shifted ? `\\${f}(${argT})` : `\\${f} ${argT}`;
        const eq = r.chance(0.5) ? `${E.M}${fArg} = ${sgnT(s, E.R)}` : `${E.M}${fArg} ${s > 0 ? '-' : '+'} ${E.R} = 0`;
        const uLo = sh, uHi = k * hi + sh;
        const {alpha, sols: us} = solveDeg(f, s * E.v, uLo, uHi);
        const xs = us.map(u => roundTo((u - sh) / k, 6));
        const back = shifted ? `${sh > 0 ? 'Subtract' : 'Add'} $${deg(Math.abs(sh))}$` : `Divide by $${k}$`;
        return {
          level: 2, calc: false,
          prompt: `Solve $${eq}$ for $0^\\circ \\le x \\le ${deg(hi)}$.`,
          answer: {type: 'set', values: xs},
          hint: `Let $u = ${argT}$. Work out the interval for $u$ first, then find every $u$ in it.`,
          solution: [`$\\${f} u = ${kT}$, where $u = ${argT}$ and $${deg(uLo)} \\le u \\le ${deg(uHi)}$.`,
            `Principal value $${deg(alpha)}$. All the values of $u$ in the interval: $u = ${degList(us)}$`,
            `${back}: $x = ${degList(xs)}$`]
        };
      }
    },
    {
      // Quadratic in sin or cos after using sin² + cos² = 1; one root may be impossible
      id: 'g-quadratic', level: 3,
      make(r) {
        const g = r.pick(['sin', 'cos']), h = g === 'sin' ? 'cos' : 'sin', v = r.pick(['x', '\\theta']);
        const exact = [[1, 2], [-1, 2], [1, 1], [-1, 1], [0, 1]];          // [B, A]: root B/A
        const other = [[1, 3], [-1, 3], [2, 3], [-2, 3], [1, 4], [-1, 4], [3, 4], [-3, 4]];
        const impossible = [[2, 1], [-2, 1], [3, 1], [-3, 1], [3, 2], [-3, 2]];
        let first, second, Q = 0, A, B, C, D;
        for (let tries = 0; Q === 0 && tries < 20; tries++) {
          const mode = r.int(0, 2);
          if (mode === 0) { first = r.pick(exact); second = r.pick(impossible); }
          else if (mode === 1) { first = r.pick(exact); second = r.pick(exact.filter(e => e[0] / e[1] !== first[0] / first[1])); }
          else { first = r.pick(other); second = r.pick(impossible.filter(e => e[1] === 1)); }
          if (second[0] === 0) [first, second] = [second, first];        // a factor of plain sin x goes first
          [B, A] = first; [D, C] = second;
          Q = -(A * D + B * C);
        }
        const P = A * C, R0 = B * D;
        // P g² + Q g + R0 = 0 becomes P h² − Q g − (P + R0) = 0 with g² = 1 − h²
        const lhs = `${trigTerm(P, h, 2, v, true)}${trigTerm(-Q, g, 1, v, false)}`;
        const eq = r.chance(0.5) ? `${lhs}${constTerm(-(P + R0))} = 0` : `${lhs} = ${tex.num(P + R0)}`;
        const quad = `${trigTerm(P, g, 2, v, true)}${trigTerm(Q, g, 1, v, false)}${constTerm(R0)} = 0`;
        const gv = `\\${g} ${v}`;
        const br = (aa, bb) => `(${aa === 1 ? '' : aa}${gv} ${bb > 0 ? '-' : '+'} ${Math.abs(bb)})`;
        const fact = B === 0 ? `${gv}${br(C, D)}` : `${br(A, B)}${br(C, D)}`;
        const roots = [[B, A], [D, C]].filter(([n, d]) => Math.abs(n / d) <= 1);
        const parts = roots.map(([n, d]) => ({n, d, sols: solveDeg(g, n / d, 0, 360).sols}));
        const all = [...new Set(parts.flatMap(pp => pp.sols))].sort((x, y) => x - y);
        const dp = all.some(x => !Number.isInteger(x));
        const show = xs => (dp ? xs.map(x => `${roundTo(x, 1).toFixed(1)}^\\circ`).join(',\\ ') : degList(xs));
        const bad = Math.abs(D / C) > 1;
        return {
          level: 3, calc: dp,
          prompt: `Solve the equation $${eq}$ for $0^\\circ \\le ${v} \\le 360^\\circ$${dp ? '. Give your answers correct to 1 decimal place' : ''}.`,
          answer: {type: 'set', values: all, var: v === 'x' ? 'x' : 'theta', ...(dp ? {dp: 1} : {})},
          hint: `Use $\\sin^2 ${v} + \\cos^2 ${v} = 1$ to write everything in terms of $${gv}$. Then factorise the quadratic.`,
          solution: [`Replace $\\${h}^2 ${v}$ by $1 - \\${g}^2 ${v}$ and rearrange: $${quad}$`, `Factorise: $${fact} = 0$`,
            `$${gv} = ${tfr(B, A)}$ or $${gv} = ${tfr(D, C)}$.${bad ? ` The second is impossible, because $-1 \\le ${gv} \\le 1$.` : ''}`,
            ...parts.map(pp => `$${gv} = ${tfr(pp.n, pp.d)}$: $${v} = ${dp ? pp.sols.map(x => `${roundTo(x, 2).toFixed(2)}^\\circ`).join(',\\ ') : degList(pp.sols)}$${dp ? ' (to 2 d.p.)' : ''}`),
            ...(dp || parts.length > 1 ? [`$${v} = ${show(all)}$`] : [])]
        };
      }
    },
    {
      // Radian equation with a multiple angle and a non-exact value, answers to 3 s.f.
      id: 'g-rad', level: 3,
      make(r) {
        const f = r.pick(['sin', 'cos', 'tan']), k = r.pick([1, 2, 2, 3]);
        const [n, d] = f === 'tan' ? r.pick([[2, 1], [3, 1], [1, 2], [-2, 1], [-3, 1], [-1, 2], [5, 2]])
          : r.pick([[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [-1, 3], [-2, 3], [-1, 4], [-3, 4], [-2, 5]]);
        const [lo, hi, ivT, uT] = k === 1 ? r.pick([[0, 2, '0 \\le x \\le 2\\pi', ''], [-1, 1, '-\\pi \\le x \\le \\pi', '']])
          : k === 2 ? r.pick([[0, 1, '0 \\le x \\le \\pi', '0 \\le u \\le 2\\pi'], [-1, 1, '-\\pi < x < \\pi', '-2\\pi < u < 2\\pi']])
            : [0, 1, '0 \\le x \\le \\pi', '0 \\le u \\le 3\\pi'];
        const fx = `\\${f} ${k === 1 ? '' : k}x`;
        const eq = r.chance(0.5) ? `${d === 1 ? '' : d}${fx} = ${n}` : `${d === 1 ? '' : d}${fx} ${n > 0 ? '-' : '+'} ${Math.abs(n)} = 0`;
        const {alpha, sols: us} = solveRad(f, n / d, lo * Math.PI * k, hi * Math.PI * k);
        const xs = us.map(u => u / k);
        const kv = tfr(n, d), w = k === 1 ? 'x' : 'u';
        const partner = f === 'sin' ? `$\\pi - ${w}$, then adding or subtracting $2\\pi$` : f === 'cos' ? `$-${w}$, then adding or subtracting $2\\pi$` : 'adding or subtracting $\\pi$';
        return {
          level: 3, calc: true,
          prompt: `Solve the equation $${eq}$ for $${ivT}$. Give your answers correct to 3 significant figures.`,
          answer: {type: 'set', values: xs, sf: 3},
          hint: k === 1 ? `Make $\\${f} x$ the subject (radian mode), then use the symmetry of the graph.` : `Make $${fx}$ the subject and let $u = ${k}x$: find the interval for $u$ first.`,
          solution: [k === 1 ? `$\\${f} x = ${kv}$` : `$\\${f} ${w} = ${kv}$, where $u = ${k}x$ and $${uT}$.`,
            `Principal value: $\\${f}^{-1}\\left(${kv}\\right) = ${cut4(alpha)}$`,
            `The others come from ${partner}: $${w} = ${us.map(cut4).join(',\\ ')}$`,
            k === 1 ? `$x = ${xs.map(sf3).join(',\\ ')}$ (3 s.f.)` : `Divide by $${k}$: $x = ${xs.map(sf3).join(',\\ ')}$ (3 s.f.)`]
        };
      }
    }
  ],

  // Colour code: radius white, cosine (across) green, sine (height) pink in the unit circle; graphs of sine blue,
  // cosine green, tangent orange; lines y = k yellow; solutions pink; principal values orange.
  video: {
    scenes: [
      {
        chapter: 'Any angle',
        layout: 'split',
        figure: {view: [-1.45, 1.45, -1.45, 1.45], equal: true, axes: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Right-angled triangles only give angles below ninety degrees. For any angle, use a circle of radius one.',
            do: [{title: 'Angles of any size'}, {draw: {circle: [[0, 0], 1], id: 'circ', color: 'muted'}}, {text: 'A circle of radius $1$, centred on the origin'}]},
          {say: 'Turn a radius through an angle theta, from the positive x axis. Where it lands, P is the point cos theta, sin theta.',
            do: [{draw: [vRad(40), vAng(40)]}, {math: 'P = (\\cos\\theta, \\sin\\theta)', id: 'P'}]},
          {say: 'So cosine is the distance across, and sine is the height.',
            do: [{draw: [vAc(40), vUp(40)]}, {math:'\\cos\\theta = \\text{across}, \\quad \\sin\\theta = \\text{height}', id: 'def'}]},
          {say: 'Now keep turning, to one hundred and fifty degrees.',
            do: [{animate: {id: 'rad', to: {params: {a: 150}}, dur: 2.2}}, {animate: {id: 'ang', to: {params: {a: 150}}, dur: 2.2}, at: 0},
              {animate: {id: 'ac', to: {params: {a: 150}}, dur: 2.2}, at: 0}, {animate: {id: 'up', to: {params: {a: 150}}, dur: 2.2}, at: 0}]},
          {say: 'P is above the axis, so sine is positive. But it is left of the origin, so cosine is negative.',
            do: [{math: '\\sin 150^\\circ > 0, \\quad \\cos 150^\\circ < 0', id: 'signs'}]},
          {say: 'The angle to the x axis, the reference angle, is thirty degrees. So cos one fifty is minus root three over two.',
            do: [{draw: {arc: [[0, 0], 0.7, 150, 180], color: 'orange', label: '$30^\\circ$'}}, {math: '\\cos 150^\\circ = -\\cos 30^\\circ = -\\tfrac{\\sqrt{3}}{2}', id: 'c150'}, {box: 'c150'}]},
          {say: 'In the same way, sine is positive in the top half, cosine on the right, and tangent where they agree.',
            do: [{draw: [{label: [1.15, 1.2], text: 'All', color: 'yellow'}, {label: [-1.15, 1.2], text: '$\\sin$', color: 'pink'},
              {label: [-1.15, -1.2], text: '$\\tan$', color: 'orange'}, {label: [1.15, -1.2], text: '$\\cos$', color: 'green'}]},
            {text: 'Positive: All, sin, tan, cos (CAST)', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Exact values',
        layout: 'split',
        figure: {view: [-0.45, 2.45, -0.5, 2.1], equal: true},
        beats: [
          {say: 'For exact values, take an equilateral triangle with sides of two. Every angle is sixty degrees.',
            do: [{title: 'Exact values'}, {draw: [{poly: [[0, 0], [2, 0], [1, R3]], color: 'muted'}, {label: [0.5, R3 / 2], text: '$2$', anchor: 'nw'},
              {label: [1.5, R3 / 2], text: '$2$', anchor: 'ne'}, {label: [1, 0], text: '$2$', anchor: 's', id: 'b2'}]}]},
          {say: 'Cut it in half: hypotenuse two, base one, and by Pythagoras, height root three.',
            do: [{fade: 'b2'}, {draw: [{poly: [[0, 0], [1, 0], [1, R3]], color: 'blue', fill: true}, {angle: [[0, 0], [1, 0], [1, R3]], right: true, color: 'muted'},
              {label: [0.5, 0], text: '$1$', anchor: 's'}, {label: [1, R3 / 2], text: '$\\sqrt{3}$', anchor: 'e', color: 'pink'},
              {angle: [[1, 0], [0, 0], [1, R3]], label: '$60^\\circ$', color: 'yellow'}, {angle: [[0, 0], [1, R3], [1, 0]], label: '$30^\\circ$', color: 'yellow'}]},
            {math: table(C0, C0, C0), id: 'tab'}]},
          {say: 'From thirty degrees: sine is one half, cosine root three over two, and tangent one over root three.',
            do: [{replace: 'tab', math: table(pink(C30), C0, C0)}]},
          {say: 'From sixty, the shorter sides swap: sine root three over two, cosine one half, tangent root three.',
            do: [{replace: 'tab', math: table(C30, C0, pink(C60))}]},
          {say: 'Half a unit square gives forty five degrees. The diagonal is root two, so sine and cosine are one over root two, and tangent is one.',
            do: [{clear: 'figure'}, {draw: [{poly: [[0.2, 0.1], [1.9, 0.1], [1.9, 1.8]], color: 'green', fill: true}, {angle: [[0.2, 0.1], [1.9, 0.1], [1.9, 1.8]], right: true, color: 'muted'},
              {angle: [[1.9, 0.1], [0.2, 0.1], [1.9, 1.8]], label: '$45^\\circ$', color: 'yellow'}, {label: [1.05, 0.1], text: '$1$', anchor: 's'},
              {label: [1.9, 0.95], text: '$1$', anchor: 'e'}, {label: [1.05, 0.95], text: '$\\sqrt{2}$', anchor: 'nw', color: 'pink'}]},
            {replace: 'tab', math: table(C30, pink(C45), C60)}]},
          {say: 'In radians, these angles are pi over six, pi over four and pi over three.',
            do: [{math: '30^\\circ = \\tfrac{\\pi}{6},\\quad 45^\\circ = \\tfrac{\\pi}{4},\\quad 60^\\circ = \\tfrac{\\pi}{3}', id: 'rads'}, {box: 'tab'}]}
        ]
      },
      {
        chapter: 'The graphs',
        layout: 'figure',
        figure: {view: [-25, 385, -2.4, 2.4], axes: true, grid: true, ticks: [90, 1], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Plot the height as the angle turns: the sine wave. It peaks at one at ninety degrees, and dips to minus one at two seventy.',
            do: [{title: 'The three graphs'}, {draw: {fn: 'sind(x)', domain: [0, 360], id: 's', color: 'blue', label: '$y = \\sin x$'}},
              {math: '\\sin 90^\\circ = 1, \\qquad \\sin 270^\\circ = -1', id: 'eq'}]},
          {say: 'Cosine is the same wave, moved ninety degrees left. Both repeat every three hundred and sixty degrees.',
            do: [{draw: {fn: 'cosd(x)', domain: [0, 360], id: 'c', color: 'green', label: '$y = \\cos x$'}},
              {replace: 'eq', math: '\\text{period } 360^\\circ = 2\\pi, \\qquad -1 \\le y \\le 1'}]},
          {say: 'Tangent is sine over cosine, so it has asymptotes where cosine is zero. It repeats every one hundred and eighty degrees.',
            do: [{fade: 's'}, {fade: 'c'}, {draw: [{fn: 'tand(x)', domain: [0, 360], id: 't', color: 'orange', label: '$y = \\tan x$'},
              {seg: [[90, -2.4], [90, -0.4]], color: 'muted', dashed: true}, {seg: [[90, 0.4], [90, 2.4]], color: 'muted', dashed: true},
              {seg: [[270, -2.4], [270, -0.4]], color: 'muted', dashed: true}, {seg: [[270, 0.4], [270, 2.4]], color: 'muted', dashed: true}]},
            {replace: 'eq', math: '\\tan x = \\frac{\\sin x}{\\cos x}: \\quad \\text{period } 180^\\circ = \\pi'}]},
          {say: 'Now let us transform y equals cos x.',
            do: [{clear: 'figure'}, {draw: {fn: 'c+a*cosd(b*x)', params: {a: 1, b: 1, c: 0}, domain: [0, 360], id: 'T', color: 'green'}},
              {replace: 'eq', math: 'y = \\cos x'}]},
          {say: 'Two x makes it run twice as fast: the period halves, to one hundred and eighty degrees.',
            do: [{animate: {id: 'T', to: {params: {b: 2}}, dur: 1.8}}, {replace: 'eq', math: 'y = \\cos 2x: \\quad \\text{period } \\tfrac{360^\\circ}{2} = 180^\\circ'}]},
          {say: 'A minus sign reflects it in the x axis.',
            do: [{animate: {id: 'T', to: {params: {a: -1}}, dur: 1.8}}, {replace: 'eq', math: 'y = -\\cos 2x'}]},
          {say: 'Adding one lifts it up: one minus cos two x runs from zero to two.',
            do: [{animate: {id: 'T', to: {params: {c: 1}}, dur: 1.8}}, {replace: 'eq', math: 'y = 1 - \\cos 2x: \\quad 0 \\le y \\le 2'}]}
        ]
      },
      {
        chapter: 'Solving equations',
        layout: 'figure',
        figure: {view: [-45, 390, -1.6, 1.6], axes: true, grid: true, ticks: [90, 0.5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Solve sine x equals minus a half, from zero to three sixty degrees. Draw the graph and the line.',
            do: [{title: 'Solving an equation'}, {draw: [{fn: 'sind(x)', domain: [0, 360], id: 's', color: 'blue', label: '$y = \\sin x$', labelAt: 60},
              {fn: '-0.5', domain: [-45, 390], id: 'k', color: 'yellow', label: '$y = -\\frac{1}{2}$', labelAt: 120},
              {seg: [[0, -1.6], [0, 1.6]], color: 'muted', dashed: true}, {seg: [[360, -1.6], [360, 1.6]], color: 'muted', dashed: true}]},
            {math: '\\sin x = -\\tfrac{1}{2}, \\quad 0^\\circ \\le x \\le 360^\\circ', id: 'eq'}]},
          {say: 'The calculator gives minus thirty degrees, the principal value. It is outside the interval, but the reference angle is thirty.',
            do: [{draw: [{fn: 'sind(x)', domain: [-45, 0], color: 'muted'}]}, {draw: {point: [-30, -0.5], id: 'pv', color: 'orange', label: '$-30^\\circ$', anchor: 'nw'}}, {replace: 'eq', math: '\\sin^{-1}(-\\tfrac{1}{2}) = -30^\\circ \\quad (\\text{not in the interval})'}]},
          {say: 'In the interval, the line crosses twice. By symmetry: one eighty plus thirty, and three sixty minus thirty.',
            do: [{draw: [{point: [210, -0.5], color: 'pink', label: '$210^\\circ$', anchor: 'sw'}, {point: [330, -0.5], color: 'pink', label: '$330^\\circ$', anchor: 'se'}]},
              {replace: 'eq', math: '180^\\circ + 30^\\circ = 210^\\circ, \\qquad 360^\\circ - 30^\\circ = 330^\\circ'}]},
          {say: 'So x is two hundred and ten, or three hundred and thirty degrees.',
            do: [{replace: 'eq', math: 'x = 210^\\circ \\quad\\text{or}\\quad x = 330^\\circ'}, {box: 'eq'}]}
        ]
      },
      {
        chapter: 'Multiple angles',
        layout: 'figure',
        figure: SINFIG,
        beats: [
          {say: 'Harder: two sin two x equals root three, for x from zero to three sixty. So sin two x is root three over two.',
            do: [{title: 'Multiple angles'}, {draw: {fn: 'sind(2*x)', domain: [0, 360], id: 's2', color: 'blue', label: '$y = \\sin 2x$'}},
              {math: '2\\sin 2x = \\sqrt{3} \\quad\\Rightarrow\\quad \\sin 2x = \\tfrac{\\sqrt{3}}{2}', id: 'eq'}]},
          {say: 'Let u be two x. Then u runs from zero to seven twenty: two full cycles.',
            do: [{replace: 'eq', math: 'u = 2x, \\quad 0^\\circ \\le u \\le 720^\\circ'}, {highlight: 's2'}]},
          {say: 'Sine u is root three over two at sixty and one twenty. Halving gives thirty and sixty. Stopping here is the classic mistake.',
            do: [{draw: [{fn: 'sqrt(3)/2', id: 'k', color: 'yellow', label: '$y = \\frac{\\sqrt{3}}{2}$', labelAt: 135}, {point: [30, R3 / 2], color: 'pink'}, {point: [60, R3 / 2], color: 'pink'}]},
              {replace: 'eq', math: 'u = 60^\\circ, 120^\\circ \\quad\\Rightarrow\\quad x = 30^\\circ, 60^\\circ \\quad \\ldots'}]},
          {say: 'The second cycle adds three sixty: four twenty and four eighty, so x is two ten and two forty.',
            do: [{draw: [{point: [210, R3 / 2], color: 'pink'}, {point: [240, R3 / 2], color: 'pink'}]},
              {replace: 'eq', math: 'u = 420^\\circ, 480^\\circ \\quad\\Rightarrow\\quad x = 210^\\circ, 240^\\circ'}]},
          {say: 'Four answers, one for each crossing.',
            do: [{replace: 'eq', math: 'x = 30^\\circ,\\ 60^\\circ,\\ 210^\\circ,\\ 240^\\circ'}, {box: 'eq'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: SINFIG,
        beats: [
          {say: 'Your turn. Solve two cos x plus one equals zero, from zero to three sixty degrees.',
            do: [{title: 'Your turn'}, {math: '2\\cos x + 1 = 0, \\quad 0^\\circ \\le x \\le 360^\\circ', id: 'q'},
              {draw: {fn: 'cosd(x)', domain: [0, 360], color: 'green', label: '$y = \\cos x$', labelAt: 30}}]},
          {say: 'Have a go now.', do: [{try: 'Solve $2\\cos x + 1 = 0$ for $0^\\circ \\le x \\le 360^\\circ$.', seconds: 8}]},
          {say: 'Cos x is minus a half. The reference angle is sixty, and cosine is negative in the second and third quadrants: one twenty and two forty.',
            do: [{answer: '$\\cos x = -\\tfrac{1}{2}$, so $x = 120^\\circ$ or $x = 240^\\circ$'},
              {draw: [{fn: '-0.5', color: 'yellow'}, {point: [120, -0.5], color: 'pink', label: '$120^\\circ$', anchor: 'sw'}, {point: [240, -0.5], color: 'pink', label: '$240^\\circ$', anchor: 'se'}]}]}
        ]
      },
      {
        chapter: 'Identities',
        layout: 'split',
        figure: {view: [-0.1, 1.15, -0.1, 1.05], equal: true},
        beats: [
          {say: 'Two identities hold for every angle. In the circle, the triangle has sides one, cos theta and sin theta.',
            do: [{title: 'Two identities'}, {draw: [{arc: [[0, 0], 1, 0, 90], color: 'muted'}, {poly: [[0, 0], [0.8, 0], [0.8, 0.6]], color: 'blue', fill: true},
              {angle: [[0, 0], [0.8, 0], [0.8, 0.6]], right: true, color: 'muted'}, {angle: [[0.8, 0], [0, 0], [0.8, 0.6]], label: '$\\theta$', color: 'yellow'},
              {label: [0.4, 0.3], text: '$1$', anchor: 'nw'}, {label: [0.4, 0], text: '$\\cos\\theta$', anchor: 's', color: 'green'},
              {label: [0.72, 0.3], text: '$\\sin\\theta$', anchor: 'w', color: 'pink'}]}]},
          {say: 'Pythagoras gives sin squared plus cos squared equals one. And tan theta is sin theta over cos theta.',
            do: [{math: '\\sin^2\\theta + \\cos^2\\theta \\equiv 1', id: 'i1'}, {math: '\\tan\\theta \\equiv \\dfrac{\\sin\\theta}{\\cos\\theta}', id: 'i2'}]},
          {say: 'For example, sin theta over tan theta simplifies to just cos theta.',
            do: [{math: '\\dfrac{\\sin\\theta}{\\tan\\theta} = \\sin\\theta \\times \\dfrac{\\cos\\theta}{\\sin\\theta} = \\cos\\theta', id: 'ex'}, {box: 'ex'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. Solve three sin squared theta minus five cos theta minus one equals zero, from zero to three sixty.',
            do: [{title: 'Exam-style'}, {math: '3\\sin^2\\theta - 5\\cos\\theta - 1 = 0, \\quad 0^\\circ \\le \\theta \\le 360^\\circ', id: 'q'}]},
          {say: 'Replace sin squared by one minus cos squared, so only cos theta is left.',
            do: [{math: '3(1 - \\cos^2\\theta) - 5\\cos\\theta - 1 = 0', id: 's1', note: 'using $\\sin^2\\theta = 1 - \\cos^2\\theta$'}]},
          {say: 'Tidy up, and you have a quadratic in cos theta.',
            do: [{math: '3\\cos^2\\theta + 5\\cos\\theta - 2 = 0', id: 's2'}]},
          {say: 'It factorises: three cos theta minus one, times cos theta plus two.',
            do: [{math: '(3\\cos\\theta - 1)(\\cos\\theta + 2) = 0', id: 's3'}]},
          {say: 'So cos theta is one third, or minus two. Minus two is impossible.',
            do: [{math: '\\cos\\theta = \\tfrac{1}{3} \\quad\\text{or}\\quad \\cos\\theta = -2', id: 's4', note: '$-2$ is impossible'}]},
          {say: 'Inverse cos of one third is seventy point five degrees. The partner is three sixty minus that: two hundred and eighty nine point five.',
            do: [{math: '\\theta = 70.5^\\circ \\quad\\text{or}\\quad \\theta = 360^\\circ - 70.5^\\circ = 289.5^\\circ', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: SINFIG,
        beats: [
          {say: 'To recap. Exact values come from the special triangles, with the sign from the quadrant.',
            do: [{title: 'Recap'}, {text: 'Exact values: special triangles, sign from the quadrant'},
              {draw: {fn: 'sind(x)', domain: [0, 360], color: 'blue', label: '$y = \\sin x$', labelAt: 60}}]},
          {say: 'To solve, find the principal value, then use symmetry and the period. Stretch the interval for two x.',
            do: [{text: 'Solve: principal value, then symmetry and period'},
              {draw: [{fn: '-0.5', color: 'yellow'}, {point: [210, -0.5], color: 'pink'}, {point: [330, -0.5], color: 'pink'}]}]},
          {say: 'Use sin squared plus cos squared equals one to make a quadratic. Now try the practice questions.',
            do: [{math: '\\sin^2\\theta + \\cos^2\\theta \\equiv 1', id: 'id'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
