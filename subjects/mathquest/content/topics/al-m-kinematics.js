// Motion in a straight line (9709 P4 4.2): scalars vs signed vectors in 1D; s–t and v–t graphs (gradients, areas);
// suvat incl. vertical motion (g = 10) and two particles; variable acceleration with P1 calculus.
// Forces and F = ma are left to al-m-newton.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const MS = 'm s⁻¹', MS2 = 'm s⁻²';
const G10 = 'Take $g = 10$ m s⁻².';
const num = x => tex.num(roundTo(x, 6));
/** A coefficient in front of a letter: 1 → '', −1 → '-', 0.5 → '0.5'. */
const co = c => (c === 1 ? '' : c === -1 ? '-' : num(c));
/** A polynomial in t for TeX, highest power first: [3, -18, 24] → 3t^{2}-18t+24. */
const pt = cs => tex.poly(cs.map(c => roundTo(c, 6)), 't');
/** Evaluate a polynomial [c_n … c_0] at t. */
const evalP = (cs, t) => roundTo(cs.reduce((acc, c) => acc * t + c, 0), 9);
/** "3(2)^2 - 10(2) + 4": the coefficients [c_n … c_0] substituted at t = T, zero terms dropped. */
function subst(cs, T) {
  const n = cs.length - 1;
  let out = '';
  cs.forEach((c, i) => {
    if (c === 0) return;
    const p = n - i, mag = Math.abs(c);
    const body = p === 0 ? num(mag) : `${mag === 1 ? '' : num(mag)}(${num(T)})${p > 1 ? `^${p}` : ''}`;
    out += out === '' ? `${c < 0 ? '-' : ''}${body}` : ` ${c < 0 ? '-' : '+'} ${body}`;
  });
  return out || '0';
}
/** Axes for a motion graph: time across, v (or s) up. */
const motion = (view, ticks, items, y = 'v') => ({view, axes: true, grid: true, ticks, axisLabels: ['t', y], items});

