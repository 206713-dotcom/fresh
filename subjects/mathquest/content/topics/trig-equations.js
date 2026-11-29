// Trig equations and transformed graphs (0606 Additional Mathematics 10.1-10.5): solving sin, cos, tan (and sec, cosec,
// cot via reciprocals) equations over a given domain in degrees or radians, including arguments such as 2x or x + 30,
// equations needing sin^2 + cos^2 = 1, sec^2 = 1 + tan^2 or tan = sin/cos, and the amplitude/period reading of
// y = a sin bx + c. Proving identities and the identities themselves belong to `trig-identities`; radian measure to `radians`.
import {tex, gcd, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const RAD = Math.PI / 180;
const FN = {sin: '\\sin', cos: '\\cos', tan: '\\tan'};
const F = {sin: x => Math.sin(x * RAD), cos: x => Math.cos(x * RAD), tan: x => Math.tan(x * RAD)};
const INV = {sin: k => Math.asin(k) / RAD, cos: k => Math.acos(k) / RAD, tan: k => Math.atan(k) / RAD};
const deg = n => `${tex.num(n)}^\\circ`;
const list = xs => xs.map(deg).join(',\\ ');
const oneDp = x => roundTo(x, 1).toFixed(1);
const calc = x => `${x < 0 ? '-' : ''}${(Math.floor(Math.abs(x) * 1000 + 1e-9) / 1000).toFixed(3)}\\ldots`;
const tooRound = x => Math.abs(x * 10 - Math.round(x * 10)) < 1e-6;
const frac = (p, q) => {
  const g = gcd(Math.abs(p), q) || 1;
  p /= g; q /= g;
  return q === 1 ? tex.num(p) : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`;
};

/** Every u in [lo, hi] (degrees) with f(u) = k, ascending, tidy numbers. */
function allSol(f, k, lo, hi) {
  const P = INV[f](k);
  const bases = f === 'sin' ? [P, 180 - P] : f === 'cos' ? [P, -P] : [P];
  const per = f === 'tan' ? 180 : 360, out = [];
  for (const b of bases) {
    for (let n = -10; n <= 10; n++) {
      const u = roundTo(b + n * per, 6) + 0;
      if (u >= lo - 1e-6 && u <= hi + 1e-6) out.push(u);
    }
  }
  return [...new Set(out)].sort((a, b) => a - b);
}

// Exact values: [tex of the positive value] for angles 30, 45, 60.
const EXACT = {
  sin: {30: '\\frac{1}{2}', 45: '\\frac{\\sqrt{2}}{2}', 60: '\\frac{\\sqrt{3}}{2}'},
  cos: {30: '\\frac{\\sqrt{3}}{2}', 45: '\\frac{\\sqrt{2}}{2}', 60: '\\frac{1}{2}'},
  tan: {30: '\\frac{1}{\\sqrt{3}}', 45: '1', 60: '\\sqrt{3}'}
};
/** Equation value for f at angle A with a sign: {tex, k}. */
const exactK = (f, A, neg) => ({tex: (neg ? '-' : '') + EXACT[f][A], k: (neg ? -1 : 1) * F[f](A)});

/** Practice-card graph for 0-360 degrees: f(x) with an optional horizontal line y = k. */
function graph(expr, color, k, hi = 360) {
  const items = [{fn: expr, domain: [0, hi], color}];
  if (k !== undefined) items.push({fn: String(roundTo(k, 4)), color: 'orange', label: `$y = ${tex.num(roundTo(k, 4))}$`, labelAt: hi - 20});
  return {view: [-hi / 12, hi + hi / 18, -1.6, 1.6], axes: true, grid: true, ticks: [90, 0.5], axisLabels: ['x', 'y'], items};
}

// Quadratic in f from two rational roots p1/q1 and p2/q2: (q1 f - p1)(q2 f - p2).
const ROOT_PAIRS = [[[1, 2], [-1, 1]], [[-1, 2], [1, 1]], [[1, 2], [0, 1]], [[-1, 2], [0, 1]], [[1, 2], [-1, 2]],
  [[1, 2], [1, 1]], [[-1, 2], [-1, 1]], [[0, 1], [1, 1]], [[0, 1], [-1, 1]]];
const coefs = ([[p1, q1], [p2, q2]]) => ({A: q1 * q2, B: -(q1 * p2 + q2 * p1), C: p1 * p2});
const sgn = c => (c < 0 ? `-${-c}` : `+${c}`);
/** a t^2 + b t + c = 0 where t is a TeX term such as '\\cos x' and sq its squared form. */
function quadTex(a, b, c, sq, t) {
  const parts = [[a, sq], [b, t]].filter(([co]) => co !== 0).map(([co, s], i) => tex.coef(co, s, i === 0));
  return `${parts.join('')}${c === 0 ? '' : sgn(c)} = 0`.replace('= 0', '= 0');
}
const factorTex = (q, p, t) => `${tex.coef(q, t, true)}${p > 0 ? `-${p}` : p < 0 ? `+${-p}` : ''}`;

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'trig-equations', title: 'Trig equations and transformed graphs', unit: 'add-trig', tier: 'additional',
  requires: ['trig-identities', 'radians'],
  syllabus: {'0606': ['10.1', '10.2', '10.3', '10.4', '10.5']},
  summary: 'Solve equations over degree or radian intervals and sketch transformed trig graphs.',

  learn: {
    intro: 'Sound, tides, alternating current and Ferris wheels all repeat, and engineers need to know exactly when. Solving a trig equation tells you every moment a repeating quantity reaches a chosen value.',
    sections: [
      {
        title: 'One equation, several answers',
        body: [
          'Because $\\sin x$, $\\cos x$ and $\\tan x$ repeat, an equation such as $\\sin x = \\tfrac{1}{2}$ has **many** solutions. The **domain** (for example $0^\\circ \\le x \\le 360^\\circ$) tells you which of them to list.',
          'Picture the graph of $y = \\sin x$ and the horizontal line $y = \\tfrac{1}{2}$: every crossing is a solution. Your calculator gives only the first one, the **principal value** ($30^\\circ$). The graph then gives the rest: the sine wave is symmetrical about $90^\\circ$, so the partner is $180^\\circ - 30^\\circ = 150^\\circ$.',
          'Cosine is symmetrical about $180^\\circ$, so the partner of $\\alpha$ is $360^\\circ - \\alpha$. Tangent repeats every $180^\\circ$, so the partner is $\\alpha + 180^\\circ$. Adding or subtracting full turns ($360^\\circ$) finds any more solutions inside the domain.'
        ],
        formula: '\\sin x = k:\\ x = \\alpha,\\ 180^\\circ - \\alpha \\qquad \\cos x = k:\\ x = \\alpha,\\ 360^\\circ - \\alpha \\qquad \\tan x = k:\\ x = \\alpha,\\ \\alpha + 180^\\circ',
        tip: 'Sketch the wave first. If your calculator angle is negative, it is outside a $0^\\circ$ to $360^\\circ$ domain: use symmetry or add $360^\\circ$ to bring it in.'
      },
      {
        title: 'Stretched and shifted angles',
        body: [
          'When the angle is $2x$ or $x + 30^\\circ$, call it $u$ and **change the domain with it**. If $0^\\circ \\le x \\le 360^\\circ$ and $u = 2x$, then $0^\\circ \\le u \\le 720^\\circ$: the graph of $\\sin 2x$ completes two waves, so you expect twice as many solutions.',
          'Solve for **every** $u$ in the new domain (symmetry, then add full turns), and only at the end undo the change: divide by 2, or subtract $30^\\circ$. For $\\cos(x + 30^\\circ)$ the domain for $u$ is $30^\\circ \\le u \\le 390^\\circ$, so an end value such as $390^\\circ$ can give a genuine solution.',
          'The same ideas describe the graph of $y = a\\sin bx + c$: the **amplitude** is $|a|$ (a negative $a$ also reflects the wave in the $x$-axis; here we take $a > 0$ and $b > 0$), the **period** is $\\dfrac{360^\\circ}{b}$ (or $\\dfrac{2\\pi}{b}$ in radians; for tangent $\\dfrac{180^\\circ}{b}$), and the wave is centred on $y = c$, so it runs from $c - a$ to $c + a$.'
        ],
        formula: 'y = a\\sin bx + c:\\quad \\text{amplitude } |a|,\\ \\text{period } \\frac{360^\\circ}{b},\\ \\text{range } c - |a| \\text{ to } c + |a|'
      },
      {
        title: 'Using identities, and never dividing by a trig function',
        body: [
          'An equation with two different functions cannot be solved directly. Use $\\tan x = \\dfrac{\\sin x}{\\cos x}$, $\\sin^2 x + \\cos^2 x = 1$ or $\\sec^2 x = 1 + \\tan^2 x$ to leave **one** function, which often gives a quadratic. Treat $\\cos x$ like a single letter and factorise.',
          'The reciprocal functions are turned over first: $\\sec x = 2$ means $\\cos x = \\tfrac{1}{2}$, and $\\cot x = \\dfrac{1}{\\tan x}$.',
          'Never divide by a trig function that could be zero. In $\\cos^2 x = \\cos x$, dividing by $\\cos x$ throws away every solution of $\\cos x = 0$. Move everything to one side and factorise instead.',
          'In radians the method is identical, but the domain is written with $\\pi$ (for example $0 \\le x \\le 2\\pi$) and the calculator must be in radian mode. Useful partners: $\\pi - \\alpha$ for sine, $2\\pi - \\alpha$ for cosine, $\\alpha + \\pi$ for tangent.'
        ],
        tip: 'After solving, count your answers against the picture: $\\sin 2x = k$ over $0^\\circ$ to $360^\\circ$ should give four, and a quadratic with two valid roots usually gives four or three.'
      }
    ],
    keyFacts: [
      {label: 'Partner angles in $0^\\circ$ to $360^\\circ$', tex: '\\sin x = k:\\ \\alpha,\\ 180^\\circ - \\alpha;\\quad \\cos x = k:\\ \\alpha,\\ 360^\\circ - \\alpha;\\quad \\tan x = k:\\ \\alpha,\\ \\alpha + 180^\\circ'},
      {label: 'Partner angles in radians', tex: '\\sin x = k:\\ \\alpha,\\ \\pi - \\alpha;\\quad \\cos x = k:\\ \\alpha,\\ 2\\pi - \\alpha;\\quad \\tan x = k:\\ \\alpha,\\ \\alpha + \\pi'},
      {label: 'Amplitude and period', tex: 'y = a\\sin bx + c:\\ \\text{amplitude } a,\\ \\text{period } \\frac{360^\\circ}{b}\\ \\left(\\frac{2\\pi}{b}\\right)'},
      {label: 'Pythagorean identities', tex: '\\sin^2 x + \\cos^2 x = 1,\\quad 1 + \\tan^2 x = \\sec^2 x,\\quad 1 + \\cot^2 x = \\operatorname{cosec}^2 x'},
      {label: 'Tangent and reciprocals', tex: '\\tan x = \\frac{\\sin x}{\\cos x},\\quad \\sec x = \\frac{1}{\\cos x},\\quad \\cot x = \\frac{1}{\\tan x}'}
    ]
  },

  examples: [
    {
      title: 'A sine or cosine equation to one decimal place', level: 1,
      question: 'Solve $\\cos x = -0.4$ for $0^\\circ \\le x \\le 360^\\circ$, giving your answers to 1 decimal place.',
      steps: [
        {text: 'Use inverse cosine on the calculator to find the principal value. It is the first crossing of the wave with the line $y = -0.4$.', tex: 'x = \\cos^{-1}(-0.4) = 113.578\\ldots^\\circ'},
        {text: 'Cosine is symmetrical about $180^\\circ$, so the second solution is the same distance on the other side: $360^\\circ$ minus the first.', tex: 'x = 360^\\circ - 113.578\\ldots^\\circ = 246.421\\ldots^\\circ'},
        {text: 'Both lie in the domain. Round at the end, not before, so that rounding errors do not creep in.', tex: 'x = 113.6^\\circ \\text{ or } 246.4^\\circ'},
        {text: 'Sense check: cosine is negative in the second and third quadrants, and $113.6^\\circ$ and $246.4^\\circ$ are in those quadrants.'}
      ],
      answer: '$x = 113.6^\\circ$ or $x = 246.4^\\circ$'
    },
    {
      title: 'A shifted angle', level: 2,
      question: 'Solve $\\cos(x - 20^\\circ) = 0.6$ for $0^\\circ \\le x \\le 360^\\circ$, giving your answers to 1 decimal place.',
      steps: [
        {text: 'Let $u = x - 20^\\circ$. The domain must shift with it: subtract $20^\\circ$ from every part.', tex: '-20^\\circ \\le u \\le 340^\\circ'},
        {text: 'Solve $\\cos u = 0.6$. The calculator gives the principal value, and the symmetry about $180^\\circ$ gives the partner.', tex: 'u = 53.130\\ldots^\\circ \\ \\text{ or } \\ u = 360^\\circ - 53.130\\ldots^\\circ = 306.869\\ldots^\\circ'},
        {text: 'Check against the domain for $u$. Another candidate is $-53.13^\\circ$ (one full turn back), but it is less than $-20^\\circ$, so it is not allowed. Both values above are inside $-20^\\circ \\le u \\le 340^\\circ$.'},
        {text: 'Now undo the shift: add $20^\\circ$ to each value of $u$.', tex: 'x = 53.130\\ldots^\\circ + 20^\\circ = 73.1^\\circ \\ \\text{ or } \\ x = 306.869\\ldots^\\circ + 20^\\circ = 326.9^\\circ'},
        {text: 'Check one: $\\cos(73.1^\\circ - 20^\\circ) = \\cos 53.1^\\circ \\approx 0.6$.'}
      ],
      answer: '$x = 73.1^\\circ$ or $x = 326.9^\\circ$'
    },
    {
      title: 'Reciprocals and an identity', level: 3,
      question: 'Solve $4\\cot x = \\tan x$ for $0^\\circ \\le x \\le 360^\\circ$, giving your answers to 1 decimal place.',
      steps: [
        {text: 'Write $\\cot x$ as the reciprocal of $\\tan x$, so the equation has only one function.', tex: '\\frac{4}{\\tan x} = \\tan x'},
        {text: '$\\cot x$ only exists when $\\tan x \\ne 0$, so we may multiply both sides by $\\tan x$ without losing a solution.', tex: '4 = \\tan^2 x'},
        {text: 'Take the square root, and remember **both** signs: the equation $\\tan^2 x = 4$ is true when $\\tan x$ is $2$ or $-2$.', tex: '\\tan x = 2 \\ \\text{ or } \\ \\tan x = -2'},
        {text: 'For $\\tan x = 2$: the calculator gives $63.435\\ldots^\\circ$, and tangent repeats every $180^\\circ$.', tex: 'x = 63.4^\\circ,\\ 243.4^\\circ'},
        {text: 'For $\\tan x = -2$: the calculator gives $-63.435\\ldots^\\circ$. Add $180^\\circ$ and $360^\\circ$ to bring it into the domain.', tex: 'x = 116.6^\\circ,\\ 296.6^\\circ'},
        {text: 'Four solutions in total: $\\tan x = 2$ and $\\tan x = -2$ each give two solutions between $0^\\circ$ and $360^\\circ$.'}
      ],
      answer: '$x = 63.4^\\circ,\\ 116.6^\\circ,\\ 243.4^\\circ,\\ 296.6^\\circ$'
    }
  ],

  mistakes: [
    {
      wrong: '$\\sin 2x = \\tfrac{1}{2}$ for $0^\\circ \\le x \\le 360^\\circ$: $2x = 30^\\circ$, so $x = 15^\\circ$ (or $75^\\circ$).',
      right: 'Widen the interval for $2x$ to $0^\\circ \\le 2x \\le 720^\\circ$ first: $2x = 30^\\circ, 150^\\circ, 390^\\circ, 510^\\circ$, so $x = 15^\\circ, 75^\\circ, 195^\\circ, 255^\\circ$.',
      why: 'The graph of $\\sin 2x$ completes two waves in $360^\\circ$, so there are four crossings, not two. Always transform the domain before solving.'
    },
    {
      wrong: '$\\cos^2 x = \\cos x$. Divide by $\\cos x$: $\\cos x = 1$, so $x = 0^\\circ$ or $360^\\circ$.',
      right: '$\\cos x(\\cos x - 1) = 0$, so $\\cos x = 0$ or $\\cos x = 1$: $x = 0^\\circ, 90^\\circ, 270^\\circ, 360^\\circ$.',
      why: 'Dividing by $\\cos x$ discards every solution where $\\cos x = 0$. Test $x = 90^\\circ$: $\\cos^2 90^\\circ = 0 = \\cos 90^\\circ$, so it works but the wrong method lost it.'
    },
    {
      wrong: '$\\sin^2 x = \\tfrac{1}{4}$, so $\\sin x = \\tfrac{1}{2}$ and $x = 30^\\circ$ or $150^\\circ$.',
      right: '$\\sin x = \\pm\\tfrac{1}{2}$, so $x = 30^\\circ, 150^\\circ, 210^\\circ, 330^\\circ$ in $0^\\circ \\le x \\le 360^\\circ$.',
      why: 'Square roots have two signs. Test $x = 210^\\circ$: $\\sin 210^\\circ = -\\tfrac{1}{2}$, and squaring gives $\\tfrac{1}{4}$, so it is also a solution.'
    }
  ],

  questions: [
    {id: 'q1', level: 1, calc: false, figure: graph('sind(x)', 'blue', 0.5),
      prompt: 'Solve $\\sin x = 0.5$ for $0^\\circ \\le x \\le 360^\\circ$. The graph of $y = \\sin x$ and the line $y = 0.5$ are shown.',
      answer: {type: 'set', values: [30, 150]},
      hint: 'The calculator gives the first crossing. The wave is symmetrical about $90^\\circ$, which gives the second.',
      solution: ['$x = \\sin^{-1}(0.5) = 30^\\circ$', 'Sine is symmetrical about $90^\\circ$: $x = 180^\\circ - 30^\\circ = 150^\\circ$', '$x = 30^\\circ$ or $150^\\circ$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Solve $\\cos x = -0.5$ for $0^\\circ \\le x \\le 360^\\circ$.',
      answer: {type: 'set', values: [120, 240]},
      hint: 'Cosine is symmetrical about $180^\\circ$, so the partner of $\\alpha$ is $360^\\circ - \\alpha$.',
      solution: ['$x = \\cos^{-1}(-0.5) = 120^\\circ$', 'Partner: $x = 360^\\circ - 120^\\circ = 240^\\circ$', '$x = 120^\\circ$ or $240^\\circ$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'Solve $\\tan x = 1$ for $0^\\circ \\le x \\le 360^\\circ$.',
      answer: {type: 'set', values: [45, 225]},
      hint: 'Tangent repeats every $180^\\circ$.',
      solution: ['$x = \\tan^{-1}(1) = 45^\\circ$', 'Tangent repeats every $180^\\circ$: $x = 45^\\circ + 180^\\circ = 225^\\circ$', '$x = 45^\\circ$ or $225^\\circ$']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Write down the period, in degrees, of $y = \\cos 3x$.',
      answer: {type: 'number', value: 120},
      hint: 'The ordinary cosine wave repeats every $360^\\circ$. Here the angle $3x$ is three times as fast.',
      solution: ['The period of $y = \\cos bx$ is $\\dfrac{360^\\circ}{b}$.', 'Period $= \\dfrac{360^\\circ}{3} = 120^\\circ$.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'You are solving $\\sin 2x = 0.5$ for $0^\\circ \\le x \\le 360^\\circ$ by letting $u = 2x$. What range of values of $u$ must you solve for?',
      answer: {type: 'mcq', choices: ['$0^\\circ \\le u \\le 180^\\circ$', '$0^\\circ \\le u \\le 360^\\circ$', '$0^\\circ \\le u \\le 720^\\circ$', '$0^\\circ \\le u \\le 1440^\\circ$'], correct: 2,
        why: {0: 'You halved the range. If $u = 2x$ then $u$ is twice as big as $x$, so the range doubles.', 1: 'You kept the original range, and would miss the solutions from the second wave of $\\sin 2x$.', 3: 'You multiplied by $4$. Multiply by $2$ only, because $u = 2x$.'}},
      hint: 'Double every part of $0^\\circ \\le x \\le 360^\\circ$.',
      solution: ['$u = 2x$, so double each part of the inequality.', '$0^\\circ \\le u \\le 720^\\circ$']},
    {id: 'q6', level: 2, calc: false, figure: graph('sind(2*x)', 'blue', 0.5, 180),
      prompt: 'Solve $\\sin 2x = 0.5$ for $0^\\circ \\le x \\le 180^\\circ$.',
      answer: {type: 'set', values: [15, 75]},
      hint: 'Let $u = 2x$ and find the range of $u$ first.',
      solution: ['$0^\\circ \\le x \\le 180^\\circ$ means $0^\\circ \\le u \\le 360^\\circ$, where $u = 2x$.', '$\\sin u = 0.5$: $u = 30^\\circ$ or $180^\\circ - 30^\\circ = 150^\\circ$', 'Divide by $2$: $x = 15^\\circ$ or $75^\\circ$']},
    {id: 'q7', level: 2, calc: true,
      prompt: 'Solve $3\\sin x + 1 = 0$ for $0^\\circ \\le x \\le 360^\\circ$, giving your answers correct to 1 decimal place.',
      answer: {type: 'set', values: [199.5, 340.5], tol: 0.1, dp: 1},
      hint: 'Get $\\sin x$ on its own first. A negative value of sine means the solutions are in the third and fourth quadrants.',
      solution: ['$\\sin x = -\\tfrac{1}{3}$', 'Calculator: $\\sin^{-1}(-\\tfrac{1}{3}) = -19.471\\ldots^\\circ$, which is outside the domain.', '$x = 180^\\circ + 19.471\\ldots^\\circ = 199.5^\\circ$ and $x = 360^\\circ - 19.471\\ldots^\\circ = 340.5^\\circ$']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'Solve $\\cos(x + 30^\\circ) = \\dfrac{\\sqrt{3}}{2}$ for $0^\\circ \\le x \\le 360^\\circ$.',
      answer: {type: 'set', values: [0, 300, 360]},
      hint: 'If $u = x + 30^\\circ$, then $30^\\circ \\le u \\le 390^\\circ$. Check whether $390^\\circ$ is a solution of $\\cos u = \\frac{\\sqrt{3}}{2}$.',
      solution: ['Let $u = x + 30^\\circ$, so $30^\\circ \\le u \\le 390^\\circ$.', '$\\cos u = \\frac{\\sqrt{3}}{2}$: $u = 30^\\circ$, $330^\\circ$, and $30^\\circ + 360^\\circ = 390^\\circ$', 'Subtract $30^\\circ$: $x = 0^\\circ$, $300^\\circ$ or $360^\\circ$']},
    {id: 'q9', level: 2, calc: true,
      prompt: 'Solve $2\\sin x = 1$ for $0 \\le x \\le 2\\pi$, where $x$ is in radians. Give your answers correct to 2 decimal places.',
      answer: {type: 'set', values: [0.52, 2.62], tol: 0.01, dp: 2},
      hint: 'Put your calculator in radian mode. The partner of $\\alpha$ for sine is $\\pi - \\alpha$.',
      solution: ['$\\sin x = \\tfrac{1}{2}$, so $x = \\dfrac{\\pi}{6} = 0.52$ (radians).', 'Partner: $x = \\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6} = 2.62$', '$x = 0.52$ or $x = 2.62$']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'Solve $2\\sin^2 x = 1$ for $0^\\circ \\le x \\le 180^\\circ$.',
      answer: {type: 'set', values: [45, 135]},
      hint: 'Take the square root of both sides, and think about whether the negative root gives any angles between $0^\\circ$ and $180^\\circ$.',
      solution: ['$\\sin^2 x = \\tfrac{1}{2}$, so $\\sin x = \\pm\\dfrac{\\sqrt{2}}{2}$.', 'Sine is never negative for $0^\\circ \\le x \\le 180^\\circ$, so only $\\sin x = \\frac{\\sqrt{2}}{2}$ counts.', '$x = 45^\\circ$ or $180^\\circ - 45^\\circ = 135^\\circ$']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'Nia is solving $\\cos^2 x = \\cos x$. She divides both sides by $\\cos x$ and gets $\\cos x = 1$. What goes wrong?',
      answer: {type: 'mcq', choices: ['She loses the solutions where $\\cos x = 0$.', 'You cannot divide an equation by a function.', 'She should have taken the square root of both sides.', 'Nothing: $\\cos x = 1$ gives every solution.'], correct: 0,
        why: {1: 'Dividing is allowed, but only by something that is never zero. $\\cos x$ is zero at $90^\\circ$ and $270^\\circ$.', 2: 'Square rooting would give $\\cos x = \\pm\\sqrt{\\cos x}$, which does not help. Factorise instead.', 3: '$x = 90^\\circ$ satisfies the original equation ($0 = 0$) but not $\\cos x = 1$.'}},
      hint: 'Test $x = 90^\\circ$ in the original equation.',
      solution: ['$\\cos x = 0$ is a solution of $\\cos^2 x = \\cos x$ (both sides are $0$).', 'Dividing by $\\cos x$ removes it. Instead: $\\cos x(\\cos x - 1) = 0$.']},
    {id: 'q12', level: 2, calc: false,
      prompt: 'How many solutions does $\\sin 2x = 0.4$ have for $0^\\circ \\le x \\le 360^\\circ$?',
      answer: {type: 'number', value: 4},
      hint: 'How many waves of $y = \\sin 2x$ fit between $0^\\circ$ and $360^\\circ$, and how often does each wave cross $y = 0.4$?',
      solution: ['$\\sin 2x$ has period $180^\\circ$, so there are two complete waves in $360^\\circ$.', 'Each wave crosses $y = 0.4$ twice.', '$2 \\times 2 = 4$ solutions.']},
    {id: 'q13', level: 3, calc: true,
      prompt: 'Solve $6\\sin^2 x + \\cos x - 5 = 0$ for $0^\\circ \\le x \\le 360^\\circ$, giving your answers to 1 decimal place where necessary.',
      answer: {type: 'set', values: [60, 109.5, 250.5, 300], tol: 0.1},
      hint: 'Replace $\\sin^2 x$ using $\\sin^2 x + \\cos^2 x = 1$, then factorise the quadratic in $\\cos x$.',
      solution: ['$6(1 - \\cos^2 x) + \\cos x - 5 = 0$, which gives $6\\cos^2 x - \\cos x - 1 = 0$.', '$(3\\cos x + 1)(2\\cos x - 1) = 0$, so $\\cos x = -\\tfrac{1}{3}$ or $\\cos x = \\tfrac{1}{2}$.', '$\\cos x = \\tfrac{1}{2}$: $x = 60^\\circ$ or $300^\\circ$.', '$\\cos x = -\\tfrac{1}{3}$: $x = 109.5^\\circ$ or $360^\\circ - 109.47^\\circ = 250.5^\\circ$.']},
    {id: 'q14', level: 3, calc: true,
      prompt: 'Solve $2\\sec^2 x + \\tan x - 3 = 0$ for $0^\\circ \\le x \\le 360^\\circ$, giving your answers correct to 1 decimal place where necessary.',
      answer: {type: 'set', values: [26.6, 135, 206.6, 315], tol: 0.1},
      hint: 'Use $\\sec^2 x = 1 + \\tan^2 x$ to get a quadratic in $\\tan x$.',
      solution: ['$2(1 + \\tan^2 x) + \\tan x - 3 = 0$, so $2\\tan^2 x + \\tan x - 1 = 0$.', '$(2\\tan x - 1)(\\tan x + 1) = 0$, so $\\tan x = \\tfrac{1}{2}$ or $\\tan x = -1$.', '$\\tan x = \\tfrac{1}{2}$: $x = 26.6^\\circ$ or $206.6^\\circ$.', '$\\tan x = -1$: $x = 135^\\circ$ or $315^\\circ$.']},
    {id: 'q15', level: 3, calc: true,
      prompt: 'Solve $2\\cos 3x = 1$ for $0 \\le x \\le \\pi$, where $x$ is in radians. Give your answers correct to 2 decimal places.',
      answer: {type: 'set', values: [0.35, 1.75, 2.44], tol: 0.01, dp: 2},
      hint: 'Let $u = 3x$. What is the range of $u$ in radians? List every value of $u$ with $\\cos u = \\tfrac{1}{2}$ in that range.',
      solution: ['$0 \\le x \\le \\pi$ means $0 \\le u \\le 3\\pi$, where $u = 3x$, and $\\cos u = \\tfrac{1}{2}$.', '$u = \\dfrac{\\pi}{3},\\ \\dfrac{5\\pi}{3},\\ \\dfrac{7\\pi}{3}$ (the next value, $\\frac{11\\pi}{3}$, is beyond $3\\pi$).', 'Divide by $3$: $x = \\dfrac{\\pi}{9},\\ \\dfrac{5\\pi}{9},\\ \\dfrac{7\\pi}{9} = 0.35,\\ 1.75,\\ 2.44$']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'A seat on a Ferris wheel is $h$ metres above the ground $t$ minutes after the wheel starts, where $h = 6 + 4\\cos(30t)^\\circ$ for $0 \\le t \\le 12$. Find the times when the seat is $8$ metres above the ground.',
      answer: {type: 'set', values: [2, 10]},
      hint: 'Put $h = 8$ and rearrange to $\\cos(30t) = \\ldots$. Then find the range of $30t$.',
      solution: ['$6 + 4\\cos(30t)^\\circ = 8$, so $\\cos(30t)^\\circ = \\tfrac{1}{2}$.', '$0 \\le t \\le 12$ means $0^\\circ \\le 30t \\le 360^\\circ$.', '$30t = 60^\\circ$ or $360^\\circ - 60^\\circ = 300^\\circ$', '$t = 2$ or $t = 10$ minutes.']},
    {id: 'q17', level: 2, calc: false,
      prompt: 'Solve $\\tan x = \\sqrt{3}$ for $0 \\le x < \\pi$, where $x$ is in radians. Give your answer as a multiple of $\\pi$.',
      answer: {type: 'expr', value: 'pi/3', vars: []},
      hint: '$\\tan 60^\\circ = \\sqrt{3}$. What is $60^\\circ$ in radians? Does tangent repeat again before $\\pi$?',
      solution: ['$\\tan 60^\\circ = \\sqrt{3}$ and $60^\\circ = \\dfrac{\\pi}{3}$ radians.', 'The next solution would be $\\dfrac{\\pi}{3} + \\pi$, which is outside the domain.', '$x = \\dfrac{\\pi}{3}$']},
    {id: 'q18', level: 2, calc: false,
      prompt: 'Solve $\\sec x = 2$ for $0^\\circ \\le x \\le 360^\\circ$.',
      answer: {type: 'set', values: [60, 300]},
      hint: '$\\sec x = \\dfrac{1}{\\cos x}$. Turn the equation into one about $\\cos x$.',
      solution: ['$\\sec x = 2$ means $\\cos x = \\tfrac{1}{2}$.', '$x = 60^\\circ$ and $360^\\circ - 60^\\circ = 300^\\circ$.']}
  ],

  generators: [
    {
      // Basic sin/cos/tan = decimal, 1 d.p., two answers in 0-360
      id: 'g-basic', level: 1,
      make(r) {
        const f = r.pick(['sin', 'cos', 'tan']);
        const mags = f === 'tan' ? [0.5, 1.5, 2, 3, 0.3, 4] : [0.2, 0.3, 0.4, 0.6, 0.7, 0.8];
        let k = 0, xs = [];
        for (let i = 0; i < 40; i++) {
          k = r.pick(mags) * r.sign();
          xs = allSol(f, k, 0, 360);
          if (xs.length === 2 && !xs.some(tooRound)) break;
        }
        const P = INV[f](k), neg = k < 0;
        const sh = x => oneDp(x);
        let steps;
        if (f === 'sin') steps = neg ? [`$${FN[f]}^{-1}(${tex.num(k)}) = ${calc(P)}^\\circ$, which is outside the domain. Sine is negative in the third and fourth quadrants.`, `$x = 180^\\circ + ${calc(-P)}^\\circ = ${sh(xs[0])}^\\circ$ and $x = 360^\\circ - ${calc(-P)}^\\circ = ${sh(xs[1])}^\\circ$`]
          : [`$x = \\sin^{-1}(${tex.num(k)}) = ${calc(P)}^\\circ$`, `Sine is symmetrical about $90^\\circ$: $x = 180^\\circ - ${calc(P)}^\\circ = ${sh(xs[1])}^\\circ$`];
        if (f === 'cos') steps = [`$x = \\cos^{-1}(${tex.num(k)}) = ${calc(P)}^\\circ$`, `Cosine is symmetrical about $180^\\circ$: $x = 360^\\circ - ${calc(P)}^\\circ = ${sh(xs[1])}^\\circ$`];
        if (f === 'tan') steps = neg ? [`$\\tan^{-1}(${tex.num(k)}) = ${calc(P)}^\\circ$, which is outside the domain.`, `Tangent repeats every $180^\\circ$: $x = ${sh(180 + P)}^\\circ$ (add $180^\\circ$) and $x = ${sh(360 + P)}^\\circ$ (add $360^\\circ$)`]
          : [`$x = \\tan^{-1}(${tex.num(k)}) = ${calc(P)}^\\circ$`, `Tangent repeats every $180^\\circ$: $x = ${calc(P)}^\\circ + 180^\\circ = ${sh(xs[1])}^\\circ$`];
        const eq = r.pick([`${FN[f]} x = ${tex.num(k)}`, `${FN[f]} \\theta = ${tex.num(k)}`]);
        const v = eq.includes('theta') ? '\\theta' : 'x';
        return {
          level: 1, calc: true,
          prompt: `Solve $${eq}$ for $0^\\circ \\le ${v} \\le 360^\\circ$, giving your answers correct to 1 decimal place.`,
          answer: {type: 'set', values: xs.map(x => roundTo(x, 1)), tol: 0.1, dp: 1},
          hint: neg ? 'The calculator will give a negative angle. Use the graph or the quadrants to find the two angles inside $0^\\circ$ to $360^\\circ$.' : 'The calculator gives the first answer. Use the symmetry (or the period) of the graph for the second.',
          solution: [...steps, `$${v} = ${sh(xs[0])}^\\circ$ or $${v} = ${sh(xs[1])}^\\circ$`]
        };
      }
    },
    {
      // Amplitude, period, max or min value of y = a f(bx) + c
      id: 'g-graph-features', level: 1,
      make(r) {
        const ask = r.pick(['period', 'period', 'amplitude', 'max', 'min']);
        const f = ask === 'period' ? r.pick(['sin', 'cos', 'tan']) : r.pick(['sin', 'cos']);
        const a = r.int(2, 6), c = r.pick([-3, -2, -1, 0, 0, 1, 2, 3]);
        const b = f === 'tan' ? r.pick([2, 3, 4, 5, 6, 9]) : r.pick([2, 3, 4, 5, 6, 8, 9, 10]);
        const fnTex = `${a === 1 ? '' : a}${FN[f]} ${b}x`;
        const eq = `y = ${fnTex}${c === 0 ? '' : ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}`}`;
        const per = (f === 'tan' ? 180 : 360) / b;
        const T = {
          period: {text: 'the period, in degrees', value: per, sol: [`For $y = a${FN[f]}\\,bx + c$ the period is $\\dfrac{${f === 'tan' ? 180 : 360}^\\circ}{b}$.`, `Here $b = ${b}$, so the period is $\\dfrac{${f === 'tan' ? 180 : 360}^\\circ}{${b}} = ${per}^\\circ$.`], hint: `The period of $y = ${FN[f]} x$ is $${f === 'tan' ? 180 : 360}^\\circ$. Dividing the angle by $b$... multiplying it by $${b}$ makes the graph repeat $${b}$ times as often.`},
          amplitude: {text: 'the amplitude', value: a, sol: [`The amplitude is the number in front of the ${f}: $a = ${a}$.`, c === 0 ? 'It is the height of the wave above (and below) its middle line, $y = 0$.' : `Adding $${c}$ only moves the whole wave up or down; it does not change its height from the middle.`], hint: 'The amplitude is the distance from the middle of the wave to its peak.'},
          max: {text: 'the maximum value of $y$', value: a + c, sol: [`$${FN[f]}\\,${b}x$ has a largest value of $1$, so the largest value of $y$ is $${a} \\times 1${c === 0 ? '' : ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}`}$.`, `Maximum $= ${a + c}$`], hint: 'What is the largest value that sine or cosine can take?'},
          min: {text: 'the minimum value of $y$', value: c - a, sol: [`$${FN[f]}\\,${b}x$ has a smallest value of $-1$, so the smallest value of $y$ is $${a} \\times (-1)${c === 0 ? '' : ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}`}$.`, `Minimum $= ${c - a}$`], hint: 'What is the smallest value that sine or cosine can take?'}
        }[ask];
        if (ask === 'period') T.hint = `The period of $y = ${FN[f]} x$ is $${f === 'tan' ? 180 : 360}^\\circ$. Replacing $x$ by $${b}x$ makes the graph repeat $${b}$ times as often.`;
        return {
          level: 1, calc: false,
          prompt: `For the graph of $${eq}$, write down ${T.text}.`,
          answer: {type: 'number', value: T.value},
          hint: T.hint, solution: T.sol
        };
      }
    },
    {
      // sin/cos/tan(bx) = exact value, whole-degree answers over a domain
      id: 'g-multiple', level: 2,
      make(r) {
        let f, A, neg, b, R, us, xs;
        for (let i = 0; i < 60; i++) {
          f = r.pick(['sin', 'cos', 'tan']);
          A = r.pick([30, 45, 60]);
          neg = r.chance(0.35);
          b = r.pick([2, 3]);
          R = r.pick([180, 360]);
          us = allSol(f, exactK(f, A, neg).k, 0, b * R);
          xs = us.map(u => u / b);
          if (xs.length >= 2 && xs.length <= 6 && xs.every(Number.isInteger)) break;
        }
        const K = exactK(f, A, neg);
        return {
          level: 2, calc: false,
          prompt: `Solve $${FN[f]} ${b}x = ${K.tex}$ for $0^\\circ \\le x \\le ${R}^\\circ$.`,
          answer: {type: 'set', values: xs},
          hint: `Let $u = ${b}x$. What range of values of $u$ must you cover? There will be more solutions than for $${FN[f]} x = ${K.tex}$.`,
          solution: [`Let $u = ${b}x$. From $0^\\circ \\le x \\le ${R}^\\circ$ we get $0^\\circ \\le u \\le ${b * R}^\\circ$.`,
            `$${FN[f]} u = ${K.tex}$ has solutions $u = ${list(us)}$ in this range (symmetry of the graph gives the partner in each ${f === 'tan' ? '$180^\\circ$' : 'turn'}, and adding full turns finds the rest).`,
            `Divide by $${b}$: $x = ${list(xs)}$`]
        };
      }
    },
    {
      // sin/cos/tan(x + s) = exact value, domain for u shifted
      id: 'g-shift', level: 2,
      make(r) {
        let f, A, neg, s, us, xs;
        for (let i = 0; i < 60; i++) {
          f = r.pick(['sin', 'cos', 'tan']);
          A = r.pick([30, 45, 60]);
          neg = r.chance(0.35);
          s = r.pick([10, 20, 30, 40, 50]) * r.sign();
          us = allSol(f, exactK(f, A, neg).k, s, 360 + s);
          xs = us.map(u => u - s);
          if (xs.length >= 2) break;
        }
        const K = exactK(f, A, neg), t = `x ${s > 0 ? '+' : '-'} ${Math.abs(s)}^\\circ`;
        return {
          level: 2, calc: false,
          prompt: `Solve $${FN[f]}(${t}) = ${K.tex}$ for $0^\\circ \\le x \\le 360^\\circ$.`,
          answer: {type: 'set', values: xs},
          hint: `Let $u = ${t}$ and shift the domain: what are the smallest and largest values of $u$? Check the end values too.`,
          solution: [`Let $u = ${t}$. Then $${s}^\\circ \\le u \\le ${360 + s}^\\circ$.`,
            `$${FN[f]} u = ${K.tex}$ gives $u = ${list(us)}$ in this range.`,
            `Undo the shift, ${s > 0 ? `subtract $${s}^\\circ$` : `add $${-s}^\\circ$`}: $x = ${list(xs)}$`]
        };
      }
    },
    {
      // Radians: sin/cos/tan x = exact value, 0 to 2 pi, answers to 2 d.p.
      id: 'g-radians', level: 2,
      make(r) {
        let f, A, neg, us;
        for (let i = 0; i < 60; i++) {
          f = r.pick(['sin', 'cos', 'tan']);
          A = r.pick([30, 45, 60]);
          neg = r.chance(0.4);
          us = allSol(f, exactK(f, A, neg).k, 0, 360);
          if (us.length === 2) break;
        }
        const K = exactK(f, A, neg);
        const pi = d => {
          const g = gcd(d, 180), p = d / g, q = 180 / g;
          return q === 1 ? (p === 1 ? '\\pi' : `${p}\\pi`) : `\\frac{${p === 1 ? '' : p}\\pi}{${q}}`;
        };
        const vals = us.map(u => roundTo(u * RAD, 2));
        return {
          level: 2, calc: true,
          prompt: `Solve $${FN[f]} x = ${K.tex}$ for $0 \\le x \\le 2\\pi$, where $x$ is in radians. Give your answers correct to 2 decimal places.`,
          answer: {type: 'set', values: vals, tol: 0.01, dp: 2},
          hint: `Use radian mode, or remember that $${A}^\\circ$ is $${pi(A)}$ radians. The partners are $\\pi - \\alpha$ for sine, $2\\pi - \\alpha$ for cosine and $\\alpha + \\pi$ for tangent.`,
          solution: [`The reference angle is $${A}^\\circ = ${pi(A)}$ radians, and the equation is ${neg ? 'negative' : 'positive'}, so the solutions in $0$ to $2\\pi$ are $x = ${us.map(u => pi(u)).join(',\\ ')}$.`,
            `As decimals: $x = ${vals.map(v => v.toFixed(2)).join(',\\ ')}$`]
        };
      }
    },
    {
      // Quadratic in one trig function, factorise (roots 1/2, -1, 0 ...)
      id: 'g-quadratic', level: 2,
      make(r) {
        const f = r.pick(['sin', 'cos']), pair = r.pick(ROOT_PAIRS), v = r.pick(['x', 'x', '\\theta']);
        const {A, B, C} = coefs(pair);
        const t = `${FN[f]} ${v}`, sq = `${FN[f]}^2 ${v}`;
        const roots = pair.map(([p, q]) => ({tex: frac(p, q), k: p / q}));
        const us = [...new Set(roots.flatMap(rt => allSol(f, rt.k, 0, 360)))].sort((a, b) => a - b);
        const rootText = roots.map(rt => `$${t} = ${rt.tex}$`).join(' or ');
        return {
          level: 2, calc: false,
          prompt: `Solve $${quadTex(A, B, C, sq, t)}$ for $0^\\circ \\le ${v} \\le 360^\\circ$.`,
          answer: {type: 'set', values: us},
          hint: `Treat $${t}$ as a single letter and factorise. Then solve each of the two equations.`,
          solution: [`Factorise: $(${factorTex(pair[0][1], pair[0][0], t)})(${factorTex(pair[1][1], pair[1][0], t)}) = 0$`,
            `So ${rootText}.`,
            `Solve each over $0^\\circ \\le ${v} \\le 360^\\circ$ using the graph, then list them together: $${v} = ${list(us)}$`]
        };
      }
    },
    {
      // Mixed sin and cos: use sin^2 + cos^2 = 1 to make a quadratic
      id: 'g-identity', level: 3,
      make(r) {
        const f = r.pick(['sin', 'cos']), g = f === 'sin' ? 'cos' : 'sin', pair = r.pick(ROOT_PAIRS.filter(([[p1, q1], [p2, q2]]) => q1 * p2 + q2 * p1 !== 0)); // B = 0 would leave a single function: no identity needed
        const {A, B, C} = coefs(pair);
        // quadratic in f (A f^2 + B f + C = 0)  becomes  A g^2 - B f - (A + C) = 0  after f^2 = 1 - g^2 (sign flipped)
        const terms = [[A, `${FN[g]}^2 x`], [-B, `${FN[f]} x`]].filter(([c]) => c !== 0).map(([c, s], i) => tex.coef(c, s, i === 0));
        const eqn = `${terms.join('')}${A + C === 0 ? '' : sgn(-(A + C))} = 0`;
        const roots = pair.map(([p, q]) => ({tex: frac(p, q), k: p / q}));
        const us = [...new Set(roots.flatMap(rt => allSol(f, rt.k, 0, 360)))].sort((a, b) => a - b);
        const t = `${FN[f]} x`;
        return {
          level: 3, calc: false,
          prompt: `Solve $${eqn}$ for $0^\\circ \\le x \\le 360^\\circ$.`,
          answer: {type: 'set', values: us},
          hint: `Two different functions appear. Use $\\sin^2 x + \\cos^2 x = 1$ to write $${FN[g]}^2 x$ in terms of $${FN[f]} x$.`,
          solution: [`Replace $${FN[g]}^2 x$ by $1 - ${FN[f]}^2 x$, then collect terms: $${quadTex(A, B, C, `${FN[f]}^2 x`, t)}$`,
            `Factorise: $(${factorTex(pair[0][1], pair[0][0], t)})(${factorTex(pair[1][1], pair[1][0], t)}) = 0$, so $${t} = ${roots[0].tex}$ or $${t} = ${roots[1].tex}$.`,
            `Solving each in $0^\\circ \\le x \\le 360^\\circ$ gives $x = ${list(us)}$`]
        };
      }
    },
    {
      // Context: h = m + a f(bt) = m + a/2, times in 0 to 24
      id: 'g-context', level: 3,
      make(r) {
        const f = r.pick(['sin', 'cos']), b = r.pick([15, 30]), a = r.pick([2, 4, 6]);
        // Target value of the trig function: exact +-1/2 (no calculator) or a decimal (calculator, 1 d.p.)
        const exact = r.chance(0.4);
        const k = exact ? r.pick([0.5, -0.5]) : r.pick([0.3, -0.3, 0.2, -0.2, 0.4, -0.4, 0.6, -0.6]);
        const kTex = exact ? `${k < 0 ? '-' : ''}\\tfrac{1}{2}` : tex.num(k);
        const m = a + r.int(1, 4), X = roundTo(m + a * k, 2), Xs = tex.num(X);
        const us = allSol(f, k, 0, 24 * b);
        const ts = us.map(u => (exact ? u / b : roundTo(u / b, 1)));
        const showT = t => (exact ? tex.num(t) : t.toFixed(1));
        const ctx = r.pick([
          {intro: `The depth of water, $d$ metres, in a harbour is modelled by $d = ${m} + ${a}${FN[f]}(${b}t)^\\circ$, where $t$ is the time in hours after midnight and $0 \\le t \\le 24$.`, ask: `Find the times when the depth is $${Xs}$ metres.`},
          {intro: `The temperature, $T\\,^\\circ$C, in a greenhouse is modelled by $T = ${m} + ${a}${FN[f]}(${b}t)^\\circ$, where $t$ is the time in hours after midnight and $0 \\le t \\le 24$.`, ask: `Find the times when the temperature is $${Xs}\\,^\\circ$C.`},
          {intro: `The height, $h$ metres, of a buoy above the sea floor is modelled by $h = ${m} + ${a}${FN[f]}(${b}t)^\\circ$, where $t$ is the time in hours after the first reading and $0 \\le t \\le 24$.`, ask: `Find the times when $h = ${Xs}$.`}
        ]);
        const aCalc = exact ? '' : ' Give your times in hours correct to 1 decimal place.';
        const solU = exact ? list(us) : us.map(u => `${roundTo(u, 1).toFixed(1)}^\\circ`).join(',\\ ');
        return {
          level: 3, calc: !exact,
          prompt: `${ctx.intro} ${ctx.ask}${aCalc}`,
          answer: exact ? {type: 'set', values: ts, var: 't'} : {type: 'set', values: ts, tol: 0.1, dp: 1, var: 't'},
          hint: `Set the model equal to $${Xs}$ and rearrange to $${FN[f]}(${b}t) = \\ldots$. Then work out the range of $${b}t$.`,
          solution: [`$${m} + ${a}${FN[f]}(${b}t)^\\circ = ${Xs}$, so $${a}${FN[f]}(${b}t)^\\circ = ${tex.num(roundTo(X - m, 2))}$ and $${FN[f]}(${b}t)^\\circ = ${kTex}$.`,
            `$0 \\le t \\le 24$ means $0^\\circ \\le ${b}t \\le ${24 * b}^\\circ$.`,
            `$${FN[f]} u = ${kTex}$ has solutions $u = ${solU}$ in this range.`,
            `Divide by $${b}$: $t = ${ts.map(showT).join(',\\ ')}$ hours.`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Why more than one answer', layout: 'figure',
        figure: {view: [-30, 380, -1.6, 1.6], axes: true, grid: true, ticks: [90, 0.5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'A sine wave rises and falls again and again, so a sine equation has more than one answer. Solve sine x equals one half, from zero to three hundred and sixty degrees.',
            do: [{title: 'Why more than one answer'}, {draw: {fn: 'sind(x)', domain: [0, 360], id: 'w', color: 'blue', label: '$y = \\sin x$'}}, {math: '\\sin x = \\tfrac{1}{2}', id: 'eq'}]},
          {say: 'Draw the horizontal line at one half. Every place the wave crosses it is a solution.',
            do: [{draw: {fn: '0.5', id: 'k', color: 'orange', label: '$y = \\tfrac{1}{2}$', labelAt: 330}}]},
          {say: 'The calculator gives the first crossing: inverse sine of one half is thirty degrees.',
            do: [{draw: [{point: [30, 0.5], id: 'p1', color: 'pink'}, {seg: [[30, 0.5], [30, 0]], color: 'pink', dashed: true}]}, {replace: 'eq', math: 'x = \\sin^{-1}(\\tfrac{1}{2}) = 30^\\circ'}]},
          {say: 'The wave is symmetrical about ninety degrees, so the second crossing is one hundred and eighty minus thirty: one hundred and fifty.',
            do: [{draw: [{point: [150, 0.5], id: 'p2', color: 'pink'}, {seg: [[150, 0.5], [150, 0]], color: 'pink', dashed: true}]}, {replace: 'eq', math: 'x = 180^\\circ - 30^\\circ = 150^\\circ'}]},
          {say: 'Two crossings, two answers. Calculator first, then the picture for the rest.',
            do: [{replace: 'eq', math: 'x = 30^\\circ \\ \\text{or}\\ 150^\\circ'}, {box: 'eq'}]}
        ]
      },
      {
        chapter: 'Cosine and tangent', layout: 'board',
        beats: [
          {say: 'Cosine is symmetrical about one hundred and eighty degrees, so the partner is three hundred and sixty minus the calculator angle.',
            do: [{title: 'Cosine and tangent'}, {math: '\\cos x = k:\\quad x = \\alpha,\\ 360^\\circ - \\alpha', id: 'c'}]},
          {say: 'Tangent repeats every one hundred and eighty degrees, so the partner is the calculator angle plus one hundred and eighty.',
            do: [{math: '\\tan x = k:\\quad x = \\alpha,\\ \\alpha + 180^\\circ', id: 't'}]},
          {say: 'Your turn. Solve cos x equals minus one half, from zero to three hundred and sixty degrees.',
            do: [{clear: 'board'}, {math: '\\cos x = -\\tfrac{1}{2}', id: 'q'}, {try: 'Solve $\\cos x = -\\tfrac{1}{2}$ for $0^\\circ \\le x \\le 360^\\circ$.', seconds: 8}]},
          {say: 'The calculator gives one hundred and twenty degrees. The partner is three hundred and sixty minus one hundred and twenty, which is two hundred and forty.',
            do: [{answer: '$x = 120^\\circ$ or $x = 240^\\circ$'}]}
        ]
      },
      {
        chapter: 'Inside the bracket', layout: 'figure',
        figure: {view: [-30, 380, -1.6, 1.6], axes: true, grid: true, ticks: [90, 0.5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Now sine two x equals one half. The graph of sine two x is squeezed: it completes two waves between zero and three hundred and sixty.',
            do: [{title: 'Inside the bracket'}, {draw: {fn: 'sind(2*x)', domain: [0, 360], id: 'w', color: 'blue', label: '$y = \\sin 2x$'}}, {math: '\\sin 2x = \\tfrac{1}{2},\\quad 0^\\circ \\le x \\le 360^\\circ', id: 'eq'}]},
          {say: 'The line at one half now crosses four times, so we are hunting for four answers.',
            do: [{draw: {fn: '0.5', id: 'k', color: 'orange', labelAt: 330}}]},
          {say: 'Let u be two x. Then u runs from zero to seven hundred and twenty. We must solve for that whole range.',
            do: [{replace: 'eq', math: 'u = 2x,\\quad 0^\\circ \\le u \\le 720^\\circ'}]},
          {say: 'Sine u equals one half gives thirty and one hundred and fifty, and then a full turn later, three hundred and ninety and five hundred and ten.',
            do: [{replace: 'eq', math: 'u = 30^\\circ,\\ 150^\\circ,\\ 390^\\circ,\\ 510^\\circ'}]},
          {say: 'Only now divide by two. The solutions are fifteen, seventy five, one hundred and ninety five, and two hundred and fifty five degrees.',
            do: [{draw: [{point: [15, 0.5], color: 'pink'}, {point: [75, 0.5], color: 'pink'}, {point: [195, 0.5], color: 'pink'}, {point: [255, 0.5], color: 'pink'}]},
              {replace: 'eq', math: 'x = 15^\\circ,\\ 75^\\circ,\\ 195^\\circ,\\ 255^\\circ'}, {box: 'eq'}]}
        ]
      },
      {
        chapter: 'A shifted angle', layout: 'figure',
        figure: {view: [-30, 380, -1.6, 1.6], axes: true, grid: true, ticks: [90, 0.5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Exam style. Solve cos of x plus thirty degrees equals root three over two, from zero to three hundred and sixty.',
            do: [{title: 'A shifted angle'}, {draw: {fn: 'cosd(x+30)', domain: [0, 360], id: 'w', color: 'yellow', label: '$y = \\cos(x + 30^\\circ)$'}}, {math: '\\cos(x + 30^\\circ) = \\tfrac{\\sqrt{3}}{2}', id: 'eq'}]},
          {say: 'Let u be x plus thirty. The interval shifts too: add thirty to every part, so u runs from thirty to three hundred and ninety.',
            do: [{replace: 'eq', math: 'u = x + 30^\\circ,\\quad 30^\\circ \\le u \\le 390^\\circ'}]},
          {say: 'Cos u equals root three over two. The calculator gives thirty degrees, and the partner is three hundred and sixty minus thirty, which is three hundred and thirty.',
            do: [{replace: 'eq', math: 'u = 30^\\circ,\\ 330^\\circ'}]},
          {say: 'But three hundred and ninety is allowed too: one full turn after thirty, with the same cosine.',
            do: [{replace: 'eq', math: 'u = 30^\\circ,\\ 330^\\circ,\\ 390^\\circ'}]},
          {say: 'Subtract thirty from each. The solutions are zero, three hundred, and three hundred and sixty degrees.',
            do: [{draw: [{fn: '0.866', color: 'orange'}, {point: [0, 0.866], color: 'pink'}, {point: [300, 0.866], color: 'pink'}, {point: [360, 0.866], color: 'pink'}]},
              {replace: 'eq', math: 'x = 0^\\circ,\\ 300^\\circ,\\ 360^\\circ'}, {box: 'eq'}]}
        ]
      },
      {
        chapter: 'Using an identity', layout: 'figure',
        figure: {view: [-30, 380, -1.6, 1.6], axes: true, grid: true, ticks: [90, 0.5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Here is a mixture: two sin squared x minus cos x minus one equals zero. We can only solve an equation with one function in it.',
            do: [{title: 'Using an identity'}, {draw: {fn: 'cosd(x)', domain: [0, 360], id: 'w', color: 'yellow', label: '$y = \\cos x$'}}, {math: '2\\sin^2 x - \\cos x - 1 = 0', id: 'eq'}]},
          {say: 'Swap sin squared x for one minus cos squared x. Now everything is cosine.',
            do: [{replace: 'eq', math: '2(1 - \\cos^2 x) - \\cos x - 1 = 0'}]},
          {say: 'Tidy up. It is a quadratic in cos x: two cos squared x plus cos x minus one equals zero.',
            do: [{replace: 'eq', math: '2\\cos^2 x + \\cos x - 1 = 0'}]},
          {say: 'Factorise, treating cos x as one letter: two cos x minus one, times cos x plus one.',
            do: [{replace: 'eq', math: '(2\\cos x - 1)(\\cos x + 1) = 0'}]},
          {say: 'So cos x is one half, or cos x is minus one: two lines to cross.',
            do: [{draw: [{fn: '0.5', color: 'orange', labelAt: 330}, {fn: '-1', color: 'orange', labelAt: 330}]},
              {replace: 'eq', math: '\\cos x = \\tfrac{1}{2} \\ \\text{or}\\ \\cos x = -1'}]},
          {say: 'Cos x equals one half gives sixty and three hundred degrees. Cos x equals minus one touches the bottom once, at one hundred and eighty.',
            do: [{draw: [{point: [60, 0.5], color: 'pink'}, {point: [300, 0.5], color: 'pink'}, {point: [180, -1], color: 'pink'}]},
              {replace: 'eq', math: 'x = 60^\\circ,\\ 180^\\circ,\\ 300^\\circ'}, {box: 'eq'}]}
        ]
      },
      {
        chapter: 'A tempting mistake', layout: 'figure',
        figure: {view: [-30, 380, -1.6, 1.6], axes: true, grid: true, ticks: [90, 0.5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'A tempting shortcut: cos squared x equals cos x. Divide by cos x, and you get cos x equals one.',
            do: [{title: 'A tempting mistake'}, {math: '\\color{#d93025}{\\times\\ \\ \\cos^2 x = \\cos x \\ \\Rightarrow\\ \\cos x = 1\\quad \\textbf{WRONG}}', id: 'w', note: 'wrong'}]},
          {say: 'But the graphs of cos x and cos squared x meet four times. Ninety and two hundred and seventy are missing.',
            do: [{draw: [{fn: 'cosd(x)', domain: [0, 360], color: 'yellow', label: '$y = \\cos x$'}, {fn: 'cosd(x)^2', domain: [0, 360], color: 'blue', label: '$y = \\cos^2 x$'}]},
              {draw: [{point: [0, 1], color: 'pink'}, {point: [90, 0], color: 'pink'}, {point: [270, 0], color: 'pink'}, {point: [360, 1], color: 'pink'}]}]},
          {say: 'Dividing by cos x threw away the answers where cos x is zero. Never divide by a trig function. Move everything to one side and factorise.',
            do: [{strike: 'w'}, {math: '\\cos x(\\cos x - 1) = 0', id: 'r'}]},
          {say: 'Cos x equals zero gives ninety and two seventy. Cos x equals one gives zero and three sixty. Four answers.',
            do: [{math: 'x = 0^\\circ,\\ 90^\\circ,\\ 270^\\circ,\\ 360^\\circ', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Radians', layout: 'board',
        beats: [
          {say: 'Radians work the same way. Solve two sin x equals one, from zero to two pi.',
            do: [{title: 'Radians'}, {math: '2\\sin x = 1,\\quad 0 \\le x \\le 2\\pi', id: 'a'}]},
          {say: 'Divide by two: sin x is one half. With the calculator in radian mode, the first answer is pi over six.',
            do: [{math: '\\sin x = \\tfrac{1}{2} \\ \\Rightarrow\\ x = \\tfrac{\\pi}{6}', id: 'b'}]},
          {say: 'Sine is symmetrical, so the partner is pi minus pi over six, which is five pi over six.',
            do: [{math: 'x = \\pi - \\tfrac{\\pi}{6} = \\tfrac{5\\pi}{6}', id: 'c'}, {box: 'c'}]},
          {say: 'Your turn. Solve tan x equals one, from zero to two pi.',
            do: [{clear: 'board'}, {math: '\\tan x = 1,\\quad 0 \\le x \\le 2\\pi', id: 'q'}, {try: 'Solve $\\tan x = 1$ for $0 \\le x \\le 2\\pi$.', seconds: 8}]},
          {say: 'Pi over four, and tangent repeats every pi, so add pi: five pi over four.',
            do: [{answer: '$x = \\dfrac{\\pi}{4}$ or $x = \\dfrac{5\\pi}{4}$'}]}
        ]
      },
      {
        chapter: 'Recap', layout: 'figure',
        figure: {view: [-30, 380, -1.6, 1.6], axes: true, grid: true, ticks: [90, 0.5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap. Every crossing is a solution.',
            do: [{title: 'Recap'}, {draw: [{fn: 'sind(x)', domain: [0, 360], color: 'blue'}, {fn: '0.5', color: 'orange'}, {point: [30, 0.5], color: 'pink'}, {point: [150, 0.5], color: 'pink'}]}]},
          {say: 'Calculator angle first, then symmetry and full turns for the rest.',
            do: [{math: '\\sin x:\\ \\alpha,\\ 180^\\circ - \\alpha \\quad \\cos x:\\ \\alpha,\\ 360^\\circ - \\alpha \\quad \\tan x:\\ \\alpha,\\ \\alpha + 180^\\circ', id: 'r1'}]},
          {say: 'For two x or x plus thirty, change the interval first, then undo.',
            do: [{math: 'u = bx + c \\ \\Rightarrow\\ \\text{new range for } u', id: 'r2'}]},
          {say: 'With mixed functions, use an identity and factorise. Never divide away a trig function.',
            do: [{math: '\\sin^2 x + \\cos^2 x = 1', id: 'r3'}]}
        ]
      }
    ]
  }
};
