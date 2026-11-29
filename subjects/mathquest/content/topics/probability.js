// Single events and complements (0580 C8.1; 0607 C9.1): the probability scale 0 to 1, probability of a single event
// with equally likely outcomes (fraction, decimal, percentage; information from lists, tables and a two-set Venn
// diagram), and P(not A) = 1 - P(A). Relative/expected frequency is the `frequency` topic; combined events are
// `combined-prob`; P(A') notation is Extended (E8.1) and is not needed here.
import {tex, roundTo, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Reduced [p, q]. */
const red = (p, q) => { const g = gcd(p, q); return [p / g, q / g]; };
/** TeX fraction, reduced. */
const fr = (p, q) => { const [a, b] = red(p, q); return b === 1 ? `${a}` : `\\dfrac{${a}}{${b}}`; };
/** Exact-answer string, reduced. */
const ex = (p, q) => { const [a, b] = red(p, q); return `${a}/${b}`; };
const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };

/** A bag of counters drawn as circles on a grid (for the video): colours given as a list of [colour, count]. */
const bagItems = (groups) => {
  const items = [];
  let i = 0;
  for (const [colour, n] of groups) {
    for (let k = 0; k < n; k++, i++) {
      const col = i % 5, row = Math.floor(i / 5);
      items.push({circle: [[col * 1.1, 1.1 - row * 1.1], 0.42], id: `c${i}`, color: colour, fill: true});
    }
  }
  return items;
};
const BAG = [['pink', 3], ['blue', 5], ['green', 2]];

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'probability',
  title: 'Single events and complements',
  unit: 'probability',
  tier: 'core',
  requires: ['fractions'],
  syllabus: {'0580': ['C8.1', 'E8.1'], '0607': ['C9.1', 'E9.1']},
  summary: 'Use the probability scale and calculate complementary outcomes.',

  learn: {
    intro: 'Weather forecasts, game strategies and insurance prices all depend on putting a number on "how likely?". Probability is that number, and with a little counting it is easy to find.',
    sections: [
      {
        title: 'The probability scale',
        body: [
          'Every probability is a number from $0$ to $1$. An **impossible** event (rolling a $7$ on an ordinary die) has probability $0$. A **certain** event (the sun rising tomorrow) has probability $1$. Everything else sits in between, and an even chance such as a fair coin landing heads is exactly halfway.',
          'You can write a probability as a **fraction**, a **decimal** or a **percentage**: $\\frac{1}{2} = 0.5 = 50\\%$. A probability can never be negative or bigger than $1$, so an answer like $1.2$ or $-0.3$ tells you that something has gone wrong.'
        ],
        tip: 'Always check that your answer lies between $0$ and $1$ before you move on.'
      },
      {
        title: 'Equally likely outcomes',
        body: [
          'When every outcome is equally likely (a fair die, a counter picked blindly from a bag), count the outcomes you want and divide by the total number of outcomes.',
          'The **total** means every possible outcome, not just the ones you are comparing. A bag with $3$ red and $5$ blue counters has $8$ counters in all, so $P(\\text{red}) = \\frac{3}{8}$, not $\\frac{3}{5}$. Cancel the fraction if you can, because $\\frac{5}{10}$ is better written as $\\frac{1}{2}$.'
        ],
        formula: 'P(\\text{event}) = \\dfrac{\\text{number of favourable outcomes}}{\\text{total number of outcomes}}',
        tip: 'Tables and Venn diagrams are just organised counting: read off the numbers you want and the total.'
      },
      {
        title: 'It does not happen',
        body: [
          'Something either happens or it does not, and one of the two is certain, so their probabilities add up to $1$. That gives a shortcut: $P(\\text{not red}) = 1 - P(\\text{red})$. It is quicker than counting all the other counters, and it works for decimals and percentages too.',
          'The same idea works with more outcomes. If a spinner can land only on red, blue or green, the three probabilities add up to $1$, so the third one is $1$ minus the other two.'
        ],
        formula: 'P(\\text{not } A) = 1 - P(A)',
        tip: 'With percentages, subtract from $100\\%$.'
      }
    ],
    keyFacts: [
      {label: 'Probability scale', tex: '0 \\le P \\le 1'},
      {label: 'Equally likely outcomes', tex: 'P = \\dfrac{\\text{favourable outcomes}}{\\text{total outcomes}}'},
      {label: 'Event does not happen', tex: 'P(\\text{not } A) = 1 - P(A)'},
      {label: 'All outcomes together', tex: '\\text{sum of all probabilities} = 1'}
    ]
  },

  examples: [
    {
      title: 'Picking a counter',
      level: 1,
      question: 'A bag contains $4$ red, $6$ blue and $2$ green counters. A counter is taken at random. Find the probability that it is (a) green, (b) not green.',
      steps: [
        {text: 'Every counter is equally likely, so we need the number we want over the total. First the total: add every colour.', tex: '4 + 6 + 2 = 12'},
        {text: 'Two of the twelve counters are green.', tex: 'P(\\text{green}) = \\dfrac{2}{12}'},
        {text: 'Cancel by the common factor $2$, so the fraction is in simplest form.', tex: '= \\dfrac{1}{6}'},
        {text: 'Not green means "happens" and "does not happen" together make the whole, $1$. Subtract.', tex: 'P(\\text{not green}) = 1 - \\dfrac{1}{6} = \\dfrac{5}{6}'},
        {text: 'Check by counting: $4 + 6 = 10$ counters are not green, and $\\frac{10}{12} = \\frac{5}{6}$. It matches.'}
      ],
      answer: '(a) $\\frac{1}{6}$  (b) $\\frac{5}{6}$'
    },
    {
      title: 'Reading a table',
      level: 2,
      question: 'A club has $30$ members. $$\\begin{array}{c|cccc} \\text{Sport} & \\text{Football} & \\text{Hockey} & \\text{Tennis} & \\text{Swimming} \\\\ \\hline \\text{Members} & 12 & 9 & 7 & 2 \\end{array}$$ Each member plays one sport. One member is chosen at random. Find the probability that the member plays hockey or tennis.',
      steps: [
        {text: 'Each member plays only one sport, so the members who play hockey and the members who play tennis do not overlap: we can add them.', tex: '9 + 7 = 16'},
        {text: 'The total is every member of the club, which the question tells us is $30$ (and $12 + 9 + 7 + 2 = 30$ confirms it).', tex: 'P(\\text{hockey or tennis}) = \\dfrac{16}{30}'},
        {text: 'Cancel by $2$.', tex: '= \\dfrac{8}{15}'}
      ],
      answer: '$\\frac{8}{15}$'
    },
    {
      title: 'Missing probabilities',
      level: 3,
      question: 'A bag has $40$ counters, each red, blue or green. The probability of picking a red counter is $0.35$ and the probability of picking a blue counter is $0.4$. Work out the number of green counters.',
      steps: [
        {text: 'The counters are red, blue or green and nothing else, so the three probabilities add to $1$.', tex: '0.35 + 0.4 + P(\\text{green}) = 1'},
        {text: 'Add the two we know, then take that away from $1$.', tex: 'P(\\text{green}) = 1 - 0.75 = 0.25'},
        {text: 'A probability is the fraction of the counters of that colour, so the number of green counters is $0.25$ of $40$.', tex: '0.25 \\times 40 = 10'},
        {text: 'Check: red is $0.35 \\times 40 = 14$, blue is $0.4 \\times 40 = 16$, and $14 + 16 + 10 = 40$.'}
      ],
      answer: '$10$ green counters'
    }
  ],

  mistakes: [
    {
      wrong: 'Bag: $3$ red, $5$ blue. $P(\\text{red}) = \\dfrac{3}{5}$',
      right: '$P(\\text{red}) = \\dfrac{3}{8}$',
      why: 'The bottom of the fraction is **all** the counters, $3 + 5 = 8$, not just the other colour. Check: $\\frac{3}{5}$ and $\\frac{5}{5}$ for blue would add to more than $1$.'
    },
    {
      wrong: 'A coin has landed heads five times, so a tail is "due". $P(\\text{tail}) > \\dfrac{1}{2}$',
      right: '$P(\\text{tail}) = \\dfrac{1}{2}$ every time',
      why: 'The coin has no memory. Each flip is a new event with the same two equally likely outcomes.'
    },
    {
      wrong: '$P(\\text{late}) = 18\\%$, so $P(\\text{on time}) = 18\\% - 100\\% = -82\\%$',
      right: '$P(\\text{on time}) = 100\\% - 18\\% = 82\\%$',
      why: 'The subtraction is $1 - P$, with the whole first. A negative probability is impossible, which is the clue that the subtraction is the wrong way round.'
    }
  ],

  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'A bag contains $3$ red counters, $5$ blue counters and $2$ yellow counters. One counter is taken at random. Find the probability that it is red. Give your answer as a fraction.',
      answer: {type: 'number', value: 0.3, exact: '3/10'},
      hint: 'Count every counter for the total first, then count the red ones.',
      solution: ['Total counters: $3 + 5 + 2 = 10$.', '$P(\\text{red}) = \\dfrac{3}{10}$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'The probability that it rains tomorrow is $0.35$. Find the probability that it does not rain tomorrow.',
      answer: {type: 'number', value: 0.65},
      hint: 'Rain and no rain together make a certainty, which has probability $1$.',
      solution: ['$P(\\text{no rain}) = 1 - 0.35$', '$= 0.65$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'Which of these **cannot** be the probability of an event?',
      answer: {type: 'mcq', choices: ['$0.5$', '$\\dfrac{3}{4}$', '$1.2$', '$0$'], correct: 2,
        why: {0: '$0.5$ is halfway between impossible and certain: a perfectly good probability.',
              1: '$\\frac{3}{4}$ is between $0$ and $1$, so it is fine.',
              3: '$0$ is allowed: it means the event is impossible.'}},
      hint: 'Every probability lies on the scale from $0$ to $1$.',
      solution: ['A probability must lie between $0$ and $1$ inclusive.', '$1.2 > 1$, so it cannot be a probability.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'A fair six-sided die is rolled. Find the probability of rolling a prime number. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 0.5, exact: '1/2'},
      hint: 'List the prime numbers from $1$ to $6$. Remember that $1$ is not prime.',
      solution: ['The primes are $2, 3, 5$: $3$ outcomes out of $6$.', '$P = \\dfrac{3}{6} = \\dfrac{1}{2}$.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'A fair coin lands heads five times in a row. What is the probability that the sixth flip is heads?',
      answer: {type: 'mcq', choices: ['$\\dfrac{1}{2}$', 'Less than $\\dfrac{1}{2}$, because a tail is due', 'More than $\\dfrac{1}{2}$, because the coin favours heads', '$\\dfrac{1}{64}$'], correct: 0,
        why: {1: 'A coin has no memory: it is never "due" a tail.',
              2: 'The coin is fair, so the earlier flips do not change the next one.',
              3: '$\\frac{1}{64}$ is the chance of six heads in a row **before** any flips. After five heads, only the last flip is still to happen.'}},
      hint: 'Does the coin remember what it did before?',
      solution: ['Each flip is a separate event with two equally likely outcomes.', 'So $P(\\text{heads}) = \\dfrac{1}{2}$ again.']},
    // ---- Level 2
    {id: 'q6', level: 2, calc: false,
      prompt: 'A spinner has $8$ equal sectors numbered $1$ to $8$. Find the probability that it lands on a multiple of $3$. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 0.25, exact: '1/4'},
      hint: 'List the multiples of $3$ that appear on the spinner.',
      solution: ['Multiples of $3$ from $1$ to $8$: $3$ and $6$, so $2$ outcomes.', '$P = \\dfrac{2}{8} = \\dfrac{1}{4}$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'A spinner can land only on red, blue or green. The probability of red is $0.27$ and the probability of blue is $0.31$. Find the probability of green.',
      answer: {type: 'number', value: 0.42},
      hint: 'All three probabilities add up to $1$.',
      solution: ['$P(\\text{green}) = 1 - 0.27 - 0.31$', '$= 1 - 0.58 = 0.42$']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'The probability that a train is late is $12\\%$. Find the probability that it is not late. Give your answer as a percentage.',
      answer: {type: 'number', value: 88, unit: '%'},
      hint: 'With percentages, the whole is $100\\%$.',
      solution: ['$P(\\text{not late}) = 100\\% - 12\\%$', '$= 88\\%$']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'A bag contains $4$ white, $5$ black and $3$ orange counters. A counter is taken at random. What is the probability that it is **not** black?',
      answer: {type: 'mcq', choices: ['$\\dfrac{7}{12}$', '$\\dfrac{5}{12}$', '$\\dfrac{7}{5}$', '$\\dfrac{7}{9}$'], correct: 0,
        why: {1: 'That is the probability that the counter **is** black. Subtract it from $1$.',
              2: 'You compared the non-black counters with the black ones. The bottom must be the total, $12$, so the fraction cannot be more than $1$.',
              3: 'You left the orange counters out of the total. The total is every counter: $4 + 5 + 3 = 12$, not $9$.'}},
      hint: 'Count the counters that are not black, then divide by all the counters.',
      solution: ['Not black: $4 + 3 = 7$ counters. Total: $12$.', '$P(\\text{not black}) = \\dfrac{7}{12}$ (or $1 - \\dfrac{5}{12}$).']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'A club has $30$ members, and each plays one sport. $$\\begin{array}{c|cccc} \\text{Sport} & \\text{Football} & \\text{Hockey} & \\text{Tennis} & \\text{Swimming} \\\\ \\hline \\text{Members} & 12 & 9 & 7 & 2 \\end{array}$$ A member is chosen at random. Find the probability that the member does **not** play football. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 0.6, exact: '3/5'},
      hint: 'Either count the members who do not play football, or find $1$ minus the probability that they do.',
      solution: ['Not football: $9 + 7 + 2 = 18$ members out of $30$.', '$P = \\dfrac{18}{30} = \\dfrac{3}{5}$.', 'Check: $1 - \\dfrac{12}{30} = \\dfrac{18}{30}$.']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'On a journey a train is on time with probability $0.78$ and cancelled with probability $0.04$. Otherwise it is late. Find the probability that the train is late.',
      answer: {type: 'number', value: 0.18},
      hint: 'On time, cancelled and late cover every possibility.',
      solution: ['$P(\\text{late}) = 1 - 0.78 - 0.04$', '$= 1 - 0.82 = 0.18$']},
    // ---- Level 3
    {id: 'q12', level: 3, calc: false,
      prompt: 'A bag contains red, blue and green counters. $P(\\text{red}) = 0.15$ and $P(\\text{blue}) = 0.35$. The probabilities of green and of yellow are equal. Work out the probability of green.',
      answer: {type: 'number', value: 0.25},
      hint: 'Find what is left after red and blue, then share it between the two equal colours.',
      solution: ['$P(\\text{red}) + P(\\text{blue}) = 0.15 + 0.35 = 0.5$.', 'Green and yellow share $1 - 0.5 = 0.5$.', '$P(\\text{green}) = 0.5 \\div 2 = 0.25$.']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'A bag contains $24$ counters, each red, blue or green. $P(\\text{red}) = \\dfrac{1}{3}$ and $P(\\text{blue}) = \\dfrac{3}{8}$. Work out how many counters are green.',
      answer: {type: 'number', value: 7},
      hint: 'Turn each probability into a number of counters by taking that fraction of $24$.',
      solution: ['Red: $\\dfrac{1}{3} \\times 24 = 8$. Blue: $\\dfrac{3}{8} \\times 24 = 9$.', 'Green: $24 - 8 - 9 = 7$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: '$40$ students were asked which languages they study. $22$ study French, $18$ study Spanish and $7$ study both. The Venn diagram shows the numbers in each region. One student is chosen at random. Find the probability that the student studies neither language.',
      figure: {view: [-0.4, 10.4, -0.3, 5.4], equal: true, items: [
        {rect: [[0, 0], 10, 4.6], color: 'white'},
        {circle: [[3.6, 2.3], 2.1], color: 'blue'},
        {circle: [[6.4, 2.3], 2.1], color: 'pink'},
        {label: [2.4, 2.3], text: '$15$', anchor: 'c'},
        {label: [5, 2.3], text: '$7$', anchor: 'c'},
        {label: [7.6, 2.3], text: '$11$', anchor: 'c'},
        {label: [9.2, 0.6], text: '$?$', anchor: 'c'},
        {label: [2.6, 5.0], text: 'French', anchor: 'c'},
        {label: [7.4, 5.0], text: 'Spanish', anchor: 'c'}]},
      answer: {type: 'number', value: 7 / 40, exact: '7/40'},
      hint: 'Add the three regions that are inside a circle, then take that away from $40$.',
      solution: ['Inside at least one circle: $15 + 7 + 11 = 33$ students.', 'Neither: $40 - 33 = 7$ students.', '$P(\\text{neither}) = \\dfrac{7}{40}$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'A bag contains $5$ white counters and $7$ black counters. Some more white counters are added so that the probability of picking a white counter at random is $\\dfrac{1}{2}$. How many white counters are added?',
      answer: {type: 'number', value: 2},
      hint: 'A probability of $\\frac{1}{2}$ means there are as many white counters as black counters.',
      solution: ['Black counters stay at $7$, so white must also be $7$.', '$7 - 5 = 2$ white counters.', 'Check: $\\dfrac{7}{14} = \\dfrac{1}{2}$.']}
  ],

  generators: [
    {
      // L1: probability of one colour from three groups, as a simplified fraction
      id: 'g-colour', level: 1,
      make(r) {
        const names = r.shuffle(['red', 'blue', 'green', 'yellow', 'white', 'black']).slice(0, 3);
        const counts = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
        const total = counts[0] + counts[1] + counts[2];
        const [place, thing] = r.pick([['bag', 'counter'], ['jar', 'sweet'], ['box', 'bead'], ['bag', 'marble']]);
        const list = `$${counts[0]}$ ${names[0]} ${thing}s, $${counts[1]}$ ${names[1]} ${thing}s and $${counts[2]}$ ${names[2]} ${thing}s`;
        const [a, b] = red(counts[0], total);
        return {
          level: 1, calc: false,
          prompt: `A ${place} contains ${list}. One ${thing} is taken at random. Find the probability that it is ${names[0]}. Give your answer as a fraction in its simplest form.`,
          answer: {type: 'number', value: counts[0] / total, exact: ex(counts[0], total)},
          hint: `Add up every ${thing} to find the total, then count the ${names[0]} ones.`,
          solution: [`Total: $${counts[0]} + ${counts[1]} + ${counts[2]} = ${total}$.`, `$P(\\text{${names[0]}}) = \\dfrac{${counts[0]}}{${total}}$${b === total ? '' : ` $= ${fr(counts[0], total)}$`}.`]
        };
      }
    },
    {
      // L1: complement of a probability given as a decimal or percentage
      id: 'g-complement', level: 1,
      make(r) {
        const ctx = r.pick([
          ['The probability that a bus is late is', 'the bus is not late'],
          ['The probability that a seed grows is', 'the seed does not grow'],
          ['The probability that Mia wins a game is', 'Mia does not win the game'],
          ['The probability that it rains tomorrow is', 'it does not rain tomorrow'],
          ['The probability that a player scores a penalty is', 'the player does not score'],
          ['The probability that a flight leaves on time is', 'the flight does not leave on time'],
          ['The probability that a pupil walks to school is', 'the pupil does not walk to school']]);
        if (r.chance(0.5)) {
          const p = r.int(5, 95);
          return {
            level: 1, calc: false,
            prompt: `${ctx[0]} $${p}\\%$. Find the probability that ${ctx[1]}. Give your answer as a percentage.`,
            answer: {type: 'number', value: 100 - p, unit: '%'},
            hint: 'The two probabilities make up the whole, which is $100\\%$.',
            solution: [`$100\\% - ${p}\\% = ${100 - p}\\%$`]
          };
        }
        const p = r.int(3, 97);
        const ps = tex.num(p / 100), qs = tex.num(roundTo(1 - p / 100, 2));
        return {
          level: 1, calc: false,
          prompt: `${ctx[0]} $${ps}$. Find the probability that ${ctx[1]}.`,
          answer: {type: 'number', value: roundTo(1 - p / 100, 2)},
          hint: 'The two probabilities add up to $1$.',
          solution: [`$1 - ${ps} = ${qs}$`]
        };
      }
    },
    {
      // L2: numbered spinner, an event described in words, possibly "not"
      id: 'g-spinner', level: 2,
      make(r) {
        const n = r.pick([8, 10, 12, 15, 20]);
        const k = r.pick([3, 4, 5]), m = r.int(Math.floor(n / 3), n - 3);
        const ev = r.pick([
          ['even', x => x % 2 === 0], ['odd', x => x % 2 === 1], ['prime', isPrime],
          [`a multiple of $${k}$`, x => x % k === 0], [`greater than $${m}$`, x => x > m], [`less than $${m}$`, x => x < m]]);
        const neg = r.chance(0.4);
        const want = x => (neg ? !ev[1](x) : ev[1](x));
        const nums = [];
        for (let x = 1; x <= n; x++) if (want(x)) nums.push(x);
        const f = nums.length;
        const word = neg ? `not ${ev[0]}` : ev[0];
        const res = fr(f, n);
        return {
          level: 2, calc: false,
          prompt: `A spinner has $${n}$ equal sectors numbered $1$ to $${n}$. It is spun once. Find the probability that the number is ${word}. Give your answer as a fraction in its simplest form.`,
          answer: {type: 'number', value: f / n, exact: ex(f, n)},
          hint: 'List the numbers that count as favourable, then divide by the total number of sectors.',
          solution: [`Favourable numbers: $${nums.join(', ')}$, which is $${f}$ numbers out of $${n}$.`, `$P = \\dfrac{${f}}{${n}}${red(f, n)[1] === n ? '' : ` = ${res}`}$.`]
        };
      }
    },
    {
      // L2: three exclusive outcomes; find the third
      id: 'g-three', level: 2,
      make(r) {
        const ctx = r.pick([
          ['A spinner can land only on red, blue or green.', 'red', 'blue', 'green'],
          ['On any day the weather is sunny, cloudy or rainy.', 'sunny', 'cloudy', 'rainy'],
          ['A train is early, on time or late.', 'early', 'on time', 'late'],
          ['A counter taken from a bag is white, black or grey.', 'white', 'black', 'grey']]);
        const A = r.int(10, 45), B = r.int(10, 45);
        const C = 100 - A - B;
        const sa = tex.num(A / 100), sb = tex.num(B / 100), sc = tex.num(C / 100);
        return {
          level: 2, calc: false,
          prompt: `${ctx[0]} The probability of ${ctx[1]} is $${sa}$ and the probability of ${ctx[2]} is $${sb}$. Find the probability of ${ctx[3]}.`,
          answer: {type: 'number', value: roundTo(C / 100, 2)},
          hint: 'The three outcomes cover every possibility, so their probabilities add up to $1$.',
          solution: [`$${sa} + ${sb} = ${tex.num(roundTo((A + B) / 100, 2))}$`, `$P(\\text{${ctx[3]}}) = 1 - ${tex.num(roundTo((A + B) / 100, 2))} = ${sc}$`]
        };
      }
    },
    {
      // L3: a bag where two probabilities are given as fractions; find the number of the third colour
      id: 'g-bag-count', level: 3,
      make(r) {
        const N = r.pick([20, 24, 30, 36, 40, 48, 60]);
        const third = Math.floor(N / 3);
        const k1 = r.int(3, third), k2 = r.int(3, third);
        const g = N - k1 - k2;
        const [c1, c2, c3] = r.shuffle(['red', 'blue', 'green', 'yellow']).slice(0, 3);
        return {
          level: 3, calc: false,
          prompt: `A bag contains $${N}$ counters. Each counter is ${c1}, ${c2} or ${c3}. The probability that a counter taken at random is ${c1} is $${fr(k1, N)}$ and the probability that it is ${c2} is $${fr(k2, N)}$. Work out the number of ${c3} counters.`,
          answer: {type: 'number', value: g},
          hint: `Turn each probability into a number of counters: that fraction of $${N}$.`,
          solution: [`${c1[0].toUpperCase()}${c1.slice(1)}: $${fr(k1, N)} \\times ${N} = ${k1}$. ${c2[0].toUpperCase()}${c2.slice(1)}: $${fr(k2, N)} \\times ${N} = ${k2}$.`, `${c3[0].toUpperCase()}${c3.slice(1)}: $${N} - ${k1} - ${k2} = ${g}$.`]
        };
      }
    },
    {
      // L3: how many extra counters make the probability 1/2
      id: 'g-add-half', level: 3,
      make(r) {
        const w = r.int(2, 19), b = w + r.int(2, 15);
        const [c1, c2] = r.pick([['white', 'black'], ['red', 'blue'], ['green', 'yellow']]);
        return {
          level: 3, calc: false,
          prompt: `A bag contains $${w}$ ${c1} counters and $${b}$ ${c2} counters. Some more ${c1} counters are added so that the probability of taking a ${c1} counter at random is $\\dfrac{1}{2}$. How many ${c1} counters are added?`,
          answer: {type: 'number', value: b - w},
          hint: `A probability of $\\frac{1}{2}$ means there are as many ${c1} counters as ${c2} counters.`,
          solution: [`The ${c2} counters stay at $${b}$, so there must be $${b}$ ${c1} counters.`, `$${b} - ${w} = ${b - w}$ counters added.`, `Check: $\\dfrac{${b}}{${2 * b}} = \\dfrac{1}{2}$.`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'The probability scale',
        layout: 'figure',
        figure: {view: [-0.1, 1.1, -0.3, 0.4], equal: true},
        beats: [
          {say: 'Will it rain tomorrow? Will your team win? Probability puts a number on how likely something is.',
            do: [{title: 'Probability'}]},
          {say: 'Every probability lives on a scale from zero to one.',
            do: [{draw: [{seg: [[0, 0], [1, 0]], id: 'scale', color: 'white'}, {label: [0, -0.12], text: '$0$', anchor: 's'}, {label: [1, -0.12], text: '$1$', anchor: 's'}]}]},
          {say: 'Zero means impossible, like rolling a seven on an ordinary die.',
            do: [{draw: [{point: [0, 0], id: 'p0', color: 'pink'}, {label: [0, 0.12], text: 'impossible', anchor: 'n', color: 'pink'}]}]},
          {say: 'One means certain, like the sun rising tomorrow.',
            do: [{draw: [{point: [1, 0], id: 'p1', color: 'green'}, {label: [1, 0.12], text: 'certain', anchor: 'n', color: 'green'}]}]},
          {say: 'Halfway is an even chance, like a fair coin landing heads.',
            do: [{draw: [{point: [0.5, 0], id: 'ph', color: 'yellow'}, {label: [0.5, 0.12], text: 'even chance', anchor: 'n', color: 'yellow'}, {label: [0.5, -0.12], text: '$\\frac{1}{2}$', anchor: 's'}]}]},
          {say: 'You can write a probability as a fraction, a decimal or a percentage. They are all the same number.',
            do: [{math: '\\dfrac{1}{2} = 0.5 = 50\\%', id: 'forms'}]},
          {say: 'Nothing can be below zero or above one. If you get one point two, something has gone wrong.',
            do: [{clear: 'board'}, {text: 'Impossible: more than $1$', tone: 'warn'}, {math: 'P = 1.2 \\;?\\;', id: 'bad'}, {strike: 'bad'}]}
        ]
      },
      {
        chapter: 'Counting outcomes',
        layout: 'split',
        figure: {view: [-0.9, 5.3, -1.3, 2.1], equal: true},
        beats: [
          {say: 'A bag holds ten counters: three red, five blue and two green. One is taken without looking.',
            do: [{title: 'Equally likely outcomes'}, {draw: bagItems(BAG)}, {text: 'Take one counter at random.'}]},
          {say: 'Every counter is equally likely. So the probability is the number we want, over the total number.',
            do: [{math: 'P = \\dfrac{\\text{favourable}}{\\text{total}}', id: 'rule'}]},
          {say: 'Three of the ten are red. So the probability of red is three tenths.',
            do: [{math: 'P(\\text{red}) = \\dfrac{3}{10}', id: 'pr'}, {box: 'pr'}]},
          {say: 'Five of the ten are blue. That is five tenths, which cancels to one half.',
            do: [{math: 'P(\\text{blue}) = \\dfrac{5}{10} = \\dfrac{1}{2}', id: 'pb'}]},
          {say: 'Two tenths are green. Now add all three: three, five and two tenths make one whole.',
            do: [{clear: 'board'}, {math: 'P(\\text{green}) = \\dfrac{2}{10}', id: 'pg'}, {math: '\\dfrac{3}{10} + \\dfrac{5}{10} + \\dfrac{2}{10} = 1', id: 'sum'}]},
          {say: 'Something has to be picked, so all the probabilities add up to one. That is a handy check.',
            do: [{box: 'sum'}]},
          {say: 'Your turn. A fair die is rolled. What is the probability of a prime number?',
            do: [{clear: 'board'}, {clear: 'figure'}, {text: 'Fair six-sided die. Prime number?'}, {try: 'Find the probability of rolling a prime number on a fair die.', seconds: 8}]},
          {say: 'The primes are two, three and five. Three outcomes out of six, which is one half.',
            do: [{answer: '$\\dfrac{3}{6} = \\dfrac{1}{2}$'}]}
        ]
      },
      {
        chapter: 'It does not happen',
        layout: 'split',
        figure: {view: [-0.9, 5.3, -1.3, 2.1], equal: true},
        beats: [
          {say: 'What about the probability of not red? Seven counters are not red, so seven tenths.',
            do: [{title: 'Not happening'}, {draw: bagItems(BAG)}, {math: 'P(\\text{not red}) = \\dfrac{7}{10}', id: 'nr'}]},
          {say: 'Here is a quicker way. Red and not red cover every counter, so together they make one.',
            do: [{math: 'P(\\text{red}) + P(\\text{not red}) = 1', id: 'both'}]},
          {say: 'So the probability of not happening is one minus the probability of happening.',
            do: [{clear: 'board'}, {math: 'P(\\text{not } A) = 1 - P(A)', id: 'f'}, {box: 'f'}]},
          {say: 'One minus three tenths is seven tenths. The same answer, with no counting.',
            do: [{math: '1 - \\dfrac{3}{10} = \\dfrac{7}{10}', id: 'ex'}]},
          {say: 'It works with decimals too. If rain has probability nought point three five, no rain is nought point six five.',
            do: [{clear: 'board'}, {clear: 'figure'}, {math: 'P(\\text{rain}) = 0.35', id: 'rain'}, {math: 'P(\\text{no rain}) = 1 - 0.35 = 0.65', id: 'norain'}]},
          {say: 'Your turn. A bus is late with probability eighteen percent. What is the chance it is on time?',
            do: [{clear: 'board'}, {text: 'P(late) = $18\\%$'}, {try: 'Find the probability that the bus is on time.', seconds: 8}]},
          {say: 'The whole is one hundred percent. One hundred minus eighteen is eighty two percent.',
            do: [{answer: '$100\\% - 18\\% = 82\\%$'}]}
        ]
      },
      {
        chapter: 'Exam-style example',
        layout: 'board',
        beats: [
          {say: 'Now an exam question. A bag has forty counters, red, blue or green. Red is nought point three five and blue is nought point four. How many are green?',
            do: [{title: 'Exam-style question'}, {text: '$40$ counters: red, blue or green.'}, {math: 'P(\\text{red}) = 0.35,\\quad P(\\text{blue}) = 0.4', id: 'given'}]},
          {say: 'Those are the only colours, so the three probabilities add up to one.',
            do: [{math: '0.35 + 0.4 + P(\\text{green}) = 1', id: 'eq'}]},
          {say: 'Red plus blue is nought point seven five. So green is one minus nought point seven five.',
            do: [{math: 'P(\\text{green}) = 1 - 0.75 = 0.25', id: 'pg'}]},
          {say: 'Be careful. The question asks how many, not what probability. A quarter of the forty counters is green.',
            do: [{math: '0.25 \\times 40 = 10', id: 'n'}, {box: 'n'}]},
          {say: 'Check it. Red is fourteen, blue is sixteen, green is ten. Fourteen, sixteen and ten make forty.',
            do: [{math: '14 + 16 + 10 = 40 \\;\\checkmark', id: 'chk', note: 'matches the bag'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Three traps. First, a bag with three red and five blue counters. Red is not three out of five.',
            do: [{title: 'Watch out: $3$ red, $5$ blue'}, {math: 'P(\\text{red}) = \\dfrac{3}{5}', id: 'w1'}, {strike: 'w1'}, {text: 'Wrong: the total is not just blue', tone: 'warn'}]},
          {say: 'The bottom is every counter, eight. So red is three eighths.',
            do: [{math: 'P(\\text{red}) = \\dfrac{3}{8}', id: 'r1'}, {box: 'r1'}]},
          {say: 'Second. A fair coin lands heads five times. Is a tail due? No. The coin has no memory, so the next flip is still one half.',
            do: [{clear: 'board'}, {text: 'Heads, heads, heads, heads, heads.'}, {math: 'P(\\text{tail next}) = \\dfrac{1}{2}', id: 'coin'}, {box: 'coin'}]},
          {say: 'Third. Subtract from one, not the other way round. A negative answer is the clue.',
            do: [{math: '18\\% - 100\\% = -82\\%', id: 'w3'}, {text: 'Wrong: the answer is below $0$', tone: 'warn'}, {strike: 'w3'}, {math: '100\\% - 18\\% = 82\\%', id: 'r3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'figure',
        figure: {view: [-0.1, 1.1, -0.3, 0.4], equal: true},
        beats: [
          {say: 'Probabilities always sit between zero and one.',
            do: [{title: 'Recap'}, {draw: [{seg: [[0, 0], [1, 0]], color: 'white'}, {point: [0, 0], color: 'pink'}, {point: [0.5, 0], color: 'yellow'}, {point: [1, 0], color: 'green'}, {label: [0, -0.1], text: '$0$', anchor: 's'}, {label: [0.5, -0.1], text: '$\\frac{1}{2}$', anchor: 's'}, {label: [1, -0.1], text: '$1$', anchor: 's'}]}]},
          {say: 'With equally likely outcomes, divide the number you want by the total number.',
            do: [{math: 'P = \\text{favourable} \\div \\text{total}', id: 'a'}]},
          {say: 'And for not happening, take the probability away from one.',
            do: [{math: 'P(\\text{not } A) = 1 - P(A)', id: 'b'}, {box: 'b'}]}
        ]
      }
    ]
  }
};
