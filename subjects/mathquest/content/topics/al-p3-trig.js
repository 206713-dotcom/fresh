// Trig identities and equations (9709 P3 3.3): sec, cosec, cot and their graphs; sec² = 1 + tan², cosec² = 1 + cot²;
// compound- and double-angle formulae; a sin θ + b cos θ as R sin(θ ± α) or R cos(θ ± α); exact values, simplifying,
// solving. Basic trig equations, sin² + cos² = 1 and radians are Paper 1 (1.5) and assumed.
import {tex, plain, gcd, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const D = 180 / Math.PI;
const CSC = '\\operatorname{cosec}';
const FN = {sin: '\\sin', cos: '\\cos', tan: '\\tan', sec: '\\sec', cosec: CSC, cot: '\\cot'};
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** A fraction ready to be substituted: −4/5 → \left(−\frac45\right). */
const parF = (n, d) => (n < 0 ? `\\left(${tex.frac(n, d)}\\right)` : tex.frac(n, d));
const isWhole = x => Math.abs(x - Math.round(x)) < 1e-7;
/** An angle in degrees for TeX: whole angles plainly, others to dp places. 56.309… → 56.3^\circ, 135 → 135^\circ. */
const dg = (x, dp = 1) => `${isWhole(x) ? tex.num(Math.round(x)) : roundTo(x, dp).toFixed(dp)}^\\circ`;
const list = (xs, dp = 1) => xs.map(x => dg(x, dp)).join(',\\ ');

/** Every angle (degrees) in lo…hi (ends included when closed) with f(angle) = v, f = sin | cos | tan; sorted. */
function solveBasic(f, v, lo, hi, closed) {
  const out = [];
  const add = t => {
    const ok = closed ? t > lo - 1e-9 && t < hi + 1e-9 : t > lo + 1e-9 && t < hi - 1e-9;
    if (ok && !out.some(u => Math.abs(u - t) < 1e-7)) out.push(isWhole(t) ? Math.round(t) : t);
  };
  if (f === 'tan') { const b = Math.atan(v) * D; for (let k = -4; k <= 6; k++) add(b + 180 * k); }
  else if (f === 'sin') { const b = Math.asin(v) * D; for (let k = -2; k <= 3; k++) { add(b + 360 * k); add(180 - b + 360 * k); } }
  else { const b = Math.acos(v) * D; for (let k = -2; k <= 3; k++) { add(b + 360 * k); add(-b + 360 * k); } }
  return out.sort((a, b) => a - b);
}

/** R forms, a, b > 0, tan α = b/a: sin± is a sin v ± b cos v ≡ R sin(v ± α); cos∓ is a cos v ± b sin v ≡ R cos(v ∓ α). */
function rForm(kind, a, b, v) {
  const f = kind.slice(0, 3), g = f === 'sin' ? 'cos' : 'sin';
  const join = f === 'sin' ? (kind === 'sin+' ? '+' : '-') : (kind === 'cos-' ? '+' : '-');
  const pm = kind.endsWith('+') ? '+' : '-';
  return {
    f, s: pm === '+' ? 1 : -1, pm,
    fnT: FN[f],
    lhs: `${tex.coef(a, `\\${f} ${v}`, true)} ${join} ${tex.coef(b, `\\${g} ${v}`, true)}`,
    form: `R\\${f}(${v} ${pm} \\alpha)`
  };
}
const PAIRS_T = [[3, 4], [4, 3], [5, 12], [12, 5], [8, 15], [15, 8], [7, 24], [24, 7]];
const PAIRS_S = [[1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 1]];

/** Exact sin and cos values used by the compound-angle generator (negative ones bracketed). */
const SV = {30: '\\tfrac{1}{2}', 45: '\\tfrac{\\sqrt{2}}{2}', 60: '\\tfrac{\\sqrt{3}}{2}', 120: '\\tfrac{\\sqrt{3}}{2}'};
const CV = {30: '\\tfrac{\\sqrt{3}}{2}', 45: '\\tfrac{\\sqrt{2}}{2}', 60: '\\tfrac{1}{2}', 120: '\\left(-\\tfrac{1}{2}\\right)'};
const S6 = '\\tfrac{\\sqrt{6}}{4}', S2 = '\\tfrac{\\sqrt{2}}{4}', VP = '(sqrt(6)+sqrt(2))/4', VM = '(sqrt(6)-sqrt(2))/4';
const R6P2 = '\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}', R6M2 = '\\dfrac{\\sqrt{6} - \\sqrt{2}}{4}';
const RAD = {15: '\\tfrac{\\pi}{12}', 75: '\\tfrac{5\\pi}{12}', 105: '\\tfrac{7\\pi}{12}', 165: '\\tfrac{11\\pi}{12}'};
const COMPOUND = [
  {f: 'sin', ang: 75, A: 45, B: 30, op: '+', prod: `${S6} + ${S2}`, res: R6P2, val: VP},
  {f: 'cos', ang: 75, A: 45, B: 30, op: '+', prod: `${S6} - ${S2}`, res: R6M2, val: VM},
  {f: 'sin', ang: 15, A: 45, B: 30, op: '-', prod: `${S6} - ${S2}`, res: R6M2, val: VM},
  {f: 'cos', ang: 15, A: 45, B: 30, op: '-', prod: `${S6} + ${S2}`, res: R6P2, val: VP},
  {f: 'sin', ang: 105, A: 60, B: 45, op: '+', prod: `${S6} + ${S2}`, res: R6P2, val: VP},
  {f: 'cos', ang: 105, A: 60, B: 45, op: '+', prod: `${S2} - ${S6}`, res: '\\dfrac{\\sqrt{2} - \\sqrt{6}}{4}', val: '(sqrt(2)-sqrt(6))/4'},
  {f: 'sin', ang: 165, A: 120, B: 45, op: '+', prod: `${S6} - ${S2}`, res: R6M2, val: VM},
  {f: 'cos', ang: 165, A: 120, B: 45, op: '+', prod: `-${S2} - ${S6}`, res: '-\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}', val: `-${VP}`},
  {f: 'tan', ang: 75, A: 45, B: 30, op: '+', val: '2+sqrt(3)',
    lines: ['= \\dfrac{1 + \\frac{1}{\\sqrt{3}}}{1 - \\frac{1}{\\sqrt{3}}} = \\dfrac{\\sqrt{3} + 1}{\\sqrt{3} - 1}', '= \\dfrac{(\\sqrt{3} + 1)^2}{3 - 1} = \\dfrac{4 + 2\\sqrt{3}}{2} = 2 + \\sqrt{3}']},
  {f: 'tan', ang: 15, A: 45, B: 30, op: '-', val: '2-sqrt(3)',
    lines: ['= \\dfrac{1 - \\frac{1}{\\sqrt{3}}}{1 + \\frac{1}{\\sqrt{3}}} = \\dfrac{\\sqrt{3} - 1}{\\sqrt{3} + 1}', '= \\dfrac{(\\sqrt{3} - 1)^2}{3 - 1} = \\dfrac{4 - 2\\sqrt{3}}{2} = 2 - \\sqrt{3}']},
  {f: 'tan', ang: 105, A: 60, B: 45, op: '+', val: '-2-sqrt(3)',
    lines: ['= \\dfrac{\\sqrt{3} + 1}{1 - \\sqrt{3}}', '= \\dfrac{(\\sqrt{3} + 1)(1 + \\sqrt{3})}{1 - 3} = \\dfrac{4 + 2\\sqrt{3}}{-2} = -2 - \\sqrt{3}']}
];

// Figures: degree axes; the domain of every curve; a muted dashed line
const DOM = [0, 360], MD = {color: 'muted', dashed: true};
const degAxes = (y, dy, items) => ({view: [-30, 380, -y, y], axes: true, grid: true, ticks: [90, dy], axisLabels: ['x', 'y'], ...(items ? {items} : {})});

export default {
  id: 'al-p3-trig',
  title: 'Trigonometric identities and equations',
  unit: 'al-p3',
  tier: 'pure3',
  requires: [],
  syllabus: {'9709': ['3.3']},
  summary: 'Use sec, cosec and cot, the compound- and double-angle formulae and the R form to find exact values, simplify expressions and solve equations.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Engineers add waves all the time: sound waves, alternating currents. These identities show that $3\\sin x + 4\\cos x$ is really one wave, $5\\sin(x + 53.13^\\circ)$, and turn equations you could not solve into ones you can.',
    sections: [
      {
        title: 'Sec, cosec and cot',
        body: [
          'Sine, cosine and tangent each have a **reciprocal**: $\\sec x = \\dfrac{1}{\\cos x}$, $\\operatorname{cosec} x = \\dfrac{1}{\\sin x}$ and $\\cot x = \\dfrac{1}{\\tan x} = \\dfrac{\\cos x}{\\sin x}$. Look at the third letter: se**c** goes with **c**os, co**s**ec with **s**in, co**t** with **t**an.',
          'Their graphs come straight from the originals. Where $\\cos x = 0$ ($90^\\circ$, $270^\\circ$, …) $\\sec x$ is undefined, so its graph has vertical **asymptotes**. Because $-1 \\le \\cos x \\le 1$, $\\sec x$ is never between $-1$ and $1$. The same is true of $\\operatorname{cosec} x$, whose asymptotes are where $\\sin x = 0$ ($0^\\circ$, $180^\\circ$, $360^\\circ$, …). $\\sec$ and $\\operatorname{cosec}$ repeat every $360^\\circ$; $\\cot$ repeats every $180^\\circ$.',
          'Divide $\\sin^2 x + \\cos^2 x \\equiv 1$ by $\\cos^2 x$, then by $\\sin^2 x$, and you get two new identities. They let you change $\\sec^2 x$ into $\\tan^2 x$ (or $\\operatorname{cosec}^2 x$ into $\\cot^2 x$) so that an equation contains only one function.'
        ],
        formula: '\\sec^2 x \\equiv 1 + \\tan^2 x \\qquad \\operatorname{cosec}^2 x \\equiv 1 + \\cot^2 x',
        tip: '$\\sec x = \\tfrac{1}{2}$ has **no** solutions: it would need $\\cos x = 2$. To solve, turn sec, cosec and cot back into cos, sin and tan.'
      },
      {
        title: 'Compound-angle formulae',
        body: [
          'It is tempting to write $\\cos(A + B) = \\cos A + \\cos B$, but test it: $\\cos(30^\\circ + 30^\\circ) = \\cos 60^\\circ = 0.5$, while $\\cos 30^\\circ + \\cos 30^\\circ \\approx 1.73$, bigger than any cosine can be. Trig functions do not split over a bracket.',
          'The correct expansions mix sines and cosines. For sine the signs match; for cosine the sign **flips**, so $\\cos(A + B)$ has a minus in the middle.',
          'They give exact values for angles such as $15^\\circ$, $75^\\circ$ and $105^\\circ$: write the angle as a sum or difference of $30^\\circ$, $45^\\circ$, $60^\\circ$ (or $\\tfrac{\\pi}{6}$, $\\tfrac{\\pi}{4}$, $\\tfrac{\\pi}{3}$), expand, then substitute the exact values.'
        ],
        formula: '\\begin{aligned} \\sin(A \\pm B) &\\equiv \\sin A\\cos B \\pm \\cos A\\sin B \\\\ \\cos(A \\pm B) &\\equiv \\cos A\\cos B \\mp \\sin A\\sin B \\\\ \\tan(A \\pm B) &\\equiv \\dfrac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B} \\end{aligned}',
        tip: 'Unsure of a sign? Test $A = B = 45^\\circ$: $\\cos 90^\\circ = 0$, and $\\cos 45^\\circ\\cos 45^\\circ - \\sin 45^\\circ\\sin 45^\\circ = \\tfrac{1}{2} - \\tfrac{1}{2} = 0$, so the minus sign is right.'
      },
      {
        title: 'Double-angle formulae',
        body: [
          'Put $B = A$ in the addition formulae: $\\sin 2A = \\sin A\\cos A + \\cos A\\sin A = 2\\sin A\\cos A$, and $\\cos 2A = \\cos^2 A - \\sin^2 A$.',
          'Replacing $\\sin^2 A$ by $1 - \\cos^2 A$ (or $\\cos^2 A$ by $1 - \\sin^2 A$) gives two more versions of $\\cos 2A$. In an equation, choose the version that matches the other terms: with $\\cos x$ elsewhere use $2\\cos^2 x - 1$; with $\\sin x$ use $1 - 2\\sin^2 x$.'
        ],
        formula: '\\begin{aligned} \\sin 2A &\\equiv 2\\sin A\\cos A \\\\ \\cos 2A &\\equiv \\cos^2 A - \\sin^2 A \\equiv 2\\cos^2 A - 1 \\equiv 1 - 2\\sin^2 A \\\\ \\tan 2A &\\equiv \\dfrac{2\\tan A}{1 - \\tan^2 A} \\end{aligned}',
        tip: 'When solving, never divide both sides by $\\sin x$ or $\\cos x$: it might be zero, and you would lose solutions. Take everything to one side and factorise.'
      },
      {
        title: 'The R form, and solving equations',
        body: [
          '$a\\sin\\theta + b\\cos\\theta$ is always a single sine wave. Write it as $R\\sin(\\theta + \\alpha)$ and expand: $R\\sin\\theta\\cos\\alpha + R\\cos\\theta\\sin\\alpha$. Matching coefficients gives $R\\cos\\alpha = a$ and $R\\sin\\alpha = b$.',
          'Square and add (because $\\cos^2\\alpha + \\sin^2\\alpha = 1$): $R = \\sqrt{a^2 + b^2}$. Divide: $\\tan\\alpha = \\dfrac{b}{a}$. The same method works for $R\\sin(\\theta - \\alpha)$ and $R\\cos(\\theta \\pm \\alpha)$: expand the form you are given and match.',
          'A sine runs between $-1$ and $1$, so $a\\sin\\theta + b\\cos\\theta$ runs between $-R$ and $R$. To solve $a\\sin\\theta + b\\cos\\theta = c$, solve $\\sin(\\theta + \\alpha) = \\dfrac{c}{R}$ for the whole bracket over the shifted interval, then subtract $\\alpha$.'
        ],
        formula: 'a\\sin\\theta + b\\cos\\theta \\equiv R\\sin(\\theta + \\alpha), \\quad R = \\sqrt{a^2 + b^2},\\ \\tan\\alpha = \\dfrac{b}{a}',
        tip: 'Check $\\alpha$ with $\\theta = 0$: $3\\sin 0 + 4\\cos 0 = 4$, and $5\\sin 53.13^\\circ = 4$. Getting $3$ means your $\\tan\\alpha$ is upside down.'
      }
    ],
    keyFacts: [
      {label: 'Reciprocal functions', tex: '\\sec x = \\dfrac{1}{\\cos x},\\quad \\operatorname{cosec} x = \\dfrac{1}{\\sin x},\\quad \\cot x = \\dfrac{1}{\\tan x}'},
      {label: 'Pythagorean identities', tex: '\\sec^2 x \\equiv 1 + \\tan^2 x,\\quad \\operatorname{cosec}^2 x \\equiv 1 + \\cot^2 x'},
      {label: 'Compound angles: sine and cosine', tex: '\\sin(A \\pm B) \\equiv \\sin A\\cos B \\pm \\cos A\\sin B,\\quad \\cos(A \\pm B) \\equiv \\cos A\\cos B \\mp \\sin A\\sin B'},
      {label: 'Compound angles: tangent', tex: '\\tan(A \\pm B) \\equiv \\dfrac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}'},
      {label: 'Double angles', tex: '\\sin 2A \\equiv 2\\sin A\\cos A,\\quad \\cos 2A \\equiv 2\\cos^2 A - 1 \\equiv 1 - 2\\sin^2 A'},
      {label: 'The R form ($a, b > 0$)', tex: 'a\\sin\\theta + b\\cos\\theta \\equiv R\\sin(\\theta + \\alpha),\\ R = \\sqrt{a^2 + b^2},\\ \\tan\\alpha = \\dfrac{b}{a}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'An exact value from a compound angle',
      level: 1,
      question: 'Find the exact value of $\\tan 75^\\circ$.',
      steps: [
        {text: '$75^\\circ = 45^\\circ + 30^\\circ$, and you know $\\tan 45^\\circ = 1$ and $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$.', tex: '\\tan 75^\\circ = \\tan(45^\\circ + 30^\\circ)'},
        {text: 'Use the formula for $\\tan(A + B)$: the sign on top matches the bracket, the sign underneath is the opposite.', tex: '= \\dfrac{\\tan 45^\\circ + \\tan 30^\\circ}{1 - \\tan 45^\\circ\\tan 30^\\circ} = \\dfrac{1 + \\frac{1}{\\sqrt{3}}}{1 - \\frac{1}{\\sqrt{3}}}'},
        {text: 'Multiply the top and the bottom by $\\sqrt{3}$ to clear the small fractions.', tex: '= \\dfrac{\\sqrt{3} + 1}{\\sqrt{3} - 1}'},
        {text: 'Rationalise: multiply the top and the bottom by $\\sqrt{3} + 1$, so the bottom becomes $3 - 1 = 2$.', tex: '= \\dfrac{(\\sqrt{3} + 1)^2}{2} = \\dfrac{4 + 2\\sqrt{3}}{2} = 2 + \\sqrt{3}'},
        {text: 'Sense check: $2 + \\sqrt{3} \\approx 3.732$, and a calculator gives $\\tan 75^\\circ = 3.732\\ldots$ $\\checkmark$'}
      ],
      answer: '$\\tan 75^\\circ = 2 + \\sqrt{3}$'
    },
    {
      title: 'An equation with sec² and tan',
      level: 2,
      question: 'Solve the equation $2\\sec^2\\theta - \\tan\\theta = 5$ for $0^\\circ \\le \\theta \\le 360^\\circ$. Give non-exact answers correct to 1 decimal place.',
      steps: [
        {text: 'The equation mixes $\\sec$ and $\\tan$. Replace $\\sec^2\\theta$ with $1 + \\tan^2\\theta$ so that only $\\tan\\theta$ is left.', tex: '2(1 + \\tan^2\\theta) - \\tan\\theta = 5'},
        {text: 'Expand and collect on one side: it is a quadratic in $\\tan\\theta$.', tex: '2\\tan^2\\theta - \\tan\\theta - 3 = 0'},
        {text: 'Factorise, as you would $2t^2 - t - 3$ with $t = \\tan\\theta$.', tex: '(2\\tan\\theta - 3)(\\tan\\theta + 1) = 0 \\quad\\Rightarrow\\quad \\tan\\theta = \\tfrac{3}{2}\\ \\text{or}\\ \\tan\\theta = -1'},
        {text: '$\\tan^{-1} 1.5 = 56.3^\\circ$. Tan repeats every $180^\\circ$, so add $180^\\circ$ for the second solution.', tex: '\\theta = 56.3^\\circ,\\ 236.3^\\circ'},
        {text: 'For $\\tan\\theta = -1$ the calculator gives $-45^\\circ$, outside the interval. Add $180^\\circ$, then $180^\\circ$ again.', tex: '\\theta = 135^\\circ,\\ 315^\\circ'},
        {text: 'Check $\\theta = 135^\\circ$: $\\sec^2 135^\\circ = 2$, so $2 \\times 2 - (-1) = 5$ $\\checkmark$'}
      ],
      answer: '$\\theta = 56.3^\\circ,\\ 135^\\circ,\\ 236.3^\\circ,\\ 315^\\circ$'
    },
    {
      title: 'Exam-style: the R form',
      level: 3,
      question: 'Express $3\\cos\\theta + 4\\sin\\theta$ in the form $R\\cos(\\theta - \\alpha)$, where $R > 0$ and $0^\\circ < \\alpha < 90^\\circ$, giving $\\alpha$ correct to 2 decimal places. Hence solve the equation $3\\cos\\theta + 4\\sin\\theta = 2$ for $0^\\circ < \\theta < 360^\\circ$, and state the greatest value of $3\\cos\\theta + 4\\sin\\theta$.',
      steps: [
        {text: 'Expand the form you are given, so that you can match it with the expression.', tex: 'R\\cos(\\theta - \\alpha) = R\\cos\\theta\\cos\\alpha + R\\sin\\theta\\sin\\alpha'},
        {text: 'Match the $\\cos\\theta$ terms and the $\\sin\\theta$ terms.', tex: 'R\\cos\\alpha = 3, \\quad R\\sin\\alpha = 4'},
        {text: 'Square and add, since $\\cos^2\\alpha + \\sin^2\\alpha = 1$. Divide the second by the first for $\\tan\\alpha$.', tex: 'R = \\sqrt{3^2 + 4^2} = 5, \\quad \\tan\\alpha = \\tfrac{4}{3},\\ \\alpha = 53.13^\\circ'},
        {text: 'Now there is one trig function: solve for the whole bracket.', tex: '5\\cos(\\theta - 53.13^\\circ) = 2 \\ \\Rightarrow\\ \\cos(\\theta - 53.13^\\circ) = 0.4'},
        {text: 'The bracket lies between $-53.13^\\circ$ and $306.87^\\circ$. $\\cos^{-1} 0.4 = 66.42^\\circ$; cosine is also $0.4$ at $-66.42^\\circ$ (too small) and $293.58^\\circ$.', tex: '\\theta - 53.13^\\circ = 66.42^\\circ \\ \\text{or}\\ 293.58^\\circ'},
        {text: 'Add $53.13^\\circ$ back on and round to 1 decimal place.', tex: '\\theta = 119.6^\\circ \\ \\text{or}\\ 346.7^\\circ'},
        {text: 'The cosine of the bracket is at most $1$, so the greatest value is $R$.', tex: '\\text{greatest value} = 5'}
      ],
      answer: '$3\\cos\\theta + 4\\sin\\theta = 5\\cos(\\theta - 53.13^\\circ)$; $\\theta = 119.6^\\circ$ or $346.7^\\circ$; greatest value $5$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Splitting a bracket: $\\cos(A + B) = \\cos A + \\cos B$, or $\\sin 2A = 2\\sin A$.',
      right: 'Use the expansions: $\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B$ and $\\sin 2A = 2\\sin A\\cos A$.',
      why: 'Test with $A = B = 30^\\circ$: $\\cos 60^\\circ = 0.5$, but $\\cos 30^\\circ + \\cos 30^\\circ \\approx 1.73$, bigger than any cosine. And $\\sin 60^\\circ \\approx 0.866$, but $2\\sin 30^\\circ = 1$.'
    },
    {
      wrong: 'Dividing by a trig function: $2\\sin x\\cos x = \\sin x$, so $2\\cos x = 1$, giving only $x = 60^\\circ$ and $300^\\circ$ (for $0^\\circ \\le x \\le 360^\\circ$).',
      right: 'Factorise: $\\sin x(2\\cos x - 1) = 0$, so $\\sin x = 0$ as well, and for $0^\\circ \\le x \\le 360^\\circ$ the solutions are $x = 0^\\circ, 60^\\circ, 180^\\circ, 300^\\circ, 360^\\circ$.',
      why: 'You cannot divide by something that might be zero. At $0^\\circ$, $180^\\circ$ and $360^\\circ$, $\\sin x = 0$ and both sides are $0$: real solutions.'
    },
    {
      wrong: 'For $3\\sin\\theta + 4\\cos\\theta \\equiv R\\sin(\\theta + \\alpha)$, writing $\\tan\\alpha = \\tfrac{3}{4}$, so $\\alpha = 36.87^\\circ$.',
      right: 'Match coefficients: $R\\cos\\alpha = 3$ and $R\\sin\\alpha = 4$, so $\\tan\\alpha = \\tfrac{4}{3}$ and $\\alpha = 53.13^\\circ$.',
      why: 'Check with $\\theta = 0$: the left side is $4$, but $5\\sin 36.87^\\circ = 3$, while $5\\sin 53.13^\\circ = 4$ $\\checkmark$. Expand the form and match; do not just remember "b over a".'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Which of these is equal to $\\sec\\theta$?',
      answer: {type: 'mcq', choices: ['$\\dfrac{1}{\\cos\\theta}$', '$\\dfrac{1}{\\sin\\theta}$', '$\\cos^{-1}\\theta$', '$\\dfrac{\\cos\\theta}{\\sin\\theta}$'], correct: 0,
        why: {1: 'That is $\\operatorname{cosec}\\theta$. Use the third letter: se**c** goes with **c**os, co**s**ec with **s**in.',
          2: '$\\cos^{-1}$ is the inverse function: it turns a ratio back into an angle. The reciprocal is a different thing.',
          3: 'That is $\\cot\\theta$, the reciprocal of $\\tan\\theta$.'}},
      hint: 'sec is a reciprocal: one over one of sin, cos or tan. Its third letter tells you which.',
      solution: ['$\\sec\\theta$ is the reciprocal of $\\cos\\theta$: $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Find the exact value of $\\sin 75^\\circ$.',
      answer: {type: 'expr', value: '(sqrt(6)+sqrt(2))/4', vars: []},
      hint: 'Write $75^\\circ$ as the sum of two angles whose exact values you know, then use the formula for $\\sin(A + B)$.',
      solution: ['$\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ$', '$= \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{1}{2} = \\dfrac{\\sqrt{6}}{4} + \\dfrac{\\sqrt{2}}{4}$', '$= \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Given that $\\tan\\theta = -3$, find the value of $\\sec^2\\theta$.',
      answer: {type: 'number', value: 10},
      hint: 'Which identity links $\\sec^2\\theta$ and $\\tan^2\\theta$? It comes from dividing $\\sin^2\\theta + \\cos^2\\theta = 1$ by $\\cos^2\\theta$.',
      solution: ['$\\sec^2\\theta = 1 + \\tan^2\\theta$', '$= 1 + (-3)^2 = 1 + 9 = 10$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Find the exact value of $\\cos^2 15^\\circ - \\sin^2 15^\\circ$.',
      answer: {type: 'expr', value: 'sqrt(3)/2', vars: []},
      hint: 'This is one of the versions of $\\cos 2A$. What is $A$ here?',
      solution: ['$\\cos^2 A - \\sin^2 A = \\cos 2A$, with $A = 15^\\circ$.', 'So the value is $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Given that $\\sin A = \\tfrac{3}{5}$ and that $A$ is acute, find the exact value of $\\sin 2A$.',
      answer: {type: 'number', value: 24 / 25, exact: '24/25'},
      hint: 'Use $\\sin 2A = 2\\sin A\\cos A$. Find $\\cos A$ first, from a right-angled triangle or from $\\sin^2 A + \\cos^2 A = 1$.',
      solution: ['$\\cos^2 A = 1 - \\tfrac{9}{25} = \\tfrac{16}{25}$, and $A$ is acute, so $\\cos A = \\tfrac{4}{5}$.', '$\\sin 2A = 2 \\times \\tfrac{3}{5} \\times \\tfrac{4}{5} = \\tfrac{24}{25}$']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'For $0^\\circ \\le x \\le 360^\\circ$, where does the graph of $y = \\sec x$ have vertical asymptotes?',
      answer: {type: 'mcq', choices: ['$x = 90^\\circ$ and $x = 270^\\circ$', '$x = 0^\\circ$, $180^\\circ$ and $360^\\circ$', '$x = 180^\\circ$ only', 'Nowhere: $\\sec x$ is defined for every $x$'], correct: 0,
        why: {1: 'Those are where $\\sin x = 0$: the asymptotes of $\\operatorname{cosec} x$, not of $\\sec x$.',
          2: '$\\cos 180^\\circ = -1$, so $\\sec 180^\\circ = -1$: the graph has a turning point there, not an asymptote.',
          3: '$\\sec x = \\frac{1}{\\cos x}$, and you cannot divide by zero, so $\\sec x$ is undefined wherever $\\cos x = 0$.'}},
      hint: '$\\sec x = \\dfrac{1}{\\cos x}$. Where is the bottom of that fraction zero?',
      solution: ['$\\sec x$ is undefined where $\\cos x = 0$: at $x = 90^\\circ$ and $x = 270^\\circ$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Which is the correct expansion of $\\cos(x - 60^\\circ)$?',
      answer: {type: 'mcq', choices: ['$\\cos x\\cos 60^\\circ + \\sin x\\sin 60^\\circ$', '$\\cos x\\cos 60^\\circ - \\sin x\\sin 60^\\circ$', '$\\cos x - \\cos 60^\\circ$', '$\\sin x\\cos 60^\\circ - \\cos x\\sin 60^\\circ$'], correct: 0,
        why: {1: 'For cosine the sign flips: $\\cos(A - B)$ has a plus in the middle. What you wrote is $\\cos(x + 60^\\circ)$.',
          2: 'Cosine does not split over a bracket. Test $x = 60^\\circ$: $\\cos 0^\\circ = 1$, but $\\cos 60^\\circ - \\cos 60^\\circ = 0$.',
          3: 'That is the expansion of $\\sin(x - 60^\\circ)$.'}},
      hint: 'Use the formula for $\\cos(A - B)$ with $A = x$ and $B = 60^\\circ$. Watch the sign in the middle.',
      solution: ['$\\cos(A - B) = \\cos A\\cos B + \\sin A\\sin B$', 'So $\\cos(x - 60^\\circ) = \\cos x\\cos 60^\\circ + \\sin x\\sin 60^\\circ = \\tfrac{1}{2}\\cos x + \\tfrac{\\sqrt{3}}{2}\\sin x$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Given that $\\tan A = 2$ and $\\tan B = \\tfrac{1}{3}$, find the value of $\\tan(A + B)$.',
      answer: {type: 'number', value: 7},
      hint: 'Use the formula for $\\tan(A + B)$, then simplify the fraction inside a fraction.',
      solution: ['$\\tan(A + B) = \\dfrac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = \\dfrac{2 + \\frac{1}{3}}{1 - 2 \\times \\frac{1}{3}} = \\dfrac{\\frac{7}{3}}{\\frac{1}{3}}$', '$= 7$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The diagram shows the graph of $y = \\sec x$ for $0^\\circ \\le x \\le 360^\\circ$. For which values of $k$ does the equation $\\sec x = k$ have no solutions?',
      figure: degAxes(4, 1, [{fn: '1/cosd(x)', domain: DOM, color: 'blue', label: '$y = \\sec x$'},
        {seg: [[90, -4], [90, 4]], ...MD}, {seg: [[270, -4], [270, 4]], ...MD}]),
      answer: {type: 'mcq', choices: ['$-1 < k < 1$', '$k < 1$', '$k = 0$ only', '$k > 1$'], correct: 0,
        why: {1: 'The middle branch takes every value up to $-1$: for example $\\sec x = -2$ at $x = 120^\\circ$.',
          2: '$\\sec x$ is never $0$, but it misses every other value between $-1$ and $1$ too: $\\sec x = 0.5$ needs $\\cos x = 2$.',
          3: 'The outer branches take every value from $1$ upwards: $\\sec x = 2$ at $x = 60^\\circ$ and $300^\\circ$.'}},
      hint: 'Look at the heights the graph reaches. Which $y$ values does it never reach?',
      solution: ['The outer branches take every value $\\ge 1$; the middle branch every value $\\le -1$.', 'No part of the graph lies strictly between $y = -1$ and $y = 1$, so $\\sec x = k$ has no solutions when $-1 < k < 1$.']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'Solve the equation $\\operatorname{cosec}^2\\theta - \\cot\\theta = 3$ for $0^\\circ < \\theta < 180^\\circ$. Give non-exact answers correct to 1 decimal place.',
      answer: {type: 'set', values: [Math.atan(0.5) * D, 135], tol: 0.1},
      hint: 'Replace $\\operatorname{cosec}^2\\theta$ with $1 + \\cot^2\\theta$ to get a quadratic in $\\cot\\theta$.',
      solution: ['$1 + \\cot^2\\theta - \\cot\\theta = 3$, so $\\cot^2\\theta - \\cot\\theta - 2 = 0$.', '$(\\cot\\theta - 2)(\\cot\\theta + 1) = 0$, so $\\cot\\theta = 2$ or $\\cot\\theta = -1$.',
        '$\\cot\\theta = 2$ means $\\tan\\theta = \\tfrac{1}{2}$: $\\theta = 26.6^\\circ$.', '$\\cot\\theta = -1$ means $\\tan\\theta = -1$: $\\theta = 135^\\circ$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Solve the equation $\\sin 2x = \\cos x$ for $0^\\circ \\le x \\le 360^\\circ$.',
      answer: {type: 'set', values: [30, 90, 150, 270]},
      hint: 'Replace $\\sin 2x$ with $2\\sin x\\cos x$. Then factorise rather than divide.',
      solution: ['$2\\sin x\\cos x - \\cos x = 0$', '$\\cos x\\,(2\\sin x - 1) = 0$ (do not divide by $\\cos x$: it can be zero).', '$\\cos x = 0$: $x = 90^\\circ, 270^\\circ$. $\\sin x = \\tfrac{1}{2}$: $x = 30^\\circ, 150^\\circ$.', 'So $x = 30^\\circ, 90^\\circ, 150^\\circ, 270^\\circ$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Express $\\cos(x - 30^\\circ) - 3\\sin(x - 60^\\circ)$ in the form $a\\cos x + b\\sin x$, giving the exact values of $a$ and $b$.',
      answer: {type: 'expr', value: '2*sqrt(3)*cos(x)-sin(x)', vars: ['x']},
      hint: 'Expand both brackets with the compound-angle formulae, then use exact values.',
      solution: ['$\\cos(x - 30^\\circ) = \\tfrac{\\sqrt{3}}{2}\\cos x + \\tfrac{1}{2}\\sin x$', '$3\\sin(x - 60^\\circ) = 3\\left(\\tfrac{1}{2}\\sin x - \\tfrac{\\sqrt{3}}{2}\\cos x\\right) = \\tfrac{3}{2}\\sin x - \\tfrac{3\\sqrt{3}}{2}\\cos x$',
        'Subtract: $\\left(\\tfrac{\\sqrt{3}}{2} + \\tfrac{3\\sqrt{3}}{2}\\right)\\cos x + \\left(\\tfrac{1}{2} - \\tfrac{3}{2}\\right)\\sin x = 2\\sqrt{3}\\cos x - \\sin x$']
    },
    {
      id: 'q13', level: 2, calc: true,
      prompt: 'It is given that $5\\sin\\theta - 12\\cos\\theta \\equiv 13\\sin(\\theta - \\alpha)$, where $0^\\circ < \\alpha < 90^\\circ$. Find $\\alpha$, correct to 2 decimal places.',
      answer: {type: 'number', value: Math.atan(12 / 5) * D, dp: 2, unit: '°'},
      hint: 'Expand $13\\sin(\\theta - \\alpha)$ and match the coefficients of $\\sin\\theta$ and $\\cos\\theta$.',
      solution: ['$13\\sin(\\theta - \\alpha) = 13\\sin\\theta\\cos\\alpha - 13\\cos\\theta\\sin\\alpha$', 'Match: $13\\cos\\alpha = 5$ and $13\\sin\\alpha = 12$.', '$\\tan\\alpha = \\tfrac{12}{5}$, so $\\alpha = 67.38^\\circ$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Solve the equation $\\tan\\theta + \\cot\\theta = 4$ for $0^\\circ < \\theta < 360^\\circ$.',
      answer: {type: 'set', values: [15, 75, 195, 255]},
      hint: 'Write it all in sines and cosines, as one fraction. Then a double-angle formula helps.',
      solution: ['$\\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta} = \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\dfrac{1}{\\sin\\theta\\cos\\theta}$',
        'So $\\sin\\theta\\cos\\theta = \\tfrac{1}{4}$, and doubling, $\\sin 2\\theta = \\tfrac{1}{2}$.', 'For $0^\\circ < 2\\theta < 720^\\circ$: $2\\theta = 30^\\circ, 150^\\circ, 390^\\circ, 510^\\circ$.', '$\\theta = 15^\\circ, 75^\\circ, 195^\\circ, 255^\\circ$']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'Express $7\\cos\\theta + 24\\sin\\theta$ in the form $R\\cos(\\theta - \\alpha)$, where $R > 0$ and $0^\\circ < \\alpha < 90^\\circ$. Hence solve the equation $7\\cos\\theta + 24\\sin\\theta = 15$ for $0^\\circ < \\theta < 360^\\circ$, giving your answers correct to 1 decimal place.',
      answer: {type: 'set', values: [Math.atan(24 / 7) * D - Math.acos(0.6) * D, Math.atan(24 / 7) * D + Math.acos(0.6) * D], tol: 0.1},
      hint: 'Match $R\\cos\\alpha$ and $R\\sin\\alpha$ with the coefficients. Then solve $\\cos(\\theta - \\alpha) = \\frac{15}{R}$ for the whole bracket.',
      solution: ['$R\\cos\\alpha = 7$ and $R\\sin\\alpha = 24$: $R = \\sqrt{49 + 576} = 25$, $\\tan\\alpha = \\tfrac{24}{7}$, $\\alpha = 73.74^\\circ$.', '$25\\cos(\\theta - 73.74^\\circ) = 15$, so $\\cos(\\theta - 73.74^\\circ) = 0.6$.',
        'The bracket lies between $-73.74^\\circ$ and $286.26^\\circ$, and $\\cos^{-1} 0.6 = 53.13^\\circ$: it is $\\pm 53.13^\\circ$.', '$\\theta = 20.6^\\circ$ or $\\theta = 126.9^\\circ$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Find the greatest value of $\\dfrac{20}{5\\cos x - 12\\sin x + 15}$.',
      answer: {type: 'number', value: 10},
      hint: 'A fraction with a fixed top is largest when its bottom is smallest. Write $5\\cos x - 12\\sin x$ as $R\\cos(x + \\alpha)$.',
      solution: ['$5\\cos x - 12\\sin x = 13\\cos(x + \\alpha)$, since $R = \\sqrt{25 + 144} = 13$.', 'So the denominator lies between $15 - 13 = 2$ and $15 + 13 = 28$; it is never zero.', 'Greatest value $= \\dfrac{20}{2} = 10$.']
    },
    {
      id: 'q18', level: 3, calc: true,
      prompt: 'Solve the equation $\\cos 2x = 3\\cos x + 1$ for $0 \\le x \\le 2\\pi$. Give your answers in radians, correct to 3 significant figures.',
      answer: {type: 'set', values: [2 * Math.PI / 3, 4 * Math.PI / 3], tol: 0.01},
      hint: 'Choose the version of $\\cos 2x$ that contains only $\\cos x$, then solve the quadratic in $\\cos x$.',
      solution: ['$2\\cos^2 x - 1 = 3\\cos x + 1$, so $2\\cos^2 x - 3\\cos x - 2 = 0$.', '$(2\\cos x + 1)(\\cos x - 2) = 0$. $\\cos x = 2$ is impossible, so $\\cos x = -\\tfrac{1}{2}$.', '$x = \\tfrac{2\\pi}{3}$ or $x = \\tfrac{4\\pi}{3}$', '$x = 2.09$ or $x = 4.19$ (3 s.f.)']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // sec² from tan, cosec² from cot, and back, with the Pythagorean identities
      id: 'g-pyth-value', level: 1,
      make(r) {
        const kind = r.pick(['tan', 'cot', 'sec', 'cosec']);
        const up = kind === 'tan' || kind === 'cot';          // finding sec² or cosec²: add 1
        let p, q = 1;
        if (r.chance(0.6)) p = up ? r.nonzero(-5, 5) : r.sign() * r.int(2, 6);
        else {
          q = r.pick([2, 3, 4, 5]);
          const opts = (up ? [1, 2, 3, 4, 5, 7] : [3, 5, 7, 9, 11]).filter(n => gcd(n, q) === 1 && (up || n > q));
          p = r.sign() * r.pick(opts);
        }
        const v = r.pick(['\\theta', 'x', 'A']);
        const target = {tan: '\\sec', cot: CSC, sec: '\\tan', cosec: '\\cot'}[kind];
        const num = up ? q * q + p * p : p * p - q * q, den = q * q;
        const idTex = {tan: `\\sec^2 ${v} = 1 + \\tan^2 ${v}`, cot: `${CSC}^2 ${v} = 1 + \\cot^2 ${v}`,
          sec: `\\tan^2 ${v} = \\sec^2 ${v} - 1`, cosec: `\\cot^2 ${v} = ${CSC}^2 ${v} - 1`}[kind];
        const sq = q === 1 ? `${par(p)}^2` : `\\left(${tex.frac(p, q)}\\right)^2`, sqv = tex.frac(p * p, q * q);
        const divBy = kind === 'tan' || kind === 'sec' ? `\\cos^2 ${v}` : `\\sin^2 ${v}`;
        return {
          level: 1, calc: false,
          prompt: `Given that $${FN[kind]} ${v} = ${tex.frac(p, q)}$, find the exact value of $${target}^2 ${v}$.`,
          answer: den === 1 ? {type: 'number', value: num} : {type: 'number', value: num / den, exact: plain.frac(num, den)},
          hint: `Which identity links $${FN[kind]}^2 ${v}$ and $${target}^2 ${v}$? It comes from dividing $\\sin^2 ${v} + \\cos^2 ${v} = 1$ by $${divBy}$.`,
          solution: [`Use $${idTex}$.`,
            up ? `$${target}^2 ${v} = 1 + ${sq} = 1 + ${sqv} = ${tex.frac(num, den)}$` : `$${target}^2 ${v} = ${sq} - 1 = ${sqv} - 1 = ${tex.frac(num, den)}$`]
        };
      }
    },
    {
      // Exact sin, cos or tan of 15°, 75°, 105° or 165° (sometimes in radians) by a compound-angle formula
      id: 'g-exact-compound', level: 1,
      make(r) {
        const e = r.pick(COMPOUND);
        const style = r.pick(['plain', 'split', 'radians']);
        const F = FN[e.f], fl = e.op === '+' ? '-' : '+';
        const name = style === 'radians' ? `${F}\\left(${RAD[e.ang]}\\right)` : `${F} ${e.ang}^\\circ`;
        const AB = `${e.A}^\\circ ${e.op} ${e.B}^\\circ`;
        let expand, steps;
        if (e.f === 'tan') {
          expand = `\\dfrac{\\tan ${e.A}^\\circ ${e.op} \\tan ${e.B}^\\circ}{1 ${fl} \\tan ${e.A}^\\circ\\tan ${e.B}^\\circ}`;
          steps = e.lines.map(l => `$${l}$`);
        } else {
          expand = e.f === 'sin' ? `\\sin ${e.A}^\\circ\\cos ${e.B}^\\circ ${e.op} \\cos ${e.A}^\\circ\\sin ${e.B}^\\circ`
            : `\\cos ${e.A}^\\circ\\cos ${e.B}^\\circ ${fl} \\sin ${e.A}^\\circ\\sin ${e.B}^\\circ`;
          const sub = e.f === 'sin' ? `${SV[e.A]} \\times ${CV[e.B]} ${e.op} ${CV[e.A]} \\times ${SV[e.B]}` : `${CV[e.A]} \\times ${CV[e.B]} ${fl} ${SV[e.A]} \\times ${SV[e.B]}`;
          steps = [`$= ${sub}$`, `$= ${e.prod} = ${e.res}$`];
        }
        const prompt = style === 'split' ? `By writing $${e.ang}^\\circ$ as $${AB}$, find the exact value of $${name}$.` : `Find the exact value of $${name}$.`;
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'expr', value: e.val, vars: []},
          hint: style === 'split' ? `Expand $${F}(${AB})$ with the compound-angle formula, then put in the exact values.`
            : `Write the angle as a sum or difference of two of $30^\\circ$, $45^\\circ$, $60^\\circ$ and $120^\\circ$, then use a compound-angle formula.`,
          solution: [`${style === 'radians' ? `$${RAD[e.ang]} = ${e.ang}^\\circ$, and ` : ''}$${F} ${e.ang}^\\circ = ${F}(${AB}) = ${expand}$`, ...steps]
        };
      }
    },
    {
      // sin 2A, cos 2A or tan 2A exactly, from one ratio of A and the size of A
      id: 'g-double-exact', level: 2,
      make(r) {
        const [x, y, h] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
        const [o, a] = r.chance(0.5) ? [x, y] : [y, x];       // opposite and adjacent sides of the triangle
        const obtuse = r.chance(0.4), sg = obtuse ? -1 : 1;
        const given = r.pick(['sin', 'cos', 'tan']), want = r.pick(['sin', 'cos', 'tan']);
        const L = r.pick(['A', '\\theta', 'x']);
        const gv = {sin: [o, h], cos: [sg * a, h], tan: [sg * o, a]}[given];
        let [n, d] = {sin: [2 * sg * o * a, h * h], cos: [a * a - o * o, h * h], tan: [2 * sg * o * a, a * a - o * o]}[want];
        if (d < 0) { n = -n; d = -d; }
        const work = {
          sin: `$\\sin 2${L} = 2\\sin ${L}\\cos ${L} = 2 \\times ${tex.frac(o, h)} \\times ${parF(sg * a, h)} = ${tex.frac(n, d)}$`,
          cos: `$\\cos 2${L} = \\cos^2 ${L} - \\sin^2 ${L} = ${tex.frac(a * a, h * h)} - ${tex.frac(o * o, h * h)} = ${tex.frac(n, d)}$`,
          tan: `$\\tan 2${L} = \\dfrac{2\\tan ${L}}{1 - \\tan^2 ${L}} = \\dfrac{2 \\times ${parF(sg * o, a)}}{1 - ${tex.frac(o * o, a * a)}} = ${tex.frac(n, d)}$`
        }[want];
        return {
          level: 2, calc: false,
          prompt: `Given that $\\${given} ${L} = ${tex.frac(gv[0], gv[1])}$ and ${obtuse ? `$90^\\circ < ${L} < 180^\\circ$` : `$${L}$ is acute`}, find the exact value of $\\${want} 2${L}$.`,
          answer: {type: 'number', value: n / d, exact: plain.frac(n, d)},
          hint: `First find whichever of $\\sin ${L}$ and $\\cos ${L}$ you are not given (a right-angled triangle helps), taking the signs from the size of $${L}$. Then use a double-angle formula.`,
          solution: [`Use a right-angled triangle with sides $${o}$, $${a}$ and $${h}$ (because $${o}^2 + ${a}^2 = ${h}^2$).`,
            `${obtuse ? `$${L}$ is obtuse, so $\\cos ${L}$ and $\\tan ${L}$ are negative` : `$${L}$ is acute, so every ratio is positive`}: $\\sin ${L} = ${tex.frac(o, h)}$, $\\cos ${L} = ${tex.frac(sg * a, h)}$, $\\tan ${L} = ${tex.frac(sg * o, a)}$.`,
            work]
        };
      }
    },
    {
      // A quadratic in tan (or cot) after sec² = 1 + tan² (or cosec² = 1 + cot²)
      id: 'g-pyth-solve', level: 2,
      make(r) {
        const ROOTS = [[1, 1], [-1, 1], [2, 1], [-2, 1], [3, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [-3, 2], [1, 3], [-1, 3]];
        let A = r.pick(ROOTS), B = r.pick(ROOTS);
        while (A[0] * B[1] === B[0] * A[1] || A[0] * B[1] + B[0] * A[1] === 0) B = r.pick(ROOTS);
        const [p1, q1] = A, [p2, q2] = B;
        const k = q1 * q2, b = -(q1 * p2 + q2 * p1), c0 = p1 * p2, rhs = k - c0;
        const withSec = r.chance(0.5);
        const [F2, F1] = withSec ? ['\\sec', '\\tan'] : [CSC, '\\cot'];
        const v = r.pick(['\\theta', 'x']), closed = r.chance(0.5);
        const iv = closed ? `0^\\circ \\le ${v} \\le 360^\\circ` : `0^\\circ < ${v} < 360^\\circ`;
        const sols = [], lines = [];
        for (const [p, q] of [A, B]) {
          const th = solveBasic('tan', withSec ? p / q : q / p, 0, 360, closed);
          sols.push(...th);
          lines.push(`$${F1} ${v} = ${tex.frac(p, q)}$${withSec ? '' : `, so $\\tan ${v} = ${tex.frac(Math.sign(p) * q, Math.abs(p))}$`}: $${v} = ${list(th)}$`);
        }
        return {
          level: 2, calc: true,
          prompt: `Solve the equation $${tex.coef(k, `${F2}^2 ${v}`, true)} ${tex.coef(b, `${F1} ${v}`)} = ${tex.num(rhs)}$ for $${iv}$. Give non-exact answers correct to 1 decimal place.`,
          answer: {type: 'set', values: sols.sort((s, t) => s - t), tol: 0.1},
          hint: `Replace $${F2}^2 ${v}$ with $1 + ${F1}^2 ${v}$ to get a quadratic in $${F1} ${v}$.`,
          solution: [`Use $${F2}^2 ${v} = 1 + ${F1}^2 ${v}$ and write $t = ${F1} ${v}$: $${tex.poly([k, b, c0], 't')} = 0$`,
            `Factorise: $(${tex.poly([q1, -p1], 't')})(${tex.poly([q2, -p2], 't')}) = 0$, so $t = ${tex.frac(p1, q1)}$ or $t = ${tex.frac(p2, q2)}$.`,
            'Tan repeats every $180^\\circ$: take the calculator value and add $180^\\circ$ (twice if it is negative).',
            ...lines]
        };
      }
    },
    {
      // Equations with sin 2θ (factorise, never divide) or cos 2θ (pick the matching version, then a quadratic)
      id: 'g-double-solve', level: 2,
      make(r) {
        const v = r.pick(['\\theta', 'x']);
        if (r.chance(0.5)) {
          const a = r.pick([1, 2, 3]), b = r.sign() * r.pick(a === 1 ? [1] : a === 2 ? [1, 3] : [1, 2, 4, 5]);
          const Z = r.pick(['sin', 'cos']), O = Z === 'sin' ? 'cos' : 'sin';   // Z: the common factor
          const closed = r.chance(0.6);
          const iv = closed ? `0^\\circ \\le ${v} \\le 360^\\circ` : `0^\\circ < ${v} < 360^\\circ`;
          const s0 = solveBasic(Z, 0, 0, 360, closed), s1 = solveBasic(O, b / (2 * a), 0, 360, closed);
          const all = [...s0, ...s1].sort((s, t) => s - t), exact = s1.every(isWhole);
          const sgn = b > 0 ? '-' : '+';
          return {
            level: 2, calc: !exact,
            prompt: `Solve the equation $${tex.coef(a, `\\sin 2${v}`, true)} = ${tex.coef(b, `${FN[Z]} ${v}`, true)}$ for $${iv}$.${exact ? '' : ' Give non-exact answers correct to 1 decimal place.'}`,
            answer: exact ? {type: 'set', values: all} : {type: 'set', values: all, tol: 0.1},
            hint: `Replace $\\sin 2${v}$ with $2\\sin ${v}\\cos ${v}$. Then factorise rather than divide.`,
            solution: [`$${2 * a}\\sin ${v}\\cos ${v} ${sgn} ${tex.coef(Math.abs(b), `${FN[Z]} ${v}`, true)} = 0$`,
              `Factorise (do not divide by $${FN[Z]} ${v}$: it can be zero): $${FN[Z]} ${v}\\,(${2 * a}${FN[O]} ${v} ${sgn} ${Math.abs(b)}) = 0$`,
              `$${FN[Z]} ${v} = 0$: $${v} = ${list(s0)}$`,
              `$${FN[O]} ${v} = ${tex.frac(b, 2 * a)}$: $${v} = ${list(s1)}$`,
              `So $${v} = ${list(all)}$`]
          };
        }
        // cos 2v = p·f(v) + q with f = cos or sin; roots ho/2 (half-integer) and e (integer) of 2u² … = 0
        const useCos = r.chance(0.5);
        const PAIRS = [];
        for (const ho of [-3, -1, 1, 3]) for (const he of [-4, -2, 0, 2, 4]) if (Math.abs(ho) === 1 || Math.abs(he) <= 2) PAIRS.push([ho, he]);
        const [ho, he] = r.pick(PAIRS), e = he / 2;
        const p = useCos ? ho + he : -(ho + he), q = useCos ? -1 - ho * e : 1 + ho * e;
        const F = useCos ? '\\cos' : '\\sin', u = useCos ? 'c' : 's', f = useCos ? 'cos' : 'sin';
        const quad = useCos ? tex.poly([2, -p, -(1 + q)], u) : tex.poly([2, p, q - 1], u);
        const fact = e === 0 ? `${u}(${tex.poly([2, -ho], u)})` : `(${tex.poly([2, -ho], u)})(${tex.poly([1, -e], u)})`;
        const all = [];
        const lines = [ho / 2, e].map(x => {
          if (Math.abs(x) > 1) return `$${F} ${v} = ${tex.frac(2 * x, 2)}$ is impossible, because $-1 \\le ${F} ${v} \\le 1$.`;
          const s = solveBasic(f, x, 0, 360, true);
          all.push(...s);
          return `$${F} ${v} = ${tex.frac(2 * x, 2)}$: $${v} = ${list(s)}$`;
        });
        all.sort((s, t) => s - t);
        return {
          level: 2, calc: false,
          prompt: `Solve the equation $\\cos 2${v} = ${tex.coef(p, `${F} ${v}`, true)}${q ? tex.signed(q) : ''}$ for $0^\\circ \\le ${v} \\le 360^\\circ$.`,
          answer: {type: 'set', values: all},
          hint: `Choose the version of $\\cos 2${v}$ that matches the rest of the equation, then solve a quadratic.`,
          solution: [`The right side contains only $${F} ${v}$, so use $\\cos 2${v} = ${useCos ? `2\\cos^2 ${v} - 1` : `1 - 2\\sin^2 ${v}`}$.`,
            `Collect everything on one side, with $${u} = ${F} ${v}$: $${quad} = 0$`,
            `Factorise: $${fact} = 0$`,
            ...lines,
            `So $${v} = ${list(all)}$`]
        };
      }
    },
    {
      // Express in an R form, then solve over the shifted interval
      id: 'g-rform-solve', level: 3,
      make(r) {
        const triple = r.chance(0.6);
        const [a, b] = r.pick(triple ? PAIRS_T : PAIRS_S);
        const R2 = a * a + b * b, R = Math.sqrt(R2), Rt = triple ? tex.num(R) : `\\sqrt{${R2}}`;
        const kind = r.pick(['sin+', 'sin-', 'cos-', 'cos+']), v = r.pick(['\\theta', 'x']);
        const F = rForm(kind, a, b, v), al = Math.atan(b / a) * D;
        let c, phis;
        for (let n = 0; n < 30; n++) {   // re-pick c while a solution sits on (or near) 0° or 360°
          c = r.sign() * r.int(1, Math.ceil(R) - 1);
          phis = solveBasic(F.f, c / R, F.s * al - 1, 361 + F.s * al, true);
          if (phis.every(t => Math.abs(t - F.s * al - 180) < 179.5)) break;
        }
        const ths = phis.map(t => t - F.s * al);
        const alT = roundTo(al, 2).toFixed(2), br = `${v} ${F.pm} ${alT}^\\circ`;
        const ratio = triple ? tex.frac(c, R) : `${c < 0 ? '-' : ''}\\dfrac{${Math.abs(c)}}{\\sqrt{${R2}}}`;
        return {
          level: 3, calc: true,
          prompt: `Express $${F.lhs}$ in the form $${F.form}$, where $R > 0$ and $0^\\circ < \\alpha < 90^\\circ$. Hence solve the equation $${F.lhs} = ${tex.num(c)}$ for $0^\\circ < ${v} < 360^\\circ$, giving your answers correct to 1 decimal place.`,
          answer: {type: 'set', values: ths, tol: 0.1},
          hint: `Expand $${F.form}$ and match coefficients to find $R$ and $\\alpha$. Then solve for the whole bracket, over a shifted interval.`,
          solution: [`Expanding $${F.form}$ and matching: $R\\cos\\alpha = ${a}$ and $R\\sin\\alpha = ${b}$.`,
            `$R = \\sqrt{${a}^2 + ${b}^2} = ${Rt}$ and $\\tan\\alpha = ${tex.frac(b, a)}$, so $\\alpha = ${alT}^\\circ$.`,
            `$${Rt}${F.fnT}(${br}) = ${tex.num(c)}$, so $${F.fnT}(${br}) = ${ratio}${triple && isWhole(c / R * 100) ? '' : ` \\approx ${roundTo(c / R, 4)}`}$`,
            `The bracket lies between $${dg(F.s * al, 2)}$ and $${dg(360 + F.s * al, 2)}$, so $${br} = ${list(phis, 2)}$.`,
            `$${v} = ${list(ths)}$`]
        };
      }
    },
    {
      // Greatest or least values from the R form, and where the greatest value happens
      id: 'g-rform-max', level: 3,
      make(r) {
        const [a, b] = r.pick(PAIRS_T);
        const R = Math.sqrt(a * a + b * b);
        const kind = r.pick(['sin+', 'sin-', 'cos-', 'cos+']), v = r.pick(['\\theta', 'x']);
        const F = rForm(kind, a, b, v), al = Math.atan(b / a) * D, alT = roundTo(al, 2).toFixed(2);
        const intro = `$${F.lhs} \\equiv ${R}${F.fnT}(${v} ${F.pm} \\alpha)$, where $R = \\sqrt{${a}^2 + ${b}^2} = ${R}$`;
        const mode = r.pick(['max', 'min', 'at']);
        if (mode === 'at') {
          const at = {'sin+': 90 - al, 'sin-': 90 + al, 'cos-': al, 'cos+': 360 - al}[kind];
          const when = {'sin+': `${v} + \\alpha = 90^\\circ`, 'sin-': `${v} - \\alpha = 90^\\circ`, 'cos-': `${v} - \\alpha = 0^\\circ`, 'cos+': `${v} + \\alpha = 360^\\circ`}[kind];
          return {
            level: 3, calc: true,
            prompt: `Find the smallest positive value of $${v}$ for which $${F.lhs}$ takes its greatest value. Give your answer correct to 1 decimal place.`,
            answer: {type: 'number', value: at, dp: 1, unit: '°'},
            hint: `Write the expression in the form $${F.form}$. A sine is greatest at $90^\\circ$; a cosine at $0^\\circ$ and $360^\\circ$.`,
            solution: [`${intro} and $\\tan\\alpha = ${tex.frac(b, a)}$, so $\\alpha = ${alT}^\\circ$.`,
              `The greatest value, $${R}$, comes when $${when}$.`,
              `$${v} = ${dg(at)}$`]
          };
        }
        const d = r.int(1, 5), m = R + d, g = r.int(2, 6), N = g * d;
        const top = m + R;
        return {
          level: 3, calc: false,
          prompt: `Find the ${mode === 'max' ? 'greatest' : 'least'} value of $\\dfrac{${N}}{${F.lhs} + ${m}}$.`,
          answer: mode === 'max' ? {type: 'number', value: g} : {type: 'number', value: N / top, exact: plain.frac(N, top)},
          hint: `Write the expression in the denominator as a single wave, $${F.form}$. When is the fraction ${mode === 'max' ? 'biggest' : 'smallest'}?`,
          solution: [`${intro}.`,
            `So it lies between $-${R}$ and $${R}$, and the denominator lies between $${m} - ${R} = ${d}$ and $${m} + ${R} = ${top}$: it is never zero.`,
            mode === 'max' ? `The fraction is greatest when the denominator is least: $\\dfrac{${N}}{${d}} = ${g}$.`
              : `The fraction is least when the denominator is greatest: $\\dfrac{${N}}{${top}}${gcd(N, top) > 1 ? ` = ${tex.frac(N, top)}` : ''}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running example: 3 sin x + 4 cos x ≡ 5 sin(x + 53.13°), which equals 2.5 at x = 96.9°, 336.9°.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: degAxes(6, 1),
        beats: [
          {say: 'Two waves: three sine x, and four cos x. What happens when you add them?',
            do: [{title: 'One wave from two'},
              {draw: [{fn: '3sind(x)', domain: DOM, id: 's3', color: 'green', label: '$3\\sin x$'}, {fn: '4cosd(x)', domain: DOM, id: 'c4', color: 'orange', label: '$4\\cos x$'}]},
              {math: '3\\sin x + 4\\cos x', id: 'e'}]},
          {say: 'One perfect wave, exactly five high: a sine wave, shifted to the left.',
            do: [{fade: 's3'}, {fade: 'c4'},
              {draw: [{fn: '3sind(x)+4cosd(x)', domain: DOM, id: 'sum', color: 'blue'}, {fn: '5', color: 'yellow', dashed: true, label: '$y = 5$', labelAt: 300}]},
              {math: '= 5\\sin(x + 53.13^\\circ)', id: 'r'}]},
          {say: 'Identities like this make hard equations easy. Here is the toolkit.',
            do: [{list: ['Reciprocals: $\\sec x$, $\\operatorname{cosec} x$, $\\cot x$', 'Compound angles: $\\sin(A + B)$', 'Double angles: $\\sin 2A$, $\\cos 2A$', 'The R form: $R\\sin(x + \\alpha)$']}]}
        ]
      },
      {
        chapter: 'Sec, cosec and cot',
        layout: 'split',
        figure: degAxes(4, 1),
        beats: [
          {say: 'Secant, written sec, is one over cos. Here is cos x, in blue.',
            do: [{title: 'Sec, cosec and cot'}, {math: '\\sec x = \\dfrac{1}{\\cos x}', id: 'sec'},
              {draw: {fn: 'cosd(x)', domain: DOM, id: 'cos', color: 'blue', label: '$y = \\cos x$'}}]},
          {say: 'Where cos x is one, so is sec x. As cos x shrinks to zero, sec x shoots off to infinity.',
            do: [{draw: {fn: '1/cosd(x)', domain: DOM, id: 'sg', color: 'yellow', label: '$y = \\sec x$'}}]},
          {say: 'Cos x is zero at ninety and two hundred and seventy degrees, so sec x has vertical asymptotes there.',
            do: [{draw: [{seg: [[90, 0.5], [90, 4]], color: 'pink', dashed: true}, {seg: [[90, -4], [90, -0.5]], color: 'pink', dashed: true},
              {seg: [[270, 0.5], [270, 4]], color: 'pink', dashed: true}, {seg: [[270, -4], [270, -0.5]], color: 'pink', dashed: true}]},
              {math: '\\cos x = 0:\\ \\text{asymptotes at } 90^\\circ, 270^\\circ', id: 'as'}]},
          {say: 'Cos x never goes above one or below minus one, so sec x never lies between minus one and one.',
            do: [{draw: [{fn: '1', ...MD}, {fn: '-1', ...MD}]},
              {math: '\\sec x \\le -1 \\ \\text{or}\\ \\sec x \\ge 1', id: 'rng'}]},
          {say: 'Likewise, cosec x is one over sine x, and cot x is one over tan x.',
            do: [{math: '\\operatorname{cosec} x = \\dfrac{1}{\\sin x}', id: 'csc'}, {math: '\\cot x = \\dfrac{1}{\\tan x} = \\dfrac{\\cos x}{\\sin x}', id: 'cot'}]}
        ]
      },
      {
        chapter: 'Two new identities',
        layout: 'board',
        beats: [
          {say: 'Take sine squared plus cos squared equals one, and divide every term by cos squared.',
            do: [{title: 'Two new identities'}, {math: '\\sin^2 x + \\cos^2 x \\equiv 1', id: 'p'},
              {math: '\\dfrac{\\sin^2 x}{\\cos^2 x} + \\dfrac{\\cos^2 x}{\\cos^2 x} \\equiv \\dfrac{1}{\\cos^2 x}', id: 'd'}]},
          {say: 'Sine over cos is tan, and one over cos is sec. So tan squared plus one equals sec squared.',
            do: [{math: '\\tan^2 x + 1 \\equiv \\sec^2 x', id: 'p1'}, {box: 'p1'}]},
          {say: 'Divide by sine squared instead: one plus cot squared equals cosec squared.',
            do: [{math: '1 + \\cot^2 x \\equiv \\operatorname{cosec}^2 x', id: 'p2', note: 'dividing by $\\sin^2 x$'}, {box: 'p2'}]},
          {say: 'So if tan x is minus three, sec squared x is one plus nine: ten.',
            do: [{math: '\\tan x = -3:\\quad \\sec^2 x = 1 + (-3)^2 = 10', id: 'ex'}]}
        ]
      },
      {
        chapter: 'Compound angles',
        layout: 'split',
        figure: {view: [-1.3, 2.2, -1.15, 1.25], equal: true},
        beats: [
          {say: 'Is cos of A plus B just cos A plus cos B? Test it with thirty plus thirty.',
            do: [{title: 'Compound angles'}, {math: '\\cos(30^\\circ + 30^\\circ) \\overset{?}{=} \\cos 30^\\circ + \\cos 30^\\circ', id: 'q'},
              {draw: [{circle: [[0, 0], 1], color: 'white'}, {seg: [[-1.25, 0], [2.15, 0]], color: 'muted'}, {seg: [[0, -1.1], [0, 1.2]], color: 'muted'}]}]},
          {say: 'On a circle of radius one, the point at sixty degrees has x coordinate cos sixty: one half.',
            do: [{draw: [{seg: [[0, 0], [0.5, 0.866]], color: 'blue'}, {point: [0.5, 0.866], color: 'blue'},
              {arc: [[0, 0], 0.3, 0, 60], color: 'yellow', label: '$60^\\circ$'},
              {seg: [[0.5, 0.866], [0.5, 0]], color: 'blue', dashed: true}, {point: [0.5, 0], color: 'pink', label: '$\\tfrac{1}{2}$', anchor: 's'}]},
            {math: '\\cos 60^\\circ = \\tfrac{1}{2}', id: 't'}]},
          {say: 'But cos thirty plus cos thirty is about one point seven three: outside the circle. Impossible.',
            do: [{draw: [{point: [1.732, 0], id: 'bad', color: 'orange', label: '$1.73$', anchor: 's'}, {label: [1, 0], text: '$1$', anchor: 'sw'}]},
              {math: '\\cos 30^\\circ + \\cos 30^\\circ \\approx 1.73', id: 'w'}, {strike: 'w'}]},
          {say: 'The true formulas mix sines and cosines. Watch the sign: cos of A plus B has a minus.',
            do: [{clear: 'board'}, {math: '\\sin(A \\pm B) \\equiv \\sin A\\cos B \\pm \\cos A\\sin B', id: 'f1'},
              {math: '\\cos(A \\pm B) \\equiv \\cos A\\cos B \\mp \\sin A\\sin B', id: 'f2', note: 'the sign flips'}]},
          {say: 'And tan of A plus B is tan A plus tan B, over one minus tan A tan B.',
            do: [{math: '\\tan(A \\pm B) \\equiv \\dfrac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}', id: 'f3'}]}
        ]
      },
      {
        chapter: 'Exact values',
        layout: 'board',
        beats: [
          {say: 'Find the exact value of cos seventy five degrees. Seventy five is forty five plus thirty, so expand.',
            do: [{title: 'Exact values'}, {math: '\\cos 75^\\circ = \\cos(45^\\circ + 30^\\circ)', id: 'a'},
              {math: '= \\cos 45^\\circ\\cos 30^\\circ - \\sin 45^\\circ\\sin 30^\\circ', id: 'b'}]},
          {say: 'Substitute the exact values: root six minus root two, all over four.',
            do: [{math: '= \\dfrac{\\sqrt{2}}{2} \\cdot \\dfrac{\\sqrt{3}}{2} - \\dfrac{\\sqrt{2}}{2} \\cdot \\dfrac{1}{2}', id: 'c'},
              {math: '= \\dfrac{\\sqrt{6} - \\sqrt{2}}{4}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Find the exact value of sine fifteen degrees.',
            do: [{clear: 'board'}, {math: '\\sin 15^\\circ = \\sin(45^\\circ - 30^\\circ)', id: 'tq'}, {try: 'Find the exact value of $\\sin 15^\\circ$.', seconds: 8}]},
          {say: 'Sine forty five cos thirty, minus cos forty five sine thirty. Again, root six minus root two, over four.',
            do: [{math: '= \\sin 45^\\circ\\cos 30^\\circ - \\cos 45^\\circ\\sin 30^\\circ', id: 'tw'},
              {answer: '$\\sin 15^\\circ = \\dfrac{\\sqrt{6} - \\sqrt{2}}{4}$'}]}
        ]
      },
      {
        chapter: 'Double angles',
        layout: 'split',
        figure: degAxes(2.5, 1),
        beats: [
          {say: 'Put B equal to A in the sine formula: sine two A is two sine A cos A.',
            do: [{title: 'Double angles'}, {math: '\\sin 2A \\equiv 2\\sin A\\cos A', id: 's2'},
              {draw: {fn: 'sind(2x)', domain: DOM, id: 'w2', color: 'blue', label: '$y = \\sin 2x$'}}]},
          {say: 'It is not two sine A. Two sine x, in pink, is twice as tall. Sine two x repeats twice as often.',
            do: [{draw: {fn: '2sind(x)', domain: DOM, id: 'w1', color: 'pink', label: '$y = 2\\sin x$'}}, {math: '\\sin 2x \\ne 2\\sin x', id: 'ne'}]},
          {say: 'Cos two A is cos squared minus sine squared. Swap in sine squared plus cos squared equals one for two more versions.',
            do: [{math: '\\cos 2A \\equiv \\cos^2 A - \\sin^2 A', id: 'c2'}, {math: '\\equiv 2\\cos^2 A - 1 \\equiv 1 - 2\\sin^2 A', id: 'c2b'}]},
          {say: 'And tan two A is two tan A, over one minus tan squared A.',
            do: [{math: '\\tan 2A \\equiv \\dfrac{2\\tan A}{1 - \\tan^2 A}', id: 't2'}]}
        ]
      },
      {
        chapter: 'Solving equations',
        layout: 'split',
        figure: degAxes(1.5, 0.5),
        beats: [
          {say: 'Solve sine two x equals sine x, from nought to three sixty degrees.',
            do: [{title: 'Solving equations'}, {math: '\\sin 2x = \\sin x,\\quad 0^\\circ \\le x \\le 360^\\circ', id: 'q'},
              {draw: [{fn: 'sind(2x)', domain: DOM, color: 'blue', label: '$y = \\sin 2x$'}, {fn: 'sind(x)', domain: DOM, color: 'yellow', label: '$y = \\sin x$'}]}]},
          {say: 'Replace sine two x with two sine x cos x, and take everything to one side.',
            do: [{math: '2\\sin x\\cos x - \\sin x = 0', id: 's1'}]},
          {say: 'Never divide by sine x: it can be zero. Factorise instead.',
            do: [{math: '\\sin x\\,(2\\cos x - 1) = 0', id: 's2', note: 'factorise, do not divide'}]},
          {say: 'Sine x is zero at nought, one eighty and three sixty. Cos x is a half at sixty and three hundred.',
            do: [{math: '\\sin x = 0:\\ x = 0^\\circ, 180^\\circ, 360^\\circ', id: 'r1'}, {math: '\\cos x = \\tfrac{1}{2}:\\ x = 60^\\circ, 300^\\circ', id: 'r2'},
              {draw: [{point: [0, 0], color: 'pink'}, {point: [180, 0], color: 'pink'}, {point: [360, 0], color: 'pink'},
                {point: [60, 0.866], color: 'green'}, {point: [300, -0.866], color: 'green'}]}]},
          {say: 'Five solutions: the graphs cross five times. Dividing would have lost three.',
            do: [{math: 'x = 0^\\circ, 60^\\circ, 180^\\circ, 300^\\circ, 360^\\circ', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: degAxes(6, 1),
        beats: [
          {say: 'Exam style. Express three sine x plus four cos x in the form R sine of x plus alpha.',
            do: [{title: 'Exam-style: the R form'}, {math: '3\\sin x + 4\\cos x \\equiv R\\sin(x + \\alpha)', id: 'q'},
              {draw: {fn: '3sind(x)+4cosd(x)', domain: DOM, id: 'w', color: 'blue'}}]},
          {say: 'Expand the right side, and match the coefficients of sine x and cos x.',
            do: [{math: '= R\\sin x\\cos\\alpha + R\\cos x\\sin\\alpha', id: 'ex'}, {math: 'R\\cos\\alpha = 3,\\quad R\\sin\\alpha = 4', id: 'm'}]},
          {say: 'Square and add: R is five. Divide: tan alpha is four thirds, so alpha is fifty three point one three degrees.',
            do: [{math: 'R = \\sqrt{3^2 + 4^2} = 5', id: 'R'}, {math: '\\tan\\alpha = \\tfrac{4}{3},\\quad \\alpha = 53.13^\\circ', id: 'al'}]},
          {say: 'One wave of height five: greatest value five, least minus five.',
            do: [{math: '3\\sin x + 4\\cos x \\equiv 5\\sin(x + 53.13^\\circ)', id: 'rf'}, {box: 'rf'},
              {draw: [{fn: '5', ...MD}, {fn: '-5', ...MD}]}]},
          {say: 'Now solve it equal to two and a half. Divide by five: the sine of the bracket is a half.',
            do: [{clear: 'board'}, {math: '5\\sin(x + 53.13^\\circ) = 2.5', id: 'e1'}, {math: '\\sin(x + 53.13^\\circ) = 0.5', id: 'e2'},
              {draw: {fn: '2.5', color: 'yellow', label: '$y = 2.5$', labelAt: 200}}]},
          {say: 'As x goes from nought to three sixty, the bracket goes from about fifty three to four hundred and thirteen.',
            do: [{math: '53.13^\\circ \\le x + 53.13^\\circ \\le 413.13^\\circ', id: 'rng'}]},
          {say: 'There, sine is a half at one hundred and fifty and three hundred and ninety degrees. Thirty is too small.',
            do: [{math: 'x + 53.13^\\circ = 150^\\circ \\ \\text{or}\\ 390^\\circ', id: 'e3', note: 'not $30^\\circ$: too small'}]},
          {say: 'Subtract alpha: x is ninety six point nine, or three hundred and thirty six point nine degrees.',
            do: [{math: 'x = 96.9^\\circ \\ \\text{or}\\ 336.9^\\circ', id: 'ans'}, {box: 'ans'},
              {draw: [{point: [96.87, 2.5], color: 'pink'}, {point: [336.87, 2.5], color: 'pink'},
                {seg: [[96.87, 2.5], [96.87, 0]], color: 'pink', dashed: true}, {seg: [[336.87, 2.5], [336.87, 0]], color: 'pink', dashed: true}]}]},
          {say: 'Your turn. Find the greatest value of thirty, divided by three sine x plus four cos x plus ten.',
            do: [{clear: 'board'}, {clear: 'figure'}, {math: '\\dfrac{30}{3\\sin x + 4\\cos x + 10}', id: 'tq'},
              {try: 'Find the greatest value of $\\dfrac{30}{3\\sin x + 4\\cos x + 10}$.', seconds: 9}]},
          {say: 'The fraction is greatest when the bottom is least: ten minus five is five. Thirty over five is six.',
            do: [{answer: '$\\dfrac{30}{10 - 5} = 6$'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: degAxes(6, 1),
        beats: [
          {say: 'To recap. Swap sec squared for one plus tan squared, and cosec squared for one plus cot squared.',
            do: [{title: 'Recap'}, {math: '\\sec^2 x \\equiv 1 + \\tan^2 x', id: 'k1'}, {math: '\\operatorname{cosec}^2 x \\equiv 1 + \\cot^2 x', id: 'k2'},
              {draw: {fn: '1/cosd(x)', domain: DOM, color: 'yellow', label: '$y = \\sec x$'}}]},
          {say: 'Expand compound and double angles with the formulas, and never divide by sine x.',
            do: [{math: '\\sin 2x \\equiv 2\\sin x\\cos x', id: 'k3'}, {text: 'Factorise; never divide by $\\sin x$.', tone: 'warn'}]},
          {say: 'And a sine x plus b cos x is one wave, R sine of x plus alpha, with R the root of a squared plus b squared.',
            do: [{clear: 'figure'}, {math: 'a\\sin x + b\\cos x \\equiv R\\sin(x + \\alpha)', id: 'k4', note: '$R = \\sqrt{a^2 + b^2}$'},
              {draw: [{fn: '3sind(x)+4cosd(x)', domain: DOM, color: 'blue'},{fn: '5', ...MD}, {fn: '-5', ...MD}]}]}
        ]
      }
    ]
  }
};
