// Curves, gradients and differentiation (0580 E2.10, E2.11, E2.12; 0607 E3.1, E3.5): recognising cubic,
// reciprocal (a/x + b) and exponential (a × r^x + b) graphs with their intercepts and asymptotes; estimating the
// gradient of a curve from a tangent; differentiating sums of ax^n (n a positive integer or zero) to find
// gradients and stationary points, and telling maxima from minima. Tables of values and reading solutions from
// graphs are in `graphs`, completing the square in `quadratics`, growth and decay contexts in `growth`.
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** Axes figure for a practice card: grid lines every 1 (every 2 on y when the range is tall). */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: view[3] - view[2] > 11 ? [1, 2] : 1, items});
/** Derivative of a polynomial given by its coefficients, highest power first. */
const deriv = cs => cs.slice(0, -1).map((c, i) => c * (cs.length - 1 - i));
/** Value of a polynomial (coefficients highest power first) at x. */
const val = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
/** Substitution, e.g. 2x³ − 5x + 1 at x = −2 → "2(-2)^3 - 5(-2) + 1". */
function subst(cs, X) {
  const n = cs.length - 1;
  let out = '';
  cs.forEach((c, i) => {
    if (!c) return;
    const p = n - i, a = Math.abs(c);
    const body = p === 0 ? tex.num(a) : `${a === 1 ? '' : tex.num(a)}(${tex.num(X)})${p > 1 ? `^${p}` : ''}`;
    out += out === '' ? `${c < 0 ? '-' : ''}${body}` : ` ${c < 0 ? '-' : '+'} ${body}`;
  });
  return out;
}
/** The value of each term, joined: "-16 + 10 + 1" (zero terms left out). */
function termVals(cs, X) {
  const n = cs.length - 1;
  let out = '';
  cs.forEach((c, i) => {
    const v = c * X ** (n - i);
    if (!v) return;
    out += out === '' ? tex.num(v) : ` ${v < 0 ? '-' : '+'} ${tex.num(Math.abs(v))}`;
  });
  return out || '0';
}
/** "2(-2)^3 - 5(-2) + 1 = -16 + 10 + 1 = -5" (X must not be 0). */
function evalLine(cs, X) {
  const s = subst(cs, X), t = termVals(cs, X), v = tex.num(val(cs, X));
  return t === v ? `${s} = ${v}` : `${s} = ${t} = ${v}`;
}

