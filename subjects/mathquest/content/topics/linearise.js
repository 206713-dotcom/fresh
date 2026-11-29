// Straight-line models and linearisation (0606 section 7.4): turn y = Ax^n, y = Ab^x and relationships such as
// y = ax^2 + b, y = a + b/x or y^2 = Ax^3 + B into Y = mX + c, then use the gradient and intercept of the
// transformed graph to find the constants. Logs are base 10 (lg) or natural (ln); the log laws themselves
// belong to the `logarithms` topic, so they are used here, not re-taught.
import {tex, roundTo} from '../../js/gen.js';

const num = tex.num;
/** Axes figure for a practice card with a straight line y = m x + c and labelled points. */
const lineFig = (view, m, c, pts, labels) => ({
  view, axes: true, grid: true, ticks: view[3] - view[2] > 10 ? [1, 4] : 1, axisLabels: labels,
  items: [{fn: `${m}x+${c}`, color: 'blue'}, ...pts.map(p => ({point: p, color: 'pink', label: `$(${num(p[0])}, ${num(p[1])})$`, anchor: 'se'}))]
});
const LET = [['x', 'y'], ['t', 'v'], ['n', 'T']];

export default {
  id: 'linearise',
  title: 'Straight-line models and linearisation',
  unit: 'line-model',
  tier: 'additional',
  requires: ['coordinates', 'logarithms'],
  syllabus: {'0606': ['7.4']},
  summary: 'Change what you plot so that a curved relationship becomes a straight line, then read the constants from its gradient and intercept.',

  learn: {
    intro: 'Scientists and engineers collect data that curves, but a curve is hard to judge by eye. A straight line is easy: its gradient and intercept are numbers you can read, so we change the axes until the data lines up.',
    sections: [
      {
        title: 'Match the equation to $Y = mX + c$',
        body: [
          'A straight line has equation $Y = mX + c$. The letters $X$ and $Y$ do not have to be plain $x$ and $y$: they can be any quantities, such as $x^2$, $\\dfrac{1}{x}$ or $\\lg y$. What matters is that the equation is **linear in $X$ and $Y$**.',
          'Take $y = 3x^2 + 5$. Let $X = x^2$ and $Y = y$. Then $Y = 3X + 5$, so a graph of $y$ against $x^2$ is a straight line with gradient $3$ and vertical intercept $5$. The gradient is the number multiplying the horizontal quantity and the intercept is the number added on its own.',
          'The same idea works for $y = a + \\dfrac{b}{x}$: write it as $y = b\\left(\\dfrac{1}{x}\\right) + a$ and plot $y$ against $\\dfrac{1}{x}$. For $y^2 = Ax^3 + B$ plot $y^2$ against $x^3$: both sides are changed, so both axes are.'
        ],
        tip: 'Always name your axes first: "vertical axis $Y$ = …, horizontal axis $X$ = …". Only then read off the gradient and intercept.'
      },
      {
        title: 'Powers and exponentials need logs',
        body: [
          'If $y = Ax^n$, no simple rearrangement gives a line, but logarithms do. Take $\\lg$ of both sides: $\\lg y = \\lg A + \\lg x^n = n\\lg x + \\lg A$. This is $Y = mX + c$ with $Y = \\lg y$, $X = \\lg x$, gradient $n$ and intercept $\\lg A$.',
          'If $y = Ab^x$ the unknown $x$ sits in the power. Taking logs: $\\lg y = \\lg A + x\\lg b$, so $\\lg y = (\\lg b)\\,x + \\lg A$. Now plot $\\lg y$ against plain $x$: the gradient is $\\lg b$ and the intercept is $\\lg A$.',
          'You may use $\\ln$ instead of $\\lg$; the working is identical. The log laws are what turn products into sums and powers into multipliers.'
        ],
        formula: '\\lg y = n\\lg x + \\lg A \\qquad \\lg y = (\\lg b)\\,x + \\lg A',
        tip: 'The intercept is $\\lg A$, not $A$, and the gradient is $\\lg b$, not $b$. Undo the log at the end: $A = 10^{\\text{intercept}}$.'
      },
      {
        title: 'Finding the constants from the graph',
        body: [
          'Read the intercept straight off if the line crosses the vertical axis. Otherwise find the gradient from two points, $m = \\dfrac{Y_2 - Y_1}{X_2 - X_1}$, then substitute one point into $Y = mX + c$ to get $c$.',
          'Finally, translate back to the original constants. For a power law, $n = m$ and $A = 10^{c}$ (or $e^{c}$ if you used $\\ln$). Check by substituting one data point into the final equation.'
        ]
      }
    ],
    keyFacts: [
      {label: 'Power law, straight-line form', tex: '\\lg y = n\\lg x + \\lg A'},
      {label: 'Exponential, straight-line form', tex: '\\lg y = (\\lg b)\\,x + \\lg A'},
      {label: 'Reciprocal form', tex: 'y = a + \\dfrac{b}{x} \\;\\Rightarrow\\; y = b\\left(\\dfrac{1}{x}\\right) + a'},
      {label: 'Gradient from two points', tex: 'm = \\dfrac{Y_2 - Y_1}{X_2 - X_1}'}
    ]
  },

  examples: [
    {
      title: 'Plotting against a power of x',
      level: 1,
      question: 'A graph of $y$ against $x^2$ is a straight line through $(0, 5)$ and $(2, 11)$. Find the equation connecting $y$ and $x$ in the form $y = ax^2 + b$.',
      steps: [
        {text: 'The horizontal quantity is $X = x^2$ and the vertical quantity is $Y = y$, so the line has the form $y = aX + b$.'},
        {text: 'The line crosses the vertical axis at $(0, 5)$, so the intercept is $b = 5$.', tex: 'b = 5'},
        {text: 'The gradient is $a$. Use the two points (change in $y$ over change in $X$).', tex: 'a = \\dfrac{11 - 5}{2 - 0} = 3'},
        {text: 'Put the constants back, with $X$ replaced by $x^2$.', tex: 'y = 3x^2 + 5'},
        {text: 'Check: when $x^2 = 2$, $y = 3(2) + 5 = 11$, which matches the second point.'}
      ],
      answer: '$y = 3x^2 + 5$'
    },
    {
      title: 'A power law with logs',
      level: 2,
      question: 'It is thought that $y = Ax^n$. A graph of $\\lg y$ against $\\lg x$ is a straight line with gradient $2.5$ that crosses the vertical axis at $1$. Find $A$ and $n$.',
      steps: [
        {text: 'Take logs of both sides to turn the power law into a straight line.', tex: '\\lg y = \\lg A + n\\lg x'},
        {text: 'Rearrange to match $Y = mX + c$. Here $Y = \\lg y$ and $X = \\lg x$.', tex: '\\lg y = n\\,\\lg x + \\lg A'},
        {text: 'The coefficient of $\\lg x$ is the gradient, so $n$ is the gradient.', tex: 'n = 2.5'},
        {text: 'The constant term is the intercept, and it is $\\lg A$, not $A$.', tex: '\\lg A = 1'},
        {text: 'Undo the log: $\\lg A = 1$ means $A = 10^1$.', tex: 'A = 10'},
        {text: 'The model is $y = 10x^{2.5}$.'}
      ],
      answer: '$n = 2.5$ and $A = 10$'
    },
    {
      title: 'An exponential model from two points',
      level: 3,
      question: 'The variables are related by $y = Ab^x$. A graph of $\\lg y$ against $x$ is a straight line through $(2, 1.4)$ and $(6, 3.0)$. Find $A$ and $b$, giving your answers correct to 3 significant figures.',
      steps: [
        {text: 'Take logs. The $x$ is in the power, so it comes down as a multiplier of $\\lg b$.', tex: '\\lg y = x\\lg b + \\lg A'},
        {text: 'So the graph has gradient $\\lg b$ and intercept $\\lg A$. Find the gradient from the two points.', tex: '\\lg b = \\dfrac{3.0 - 1.4}{6 - 2} = 0.4'},
        {text: 'Undo the log to get $b$.', tex: 'b = 10^{0.4} = 2.51'},
        {text: 'Substitute $(2, 1.4)$ into $\\lg y = 0.4x + \\lg A$ to find the intercept.', tex: '1.4 = 0.4(2) + \\lg A \\;\\Rightarrow\\; \\lg A = 0.6'},
        {text: 'Undo the log again.', tex: 'A = 10^{0.6} = 3.98'},
        {text: 'Check with $x = 6$: $3.98 \\times 2.51^6 \\approx 1000 = 10^3$, and $\\lg y = 3.0$. $\\checkmark$'}
      ],
      answer: '$A = 3.98$ and $b = 2.51$'
    }
  ],

  mistakes: [
    {
      wrong: '$\\lg y = 2\\lg x + 3$, so $A = 3$.',
      right: '$\\lg A = 3$, so $A = 10^3 = 1000$.',
      why: 'The intercept of the line is $\\lg A$, not $A$. Test it: if $A = 3$ and $x = 1$, then $y = 3$ and $\\lg y = 0.48$, but the line gives $\\lg y = 3$ when $\\lg x = 0$.'
    },
    {
      wrong: 'For $y = Ab^x$, plotting $\\lg y$ against $x$ gives gradient $b$.',
      right: 'The gradient is $\\lg b$ and the intercept is $\\lg A$.',
      why: 'Taking logs gives $\\lg y = x\\lg b + \\lg A$. The coefficient of $x$ is $\\lg b$. For $y = 100(10^x)$, $b = 10$ but the gradient is $\\lg 10 = 1$.'
    },
    {
      wrong: 'For $y^2 = 4x^3 + 9$, plot $y$ against $x^3$ and the gradient is $4$.',
      right: 'Plot $y^2$ against $x^3$. The vertical axis must be $y^2$ for the equation to be linear.',
      why: 'The line is $Y = 4X + 9$ only when $Y = y^2$. Plotting $y$ itself gives a curve, because $y = \\sqrt{4x^3 + 9}$.'
    }
  ],

  questions: [
    // ----- Level 1 -----
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The variables satisfy $y = 2x^2 + 7$. To get a straight-line graph with $y$ on the vertical axis, what should be plotted on the horizontal axis? Give your answer in terms of $x$.',
      answer: {type: 'expr', value: 'x^2', vars: ['x']},
      hint: 'Match $y = 2(\\ \\ ) + 7$ to $Y = mX + c$: what is multiplied by $2$?',
      solution: ['$y = 2(x^2) + 7$ has the form $Y = mX + c$ with $X = x^2$.', 'Plot $y$ against $x^2$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A graph of $y$ against $x^2$ is a straight line for the relationship $y = 5x^2 + 3$. Find the gradient of the line.',
      answer: {type: 'number', value: 5},
      hint: 'The gradient is the number multiplying the horizontal quantity $x^2$.',
      solution: ['With $X = x^2$: $y = 5X + 3$.', 'The gradient is $5$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The variables satisfy $y = 4 + \\dfrac{6}{x}$. To get a straight line with $y$ on the vertical axis, what should be plotted on the horizontal axis?',
      answer: {type: 'expr', value: '1/x', vars: ['x']},
      hint: 'Write $\\dfrac{6}{x}$ as $6 \\times$ something.',
      solution: ['$\\dfrac{6}{x} = 6\\left(\\dfrac{1}{x}\\right)$, so $y = 6\\left(\\dfrac{1}{x}\\right) + 4$.', 'Plot $y$ against $\\dfrac{1}{x}$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A graph of $\\lg y$ against $\\lg x$ is a straight line with equation $\\lg y = 3\\lg x + 2$. It comes from $y = Ax^n$. Find $A$.',
      answer: {type: 'number', value: 100},
      hint: 'The intercept $2$ is $\\lg A$, not $A$. Undo the log.',
      solution: ['Comparing with $\\lg y = n\\lg x + \\lg A$: $n = 3$ and $\\lg A = 2$.', '$A = 10^2 = 100$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The variables satisfy $y = Ab^x$. A graph of $\\lg y$ against $x$ is a straight line. What is the gradient of this line?',
      answer: {type: 'mcq', choices: ['$\\lg b$', '$b$', '$\\lg A$', '$A\\lg b$'], correct: 0,
        why: {1: 'The gradient is not $b$ itself: logs turn the power $x$ into a multiplier of $\\lg b$.',
          2: '$\\lg A$ is the vertical intercept, not the gradient.',
          3: '$A$ is inside the logarithm: $\\lg A$ is added, it does not multiply $\\lg b$.'}},
      hint: 'Take logs: $\\lg y = \\lg A + \\lg b^x$. Bring the power down.',
      solution: ['$\\lg y = \\lg A + x\\lg b = (\\lg b)\\,x + \\lg A$.', 'The coefficient of $x$ is $\\lg b$, so the gradient is $\\lg b$.']
    },
    // ----- Level 2 -----
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'It is known that $y = Ax^n$. A graph of $\\lg y$ against $\\lg x$ is a straight line with gradient $2.5$ that meets the vertical axis at $1$. Find $n$.',
      answer: {type: 'number', value: 2.5},
      hint: 'Which of $n$ and $A$ is the gradient when you plot $\\lg y$ against $\\lg x$?',
      solution: ['$\\lg y = n\\lg x + \\lg A$, so the gradient is $n$.', '$n = 2.5$ (and $\\lg A = 1$, so $A = 10$).']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'The relationship $y = 5x^3$ is written as $\\lg y = m\\lg x + c$. Find $c$, correct to 3 significant figures.',
      answer: {type: 'number', value: Math.log10(5), sf: 3},
      hint: 'Take $\\lg$ of both sides and use $\\lg(ab) = \\lg a + \\lg b$.',
      solution: ['$\\lg y = \\lg 5 + \\lg x^3 = 3\\lg x + \\lg 5$.', '$c = \\lg 5 = 0.699$ to 3 significant figures.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A graph of $y^2$ against $x^3$ is a straight line through $(1, 12)$ and $(3, 28)$. The relationship is $y^2 = Ax^3 + B$. Find $B$.',
      answer: {type: 'number', value: 4},
      figure: lineFig([-1, 5, -2, 32], 8, 4, [[1, 12], [3, 28]], ['x³', 'y²']),
      hint: 'Find the gradient $A$ first, then substitute one of the points into $Y = AX + B$.',
      solution: ['$A = \\dfrac{28 - 12}{3 - 1} = 8$.', 'Using $(1, 12)$: $12 = 8(1) + B$, so $B = 4$.']
    },
    {
      id: 'q9', level: 2, calc: true,
      prompt: 'It is known that $y = Ab^x$. A graph of $\\lg y$ against $x$ is a straight line with gradient $0.6$. Find $b$, correct to 3 significant figures.',
      answer: {type: 'number', value: Math.pow(10, 0.6), sf: 3},
      hint: 'The gradient is $\\lg b$. Undo the log by raising $10$ to that power.',
      solution: ['$\\lg y = (\\lg b)\\,x + \\lg A$, so $\\lg b = 0.6$.', '$b = 10^{0.6} = 3.98$ to 3 significant figures.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The relationship $y = a + \\dfrac{b}{x}$ gives $y = 7$ when $x = 1$ and $y = 4$ when $x = 4$. Plotting $y$ against $\\dfrac{1}{x}$ gives a straight line. Find the gradient of this line.',
      answer: {type: 'number', value: 4},
      hint: 'First find the two values of $X = \\dfrac{1}{x}$, then use change in $y$ over change in $X$.',
      solution: ['The points are $(1, 7)$ and $\\left(\\tfrac{1}{4}, 4\\right)$ in $\\left(\\dfrac{1}{x}, y\\right)$.', 'Gradient $= \\dfrac{7 - 4}{1 - 0.25} = \\dfrac{3}{0.75} = 4$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The variables satisfy $y = 3 \\times 2^x$. Which graph is a straight line?',
      answer: {type: 'mcq', choices: ['$\\lg y$ against $x$', '$y$ against $x$', '$\\lg y$ against $\\lg x$', '$y$ against $\\lg x$'], correct: 0,
        why: {1: '$y = 3\\times 2^x$ is an exponential curve, not a line, when $y$ is plotted against $x$.',
          2: '$\\lg y$ against $\\lg x$ is for power laws such as $y = Ax^n$. Here $x$ is in the power, so $\\lg x$ does not help.',
          3: 'Only $\\lg y$, not $y$, is linear in $x$: $\\lg y = x\\lg 2 + \\lg 3$.'}},
      hint: 'The unknown $x$ is in the power. Take logs and see which quantities are linear.',
      solution: ['$\\lg y = \\lg 3 + x\\lg 2 = (\\lg 2)\\,x + \\lg 3$.', 'This is a line when $\\lg y$ is plotted against $x$.']
    },
    // ----- Level 3 -----
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'The variables are related by $y = Ax^n$. A graph of $\\lg y$ against $\\lg x$ is a straight line through $(0.5, 1.4)$ and $(1.5, 3.4)$. Find $A$, correct to 3 significant figures.',
      answer: {type: 'number', value: Math.pow(10, 0.4), sf: 3},
      figure: lineFig([-0.5, 2, -0.5, 4], 2, 0.4, [[0.5, 1.4], [1.5, 3.4]], ['$\\lg x$', '$\\lg y$']),
      hint: 'Find the gradient, then substitute a point to get the intercept, which is $\\lg A$.',
      solution: ['$\\lg y = n\\lg x + \\lg A$. Gradient $n = \\dfrac{3.4 - 1.4}{1.5 - 0.5} = 2$.', 'Using $(0.5, 1.4)$: $1.4 = 2(0.5) + \\lg A$, so $\\lg A = 0.4$.', '$A = 10^{0.4} = 2.51$ to 3 significant figures.']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'A graph of $y^2$ against $x^3$ is a straight line through $(1, 12)$ and $(3, 28)$. The relationship is $y^2 = Ax^3 + B$ with $y > 0$. Find the value of $y$ when $x = 2$, correct to 3 significant figures.',
      answer: {type: 'number', value: Math.sqrt(68), sf: 3},
      hint: 'Find $A$ and $B$ first, then substitute $x = 2$ and take a square root.',
      solution: ['$A = \\dfrac{28 - 12}{3 - 1} = 8$, and $12 = 8(1) + B$ gives $B = 4$.', '$y^2 = 8x^3 + 4$. When $x = 2$: $y^2 = 8(8) + 4 = 68$.', '$y = \\sqrt{68} = 8.25$ to 3 significant figures.']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'The variables are related by $y = Ab^x$. A graph of $\\ln y$ against $x$ is a straight line through $(1, 2.2)$ and $(4, 3.4)$. Find $A$, correct to 3 significant figures.',
      answer: {type: 'number', value: Math.exp(1.8), sf: 3},
      figure: lineFig([-1, 6, -0.5, 5], 0.4, 1.8, [[1, 2.2], [4, 3.4]], ['$x$', '$\\ln y$']),
      hint: 'Taking $\\ln$ gives $\\ln y = x\\ln b + \\ln A$. The intercept is $\\ln A$.',
      solution: ['$\\ln b = \\dfrac{3.4 - 2.2}{4 - 1} = 0.4$.', 'Using $(1, 2.2)$: $2.2 = 0.4(1) + \\ln A$, so $\\ln A = 1.8$.', '$A = e^{1.8} = 6.05$ to 3 significant figures.']
    }
  ],

  generators: [
    {
      // Gradient or intercept after plotting against x^k, 1/x or sqrt(x)
      id: 'g-match', level: 1,
      make(r) {
        const [xv, yv] = r.pick(LET), a = r.int(2, 9), b = r.nonzero(-9, 9);
        const kind = r.pick(['pow2', 'pow3', 'recip', 'sqrt']);
        const sg = b < 0 ? '-' : '+', ab = Math.abs(b);
        const T = {
          pow2: {eq: `${a}${xv}^{2} ${sg} ${ab}`, X: `${xv}^{2}`},
          pow3: {eq: `${a}${xv}^{3} ${sg} ${ab}`, X: `${xv}^{3}`},
          recip: {eq: `\\dfrac{${a}}{${xv}} ${sg} ${ab}`, X: `\\dfrac{1}{${xv}}`},
          sqrt: {eq: `${a}\\sqrt{${xv}} ${sg} ${ab}`, X: `\\sqrt{${xv}}`}
        }[kind];
        const askM = r.chance(0.5);
        return {
          level: 1, calc: false,
          prompt: `The variables satisfy $${yv} = ${T.eq}$. A graph of $${yv}$ against $${T.X}$ is a straight line. Find the ${askM ? 'gradient' : 'vertical intercept'} of this line.`,
          answer: {type: 'number', value: askM ? a : b},
          hint: `Let $X = ${T.X}$. Write the equation as $${yv} = mX + c$.`,
          solution: [`With $X = ${T.X}$ the equation is $${yv} = ${a}X ${sg} ${ab}$.`, askM ? `The gradient is the coefficient of $X$: $${a}$.` : `The intercept is the constant term: $${num(b)}$.`]
        };
      }
    },
    {
      // Reading A, the intercept or n from a log-log line
      id: 'g-loglog', level: 1,
      make(r) {
        const n = r.pick([2, 3, 4, 5]), k = r.pick([-2, -1, 1, 2, 3, 4]), A = roundTo(10 ** k, 6), v = r.int(0, 2);
        if (v === 0) {
          return {
            level: 1, calc: false,
            prompt: `A graph of $\\lg y$ against $\\lg x$ is a straight line with gradient $${n}$ and vertical intercept $${k}$. It comes from $y = Ax^n$. Find $A$.`,
            answer: {type: 'number', value: A},
            hint: 'The intercept is $\\lg A$, not $A$. Undo the log.',
            solution: [`$\\lg y = n\\lg x + \\lg A$, so $\\lg A = ${k}$.`, `$A = ${k === 1 ? '10' : `10^{${k}}`} = ${num(A)}$.`]
          };
        }
        if (v === 1) {
          return {
            level: 1, calc: false,
            prompt: `The variables satisfy $y = ${num(A)}x^{${n}}$. A graph of $\\lg y$ against $\\lg x$ is a straight line. Find its vertical intercept.`,
            answer: {type: 'number', value: k},
            hint: 'Take $\\lg$ of both sides: $\\lg(ab) = \\lg a + \\lg b$.',
            solution: [`$\\lg y = \\lg ${num(A)} + ${n}\\lg x = ${n}\\lg x + \\lg ${num(A)}$.`, `The intercept is $\\lg ${num(A)} = ${k}$.`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `The variables satisfy $y = ${num(A)}x^{${n}}$. A graph of $\\lg y$ against $\\lg x$ is a straight line. Find its gradient.`,
          answer: {type: 'number', value: n},
          hint: 'Take $\\lg$ of both sides and bring the power down in front of $\\lg x$.',
          solution: [`$\\lg y = \\lg ${num(A)} + \\lg x^{${n}} = ${n}\\lg x ${k < 0 ? '-' : '+'} ${Math.abs(k)}$.`, `The gradient is the coefficient of $\\lg x$: $${n}$.`]
        };
      }
    },
    {
      // Find the constants in Y = AX + B from two points, where Y = y^p and X = x^k
      id: 'g-powers', level: 2,
      make(r) {
        const p = r.pick([2, 2, 3]), k = r.pick([2, 3, 4]), a = r.int(2, 9), b = r.int(1, 9);
        const X1 = r.int(1, 3), X2 = X1 + r.int(1, 3), Y1 = a * X1 + b, Y2 = a * X2 + b;
        const askA = r.chance(0.5);
        return {
          level: 2, calc: false,
          prompt: `A graph of $y^{${p}}$ against $x^{${k}}$ is a straight line through $(${X1}, ${Y1})$ and $(${X2}, ${Y2})$. The relationship is $y^{${p}} = Ax^{${k}} + B$. Find the value of $${askA ? 'A' : 'B'}$.`,
          answer: {type: 'number', value: askA ? a : b},
          hint: askA ? 'The gradient of the line is $A$: change in $y^' + p + '$ over change in $x^' + k + '$.' : 'Find the gradient first, then substitute one point into $Y = AX + B$.',
          solution: [`$A = \\dfrac{${Y2} - ${Y1}}{${X2} - ${X1}} = \\dfrac{${Y2 - Y1}}{${X2 - X1}} = ${a}$.`,
            ...(askA ? [] : [`Using $(${X1}, ${Y1})$: $${Y1} = ${a}(${X1}) + B$, so $B = ${b}$.`]), `${askA ? '$A' : '$B'} = ${askA ? a : b}$.`]
        };
      }
    },
    {
      // Exponential model: lg y (or ln y) against x through two points
      id: 'g-expo', level: 2,
      make(r) {
        const natural = r.chance(0.35), L = natural ? '\\ln' : '\\lg';
        const g10 = r.int(1, 9), c10 = r.int(1, 9), x1 = r.int(0, 2), x2 = x1 + r.pick([2, 4, 5]);
        const v1 = (c10 + g10 * x1) / 10, v2 = (c10 + g10 * x2) / 10, g = g10 / 10, c = c10 / 10;
        const base = natural ? 'e' : '10', val = e => (natural ? Math.exp(e) : Math.pow(10, e));
        const askA = r.chance(0.5), ans = val(askA ? c : g), letter = askA ? 'A' : 'b';
        return {
          level: 2, calc: true,
          prompt: `The variables are related by $y = Ab^x$. A graph of $${L} y$ against $x$ is a straight line through $(${x1}, ${num(v1)})$ and $(${x2}, ${num(v2)})$. Find $${letter}$, correct to 3 significant figures.`,
          answer: {type: 'number', value: ans, sf: 3},
          hint: `Taking logs gives $${L} y = x${L} b + ${L} A$: the gradient is $${L} b$ and the intercept is $${L} A$.`,
          solution: [`$${L} b = \\dfrac{${num(v2)} - ${num(v1)}}{${x2} - ${x1}} = ${num(g)}$.`,
            ...(askA ? [`Using $(${x1}, ${num(v1)})$: $${num(v1)} = ${num(g)}(${x1}) + ${L} A$, so $${L} A = ${num(c)}$.`] : []),
            `$${letter} = ${base}^{${num(askA ? c : g)}} = ${ans.toPrecision(3)}$ to 3 significant figures.`]
        };
      }
    },
    {
      // Exam-style power law: lg y against lg x through two points
      id: 'g-power-exam', level: 3,
      make(r) {
        let n, c10, Xs;
        do {
          n = r.pick([1.5, 2, 2.5, 3]); c10 = r.int(1, 9);
          Xs = r.pick([[0.2, 0.6], [0.4, 1], [0.2, 1], [0.6, 1.2], [0.4, 1.2]]);
        } while (Number.isInteger(roundTo(c10 / 10 + n, 6)) || Number.isInteger(roundTo(c10 / 10 + 2 * n, 6)));
        const c = c10 / 10, [X1, X2] = Xs, Y1 = roundTo(c + n * X1, 2), Y2 = roundTo(c + n * X2, 2);
        const askY = r.chance(0.4), A = Math.pow(10, c), xq = r.pick([10, 100]);
        const ctx = r.pick(['In an experiment it is found that', 'A student models some data and assumes that', 'An engineer believes that']);
        const base = {
          level: 3, calc: true,
          prompt: `${ctx} $y = Ax^n$. A graph of $\\lg y$ against $\\lg x$ is a straight line through $(${num(X1)}, ${num(Y1)})$ and $(${num(X2)}, ${num(Y2)})$. ${askY ? `Find the value of $y$ when $x = ${xq}$, correct to 3 significant figures.` : 'Find $A$, correct to 3 significant figures.'}`
        };
        const sol = [`$\\lg y = n\\lg x + \\lg A$. Gradient $n = \\dfrac{${num(Y2)} - ${num(Y1)}}{${num(X2)} - ${num(X1)}} = ${num(n)}$.`,
          `Using $(${num(X1)}, ${num(Y1)})$: $${num(Y1)} = ${num(n)}(${num(X1)}) + \\lg A$, so $\\lg A = ${num(c)}$.`];
        if (!askY) {
          return {...base, answer: {type: 'number', value: A, sf: 3}, hint: 'Find the gradient, then substitute a point to find the intercept, which is $\\lg A$.',
            solution: [...sol, `$A = 10^{${num(c)}} = ${A.toPrecision(3)}$ to 3 significant figures.`]};
        }
        const y = A * Math.pow(xq, n);
        return {...base, answer: {type: 'number', value: y, sf: 3}, hint: 'Find $n$ and $\\lg A$ first, then work out $\\lg y$ when $\\lg x$ is known.',
          solution: [...sol, `When $x = ${xq}$, $\\lg x = ${Math.log10(xq)}$, so $\\lg y = ${num(n)}(${Math.log10(xq)}) + ${num(c)} = ${num(roundTo(c + n * Math.log10(xq), 6))}$.`,
            `$y = 10^{${num(roundTo(c + n * Math.log10(xq), 6))}} = ${Number(y.toPrecision(3))}$ to 3 significant figures.`]};
      }
    },
    {
      // Exam-style y = a + b/x from two readings
      id: 'g-recip-exam', level: 3,
      make(r) {
        const xs = r.shuffle([1, 2, 4]).slice(0, 2), b = r.pick([4, 8, 12]), a = r.pick([-3, -2, 2, 3, 5, 6]);
        const [x1, x2] = xs, y1 = a + b / x1, y2 = a + b / x2;
        const askA = r.chance(0.5), X1 = 1 / x1, X2 = 1 / x2;
        const ctx = r.pick(['A scientist measures', 'In a test, a technician records', 'A pupil collects']);
        return {
          level: 3, calc: false,
          prompt: `${ctx} two values of $y$: $y = ${num(y1)}$ when $x = ${x1}$ and $y = ${num(y2)}$ when $x = ${x2}$. The relationship is $y = a + \\dfrac{b}{x}$. A graph of $y$ against $\\dfrac{1}{x}$ is a straight line through the two points. Find the value of $${askA ? 'a' : 'b'}$.`,
          answer: {type: 'number', value: askA ? a : b},
          hint: 'Write $y = b\\left(\\dfrac{1}{x}\\right) + a$. The points are $\\left(\\dfrac{1}{x}, y\\right)$; find the gradient first.',
          solution: [`The points are $(${num(X1)}, ${num(y1)})$ and $(${num(X2)}, ${num(y2)})$.`,
            `$b = \\dfrac{${num(y1)} - ${y2 < 0 ? `(${num(y2)})` : num(y2)}}{${num(X1)} - ${num(X2)}} = ${num(b)}$.`,
            ...(askA ? [`Using $(${num(X1)}, ${num(y1)})$: $${num(y1)} = ${num(b)}(${num(X1)}) + a$, so $a = ${num(a)}$.`] : [`$b = ${num(b)}$ (and $a = ${num(a)}$).`])]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Why a straight line',
        layout: 'split',
        figure: {view: [0, 6, 0, 14], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'An experiment gives data that curves upwards. Is the rule a square, a cube, something else? Hard to tell by eye.',
            do: [{title: 'Straighten the data'}, {draw: {fn: 'x^2/2+1', id: 'curve', color: 'blue'}}]},
          {say: 'A straight line is far easier. We can read its gradient, and where it crosses the vertical axis.',
            do: [{fade: 'curve'}, {draw: {fn: '2x+1', id: 'line', color: 'yellow'}}, {text: 'gradient and intercept: two numbers'}]},
          {say: 'So the plan is to change what we plot, until the points lie on a line. Then the line gives us the constants.',
            do: [{text: 'Change the axes until the graph is straight', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Plot against x squared',
        layout: 'split',
        figure: {view: [-2, 28, -2, 15], axes: true, grid: true, ticks: [4, 2], axisLabels: ['x²', 'y']},
        beats: [
          {say: 'Here is y equals a half x squared, plus one. Let capital X stand for x squared.',
            do: [{title: 'Make a new variable'}, {math: 'y = \\tfrac{1}{2}x^2 + 1', id: 'a'}, {math: 'X = x^2', id: 'b'}]},
          {say: 'Then y equals a half X, plus one. That is a straight line in X and y.',
            do: [{math: 'y = \\tfrac{1}{2}X + 1', id: 'c'}, {box: 'c'}, {draw: {fn: 'x/2+1', domain: [0, 26], id: 'L', color: 'blue'}}]},
          {say: 'Test it. When x is four, X is sixteen, and y is nine. That point sits exactly on the line.',
            do: [{draw: {point: [16, 9], color: 'pink', label: '$(16, 9)$', anchor: 'se'}}, {text: '$x = 4$: $X = 16$, $y = 9$', tone: 'good'}]},
          {say: 'The gradient is the half, and the intercept is the one. They are the numbers sitting in the equation.',
            do: [{draw: {point: [0, 1], color: 'yellow'}}, {text: 'gradient $\\tfrac{1}{2}$, intercept $1$'}]}
        ]
      },
      {
        chapter: 'The recipe',
        layout: 'board',
        beats: [
          {say: 'Every linearisation follows one recipe. Match your equation to capital Y equals m, capital X, plus c.',
            do: [{title: 'The recipe'}, {math: 'Y = mX + c', id: 'r'}, {box: 'r'}]},
          {say: 'Step one: rearrange the equation so it has that shape. Step two: say what Y and X are.',
            do: [{list: ['Rearrange into $Y = mX + c$', 'Name $Y$ and $X$']}]},
          {say: 'Step three: the gradient is m, the vertical intercept is c. Read them off, then undo any logs.',
            do: [{list: ['Gradient $= m$, intercept $= c$', 'Undo the logs at the end']}]}
        ]
      },
      {
        chapter: 'Powers: y equals A x to the n',
        layout: 'split',
        figure: {view: [-0.5, 3.5, -0.5, 8], axes: true, grid: true, ticks: 1, axisLabels: ['lg x', 'lg y']},
        beats: [
          {say: 'Now a power law, y equals A x to the n. No rearranging helps, but logarithms do.',
            do: [{title: 'Power laws'}, {math: 'y = Ax^n', id: 'p'}]},
          {say: 'Take logs of both sides. The log of a product is a sum.',
            do: [{math: '\\lg y = \\lg A + \\lg x^n', id: 'p2'}]},
          {say: 'The power comes down in front, so log y equals n times log x, plus log A.',
            do: [{math: '\\lg y = n\\lg x + \\lg A', id: 'p3'}, {box: 'p3'}]},
          {say: 'Compare with Y equals m X plus c. The vertical axis is log y, the horizontal axis is log x. The gradient is n.',
            do: [{draw: {fn: '2x+1', id: 'L', color: 'blue'}}, {draw: [{seg: [[0.5, 2], [1.5, 2]], dashed: true, color: 'green', label: '$1$', anchor: 's'}, {seg: [[1.5, 2], [1.5, 4]], dashed: true, color: 'pink', label: '$2$', anchor: 'e'}]}]},
          {say: 'The intercept is log A. Here the line starts at one, so log A is one.',
            do: [{draw: {point: [0, 1], color: 'yellow'}}, {text: 'intercept $= \\lg A$, not $A$', tone: 'warn'}]},
          {say: 'Gradient two means n is two. And log A equals one means A is ten to the one, which is ten.',
            do: [{clear: 'board'}, {math: 'n = 2', id: 'n'}, {math: '\\lg A = 1 \\Rightarrow A = 10', id: 'A'}, {math: 'y = 10x^2', id: 'y'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. A graph of log y against log x has this equation. Find n and A.',
            do: [{title: 'Try it'}, {math: '\\lg y = 3\\lg x + 2', id: 't'}, {try: 'Find $n$ and $A$ in $y = Ax^n$.', seconds: 8}]},
          {say: 'The gradient is three, so n is three. The intercept is two, which is log A, so A is ten squared: one hundred.',
            do: [{answer: '$n = 3$, and $\\lg A = 2$ so $A = 10^2 = 100$'}]},
          {say: 'Check with x equals ten. Log x is one, so log y is three plus two, which is five. Then y is a hundred thousand: one hundred times a thousand.',
            do: [{math: 'x = 10:\\ \\lg y = 3(1) + 2 = 5', id: 'ck'}, {math: 'y = 10^5 = 100 \\times 10^3 \\ \\checkmark', id: 'ck2'}]}
        ]
      },
      {
        chapter: 'Exponentials: y equals A b to the x',
        layout: 'split',
        figure: {view: [-1, 8, -0.5, 4], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'lg y']},
        beats: [
          {say: 'Growth like y equals A times b to the x has the unknown in the power, so we use logs again.',
            do: [{title: 'Exponentials'}, {math: 'y = Ab^x', id: 'e'}]},
          {say: 'Take logs. Now x sits on its own, multiplying log b. So we plot log y against plain x.',
            do: [{math: '\\lg y = x\\lg b + \\lg A', id: 'e2'}, {box: 'e2'}]},
          {say: 'Suppose the line passes through two, one point four, and six, three.',
            do: [{draw: [{fn: '0.4x+0.6', id: 'L', color: 'blue'}, {point: [2, 1.4], color: 'pink', label: '$(2, 1.4)$', anchor: 'se'}, {point: [6, 3], color: 'pink', label: '$(6, 3)$', anchor: 'se'}]}]},
          {say: 'The gradient is three minus one point four, over six minus two. That is nought point four.',
            do: [{clear: 'board'}, {math: '\\lg b = \\dfrac{3 - 1.4}{6 - 2} = 0.4', id: 'g'}]},
          {say: 'So b is ten to the nought point four, about two point five one.',
            do: [{math: 'b = 10^{0.4} = 2.51', id: 'b'}, {box: 'b'}]},
          {say: 'Run the line back to x equals zero: the intercept is nought point six. So A is ten to the nought point six, about three point nine eight.',
            do: [{draw: {point: [0, 0.6], color: 'yellow'}}, {math: 'A = 10^{0.6} = 3.98', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Two slips to avoid. Here log y equals two log x plus three. Do not say that A is three.',
            do: [{title: 'Watch out'}, {math: '\\lg y = 2\\lg x + 3', id: 'm1'}, {math: 'A = 3', id: 'w1', note: 'wrong: the intercept is $\\lg A$'}, {strike: 'w1'}]},
          {say: 'The three is log A. So A is ten cubed, one thousand.',
            do: [{math: '\\lg A = 3 \\Rightarrow A = 10^3 = 1000', id: 'r1'}, {box: 'r1'}]},
          {say: 'Second slip: for y equals A b to the x, the gradient is not b. Logs turn the power into a multiplier, so the gradient is log b.',
            do: [{math: 'm = b', id: 'w2', note: 'wrong'}, {strike: 'w2'}, {math: 'm = \\lg b', id: 'r2'}, {box: 'r2'}]}
        ]
      },
      {
        chapter: 'Exam style: a plus b over x',
        layout: 'split',
        figure: {view: [-0.2, 1.2, -1, 10], axes: true, grid: true, ticks: [0.2, 2], axisLabels: ['1/x', 'y']},
        beats: [
          {say: 'An exam favourite: y equals a plus b over x. Write it as b times one over x, plus a, and plot y against one over x.',
            do: [{title: 'y = a + b/x'}, {math: 'y = b\\left(\\dfrac{1}{x}\\right) + a', id: 'x1'}]},
          {say: 'The line passes through nought point two, four point two, and nought point five, six.',
            do: [{draw: [{fn: '6x+3', domain: [0, 1.1], id: 'L', color: 'blue'}, {point: [0.2, 4.2], color: 'pink', label: '$(0.2, 4.2)$', anchor: 'se'}, {point: [0.5, 6], color: 'pink', label: '$(0.5, 6)$', anchor: 'se'}]}]},
          {say: 'The gradient is six minus four point two, over nought point five minus nought point two. That is six, so b is six.',
            do: [{math: 'b = \\dfrac{6 - 4.2}{0.5 - 0.2} = 6', id: 'x2'}]},
          {say: 'Substitute a point: four point two equals six times nought point two, plus a. So a is three.',
            do: [{math: '4.2 = 6(0.2) + a \\Rightarrow a = 3', id: 'x3'}, {draw: {point: [0, 3], color: 'yellow'}}, {box: 'x3'}]},
          {say: 'The relationship is y equals three plus six over x.',
            do: [{math: 'y = 3 + \\dfrac{6}{x}', id: 'x4'}, {box: 'x4'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Rearrange into capital Y equals m X plus c, and name what Y and X are.',
            do: [{title: 'Recap'}, {math: 'Y = mX + c', id: 'z'}, {box: 'z'}]},
          {say: 'For powers, plot log y against log x. For exponentials, plot log y against x.',
            do: [{list: ['$y = Ax^n$: $\\lg y$ against $\\lg x$', '$y = Ab^x$: $\\lg y$ against $x$']}]},
          {say: 'Read the gradient and intercept, then undo the logs. Remember the intercept is log A.',
            do: [{list: ['Gradient and intercept give the constants', 'Undo the log: $A = 10^{\\text{intercept}}$']}]}
        ]
      }
    ]
  }
};
