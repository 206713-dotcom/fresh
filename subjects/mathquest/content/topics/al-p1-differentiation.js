// 1.7 Differentiation (9709 P1 1.7): gradient as the limit of chords; f'(x), f''(x), dy/dx notation; xⁿ for rational n,
// sums, multiples and the chain rule; tangents, normals, increasing/decreasing, connected rates; stationary points and
// their nature. No inflexions (not in syllabus); products, quotients, eˣ, ln x, trig are P3 (al-p3-differentiation).
import {tex, plain, roundTo, simplify} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers (pure)
// ---------------------------------------------------------------------------------------------------
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
const shown3 = x => Number(x.toPrecision(3)).toPrecision(3);
const co = n => (n === 1 ? '' : tex.num(n));   // coefficient in front of π
/** [[6, '(2)^2'], [-4, '(2)'], [3, '']] → '6(2)^2 - 4(2) + 3'. */
const joinTerms = list => list.filter(([c]) => c !== 0).map(([c, body], i) => {
  const a = Math.abs(c);
  const mag = body ? (a === 1 ? body : `${tex.num(a)}${body}`) : tex.num(a);
  return i === 0 ? (c < 0 ? '-' : '') + mag : ` ${c < 0 ? '-' : '+'} ${mag}`;
}).join('') || '0';
const expTex = ([p, q]) => (q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`);   // exponent p/q
const powX = (e, v = 'x') => (e[0] === 0 ? '' : e[0] === 1 && e[1] === 1 ? v : `${v}^{${expTex(e)}}`);
/** A term (num/den)·body with its sign; 1 and −1 are hidden in front of a body. */
function mono(num, den, body, first) {
  if (num === 0) return '';
  const [a, b] = simplify(num, den);
  const lead = a < 0 ? (first ? '-' : ' - ') : first ? '' : ' + ';
  const mag = b === 1 ? (Math.abs(a) === 1 && body ? '' : tex.num(Math.abs(a))) : `\\tfrac{${Math.abs(a)}}{${b}}`;
  return `${lead}${mag}${body}`;
}
const minus = (v, n) => (n === 0 ? v : `${v} ${n < 0 ? '+' : '-'} ${tex.num(Math.abs(n))}`);   // y − (−3) → y + 3
const slopeCoef = (sn, sd) => (sd === 1 ? (sn === 1 ? '' : sn === -1 ? '-' : `${sn}`) : `${sn < 0 ? '-' : ''}\\frac{${Math.abs(sn)}}{${sd}}`);
const lineTex = (sn, sd, cn, cd) => `${slopeCoef(sn, sd)}x${cn === 0 ? '' : ` ${cn < 0 ? '-' : '+'} ${tex.frac(Math.abs(cn), cd)}`}`;
const fac = n => `(x ${n > 0 ? '-' : '+'} ${Math.abs(n)})`;
// Parser-syntax answers that also read well when shown: 3x^(-1/2), x^(-2), 4x
const pExp = ([p, q]) => (q === 1 ? (p < 0 ? `(${p})` : `${p}`) : `(${p}/${q})`);
const pTerm = (c, e, i) => `${c < 0 ? '-' : i ? '+' : ''}${Math.abs(c) === 1 ? '' : Math.abs(c)}${e[0] === 1 && e[1] === 1 ? 'x' : `x^${pExp(e)}`}`;

/** A derivative term in "nice" form: negative powers on the bottom of a fraction, halves as roots. */
function nice(num, e, first) {
  const [p, q] = e;
  if (p > 0) {
    const body = q === 2 && p === 1 ? '\\sqrt{x}' : q === 2 && p === 3 ? 'x\\sqrt{x}' : powX(e);
    return mono(num, 1, body, first);
  }
  const den = q === 1 ? (p === -1 ? 'x' : `x^{${-p}}`) : q === 2 && p === -1 ? '\\sqrt{x}' : q === 2 && p === -3 ? 'x\\sqrt{x}' : q === 3 && p === -2 ? '\\sqrt[3]{x^2}' : null;
  if (!den) return mono(num, 1, powX(e), first);
  return `${num < 0 ? (first ? '-' : ' - ') : first ? '' : ' + '}\\dfrac{${Math.abs(num)}}{${den}}`;
}

// Rational-power terms: K is a multiple of m so the derivative has whole coefficients.
const RFORMS = [
  {e: [1, 2], m: 2, show: K => `${K === 1 ? '' : K}\\sqrt{x}`},
  {e: [-1, 1], m: 1, show: K => `\\dfrac{${K}}{x}`},
  {e: [-2, 1], m: 1, show: K => `\\dfrac{${K}}{x^2}`},
  {e: [-1, 2], m: 2, show: K => `\\dfrac{${K}}{\\sqrt{x}}`},
  {e: [3, 2], m: 2, show: K => `${K === 1 ? '' : K}x\\sqrt{x}`},
  {e: [1, 3], m: 3, show: K => `${K === 1 ? '' : K}\\sqrt[3]{x}`},
  {e: [-3, 1], m: 1, show: K => `\\dfrac{${K}}{x^3}`}
];

// Figures: curves blue, tangents yellow, chords green, normals orange, points pink.
const AX = {axes: true, grid: true, axisLabels: ['x', 'y']};
const FIG_HOOK = {view: [-2.6, 2.6, -1, 4.6], equal: true, ...AX};
const FIG_CHORD = {view: [-0.8, 2.8, -0.5, 4.5], equal: true, ...AX};
const FIG_TN = {view: [-2, 4, -1.5, 4.5], equal: true, ...AX};
const FIG_SP = {view: [-2.6, 2.6, -2.6, 4.6], ticks: 1, ...AX};
const curveX2 = {fn: 'x^2', id: 'curve', color: 'blue', label: '$y = x^2$'}, curveBare = {fn: 'x^2', id: 'curve', color: 'blue'};
const tabChord = vals => `\\begin{array}{c|cccc} x_Q & 2 & 1.5 & 1.1 & 1.01 \\\\ \\hline \\text{gradient} & ${['3', '2.5', '2.1', '2.01'].map((v, i) => (i < vals ? `\\cgreen{${v}}` : `\\phantom{${v}}`)).join(' & ')} \\end{array}`;

export default {
  id: 'al-p1-differentiation',
  title: '1.7 Differentiation',
  unit: 'al-p1',
  tier: 'pure1',
  requires: ['al-p1-quadratics', 'al-p1-coordinates'],
  syllabus: {'9709': ['1.7']},
  summary: 'Find the gradient of a curve, differentiate powers and brackets, and use derivatives for tangents, normals, rates of change and stationary points.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Differentiation measures how fast one quantity changes as another changes: the steepness of a curve, the speed of a car, the rate a balloon fills. It also pins down the highest and lowest points of a curve, which is how engineers find the largest volume or the cheapest design.',
    sections: [
      {
        title: 'The gradient of a curve',
        body: [
          'A straight line has one gradient everywhere, but a curve gets steeper or flatter as you move along it. The **gradient of a curve** at a point is the gradient of the **tangent** there: the straight line that just touches the curve at that point.',
          'To find it, take a second point $Q$ on the curve and work out the gradient of the chord $PQ$. On $y = x^2$, with $P(1, 1)$ and $Q$ at $x = 1 + h$, the chord has gradient $\\dfrac{(1 + h)^2 - 1}{h} = \\dfrac{2h + h^2}{h} = 2 + h$. As $Q$ slides towards $P$, $h$ shrinks towards $0$ and the chord gradients $3,\\ 2.5,\\ 2.1,\\ 2.01, \\ldots$ approach $2$. That limit, $2$, is the gradient of the curve at $P$.',
          "The formula for the gradient is the **derivative**, written $\\dfrac{dy}{dx}$ or $f'(x)$. Differentiating again gives the **second derivative**, $\\dfrac{d^2y}{dx^2}$ or $f''(x)$: the rate at which the gradient itself is changing."
        ],
        tip: 'The derivative is a gradient **formula**. To get the gradient at one point, substitute that point’s $x$-coordinate into it.'
      },
      {
        title: 'Differentiating powers of $x$',
        body: [
          'For any rational power $n$, bring the power down in front and reduce the power by one. A constant multiplier stays in front, and a sum or difference is differentiated term by term. A constant on its own has gradient $0$, so it disappears.',
          'First write every term as a power of $x$: $\\sqrt{x} = x^{\\frac{1}{2}}$, $\\dfrac{1}{x} = x^{-1}$, $\\dfrac{6}{x^2} = 6x^{-2}$, $\\dfrac{1}{\\sqrt{x}} = x^{-\\frac{1}{2}}$. For example, $y = 4x^3 - 5x + 7 - \\dfrac{6}{x^2}$ gives $\\dfrac{dy}{dx} = 12x^2 - 5 + 12x^{-3}$.',
          'For a bracket raised to a power, such as $(3x - 1)^5$, use the **chain rule**: differentiate the outside as if the bracket were a single letter, then multiply by the derivative of the inside. So $\\dfrac{d}{dx}(3x - 1)^5 = 5(3x - 1)^4 \\times 3 = 15(3x - 1)^4$.'
        ],
        formula: '\\dfrac{d}{dx}\\left(x^n\\right) = nx^{n-1} \\qquad \\dfrac{dy}{dx} = \\dfrac{dy}{du} \\times \\dfrac{du}{dx}',
        tip: 'Negative powers move further from zero: $x^{-2}$ becomes $-2x^{-3}$, not $-2x^{-1}$, because $-2 - 1 = -3$.'
      },
      {
        title: 'Tangents, normals and rates of change',
        body: [
          'At the point $(x_1, y_1)$, the tangent has gradient $m$, the value of $\\dfrac{dy}{dx}$ at $x_1$, so its equation is $y - y_1 = m(x - x_1)$. The **normal** is the line through the same point at right angles to the tangent. Perpendicular gradients multiply to $-1$, so the normal has gradient $-\\dfrac{1}{m}$.',
          'Where $\\dfrac{dy}{dx} > 0$ the function is **increasing** (the curve goes uphill from left to right); where $\\dfrac{dy}{dx} < 0$ it is **decreasing**.',
          'A derivative is a rate of change. When two quantities both change with time, link their rates with the chain rule. If a circle’s radius grows at $\\dfrac{dr}{dt}$ cm/s, its area $A = \\pi r^2$ grows at $\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\times \\dfrac{dr}{dt} = 2\\pi r \\times \\dfrac{dr}{dt}$.'
        ],
        formula: 'y - y_1 = m(x - x_1) \\qquad m_{\\text{normal}} = -\\dfrac{1}{m}',
        tip: 'A tangent is a straight line, so its gradient is a number. Substitute $x_1$ into $\\dfrac{dy}{dx}$ before you write the equation.'
      },
      {
        title: 'Stationary points',
        body: [
          'At a **stationary point** the tangent is horizontal, so $\\dfrac{dy}{dx} = 0$. Solve that equation for $x$, then substitute each $x$ into the equation of the curve (not the derivative) to find $y$.',
          'The second derivative tells you the nature. If $\\dfrac{d^2y}{dx^2} < 0$, the gradient is decreasing as you pass through the point (uphill, flat, downhill), so it is a **maximum**. If $\\dfrac{d^2y}{dx^2} > 0$, the gradient goes from downhill to uphill: a **minimum**. If it is $0$, the test does not decide: look at the sign of $\\dfrac{dy}{dx}$ just either side instead.',
          'To sketch a curve, plot its stationary points and where it crosses the axes.'
        ],
        tip: 'Stationary means $\\dfrac{dy}{dx} = 0$, not $y = 0$. Where the curve crosses the $x$-axis is a different question.'
      }
    ],
    keyFacts: [
      {label: 'Power rule (any rational $n$)', tex: '\\dfrac{d}{dx}\\left(ax^n\\right) = anx^{n-1}'},
      {label: 'Chain rule for a bracket', tex: '\\dfrac{d}{dx}(ax + b)^n = an(ax + b)^{n-1}'},
      {label: 'Tangent at $(x_1, y_1)$ with gradient $m$; the normal has gradient $-\\frac{1}{m}$', tex: 'y - y_1 = m(x - x_1)'},
      {label: 'Connected rates of change', tex: '\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\times \\dfrac{dr}{dt}'},
      {label: 'Stationary point', tex: '\\dfrac{dy}{dx} = 0'},
      {label: 'Nature of a stationary point', tex: '\\dfrac{d^2y}{dx^2} < 0 \\Rightarrow \\text{maximum}, \\quad \\dfrac{d^2y}{dx^2} > 0 \\Rightarrow \\text{minimum}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Roots and fractions as powers',
      level: 1,
      question: 'Find $\\dfrac{dy}{dx}$ when $y = 2x^3 - \\dfrac{4}{x} + 6\\sqrt{x}$.',
      steps: [
        {text: 'The power rule only works on powers of $x$, so rewrite the fraction and the root first.', tex: 'y = 2x^3 - 4x^{-1} + 6x^{\\frac{1}{2}}'},
        {text: 'Differentiate term by term: bring each power down and take one off it.', tex: '\\dfrac{dy}{dx} = 3 \\times 2x^2 - 4 \\times (-1)x^{-2} + 6 \\times \\tfrac{1}{2}x^{-\\frac{1}{2}}'},
        {text: 'Tidy the coefficients. The two minus signs in the middle term make a plus.', tex: '\\dfrac{dy}{dx} = 6x^2 + 4x^{-2} + 3x^{-\\frac{1}{2}}'},
        {text: 'You may write the negative powers as fractions again.', tex: '\\dfrac{dy}{dx} = 6x^2 + \\dfrac{4}{x^2} + \\dfrac{3}{\\sqrt{x}}'}
      ],
      answer: '$\\dfrac{dy}{dx} = 6x^2 + \\dfrac{4}{x^2} + \\dfrac{3}{\\sqrt{x}}$'
    },
    {
      title: 'The chain rule and a normal',
      level: 2,
      question: 'Find the equation of the normal to the curve $y = \\sqrt{2x + 5}$ at the point where $x = 2$.',
      steps: [
        {text: 'A line needs a point and a gradient. Find the point first by substituting $x = 2$ into the curve.', tex: 'y = \\sqrt{2(2) + 5} = \\sqrt{9} = 3, \\quad \\text{so the point is } (2, 3)'},
        {text: 'Write the root as a power and use the chain rule: differentiate the outside, then multiply by the derivative of the inside, $2x + 5$, which is $2$.', tex: '\\dfrac{dy}{dx} = \\tfrac{1}{2}(2x + 5)^{-\\frac{1}{2}} \\times 2 = (2x + 5)^{-\\frac{1}{2}}'},
        {text: 'The tangent’s gradient at $x = 2$ is a number, so substitute.', tex: '\\dfrac{dy}{dx} = 9^{-\\frac{1}{2}} = \\dfrac{1}{3}'},
        {text: 'The normal is perpendicular to the tangent, so its gradient is the negative reciprocal.', tex: 'm_{\\text{normal}} = -3 \\qquad \\left(\\tfrac{1}{3} \\times (-3) = -1\\right)'},
        {text: 'Use $y - y_1 = m(x - x_1)$ with the point $(2, 3)$.', tex: 'y - 3 = -3(x - 2) \\quad\\Rightarrow\\quad y = -3x + 9'},
        {text: 'Check: the point $(2, 3)$ fits, because $-3(2) + 9 = 3$.'}
      ],
      answer: '$y = -3x + 9$'
    },
    {
      title: 'Exam-style: stationary points and their nature',
      level: 3,
      question: 'A curve has equation $y = 2x^3 - 9x^2 + 12x - 3$. (a) Find the coordinates of the stationary points and determine their nature. (b) State the set of values of $x$ for which $y$ is decreasing.',
      steps: [
        {text: 'Stationary points have a horizontal tangent, so differentiate and set the derivative equal to zero.', tex: '\\dfrac{dy}{dx} = 6x^2 - 18x + 12 = 0'},
        {text: 'Take out the common factor $6$ and factorise the quadratic.', tex: '6(x - 1)(x - 2) = 0 \\quad\\Rightarrow\\quad x = 1 \\text{ or } x = 2'},
        {text: 'Substitute each $x$ into the equation of the curve (not the derivative) to find $y$.', tex: 'x = 1:\\ y = 2 - 9 + 12 - 3 = 2 \\qquad x = 2:\\ y = 16 - 36 + 24 - 3 = 1'},
        {text: 'Differentiate again: its sign says whether the gradient is falling (a maximum) or rising (a minimum).', tex: '\\dfrac{d^2y}{dx^2} = 12x - 18'},
        {text: 'At $x = 1$ the second derivative is negative, so $(1, 2)$ is a maximum.', tex: '12(1) - 18 = -6 < 0'},
        {text: 'At $x = 2$ it is positive, so $(2, 1)$ is a minimum.', tex: '12(2) - 18 = 6 > 0'},
        {text: '(b) $y$ is decreasing where $\\dfrac{dy}{dx} < 0$. The U-shaped quadratic $6(x - 1)(x - 2)$ is negative between its roots.', tex: '1 < x < 2'},
        {text: 'Sense check: the curve goes from a maximum at $x = 1$ down to a minimum at $x = 2$, so it must be going downhill in between.'}
      ],
      answer: '(a) Maximum at $(1, 2)$, minimum at $(2, 1)$. (b) $1 < x < 2$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Forgetting the inside of a bracket: $\\dfrac{d}{dx}(3x - 1)^5 = 5(3x - 1)^4$.',
      right: 'Multiply by the derivative of the inside, $3$: $\\dfrac{d}{dx}(3x - 1)^5 = 5(3x - 1)^4 \\times 3 = 15(3x - 1)^4$.',
      why: 'The bracket changes $3$ times as fast as $x$. Test with $(2x)^2 = 4x^2$, whose derivative is $8x$: "outside only" gives $2(2x) = 4x$, half the right answer.'
    },
    {
      wrong: 'Differentiating $\\dfrac{4}{x^2}$ as $\\dfrac{4}{2x}$, or as $-8x^{-1}$.',
      right: 'Write it as a power first, $4x^{-2}$. Then $\\dfrac{d}{dx}\\left(4x^{-2}\\right) = -8x^{-3} = -\\dfrac{8}{x^3}$.',
      why: 'You cannot differentiate the bottom of a fraction on its own, and the power goes **down** by one: $-2 - 1 = -3$. Sense check: for $x > 0$, $\\dfrac{4}{x^2}$ falls as $x$ grows, so its gradient is negative.'
    },
    {
      wrong: 'Taking the normal gradient as $-m$: "the tangent has gradient $2$, so the normal has gradient $-2$".',
      right: 'The normal gradient is the negative reciprocal, $-\\dfrac{1}{m}$: here $-\\dfrac{1}{2}$.',
      why: 'Perpendicular gradients multiply to $-1$. Check: $2 \\times (-2) = -4$, not $-1$, but $2 \\times \\left(-\\frac{1}{2}\\right) = -1$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find $\\dfrac{dy}{dx}$ when $y = 5x^4 - 3x^2 + 7x - 2$.',
      answer: {type: 'expr', value: '20x^3-6x+7', vars: ['x']},
      hint: 'Differentiate each term separately: bring the power down and take one off it. What happens to the constant?',
      solution: ['Each term: $5x^4 \\to 20x^3$, $-3x^2 \\to -6x$, $7x \\to 7$.', 'The constant $-2$ has gradient $0$.', '$\\dfrac{dy}{dx} = 20x^3 - 6x + 7$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Given that $y = \\dfrac{4}{x^2}$, find $\\dfrac{dy}{dx}$.',
      answer: {type: 'mcq', choices: ['$-\\dfrac{8}{x^3}$', '$\\dfrac{2}{x}$', '$-\\dfrac{8}{x}$', '$-\\dfrac{8}{x^2}$'], correct: 0,
        why: {1: 'You differentiated the bottom on its own, giving $\\dfrac{4}{2x}$. Write $\\dfrac{4}{x^2} = 4x^{-2}$ first: the power rule only works on powers of $x$.',
          2: 'The power must go down by one: $-2 - 1 = -3$, so $x^{-2}$ becomes $x^{-3}$, not $x^{-1}$.',
          3: 'You brought the power down but did not take one off it: $4x^{-2}$ becomes $-8x^{-3}$.'}},
      hint: 'Write $\\dfrac{4}{x^2}$ as a power of $x$ before you use the power rule.',
      solution: ['$\\dfrac{4}{x^2} = 4x^{-2}$', '$\\dfrac{dy}{dx} = 4 \\times (-2)x^{-3} = -8x^{-3} = -\\dfrac{8}{x^3}$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The points $P$ and $Q$ on the curve $y = x^3$ have $x$-coordinates $2$ and $2 + h$. The gradient of the chord $PQ$ is $12 + 6h + h^2$. Use this to find the gradient of the curve at $P$.',
      figure: {view: [0, 3.2, -2, 30], axes: true, axisLabels: ['x', 'y'], items: [
        {fn: 'x^3', domain: [0, 3.1], color: 'blue', label: '$y = x^3$'},
        {seg: [[2, 8], [2.7, 19.683]], color: 'green'},
        {point: [2, 8], color: 'pink', label: '$P$', anchor: 'se'},
        {point: [2.7, 19.683], color: 'pink', label: '$Q$', anchor: 'nw'}]},
      answer: {type: 'number', value: 12},
      hint: 'The gradient of the curve is the limit of the chord gradients as $h$ gets closer and closer to zero.',
      solution: ['As $Q$ moves towards $P$, $h \\to 0$, so $6h \\to 0$ and $h^2 \\to 0$.', 'The chord gradients approach $12$, so the gradient of the curve at $P$ is $12$.', 'Check: $\\dfrac{dy}{dx} = 3x^2 = 3(2)^2 = 12$ $\\checkmark$']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'The tangent to a curve at the point $A$ has gradient $\\dfrac{4}{3}$. What is the gradient of the normal to the curve at $A$?',
      answer: {type: 'mcq', choices: ['$-\\dfrac{3}{4}$', '$-\\dfrac{4}{3}$', '$\\dfrac{3}{4}$', '$\\dfrac{4}{3}$'], correct: 0,
        why: {1: 'Changing the sign is not enough: $\\frac{4}{3} \\times \\left(-\\frac{4}{3}\\right) \\neq -1$. Flip the fraction as well.',
          2: 'Flipping the fraction is right, but the sign must change too: $\\frac{4}{3} \\times \\frac{3}{4} = +1$, not $-1$.',
          3: 'That is the tangent’s own gradient: a line with that gradient is parallel, not perpendicular.'}},
      hint: 'The normal is perpendicular to the tangent. Perpendicular gradients multiply to give $-1$.',
      solution: ['The normal gradient is $-1 \\div \\frac{4}{3} = -\\frac{3}{4}$.', 'Check: $\\frac{4}{3} \\times \\left(-\\frac{3}{4}\\right) = -1$ $\\checkmark$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: "Given that $f(x) = 4\\sqrt{x} - \\dfrac{3}{x}$, find $f'(x)$.",
      answer: {type: 'expr', value: '2x^(-1/2)+3x^(-2)', vars: ['x']},
      hint: 'Rewrite as powers first: $\\sqrt{x} = x^{\\frac{1}{2}}$ and $\\dfrac{3}{x} = 3x^{-1}$.',
      solution: ['$f(x) = 4x^{\\frac{1}{2}} - 3x^{-1}$', "$f'(x) = 4 \\times \\tfrac{1}{2}x^{-\\frac{1}{2}} - 3 \\times (-1)x^{-2} = 2x^{-\\frac{1}{2}} + 3x^{-2}$", "$f'(x) = \\dfrac{2}{\\sqrt{x}} + \\dfrac{3}{x^2}$"]
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find $\\dfrac{dy}{dx}$ when $y = (3x - 1)^{-2}$.',
      answer: {type: 'mcq', choices: ['$-\\dfrac{6}{(3x - 1)^3}$', '$-\\dfrac{2}{(3x - 1)^3}$', '$\\dfrac{6}{(3x - 1)^3}$', '$-\\dfrac{6}{(3x - 1)^2}$'], correct: 0,
        why: {1: 'That is only the outside. The chain rule also multiplies by the derivative of the inside, $3$.',
          2: 'Bringing down the power $-2$ makes the answer negative.',
          3: 'The power must drop by one, from $-2$ to $-3$, so the bracket is cubed on the bottom.'}},
      hint: 'Outside first, treating the bracket as one letter. Then multiply by the derivative of $3x - 1$.',
      solution: ['Outside: $-2(3x - 1)^{-3}$. Inside: $\\dfrac{d}{dx}(3x - 1) = 3$.', '$\\dfrac{dy}{dx} = -2(3x - 1)^{-3} \\times 3 = -6(3x - 1)^{-3} = -\\dfrac{6}{(3x - 1)^3}$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Differentiate $\\sqrt{4x + 1}$ with respect to $x$.',
      answer: {type: 'expr', value: '2(4x+1)^(-1/2)', vars: ['x']},
      hint: 'Write the root as a power, $(4x + 1)^{\\frac{1}{2}}$, and use the chain rule.',
      solution: ['$\\sqrt{4x + 1} = (4x + 1)^{\\frac{1}{2}}$', 'Derivative: $\\tfrac{1}{2}(4x + 1)^{-\\frac{1}{2}} \\times 4 = 2(4x + 1)^{-\\frac{1}{2}}$', '$= \\dfrac{2}{\\sqrt{4x + 1}}$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Find the equation of the tangent to the curve $y = x^2 - 3x + 4$ at the point where $x = 3$. Give your answer in the form $y = mx + c$.',
      answer: {type: 'expr', value: '3x-5', vars: ['x']},
      hint: 'You need a point and a gradient. Find $y$ when $x = 3$, then the value of $\\dfrac{dy}{dx}$ there.',
      solution: ['When $x = 3$: $y = 9 - 9 + 4 = 4$, so the point is $(3, 4)$.', '$\\dfrac{dy}{dx} = 2x - 3$, which is $3$ at $x = 3$.', '$y - 4 = 3(x - 3)$, so $y = 3x - 5$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the gradient of the normal to the curve $y = 2x^2 - x$ at the point where $x = 1$.',
      answer: {type: 'number', value: -1 / 3, exact: '-1/3'},
      hint: 'Find the gradient of the tangent at $x = 1$ first. The normal is perpendicular to it.',
      solution: ['$\\dfrac{dy}{dx} = 4x - 1$, which is $3$ at $x = 1$.', 'The normal is perpendicular, so its gradient is $-\\dfrac{1}{3}$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Find the $x$-coordinates of the stationary points on the curve $y = x^3 - 6x^2 + 9x + 1$.',
      answer: {type: 'set', values: [1, 3]},
      hint: 'Set $\\dfrac{dy}{dx}$ equal to zero. Look for a common factor before you factorise.',
      solution: ['$\\dfrac{dy}{dx} = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3)$', '$3(x - 1)(x - 3) = 0$', 'So $x = 1$ or $x = 3$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'The curve $y = x^3 - 12x + 4$ has a stationary point where $x = 2$. Determine its nature.',
      answer: {type: 'mcq', choices: ['A minimum point', 'A maximum point', 'It is not a stationary point, because $y \\neq 0$ there'], correct: 0,
        why: {1: '$\\dfrac{d^2y}{dx^2} = 6x = 12 > 0$. Positive means the gradient is increasing, from downhill to uphill: a valley, so a minimum.',
          2: 'Stationary means $\\dfrac{dy}{dx} = 0$, not $y = 0$. Here $\\dfrac{dy}{dx} = 3(2)^2 - 12 = 0$, so it is stationary.'}},
      hint: 'Work out $\\dfrac{d^2y}{dx^2}$ at $x = 2$. What does its sign tell you about the gradient?',
      solution: ['$\\dfrac{dy}{dx} = 3x^2 - 12$, which is $0$ at $x = 2$, so the point is stationary.', '$\\dfrac{d^2y}{dx^2} = 6x = 12$ at $x = 2$.', 'This is positive, so the point is a minimum.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'Find the set of values of $x$ for which $y = x^3 - 12x$ is increasing.',
      answer: {type: 'mcq', choices: ['$x < -2$ or $x > 2$', '$-2 < x < 2$', '$x > 2$', '$x > \\sqrt{12}$'], correct: 0,
        why: {1: 'That is where $\\dfrac{dy}{dx} < 0$: the curve is decreasing between its stationary points.',
          2: 'You lost the negative root. $3x^2 - 12 > 0$ also holds when $x < -2$, for example at $x = -3$.',
          3: 'You worked with $y$, not $\\dfrac{dy}{dx}$. Increasing is about the gradient: solve $3x^2 - 12 > 0$.'}},
      hint: 'Increasing means $\\dfrac{dy}{dx} > 0$. Factorise $\\dfrac{dy}{dx}$ and think about the shape of its graph.',
      solution: ['$\\dfrac{dy}{dx} = 3x^2 - 12 = 3(x - 2)(x + 2)$', 'This U-shaped quadratic is positive outside its roots, $-2$ and $2$.', 'So $y$ is increasing for $x < -2$ or $x > 2$.']
    },
    {
      id: 'q15', level: 2, calc: true,
      prompt: 'The radius of a circle is increasing at a rate of $0.3$ cm per second. Find the rate at which the area of the circle is increasing when the radius is $7$ cm. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: 4.2 * Math.PI, sf: 3, unit: 'cm²/s'},
      hint: 'Use $\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\times \\dfrac{dr}{dt}$ with $A = \\pi r^2$.',
      solution: ['$A = \\pi r^2$, so $\\dfrac{dA}{dr} = 2\\pi r = 14\\pi$ when $r = 7$.', '$\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\times \\dfrac{dr}{dt} = 14\\pi \\times 0.3 = 4.2\\pi$', '$= 13.19\\ldots \\approx 13.2$ cm²/s']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The curve $y = x^3 + ax^2 + 9x + 2$, where $a$ is a constant, has a stationary point where $x = 1$. Find the $x$-coordinate of the other stationary point.',
      answer: {type: 'number', value: 3},
      hint: 'At a stationary point $\\dfrac{dy}{dx} = 0$. Use $x = 1$ to find $a$ first.',
      solution: ['$\\dfrac{dy}{dx} = 3x^2 + 2ax + 9$. At $x = 1$ it is zero: $3 + 2a + 9 = 0$, so $a = -6$.', '$\\dfrac{dy}{dx} = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$', 'The other stationary point is where $x = 3$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The normal to the curve $y = \\dfrac{8}{x}$ at the point $(2, 4)$ meets the $x$-axis at $P$. Find the $x$-coordinate of $P$.',
      answer: {type: 'number', value: -6},
      hint: 'Find the gradient of the tangent at $(2, 4)$, then the normal. Where a line meets the $x$-axis, $y = 0$.',
      solution: ['$y = 8x^{-1}$, so $\\dfrac{dy}{dx} = -8x^{-2} = -\\dfrac{8}{4} = -2$ at $x = 2$.', 'The normal has gradient $\\dfrac{1}{2}$: $y - 4 = \\tfrac{1}{2}(x - 2)$.', 'At $P$, $y = 0$: $-4 = \\tfrac{1}{2}(x - 2)$, so $x - 2 = -8$ and $x = -6$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Find the equation of the tangent to the curve $y = (2x - 3)^4$ at the point where $x = 2$. Give your answer in the form $y = mx + c$.',
      answer: {type: 'expr', value: '8x-15', vars: ['x']},
      hint: 'Use the chain rule for the gradient (the inside, $2x - 3$, has derivative $2$), then $y - y_1 = m(x - x_1)$.',
      solution: ['When $x = 2$: $y = (4 - 3)^4 = 1$.', '$\\dfrac{dy}{dx} = 4(2x - 3)^3 \\times 2 = 8(2x - 3)^3$, which is $8$ at $x = 2$.', '$y - 1 = 8(x - 2)$, so $y = 8x - 15$.']
    },
    {
      id: 'q19', level: 3, calc: true,
      prompt: 'A spherical balloon is inflated so that its volume increases at a constant rate of $50$ cm³ per second. Find the rate at which the radius is increasing at the instant when the radius is $5$ cm. Give your answer correct to 3 significant figures. [The volume of a sphere is $V = \\frac{4}{3}\\pi r^3$.]',
      answer: {type: 'number', value: 1 / (2 * Math.PI), sf: 3, unit: 'cm/s'},
      hint: 'Use $\\dfrac{dr}{dt} = \\dfrac{dV}{dt} \\div \\dfrac{dV}{dr}$, finding $\\dfrac{dV}{dr}$ from the volume formula.',
      solution: ['$\\dfrac{dV}{dr} = 4\\pi r^2 = 100\\pi$ when $r = 5$.', '$\\dfrac{dr}{dt} = \\dfrac{dV}{dt} \\div \\dfrac{dV}{dr} = \\dfrac{50}{100\\pi} = \\dfrac{1}{2\\pi}$', '$= 0.1591\\ldots \\approx 0.159$ cm/s']
    },
    {
      id: 'q20', level: 3, calc: false,
      prompt: 'Find the coordinates of the stationary point on the curve $y = x - 6\\sqrt{x}$, for $x > 0$.',
      answer: {type: 'point', value: [9, -9]},
      hint: 'Write $\\sqrt{x}$ as $x^{\\frac{1}{2}}$, then solve $\\dfrac{dy}{dx} = 0$. You will need to square at the end.',
      solution: ['$y = x - 6x^{\\frac{1}{2}}$, so $\\dfrac{dy}{dx} = 1 - 3x^{-\\frac{1}{2}} = 1 - \\dfrac{3}{\\sqrt{x}}$.', '$1 - \\dfrac{3}{\\sqrt{x}} = 0$ gives $\\sqrt{x} = 3$, so $x = 9$.', '$y = 9 - 6\\sqrt{9} = 9 - 18 = -9$, so the stationary point is $(9, -9)$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Gradient of a chord on y = x² or y = x³, and its limit as h → 0
      id: 'g-chord', level: 1,
      make(r) {
        const cube = r.chance(0.35);
        const a = cube ? r.int(1, 3) : r.nonzero(-3, 4);
        const kind = r.pick(['value', 'value', 'inh', 'limit']);
        const h = cube ? r.pick([0.1, 0.2, 0.5]) : r.pick([0.1, 0.01, 0.5, 0.2, 0.001]);
        const curve = cube ? 'x^3' : 'x^2';
        const A = tex.num(a);
        const gTex = cube ? `${3 * a * a} + ${3 * a}h + h^2` : `${tex.num(2 * a)} + h`;
        const work = cube
          ? `\\dfrac{(${A} + h)^3 - ${A}^3}{h} = \\dfrac{${3 * a * a}h + ${3 * a}h^2 + h^3}{h} = ${gTex}`
          : `\\dfrac{(${A} + h)^2 - ${par(a)}^2}{h} = \\dfrac{${tex.term(2 * a, 'h', 1)} + h^2}{h} = ${gTex}`;
        const lim = cube ? 3 * a * a : 2 * a;
        const setup = `The points $P$ and $Q$ lie on the curve $y = ${curve}$. $P$ has $x$-coordinate $${A}$ and $Q$ has $x$-coordinate $${A} + h$.`;
        if (kind === 'value') {
          const val = roundTo(cube ? 3 * a * a + 3 * a * h + h * h : 2 * a + h, 9);
          const H = tex.num(h);
          return {
            level: 1, calc: false,
            prompt: `${setup} Find the gradient of the chord $PQ$ when $h = ${H}$.`,
            answer: {type: 'number', value: val},
            hint: 'Gradient = change in $y$ ÷ change in $x$. The change in $x$ from $P$ to $Q$ is $h$.',
            solution: [`Gradient of $PQ$: $${work}$`, `When $h = ${H}$: $${cube ? `${3 * a * a} + ${3 * a}(${H}) + (${H})^2` : `${tex.num(2 * a)} + ${H}`} = ${tex.num(val)}$`]
          };
        }
        if (kind === 'inh') {
          return {
            level: 1, calc: false,
            prompt: `${setup} Find the gradient of the chord $PQ$ in terms of $h$, in its simplest form.`,
            answer: {type: 'expr', value: cube ? `${3 * a * a}+${3 * a}h+h^2` : `${2 * a}+h`, vars: ['h']},
            hint: `Gradient = change in $y$ ÷ change in $x$. Expand the bracket in $(${A} + h)^${cube ? 3 : 2}$ and divide every term by $h$.`,
            solution: [`Gradient of $PQ$: $${work}$`, `As $h \\to 0$ this tends to $${lim}$, the gradient of the curve at $P$.`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `${setup} By finding the gradient of the chord $PQ$ in terms of $h$, find the gradient of the curve at $P$.`,
          answer: {type: 'number', value: lim},
          hint: 'Simplify the chord’s gradient, then let $h$ get closer and closer to zero.',
          solution: [`Gradient of $PQ$: $${work}$`, `As $h \\to 0$, the chord gradient tends to $${lim}$.`, `Check: $\\dfrac{dy}{dx} = ${cube ? `3x^2 = 3(${A})^2` : `2x = 2(${A})`} = ${lim}$ $\\checkmark$`]
        };
      }
    },
    {
      // Differentiate a polynomial term by term (dy/dx, f'(x) or ds/dt)
      id: 'g-power', level: 1,
      make(r) {
        const kind = r.pick(['dydx', 'fdash', 'wrt', 'dsdt']);
        const v = kind === 'dsdt' ? 't' : 'x';
        const n1 = r.int(3, 5), n2 = r.int(2, n1 - 1);
        const co3 = new Array(n1 + 1).fill(0);
        co3[0] = r.nonzero(-6, 9); co3[n1 - n2] = r.nonzero(-8, 8); co3[n1 - 1] = r.int(-9, 9); co3[n1] = r.int(-12, 12);
        const d = co3.slice(0, -1).map((k, i) => k * (n1 - i));
        const P = tex.poly(co3, v), D = tex.poly(d, v);
        const lhs = kind === 'fdash' ? "f'(x)" : kind === 'dsdt' ? '\\dfrac{ds}{dt}' : '\\dfrac{dy}{dx}';
        const prompt = {
          dydx: `Find $\\dfrac{dy}{dx}$ when $y = ${P}$.`,
          fdash: `Given that $f(x) = ${P}$, find $f'(x)$.`,
          wrt: `Differentiate $${P}$ with respect to $x$.`,
          dsdt: `Given that $s = ${P}$, find $\\dfrac{ds}{dt}$.`
        }[kind];
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'expr', value: plain.poly(d, v), vars: [v]},
          hint: 'Differentiate term by term: bring each power down in front and take one off the power. A constant on its own disappears.',
          solution: [`For example, $${tex.term(co3[0], v, n1)}$ becomes $${tex.term(d[0], v, n1 - 1)}$: the power $${n1}$ multiplies the coefficient, and the new power is $${n1 - 1}$.`,
            ...(co3[n1] ? [`The constant $${tex.num(co3[n1])}$ has gradient $0$.`] : []),
            `${kind === 'wrt' ? 'The derivative is $' : `$${lhs} = `}${D}$`]
        };
      }
    },
    {
      // Gradient (or second derivative) of a cubic at a point
      id: 'g-gradient', level: 1,
      make(r) {
        const a = r.nonzero(-2, 3), b = r.int(-6, 6), c = r.int(-9, 9), d = r.int(-5, 5), k = r.nonzero(-3, 3);
        const kind = r.pick(['grad', 'grad', 'fdash', 'fdd']);
        const P = tex.poly([a, b, c, d]), K = tex.num(k);
        const f1 = 3 * a * k * k + 2 * b * k + c, f2 = 6 * a * k + 2 * b;
        const d1 = tex.poly([3 * a, 2 * b, c]), d2 = tex.poly([6 * a, 2 * b]);
        const sub1 = joinTerms([[3 * a, `(${K})^2`], [2 * b, `(${K})`], [c, '']]), sub2 = joinTerms([[6 * a, `(${K})`], [2 * b, '']]);
        if (kind === 'fdd') {
          return {
            level: 1, calc: false,
            prompt: `Given that $f(x) = ${P}$, find the value of $f''(${K})$.`,
            answer: {type: 'number', value: f2},
            hint: "Differentiate twice to get $f''(x)$, then substitute.",
            solution: [`$f'(x) = ${d1}$`, `$f''(x) = ${d2}$`, `$f''(${K}) = ${sub2} = ${tex.num(f2)}$`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: kind === 'grad' ? `Find the gradient of the curve $y = ${P}$ at the point where $x = ${K}$.` : `Given that $f(x) = ${P}$, find the value of $f'(${K})$.`,
          answer: {type: 'number', value: f1},
          hint: 'Differentiate first, then substitute the value of $x$, in brackets if it is negative.',
          solution: [`$${kind === 'grad' ? '\\dfrac{dy}{dx}' : "f'(x)"} = ${d1}$`, `At $x = ${K}$: $${sub1} = ${tex.num(f1)}$`]
        };
      }
    },
    {
      // Roots and fractions rewritten as powers, then differentiated (formula, or gradient at x = 4)
      id: 'g-rational', level: 2,
      make(r) {
        const forms = r.shuffle(RFORMS).slice(0, 2);
        const terms = [];
        if (r.chance(0.6)) { const n = r.pick([2, 3]); terms.push({c: r.nonzero(-5, 5), e: [n, 1], show: null}); }
        forms.forEach(f => terms.push({c: r.sign() * f.m * r.int(1, f.m === 1 ? 8 : 4), e: f.e, show: f.show}));
        const yTex = terms.map((t, i) => (t.show ? `${t.c < 0 ? (i ? ' - ' : '-') : i ? ' + ' : ''}${t.show(Math.abs(t.c))}` : tex.term(t.c, 'x', t.e[0]))).join('');
        const powTex = terms.map((t, i) => mono(t.c, 1, powX(t.e), i === 0)).join('');
        const der = terms.map(t => ({num: t.c * t.e[0] / t.e[1], e: [t.e[0] - t.e[1], t.e[1]]}));
        const derPow = der.map((t, i) => mono(t.num, 1, powX(t.e), i === 0)).join('');
        const derNice = der.map((t, i) => nice(t.num, t.e, i === 0)).join('');
        const value = der.map((t, i) => pTerm(t.num, t.e, i)).join('');
        const canGrad = !forms.some(f => f.e[1] === 3 || f.e[0] === -3);
        if (canGrad && r.chance(0.4)) {
          const g = der.reduce((s, t) => s + t.num * 4 ** (t.e[0] / t.e[1]), 0);
          const [gn, gd] = simplify(roundTo(g * 256, 6), 256);
          const each = der.map((t, i) => mono(roundTo(t.num * 4 ** (t.e[0] / t.e[1]) * 256, 6), 256, '', i === 0)).join('');
          return {
            level: 2, calc: false,
            prompt: `Find the gradient of the curve $y = ${yTex}$ at the point where $x = 4$.`,
            answer: gd === 1 ? {type: 'number', value: gn} : {type: 'number', value: gn / gd, exact: plain.frac(gn, gd)},
            hint: 'Write every term as a power of $x$, differentiate, then substitute $x = 4$. Remember $\\sqrt{4} = 2$.',
            solution: [`$y = ${powTex}$`, `$\\dfrac{dy}{dx} = ${derPow} = ${derNice}$`, `At $x = 4$: $\\dfrac{dy}{dx} = ${each} = ${tex.frac(gn, gd)}$`]
          };
        }
        const kind = r.pick(['dydx', 'fdash', 'wrt']);
        return {
          level: 2, calc: false,
          prompt: {dydx: `Find $\\dfrac{dy}{dx}$ when $y = ${yTex}$.`, fdash: `Given that $f(x) = ${yTex}$, find $f'(x)$.`, wrt: `Differentiate $${yTex}$ with respect to $x$.`}[kind],
          answer: {type: 'expr', value, vars: ['x']},
          hint: 'Write every term as a power of $x$ first ($\\sqrt{x} = x^{\\frac{1}{2}}$, $\\sqrt[3]{x} = x^{\\frac{1}{3}}$, $\\frac{1}{x^2} = x^{-2}$), then bring each power down and take one off.',
          solution: [`As powers of $x$: $${powTex}$`, `Differentiate each term: $${derPow}$`, `$${kind === 'fdash' ? "f'(x)" : '\\dfrac{dy}{dx}'} = ${derNice}$`]
        };
      }
    },
    {
      // Chain rule for k(px + q)^n with n whole, negative or a half
      id: 'g-chain', level: 2,
      make(r) {
        const [n0, n1] = r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [-1, 1], [-2, 1], [1, 2], [-1, 2], [3, 2]]);
        const p = r.pick([2, 3, 4, 5, -2, -3, 1]);
        let q = r.nonzero(-7, 7), k = r.pick([1, 1, 2, 3]);
        if (n1 === 2 && p < 0 && q < 0) q = -q;                       // a root of something that can be positive
        while (Math.abs(p) > 1 && q % p === 0) q += q > 0 ? 1 : -1;    // no common factor inside the bracket
        if (n1 === 2 && (k * p) % 2 !== 0) k *= 2;
        const flip = p < 0 && q > 0 && r.chance(0.6);
        const inner = flip ? `${q} - ${Math.abs(p) === 1 ? '' : Math.abs(p)}x` : tex.poly([p, q]);
        const K = k === 1 ? '' : `${k}`;
        const y = n1 === 1 && n0 > 0 ? `${K}(${inner})^{${n0}}`
          : n0 === -1 && n1 === 1 ? `\\dfrac{${k}}{${inner}}`
            : n0 === -2 ? `\\dfrac{${k}}{(${inner})^{2}}`
              : n0 === 1 ? `${K}\\sqrt{${inner}}`
                : n0 === -1 ? `\\dfrac{${k}}{\\sqrt{${inner}}}` : `${K}(${inner})^{\\frac{3}{2}}`;
        const isPower = (n1 === 1 && n0 > 0) || (n0 === 3 && n1 === 2);
        const ne = [n0 - n1, n1];
        const body = ne[0] === 1 && ne[1] === 1 ? `(${inner})` : `(${inner})^{${expTex(ne)}}`;
        const D = (k * n0 * p) / n1;
        const outer = mono(k * n0, n1, body, true);
        const niceDen = ne[1] === 1 && ne[0] < 0 ? (ne[0] === -1 ? inner : `(${inner})^{${-ne[0]}}`) : ne[0] === -1 && ne[1] === 2 ? `\\sqrt{${inner}}` : null;
        const kind = r.pick(['dydx', 'fdash', 'wrt']);
        return {
          level: 2, calc: false,
          prompt: {dydx: `Find $\\dfrac{dy}{dx}$ when $y = ${y}$.`, fdash: `Given that $f(x) = ${y}$, find $f'(x)$.`, wrt: `Differentiate $${y}$ with respect to $x$.`}[kind],
          answer: {type: 'expr', value: `${D < 0 ? '-' : ''}${Math.abs(D) === 1 ? '' : Math.abs(D)}(${plain.poly([p, q])})${ne[0] === 1 && ne[1] === 1 ? '' : `^${pExp(ne)}`}`, vars: ['x']},
          hint: `Use the chain rule: differentiate the outside as if the bracket were one letter, then multiply by the derivative of $${inner}$.`,
          solution: [
            ...(isPower ? [] : [`Write it as a power: $${K}(${inner})^{${expTex([n0, n1])}}$.`]),
            `Outside: $${outer}$. Inside: $\\dfrac{d}{dx}(${inner}) = ${tex.num(p)}$.`,
            `$${outer} \\times ${par(p)} = ${mono(D, 1, body, true)}${niceDen ? ` = ${D < 0 ? '-' : ''}\\dfrac{${Math.abs(D)}}{${niceDen}}` : ''}$`]
        };
      }
    },
    {
      // Equation of a tangent or a normal at a point
      id: 'g-tangent', level: 2,
      make(r) {
        const cubic = r.chance(0.35);
        let a, b, c, x0, m;
        do {
          a = cubic ? 1 : r.pick([1, 1, 2, -1, 3]); b = r.int(-6, 6); c = r.int(-8, 8);
          x0 = cubic ? r.pick([-2, -1, 1, 2]) : r.nonzero(-3, 4);
          m = cubic ? 3 * x0 * x0 + b : 2 * a * x0 + b;
        } while (m === 0);
        const y0 = cubic ? x0 ** 3 + b * x0 + c : a * x0 * x0 + b * x0 + c;
        const normal = r.chance(0.5), given = r.chance(0.35);
        const [sn, sd] = normal ? simplify(-1, m) : [m, 1];
        const [cn, cd] = simplify(y0 * sd - sn * x0, sd);
        const X = tex.num(x0);
        const P = cubic ? tex.poly([1, 0, b, c]) : tex.poly([a, b, c]);
        const dTex = cubic ? tex.poly([3, 0, b]) : tex.poly([2 * a, b]);
        const subY = cubic ? joinTerms([[1, `(${X})^3`], [b, `(${X})`], [c, '']]) : joinTerms([[a, `(${X})^2`], [b, `(${X})`], [c, '']]);
        const subM = cubic ? joinTerms([[3, `(${X})^2`], [b, '']]) : joinTerms([[2 * a, `(${X})`], [b, '']]);
        const word = normal ? 'normal' : 'tangent';
        return {
          level: 2, calc: false,
          prompt: `Find the equation of the ${word} to the curve $y = ${P}$ at the point ${given ? `$${pt(x0, y0)}$` : `where $x = ${X}$`}. Give your answer in the form $y = mx + c$.`,
          answer: {type: 'expr', value: `${sd === 1 ? (sn === 1 ? '' : sn === -1 ? '-' : sn) : sn < 0 ? '-' : ''}x${sd === 1 ? '' : `/${sd}`}${cn === 0 ? '' : `${cn < 0 ? '-' : '+'}${Math.abs(cn)}${cd === 1 ? '' : `/${cd}`}`}`, vars: ['x']},
          hint: normal ? 'Find the tangent’s gradient at the point first. The normal is perpendicular to it, so its gradient is $-\\frac{1}{m}$.'
            : 'You need a point and a gradient: the gradient is the value of $\\dfrac{dy}{dx}$ at the point.',
          solution: [
            ...(given ? [] : [`When $x = ${X}$: $y = ${subY} = ${tex.num(y0)}$, so the point is $${pt(x0, y0)}$.`]),
            `$\\dfrac{dy}{dx} = ${dTex}$, so the tangent’s gradient is $${subM} = ${tex.num(m)}$.`,
            ...(normal ? [`The normal is perpendicular to the tangent, so its gradient is $${tex.frac(-1, m)}$.`] : []),
            `$${minus('y', y0)} = ${slopeCoef(sn, sd)}(${minus('x', x0)})$`,
            `$y = ${lineTex(sn, sd, cn, cd)}$`]
        };
      }
    },
    {
      // Coordinates of the maximum or minimum point of a cubic, with the second-derivative test
      id: 'g-stationary', level: 3,
      make(r) {
        const s = r.chance(0.7) ? 1 : -1;
        const p = r.int(-3, 2), q = p + r.int(1, 3), d = r.int(-6, 8);
        const co3 = [2 * s, -3 * s * (p + q), 6 * s * p * q, d];
        const f = x => co3[0] * x ** 3 + co3[1] * x * x + co3[2] * x + d;
        const ask = r.pick(['max', 'min']);
        const X = ask === 'max' ? (s === 1 ? p : q) : (s === 1 ? q : p);
        const Y = f(X), d2 = 12 * s * X - 6 * s * (p + q);
        const P = tex.poly(co3), XT = tex.num(X);
        const factored = `${s === 1 ? '6' : '-6'}${p === 0 ? `x${fac(q)}` : q === 0 ? `x${fac(p)}` : `${fac(p)}${fac(q)}`}`;
        const name = ask === 'max' ? 'maximum' : 'minimum';
        const prompt = r.pick([`Find the coordinates of the ${name} point on the curve $y = ${P}$.`,
          `The curve $y = ${P}$ has one maximum point and one minimum point. Find the coordinates of the ${name} point.`]);
        return {
          level: 3, calc: false, prompt,
          answer: {type: 'point', value: [X, Y]},
          hint: `Solve $\\dfrac{dy}{dx} = 0$, then use the sign of $\\dfrac{d^2y}{dx^2}$ to decide which stationary point is the ${name}.`,
          solution: [`$\\dfrac{dy}{dx} = ${tex.poly(co3.slice(0, 3).map((k, i) => k * (3 - i)))} = ${factored}$`,
            `$\\dfrac{dy}{dx} = 0$ when $x = ${tex.num(p)}$ or $x = ${tex.num(q)}$.`,
            `$\\dfrac{d^2y}{dx^2} = ${tex.poly([12 * s, -6 * s * (p + q)])}$. At $x = ${XT}$ it is $${joinTerms([[12 * s, `(${XT})`], [-6 * s * (p + q), '']])} = ${tex.num(d2)}$, ${d2 < 0 ? 'negative, so this is a maximum' : 'positive, so this is a minimum'}.`,
            `$y = ${joinTerms([[co3[0], `(${XT})^3`], [co3[1], `(${XT})^2`], [co3[2], `(${XT})`], [d, '']])} = ${tex.num(Y)}$, so the ${name} point is $${pt(X, Y)}$.`]
        };
      }
    },
    {
      // Connected rates of change: squares, cubes, circles and spheres
      id: 'g-rates', level: 3,
      make(r) {
        const kind = r.pick(['square', 'cube', 'circle', 'circle', 'circleR', 'cubeR']);
        const k = r.pick([0.2, 0.3, 0.5, 1.5, 2, 0.4]);
        if (kind === 'square' || kind === 'cube') {
          const sq = kind === 'square', a = sq ? r.int(3, 12) : r.int(2, 10), u = r.pick(['cm', 'cm', 'mm']);
          const dd = sq ? 2 * a : 3 * a * a, ans = roundTo(dd * k, 6), Q = sq ? 'A' : 'V', un = `${u}${sq ? '²' : '³'}/s`;
          return {
            level: 3, calc: false,
            prompt: sq ? `The sides of a square are increasing at a rate of $${tex.num(k)}$ ${u} per second. Find the rate at which the area of the square is increasing when the length of a side is $${a}$ ${u}.`
              : `Each edge of a cube is increasing at a rate of $${tex.num(k)}$ ${u} per second. Find the rate at which the volume of the cube is increasing when the length of an edge is $${a}$ ${u}.`,
            answer: {type: 'number', value: ans, unit: un},
            hint: `Write the ${sq ? 'area' : 'volume'} in terms of the side $x$, differentiate, then use $\\dfrac{d${Q}}{dt} = \\dfrac{d${Q}}{dx} \\times \\dfrac{dx}{dt}$.`,
            solution: [`$${Q} = x^${sq ? 2 : 3}$, so $\\dfrac{d${Q}}{dx} = ${sq ? '2x' : '3x^2'} = ${dd}$ when $x = ${a}$.`,
              `$\\dfrac{d${Q}}{dt} = \\dfrac{d${Q}}{dx} \\times \\dfrac{dx}{dt} = ${dd} \\times ${tex.num(k)} = ${tex.num(ans)}$ ${un}`]
          };
        }
        if (kind === 'cubeR') {
          const a = r.int(2, 6), kk = r.pick([0.1, 0.2, 0.5, 0.25]), dd = 3 * a * a, K = roundTo(dd * kk, 6);
          return {
            level: 3, calc: false,
            prompt: `The volume of a cube is increasing at a rate of $${tex.num(K)}$ cm³ per second. Find the rate at which the length of each edge is increasing when the edges are $${a}$ cm long.`,
            answer: {type: 'number', value: kk, unit: 'cm/s'},
            hint: 'Use $V = x^3$. Then $\\dfrac{dx}{dt} = \\dfrac{dV}{dt} \\div \\dfrac{dV}{dx}$.',
            solution: [`$V = x^3$, so $\\dfrac{dV}{dx} = 3x^2 = ${dd}$ when $x = ${a}$.`, `$\\dfrac{dx}{dt} = \\dfrac{dV}{dt} \\div \\dfrac{dV}{dx} = \\dfrac{${tex.num(K)}}{${dd}} = ${tex.num(kk)}$ cm/s`]
          };
        }
        if (kind === 'circleR') {
          const a = r.int(2, 10), K = r.pick([5, 8, 10, 12, 15, 20, 24, 30]), v = K / (2 * Math.PI * a);
          return {
            level: 3, calc: true,
            prompt: `The area of a circle is increasing at a rate of $${K}$ cm² per second. Find the rate at which the radius is increasing when the radius is $${a}$ cm. Give your answer correct to 3 significant figures.`,
            answer: {type: 'number', value: v, sf: 3, unit: 'cm/s'},
            hint: 'Use $A = \\pi r^2$. Then $\\dfrac{dr}{dt} = \\dfrac{dA}{dt} \\div \\dfrac{dA}{dr}$.',
            solution: [`$\\dfrac{dA}{dr} = 2\\pi r = ${2 * a}\\pi$ when $r = ${a}$.`, `$\\dfrac{dr}{dt} = \\dfrac{dA}{dt} \\div \\dfrac{dA}{dr} = \\dfrac{${K}}{${2 * a}\\pi} = ${calc(v, v < 1 ? 5 : 3)}$`, `$\\dfrac{dr}{dt} \\approx ${shown3(v)}$ cm/s (3 s.f.)`]
          };
        }
        const a = r.int(3, 12), c2 = roundTo(2 * a * k, 6), v = c2 * Math.PI;
        const [intro, u] = r.pick([['The radius of a circle is increasing', 'cm'], ['A circular ripple spreads out on a pond. Its radius is increasing', 'cm'], ['Oil spills from a tanker and spreads in a circle. The radius of the circle is increasing', 'm']]);
        return {
          level: 3, calc: true,
          prompt: `${intro} at a rate of $${tex.num(k)}$ ${u} per second. Find the rate at which the area is increasing when the radius is $${a}$ ${u}. Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: v, sf: 3, unit: `${u}²/s`},
          hint: 'Use $A = \\pi r^2$ and $\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\times \\dfrac{dr}{dt}$.',
          solution: [`$A = \\pi r^2$, so $\\dfrac{dA}{dr} = 2\\pi r = ${2 * a}\\pi$ when $r = ${a}$.`, `$\\dfrac{dA}{dt} = ${2 * a}\\pi \\times ${tex.num(k)} = ${co(c2)}\\pi = ${calc(v)}$`, `$\\dfrac{dA}{dt} \\approx ${shown3(v)}$ ${u}²/s (3 s.f.)`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running curve y = x² with P(1, 1); stationary points on y = x³ − 3x + 1 at (−1, 3) and (1, −1).
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: FIG_HOOK,
        beats: [
          {say: 'A straight line has one gradient everywhere. A curve doesn’t: it gets steeper or flatter as you move along.',
            do: [{title: 'How steep is a curve?'}, {draw: curveBare}, {math: 'y = x^2', id: 'e'}]},
          {say: 'The gradient at a point is the gradient of the tangent there. Here, it’s minus three.',
            do: [{draw: {fn: 'a(2x-a)', params: {a: -1.5}, id: 'T', color: 'yellow'}}, {math: '\\text{gradient} = -3', id: 'g'}]},
          {say: 'Slide it along: flat at the bottom, gradient zero, then climbing, gradient three.',
            do: [{animate: {id: 'T', to: {params: {a: 0}}, dur: 1.5}}, {replace: 'g', math: '\\text{gradient} = 0', at: 1.3},
              {animate: {id: 'T', to: {params: {a: 1.5}}, dur: 1.5}, at: 2.4}, {replace: 'g', math: '\\text{gradient} = 3', at: 3.8}]},
          {say: 'Differentiation gives a formula for this gradient. For x squared, it’s two x: at one point five, that’s three.',
            do: [{math: '\\displaystyle \\;\\rule{0pt}{4.5ex}\\dfrac{dy}{dx} = 2x\\;\\rule[-2.5ex]{0pt}{0pt}', id: 'd'}, {box: 'd'}, {text: 'At $x = 1.5$: $2 \\times 1.5 = 3$ $\\checkmark$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Chords to tangents',
        layout: 'split',
        figure: FIG_CHORD,
        beats: [
          {say: 'Where does two x come from? Join P, one, one, to another point Q on the curve: a chord.',
            do: [{title: 'Chords close in on the tangent'}, {math: 'y = x^2', id: 'e'},
              {draw: [curveBare, {point: [1, 1], id: 'P', color: 'pink', label: '$P$', anchor: 'se'}, {point: [2, 4], id: 'Q', color: 'pink', label: '$Q$', anchor: 'w'}]},
              {draw: {fn: '(2+h)(x-1)+1', params: {h: 1}, id: 'C', color: 'green'}}]},
          {say: 'With Q at two, four, the chord rises three for one across: gradient three.',
            do: [{draw: [{seg: [[1, 1], [2, 1]], id: 'run', color: 'muted', dashed: true, label: '$1$', anchor: 's'},
              {seg: [[2, 1], [2, 4]], id: 'rise', color: 'muted', dashed: true, label: '$3$', anchor: 'e'}]}, {math: tabChord(1), id: 'tab'}]},
          {say: 'Now slide Q down the curve towards P.',
            do: [{fade: 'run'}, {fade: 'rise'}, {animate: {id: 'C', to: {params: {h: 0.5}}, dur: 1.4}}, {animate: {id: 'Q', to: {point: [1.5, 2.25]}, dur: 1.4}}]},
          {say: 'At one point five, the gradient is two point five; at one point one, two point one.',
            do: [{replace: 'tab', math: tabChord(2)}, {animate: {id: 'C', to: {params: {h: 0.1}}, dur: 1.4}, at: 1.8},
              {animate: {id: 'Q', to: {point: [1.1, 1.21]}, dur: 1.4}, at: 1.8}, {replace: 'tab', math: tabChord(3), at: 3.2}]},
          {say: 'At one point zero one, it’s two point zero one: closing in on two.',
            do: [{animate: {id: 'C', to: {params: {h: 0.01}}, dur: 1}}, {animate: {id: 'Q', to: {point: [1.01, 1.0201]}, dur: 1}}, {replace: 'tab', math: tabChord(4)}]},
          {say: 'With Q at one plus h, the chord’s gradient simplifies to two plus h.',
            do: [{math: '\\dfrac{(1 + h)^2 - 1}{h} = \\dfrac{2h + h^2}{h}', id: 'alg'}, {math: '= 2 + h', id: 'alg2'}]},
          {say: 'As h shrinks to zero, the chord becomes the tangent, gradient two. That limit is d y by d x.',
            do: [{animate: {id: 'C', to: {params: {h: 0}}, dur: 1.2}}, {fade: 'Q'}, {math: '\\displaystyle \\;\\rule{0pt}{4.5ex}\\dfrac{dy}{dx} = 2 \\text{ at } P\\;\\rule[-2.5ex]{0pt}{0pt}', id: 'lim'}, {box: 'lim'}]}
        ]
      },
      {
        chapter: 'The power rule',
        layout: 'board',
        beats: [
          {say: 'Doing this for every power gives one rule: bring the power down in front, then take one off.',
            do: [{title: 'The power rule'}, {math: 'y = x^n \\quad\\Rightarrow\\quad \\dfrac{dy}{dx} = nx^{n-1}', id: 'rule'}, {box: 'rule'}]},
          {say: 'x squared gives two x, as the chords showed. Four x cubed gives twelve x squared.',
            do: [{math: 'x^2 \\to 2x', id: 'p1', note: 'as the chords showed'}, {math: '4x^3 \\to 3 \\times 4x^2 = 12x^2', id: 'p2'}]},
          {say: 'Differentiate term by term. A constant has gradient zero, so it disappears.',
            do: [{math: 'y = 4x^3 - 5x + 7', id: 's1'}, {math: '\\dfrac{dy}{dx} = 12x^2 - 5', id: 's2', note: 'the $7$ has gradient $0$'}]},
          {say: 'Write roots and fractions as powers of x first. Then the same rule works.',
            do: [{clear: 'board'}, {math: '\\sqrt{x} = x^{\\frac{1}{2}} \\qquad \\dfrac{6}{x^2} = 6x^{-2}', id: 'r1'}]},
          {say: 'Root x gives a half x to the minus a half. Six x to the minus two gives minus twelve x to the minus three, not the minus one.',
            do: [{math: 'x^{\\frac{1}{2}} \\to \\tfrac{1}{2}x^{-\\frac{1}{2}}', id: 'r2'}, {math: '6x^{-2} \\to -12x^{-3}', id: 'r3', note: 'not $x^{-1}$: $-2 - 1 = -3$'}]},
          {say: 'Differentiate again for the second derivative, d two y by d x squared: here, twenty four x.',
            do: [{math: "\\dfrac{d^2y}{dx^2} = \\dfrac{d}{dx}\\left(12x^2 - 5\\right) = 24x", id: 'sd', note: "also written $f''(x)$"}]}
        ]
      },
      {
        chapter: 'The chain rule',
        layout: 'board',
        beats: [
          {say: 'Now a bracket to a power: three x minus one, to the fifth. It has an outside and an inside.',
            do: [{title: 'The chain rule'}, {math: 'y = (\\cpink{3x - 1})^{\\cblue{5}}', id: 'c0'},
              {math: '\\text{outside: } \\cblue{(\\ldots)^5} \\qquad \\text{inside: } \\cpink{3x - 1}', id: 'c1'}]},
          {say: 'Differentiate the outside as if the bracket were one letter. Then multiply by the inside’s derivative, three.',
            do: [{math: '\\dfrac{dy}{dx} = \\cblue{5(3x - 1)^4} \\times \\cpink{3}', id: 'c2', note: 'outside $\\times$ inside'}]},
          {say: 'That gives fifteen, times three x minus one, to the fourth.',
            do: [{math: '= 15(3x - 1)^4', id: 'a'}, {box: 'a'}]},
          {say: 'Don’t stop after the outside. Test: two x, squared, is four x squared, gradient eight x. Outside only gives four x.',
            do: [{math: '5(3x - 1)^4', id: 'w', note: 'wrong: missing $\\times 3$'}, {strike: 'w'}, {math: '(2x)^2 = 4x^2 \\to 8x', id: 'ck', note: 'outside only gives $4x$'}]},
          {say: 'Roots work the same way, with the power a half.',
            do: [{clear: 'board'}, {math: 'y = \\sqrt{2x^3 + 5} = (2x^3 + 5)^{\\frac{1}{2}}', id: 'q0'}]},
          {say: 'Outside, then times the inside, six x squared. It tidies to three x squared over the root.',
            do: [{math: '\\dfrac{dy}{dx} = \\tfrac{1}{2}(2x^3 + 5)^{-\\frac{1}{2}} \\times 6x^2', id: 'q1'}, {math: '= \\dfrac{3x^2}{\\sqrt{2x^3 + 5}}', id: 'a2'}, {box: 'a2'}]}
        ]
      },
      {
        chapter: 'Tangents and normals',
        layout: 'split',
        figure: FIG_TN,
        beats: [
          {say: 'Back to P, one, one. The tangent’s gradient there is two.',
            do: [{title: 'Tangents and normals'},
              {draw: [curveX2, {point: [1, 1], id: 'P', color: 'pink', label: '$P$', anchor: 'n'}, {fn: '2x-1', id: 'tan', color: 'yellow', label: 'tangent'}]},
              {math: 'm = 2 \\times 1 = 2', id: 'm', note: 'from $\\frac{dy}{dx} = 2x$'}]},
          {say: 'Using y minus y one equals m, times x minus x one, the tangent is y equals two x minus one.',
            do: [{math: 'y - 1 = 2(x - 1)', id: 't1'}, {math: 'y = 2x - 1', id: 't'}, {box: 't'}]},
          {say: 'The normal passes through P at right angles to the tangent. Its gradient is minus a half.',
            do: [{draw: [{fn: '-0.5x+1.5', id: 'nor', color: 'orange', label: 'normal', labelAt: -1}, {angle: [[1.4, 1.8], [1, 1], [1.8, 0.6]], right: true, color: 'muted'}]},
              {math: 'm_{\\text{normal}} = -\\dfrac{1}{2}', id: 'mn'}]},
          {say: 'Perpendicular gradients multiply to minus one. So the normal is y equals minus a half x, plus three halves.',
            do: [{math: '2 \\times \\left(-\\tfrac{1}{2}\\right) = -1', id: 'pp'}, {math: 'y = -\\tfrac{1}{2}x + \\tfrac{3}{2}', id: 'n'}, {box: 'n'}]},
          {say: 'Your turn. Find the gradient of the normal to y equals x squared where x equals three.',
            do: [{clear: 'board'}, {math: 'y = x^2 \\quad\\text{at}\\quad x = 3', id: 'tq'},
              {try: 'Find the gradient of the normal to $y = x^2$ at the point where $x = 3$.', seconds: 7}]},
          {say: 'The tangent’s gradient is two times three, six. So the normal’s gradient is minus one sixth.',
            do: [{answer: '$\\dfrac{dy}{dx} = 2 \\times 3 = 6$, so the normal has gradient $-\\dfrac{1}{6}$.'}]}
        ]
      },
      {
        chapter: 'Stationary points',
        layout: 'split',
        figure: FIG_SP,
        beats: [
          {say: 'Where a curve turns, its tangent is flat. These are stationary points: d y by d x is zero.',
            do: [{title: 'Stationary points'}, {draw: {fn: 'x^3-3x+1', id: 'cv', color: 'blue'}},
              {draw: [{seg: [[-1.8, 3], [-0.2, 3]], color: 'yellow'}, {seg: [[0.2, -1], [1.8, -1]], color: 'yellow'}]},
              {math: '\\dfrac{dy}{dx} = 0', id: 'z', note: 'flat tangent'}]},
          {say: 'For y equals x cubed minus three x plus one, d y by d x is three x squared minus three.',
            do: [{math: 'y = x^3 - 3x + 1', id: 'y'}, {math: '\\dfrac{dy}{dx} = 3x^2 - 3', id: 'dy'}]},
          {say: 'Set it to zero: x is one or minus one, giving the points minus one, three, and one, minus one.',
            do: [{math: '3x^2 - 3 = 0 \\quad\\Rightarrow\\quad x = \\pm 1', id: 'x'},
              {draw: [{point: [-1, 3], id: 'mx', color: 'pink', label: '$(-1, 3)$', anchor: 'n'}, {point: [1, -1], id: 'mn', color: 'pink', label: '$(1, -1)$', anchor: 's'}]}]},
          {say: 'To find their nature, differentiate again: six x.',
            do: [{clear: 'board'}, {math: '\\dfrac{d^2y}{dx^2} = 6x', id: 'd2'}]},
          {say: 'At minus one, it’s negative: the gradient goes from uphill to downhill. A maximum.',
            do: [{math: 'x = -1:\\ \\ -6 < 0', id: 'c1', note: 'maximum'}, {highlight: 'mx'}]},
          {say: 'At one, it’s positive: from downhill to uphill. A minimum.',
            do: [{math: 'x = 1:\\ \\ 6 > 0', id: 'c2', note: 'minimum'}, {highlight: 'mn'}]},
          {say: 'In between, d y by d x is negative: the curve is decreasing for x between minus one and one.',
            do: [{draw: {fn: 'x^3-3x+1', domain: [-1, 1], id: 'dec', color: 'pink'}}, {math: '-1 < x < 1', id: 'dc', note: 'decreasing: $\\frac{dy}{dx} < 0$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-4, 4, -4, 4], equal: true},
        beats: [
          {say: 'Exam style. A circle’s radius grows at nought point three centimetres per second. How fast is the area growing when the radius is seven?',
            do: [{title: 'Exam-style: connected rates'}, {text: 'The radius grows at $0.3$ cm/s. Find the rate of increase of the area when $r = 7$ cm.'},
              {draw: [{circle: [[0, 0], 2.2], id: 'circ', color: 'blue', fill: true}, {seg: [[0, 0], [2.2, 0]], id: 'rad', color: 'yellow', label: '$r$', anchor: 'n'},
                {label: [0, -1.1], text: '$A = \\pi r^2$'}, {label: [0, -3.7], text: '$\\text{(not to scale)}$'}]}]},
          {say: 'The chain rule links the rates: d A by d t equals d A by d r, times d r by d t.',
            do: [{math: '\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\times \\dfrac{dr}{dt}', id: 'ch'},
              {animate: {id: 'circ', to: {r: 3.2}, dur: 2.4}}, {animate: {id: 'rad', to: {seg: [[0, 0], [3.2, 0]]}, dur: 2.4}}]},
          {say: 'Area is pi r squared, so d A by d r is two pi r: fourteen pi when r is seven.',
            do: [{math: 'A = \\pi r^2:\\quad \\dfrac{dA}{dr} = 2\\pi r = 14\\pi', id: 'dr'}]},
          {say: 'Times nought point three: four point two pi, about thirteen point two square centimetres per second.',
            do: [{math: '\\dfrac{dA}{dt} = 14\\pi \\times 0.3 = 4.2\\pi', id: 'rt'}, {math: '\\approx 13.2 \\text{ cm}^2\\text{/s}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: FIG_TN,
        beats: [
          {say: 'To recap. Write each term as a power of x, bring the power down, take one off. For a bracket, times the inside’s derivative.',
            do: [{title: 'Recap'}, {list: ['Powers: power down, take one off', 'Brackets: times the inside’s derivative']},
              {draw: [curveX2, {point: [1, 1], color: 'pink'}, {fn: '2x-1', color: 'yellow', label: 'tangent'}, {fn: '-0.5x+1.5', color: 'orange', label: 'normal'}]}]},
          {say: 'The derivative is the tangent’s gradient; the normal’s is minus one over it. At stationary points it’s zero, and the second derivative decides max or min.',
            do: [{list: ['Tangent: $m = dy/dx$; normal: $-1/m$', 'Stationary: $dy/dx = 0$; second derivative decides']}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
