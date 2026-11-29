// Speed–time graphs: acceleration and distance (0580 E2.9.1–4). Reading a speed–time graph (accelerating,
// constant speed, decelerating, at rest), acceleration and deceleration as its gradient, distance as the area under
// it (straight-line sections only: rectangles, triangles, trapezia), average speed, unknown times and speeds from a
// total distance, matching units (km/h ↔ m/s), and estimating the gradient of a curve with a tangent (speed on a
// distance–time graph, acceleration on a speed–time graph). Reading basic distance–time graphs is in `travel`;
// calculus kinematics is in `kinematics` (0606).
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const num = n => tex.num(n);
const T_LAB = '$\\text{Time (s)}$', V_LAB = '$\\text{Speed (m/s)}$', D_LAB = '$\\text{Distance (m)}$';
/** A speed–time (or distance–time) graph for a practice card. */
const grid = (view, ticks, items, labels = [T_LAB, V_LAB]) => ({view, axes: true, grid: true, ticks, axisLabels: labels, items});
/** A journey drawn as straight pieces through its corner points. */
const trip = (pts, extra = {}) => ({poly: pts, open: true, color: 'blue', ...extra});
/** Dashed line from a corner of the graph down to the time axis. */
const drop = (t, v) => ({seg: [[t, 0], [t, v]], color: 'muted', dashed: true});
/** A grid step for values up to `max` (at most 12 lines), preferring one that every value in `vals` sits on. */
function stepFor(max, vals) {
  const ok = [1, 2, 4, 5, 10, 20].filter(s => max / s <= 12);
  return ok.find(s => vals.every(v => Number.isInteger(roundTo(v / s, 9)))) ?? ok[0];
}
/** Time-axis length (a whole number of grid steps) that keeps the axis name "Time (s)" clear of a graph ending at tEnd. */
const tFit = (tEnd, step) => Math.ceil(roundTo(tEnd * 1.35 / step, 9)) * step;
/** Headroom above the highest speed so the axis name never sits on the graph. */
const top = (vMax, vS) => (Math.floor(vMax / vS) + 2) * vS;
/**
 * A sketch (not to scale) of a rest → steady speed → rest journey: no grid, the corner times and the top speed
 * as labels, so the answer cannot be read off by measuring.
 */
function sketch(tLabels, vLabel) {
  const [x1, x2, x3, h] = [2.2, 5.9, 8.0, 3];
  return {view: [0, 10, 0, 4.4], axes: true, grid: false, ticks: [0, 0], axisLabels: [T_LAB, V_LAB], items: [
    trip([[0, 0], [x1, h], [x2, h], [x3, 0]]),
    {seg: [[0, h], [x1, h]], color: 'muted', dashed: true}, drop(x1, h), drop(x2, h),
    {label: [x1, 0], text: tLabels[0], anchor: 's'}, {label: [x2, 0], text: tLabels[1], anchor: 's'},
    {label: [x3, 0], text: tLabels[2], anchor: 's'}, {label: [0, h], text: vLabel, anchor: 'w'},
    {label: [10, 4.4], text: 'Not to scale', anchor: 'sw', color: 'muted'}]};
}
/** Vehicles and a sensible top speed in m/s. */
const VEH = [['car', 30], ['bus', 20], ['train', 40], ['lorry', 25], ['motorbike', 30], ['tram', 20], ['van', 25], ['speedboat', 20]];
const isHundredth = x => Number.isInteger(roundTo(x * 100, 6));
/** "b − a" for a rise or run read off a graph; just "b" when a is 0. */
const less = (b, a) => (a === 0 ? num(b) : `${num(b)} - ${num(a)}`);

