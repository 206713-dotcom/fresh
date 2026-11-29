// Growth and decay (0580 E1.13.4, E1.17, E2.10.3; 0607 E1.12.4, E1.16): multipliers, repeated change, reverse
// problems, the rate by an nth root, and "how many complete years" by trial. Logarithms are left to the logarithms topic.
import {tex, roundTo, sigfig, gcd} from '../../js/gen.js';

// Helpers ------------------------------------------------------------------------------------------
const num = x => tex.num(roundTo(x, 9));                                        // tidy TeX number, 12\,000
const groupInt = s => (s.length >= 5 ? s.replace(/\B(?=(\d{3})+$)/g, '\\,') : s);
/** Exactly d decimal places, grouped: 6727.50. */
const fixed = (x, d) => { const [i, f] = x.toFixed(d).split('.'); return f === undefined ? groupInt(i) : `${groupInt(i)}.${f}`; };
/** Money: whole amounts stay whole, otherwise 2 d.p. */
const cash = x => (Number.isInteger(roundTo(x, 6)) ? num(x) : fixed(roundTo(x, 2), 2));
/** Calculator display cut after d places (2458.51…); exact values as they are. */
const calc = (x, d = 3) => (Math.abs(roundTo(x, d) - x) < 1e-9 ? num(x) : `${fixed(Math.floor(x * 10 ** d + 1e-9) / 10 ** d, d)}\\ldots`);
/** The rounded answer as written under {dp} or {sf}. */
const shown = (x, s) => (s.sf ? fixed(sigfig(x, s.sf), Math.max(0, s.sf - 1 - Math.floor(Math.log10(Math.abs(sigfig(x, s.sf)))))) : fixed(roundTo(x, s.dp), s.dp));
/** Significant figures (trailing zeros of whole numbers do not count). */
const sfOf = x => String(roundTo(Math.abs(x), 8)).replace('.', '').replace(/^0+/, '').replace(/0+$/, '').length || 1;
const pw = (m, k) => (k === 1 ? num(m) : `${num(m)}^{${k}}`);
const lcm = (a, b) => (a / gcd(a, b)) * b;
const mult = R => roundTo(1 + R / 100, 8);                                      // R < 0 for a decrease
const denom = R => 100 / gcd(100 + R, 100);                                     // b in (100 + R)/100 = a/b
const NAMES = ['Amina', 'Ben', 'Chen', 'Divya', 'Ethan', 'Farah', 'Kofi', 'Lucía', 'Marco', 'Priya'];

/** A start P in [lo, hi] for which P × m^n is whole (counts) or whole cents (money); null if none. */
function niceStart(r, R, n, money, lo, hi) {
  const bn = denom(R) ** n, step = lcm(money ? bn / gcd(bn, 100) : bn, 100);
  const kLo = Math.max(1, Math.ceil(lo / step)), kHi = Math.floor(hi / step);
  if (kHi < kLo) return null;
  for (let t = 0; t < 12; t++) { const P = step * r.int(kLo, kHi); if (sfOf(P) <= 3) return P; }
  return sfOf(step * kLo) <= 4 ? step * kLo : null;
}
/** Rate R, years n and a nice start P for a context {up, rates, money, lo, hi}, plus m^n and the end value A. */
function startFor(r, c) {
  let R = 10, n = 2, P = 5000;
  for (const cand of r.shuffle(c.rates)) {
    const nn = r.int(2, 3), Q = niceStart(r, c.up ? cand : -cand, nn, c.money, c.lo, c.hi);
    if (Q !== null) { R = cand; n = nn; P = Q; break; }
  }
  const m = mult(c.up ? R : -R), mn = roundTo(m ** n, 10);
  return {R, n, P, m, mn, A: roundTo(P * mn, 6)};
}

// Static figure: the laptop's value V = 1200 × 0.8^t (question q15).
const LAPTOP = {view: [-0.4, 8.4, 0, 1300], axes: true, grid: true, ticks: [1, 200], axisLabels: ['t', 'V'], items: [
  {fn: '1200*0.8^x', domain: [0, 8], color: 'blue'}
]};

// Contexts for g-repeat (exact answers): s(P, R) sets the scene, ask(n) asks the question.
const GROW_CTX = [
  {s: (P, R) => `A town has a population of $${num(P)}$. The population grows by $${R}\\%$ each year.`, ask: n => `Find the population after $${n}$ years.`, rates: [10, 20], per: 'year'},
  {s: (P, R) => `Dev invests $\\$${num(P)}$ at $${R}\\%$ per year compound interest.`, ask: n => `Find the value of his investment after $${n}$ years.`, rates: [10], per: 'year', money: true},
  {s: (P, R) => `A colony has $${num(P)}$ ants. The number of ants increases by $${R}\\%$ each month.`, ask: n => `Find the number of ants after $${n}$ months.`, rates: [10, 20, 50], per: 'month'},
  {s: (P, R) => `A painting is worth $\\$${num(P)}$. Its value rises by $${R}\\%$ each year.`, ask: n => `Find its value after $${n}$ years.`, rates: [10, 20], per: 'year', money: true}
];
const DECAY_CTX = [
  {s: (P, R) => `A machine is bought for $\\$${num(P)}$. Its value falls by $${R}\\%$ each year.`, ask: n => `Find its value after $${n}$ years.`, rates: [10, 20], per: 'year', money: true},
  {s: (P, R) => `A lake contains $${num(P)}$ fish. The number of fish decreases by $${R}\\%$ each year.`, ask: n => `Find the number of fish after $${n}$ years.`, rates: [10, 20], per: 'year'},
  {s: (P, R) => `A car costs $\\$${num(P)}$ when new. It loses $${R}\\%$ of its value each year.`, ask: n => `Find its value after $${n}$ years.`, rates: [10, 20], per: 'year', money: true},
  {s: (P, R) => `A village has a population of $${num(P)}$. The population falls by $${R}\\%$ each year.`, ask: n => `Find the population after $${n}$ years.`, rates: [10, 20], per: 'year'}
];
// Halving / doubling every k units (n = T ÷ k).
const HALF_CTX = [
  {s: (P, k, T) => `A radioactive sample has a mass of $${P}$ g. Its mass halves every $${k}$ years. Find its mass after $${T}$ years.`, unit: 'g', per: 'years'},
  {s: (P, k, T) => `The amount of a medicine in a patient's blood halves every $${k}$ hours. At first there are $${P}$ mg. How much is left after $${T}$ hours?`, unit: 'mg', per: 'hours'},
  {s: (P, k, T) => `After a spray, the number of insects in a greenhouse halves every $${k}$ days. There are $${P}$ insects at the start. How many are left after $${T}$ days?`, per: 'days'}
];
const DOUBLE_CTX = [
  {s: (P, k, T) => `A culture starts with $${P}$ bacteria. The number doubles every $${k}$ minutes. How many bacteria are there after $${T}$ minutes?`, per: 'minutes'},
  {s: (P, k, T) => `A video has $${P}$ views. The number of views doubles every $${k}$ hours. How many views does it have after $${T}$ hours?`, per: 'hours'},
  {s: (P, k, T) => `There are $${P}$ rabbits on a farm. The number of rabbits doubles every $${k}$ months. How many will there be after $${T}$ months?`, per: 'months'}
];

