// Quartiles and calculator statistics (0607 C10.4, C10.5): median, quartiles and IQR for individual data and for
// ungrouped frequency tables; mean from a frequency list; estimated mean of grouped data from class midpoints.
// Data sets always have n + 1 divisible by 4, so the quartiles are whole positions and every calculator method
// agrees. Cumulative frequency, histograms and grouped quartiles are Extended and live in other topics.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const sum = a => a.reduce((s, x) => s + x, 0);
const ord = n => n + ((n % 100 >= 11 && n % 100 <= 13) ? 'th' : ({1: 'st', 2: 'nd', 3: 'rd'}[n % 10] || 'th'));
/** The list written out: values repeated by their frequencies. */
const expand = (vals, freqs) => vals.flatMap((v, i) => Array(freqs[i]).fill(v));
/** Value in position `pos` (1-based) of a frequency table, and the running totals. */
const atPos = (vals, freqs, pos) => expand(vals, freqs)[pos - 1];
const cumul = freqs => freqs.reduce((acc, f) => [...acc, (acc.length ? acc[acc.length - 1] : 0) + f], []);
const nums = a => a.map(x => tex.num(x)).join(', ');
/** Frequency table as display maths. */
const table = (head, vals, freqLab, freqs) =>
  `$$\\begin{array}{c|${'c'.repeat(vals.length)}} \\text{${head}} & ${vals.join(' & ')} \\\\ \\hline \\text{${freqLab}} & ${freqs.join(' & ')} \\end{array}$$`;
/** Grouped table: classes [lo, hi]. */
const gtable = (v, unitLab, classes, freqs) =>
  `$$\\begin{array}{c|${'c'.repeat(classes.length)}} ${v} \\text{ (${unitLab})} & ${classes.map(([a, b]) => `${a} \\le ${v} < ${b}`).join(' & ')} \\\\ \\hline \\text{Frequency} & ${freqs.join(' & ')} \\end{array}$$`;
/** Retry a random build until it passes `ok`; fall back so a generator can never hang. */
const until = (make, ok, fallback) => {
  for (let i = 0; i < 400; i++) { const v = make(); if (ok(v)) return v; }
  return fallback;
};

const tableContexts = [
  ['The table shows the number of goals scored by a school team in each of its matches.', 'Goals', 'Matches', 0],
  ['The table shows the number of books each student in a reading club finished this term.', 'Books', 'Students', 0],
  ['The table shows the number of brothers and sisters of each child in a class.', 'Siblings', 'Children', 0],
  ['The table shows the score each student got in a short quiz.', 'Score', 'Students', 1]
];

