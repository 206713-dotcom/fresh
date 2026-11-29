// Cumulative frequency and quartiles (0580 E9.6, 0607 E10.8): build cumulative frequency tables, plot them at the
// upper class boundaries, and read the median, quartiles, interquartile range and percentiles from the graph.
// Histograms and frequency density (E9.7) belong to the `histograms` topic; box plots are not on the syllabus here.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const XS = [0, 10, 20, 30, 40, 50, 60];
const CF = [0, 6, 20, 30, 50, 70, 80];   // running example: 80 people, time in minutes

/** Cumulative frequency figure: points at the upper boundaries joined by lines, axes and grid. */
const ogive = (xs, cfs, o = {}) => {
  const w = xs[1] - xs[0], N = cfs[cfs.length - 1], last = xs[xs.length - 1];
  const items = [];
  for (let i = 0; i < xs.length - 1; i++) items.push({seg: [[xs[i], cfs[i]], [xs[i + 1], cfs[i + 1]]], color: 'blue'});
  xs.forEach((x, i) => items.push({point: [x, cfs[i]], color: 'blue'}));
  return {view: [-w * 0.45, last + w * 0.7, -N * 0.05, N * 1.12], axes: true, grid: true, axisLabels: [`\\text{${o.xl || 't'}}`, `\\text{${o.yl || 'cf'}}`],
    ticks: [w, o.ystep || N / 8], items};
};
/** Video: the finished running-example curve (segments and crosses). */
const curve = (pre = '') => [
  ...XS.slice(0, -1).map((x, i) => ({seg: [[x, CF[i]], [XS[i + 1], CF[i + 1]]], id: pre + 's' + i, color: 'blue'})),
  ...XS.map((x, i) => ({point: [x, CF[i]], id: pre + 'p' + i, color: 'yellow'}))
];
const guide = (id, a, b, color = 'pink') => ({seg: [a, b], id, color, dashed: true});
/** Frequency table with the first k running totals shown. */
const cfTable = k => {
  const cum = [6, 20, 30, 50, 70, 80];
  return `\\begin{array}{l|cccccc} \\text{Time (min)} & 0\\text{--}10 & 10\\text{--}20 & 20\\text{--}30 & 30\\text{--}40 & 40\\text{--}50 & 50\\text{--}60 \\\\ \\hline \\text{Frequency} & 6 & 14 & 10 & 20 & 20 & 10 \\\\ \\text{Cumulative} & ${cum.map((c, i) => (i < k ? `\\cpink{${c}}` : '\\phantom{00}')).join(' & ')} \\end{array}`;
};
/** A grouped frequency table for a prompt. */
const freqTable = (head, bounds, freqs) =>
  `$$\\begin{array}{l|${'c'.repeat(freqs.length)}} \\text{${head}} & ${freqs.map((_, i) => `${bounds[i]}\\text{--}${bounds[i + 1]}`).join(' & ')} \\\\ \\hline \\text{Frequency} & ${freqs.join(' & ')} \\end{array}$$`;
const CONTEXTS = [
  {what: n => `the times, in minutes, taken by $${n}$ students to finish a quiz`, xl: 'minutes', u: 'minutes', sing: 'students'},
  {what: n => `the masses, in kg, of $${n}$ parcels`, xl: 'kg', u: 'kg', sing: 'parcels'},
  {what: n => `the lengths, in cm, of $${n}$ leaves`, xl: 'cm', u: 'cm', sing: 'leaves'},
  {what: n => `the journey times, in minutes, of $${n}$ commuters`, xl: 'minutes', u: 'minutes', sing: 'commuters'},
  {what: n => `the ages, in years, of $${n}$ members of a sports club`, xl: 'years', u: 'years', sing: 'members'}
];
/** Split `total` into `parts` positive integers, each at least 2. */
const split = (r, total, parts) => {
  const out = [];
  let left = total;
  for (let i = parts; i > 1; i--) {
    const x = r.int(2, left - 2 * (i - 1));
    out.push(x);
    left -= x;
  }
  out.push(left);
  return out;
};

