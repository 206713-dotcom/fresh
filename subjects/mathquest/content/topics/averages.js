// Averages, range and frequency tables (0580 C9.3; 0607 C10.4): mean, median, mode and range for a list of
// values and for a frequency table of single values, and choosing the best average. Grouped data (estimated
// mean, modal class), quartiles and the interquartile range are Extended (E9.3) and belong to later topics.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const sum = a => a.reduce((s, v) => s + v, 0);
const nums = a => a.join(', ');
/** Frequency table as display TeX. */
const ftable = (head, xs, fs) => `\\begin{array}{c|${'c'.repeat(xs.length)}} \\text{${head}} & ${xs.join(' & ')} \\\\ \\hline \\text{Frequency} & ${fs.join(' & ')} \\end{array}`;
/** Bar chart figure for a practice card. */
const barFig = (vals, labels) => ({view: [-0.3, vals.length + 0.3, 0, Math.max(...vals) + 2], axes: true, grid: true, ticks: [0, 2], items: [{bars: {values: vals, labels, showValues: true}, color: 'blue'}]});
/** Frequencies (5 values, total 20, every frequency 1–8) for a frequency-table generator. */
function freqs20(r) {
  for (let i = 0; i < 500; i++) {
    const f = [r.int(1, 7), r.int(2, 8), r.int(2, 8), r.int(1, 7)];
    const last = 20 - sum(f);
    if (last >= 1 && last <= 7) return [...f, last];
  }
  return [3, 5, 6, 4, 2];
}
const FREQ_CONTEXTS = [
  {head: 'Pets', who: 'Twenty students were asked how many pets they have.', name: 'pets'},
  {head: 'Goals', who: 'A hockey team played 20 matches. The table shows the number of goals it scored in each match.', name: 'goals'},
  {head: 'Books', who: 'Twenty people were asked how many books they read last month.', name: 'books'},
  {head: 'Siblings', who: 'Twenty children were asked how many brothers and sisters they have.', name: 'siblings'}
];

