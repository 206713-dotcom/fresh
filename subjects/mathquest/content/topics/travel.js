// Travel and conversion graphs (0580 C2.9 with C1.12.3; 0607 C1.11): reading distance–time graphs (going away,
// stopped, coming back), gradient as speed (minutes → hours), average speed for a whole journey with stops, two
// journeys on one graph, drawing a travel graph from a description, and conversion graphs (through the origin, and
// with a fixed charge: intercept and gradient as a rate). Speed–time graphs, acceleration, the area under a graph and
// tangents are Extended (E2.9) and belong to `motion-graphs`.
import {tex, roundTo} from '../../js/gen.js';

// Helpers
const two = n => String(n).padStart(2, '0');
/** Minutes after midnight → '10:30'. */
const clock = T => `${two(Math.floor(T / 60) % 24)}:${two(T % 60)}`;
/** Accepted typings of a clock time: 10:30, 1030, 10.30, 1030 hrs, 10:30 am, 10.30 a.m. (and 9:05 for 09:05). */
function accClock(T) {
  const h = Math.floor(T / 60) % 24, M = two(T % 60), H = two(h), k = h % 12 || 12;
  const out = new Set([`${H}:${M}`, `${H}${M}`, `${H}.${M}`, `${H}${M} hrs`, `${H}${M} hours`, `${H}:${M} hrs`]);
  if (h < 10) for (const x of [`${h}:${M}`, `${h}.${M}`, `${h}${M}`]) out.add(x);
  for (const tg of (h < 12 ? ['am', 'a.m.'] : ['pm', 'p.m.'])) for (const sep of [':', '.']) out.add(`${k}${sep}${M} ${tg}`);
  return [...out];
}
/** A distance–time (or any practical) graph for a practice card. */
const grid = (view, ticks, items, axisLabels = ['t', 'd']) => ({view, axes: true, grid: true, ticks, axisLabels, items});
/** A journey drawn as straight pieces through the corner points. */
const trip = (pts, color = 'blue', extra = {}) => ({poly: pts, open: true, color, ...extra});
const NAMES = [['Ravi', 'he', 'his'], ['Amira', 'she', 'her'], ['Chen', 'he', 'his'], ['Farah', 'she', 'her'], ['Kofi', 'he', 'his'],
  ['Lena', 'she', 'her'], ['Omar', 'he', 'his'], ['Priya', 'she', 'her'], ['Wei', 'he', 'his'], ['Zara', 'she', 'her']];
const cap = s => s[0].toUpperCase() + s.slice(1);
/** Whole minutes from 10 to 90 (steps of 10) that give a speed 60d/m inside [lo, hi] km/h. */
const legTimes = (d, [lo, hi]) => [10, 20, 30, 40, 50, 60, 70, 80, 90].filter(m => 60 * d / m >= lo - 1e-9 && 60 * d / m <= hi + 1e-9);
/** "d ÷ m/60 = d × 60/m = v" for a speed from minutes. */
const speedLine = (d, m, v) => (m === 60 ? `$60$ minutes is $1$ hour, so the speed is $${tex.num(d)}$ km/h.`
  : `Speed $= ${tex.num(d)} \\div \\frac{${m}}{60} = ${tex.num(d)} \\times \\frac{60}{${m}} = ${tex.num(v)}$ km/h`);
const isTenth = x => Number.isInteger(roundTo(x * 10, 6));

// Journeys out, a stop, and back (reading generator) — speeds kept realistic for each way of travelling.
const MODES = [
  {verb: 'walks', places: ['the shop', 'the library', 'the post office', 'the park'], D: [2, 3, 4], v: [3, 6], dy: 0.5},
  {verb: 'cycles', places: ['the lake', 'the beach', 'the café', 'the sports centre'], D: [6, 8, 10, 12], v: [10, 24], dy: 1},
  {verb: 'drives', places: ['the airport', 'the shopping centre', 'the coast', 'the farm shop'], D: [20, 30, 40, 50], v: [30, 60], dy: 5}
];

// Legs with whole-number minutes (steps of 10) and a distance on the grid, for the stage-speed generator.
const LEGS = [
  {verb: 'walks', v: [3, 4, 4.5, 5, 6], dy: 0.5},
  {verb: 'cycles', v: [12, 15, 16, 18, 20, 24], dy: 1},
  {verb: 'drives', v: [30, 36, 40, 45, 48, 60, 72], dy: 5}
].map(L => ({...L, combos: L.v.flatMap(v => [10, 20, 30, 40, 50, 60].map(m => ({m, v, d: roundTo(v * m / 60, 6)})))
  .filter(c => Number.isInteger(roundTo(c.d / L.dy, 6)) && c.d > 0)}));

// Conversion graphs through the origin: every x grid line meets the line on a y grid line.
const CONV = [
  {xn: 'miles', yn: 'kilometres', xl: '\\text{miles}', yl: '\\text{km}', xs: 5, ys: 8, xu: 'miles', yu: 'km',
    xw: n => `$${tex.num(n)}$ miles`, yw: n => `$${tex.num(n)}$ km`, one: 'mile'},
  {xn: 'kilograms', yn: 'pounds', xl: '\\text{kg}', yl: '\\text{lb}', xs: 5, ys: 11, xu: 'kg', yu: 'lb',
    xw: n => `$${tex.num(n)}$ kg`, yw: n => `$${tex.num(n)}$ lb`, one: 'kilogram'},
  {xn: 'US dollars', yn: 'ringgit', xl: '\\text{dollars}', yl: '\\text{RM}', xs: 10, ys: 45, xu: '$', yu: 'RM',
    xw: n => `\\$${tex.num(n)}`, yw: n => `RM ${tex.num(n)}`, one: 'dollar'},
  {xn: 'gallons', yn: 'litres', xl: '\\text{gallons}', yl: '\\text{litres}', xs: 2, ys: 9, xu: 'gallons', yu: 'litres',
    xw: n => `$${tex.num(n)}$ gallons`, yw: n => `$${tex.num(n)}$ litres`, one: 'gallon'}
];
const convFig = c => grid([0, 10 * c.xs, 0, 10 * c.ys], [c.xs, c.ys], [{seg: [[0, 0], [10 * c.xs, 10 * c.ys]], color: 'blue'}], [c.xl, c.yl]);

// Two journeys towards each other, crossing on a grid point; enumerated once (pure).
const MEET_CTX = [
  {A: 'a cyclist', B: 'a car', a: 'cyclist', b: 'car', vA: [10, 24], vB: [30, 90]},
  {A: 'a walker', B: 'a cyclist', a: 'walker', b: 'cyclist', vA: [3, 6], vB: [10, 24]},
  {A: 'a lorry', B: 'a car', a: 'lorry', b: 'car', vA: [30, 60], vB: [45, 90]},
  {A: 'a jogger', B: 'a cyclist', a: 'jogger', b: 'cyclist', vA: [6, 12], vB: [12, 24]}
];
const MEETS = MEET_CTX.map(ctx => {
  const out = [];
  for (const D of [6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 48, 60]) for (let TA = 40; TA <= 140; TA += 10) for (const s of [10, 20, 30, 40]) {
    for (let TB = s + 20; TB <= 140; TB += 10) {
      const tm = TA * TB / (TA + TB - s);
      if (!Number.isInteger(roundTo(tm, 6)) || roundTo(tm, 6) % 10 !== 0) continue;
      const dm = roundTo(D * tm / TA, 6), vA = roundTo(60 * D / TA, 6), vB = roundTo(60 * D / (TB - s), 6);
      if (!Number.isInteger(dm) || !Number.isInteger(vA) || !Number.isInteger(vB) || dm === 0 || dm === D) continue;
      if (vA < ctx.vA[0] || vA > ctx.vA[1] || vB < ctx.vB[0] || vB > ctx.vB[1]) continue;
      const dy = [1, 2, 3, 4, 5, 6, 10].find(k => D % k === 0 && dm % k === 0 && D / k <= 12);
      if (!dy) continue;
      out.push({D, TA, s, TB, tm: roundTo(tm, 6), dm, vA, vB, dy});
    }
  }
  return {ctx, list: out};
}).filter(m => m.list.length);

