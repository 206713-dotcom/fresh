// Logarithms, exponentials and log graphs (9709 Paper 3, 3.2): logs as powers and the three laws (change of
// base is excluded, so a^x = b is solved as x ln a = ln b); e^x and ln x as inverse functions and the graphs of
// y = e^(kx) for k > 0 and k < 0; equations and inequalities with the unknown in a power (including hidden
// quadratics in e^x or 2^x); turning y = kx^n and y = ka^x into straight lines to find constants.
// Differentiating and integrating e^x and ln x belong to al-p3-differentiation and al-p3-integration.
import {tex, plain, gcd, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const L = Math.log;
/** A value to 3 significant figures as written in a solution: 1.0986… → '1.10'. */
const s3 = x => x.toPrecision(3);
/** Calculator display, truncated: 2.11328… → '2.1132…'. */
const calc = x => `${(Math.trunc(x * 1e4) / 1e4).toFixed(4)}\\ldots`;
/** True when v is a simple fraction (twenty-fourths): then rounding would not be tested. */
const nice = v => Math.abs(v * 24 - Math.round(v * 24)) < 1e-7;
/** −3 → (−3) when substituted. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** c ln a as a term: 1 → '\ln 3', −2 → '-2\ln 3'; not first → ' + \ln 3' / ' - 2\ln 3'. */
const lnT = (c, a, first = true) => {
  const body = `${Math.abs(c) === 1 ? '' : Math.abs(c)}\\ln ${a}`;
  return first ? `${c < 0 ? '-' : ''}${body}` : ` ${c < 0 ? '-' : '+'} ${body}`;
};
/** c·v as a following term: 1 → ' + v', −3 → ' - 3v'. */
const term = (c, v) => ` ${c < 0 ? '-' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}${v}`;
/** e^c in TeX (e¹ is just e). */
const eTo = c => (c === 1 ? 'e' : `e^{${tex.num(c)}}`);
/** A log graph for a practice card: the line through two points, both labelled, on a grid of 1s. */
function logLine([x1, y1], [x2, y2], xl) {
  const m = (y2 - y1) / (x2 - x1), c = roundTo(y1 - m * x1, 6), up = m > 0;
  const lo = Math.min(0, y1, y2), hi = Math.max(y1, y2, c);
  return {view: [-0.6, Math.ceil(x2 + 1.2), Math.floor(lo - 0.5), Math.ceil(hi + 0.7)], axes: true, grid: true, ticks: 1,
    axisLabels: [xl, '\\ln y'], items: [
      {fn: plain.poly([roundTo(m, 6), c]), domain: [Math.max(0.1, x1 - 0.5), x2 + 0.5], color: 'blue'},
      {point: [x1, y1], color: 'pink', label: `$(${tex.num(x1)}, ${tex.num(y1)})$`, anchor: up ? 'se' : 'ne'},
      {point: [x2, y2], color: 'pink', label: `$(${tex.num(x2)}, ${tex.num(y2)})$`, anchor: up ? 'nw' : 'sw'}]};
}

export default {
  id: 'al-p3-logs',
  title: 'Logarithms, exponential equations and log graphs',
  unit: 'al-p3',
  tier: 'pure3',
  requires: [],
  syllabus: {'9709': ['3.2']},
  summary: 'Use the laws of logarithms and the functions e^x and ln x, solve equations and inequalities with the unknown in a power, and find constants from straight-line log graphs.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Bacteria multiply, money earns compound interest, a hot drink cools: all of these follow exponential rules, with the unknown sitting up in a power. Logarithms bring that unknown down so you can solve for it, and log graphs turn curved experimental data into straight lines whose gradient and intercept reveal the hidden constants.',
    sections: [
      {
        title: 'A logarithm is a power',
        body: [
          'The **logarithm** $\\log_a b$ is the power you raise $a$ to in order to get $b$. So $\\log_2 8 = 3$ because $2^3 = 8$, and $\\log_{10} 0.01 = -2$ because $10^{-2} = 0.01$. The base $a$ is positive and not $1$, and $b$ must be positive.',
          'Because multiplying powers adds their indices ($a^p \\times a^q = a^{p+q}$), logs turn multiplying into adding. In the same way, dividing becomes subtracting, and raising to a power becomes multiplying by it.',
          'The **power law** is the one that solves equations: it brings an unknown down from the power to the ground, where ordinary algebra can reach it.'
        ],
        formula: '\\log_a(xy) = \\log_a x + \\log_a y, \\quad \\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y, \\quad \\log_a(x^n) = n\\log_a x',
        tip: 'There is no law for the log of a sum: $\\ln(x + 3)$ does not split up. Test it with $x = 1$: $\\ln 4 \\approx 1.39$, but $\\ln 1 + \\ln 3 \\approx 1.10$.'
      },
      {
        title: 'The functions $e^x$ and $\\ln x$',
        body: [
          'The number $e \\approx 2.718$ is the natural base for growth. Logs to base $e$ are **natural logarithms**, written $\\ln x$: the $\\ln$ button on your calculator.',
          '$y = e^{kx}$ passes through $(0, 1)$ and is always positive, getting closer and closer to the asymptote $y = 0$. For $k > 0$ it rises from left to right (growth); for $k < 0$ it falls (decay), the reflection in the $y$-axis.',
          '$y = \\ln x$ is the reflection of $y = e^x$ in the line $y = x$, because the two functions are inverses: $e^{\\ln x} = x$ for $x > 0$, and $\\ln(e^x) = x$ for every $x$. It passes through $(1, 0)$, and exists only for $x > 0$.'
        ],
        tip: 'Since $e^x > 0$ for every $x$, an equation like $e^x = -2$ has no solution. Reject it, and say why.'
      },
      {
        title: 'The unknown in a power',
        body: [
          'First get the power on its own: in $3 \\times 2^x = 40$ divide by $3$ to get $2^x = \\frac{40}{3}$. Then take $\\ln$ of both sides and bring the power down: $x\\ln 2 = \\ln\\frac{40}{3}$, so $x = 3.74$ to 3 s.f.',
          'With different bases on the two sides, each whole bracket comes down: $3^{x+1} = 4^{2x-1}$ becomes $(x + 1)\\ln 3 = (2x - 1)\\ln 4$, a linear equation in $x$.',
          'If you see $e^{2x}$ and $e^x$ together (or $4^x$ and $2^x$), let $u = e^x$, so that $e^{2x} = u^2$: the equation is a quadratic in $u$.',
          'Inequalities work the same way, because $\\ln$ is an increasing function: taking logs keeps the sign. But the log of a number between $0$ and $1$ is negative, and dividing by a negative number reverses the inequality.'
        ],
        tip: 'Sense check with whole powers: $5^2 = 25$ and $5^3 = 125$, so the solution of $5^x = 30$ must be just over $2$.'
      },
      {
        title: 'Straight-line graphs from curves',
        body: [
          'If $y = kx^n$, taking logs gives $\\ln y = \\ln k + n\\ln x$. Compare with $Y = c + mX$: plotting $\\ln y$ against $\\ln x$ gives a straight line with gradient $n$ and intercept $\\ln k$.',
          'If $y = ka^x$, taking logs gives $\\ln y = \\ln k + x\\ln a$. Now $x$ is the power, so plot $\\ln y$ against $x$ itself: the gradient is $\\ln a$ and the intercept is $\\ln k$.',
          'Find the gradient from two points on the line, then the intercept by substituting one point. Finally undo the logs with $e$.'
        ],
        tip: 'The intercept is $\\ln k$, not $k$. If the intercept is $1.2$, then $k = e^{1.2} \\approx 3.32$.'
      }
    ],
    keyFacts: [
      {label: 'Definition of a logarithm', tex: '\\log_a b = c \\iff a^c = b'},
      {label: 'Laws of logarithms', tex: '\\ln(xy) = \\ln x + \\ln y, \\quad \\ln\\left(\\frac{x}{y}\\right) = \\ln x - \\ln y'},
      {label: 'Power law: brings the unknown down', tex: '\\ln(x^n) = n\\ln x'},
      {label: '$e^x$ and $\\ln x$ are inverse functions', tex: 'e^{\\ln x} = x \\ (x > 0), \\quad \\ln(e^x) = x'},
      {label: '$y = kx^n$: plot $\\ln y$ against $\\ln x$', tex: '\\ln y = \\ln k + n\\ln x'},
      {label: '$y = ka^x$: plot $\\ln y$ against $x$', tex: '\\ln y = \\ln k + x\\ln a'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'One base, unknown in the power',
      level: 1,
      question: 'Solve $5^x = 30$, giving your answer correct to 3 significant figures.',
      steps: [
        {text: 'The unknown is in the power, so take $\\ln$ of both sides. Equal numbers have equal logs.', tex: '\\ln(5^x) = \\ln 30'},
        {text: 'The power law brings $x$ down to the ground.', tex: 'x\\ln 5 = \\ln 30'},
        {text: '$\\ln 5$ is just a number, so divide by it.', tex: 'x = \\dfrac{\\ln 30}{\\ln 5} = \\dfrac{3.4011\\ldots}{1.6094\\ldots} = 2.1132\\ldots'},
        {text: 'Sense check: $5^2 = 25$ and $5^3 = 125$, so $x$ should be just over $2$. It is.'}
      ],
      answer: '$x = 2.11$ (3 s.f.)'
    },
    {
      title: 'Different bases on each side',
      level: 2,
      question: 'Solve the equation $3^{x+1} = 4^{2x-1}$, giving $x$ correct to 3 significant figures.',
      steps: [
        {text: 'Take $\\ln$ of both sides. Each power comes down as a whole bracket.', tex: '(x + 1)\\ln 3 = (2x - 1)\\ln 4'},
        {text: 'This is now a linear equation: $\\ln 3$ and $\\ln 4$ are just numbers. Expand both brackets.', tex: 'x\\ln 3 + \\ln 3 = 2x\\ln 4 - \\ln 4'},
        {text: 'Collect the $x$ terms on one side and the plain numbers on the other, then factorise out $x$.', tex: '\\ln 3 + \\ln 4 = x(2\\ln 4 - \\ln 3)'},
        {text: 'Divide. The laws tidy it to $\\dfrac{\\ln 12}{\\ln \\frac{16}{3}}$, but a calculator is fine from here.', tex: 'x = \\dfrac{\\ln 3 + \\ln 4}{2\\ln 4 - \\ln 3} = \\dfrac{2.4849\\ldots}{1.6739\\ldots} = 1.4844\\ldots'},
        {text: 'Check: $3^{2.4844} \\approx 15.3$ and $4^{1.9688} \\approx 15.3$. The two sides agree.'}
      ],
      answer: '$x = 1.48$ (3 s.f.)'
    },
    {
      title: 'Exam-style: constants from a log graph',
      level: 3,
      question: 'The variables $x$ and $y$ satisfy the equation $y = Ab^x$, where $A$ and $b$ are constants. The graph of $\\ln y$ against $x$ is a straight line passing through the points $(1, 2.3)$ and $(4, 3.5)$. Find the values of $A$ and $b$, correct to 3 significant figures.',
      steps: [
        {text: 'Take logs of the model to see why the graph is a straight line, and what its gradient and intercept mean.', tex: '\\ln y = \\ln A + x\\ln b'},
        {text: 'So the line has gradient $\\ln b$ and intercept $\\ln A$. Find the gradient from the two points.', tex: '\\ln b = \\dfrac{3.5 - 2.3}{4 - 1} = \\dfrac{1.2}{3} = 0.4'},
        {text: 'Substitute the point $(1, 2.3)$ into $\\ln y = \\ln A + 0.4x$ to find the intercept.', tex: '2.3 = \\ln A + 0.4 \\times 1 \\quad\\Rightarrow\\quad \\ln A = 1.9'},
        {text: 'Both values are logs, so undo them with $e$.', tex: 'A = e^{1.9} = 6.6858\\ldots, \\qquad b = e^{0.4} = 1.4918\\ldots'},
        {text: 'Check with the other point: $\\ln A + 4\\ln b = 1.9 + 1.6 = 3.5$ $\\checkmark$'}
      ],
      answer: '$A = 6.69$ and $b = 1.49$ (3 s.f.)'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Splitting the log of a sum: $\\ln(x + 3) = \\ln x + \\ln 3$.',
      right: 'There is no law for $\\ln(x + 3)$. The law works the other way: $\\ln x + \\ln 3 = \\ln(3x)$.',
      why: 'Adding logs comes from multiplying the numbers inside, not adding them. Test with $x = 1$: $\\ln 4 \\approx 1.39$, but $\\ln 1 + \\ln 3 \\approx 1.10$.'
    },
    {
      wrong: 'Merging the number in front into the base: $3 \\times 2^x = 12$ becomes $6^x = 12$.',
      right: 'Isolate the power first: divide by $3$ to get $2^x = 4$, so $x = 2$.',
      why: 'The power belongs only to the $2$. Test with $x = 2$: $3 \\times 2^2 = 12$, but $6^2 = 36$.'
    },
    {
      wrong: 'Keeping the sign when dividing by a negative log: $0.6^x < 0.2$, so $x\\ln 0.6 < \\ln 0.2$, so $x < 3.15$.',
      right: '$\\ln 0.6 \\approx -0.511$ is negative, so dividing by it reverses the inequality: $x > 3.15$.',
      why: 'Test with $x = 4$: $0.6^4 \\approx 0.13$, which is less than $0.2$, yet $4$ is not less than $3.15$. Powers of a number below $1$ get smaller as $x$ grows.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Given that $\\log_3 x = 4$, find the value of $x$.',
      answer: {type: 'number', value: 81},
      hint: 'A log is a power. Rewrite the statement without logs: $\\log_3 x = 4$ means $3$ to the power $4$ is $x$.',
      solution: ['$\\log_3 x = 4$ means $3^4 = x$.', '$x = 3 \\times 3 \\times 3 \\times 3 = 81$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Express $2\\ln 3 + \\ln 4$ as a single logarithm $\\ln k$, and state the value of $k$.',
      answer: {type: 'number', value: 36},
      hint: 'Use the power law first so that both terms are a single $\\ln$. Then adding logs multiplies the numbers inside.',
      solution: ['Power law: $2\\ln 3 = \\ln 3^2 = \\ln 9$.', '$\\ln 9 + \\ln 4 = \\ln(9 \\times 4) = \\ln 36$, so $k = 36$.']
    },
    {
      id: 'q3', level: 1, calc: true,
      prompt: 'Solve the equation $e^{3x} = 7$, giving your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.log(7) / 3, sf: 3},
      hint: 'Take $\\ln$ of both sides. $\\ln$ undoes $e$, so $\\ln(e^{3x}) = 3x$.',
      solution: ['$\\ln(e^{3x}) = \\ln 7$, so $3x = \\ln 7$.', '$x = \\dfrac{\\ln 7}{3} = \\dfrac{1.9459\\ldots}{3} = 0.6486\\ldots$', '$x = 0.649$ (3 s.f.)']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Which of these is equal to $\\ln 6 + \\ln 2$?',
      answer: {type: 'mcq', choices: ['$\\ln 12$', '$\\ln 8$', '$\\ln 3$', '$(\\ln 6)(\\ln 2)$'], correct: 0,
        why: {1: 'Adding logs multiplies the numbers inside: $\\ln 6 + \\ln 2 = \\ln(6 \\times 2)$, not $\\ln(6 + 2)$.',
          2: 'Dividing goes with subtracting: $\\ln 3$ is $\\ln 6 - \\ln 2$.',
          3: 'The laws never multiply two logs together. Adding logs comes from multiplying the numbers inside the logs. Here $(\\ln 6)(\\ln 2) \\approx 1.79 \\times 0.69 \\approx 1.24$, but $\\ln 12 \\approx 2.48$.'}},
      hint: 'Logs turn multiplying into adding. Which product do $6$ and $2$ make?',
      solution: ['$\\ln a + \\ln b = \\ln(ab)$', '$\\ln 6 + \\ln 2 = \\ln(6 \\times 2) = \\ln 12$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The diagram shows a curve that passes through $(0, 1)$, lies above the $x$-axis everywhere, and falls towards the $x$-axis as $x$ increases. Which could be its equation?',
      figure: {view: [-1.6, 2.6, -1, 4.2], axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['x', 'y'],
        items: [{fn: 'e^(-2x)', color: 'blue'}, {point: [0, 1], color: 'pink', label: '$(0, 1)$', anchor: 'ne'}]},
      answer: {type: 'mcq', choices: ['$y = e^{-2x}$', '$y = e^{2x}$', '$y = -e^{2x}$', '$y = \\ln x$'], correct: 0,
        why: {1: 'With a positive power $2x$, the curve rises from left to right. This one falls, so $k$ must be negative.',
          2: 'A minus sign in front reflects the curve below the $x$-axis: it would pass through $(0, -1)$, not $(0, 1)$.',
          3: '$y = \\ln x$ passes through $(1, 0)$ and does not exist for $x \\le 0$, but this curve crosses the $y$-axis.'}},
      hint: 'Every curve $y = e^{kx}$ passes through $(0, 1)$. Does this one show growth or decay?',
      solution: ['$y = e^{kx}$ passes through $(0, 1)$ and is always positive.', 'The curve falls from left to right (decay), so $k < 0$: $y = e^{-2x}$.']
    },
    {
      id: 'q6', level: 2, calc: true,
      prompt: 'Solve the equation $3 \\times 2^x = 40$, giving your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.log(40 / 3) / Math.log(2), sf: 3},
      hint: 'Get the power on its own before taking logs: what do you divide both sides by?',
      solution: ['Divide by $3$: $2^x = \\dfrac{40}{3}$', '$x\\ln 2 = \\ln\\left(\\dfrac{40}{3}\\right)$', '$x = \\dfrac{2.5902\\ldots}{0.6931\\ldots} = 3.7369\\ldots$', '$x = 3.74$ (3 s.f.)']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'Solve the equation $2^{x+3} = 5^x$, giving $x$ correct to 3 significant figures.',
      answer: {type: 'number', value: 3 * Math.log(2) / Math.log(2.5), sf: 3},
      hint: 'Take $\\ln$ of both sides and bring each power down as a whole bracket. Then collect the $x$ terms.',
      solution: ['$(x + 3)\\ln 2 = x\\ln 5$', '$x\\ln 2 + 3\\ln 2 = x\\ln 5$, so $3\\ln 2 = x(\\ln 5 - \\ln 2)$', '$x = \\dfrac{3\\ln 2}{\\ln 5 - \\ln 2} = \\dfrac{2.0794\\ldots}{0.9162\\ldots} = 2.2694\\ldots$', '$x = 2.27$ (3 s.f.)']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Solve the equation $4^x - 6(2^x) + 8 = 0$.',
      answer: {type: 'set', values: [1, 2]},
      hint: 'Let $u = 2^x$. Then $4^x = (2^2)^x = (2^x)^2 = u^2$, so the equation is a quadratic in $u$.',
      solution: ['With $u = 2^x$: $u^2 - 6u + 8 = 0$', '$(u - 2)(u - 4) = 0$, so $2^x = 2$ or $2^x = 4$.', '$x = 1$ or $x = 2$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Solve the equation $\\ln(2x + 3) - \\ln(x - 1) = \\ln 5$, giving the exact value of $x$.',
      answer: {type: 'number', value: 8 / 3, exact: '8/3'},
      hint: 'Combine the left side into one log, then compare the numbers inside the logs on each side.',
      solution: ['$\\ln\\left(\\dfrac{2x + 3}{x - 1}\\right) = \\ln 5$, so $\\dfrac{2x + 3}{x - 1} = 5$', '$2x + 3 = 5x - 5$, so $3x = 8$ and $x = \\dfrac{8}{3}$', 'Check: $x - 1 = \\frac{5}{3} > 0$, so both logs exist.']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'Solve the inequality $0.8^x < 0.3$. The boundary values are given correct to 3 significant figures.',
      answer: {type: 'mcq', choices: ['$x > 5.40$', '$x < 5.40$', '$x < 0.375$', '$x > -5.40$'], correct: 0,
        why: {1: '$\\ln 0.8$ is negative. Dividing both sides by a negative number reverses the inequality.',
          2: '$0.3 \\div 0.8 = 0.375$ divides the numbers, not their logs. Take $\\ln$ first: $x\\ln 0.8 < \\ln 0.3$.',
          3: '$\\ln 0.3$ and $\\ln 0.8$ are both negative, so their quotient is positive.'}},
      hint: 'Take $\\ln$ of both sides. Is $\\ln 0.8$ positive or negative?',
      solution: ['$x\\ln 0.8 < \\ln 0.3$', '$\\ln 0.8 \\approx -0.223 < 0$, so dividing by it reverses the inequality.', '$x > \\dfrac{\\ln 0.3}{\\ln 0.8} = 5.3955\\ldots$, so $x > 5.40$ (3 s.f.)']
    },
    {
      id: 'q11', level: 2, calc: true,
      prompt: 'The solution of the inequality $3 \\times 2^{3x-1} < 5$ is $x < a$. Find $a$, correct to 3 significant figures.',
      answer: {type: 'number', value: (Math.log(5 / 3) / Math.log(2) + 1) / 3, sf: 3},
      hint: 'Divide by $3$ first, then take logs. $\\ln 2$ is positive, so the inequality keeps its direction.',
      solution: ['$2^{3x-1} < \\dfrac{5}{3}$', '$(3x - 1)\\ln 2 < \\ln\\left(\\dfrac{5}{3}\\right)$, so $3x - 1 < 0.7369\\ldots$', '$3x < 1.7369\\ldots$, so $x < 0.5789\\ldots$', '$a = 0.579$ (3 s.f.)']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'Solve the equation $e^{2x} - 4e^x - 5 = 0$, giving the exact value of $x$.',
      answer: {type: 'expr', value: 'ln(5)', vars: []},
      hint: 'Let $u = e^x$, so $e^{2x} = u^2$. Then remember that $e^x$ can never be negative.',
      solution: ['With $u = e^x$: $u^2 - 4u - 5 = 0$, so $(u - 5)(u + 1) = 0$.', '$e^x = -1$ is impossible, because $e^x > 0$ for every $x$.', '$e^x = 5$, so $x = \\ln 5$.']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'Solve the equation $\\ln(1 + x^2) = 1 + 2\\ln x$, giving your answer correct to 3 significant figures.',
      answer: {type: 'number', value: 1 / Math.sqrt(Math.E - 1), sf: 3},
      hint: 'Write the right side as one log: $1 = \\ln e$, and $2\\ln x = \\ln x^2$. Then compare what is inside the logs.',
      solution: ['$1 + 2\\ln x = \\ln e + \\ln x^2 = \\ln(ex^2)$, so $1 + x^2 = ex^2$.', '$x^2(e - 1) = 1$, so $x^2 = \\dfrac{1}{e - 1} = 0.5819\\ldots$', '$\\ln x$ needs $x > 0$, so take the positive root: $x = 0.7628\\ldots$', '$x = 0.763$ (3 s.f.)']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'An investment of $1000$ dollars earns $5\\%$ compound interest, so after $n$ years it is worth $1000 \\times 1.05^n$ dollars. Find the smallest whole number of years after which it is worth more than $2500$ dollars.',
      answer: {type: 'number', value: 19, unit: 'years'},
      hint: 'Write an inequality, divide by $1000$, then take logs. The answer must be a whole number that makes the inequality true.',
      solution: ['$1000 \\times 1.05^n > 2500$, so $1.05^n > 2.5$', '$n\\ln 1.05 > \\ln 2.5$, and $\\ln 1.05 > 0$, so $n > \\dfrac{\\ln 2.5}{\\ln 1.05} = 18.780\\ldots$', 'After $18$ years it is not yet enough, so the smallest whole number is $n = 19$ years.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The variables $x$ and $y$ satisfy the equation $y = Kx^n$, where $K$ and $n$ are constants. The graph of $\\ln y$ against $\\ln x$ is a straight line passing through the points $(0.5, 2.2)$ and $(2.5, 1)$, as shown. Find the value of $n$.',
      figure: logLine([0.5, 2.2], [2.5, 1], '\\ln x'),
      answer: {type: 'number', value: -0.6},
      hint: 'Take logs of $y = Kx^n$. Which part of $\\ln y = \\ln K + n\\ln x$ is the gradient?',
      solution: ['$\\ln y = \\ln K + n\\ln x$, so the gradient of the line is $n$.', '$n = \\dfrac{1 - 2.2}{2.5 - 0.5} = \\dfrac{-1.2}{2} = -0.6$']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'For the same graph, $y = Kx^n$ and the line of $\\ln y$ against $\\ln x$ passes through $(0.5, 2.2)$ and $(2.5, 1)$, with gradient $-0.6$. Find the value of $K$, correct to 3 significant figures.',
      figure: logLine([0.5, 2.2], [2.5, 1], '\\ln x'),
      answer: {type: 'number', value: Math.exp(2.5), sf: 3},
      hint: 'Substitute one point into $\\ln y = \\ln K - 0.6\\ln x$. The intercept you find is $\\ln K$, not $K$.',
      solution: ['$2.2 = \\ln K - 0.6 \\times 0.5$, so $\\ln K = 2.2 + 0.3 = 2.5$', '$K = e^{2.5} = 12.182\\ldots$', '$K = 12.2$ (3 s.f.)']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The variables $x$ and $y$ satisfy $y = 4 \\times 3^x$. Which graph is a straight line, and what is its gradient?',
      answer: {type: 'mcq', choices: ['$\\ln y$ against $x$, gradient $\\ln 3$', '$\\ln y$ against $\\ln x$, gradient $3$', '$\\ln y$ against $x$, gradient $3$', '$\\ln y$ against $x$, gradient $\\ln 4$'], correct: 0,
        why: {1: 'That is the graph for a power of $x$, like $y = kx^n$. Here $x$ is the power, so plot $\\ln y$ against $x$ itself.',
          2: 'Taking logs gives $x\\ln 3$, so the gradient is $\\ln 3$, not $3$.',
          3: '$\\ln 4$ is the constant term: it is the intercept, not the gradient.'}},
      hint: 'Take $\\ln$ of both sides and compare with $Y = c + mX$.',
      solution: ['$\\ln y = \\ln 4 + \\ln(3^x) = \\ln 4 + x\\ln 3$', 'This is a straight line in $x$ and $\\ln y$, with gradient $\\ln 3$ and intercept $\\ln 4$.']
    },
    {
      id: 'q18', level: 3, calc: true,
      prompt: 'The variables $x$ and $y$ satisfy the equation $y = Ab^x$, where $A$ and $b$ are constants. The graph of $\\ln y$ against $x$ is a straight line passing through the points $(2, 2.2)$ and $(6, 3.4)$, as shown. Find the value of $A$, correct to 3 significant figures.',
      figure: logLine([2, 2.2], [6, 3.4], 'x'),
      answer: {type: 'number', value: Math.exp(1.6), sf: 3},
      hint: 'Taking logs gives $\\ln y = \\ln A + x\\ln b$. Find the gradient, then use a point to find the intercept $\\ln A$.',
      solution: ['Gradient: $\\ln b = \\dfrac{3.4 - 2.2}{6 - 2} = 0.3$', 'Substitute $(2, 2.2)$: $2.2 = \\ln A + 0.3 \\times 2$, so $\\ln A = 1.6$', '$A = e^{1.6} = 4.9530\\ldots$, so $A = 4.95$ (3 s.f.)']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // a^x = b, e^(kx) = b or ln(px + q) = c, to 3 s.f.
      id: 'g-power', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 't']), kind = r.pick(['pow', 'pow', 'exp', 'ln']);
        if (kind === 'pow') {
          const a = r.int(2, 9);
          let b = r.int(3, 150);
          while (nice(L(b) / L(a))) b++;
          const x = L(b) / L(a);
          return {
            level: 1, calc: true,
            prompt: `Solve the equation $${a}^${v} = ${b}$, giving your answer correct to 3 significant figures.`,
            answer: {type: 'number', value: x, sf: 3},
            hint: `Take $\\ln$ of both sides, then use the power law to bring $${v}$ down from the power.`,
            solution: [`$\\ln(${a}^${v}) = \\ln ${b}$, so $${v}\\ln ${a} = \\ln ${b}$`, `$${v} = \\dfrac{\\ln ${b}}{\\ln ${a}} = ${calc(x)}$`, `$${v} = ${s3(x)}$ (3 s.f.)`]
          };
        }
        if (kind === 'exp') {
          const k = r.pick([2, 3, 4, 5, -2, -3, 0.5]);
          const b = k > 0 ? r.int(2, 40) : r.pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.05]);
          const x = L(b) / k, kv = k === 0.5 ? `\\frac{1}{2}${v}` : `${k}${v}`, B = tex.num(b);
          return {
            level: 1, calc: true,
            prompt: `Solve the equation $e^{${kv}} = ${B}$, giving your answer correct to 3 significant figures.`,
            answer: {type: 'number', value: x, sf: 3},
            hint: `Take $\\ln$ of both sides. $\\ln$ undoes $e$, so $\\ln(e^{${kv}}) = ${kv}$.`,
            solution: [`$\\ln(e^{${kv}}) = \\ln ${B}$, so $${kv} = \\ln ${B}$`,
              `$${v} = ${k === 0.5 ? `2\\ln ${B}` : `\\dfrac{\\ln ${B}}{${k}}`} = ${calc(x)}$`, `$${v} = ${s3(x)}$ (3 s.f.)`]
          };
        }
        const p = r.int(1, 3), q = r.int(-4, 5), c = r.pick([0.5, 1, 1.5, 2, 2.5, 3]);
        const inner = tex.poly([p, q], v), E = eTo(c), x = (Math.exp(c) - q) / p;
        const lines = [`$${inner} = ${E}$`];
        if (p === 1 && q === 0) lines[0] = `$${v} = ${E} = ${calc(x)}$`;
        if (q !== 0) lines.push(`$${p === 1 ? '' : p}${v} = ${E} ${q > 0 ? '-' : '+'} ${Math.abs(q)} = ${calc(Math.exp(c) - q)}$`);
        if (p !== 1) lines.push(`$${v} = \\dfrac{${q !== 0 ? calc(Math.exp(c) - q) : E}}{${p}} = ${calc(x)}$`);
        lines.push(`$${v} = ${s3(x)}$ (3 s.f.)`);
        return {
          level: 1, calc: true,
          prompt: `Solve the equation $\\ln(${inner}) = ${tex.num(c)}$, giving your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: x, sf: 3},
          hint: '$\\ln$ and $e$ undo each other: if $\\ln A = c$, then $A = e^c$. Use that to remove the log.',
          solution: lines
        };
      }
    },
    {
      // Combine logs into a single ln k with the three laws
      id: 'g-laws', level: 1,
      make(r) {
        const kind = r.pick(['mult', 'div', 'pow', 'half']);
        let expr, k, steps;
        if (kind === 'mult') {
          const m = r.pick([2, 3]), a = r.int(2, m === 3 ? 4 : 6), b = r.int(2, 7), A = a ** m;
          k = A * b; expr = `${m}\\ln ${a} + \\ln ${b}`;
          steps = [`Power law: $${m}\\ln ${a} = \\ln ${a}^{${m}} = \\ln ${A}$`, `$\\ln ${A} + \\ln ${b} = \\ln(${A} \\times ${b}) = \\ln ${k}$`];
        } else if (kind === 'div') {
          const a = r.pick([4, 6, 8, 9, 10, 12]);
          let b = r.int(2, 9), divs = [];
          for (;;) {
            divs = [];
            for (let d = 2; d < a * b; d++) if ((a * b) % d === 0 && d !== a && d !== b) divs.push(d);
            if (divs.length) break;
            b++;   // e.g. 9 and 3: 27 has no other divisor
          }
          const ab = a * b;
          const c = r.pick(divs);
          k = ab / c; expr = `\\ln ${a} + \\ln ${b} - \\ln ${c}`;
          steps = [`$\\ln ${a} + \\ln ${b} = \\ln(${a} \\times ${b}) = \\ln ${ab}$`, `$\\ln ${ab} - \\ln ${c} = \\ln\\left(\\dfrac{${ab}}{${c}}\\right) = \\ln ${k}$`];
        } else if (kind === 'pow') {
          const m = r.pick([2, 3]), a = r.pick(m === 2 ? [4, 6, 8, 9, 10, 12] : [2, 3, 4, 6]), A = a ** m;
          const divs = [];
          for (let d = 2; d < A; d++) if (A % d === 0 && d !== a) divs.push(d);
          const b = r.pick(divs);
          k = A / b; expr = `${m}\\ln ${a} - \\ln ${b}`;
          steps = [`Power law: $${m}\\ln ${a} = \\ln ${a}^{${m}} = \\ln ${A}$`, `$\\ln ${A} - \\ln ${b} = \\ln\\left(\\dfrac{${A}}{${b}}\\right) = \\ln ${k}$`];
        } else {
          const s = r.int(2, 9), b = r.int(2, 6), S = s * s;
          k = s * b; expr = `\\tfrac{1}{2}\\ln ${S} + \\ln ${b}`;
          steps = [`Power law: $\\tfrac{1}{2}\\ln ${S} = \\ln ${S}^{\\frac{1}{2}} = \\ln ${s}$`, `$\\ln ${s} + \\ln ${b} = \\ln(${s} \\times ${b}) = \\ln ${k}$`];
        }
        const asY = r.chance(0.4);
        return {
          level: 1, calc: false,
          prompt: asY ? `Given that $\\ln y = ${expr}$, find the value of $y$.` : `Express $${expr}$ as a single logarithm $\\ln k$, and state the value of $k$.`,
          answer: {type: 'number', value: k},
          hint: 'Use the power law first, so that every term is a single $\\ln$. Then adding logs multiplies the numbers inside, and subtracting divides them.',
          solution: [...steps, asY ? `So $\\ln y = \\ln ${k}$ and $y = ${k}$.` : `So $k = ${k}$.`]
        };
      }
    },
    {
      // c × a^(px + q) (+ s) = d: isolate the power, then take logs
      id: 'g-isolate', level: 2,
      make(r) {
        const base = r.pick([2, 3, 5, 'e']), p = r.pick([1, 1, 2, 3]), q = r.int(-2, 2);
        const c = r.int(2, 7), s = r.chance(0.35) ? r.nonzero(-9, 9) : 0;
        const lnB = base === 'e' ? 1 : L(base);
        let N = r.int(Math.max(c + 1, Math.abs(s) + 1), 15 * c), x = 0;
        for (;;) {
          x = (L(N / c) / lnB - q) / p;
          if (!nice(x) && Math.abs(x) > 0.05 && !nice(L(N / c) / lnB)) break;
          N++;
        }
        const d = N + s, ex = tex.poly([p, q], 'x'), justX = p === 1 && q === 0;
        const pw = base === 'e' ? `e^{${ex}}` : `${base}^{${ex}}`;
        const lhs = `${c}${base === 'e' ? '' : ' \\times '}${pw}${s ? ` ${s > 0 ? '+' : '-'} ${Math.abs(s)}` : ''}`;
        const g = gcd(N, c), R = N % c === 0 ? `${N / c}` : `\\dfrac{${N / g}}{${c / g}}`;
        const lnR = N % c === 0 ? `\\ln ${N / c}` : `\\ln\\left(${R}\\right)`;
        const lb = L(N / c) / lnB;
        const sol = [];
        if (s) sol.push(`$${c}${base === 'e' ? '' : ' \\times '}${pw} = ${d} ${s > 0 ? '-' : '+'} ${Math.abs(s)} = ${N}$`);
        sol.push(`Divide by $${c}$: $${pw} = ${R}$`);
        if (base === 'e') sol.push(`$${ex} = ${lnR} = ${calc(lb)}$`);
        else sol.push(`$${justX ? 'x' : `(${ex})`}\\ln ${base} = ${lnR}$, so $${ex} = \\dfrac{${lnR}}{\\ln ${base}} = ${calc(lb)}$`);
        if (!justX) {
          const top = q ? `${calc(lb)} ${q > 0 ? '-' : '+'} ${Math.abs(q)}` : calc(lb);
          sol.push(`$x = ${p === 1 ? top : `\\dfrac{${top}}{${p}}`} = ${calc(x)}$`);
        }
        sol.push(`$x = ${s3(x)}$ (3 s.f.)`);
        return {
          level: 2, calc: true,
          prompt: `Solve the equation $${lhs} = ${d}$, giving your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: x, sf: 3},
          hint: s ? `Get the power on its own first: ${s > 0 ? 'subtract' : 'add'} $${Math.abs(s)}$, then divide by $${c}$. Only then take logs.`
            : `Get the power on its own first by dividing both sides by $${c}$. Only then take logs.`,
          solution: sol
        };
      }
    },
    {
      // a^(αx + β) = b^(γx + δ): logs give a linear equation
      id: 'g-two-bases', level: 2,
      make(r) {
        let a, b, al, ga, be, de, x;
        do {
          [a, b] = r.shuffle([2, 3, 5, 7]).slice(0, 2);
          al = r.pick([1, 1, 2]); ga = r.pick([1, 2, 3]); be = r.int(-3, 3); de = r.int(-3, 3);
          if (be === 0 && de === 0) de = r.pick([1, -1, 2]);
          x = (de * L(b) - be * L(a)) / (al * L(a) - ga * L(b));
        } while (Math.abs(al * L(a) - ga * L(b)) < 0.25 || Math.abs(x) < 0.05 || Math.abs(x) > 30 || nice(x));
        const e1 = tex.poly([al, be], 'x'), e2 = tex.poly([ga, de], 'x');
        const side = (co, k, base, e) => (k === 0 ? `${co === 1 ? '' : co}x\\ln ${base}` : `(${e})\\ln ${base}`);
        const open = (co, k, base) => `${co === 1 ? '' : co}x\\ln ${base}${k ? lnT(k, base, false) : ''}`;
        const numT = [[de, b], [-be, a]].filter(([c]) => c !== 0).map(([c, base], i) => lnT(c, base, i === 0)).join('');
        const denT = `${lnT(al, a)}${lnT(-ga, b, false)}`;
        const sol = [`Take $\\ln$ of both sides: $${side(al, be, a, e1)} = ${side(ga, de, b, e2)}$`];
        if (be !== 0 || de !== 0) sol.push(`Expand: $${open(al, be, a)} = ${open(ga, de, b)}$`);
        sol.push(`Collect the $x$ terms: $x(${denT}) = ${numT}$`, `$x = \\dfrac{${numT}}{${denT}} = ${calc(x)}$`, `$x = ${s3(x)}$ (3 s.f.)`);
        return {
          level: 2, calc: true,
          prompt: r.chance(0.5) ? `Solve the equation $${a}^{${e1}} = ${b}^{${e2}}$, giving $x$ correct to 3 significant figures.`
            : `Use logarithms to solve $${a}^{${e1}} = ${b}^{${e2}}$. Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: x, sf: 3},
          hint: 'Take $\\ln$ of both sides and bring each power down as a whole bracket. Then it is a linear equation in $x$.',
          solution: sol
        };
      }
    },
    {
      // a^(2x) − S·a^x + P = 0 with whole-number solutions
      id: 'g-hidden-2', level: 2,
      make(r) {
        const a = r.pick([2, 2, 3, 3, 4, 5, 6]);
        const [m1, m2] = r.shuffle(a === 2 ? [1, 2, 3, 4, 5] : a === 3 ? [1, 2, 3, 4] : a === 4 ? [1, 2, 3] : [1, 2, 3].slice(0, a === 5 ? 3 : 2)).slice(0, 2).sort((p, q) => p - q);
        const u1 = a ** m1, u2 = a ** m2, S = u1 + u2, P = u1 * u2;
        const sq = r.chance(0.5), first = sq ? `${a * a}^x` : `${a}^{2x}`;
        const mid = r.chance(0.5) ? `${S}(${a}^x)` : `${S} \\times ${a}^x`;
        const root = (u, m) => (m === 1 ? `$${a}^x = ${a}$ gives $x = 1$` : `$${a}^x = ${u} = ${a}^{${m}}$ gives $x = ${m}$`);
        return {
          level: 2, calc: false,
          prompt: `Solve the equation $${first} - ${mid} + ${P} = 0$.`,
          answer: {type: 'set', values: [m1, m2]},
          hint: `Let $u = ${a}^x$. Then $${first} = (${a}^x)^2 = u^2$, so the equation is a quadratic in $u$.`,
          solution: [`With $u = ${a}^x$: $u^2 - ${S}u + ${P} = 0$`, `$(u - ${u1})(u - ${u2}) = 0$, so $u = ${u1}$ or $u = ${u2}$`, `${root(u1, m1)}; ${root(u2, m2)}.`]
        };
      }
    },
    {
      // A quadratic in e^x (sometimes written e^x + C e^(−x) = −B); reject a negative root
      id: 'g-hidden-e', level: 3,
      make(r) {
        const u1 = r.int(2, 9);
        const u2 = r.pick([-6, -5, -4, -3, -2, -1, 2, 3, 4, 5, 6, 7, 8, 9].filter(u => u !== u1 && u !== -u1));
        const B = -(u1 + u2), C = u1 * u2, recip = r.chance(0.5);
        const cT = ` ${C > 0 ? '+' : '-'} ${Math.abs(C)}`;
        const quad = `e^{2x}${term(B, 'e^x')}${cT} = 0`;
        const rhs = -B === 1 ? 'e^x' : -B === -1 ? '-e^x' : `${-B}e^x`;
        const eq = recip ? `e^x${cT}e^{-x} = ${-B}` : quad;
        const sol = [];
        if (recip) sol.push(`Multiply every term by $e^x$: $e^{2x}${cT} = ${rhs}$, so $${quad}$`);
        sol.push(`With $u = e^x$: $u^2${term(B, 'u')}${cT} = 0$, so $(u - ${u1})(u ${u2 < 0 ? '+' : '-'} ${Math.abs(u2)}) = 0$`);
        if (u2 < 0) sol.push(`$e^x = ${u2}$ has no solution, because $e^x > 0$ for every $x$.`, `$e^x = ${u1}$, so $x = \\ln ${u1} = ${s3(L(u1))}$ (3 s.f.)`);
        else sol.push(`$e^x = ${u1}$ or $e^x = ${u2}$`, `$x = \\ln ${u1} = ${s3(L(u1))}$ or $x = \\ln ${u2} = ${s3(L(u2))}$ (3 s.f.)`);
        return {
          level: 3, calc: true,
          prompt: u2 < 0 ? `Solve the equation $${eq}$, giving your answer correct to 3 significant figures.`
            : `Solve the equation $${eq}$, giving all solutions correct to 3 significant figures.`,
          answer: u2 < 0 ? {type: 'number', value: L(u1), sf: 3} : {type: 'set', values: [L(u1), L(u2)], sf: 3},
          hint: recip ? 'Multiply every term by $e^x$ (remember $e^x \\times e^{-x} = 1$), then let $u = e^x$. Can $e^x$ be negative?'
            : 'Let $u = e^x$, so $e^{2x} = u^2$ and the equation is a quadratic in $u$. Can $e^x$ be negative?',
          solution: sol
        };
      }
    },
    {
      // Growth and decay in context: the least whole number for an inequality
      id: 'g-inequality', level: 3,
      make(r) {
        const ctx = r.pick(['bacteria', 'money', 'decay', 'cool']);
        let o;
        for (;;) {
          if (ctx === 'bacteria') {
            const N0 = r.pick([100, 200, 250, 400, 500]), g = r.pick([1.2, 1.3, 1.4, 1.5, 1.6]), R = r.pick([10, 20, 25, 40, 50]);
            const T = N0 * R, B = L(R) / L(g);
            o = {B, unit: 'hours',
              prompt: `The number of bacteria in a culture is modelled by $N = ${N0} \\times ${tex.num(g)}^t$, where $t$ is the time in hours. Find the smallest whole number of hours after which $N$ is greater than $${tex.num(T)}$.`,
              sol: [`$${N0} \\times ${tex.num(g)}^t > ${tex.num(T)}$, so $${tex.num(g)}^t > ${R}$`, `$t\\ln ${tex.num(g)} > \\ln ${R}$, and $\\ln ${tex.num(g)} > 0$, so $t > \\dfrac{\\ln ${R}}{\\ln ${tex.num(g)}} = ${calc(B)}$`]};
          } else if (ctx === 'money') {
            const P = r.pick([500, 800, 1000, 2000, 5000]), rate = r.pick([3, 4, 5, 6, 8]), M = r.pick([1.5, 2, 3]);
            const g = tex.num(1 + rate / 100), T = P * M, B = L(M) / L(1 + rate / 100);
            o = {B, unit: 'years',
              prompt: `An investment of $${tex.num(P)}$ dollars earns $${rate}\\%$ compound interest, so after $t$ years it is worth $${tex.num(P)} \\times ${g}^t$ dollars. Find the smallest whole number of years after which it is worth more than $${tex.num(T)}$ dollars.`,
              sol: [`$${tex.num(P)} \\times ${g}^t > ${tex.num(T)}$, so $${g}^t > ${tex.num(M)}$`, `$t\\ln ${g} > \\ln ${tex.num(M)}$, and $\\ln ${g} > 0$, so $t > \\dfrac{\\ln ${tex.num(M)}}{\\ln ${g}} = ${calc(B)}$`]};
          } else if (ctx === 'decay') {
            const m0 = r.pick([40, 60, 80, 120, 200]), d = r.pick([0.75, 0.8, 0.85, 0.9, 0.95]), F = r.pick([0.05, 0.1, 0.2, 0.25]);
            const T = roundTo(m0 * F, 2), B = L(F) / L(d);
            o = {B, unit: 'years',
              prompt: `A radioactive sample has mass $m = ${m0} \\times ${tex.num(d)}^t$ grams after $t$ years. Find the least whole number of years after which the mass is less than $${tex.num(T)}$ grams.`,
              sol: [`$${m0} \\times ${tex.num(d)}^t < ${tex.num(T)}$, so $${tex.num(d)}^t < ${tex.num(F)}$, and $t\\ln ${tex.num(d)} < \\ln ${tex.num(F)}$`,
                `$\\ln ${tex.num(d)} < 0$, so dividing by it reverses the inequality: $t > \\dfrac{\\ln ${tex.num(F)}}{\\ln ${tex.num(d)}} = ${calc(B)}$`]};
          } else {
            const A = r.pick([60, 70, 75, 80]), k = r.pick([0.05, 0.08, 0.1, 0.2]), T1 = r.pick([30, 35, 40, 45]);
            const F = tex.frac(T1 - 20, A), B = L(A / (T1 - 20)) / k, K = tex.num(k);
            o = {B, unit: 'minutes',
              prompt: `A cup of tea cools so that its temperature after $t$ minutes is $\\theta = 20 + ${A}e^{-${K}t}$ degrees Celsius. Find the least whole number of minutes after which the temperature is below $${T1}$ degrees Celsius.`,
              sol: [`$20 + ${A}e^{-${K}t} < ${T1}$, so $e^{-${K}t} < ${F}$ and $-${K}t < \\ln ${F}$`,
                `Dividing by $-${K}$, which is negative, reverses the inequality: $t > ${calc(B)}$`]};
          }
          const f = o.B - Math.floor(o.B);
          if (f > 0.03 && f < 0.97) break;
        }
        const n = Math.ceil(o.B), down = ctx === 'decay' || ctx === 'cool';
        return {
          level: 3, calc: true,
          prompt: o.prompt,
          answer: {type: 'number', value: n, unit: o.unit},
          hint: down ? 'Isolate the power, then take logs. The log of a number between $0$ and $1$ is negative, so watch the inequality sign when you divide.'
            : 'Write an inequality, isolate the power, then take logs. The answer must be a whole number that makes the inequality true.',
          solution: [...o.sol, `The least whole number that works is $${n}$ ${o.unit}.`]
        };
      }
    },
    {
      // Constants of y = Kx^n or y = Ka^x from two points on a straight-line log graph
      id: 'g-loggraph', level: 3,
      make(r) {
        const power = r.chance(0.5);
        const [K, n] = power ? r.pick([['K', 'n'], ['A', 'n'], ['a', 'b']]) : r.pick([['K', 'a'], ['A', 'b'], ['k', 'b']]);
        let g, X1, X2, c, Y1, Y2;
        do {
          g = power ? r.pick([0.4, 0.6, 0.8, 1.2, 1.4, 1.6, 1.8, 2.4, -0.4, -0.6, -0.8, -1.2, -1.6])
            : r.pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.9, -0.2, -0.3, -0.4, -0.5]);
          X1 = power ? r.pick([0.5, 1, 1.5]) : r.int(1, 3);
          X2 = X1 + (power ? r.pick([1.5, 2, 2.5, 3]) : r.int(2, 4));
          // intercept chosen so that both points lie between 0.2 and 6.5 (the loop re-picks when that is impossible)
          const lo = Math.max(0.3, 0.2 - g * X1, 0.2 - g * X2), hi = Math.min(4.5, 6.5 - g * X1, 6.5 - g * X2);
          const cLo = Math.ceil(lo * 10 - 1e-9), cHi = Math.floor(hi * 10 + 1e-9);
          c = cLo <= cHi ? r.int(cLo, cHi) / 10 : -1;
          Y1 = roundTo(c + g * X1, 2); Y2 = roundTo(c + g * X2, 2);
        } while (c < 0 || Math.min(Y1, Y2) < 0.2 || Math.max(Y1, Y2) > 6.5);
        const askGrad = r.chance(0.5), dY = roundTo(Y2 - Y1, 2), dX = roundTo(X2 - X1, 2);
        const grad = power ? n : `\\ln ${n}`, X = power ? '\\ln x' : 'x';
        const model = power ? `${K}x^${n}` : `${K}${n}^x`;
        const sol = [power ? `Take logs: $\\ln y = \\ln ${K} + ${n}\\ln x$, a straight line with gradient $${n}$ and intercept $\\ln ${K}$.`
          : `Take logs: $\\ln y = \\ln ${K} + x\\ln ${n}$, a straight line with gradient $\\ln ${n}$ and intercept $\\ln ${K}$.`,
        `Gradient: $${grad} = \\dfrac{${tex.num(Y2)} - ${tex.num(Y1)}}{${tex.num(X2)} - ${tex.num(X1)}} = \\dfrac{${tex.num(dY)}}{${tex.num(dX)}} = ${tex.num(g)}$`];
        let answer, what;
        if (askGrad && power) {
          answer = {type: 'number', value: g}; what = `$${n}$`;
        } else if (askGrad) {
          answer = {type: 'number', value: Math.exp(g), sf: 3}; what = `$${n}$, correct to 3 significant figures`;
          sol.push(`$${n} = e^{${tex.num(g)}} = ${calc(Math.exp(g))}$, so $${n} = ${s3(Math.exp(g))}$ (3 s.f.)`);
        } else {
          answer = {type: 'number', value: Math.exp(c), sf: 3}; what = `$${K}$, correct to 3 significant figures`;
          sol.push(`Substitute $(${tex.num(X1)}, ${tex.num(Y1)})$: $\\ln ${K} = ${tex.num(Y1)} - ${par(g)} \\times ${tex.num(X1)} = ${tex.num(c)}$`,
            `$${K} = ${eTo(c)} = ${calc(Math.exp(c))}$, so $${K} = ${s3(Math.exp(c))}$ (3 s.f.)`);
        }
        return {
          level: 3, calc: !(askGrad && power),
          prompt: `The variables $x$ and $y$ satisfy the equation $y = ${model}$, where $${K}$ and $${n}$ are constants. The graph of $\\ln y$ against $${X}$ is a straight line passing through the points $(${tex.num(X1)}, ${tex.num(Y1)})$ and $(${tex.num(X2)}, ${tex.num(Y2)})$, as shown. Find the value of ${what}.`,
          figure: logLine([X1, Y1], [X2, Y2], X),
          answer,
          hint: askGrad ? `Take logs of $y = ${model}$ and compare with $Y = c + mX$. Which part is the gradient?`
            : `Take logs of $y = ${model}$. After finding the gradient, substitute a point: the intercept is $\\ln ${K}$, not $${K}$.`,
          solution: sol
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running pictures: y = 2^x meeting y = 10; e^(kx) with k animated, reflected into ln x; 0.6^x below 0.2;
  // the log-log line through (0.4, 1.8) and (2.4, 4.8); the exam line through (1, 2.3) and (4, 3.5).
  // Curves blue, ln x and key points pink, given points yellow.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-1.5, 4.8, -1.5, 17.5], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'What power of two makes ten? Here’s y equals two to the x, and the line y equals ten.',
            do: [{title: 'Logarithms and exponentials'}, {math: '2^x = 10', id: 'q'},
              {draw: [{fn: '2^x', color: 'blue', label: '$y = 2^x$', labelAt: 1.6, anchor: 'nw'}, {fn: '10', color: 'yellow', label: '$y = 10$', labelAt: 1.2, anchor: 'n'}]}]},
          {say: 'Two cubed is eight and two to the four is sixteen, so x is between three and four.',
            do: [{draw: [{point: [3, 8], color: 'green', label: '$(3, 8)$', anchor: 'w'}, {point: [4, 16], color: 'green', label: '$(4, 16)$', anchor: 'w'}]},
              {math: '2^3 = 8, \\quad 2^4 = 16', id: 'b'}]},
          {say: 'Logarithms find it: x is log base two of ten, about three point three two.',
            do: [{draw: [{point: [3.3219, 10], color: 'pink'}, {seg: [[3.3219, 10], [3.3219, 0]], color: 'pink', dashed: true}]},
              {math: 'x = \\log_2 10 \\approx 3.32', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Logs undo powers',
        layout: 'board',
        beats: [
          {say: 'A logarithm is a power. Log base a of b is the power you raise a to, to get b.',
            do: [{title: 'A logarithm is a power'}, {math: '\\log_a b = c \\iff a^c = b', id: 'def'}]},
          {say: 'So log base two of eight is three, because two cubed is eight.',
            do: [{math: '\\log_2 8 = 3 \\quad\\text{because}\\quad 2^3 = 8', id: 'e1'}]},
          {say: 'The l n button is log base e, about two point seven one eight: the natural log.',
            do: [{math: '\\ln x = \\log_e x', id: 'ln', note: '$e \\approx 2.718$'}]},
          {say: 'Multiplying powers adds indices, so logs turn multiplying into adding, and dividing into subtracting.',
            do: [{math: '\\ln(ab) = \\ln a + \\ln b', id: 'l1'}, {math: '\\ln\\left(\\tfrac{a}{b}\\right) = \\ln a - \\ln b', id: 'l2'}]},
          {say: 'The power law brings a power down: l n of a to the n is n l n a.',
            do: [{math: '\\ln(a^n) = n\\ln a', id: 'l3', note: 'the power comes down'}, {box: 'l3'}]},
          {say: 'But there’s no law for the log of a sum.',
            do: [{math: '\\ln(a + b) \\ne \\ln a + \\ln b', id: 'w', note: 'no law for a sum'}]}
        ]
      },
      {
        chapter: 'e and ln',
        layout: 'split',
        figure: {view: [-3, 4.5, -2.6, 5], equal: true, axes: true, grid: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Here’s y equals e to the x. It passes through nought, one, since any number to the power nought is one.',
            do: [{title: 'Graphs of $e^{kx}$ and $\\ln x$'}, {math: 'y = e^{x}', id: 'eq'},
              {draw: [{fn: 'e^(kx)', params: {k: 1}, id: 'E', color: 'blue'}, {point: [0, 1], color: 'yellow', label: '$(0, 1)$', anchor: 'w'}]}]},
          {say: 'Leftwards, it creeps towards the x axis but never reaches it: e to the x is always positive.',
            do: [{text: 'Asymptote $y = 0$: $e^x > 0$ for every $x$.', id: 't1'}, {highlight: 'E'}]},
          {say: 'A negative k reflects it in the y axis: e to the minus x falls towards zero.',
            do: [{animate: {id: 'E', to: {params: {k: -1}}, dur: 1.8}}, {replace: 'eq', math: 'y = e^{-x}'}]},
          {say: 'Reflect e to the x in the line y equals x to get l n x, its inverse.',
            do: [{animate: {id: 'E', to: {params: {k: 1}}, dur: 1.2}}, {replace: 'eq', math: '\\cblue{y = e^{x}} \\quad \\cpink{y = \\ln x}'},
              {draw: [{fn: 'x', color: 'muted', dashed: true, label: '$y = x$'}, {fn: 'ln(x)', domain: [0.02, 4.6], color: 'pink', label: '$y = \\ln x$'}]}]},
          {say: 'l n x passes through one, nought, and exists only for positive x.',
            do: [{draw: {point: [1, 0], color: 'yellow', label: '$(1, 0)$', anchor: 'se'}}, {math: 'e^{\\ln x} = x, \\quad \\ln(e^{x}) = x', id: 'inv'}]}
        ]
      },
      {
        chapter: 'The unknown in a power',
        layout: 'board',
        beats: [
          {say: 'Solve five to the x equals thirty. The unknown is in the power, so take l n of both sides.',
            do: [{title: 'The unknown in a power'}, {math: '5^x = 30', id: 'q'}, {math: '\\ln(5^x) = \\ln 30', id: 's1'}]},
          {say: 'The power law brings x down. Then divide by l n five.',
            do: [{math: 'x\\ln 5 = \\ln 30', id: 's2', note: 'power law'}, {math: 'x = \\dfrac{\\ln 30}{\\ln 5} = 2.11', id: 'ans', note: '3 s.f.'}, {box: 'ans'}]},
          {say: 'Check: five squared is twenty five, so just over two makes sense.',
            do: [{text: 'Check: $5^2 = 25$, so $x$ is just over $2$.', tone: 'good'}]},
          {say: 'With a number in front, divide first: two to the x is four, so x is two.',
            do: [{clear: 'board'}, {math: '3 \\times 2^x = 12', id: 'q2'}, {math: '2^x = 4 \\quad\\Rightarrow\\quad x = 2', id: 'a2', note: 'divide by $3$ first'}]},
          {say: 'Don’t merge it into six to the x. Six squared is thirty six, not twelve.',
            do: [{math: '6^x = 12', id: 'w', note: 'wrong: $3 \\times 2^x \\ne 6^x$'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Two bases',
        layout: 'board',
        beats: [
          {say: 'Different bases? Take logs anyway. Solve three to the power x plus one equals four to the power two x minus one.',
            do: [{title: 'Two different bases'}, {math: '3^{x+1} = 4^{2x-1}', id: 'q'}]},
          {say: 'Each bracket comes down whole, giving a linear equation in x.',
            do: [{math: '(x + 1)\\ln 3 = (2x - 1)\\ln 4', id: 's1', note: 'linear in $x$'}]},
          {say: 'Expand, then collect the x terms on one side.',
            do: [{math: 'x\\ln 3 + \\ln 3 = 2x\\ln 4 - \\ln 4', id: 's2'}, {math: '\\ln 3 + \\ln 4 = x(2\\ln 4 - \\ln 3)', id: 's3'}]},
          {say: 'Divide: x is one point four eight, to three significant figures.',
            do: [{math: 'x = \\dfrac{\\ln 3 + \\ln 4}{2\\ln 4 - \\ln 3} = 1.48', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Solve two to the power x plus one equals three to the power x.',
            do: [{clear: 'board'}, {math: '2^{x+1} = 3^x', id: 't'}, {try: 'Solve $2^{x+1} = 3^x$, giving $x$ correct to 3 significant figures.', seconds: 9}]},
          {say: 'x plus one, times l n two, equals x l n three. So x is one point seven one.',
            do: [{answer: '$(x + 1)\\ln 2 = x\\ln 3$, so $x = \\dfrac{\\ln 2}{\\ln 3 - \\ln 2} = 1.71$'}]}
        ]
      },
      {
        chapter: 'Inequalities',
        layout: 'split',
        figure: {view: [-0.8, 6.2, -0.2, 1.4], axes: true, grid: true, ticks: [1, 0.2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'One trap with inequalities. Solve nought point six to the x is less than nought point two.',
            do: [{title: 'Inequalities'}, {math: '0.6^x < 0.2', id: 'q'},
              {draw: [{fn: '0.6^x', color: 'blue', label: '$y = 0.6^x$', labelAt: 1.2, anchor: 'ne'}, {fn: '0.2', color: 'yellow', label: '$y = 0.2$', labelAt: 5.2, anchor: 'n'}]}]},
          {say: 'Taking logs keeps the sign, because l n is an increasing function.',
            do: [{math: 'x\\ln 0.6 < \\ln 0.2', id: 's1'}]},
          {say: 'But l n nought point six is negative, so dividing by it reverses the inequality.',
            do: [{math: '\\ln 0.6 \\approx -0.511', id: 's2', note: 'negative: flip the sign'}]},
          {say: 'So x is greater than three point one five. The curve is below the line only on the right.',
            do: [{math: 'x > \\dfrac{\\ln 0.2}{\\ln 0.6} = 3.15', id: 'ans'}, {box: 'ans'},
              {draw: [{point: [3.1507, 0.2], color: 'pink'}, {seg: [[3.1507, 0.2], [3.1507, 0]], color: 'pink', dashed: true}, {seg: [[3.1507, 0], [6, 0]], color: 'green'}]}]}
        ]
      },
      {
        chapter: 'Straight-line graphs',
        layout: 'split',
        figure: {view: [-0.9, 3.2, -0.6, 5.8], axes: true, grid: true, ticks: 1, axisLabels: ['\\ln x', '\\ln y']},
        beats: [
          {say: 'Experiments often suggest a rule like y equals K x to the n, with K and n unknown.',
            do: [{title: 'Curves into straight lines'}, {math: 'y = Kx^n', id: 'm'}]},
          {say: 'Take logs: l n y equals l n K plus n l n x.',
            do: [{math: '\\ln y = \\ln K + n\\ln x', id: 'lin'}]},
          {say: 'So plot l n y against l n x. It’s a straight line: gradient n, intercept l n K.',
            do: [{text: 'Plot $\\ln y$ against $\\ln x$: gradient $n$, intercept $\\ln K$.', id: 't'},
              {draw: {fn: '1.5x+1.2', domain: [0, 3], color: 'blue'}}]},
          {say: 'This line passes through these two points. The gradient, n, is three over two: one point five.',
            do: [{draw: [{point: [0.4, 1.8], color: 'yellow', label: '$(0.4, 1.8)$', anchor: 'se'}, {point: [2.4, 4.8], color: 'yellow', label: '$(2.4, 4.8)$', anchor: 'nw'}]},
              {math: 'n = \\dfrac{4.8 - 1.8}{2.4 - 0.4} = 1.5', id: 'n'}]},
          {say: 'Substitute a point to find the intercept: l n K is one point two.',
            do: [{draw: {point: [0, 1.2], color: 'pink', label: '$(0, 1.2)$', anchor: 'w'}}, {math: '\\ln K = 1.8 - 1.5 \\times 0.4 = 1.2', id: 'lk'}]},
          {say: 'But that’s l n K, not K. So K is e to the one point two: three point three two.',
            do: [{math: 'K = e^{1.2} = 3.32', id: 'K', note: 'not $K = 1.2$'}, {box: 'K'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.6, 5.4, -0.5, 4.4], axes: true, grid: true, ticks: 1, axisLabels: ['x', '\\ln y']},
        beats: [
          {say: 'Exam style. y equals A b to the x, and the graph of l n y against x passes through these two points.',
            do: [{title: 'Exam-style'}, {text: '$y = Ab^x$. The graph of $\\ln y$ against $x$ passes through $(1, 2.3)$ and $(4, 3.5)$. Find $A$ and $b$.'},
              {draw: [{fn: '0.4x+1.9', domain: [0.5, 4.8], color: 'blue'}, {point: [1, 2.3], color: 'yellow', label: '$(1, 2.3)$', anchor: 'se'}, {point: [4, 3.5], color: 'yellow', label: '$(4, 3.5)$', anchor: 'nw'}]}]},
          {say: 'Here x is the power, so l n y equals l n A plus x l n b.',
            do: [{math: '\\ln y = \\ln A + x\\ln b', id: 'lin', note: 'gradient $\\ln b$'}]},
          {say: 'The gradient is l n b: one point two over three, which is nought point four.',
            do: [{math: '\\ln b = \\dfrac{3.5 - 2.3}{4 - 1} = 0.4', id: 'g'}]},
          {say: 'Your turn. Find A and b, correct to three significant figures.',
            do: [{try: 'Find $A$ and $b$, correct to 3 significant figures.', seconds: 9}]},
          {say: 'l n A is one point nine. So A is six point six nine, and b is one point four nine.',
            do: [{answer: '$\\ln A = 2.3 - 0.4 = 1.9$, so $A = e^{1.9} = 6.69$ and $b = e^{0.4} = 1.49$'},
              {draw: [{point: [0, 1.9], color: 'pink', label: '$(0, 1.9)$', anchor: 'se'}]}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-3, 4.5, -2.6, 5], equal: true, axes: true, grid: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap. Isolate the power, take logs, and let the power law bring the unknown down.',
            do: [{title: 'Recap'}, {list: ['Isolate the power, then take $\\ln$ of both sides', '$\\ln(a^n) = n\\ln a$ brings the unknown down', 'Dividing by a negative log flips an inequality', 'Log graphs: the intercept is a log, so undo it with $e$']},
              {draw: [{fn: 'e^x', color: 'blue', label: '$y = e^x$'}, {fn: 'x', color: 'muted', dashed: true}, {fn: 'ln(x)', domain: [0.02, 4.6], color: 'pink', label: '$y = \\ln x$'}]}]},
          {say: 'Dividing by a negative log flips an inequality. And a log graph’s intercept is a log: undo it with e.',
            do: [{draw: [{point: [0, 1], color: 'yellow', label: '$(0, 1)$', anchor: 'nw'}, {point: [1, 0], color: 'yellow', label: '$(1, 0)$', anchor: 'se'}]}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