export default {
  id: 'curve-graphs',
  title: 'Curves, gradients and differentiation',
  unit: 'algebra',
  tier: 'extended',
  requires: ['graphs', 'quadratics'],
  syllabus: {'0580': ['E2.10', 'E2.11', 'E2.12'], '0607': ['E3.1', 'E3.5']},
  summary: 'Recognise cubic, reciprocal and exponential graphs, find gradients with tangents and by differentiating, and locate maximum and minimum points.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Engineers, economists and scientists constantly ask how fast something is changing, and on a graph that is the steepness of a curve. Here you learn to recognise the main curve shapes, estimate a gradient from a graph, and then find it exactly by differentiating, which also finds the highest and lowest points of a curve.',
    sections: [
      {
        title: 'Recognising curve shapes',
        body: [
          'A **cubic**, $y = ax^3 + bx^2 + cx + d$, is S-shaped. With $a > 0$ it runs from bottom left to top right; with $a < 0$ it runs from top left to bottom right. It can have two turning points (like $y = x^3 - 3x$) or none (like $y = x^3$). The forms you are expected to sketch are $y = ax^3 + b$ and $y = ax^3 + bx^2 + cx$.',
          'A **reciprocal** graph, $y = \\dfrac{a}{x} + b$, has two separate branches. There is no point at $x = 0$ (you cannot divide by zero), and $y$ never equals $b$ (because $\\frac{a}{x}$ is never $0$). The lines $x = 0$ and $y = b$ are its **asymptotes**: lines the curve gets closer and closer to but never reaches.',
          'An **exponential** graph, $y = a \\times r^x + b$ with $r > 0$, crosses the $y$-axis at $(0, a + b)$, because $r^0 = 1$. Its asymptote is $y = b$. With $a > 0$ and $r > 1$ it shows growth: almost flat on the left, then climbing ever more steeply. With $0 < r < 1$ it shows decay.'
        ],
        tip: 'To find an asymptote, ask two questions: which value can $x$ never take, and which value can $y$ get close to but never reach?'
      },
      {
        title: 'The gradient of a curve',
        body: [
          'A curve does not have one gradient: its steepness changes as you move along it. The gradient at a point is the gradient of the **tangent** there, the straight line that just touches the curve at that point.',
          'To estimate it from a graph, rule the tangent carefully, choose two points on it that are far apart, and work out the change in $y$ divided by the change in $x$. Downhill from left to right means a negative gradient.'
        ],
        formula: '\\text{gradient} = \\dfrac{y_2 - y_1}{x_2 - x_1}',
        tip: 'A tangent touches the curve at the point without cutting across it there. Make it long and use points where it crosses grid lines: the further apart they are, the better your estimate.'
      },
      {
        title: 'Differentiation',
        body: [
          'Tangents to $y = x^2$ at $x = 1, 2, 3$ have gradients $2, 4, 6$: always $2x$. A formula like this, which gives the gradient at any point, is the **derivative**, written $\\dfrac{dy}{dx}$. Finding it is called **differentiating**.',
          'For a power of $x$: multiply by the power, then reduce the power by one. So $x^3 \\to 3x^2$, $5x^4 \\to 20x^3$, $7x \\to 7$ (a line of gradient $7$) and a constant $\\to 0$ (a flat line). Differentiate a sum one term at a time.',
          'To find the gradient at a point, substitute its $x$-coordinate into $\\dfrac{dy}{dx}$, not into $y$.'
        ],
        formula: '\\dfrac{d}{dx}\\left(ax^n\\right) = nax^{n-1}',
        tip: 'Write each term as a number times a power of $x$ first: $y = x(x + 4) = x^2 + 4x$, so $\\frac{dy}{dx} = 2x + 4$.'
      },
      {
        title: 'Stationary points: maximum or minimum?',
        body: [
          'At the top of a hill or the bottom of a valley the tangent is flat, so $\\dfrac{dy}{dx} = 0$. These are **stationary points** (turning points). Solve $\\dfrac{dy}{dx} = 0$ to find their $x$-coordinates, then substitute into the equation of the curve to find $y$.',
          'To tell them apart, either check the gradient just either side (positive then negative is a maximum; negative then positive is a minimum), or differentiate again to get the **second derivative** $\\dfrac{d^2y}{dx^2}$: it is negative at a maximum and positive at a minimum.'
        ],
        tip: 'Check with the shape: a cubic with a positive $x^3$ term has its maximum to the left of its minimum.'
      }
    ],
    keyFacts: [
      {label: 'Differentiating a power of $x$', tex: '\\dfrac{d}{dx}\\left(ax^n\\right) = nax^{n-1}'},
      {label: 'A constant differentiates to zero', tex: '\\dfrac{d}{dx}(c) = 0'},
      {label: 'Stationary (turning) points', tex: '\\dfrac{dy}{dx} = 0'},
      {label: 'Maximum or minimum', tex: '\\dfrac{d^2y}{dx^2} < 0:\\ \\text{maximum} \\qquad \\dfrac{d^2y}{dx^2} > 0:\\ \\text{minimum}'},
      {label: 'Asymptotes of a reciprocal graph', tex: 'y = \\dfrac{a}{x} + b:\\quad x = 0 \\text{ and } y = b'},
      {label: 'Exponential graph: crosses the $y$-axis at $(0, a + b)$', tex: 'y = a \\times r^x + b:\\quad \\text{asymptote } y = b'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Key features of an exponential graph',
      level: 1,
      question: 'Describe the graph of $y = 2^x + 1$: where it crosses the $y$-axis, its asymptote and its shape.',
      steps: [
        {text: 'On the $y$-axis $x = 0$. Any positive number to the power $0$ is $1$, so $2^0 = 1$, not $0$.', tex: 'y = 2^0 + 1 = 1 + 1 = 2'},
        {text: 'For very negative $x$, $2^x$ is tiny but never zero: for example $2^{-10} = \\frac{1}{1024}$. So $y$ gets closer and closer to $1$ without reaching it.', tex: '\\text{asymptote: } y = 1'},
        {text: 'For positive $x$, $2^x$ doubles each time $x$ goes up by $1$, so the curve climbs faster and faster.', tex: 'x = 1, 2, 3:\\quad y = 3,\\ 5,\\ 9'},
        {text: 'Check: every $y$-value is above $1$, which fits the asymptote $y = 1$.'}
      ],
      answer: 'It crosses the $y$-axis at $(0, 2)$, approaches the asymptote $y = 1$ on the left, and rises ever more steeply to the right.'
    },
    {
      title: 'The gradient at a point',
      level: 2,
      question: 'Find the gradient of the curve $y = x^3 - 4x^2 + 5$ at the point $(3, -4)$.',
      steps: [
        {text: 'The gradient changes along a curve, so first find the gradient formula. Differentiate each term: multiply by the power, then reduce the power by one. The constant $5$ differentiates to $0$.', tex: '\\dfrac{dy}{dx} = 3x^2 - 8x'},
        {text: 'Substitute the $x$-coordinate of the point into $\\frac{dy}{dx}$ (putting it into $y$ would give the height, $-4$, instead).', tex: 'x = 3:\\quad 3(3)^2 - 8(3) = 27 - 24 = 3'},
        {text: 'Check the point is on the curve: $27 - 36 + 5 = -4$ $\\checkmark$. The gradient is positive, so the curve is going uphill there.'}
      ],
      answer: 'The gradient is $3$.'
    },
    {
      title: 'Exam-style: stationary points and their nature',
      level: 3,
      question: 'The curve $y = 2x^3 + 3x^2 - 12x + 1$ has two stationary points. Find their coordinates and determine whether each one is a maximum or a minimum.',
      steps: [
        {text: 'At a stationary point the tangent is flat, so the gradient is zero. Differentiate first.', tex: '\\dfrac{dy}{dx} = 6x^2 + 6x - 12'},
        {text: 'Set it equal to zero. Every term has a factor of $6$, so take it out before factorising.', tex: '6(x^2 + x - 2) = 6(x + 2)(x - 1) = 0 \\Rightarrow x = -2 \\text{ or } x = 1'},
        {text: 'Find each $y$-coordinate by substituting into the equation of the **curve**. Substituting into $\\frac{dy}{dx}$ would just give $0$.', tex: 'x = -2:\\ y = -16 + 12 + 24 + 1 = 21 \\qquad x = 1:\\ y = 2 + 3 - 12 + 1 = -6'},
        {text: 'Differentiate again. A negative second derivative means a maximum; a positive one means a minimum.', tex: '\\dfrac{d^2y}{dx^2} = 12x + 6:\\quad x = -2 \\to -18 < 0,\\quad x = 1 \\to 18 > 0'},
        {text: 'Sense check: a cubic with a positive $x^3$ term has its maximum on the left and its minimum on the right, which matches.'}
      ],
      answer: 'Maximum at $(-2, 21)$; minimum at $(1, -6)$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Keeping the constant: $y = 2x^3 + 5x - 7$, so $\\dfrac{dy}{dx} = 6x^2 + 5 - 7$.',
      right: '$\\dfrac{dy}{dx} = 6x^2 + 5$. The $5x$ becomes $5$ and the $-7$ becomes $0$.',
      why: 'A constant only moves the graph up or down; it does not change how steep it is. On its own, $y = -7$ is a flat line with gradient $0$.'
    },
    {
      wrong: 'Taking the $y$-coordinate of a stationary point from $\\dfrac{dy}{dx}$: "at $x = 2$, $\\frac{dy}{dx} = 0$, so the point is $(2, 0)$".',
      right: 'Substitute $x = 2$ into the equation of the curve to find the height of the point.',
      why: '$\\frac{dy}{dx}$ is the gradient, not the height. It equals $0$ at every stationary point, so it cannot tell you the $y$-coordinate.'
    },
    {
      wrong: 'Saying $y = 3^x + 2$ crosses the $y$-axis at $(0, 2)$, because "$3^0 = 0$".',
      right: '$3^0 = 1$, so $y = 1 + 2 = 3$ and the point is $(0, 3)$.',
      why: 'Any positive number to the power $0$ is $1$: each step down in the power divides by $3$, so $3^2 = 9$, $3^1 = 3$, $3^0 = 1$. The line $y = 2$ is the asymptote, which the curve never reaches.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find $\\dfrac{dy}{dx}$ when $y = 5x^3 - 2x^2 + 7$.',
      answer: {type: 'expr', value: '15x^2-4x', vars: ['x']},
      hint: 'Take one term at a time: multiply by the power, then reduce the power by one. What does a number on its own become?',
      solution: ['$5x^3 \\to 15x^2$ and $-2x^2 \\to -4x$.', 'The constant $7$ has gradient $0$, so it disappears.', '$\\dfrac{dy}{dx} = 15x^2 - 4x$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The sketch shows a curve that crosses the $y$-axis at $(0, 1)$ and gets closer and closer to the $x$-axis on the left without reaching it. Which equation could it be?',
      figure: grid([-5, 3, -1, 7], [{fn: '2^x', color: 'blue'}, {point: [0, 1], color: 'pink', label: '$(0, 1)$', anchor: 'se'}]),
      answer: {type: 'mcq', choices: ['$y = 2^x$', '$y = x^2 + 1$', '$y = \\dfrac{1}{x}$', '$y = x^3 + 1$'], correct: 0,
        why: {1: 'A parabola is symmetrical about its turning point: $y = x^2 + 1$ would rise again on the left instead of flattening out.',
          2: '$y = \\frac{1}{x}$ has two separate branches and no point at $x = 0$, so it cannot cross the $y$-axis.',
          3: '$y = x^3 + 1$ does pass through $(0, 1)$, but on the left it plunges down below the $x$-axis instead of levelling off.'}},
      hint: 'Which graph has a horizontal asymptote, the $x$-axis, and is always above it?',
      solution: ['An exponential graph $y = r^x$ with $r > 1$ is always positive and approaches the $x$-axis on the left.', 'At $x = 0$, $2^0 = 1$, so $y = 2^x$ passes through $(0, 1)$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Write down the coordinates of the point where the graph of $y = 3^x + 2$ crosses the $y$-axis.',
      answer: {type: 'point', value: [0, 3]},
      hint: 'On the $y$-axis, $x = 0$. What is any positive number to the power $0$?',
      solution: ['On the $y$-axis, $x = 0$.', '$y = 3^0 + 2 = 1 + 2 = 3$ (not $0 + 2$: $3^0 = 1$).', 'The graph crosses the $y$-axis at $(0, 3)$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The graph of $y = \\dfrac{4}{x} - 3$ has two asymptotes. One is the $y$-axis, $x = 0$. The other is the line $y = k$. Find the value of $k$.',
      answer: {type: 'number', value: -3},
      hint: 'Can $\\dfrac{4}{x}$ ever equal $0$? What happens to it when $x$ is very large?',
      solution: ['When $x$ is very large, $\\dfrac{4}{x}$ is very close to $0$, but it is never exactly $0$.', 'So $y$ gets closer and closer to $0 - 3$ without reaching it.', '$k = -3$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The curve $y = \\frac{1}{2}x^2 + 1$ and its tangent at the point $(2, 3)$ are shown. The tangent passes through $(1, 1)$ and $(3, 5)$. Find the gradient of the curve at $(2, 3)$.',
      figure: grid([-1, 5, -2, 7], [{fn: '0.5x^2+1', color: 'blue', label: '$y = \\frac{1}{2}x^2 + 1$'}, {fn: '2x-1', domain: [0.3, 4], color: 'orange'},
        {point: [2, 3], color: 'pink', label: '$(2, 3)$', anchor: 'nw'}, {point: [1, 1], color: 'orange'}, {point: [3, 5], color: 'orange'}]),
      answer: {type: 'number', value: 2},
      hint: 'The gradient of a curve at a point is the gradient of its tangent there: change in $y$ divided by change in $x$.',
      solution: ['Gradient of the tangent $= \\dfrac{5 - 1}{3 - 1} = \\dfrac{4}{2} = 2$', 'The curve has the same gradient as its tangent at $(2, 3)$, so the gradient is $2$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Find the gradient of the curve $y = 2x^3 - 5x + 1$ at the point where $x = -2$.',
      answer: {type: 'number', value: 19},
      hint: 'Differentiate first, then substitute $x = -2$ into $\\dfrac{dy}{dx}$, with the $-2$ in brackets.',
      solution: ['$\\dfrac{dy}{dx} = 6x^2 - 5$', 'At $x = -2$: $6(-2)^2 - 5 = 24 - 5 = 19$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find $\\dfrac{dy}{dx}$ for $y = 3x^4 - 2x + 6$.',
      answer: {type: 'mcq', choices: ['$12x^3 - 2$', '$12x^4 - 2x$', '$12x^3 + 4$', '$3x^3 - 2$'], correct: 0,
        why: {1: 'Multiply by the power **and** take one off the power: $3x^4 \\to 12x^3$, and $-2x \\to -2$.',
          2: 'The $+6$ is a constant. Its graph is flat, so it differentiates to $0$; it does not combine with the $-2$.',
          3: 'You lowered the power but did not multiply by it: $3x^4 \\to 4 \\times 3x^3 = 12x^3$.'}},
      hint: 'Do each term separately: multiply by the power, then reduce the power by one.',
      solution: ['$3x^4 \\to 12x^3$, $\\ -2x \\to -2$, $\\ 6 \\to 0$', '$\\dfrac{dy}{dx} = 12x^3 - 2$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find the $x$-coordinates of the stationary points of the curve $y = x^3 - 12x + 1$.',
      answer: {type: 'set', values: [-2, 2]},
      hint: 'At a stationary point the gradient is zero. Solve $\\dfrac{dy}{dx} = 0$, and remember that a square has two square roots.',
      solution: ['$\\dfrac{dy}{dx} = 3x^2 - 12$', '$3x^2 - 12 = 0 \\Rightarrow x^2 = 4$', '$x = -2$ or $x = 2$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The graph of $y = \\dfrac{8}{x}$ for $x > 0$ and its tangent at the point $(2, 4)$ are shown. Use the tangent to estimate the gradient of the curve at $(2, 4)$.',
      figure: grid([-1, 7, -1, 9], [{fn: '8/x', domain: [0.85, 7.2], color: 'blue', label: '$y = \\frac{8}{x}$', labelAt: 5.5, anchor: 'n'}, {fn: '8-2x', domain: [-0.3, 4.4], color: 'orange'},
        {point: [2, 4], color: 'pink', label: '$(2, 4)$', anchor: 'ne'}]),
      answer: {type: 'number', value: -2, tol: 0.2},
      hint: 'Pick two points far apart where the tangent crosses grid lines. Is the tangent going uphill or downhill?',
      solution: ['The tangent passes through $(0, 8)$ and $(4, 0)$.', 'Gradient $= \\dfrac{0 - 8}{4 - 0} = \\dfrac{-8}{4} = -2$', 'It is negative because the curve goes downhill there.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Use differentiation to find the coordinates of the turning point of $y = x^2 - 6x + 11$.',
      answer: {type: 'point', value: [3, 2]},
      hint: 'Solve $\\dfrac{dy}{dx} = 0$ for $x$, then put that $x$ into the equation of the curve to find $y$.',
      solution: ['$\\dfrac{dy}{dx} = 2x - 6 = 0$, so $x = 3$.', '$y = 3^2 - 6(3) + 11 = 9 - 18 + 11 = 2$', 'The turning point is $(3, 2)$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'What are the asymptotes of the graph of $y = \\dfrac{3}{x} + 1$?',
      answer: {type: 'mcq', choices: ['$x = 0$ and $y = 1$', '$x = 1$ and $y = 0$', '$x = 0$ and $y = 3$', '$x = 0$ and $y = 0$'], correct: 0,
        why: {1: 'These are swapped. $x$ cannot be $0$ (you cannot divide by zero), and $y$ cannot be $1$ (because $\\frac{3}{x}$ is never $0$).',
          2: 'The $3$ stretches the curve but does not move it. The $+1$ lifts the whole graph up by $1$.',
          3: 'Those are the asymptotes of $y = \\frac{3}{x}$. The $+1$ lifts the graph, and its horizontal asymptote, up by $1$.'}},
      hint: 'Which value can $x$ never take? Which value can $y$ never reach, given that $\\dfrac{3}{x}$ is never zero?',
      solution: ['$x = 0$ is impossible, so the line $x = 0$ is an asymptote.', '$\\dfrac{3}{x}$ is never $0$ but gets very close to it, so $y$ gets very close to $1$ but never equals it: $y = 1$ is the other asymptote.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'A curve has equation $y = x^3 - 6x^2 + 9x + 2$. Use differentiation to find the coordinates of its local maximum point.',
      answer: {type: 'point', value: [1, 6]},
      hint: 'Solve $\\dfrac{dy}{dx} = 0$ to find both stationary points, then use $\\dfrac{d^2y}{dx^2}$ to decide which one is the maximum.',
      solution: ['$\\dfrac{dy}{dx} = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$, so $x = 1$ or $x = 3$.', '$\\dfrac{d^2y}{dx^2} = 6x - 12$: at $x = 1$ it is $-6 < 0$ (maximum); at $x = 3$ it is $6 > 0$ (minimum).',
        '$x = 1$: $y = 1 - 6 + 9 + 2 = 6$, so the maximum is $(1, 6)$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The gradient of the curve $y = ax^3 - 5x$ at the point where $x = 2$ is $19$. Find the value of $a$.',
      answer: {type: 'number', value: 2},
      hint: 'Differentiate, treating $a$ as a number you do not know yet. Then substitute $x = 2$ and set the result equal to $19$.',
      solution: ['$\\dfrac{dy}{dx} = 3ax^2 - 5$', 'At $x = 2$: $3a(2)^2 - 5 = 12a - 5$', '$12a - 5 = 19 \\Rightarrow 12a = 24 \\Rightarrow a = 2$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A ball is thrown upwards. Its height, $h$ metres, after $t$ seconds is given by $h = 20t - 5t^2$. Use differentiation to find the greatest height the ball reaches.',
      answer: {type: 'number', value: 20, unit: 'm'},
      hint: 'At its highest point the ball is neither rising nor falling for an instant, so $\\dfrac{dh}{dt} = 0$.',
      solution: ['$\\dfrac{dh}{dt} = 20 - 10t$', '$20 - 10t = 0 \\Rightarrow t = 2$ seconds', '$h = 20(2) - 5(2)^2 = 40 - 20 = 20$ m', '$\\dfrac{d^2h}{dt^2} = -10 < 0$, so this is a maximum.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The curve $y = x^3 - 3x^2 + 2$ has gradient $9$ at two points. Find the $x$-coordinates of these points.',
      answer: {type: 'set', values: [-1, 3]},
      hint: 'Write $\\dfrac{dy}{dx} = 9$ and solve the quadratic equation you get.',
      solution: ['$\\dfrac{dy}{dx} = 3x^2 - 6x$', '$3x^2 - 6x = 9 \\Rightarrow x^2 - 2x - 3 = 0$', '$(x - 3)(x + 1) = 0$, so $x = 3$ or $x = -1$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The graph of $y = a \\times 2^x + b$ crosses the $y$-axis at $(0, 1)$ and has the horizontal asymptote $y = -3$. Find the value of $y$ when $x = 3$.',
      answer: {type: 'number', value: 29},
      hint: 'The asymptote gives you $b$, because $2^x$ is never $0$. Then use $x = 0$, where $2^0 = 1$, to find $a$.',
      solution: ['As $x$ becomes very negative, $2^x$ gets close to $0$, so $y$ gets close to $b$: $b = -3$.', 'At $(0, 1)$: $a \\times 2^0 - 3 = 1$, so $a - 3 = 1$ and $a = 4$.', '$x = 3$: $y = 4 \\times 2^3 - 3 = 32 - 3 = 29$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Differentiate a sum of two or three powers
      id: 'g-diff', level: 1,
      make(r) {
        const [dep, v] = r.pick([['y', 'x'], ['y', 'x'], ['y', 'x'], ['s', 't'], ['A', 'r'], ['V', 'h']]);
        let pows;
        do { pows = r.shuffle([4, 3, 2, 1, 0]).slice(0, r.int(2, 3)).sort((a, b) => b - a); } while (pows[0] < 2);
        const cs = [0, 0, 0, 0, 0];
        pows.forEach((p, i) => { cs[4 - p] = i === 0 ? r.int(1, 8) * (r.chance(0.2) ? -1 : 1) : r.nonzero(-9, 9); });
        const d = deriv(cs), dd = `\\dfrac{d${dep}}{d${v}}`, eq = `${dep} = ${tex.poly(cs, v)}`;
        const style = r.int(0, 2);
        const prompt = style === 0 ? `Find $${dd}$ when $${eq}$.`
          : style === 1 ? `Differentiate $${eq}$ with respect to $${v}$.`
            : `Given that $${eq}$, find an expression for $${dd}$.`;
        const each = pows.map(p => `${tex.term(cs[4 - p], v, p)} \\to ${p === 0 ? '0' : tex.term(cs[4 - p] * p, v, p - 1)}`).join(',\\quad ');
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'expr', value: plain.poly(d, v), vars: [v]},
          hint: 'Take each term in turn: multiply by the power, then reduce the power by one. A number on its own differentiates to $0$.',
          solution: [`Term by term: $${each}$`, `$${dd} = ${tex.poly(d, v)}$`]
        };
      }
    },
    {
      // y-intercept and asymptote of an exponential or reciprocal graph
      id: 'g-shape', level: 1,
      make(r) {
        const kind = r.pick(['expY', 'expAsym', 'recAsym']);
        const b = r.nonzero(-6, 6), bTex = ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
        if (kind === 'recAsym') {
          const a = r.nonzero(-12, 12), A = Math.abs(a);
          const eq = `${a < 0 ? '-' : ''}\\dfrac{${A}}{x}${bTex}`;
          return {
            level: 1, calc: false,
            prompt: `The graph of $y = ${eq}$ has two asymptotes. One is the $y$-axis, $x = 0$. The other is the line $y = k$. Find the value of $k$.`,
            answer: {type: 'number', value: b},
            hint: `Can $\\dfrac{${A}}{x}$ ever be exactly $0$? What happens to it when $x$ is very large?`,
            solution: [`When $x$ is very large, $\\dfrac{${A}}{x}$ is very close to $0$, but it is never exactly $0$.`,
              `So $y$ gets closer and closer to $${tex.num(b)}$ without reaching it: $k = ${tex.num(b)}$.`]
          };
        }
        const a = r.pick([1, 1, 2, 3, 4, 5]), base = r.pick([2, 3, 4, 5, 10]);
        const pow = `${a === 1 ? '' : `${a} \\times `}${base}^{x}`, eq = `${pow}${bTex}`;
        if (kind === 'expY') {
          return {
            level: 1, calc: false,
            prompt: r.chance(0.5) ? `Write down the coordinates of the point where the graph of $y = ${eq}$ crosses the $y$-axis.`
              : `The graph of $y = ${eq}$ crosses the $y$-axis at the point $P$. Find the coordinates of $P$.`,
            answer: {type: 'point', value: [0, a + b]},
            hint: 'On the $y$-axis, $x = 0$. What is any positive number to the power $0$?',
            solution: [`On the $y$-axis, $x = 0$, and $${base}^0 = 1$.`, `$y = ${a === 1 ? '1' : `${a} \\times 1`}${bTex} = ${tex.num(a + b)}$`, `So the graph crosses the $y$-axis at $${pt(0, a + b)}$.`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `The graph of $y = ${eq}$ has a horizontal asymptote, the line $y = k$. Find the value of $k$.`,
          answer: {type: 'number', value: b},
          hint: `Which value can $${base}^{x}$ get closer and closer to, but never reach?`,
          solution: [`When $x$ is very negative, $${base}^{x}$ is tiny: for example, $${base}^{-3} = \\dfrac{1}{${tex.num(base ** 3)}}$.`,
            `So $${pow}$ gets closer and closer to $0$ without reaching it, and $y$ gets closer and closer to $${tex.num(b)}$.`,
            `The asymptote is $y = ${tex.num(b)}$, so $k = ${tex.num(b)}$.`]
        };
      }
    },
    {
      // Gradient of a curve from a drawn tangent through two marked points
      id: 'g-tangent', level: 1,
      make(r) {
        let f, fPlain, eq, x0, m, recip = false;
        if (r.chance(0.5)) {
          const s = r.pick([1, -1]), c = r.int(-3, 3);
          x0 = r.pick([-2, -1, 1, 2]);
          m = 2 * s * x0;
          f = x => s * x * x + c; fPlain = plain.poly([s, 0, c]); eq = tex.poly([s, 0, c]);
        } else {
          const [k, xk] = r.pick([[8, 2], [4, 2], [4, 1], [9, 3], [18, 3], [12, 2], [16, 4], [2, 1]]);
          x0 = xk; m = -k / (xk * xk); recip = true;
          f = x => k / x; fPlain = `${k}/x`; eq = `\\dfrac{${k}}{x}`;
        }
        const y0 = f(x0);
        let d = r.int(1, Math.abs(m) >= 3 ? 1 : 2);
        if (recip && x0 - d < 0) d = 1;
        const x1 = x0 - d, x2 = x0 + d, y1 = y0 - m * d, y2 = y0 + m * d;
        const xs = [x1, x2, 0], ys = [y1, y2, y0, 0, ...(recip ? [] : [f(0)])];
        const view = [Math.min(...xs) - 1, Math.max(...xs) + 1, Math.min(...ys) - 1, Math.max(...ys) + 1];
        const P = pt(x0, y0), A = pt(x1, y1), B = pt(x2, y2);
        return {
          level: 1, calc: false,
          prompt: r.chance(0.5)
            ? `The graph of $y = ${eq}$ and its tangent at the point $${P}$ are shown. The tangent passes through $${A}$ and $${B}$. Find the gradient of the curve at $${P}$.`
            : `A tangent is drawn to the curve $y = ${eq}$ at the point $${P}$. It passes through $${A}$ and $${B}$. Use it to find the gradient of the curve at $${P}$.`,
          figure: grid(view, [{fn: fPlain, color: 'blue', label: `$y = ${eq}$`, ...(recip ? {domain: [0.3, view[1] + 0.2]} : {})},
            {fn: plain.poly([m, y0 - m * x0]), domain: [x1 - 0.7, x2 + 0.7], color: 'orange'},
            {point: [x0, y0], color: 'pink'}, {point: [x1, y1], color: 'orange'}, {point: [x2, y2], color: 'orange'}]),
          answer: {type: 'number', value: m},
          hint: 'The gradient of a curve at a point is the gradient of its tangent there: the change in $y$ divided by the change in $x$.',
          solution: [`From $${A}$ to $${B}$, $x$ changes by $${tex.num(x2 - x1)}$ and $y$ changes by $${tex.num(y2 - y1)}$.`,
            `Gradient of the tangent $= \\dfrac{${tex.num(y2 - y1)}}{${tex.num(x2 - x1)}} = ${tex.num(m)}$`,
            `The curve has the same gradient as its tangent at $${P}$, so the gradient is $${tex.num(m)}$${m < 0 ? ' (downhill)' : ''}.`]
        };
      }
    },
    {
      // Gradient at a given x by differentiating, or the point where the gradient takes a given value
      id: 'g-grad-at', level: 2,
      make(r) {
        if (r.chance(0.6)) {
          const cs = r.chance(0.6) ? [r.pick([1, 2, -1, 3]), r.int(-4, 4), r.int(-6, 6), r.int(-5, 5)] : [r.pick([1, 2, 3, -1, -2]), r.nonzero(-6, 6), r.int(-5, 5)];
          const x0 = r.nonzero(-3, 3), d = deriv(cs), m = val(d, x0), y0 = val(cs, x0);
          return {
            level: 2, calc: false,
            prompt: r.chance(0.5) ? `Find the gradient of the curve $y = ${tex.poly(cs)}$ at the point $${pt(x0, y0)}$.`
              : `Find the gradient of the curve $y = ${tex.poly(cs)}$ at the point where $x = ${tex.num(x0)}$.`,
            answer: {type: 'number', value: m},
            hint: 'Differentiate to get the gradient formula, then substitute the $x$-coordinate into $\\dfrac{dy}{dx}$, not into $y$.',
            solution: [`$\\dfrac{dy}{dx} = ${tex.poly(d)}$`, `At $x = ${tex.num(x0)}$: $\\dfrac{dy}{dx} = ${evalLine(d, x0)}$`]
          };
        }
        const a = r.pick([1, 2, 3, -1, -2]), b = r.int(-6, 6), c = r.int(-6, 6), X = r.nonzero(-4, 4);
        const cs = [a, b, c], m = 2 * a * X + b, Y = val(cs, X), g = tex.poly([2 * a, b]);
        return {
          level: 2, calc: false,
          prompt: `Find the coordinates of the point on the curve $y = ${tex.poly(cs)}$ where the gradient is $${tex.num(m)}$.`,
          answer: {type: 'point', value: [X, Y]},
          hint: 'Write down $\\dfrac{dy}{dx}$ and set it equal to the gradient you are given. Then find $y$ from the equation of the curve.',
          solution: [`$\\dfrac{dy}{dx} = ${g}$`,
            b ? `$${g} = ${tex.num(m)} \\Rightarrow ${tex.coef(2 * a, 'x', true)} = ${tex.num(m - b)} \\Rightarrow x = ${tex.num(X)}$` : `$${g} = ${tex.num(m)} \\Rightarrow x = ${tex.num(X)}$`,
            `$y = ${evalLine(cs, X)}$, so the point is $${pt(X, Y)}$.`]
        };
      }
    },
    {
      // Turning point of a quadratic by differentiation
      id: 'g-turning', level: 2,
      make(r) {
        const a = r.pick([1, 1, 2, 3, -1, -2]), h = r.nonzero(-4, 4), k = r.int(-8, 8);
        const cs = [a, -2 * a * h, a * h * h + k], eq = tex.poly(cs);
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `Use differentiation to find the coordinates of the turning point of $y = ${eq}$.`
            : `The curve $y = ${eq}$ has one stationary point. Find its coordinates.`,
          answer: {type: 'point', value: [h, k]},
          hint: 'At a turning point the gradient is $0$. Solve $\\dfrac{dy}{dx} = 0$, then substitute into the equation of the curve.',
          solution: [`$\\dfrac{dy}{dx} = ${tex.poly([2 * a, -2 * a * h])} = 0$`, `$${tex.coef(2 * a, 'x', true)} = ${tex.num(2 * a * h)}$, so $x = ${tex.num(h)}$`,
            `$y = ${evalLine(cs, h)}$`, `The turning point is $${pt(h, k)}$, a ${a > 0 ? 'minimum' : 'maximum'}.`]
        };
      }
    },
    {
      // Local maximum or minimum of a cubic, with the second derivative to decide
      id: 'g-stationary', level: 3,
      make(r) {
        const s = r.pick([1, 1, -1]), p = r.int(-3, 2), q = p + r.int(1, 3);
        const A = (p + q) % 2 === 0 && r.chance(0.5) ? 1 : 2;
        const cs = [s * A, -s * 3 * A * (p + q) / 2, s * 3 * A * p * q, r.int(-6, 6)];
        const d = deriv(cs), d2 = deriv(d), k = 3 * s * A;
        const maxX = val(d2, p) < 0 ? p : q, minX = maxX === p ? q : p;
        const askMax = r.chance(0.5), X = askMax ? maxX : minX, Y = val(cs, X), word = askMax ? 'maximum' : 'minimum';
        const fac = t => (t === 0 ? 'x' : `(x ${t < 0 ? '+' : '-'} ${Math.abs(t)})`);
        const facs = q === 0 ? fac(q) + fac(p) : fac(p) + fac(q);
        return {
          level: 3, calc: false,
          prompt: r.chance(0.5) ? `A curve has equation $y = ${tex.poly(cs)}$. Use differentiation to find the coordinates of its local ${word} point.`
            : `Find the coordinates of the ${word} point on the curve $y = ${tex.poly(cs)}$. Show how you know it is a ${word}.`,
          answer: {type: 'point', value: [X, Y]},
          hint: `Solve $\\dfrac{dy}{dx} = 0$ to find both stationary points, then use $\\dfrac{d^2y}{dx^2}$ to decide which one is the ${word}.`,
          solution: [`$\\dfrac{dy}{dx} = ${tex.poly(d)} = ${tex.num(k)}${facs}$, which is $0$ when $x = ${tex.num(p)}$ or $x = ${tex.num(q)}$.`,
            `$\\dfrac{d^2y}{dx^2} = ${tex.poly(d2)}$: at $x = ${tex.num(p)}$ it is $${tex.num(val(d2, p))}$; at $x = ${tex.num(q)}$ it is $${tex.num(val(d2, q))}$.`,
            `Negative means a maximum and positive means a minimum, so the ${word} is at $x = ${tex.num(X)}$.`,
            X === 0 ? `$x = 0$: every $x$-term is $0$, so $y = ${tex.num(Y)}$ and the point is $${pt(X, Y)}$.` : `$y = ${evalLine(cs, X)}$, so the point is $${pt(X, Y)}$.`]
        };
      }
    },
    {
      // Greatest value in context: thrown ball, pen against a wall, profit
      id: 'g-optimise', level: 3,
      make(r) {
        const ctx = r.pick(['ball', 'pen', 'profit']), askX = r.chance(0.35);
        if (ctx === 'ball') {
          const u = r.pick([10, 20, 30, 40, 50]), T = u / 10, H = u * T - 5 * T * T;
          return {
            level: 3, calc: false,
            prompt: `A ball is thrown straight up. Its height, $h$ metres, after $t$ seconds is given by $h = ${u}t - 5t^2$. Use differentiation to find ${askX ? 'the time at which the ball reaches its greatest height' : 'the greatest height the ball reaches'}.`,
            answer: {type: 'number', value: askX ? T : H, unit: askX ? 's' : 'm'},
            hint: 'At the highest point the ball stops rising for an instant, so $\\dfrac{dh}{dt} = 0$.',
            solution: [`$\\dfrac{dh}{dt} = ${u} - 10t$`, `$${u} - 10t = 0 \\Rightarrow t = ${T}$ s`, `$h = ${u}(${T}) - 5(${T})^2 = ${u * T} - ${5 * T * T} = ${H}$ m`,
              `$\\dfrac{d^2h}{dt^2} = -10 < 0$, so this is a maximum: ${askX ? `the greatest height is reached after $${T}$ s` : `the greatest height is $${H}$ m`}.`]
          };
        }
        if (ctx === 'pen') {
          const F = r.pick([20, 24, 32, 36, 40, 48, 60, 80]), X = F / 4, Amax = X * (F - 2 * X);
          return {
            level: 3, calc: false,
            prompt: `A farmer has $${F}$ m of fencing to make three sides of a rectangular pen; a long wall forms the fourth side. The two sides at right angles to the wall are each $x$ m long, so the area of the pen is $A = x(${F} - 2x)$ m². Use differentiation to find ${askX ? 'the value of $x$ that gives the largest area' : 'the largest possible area'}.`,
            answer: askX ? {type: 'number', value: X, unit: 'm'} : {type: 'number', value: Amax, unit: 'm²'},
            hint: 'Expand the brackets first, then solve $\\dfrac{dA}{dx} = 0$.',
            solution: [`$A = ${F}x - 2x^2$`, `$\\dfrac{dA}{dx} = ${F} - 4x = 0 \\Rightarrow x = ${X}$`, `$A = ${X}(${F} - ${2 * X}) = ${X} \\times ${F - 2 * X} = ${tex.num(Amax)}$ m²`,
              `$\\dfrac{d^2A}{dx^2} = -4 < 0$, so this is a maximum: ${askX ? `$x = ${X}$ m` : `the largest area is $${tex.num(Amax)}$ m²`}.`]
          };
        }
        const c = r.pick([1, 2, 3, 5]), X = r.int(4, 15), b = 2 * c * X;
        const f = c * X * X > 60 ? r.pick([0, 10, 20, 50]) : 0, P = c * X * X - f;
        const cx = c === 1 ? 'x^2' : `${c}x^2`, cX = c === 1 ? `(${X})^2` : `${c}(${X})^2`, tail = f ? ` - ${f}` : '';
        return {
          level: 3, calc: false,
          prompt: `A shop sells hand-made candles. When the price of a candle is $x$ dollars, the weekly profit is $P$ dollars, where $P = ${b}x - ${cx}${tail}$. Use differentiation to find ${askX ? 'the price that gives the greatest profit' : 'the greatest weekly profit'}.`,
          answer: {type: 'number', value: askX ? X : P, unit: 'dollars'},
          hint: 'The greatest profit is at a stationary point: solve $\\dfrac{dP}{dx} = 0$.',
          solution: [`$\\dfrac{dP}{dx} = ${b} - ${2 * c}x$`, `$${b} - ${2 * c}x = 0 \\Rightarrow x = ${X}$`, `$P = ${b}(${X}) - ${cX}${tail} = ${tex.num(b * X)} - ${tex.num(c * X * X)}${tail} = ${tex.num(P)}$`,
            `$\\dfrac{d^2P}{dx^2} = -${2 * c} < 0$, so this is a maximum: ${askX ? `a price of $${X}$ dollars` : `the greatest profit is $${tex.num(P)}$ dollars`}.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running pictures: the cubic y = x³ − 3x (turning points (−1, 2) and (1, −2)) with a sliding tangent;
  // y = x² + 1 for the tangent method (gradients 2, 4, 6 → 2x); y = x³ − 3x² + 5 for the exam-style example
  // (maximum (0, 5), minimum (2, 1)). Curves blue, tangents yellow, key points pink.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-2.6, 2.6, -4.5, 4.5], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'A straight line has the same gradient everywhere. A curve doesn’t: its steepness changes as you move along it.',
            do: [{title: 'How steep is a curve?'}, {draw: [{fn: 'x^3-3x', id: 'C', color: 'blue'}, {label: [-1.75, 3.9], text: '$y = x^3 - 3x$', color: 'blue'}]},
              {text: 'A curve’s gradient changes from point to point.'}]},
          {say: 'This yellow line is a tangent. It touches the curve at one point, and has the curve’s gradient there.',
            do: [{draw: {fn: '(3a^2-3)(x-a)+a^3-3a', params: {a: -1.4}, id: 'T', color: 'yellow'}},
              {text: '**Tangent**: touches the curve at one point. Its gradient is the curve’s gradient there.', tone: 'accent'}]},
          {say: 'Slide it along: steep uphill, flat at the top, downhill, flat at the bottom, then uphill again.',
            do: [{animate: {id: 'T', to: {params: {a: 1.8}}, dur: 4}}]},
          {say: 'First, curve shapes. Then gradients: with a tangent, and exactly, by differentiating.',
            do: [{list: ['Recognise curve shapes', 'Gradient from a tangent', 'Exact gradients: differentiation']}]}
        ]
      },
      {
        chapter: 'Curve shapes',
        layout: 'split',
        figure: {view: [-4, 4, -3, 7], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'A cubic, like y equals x cubed, runs from bottom left to top right, flattening briefly as it passes through the origin.',
            do: [{title: 'Recognising curves'}, {draw: {fn: 'x^3', id: 'cub', color: 'blue', label: '$y = x^3$'}}, {math: 'y = x^3', id: 'e1', note: 'cubic'}]},
          {say: 'A reciprocal graph, like y equals two over x, plus one, comes in two separate pieces.',
            do: [{fade: 'cub'}, {fade: 'e1'}, {draw: [{fn: '2/x+1', id: 'rec', color: 'blue'}, {label: [2.4, 3.6], text: '$y = \\frac{2}{x} + 1$', color: 'blue'}]},
              {math: 'y = \\dfrac{2}{x} + 1', id: 'e2', note: 'reciprocal'}]},
          {say: 'It never touches these dashed lines, its asymptotes. x can’t be zero, and y can’t be one: two over x is never zero.',
            do: [{draw: [{seg: [[-4, 1], [4, 1]], color: 'muted', dashed: true, label: '$y = 1$', labelAt: 0.1, anchor: 'n'},
              {seg: [[0, -3], [0, 7]], color: 'muted', dashed: true, label: '$x = 0$', labelAt: 0.08, anchor: 'e'}]},
            {math: 'x = 0 \\quad\\text{and}\\quad y = 1', id: 'as1', note: 'asymptotes'}]},
          {say: 'An exponential graph, like y equals two to the power x, grows faster and faster.',
            do: [{clear: 'all'}, {draw: {fn: '2^x', id: 'ex', color: 'blue', label: '$y = 2^x$', labelAt: 2.4, anchor: 'e'}}, {math: 'y = 2^x', id: 'e3', note: 'exponential'}]},
          {say: 'Two to the power zero is one, so it crosses the y axis at zero, one. Not at the origin.',
            do: [{draw: {point: [0, 1], color: 'pink', label: '$(0, 1)$', anchor: 'nw'}}, {math: '2^0 = 1', id: 'p0', note: 'crosses at $(0, 1)$'}]},
          {say: 'Going left, it gets closer to the x axis but never reaches it: y equals zero is an asymptote.',
            do: [{highlight: 'ex'}, {math: '2^x > 0 \\text{ always}', id: 'as2', note: 'asymptote $y = 0$'}]},
          {say: 'Add three, and the graph lifts by three: it crosses at zero, four, with asymptote y equals three.',
            do: [{draw: [{fn: '2^x+3', color: 'green', label: '$y = 2^x + 3$', labelAt: -2.6, anchor: 'n'}, {seg: [[-4, 3], [4, 3]], color: 'muted', dashed: true, label: '$y = 3$', labelAt: 0.1, anchor: 's'},
              {point: [0, 4], color: 'pink'}]}, {math: 'y = 2^x + 3', id: 'e4', note: 'crosses at $(0, 4)$, asymptote $y = 3$'}]}
        ]
      },
      {
        chapter: 'Gradient from a tangent',
        layout: 'split',
        figure: {view: [-0.8, 4.2, -1, 11], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Draw a tangent to find a curve’s gradient at a point. Here’s y equals x squared plus one, at two, five.',
            do: [{title: 'Gradient from a tangent'}, {draw: [{fn: 'x^2+1', id: 'C', color: 'blue', label: '$y = x^2 + 1$'},
              {point: [2, 5], id: 'P', color: 'pink', label: '$(2, 5)$', anchor: 'nw'}]}]},
          {say: 'Rule a line that touches the curve at that point, without cutting across it.',
            do: [{draw: {fn: '4x-3', id: 'T', domain: [0.6, 3.4], color: 'yellow'}}, {text: 'The tangent touches the curve at $(2, 5)$.'}]},
          {say: 'Choose two points on the tangent, far apart: one, one and three, nine. Then mark the run and the rise.',
            do: [{draw: [{point: [1, 1], color: 'yellow'}, {point: [3, 9], color: 'yellow'},
              {seg: [[1, 1], [3, 1]], id: 'run', color: 'green', dashed: true, label: '$2$', anchor: 's'},
              {seg: [[3, 1], [3, 9]], id: 'rise', color: 'pink', dashed: true, label: '$8$', anchor: 'e'}]}]},
          {say: 'Rise over run: eight over two, which is four. So the curve’s gradient at two, five is four.',
            do: [{math: '\\text{gradient} = \\dfrac{8}{2} = 4', id: 'g4'}, {box: 'g4'}]},
          {say: 'Repeat at other points. At x equals one, the gradient is two. At x equals three, it’s six.',
            do: [{fade: 'run'}, {fade: 'rise'},
              {draw: [{fn: '2x', domain: [-0.3, 2.4], color: 'green'}, {fn: '6x-8', domain: [1.9, 3.3], color: 'orange'}, {point: [1, 2], color: 'pink'}, {point: [3, 10], color: 'pink'}]},
              {table: [['$x$', '$1$', '$2$', '$3$'], ['gradient', '$2$', '$4$', '$6$']], id: 'tab'}]},
          {say: 'Spot the pattern: the gradient is always two x. A formula for the gradient anywhere on the curve.',
            do: [{math: '\\text{gradient} = 2x', id: 'g2x', note: 'for $y = x^2 + 1$'}, {box: 'g2x'}]}
        ]
      },
      {
        chapter: 'Differentiation',
        layout: 'board',
        beats: [
          {say: 'Finding this gradient formula is called differentiating. We write the result as d y by d x.',
            do: [{title: 'Differentiation'}, {math: 'y = x^2 + 1 \\quad\\Rightarrow\\quad \\dfrac{dy}{dx} = 2x', id: 'd0'}]},
          {say: 'For a power of x, multiply by the power, then take one off the power.',
            do: [{math: '\\dfrac{d}{dx}\\left(ax^n\\right) = nax^{n-1}', id: 'rule', note: 'times the power, then power down one'}, {box: 'rule'}]},
          {say: 'So x squared gives two x. x cubed gives three x squared. Five x to the four gives twenty x cubed.',
            do: [{math: 'x^2 \\to 2x \\qquad x^3 \\to 3x^2', id: 'r1'}, {math: '5x^4 \\to 4 \\times 5x^3 = 20x^3', id: 'r2'}]},
          {say: 'Seven x gives seven: it’s a line of gradient seven. A number alone gives zero, so the plus one vanished.',
            do: [{math: '7x \\to 7 \\qquad 1 \\to 0', id: 'r3', note: 'a constant is flat: gradient $0$'}]},
          {say: 'Differentiate term by term. Two x cubed minus five x plus four gives six x squared minus five.',
            do: [{clear: 'board'}, {math: 'y = 2x^3 - 5x + 4', id: 'y'}, {math: '\\dfrac{dy}{dx} = 6x^2 - 5', id: 'dy'}]},
          {say: 'Don’t keep the four! A constant lifts the graph, but doesn’t change its slope.',
            do: [{math: '\\dfrac{dy}{dx} = 6x^2 - 5 + 4', id: 'w', note: 'wrong: the $4$ goes to $0$'}, {strike: 'w'}, {box: 'dy'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-2.5, 3, -4, 8], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Your turn. Find the gradient of y equals x cubed minus two x, at the point where x equals two.',
            do: [{title: 'Your turn'}, {draw: {fn: 'x^3-2x', color: 'blue', label: '$y = x^3 - 2x$'}}, {math: 'y = x^3 - 2x, \\quad x = 2', id: 'q'},
              {try: 'Find the gradient of $y = x^3 - 2x$ at $x = 2$.', seconds: 8}]},
          {say: 'Differentiate: three x squared minus two. At x equals two, that’s twelve minus two: ten. A steep tangent.',
            do: [{answer: '$\\dfrac{dy}{dx} = 3x^2 - 2$. At $x = 2$: $12 - 2 = 10$'},
              {draw: [{fn: '10x-16', domain: [1.3, 2.35], color: 'yellow'}, {point: [2, 4], color: 'pink'}]}]},
          {say: 'Careful: substitute into d y by d x, not y. Four is the height of the point, not its gradient.',
            do: [{math: 'y = 2^3 - 2(2) = 4', id: 'h', note: 'the height, not the gradient'},
              {draw: {seg: [[0, 4], [2, 4]], color: 'pink', dashed: true, label: '$4$', anchor: 'n'}}]}
        ]
      },
      {
        chapter: 'Stationary points',
        layout: 'split',
        figure: {view: [-2.6, 2.6, -4.5, 4.5], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Back to our cubic. At the top and bottom of each bend, the tangent is flat: gradient zero.',
            do: [{title: 'Stationary points'}, {draw: [{fn: 'x^3-3x', id: 'C', color: 'blue'}, {label: [-1.75, 3.9], text: '$y = x^3 - 3x$', color: 'blue'},
              {fn: '2', domain: [-2, 0], color: 'yellow'}, {fn: '-2', domain: [0, 2], color: 'yellow'}]}]},
          {say: 'These are stationary points, or turning points. To find them, solve d y by d x equals zero.',
            do: [{math: '\\dfrac{dy}{dx} = 3x^2 - 3 = 0', id: 's1'}]},
          {say: 'Three x squared equals three, so x squared is one. That gives x equals one, or minus one.',
            do: [{math: 'x^2 = 1 \\;\\Rightarrow\\; x = 1 \\text{ or } x = -1', id: 's2'}]},
          {say: 'Find each y from the curve’s equation. At minus one, y is two. At one, y is minus two.',
            do: [{math: 'x = -1:\\ y = -1 + 3 = 2', id: 's3'}, {math: 'x = 1:\\ y = 1 - 3 = -2', id: 's4'},
              {draw: [{point: [-1, 2], color: 'pink', label: '$(-1, 2)$', anchor: 'n'}, {point: [1, -2], color: 'pink', label: '$(1, -2)$', anchor: 's'}]}]},
          {say: 'Maximum or minimum? The gradient goes from positive, to zero, to negative: uphill, then downhill. At minus one the gradient goes positive, zero, negative: a maximum.',
            do: [{math: '\\dfrac{dy}{dx}:\\ \\ + \\;\\to\\; 0 \\;\\to\\; -', id: 's5', note: 'at $x = -1$: uphill, flat, downhill, a maximum'}]},
          {say: 'Or differentiate again: six x. At one it’s positive, a minimum. At minus one, negative, a maximum.',
            do: [{clear: 'board'}, {math: '\\dfrac{d^2y}{dx^2} = 6x', id: 's6'}, {math: 'x = 1:\\ 6 > 0', id: 's7', note: 'minimum'}, {math: 'x = -1:\\ -6 < 0', id: 's8', note: 'maximum'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1.5, 3.5, -1.5, 7], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Exam style. Find the stationary points of y equals x cubed minus three x squared plus five, and determine their nature.',
            do: [{title: 'Exam-style'}, {math: 'y = x^3 - 3x^2 + 5', id: 'y', note: 'stationary points?'}, {draw: {fn: 'x^3-3x^2+5', id: 'C', color: 'blue'}}]},
          {say: 'Differentiate and factorise: three x, times x minus two. Setting it to zero gives x equals zero or two.',
            do: [{math: '\\dfrac{dy}{dx} = 3x^2 - 6x = 3x(x - 2)', id: 'd1'}, {math: 'x = 0 \\text{ or } x = 2', id: 'd2'}]},
          {say: 'Substitute into y, not d y by d x. At zero, y is five. At two, it’s one.',
            do: [{math: 'y = 5 \\quad\\text{and}\\quad y = 8 - 12 + 5 = 1', id: 'd3'},
              {draw: [{point: [0, 5], color: 'pink', label: '$(0, 5)$', anchor: 'ne'}, {point: [2, 1], color: 'pink', label: '$(2, 1)$', anchor: 's'}]}]},
          {say: 'The second derivative is six x minus six: minus six at zero, a maximum, and six at two, a minimum.',
            do: [{math: '\\dfrac{d^2y}{dx^2} = 6x - 6', id: 'd4', note: '$-6$ at $x = 0$; $+6$ at $x = 2$'}]},
          {say: 'So, a maximum at zero, five, and a minimum at two, one. The sketch agrees.',
            do: [{math: '\\text{max } (0, 5), \\quad \\text{min } (2, 1)', id: 'ans'}, {box: 'ans'}, {highlight: 'C'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-1.5, 3.5, -1.5, 7], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap. The gradient of a curve at a point is the gradient of the tangent there.',
            do: [{title: 'Recap'}, {list: ['Gradient at a point: the gradient of the tangent']},
              {draw: [{fn: 'x^3-3x^2+5', color: 'blue'}, {label: [1.6, 5.6], text: '$y = x^3 - 3x^2 + 5$', color: 'blue'}, {fn: '9x-22', domain: [2.45, 3.2], color: 'yellow'}, {point: [3, 5], color: 'yellow'}]}]},
          {say: 'To differentiate, multiply by the power and take one off. Stationary points are where d y by d x equals zero.',
            do: [{list: ['Differentiate: times the power, then power down one', 'Stationary points: solve $\\frac{dy}{dx} = 0$']},
              {draw: [{fn: '5', domain: [-0.9, 0.9], color: 'pink'}, {fn: '1', domain: [1.3, 2.5], color: 'pink'}, {point: [0, 5], color: 'pink'}, {point: [2, 1], color: 'pink'}]}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