export default {
  id: 'cumulative',
  title: 'Cumulative frequency and quartiles',
  unit: 'statistics',
  tier: 'extended',
  requires: ['averages', 'charts'],
  syllabus: {'0580': ['E9.6'], '0607': ['E10.8']},
  summary: 'Build cumulative frequencies and estimate medians, percentiles and IQR.',

  learn: {
    intro: 'Exam boards, coaches and doctors all ask the same question about a big set of data: what is typical, and how spread out is it? A cumulative frequency graph answers both, even when you only have grouped data.',
    sections: [
      {
        title: 'Running totals',
        body: [
          '**Cumulative frequency** is a running total: it tells you how many values are less than or equal to the end of each class. Add each class frequency to the total so far.',
          'The last cumulative frequency must equal the total number of values, $N$. If it does not, an addition has gone wrong.'
        ]
      },
      {
        title: 'Plotting the curve',
        body: [
          'Plot each cumulative frequency against the **upper class boundary**, never the middle of the class. Only at the upper boundary has every value in that class been counted.',
          'Start from the lowest boundary with cumulative frequency $0$, mark the points with small crosses and join them with a smooth curve. It only ever goes up or stays level, because a running total never decreases.'
        ],
        tip: 'Plot at the END of the class. A point at the middle would claim the whole class has been counted before it has.'
      },
      {
        title: 'Reading the curve',
        body: [
          'Find the position on the **vertical** axis, go across to the curve, then go down and read the **horizontal** axis. The median is half way up ($\\frac{N}{2}$); the lower quartile is a quarter of the way up and the upper quartile three quarters.',
          'The **interquartile range** (IQR) is $Q_3 - Q_1$: the spread of the middle half of the data. A $p$th percentile is read at $\\frac{p}{100} \\times N$. You can also read backwards: go up from a value on the horizontal axis to find how many values are below it, and subtract from $N$ for how many are above.'
        ],
        formula: 'Q_1 \\text{ at } \\tfrac{N}{4}, \\quad \\text{median at } \\tfrac{N}{2}, \\quad Q_3 \\text{ at } \\tfrac{3N}{4}',
        tip: 'The position (such as $40$) is a number on the cumulative frequency axis. The answer is the value you read across to on the other axis.'
      }
    ],
    keyFacts: [
      {label: 'Quartile and median positions', tex: 'Q_1: \\tfrac{N}{4}, \\quad \\text{median}: \\tfrac{N}{2}, \\quad Q_3: \\tfrac{3N}{4}'},
      {label: 'Interquartile range', tex: '\\text{IQR} = Q_3 - Q_1'},
      {label: 'Percentile position', tex: 'p\\text{th percentile at } \\tfrac{p}{100} \\times N'},
      {label: 'Number above a value', tex: '\\text{above} = N - \\text{cumulative frequency at that value}'}
    ]
  },

  examples: [
    {
      title: 'Making a cumulative frequency table',
      level: 1,
      question: 'The times, in minutes, that $50$ people took to finish a puzzle are grouped as $0\\text{--}10$: $5$, $10\\text{--}20$: $12$, $20\\text{--}30$: $18$, $30\\text{--}40$: $10$, $40\\text{--}50$: $5$. Find the cumulative frequencies.',
      steps: [
        {text: 'Cumulative frequency is a running total, so the first one is just the first frequency.', tex: '5'},
        {text: 'Add the next class frequency to the total so far, each time.', tex: '5 + 12 = 17, \\quad 17 + 18 = 35'},
        {text: 'Carry on to the last class.', tex: '35 + 10 = 45, \\quad 45 + 5 = 50'},
        {text: 'Check: the last total should be everyone, and it is $50$.'}
      ],
      answer: '$5, 17, 35, 45, 50$'
    },
    {
      title: 'Reading a median and quartiles',
      level: 2,
      question: 'A cumulative frequency curve for $80$ runners passes through $(24, 20)$, $(31, 40)$ and $(40, 60)$, where $x$ is the time in minutes. Find the median and the interquartile range.',
      steps: [
        {text: 'The median is at half of $N$. With $80$ runners that is cumulative frequency $40$, and the curve gives the time there.', tex: '\\text{median} = 31 \\text{ minutes}'},
        {text: 'The quartiles are at a quarter and three quarters of $80$: cumulative frequencies $20$ and $60$.', tex: 'Q_1 = 24, \\quad Q_3 = 40'},
        {text: 'The interquartile range is the upper quartile minus the lower quartile.', tex: '\\text{IQR} = 40 - 24 = 16'},
        {text: 'Sense check: the median $31$ lies between $Q_1$ and $Q_3$, as it must.'}
      ],
      answer: 'Median $31$ minutes, IQR $16$ minutes'
    },
    {
      title: 'An exam-style question',
      level: 3,
      question: 'The masses of $60$ parcels are grouped: $0<m\\le10$: $6$, $10<m\\le20$: $9$, $20<m\\le30$: $15$, $30<m\\le40$: $15$, $40<m\\le50$: $15$. Use cumulative frequency to estimate the median and the interquartile range, and how many parcels weigh more than $40$ kg.',
      steps: [
        {text: 'Make the running totals. The upper boundaries are $10$, $20$, $30$, $40$, $50$ and the last total must be $60$.', tex: '6, \\; 15, \\; 30, \\; 45, \\; 60'},
        {text: 'Plot the points $(0, 0)$, $(10, 6)$, $(20, 15)$, $(30, 30)$, $(40, 45)$, $(50, 60)$ and join them.'},
        {text: 'The median is at $\\frac{60}{2} = 30$. The point $(30, 30)$ is on the graph, so the median is $30$ kg.', tex: '\\text{median} = 30'},
        {text: 'The quartiles are at $15$ and $45$, which are the points $(20, 15)$ and $(40, 45)$.', tex: 'Q_1 = 20, \\quad Q_3 = 40, \\quad \\text{IQR} = 40 - 20 = 20'},
        {text: 'At $40$ kg the running total is $45$: that is how many are $40$ kg or lighter. Subtract from the total to find the rest.', tex: '60 - 45 = 15'}
      ],
      answer: 'Median $30$ kg, IQR $20$ kg, $15$ parcels heavier than $40$ kg'
    }
  ],

  mistakes: [
    {
      wrong: 'Plotting the point for the class $20\\text{--}30$ at the middle, $x = 25$.',
      right: 'Plot at the upper boundary, $x = 30$.',
      why: 'The running total only includes the whole class once you reach its end. At $x = 25$ only part of the class has been counted, so the point claims the running total is reached too early (too far left).'
    },
    {
      wrong: 'For $80$ values, reading the median at $x = 30$, half way along the horizontal axis.',
      right: 'Read at cumulative frequency $40$ on the vertical axis, then go across and down.',
      why: 'The median is the middle value, so it needs half of the values below it: $\\frac{N}{2} = 40$. Half way along the horizontal axis is half of the range of times, not half of the people.'
    },
    {
      wrong: '"The median is $40$" (stopping when you reach cumulative frequency $40$).',
      right: 'The median is the value read across from $40$, for example $35$ minutes.',
      why: 'The $40$ is only where you look on the vertical axis. The answer is a time (or mass, or length), so it has the unit of the horizontal axis.'
    }
  ],

  questions: [
    // ---- Level 1 ----
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The frequencies of four classes are $4$, $9$, $13$ and $6$. Find the cumulative frequency at the end of the third class.',
      answer: {type: 'number', value: 26},
      hint: 'Cumulative frequency is a running total of the first three frequencies.',
      solution: ['$4 + 9 + 13 = 26$', 'The cumulative frequency at the end of the third class is $26$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A cumulative frequency graph has $60$ values altogether. At which cumulative frequency do you read the median?',
      answer: {type: 'mcq', choices: ['$30$', '$15$', '$45$', '$60$'], correct: 0,
        why: {1: '$15$ is a quarter of $60$: that is where you read the lower quartile.',
          2: '$45$ is three quarters of $60$: that is the upper quartile.',
          3: '$60$ is all the values, so it is the highest point on the curve, not the middle.'}},
      hint: 'The median is the middle value, with half of the values below it.',
      solution: ['The median is at $\\frac{N}{2} = \\frac{60}{2} = 30$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The lower quartile of some data is $12$ and the upper quartile is $31$. Find the interquartile range.',
      answer: {type: 'number', value: 19},
      hint: 'The interquartile range is the difference between the two quartiles.',
      solution: ['$\\text{IQR} = Q_3 - Q_1$', '$31 - 12 = 19$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A cumulative frequency graph is drawn for $200$ values. At which cumulative frequency do you read the upper quartile?',
      answer: {type: 'number', value: 150},
      hint: 'The upper quartile is three quarters of the way up the vertical axis.',
      solution: ['$Q_3$ is at $\\frac{3}{4} \\times N$', '$\\frac{3}{4} \\times 200 = 150$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The graph shows the times, in minutes, taken by $80$ people to finish a puzzle. Use the graph to estimate the median time.',
      figure: ogive(XS, CF, {xl: 'minutes', yl: 'cumulative frequency'}),
      answer: {type: 'number', value: 35, tol: 1, unit: 'minutes'},
      hint: 'Half of $80$ is the position. Find it on the vertical axis, go across to the curve and down.',
      solution: ['The median is at $\\frac{80}{2} = 40$.', 'Across from $40$ to the curve, then down: the time is $35$ minutes.']
    },
    // ---- Level 2 ----
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'The graph shows the times taken by $80$ people to finish a puzzle. Use it to estimate the interquartile range, in minutes.',
      figure: ogive(XS, CF, {xl: 'minutes', yl: 'cumulative frequency'}),
      answer: {type: 'number', value: 25, tol: 1.5, unit: 'minutes'},
      hint: 'Read two values: one at a quarter of $80$ and one at three quarters of $80$.',
      solution: ['$\\frac{80}{4} = 20$ gives $Q_1 = 20$.', '$\\frac{3 \\times 80}{4} = 60$ gives $Q_3 = 45$.', '$\\text{IQR} = 45 - 20 = 25$ minutes.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The graph shows the times taken by $80$ people to finish a puzzle. Estimate how many people took more than $30$ minutes.',
      figure: ogive(XS, CF, {xl: 'minutes', yl: 'cumulative frequency'}),
      answer: {type: 'number', value: 50, tol: 1},
      hint: 'Go up from $30$ on the horizontal axis to the curve and across. That reads how many took $30$ minutes or less.',
      solution: ['At $30$ minutes the cumulative frequency is $30$, so $30$ people took $30$ minutes or less.', '$80 - 30 = 50$ people took more than $30$ minutes.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The graph shows the times taken by $80$ people to finish a puzzle. Estimate the $90$th percentile.',
      figure: ogive(XS, CF, {xl: 'minutes', yl: 'cumulative frequency'}),
      answer: {type: 'number', value: 52, tol: 1.5, unit: 'minutes'},
      hint: 'Work out $90\\%$ of $80$ first. That is where you read on the vertical axis.',
      solution: ['$\\frac{90}{100} \\times 80 = 72$.', 'Across from $72$ to the curve and down: about $52$ minutes.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A class $20 < t \\le 30$ has frequency $16$. When drawing a cumulative frequency graph, the running total up to the end of this class is $47$. Where is the point plotted?',
      answer: {type: 'mcq', choices: ['$(30, 47)$', '$(25, 47)$', '$(20, 47)$', '$(30, 16)$'], correct: 0,
        why: {1: 'The middle of the class, $25$, is for a different kind of graph. Cumulative frequency uses the upper boundary.',
          2: '$20$ is the lower boundary: the whole class has not been counted by then.',
          3: '$16$ is the frequency of this class. The graph uses the running total, $47$.'}},
      hint: 'Which end of the class is the first moment when every value in the class has been counted?',
      solution: ['Plot the running total at the upper class boundary.', 'The point is $(30, 47)$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The marks of $60$ students are grouped as follows. How many students scored more than $60$ marks? $$\\begin{array}{c|ccccc} \\text{Mark} & 0\\text{--}20 & 20\\text{--}40 & 40\\text{--}60 & 60\\text{--}80 & 80\\text{--}100 \\\\ \\hline \\text{Frequency} & 5 & 12 & 23 & 15 & 5 \\end{array}$$',
      answer: {type: 'number', value: 20},
      hint: 'Find the cumulative frequency at $60$ marks, then subtract it from the total of $60$.',
      solution: ['Up to $60$ marks: $5 + 12 + 23 = 40$.', 'More than $60$ marks: $60 - 40 = 20$ students.']
    },
    // ---- Level 3 ----
    {
      id: 'q11', level: 3, calc: false,
      prompt: 'The cumulative frequency graph shows the lengths, in cm, of $100$ fish. The longest $10\\%$ of fish are sold at a premium. Estimate the length above which a fish is sold at a premium.',
      figure: ogive([0, 10, 20, 30, 40, 50, 60], [0, 10, 25, 50, 75, 95, 100], {xl: 'cm', yl: 'cumulative frequency', ystep: 10}),
      answer: {type: 'number', value: 47.5, tol: 1.5, unit: 'cm'},
      hint: 'The longest $10\\%$ lie above the $90$th percentile. What cumulative frequency is $90\\%$ of $100$?',
      solution: ['$90\\%$ of $100 = 90$ fish are shorter than the premium length.', 'Across from $90$ to the curve and down: the length is about $47.5$ cm.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'The times taken by $80$ people are grouped as shown. Assume the times in each class are spread evenly and estimate the median time, using the cumulative frequencies. $$\\begin{array}{c|cccccc} \\text{Time (min)} & 0\\text{--}10 & 10\\text{--}20 & 20\\text{--}30 & 30\\text{--}40 & 40\\text{--}50 & 50\\text{--}60 \\\\ \\hline \\text{Frequency} & 6 & 14 & 10 & 20 & 20 & 10 \\end{array}$$',
      answer: {type: 'number', value: 35, tol: 0.5, unit: 'minutes'},
      hint: 'The median is at cumulative frequency $40$. Which class does the $40$th value fall in, and how far through it is it?',
      solution: ['Running totals: $6, 20, 30, 50, 70, 80$.', 'The $40$th value is in the class $30\\text{--}40$: $30$ people are below it, so we need $10$ more, out of $20$ in the class.', '$30 + \\frac{10}{20} \\times 10 = 35$ minutes.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Group A of students has a median score of $38$ and an interquartile range of $14$. Group B has a median of $31$ and an interquartile range of $22$. Which statement is correct?',
      answer: {type: 'mcq', choices: ['Group A had the higher median (typical) score and its scores were more consistent.',
        'Group B had the higher median score because its interquartile range is bigger.',
        'Group A was less consistent because its median is bigger.',
        'The groups cannot be compared without the total number of students.'], correct: 0,
        why: {1: 'A bigger IQR means a bigger spread, not a higher score. The median measures the typical score.',
          2: 'Consistency is about spread (the IQR), not about the median. A smaller IQR means more consistent.',
          3: 'Medians and interquartile ranges can be compared directly, even for groups of different sizes.'}},
      hint: 'Use the median to compare the typical score and the interquartile range to compare spread. A smaller spread means more consistent.',
      solution: ['Median: $38 > 31$, so Group A had the higher typical score.', 'IQR: $14 < 22$, so Group A is less spread out: more consistent.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A cumulative frequency graph shows the times of $80$ runners. From the graph, $52$ runners took $40$ minutes or less. Find the percentage of runners who took more than $40$ minutes.',
      answer: {type: 'number', value: 35, unit: '%'},
      hint: 'First find how many took more than $40$ minutes, then write it as a percentage of $80$.',
      solution: ['More than $40$ minutes: $80 - 52 = 28$ runners.', '$\\frac{28}{80} \\times 100 = 35\\%$']
    }
  ],

  generators: [
    {
      // Build a running total from a grouped table
      id: 'g-cf-run', level: 1,
      make(r) {
        const c = r.pick(CONTEXTS), n = r.int(4, 5), w = r.pick([5, 10, 20]);
        const freqs = Array.from({length: n}, () => r.int(3, 15));
        const bounds = Array.from({length: n + 1}, (_, i) => i * w);
        const k = r.int(2, n - 1);   // never the last class, whose total is already given in the prompt
        const total = freqs.slice(0, k).reduce((a, b) => a + b, 0);
        const sum = freqs.slice(0, k).join(' + ');
        return {
          level: 1, calc: false,
          prompt: `The table shows ${c.what(freqs.reduce((a, b) => a + b, 0))}. Find the cumulative frequency at the upper boundary of the class ${bounds[k - 1]}–${bounds[k]}. ${freqTable(c.u, bounds, freqs)}`,
          answer: {type: 'number', value: total},
          hint: `Add up the frequencies of the first ${k} classes.`,
          solution: [`$${sum} = ${total}$`, `The cumulative frequency at ${bounds[k]} ${c.u} is $${total}$.`]
        };
      }
    },
    {
      // Which cumulative frequency to read at
      id: 'g-position', level: 1,
      make(r) {
        const N = r.pick([40, 60, 80, 120, 160, 200, 240]);
        const [name, p] = r.pick([['lower quartile', 25], ['median', 50], ['upper quartile', 75], ['10th percentile', 10], ['90th percentile', 90], ['20th percentile', 20], ['80th percentile', 80]]);
        const v = N * p / 100;
        return {
          level: 1, calc: false,
          prompt: `A cumulative frequency graph is drawn for $${N}$ values. At which cumulative frequency do you read the ${name}?`,
          answer: {type: 'number', value: v},
          hint: `The ${name} is at $${p}\\%$ of the way up, so find $${p}\\%$ of $${N}$.`,
          solution: [`$${p}\\% \\text{ of } ${N} = \\frac{${p}}{100} \\times ${N}$`, `$= ${v}$`]
        };
      }
    },
    {
      // Read the median, a quartile or the IQR from a graph whose quartile points sit on grid crossings
      id: 'g-read-stat', level: 2,
      make(r) {
        const N = r.pick([80, 120, 160, 200]), w = r.pick([5, 10, 20]), u = N / 40, c = r.pick(CONTEXTS);
        const idx = r.pick([[1, 2, 3], [1, 2, 4], [1, 3, 4], [1, 3, 5], [2, 3, 4], [2, 3, 5], [2, 4, 5], [1, 2, 5]]);
        const anchors = new Map([[0, 0], [idx[0], N / 4], [idx[1], N / 2], [idx[2], 3 * N / 4], [6, N]]);
        const cfs = [];
        for (let i = 0; i <= 6; i++) {
          if (anchors.has(i)) {cfs.push(anchors.get(i)); continue;}
          let lo = i - 1, hi = i + 1;
          while (!anchors.has(hi)) hi++;
          const a = cfs[lo], b = anchors.get(hi);
          cfs.push(a + Math.round((b - a) * (1 / (hi - lo)) / u) * u);
        }
        const xs = [0, 1, 2, 3, 4, 5, 6].map(i => i * w);
        const q1 = xs[idx[0]], md = xs[idx[1]], q3 = xs[idx[2]];
        const t = r.pick(['median', 'lower quartile', 'upper quartile', 'interquartile range']);
        const ans = {median: md, 'lower quartile': q1, 'upper quartile': q3, 'interquartile range': q3 - q1}[t];
        const sol = {
          median: [`$\\frac{${N}}{2} = ${N / 2}$`, `Across from $${N / 2}$ and down: ${md} ${c.u}.`],
          'lower quartile': [`$\\frac{${N}}{4} = ${N / 4}$`, `Across from $${N / 4}$ and down: ${q1} ${c.u}.`],
          'upper quartile': [`$\\frac{3 \\times ${N}}{4} = ${3 * N / 4}$`, `Across from $${3 * N / 4}$ and down: ${q3} ${c.u}.`],
          'interquartile range': [`$Q_1$ is at $${N / 4}$ and $Q_3$ at $${3 * N / 4}$.`, `$Q_1 = ${q1}$ and $Q_3 = ${q3}$.`, `$\\text{IQR} = ${q3} - ${q1} = ${q3 - q1}$ ${c.u}.`]
        }[t];
        const pos = {median: `half of $${N}$, which is $${N / 2}$`, 'lower quartile': `a quarter of $${N}$, which is $${N / 4}$`, 'upper quartile': `three quarters of $${N}$, which is $${3 * N / 4}$`, 'interquartile range': `a quarter and three quarters of $${N}$, which are $${N / 4}$ and $${3 * N / 4}$`}[t];
        return {
          level: 2, calc: false,
          prompt: `The cumulative frequency graph shows ${c.what(N)}. Use the graph to estimate the ${t}.`,
          figure: ogive(xs, cfs, {xl: c.xl, yl: 'cumulative frequency', ystep: N / 8}),
          answer: {type: 'number', value: ans, tol: w / 4},
          hint: `Read at ${pos}${t === 'interquartile range' ? ', then subtract' : ''}.`,
          solution: sol
        };
      }
    },
    {
      // Count of values below or above a boundary, read from the graph
      id: 'g-read-count', level: 2,
      make(r) {
        const N = r.pick([40, 60, 80, 100, 120, 160, 200]), w = r.pick([5, 10, 20]), c = r.pick(CONTEXTS), u = N / 20;
        const picks = new Set();
        while (picks.size < 5) picks.add(r.int(1, 19));
        const cfs = [0, ...[...picks].sort((a, b) => a - b).map(v => v * u), N];
        const xs = [0, 1, 2, 3, 4, 5, 6].map(i => i * w);
        const i = r.int(1, 5), k = xs[i], above = r.chance(0.5);
        return {
          level: 2, calc: false,
          prompt: `The cumulative frequency graph shows ${c.what(N)}. Estimate how many of them ${above ? `are more than` : `are less than`} $${k}$ ${c.u}.`,
          figure: ogive(xs, cfs, {xl: c.xl, yl: 'cumulative frequency', ystep: N / 10}),
          answer: {type: 'number', value: above ? N - cfs[i] : cfs[i], tol: Math.max(1, u / 2)},
          hint: above ? `Go up from $${k}$ to the curve and across. That reads how many are $${k}$ or less: subtract it from $${N}$.` : `Go up from $${k}$ on the horizontal axis to the curve, then across to the vertical axis.`,
          solution: above ? [`At $${k}$ the cumulative frequency is $${cfs[i]}$.`, `$${N} - ${cfs[i]} = ${N - cfs[i]}$`] : [`Up from $${k}$ to the curve, then across: the cumulative frequency is $${cfs[i]}$.`, `So $${cfs[i]}$ are less than $${k}$ ${c.u}.`]
        };
      }
    },
    {
      // Estimate a median or quartile by interpolating in a grouped table
      id: 'g-interp', level: 3,
      make(r) {
        const N = 80, w = r.pick([10, 20]), s = r.pick([0, 10, 20, 30]);
        const [name, t] = r.pick([['lower quartile', 20], ['median', 40], ['upper quartile', 60]]);
        let j, k, remain;
        do {
          j = r.int(1, 3); k = r.int(2, 5);
          remain = N - t - (4 - j) * k;
        } while (remain < 2);
        const f = 4 * k, a = t - j * k;
        const pre = split(r, a, a >= 6 ? r.int(1, 2) : 1);
        const post = split(r, remain, remain >= 4 ? 2 : 1);
        const freqs = [...pre, f, ...post];
        const bounds = freqs.map((_, i) => s + i * w).concat([s + freqs.length * w]);
        const lo = bounds[pre.length], ans = lo + w * j / 4;
        const c = r.pick([{head: 'Time (min)', what: 'times, in minutes, of 80 people'}, {head: 'Mass (kg)', what: 'masses, in kg, of 80 parcels'}, {head: 'Length (cm)', what: 'lengths, in cm, of 80 plants'}]);
        const run = freqs.map((_, i) => freqs.slice(0, i + 1).reduce((x, y) => x + y, 0));
        return {
          level: 3, calc: false,
          prompt: `The table shows the ${c.what}. Assume the values in each class are spread evenly. Estimate the ${name} using the cumulative frequencies. ${freqTable(c.head, bounds, freqs)}`,
          answer: {type: 'number', value: ans, tol: 0.01},
          hint: `The ${name} is at cumulative frequency $${t}$. Find the class where the running total reaches $${t}$, then work out how far through that class you are.`,
          solution: [`Running totals: $${run.join(', ')}$.`,
            `The ${t}th value is in the class ${lo}–${lo + w}: $${a}$ values are below it, so we need $${t - a}$ more out of $${f}$.`,
            `$${lo} + \\frac{${t - a}}{${f}} \\times ${w} = ${tex.num(ans)}$`]
        };
      }
    },
    {
      // Percentage between two read-off values
      id: 'g-percent', level: 3,
      make(r) {
        const N = r.pick([40, 80, 120, 160, 200]), u = N / 20, c = r.pick(CONTEXTS);
        const below = r.int(2, 8) * u, above = r.int(2, 8) * u, a = r.pick([10, 15, 20]), b = a + r.pick([20, 30]);
        const mid = N - below - above, pct = Math.round(mid * 1000 / N) / 10;
        return {
          level: 3, calc: false,
          prompt: `A cumulative frequency graph shows ${c.what(N)}. Reading from the graph, $${below}$ of them are less than $${a}$ ${c.u}, and $${above}$ of them are more than $${b}$ ${c.u}. Find the percentage that are between $${a}$ and $${b}$ ${c.u}.`,
          answer: {type: 'number', value: pct},
          hint: 'Subtract the two outside groups from the total to find how many are in between, then write that as a percentage of the total.',
          solution: [`$${N} - ${below} - ${above} = ${mid}$ are in between.`, `$\\frac{${mid}}{${N}} \\times 100 = ${tex.num(pct)}\\%$`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Typical and spread',
        layout: 'board',
        beats: [
          {say: 'Eighty people were timed on a puzzle. What is a typical time, and how spread out are the times?',
            do: [{title: 'Cumulative frequency'}, {text: 'Puzzle times for 80 people', tone: 'accent'}]},
          {say: 'The times are grouped, so we can not see each one. But a cumulative frequency graph lets us estimate both anyway.',
            do: [{list: ['Typical: the median', 'Spread: the interquartile range']}]},
          {say: 'Everything comes from one curve. First, the table that builds it.',
            do: [{text: 'One curve answers both', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Running totals',
        layout: 'board',
        beats: [
          {say: 'Here are the times in ten minute classes, with how many people fell in each class.',
            do: [{clear: 'board'}, {title: 'Running totals'}, {math: cfTable(0), id: 'tab'}]},
          {say: 'Cumulative frequency is a running total. It counts how many people had finished by the end of each class.',
            do: [{text: 'Cumulative frequency = running total', tone: 'accent'}]},
          {say: 'The first class has six people, so six had finished by ten minutes.',
            do: [{replace: 'tab', math: cfTable(1)}]},
          {say: 'Now add the next class. Six plus fourteen is twenty. By twenty minutes, twenty people had finished.',
            do: [{replace: 'tab', math: cfTable(2)}, {math: '6 + 14 = 20', id: 'add'}]},
          {say: 'Keep adding. Thirty, then fifty, then seventy, and finally eighty.',
            do: [{replace: 'tab', math: cfTable(6)}]},
          {say: 'The last total must equal everyone: eighty. That is a handy check on your adding.',
            do: [{text: 'Last total = 80 = everyone', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Plotting the curve',
        layout: 'split',
        figure: {view: [-5, 68, -5, 92], axes: true, grid: true, ticks: [10, 10], axisLabels: ['t', 'cf']},
        beats: [
          {say: 'Now plot it. Time goes along the bottom, and cumulative frequency goes up the side.',
            do: [{title: 'Plotting the curve'}, {text: 'Across: time. Up: running total.', tone: 'accent'}]},
          {say: 'At zero minutes nobody has finished, so the graph starts at the origin.',
            do: [{draw: {point: [0, 0], id: 'p0', color: 'yellow'}}, {math: '(0, 0)', id: 'a0'}]},
          {say: 'By ten minutes, six people. We plot at the end of the class, the upper boundary, because only then has the whole class finished.',
            do: [{draw: {point: [10, 6], id: 'p1', color: 'yellow'}}, {math: '(10, 6)', id: 'a1', note: 'upper boundary'}]},
          {say: 'Twenty minutes, twenty people. Thirty, thirty. Forty, fifty. Fifty, seventy. Sixty, eighty.',
            do: [{draw: [{point: [20, 20], id: 'p2', color: 'yellow'}, {point: [30, 30], id: 'p3', color: 'yellow'}, {point: [40, 50], id: 'p4', color: 'yellow'},
              {point: [50, 70], id: 'p5', color: 'yellow'}, {point: [60, 80], id: 'p6', color: 'yellow'}]},
            {math: '(20, 20) \\ (30, 30) \\ (40, 50)', id: 'a2'}, {math: '(50, 70) \\ (60, 80)', id: 'a3'}]},
          {say: 'Join the points. Straight lines here for clarity; in an exam you draw a smooth curve. It only ever climbs, because a running total never goes down.',
            do: [{draw: XS.slice(0, -1).map((x, i) => ({seg: [[x, CF[i]], [XS[i + 1], CF[i + 1]]], id: 's' + i, color: 'blue'}))}]}
        ]
      },
      {
        chapter: 'Reading the curve',
        layout: 'split',
        figure: {view: [-5, 68, -5, 92], axes: true, grid: true, ticks: [10, 10], axisLabels: ['t', 'cf']},
        beats: [
          {say: 'There are eighty people, so the median is the middle one: halfway up the axis, at forty.',
            do: [{draw: [...curve(), guide('m1', [0, 40], [30, 40])]}, {title: 'Reading the curve'}, {math: '\\tfrac{80}{2} = 40', id: 'h'}]},
          {say: 'Go across from forty to the curve, then straight down. The median time is about thirty five minutes.',
            do: [{draw: [guide('m1b', [30, 40], [35, 40]), guide('m2', [35, 40], [35, 0])]}, {math: '\\text{median} \\approx 35', id: 'med', note: 'minutes'}, {box: 'med'}]},
          {say: 'A quarter of the people finished faster than the lower quartile, so it sits a quarter of the way up: twenty. Across and down gives twenty minutes.',
            do: [{draw: [guide('q1', [0, 20], [20, 20]), guide('q1b', [20, 20], [20, 0])]}, {math: 'Q_1 = 20', id: 'q1t'}]},
          {say: 'The upper quartile is three quarters of the way up: sixty. That reads forty five minutes.',
            do: [{draw: [guide('q3', [0, 60], [45, 60]), guide('q3b', [45, 60], [45, 0])]}, {math: 'Q_3 = 45', id: 'q3t'}]},
          {say: 'The interquartile range is the upper quartile minus the lower quartile. Forty five minus twenty is twenty five minutes.',
            do: [{math: '\\text{IQR} = 45 - 20 = 25', id: 'iqr'}, {box: 'iqr'}]},
          {say: 'So the middle half of the people were spread over just twenty five minutes.',
            do: [{text: 'Middle 50% lie within 25 minutes', tone: 'muted'}]},
          {say: 'Your turn. Estimate the ninetieth percentile. First work out which cumulative frequency to read at.',
            do: [{clear: 'all'}, {draw: curve('t')},{math: '90\\text{th percentile}', id: 'tq'}, {try: 'Estimate the $90$th percentile of the times.', seconds: 8}]},
          {say: 'Ninety percent of eighty is seventy two. Across from seventy two, the curve is at about fifty two minutes.',
            do: [{answer: '$0.9 \\times 80 = 72$, so about $52$ minutes'}, {draw: [guide('t1', [0, 72], [52, 72], 'green'), guide('t2', [52, 72], [52, 0], 'green')]}]}
        ]
      },
      {
        chapter: 'Exam style',
        layout: 'split',
        figure: {view: [-5, 68, -5, 92], axes: true, grid: true, ticks: [10, 10], axisLabels: ['t', 'cf']},
        beats: [
          {say: 'Exam style. Estimate how many people took more than forty five minutes.',
            do: [{draw: curve()}, {title: 'Longer than 45 minutes'}, {math: 't > 45', id: 'q'}]},
          {say: 'Go up from forty five on the bottom axis to the curve, then across to the side.',
            do: [{draw: [guide('e1', [45, 0], [45, 60]), guide('e2', [45, 60], [0, 60])]}]},
          {say: 'That reads sixty. So sixty people finished within forty five minutes. But we want longer than that.',
            do: [{math: '\\text{cf}(45) = 60', id: 'c45'}]},
          {say: 'Subtract from the total, eighty. Twenty people took more than forty five minutes.',
            do: [{math: '80 - 60 = 20', id: 'sub'}, {box: 'sub'}]},
          {say: 'As a percentage, twenty out of eighty is twenty five percent.',
            do: [{math: '\\tfrac{20}{80} \\times 100 = 25\\%', id: 'pc'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Mistake one. Plotting a class at its middle. For the class twenty to thirty, that would be twenty five.',
            do: [{title: 'Three slips to avoid'}, {math: '(25, 30)', id: 'w1', note: 'wrong: middle of the class'}, {strike: 'w1'}]},
          {say: 'The whole class is only counted by its end, so plot at the upper boundary, thirty.',
            do: [{math: '(30, 30)', id: 'r1', note: 'upper boundary'}]},
          {say: 'Mistake two. Reading the median halfway along the time axis, instead of halfway up the total.',
            do: [{clear: 'board'}, {math: '\\text{median at } t = 30', id: 'w2', note: 'wrong: halfway along'}, {strike: 'w2'}]},
          {say: 'The median needs half of the people below it, so read at forty on the vertical axis.',
            do: [{math: '\\text{read at } \\text{cf} = 40', id: 'r2', note: 'half of 80'}]},
          {say: 'Mistake three. Saying the median is forty. Forty is only where you look.',
            do: [{clear: 'board'}, {math: '\\text{median} = 40', id: 'w3', note: 'wrong: that is a position'}, {strike: 'w3'}]},
          {say: 'Go across to the curve and down. The answer is a time: about thirty five minutes.',
            do: [{math: '\\text{median} \\approx 35 \\text{ min}', id: 'r3'}, {box: 'r3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-5, 68, -5, 92], axes: true, grid: true, ticks: [10, 10], axisLabels: ['t', 'cf']},
        beats: [
          {say: 'To recap. Add the frequencies to make running totals, and check the last one is the total.',
            do: [{draw: curve()}, {title: 'Recap'}, {list: ['Running totals, last one is $N$']}]},
          {say: 'Plot at the upper boundaries, start at zero, and join the points.',
            do: [{list: ['Plot at upper boundaries']}]},
          {say: 'Read across at a quarter, a half and three quarters of the total. Then go down for the answer.',
            do: [{draw: [guide('r1', [0, 20], [20, 20]), guide('r2', [0, 40], [35, 40]), guide('r3', [0, 60], [45, 60])]}, {list: ['Read at $\\tfrac{N}{4}$, $\\tfrac{N}{2}$, $\\tfrac{3N}{4}$']}]},
          {say: 'The interquartile range is the upper quartile minus the lower quartile. Well done.',
            do: [{math: '\\text{IQR} = Q_3 - Q_1', id: 'fin'}, {box: 'fin'}]}
        ]
      }
    ]
  }
};
