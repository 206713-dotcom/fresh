// Percentages, interest and money (0580 C1.13, C1.16; 0607 C1.12, C1.15): a percentage of an amount, one
// quantity as a percentage of another, increases and decreases with multipliers (discount, profit and loss,
// earnings, percentages over 100%), percentage change, simple and compound interest, deposits and currency
// conversion. Reverse percentages (E1.13.5) and growth/decay models (E1.17) are Extended, left to `growth`;
// converting between fractions, decimals and percentages is in `fractions`.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Money digits: whole amounts plainly, otherwise 2 d.p. (425.6 → 425.60); 5+ digit whole parts grouped. */
const fmt = (v, two = false) => {
  const x = roundTo(v, 2);
  const s = Number.isInteger(x) && !two ? String(x) : x.toFixed(2);
  const [i, f] = s.split('.');
  const g = i.length >= 5 ? i.replace(/\B(?=(\d{3})+$)/g, '\\,') : i;
  return f ? `${g}.${f}` : g;
};
/** Money as TeX in a currency ('$', 'RM' or '£'). `two` forces 2 d.p. (exchange rates). */
const cash = (v, cur = '$', two = false) => (cur === 'RM' ? `\\text{RM }${fmt(v, two)}` : cur === '£' ? `\\text{£}${fmt(v, two)}` : `\\$${fmt(v, two)}`);
/** Significant figures needed to write x. */
const sig = x => { for (let p = 1; p <= 15; p++) if (Number(x.toPrecision(p)) === x) return p; return 15; };
/** A money answer: amounts with cents (or long whole amounts) are checked to 2 d.p.; 425.6 and 425.60 both count. */
const money = (v, unit = '$') => {
  const x = roundTo(v, 2);
  return {type: 'number', value: x, unit, ...(!Number.isInteger(x) || sig(x) > 4 ? {dp: 2} : {})};
};
/** True when a money amount ends in a single decimal digit (425.6): such answers are steered to whole or 2 d.p. */
const oneDp = v => !Number.isInteger(roundTo(v * 10, 6)) ? false : !Number.isInteger(roundTo(v, 6));
/** Calculator display, cut (not rounded) after d decimal places: 3863.3451 → 3863.345… */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
const cap = s => s[0].toUpperCase() + s.slice(1);

const NAMES = ['Amir', 'Bea', 'Chen', 'Dina', 'Eli', 'Farah', 'Gus', 'Hana', 'Ivan', 'Jaya', 'Kofi', 'Lena'];
const ITEMS = ['jacket', 'bicycle', 'phone', 'watch', 'pair of trainers', 'games console', 'tent', 'guitar', 'camera', 'desk'];

// Video: three bars on one scale (100% = 5 units), reused in the recap.
const BAR100 = [{rect: [[0, 5.2], 5, 1.2], color: 'blue', fill: true, label: '$100\\%$'}];
const BAR_UP = [{rect: [[0, 2.8], 5, 1.2], color: 'blue', fill: true}, {rect: [[5, 2.8], 0.75, 1.2], color: 'orange', fill: true},
  {label: [5.95, 3.4], text: '$115\\%$', anchor: 'e'}];
const BAR_DOWN = [{rect: [[0, 0.4], 4.25, 1.2], color: 'pink', fill: true}, {rect: [[4.25, 0.4], 0.75, 1.2], color: 'muted', dashed: true},
  {label: [5.2, 1.0], text: '$85\\%$', anchor: 'e'}];

// Currency pairs: one unit of `from` is worth k units of `to` (k > 1). Euros never appear in maths (no KaTeX glyph).
const PAIRS = [
  {from: '$', to: 'RM', fromName: 'US dollars', fromOne: 'US dollar', toName: 'ringgit', toOne: 'ringgit', rates: [4.2, 4.4, 4.5, 4.6, 4.8], back: true},
  {from: '£', to: '$', fromName: 'pounds', fromOne: 'pound', toName: 'US dollars', toOne: 'US dollar', rates: [1.25, 1.28, 1.3, 1.32, 1.35], back: true},
  {from: '£', to: 'RM', fromName: 'pounds', fromOne: 'pound', toName: 'ringgit', toOne: 'ringgit', rates: [5.5, 5.6, 5.8, 6.2], back: true},
  {from: '€', to: '$', fromName: 'euros', fromOne: 'euro', toName: 'US dollars', toOne: 'US dollar', rates: [1.08, 1.1, 1.12, 1.15], back: false}
];
/** An amount in prose: euros as plain text, other currencies as maths. */
const amt = (v, cur, two = false) => (cur === '€' ? `€${fmt(v, two)}` : `$${cash(v, cur, two)}$`);
/** "€1 = $1.10" or "$1 = RM 4.50" in prose. */
const rateText = (from, to, k) => (from === '€' ? `€1 = $${cash(k, to, true)}$` : `$${cash(1, from)} = ${cash(k, to, true)}$`);

// Holiday money: change home money into another currency, spend some, change the rest back.
const TRIPS = [
  {home: 'RM', homeName: 'ringgit', away: '€', awayName: 'euros', k1: [4.8, 5, 5.2], drop: [0.1, 0.2]},
  {home: '$', homeName: 'dollars', away: '£', awayName: 'pounds', k1: [1.25, 1.3, 1.35], drop: [0.05]},
  {home: '$', homeName: 'dollars', away: '€', awayName: 'euros', k1: [1.1, 1.15, 1.2], drop: [0.05]},
  {home: 'RM', homeName: 'ringgit', away: '£', awayName: 'pounds', k1: [5.6, 5.8, 6], drop: [0.1, 0.2]}
];

