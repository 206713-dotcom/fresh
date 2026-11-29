// Histograms and frequency density (0580 E9.7): bar area = frequency, frequency density = frequency ÷ class width,
// drawing and reading histograms with unequal class widths, estimating part of a bar. Cumulative frequency and
// quartiles live in `cumulative`; mean from grouped data is left to `averages`.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Histogram figure for a practice card. bars = [[lower, upper, frequency density], ...], starting at 0. */
function histFig(bars, v = 'x') {
  const x1 = bars[bars.length - 1][1], top = Math.max(...bars.map(b => b[2]));
  const ystep = top > 3 ? 1 : 0.5, ymax = Math.ceil((top + 0.3) / ystep) * ystep;
  const xstep = x1 > 40 ? 10 : x1 > 20 ? 5 : 2;
  return {
    view: [-Math.min(x1 * 0.1, xstep * 0.6), x1 * 1.15, -ymax * 0.02, ymax], axes: true, grid: true, ticks: [xstep, ystep], axisLabels: [v, '\\text{Frequency density}'],
    items: bars.map(b => ({rect: [[b[0], 0], b[1] - b[0], b[2]], color: 'blue', fill: true}))
  };
}
/** "10 < x ≤ 30" for TeX. */
const cls = (lo, hi, v = 'x') => `${lo} < ${v} \\le ${hi}`;
const n = tex.num;
/** Frequency of a bar. */
const fq = b => roundTo((b[1] - b[0]) * b[2], 6);

const CONTEXTS = [
  {v: 't', what: 'the times, $t$ minutes, that customers waited at a clinic'},
  {v: 'h', what: 'the heights, $h$ cm, of seedlings in a nursery'},
  {v: 'm', what: 'the masses, $m$ grams, of apples picked in an orchard'},
  {v: 'd', what: 'the distances, $d$ km, that workers travel to a factory'}
];
const PATTERNS = [[10, 10, 20, 40], [10, 20, 20, 10], [20, 10, 10, 30], [10, 10, 20, 30], [20, 20, 10, 10], [10, 30, 20, 20], [10, 10, 10, 20, 20]];
/** Random histogram starting at 0 with frequency densities in halves (so every frequency is a whole number). */
function randomBars(r) {
  let lo = 0;
  let prev = 0;
  return r.pick(PATTERNS).map(w => { let h = r.int(1, 7) / 2; while (h === prev) h = r.int(1, 7) / 2; prev = h; const b = [lo, lo + w, h]; lo += w; return b; });
}