export default {
  id: 'averages',
  title: 'Averages, range and frequency tables',
  unit: 'statistics',
  tier: 'core',
  requires: ['fractions'],
  syllabus: {'0580': ['C9.3'], '0607': ['C10.4']},
  summary: 'Find the mean, median, mode and range of a list or a frequency table, and choose the average that suits the data.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Weather reports, football tables and exam results all squeeze a pile of numbers into one. An average is that one number, and knowing which average to use tells you whether a claim like "the typical wage is high" can be trusted.',
    sections: [
      {
        title: 'Three averages and the range',
        body: [
          'The **mode** is the value that appears most often. The **median** is the middle value once the data is in order. The **mean** is the "fair share": the total divided by how many values there are. The **range** is not an average: it measures spread, as the largest value minus the smallest.',
          'For $2, 3, 3, 4, 8$: the mode is $3$ (it appears twice), the median is $3$ (the middle of five ordered values), the mean is $20 \\div 5 = 4$ and the range is $8 - 2 = 6$.'
        ],
        formula: '\\text{mean} = \\dfrac{\\text{total of all the values}}{\\text{number of values}}',
        tip: 'A small range means the values are close together, so the data is consistent. A big range means they are spread out.'
      },
      {
        title: 'Finding the median',
        body: [
          'Always **put the values in order first**. With an odd number of values, the median is the one in the middle. With an even number, there are two middle values, and the median is halfway between them: add them and halve.',
          'For $3, 5, 7, 8, 9, 12$ the middle two are $7$ and $8$, so the median is $(7 + 8) \\div 2 = 7.5$. The median does not have to be one of the values in the list.'
        ],
        tip: 'For $n$ values, the median is in position $\\dfrac{n + 1}{2}$. With $5$ values that is the 3rd; with $6$ values it is $3.5$, halfway between the 3rd and 4th.'
      },
      {
        title: 'Frequency tables',
        body: [
          'A frequency table is shorthand: "$2$ pets, frequency $6$" means six students each had two pets. So the **mode** is the *value* with the highest frequency (not the frequency itself), and the **median** is found by counting along the running total of frequencies.',
          'For the **mean**, each value counts as many times as its frequency. Multiply each value by its frequency, add these up, and divide by the **total frequency** (the number of data values), not by the number of columns.'
        ],
        formula: '\\text{mean} = \\dfrac{\\text{total of (value} \\times \\text{frequency)}}{\\text{total frequency}}',
        tip: 'Add a "value × frequency" row to the table. Its total is the total of all the data.'
      },
      {
        title: 'Choosing an average',
        body: [
          'The **mean** uses every value, so it is the best all-round choice, but one very large or very small value (an **outlier**) drags it towards that value. The **median** ignores how extreme the ends are, so it is better when there is an outlier. The **mode** is the only average for non-numerical data (the most popular colour) and the right choice when you want the most common size or value.',
          'For salaries of $24, 25, 26, 27$ and $98$ thousand, the mean is $40$ thousand, higher than four of the five people earn. The median, $26$ thousand, describes a typical worker much better.'
        ],
        tip: 'When asked to compare two sets of data, compare an average (what is typical) **and** the range (how consistent).'
      }
    ],
    keyFacts: [
      {label: 'Mean', tex: '\\text{mean} = \\dfrac{\\text{total of the values}}{\\text{number of values}}'},
      {label: 'Median (odd number of values)', tex: '\\text{middle value of the ordered list}'},
      {label: 'Median (even number of values)', tex: '\\text{halfway between the two middle values}'},
      {label: 'Mode and range', tex: '\\text{mode} = \\text{most common value},\\quad \\text{range} = \\text{largest} - \\text{smallest}'},
      {label: 'Mean from a frequency table', tex: '\\text{mean} = \\dfrac{\\text{total of (value} \\times \\text{frequency)}}{\\text{total frequency}}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'All four measures from a list',
      level: 1,
      question: 'Here are the numbers of goals a team scored in five matches: $6, 3, 9, 3, 4$. Find the mean, median, mode and range.',
      steps: [
        {text: 'Put the values in order first. The median and the range are both easier to read from an ordered list.', tex: '3, 3, 4, 6, 9'},
        {text: 'Mean: add everything and share by the number of values. There are $5$ values.', tex: '\\text{mean} = \\dfrac{3 + 3 + 4 + 6 + 9}{5} = \\dfrac{25}{5} = 5'},
        {text: 'Median: five values, so the middle one is the 3rd in order.', tex: '\\text{median} = 4'},
        {text: 'Mode: $3$ appears twice and everything else once.', tex: '\\text{mode} = 3'},
        {text: 'Range: largest minus smallest.', tex: '\\text{range} = 9 - 3 = 6'}
      ],
      answer: 'Mean $5$, median $4$, mode $3$, range $6$.'
    },
    {
      title: 'Averages from a frequency table',
      level: 2,
      question: 'Twenty people were asked how many books they read last month. $$\\begin{array}{c|ccccc} \\text{Books} & 1 & 2 & 3 & 4 & 5 \\\\ \\hline \\text{Frequency} & 3 & 6 & 5 & 4 & 2 \\end{array}$$ Find the mode, the median and the mean.',
      steps: [
        {text: 'The mode is the value with the highest frequency. The highest frequency is $6$, which belongs to $2$ books. The answer is the value, not the frequency.', tex: '\\text{mode} = 2'},
        {text: 'There are $20$ values, so the median is halfway between the 10th and 11th. Add up the frequencies as you go: $3$, then $9$, then $14$. Both the 10th and 11th fall in the group with $3$ books.', tex: '\\text{median} = 3'},
        {text: 'For the mean, each value counts as many times as its frequency. Multiply each value by its frequency.', tex: '1 \\times 3 + 2 \\times 6 + 3 \\times 5 + 4 \\times 4 + 5 \\times 2 = 3 + 12 + 15 + 16 + 10 = 56'},
        {text: 'Divide by the total frequency, the number of people (not by $5$, the number of columns).', tex: '\\text{mean} = 56 \\div 20 = 2.8'},
        {text: 'Sense check: $2.8$ lies between the smallest and largest values, just below the middle value of $3$, matching the larger frequencies at $2$ and $3$.'}
      ],
      answer: 'Mode $2$, median $3$, mean $2.8$ books.'
    },
    {
      title: 'Exam-style: combining two means',
      level: 3,
      question: 'In a test, $8$ girls had a mean mark of $15$ and $12$ boys had a mean mark of $20$. Find the mean mark of all $20$ students.',
      steps: [
        {text: 'The mean of $15$ and $20$ would be wrong: there are more boys than girls. Work with totals instead, because totals can be added.', tex: '\\text{total}=\\text{mean} \\times \\text{number of values}'},
        {text: 'Girls\' total mark:', tex: '8 \\times 15 = 120'},
        {text: 'Boys\' total mark:', tex: '12 \\times 20 = 240'},
        {text: 'Add the totals and divide by all $20$ students.', tex: '\\text{mean} = \\dfrac{120 + 240}{20} = \\dfrac{360}{20} = 18'},
        {text: 'Sense check: $18$ is between $15$ and $20$, and closer to $20$ because there are more boys.'}
      ],
      answer: 'The mean mark of all $20$ students is $18$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Median of $7, 2, 9, 4, 5$: the middle number is $9$.',
      right: 'Sort first: $2, 4, 5, 7, 9$. The median is $5$.',
      why: 'The median is the middle of the **ordered** list. $9$ is only in the middle of the list as it was written down, and it is the largest value. Check: a median must have as many values below it as above it.'
    },
    {
      wrong: 'For a table of $0, 1, 2, 3, 4$ pets with frequencies $2, 4, 6, 4, 4$: the mode is $6$, and the mean is $(0 + 1 + 2 + 3 + 4) \\div 5 = 2$.',
      right: 'The mode is $2$ pets (the value with frequency $6$). The mean is $(0 \\times 2 + 1 \\times 4 + 2 \\times 6 + 3 \\times 4 + 4 \\times 4) \\div 20 = 44 \\div 20 = 2.2$.',
      why: 'The frequency says how many times a value occurred; it is not a value. And adding the values $0$ to $4$ once each pretends that every value happened equally often, which ignores the frequencies.'
    },
    {
      wrong: 'Mean of $8$ girls (mean $15$) and $12$ boys (mean $20$): $(15 + 20) \\div 2 = 17.5$.',
      right: '$(8 \\times 15 + 12 \\times 20) \\div 20 = 18$.',
      why: 'Averaging two averages treats both groups as the same size. Test it: if one group had $1$ student and the other $99$, the combined mean would still be nearly the mean of the large group. Always combine the totals.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'Find the mean of $4, 6, 7, 9, 9$.',
      answer: {type: 'number', value: 7},
      hint: 'Add all five values, then share the total between five.',
      solution: ['$4 + 6 + 7 + 9 + 9 = 35$', '$35 \\div 5 = 7$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Find the median of $12, 5, 9, 3, 6$.',
      answer: {type: 'number', value: 6},
      hint: 'Put the numbers in order before you look for the middle.',
      solution: ['In order: $3, 5, 6, 9, 12$', 'The middle (3rd) value is $6$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'The temperatures (in °C) at noon on five days were $14, 3, 8, 21, 10$. Find the range of the temperatures.',
      answer: {type: 'number', value: 18, unit: '°C'},
      hint: 'The range measures spread: the largest value minus the smallest.',
      solution: ['Largest $= 21$, smallest $= 3$.', '$21 - 3 = 18$ °C']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Eight students scored these marks in a quiz: $3, 5, 2, 5, 4, 3, 5, 6$. Write down the mode.',
      answer: {type: 'number', value: 5},
      hint: 'Which mark appears most often? Tally them if it helps.',
      solution: ['$3$ appears twice, $5$ appears three times, and the others once.', 'The mode is $5$.']},
    {id: 'q5', level: 2, calc: false,
      prompt: 'A small firm\'s five employees earn (in thousands of dollars) $24, 25, 26, 27, 98$. Which average gives the fairest picture of a typical wage?',
      answer: {type: 'mcq', choices: ['The median', 'The mean', 'The mode', 'The range'], correct: 0,
        why: {1: 'The mean is $40$ thousand, dragged upwards by the single $98$. Four of the five people earn less than that.',
          2: 'No value appears more than once, so there is no mode.',
          3: 'The range is a measure of spread, not an average.'}},
      hint: 'One value is far bigger than the rest. Which average is not pulled towards it?',
      solution: ['The $98$ is an outlier: it drags the mean up to $40$.', 'The median ($26$ thousand) is the middle value and is not affected by how large the top value is.']},
    {id: 'q6', level: 2, calc: false,
      prompt: 'Find the median of $8, 3, 12, 5, 9, 7$.',
      answer: {type: 'number', value: 7.5},
      hint: 'There are six values, so there are two in the middle.',
      solution: ['In order: $3, 5, 7, 8, 9, 12$', 'The middle two are $7$ and $8$.', '$(7 + 8) \\div 2 = 7.5$']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'A hockey team\'s goals in 20 matches are shown in the table. Find the mean number of goals per match. $$\\begin{array}{c|ccccc} \\text{Goals} & 0 & 1 & 2 & 3 & 4 \\\\ \\hline \\text{Frequency} & 5 & 8 & 4 & 2 & 1 \\end{array}$$',
      answer: {type: 'number', value: 1.3},
      hint: 'Multiply each number of goals by its frequency and add; then divide by the total frequency.',
      solution: ['$0 \\times 5 + 1 \\times 8 + 2 \\times 4 + 3 \\times 2 + 4 \\times 1 = 0 + 8 + 8 + 6 + 4 = 26$', 'Total frequency $= 5 + 8 + 4 + 2 + 1 = 20$', '$26 \\div 20 = 1.3$']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'The shoe sizes of 20 students are: size $5$, frequency $4$; size $6$, frequency $7$; size $7$, frequency $6$; size $8$, frequency $3$. Find the median shoe size. $$\\begin{array}{c|cccc} \\text{Size} & 5 & 6 & 7 & 8 \\\\ \\hline \\text{Frequency} & 4 & 7 & 6 & 3 \\end{array}$$',
      answer: {type: 'number', value: 6},
      hint: 'With 20 values, the median is between the 10th and 11th. Keep a running total of the frequencies.',
      solution: ['Running totals: $4$, then $4 + 7 = 11$, then $17$, then $20$.', 'The 10th and 11th values both lie in the size $6$ group.', 'The median is size $6$.']},
    {id: 'q9', level: 2, calc: false,
      figure: barFig([4, 9, 5, 2], ['0', '1', '2', '3']),
      prompt: 'The bar chart shows the number of brothers and sisters of 20 children: $0$ siblings for $4$ children, $1$ for $9$, $2$ for $5$ and $3$ for $2$. What is the mode?',
      answer: {type: 'mcq', choices: ['$1$', '$9$', '$0$', '$3$'], correct: 0,
        why: {1: '$9$ is the frequency, how many children chose the mode. The mode is the value that goes with the tallest bar.',
          2: '$0$ is the first value on the axis, but it has a short bar.',
          3: '$3$ is the largest value, but the mode is the most common one, not the biggest.'}},
      hint: 'Find the tallest bar, then read the value underneath it.',
      solution: ['The tallest bar has frequency $9$.', 'It belongs to $1$ sibling, so the mode is $1$.']},
    {id: 'q10', level: 3, calc: false,
      prompt: 'The mean of five numbers is $8$. Four of the numbers are $6, 9, 11$ and $7$. Find the fifth number.',
      answer: {type: 'number', value: 7},
      hint: 'Use total $=$ mean $\\times$ number of values to find what all five must add to.',
      solution: ['Total of five numbers $= 5 \\times 8 = 40$', 'The four known numbers add to $6 + 9 + 11 + 7 = 33$', 'Fifth number $= 40 - 33 = 7$']},
    {id: 'q11', level: 3, calc: false,
      prompt: 'Six students had a mean score of $12$ in a quiz. Four other students had a mean score of $7$. Find the mean score of all ten students.',
      answer: {type: 'number', value: 10},
      hint: 'You cannot average two means directly. Find each group\'s total score first.',
      solution: ['First group total $= 6 \\times 12 = 72$', 'Second group total $= 4 \\times 7 = 28$', 'Mean $= (72 + 28) \\div 10 = 100 \\div 10 = 10$']},
    {id: 'q12', level: 3, calc: false,
      prompt: 'The table shows the number of mobile phones in each of some homes. The mean number of phones per home is $1.5$. Find the value of $x$. $$\\begin{array}{c|cccc} \\text{Phones} & 0 & 1 & 2 & 3 \\\\ \\hline \\text{Frequency} & 4 & 7 & x & 3 \\end{array}$$',
      answer: {type: 'number', value: 10},
      hint: 'Write the total of (phones $\\times$ frequency) and the total frequency, both in terms of $x$. Then use total $=$ mean $\\times$ total frequency.',
      solution: ['Total of phones $= 0 \\times 4 + 1 \\times 7 + 2x + 3 \\times 3 = 16 + 2x$', 'Total frequency $= 4 + 7 + x + 3 = 14 + x$', '$16 + 2x = 1.5(14 + x) = 21 + 1.5x$, so $0.5x = 5$ and $x = 10$.', 'Check: $36 \\div 24 = 1.5$ \\checkmark']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'The mean mass of 8 boxes is $12$ kg. A ninth box of mass $21$ kg is added to the pile. Find the mean mass of all $9$ boxes.',
      answer: {type: 'number', value: 13, unit: 'kg'},
      hint: 'Find the total mass of the first 8 boxes, then add the new box.',
      solution: ['Total of 8 boxes $= 8 \\times 12 = 96$ kg', 'Total of 9 boxes $= 96 + 21 = 117$ kg', 'Mean $= 117 \\div 9 = 13$ kg']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Mean of a short list (integer mean)
      id: 'g-mean', level: 1,
      make(r) {
        const n = r.int(4, 6), m = r.int(5, 14);
        let v = [];
        for (let i = 0; i < 400; i++) {
          v = [];
          for (let j = 0; j < n - 1; j++) v.push(r.int(Math.max(1, m - 5), m + 6));
          const last = m * n - sum(v);
          if (last >= 1 && last <= m + 8) { v.push(last); break; }
          v = [m, m, m, m].slice(0, n - 1).concat([m]);
        }
        v = r.shuffle(v);
        const ctx = r.pick([
          `A student read for these numbers of minutes on ${n} evenings:`,
          `The number of text messages Ali received on ${n} days was:`,
          `The scores in ${n} rounds of a quiz game were:`,
          `A baker sold these numbers of loaves on ${n} mornings:`
        ]);
        return {
          level: 1, calc: false,
          prompt: `${ctx} $${nums(v)}$. Work out the mean.`,
          answer: {type: 'number', value: m},
          hint: 'Add all the values, then divide by how many values there are.',
          solution: [`$${v.join(' + ')} = ${m * n}$`, `$${m * n} \\div ${n} = ${m}$`]
        };
      }
    },
    {
      // Range or mode of a list
      id: 'g-range-mode', level: 1,
      make(r) {
        const kind = r.pick(['range', 'mode']);
        const pool = r.shuffle(Array.from({length: 20}, (_, i) => i + 1));
        if (kind === 'range') {
          const v = pool.slice(0, 6).map(x => x + r.int(0, 10));
          const mx = Math.max(...v), mn = Math.min(...v);
          return {
            level: 1, calc: false,
            prompt: `Ruth recorded the number of cars passing her house in six one-hour spells: $${nums(v)}$. Find the range.`,
            answer: {type: 'number', value: mx - mn},
            hint: 'The range is the largest value minus the smallest.',
            solution: [`Largest $= ${mx}$, smallest $= ${mn}$`, `$${mx} - ${mn} = ${mx - mn}$`]
          };
        }
        const [a, b, c, d] = pool;
        const v = r.shuffle([a, a, a, b, b, c, d]);
        return {
          level: 1, calc: false,
          prompt: `The marks of seven students in a spelling test were $${nums(v)}$. Write down the mode.`,
          answer: {type: 'number', value: a},
          hint: 'Which mark appears most often?',
          solution: [`$${a}$ appears three times, $${b}$ twice, and the others once.`, `The mode is $${a}$.`]
        };
      }
    },
    {
      // Median of a list with an odd or even number of values
      id: 'g-median', level: 2,
      make(r) {
        const n = r.pick([5, 7, 6, 8]);
        const v = r.shuffle(Array.from({length: 40}, (_, i) => i + 1)).slice(0, n);
        const s = [...v].sort((p, q) => p - q);
        const odd = n % 2 === 1;
        const mid = odd ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
        const lead = r.pick(['The times, in seconds, of runners in a race were', 'The heights, in cm, of plants in a tray were', 'The points scored by players in a game were', 'Here are some numbers:']);
        return {
          level: 2, calc: false,
          prompt: `${lead} $${nums(v)}$. Find the median.`,
          answer: {type: 'number', value: mid},
          hint: odd ? 'Put the numbers in order, then pick the middle one.' : `Put the numbers in order. With ${n} values there are two in the middle.`,
          solution: [`In order: $${nums(s)}$`,
            odd ? `The middle value (number ${(n + 1) / 2}) is $${mid}$.` : `The middle two are $${s[n / 2 - 1]}$ and $${s[n / 2]}$.`,
            ...(odd ? [] : [`$(${s[n / 2 - 1]} + ${s[n / 2]}) \\div 2 = ${tex.num(mid)}$`])]
        };
      }
    },
    {
      // Mean from a frequency table (total frequency 20)
      id: 'g-freq-mean', level: 2,
      make(r) {
        const c = r.pick(FREQ_CONTEXTS), xs = r.pick([[0, 1, 2, 3, 4], [1, 2, 3, 4, 5]]), f = freqs20(r);
        const S = sum(xs.map((x, i) => x * f[i]));
        return {
          level: 2, calc: false,
          figure: r.chance(0.4) ? barFig(f, xs.map(String)) : undefined,
          prompt: `${c.who} Find the mean number of ${c.name}. $$${ftable(c.head, xs, f)}$$`,
          answer: {type: 'number', value: S / 20},
          hint: 'Multiply each value by its frequency and add these up. Then divide by the total frequency, not by 5.',
          solution: [`$${xs.map((x, i) => `${x} \\times ${f[i]}`).join(' + ')} = ${xs.map((x, i) => x * f[i]).join(' + ')} = ${S}$`, `Total frequency $= ${f.join(' + ')} = 20$`, `Mean $= ${S} \\div 20 = ${tex.num(S / 20)}$`]
        };
      }
    },
    {
      // Median or mode from a frequency table (total frequency 20)
      id: 'g-freq-md', level: 2,
      make(r) {
        const c = r.pick(FREQ_CONTEXTS), xs = r.pick([[0, 1, 2, 3, 4], [1, 2, 3, 4, 5]]);
        let f = freqs20(r);
        for (let i = 0; i < 200 && f.filter(q => q === Math.max(...f)).length > 1; i++) f = freqs20(r);
        const kind = f.filter(q => q === Math.max(...f)).length > 1 ? 'median' : r.pick(['median', 'mode']);
        const table = `$$${ftable(c.head, xs, f)}$$`;
        if (kind === 'mode') {
          const i = f.indexOf(Math.max(...f));
          return {
            level: 2, calc: false,
            prompt: `${c.who} Write down the mode. ${table}`,
            answer: {type: 'number', value: xs[i]},
            hint: 'Find the highest frequency, then read off the value that goes with it.',
            solution: [`The highest frequency is $${f[i]}$.`, `It belongs to the value $${xs[i]}$, so the mode is $${xs[i]}$ (the value, not the frequency).`]
          };
        }
        const run = f.map((_, i) => sum(f.slice(0, i + 1)));
        const idx = run.findIndex(t => t >= 10), idx2 = run.findIndex(t => t >= 11);
        const med = (xs[idx] + xs[idx2]) / 2;
        return {
          level: 2, calc: false,
          prompt: `${c.who} Find the median. ${table}`,
          answer: {type: 'number', value: med},
          hint: 'There are 20 values, so the median is halfway between the 10th and 11th. Keep a running total of the frequencies.',
          solution: [`Running totals of frequency: $${run.join(', ')}$.`,
            idx === idx2 ? `The 10th and 11th values both lie in the group with value $${xs[idx]}$.` : `The 10th value is $${xs[idx]}$ and the 11th is $${xs[idx2]}$.`,
            `Median $= ${tex.num(med)}$`]
        };
      }
    },
    {
      // Missing value from a mean
      id: 'g-missing', level: 3,
      make(r) {
        const n = r.int(4, 6), m = r.int(6, 15);
        let v = [], x = m;
        for (let i = 0; i < 400; i++) {
          v = [];
          for (let j = 0; j < n - 1; j++) v.push(r.int(m - 5, m + 6));
          x = m * n - sum(v);
          if (x >= 1 && x <= m + 10 && x !== m) break;
          v = []; x = m;
        }
        if (!v.length) { v = Array.from({length: n - 1}, () => m - 1); x = m + n - 1; }
        v = r.shuffle(v);
        const T = m * n, K = sum(v);
        const prompt = r.chance(0.5)
          ? `The mean of ${n} numbers is $${m}$. ${n - 1} of the numbers are $${nums(v)}$. Find the other number.`
          : `Mia\'s mean mark after ${n} tests is $${m}$. Her marks in the first ${n - 1} tests were $${nums(v)}$. What was her mark in the last test?`;
        return {
          level: 3, calc: false, prompt,
          answer: {type: 'number', value: x},
          hint: 'Use total = mean × number of values to find what all the values must add to.',
          solution: [`Total of all ${n} values $= ${n} \\times ${m} = ${T}$`, `Known values add to $${v.join(' + ')} = ${K}$`, `Missing value $= ${T} - ${K} = ${x}$`]
        };
      }
    },
    {
      // Combining the means of two groups
      id: 'g-combine', level: 3,
      make(r) {
        let a = 6, b = 4, p = 12, q = 7;
        for (let i = 0; i < 400; i++) {
          a = r.int(3, 9); b = r.int(2, 8); p = r.int(5, 20); q = r.int(5, 20);
          if (p !== q && (a * p + b * q) % (a + b) === 0) break;
          a = 6; b = 4; p = 12; q = 7;
        }
        const ans = (a * p + b * q) / (a + b);
        const [g1, g2] = r.pick([['girls', 'boys'], ['students in class A', 'students in class B'], ['men', 'women']]);
        return {
          level: 3, calc: false,
          prompt: `In a test, ${a} ${g1} had a mean mark of $${p}$ and ${b} ${g2} had a mean mark of $${q}$. Find the mean mark of all ${a + b} people.`,
          answer: {type: 'number', value: ans},
          hint: 'You cannot just average the two means. Find the total mark of each group first.',
          solution: [`First group total $= ${a} \\times ${p} = ${a * p}$`, `Second group total $= ${b} \\times ${q} = ${b * q}$`, `Mean $= (${a * p} + ${b * q}) \\div ${a + b} = ${a * p + b * q} \\div ${a + b} = ${ans}$`]
        };
      }
    },
    {
      // Mean after one more value is added
      id: 'g-extra', level: 3,
      make(r) {
        const n = r.int(4, 9), m = r.int(6, 15);
        let d = r.nonzero(-3, 3), v = m * n + 0, m2 = m + d;
        v = m2 * (n + 1) - m * n;
        if (v < 1) { d = Math.abs(d); m2 = m + d; v = m2 * (n + 1) - m * n; }
        return {
          level: 3, calc: false,
          prompt: `The mean mass of ${n} parcels is $${m}$ kg. A further parcel of mass $${v}$ kg is added. Find the mean mass of all ${n + 1} parcels.`,
          answer: {type: 'number', value: m + d, unit: 'kg'},
          hint: 'Find the total mass of the first parcels, add the new one, then divide by the new number of parcels.',
          solution: [`Total of the first ${n} parcels $= ${n} \\times ${m} = ${n * m}$ kg`, `New total $= ${n * m} + ${v} = ${n * m + v}$ kg`, `New mean $= ${n * m + v} \\div ${n + 1} = ${m + d}$ kg`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'One number for the group',
        layout: 'figure',
        figure: {view: [0, 10, -0.8, 2.4], axes: 'x', ticks: 1},
        beats: [
          {say: 'Five students said how many books they read last month. Each dot is one answer.',
            do: [{title: 'Describing data with one number'},
              {draw: [{point: [2, 0.4], id: 'a', color: 'blue'}, {point: [3, 0.4], id: 'b', color: 'blue'}, {point: [3, 1.0], id: 'c', color: 'blue'}, {point: [4, 0.4], id: 'd', color: 'blue'}, {point: [8, 0.4], id: 'e', color: 'blue'}]}]},
          {say: 'One number that stands for the whole group is called an average. There are three kinds.',
            do: [{text: 'An average: one number for the whole group'}]},
          {say: 'The mode, the median and the mean. Each answers a slightly different question about the same dots.',
            do: [{text: 'Mode, median, mean', tone: 'accent'}]},
          {say: 'We will also meet the range, which is not an average at all. It tells us how spread out the dots are.',
            do: [{text: 'Range: how spread out', tone: 'muted'}]}
        ]
      },
      {
        chapter: 'Mode, median, range',
        layout: 'split',
        figure: {view: [0, 10, -0.8, 2.4], axes: 'x', ticks: 1},
        beats: [
          {say: 'The mode is the most common value. Three appears twice, more than any other, so the mode is three.',
            do: [{title: 'Mode, median and range'},
              {draw: [{point: [2, 0.4], id: 'a', color: 'blue'}, {point: [3, 0.4], id: 'b', color: 'blue'}, {point: [3, 1.0], id: 'c', color: 'blue'}, {point: [4, 0.4], id: 'd', color: 'blue'}, {point: [8, 0.4], id: 'e', color: 'blue'}]},
              {highlight: 'b'}, {math: '\\text{mode} = 3', id: 'mode'}]},
          {say: 'The median is the middle value, once the data is in order. Two, three, three, four, eight. The middle one is three.',
            do: [{math: '2,\\ 3,\\ \\mathbf{3},\\ 4,\\ 8', id: 'ord'}, {math: '\\text{median} = 3', id: 'med'}, {box: 'med'}]},
          {say: 'Add a sixth student, who read nine. Now there are two middle values, three and four. The median goes halfway between them.',
            do: [{draw: {point: [9, 0.4], id: 'f', color: 'yellow'}}, {math: '2,\\ 3,\\ \\mathbf{3},\\ \\mathbf{4},\\ 8,\\ 9', id: 'ord2'}, {math: '\\text{median} = 3.5', id: 'med2'}]},
          {say: 'The range is the biggest value minus the smallest. Nine minus two is seven. It tells you how spread out the data is.',
            do: [{draw: [{seg: [[2, -0.45], [9, -0.45]], id: 'rg', color: 'pink', label: '$7$', anchor: 'n'}, {seg: [[2, -0.3], [2, -0.6]], color: 'pink'}, {seg: [[9, -0.3], [9, -0.6]], color: 'pink'}]}, {math: '\\text{range} = 9 - 2 = 7', id: 'rng'}]}
        ]
      },
      {
        chapter: 'The mean',
        layout: 'split',
        figure: {view: [0, 10, -0.8, 2.4], axes: 'x', ticks: 1},
        beats: [
          {say: 'The mean is the fair share. If everyone read the same number of books, how many would that be?',
            do: [{title: 'The mean'},
              {draw: [{point: [2, 0.4], id: 'a', color: 'blue'}, {point: [3, 0.4], id: 'b', color: 'blue'}, {point: [3, 1.0], id: 'c', color: 'blue'}, {point: [4, 0.4], id: 'd', color: 'blue'}, {point: [8, 0.4], id: 'e', color: 'blue'}]}]},
          {say: 'Add up all the values, then share the total between the five students.',
            do: [{math: '2 + 3 + 3 + 4 + 8 = 20', id: 'tot'}, {math: '\\text{mean} = 20 \\div 5', id: 'dv'}]},
          {say: 'The fair share is four books each. That is the mean.',
            do: [{math: '= 4', id: 'ans'}, {box: 'ans'}, {draw: {point: [4, 1.7], id: 'm', color: 'yellow', label: '$\\text{mean}$', anchor: 'n'}}]},
          {say: 'Now suppose the eight was really twenty eight. The median is still three, but the mean leaps up to eight.',
            do: [{clear: 'board'},  {math: '2,\\ 3,\\ 3,\\ 4,\\ \\cpink{28}', id: 'o1'}, {math: '\\text{median} = 3', id: 'o2'}, {math: '\\text{mean} = 40 \\div 5 = 8', id: 'o3'}]},
          {say: 'One extreme value drags the mean. So when data has an outlier, the median is the fairer average.',
            do: [{animate: {id: 'e', to: {point: [9.7, 0.4]}, dur: 1}}, {draw: {label: [9.1, 1.0], text: '$28$ (off the scale)'}}, {animate: {id: 'm', to: {point: [8, 1.7]}, dur: 1.5}}, {text: 'Outlier? Use the median.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Frequency tables',
        layout: 'split',
        figure: {view: [-0.3, 5.3, 0, 8.5], axes: true, grid: true, ticks: [0, 2]},
        beats: [
          {say: 'Twenty students were asked how many pets they have. A bar shows the frequency: how many students gave each answer.',
            do: [{title: 'Frequency tables'}, {draw: {bars: {values: [2, 4, 6, 4, 4], labels: ['0', '1', '2', '3', '4'], showValues: true}, id: 'bars', color: 'blue'}}, {math: '\\begin{array}{c|ccccc} \\text{Pets} & 0 & 1 & 2 & 3 & 4 \\\\ \\hline \\text{Frequency} & 2 & 4 & 6 & 4 & 4 \\end{array}', id: 'tab'}]},
          {say: 'The mode is the value with the tallest bar: two pets. Careful: the mode is the two, not the six.',
            do: [{clear: 'board'}, {math: '\\text{mode} = 2', id: 'mo', note: 'the value, not the frequency'}, {box: 'mo'}]},
          {say: 'For the median, count along the twenty values. The totals run two, six, twelve, so the tenth and eleventh are both two pets.',
            do: [{math: '2,\\ 6,\\ 12,\\ \\ldots', id: 'run', note: 'running total'}, {math: '\\text{median} = 2', id: 'me'}]},
          {say: 'For the mean, multiply each value by its frequency, then add.',
            do: [{clear: 'board'}, {math: '0\\!\\times\\!2 + 1\\!\\times\\!4 + 2\\!\\times\\!6 + 3\\!\\times\\!4 + 4\\!\\times\\!4', id: 'p'}, {math: '= 0 + 4 + 12 + 12 + 16 = 44', id: 's'}]},
          {say: 'Forty four, shared between twenty students, is two point two pets each.',
            do: [{math: '44 \\div 20 = 2.2', id: 'mn'}, {box: 'mn'}]},
          {say: 'The tempting slip is to add zero to four and divide by five. That ignores the frequencies, and gives two.',
            do: [{clear: 'board'}, {math: '(0+1+2+3+4) \\div 5 = 2', id: 'w', note: 'wrong: ignores frequencies'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'A common slip',
        layout: 'board',
        beats: [
          {say: 'Here is another slip. Find the median of seven, two, nine, four, five. The middle number as written is nine.',
            do: [{title: 'Sort before you pick the middle'}, {math: '7,\\ 2,\\ \\mathbf{9},\\ 4,\\ 5', id: 'w', note: 'wrong: not in order'}, {strike: 'w'}]},
          {say: 'Put them in order first: two, four, five, seven, nine. Now the middle is five.',
            do: [{math: '2,\\ 4,\\ \\mathbf{5},\\ 7,\\ 9', id: 'r'}, {math: '\\text{median} = 5', id: 'ans'}, {box: 'ans'}]},
          {say: 'A quick test: two numbers sit below five, and two sit above it. That is what a median must do.',
            do: [{text: 'A median has as many values below it as above it.', tone: 'good'}]},
          {say: 'Your turn. Find the median of nine, three, seven, five, eleven, three. Remember to sort first.',
            do: [{clear: 'board'}, {math: '9,\\ 3,\\ 7,\\ 5,\\ 11,\\ 3', id: 'q'}, {try: 'Find the median of $9, 3, 7, 5, 11, 3$.', seconds: 8}]},
          {say: 'In order: three, three, five, seven, nine, eleven. Six values, so halfway between five and seven: six.',
            do: [{answer: '$3, 3, 5, 7, 9, 11$: median $= (5 + 7) \\div 2 = 6$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. Maya scored three, seven and eight in three quizzes. After a fourth quiz her mean is six. What did she score?',
            do: [{clear: 'board'}, {title: 'Finding a missing value'}, {text: 'Scores $3, 7, 8$ and one more. The mean of all four is $6$.'}]},
          {say: 'Work with totals. Four quizzes with a mean of six means the total must be twenty four.',
            do: [{math: '\\text{total} = 4 \\times 6 = 24', id: 't'}]},
          {say: 'The first three scores add up to eighteen.',
            do: [{math: '3 + 7 + 8 = 18', id: 'k'}]},
          {say: 'So the fourth score is twenty four minus eighteen: six.',
            do: [{math: '24 - 18 = 6', id: 'a'}, {box: 'a'}]},
          {say: 'Check it. Three, seven, eight and six add to twenty four, and twenty four divided by four is six.',
            do: [{math: '(3 + 7 + 8 + 6) \\div 4 = 24 \\div 4 = 6 \\quad\\checkmark', id: 'c'}]}
        ]
      },
      {
        chapter: 'Which average?',
        layout: 'board',
        beats: [
          {say: 'Which average should you use? The mean uses every value, so it is the best all round choice. But one extreme value drags it.',
            do: [{clear: 'board'}, {title: 'Choosing an average'}, {text: '**Mean**: uses every value, but is pulled by outliers.'}]},
          {say: 'The median is safer when there is an outlier, like one huge salary in a small firm.',
            do: [{text: '**Median**: not affected by extreme values.'}]},
          {say: 'The mode is the only average that works for things that are not numbers, like the most popular colour.',
            do: [{text: '**Mode**: the most common value or category.'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Mode: the most common value. Median: the middle of the ordered list. Mean: the total shared out. Range: biggest minus smallest.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['Mode: the most common value', 'Median: middle of the ordered list', 'Mean: total divided by the number of values', 'Range: largest minus smallest']}]},
          {say: 'With a frequency table, multiply each value by its frequency, and divide by the total frequency. Outliers? Choose the median.',
            do: [{text: 'Frequency table: total of value $\\times$ frequency, divided by total frequency.', tone: 'good'}]},
          {say: 'Compare data with an average and the range: one says what is typical, the other says how spread out it is. Now try the practice questions.',
            do: [{text: 'Average = typical. Range = spread.', tone: 'accent'}]}
        ]
      }
    ]
  }
};