export default {
  id: 'al-m-kinematics',
  title: 'Motion in a straight line',
  unit: 'al-mechanics',
  tier: 'mechanics',
  requires: [],
  syllabus: {'9709': ['4.2']},
  summary: 'Use signed displacement, velocity and acceleration, read motion graphs, apply the constant-acceleration equations, and use calculus when the acceleration varies.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Stopping distances, lifts and the flight of a ball all come from the same few ideas. Once you can move between a motion’s graph, its equations and its calculus, most kinematics questions are a matter of choosing the right tool.',
    sections: [
      {
        title: 'Displacement, velocity and acceleration',
        body: [
          'In a straight line there are only two directions, so choose one as **positive** before you use any numbers. **Displacement** $s$ is position measured from a fixed point $O$, **velocity** $v$ is the rate of change of displacement, and **acceleration** $a$ is the rate of change of velocity. All three are vectors: in one dimension, the sign gives the direction.',
          '**Distance** and **speed** are scalars: they have size but no direction, so they are never negative. A velocity of $-4$ m s⁻¹ is a speed of $4$ m s⁻¹ in the negative direction. A particle that goes $5$ m forwards and $3$ m back has displacement $+2$ m but has travelled $8$ m.',
          'When the acceleration points against the velocity, the particle slows down: a **deceleration**. "Decelerates at $2$ m s⁻²" means $a = -2$ in the direction of motion.'
        ],
        tip: 'Start your working with "taking upwards as positive" (or similar). It tells the examiner what your signs mean.'
      },
      {
        title: 'Motion graphs',
        body: [
          'On a **displacement–time graph** the gradient is the velocity: steep means fast, flat means at rest, and a downward slope means moving in the negative direction.',
          'On a **velocity–time graph** the gradient is the acceleration, and the area between the graph and the time axis is the displacement. Area below the axis is negative displacement: the particle is moving backwards.',
          'For the **distance** travelled, add the sizes of all the areas, above and below the axis. A straight-line $v$–$t$ graph means constant acceleration, so the areas are triangles, rectangles and trapezia.'
        ],
        formula: '\\text{gradient of } v\\text{–}t = a, \\qquad \\text{area under } v\\text{–}t = s',
        tip: 'Sketch the velocity–time graph for any journey with several stages, even when it is not asked for.'
      },
      {
        title: 'Constant acceleration: the $suvat$ equations',
        body: [
          'When $a$ is constant, the $v$–$t$ graph is a straight line from $u$ (the initial velocity) to $v$ (the final velocity) over a time $t$. Its gradient is $a = \\dfrac{v - u}{t}$, so $v = u + at$. The area under it is a trapezium, so $s = \\tfrac{1}{2}(u + v)t$.',
          'Combining them gives $s = ut + \\tfrac{1}{2}at^2$ and $v^2 = u^2 + 2as$. Each equation leaves out one of $s, u, v, a, t$: list what you know, then pick the equation without the one you neither know nor want.',
          'An object moving freely up or down near the Earth’s surface has acceleration $g = 10$ m s⁻² downwards. With upwards as positive, $a = -10$, and at the highest point $v = 0$.',
          'For two particles, use one origin, one positive direction and one clock for both. They meet when their displacements are equal.'
        ],
        formula: 'v = u + at \\qquad s = ut + \\tfrac{1}{2}at^2 \\qquad v^2 = u^2 + 2as \\qquad s = \\tfrac{1}{2}(u + v)t',
        tip: 'These equations are only true when the acceleration is constant. If $a$ depends on $t$, use calculus instead.'
      },
      {
        title: 'Variable acceleration: calculus',
        body: [
          'When $s$ or $v$ is given as a function of $t$, differentiate to move down the chain: $v = \\dfrac{\\mathrm{d}s}{\\mathrm{d}t}$ and $a = \\dfrac{\\mathrm{d}v}{\\mathrm{d}t}$.',
          'To move back up, integrate: $v = \\int a \\, \\mathrm{d}t$ and $s = \\int v \\, \\mathrm{d}t$. Find each constant from a starting value: "starts from rest" means $v = 0$ when $t = 0$; "starts at $O$" means $s = 0$ when $t = 0$.',
          'The definite integral $\\displaystyle\\int_{t_1}^{t_2} v \\, \\mathrm{d}t$ is the area under the $v$–$t$ graph: the displacement between those times. For the distance, first find where $v = 0$, split the integral there, and add the sizes of the parts.'
        ],
        tip: '"Momentarily at rest" means $v = 0$; "maximum velocity" means $a = 0$. Turn the words into an equation before you start.'
      }
    ],
    keyFacts: [
      {label: 'Constant acceleration (no $s$)', tex: 'v = u + at'},
      {label: 'Constant acceleration (no $v$)', tex: 's = ut + \\tfrac{1}{2}at^2'},
      {label: 'Constant acceleration (no $t$)', tex: 'v^2 = u^2 + 2as'},
      {label: 'Constant acceleration (no $a$)', tex: 's = \\tfrac{1}{2}(u + v)t'},
      {label: 'Variable acceleration: differentiate with respect to time', tex: 'v = \\dfrac{\\mathrm{d}s}{\\mathrm{d}t}, \\quad a = \\dfrac{\\mathrm{d}v}{\\mathrm{d}t}'},
      {label: 'Displacement = area under the velocity–time graph', tex: 's = \\displaystyle\\int v \\, \\mathrm{d}t'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Choosing a constant-acceleration equation',
      level: 1,
      question: 'A train travelling at $4$ m s⁻¹ accelerates uniformly to $16$ m s⁻¹ in $6$ s. Find (a) its acceleration, (b) the distance it travels in this time.',
      steps: [
        {text: 'Take the direction of motion as positive and list what you know.', tex:'u = 4,\\quad v = 16,\\quad t = 6,\\quad a = ?,\\quad s = ?'},
        {text: 'For $a$, use the equation linking $u$, $v$, $t$ and $a$: the one that leaves out $s$.', tex: 'v = u + at:\\quad 16 = 4 + 6a \\;\\Rightarrow\\; a = 2\\text{ m s}^{-2}'},
        {text: 'For $s$, use $s = \\tfrac{1}{2}(u + v)t$: it uses only given values, so a slip in (a) cannot spread.', tex:'s = \\tfrac{1}{2}(4 + 16) \\times 6 = 60\\text{ m}'},
        {text: 'Check with a different equation: it should give the same distance.', tex: 's = ut + \\tfrac{1}{2}at^2 = 24 + 36 = 60 \\quad\\checkmark'}
      ],
      answer: '(a) $2$ m s⁻² (b) $60$ m'
    },
    {
      title: 'Moving under gravity',
      level: 2,
      question: 'A ball is thrown vertically upwards from ground level with speed $20$ m s⁻¹. Find (a) the greatest height it reaches, (b) the time it takes to land. Take $g = 10$ m s⁻².',
      steps: [
        {text: 'Take upwards as positive. Gravity pulls downwards, so the acceleration is negative.', tex:'u = 20,\\quad a = -10'},
        {text: 'At the greatest height the ball is momentarily at rest, so $v = 0$. Time is not involved, so use the equation without $t$.', tex: '0 = 20^2 + 2(-10)s = 400 - 20s \\;\\Rightarrow\\; s = 20\\text{ m}'},
        {text: 'It lands back where it started, so its displacement is then $s = 0$. Use the equation that leaves out $v$.', tex: '0 = 20t - 5t^2 = 5t(4 - t)'},
        {text: '$t = 0$ is the moment it was thrown, so the other root is the landing time.', tex: 't = 4\\text{ s}'},
        {text: 'Sense check: $v = 0$ at $t = 2$, so the flight is symmetrical: $2$ s up, $2$ s down.'}
      ],
      answer: '(a) $20$ m (b) $4$ s'
    },
    {
      title: 'Exam-style: velocity as a function of time',
      level: 3,
      question: 'A particle $P$ moves in a straight line, starting from a point $O$. Its velocity $t$ s after leaving $O$ is $v$ m s⁻¹, where $v = t^2 - 6t + 8$. (a) Find the times when $P$ is momentarily at rest. (b) Find the acceleration of $P$ at each of these times. (c) Find the total distance travelled by $P$ in the first $4$ seconds.',
      steps: [
        {text: '"Momentarily at rest" means $v = 0$. Factorise the quadratic.', tex: 't^2 - 6t + 8 = (t - 2)(t - 4) = 0 \\;\\Rightarrow\\; t = 2 \\text{ or } t = 4'},
        {text: 'Acceleration is the rate of change of velocity, so differentiate $v$.', tex: 'a = \\dfrac{\\mathrm{d}v}{\\mathrm{d}t} = 2t - 6:\\quad a(2) = -2,\\quad a(4) = 2'},
        {text: 'The acceleration is not constant, so the $suvat$ equations do not apply: integrate $v$ instead. $P$ starts at $O$, so $s = 0$ when $t = 0$ and the constant is $0$.', tex: 's = \\tfrac{1}{3}t^3 - 3t^2 + 8t'},
        {text: '$v$ changes sign at $t = 2$, so $P$ turns round there. Find the displacement at each turning time.', tex: 's(2) = \\tfrac{8}{3} - 12 + 16 = \\tfrac{20}{3},\\quad s(4) = \\tfrac{64}{3} - 48 + 32 = \\tfrac{16}{3}'},
        {text: 'Distance adds the forward part and the backward part.', tex: '\\tfrac{20}{3} + \\left(\\tfrac{20}{3} - \\tfrac{16}{3}\\right) = \\tfrac{24}{3} = 8\\text{ m}'},
        {text: 'Sense check: integrating straight from $0$ to $4$ gives $\\tfrac{16}{3}$ m, the displacement. The distance is bigger, because $P$ came back.'}
      ],
      answer: '(a) $t = 2$ and $t = 4$ (b) $-2$ m s⁻² and $2$ m s⁻² (c) $8$ m'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Using a constant-acceleration equation when the acceleration varies: for $v = 3t^2$, writing $s = \\tfrac{1}{2}(0 + 12) \\times 2 = 12$ m for the first $2$ s.',
      right: 'Integrate: $s = \\displaystyle\\int_0^2 3t^2 \\, \\mathrm{d}t = \\Big[t^3\\Big]_0^2 = 8$ m.',
      why: 'The $suvat$ equations come from a straight-line velocity–time graph. Here $a = 6t$ changes, so the graph curves below the straight line and the trapezium is too big. If $a$ depends on $t$, use calculus.'
    },
    {
      wrong: 'Taking $a = +10$ for a ball thrown upwards at $15$ m s⁻¹: $v = 15 + 10 \\times 2 = 35$ m s⁻¹ after $2$ s.',
      right: 'With upwards positive, $a = -10$: $v = 15 - 20 = -5$, so the ball is falling at $5$ m s⁻¹.',
      why: 'Gravity always pulls downwards. If up is positive, the acceleration is negative, and a ball moving upwards must slow down, not speed up.'
    },
    {
      wrong: 'Giving the displacement as the distance when the particle turns round: for $v = 6 - 2t$, $0 \\le t \\le 5$, writing distance $= \\displaystyle\\int_0^5 (6 - 2t) \\, \\mathrm{d}t = 30 - 25 = 5$ m.',
      right: 'The particle turns round at $t = 3$, where $v = 0$. Distance $= 9 + 4 = 13$ m; the displacement is $5$ m.',
      why: 'Area below the time axis is negative displacement, so it cancels some of the forward motion. For distance, split the motion wherever $v = 0$ and add the sizes.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'A cyclist accelerates uniformly from $3$ m s⁻¹ to $11$ m s⁻¹ in $4$ s. Find the acceleration of the cyclist.',
      answer: {type: 'number', value: 2, unit: MS2},
      hint: 'You know $u$, $v$ and $t$. Use the equation that links them with $a$.',
      solution: ['$u = 3$, $v = 11$, $t = 4$: use $v = u + at$.', '$11 = 3 + 4a$, so $4a = 8$.', '$a = 2$ m s⁻²']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A car travelling at $20$ m s⁻¹ brakes with constant deceleration $2.5$ m s⁻² until it stops. Find the distance it travels while braking.',
      answer: {type: 'number', value: 80, unit: 'm'},
      hint: 'A deceleration means $a$ is negative. The car stops, so $v = 0$. Time is not involved: use the equation without $t$.',
      solution: ['$u = 20$, $v = 0$, $a = -2.5$, $s = ?$', '$v^2 = u^2 + 2as$: $0 = 20^2 + 2(-2.5)s = 400 - 5s$', '$s = 80$ m']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A ball is thrown vertically upwards from the ground. It rises $5$ m and falls back to the ground. What are its displacement and the distance it travels?',
      answer: {type: 'mcq', choices: ['Displacement $0$ m, distance $10$ m', 'Displacement $10$ m, distance $10$ m', 'Displacement $0$ m, distance $5$ m', 'Displacement $5$ m, distance $10$ m'], correct: 0,
        why: {1: 'Distance adds every part of the path, but displacement is only the change in position. The ball ends where it started.',
          2: 'Distance counts the way down as well as the way up: $5 + 5 = 10$ m.',
          3: '$5$ m is the greatest height. Displacement compares the end with the start, and the ball is back where it began.'}},
      hint: 'Displacement compares where the ball ends with where it started. Distance adds up the whole path.',
      solution: ['The ball ends where it started, so its displacement is $0$ m.', 'It travels $5$ m up and $5$ m down: the distance is $10$ m.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The velocity–time graph shows a particle moving with constant acceleration for $6$ s. Its velocity increases from $2$ m s⁻¹ to $14$ m s⁻¹. Find its acceleration.',
      figure: motion([-0.8, 7, -1.5, 16], [1, 2], [{seg: [[0, 2], [6, 14]], color: 'blue'}]),
      answer: {type: 'number', value: 2, unit: MS2},
      hint: 'Acceleration is the gradient of a velocity–time graph: the rise divided by the run.',
      solution: ['Gradient $= \\dfrac{14 - 2}{6 - 0} = \\dfrac{12}{6}$', '$a = 2$ m s⁻²']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The velocity–time graph shows a particle whose velocity decreases uniformly from $9$ m s⁻¹ to $3$ m s⁻¹ in $6$ s. Find the distance it travels in this time.',
      figure: motion([-0.8, 7, -0.8, 11], [1, 1], [{poly: [[0, 0], [0, 9], [6, 3], [6, 0]], fill: true, color: 'green'}, {seg: [[0, 9], [6, 3]], color: 'blue'}]),
      answer: {type: 'number', value: 36, unit: 'm'},
      hint: 'The distance is the shaded area under the graph. What shape is it?',
      solution: ['The shaded area is a trapezium with parallel sides $9$ and $3$ and width $6$.', 'Area $= \\tfrac{1}{2}(9 + 3) \\times 6 = 36$', 'Distance $= 36$ m']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'A particle moves in a straight line. Its displacement from $O$ at time $t$ seconds is $s$ metres, where $s = 2t^3 - 5t^2 + 4t$. Find an expression for its velocity $v$ m s⁻¹ in terms of $t$.',
      answer: {type: 'expr', value: '6t^2-10t+4', vars: ['t']},
      hint: 'Velocity is the rate of change of displacement: differentiate $s$ with respect to $t$.',
      solution: ['$v = \\dfrac{\\mathrm{d}s}{\\mathrm{d}t}$: multiply by each power and reduce it by one.', '$v = 6t^2 - 10t + 4$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'A car starts from rest and accelerates uniformly to $12$ m s⁻¹ in $4$ s. It travels at this speed for $10$ s, then decelerates uniformly to rest in $6$ s. The velocity–time graph is shown. Find the total distance travelled.',
      figure: motion([-1.2, 21.5, -1.5, 15], [2, 2], [{poly: [[0, 0], [4, 12], [14, 12], [20, 0]], open: true, color: 'blue'}]),
      answer: {type: 'number', value: 180, unit: 'm'},
      hint: 'The distance is the area under the graph. The shape is a trapezium (or two triangles and a rectangle).',
      solution: ['The parallel sides are $10$ (the top) and $4 + 10 + 6 = 20$ (the bottom); the height is $12$.', 'Area $= \\tfrac{1}{2}(10 + 20) \\times 12 = 180$', 'Distance $= 180$ m']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The displacement–time graph shows a cyclist who rides $20$ m away from $O$ in $4$ s, stops for $2$ s, then rides back to $O$, arriving at $t = 10$. Taking the direction away from $O$ as positive, find the velocity of the cyclist for $6 < t < 10$.',
      figure: motion([-0.8, 11, -3, 24], [1, 4], [{poly: [[0, 0], [4, 20], [6, 20], [10, 0]], open: true, color: 'blue'}], 's'),
      answer: {type: 'number', value: -5, unit: MS},
      hint: 'Velocity is the gradient of a displacement–time graph. Which way does this part of the graph slope?',
      solution: ['Gradient $= \\dfrac{0 - 20}{10 - 6} = \\dfrac{-20}{4}$', '$v = -5$ m s⁻¹: the cyclist rides back towards $O$ at $5$ m s⁻¹.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: `A stone is thrown vertically upwards with speed $18$ m s⁻¹. What is its velocity $3$ s later? ${G10}`,
      answer: {type: 'mcq', choices: ['$12$ m s⁻¹ downwards', '$48$ m s⁻¹ upwards', '$12$ m s⁻¹ upwards', '$30$ m s⁻¹ downwards'], correct: 0,
        why: {1: 'Gravity pulls downwards, so with upwards positive $a = -10$, not $+10$. A stone moving up slows down.',
          2: '$18 - 30 = -12$: the minus sign means the stone is now moving downwards.',
          3: '$at = -30$ is only the change in velocity. Add it to the starting velocity: $18 + (-30)$.'}},
      hint: 'Take upwards as positive, so $a = -10$. What does a negative answer mean?',
      solution: ['$v = u + at = 18 + (-10)(3) = 18 - 30 = -12$', 'The minus sign means downwards: $12$ m s⁻¹ downwards.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'A particle moves in a straight line with velocity $v = 8 - 2t$ m s⁻¹ at time $t$ s, for $0 \\le t \\le 6$. Find the total distance it travels in this time.',
      answer: {type: 'number', value: 20, unit: 'm'},
      hint: 'Find when $v = 0$ first: the particle turns round there. Distance counts the areas on both sides of the time axis as positive.',
      solution: ['$v = 0$ when $t = 4$, so the particle turns round at $t = 4$.', 'For $0 \\le t \\le 4$: area $= \\tfrac{1}{2} \\times 4 \\times 8 = 16$ m forwards.',
        'For $4 \\le t \\le 6$: $v$ falls to $-4$, so area $= \\tfrac{1}{2} \\times 2 \\times 4 = 4$ m backwards.', 'Total distance $= 16 + 4 = 20$ m (the displacement is only $12$ m).']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'A particle starts from rest at $O$. Its velocity at time $t$ s is $v = 3t^2$ m s⁻¹. Find its displacement from $O$ when $t = 3$.',
      answer: {type: 'mcq', choices: ['$27$ m', '$40.5$ m', '$81$ m', '$13.5$ m'], correct: 0,
        why: {1: 'That is $\\tfrac{1}{2}(u + v)t$ with $v = 27$. It assumes constant acceleration, but here $a = 6t$ changes, so the graph is a curve, not a straight line.',
          2: '$v \\times t = 27 \\times 3$ assumes the velocity was $27$ m s⁻¹ the whole time. It was much smaller earlier.',
          3: 'The acceleration is $\\dfrac{\\mathrm{d}v}{\\mathrm{d}t} = 6t$, not a constant $3$, so $s = \\tfrac{1}{2}at^2$ does not apply.'}},
      hint: 'Is the acceleration constant? If not, integrate the velocity.',
      solution: ['The acceleration $\\dfrac{\\mathrm{d}v}{\\mathrm{d}t} = 6t$ is not constant, so integrate.', '$s = \\displaystyle\\int_0^3 3t^2 \\, \\mathrm{d}t = \\Big[t^3\\Big]_0^3 = 27$ m']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Particle $A$ passes through a point $O$ moving with constant speed $6$ m s⁻¹ towards particle $B$. At the same instant, $B$ starts from rest at a point $36$ m from $O$ and moves towards $A$ with constant acceleration $1.5$ m s⁻². Find the time taken for $A$ and $B$ to meet.',
      answer: {type: 'number', value: 4, unit: 's'},
      hint: 'Use one origin ($O$) and one positive direction for both particles. Write each displacement at time $t$ and set them equal.',
      solution: ['Take $O$ as the origin and the direction from $O$ towards $B$ as positive.', '$x_A = 6t$ and $x_B = 36 - \\tfrac{1}{2}(1.5)t^2 = 36 - 0.75t^2$',
        '$6t = 36 - 0.75t^2 \\;\\Rightarrow\\; t^2 + 8t - 48 = 0$', '$(t + 12)(t - 4) = 0$, and time is positive: $t = 4$ s']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A particle $P$ moves in a straight line, starting from a point $O$. Its velocity $t$ s after leaving $O$ is $v$ m s⁻¹, where $v = 3t^2 - 18t + 24$. Find the total distance travelled by $P$ in the first $5$ seconds.',
      answer: {type: 'number', value: 28, unit: 'm'},
      hint: 'Find when $v = 0$ first: $P$ changes direction at those times. Find the distance for each part separately.',
      solution: ['$v = 3(t - 2)(t - 4) = 0$ when $t = 2$ and $t = 4$.', '$s = t^3 - 9t^2 + 24t$ (no constant, since $s = 0$ when $t = 0$).',
        '$s(2) = 20$, $s(4) = 16$, $s(5) = 20$', 'Distance $= 20 + (20 - 16) + (20 - 16) = 28$ m']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'A car starts from rest and accelerates uniformly at $2$ m s⁻² for $5$ s. It then travels at constant speed for $T$ s, and finally decelerates uniformly at $1$ m s⁻² until it comes to rest. The total distance travelled is $675$ m. Find $T$.',
      answer: {type: 'number', value: 60, unit: 's'},
      hint: 'Sketch the velocity–time graph. Find the top speed and the braking time, then write the total area in terms of $T$.',
      solution: ['Top speed $= 0 + 2 \\times 5 = 10$ m s⁻¹, and braking takes $10 \\div 1 = 10$ s.', 'Areas: $\\tfrac{1}{2} \\times 5 \\times 10 = 25$, then $10T$, then $\\tfrac{1}{2} \\times 10 \\times 10 = 50$.',
        '$25 + 10T + 50 = 675 \\;\\Rightarrow\\; 10T = 600$', '$T = 60$']
    },
    {
      id: 'q17', level: 3, calc: true,
      prompt: `A stone is thrown vertically upwards with speed $8$ m s⁻¹ from a point $24$ m above the sea. Find the time taken for the stone to reach the sea, giving your answer correct to 3 significant figures. ${G10}`,
      answer: {type: 'number', value: (8 + Math.sqrt(544)) / 10, sf: 3, unit: 's'},
      hint: 'Take upwards as positive and measure from the point of projection. The sea is below the start, so the displacement is negative.',
      solution: ['$u = 8$, $a = -10$, $s = -24$: use $s = ut + \\tfrac{1}{2}at^2$.', '$-24 = 8t - 5t^2 \\;\\Rightarrow\\; 5t^2 - 8t - 24 = 0$',
        '$t = \\dfrac{8 + \\sqrt{64 + 480}}{10} = 3.132\\ldots$ (the other root is negative)', '$t = 3.13$ s (3 s.f.)']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // One constant-acceleration equation: three of u, v, a, t, s given, one asked for
      id: 'g-suvat', level: 1,
      make(r) {
        const who = r.pick(['A car', 'A cyclist', 'A train', 'A particle', 'A lorry', 'A motorbike']);
        const t = r.pick([2, 4, 5, 6, 8, 10]);
        const a = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]);
        const slow = r.chance(0.35);
        const v = slow ? r.int(1, 6) : null;
        const u = slow ? roundTo(v + a * t, 6) : r.int(0, 8);
        const vv = slow ? v : roundTo(u + a * t, 6);
        const A = slow ? -a : a, s = roundTo((u + vv) / 2 * t, 6);
        const kind = r.pick(['v', 's', 'a', 'suvt', 'v2', 'a2']);
        const verb = slow ? 'decelerates' : 'accelerates', sign = slow ? '-' : '+', u0 = u === 0 ? '' : `${num(u)} ${sign} `;
        const start = u === 0 ? `${who} starts from rest and ${verb}` : `${who} moving at $${num(u)}$ m s⁻¹ ${verb}`;
        const fromTo = `${slow ? 'slows down' : 'speeds up'} uniformly from ${u === 0 ? 'rest' : `$${num(u)}$ m s⁻¹`} to $${num(vv)}$ m s⁻¹`;
        const known = list => `$${list.join(',\\ ')}$`;
        const decHint = slow ? ' A deceleration means $a$ is negative.' : '';
        const decLine = slow ?[`The acceleration is $${num(A)}$ m s⁻², so the deceleration is $${num(a)}$ m s⁻².`] : [`$a = ${num(a)}$ m s⁻²`];
        const base = {level: 1, calc: false};
        if (kind === 'v') {
          return {...base,
            prompt: `${start} uniformly at $${num(a)}$ m s⁻² for $${t}$ s. Find its final speed.`,
            answer: {type: 'number', value: vv, unit: MS},
            hint: `You know $u$, $a$ and $t$, and want $v$: use the equation that leaves out $s$.${decHint}`,
            solution: [`${known([`u = ${num(u)}`, `a = ${num(A)}`, `t = ${t}`])}: use $v = u + at$.`, `$v = ${u0}${num(a)} \\times ${t}$`, `$v = ${num(vv)}$ m s⁻¹`]};
        }
        if (kind === 's') {
          return {...base,
            prompt: `${start} uniformly at $${num(a)}$ m s⁻² for $${t}$ s. Find the distance it travels in this time.`,
            answer: {type: 'number', value: s, unit: 'm'},
            hint: `You know $u$, $a$ and $t$, and want $s$: use the equation that leaves out $v$.${decHint}`,
            solution: [`${known([`u = ${num(u)}`, `a = ${num(A)}`, `t = ${t}`])}: use $s = ut + \\tfrac{1}{2}at^2$.`,
              u === 0 ? `$s = \\tfrac{1}{2} \\times ${num(a)} \\times ${t}^2$` : `$s = ${num(u)} \\times ${t} ${sign} \\tfrac{1}{2} \\times ${num(a)} \\times ${t}^2 = ${num(u * t)} ${sign} ${num(a * t * t / 2)}$`, `$s = ${num(s)}$ m`]};
        }
        if (kind === 'a') {
          return {...base,
            prompt: `${who} ${fromTo} in $${t}$ s. Find its ${slow ? 'deceleration' : 'acceleration'}.`,
            answer: {type: 'number', value: a, unit: MS2},
            hint: 'You know $u$, $v$ and $t$. Use $v = u + at$ and rearrange it for $a$.',
            solution: [`$v = u + at$: $${num(vv)} = ${u === 0 ? '' : `${num(u)} + `}${t}a$`, `$a = \\dfrac{${num(vv)}${u === 0 ? '' : ` - ${num(u)}`}}{${t}} = ${num(A)}$`, ...decLine]};
        }
        if (kind === 'suvt') {
          return {...base,
            prompt: `${who} ${fromTo} in $${t}$ s. Find the distance it travels in this time.`,
            answer: {type: 'number', value: s, unit: 'm'},
            hint: 'You know $u$, $v$ and $t$, and the acceleration is not needed. Use the equation that leaves out $a$.',
            solution: [`${known([`u = ${num(u)}`, `v = ${num(vv)}`, `t = ${t}`])}: use $s = \\tfrac{1}{2}(u + v)t$.`, `$s = \\tfrac{1}{2}(${num(u)} + ${num(vv)}) \\times ${t}$`, `$s = ${num(s)}$ m`]};
        }
        if (kind === 'v2') {
          return {...base,
            prompt: `${start} uniformly at $${num(a)}$ m s⁻² over a distance of $${num(s)}$ m. Find its final speed.`,
            answer: {type: 'number', value: vv, unit: MS},
            hint: `Time is neither given nor asked for, so use the equation that leaves out $t$.${decHint}`,
            solution: [`${known([`u = ${num(u)}`, `a = ${num(A)}`, `s = ${num(s)}`])}: use $v^2 = u^2 + 2as$.`,
              `$v^2 = ${u === 0 ? '' : `${num(u)}^2 ${sign} `}2 \\times ${num(a)} \\times ${num(s)} = ${num(vv * vv)}$`, `$v = \\sqrt{${num(vv * vv)}} = ${num(vv)}$ m s⁻¹`]};
        }
        return {...base,
          prompt: `${who} ${fromTo} over a distance of $${num(s)}$ m. Find its ${slow ? 'deceleration' : 'acceleration'}.`,
          answer: {type: 'number', value: a, unit: MS2},
          hint: 'Time is neither given nor asked for, so use the equation that leaves out $t$.',
          solution: [`$v^2 = u^2 + 2as$: $${num(vv)}^2 = ${u === 0 ? '' : `${num(u)}^2 + `}2a \\times ${num(s)}$`, `$${num(vv * vv)} = ${u === 0 ? '' : `${num(u * u)} + `}${num(2 * s)}a$`,
            `$a = \\dfrac{${num(vv * vv - u * u)}}{${num(2 * s)}} = ${num(A)}$`, ...decLine]};
      }
    },
    {
      // Differentiate a cubic displacement to find a velocity or an acceleration at a given time
      id: 'g-diff', level: 1,
      make(r) {
        const p = r.pick([1, 1, 2, -1]), c = r.int(-8, 12), T = r.int(1, 4);
        let q = r.int(-6, 6);
        const L = r.pick(['s', 'x']), askA = r.chance(0.4);
        const valOf = qq => (askA ? evalP([6 * p, 2 * qq], T) : evalP([3 * p, 2 * qq, c], T));
        if (valOf(q) === 0) q += 1;
        const sC = [p, q, c, 0], vC = [3 * p, 2 * q, c], aC = [6 * p, 2 * q], val = valOf(q);
        return {
          level: 1, calc: false,
          prompt: `A particle moves in a straight line. At time $t$ s its displacement from a fixed point $O$ is $${L}$ m, where $${L} = ${pt(sC)}$. Find the ${askA ? 'acceleration' : 'velocity'} of the particle when $t = ${T}$.`,
          answer: {type: 'number', value: val, unit: askA ? MS2 : MS},
          hint: askA ? 'Differentiate twice: displacement gives velocity, then velocity gives acceleration.'
            : 'Velocity is the rate of change of displacement: differentiate with respect to $t$, then substitute.',
          solution: [`$v = \\dfrac{\\mathrm{d}${L}}{\\mathrm{d}t} = ${pt(vC)}$`,
            ...(askA ? [`$a = \\dfrac{\\mathrm{d}v}{\\mathrm{d}t} = ${pt(aC)}$`, `When $t = ${T}$: $a = ${subst(aC, T)} = ${num(val)}$ m s⁻²`]
              : [`When $t = ${T}$: $v = ${subst(vC, T)} = ${num(val)}$ m s⁻¹`])]
        };
      }
    },
    {
      // A three-stage journey on a velocity–time graph: distance, deceleration, or the top speed from the distance
      id: 'g-vt-graph', level: 2,
      make(r) {
        const t1 = r.int(2, 6), k = r.int(1, 4), V = t1 * k;
        const divs = [2, 3, 4, 5, 6, 8, 10].filter(d => V % d === 0 && V / d <= 5);
        const t3 = r.pick(divs.length ? divs : [V]), t2 = r.int(3, 12), T = t1 + t2 + t3;
        const dec = V / t3, D = (t2 + T) / 2 * V;
        const who = V <= 6 ? r.pick(['A lift', 'A trolley', 'A toy car']) : r.pick(['A car', 'A train', 'A tram', 'A van']);
        const kind = r.pick(['dist', 'dist', 'dec', 'findV']);
        const dT = T <= 14 ? 1 : 2, dV = V <= 7 ? 1 : V <= 16 ? 2 : 4;
        const view = [-0.75 * dT, 1.08 * T, -0.75 * dV, 1.24 * V];
        const corners = [[0, 0], [t1, V], [t1 + t2, V], [T, 0]];
        if (kind === 'findV') {
          return {
            level: 2, calc: false,
            prompt: `${who} starts from rest and accelerates uniformly for $${t1}$ s to a speed of $V$ m s⁻¹. It travels at this speed for $${t2}$ s, then decelerates uniformly to rest in $${t3}$ s. The total distance travelled is $${num(D)}$ m. Find $V$.`,
            figure: motion(view, [dT, 0], [{poly: corners, open: true, color: 'blue'}, {label: [t1 + t2 / 2, V], text: '$V$', anchor: 'n'}]),
            answer: {type: 'number', value: V, unit: MS},
            hint: 'Write the area under the velocity–time graph in terms of $V$, and set it equal to the distance.',
            solution: [`The graph is a trapezium: parallel sides $${t2}$ and $${t1} + ${t2} + ${t3} = ${T}$, height $V$.`, `Area $= \\tfrac{1}{2}(${t2} + ${T})V = ${num((t2 + T) / 2)}V$`,
              `$${num((t2 + T) / 2)}V = ${num(D)}$, so $V = ${V}$`]
          };
        }
        const story = `${who} starts from rest and accelerates uniformly to $${V}$ m s⁻¹ in $${t1}$ s. It travels at this speed for $${t2}$ s, then decelerates uniformly to rest in $${t3}$ s. The velocity–time graph is shown.`;
        const figure = motion(view, [dT, dV], [{poly: corners, open: true, color: 'blue'}]);
        if (kind === 'dec') {
          return {
            level: 2, calc: false,
            prompt: `${story} Find the deceleration in the last stage.`,
            figure,
            answer: {type: 'number', value: dec, unit: MS2},
            hint: 'Acceleration is the gradient of a velocity–time graph. In the last stage the velocity falls to zero.',
            solution: [`Gradient of the last stage $= \\dfrac{0 - ${V}}{${t3}} = ${num(-dec)}$`, `The acceleration is $${num(-dec)}$ m s⁻², so the deceleration is $${num(dec)}$ m s⁻².`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `${story} Find the total distance travelled.`,
          figure,
          answer: {type: 'number', value: D, unit: 'm'},
          hint: 'Distance is the area under a velocity–time graph. The shape is a trapezium (or two triangles and a rectangle).',
          solution: [`The graph is a trapezium: parallel sides $${t2}$ (the top) and $${t1} + ${t2} + ${t3} = ${T}$ (the bottom), height $${V}$.`,
            `Area $= \\tfrac{1}{2}(${t2} + ${T}) \\times ${V} = ${num(D)}$`, `Distance $= ${num(D)}$ m`]
        };
      }
    },
    {
      // Vertical motion under gravity from the point of projection (upwards positive, a = −10)
      id: 'g-vertical', level: 2,
      make(r) {
        const what = r.pick(['A ball', 'A stone', 'A small stone', 'A tennis ball', 'A particle']);
        const u = r.pick([5, 10, 15, 20, 25, 30]);
        const kind = r.pick(['height', 'top', 'back', 'vel', 'vel']);
        const intro = `${what} is ${what === 'A particle' ? 'projected' : 'thrown'} vertically upwards with speed $${u}$ m s⁻¹.`;
        const base = {level: 2, calc: false};
        if (kind === 'height') {
          return {...base,
            prompt: `${intro} Find the greatest height it reaches above the point of projection. ${G10}`,
            answer: {type: 'number', value: u * u / 20, unit: 'm'},
            hint: 'At the greatest height it is momentarily at rest. Take upwards as positive, so the acceleration is negative.',
            solution: [`Upwards positive: $u = ${u}$, $a = -10$, and $v = 0$ at the top.`, `$v^2 = u^2 + 2as$: $0 = ${u * u} - 20s$`, `$s = ${num(u * u / 20)}$ m`]};
        }
        if (kind === 'top') {
          return {...base,
            prompt: `${intro} Find the time it takes to reach its greatest height. ${G10}`,
            answer: {type: 'number', value: u / 10, unit: 's'},
            hint: 'At the greatest height it is momentarily at rest. Take upwards as positive, so the acceleration is negative.',
            solution: [`Upwards positive: $u = ${u}$, $a = -10$, and $v = 0$ at the top.`, `$v = u + at$: $0 = ${u} - 10t$`, `$t = ${num(u / 10)}$ s`]};
        }
        if (kind === 'back') {
          return {...base,
            prompt: `${intro} Find the time it takes to return to the point of projection. ${G10}`,
            answer: {type: 'number', value: u / 5, unit: 's'},
            hint: 'Back at the start, its displacement is zero. Take upwards as positive, so the acceleration is negative.',
            solution: [`Upwards positive: $u = ${u}$, $a = -10$, and $s = 0$ when it returns.`, `$s = ut + \\tfrac{1}{2}at^2$: $0 = ${u}t - 5t^2 = 5t(${num(u / 5)} - t)$`,
              `$t = 0$ is the moment it was ${what === 'A particle' ? 'projected' : 'thrown'}, so $t = ${num(u / 5)}$ s.`]};
        }
        let T = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]);
        if (u - 10 * T === 0) T += 1;
        const v = u - 10 * T;
        return {...base,
          prompt: `${intro} Taking upwards as positive, find its velocity $${num(T)}$ s later. ${G10}`,
          answer: {type: 'number', value: v, unit: MS},
          hint: 'Upwards is positive, so the acceleration is $-10$. A negative velocity means moving downwards.',
          solution: [`$u = ${u}$, $a = -10$, $t = ${num(T)}$`, `$v = u + at = ${u} - 10 \\times ${num(T)} = ${num(v)}$`,
            v < 0 ? `The velocity is $${num(v)}$ m s⁻¹: it is moving downwards at $${num(-v)}$ m s⁻¹.` : `The velocity is $${num(v)}$ m s⁻¹: it is still moving upwards.`]};
      }
    },
    {
      // Integrate with a starting value: velocity from acceleration, displacement from velocity, or a distance
      id: 'g-integrate', level: 2,
      make(r) {
        const kind = r.pick(['v', 's', 'dist']);
        const base = {level: 2, calc: false};
        if (kind === 'v') {
          const k = r.pick([2, 4, 6]), m = r.int(-4, 6), T = r.int(1, 4);
          let u = r.int(0, 8);
          if (evalP([k / 2, m, u], T) === 0) u += 1;
          const vC = [k / 2, m, u], val = evalP(vC, T);
          return {...base,
            prompt: `A particle moves in a straight line. At time $t$ s its acceleration is $a$ m s⁻², where $a = ${pt([k, m])}$. ${u === 0 ? 'It starts from rest.' : `When $t = 0$ its velocity is $${u}$ m s⁻¹.`} Find its velocity when $t = ${T}$.`,
            answer: {type: 'number', value: val, unit: MS},
            hint: `Integrate the acceleration to get the velocity. Do not forget the constant: ${u === 0 ? '"starts from rest"' : 'the starting velocity'} tells you what it is.`,
            solution: [`$v = \\int (${pt([k, m])}) \\, \\mathrm{d}t = ${pt([k / 2, m, 0])} + c$`, `When $t = 0$, $v = ${u}$, so $c = ${u}$.`,
              `When $t = ${T}$: $v = ${subst(vC, T)} = ${num(val)}$ m s⁻¹`]};
        }
        if (kind === 's') {
          const p = r.pick([1, 2]), q = r.int(-3, 4), T = r.int(1, 4);
          let c = r.int(1, 10);
          while (evalP([p, q, c, 0], T) <= 0) c += 2;
          const vC = [3 * p, 2 * q, c], sC = [p, q, c, 0], val = evalP(sC, T);
          return {...base,
            prompt: `A particle starts at $O$ and moves in a straight line. Its velocity at time $t$ s is $v$ m s⁻¹, where $v = ${pt(vC)}$. Find its displacement from $O$ when $t = ${T}$.`,
            answer: {type: 'number', value: val, unit: 'm'},
            hint: 'Integrate the velocity to get the displacement. Starting at $O$ tells you the constant.',
            solution: [`$s = \\int (${pt(vC)}) \\, \\mathrm{d}t = ${pt(sC)} + c$`, 'It starts at $O$, so $s = 0$ when $t = 0$, and $c = 0$.',
              `When $t = ${T}$: $s = ${subst(sC, T)} = ${num(val)}$ m`]};
        }
        const q = r.int(0, 3), c = r.int(1, 8), t1 = r.int(1, 3), t2 = t1 + r.int(1, 3);
        const vC = [3, 2 * q, c], sC = [1, q, c, 0], s1 = evalP(sC, t1), s2 = evalP(sC, t2);
        return {...base,
          prompt: `A particle moves in a straight line with velocity $v = ${pt(vC)}$ m s⁻¹ at time $t$ s. Find the distance it travels between $t = ${t1}$ and $t = ${t2}$.`,
          answer: {type: 'number', value: s2 - s1, unit: 'm'},
          hint: 'Check that $v$ does not change sign between the two times. Then the distance is the definite integral of $v$.',
          solution: [`$v > 0$ for $t > 0$, so it never turns round: distance $= \\displaystyle\\int_{${t1}}^{${t2}} v \\, \\mathrm{d}t$.`,
            `$= \\Big[${pt(sC)}\\Big]_{${t1}}^{${t2}}$`, `$= ${num(s2)} - ${num(s1)} = ${num(s2 - s1)}$ m`]};
      }
    },
    {
      // Total distance when the particle turns round (linear or quadratic velocity)
      id: 'g-turn', level: 3,
      make(r) {
        if (r.chance(0.4)) {
          const k = r.int(1, 4), t0 = r.int(2, 5), u = k * t0, T = t0 + r.int(1, 3);
          const d1 = k * t0 * t0 / 2, d2 = k * (T - t0) ** 2 / 2;
          return {
            level: 3, calc: false,
            prompt: `A particle moves in a straight line with velocity $v = ${u} - ${co(k)}t$ m s⁻¹ at time $t$ s. Find the total distance it travels in the first $${T}$ seconds.`,
            answer: {type: 'number', value: d1 + d2, unit: 'm'},
            hint: 'Find when $v = 0$: the particle turns round there. Work out the distance before and after separately, then add.',
            solution: [`$v = 0$ when $t = ${t0}$, so the particle turns round at $t = ${t0}$.`, `$0 \\le t \\le ${t0}$: area $= \\tfrac{1}{2} \\times ${t0} \\times ${u} = ${num(d1)}$ m forwards.`,
              `$${t0} \\le t \\le ${T}$: $v$ falls to $${u - k * T}$, so area $= \\tfrac{1}{2} \\times ${T - t0} \\times ${k * (T - t0)} = ${num(d2)}$ m backwards.`,
              `Distance $= ${num(d1)} + ${num(d2)} = ${num(d1 + d2)}$ m`]
          };
        }
        const p = r.int(1, 4), q = p + r.int(2, 4), k = r.pick([3, 6]), T = q + r.int(0, 1);
        const vC = [k, -k * (p + q), k * p * q], sC = [k / 3, -k * (p + q) / 2, k * p * q, 0];
        const sp = evalP(sC, p), sq = evalP(sC, q), sT = evalP(sC, T);
        const D = roundTo(sp + (sp - sq) + (sT - sq), 6);
        return {
          level: 3, calc: false,
          prompt: `A particle $P$ moves in a straight line, starting from a point $O$. Its velocity $t$ s after leaving $O$ is $v$ m s⁻¹, where $v = ${pt(vC)}$. Find the total distance travelled by $P$ in the first $${T}$ seconds.`,
          answer: {type: 'number', value: D, unit: 'm'},
          hint: 'Find when $v = 0$ first: $P$ turns round at those times. Find the displacement at each one, and add the sizes of the separate parts.',
          solution: [`$v = ${k}(t - ${p})(t - ${q})$, so $v = 0$ at $t = ${p}$ and $t = ${q}$: $P$ changes direction there.`,
            `$s = ${pt(sC)}$ (no constant, since $s = 0$ when $t = 0$)`,
            `$s(${p}) = ${num(sp)}$, $s(${q}) = ${num(sq)}$${T > q ? `, $s(${T}) = ${num(sT)}$` : ''}`,
            `Distance $= ${num(sp)} + ${num(sp - sq)}${T > q ? ` + ${num(sT - sq)}` : ''} = ${num(D)}$ m`]
        };
      }
    },
    {
      // Two particles: one catching the other, or moving towards each other
      id: 'g-meet', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          const a = r.pick([1, 1.5, 2, 2.5, 3, 4]);
          let T = r.int(4, 12);
          if (a % 1 && T % 2) T += 1;
          const U = a * T / 2, askD = r.chance(0.5);
          const [lead, chaser] = r.pick([['car', 'motorcycle'], ['lorry', 'car'], ['bus', 'motorcycle'], ['van', 'car']]);
          return {
            level: 3, calc: false,
            prompt: `A ${lead} passes a point $O$ moving with constant speed $${num(U)}$ m s⁻¹. At the same instant a ${chaser} starts from rest at $O$ and accelerates uniformly at $${num(a)}$ m s⁻² in the same direction. Find ${askD ? `the distance from $O$ at which the ${chaser} catches up with the ${lead}` : `the time taken for the ${chaser} to catch up with the ${lead}`}.`,
            answer: askD ? {type: 'number', value: U * T, unit: 'm'} : {type: 'number', value: T, unit: 's'},
            hint: 'Both start from $O$ at the same moment. Write each displacement at time $t$ and set them equal.',
            solution: [`Both start at $O$ when $t = 0$: the ${lead} has $s = ${co(U)}t$, and the ${chaser} has $s = \\tfrac{1}{2}(${num(a)})t^2 = ${co(a / 2)}t^2$.`,
              `They meet when $${co(a / 2)}t^2 = ${co(U)}t$, so $t(${co(a / 2)}t - ${num(U)}) = 0$.`, `$t = 0$ is the start, so $t = ${T}$ s.`,
              ...(askD ? [`Distance from $O$ $= ${num(U)} \\times ${T} = ${num(U * T)}$ m`] : [])]
          };
        }
        const a = r.pick([1, 2, 4]), b = r.int(2, 8), T = r.int(2, 6), U = a * b / 2;
        const D = U * T + a * T * T / 2, c = b * T + T * T;
        const rescale = a === 2 ? [] : [`${a === 1 ? 'Multiply by $2$' : 'Divide by $2$'}: $t^2 + ${b}t - ${c} = 0$`];
        return {
          level: 3, calc: false,
          prompt: `Particles $A$ and $B$ are $${num(D)}$ m apart on a straight line. $A$ moves towards $B$ with constant speed $${num(U)}$ m s⁻¹. At the same instant, $B$ starts from rest and moves towards $A$ with constant acceleration $${a}$ m s⁻². Find the time taken for $A$ and $B$ to meet.`,
          answer: {type: 'number', value: T, unit: 's'},
          hint: 'Use one origin and one positive direction for both particles. Write each position at time $t$ and set them equal.',
          solution: [`Measure from $A$’s starting point, towards $B$: $x_A = ${co(U)}t$ and $x_B = ${num(D)} - ${co(a / 2)}t^2$.`,
            `They meet when $${co(U)}t = ${num(D)} - ${co(a / 2)}t^2$, so $${co(a / 2)}t^2 + ${co(U)}t - ${num(D)} = 0$.`, ...rescale,
            `$(t - ${T})(t + ${T + b}) = 0$, and time is positive: $t = ${T}$ s`]
        };
      }
    },
    {
      // Thrown upwards from a height: time to land, or speed on landing
      id: 'g-cliff', level: 3,
      make(r) {
        const u = r.pick([5, 10, 15, 20]);
        const Tl = Math.floor(u / 5) + r.int(1, 3);
        const h = 5 * Tl * Tl - u * Tl;
        const [from, to] = r.pick([['the top of a cliff', 'the sea'], ['a window', 'the ground'], ['the edge of a flat roof', 'the ground'], ['a bridge', 'the river']]);
        const askV = r.chance(0.5);
        const lead = `A stone is thrown vertically upwards with speed $${u}$ m s⁻¹ from ${from}, $${h}$ m above ${to}.`;
        if (askV) {
          return {
            level: 3, calc: false,
            prompt: `${lead} Find the speed with which the stone hits ${to}. ${G10}`,
            answer: {type: 'number', value: 10 * Tl - u, unit: MS},
            hint: `Time is not needed, so use the equation without $t$. ${to[0].toUpperCase() + to.slice(1)} is below the start, so the displacement is negative.`,
            solution: [`Take upwards as positive, from the point of projection: $u = ${u}$, $a = -10$, $s = -${h}$.`,
              `$v^2 = u^2 + 2as = ${u * u} + 2(-10)(-${h}) = ${u * u + 20 * h}$`, `$v = \\pm\\sqrt{${u * u + 20 * h}} = \\pm ${10 * Tl - u}$: it is moving down, so the speed is $${10 * Tl - u}$ m s⁻¹.`]
          };
        }
        return {
          level: 3, calc: false,
          prompt: `${lead} Find the time it takes for the stone to reach ${to}. ${G10}`,
          answer: {type: 'number', value: Tl, unit: 's'},
          hint: `Take upwards as positive and measure from the point of projection. ${to[0].toUpperCase() + to.slice(1)} is below the start, so the displacement is negative.`,
          solution: [`Upwards positive: $u = ${u}$, $a = -10$, $s = -${h}$.`, `$s = ut + \\tfrac{1}{2}at^2$: $-${h} = ${u}t - 5t^2$`,
            `$5t^2 - ${u}t - ${h} = 0$, so $${pt([1, -u / 5, -h / 5])} = 0$`, `$(t - ${Tl})(t + ${Tl - u / 5}) = 0$, and $t > 0$: $t = ${Tl}$ s`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-1, 15, -1.5, 10], axes: true, grid: true, ticks: [2, 2], axisLabels: ['t', 'v']},
        beats: [
          {say: 'A car pulls away, cruises, then brakes to a stop. This velocity time graph tells the whole story.',
            do: [{title: 'Motion in a straight line'}, {draw: {poly: [[0, 0], [4, 8], [10, 8], [14, 0]], open: true, id: 'vt', color: 'blue'}},
              {text: 'Velocity $v$ (m s⁻¹) against time $t$ (s)', tone: 'muted'}]},
          {say: 'The gradient is the acceleration. At first, the velocity rises four for every two seconds: two metres per second squared.',
            do: [{draw: [{seg: [[1, 2], [3, 2]], color: 'green', dashed: true, label: '$2$', anchor: 's'}, {seg: [[3, 2], [3, 6]], color: 'pink', dashed: true, label: '$4$', anchor: 'e'}]},
              {math: 'a = \\dfrac{4}{2} = 2\\text{ m s}^{-2}', id: 'a1', note: 'gradient'}]},
          {say: 'The last stage has gradient minus two: a deceleration.',
            do: [{draw: {seg: [[10, 8], [14, 0]], id: 'dec', color: 'orange'}}, {math: 'a = -\\dfrac{8}{4} = -2\\text{ m s}^{-2}', id: 'a3', note: 'deceleration'}]},
          {say: 'The area underneath is the displacement. This trapezium gives half of six plus fourteen, times eight: eighty metres.',
            do: [{draw: [{poly: [[0, 0], [4, 8], [10, 8], [14, 0]], id: 'area', color: 'green', fill: true}, {label: [7, 8], text: '$6$', anchor: 'n'}, {label: [7, 0.3], text: '$14$', anchor: 'n'}]},
              {math: 's = \\tfrac{1}{2}(6 + 14) \\times 8 = 80\\text{ m}', id: 's', note: 'area'}, {box: 's'}]}
        ]
      },
      {
        chapter: 'Displacement–time',
        layout: 'split',
        figure: {view: [-1, 15.5, -8, 92], axes: true, grid: true, ticks: [2, 10], axisLabels: ['t', 's']},
        beats: [
          {say: 'Here’s the same journey as a displacement time graph. It levels off at eighty metres.',
            do: [{title: 'Displacement–time graphs'},
              {draw: [{fn: 'x^2', domain: [0, 4], color: 'blue'}, {fn: '8x-16', domain: [4, 10], color: 'blue'}, {fn: '-x^2+28x-116', domain: [10, 14], color: 'blue'}]},
              {text: 'Displacement $s$ (m) against time $t$ (s)', tone: 'muted'}]},
          {say: 'Here, the gradient is the velocity: thirty two metres in four seconds is eight metres per second.',
            do: [{draw: [{seg: [[5, 24], [9, 24]], color: 'green', dashed: true, label: '$4$', anchor: 's'}, {seg: [[9, 24], [9, 56]], color: 'pink', dashed: true, label: '$32$', anchor: 'e'}]},
              {math: 'v = \\dfrac{32}{4} = 8\\text{ m s}^{-1}', id: 'v', note: 'gradient'}]},
          {say: 'At both ends the graph is flat: zero gradient, so the car is at rest.',
            do: [{draw: [{point: [0, 0], color: 'yellow'}, {point: [14, 80], color: 'yellow', label: '$v = 0$', anchor: 'n'}, {seg: [[11.5, 80], [15.3, 80]], color: 'yellow', dashed: true}]},
              {math: '\\text{flat} \\;\\Rightarrow\\; v = 0', id: 'flat', note: 'at rest'}]}
        ]
      },
      {
        chapter: 'Signs and direction',
        layout: 'figure',
        figure: {view: [-2.5, 8.5, -1, 3.7], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'A straight line has two directions. Choose one as positive: here, to the right of O.',
            do: [{title: 'Signs and direction'},
              {draw: [{point: [0, 0], color: 'white', label: '$O$', anchor: 'n'}, {vector: [[6.2, 2.95], [8, 2.95]], color: 'muted', label: 'positive', anchor: 'n'}]},
              {text: 'Choose a positive direction: here, to the right of $O$.', id: 'st'}]},
          {say: 'A particle moves five metres right, then three metres back.',
            do: [{draw: [{vector: [[0, 2.2], [5, 2.2]], id: 'f', color: 'green', label: '$+5$ m', anchor: 'n'}, {vector: [[5, 1.4], [2, 1.4]], id: 'b', color: 'pink', label: '$-3$ m', anchor: 'n'}]},
              {replace: 'st', text: 'Five metres to the right, then three metres back.'}]},
          {say: 'Its displacement is plus two metres, measured from the start. Displacement is a vector: it has a sign.',
            do: [{draw: [{vector: [[0, 0.65], [2, 0.65]], id: 'd', color: 'yellow', label: '$s = +2$ m', anchor: 'n'}, {point: [2, 0], color: 'yellow'}]},
              {replace: 'st', math: '\\text{displacement} = 5 - 3 = +2\\text{ m}'}]},
          {say: 'But the distance travelled is eight metres. Distance is a scalar, so it’s never negative.',
            do: [{replace: 'st', math: '\\text{distance} = 5 + 3 = 8\\text{ m}'}, {highlight: 'f'}, {highlight: 'b'},
              {draw: [{label: [6.7, 1.8], text: '$8$ m in total', color: 'yellow', anchor: 'c'}]}]},
          {say: 'Velocity has a sign too. Moving left at four metres per second is a velocity of minus four, but a speed of four.',
            do: [{highlight: 'b'}, {replace: 'st', math: 'v = -4\\text{ m s}^{-1}, \\quad \\text{speed} = 4\\text{ m s}^{-1}'}]}
        ]
      },
      {
        chapter: 'Constant acceleration',
        layout: 'split',
        figure: {view: [-1.2, 10, -1.3, 11], axes: true, ticks: [0, 0], axisLabels: ['t', 'v']},
        beats: [
          {say: 'With constant acceleration, the velocity time graph is a straight line, from u to v, over a time t.',
            do: [{title: 'Constant acceleration'},
              {draw: [{seg: [[0, 3], [8, 9]], id: 'L', color: 'blue'}, {label: [0, 3], text: '$u$', anchor: 'w'}, {label: [8, 9], text: '$v$', anchor: 'ne'},
                {seg: [[8, 0], [8, 3]], color: 'muted', dashed: true}, {label: [8, 0], text: '$t$', anchor: 's'}]},
              {text: 'Constant $a$: the $v$–$t$ graph is a straight line.', tone: 'muted'}]},
          {say: 'Its gradient is the acceleration, v minus u over t. So v equals u plus a t.',
            do: [{draw: [{seg: [[0, 3], [8, 3]], color: 'muted', dashed: true}, {seg: [[8, 3], [8, 9]], color: 'pink', dashed: true, label: '$v - u$', anchor: 'e'}]},
              {math: 'a = \\dfrac{v - u}{t} \\quad\\Rightarrow\\quad v = u + at', id: 'e1'}]},
          {say: 'The area is a trapezium, so the displacement s is half of u plus v, times t.',
            do: [{draw: {poly: [[0, 0], [0, 3], [8, 9], [8, 0]], color: 'green', fill: true}}, {math: 's = \\tfrac{1}{2}(u + v)t', id: 'e2', note: 'area'}]},
          {say: 'Combining them gives s equals u t plus a half a t squared, and v squared equals u squared plus two a s.',
            do: [{math: 's = ut + \\tfrac{1}{2}at^2', id: 'e3'}, {math: 'v^2 = u^2 + 2as', id: 'e4'}]},
          {say: 'Each equation leaves out one of s, u, v, a and t. Pick the one without the quantity you don’t need.',
            do: [{text: 'Each equation leaves out one of $s, u, v, a, t$.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'A car at six metres per second accelerates at two metres per second squared over forty metres. Find its final speed.',
            do: [{title: 'Worked example'}, {text: 'A car moving at $6$ m s⁻¹ accelerates uniformly at $2$ m s⁻² over $40$ m. Find its final speed.'}]},
          {say: 'We know s, u and a, and want v. There’s no t, so use v squared equals u squared plus two a s.',
            do: [{math: 's = 40, \\quad u = 6, \\quad a = 2, \\quad v = \\, ?', id: 'k', note: 'no $t$'}, {math: 'v^2 = u^2 + 2as', id: 'f'}]},
          {say: 'Thirty six plus one hundred and sixty is one hundred and ninety six, so v is fourteen metres per second.',
            do: [{math: 'v^2 = 6^2 + 2 \\times 2 \\times 40 = 196', id: 'w'}, {math: 'v = \\sqrt{196} = 14\\text{ m s}^{-1}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. How long did the car take to cover those forty metres?',
            do: [{clear: 'board'}, {text: 'The same car: $u = 6$, $v = 14$, $a = 2$, $s = 40$.'}, {try: 'How long did the car take to cover the $40$ m?', seconds: 7}]},
          {say: 'Use v equals u plus a t. Fourteen equals six plus two t, so t is four seconds.',
            do: [{answer: '$v = u + at$: $14 = 6 + 2t$, so $t = 4$ s'}]}
        ]
      },
      {
        chapter: 'Under gravity',
        layout: 'split',
        figure: {view: [-0.4, 3.4, -17, 17], axes: true, grid: true, ticks: [0.5, 5], axisLabels: ['t', 'v']},
        beats: [
          {say: 'A ball is thrown up at fifteen metres per second. With up as positive, gravity makes a minus ten.',
            do: [{title: 'Moving under gravity'}, {math: 'u = 15, \\quad a = -10', id: 'g', note: 'upwards positive'}]},
          {say: 'Its velocity time graph has gradient minus ten. It crosses zero at one and a half seconds: the top.',
            do: [{draw: [{seg: [[0, 15], [3, -15]], id: 'L', color: 'blue'}, {point: [1.5, 0], id: 'top', color: 'pink', label: 'top', anchor: 'ne'}]},
              {math: '0 = 15 - 10t \\;\\Rightarrow\\; t = 1.5\\text{ s}', id: 't'}]},
          {say: 'At the top v is zero, so zero equals fifteen squared minus twenty s. The greatest height is eleven point two five metres.',
            do: [{draw: {poly: [[0, 0], [0, 15], [1.5, 0]], color: 'green', fill: true}}, {math: '0 = 15^2 - 20s \\;\\Rightarrow\\; s = 11.25\\text{ m}', id: 'h'}]},
          {say: 'A common slip is using plus ten: after two seconds, thirty five metres per second, speeding up as it rises. Impossible.',
            do: [{math: 'v = 15 + 10 \\times 2 = 35', id: 'w', note: 'wrong: $a = -10$'}, {strike: 'w'}]},
          {say: 'Correctly, v is minus five: the ball is falling at five metres per second.',
            do: [{math: 'v = 15 - 10 \\times 2 = -5\\text{ m s}^{-1}', id: 'ans', note: 'falling'}, {draw: {point: [2, -5], color: 'yellow', label: '$-5$', anchor: 'e'}}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Variable acceleration',
        layout: 'split',
        figure: {view: [-0.4, 2.6, -1.2, 14], axes: true, grid: true, ticks: [0.5, 2], axisLabels: ['t', 'v']},
        beats: [
          {say: 'If v is three t squared, the graph curves. The acceleration changes, so the constant acceleration equations fail.',
            do: [{title: 'Variable acceleration'}, {draw: [{fn: '3x^2', domain: [0, 2.15], id: 'c', color: 'blue'}, {label: [2.05, 5], text: '$v = 3t^2$', anchor: 'e', color: 'blue'}]},
              {math: 'a = \\dfrac{\\mathrm{d}v}{\\mathrm{d}t} = 6t', id: 'a', note: 'not constant'}]},
          {say: 'A trapezium gives twelve metres: the area under the dashed line, not the curve.',
            do: [{draw: {seg: [[0, 0], [2, 12]], color: 'orange', dashed: true}}, {math: 's = \\tfrac{1}{2}(0 + 12) \\times 2 = 12', id: 'w', note: 'wrong'}, {strike: 'w'}]},
          {say: 'Integrate instead: from zero to two, three t squared integrates to eight metres, the area under the curve.',
            do: [{draw: {shade: {fn: '3x^2', from: 0, to: 2}, color: 'green'}}, {math: 's = \\int_0^2 3t^2 \\, \\mathrm{d}t = \\Big[t^3\\Big]_0^2 = 8\\text{ m}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Differentiate to go from s to v to a. Integrate to go back, using a starting value for the constant.',
            do: [{math: 's \\xrightarrow{\\ \\mathrm{d}/\\mathrm{d}t\\ } v \\xrightarrow{\\ \\mathrm{d}/\\mathrm{d}t\\ } a', id: 'd', note: 'differentiate'},
              {math: 'a \\xrightarrow{\\ \\int \\mathrm{d}t\\ } v \\xrightarrow{\\ \\int \\mathrm{d}t\\ } s', id: 'i', note: '$+\\,c$ each time'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.4, 4.8, -2.5, 9], axes: true, grid: true, ticks: [1, 2], axisLabels: ['t', 'v']},
        beats: [
          {say: 'Exam style. From O, a particle’s velocity is t squared minus six t plus eight. Find the distance travelled in the first four seconds.',
            do: [{title: 'Exam-style'}, {text: 'From $O$, $v = t^2 - 6t + 8$. Find the total distance travelled in the first $4$ s.'},
              {draw: {fn: 'x^2-6x+8', domain: [0, 4.15], id: 'c', color: 'blue', label: '$v = t^2 - 6t + 8$'}}]},
          {say: 'When is it at rest? v factorises to t minus two, times t minus four: so at two and four seconds.',
            do: [{math: '(t - 2)(t - 4) = 0', id: 'r', note: '$t = 2$ or $4$'},{draw: [{point: [2, 0], color: 'pink'}, {point: [4, 0], color: 'pink'}]}]},
          {say: 'Integrate: s is a third t cubed, minus three t squared, plus eight t. There’s no constant, because it starts at O.',
            do: [{math: 's = \\tfrac{1}{3}t^3 - 3t^2 + 8t', id: 's', note: '$s = 0$ at $t = 0$'}]},
          {say: 'At two seconds, s is twenty over three; at four, sixteen over three. It went forwards, then came back.',
            do: [{draw: [{shade: {fn: 'x^2-6x+8', from: 0, to: 2}, color: 'green'}, {shade: {fn: 'x^2-6x+8', from: 2, to: 4}, color: 'orange'}]},
              {math: 's(2) = \\tfrac{20}{3}, \\quad s(4) = \\tfrac{16}{3}', id: 'v'}]},
          {say: 'So the distance is twenty over three plus four over three: eight metres, not just the displacement.',
            do: [{math: '\\tfrac{20}{3} + \\left(\\tfrac{20}{3} - \\tfrac{16}{3}\\right) = 8\\text{ m}', id: 'ans', note: 'distance'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-1, 15, -1.5, 10], axes: true, grid: true, ticks: [2, 2], axisLabels: ['t', 'v']},
        beats: [
          {say: 'To recap. On a velocity time graph, gradient is acceleration and area is displacement. On a displacement time graph, gradient is velocity.',
            do: [{title: 'Recap'},
              {draw: [{poly: [[0, 0], [4, 8], [10, 8], [14, 0]], color: 'green', fill: true}, {poly: [[0, 0], [4, 8], [10, 8], [14, 0]], open: true, color: 'blue'}]},
              {list: ['$v$–$t$ gradient: acceleration', '$v$–$t$ area: displacement', '$s$–$t$ gradient: velocity']}]},
          {say: 'With constant acceleration, choose a positive direction, list s, u, v, a and t, and pick an equation.',
            do: [{math: 'v = u + at, \\quad v^2 = u^2 + 2as', id: 'k1'}, {math: 's = ut + \\tfrac{1}{2}at^2, \\quad s = \\tfrac{1}{2}(u + v)t', id: 'k2'}]},
          {say: 'When the acceleration varies, use calculus. Now try the practice questions.',
            do: [{math: 'v = \\dfrac{\\mathrm{d}s}{\\mathrm{d}t}, \\quad a = \\dfrac{\\mathrm{d}v}{\\mathrm{d}t}', id: 'k3', note: 'calculus'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
