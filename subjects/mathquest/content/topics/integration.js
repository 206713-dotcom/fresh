// Integration and areas under curves (0606 14.10-14.13): integration as the reverse of differentiation, integrating
// sums of powers of x, 1/x, (ax+b)^n, sin/cos/sec^2 (radians) and e^(ax+b), the constant of integration, definite
// integrals, area under a curve (including a curve below the axis), area between a line and a curve.
// Kinematics (14.14-14.15) is left to the `kinematics` topic. Reverse chain rule / integration by substitution is
// not in 0606, so it is not taught here.
import {tex, plain, simplify} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Axes figure for a question: grid lines every 1 (every 2 on y when the range is tall). */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: view[3] - view[2] > 11 ? [1, 2] : 1, items});
/** Fraction p/q as {tex, answer} where answer is a number answer spec (exact only if not a whole number). */
const frac = (p, q, extra = {}) => {
  const [a, b] = simplify(p, q);
  return {tex: tex.frac(a, b), answer: b === 1 ? {type: 'number', value: a, ...extra} : {type: 'number', value: p / q, exact: `${a}/${b}`, ...extra}};
};

export default {
  id: 'integration',
  title: 'Integration and areas under curves',
  unit: 'calculus',
  tier: 'additional',
  requires: ['derivative-rules', 'nonlinear-systems'],
  syllabus: {'0606': ['14.10', '14.11', '14.12', '14.13']},
  summary: 'Reverse differentiation to find antiderivatives, then use definite integrals to find areas under curves and between curves.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Integration answers a question differentiation cannot: if you know how fast something is changing, what is the total? It is how we find the area under a curved graph, the distance travelled from a speed, or the curve itself from its gradient.',
    sections: [
      {
        title: 'Integration undoes differentiation',
        body: [
          'Differentiate $x^2$ and you get $2x$. **Integrating** $2x$ takes you back: $\\int 2x\\,dx = x^2$. The symbol $\\int$ means "find the function whose derivative is this", and $dx$ says the variable is $x$.',
          'But $x^2 + 5$ and $x^2 - 3$ also differentiate to $2x$, because the derivative of a constant is $0$. All of these curves have the same gradient everywhere; they are the same shape shifted up or down. So an **indefinite integral** always carries an arbitrary constant: $\\int 2x\\,dx = x^2 + C$.',
          'If you are told one point on the curve, you can find $C$. That picks out the single curve through that point.'
        ],
        tip: 'You can always check an integral by differentiating your answer. If you get back to the thing you started with, you are right.'
      },
      {
        title: 'The rules',
        body: [
          'For powers of $x$: **add one to the power, then divide by the new power**. Integrate a sum of terms one term at a time, and write plain numbers as a multiple of $x^0$, so $\\int 5\\,dx = 5x + C$.',
          'The rule fails for $x^{-1} = \\frac{1}{x}$, because it would divide by $0$. That case gives a logarithm: $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$.',
          'When the variable sits inside a bracket $(ax + b)$ (or inside $e^{ax+b}$, $\\sin(ax+b)$ and so on), integrate as if it were plain $x$, then **divide by $a$**. Differentiating would multiply by $a$ (the chain rule), so integrating must divide by it. This works only for a linear $ax + b$.',
          'Two more results you need. $\\sec^2$ integrates to $\\tan$, so $\\int \\sec^2(ax)\\,dx = \\frac{\\tan(ax)}{a} + C$. And when the power of a bracket is $-1$ the bracket rule fails (it would divide by $0$), just like $\\frac{1}{x}$: $\\int \\frac{1}{ax+b}\\,dx = \\frac{1}{a}\\ln|ax+b| + C$.',
          'In the trigonometric results angles are in **radians**.'
        ],
        formula: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)',
        tip: 'Never leave out $+ C$ on an indefinite integral. Definite integrals have limits and no constant.'
      },
      {
        title: 'Definite integrals and areas',
        body: [
          'A **definite integral** has limits. Find an antiderivative $F(x)$ (no constant needed, it would cancel), then work out $F(b) - F(a)$. We write this $\\left[F(x)\\right]_a^b$.',
          'For a curve above the $x$-axis, $\\int_a^b y\\,dx$ is the **area** between the curve, the axis and the lines $x = a$ and $x = b$. Where the curve is below the axis, the integral is negative. So find where the curve crosses the axis, work out each part separately, and add the **positive** sizes of the areas.',
          'To find the area between two graphs, first find where they meet (set the equations equal). Between those limits integrate **upper minus lower**.'
        ],
        formula: '\\int_a^b f(x)\\,dx = F(b) - F(a)',
        tip: 'Sketch first. The picture tells you which graph is on top, where the curve dips below the axis, and whether your answer is a sensible size.'
      }
    ],
    keyFacts: [
      {label: 'Power rule', tex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\ (n \\neq -1)'},
      {label: 'Reciprocal', tex: '\\int \\frac{1}{x}\\,dx = \\ln|x| + C, \\ \\int \\frac{1}{ax+b}\\,dx = \\frac{1}{a}\\ln|ax+b| + C'},
      {label: 'Linear bracket', tex: '\\int (ax+b)^n\\,dx = \\frac{(ax+b)^{n+1}}{a(n+1)} + C \\ (n \\neq -1)'},
      {label: 'Exponential', tex: '\\int e^{ax+b}\\,dx = \\frac{1}{a}e^{ax+b} + C'},
      {label: 'Trig (radians)', tex: '\\int \\cos(ax)\\,dx = \\frac{\\sin(ax)}{a} + C, \\ \\int \\sin(ax)\\,dx = -\\frac{\\cos(ax)}{a} + C, \\ \\int \\sec^2(ax)\\,dx = \\frac{\\tan(ax)}{a} + C'},
      {label: 'Definite integral', tex: '\\int_a^b f(x)\\,dx = F(b) - F(a)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Integrating a sum of terms',
      level: 1,
      question: 'Find $\\int (9x^2 - 4x + 7)\\,dx$.',
      steps: [
        {text: 'Integrate term by term. For each power of $x$: add $1$ to the power and divide by the new power.'},
        {text: '$9x^2$: the power becomes $3$, so divide by $3$.', tex: '\\int 9x^2\\,dx = \\frac{9x^3}{3} = 3x^3'},
        {text: '$-4x$ is $-4x^1$: the power becomes $2$, so divide by $2$.', tex: '\\int -4x\\,dx = \\frac{-4x^2}{2} = -2x^2'},
        {text: 'A plain number $7$ is $7x^0$: the power becomes $1$, giving $7x$. Now add the constant, because this is an indefinite integral.', tex: '\\int 7\\,dx = 7x'},
        {text: 'Check by differentiating: $9x^2 - 4x + 7$ comes back.', tex: '\\int (9x^2 - 4x + 7)\\,dx = 3x^3 - 2x^2 + 7x + C'}
      ],
      answer: '$3x^3 - 2x^2 + 7x + C$'
    },
    {
      title: 'Exponentials and trigonometry',
      level: 2,
      question: 'Find $\\int (4e^{2x} + 6\\sin 3x)\\,dx$, where $x$ is in radians.',
      steps: [
        {text: 'Each term has $x$ multiplied by a number inside the function. Integrate the standard function, then divide by that number.'},
        {text: '$e^{2x}$ integrates to $e^{2x}$, divided by $2$. The $4$ stays as a multiplier.', tex: '\\int 4e^{2x}\\,dx = \\frac{4e^{2x}}{2} = 2e^{2x}'},
        {text: '$\\sin$ integrates to $-\\cos$, not $+\\cos$ (differentiate $-\\cos x$ to check: you get $+\\sin x$). Then divide by $3$.', tex: '\\int 6\\sin 3x\\,dx = \\frac{-6\\cos 3x}{3} = -2\\cos 3x'},
        {text: 'Put the pieces together and add $C$.', tex: '2e^{2x} - 2\\cos 3x + C'}
      ],
      answer: '$2e^{2x} - 2\\cos 3x + C$'
    },
    {
      title: 'Area between a line and a curve',
      level: 3,
      question: 'The curve $y = 6x - x^2$ and the line $y = 2x$ meet at the origin and at another point. Find the area of the region enclosed between them.',
      steps: [
        {text: 'Find where they meet by setting the equations equal: that gives the limits.', tex: '6x - x^2 = 2x \\ \\Rightarrow\\ x^2 - 4x = 0 \\ \\Rightarrow\\ x(x - 4) = 0'},
        {text: 'So they meet at $x = 0$ and $x = 4$. Between these, test $x = 1$: the curve gives $5$ and the line gives $2$, so the curve is **above** the line.'},
        {text: 'The area is the integral of upper minus lower. Simplify before integrating.', tex: '\\int_0^4 \\big((6x - x^2) - 2x\\big)\\,dx = \\int_0^4 (4x - x^2)\\,dx'},
        {text: 'Integrate each term, then substitute the limits (the lower limit $0$ gives $0$).', tex: '\\left[2x^2 - \\frac{x^3}{3}\\right]_0^4 = \\left(32 - \\frac{64}{3}\\right) - 0'},
        {text: 'A sense check: the region is a curved sliver about $4$ wide and $4$ tall at most, so an area of about $10.7$ is believable.', tex: '= \\frac{32}{3}'}
      ],
      answer: '$\\dfrac{32}{3}$ square units'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$\\int 6x^2\\,dx = 6x^3 + C$: raising the power but not dividing.',
      right: '$\\int 6x^2\\,dx = \\dfrac{6x^3}{3} + C = 2x^3 + C$',
      why: 'Differentiating $6x^3$ gives $18x^2$, not $6x^2$. Integration undoes differentiation, and differentiating multiplies by the power, so integrating must divide by the new power.'
    },
    {
      wrong: '$\\int_0^3 (x^2 - 2x)\\,dx = 0$, so "the area is $0$".',
      right: 'The curve is below the axis for $0 < x < 2$ and above it for $2 < x < 3$. The two parts are $-\\frac{4}{3}$ and $+\\frac{4}{3}$, so the area is $\\frac{4}{3} + \\frac{4}{3} = \\frac{8}{3}$.',
      why: 'An integral counts area below the axis as negative, so the two parts cancel. Real area cannot be negative: split at the crossing point and add the sizes of the parts.'
    },
    {
      wrong: '$\\int \\dfrac{1}{x}\\,dx = \\dfrac{x^0}{0}$, or $\\int e^{3x}\\,dx = e^{3x}$, or $\\int (2x+1)^3\\,dx = \\dfrac{(2x+1)^4}{4}$.',
      right: '$\\ln|x| + C$;  $\\dfrac{1}{3}e^{3x} + C$;  $\\dfrac{(2x+1)^4}{8} + C$',
      why: '$\\frac{1}{x}$ is the one power the rule cannot handle, so it gives a logarithm. For $e^{3x}$ and $(2x+1)^3$ the number in front of $x$ must be divided out: differentiating $e^{3x}$ multiplies by $3$, and differentiating $(2x+1)^4$ gives $4 \\times 2 (2x+1)^3 = 8(2x+1)^3$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find $\\int 6x^2\\,dx$. Include the constant of integration, $C$.',
      answer: {type: 'expr', value: '2x^3+C', vars: ['x', 'C']},
      hint: 'Add $1$ to the power, then divide by the new power. Remember the constant.',
      solution: ['The power $2$ becomes $3$, so divide by $3$: $\\dfrac{6x^3}{3} = 2x^3$.', '$\\int 6x^2\\,dx = 2x^3 + C$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Which of these is $\\int x^4\\,dx$?',
      answer: {type: 'mcq', choices: ['$\\dfrac{x^5}{5} + C$', '$4x^3 + C$', '$x^5 + C$', '$\\dfrac{x^5}{4} + C$'], correct: 0,
        why: {1: 'That is the derivative of $x^4$. Integration goes the other way: the power goes up.',
          2: 'You raised the power but forgot to divide by the new power. Differentiating $x^5$ gives $5x^4$.',
          3: 'You divided by the old power. Divide by the new power, $5$.'}},
      hint: 'The new power is $5$. What do you divide by?',
      solution: ['Add $1$ to the power: $x^5$. Divide by the new power, $5$.', '$\\int x^4\\,dx = \\dfrac{x^5}{5} + C$. Check: differentiating gives $\\frac{5x^4}{5} = x^4$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find $\\int (3x^2 - 4x + 5)\\,dx$. Include the constant of integration, $C$.',
      answer: {type: 'expr', value: 'x^3-2x^2+5x+C', vars: ['x', 'C']},
      hint: 'Integrate each term separately. The $5$ is $5x^0$, so it becomes $5x$.',
      solution: ['$\\int 3x^2\\,dx = x^3$, $\\ \\int -4x\\,dx = -2x^2$, $\\ \\int 5\\,dx = 5x$.', '$\\int (3x^2 - 4x + 5)\\,dx = x^3 - 2x^2 + 5x + C$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Evaluate $\\displaystyle\\int_0^2 3x^2\\,dx$.',
      answer: {type: 'number', value: 8},
      hint: 'Integrate (no constant needed), then substitute the upper limit and subtract the value at the lower limit.',
      solution: ['$\\int 3x^2\\,dx = x^3$', '$\\left[x^3\\right]_0^2 = 2^3 - 0^3 = 8$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Evaluate $\\displaystyle\\int_1^2 4x^3\\,dx$.',
      answer: {type: 'number', value: 15},
      hint: 'The integral of $4x^3$ is $x^4$. Upper limit minus lower limit.',
      solution: ['$\\int 4x^3\\,dx = x^4$', '$\\left[x^4\\right]_1^2 = 2^4 - 1^4 = 16 - 1 = 15$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Find $\\int (2x + 1)^3\\,dx$. Include the constant of integration, $C$.',
      answer: {type: 'expr', value: '(2x+1)^4/8+C', vars: ['x', 'C']},
      hint: 'Raise the power of the whole bracket, divide by the new power, and also divide by the number multiplying $x$ inside the bracket.',
      solution: ['The power $3$ becomes $4$, so divide by $4$. The bracket contains $2x$, so also divide by $2$.', '$\\int (2x + 1)^3\\,dx = \\dfrac{(2x+1)^4}{4 \\times 2} + C = \\dfrac{(2x+1)^4}{8} + C$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find $\\int e^{3x}\\,dx$. Include the constant of integration, $C$.',
      answer: {type: 'expr', value: 'e^(3x)/3+C', vars: ['x', 'C']},
      hint: 'The exponential stays as it is, but the $3$ in front of $x$ has to be divided out.',
      solution: ['Differentiating $e^{3x}$ gives $3e^{3x}$, so we divide by $3$ to undo that.', '$\\int e^{3x}\\,dx = \\dfrac{1}{3}e^{3x} + C$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Evaluate $\\displaystyle\\int_1^e \\frac{5}{x}\\,dx$.',
      answer: {type: 'number', value: 5},
      hint: 'The integral of $\\frac{1}{x}$ is $\\ln|x|$. What are $\\ln e$ and $\\ln 1$?',
      solution: ['$\\int \\dfrac{5}{x}\\,dx = 5\\ln|x|$', '$\\left[5\\ln x\\right]_1^e = 5\\ln e - 5\\ln 1 = 5 \\times 1 - 5 \\times 0 = 5$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Evaluate $\\displaystyle\\int_0^{\\pi/4} 4\\cos 2x\\,dx$, where $x$ is in radians.',
      answer: {type: 'number', value: 2},
      hint: '$\\cos$ integrates to $\\sin$; divide by the $2$ in front of $x$. Then use $\\sin\\frac{\\pi}{2} = 1$.',
      solution: ['$\\int 4\\cos 2x\\,dx = \\dfrac{4\\sin 2x}{2} = 2\\sin 2x$', '$\\left[2\\sin 2x\\right]_0^{\\pi/4} = 2\\sin\\dfrac{\\pi}{2} - 2\\sin 0 = 2 - 0 = 2$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A curve has gradient $\\dfrac{dy}{dx} = 6x^2 - 2$ and passes through the point $(1, 5)$. Find the equation of the curve, giving $y$ in terms of $x$.',
      answer: {type: 'expr', value: '2x^3-2x+5', vars: ['x']},
      hint: 'Integrate the gradient to get $y$ with a constant $c$, then use the point to find $c$.',
      solution: ['$y = \\int (6x^2 - 2)\\,dx = 2x^3 - 2x + c$', 'At $(1, 5)$: $5 = 2 - 2 + c$, so $c = 5$.', '$y = 2x^3 - 2x + 5$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The curve $y = x^2 + 1$ is shown. Find the exact area of the shaded region between the curve, the $x$-axis and the lines $x = 1$ and $x = 3$.',
      figure: grid([-1, 4, -1, 11], [{fn: 'x^2+1', color: 'blue', label: '$y = x^2 + 1$'}, {shade: {fn: 'x^2+1', from: 1, to: 3}, color: 'green'}]),
      answer: {type: 'number', value: 32 / 3, exact: '32/3', unit: 'square units'},
      hint: 'The area is $\\int_1^3 (x^2 + 1)\\,dx$. Integrate, then upper limit minus lower limit.',
      solution: ['$\\int_1^3 (x^2 + 1)\\,dx = \\left[\\dfrac{x^3}{3} + x\\right]_1^3$', '$= (9 + 3) - \\left(\\dfrac{1}{3} + 1\\right) = 12 - \\dfrac{4}{3} = \\dfrac{32}{3}$ square units']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The graph of $y = x^3$ is shown. $\\int_{-1}^{1} x^3\\,dx = 0$. What is the total area between the curve and the $x$-axis for $-1 \\le x \\le 1$?',
      figure: grid([-2, 2, -2, 2], [{fn: 'x^3', color: 'blue', label: '$y = x^3$'}, {shade: {fn: 'x^3', from: -1, to: 0}, color: 'pink'}, {shade: {fn: 'x^3', from: 0, to: 1}, color: 'green'}]),
      answer: {type: 'mcq', choices: ['$\\dfrac{1}{2}$', '$0$', '$\\dfrac{1}{4}$', '$1$'], correct: 0,
        why: {1: 'The integral is $0$ because the part below the axis counts as negative and cancels the part above. Area is never negative.',
          2: 'That is only one of the two pieces. There is another piece of the same size on the other side.',
          3: 'Check each piece: $\\int_0^1 x^3\\,dx = \\frac{1}{4}$, so two pieces make $\\frac{1}{2}$, not $1$.'}},
      hint: 'The two pieces are the same size by symmetry. Find one with $\\int_0^1 x^3\\,dx$ and double it.',
      solution: ['$\\int_0^1 x^3\\,dx = \\left[\\dfrac{x^4}{4}\\right]_0^1 = \\dfrac{1}{4}$', 'The piece below the axis has the same size, $\\dfrac{1}{4}$. Total area $= \\dfrac{1}{4} + \\dfrac{1}{4} = \\dfrac{1}{2}$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The diagram shows the curve $y = x^2$ and the line $y = 3x$. Find the exact area of the shaded region enclosed between them.',
      figure: grid([-1, 5, -1, 11], [{fn: 'x^2', color: 'blue', domain: [-0.8, 3.3], label: '$y = x^2$'}, {fn: '3x', color: 'orange', domain: [-0.3, 3.5], label: '$y = 3x$'}, {shade: {fn: '3x', from: 0, to: 3, to2: 'x^2'}, color: 'green'}]),
      answer: {type: 'number', value: 4.5, exact: '9/2', unit: 'square units'},
      hint: 'Solve $x^2 = 3x$ for the limits, then integrate (line minus curve) between them.',
      solution: ['$x^2 = 3x \\Rightarrow x(x - 3) = 0$, so the graphs meet at $x = 0$ and $x = 3$.', 'The line is above the curve in between: Area $= \\int_0^3 (3x - x^2)\\,dx = \\left[\\dfrac{3x^2}{2} - \\dfrac{x^3}{3}\\right]_0^3$', '$= \\dfrac{27}{2} - 9 = \\dfrac{9}{2}$ square units']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Find the total area of the region bounded by the curve $y = x^2 - 3x$, the $x$-axis and the lines $x = 0$ and $x = 4$. Give your answer as an exact fraction.',
      figure: grid([-1, 5, -3, 5], [{fn: 'x^2-3x', color: 'blue', label: '$y = x^2 - 3x$'}, {shade: {fn: 'x^2-3x', from: 0, to: 3}, color: 'pink'}, {shade: {fn: 'x^2-3x', from: 3, to: 4}, color: 'green'}]),
      answer: {type: 'number', value: 19 / 3, exact: '19/3', unit: 'square units'},
      hint: 'The curve crosses the axis at $x = 3$. Work out $\\int_0^3$ and $\\int_3^4$ separately, and add the sizes of the two areas.',
      solution: ['$\\int (x^2 - 3x)\\,dx = \\dfrac{x^3}{3} - \\dfrac{3x^2}{2}$. The curve crosses the axis at $x = 0$ and $x = 3$.', '$\\int_0^3 = \\left(9 - \\dfrac{27}{2}\\right) - 0 = -\\dfrac{9}{2}$ (below the axis, so the area is $\\frac{9}{2}$).', '$\\int_3^4 = \\left(\\dfrac{64}{3} - 24\\right) - \\left(-\\dfrac{9}{2}\\right) = -\\dfrac{8}{3} + \\dfrac{9}{2} = \\dfrac{11}{6}$.', 'Total area $= \\dfrac{9}{2} + \\dfrac{11}{6} = \\dfrac{27}{6} + \\dfrac{11}{6} = \\dfrac{19}{3}$ square units.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A curve has gradient $\\dfrac{dy}{dx} = 6x^2 - 4x + 1$ and passes through the point $(1, 4)$. Find the $y$-coordinate of the point on the curve where $x = 2$.',
      answer: {type: 'number', value: 13},
      hint: 'Integrate to find $y$ with a constant, use $(1, 4)$ to find the constant, then substitute $x = 2$.',
      solution: ['$y = \\int (6x^2 - 4x + 1)\\,dx = 2x^3 - 2x^2 + x + c$', 'At $(1, 4)$: $4 = 2 - 2 + 1 + c$, so $c = 3$.', 'At $x = 2$: $y = 2(8) - 2(4) + 2 + 3 = 16 - 8 + 2 + 3 = 13$.']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'Evaluate $\\displaystyle\\int_0^1 e^{2x}\\,dx$. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: (Math.exp(2) - 1) / 2, sf: 3},
      hint: 'Integrate $e^{2x}$ by dividing by $2$, then substitute the limits. Remember $e^0 = 1$.',
      solution: ['$\\int e^{2x}\\,dx = \\dfrac{1}{2}e^{2x}$', '$\\left[\\dfrac{1}{2}e^{2x}\\right]_0^1 = \\dfrac{1}{2}e^2 - \\dfrac{1}{2}e^0 = \\dfrac{e^2 - 1}{2}$', '$= 3.1945\\ldots = 3.19$ (3 s.f.)']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Indefinite integral of a polynomial (answer includes + C)
      id: 'g-poly', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 't']);
        const n = r.int(2, 4);
        const A = {};                                   // antiderivative coefficients, degrees 1..n+1
        for (let d = 1; d <= n; d++) A[d] = r.int(-4, 4);
        A[n + 1] = r.nonzero(-4, 4);
        if (Object.values(A).filter(Boolean).length < 2) A[1] = r.nonzero(-4, 4);
        const c = {};                                   // integrand coefficients, degrees 0..n
        for (let d = 0; d <= n; d++) c[d] = A[d + 1] * (d + 1);
        const integrand = tex.poly(Array.from({length: n + 1}, (_, i) => c[n - i]), v);
        const ans = Array.from({length: n + 2}, (_, i) => (i === n + 1 ? 0 : A[n + 1 - i]));
        const lines = [];
        for (let d = 0; d <= n; d++) {
          if (!c[d]) continue;
          lines.push(`$${tex.term(c[d], v, d, true)}$ becomes $\\dfrac{${tex.term(c[d], v, d + 1, true)}}{${d + 1}} = ${tex.term(A[d + 1], v, d + 1, true)}$`);
        }
        return {
          level: 1, calc: false,
          prompt: `Find $\\int (${integrand})\\,d${v}$. Include the constant of integration, $C$.`,
          answer: {type: 'expr', value: `${plain.poly(ans, v)}+C`, vars: [v, 'C']},
          hint: 'Integrate each term: add $1$ to its power and divide by the new power. A plain number gains a factor of $' + v + '$. Add the constant.',
          solution: ['Term by term: add $1$ to the power, divide by the new power.', lines.join('; ') + '.', `$\\int (${integrand})\\,d${v} = ${tex.poly(ans, v)} + C$`]
        };
      }
    },
    {
      // Definite integral of k x^n with a whole-number answer
      id: 'g-definite', level: 1,
      make(r) {
        let n, m, p, q;
        do { n = r.int(1, 3); m = r.int(1, 3); p = r.int(0, 2); q = r.int(p + 1, 4); }
        while ((n === 3 && m === 1 && p === 1 && q === 2) || (n === 2 && m === 1 && p === 0 && q === 2) || q ** (n + 1) > 70);
        const k = m * (n + 1), F = tex.term(m, 'x', n + 1, true);
        const val = m * (q ** (n + 1) - p ** (n + 1));
        const mul = x => (m === 1 ? `${x}` : `${m} \\times ${x}`);
        return {
          level: 1, calc: false,
          prompt: r.pick(['Evaluate', 'Find the value of']) + ` $\\displaystyle\\int_{${p}}^{${q}} ${tex.term(k, 'x', n, true)}\\,dx$.`,
          answer: {type: 'number', value: val},
          hint: 'Integrate (no constant is needed), then substitute the upper limit and subtract the value at the lower limit.',
          solution: p === 0
            ? [`$\\int ${tex.term(k, 'x', n, true)}\\,dx = ${F}$`, `$\\left[${F}\\right]_{0}^{${q}} = ${mul(q ** (n + 1))}$, because the value at $0$ is $0$.`, `$= ${val}$`]
            : [`$\\int ${tex.term(k, 'x', n, true)}\\,dx = ${F}$`, `$\\left[${F}\\right]_{${p}}^{${q}} = (${mul(q ** (n + 1))}) - (${mul(p ** (n + 1))})$`, `$= ${m * q ** (n + 1)} - ${m * p ** (n + 1)} = ${val}$`]
        };
      }
    },
    {
      // Integral of (ax+b)^n, including negative powers
      id: 'g-bracket', level: 2,
      make(r) {
        const n = r.pick([2, 3, 4, -2, -3]), a = r.int(2, 4), b = r.nonzero(-5, 5);
        const br = tex.poly([a, b]), ap = plain.poly([a, b]);
        const D = a * (n + 1), e = n + 1;
        const integrand = n > 0 ? `(${br})^{${n}}` : `\\dfrac{1}{(${br})^{${-n}}}`;
        const ansTex = n > 0 ? `\\dfrac{(${br})^{${e}}}{${D}}` : `-\\dfrac{1}{${-D}${-e === 1 ? '' : ''}(${br})${-e === 1 ? '' : `^{${-e}}`}}`;
        return {
          level: 2, calc: false,
          prompt: `Find $\\int ${integrand}\\,dx$. Include the constant of integration, $C$.`,
          answer: {type: 'expr', value: `(${ap})^(${e})/(${D})+C`, vars: ['x', 'C']},
          hint: `Add $1$ to the power of the bracket and divide by the new power, then also divide by the number multiplying $x$ inside the bracket, $${a}$.`,
          solution: [n > 0 ? `The power $${n}$ becomes $${e}$.` : `Write it as $(${br})^{${n}}$. The power $${n}$ becomes $${e}$.`,
            `Divide by the new power, $${e}$, and by the $${a}$ in front of $x$: $${e} \\times ${a} = ${D}$.`, `$\\int ${integrand}\\,dx = ${ansTex} + C$`]
        };
      }
    },
    {
      // Exponential and trig functions of ax
      id: 'g-func', level: 2,
      make(r) {
        const kind = r.pick(['exp', 'sin', 'cos', 'sec']), a = r.int(2, 5), m = r.int(1, 4), k = m * a;
        const mm = m === 1 ? '' : `${m}`, pm = m === 1 ? '' : `${m}*`;
        const spec = {
          exp: {f: `${k}e^{${a}x}`, F: `${mm}e^{${a}x}`, p: `${pm}e^(${a}x)`, note: `$e^{${a}x}$ integrates to $e^{${a}x}$ (then divide by $${a}$)`},
          sin: {f: `${k}\\sin ${a}x`, F: `-${mm}\\cos ${a}x`, p: `-${pm}cos(${a}x)`, note: `$\\sin$ integrates to $-\\cos$ (then divide by $${a}$)`},
          cos: {f: `${k}\\cos ${a}x`, F: `${mm}\\sin ${a}x`, p: `${pm}sin(${a}x)`, note: `$\\cos$ integrates to $\\sin$ (then divide by $${a}$)`},
          sec: {f: `${k}\\sec^2 ${a}x`, F: `${mm}\\tan ${a}x`, p: `${pm}tan(${a}x)`, note: `$\\sec^2$ integrates to $\\tan$ (then divide by $${a}$)`}
        }[kind];
        return {
          level: 2, calc: false,
          prompt: `Find $\\int ${spec.f}\\,dx$${kind === 'exp' ? '.' : ', where $x$ is in radians.'} Include the constant of integration, $C$.`,
          answer: {type: 'expr', value: `${spec.p}+C`, vars: ['x', 'C']},
          hint: 'Integrate the standard function, then divide by the number multiplying $x$ inside it.',
          solution: [`${spec.note}.`, `$\\dfrac{${k}}{${a}} = ${m}$, so the coefficient is $${m}$.`, `$\\int ${spec.f}\\,dx = ${spec.F} + C$`]
        };
      }
    },
    {
      // Find the curve from its gradient and a point on it
      id: 'g-curve', level: 2,
      make(r) {
        const A = r.int(1, 3), B = r.int(-3, 3), S = r.int(-4, 4), K = r.int(-5, 5), x0 = r.pick([1, 2, -1]);
        const grad = tex.poly([3 * A, 2 * B, S]), y = tex.poly([A, B, S]);
        const val = A * x0 ** 3 + B * x0 ** 2 + S * x0, y0 = val + K;
        return {
          level: 2, calc: false,
          prompt: `A curve has gradient $\\dfrac{dy}{dx} = ${grad}$ and passes through the point $(${x0}, ${y0})$. Find the equation of the curve, giving $y$ in terms of $x$.`,
          answer: {type: 'expr', value: plain.poly([A, B, S, K]), vars: ['x']},
          hint: 'Integrate the gradient to get $y$ with a constant $c$, then substitute the point to find $c$.',
          solution: [`$y = \\int (${grad})\\,dx = ${tex.poly([A, B, S, 0])} + c$`, `Substitute $x = ${x0}$, $y = ${y0}$: $${y0} = ${val} + c$, so $c = ${K}$.`, `$y = ${tex.poly([A, B, S, K])}$`]
        };
      }
    },
    {
      // Area between a line and a curve, or a curve and the x-axis (exact)
      id: 'g-area', level: 3,
      make(r) {
        const between = r.chance(0.5);
        const m = between ? r.int(2, 4) : r.int(2, 6);
        const f = frac(m ** 3, 6, {unit: 'square units'});
        const lines = between ? [`Set the equations equal: $x^2 = ${m}x \\Rightarrow x(x - ${m}) = 0$, so they meet at $x = 0$ and $x = ${m}$.`, `The line is above the curve between them, so the area is $\\int_0^{${m}} (${m}x - x^2)\\,dx$.`]
          : [`The curve crosses the $x$-axis where $x(${m} - x) = 0$, so at $x = 0$ and $x = ${m}$, and it is above the axis in between.`, `The area is $\\int_0^{${m}} (${m}x - x^2)\\,dx$.`];
        const view = between ? [-1, m + 1, -1, m * m + 2] : [-1, m + 1, -1, Math.ceil(m * m / 4) + 2];
        const items = between
          ? [{fn: 'x^2', color: 'blue', domain: [-0.5, m + 0.4], label: '$y = x^2$'}, {fn: `${m}x`, color: 'orange', domain: [-0.3, m + 0.4], label: `$y = ${m}x$`}, {shade: {fn: `${m}x`, from: 0, to: m, to2: 'x^2'}, color: 'green'}]
          : [{fn: `${m}x-x^2`, color: 'blue', domain: [-0.3, m + 0.3], label: `$y = x(${m} - x)$`}, {shade: {fn: `${m}x-x^2`, from: 0, to: m}, color: 'green'}];
        return {
          level: 3, calc: false,
          prompt: between ? `The curve $y = x^2$ and the line $y = ${m}x$ enclose a region. Find the exact area of this region.`
            : `Find the exact area of the region enclosed by the curve $y = x(${m} - x)$ and the $x$-axis.`,
          figure: grid(view, items),
          answer: f.answer,
          hint: between ? 'Find where the line meets the curve for the limits, then integrate the line minus the curve.' : 'Find where the curve meets the $x$-axis for the limits, then integrate.',
          solution: [...lines, `$\\left[\\dfrac{${m}x^2}{2} - \\dfrac{x^3}{3}\\right]_0^{${m}} = \\dfrac{${m ** 3}}{2} - \\dfrac{${m ** 3}}{3} = ${f.tex}$ square units`]
        };
      }
    },
    {
      // Definite integral of k(ax+b)^n, whole-number answer
      id: 'g-def-bracket', level: 3,
      make(r) {
        const a = r.int(1, 4), b = r.int(1, 4), n = r.int(2, 3), m = r.int(1, 2), p = r.int(0, 1), q = r.int(p + 1, 2);
        const k = m * a * (n + 1), br = tex.poly([a, b]);
        const top = a * q + b, low = a * p + b, val = m * (top ** (n + 1) - low ** (n + 1));
        const mul = x => (m === 1 ? `${x}` : `${m}(${x})`);
        return {
          level: 3, calc: false,
          prompt: `Evaluate $\\displaystyle\\int_{${p}}^{${q}} ${k}(${br})^{${n}}\\,dx$.`,
          answer: {type: 'number', value: val},
          hint: 'Integrate using the bracket rule: the new power is the bottom of the fraction, and so is the number multiplying $x$. Then substitute the limits.',
          solution: [`$\\int ${k}(${br})^{${n}}\\,dx = \\dfrac{${k}(${br})^{${n + 1}}}{${n + 1} \\times ${a}} = ${m === 1 ? '' : m}(${br})^{${n + 1}}$`,
            `$\\left[${m === 1 ? '' : m}(${br})^{${n + 1}}\\right]_${p}^${q} = ${mul(`${top}^{${n + 1}}`)} - ${mul(`${low}^{${n + 1}}`)}$`, `$= ${m * top ** (n + 1)} - ${m * low ** (n + 1)} = ${val}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colours: curves blue, lines yellow, areas green (pink where the curve is below the axis), key points pink.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-1, 4, -1, 11], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Rectangles and triangles are easy to measure. But how do you find the area under a curve like this?',
            do: [{title: 'Integration'}, {draw: {fn: 'x^2+1', id: 'curve', color: 'blue', label: '$y = x^2 + 1$'}}]},
          {say: 'This region, under the curve between x equals zero and x equals three, is exactly what integration measures.',
            do: [{draw: {shade: {fn: 'x^2+1', from: 0, to: 3}, id: 'area', color: 'green'}}, {text: 'Area under the curve from $x = 0$ to $x = 3$'}]},
          {say: 'The secret is that integration undoes differentiation. So let us start there.',
            do: [{text: 'Integration is the **reverse** of differentiation', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Running it backwards',
        layout: 'split',
        figure: {view: [-3, 3, -3, 7], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Differentiate x squared and you get two x.',
            do: [{title: 'The constant of integration'}, {draw: {fn: 'x^2', id: 'c0', color: 'blue', label: '$y = x^2$'}},
              {math: '\\frac{d}{dx}(x^2) = 2x', id: 'd'}]},
          {say: 'So integrating two x takes you back to x squared.',
            do: [{math: '\\int 2x\\,dx = x^2', id: 'i'}]},
          {say: 'But x squared plus two, and x squared minus one, also differentiate to two x.',
            do: [{draw: [{fn: 'x^2+2', id: 'c1', color: 'yellow'}, {fn: 'x^2-1', id: 'c2', color: 'pink'}]}]},
          {say: 'Same slope everywhere, just shifted up or down. So we always add a constant, called C.',
            do: [{replace: 'i', math: '\\int 2x\\,dx = x^2 + C'}, {box: 'i'}]}
        ]
      },
      {
        chapter: 'The rules',
        layout: 'board',
        beats: [
          {say: 'Here is the rule for powers. Add one to the power, then divide by the new power.',
            do: [{title: 'Integrating powers of x'}, {math: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C', id: 'rule', note: '$n \\neq -1$'}]},
          {say: 'Try six x squared. The power goes up to three, and we divide six by three.',
            do: [{math: '\\int 6x^2\\,dx = \\frac{6x^3}{3} + C = 2x^3 + C', id: 'e1'}]},
          {say: 'Do sums term by term. Minus six x becomes minus three x squared, and even a plain five gains an x.',
            do: [{math: '\\int (4x^3 - 6x + 5)\\,dx', id: 'q'}, {math: '= x^4 - 3x^2 + 5x + C', id: 'a'}]},
          {say: 'Check by differentiating your answer: four x cubed, minus six x, plus five. You land back on the start.',
            do: [{text: 'Differentiate: $4x^3 - 6x + 5$ ✓', tone: 'good'}]},
          {say: 'One special case. One over x would need dividing by zero, so it gives a natural logarithm instead.',
            do: [{clear: 'board'}, {math: '\\int \\frac{1}{x}\\,dx = \\ln|x| + C', id: 'ln'}]},
          {say: 'The exponential e to the three x integrates to a third of itself. Divide by the three.',
            do: [{math: '\\int e^{3x}\\,dx = \\tfrac{1}{3}e^{3x} + C', id: 'ex'}]},
          {say: 'The same goes for a bracket: divide by the number in front of x. Two x plus one, cubed, gives two x plus one to the fourth, over four times two.',
            do: [{math: '\\int (2x+1)^3\\,dx = \\frac{(2x+1)^4}{4 \\times 2} + C', id: 'br', note: 'divide by the number in front of $x$, $2$'}]}
        ]
      },
      {
        chapter: 'Definite integrals',
        layout: 'split',
        figure: {view: [-1, 4, -1, 11], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'To find the area under the curve, put limits on the integral: from zero to three.',
            do: [{title: 'Area as an integral'}, {draw: [{fn: 'x^2+1', id: 'curve', color: 'blue'}, {shade: {fn: 'x^2+1', from: 0, to: 3}, id: 'area', color: 'green'}]},
              {math: '\\int_0^3 (x^2 + 1)\\,dx', id: 'q'}]},
          {say: 'Integrate, in square brackets. No constant is needed, because it cancels when we subtract.',
            do: [{math: '= \\left[\\tfrac{x^3}{3} + x\\right]_0^3', id: 's1'}]},
          {say: 'Substitute the top limit, then subtract what you get from the bottom limit.',
            do: [{math: '= (9 + 3) - (0 + 0)', id: 's2'}]},
          {say: 'The area is twelve square units.',
            do: [{math: '= 12', id: 'ans'}, {box: 'ans'}]},
          {say: 'A quick check: the strip is three wide, and the curve is between one and ten tall, so an area of twelve is sensible.',
            do: [{text: 'Check: width $3$, height between $1$ and $10$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Time to practise. Remember the order: integrate, put in the top limit, then subtract the bottom limit.',
            do: [{title: 'Try it'}, {text: 'Integrate, then $F(\\text{top}) - F(\\text{bottom})$'}]},
          {say: 'Your turn. Work out the integral of two x, from one to three.',
            do: [{clear: 'board'}, {math: '\\int_1^3 2x\\,dx', id: 'tq'}, {try: 'Evaluate $\\int_1^3 2x\\,dx$.', seconds: 7}]},
          {say: 'Two x integrates to x squared. Nine, minus one, is eight.',
            do: [{answer: '$\\left[x^2\\right]_1^3 = 9 - 1 = 8$'}]}
        ]
      },
      {
        chapter: 'Below the axis',
        layout: 'split',
        figure: {view: [-1, 4, -2, 4], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Now a curve that dips below the axis: x squared minus two x, from zero to three.',
            do: [{title: 'Curves below the axis'}, {draw: {fn: 'x^2-2x', id: 'curve', color: 'blue', label: '$y = x^2 - 2x$'}},
              {math: '\\int_0^3 (x^2 - 2x)\\,dx', id: 'q'}]},
          {say: 'Integrate and substitute. Nine minus nine is zero.',
            do: [{math: '= \\left[\\tfrac{x^3}{3} - x^2\\right]_0^3 = 0', id: 's'}]},
          {say: 'Zero? There is clearly area here. The part below the axis counts as negative, and it cancels the part above.',
            do: [{draw: [{shade: {fn: 'x^2-2x', from: 0, to: 2}, id: 'neg', color: 'pink'}, {shade: {fn: 'x^2-2x', from: 2, to: 3}, id: 'pos', color: 'green'}]},
              {strike: 's'}, {text: 'Not the area: the parts cancel', tone: 'warn'}]},
          {say: 'So split at the crossing, where x equals two, and find each part separately.',
            do: [{clear: 'board'}, {math: '\\int_0^2 = -\\tfrac{4}{3}', id: 'p1', note: 'below the axis'}, {math: '\\int_2^3 = +\\tfrac{4}{3}', id: 'p2', note: 'above'}]},
          {say: 'Area is never negative, so add the sizes: four thirds plus four thirds is eight thirds.',
            do: [{math: '\\text{Area} = \\tfrac{4}{3} + \\tfrac{4}{3} = \\tfrac{8}{3}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Exam-style: between curves',
        layout: 'split',
        figure: {view: [-1, 3.5, -1, 5], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'An exam style question. The curve y equals x squared and the line y equals two x enclose a region. Find its area.',
            do: [{title: 'Area between a line and a curve'}, {draw: [{fn: 'x^2', id: 'c', domain: [-0.5, 2.3], color: 'blue', label: '$y = x^2$'}, {fn: '2x', id: 'l', domain: [-0.4, 2.4], color: 'yellow', label: '$y = 2x$'}]}]},
          {say: 'First find where they meet. Set the equations equal.',
            do: [{math: 'x^2 = 2x', id: 'e1'}, {math: 'x(x - 2) = 0', id: 'e2'}, {draw: [{point: [0, 0], color: 'pink'}, {point: [2, 4], color: 'pink'}]}]},
          {say: 'They meet at x equals zero and x equals two. Those are the limits.',
            do: [{math: 'x = 0 \\text{ or } x = 2', id: 'e3'}]},
          {say: 'In between, the line is above the curve. So integrate the line minus the curve.',
            do: [{clear: 'board'}, {draw: {shade: {fn: '2x', from: 0, to: 2, to2: 'x^2'}, id: 'reg', color: 'green'}}, {math: '\\int_0^2 (2x - x^2)\\,dx', id: 'q'}]},
          {say: 'Integrate: x squared, minus x cubed over three.',
            do: [{math: '= \\left[x^2 - \\tfrac{x^3}{3}\\right]_0^2', id: 's1'}]},
          {say: 'Substitute two: four, minus eight thirds, which is four thirds.',
            do: [{math: '= \\left(4 - \\tfrac{8}{3}\\right) - 0 = \\tfrac{4}{3}', id: 'ans'}, {box: 'ans'}]},
          {say: 'About one and a third: a thin sliver between the line and the curve, which matches the picture.',
            do: [{text: 'Check: a small region, so a small area', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Mistakes and recap',
        layout: 'board',
        beats: [
          {say: 'Two slips to avoid. First, raising the power but forgetting to divide.',
            do: [{title: 'Common mistakes'}, {math: '\\int 6x^2\\,dx = 6x^3 + C', id: 'w', note: 'wrong: forgot to divide'}, {strike: 'w'}, {math: '= 2x^3 + C', id: 'r'}]},
          {say: 'Differentiating the wrong answer gives eighteen x squared, which exposes the slip.',
            do: [{text: 'Check: $\\frac{d}{dx}(6x^3) = 18x^2 \\neq 6x^2$', tone: 'warn'}]},
          {say: 'Second, leaving out the constant on an indefinite integral. Always write plus C.',
            do: [{text: 'Indefinite integral: always $+ C$', tone: 'warn'}]},
          {say: 'To recap. Integrate by raising the power and dividing, and add C.',
            do: [{clear: 'board'}, {list: ['Power up by one, divide by the new power, add $C$', 'Definite integral: $F(b) - F(a)$']}]},
          {say: 'For area, split where the curve crosses the axis, and between two graphs take top minus bottom.',
            do: [{list: ['Area: split at crossings, add sizes', 'Between graphs: top minus bottom']}]}
        ]
      }
    ]
  }
};