export default {
  id: 'motion-graphs',
  title: 'Speed–time graphs: acceleration and distance',
  unit: 'algebra',
  tier: 'extended',
  requires: ['travel', 'coordinates'],
  syllabus: {'0580': ['E2.9']},
  summary: 'Find acceleration from the gradient and distance from the area of a speed–time graph, and estimate the gradient of a curve with a tangent.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Every journey, from a sprinter leaving the blocks to a train pulling into a station, can be drawn as a speed–time graph. Its gradient tells you how hard something is speeding up or braking, and the area underneath tells you how far it has gone.',
    sections: [
      {
        title: 'Reading a speed–time graph',
        body: [
          'On a **speed–time graph** time goes across and speed goes up, so the height of the graph at any moment is the speed at that moment.',
          'A line sloping up means the speed is increasing: the object is **accelerating**. A horizontal line means a **constant speed**. A line sloping down means the speed is decreasing: it is **decelerating**. The object is at rest only where the graph lies on the time axis.'
        ],
        tip: 'Check the label on the vertical axis first. On a distance–time graph a flat line means stopped; on a speed–time graph it means a steady speed.'
      },
      {
        title: 'Gradient = acceleration',
        body: [
          '**Acceleration** is the change in speed each second. A car that goes from $0$ to $20$ m/s in $10$ s gains $2$ m/s every second, so its acceleration is $2$ m/s² (metres per second, per second).',
          'Change in speed over time taken is the rise over the run of the line: its gradient. A negative gradient means the speed is falling. An acceleration of $-1.5$ m/s² is a **deceleration** of $1.5$ m/s².'
        ],
        formula: '\\text{acceleration} = \\dfrac{\\text{change in speed}}{\\text{time taken}}',
        tip: 'Use the change in speed, not the final speed. From $5$ m/s to $17$ m/s the change is $12$ m/s.'
      },
      {
        title: 'Area = distance',
        body: [
          'At a constant speed, distance $=$ speed $\\times$ time. On the graph that is the height times the width of a rectangle, so the distance travelled is the **area under the graph**.',
          'When the speed changes steadily, the average speed is halfway between the start and end speeds, and that gives exactly the area of a triangle or a trapezium. So for a graph made of straight lines, split the area into rectangles, triangles and trapezia and add them up.',
          'The **average speed** for a whole journey is the total distance divided by the total time, including the time spent speeding up and slowing down.'
        ],
        formula: '\\text{distance} = \\tfrac{1}{2}(u + v)\\,t',
        tip: 'Match the units before you multiply: m/s with seconds gives metres. A speed in km/h needs a time in hours, or change it to m/s first by dividing by $3.6$.'
      },
      {
        title: 'Curved graphs and tangents',
        body: [
          'When a graph is curved, its gradient changes from point to point. To estimate the gradient at one moment, draw a **tangent**: a straight line that just touches the curve at that point.',
          'Choose two points on the tangent that are far apart and easy to read, and work out rise $\\div$ run. On a distance–time graph this gives the speed at that instant; on a speed–time graph it gives the acceleration.'
        ],
        tip: 'A tangent drawn by eye is never perfect, so the answer is an estimate. Points far apart on the tangent make small reading errors matter less.'
      }
    ],
    keyFacts: [
      {label: 'Acceleration is the gradient of a speed–time graph', tex: '\\text{acceleration} = \\dfrac{\\text{change in speed}}{\\text{time taken}}'},
      {label: 'Distance travelled', tex: '\\text{distance} = \\text{area under the speed-time graph}'},
      {label: 'Speed changing steadily from $u$ to $v$ in time $t$ (a trapezium)', tex: '\\text{distance} = \\tfrac{1}{2}(u + v)\\,t'},
      {label: 'Average speed', tex: '\\text{average speed} = \\dfrac{\\text{total distance}}{\\text{total time}}'},
      {label: 'Gradient of a curve at a point', tex: '\\text{gradient} \\approx \\text{gradient of the tangent there}'},
      {label: 'Changing units', tex: '1\\text{ m/s} = 3.6\\text{ km/h}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Acceleration and distance from one straight line',
      level: 1,
      question: 'A cyclist’s speed increases uniformly from $4$ m/s to $10$ m/s in $12$ seconds. Find (a) her acceleration, (b) the distance she travels in this time.',
      steps: [
        {text: 'Acceleration is the change in speed per second. She was already moving at $4$ m/s, so find the change first rather than using $10$.', tex: '\\text{change in speed} = 10 - 4 = 6\\text{ m/s}'},
        {text: 'Share that change over the $12$ seconds.', tex: 'a = \\dfrac{6}{12} = 0.5\\text{ m/s}^2'},
        {text: 'Distance is the area under the speed–time graph. The graph is a sloping line from $4$ up to $10$, so the area underneath is a trapezium $12$ wide.', tex: '\\tfrac{1}{2}(4 + 10) \\times 12 = 7 \\times 12 = 84\\text{ m}'},
        {text: 'Sense check: her speed averaged $7$ m/s (halfway between $4$ and $10$), and $7$ m/s for $12$ s is $84$ m.'}
      ],
      answer: '(a) $0.5$ m/s² (b) $84$ m'
    },
    {
      title: 'A whole journey',
      level: 2,
      question: 'A car accelerates uniformly from rest to $15$ m/s in $10$ s, travels at $15$ m/s for $30$ s, then decelerates uniformly to rest in $20$ s. Find the deceleration, the total distance travelled and the average speed.',
      steps: [
        {text: 'Sketch the graph first: up for $10$ s, flat for $30$ s, down for $20$ s. The corners are at $t = 10$, $40$ and $60$.'},
        {text: 'The deceleration is the speed lost per second in the last part: $15$ m/s lost in $20$ s.', tex: '\\text{deceleration} = \\dfrac{15}{20} = 0.75\\text{ m/s}^2'},
        {text: 'The distance is the area under the graph: a trapezium with parallel sides $30$ (along the top) and $60$ (along the time axis), and height $15$.', tex: '\\tfrac{1}{2}(30 + 60) \\times 15 = 675\\text{ m}'},
        {text: 'Check with three pieces: two triangles and a rectangle.', tex: '75 + 450 + 150 = 675\\text{ m}\\quad\\checkmark'},
        {text: 'Average speed uses the whole time, including speeding up and slowing down.', tex: '\\text{average speed} = \\dfrac{675}{60} = 11.25\\text{ m/s}'}
      ],
      answer: 'Deceleration $0.75$ m/s², distance $675$ m, average speed $11.25$ m/s'
    },
    {
      title: 'Exam-style: an unknown time',
      level: 3,
      question: 'A train starts from rest and accelerates uniformly for $T$ seconds until its speed is $20$ m/s. It travels at $20$ m/s for $60$ seconds and then decelerates uniformly to rest in $40$ seconds. The total distance travelled is $2$ km. (a) Find $T$. (b) Find the acceleration during the first $T$ seconds.',
      steps: [
        {text: 'The speed is in m/s, so the areas come out in metres. Change the distance to metres to match.', tex: '2\\text{ km} = 2000\\text{ m}'},
        {text: 'Write each piece of the area. The first triangle has base $T$, so its area contains $T$.', tex: '\\tfrac{1}{2} \\times T \\times 20 = 10T'},
        {text: 'The rectangle and the last triangle are just numbers.', tex: '60 \\times 20 = 1200, \\qquad \\tfrac{1}{2} \\times 40 \\times 20 = 400'},
        {text: 'The total area is the total distance. Form an equation and solve it.', tex: '10T + 1600 = 2000 \\quad\\Rightarrow\\quad 10T = 400 \\quad\\Rightarrow\\quad T = 40'},
        {text: 'The acceleration is the gradient of the first line.', tex: 'a = \\dfrac{20}{40} = 0.5\\text{ m/s}^2'},
        {text: 'Check: $\\frac{1}{2} \\times 40 \\times 20 = 400$, and $400 + 1200 + 400 = 2000$ m.'}
      ],
      answer: '(a) $T = 40$ (b) $0.5$ m/s²'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Reading a horizontal line on a speed–time graph as "stopped".',
      right: 'A horizontal line means a constant speed (zero acceleration). The object is at rest only where the graph lies on the time axis, at speed $0$.',
      why: 'On a distance–time graph a flat line means the distance is not changing, so you are stopped. On a speed–time graph the height **is** the speed: a flat line at $20$ m/s means $20$ m/s the whole time.'
    },
    {
      wrong: 'Distance $=$ top speed $\\times$ time: "from rest to $12$ m/s in $8$ s, so $12 \\times 8 = 96$ m".',
      right: 'Use the area under the graph, here a triangle: $\\frac{1}{2} \\times 8 \\times 12 = 48$ m.',
      why: 'The car reached $12$ m/s only at the very end; its average speed was $6$ m/s. Speed $\\times$ time works only for a constant speed, where the area is a rectangle.'
    },
    {
      wrong: 'Acceleration $=$ final speed $\\div$ time: "from $5$ to $17$ m/s in $4$ s, so $17 \\div 4 = 4.25$ m/s²".',
      right: 'Use the change in speed: $(17 - 5) \\div 4 = 3$ m/s².',
      why: 'Acceleration measures how much the speed **changes** each second. The first $5$ m/s was there before the $4$ seconds started.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The speed–time graph of a bus is shown. Between $t = 10$ and $t = 40$ seconds the graph is horizontal at $12$ m/s. What is the bus doing during this time?',
      figure: grid([0, 65, 0, 16], [5, 2], [trip([[0, 0], [10, 12], [40, 12], [50, 0]])]),
      answer: {type: 'mcq', choices: ['Travelling at a constant speed of $12$ m/s', 'Standing still', 'Accelerating at $12$ m/s²', 'Slowing down'], correct: 0,
        why: {1: 'A flat line means stopped only on a distance–time graph. Here the height is the speed, and it stays at $12$ m/s.',
          2: 'Accelerating means the speed is changing, so the line would slope. A flat line means the speed does not change.',
          3: 'Slowing down shows as a line sloping downwards, as in the last $10$ seconds.'}},
      hint: 'On a speed–time graph the height of the line is the speed. Does the height change in this part?',
      solution: ['The height of the graph is the speed, and it stays at $12$ m/s from $t = 10$ to $t = 40$.', 'So the bus is travelling at a constant speed of $12$ m/s (its acceleration is zero).']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A car starts from rest and its speed increases uniformly to $18$ m/s in $6$ seconds, as shown in the speed–time graph. Find the acceleration of the car.',
      figure: grid([0, 10, 0, 22], [1, 2], [trip([[0, 0], [6, 18], [9, 18]]), drop(6, 18)]),
      answer: {type: 'number', value: 3, unit: 'm/s²'},
      hint: 'Acceleration is the change in speed divided by the time taken: the gradient of the sloping line.',
      solution: ['The speed goes up from $0$ to $18$ m/s, a change of $18$ m/s, in $6$ s.', 'Acceleration $= \\dfrac{18}{6} = 3$ m/s²']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A train travels at a constant speed of $15$ m/s for $40$ seconds, as shown in the speed–time graph. Find the distance it travels.',
      figure: grid([0, 55, 0, 20], [5, 5], [trip([[0, 15], [40, 15]]), drop(40, 15)]),
      answer: {type: 'number', value: 600, unit: 'm'},
      hint: 'Distance is the area under the speed–time graph. What shape is it here?',
      solution: ['The area under the graph is a rectangle, $40$ s wide and $15$ m/s high.', 'Distance $= 15 \\times 40 = 600$ m']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A car accelerates uniformly from rest to $12$ m/s in $8$ seconds. Find the distance it travels in this time.',
      answer: {type: 'number', value: 48, unit: 'm'},
      hint: 'Sketch the speed–time graph. The area under it is a triangle, not a rectangle.',
      solution: ['The graph is a straight line from $(0, 0)$ to $(8, 12)$, so the area under it is a triangle.', 'Distance $= \\frac{1}{2} \\times 8 \\times 12 = 48$ m', 'Check: the average speed is $6$ m/s, and $6 \\times 8 = 48$ $\\checkmark$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The speed of a motorbike increases uniformly from $5$ m/s to $17$ m/s in $4$ seconds. What is its acceleration?',
      answer: {type: 'mcq', choices: ['$3$ m/s²', '$4.25$ m/s²', '$12$ m/s²', '$48$ m/s²'], correct: 0,
        why: {1: 'That is $17 \\div 4$. The bike was already moving at $5$ m/s, so use the change in speed, $17 - 5 = 12$ m/s.',
          2: '$12$ m/s is the change in speed. Divide it by the time, $4$ s, to get the change per second.',
          3: 'You multiplied the change in speed by the time. Acceleration is the change in speed **divided** by the time.'}},
      hint: 'Work out how much the speed changes, then share that change over the seconds.',
      solution: ['Change in speed $= 17 - 5 = 12$ m/s', 'Acceleration $= \\dfrac{12}{4} = 3$ m/s²']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'A lorry’s speed falls uniformly from $14$ m/s to $5$ m/s in $3$ seconds. Find its deceleration.',
      answer: {type: 'number', value: 3, unit: 'm/s²'},
      hint: 'Deceleration is the decrease in speed divided by the time taken.',
      solution: ['Decrease in speed $= 14 - 5 = 9$ m/s', 'Deceleration $= \\dfrac{9}{3} = 3$ m/s² (an acceleration of $-3$ m/s²)']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The speed–time graph shows a cyclist whose speed increases uniformly from $3$ m/s to $7$ m/s over $8$ seconds. Find the distance she travels in these $8$ seconds.',
      figure: grid([0, 11, 0, 9], [1, 1], [trip([[0, 3], [8, 7]]), drop(8, 7)]),
      answer: {type: 'number', value: 40, unit: 'm'},
      hint: 'The area under the line is a trapezium. Its parallel sides are the speeds at the start and the end.',
      solution: ['The area under the graph is a trapezium with parallel sides $3$ and $7$ and width $8$.', 'Distance $= \\frac{1}{2}(3 + 7) \\times 8 = 5 \\times 8 = 40$ m', 'Check: an average speed of $5$ m/s for $8$ s.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A cyclist rides at $6$ m/s for $5$ seconds. She then slows down uniformly and stops $4$ seconds later. Find the total distance she travels.',
      answer: {type: 'number', value: 42, unit: 'm'},
      hint: 'Sketch the speed–time graph, then split the area under it into a rectangle and a triangle.',
      solution: ['Rectangle (steady speed): $6 \\times 5 = 30$ m', 'Triangle (slowing down): $\\frac{1}{2} \\times 4 \\times 6 = 12$ m', 'Total distance $= 30 + 12 = 42$ m']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A tram accelerates uniformly from rest to $15$ m/s in $10$ s, travels at $15$ m/s for $30$ s, then decelerates uniformly to rest in $10$ s. Its speed–time graph is shown. Find the distance between the two stops.',
      figure: grid([0, 65, 0, 18], [5, 3], [trip([[0, 0], [10, 15], [40, 15], [50, 0]])]),
      answer: {type: 'number', value: 600, unit: 'm'},
      hint: 'The distance is the area under the graph. Use one trapezium, or two triangles and a rectangle.',
      solution: ['The area is a trapezium with parallel sides $30$ (top) and $50$ (bottom) and height $15$.', 'Distance $= \\frac{1}{2}(30 + 50) \\times 15 = 40 \\times 15 = 600$ m', 'Or in three pieces: $75 + 450 + 75 = 600$ m.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A car accelerates uniformly from rest to $18$ m/s in $12$ s, travels at $18$ m/s for $30$ s, then decelerates uniformly to rest in $18$ s. Its speed–time graph is shown. Find the average speed of the car for the whole journey.',
      figure: grid([0, 78, 0, 21], [6, 3], [trip([[0, 0], [12, 18], [42, 18], [60, 0]])]),
      answer: {type: 'number', value: 13.5, unit: 'm/s'},
      hint: 'Average speed is the total distance divided by the total time. Find the distance from the area first.',
      solution: ['Distance $= \\frac{1}{2}(30 + 60) \\times 18 = 810$ m', 'Total time $= 12 + 30 + 18 = 60$ s', 'Average speed $= \\dfrac{810}{60} = 13.5$ m/s']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The distance–time graph of a car pulling away from a junction is a curve. The tangent to the curve at $t = 6$ has been drawn: it passes through $(3, 0)$ and $(8, 30)$. Estimate the speed of the car when $t = 6$ s.',
      figure: grid([0, 10.5, 0, 52], [1, 10], [{fn: '0.5x^2', domain: [0, 10], color: 'blue'}, {seg: [[3, 0], [9, 36]], color: 'yellow', label: 'tangent'},
        {point: [6, 18], color: 'yellow'}, {point: [3, 0], color: 'pink'}, {point: [8, 30], color: 'pink'}], [T_LAB, D_LAB]),
      answer: {type: 'number', value: 6, unit: 'm/s'},
      hint: 'The speed at an instant is the gradient of the tangent: rise over run between the two points on it.',
      solution: ['Gradient of the tangent $= \\dfrac{30 - 0}{8 - 3} = \\dfrac{30}{5}$', 'So the speed when $t = 6$ s is about $6$ m/s.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The speed–time graph of a sprinter is a curve that rises steeply at first and then gets less and less steep, until it is flat at $t = 4$ s. Which statement describes the first $4$ seconds?',
      figure: grid([0, 7.5, 0, 10], [1, 1], [{fn: '4x-0.5x^2', domain: [0, 4], color: 'blue'}, {seg: [[4, 8], [7, 8]], color: 'blue'}]),
      answer: {type: 'mcq', choices: ['Speeding up, but the acceleration is decreasing', 'Slowing down, because the graph gets less steep', 'Speeding up with a constant acceleration', 'Speeding up, and the acceleration is increasing'], correct: 0,
        why: {1: 'The height, which is the speed, is still going up. Less steep means the speed rises more slowly, not that it falls.',
          2: 'A constant acceleration gives a straight line. A curve means the gradient, the acceleration, is changing.',
          3: 'The gradient is the acceleration. The graph gets less steep, so the acceleration gets smaller.'}},
      hint: 'The height of the graph is the speed, and its steepness is the acceleration. What happens to each?',
      solution: ['The graph keeps rising until $t = 4$, so the speed is increasing.', 'It gets less steep, so the gradient (the acceleration) is decreasing. At $t = 4$ the graph is flat: zero acceleration.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'A car travels at a constant speed of $54$ km/h for $20$ seconds. Find the distance it travels, in metres.',
      answer: {type: 'number', value: 300, unit: 'm'},
      hint: 'Change the speed into metres per second first, so that it matches the time in seconds.',
      solution: ['$54$ km/h $= \\dfrac{54 \\times 1000}{3600}$ m/s $= 15$ m/s', 'Distance $= 15 \\times 20 = 300$ m']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The sketch shows the speed–time graph of a train between two stations. It accelerates uniformly from rest for $20$ s to a speed of $V$ m/s, travels at this speed until $t = 80$ s, then decelerates uniformly to rest at $t = 100$ s. The distance between the stations is $1.2$ km. Find $V$.',
      figure: sketch(['$20$', '$80$', '$100$'], '$V$'),
      answer: {type: 'number', value: 15, unit: 'm/s'},
      hint: 'Write the area under the graph in terms of $V$, and set it equal to the distance in metres.',
      solution: ['$1.2$ km $= 1200$ m', 'The area is a trapezium with parallel sides $80 - 20 = 60$ and $100$, and height $V$: $\\frac{1}{2}(60 + 100) \\times V = 80V$', '$80V = 1200$, so $V = 15$ m/s']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A cyclist accelerates uniformly from rest to $8$ m/s in $10$ seconds. She then rides at $8$ m/s for $T$ seconds, and finally slows down uniformly, stopping $6$ seconds later. The sketch shows her speed–time graph. She travels $400$ m altogether. Find $T$.',
      figure: sketch(['$10$', '$10 + T$', '$16 + T$'], '$8$'),
      answer: {type: 'number', value: 42, unit: 's'},
      hint: 'Write the area of each piece (two triangles and a rectangle), using $T$ for the width of the rectangle. They add up to $400$.',
      solution: ['First triangle: $\\frac{1}{2} \\times 10 \\times 8 = 40$ m; last triangle: $\\frac{1}{2} \\times 6 \\times 8 = 24$ m', 'Rectangle: $8T$ m', '$40 + 8T + 24 = 400$, so $8T = 336$ and $T = 42$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'A van starts from rest and accelerates uniformly to $16$ m/s in $8$ seconds. It then continues at $16$ m/s, as shown in the speed–time graph. How long after the start has it travelled $400$ m?',
      figure: grid([0, 36, 0, 20], [4, 4], [trip([[0, 0], [8, 16], [34, 16]]), drop(8, 16)]),
      answer: {type: 'number', value: 29, unit: 's'},
      hint: 'First find how far it goes while accelerating. Then how long does the rest of the distance take at $16$ m/s?',
      solution: ['First $8$ s: $\\frac{1}{2} \\times 8 \\times 16 = 64$ m', 'Still to go: $400 - 64 = 336$ m at $16$ m/s, which takes $336 \\div 16 = 21$ s', 'Time $= 8 + 21 = 29$ s']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The distance–time graph shows the first $20$ minutes of a train journey, with distance in kilometres. The tangent to the curve at $t = 10$ has been drawn: it passes through $(5, 0)$ and $(15, 8)$. Estimate the speed of the train when $t = 10$, in kilometres per hour.',
      figure: grid([0, 21, 0, 17], [5, 2], [{fn: '0.04x^2', domain: [0, 20], color: 'blue'}, {seg: [[5, 0], [17, 9.6]], color: 'yellow', label: 'tangent'},
        {point: [10, 4], color: 'yellow'}, {point: [5, 0], color: 'pink'}, {point: [15, 8], color: 'pink'}], ['$\\text{Time (min)}$', '$\\text{Distance (km)}$']),
      answer: {type: 'number', value: 48, unit: 'km/h'},
      hint: 'The gradient of the tangent is in kilometres per minute. Then change it to kilometres per hour.',
      solution: ['Gradient $= \\dfrac{8 - 0}{15 - 5} = 0.8$ km per minute', 'There are $60$ minutes in an hour: $0.8 \\times 60 = 48$ km/h']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Acceleration or deceleration from a uniform change of speed (sometimes the time from the acceleration)
      id: 'g-accel', level: 1,
      make(r) {
        const [veh, vTop] = r.pick(VEH);
        const a = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]);
        const t = r.pick([2, 4, 5, 6, 8, 10, 12].filter(x => Number.isInteger(a * x) && a * x <= vTop - 2));
        const dv = a * t, u = r.chance(0.3) ? 0 : r.int(1, vTop - dv), v = u + dv;
        const mode = r.pick(['up', 'up', 'down', 'down', 'time']);
        if (mode === 'time') {
          return {
            level: 1, calc: false,
            prompt: `A ${veh} accelerates at $${num(a)}$ m/s² ${u ? `from $${u}$ m/s` : 'from rest'} to $${v}$ m/s. How many seconds does this take?`,
            answer: {type: 'number', value: t, unit: 's'},
            hint: 'Each second the speed goes up by the acceleration. How many seconds does it take to gain the whole change in speed?',
            solution: [u ? `Change in speed $= ${v} - ${u} = ${dv}$ m/s` : `From rest, the speed goes up by $${dv}$ m/s.`, `Time $= \\dfrac{${dv}}{${num(a)}} = ${t}$ s`]
          };
        }
        const up = mode === 'up', withFig = r.chance(0.5);
        const s0 = up ? u : v, s1 = up ? v : u;
        const tS = t <= 6 ? 1 : 2, vS = stepFor(v, [u, v]);
        const figure = withFig ? grid([0, tFit(t, tS), 0, top(v, vS)], [tS, vS], [trip([[0, s0], [t, s1]]), ...(s1 > 0 ? [drop(t, s1)] : [])]) : undefined;
        const see = withFig ? ' Its speed–time graph is shown.' : '';
        const prompt = up
          ? (u ? `The speed of a ${veh} increases uniformly from $${u}$ m/s to $${v}$ m/s in $${t}$ seconds.${see} Find its acceleration.`
            : `A ${veh} starts from rest and accelerates uniformly, reaching $${v}$ m/s after $${t}$ seconds.${see} Find its acceleration.`)
          : (u ? `A ${veh} slows down uniformly from $${v}$ m/s to $${u}$ m/s in $${t}$ seconds.${see} Find its deceleration.`
            : `A ${veh} travelling at $${v}$ m/s brakes uniformly and stops in $${t}$ seconds.${see} Find its deceleration.`);
        return {
          level: 1, calc: false, prompt, ...(figure ? {figure} : {}),
          answer: {type: 'number', value: a, unit: 'm/s²'},
          hint: up ? 'Acceleration is the change in speed divided by the time taken.' : 'Deceleration is the decrease in speed divided by the time taken.',
          solution: up
            ? [u ? `Change in speed $= ${v} - ${u} = ${dv}$ m/s` : `From rest, the speed goes up by $${dv}$ m/s.`, `Acceleration $= \\dfrac{${dv}}{${t}} = ${num(a)}$ m/s²`]
            : [u ? `Decrease in speed $= ${v} - ${u} = ${dv}$ m/s` : `It stops, so the speed falls by all $${dv}$ m/s.`, `Deceleration $= \\dfrac{${dv}}{${t}} = ${num(a)}$ m/s²`]
        };
      }
    },
    {
      // Distance from one simple shape: a rectangle (steady speed) or a triangle (from rest / to rest)
      id: 'g-area', level: 1,
      make(r) {
        const [veh, vTop] = r.pick(VEH);
        const shape = r.pick(['rect', 'up', 'down']);
        const t = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 25, 30]);
        let v = r.int(4, vTop);
        if (shape !== 'rect' && (v * t) % 2) v += v < vTop ? 1 : -1;
        const d = shape === 'rect' ? v * t : v * t / 2;
        const withFig = r.chance(0.6), see = withFig ? ' Its speed–time graph is shown.' : '';
        const tS = stepFor(t, [t]), vS = stepFor(v, [v]);
        const pts = shape === 'rect' ? [[0, v], [t, v]] : shape === 'up' ? [[0, 0], [t, v]] : [[0, v], [t, 0]];
        const figure = withFig ? grid([0, tFit(t, tS), 0, top(v, vS)], [tS, vS], [trip(pts), ...(shape === 'down' ? [] : [drop(t, v)])]) : undefined;
        const desc = shape === 'rect' ? `A ${veh} travels at a constant speed of $${v}$ m/s for $${t}$ seconds.`
          : shape === 'up' ? `A ${veh} accelerates uniformly from rest to $${v}$ m/s in $${t}$ seconds.`
            : `A ${veh} travelling at $${v}$ m/s decelerates uniformly and comes to rest in $${t}$ seconds.`;
        const ask = shape === 'rect' ? ' Find the distance it travels.' : shape === 'up' ? ' Find the distance it travels in this time.' : ' Find the distance it travels while slowing down.';
        return {
          level: 1, calc: false, prompt: desc + see + ask, ...(figure ? {figure} : {}),
          answer: {type: 'number', value: d, unit: 'm'},
          hint: shape === 'rect' ? 'Distance is the area under the speed–time graph. At a constant speed that area is a rectangle.'
            : 'Distance is the area under the speed–time graph. Here that area is a triangle: $\\frac{1}{2} \\times$ base $\\times$ height.',
          solution: shape === 'rect'
            ? [`The area under the graph is a rectangle, $${t}$ s wide and $${v}$ m/s high.`, `Distance $= ${v} \\times ${t} = ${num(d)}$ m`]
            : [`The area under the graph is a triangle with base $${t}$ s and height $${v}$ m/s.`, `Distance $= \\frac{1}{2} \\times ${t} \\times ${v} = ${num(d)}$ m`]
        };
      }
    },
    {
      // Distance while the speed changes steadily between two non-zero speeds (a trapezium)
      id: 'g-trapezium', level: 2,
      make(r) {
        const [veh, vTop] = r.pick(VEH);
        const u = r.int(2, vTop - 4);
        let v = r.int(u + 2, vTop);
        const t = r.pick([4, 5, 6, 8, 10, 12, 15, 20]);
        if (((u + v) * t) % 2) v = v < vTop ? v + 1 : v - 1;
        const up = r.chance(0.5), s0 = up ? u : v, s1 = up ? v : u, d = (u + v) * t / 2;
        const withFig = r.chance(0.6), more = r.pick([2, 3, 4]) * stepFor(t, [t]);
        const tS = stepFor(t + more, [t]), vS = stepFor(v, [u, v]);
        // with a graph, a steady stretch follows, so the student must pick out the right part of the area
        const figure = withFig ? grid([0, tFit(t + more, tS), 0, top(v, vS)], [tS, vS], [trip([[0, s0], [t, s1], [t + more, s1]]), drop(t, s1)]) : undefined;
        const prompt = withFig
          ? `The speed–time graph shows a ${veh} whose speed ${up ? 'increases' : 'decreases'} uniformly from $${s0}$ m/s to $${s1}$ m/s in the first $${t}$ seconds, then stays at $${s1}$ m/s. Find the distance it travels in the first $${t}$ seconds.`
          : `The speed of a ${veh} ${up ? 'increases' : 'decreases'} uniformly from $${s0}$ m/s to $${s1}$ m/s in $${t}$ seconds. Find the distance it travels in this time.`;
        return {
          level: 2, calc: false, prompt, ...(figure ? {figure} : {}),
          answer: {type: 'number', value: d, unit: 'm'},
          hint: 'The area under this part of the speed–time graph is a trapezium. Its parallel sides are the speeds at the start and the end.',
          solution: [`The area is a trapezium with parallel sides $${s0}$ and $${s1}$ and width $${t}$.`,
            `Distance $= \\frac{1}{2}(${s0} + ${s1}) \\times ${t} = ${num((u + v) / 2)} \\times ${t} = ${num(d)}$ m`]
        };
      }
    },
    {
      // A three-stage journey: total distance, average speed or deceleration
      id: 'g-journey', level: 2,
      make(r) {
        const [veh, vTop] = r.pick(VEH);
        const V = r.pick([6, 8, 10, 12, 14, 15, 16, 18, 20, 24, 25, 30].filter(x => x <= vTop));
        const t1 = r.pick([5, 10, 15, 20]);
        let t3 = r.pick([5, 10, 15, 20, 25, 30]);
        if ((V * (t1 + t3)) % 2) t3 += t3 < 30 ? 5 : -5;
        let mode = r.pick(['dist', 'avg', 'avg', 'decel']);
        const t2s = r.shuffle([10, 20, 30, 40, 50]);
        const dist = t2 => V * (t1 + 2 * t2 + t3) / 2;
        let t2 = t2s[0];
        if (mode === 'avg') {
          const ok = t2s.find(x => isHundredth(dist(x) / (t1 + x + t3)));
          if (ok === undefined) mode = 'dist'; else t2 = ok;
        }
        if (mode === 'decel' && !isHundredth(V / t3)) mode = 'dist';
        const T = t1 + t2 + t3, D = dist(t2), A1 = V * t1 / 2, A2 = V * t2, A3 = V * t3 / 2;
        const tS = T > 80 ? 20 : T > 50 ? 10 : 5, vS = stepFor(V, [V]);
        const figure = grid([0, tFit(T, tS), 0, top(V, vS)], [tS, vS], [trip([[0, 0], [t1, V], [t1 + t2, V], [T, 0]])]);
        const story = `A ${veh} accelerates uniformly from rest to $${V}$ m/s in $${t1}$ s, travels at $${V}$ m/s for $${t2}$ s, then decelerates uniformly to rest in $${t3}$ s. Its speed–time graph is shown.`;
        const areaLines = [`Distance $= \\frac{1}{2} \\times ${t1} \\times ${V} + ${t2} \\times ${V} + \\frac{1}{2} \\times ${t3} \\times ${V}$`,
          `$= ${num(A1)} + ${num(A2)} + ${num(A3)} = ${num(D)}$ m`];
        if (mode === 'decel') {
          return {
            level: 2, calc: false, prompt: `${story} Find the deceleration.`, figure,
            answer: {type: 'number', value: V / t3, unit: 'm/s²'},
            hint: 'Look at the last part of the graph. Deceleration is the speed lost divided by the time taken to lose it.',
            solution: [`In the last $${t3}$ s the speed falls from $${V}$ m/s to $0$.`, `Deceleration $= \\dfrac{${V}}{${t3}} = ${num(V / t3)}$ m/s²`]
          };
        }
        if (mode === 'avg') {
          return {
            level: 2, calc: false, prompt: `${story} Find the average speed for the whole journey.`, figure,
            answer: {type: 'number', value: D / T, unit: 'm/s'},
            hint: 'Average speed is the total distance divided by the total time. The distance is the area under the graph.',
            solution: [...areaLines, `Total time $= ${t1} + ${t2} + ${t3} = ${T}$ s`, `Average speed $= \\dfrac{${num(D)}}{${T}} = ${num(D / T)}$ m/s`]
          };
        }
        return {
          level: 2, calc: false, prompt: `${story} Find the total distance travelled.`, figure,
          answer: {type: 'number', value: D, unit: 'm'},
          hint: 'The distance is the area under the graph. Split it into two triangles and a rectangle, or use one trapezium.',
          solution: [...areaLines, `Check with one trapezium: $\\frac{1}{2}(${t2} + ${T}) \\times ${V} = ${num(D)}$ $\\checkmark$`]
        };
      }
    },
    {
      // Estimate a gradient from a tangent drawn on a curve: speed (distance–time) or acceleration (speed–time)
      id: 'g-tangent', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          // distance–time curve d = k t²; the tangent at t0 has gradient 2k t0
          const [k, t0s, tMax] = r.pick([[0.5, [2, 4, 6, 8], 10], [1, [2, 3, 4, 5, 6], 8], [2, [2, 3, 4], 6]]);
          const t0 = r.pick(t0s), m = 2 * k * t0, d0 = k * t0 * t0;
          const h1 = r.int(1, Math.floor(t0 / 2)), h2 = r.int(1, Math.min(3, tMax - t0));
          const P1 = [t0 - h1, d0 - m * h1], P2 = [t0 + h2, d0 + m * h2];
          const dMax = k * tMax * tMax, dS = stepFor(dMax, [P1[1], P2[1]]);
          const lo = Math.max(t0 / 2, P1[0] - 0.6), hi = Math.min(P2[0] + 0.6, tMax + 0.3);
          const ctx = r.pick([['A car pulls away from a junction.', 'car'], ['A ball rolls down a long slope.', 'ball'], ['A train leaves a station.', 'train'], ['A cyclist sets off from rest.', 'cyclist']]);
          return {
            level: 2, calc: false,
            prompt: `${ctx[0]} Its distance–time graph is the curve shown. The tangent to the curve at $t = ${t0}$ has been drawn: it passes through $(${P1[0]}, ${num(P1[1])})$ and $(${P2[0]}, ${num(P2[1])})$. Estimate the speed of the ${ctx[1]} when $t = ${t0}$ s.`,
            figure: grid([0, tMax + 0.5, 0, top(dMax, dS)], [1, dS], [{fn: `${k === 1 ? '' : k}x^2`, domain: [0, tMax], color: 'blue'},
              {seg: [[lo, m * (lo - t0) + d0], [hi, m * (hi - t0) + d0]], color: 'yellow', label: 'tangent'}, {point: [t0, d0], color: 'yellow'},
              {point: P1, color: 'pink'}, {point: P2, color: 'pink'}], [T_LAB, D_LAB]),
            answer: {type: 'number', value: m, unit: 'm/s'},
            hint: 'The speed at an instant is the gradient of the tangent there: rise over run between the two points on it.',
            solution: [`Gradient $= \\dfrac{${less(P2[1], P1[1])}}{${less(P2[0], P1[0])}} = \\dfrac{${num(P2[1] - P1[1])}}{${h1 + h2}}$`, `So the speed when $t = ${t0}$ s is about $${num(m)}$ m/s.`]
          };
        }
        // speed–time curve v = a t − b t² up to its peak, then steady; the tangent at t0 has gradient a − 2b t0
        const [a, b, who] = r.pick([[6, 1, 'sprinter'], [8, 1, 'motorbike'], [4, 0.5, 'runner'], [10, 1, 'car']]);
        const peak = a / (2 * b), vPeak = a * peak - b * peak * peak;
        const t0 = b === 0.5 ? 2 : r.int(1, peak - 1), s = a - 2 * b * t0, v0 = a * t0 - b * t0 * t0;
        const h1 = t0 >= 2 && r.chance(0.5) ? 1 : t0, h2 = r.int(1, 2);
        const P1 = [t0 - h1, v0 - s * h1], P2 = [t0 + h2, v0 + s * h2];
        const vMax = Math.max(vPeak, P2[1]), vS = stepFor(vMax, [P1[1], P2[1]]), tMax = peak + 2.5;
        const hi = Math.min(P2[0] + 0.5, tMax);
        return {
          level: 2, calc: false,
          prompt: `The speed–time graph of a ${who} for the first few seconds is the curve shown. The tangent to the curve at $t = ${t0}$ has been drawn: it passes through $(${P1[0]}, ${num(P1[1])})$ and $(${P2[0]}, ${num(P2[1])})$. Estimate the acceleration of the ${who} when $t = ${t0}$ s.`,
          figure: grid([0, tMax, 0, top(vMax, vS)], [1, vS], [{fn: `${a}x-${b === 1 ? '' : b}x^2`, domain: [0, peak], color: 'blue'},
            {seg: [[peak, vPeak], [tMax, vPeak]], color: 'blue'}, {seg: [P1, [hi, v0 + s * (hi - t0)]], color: 'yellow', label: 'tangent'},
            {point: [t0, v0], color: 'yellow'}, {point: P1, color: 'pink'}, {point: P2, color: 'pink'}]),
          answer: {type: 'number', value: s, unit: 'm/s²'},
          hint: 'On a speed–time graph the gradient is the acceleration. Find the gradient of the tangent from the two points.',
          solution: [`Gradient $= \\dfrac{${less(P2[1], P1[1])}}{${less(P2[0], P1[0])}} = \\dfrac{${num(P2[1] - P1[1])}}{${h1 + h2}}$`, `So the acceleration when $t = ${t0}$ s is about $${num(s)}$ m/s².`]
        };
      }
    },
    {
      // Matching units: a speed in km/h with a time in seconds or minutes
      id: 'g-units', level: 2,
      make(r) {
        const [veh, vTop] = r.pick(VEH);
        if (r.chance(0.5)) {
          const kmh = r.pick([18, 36, 54, 72, 90, 108].filter(x => x <= vTop * 3.6)), ms = kmh / 3.6;
          const t = r.pick([10, 12, 15, 20, 30, 40, 45, 60]), d = ms * t;
          return {
            level: 2, calc: false,
            prompt: `A ${veh} travels at a constant speed of $${kmh}$ km/h for $${t}$ seconds. How many metres does it travel?`,
            answer: {type: 'number', value: d, unit: 'm'},
            hint: 'Change the speed into metres per second first (divide by $3.6$), so that it matches the time in seconds.',
            solution: [`$${kmh}$ km/h $= ${kmh} \\div 3.6 = ${num(ms)}$ m/s`, `Distance $= ${num(ms)} \\times ${t} = ${num(d)}$ m`]
          };
        }
        const kmh = r.pick([24, 30, 36, 40, 48, 60, 72, 80, 90].filter(x => x <= vTop * 3.6));
        const mins = r.pick([5, 10, 15, 20, 30, 40, 45].filter(m => Number.isInteger(roundTo(kmh * m / 6, 6))));
        const d = kmh * mins / 60;
        return {
          level: 2, calc: false,
          prompt: `A ${veh} travels at a constant speed of $${kmh}$ km/h for $${mins}$ minutes. How far does it travel, in kilometres?`,
          answer: {type: 'number', value: d, unit: 'km'},
          hint: 'The speed is per hour, so write the time in hours before you multiply.',
          solution: [`$${mins}$ minutes $= \\dfrac{${mins}}{60}$ hours`, `Distance $= ${kmh} \\times \\dfrac{${mins}}{60} = ${num(d)}$ km`]
        };
      }
    },
    {
      // Exam-style: an unknown time or top speed from the total distance, or when a distance is reached
      id: 'g-unknown', level: 3,
      make(r) {
        const [veh, vTop] = r.pick(VEH);
        const mode = r.pick(['T', 'V', 'first']);
        const inKm = D => D % 100 === 0 && D >= 1000;
        if (mode === 'T') {
          const V = r.pick([8, 10, 12, 15, 16, 20, 24, 25].filter(x => x <= vTop));
          const t1 = r.pick([5, 10, 15, 20, 25, 30]);
          let t3 = r.pick([5, 10, 15, 20, 25, 30]);
          if ((V * (t1 + t3)) % 2) t3 += t3 < 30 ? 5 : -5;
          const T = r.pick([20, 30, 40, 45, 50, 60, 75, 80, 90, 100, 120]);
          const A = V * (t1 + t3) / 2, D = V * T + A, km = inKm(D) && r.chance(0.7);
          const Dtxt = km ? `$${num(D / 1000)}$ km` : `$${num(D)}$ m`;
          return {
            level: 3, calc: false,
            prompt: `A ${veh} accelerates uniformly from rest to $${V}$ m/s in $${t1}$ seconds. It travels at this speed for $T$ seconds, then decelerates uniformly to rest in $${t3}$ seconds. The sketch shows its speed–time graph. The total distance travelled is ${Dtxt}. Find $T$.`,
            figure: sketch([`$${t1}$`, `$${t1} + T$`, `$${t1 + t3} + T$`], `$${V}$`),
            answer: {type: 'number', value: T, unit: 's'},
            hint: 'Write the area of each piece (two triangles and a rectangle of width $T$), then set the total equal to the distance in metres.',
            solution: [...(km ? [`${Dtxt} $= ${num(D)}$ m`] : []),
              `Triangles: $\\frac{1}{2} \\times ${t1} \\times ${V} = ${num(V * t1 / 2)}$ and $\\frac{1}{2} \\times ${t3} \\times ${V} = ${num(V * t3 / 2)}$; rectangle: $${V}T$`,
              `$${V}T + ${num(A)} = ${num(D)}$, so $${V}T = ${num(V * T)}$ and $T = ${T}$`]
          };
        }
        if (mode === 'V') {
          const t1 = r.pick([5, 10, 15, 20, 30]), t2 = r.pick([20, 30, 40, 50, 60, 80]);
          let t3 = r.pick([5, 10, 15, 20, 30]);
          if ((t1 + t3) % 2) t3 += t3 < 30 ? 5 : -5;
          const V = r.pick([8, 10, 12, 14, 15, 16, 18, 20, 24, 25, 30].filter(x => x <= vTop));
          const T = t1 + t2 + t3, k = (t2 + T) / 2, D = k * V, km = inKm(D) && r.chance(0.7);
          const Dtxt = km ? `$${num(D / 1000)}$ km` : `$${num(D)}$ m`;
          return {
            level: 3, calc: false,
            prompt: `The sketch shows the speed–time graph of a ${veh}. It accelerates uniformly from rest for $${t1}$ s to a speed of $V$ m/s, travels at $V$ m/s until $t = ${t1 + t2}$ s, then decelerates uniformly to rest at $t = ${T}$ s. The total distance travelled is ${Dtxt}. Find $V$.`,
            figure: sketch([`$${t1}$`, `$${t1 + t2}$`, `$${T}$`], '$V$'),
            answer: {type: 'number', value: V, unit: 'm/s'},
            hint: 'The area under the graph is a trapezium of height $V$. Write its area in terms of $V$ and set it equal to the distance in metres.',
            solution: [...(km ? [`${Dtxt} $= ${num(D)}$ m`] : []),
              `The parallel sides are $${t1 + t2} - ${t1} = ${t2}$ (top) and $${T}$ (bottom): area $= \\frac{1}{2}(${t2} + ${T}) \\times V = ${num(k)}V$`,
              `$${num(k)}V = ${num(D)}$, so $V = ${V}$ m/s`]
          };
        }
        const V = r.pick([6, 8, 10, 12, 14, 15, 16, 18, 20].filter(x => x <= vTop));
        const t1 = r.pick([4, 5, 6, 8, 10, 12].filter(x => (V * x) % 2 === 0)), k = r.int(5, 30);
        const A1 = V * t1 / 2, X = A1 + V * k, tEnd = t1 + k + r.int(3, 6);
        const tS = stepFor(tEnd, [t1]), vS = stepFor(V, [V]);
        return {
          level: 3, calc: false,
          prompt: `A ${veh} starts from rest and accelerates uniformly to $${V}$ m/s in $${t1}$ seconds. It then continues at $${V}$ m/s, as shown in the speed–time graph. How long after the start has it travelled $${num(X)}$ m?`,
          figure: grid([0, tEnd + tS, 0, top(V, vS)], [tS, vS], [trip([[0, 0], [t1, V], [tEnd, V]]), drop(t1, V)]),
          answer: {type: 'number', value: t1 + k, unit: 's'},
          hint: 'First find how far it goes while accelerating. How long does the rest of the distance take at the steady speed?',
          solution: [`First $${t1}$ s: $\\frac{1}{2} \\times ${t1} \\times ${V} = ${num(A1)}$ m`,
            `Still to go: $${num(X)} - ${num(A1)} = ${num(X - A1)}$ m at $${V}$ m/s, which takes $${num(X - A1)} \\div ${V} = ${k}$ s`,
            `Time $= ${t1} + ${k} = ${t1 + k}$ s`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running example: a car between traffic lights, (0, 0) → (10, 20) → (40, 20) → (60, 0). Acceleration 2 m/s²,
  // deceleration 1 m/s², distance 100 + 600 + 200 = 900 m, average speed 15 m/s. Accelerating pink, steady yellow,
  // braking green; tangents yellow.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [0, 80, 0, 26], axes: true, grid: true, ticks: [10, 5], axisLabels: [T_LAB, V_LAB]},
        beats: [
          {say: 'A car pulls away from traffic lights, cruises, then brakes for the next lights. This speed-time graph tells the whole story.',
            do: [{title: 'Speed–time graphs'}, {draw: trip([[0, 0], [10, 20], [40, 20], [60, 0]], {id: 'J'})}, {text: 'A car between two sets of traffic lights.'}]},
          {say: 'Time runs along the bottom, in seconds. Speed goes up the side, in metres per second.',
            do: [{text: 'Across: time, in seconds.'}, {text: 'Up: speed, in metres per second.'}]},
          {say: 'One picture, two answers: the acceleration, from how steep it is, and the distance travelled, from the area underneath.',
            do: [{draw: {poly: [[0, 0], [10, 20], [40, 20], [60, 0]], id: 'A', color: 'green', fill: true}},
              {text: 'Steepness: **acceleration**', tone: 'accent'}, {text: 'Area underneath: **distance**', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Reading the shape',
        layout: 'split',
        figure: {view: [0, 80, 0, 26], axes: true, grid: true, ticks: [10, 5], axisLabels: [T_LAB, V_LAB]},
        beats: [
          {say: 'For the first ten seconds the line slopes up: the speed is increasing. The car is accelerating.',
            do: [{title: 'Reading the shape'}, {draw: [trip([[0, 0], [10, 20], [40, 20], [60, 0]]), {seg: [[0, 0], [10, 20]], id: 's1', color: 'pink'}]},
              {text: '$0$ to $10$ s: speeding up, **accelerating**'}]},
          {say: 'From ten to forty seconds the line is flat: a constant speed of twenty metres per second.',
            do: [{draw: {seg: [[10, 20], [40, 20]], id: 's2', color: 'yellow', label: '$20$ m/s', anchor: 'n'}}, {text: '$10$ to $40$ s: **constant speed**'}]},
          {say: 'Careful: flat does not mean stopped. That is true on a distance-time graph, but here the car is still doing twenty.',
            do: [{highlight: 's2'}, {text: 'Flat is **not** stopped: the height is the speed.', tone: 'warn'}]},
          {say: 'From forty to sixty seconds the line slopes down: the car is decelerating.',
            do: [{draw: {seg: [[40, 20], [60, 0]], id: 's3', color: 'green'}}, {text: '$40$ to $60$ s: slowing down, **decelerating**'}]},
          {say: 'At sixty seconds the graph meets the time axis. Speed zero: only now has the car stopped.',
            do: [{draw: {point: [60, 0], id: 'stop', color: 'pink'}}, {highlight: 'stop'}, {text: 'On the time axis: speed $0$, **at rest**', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Gradient is acceleration',
        layout: 'split',
        figure: {view: [0, 80, 0, 26], axes: true, grid: true, ticks: [10, 5], axisLabels: [T_LAB, V_LAB]},
        beats: [
          {say: 'Acceleration is how fast the speed changes. In the first ten seconds, the speed rises by twenty metres per second.',
            do: [{title: 'Gradient is acceleration'}, {draw: trip([[0, 0], [10, 20], [40, 20], [60, 0]])},
              {draw: [{seg: [[0, 0], [10, 0]], color: 'green', dashed: true}, {seg: [[10, 0], [10, 20]], color: 'pink', dashed: true, label: '$+20$', anchor: 'e'}]},
              {math: 'a = \\dfrac{\\text{change in speed}}{\\text{time taken}}', id: 'f'}]},
          {say: 'So the acceleration is twenty over ten: two metres per second, every second. We write two metres per second squared.',
            do: [{math: 'a = \\dfrac{20}{10} = 2\\text{ m/s}^2', id: 'a1'}, {box: 'a1'}]},
          {say: 'Change in speed over time is rise over run: the gradient. On a speed-time graph, gradient means acceleration.',
            do: [{text: 'Gradient $=$ acceleration', tone: 'good'}]},
          {say: 'Now the braking. In twenty seconds the speed falls by twenty, so the gradient is minus one.',
            do: [{draw: [{seg: [[40, 20], [60, 20]], color: 'green', dashed: true, label: '$20$ s', anchor: 'n'}, {seg: [[60, 20], [60, 0]], color: 'pink', dashed: true, label: '$-20$', anchor: 'w'}]},
              {math: 'a = \\dfrac{-20}{20} = -1\\text{ m/s}^2', id: 'a2'}]},
          {say: 'A negative gradient means slowing down. We say the deceleration is one metre per second squared.',
            do: [{math: '\\text{deceleration} = 1\\text{ m/s}^2', id: 'd', note: 'no minus sign'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Area is distance',
        layout: 'split',
        figure: {view: [0, 80, 0, 26], axes: true, grid: true, ticks: [10, 5], axisLabels: [T_LAB, V_LAB]},
        beats: [
          {say: 'Now distance. At a steady speed, distance is speed times time. Twenty metres per second for thirty seconds is six hundred metres.',
            do: [{title: 'Area is distance'}, {draw: trip([[0, 0], [10, 20], [40, 20], [60, 0]])},
              {draw: {rect: [[10, 0], 30, 20], id: 'R', color: 'yellow', fill: true, label: '$600$'}}, {math: '\\cyellow{20 \\times 30 = 600\\text{ m}}', id: 'm1'}]},
          {say: 'Twenty times thirty is also the area of this rectangle. So distance is the area under the graph.',
            do: [{highlight: 'R'}, {text: 'Distance $=$ area under the graph', tone: 'good'}]},
          {say: 'While accelerating, the speed averages ten metres per second. Ten seconds at ten is a hundred metres: the area of the triangle.',
            do: [{draw: {poly: [[0, 0], [10, 0], [10, 20]], id: 'T1', color: 'pink', fill: true}}, {math: '\\cpink{\\tfrac{1}{2} \\times 10 \\times 20 = 100\\text{ m}}', id: 'm2'}]},
          {say: 'Braking is another triangle: a half, times twenty, times twenty, which is two hundred metres.',
            do: [{draw: {poly: [[40, 0], [60, 0], [40, 20]], id: 'T2', color: 'green', fill: true, label: '$200$'}}, {math: '\\cgreen{\\tfrac{1}{2} \\times 20 \\times 20 = 200\\text{ m}}', id: 'm3'}]},
          {say: 'Add the pieces: one hundred, plus six hundred, plus two hundred. The car travels nine hundred metres.',
            do: [{math: '100 + 600 + 200 = 900\\text{ m}', id: 'tot'}, {box: 'tot'}]},
          {say: 'A classic mistake: top speed times total time, twenty times sixty. Twelve hundred is too big: it counts these orange corners.',
            do: [{draw: [{poly: [[0, 0], [0, 20], [10, 20]], id: 'c1', color: 'orange', fill: true, dashed: true}, {poly: [[40, 20], [60, 20], [60, 0]], id: 'c2', color: 'orange', fill: true, dashed: true}]},
              {math: '20 \\times 60 = 1200', id: 'w', note: 'wrong: not top speed all the time'}, {strike: 'w'}]},
          {say: 'Average speed is total distance over total time: nine hundred over sixty, which is fifteen metres per second.',
            do: [{fade: 'c1'}, {fade: 'c2'}, {math: '\\text{average speed} = \\dfrac{900}{60} = 15\\text{ m/s}', id: 'avg'}, {box: 'avg'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [0, 8.5, 0, 13], axes: true, grid: true, ticks: [1, 2], axisLabels: [T_LAB, V_LAB]},
        beats: [
          {say: 'Your turn. A cyclist speeds up steadily from four to ten metres per second in six seconds.',
            do: [{title: 'Your turn'}, {draw: [trip([[0, 4], [6, 10]]), drop(6, 10)]}, {text: 'Speed: $4$ m/s to $10$ m/s in $6$ s.'}]},
          {say: 'Find her acceleration, and the distance she travels in those six seconds.',
            do: [{try: 'Find the acceleration and the distance travelled.', seconds: 8}]},
          {say: 'The speed changes by six in six seconds: one metre per second squared. Not ten over six, because she started at four.',
            do: [{answer: 'Acceleration $= \\dfrac{10 - 4}{6} = 1$ m/s²'}]},
          {say: 'The distance is the area, a trapezium. A half, times four plus ten, times six, is forty-two metres.',
            do: [{draw: {poly: [[0, 0], [0, 4], [6, 10], [6, 0]], color: 'green', fill: true, label: '$42$'}}, {math: '\\tfrac{1}{2}(4 + 10) \\times 6 = 42\\text{ m}', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [0, 170, 0, 27], axes: true, grid: false, ticks: [0, 0], axisLabels: [T_LAB, V_LAB]},
        beats: [
          {say: 'Exam style. A train accelerates from rest to twenty metres per second in T seconds, holds that speed for fifty seconds, then takes thirty to stop.',
            do: [{title: 'Exam-style'},
              {draw: [trip([[0, 0], [35, 20], [85, 20], [115, 0]]), {seg: [[0, 20], [35, 20]], color: 'muted', dashed: true}, {seg: [[85, 20], [115, 20]], color: 'muted', dashed: true},
                drop(35, 20), drop(85, 20), {label: [17, 20], text: '$T$ s', anchor: 'n'}, {label: [60, 20], text: '$50$ s', anchor: 'n'}, {label: [100, 20], text: '$30$ s', anchor: 'n'},
                {label: [0, 20], text: '$20$', anchor: 'w'}]},
              {text: 'Rest to $20$ m/s in $T$ s; $50$ s steady; $30$ s to stop. (Not to scale.)'}]},
          {say: 'The journey is one point eight kilometres. Find T. The areas come out in metres: eighteen hundred.',
            do: [{math: '1.8\\text{ km} = 1800\\text{ m}', id: 'km', note: 'find $T$'}]},
          {say: 'Split the area. The first triangle has base T and height twenty, so its area is ten T.',
            do: [{draw: {poly: [[0, 0], [35, 0], [35, 20]], color: 'pink', fill: true, label: '$10T$'}}, {math: '\\cpink{\\tfrac{1}{2} \\times T \\times 20 = 10T}', id: 'p1'}]},
          {say: 'The rectangle is fifty times twenty, one thousand. The last triangle is a half, times thirty, times twenty: three hundred.',
            do: [{draw: [{rect: [[35, 0], 50, 20], color: 'yellow', fill: true, label: '$1000$'}, {poly: [[85, 0], [115, 0], [85, 20]], color: 'green', fill: true}]},
              {math: '\\cyellow{50 \\times 20 = 1000}', id: 'p2'}, {math: '\\cgreen{\\tfrac{1}{2} \\times 30 \\times 20 = 300}', id: 'p3'}]},
          {say: 'Together, the areas make the distance: ten T plus thirteen hundred equals eighteen hundred.',
            do: [{fade: 'km'}, {math: '10T + 1300 = 1800', id: 'eq'}]},
          {say: 'Take away thirteen hundred: ten T is five hundred. So T is fifty seconds.',
            do: [{math: '10T = 500 \\quad\\Rightarrow\\quad T = 50\\text{ s}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Sense check: the acceleration is twenty over fifty, zero point four metres per second squared. Sensible for a train.',
            do: [{fade: 'p1'}, {fade: 'p2'}, {fade: 'p3'}, {math: 'a = \\dfrac{20}{50} = 0.4\\text{ m/s}^2', id: 'chk', note: 'sensible for a train'}]}
        ]
      },
      {
        chapter: 'Curves and tangents',
        layout: 'split',
        figure: {view: [0, 12, 0, 52], axes: true, grid: true, ticks: [1, 10], axisLabels: [T_LAB, D_LAB]},
        beats: [
          {say: 'This distance-time graph curves upwards: each second the car covers more ground, so it is speeding up.',
            do: [{title: 'Curves and tangents'}, {draw: {fn: '0.5x^2', domain: [0, 10], id: 'C', color: 'blue'}}, {text: 'Distance–time graph: gradient $=$ speed'}]},
          {say: 'Speed is the gradient, but it keeps changing. To find it at six seconds, draw a tangent: a straight line just touching the curve there.',
            do: [{draw: {point: [6, 18], id: 'P', color: 'yellow'}}, {draw: {fn: '6x-18', domain: [3, 9], id: 'tan', color: 'yellow', label: 'tangent', labelAt: 4.5, anchor: 'w'}}]},
          {say: 'Pick two points on the tangent, far apart and easy to read: three, zero, and eight, thirty.',
            do: [{draw: [{point: [3, 0], color: 'pink'}, {point: [8, 30], color: 'pink'},
              {seg: [[3, 0], [8, 0]], color: 'green', dashed: true, label: '$5$', anchor: 'n'}, {seg: [[8, 0], [8, 30]], color: 'pink', dashed: true, label: '$30$', anchor: 'e'}]},
            {math: '(3, 0) \\text{ and } (8, 30)', id: 'pts'}]},
          {say: 'Thirty over five is six. So at six seconds the car is doing about six metres per second.',
            do: [{math: '\\text{speed} \\approx \\dfrac{30}{5} = 6\\text{ m/s}', id: 's'}, {box: 's'}]},
          {say: 'That is an estimate: a tangent by eye is never perfect. On a curved speed-time graph, the same method gives the acceleration.',
            do: [{text: 'A tangent drawn by eye gives an **estimate**.', tone: 'muted'}, {text: 'Speed–time curve: tangent gradient $=$ acceleration', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [0, 80, 0, 26], axes: true, grid: true, ticks: [10, 5], axisLabels: [T_LAB, V_LAB]},
        beats: [
          {say: 'To recap. The gradient is the acceleration; negative means decelerating. Flat means a steady speed, not stopped.',
            do: [{title: 'Recap'}, {draw: trip([[0, 0], [10, 20], [40, 20], [60, 0]])},
              {text: 'Gradient $=$ acceleration (negative: deceleration)'}, {text: 'Flat $=$ steady speed, **not** stopped'}]},
          {say: 'The area under the graph is the distance. Split it into rectangles and triangles, and keep the units consistent.',
            do: [{draw: {poly: [[0, 0], [10, 20], [40, 20], [60, 0]], color: 'green', fill: true, label: '$900$ m'}}, {text: 'Area $=$ distance: rectangles, triangles, trapezia'}]},
          {say: 'For a curve, draw a tangent and find its gradient. Now try the practice questions.',
            do: [{text: 'Curve: gradient of a tangent (an estimate)'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
