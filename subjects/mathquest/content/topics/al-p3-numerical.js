// Numerical solution of equations (9709 Paper 3, 3.6): locating a root by a change of sign and by sketching
// graphs; the notation x_{n+1} = F(x_n) for a sequence of approximations; how an iterative formula relates to
// the equation it solves (at the limit α = F(α)); iterating to a stated accuracy and proving it with a sign
// change; recognising that an iteration may fail to converge. The convergence condition |F'(α)| < 1 and the
// Newton–Raphson method are not in the syllabus and are deliberately left out.
import {tex, roundTo, sigfig} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** x to d decimal places, as a string with trailing zeros kept: fix(2.1, 2) → '2.10'. */
const fix = (x, d) => roundTo(x, d).toFixed(d);
/** An iterate as it is written down: 4 decimal places. */
const d4 = x => fix(x, 4);
/** A calculator display, truncated: 2.15443… */
const calc = (x, d = 5) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
/** A value of f for a sign check, to 3 significant figures. */
const s3 = x => tex.num(sigfig(x, 3));
/** "$x_2 = 2.0801$, $x_3 = 2.0924$, …" for the iterates after the first. */
const iterList = (xs, v = 'x') => xs.slice(1).map((x, i) => `$${v}_{${i + 2}} = ${d4(x)}$`).join(', ');

/**
 * Iterate F from x1 until two successive iterates, written to 4 d.p., round to the same value at 2 d.p.
 * Returns every iterate (x1 first), or null if that takes more than maxN steps or the values blow up.
 */
function settle(F, x1, maxN = 8) {
  const xs = [x1];
  for (let i = 0; i < maxN; i++) {
    const x = F(xs[xs.length - 1]);
    if (!Number.isFinite(x) || Math.abs(x) > 1e6) return null;
    xs.push(x);
    const k = xs.length;
    if (k >= 3 && fix(roundTo(xs[k - 1], 4), 2) === fix(roundTo(xs[k - 2], 4), 2)) return xs;
  }
  return null;
}
/** The limit of the iteration, found by brute force. */
function limit(F, x1) {
  let x = x1;
  for (let i = 0; i < 400; i++) x = F(x);
  return x;
}
/**
 * A root question that is fair at 2 d.p.: the iteration settles within 8 steps, the settled value is the true
 * rounded root, the root is at least 0.0015 from a rounding boundary, and the answer does not end in 0.
 */
function good(F, x1) {
  const xs = settle(F, x1);
  if (!xs) return null;
  const a = limit(F, x1);
  if (!Number.isFinite(a) || Math.abs(F(a) - a) > 1e-9) return null;
  const s = a * 100, frac = s - Math.floor(s);
  if (Math.abs(frac - 0.5) < 0.15) return null;
  const ans = fix(a, 2);
  if (ans !== fix(roundTo(xs[xs.length - 1], 4), 2) || ans.endsWith('0')) return null;
  return {xs, a, ans, lo: roundTo(Number(ans) - 0.005, 3), hi: roundTo(Number(ans) + 0.005, 3)};
}
/** "$x_4$ and $x_5$ both round to $1.88$." */
const agreeLine = (xs, ans, v = 'x') => `$${v}_{${xs.length - 1}}$ and $${v}_{${xs.length}}$ both round to $${ans}$.`;
/** The sign-check line for g at the ends of the rounding interval. */
const checkLine = (g, G, lo, hi) => `Check: $${G}(${lo}) = ${s3(g(lo))}$ and $${G}(${hi}) = ${s3(g(hi))}$ have opposite signs, so $${lo} < \\alpha < ${hi}$`;

/** 2π/k as TeX, simplified: 8 → π/4, 9 → 2π/9, 10 → π/5, 12 → π/6. */
const twoPiOver = k => (k % 2 === 0 ? `\\frac{\\pi}{${k / 2}}` : `\\frac{2\\pi}{${k}}`);

/**
 * A circle (radius r, centre O) with the chord AB subtending θ at O, AB at the top. `base` is the circle,
 * radii, angle mark and letters; `shade` is the minor segment, drawn as a filled polygon (arc + chord).
 */
function circleSegment(theta, r = 2) {
  const a = Math.PI / 2 + theta / 2, b = Math.PI / 2 - theta / 2;
  const P = t => [roundTo(r * Math.cos(t), 3), roundTo(r * Math.sin(t), 3)];
  const A = P(a), B = P(b), arc = [];
  for (let i = 0; i <= 32; i++) arc.push(P(b + ((a - b) * i) / 32));
  return {
    base: [
      {circle: [[0, 0], r], color: 'white'},
      {seg: [A, [0, 0]], color: 'blue'}, {seg: [[0, 0], B], color: 'blue'},
      {angle: [A, [0, 0], B], label: '$\\theta$', color: 'yellow'},
      {point: [0, 0], label: '$O$', anchor: 's', color: 'white'},
      {point: A, label: '$A$', anchor: 'nw', color: 'white'},
      {point: B, label: '$B$', anchor: 'ne', color: 'white'},
      {label: [roundTo(B[0] / 2, 3), roundTo(B[1] / 2, 3)], text: '$r$', anchor: 'se'}
    ],
    shade: [{poly: arc, color: 'pink', fill: true}]
  };
}
/** Practice-card figure of the segment. */
const segmentFigure = theta => {
  const c = circleSegment(theta);
  return {view: [-2.7, 2.7, -2.5, 2.75], equal: true, items: [...c.shade, ...c.base]};
};

/** Staircase/cobweb segments for x_{n+1} = F(x_n) from x1: up (or down) to the curve, across to y = x. */
function staircase(F, x1, steps, color = 'pink') {
  const r4 = v => roundTo(v, 4), out = [];
  let x = x1;
  for (let i = 0; i < steps; i++) {
    const y = F(x);
    out.push({seg: [[r4(x), r4(x)], [r4(x), r4(y)]], color}, {seg: [[r4(x), r4(y)], [r4(y), r4(y)]], color});
    x = y;
  }
  return out;
}

const F1 = x => Math.cbrt(2 * x + 5);        // the running example: x³ − 2x − 5 = 0, α = 2.0946
const ALPHA = 2.0946;
const theta10 = 1.6268;                        // θ = sin θ + π/5
const theta12 = 1.5224;                        // θ = sin θ + π/6