// Graphs with a fixed charge: cost = F + R × amount.
const CHARGES = [
  {what: 'hiring a plumber for $h$ hours', x: 'h', unit1: 'hour', units: 'hours', xt: 1, yt: 10, F: [20, 30, 40, 50], R: [10, 15, 20, 25], xmax: [4, 5, 6], fixed: 'a fixed call-out charge'},
  {what: 'hiring a car for $n$ days', x: 'n', unit1: 'day', units: 'days', xt: 1, yt: 20, F: [20, 40, 60], R: [20, 30, 40], xmax: [4, 5, 6], fixed: 'a fixed booking fee'},
  {what: 'a taxi ride of $k$ km', x: 'k', unit1: 'km', units: 'km', xt: 2, yt: 4, F: [4, 8], R: [2, 4], xmax: [8, 10], fixed: 'a fixed starting charge'},
  {what: 'a gym membership for $m$ months', x: 'm', unit1: 'month', units: 'months', xt: 1, yt: 50, F: [50, 100, 150], R: [50, 100], xmax: [4, 5, 6], fixed: 'a joining fee'}
].map(c => ({...c, combos: c.F.flatMap(F => c.R.flatMap(R => c.xmax.map(xmax => ({F, R, xmax}))))
  .filter(({F, R, xmax}) => (F + R * xmax) / c.yt <= 13 && F % c.yt === 0 && (R * c.xt) % c.yt === 0)}));

// Exam-style plans: a trip out, a stop, and back, with clock times.
const PLANS = [
  {verb: 'walks', D: [2, 3, 4, 5, 6], v: [3, 4, 5, 6], places: ['a market', 'the museum', 'a friend’s house']},
  {verb: 'cycles', D: [6, 8, 9, 10, 12, 15, 16, 18, 20], v: [10, 12, 15, 16, 18, 20, 24], places: ['a lake', 'the beach', 'a farm']},
  {verb: 'drives', D: [20, 24, 30, 36, 40, 45, 48, 60], v: [30, 40, 45, 48, 60, 72, 80], places: ['the airport', 'a hotel', 'the coast']}
];

// Static figures (shared by a few questions, as in an exam paper).
const RAVI = grid([0, 90, 0, 2.5], [10, 0.5], [trip([[0, 0], [30, 2], [40, 2], [80, 0]])]);
const PLUMBER = grid([0, 5, 0, 100], [1, 10], [{seg: [[0, 20], [5, 95]], color: 'blue'}], ['h', 'C']);
const MEET = grid([0, 130, 0, 32], [10, 2], [{seg: [[0, 0], [120, 30]], color: 'blue', label: 'cyclist', anchor: 'se'}, {seg: [[20, 30], [50, 0]], color: 'orange', label: 'car', anchor: 'w'}]);

