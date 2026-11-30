// Ratios, rates and percentages for contests: sharing in a ratio (from a total, a difference or one share),
// combining ratios through a shared quantity (a : b and b : c), changing ratios, the unitary method and inverse
// proportion, percentage change as a multiplier (successive and reverse changes), mixtures and weighted averages
// (the see-saw rule), speed–distance–time (average speed, meeting and catching up) and work rates.
import {gcd, lcm} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const NAMES = ['Ava', 'Ben', 'Cara', 'Dev', 'Ella', 'Finn', 'Gita', 'Hugo', 'Iris', 'Jay', 'Kai', 'Lena', 'Milo', 'Nia', 'Omar', 'Pia', 'Ravi', 'Sana', 'Theo', 'Zoe'];
/** "A and B", "A, B and C". */
const and = list => (list.length < 3 ? list.join(' and ') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);
/** [2, 3, 4] → '2 : 3 : 4' (TeX). */
const ratio = parts => parts.join(' : ');
/** Lowest-terms fraction for TeX: 8/15 → \frac{8}{15}; whole numbers plainly. */
const frac = (p, q) => { const g = gcd(p, q); p /= g; q /= g; return q === 1 ? String(p) : `\\frac{${p}}{${q}}`; };
const gcd3 = (a, b, c) => gcd(gcd(a, b), c);

/** Boxes of one bar: groups [[count, colour], …], each box w wide and h tall, starting at x = x0. */
function boxes(groups, w, h, y = 0, x0 = 0, idp = '') {
  const out = [];
  let i = 0;
  for (const [n, color] of groups) for (let k = 0; k < n; k++, i++) out.push({rect: [[x0 + i * w, y], w, h], color, fill: true, ...(idp ? {id: `${idp}${i}`} : {})});
  return out;
}
/** Labels at the centres of n boxes. */
const inBoxes = (n, w, y, text, color = 'white', x0 = 0) => Array.from({length: n}, (_, i) => ({label: [x0 + (i + 0.5) * w, y], text, color}));
/** A bracket over x0…x1 at height y with a label above it. */
const brace = (x0, x1, y, text, color = 'white') => [{seg: [[x0, y], [x1, y]], color}, {seg: [[x0, y - 0.2], [x0, y + 0.2]], color},
  {seg: [[x1, y - 0.2], [x1, y + 0.2]], color}, {label: [(x0 + x1) / 2, y + 0.1], text, anchor: 's', color}];

// Contexts for the sharing generator.
const SHARE = [
  {what: 'prize money', unit: '£', of: v => `£${v}`},
  {what: 'stickers', unit: '', of: v => `${v} stickers`},
  {what: 'sweets', unit: '', of: v => `${v} sweets`},
  {what: 'marbles', unit: '', of: v => `${v} marbles`}
];
// Three related quantities for the combining generator.
const TRIO = [
  {a: 'red', b: 'blue', c: 'green', thing: 'counters in a bag'},
  {a: 'cats', b: 'dogs', c: 'rabbits', thing: 'animals at a rescue centre'},
  {a: 'oak', b: 'ash', c: 'beech', thing: 'trees in a wood'},
  {a: 'violins', b: 'cellos', c: 'flutes', thing: 'instruments in an orchestra'}
];
// Jobs for the work-rate generator: [person-style task, two workers].
const JOBS = [
  {task: 'paint a fence', who: ['Ava', 'Ben']},
  {task: 'mow a field', who: ['Cara', 'Dev']},
  {task: 'type a report', who: ['Ella', 'Finn']},
  {task: 'pick an orchard', who: ['Gita', 'Hugo']}
];
const TRIPS = [
  {verb: 'cycles', noun: 'cyclist', name: 'Iris'},
  {verb: 'drives', noun: 'driver', name: 'Jay'},
  {verb: 'runs', noun: 'runner', name: 'Kai'},
  {verb: 'rows', noun: 'rower', name: 'Lena'}
];

