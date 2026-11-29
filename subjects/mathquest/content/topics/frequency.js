// Relative and expected frequency (0580 C8.2, 0607 C9.2): relative frequency as an estimate of probability,
// expected frequency = probability x number of trials, and the language of fair, biased and random.
// Core scope: single events only; combined events are in combined-prob and conditional probability is Extended.
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const frac = (s, t) => { const g = gcd(s, t); return `${s / g}/${t / g}`; };
const dfrac = (s, t) => { const g = gcd(s, t); return g === t ? `${s / g}` : `\\dfrac{${s / g}}{${t / g}}`; };
const dec = x => tex.num(Math.round(x * 1e6) / 1e6);
/** Pie-slice polygon of the unit-ish spinner (radius 1.2) between two angles in degrees. */
const sector = (a0, a1) => {
  const pts = [[0, 0]];
  for (let i = 0; i <= 8; i++) {
    const a = (a0 + (a1 - a0) * i / 8) * Math.PI / 180;
    pts.push([Math.round(1.2 * Math.cos(a) * 1000) / 1000, Math.round(1.2 * Math.sin(a) * 1000) / 1000]);
  }
  return pts;
};
const THINGS = [
  ['a spinner', 'lands on red', 'spins'],
  ['a drawing pin', 'lands point up', 'throws'],
  ['a biased coin', 'lands on heads', 'flips'],
  ['a six-sided die', 'shows a six', 'rolls'],
  ['a bag of counters', 'gives a blue counter', 'draws (with replacement)']
];

