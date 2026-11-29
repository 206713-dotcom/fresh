// Ratio, proportion and scale (0580 C1.11/E1.11, 0607 C1.10/E1.10): simplest form (two and three parts, mixed
// units, the form 1 : n), sharing in a ratio (from a total, one share or a difference), proportional reasoning
// in context (recipes, the unitary method, best value, a simple "more workers, less time" case) and map scales.
// Rates and speed are left to `rates-time`, algebraic direct/inverse proportion (E2.8) to `vary`, scale
// drawings with bearings to `bearings`, and similar shapes to `similarity`.
import {tex, gcd, lcm, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const NAMES = ['Amir', 'Bea', 'Chen', 'Dina', 'Eli', 'Femi', 'Grace', 'Hari', 'Isla', 'Jon', 'Kemi', 'Leo', 'Mia',
  'Nadia', 'Omar', 'Priya', 'Sam', 'Tariq', 'Uma', 'Zara'];
/** "A and B", "A, B and C". */
const and = list => (list.length < 3 ? list.join(' and ') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);
/** [2, 3, 4] → '2 : 3 : 4' (TeX or plain). */
const ratio = parts => parts.join(' : ');
/** Cents as a TeX/rich dollar amount: 240 → \$2.40. */
const money = c => `\\$${(c / 100).toFixed(2)}`;
/** Two different whole numbers in lo…hi with no common factor. */
function coprimePair(r, lo, hi) {
  let a, b;
  do { a = r.int(lo, hi); b = r.int(lo, hi); } while (a === b || gcd(a, b) !== 1);
  return [a, b];
}

/** One row of a comparison bar model: n boxes of width w from x = 0, its name on the left. */
function barRow(name, n, y, w, color, h = 1) {
  const items = [{rect: [[0, y], n * w, h], color, fill: true}];
  const pts = [];
  for (let i = 1; i < n; i++) pts.push(...(i % 2 ? [[i * w, y], [i * w, y + h]] : [[i * w, y + h], [i * w, y]]));
  if (pts.length === 2) items.push({seg: pts, color});
  else if (pts.length) items.push({poly: pts, open: true, color});      // dividers drawn as one zigzag along the edges
  items.push({label: [-0.25, y + h / 2], text: name, anchor: 'w', color});
  return items;
}
/** Boxes of one bar: groups [[count, colour], …], each box w wide and h tall, starting at x = 0. */
function boxes(groups, w, h, y = 0) {
  const out = [];
  let i = 0;
  for (const [n, color] of groups) for (let k = 0; k < n; k++, i++) out.push({rect: [[i * w, y], w, h], color, fill: true});
  return out;
}
/** A bracket over x0…x1 at height y with a label above it (the total of a bar). */
const brace = (x0, x1, y, text) => [{seg: [[x0, y], [x1, y]], color: 'white'}, {seg: [[x0, y - 0.22], [x0, y + 0.22]], color: 'white'},
  {seg: [[x1, y - 0.22], [x1, y + 0.22]], color: 'white'}, {label: [(x0 + x1) / 2, y + 0.08], text, anchor: 'n'}];
/** Labels at box centres. */
const inBoxes = (n, w, y, text, color = 'white') => Array.from({length: n}, (_, i) => ({label: [(i + 0.5) * w, y], text, color}));
/** One rung of the vertical double number line (people on the left, flour on the right). */
const rung = (y, people, flour, color = 'white') => [{seg: [[1.3, y], [1.7, y]], color: 'white'}, {seg: [[4.3, y], [4.7, y]], color: 'white'},
  {seg: [[1.7, y], [4.3, y]], color: 'muted', dashed: true},
  {label: [1.15, y], text: `$${people}$`, anchor: 'w', color}, {label: [4.85, y], text: `$${flour}$`, anchor: 'e', color}];

/** Practice-card map: two places joined by a dashed line, with the scale in the corner. */
const mapFigure = (cm, scale) => ({view: [-0.5, 7.1, -0.5, 4.4], equal: true, items: [
  {rect: [[0, 0], 6.6, 3.9], color: 'muted'},
  {seg: [[1.2, 1.6], [1.2 + cm, 1.6]], color: 'orange', dashed: true, label: `$${cm}$ cm`, anchor: 'n'},
  {point: [1.2, 1.6], label: 'Ashby', anchor: 's', color: 'white'}, {point: [1.2 + cm, 1.6], label: 'Brook', anchor: 's', color: 'white'},
  {label: [4.9, 0.45], text: `Scale $${scale}$`}]});

// Contexts for g-simplify.
const SIMPLIFY2 = [
  b => `Write the ratio $${ratio(b)}$ in its simplest form.`,
  b => `Simplify the ratio $${ratio(b)}$.`,
  b => `A choir has $${b[0]}$ girls and $${b[1]}$ boys. Write the ratio of girls to boys in its simplest form.`,
  b => `A fruit bowl holds $${b[0]}$ apples and $${b[1]}$ pears. Write the ratio of apples to pears in its simplest form.`,
  b => `Pink paint is mixed from $${b[0]}$ ml of red paint and $${b[1]}$ ml of white paint. Write the ratio of red paint to white paint in its simplest form.`
];
const SIMPLIFY3 = [
  b => `Write $${ratio(b)}$ in its simplest form.`,
  b => `A bag holds $${b[0]}$ red, $${b[1]}$ blue and $${b[2]}$ green beads. Write the ratio red : blue : green in its simplest form.`
];
// Contexts for g-given-part.
const PAIRS = [
  {intro: 'At an animal shelter, the ratio of cats to dogs is', x: 'cats', y: 'dogs', all: 'cats and dogs'},
  {intro: 'In a youth club, the ratio of boys to girls is', x: 'boys', y: 'girls', all: 'children'},
  {intro: 'In an orchard, the ratio of apple trees to pear trees is', x: 'apple trees', y: 'pear trees', all: 'trees'},
  {intro: 'In a car park, the ratio of red cars to silver cars is', x: 'red cars', y: 'silver cars', all: 'red and silver cars'}
];
// Contexts for g-change: the `fixed` group stays the same size.
const CHANGE = [
  {fixed: 'boys', change: 'girls', place: 'in a youth club', up: 'join the club', down: 'leave the club'},
  {fixed: 'red counters', change: 'blue counters', place: 'in a bag', up: 'are put into the bag', down: 'are taken out of the bag'},
  {fixed: 'fiction books', change: 'non-fiction books', place: 'on a library shelf', up: 'are added to the shelf', down: 'are taken off the shelf'}
];
// Contexts for g-map (map → real).
const MAP_THINGS = [
  [d => `On the map, two villages are $${d}$ cm apart.`, 'distance between the villages'],
  [d => `A footpath is $${d}$ cm long on the map.`, 'length of the footpath'],
  [d => `A lake is $${d}$ cm long on the map.`, 'length of the lake'],
  [d => `A straight road is $${d}$ cm long on the map.`, 'length of the road']
];

export default {
  id: 'ratio',
  title: 'Ratio, proportion and scale',
  unit: 'number',
  tier: 'core',
  requires: ['fractions'],
  syllabus: {'0580': ['C1.11', 'E1.11'], '0607': ['C1.10', 'E1.10']},
  summary: 'Simplify ratios, share amounts in a given ratio, scale recipes, find the best buy and use map scales.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Ratios are how recipes are scaled up, how a whole town fits onto a map, and how people share money fairly. Once you can find the value of **one part**, almost every ratio problem becomes a division and a multiplication.',
    sections: [
      {
        title: 'What a ratio means, and simplifying',
        body: [
          'A **ratio** compares the sizes of two or more quantities. A drink made with $1$ cup of squash to $4$ cups of water has squash and water in the ratio $1 : 4$. The order matters: water to squash is $4 : 1$.',
          'To **simplify** a ratio, divide every part by the same number, just as you simplify a fraction. Dividing by the highest common factor does it in one step: $12 : 18 = 2 : 3$ (divide by $6$) and $20 : 30 : 40 = 2 : 3 : 4$ (divide by $10$). A ratio is in its simplest form when its parts are whole numbers with no common factor.',
          'The quantities must be in the **same units** first: $45$ cm $: 1.5$ m becomes $45 : 150$, which is $3 : 10$. If a ratio contains decimals, multiply every part to make whole numbers: $1.5 : 2 = 3 : 4$.',
          'Sometimes you are asked for the form $1 : n$. Divide both parts by the first one: $5 : 8 = 1 : 1.6$. Here $n$ does not have to be a whole number.'
        ],
        tip: 'Write the parts in the order the question uses: "girls to boys" means the number of girls comes first.'
      },
      {
        title: 'Sharing in a given ratio',
        body: [
          'To share $\\$150$ in the ratio $2 : 3$, picture a bar cut into $2 + 3 = 5$ equal parts. Two parts go to the first person and three to the second.',
          'The whole bar is $\\$150$, so **one part** is $\\$150 \\div 5 = \\$30$. The shares are $2 \\times \\$30 = \\$60$ and $3 \\times \\$30 = \\$90$, and they add up to $\\$150$, which checks the answer.',
          'It works backwards too. If you know one share, or the difference between two shares, work out how many parts that is, and find one part from it. In the ratio $2 : 5$, if the larger share is $\\$12$ more than the smaller, then $3$ parts are worth $\\$12$, so one part is $\\$4$.',
          'As a fraction, a share uses the **total** number of parts: in the ratio $2 : 3$ the first person gets $\\frac{2}{5}$ of the total, not $\\frac{2}{3}$.'
        ],
        formula: '\\text{one part} = \\text{total} \\div \\text{number of parts}',
        tip: 'Always check that the shares add up to the total. If they do not, you probably divided by a number in the ratio instead of by the total number of parts.'
      },
      {
        title: 'Proportion: recipes and best value',
        body: [
          'Two quantities are in **proportion** when they change by the same multiplier: twice as many people need twice as much flour. The safest method is to find the amount for **one** first (the **unitary method**), then multiply.',
          'A recipe for $4$ people uses $300$ g of flour. For $1$ person: $300 \\div 4 = 75$ g. For $6$ people: $6 \\times 75 = 450$ g.',
          'To find the **best value**, compare like with like: the cost of the same amount of each (per item, per gram, per $100$ g). A bigger pack costs more, but it can still be cheaper per gram.',
          '**Extended:** some quantities go the other way (inverse proportion): more workers finish a job in **less** time. If $4$ workers take $6$ days, $1$ worker would take $4 \\times 6 = 24$ days, so $3$ workers take $24 \\div 3 = 8$ days.'
        ],
        tip: 'Before you calculate, ask whether the answer should be bigger or smaller. More people need more flour; more workers need fewer days.'
      },
      {
        title: 'Map scales',
        body: [
          'A map scale such as $1 : 50\\,000$ means that $1$ cm on the map stands for $50\\,000$ cm in real life. Both numbers are in the **same unit**, so $1$ mm on the map also stands for $50\\,000$ mm.',
          'Map to real life: **multiply**, then convert. $3$ cm on the map is $3 \\times 50\\,000 = 150\\,000$ cm $= 1500$ m $= 1.5$ km.',
          'Real life to map: convert the real distance to centimetres first, then **divide**. $4$ km $= 400\\,000$ cm, so on the same map it is $400\\,000 \\div 50\\,000 = 8$ cm.',
          'A scale in words, like "$2$ cm to $1$ km", becomes a ratio once the units match: $2$ cm $: 100\\,000$ cm $= 1 : 50\\,000$.'
        ],
        formula: '\\text{real distance} = \\text{map distance} \\times n',
        tip: '$1$ km $= 1000$ m $= 100\\,000$ cm. On a $1 : 100\\,000$ map, every centimetre is exactly $1$ km.'
      }
    ],
    keyFacts: [
      {label: 'Simplify: divide every part by the HCF', tex: '20 : 30 : 40 = 2 : 3 : 4'},
      {label: 'Sharing in the ratio $a : b$', tex: '\\text{one part} = \\dfrac{\\text{total}}{a + b}'},
      {label: 'Fraction of the total for the first share', tex: '\\dfrac{a}{a + b} \\times \\text{total}'},
      {label: 'Unitary method: find one, then multiply', tex: '\\text{amount for } n = n \\times \\text{amount for } 1'},
      {label: 'Map scale $1 : n$', tex: '\\text{real distance} = \\text{map distance} \\times n'},
      {label: 'Length units for scales', tex: '1\\text{ km} = 1000\\text{ m} = 100\\,000\\text{ cm}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Simplifying with different units',
      level: 1,
      question: 'Write $750$ g $: 2$ kg in its simplest form.',
      steps: [
        {text: 'The units are different, so change them to the same unit first. Grams avoid decimals: $2$ kg $= 2000$ g.', tex: '750\\text{ g} : 2\\text{ kg} = 750 : 2000'},
        {text: 'Both numbers end in $0$, so divide both by $10$. Dividing **both** parts by the same number keeps the ratio the same.', tex: '750 : 2000 = 75 : 200'},
        {text: '$75$ and $200$ are both multiples of $25$, so divide both by $25$.', tex: '75 : 200 = 3 : 8'},
        {text: '$3$ and $8$ have no common factor, so this is the simplest form. Check: $3 \\times 250 = 750$ and $8 \\times 250 = 2000$.'}
      ],
      answer: '$3 : 8$'
    },
    {
      title: 'Using a map scale',
      level: 2,
      question: 'A map has a scale of $1 : 25\\,000$. A straight road is $6.8$ cm long on the map. Find the real length of the road in kilometres.',
      steps: [
        {text: 'The scale means $1$ cm on the map is $25\\,000$ cm in real life, so multiply the map length by $25\\,000$.', tex: '6.8 \\times 25\\,000 = 170\\,000\\text{ cm}'},
        {text: 'That answer is in centimetres. There are $100$ cm in a metre, so divide by $100$.', tex: '170\\,000\\text{ cm} = 1700\\text{ m}'},
        {text: 'There are $1000$ m in a kilometre, so divide by $1000$.', tex: '1700\\text{ m} = 1.7\\text{ km}'},
        {text: 'Sense check: on this map $4$ cm is $1$ km. $6.8$ cm is a little less than $8$ cm, so the road is a little less than $2$ km.'}
      ],
      answer: '$1.7$ km'
    },
    {
      title: 'Exam-style: a difference between shares',
      level: 3,
      question: 'Amir, Bea and Chen share some money in the ratio $3 : 5 : 7$. Chen receives $\\$48$ more than Amir. Work out the total amount of money they share.',
      steps: [
        {text: 'We do not know the total, but we know a difference. Chen has $7$ parts and Amir has $3$, so Chen has $4$ more parts.', tex: '7 - 3 = 4\\text{ parts}'},
        {text: 'Those $4$ parts are worth $\\$48$, so divide to find one part.', tex: '\\text{one part} = \\$48 \\div 4 = \\$12'},
        {text: 'Altogether there are $3 + 5 + 7 = 15$ parts, so multiply one part by $15$.', tex: '15 \\times \\$12 = \\$180'},
        {text: 'Check: Amir gets $3 \\times \\$12 = \\$36$ and Chen gets $7 \\times \\$12 = \\$84$. The difference is $\\$84 - \\$36 = \\$48$, as the question says.'}
      ],
      answer: '$\\$180$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Dividing the total by each number in the ratio: sharing $\\$150$ in the ratio $2 : 3$ as $150 \\div 2 = \\$75$ and $150 \\div 3 = \\$50$.',
      right: 'Add the parts first: $2 + 3 = 5$ parts, so one part is $\\$30$ and the shares are $\\$60$ and $\\$90$.',
      why: 'The numbers in a ratio are parts of the whole, not things to divide by. The check gives it away: $75 + 50 = 125$, not $150$. The shares must always add up to the total.'
    },
    {
      wrong: 'Ignoring the units: $45$ cm $: 1.5$ m $= 45 : 1.5 = 30 : 1$.',
      right: 'Use the same unit for both: $45 : 150 = 3 : 10$.',
      why: '$30 : 1$ says the first length is $30$ times the second, but $45$ cm is shorter than $1.5$ m. A ratio only compares like with like.'
    },
    {
      wrong: 'Forgetting to convert after using a map scale: $3$ cm on a $1 : 50\\,000$ map is $150\\,000$ km.',
      right: '$3 \\times 50\\,000 = 150\\,000$ **cm**, which is $1500$ m $= 1.5$ km.',
      why: 'The scale number is in the same unit as the map measurement, centimetres here. $150\\,000$ km would be more than three times round the Earth.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Write the ratio $12 : 18$ in its simplest form.',
      answer: {type: 'text', accept: ['2 : 3']},
      hint: 'Find the biggest number that divides both $12$ and $18$, and divide both parts by it.',
      solution: ['The highest common factor of $12$ and $18$ is $6$.', '$12 \\div 6 = 2$ and $18 \\div 6 = 3$, so $12 : 18 = 2 : 3$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Write $24 : 36 : 60$ in its simplest form.',
      answer: {type: 'text', accept: ['2 : 3 : 5']},
      hint: 'Find the highest common factor of all three numbers. Divide **every** part by it.',
      solution: ['The highest common factor of $24$, $36$ and $60$ is $12$.', '$24 \\div 12 = 2$, $36 \\div 12 = 3$ and $60 \\div 12 = 5$.', 'So $24 : 36 : 60 = 2 : 3 : 5$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Share \\$35 in the ratio $3 : 4$. Work out the larger share.',
      answer: {type: 'number', value: 20, unit: '$'},
      hint: 'Add the numbers in the ratio to find how many equal parts there are. Then find one part.',
      solution: ['$3 + 4 = 7$ parts altogether.', 'One part is $\\$35 \\div 7 = \\$5$.', 'The larger share is $4 \\times \\$5 = \\$20$. (The smaller is $\\$15$, and $\\$15 + \\$20 = \\$35$.)']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A class has $12$ boys and $16$ girls. What is the ratio of girls to boys, in its simplest form?',
      answer: {type: 'mcq', choices: ['$4 : 3$', '$3 : 4$', '$16 : 12$', '$4 : 7$'], correct: 0,
        why: {1: 'That is boys to girls. The question asks for girls to boys, so the number of girls comes first.',
          2: '$16 : 12$ is the right way round, but $16$ and $12$ can both still be divided by $4$.',
          3: '$4 : 7$ compares the girls with the whole class of $28$, not with the boys.'}},
      hint: 'Write the number of girls first. Then divide both numbers by their highest common factor.',
      solution: ['Girls to boys is $16 : 12$.', 'Both numbers divide by $4$: $16 : 12 = 4 : 3$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A recipe for $6$ pancakes uses $150$ g of flour. How much flour is needed for $10$ pancakes?',
      answer: {type: 'number', value: 250, unit: 'g'},
      hint: 'Work out how much flour one pancake needs first.',
      solution: ['For $1$ pancake: $150 \\div 6 = 25$ g.', 'For $10$ pancakes: $10 \\times 25 = 250$ g.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'The map has a scale of $1 : 50\\,000$. Ashby and Brook are $4$ cm apart on the map. Find the real distance between them, in kilometres.',
      figure: mapFigure(4, '1 : 50\\,000'),
      answer: {type: 'number', value: 2, unit: 'km'},
      hint: 'Multiply by the scale number to get centimetres. Then convert: there are $100\\,000$ cm in a kilometre.',
      solution: ['Real distance $= 4 \\times 50\\,000 = 200\\,000$ cm.', '$200\\,000$ cm $= 2000$ m $= 2$ km.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Write $45$ cm $: 1.5$ m in its simplest form.',
      answer: {type: 'mcq', choices: ['$3 : 10$', '$30 : 1$', '$10 : 3$', '$9 : 30$'], correct: 0,
        why: {1: 'You divided $45$ by $1.5$ without changing the units. $45$ cm is shorter than $1.5$ m, so the first number must be the smaller one. Change $1.5$ m to $150$ cm first.',
          2: 'The order matters: the $45$ cm comes first in the question, so its number comes first.',
          3: '$9 : 30$ is not fully simplified: $9$ and $30$ still share a factor of $3$.'}},
      hint: 'Write both lengths in the same unit before you simplify.',
      solution: ['$1.5$ m $= 150$ cm, so the ratio is $45 : 150$.', 'The highest common factor of $45$ and $150$ is $15$, so $45 : 150 = 3 : 10$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Write the ratio $5 : 8$ in the form $1 : n$. Find the value of $n$.',
      answer: {type: 'number', value: 1.6},
      hint: 'Divide both parts by the same number, so that the first part becomes $1$.',
      solution: ['Divide both parts by $5$.', '$5 \\div 5 = 1$ and $8 \\div 5 = 1.6$, so $5 : 8 = 1 : 1.6$.', '$n = 1.6$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Jo and Kai share $72$ stickers in the ratio $5 : 3$. How many stickers does Kai get?',
      answer: {type: 'number', value: 27},
      hint: 'How many parts are there altogether? Kai gets the second number of parts.',
      solution: ['$5 + 3 = 8$ parts, so one part is $72 \\div 8 = 9$ stickers.', 'Kai gets $3$ parts: $3 \\times 9 = 27$ stickers.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A bag contains red and blue counters in the ratio $2 : 7$. There are $18$ red counters. How many counters are in the bag altogether?',
      answer: {type: 'number', value: 81},
      hint: 'The $18$ red counters are $2$ parts of the ratio. Find one part first.',
      solution: ['$2$ parts $= 18$, so one part $= 18 \\div 2 = 9$ counters.', 'Altogether there are $2 + 7 = 9$ parts: $9 \\times 9 = 81$ counters.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Pack A has $6$ bread rolls for \\$2.70. Pack B has $10$ of the same rolls for \\$4.20. Which pack is better value?',
      answer: {type: 'mcq', choices: ['Pack B', 'Pack A', 'They are the same value'], correct: 0,
        why: {1: 'Pack A costs less, but you get fewer rolls. Compare the cost of **one** roll: $45$ cents in pack A and $42$ cents in pack B.',
          2: 'Work out the cost of one roll in each pack: $\\$2.70 \\div 6 = \\$0.45$ and $\\$4.20 \\div 10 = \\$0.42$. They are not the same.'}},
      hint: 'Compare like with like: work out the cost of one roll in each pack.',
      solution: ['Pack A: $\\$2.70 \\div 6 = \\$0.45$ per roll.', 'Pack B: $\\$4.20 \\div 10 = \\$0.42$ per roll.', 'One roll is cheaper in pack B, so pack B is better value.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A map has a scale of $1 : 20\\,000$. A path is $2.4$ km long. How long is the path on the map, in centimetres?',
      answer: {type: 'number', value: 12, unit: 'cm'},
      hint: 'Change the real length into centimetres first. Then divide by the scale number.',
      solution: ['$2.4$ km $= 2400$ m $= 240\\,000$ cm.', 'Map length $= 240\\,000 \\div 20\\,000 = 12$ cm.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Ali and Ben share some sweets in the ratio $3 : 5$. What fraction of the sweets does Ali get?',
      answer: {type: 'number', value: 3 / 8, exact: '3/8'},
      hint: 'Count the parts altogether. A fraction compares Ali\'s parts with that total.',
      solution: ['There are $3 + 5 = 8$ parts altogether.', 'Ali gets $3$ of the $8$ parts, so Ali gets $\\frac{3}{8}$ of the sweets (not $\\frac{3}{5}$).']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'The scale of a map is $4$ cm to $1$ km. Write this scale in the form $1 : n$. Find the value of $n$.',
      answer: {type: 'number', value: 25000},
      hint: 'Write both lengths in centimetres. How many centimetres are there in $1$ km?',
      solution: ['$1$ km $= 1000$ m $= 100\\,000$ cm, so the scale is $4 : 100\\,000$.', 'Divide both parts by $4$: $1 : 25\\,000$.', '$n = 25\\,000$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Three classes, A, B and C, share $168$ books in the ratio $2 : 3 : 7$. How many more books does class C get than class A?',
      figure: {view: [-1.2, 6.2, -0.3, 3.2], equal: true, items: [
        ...barRow('A', 2, 2.2, 0.8, 'blue', 0.7), ...barRow('B', 3, 1.2, 0.8, 'green', 0.7), ...barRow('C', 7, 0.2, 0.8, 'orange', 0.7)]},
      answer: {type: 'number', value: 70},
      hint: 'Find the value of one part first. How many more parts does class C have than class A?',
      solution: ['$2 + 3 + 7 = 12$ parts, so one part is $168 \\div 12 = 14$ books.', 'Class C has $7 - 2 = 5$ more parts than class A.', '$5 \\times 14 = 70$ more books. (Check: C gets $98$ and A gets $28$.)']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'A recipe for $12$ biscuits uses $150$ g of butter, $200$ g of flour and $75$ g of sugar. Kim has $450$ g of butter, $500$ g of flour and $300$ g of sugar. What is the largest number of biscuits Kim can make?',
      answer: {type: 'number', value: 30},
      hint: 'Work out how many biscuits each ingredient is enough for. The ingredient that runs out first decides.',
      solution: ['Butter: $450 \\div 150 = 3$, enough for $3 \\times 12 = 36$ biscuits.', 'Flour: $500 \\div 200 = 2.5$, enough for $2.5 \\times 12 = 30$ biscuits.', 'Sugar: $300 \\div 75 = 4$, enough for $4 \\times 12 = 48$ biscuits.', 'The flour runs out first, so Kim can make $30$ biscuits.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'In a club, the ratio of boys to girls is $5 : 3$. There are $40$ boys. Some more girls join the club, and the ratio of boys to girls becomes $4 : 3$. How many girls join?',
      answer: {type: 'number', value: 6},
      hint: 'The number of boys does not change. Use it to find the number of girls before and after.',
      solution: ['Before: $5$ parts $= 40$ boys, so one part $= 8$ and there are $3 \\times 8 = 24$ girls.', 'After: $4$ parts $= 40$ boys, so one part $= 10$ and there are $3 \\times 10 = 30$ girls.', '$30 - 24 = 6$ girls join.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'It takes $4$ workers $6$ days to paint a building. How many days would it take $3$ workers, working at the same rate?',
      answer: {type: 'number', value: 8, unit: 'days'},
      hint: 'Fewer workers will take longer. How long would $1$ worker take on their own?',
      solution: ['$1$ worker would take $4 \\times 6 = 24$ days.', '$3$ workers share the work, so they take $24 \\div 3 = 8$ days.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Simplest form of a two- or three-part ratio, built as k × (parts with no common factor), so k is the HCF
      id: 'g-simplify', level: 1,
      make(r) {
        let parts;
        if (r.chance(0.35)) {
          do { parts = [r.int(1, 7), r.int(1, 7), r.int(1, 7)]; } while (new Set(parts).size < 3 || gcd(gcd(parts[0], parts[1]), parts[2]) !== 1);
        } else parts = coprimePair(r, 1, 9);
        const k = r.int(2, parts.length === 3 ? 8 : 12), big = parts.map(p => p * k);
        const list = and(big.map(b => `$${b}$`));
        return {
          level: 1, calc: false,
          prompt: r.pick(parts.length === 3 ? SIMPLIFY3 : SIMPLIFY2)(big),
          answer: {type: 'text', accept: [ratio(parts)]},
          hint: `Find the highest common factor of ${list}, and divide every part by it.`,
          solution: [`The highest common factor of ${list} is $${k}$.`, `${and(big.map((b, i) => `$${b} \\div ${k} = ${parts[i]}$`))}.`,
            `So $${ratio(big)} = ${ratio(parts)}$.`]
        };
      }
    },
    {
      // Share a total in the ratio a : b and find one named share
      id: 'g-share', level: 1,
      make(r) {
        const [a, b] = coprimePair(r, 1, 9), n = a + b;
        const kind = r.pick(['dollars', 'dollars', 'rm', 'sweets', 'mix']);
        const [A, B] = r.pickN(NAMES, 2), first = r.chance(0.5), k = first ? a : b, who = first ? A : B;
        const u = kind === 'mix' ? 10 * r.int(2, 9) : kind === 'sweets' ? r.int(2, 9) : r.int(2, 15) * (r.chance(0.3) ? 5 : 1);
        const f = {dollars: x => `\\$${tex.num(x)}`, rm: x => `\\text{RM }${tex.num(x)}`, sweets: x => tex.num(x), mix: x => `${tex.num(x)}\\text{ g}`}[kind];
        const T = n * u, which = first ? 'nuts' : 'raisins';
        const prompt = {
          dollars: `${A} and ${B} share \\$${T} in the ratio $${a} : ${b}$. How much does ${who} get?`,
          rm: `RM ${T} is shared between ${A} and ${B} in the ratio $${a} : ${b}$. How much does ${who} receive?`,
          sweets: `${A} and ${B} share $${T}$ sweets in the ratio $${a} : ${b}$. How many sweets does ${who} get?`,
          mix: `A bag of trail mix has a mass of $${T}$ g. It contains nuts and raisins in the ratio $${a} : ${b}$. Find the mass of the ${which}.`
        }[kind];
        const unit = {dollars: '$', rm: 'RM', mix: 'g'}[kind];
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value: k * u, ...(unit ? {unit} : {})},
          hint: 'Add the numbers in the ratio to find how many equal parts there are. Then work out one part.',
          solution: [`$${a} + ${b} = ${n}$ parts altogether.`, `One part is $${f(T)} \\div ${n} = ${f(u)}$.`,
            `${kind === 'mix' ? `The ${which} are` : `${who} gets`} $${k}$ part${k > 1 ? 's' : ''}: $${k} \\times ${f(u)} = ${f(k * u)}$.`]
        };
      }
    },
    {
      // The form 1 : n or n : 1 (n has at most 2 d.p.), sometimes with centimetres and metres to match first
      id: 'g-one-n', level: 2,
      make(r) {
        const kind = r.pick(['one', 'one', 'swap', 'units']);
        if (kind === 'units') {
          const a = r.pick([20, 25, 40, 50]), M = r.pick([1.5, 2, 2.5, 3, 3.5, 4]), b = roundTo(M * 100, 6), n = roundTo(b / a, 6);
          return {
            level: 2, calc: false,
            prompt: `Write $${a}$ cm $: ${tex.num(M)}$ m in the form $1 : n$. Find the value of $n$.`,
            answer: {type: 'number', value: n},
            hint: 'Write both lengths in the same unit first. Then divide both parts by the first number.',
            solution: [`$${tex.num(M)}$ m $= ${b}$ cm, so the ratio is $${a} : ${b}$.`, `Divide both parts by $${a}$: $${a} : ${b} = 1 : ${tex.num(n)}$.`, `So $n = ${tex.num(n)}$.`]
          };
        }
        const a = r.pick([2, 4, 5, 8, 10, 20, 25]);
        let b = r.int(a + 1, 6 * a);
        while (b % a === 0 || !Number.isInteger(roundTo(b * 100 / a, 6))) b++;
        const n = tex.num(roundTo(b / a, 6)), swap = kind === 'swap';
        return {
          level: 2, calc: false,
          prompt: swap ? `Write the ratio $${b} : ${a}$ in the form $n : 1$. Find the value of $n$.` : `Write the ratio $${a} : ${b}$ in the form $1 : n$. Find the value of $n$.`,
          answer: {type: 'number', value: roundTo(b / a, 6)},
          hint: swap ? 'Divide both parts by the same number, so that the **second** part becomes $1$.' : 'Divide both parts by the same number, so that the **first** part becomes $1$.',
          solution: [`Divide both parts by $${a}$.`,
            swap ? `$${b} \\div ${a} = ${n}$ and $${a} \\div ${a} = 1$, so $${b} : ${a} = ${n} : 1$.` : `$${a} \\div ${a} = 1$ and $${b} \\div ${a} = ${n}$, so $${a} : ${b} = 1 : ${n}$.`,
            `$n = ${n}$`]
        };
      }
    },
    {
      // Unitary method: the amount for p, then for 1, then for s (recipes, pizzas, prices)
      id: 'g-recipe', level: 2,
      make(r) {
        const kind = r.pick(['recipe', 'recipe', 'pizza', 'price']);
        const p = r.pick([2, 3, 4, 5, 6, 8]);
        let s = r.int(2, 12);
        while (s === p || s % p === 0 || p % s === 0) s++;            // not a simple double or half: go via one
        if (kind === 'price') {
          const c = r.pick([45, 60, 65, 75, 80, 85, 95, 120, 125, 135, 150, 240]);
          const item = r.pick(['notebooks', 'pens', 'bus tickets', 'bottles of water']);
          return {
            level: 2, calc: false,
            prompt: `$${p}$ ${item} cost ${money(p * c)} altogether. Work out the cost of $${s}$ of the same ${item}.`,
            answer: {type: 'number', value: roundTo(s * c / 100, 2), unit: '$'},
            hint: 'Work out the cost of one first, then multiply.',
            solution: [`One costs $${money(p * c)} \\div ${p} = ${money(c)}$.`, `$${s}$ cost $${s} \\times ${money(c)} = ${money(s * c)}$.`]
          };
        }
        const [ing, un] = kind === 'pizza' ? ['cheese', 'g'] : r.pick([['flour', 'g'], ['rice', 'g'], ['butter', 'g'], ['sugar', 'g'], ['milk', 'ml']]);
        const u = r.pick([15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 80, 90, 120]);
        const [one, many] = kind === 'pizza' ? ['pizza', 'pizzas'] : ['person', 'people'];
        return {
          level: 2, calc: false,
          prompt: kind === 'pizza' ? `A chef uses $${p * u}$ g of cheese to make $${p}$ pizzas. How much cheese does the chef need for $${s}$ pizzas?`
            : `A recipe for $${p}$ people uses $${p * u}$ ${un} of ${ing}. How much ${ing} is needed for $${s}$ people?`,
          answer: {type: 'number', value: s * u, unit: un},
          hint: `Work out how much ${ing} one ${one} needs first, then multiply.`,
          solution: [`For $1$ ${one}: $${p * u} \\div ${p} = ${u}$ ${un}`, `For $${s}$ ${many}: $${s} \\times ${u} = ${s * u}$ ${un}`]
        };
      }
    },
    {
      // Map scale 1 : n: map → real (km, or m when that is tidier) or real → map (cm)
      id: 'g-map', level: 2,
      make(r) {
        const n = r.pick([10000, 20000, 25000, 50000, 100000, 200000, 250000]), N = tex.num(n);
        if (r.chance(0.6)) {
          const d = r.int(3, 24) / 2, cm = roundTo(d * n, 6), m = roundTo(cm / 100, 6), km = roundTo(cm / 100000, 6);
          const inKm = km >= 1 && Number.isInteger(roundTo(km * 100, 6));
          const [thing, what] = r.pick(MAP_THINGS);
          return {
            level: 2, calc: false,
            prompt: `A map has a scale of $1 : ${N}$. ${thing(tex.num(d))} Find the real ${what}, in ${inKm ? 'kilometres' : 'metres'}.`,
            answer: {type: 'number', value: inKm ? km : m, unit: inKm ? 'km' : 'm'},
            hint: `Multiply by the scale number to get centimetres. Then divide by $100$ for metres${inKm ? ', and by $1000$ for kilometres' : ''}.`,
            solution: [`Real ${what.split(' ')[0]} $= ${tex.num(d)} \\times ${N} = ${tex.num(cm)}$ cm`, `$${tex.num(cm)}$ cm $= ${tex.num(m)}$ m${inKm ? ` $= ${tex.num(km)}$ km` : ''}`]
          };
        }
        const d = r.int(4, 30) / 2, cm = roundTo(d * n, 6), m = roundTo(cm / 100, 6), km = roundTo(cm / 100000, 6);
        const inKm = km >= 1, places = r.pick(['two villages', 'two towns', 'a farm and a lake', 'the school and the station']);
        return {
          level: 2, calc: false,
          prompt: `A map has a scale of $1 : ${N}$. In real life, the distance between ${places} is ${inKm ? `$${tex.num(km)}$ km` : `$${tex.num(m)}$ m`}. How far apart are they on the map, in centimetres?`,
          answer: {type: 'number', value: d, unit: 'cm'},
          hint: 'Change the real distance into centimetres first. Then divide by the scale number.',
          solution: [inKm ? `$${tex.num(km)}$ km $= ${tex.num(m)}$ m $= ${tex.num(cm)}$ cm` : `$${tex.num(m)}$ m $= ${tex.num(cm)}$ cm`,
            `Map distance $= ${tex.num(cm)} \\div ${N} = ${tex.num(d)}$ cm`]
        };
      }
    },
    {
      // One share is known: find one part, then the other share or the total
      id: 'g-given-part', level: 2,
      make(r) {
        const [a, b] = coprimePair(r, 2, 9), u = r.int(2, 12);
        const c = r.pick(PAIRS), givenFirst = r.chance(0.5), askTotal = r.chance(0.4);
        const [gp, op] = givenFirst ? [a, b] : [b, a], [gn, on] = givenFirst ? [c.x, c.y] : [c.y, c.x];
        return {
          level: 2, calc: false,
          prompt: `${c.intro} $${a} : ${b}$. There are $${gp * u}$ ${gn}. ${askTotal ? `How many ${c.all} are there altogether?` : `How many ${on} are there?`}`,
          answer: {type: 'number', value: askTotal ? (a + b) * u : op * u},
          hint: `The ${gn} are $${gp}$ parts of the ratio. Work out what one part is worth first.`,
          solution: [`The ${gn} are $${gp}$ parts: $${gp}$ parts $= ${gp * u}$, so one part $= ${gp * u} \\div ${gp} = ${u}$.`,
            askTotal ? `Altogether there are $${a} + ${b} = ${a + b}$ parts: $${a + b} \\times ${u} = ${(a + b) * u}$ ${c.all}.`
              : `The ${on} are $${op}$ parts: $${op} \\times ${u} = ${op * u}$ ${on}.`]
        };
      }
    },
    {
      // The difference between two shares is known (two or three people): find one part, then the total or a share
      id: 'g-difference', level: 3,
      make(r) {
        const three = r.chance(0.65), names = r.pickN(NAMES, three ? 3 : 2);
        let parts;
        do { parts = names.map(() => r.int(1, 9)); } while (new Set(parts).size < parts.length || Math.max(...parts) - Math.min(...parts) < 2);
        let i, j;
        do { [i, j] = r.pickN([...parts.keys()], 2); } while (parts[i] - parts[j] < 2);
        const diff = parts[i] - parts[j], S = parts.reduce((s, p) => s + p, 0);
        const cash = r.chance(0.65), u = cash ? r.int(2, 20) * (r.chance(0.3) ? 5 : 1) : r.int(2, 12);
        const f = x => (cash ? `\\$${tex.num(x)}` : tex.num(x));
        const k = three ? [0, 1, 2].find(x => x !== i && x !== j) : r.pick([i, j]);
        const total = r.chance(0.5) || parts[k] === diff;              // a share equal to the difference would be given away
        const ask = total ? (cash ? 'Work out the total amount of money they share.' : 'How many stickers do they share altogether?')
          : (cash ? `How much does ${names[k]} get?` : `How many stickers does ${names[k]} get?`);
        return {
          level: 3, calc: false,
          prompt: `${and(names)} share some ${cash ? 'money' : 'stickers'} in the ratio $${ratio(parts)}$. ${names[i]} gets ${cash ? `\\$${diff * u}` : `$${diff * u}$ stickers`} more than ${names[j]}. ${ask}`,
          answer: {type: 'number', value: (total ? S : parts[k]) * u, ...(cash ? {unit: '$'} : {})},
          hint: `How many more parts does ${names[i]} have than ${names[j]}? Those extra parts are worth $${f(diff * u)}$.`,
          solution: [`${names[i]} has $${parts[i]} - ${parts[j]} = ${diff}$ more parts than ${names[j]}.`,
            `$${diff}$ parts $= ${f(diff * u)}$, so one part $= ${f(diff * u)} \\div ${diff} = ${f(u)}$.`,
            total ? `Altogether there are $${parts.join(' + ')} = ${S}$ parts: $${S} \\times ${f(u)} = ${f(S * u)}$.`
              : `${names[k]} has $${parts[k]}$ part${parts[k] > 1 ? 's' : ''}: $${parts[k]} \\times ${f(u)} = ${f(parts[k] * u)}$.`]
        };
      }
    },
    {
      // A ratio changes when one group grows or shrinks and the other stays the same
      id: 'g-change', level: 3,
      make(r) {
        const c = r.pick(CHANGE), fixedFirst = r.chance(0.6);
        let a = 5, b = 3, a2 = 4, b2 = 3, F = 40;                         // fallback: the club in the static question
        for (let t = 0; t < 200; t++) {
          const [p, q] = coprimePair(r, 1, 9), [p2, q2] = coprimePair(r, 1, 9);
          if (p < 2 || p2 < 2 || p * q2 === q * p2 || lcm(p, p2) > 45) continue;
          const L = lcm(p, p2), G = L * r.int(1, Math.max(1, Math.floor(90 / L)));
          if (G < 12 || G / p * q > 120 || G / p2 * q2 > 120) continue;
          [a, b, a2, b2, F] = [p, q, p2, q2, G];
          break;
        }
        if (Math.abs(F / a2 * b2 - F / a * b) < 3) { a = 5; b = 3; a2 = 4; b2 = 3; F = 40; }
        const before = F / a * b, after = F / a2 * b2, change = after - before, verb = change > 0 ? c.up : c.down;
        const [X, Y] = fixedFirst ? [c.fixed, c.change] : [c.change, c.fixed];
        const r1 = fixedFirst ? `${a} : ${b}` : `${b} : ${a}`, r2 = fixedFirst ? `${a2} : ${b2}` : `${b2} : ${a2}`;
        return {
          level: 3, calc: false,
          prompt: `The ratio of ${X} to ${Y} ${c.place} is $${r1}$. There are $${F}$ ${c.fixed}. Some ${c.change} ${verb}, and the ratio of ${X} to ${Y} becomes $${r2}$. How many ${c.change} ${verb}?`,
          answer: {type: 'number', value: Math.abs(change)},
          hint: `The number of ${c.fixed} stays the same. Use it to find the number of ${c.change} before and after.`,
          solution: [`Before: $${a}$ parts $= ${F}$ ${c.fixed}, so one part $= ${F / a}$ and there are $${b} \\times ${F / a} = ${before}$ ${c.change}.`,
            `After: $${a2}$ parts $= ${F}$ ${c.fixed}, so one part $= ${F / a2}$ and there are $${b2} \\times ${F / a2} = ${after}$ ${c.change}.`,
            change > 0 ? `$${after} - ${before} = ${change}$, so $${change}$ ${c.change} ${c.up}.` : `$${before} - ${after} = ${-change}$, so $${-change}$ ${c.change} ${c.down}.`]
        };
      }
    },
    {
      // Best value from three sizes, with litres or kilograms to convert (each wrong choice gets its real unit price)
      id: 'g-best-value', level: 3,
      make(r) {
        const liquid = r.chance(0.5);
        const sizes = r.pick([[250, 500, 1000], [200, 500, 1000], [250, 750, 1500], [500, 1000, 2000]]);
        const per = r.pickN([36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60], 3);    // cents per 100 g or 100 ml
        const cents = sizes.map((s, i) => s * per[i] / 100), u = liquid ? 'ml' : 'g';
        const show = s => (s < 1000 ? `$${s}$ ${u}` : `$${tex.num(s / 1000)}$ ${liquid ? (s === 1000 ? 'litre' : 'litres') : 'kg'}`);
        const product = r.pick(liquid ? ['Orange juice', 'Olive oil', 'Shampoo'] : ['Rice', 'Pasta', 'Washing powder']);
        const NAME = ['small', 'medium', 'large'], best = per.indexOf(Math.min(...per));
        const why = {};
        for (let i = 0; i < 3; i++) {
          if (i === best) continue;
          why[i] = `The ${NAME[i]} size costs $${per[i]}$ cents per $100$ ${u}, but the ${NAME[best]} size costs only $${per[best]}$ cents.` +
            (i === 0 ? ' It is the cheapest to buy, but you get the least.' : i === 2 ? ' The biggest pack is not always the best value.' : '');
        }
        return {
          level: 3, calc: true,
          prompt: `${product} is sold in three sizes: small, ${show(sizes[0])} for ${money(cents[0])}; medium, ${show(sizes[1])} for ${money(cents[1])}; large, ${show(sizes[2])} for ${money(cents[2])}. Which size is the best value?`,
          answer: {type: 'mcq', choices: ['The small size', 'The medium size', 'The large size'], correct: best, why},
          hint: `Write every size in ${u}, then work out the cost of $100$ ${u} for each size.`,
          solution: [...sizes.map((s, i) => `${NAME[i][0].toUpperCase()}${NAME[i].slice(1)}: $${s}$ ${u} is $${tex.num(s / 100)}$ lots of $100$ ${u}, and $${money(cents[i])} \\div ${tex.num(s / 100)} = ${money(per[i])}$ per $100$ ${u}.`),
            `The ${NAME[best]} size costs the least per $100$ ${u}, so it is the best value.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: the first share blue, the second green, a third orange; an unknown or an extra pink; totals white.
  // Bars: equal boxes, one box = one part. Mia and Leo's prize (2 : 3 of $150) runs from the hook to the recap.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'figure',
        figure: {view: [-3.4, 12.6, -1.0, 4.4], equal: true},
        beats: [
          {say: 'Mia pays twenty dollars and Leo pays thirty towards a raffle ticket. It wins one hundred and fifty dollars.',
            do: [{title: 'Ratio, proportion and scale'},
              {draw: [{rect: [[0, 2.4], 4, 1.2], color: 'blue', fill: true}, {label: [-0.3, 3], text: 'Mia', anchor: 'w', color: 'blue'}, {label: [4.3, 3], text: '\\$20', anchor: 'e', color: 'blue'},
                {rect: [[0, 0.6], 6, 1.2], color: 'green', fill: true}, {label: [-0.3, 1.2], text: 'Leo', anchor: 'w', color: 'green'}, {label: [6.3, 1.2], text: '\\$30', anchor: 'e', color: 'green'}]},
              {draw: {rect: [[8.4, 0.9], 3.8, 2.4], id: 'ticket', color: 'yellow', fill: true, label: 'prize \\$150'}},
              {text: 'Mia pays \\$20 and Leo pays \\$30. Their ticket wins \\$150.'}]},
          {say: 'Half each is not fair, because Leo paid more. A ratio compares the two amounts: twenty to thirty.',
            do: [{math: '\\text{Mia} : \\text{Leo} = 20 : 30', id: 'r'}]},
          {say: 'Cut the money into ten dollar blocks. Mia paid two blocks and Leo three, so twenty to thirty simplifies to two to three.',
            do: [{draw: [{seg: [[2, 2.4], [2, 3.6]], color: 'muted', dashed: true}, {seg: [[2, 0.6], [2, 1.8]], color: 'muted', dashed: true}, {seg: [[4, 0.6], [4, 1.8]], color: 'muted', dashed: true}]},
              {draw: [{label: [1, 3], text: '\\$10'}, {label: [3, 3], text: '\\$10'}, {label: [1, 1.2], text: '\\$10'}, {label: [3, 1.2], text: '\\$10'}, {label: [5, 1.2], text: '\\$10'}]},
              {replace: 'r', math: '\\text{Mia} : \\text{Leo} = 20 : 30 = 2 : 3'}]}
        ]
      },
      {
        chapter: 'Simplifying',
        layout: 'split',
        figure: {view: [-1.6, 7.6, -0.9, 6.5], equal: true},
        beats: [
          {say: 'Simplifying a ratio is like simplifying a fraction. Here are twelve blue squares to eighteen green.',
            do: [{title: 'Simplifying a ratio'}, {math: '12 : 18', id: 'q'},
              {draw: [{rect: [[0, 3.6], 6, 2], color: 'blue', fill: true}, {poly: [[1, 3.6], [1, 5.6], [2, 5.6], [2, 3.6], [3, 3.6], [3, 5.6], [4, 5.6], [4, 3.6], [5, 3.6], [5, 5.6]], open: true, color: 'blue'},
                {seg: [[0, 4.6], [6, 4.6]], color: 'blue'}, {label: [-0.3, 4.6], text: '$12$', anchor: 'w', color: 'blue'}]},
              {draw: [{rect: [[0, 0], 6, 3], color: 'green', fill: true}, {poly: [[1, 0], [1, 3], [2, 3], [2, 0], [3, 0], [3, 3], [4, 3], [4, 0], [5, 0], [5, 3]], open: true, color: 'green'},
                {poly: [[0, 1], [6, 1], [6, 2], [0, 2]], open: true, color: 'green'}, {label: [-0.3, 1.5], text: '$18$', anchor: 'w', color: 'green'}]}]},
          {say: 'Each row holds six squares. Blue makes two rows of six, and green makes three rows of six.',
            do: [{draw: [{label: [6.35, 4.6], text: '$2$ rows', anchor: 'e', color: 'yellow'}, {label: [6.35, 1.5], text: '$3$ rows', anchor: 'e', color: 'yellow'}]},
              {math: '12 = 2 \\times 6, \\quad 18 = 3 \\times 6', id: 'rows'}]},
          {say: 'So twelve to eighteen is two to three. We divided both parts by six, their highest common factor.',
            do: [{math: '12 : 18 = 2 : 3', id: 'ans', note: '$\\div 6$, the HCF'}, {box: 'ans'}]},
          {say: 'Three parts work the same way. Divide twenty, thirty and forty by ten, to get two to three to four.',
            do: [{math: '20 : 30 : 40 = 2 : 3 : 4', id: 'three', note: '$\\div 10$'}]},
          {say: 'Now a trap: forty five centimetres to one point five metres. Is that forty five to one point five, or thirty to one?',
            do: [{clear: 'all'}, {math: '45\\text{ cm} : 1.5\\text{ m}', id: 'u'},
              {draw: [{rect: [[0, 3.8], 1.8, 1], id: 'short', color: 'blue', fill: true}, {label: [0.9, 4.8], text: '$45$ cm', anchor: 'n', color: 'blue'},
                {rect: [[0, 1], 6, 1], color: 'green', fill: true}, {label: [3, 2], text: '$1.5$ m', anchor: 'n', id: 'lm', color: 'green'}]},
              {math: '45 : 1.5 = 30 : 1', id: 'w', note: '?'}]},
          {say: 'No. Forty five centimetres is the shorter length. Use centimetres for both: forty five to one hundred and fifty.',
            do: [{strike: 'w'}, {math: '45 : 150', id: 'cm', note: '$1.5$ m $= 150$ cm'}, {fade: 'lm'}, {draw: {label: [3, 2], text: '$150$ cm', anchor: 'n', color: 'green'}}]},
          {say: 'Both divide by fifteen: three lots of fifteen, and ten lots. So the ratio is three to ten.',
            do: [{draw: [{poly: [[0.6, 3.8], [0.6, 4.8], [1.2, 4.8], [1.2, 3.8]], open: true, color: 'blue'},
              {poly: [[0.6, 1], [0.6, 2], [1.2, 2], [1.2, 1], [1.8, 1], [1.8, 2], [2.4, 2], [2.4, 1], [3, 1], [3, 2], [3.6, 2], [3.6, 1], [4.2, 1], [4.2, 2], [4.8, 2], [4.8, 1], [5.4, 1], [5.4, 2]], open: true, color: 'green'},
              {label: [2.1, 4.3], text: '$3$', anchor: 'e', color: 'yellow'}, {label: [6.3, 1.5], text: '$10$', anchor: 'e', color: 'yellow'}]},
              {math: '45 : 150 = 3 : 10', id: 'ans2', note: '$\\div 15$'}, {box: 'ans2'}]}
        ]
      },
      {
        chapter: 'Sharing',
        layout: 'figure',
        figure: {view: [-2.6, 13.6, -2.0, 3.6], equal: true},
        beats: [
          {say: 'Back to the prize. In the ratio two to three, Mia gets two parts and Leo three: five equal parts.',
            do: [{title: 'Sharing in a ratio'},
              {draw: [...boxes([[2, 'blue'], [3, 'green']], 2.2, 1.4), {label: [2.2, -0.15], text: 'Mia', anchor: 's', color: 'blue'}, {label: [7.7, -0.15], text: 'Leo', anchor: 's', color: 'green'}]},
              {math: '2 + 3 = 5 \\text{ parts}', id: 'p'}]},
          {say: 'The whole bar is the whole prize: one hundred and fifty dollars.',
            do: [{draw: brace(0, 11, 2.0, '\\$150')}]},
          {say: 'So one part is one hundred and fifty dollars divided by five: thirty dollars.',
            do: [{math: '\\text{one part} = \\$150 \\div 5 = \\$30', id: 'one'}, {draw: inBoxes(5, 2.2, 0.7, '\\$30')}]},
          {say: 'Mia has two parts, so sixty dollars. Leo has three parts, so ninety dollars.',
            do: [{math: '\\text{Mia: } 2 \\times \\$30 = \\$60 \\qquad \\text{Leo: } 3 \\times \\$30 = \\$90', id: 'sh'},
              {draw: [{label: [2.2, -0.95], text: '\\$60', anchor: 's', color: 'blue'}, {label: [7.7, -0.95], text: '\\$90', anchor: 's', color: 'green'}]}]},
          {say: 'Check: sixty plus ninety is one hundred and fifty. Mia has two of the five parts: two fifths of the prize.',
            do: [{math: '\\$60 + \\$90 = \\$150 \\;\\checkmark', id: 'chk', note: 'Mia gets $\\frac{2}{5}$ of the prize'}]},
          {say: 'A common slip is dividing by two and by three: seventy five and fifty. They add up to only one hundred and twenty five.',
            do: [{math: '150 \\div 2 = 75, \\quad 150 \\div 3 = 50', id: 'w', note: 'only $125$ altogether!'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'figure',
        figure: {view: [-2.2, 14.0, -3.2, 3.6], equal: true},           // bar kept left: the try card sits bottom-right
        beats: [
          {say: 'Your turn. Sam and Ava share fifty six sweets in the ratio three to five. The bar has eight equal parts.',
            do: [{title: 'Your turn'},
              {draw: [...boxes([[3, 'blue'], [5, 'green']], 1.1, 1.4), {label: [1.65, -0.15], text: 'Sam', anchor: 's', color: 'blue'}, {label: [6.05, -0.15], text: 'Ava', anchor: 's', color: 'green'}]},
              {draw: brace(0, 8.8, 2.0, '$56$ sweets')}, {text: 'Share $56$ sweets in the ratio $3 : 5$.'}]},
          {say: 'How many sweets does each of them get? Find one part first.',
            do: [{try: 'How many sweets do Sam and Ava each get?', seconds: 8}]},
          {say: 'Eight parts make fifty six, so one part is seven. Sam gets twenty one and Ava thirty five: fifty six altogether.',
            do: [{answer: '$56 \\div 8 = 7$, so Sam gets $21$ and Ava gets $35$.'}, {draw: inBoxes(8, 1.1, 0.7, '$7$')}]}
        ]
      },
      {
        chapter: 'Proportion',
        layout: 'split',
        figure: {view: [-0.8, 6.8, -0.8, 7.8], equal: true},
        beats: [
          {say: 'Proportion. A recipe for four people uses three hundred grams of flour. How much flour do six people need?',
            do: [{title: 'Proportion'}, {text: '$4$ people need $300$ g of flour. How much do $6$ people need?'},
              {draw: [{seg: [[1.5, 0], [1.5, 6.9]], color: 'white'}, {seg: [[4.5, 0], [4.5, 6.9]], color: 'white'},
                {label: [1.5, 7.05], text: 'people', anchor: 'n'}, {label: [4.5, 7.05], text: 'flour (g)', anchor: 'n'}]},
              {draw: [...rung(0, 0, 0), ...rung(4.4, 4, 300)]}]},
          {say: 'Both amounts change by the same multiplier. So find one person first: divide both by four, to get seventy five grams.',
            do: [{math: '1 \\text{ person: } 300 \\div 4 = 75 \\text{ g}', id: 's1'}, {draw: rung(1.1, 1, 75, 'yellow')}]},
          {say: 'Then multiply by six. Six people need six times seventy five: four hundred and fifty grams.',
            do: [{math: '6 \\text{ people: } 6 \\times 75 = 450 \\text{ g}', id: 's2'}, {box: 's2'}, {draw: rung(6.6, 6, 450, 'pink')}]},
          {say: 'Now the best buy. Five hundred grams of cereal for two dollars forty, or seven hundred and fifty grams for three dollars forty five?',
            do: [{clear: 'all'}, {text: 'Which box is better value?'},
              {draw: [{rect: [[0.4, 1.0], 2.2, 2.8], color: 'blue', fill: true, label: '$500$ g'}, {label: [1.5, 0.9], text: '\\$2.40', anchor: 's', color: 'blue'},
                {rect: [[3.4, 1.0], 2.8, 4.2], id: 'big', color: 'green', fill: true, label: '$750$ g'}, {label: [4.8, 0.9], text: '\\$3.45', anchor: 's', color: 'green'}]}]},
          {say: 'Compare the price of one hundred grams: forty eight cents against forty six. The big box is better value, though it costs more.',
            do: [{math: '\\$2.40 \\div 5 = \\$0.48', id: 'v1', note: 'per $100$ g'}, {math: '\\$3.45 \\div 7.5 = \\$0.46', id: 'v2', note: 'per $100$ g'},
              {box: 'v2'}, {draw: {label: [4.8, 5.35], text: 'better value', anchor: 'n', color: 'yellow'}}]}
        ]
      },
      {
        chapter: 'Map scales',
        layout: 'split',
        figure: {view: [-0.8, 7.4, -0.8, 6.8], equal: true},
        beats: [
          {say: 'Maps use ratios too. This map\'s scale is one to fifty thousand, and towns A and B are three centimetres apart on it.',
            do: [{title: 'Map scales'},
              {draw: [{rect: [[0, 0], 6.6, 6], color: 'muted'}, {vector: [[0.8, 4.5], [0.8, 5.5]], color: 'white'}, {label: [0.8, 5.55], text: 'N', anchor: 'n'},
                {label: [4.75, 0.5], text: 'Scale $1 : 50\\,000$', id: 'sc'}]},
              {draw: [{seg: [[1.3, 1.9], [3.3, 4.2]], id: 'road', color: 'orange', dashed: true, label: '$3$ cm', anchor: 'se'},
                {point: [1.3, 1.9], label: '$A$', anchor: 'sw', color: 'white'}, {point: [3.3, 4.2], label: '$B$', anchor: 'ne', color: 'white'}]},
              {text: 'Scale $1 : 50\\,000$. On the map, $AB = 3$ cm.'}]},
          {say: 'One to fifty thousand means that one centimetre on the map is fifty thousand centimetres in real life.',
            do: [{highlight: 'sc'}, {math: '1 \\text{ cm} \\to 50\\,000 \\text{ cm}', id: 'm1'}]},
          {say: 'So three centimetres on the map is three times fifty thousand: one hundred and fifty thousand centimetres.',
            do: [{highlight: 'road'}, {math: '3 \\times 50\\,000 = 150\\,000 \\text{ cm}', id: 'm2'}]},
          {say: 'Now convert. Divide by one hundred for metres, then by one thousand for kilometres: one point five kilometres.',
            do: [{math: '= 1500 \\text{ m} = 1.5 \\text{ km}', id: 'm3', note: '$\\div 100$, then $\\div 1000$'}, {box: 'm3'}]},
          {say: 'Forget to convert, and you get one hundred and fifty thousand kilometres. That is more than three times round the Earth.',
            do: [{math: '150\\,000 \\text{ km}', id: 'w', note: 'forgot to convert'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'figure',
        figure: {view: [-2.8, 13.2, -1.2, 4.4], equal: true},
        beats: [
          {say: 'Exam style. Amir, Bea and Chen share some money in the ratio three to five to seven. Chen gets forty eight dollars more than Amir. Find the total.',
            do: [{title: 'Exam-style'},
              {draw: [...barRow('Amir', 3, 3, 1.3, 'blue'), ...barRow('Bea', 5, 1.6, 1.3, 'green'), ...barRow('Chen', 7, 0.2, 1.3, 'orange')]},
              {text: 'Ratio $3 : 5 : 7$. Chen gets \\$48 more than Amir. Find the total.'}]},
          {say: 'Line up the bars. Chen has seven parts and Amir has three, so Chen has four extra parts.',
            do: [{draw: [{seg: [[3.9, 4.25], [3.9, -0.05]], color: 'yellow', dashed: true}, {rect: [[3.9, 0.2], 5.2, 1], id: 'extra', color: 'pink', fill: true},
              {label: [6.5, 0.15], text: '$4$ parts', anchor: 's', id: 'l4', color: 'pink'}]},
              {math: '7 - 3 = 4 \\text{ parts}', id: 'd'}]},
          {say: 'Those four parts are the forty eight dollars, so one part is forty eight divided by four: twelve dollars.',
            do: [{fade: 'l4'}, {draw: {label: [6.5, 0.15], text: '$4$ parts $= \\$48$', anchor: 's', color: 'pink'}},
              {math: '4 \\text{ parts} = \\$48, \\text{ so one part} = \\$48 \\div 4 = \\$12', id: 'one'}]},
          {say: 'Three plus five plus seven is fifteen parts, and fifteen times twelve dollars is one hundred and eighty dollars.',
            do: [{math: '3 + 5 + 7 = 15 \\text{ parts:} \\quad 15 \\times \\$12 = \\$180', id: 'tot'}, {box: 'tot'}]},
          {say: 'Check: Amir gets thirty six dollars and Chen eighty four. The difference is forty eight, as it should be.',
            do: [{draw: [{label: [4.2, 3.5], text: '\\$36', anchor: 'e', color: 'blue'}, {label: [6.8, 2.1], text: '\\$60', anchor: 'e', color: 'green'},
              {label: [9.4, 0.7], text: '\\$84', anchor: 'e', color: 'orange'}]},
              {fade: 'tot'}, {math: '\\$84 - \\$36 = \\$48 \\;\\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.6, 6.6, -1.6, 3.4], equal: true},
        beats: [
          {say: 'To recap: a ratio compares parts, in order. Make the units match, then divide every part by the highest common factor.',
            do: [{title: 'Recap'}, {list: ['Same units; divide each part by the HCF']},
              {draw: [...boxes([[2, 'blue'], [3, 'green']], 1.2, 1.1, 0.4), {label: [1.2, 0.25], text: '$2$', anchor: 's', color: 'blue'}, {label: [4.2, 0.25], text: '$3$', anchor: 's', color: 'green'}]}]},
          {say: 'To share, add the parts, find one part, then multiply. The shares must add up to the total.',
            do: [{list: ['Share: add parts, find **one part**']}, {draw: [...brace(0, 6, 2.0, '\\$150'), ...inBoxes(5, 1.2, 0.95, '\\$30')]}]},
          {say: 'For proportion, find one first. For a map scale, multiply, then convert the units. Now try the practice questions.',
            do: [{list: ['Proportion: find one first', 'Map $1 : n$: multiply by $n$, then convert']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