export default {
  id: 'gdc-stats', title: 'Quartiles and calculator statistics', unit: 'statistics', tier: 'intl-core',
  requires: ['averages'],
  syllabus: {'0607': ['C10.4', 'C10.5']},
  summary: 'Find the median, quartiles and interquartile range, and use frequency lists on a graphic calculator.',

  learn: {
    intro: 'Averages tell you what is typical, but two data sets can share an average and still be very different. Quartiles and the interquartile range measure the spread, and a graphic calculator does the heavy lifting once you know what to enter.',
    sections: [
      {
        title: 'Median, quartiles and the interquartile range',
        body: [
          'Put the data in order. The **median** is the middle value. The **lower quartile** $Q_1$ is the middle of the lower half, and the **upper quartile** $Q_3$ is the middle of the upper half. Together they cut the ordered data into four equal parts.',
          'For $n$ values, the quartiles sit at positions $\\frac{n+1}{4}$, $\\frac{n+1}{2}$ and $\\frac{3(n+1)}{4}$. With $n = 11$ these are the 3rd, 6th and 9th values.',
          'The **interquartile range** (IQR) is $Q_3 - Q_1$. It is the spread of the middle half of the data, so one extreme value cannot stretch it the way it stretches the range.'
        ],
        formula: '\\text{IQR} = Q_3 - Q_1',
        tip: 'Always sort first. Quartiles of unsorted data mean nothing. In this topic the data sets have $n + 1$ divisible by 4, so $Q_1$ and $Q_3$ land exactly on a value and every calculator gives the same answer.'
      },
      {
        title: 'Frequency tables and calculator lists',
        body: [
          'A frequency table says how many times each value occurs. On a graphic calculator, type the values into one list and the frequencies into another. Then run one-variable statistics and choose **both** lists. If you leave out the frequency list, every value is counted only once.',
          'The calculator gives the mean $\\bar{x}$, the median and the quartiles $Q_1$ and $Q_3$. To check by hand, the mean is $\\frac{\\sum fx}{\\sum f}$, and the quartiles come from counting along the frequencies to positions $\\frac{n+1}{4}$, $\\frac{n+1}{2}$ and $\\frac{3(n+1)}{4}$.',
          'A median is a **value**, not a frequency. Count along the frequencies to find which value owns the middle position.'
        ],
        tip: 'Quick check of any mean: it must lie between the smallest and largest value, and nearer to the values with the biggest frequencies.'
      },
      {
        title: 'Grouped data: an estimated mean',
        body: [
          'When data is grouped into classes such as $20 \\le t < 40$ you no longer know the exact values. To **estimate** the mean, pretend every value in a class sits at the class **midpoint**: add the two class limits and halve.',
          'Enter the midpoints as the values list and the class frequencies as the frequency list, then read the mean. It is only an estimate, because the real values inside each class are unknown.'
        ],
        formula: '\\bar{x} \\approx \\frac{\\sum f \\times \\text{midpoint}}{\\sum f}'
      }
    ],
    keyFacts: [
      {label: 'Interquartile range', tex: '\\text{IQR} = Q_3 - Q_1'},
      {label: 'Quartile positions (n values)', tex: '\\tfrac{n+1}{4},\\ \\tfrac{n+1}{2},\\ \\tfrac{3(n+1)}{4}'},
      {label: 'Mean from a frequency table', tex: '\\bar{x} = \\frac{\\sum fx}{\\sum f}'},
      {label: 'Class midpoint', tex: '\\text{midpoint} = \\frac{\\text{lower} + \\text{upper}}{2}'}
    ]
  },

  examples: [
    {
      title: 'Quartiles from a list', level: 1,
      question: 'Eleven test scores, in order, are $4, 6, 7, 9, 10, 12, 13, 15, 18, 20, 21$. Find the median, the quartiles and the interquartile range.',
      steps: [
        {text: 'There are $11$ values, so the positions are found from $n + 1 = 12$. Dividing by $4$ gives $3$.', tex: 'n = 11, \\quad \\tfrac{n+1}{4} = 3'},
        {text: 'The median is the 6th value (half of $12$). Counting along the ordered list gives $12$.', tex: '\\text{median} = 12'},
        {text: '$Q_1$ is the 3rd value and $Q_3$ is the 9th value ($3 \\times 3$).', tex: 'Q_1 = 7, \\quad Q_3 = 18'},
        {text: 'The IQR is the gap between the quartiles: the spread of the middle half of the scores.', tex: '\\text{IQR} = 18 - 7 = 11'}
      ],
      answer: 'Median $12$, $Q_1 = 7$, $Q_3 = 18$, IQR $= 11$.'
    },
    {
      title: 'Mean and quartiles from a frequency table', level: 2,
      question: 'A team scored $0, 1, 2, 3$ or $4$ goals in $15$ matches, with frequencies $2, 4, 5, 3, 1$ (for $0, 1, 2, 3, 4$ goals). Find the mean, and the interquartile range.',
      steps: [
        {text: 'Each value must be weighted by its frequency. Multiply, then add. This is what the calculator does when you give it the frequency list.', tex: '\\sum fx = 0\\times2 + 1\\times4 + 2\\times5 + 3\\times3 + 4\\times1 = 27'},
        {text: 'Divide by the number of matches, $\\sum f = 15$.', tex: '\\bar{x} = \\frac{27}{15} = 1.8'},
        {text: 'For the quartiles, $n = 15$ so the positions are $\\frac{16}{4} = 4$, $8$ and $12$. Count along the frequencies to see which value owns each position.', tex: '\\text{cumulative: } 2,\\ 6,\\ 11,\\ 14,\\ 15'},
        {text: 'Position $4$ is in the group for $1$ goal (positions $3$ to $6$). Position $8$ is in the $2$ goals group (positions $7$ to $11$). Position $12$ is in the $3$ goals group (positions $12$ to $14$).', tex: 'Q_1 = 1,\\quad \\text{median} = 2,\\quad Q_3 = 3'},
        {text: 'Now subtract.', tex: '\\text{IQR} = 3 - 1 = 2'}
      ],
      answer: 'Mean $1.8$ goals, IQR $= 2$.'
    },
    {
      title: 'Estimating a mean from grouped data', level: 3,
      question: 'The time $t$ minutes that $30$ students spent online last night is shown. Estimate the mean time, correct to 1 decimal place. $$\\begin{array}{c|cccc} t & 0 \\le t < 20 & 20 \\le t < 40 & 40 \\le t < 60 & 60 \\le t < 100 \\\\ \\hline \\text{Frequency} & 6 & 10 & 8 & 6 \\end{array}$$',
      steps: [
        {text: 'We do not know the exact times, so we use the midpoint of each class: lower limit plus upper limit, halved. The last class is wider, so be careful.', tex: '10,\\ 30,\\ 50,\\ 80'},
        {text: 'Multiply each midpoint by its frequency, then add.', tex: '10\\times6 + 30\\times10 + 50\\times8 + 80\\times6 = 60 + 300 + 400 + 480 = 1240'},
        {text: 'Divide by the total frequency, $6 + 10 + 8 + 6 = 30$.', tex: '\\bar{x} \\approx \\frac{1240}{30} = 41.33\\ldots'},
        {text: 'The question asks for 1 decimal place, and it is an estimate because every student was treated as sitting at a midpoint.', tex: '\\bar{x} \\approx 41.3 \\text{ minutes}'}
      ],
      answer: 'About $41.3$ minutes.'
    }
  ],

  mistakes: [
    {
      wrong: '\\bar{x} = \\dfrac{0+1+2+3+4}{5} = 2 \\quad (\\text{frequencies } 2,4,5,3,1)',
      right: '\\bar{x} = \\dfrac{0\\times2+1\\times4+2\\times5+3\\times3+4\\times1}{15} = 1.8',
      why: 'Leaving out the frequency list counts each value once. But $2$ goals happened in $5$ matches, and $0$ goals only in $2$, so the mean must lean towards the common values. The correct mean is below $2$ here.'
    },
    {
      wrong: '\\text{Class } 20 \\le t < 40: \\text{ enter } 40 \\text{ (or } 20 \\text{, or the width } 20)',
      right: '\\text{midpoint} = \\dfrac{20 + 40}{2} = 30',
      why: 'The estimate assumes the values in a class are spread evenly around its middle. Using an end of the class pushes every value to one side, so the mean is always too high (or too low).'
    },
    {
      wrong: 'Frequencies $2, 4, 5, 3, 1$: median $= 5$, the middle frequency.',
      right: '\\text{Position } 8 \\text{ lies in the group for } 2 \\text{ goals, so the median is } 2.',
      why: 'Frequencies are counts, not data values. Find the middle position (here the 8th of $15$), then count along the frequencies to see which value owns it.'
    }
  ],

  questions: [
    // ---- Level 1 ----
    {id: 'q1', level: 1, calc: false,
      prompt: 'Seven runners finish in these times (seconds): $3, 5, 6, 8, 9, 11, 12$. Find the median.',
      answer: {type: 'number', value: 8},
      hint: 'The data is already in order. With seven values, which position is the middle one?',
      solution: ['There are $7$ values, so the median is the $\\frac{7+1}{2} = 4$th value.', 'Counting along: $3, 5, 6, 8$. The median is $8$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'The ordered data $4, 7, 9, 10, 12, 15, 18$ has seven values. Find the interquartile range.',
      answer: {type: 'number', value: 8},
      hint: 'Q1 is the middle of the lower half and Q3 the middle of the upper half. With seven values, they are the 2nd and 6th values.',
      solution: ['$n = 7$, so $Q_1$ is the $\\frac{8}{4} = 2$nd value and $Q_3$ the $6$th value.', '$Q_1 = 7$ and $Q_3 = 15$.', '$\\text{IQR} = 15 - 7 = 8$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'A frequency table shows how many students got each quiz score. On a graphic calculator, what goes in the frequency list?',
      hint: 'The values list holds the data values. What does the second list hold?',
      solution: ['The values list holds the scores.', 'The frequency list holds how many students got each score, so each score is weighted correctly.'],
      answer: {type: 'mcq',
        choices: ['The number of students with each score', 'The quiz scores themselves', 'The running total of students', 'The total number of students, once'],
        correct: 0,
        why: {1: 'The scores go in the values list. The frequency list holds how often each one occurred.',
          2: 'Running totals are cumulative frequencies. The calculator needs the frequency of each value on its own.',
          3: 'A single total would weight only one value. Each score needs its own frequency.'}}},
    {id: 'q4', level: 1, calc: true,
      prompt: 'The table shows the quiz scores of $10$ students. Find the mean score. $$\\begin{array}{c|cccc} \\text{Score} & 1 & 2 & 3 & 4 \\\\ \\hline \\text{Frequency} & 2 & 3 & 3 & 2 \\end{array}$$',
      answer: {type: 'number', value: 2.5},
      hint: 'Multiply each score by its frequency, add them up, and divide by the number of students.',
      solution: ['$\\sum fx = 1\\times2 + 2\\times3 + 3\\times3 + 4\\times2 = 2 + 6 + 9 + 8 = 25$', '$\\sum f = 10$', '$\\bar{x} = \\frac{25}{10} = 2.5$']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'A calculator shows these statistics for $11$ values: $\\min X = 9$, $Q_1 = 23$, $\\text{Med} = 31$, $Q_3 = 42$, $\\max X = 58$. Find the interquartile range.',
      answer: {type: 'number', value: 19},
      hint: 'The IQR uses only the two quartiles. Ignore the smallest and largest values.',
      solution: ['$\\text{IQR} = Q_3 - Q_1$', '$= 42 - 23 = 19$']},
    // ---- Level 2 ----
    {id: 'q6', level: 2, calc: false,
      prompt: 'Number of pets owned by $23$ children: $$\\begin{array}{c|ccccc} \\text{Pets} & 0 & 1 & 2 & 3 & 4 \\\\ \\hline \\text{Frequency} & 5 & 8 & 6 & 3 & 1 \\end{array}$$ Find the median number of pets.',
      answer: {type: 'number', value: 1},
      hint: 'First find which position is the median of $23$ values, then count along the frequencies.',
      solution: ['The median is the $\\frac{23+1}{2} = 12$th value.', 'Running totals: $5, 13, 19, 22, 23$.', 'The 12th value is in the group for $1$ pet (positions $6$ to $13$). The median is $1$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'Marks of $23$ students in a test: $$\\begin{array}{c|ccccc} \\text{Mark} & 4 & 5 & 6 & 7 & 8 \\\\ \\hline \\text{Frequency} & 3 & 5 & 7 & 6 & 2 \\end{array}$$ Find the interquartile range.',
      answer: {type: 'number', value: 2},
      hint: 'With $n = 23$, the quartiles are in positions $\\frac{24}{4}$ and $\\frac{3\\times24}{4}$. Use running totals of the frequencies.',
      solution: ['Positions: $Q_1$ is the $6$th value and $Q_3$ the $18$th.', 'Running totals: $3, 8, 15, 21, 23$.', 'The 6th value is in the group for mark $5$, so $Q_1 = 5$. The 18th is in the group for mark $7$, so $Q_3 = 7$.', '$\\text{IQR} = 7 - 5 = 2$']},
    {id: 'q8', level: 2, calc: true,
      figure: {view: [-0.3, 4.3, 0, 10], axes: true, grid: true, ticks: [0, 2], axisLabels: ['t', 'f'], items: [{bars: {values: [4, 9, 5, 2], labels: ['0-10', '10-20', '20-30', '30-40'], showValues: true}, color: 'blue'}]},
      prompt: 'The time, $t$ minutes, that $20$ people waited at a clinic: $0 \\le t < 10$: $4$ people, $10 \\le t < 20$: $9$, $20 \\le t < 30$: $5$, $30 \\le t < 40$: $2$. Estimate the mean waiting time.',
      answer: {type: 'number', value: 17.5, unit: 'minutes'},
      hint: 'Use the midpoint of each class as its value, then weight by the frequency.',
      solution: ['Midpoints: $5, 15, 25, 35$.', '$\\sum fx = 4\\times5 + 9\\times15 + 5\\times25 + 2\\times35 = 20 + 135 + 125 + 70 = 350$', '$\\bar{x} \\approx \\frac{350}{20} = 17.5$ minutes']},
    {id: 'q9', level: 2, calc: false,
      hint: 'Add the two class limits and halve.',
      solution: ['Midpoint $= \\frac{20 + 30}{2} = 25$.'],
      prompt: 'For grouped data, which value goes in the values list for the class $20 \\le t < 30$ when estimating a mean?',
      answer: {type: 'mcq', choices: ['$25$', '$20$', '$30$', '$10$'], correct: 0,
        why: {1: 'The lower limit sits at the edge of the class, so using it pushes every value to the low side.',
          2: 'The upper limit sits at the edge of the class, so using it pushes every value to the high side.',
          3: '$10$ is the class width, not a value in the class.'}}},
    {id: 'q10', level: 2, calc: false,
      prompt: 'The ordered data $5, 6, 6, 8, 9, 11, 30$ has one very large value. Find the interquartile range.',
      answer: {type: 'number', value: 5},
      hint: 'The IQR does not use the smallest or largest value, so the $30$ should not change it.',
      solution: ['$n = 7$: $Q_1$ is the $2$nd value and $Q_3$ the $6$th value.', '$Q_1 = 6$ and $Q_3 = 11$.', '$\\text{IQR} = 11 - 6 = 5$ (while the range is $25$).']},
    {id: 'q11', level: 2, calc: false,
      hint: 'Medians tell you the typical mark. The IQR tells you the spread.',
      solution: ['Equal medians: the typical marks are the same.', 'A smaller IQR means a smaller spread, so Class A results are more consistent.'],
      prompt: 'Two classes sat the same test. Class A: median $62$, IQR $8$. Class B: median $62$, IQR $21$. Which statement is correct?',
      answer: {type: 'mcq',
        choices: ['Class A results are more consistent, as the IQR is smaller', 'Class B results are more consistent, as the IQR is bigger', 'The classes did equally well in every way, as the medians match', 'Class A scored higher marks, as the IQR is smaller'],
        correct: 0,
        why: {1: 'A bigger IQR means a bigger spread, so Class B is less consistent.',
          2: 'Equal medians only say the typical marks match. The IQRs show the spread differs a lot.',
          3: 'The IQR measures spread, not how high the marks are. The medians are equal.'}}},
    // ---- Level 3 ----
    {id: 'q12', level: 3, calc: true,
      prompt: 'The table shows the scores in a game. The frequency for the score $2$ is not known. $$\\begin{array}{c|ccccc} \\text{Score} & 1 & 2 & 3 & 4 & 5 \\\\ \\hline \\text{Frequency} & 3 & x & 6 & 4 & 2 \\end{array}$$ The mean score is $3$. Find the value of $x$.',
      answer: {type: 'number', value: 2},
      hint: 'Write the total $\\sum fx$ and the total frequency in terms of $x$, then set total divided by frequency equal to the mean.',
      solution: ['$\\sum fx = 3 + 2x + 18 + 16 + 10 = 47 + 2x$', '$\\sum f = 3 + x + 6 + 4 + 2 = 15 + x$', '$\\frac{47 + 2x}{15 + x} = 3 \\Rightarrow 47 + 2x = 45 + 3x$', '$x = 2$. Check: $\\frac{51}{17} = 3$.']},
    {id: 'q13', level: 3, calc: true,
      prompt: 'The heights of $30$ plants are recorded: $140 \\le h < 150$: $3$ plants, $150 \\le h < 160$: $7$, $160 \\le h < 170$: $12$, $170 \\le h < 190$: $8$. Estimate the mean height, correct to 1 decimal place.',
      answer: {type: 'number', value: 4940 / 30, dp: 1, unit: 'cm'},
      hint: 'Be careful with the last class: its width is $20$, so its midpoint is not $175$.',
      solution: ['Midpoints: $145, 155, 165, 180$.', '$\\sum fx = 145\\times3 + 155\\times7 + 165\\times12 + 180\\times8 = 435 + 1085 + 1980 + 1440 = 4940$', '$\\bar{x} \\approx \\frac{4940}{30} = 164.66\\ldots = 164.7$ cm (1 d.p.)']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'For set A, $Q_1 = 12$ and $Q_3 = 30$. Set B has an interquartile range that is $1.5$ times the interquartile range of set A, and its lower quartile is $10$. Find the upper quartile of set B.',
      answer: {type: 'number', value: 37},
      hint: 'Find the IQR of set A first, then the IQR of set B, then work forward from $Q_1$.',
      solution: ['IQR of A $= 30 - 12 = 18$.', 'IQR of B $= 1.5 \\times 18 = 27$.', '$Q_3 = Q_1 + \\text{IQR} = 10 + 27 = 37$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'The number of text messages sent by $11$ students in one day was: $14, 9, 21, 17, 12, 25, 8, 19, 16, 11, 22$. Find the interquartile range.',
      answer: {type: 'number', value: 10},
      hint: 'The data is not in order yet. Sort it before you look for the quartiles.',
      solution: ['In order: $8, 9, 11, 12, 14, 16, 17, 19, 21, 22, 25$.', '$n = 11$: $Q_1$ is the 3rd value and $Q_3$ the 9th value.', '$Q_1 = 11$, $Q_3 = 21$.', '$\\text{IQR} = 21 - 11 = 10$']}
  ],

  generators: [
    {
      // IQR from an ordered list of 7, 11 or 15 values
      id: 'g-iqr-list', level: 1,
      make(r) {
        const n = r.pick([7, 11, 15]), k = (n + 1) / 4;
        const v = [r.int(2, 14)];
        for (let i = 1; i < n; i++) v.push(v[i - 1] + r.int(1, 4));
        const q1 = v[k - 1], q3 = v[3 * k - 1];
        const ctx = r.pick([
          `The masses, in kg, of ${n} parcels in order are`,
          `The times, in seconds, taken by ${n} runners in order are`,
          `The numbers of points scored by a player in ${n} games, in order, are`,
          `The lengths, in cm, of ${n} leaves in order are`
        ]);
        return {
          level: 1, calc: false,
          prompt: `${ctx} $${nums(v)}$. Find the interquartile range.`,
          answer: {type: 'number', value: q3 - q1},
          hint: `With ${n} values, the quartiles are in positions $\\frac{${n}+1}{4}$ and three times that. Find those two values and subtract.`,
          solution: [`$n = ${n}$, so $Q_1$ is the ${ord(k)} value and $Q_3$ is the ${ord(3 * k)} value.`, `$Q_1 = ${q1}$ and $Q_3 = ${q3}$.`, `$\\text{IQR} = ${q3} - ${q1} = ${q3 - q1}$`]
        };
      }
    },
    {
      // Mean from a frequency table (what a calculator frequency list does); clean answer
      id: 'g-mean-freq', level: 1,
      make(r) {
        const ctx = r.pick(tableContexts), m = r.pick([4, 5]), s = ctx[3] === 1 ? r.int(1, 3) : r.int(0, 2);
        const vals = Array.from({length: m}, (_, i) => s + i);
        const pick = until(() => Array.from({length: m}, () => r.int(1, 6)),
          f => { const n = sum(f), S = sum(vals.map((v, i) => v * f[i])); return n >= 8 && n <= 20 && (2 * S) % n === 0; },
          m === 4 ? null : null);
        const freqs = pick || (m === 4 ? [2, 3, 3, 2] : [2, 3, 4, 3, 2]);
        const v2 = pick ? vals : (m === 4 ? [1, 2, 3, 4] : [1, 2, 3, 4, 5]);
        const n = sum(freqs), S = sum(v2.map((v, i) => v * freqs[i]));
        const terms = v2.map((v, i) => `${v}\\times${freqs[i]}`).join(' + ');
        return {
          level: 1, calc: true,
          prompt: `${ctx[0]} ${table(ctx[1], v2, ctx[2], freqs)} Use a calculator with a frequency list to find the mean.`,
          answer: {type: 'number', value: S / n},
          hint: 'Multiply each value by its frequency and add; then divide by the total frequency.',
          solution: [`$\\sum fx = ${terms} = ${S}$`, `$\\sum f = ${freqs.join(' + ')} = ${n}$`, `$\\bar{x} = \\frac{${S}}{${n}} = ${tex.num(S / n)}$`]
        };
      }
    },
    {
      // Median or IQR from a frequency table with n = 15, 19 or 23
      id: 'g-quartile-table', level: 2,
      make(r) {
        const n = r.pick([15, 19, 23]), k = (n + 1) / 4, m = 5, ctx = r.pick(tableContexts), s = ctx[3] === 1 ? r.int(1, 3) : r.int(0, 2);
        const vals = Array.from({length: m}, (_, i) => s + i);
        const freqs = until(() => {
          const f = Array(m).fill(1);
          for (let i = 0; i < n - m; i++) f[r.int(0, m - 1)]++;
          return f;
        }, f => atPos(vals, f, 3 * k) > atPos(vals, f, k) && Math.max(...f) <= 9, [2, 4, 5, 3, 1].map((x, i) => x + (i === 2 ? n - 15 : 0)));
        const q1 = atPos(vals, freqs, k), med = atPos(vals, freqs, 2 * k), q3 = atPos(vals, freqs, 3 * k);
        const askMed = r.chance(0.4);
        const cum = cumul(freqs);
        const solPos = askMed
          ? `The median is the $\\frac{${n}+1}{2} = ${2 * k}$th value.`
          : `The quartiles are the $\\frac{${n}+1}{4} = ${k}$th and $${3 * k}$th values.`;
        return {
          level: 2, calc: false,
          prompt: `${ctx[0]} ${table(ctx[1], vals, ctx[2], freqs)} Find the ${askMed ? 'median' : 'interquartile range'}.`,
          answer: {type: 'number', value: askMed ? med : q3 - q1},
          hint: askMed ? 'Work out which position is in the middle, then count along the frequencies.' : 'Find the positions of the two quartiles, then count along the frequencies to see which values they are.',
          solution: [solPos.replace('$${', '${'), `Running totals of the frequencies: $${cum.join(', ')}$.`,
            askMed ? `The ${2 * k}th value is ${med}, so the median is $${med}$.` : `The ${k}th value is $${q1}$ and the ${3 * k}th value is $${q3}$.`,
            ...(askMed ? [] : [`$\\text{IQR} = ${q3} - ${q1} = ${q3 - q1}$`])]
        };
      }
    },
    {
      // Estimated mean, equal class widths
      id: 'g-grouped-equal', level: 2,
      make(r) {
        const w = r.pick([5, 10, 20]), c = r.pick([4, 5]), lo0 = r.pick([0, 0, w]);
        const freqs = until(() => Array.from({length: c}, () => r.int(2, 9)),
          f => { const n = sum(f), S = sum(f.map((x, i) => x * (lo0 + i * w + w / 2))); return n >= 15 && n <= 40 && (10 * S) % n === 0; }, null);
        const f = freqs || (c === 4 ? [4, 9, 5, 2] : [4, 9, 5, 2, 0]);
        const cf = freqs ? f : [4, 9, 5, 2];
        const w2 = freqs ? w : 10, lo = freqs ? lo0 : 0, cc = cf.length;
        const classes = cf.map((_, i) => [lo + i * w2, lo + (i + 1) * w2]);
        const mids = classes.map(([a, b]) => (a + b) / 2);
        const n = sum(cf), S = sum(cf.map((x, i) => x * mids[i]));
        const [vn, vlab, sentence] = r.pick([
          ['t', 'minutes', n => `The times taken by ${n} people to complete a puzzle are recorded in a grouped table.`],
          ['h', 'cm', n => `The heights of ${n} plants in a greenhouse are recorded in a grouped table.`],
          ['m', 'kg', n => `The masses of ${n} parcels at a depot are recorded in a grouped table.`]]);
        return {
          level: 2, calc: true,
          prompt: `${sentence(n)} ${gtable(vn, vlab, classes, cf)} Estimate the mean.`,
          answer: {type: 'number', value: S / n},
          hint: 'Find the midpoint of each class, then use the frequencies as weights.',
          solution: [`Midpoints: $${mids.map(x => tex.num(x)).join(', ')}$.`,
            `$\\sum fx = ${mids.map((x, i) => `${tex.num(x)}\\times${cf[i]}`).join(' + ')} = ${tex.num(S)}$`,
            `$\\bar{x} \\approx \\frac{${tex.num(S)}}{${n}} = ${tex.num(S / n)}$ (${cc} classes, ${n} items)`]
        };
      }
    },
    {
      // Missing frequency from a given mean
      id: 'g-missing-freq', level: 3,
      make(r) {
        const s = r.int(1, 3), vals = [0, 1, 2, 3, 4].map(i => s + i);
        const pack = until(() => {
          const j = r.int(0, 4), x = r.int(2, 8), f = vals.map(() => r.int(2, 7));
          const n0 = sum(f) - f[j], S0 = sum(vals.map((v, i) => i === j ? 0 : v * f[i]));
          const M = (S0 + vals[j] * x) / (n0 + x);
          return {j, x, f, n0, S0, M, vx: vals[j]};
        }, p => (10 * (p.S0 + p.vx * p.x)) % (p.n0 + p.x) === 0 && p.vx !== p.M && Number.isInteger(roundTo(p.M * 10, 6)),
        {j: 2, x: 2, f: [3, 5, 4, 3, 2], n0: 13, S0: 3 + 10 + 3 * 0 + 12 + 10, M: 0, vx: s + 2});
        const {j, x, f, n0, S0, vx} = pack;
        const M = pack.M || (S0 + vx * x) / (n0 + x);
        const shownF = f.map((q, i) => (i === j ? 'x' : q));
        const knownTerms = vals.filter((_, i) => i !== j).map(v => `${v}\\times${f[vals.indexOf(v)]}`).join(' + ');
        const cf1 = c => (c === 1 ? '' : c === -1 ? '-' : tex.num(c));
        const cx = cf1(vx), coef = roundTo(vx - M, 6), rhs = roundTo(M * n0 - S0, 6);
        const ctx = r.pick(tableContexts.slice(1));
        return {
          level: 3, calc: true,
          prompt: `${ctx[0]} One frequency is missing. ${table(ctx[1], vals, ctx[2], shownF)} The mean is $${tex.num(M)}$. Find the value of $x$.`,
          answer: {type: 'number', value: x},
          hint: 'Write the total of value times frequency, and the total frequency, both with $x$ in them. Then make total divided by frequency equal to the mean.',
          solution: [`$\\sum fx = ${knownTerms} + ${cx}x = ${S0} + ${cx}x$ and $\\sum f = ${n0} + x$`,
            `$\\frac{${S0} + ${cx}x}{${n0} + x} = ${tex.num(M)} \\Rightarrow ${S0} + ${cx}x = ${tex.num(roundTo(M * n0, 6))} + ${cf1(M)}x$`,
            coef === 1 ? `So $x = ${x}$` : `$${cf1(coef)}x = ${tex.num(rhs)}$, so $x = ${x}$`]
        };
      }
    },
    {
      // Estimated mean with unequal class widths
      id: 'g-grouped-unequal', level: 3,
      make(r) {
        const bounds = until(() => {
          const b = [r.int(0, 3) * 10];
          for (let i = 0; i < 4; i++) b.push(b[i] + r.pick([10, 10, 20, 20, 30, 40]));
          return b;
        }, b => b[1] - b[0] !== b[4] - b[3] || true, null);
        const classes = [0, 1, 2, 3].map(i => [bounds[i], bounds[i + 1]]);
        const mids = classes.map(([a, b]) => (a + b) / 2);
        const pk = until(() => Array.from({length: 4}, () => r.int(2, 12)),
          f => { const n = sum(f), S = sum(f.map((q, i) => q * mids[i])); return n >= 20 && n <= 50 && (10 * S) % n === 0; }, null);
        const f = pk || [3, 7, 12, 8];
        const cls = pk ? classes : [[140, 150], [150, 160], [160, 170], [170, 190]];
        const md = pk ? mids : [145, 155, 165, 180];
        const n = sum(f), S = sum(f.map((q, i) => q * md[i]));
        const [vn, vlab, sentence] = r.pick([
          ['t', 'minutes', n => `The table shows how long $${n}$ visitors spent in a museum.`],
          ['d', 'km', n => `The table shows how far $${n}$ employees travel to work.`],
          ['m', 'g', n => `The table shows the masses of $${n}$ apples picked from an orchard.`]]);
        return {
          level: 3, calc: true,
          prompt: `${sentence(n)} ${gtable(vn, vlab, cls, f)} Estimate the mean.`,
          answer: {type: 'number', value: S / n},
          hint: 'Work out each midpoint separately: add the two class limits and halve.',
          solution: [`Midpoints: $${md.map(x => tex.num(x)).join(', ')}$.`,
            `$\\sum fx = ${md.map((x, i) => `${tex.num(x)}\\times${f[i]}`).join(' + ')} = ${tex.num(S)}$`,
            `$\\bar{x} \\approx \\frac{${tex.num(S)}}{${n}} = ${tex.num(S / n)}$`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Spread', layout: 'figure',
        figure: {view: [0, 23, -0.9, 3.6], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'Two classes can have the same average mark, and still be very different. What changes is the spread.',
            do: [{title: 'Median and quartiles'}, {text: 'Same average, different spread', tone: 'accent'}]},
          {say: 'Here are eleven test scores, in order, each one a dot on a number line.',
            do: [{draw: [4, 6, 7, 9, 10, 12, 13, 15, 18, 20, 21].map(x => ({point: [x, 0.5], color: 'blue'}))}]},
          {say: 'To find positions, add one to the number of values, then divide by four. Eleven plus one over four is three. The quartile positions come from this formula.',
            do: [{math: '\\frac{n+1}{4} = \\frac{11+1}{4} = 3', id: 'pos'}]},
          {say: 'The median is the middle value. With eleven scores, that is the sixth: twelve.',
            do: [{draw: [{seg: [[12, 0.5], [12, 1.5]], color: 'yellow'}, {label: [12, 1.7], text: '$\\text{median}$', anchor: 'n', color: 'yellow'}]}, {text: 'Median: the $6$th value, $12$'}]},
          {say: 'Now the lower quartile: the middle of the lower half. That is the third value, seven.',
            do: [{draw: [{seg: [[7, 0.5], [7, 1.5]], color: 'green'}, {label: [7, 1.7], text: '$Q_1$', anchor: 'n', color: 'green'}]}, {text: '$Q_1$: the $3$rd value, $7$'}]},
          {say: 'The upper quartile is the middle of the upper half: the ninth value, eighteen.',
            do: [{draw: [{seg: [[18, 0.5], [18, 1.5]], color: 'green'}, {label: [18, 1.7], text: '$Q_3$', anchor: 'n', color: 'green'}]}, {text: '$Q_3$: the $9$th value, $18$'}]},
          {say: 'The interquartile range is the gap between them: eighteen minus seven, which is eleven.',
            do: [{draw: [{seg: [[7, 2.7], [18, 2.7]], color: 'pink'}, {label: [12.5, 3.1], text: '$\\text{IQR} = 11$', anchor: 'n', color: 'pink'}]}, {math: '\\text{IQR} = Q_3 - Q_1 = 18 - 7 = 11', id: 'iqr'}]},
          {say: 'It measures the spread of the middle half of the data, so one wild value at either end cannot stretch it.',
            do: [{highlight: 'iqr'}]}
        ]
      },
      {
        chapter: 'Frequency lists', layout: 'split',
        figure: {view: [-0.3, 5.3, 0, 6.5], axes: true, grid: true, ticks: [0, 2], items: []},
        beats: [
          {say: 'Often data arrives as a frequency table. This one counts the goals a team scored in fifteen matches.',
            do: [{title: 'Frequency tables'},
              {math: '\\begin{array}{c|ccccc} \\text{goals} & 0 & 1 & 2 & 3 & 4 \\\\ \\hline \\text{matches} & 2 & 4 & 5 & 3 & 1 \\end{array}', id: 'tab'},
              {draw: {bars: {values: [2, 4, 5, 3, 1], labels: ['0', '1', '2', '3', '4'], showValues: true}, color: 'blue'}}]},
          {say: 'On a graphic calculator, type the goals into one list, and the frequencies into another.',
            do: [{text: 'List 1: the goals', tone: 'accent'}, {text: 'List 2: the frequencies', tone: 'accent'}]},
          {say: 'Then choose one-variable statistics, and tell it which list holds the frequencies.',
            do: [{text: 'One-variable statistics: values list and frequency list', tone: 'muted'}]},
          {say: 'Forget the frequency list, and every value counts only once. The mean would come out as two. Wrong.',
            do: [{math: '\\bar{x} = (0+1+2+3+4) \\div 5 = 2', id: 'w', note: 'wrong: no frequencies'}, {strike: 'w'}]},
          {say: 'Weighted properly, the total is twenty seven. Divide by fifteen matches: the mean is one point eight.',
            do: [{clear: 'board'}, {math: '\\sum fx = 0 + 4 + 10 + 9 + 4 = 27', id: 's'}, {math: '\\bar{x} = \\frac{27}{15} = 1.8', id: 'm'}, {box: 'm'}]},
          {say: 'The calculator also gives the quartiles. With fifteen values, they sit at positions four, eight and twelve.',
            do: [{clear: 'board'}, {math: 'n = 15', id: 'n'}, {math: '\\frac{n+1}{4} = 4,\\ 8,\\ 12', id: 'pos'}]},
          {say: 'To find them, count along the frequencies. Two, six, eleven, fourteen, fifteen.',
            do: [{math: '\\text{running total: } 2,\\ 6,\\ 11,\\ 14,\\ 15', id: 'cum'}]},
          {say: 'The fourth value is in the one-goal group. The eighth is two, and the twelfth is three.',
            do: [{math: 'Q_1 = 1,\\quad \\text{median} = 2,\\quad Q_3 = 3', id: 'qs'}]},
          {say: 'So the interquartile range is three minus one: two.',
            do: [{math: '\\text{IQR} = 3 - 1 = 2', id: 'i'}, {box: 'i'}]},
          {say: 'Careful. The middle frequency, five, is not the median. A median is a value, not a count.',
            do: [{text: 'Median is a value, not a frequency', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Grouped data', layout: 'split',
        figure: {view: [-8, 88, -1.5, 12], axes: true, grid: true, ticks: [20, 2], items: []},
        beats: [
          {say: 'Grouped data hides the exact values. We only know how many fall in each class, like these minutes spent online.',
            do: [{title: 'Grouped data'},
              {math: '\\begin{array}{c|cccc} t & 0\\text{--}20 & 20\\text{--}40 & 40\\text{--}60 & 60\\text{--}80 \\\\ \\hline f & 6 & 10 & 8 & 6 \\end{array}', id: 'tab'},
              {draw: [{rect: [[0, 0], 20, 6], color: 'blue', fill: true, label: '$6$'}, {rect: [[20, 0], 20, 10], color: 'blue', fill: true, label: '$10$'},
                {rect: [[40, 0], 20, 8], color: 'blue', fill: true, label: '$8$'}, {rect: [[60, 0], 20, 6], color: 'blue', fill: true, label: '$6$'}]}]},
          {say: 'To estimate, pretend every value sits in the middle of its class. That is the midpoint.',
            do: [{draw: [10, 30, 50, 70].map(x => ({point: [x, 0.7], color: 'yellow'}))}]},
          {say: 'Add the two class limits and halve. Ten, thirty, fifty, seventy.',
            do: [{math: '\\frac{0 + 20}{2} = 10', id: 'm1'}, {math: 'm = 10,\\ 30,\\ 50,\\ 70', id: 'm2'}]},
          {say: 'Enter the midpoints as the values list, and the class frequencies as the frequency list.',
            do: [{text: 'List 1: midpoints', tone: 'accent'}, {text: 'List 2: frequencies', tone: 'accent'}]},
          {say: 'Multiply each midpoint by its frequency and add. Sixty, three hundred, four hundred, four hundred and twenty.',
            do: [{clear: 'board'}, {math: '10\\times6 + 30\\times10 + 50\\times8 + 70\\times6', id: 'a'}, {math: '= 60 + 300 + 400 + 420 = 1180', id: 'b'}]},
          {say: 'Divide by thirty. The estimated mean is about thirty nine point three minutes.',
            do: [{math: '\\bar{x} \\approx \\frac{1180}{30} = 39.3', id: 'c'}, {box: 'c'}]},
          {say: 'Sense check: thirty nine sits inside the range, near the middle, where the tallest bars are.',
            do: [{text: 'Sense check: near the middle bars', tone: 'good'}]},
          {say: 'It is only an estimate, because we never saw the real values inside each class.',
            do: [{text: 'An estimate: real values unknown', tone: 'muted'}]},
          {say: 'Do not enter the upper limit, or the class width. Always the midpoint.',
            do: [{clear: 'board'}, {math: '20 \\le t < 40 \\ \\rightarrow\\ 30', id: 'g', note: 'midpoint, not $40$'}]}
        ]
      },
      {
        chapter: 'Your turn', layout: 'board',
        beats: [
          {say: 'Your turn. Two classes, nought to ten and ten to twenty, with frequencies three and seven. Estimate the mean.',
            do: [{title: 'Your turn'}, {math: '\\begin{array}{c|cc} x & 0\\text{--}10 & 10\\text{--}20 \\\\ \\hline f & 3 & 7 \\end{array}', id: 'q'},
              {try: 'Estimate the mean from the grouped table.', seconds: 8}]},
          {say: 'Midpoints five and fifteen. Five times three is fifteen. Fifteen times seven is one hundred and five.',
            do: [{answer: '$5\\times3 + 15\\times7 = 15 + 105 = 120$'}]},
          {say: 'The total is one hundred and twenty, shared over ten values. The estimated mean is twelve.',
            do: [{math: '\\bar{x} \\approx \\frac{120}{10} = 12', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Exam style', layout: 'board',
        beats: [
          {say: 'Exam style. The goals again, but one frequency is hidden as x. The mean is one point eight. Find x.',
            do: [{clear: 'all'}, {title: 'Find the missing frequency'},
              {math: '\\begin{array}{c|ccccc} \\text{goals} & 0 & 1 & 2 & 3 & 4 \\\\ \\hline f & 2 & 4 & x & 3 & 1 \\end{array}', id: 'tab'}, {text: 'Mean $= 1.8$', tone: 'accent'}]},
          {say: 'The total of value times frequency is seventeen plus two x. The number of matches is ten plus x.',
            do: [{math: '\\sum fx = 17 + 2x', id: 't1'}, {math: '\\sum f = 10 + x', id: 't2'}]},
          {say: 'The mean is the total over the number of matches, and it equals one point eight.',
            do: [{fade: 'tab'}, {math: '\\frac{17 + 2x}{10 + x} = 1.8', id: 'e1'}]},
          {say: 'Multiply both sides by ten plus x. Seventeen plus two x equals eighteen plus one point eight x.',
            do: [{fade: 't1'}, {fade: 't2'}, {math: '17 + 2x = 18 + 1.8x', id: 'e2'}]},
          {say: 'Collect the x terms and the numbers: nought point two x equals one. So x is five.',
            do: [{fade: 'e1'}, {math: '0.2x = 1', id: 'e3'}, {math: 'x = 5', id: 'e4'}, {box: 'e4'}]},
          {say: 'Check: with x equal to five, the table is the one from before, and its mean was twenty seven over fifteen, one point eight. It works.',
            do: [{clear: 'board'}, {text: 'Check: $\\frac{27}{15} = 1.8$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap', layout: 'board',
        beats: [
          {say: 'Quartiles split ordered data into four equal parts. The interquartile range, Q three minus Q one, measures the spread.',
            do: [{clear: 'all'}, {title: 'Recap'}, {math: '\\text{IQR} = Q_3 - Q_1', id: 'r1'}]},
          {say: 'With a frequency table, fill both calculator lists, and count along the running totals to find positions.',
            do: [{text: 'Values list + frequency list', tone: 'accent'}, {math: '\\frac{n+1}{4},\\ \\frac{n+1}{2},\\ \\frac{3(n+1)}{4}', id: 'r2'}]},
          {say: 'For grouped data, use the midpoints, and remember the mean is only an estimate.',
            do: [{math: '\\bar{x} \\approx \\frac{\\sum f \\times \\text{midpoint}}{\\sum f}', id: 'r3'}, {box: 'r3'}]}
        ]
      }
    ]
  }
};