export default {
  id: 'al-ratios',
  title: 'Ratios, rates & percentages',
  unit: 'algebra',
  tier: 'foundation',
  requires: [],
  contests: ['UKMT Junior', 'AMC 8', 'Kangaroo', 'AMC 10'],
  summary: 'Find the value of one part, turn every percentage into a multiplier, weight averages by size, and add rates rather than times.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Ratio, percentage and rate questions are the warm-up of almost every contest paper, and they are where careless method costs the most marks. Underneath they share one idea: compare quantities through a common unit. One part of a ratio, one per cent as a multiplier, one hour of work. Find that unit and the rest is arithmetic.',
    sections: [
      {
        title: 'A ratio is a number of equal parts',
        body: [
          'If Ann and Ben share money in the ratio $2 : 3$, draw a bar of $5$ equal boxes: Ann has $2$, Ben has $3$. Every sharing question then asks the same thing: **what is one box worth?**',
          'You might be told the **total** (divide by $5$), the **difference** (Ben has $1$ box more than Ann, so the difference is one box), or **one share** (Ann’s $2$ boxes). Whatever you are given, find one part first, then scale up.',
          'When something is added or taken away, look for the quantity that does **not** change. If $6$ boys join a club whose girls stay the same, write the girls as the same number of parts before and after.'
        ],
        tip: 'Check that the shares add back to the total. It catches most slips in a second.'
      },
      {
        title: 'Combining ratios through a bridge',
        body: [
          'Given $a : b = 2 : 3$ and $b : c = 4 : 5$, you cannot just write $2 : 3 : 5$: the $b$ is $3$ parts in one ratio and $4$ in the other, so the parts are different sizes.',
          'Scale both ratios so that the shared quantity $b$ has the same number of parts, using the lowest common multiple of $3$ and $4$: $a : b = 8 : 12$ and $b : c = 12 : 15$, so $a : b : c = 8 : 12 : 15$.',
          'The **unitary method** is the same idea for proportion: if $5$ pumps take $12$ hours, the job is $60$ pump-hours, so $3$ pumps take $60 \\div 3 = 20$ hours. More pumps, less time: that is **inverse** proportion.'
        ],
        formula: 'a : b = 2 : 3,\\; b : c = 4 : 5 \\;\\Rightarrow\\; a : b : c = 8 : 12 : 15'
      },
      {
        title: 'Percentages are multipliers',
        body: [
          'An increase of $20\\%$ multiplies by $1.2$; a decrease of $20\\%$ multiplies by $0.8$. Successive changes **multiply**: up $20\\%$ then down $20\\%$ is $\\times 1.2 \\times 0.8 = \\times 0.96$, a $4\\%$ fall overall, not $0\\%$.',
          'A **reverse percentage** undoes a multiplier by dividing. If a jacket costs £$60$ after a $25\\%$ discount, then £$60$ is $0.75$ of the original, which was $60 \\div 0.75 =$ £$80$. Taking $25\\%$ of £$60$ and adding it back is wrong, because the $25\\%$ was of the original price.',
          'Percentages of a percentage work the same way: if $60\\%$ of voters are men and $40\\%$ of them vote for $X$, then $0.6 \\times 0.4 = 0.24$, so $24\\%$ of all voters are men voting for $X$.'
        ],
        formula: '\\text{new} = \\text{old} \\times \\left(1 \\pm \\tfrac{p}{100}\\right)',
        tip: 'With areas and volumes, multiply the factors for each length: length $\\times 1.5$ and width $\\times 0.8$ gives area $\\times 1.2$.'
      },
      {
        title: 'Mixtures and weighted averages',
        body: [
          'To average two groups, add the **totals**, not the averages: $20$ boys averaging $70$ and $30$ girls averaging $80$ give $\\dfrac{20 \\times 70 + 30 \\times 80}{50} = 76$.',
          'A mixture is the same calculation: total salt over total mass. A quick check is the **see-saw rule**: the average sits between the two values, closer to the bigger group, and divides the gap in the inverse ratio of the group sizes. Here the sizes are $2 : 3$, so $76$ splits the gap $70$ to $80$ as $6 : 4$.',
          'When one person joins or leaves a group, compare the totals before and after: the newcomer’s value is the change in the total.'
        ]
      },
      {
        title: 'Rates: speed and work',
        body: [
          'Average speed is **total distance ÷ total time**, never the average of the speeds. Out at $15$ km/h and back at $10$ km/h over $30$ km is $60$ km in $5$ hours: $12$ km/h.',
          'Two objects moving towards each other close the gap at the **sum** of their speeds; one chasing another closes it at the **difference**.',
          'For work, add **rates**, not times. If $A$ does a job in $6$ hours and $B$ in $3$, their rates are $\\tfrac16$ and $\\tfrac13$ of the job per hour, together $\\tfrac12$, so they take $2$ hours. In general two workers take $\\dfrac{ab}{a + b}$ hours. A drain has a negative rate.'
        ],
        formula: '\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{T} \\;\\Rightarrow\\; T = \\frac{ab}{a + b}'
      }
    ],
    keyFacts: [
      {label: 'Sharing in a ratio', tex: '\\text{one part} = \\dfrac{\\text{total}}{\\text{sum of parts}}'},
      {label: 'Successive percentage changes multiply', tex: '+20\\% \\text{ then } -20\\% = \\times 1.2 \\times 0.8 = \\times 0.96'},
      {label: 'Reverse percentage', tex: '\\text{original} = \\dfrac{\\text{new}}{\\text{multiplier}}'},
      {label: 'Weighted average', tex: '\\bar{x} = \\dfrac{n_1 x_1 + n_2 x_2}{n_1 + n_2}'},
      {label: 'Average speed', tex: '\\dfrac{\\text{total distance}}{\\text{total time}}'},
      {label: 'Two workers together', tex: 'T = \\dfrac{ab}{a + b}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Sharing from a difference',
      level: 1,
      question: 'Cy and Di share some marbles in the ratio $5 : 3$. Cy gets $18$ more marbles than Di. How many marbles are there altogether?',
      steps: [
        {text: 'Draw the bar model: Cy has $5$ equal parts and Di has $3$. The **difference** between them is $5 - 3 = 2$ parts, and we know that difference.', tex: '2 \\text{ parts} = 18'},
        {text: 'So one part is worth half of $18$. Finding one part is always the key step.', tex: '1 \\text{ part} = 9'},
        {text: 'Altogether there are $5 + 3 = 8$ parts, so multiply one part by $8$.', tex: '8 \\times 9 = 72'},
        {text: 'Check: Cy has $45$, Di has $27$, and $45 - 27 = 18$ as required.'}
      ],
      answer: '$72$ marbles'
    },
    {
      title: 'Combining two ratios',
      level: 2,
      question: 'In a wood, the ratio of oak trees to ash trees is $3 : 4$, and the ratio of ash trees to beech trees is $6 : 5$. There are $155$ trees of these three kinds. How many beech trees are there?',
      steps: [
        {text: 'Ash appears in both ratios but as $4$ parts and then $6$ parts, so the parts are different sizes. Make the ash parts equal using $\\text{lcm}(4, 6) = 12$.', tex: 'O : A = 9 : 12, \\qquad A : B = 12 : 10'},
        {text: 'Now one part means the same number of trees in both, so the ratios join into one.', tex: 'O : A : B = 9 : 12 : 10'},
        {text: 'There are $9 + 12 + 10 = 31$ parts in $155$ trees, so one part is $5$ trees.', tex: '155 \\div 31 = 5'},
        {text: 'Beech trees are $10$ parts.', tex: '10 \\times 5 = 50'}
      ],
      answer: '$50$ beech trees'
    },
    {
      title: 'Successive and reverse percentages',
      level: 2,
      question: 'A shop raises the price of a bike by $25\\%$. In a later sale it cuts the new price by $30\\%$, and the bike then costs £$70$. What was the price before the rise?',
      steps: [
        {text: 'Turn each change into a multiplier: up $25\\%$ is $\\times 1.25$, down $30\\%$ is $\\times 0.7$.', tex: '\\text{sale price} = P \\times 1.25 \\times 0.7'},
        {text: 'Successive changes multiply, so the overall multiplier is a single number. As fractions, $\\tfrac54 \\times \\tfrac{7}{10} = \\tfrac{7}{8}$.', tex: 'P \\times \\frac{7}{8} = 70'},
        {text: 'Reverse the multiplier by **dividing**: the $30\\%$ cut was of a price we do not know yet, so subtracting percentages of £$70$ would be wrong.', tex: 'P = 70 \\div \\frac{7}{8} = 80'},
        {text: 'Check: $80 \\times 1.25 = 100$, and $100 \\times 0.7 = 70$.'}
      ],
      answer: '£$80$'
    },
    {
      title: 'Working together, then alone',
      level: 2,
      question: '$A$ can do a job in $6$ hours and $B$ can do it in $3$ hours. They start together, but after $1$ hour $B$ leaves. How much longer does $A$ need to finish the job?',
      steps: [
        {text: 'Work with **rates**, the fraction of the job done per hour, because rates add and times do not.', tex: 'A: \\tfrac16 \\text{ per hour}, \\qquad B: \\tfrac13 \\text{ per hour}'},
        {text: 'Together they do $\\tfrac16 + \\tfrac13 = \\tfrac12$ of the job each hour, so after $1$ hour half the job is done.', tex: '1 - \\tfrac12 = \\tfrac12 \\text{ left}'},
        {text: '$A$ alone does $\\tfrac16$ per hour, so the time for the remaining half is the work left divided by $A$’s rate.', tex: '\\tfrac12 \\div \\tfrac16 = 3'},
        {text: 'Sanity check: together they would finish in $2$ hours, so $A$ alone needing longer than $1$ more hour makes sense.'}
      ],
      answer: '$3$ more hours'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'A price rises by $20\\%$ and then falls by $20\\%$, so it is back to where it started.',
      right: '$\\times 1.2 \\times 0.8 = \\times 0.96$: the price ends $4\\%$ lower.',
      why: 'The $20\\%$ fall is taken from the **larger**, raised price, so it removes more than the rise added. Percentage changes multiply; they never simply add.'
    },
    {
      wrong: 'After a $25\\%$ discount a coat costs £$60$, so the original was $60 + 25\\% \\text{ of } 60 =$ £$75$.',
      right: '£$60$ is $75\\%$ of the original, so the original is $60 \\div 0.75 =$ £$80$.',
      why: 'The $25\\%$ was a percentage of the **original** price, not of the sale price. Undo a multiplier by dividing by it.'
    },
    {
      wrong: 'Out at $15$ km/h and back at $10$ km/h, so the average speed is $12.5$ km/h.',
      right: 'Average speed $= \\dfrac{\\text{total distance}}{\\text{total time}}$. For $30$ km each way that is $\\dfrac{60}{2 + 3} = 12$ km/h.',
      why: 'More time is spent at the slower speed, so the average is pulled below the midpoint. Averaging the speeds treats both legs as equal **times**.'
    },
    {
      wrong: '$A$ takes $6$ hours and $B$ takes $3$ hours, so together they take $\\dfrac{6 + 3}{2} = 4.5$ hours (or $9$ hours).',
      right: 'Add the rates: $\\tfrac16 + \\tfrac13 = \\tfrac12$ job per hour, so together they take $2$ hours.',
      why: 'Two people working together must be faster than the faster one alone. Times do not add; rates do.'
    },
    {
      wrong: '$a : b = 2 : 3$ and $b : c = 4 : 5$, so $a : b : c = 2 : 3 : 5$ and $a : c = 2 : 5$.',
      right: 'Match $b$ first: $8 : 12$ and $12 : 15$, so $a : b : c = 8 : 12 : 15$ and $a : c = 8 : 15$.',
      why: 'The two ratios use parts of different sizes. Only after $b$ has the same number of parts in both can they be joined.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Asha, Bilal and Cleo share £$360$ in the ratio $2 : 3 : 4$. How many pounds does Cleo receive?',
      figure: {view: [-0.4, 9.4, -0.6, 2.2], equal: true, items: [...boxes([[2, 'blue'], [3, 'green'], [4, 'pink']], 1, 1, 0), ...brace(0, 9, 1.4, '£$360$')]},
      answer: {type: 'number', value: 160},
      hint: 'How many equal parts are there altogether? Find the value of one part.',
      solution: ['There are $2 + 3 + 4 = 9$ equal parts.', 'One part is $360 \\div 9 = 40$ pounds.', 'Cleo has $4$ parts: $4 \\times 40 = 160$ pounds.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'If $a : b = 2 : 3$ and $b : c = 4 : 5$, what is the value of $\\dfrac{a}{c}$?',
      answer: {type: 'number', value: 8 / 15, exact: '8/15'},
      hint: 'Rewrite both ratios so that $b$ is the same number of parts in each.',
      solution: ['$\\text{lcm}(3, 4) = 12$, so $a : b = 8 : 12$ and $b : c = 12 : 15$.', 'Then $a : b : c = 8 : 12 : 15$.', 'So $\\dfrac{a}{c} = \\dfrac{8}{15}$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The price of a game rises by $20\\%$, and then the new price falls by $20\\%$. By what percentage is the final price lower than the original price?',
      answer: {type: 'number', value: 4},
      hint: 'Write each change as a multiplier and multiply them.',
      solution: ['A $20\\%$ rise is $\\times 1.2$ and a $20\\%$ fall is $\\times 0.8$.', '$1.2 \\times 0.8 = 0.96$, so the final price is $96\\%$ of the original.', 'It is $4\\%$ lower.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'In a sale, every price is reduced by $25\\%$. A jacket costs £$60$ in the sale. What was its price, in pounds, before the sale?',
      answer: {type: 'number', value: 80},
      hint: 'The sale price is $75\\%$ of the original price, not the other way round.',
      solution: ['After a $25\\%$ cut the price is $0.75$ of the original: $0.75P = 60$.', '$P = 60 \\div 0.75 = 60 \\times \\tfrac43 = 80$ pounds.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Five identical pumps can empty a flooded basement in $12$ hours. How many hours would three of these pumps take?',
      answer: {type: 'number', value: 20},
      hint: 'Fewer pumps take longer. How many “pump-hours” does the whole job need?',
      solution: ['The job needs $5 \\times 12 = 60$ pump-hours.', 'With $3$ pumps it takes $60 \\div 3 = 20$ hours.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'A cyclist rides $30$ km to a lake at $15$ km/h and returns along the same road at $10$ km/h. What is her average speed for the whole journey, in km/h?',
      answer: {type: 'number', value: 12},
      hint: 'Average speed is total distance divided by total time. Find the time for each leg.',
      solution: ['Out: $30 \\div 15 = 2$ hours. Back: $30 \\div 10 = 3$ hours.', 'Total: $60$ km in $5$ hours.', 'Average speed $= 60 \\div 5 = 12$ km/h (not $12.5$).']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Working alone, Ana can paint a room in $10$ hours, Bo in $15$ hours and Cal in $30$ hours. How many hours do they take if all three work together?',
      answer: {type: 'number', value: 5},
      hint: 'Add the fractions of the room each person paints in one hour.',
      solution: ['Rates: $\\tfrac{1}{10} + \\tfrac{1}{15} + \\tfrac{1}{30} = \\tfrac{3 + 2 + 1}{30} = \\tfrac{1}{5}$ of the room per hour.', 'At $\\tfrac15$ per hour the whole room takes $5$ hours.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: '$300$ g of a solution that is $20\\%$ salt is mixed with $200$ g of a solution that is $45\\%$ salt. What percentage of the mixture is salt?',
      figure: {view: [14, 51, -1.2, 1.2], items: [{seg: [[16, 0], [49, 0]], color: 'white'}, {point: [20, 0], color: 'blue', label: '$20\\%$', anchor: 's'}, {point: [45, 0], color: 'green', label: '$45\\%$', anchor: 's'}, {label: [20, 0.55], text: '$300$ g', color: 'blue'}, {label: [45, 0.55], text: '$200$ g', color: 'green'}]},
      answer: {type: 'number', value: 30},
      hint: 'Find the total mass of salt and the total mass of the mixture.',
      solution: ['Salt: $20\\%$ of $300$ is $60$ g and $45\\%$ of $200$ is $90$ g, so $150$ g in all.', 'Mixture: $500$ g.', '$\\tfrac{150}{500} = 30\\%$. (See-saw check: $30$ splits the gap $20$ to $45$ as $10 : 15 = 2 : 3$, the inverse of the masses $3 : 2$.)']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The mean age of the $8$ people in a room is $30$. One more person comes in, and the mean age rises to $32$. How old is the new person?',
      answer: {type: 'number', value: 48},
      hint: 'Compare the total of the ages before and after.',
      solution: ['Before: the ages total $8 \\times 30 = 240$.', 'After: they total $9 \\times 32 = 288$.', 'The new person is $288 - 240 = 48$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'In a chess club the ratio of boys to girls is $3 : 5$. After $6$ more boys join, the ratio becomes $3 : 4$. How many girls are in the club?',
      answer: {type: 'number', value: 40},
      hint: 'The number of girls does not change. Call the original numbers $3k$ and $5k$.',
      solution: ['Boys $3k$, girls $5k$. After: $(3k + 6) : 5k = 3 : 4$.', 'Cross-multiply: $4(3k + 6) = 15k$, so $12k + 24 = 15k$ and $k = 8$.', 'Girls: $5k = 40$. Check: $30 : 40 = 3 : 4$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The length of a rectangle is increased by $50\\%$ and its width is decreased by $20\\%$. By what percentage does its area increase?',
      answer: {type: 'number', value: 20},
      hint: 'Area is length times width, so multiply the two multipliers.',
      solution: ['Length $\\times 1.5$, width $\\times 0.8$.', 'Area $\\times 1.5 \\times 0.8 = \\times 1.2$.', 'The area increases by $20\\%$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A boat travels $24$ km downstream in $2$ hours and returns the same $24$ km upstream in $3$ hours. What is the speed of the current, in km/h?',
      answer: {type: 'number', value: 2},
      hint: 'Downstream speed is boat plus current; upstream speed is boat minus current.',
      solution: ['Downstream: $24 \\div 2 = 12$ km/h $= b + c$.', 'Upstream: $24 \\div 3 = 8$ km/h $= b - c$.', 'Subtracting, $2c = 4$, so the current is $2$ km/h.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'In a town, $60\\%$ of the voters are women. In an election, $40\\%$ of the women and $70\\%$ of the men voted for Xavier. What percentage of all voters voted for Xavier?',
      answer: {type: 'number', value: 52},
      hint: 'Find each group’s share of all voters: a percentage of a percentage multiplies.',
      solution: ['Women are $60\\%$ of voters and $40\\%$ of them voted for Xavier: $0.6 \\times 0.4 = 0.24$, so $24\\%$ of all voters.',
        'Men are $40\\%$ of voters and $70\\%$ of them voted for Xavier: $0.4 \\times 0.7 = 0.28$, so $28\\%$.',
        'Altogether $24\\% + 28\\% = 52\\%$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Pipe $A$ fills an empty tank in $4$ hours and pipe $B$ fills it in $6$ hours. A drain empties a full tank in $3$ hours. If the tank starts empty and both pipes and the drain are all open, how many hours does it take to fill?',
      answer: {type: 'number', value: 12},
      hint: 'The drain has a negative rate. Add all three rates.',
      solution: ['Rates per hour: $+\\tfrac14$, $+\\tfrac16$ and $-\\tfrac13$.', '$\\tfrac{3}{12} + \\tfrac{2}{12} - \\tfrac{4}{12} = \\tfrac{1}{12}$ of the tank per hour.', 'So it fills in $12$ hours.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Alex and Bea together can weed a garden in $3$ hours. Bea and Cal together take $4$ hours, and Alex and Cal together take $6$ hours. How many minutes would all three take working together?',
      answer: {type: 'number', value: 160},
      hint: 'Add the three pair-rates: each person is counted twice.',
      solution: ['Write $a, b, c$ for the fractions of the garden each weeds per hour: $a + b = \\tfrac13$, $b + c = \\tfrac14$, $a + c = \\tfrac16$.', 'Adding: $2(a + b + c) = \\tfrac{4 + 3 + 2}{12} = \\tfrac34$, so $a + b + c = \\tfrac38$.', 'Together they take $\\tfrac83$ hours $= 160$ minutes.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Fresh mushrooms are $90\\%$ water by mass. After drying they are only $60\\%$ water. How many kilograms of dried mushrooms are obtained from $20$ kg of fresh mushrooms?',
      answer: {type: 'number', value: 5},
      hint: 'The water changes but the solid part does not. How much solid is there?',
      solution: ['Fresh: $10\\%$ of $20$ kg is solid, so $2$ kg of solid.', 'Dried: the same $2$ kg is now $40\\%$ of the mass.', 'Mass $= 2 \\div 0.4 = 5$ kg. (Surprisingly little: a famous “paradox”.)']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'A bag holds red and blue beads in the ratio $2 : 5$. Six red beads are removed and six blue beads are added, and the ratio becomes $1 : 4$. How many beads are in the bag now?',
      answer: {type: 'number', value: 70},
      hint: 'Call the original numbers $2k$ and $5k$. Notice that the total does not change.',
      solution: ['After: $(2k - 6) : (5k + 6) = 1 : 4$, so $4(2k - 6) = 5k + 6$.', '$8k - 24 = 5k + 6$, so $k = 10$: originally $20$ red and $50$ blue.', 'Now $14$ red and $56$ blue ($14 : 56 = 1 : 4$), so $70$ beads.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Car $A$ leaves a town at 9:00 and drives along a straight road at $60$ km/h. Car $B$ leaves the same town at 10:00 and follows the same road at $80$ km/h. How many kilometres from the town does $B$ catch up with $A$?',
      answer: {type: 'number', value: 240},
      hint: 'When $B$ sets off, how far ahead is $A$? $B$ closes the gap at the difference of the speeds.',
      solution: ['At 10:00, $A$ is $60$ km ahead.', '$B$ gains $80 - 60 = 20$ km every hour, so it needs $60 \\div 20 = 3$ hours.', 'In $3$ hours $B$ travels $3 \\times 80 = 240$ km (and $A$ has driven $4 \\times 60 = 240$ km).']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Sharing in a ratio: from the total, from a difference, or from one share
      id: 'g-share', level: 1,
      make(r) {
        const three = r.chance(0.4);
        let parts;
        do { parts = Array.from({length: three ? 3 : 2}, () => r.int(1, 9)); }
        while ((three ? gcd3(...parts) : gcd(...parts)) !== 1 || new Set(parts).size < parts.length);
        const k = r.int(3, 20), sum = parts.reduce((a, b) => a + b, 0);
        const ctx = r.pick(SHARE);
        const who = r.pickN(NAMES, parts.length);
        const mode = three ? r.pick(['total', 'one']) : r.pick(['total', 'diff', 'one']);
        const i = r.int(0, parts.length - 1);
        let j = r.int(0, parts.length - 1);
        if (j === i) j = (i + 1) % parts.length;
        const intro = `${and(who)} share some ${ctx.what} in the ratio $${ratio(parts)}$.`;
        if (mode === 'total') {
          return {
            calc: false,
            prompt: `${and(who)} share ${ctx.of(k * sum)} in the ratio $${ratio(parts)}$. How many${ctx.unit ? ' pounds' : ''} does ${who[i]} receive?`,
            answer: {type: 'number', value: k * parts[i]},
            hint: 'Add the parts to find how many equal parts there are, then find one part.',
            solution: [`There are $${parts.join(' + ')} = ${sum}$ equal parts.`, `One part is $${k * sum} \\div ${sum} = ${k}$.`, `${who[i]} has $${parts[i]}$ parts: $${parts[i]} \\times ${k} = ${k * parts[i]}$.`]
          };
        }
        if (mode === 'diff') {
          const [big, small] = parts[0] > parts[1] ? [0, 1] : [1, 0];
          const d = parts[big] - parts[small];
          return {
            calc: false,
            prompt: `${intro} ${who[big]} receives ${ctx.of(k * d)} more than ${who[small]}. How many${ctx.unit ? ' pounds' : ''} are shared altogether?`,
            answer: {type: 'number', value: k * sum},
            hint: 'The difference is a whole number of parts. How many?',
            solution: [`The difference is $${parts[big]} - ${parts[small]} = ${d}$ part${d === 1 ? '' : 's'}, worth $${k * d}$.`, `So one part is $${k * d} \\div ${d} = ${k}$.`, `Altogether there are $${sum}$ parts: $${sum} \\times ${k} = ${k * sum}$.`]
          };
        }
        return {
          calc: false,
          prompt: `${intro} ${who[i]} receives ${ctx.of(k * parts[i])}. How many${ctx.unit ? ' pounds' : ''} does ${who[j]} receive?`,
          answer: {type: 'number', value: k * parts[j]},
          hint: `${who[i]}’s share is $${parts[i]}$ parts. Find one part first.`,
          solution: [`${who[i]} has $${parts[i]}$ parts worth $${k * parts[i]}$, so one part is $${k}$.`, `${who[j]} has $${parts[j]}$ parts: $${parts[j]} \\times ${k} = ${k * parts[j]}$.`]
        };
      }
    },
    {
      // a : b and b : c joined through b; ask one group from the total, or a/c
      id: 'g-combine', level: 2,
      make(r) {
        let p, q, s, t;
        do { p = r.int(1, 9); q = r.int(2, 9); s = r.int(2, 9); t = r.int(1, 9); }
        while (gcd(p, q) !== 1 || gcd(s, t) !== 1 || q === s || p === q || s === t);
        const L = lcm(q, s);
        let A = p * (L / q), B = L, C = t * (L / s);
        const g = gcd3(A, B, C); A /= g; B /= g; C /= g;
        const ctx = r.pick(TRIO);
        const N = A + B + C;
        if (r.chance(0.35) || N > 60) {
          return {
            calc: false,
            prompt: `If $a : b = ${p} : ${q}$ and $b : c = ${s} : ${t}$, find the value of $\\dfrac{a}{c}$.`,
            answer: {type: 'number', value: A / C, exact: `${A / gcd(A, C)}/${C / gcd(A, C)}`},
            hint: 'Scale both ratios so that $b$ has the same number of parts in each.',
            solution: [`$\\text{lcm}(${q}, ${s}) = ${L}$, so $a : b = ${p * L / q} : ${L}$ and $b : c = ${L} : ${t * L / s}$.`,
              `So $a : b : c = ${ratio([A, B, C])}$.`, `$\\dfrac{a}{c} = ${frac(A, C)}$.`]
          };
        }
        const k = r.int(2, Math.max(2, Math.floor(240 / N)));
        const ask = r.pick(['a', 'c']);
        return {
          calc: false,
          prompt: `Among the ${ctx.thing}, the ratio of ${ctx.a} to ${ctx.b} is $${p} : ${q}$ and the ratio of ${ctx.b} to ${ctx.c} is $${s} : ${t}$. There are $${k * N}$ of these three kinds in total. How many are ${ask === 'a' ? ctx.a : ctx.c}?`,
          answer: {type: 'number', value: k * (ask === 'a' ? A : C)},
          hint: `Make the number of parts for ${ctx.b} the same in both ratios.`,
          solution: [`$\\text{lcm}(${q}, ${s}) = ${L}$, so the ratios become $${p * L / q} : ${L}$ and $${L} : ${t * L / s}$.`,
            `Joined (and simplified): ${ctx.a} : ${ctx.b} : ${ctx.c} $= ${ratio([A, B, C])}$, which is $${N}$ parts.`,
            `One part is $${k * N} \\div ${N} = ${k}$, so there are $${ask === 'a' ? A : C} \\times ${k} = ${k * (ask === 'a' ? A : C)}$ ${ask === 'a' ? ctx.a : ctx.c}.`]
        };
      }
    },
    {
      // Two successive percentage changes as one multiplier
      id: 'g-successive', level: 2,
      make(r) {
        let x, y, ux, uy, m;
        do {
          x = r.pick([10, 20, 25, 30, 40, 50, 60]); y = r.pick([10, 20, 25, 30, 40, 50]);
          ux = r.chance(0.6); uy = r.chance(0.35);
          m = (100 + (ux ? x : -x)) * (100 + (uy ? y : -y));
        } while (m % 100 !== 0 || m === 10000);
        const change = m / 100 - 100;
        const word = c => (c ? 'rises' : 'falls');
        const thing = r.pick([['The price of a phone', 'price'], ['A town’s population', 'population'], ['The value of a painting', 'value'], ['The number of members of a club', 'number']]);
        const f1 = (100 + (ux ? x : -x)) / 100, f2 = (100 + (uy ? y : -y)) / 100;
        return {
          calc: false,
          prompt: `${thing[0]} ${word(ux)} by $${x}\\%$, and then the new ${thing[1]} ${word(uy)} by $${y}\\%$. By what percentage is the final ${thing[1]} ${change > 0 ? 'higher' : 'lower'} than the original?`,
          answer: {type: 'number', value: Math.abs(change)},
          hint: 'Write each change as a multiplier, then multiply.',
          solution: [`The multipliers are $${f1}$ and $${f2}$.`, `$${f1} \\times ${f2} = ${m / 10000}$.`, `So the ${thing[1]} is $${Math.abs(change)}\\%$ ${change > 0 ? 'higher' : 'lower'}.`]
        };
      }
    },
    {
      // Reverse percentage: find the original from the new value
      id: 'g-reverse', level: 2,
      make(r) {
        let O, p, up, F;
        do {
          O = r.int(3, 40) * 10; p = r.pick([5, 10, 15, 20, 25, 30, 40, 60, 75]); up = r.chance(0.45);
          F = O * (100 + (up ? p : -p)) / 100;
        } while (!Number.isInteger(F));
        const story = up
          ? r.pick([`After a $${p}\\%$ pay rise, Mina earns £$${F}$ a week. How many pounds did she earn a week before the rise?`,
            `A shop adds $${p}\\%$ to the price it pays for a lamp and sells it for £$${F}$. How many pounds did the shop pay?`,
            `After growing by $${p}\\%$, a herd has $${F}$ goats. How many goats were there before?`])
          : r.pick([`In a sale with $${p}\\%$ off, a bike costs £$${F}$. What was its price in pounds before the sale?`,
            `After losing $${p}\\%$ of its value, a car is worth £$${F}$. What was it worth in pounds before?`,
            `A reservoir has lost $${p}\\%$ of its water and now holds $${F}$ million litres. How many million litres did it hold at first?`]);
        const mult = (100 + (up ? p : -p)) / 100;
        return {
          calc: false,
          prompt: story,
          answer: {type: 'number', value: O},
          hint: `The new amount is $${100 + (up ? p : -p)}\\%$ of the original. Divide, do not subtract.`,
          solution: [`The original $P$ was multiplied by $${mult}$: $${mult}P = ${F}$.`, `$P = ${F} \\div ${mult} = ${O}$.`, `Check: $${O} \\times ${mult} = ${F}$.`]
        };
      }
    },
    {
      // Two workers together (or a tap against a drain)
      id: 'g-work', level: 2,
      make(r) {
        let a, b, drain, T;
        do {
          a = r.int(2, 12); b = r.int(2, 15); drain = r.chance(0.3);
          T = drain ? (b > a ? 60 * a * b / (b - a) : NaN) : 60 * a * b / (a + b);
        } while (a === b || !Number.isInteger(T) || T > 60 * 40);
        const hours = T % 60 === 0;
        const ans = hours ? T / 60 : T;
        const unit = hours ? 'hours' : 'minutes';
        if (drain) {
          return {
            calc: false,
            prompt: `A tap fills an empty bath in $${a}$ hours. With the plug out, a full bath empties in $${b}$ hours. If the tap is on and the plug is out, how many ${unit} does it take to fill the empty bath?`,
            answer: {type: 'number', value: ans},
            hint: 'The plug-hole works against the tap: subtract its rate.',
            solution: [`Rates per hour: $+\\tfrac{1}{${a}}$ and $-\\tfrac{1}{${b}}$.`, `Net rate: $\\tfrac{1}{${a}} - \\tfrac{1}{${b}} = ${frac(b - a, a * b)}$ of the bath per hour.`, `Time $= ${frac(a * b, b - a)}$ hours${hours ? '' : ` $= ${T}$ minutes`}.`]
          };
        }
        const job = r.pick(JOBS);
        return {
          calc: false,
          prompt: `${job.who[0]} can ${job.task} in $${a}$ hours and ${job.who[1]} can do it in $${b}$ hours. How many ${unit} do they take working together?`,
          answer: {type: 'number', value: ans},
          hint: 'Add the fractions of the job each person does in one hour.',
          solution: [`Rates: $\\tfrac{1}{${a}} + \\tfrac{1}{${b}} = ${frac(a + b, a * b)}$ of the job per hour.`, `Time $= ${frac(a * b, a + b)}$ hours${hours ? '' : ` $= ${T}$ minutes`}.`, 'Check: it is less than the faster person’s time alone, as it must be.']
        };
      }
    },
    {
      // Average speed for a there-and-back journey
      id: 'g-avg-speed', level: 2,
      make(r) {
        let u, v, H;
        do { u = r.int(3, 20) * (r.chance(0.5) ? 1 : 2); v = r.int(3, 20) * (r.chance(0.5) ? 1 : 3); H = 2 * u * v / (u + v); }
        while (u === v || !Number.isInteger(H));
        const d = lcm(u, v) * r.int(1, 2);
        const tr = Math.max(u, v) > 25 ? TRIPS[1] : r.pick([TRIPS[0], TRIPS[2], TRIPS[3]]);
        return {
          calc: false,
          prompt: `${tr.name} ${tr.verb} $${d}$ km from home to a lake at $${u}$ km/h and comes back along the same route at $${v}$ km/h. What is ${tr.name}’s average speed for the whole trip, in km/h?`,
          answer: {type: 'number', value: H},
          hint: 'Average speed is total distance over total time. Do not average the two speeds.',
          solution: [`Times: $${d} \\div ${u} = ${d / u}$ h and $${d} \\div ${v} = ${d / v}$ h, so $${d / u + d / v}$ h in all.`, `Distance: $${2 * d}$ km.`, `Average speed $= ${2 * d} \\div ${d / u + d / v} = ${H}$ km/h.`]
        };
      }
    },
    {
      // Weighted averages: two groups, or a person joining
      id: 'g-weighted', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          let n1, n2, m1, m2, M;
          do { n1 = r.int(2, 30); n2 = r.int(2, 30); m1 = r.int(50, 90); m2 = r.int(50, 95); M = (n1 * m1 + n2 * m2) / (n1 + n2); }
          while (m1 === m2 || n1 === n2 || !Number.isInteger(M));
          const [g1, g2, unit, event] = r.pick([['boys', 'girls', 'marks', 'test'], ['adults', 'children', 'points', 'quiz'], ['Year 7 students', 'Year 8 students', 'marks', 'maths challenge']]);
          return {
            calc: false,
            prompt: `In a ${event}, $${n1}$ ${g1} scored a mean of $${m1}$ ${unit} and $${n2}$ ${g2} scored a mean of $${m2}$ ${unit}. What was the mean score of all $${n1 + n2}$ of them?`,
            answer: {type: 'number', value: M},
            hint: 'Find the total score of each group, then divide by the number of people.',
            solution: [`Totals: $${n1} \\times ${m1} = ${n1 * m1}$ and $${n2} \\times ${m2} = ${n2 * m2}$.`, `All together: $${n1 * m1 + n2 * m2} \\div ${n1 + n2} = ${M}$.`]
          };
        }
        let n, A, B, x;
        do { n = r.int(4, 15); A = r.int(10, 40); B = A + r.nonzero(-4, 4); x = (n + 1) * B - n * A; } while (x < 8 || x > 70);
        const club = r.pick(['team', 'choir', 'book club', 'chess club']);
        return {
          calc: false,
          prompt: `The mean age of the $${n}$ members of a ${club} is $${A}$. A new member joins, and the mean age becomes $${B}$. How old is the new member?`,
          answer: {type: 'number', value: x},
          hint: 'Compare the total of all the ages before and after.',
          solution: [`Before: $${n} \\times ${A} = ${n * A}$.`, `After: $${n + 1} \\times ${B} = ${(n + 1) * B}$.`, `The new member is $${(n + 1) * B} - ${n * A} = ${x}$.`]
        };
      }
    },
    {
      // Meeting head-on (sum of speeds) or catching up (difference of speeds)
      id: 'g-meet', level: 1,
      make(r) {
        if (r.chance(0.5)) {
          let u, v, T, D;
          do { u = r.int(2, 12) * 5; v = r.int(2, 12) * 5; T = r.pick([20, 30, 40, 45, 90, 120, 150, 180]); D = (u + v) * T / 60; } while (!Number.isInteger(D) || u === v);
          return {
            calc: false,
            prompt: `Two towns are $${D}$ km apart. A bus leaves one town at $${u}$ km/h and, at the same moment, a lorry leaves the other at $${v}$ km/h, driving towards each other on the same road. After how many minutes do they meet?`,
            answer: {type: 'number', value: T},
            hint: 'Moving towards each other, they close the gap at the sum of their speeds.',
            solution: [`The gap closes at $${u} + ${v} = ${u + v}$ km/h.`, `Time $= ${D} \\div ${u + v}$ hours $= ${T}$ minutes.`]
          };
        }
        let u, v, h, t;
        do { u = r.int(3, 12) * 5; v = u + r.int(1, 6) * 5; h = r.int(1, 3); t = u * h / (v - u); } while (!Number.isInteger(t) || t > 8);
        return {
          calc: false,
          prompt: `A van leaves a depot at $${u}$ km/h. Exactly $${h}$ hour${h === 1 ? '' : 's'} later a car leaves the same depot along the same road at $${v}$ km/h. How many kilometres from the depot does the car catch up with the van?`,
          answer: {type: 'number', value: v * t},
          hint: 'How far ahead is the van when the car starts? The car closes that gap at the difference of the speeds.',
          solution: [`When the car starts, the van is $${u} \\times ${h} = ${u * h}$ km ahead.`, `The car gains $${v - u}$ km/h, so it needs $${u * h} \\div ${v - u} = ${t}$ hour${t === 1 ? '' : 's'}.`, `Distance: $${v} \\times ${t} = ${v * t}$ km.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Equal parts',
        layout: 'split',
        figure: {view: [-1.6, 7.6, -1.2, 4.6], equal: true},
        beats: [
          {say: 'Contest ratio problems are really problems about equal parts. Ann and Ben share 150 pounds in the ratio two to three.',
            do: [{title: 'A ratio is equal parts'}, {text: 'Share £$150$ in the ratio $2 : 3$'},
              {draw: [...boxes([[2, 'blue'], [3, 'green']], 1.2, 1.1, 1, 0, 'bx'), {label: [-0.2, 1.55], text: 'Ann', anchor: 'e', color: 'blue'}]}]},
          {say: 'Draw a bar. Ann gets two equal boxes and Ben gets three, so there are five boxes in total.',
            do: [{math: '2 + 3 = 5 \\text{ parts}', id: 'p'}, {draw: [{label: [3.6, 0.6], text: 'Ben', anchor: 'n', color: 'green'}, ...brace(0, 6, 2.4, '£$150$')]}]},
          {say: 'Five boxes hold 150 pounds, so one box is worth 30 pounds. Everything follows from that one box.',
            do: [{math: '1 \\text{ part} = 150 \\div 5 = 30', id: 'one'}, {box: 'one'}, {draw: inBoxes(5, 1.2, 1.55, '$30$')}]},
          {say: 'Ann gets two boxes, which is 60 pounds, and Ben gets three, which is 90. Check: they add up to 150.',
            do: [{math: '\\text{Ann } 60, \\quad \\text{Ben } 90', id: 'ans'}, {highlight: 'bx0'}, {highlight: 'bx1'}]},
          {say: 'You might be told the total, or the difference between two shares, or just one share. Whatever you get, first ask: what is one part worth?',
            do: [{text: 'Total, difference or one share: find **one part** first', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Combining ratios',
        layout: 'split',
        figure: {view: [-1.4, 7.2, -0.6, 4.8], equal: true},
        beats: [
          {say: 'Now a two step ratio. a to b is two to three, and b to c is four to five. What is a to c?',
            do: [{title: 'Combining ratios'}, {math: 'a : b = 2 : 3', id: 'r1'}, {math: 'b : c = 4 : 5', id: 'r2'}]},
          {say: 'The trouble is that b is three parts in one ratio but four parts in the other. The parts are different sizes, so we cannot just glue them together.',
            do: [{math: 'a : b : c \\neq 2 : 3 : 5', id: 'bad'}, {strike: 'bad'}]},
          {say: 'Make b the same in both. The lowest common multiple of three and four is twelve.',
            do: [{replace: 'r1', math: 'a : b = 8 : 12'}, {replace: 'r2', math: 'b : c = 12 : 15'}]},
          {say: 'Now one part means the same thing everywhere. So a to b to c is eight to twelve to fifteen.',
            do: [{math: 'a : b : c = 8 : 12 : 15', id: 'abc'},
              {draw: [{rect: [[0, 3.4], 3.2, 0.8], color: 'blue', fill: true, label: '$8$'}, {label: [-0.25, 3.8], text: '$a$', anchor: 'e', color: 'blue'},
                {rect: [[0, 2.0], 4.8, 0.8], color: 'green', fill: true, label: '$12$', id: 'bbar'}, {label: [-0.25, 2.4], text: '$b$', anchor: 'e', color: 'green'},
                {rect: [[0, 0.6], 6.0, 0.8], color: 'pink', fill: true, label: '$15$'}, {label: [-0.25, 1.0], text: '$c$', anchor: 'e', color: 'pink'}]}]},
          {say: 'So a to c is eight to fifteen. The shared quantity, b, was the bridge between the two ratios.',
            do: [{math: 'a : c = 8 : 15', id: 'ac'}, {box: 'ac'}, {highlight: 'bbar'}]}
        ]
      },
      {
        chapter: 'Percentages as multipliers',
        layout: 'board',
        beats: [
          {say: 'Percentages are easiest as multipliers. A rise of twenty per cent means multiply by one point two. A fall of twenty per cent means multiply by nought point eight.',
            do: [{title: 'Percentages are multipliers'}, {math: '+20\\% \\;\\to\\; \\times 1.2 \\qquad -20\\% \\;\\to\\; \\times 0.8', id: 'm'}]},
          {say: 'So a rise of twenty per cent followed by a fall of twenty per cent is one point two times nought point eight, which is nought point nine six.',
            do: [{math: '\\times 1.2 \\times 0.8 = \\times 0.96', id: 'mm'}]},
          {say: 'The price ends four per cent lower, not back where it started. The fall acts on a bigger amount than the rise did.',
            do: [{text: 'Overall: $4\\%$ **lower**', tone: 'good'}, {box: 'mm'}]},
          {say: 'Reverse percentages run the multiplier backwards. After a twenty five per cent discount, a jacket costs 60 pounds. So 60 is nought point seven five of the original.',
            do: [{clear: 'board'}, {title: 'Reverse percentages'}, {math: '0.75 \\times P = 60', id: 'rv'}]},
          {say: 'Divide by the multiplier. Do not take twenty five per cent of 60 and add it on. The original price was 80 pounds.',
            do: [{math: 'P = 60 \\div 0.75 = 80', id: 'rv2'}, {box: 'rv2'}, {math: '60 + 15 = 75', id: 'wrong', note: 'wrong: $25\\%$ of the wrong price'}, {strike: 'wrong'}]}
        ]
      },
      {
        chapter: 'Mixtures and averages',
        layout: 'split',
        figure: {view: [14, 51, -3, 3]},
        beats: [
          {say: 'Mix 300 grams of a twenty per cent salt solution with 200 grams of a forty five per cent solution. How strong is the mixture?',
            do: [{title: 'Weighted averages'}, {text: '$300$ g at $20\\%$ with $200$ g at $45\\%$'},
              {draw: [{seg: [[16, 0], [49, 0]], color: 'white'}, {point: [20, 0], id: 'p20', color: 'blue', label: '$20$', anchor: 's'}, {point: [45, 0], id: 'p45', color: 'green', label: '$45$', anchor: 's'},
                {label: [20, 0.9], text: '$300$ g', color: 'blue'}, {label: [45, 0.9], text: '$200$ g', color: 'green'}]}]},
          {say: 'Add the totals, not the percentages. There are 60 grams of salt plus 90 grams, which is 150 grams, in 500 grams of liquid. That is thirty per cent.',
            do: [{math: '\\dfrac{60 + 90}{300 + 200} = \\dfrac{150}{500} = 30\\%', id: 'mix'}, {draw: {point: [30, 0], id: 'p30', color: 'yellow', label: '$30$', anchor: 'n'}}]},
          {say: 'Look at the line. Thirty is ten away from twenty, and fifteen away from forty five. Those distances are in the ratio two to three.',
            do: [{draw: [{seg: [[20, -1.4], [30, -1.4]], color: 'blue', label: '$10$', anchor: 's'}, {seg: [[30, -1.4], [45, -1.4]], color: 'green', label: '$15$', anchor: 's'}]}, {math: '10 : 15 = 2 : 3', id: 'see'}]},
          {say: 'The masses were three to two. So the average sits closer to the heavier side, in the inverse ratio. It behaves like a see saw.',
            do: [{text: 'The average divides the gap in the **inverse** ratio of the sizes', tone: 'accent'}, {highlight: 'p30'}]},
          {say: 'Your turn. 20 boys have a mean mark of 70, and 30 girls have a mean of 80. What is the mean for the whole class?',
            do: [{clear: 'board'}, {math: '20 \\text{ at } 70, \\quad 30 \\text{ at } 80', id: 'cl'}, {try: 'Find the mean mark of all $50$ students.', seconds: 7}]},
          {say: 'The totals are 1400 and 2400, so 3800 marks over 50 students. The class mean is 76, closer to the girls, because there are more of them.',
            do: [{answer: '$\\dfrac{1400 + 2400}{50} = 76$'}]}
        ]
      },
      {
        chapter: 'Speed, distance, time',
        layout: 'board',
        beats: [
          {say: 'A cyclist rides 30 kilometres at 15 kilometres per hour, then comes back at 10 kilometres per hour. What is her average speed?',
            do: [{title: 'Average speed'}, {text: '$30$ km out at $15$ km/h, back at $10$ km/h'}]},
          {say: 'It is tempting to say twelve and a half, halfway between the two speeds. That is the trap.',
            do: [{math: '\\frac{15 + 10}{2} = 12.5', id: 'trap', note: 'wrong'}, {strike: 'trap'}]},
          {say: 'Average speed is total distance over total time. The trip out takes two hours, and the trip back takes three.',
            do: [{math: '30 \\div 15 = 2 \\text{ h}, \\qquad 30 \\div 10 = 3 \\text{ h}', id: 't'}]},
          {say: 'That is 60 kilometres in five hours, so 12 kilometres per hour. She spends longer at the slow speed, which pulls the average down.',
            do: [{math: '\\dfrac{60}{5} = 12 \\text{ km/h}', id: 'av'}, {box: 'av'}]},
          {say: 'One more rule. Two objects moving towards each other close the gap at the sum of their speeds. Moving the same way, the gap closes at the difference.',
            do: [{list: ['Towards each other: **add** the speeds', 'Chasing: **subtract** the speeds']}]}
        ]
      },
      {
        chapter: 'Work rates',
        layout: 'split',
        figure: {view: [-0.6, 7.8, -1.6, 3.6], equal: true},
        beats: [
          {say: 'A can do a job in six hours. B can do the same job in three hours. How long do they take working together?',
            do: [{title: 'Working together'}, {text: '$A$: $6$ hours. $B$: $3$ hours. Together?'},
              {draw: [{rect: [[0, 0.6], 7.2, 1.2], color: 'muted', id: 'job'}, {label: [3.6, 2.4], text: 'one job'}]}]},
          {say: 'Do not add the times, and do not average them. Add the rates. Each hour, A does one sixth of the job and B does one third.',
            do: [{math: '\\tfrac16 + \\tfrac13 = \\tfrac12 \\text{ job per hour}', id: 'rate'}]},
          {say: 'Cut the job into six equal pieces. In one hour, A does one piece and B does two. That is three pieces an hour.',
            do: [{draw: [...boxes([[1, 'blue'], [2, 'green'], [3, 'muted']], 1.2, 1.2, 0.6, 0, 'w'), {label: [0.6, 0.1], text: '$A$', anchor: 'n', color: 'blue'}, {label: [2.4, 0.1], text: '$B$', anchor: 'n', color: 'green'}]}]},
          {say: 'Six pieces at three pieces an hour takes two hours. Together they are faster than either one alone, as they should be.',
            do: [{math: '6 \\div 3 = 2 \\text{ hours}', id: 'two'}, {box: 'two'}]},
          {say: 'In general, two workers who take a hours and b hours need a times b over a plus b together. Here, 18 over 9 is 2. A drain simply has a negative rate.',
            do: [{clear: 'board'}, {math: 'T = \\dfrac{ab}{a + b} = \\dfrac{6 \\times 3}{6 + 3} = 2', id: 'gen'}, {text: 'A drain has a **negative** rate', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. In a ratio, find what one part is worth. To combine two ratios, make the shared quantity match first.',
            do: [{title: 'Recap'}, {list: ['Ratio: find **one part**', 'Combine: match the bridge quantity']}]},
          {say: 'Turn percentages into multipliers. Successive changes multiply, and to reverse a change, divide by the multiplier.',
            do: [{list: ['Percentages: multiply; reverse by dividing']}]},
          {say: 'For averages and mixtures, add the totals. For speed, use total distance over total time. For work, add the rates, never the times.',
            do: [{list: ['Averages: add totals', 'Speed: total distance ÷ total time', 'Work: add **rates**']}, {text: 'Now try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