export default {
  id: 'al-p3-numerical',
  title: 'Numerical solution of equations',
  unit: 'al-p3',
  tier: 'pure3',
  requires: [],
  syllabus: {'9709': ['3.6']},
  summary: 'Locate a root with a change of sign, home in on it with an iterative formula, and prove the accuracy of your answer.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Most equations that come out of real problems, like $x^3 - 2x - 5 = 0$ or $\\theta = \\sin\\theta + \\frac{\\pi}{5}$, have no formula for their solutions. Calculators and engineers solve them numerically: find roughly where the root is, then home in on it until it is as accurate as you need.',
    sections: [
      {
        title: 'Locating a root by a change of sign',
        body: [
          'A **root** of $f(x) = 0$ is where the graph of $y = f(x)$ meets the $x$-axis. If $f$ is **continuous** (its graph has no gaps or jumps) and $f(a)$ and $f(b)$ have opposite signs, the graph is below the axis at one end and above it at the other, so it must cross in between: there is a root $\\alpha$ with $a < \\alpha < b$.',
          'For $f(x) = x^3 - 2x - 5$: $f(2) = -1 < 0$ and $f(3) = 16 > 0$. A polynomial is continuous, so there is a root between $2$ and $3$.',
          'To find how many roots there are, sketch. Write the equation as "left side = right side" and sketch both sides: $\\ln x = 4 - x$ has exactly one root, because an increasing curve and a decreasing line can cross only once.'
        ],
        formula: 'f(a) < 0 < f(b) \\ \\Rightarrow\\ a < \\alpha < b',
        tip: 'In a "show that the root lies between…" answer, give both values of $f$ with their signs **and** say that $f$ is continuous. That is the whole argument.'
      },
      {
        title: 'What a sign change cannot tell you',
        body: [
          'The function must be continuous on the interval. $f(x) = \\dfrac{1}{x - 2}$ has $f(1) = -1$ and $f(3) = 1$, yet it has no root at all: its graph jumps across the asymptote $x = 2$ instead of crossing the axis.',
          'No sign change does not mean no root. $(x - 2)^2$ is positive at $x = 1$ and at $x = 3$, but it touches the axis at $x = 2$. An interval can also hide two roots whose sign changes cancel out.'
        ],
        tip: 'Sketch first, then calculate. The sketch tells you how many roots to expect and roughly where they are.'
      },
      {
        title: 'Fixed-point iteration',
        body: [
          'Rearrange $f(x) = 0$ into the form $x = F(x)$. For example, $x^3 - 2x - 5 = 0$ becomes $x^3 = 2x + 5$, so $x = \\sqrt[3]{2x + 5}$. This gives the **iterative formula** $x_{n+1} = F(x_n)$: put one estimate in, and the next one comes out.',
          'From a starting value $x_1$ (often taken from a sign change) the formula makes a **sequence of approximations** $x_1, x_2, x_3, \\ldots$ If it **converges** to $\\alpha$, then for large $n$ both $x_n$ and $x_{n+1}$ are as close to $\\alpha$ as you like, so $\\alpha = F(\\alpha)$. That is the rearranged equation, so $\\alpha$ is a root of $f(x) = 0$.',
          'Picture it with $y = x$ and $y = F(x)$, which meet where $x = F(x)$. Going up to the curve and across to the line turns each estimate into the next one, drawing a staircase (or a cobweb) that closes in on the meeting point.'
        ],
        formula: 'x_{n+1} = F(x_n)',
        tip: 'To find the equation an iteration is solving, replace both $x_{n+1}$ and $x_n$ by $x$ (or $\\alpha$) and tidy up.'
      },
      {
        title: 'Accuracy, and when iteration fails',
        body: [
          'Use the **Ans** key so each value keeps full calculator accuracy, and write each iterate to 4 decimal places. Stop when two successive iterates agree to the accuracy you need: $2.0942$ and $2.0945$ both round to $2.09$.',
          'To prove that $\\alpha = 2.09$ to 2 d.p., test the ends of the rounding interval: $f(2.085) < 0$ and $f(2.095) > 0$, so $2.085 < \\alpha < 2.095$.',
          'Not every rearrangement works. $x_{n+1} = \\dfrac{x_n^3 - 5}{2}$ with $x_1 = 2$ gives $1.5, -0.8125, -2.7682, \\ldots$, running away from the root. The root is still there: choose a different rearrangement.'
        ],
        tip: 'If the equation contains $\\sin$, $\\cos$ or $\\tan$, your calculator must be in **radians**.'
      }
    ],
    keyFacts: [
      {label: 'Change of sign ($f$ continuous on $[a, b]$)', tex: 'f(a)\\,f(b) < 0 \\ \\Rightarrow\\ \\text{a root between } a \\text{ and } b'},
      {label: 'Iterative formula from a rearrangement $x = F(x)$', tex: 'x_{n+1} = F(x_n)'},
      {label: 'If the sequence converges to $\\alpha$', tex: '\\alpha = F(\\alpha)'},
      {label: 'Proving a root is $2.09$ to 2 d.p.', tex: 'f(2.085) \\text{ and } f(2.095) \\text{ have opposite signs}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Locating and counting roots',
      level: 1,
      question: 'Show that the equation $x^3 - 2x - 5 = 0$ has exactly one real root, and that it lies between $2$ and $3$.',
      steps: [
        {text: 'Count the roots with a sketch. Write the equation as "cubic = line": the roots are where $y = x^3$ and $y = 2x + 5$ meet.', tex: 'x^3 = 2x + 5'},
        {text: 'Sketching both shows a single crossing, to the right of the $y$-axis: to the left the cubic stays below the line. So there is exactly one real root.'},
        {text: 'Now locate it. Let $f(x) = x^3 - 2x - 5$ and work out $f$ at the two ends.', tex: 'f(2) = 8 - 4 - 5 = -1, \\quad f(3) = 27 - 6 - 5 = 16'},
        {text: 'The signs are different, and $f$ is a polynomial, so it is continuous. Its graph must cross the $x$-axis between $2$ and $3$.', tex: '2 < \\alpha < 3'}
      ],
      answer: 'Exactly one real root $\\alpha$, with $2 < \\alpha < 3$, because $f(2) = -1 < 0$, $f(3) = 16 > 0$ and $f$ is continuous.'
    },
    {
      title: 'Iterating to 2 decimal places',
      level: 2,
      question: 'Use the iterative formula $x_{n+1} = \\sqrt[3]{2x_n + 5}$ with $x_1 = 2$ to find the root of $x^3 - 2x - 5 = 0$ correct to 2 decimal places. Give the result of each iteration to 4 decimal places.',
      steps: [
        {text: 'First check that the formula fits the equation: put $x_{n+1} = x_n = x$ and cube both sides.', tex: 'x = \\sqrt[3]{2x + 5} \\ \\Rightarrow\\ x^3 = 2x + 5 \\ \\Rightarrow\\ x^3 - 2x - 5 = 0'},
        {text: 'Substitute $x_1 = 2$ to get $x_2$. Keep the full calculator value for the next step.', tex: 'x_2 = \\sqrt[3]{2(2) + 5} = \\sqrt[3]{9} = 2.0801'},
        {text: 'Feed each answer back in. On a calculator, type the formula with Ans in place of $x_n$ and press = again and again.', tex: 'x_3 = 2.0924, \\quad x_4 = 2.0942, \\quad x_5 = 2.0945'},
        {text: 'Successive iterates now agree to 2 decimal places, so the sequence has settled at $2.09$ to that accuracy.', tex: '\\alpha \\approx 2.09'},
        {text: 'Confirm with a sign change at the ends of the rounding interval: $f(2.085) = -0.106 < 0$ and $f(2.095) = 0.005 > 0$, so $2.085 < \\alpha < 2.095$.'}
      ],
      answer: '$\\alpha = 2.09$ (2 d.p.)'
    },
    {
      title: 'Exam-style: a segment of a circle',
      level: 3,
      question: 'A chord $AB$ of a circle with centre $O$ and radius $r$ makes angle $AOB = \\theta$ radians. The area of the minor segment cut off by $AB$ is one tenth of the area of the circle. (a) Show that $\\theta = \\sin\\theta + \\frac{\\pi}{5}$. (b) Verify by calculation that $\\theta$ lies between $1.5$ and $2$. (c) Use an iterative formula based on the equation in (a) to find $\\theta$ correct to 2 decimal places. Give the result of each iteration to 4 decimal places.',
      steps: [
        {text: '(a) The segment is the sector $OAB$ with the triangle $OAB$ taken away. Set its area equal to one tenth of $\\pi r^2$.', tex: '\\tfrac{1}{2}r^2\\theta - \\tfrac{1}{2}r^2\\sin\\theta = \\tfrac{1}{10}\\pi r^2'},
        {text: 'Divide every term by $\\frac{1}{2}r^2$ (it is not zero), then move $\\sin\\theta$ across.', tex: '\\theta - \\sin\\theta = \\tfrac{\\pi}{5} \\ \\Rightarrow\\ \\theta = \\sin\\theta + \\tfrac{\\pi}{5}'},
        {text: '(b) Let $g(\\theta) = \\theta - \\sin\\theta - \\frac{\\pi}{5}$, working in radians. It is continuous and changes sign, so the root is between $1.5$ and $2$.', tex: 'g(1.5) = -0.126 < 0, \\quad g(2) = 0.462 > 0'},
        {text: '(c) Use $\\theta_{n+1} = \\sin\\theta_n + \\frac{\\pi}{5}$, starting inside the interval, with the calculator in radians.', tex: '\\theta_1 = 1.6, \\quad \\theta_2 = 1.6279, \\quad \\theta_3 = 1.6267, \\quad \\theta_4 = 1.6268'},
        {text: '$\\theta_3$ and $\\theta_4$ agree to 2 d.p. Confirm with a sign change: $g(1.625) = -0.0018 < 0$ and $g(1.635) = 0.0087 > 0$.', tex: '\\theta = 1.63'}
      ],
      answer: '$\\theta = 1.63$ (2 d.p.)'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Trusting any sign change: "$f(x) = \\dfrac{1}{x - 2}$ has $f(1) = -1$ and $f(3) = 1$, so there is a root between $1$ and $3$."',
      right: 'Check that $f$ is continuous on the interval first. $\\dfrac{1}{x - 2}$ has an asymptote at $x = 2$, so this sign change proves nothing, and in fact $\\dfrac{1}{x - 2}$ is never $0$.',
      why: '"It must cross the axis" only works for a graph you can draw without lifting your pen. At a vertical asymptote the graph jumps from far below the axis to far above it without passing through $0$.'
    },
    {
      wrong: 'Thinking that a divergent iteration means there is no root: "$x_{n+1} = \\dfrac{x_n^3 - 5}{2}$ gives $2, 1.5, -0.8125, -2.7682, \\ldots$, so $x^3 - 2x - 5 = 0$ has no root near $2$."',
      right: 'The sign change $f(2) = -1$, $f(3) = 16$ still proves there is a root. This rearrangement simply cannot find it; use another one, such as $x_{n+1} = \\sqrt[3]{2x_n + 5}$.',
      why: 'Different rearrangements of the same equation share the same roots, but behave differently near them. Where $y = F(x)$ is steep as it crosses $y = x$, each step overshoots further and the values run away.'
    },
    {
      wrong: 'Using degrees in an iteration with trigonometry: for $x_{n+1} = 1 + \\frac{1}{2}\\cos x_n$ with $x_1 = 1$, writing $x_2 = 1.4999$.',
      right: 'Set the calculator to radians: $x_2 = 1 + \\frac{1}{2}\\cos 1 = 1 + \\frac{1}{2}(0.5403) = 1.2702$.',
      why: 'In these equations angles are in radians. $\\cos 1^\\circ = 0.99985$ is almost $1$, while $\\cos(1 \\text{ radian}) = 0.5403$, so every iterate comes out wrong.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The equation $x^3 - x - 7 = 0$ has exactly one real root. Find the integer $n$ such that the root lies between $n$ and $n + 1$.',
      answer: {type: 'number', value: 2},
      hint: 'Let $f(x) = x^3 - x - 7$. Substitute whole numbers in turn and look for the first change of sign.',
      solution: ['$f(1) = 1 - 1 - 7 = -7 < 0$', '$f(2) = 8 - 2 - 7 = -1 < 0$', '$f(3) = 27 - 3 - 7 = 17 > 0$', '$f$ is continuous and changes sign between $2$ and $3$, so $n = 2$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The equation $x^3 + 3x - 9 = 0$ is rearranged into the form $x = \\sqrt[3]{g(x)}$. Find $g(x)$.',
      answer: {type: 'expr', value: '9-3x', vars: ['x']},
      hint: 'Keep $x^3$ on its own on one side and move everything else to the other side. Then take the cube root.',
      solution: ['$x^3 + 3x - 9 = 0 \\Rightarrow x^3 = 9 - 3x$', '$x = \\sqrt[3]{9 - 3x}$, so $g(x) = 9 - 3x$.']
    },
    {
      id: 'q3', level: 1, calc: true,
      prompt: 'Use the iterative formula $x_{n+1} = \\sqrt[3]{4x_n + 2}$ with $x_1 = 2$ to find $x_2$. Give your answer correct to 4 decimal places.',
      answer: {type: 'number', value: Math.cbrt(10), dp: 4},
      hint: 'Replace $x_n$ by $x_1$ on the right-hand side: four times it, plus two, then the cube root.',
      solution: ['$x_2 = \\sqrt[3]{4(2) + 2} = \\sqrt[3]{10}$', '$= 2.15443\\ldots = 2.1544$ (4 d.p.)']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'By sketching the graphs of $y = \\ln x$ and $y = 4 - x$ on the same axes, find the number of roots of the equation $\\ln x = 4 - x$.',
      answer: {type: 'number', value: 1},
      hint: 'One graph is always going up and the other is always going down. How many times can they cross?',
      solution: ['$y = \\ln x$ is increasing for all $x > 0$, and $y = 4 - x$ is a straight line going down.', 'An increasing curve and a decreasing line cross at most once.', 'They do cross: at $x = 1$ the line is above the curve ($3 > 0$), and at $x = 4$ it is below ($0 < \\ln 4$).', 'So there is exactly $1$ root.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Which iterative formula is based on a rearrangement of the equation $x^3 - 4x - 2 = 0$?',
      answer: {type: 'mcq', choices: ['$x_{n+1} = \\sqrt[3]{4x_n + 2}$', '$x_{n+1} = \\sqrt[3]{4x_n - 2}$', '$x_{n+1} = \\dfrac{x_n^3 + 2}{4}$', '$x_{n+1} = \\sqrt[3]{2 - 4x_n}$'], correct: 0,
        why: {1: 'Moving the $-2$ to the other side makes it $+2$: $x^3 = 4x + 2$.',
          2: 'From $x^3 - 2 = 4x$ you get $x = \\dfrac{x^3 - 2}{4}$. The $-2$ keeps its sign because it stays on the same side as $x^3$.',
          3: 'Both terms changed sign. From $x^3 - 4x - 2 = 0$, the terms $-4x$ and $-2$ move across as $+4x$ and $+2$.'}},
      hint: 'Get $x^3$ on its own first. Or test each option: put $x_{n+1} = x_n = x$ and see whether you get back the equation.',
      solution: ['$x^3 - 4x - 2 = 0 \\Rightarrow x^3 = 4x + 2 \\Rightarrow x = \\sqrt[3]{4x + 2}$', 'So the formula is $x_{n+1} = \\sqrt[3]{4x_n + 2}$.']
    },
    {
      id: 'q6', level: 2, calc: true,
      prompt: 'The equation $x^3 - 3x - 1 = 0$ has a root $\\alpha$ between $1$ and $2$. Use the iterative formula $x_{n+1} = \\sqrt[3]{3x_n + 1}$ with $x_1 = 2$ to find $\\alpha$ correct to 2 decimal places. Give the result of each iteration to 4 decimal places.',
      answer: {type: 'number', value: 1.8793852, dp: 2},
      hint: 'Feed each answer back into the formula (use the Ans key), until two successive values round to the same number at 2 decimal places.',
      solution: ['$x_2 = \\sqrt[3]{7} = 1.9129$', '$x_3 = 1.8888$, $x_4 = 1.8821$, $x_5 = 1.8801$', '$x_4$ and $x_5$ both round to $1.88$.', 'Check: with $f(x) = x^3 - 3x - 1$, $f(1.875) = -0.0332$ and $f(1.885) = 0.0428$ have opposite signs, so $\\alpha = 1.88$ (2 d.p.).']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'For $f(x) = \\dfrac{1}{x - 2}$, $f(1) = -1$ and $f(3) = 1$. What can you conclude about the equation $f(x) = 0$ in the interval $1 < x < 3$?',
      answer: {type: 'mcq', choices: ['Nothing from the sign change alone, because $f$ is not continuous at $x = 2$', 'It has a root between $1$ and $3$', 'It has a root at $x = 2$', 'It has exactly two roots between $1$ and $3$'], correct: 0,
        why: {1: 'A sign change only proves a root for a continuous function. This graph jumps across an asymptote at $x = 2$; in fact $\\frac{1}{x - 2}$ is never $0$.',
          2: '$f(2)$ is not even defined: $x = 2$ makes the denominator zero.',
          3: 'For a continuous graph, opposite signs at the ends mean an odd number of crossings, never exactly two. And this graph is not continuous anyway.'}},
      hint: 'What does the graph of $y = \\dfrac{1}{x - 2}$ do at $x = 2$?',
      solution: ['$f$ has a vertical asymptote at $x = 2$, so it is not continuous on $1 < x < 3$.', 'The graph jumps from below the axis to above it without crossing it: $\\frac{1}{x - 2} = 0$ has no solution at all.', 'So this sign change tells you nothing.']
    },
    {
      id: 'q8', level: 2, calc: true,
      prompt: 'Use the iterative formula $x_{n+1} = \\ln(2x_n + 3)$ with $x_1 = 2$ to find $x_3$. Give your answer correct to 4 decimal places.',
      answer: {type: 'number', value: Math.log(2 * Math.log(7) + 3), dp: 4},
      hint: 'Find $x_2$ first, keep its full calculator value, and put it back into the formula.',
      solution: ['$x_2 = \\ln(2(2) + 3) = \\ln 7 = 1.94591\\ldots$', '$x_3 = \\ln(2 \\times 1.94591\\ldots + 3) = \\ln 6.89182\\ldots$', '$= 1.93033\\ldots = 1.9303$ (4 d.p.)']
    },
    {
      id: 'q9', level: 2, calc: true,
      prompt: 'Use the iterative formula $x_{n+1} = 1 + \\frac{1}{2}\\cos x_n$ with $x_1 = 1$. What is $x_2$, correct to 4 decimal places?',
      answer: {type: 'mcq', choices: ['$1.2702$', '$1.4999$', '$1.5403$', '$0.7702$'], correct: 0,
        why: {1: 'Your calculator was in degrees: $\\cos 1^\\circ = 0.99985$. Angles in these equations are in radians.',
          2: 'Only half of $\\cos x_n$ is added: $1 + \\frac{1}{2}(0.5403)$, not $1 + 0.5403$.',
          3: 'You halved $1 + \\cos 1$. Only $\\cos x_n$ is halved; the $1$ is added afterwards.'}},
      hint: 'Radians! Work out $\\cos 1$, halve it, then add $1$.',
      solution: ['$\\cos 1 = 0.54030\\ldots$ (in radians)', '$x_2 = 1 + \\frac{1}{2}(0.54030\\ldots) = 1.27015\\ldots = 1.2702$ (4 d.p.)']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'An iteration suggests that a root $\\alpha$ of $f(x) = 0$ is $1.379$ correct to 3 decimal places. To confirm this with a change of sign, which two values should you substitute into $f(x)$?',
      answer: {type: 'mcq', choices: ['$1.3785$ and $1.3795$', '$1.378$ and $1.380$', '$1.379$ and $1.380$', '$1.37$ and $1.38$'], correct: 0,
        why: {1: 'That interval is too wide: a root at $1.3782$ would pass this test, but it rounds to $1.378$.',
          2: 'A root between $1.379$ and $1.380$ could be $1.3797$, which rounds to $1.380$. Test the ends of the rounding interval instead.',
          3: 'That only shows the root is between $1.37$ and $1.38$, which is not enough for 3 decimal places.'}},
      hint: 'Which numbers round to $1.379$? Test the two ends of that interval.',
      solution: ['Numbers that round to $1.379$ (3 d.p.) satisfy $1.3785 \\le x < 1.3795$.', 'If $f(1.3785)$ and $f(1.3795)$ have opposite signs (and $f$ is continuous), the root lies in this interval, so $\\alpha = 1.379$ to 3 d.p.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The sequence defined by $x_{n+1} = \\dfrac{x_n}{2} + \\dfrac{3}{x_n}$, with $x_1 = 2$, converges to $\\alpha$. Find the exact value of $\\alpha$.',
      answer: {type: 'expr', value: 'sqrt(6)', vars: []},
      hint: 'In the limit, $x_{n+1}$ and $x_n$ are both $\\alpha$. Write that equation and solve it.',
      solution: ['$\\alpha = \\dfrac{\\alpha}{2} + \\dfrac{3}{\\alpha}$', '$\\dfrac{\\alpha}{2} = \\dfrac{3}{\\alpha} \\Rightarrow \\alpha^2 = 6$', 'Every iterate is positive ($x_2 = 2.5$, $x_3 = 2.45$), so $\\alpha = \\sqrt{6}$.']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'The curve $y = e^{-x}$ and the line $y = x - 1$ meet at the point where $x = \\alpha$. Show that $\\alpha = 1 + e^{-\\alpha}$, and use the iterative formula $x_{n+1} = 1 + e^{-x_n}$ with $x_1 = 1$ to find $\\alpha$ correct to 2 decimal places. Give the result of each iteration to 4 decimal places.',
      answer: {type: 'number', value: 1.2784645, dp: 2},
      hint: 'Where they meet, the two $y$ values are equal. For the iteration, expect the values to swing above and below the root: keep going until two in a row agree to 2 d.p.',
      solution: ['At the meeting point $e^{-\\alpha} = \\alpha - 1$, so $\\alpha = 1 + e^{-\\alpha}$.', '$x_2 = 1.3679$, $x_3 = 1.2546$, $x_4 = 1.2852$, $x_5 = 1.2766$, $x_6 = 1.2790$', 'The values swing either side of the root but settle; $x_5$ and $x_6$ both round to $1.28$.', 'Check: $x - 1 - e^{-x}$ is $-0.00443$ at $1.275$ and $0.00835$ at $1.285$, so $\\alpha = 1.28$ (2 d.p.).']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'The curves $y = e^x$ and $y = x + 5$ meet at a point with positive $x$-coordinate $\\alpha$. Verify by calculation that $\\alpha$ lies between $1$ and $2$. Show that $\\alpha = \\ln(\\alpha + 5)$, and use an iterative formula based on this equation to find $\\alpha$ correct to 2 decimal places. Give the result of each iteration to 4 decimal places.',
      answer: {type: 'number', value: 1.9368474, dp: 2},
      hint: 'Write the equation as $e^x - x - 5 = 0$ for the sign change. Take natural logs of both sides of $e^{\\alpha} = \\alpha + 5$, then iterate from a value in the interval.',
      solution: ['$e^x - x - 5$ is $-3.28$ at $x = 1$ and $0.389$ at $x = 2$: it is continuous and changes sign, so $1 < \\alpha < 2$.', '$e^{\\alpha} = \\alpha + 5 \\Rightarrow \\alpha = \\ln(\\alpha + 5)$', 'With $x_1 = 2$: $x_2 = 1.9459$, $x_3 = 1.9382$, $x_4 = 1.9370$', '$x_3$ and $x_4$ both round to $1.94$, so $\\alpha = 1.94$ (2 d.p.).']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'The equation $x^3 - 3x - 5 = 0$ has one real root, $\\alpha$. A student uses $x_{n+1} = \\dfrac{x_n^3 - 5}{3}$ with $x_1 = 2$ and gets $1$, $-1.3333$, $-2.4568$. Use instead the iterative formula $x_{n+1} = \\sqrt[3]{3x_n + 5}$, with $x_1 = 2$, to find $\\alpha$ correct to 2 decimal places.',
      answer: {type: 'number', value: 2.2790188, dp: 2},
      hint: 'The student\'s values are running away, so that formula is no use. Iterate the cube-root formula until two successive values agree to 2 d.p.',
      solution: ['$x_2 = \\sqrt[3]{11} = 2.2240$', '$x_3 = 2.2684$, $x_4 = 2.2770$, $x_5 = 2.2786$', '$x_4$ and $x_5$ both round to $2.28$.', 'Check: $f(x) = x^3 - 3x - 5$ gives $f(2.275) = -0.0505$ and $f(2.285) = 0.0755$, opposite signs, so $\\alpha = 2.28$ (2 d.p.).']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The equation $x^3 - 2x - 5 = 0$ has a root between $2$ and $3$. Using $x_{n+1} = \\dfrac{x_n^3 - 5}{2}$ with $x_1 = 2$ gives $x_2 = 1.5$, $x_3 = -0.8125$, $x_4 = -2.7682$. What should you conclude?',
      answer: {type: 'mcq', choices: ['This iteration does not converge to the root, so use a different rearrangement', 'The equation has no root between $2$ and $3$ after all', 'The root is approximately $-2.77$', 'The equation has a root between $-0.8125$ and $1.5$'], correct: 0,
        why: {1: '$f(2) = -1$ and $f(3) = 16$: the sign change still proves there is a root there. Only this formula fails to find it.',
          2: 'The values are getting further apart, not settling, so the last one is not a root: $f(-2.7682) \\approx -20.7$.',
          3: 'Iterates are not brackets for a root. Here $f(-0.8125) = -3.91$ and $f(1.5) = -4.625$ have the same sign.'}},
      hint: 'Are the values settling down? And does a badly behaved formula change whether the root exists?',
      solution: ['The iterates move further and further away, so the sequence diverges.', 'The sign change $f(2) = -1 < 0 < 16 = f(3)$ still shows a root between $2$ and $3$.', 'This rearrangement cannot find it; another one, such as $x_{n+1} = \\sqrt[3]{2x_n + 5}$, can.']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'The diagram shows a circle with centre $O$ and radius $r$. The chord $AB$ makes angle $AOB = \\theta$ radians, and the shaded segment has area equal to one twelfth of the area of the circle. Show that $\\theta = \\sin\\theta + \\frac{\\pi}{6}$, and use the iterative formula $\\theta_{n+1} = \\sin\\theta_n + \\frac{\\pi}{6}$ with $\\theta_1 = 1.5$ to find $\\theta$ correct to 2 decimal places.',
      figure: segmentFigure(theta12),
      answer: {type: 'number', value: 1.5224304, dp: 2},
      hint: 'Segment = sector − triangle, each with $\\frac{1}{2}r^2$ in front. Then iterate in radians.',
      solution: ['$\\frac{1}{2}r^2\\theta - \\frac{1}{2}r^2\\sin\\theta = \\frac{1}{12}\\pi r^2$', 'Divide by $\\frac{1}{2}r^2$: $\\theta - \\sin\\theta = \\frac{\\pi}{6}$, so $\\theta = \\sin\\theta + \\frac{\\pi}{6}$.', 'In radians: $\\theta_2 = 1.5211$, $\\theta_3 = 1.5224$', '$\\theta_2$ and $\\theta_3$ both round to $1.52$; and $\\theta - \\sin\\theta - \\frac{\\pi}{6}$ is $-0.00704$ at $1.515$ and $0.00245$ at $1.525$.', 'So $\\theta = 1.52$ (2 d.p.).']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Locate a root between consecutive integers by a change of sign (one root guaranteed: f is increasing)
      id: 'g-sign-change', level: 1,
      make(r) {
        const p = r.chance(0.3) ? 4 : 3, n = r.int(1, 3), b = r.int(1, 6);
        const f0 = x => x ** p + b * x;
        const c = r.int(f0(n) + 1, f0(n + 1) - 1);
        const f = x => f0(x) - c;
        const bx = `${b === 1 ? '' : b}x`;
        const style = r.int(0, 2);
        const eq = style === 0 ? `x^${p} + ${bx} - ${c} = 0` : style === 1 ? `x^${p} + ${bx} = ${c}` : `x^${p} = ${c} - ${bx}`;
        const fx = `x^${p} + ${bx} - ${c}`;
        const sub = x => `${x}^${p} + ${b === 1 ? x : `${b}(${x})`} - ${c}`;
        return {
          level: 1, calc: false,
          prompt: `The equation $${eq}$ has exactly one ${p === 4 ? 'positive' : 'real'} root. Find the integer $n$ such that this root lies between $n$ and $n + 1$.`,
          answer: {type: 'number', value: n},
          hint: `Write the equation as $f(x) = 0$ with $f(x) = ${fx}$. Substitute whole numbers in turn and look for the first change of sign.`,
          solution: [`Let $f(x) = ${fx}$.`, `$f(${n}) = ${sub(n)} = ${f(n)} < 0$`, `$f(${n + 1}) = ${sub(n + 1)} = ${f(n + 1)} > 0$`,
            `$f$ is continuous and changes sign, so the root lies between $${n}$ and $${n + 1}$: $n = ${n}$.`]
        };
      }
    },
    {
      // One step of an iterative formula, to 4 d.p. (cube root, square root, ln, exponential, cosine in radians)
      id: 'g-first-iterate', level: 1,
      make(r) {
        const t = r.pick(['cbrt', 'sqrt', 'ln', 'exp', 'cos']);
        const x1 = r.pick([1, 2, 3, 1.5, 2.5, 0.5, 4]);
        let form, sub, x2, note = '';
        if (t === 'cbrt' || t === 'sqrt') {
          const a = r.int(2, 6);
          let b = r.int(1, 9);
          const root = t === 'cbrt' ? Math.cbrt : Math.sqrt;
          while (Number.isInteger(roundTo(root(a * x1 + b), 9))) b++;
          const arg = roundTo(a * x1 + b, 6);
          const R = s => (t === 'cbrt' ? `\\sqrt[3]{${s}}` : `\\sqrt{${s}}`);
          form = R(`${a}x_n + ${b}`); sub = `${R(`${a}(${x1}) + ${b}`)} = ${R(tex.num(arg))}`; x2 = root(arg);
        } else if (t === 'ln') {
          const a = r.int(1, 3), b = r.int(2, 8), arg = roundTo(a * x1 + b, 6);
          form = `\\ln(${a === 1 ? '' : a}x_n + ${b})`; sub = `\\ln(${a === 1 ? tex.num(x1) : `${a}(${x1})`} + ${b}) = \\ln ${tex.num(arg)}`; x2 = Math.log(arg);
        } else if (t === 'exp') {
          const c = r.int(1, 6);
          form = `${c} + e^{-x_n}`; sub = `${c} + e^{-${tex.num(x1)}}`; x2 = c + Math.exp(-x1);
        } else {
          const c = r.int(1, 3);
          form = `${c} + \\frac{1}{2}\\cos x_n`; sub = `${c} + \\frac{1}{2}\\cos ${tex.num(x1)}`; x2 = c + Math.cos(x1) / 2;
          note = ' (with $x_n$ in radians)';
        }
        return {
          level: 1, calc: true,
          prompt: `Use the iterative formula $x_{n+1} = ${form}$${note} with $x_1 = ${tex.num(x1)}$ to find $x_2$. Give your answer correct to 4 decimal places.`,
          answer: {type: 'number', value: x2, dp: 4},
          hint: t === 'cos' ? 'Put $x_1$ in place of $x_n$, with your calculator in radians.' : 'Put $x_1$ in place of $x_n$ on the right-hand side and work it out.',
          solution: [`$x_2 = ${sub}$`, `$= ${calc(x2)} = ${d4(x2)}$ (4 d.p.)`]
        };
      }
    },
    {
      // Iterate a given formula to find a root correct to 2 d.p., with each iterate to 4 d.p.
      id: 'g-iterate-root', level: 2,
      make(r) {
        for (let tries = 0; ; tries++) {
          const t = tries < 40 ? r.pick(['cbrt', 'ln', 'frac']) : 'fallback';
          let T;
          if (t === 'cbrt' || t === 'fallback') {
            const a = t === 'fallback' ? 3 : r.int(2, 6), b = t === 'fallback' ? 1 : r.int(1, 9);
            T = {F: x => Math.cbrt(a * x + b), f: x => x ** 3 - a * x - b, ftex: `x^3 - ${a}x - ${b}`, form: `\\sqrt[3]{${a}x_n + ${b}}`};
          } else if (t === 'ln') {
            const a = r.int(1, 3), b = r.int(2, 9), ax = a === 1 ? '' : a;
            T = {F: x => Math.log(a * x + b), f: x => Math.exp(x) - a * x - b, ftex: `e^x - ${ax}x - ${b}`, form: `\\ln(${ax}x_n + ${b})`};
          } else {
            const c = r.int(1, 3), k = r.int(1, 5);
            T = {F: x => c + k / (x * x), f: x => x ** 3 - c * x * x - k, ftex: `x^3 - ${c === 1 ? '' : c}x^2 - ${k}`, form: `${c} + \\dfrac{${k}}{x_n^2}`};
          }
          const n = Math.floor(limit(T.F, 2));
          if (n < 1) continue;
          const x1 = t === 'fallback' ? 2 : r.pick([n, n + 1]);
          const g = good(T.F, x1);
          if (!g) continue;
          return {
            level: 2, calc: true,
            prompt: `The equation $${T.ftex} = 0$ has a root $\\alpha$ between $${n}$ and $${n + 1}$. Use the iterative formula $x_{n+1} = ${T.form}$ with $x_1 = ${x1}$ to find $\\alpha$ correct to 2 decimal places. Give the result of each iteration to 4 decimal places.`,
            answer: {type: 'number', value: g.a, dp: 2},
            hint: 'Feed each answer back into the formula, keeping full calculator accuracy (the Ans key). Stop when two successive values round to the same number at 2 d.p.',
            solution: [iterList(g.xs), agreeLine(g.xs, g.ans), checkLine(T.f, 'f', g.lo, g.hi) + ` (here $f(x) = ${T.ftex}$).`, `So $\\alpha = ${g.ans}$ (2 d.p.).`]
          };
        }
      }
    },
    {
      // The exact limit of an iteration: set x_{n+1} = x_n = α and solve
      id: 'g-limit-exact', level: 2,
      make(r) {
        const t = r.pick(['half', 'heron', 'third', 'quarter']);
        const x1 = r.int(1, 3);
        let form, eq1, eq2, power, N, val, show;
        if (t === 'half' || t === 'heron') {
          let k = r.int(2, 15);
          const sq = m => Number.isInteger(Math.sqrt(m));
          while (sq(t === 'half' ? 2 * k : k)) k++;
          N = t === 'half' ? 2 * k : k; power = 2;
          form = t === 'half' ? `\\dfrac{x_n}{2} + \\dfrac{${k}}{x_n}` : `\\dfrac{1}{2}\\left(x_n + \\dfrac{${k}}{x_n}\\right)`;
          eq1 = t === 'half' ? `\\alpha = \\dfrac{\\alpha}{2} + \\dfrac{${k}}{\\alpha}` : `\\alpha = \\dfrac{1}{2}\\left(\\alpha + \\dfrac{${k}}{\\alpha}\\right)`;
          eq2 = t === 'half' ? `\\dfrac{\\alpha}{2} = \\dfrac{${k}}{\\alpha}` : `2\\alpha = \\alpha + \\dfrac{${k}}{\\alpha} \\Rightarrow \\alpha = \\dfrac{${k}}{\\alpha}`;
          val = `sqrt(${N})`; show = `\\sqrt{${N}}`;
        } else if (t === 'third') {
          let k = r.int(1, 12);
          while (Number.isInteger(roundTo(Math.cbrt(3 * k), 9))) k++;
          N = 3 * k; power = 3;
          form = `\\dfrac{2x_n}{3} + \\dfrac{${k}}{x_n^2}`;
          eq1 = `\\alpha = \\dfrac{2\\alpha}{3} + \\dfrac{${k}}{\\alpha^2}`; eq2 = `\\dfrac{\\alpha}{3} = \\dfrac{${k}}{\\alpha^2}`;
          val = `cbrt(${N})`; show = `\\sqrt[3]{${N}}`;
        } else {
          let k = r.int(1, 10);
          while (Number.isInteger(roundTo((4 * k) ** 0.25, 9))) k++;
          N = 4 * k; power = 4;
          form = `\\dfrac{3x_n}{4} + \\dfrac{${k}}{x_n^3}`;
          eq1 = `\\alpha = \\dfrac{3\\alpha}{4} + \\dfrac{${k}}{\\alpha^3}`; eq2 = `\\dfrac{\\alpha}{4} = \\dfrac{${k}}{\\alpha^3}`;
          val = `${N}^(1/4)`; show = `\\sqrt[4]{${N}}`;
        }
        return {
          level: 2, calc: false,
          prompt: `The sequence defined by $x_{n+1} = ${form}$, with $x_1 = ${x1}$, converges to $\\alpha$. Find the exact value of $\\alpha$.${t === 'quarter' ? ' (Write a fourth root as a power, e.g. $12^{1/4}$.)' : ''}`,
          answer: {type: 'expr', value: val, vars: []},
          hint: 'In the limit, $x_n$ and $x_{n+1}$ are both $\\alpha$. Replace both by $\\alpha$ and solve.',
          solution: [`$${eq1}$`, `$${eq2} \\Rightarrow \\alpha^${power} = ${N}$`, `Every iterate is positive, so $\\alpha = ${show}$.`]
        };
      }
    },
    {
      // Which values prove a rounded root? The ends of the rounding interval (d.p. or s.f.)
      id: 'g-accuracy', level: 2,
      make(r) {
        const mode = r.pick(['dp', 'dp', 'sf']);
        let a, h, dec, how;
        if (mode === 'dp') {
          const d = r.int(1, 2);
          let m = r.int(10 ** d + 1, 5 * 10 ** d);
          if (m % 10 === 0) m++;
          a = m / 10 ** d; h = 0.5 / 10 ** d; dec = d; how = `${d} decimal place${d === 1 ? '' : 's'}`;
        } else {
          const e = r.int(0, 1);
          let m = r.int(101, 999);
          if (m % 10 === 0) m++;
          dec = 2 - e; a = m / 10 ** dec; h = 0.5 / 10 ** dec; how = '3 significant figures';
        }
        const A = a.toFixed(dec), lo = roundTo(a - h, dec + 1), hi = roundTo(a + h, dec + 1);
        const L = lo.toFixed(dec + 1), H = hi.toFixed(dec + 1);
        const intro = r.pick([`An iteration suggests that a root $\\alpha$ of $f(x) = 0$ is $${A}$, correct to ${how}.`,
          `The iterates of a convergent sequence all round to $${A}$ (correct to ${how}). Its limit is a root $\\alpha$ of $f(x) = 0$.`,
          `A student claims that the equation $f(x) = 0$, where $f$ is continuous, has a root $\\alpha = ${A}$ correct to ${how}.`]);
        return {
          level: 2, calc: false,
          prompt: `${intro} Write down the two values of $x$ you should substitute into $f(x)$ to prove this with a change of sign.`,
          answer: {type: 'set', values: [lo, hi]},
          hint: `Which numbers round to $${A}$ (to ${how})? Use the two ends of that interval.`,
          solution: [`Numbers that round to $${A}$ satisfy $${L} \\le x < ${H}$.`, `If $f(${L})$ and $f(${H})$ have opposite signs, the root lies in this interval, so $\\alpha = ${A}$ to ${how}.`]
        };
      }
    },
    {
      // Exam-style: from a context (curves meeting, a circle segment) to a rearrangement, then iterate to 2 d.p.
      id: 'g-context', level: 3,
      make(r) {
        for (let tries = 0; ; tries++) {
          const t = tries < 40 ? r.pick(['exp', 'emx', 'ln', 'seg', 'sin']) : 'fallback';
          let C;
          if (t === 'exp') {
            const a = r.int(1, 2), c = r.int(3, 9), ax = a === 1 ? '' : a;
            C = {F: x => Math.log(a * x + c), g: x => Math.exp(x) - a * x - c, G: `e^x - ${ax}x - ${c}`,
              intro: `The curve $y = e^x$ and the line $y = ${ax}x + ${c}$ meet at a point with positive $x$-coordinate $\\alpha$.`,
              eq: `\\alpha = \\ln(${ax}\\alpha + ${c})`, form: `\\ln(${ax}x_n + ${c})`,
              show: `At the meeting point $e^{\\alpha} = ${ax}\\alpha + ${c}$; take natural logs: $\\alpha = \\ln(${ax}\\alpha + ${c})$.`, verify: true};
          } else if (t === 'emx' || t === 'fallback') {
            const c = t === 'fallback' ? 1 : r.int(1, 4), k = t === 'fallback' ? 1 : r.int(1, 3), ke = k === 1 ? '' : k;
            C = {F: x => c + k * Math.exp(-x), g: x => x - c - k * Math.exp(-x), G: `x - ${c} - ${ke}e^{-x}`,
              intro: `The curve $y = ${ke}e^{-x}$ and the line $y = x - ${c}$ meet at the point where $x = \\alpha$.`,
              eq: `\\alpha = ${c} + ${ke}e^{-\\alpha}`, form: `${c} + ${ke}e^{-x_n}`,
              show: `At the meeting point $${ke}e^{-\\alpha} = \\alpha - ${c}$, so $\\alpha = ${c} + ${ke}e^{-\\alpha}$.`, verify: false, start: c};
          } else if (t === 'ln') {
            const c = r.int(3, 6);
            C = {F: x => c - Math.log(x), g: x => x + Math.log(x) - c, G: `x + \\ln x - ${c}`,
              intro: `The curves $y = \\ln x$ and $y = ${c} - x$ meet at the point where $x = \\alpha$.`,
              eq: `\\alpha = ${c} - \\ln\\alpha`, form: `${c} - \\ln x_n`,
              show: `At the meeting point $\\ln\\alpha = ${c} - \\alpha$, so $\\alpha = ${c} - \\ln\\alpha$.`, verify: true};
          } else if (t === 'sin') {
            const a = r.int(2, 3), b = r.int(1, 4);
            C = {F: x => (b + Math.sin(x)) / a, g: x => a * x - b - Math.sin(x), G: `${a}x - ${b} - \\sin x`,
              intro: `The curve $y = \\sin x$ meets the line $y = ${a}x - ${b}$ at the point where $x = \\alpha$ ($x$ in radians).`,
              eq: `\\alpha = \\dfrac{${b} + \\sin\\alpha}{${a}}`, form: `\\dfrac{${b} + \\sin x_n}{${a}}`,
              show: `At the meeting point $\\sin\\alpha = ${a}\\alpha - ${b}$, so $${a}\\alpha = ${b} + \\sin\\alpha$ and $\\alpha = \\dfrac{${b} + \\sin\\alpha}{${a}}$.`, verify: true};
          } else {
            const k = r.pick([8, 9, 10, 12]), pk = twoPiOver(k);
            C = {F: x => Math.sin(x) + (2 * Math.PI) / k, g: x => x - Math.sin(x) - (2 * Math.PI) / k, G: `\\theta - \\sin\\theta - ${pk}`,
              intro: `The diagram shows a circle with centre $O$ and radius $r$. The chord $AB$ makes angle $AOB = \\theta$ radians. The shaded segment has area equal to $\\frac{1}{${k}}$ of the area of the circle.`,
              eq: `\\theta = \\sin\\theta + ${pk}`, form: `\\sin\\theta_n + ${pk}`, v: '\\theta', k, pk,
              show: `Segment = sector − triangle: $\\frac{1}{2}r^2\\theta - \\frac{1}{2}r^2\\sin\\theta = \\frac{1}{${k}}\\pi r^2$. Divide by $\\frac{1}{2}r^2$: $\\theta = \\sin\\theta + ${pk}$.`,
              verify: false, start: r.pick([1.5, 2])};
          }
          const v = C.v || 'x';
          const root = limit(C.F, C.start ?? 2);
          const n = Math.floor(root);
          if (n < 1 && !C.start) continue;
          const x1 = C.start ?? r.pick([n, n + 1]);
          const g = good(C.F, x1);
          if (!g) continue;
          const sym = v === 'x' ? '\\alpha' : '\\theta';
          const verifyText = C.verify ? ` Verify by calculation that $\\alpha$ lies between $${n}$ and $${n + 1}$.` : '';
          const ask = `${verifyText} Show that $${C.eq}$, and use the iterative formula $${v}_{n+1} = ${C.form}$ with $${v}_1 = ${tex.num(x1)}$ to find $${sym}$ correct to 2 decimal places. Give the result of each iteration to 4 decimal places.`;
          const solution = [C.show];
          if (C.verify) solution.push(`$${C.G}$ is $${s3(C.g(n))}$ at $${n}$ and $${s3(C.g(n + 1))}$ at $${n + 1}$: it is continuous and changes sign, so $${n} < \\alpha < ${n + 1}$.`);
          solution.push(iterList(g.xs, v), `${agreeLine(g.xs, g.ans, v)} Check: $${C.G}$ is $${s3(C.g(g.lo))}$ at $${g.lo}$ and $${s3(C.g(g.hi))}$ at $${g.hi}$.`, `So $${sym} = ${g.ans}$ (2 d.p.).`);
          return {
            level: 3, calc: true,
            prompt: `${C.intro}${ask}`,
            ...(t === 'seg' ? {figure: segmentFigure(g.a)} : {}),
            answer: {type: 'number', value: g.a, dp: 2},
            hint: t === 'seg' ? 'Segment = sector − triangle, both with $\\frac{1}{2}r^2$ in front. Then iterate with your calculator in radians.'
              : 'Where the graphs meet, their $y$ values are equal: rearrange that into the form asked for. Then iterate until two successive values agree to 2 d.p.',
            solution
          };
        }
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running example: x³ − 2x − 5 = 0, α = 2.0946, x_{n+1} = ∛(2x_n + 5). Curves blue, y = x yellow,
  // iterates (staircase) pink, the root green. Exam-style: θ = sin θ + π/5 (segment = 1/10 of the circle).
  video: {
    scenes: [
      {
        chapter: 'Locating a root',
        layout: 'split',
        figure: {view: [-1.5, 3.5, -8, 18], axes: true, grid: true, ticks: [1, 4], axisLabels: ['x', 'y']},
        beats: [
          {say: 'This equation has no neat formula for its solutions: x cubed minus two x minus five equals zero. So we solve it with numbers.',
            do: [{title: 'Solving equations numerically'}, {math: 'x^3 - 2x - 5 = 0', id: 'eq'},
              {draw: {fn: 'x^3-2x-5', id: 'curve', color: 'blue', label: '$y = x^3 - 2x - 5$'}}]},
          {say: 'Its graph crosses the x axis once, just after two. Call that root alpha.',
            do: [{draw: {point: [ALPHA, 0], id: 'root', color: 'green', label: '$\\alpha$', anchor: 'nw'}}, {highlight: 'root'}]},
          {say: 'First, locate it. Call the left side f of x. At two, f is minus one: negative.',
            do: [{math: 'f(2) = 8 - 4 - 5 = -1', id: 'f2'}, {draw: {point: [2, -1], id: 'p2', color: 'pink', label: '$(2, -1)$', anchor: 'se'}}]},
          {say: 'At three, f is sixteen: positive.',
            do: [{math: 'f(3) = 27 - 6 - 5 = 16', id: 'f3'}, {draw: {point: [3, 16], id: 'p3', color: 'pink', label: '$(3, 16)$', anchor: 'w'}}]},
          {say: 'The curve is continuous, so to get from below the axis to above, it must cross in between: alpha lies between two and three.',
            do: [{highlight: 'curve'}, {math: '2 < \\alpha < 3', id: 'int', note: 'sign change, $f$ continuous'}, {box: 'int'}]}
        ]
      },
      {
        chapter: 'Iteration',
        layout: 'board',
        beats: [
          {say: 'Now home in. Rearrange: x cubed equals two x plus five, so x equals the cube root of two x plus five.',
            do: [{title: 'Fixed-point iteration'}, {math: 'x^3 - 2x - 5 = 0'}, {math: 'x^3 = 2x + 5'}, {math: 'x = \\sqrt[3]{2x + 5}'}]},
          {say: 'That gives an iterative formula: put in an estimate, x n, and out comes the next, x n plus one.',
            do: [{math: 'x_{n+1} = \\sqrt[3]{2x_n + 5}', id: 'it', note: 'estimate in, next estimate out'}, {box: 'it'}]},
          {say: 'Start with x one equals two. Then x two is the cube root of nine: two point zero eight zero one.',
            do: [{clear: 'board'}, {math: 'x_2 = \\sqrt[3]{2(2) + 5} = \\sqrt[3]{9} = 2.0801', id: 'x2'},
              {math: '\\begin{array}{c|ccccc} n & 1 & 2 & 3 & 4 & 5 \\\\ \\hline x_n & 2 & 2.0801 & \\phantom{2.0924} & \\phantom{2.0942} & \\phantom{2.0945} \\end{array}', id: 'tab'}]},
          {say: 'Feed each answer back in: two point zero nine two four, then two point zero nine four two, then two point zero nine four five.',
            do: [{replace: 'tab', math: '\\begin{array}{c|ccccc} n & 1 & 2 & 3 & 4 & 5 \\\\ \\hline x_n & 2 & 2.0801 & \\cpink{2.0924} & \\cpink{2.0942} & \\cpink{2.0945} \\end{array}'}]},
          {say: 'Keep full accuracy with the answer key, and write each value to four decimal places.',
            do: [{text: 'Use **Ans** to keep full accuracy; write each value to 4 d.p.', tone: 'accent'}]},
          {say: 'The values settle down: the sequence converges to alpha. The last three all round to two point zero nine.',
            do: [{math: 'x_n \\to \\alpha \\approx 2.09', id: 'ans', note: 'two in a row agree to 2 d.p.'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Why it works',
        layout: 'split',
        figure: {view: [-0.4, 3.2, -0.4, 3.2], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Why does this work? Draw y equals x, and y equals the cube root of two x plus five.',
            do: [{title: 'Why it works'}, {draw: [{fn: 'x', id: 'yx', color: 'yellow', label: '$y = x$', labelAt: 0.6}, {fn: 'cbrt(2x+5)', id: 'F', color: 'blue'},
              {label: [0.95, 2.4], text: '$y = \\sqrt[3]{2x + 5}$', color: 'blue'}]}]},
          {say: 'Where they meet, x equals the cube root of two x plus five: our rearranged equation. So they meet at the root.',
            do: [{draw: {point: [ALPHA, ALPHA], id: 'm', color: 'green', label: '$\\alpha$', anchor: 'se'}}, {highlight: 'm'}, {math: 'x = \\sqrt[3]{2x + 5}', note: 'where they meet'}]},
          {say: 'Start far away, at a half. Go up to the curve: the height is x two, one point eight two.',
            do: [{draw: [staircase(F1, 0.5, 1)[0], {point: [0.5, 0.5], color: 'pink'}]}, {math: 'x_1 = 0.5, \\quad x_2 = 1.817', id: 's1'}]},
          {say: 'Go across to the line y equals x. That turns the height into the next x value.',
            do: [{draw: staircase(F1, 0.5, 1)[1]}, {highlight: 'yx'}]},
          {say: 'Up to the curve, across to the line, again and again. The staircase closes in on the root.',
            do: [{draw: staircase(F1, 0.5, 4).slice(2)}, {math: 'x_3 = 2.052, \\quad x_4 = 2.088', id: 's2', note: 'closing in'}]}
        ]
      },
      {
        chapter: 'Accuracy',
        layout: 'split',
        figure: {view: [2.0775, 2.1025, -0.24, 0.1]},
        beats: [
          {say: 'Every number that rounds to two point zero nine lies between two point zero eight five and two point zero nine five.',
            do: [{title: 'Proving the accuracy'}, {math: '2.085 \\le x < 2.095', note: 'all round to $2.09$'},
              {draw: [{rect: [[2.085, -0.19], 0.01, 0.27], id: 'band', color: 'green', fill: true}, {seg: [[2.0775, 0], [2.1025, 0]], color: 'white'},
                {label: [2.085, -0.19], text: '$2.085$', anchor: 's'}, {label: [2.095, -0.19], text: '$2.095$', anchor: 's'}]}]},
          {say: 'Zoom in on the graph. At two point zero eight five, f is about minus zero point one one: negative.',
            do: [{draw: [{fn: 'x^3-2x-5', domain: [2.079, 2.101], color: 'blue'}, {label: [2.0785, 0.098], text: '$y = f(x)$', anchor: 'e', color: 'blue'}]},
              {math: 'f(2.085) = -0.106 < 0'}, {draw: {point: [2.085, -0.106], color: 'pink', label: '$-0.106$', anchor: 'se'}}]},
          {say: 'At two point zero nine five, f is about zero point zero zero five: positive.',
            do: [{math: 'f(2.095) = 0.005 > 0'}, {draw: {point: [2.095, 0.005], color: 'pink', label: '$0.005$', anchor: 'nw'}}]},
          {say: 'The sign changes inside the interval, so alpha is two point zero nine, correct to two decimal places.',
            do: [{highlight: 'band'}, {math: '\\alpha = 2.09 \\text{ (2 d.p.)}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. The formula x n plus one equals the cube root of four minus x n converges to alpha.',
            do: [{title: 'Your turn'}, {math: 'x_{n+1} = \\sqrt[3]{4 - x_n}', note: 'converges to $\\alpha$'}]},
          {say: 'Find a cubic equation that alpha satisfies. Then, from x one equals one point four, find x two.',
            do: [{try: '(a) Find a cubic equation satisfied by $\\alpha$. (b) Find $x_2$ when $x_1 = 1.4$, to 4 d.p.', seconds: 8}]},
          {say: 'At the limit, alpha equals the cube root of four minus alpha. So alpha cubed plus alpha minus four is zero, and x two is one point three seven five one.',
            do: [{answer: '(a) $\\alpha^3 = 4 - \\alpha$, so $\\alpha^3 + \\alpha - 4 = 0$. (b) $x_2 = \\sqrt[3]{2.6} = 1.3751$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-2.7, 2.7, -2.5, 2.75], equal: true},
        beats: [
          {say: 'Exam style. A chord cuts a segment from a circle of radius r, with angle theta radians at the centre.',
            do: [{title: 'Exam-style'}, {draw: circleSegment(theta10).base}]},
          {say: 'The segment has one tenth of the circle’s area. Segment equals sector minus triangle.',
            do: [{draw: circleSegment(theta10).shade}, {text: 'Segment $= \\frac{1}{10}$ of the circle.'},
              {math: '\\tfrac{1}{2}r^2\\theta - \\tfrac{1}{2}r^2\\sin\\theta = \\tfrac{1}{10}\\pi r^2'}]},
          {say: 'Cancel a half r squared and rearrange: theta equals sine theta plus pi over five.',
            do: [{math: '\\theta - \\sin\\theta = \\tfrac{\\pi}{5}'}, {math: '\\theta = \\sin\\theta + \\tfrac{\\pi}{5}', id: 'eq'}, {box: 'eq'}]},
          {say: 'Iterate, with the calculator in radians. From theta one equals one point six, theta two is one point six two seven nine.',
            do: [{clear: 'board'}, {math: '\\theta_{n+1} = \\sin\\theta_n + \\tfrac{\\pi}{5}', note: 'radians!'}, {math: '\\theta_1 = 1.6, \\quad \\theta_2 = 1.6279'}]},
          {say: 'Then one point six two six seven, then one point six two six eight. Both round to one point six three.',
            do: [{math: '\\theta_3 = 1.6267, \\quad \\theta_4 = 1.6268', note: 'both $1.63$'}]},
          {say: 'Check: theta minus sine theta minus pi over five changes sign between one point six two five and one point six three five. So theta is one point six three.',
            do: [{math: 'g(\\theta) = \\theta - \\sin\\theta - \\tfrac{\\pi}{5}'}, {math: 'g(1.625) < 0 < g(1.635)', note: 'sign change'},
              {math: '\\theta = 1.63 \\text{ (2 d.p.)}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'split',
        figure: {view: [-3.6, 4.4, -3.6, 4.4], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Mistake one: trusting every sign change. One over x minus two is negative at one, and positive at three.',
            do: [{title: 'Common mistakes'}, {math: 'f(x) = \\dfrac{1}{x - 2}'},
              {draw: [{fn: '1/(x-2)', domain: [-3.6, 1.72], color: 'blue'}, {fn: '1/(x-2)', domain: [2.28, 4.4], color: 'blue'},
                {point: [1, -1], color: 'pink', label: '$(1, -1)$', anchor: 'sw'}, {point: [3, 1], color: 'pink', label: '$(3, 1)$', anchor: 'ne'}]}]},
          {say: 'But it never crosses the axis: it jumps at the asymptote. Sign changes only work for continuous functions.',
            do: [{draw: {seg: [[2, -3.6], [2, 4.4]], color: 'muted', dashed: true, label: '$x = 2$', labelAt: 0.92, anchor: 'e'}},
              {text: 'No root: $f$ is not continuous at $x = 2$.', tone: 'warn'}]},
          {say: 'Mistake two: expecting every rearrangement to work. Try x n plus one equals x n cubed minus five, over two.',
            do: [{clear: 'figure'}, {math: 'x_{n+1} = \\dfrac{x_n^3 - 5}{2}'},
              {draw: [{fn: 'x', color: 'yellow', label: '$y = x$', labelAt: 3.6}, {fn: '(x^3-5)/2', color: 'blue'},
                {label: [-3.4, 3.4], text: '$y = \\frac{x^3 - 5}{2}$', anchor: 'e', color: 'blue'},
                {point: [ALPHA, ALPHA], id: 'm', color: 'green', label: '$\\alpha$', anchor: 'nw'}]}]},
          {say: 'From two: one point five, minus zero point eight one, minus two point seven seven. The staircase runs away.',
            do: [{draw: staircase(x => (x ** 3 - 5) / 2, 2, 3)}, {math: '2,\\ 1.5,\\ -0.81,\\ -2.77,\\ \\ldots', note: 'diverges'}]},
          {say: 'The root is still there. This formula just cannot find it, so choose a different rearrangement.',
            do: [{highlight: 'm'}, {text: 'The root exists: use a different rearrangement.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.4, 3.2, -0.4, 3.2], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'To recap. A sign change of a continuous function locates a root. Rearrange to x equals F of x, and iterate.',
            do: [{title: 'Recap'},
              {list: ['Sign change locates a root', 'Iterate $x_{n+1} = F(x_n)$', 'Prove accuracy with a sign change']},
              {draw: [{fn: 'x', color: 'yellow', label: '$y = x$', labelAt: 0.6}, {fn: 'cbrt(2x+5)', color: 'blue'},
                {label: [0.95, 2.4], text: '$y = F(x)$', color: 'blue'}, ...staircase(F1, 0.5, 4)]}]},
          {say: 'Iterate until two values agree to the accuracy you need, then prove it with a sign change. Use radians; if it diverges, rearrange.',
            do: [{draw: {point: [ALPHA, ALPHA], id: 'm', color: 'green', label: '$\\alpha$', anchor: 'se'}}, {highlight: 'm'},
              {math: '\\alpha = F(\\alpha)', note: 'the limit is a root'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