export default {
  id: 'percent-change',
  title: 'Percentages, interest and money',
  unit: 'number',
  tier: 'core',
  requires: ['fractions'],
  syllabus: {'0580': ['C1.13', 'C1.16', 'E1.13', 'E1.16'], '0607': ['C1.12', 'C1.15', 'E1.12', 'E1.15']},
  summary: 'Find percentages of amounts, use multipliers for increases and decreases, work out percentage change, profit and loss, simple and compound interest, and change money between currencies.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Sale prices, pay rises, savings accounts and holiday money all run on percentages. Learn one idea, the **multiplier**, and most of these calculations become a single step on your calculator.',
    sections: [
      {
        title: 'Percentages of amounts',
        body: [
          '**Per cent** means "out of $100$", so $30\\%$ of something is $\\frac{30}{100}$ of it. To find $30\\%$ of $\\$80$, picture the price cut into ten equal pieces. Each piece is $10\\%$, worth $\\$80 \\div 10 = \\$8$, so $30\\%$ is three pieces: $\\$24$.',
          'Without a calculator, build percentages from easy ones: $10\\%$ (divide by $10$), $5\\%$ (half of $10\\%$), $1\\%$ (divide by $100$), $50\\%$ (halve) and $25\\%$ (halve again). For example, $35\\%$ of $240$ is $30\\% + 5\\% = 72 + 12 = 84$.',
          'With a calculator, write the percentage as a decimal and multiply: $35\\%$ of $240$ is $0.35 \\times 240 = 84$.',
          'To write one quantity as a percentage of another, make a fraction (part over whole) and multiply by $100$. Both quantities must be in the **same units**: $45$ cm out of $2$ m is $\\frac{45}{200} \\times 100 = 22.5\\%$.'
        ],
        formula: '\\text{percentage} = \\dfrac{\\text{part}}{\\text{whole}} \\times 100',
        tip: '$10\\%$ is easy to find in your head, so use it to estimate before you calculate. $12\\%$ of $\\$380$ must be a little more than $\\$38$.'
      },
      {
        title: 'Increasing and decreasing: the multiplier',
        body: [
          'The original amount is always $100\\%$. After a $15\\%$ increase you have $100\\% + 15\\% = 115\\%$ of it, so the new amount is the original times $1.15$. After a $15\\%$ decrease, $100\\% - 15\\% = 85\\%$ is left, so you multiply by $0.85$.',
          'That number is the **multiplier**. A multiplier bigger than $1$ makes an amount grow; one smaller than $1$ makes it shrink. Percentages can be bigger than $100\\%$: an increase of $150\\%$ gives $250\\%$ of the original, a multiplier of $2.5$.',
          'A **discount** is a decrease in price; a pay rise, a tax or a service charge is an increase. With money, read the calculator display carefully: $425.6$ means $\\$425.60$.'
        ],
        formula: '\\text{new amount} = \\text{original} \\times \\left(1 \\pm \\dfrac{r}{100}\\right)',
        tip: '$5\\%$ is $0.05$, so the multiplier for a $5\\%$ increase is $1.05$, not $1.5$. Multiplying by $1.5$ would add $50\\%$.'
      },
      {
        title: 'Percentage change, profit and loss',
        body: [
          'To find a percentage change, work out the change, then compare it with the **original** amount, the one you started with: divide by the original and multiply by $100$.',
          'A shop buys a lamp for $\\$40$ (the cost price) and sells it for $\\$50$ (the selling price). The profit is $\\$10$, and $\\frac{10}{40} \\times 100 = 25\\%$. Dividing by $50$ instead would give $20\\%$, which is wrong: $20\\%$ of $\\$40$ is only $\\$8$.',
          'A loss works the same way. A car bought for $\\$15\\,000$ and sold for $\\$12\\,000$ loses $\\$3000$, which is $\\frac{3000}{15\\,000} \\times 100 = 20\\%$ of what was paid.'
        ],
        formula: '\\text{percentage change} = \\dfrac{\\text{change}}{\\text{original}} \\times 100',
        tip: 'Check with a multiplier: a $25\\%$ profit on $\\$40$ should give $40 \\times 1.25 = \\$50$.'
      },
      {
        title: 'Interest and exchange rates',
        body: [
          '**Simple interest** is worked out on the original amount only, so it is the same every year. $\\$2000$ at $4\\%$ per year earns $0.04 \\times 2000 = \\$80$ each year, so $\\$240$ in $3$ years.',
          '**Compound interest** is added to the balance at the end of each year, so the next year\'s interest is worked out on a bigger amount. Multiply by the multiplier once for each year: $\\$1000$ at $10\\%$ for $3$ years grows to $1000 \\times 1.1^3 = \\$1331$, but only to $\\$1300$ with simple interest.',
          'An **exchange rate** such as $\\$1 = \\text{RM } 4.50$ tells you what one unit of a currency is worth in another. Dollars to ringgit: multiply by $4.5$. Ringgit to dollars: divide by $4.5$. Sense check: each dollar is worth more than one ringgit, so the same money is always a bigger number of ringgit.'
        ],
        formula: '\\text{value after } n \\text{ years} = P\\left(1 + \\dfrac{r}{100}\\right)^n',
        tip: 'The exam does not give you interest formulas, so remember the idea: simple interest adds the same amount each year; compound interest multiplies by the same number each year.'
      }
    ],
    keyFacts: [
      {label: 'Percentage of an amount', tex: 'r\\% \\text{ of } A = \\dfrac{r}{100} \\times A'},
      {label: 'One quantity as a percentage of another', tex: '\\dfrac{\\text{part}}{\\text{whole}} \\times 100'},
      {label: 'Multiplier for an increase / a decrease of $r\\%$', tex: '1 + \\dfrac{r}{100} \\quad / \\quad 1 - \\dfrac{r}{100}'},
      {label: 'Percentage change', tex: '\\dfrac{\\text{new} - \\text{original}}{\\text{original}} \\times 100'},
      {label: 'Simple interest on $P$ at $r\\%$ for $n$ years', tex: 'I = \\dfrac{P \\times r \\times n}{100}'},
      {label: 'Compound interest: value after $n$ years', tex: 'P\\left(1 + \\dfrac{r}{100}\\right)^n'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A percentage without a calculator',
      level: 1,
      question: 'Without a calculator, work out $45\\%$ of $\\$360$.',
      steps: [
        {text: '$10\\%$ is one tenth, so divide by $10$.', tex: '10\\% = 360 \\div 10 = 36'},
        {text: '$40\\%$ is four lots of $10\\%$.', tex: '40\\% = 4 \\times 36 = 144'},
        {text: '$5\\%$ is half of $10\\%$.', tex: '5\\% = 36 \\div 2 = 18'},
        {text: 'Add the pieces: $40\\% + 5\\% = 45\\%$.', tex: '45\\% = 144 + 18 = 162'},
        {text: 'Sense check: $45\\%$ is a little less than half, and half of $\\$360$ is $\\$180$. $\\$162$ is a little less, so it fits.'}
      ],
      answer: '$\\$162$'
    },
    {
      title: 'Percentage profit',
      level: 2,
      question: 'A shop buys a bicycle for $\\$250$ and sells it for $\\$310$. Work out the percentage profit.',
      steps: [
        {text: 'The profit is the change in price: selling price minus cost price.', tex: '\\text{profit} = 310 - 250 = \\$60'},
        {text: 'A percentage profit compares the profit with what the shop paid, the original amount. So divide by $250$, not by $310$.', tex: '\\dfrac{60}{250} \\times 100 = 24\\%'},
        {text: 'Check with a multiplier: a $24\\%$ increase on $\\$250$ should give the selling price.', tex: '250 \\times 1.24 = 310 \\quad \\checkmark'}
      ],
      answer: '$24\\%$'
    },
    {
      title: 'Exam-style: simple or compound?',
      level: 3,
      question: 'Mira invests $\\$2000$ for $3$ years. Bank A pays simple interest at $4\\%$ per year. Bank B pays compound interest at $3.8\\%$ per year. Which bank pays more interest, and by how much?',
      steps: [
        {text: 'Bank A pays simple interest, so the interest is the same every year: $4\\%$ of the original $\\$2000$.', tex: '0.04 \\times 2000 = \\$80 \\text{ per year}, \\quad 3 \\times 80 = \\$240'},
        {text: 'Bank B pays compound interest, so the balance is multiplied by $1.038$ once for each of the $3$ years.', tex: '2000 \\times 1.038^3 = 2236.773\\ldots'},
        {text: 'The interest is the final value minus the $\\$2000$ invested. Round to the nearest cent only at the end.', tex: '2236.77 - 2000 = \\$236.77'},
        {text: 'Compare the two amounts of interest. A higher simple rate can beat a lower compound rate over a few years.', tex: '240 - 236.77 = \\$3.23'}
      ],
      answer: 'Bank A pays more interest, by $\\$3.23$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Dividing by the new amount: a price rises from $\\$40$ to $\\$50$, so "the increase is $\\frac{10}{50} \\times 100 = 20\\%$".',
      right: 'Divide the change by the original price: $\\frac{10}{40} \\times 100 = 25\\%$.',
      why: 'A percentage change compares the change with where you started. Test it: a $20\\%$ rise on $\\$40$ is only $\\$8$, which gives $\\$48$, not $\\$50$.'
    },
    {
      wrong: 'Using $1.5$ as the multiplier for a $5\\%$ increase: $\\$60 \\times 1.5 = \\$90$.',
      right: '$5\\% = 0.05$, so the multiplier is $1.05$: $\\$60 \\times 1.05 = \\$63$.',
      why: '$1.5$ is $150\\%$, which adds $50\\%$ (half as much again). A $5\\%$ rise on $\\$60$ is only $\\$3$.'
    },
    {
      wrong: 'Adding up compound interest: "$5\\%$ compound interest for $2$ years on $\\$1000$ is $10\\%$, so $\\$1100$".',
      right: 'Multiply by $1.05$ once for each year: $1000 \\times 1.05^2 = \\$1102.50$.',
      why: 'In the second year the $5\\%$ is worked out on $\\$1050$, not on $\\$1000$, so it earns $\\$52.50$, not $\\$50$. Compound interest multiplies; it does not add.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Without a calculator, work out $15\\%$ of $60$.',
      answer: {type: 'number', value: 9},
      hint: 'Find $10\\%$ first by dividing by $10$. Then $5\\%$ is half of that.',
      solution: ['$10\\%$ of $60$ is $60 \\div 10 = 6$.', '$5\\%$ is half of that: $3$.', '$15\\% = 6 + 3 = 9$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Amir scores $18$ out of $40$ in a test. Write his score as a percentage.',
      answer: {type: 'number', value: 45, unit: '%'},
      hint: 'Write the score as a fraction of the total, then multiply by $100$.',
      solution: ['$\\dfrac{18}{40} = 0.45$', '$0.45 \\times 100 = 45\\%$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which number do you multiply by to **increase** an amount by $6\\%$?',
      answer: {type: 'mcq', choices: ['$1.06$', '$1.6$', '$0.06$', '$0.94$'], correct: 0,
        why: {1: '$1.6$ means $160\\%$, which is a $60\\%$ increase. $6\\%$ is $0.06$, so the multiplier is $1 + 0.06$.',
          2: 'Multiplying by $0.06$ gives only the increase ($6\\%$ of the amount), not the new amount.',
          3: '$0.94$ is $94\\%$: that is the multiplier for a $6\\%$ **decrease**.'}},
      hint: 'After the increase you have $100\\% + 6\\%$ of the original. Write that percentage as a decimal.',
      solution: ['$100\\% + 6\\% = 106\\%$', '$106\\% = 1.06$, so multiply by $1.06$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A shirt costs $\\$25$. In a sale its price is reduced by $20\\%$. Work out the sale price.',
      figure: {view: [-0.5, 10.5, -1.2, 2.5], equal: true, aspect: 3, items: [
        {rect: [[0, 0], 10, 1.4], color: 'white'},
        {seg: [[2, 0], [2, 1.4]], color: 'muted', dashed: true}, {seg: [[4, 0], [4, 1.4]], color: 'muted', dashed: true},
        {seg: [[6, 0], [6, 1.4]], color: 'muted', dashed: true},
        {rect: [[8, 0], 2, 1.4], color: 'pink', fill: true},
        {label: [5, 1.4], text: '$\\$25$', anchor: 'n'},
        {label: [9, 0], text: '$20\\%$ off', anchor: 's', color: 'pink'}
      ]},
      answer: {type: 'number', value: 20, unit: '$'},
      hint: '$20\\%$ is one fifth of the price. Find it and take it away.',
      solution: ['$10\\%$ of $\\$25$ is $\\$2.50$, so $20\\%$ is $\\$5$.', 'Sale price $= \\$25 - \\$5 = \\$20$.', 'Or: $80\\%$ is left, and $0.8 \\times 25 = 20$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The exchange rate is $\\$1 = \\text{RM } 4.50$. Change $\\$40$ into ringgit (RM).',
      answer: {type: 'number', value: 180, unit: 'RM'},
      hint: 'Every dollar is worth $4.50$ ringgit, so you will get more ringgit than dollars.',
      solution: ['Dollars to ringgit: multiply by the rate.', '$40 \\times 4.5 = 180$', 'So $\\$40 = \\text{RM } 180$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Write $45$ cm as a percentage of $2$ m.',
      answer: {type: 'number', value: 22.5, unit: '%'},
      hint: 'Change both lengths to the same unit before you make a fraction.',
      solution: ['$2$ m $= 200$ cm', '$\\dfrac{45}{200} \\times 100 = 22.5\\%$']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'Increase $\\$350$ by $8\\%$.',
      answer: {type: 'number', value: 378, unit: '$'},
      hint: 'Find the multiplier for an $8\\%$ increase first.',
      solution: ['Multiplier: $100\\% + 8\\% = 108\\% = 1.08$', '$350 \\times 1.08 = 378$', 'The new amount is $\\$378$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Dev buys a used car for $\\$12\\,000$ and sells it a year later for $\\$9000$. What is his percentage loss?',
      answer: {type: 'mcq', choices: ['$25\\%$', '$33\\tfrac{1}{3}\\%$', '$75\\%$', '$\\$3000$'], correct: 0,
        why: {1: 'You divided by the selling price. A percentage loss compares the loss with the **original** (cost) price: $\\frac{3000}{12\\,000}$.',
          2: '$\\frac{9000}{12\\,000} = 75\\%$ is how much of the value is **left**, not how much was lost.',
          3: 'That is the loss as an amount of money. The question asks for it as a percentage of the cost price.'}},
      hint: 'Find the loss in dollars first. Then compare it with the price he paid.',
      solution: ['Loss $= \\$12\\,000 - \\$9000 = \\$3000$', 'Percentage loss $= \\dfrac{3000}{12\\,000} \\times 100 = 25\\%$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Lina invests $\\$1500$ at $3\\%$ per year **simple** interest. Work out the total interest she earns in $4$ years.',
      answer: {type: 'number', value: 180, unit: '$'},
      hint: 'Simple interest is the same every year, so work out one year first.',
      solution: ['One year: $3\\%$ of $\\$1500$ is $0.03 \\times 1500 = \\$45$.', 'Four years: $4 \\times \\$45 = \\$180$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A painting bought for $\\$800$ rises in value by $150\\%$. Work out its new value.',
      answer: {type: 'number', value: 2000, unit: '$'},
      hint: 'The new value is the original $100\\%$ plus another $150\\%$. What multiplier is that?',
      solution: ['$100\\% + 150\\% = 250\\%$, so the multiplier is $2.5$.', '$800 \\times 2.5 = 2000$', 'The new value is $\\$2000$.']
    },
    {
      id: 'q11', level: 2, calc: true,
      prompt: 'Which calculation gives the value of $\\$500$ after $3$ years at $4\\%$ per year **compound** interest?',
      answer: {type: 'mcq', choices: ['$500 \\times 1.04^3$', '$500 \\times 1.12$', '$500 \\times 1.04 \\times 3$', '$500 \\times 0.04^3$'], correct: 0,
        why: {1: '$1.12$ adds $3 \\times 4\\% = 12\\%$ of the original: that is **simple** interest. Compound interest earns interest on the interest too.',
          2: 'Multiplying by $3$ triples the whole amount. Each year multiplies the balance by $1.04$, so use $1.04$ three times.',
          3: '$0.04$ gives only the interest, and $0.04^3$ is tiny. The multiplier for a $4\\%$ increase is $1.04$.'}},
      hint: 'Each year the balance is multiplied by the same number. How many times does that happen?',
      solution: ['A $4\\%$ increase each year means multiplying by $1.04$ each year.', 'After $3$ years: $500 \\times 1.04 \\times 1.04 \\times 1.04 = 500 \\times 1.04^3$, which is $\\$562.43$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A price goes **up** by $10\\%$. Then the new price goes **down** by $10\\%$. Compared with the original price, the final price is…',
      answer: {type: 'mcq', choices: ['lower', 'the same', 'higher'], correct: 0,
        why: {1: 'The two changes do not cancel. The $10\\%$ fall is taken from the **bigger** price, so more comes off than went on. Try $\\$100$: up to $\\$110$, then down to $\\$99$.',
          2: 'This is the slip of treating the $10\\%$ fall as if it were smaller than the $10\\%$ rise. It is $10\\%$ of the bigger price, so it takes off more than the rise added. $\\$100$ ends at $\\$99$, not above $\\$100$.'}},
      hint: 'Try it with a price of $\\$100$.',
      solution: ['Try $\\$100$. Up $10\\%$: $100 \\times 1.1 = \\$110$.', 'Down $10\\%$: $110 \\times 0.9 = \\$99$.', 'In one step: $1.1 \\times 0.9 = 0.99$, so the final price is $99\\%$ of the original: **lower**.']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'Raj invests $\\$3500$ at $2.5\\%$ per year compound interest. Calculate the value of his investment at the end of $4$ years. Give your answer correct to the nearest cent.',
      answer: {type: 'number', value: 3500 * 1.025 ** 4, dp: 2, unit: '$'},
      hint: 'Each year the value is multiplied by the same multiplier. Use it once for each year.',
      solution: ['Multiplier for a $2.5\\%$ increase: $1.025$', '$3500 \\times 1.025^4 = 3863.345\\ldots$', 'Value: $\\$3863.35$ (to the nearest cent)']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'A sofa has a cash price of $\\$1250$. Sam pays a deposit of $20\\%$ of the cash price, then $12$ monthly payments of $\\$90$. Work out the extra amount Sam pays as a percentage of the cash price.',
      answer: {type: 'number', value: 6.4, unit: '%'},
      hint: 'Find the total Sam pays: the deposit plus all the monthly payments. Then compare the extra with the cash price.',
      solution: ['Deposit: $0.2 \\times 1250 = \\$250$', 'Payments: $12 \\times \\$90 = \\$1080$', 'Total: $\\$250 + \\$1080 = \\$1330$, so the extra is $\\$1330 - \\$1250 = \\$80$.', '$\\dfrac{80}{1250} \\times 100 = 6.4\\%$']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'Ana changes RM 900 into euros when the exchange rate is €1 = RM 5. She spends $65\\%$ of the euros on holiday. She changes the rest back into ringgit when the rate is €1 = RM 4.85. How many ringgit does she get back?',
      answer: money(305.55, 'RM'),
      hint: 'Ringgit to euros: divide by the rate. Euros back to ringgit: multiply. What percentage of the euros is left?',
      solution: ['$900 \\div 5 = 180$, so she gets €180.', 'She has $100\\% - 65\\% = 35\\%$ left: $0.35 \\times 180 = 63$, so €63.', '$63 \\times 4.85 = 305.55$, so she gets back $\\text{RM } 305.55$.']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'The number of visitors to a museum rose from $2400$ in 2023 to $5640$ in 2025. Calculate the percentage increase.',
      answer: {type: 'number', value: 135, unit: '%'},
      hint: 'Find the increase, then divide it by the number you started with.',
      solution: ['Increase $= 5640 - 2400 = 3240$', '$\\dfrac{3240}{2400} \\times 100 = 135\\%$', 'More than $100\\%$: the number of visitors more than doubled.']
    },
    {
      id: 'q17', level: 3, calc: true,
      prompt: 'Lena earns $\\$15.40$ per hour and works $38$ hours each week. She gets a pay rise of $3.5\\%$. How much more does she earn each week after the rise? Give your answer correct to the nearest cent.',
      answer: {type: 'number', value: 15.4 * 38 * 0.035, dp: 2, unit: '$'},
      hint: 'Find her weekly pay first. The extra is $3.5\\%$ of it.',
      solution: ['Weekly pay: $38 \\times \\$15.40 = \\$585.20$', 'Rise: $0.035 \\times 585.20 = 20.482$', 'She earns $\\$20.48$ more each week (to the nearest cent).']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // r% of an amount without a calculator, built from 10% and 5%
      id: 'g-percent-of', level: 1,
      make(r) {
        const p = r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80, 90]);
        const A = 20 * r.int(2, 30);
        const ans = (p * A) / 100, tenth = A / 10, half = tenth / 2;
        const tens = Math.floor(p / 10), five = p % 10 === 5;
        const kind = r.pick(['plain', 'money', 'mass', 'people']);
        const prompt = {
          plain: `Without a calculator, work out $${p}\\%$ of $${A}$.`,
          money: `Without a calculator, work out $${p}\\%$ of $\\$${A}$.`,
          mass: `A sack holds $${A}$ kg of rice. $${p}\\%$ of the rice is sold. What mass of rice is sold?`,
          people: `In a survey of $${A}$ people, $${p}\\%$ say they cycle to work. How many people is that?`
        }[kind];
        const show = x => (kind === 'money' ? `\\$${x}` : `${x}`);
        const lines = [`$10\\%$ of $${show(A)}$ is $${show(A)} \\div 10 = ${show(tenth)}$.`];
        if (tens > 1) lines.push(`$${tens * 10}\\%$ is $${tens} \\times ${show(tenth)} = ${show(tens * tenth)}$.`);
        if (five) lines.push(`$5\\%$ is half of $10\\%$: $${show(tenth)} \\div 2 = ${show(half)}$.`);
        if (five && tens >= 1) lines.push(`$${p}\\% = ${show(tens * tenth)} + ${show(half)} = ${show(ans)}$`);
        lines.push(kind === 'mass' ? `So $${ans}$ kg of rice is sold.` : kind === 'people' ? `So $${ans}$ people cycle to work.` : `So $${p}\\%$ of $${show(A)}$ is $${show(ans)}$.`);
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value: ans, ...(kind === 'money' ? {unit: '$'} : kind === 'mass' ? {unit: 'kg'} : {})},
          hint: p === 5 ? 'Find $10\\%$ first by dividing by $10$, then halve it.'
            : five ? 'Find $10\\%$ by dividing by $10$ and build up the tens from it. Then add $5\\%$, which is half of $10\\%$.'
              : 'Find $10\\%$ by dividing by $10$, then multiply to build up the percentage you need.',
          solution: lines
        };
      }
    },
    {
      // one quantity as a percentage of another (part ÷ whole × 100), sometimes with a change of units
      id: 'g-as-percent', level: 1,
      make(r) {
        const kind = r.pick(['test', 'club', 'mix', 'length', 'money']);
        const b = {test: r.pick([20, 25, 40, 50, 60, 75, 80, 100]), club: r.pick([40, 50, 60, 80, 120, 150, 200, 250]), mix: r.pick([200, 250, 300, 400, 500, 600, 750]),
          length: 100 * r.pick([1, 2, 3, 4, 5, 6, 8]), money: r.pick([20, 25, 40, 50, 60, 75, 80, 120, 150, 200, 250])}[kind];
        const pct = r.pick([5, 8, 12, 15, 16, 20, 24, 25, 30, 32, 35, 36, 40, 44, 45, 48, 55, 60, 64, 65, 68, 70, 72, 75, 76, 80, 84, 85, 88, 90, 92, 95]
          .filter(p => (p * b) % 100 === 0));
        const a = (pct * b) / 100, name = r.pick(NAMES);
        const prompt = {
          test: `${name} scores $${a}$ out of $${b}$ in a test. Write this score as a percentage.`,
          club: `A club has $${b}$ members, and $${a}$ of them are under $18$. What percentage of the members are under $18$?`,
          mix: `A $${b}$ g bag of trail mix contains $${a}$ g of nuts. What percentage of the mix is nuts?`,
          length: `Write $${a}$ cm as a percentage of $${b / 100}$ m.`,
          money: `${name} is paid $\\$${b}$ and saves $\\$${a}$ of it. What percentage of the money is saved?`
        }[kind];
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value: pct, unit: '%'},
          hint: kind === 'length' ? `Change $${b / 100}$ m into centimetres first, so both lengths are in the same unit.` : 'Write it as a fraction, part over whole, then multiply by $100$.',
          solution: [...(kind === 'length' ? [`$${b / 100}$ m $= ${b}$ cm`] : []), `$\\dfrac{${a}}{${b}} = ${tex.num(a / b)}$`, `$${tex.num(a / b)} \\times 100 = ${pct}\\%$`]
        };
      }
    },
    {
      // the multiplier for an increase or decrease, or the percentage change a multiplier makes
      id: 'g-multiplier', level: 1,
      make(r) {
        const kind = r.pick(['up', 'down', 'up', 'down', 'back']);
        if (kind === 'back') {
          const up = r.chance(0.5);
          const p = up ? r.pick([4, 6, 9, 15, 24, 35, 40, 60, 120, 150]) : r.pick([3, 8, 12, 16, 25, 30, 45, 60]);
          const m = up ? 1 + p / 100 : 1 - p / 100;
          return {
            level: 1, calc: false,
            prompt: `Multiplying an amount by $${tex.num(m)}$ ${up ? 'increases' : 'decreases'} it by what percentage?`,
            answer: {type: 'number', value: p, unit: '%'},
            hint: 'Write the multiplier as a percentage. How far is that from $100\\%$?',
            solution: [`$${tex.num(m)} = ${tex.num(m * 100)}\\%$ of the original amount.`,
              up ? `$${tex.num(100 + p)}\\% - 100\\% = ${p}\\%$, so it is an increase of $${p}\\%$.` : `$100\\% - ${tex.num(100 - p)}\\% = ${p}\\%$, so it is a decrease of $${p}\\%$.`]
          };
        }
        const up = kind === 'up', over = up && r.chance(0.2);
        const p = over ? r.pick([110, 120, 150, 175, 200, 250]) : up ? r.pick([2, 2.5, 3, 5, 6, 7, 8, 12, 15, 17.5, 20, 35]) : r.pick([2, 4, 5, 8, 12, 15, 17.5, 20, 25, 30, 35, 40]);
        const m = up ? 1 + p / 100 : 1 - p / 100;
        const ctx = over ? `The value of a rare coin rises by $${p}\\%$.`
          : up ? r.pick([`A price is increased by $${tex.num(p)}\\%$.`, `A tax of $${tex.num(p)}\\%$ is added to a bill.`, `A town's population grows by $${tex.num(p)}\\%$.`, `A worker gets a pay rise of $${tex.num(p)}\\%$.`])
            : r.pick([`A price is reduced by $${tex.num(p)}\\%$ in a sale.`, `A car loses $${tex.num(p)}\\%$ of its value.`, `A shop gives a discount of $${tex.num(p)}\\%$.`, `The number of fish in a lake falls by $${tex.num(p)}\\%$.`]);
        return {
          level: 1, calc: false,
          prompt: `${ctx} Write down the multiplier that changes the original amount into the new amount.`,
          answer: {type: 'number', value: roundTo(m, 6)},
          hint: up ? 'After the increase you have $100\\%$ plus the extra. Write that percentage as a decimal.' : 'After the decrease, $100\\%$ minus the decrease is left. Write that percentage as a decimal.',
          solution: [up ? `$100\\% + ${tex.num(p)}\\% = ${tex.num(100 + p)}\\%$` : `$100\\% - ${tex.num(p)}\\% = ${tex.num(100 - p)}\\%$`,
            `$${tex.num(up ? 100 + p : 100 - p)}\\% = ${tex.num(m)}$, so the multiplier is $${tex.num(m)}$.`]
        };
      }
    },
    {
      // increase or decrease an amount by r% with a multiplier (sale, price rise, service charge, pay, value, population)
      id: 'g-change-amount', level: 2,
      make(r) {
        const kind = r.pick(['sale', 'rise', 'charge', 'pay', 'car', 'town']);
        const name = r.pick(NAMES), item = r.pick(ITEMS);
        const cur = kind === 'sale' || kind === 'rise' ? r.pick(['$', '$', 'RM']) : '$';
        const inc = !['sale', 'car'].includes(kind);
        let A, p;
        if (kind === 'sale') { A = r.int(24, 480); p = r.pick([5, 10, 15, 20, 25, 30, 35, 40]); }
        else if (kind === 'rise') { A = r.int(24, 480); p = r.pick([3, 4, 5, 6, 8, 12, 15, 18]); }
        else if (kind === 'charge') { A = r.int(18, 140); p = r.pick([5, 8, 10, 12, 15]); }
        else if (kind === 'pay') { A = 2 * r.int(150, 360); p = r.pick([2, 2.5, 3, 3.5, 4, 5, 6]); }
        else if (kind === 'car') { A = 1000 * r.int(6, 24); p = r.pick([8, 10, 12, 15, 18, 20, 25]); }
        else { A = 100 * r.int(30, 80); p = r.pick([4, 5, 6, 8, 12, 15, 20, 25]); }
        const pc = inc ? 100 + p : 100 - p, m = pc / 100;
        while (oneDp((A * pc) / 100)) A += kind === 'pay' ? 2 : 1;   // money answers: whole or exact cents
        const ans = roundTo((A * pc) / 100, 2);
        const isMoney = kind !== 'town';
        const prompt = {
          sale: `A ${item} costs $${cash(A, cur)}$. In a sale, its price is reduced by $${p}\\%$. Work out the sale price.`,
          rise: `The price of a ${item} is $${cash(A, cur)}$. The price goes up by $${p}\\%$. Work out the new price.`,
          charge: `A meal costs $${cash(A)}$. A service charge of $${p}\\%$ is added to the bill. Work out the total cost.`,
          pay: `${name} earns $${cash(A)}$ per week and gets a pay rise of $${tex.num(p)}\\%$. Work out ${name}'s new weekly pay.`,
          car: `A car is worth $${cash(A)}$. In one year its value falls by $${p}\\%$. Work out its value after one year.`,
          town: `A town has a population of $${tex.num(A)}$. Over ten years the population increases by $${p}\\%$. Work out the new population.`
        }[kind];
        const label = {sale: 'Sale price', rise: 'New price', charge: 'Total cost', pay: 'New weekly pay', car: 'Value after one year', town: 'New population'}[kind];
        const lines = [`Multiplier: $100\\% ${inc ? '+' : '-'} ${tex.num(p)}\\% = ${tex.num(pc)}\\% = ${tex.num(m)}$`, `$${tex.num(A)} \\times ${tex.num(m)} = ${tex.num(ans)}$`,
          `${label}: $${isMoney ? cash(ans, cur) : tex.num(ans)}$`];
        return {
          level: 2, calc: true, prompt,
          answer: isMoney ? money(ans, cur) : {type: 'number', value: ans},
          hint: inc ? 'Work out the multiplier: what percentage of the original do you end up with after the increase?' : 'Work out the multiplier: what percentage of the original is left after the decrease?',
          solution: lines
        };
      }
    },
    {
      // percentage change, profit or loss: change ÷ original × 100
      id: 'g-percent-change', level: 2,
      make(r) {
        const kind = r.pick(['profit', 'loss', 'price', 'members']);
        const inc = kind === 'profit' || (kind !== 'loss' && r.chance(0.5));
        const O = 20 * r.int(2, 40);
        const p = inc ? r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 80, 120, 150]) : r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 80]);
        const N = (O * (inc ? 100 + p : 100 - p)) / 100, d = Math.abs(N - O);
        const name = r.pick(NAMES), item = r.pick(ITEMS), word = inc ? 'increase' : 'decrease';
        const prompt = {
          profit: `A shopkeeper buys a ${item} for $\\$${O}$ and sells it for $\\$${N}$. Work out the percentage profit.`,
          loss: `${name} buys a ${item} for $\\$${O}$ and later sells it for $\\$${N}$. Work out the percentage loss.`,
          price: `The price of a ${item} changes from $\\$${O}$ to $\\$${N}$. Work out the percentage ${word}.`,
          members: `The number of members of a club ${inc ? 'rises' : 'falls'} from $${O}$ to $${N}$. Work out the percentage ${word}.`
        }[kind];
        const label = {profit: 'Profit', loss: 'Loss'}[kind] || cap(word);
        return {
          level: 2, calc: true, prompt,
          answer: {type: 'number', value: p, unit: '%'},
          hint: 'Work out the change first. Then divide it by the **original** amount, not the new one, and multiply by $100$.',
          solution: [`${label} $= ${Math.max(O, N)} - ${Math.min(O, N)} = ${d}$`, `$\\dfrac{${d}}{${O}} \\times 100 = ${p}\\%$`,
            `Check: $${O} \\times ${tex.num((inc ? 100 + p : 100 - p) / 100)} = ${N}$ $\\checkmark$`]
        };
      }
    },
    {
      // simple interest: the same amount every year
      id: 'g-simple-interest', level: 2,
      make(r) {
        const P = r.pick([200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2400, 2500, 3000, 4000, 5000, 6000]);
        const rate = r.pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6]);
        const one = roundTo((P * rate) / 100, 2);
        let n = r.int(2, 8);
        if (oneDp(one * n)) n++;                // $7.50 a year: an even number of years gives whole dollars
        const I = roundTo(one * n, 2);
        const name = r.pick(NAMES), ask = r.pick(['interest', 'total', 'borrow']);
        const prompt = {
          interest: `${name} invests $\\$${P}$ at $${tex.num(rate)}\\%$ per year simple interest. Work out the total interest earned in $${n}$ years.`,
          total: `${name} puts $\\$${P}$ into a savings account that pays $${tex.num(rate)}\\%$ per year simple interest. How much is in the account after $${n}$ years?`,
          borrow: `${name} borrows $\\$${P}$ for $${n}$ years at $${tex.num(rate)}\\%$ per year simple interest. How much interest does ${name} pay altogether?`
        }[ask];
        return {
          level: 2, calc: true, prompt,
          answer: money(ask === 'total' ? P + I : I),
          hint: 'Simple interest is the same every year, because it is always worked out on the starting amount. Find one year first.',
          solution: [`One year: $${tex.num(rate / 100)} \\times ${P} = ${cash(one)}$`, `$${n}$ years: $${n} \\times ${cash(one)} = ${cash(I)}$`,
            ...(ask === 'total' ? [`Total: $${cash(P)} + ${cash(I)} = ${cash(P + I)}$`] : [])]
        };
      }
    },
    {
      // change money from one currency to another: multiply one way, divide the other
      id: 'g-currency', level: 2,
      make(r) {
        const pr = r.pick(PAIRS), k = r.pick(pr.rates);
        const back = pr.back && r.chance(0.5);
        let B = r.int(4, 60) * 5;             // whole amount in the `from` currency
        while (oneDp(B * k)) B++;              // the converted amount is whole or exact cents
        const X = roundTo(B * k, 2);           // the same money in the `to` currency
        const rate = rateText(pr.from, pr.to, k);
        if (back) {
          return {
            level: 2, calc: true,
            prompt: `The exchange rate is ${rate}. Change ${amt(X, pr.to)} into ${pr.fromName}.`,
            answer: money(B, pr.from),
            hint: `Each ${pr.fromOne} is worth more than one ${pr.toOne}, so you should end up with a smaller number of ${pr.fromName}.`,
            solution: [`${cap(pr.toName)} to ${pr.fromName}: divide by the rate.`, `$${fmt(X)} \\div ${tex.num(k)} = ${B}$`, `So ${amt(X, pr.to)} is $${cash(B, pr.from)}$.`]
          };
        }
        return {
          level: 2, calc: true,
          prompt: `The exchange rate is ${rate}. Change ${amt(B, pr.from)} into ${pr.toName}.`,
          answer: money(X, pr.to),
          hint: `Each ${pr.fromOne} is worth more than one ${pr.toOne}, so you should end up with a bigger number of ${pr.toName}.`,
          solution: [`${cap(pr.fromName)} to ${pr.toName}: multiply by the rate.`, `$${B} \\times ${tex.num(k)} = ${tex.num(X)}$`, `So ${amt(B, pr.from)} is $${cash(X, pr.to)}$.`]
        };
      }
    },
    {
      // compound interest: multiply by the multiplier once per year, round to the nearest cent at the end
      id: 'g-compound', level: 3,
      make(r) {
        const P = r.pick([500, 800, 1200, 1500, 2000, 2500, 3000, 4000, 4500, 5000, 6000, 7500, 8000]);
        const rate = r.pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6]), m = 1 + rate / 100;
        let n = r.int(2, 5), V = P * m ** n;
        // make rounding necessary, and never a half-cent tie such as 8615.125 (float noise could round it either way)
        while (Math.abs(V * 1000 - Math.round(V * 1000)) < 1e-6 && n < 12) { n++; V = P * m ** n; }
        const name = r.pick(NAMES), ask = r.pick(['value', 'value', 'interest']);
        const I = V - P;
        return {
          level: 3, calc: true,
          prompt: ask === 'value'
            ? `${name} invests $\\$${P}$ at $${tex.num(rate)}\\%$ per year compound interest. Calculate the value of the investment at the end of $${n}$ years. Give your answer correct to the nearest cent.`
            : `${name} saves $\\$${P}$ in an account that pays $${tex.num(rate)}\\%$ per year compound interest. Calculate the total interest earned in $${n}$ years. Give your answer correct to the nearest cent.`,
          answer: {type: 'number', value: ask === 'value' ? V : I, dp: 2, unit: '$'},
          hint: 'Each year the amount is multiplied by the same multiplier. How many times is it applied?',
          solution: [`Multiplier: $100\\% + ${tex.num(rate)}\\% = ${tex.num(100 + rate)}\\% = ${tex.num(m)}$`, `$${P} \\times ${tex.num(m)}^{${n}} = ${calc(V)}$`,
            ...(ask === 'value' ? [`Value: $\\$${roundTo(V, 2).toFixed(2)}$ (to the nearest cent)`]
              : [`Interest $= ${calc(V)} - ${P} = ${calc(I)}$`, `Interest: $\\$${roundTo(I, 2).toFixed(2)}$ (to the nearest cent)`])]
        };
      }
    },
    {
      // holiday money: change, spend a percentage, change the rest back at a new rate
      id: 'g-currency-trip', level: 3,
      make(r) {
        const t = r.pick(TRIPS), k1 = r.pick(t.k1), k2 = roundTo(k1 - r.pick(t.drop), 2);
        let F, p, L;
        for (let i = 0; i < 40; i++) {           // re-pick until the money back is whole or exact cents
          F = 20 * r.int(5, 30); p = r.pick([35, 40, 45, 55, 60, 65, 70, 75, 80]); L = (F * (100 - p)) / 100;
          if (!oneDp(L * k2)) break;
        }
        const X = roundTo(F * k1, 2), back = roundTo(L * k2, 2);
        const name = r.pick(NAMES);
        const away = v => amt(v, t.away);
        return {
          level: 3, calc: true,
          prompt: `${name} changes $${cash(X, t.home)}$ into ${t.awayName} when the exchange rate is ${rateText(t.away, t.home, k1)}. ${name} spends $${p}\\%$ of the ${t.awayName} on holiday, then changes the rest back into ${t.homeName} when the rate is ${rateText(t.away, t.home, k2)}. How much does ${name} get back, in ${t.homeName}?`,
          answer: money(back, t.home),
          hint: `${cap(t.homeName)} to ${t.awayName}: divide by the rate. Then find how many ${t.awayName} are left, and change those back with the new rate.`,
          solution: [`$${fmt(X)} \\div ${tex.num(k1)} = ${F}$, so ${name} gets ${away(F)}.`,
            `${cap(t.awayName)} left: $100\\% - ${p}\\% = ${100 - p}\\%$, and $${tex.num((100 - p) / 100)} \\times ${F} = ${L}$, so ${away(L)}.`,
            `$${L} \\times ${tex.num(k2)} = ${tex.num(back)}$, so ${name} gets back $${cash(back, t.home)}$.`]
        };
      }
    },
    {
      // buying with a deposit and monthly payments: the extra paid, as an amount or a percentage
      id: 'g-deposit', level: 3,
      make(r) {
        const item = r.pick(['sofa', 'laptop', 'fridge', 'motorbike', 'television', 'bed', 'washing machine']);
        const P = r.pick([400, 500, 800, 1000, 1200, 1500, 1600, 2000, 2400, 2500]), d = r.pick([10, 15, 20, 25]);
        const combos = [];
        for (const e of [4, 5, 6, 8, 10, 12, 15]) for (const n of [6, 10, 12, 18, 24]) {
          const T = (P * (100 + e)) / 100, R = T - (P * d) / 100;
          if (Number.isInteger(T) && Number.isInteger(R) && (R * 100) % n === 0) combos.push([e, n]);   // payment in whole cents
        }
        const [e, n] = r.pick(combos);
        const T = (P * (100 + e)) / 100, dep = (P * d) / 100, R = T - dep, m = R / n;
        const name = r.pick(NAMES), ask = r.pick(['pct', 'extra']);
        return {
          level: 3, calc: true,
          prompt: `The cash price of a ${item} is $\\$${P}$. ${name} pays a deposit of $${d}\\%$ of the cash price, then $${n}$ monthly payments of $${cash(m)}$. ${ask === 'pct' ? 'Work out the extra amount paid as a percentage of the cash price.' : `How much more than the cash price does ${name} pay altogether?`}`,
          answer: ask === 'pct' ? {type: 'number', value: e, unit: '%'} : money(T - P),
          hint: 'Add the deposit and all the monthly payments to find the total paid. Then compare that with the cash price.',
          solution: [`Deposit: $${tex.num(d / 100)} \\times ${P} = ${cash(dep)}$`, `Payments: $${n} \\times ${cash(m)} = ${cash(R)}$`,
            `Total paid: $${cash(dep)} + ${cash(R)} = ${cash(T)}$`, `Extra: $${cash(T)} - ${cash(P)} = ${cash(T - P)}$`,
            ...(ask === 'pct' ? [`$\\dfrac{${T - P}}{${P}} \\times 100 = ${e}\\%$`] : [])]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: the part you pay / keep is green, what comes off is pink, an increase is orange.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'figure',
        figure: {view: [-0.8, 10.8, -1.2, 2.6], equal: true},
        beats: [
          {say: 'A jacket costs eighty dollars, and the sale sign says thirty per cent off. How much do you pay?',
            do: [{title: 'Percentages and money'},
              {draw: [{rect: [[0, 0], 10, 1.5], color: 'white'}, {label: [5, 1.5], text: '$100\\% = \\$80$', anchor: 'n'}]},
              {text: 'A jacket costs $\\$80$. The sale sign says $30\\%$ off.'}]},
          {say: 'Per cent means out of a hundred. Cut the price into ten equal pieces: each piece is ten per cent, or eight dollars.',
            do: [{draw: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => ({seg: [[x, 0], [x, 1.5]], color: 'muted', dashed: true}))},
              {draw: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => ({label: [x + 0.5, 0.75], text: '$\\$8$'}))},
              {math: '10\\% \\text{ of } \\$80 = \\$80 \\div 10 = \\$8'}]},
          {say: 'Thirty per cent is three pieces. Three eights are twenty four, so twenty four dollars comes off.',
            do: [{draw: [{rect: [[7, 0], 3, 1.5], color: 'pink', fill: true}, {label: [8.5, 0], text: '$30\\%$ off', anchor: 's', color: 'pink'}]},
              {math: '30\\% = 3 \\times \\$8 = \\$24'}]},
          {say: 'The other seven pieces, seventy per cent, are what you pay: seven eights, fifty six dollars.',
            do: [{draw: [{rect: [[0, 0], 7, 1.5], color: 'green', fill: true}, {label: [3.5, 0], text: '$70\\%$ to pay', anchor: 's', color: 'green'}]},
              {math: '70\\% = 7 \\times \\$8 = \\$56'}]},
          {say: 'Or do it in one step. You pay seventy per cent, so multiply by nought point seven. That number is the multiplier.',
            do: [{math: '\\$80 \\times 0.7 = \\$56', id: 'one', note: 'the **multiplier** is $0.7$'}, {box: 'one'}]}
        ]
      },
      {
        chapter: 'Multipliers',
        layout: 'split',
        figure: {view: [-0.3, 7.0, -0.1, 7.0], equal: true},
        beats: [
          {say: 'Every percentage change starts from the original amount. The original is always one hundred per cent.',
            do: [{title: 'Multipliers'}, {draw: BAR100}, {math: '\\text{original} = 100\\%', id: 'o'}]},
          {say: 'Increase it by fifteen per cent and you have one hundred and fifteen per cent. So multiply by one point one five.',
            do: [{draw: BAR_UP}, {math: '100\\% + 15\\% = 115\\% \\quad\\rightarrow\\quad \\times 1.15', id: 'inc'}]},
          {say: 'Decrease it by fifteen per cent and eighty five per cent is left. So multiply by nought point eight five.',
            do: [{draw: BAR_DOWN}, {math: '100\\% - 15\\% = 85\\% \\quad\\rightarrow\\quad \\times 0.85', id: 'dec'}]},
          {say: 'Bigger than one: the amount grows. Less than one: it shrinks.',
            do: [{text: 'Multiplier bigger than $1$: an increase.', tone: 'accent'}, {text: 'Multiplier smaller than $1$: a decrease.', tone: 'accent'}]},
          {say: 'Careful: five per cent is nought point nought five, so a five per cent rise is times one point nought five, not one point five.',
            do: [{math: '5\\% \\text{ rise: } \\times 1.05', id: 'five'}, {math: '\\times 1.5', id: 'w', note: '$1.5 = 150\\%$: a $50\\%$ rise'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'A phone costs three hundred and eighty dollars. Its price rises by twelve per cent. Find the new price.',
            do: [{title: 'Using a multiplier'}, {text: 'A phone costs $\\$380$. Its price rises by $12\\%$. Find the new price.'}]},
          {say: 'One hundred plus twelve is one hundred and twelve per cent, so the multiplier is one point one two.',
            do: [{math: '100\\% + 12\\% = 112\\% \\quad\\rightarrow\\quad \\times 1.12', id: 'm'}]},
          {say: 'Three hundred and eighty times one point one two: the calculator shows four hundred and twenty five point six.',
            do: [{math: '380 \\times 1.12 = 425.6', id: 'c'}]},
          {say: 'In money, that means four hundred and twenty five dollars sixty.',
            do: [{math: '\\text{new price} = \\$425.60', id: 'ans', note: '$425.6$ on the display means $\\$425.60$'}, {box: 'ans'}]},
          {say: 'Your turn. A sixty five dollar game is reduced by twenty per cent. Find the sale price.',
            do: [{clear: 'board'}, {text: 'A game costs $\\$65$. Its price is reduced by $20\\%$.'}, {try: 'Find the sale price of the game.', seconds: 7}]},
          {say: 'Eighty per cent is left, so multiply by nought point eight: fifty two dollars.',
            do: [{answer: '$100\\% - 20\\% = 80\\%$, so $\\$65 \\times 0.8 = \\$52$'}]}
        ]
      },
      {
        chapter: 'Percentage change',
        layout: 'split',
        figure: {view: [-0.3, 6.3, 0.3, 5.5], equal: true},
        beats: [
          {say: 'Now the reverse. A shop buys a lamp for forty dollars and sells it for fifty. What is the percentage profit?',
            do: [{title: 'Percentage change'},
              {draw: [{rect: [[0, 3.4], 4.8, 1.2], id: 'cost', color: 'blue', fill: true}, {label: [2.4, 4.6], text: 'cost price $\\$40$', anchor: 'n'}]},
              {draw: [{rect: [[0, 0.8], 4.8, 1.2], color: 'blue', fill: true}, {rect: [[4.8, 0.8], 1.2, 1.2], id: 'gain', color: 'orange', fill: true},
                {label: [3, 2], text: 'selling price $\\$50$', anchor: 'n'}]},
              {text: 'Cost price $\\$40$, selling price $\\$50$.'}]},
          {say: 'The profit is the change in price: fifty minus forty, which is ten dollars.',
            do: [{draw: {label: [5.4, 1.4], text: '$\\$10$'}}, {math: '\\text{profit} = \\$50 - \\$40 = \\$10', id: 'p'}, {highlight: 'gain'}]},
          {say: 'Compare it with the original, the cost price. Ten is a quarter of forty, so the profit is twenty five per cent.',
            do: [{draw: [...[1.2, 2.4, 3.6].map(x => ({seg: [[x, 3.4], [x, 4.6]], color: 'muted', dashed: true})),
              ...[0.6, 1.8, 3, 4.2].map(x => ({label: [x, 4], text: '$\\$10$'}))]},
              {math: '\\dfrac{10}{40} \\times 100 = 25\\%', id: 'r'}, {box: 'r'}]},
          {say: 'A common mistake is dividing by the new price: twenty per cent. But twenty per cent of forty is only eight dollars.',
            do: [{math: '10 \\div 50 \\times 100 = 20\\%', id: 'w', note: 'divided by the new price'}, {strike: 'w'}]},
          {say: 'Always divide the change by the original amount.',
            do: [{math: '\\%\\text{ change} = \\dfrac{\\text{change}}{\\text{original}} \\times 100', id: 'f'}, {box: 'f'}]}
        ]
      },
      {
        chapter: 'Interest',
        layout: 'split',
        figure: {view: [-0.5, 8.3, -1.0, 6.5], equal: true},
        beats: [
          {say: 'Put one thousand dollars in a bank at ten per cent interest per year, for three years.',
            do: [{title: 'Simple and compound interest'}, {math: '\\$1000 \\text{ at } 10\\% \\text{ per year}', id: 'q'},
              {draw: [{seg: [[-0.3, 0], [8.1, 0]], color: 'muted'}, {label: [0.95, 0], text: 'Year 1', anchor: 's'},
                {label: [3.7, 0], text: 'Year 2', anchor: 's'}, {label: [6.45, 0], text: 'Year 3', anchor: 's'},
                {label: [3.9, 6.1], text: 'interest each year'}]}]},
          {say: 'Simple interest is always ten per cent of the original thousand: one hundred dollars a year, three hundred in total.',
            do: [{draw: [0, 2.75, 5.5].flatMap(x => [{rect: [[x, 0], 0.8, 4], color: 'blue', fill: true}, {label: [roundTo(x + 0.4, 2), 4], text: '$\\$100$', anchor: 'n', color: 'blue'}])},
              {math: '\\cblue{\\text{simple: }} 3 \\times \\$100 = \\$300', id: 's'}]},
          {say: 'Compound interest is added to the balance, so you earn interest on the interest. Year one: the same hundred dollars.',
            do: [{draw: [{rect: [[1.45, 0], 0.8, 4], color: 'green', fill: true}, {label: [1.85, 4], text: '$\\$100$', anchor: 'n', color: 'green'}]},
              {math: '\\cgreen{\\text{compound: }} \\$1000 \\rightarrow \\$1100', id: 'c1'}]},
          {say: 'Year two: ten per cent of eleven hundred, a hundred and ten. Year three: ten per cent of twelve ten, a hundred and twenty one.',
            do: [{draw: [{rect: [[4.2, 0], 0.8, 4.4], color: 'green', fill: true}, {label: [4.6, 4.4], text: '$\\$110$', anchor: 'n', color: 'green'},
              {rect: [[6.95, 0], 0.8, 4.84], color: 'green', fill: true}, {label: [7.35, 4.84], text: '$\\$121$', anchor: 'n', color: 'green'}]},
              {math: '\\$1100 \\rightarrow \\$1210 \\rightarrow \\$1331', id: 'c2'}]},
          {say: 'That is times one point one each year. One thousand times one point one cubed is thirteen hundred and thirty one dollars.',
            do: [{math: '1000 \\times 1.1^3 = \\$1331', id: 'ans', note: '$\\times 1.1$ once a year'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Exchange rates',
        layout: 'figure',
        figure: {view: [-1.8, 10.8, -2.1, 2.5], equal: true},
        beats: [
          {say: 'An exchange rate changes one currency into another. Here, one US dollar is worth four point five ringgit.',
            do: [{title: 'Exchange rates'},
              {draw: [{seg: [[0, 1.6], [10.4, 1.6]], color: 'blue'}, {seg: [[0, 0], [10.4, 0]], color: 'green'},
                {seg: [[0, 1.45], [0, 1.75]], color: 'blue'}, {seg: [[0, -0.15], [0, 0.15]], color: 'green'},                {label: [-0.3, 1.6], text: 'dollars', anchor: 'w', color: 'blue'}, {label: [-0.3, 0], text: 'ringgit', anchor: 'w', color: 'green'}]},
              {math: '\\$1 = \\text{RM } 4.50'}]},
          {say: 'On a double number line, one dollar lines up with four point five ringgit.',
            do: [{draw: [{seg: [[0.5, 1.45], [0.5, 1.75]], color: 'blue'}, {seg: [[0.5, -0.15], [0.5, 0.15]], color: 'green'},
              {label: [0.5, 1.75], text: '$\\$1$', anchor: 'n'}, {label: [0.5, -0.15], text: '$\\text{RM } 4.50$', anchor: 's'}]}]},
          {say: 'Dollars to ringgit: each dollar becomes four point five ringgit, so multiply. Twenty dollars is ninety ringgit.',
            do: [{draw: [{seg: [[10, 1.45], [10, 1.75]], color: 'blue'}, {seg: [[10, -0.15], [10, 0.15]], color: 'green'},
              {label: [10, 1.75], text: '$\\$20$', anchor: 'n'}, {label: [10, -0.15], text: '$\\text{RM } 90$', anchor: 's'},
              {vector: [[10, 1.35], [10, 0.25]], color: 'orange', label: '$\\times 4.5$', anchor: 'e'}]},
              {math: '\\$20 \\times 4.5 = \\text{RM } 90'}]},
          {say: 'Ringgit to dollars: divide by four point five. Forty five ringgit is ten dollars.',
            do: [{draw: [{seg: [[5, 1.45], [5, 1.75]], color: 'blue'}, {seg: [[5, -0.15], [5, 0.15]], color: 'green'},
              {label: [5, 1.75], text: '$\\$10$', anchor: 'n'}, {label: [5, -0.15], text: '$\\text{RM } 45$', anchor: 's'},
              {vector: [[5, 0.25], [5, 1.35]], color: 'pink', label: '$\\div 4.5$', anchor: 'e'}]},
              {math: '\\text{RM } 45 \\div 4.5 = \\$10'}]},
          {say: 'Your turn. Change one hundred and seventeen ringgit into dollars.',
            do: [{try: 'Change $\\text{RM } 117$ into dollars.', seconds: 7}]},
          {say: 'Ringgit to dollars, so divide: one hundred and seventeen divided by four point five is twenty six dollars.',
            do: [{answer: '$117 \\div 4.5 = 26$, so $\\text{RM } 117 = \\$26$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. Mira invests two thousand dollars for three years. Which bank pays more interest, and by how much?',
            do: [{title: 'Exam-style'}, {text: 'Mira invests $\\$2000$ for $3$ years. Which bank pays more interest, and by how much?'}]},
          {say: 'Bank A pays four per cent simple interest. Bank B pays three point eight per cent compound interest.',
            do: [{text: 'Bank A: $4\\%$ per year simple interest. Bank B: $3.8\\%$ per year compound interest.', tone: 'accent'}]},
          {say: 'Bank A: four per cent of two thousand is eighty dollars a year. Three years: two hundred and forty.',
            do: [{math: '\\text{A: } 0.04 \\times 2000 = \\$80, \\quad 3 \\times \\$80 = \\$240', id: 'a'}]},
          {say: 'Bank B multiplies by one point nought three eight, once for each year. That gives two thousand two hundred and thirty six point seven seven three.',
            do: [{math: '\\text{B: } 2000 \\times 1.038^3 = 2236.773\\ldots', id: 'b'}]},
          {say: 'Take off the two thousand dollars invested: two hundred and thirty six dollars seventy seven of interest.',
            do: [{math: '2236.77 - 2000 = \\$236.77', id: 'bi', note: 'round only at the end'}]},
          {say: 'So bank A pays more, by three dollars twenty three.',
            do: [{math: '\\$240 - \\$236.77 = \\$3.23', id: 'ans', note: 'Bank A pays more'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.3, 7.0, -0.1, 7.0], equal: true},
        beats: [
          {say: 'To recap. For a percentage of an amount, start from ten per cent, or multiply by the percentage as a decimal.',
            do: [{title: 'Recap'}, {draw: [...BAR100, ...BAR_UP, ...BAR_DOWN]}, {math: '35\\% \\text{ of } A = 0.35 \\times A', id: 'r1'}]},
          {say: 'For an increase or a decrease, multiply by the multiplier. Compound interest uses it once for every year.',
            do: [{math: '\\text{up } 15\\%\\text{:}\\ \\times 1.15 \\qquad \\text{down } 15\\%\\text{:}\\ \\times 0.85', id: 'r2'},
              {math: 'P \\times (\\text{multiplier})^n', id: 'r3', note: 'compound interest, $n$ years'}]},
          {say: 'And for a percentage change, divide the change by the original. Now try the practice questions.',
            do: [{math: '\\dfrac{\\text{change}}{\\text{original}} \\times 100', id: 'r4', note: 'percentage change'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
