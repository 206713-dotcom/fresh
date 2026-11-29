// Stationary points, tangents and normals (0606 14.5, 14.6, 14.8): gradient of a curve at a point, equations of
// tangents and normals, stationary points and their nature (second derivative), and practical maximum/minimum
// problems. Points of inflexion are excluded by the syllabus. Connected rates of change and small increments
// (14.7) belong to the `kinematics` topic. Differentiating (14.1-14.4) comes from `derivative-rules`.
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: -3 -> (-3). */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** a x^2 term evaluated at n, with a clear sign: -(3^2) rather than -3^2. */
const sqTerm = (a, n) => (a === 1 ? `${par(n)}^2` : a === -1 ? (n < 0 ? `-${par(n)}^2` : `-(${n}^2)`) : `${a} \\times ${par(n)}^2`);
/** Static axes figure for a practice card. */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: view[3] - view[2] > 11 ? [1, 2] : 1, items});
/** y = ax^2 + bx + c as TeX. */
const quadTex = (a, b, c) => tex.poly([a, b, c]);
/** Net of a square card with a square of side x cut from each corner (static figure). */
const netFigure = L => {
  const s = L / 8; // deliberately not the optimal size
  const corners = [[0, 0], [L - s, 0], [0, L - s], [L - s, L - s]].map(p => ({rect: [p, s, s], color: 'pink', fill: true, label: '$x$'}));
  return {view: [-1.5, L + 1.5, -1.5, L + 1.5], equal: true, items: [{rect: [[0, 0], L, L], color: 'white'}, ...corners,
    {label: [L / 2, L], text: `$${L}$ cm`, anchor: 'n'}]};
};
/** Normal gradient -1/m as a TeX coefficient of x (m is +-1, +-2, +-4). */
const normalSlope = m => `${m > 0 ? '-' : ''}${Math.abs(m) === 1 ? '' : `\\frac{1}{${Math.abs(m)}}`}x`;
const normalFrac = m => `${m > 0 ? '-' : ''}\\frac{1}{${Math.abs(m)}}`;

