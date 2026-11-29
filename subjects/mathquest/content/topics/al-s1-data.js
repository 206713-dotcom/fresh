// Representing data and measuring spread (9709 Paper 5, section 5.1): choosing a diagram, histograms with
// unequal class widths (frequency density), mean/median/mode, grouped mean, cumulative frequency (median,
// quartiles, IQR), standard deviation from totals and coded totals. Probability and the normal distribution
// belong to other topics.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const n$ = x => tex.num(roundTo(x, 6));
/** Histogram figure: bars = [[lo, hi, frequency density], …]. */
function histFig(bars, xlabel = 'x') {
  const lo = bars[0][0], hi = bars[bars.length - 1][1];
  const top = Math.max(...bars.map(b => b[2]));
  const ymax = Math.ceil(top + 0.5);
  const step = hi - lo > 60 ? 20 : hi - lo > 30 ? 10 : 5;
  return {
    view: [lo - (hi - lo) * 0.1, hi + (hi - lo) * 0.05, -0.3, ymax], axes: true, grid: true, axisLabels: [xlabel, 'f.d.'],
    ticks: [step, ymax > 8 ? 2 : 1],
    items: bars.map(([a, b, d]) => ({rect: [[a, 0], b - a, d], color: 'blue', fill: true}))
  };
}
/** Cumulative frequency polyline through [x, cf] points. */
function cfFig(pts, ystep = 5) {
  const items = [];
  for (let i = 0; i < pts.length - 1; i++) items.push({seg: [pts[i], pts[i + 1]], color: 'blue'});
  pts.forEach(p => items.push({point: p, color: 'blue'}));
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return {view: [-5, Math.max(...xs) + 5, -ystep, Math.max(...ys) + ystep], axes: true, grid: true, axisLabels: ['x', 'c.f.'], ticks: [10, ystep], items};
}
const CF = [[0, 0], [10, 4], [20, 12], [30, 28], [40, 36], [50, 40]];
const CONTEXTS = ['the times taken by runners', 'the heights of plants', 'the masses of parcels', 'the lengths of phone calls', 'the ages of visitors'];

