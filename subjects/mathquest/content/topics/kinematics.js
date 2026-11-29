// Motion, small changes and related rates (0606 Additional Mathematics 14.7, 14.14, 14.15): displacement, velocity and
// acceleration of a particle on a straight line by differentiating and integrating (with constants from initial
// conditions); turning points and total distance; small changes dy ≈ (dy/dx) dx; connected rates of change with the
// chain rule. Differentiation/integration technique itself lives in `derivative-rules` and `integration`.
import {tex, roundTo} from '../../js/gen.js';

const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
const sg = n => tex.signed(n);
const n6 = x => tex.num(roundTo(x, 6));
/** Axes figure for a practice card. */
const axesFig = (view, items, labels = ['x', 'y'], ticks = 1) => ({view, axes: true, grid: true, axisLabels: labels, ticks, items});

export default {
  id: 'kinematics',
  title: 'Motion, small changes and related rates',
  unit: 'calculus',
  tier: 'additional',
  requires: ['integration', 'stationary', 'travel'],
  syllabus: {'0606': ['14.7', '14.14', '14.15']},
  summary: 'Connect displacement, velocity and acceleration with calculus, find total distance, and use gradients to estimate small changes and connected rates.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Calculus was invented to describe motion. It lets you work out how fast a car is going at one instant, how far a rocket has travelled, or how quickly a spill is spreading, from a single formula.',
    sections: [
      {
        title: 'Displacement, velocity and acceleration',
        body: [
          'A particle moves along a straight line. Its **displacement** $s$ is its position measured from a fixed point $O$, with one direction counted positive. **Velocity** is how fast $s$ changes, so it is the gradient of the displacement–time graph. **Acceleration** is how fast $v$ changes.',
          'So differentiate to go forwards, and integrate to go back. Each integration adds a constant, which you find from a given starting condition such as "when $t = 0$, $v = 2$".',
          '**Speed** is the size of the velocity, $|v|$. Velocity has a sign (which way it moves); speed never does.'
        ],
        formula: 'v = \\dfrac{ds}{dt}, \\qquad a = \\dfrac{dv}{dt} = \\dfrac{d^2 s}{dt^2}',
        tip: 'Velocity $-6$ m/s means moving at a speed of $6$ m/s in the negative direction. A particle is at rest (for an instant) when $v = 0$.'
      },
      {
        title: 'Graphs and total distance',
        body: [
          'On a velocity–time graph, the gradient is the acceleration and the signed area between the graph and the $t$-axis is the change in displacement. Area below the axis counts as negative: the particle is going backwards.',
          '**Displacement** and **distance travelled** are different. If the particle turns round, a signed total lets the forward and backward parts cancel. To find the distance travelled, first solve $v = 0$ to find when it turns, then find $s$ at the start, at each turn and at the end, and add up the **sizes** of the separate changes.',
          'A **speed–time graph** plots $|v|$ against $t$, so it never goes below the axis: reflect any part of the velocity–time graph that is below the axis. The area under a speed–time graph is the distance travelled. A distance–time graph never decreases, and its gradient is the speed.'
        ],
        tip: 'A particle that ends up back where it started has displacement $0$, but it still travelled a distance.'
      },
      {
        title: 'Small changes',
        body: [
          'Close to a point, a curve and its tangent are almost the same. So if $x$ changes by a small amount $\\delta x$, then $y$ changes by about the gradient times $\\delta x$.',
          'To estimate the change in $y = x^2$ when $x$ goes from $5$ to $5.02$: the gradient $2x$ is $10$ at $x = 5$, so $\\delta y \\approx 10 \\times 0.02 = 0.2$. The exact change is $0.2004$: very close.'
        ],
        formula: '\\delta y \\approx \\dfrac{dy}{dx}\\,\\delta x',
        tip: 'Use the gradient at the **starting** value of $x$. The smaller $\\delta x$ is, the better the estimate.'
      },
      {
        title: 'Connected rates of change',
        body: [
          'When two quantities both change with time, their rates are linked by the **chain rule**. If a circular ripple has radius $r$ and area $A = \\pi r^2$, then $\\dfrac{dA}{dr} = 2\\pi r$ and',
          '$$\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\times \\dfrac{dr}{dt}$$',
          'Method: write the formula linking the quantities, differentiate it, multiply by the known rate, and only then substitute the values at the moment asked about.'
        ],
        tip: 'Check the units: area changes in cm²/s, radius in cm/s. If you forgot the $\\frac{dr}{dt}$ factor, the units will not match.'
      }
    ],
    keyFacts: [
      {label: 'Velocity and acceleration', tex: 'v = \\dfrac{ds}{dt}, \\quad a = \\dfrac{dv}{dt}'},
      {label: 'Going back by integration', tex: 's = \\int v\\,dt + C, \\quad v = \\int a\\,dt + C'},
      {label: 'Distance travelled, split at', tex: 'v = 0'},
      {label: 'Small change in $y$', tex: '\\delta y \\approx \\dfrac{dy}{dx}\\,\\delta x'},
      {label: 'Connected rates (chain rule)', tex: '\\dfrac{dy}{dt} = \\dfrac{dy}{dx} \\times \\dfrac{dx}{dt}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Velocity and acceleration from displacement',
      level: 1,
      question: 'A particle moves on a straight line so that $s = t^3 - 6t^2 + 9t$ metres after $t$ seconds. Find its velocity and acceleration when $t = 2$, and the times when it is at rest.',
      steps: [
        {text: 'Velocity is the rate of change of displacement, so differentiate $s$.', tex: 'v = \\dfrac{ds}{dt} = 3t^2 - 12t + 9'},
        {text: 'Differentiate again to get acceleration: the rate of change of velocity.', tex: 'a = \\dfrac{dv}{dt} = 6t - 12'},
        {text: 'Substitute $t = 2$ into each.', tex: 'v = 12 - 24 + 9 = -3, \\quad a = 12 - 12 = 0'},
        {text: 'At rest means the velocity is zero. Set $v = 0$ and factorise.', tex: '3(t - 1)(t - 3) = 0 \\;\\Rightarrow\\; t = 1 \\text{ or } t = 3'}
      ],
      answer: 'At $t = 2$: $v = -3$ m/s (moving in the negative direction) and $a = 0$. At rest when $t = 1$ s and $t = 3$ s.'
    },
    {
      title: 'Going back: integrate with conditions',
      level: 2,
      question: 'A particle has acceleration $a = 6t$ m/s². When $t = 0$, its velocity is $2$ m/s and its displacement from $O$ is $1$ m. Find expressions for $v$ and $s$.',
      steps: [
        {text: 'Going from acceleration to velocity is the reverse of differentiating, so integrate. Add a constant.', tex: 'v = \\int 6t\\,dt = 3t^2 + C'},
        {text: 'The starting condition fixes the constant: $v = 2$ when $t = 0$.', tex: '2 = 0 + C \\;\\Rightarrow\\; C = 2, \\quad v = 3t^2 + 2'},
        {text: 'Integrate again for displacement, with a new constant.', tex: 's = \\int (3t^2 + 2)\\,dt = t^3 + 2t + D'},
        {text: 'Use $s = 1$ when $t = 0$.', tex: '1 = D, \\quad s = t^3 + 2t + 1'},
        {text: 'Check by differentiating: $s$ gives $3t^2 + 2 = v$, and $v$ gives $6t = a$.'}
      ],
      answer: '$v = 3t^2 + 2$ and $s = t^3 + 2t + 1$'
    },
    {
      title: 'Exam-style: total distance travelled',
      level: 3,
      question: 'A particle moves on a straight line with velocity $v = 4t - 8$ m/s for $0 \\le t \\le 3$. When $t = 0$ it is at $O$. Find (a) its displacement from $O$ at $t = 3$, (b) the total distance it travels.',
      steps: [
        {text: 'Integrate the velocity. The particle starts at $O$, so the constant is $0$.', tex: 's = \\int (4t - 8)\\,dt = 2t^2 - 8t'},
        {text: 'For (a), substitute $t = 3$.', tex: 's(3) = 18 - 24 = -6'},
        {text: 'For (b), the particle may turn round, so find when $v = 0$.', tex: '4t - 8 = 0 \\;\\Rightarrow\\; t = 2'},
        {text: 'Find $s$ at the turning point.', tex: 's(2) = 8 - 16 = -8'},
        {text: 'Out to $8$ m in the negative direction, then back: $s$ goes from $-8$ to $-6$, a change of $2$ m. Add the sizes of the two parts.', tex: '8 + 2 = 10'}
      ],
      answer: '(a) $-6$ m (b) $10$ m. The displacement is smaller than the distance because the particle turned round.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Total distance for $v = 4t - 8$ on $0 \\le t \\le 3$: "$s = 2t^2 - 8t$, so $s(3) = -6$, so the distance is $6$ m."',
      right: 'Split where $v = 0$ ($t = 2$): the distance is $|s(2) - s(0)| + |s(3) - s(2)| = 8 + 2 = 10$ m.',
      why: 'Displacement is a signed change in position, so a backward trip cancels part of a forward one. Distance counts every metre travelled, in either direction.'
    },
    {
      wrong: 'Forgetting the other rate: a circle grows at $dr/dt = 3$ cm/s, so "$\\dfrac{dA}{dt} = 2\\pi r = 8\\pi$ when $r = 4$".',
      right: '$\\dfrac{dA}{dt} = 2\\pi r \\times \\dfrac{dr}{dt} = 2\\pi(4)(3) = 24\\pi$ cm²/s.',
      why: '$2\\pi r$ is the rate of change of area with respect to $r$ (cm² per cm). To get the rate with respect to time you must multiply by how fast $r$ is changing.'
    },
    {
      wrong: 'Integrating without a constant: $a = 6t$ gives $v = 3t^2$, even though the particle has $v = 2$ when $t = 0$.',
      right: '$v = 3t^2 + C$, and $v = 2$ at $t = 0$ gives $C = 2$.',
      why: 'Many functions have the same derivative, differing by a constant. The starting condition tells you which one is the motion. Test: $3t^2$ gives $v = 0$ at $t = 0$, not $2$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'A particle moves on a straight line so that its displacement is $s = 2t^3 - 5t$ metres after $t$ seconds. Find its velocity when $t = 2$.',
      answer: {type: 'number', value: 19, unit: 'm/s'},
      hint: 'Velocity is the derivative of displacement. Differentiate first, then substitute $t = 2$.',
      solution: ['$v = \\dfrac{ds}{dt} = 6t^2 - 5$', 'When $t = 2$: $v = 6(4) - 5 = 24 - 5 = 19$ m/s.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The velocity of a particle is $v = 3t^2 - 30t + 72$ m/s at time $t$ seconds. Find its acceleration when $t = 2$.',
      answer: {type: 'number', value: -18, unit: 'm/s²'},
      hint: 'Acceleration is the derivative of velocity.',
      solution: ['$a = \\dfrac{dv}{dt} = 6t - 30$', 'When $t = 2$: $a = 12 - 30 = -18$ m/s².']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A particle has displacement $s = t^3 - 6t^2 + 9t$ metres after $t$ seconds. Find the values of $t$ when the particle is at rest.',
      answer: {type: 'set', values: [1, 3]},
      hint: 'At rest means $v = 0$. Differentiate, set equal to zero and factorise.',
      solution: ['$v = 3t^2 - 12t + 9$', 'At rest: $3t^2 - 12t + 9 = 0$, so $t^2 - 4t + 3 = 0$.', '$(t - 1)(t - 3) = 0$, so $t = 1$ or $t = 3$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'At a certain moment the velocity of a particle is $-6$ m/s. Which statement is correct?',
      answer: {type: 'mcq', choices: ['Its speed is $6$ m/s and it is moving in the negative direction.', 'Its speed is $-6$ m/s.', 'Its speed is $6$ m/s and it is moving in the positive direction.', 'It is at rest.'], correct: 0,
        why: {1: 'Speed is the size of the velocity, so it is never negative.',
          2: 'The minus sign is the direction: negative velocity means moving in the negative direction.',
          3: 'At rest means $v = 0$, not $v = -6$.'}},
      hint: 'Velocity has a size and a direction (shown by its sign). Speed has only a size.',
      solution: ['Speed is $|v| = |-6| = 6$ m/s.', 'The sign of $v$ shows the direction, so the particle is moving in the negative direction.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A particle has velocity $v = 4t + 3$ m/s. When $t = 0$ its displacement from $O$ is $1$ m. Find its displacement when $t = 2$.',
      answer: {type: 'number', value: 15, unit: 'm'},
      hint: 'Integrate $v$ to find $s$, then use $s = 1$ when $t = 0$ to find the constant.',
      solution: ['$s = \\int (4t + 3)\\,dt = 2t^2 + 3t + C$', '$s = 1$ when $t = 0$, so $C = 1$.', 'When $t = 2$: $s = 2(4) + 3(2) + 1 = 8 + 6 + 1 = 15$ m.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Use differentiation to estimate the increase in $y = x^2$ when $x$ increases from $5$ to $5.02$.',
      answer: {type: 'number', value: 0.2},
      hint: 'The change is about the gradient at $x = 5$ multiplied by the small increase in $x$.',
      solution: ['$\\dfrac{dy}{dx} = 2x = 10$ when $x = 5$.', '$\\delta y \\approx 10 \\times 0.02 = 0.2$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'A particle has displacement $s = t^3 - 9t^2 + 24t$ metres after $t$ seconds. Find the time when its acceleration is zero.',
      answer: {type: 'number', value: 3, unit: 's'},
      hint: 'Differentiate twice, then solve $a = 0$.',
      solution: ['$v = 3t^2 - 18t + 24$', '$a = 6t - 18$', '$a = 0$ gives $6t = 18$, so $t = 3$ s.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The velocity of a particle is $v = 4t - 8$ m/s for $0 \\le t \\le 3$, as shown. The particle starts at $O$. Find the total distance it travels in these $3$ seconds.',
      figure: axesFig([-0.5, 3.6, -9, 5.5], [{fn: '4x-8', domain: [0, 3], color: 'blue', label: '$v = 4t - 8$'}], ['t', 'v'], [1, 2]),
      answer: {type: 'number', value: 10, unit: 'm'},
      hint: 'The graph crosses the axis, so the particle turns round. Find the area below the axis and the area above it separately.',
      solution: ['$v = 0$ at $t = 2$.', 'Below the axis, $0 \\le t \\le 2$: area $= \\frac{1}{2} \\times 2 \\times 8 = 8$ m.', 'Above the axis, $2 \\le t \\le 3$: area $= \\frac{1}{2} \\times 1 \\times 4 = 2$ m.', 'Distance $= 8 + 2 = 10$ m.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The edge of a cube is increasing at $0.4$ cm/s. Find the rate of increase of the volume when the edge is $5$ cm.',
      answer: {type: 'number', value: 30, unit: 'cm³/s'},
      hint: 'Write $V$ in terms of the edge $x$, find $\\frac{dV}{dx}$, and multiply by $\\frac{dx}{dt}$.',
      solution: ['$V = x^3$, so $\\dfrac{dV}{dx} = 3x^2$.', '$\\dfrac{dV}{dt} = \\dfrac{dV}{dx} \\times \\dfrac{dx}{dt} = 3(5)^2 \\times 0.4$', '$= 75 \\times 0.4 = 30$ cm³/s.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Use differentiation to estimate the increase in $\\sqrt{x}$ when $x$ increases from $16$ to $16.4$.',
      answer: {type: 'number', value: 0.05},
      hint: 'Write $\\sqrt{x}$ as $x^{\\frac{1}{2}}$ and differentiate. Evaluate the gradient at $x = 16$.',
      solution: ['$y = x^{\\frac{1}{2}}$, so $\\dfrac{dy}{dx} = \\dfrac{1}{2\\sqrt{x}} = \\dfrac{1}{8}$ at $x = 16$.', '$\\delta y \\approx \\dfrac{1}{8} \\times 0.4 = 0.05$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The velocity–time graph of a particle is shown: $v = 8 - 2t$ for $0 \\le t \\le 6$. Find the acceleration of the particle.',
      figure: axesFig([-0.5, 6.6, -5, 9.5], [{fn: '8-2x', domain: [0, 6], color: 'blue', label: '$v = 8 - 2t$'}], ['t', 'v'], [1, 2]),
      answer: {type: 'number', value: -2, unit: 'm/s²'},
      hint: 'On a velocity–time graph, the acceleration is the gradient of the line.',
      solution: ['The line falls $8$ units in $4$ seconds from $(0, 8)$ to $(4, 0)$.', 'Gradient $= \\dfrac{-8}{4} = -2$, so $a = -2$ m/s² (or differentiate: $a = \\frac{d}{dt}(8 - 2t) = -2$).']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A particle moves with velocity $v = 6t^2 - 4$ m/s. When $t = 0$, $s = 3$. Find an expression for $s$ in terms of $t$.',
      answer: {type: 'expr', value: '2t^3-4t+3', vars: ['t']},
      hint: 'Integrate each term of $v$, then use the starting value of $s$ to find the constant.',
      solution: ['$s = \\int (6t^2 - 4)\\,dt = 2t^3 - 4t + C$', '$s = 3$ when $t = 0$, so $C = 3$.', '$s = 2t^3 - 4t + 3$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'A particle moves on a straight line so that its displacement from $O$ is $s = t^3 - 6t^2 + 9t$ metres after $t$ seconds, for $0 \\le t \\le 4$. Find the total distance it travels in these $4$ seconds.',
      answer: {type: 'number', value: 12, unit: 'm'},
      hint: 'First find when the particle is at rest, then find $s$ at the start, at each of those times and at $t = 4$.',
      solution: ['$v = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$, so it turns at $t = 1$ and $t = 3$.', '$s(0) = 0$, $s(1) = 4$, $s(3) = 0$, $s(4) = 4$.', 'The three stages are $0 \\to 4$, $4 \\to 0$ and $0 \\to 4$, each $4$ m long.', 'Total distance $= 4 + 4 + 4 = 12$ m.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A particle moves on a straight line with velocity $v = 3t^2 - 30t + 72$ m/s at time $t$ seconds. When $t = 0$ the particle is at $O$. It is first at rest at time $T$. Find its displacement from $O$ when $t = T$.',
      answer: {type: 'number', value: 112, unit: 'm'},
      hint: 'Solve $v = 0$ for $T$ (take the smaller root), integrate $v$ to find $s$, then substitute.',
      solution: ['$v = 0$: $3(t^2 - 10t + 24) = 3(t - 4)(t - 6) = 0$, so the first time at rest is $T = 4$.', '$s = \\int v\\,dt = t^3 - 15t^2 + 72t$ (the constant is $0$ because $s = 0$ when $t = 0$).', '$s(4) = 64 - 240 + 288 = 112$ m.']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'Gas is pumped into a spherical balloon so that its volume increases at $100$ cm³/s. Find the rate at which the radius is increasing when the radius is $5$ cm. Give your answer in cm/s correct to 3 significant figures. The volume of a sphere is $V = \\frac{4}{3}\\pi r^3$.',
      answer: {type: 'number', value: 1 / Math.PI, sf: 3, unit: 'cm/s'},
      hint: 'Relate $\\frac{dV}{dt}$, $\\frac{dV}{dr}$ and $\\frac{dr}{dt}$ with the chain rule.',
      solution: ['$\\dfrac{dV}{dr} = 4\\pi r^2 = 100\\pi$ when $r = 5$.', '$\\dfrac{dV}{dt} = \\dfrac{dV}{dr} \\times \\dfrac{dr}{dt}$, so $100 = 100\\pi \\times \\dfrac{dr}{dt}$.', '$\\dfrac{dr}{dt} = \\dfrac{1}{\\pi} = 0.318$ cm/s (3 s.f.).']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'The radius of a circle is $10$ cm. Use differentiation to estimate the increase in its area when the radius increases by $0.05$ cm. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.PI, sf: 3, unit: 'cm²'},
      hint: 'The area is $A = \\pi r^2$. Find $\\frac{dA}{dr}$ at $r = 10$ and multiply by the small change in $r$.',
      solution: ['$A = \\pi r^2$, so $\\dfrac{dA}{dr} = 2\\pi r = 20\\pi$ when $r = 10$.', '$\\delta A \\approx 20\\pi \\times 0.05 = \\pi$', '$\\delta A \\approx 3.14$ cm² (3 s.f.).']
    },
    {
      id: 'q17', level: 2, calc: false,
      prompt: 'A point moves along the curve $y = x^3 - 2x$ so that $x$ is increasing at $0.3$ units per second. Find the rate at which $y$ is changing when $x = 2$.',
      answer: {type: 'number', value: 3},
      hint: 'Use $\\frac{dy}{dt} = \\frac{dy}{dx} \\times \\frac{dx}{dt}$.',
      solution: ['$\\dfrac{dy}{dx} = 3x^2 - 2 = 10$ when $x = 2$.', '$\\dfrac{dy}{dt} = 10 \\times 0.3 = 3$ units per second.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Velocity or acceleration at a given time from a cubic displacement
      id: 'g-diff', level: 1,
      make(r) {
        const a = r.int(1, 3), b = r.nonzero(-5, 5), c = r.nonzero(-8, 8), d = r.int(-4, 6), T = r.int(1, 4);
        const s = tex.poly([a, b, c, d], 't');
        if (r.chance(0.5)) {
          const v = 3 * a * T * T + 2 * b * T + c;
          return {
            level: 1, calc: false,
            prompt: `A particle moves on a straight line. Its displacement from a fixed point $O$ is $s = ${s}$ metres after $t$ seconds. Find its velocity when $t = ${T}$.`,
            answer: {type: 'number', value: v, unit: 'm/s'},
            hint: 'Velocity is the rate of change of displacement: differentiate, then substitute the time.',
            solution: [`$v = \\dfrac{ds}{dt} = ${tex.poly([3 * a, 2 * b, c], 't')}$`, `When $t = ${T}$: $v = ${tex.num(3 * a * T * T)}${sg(2 * b * T)}${sg(c)} = ${tex.num(v)}$ m/s.`]
          };
        }
        const ac = 6 * a * T + 2 * b;
        return {
          level: 1, calc: false,
          prompt: `A particle moves on a straight line. Its displacement from a fixed point $O$ is $s = ${s}$ metres after $t$ seconds. Find its acceleration when $t = ${T}$.`,
          answer: {type: 'number', value: ac, unit: 'm/s²'},
          hint: 'Differentiate twice: displacement to velocity, then velocity to acceleration.',
          solution: [`$v = \\dfrac{ds}{dt} = ${tex.poly([3 * a, 2 * b, c], 't')}$`, `$a = \\dfrac{dv}{dt} = ${tex.poly([6 * a, 2 * b], 't')}$`, `When $t = ${T}$: $a = ${tex.num(6 * a * T)}${sg(2 * b)} = ${tex.num(ac)}$ m/s².`]
        };
      }
    },
    {
      // Integrate a velocity with an initial displacement
      id: 'g-integrate', level: 1,
      make(r) {
        const a = r.int(1, 4), b = r.nonzero(-6, 6), s0 = r.nonzero(-5, 8), T = r.int(2, 5);
        const ans = a * T * T + b * T + s0;
        return {
          level: 1, calc: false,
          prompt: `A particle moves on a straight line with velocity $v = ${tex.poly([2 * a, b], 't')}$ m/s at time $t$ seconds. When $t = 0$ its displacement from $O$ is $${tex.num(s0)}$ m. Find its displacement when $t = ${T}$.`,
          answer: {type: 'number', value: ans, unit: 'm'},
          hint: 'Integrate the velocity, then use the starting displacement to find the constant.',
          solution: [`$s = \\int v\\,dt = ${tex.poly([a, b, 0], 't')} + C$`, `When $t = 0$, $s = ${tex.num(s0)}$, so $C = ${tex.num(s0)}$ and $s = ${tex.poly([a, b, s0], 't')}$.`,
            `When $t = ${T}$: $s = ${tex.num(a * T * T)}${sg(b * T)}${sg(s0)} = ${tex.num(ans)}$ m.`]
        };
      }
    },
    {
      // Times at rest from a cubic displacement with whole-number turning times
      id: 'g-rest', level: 2,
      make(r) {
        const m = r.pick([1, 2]), p = r.int(1, 4), q = p + (m === 1 ? 2 * r.int(1, 2) : r.int(1, 3));
        const s = tex.poly([m, -1.5 * m * (p + q), 3 * m * p * q, 0], 't');
        return {
          level: 2, calc: false,
          prompt: `A particle moves on a straight line so that its displacement from $O$ is $s = ${s}$ metres after $t$ seconds, for $t \\ge 0$. Find the times when the particle is at rest.`,
          answer: {type: 'set', values: [p, q]},
          hint: 'At rest means $v = 0$. Differentiate, then solve the quadratic.',
          solution: [`$v = \\dfrac{ds}{dt} = ${tex.poly([3 * m, -3 * m * (p + q), 3 * m * p * q], 't')}$`, `$v = 0$: $${3 * m}(t - ${p})(t - ${q}) = 0$.`, `So $t = ${p}$ s or $t = ${q}$ s.`]
        };
      }
    },
    {
      // Small change estimate for a power function or a square root
      id: 'g-small', level: 2,
      make(r) {
        if (r.chance(0.3)) {
          const sq = r.int(2, 7), x0 = sq * sq, e = r.pick([0.01, 0.02, 0.05]), h = roundTo(2 * sq * e, 2);
          return {
            level: 2, calc: false,
            prompt: `Use differentiation to estimate the increase in $\\sqrt{x}$ when $x$ increases from $${x0}$ to $${n6(x0 + h)}$.`,
            answer: {type: 'number', value: e},
            hint: 'Write $\\sqrt{x}$ as $x^{\\frac{1}{2}}$, differentiate, and evaluate the gradient at the starting value of $x$.',
            solution: [`$\\dfrac{dy}{dx} = \\dfrac{1}{2\\sqrt{x}} = \\dfrac{1}{2 \\times ${sq}} = \\dfrac{1}{${2 * sq}}$ when $x = ${x0}$.`, `$\\delta y \\approx \\dfrac{1}{${2 * sq}} \\times ${n6(h)} = ${n6(e)}$`]
          };
        }
        const k = r.int(1, 3), n = r.pick([2, 3]), x0 = r.int(2, 8), h = r.pick([0.01, 0.02, 0.05, 0.1]);
        const grad = k * n * x0 ** (n - 1), ans = roundTo(grad * h, 6);
        const y = tex.term(k, 'x', n, true);
        return {
          level: 2, calc: false,
          prompt: `Use differentiation to estimate the increase in $y = ${y}$ when $x$ increases from $${x0}$ to $${n6(x0 + h)}$.`,
          answer: {type: 'number', value: ans},
          hint: 'The change in $y$ is about the gradient at the starting value of $x$, multiplied by the change in $x$.',
          solution: [`$\\dfrac{dy}{dx} = ${tex.term(k * n, 'x', n - 1, true)}$, which is $${tex.num(grad)}$ when $x = ${x0}$.`, `$\\delta y \\approx ${tex.num(grad)} \\times ${n6(h)} = ${n6(ans)}$`]
        };
      }
    },
    {
      // Connected rates: cube volume, square area or circle area
      id: 'g-rates', level: 2,
      make(r) {
        const which = r.int(0, 2);
        if (which === 0) {
          const x = r.int(2, 8), k = r.pick([0.2, 0.4, 0.5, 1, 2, 3]), ans = roundTo(3 * x * x * k, 6);
          return {
            level: 2, calc: false,
            prompt: `The edge of a cube is increasing at $${n6(k)}$ cm/s. Find the rate of increase of the volume when the edge is $${x}$ cm.`,
            answer: {type: 'number', value: ans, unit: 'cm³/s'},
            hint: 'Write the volume in terms of the edge $x$, differentiate, and multiply by $\\frac{dx}{dt}$.',
            solution: ['$V = x^3$, so $\\dfrac{dV}{dx} = 3x^2$.', `$\\dfrac{dV}{dt} = 3x^2 \\times \\dfrac{dx}{dt} = 3(${x})^2 \\times ${n6(k)}$`, `$= ${tex.num(3 * x * x)} \\times ${n6(k)} = ${n6(ans)}$ cm³/s.`]
          };
        }
        if (which === 1) {
          const x = r.int(2, 12), k = r.pick([0.2, 0.5, 1, 2, 3]), ans = roundTo(2 * x * k, 6);
          return {
            level: 2, calc: false,
            prompt: `The side of a square is increasing at $${n6(k)}$ cm/s. Find the rate at which its area is increasing when the side is $${x}$ cm.`,
            answer: {type: 'number', value: ans, unit: 'cm²/s'},
            hint: 'Write the area in terms of the side $x$, differentiate, and multiply by $\\frac{dx}{dt}$.',
            solution: ['$A = x^2$, so $\\dfrac{dA}{dx} = 2x$.', `$\\dfrac{dA}{dt} = 2x \\times \\dfrac{dx}{dt} = 2(${x}) \\times ${n6(k)} = ${n6(ans)}$ cm²/s.`]
          };
        }
        const rad = r.int(2, 9), k = r.pick([0.5, 1, 2, 3]), ans = 2 * Math.PI * rad * k;
        return {
          level: 2, calc: true,
          prompt: `A circular ripple spreads so that its radius increases at $${n6(k)}$ cm/s. Find the rate of increase of its area when the radius is $${rad}$ cm. Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: ans, sf: 3, unit: 'cm²/s'},
          hint: 'Use $A = \\pi r^2$, differentiate with respect to $r$, and multiply by $\\frac{dr}{dt}$.',
          solution: ['$A = \\pi r^2$, so $\\dfrac{dA}{dr} = 2\\pi r$.', `$\\dfrac{dA}{dt} = 2\\pi r \\times \\dfrac{dr}{dt} = 2\\pi(${rad})(${n6(k)}) = ${n6(2 * rad * k)}\\pi$`, `$= ${Number(ans.toPrecision(3))}$ cm²/s (3 s.f.).`]
        };
      }
    },
    {
      // Total distance for a cubic displacement with two turning points
      id: 'g-distance', level: 3,
      make(r) {
        const m = r.pick([1, 2]), p = r.int(1, 3), q = p + (m === 1 ? 2 * r.int(1, 2) : r.int(1, 3)), T = q + r.int(1, 2);
        const S = t => m * (t ** 3 - 1.5 * (p + q) * t * t + 3 * p * q * t);
        const sp = S(p), sq = S(q), sT = S(T);
        const d1 = Math.abs(sp), d2 = Math.abs(sq - sp), d3 = Math.abs(sT - sq), tot = d1 + d2 + d3;
        const s = tex.poly([m, -1.5 * m * (p + q), 3 * m * p * q, 0], 't');
        return {
          level: 3, calc: false,
          prompt: `A particle moves on a straight line so that its displacement from $O$ is $s = ${s}$ metres after $t$ seconds, for $0 \\le t \\le ${T}$. Find the total distance the particle travels in these $${T}$ seconds.`,
          answer: {type: 'number', value: tot, unit: 'm'},
          hint: 'Find when the particle is at rest. Then work out $s$ at $t = 0$, at those times and at the end, and add the sizes of the changes.',
          solution: [`$v = ${tex.poly([3 * m, -3 * m * (p + q), 3 * m * p * q], 't')} = ${3 * m}(t - ${p})(t - ${q})$, so it turns at $t = ${p}$ and $t = ${q}$.`,
            `$s(0) = 0$, $s(${p}) = ${tex.num(sp)}$, $s(${q}) = ${tex.num(sq)}$, $s(${T}) = ${tex.num(sT)}$.`,
            `Distances: $|${tex.num(sp)} - 0| = ${d1}$, $|${tex.num(sq)} - ${par(sp)}| = ${d2}$, $|${tex.num(sT)} - ${par(sq)}| = ${d3}$.`,
            `Total $= ${d1} + ${d2} + ${d3} = ${tot}$ m.`]
        };
      }
    },
    {
      // Related rates for a sphere: volume or surface area rate, or the radius rate from the volume rate
      id: 'g-sphere', level: 3,
      make(r) {
        const rad = r.pick([2, 3, 4, 5, 6, 10]), v = r.int(0, 2);
        const sf3 = x => Number(x.toPrecision(3));
        if (v === 0) {
          const k = r.pick([0.1, 0.2, 0.5, 1, 2]), ans = 4 * Math.PI * rad * rad * k;
          return {
            level: 3, calc: true,
            prompt: `The radius of a sphere is increasing at $${n6(k)}$ cm/s. Find the rate of increase of its volume when the radius is $${rad}$ cm. Give your answer correct to 3 significant figures. The volume of a sphere is $V = \\frac{4}{3}\\pi r^3$.`,
            answer: {type: 'number', value: ans, sf: 3, unit: 'cm³/s'},
            hint: 'Differentiate $V$ with respect to $r$, then multiply by $\\frac{dr}{dt}$.',
            solution: ['$\\dfrac{dV}{dr} = 4\\pi r^2$.', `$\\dfrac{dV}{dt} = 4\\pi r^2 \\times \\dfrac{dr}{dt} = 4\\pi(${rad})^2 \\times ${n6(k)} = ${n6(4 * rad * rad * k)}\\pi$`, `$= ${sf3(ans)}$ cm³/s (3 s.f.).`]
          };
        }
        if (v === 1) {
          const k = r.pick([0.1, 0.2, 0.5, 1, 2]), ans = 8 * Math.PI * rad * k;
          return {
            level: 3, calc: true,
            prompt: `The radius of a sphere is increasing at $${n6(k)}$ cm/s. Find the rate of increase of its surface area when the radius is $${rad}$ cm. Give your answer correct to 3 significant figures. The surface area of a sphere is $S = 4\\pi r^2$.`,
            answer: {type: 'number', value: ans, sf: 3, unit: 'cm²/s'},
            hint: 'Differentiate $S$ with respect to $r$, then multiply by $\\frac{dr}{dt}$.',
            solution: ['$\\dfrac{dS}{dr} = 8\\pi r$.', `$\\dfrac{dS}{dt} = 8\\pi r \\times \\dfrac{dr}{dt} = 8\\pi(${rad}) \\times ${n6(k)} = ${n6(8 * rad * k)}\\pi$`, `$= ${sf3(ans)}$ cm²/s (3 s.f.).`]
          };
        }
        const K = r.pick([50, 80, 100, 200]), ans = K / (4 * Math.PI * rad * rad);
        return {
          level: 3, calc: true,
          prompt: `Gas is pumped into a spherical balloon so that its volume increases at $${K}$ cm³/s. Find the rate at which the radius is increasing when the radius is $${rad}$ cm. Give your answer correct to 3 significant figures. The volume of a sphere is $V = \\frac{4}{3}\\pi r^3$.`,
          answer: {type: 'number', value: ans, sf: 3, unit: 'cm/s'},
          hint: 'Use $\\frac{dV}{dt} = \\frac{dV}{dr} \\times \\frac{dr}{dt}$ and rearrange for $\\frac{dr}{dt}$.',
          solution: ['$\\dfrac{dV}{dr} = 4\\pi r^2$.', `$${K} = 4\\pi(${rad})^2 \\times \\dfrac{dr}{dt} = ${4 * rad * rad}\\pi \\times \\dfrac{dr}{dt}$`, `$\\dfrac{dr}{dt} = \\dfrac{${K}}{${4 * rad * rad}\\pi} = ${sf3(ans)}$ cm/s (3 s.f.).`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Velocity and acceleration',
        layout: 'split',
        figure: {view: [-0.5, 4.7, -1, 5.5], axes: true, grid: true, ticks: 1, axisLabels: ['t', 's']},
        beats: [
          {say: 'A particle moves along a straight line. This graph shows its displacement s, its position, against time t.',
            do: [{title: 'Motion on a line'}, {draw: {fn: 'x^3-6x^2+9x', domain: [0, 4.3], id: 'curve', color: 'blue'}}, {math: 's = t^3 - 6t^2 + 9t', id: 's'}]},
          {say: 'Where the graph climbs steeply, the particle moves fast. So velocity is the gradient: the derivative of s.',
            do: [{math: 'v = \\dfrac{ds}{dt}', id: 'v'}]},
          {say: 'Differentiate each term: three t squared, minus twelve t, plus nine.',
            do: [{math: 'v = 3t^2 - 12t + 9', id: 'v2'}]},
          {say: 'The gradient is zero at t equals one and t equals three. There the particle is at rest, and turns round.',
            do: [{draw: [{point: [1, 4], color: 'yellow', label: '$t = 1$', anchor: 'n'}, {point: [3, 0], color: 'yellow', label: '$t = 3$', anchor: 'n'}]}]},
          {say: 'Differentiate again for acceleration, how quickly the velocity changes: six t minus twelve.',
            do: [{math: 'a = \\dfrac{dv}{dt} = 6t - 12', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Going backwards',
        layout: 'board',
        beats: [
          {say: 'So we differentiate to go from displacement to velocity to acceleration.',
            do: [{title: 'Differentiate and integrate'}, {math: '\\text{differentiate:}\\quad s \\to v \\to a', id: 'd'}]},
          {say: 'To go backwards, integrate. But every integration adds a constant, so you need a starting condition to find it.',
            do: [{math: '\\text{integrate:}\\quad a \\to v \\to s \\quad(+C)', id: 'i'}]},
          {say: 'Suppose acceleration is six t. At the start, velocity is two and displacement is one.',
            do: [{clear: 'board'}, {math: 'a = 6t', id: 'a'}, {text: 'When $t = 0$: $v = 2$ and $s = 1$'}]},
          {say: 'Integrate once: three t squared, plus C. Velocity is two when t is zero, so C is two.',
            do: [{math: 'v = 3t^2 + C', id: 'v1'}, {math: 'v = 3t^2 + 2', id: 'v2'}]},
          {say: 'Integrate again: t cubed, plus two t, plus D. Displacement is one at the start, so D is one.',
            do: [{math: 's = t^3 + 2t + D', id: 's1'}, {math: 's = t^3 + 2t + 1', id: 's2'}, {box: 's2'}]}
        ]
      },
      {
        chapter: 'Velocity–time graphs',
        layout: 'split',
        figure: {view: [-0.5, 3.6, -9, 5.5], axes: true, grid: true, ticks: [1, 2], axisLabels: ['t', 'v']},
        beats: [
          {say: 'Now a velocity time graph. The velocity is four t minus eight, for the first three seconds.',
            do: [{title: 'Displacement and distance'}, {draw: {fn: '4x-8', domain: [0, 3], id: 'L', color: 'blue'}}, {math: 'v = 4t - 8', id: 'v'}]},
          {say: 'It crosses zero at t equals two. Before that the velocity is negative: moving backwards. After, forwards.',
            do: [{draw: {point: [2, 0], color: 'yellow', label: '$t = 2$', anchor: 'se'}}]},
          {say: 'Area under the graph is change in displacement. This triangle below the axis has area eight: eight metres backwards.',
            do: [{draw: {poly: [[0, 0], [2, 0], [0, -8]], id: 'A1', color: 'pink', fill: true, label: '$-8$'}}]},
          {say: 'The triangle above the axis has area two: two metres forwards.',
            do: [{draw: {poly: [[2, 0], [3, 0], [3, 4]], id: 'A2', color: 'green', fill: true, label: '$+2$'}}]},
          {say: 'Displacement adds the signs: minus eight, plus two, is minus six metres.',
            do: [{math: '\\text{Displacement: } -8 + 2 = -6 \\text{ m}', id: 'd'}]},
          {say: 'Distance travelled ignores direction, so add the sizes: eight plus two is ten metres.',
            do: [{math: '\\text{Distance: } 8 + 2 = 10 \\text{ m}', id: 'dist'}, {box: 'dist'}]}
        ]
      },
      {
        chapter: 'Total distance',
        layout: 'split',
        figure: {view: [-0.5, 4.7, -1, 5.5], axes: true, grid: true, ticks: 1, axisLabels: ['t', 's']},
        beats: [
          {say: 'Back to our curve, for the first four seconds. How far does the particle travel altogether?',
            do: [{title: 'Total distance'}, {draw: {fn: 'x^3-6x^2+9x', domain: [0, 4], id: 'curve', color: 'blue'}}, {math: 's = t^3 - 6t^2 + 9t', id: 's'}]},
          {say: 'First find where it turns round. Velocity is zero when three, t minus one, times t minus three, is zero.',
            do: [{math: '3(t - 1)(t - 3) = 0', id: 'v0'}, {math: 't = 1 \\text{ or } t = 3', id: 't'}]},
          {say: 'Now work out s at the start, at each turn, and at the end.',
            do: [{draw: [{point: [0, 0], color: 'pink'}, {point: [1, 4], color: 'pink'}, {point: [3, 0], color: 'pink'}, {point: [4, 4], color: 'pink'}]},
              {math: '\\begin{array}{c|cccc} t & 0 & 1 & 3 & 4 \\\\ \\hline s & 0 & 4 & 0 & 4 \\end{array}', id: 'tab'}]},
          {say: 'Out four, back four, out four again. Add the sizes: twelve metres.',
            do: [{math: '4 + 4 + 4 = 12 \\text{ m}', id: 'tot'}, {box: 'tot'}]},
          {say: 'It finishes only four metres from the start, but it has travelled twelve.',
            do: [{text: 'Displacement $4$ m, but distance $12$ m.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Small changes',
        layout: 'split',
        figure: {view: [4, 6.6, 18, 38], axes: true, grid: true, ticks: [1, 5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Sometimes x changes by a tiny amount, and we want the change in y. Take y equals x squared, at x equals five.',
            do: [{title: 'Small changes'}, {draw: [{fn: 'x^2', domain: [4, 6.6], id: 'curve', color: 'blue'}, {point: [5, 25], color: 'yellow'}]}, {math: 'y = x^2', id: 'y'}]},
          {say: 'Close to the point, the curve and its tangent almost coincide. So we can use the gradient.',
            do: [{draw: {fn: '10x-25', domain: [4.2, 6.2], id: 'tan', color: 'yellow', dashed: true}}]},
          {say: 'Step along by a small amount, delta x. The tangent rises by the gradient times delta x.',
            do: [{draw: [{seg: [[5, 25], [5.4, 25]], color: 'green', dashed: true, label: '$\\delta x$', anchor: 's'}, {seg: [[5.4, 25], [5.4, 29]], color: 'pink', dashed: true, label: '$\\delta y$', anchor: 'e'}]}]},
          {say: 'That gives the rule: delta y is approximately dy by dx, times delta x.',
            do: [{math: '\\delta y \\approx \\dfrac{dy}{dx}\\,\\delta x', id: 'rule'}, {box: 'rule'}]},
          {say: 'Example: x goes from five to five point oh two. The gradient, two x, is ten, so y rises by about point two.',
            do: [{math: '\\dfrac{dy}{dx} = 2x = 10', id: 'g'}, {math: '\\delta y \\approx 10 \\times 0.02 = 0.2', id: 'e'}]}
        ]
      },
      {
        chapter: 'Connected rates',
        layout: 'split',
        figure: {view: [-5.5, 5.5, -5.2, 5.2], equal: true},
        beats: [
          {say: 'Now rates over time. A ripple spreads out, and its radius grows at three centimetres per second.',
            do: [{title: 'Connected rates'}, {draw: {circle: [[0, 0], 2], id: 'c', color: 'blue'}}, {math: '\\dfrac{dr}{dt} = 3', id: 'dr'}]},
          {say: 'How fast is the area growing when the radius is four? The area is pi r squared.',
            do: [{animate: {id: 'c', to: {r: 4}, dur: 1.5}}, {draw: {seg: [[0, 0], [4, 0]], color: 'yellow', label: '$r$', anchor: 's'}, at: 1.8}, {math: 'A = \\pi r^2', id: 'A'}]},
          {say: 'The chain rule links the rates. dA by dt equals dA by dr, times dr by dt.',
            do: [{math: '\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\times \\dfrac{dr}{dt}', id: 'ch'}]},
          {say: 'dA by dr is two pi r. Put in r equals four, and dr by dt equals three.',
            do: [{math: '= 2\\pi(4)(3)', id: 'sub'}]},
          {say: 'So the area grows at twenty four pi square centimetres per second: about seventy five point four.',
            do: [{math: '= 24\\pi \\approx 75.4 \\text{ cm}^2/\\text{s}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Your turn and exam style',
        layout: 'board',
        beats: [
          {say: 'Your turn. A cube has an edge growing at two centimetres per second. How fast is its volume growing when the edge is three?',
            do: [{title: 'Try this'}, {math: 'V = x^3, \\quad \\dfrac{dx}{dt} = 2', id: 'q'}, {try: 'Find $\\dfrac{dV}{dt}$ when $x = 3$.', seconds: 10}]},
          {say: 'dV by dx is three x squared, which is twenty seven. Times two gives fifty four cubic centimetres per second.',
            do: [{answer: '$\\dfrac{dV}{dt} = 3(3)^2 \\times 2 = 54$ cm³/s'}]},
          {say: 'Exam style. Gas fills a spherical balloon at one hundred cubic centimetres per second. How fast does the radius grow when r is five?',
            do: [{clear: 'board'}, {math: 'V = \\tfrac{4}{3}\\pi r^3, \\quad \\dfrac{dV}{dt} = 100', id: 'e'}]},
          {say: 'dV by dr is four pi r squared. The chain rule says dV by dt is that, times dr by dt.',
            do: [{math: '\\dfrac{dV}{dr} = 4\\pi r^2', id: 'c1'}, {math: '\\dfrac{dV}{dt} = \\dfrac{dV}{dr} \\times \\dfrac{dr}{dt}', id: 'c'}]},
          {say: 'Substitute r equals five. One hundred equals one hundred pi, times dr by dt.',
            do: [{math: '100 = 100\\pi \\times \\dfrac{dr}{dt}', id: 's'}]},
          {say: 'So dr by dt is one over pi: about point three one eight centimetres per second.',
            do: [{math: '\\dfrac{dr}{dt} = \\dfrac{1}{\\pi} \\approx 0.318 \\text{ cm/s}', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Common slip and recap',
        layout: 'board',
        beats: [
          {say: 'A common slip: stopping at dA by dr. That is area per centimetre, not area per second.',
            do: [{title: 'Common slips and recap'}, {math: '\\dfrac{dA}{dt} = 2\\pi r = 8\\pi', id: 'w'}, {strike: 'w'}, {text: 'Wrong: where is $\\frac{dr}{dt}$?', tone: 'warn'}]},
          {say: 'Always multiply by the rate of the other quantity. Here that gives twenty four pi.',
            do: [{math: '\\dfrac{dA}{dt} = 2\\pi r \\times \\dfrac{dr}{dt} = 24\\pi', id: 'r'}]},
          {say: 'The other trap is distance. Always split the journey where the velocity is zero.',
            do: [{text: 'Distance: split at $v = 0$, then add the sizes.', tone: 'warn'}]},
          {say: 'To recap: differentiate for velocity and acceleration, integrate with a constant to go back, and use the chain rule for rates.',
            do: [{clear: 'board'}, {text: '**Recap**', tone: 'good'}, {list: ['Differentiate: $s \\to v \\to a$; integrate with $+C$', 'Distance: split where $v = 0$', 'Small change: $\\delta y \\approx \\frac{dy}{dx}\\delta x$', 'Rates: $\\frac{dy}{dt} = \\frac{dy}{dx} \\times \\frac{dx}{dt}$']}]}
        ]
      }
    ]
  }
};