export default {
  id: 'stationary',
  title: 'Stationary points, tangents and normals',
  unit: 'calculus',
  tier: 'additional',
  requires: ['derivative-rules', 'quad-parameters'],
  syllabus: {'0606': ['14.5', '14.6', '14.8']},
  summary: 'Find tangents and normals, locate and classify stationary points, and solve maximum and minimum problems.',

  learn: {
    intro: 'Engineers want the cheapest box, the strongest beam, the fastest route. Each is a question about where a curve stops rising and starts falling, and differentiation finds that point.',
    sections: [
      {
        title: 'Gradient, tangent and normal',
        body: [
          'A **tangent** is the straight line that just touches a curve at one point. Its gradient is the gradient of the curve there, and you find it by differentiating and substituting the $x$-value: $\\dfrac{dy}{dx}$ at $x = a$.',
          'To write down the tangent, you need a point and a gradient. Find the $y$-value by putting $x = a$ into the **curve** (not into $\\frac{dy}{dx}$), then use $y - y_1 = m(x - x_1)$.',
          'The **normal** is the line at right angles to the tangent at the same point. Perpendicular gradients multiply to $-1$, so the normal has gradient $-\\dfrac{1}{m}$: flip the fraction and change the sign.'
        ],
        formula: 'y - y_1 = m(x - x_1), \\qquad m_{\\text{normal}} = -\\frac{1}{m_{\\text{tangent}}}',
        tip: 'Use the curve for the point and the derivative for the gradient. Mixing them up is the most common slip.'
      },
      {
        title: 'Stationary points',
        body: [
          'A **stationary point** is where the gradient is zero, so the tangent is horizontal. Solve $\\dfrac{dy}{dx} = 0$ to get the $x$-values, then put each back into the curve to get the $y$-values: a stationary point is a point, so it needs both coordinates.',
          'To find its **nature**, differentiate again. If $\\dfrac{d^2y}{dx^2} > 0$ the curve is bending upwards, like a bowl: a **minimum**. If $\\dfrac{d^2y}{dx^2} < 0$ it bends downwards, like a hill: a **maximum**.',
          'A "maximum" here means the top of a local hill, not necessarily the greatest value of the whole curve.'
        ],
        formula: '\\frac{dy}{dx} = 0 \\;\\text{ then }\\; \\frac{d^2y}{dx^2} > 0 \\Rightarrow \\text{minimum},\\quad \\frac{d^2y}{dx^2} < 0 \\Rightarrow \\text{maximum}',
        tip: 'Positive is happy: a smile is a minimum. Negative is sad: a frown is a maximum. You can also check the sign of $\\frac{dy}{dx}$ just either side of the point: negative then positive is a minimum, positive then negative is a maximum.'
      },
      {
        title: 'Maximum and minimum problems',
        body: [
          'Real problems come in words. First write the quantity you want to make biggest or smallest (area, volume, cost) using **one** variable. If there are two, use the information given to eliminate one.',
          'Then differentiate, set the derivative to zero, solve, and check the nature with the second derivative. Finally, answer the question that was asked: often the maximum **value**, not the $x$ at which it happens.'
        ],
        tip: 'Reject answers that make no sense in the context, such as a negative length or a box with no base.'
      }
    ],
    keyFacts: [
      {label: 'Equation of a line through $(x_1, y_1)$ with gradient $m$', tex: 'y - y_1 = m(x - x_1)'},
      {label: 'Gradient of the normal', tex: 'm_{\\text{normal}} = -\\dfrac{1}{m_{\\text{tangent}}}'},
      {label: 'Stationary points occur where', tex: '\\dfrac{dy}{dx} = 0'},
      {label: 'Minimum point', tex: '\\dfrac{d^2y}{dx^2} > 0'},
      {label: 'Maximum point', tex: '\\dfrac{d^2y}{dx^2} < 0'}
    ]
  },

  examples: [
    {
      title: 'Tangent and normal at a point',
      level: 1,
      question: 'Find the equations of the tangent and the normal to $y = x^2 - 3x + 1$ at the point where $x = 2$.',
      steps: [
        {text: 'A point on the curve first: substitute $x = 2$ into the curve.', tex: 'y = 2^2 - 3(2) + 1 = -1'},
        {text: 'Differentiate to get the gradient function, then put $x = 2$ into the derivative.', tex: '\\frac{dy}{dx} = 2x - 3 = 2(2) - 3 = 1'},
        {text: 'Use the point $(2, -1)$ and gradient $1$ in $y - y_1 = m(x - x_1)$.', tex: 'y + 1 = 1(x - 2) \\;\\Rightarrow\\; y = x - 3'},
        {text: 'The normal is perpendicular, so its gradient is $-\\frac{1}{1} = -1$. Same point.', tex: 'y + 1 = -1(x - 2) \\;\\Rightarrow\\; y = -x + 1'}
      ],
      answer: 'Tangent $y = x - 3$; normal $y = -x + 1$.'
    },
    {
      title: 'Stationary points and their nature',
      level: 2,
      question: 'Find the stationary points of $y = x^3 - 3x^2 - 9x + 5$ and determine whether each is a maximum or a minimum.',
      steps: [
        {text: 'Stationary means the gradient is zero, so differentiate and set equal to $0$.', tex: '\\frac{dy}{dx} = 3x^2 - 6x - 9 = 0'},
        {text: 'Divide by $3$ to make it easier, then factorise.', tex: 'x^2 - 2x - 3 = 0 \\;\\Rightarrow\\; (x - 3)(x + 1) = 0'},
        {text: 'Two $x$-values. Put each into the original curve to get the points.', tex: 'x = 3:\\; y = 27 - 27 - 27 + 5 = -22 \\qquad x = -1:\\; y = -1 - 3 + 9 + 5 = 10'},
        {text: 'Differentiate again to find the nature.', tex: '\\frac{d^2y}{dx^2} = 6x - 6'},
        {text: 'At $x = 3$ it is $12 > 0$, so a minimum. At $x = -1$ it is $-12 < 0$, so a maximum.', tex: '(3, -22)\\text{ minimum},\\qquad (-1, 10)\\text{ maximum}'}
      ],
      answer: 'Minimum at $(3, -22)$ and maximum at $(-1, 10)$.'
    },
    {
      title: 'Exam-style: an open box of greatest volume',
      level: 3,
      question: 'An open box is made from a square piece of card of side $24$ cm by cutting a square of side $x$ cm from each corner and folding up the sides. Find the value of $x$ that gives the greatest volume, and show that it is a maximum. Find this volume.',
      steps: [
        {text: 'After cutting, the base is a square of side $24 - 2x$ and the height is $x$. Write the volume with one variable.', tex: 'V = x(24 - 2x)^2 = 4x^3 - 96x^2 + 576x'},
        {text: 'Differentiate and set to zero to find where the volume stops increasing.', tex: '\\frac{dV}{dx} = 12x^2 - 192x + 576 = 0'},
        {text: 'Divide by $12$ and factorise.', tex: 'x^2 - 16x + 48 = 0 \\;\\Rightarrow\\; (x - 4)(x - 12) = 0'},
        {text: '$x = 12$ would leave no base ($24 - 24 = 0$), so it cannot be the maximum. Use $x = 4$.'},
        {text: 'Check the nature with the second derivative.', tex: '\\frac{d^2V}{dx^2} = 24x - 192 = 24(4) - 192 = -96 < 0 \\;\\Rightarrow\\; \\text{maximum}'},
        {text: 'Finally, the volume itself, because that is what the question asked for.', tex: 'V = 4(24 - 8)^2 = 4 \\times 256 = 1024 \\text{ cm}^3'}
      ],
      answer: '$x = 4$ gives the greatest volume, $1024$ cm$^3$.'
    }
  ],

  mistakes: [
    {
      wrong: 'The tangent has gradient $4$, so the normal has gradient $\\frac{1}{4}$.',
      right: 'The normal has gradient $-\\frac{1}{4}$.',
      why: 'Perpendicular gradients multiply to $-1$, not $+1$. Check: $4 \\times \\frac{1}{4} = 1$, which is wrong, but $4 \\times \\left(-\\frac{1}{4}\\right) = -1$.'
    },
    {
      wrong: '$\\dfrac{dy}{dx} = 2x - 6 = 0$, so the stationary point is $x = 3$.',
      right: 'The stationary point is $(3, -4)$ for $y = x^2 - 6x + 5$.',
      why: 'The stationary point is a point on the curve, so it needs a $y$-coordinate. Substitute $x = 3$ into the original curve, not into the derivative: $9 - 18 + 5 = -4$.'
    },
    {
      wrong: 'At $x = 1$, $\\dfrac{d^2y}{dx^2} = -6$, which is negative, so it is a minimum.',
      right: 'A negative second derivative means a maximum.',
      why: 'Negative second derivative: the gradient is decreasing, so the curve bends like a frown, with the highest point at the top. Think of $y = -x^2$: $\\frac{d^2y}{dx^2} = -2$ and its stationary point is clearly a maximum.'
    }
  ],

  questions: [
    // ---- Level 1 ----
    {id: 'q1', level: 1, calc: false,
      prompt: 'Find the gradient of the curve $y = x^2 + 3x$ at the point where $x = 2$.',
      answer: {type: 'number', value: 7},
      hint: 'Differentiate first, then substitute $x = 2$ into the derivative.',
      solution: ['$\\dfrac{dy}{dx} = 2x + 3$', 'At $x = 2$: $2(2) + 3 = 7$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'A tangent to a curve has gradient $4$. Find the gradient of the normal to the curve at the same point.',
      answer: {type: 'number', value: -0.25, exact: '-1/4'},
      hint: 'Perpendicular gradients multiply to give $-1$.',
      solution: ['$m_{\\text{normal}} = -\\dfrac{1}{m_{\\text{tangent}}}$', '$= -\\dfrac{1}{4}$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'The point $(3, 9)$ lies on the curve $y = x^2$. Find the equation of the tangent to the curve at this point, in the form $y = mx + c$.',
      answer: {type: 'expr', value: '6x-9', vars: ['x']},
      hint: 'The gradient is $\\frac{dy}{dx}$ at $x = 3$. Then use $y - y_1 = m(x - x_1)$ with the point $(3, 9)$.',
      solution: ['$\\dfrac{dy}{dx} = 2x$, so at $x = 3$ the gradient is $6$', '$y - 9 = 6(x - 3)$', '$y = 6x - 9$']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Find the coordinates of the stationary point of the curve $y = x^2 - 8x + 3$.',
      answer: {type: 'point', value: [4, -13]},
      hint: 'Solve $\\frac{dy}{dx} = 0$ for $x$, then find $y$ from the curve.',
      solution: ['$\\dfrac{dy}{dx} = 2x - 8 = 0$, so $x = 4$', '$y = 4^2 - 8(4) + 3 = 16 - 32 + 3 = -13$', 'The stationary point is $(4, -13)$.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'At a stationary point of a curve, $\\dfrac{d^2y}{dx^2} = -6$. What does this tell you about the stationary point?',
      answer: {type: 'mcq', choices: ['It is a maximum', 'It is a minimum', 'It is not really a stationary point', 'You cannot tell without finding $y$'], correct: 0,
        why: {1: 'A positive second derivative gives a minimum. Here it is negative, so the curve bends downwards like a frown.',
              2: 'The first derivative being zero is what makes it stationary. The second derivative then decides its nature.',
              3: 'The sign of the second derivative alone tells you the nature. The $y$-coordinate is not needed.'}},
      hint: 'Negative is sad: a frown shape.',
      solution: ['$\\dfrac{d^2y}{dx^2} < 0$ means the gradient is decreasing, so the curve bends downwards.', 'The point is a maximum.']},

    // ---- Level 2 ----
    {id: 'q6', level: 2, calc: false,
      prompt: 'Find the equation of the normal to the curve $y = x^2 - 4x + 5$ at the point where $x = 3$, in the form $y = mx + c$.',
      answer: {type: 'expr', value: '-x/2+7/2', vars: ['x']},
      hint: 'You need the point on the curve, the tangent gradient, then the perpendicular gradient.',
      solution: ['$y = 9 - 12 + 5 = 2$, so the point is $(3, 2)$', '$\\dfrac{dy}{dx} = 2x - 4 = 2$ at $x = 3$, so the normal gradient is $-\\dfrac{1}{2}$', '$y - 2 = -\\dfrac{1}{2}(x - 3)$, so $y = -\\dfrac{1}{2}x + \\dfrac{7}{2}$']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'Find the $x$-coordinates of the stationary points of $y = 2x^3 - 9x^2 + 12x$.',
      answer: {type: 'set', values: [1, 2]},
      hint: 'Set $\\frac{dy}{dx} = 0$. You will get a quadratic: divide by a common factor, then factorise.',
      solution: ['$\\dfrac{dy}{dx} = 6x^2 - 18x + 12 = 0$', '$x^2 - 3x + 2 = 0$', '$(x - 1)(x - 2) = 0$, so $x = 1$ or $x = 2$']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'The tangent to a curve at a point $P$ has gradient $\\dfrac{2}{3}$. What is the gradient of the normal at $P$?',
      answer: {type: 'mcq', choices: ['$-\\dfrac{3}{2}$', '$\\dfrac{3}{2}$', '$-\\dfrac{2}{3}$', '$\\dfrac{2}{3}$'], correct: 0,
        why: {1: 'You flipped the fraction but forgot to change the sign. Perpendicular gradients multiply to $-1$, not $+1$.',
              2: 'You changed the sign but did not flip the fraction. $\\frac{2}{3} \\times \\left(-\\frac{2}{3}\\right) = -\\frac{4}{9}$, not $-1$.',
              3: 'That is the gradient of a parallel line (the tangent itself).'}},
      hint: 'Flip the fraction and change the sign, then check that the product is $-1$.',
      solution: ['$m_{\\text{normal}} = -\\dfrac{1}{2/3} = -\\dfrac{3}{2}$', 'Check: $\\dfrac{2}{3} \\times \\left(-\\dfrac{3}{2}\\right) = -1$']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'The gradient of the curve $y = x^3 - kx$ at the point where $x = 2$ is $4$. Find the value of $k$.',
      answer: {type: 'number', value: 8},
      hint: 'Differentiate (keep $k$ as a letter), substitute $x = 2$ and make it equal to $4$.',
      solution: ['$\\dfrac{dy}{dx} = 3x^2 - k$', 'At $x = 2$: $12 - k = 4$', '$k = 8$']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'A rectangle has a perimeter of $40$ cm. Its width is $x$ cm. Find the greatest possible area of the rectangle.',
      answer: {type: 'number', value: 100, unit: 'cm²'},
      hint: 'Half the perimeter is $20$, so the length is $20 - x$. Write the area as a function of $x$.',
      solution: ['Length $= 20 - x$, so $A = x(20 - x) = 20x - x^2$', '$\\dfrac{dA}{dx} = 20 - 2x = 0$, so $x = 10$', '$\\dfrac{d^2A}{dx^2} = -2 < 0$, so a maximum', '$A = 10 \\times 10 = 100$ cm²']},

    // ---- Level 3 ----
    {id: 'q11', level: 3, calc: false,
      prompt: 'An open box is made from a square piece of card of side $18$ cm by cutting a square of side $x$ cm from each corner and folding up the sides. Find the greatest possible volume of the box.',
      figure: netFigure(18),
      answer: {type: 'number', value: 432, unit: 'cm³'},
      hint: 'The base has side $18 - 2x$ and the height is $x$. Write $V$ in terms of $x$ only, then differentiate.',
      solution: ['$V = x(18 - 2x)^2 = 4x^3 - 72x^2 + 324x$', '$\\dfrac{dV}{dx} = 12x^2 - 144x + 324 = 12(x - 3)(x - 9) = 0$, so $x = 3$ ($x = 9$ leaves no base)', '$\\dfrac{d^2V}{dx^2} = 24x - 144 = -72 < 0$ at $x = 3$, so a maximum', '$V = 3 \\times 12^2 = 432$ cm³']},
    {id: 'q12', level: 3, calc: false,
      prompt: 'A curve has equation $y = x^3 - 6x^2 + 9x + 2$. Find the coordinates of the minimum point of the curve, showing that it is a minimum.',
      figure: grid([-1, 5, -1, 8], [{fn: 'x^3-6x^2+9x+2', color: 'blue'}]),
      answer: {type: 'point', value: [3, 2]},
      hint: 'Factorise $\\frac{dy}{dx}$ to find the two stationary $x$-values, then use $\\frac{d^2y}{dx^2}$ to pick the minimum.',
      solution: ['$\\dfrac{dy}{dx} = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0$, so $x = 1$ or $x = 3$', '$\\dfrac{d^2y}{dx^2} = 6x - 12$: at $x = 1$ it is $-6$ (maximum), at $x = 3$ it is $6 > 0$ (minimum)', '$y = 27 - 54 + 27 + 2 = 2$', 'Minimum point: $(3, 2)$']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'The tangent to the curve $y = x^3 - 2x$ at the point where $x = 1$ crosses the $y$-axis at the point $(0, k)$. Find $k$.',
      answer: {type: 'number', value: -2},
      hint: 'Find the tangent equation at $x = 1$, then put $x = 0$ into it.',
      solution: ['$y = 1 - 2 = -1$, so the point is $(1, -1)$', '$\\dfrac{dy}{dx} = 3x^2 - 2 = 1$ at $x = 1$', '$y + 1 = 1(x - 1)$, so $y = x - 2$', 'At $x = 0$: $y = -2$, so $k = -2$']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'The curve $y = x^2 + ax + b$ has a stationary point at $(2, -1)$. Find the values of $a$ and $b$. Give your answer as $(a, b)$.',
      answer: {type: 'point', value: [-4, 3]},
      hint: 'Two facts: the gradient is $0$ at $x = 2$, and the point $(2, -1)$ lies on the curve.',
      solution: ['$\\dfrac{dy}{dx} = 2x + a = 0$ at $x = 2$, so $4 + a = 0$ and $a = -4$', 'The curve passes through $(2, -1)$: $-1 = 4 - 8 + b$, so $b = 3$', '$(a, b) = (-4, 3)$']}
  ],

  generators: [
    {
      // Gradient of a quadratic curve at a point (differentiate, then substitute)
      id: 'g-grad', level: 1,
      make(r) {
        const a = r.pick([1, 2, 3, -1, -2]);
        const b = r.nonzero(-7, 7), c = r.nonzero(-6, 6);
        let k = r.nonzero(-3, 4);
        while (2 * a * k + b === 0) k = k === 4 ? 1 : k + 1 === 0 ? 1 : k + 1;
        const m = 2 * a * k + b, y1 = a * k * k + b * k + c;
        const curve = quadTex(a, b, c);
        const ask = r.chance(0.5)
          ? `Find the gradient of the curve $y = ${curve}$ at the point where $x = ${k}$.`
          : `The point $(${k}, ${y1})$ lies on the curve $y = ${curve}$. Find the gradient of the tangent to the curve at this point.`;
        return {
          level: 1, calc: false, prompt: ask,
          answer: {type: 'number', value: m},
          hint: 'Differentiate each term, then substitute the $x$-value into the derivative (not into the curve).',
          solution: [`$\\dfrac{dy}{dx} = ${tex.poly([2 * a, b])}$`, `At $x = ${k}$: $${2 * a} \\times ${par(k)} ${tex.signed(b)} = ${m}$`]
        };
      }
    },
    {
      // Stationary point of a quadratic with a whole-number turning point
      id: 'g-stat-quad', level: 1,
      make(r) {
        const a = r.pick([1, 2, 3, -1, -2]);
        const h = r.nonzero(-4, 5), k = r.int(-9, 9);
        const b = -2 * a * h, c = a * h * h + k;
        const kind = a > 0 ? 'minimum' : 'maximum';
        return {
          level: 1, calc: false,
          prompt: `Find the coordinates of the stationary point of the curve $y = ${quadTex(a, b, c)}$.`,
          answer: {type: 'point', value: [h, k]},
          hint: 'Solve $\\frac{dy}{dx} = 0$ for $x$, then substitute that $x$ into the curve to find $y$.',
          solution: [`$\\dfrac{dy}{dx} = ${tex.poly([2 * a, b])} = 0$, so $x = ${h}$`,
            `$y = ${sqTerm(a, h)} ${tex.signed(b)} \\times ${par(h)}${c ? ` ${tex.signed(c)}` : ''} = ${k}$`,
            `$\\dfrac{d^2y}{dx^2} = ${2 * a}$, so it is a ${kind}: $(${h}, ${k})$`]
        };
      }
    },
    {
      // Equation of a tangent to a quadratic at a given x
      id: 'g-tangent', level: 2,
      make(r) {
        const a = r.pick([1, 1, 2, -1]);
        const b = r.nonzero(-6, 6), c = r.nonzero(-6, 6);
        let k = r.nonzero(-3, 4);
        while (2 * a * k + b === 0) k = k === 4 ? 1 : k + 1 === 0 ? 1 : k + 1;
        const m = 2 * a * k + b, y1 = a * k * k + b * k + c, c0 = y1 - m * k;
        const curve = quadTex(a, b, c);
        return {
          level: 2, calc: false,
          prompt: `Find the equation of the tangent to the curve $y = ${curve}$ at the point where $x = ${k}$. Give your answer in the form $y = mx + c$.`,
          answer: {type: 'expr', value: plain.poly([m, c0]), vars: ['x']},
          hint: 'Find $y$ on the curve for the point, and $\\frac{dy}{dx}$ for the gradient, then use $y - y_1 = m(x - x_1)$.',
          solution: [`$y = ${sqTerm(a, k)} ${tex.signed(b)}(${k}) ${tex.signed(c)} = ${y1}$`,
            `$\\dfrac{dy}{dx} = ${tex.poly([2 * a, b])}$, so at $x = ${k}$ the gradient is $${m}$`,
            `$${y1 ? `y ${tex.signed(-y1)}` : 'y'} = ${m}(x ${tex.signed(-k)})$`,
            `$y = ${tex.poly([m, c0])}$`]
        };
      }
    },
    {
      // Equation of a normal (gradient -1/m with m = +-1, +-2, +-4)
      id: 'g-normal', level: 2,
      make(r) {
        const m = r.pick([1, -1, 2, -2, 4, -4]);
        const ks = [-4, -3, -2, -1, 1, 2, 3, 4].filter(v => v % Math.abs(m) === 0);
        const k = r.pick(ks);
        const b = m - 2 * k, c = r.nonzero(-5, 5);
        const y1 = k * k + b * k + c;
        const c0 = y1 + k / m;
        const curve = quadTex(1, b, c);
        const line = `${normalSlope(m)}${c0 ? tex.signed(c0) : ''}`;
        return {
          level: 2, calc: false,
          prompt: `Find the equation of the normal to the curve $y = ${curve}$ at the point where $x = ${k}$. Give your answer in the form $y = mx + c$.`,
          answer: {type: 'expr', value: plain.poly([-1 / m, c0]), vars: ['x']},
          hint: 'The tangent gradient comes from $\\frac{dy}{dx}$. The normal gradient is its negative reciprocal.',
          solution: [`$y = ${par(k)}^2 ${tex.signed(b)}(${k}) ${tex.signed(c)} = ${y1}$, so the point is $(${k}, ${y1})$`,
            `$\\dfrac{dy}{dx} = ${tex.poly([2, b])}$, so the tangent gradient is $${m}$ and the normal gradient is $${normalFrac(m)}$`,
            `$${y1 ? `y ${tex.signed(-y1)}` : 'y'} = ${normalFrac(m)}(x ${tex.signed(-k)})$`,
            `$y = ${line}$`]
        };
      }
    },
    {
      // Coordinates and nature of a stationary point of a cubic with whole-number turning points
      id: 'g-cubic', level: 2,
      make(r) {
        const p = r.int(-3, 1), q = p + 2 * r.int(1, 3);
        const B = -3 * (p + q) / 2, C = 3 * p * q, D = r.nonzero(-6, 6);
        const wantMin = r.chance(0.5);
        const x0 = wantMin ? q : p;
        const y0 = x0 ** 3 + B * x0 ** 2 + C * x0 + D;
        const second = 6 * x0 - 3 * (p + q);
        return {
          level: 2, calc: false,
          prompt: `The curve $y = ${tex.poly([1, B, C, D])}$ has two stationary points. Find the coordinates of the ${wantMin ? 'minimum' : 'maximum'} point.`,
          answer: {type: 'point', value: [x0, y0]},
          hint: 'Factorise $\\frac{dy}{dx}$ to get both stationary $x$-values, then use the second derivative to choose.',
          solution: [`$\\dfrac{dy}{dx} = ${tex.poly([3, 2 * B, C])} = 3${p === 0 ? 'x' : `(${tex.poly([1, -p])})`}(${tex.poly([1, -q])}) = 0$, so $x = ${p}$ or $x = ${q}$`,
            `$\\dfrac{d^2y}{dx^2} = ${tex.poly([6, -3 * (p + q)])}$: at $x = ${x0}$ it is $${second}$, which is ${second > 0 ? 'positive, so a minimum' : 'negative, so a maximum'}`,
            `$y = ${x0 ** 3 + B * x0 ** 2 + C * x0 + D}$ when $x = ${x0}$ (substituting into the curve)`,
            `The ${wantMin ? 'minimum' : 'maximum'} point is $(${x0}, ${y0})$.`]
        };
      }
    },
    {
      // Open box from a square card: greatest volume
      id: 'g-box', level: 3,
      make(r) {
        const L = r.pick([12, 18, 24, 30, 36, 42, 48]);
        const x = L / 6, side = L - 2 * x, V = x * side * side;
        const stuff = r.pick(['card', 'sheet of metal', 'piece of cardboard']);
        return {
          level: 3, calc: false,
          prompt: `An open box is made from a square ${stuff} of side $${L}$ cm by cutting a square of side $x$ cm from each corner and folding up the sides. Find the greatest possible volume of the box.`,
          figure: netFigure(L),
          answer: {type: 'number', value: V, unit: 'cm³'},
          hint: `The base has side $${L} - 2x$ and the height is $x$. Write $V$ in terms of $x$, differentiate, and set it to zero.`,
          solution: [`$V = x(${L} - 2x)^2 = ${tex.poly([4, -4 * L, L * L, 0])}$`,
            `$\\dfrac{dV}{dx} = ${tex.poly([12, -8 * L, L * L])} = (6x - ${L})(2x - ${L}) = 0$, so $x = ${x}$ ($x = ${L / 2}$ leaves no base)`,
            `$\\dfrac{d^2V}{dx^2} = 24x - ${8 * L} = ${24 * x - 8 * L} < 0$ at $x = ${x}$, so a maximum`,
            `$V = ${x} \\times ${side}^2 = ${V}$ cm³`]
        };
      }
    },
    {
      // Fencing three sides of a rectangle against a wall: greatest area
      id: 'g-fence', level: 3,
      make(r) {
        const F = r.pick([24, 32, 40, 48, 56, 64, 72, 80]);
        const x = F / 4, len = F - 2 * x, A = x * len;
        const ctx = r.pick([
          `A farmer has $${F}$ m of fencing to make a rectangular pen. One side of the pen is a straight wall, so fencing is needed on only three sides.`,
          `A gardener uses $${F}$ m of edging to enclose a rectangular flower bed against a long wall. The wall forms one side, so edging goes on the other three sides.`,
          `A rectangular play area is built against a school wall using $${F}$ m of netting for the three sides that are not the wall.`
        ]);
        return {
          level: 3, calc: false,
          prompt: `${ctx} The two sides at right angles to the wall are each $x$ m long. Find the greatest possible area enclosed.`,
          answer: {type: 'number', value: A, unit: 'm²'},
          hint: `The side along the wall is $${F} - 2x$. Write the area as $x(${F} - 2x)$ and differentiate.`,
          solution: [`Side along the wall $= ${F} - 2x$, so $A = x(${F} - 2x) = ${F}x - 2x^2$`,
            `$\\dfrac{dA}{dx} = ${F} - 4x = 0$, so $x = ${x}$`,
            `$\\dfrac{d^2A}{dx^2} = -4 < 0$, so a maximum`,
            `$A = ${x} \\times ${len} = ${A}$ m²`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Gradient and tangents',
        layout: 'split',
        figure: {view: [-2.6, 2.6, -3.6, 3.6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Walk along a curve and its steepness keeps changing. Here is y equals x cubed minus three x.',
            do: [{title: 'Gradient changes along a curve'}, {draw: {fn: 'x^3-3x', id: 'c', color: 'blue'}}, {math: 'y = x^3 - 3x', id: 'f'}]},
          {say: 'A tangent is the straight line that just touches the curve. Its gradient is the gradient of the curve at that point.',
            do: [{draw: [{fn: 'mx+c', params: {m: 3.75, c: 6.75}, id: 'L', color: 'yellow'}, {point: [-1.5, 1.125], id: 'P', color: 'pink'}]}]},
          {say: 'Slide the point along. Here the curve is falling, so the gradient is negative.',
            do: [{animate: {id: 'L', to: {params: {m: -3, c: 0}}, dur: 1.8}}, {animate: {id: 'P', to: {point: [0, 0]}, dur: 1.8}}]},
          {say: 'And here, at the bottom of the dip, the tangent is flat. The gradient is zero.',
            do: [{animate: {id: 'L', to: {params: {m: 0, c: -2}}, dur: 1.8}}, {animate: {id: 'P', to: {point: [1, -2]}, dur: 1.8}}]},
          {say: 'Differentiating gives the gradient at any x. Three x squared minus three.',
            do: [{math: '\\frac{dy}{dx} = 3x^2 - 3', id: 'd'}]},
          {say: 'At x equals two, that is three times four, minus three: a gradient of nine.',
            do: [{math: 'x = 2:\\; 3(2)^2 - 3 = 9', id: 'g2'}, {box: 'g2'}]}
        ]
      },
      {
        chapter: 'Tangent and normal',
        layout: 'split',
        figure: {view: [-1.5, 7, -3, 6.5], axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Now a full equation. Take y equals x squared minus two x, at the point where x is three.',
            do: [{title: 'Tangent and normal'}, {draw: [{fn: 'x^2-2x', id: 'c', color: 'blue'}, {point: [3, 3], id: 'A', color: 'pink'}]}, {math: 'y = x^2 - 2x', id: 'f'}]},
          {say: 'First the point, from the curve: nine minus six is three. Then the gradient, from the derivative: two x minus two is four.',
            do: [{math: 'y = 3^2 - 2(3) = 3', id: 'py'}, {math: '\\frac{dy}{dx} = 2x - 2 = 4', id: 'pm'}]},
          {say: 'A line through three, three, with gradient four.',
            do: [{math: 'y - 3 = 4(x - 3)', id: 't1'}, {math: 'y = 4x - 9', id: 't2'}, {draw: {fn: '4x-9', id: 'T', color: 'yellow'}}]},
          {say: 'The normal is at right angles to the tangent. Its gradient is minus one over four.',
            do: [{clear: 'board'}, {math: 'm_{\\text{normal}} = -\\frac{1}{4}', id: 'mn'}, {draw: {fn: '-0.25x+3.75', id: 'N', color: 'green'}}]},
          {say: 'So the normal is y minus three equals minus a quarter, times x minus three.',
            do: [{math: 'y - 3 = -\\frac{1}{4}(x - 3)', id: 'n1'}, {box: 'n1'}]}
        ]
      },
      {
        chapter: 'Stationary points',
        layout: 'split',
        figure: {view: [-2.6, 2.6, -3.6, 3.6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'A stationary point is where the gradient is zero, so the tangent is flat. Set the derivative equal to zero.',
            do: [{title: 'Stationary points'}, {draw: {fn: 'x^3-3x', id: 'c', color: 'blue'}}, {math: '3x^2 - 3 = 0', id: 'e'}]},
          {say: 'That gives x squared equals one, so x is one or minus one.',
            do: [{math: 'x = 1 \\text{ or } x = -1', id: 'xs'}]},
          {say: 'Put those back into the curve for the y values. We get the points one, minus two and minus one, two.',
            do: [{draw: [{point: [1, -2], id: 'p1', color: 'pink'}, {point: [-1, 2], id: 'p2', color: 'pink'}]}, {math: '(1, -2) \\quad (-1, 2)', id: 'pts'}]},
          {say: 'To find their nature, differentiate again. The second derivative is six x.',
            do: [{clear: 'board'}, {math: '\\frac{d^2y}{dx^2} = 6x', id: 'dd'}]},
          {say: 'At x equals one it is six. Positive, so the curve bends upwards: a minimum.',
            do: [{math: 'x = 1:\\; 6 > 0 \\Rightarrow \\text{minimum}', id: 'mn'}, {highlight: 'p1'}]},
          {say: 'At minus one it is minus six. Negative, so it bends downwards: a maximum.',
            do: [{math: 'x = -1:\\; -6 < 0 \\Rightarrow \\text{maximum}', id: 'mx'}, {highlight: 'p2'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. Find the stationary point of y equals x squared minus six x plus five.',
            do: [{title: 'Your turn'}, {math: 'y = x^2 - 6x + 5', id: 'q'}, {try: 'Find the coordinates of the stationary point of $y = x^2 - 6x + 5$.', seconds: 9}]},
          {say: 'Two x minus six is zero, so x is three. Then y is nine minus eighteen plus five: minus four. Point three, minus four.',
            do: [{answer: '$2x - 6 = 0 \\Rightarrow x = 3,\\; y = 9 - 18 + 5 = -4$: the point $(3, -4)$'}]},
          {say: 'The second derivative is two, positive, so it is a minimum.',
            do: [{math: '\\frac{d^2y}{dx^2} = 2 > 0 \\Rightarrow \\text{minimum}', id: 'm'}]}
        ]
      },
      {
        chapter: 'Exam-style: the box',
        layout: 'split',
        figure: {view: [-1.5, 13.5, -1.5, 13.5], equal: true},
        beats: [
          {say: 'Exam style. An open box is made from a square card, twelve centimetres each side.',
            do: [{title: 'Greatest volume'}, {draw: [{rect: [[0, 0], 12, 12], id: 'card', color: 'white'}, {label: [6, 12.4], text: '$12$ cm', anchor: 'n'}]}]},
          {say: 'We cut a square of side x from every corner, then fold up the sides.',
            do: [{draw: [{rect: [[0, 0], 2, 2], color: 'pink', fill: true, label: '$x$'}, {rect: [[10, 0], 2, 2], color: 'pink', fill: true, label: '$x$'},
              {rect: [[0, 10], 2, 2], color: 'pink', fill: true, label: '$x$'}, {rect: [[10, 10], 2, 2], color: 'pink', fill: true, label: '$x$'}]}]},
          {say: 'The base is twelve minus two x each way, and the height is x. So the volume is x times twelve minus two x, squared.',
            do: [{math: 'V = x(12 - 2x)^2', id: 'v1'}]},
          {say: 'Multiply out, so we can differentiate.',
            do: [{math: 'V = 4x^3 - 48x^2 + 144x', id: 'v2'}]},
          {say: 'Differentiate, and set it to zero.',
            do: [{math: '\\frac{dV}{dx} = 12x^2 - 96x + 144 = 0', id: 'dv'}]},
          {say: 'Divide by twelve and factorise. x minus two, times x minus six. So x is two or six.',
            do: [{math: '(x - 2)(x - 6) = 0', id: 'f'}, {math: 'x = 2 \\text{ or } 6', id: 'xs'}]}
        ]
      },
      {
        chapter: 'Checking the maximum',
        layout: 'split',
        figure: {view: [-0.8, 7.5, -25, 150], axes: true, grid: true, ticks: [1, 25], axisLabels: ['x', 'V']},
        beats: [
          {say: 'Here is the volume against x. At x equals six the base shrinks to nothing, so that is not the maximum.',
            do: [{title: 'Volume against x'}, {draw: [{fn: '4x^3-48x^2+144x', id: 'c', color: 'blue'}, {point: [6, 0], id: 'z', color: 'orange'}]}]},
          {say: 'The peak is at x equals two. The second derivative confirms it: twenty four x minus ninety six is minus forty eight. Negative, a maximum.',
            do: [{draw: {point: [2, 128], id: 'pk', color: 'pink'}}, {math: '\\frac{d^2V}{dx^2} = 24x - 96 = -48 < 0', id: 'd2'}]},
          {say: 'The greatest volume is two times eight squared: one hundred and twenty eight cubic centimetres.',
            do: [{math: 'V = 2 \\times 8^2 = 128 \\text{ cm}^3', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Two slips to avoid. The tangent has gradient four, and some students say the normal has gradient one over four.',
            do: [{title: 'Common mistakes'}, {math: 'm_{\\text{normal}} = \\frac{1}{4}', id: 'w', note: 'wrong: missing the minus'}, {strike: 'w'}]},
          {say: 'Perpendicular gradients multiply to minus one. Flip it and change the sign: minus one over four.',
            do: [{math: 'm_{\\text{normal}} = -\\frac{1}{4}', id: 'r'}, {math: '4 \\times \\left(-\\frac{1}{4}\\right) = -1 \\;\\checkmark', id: 'chk'}]},
          {say: 'Second slip, for the curve from earlier: stopping at x equals three.',
            do: [{clear: 'board'}, {math: 'y = x^2 - 6x + 5', id: 'cv'}, {math: 'x = 3', id: 'w2', note: 'wrong: no y-coordinate'}, {strike: 'w2'}]},
          {say: 'A stationary point needs two coordinates, so put x back into the curve.',
            do: [{math: 'y = 3^2 - 6(3) + 5 = -4', id: 'r2'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-2.6, 2.6, -3.6, 3.6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap. Differentiate and set to zero to find stationary points. Then put x back into the curve.',
            do: [{title: 'Recap'}, {draw: [{fn: 'x^3-3x', id: 'c', color: 'blue'}, {point: [1, -2], id: 'p1', color: 'pink'}, {point: [-1, 2], id: 'p2', color: 'pink'}]},
              {math: '\\frac{dy}{dx} = 0', id: 'r1'}]},
          {say: 'The second derivative decides the nature. Positive is a minimum, negative is a maximum.',
            do: [{math: '\\frac{d^2y}{dx^2} > 0 \\text{ min}, \\; < 0 \\text{ max}', id: 'r2'}]},
          {say: 'Tangent: point and gradient. Normal: perpendicular, so the two gradients multiply to minus one.',
            do: [{math: 'm_1 \\times m_2 = -1', id: 'r3'}, {box: 'r3'}]}
        ]
      }
    ]
  }
};