export default {
  id: 'frequency',
  title: 'Relative and expected frequency',
  unit: 'probability',
  tier: 'core',
  requires: ['probability'],
  syllabus: {'0580': ['C8.2', 'E8.2'], '0607': ['C9.2']},
  summary: 'Estimate probabilities from experiments and predict how many times something will happen.',
  learn: {
    intro: 'A coin may look fair, but is it? Insurers, factories and weather forecasters cannot list every outcome in advance, so they test, count, and use the results to predict what happens next.',
    sections: [
      {
        title: 'Relative frequency: an estimate from an experiment',
        body: [
          'When you cannot work out a probability from equally likely outcomes, you can **estimate** it by doing an experiment (a number of **trials**) and counting how often the event happens.',
          'The fraction of trials in which the event happened is the **relative frequency**. It is an estimate of the probability, and like any probability it must lie between $0$ and $1$. If an event happened $12$ times in $30$ trials, the relative frequency is $\\dfrac{12}{30} = 0.4$.'
        ],
        formula: '\\text{relative frequency} = \\dfrac{\\text{number of times the event happens}}{\\text{total number of trials}}',
        tip: 'The total number of trials goes on the bottom. If your answer is bigger than 1, you have turned the fraction upside down.'
      },
      {
        title: 'More trials give a better estimate',
        body: [
          'Ten spins can easily give a strange result, just by chance. As the number of trials grows, the relative frequency wobbles less and settles close to the true probability.',
          'So an estimate from $500$ trials is more trustworthy than one from $10$. If you have results from two batches of trials, **add the successes and add the trials**, then divide: you cannot just average the two relative frequencies.'
        ],
        tip: 'Asked which experiment gives the better estimate? Pick the one with more trials.'
      },
      {
        title: 'Expected frequency: predicting what will happen',
        body: [
          'If the probability of an event is $p$, then in $n$ trials you **expect** it to happen $p \\times n$ times. For example, if $P(\\text{red}) = 0.3$, then in $300$ spins you expect $0.3 \\times 300 = 90$ reds, because $3$ in every $10$ spins should be red.',
          'The same idea predicts counts in a population: test a sample, find the relative frequency, and multiply by the size of the whole population.',
          'Expected does not mean exactly. Real results vary from the expected value; it is the average you would get over many repeats.'
        ],
        formula: '\\text{expected frequency} = \\text{probability} \\times \\text{number of trials}'
      },
      {
        title: 'Fair, biased and random',
        body: [
          'A **fair** die or coin gives every outcome the same chance. If some outcomes come up more often than they should, it is **biased**.',
          'A **random** sample gives every member of the population the same chance of being chosen. Asking only the students on the first bus is not random: it may over-represent one group and give a biased estimate.'
        ]
      }
    ],
    keyFacts: [
      {label: 'Relative frequency', tex: '\\dfrac{\\text{times the event happens}}{\\text{number of trials}}'},
      {label: 'Expected frequency', tex: '\\text{probability} \\times \\text{number of trials}'},
      {label: 'Combining two batches', tex: '\\dfrac{s_1 + s_2}{n_1 + n_2}'}
    ]
  },
  examples: [
    {
      title: 'Relative frequency from a table',
      level: 1,
      question: 'A spinner is spun $60$ times. It lands on red $18$ times. Find the relative frequency of red.',
      steps: [
        {text: 'Relative frequency compares how often red happened with the number of trials. Red happened $18$ times and there were $60$ trials.', tex: '\\dfrac{18}{60}'},
        {text: 'Simplify by dividing top and bottom by $6$ (or just divide on a calculator).', tex: '\\dfrac{18}{60} = \\dfrac{3}{10} = 0.3'},
        {text: 'Check: the answer is between $0$ and $1$, as every probability must be.'}
      ],
      answer: '$0.3$'
    },
    {
      title: 'Estimating a count',
      level: 2,
      question: 'A bus was late on $18$ of $72$ days. Use this to estimate how many days it will be late in the next $180$ days.',
      steps: [
        {text: 'First use the experiment to estimate the probability: the relative frequency of a late bus.', tex: '\\dfrac{18}{72} = 0.25'},
        {text: 'Expected frequency is probability times the number of new trials, here $180$ days.', tex: '0.25 \\times 180'},
        {text: 'A quarter of $180$ is $45$.', tex: '= 45'},
        {text: 'It is an estimate: the real number of late days may be a little more or less.'}
      ],
      answer: '$45$ days'
    },
    {
      title: 'Exam style: sample to population',
      level: 3,
      question: 'A factory tests a random sample of $150$ bulbs and finds that $6$ are faulty. The factory makes $8000$ bulbs in a week. Estimate how many of these bulbs are **not** faulty.',
      steps: [
        {text: 'The sample is random, so its relative frequency is a fair estimate of the probability that a bulb is faulty.', tex: 'P(\\text{faulty}) \\approx \\dfrac{6}{150} = 0.04'},
        {text: 'Multiply by the size of the whole week\'s production to find the expected number of faulty bulbs.', tex: '0.04 \\times 8000 = 320'},
        {text: 'The question asks for bulbs that are NOT faulty, so subtract from the total.', tex: '8000 - 320 = 7680'},
        {text: 'Sense check: most bulbs work, and $7680$ is just under $8000$.'}
      ],
      answer: '$7680$ bulbs'
    }
  ],
  mistakes: [
    {
      wrong: '\\dfrac{30}{12} = 2.5',
      right: '\\dfrac{12}{30} = 0.4',
      why: 'The trials go on the bottom. A probability can never be bigger than $1$, so $2.5$ must be wrong.'
    },
    {
      wrong: '\\dfrac{0.28 + 0.31}{2} \\approx 0.295',
      right: '\\dfrac{14 + 22}{50 + 70} = \\dfrac{36}{120} = 0.3',
      why: 'The two batches have different sizes ($50$ and $70$ spins), so the bigger batch should count for more. Add the successes and add the trials.'
    },
    {
      wrong: '\\text{Expected } 90 \\Rightarrow \\text{exactly } 90 \\text{ reds}',
      right: '\\text{Expected } 90 \\Rightarrow \\text{about } 90 \\text{ reds}',
      why: 'Expected frequency is an average over many repeats. In one run of $300$ spins you might see $84$ or $97$ without anything being wrong.'
    }
  ],
  questions: [
    {id: 'q1', level: 1,
      prompt: 'A coin is flipped $40$ times and lands on heads $22$ times. What is the relative frequency of heads, as a fraction or a decimal?',
      answer: {type: 'number', value: 0.55, exact: '11/20'},
      hint: 'Put the number of heads over the number of flips.',
      solution: ['Relative frequency = heads $\\div$ flips', '$\\dfrac{22}{40} = 0.55$']},
    {id: 'q2', level: 1,
      prompt: 'The probability that a game is won is $0.2$. How many wins would you expect in $150$ plays?',
      answer: {type: 'number', value: 30},
      hint: 'Multiply the probability by the number of plays.',
      solution: ['Expected frequency = probability $\\times$ number of trials', '$0.2 \\times 150 = 30$']},
    {id: 'q3', level: 1,
      prompt: 'A drawing pin is dropped $50$ times. It lands point up $20$ times. Which calculation gives the relative frequency of landing point up?',
      answer: {type: 'mcq', choices: ['$\\dfrac{20}{50}$', '$\\dfrac{50}{20}$', '$\\dfrac{20}{30}$', '$\\dfrac{30}{50}$'], correct: 0,
        why: {1: 'This is trials over successes, which gives $2.5$. A probability cannot be more than $1$.',
          2: 'This compares the successes with the number of times it did not happen ($30$), not with the total trials.',
          3: 'This is the relative frequency of landing point down. The question asks about point up.'}},
      hint: 'Which number is the total number of trials?',
      solution: ['Point up happened $20$ times out of $50$ trials.', 'Relative frequency $= \\dfrac{20}{50}$.']},
    {id: 'q4', level: 1,
      prompt: 'The probability that it rains on a day in a town is $0.35$. How many rainy days would you expect in $200$ days?',
      answer: {type: 'number', value: 70},
      hint: 'Probability times number of days.',
      solution: ['$0.35 \\times 200 = 70$', 'About $70$ rainy days.']},
    {id: 'q5', level: 2,
      prompt: 'A school wants to estimate the probability that a student walks to school. Which sample is least likely to be biased?',
      answer: {type: 'mcq', choices: ['Students picked at random from the whole school register', 'Students getting off the first school bus', 'Students who arrive before 7:45 a.m.', 'Students in one after-school club'], correct: 0,
        why: {1: 'Students on a bus do not walk, so this sample leaves out the group you are trying to count.',
          2: 'Early arrivals may travel differently from everyone else, so some groups are over-represented.',
          3: 'One club may not be typical of the whole school, so not everyone has the same chance of being chosen.'}},
      hint: 'In a random sample, every student has the same chance of being picked.',
      solution: ['A random sample from the whole register gives every student the same chance.', 'The other samples favour particular groups, so they are biased.']},
    {id: 'q6', level: 2,
      prompt: 'A spinner is spun $60$ times. It lands on red $18$ times, blue $27$ times and green $15$ times. Find the relative frequency of blue, as a fraction or a decimal.',
      figure: {view: [-0.3, 3.3, 0, 32], axes: true, grid: true, ticks: [0, 10], items: [{bars: {values: [18, 27, 15], labels: ['Red', 'Blue', 'Green'], showValues: true}, color: 'blue'}]},
      answer: {type: 'number', value: 0.45, exact: '9/20'},
      hint: 'The trials are all the spins, not only the red and blue ones.',
      solution: ['Total spins $= 60$ (check: $18 + 27 + 15 = 60$).', 'Relative frequency of blue $= \\dfrac{27}{60} = 0.45$']},
    {id: 'q7', level: 2,
      prompt: 'A spinner lands on red $14$ times in its first $50$ spins and $22$ times in its next $70$ spins. Find the relative frequency of red across all the spins, as a fraction or a decimal.',
      answer: {type: 'number', value: 0.3, exact: '3/10'},
      hint: 'Add the red counts and add the numbers of spins before you divide.',
      solution: ['Reds: $14 + 22 = 36$. Spins: $50 + 70 = 120$.', '$\\dfrac{36}{120} = 0.3$']},
    {id: 'q8', level: 2,
      prompt: 'A machine makes bolts. In a sample of $250$ bolts, $15$ are faulty. Estimate how many faulty bolts there will be in a batch of $8000$.',
      answer: {type: 'number', value: 480},
      hint: 'Find the relative frequency of faulty bolts first, then scale up to $8000$.',
      solution: ['$P(\\text{faulty}) \\approx \\dfrac{15}{250} = 0.06$', '$0.06 \\times 8000 = 480$']},
    {id: 'q9', level: 2,
      prompt: 'Two students each spin the same spinner and estimate the probability of red. Ali spins $10$ times and Bea spins $1000$ times. Whose estimate is likely to be closer to the true probability?',
      answer: {type: 'mcq', choices: ['Bea\'s, because she did more spins', 'Ali\'s, because he did fewer spins', 'Both the same, because it is the same spinner', 'Neither: relative frequency is never close to the probability'], correct: 0,
        why: {1: 'Fewer trials means more chance variation, so the estimate is less reliable.',
          2: 'The spinner is the same, but the number of trials affects how reliable the estimate is.',
          3: 'With many trials the relative frequency settles close to the true probability.'}},
      hint: 'Think about which experiment would wobble less.',
      solution: ['The more trials, the more stable the relative frequency.', 'Bea\'s $1000$ spins give the better estimate.']},
    {id: 'q10', level: 2,
      prompt: 'A prize is won with probability $0.04$ each time a ticket is bought. How many prizes would you expect from $250$ tickets?',
      answer: {type: 'number', value: 10},
      hint: 'Expected frequency = probability $\\times$ number of tickets.',
      solution: ['$0.04 \\times 250 = 10$']},
    {id: 'q11', level: 2,
      prompt: 'A fair coin is flipped $50$ times and lands on heads $29$ times. A student says: "That proves the coin is biased." Which response is best?',
      answer: {type: 'mcq', choices: ['No: you expect $25$ heads, and $29$ is a normal amount of variation for $50$ flips', 'Yes: $29$ is not equal to $25$', 'Yes: more than half the flips were heads', 'No: expected frequency means it must be exactly $25$'], correct: 0,
        why: {1: 'Expected means an average, not exact. Results close to the expected value are normal.',
          2: 'Landing on heads slightly more than half the time happens often with a fair coin.',
          3: 'Expected frequency is not a guarantee: the actual count will usually differ a little.'}},
      hint: 'Is $29$ very far from the expected $25$?',
      solution: ['Expected heads $= 0.5 \\times 50 = 25$.', '$29$ is close to $25$, so this result does not show the coin is biased.']},
    {id: 'q12', level: 3,
      prompt: 'A spinner has red, blue and green sections. The probability of red is $0.15$ and the probability of blue is $0.4$. The spinner is spun $300$ times. How many times would you expect it to land on green?',
      answer: {type: 'number', value: 135},
      hint: 'The three probabilities add up to $1$. Find $P(\\text{green})$ first.',
      solution: ['$P(\\text{green}) = 1 - 0.15 - 0.4 = 0.45$', '$0.45 \\times 300 = 135$']},
    {id: 'q13', level: 3,
      prompt: '$80$ students chosen at random are asked how they travel to school. $28$ of them walk. There are $1200$ students in the school. Estimate how many students in the school walk.',
      answer: {type: 'number', value: 420},
      hint: 'The sample gives you a relative frequency for walking. Apply it to all $1200$ students.',
      solution: ['$P(\\text{walk}) \\approx \\dfrac{28}{80} = 0.35$', '$0.35 \\times 1200 = 420$']},
    {id: 'q14', level: 3,
      prompt: 'A bag contains $80$ counters, each red or blue. Sam picks a counter, notes its colour and puts it back. He does this $40$ times and gets red $15$ times. Estimate the number of red counters in the bag.',
      answer: {type: 'number', value: 30},
      hint: 'Use the relative frequency of red as the probability of red, then multiply by $80$.',
      solution: ['$P(\\text{red}) \\approx \\dfrac{15}{40} = 0.375$', '$0.375 \\times 80 = 30$']},
    {id: 'q15', level: 3,
      prompt: 'A die is rolled $120$ times and a six appears $30$ times. Which statement is the best conclusion?',
      answer: {type: 'mcq', choices: ['A fair die would give about $20$ sixes, so the die may be biased towards six', 'The die is certainly fair, because sixes can occur', 'The relative frequency of six is $4$, so the die is biased', 'A fair die would give exactly $20$ sixes, so the die is biased'], correct: 0,
        why: {1: 'Sixes can occur on a fair die, but $30$ is well above the expected $20$ to make you suspicious.',
          2: 'The relative frequency is $\\dfrac{30}{120} = 0.25$, not $4$. It is trials over successes that gives $4$.',
          3: 'Expected frequency is an average, so a fair die would not give exactly $20$ each time.'}},
      hint: 'Compare the number of sixes with $\\dfrac{1}{6}$ of $120$.',
      solution: ['Expected sixes for a fair die $= \\dfrac{1}{6} \\times 120 = 20$.', 'The observed $30$ is much higher, so the die may be biased (a larger experiment would help).']},
    {id: 'q16', level: 3,
      prompt: 'A coin is flipped $40$ times and lands on heads $18$ times. It is then flipped $60$ more times and lands on heads $27$ times. Use all the results to estimate the number of heads in $500$ flips.',
      answer: {type: 'number', value: 225},
      hint: 'Combine the two batches before finding the relative frequency.',
      solution: ['Heads: $18 + 27 = 45$. Flips: $40 + 60 = 100$.', '$P(\\text{heads}) \\approx \\dfrac{45}{100} = 0.45$', '$0.45 \\times 500 = 225$']}
  ].map(q => ({calc: false, ...q})),
  generators: [
    {
      // Relative frequency from counts, decimal or fraction accepted
      id: 'g-rf', level: 1,
      make(r) {
        const t = r.pick([20, 25, 40, 50, 80, 100, 200]);
        const s = r.int(2, t - 2);
        const [what, event, noun] = r.pick(THINGS);
        return {
          level: 1, calc: false,
          prompt: `${what[0].toUpperCase()}${what.slice(1)} is used in an experiment. In $${t}$ ${noun} it ${event} $${s}$ times. Find the relative frequency, as a fraction or a decimal.`.replace('It ', 'it '),
          answer: {type: 'number', value: s / t, exact: frac(s, t)},
          hint: 'Divide the number of times the event happened by the total number of trials.',
          solution: [`Relative frequency $= \\dfrac{${s}}{${t}}$`, `$= ${dfrac(s, t)} = ${dec(s / t)}$`]
        };
      }
    },
    {
      // Expected frequency from a given probability
      id: 'g-exp', level: 1,
      make(r) {
        const p = r.int(1, 19) / 20, n = r.pick([40, 60, 100, 200, 300, 500]);
        const ctx = r.pick([
          [`The probability that a spinner lands on red is $${dec(p)}$. It is spun $${n}$ times. How many times would you expect it to land on red?`, 'times'],
          [`The probability that a bus is late is $${dec(p)}$. How many late buses would you expect in $${n}$ journeys?`, 'late buses'],
          [`The probability that a seed grows is $${dec(p)}$. How many seeds would you expect to grow out of $${n}$ planted?`, 'seeds'],
          [`The probability of a faulty phone case is $${dec(p)}$. How many faulty cases would you expect in a batch of $${n}$?`, 'faulty cases']
        ]);
        const e = Math.round(p * n * 1e6) / 1e6;
        return {
          level: 1, calc: false,
          prompt: ctx[0],
          answer: {type: 'number', value: e},
          hint: 'Multiply the probability by the number of trials.',
          solution: [`Expected frequency $= ${dec(p)} \\times ${n}$`, `$= ${dec(e)}$ ${ctx[1]}`]
        };
      }
    },
    {
      // Estimate a population count from a sample
      id: 'g-estimate', level: 2,
      make(r) {
        const t = r.pick([20, 25, 40, 50, 80, 100, 200]);
        const s = r.int(2, t - 2);
        const g = gcd(s, t), den = t / g;
        const N = den * r.pick([10, 20, 50, 100].filter(k => den * k >= 100 && den * k <= 3000).concat([den * 10 >= 100 ? 10 : 100]));
        const ctx = r.pick([
          [`In a random sample of $${t}$ students, $${s}$ cycle to school. The school has $${N}$ students. Estimate how many of them cycle to school.`, 'students'],
          [`A random sample of $${t}$ light bulbs from a factory contains $${s}$ faulty bulbs. Estimate the number of faulty bulbs in a delivery of $${N}$.`, 'bulbs'],
          [`A town council asks $${t}$ residents chosen at random and $${s}$ say they use the library. The town has $${N}$ residents. Estimate how many use the library.`, 'residents'],
          [`In a random sample of $${t}$ apples, $${s}$ are bruised. A farm picks $${N}$ apples. Estimate how many are bruised.`, 'apples']
        ]);
        const e = s / t * N;
        return {
          level: 2, calc: false,
          prompt: ctx[0],
          answer: {type: 'number', value: Math.round(e)},
          hint: 'Find the relative frequency from the sample, then multiply by the whole population.',
          solution: [`Relative frequency $= \\dfrac{${s}}{${t}} = ${dec(s / t)}$`, `$${dec(s / t)} \\times ${N} = ${dec(e)}$ ${ctx[1]}`]
        };
      }
    },
    {
      // Two batches combined into one relative frequency
      id: 'g-combine', level: 2,
      make(r) {
        const T = r.pick([50, 100, 200]);
        const a = r.int(2, 4) * T / 10, b = T - a;
        const s1 = r.int(2, Math.floor(a / 2)), s2 = r.int(2, Math.floor(b / 2));
        const s = s1 + s2;
        const what = r.pick(['a spinner lands on red', 'a drawing pin lands point up', 'a coin lands on tails', 'a spinner lands on blue']);
        return {
          level: 2, calc: false,
          prompt: `In an experiment, ${what} $${s1}$ times in $${a}$ trials, and then $${s2}$ times in a further $${b}$ trials. Find the relative frequency using all the trials, as a fraction or a decimal.`,
          answer: {type: 'number', value: s / T, exact: frac(s, T)},
          hint: 'Add the successes and add the trials, then divide.',
          solution: [`Successes: $${s1} + ${s2} = ${s}$. Trials: $${a} + ${b} = ${T}$.`, `$\\dfrac{${s}}{${T}} = ${dec(s / T)}$`]
        };
      }
    },
    {
      // Third colour of a spinner: probabilities must add to 1
      id: 'g-third', level: 3,
      make(r) {
        const k1 = r.int(2, 8), k2 = r.int(2, 8), n = r.pick([100, 200, 300, 400, 500]);
        const p1 = k1 / 20, p2 = k2 / 20, p3 = 1 - p1 - p2;
        const [c1, c2, c3] = r.pick([['red', 'blue', 'green'], ['yellow', 'white', 'black'], ['A', 'B', 'C']]);
        const e = p3 * n;
        return {
          level: 3, calc: false,
          prompt: `A spinner has three sections: ${c1}, ${c2} and ${c3}. The probability of ${c1} is $${dec(p1)}$ and the probability of ${c2} is $${dec(p2)}$. The spinner is spun $${n}$ times. How many times would you expect it to land on ${c3}?`,
          answer: {type: 'number', value: Math.round(e * 1e6) / 1e6},
          hint: 'The probabilities add up to 1, so find the probability of the third section first.',
          solution: [`$P(\\text{${c3}}) = 1 - ${dec(p1)} - ${dec(p2)} = ${dec(p3)}$`, `$${dec(p3)} \\times ${n} = ${dec(e)}$`]
        };
      }
    },
    {
      // Sample to population, then the complement
      id: 'g-complement', level: 3,
      make(r) {
        const t = r.pick([50, 100, 200, 250]);
        const s = r.int(2, Math.floor(t / 4));
        const g = gcd(s, t), den = t / g;
        const N = den * r.pick([20, 40, 50, 100, 200].filter(k => den * k >= 500 && den * k <= 20000).concat([100000 / den >= 1 ? Math.ceil(1000 / den) : 1]));
        const e = s / t * N;
        const item = r.pick(['bulbs', 'tiles', 'phone cases', 'batteries']);
        return {
          level: 3, calc: false,
          prompt: `A random sample of $${t}$ ${item} is tested and $${s}$ are faulty. A factory makes $${N}$ of these ${item}. Estimate how many are **not** faulty.`,
          answer: {type: 'number', value: Math.round(N - e)},
          hint: 'First estimate the number that are faulty, then subtract from the total.',
          solution: [`$P(\\text{faulty}) \\approx \\dfrac{${s}}{${t}} = ${dec(s / t)}$`, `Faulty: $${dec(s / t)} \\times ${N} = ${dec(e)}$`, `Not faulty: $${N} - ${dec(e)} = ${dec(N - e)}$`]
        };
      }
    }
  ],
  video: {
    scenes: [
      {
        chapter: 'Is it fair?',
        layout: 'split',
        figure: {view: [-1.5, 1.5, -1.5, 1.5], equal: true},
        beats: [
          {say: 'Here is a spinner with five sections, one of them red. Is it fair? You cannot tell by looking. You have to test it.',
            do: [{title: 'Testing a spinner'}, {text: 'Is this spinner fair? Test it.'},
              {draw: [{poly: sector(90, 162), color: 'pink', fill: true},
                {circle: [[0, 0], 1.2], color: 'white'},
                {seg: [[0, 0], [0, 1.2]], color: 'white'}, {seg: [[0, 0], [-1.141, 0.371]], color: 'white'}, {seg: [[0, 0], [-0.705, -0.971]], color: 'white'},
                {seg: [[0, 0], [0.705, -0.971]], color: 'white'}, {seg: [[0, 0], [1.141, 0.371]], color: 'white'}]}]},
          {say: 'Spin it thirty times. Red comes up twelve times.',
            do: [{text: 'Spins: $30$ and red: $12$', tone: 'accent'}]},
          {say: 'The fraction of trials where red happened is called the relative frequency.',
            do: [{math: '\\text{relative frequency} = \\dfrac{\\text{times it happens}}{\\text{number of trials}}', id: 'rf'}]},
          {say: 'Twelve out of thirty. Divide top and bottom by six, and that is two fifths, or zero point four.',
            do: [{math: '\\dfrac{12}{30} = \\dfrac{2}{5} = 0.4', id: 'ans'}, {box: 'ans'}]},
          {say: 'If it were fair, one in five would be red, which is zero point two. So is zero point four a worry? Thirty spins is not many.',
            do: [{math: '\\text{fair: } \\dfrac{1}{5} = 0.2', id: 'fair'}]}
        ]
      },
      {
        chapter: 'More trials, steadier answer',
        layout: 'split',
        figure: {view: [0, 7, -0.04, 0.62], axes: true, grid: true, ticks: [0, 0.1], equal: false, axisLabels: ['\\text{number of spins (not to scale)}', '\\text{relative frequency}']},
        beats: [
          {say: 'Let us keep spinning and plot the relative frequency as we go. After ten spins it is zero point five.',
            do: [{title: 'The estimate settles'}, {draw: [{point: [1, 0.5], id: 'p1', color: 'yellow'}, {label: [1, 0], text: '$10$', anchor: 's'}]}]},
          {say: 'After twenty spins, zero point three five. After fifty, zero point three four.',
            do: [{draw: [{point: [2, 0.35], id: 'p2', color: 'yellow'}, {label: [2, 0], text: '$20$', anchor: 's'}, {point: [3, 0.34], id: 'p3', color: 'yellow'}, {label: [3, 0], text: '$50$', anchor: 's'}]}]},
          {say: 'After a hundred, two hundred and five hundred spins, it hardly moves: about zero point three.',
            do: [{draw: [{point: [4, 0.31], id: 'p4', color: 'yellow'}, {label: [4, 0], text: '$100$', anchor: 's'}, {point: [5, 0.305], id: 'p5', color: 'yellow'}, {label: [5, 0], text: '$200$', anchor: 's'}, {point: [6, 0.298], id: 'p6', color: 'yellow'}, {label: [6, 0], text: '$500$', anchor: 's'}]}]},
          {say: 'The points wobble at first, then settle near zero point three. So this spinner is biased towards red: not the fair one in five.',
            do: [{draw: {fn: '0.3', id: 'true', color: 'green', dashed: true}}, {text: 'Settles near $0.3$'}]},
          {say: 'That is the key idea. The more trials, the better the estimate of the probability.',
            do: [{text: 'More trials = a better estimate', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Expected frequency',
        layout: 'figure',
        figure: {view: [-0.6, 10.6, -0.4, 2.6], equal: true},
        beats: [
          {say: 'Now trust that the probability of red is zero point three. Picture ten spins as ten boxes. On average, three of them are red.',
            do: [{title: 'Predicting the future'},
              {draw: [{rect: [[0, 0.2], 1, 1.4], color: 'white'}, {rect: [[1, 0.2], 1, 1.4], color: 'white'}, {rect: [[2, 0.2], 1, 1.4], color: 'white'}, {rect: [[3, 0.2], 1, 1.4], color: 'white'}, {rect: [[4, 0.2], 1, 1.4], color: 'white'}, {rect: [[5, 0.2], 1, 1.4], color: 'white'}, {rect: [[6, 0.2], 1, 1.4], color: 'white'}, {rect: [[7, 0.2], 1, 1.4], color: 'white'}, {rect: [[8, 0.2], 1, 1.4], color: 'white'}, {rect: [[9, 0.2], 1, 1.4], color: 'white'}]},
              {draw: [{rect: [[0, 0.2], 1, 1.4], color: 'pink', fill: true}, {rect: [[1, 0.2], 1, 1.4], color: 'pink', fill: true}, {rect: [[2, 0.2], 1, 1.4], color: 'pink', fill: true}]}]},
          {say: 'Three hundred spins is thirty groups of ten. Thirty groups, with three reds in each.',
            do: [{math: '300 \\div 10 = 30 \\text{ groups}', id: 'grp'}]},
          {say: 'So we expect thirty times three, which is ninety reds. That is zero point three times three hundred.',
            do: [{math: '0.3 \\times 300 = 90', id: 'e90'}, {box: 'e90'}]},
          {say: 'The rule: expected frequency is the probability times the number of trials.',
            do: [{math: '\\text{expected} = \\text{probability} \\times \\text{trials}', id: 'rule'}, {box: 'rule'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'Example. A spinner lands on purple twenty seven times in ninety spins. Estimate the purples in three hundred spins.',
            do: [{title: 'Estimating a count'}, {text: '$27$ purples in $90$ spins. Estimate for $300$ spins.'}]},
          {say: 'Step one, use the experiment to estimate the probability. Twenty seven over ninety is zero point three.',
            do: [{math: '\\dfrac{27}{90} = 0.3', id: 'a'}]},
          {say: 'Step two, multiply by the new number of spins. Zero point three times three hundred is ninety.',
            do: [{math: '0.3 \\times 300 = 90', id: 'b'}, {box: 'b'}]},
          {say: 'Your turn. A bus was late on eighteen of seventy two days. Estimate the late days in one hundred and eighty days.',
            do: [{clear: 'board'}, {text: 'Late: $18$ of $72$ days. Estimate for $180$ days.'}, {try: 'Estimate the number of late days in $180$ days.', seconds: 12}]},
          {say: 'Eighteen over seventy two is a quarter. A quarter of a hundred and eighty is forty five days.',
            do: [{answer: '$\\dfrac{18}{72} = 0.25$ and $0.25 \\times 180 = 45$'}]}
        ]
      },
      {
        chapter: 'Expected is not exact',
        layout: 'split',
        figure: {view: [-0.3, 2.3, 0, 105], axes: true, grid: true, ticks: [0, 20]},
        beats: [
          {say: 'Expected does not mean certain. We expected ninety reds in three hundred spins.',
            do: [{title: 'Only an average'}, {draw: [{seg: [[0, 90], [2, 90]], id: 'ln', color: 'green', dashed: true}, {label: [1, 90], text: 'expected $90$', anchor: 'n', id: 'lnl'}]}]},
          {say: 'Spin them for real and you might get eighty four. Close to ninety, but not equal.',
            do: [{fade: 'ln'}, {fade: 'lnl'}, {draw: {bars: {values: [90, 84], labels: ['Expected', 'Actual'], showValues: true}, id: 'bars', color: 'blue'}}, {text: 'Expected: $90$. Actual: $84$.'}]},
          {say: 'Chance always wobbles a little. Expected frequency is an average over many repeats.',
            do: [{text: 'Expected = about, not exactly', tone: 'accent'}]},
          {say: 'A fair spinner gives every outcome the same chance. A biased one favours some.',
            do: [{text: '**Fair:** equal chances. **Biased:** some outcomes favoured.'}]},
          {say: 'A random sample gives everyone in the population the same chance of being chosen.',
            do: [{text: '**Random:** everyone has the same chance of being picked.'}]}
        ]
      },
      {
        chapter: 'Exam style',
        layout: 'board',
        beats: [
          {say: 'Exam style. A factory tests a random sample of a hundred and fifty bulbs. Six are faulty. It makes eight thousand bulbs. Estimate how many are not faulty.',
            do: [{title: 'Sample to population'}, {text: '$6$ faulty in a random sample of $150$. The factory makes $8000$ bulbs. How many are **not** faulty?'}]},
          {say: 'First, the relative frequency of faulty bulbs: six over a hundred and fifty, which is zero point oh four.',
            do: [{math: '\\dfrac{6}{150} = 0.04', id: 'c'}]},
          {say: 'Expected faulty bulbs: zero point oh four times eight thousand, which is three hundred and twenty.',
            do: [{math: '0.04 \\times 8000 = 320 \\text{ faulty}', id: 'd'}]},
          {say: 'But the question asks for bulbs that are not faulty. Subtract from eight thousand.',
            do: [{math: '8000 - 320 = 7680', id: 'e'}, {box: 'e'}]},
          {say: 'Always reread the question, so you answer the one that was asked.',
            do: [{text: 'Reread the question: faulty or **not** faulty?', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Mistake one: dividing the wrong way round. Thirty over twelve gives two point five, but a probability is never bigger than one.',
            do: [{title: 'Watch out'}, {math: '\\dfrac{30}{12} = 2.5', id: 'w1', note: 'a probability cannot exceed $1$'}, {strike: 'w1'}]},
          {say: 'Trials go on the bottom: twelve over thirty.',
            do: [{clear: 'board'}, {math: '\\dfrac{12}{30} = 0.4', id: 'r1'}, {box: 'r1'}]},
          {say: 'Mistake two: averaging two batches. Fourteen of fifty and twenty two of seventy have different sizes.',
            do: [{clear: 'board'}, {math: '\\dfrac{0.28 + 0.31}{2}', id: 'w2', note: 'batches are different sizes'}, {strike: 'w2'}]},
          {say: 'Add the successes, add the trials: thirty six over a hundred and twenty is zero point three.',
            do: [{clear: 'board'}, {math: '\\dfrac{14 + 22}{50 + 70} = \\dfrac{36}{120} = 0.3', id: 'r2'}, {box: 'r2'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Relative frequency is the number of successes divided by the number of trials.',
            do: [{clear: 'board'}, {title: 'Recap'}, {math: '\\dfrac{\\text{successes}}{\\text{trials}}', id: 'k1'}]},
          {say: 'The more trials, the better it estimates the probability.',
            do: [{text: 'More trials, a better estimate.'}]},
          {say: 'Expected frequency is probability times the number of trials.',
            do: [{math: '\\text{expected} = p \\times n', id: 'k2'}, {box: 'k2'}]},
          {say: 'And it is an estimate, not a promise. Now try some for yourself.',
            do: [{text: 'An estimate, not a promise.', tone: 'accent'}]}
        ]
      }
    ]
  }
};