export default {
  id: 'histograms',
  title: 'Histograms and frequency density',
  unit: 'statistics',
  tier: 'extended',
  requires: ['charts'],
  syllabus: {'0580': ['E9.7']},
  summary: 'Use bar areas to represent frequencies when class widths differ.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'News reports, school data and science results are often grouped into classes of different widths. A histogram draws them fairly, so a wide class cannot look bigger than it really is.',
    sections: [
      {
        title: 'Why the height of a bar is not enough',
        body: [
          'In a bar chart every class has the same width, so a taller bar means a bigger frequency. With **unequal class widths** that stops being true: a wide class looks huge simply because it is wide.',
          'A histogram fixes this by making the **area** of each bar show the frequency. Two bars with the same area stand for the same number of values, however tall or wide they are.'
        ],
        tip: 'In a histogram the bars touch each other, because the classes join up with no gaps.'
      },
      {
        title: 'Frequency density',
        body: [
          'Area is height times width, so for a bar to have area equal to the frequency, its height must be the frequency divided by the class width. This height is the **frequency density**.',
          'It measures how crowded a class is: the frequency density of $2$ means two values for every one unit of the scale. The vertical axis of a histogram is always labelled "Frequency density".',
          'Class width is the upper boundary minus the lower boundary: for $10 < x \\le 30$ the width is $30 - 10 = 20$, not $10$ or $30$.'
        ],
        formula: '\\text{frequency density} = \\dfrac{\\text{frequency}}{\\text{class width}}',
        tip: 'Rearranged: frequency = frequency density × class width. That is the area of the bar.'
      },
      {
        title: 'Drawing and reading a histogram',
        body: [
          'To draw one, add two rows to the table: class width, then frequency density. Plot the scale for the data along the bottom and frequency density up the side. Draw each bar from its lower to its upper boundary, with the height equal to its frequency density.',
          'To read one, find each bar\'s width and height and multiply. Add the areas to get the total frequency.'
        ]
      },
      {
        title: 'Estimating part of a bar',
        body: [
          'If a question asks about values beyond a point that falls inside a bar, take only that share of the bar\'s width: width of the part times the height of the bar.',
          'This assumes the values in the class are spread evenly, so your answer is an **estimate**. Say "estimate" or "about" in your answer.'
        ],
        tip: 'Sense check: your estimate for part of a class must be smaller than the frequency of the whole class.'
      }
    ],
    keyFacts: [
      {label: 'Frequency density', tex: '\\text{FD} = \\dfrac{\\text{frequency}}{\\text{class width}}'},
      {label: 'Frequency from a histogram bar (its area)', tex: '\\text{frequency} = \\text{FD} \\times \\text{class width}'},
      {label: 'Class width', tex: '\\text{upper boundary} - \\text{lower boundary}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Finding frequency densities',
      level: 1,
      question: 'The heights of $84$ plants are shown. Find the frequency density of each class.  $\\;0 < h \\le 10$: $12$;  $10 < h \\le 30$: $30$;  $30 < h \\le 40$: $24$;  $40 < h \\le 60$: $18$.',
      steps: [
        {text: 'Find each class width first: upper boundary minus lower boundary.', tex: '10,\\quad 20,\\quad 10,\\quad 20'},
        {text: 'Divide each frequency by its own width, because the height is the crowding per unit of height.', tex: '\\dfrac{12}{10} = 1.2,\\quad \\dfrac{30}{20} = 1.5,\\quad \\dfrac{24}{10} = 2.4,\\quad \\dfrac{18}{20} = 0.9'},
        {text: 'Check: area of each bar gives back the frequency, for example $1.5 \\times 20 = 30$. The total of all areas is $12 + 30 + 24 + 18 = 84$.'}
      ],
      answer: 'Frequency densities $1.2,\\ 1.5,\\ 2.4,\\ 0.9$.'
    },
    {
      title: 'Reading a histogram',
      level: 2,
      question: 'A histogram has bars with these heights: $0 < x \\le 10$ is $0.8$ high; $10 < x \\le 25$ is $2.4$ high; $25 < x \\le 30$ is $3.2$ high; $30 < x \\le 50$ is $1.1$ high. How many values are there in total?',
      steps: [
        {text: 'The height is a frequency density, not a frequency. The frequency is the area: height times width.', tex: '0.8 \\times 10 = 8'},
        {text: 'Do the same for each bar. The widths are $15$, $5$ and $20$ for the other three.', tex: '2.4 \\times 15 = 36,\\quad 3.2 \\times 5 = 16,\\quad 1.1 \\times 20 = 22'},
        {text: 'Add the frequencies to get the total.', tex: '8 + 36 + 16 + 22 = 82'}
      ],
      answer: '$82$ values.'
    },
    {
      title: 'Exam-style: estimating part of a bar',
      level: 3,
      question: 'Use the histogram in the previous example to estimate how many values are greater than $20$.',
      steps: [
        {text: 'The value $20$ falls inside the bar $10 < x \\le 25$. Only the part of the bar from $20$ to $25$ counts.', tex: '25 - 20 = 5'},
        {text: 'Its area is the width of that part times the height of the bar. We assume the values are evenly spread within the class.', tex: '5 \\times 2.4 = 12'},
        {text: 'Add the whole bars above $25$: those are the frequencies $16$ and $22$ we already found.', tex: '12 + 16 + 22 = 50'},
        {text: 'Sense check: $12$ is less than the $36$ in the whole class, and $50$ is less than the total of $82$.'}
      ],
      answer: 'About $50$ values.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Reading the height as the frequency: "the bar $10 < x \\le 20$ is $3$ high, so $3$ values".',
      right: 'The height is frequency density. Frequency = $3 \\times 10 = 30$.',
      why: 'The vertical axis is "Frequency density", so the frequency is the area. Without the width, the number means nothing: a bar twice as wide with the same height holds twice as many values.'
    },
    {
      wrong: 'Taking the tallest bar as the class with the most values.',
      right: 'Compare areas. A bar $10$ wide and $3$ high holds $30$; a bar $20$ wide and $2$ high holds $40$.',
      why: 'Height only shows how crowded a class is. A wide, shorter bar can still contain more values than a narrow, taller one.'
    },
    {
      wrong: 'Dividing by the upper boundary: for $20 < x \\le 50$ with frequency $60$, writing $60 \\div 50 = 1.2$.',
      right: 'The width is $50 - 20 = 30$, so frequency density $= 60 \\div 30 = 2$.',
      why: 'Class width is the length of the class on the scale: upper boundary minus lower boundary. The boundaries themselves are positions, not widths.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'In a grouped frequency table, the class $0 < x \\le 8$ has frequency $24$. Work out the frequency density of this class.',
      answer: {type: 'number', value: 3},
      hint: 'Frequency density is frequency divided by class width. First find the width of $0 < x \\le 8$.',
      solution: ['Class width $= 8 - 0 = 8$.', 'Frequency density $= 24 \\div 8 = 3$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'A histogram bar for the class $10 < x \\le 15$ is $2.4$ high. Find the frequency of this class.',
      answer: {type: 'number', value: 12},
      hint: 'The height is frequency density. The frequency is the area of the bar.',
      solution: ['Class width $= 15 - 10 = 5$.', 'Frequency $= 2.4 \\times 5 = 12$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'What is labelled on the vertical axis of a histogram?',
      answer: {type: 'mcq', choices: ['Frequency', 'Frequency density', 'Class width', 'Cumulative frequency'], correct: 1,
        why: {0: 'Frequency is the area of a bar, not its height. Frequency divided by class width gives the height, which is density.',
          2: 'Class width is shown along the horizontal axis, as the width of each bar.',
          3: 'Cumulative frequency belongs to a different diagram, a cumulative frequency graph.'}},
      hint: 'The area of a bar stands for the frequency. What must the height be?',
      solution: ['The area is the frequency, so the height is frequency $\\div$ width.', 'The vertical axis is labelled frequency density.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'The class $10 < x \\le 30$ has frequency $50$. Find its frequency density.',
      answer: {type: 'number', value: 2.5},
      hint: 'Be careful: the width is not $30$ and not $10$.',
      solution: ['Class width $= 30 - 10 = 20$.', 'Frequency density $= 50 \\div 20 = 2.5$.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'The histogram shows one class, $6 < x \\le 10$. The bar is $3.5$ high. How many values are in this class?',
      figure: histFig([[6, 10, 3.5]]),
      answer: {type: 'number', value: 14},
      hint: 'Multiply the height by the width of the bar.',
      solution: ['Width $= 10 - 6 = 4$.', 'Frequency $= 3.5 \\times 4 = 14$.']},

    {id: 'q6', level: 2, calc: false,
      prompt: 'The table shows the times, $t$ minutes, taken by some runners. $$\\begin{array}{c|cccc} t & 0 < t \\le 10 & 10 < t \\le 30 & 30 < t \\le 40 & 40 < t \\le 60 \\\\ \\hline \\text{Frequency} & 15 & 50 & 24 & 18 \\end{array}$$ Find the frequency density of the class $40 < t \\le 60$.',
      answer: {type: 'number', value: 0.9},
      hint: 'Find the width of $40 < t \\le 60$ and divide its frequency by it.',
      solution: ['Width $= 60 - 40 = 20$.', 'Frequency density $= 18 \\div 20 = 0.9$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'The histogram shows the masses of some parcels. How many parcels have mass in the class $20 < x \\le 40$ (the third bar, $1.5$ high)?',
      figure: histFig([[0, 10, 1.2], [10, 20, 2.4], [20, 40, 1.5], [40, 80, 0.5]]),
      answer: {type: 'number', value: 30},
      hint: 'Frequency is the area of the bar: height times width.',
      solution: ['Width $= 40 - 20 = 20$, height $= 1.5$.', 'Frequency $= 1.5 \\times 20 = 30$.']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'The histogram shows the masses of some parcels. The bars have heights $1.2$ on $0$ to $10$, $2.4$ on $10$ to $20$, $1.5$ on $20$ to $40$ and $0.5$ on $40$ to $80$. How many parcels are there in total?',
      figure: histFig([[0, 10, 1.2], [10, 20, 2.4], [20, 40, 1.5], [40, 80, 0.5]]),
      answer: {type: 'number', value: 86},
      hint: 'Find the area of each of the four bars, then add them.',
      solution: ['$1.2 \\times 10 = 12$, $2.4 \\times 10 = 24$, $1.5 \\times 20 = 30$, $0.5 \\times 40 = 20$.', 'Total $= 12 + 24 + 30 + 20 = 86$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'A histogram is drawn from this table. $$\\begin{array}{c|cccc} x & 0 < x \\le 10 & 10 < x \\le 20 & 20 < x \\le 50 & 50 < x \\le 60 \\\\ \\hline \\text{Frequency} & 20 & 30 & 60 & 10 \\end{array}$$ Which class has the greatest frequency?',
      answer: {type: 'mcq', choices: ['$0 < x \\le 10$', '$10 < x \\le 20$', '$20 < x \\le 50$', '$50 < x \\le 60$'], correct: 2,
        why: {0: 'This class has frequency $20$, which is less than $60$.',
          1: 'This class has the tallest bar (density $3$), but frequency is area, not height: only $30$ values.',
          3: 'This class has the smallest frequency, $10$.'}},
      hint: 'The table already gives frequencies. You do not need to work out any densities.',
      solution: ['The frequencies are $20$, $30$, $60$ and $10$.', 'The greatest is $60$, in the class $20 < x \\le 50$. Its bar is not the tallest: density is only $60 \\div 30 = 2$.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'A class $25 < x \\le 40$ has frequency $45$. How high should its histogram bar be?',
      answer: {type: 'number', value: 3},
      hint: 'The height is the frequency density. Find the width by subtraction first.',
      solution: ['Width $= 40 - 25 = 15$.', 'Height $= 45 \\div 15 = 3$.']},
    {id: 'q16', level: 2, calc: false,
      prompt: 'A histogram bar for the class $30 < x \\le 50$ is $0.6$ high. Find the frequency of the class.',
      answer: {type: 'number', value: 12},
      hint: 'Multiply height by width, and find the width by subtracting the boundaries.',
      solution: ['Width $= 50 - 30 = 20$.', 'Frequency $= 0.6 \\times 20 = 12$.']},

    {id: 'q11', level: 3, calc: false,
      prompt: 'The histogram shows the waiting times, $t$ minutes, of customers. The bars are $1.5$ high on $0 < t \\le 4$, $4$ high on $4 < t \\le 6$, $3.5$ high on $6 < t \\le 10$ and $0.8$ high on $10 < t \\le 20$. Estimate how many customers waited for more than $8$ minutes.',
      figure: histFig([[0, 4, 1.5], [4, 6, 4], [6, 10, 3.5], [10, 20, 0.8]], 't'),
      answer: {type: 'number', value: 15},
      hint: '$8$ lies inside the bar $6 < t \\le 10$: only part of that bar counts. Then add the whole bar beyond it.',
      solution: ['From $8$ to $10$ the width is $2$: $2 \\times 3.5 = 7$.', 'The bar $10 < t \\le 20$: $0.8 \\times 10 = 8$.', 'Estimate $= 7 + 8 = 15$ customers.']},
    {id: 'q12', level: 3, calc: false,
      prompt: 'The histogram shows some values. The bars are $0.8$ high on $0 < x \\le 10$, $2.4$ high on $10 < x \\le 25$, $3.2$ high on $25 < x \\le 30$ and $1.1$ high on $30 < x \\le 50$. Estimate how many values are less than $15$.',
      figure: histFig([[0, 10, 0.8], [10, 25, 2.4], [25, 30, 3.2], [30, 50, 1.1]]),
      answer: {type: 'number', value: 20},
      hint: 'The whole first bar counts, and part of the second: from $10$ up to $15$.',
      solution: ['First bar: $0.8 \\times 10 = 8$.', 'From $10$ to $15$ the width is $5$: $5 \\times 2.4 = 12$.', 'Estimate $= 8 + 12 = 20$.']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'On a histogram, the bar for $20 < x \\le 50$ is $0.8$ high and the bar for $50 < x \\le 70$ is $1.8$ high. How many more values are in $50 < x \\le 70$ than in $20 < x \\le 50$?',
      answer: {type: 'number', value: 12},
      hint: 'Work out the two frequencies separately. The widths are not the same.',
      solution: ['$20 < x \\le 50$: $0.8 \\times 30 = 24$.', '$50 < x \\le 70$: $1.8 \\times 20 = 36$.', 'Difference $= 36 - 24 = 12$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'The table shows the ages of people at a gym. $$\\begin{array}{c|cccc} \\text{Age } a & 10 < a \\le 20 & 20 < a \\le 25 & 25 < a \\le 40 & 40 < a \\le 70 \\\\ \\hline \\text{Frequency} & 16 & 20 & 30 & 24 \\end{array}$$ A histogram is drawn. How high is the tallest bar?',
      answer: {type: 'number', value: 4},
      hint: 'Work out all four frequency densities and compare them.',
      solution: ['Widths: $10, 5, 15, 30$.', 'Densities: $16 \\div 10 = 1.6$, $20 \\div 5 = 4$, $30 \\div 15 = 2$, $24 \\div 30 = 0.8$.', 'The tallest bar is $4$ high.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'On a histogram, bar A is $10$ wide and $3$ high. Bar B is $20$ wide and $2$ high. Amir says: "Bar A has more values because it is taller." Which statement is correct?',
      answer: {type: 'mcq', choices: ['Amir is wrong: B has $40$ values and A has $30$.', 'Amir is right: taller means more values.', 'The bars hold the same number of values.', 'It is impossible to tell without the total frequency.'], correct: 0,
        why: {1: 'Height alone does not show frequency on a histogram. The area does.',
          2: 'The areas are $3 \\times 10 = 30$ and $2 \\times 20 = 40$, which are different.',
          3: 'You do not need the total: each frequency is just that bar\'s area.'}},
      hint: 'Work out the area of each bar.',
      solution: ['Bar A: $3 \\times 10 = 30$ values.', 'Bar B: $2 \\times 20 = 40$ values.', 'So B has more values, even though it is shorter.']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Frequency density from a frequency and a class
      id: 'g-fd', level: 1,
      make(r) {
        const w = r.pick([2, 4, 10, 20]), fd = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), f = fd * w;
        const lo = r.pick([0, 10, 20, 30]), hi = lo + w, c = r.pick(CONTEXTS), tail = r.chance(0.5);
        return {
          level: 1, calc: false,
          prompt: tail
            ? `A grouped frequency table shows ${c.what}. The class $${cls(lo, hi, c.v)}$ has frequency $${f}$. Find the frequency density of this class.`
            : `For a histogram of ${c.what}, the class $${cls(lo, hi, c.v)}$ contains $${f}$ values. Work out its frequency density.`,
          answer: {type: 'number', value: fd},
          hint: `Frequency density is frequency divided by class width. The width is upper boundary minus lower boundary.`,
          solution: [`Class width $= ${hi} - ${lo} = ${w}$.`, `Frequency density $= ${f} \\div ${w} = ${n(fd)}$.`]
        };
      }
    },
    {
      // Frequency from the height and width of one bar
      id: 'g-bar', level: 1,
      make(r) {
        const w = r.pick([2, 4, 5, 10, 20]), fd = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]);
        if (!Number.isInteger(fd * w)) return this.make(r);
        const lo = r.pick([0, 5, 10, 20, 30]), hi = lo + w, c = r.pick(CONTEXTS), f = fd * w;
        return {
          level: 1, calc: false,
          prompt: `In a histogram of ${c.what}, the bar for the class $${cls(lo, hi, c.v)}$ has height $${n(fd)}$. How many values are in this class?`,
          answer: {type: 'number', value: f},
          hint: 'The height is the frequency density. The frequency is the area of the bar.',
          solution: [`Class width $= ${hi} - ${lo} = ${w}$.`, `Frequency $= ${n(fd)} \\times ${w} = ${f}$.`]
        };
      }
    },
    {
      // Read the frequency of one bar from a figure
      id: 'g-read', level: 2,
      make(r) {
        const bars = randomBars(r), c = r.pick(CONTEXTS), j = r.int(0, bars.length - 1), b = bars[j];
        return {
          level: 2, calc: false,
          prompt: `The histogram shows ${c.what}. How many values are in the class $${cls(b[0], b[1], c.v)}$?`,
          figure: histFig(bars, c.v),
          answer: {type: 'number', value: fq(b)},
          hint: 'Read the height of that bar, find its width from the scale, and multiply.',
          solution: [`Width $= ${b[1]} - ${b[0]} = ${b[1] - b[0]}$, height $= ${n(b[2])}$.`, `Frequency $= ${n(b[2])} \\times ${b[1] - b[0]} = ${n(fq(b))}$.`]
        };
      }
    },
    {
      // Total frequency from a histogram
      id: 'g-total', level: 2,
      make(r) {
        const bars = randomBars(r), c = r.pick(CONTEXTS), fs = bars.map(fq), tot = fs.reduce((a, b) => a + b, 0);
        return {
          level: 2, calc: false,
          prompt: r.pick([`The histogram shows ${c.what}. Work out the total number of values.`, `A histogram displays ${c.what}. How many values are there altogether?`, `The histogram summarises ${c.what}. Find the total frequency.`]),
          figure: histFig(bars, c.v),
          answer: {type: 'number', value: tot},
          hint: 'The area of each bar is a frequency. Find every area, then add them.',
          solution: [bars.map((b, i) => `$${n(b[2])} \\times ${b[1] - b[0]} = ${n(fs[i])}$`).join(', ') + '.', `Total $= ${fs.map(n).join(' + ')} = ${n(tot)}$.`]
        };
      }
    },
    {
      // Height of a bar from a table with unequal classes
      id: 'g-table', level: 2,
      make(r) {
        const ws = r.pick(PATTERNS), c = r.pick(CONTEXTS);
        let lo = 0;
        const rows = ws.map(w => { const b = [lo, lo + w, r.int(1, 6) / 2]; lo += w; return b; });
        const j = r.int(0, rows.length - 1), b = rows[j], f = fq(b);
        const hdr = rows.map(x => `${x[0]} < ${c.v} \\le ${x[1]}`).join(' & ');
        return {
          level: 2, calc: false,
          prompt: `The table shows ${c.what}. $$\\begin{array}{c|${'c'.repeat(rows.length)}} ${c.v} & ${hdr} \\\\ \\hline \\text{Frequency} & ${rows.map(x => n(fq(x))).join(' & ')} \\end{array}$$ A histogram is drawn. How high is the bar for the class $${cls(b[0], b[1], c.v)}$?`,
          answer: {type: 'number', value: b[2]},
          hint: 'Height is frequency density: frequency divided by that class\'s own width.',
          solution: [`Width $= ${b[1]} - ${b[0]} = ${b[1] - b[0]}$.`, `Height $= ${n(f)} \\div ${b[1] - b[0]} = ${n(b[2])}$.`]
        };
      }
    },
    {
      // Estimate the number above or below a value inside a bar
      id: 'g-part', level: 3,
      make(r) {
        const bars = randomBars(r), c = r.pick(CONTEXTS), j = r.int(0, bars.length - 2), b = bars[j];
        const d = r.pick([2, 4, 6, 8].filter(x => x < b[1] - b[0])), cut = b[1] - d, fs = bars.map(fq);
        const above = r.chance(0.5);
        const rest = above ? fs.slice(j + 1) : fs.slice(0, j);
        const part = above ? d * b[2] : (b[1] - b[0] - d) * b[2];
        const ans = part + rest.reduce((a, x) => a + x, 0);
        const w1 = above ? d : b[1] - b[0] - d;
        const range = above ? `from $${cut}$ to $${b[1]}$` : `from $${b[0]}$ to $${cut}$`;
        const restTxt = rest.length ? `The other whole bars ${above ? 'above' : 'below'} are $${rest.map(n).join(' + ')}$.` : '';
        return {
          level: 3, calc: false,
          prompt: `The histogram shows ${c.what}. Estimate how many values are ${above ? 'greater' : 'less'} than $${cut}$.`,
          figure: histFig(bars, c.v),
          answer: {type: 'number', value: ans},
          hint: `$${cut}$ lies inside a bar, so only part of that bar counts. Add the whole bars on the ${above ? 'right' : 'left'} of it.`,
          solution: [`Part of the bar ${range}: width $${w1}$, height $${n(b[2])}$, so $${w1} \\times ${n(b[2])} = ${n(part)}$.`,
            restTxt || 'There are no other bars on that side.', `Estimate $= ${[n(part), ...rest.map(n)].join(' + ')} = ${n(ans)}$.`]
        };
      }
    },
    {
      // How many more values in one class than another
      id: 'g-diff', level: 3,
      make(r) {
        const bars = randomBars(r), c = r.pick(CONTEXTS);
        const i = r.int(0, bars.length - 1);
        let k = r.int(0, bars.length - 1);
        while (k === i || fq(bars[k]) === fq(bars[i])) k = (k + 1) % bars.length, k === i && (k = (k + 1) % bars.length);
        if (fq(bars[k]) === fq(bars[i])) return this.make(r);
        const A = bars[i], B = bars[k], fa = fq(A), fb = fq(B);
        const more = fa > fb ? A : B, less = fa > fb ? B : A;
        return {
          level: 3, calc: false,
          prompt: `The histogram shows ${c.what}. How many more values are in the class $${cls(more[0], more[1], c.v)}$ than in the class $${cls(less[0], less[1], c.v)}$?`,
          figure: histFig(bars, c.v),
          answer: {type: 'number', value: Math.abs(fa - fb)},
          hint: 'Find both frequencies as areas (the widths are not equal), then subtract.',
          solution: [`$${cls(more[0], more[1], c.v)}$: $${n(more[2])} \\times ${more[1] - more[0]} = ${n(fq(more))}$.`, `$${cls(less[0], less[1], c.v)}$: $${n(less[2])} \\times ${less[1] - less[0]} = ${n(fq(less))}$.`, `Difference $= ${n(fq(more))} - ${n(fq(less))} = ${n(Math.abs(fa - fb))}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Wide bars lie',
        layout: 'figure',
        figure: {view: [-9, 98, -5, 46], axes: true, ticks: [10, 10], axisLabels: ['minutes', 'Frequency']},
        beats: [
          {say: 'A call centre timed one hundred and ten calls. Here is an ordinary bar chart, with frequency up the side.',
            do: [{title: 'Histograms'}, {draw: [
              {rect: [[0, 0], 10, 20], id: 'b1', color: 'blue', fill: true, label: '$20$'},
              {rect: [[10, 0], 10, 30], id: 'b2', color: 'blue', fill: true, label: '$30$'},
              {rect: [[20, 0], 20, 40], id: 'b3', color: 'blue', fill: true, label: '$40$'},
              {rect: [[40, 0], 40, 20], id: 'b4', color: 'blue', fill: true, label: '$20$'}]}]},
          {say: 'Look at the last bar. It is so wide that it looks enormous, yet it holds only twenty calls.',
            do: [{highlight: 'b4'}, {text: 'The widest bar looks the biggest.', tone: 'warn'}]},
          {say: 'Our eyes judge a bar by its area, not its height. So with different widths, the picture misleads.',
            do: [{text: 'Our eyes read area, but the height shows frequency, so wide bars mislead.', tone: 'muted'}]},
          {say: 'The fix is to make the area of each bar show the frequency.',
            do: [{math: '\\text{area of bar} = \\text{frequency}', id: 'ar'}, {box: 'ar'}]}
        ]
      },
      {
        chapter: 'Frequency density',
        layout: 'split',
        figure: {view: [12, 64, -0.7, 3.3], axes: true, ticks: [10, 1]},
        beats: [
          {say: 'Take the class from twenty to forty minutes. It is twenty wide, and forty calls fell in it.',
            do: [{title: 'Finding the height'}, {draw: [{poly: [[20, 0], [40, 0], [40, 0.05], [20, 0.05]], id: 'bar', color: 'white'}, {label: [30, 0], text: '$20$', anchor: 's', id: 'wl'}]},
              {text: 'Frequency $40$, width $20$.'}]},
          {say: 'Area is height times width. We want the area to be forty, so what height do we need?',
            do: [{math: '\\text{height} \\times 20 = 40', id: 'h'}]},
          {say: 'Divide the frequency by the width. Forty divided by twenty is two. This height is called the frequency density.',
            do: [{math: '\\text{height} = \\dfrac{40}{20} = 2', id: 'h2'}, {draw: {label: [20, 1], text: '$2$', anchor: 'w', id: 'hl'}}, {animate: {id: 'bar', to: {poly: [[20, 0], [40, 0], [40, 2], [20, 2]]}, dur: 0.5}}]},
          {say: 'It tells you how crowded the class is: here, two calls for every minute.',
            do: [{math: '\\text{FD} = \\dfrac{\\text{frequency}}{\\text{class width}}', id: 'fd'}, {box: 'fd'}]},
          {say: 'Check it the other way round: two calls per minute, for twenty minutes, gives forty calls. The area hands the frequency back.',
            do: [{math: '2 \\times 20 = 40', id: 'chk'}]},
          {say: 'Same area, different width: a bar twice as wide must be half as tall to hold the same forty calls.',
            do: [{fade: 'wl'}, {fade: 'hl'}, {draw: {label: [20, 0.5], text: '$1$', anchor: 'w'}}, {animate: {id: 'bar', to: {poly: [[20, 0], [60, 0], [60, 1], [20, 1]]}, dur: 2}}]}
        ]
      },
      {
        chapter: 'Build the table',
        layout: 'board',
        beats: [
          {say: 'To draw a histogram, start with a table. Calls in each class: twenty, thirty, forty and twenty.',
            do: [{title: 'The table'}, {math: '\\begin{array}{c|cccc} \\text{Minutes} & 0\\text{–}10 & 10\\text{–}20 & 20\\text{–}40 & 40\\text{–}80 \\\\ \\hline \\text{Frequency} & 20 & 30 & 40 & 20 \\\\ \\text{Width} & \\phantom{10} & \\phantom{10} & \\phantom{20} & \\phantom{40} \\\\ \\text{FD} & \\phantom{2} & \\phantom{3} & \\phantom{2} & \\phantom{0.5} \\end{array}', id: 'tab'}]},
          {say: 'Add the class widths: upper boundary minus lower. Ten, ten, twenty, and forty.',
            do: [{replace: 'tab', math: '\\begin{array}{c|cccc} \\text{Minutes} & 0\\text{–}10 & 10\\text{–}20 & 20\\text{–}40 & 40\\text{–}80 \\\\ \\hline \\text{Frequency} & 20 & 30 & 40 & 20 \\\\ \\text{Width} & \\cgreen{10} & \\cgreen{10} & \\cgreen{20} & \\cgreen{40} \\\\ \\text{FD} & \\phantom{2} & \\phantom{3} & \\phantom{2} & \\phantom{0.5} \\end{array}'}]},
          {say: 'Now divide each frequency by its own width. Twenty over ten is two. Thirty over ten is three.',
            do: [{replace: 'tab', math: '\\begin{array}{c|cccc} \\text{Minutes} & 0\\text{–}10 & 10\\text{–}20 & 20\\text{–}40 & 40\\text{–}80 \\\\ \\hline \\text{Frequency} & 20 & 30 & 40 & 20 \\\\ \\text{Width} & 10 & 10 & 20 & 40 \\\\ \\text{FD} & \\cpink{2} & \\cpink{3} & \\phantom{2} & \\phantom{0.5} \\end{array}'}]},
          {say: 'Forty over twenty is two, and twenty over forty is a half.',
            do: [{replace: 'tab', math: '\\begin{array}{c|cccc} \\text{Minutes} & 0\\text{–}10 & 10\\text{–}20 & 20\\text{–}40 & 40\\text{–}80 \\\\ \\hline \\text{Frequency} & 20 & 30 & 40 & 20 \\\\ \\text{Width} & 10 & 10 & 20 & 40 \\\\ \\text{FD} & \\cpink{2} & \\cpink{3} & \\cpink{2} & \\cpink{0.5} \\end{array}'}]},
          {say: 'The widest class has the lowest density. That is exactly how a histogram stops wide bars looking too big.',
            do: [{text: 'Wide class, low density.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Draw it',
        layout: 'figure',
        figure: {view: [-9, 98, -0.4, 3.7], axes: true, ticks: [10, 0.5], axisLabels: ['minutes', '\\text{Frequency density}']},
        beats: [
          {say: 'Time goes along the bottom, frequency density up the side. First bar: zero to ten, two high.',
            do: [{title: 'Drawing the histogram'}, {draw: [{rect: [[0, 0], 10, 2], id: 'h1', color: 'blue', fill: true}, {label: [5, 2.25], text: '$2$'}]}]},
          {say: 'Next, ten to twenty, three high.',
            do: [{draw: [{rect: [[10, 0], 10, 3], id: 'h2', color: 'blue', fill: true}, {label: [15, 3.25], text: '$3$'}]}]},
          {say: 'Twenty to forty is two high, and twice as wide.',
            do: [{draw: [{rect: [[20, 0], 20, 2], id: 'h3', color: 'blue', fill: true}, {label: [30, 2.25], text: '$2$'}]}]},
          {say: 'Last, forty to eighty, only half a unit high. Low and wide.',
            do: [{draw: [{rect: [[40, 0], 40, 0.5], id: 'h4', color: 'blue', fill: true}, {label: [60, 0.75], text: '$0.5$'}]}]},
          {say: 'The bars touch, because the classes join up. Now the widest bar is the lowest, so nothing looks falsely huge.',
            do: [{text: 'No gaps between the bars.', tone: 'good'}]},
          {say: 'Notice the label on the side. It says frequency density, not frequency, and in an exam you must write it that way.',
            do: [{text: 'Vertical axis: **frequency density**', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Reading it',
        layout: 'split',
        figure: {view: [-9, 98, -0.4, 3.7], axes: true, ticks: [10, 1], axisLabels: ['t', 'FD']},
        beats: [
          {say: 'Now read a histogram backwards. Here are the same bars again, and we want frequencies, so we need the areas.',
            do: [{title: 'Reading a histogram'}, {draw: [{rect: [[0, 0], 10, 2], color: 'blue', fill: true}, {rect: [[10, 0], 10, 3], id: 'r2', color: 'blue', fill: true}, {rect: [[20, 0], 20, 2], color: 'blue', fill: true}, {rect: [[40, 0], 40, 0.5], id: 'r4', color: 'blue', fill: true}]}]},
          {say: 'To find a frequency, multiply the height by the width of the bar.',
            do: [{math: '\\text{frequency} = \\text{FD} \\times \\text{width}', id: 'f'}, {box: 'f'}]},
          {say: 'The bar from ten to twenty is three high and ten wide. That is thirty calls.',
            do: [{highlight: 'r2'}, {math: '3 \\times 10 = 30', id: 'c1'}]},
          {say: 'Your turn. How many calls lasted between forty and eighty minutes?',
            do: [{clear: 'board'}, {text: 'The last bar is $0.5$ high and $40$ wide.'}, {try: 'How many calls is that?', seconds: 7}]},
          {say: 'A half times forty is twenty calls.',
            do: [{highlight: 'r4'}, {answer: '$0.5 \\times 40 = 20$ calls'}]},
          {say: 'Add all four areas for the total: twenty, thirty, forty and twenty make one hundred and ten.',
            do: [{math: '20 + 30 + 40 + 20 = 110', id: 'tot'}, {box: 'tot'}]}
        ]
      },
      {
        chapter: 'Exam question',
        layout: 'split',
        figure: {view: [-9, 98, -0.4, 3.7], axes: true, ticks: [10, 1], axisLabels: ['t', 'FD'],
        },
        beats: [
          {say: 'Exam style. Estimate how many calls lasted longer than thirty minutes.',
            do: [{title: 'Part of a bar'}, {text: 'Estimate the number of calls longer than $30$ minutes.'},
              {draw: [{rect: [[0, 0], 10, 2], color: 'blue', fill: true}, {rect: [[10, 0], 10, 3], color: 'blue', fill: true}, {rect: [[20, 0], 20, 2], id: 'm3', color: 'blue', fill: true}, {rect: [[40, 0], 40, 0.5], color: 'blue', fill: true}]},
              {draw: {seg: [[30, 0], [30, 3.2]], id: 'cut', color: 'yellow', dashed: true}}]},
          {say: 'Thirty is halfway through the twenty to forty bar. Assuming calls are spread evenly, only that right half counts.',
            do: [{draw: {rect: [[30, 0], 10, 2], id: 'part', color: 'yellow', fill: true}}, {highlight: 'part'}]},
          {say: 'That slice is ten wide and two high: twenty calls.',
            do: [{math: '10 \\times 2 = 20', id: 's1'}]},
          {say: 'Now add the whole last bar, forty to eighty, which we found holds twenty.',
            do: [{draw: {rect: [[40, 0], 40, 0.5], id: 'last', color: 'pink', fill: true}}, {math: '+\\ 20', id: 's2'}]},
          {say: 'Twenty plus twenty: about forty calls. We say about, because we assumed an even spread.',
            do: [{math: '20 + 20 = 40', id: 's3'}, {box: 's3'}]}
        ]
      },
      {
        chapter: 'Common slips',
        layout: 'board',
        beats: [
          {say: 'Slip one: reading the height as the frequency. That bar is three high, but it holds thirty calls.',
            do: [{title: 'Watch out'}, {math: '\\text{frequency} = 3', id: 'w1', note: 'wrong: that is the density'}, {strike: 'w1'}, {math: '3 \\times 10 = 30', id: 'r1'}]},
          {say: 'Slip two: using the boundary as the width. Class width is upper minus lower, so ten to twenty is ten wide.',
            do: [{math: 'w = 20', id: 'w2', note: 'wrong: that is a boundary'}, {strike: 'w2'}, {math: 'w = 20 - 10 = 10', id: 'r2'}]},
          {say: 'Slip three: assuming the tallest bar has the most calls. Here it is the twenty to forty bar that has most.',
            do: [{math: '3 \\times 10 = 30 \\quad < \\quad 2 \\times 20 = 40', id: 'r3'}, {box: 'r3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-9, 98, -0.4, 3.7], axes: true, ticks: [10, 1], axisLabels: ['t', 'FD'],
        },
        beats: [
          {say: 'To recap. In a histogram, the area of a bar stands for the frequency.',
            do: [{title: 'Recap'}, {text: 'Area of bar = frequency', tone: 'accent'},
              {draw: [{rect: [[0, 0], 10, 2], color: 'blue', fill: true}, {rect: [[10, 0], 10, 3], color: 'blue', fill: true}, {rect: [[20, 0], 20, 2], color: 'blue', fill: true}, {rect: [[40, 0], 40, 0.5], color: 'blue', fill: true}]}]},
          {say: 'Frequency density, the height, is the frequency divided by the class width.',
            do: [{math: '\\text{FD} = \\dfrac{\\text{frequency}}{\\text{width}}', id: 'a'}]},
          {say: 'To read a frequency, multiply height by width. For part of a bar, take only that part of the width.',
            do: [{math: '\\text{frequency} = \\text{FD} \\times \\text{width}', id: 'b'}, {box: 'b'}]},
          {say: 'Work out each width by subtracting the boundaries, never by using the boundary itself.',
            do: [{text: 'Width = upper − lower', tone: 'accent'}]},
          {say: 'And remember: wide bars can lie, so always think about area.',
            do: [{text: 'Think area, not height.', tone: 'good'}]}
        ]
      }
    ]
  }
};