export default {
  id: 'al-s1-data',
  title: 'Representing data and measuring spread',
  unit: 'al-stat1',
  tier: 'stat1',
  requires: [],
  syllabus: {'9709': ['5.1']},
  summary: 'Choose and read diagrams, use frequency density, estimate averages from grouped data, read quartiles from cumulative frequency, and measure spread with the standard deviation.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Every survey, experiment and exam board report starts with a pile of numbers. The skill is to turn that pile into a picture and two or three numbers (a typical value and a spread) that let you compare one data set with another fairly.',
    sections: [
      {
        title: 'Choosing and reading diagrams',
        body: [
          'A **stem-and-leaf diagram** keeps every value, so you can read the mode, median and quartiles directly; a back-to-back version compares two sets. A **box-and-whisker plot** shows only the minimum, lower quartile, median, upper quartile and maximum: ideal for comparing medians and spread, but it hides the individual values.',
          'A **histogram** is for continuous grouped data, and a **cumulative frequency graph** is for finding medians, quartiles and percentiles. Always match the diagram to the question being asked, and say what it hides as well as what it shows.'
        ],
        tip: 'In an exam, a comparison needs two things: a measure of the centre (median or mean) and a measure of spread (IQR, range or standard deviation), each written in the context of the question.'
      },
      {
        title: 'Histograms: area, not height',
        body: [
          'When class widths are unequal, a taller bar does not mean more values: a wide class collects more simply because it is wide. A histogram therefore plots **frequency density** on the vertical axis.',
          'Frequency density is frequency per unit of the horizontal scale. Turning it round, **the area of each bar is the frequency**, so the total area is the total number of values. Bars touch, because the classes join up.'
        ],
        formula: '\\text{frequency density} = \\dfrac{\\text{frequency}}{\\text{class width}}',
        tip: 'Read a histogram by multiplying width by height. Never read the height as a frequency.'
      },
      {
        title: 'Averages and cumulative frequency',
        body: [
          'The **mean** is the total divided by the number of values. For grouped data we do not know the exact values, so each is taken to sit at the **midpoint** of its class: this gives an **estimate** of the mean. Divide by the total frequency, not by the number of classes.',
          'A **cumulative frequency** graph plots the running total against the **upper class boundary**. With $n$ values, read the median at $\\tfrac12 n$, the lower quartile $Q_1$ at $\\tfrac14 n$ and the upper quartile $Q_3$ at $\\tfrac34 n$. The **interquartile range** $Q_3 - Q_1$ is the spread of the middle half of the data. Between two table values, assume the data are spread evenly (linear interpolation).'
        ],
        formula: '\\bar{x} \\approx \\dfrac{\\sum f x}{\\sum f},\\qquad \\text{IQR} = Q_3 - Q_1',
        tip: 'The IQR ignores the extreme values, so unlike the range it is not distorted by one unusual observation.'
      },
      {
        title: 'Standard deviation',
        body: [
          'The **standard deviation** measures how far values typically lie from the mean. It is the square root of the **variance**, which is the mean of the squares minus the square of the mean. A small value means the data are tightly clustered.',
          'You are often given only totals: $n$, $\\sum x$ and $\\sum x^2$. With **coded** totals such as $\\sum(x - a)$ and $\\sum(x - a)^2$, work out the mean and standard deviation of $x - a$ first. Subtracting $a$ shifts the mean by $a$ but leaves the standard deviation unchanged; multiplying every value by $k$ multiplies the standard deviation by $k$.'
        ],
        formula: '\\sigma = \\sqrt{\\dfrac{\\sum x^2}{n} - \\bar{x}^{\\,2}}',
        tip: 'Variance can never be negative. If you get a negative number under the root, you have forgotten to square the mean, or used $\\sum x$ in place of $\\sum x^2$.'
      }
    ],
    keyFacts: [
      {label: 'Frequency density', tex: '\\text{f.d.} = \\dfrac{\\text{frequency}}{\\text{class width}}'},
      {label: 'Area of a histogram bar', tex: '\\text{frequency} = \\text{class width} \\times \\text{f.d.}'},
      {label: 'Estimated mean of grouped data', tex: '\\bar{x} \\approx \\dfrac{\\sum f x}{\\sum f}\\ \\ (x = \\text{class midpoint})'},
      {label: 'Interquartile range', tex: '\\text{IQR} = Q_3 - Q_1'},
      {label: 'Standard deviation from totals', tex: '\\sigma = \\sqrt{\\dfrac{\\sum x^2}{n} - \\left(\\dfrac{\\sum x}{n}\\right)^2}'},
      {label: 'Coding: shift and scale', tex: 'y = kx + a:\\ \\bar{y} = k\\bar{x} + a,\\ \\sigma_y = |k|\\,\\sigma_x'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Drawing a histogram with unequal classes',
      level: 1,
      question: 'The waiting times $t$ minutes of $80$ patients are: $0 \\le t < 10$: $12$; $10 \\le t < 15$: $20$; $15 \\le t < 30$: $33$; $30 \\le t < 60$: $15$. Find the height of each bar of a histogram.',
      steps: [
        {text: 'The classes have different widths ($10$, $5$, $15$ and $30$), so the heights must be frequency densities, not frequencies.', tex: '\\text{f.d.} = \\dfrac{\\text{frequency}}{\\text{class width}}'},
        {text: 'Divide each frequency by its own width.', tex: '\\dfrac{12}{10} = 1.2,\\quad \\dfrac{20}{5} = 4,\\quad \\dfrac{33}{15} = 2.2,\\quad \\dfrac{15}{30} = 0.5'},
        {text: 'Check by going back: area = width $\\times$ height must give the frequencies, and they must total $80$.', tex: '12 + 20 + 33 + 15 = 80 \\quad\\checkmark'}
      ],
      answer: 'Heights $1.2,\\ 4,\\ 2.2,\\ 0.5$.'
    },
    {
      title: 'Estimating a mean from grouped data',
      level: 2,
      question: 'The masses of $25$ parcels are: $0 \\le m < 20$: $5$; $20 \\le m < 40$: $12$; $40 \\le m < 60$: $8$. Estimate the mean mass.',
      steps: [
        {text: 'We do not know the exact masses, so we take every parcel in a class to be at the class midpoint.', tex: '\\text{midpoints: } 10,\\ 30,\\ 50'},
        {text: 'Multiply each midpoint by its frequency. This is the estimated total mass.', tex: '\\sum fx = 10(5) + 30(12) + 50(8) = 50 + 360 + 400 = 810'},
        {text: 'Divide by the total frequency, $25$ (the number of parcels, not the number of classes).', tex: '\\bar{x} \\approx \\dfrac{810}{25} = 32.4'},
        {text: 'Sense check: $32.4$ lies inside the middle class, where most parcels are.'}
      ],
      answer: 'About $32.4$ (an estimate, because the true values are unknown).'
    },
    {
      title: 'Exam-style: median, quartiles and IQR',
      level: 3,
      question: 'The cumulative frequency of $40$ values is: up to $10$: $4$; up to $20$: $12$; up to $30$: $28$; up to $40$: $36$; up to $50$: $40$. Estimate the median and the interquartile range.',
      steps: [
        {text: 'There are $40$ values, so the median is at position $\\tfrac12 \\times 40 = 20$, $Q_1$ at $10$ and $Q_3$ at $30$.'},
        {text: 'Position $20$ lies between $12$ (at $20$) and $28$ (at $30$). That class holds $16$ values over a width of $10$; we need $20 - 12 = 8$ of them, so go $\\tfrac{8}{16}$ of the way.', tex: 'Q_2 = 20 + \\dfrac{8}{16} \\times 10 = 25'},
        {text: 'Do the same for $Q_1$ (position $10$ lies between $4$ and $12$) and $Q_3$ (position $30$ lies between $28$ and $36$).', tex: 'Q_1 = 10 + \\dfrac{6}{8} \\times 10 = 17.5,\\qquad Q_3 = 30 + \\dfrac{2}{8} \\times 10 = 32.5'},
        {text: 'The IQR is the spread of the middle half.', tex: '\\text{IQR} = 32.5 - 17.5 = 15'}
      ],
      answer: 'Median $25$; IQR $15$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Reading a histogram bar of width $20$ and height $1.5$ as "frequency $1.5$".',
      right: 'Frequency = width $\\times$ height $= 20 \\times 1.5 = 30$.',
      why: 'The vertical axis is frequency density. A bar twice as wide with the same height holds twice as many values, which is exactly what area measures.'
    },
    {
      wrong: 'Estimating a mean: $\\dfrac{\\sum fx}{4}$ because there are $4$ classes.',
      right: 'Divide by $\\sum f$, the total number of values.',
      why: 'The mean is total divided by the number of values. Test with all $f = 10$ and midpoints $5$: the total is $200$ and the mean must be $5$, which needs the divisor $40$, not $4$.'
    },
    {
      wrong: 'Variance $= \\dfrac{\\sum x^2}{n} - \\bar{x}$, or stopping at the variance.',
      right: '$\\sigma^2 = \\dfrac{\\sum x^2}{n} - \\bar{x}^{\\,2}$, then take the square root for $\\sigma$.',
      why: 'The mean of the squares is in squared units, so we subtract the square of the mean. Standard deviation is the square root, in the same units as the data.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'A histogram has a class $15 \\le x < 25$ with frequency $30$. Find the frequency density.',
      answer: {type: 'number', value: 3},
      hint: 'Frequency density is frequency divided by the class width. What is the width of this class?',
      solution: ['Class width $= 25 - 15 = 10$.', 'Frequency density $= 30 \\div 10 = 3$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Find the median of these eight values: $3, 5, 6, 6, 8, 9, 12, 15$.',
      answer: {type: 'number', value: 7},
      hint: 'With eight values the median lies halfway between the 4th and 5th.',
      solution: ['The 4th value is $6$ and the 5th is $8$.', 'Median $= (6 + 8) \\div 2 = 7$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'Two classes each took a test. A teacher wants to compare the medians and the spread of the two sets of marks at a glance. Which diagram is the most suitable?',
      answer: {type: 'mcq', choices: ['Two box-and-whisker plots on the same scale', 'A pie chart for each class', 'A single bar chart of the total marks', 'A scatter diagram of the marks'], correct: 0,
        why: {1: 'A pie chart shows proportions of a whole, not the centre or spread of a distribution.',
          2: 'Totals hide the distribution completely; there is nothing to compare for spread.',
          3: 'A scatter diagram needs two variables measured on the same students; here there is one.'}},
      hint: 'Which diagram shows the median and the quartiles directly?',
      solution: ['Box-and-whisker plots show the median, quartiles and extremes, so two on the same scale make medians and spreads easy to compare.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'For a set of data, the lower quartile is $34$ and the upper quartile is $51$. Find the interquartile range.',
      answer: {type: 'number', value: 17},
      hint: 'The interquartile range is the difference between the two quartiles.',
      solution: ['$\\text{IQR} = Q_3 - Q_1 = 51 - 34 = 17$.']},
    {id: 'q5', level: 2, calc: false,
      prompt: 'The table shows the times of $20$ runners: $0 \\le t < 10$: $4$; $10 \\le t < 20$: $10$; $20 \\le t < 30$: $6$. Estimate the mean time.',
      answer: {type: 'number', value: 16},
      hint: 'Use the class midpoints $5$, $15$ and $25$. Multiply each by its frequency, add, then divide by the total frequency.',
      solution: ['$\\sum fx = 5(4) + 15(10) + 25(6) = 20 + 150 + 150 = 320$.', '$\\bar{x} \\approx 320 \\div 20 = 16$.']},
    {id: 'q6', level: 2, calc: false,
      prompt: 'The histogram shows the heights $h$ cm of some plants. How many plants are in the class $10 \\le h < 25$?',
      figure: histFig([[0, 10, 2], [10, 25, 4], [25, 30, 6]], 'h'),
      answer: {type: 'number', value: 60},
      hint: 'The area of the bar is the frequency. Read the height of the bar from the figure, and work out how wide the class is.',
      solution: ['Width $= 25 - 10 = 15$.', 'From the figure the bar is $4$ high (frequency density $4$).', 'Frequency $= 15 \\times 4 = 60$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'In a histogram, the bar for $10 \\le x < 30$ has height $3$ and the bar for $30 \\le x < 35$ has height $5$. Which statement is correct?',
      answer: {type: 'mcq', choices: ['The class $10$ to $30$ has the larger frequency: $60$ against $25$', 'The class $30$ to $35$ has the larger frequency, because its bar is taller', 'The two classes have frequencies $3$ and $5$', 'The class $10$ to $30$ has frequency $23$ and the other $40$'], correct: 0,
        why: {1: 'Height is frequency density. The wider bar has area $20 \\times 3 = 60$, which is more than $5 \\times 5 = 25$.',
          2: 'Those are the heights (frequency densities). The frequencies are the areas.',
          3: 'Adding the width to the height has no meaning: the frequency is width $\\times$ height.'}},
      hint: 'Find the area of each bar, width times height.',
      solution: ['$10 \\le x < 30$: $20 \\times 3 = 60$.', '$30 \\le x < 35$: $5 \\times 5 = 25$.', 'So the first class has the larger frequency.']},
    {id: 'q8', level: 2, calc: true,
      prompt: 'For $10$ values, $\\sum x = 120$ and $\\sum x^2 = 1500$. Find the standard deviation, correct to $3$ significant figures.',
      answer: {type: 'number', value: Math.sqrt(6), sf: 3},
      hint: 'Mean first: $\\sum x \\div n$. Then variance $= \\sum x^2 \\div n$ minus the mean squared.',
      solution: ['Mean $= 120 \\div 10 = 12$.', 'Variance $= 1500 \\div 10 - 12^2 = 150 - 144 = 6$.', 'Standard deviation $= \\sqrt{6} = 2.45$ (3 s.f.).']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'The cumulative frequency graph shows $40$ values (the curve passes through $(10, 4)$, $(20, 12)$, $(30, 28)$, $(40, 36)$ and $(50, 40)$). Use it to estimate the median.',
      figure: cfFig(CF),
      answer: {type: 'number', value: 25, tol: 1},
      hint: 'The median is the middle value. With $40$ values, which position is that on the vertical axis?',
      solution: ['Median at cumulative frequency $\\tfrac12 \\times 40 = 20$.', 'Between $(20, 12)$ and $(30, 28)$: $20 + \\tfrac{8}{16} \\times 10 = 25$.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'A set of values has standard deviation $3.5$. Every value is multiplied by $2$. Find the new standard deviation.',
      answer: {type: 'number', value: 7},
      hint: 'Multiplying every value stretches the spread by the same factor.',
      solution: ['Scaling by $k$ scales the standard deviation by $|k|$.', 'New standard deviation $= 2 \\times 3.5 = 7$.']},
    {id: 'q11', level: 3, calc: false,
      prompt: 'There are $20$ boys with mean height $160$ cm and $30$ girls with mean height $150$ cm. Find the mean height of all $50$ students.',
      answer: {type: 'number', value: 154, unit: 'cm'},
      hint: 'Find the total height of each group first. You cannot just average $160$ and $150$, because the groups differ in size.',
      solution: ['Boys: $20 \\times 160 = 3200$ cm. Girls: $30 \\times 150 = 4500$ cm.', 'Total $= 7700$ cm for $50$ students.', 'Mean $= 7700 \\div 50 = 154$ cm.']},
    {id: 'q12', level: 3, calc: false,
      prompt: 'The waiting times $t$ minutes of $80$ patients are: $0 \\le t < 10$: $12$; $10 \\le t < 15$: $20$; $15 \\le t < 30$: $33$; $30 \\le t < 60$: $15$. A histogram is drawn. Find the height of the tallest bar.',
      answer: {type: 'number', value: 4},
      hint: 'Find the frequency density of every class and compare them. The tallest frequency need not give the tallest bar.',
      solution: ['Frequency densities: $12 \\div 10 = 1.2$; $20 \\div 5 = 4$; $33 \\div 15 = 2.2$; $15 \\div 30 = 0.5$.', 'The tallest bar is the class $10 \\le t < 15$, with height $4$.']},
    {id: 'q13', level: 3, calc: true,
      prompt: 'The waiting times $t$ minutes of $80$ patients are: $0 \\le t < 10$: $12$; $10 \\le t < 15$: $20$; $15 \\le t < 30$: $33$; $30 \\le t < 60$: $15$. Calculate an estimate of the mean waiting time, correct to $3$ significant figures.',
      answer: {type: 'number', value: 1727.5 / 80, sf: 3, unit: 'minutes'},
      hint: 'Midpoints: $5$, $12.5$, $22.5$, $45$. Multiply by the frequencies, add, and divide by $80$.',
      solution: ['$\\sum fx = 5(12) + 12.5(20) + 22.5(33) + 45(15) = 60 + 250 + 742.5 + 675 = 1727.5$.', '$\\bar{x} \\approx 1727.5 \\div 80 = 21.59\\ldots \\approx 21.6$ minutes.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'For $20$ values, $\\sum (x - 50) = -40$ and $\\sum (x - 50)^2 = 260$. Find the standard deviation of the $20$ values.',
      answer: {type: 'number', value: 3},
      hint: 'Treat $x - 50$ as the data: find its mean and variance. Subtracting $50$ does not change the spread.',
      solution: ['Mean of $x - 50$ is $-40 \\div 20 = -2$ (so the mean of $x$ is $48$).', 'Variance $= 260 \\div 20 - (-2)^2 = 13 - 4 = 9$.', 'Standard deviation $= \\sqrt{9} = 3$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'Use the cumulative frequency graph of $40$ values (through $(10, 4)$, $(20, 12)$, $(30, 28)$, $(40, 36)$ and $(50, 40)$) to estimate the interquartile range.',
      figure: cfFig(CF),
      answer: {type: 'number', value: 15, tol: 1.5},
      hint: 'You need the values at cumulative frequency $10$ and $30$.',
      solution: ['$Q_1$ at $10$: between $(10, 4)$ and $(20, 12)$: $10 + \\tfrac{6}{8} \\times 10 = 17.5$.', '$Q_3$ at $30$: between $(30, 28)$ and $(40, 36)$: $30 + \\tfrac{2}{8} \\times 10 = 32.5$.', 'IQR $= 32.5 - 17.5 = 15$.']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Frequency density, frequency or class width from the other two
      id: 'g-fd', level: 1,
      make(r) {
        const w = r.pick([2, 4, 5, 8, 10, 20, 25]);
        const d = r.pick([0.4, 0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 6].filter(v => Number.isInteger(v * w)));
        const f = d * w, lo = r.int(1, 7) * 5, hi = lo + w, ctx = r.pick(CONTEXTS), mode = r.int(0, 2);
        const cls = `$${lo} \\le x < ${hi}$`;
        if (mode === 0) return {level: 1, calc: false,
          prompt: `A histogram shows ${ctx}. The class ${cls} has frequency $${f}$. Find the frequency density of this class.`,
          answer: {type: 'number', value: d},
          hint: 'Divide the frequency by the class width.',
          solution: [`Class width $= ${hi} - ${lo} = ${w}$.`, `Frequency density $= ${f} \\div ${w} = ${n$(d)}$.`]};
        if (mode === 1) return {level: 1, calc: false,
          prompt: `A histogram shows ${ctx}. The bar for the class ${cls} has height $${n$(d)}$ (frequency density). Find the frequency of this class.`,
          answer: {type: 'number', value: f},
          hint: 'Frequency is the area of the bar: width times height.',
          solution: [`Class width $= ${hi} - ${lo} = ${w}$.`, `Frequency $= ${w} \\times ${n$(d)} = ${f}$.`]};
        return {level: 1, calc: false,
          prompt: `A histogram shows ${ctx}. One class has frequency $${f}$ and its bar has height $${n$(d)}$. Find the width of the class.`,
          answer: {type: 'number', value: w},
          hint: 'Frequency density = frequency divided by width, so width = frequency divided by frequency density.',
          solution: [`Width $= \\dfrac{\\text{frequency}}{\\text{frequency density}} = ${f} \\div ${n$(d)} = ${w}$.`]};
      }
    },
    {
      // Mean from n and the total, or the total from n and the mean
      id: 'g-mean-total', level: 1,
      make(r) {
        const n = r.int(5, 12), m = r.int(4, 60), s = n * m, ctx = r.pick(CONTEXTS);
        if (r.chance(0.5)) return {level: 1, calc: false,
          prompt: `There are $${n}$ values in a set of data, giving ${ctx}. Their total is $${s}$. Find the mean.`,
          answer: {type: 'number', value: m},
          hint: 'Mean = total divided by the number of values.',
          solution: [`Mean $= ${s} \\div ${n} = ${m}$.`]};
        return {level: 1, calc: false,
          prompt: `The mean of $${n}$ values (${ctx}) is $${m}$. Find the total of the values.`,
          answer: {type: 'number', value: s},
          hint: 'Turn the mean formula round: total = mean times number of values.',
          solution: [`Total $= ${n} \\times ${m} = ${s}$.`]};
      }
    },
    {
      // Read the frequency of one bar of a histogram with unequal widths (figure)
      id: 'g-hist-read', level: 2,
      make(r) {
        const widths = r.shuffle([5, 10, 10, 20]).slice(0, r.int(3, 4));
        let x = r.int(0, 3) * 10;
        const bars = widths.map(w => { const b = [x, x + w, r.int(1, 6)]; x += w; return b; });
        const k = r.int(0, bars.length - 1), [a, b, d] = bars[k], ctx = r.pick(['the times taken by runners (minutes)', 'the masses of parcels (kg)', 'the lengths of phone calls (minutes)']);
        return {level: 2, calc: false,
          prompt: `The histogram shows ${ctx}. How many values are in the class from $${a}$ to $${b}$?`,
          figure: histFig(bars),
          answer: {type: 'number', value: (b - a) * d},
          hint: 'Frequency is the area of the bar, so you need its width and its height.',
          solution: [`The bar runs from $${a}$ to $${b}$, so its width is $${b - a}$.`, `Its height is $${d}$.`, `Frequency $= ${b - a} \\times ${d} = ${(b - a) * d}$.`]};
      }
    },
    {
      // Estimated mean from three equal classes
      id: 'g-grouped-mean', level: 2,
      make(r) {
        const w = r.pick([10, 10, 20]), lo = r.pick([0, 0, 10]);
        let f, S, N, tries = 0;
        do {
          f = [r.int(2, 12), r.int(4, 16), r.int(2, 12)];
          N = f[0] + f[1] + f[2];
          S = f[0] * (lo + w / 2) + f[1] * (lo + 1.5 * w) + f[2] * (lo + 2.5 * w);
          tries++;
        } while (tries < 200 && roundTo(S * 10 / N, 6) % 1 !== 0);
        const mean = S / N, mids = [0, 1, 2].map(i => lo + (i + 0.5) * w);
        const cls = i => `$${lo + i * w} \\le x < ${lo + (i + 1) * w}$`;
        return {level: 2, calc: false,
          prompt: `The table summarises ${r.pick(CONTEXTS)}. ${[0, 1, 2].map(i => `${cls(i)}: $${f[i]}$`).join('; ')}. Estimate the mean.`,
          answer: {type: 'number', value: mean},
          hint: `Use the class midpoints $${mids.join(', ')}$. Multiply each by its frequency, add them up and divide by $${N}$.`,
          solution: [`$\\sum fx = ${mids.map((m, i) => `${n$(m)}(${f[i]})`).join(' + ')} = ${n$(S)}$.`, `$\\bar{x} \\approx ${n$(S)} \\div ${N} = ${n$(mean)}$.`]};
      }
    },
    {
      // Standard deviation or variance from n, sum x, sum x squared
      id: 'g-sd-sums', level: 2,
      make(r) {
        const n = r.pick([4, 5, 10, 20, 25]), m = r.int(5, 30), s = r.int(2, 6);
        const sx = n * m, sxx = n * (m * m + s * s), askVar = r.chance(0.3);
        return {level: 2, calc: false,
          prompt: `For $${n}$ values, $\\sum x = ${sx}$ and $\\sum x^2 = ${sxx}$. Find the ${askVar ? 'variance' : 'standard deviation'}.`,
          answer: {type: 'number', value: askVar ? s * s : s},
          hint: 'Mean first. Then the mean of the squares minus the square of the mean gives the variance.',
          solution: [`Mean $= ${sx} \\div ${n} = ${m}$.`, `Variance $= ${sxx} \\div ${n} - ${m}^2 = ${sxx / n} - ${m * m} = ${s * s}$.`, askVar ? `The variance is $${s * s}$.` : `Standard deviation $= \\sqrt{${s * s}} = ${s}$.`]};
      }
    },
    {
      // A further value is added to a data set: new mean
      id: 'g-add-value', level: 2,
      make(r) {
        const n = r.int(4, 9), m = r.int(10, 40), k = r.pick([-3, -2, -1, 1, 2, 3].filter(q => m + (n + 1) * q >= 2)), v = m + (n + 1) * k;
        return {level: 2, calc: false,
          prompt: `The mean of $${n}$ numbers is $${m}$. A further number, $${v}$, is included. Find the mean of all $${n + 1}$ numbers.`,
          answer: {type: 'number', value: m + k},
          hint: 'Work with totals: find the original total, add the new number, divide by the new count.',
          solution: [`Original total $= ${n} \\times ${m} = ${n * m}$.`, `New total $= ${n * m} + ${v} = ${n * m + v}$.`, `New mean $= ${n * m + v} \\div ${n + 1} = ${m + k}$.`]};
      }
    },
    {
      // Median by interpolation from a cumulative frequency table of 40 values
      id: 'g-interp-median', level: 3,
      make(r) {
        let b, f;
        do { b = r.int(8, 16); f = r.pick([5, 10, 20]); } while (b + f <= 20 || b + f > 36);
        const c10 = r.int(2, b - 3), c = [c10, b, b + f, 40], med = 20 + 10 * (20 - b) / f;
        const prompt = `The cumulative frequency of $40$ values is: up to $10$: $${c[0]}$; up to $20$: $${c[1]}$; up to $30$: $${c[2]}$; up to $40$: $${c[3]}$. Use linear interpolation to estimate the median.`;
        const lowB = 20, cls = 10;
        return {level: 3, calc: false, prompt,
          answer: {type: 'number', value: med},
          hint: 'The median is the $20$th value. Find the class in which the cumulative frequency passes $20$.',
          solution: [`The median is at position $\\tfrac12 \\times 40 = 20$. The cumulative frequency passes $20$ between $x = 20$ (cf $${b}$) and $x = 30$ (cf $${b + f}$).`, `The class holds $${f}$ values and we need $${20 - b}$ of them: $${20 - b}/${f}$ of the way across a width of $${cls}$.`, `Median $= ${lowB} + \\dfrac{${20 - b}}{${f}} \\times ${cls} = ${n$(med)}$.`]};
      }
    },
    {
      // Mean or standard deviation from coded totals
      id: 'g-coded', level: 3,
      make(r) {
        const n = r.pick([10, 20, 25, 40]), a = r.pick([20, 30, 40, 50, 60, 100]), d = r.pick([-4, -3, -2, 2, 3, 4, 5]), s = r.int(2, 6);
        const s1 = n * d, s2 = n * (s * s + d * d), askMean = r.chance(0.35);
        const v = r.pick(['x', 'y', 't']);
        return {level: 3, calc: false,
          prompt: `For $${n}$ values of $${v}$, $\\sum (${v} - ${a}) = ${s1}$${askMean ? '' : ` and $\\sum (${v} - ${a})^2 = ${s2}$`}. Find the ${askMean ? 'mean' : 'standard deviation'} of the $${n}$ values.`,
          answer: {type: 'number', value: askMean ? a + d : s},
          hint: `Treat $${v} - ${a}$ as the data. Find its mean${askMean ? ', then add back' : ' and variance; the spread is unaffected by the shift'}.`,
          solution: [`Mean of $${v} - ${a}$ $= ${s1} \\div ${n} = ${d}$, so the mean of $${v}$ is $${a} + ${par(d)} = ${a + d}$.`,
            askMean ? `The mean is $${a + d}$.` : `Variance $= ${s2} \\div ${n} - ${par(d)}^2 = ${s2 / n} - ${d * d} = ${s * s}$.`,
            askMean ? '' : `Standard deviation $= \\sqrt{${s * s}} = ${s}$.`].filter(Boolean)};
      }
    },
    {
      // Combined mean of two groups
      id: 'g-combine', level: 3,
      make(r) {
        let n1, n2, m1, m2, tries = 0;
        do { n1 = r.int(4, 20); n2 = r.int(4, 20); m1 = r.int(10, 60); m2 = r.int(10, 60); tries++; }
        while (tries < 500 && (m1 === m2 || (n1 * m1 + n2 * m2) * 10 % (n1 + n2) !== 0));
        const T = n1 * m1 + n2 * m2, N = n1 + n2, [g1, g2] = r.pick([['boys', 'girls'], ['students in class A', 'students in class B'], ['men', 'women']]);
        return {level: 3, calc: false,
          prompt: `The mean score of $${n1}$ ${g1} is $${m1}$ and the mean score of $${n2}$ ${g2} is $${m2}$. Find the mean score of all $${N}$ together.`,
          answer: {type: 'number', value: T / N},
          hint: 'Find the total score of each group, add them, and divide by the total number of people.',
          solution: [`Totals: $${n1} \\times ${m1} = ${n1 * m1}$ and $${n2} \\times ${m2} = ${n2 * m2}$.`, `Combined total $= ${T}$ for $${N}$ in all.`, `Mean $= ${T} \\div ${N} = ${n$(T / N)}$.`]};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Frequency density',
        layout: 'split',
        figure: {view: [-6, 74, -0.5, 4.8], axes: true, grid: true, ticks: [20, 1], axisLabels: ['t', 'f.d.']},
        beats: [
          {say: 'Eighty patients were timed in a waiting room. The classes are different widths, so drawing frequency as the height would mislead us.',
            do: [{title: 'Histograms'}, {math: '\\begin{array}{c|cccc} t & 0\\text{–}10 & 10\\text{–}15 & 15\\text{–}30 & 30\\text{–}60 \\\\ \\hline f & 12 & 20 & 33 & 15 \\end{array}', id: 'tab'}]},
          {say: 'A wide class collects more people just by being wide. So we plot frequency density: frequency divided by class width.',
            do: [{math: '\\text{f.d.} = \\dfrac{f}{\\text{width}}', id: 'fd'}]},
          {say: 'Zero to ten: twelve people over ten minutes. Density one point two.',
            do: [{math: '12 \\div 10 = 1.2', id: 'a'}, {draw: {rect: [[0, 0], 10, 1.2], color: 'blue', fill: true}}]},
          {say: 'Ten to fifteen: twenty people in just five minutes. Density four.',
            do: [{math: '20 \\div 5 = 4', id: 'b'}, {draw: {rect: [[10, 0], 5, 4], id: 'tall', color: 'green', fill: true}}]},
          {say: 'Fifteen to thirty: thirty three over fifteen. Density two point two.',
            do: [{math: '33 \\div 15 = 2.2', id: 'c'}, {draw: {rect: [[15, 0], 15, 2.2], color: 'yellow', fill: true}}]},
          {say: 'Thirty to sixty: fifteen over thirty, a half. A wide bar, but a low one.',
            do: [{math: '15 \\div 30 = 0.5', id: 'd'}, {draw: {rect: [[30, 0], 30, 0.5], color: 'pink', fill: true}}]},
          {say: 'The tallest bar is not the biggest class. Ten to fifteen is tallest, but fifteen to thirty holds more people.',
            do: [{highlight: 'b'}, {highlight: 'tall'}, {draw: {label: [20, 4.2], text: 'tallest: f.d. 4', color: 'green'}}, {text: 'Height is density, **not** frequency.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Area is frequency',
        layout: 'split',
        figure: {view: [-6, 74, -0.5, 4.8], axes: true, grid: true, ticks: [20, 1], axisLabels: ['t', 'f.d.']},
        beats: [
          {say: 'Now read a histogram back. The frequency is the area of the bar: width times height.',
            do: [{title: 'Reading a histogram'}, {math: '\\text{frequency} = \\text{width} \\times \\text{height}', id: 'area'},
              {draw: [{rect: [[0, 0], 10, 1.2], color: 'blue', fill: true}, {rect: [[10, 0], 5, 4], color: 'green', fill: true}, {rect: [[15, 0], 15, 2.2], id: 'big', color: 'yellow', fill: true}, {rect: [[30, 0], 30, 0.5], color: 'pink', fill: true}]}]},
          {say: 'The yellow bar is fifteen wide and two point two high. Its area is thirty three, matching the table.',
            do: [{highlight: 'big'}, {draw: {label: [42, 1.6], text: '$15 \\times 2.2 = 33$', color: 'yellow'}}, {math: '15 \\times 2.2 = 33', id: 'ex'}]},
          {say: 'Your turn. A bar is twenty wide and one point five high. What is its frequency?',
            do: [{clear: 'all'}, {draw: {rect: [[0, 0], 20, 1.5], color: 'blue', fill: true}}, {math: '\\text{width } 20,\\ \\text{height } 1.5', id: 'tq'}, {try: 'A bar is $20$ wide and $1.5$ high. Find its frequency.', seconds: 7}]},
          {say: 'Twenty times one point five is thirty. Always the area, never the height.',
            do: [{answer: '$20 \\times 1.5 = 30$'}]}
        ]
      },
      {
        chapter: 'Mean from grouped data',
        layout: 'board',
        beats: [
          {say: 'To find a mean from grouped data, we do not know the exact values. So we use the middle of each class.',
            do: [{title: 'Estimating the mean'},
              {math: '\\begin{array}{c|cccc} \\text{midpoint } x & 5 & 12.5 & 22.5 & 45 \\\\ \\hline f & 12 & 20 & 33 & 15 \\end{array}', id: 'tab'}]},
          {say: 'Multiply each midpoint by its frequency: sixty, two hundred and fifty, seven hundred and forty two point five, and six hundred and seventy five.',
            do: [{math: '\\sum fx = 60 + 250 + 742.5 + 675 = 1727.5', id: 'sfx'}]},
          {say: 'Divide by the total frequency, eighty. That is twenty one point six minutes.',
            do: [{math: '\\bar{x} \\approx \\dfrac{1727.5}{80} = 21.6', id: 'mean'}, {box: 'mean'}]},
          {say: 'It is only an estimate, because we pretended every value sat at the midpoint.',
            do: [{text: 'An **estimate**: the true values are unknown.', tone: 'muted'}]},
          {say: 'A common slip is dividing by four, the number of classes. Divide by the number of values.',
            do: [{math: '\\dfrac{1727.5}{4}', id: 'w', note: 'wrong: divide by $\\sum f = 80$'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Cumulative frequency',
        layout: 'figure',
        figure: {view: [-6, 56, -4, 46], axes: true, grid: true, ticks: [20, 20], axisLabels: ['x', 'c.f.']},
        beats: [
          {say: 'Cumulative frequency is a running total. Plot each total against the upper class boundary.',
            do: [{title: 'Cumulative frequency'},
              {draw: [{point: [10, 4], color: 'pink'}, {point: [20, 12], color: 'pink'}, {point: [30, 28], color: 'pink'}, {point: [40, 36], color: 'pink'}, {point: [50, 40], color: 'pink'}]}]},
          {say: 'Join the points, starting from the lowest boundary. There are forty values in all.',
            do: [{draw: [{seg: [[0, 0], [10, 4]], color: 'blue'}, {seg: [[10, 4], [20, 12]], color: 'blue'}, {seg: [[20, 12], [30, 28]], color: 'blue'}, {seg: [[30, 28], [40, 36]], color: 'blue'}, {seg: [[40, 36], [50, 40]], color: 'blue'}]}]},
          {say: 'The median is the twentieth value. Go across from twenty, then down to the axis. About twenty five.',
            do: [{draw: [{seg: [[0, 20], [25, 20]], color: 'yellow', dashed: true}, {seg: [[25, 20], [25, 0]], color: 'yellow', dashed: true}]}, {math: '\\text{median} \\approx 25'}]},
          {say: 'Lower quartile at ten, upper quartile at thirty. Reading down gives seventeen point five and thirty two point five.',
            do: [{draw: [{seg: [[0, 10], [17.5, 10]], color: 'green', dashed: true}, {seg: [[17.5, 10], [17.5, 0]], color: 'green', dashed: true},
              {seg: [[0, 30], [32.5, 30]], color: 'green', dashed: true}, {seg: [[32.5, 30], [32.5, 0]], color: 'green', dashed: true}]}]},
          {say: 'The interquartile range is the difference: fifteen. It is the spread of the middle half of the data.',
            do: [{math: '\\text{IQR} = 32.5 - 17.5 = 15', id: 'iqr'}, {box: 'iqr'}]}
        ]
      },
      {
        chapter: 'Standard deviation',
        layout: 'board',
        beats: [
          {say: 'Standard deviation measures spread. Suppose ten values have total one hundred and twenty, and their squares total fifteen hundred.',
            do: [{title: 'Standard deviation'}, {math: 'n = 10,\\quad \\sum x = 120,\\quad \\sum x^2 = 1500', id: 'g'}]},
          {say: 'The mean is one hundred and twenty over ten: twelve.',
            do: [{math: '\\bar{x} = 120 \\div 10 = 12', id: 'm'}]},
          {say: 'Variance is the mean of the squares, minus the mean squared. One fifty, minus one forty four, is six.',
            do: [{math: '\\sigma^2 = \\dfrac{1500}{10} - 12^2 = 6', id: 'v'}]},
          {say: 'The standard deviation is the square root of six: two point four five.',
            do: [{math: '\\sigma = \\sqrt{6} = 2.45', id: 's'}, {box: 's'}]},
          {say: 'Do not subtract the mean without squaring it. That slip gives the wrong variance.',
            do: [{math: '\\dfrac{1500}{10} - 12 = 138', id: 'w', note: 'wrong: square the mean'}, {strike: 'w'}]},
          {say: 'Your turn. Five values have total fifty, and their squares total five hundred and twenty. Find the standard deviation.',
            do: [{clear: 'board'}, {math: 'n = 5,\\ \\sum x = 50,\\ \\sum x^2 = 520', id: 'tq'}, {try: 'Find the standard deviation.', seconds: 8}]},
          {say: 'Mean ten. Variance one hundred and four, minus one hundred, is four. So the standard deviation is two.',
            do: [{answer: '$\\sigma^2 = 104 - 100 = 4$, so $\\sigma = 2$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. Twenty values have the sum of x minus fifty equal to minus forty, and the sum of squares equal to two hundred and sixty.',
            do: [{title: 'Coded data'}, {math: '\\sum (x - 50) = -40,\\quad \\sum (x - 50)^2 = 260', id: 'g'}, {text: 'Find the mean and standard deviation of $x$ ($n = 20$).'}]},
          {say: 'The mean of x minus fifty is minus forty over twenty: minus two. So the mean of x is forty eight.',
            do: [{math: 'x - 50:\\ \\ -40 \\div 20 = -2', id: 'a'}, {math: '\\bar{x} = 50 - 2 = 48', id: 'b'}, {box: 'b'}]},
          {say: 'Variance: two sixty over twenty is thirteen, minus minus two squared, which is four. That leaves nine.',
            do: [{math: '\\sigma^2 = \\dfrac{260}{20} - (-2)^2 = 13 - 4 = 9', id: 'c'}]},
          {say: 'The standard deviation is three. Subtracting fifty moved the mean but not the spread, so we do not add anything back.',
            do: [{math: '\\sigma = 3', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. In a histogram, height is frequency density, and the area of the bar is the frequency.',
            do: [{title: 'Recap'}, {list: ['Histogram: area = frequency, height = f.d.', 'Grouped mean: midpoints, divide by $\\sum f$']}]},
          {say: 'For cumulative frequency, read the median and quartiles at a half, a quarter and three quarters of the total.',
            do: [{list: ['Cumulative frequency: median, $Q_1$, $Q_3$; IQR $= Q_3 - Q_1$']}]},
          {say: 'Standard deviation is the square root of the mean of squares, minus the mean squared. Now try the practice questions.',
            do: [{list: ['$\\sigma = \\sqrt{\\sum x^2 / n - \\bar{x}^{\\,2}}$']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};

function par(n) { return n < 0 ? `(${tex.num(n)})` : tex.num(n); }
