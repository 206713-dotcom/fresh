// Discrete random variables, the binomial and geometric distributions (9709 Paper 5, section 5.4): probability
// distribution tables, E(X) and Var(X), B(n, p) with its mean and variance, Geo(p) with its mean. Counting
// (nCr) is assumed from al-s1-counting; the normal distribution (5.5) is a separate topic.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** n choose r as a number. */
const C = (n, r) => { let v = 1; for (let i = 1; i <= r; i++) v = v * (n - r + i) / i; return Math.round(v); };
/** P(X = r) for B(n, p). */
const binom = (n, p, r) => C(n, r) * p ** r * (1 - p) ** (n - r);
/** A value to 3 s.f. as text (keeps trailing zeros). */
const s3 = x => Number(x.toPrecision(3)).toPrecision(3);
/** True when 3 s.f. rounding actually changes the value, so the question really tests rounding. */
const needsRound = x => roundTo(x, 9) !== roundTo(Number(x.toPrecision(3)), 9);
/** base^e without a power of 1. */
const pw = (b, e) => (e === 1 ? b : `${b}^{${e}}`);
/** A distribution table in display TeX; entries of ps may be strings (e.g. 'k'). */
const table = (xs, ps) => `\\begin{array}{c|${'c'.repeat(xs.length)}} x & ${xs.map(tex.num).join(' & ')} \\\\ \\hline P(X = x) & ${ps.map(p => (typeof p === 'string' ? p : tex.num(p))).join(' & ')} \\end{array}`;
/** Bar chart figure for a practice card. */
const bars = (values, labels, top, step) => ({view: [-0.3, values.length + 0.3, 0, top], axes: true, grid: true, ticks: [0, step], items: [{bars: {values, labels, showValues: true}, color: 'blue'}]});

