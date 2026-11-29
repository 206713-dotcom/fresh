// Data collection and statistical charts (0580 C9.1, C9.2, C9.4; 0607 C10.1, C10.2, C10.3, C10.6): classifying data
// (categorical, discrete, continuous), tally and two-way tables, bar charts (dual and composite), pictograms, pie
// charts and ordered stem-and-leaf diagrams with a key. Averages are in `averages`; histograms and cumulative
// frequency (Extended) are in their own topics.
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const rad = d => (d * Math.PI) / 180;
const r3 = x => Math.round(x * 1000) / 1000;
const DEG = '^\\circ';

/** Polygon for a pie sector from clockwise angle a0 to a1 (degrees, measured from 12 o'clock). */
function wedge(a0, a1, R = 2) {
  const pts = [[0, 0]], n = Math.max(2, Math.ceil((a1 - a0) / 5));
  for (let i = 0; i <= n; i++) {
    const a = rad(90 - (a0 + ((a1 - a0) * i) / n));
    pts.push([r3(R * Math.cos(a)), r3(R * Math.sin(a))]);
  }
  return pts;
}
/** Label anchor so that text sits outside the pie, in the direction of the sector's middle. */
function outAnchor(mid) {
  const dx = Math.sin(rad(mid)), dy = Math.cos(rad(mid));
  return (dy > 0.38 ? 'n' : dy < -0.38 ? 's' : '') + (dx > 0.38 ? 'e' : dx < -0.38 ? 'w' : '') || 'e';
}
/** Pie items: sectors [{name, deg, color, id?}] starting at the top; angle shown inside, name outside. */
function pieItems(sectors, R = 2, showAngles = true) {
  let a = 0;
  const items = [];
  sectors.forEach(s => {
    const mid = a + s.deg / 2;
    items.push({poly: wedge(a, a + s.deg, R), color: s.color, fill: true, id: s.id, ...(showAngles && s.show !== false ? {label: `$\\Large${s.deg}${DEG}$`} : {})});
    items.push({label: [r3((R + 0.28) * Math.sin(rad(mid))), r3((R + 0.28) * Math.cos(rad(mid)))], text: s.name, anchor: outAnchor(mid)});
    a += s.deg;
  });
  return items;
}
/** Bar chart figure for a practice card: gridlines every 5, no values printed. */
function barFig(values, labels) {
  const top = Math.ceil((Math.max(...values) + 5) / 5) * 5;
  return {view: [0, values.length, 0, top], axes: true, grid: true, ticks: [0, 5], items: [{bars: {values, labels}, color: 'blue'}]};
}
/** Stem-and-leaf diagram as display TeX (leaves sorted, every stem from the smallest to the largest). */
function stemTex(vals) {
  const s = [...vals].sort((a, b) => a - b), lo = Math.floor(s[0] / 10), hi = Math.floor(s[s.length - 1] / 10), rows = [];
  for (let t = lo; t <= hi; t++) rows.push(`${t} & ${s.filter(v => Math.floor(v / 10) === t).map(v => v % 10).join('\\ ')}`);
  return `$$\\begin{array}{c|l} \\text{Stem} & \\text{Leaf} \\\\ \\hline ${rows.join(' \\\\ ')} \\end{array}$$`;
}
const keyOf = (t, u, unit = '') => `Key: $${t} \\mid ${u}$ means $${10 * t + u}$${unit}.`;
/** Two-way table as TeX; the cell value null shows as a. */
function twoWay(rows, cols, data) {
  const cell = v => (v === null ? 'a' : tex.num(v));
  return `$$\\begin{array}{c|${'c'.repeat(cols.length)}} & ${cols.map(c => `\\text{${c}}`).join(' & ')} \\\\ \\hline ${rows.map((n, i) => `\\text{${n}} & ${data[i].map(cell).join(' & ')}`).join(' \\\\ ')} \\end{array}$$`;
}
const median = s => (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2);
const TOTALS = [20, 24, 30, 36, 40, 45, 60, 72, 90, 120];   // factors of 360, so every angle is a whole number