export default {
  id: 'travel',
  title: 'Travel and conversion graphs',
  unit: 'algebra',
  tier: 'core',
  requires: ['graphs', 'rates-time'],
  syllabus: {'0580': ['C2.9', 'C1.12'], '0607': ['C1.11']},
  summary: 'Read journeys from distance–time graphs, find speeds from gradients and average speeds, and use conversion graphs.',

  learn: {
    intro: 'Sat-navs, timetables and fitness apps all turn journeys into graphs. Once you can read one, a single picture tells you where someone was, when they stopped and how fast they were going. Conversion graphs do the same job for units and currencies.',
    sections: [
      {
        title: 'Reading a distance–time graph',
        body: [
          'A **distance–time graph** (a travel graph) shows a journey. Time goes across the horizontal axis and the distance from the starting point goes up the vertical axis, so every point on the line says how far away someone was at that moment.',
          'A line going up means moving away from the start. A **horizontal** line means the distance is not changing: the traveller has stopped. A line going down means coming back towards the start, and when it reaches the time axis they are back where they began.'
        ],
        tip: 'A travel graph is not a picture of the road. A line sloping down does not mean going downhill: it means getting closer to the start.'
      },
      {
        title: 'The gradient is the speed',
        body: [
          'Speed is distance ÷ time. On a distance–time graph that is exactly the gradient of the line: how far it rises (or falls) divided by how far it runs across. A steeper line means a faster speed, a straight line means a **constant speed**, and a horizontal line has gradient $0$, so the speed is $0$.',
          'Watch the units. For a speed in km/h, the time must be in hours, so divide minutes by $60$. For example, $12$ km in $40$ minutes: $40$ min $= \\frac{40}{60} = \\frac{2}{3}$ h, so the speed is $12 \\div \\frac{2}{3} = 18$ km/h.'
        ],
        formula: '\\text{speed} = \\dfrac{\\text{change in distance}}{\\text{change in time}}',
        tip: 'Quick check: $12$ km in $40$ minutes is $6$ km every $20$ minutes, so $18$ km in a full hour.'
      },
      {
        title: 'Average speed for a whole journey',
        body: [
          'The **average speed** for a journey is the total distance divided by the total time. The total time runs from the start of the journey to the very end, **including any stops**.',
          'For a journey there and back, the total distance is both ways added together. Do not take the mean of the separate speeds: the parts usually last different lengths of time, and a stop has no speed of its own to put in a mean.'
        ],
        formula: '\\text{average speed} = \\dfrac{\\text{total distance}}{\\text{total time}}',
        tip: 'A stop drags the average down. Maya rode at $18$ km/h and $24$ km/h, but with a $20$-minute rest her average speed was only $16$ km/h.'
      },
      {
        title: 'Conversion graphs',
        body: [
          'A **conversion graph** is a straight line that changes one unit into another: miles into kilometres, kilograms into pounds, dollars into ringgit. Find the amount on one axis, go to the line, then across (or down) to read the other axis.',
          'When the line passes through $(0, 0)$, the two amounts are in direct proportion, so you can scale up for values off the graph: $50$ miles $= 80$ km, so $200$ miles $= 4 \\times 80 = 320$ km. The gradient is the conversion rate: $\\frac{80}{50} = 1.6$ km per mile.',
          'Some practical graphs do not start at $(0, 0)$, such as a plumber’s bill with a call-out charge. The value where the line meets the vertical axis is the fixed charge, and the gradient is the rate per hour. You cannot double values on these graphs.'
        ],
        tip: 'Before you scale up, check that the line goes through $(0, 0)$. If it starts higher up, use the fixed charge plus the rate.'
      }
    ],
    keyFacts: [
      {label: 'Speed from a distance–time graph', tex: '\\text{speed} = \\text{gradient} = \\dfrac{\\text{change in distance}}{\\text{change in time}}'},
      {label: 'Horizontal line on a distance–time graph', tex: '\\text{gradient } 0:\\ \\text{stopped}'},
      {label: 'Average speed (stops included)', tex: '\\text{average speed} = \\dfrac{\\text{total distance}}{\\text{total time}}'},
      {label: 'Minutes into hours', tex: '\\text{hours} = \\text{minutes} \\div 60'},
      {label: 'Conversion graph through $(0, 0)$: the rate is the gradient', tex: '\\dfrac{80 \\text{ km}}{50 \\text{ miles}} = 1.6 \\text{ km per mile}'}
    ]
  },

  examples: [
    {
      title: 'Reading a travel graph',
      level: 1,
      question: 'Maya cycles from home to a lake, rests, and cycles home. Her distance–time graph (time $t$ in minutes, distance from home $d$ in km) is three straight lines: from $(0, 0)$ to $(40, 12)$, from $(40, 12)$ to $(60, 12)$, and from $(60, 12)$ to $(90, 0)$. How far away is the lake, how long does she rest, and how long is she away from home?',
      steps: [
        {text: 'The highest point of the graph is the furthest she gets from home, so that is the lake.', tex: 'd = 12 \\text{ km}'},
        {text: 'The horizontal line is the rest: time passes but her distance from home does not change. It runs from $t = 40$ to $t = 60$.', tex: '60 - 40 = 20 \\text{ minutes}'},
        {text: 'She is home again when the graph comes back down to $d = 0$, at $t = 90$.', tex: '90 \\text{ minutes} = 1 \\text{ h } 30 \\text{ min}'}
      ],
      answer: 'The lake is $12$ km away; she rests for $20$ minutes and is away for $90$ minutes ($1$ hour $30$ minutes).'
    },
    {
      title: 'Speeds from the gradient',
      level: 2,
      question: 'For Maya’s ride above, find her speed in km/h on the way to the lake and on the way home. Which part of the ride was faster?',
      steps: [
        {text: 'Speed is the gradient: distance ÷ time. Going out, she covers $12$ km in $40$ minutes. The speed is wanted in km/h, so change the time into hours.', tex: '40 \\text{ min} = \\tfrac{40}{60} \\text{ h} = \\tfrac{2}{3} \\text{ h}'},
        {text: 'Now divide the distance by the time in hours.', tex: '12 \\div \\tfrac{2}{3} = 12 \\times \\tfrac{3}{2} = 18 \\text{ km/h}'},
        {text: 'Coming home, she covers the same $12$ km in $90 - 60 = 30$ minutes, which is half an hour.', tex: '12 \\div 0.5 = 24 \\text{ km/h}'},
        {text: 'Check with the picture: the line home is steeper than the line out, so the ride home should be the faster part. It is.'}
      ],
      answer: '$18$ km/h on the way out and $24$ km/h on the way home: the ride home was faster.'
    },
    {
      title: 'Exam-style: drawing a travel graph',
      level: 3,
      question: 'Leo leaves home at 09:00. He cycles at $20$ km/h for $45$ minutes, stops for $15$ minutes, then cycles home at $30$ km/h. (a) Draw a distance–time graph of his journey. (b) At what time does he get home? (c) Calculate his average speed for the whole journey.',
      steps: [
        {text: 'Distance = speed × time, with the time in hours: $45$ minutes is $\\frac{3}{4}$ of an hour.', tex: '20 \\times \\tfrac{3}{4} = 15 \\text{ km}'},
        {text: 'With $t$ in minutes after 09:00, the first line goes from $(0, 0)$ to $(45, 15)$. The stop keeps him $15$ km from home, so it is a horizontal line from $(45, 15)$ to $(60, 15)$.'},
        {text: 'The time to get home is distance ÷ speed.', tex: '15 \\div 30 = 0.5 \\text{ h} = 30 \\text{ min}'},
        {text: 'So the last line goes down from $(60, 15)$ to $(90, 0)$. Ninety minutes after 09:00 is 10:30.', tex: '09{:}00 + 1 \\text{ h } 30 \\text{ min} = 10{:}30'},
        {text: 'Average speed uses the total distance, there and back, and the total time including the stop.', tex: '\\dfrac{15 + 15}{1.5} = \\dfrac{30}{1.5} = 20 \\text{ km/h}'}
      ],
      answer: '(b) He gets home at 10:30. (c) His average speed is $20$ km/h.'
    }
  ],

  mistakes: [
    {
      wrong: 'Dividing by the time in minutes and calling it km/h: $12$ km in $30$ minutes gives $12 \\div 30 = 0.4$ km/h.',
      right: 'Change the time into hours first: $30$ min $= 0.5$ h, so the speed is $12 \\div 0.5 = 24$ km/h.',
      why: '$12 \\div 30 = 0.4$ is kilometres per **minute**. There are $60$ minutes in an hour, so that is $0.4 \\times 60 = 24$ km/h. Sense check: $0.4$ km/h is far slower than walking.'
    },
    {
      wrong: 'Reading the graph as a picture of the road: a horizontal line means “riding along flat ground” and a line sloping down means “going downhill”.',
      right: 'A horizontal line means the distance is not changing, so the traveller has stopped. A line going down means getting closer to the start.',
      why: 'The vertical axis is the distance from the start, not the height of the ground. If the distance stays at $12$ km for $20$ minutes, the traveller cannot have moved.'
    },
    {
      wrong: 'Finding the average speed as the mean of the speeds, $\\frac{18 + 24}{2} = 21$ km/h, or leaving the stop out of the total time.',
      right: 'Total distance ÷ total time, stops included: $24$ km in $90$ minutes $= 1.5$ h gives $24 \\div 1.5 = 16$ km/h.',
      why: 'Each speed was kept up for a different length of time, and the rest still counts as time on the journey. Check: at $21$ km/h for $1.5$ hours she would cover $31.5$ km, but she only rode $24$ km.'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The graph shows Ravi’s walk from home to a shop and back. His distance from home is $d$ km, $t$ minutes after he sets off. For how many minutes does Ravi stay at the shop?',
      figure: RAVI,
      answer: {type: 'number', value: 10, unit: 'min'},
      hint: 'While Ravi is in the shop, his distance from home does not change. Which part of the graph shows that?',
      solution: ['He is at the shop while the graph is horizontal, from $t = 30$ to $t = 40$.', '$40 - 30 = 10$ minutes']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'On a distance–time graph, what does a horizontal line show?',
      answer: {type: 'mcq', choices: ['The traveller has stopped', 'The traveller is moving at a steady speed', 'The traveller is on flat ground', 'The traveller is heading back to the start'], correct: 0,
        why: {1: 'A steady speed gives a straight line that slopes. A horizontal line has gradient $0$, so the speed is $0$.',
          2: 'The graph is not a picture of the road: the vertical axis is the distance from the start, not the height of the ground.',
          3: 'Heading back makes the distance smaller, so the line would slope down instead of staying level.'}},
      hint: 'Along a horizontal line, time goes on. What happens to the distance?',
      solution: ['Along a horizontal line, the distance from the start stays the same while time passes.', 'So the traveller is not moving: they have stopped (speed $0$).']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The graph shows a coach journey: the distance from the depot is $d$ km, $t$ hours after the coach sets off. Find the speed of the coach during the first $2$ hours.',
      figure: grid([0, 4.5, 0, 240], [0.5, 20], [trip([[0, 0], [2, 100], [2.5, 100], [4, 220]])]),
      answer: {type: 'number', value: 50, unit: 'km/h'},
      hint: 'Speed is distance ÷ time. Read how far the coach has gone when $t = 2$.',
      solution: ['At $t = 2$ the graph is at $d = 100$: $100$ km in $2$ hours.', 'Speed $= 100 \\div 2 = 50$ km/h']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The conversion graph changes kilograms (kg) into pounds (lb). Use the graph to change $35$ kg into pounds.',
      figure: convFig(CONV[1]),
      answer: {type: 'number', value: 77, unit: 'lb'},
      hint: 'Go up from $35$ on the kg axis to the line, then across to the pounds axis.',
      solution: ['Up from $35$ kg to the line, then across: $77$ lb.', 'Check: $50$ kg $= 110$ lb, so $1$ kg $= 2.2$ lb, and $35 \\times 2.2 = 77$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The conversion graph changes US dollars into Malaysian ringgit (RM). Use the graph to change RM 315 into dollars.',
      figure: convFig(CONV[2]),
      answer: {type: 'number', value: 70, unit: '$'},
      hint: 'This time start on the RM axis, go across to the line, then down to the dollars axis.',
      solution: ['Across from RM 315 to the line, then down: \\$70.', 'Check: \\$100 $=$ RM 450, so \\$1 $=$ RM 4.50, and $70 \\times 4.5 = 315$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'The graph shows a bus journey: the distance from the bus station is $d$ km, $t$ minutes after the bus leaves. Find the speed of the bus between $t = 18$ and $t = 30$, in km/h.',
      figure: grid([0, 36, 0, 18], [6, 3], [trip([[0, 0], [12, 6], [18, 6], [30, 15]])]),
      answer: {type: 'number', value: 45, unit: 'km/h'},
      hint: 'Read how far the bus goes in that time, then change the minutes into hours before you divide.',
      solution: ['From $t = 18$ to $t = 30$ the bus goes from $6$ km to $15$ km: $9$ km in $12$ minutes.', '$12$ min $= \\frac{12}{60} = 0.2$ h', 'Speed $= 9 \\div 0.2 = 45$ km/h']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The graph shows a cyclist’s distance from home, $d$ km, $t$ minutes after setting off. During which part of the journey is the cyclist travelling fastest?',
      figure: grid([0, 100, 0, 14], [10, 1], [trip([[0, 0], [30, 9], [40, 9], [50, 13], [90, 0]])]),
      answer: {type: 'mcq', choices: ['From $t = 40$ to $t = 50$', 'From $t = 50$ to $t = 90$', 'From $t = 0$ to $t = 30$', 'From $t = 30$ to $t = 40$'], correct: 0,
        why: {1: 'This is the longest line, but length is not speed. It falls $13$ km in $40$ minutes, which is $19.5$ km/h.',
          2: 'This part goes $9$ km in $30$ minutes, which is $18$ km/h. Speed is how steep the line is, and another part is steeper.',
          3: 'A horizontal line does not mean a steady speed: the distance is not changing, so the cyclist has stopped.'}},
      hint: 'Speed is the gradient, so look for the steepest line. Check by working out each speed.',
      solution: ['$t = 0$ to $30$: $9$ km in $30$ min $= 18$ km/h', '$t = 40$ to $50$: $4$ km in $10$ min $= 24$ km/h', '$t = 50$ to $90$: $13$ km in $40$ min $= 19.5$ km/h', 'The fastest part is from $t = 40$ to $t = 50$: the steepest line.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A cyclist covers $12$ km in the first $30$ minutes, rests for $15$ minutes, and then covers another $6$ km in $15$ minutes. Find the average speed for the whole journey, in km/h.',
      answer: {type: 'number', value: 18, unit: 'km/h'},
      hint: 'Average speed uses the total distance and the total time, and the rest is part of the time.',
      solution: ['Total distance $= 12 + 6 = 18$ km', 'Total time $= 30 + 15 + 15 = 60$ minutes $= 1$ hour', 'Average speed $= 18 \\div 1 = 18$ km/h']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The graph shows Ravi’s walk from home to a shop and back. His distance from home is $d$ km, $t$ minutes after he sets off. Find his walking speed on the way home, in km/h.',
      figure: RAVI,
      answer: {type: 'number', value: 3, unit: 'km/h'},
      hint: 'The way home is the line going down. How far does it fall, and in how many hours?',
      solution: ['He walks $2$ km home, from $t = 40$ to $t = 80$: that takes $40$ minutes.', '$40$ min $= \\frac{40}{60} = \\frac{2}{3}$ h', 'Speed $= 2 \\div \\frac{2}{3} = 2 \\times \\frac{3}{2} = 3$ km/h']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The conversion graph changes miles into kilometres, but it only goes up to $50$ miles. Use it to change $200$ miles into kilometres.',
      figure: convFig(CONV[0]),
      answer: {type: 'number', value: 320, unit: 'km'},
      hint: 'The line goes through $(0, 0)$, so the amounts are in proportion. $200$ miles is a multiple of an amount you can read.',
      solution: ['From the graph, $50$ miles $= 80$ km.', '$200 = 4 \\times 50$, so $200$ miles $= 4 \\times 80 = 320$ km.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The graph shows the cost, \\$$C$, of hiring a plumber for $h$ hours. The cost is a fixed call-out charge plus an amount for each hour. Work out the amount charged for each hour.',
      figure: PLUMBER,
      answer: {type: 'number', value: 15, unit: '$'},
      hint: 'The amount per hour is the gradient: how much the cost goes up for each extra hour. Use two points you can read exactly.',
      solution: ['The line passes through $(0, 20)$ and $(4, 80)$.', 'In $4$ hours the cost goes up by $80 - 20 = 60$ dollars.', '$60 \\div 4 = 15$, so the plumber charges \\$15 for each hour (plus the \\$20 call-out charge).']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'For the plumber in the graph, a $2$-hour job costs \\$50. How much does a $4$-hour job cost?',
      figure: PLUMBER,
      answer: {type: 'mcq', choices: ['\\$80', '\\$100', '\\$60', '\\$65'], correct: 0,
        why: {1: 'Doubling only works when the line goes through $(0, 0)$. The \\$20 call-out charge is paid once, not twice.',
          2: '$4 \\times 15 = 60$ is the hourly part only: the \\$20 call-out charge is missing.',
          3: 'That adds the cost of just one more hour, but $4$ hours is $2$ hours more than $2$ hours.'}},
      hint: 'Read the cost at $h = 4$ from the graph. Does the line start at $(0, 0)$?',
      solution: ['Up from $h = 4$ to the line, then across: $C = 80$.', 'Or: the \\$20 call-out charge plus $4 \\times 15 = 60$ dollars makes \\$80.', 'Doubling \\$50 is wrong, because the line does not start at $(0, 0)$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Leo sets off from home at $t = 0$ and cycles at a steady $15$ km/h for $40$ minutes. On a distance–time graph with $t$ in minutes and $d$ in km, his line starts at $(0, 0)$. Write down the coordinates of the point where this part of his line ends.',
      answer: {type: 'point', value: [40, 10]},
      hint: 'Work out how far he goes: distance = speed × time, with the time in hours.',
      solution: ['$40$ min $= \\frac{40}{60} = \\frac{2}{3}$ h', 'Distance $= 15 \\times \\frac{2}{3} = 10$ km', 'The line ends at $(40, 10)$: $40$ minutes across and $10$ km up.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Mia leaves home at 10:00 and walks $3$ km to a park at $5$ km/h. She stays at the park for $24$ minutes, then walks home along the same path in $45$ minutes. At what time does she get home?',
      answer: {type: 'text', accept: accClock(11 * 60 + 45)},
      hint: 'First find how long the walk to the park takes: time = distance ÷ speed, then change the hours into minutes.',
      solution: ['Time to the park $= 3 \\div 5 = 0.6$ h $= 0.6 \\times 60 = 36$ minutes, so she arrives at 10:36.', 'She leaves the park $24$ minutes later, at 11:00.', 'She gets home $45$ minutes after that, at 11:45.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A cyclist leaves town $A$ and rides to town $B$, $30$ km away. Later, a car leaves $B$ and drives to $A$. The graph shows both journeys: the distance from $A$ is $d$ km, $t$ minutes after the cyclist sets off. How far apart are the cyclist and the car at $t = 30$?',
      figure: MEET,
      answer: {type: 'number', value: 12.5, unit: 'km'},
      hint: 'Read where the car is at $t = 30$. The cyclist’s position is between grid lines, so work it out from the cyclist’s speed.',
      solution: ['The cyclist rides $30$ km in $120$ minutes ($2$ hours): $15$ km/h. In $30$ minutes ($0.5$ h) that is $15 \\times 0.5 = 7.5$ km from $A$.', 'At $t = 30$ the car’s line is at $d = 20$: $20$ km from $A$.', 'They are $20 - 7.5 = 12.5$ km apart.']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'The graph shows Mr Tan’s drive from home to his office, with a stop at a supermarket on the way. His distance from home is $d$ km, $t$ minutes after he leaves. Calculate his average speed for the whole journey, in km/h. Give your answer correct to 1 decimal place.',
      figure: grid([0, 80, 0, 40], [5, 4], [trip([[0, 0], [20, 16], [45, 16], [70, 36]])]),
      answer: {type: 'number', value: 36 * 60 / 70, dp: 1, unit: 'km/h'},
      hint: 'Use the total distance and the total time from leaving home to reaching the office, including the time in the supermarket.',
      solution: ['Total distance $= 36$ km; total time $= 70$ minutes, stop included.', '$70$ min $= \\frac{70}{60} = \\frac{7}{6}$ h', 'Average speed $= 36 \\div \\frac{7}{6} = 36 \\times \\frac{6}{7} = 30.857\\ldots$', '$= 30.9$ km/h (1 d.p.)']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The conversion graph changes temperatures in degrees Celsius ($C$) into degrees Fahrenheit ($F$). The line passes through $(0, 32)$ and $(100, 212)$. Use the gradient of the line to change $35$ °C into °F.',
      figure: grid([0, 100, 0, 220], [10, 20], [{seg: [[0, 32], [100, 212]], color: 'blue'}], ['C', 'F']),
      answer: {type: 'number', value: 95, unit: '°F'},
      hint: 'The line does not start at $(0, 0)$, so you cannot just scale. Find how much $F$ rises for each $1$ °C, then start from $32$.',
      solution: ['Gradient $= \\dfrac{212 - 32}{100 - 0} = \\dfrac{180}{100} = 1.8$: each $1$ °C adds $1.8$ °F.', '$F = 32 + 1.8 \\times 35 = 32 + 63 = 95$', 'So $35$ °C $= 95$ °F.']
    }
  ],

  generators: [
    {
      // Read a journey out, a stop and back from a distance–time graph
      id: 'g-read-trip', level: 1,
      make(r) {
        const M = r.pick(MODES), [name, he, his] = r.pick(NAMES), place = r.pick(M.places);
        const D = r.pick(M.D), opts = legTimes(D, M.v);
        const t1 = r.pick(opts.filter(m => m + opts[0] <= 120)), t2 = r.pick(opts.filter(m => t1 + m <= 120));
        const s = r.pick([10, 20, 30].filter(x => t1 + t2 + x <= 140));
        const T = t1 + s + t2, dy = D / M.dy > 8 ? 2 * M.dy : M.dy;
        const asks = ['far', 'stay', 'away', 'home'];
        if (t1 % 20 === 0 && Number.isInteger(roundTo(D / 2 / dy, 6))) asks.push('half');
        const ask = r.pick(asks);
        const Q = {
          far: [`How far is ${place} from ${name}’s home?`, {type: 'number', value: D, unit: 'km'},
            'The furthest point from home is the highest point of the graph.',
            [`The highest point of the graph is at $d = ${tex.num(D)}$.`, `So ${place} is $${tex.num(D)}$ km from home.`]],
          stay: [`For how many minutes does ${name} stay at ${place}?`, {type: 'number', value: s, unit: 'min'},
            `While ${he} is at ${place}, ${his} distance from home does not change. Which part of the graph shows that?`,
            [`The graph is horizontal from $t = ${t1}$ to $t = ${t1 + s}$.`, `$${t1 + s} - ${t1} = ${s}$ minutes`]],
          away: [`How long is ${name} away from home altogether? Give your answer in minutes.`, {type: 'number', value: T, unit: 'min'},
            'Find the time when the graph comes back down to $d = 0$.',
            [`The graph comes back down to $d = 0$ at $t = ${T}$.`, `So ${he} is away for $${T}$ minutes.`]],
          home: [`How long does the journey home take? Give your answer in minutes.`, {type: 'number', value: t2, unit: 'min'},
            'The journey home is the part where the line goes down. When does it start and when does it end?',
            [`The line goes down from $t = ${t1 + s}$ to $t = ${T}$.`, `$${T} - ${t1 + s} = ${t2}$ minutes`]],
          half: [`How far from home is ${name} after $${t1 / 2}$ minutes?`, {type: 'number', value: D / 2, unit: 'km'},
            `Go up from $t = ${t1 / 2}$ to the line, then across to the distance axis.`,
            [`Up from $t = ${t1 / 2}$ to the line, then across: $d = ${tex.num(D / 2)}$.`, `So ${he} is $${tex.num(D / 2)}$ km from home.`]]
        }[ask];
        return {
          level: 1, calc: false,
          prompt: `${name} ${M.verb} from home to ${place}, stays there for a while, then ${M.verb} home. The graph shows ${his} distance from home, $d$ km, $t$ minutes after setting off. ${Q[0]}`,
          figure: grid([0, T + 10, 0, D + dy], [10, dy], [trip([[0, 0], [t1, D], [t1 + s, D], [T, 0]])]),
          answer: Q[1], hint: Q[2], solution: Q[3]
        };
      }
    },
    {
      // Read a conversion graph through the origin, either way round
      id: 'g-convert-read', level: 1,
      make(r) {
        const c = r.pick(CONV), k = r.int(1, 9), a = k * c.xs, b = k * c.ys, fwd = r.chance(0.5), rate = c.ys / c.xs;
        return {
          level: 1, calc: false,
          prompt: `The conversion graph changes ${c.xn} into ${c.yn}. Use the graph to change ${fwd ? c.xw(a) : c.yw(b)} into ${fwd ? c.yn : c.xn}.`,
          figure: convFig(c),
          answer: {type: 'number', value: fwd ? b : a, unit: fwd ? c.yu : c.xu},
          hint: fwd ? `Start at ${c.xw(a)} on the ${c.xn} axis, go up to the line, then across to the ${c.yn} axis.`
            : `Start at ${c.yw(b)} on the ${c.yn} axis, go across to the line, then down to the ${c.xn} axis.`,
          solution: [fwd ? `Up from ${c.xw(a)} to the line, then across: ${c.yw(b)}.` : `Across from ${c.yw(b)} to the line, then down: ${c.xw(a)}.`,
            `Check: each ${c.one} is worth $${tex.num(rate)}$ ${c.yn}, and ${fwd ? `$${a} \\times ${tex.num(rate)} = ${b}$` : `$${b} \\div ${tex.num(rate)} = ${a}$`}.`]
        };
      }
    },
    {
      // Speed of one part of a journey from a distance–time graph in minutes
      id: 'g-stage-speed', level: 2,
      make(r) {
        const L = r.pick(LEGS), [name, , his] = r.pick(NAMES);
        let l1, l2, back, D, T, s, tries = 0;
        do {
          back = r.chance(0.5);
          l1 = r.pick(L.combos);
          const pool = back ? L.combos.filter(c => c.d === l1.d) : L.combos;
          l2 = r.pick(pool);
          s = r.pick([10, 20, 30]);
          D = back ? l1.d : roundTo(l1.d + l2.d, 6);
          T = l1.m + s + l2.m;
          tries++;
        } while ((D / L.dy > 12 || T > 130) && tries < 40);
        if (D / L.dy > 12 || T > 130) { back = true; l1 = l2 = L.combos[0]; s = 20; D = l1.d; T = l1.m + s + l2.m; }
        const pts = back ? [[0, 0], [l1.m, D], [l1.m + s, D], [T, 0]] : [[0, 0], [l1.m, l1.d], [l1.m + s, l1.d], [T, D]];
        const second = r.chance(0.5), leg = second ? l2 : l1;
        const ta = second ? l1.m + s : 0, tb = second ? T : l1.m;
        const da = second ? (back ? D : l1.d) : 0, db = second ? (back ? 0 : D) : l1.d;
        const story = back ? `${L.verb} from home to a friend’s house, stops there, then ${L.verb} home`
          : `${L.verb} from home, stops on the way, then ${L.verb} further from home`;
        return {
          level: 2, calc: false,
          prompt: `${name} ${story}. The graph shows ${his} distance from home, $d$ km, $t$ minutes after setting off. Work out ${his} speed between $t = ${ta}$ and $t = ${tb}$, in km/h.`,
          figure: grid([0, T + 10, 0, D + L.dy], [10, L.dy], [trip(pts)]),
          answer: {type: 'number', value: leg.v, unit: 'km/h'},
          hint: 'Read how far the distance changes in that time, then change the minutes into hours before you divide.',
          solution: [`From $t = ${ta}$ to $t = ${tb}$ the distance goes from $${tex.num(da)}$ km to $${tex.num(db)}$ km: $${tex.num(leg.d)}$ km in $${leg.m}$ minutes.`,
            ...(leg.m === 60 ? [] : [`$${leg.m}$ min $= \\frac{${leg.m}}{60}$ h`]), speedLine(leg.d, leg.m, leg.v)]
        };
      }
    },
    {
      // Average speed for a whole journey with a stop (words only)
      id: 'g-average', level: 2,
      make(r) {
        const mode = r.pick([
          {verb: 'cycles', v: [12, 15, 16, 18, 20, 24]}, {verb: 'runs', v: [8, 9, 10, 12]}, {verb: 'drives', v: [30, 40, 45, 48, 60, 72]}, {verb: 'walks', v: [3, 4, 5, 6]}]);
        const [name, he, his] = r.pick(NAMES), back = r.chance(0.4);
        const leg = () => { const v = r.pick(mode.v), m = r.pick([15, 20, 30, 40, 45, 60]); return {v, m, d: roundTo(v * m / 60, 6)}; };
        let l1 = leg(), l2 = back ? null : leg(), tries = 0;
        while (!(isTenth(l1.d) && (back || isTenth(l2.d))) && tries++ < 30) { l1 = leg(); l2 = back ? null : leg(); }
        if (!isTenth(l1.d) || (!back && !isTenth(l2.d))) { l1 = {v: mode.v[0], m: 60, d: mode.v[0]}; l2 = back ? null : {...l1}; }
        const lo = Math.min(...mode.v), hi = Math.max(...mode.v);
        const m2 = back ? r.pick([15, 20, 30, 40, 45, 60].filter(m => m !== l1.m && 60 * l1.d / m >= lo && 60 * l1.d / m <= hi).concat(back ? [] : [l1.m]).concat([60 * l1.d / l1.v]).slice(0, -1).length
          ? [15, 20, 30, 40, 45, 60].filter(m => m !== l1.m && 60 * l1.d / m >= lo && 60 * l1.d / m <= hi) : [l1.m]) : l2.m;
        const s = r.pick([10, 15, 20, 25, 30]);
        const d2 = back ? l1.d : l2.d, Dt = roundTo(l1.d + d2, 6), T = l1.m + s + m2, avg = 60 * Dt / T;
        const round = !isTenth(avg);
        const second = back ? `${mode.verb} back home along the same route in $${m2}$ minutes` : `${mode.verb} another $${tex.num(d2)}$ km in $${m2}$ minutes`;
        return {
          level: 2, calc: round,
          prompt: `${name} ${mode.verb} $${tex.num(l1.d)}$ km in $${l1.m}$ minutes, stops for $${s}$ minutes, then ${second}. Work out ${his} average speed for the whole journey, in km/h.${round ? ' Give your answer correct to 1 decimal place.' : ''}`,
          answer: round ? {type: 'number', value: avg, dp: 1, unit: 'km/h'} : {type: 'number', value: roundTo(avg, 6), unit: 'km/h'},
          hint: 'Average speed is total distance ÷ total time, and the stop counts as part of the time.',
          solution: [`Total distance $= ${tex.num(l1.d)} + ${tex.num(d2)} = ${tex.num(Dt)}$ km`, `Total time $= ${l1.m} + ${s} + ${m2} = ${T}$ minutes $= \\frac{${T}}{60}$ h`,
            `Average speed $= ${tex.num(Dt)} \\div \\frac{${T}}{60} = ${tex.num(Dt)} \\times \\frac{60}{${T}} = ${round ? `${(Math.floor(avg * 1000) / 1000).toFixed(3)}\\ldots` : tex.num(roundTo(avg, 6))}$${round ? '' : ' km/h'}`,
            ...(round ? [`$= ${roundTo(avg, 1).toFixed(1)}$ km/h (1 d.p.)`] : [])]
        };
      }
    },
    {
      // Conversion graph through the origin: scale beyond the graph, or find the rate
      id: 'g-convert-scale', level: 2,
      make(r) {
        const c = r.pick(CONV), rate = c.ys / c.xs, ask = r.pick(['fwd', 'fwd', 'rev', 'rev', 'rate']);
        const q = r.pick([5, 10]), k = r.int(q === 5 ? 3 : 2, q === 5 ? 9 : 6);
        const a0 = q * c.xs, b0 = q * c.ys, a = k * a0, b = k * b0;
        if (ask === 'rate') {
          return {
            level: 2, calc: false,
            prompt: `The conversion graph changes ${c.xn} into ${c.yn}. Use the graph to find how many ${c.yn} one ${c.one} is worth.`,
            figure: convFig(c),
            answer: {type: 'number', value: rate, unit: c.yu},
            hint: 'The line goes through $(0, 0)$. Read a point you can see exactly, then divide.',
            solution: [`The line passes through $(${a0}, ${b0})$: ${c.xw(a0)} $=$ ${c.yw(b0)}.`, `One ${c.one} is worth $${b0} \\div ${a0} = ${tex.num(rate)}$ ${c.yn}. This is the gradient of the line.`]
          };
        }
        const fwd = ask === 'fwd';
        return {
          level: 2, calc: false,
          prompt: `The conversion graph changes ${c.xn} into ${c.yn}. Use it to change ${fwd ? c.xw(a) : c.yw(b)} into ${fwd ? c.yn : c.xn}.`,
          figure: convFig(c),
          answer: {type: 'number', value: fwd ? b : a, unit: fwd ? c.yu : c.xu},
          hint: `${fwd ? c.xw(a) : c.yw(b)} is off the graph. The line goes through $(0, 0)$, so the amounts are in proportion: use an amount you can read.`,
          solution: [`From the graph, ${c.xw(a0)} $=$ ${c.yw(a0 / c.xs * c.ys)}.`,
            fwd ? `${c.xw(a)} is $${k}$ times as much, so it is $${k} \\times ${b0} = ${b}$ ${c.yn}.` : `${c.yw(b)} is $${k}$ times as much, so it is $${k} \\times ${a0} = ${a}$ ${c.xn}.`]
        };
      }
    },
    {
      // Two journeys towards each other on one distance–time graph
      id: 'g-meet', level: 3,
      make(r) {
        const {ctx, list} = r.pick(MEETS), g = r.pick(list), [P, Q] = r.pick([['A', 'B'], ['P', 'Q'], ['X', 'Y']]);
        const {D, TA, s, TB, tm, dm, vB, dy} = g;
        const gap = roundTo(D - D * s / TA, 6), asks = ['where', 'when', 'speed', 'left'];
        if (isTenth(gap)) asks.push('gap');
        const ask = r.pick(asks);
        const Ask = {
          where: [`How far from $${P}$ are they when they pass each other?`, {type: 'number', value: dm, unit: 'km'},
            'They pass each other where the two lines cross. Read across to the distance axis.',
            [`The lines cross at $(${tm}, ${dm})$.`, `So they pass $${dm}$ km from $${P}$.`]],
          when: [`How many minutes after the ${ctx.a} sets off do they pass each other?`, {type: 'number', value: tm, unit: 'min'},
            'They pass each other where the two lines cross. Read down to the time axis.',
            [`The lines cross at $(${tm}, ${dm})$.`, `So they pass $${tm}$ minutes after the ${ctx.a} sets off.`]],
          speed: [`Work out the speed of the ${ctx.b}, in km/h.`, {type: 'number', value: vB, unit: 'km/h'},
            `The ${ctx.b} goes the whole $${D}$ km. Read when it starts and when it arrives, then change the minutes into hours.`,
            [`The ${ctx.b} leaves $${Q}$ at $t = ${s}$ and reaches $${P}$ at $t = ${TB}$: $${D}$ km in $${TB - s}$ minutes.`, speedLine(D, TB - s, vB)]],
          left: [`After they pass each other, how many more minutes does the ${ctx.b} take to reach $${P}$?`, {type: 'number', value: TB - tm, unit: 'min'},
            `Find the time where the lines cross, and the time where the ${ctx.b}’s line reaches $d = 0$.`,
            [`They pass at $t = ${tm}$; the ${ctx.b} reaches $${P}$ ($d = 0$) at $t = ${TB}$.`, `$${TB} - ${tm} = ${TB - tm}$ minutes`]],
          gap: [`How far apart are they when the ${ctx.b} sets off?`, {type: 'number', value: gap, unit: 'km'},
            `The ${ctx.b} starts at $${Q}$, $${D}$ km from $${P}$. Work out how far the ${ctx.a} has gone by then.`,
            [`The ${ctx.a} covers $${D}$ km in $${TA}$ minutes, so in $${s}$ minutes it covers $${D} \\times \\frac{${s}}{${TA}} = ${tex.num(D * s / TA)}$ km.`,
              `The ${ctx.b} starts $${D}$ km from $${P}$, so they are $${D} - ${tex.num(D * s / TA)} = ${tex.num(gap)}$ km apart.`]]
        }[ask];
        return {
          level: 3, calc: false,
          prompt: `${cap(ctx.A)} leaves town $${P}$ at $t = 0$ and travels to town $${Q}$, $${D}$ km away. ${cap(ctx.B)} leaves $${Q}$ at $t = ${s}$ and travels along the same road to $${P}$. The graph shows the distance from $${P}$, $d$ km, of each of them $t$ minutes after the ${ctx.a} sets off. ${Ask[0]}`,
          figure: grid([0, Math.max(TA, TB) + 10, 0, D + dy], [10, dy], [{seg: [[0, 0], [TA, D]], color: 'blue', label: ctx.a}, {seg: [[s, D], [TB, 0]], color: 'orange', label: ctx.b}]),
          answer: Ask[1], hint: Ask[2], solution: Ask[3]
        };
      }
    },
    {
      // A graph with a fixed charge: the gradient is the rate, and you cannot simply scale
      id: 'g-fixed-charge', level: 3,
      make(r) {
        const c = r.pick(CHARGES), {F, R, xmax} = r.pick(c.combos), money = r.pick([['\\$', '$'], ['RM ', 'RM']]);
        const M = n => `${money[0]}${tex.num(n)}`, ask = r.pick(['rate', 'cost', 'cost', 'budget']);
        const k = xmax + r.int(1, 5), x1 = c.xt * Math.max(1, Math.floor(xmax / c.xt / 2));
        const read = [`The line starts at $(0, ${F})$, so there is ${c.fixed} of ${M(F)}.`,
          `At $${c.x} = ${x1}$ the cost is ${M(F + R * x1)}, so the cost goes up by $${F + R * x1} - ${F} = ${R * x1}$ for $${x1}$ ${x1 === 1 ? c.unit1 : c.units}: ${M(R)} per ${c.unit1}.`];
        const base = `The graph shows the cost, ${money[0]}$C$, of ${c.what}. The cost is ${c.fixed} plus an amount for each ${c.unit1}.`;
        const fig = grid([0, xmax, 0, Math.ceil((F + R * xmax) / c.yt) * c.yt], [c.xt, c.yt], [{seg: [[0, F], [xmax, F + R * xmax]], color: 'blue'}], [c.x, 'C']);
        if (ask === 'rate') {
          return {
            level: 3, calc: false, prompt: `${base} Work out the amount charged for each ${c.unit1}.`, figure: fig,
            answer: {type: 'number', value: R, unit: money[1]},
            hint: `The amount for each ${c.unit1} is the gradient of the line. Use two points you can read exactly.`,
            solution: read
          };
        }
        const B = F + R * k;
        return ask === 'cost' ? {
          level: 3, calc: false, prompt: `${base} The graph stops at $${c.x} = ${xmax}$. Work out the cost for $${k}$ ${c.units}.`, figure: fig,
          answer: {type: 'number', value: B, unit: money[1]},
          hint: 'The line does not start at $(0, 0)$, so you cannot just scale up. Find the fixed charge and the amount for each extra unit.',
          solution: [...read, `Cost $= ${F} + ${k} \\times ${R} = ${B}$, so it costs ${M(B)}.`]
        } : {
          level: 3, calc: false, prompt: `${base} Sam pays ${M(B)}. How many ${c.units} is that for?`, figure: fig,
          answer: {type: 'number', value: k},
          hint: `Take off the fixed charge first, then share what is left by the amount for each ${c.unit1}.`,
          solution: [...read, `$${B} - ${F} = ${B - F}$, and $${B - F} \\div ${R} = ${k}$.`, `So it is for $${k}$ ${c.units}.`]
        };
      }
    },
    {
      // Exam-style plan with clock times: out at one speed, a stop, back at another
      id: 'g-plan', level: 3,
      make(r) {
        const P = r.pick(PLANS), [name, he, his] = r.pick(NAMES), place = r.pick(P.places);
        let D, v, w, m1, m2, tries = 0;
        do {
          D = r.pick(P.D); v = r.pick(P.v); w = r.pick(P.v.filter(x => x !== v));
          m1 = 60 * D / v; m2 = 60 * D / w; tries++;
        } while (!(Number.isInteger(roundTo(m1, 6)) && Number.isInteger(roundTo(m2, 6)) && m1 + m2 <= 240) && tries < 60);
        if (!(Number.isInteger(roundTo(m1, 6)) && Number.isInteger(roundTo(m2, 6)))) { D = P.v[0]; v = P.v[0]; w = P.v[1] === 2 * P.v[0] ? P.v[1] : P.v[0]; m1 = 60; m2 = 60 * D / w; }
        m1 = roundTo(m1, 0); m2 = roundTo(m2, 0);
        const S = 60 * r.int(8, 14) + r.pick([0, 15, 30, 45]), s = r.pick([15, 20, 25, 30, 40, 45]), E = S + m1 + s + m2;
        const part = (d, sp, m) => `$\\dfrac{${d}}{${sp}}$ h $= \\dfrac{${d}}{${sp}} \\times 60 = ${m}$ minutes`;
        return {
          level: 3, calc: false,
          prompt: `${name} leaves home at ${clock(S)} and ${P.verb} $${D}$ km to ${place} at $${v}$ km/h. ${cap(he)} stays there for $${s}$ minutes, then ${P.verb} home along the same route at $${w}$ km/h. At what time does ${he} get home?`,
          answer: {type: 'text', accept: accClock(E)},
          hint: 'For each part, time = distance ÷ speed. Change each time into minutes, then count on from the start time.',
          solution: [`Time there $=$ ${part(D, v, m1)}, so ${he} arrives at ${clock(S + m1)}.`, `${cap(he)} leaves $${s}$ minutes later, at ${clock(S + m1 + s)}.`,
            `Time home $=$ ${part(D, w, m2)}, so ${he} gets home at ${clock(E)}.`]
        };
      }
    }
  ],

  // Running example: Maya rides 12 km to a lake in 40 min (18 km/h), rests 20 min, rides home in 30 min (24 km/h);
  // average 24 km in 1.5 h = 16 km/h. The journey is blue, "where she is now" yellow, rises/runs pink/green.
  video: {
    scenes: [
      {
        chapter: 'The story of a journey',
        layout: 'split',
        figure: {view: [0, 110, 0, 14], axes: true, grid: true, ticks: [10, 2], axisLabels: ['t \\text{ (min)}', 'd \\text{ (km)}']},
        beats: [
          {say: 'Maya cycles from home to a lake, has a rest, and cycles back. This graph tells the whole story of her trip.',
            do: [{title: 'Distance–time graphs'}, {draw: trip([[0, 0], [40, 12], [60, 12], [90, 0]], 'blue', {id: 'trip'})},
              {text: 'Maya cycles to a lake, rests, then rides home.'}]},
          {say: 'Time goes across, in minutes. Distance from home goes up, in kilometres.',
            do: [{text: 'Across: time $t$, in minutes', tone: 'accent'}, {text: 'Up: distance from home $d$, in km', tone: 'accent'}]},
          {say: 'Every point on the line says where she was at that moment. After twenty minutes, she was six kilometres from home.',
            do: [{draw: [{seg: [[20, 0], [20, 6]], color: 'pink', dashed: true}, {point: [20, 6], color: 'pink'}, {seg: [[20, 6], [0, 6]], color: 'pink', dashed: true}]},
              {math: 't = 20 \\text{ min}: \\quad d = 6 \\text{ km}', id: 'pt'}]}
        ]
      },
      {
        chapter: 'Reading the story',
        layout: 'split',
        figure: {view: [0, 110, 0, 14], axes: true, grid: true, ticks: [10, 2], axisLabels: ['t \\text{ (min)}', 'd \\text{ (km)}']},
        beats: [
          {say: 'Let’s replay the trip. The yellow dot on the distance axis is Maya on the road. She starts at home, at zero.',
            do: [{title: 'Reading the story'},
              {draw: [trip([[0, 0], [0, 0], [0, 0], [0, 0]], 'blue', {id: 'path'}), {point: [0, 0], id: 'tip', color: 'pink'}, {point: [0, 0], id: 'me', color: 'yellow'}]},
              {text: 'Yellow dot: how far Maya is from home'}]},
          {say: 'For the first forty minutes the line goes up. She is moving away from home, and reaches the lake, twelve kilometres away.',
            do: [{animate: {id: 'path', to: {poly: [[0, 0], [40, 12], [40, 12], [40, 12]]}, dur: 3}, at: 0.3},
              {animate: {id: 'tip', to: {point: [40, 12]}, dur: 3}, at: 0.3}, {animate: {id: 'me', to: {point: [0, 12]}, dur: 3}, at: 0.3},
              {text: 'Line going up: moving away from home', at: 3.4}]},
          {say: 'Then the line is flat for twenty minutes. Time passes, but her distance from home stays at twelve. She has stopped for a rest.',
            do: [{animate: {id: 'path', to: {poly: [[0, 0], [40, 12], [60, 12], [60, 12]]}, dur: 2.5}, at: 0.3},
              {animate: {id: 'tip', to: {point: [60, 12]}, dur: 2.5}, at: 0.3}, {text: 'Flat line: stopped', at: 2.9}]},
          {say: 'Finally the line comes down to zero. Her distance from home is shrinking: she is riding back, and gets home after ninety minutes.',
            do: [{animate: {id: 'path', to: {poly: [[0, 0], [40, 12], [60, 12], [90, 0]]}, dur: 3}, at: 0.3},
              {animate: {id: 'tip', to: {point: [90, 0]}, dur: 3}, at: 0.3}, {animate: {id: 'me', to: {point: [0, 0]}, dur: 3}, at: 0.3},
              {text: 'Line going down: coming back home', at: 3.4}]},
          {say: 'Careful: this is not a picture of a hill. A line going down means coming back towards home, not riding downhill.',
            do: [{text: 'Not a picture of the road: down means coming back, not downhill.', tone: 'warn'}, {highlight: 'path'}]}
        ]
      },
      {
        chapter: 'Gradient is speed',
        layout: 'split',
        figure: {view: [0, 110, 0, 14], axes: true, grid: true, ticks: [10, 2], axisLabels: ['t \\text{ (min)}', 'd \\text{ (km)}']},
        beats: [
          {say: 'How fast was she riding? Speed is distance divided by time, and on this graph, that is the gradient.',
            do: [{title: 'The gradient is the speed'}, {draw: trip([[0, 0], [40, 12], [60, 12], [90, 0]], 'blue', {id: 'trip'})},
              {math: '\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}', id: 'f'}]},
          {say: 'On the way out, the line rises twelve kilometres in forty minutes.',
            do: [{draw: [{seg: [[0, 0.06], [40, 0.06]], id: 'run', color: 'green', dashed: true, label: '$40$ min', anchor: 'n'},
              {seg: [[40, 0], [40, 12]], id: 'rise', color: 'pink', dashed: true, label: '$12$ km', anchor: 'e'}]},
            {math: '12 \\text{ km in } 40 \\text{ min}', id: 'g1'}]},
          {say: 'Kilometres per hour needs the time in hours. Forty minutes is forty sixtieths of an hour: two thirds.',
            do: [{math: '40 \\text{ min} = \\tfrac{40}{60} \\text{ h} = \\tfrac{2}{3} \\text{ h}', id: 'h', note: 'divide by $60$'}]},
          {say: 'Twelve divided by two thirds is eighteen. She rode out at eighteen kilometres per hour.',
            do: [{math: '12 \\div \\tfrac{2}{3} = 18 \\text{ km/h}', id: 'v1'}, {box: 'v1'}]},
          {say: 'The flat part rises nothing at all, so its gradient is zero. Speed zero: she wasn’t moving.',
            do: [{fade: 'run'}, {fade: 'rise'}, {draw: {seg: [[40, 12.8], [60, 12.8]], color: 'yellow', label: 'gradient $0$', anchor: 'n'}},
              {text: 'Flat: gradient $0$, so speed $0$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [0, 110, 0, 14], axes: true, grid: true, ticks: [10, 2], axisLabels: ['t \\text{ (min)}', 'd \\text{ (km)}']},
        beats: [
          {say: 'Your turn. On the way home, the line falls twelve kilometres in thirty minutes. Find her speed in kilometres per hour.',
            do: [{title: 'Your turn'},
              {draw: [trip([[0, 0], [40, 12], [60, 12], [90, 0]], 'blue'), {seg: [[60, 0.06], [90, 0.06]], color: 'green', dashed: true, label: '$30$ min', anchor: 'n'},
                {seg: [[60, 12], [60, 0]], color: 'pink', dashed: true, label: '$12$ km', anchor: 'w'}]},
              {text: 'Way home: $12$ km in $30$ minutes.'}, {try: 'Find Maya’s speed on the way home, in km/h.', seconds: 8}]},
          {say: 'Thirty minutes is half an hour. Twelve divided by a half is twenty four kilometres per hour. A steeper line means a faster speed.',
            do: [{answer: '$30$ min $= 0.5$ h, so the speed is $12 \\div 0.5 = 24$ km/h.'}]},
          {say: 'A common slip is twelve divided by thirty: nought point four. That is kilometres per minute, not per hour. Times by sixty, and you get twenty four again.',
            do: [{math: '12 \\div 30 = 0.4 \\text{ km/h}', id: 'w', note: 'wrong: $30$ is in minutes'}, {strike: 'w'},
              {math: '0.4 \\text{ km/min} \\times 60 = 24 \\text{ km/h}', id: 'ok'}]}
        ]
      },
      {
        chapter: 'Average speed',
        layout: 'split',
        figure: {view: [0, 110, 0, 14], axes: true, grid: true, ticks: [10, 2], axisLabels: ['t \\text{ (min)}', 'd \\text{ (km)}']},
        beats: [
          {say: 'What was her average speed for the whole trip? Average speed is total distance divided by total time.',
            do: [{title: 'Average speed'}, {draw: trip([[0, 0], [40, 12], [60, 12], [90, 0]], 'blue', {id: 'trip'})},
              {math: '\\text{average speed} = \\dfrac{\\text{total distance}}{\\text{total time}}', id: 'f'}]},
          {say: 'She rode twelve kilometres out and twelve back: twenty four kilometres in all.',
            do: [{math: '12 + 12 = 24 \\text{ km}', id: 'dist', note: 'there and back'}, {highlight: 'trip'}]},
          {say: 'The total time includes the rest. From start to finish is ninety minutes, which is one and a half hours.',
            do: [{draw: {seg: [[0, 13], [90, 13]], id: 'span', color: 'yellow'}},
              {math: '90 \\text{ min} = 1.5 \\text{ h}', id: 'time'}]},
          {say: 'Twenty four divided by one and a half is sixteen kilometres per hour.',
            do: [{math: '24 \\div 1.5 = 16 \\text{ km/h}', id: 'avg'}, {box: 'avg'}]},
          {say: 'Don’t just average the two speeds. Eighteen and twenty four make twenty one, but that ignores the rest and the different times on each part.',
            do: [{math: '\\tfrac{18 + 24}{2} = 21', id: 'w', note: 'wrong: ignores the rest'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Conversion graphs',
        layout: 'split',
        figure: {view: [0, 55, 0, 88], axes: true, grid: true, ticks: [5, 8], axisLabels: ['\\text{miles}', '\\text{km}']},
        beats: [
          {say: 'A conversion graph changes one unit into another. This straight line turns miles into kilometres.',
            do: [{title: 'Conversion graphs'}, {draw: {seg: [[0, 0], [55, 88]], id: 'L', color: 'blue'}}, {text: 'Miles across, kilometres up.'}]},
          {say: 'To change thirty miles, go up from thirty to the line, then across to the kilometre axis: forty eight kilometres.',
            do: [{draw: [{seg: [[30, 0], [30, 48]], color: 'pink', dashed: true}, {point: [30, 48], color: 'pink'}, {seg: [[30, 48], [0, 48]], color: 'pink', dashed: true}]},
              {math: '30 \\text{ miles} = 48 \\text{ km}', id: 'r1'}]},
          {say: 'Your turn. Use the graph to change forty kilometres into miles.',
            do: [{text: 'Start on the km axis this time.'}, {try: 'Use the graph to change $40$ km into miles.', seconds: 7}]},
          {say: 'Start at forty on the kilometre axis, go across to the line, then down: twenty five miles.',
            do: [{draw: [{seg: [[0, 40], [25, 40]], color: 'yellow', dashed: true}, {point: [25, 40], color: 'yellow'}, {seg: [[25, 40], [25, 0]], color: 'yellow', dashed: true}]},
              {answer: '$40$ km $= 25$ miles'}]},
          {say: 'The line starts at zero, so the amounts are in proportion. Two hundred miles is off the graph, but it is four lots of fifty miles.',
            do: [{clear: 'board'}, {draw: {point: [50, 80], color: 'green', label: '$(50, 80)$', anchor: 'w'}},
              {math: '50 \\text{ miles} = 80 \\text{ km}', id: 'p'}, {math: '200 \\text{ miles} = 4 \\times 50 \\text{ miles}', id: 'k'}]},
          {say: 'So it is four lots of eighty kilometres: three hundred and twenty. The gradient, eighty over fifty, is the rate: one point six kilometres per mile.',
            do: [{math: '4 \\times 80 = 320 \\text{ km}', id: 'big'}, {box: 'big'}, {math: '\\text{gradient} = \\tfrac{80}{50} = 1.6 \\text{ km per mile}', id: 'g'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [0, 105, 0, 18], axes: true, grid: true, ticks: [15, 3], axisLabels: ['t \\text{ (min)}', 'd \\text{ (km)}']},
        beats: [
          {say: 'Exam style. Leo leaves home at nine o’clock. He cycles at twenty kilometres per hour for forty five minutes, then stops for fifteen minutes.',
            do: [{title: 'Exam-style'}, {text: 'Leaves at 09:00. Cycles $45$ min at $20$ km/h.'}, {text: 'Stops $15$ min. Cycles home at $30$ km/h.'}]},
          {say: 'He then cycles home at thirty kilometres per hour. Draw his travel graph, and find the time he gets home.',
            do: [{text: 'Draw the graph. When does he get home?', tone: 'accent'}]},
          {say: 'First, how far does he ride? Distance is speed times time, and forty five minutes is three quarters of an hour.',
            do: [{math: '20 \\times \\tfrac{3}{4} = 15 \\text{ km}', id: 'd', note: 'distance out'}]},
          {say: 'Plot fifteen kilometres at forty five minutes, and join it to the start. The stop is a flat line until sixty minutes.',
            do: [{draw: [{seg: [[0, 0], [45, 15]], color: 'blue'}, {point: [45, 15], color: 'pink'}, {seg: [[45, 15], [60, 15]], color: 'blue'}]}]},
          {say: 'Fifteen kilometres home at thirty kilometres per hour takes half an hour. So the last line ends at ninety minutes.',
            do: [{math: '15 \\div 30 = \\tfrac{1}{2} \\text{ h} = 30 \\text{ min}', id: 'back', note: 'time home'},
              {draw: [{seg: [[60, 15], [90, 0]], color: 'blue'}, {point: [90, 0], color: 'pink'}]}]},
          {say: 'Ninety minutes after nine o’clock is half past ten. He gets home at ten thirty.',
            do: [{math: '09{:}00 + 90 \\text{ min} = 10{:}30', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [0, 110, 0, 14], axes: true, grid: true, ticks: [10, 2], axisLabels: ['t \\text{ (min)}', 'd \\text{ (km)}']},
        beats: [
          {say: 'To recap. On a distance–time graph, a line going up means moving away, a flat line means stopped, and a line going down means coming back.',
            do: [{title: 'Recap'}, {draw: trip([[0, 0], [40, 12], [60, 12], [90, 0]], 'blue')}, {text: 'Up: moving away. Flat: stopped. Down: coming back.'}]},
          {say: 'The gradient is the speed, and steeper means faster. Change minutes into hours before you divide.',
            do: [{text: 'Gradient $=$ speed. Minutes $\\div 60 =$ hours.'}]},
          {say: 'Average speed is total distance over total time, with the stops included.',
            do: [{math: '\\text{average speed} = \\dfrac{\\text{total distance}}{\\text{total time}}', id: 'avg'}]},
          {say: 'And on a conversion graph, read up and across, and scale up only when the line starts at zero. Now try the practice questions.',
            do: [{text: 'Conversion graphs: up and across. Scale only through $(0, 0)$.'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