export default {
  id: 'al-s1-discrete',
  title: 'Discrete random variables and the binomial distribution',
  unit: 'al-stat1',
  tier: 'stat1',
  requires: ['al-s1-counting'],
  syllabus: {'9709': ['5.4']},
  summary: 'Find expectation and variance from a table, and use the binomial and geometric distributions as probability models.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Insurers, quality inspectors and game designers all ask the same question: if something is left to chance, what should we expect, and how much will it vary? A probability distribution answers both.',
    sections: [
      {
        title: 'Probability distributions',
        body: [
          'A **discrete random variable** $X$ is a quantity decided by chance that takes separate values, such as the number of faulty bulbs in a box ($0, 1, 2, 3$). Its **probability distribution** lists each value $x$ with its probability $P(X = x)$.',
          'Every outcome is listed, so the probabilities must add up to $1$. This is the usual way to find a missing probability: write $\\sum P(X = x) = 1$ and solve.',
          'A probability is never negative and never more than $1$. If your missing value comes out as $-0.1$ or $1.3$, something has gone wrong earlier.'
        ],
        formula: '\\sum P(X = x) = 1',
        tip: 'Add up the probabilities you are given first, then take the total away from $1$. Do it before anything else in the question.'
      },
      {
        title: 'Expectation and variance',
        body: [
          'The **expectation** $E(X)$ is the long-run average: if you could repeat the experiment thousands of times, this is the mean result. Multiply each value by its probability and add. It does not have to be a possible value of $X$: the mean number of children per family can be $1.8$.',
          'The **variance** measures spread. Find the average of $x^2$ first, then subtract the square of the mean. The subtraction matters: $E(X^2)$ alone is not a measure of spread, it grows even if the results all sit on one value.',
          'The standard deviation is $\\sqrt{\\operatorname{Var}(X)}$, in the same units as $X$. Variance can never be negative: if you get a negative answer, you have forgotten to square something.'
        ],
        formula: 'E(X) = \\sum x\\,P(X = x), \\quad \\operatorname{Var}(X) = \\sum x^2 P(X = x) - \\{E(X)\\}^2',
        tip: 'Work in three separate lines: $E(X)$, then $E(X^2)$, then $E(X^2) - \\{E(X)\\}^2$. Mixing them up is the most common way to lose marks.'
      },
      {
        title: 'The binomial distribution',
        body: [
          'Suppose you repeat a trial $n$ times and count the successes. If (1) $n$ is fixed, (2) each trial has only success or failure, (3) the probability of success is the same $p$ every time and (4) the trials are independent, then $X \\sim \\text{B}(n, p)$.',
          'To get exactly $r$ successes you need $r$ successes (probability $p^r$), $n - r$ failures (probability $(1 - p)^{n-r}$), and a choice of which trials are the successes: $\\binom{n}{r}$ ways. Forget the $\\binom{n}{r}$ and you have only counted one particular order.',
          'You do not need a table to find the mean and variance: $E(X) = np$ and $\\operatorname{Var}(X) = np(1 - p)$. For "at least one", use the complement: $P(X \\ge 1) = 1 - P(X = 0)$.'
        ],
        formula: 'P(X = r) = \\binom{n}{r} p^r (1 - p)^{n-r}, \\quad E(X) = np, \\quad \\operatorname{Var}(X) = np(1 - p)',
        tip: 'Before using B(n, p), check the four conditions. Drawing cards without replacement breaks independence, so that is not binomial.'
      },
      {
        title: 'The geometric distribution',
        body: [
          'Now the number of trials is not fixed: you keep going until the **first success**. Let $X$ be the trial on which it happens, so $X \\sim \\text{Geo}(p)$ and $X = 1, 2, 3, \\ldots$',
          'The first success on trial $r$ means $r - 1$ failures and then a success, so $P(X = r) = (1 - p)^{r-1} p$. There is no $\\binom{n}{r}$ because the order is forced: the success comes last.',
          'The expected number of trials is $\\dfrac{1}{p}$. If a success has probability $\\tfrac{1}{6}$, you wait $6$ trials on average.'
        ],
        formula: 'P(X = r) = (1 - p)^{r-1} p, \\quad E(X) = \\dfrac{1}{p}',
        tip: 'Ask yourself: is the number of trials fixed (binomial), or do we stop at the first success (geometric)?'
      }
    ],
    keyFacts: [
      {label: 'Probabilities add to 1', tex: '\\sum P(X = x) = 1'},
      {label: 'Expectation', tex: 'E(X) = \\sum x\\,P(X = x)'},
      {label: 'Variance', tex: '\\operatorname{Var}(X) = \\sum x^2 P(X = x) - \\{E(X)\\}^2'},
      {label: 'Binomial probability, X ~ B(n, p)', tex: 'P(X = r) = \\binom{n}{r} p^r (1 - p)^{n-r}'},
      {label: 'Binomial mean and variance', tex: 'E(X) = np, \\quad \\operatorname{Var}(X) = np(1 - p)'},
      {label: 'Geometric, X ~ Geo(p)', tex: 'P(X = r) = (1 - p)^{r-1} p, \\quad E(X) = \\dfrac{1}{p}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Missing probability, mean and variance',
      level: 1,
      question: 'The discrete random variable $X$ has this distribution. $$\\begin{array}{c|cccc} x & 0 & 1 & 2 & 3 \\\\ \\hline P(X = x) & 0.2 & 0.3 & k & 0.1 \\end{array}$$ Find $k$, $E(X)$ and $\\operatorname{Var}(X)$.',
      steps: [
        {text: 'The probabilities of all the possible values must add up to $1$, so we can find $k$.', tex: '0.2 + 0.3 + k + 0.1 = 1 \\;\\Rightarrow\\; k = 0.4'},
        {text: 'For the expectation, multiply each value by its probability and add.', tex: 'E(X) = 0(0.2) + 1(0.3) + 2(0.4) + 3(0.1) = 1.4'},
        {text: 'For the variance we need the average of $x^2$ as well: square each value, then multiply by its probability.', tex: 'E(X^2) = 0 + 1(0.3) + 4(0.4) + 9(0.1) = 2.8'},
        {text: 'Now subtract the square of the mean. This turns the average square into a measure of spread about the mean.', tex: '\\operatorname{Var}(X) = 2.8 - 1.4^2 = 2.8 - 1.96 = 0.84'},
        {text: 'Sense check: all the values lie between $0$ and $3$ and the mean is $1.4$, so a variance below $1$ is sensible.'}
      ],
      answer: '$k = 0.4$, $E(X) = 1.4$, $\\operatorname{Var}(X) = 0.84$'
    },
    {
      title: 'A binomial probability',
      level: 2,
      question: 'One packet in five contains a prize. Jo buys $6$ packets. Find the probability that exactly $2$ contain a prize, and state the mean and variance of the number of prizes.',
      steps: [
        {text: 'Name the variable and check the conditions: $6$ fixed trials, prize or no prize, the same chance each time, independent packets.', tex: 'X \\sim \\text{B}(6,\\, 0.2)'},
        {text: 'Exactly $2$ prizes: choose which $2$ of the $6$ packets win, then multiply by the chance of $2$ wins and $4$ losses.', tex: 'P(X = 2) = \\binom{6}{2}(0.2)^2(0.8)^4'},
        {text: 'Work out each part on its own line so no factor is lost.', tex: '= 15 \\times 0.04 \\times 0.4096 = 0.24576 = 0.246 \\text{ (3 s.f.)}'},
        {text: 'For the mean and variance, use the binomial formulae directly: no table is needed.', tex: 'E(X) = np = 6 \\times 0.2 = 1.2, \\quad \\operatorname{Var}(X) = 6 \\times 0.2 \\times 0.8 = 0.96'}
      ],
      answer: '$P(X = 2) = 0.246$, mean $1.2$, variance $0.96$'
    },
    {
      title: 'At least, with a complement',
      level: 3,
      question: 'A gardener sows $8$ seeds. Each germinates independently with probability $0.9$. Find the probability that at least $7$ germinate. Find also the expected number that germinate and the variance.',
      steps: [
        {text: 'Let $X$ be the number that germinate. The conditions for a binomial model are met.', tex: 'X \\sim \\text{B}(8,\\, 0.9)'},
        {text: '"At least $7$" means $7$ or $8$. These cannot both happen, so add the two probabilities.', tex: 'P(X \\ge 7) = P(X = 7) + P(X = 8)'},
        {text: 'Seven successes and one failure can happen in $8$ ways; eight successes in only one way.', tex: 'P(X = 7) = \\binom{8}{7}(0.9)^7(0.1) = 8 \\times 0.4782969 \\times 0.1 = 0.38264'},
        {text: 'Eight successes: no failures and only one order.', tex: 'P(X = 8) = (0.9)^8 = 0.43047'},
        {text: 'Add them and round only at the end.', tex: 'P(X \\ge 7) = 0.38264 + 0.43047 = 0.813 \\text{ (3 s.f.)}'},
        {text: 'Mean and variance from the formulae.', tex: 'E(X) = 8 \\times 0.9 = 7.2, \\quad \\operatorname{Var}(X) = 8 \\times 0.9 \\times 0.1 = 0.72'}
      ],
      answer: '$P(X \\ge 7) = 0.813$, $E(X) = 7.2$, $\\operatorname{Var}(X) = 0.72$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$\\operatorname{Var}(X) = \\sum x^2 P(X = x) = 2.8$',
      right: '$\\operatorname{Var}(X) = 2.8 - 1.4^2 = 0.84$',
      why: '$\\sum x^2 P(X = x)$ is only $E(X^2)$. Variance is spread about the mean, so subtract $\\{E(X)\\}^2$. Test it: if every value were $5$ with probability $1$, there is no spread, but $E(X^2) = 25$.'
    },
    {
      wrong: '$P(X = 2) = (0.2)^2(0.8)^4 = 0.0164$',
      right: '$P(X = 2) = \\binom{6}{2}(0.2)^2(0.8)^4 = 0.246$',
      why: '$(0.2)^2(0.8)^4$ is the chance of one particular order, such as win, win, lose, lose, lose, lose. The two wins can sit in $\\binom{6}{2} = 15$ different places.'
    },
    {
      wrong: 'Cards are dealt without replacement, so $X \\sim \\text{B}(5, \\tfrac{1}{2})$ for the number of red cards.',
      right: 'Binomial needs independent trials with constant $p$. Without replacement, $p$ changes after each card, so B(n, p) is not suitable.',
      why: 'After a red card is removed the next card is slightly less likely to be red. The trials depend on each other, so the binomial formula would give the wrong probabilities.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'The discrete random variable $X$ has the distribution below. Find $k$. $$\\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\\\ \\hline P(X = x) & 0.1 & 0.3 & k & 0.2 \\end{array}$$',
      answer: {type: 'number', value: 0.4},
      hint: 'The probabilities of every possible value of $X$ must add up to $1$.',
      solution: ['$0.1 + 0.3 + k + 0.2 = 1$', '$0.6 + k = 1$, so $k = 0.4$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'The discrete random variable $X$ has $P(X = 0) = 0.1$, $P(X = 1) = 0.4$, $P(X = 2) = 0.3$ and $P(X = 3) = 0.2$, shown in the chart. Find $E(X)$.',
      figure: bars([0.1, 0.4, 0.3, 0.2], ['0', '1', '2', '3'], 0.5, 0.1),
      answer: {type: 'number', value: 1.6},
      hint: 'Multiply each value of $X$ by its probability, then add the four products.',
      solution: ['$E(X) = 0(0.1) + 1(0.4) + 2(0.3) + 3(0.2)$', '$= 0 + 0.4 + 0.6 + 0.6 = 1.6$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'Which of these is best modelled by a binomial distribution?',
      answer: {type: 'mcq', choices: [
        'The number of heads when a fair coin is tossed $10$ times',
        'The number of red cards when $5$ cards are dealt from a pack without replacement',
        'The number of throws of a die needed to get the first six',
        'The heights of $10$ students chosen at random'], correct: 0,
        why: {1: 'Without replacement the probability of red changes after each card, so the trials are not independent.',
          2: 'The number of trials is not fixed: you stop at the first six. That is a geometric situation.',
          3: 'A height is not a count of successes in a fixed number of trials.'}},
      hint: 'Check the four conditions: fixed $n$, success or failure, constant $p$, independent trials.',
      solution: ['Ten tosses is a fixed number of trials.', 'Each is heads or tails, with $p = 0.5$ every time, independently.', 'So $X \\sim \\text{B}(10, 0.5)$.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'The random variable $X \\sim \\text{B}(20, 0.3)$. Find the mean of $X$.',
      answer: {type: 'number', value: 6},
      hint: 'For a binomial distribution, the mean is the number of trials times the probability of success.',
      solution: ['$E(X) = np = 20 \\times 0.3 = 6$']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'A fair coin is tossed $3$ times. Find the probability of exactly $2$ heads.',
      answer: {type: 'number', value: 0.375, exact: '3/8'},
      hint: 'There are three ways to choose which two tosses are heads, and each has probability $(\\tfrac12)^3$.',
      solution: ['$X \\sim \\text{B}(3, 0.5)$', '$P(X = 2) = \\binom{3}{2}(0.5)^2(0.5)^1 = 3 \\times 0.125$', '$= 0.375$']},
    {id: 'q6', level: 2, calc: false,
      prompt: 'The random variable $X$ takes the values $1, 2, 3$ with probabilities $0.2, 0.5, 0.3$. Find $\\operatorname{Var}(X)$.',
      answer: {type: 'number', value: 0.49},
      hint: 'Find $E(X)$ and $E(X^2)$ separately, then use $E(X^2) - \\{E(X)\\}^2$.',
      solution: ['$E(X) = 0.2 + 1.0 + 0.9 = 2.1$', '$E(X^2) = 1(0.2) + 4(0.5) + 9(0.3) = 0.2 + 2 + 2.7 = 4.9$', '$\\operatorname{Var}(X) = 4.9 - 2.1^2 = 4.9 - 4.41 = 0.49$']},
    {id: 'q7', level: 2, calc: true,
      prompt: 'The random variable $X \\sim \\text{B}(6, 0.4)$. Find $P(X = 2)$, giving your answer correct to 3 significant figures.',
      answer: {type: 'number', value: 0.31104, sf: 3},
      hint: 'Use $\\binom{n}{r} p^r (1-p)^{n-r}$ with $n = 6$, $r = 2$ and $p = 0.4$. Do not leave out the $\\binom{6}{2}$.',
      solution: ['$P(X = 2) = \\binom{6}{2}(0.4)^2(0.6)^4$', '$= 15 \\times 0.16 \\times 0.1296 = 0.31104$', '$= 0.311$ (3 s.f.)']},
    {id: 'q8', level: 2, calc: true,
      prompt: 'The random variable $X \\sim \\text{B}(5, 0.2)$. Find $P(X \\le 1)$, correct to 3 significant figures.',
      answer: {type: 'number', value: 0.73728, sf: 3},
      hint: '$X \\le 1$ means $X = 0$ or $X = 1$. Find both probabilities and add them.',
      solution: ['$P(X = 0) = (0.8)^5 = 0.32768$', '$P(X = 1) = 5(0.2)(0.8)^4 = 0.4096$', '$P(X \\le 1) = 0.32768 + 0.4096 = 0.73728 = 0.737$ (3 s.f.)']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'The random variable $X$ takes the values $0, 1, 2$ with probabilities $0.5, 0.3, 0.2$. Which is $\\operatorname{Var}(X)$?',
      answer: {type: 'mcq', choices: ['$0.61$', '$1.1$', '$0.49$', '$0.4$'], correct: 0,
        why: {1: '$1.1$ is only $E(X^2)$: you forgot to subtract $\\{E(X)\\}^2$.',
          2: '$0.49$ is $\\{E(X)\\}^2 = 0.7^2$ by itself. It is subtracted from $E(X^2)$, not the answer.',
          3: 'You subtracted $E(X) = 0.7$ rather than its square: $1.1 - 0.7 = 0.4$.'}},
      hint: 'First $E(X)$, then $E(X^2)$, then subtract the square of the mean.',
      solution: ['$E(X) = 0 + 0.3 + 0.4 = 0.7$', '$E(X^2) = 0 + 0.3 + 4(0.2) = 1.1$', '$\\operatorname{Var}(X) = 1.1 - 0.7^2 = 1.1 - 0.49 = 0.61$']},
    {id: 'q10', level: 2, calc: true,
      prompt: 'The random variable $X \\sim \\text{Geo}(0.25)$. Find $P(X = 3)$, correct to 3 significant figures.',
      answer: {type: 'number', value: 0.140625, sf: 3},
      hint: 'The first success is on trial $3$: two failures, then a success.',
      solution: ['$P(X = 3) = (0.75)^2 (0.25)$', '$= 0.5625 \\times 0.25 = 0.140625$', '$= 0.141$ (3 s.f.)']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'Each attempt at a computer game has probability $0.2$ of being successful, independently. $X$ is the number of attempts up to and including the first success, so $X \\sim \\text{Geo}(0.2)$. Find $E(X)$.',
      answer: {type: 'number', value: 5},
      hint: 'For a geometric distribution the mean is one divided by $p$.',
      solution: ['$E(X) = \\dfrac{1}{p} = \\dfrac{1}{0.2} = 5$']},
    {id: 'q12', level: 3, calc: false,
      prompt: 'The random variable $X$ takes the values $1, 2, 3, 4$ and $P(X = x) = kx$. Find $\\operatorname{Var}(X)$.',
      answer: {type: 'number', value: 1},
      hint: 'First use $\\sum P(X = x) = 1$ to find $k$, then find $E(X)$ and $E(X^2)$.',
      solution: ['$k + 2k + 3k + 4k = 1$, so $k = 0.1$ and the probabilities are $0.1, 0.2, 0.3, 0.4$', '$E(X) = 0.1 + 0.4 + 0.9 + 1.6 = 3$', '$E(X^2) = 0.1 + 0.8 + 2.7 + 6.4 = 10$', '$\\operatorname{Var}(X) = 10 - 3^2 = 1$']},
    {id: 'q13', level: 3, calc: true,
      prompt: '$10\\%$ of the bulbs made by a machine are faulty. A box contains $12$ bulbs, chosen independently. Find the probability that the box contains at least one faulty bulb. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: 1 - 0.9 ** 12, sf: 3},
      hint: 'Finding $P(X \\ge 1)$ directly needs twelve terms. Use the opposite event instead.',
      solution: ['$X \\sim \\text{B}(12, 0.1)$', '$P(X \\ge 1) = 1 - P(X = 0) = 1 - (0.9)^{12}$', '$= 1 - 0.28243 = 0.71757 = 0.718$ (3 s.f.)']},
    {id: 'q14', level: 3, calc: true,
      prompt: 'In a survey, $35\\%$ of people prefer tea to coffee. $10$ people are chosen at random. Find the probability that exactly $3$ of them prefer tea, correct to 3 significant figures.',
      answer: {type: 'number', value: binom(10, 0.35, 3), sf: 3},
      hint: 'Define $X \\sim \\text{B}(n, p)$ first, then use the formula with $r = 3$.',
      solution: ['$X \\sim \\text{B}(10, 0.35)$', '$P(X = 3) = \\binom{10}{3}(0.35)^3(0.65)^7$', '$= 120 \\times 0.042875 \\times 0.049022\\ldots = 0.2522\\ldots$', '$= 0.252$ (3 s.f.)']},
    {id: 'q15', level: 3, calc: true,
      prompt: 'A fair six-sided die is thrown until a six appears. Find the probability that the first six is on the fourth throw, correct to 3 significant figures.',
      answer: {type: 'number', value: (5 / 6) ** 3 / 6, sf: 3},
      hint: 'The number of throws is not fixed, so use the geometric distribution with $p = \\tfrac16$.',
      solution: ['$X \\sim \\text{Geo}(\\tfrac16)$', '$P(X = 4) = (\\tfrac56)^3 \\times \\tfrac16 = \\dfrac{125}{1296}$', '$= 0.0965$ (3 s.f.)']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'The random variable $X \\sim \\text{B}(n, 0.4)$ has mean $12$. Find the variance of $X$.',
      answer: {type: 'number', value: 7.2},
      hint: 'Use the mean to find $n$ first.',
      solution: ['$np = 12$, so $0.4n = 12$ and $n = 30$', '$\\operatorname{Var}(X) = np(1 - p) = 30 \\times 0.4 \\times 0.6 = 7.2$']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Find the missing probability k in a table whose other entries are tenths
      id: 'g-missing', level: 1,
      make(r) {
        let a, b, c, d;
        do { a = r.int(1, 4); b = r.int(1, 4); c = r.int(1, 4); d = 10 - a - b - c; } while (d < 1 || d > 5);
        const tenths = [a, b, c, d];
        const idx = r.int(0, 3);
        const sym = r.pick(['k', 'a', 'p']);
        const xs = r.pick([[0, 1, 2, 3], [1, 2, 3, 4], [2, 4, 6, 8], [1, 3, 5, 7]]);
        const ps = tenths.map((t, i) => (i === idx ? sym : t / 10));
        const others = tenths.filter((_, i) => i !== idx);
        return {
          level: 1, calc: false,
          prompt: `The discrete random variable $X$ has this probability distribution. Find $${sym}$. $$${table(xs, ps)}$$`,
          answer: {type: 'number', value: tenths[idx] / 10},
          hint: 'The probabilities of all the possible values must add up to $1$.',
          solution: [`$${others.map(t => tex.num(t / 10)).join(' + ')} + ${sym} = 1$`, `$${sym} = 1 - ${tex.num(roundTo(others.reduce((s, t) => s + t, 0) / 10, 1))} = ${tex.num(tenths[idx] / 10)}$`]
        };
      }
    },
    {
      // Expectation from a three-value table
      id: 'g-mean', level: 1,
      make(r) {
        let a, b, c;
        do { a = r.int(1, 6); b = r.int(1, 6); c = 10 - a - b; } while (c < 1 || c > 6);
        const xs = r.pick([[0, 1, 2], [1, 2, 3], [2, 4, 6], [1, 3, 5], [10, 20, 30], [0, 5, 10]]);
        const ts = [a, b, c];
        const prods = xs.map((x, i) => roundTo(x * ts[i] / 10, 6));
        const E = roundTo(prods.reduce((s, v) => s + v, 0), 6);
        return {
          level: 1, calc: false,
          prompt: `The discrete random variable $X$ has the distribution below. Find $E(X)$. $$${table(xs, ts.map(t => t / 10))}$$`,
          answer: {type: 'number', value: E},
          hint: 'Multiply each value of $X$ by its probability, then add the products.',
          solution: [`$E(X) = ${xs.map((x, i) => `${x}(${tex.num(ts[i] / 10)})`).join(' + ')}$`, `$= ${prods.map(tex.num).join(' + ')} = ${tex.num(E)}$`]
        };
      }
    },
    {
      // Mean or variance of a binomial from n and p
      id: 'g-binom-meanvar', level: 1,
      make(r) {
        const n = r.pick([10, 15, 20, 25, 30, 40, 50]);
        const p = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]);
        const q = roundTo(1 - p, 1);
        const wantVar = r.chance(0.5);
        const ctx = r.pick([
          `The random variable $X \\sim \\text{B}(${n}, ${tex.num(p)})$.`,
          `The number of successes $X$ is recorded in $${n}$ independent trials, each with probability $${tex.num(p)}$ of success, so $X \\sim \\text{B}(${n}, ${tex.num(p)})$.`,
          `$${n}$ seeds are planted and each grows independently with probability $${tex.num(p)}$. The number that grow is $X \\sim \\text{B}(${n}, ${tex.num(p)})$.`
        ]);
        const mean = roundTo(n * p, 6), v = roundTo(n * p * q, 6);
        return {
          level: 1, calc: false,
          prompt: `${ctx} Find the ${wantVar ? 'variance' : 'mean'} of $X$.`,
          answer: {type: 'number', value: wantVar ? v : mean},
          hint: wantVar ? 'For a binomial distribution, the variance is $np(1 - p)$.' : 'For a binomial distribution, the mean is $np$.',
          solution: wantVar
            ? [`$\\operatorname{Var}(X) = np(1 - p) = ${n} \\times ${tex.num(p)} \\times ${tex.num(q)}$`, `$= ${tex.num(v)}$`]
            : [`$E(X) = np = ${n} \\times ${tex.num(p)}$`, `$= ${tex.num(mean)}$`]
        };
      }
    },
    {
      // Variance from a table with three or four values
      id: 'g-var-table', level: 2,
      make(r) {
        const four = r.chance(0.5);
        let ts;
        do {
          ts = [r.int(1, 5), r.int(1, 5), r.int(1, 5)];
          ts.push(four ? 10 - ts[0] - ts[1] - ts[2] : 0);
          if (!four) ts = [ts[0], ts[1], 10 - ts[0] - ts[1]];
        } while (ts.some(t => t < 1) || (four && ts[3] > 5) || ts[2] > 6);
        const xs = four ? r.pick([[0, 1, 2, 3], [1, 2, 3, 4], [1, 2, 4, 5]]) : r.pick([[0, 1, 2], [1, 2, 3], [1, 3, 5], [2, 4, 6], [0, 2, 4]]);
        const ps = ts.map(t => t / 10);
        const E = roundTo(xs.reduce((s, x, i) => s + x * ps[i], 0), 6);
        const E2 = roundTo(xs.reduce((s, x, i) => s + x * x * ps[i], 0), 6);
        const v = roundTo(E2 - E * E, 6);
        return {
          level: 2, calc: false,
          prompt: `The discrete random variable $X$ has the distribution below. Find $\\operatorname{Var}(X)$. $$${table(xs, ps)}$$`,
          answer: {type: 'number', value: v},
          hint: 'Work out $E(X)$ and $E(X^2)$ on separate lines, then subtract the square of the mean.',
          solution: [`$E(X) = ${xs.map((x, i) => `${x}(${tex.num(ps[i])})`).join(' + ')} = ${tex.num(E)}$`,
            `$E(X^2) = ${xs.map((x, i) => `${x * x}(${tex.num(ps[i])})`).join(' + ')} = ${tex.num(E2)}$`,
            `$\\operatorname{Var}(X) = ${tex.num(E2)} - ${tex.num(E)}^2 = ${tex.num(E2)} - ${tex.num(roundTo(E * E, 6))} = ${tex.num(v)}$`]
        };
      }
    },
    {
      // P(X = r) for a binomial, rounded to 3 s.f.
      id: 'g-binom-point', level: 2,
      make(r) {
        let n, p, k, v;
        do {
          n = r.int(4, 9); p = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.6, 0.7]); k = r.int(1, n - 1);
          v = binom(n, p, k);
        } while (v < 0.01 || !needsRound(v));
        const q = roundTo(1 - p, 4);
        const ctx = r.pick([
          `The random variable $X \\sim \\text{B}(${n}, ${tex.num(p)})$.`,
          `A basketball player scores each shot independently with probability $${tex.num(p)}$. She takes $${n}$ shots. Let $X$ be the number she scores.`,
          `Each of $${n}$ customers independently buys a newspaper with probability $${tex.num(p)}$. Let $X$ be the number who buy one.`
        ]);
        const pk = roundTo(p ** k, 10), qk = roundTo(q ** (n - k), 10);
        return {
          level: 2, calc: true,
          prompt: `${ctx} Find $P(X = ${k})$, correct to 3 significant figures.`,
          answer: {type: 'number', value: v, sf: 3},
          hint: `Use $\\binom{n}{r} p^r (1-p)^{n-r}$ with $n = ${n}$, $r = ${k}$ and $p = ${tex.num(p)}$. Include the $\\binom{${n}}{${k}}$.`,
          solution: [`$X \\sim \\text{B}(${n}, ${tex.num(p)})$, so $P(X = ${k}) = \\binom{${n}}{${k}}${pw(`(${tex.num(p)})`, k)}${pw(`(${tex.num(q)})`, n - k)}$`,
            `$= ${C(n, k)} \\times ${tex.num(pk)} \\times ${tex.num(qk)}$`, `$= ${s3(v)}$ (3 s.f.)`]
        };
      }
    },
    {
      // At least one (or at least two) by the complement, rounded to 3 s.f.
      id: 'g-atleast', level: 3,
      make(r) {
        let n, p, m, v;
        do {
          n = r.int(5, 14); p = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]); m = r.pick([1, 1, 2]);
          const q = 1 - p;
          v = m === 1 ? 1 - q ** n : 1 - q ** n - n * p * q ** (n - 1);
        } while (!needsRound(v) || v < 0.05 || v > 0.95);
        const q = roundTo(1 - p, 4);
        const thing = r.pick(['faulty', 'defective', 'damaged']);
        const pct = roundTo(p * 100, 4);
        const q0 = q ** n, q1 = n * p * q ** (n - 1);
        return {
          level: 3, calc: true,
          prompt: `${pct}% of the parts made by a machine are ${thing}. A sample of $${n}$ parts is chosen at random. Find the probability that ${m === 1 ? `at least one part is ${thing}` : `at least two parts are ${thing}`}. Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: v, sf: 3},
          hint: m === 1 ? 'Finding $P(X \\ge 1)$ directly needs many terms. Use the opposite event instead.' : 'The opposite of "at least two" is "none or one". Find those two probabilities and subtract from $1$.',
          solution: m === 1
            ? [`$X \\sim \\text{B}(${n}, ${tex.num(p)})$`, `$P(X \\ge 1) = 1 - P(X = 0) = 1 - (${tex.num(q)})^{${n}}$`, `$= 1 - ${tex.num(roundTo(q0, 6))}\\ldots = ${s3(v)}$ (3 s.f.)`]
            : [`$X \\sim \\text{B}(${n}, ${tex.num(p)})$`, `$P(X \\ge 2) = 1 - P(X = 0) - P(X = 1)$`, `$= 1 - (${tex.num(q)})^{${n}} - ${n}(${tex.num(p)})(${tex.num(q)})^{${n - 1}}$`, `$= 1 - ${tex.num(roundTo(q0, 6))}\\ldots - ${tex.num(roundTo(q1, 6))}\\ldots = ${s3(v)}$ (3 s.f.)`]
        };
      }
    },
    {
      // P(first success on trial r) for a geometric distribution with p = 1/d
      id: 'g-geo', level: 3,
      make(r) {
        let d, k, v;
        do { d = r.int(3, 8); k = r.int(2, 5); v = (d - 1) ** (k - 1) / d ** k; } while (!needsRound(v));
        const ctx = r.pick([
          `A fair spinner has $${d}$ equal sectors numbered $1$ to $${d}$. It is spun repeatedly until it lands on $1$.`,
          `Each time a customer rings a helpline, the call is answered immediately with probability $\\frac{1}{${d}}$, independently. Calls are made until one is answered immediately.`,
          `A game gives a prize with probability $\\frac{1}{${d}}$ each time it is played. Ali plays repeatedly until he first wins a prize.`
        ]);
        return {
          level: 3, calc: true,
          prompt: `${ctx} The number of attempts is $X$. Find the probability that the first success is on attempt number $${k}$, correct to 3 significant figures.`,
          answer: {type: 'number', value: v, sf: 3},
          hint: `The number of attempts is not fixed, so $X \\sim \\text{Geo}(p)$ with $p = \\tfrac{1}{${d}}$: ${k - 1} ${k - 1 === 1 ? 'failure' : 'failures'} and then a success.`,
          solution: [`$X \\sim \\text{Geo}(\\tfrac{1}{${d}})$, so $P(X = ${k}) = ${pw('(1 - p)', k - 1)} p$`,
            `$= ${pw(`\\left(\\tfrac{${d - 1}}{${d}}\\right)`, k - 1)} \\times \\tfrac{1}{${d}} = \\dfrac{${(d - 1) ** (k - 1)}}{${d ** k}}$`, `$= ${s3(v)}$ (3 s.f.)`]
        };
      }
    },
    {
      // Find n or p from the mean and variance of a binomial
      id: 'g-find-np', level: 3,
      make(r) {
        const n = r.pick([20, 25, 30, 40, 50]);
        const p = r.pick([0.2, 0.3, 0.4, 0.6, 0.7]);
        const q = roundTo(1 - p, 1);
        const mean = roundTo(n * p, 6), v = roundTo(n * p * q, 6);
        const wantN = r.chance(0.5);
        return {
          level: 3, calc: false,
          prompt: `The random variable $X$ has a binomial distribution with mean $${tex.num(mean)}$ and variance $${tex.num(v)}$. Find the value of ${wantN ? '$n$' : '$p$'}.`,
          answer: {type: 'number', value: wantN ? n : p},
          hint: 'Write the mean as $np$ and the variance as $npq$. Divide one by the other to find $q$.',
          solution: [`$np = ${tex.num(mean)}$ and $npq = ${tex.num(v)}$`, `Dividing: $q = \\dfrac{${tex.num(v)}}{${tex.num(mean)}} = ${tex.num(q)}$, so $p = ${tex.num(p)}$`,
            wantN ? `$n = \\dfrac{${tex.num(mean)}}{${tex.num(p)}} = ${n}$` : `$p = ${tex.num(p)}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Random variables',
        layout: 'split',
        figure: {view: [-0.3, 4.3, 0, 0.5], axes: true, grid: true, ticks: [0, 0.1]},
        beats: [
          {say: 'A random variable, called X, is a number decided by chance. Here X counts faulty bulbs in a box: nought, one, two or three.',
            do: [{title: 'Discrete random variables'}, {draw: {bars: {values: [0.2, 0.3, 0.4, 0.1], labels: ['0', '1', '2', '3'], showValues: true}, id: 'bars', color: 'blue'}}]},
          {say: 'Each bar is a probability: point two, point three, point four, and point one.',
            do: [{math: '\\begin{array}{c|cccc} X & 0 & 1 & 2 & 3 \\\\ \\hline P & 0.2 & 0.3 & 0.4 & 0.1 \\end{array}', id: 'tab'}]},
          {say: 'Every outcome is covered, so the probabilities always add up to one. That is how you find a missing one.',
            do: [{math: '0.2 + 0.3 + 0.4 + 0.1 = 1', id: 'sum'}, {box: 'sum'}]}
        ]
      },
      {
        chapter: 'Mean and variance',
        layout: 'split',
        figure: {view: [-0.3, 4.3, 0, 0.5], axes: true, grid: true, ticks: [0, 0.1]},
        beats: [
          {say: 'The expected value is the long-run average. Multiply each value by its probability, then add.',
            do: [{title: 'Expectation and variance'}, {math: 'E(X) = \\sum x\\,P(X = x)', id: 'f'},
              {draw: {bars: {values: [0.2, 0.3, 0.4, 0.1], labels: ['0', '1', '2', '3'], showValues: true}, id: 'bars', color: 'blue'}}]},
          {say: 'Nought, then point three, then point eight, then point three.',
            do: [{math: '0(0.2) + 1(0.3) + 2(0.4) + 3(0.1)', id: 'e1'}, {math: '= 0 + 0.3 + 0.8 + 0.3', id: 'e2'}]},
          {say: 'The mean is one point four. X is never one point four: an expected value is an average, not a likely outcome.',
            do: [{math: 'E(X) = 1.4', id: 'e3'}, {box: 'e3'}, {draw: {seg: [[1.9, 0], [1.9, 0.5]], id: 'mean', color: 'yellow', dashed: true}}]},
          {say: 'For the variance, find the average of x squared, then subtract the mean squared.',
            do: [{clear: 'board'}, {math: '\\operatorname{Var}(X) = E(X^2) - \\{E(X)\\}^2', id: 'vf'}]},
          {say: 'Square each value: nought, one, four, nine. Times the probabilities, that gives two point eight.',
            do: [{math: 'E(X^2) = 0 + 0.3 + 1.6 + 0.9 = 2.8', id: 'v1'}]},
          {say: 'Subtract one point four squared, which is one point nine six. The variance is nought point eight four.',
            do: [{math: '\\operatorname{Var}(X) = 2.8 - 1.96 = 0.84', id: 'v2'}, {box: 'v2'}]},
          {say: 'Your turn. X is one, two or three, with probabilities point five, point three and point two. Find the expected value.',
            do: [{clear: 'all'}, {math: '\\begin{array}{c|ccc} X & 1 & 2 & 3 \\\\ \\hline P & 0.5 & 0.3 & 0.2 \\end{array}', id: 'tq'}, {try: 'Find $E(X)$.', seconds: 8}]},
          {say: 'Point five, plus point six, plus point six. The expected value is one point seven.',
            do: [{answer: '$0.5 + 0.6 + 0.6 = 1.7$'}]}
        ]
      },
      {
        chapter: 'Counting heads',
        layout: 'split',
        figure: {view: [-0.3, 5.3, 0, 7.5], axes: true, grid: true, ticks: [0, 2]},
        beats: [
          {say: 'Toss a fair coin four times and count the heads. X can be anything from nought to four.',
            do: [{title: 'The binomial distribution'}, {text: '$X$ = number of heads in $4$ tosses'}]},
          {say: 'Count the ways. There are sixteen equally likely outcomes, and exactly two heads can happen in six of them.',
            do: [{draw: {bars: {values: [1, 4, 6, 4, 1], labels: ['0', '1', '2', '3', '4'], showValues: true}, id: 'ways', color: 'blue'}}, {math: 'P(X = 2) = \\tfrac{6}{16}', id: 'p2'}]},
          {say: 'Those counts come from choosing which tosses are heads: four choose two is six.',
            do: [{math: '\\binom{4}{2} = 6', id: 'c'}, {highlight: 'ways'}]},
          {say: 'Each particular order has probability one half, to the power four. So six lots of one sixteenth.',
            do: [{math: '= 6 \\times \\left(\\tfrac{1}{2}\\right)^4', id: 'p3'}]},
          {say: 'This model needs four things: a fixed number of trials, success or failure, the same probability each time, and independence.',
            do: [{clear: 'board'}, {list: ['Fixed number of trials $n$', 'Success or failure', 'Same probability $p$', 'Independent trials']}]},
          {say: 'Then we write X follows B of n, p.',
            do: [{math: 'X \\sim \\text{B}(n,\\, p)', id: 'bn'}, {box: 'bn'}]}
        ]
      },
      {
        chapter: 'The formula',
        layout: 'split',
        figure: {view: [-1.6, 7.3, 0, 0.5], axes: true, grid: true, ticks: [0, 0.1]},
        beats: [
          {say: 'In general, each order has r successes and n minus r failures. Multiply by the number of orders.',
            do: [{title: 'Binomial probability'}, {math: 'P(X = r) = \\binom{n}{r} p^r (1 - p)^{n - r}', id: 'f'}]},
          {say: 'Example. One packet in five has a prize, and you buy six. Here are the chances of nought to six prizes.',
            do: [{math: 'X \\sim \\text{B}(6,\\, 0.2)', id: 'x'}, {draw: {bars: {values: [0.26, 0.39, 0.25, 0.07, 0.02, 0, 0], labels: ['0', '1', '2', '3', '4', '5', '6'], showValues: true}, id: 'bars', color: 'blue'}}]},
          {say: 'For exactly two: fifteen ways to choose the winners, two wins at point two, four losses at point eight.',
            do: [{math: 'P(X = 2) = \\binom{6}{2}(0.2)^2(0.8)^4', id: 'a'}, {highlight: 'bars'}]},
          {say: 'Fifteen times point oh four times point four oh nine six is point two four six, to three significant figures.',
            do: [{math: '= 15 \\times 0.04 \\times 0.4096 = 0.246', id: 'b'}, {box: 'b'}]},
          {say: 'The mean and variance need no table: n p is one point two, and n p times one minus p is point nine six.',
            do: [{clear: 'board'}, {math: 'E(X) = np = 1.2', id: 'm'}, {math: '\\operatorname{Var}(X) = np(1 - p) = 0.96', id: 'v'}]},
          {say: 'Your turn. X follows B of ten, point three. Find the variance.',
            do: [{clear: 'all'}, {math: 'X \\sim \\text{B}(10,\\, 0.3)', id: 'tq'}, {try: 'Find $\\operatorname{Var}(X)$.', seconds: 7}]},
          {say: 'Ten times point three times point seven is two point one.',
            do: [{answer: '$10 \\times 0.3 \\times 0.7 = 2.1$'}]}
        ]
      },
      {
        chapter: 'At least one',
        layout: 'split',
        figure: {view: [-0.3, 2.3, 0, 1], axes: true, grid: true, ticks: [0, 0.2]},
        beats: [
          {say: 'Exam style. Ten percent of bulbs are faulty. A box holds twelve. Find the probability that at least one is faulty.',
            do: [{title: 'Using the complement'}, {math: 'X \\sim \\text{B}(12,\\, 0.1)', id: 'x'}, {math: 'P(X \\ge 1)', id: 'q'}]},
          {say: 'At least one means one up to twelve: far too many terms. Instead, take away the single case of none.',
            do: [{math: 'P(X \\ge 1) = 1 - P(X = 0)', id: 'c'}]},
          {say: 'None faulty means all twelve are fine: point nine to the power twelve.',
            do: [{math: 'P(X = 0) = 0.9^{12} = 0.2824', id: 'z'}, {draw: {bars: {values: [0.282, 0.718], labels: ['none', 'at least 1'], showValues: true}, id: 'two', color: 'blue'}}]},
          {say: 'One minus point two eight two four is nought point seven one eight.',
            do: [{math: 'P(X \\ge 1) = 0.718', id: 'a'}, {box: 'a'}, {highlight: 'two'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'First slip: calling two point eight the variance. That is only the average of x squared.',
            do: [{title: 'Two classic slips'}, {math: '\\operatorname{Var}(X) = 2.8', id: 'w1', note: 'wrong: not spread about the mean'}, {strike: 'w1'}]},
          {say: 'Always subtract the mean squared. That gives nought point eight four.',
            do: [{math: '\\operatorname{Var}(X) = 2.8 - 1.4^2 = 0.84', id: 'r1'}, {box: 'r1'}]},
          {say: 'Second slip: leaving out the choose number. That is the probability of just one order.',
            do: [{clear: 'board'}, {math: 'P(X = 2) = (0.2)^2(0.8)^4', id: 'w2', note: 'wrong: one order only'}, {strike: 'w2'}]},
          {say: 'The two wins can be in fifteen places, so multiply by six choose two.',
            do: [{math: 'P(X = 2) = \\binom{6}{2}(0.2)^2(0.8)^4', id: 'r2'}, {box: 'r2'}]}
        ]
      },
      {
        chapter: 'Waiting for success',
        layout: 'board',
        beats: [
          {say: 'Sometimes you do not fix the number of trials. You carry on until the first success. That is the geometric distribution.',
            do: [{title: 'The geometric distribution'}, {math: 'X \\sim \\text{Geo}(p)', id: 'g'}]},
          {say: 'First success on trial r means r minus one failures, then a success.',
            do: [{math: 'P(X = r) = (1 - p)^{r - 1}\\, p', id: 'gf'}]},
          {say: 'Roll a die until a six. The chance the first six is on the third roll is five sixths squared, times one sixth.',
            do: [{math: 'P(X = 3) = \\left(\\tfrac{5}{6}\\right)^2 \\times \\tfrac{1}{6} = 0.116', id: 'ge'}, {box: 'ge'}]},
          {say: 'On average you wait one over p rolls. Here that is six.',
            do: [{math: 'E(X) = \\dfrac{1}{p} = 6', id: 'gm'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. A distribution table adds to one. The mean is the sum of x times p.',
            do: [{clear: 'board'}, {title: 'Recap'}, {math: '\\sum P(X = x) = 1, \\quad E(X) = \\sum x\\,P(X = x)', id: 'r1'}]},
          {say: 'The variance is the mean of the squares, minus the square of the mean.',
            do: [{math: '\\operatorname{Var}(X) = E(X^2) - \\{E(X)\\}^2', id: 'r2'}]},
          {say: 'Binomial: fixed trials, the same probability, independent. Choose, p to the r, q to the n minus r. Mean n p, variance n p q.',
            do: [{math: 'P(X = r) = \\binom{n}{r} p^r q^{n - r}, \\quad np, \\; npq', id: 'r3'}]},
          {say: 'Geometric: wait for the first success. The mean is one over p.',
            do: [{math: 'P(X = r) = q^{r - 1} p, \\quad \\dfrac{1}{p}', id: 'r4'}]}
        ]
      }
    ]
  }
};