export default {
  id: 'charts',
  title: 'Data collection and statistical charts',
  unit: 'statistics',
  tier: 'core',
  requires: ['averages'],
  syllabus: {'0580': ['C9.1', 'C9.2', 'C9.4'], '0607': ['C10.1', 'C10.2', 'C10.3', 'C10.6']},
  summary: 'Classify data and interpret bar charts, pie charts, pictograms and stem-and-leaf diagrams.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Newspapers, school councils and shops all turn piles of survey answers into pictures that people can read in seconds. Choosing the right chart, and reading it carefully, is a skill that Cambridge tests every year.',
    sections: [
      {
        title: 'What kind of data is it?',
        body: [
          '**Categorical** data are labels or words: favourite sport, colour of car, way of travelling to school. **Numerical** data are numbers, and come in two kinds. **Discrete** data are counted, so only separate values are possible (the number of goals, shoe sizes). **Continuous** data are measured and can take any value in a range (height, mass, time).',
          'To collect data, make a **tally table**: one mark per answer, bundled in fives, then count them to get the **frequency**. A **two-way table** sorts the same people by two things at once (say boys and girls against how they travel), and every row and column adds up to a total.'
        ],
        tip: 'Ask "counted or measured?". Counting gives discrete data; measuring gives continuous data.'
      },
      {
        title: 'Bar charts and pictograms',
        body: [
          'In a **bar chart** the height of each bar is its frequency. Bars have equal widths and gaps between them, because the categories are separate. Read the scale before you read any bar: gridlines might go up in ones, twos or fives.',
          'A **dual bar chart** puts two bars side by side for each category so two groups can be compared. A **composite** (stacked) bar chart piles the groups on top of each other, so the top group\'s value is the difference between the top of the whole bar and the top of the lower part.',
          'A **pictogram** uses symbols, and its **key** says what one whole symbol stands for. Half a symbol stands for half that amount. Without a key a pictogram means nothing.'
        ]
      },
      {
        title: 'Pie charts',
        body: [
          'A pie chart shows how a whole is shared out. The whole circle is $360^\\circ$ and stands for the whole total, so each sector is the same fraction of the circle as the category is of the data. That is why $\\dfrac{\\text{frequency}}{\\text{total}} \\times 360^\\circ$ gives the angle.',
          'Working backwards is just as common. A sector of $90^\\circ$ is $\\tfrac{90}{360} = \\tfrac14$ of the circle, so it stands for a quarter of the total. If you know how many people one sector represents, divide to find the whole, then find any other sector. The angles of all the sectors must add up to $360^\\circ$: use that as a check.'
        ],
        formula: '\\text{angle} = \\dfrac{\\text{frequency}}{\\text{total}} \\times 360^\\circ',
        tip: 'Find the fraction of the circle first. It often simplifies to something friendly like a quarter or a fifth.'
      },
      {
        title: 'Stem-and-leaf diagrams',
        body: [
          'A **stem-and-leaf diagram** shows every value and the shape of the data at the same time. For two-digit numbers the tens are the **stem** and the units are the **leaves**. Write every leaf next to its stem, then **put each row in order** from smallest to largest.',
          'Always add a **key**, such as $3 \\mid 4$ means $34$. Without it, $3 \\mid 4$ might mean $3.4$. Because the data are in order you can read off the smallest and largest values (to find the range) and count along to the middle value (the median).'
        ],
        tip: 'Count the leaves to check you have not lost any: the total must equal the number of data values.'
      }
    ],
    keyFacts: [
      {label: 'Pie chart angle', tex: '\\text{angle} = \\dfrac{\\text{frequency}}{\\text{total}} \\times 360^\\circ'},
      {label: 'Frequency from a pie chart angle', tex: '\\text{frequency} = \\dfrac{\\text{angle}}{360^\\circ} \\times \\text{total}'},
      {label: 'Pictogram', tex: '\\text{amount} = \\text{number of symbols} \\times \\text{value of one symbol}'},
      {label: 'Range', tex: '\\text{range} = \\text{largest value} - \\text{smallest value}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Drawing a pie chart', level: 1,
      question: '36 pupils were asked how they travel to school: 9 walk, 12 take the bus, 10 come by car and 5 cycle. Find the angle of each sector of a pie chart.',
      steps: [
        {text: 'Each sector is the same fraction of the circle as the category is of the pupils. So the angle is frequency over total, times $360^\\circ$.', tex: '\\text{angle} = \\dfrac{\\text{frequency}}{36} \\times 360^\\circ'},
        {text: '$360 \\div 36 = 10$, so every pupil is worth $10^\\circ$. That makes each calculation quick.', tex: '\\text{one pupil} = 360 \\div 36 = 10^\\circ'},
        {text: 'Multiply each frequency by $10$.', tex: '\\text{Walk } 9 \\times 10 = 90^\\circ, \\quad \\text{Bus } 12 \\times 10 = 120^\\circ'},
        {text: 'Same method for the other two categories: frequency times $10$.', tex: '\\text{Car } 10 \\times 10 = 100^\\circ, \\quad \\text{Cycle } 5 \\times 10 = 50^\\circ'},
        {text: 'Check: the angles must make a full turn.', tex: '90 + 120 + 100 + 50 = 360 \\checkmark'}
      ],
      answer: 'Walk $90^\\circ$, bus $120^\\circ$, car $100^\\circ$, cycle $50^\\circ$.'
    },
    {
      title: 'Reading a stem-and-leaf diagram', level: 2,
      question: 'The marks of 12 pupils in a test are 12, 25, 19, 31, 22, 25, 38, 14, 25, 29, 33, 17. Show them in an ordered stem-and-leaf diagram with a key, then find the median and the range.',
      steps: [
        {text: 'The tens digit is the stem and the units digit is the leaf. Write the leaves next to their stem, in order, so the middle value will be easy to find.', tex: '\\begin{array}{c|l} 1 & 2\\ 4\\ 7\\ 9 \\\\ 2 & 2\\ 5\\ 5\\ 5\\ 9 \\\\ 3 & 1\\ 3\\ 8 \\end{array}'},
        {text: 'A key tells the reader how to decode the diagram. Count the leaves: $4 + 5 + 3 = 12$, so none are missing.', tex: '\\text{Key: } 2 \\mid 5 \\text{ means } 25'},
        {text: 'There are $12$ values, an even number, so the median is halfway between the $6$th and $7$th values. Count along the ordered leaves: the $6$th and $7$th are both $25$.', tex: '\\text{median} = \\dfrac{25 + 25}{2} = 25'},
        {text: 'The range is the biggest value minus the smallest. The smallest is $12$ (first leaf) and the largest is $38$ (last leaf).', tex: '\\text{range} = 38 - 12 = 26'}
      ],
      answer: 'Median $25$, range $26$.'
    },
    {
      title: 'Working back from a pie chart', level: 3,
      question: 'A pie chart shows the favourite sport of some pupils. The basketball sector is $54^\\circ$ and represents 15 pupils. The tennis sector is $126^\\circ$. How many pupils took part in the survey, and how many chose tennis?',
      steps: [
        {text: 'The $54^\\circ$ sector is a fraction of the whole circle. Write it as a fraction and simplify: it makes the next step easy.', tex: '\\dfrac{54}{360} = \\dfrac{3}{20}'},
        {text: 'So $15$ pupils is $\\tfrac{3}{20}$ of the total. Divide by $3$ to find $\\tfrac{1}{20}$ of the total, then multiply by $20$ for the whole.', tex: '15 \\div 3 = 5, \\quad 5 \\times 20 = 100'},
        {text: 'Now use the tennis angle. The tennis sector is $126^\\circ$ out of $360^\\circ$, so take that fraction of the total.', tex: '\\dfrac{126}{360} \\times 100 = 35'},
        {text: 'Sense check: $126^\\circ$ is more than a quarter of the circle ($90^\\circ$) and less than a half ($180^\\circ$), and $35$ is between a quarter and a half of $100$.'}
      ],
      answer: '$100$ pupils took part; $35$ chose tennis.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '9 pupils out of 36, so the sector is $9^\\circ$.',
      right: '$\\dfrac{9}{36} \\times 360^\\circ = 90^\\circ$',
      why: 'The frequency is not an angle. You must find the fraction of the whole, $\\tfrac{9}{36} = \\tfrac14$, and take that fraction of $360^\\circ$. Check: all the angles must add up to $360^\\circ$, and a sector of $9^\\circ$ would be a sliver.'
    },
    {
      wrong: 'Leaves written in the order the data arrived: $2 \\mid 5\\ 2\\ 9\\ 5\\ 5$, with no key.',
      right: '$2 \\mid 2\\ 5\\ 5\\ 5\\ 9$, with the key $2 \\mid 5$ means $25$.',
      why: 'Unordered leaves make the median very hard to find, and without a key nobody knows if $2 \\mid 5$ is $25$ or $2.5$. Cambridge expects an ordered diagram with a key.'
    },
    {
      wrong: 'A pictogram row shows 3 whole symbols and half a symbol, so the total is $3.5$.',
      right: 'If one symbol stands for $8$ books, the total is $3.5 \\times 8 = 28$ books.',
      why: 'Counting symbols is not the same as counting items. Read the key first: each symbol is worth many items, and half a symbol is worth half as many. The same applies to the scale on a bar chart: gridlines may go up in twos or fives, not ones.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'Which of these is **continuous** data?',
      answer: {type: 'mcq', choices: ['The time taken to run 100 m', 'The number of runners in a race', 'The colour of each runner\'s shirt', 'The shoe size of each runner'], correct: 0,
        why: {1: 'You count runners, so this is discrete: you cannot have $12.5$ runners.',
          2: 'Colours are words, not numbers. This is categorical data.',
          3: 'Shoe sizes are separate values ($7$, $7\\tfrac12$, $8$), so they are discrete, even though they are numbers.'}},
      hint: 'Continuous data are measured and can take any value in a range, such as $12.34$ seconds.',
      solution: ['Time is measured, and can be any value in a range, such as $12.34$ s.', 'So the time taken is continuous.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'In a pictogram, one whole symbol stands for $8$ books. One row shows $3$ whole symbols and one half symbol. How many books does the row represent?',
      answer: {type: 'number', value: 28},
      hint: 'Work out what a half symbol is worth, then add it to the value of the whole symbols.',
      solution: ['$3$ whole symbols: $3 \\times 8 = 24$ books', 'Half a symbol: $8 \\div 2 = 4$ books', '$24 + 4 = 28$ books']},
    {id: 'q3', level: 1, calc: false,
      prompt: '$60$ pupils were asked to choose a pizza topping and $15$ chose mushroom. Find the angle of the mushroom sector on a pie chart.',
      answer: {type: 'number', value: 90, unit: '°'},
      hint: 'Write 15 out of 60 as a fraction of the whole, then take that fraction of the full circle.',
      solution: ['$\\dfrac{15}{60} \\times 360 = \\dfrac14 \\times 360$', '$= 90^\\circ$']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'The bar chart shows how many students chose each sport as their favourite. How many more students chose Swimming than Rugby?',
      figure: barFig([15, 35, 20, 10], ['Tennis', 'Swimming', 'Football', 'Rugby']),
      answer: {type: 'number', value: 25},
      hint: 'Check the scale: each gridline goes up in fives. Read the top of both bars, then find the difference.',
      solution: ['Swimming: $35$ students. Rugby: $10$ students.', '$35 - 10 = 25$ more students.']},
    {id: 'q5', level: 1, calc: false,
      prompt: `The stem-and-leaf diagram shows the heights, in cm, of $10$ plants. ${stemTex([12, 15, 18, 20, 23, 23, 27, 31, 36, 44])} ${keyOf(2, 3, ' cm')} How many plants are taller than $25$ cm?`,
      answer: {type: 'number', value: 4},
      hint: 'Rows 3 and 4 are all over 30. For the row with stem 2, decode each leaf with the key first.',
      solution: ['Stem $2$: $27$ is above $25$ ($20$ and $23$ are not), so $1$ plant.', 'Stem $3$: $31$ and $36$, so $2$ plants. Stem $4$: $44$, so $1$ plant.', '$1 + 2 + 1 = 4$ plants.']},

    {id: 'q6', level: 2, calc: false,
      prompt: 'A pie chart shows how a group of people travel to work. The sector for train is $72^\\circ$ and represents $18$ people. How many people are in the group?',
      answer: {type: 'number', value: 90},
      hint: 'Write $72^\\circ$ as a fraction of $360^\\circ$ and simplify. Then 18 people is that fraction of the whole group.',
      solution: ['$\\dfrac{72}{360} = \\dfrac15$', '$18$ people is $\\tfrac15$ of the group, so the group is $18 \\times 5 = 90$ people.']},
    {id: 'q7', level: 2, calc: true,
      prompt: 'In a survey of $45$ customers, $12$ ordered tea. Find the angle for tea on a pie chart.',
      answer: {type: 'number', value: 96, unit: '°'},
      hint: 'Divide the frequency by the total, then multiply by $360$. Cancel the fraction first if you can.',
      solution: ['$\\dfrac{12}{45} \\times 360$', '$= \\dfrac{12 \\times 360}{45} = \\dfrac{4320}{45}$', '$= 96^\\circ$']},
    {id: 'q8', level: 2, calc: false,
      prompt: `The ordered stem-and-leaf diagram shows the times, in seconds, taken by $10$ pupils to solve a puzzle. ${stemTex([13, 16, 18, 20, 24, 25, 27, 29, 31, 35])} ${keyOf(2, 4, ' seconds')} Find the median time.`,
      answer: {type: 'number', value: 24.5},
      hint: 'There are 10 values, so the median is halfway between the 5th and 6th values. Decode both leaves using the key.',
      solution: ['In order, the values are $13, 16, 18, 20, 24, 25, 27, 29, 31, 35$.', 'The $5$th and $6$th values are $24$ and $25$.', '$\\dfrac{24 + 25}{2} = 24.5$ seconds']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'A stem-and-leaf diagram of reaction times has the key $2 \\mid 7$ means $2.7$ seconds. What value does $5 \\mid 1$ represent?',
      answer: {type: 'mcq', choices: ['$5.1$ seconds', '$51$ seconds', '$1.5$ seconds', '$6.1$ seconds'], correct: 0,
        why: {1: 'You have ignored the key. In this diagram the stem is the whole seconds and the leaf is the tenths, so $2 \\mid 7$ is $2.7$, not $27$.',
          2: 'The stem is $5$ and the leaf is $1$: stem first. The numbers cannot be swapped round.',
          3: 'Adding the leaf to the stem would make $2 \\mid 7$ equal $9$, which the key says is wrong. Copy the pattern: stem, point, leaf.'}},
      hint: 'Use the key as a pattern: $2 \\mid 7$ becomes $2.7$, so stem, then a decimal point, then leaf.',
      solution: ['The key shows stem $2$ and leaf $7$ gives $2.7$.', 'So stem $5$ and leaf $1$ gives $5.1$ seconds.']},
    {id: 'q10', level: 2, calc: false,
      prompt: `$60$ students were asked how they travel to school. The two-way table shows the results. ${twoWay(['Boys', 'Girls'], ['Walk', 'Bus', 'Car'], [[14, 11, 5], [9, null, 7]])} Work out the value of $a$.`,
      answer: {type: 'number', value: 14},
      hint: 'First find how many boys there are, then how many girls there must be out of the 60.',
      solution: ['Boys: $14 + 11 + 5 = 30$.', 'Girls: $60 - 30 = 30$.', '$a = 30 - 9 - 7 = 14$.']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'The composite (stacked) bar chart shows the number of boys and girls in Year 10 and Year 11. How many girls are in Year 11?',
      figure: {view: [0, 5, -3, 30], axes: true, grid: true, ticks: [0, 5], items: [
        {rect: [[0.6, 0], 1.3, 12], color: 'blue', fill: true}, {rect: [[0.6, 12], 1.3, 8], color: 'orange', fill: true},
        {rect: [[3, 0], 1.3, 10], color: 'blue', fill: true}, {rect: [[3, 10], 1.3, 14], color: 'orange', fill: true},
        {label: [1.25, -1.4], text: 'Year 10'}, {label: [3.65, -1.4], text: 'Year 11'},
        {label: [1.4, 28], text: 'blue: boys', color: 'blue'}, {label: [3.6, 28], text: 'orange: girls', color: 'orange'}]},
      answer: {type: 'number', value: 14},
      hint: 'The girls\' part sits on top of the boys\' part. Subtract where it starts from where it ends.',
      solution: ['In Year 11 the boys\' bar goes up to $10$ and the whole bar goes up to $24$.', 'Girls: $24 - 10 = 14$.']},

    {id: 'q12', level: 3, calc: false,
      prompt: 'The pie chart shows the favourite sport of some pupils. The basketball sector represents $15$ pupils. How many pupils chose tennis?',
      figure: {view: [-3.9, 3.9, -2.7, 2.7], equal: true, items: pieItems([{name: 'Basketball', deg: 54, color: 'pink'}, {name: 'Tennis', deg: 126, color: 'green'}, {name: 'Football', deg: 180, color: 'blue'}])},
      answer: {type: 'number', value: 35},
      hint: 'Use the basketball sector to find the total number of pupils first: simplify $\\tfrac{54}{360}$.',
      solution: ['$\\dfrac{54}{360} = \\dfrac{3}{20}$, so $15$ pupils is $\\tfrac{3}{20}$ of the total.', '$15 \\div 3 = 5$ is $\\tfrac{1}{20}$, so the total is $5 \\times 20 = 100$ pupils.', 'Tennis: $\\dfrac{126}{360} \\times 100 = 35$ pupils.']},
    {id: 'q13', level: 3, calc: false,
      prompt: '$72$ pupils were asked how they get to school. The pie chart angles are: walk $110^\\circ$, bus $130^\\circ$, car $70^\\circ$. The remaining sector is for cycling. How many pupils cycle?',
      answer: {type: 'number', value: 10},
      hint: 'Angles at the centre make a full turn. Find the cycling angle first.',
      solution: ['Cycling angle: $360 - (110 + 130 + 70) = 360 - 310 = 50^\\circ$.', 'Number of pupils: $\\dfrac{50}{360} \\times 72 = 10$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'A pictogram shows the number of cars sold. One whole symbol stands for $20$ cars. On Monday, $3\\tfrac12$ symbols are shown. On Tuesday, $55$ cars were sold. Find the total number of cars sold on Monday and Tuesday.',
      answer: {type: 'number', value: 125},
      hint: 'Convert the Monday symbols into a number of cars first, using the key.',
      solution: ['Monday: $3.5 \\times 20 = 70$ cars.', 'Total: $70 + 55 = 125$ cars.']},
    {id: 'q15', level: 3, calc: false,
      prompt: `The ordered stem-and-leaf diagram shows the marks of $20$ students in a test. ${stemTex([12, 15, 18, 19, 20, 23, 24, 26, 26, 28, 31, 32, 35, 35, 37, 39, 41, 42, 46, 48])} ${keyOf(2, 3, ' marks')} Find the percentage of students who scored more than $35$ marks.`,
      answer: {type: 'number', value: 30, unit: '%'},
      hint: 'Be careful with the row for stem 3: two students scored exactly 35, which is not more than 35.',
      solution: ['In the row $3 \\mid 1\\ 2\\ 5\\ 5\\ 7\\ 9$, the values above $35$ are $37$ and $39$: $2$ students.', 'Stem $4$ has $4$ students, all above $35$. In total $2 + 4 = 6$ students.', '$\\dfrac{6}{20} \\times 100 = 30\\%$']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Angle of a pie chart sector from a frequency and total (totals that divide 360)
      id: 'g-pie-angle', level: 1,
      make(r) {
        const T = r.pick(TOTALS), f = r.int(1, T - 1);
        const ctx = r.pick([['pupils', 'chose football as their favourite sport'], ['people', 'travel to work by train'], ['customers', 'ordered a tea'], ['students', 'own a pet rabbit'], ['families', 'have a dog']]);
        const a = (f * 360) / T;
        return {
          level: 1, calc: false,
          prompt: `In a survey of $${T}$ ${ctx[0]}, $${f}$ ${ctx[1]}. Find the angle for this group in a pie chart.`,
          answer: {type: 'number', value: a, unit: '°'},
          hint: 'The angle is the fraction of the whole group, times 360.',
          solution: [`$\\dfrac{${f}}{${T}} \\times 360$`, `$= ${f} \\times ${360 / T}$ (since $360 \\div ${T} = ${360 / T}$)`, `$= ${a}^\\circ$`]
        };
      }
    },
    {
      // Pictogram: whole and half symbols times the key
      id: 'g-pict', level: 1,
      make(r) {
        const k = r.pick([4, 6, 8, 10, 20, 50]), w = r.int(2, 6), half = r.chance(0.6);
        const item = r.pick(['books', 'bicycles', 'ice creams', 'tickets', 'sandwiches']);
        const tot = k * w + (half ? k / 2 : 0);
        return {
          level: 1, calc: false,
          prompt: `In a pictogram, one whole symbol stands for $${k}$ ${item}. One row has $${w}$ whole symbols${half ? ' and one half symbol' : ''}. How many ${item} does the row show?`,
          answer: {type: 'number', value: tot},
          hint: 'Use the key: multiply the number of whole symbols by what each one is worth.' + (half ? ' Do not forget what half a symbol is worth.' : ''),
          solution: [`$${w} \\times ${k} = ${w * k}$`, ...(half ? [`Half a symbol is $${k} \\div 2 = ${k / 2}$`, `$${w * k} + ${k / 2} = ${tot}$`] : []), `${tot} ${item}`]
        };
      }
    },
    {
      // Reading a bar chart: difference, total or smallest bar
      id: 'g-bar-read', level: 1,
      make(r) {
        const set = r.pick([
          {who: 'students', what: 'favourite sport', cats: ['Football', 'Tennis', 'Swimming', 'Cricket']},
          {who: 'pupils', what: 'way of travelling to school', cats: ['Walk', 'Bus', 'Car', 'Cycle']},
          {who: 'people', what: 'favourite fruit', cats: ['Apple', 'Banana', 'Orange', 'Grape']},
          {who: 'visitors', what: 'favourite attraction', cats: ['Zoo', 'Museum', 'Castle', 'Park']}]);
        let vals;
        do vals = [0, 1, 2, 3].map(() => 5 * r.int(1, 7)); while (new Set(vals).size < 4);
        const i = r.int(0, 3);
        let j = r.int(0, 3);
        while (j === i) j = r.int(0, 3);
        const type = r.pick(['diff', 'total', 'min']);
        const head = `The bar chart shows the ${set.what} of some ${set.who}. Each gridline goes up in fives.`;
        const base = {level: 1, calc: false, figure: barFig(vals, set.cats)};
        if (type === 'diff') {
          return {...base, prompt: `${head} How many more ${set.who} chose ${set.cats[i]} than ${set.cats[j]}?`, answer: {type: 'number', value: vals[i] - vals[j]},
            hint: 'Read the height of each of the two bars, then subtract.',
            solution: [`${set.cats[i]}: $${vals[i]}$. ${set.cats[j]}: $${vals[j]}$.`, `$${vals[i]} - ${vals[j]} = ${vals[i] - vals[j]}$`]};
        }
        if (type === 'total') {
          return {...base, prompt: `${head} How many ${set.who} were asked altogether?`, answer: {type: 'number', value: vals.reduce((a, b) => a + b, 0)},
            hint: 'Each bar is a different group of people: add the four heights.',
            solution: [`$${vals.join(' + ')}$`, `$= ${vals.reduce((a, b) => a + b, 0)}$`]};
        }
        const m = Math.min(...vals);
        return {...base, prompt: `${head} How many ${set.who} chose the least popular category?`, answer: {type: 'number', value: m},
          hint: 'The least popular category has the shortest bar.',
          solution: [`The bar heights are $${vals.join(', ')}$.`, `The shortest bar is $${m}$.`]};
      }
    },
    {
      // Pie chart in reverse: from one sector (angle and frequency) to the total or to another sector
      id: 'g-pie-back', level: 2,
      make(r) {
        const T = r.pick(TOTALS.filter(t => t >= 30)), f1 = r.int(2, Math.floor(T / 2));
        let f2 = r.int(2, Math.floor(T / 2));
        while (f2 === f1) f2 = r.int(2, Math.floor(T / 2));
        const a1 = (f1 * 360) / T, a2 = (f2 * 360) / T, g = gcd(a1, 360), p = a1 / g, q = 360 / g;
        const ctx = r.pick([['pupils', 'walk', 'cycle'], ['people', 'chose tea', 'chose coffee'], ['students', 'play hockey', 'play netball'], ['customers', 'bought a sandwich', 'bought a salad']]);
        const ask = r.chance(0.5);
        const stem = `A pie chart shows information about some ${ctx[0]}. The sector for those who ${ctx[1]} is $${a1}^\\circ$ and represents $${f1}$ ${ctx[0]}.`;
        const frac = `$\\dfrac{${a1}}{360} = \\dfrac{${p}}{${q}}$`;
        const totalLine = p === 1 ? `So $${f1}$ is $\\tfrac{1}{${q}}$ of the total, so the total is $${q} \\times ${f1} = ${T}$.`
          : `So $${f1}$ is $\\tfrac{${p}}{${q}}$ of the total: $${f1} \\div ${p} = ${f1 / p}$, and $${f1 / p} \\times ${q} = ${T}$.`;
        if (ask) {
          return {level: 2, calc: false, prompt: `${stem} How many ${ctx[0]} are there altogether?`, answer: {type: 'number', value: T},
            hint: 'Write the angle as a fraction of 360 and simplify, then think what that fraction of the total must be.',
            solution: [frac, totalLine, `Total: $${T}$ ${ctx[0]}.`]};
        }
        return {level: 2, calc: false, prompt: `${stem} The sector for those who ${ctx[2]} is $${a2}^\\circ$. How many ${ctx[0]} ${ctx[2]}?`, answer: {type: 'number', value: f2},
          hint: 'Find the total number first from the sector you know, then use the angle of the other sector.',
          solution: [frac, totalLine, `$\\dfrac{${a2}}{360} \\times ${T} = ${f2}$ ${ctx[0]}.`]};
      }
    },
    {
      // Stem-and-leaf: median, range or a count above a boundary
      id: 'g-stem', level: 2,
      make(r) {
        const ctxs = [
          {intro: n => `The ordered stem-and-leaf diagram shows the times, in minutes, taken by ${n} runners to finish a race.`, unit: ' minutes'},
          {intro: n => `The ordered stem-and-leaf diagram shows the marks of ${n} students in a test.`, unit: ' marks'},
          {intro: n => `The ordered stem-and-leaf diagram shows the lengths, in cm, of ${n} leaves.`, unit: ' cm'},
          {intro: n => `The ordered stem-and-leaf diagram shows the ages of ${n} people on a coach trip.`, unit: ' years'}];
        const c = r.pick(ctxs);
        let vals, s, type, X, cnt;
        for (let tries = 0; ; tries++) {
          const n = r.int(9, 14);
          vals = Array.from({length: n}, () => r.int(11, 58));
          s = [...vals].sort((a, b) => a - b);
          type = r.pick(['median', 'range', 'count']);
          X = r.pick([20, 30, 40]);
          cnt = s.filter(v => v > X).length;
          if (type !== 'count' || (cnt >= 1 && cnt <= n - 1 && cnt !== n / 2) || tries > 20) break;
        }
        const n = s.length, t0 = r.int(1, 4), u0 = r.int(0, 9);
        const body = `${c.intro(n)} ${stemTex(vals)} ${keyOf(t0, u0, c.unit)}`;
        const order = `In order: $${s.join(', ')}$.`;
        if (type === 'median') {
          const m = median(s);
          const calc = n % 2 ? `The middle value is the $${(n + 1) / 2}$th: $${m}$.`
            : `The $${n / 2}$th and $${n / 2 + 1}$th values are $${s[n / 2 - 1]}$ and $${s[n / 2]}$, so the median is $\\dfrac{${s[n / 2 - 1]} + ${s[n / 2]}}{2} = ${tex.num(m)}$.`;
          return {level: 2, calc: false, prompt: `${body} Find the median.`, answer: {type: 'number', value: m},
            hint: 'Count the leaves to find how many values there are, then count along the ordered leaves to the middle.', solution: [order, calc]};
        }
        if (type === 'range') {
          return {level: 2, calc: false, prompt: `${body} Find the range.`, answer: {type: 'number', value: s[n - 1] - s[0]},
            hint: 'The diagram is ordered: the smallest value is the first leaf and the largest is the last leaf.',
            solution: [`Smallest: $${s[0]}$. Largest: $${s[n - 1]}$.`, `$${s[n - 1]} - ${s[0]} = ${s[n - 1] - s[0]}$`]};
        }
        return {level: 2, calc: false, prompt: `${body} How many values are greater than $${X}$?`, answer: {type: 'number', value: cnt},
          hint: `Rows with a stem above ${X / 10} are all bigger. Check any leaf equal to the boundary carefully.`,
          solution: [order, `The values greater than $${X}$ are $${s.filter(v => v > X).join(', ')}$.`, `That is $${cnt}$ values.`]};
      }
    },
    {
      // Two-way table with one missing entry and a grand total
      id: 'g-two-way', level: 2,
      make(r) {
        const set = r.pick([
          {rows: ['Boys', 'Girls'], cols: ['Walk', 'Bus', 'Car'], who: 'students', what: 'how they travel to school'},
          {rows: ['Year 10', 'Year 11'], cols: ['Tea', 'Coffee', 'Juice'], who: 'students', what: 'which drink they chose'},
          {rows: ['Adults', 'Children'], cols: ['Pizza', 'Pasta', 'Salad'], who: 'guests', what: 'which meal they chose'}]);
        const top = [0, 1, 2].map(() => r.int(5, 15)), bot = [0, 1, 2].map(() => r.int(5, 15)), u = r.int(0, 2);
        const total = top.reduce((a, b) => a + b, 0) + bot.reduce((a, b) => a + b, 0), a = bot[u];
        const shown = bot.map((v, i) => (i === u ? null : v));
        const sTop = top.reduce((x, y) => x + y, 0), sBot = total - sTop;
        return {
          level: 2, calc: false,
          prompt: `$${total}$ ${set.who} were asked ${set.what}. The two-way table shows the results. ${twoWay(set.rows, set.cols, [top, shown])} Work out the value of $a$.`,
          answer: {type: 'number', value: a},
          hint: `Add the first row to find its total, then take that from ${total} to get the total of the second row.`,
          solution: [`${set.rows[0]}: $${top.join(' + ')} = ${sTop}$.`, `${set.rows[1]}: $${total} - ${sTop} = ${sBot}$.`, `$a = ${sBot} - ${bot.filter((v, i) => i !== u).join(' - ')} = ${a}$.`]
        };
      }
    },
    {
      // Exam-style pie chart: three angles given, the last sector is the remainder
      id: 'g-pie-rest', level: 3,
      make(r) {
        const T = r.pick([40, 45, 60, 72, 90, 120]), u = 360 / T, q = Math.floor(T / 4);
        const k = [r.int(2, q), r.int(2, q), r.int(2, q)], k4 = T - k[0] - k[1] - k[2];
        const set = r.pick([
          {intro: 'favourite subject', who: 'pupils', names: ['Maths', 'Science', 'English'], last: 'History'},
          {intro: 'way of getting to work', who: 'workers', names: ['car', 'bus', 'train'], last: 'cycling'},
          {intro: 'favourite pet', who: 'children', names: ['dogs', 'cats', 'rabbits'], last: 'fish'}]);
        const angs = k.map(x => x * u), rest = 360 - angs.reduce((a, b) => a + b, 0);
        return {
          level: 3, calc: false,
          prompt: `$${T}$ ${set.who} were asked about their ${set.intro}. On a pie chart the sectors for ${set.names[0]}, ${set.names[1]} and ${set.names[2]} have angles $${angs[0]}^\\circ$, $${angs[1]}^\\circ$ and $${angs[2]}^\\circ$. The remaining sector is for ${set.last}. How many ${set.who} chose ${set.last}?`,
          answer: {type: 'number', value: k4},
          hint: 'The angles at the centre of a pie chart add up to 360. Find the remaining angle first.',
          solution: [`Remaining angle: $360 - (${angs.join(' + ')}) = 360 - ${360 - rest} = ${rest}^\\circ$.`, `$\\dfrac{${rest}}{360} \\times ${T} = ${k4}$ ${set.who}.`]
        };
      }
    },
    {
      // Exam-style stem-and-leaf: percentage above a boundary (20 values, so each is 5%)
      id: 'g-stem-pct', level: 3,
      make(r) {
        let vals, cnt, X;
        do {
          vals = Array.from({length: 20}, () => r.int(11, 58));
          X = r.pick([25, 30, 35, 40]);
          cnt = vals.filter(v => v > X).length;
        } while (cnt < 3 || cnt > 14 || !vals.includes(X));
        const s = [...vals].sort((a, b) => a - b), pct = cnt * 5;
        const ctx = r.pick([['marks of $20$ students in a test', ' marks', 'students'], ['times, in minutes, of $20$ runners in a race', ' minutes', 'runners'], ['ages of $20$ members of a club', ' years', 'members']]);
        const t0 = r.int(1, 4), u0 = r.int(0, 9);
        return {
          level: 3, calc: false,
          prompt: `The ordered stem-and-leaf diagram shows the ${ctx[0]}. ${stemTex(vals)} ${keyOf(t0, u0, ctx[1])} Find the percentage of the ${ctx[2]} with a value greater than $${X}$.`,
          answer: {type: 'number', value: pct, unit: '%'},
          hint: `Decode the leaves with the key. A value of exactly ${X} is not greater than ${X}.`,
          solution: [`In order: $${s.join(', ')}$.`, `Values greater than $${X}$: $${s.filter(v => v > X).join(', ')}$, which is $${cnt}$ out of $20$.`, `$\\dfrac{${cnt}}{20} \\times 100 = ${pct}\\%$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Bar charts', layout: 'split', figure: {view: [0, 4, 0, 14], axes: true, grid: true, ticks: [0, 2]},
        beats: [
          {say: 'Thirty six pupils were asked how they travel to school. Their answers become a bar chart.',
            do: [{title: 'Bar charts'}, {draw: {bars: {values: [9, 12, 10, 5], labels: ['Walk', 'Bus', 'Car', 'Cycle'], showValues: true}, id: 'bars', color: 'blue'}}]},
          {say: 'Each bar is one category, and its height is the frequency: how many pupils chose it.',
            do: [{text: 'Height of bar = **frequency**'}]},
          {say: 'Check the scale before you read anything. The lines go up in twos, so the car bar reaches ten.',
            do: [{highlight: 'bars'}, {text: 'Scale: each line is $2$', tone: 'accent'}]},
          {say: 'Add the bars to get the total: nine, twelve, ten and five make thirty six pupils.',
            do: [{math: '9 + 12 + 10 + 5 = 36', id: 'tot'}, {box: 'tot'}]}
        ]
      },
      {
        chapter: 'Types of data', layout: 'board',
        beats: [
          {say: 'Before you draw anything, decide what kind of data you have. There are three kinds.',
            do: [{title: 'Types of data'}]},
          {say: 'Categorical data are words or labels, like the way you travel to school, or a favourite colour.',
            do: [{text: '**Categorical**: labels, such as walk, bus, car'}]},
          {say: 'Discrete data are counted, so only separate values are possible. Think of shoe sizes, or the number of brothers and sisters.',
            do: [{text: '**Discrete**: counted, such as number of siblings'}]},
          {say: 'Continuous data are measured, and can take any value in a range. Height, mass and time are all continuous.',
            do: [{text: '**Continuous**: measured, such as height or time'}]},
          {say: 'To collect data, use a tally table. Group the tally marks in fives, then count up the frequency.',
            do: [{text: 'Tally marks in fives, then the **frequency**', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Pictograms', layout: 'split', figure: {view: [0.3, 4.9, 0.1, 4.5], equal: true},
        beats: [
          {say: 'A pictogram uses small pictures instead of bars. This one shows books borrowed from a library on three days.',
            do: [{title: 'Pictograms'}, {draw: [
              {label: [1.05, 3.9], text: 'Mon', anchor: 'w'}, {label: [1.05, 2.9], text: 'Tue', anchor: 'w'}, {label: [1.05, 1.9], text: 'Wed', anchor: 'w'},
              {circle: [[1.5, 3.9], 0.3], color: 'blue', fill: true}, {circle: [[2.25, 3.9], 0.3], color: 'blue', fill: true}, {circle: [[3, 3.9], 0.3], color: 'blue', fill: true},
              {circle: [[1.5, 2.9], 0.3], color: 'blue', fill: true}, {circle: [[2.25, 2.9], 0.3], color: 'blue', fill: true},
              {poly: Array.from({length: 13}, (_, i) => [r3(3 + 0.3 * Math.cos(rad(90 + 15 * i))), r3(2.9 + 0.3 * Math.sin(rad(90 + 15 * i)))]), color: 'blue', fill: true},
              {circle: [[1.5, 1.9], 0.3], color: 'blue', fill: true}, {circle: [[2.25, 1.9], 0.3], color: 'blue', fill: true}, {circle: [[3, 1.9], 0.3], color: 'blue', fill: true}, {circle: [[3.75, 1.9], 0.3], color: 'blue', fill: true}]}]},
          {say: 'Always read the key first. One whole symbol stands for eight books.',
            do: [{draw: [{circle: [[1.5, 0.7], 0.3], color: 'blue', fill: true}, {label: [1.95, 0.7], text: '$= 8$ books', anchor: 'e', color: 'blue'}]}, {text: 'Read the **key** first', tone: 'accent'}]},
          {say: 'Monday has three whole symbols. Three times eight is twenty four.',
            do: [{math: '\\text{Mon: } 3 \\times 8 = 24', id: 'm'}]},
          {say: 'Tuesday has two whole symbols and a half. Half a symbol is four books, so that is sixteen plus four: twenty.',
            do: [{math: '\\text{Tue: } 2\\tfrac{1}{2} \\times 8 = 20', id: 't'}]},
          {say: 'Wednesday has four symbols. Four times eight is thirty two.',
            do: [{math: '\\text{Wed: } 4 \\times 8 = 32', id: 'w'}, {box: 'w'}]}
        ]
      },
      {
        chapter: 'Pie charts', layout: 'split', figure: {view: [-3.0, 3.0, -2.6, 2.6], equal: true},
        beats: [
          {say: 'Now a pie chart for the same thirty six pupils. The whole circle stands for all of them: three hundred and sixty degrees.',
            do: [{title: 'Pie charts'}, {draw: {circle: [[0, 0], 2], color: 'white'}}]},
          {say: 'Each sector is a fraction of the circle. The angle is the frequency, over the total, times three hundred and sixty.',
            do: [{math: '\\text{angle} = \\dfrac{\\text{frequency}}{\\text{total}} \\times 360^\\circ', id: 'rule'}]},
          {say: 'Nine of the thirty six pupils walk. That is a quarter, so the walk sector is ninety degrees.',
            do: [{draw: pieItems([{name: 'Walk', deg: 90, color: 'blue', id: 'sw'}], 2).slice(0, 2)}, {math: '\\dfrac{9}{36} \\times 360 = 90^\\circ', id: 'a1'}]},
          {say: 'Twelve take the bus. That is a third of the circle: one hundred and twenty degrees.',
            do: [{draw: [{poly: wedge(90, 210), color: 'green', fill: true, label: `$\\Large120${DEG}$`}, {label: [r3(2.28 * Math.sin(rad(150))), r3(2.28 * Math.cos(rad(150)))], text: 'Bus', anchor: 'se'}]}, {math: '\\dfrac{12}{36} \\times 360 = 120^\\circ', id: 'a2'}]},
          {say: 'Car is ten pupils, so one hundred degrees. Cycle is five pupils, so fifty degrees.',
            do: [{draw: [{poly: wedge(210, 310), color: 'yellow', fill: true, label: `$\\Large100${DEG}$`}, {label: [r3(2.28 * Math.sin(rad(260))), r3(2.28 * Math.cos(rad(260)))], text: 'Car', anchor: 'w'},
              {poly: wedge(310, 360), color: 'pink', fill: true, label: `$\\Large50${DEG}$`}, {label: [r3(2.28 * Math.sin(rad(335))), r3(2.28 * Math.cos(rad(335)))], text: 'Cycle', anchor: 'nw'}]},
              {math: '\\text{car } 100^\\circ \\quad \\text{cycle } 50^\\circ', id: 'a3'}]},
          {say: 'Always check. Ninety plus one hundred and twenty plus one hundred plus fifty makes three hundred and sixty.',
            do: [{clear: 'board'}, {math: '90 + 120 + 100 + 50 = 360', id: 'chk'}, {box: 'chk'}]}
        ]
      },
      {
        chapter: 'Exam question', layout: 'split', figure: {view: [-3.9, 3.9, -2.7, 2.7], equal: true},
        beats: [
          {say: 'An exam question. Basketball is fifty four degrees and fifteen pupils chose it. How many pupils were surveyed altogether?',
            do: [{title: 'Working backwards'}, {draw: pieItems([{name: 'Basketball', deg: 54, color: 'pink'}, {name: 'Tennis', deg: 126, color: 'green'}, {name: 'Football', deg: 180, color: 'blue'}])},
              {math: '54^\\circ \\to 15 \\text{ pupils}', id: 'g'}]},
          {say: 'Write fifty four out of three hundred and sixty as a fraction. It simplifies to three twentieths.',
            do: [{math: '\\dfrac{54}{360} = \\dfrac{3}{20}', id: 'f'}]},
          {say: 'So fifteen pupils is three twentieths. One twentieth is five, and the whole is twenty times five: a hundred pupils.',
            do: [{math: '15 \\div 3 = 5', id: 'd'}, {math: '5 \\times 20 = 100', id: 'e'}, {box: 'e'}]},
          {say: 'Your turn. Tennis is a hundred and twenty six degrees. How many pupils chose tennis?',
            do: [{clear: 'board'}, {text: 'Total $= 100$ pupils'}, {try: 'Tennis is $126^\\circ$. How many pupils chose tennis?', seconds: 7}]},
          {say: 'A hundred and twenty six over three sixty, times a hundred. That is thirty five pupils.',
            do: [{answer: '$\\dfrac{126}{360} \\times 100 = 35$ pupils'}]}
        ]
      },
      {
        chapter: 'Stem-and-leaf', layout: 'board',
        beats: [
          {say: 'Here are the test marks of twelve pupils, in no particular order.',
            do: [{title: 'Stem-and-leaf diagrams'}, {math: '12,\\ 25,\\ 19,\\ 31,\\ 22,\\ 25,\\ 38,\\ 14,\\ 25,\\ 29,\\ 33,\\ 17', id: 'raw'}]},
          {say: 'Split each mark. The tens are the stem, and the units are the leaf.',
            do: [{text: 'tens = **stem**, units = **leaf**'}]},
          {say: 'Write the leaves beside each stem, and put every row in order, smallest first. Ordering is part of the marks.',
            do: [{math: '\\begin{array}{c|l} 1 & 2\\ 4\\ 7\\ 9 \\\\ 2 & 2\\ 5\\ 5\\ 5\\ 9 \\\\ 3 & 1\\ 3\\ 8 \\end{array}', id: 'sl'}]},
          {say: 'Add a key. Without it, nobody knows whether two five means twenty five or two point five.',
            do: [{text: 'Key: $2 \\mid 5$ means $25$', tone: 'accent'}]},
          {say: 'There are twelve values, so the median is halfway between the sixth and seventh. Both are twenty five.',
            do: [{clear: 'board'}, {math: '\\text{median} = \\dfrac{25 + 25}{2} = 25', id: 'med'}]},
          {say: 'The range is the largest minus the smallest: thirty eight minus twelve is twenty six.',
            do: [{math: '\\text{range} = 38 - 12 = 26', id: 'rng'}, {box: 'rng'}]}
        ]
      },
      {
        chapter: 'Common mistakes', layout: 'board',
        beats: [
          {say: 'Two slips to avoid. First, pie chart angles. Nine pupils out of thirty six is not nine degrees.',
            do: [{title: 'Common mistakes'}, {math: '9 \\text{ pupils} \\to 9^\\circ', id: 'w', note: 'wrong'}, {strike: 'w'}]},
          {say: 'Divide by the total, then multiply by three hundred and sixty. That gives ninety degrees.',
            do: [{math: '\\dfrac{9}{36} \\times 360 = 90^\\circ', id: 'r'}, {box: 'r'}]},
          {say: 'Second, stem-and-leaf rows. Leaves left in the order they arrived, with no key, are hard to use.',
            do: [{clear: 'board'}, {math: '2 \\mid 5\\ 2\\ 9\\ 5\\ 5', id: 'w2', note: 'wrong: unordered, no key'}, {strike: 'w2'}]},
          {say: 'Put each row in order, and always write the key.',
            do: [{math: '2 \\mid 2\\ 5\\ 5\\ 5\\ 9', id: 'r2'}, {text: 'Key: $2 \\mid 5$ means $25$', tone: 'accent'}]},
          {say: 'And in a pictogram, read the key. Three and a half symbols is not three and a half books.',
            do: [{clear: 'board'}, {math: '3\\tfrac{1}{2} \\text{ symbols} \\to 3.5 \\text{ books}', id: 'p0', note: 'wrong'}, {strike: 'p0'}]},
          {say: 'Multiply by the value of one symbol. Three and a half times eight is twenty eight.',
            do: [{math: '3\\tfrac{1}{2} \\times 8 = 28 \\text{ books}', id: 'p'}, {box: 'p'}]}
        ]
      },
      {
        chapter: 'Recap', layout: 'board',
        beats: [
          {say: 'To recap. Counted data are discrete, measured data are continuous, and words are categorical.',
            do: [{title: 'Recap'}, {list: ['Categorical: words or labels', 'Discrete: counted. Continuous: measured', 'Check the scale or the key first']}]},
          {say: 'For a pie chart, the angle is the frequency over the total, times three hundred and sixty.',
            do: [{math: '\\text{angle} = \\dfrac{\\text{frequency}}{\\text{total}} \\times 360^\\circ', id: 'f1'}, {box: 'f1'}]},
          {say: 'Order the leaves, add a key, and check that the angles add up to three hundred and sixty. Now try the practice questions.',
            do: [{text: 'Order the leaves. Add a key. Angles add to $360^\\circ$.', tone: 'good'}]}
        ]
      }
    ]
  }
};