export default {
  id: 'growth',
  title: 'Growth, decay and repeated percentages',
  unit: 'number',
  tier: 'extended',
  requires: ['percent-change'],
  syllabus: {'0580': ['E1.13', 'E1.17', 'E2.10'], '0607': ['E1.12', 'E1.16']},
  summary: 'Use one multiplier, again and again, to model compound interest, depreciation and population change, and work backwards to the start, the rate or the time.',

  // ----
  learn: {
    intro: 'Savings accounts, car values, populations and medicine in the blood all change by a percentage of what is already there. One multiplier, used again and again, lets you predict them years ahead, or work out what they were before.',
    sections: [
      {
        title: 'The multiplier',
        body: [
          'A percentage change is a single multiplication. To increase by $8\\%$ you keep the whole amount ($100\\%$) and add $8\\%$ more, so you end with $108\\%$ of it: multiply by $1.08$. This number is the **multiplier**.',
          'To decrease by $8\\%$ you are left with $100\\% - 8\\% = 92\\%$, so multiply by $0.92$. A multiplier bigger than $1$ means an increase; a multiplier between $0$ and $1$ means a decrease.',
          'Read a multiplier backwards too: $\\times 1.035$ is a $3.5\\%$ increase, and $\\times 0.7$ is a $30\\%$ decrease, because $70\\%$ is left.'
        ],
        formula: '\\text{increase by } r\\%:\\ \\times\\left(1 + \\frac{r}{100}\\right) \\qquad \\text{decrease by } r\\%:\\ \\times\\left(1 - \\frac{r}{100}\\right)',
        tip: 'Watch the decimal point: a $5\\%$ increase is $\\times 1.05$, not $\\times 1.5$. Multiplying by $1.5$ is a $50\\%$ increase.'
      },
      {
        title: 'Repeated change: growth and decay',
        body: [
          'When the same percentage change happens again and again, you multiply by the same multiplier again and again. A population of $2000$ growing by $5\\%$ a year is $2000 \\times 1.05$ after one year, $2000 \\times 1.05^2$ after two, and $2000 \\times 1.05^n$ after $n$ years.',
          'This is **exponential growth**. Each year\'s increase is bigger than the last, because it is $5\\%$ of a bigger amount, so the graph curves upwards more and more steeply.',
          'A multiplier below $1$ gives **exponential decay**: a car losing value, medicine leaving the blood, a population in decline. The amount falls quickly at first, then more slowly, getting closer and closer to zero without ever reaching it.',
          '**Compound interest** is exponential growth: each year\'s interest is added on, and earns interest itself the next year. **Simple interest** is different: it adds the same amount every year, worked out on the original sum only.'
        ],
        formula: 'A = P \\times \\left(1 + \\frac{r}{100}\\right)^n',
        tip: 'Check what $n$ counts. If a mass halves every $5$ years, then $20$ years is $n = 4$ halvings, not $n = 20$.'
      },
      {
        title: 'Working backwards',
        body: [
          'To find the **original amount**, undo the multiplications: divide by the multiplier once for each step. If $P \\times 1.06^2 = 5618$, then $P = 5618 \\div 1.06^2 = 5000$. Do not take $6\\%$ off the final amount: the interest was worked out on smaller amounts, so that takes off too much.',
          'To find the **rate**, first find the multiplier for the whole time: final amount $\\div$ starting amount. Over $n$ equal steps that is $m^n$, so take the $n$th root to get $m$. From $5000$ to $3645$ in $3$ years: $m^3 = 0.729$, so $m = \\sqrt[3]{0.729} = 0.9$, a $10\\%$ decrease each year.',
          'To find **how long** something takes, try whole numbers: work out the amount for a sensible guess of $n$, then go up or down until you pass the target. Write down the value just before and just after, so the examiner can see where it changes.'
        ],
        formula: 'P = \\frac{A}{m^n} \\qquad m = \\sqrt[n]{\\frac{A}{P}}',
        tip: 'Percentages over several steps do not add. Up $10\\%$ then down $10\\%$ is $1.1 \\times 0.9 = 0.99$: a $1\\%$ decrease overall, not "no change".'
      }
    ],
    keyFacts: [
      {label: 'Multiplier for an r% increase', tex: 'm = 1 + \\frac{r}{100}'},
      {label: 'Multiplier for an r% decrease', tex: 'm = 1 - \\frac{r}{100}'},
      {label: 'Repeated percentage change, n times', tex: 'A = P \\times m^n'},
      {label: 'Growth or decay', tex: 'm > 1:\\ \\text{growth} \\qquad 0 < m < 1:\\ \\text{decay}'},
      {label: 'Original amount from the final amount', tex: 'P = \\frac{A}{m^n}'},
      {label: 'Multiplier from the start and end values', tex: 'm = \\sqrt[n]{\\frac{A}{P}}'}
    ]
  },

  // ----
  examples: [
    {
      title: 'Depreciation',
      level: 1,
      question: 'A car costs $\\$18\\,000$. Its value decreases by $15\\%$ each year. Find its value after $3$ years.',
      steps: [
        {text: 'Losing $15\\%$ each year leaves $85\\%$ of the value, so the yearly multiplier is $0.85$.', tex: '100\\% - 15\\% = 85\\% = 0.85'},
        {text: 'The value is multiplied by $0.85$ once for every year. Three years means three multiplications, which is a power of $3$.', tex: '18\\,000 \\times 0.85 \\times 0.85 \\times 0.85 = 18\\,000 \\times 0.85^3'},
        {text: 'Work it out in one go on a calculator, so nothing is rounded too early.', tex: '18\\,000 \\times 0.614125 = 11\\,054.25'},
        {text: 'Sense check: the car has lost about $39\\%$, not $3 \\times 15\\% = 45\\%$. Each year it loses less, because each $15\\%$ is of a smaller value.'}
      ],
      answer: '$\\$11\\,054.25$'
    },
    {
      title: 'Finding the rate',
      level: 2,
      question: 'An investment of $\\$6250$ grows to $\\$9000$ in $2$ years at a constant rate of compound interest. Find the rate of interest.',
      steps: [
        {text: 'Call the yearly multiplier $m$. Two years of growth multiply the investment by $m$ twice.', tex: '6250 \\times m^2 = 9000'},
        {text: 'Divide both sides by $6250$ to find the multiplier for the whole two years.', tex: 'm^2 = 9000 \\div 6250 = 1.44'},
        {text: 'Undo the square with a square root. (Over $n$ years you would take the $n$th root.)', tex: 'm = \\sqrt{1.44} = 1.2'},
        {text: 'A multiplier of $1.2$ means each year ends at $120\\%$ of the year before: a $20\\%$ increase. It is not $44\\% \\div 2 = 22\\%$, because the second year\'s interest is paid on a bigger amount.', tex: '1.2 = 120\\% \\quad\\Rightarrow\\quad 20\\%'},
        {text: 'Check by going forwards.', tex: '6250 \\times 1.2 = 7500, \\quad 7500 \\times 1.2 = 9000 \\ \\checkmark'}
      ],
      answer: '$20\\%$ per year'
    },
    {
      title: 'Exam-style: how many complete years?',
      level: 3,
      question: 'Lena invests $\\$2000$ at $3.5\\%$ per year compound interest. Find the number of complete years until her investment is first worth more than $\\$2500$.',
      steps: [
        {text: 'Write the value after $n$ years using the multiplier $1.035$.', tex: 'V = 2000 \\times 1.035^n'},
        {text: 'You need the first whole number $n$ with $V > 2500$. Start with a sensible guess and work it out.', tex: 'n = 5:\\quad 2000 \\times 1.035^5 = 2375.37\\ldots'},
        {text: 'Still below $2500$, so try a bigger $n$.', tex: 'n = 6:\\quad 2000 \\times 1.035^6 = 2458.51\\ldots'},
        {text: 'Still not enough. Try one more year.', tex: 'n = 7:\\quad 2000 \\times 1.035^7 = 2544.56\\ldots'},
        {text: 'Year $6$ is the last one below $\\$2500$ and year $7$ the first one above it. Writing down both values shows the examiner where it changes.'}
      ],
      answer: '$7$ years'
    }
  ],

  // ----
  mistakes: [
    {
      wrong: 'Adding the percentages: losing $15\\%$ a year for $3$ years is a $45\\%$ loss, so the value is $18\\,000 \\times 0.55 = 9900$.',
      right: 'Multiply by the yearly multiplier once for each year: $18\\,000 \\times 0.85^3 = 11\\,054.25$, a loss of about $38.6\\%$.',
      why: 'Each year\'s $15\\%$ is taken from a smaller value than the year before, so the losses shrink: $2700$, then $2295$, then $1950.75$. Adding $15\\%$ three times treats every loss as $15\\%$ of the original.'
    },
    {
      wrong: 'Working backwards by taking the percentage off: after $2$ years at $6\\%$ an account holds $\\$5618$, so it started with $5618 \\times 0.94^2 = 4964.06$.',
      right: 'Undo each increase by dividing by its multiplier: $5618 \\div 1.06^2 = 5000$.',
      why: 'The $6\\%$ was worked out on the smaller, earlier amounts, so $6\\%$ of the bigger final amount is too much. Check: $4964.06 \\times 1.06^2 = 5577.62$, not $5618$.'
    },
    {
      wrong: 'Thinking that a rise and an equal fall cancel: up $10\\%$ and then down $10\\%$ gets you back to the original price.',
      right: 'Multiply the multipliers: $1.1 \\times 0.9 = 0.99$, so the price ends $1\\%$ lower.',
      why: 'The $10\\%$ decrease is worked out on the new, bigger price, so it takes off more than the increase added. With $\\$100$: up to $\\$110$, then $10\\%$ of $\\$110$ is $\\$11$, leaving $\\$99$.'
    }
  ],

  // ----
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Write down the multiplier for an increase of $7\\%$.',
      answer: {type: 'number', value: 1.07},
      hint: 'Start from $100\\%$ (the whole amount) and add the increase. Then write that percentage as a decimal.',
      solution: ['$100\\% + 7\\% = 107\\%$', '$107\\% = 107 \\div 100 = 1.07$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Rania invests $\\$3000$ at $5\\%$ per year compound interest. Which calculation gives the value of her investment after $4$ years?',
      answer: {type: 'mcq', choices: ['$3000 \\times 1.05^4$', '$3000 \\times 1.05 \\times 4$', '$3000 \\times 1.2$', '$3000 \\times 1.5^4$', '$3000 \\times 0.05^4$'], correct: 0,
        why: {1: 'Multiplying by $4$ is not the same as multiplying by $1.05$ four times. The interest is added once each year, so the multiplier is used four times: $1.05^4$.',
          2: 'Four lots of $5\\%$ is $20\\%$ only for simple interest. With compound interest each year\'s $5\\%$ is of a bigger amount.',
          3: 'An increase of $5\\%$ is a multiplier of $1.05$. A multiplier of $1.5$ would be a $50\\%$ increase.',
          4: '$0.05$ is only the interest part. You keep the $100\\%$ as well, so the multiplier is $1.05$.'}},
      hint: 'Find the multiplier for one year. How many times is it used in $4$ years?',
      solution: ['A $5\\%$ increase each year is a multiplier of $1.05$.', 'It is used once for each of the $4$ years: $3000 \\times 1.05 \\times 1.05 \\times 1.05 \\times 1.05 = 3000 \\times 1.05^4$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A town has a population of $5000$. The population grows by $10\\%$ each year. Find the population after $2$ years.',
      answer: {type: 'number', value: 6050},
      hint: 'Growing by $10\\%$ means multiplying by $1.1$. Do it once for each year.',
      solution: ['The multiplier for a $10\\%$ increase is $1.1$.', 'After $1$ year: $5000 \\times 1.1 = 5500$', 'After $2$ years: $5500 \\times 1.1 = 6050$', 'In one step: $5000 \\times 1.1^2 = 5000 \\times 1.21 = 6050$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The amount of a chemical in a tank halves every hour. What percentage of the original amount is left after $3$ hours?',
      answer: {type: 'number', value: 12.5, unit: '%'},
      hint: 'Each hour multiplies the amount by $\\tfrac{1}{2}$. Use that once for each hour.',
      solution: ['After $3$ hours: $\\tfrac{1}{2} \\times \\tfrac{1}{2} \\times \\tfrac{1}{2} = \\tfrac{1}{8}$ of the original is left.', '$\\tfrac{1}{8} = 0.125 = 12.5\\%$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Each year, the value of a machine is multiplied by $0.94$. What does this mean?',
      answer: {type: 'mcq', choices: ['It loses $6\\%$ of its value each year.', 'It loses $94\\%$ of its value each year.', 'It gains $6\\%$ in value each year.', 'It loses $0.94\\%$ of its value each year.'], correct: 0,
        why: {1: '$0.94$ is the part that is **left**: $94\\%$ remains, so only $100\\% - 94\\% = 6\\%$ is lost.',
          2: 'A multiplier less than $1$ makes the value smaller, so it is a decrease, not a gain.',
          3: '$0.94$ as a percentage is $94\\%$, not $0.94\\%$. That is the part kept, so $6\\%$ is lost.'}},
      hint: 'Write $0.94$ as a percentage. Is that the part that is kept or the part that is lost?',
      solution: ['$0.94 = 94\\%$, so $94\\%$ of the value is left each year.', '$100\\% - 94\\% = 6\\%$: the machine loses $6\\%$ of its value each year.']
    },
    {
      id: 'q6', level: 2, calc: true,
      prompt: 'A car is bought for $\\$18\\,500$. Its value decreases by $12\\%$ each year. Find its value after $4$ years. Give your answer correct to the nearest dollar.',
      answer: {type: 'number', value: 18500 * 0.88 ** 4, dp: 0, unit: '$'},
      hint: 'Losing $12\\%$ leaves $88\\%$ of the value. Use that multiplier once for each of the $4$ years, and round only at the end.',
      solution: ['Multiplier: $100\\% - 12\\% = 88\\%$, so $0.88$.', '$18\\,500 \\times 0.88^4 = 11\\,094.364\\ldots$', 'Value $= \\$11\\,094$ (to the nearest dollar)']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'The population of a town increased by $5\\%$ each year for $3$ years. At the end of the $3$ years it was $9261$. Find the population at the start of the $3$ years.',
      answer: {type: 'number', value: 8000},
      hint: 'Going forwards you would multiply the starting population by $1.05$ three times. To go backwards, undo that.',
      solution: ['Forwards: start $\\times 1.05^3 = 9261$.', 'Backwards: start $= 9261 \\div 1.05^3 = 9261 \\div 1.157625$', '$= 8000$', 'Check: $8000 \\times 1.05^3 = 9261$ $\\checkmark$']
    },
    {
      id: 'q8', level: 2, calc: true,
      prompt: 'The population of a village falls from $5000$ to $3645$ in $3$ years. It falls by the same percentage each year. Find this percentage.',
      answer: {type: 'number', value: 10, unit: '%'},
      hint: 'Call the yearly multiplier $m$. Three years of it turn $5000$ into $3645$, so find $m^3$ first.',
      solution: ['$5000 \\times m^3 = 3645$, so $m^3 = 3645 \\div 5000 = 0.729$', '$m = \\sqrt[3]{0.729} = 0.9$', 'A multiplier of $0.9$ leaves $90\\%$ each year: a $10\\%$ decrease.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A shop increases the price of a coat by $10\\%$. A month later it reduces the new price by $10\\%$. What is the overall effect on the original price?',
      answer: {type: 'mcq', choices: ['A $1\\%$ decrease', 'No change', 'A $1\\%$ increase', 'A $99\\%$ decrease'], correct: 0,
        why: {1: 'The $10\\%$ off is worked out on the **new**, bigger price, so it takes off more than the $10\\%$ that was added. Multiply: $1.1 \\times 0.9 = 0.99$.',
          2: 'Check the direction: $1.1 \\times 0.9 = 0.99$, which is less than $1$, so the price goes down.',
          3: '$0.99$ means $99\\%$ of the price is **left**, so only $1\\%$ has gone.'}},
      hint: 'Write each change as a multiplier and multiply them together. Compare the result with $1$.',
      solution: ['Up $10\\%$ is $\\times 1.1$; down $10\\%$ is $\\times 0.9$.', 'Overall: $1.1 \\times 0.9 = 0.99$', '$0.99$ means $99\\%$ of the original price: a $1\\%$ decrease.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A machine loses $20\\%$ of its value each year. What percentage of its original value has it lost after $3$ years?',
      answer: {type: 'number', value: 48.8, unit: '%'},
      hint: 'Find the multiplier for all $3$ years first. It tells you the part of the value that is **left**.',
      solution: ['Each year leaves $80\\%$, so the multiplier is $0.8$.', 'After $3$ years: $0.8^3 = 0.512$, so $51.2\\%$ of the value is left.', 'Lost: $100\\% - 51.2\\% = 48.8\\%$ (not $3 \\times 20\\% = 60\\%$).']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'A radioactive sample has a mass of $240$ g. Its mass halves every $5$ years. Find its mass after $20$ years.',
      answer: {type: 'number', value: 15, unit: 'g'},
      hint: 'How many lots of $5$ years are there in $20$ years? The mass halves once for each lot.',
      solution: ['$20 \\div 5 = 4$, so the mass halves $4$ times.', '$240 \\times \\left(\\tfrac{1}{2}\\right)^4 = 240 \\div 16 = 15$ g']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'Kiri invests $\\$2500$ at $r\\%$ per year compound interest. After $2$ years the investment is worth $\\$2704$. Find the value of $r$.',
      answer: {type: 'number', value: 4},
      hint: 'The yearly multiplier is $m = 1 + \\frac{r}{100}$. Two years of it turn $2500$ into $2704$: find $m^2$, then $m$.',
      solution: ['$2500 \\times m^2 = 2704$, so $m^2 = 2704 \\div 2500 = 1.0816$', '$m = \\sqrt{1.0816} = 1.04$', '$1.04 = 1 + \\frac{4}{100}$, so $r = 4$']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'A colony of $800$ bees grows by $15\\%$ each month. Find the number of complete months until the colony first has more than $2000$ bees.',
      answer: {type: 'number', value: 7, unit: 'months'},
      hint: 'Work out $800 \\times 1.15^n$ for different whole numbers $n$. Look for the first one that is bigger than $2000$.',
      solution: ['After $n$ months there are $800 \\times 1.15^n$ bees.', '$n = 6$: $800 \\times 1.15^6 = 1850.4\\ldots$, not yet more than $2000$', '$n = 7$: $800 \\times 1.15^7 = 2128.0\\ldots$, more than $2000$', 'So it takes $7$ complete months.']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'Amir invests $\\$4000$ at $3\\%$ per year **simple** interest. Bea invests $\\$4000$ at $2.8\\%$ per year **compound** interest. After $5$ years, how much more money does Amir have than Bea? Give your answer correct to the nearest cent.',
      answer: {type: 'number', value: 4600 - 4000 * 1.028 ** 5, dp: 2, unit: '$'},
      hint: 'Simple interest adds the same amount every year; compound interest multiplies by the same number every year. Find both totals before you subtract.',
      solution: ['Amir: interest $= 4000 \\times 0.03 \\times 5 = 600$, so he has $\\$4600$.', 'Bea: $4000 \\times 1.028^5 = 4592.250\\ldots$', 'Difference: $4600 - 4592.250\\ldots = 7.749\\ldots$', 'Amir has $\\$7.75$ more (to the nearest cent).']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The graph shows the value, $V$ dollars, of a laptop $t$ years after it was bought, where $V = 1200 \\times 0.8^t$. Use the graph to estimate how many years it takes for the value to fall to $\\$600$.',
      figure: LAPTOP,
      answer: {type: 'number', value: 3.1, tol: 0.2, unit: 'years'},                // exactly 3.106…
      hint: 'Find $600$ on the $V$ axis. Go across to the curve, then straight down to the $t$ axis.',
      solution: ['Draw a horizontal line at $V = 600$ to meet the curve.', 'From there, go down to the $t$ axis: $t \\approx 3.1$ years.', 'Check: $1200 \\times 0.8^3 = 614.4$, just above $600$, so the answer is a little more than $3$ years.']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'A phone loses $25\\%$ of its value each year. After $2$ years it is worth RM 675. What was it worth when it was new?',
      answer: {type: 'mcq', choices: ['RM 1200', 'RM 1054.69', 'RM 1350', 'RM 379.69'], correct: 0,
        why: {1: 'Adding $25\\%$ back does not undo taking $25\\%$ off, because $25\\%$ of the smaller value is a smaller amount. Divide by the multiplier $0.75$ instead.',
          2: 'Two years do not make a $50\\%$ loss: the second $25\\%$ comes off a smaller value. The two-year multiplier is $0.75^2 = 0.5625$.',
          3: 'You took $25\\%$ off again. The phone was worth **more** when it was new, so divide by $0.75^2$.'}},
      hint: 'Going forwards, the value was multiplied by $0.75$ twice. Undo both multiplications.',
      solution: ['Two years multiply the value by $0.75^2 = 0.5625$.', 'New value $= 675 \\div 0.5625 = 1200$', 'Check: $1200 \\times 0.75 = 900$, then $900 \\times 0.75 = 675$ $\\checkmark$', 'It was worth RM 1200.']
    }
  ],

  // ----
  generators: [
    {
      // Percentage change ↔ multiplier, both ways
      id: 'g-multiplier', level: 1,
      make(r) {
        const kind = r.pick(['up', 'down', 'up', 'down', 'read-up', 'read-down']);
        const up = kind === 'up' || kind === 'read-up';
        const p = up ? r.pick([2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 18, 25, 2.5, 3.5, 4.5, 0.5, 1.5])
          : r.pick([2, 3, 4, 5, 6, 8, 12, 15, 20, 25, 35, 2.5, 7.5, 0.5, 1.5]);
        const m = mult(up ? p : -p), kept = roundTo(up ? 100 + p : 100 - p, 6);
        if (kind === 'up' || kind === 'down') {
          const word = up ? 'an increase' : 'a decrease';
          const prompt = r.pick([
            `Write down the multiplier for ${word} of $${num(p)}\\%$.`,
            `A price ${up ? 'rises' : 'falls'} by $${num(p)}\\%$. What single number do you multiply the old price by to get the new price?`,
            up ? `A population grows by $${num(p)}\\%$ each year. By what number is it multiplied each year?`
              : `The value of a car falls by $${num(p)}\\%$ each year. By what number is its value multiplied each year?`
          ]);
          return {
            level: 1, calc: false, prompt,
            answer: {type: 'number', value: m},
            hint: up ? 'Start from $100\\%$ (the whole amount) and add the increase. Then write that percentage as a decimal.'
              : 'Start from $100\\%$ (the whole amount) and take away the decrease. Then write that percentage as a decimal.',
            solution: [`$100\\% ${up ? '+' : '-'} ${num(p)}\\% = ${num(kept)}\\%$`, `$${num(kept)}\\% = ${num(kept)} \\div 100 = ${num(m)}$`]
          };
        }
        const what = up ? r.pick(['the number of members of a club', 'the number of visitors to a website', 'the price of a house', 'the value of an investment'])
          : r.pick(['the value of a machine', 'the number of fish in a lake', 'the value of a phone', 'the number of bees in a hive']);
        return {
          level: 1, calc: false,
          prompt: `Each year, ${what} is multiplied by $${num(m)}$. Find the percentage ${up ? 'increase' : 'decrease'} each year.`,
          answer: {type: 'number', value: p, unit: '%'},
          hint: up ? 'Write the multiplier as a percentage. How much more than $100\\%$ is it?'
            : 'Write the multiplier as a percentage: that is the part that is **left**. How much has gone?',
          solution: [`$${num(m)} = ${num(kept)}\\%$ of the year before.`,
            up ? `$${num(kept)}\\% - 100\\% = ${num(p)}\\%$, so it is a $${num(p)}\\%$ increase each year.`
              : `$100\\% - ${num(kept)}\\% = ${num(p)}\\%$, so it is a $${num(p)}\\%$ decrease each year.`]
        };
      }
    },
    {
      // Repeated 10%, 20% or 50% change, or halving/doubling every k units: exact answers, no rounding
      id: 'g-repeat', level: 1,
      make(r) {
        if (r.chance(0.35)) {
          const half = r.chance(0.5);
          const n = r.int(2, 5);
          const k = r.pick(half ? [2, 3, 4, 5, 6, 8, 10, 12, 20, 25, 30] : [2, 3, 4, 5, 10, 15, 20, 30]);
          const T = n * k, c = r.pick(half ? HALF_CTX : DOUBLE_CTX);
          const P = half ? r.int(3, 40) * 2 ** n : r.pick([20, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200, 250, 300]);
          const A = half ? P / 2 ** n : P * 2 ** n;
          const u = c.unit ? ` ${c.unit}` : '';
          return {
            level: 1, calc: false,
            prompt: c.s(P, k, T),
            answer: {type: 'number', value: A, ...(c.unit ? {unit: c.unit} : {})},
            hint: `The time is not the power. How many lots of $${k}$ ${c.per} fit into $${T}$ ${c.per}?`,
            solution: [`$${T} \\div ${k} = ${n}$, so the amount ${half ? 'halves' : 'doubles'} $${n}$ times.`,
              half ? `$${P} \\times \\left(\\tfrac{1}{2}\\right)^{${n}} = ${P} \\div ${2 ** n} = ${A}$${u}`
                : `$${P} \\times 2^{${n}} = ${P} \\times ${2 ** n} = ${num(A)}$${u}`]
          };
        }
        const up = r.chance(0.5);
        const c = r.pick(up ? GROW_CTX : DECAY_CTX);
        const R = r.pick(c.rates), n = r.int(2, 3);
        const m = mult(up ? R : -R), bn = denom(up ? R : -R) ** n, step = lcm(bn, 100);
        const kHi = Math.max(2, Math.min(60, Math.floor(20000 / step)));
        let P = step * 2, A = roundTo(P * m ** n, 6);
        for (let t = 0; t < 30; t++) {
          const Q = step * r.int(2, kHi), B = roundTo(Q * m ** n, 6);
          if (sfOf(B) <= 4 && sfOf(Q) <= 3) { P = Q; A = B; break; }
        }
        const chain = [];
        for (let i = 0; i <= n; i++) chain.push(num(roundTo(P * m ** i, 6)));
        const $ = c.money ? '\\$' : '';
        return {
          level: 1, calc: n === 3,
          prompt: `${c.s(P, R)} ${c.ask(n)}`,
          answer: {type: 'number', value: A, ...(c.money ? {unit: '$'} : {})},
          hint: `${up ? 'Increasing' : 'Decreasing'} by $${R}\\%$ means multiplying by the same number every ${c.per}. Use it once for each ${c.per}.`,
          solution: [`A $${R}\\%$ ${up ? 'increase' : 'decrease'} is a multiplier of $${num(m)}$.`,
            `${c.per[0].toUpperCase()}${c.per.slice(1)} by ${c.per}: $${chain.join(' \\to ')}$`,
            `In one step: $${num(P)} \\times ${num(m)}^{${n}} = ${num(P)} \\times ${num(m ** n)} = ${$}${num(A)}$`]
        };
      }
    },
    {
      // Value after n steps with a calculator, rounded as asked (nearest cent / dollar / 3 s.f.)
      id: 'g-round', level: 2,
      make(r) {
        const name = r.pick(NAMES);
        const CTX = [
          {up: true, rates: [1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6], starts: [750, 1250, 1500, 2000, 2400, 3000, 4500, 5000, 6000, 8000, 12000], years: [3, 10], per: 'year',
            text: (P, R, n) => `${name} invests $\\$${num(P)}$ at $${num(R)}\\%$ per year compound interest. Find the value of the investment after $${n}$ years.`,
            spec: {dp: 2}, money: true, round: 'the nearest cent'},
          {up: false, rates: [8, 10, 12, 15, 18, 20, 22], starts: [9500, 12000, 14500, 16000, 18500, 21000, 24000], years: [2, 6], per: 'year',
            text: (P, R, n) => `A car is bought for $\\$${num(P)}$. Its value decreases by $${R}\\%$ each year. Find its value after $${n}$ years.`,
            spec: {dp: 0}, money: true, round: 'the nearest dollar'},
          {up: false, rates: [15, 20, 25, 30, 35], starts: [450, 600, 720, 850, 999, 1100, 1250], years: [2, 4], per: 'year',
            text: (P, R, n) => `A phone costs $\\$${num(P)}$ when new and loses $${R}\\%$ of its value each year. Find its value after $${n}$ years.`,
            spec: {dp: 2}, money: true, round: 'the nearest cent'},
          {up: true, rates: [1.5, 2, 2.5, 3, 4, 5], starts: [2400, 3600, 8500, 12000, 15600, 24000, 46000], years: [3, 10], per: 'year',
            text: (P, R, n) => `The population of a town is $${num(P)}$. It grows by $${num(R)}\\%$ each year. Estimate the population after $${n}$ years.`,
            spec: {sf: 3}, round: '$3$ significant figures'},
          {up: false, rates: [10, 12, 15, 18, 20, 25, 30], starts: [200, 250, 300, 400, 500, 600], years: [3, 8], per: 'hour', unit: 'mg',
            text: (P, R, n) => `A patient is given $${P}$ mg of a medicine. The amount in the blood falls by $${R}\\%$ each hour. Find the amount left after $${n}$ hours.`,
            spec: {sf: 3}, round: '$3$ significant figures'}
        ];
        const c = r.pick(CTX);
        const R = r.pick(c.rates), P = r.pick(c.starts), m = mult(c.up ? R : -R);
        let n = r.int(c.years[0], c.years[1]), v = P * m ** n;
        // re-pick n when the value needs no rounding, or sits on a tie like 6925.5 to the nearest dollar
        const bad = x => { const y = x * 10 ** (c.spec.sf ? c.spec.sf - 1 - Math.floor(Math.log10(x)) : c.spec.dp); return Math.abs(y - Math.round(y)) < 1e-6 || Math.abs(Math.abs(y - Math.floor(y)) - 0.5) < 1e-6; };
        for (let t = 0; t < 5 && bad(v); t++) { n++; v = P * m ** n; }
        const $ = c.money ? '\\$' : '', u = c.unit ? ` ${c.unit}` : '';
        return {
          level: 2, calc: true,
          prompt: `${c.text(P, R, n)} Give your answer correct to ${c.round}.`,
          answer: {type: 'number', value: v, ...c.spec, ...(c.money ? {unit: '$'} : c.unit ? {unit: c.unit} : {})},
          hint: `Find the multiplier for one ${c.per} first, then use it $${n}$ times: that is a power. Round only at the end.`,
          solution: [`Multiplier: $100\\% ${c.up ? '+' : '-'} ${num(R)}\\% = ${num(c.up ? 100 + R : 100 - R)}\\%$, so $${num(m)}$.`,
            `$${num(P)} \\times ${num(m)}^{${n}} = ${calc(v)}$`,
            `$${$}${shown(v, c.spec)}$${u} (to ${c.round})`]
        };
      }
    },
    {
      // Reverse: find the original amount by dividing by the multiplier to the power n
      id: 'g-reverse', level: 2,
      make(r) {
        const name = r.pick(NAMES);
        const CTX = [
          {up: true, rates: [2, 4, 5, 6, 8, 10, 20], money: true, lo: 1000, hi: 20000,
            text: (A, R, n) => `${name} invested some money at $${R}\\%$ per year compound interest. After $${n}$ years the investment was worth $\\$${cash(A)}$. How much did ${name} invest?`},
          {up: false, rates: [5, 10, 12, 15, 20, 25], money: true, lo: 6000, hi: 30000,
            text: (A, R, n) => `A car loses $${R}\\%$ of its value each year. After $${n}$ years it is worth $\\$${cash(A)}$. Find its value when it was new.`},
          {up: true, rates: [4, 5, 10, 20], money: false, lo: 2000, hi: 40000,
            text: (A, R, n) => `The population of a town grew by $${R}\\%$ each year for $${n}$ years. It is now $${num(A)}$. Find the population $${n}$ years ago.`},
          {up: false, rates: [5, 10, 20, 25], money: false, lo: 1000, hi: 20000,
            text: (A, R, n) => `The number of birds on an island fell by $${R}\\%$ each year for $${n}$ years, to $${num(A)}$. How many birds were there at the start?`}
        ];
        const c = r.pick(CTX), {R, n, P, m, mn, A} = startFor(r, c);
        const $ = c.money ? '\\$' : '';
        return {
          level: 2, calc: true,
          prompt: c.text(A, R, n),
          answer: {type: 'number', value: P, ...(c.money ? {unit: '$'} : {})},
          hint: `Going forwards you would multiply by $${num(m)}$ once for each year. Going backwards, divide by it instead: do not take $${R}\\%$ off the final amount.`,
          solution: [`Forwards: start $\\times ${pw(m, n)} = ${cash(A)}$`,
            `Backwards: start $= ${cash(A)} \\div ${pw(m, n)} = ${cash(A)} \\div ${num(mn)}$`,
            `$= ${$}${num(P)}$`,
            `Check: $${num(P)} \\times ${pw(m, n)} = ${cash(A)}$ $\\checkmark$`]
        };
      }
    },
    {
      // Overall effect of successive changes: an MCQ on "up then down", or the total % change after n equal steps
      id: 'g-overall', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          const PAIRS = [[10, 10], [20, 20], [25, 25], [50, 50], [10, 20], [20, 10], [30, 20], [40, 25], [25, 40], [15, 10], [50, 20], [20, 30]];
          const [a, b] = r.pick(PAIRS);
          const upFirst = r.chance(0.5);
          const f = upFirst ? a : -a, s = upFirst ? -b : b;
          const m1 = mult(f), m2 = mult(s), M = roundTo(m1 * m2, 8), c = roundTo((M - 1) * 100, 6);
          const desc = x => (x === 0 ? 'No change' : `A $${num(Math.abs(x))}\\%$ ${x > 0 ? 'increase' : 'decrease'}`);
          const ctx = r.pick([
            {p: `The price of a jacket is ${f > 0 ? 'increased' : 'reduced'} by $${a}\\%$. Later, the new price is ${s > 0 ? 'increased' : 'reduced'} by $${b}\\%$. What is the overall effect on the original price?`},
            {p: `A club's membership ${f > 0 ? 'rose' : 'fell'} by $${a}\\%$ one year and ${s > 0 ? 'rose' : 'fell'} by $${b}\\%$ the next year. What is the overall change in membership over the two years?`},
            {p: `A share price ${f > 0 ? 'rises' : 'falls'} by $${a}\\%$ on Monday and then ${s > 0 ? 'rises' : 'falls'} by $${b}\\%$ on Tuesday. What is the overall change over the two days?`}
          ]);
          const choices = [desc(c)], why = {};
          const add = (text, msg) => { if (!choices.includes(text)) { why[choices.length] = msg; choices.push(text); } };
          add(desc(f + s), 'Percentage changes do not add: the second change is a percentage of the **new** amount, not the original.');
          add(desc(-c), `Check the direction: the overall multiplier is $${num(M)}$, which is ${M < 1 ? 'less' : 'more'} than $1$.`);
          add(`A $${num(M * 100)}\\%$ ${M < 1 ? 'decrease' : 'increase'}`, `$${num(M)}$ is the overall multiplier: the result is $${num(M * 100)}\\%$ of the original. The change is the difference from $100\\%$.`);
          return {
            level: 2, calc: false,
            prompt: ctx.p,
            answer: {type: 'mcq', choices, correct: 0, why},
            hint: 'Write each change as a multiplier and multiply them together. Compare the result with $1$.',
            solution: [`The multipliers are $${num(m1)}$ and $${num(m2)}$.`, `Overall: $${num(m1)} \\times ${num(m2)} = ${num(M)}$`,
              `$${num(M)}$ is $${num(M * 100)}\\%$ of the original: ${c === 0 ? 'no change' : `a $${num(Math.abs(c))}\\%$ ${c > 0 ? 'increase' : 'decrease'}`}.`]
          };
        }
        // total percentage change after n equal steps
        const up = r.chance(0.5);
        let R = 10, n = 3, spec = {}, v = up ? 33.1 : 27.1;
        for (let t = 0; t < 20; t++) {
          const RR = r.pick([4, 5, 8, 10, 12, 15, 20, 25, 30, 40]), nn = r.int(2, 4);
          const mm = mult(up ? RR : -RR), vv = roundTo(up ? (mm ** nn - 1) * 100 : (1 - mm ** nn) * 100, 8);
          const sp = sfOf(vv) <= 4 ? {} : {sf: 3};
          const s = sp.sf ? shown(vv, sp) : '';
          if (sp.sf && s.includes('.') && s.endsWith('0')) continue;
          R = RR; n = nn; v = vv; spec = sp; break;
        }
        const m = mult(up ? R : -R), mn = roundTo(m ** n, 10), pc = roundTo(mn * 100, 8);
        const prompt = up
          ? r.pick([`An investment earns $${R}\\%$ compound interest each year. By what percentage has it increased in total after $${n}$ years?`,
            `A town's population grows by $${R}\\%$ each year. Find the total percentage increase in the population over $${n}$ years.`])
          : r.pick([`A machine loses $${R}\\%$ of its value each year. What percentage of its original value has it lost after $${n}$ years?`,
            `The number of fish in a lake falls by $${R}\\%$ each year. Find the total percentage decrease in the number of fish over $${n}$ years.`]);
        return {
          level: 2, calc: true,
          prompt: prompt + (spec.sf ? ' Give your answer correct to $3$ significant figures.' : ''),
          answer: {type: 'number', value: v, unit: '%', ...spec},
          hint: `Find the multiplier for all $${n}$ years first. Compare it with $1$, which stands for $100\\%$ of the original.`,
          solution: [`Each year multiplies by $${num(m)}$, so $${n}$ years multiply by $${pw(m, n)} = ${num(mn)}$.`,
            up ? `That is $${num(pc)}\\%$ of the original: an increase of $${num(pc)}\\% - 100\\% = ${num(v)}\\%$.`
              : `So $${num(pc)}\\%$ is left, and $100\\% - ${num(pc)}\\% = ${num(v)}\\%$ has been lost.`,
            ...(spec.sf ? [`$${shown(v, spec)}\\%$ (to $3$ s.f.)`] : []),
            `It is not $${n} \\times ${R}\\% = ${n * R}\\%$, because each year's $${R}\\%$ is of a different amount.`]
        };
      }
    },
    {
      // Find the rate r% from the start, the end and the number of years (square or cube root)
      id: 'g-rate', level: 3,
      make(r) {
        const name = r.pick(NAMES);
        const CTX = [
          {up: true, rates: [2, 4, 5, 6, 8, 10, 20], money: true, lo: 1000, hi: 20000,
            text: (P, A, n) => `${name} invests $\\$${num(P)}$ at $r\\%$ per year compound interest. After $${n}$ years the investment is worth $\\$${cash(A)}$. Find the value of $r$.`, pct: false},
          {up: true, rates: [4, 5, 10, 20], money: false, lo: 2000, hi: 40000,
            text: (P, A, n) => `The population of a town grew from $${num(P)}$ to $${num(A)}$ in $${n}$ years. It grew by the same percentage each year. Find this percentage.`, pct: true},
          {up: false, rates: [5, 10, 12, 15, 20, 25], money: true, lo: 6000, hi: 30000,
            text: (P, A, n) => `The value of a boat fell from $\\$${num(P)}$ to $\\$${cash(A)}$ in $${n}$ years. It fell by the same percentage each year. Find the yearly percentage decrease.`, pct: true},
          {up: false, rates: [5, 10, 20, 25], money: false, lo: 1000, hi: 20000,
            text: (P, A, n) => `The number of trees in a forest fell from $${num(P)}$ to $${num(A)}$ in $${n}$ years, by the same percentage each year. Find the percentage decrease per year.`, pct: true}
        ];
        const c = r.pick(CTX), {R, n, P, m, mn, A} = startFor(r, c);
        const root = n === 2 ? `\\sqrt{${num(mn)}}` : `\\sqrt[3]{${num(mn)}}`;
        return {
          level: 3, calc: true,
          prompt: c.text(P, A, n),
          answer: {type: 'number', value: R, ...(c.pct ? {unit: '%'} : {})},
          hint: `Divide the final amount by the starting amount to get the multiplier for all $${n}$ years. Then undo the power with a ${n === 2 ? 'square' : 'cube'} root.`,
          solution: [`Let the yearly multiplier be $m$. Then $${num(P)} \\times m^{${n}} = ${cash(A)}$.`,
            `$m^{${n}} = ${cash(A)} \\div ${num(P)} = ${num(mn)}$`,
            `$m = ${root} = ${num(m)}$`,
            c.up ? `$${num(m)}$ means $${100 + R}\\%$ of the year before: an increase of $${R}\\%$${c.pct ? '' : `, so $r = ${R}$`}.`
              : `$${num(m)}$ means $${100 - R}\\%$ is left each year: a decrease of $${R}\\%$.`]
        };
      }
    },
    {
      // How many complete years (hours, days) until a target is first passed: trial of whole numbers
      id: 'g-how-long', level: 3,
      make(r) {
        const name = r.pick(NAMES);
        const CTX = [
          {up: true, money: true, per: 'year', rates: [2, 2.5, 3, 3.5, 4, 4.5, 5, 6], starts: [1000, 1500, 2000, 2500, 4000, 5000, 8000], ratios: [1.2, 1.25, 1.3, 1.4, 1.5, 2],
            text: (P, R, T) => `${name} invests $\\$${num(P)}$ at $${num(R)}\\%$ per year compound interest. Find the number of complete years until the investment is first worth more than $\\$${num(T)}$.`},
          {up: true, money: false, per: 'year', rates: [1.5, 2, 2.5, 3, 4], starts: [5000, 8000, 12000, 20000, 25000, 40000], ratios: [1.2, 1.25, 1.5, 2],
            text: (P, R, T) => `A town has a population of $${num(P)}$. The population increases by $${num(R)}\\%$ each year. After how many complete years will the population first be more than $${num(T)}$?`},
          {up: false, money: true, per: 'year', rates: [10, 12, 15, 18, 20], starts: [12000, 15000, 18000, 20000, 24000], ratios: [0.5, 0.4, 0.3, 0.6, 0.25],
            text: (P, R, T) => `A car is worth $\\$${num(P)}$. Its value decreases by $${R}\\%$ each year. Find the number of complete years until it is first worth less than $\\$${num(T)}$.`},
          {up: false, money: false, per: 'hour', rates: [8, 10, 12, 15, 20, 25], starts: [200, 300, 400, 500, 800], ratios: [0.5, 0.4, 0.3, 0.25, 0.2, 0.1],
            text: (P, R, T) => `A patient is given $${P}$ mg of a medicine. Each hour, the amount in the blood falls by $${R}\\%$. After how many complete hours is there first less than $${num(T)}$ mg left?`},
          {up: true, money: false, per: 'day', rates: [5, 8, 10, 12, 15], starts: [50, 80, 100, 200, 250], ratios: [1.5, 2, 3, 4],
            text: (P, R, T) => `A pond has $${P}$ water lilies. The number of lilies increases by $${R}\\%$ each day. Find the number of complete days until there are first more than $${num(T)}$ lilies.`}
        ];
        let c = r.pick(CTX), P = 2000, R = 3.5, T = 2500, n = 7;
        let found = false;
        for (let t = 0; t < 30 && !found; t++) {
          const RR = r.pick(c.rates), PP = r.pick(c.starts), TT = roundTo(PP * r.pick(c.ratios), 6);
          if (!Number.isInteger(TT)) continue;
          const mm = mult(c.up ? RR : -RR);
          let k = 1;
          while (k < 40 && (c.up ? PP * mm ** k <= TT : PP * mm ** k >= TT)) k++;
          const near = j => Math.abs(PP * mm ** j - TT) / TT < 0.003;
          if (k < 3 || k > 15 || near(k) || near(k - 1)) continue;
          P = PP; R = RR; T = TT; n = k; found = true;
        }
        if (!found) c = CTX[0];
        const m = mult(c.up ? R : -R), v1 = P * m ** (n - 1), v2 = P * m ** n;
        const d = c.money ? 2 : 1, $ = c.money ? '\\$' : '';
        const word = c.up ? 'more' : 'less';
        return {
          level: 3, calc: true,
          prompt: c.text(P, R, T),
          answer: {type: 'number', value: n, unit: `${c.per}s`},
          hint: `Work out $${num(P)} \\times ${num(m)}^n$ for different whole numbers $n$. Find the first one that is ${word} than $${num(T)}$.`,
          solution: [`After $n$ ${c.per}s the amount is $${num(P)} \\times ${num(m)}^n$.`,
            `$n = ${n - 1}$: $${num(P)} \\times ${num(m)}^{${n - 1}} = ${$}${calc(v1, d)}$, not yet ${word} than $${$}${num(T)}$`,
            `$n = ${n}$: $${num(P)} \\times ${num(m)}^{${n}} = ${$}${calc(v2, d)}$, ${word} than $${$}${num(T)}$`,
            `So it takes $${n}$ complete ${c.per}s.`]
        };
      }
    }
  ],

  // ----
  // Colour code: growth curves blue, decay pink, targets pink dashed, trial points yellow then green.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-1.5, 21.5, 0, 7400], axes: true, grid: true, ticks: [5, 1000], axisLabels: ['\\text{years}', '\\$']},
        beats: [
          {say: 'Put one thousand dollars in a bank paying ten per cent interest a year.',
            do: [{title: 'Interest on interest'}, {math: '\\$1000 \\text{ at } 10\\% \\text{ per year}', id: 'q'}, {draw: {point: [0, 1000], id: 'p0', color: 'yellow'}}]},
          {say: 'After one year you earn a hundred dollars, so you have eleven hundred.',
            do: [{math: '1000 \\times 1.1 = 1100', id: 'y1'}, {draw: {point: [1, 1100], id: 'p1', color: 'yellow'}}]},
          {say: 'Next year, ten per cent of eleven hundred is a hundred and ten: interest on interest.',
            do: [{math: '1100 \\times 1.1 = 1210', id: 'y2', note: 'interest on interest'}, {draw: {point: [2, 1210], id: 'p2', color: 'yellow'}}]},
          {say: 'Keep multiplying by one point one, and the amount curves upwards, faster and faster.',
            do: [{math: '1210 \\times 1.1 = 1331, \\ \\ldots', id: 'y3'}, {draw: {fn: '1000*1.1^x', domain: [0, 20], id: 'cmp', color: 'blue', label: 'compound'}}]},
          {say: 'Simple interest adds a hundred each year: three thousand after twenty years. Compound gives over six thousand seven hundred.',
            do: [{draw: [{fn: '1000+100*x', domain: [0, 20], id: 'smp', color: 'green', dashed: true, label: 'simple'}, {point: [20, 6727.5], id: 'end', color: 'pink'}]},
              {math: '\\text{simple: } 1000 + 20 \\times 100 = 3000', id: 'sim'},
              {math: '\\text{compound: } 1000 \\times 1.1^{20} = 6727.50', id: 'cpd'}, {box: 'cpd'}]}
        ]
      },
      {
        chapter: 'The multiplier',
        layout: 'board',
        beats: [
          {say: 'Every percentage change is one multiplication. Up ten per cent gives a hundred and ten per cent: times one point one.',
            do: [{title: 'The multiplier'}, {math: '100\\% + 10\\% = 110\\% \\quad\\Rightarrow\\quad \\times 1.1', id: 'up'}]},
          {say: 'Down fifteen per cent leaves eighty five per cent: times nought point eight five.',
            do: [{math: '100\\% - 15\\% = 85\\% \\quad\\Rightarrow\\quad \\times 0.85', id: 'down'}]},
          {say: 'Careful: up five per cent is times one point nought five. One point five would be up fifty per cent.',
            do: [{math: '+5\\% \\quad\\Rightarrow\\quad \\times 1.05', id: 'five', note: 'not $\\times 1.5$, which is $+50\\%$'}]},
          {say: 'Three years at ten per cent is times one point one, three times: one point one cubed.',
            do: [{math: 'P \\times 1.1 \\times 1.1 \\times 1.1 = P \\times 1.1^3', id: 'rep'}]},
          {say: 'So after n steps, the amount is P times the multiplier to the power n.',
            do: [{math: 'A = P \\times m^n', id: 'gen', note: '$m$ is the multiplier, $n$ the number of steps'}, {box: 'gen'}]}
        ]
      },
      {
        chapter: 'Growth and decay',
        layout: 'split',
        figure: {view: [-0.5, 6.5, 0, 320], axes: true, grid: true, ticks: [1, 50], axisLabels: ['x', 'y']},
        beats: [
          {say: 'One hundred, growing by twenty per cent a year: one hundred times one point two to the power x.',
            do: [{title: 'Growth and decay'}, {math: 'y = 100 \\times 1.2^x', id: 'eq'}, {draw: {fn: 'a*b^x', params: {a: 100, b: 1.2}, domain: [0, 6.5], id: 'c', color: 'blue'}}]},
          {say: 'Each rise is bigger than the last: twenty, twenty four, then twenty eight point eight. That is exponential growth.',
            do: [{math: '100 \\xrightarrow{+20} 120 \\xrightarrow{+24} 144 \\xrightarrow{+28.8} 172.8', id: 'seq'}, {highlight: 'c'}]},
          {say: 'Change the multiplier to nought point eight, a twenty per cent decrease, and the drops shrink instead.',
            do: [{animate: {id: 'c', to: {params: {b: 0.8}}, dur: 1.8}}, {replace: 'eq', math: 'y = 100 \\times 0.8^x'},
              {replace: 'seq', math: '100 \\xrightarrow{-20} 80 \\xrightarrow{-16} 64 \\xrightarrow{-12.8} 51.2'}]},
          {say: 'That is exponential decay. It falls fast, then levels off, getting closer to zero but never reaching it.',
            do: [{text: 'Decay: closer and closer to $0$, but never reaching it.', tone: 'accent', id: 'never'}, {highlight: 'c'}]},
          {say: 'A multiplier above one means growth. Between nought and one means decay.',
            do: [{draw: {fn: '100*1.2^x', domain: [0, 6.2], id: 'ghost', color: 'blue', dashed: true}}, {math: 'm > 1:\\ \\text{growth}', id: 'gr'}, {math: '0 < m < 1:\\ \\text{decay}', id: 'dc'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'A car costs eighteen thousand dollars and loses fifteen per cent of its value each year. Find its value after three years.',
            do: [{title: 'Depreciation'}, {text: 'A car costs $\\$18\\,000$ and loses $15\\%$ of its value each year. Find its value after $3$ years.', id: 'q'}]},
          {say: 'Losing fifteen per cent leaves eighty five per cent, so the multiplier is nought point eight five.',
            do: [{math: '100\\% - 15\\% = 85\\% \\quad\\Rightarrow\\quad m = 0.85', id: 'm'}]},
          {say: 'Three years: eighteen thousand times nought point eight five cubed.',
            do: [{math: '18\\,000 \\times 0.85^3', id: 'calc'}]},
          {say: 'That is eleven thousand and fifty four dollars, twenty five cents.',
            do: [{math: '= \\$11\\,054.25', id: 'ans'}, {box: 'ans'}]},
          {say: 'A common mistake: three lots of fifteen is forty five per cent off. Wrong.',
            do: [{math: '18\\,000 \\times 0.55 = 9900', id: 'w', note: 'wrong: $15\\% + 15\\% + 15\\%$'}, {strike: 'w'}]},
          {say: 'Each year\'s fifteen per cent comes off a smaller value, so the losses shrink.',
            do: [{math: '\\text{losses: } 2700,\\ \\ 2295,\\ \\ 1950.75', id: 'loss', note: 'each one smaller'}]},
          {say: 'Your turn. A town of two thousand people grows by five per cent a year. Find its population after two years.',
            do: [{clear: 'board'}, {title: 'Your turn: growth'}, {text: 'A town of $2000$ people grows by $5\\%$ each year.', id: 'tq'}, {try: 'Find the population after $2$ years.', seconds: 7}]},
          {say: 'Two thousand times one point nought five squared is two thousand two hundred and five.',
            do: [{answer: '$2000 \\times 1.05^2 = 2205$'}]}
        ]
      },
      {
        chapter: 'Working backwards',
        layout: 'split',
        figure: {view: [-0.6, 10.6, -0.4, 10.4], equal: true},
        beats: [
          {say: 'Working backwards. After two years at six per cent interest, an account holds five thousand six hundred and eighteen dollars. How much went in?',
            do: [{title: 'Working backwards'}, {text: 'After $2$ years at $6\\%$, an account holds $\\$5618$.', id: 'q'},
              {draw: [{rect: [[2.5, 8.4], 5, 1.6], color: 'white'}, {rect: [[2.5, 4.4], 5, 1.6], color: 'white'}, {rect: [[2.5, 0.4], 5, 1.6], color: 'white'},
                {label: [5, 9.2], text: '$?$', id: 'qm', color: 'pink'}, {label: [5, 1.2], text: '$\\$5618$', color: 'white'},
                {label: [2.3, 9.2], text: 'start', anchor: 'w', color: 'muted'}, {label: [2.3, 5.2], text: 'year $1$', anchor: 'w', color: 'muted'}, {label: [2.3, 1.2], text: 'year $2$', anchor: 'w', color: 'muted'}]}]},
          {say: 'Going forwards, each year multiplies by one point nought six.',
            do: [{draw: [{vector: [[3.4, 8.3], [3.4, 6.1]], id: 'f1', color: 'blue', label: '$\\times 1.06$', anchor: 'w'},
              {vector: [[3.4, 4.3], [3.4, 2.1]], id: 'f2', color: 'blue', label: '$\\times 1.06$', anchor: 'w'}]},
              {math: 'P \\times 1.06^2 = 5618', id: 'fw'}]},
          {say: 'So to go backwards, divide by one point nought six, twice.',
            do: [{draw: [{vector: [[6.6, 2.1], [6.6, 4.3]], id: 'b1', color: 'green', label: '$\\div 1.06$', anchor: 'e'},
              {vector: [[6.6, 6.1], [6.6, 8.3]], id: 'b2', color: 'green', label: '$\\div 1.06$', anchor: 'e'}]},
              {math: 'P = 5618 \\div 1.06^2', id: 'bw'}]},
          {say: 'Five thousand six hundred and eighteen, divided by one point one two three six, is five thousand dollars.',
            do: [{math: '= 5618 \\div 1.1236 = 5000', id: 'ans'}, {box: 'ans'}, {fade: 'qm'},
              {draw: [{label: [5, 9.2], text: '$\\$5000$', color: 'green'}, {label: [5, 5.2], text: '$\\$5300$', color: 'white'}]}]},
          {say: 'Taking six per cent off the final amount is wrong: the interest was added to smaller amounts.',
            do: [{math: '5618 \\times 0.94^2 \\approx 4964', id: 'w', note: 'wrong'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Finding the rate',
        layout: 'board',
        beats: [
          {say: 'Now find the rate. A population falls from five thousand to three thousand six hundred and forty five in three years.',
            do: [{title: 'Finding the rate'}, {text: 'A population falls from $5000$ to $3645$ in $3$ years, by the same percentage each year.', id: 'q'}]},
          {say: 'Call the yearly multiplier m. Then m cubed is three thousand six hundred and forty five over five thousand: nought point seven two nine.',
            do: [{math: '5000 \\times m^3 = 3645', id: 'e1'}, {math: 'm^3 = 3645 \\div 5000 = 0.729', id: 'e2'}]},
          {say: 'Cube root: m is nought point nine. The population falls by ten per cent a year.',
            do: [{math: 'm = \\sqrt[3]{0.729} = 0.9', id: 'e3', note: '$90\\%$ left: a $10\\%$ decrease per year'}, {box: 'e3'}]},
          {say: 'Over the three years the population keeps nought point seven two nine of its size, so twenty seven point one per cent is lost in total.',
            do: [{math: '1 - 0.729 = 27.1\\%\\ \\text{lost in total}', id: 'tot'}]},
          {say: 'Not twenty seven point one per cent divided by three: percentages over several years do not add, or divide.',
            do: [{math: '27.1\\% \\div 3 \\approx 9.03\\%', id: 'w', note: 'wrong'}, {strike: 'w'}]},
          {say: 'Your turn. An investment grows from one thousand to twelve hundred and ten dollars in two years. Find the yearly rate.',
            do: [{clear: 'board'}, {math: '1000 \\times m^2 = 1210', id: 'tq'}, {try: 'An investment grows from $\\$1000$ to $\\$1210$ in $2$ years. Find the yearly rate.', seconds: 7}]},
          {say: 'm squared is one point two one, so m is one point one: ten per cent a year.',
            do: [{answer: '$m^2 = 1.21$, so $m = 1.1$: $10\\%$ per year'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.4, 8.6, 1900, 2700], axes: true, grid: true, ticks: [1, 100], axisLabels: ['n', 'V']},
        beats: [
          {say: 'Exam style. Lena invests two thousand dollars at three point five per cent compound interest.',
            do: [{title: 'Exam-style'}, {text: 'Lena invests $\\$2000$ at $3.5\\%$ per year compound interest.', id: 'q1'},
              {draw: {fn: '2000*1.035^x', domain: [0, 8.6], id: 'c', color: 'blue'}}]},
          {say: 'Find the number of complete years until it is first worth more than two thousand five hundred dollars.',
            do: [{text: 'Find the number of complete years until it is first worth more than $\\$2500$.', id: 'q2'},
              {draw: {fn: '2500', domain: [0, 8.6], id: 'T', color: 'pink', dashed: true, label: '$V = 2500$', labelAt: 2.2, anchor: 'n'}}]},
          {say: 'After n years it is worth two thousand times one point nought three five to the power n. Try values of n.',
            do: [{math: 'V = 2000 \\times 1.035^n', id: 'v'}]},
          {say: 'Six years gives two thousand four hundred and fifty eight dollars fifty one. Not enough.',
            do: [{math: 'n = 6:\\ V = 2458.51\\ldots', id: 'n6', note: 'below $2500$'},
              {draw: [{seg: [[6, 1900], [6, 2458.51]], color: 'muted', dashed: true}, {point: [6, 2458.51], id: 'p6', color: 'yellow'}]}]},
          {say: 'Seven years gives two thousand five hundred and forty four dollars fifty six. That is more.',
            do: [{math: 'n = 7:\\ V = 2544.56\\ldots', id: 'n7', note: 'above $2500$'},
              {draw: [{seg: [[7, 1900], [7, 2544.56]], color: 'muted', dashed: true}, {point: [7, 2544.56], id: 'p7', color: 'green'}]}]},
          {say: 'So the answer is seven years. Show both trials, just below and just above.',
            do: [{math: 'n = 7 \\text{ years}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.5, 6.5, 0, 320], axes: true, grid: true, ticks: [1, 50], axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap. Turn each percentage change into a multiplier, and multiply once for every step.',
            do: [{title: 'Recap'}, {draw: [{fn: '100*1.2^x', domain: [0, 6.3], color: 'blue', label: 'growth'}, {fn: '100*0.8^x', domain: [0, 6.3], color: 'pink', label: 'decay'}]},
              {list: ['Multiplier: $1 + \\frac{r}{100}$ or $1 - \\frac{r}{100}$', 'After $n$ steps: $A = P \\times m^n$']}]},
          {say: 'Backwards, divide by the multiplier to the power n. For the rate, take the n-th root. For how long, try whole numbers.',
            do: [{list: ['Original: $P = A \\div m^n$', 'Rate: $m = \\sqrt[n]{A \\div P}$', 'How long: try $n = 1, 2, 3, \\ldots$']}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
