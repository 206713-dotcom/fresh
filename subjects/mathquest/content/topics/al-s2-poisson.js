// The Poisson distribution (9709 Paper 6, 6.1, and the Poisson part of 6.2): the formula P(X = r) = e^{-λ} λ^r / r!,
// mean = variance = λ, scaling λ to the interval, sums of independent Poisson variables, Po(np) as an approximation to
// B(n, p) (n > 50, np < 5) and the normal approximation with continuity correction (λ > 15). Hypothesis tests on a
// Poisson mean belong to `al-s2-testing`; linear combinations of normal variables to `al-s2-linear`.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const fact = n => (n < 2 ? 1 : n * fact(n - 1));
/** P(X = k) for X ~ Po(l). */
const pmf = (l, k) => Math.exp(-l) * l ** k / fact(k);
/** P(X <= k) for X ~ Po(l). */
const cdf = (l, k) => { let s = 0; for (let i = 0; i <= k; i++) s += pmf(l, i); return s; };
/** P(Y = k) for Y ~ B(n, p). */
const binPmf = (n, p, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c * p ** k * (1 - p) ** (n - k); };
/** A probability to 3 significant figures, as a string. */
const s3 = x => x.toPrecision(3);
/** A calculator-style 4 d.p. value. */
const d4 = x => (Math.round(x * 1e4) / 1e4).toFixed(4);
/** e^{-l} as TeX. */
const em = l => `e^{-${tex.num(l)}}`;
/** The sum 1 + l + l^2/2! + ... up to i = m, as TeX. */
const series = (l, m) => Array.from({length: m + 1}, (_, i) => (i === 0 ? '1' : i === 1 ? tex.num(l) : `\\dfrac{${tex.num(l)}^{${i}}}{${i}!}`)).join(' + ');
const pwr = (l, k) => (k === 0 ? '1' : k === 1 ? tex.num(l) : `${tex.num(l)}^{${k}}`);
const sumTo = (l, m) => { let s = 0; for (let i = 0; i <= m; i++) s += l ** i / fact(i); return s; };
/** Bars for Po(l), r = 0 … n-1, drawn on whole numbers. */
const poBars = (l, n, x0 = 0, width) => ({values: Array.from({length: n}, (_, r) => roundTo(pmf(l, r), 4)), x0, ...(width ? {width} : {})});
const binBars = (n, p, len, x0 = 0, width) => ({values: Array.from({length: len}, (_, r) => roundTo(binPmf(n, p, r), 4)), x0, ...(width ? {width} : {})});
/** Practice-card bar chart of Po(l) for r = 0 … n-1, optionally with one bar (k) picked out in pink. */
const poFigure = (l, n, k = null) => ({
  view: [-0.6, n - 0.4, 0, Math.ceil(Math.max(...poBars(l, n).values) * 20 + 0.5) / 20 + 0.02],
  axes: true, grid: true, ticks: [1, 0.1], axisLabels: ['r', 'P(X = r)'],
  items: [{bars: poBars(l, n), color: 'blue'}, ...(k === null ? [] : [{bars: {values: [roundTo(pmf(l, k), 4)], x0: k}, color: 'pink'}])]
});

export default {
  id: 'al-s2-poisson',
  title: 'The Poisson distribution',
  unit: 'al-stat2',
  tier: 'stat2',
  requires: ['al-s1-discrete'],
  syllabus: {'9709': ['6.1', '6.2']},
  summary: 'Model counts of random events with Po(λ): use the formula, scale the mean, add independent counts and approximate a binomial.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Calls to a help line, faults in a cable, cars past a camera: whenever events turn up at random and you count how many fall in a fixed time or space, the Poisson distribution gives the probabilities. It is how insurers, hospitals and engineers plan for the unpredictable.',
    sections: [
      {
        title: 'When is a count Poisson?',
        body: [
          'A count $X$ follows a **Poisson distribution** when the events happen **singly** (never two at exactly the same instant), **independently** of each other, and at a **constant average rate**. Then $X \\sim \\text{Po}(\\lambda)$, where $\\lambda$ is the average number of events in the interval you are looking at.',
          'The probability of exactly $r$ events is given by the formula below. Here $r = 0, 1, 2, \\dots$ with no upper limit, so there is no "number of trials" as in a binomial.',
          'Check the conditions in context. Buses on a timetable are not random. A rush hour breaks the constant rate. Faults that come in clusters are not independent. Each of these makes Poisson a poor model, and in an exam you are expected to say so.'
        ],
        formula: 'P(X = r) = \\dfrac{e^{-\\lambda}\\,\\lambda^{r}}{r!}, \\quad r = 0, 1, 2, \\dots',
        tip: 'For $r = 0$ the formula is just $e^{-\\lambda}$, because $\\lambda^0 = 1$ and $0! = 1$. For $r = 1$ it is $\\lambda e^{-\\lambda}$.'
      },
      {
        title: 'Mean, variance and the interval',
        body: [
          'For $X \\sim \\text{Po}(\\lambda)$ the mean and the variance are **both** $\\lambda$. So the standard deviation is $\\sqrt{\\lambda}$, not $\\lambda$. A data set whose mean and variance are very different is evidence against a Poisson model.',
          '$\\lambda$ belongs to a particular interval. If calls arrive at $2$ per hour, then in $3$ hours $\\lambda = 6$, and in $30$ minutes $\\lambda = 1$. **Always rescale $\\lambda$ to the interval in the question before using the formula.**'
        ],
        tip: 'Underline the interval in the question (in 20 minutes, per square metre, in a 5 m length) and write down $\\lambda$ for it before anything else.'
      },
      {
        title: 'Finding probabilities',
        body: [
          'For "exactly $r$" use the formula. For "at most $k$" add $P(0) + P(1) + \\dots + P(k)$, which you can factorise as $e^{-\\lambda}\\left(1 + \\lambda + \\dfrac{\\lambda^2}{2!} + \\dots\\right)$ (or use the cumulative function on your calculator).',
          'Counts have no upper limit, so "at least $k$" would need infinitely many terms. Use the **complement**: $P(X \\ge k) = 1 - P(X \\le k - 1)$. Because $X$ takes whole numbers, "at least $3$" means $3, 4, 5, \\dots$: everything except $0, 1, 2$.'
        ],
        tip: 'Convert every inequality to "$\\le$" before using the complement: $P(X > 4) = P(X \\ge 5) = 1 - P(X \\le 4)$.'
      },
      {
        title: 'Adding counts and approximating',
        body: [
          'If $X \\sim \\text{Po}(\\lambda)$ and $Y \\sim \\text{Po}(\\mu)$ are **independent**, then $X + Y \\sim \\text{Po}(\\lambda + \\mu)$: the means simply add. (This is not true of $2X$: its variance is $4\\lambda$, but its mean is $2\\lambda$, so it is not Poisson.)',
          'For $X \\sim \\text{B}(n, p)$ with $n$ large ($n > 50$) and $p$ small ($np < 5$) the binomial is very close to $\\text{Po}(np)$, and the Poisson is easier to calculate with. Use the **mean** $np$, not $p$.',
          'For large $\\lambda$ ($\\lambda > 15$) the bars form a bell shape, so $X$ is approximately $N(\\lambda, \\lambda)$. Because a discrete variable is being modelled by a continuous one, use a **continuity correction**: $P(X > 25) = P(X \\ge 26)$ becomes $P(Y > 25.5)$.'
        ],
        tip: 'In the normal approximation the variance is $\\lambda$, so the standard deviation you divide by is $\\sqrt{\\lambda}$.'
      }
    ],
    keyFacts: [
      {label: 'Poisson probability', tex: 'X \\sim \\text{Po}(\\lambda):\\quad P(X = r) = \\dfrac{e^{-\\lambda}\\lambda^r}{r!}'},
      {label: 'Mean and variance of a Poisson variable', tex: '\\text{E}(X) = \\text{Var}(X) = \\lambda'},
      {label: 'Scaling to a different interval', tex: '\\text{rate } k \\text{ per unit} \\Rightarrow \\lambda = kt \\text{ in } t \\text{ units}'},
      {label: 'Sum of independent Poisson variables', tex: 'X \\sim \\text{Po}(\\lambda),\\ Y \\sim \\text{Po}(\\mu) \\Rightarrow X + Y \\sim \\text{Po}(\\lambda + \\mu)'},
      {label: 'Poisson approximation to a binomial ($n > 50$, $np < 5$)', tex: 'X \\sim \\text{B}(n, p) \\approx \\text{Po}(np)'},
      {label: 'Normal approximation to a Poisson ($\\lambda > 15$)', tex: 'X \\sim \\text{Po}(\\lambda) \\approx N(\\lambda, \\lambda)\\ \\text{with continuity correction}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Using the formula',
      level: 1,
      question: 'A call centre receives calls at random at an average rate of $3$ per hour. Find the probability that exactly $2$ calls arrive in a given hour.',
      steps: [
        {text: 'Calls arrive at random at a steady rate, so $X$, the number of calls in an hour, is modelled by a Poisson distribution. The interval asked about is one hour, so $\\lambda = 3$.', tex: 'X \\sim \\text{Po}(3)'},
        {text: 'We want exactly $2$ calls, so put $r = 2$ into the formula.', tex: 'P(X = 2) = \\dfrac{e^{-3}\\, 3^{2}}{2!}'},
        {text: 'Work out the pieces: $3^2 = 9$, $2! = 2$ and $e^{-3} \\approx 0.0498$.', tex: '= \\dfrac{9}{2}\\, e^{-3} = 4.5 \\times 0.049787\\ldots'},
        {text: 'Sense check: with a mean of $3$, getting $2$ calls is a very ordinary result, so about a fifth is believable.', tex: '= 0.224 \\ \\text{(3 s.f.)}'}
      ],
      answer: '$P(X = 2) = 0.224$'
    },
    {
      title: 'Scaling the mean, and the complement',
      level: 2,
      question: 'Cars pass a speed camera at random at an average rate of $4$ per hour. Find the probability that at least $2$ cars pass in a $30$-minute period.',
      steps: [
        {text: 'The rate is per hour but the period is half an hour, so rescale: $\\lambda$ is half of $4$.', tex: '\\lambda = 4 \\times \\tfrac{1}{2} = 2, \\quad X \\sim \\text{Po}(2)'},
        {text: '"At least $2$" means $2, 3, 4, \\dots$ with no end. It is far quicker to use the complement: everything except $0$ and $1$.', tex: 'P(X \\ge 2) = 1 - P(X \\le 1) = 1 - \\left[P(X = 0) + P(X = 1)\\right]'},
        {text: 'Use the formula for each term. $P(0) = e^{-2}$ and $P(1) = 2e^{-2}$.', tex: 'P(X \\le 1) = e^{-2} + 2e^{-2} = 3e^{-2} = 0.40601\\ldots'},
        {text: 'Subtract from $1$.', tex: 'P(X \\ge 2) = 1 - 0.40601 = 0.594 \\ \\text{(3 s.f.)}'}
      ],
      answer: '$P(X \\ge 2) = 0.594$'
    },
    {
      title: 'Exam style: a binomial approximated by a Poisson',
      level: 3,
      question: 'A factory makes bolts, and each is faulty with probability $0.02$, independently. A box contains $150$ bolts. Use a suitable approximation to find the probability that a box contains at most $2$ faulty bolts. Justify your choice of approximation.',
      steps: [
        {text: 'The exact distribution is binomial: $150$ trials, probability of a fault $0.02$.', tex: 'X \\sim \\text{B}(150,\\ 0.02)'},
        {text: 'Here $n = 150$ is large ($> 50$) and $p = 0.02$ is small, with $np = 3 < 5$. So a Poisson distribution with the same mean is a good approximation, and it is easier to use.', tex: '\\lambda = np = 150 \\times 0.02 = 3, \\quad X \\approx \\text{Po}(3)'},
        {text: '"At most $2$" means $0$, $1$ or $2$ faulty bolts, so add three probabilities. Factorise out $e^{-3}$.', tex: 'P(X \\le 2) = e^{-3}\\left(1 + 3 + \\dfrac{3^2}{2!}\\right) = e^{-3}(1 + 3 + 4.5)'},
        {text: 'Calculate $8.5 \\times 0.049787\\ldots$.', tex: '= 8.5\\,e^{-3} = 0.423 \\ \\text{(3 s.f.)}'}
      ],
      answer: '$0.423$, because $n$ is large, $p$ is small and $np = 3 < 5$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Calls arrive at $2$ per hour. For $3$ hours, $P(X = 0) = e^{-2}$.',
      right: '$\\lambda = 2 \\times 3 = 6$, so $P(X = 0) = e^{-6} \\approx 0.0025$.',
      why: 'The mean must match the interval in the question. In $3$ hours you expect $6$ calls, so none at all is far less likely than $e^{-2} \\approx 0.135$ suggests.'
    },
    {
      wrong: '$P(X \\ge 3) = 1 - P(X \\le 3)$.',
      right: '$P(X \\ge 3) = 1 - P(X \\le 2)$.',
      why: '$P(X \\le 3)$ includes $X = 3$, which is exactly the value you wanted to keep. Taking away "$0, 1, 2$" leaves $3, 4, 5, \\dots$. Test it: $P(X \\ge 0)$ must be $1 - P(X \\le -1) = 1 - 0$.'
    },
    {
      wrong: '$X \\sim \\text{B}(100,\\ 0.02) \\approx \\text{Po}(0.02)$.',
      right: '$X \\approx \\text{Po}(np) = \\text{Po}(100 \\times 0.02) = \\text{Po}(2)$.',
      why: 'The Poisson parameter is the mean number of events, which for the binomial is $np$ and not $p$. A mean of $0.02$ would say that a box almost never has a fault.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: true,
      prompt: 'The number of emails arriving in an inbox in one minute is modelled by $X \\sim \\text{Po}(2)$ (the chart shows the probabilities). Find $P(X = 0)$, correct to 3 significant figures.',
      figure: poFigure(2, 9, 0),
      answer: {type: 'number', value: pmf(2, 0), sf: 3},
      hint: 'For $r = 0$, $\\lambda^0 = 1$ and $0! = 1$, so the formula collapses to a single term.',
      solution: ['$P(X = 0) = \\dfrac{e^{-2} \\times 2^0}{0!} = e^{-2}$', '$= 0.1353\\ldots = 0.135$ (3 s.f.)']},
    {id: 'q2', calc: false, level: 1,
      prompt: 'Faults occur at random in a cable at an average rate of $5$ per hour of use. Find the mean number of faults in $90$ minutes.',
      answer: {type: 'number', value: 7.5},
      hint: 'Change $90$ minutes into hours, then multiply the rate by the time.',
      solution: ['$90$ minutes $= 1.5$ hours.', '$\\lambda = 5 \\times 1.5 = 7.5$']},
    {id: 'q3', calc: false, level: 1,
      prompt: 'Which of these counts is most likely to be modelled well by a Poisson distribution?',
      answer: {type: 'mcq', correct: 1,
        choices: [
          'The number of heads in $20$ tosses of a fair coin.',
          'The number of emails arriving in an inbox in one hour, at a steady average rate, with senders unrelated to each other.',
          'The number of trains arriving at a station that runs a strict timetable.',
          'The number of cars passing a school gate between 8 am and 9 am, when almost all arrive in the last ten minutes.'],
        why: {
          0: 'There is a fixed number of trials ($20$) with two outcomes: that is binomial, not Poisson.',
          2: 'Trains on a timetable are not random: the events are scheduled, not independent.',
          3: 'The rate is not constant: it surges near the end, so the constant-rate condition fails.'}},
      hint: 'Ask three questions: are the events random, independent, and at a constant average rate?',
      solution: ['Emails from unrelated senders arrive singly, independently and at a steady rate.', 'The coin tosses are binomial, the timetable is not random, and the school gate rate is not constant.']},
    {id: 'q4', calc: false, level: 1,
      prompt: 'The variable $X$ has a Poisson distribution with mean $16$. Find the standard deviation of $X$.',
      answer: {type: 'number', value: 4},
      hint: 'What is the variance of a Poisson variable? Then take the square root.',
      solution: ['For a Poisson variable, $\\text{Var}(X) = \\text{E}(X) = 16$.', '$\\text{sd} = \\sqrt{16} = 4$']},
    {id: 'q5', level: 1, calc: true,
      prompt: 'Given that $X \\sim \\text{Po}(3)$, find $P(X = 2)$, correct to 3 significant figures.',
      answer: {type: 'number', value: pmf(3, 2), sf: 3},
      hint: 'Put $\\lambda = 3$ and $r = 2$ into the formula. Remember $2! = 2$.',
      solution: ['$P(X = 2) = \\dfrac{e^{-3} \\times 3^2}{2!} = 4.5\\,e^{-3}$', '$= 0.2240\\ldots = 0.224$ (3 s.f.)']},

    {id: 'q6', level: 2, calc: true,
      prompt: 'Given that $X \\sim \\text{Po}(1.5)$, find $P(X \\le 2)$, correct to 3 significant figures.',
      answer: {type: 'number', value: cdf(1.5, 2), sf: 3},
      hint: '"At most $2$" means $X = 0$, $X = 1$ or $X = 2$. Find the three probabilities and add.',
      solution: ['$P(0) = e^{-1.5}$, $P(1) = 1.5e^{-1.5}$, $P(2) = \\dfrac{1.5^2}{2}e^{-1.5} = 1.125e^{-1.5}$', '$P(X \\le 2) = e^{-1.5}(1 + 1.5 + 1.125) = 3.625 \\times 0.22313\\ldots = 0.809$ (3 s.f.)']},
    {id: 'q7', level: 2, calc: true,
      prompt: 'Given that $X \\sim \\text{Po}(4)$, find $P(X \\ge 3)$, correct to 3 significant figures.',
      answer: {type: 'number', value: 1 - cdf(4, 2), sf: 3},
      hint: 'There are infinitely many values from $3$ upwards. Which values are left out? Use the complement of those.',
      solution: ['$P(X \\ge 3) = 1 - P(X \\le 2)$', '$P(X \\le 2) = e^{-4}(1 + 4 + 8) = 13e^{-4} = 0.23810\\ldots$', '$P(X \\ge 3) = 1 - 0.23810 = 0.762$ (3 s.f.)']},
    {id: 'q8', level: 2, calc: true,
      prompt: 'Cars pass a point on a road at random at an average rate of $12$ per hour. Find the probability that exactly $3$ cars pass in a $10$-minute period, correct to 3 significant figures.',
      answer: {type: 'number', value: pmf(2, 3), sf: 3},
      hint: '$10$ minutes is one sixth of an hour. Find $\\lambda$ for $10$ minutes before using the formula.',
      solution: ['$\\lambda = 12 \\times \\tfrac{10}{60} = 2$, so $X \\sim \\text{Po}(2)$.', '$P(X = 3) = \\dfrac{e^{-2} \\times 2^3}{3!} = \\dfrac{4}{3}e^{-2} = 0.180$ (3 s.f.)']},
    {id: 'q9', level: 2, calc: true,
      prompt: 'The independent random variables $X \\sim \\text{Po}(2)$ and $Y \\sim \\text{Po}(3)$ are given. Find $P(X + Y = 4)$, correct to 3 significant figures.',
      answer: {type: 'number', value: pmf(5, 4), sf: 3},
      hint: 'What is the distribution of the sum of two independent Poisson variables?',
      solution: ['$X + Y \\sim \\text{Po}(2 + 3) = \\text{Po}(5)$.', '$P(X + Y = 4) = \\dfrac{e^{-5} \\times 5^4}{4!} = \\dfrac{625}{24}e^{-5} = 0.175$ (3 s.f.)']},
    {id: 'q10', calc: false, level: 2,
      prompt: 'Which of these binomial distributions can be approximated reasonably by a Poisson distribution?',
      answer: {type: 'mcq', correct: 2,
        choices: ['$\\text{B}(40,\\ 0.05)$', '$\\text{B}(100,\\ 0.4)$', '$\\text{B}(200,\\ 0.02)$', '$\\text{B}(300,\\ 0.5)$'],
        why: {
          0: '$p$ is small but $n = 40$ is not above $50$, so $n$ is not large enough.',
          1: '$n$ is large but $p = 0.4$ is not small: $np = 40$, far above $5$.',
          3: '$n$ is large but $p = 0.5$ is not small: $np = 150$, far above $5$.'}},
      hint: 'You need $n > 50$ and $np < 5$ (so $p$ is small). Work out $np$ for each.',
      solution: ['$\\text{B}(200, 0.02)$ has $n = 200 > 50$ and $np = 4 < 5$.', 'The others fail: $n = 40$ is too small, or $np = 40$ and $np = 150$ are far too big.']},

    {id: 'q11', level: 3, calc: true,
      prompt: 'Flaws occur at random in a roll of cloth at an average rate of $0.8$ per square metre. Find the probability that a $3$ m² piece of cloth has no flaws, correct to 3 significant figures.',
      answer: {type: 'number', value: Math.exp(-2.4), sf: 3},
      hint: 'First find the mean number of flaws in $3$ m². "No flaws" is the case $r = 0$.',
      solution: ['$\\lambda = 0.8 \\times 3 = 2.4$, so $X \\sim \\text{Po}(2.4)$.', '$P(X = 0) = e^{-2.4} = 0.0907$ (3 s.f.)']},
    {id: 'q12', level: 3, calc: true,
      prompt: 'The random variable $X$ has the distribution $\\text{B}(120,\\ 0.03)$. Use a suitable approximation to estimate $P(X \\le 2)$, correct to 3 significant figures.',
      answer: {type: 'number', value: cdf(3.6, 2), sf: 3},
      hint: '$n$ is large and $p$ is small. Which Poisson distribution has the same mean as this binomial?',
      solution: ['$n = 120 > 50$ and $np = 3.6 < 5$, so $X \\approx \\text{Po}(3.6)$.', '$P(X \\le 2) = e^{-3.6}\\left(1 + 3.6 + \\dfrac{3.6^2}{2}\\right) = e^{-3.6}(11.08) = 0.303$ (3 s.f.)']},
    {id: 'q13', level: 3, calc: true,
      prompt: 'The random variable $X \\sim \\text{Po}(20)$. Use a normal approximation, with a continuity correction, to estimate $P(X > 25)$. Give your answer correct to 3 decimal places.',
      answer: {type: 'number', value: 0.10938, dp: 3},
      hint: '$X > 25$ means $X \\ge 26$ for whole numbers: the bar for $26$ begins at $25.5$. The approximating normal has mean $20$ and variance $20$.',
      solution: ['$\\lambda = 20 > 15$, so $X \\approx Y \\sim N(20, 20)$.', '$P(X > 25) = P(X \\ge 26) \\approx P(Y > 25.5)$', '$z = \\dfrac{25.5 - 20}{\\sqrt{20}} = 1.230$, so the probability is $1 - \\Phi(1.230) = 0.109$ (3 d.p.)']},
    {id: 'q14', calc: false, level: 3,
      prompt: 'The random variable $X \\sim \\text{Po}(\\lambda)$ is such that $P(X = 3) = 2 \\times P(X = 4)$. Find the value of $\\lambda$.',
      answer: {type: 'number', value: 2},
      hint: 'Write each side with the formula. The factor $e^{-\\lambda}$ appears on both sides, so it cancels. Then divide by the common powers of $\\lambda$.',
      solution: ['$\\dfrac{e^{-\\lambda}\\lambda^3}{6} = 2 \\times \\dfrac{e^{-\\lambda}\\lambda^4}{24}$', 'Cancel $e^{-\\lambda}\\lambda^3$: $\\dfrac{1}{6} = \\dfrac{2\\lambda}{24} = \\dfrac{\\lambda}{12}$', '$\\lambda = 2$']},
    {id: 'q15', level: 3, calc: true,
      prompt: 'On a road, cars pass a counter at random at an average rate of $2.5$ per minute and, independently, lorries at an average rate of $0.5$ per minute. Find the probability that exactly $4$ vehicles (cars and lorries together) pass in one minute, correct to 3 significant figures.',
      answer: {type: 'number', value: pmf(3, 4), sf: 3},
      hint: 'Cars and lorries are independent Poisson counts. What distribution does the total have, and what is its mean?',
      solution: ['Total vehicles $T \\sim \\text{Po}(2.5 + 0.5) = \\text{Po}(3)$.', '$P(T = 4) = \\dfrac{e^{-3} \\times 3^4}{4!} = 3.375\\,e^{-3} = 0.168$ (3 s.f.)']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Scale a rate to an interval: find the mean (or the variance, which is the same number)
      id: 'g-mean', level: 1,
      make(r) {
        const ctx = r.pick([
          {intro: R => `Customers arrive at a small shop at random, at an average rate of $${R}$ per hour.`, units: 'hours', X: 'customers arriving'},
          {intro: R => `Typing errors occur at random in a long report, at an average rate of $${R}$ per page.`, units: 'pages', X: 'typing errors'},
          {intro: R => `Cars pass a speed camera at random, at an average rate of $${R}$ per minute.`, units: 'minutes', X: 'cars passing'},
          {intro: R => `Flaws occur at random in a roll of cloth, at an average rate of $${R}$ per square metre.`, units: 'square metres', X: 'flaws'}
        ]);
        const R = r.pick([0.5, 1.5, 2, 2.5, 3, 4]), t = r.pick([2, 3, 4, 5, 6, 8]), lam = roundTo(R * t, 2);
        const ask = r.pick(['mean', 'variance']);
        return {
          level: 1, calc: false,
          prompt: `${ctx.intro(tex.num(R))} Let $X$ be the number of ${ctx.X} in $${t}$ ${ctx.units}. Find the ${ask} of $X$.`,
          answer: {type: 'number', value: lam},
          hint: ask === 'mean' ? `Multiply the rate by the length of the interval, $${t}$ ${ctx.units}.` : 'For a Poisson variable the variance equals the mean. Find the mean for the whole interval first.',
          solution: [`$\\lambda = ${tex.num(R)} \\times ${t} = ${tex.num(lam)}$`, ask === 'mean' ? `$\\text{E}(X) = ${tex.num(lam)}$` : `$\\text{Var}(X) = \\text{E}(X) = \\lambda = ${tex.num(lam)}$`]
        };
      }
    },
    {
      // P(X = k) straight from the formula, with a chart
      id: 'g-exact', level: 1,
      make(r) {
        const lam = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), k = r.int(0, 3), v = r.pick(['X', 'N', 'Y']);
        const p = pmf(lam, k);
        const num = k === 0 ? '1' : k === 1 ? tex.num(lam) : `${tex.num(lam)}^{${k}}`;
        return {
          level: 1, calc: true,
          prompt: `The random variable $${v} \\sim \\text{Po}(${tex.num(lam)})$ is modelled as shown on the chart. Find $P(${v} = ${k})$, correct to 3 significant figures.`,
          figure: poFigure(lam, 8, k),
          answer: {type: 'number', value: p, sf: 3},
          hint: `Put $\\lambda = ${tex.num(lam)}$ and $r = ${k}$ into $\\dfrac{e^{-\\lambda}\\lambda^r}{r!}$.`,
          solution: [`$P(${v} = ${k}) = \\dfrac{e^{-${tex.num(lam)}} \\times ${num}}{${k}!}$`, `$= ${d4(p)}\\ldots$, so $${s3(p)}$ (3 s.f.)`]
        };
      }
    },
    {
      // At most / at least / more than / fewer than: choose between adding terms and the complement
      id: 'g-cum', level: 2,
      make(r) {
        let lam, k, kind, p;
        do {
          lam = r.pick([1.5, 2, 2.5, 3, 4, 5]); k = r.int(2, 4); kind = r.pick(['le', 'ge', 'gt', 'lt']);
          const m = kind === 'le' || kind === 'gt' ? k : k - 1;
          p = kind === 'le' || kind === 'lt' ? cdf(lam, m) : 1 - cdf(lam, m);
        } while (p < 0.03 || p > 0.97);
        const m = kind === 'le' || kind === 'gt' ? k : k - 1;
        const sym = {le: '\\le', ge: '\\ge', gt: '>', lt: '<'}[kind];
        const words = {le: 'at most', ge: 'at least', gt: 'more than', lt: 'fewer than'}[kind];
        const sumLine = `$P(X \\le ${m}) = ${em(lam)}\\left(${series(lam, m)}\\right) = ${d4(cdf(lam, m))}$`;
        const direct = kind === 'le' || kind === 'lt';
        const lst = m === 0 ? '$0$' : m === 1 ? '$0$ and $1$' : m <= 3 ? `${Array.from({length: m}, (_, i) => `$${i}$`).join(', ')} and $${m}$` : `$0, 1, \\dots, ${m}$`;
        return {
          level: 2, calc: true,
          prompt: `Given that $X \\sim \\text{Po}(${tex.num(lam)})$, find the probability that $X$ is ${words} $${k}$, that is $P(X ${sym} ${k})$. Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: p, sf: 3},
          hint: direct
            ? `Which whole numbers satisfy the inequality? Add the probability of each one (or use the cumulative function).`
            : `The values satisfying the inequality go on for ever, so find the probability of the values that do not, and subtract from $1$.`,
          solution: direct
            ? [kind === 'le' ? `Add the probabilities of ${lst}.` : `$X ${sym} ${k}$ means $X \\le ${m}$ for whole numbers.`, sumLine, `$P(X ${sym} ${k}) = ${s3(p)}$ (3 s.f.)`]
            : [kind === 'ge' ? `Use the complement: everything except ${lst}, so $P = 1 - P(X \\le ${m})$.` : `$X ${sym} ${k}$ means $X \\ge ${m + 1}$, so $P = 1 - P(X \\le ${m})$.`, sumLine, `$P(X ${sym} ${k}) = 1 - ${d4(cdf(lam, m))} = ${s3(p)}$ (3 s.f.)`]
        };
      }
    },
    {
      // A rate per unit, a different interval: rescale lambda, then use the formula (or a complement)
      id: 'g-context', level: 2,
      make(r) {
        const ctx = r.pick([
          {intro: R => `Customers arrive at a bakery at random, at an average rate of $${R}$ per hour.`, periods: 'time', ev: (k, p) => `the number of customers arriving in ${p} is exactly $${k}$`, atl: p => `at least one customer arrives in ${p}`},
          {intro: R => `A help line receives calls at random, at an average rate of $${R}$ per hour.`, periods: 'time', ev: (k, p) => `the number of calls received in ${p} is exactly $${k}$`, atl: p => `at least one call is received in ${p}`},
          {intro: R => `Faults occur at random along a long cable, at an average rate of $${R}$ per kilometre.`, periods: 'length', ev: (k, p) => `the number of faults in a length of ${p} is exactly $${k}$`, atl: p => `there is at least one fault in a length of ${p}`}
        ]);
        const periods = ctx.periods === 'time'
          ? [{txt: '30 minutes', f: 0.5}, {txt: '90 minutes', f: 1.5}, {txt: '2 hours', f: 2}, {txt: '15 minutes', f: 0.25}]
          : [{txt: '$0.5$ km', f: 0.5}, {txt: '$1.5$ km', f: 1.5}, {txt: '$2$ km', f: 2}, {txt: '$0.25$ km', f: 0.25}];
        let R, per, lam, k, kind, p;
        do {
          R = r.pick([2, 3, 4, 6, 8]); per = r.pick(periods); lam = roundTo(R * per.f, 3);
          kind = r.pick(['eq', 'eq', 'atl']); k = r.int(0, 3); p = kind === 'eq' ? pmf(lam, k) : 1 - Math.exp(-lam);
        } while (lam < 1 || lam > 5 || p < 0.04 || p > 0.97);
        const period = ctx.periods === 'time' ? `$${per.txt.split(' ')[0]}$ ${per.txt.split(' ')[1]}` : per.txt;
        const q = kind === 'eq' ? `Find the probability that ${ctx.ev(k, period)}.` : `Find the probability that ${ctx.atl(period)}.`;
        const num = k === 0 ? '1' : k === 1 ? tex.num(lam) : `${tex.num(lam)}^{${k}}`;
        return {
          level: 2, calc: true,
          prompt: `${ctx.intro(R)} ${q} Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: p, sf: 3},
          hint: kind === 'eq' ? 'The rate is for a different interval from the one asked about. Rescale to get $\\lambda$ first, then use the formula.' : 'Rescale the rate to the interval asked about. "At least one" is everything except zero: use the complement.',
          solution: [`$\\lambda = ${R} \\times ${tex.num(per.f)} = ${tex.num(lam)}$`,
            kind === 'eq' ? `$P(X = ${k}) = \\dfrac{e^{-${tex.num(lam)}} \\times ${num}}{${k}!} = ${d4(p)}\\ldots$` : `$P(X \\ge 1) = 1 - P(X = 0) = 1 - e^{-${tex.num(lam)}} = 1 - ${d4(Math.exp(-lam))}\\ldots$`,
            `Probability $= ${s3(p)}$ (3 s.f.)`]
        };
      }
    },
    {
      // Sum of two independent Poisson variables
      id: 'g-sum', level: 3,
      make(r) {
        let a, b, k, kind, p, lam;
        do {
          a = r.pick([0.5, 1, 1.5, 2, 2.5, 3]); b = r.pick([0.5, 1, 1.5, 2, 2.5, 3]);
          lam = roundTo(a + b, 2); k = r.int(1, 5); kind = r.pick(['eq', 'le']);
          p = kind === 'eq' ? pmf(lam, k) : cdf(lam, k);
        } while (p < 0.04 || p > 0.97);
        const ctx = r.chance(0.5);
        const ev = kind === 'eq' ? `exactly $${k}$` : `at most $${k}$`;
        const prompt = ctx
          ? `Emails arrive in an office at random at an average rate of $${tex.num(a)}$ per minute, and, independently, phone calls arrive at random at an average rate of $${tex.num(b)}$ per minute. Find the probability that ${ev} messages in total (emails and calls together) arrive in one minute, correct to 3 significant figures.`
          : `The independent random variables $X \\sim \\text{Po}(${tex.num(a)})$ and $Y \\sim \\text{Po}(${tex.num(b)})$ are given. Find $P(X + Y ${kind === 'eq' ? '=' : '\\le'} ${k})$, correct to 3 significant figures.`;
        const calcLine = kind === 'eq'
          ? `$P(T = ${k}) = \\dfrac{e^{-${tex.num(lam)}} \\times ${pwr(lam, k)}}{${k}!} = ${s3(p)}$ (3 s.f.)`
          : `$P(T \\le ${k}) = ${em(lam)}\\left(${series(lam, k)}\\right) = ${s3(p)}$ (3 s.f.)`;
        return {
          level: 3, calc: true,
          prompt,
          answer: {type: 'number', value: p, sf: 3},
          hint: 'Independent Poisson variables add: what is the distribution of the total, and what is its mean?',
          solution: [`Let $T$ be the total. $T \\sim \\text{Po}(${tex.num(a)} + ${tex.num(b)}) = \\text{Po}(${tex.num(lam)})$.`, calcLine]
        };
      }
    },
    {
      // Poisson approximation to a binomial
      id: 'g-binapprox', level: 3,
      make(r) {
        let n, pr, lam, k, kind, p;
        do {
          n = r.pick([60, 80, 100, 120, 150, 200, 250]); pr = r.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04]);
          lam = roundTo(n * pr, 2); k = r.int(1, 4); kind = r.pick(['eq', 'le']);
          p = kind === 'eq' ? pmf(lam, k) : cdf(lam, k);
        } while (roundTo(lam, 1) !== lam || lam < 1.5 || lam > 4.5 || p < 0.05);
        const v = r.pick(['X', 'W']);
        const target = kind === 'eq' ? `$P(${v} = ${k})$` : `$P(${v} \\le ${k})$`;
        return {
          level: 3, calc: true,
          prompt: `The random variable $${v} \\sim \\text{B}(${n},\\ ${tex.num(pr)})$. Use a suitable approximation to estimate ${target}, correct to 3 significant figures.`,
          answer: {type: 'number', value: p, sf: 3},
          hint: `Check that $n$ is large and $np$ is small. Then use a Poisson distribution with mean equal to the binomial mean.`,
          solution: [`$n = ${n} > 50$ and $np = ${n} \\times ${tex.num(pr)} = ${tex.num(lam)} < 5$, so $${v} \\approx \\text{Po}(${tex.num(lam)})$.`,
            kind === 'eq' ? `$P(${v} = ${k}) = \\dfrac{e^{-${tex.num(lam)}} \\times ${pwr(lam, k)}}{${k}!} = ${s3(p)}$ (3 s.f.)` : `$P(${v} \\le ${k}) = ${em(lam)}\\left(${series(lam, k)}\\right) = ${s3(p)}$ (3 s.f.)`]
        };
      }
    },
    {
      // Find lambda from a ratio of two probabilities
      id: 'g-ratio', level: 3,
      make(r) {
        const k = r.int(1, 3), c = r.pick([0.5, 1, 1.5, 2]), lam = roundTo(c * (k + 1), 2);
        const rhs = c === 1 ? `P(X = ${k})` : `${tex.num(c)} \\times P(X = ${k})`;
        return {
          level: 3, calc: false,
          prompt: `The random variable $X \\sim \\text{Po}(\\lambda)$, where $\\lambda > 0$, is such that $P(X = ${k + 1}) = ${rhs}$. Find the value of $\\lambda$.`,
          answer: {type: 'number', value: lam},
          hint: `Write both probabilities with the formula and divide: what is $\\dfrac{P(X = ${k + 1})}{P(X = ${k})}$ in terms of $\\lambda$?`,
          solution: [`$\\dfrac{P(X = ${k + 1})}{P(X = ${k})} = \\dfrac{e^{-\\lambda}\\lambda^{${k + 1}}/${k + 1}!}{e^{-\\lambda}${k === 1 ? '\\lambda' : `\\lambda^{${k}}`}/${k}!} = \\dfrac{\\lambda}{${k + 1}}$`, `$\\dfrac{\\lambda}{${k + 1}} = ${tex.num(c)}$`, `$\\lambda = ${tex.num(c)} \\times ${k + 1} = ${tex.num(lam)}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Random events',
        layout: 'split',
        figure: {view: [-0.6, 9.6, 0, 0.32], axes: true, grid: true, ticks: [1, 0.1], axisLabels: ['r', 'P(X = r)']},
        beats: [
          {say: 'Calls reach a help line at random, about two an hour. Some hours there are none, some hours there are five.',
            do: [{title: 'Counting random events'}, {text: 'A help line: on average $2$ calls per hour'}]},
          {say: 'Record the number of calls in lots of hours and a pattern appears. These bars show how likely each count is.',
            do: [{draw: {bars: poBars(2, 10), id: 'b', color: 'blue'}}]},
          {say: 'This is the Poisson distribution. It counts how many random events fall in a fixed interval.',
            do: [{math: 'X \\sim \\text{Po}(\\lambda)', id: 'po', note: '$\\lambda$ is the average count'}]},
          {say: 'It needs three conditions. Events happen singly, independently, and at a constant average rate.',
            do: [{list: ['Singly', 'Independently', 'Constant average rate']}]},
          {say: 'A strict timetable fails the test, and so does a rush hour where the rate keeps changing.',
            do: [{text: 'Not Poisson: timetables, rush hours', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'The formula',
        layout: 'split',
        figure: {view: [-0.6, 9.6, 0, 0.32], axes: true, grid: true, ticks: [1, 0.1], axisLabels: ['r', 'P(X = r)']},
        beats: [
          {say: 'The chance of exactly r events is e to the minus lambda, times lambda to the r, all over r factorial.',
            do: [{title: 'The formula'}, {math: 'P(X = r) = \\dfrac{e^{-\\lambda}\\lambda^{r}}{r!}', id: 'f'}, {draw: {bars: poBars(2, 10), id: 'b', color: 'blue'}}]},
          {say: 'Take lambda equal to two and r equal to zero. Anything to the power zero is one, so the answer is just e to the minus two.',
            do: [{math: 'P(X = 0) = e^{-2} = 0.135', id: 'p0'}, {draw: {bars: {values: [roundTo(pmf(2, 0), 4)], x0: 0}, id: 'h0', color: 'pink'}}]},
          {say: 'Now r equals two. Two squared over two factorial is two, so the chance is two e to the minus two.',
            do: [{fade: 'h0'}, {math: 'P(X = 2) = \\dfrac{2^2}{2!}e^{-2} = 2e^{-2} = 0.271', id: 'p2'}, {draw: {bars: {values: [roundTo(pmf(2, 2), 4)], x0: 2}, id: 'h2', color: 'pink'}}]}
        ]
      },
      {
        chapter: 'Mean, variance and the interval',
        layout: 'split',
        figure: {view: [-0.6, 13.6, 0, 0.32], axes: true, grid: true, ticks: [1, 0.1], axisLabels: ['r', 'P(X = r)']},
        beats: [
          {say: 'Here is a neat fact. For a Poisson variable, the mean and the variance are both lambda.',
            do: [{title: 'Mean and variance'}, {draw: {bars: poBars(2, 14), id: 'b', color: 'blue'}}, {math: '\\text{E}(X) = \\lambda', id: 'e'}, {math: '\\text{Var}(X) = \\lambda', id: 'v'}]},
          {say: 'Lambda must match the interval. Two an hour means six in three hours.',
            do: [{clear: 'figure'}, {math: '\\lambda = 2 \\times 3 = 6', id: 'l', note: 'three hours'}, {draw: {bars: poBars(6, 14), id: 'b6', color: 'green'}}]},
          {say: 'Compared with mean two, these bars sit further right and are more spread out, because the variance is six as well.',
            do: [{text: 'mean $6$, variance $6$', tone: 'accent'}]},
          {say: 'So the first job in every question is to find lambda for the interval you are asked about.',
            do: [{text: 'Step one: find $\\lambda$ for the interval', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'Cars pass a camera at random, four an hour. Find the probability that at least two pass in thirty minutes.',
            do: [{title: 'At least two cars'}, {text: 'Rate $4$ per hour. Find $P(\\text{at least } 2)$ in $30$ minutes.'}]},
          {say: 'Thirty minutes is half an hour, so lambda is two.',
            do: [{math: '\\lambda = 4 \\times \\tfrac{1}{2} = 2', id: 'lam'}]},
          {say: 'At least two means two, three, four, and on for ever. Far too many terms.',
            do: [{math: 'P(X \\ge 2) = P(2) + P(3) + P(4) + \\dots', id: 'inf', note: 'never ends'}]},
          {say: 'So use the complement. One, minus the chance of zero or one.',
            do: [{strike: 'inf'}, {math: 'P(X \\ge 2) = 1 - \\left[P(0) + P(1)\\right]', id: 'comp'}]},
          {say: 'P of zero is e to the minus two. P of one is two e to the minus two.',
            do: [{math: 'P(0) = e^{-2}, \\quad P(1) = 2e^{-2}', id: 'pp'}]},
          {say: 'Together, three e to the minus two, which is about zero point four zero six. One minus that is zero point five nine four.',
            do: [{math: '= 1 - 3e^{-2} = 0.594', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Lambda is three. Find the chance of exactly one event.',
            do: [{clear: 'board'}, {math: 'X \\sim \\text{Po}(3)', id: 'tq'}, {try: 'Find $P(X = 1)$ to 3 s.f.', seconds: 8}]},
          {say: 'Lambda to the one is three, so the answer is three e to the minus three: zero point one four nine.',
            do: [{answer: '$P(X = 1) = 3e^{-3} = 0.149$'}]}
        ]
      },
      {
        chapter: 'Approximating a binomial',
        layout: 'split',
        figure: {view: [-0.6, 7.6, 0, 0.32], axes: true, grid: true, ticks: [1, 0.1], axisLabels: ['r', 'P(X = r)']},
        beats: [
          {say: 'Take a binomial with a hundred trials and chance zero point zero two of success. These blue bars are its probabilities.',
            do: [{title: 'Binomial to Poisson'}, {math: 'X \\sim \\text{B}(100,\\ 0.02)', id: 'bin'}, {draw: {bars: binBars(100, 0.02, 8, 0.2, 0.35), id: 'bb', color: 'blue'}}]},
          {say: 'Now lay a Poisson with the same mean, np equals two, beside it. The pink bars are almost identical.',
            do: [{math: 'np = 100 \\times 0.02 = 2', id: 'np'}, {draw: {bars: poBars(2, 8, 0.6, 0.35), id: 'pb', color: 'pink'}}]},
          {say: 'This works when n is large, over fifty, and p is small, so that n p is under five.',
            do: [{list: ['$n > 50$', '$np < 5$']}]},
          {say: 'Then the binomial is close to a Poisson with mean np. Use n p, never p on its own.',
            do: [{math: 'X \\approx \\text{Po}(np)', id: 'ap'}, {box: 'ap'}]}
        ]
      },
      {
        chapter: 'Large lambda',
        layout: 'split',
        figure: {view: [4, 36, 0, 0.11], axes: true, grid: true, ticks: [4, 0.05], axisLabels: ['r', 'P(X = r)']},
        beats: [
          {say: 'When lambda is large, over fifteen, the bars form a bell. Here lambda is twenty.',
            do: [{title: 'Large lambda'}, {draw: {bars: {values: Array.from({length: 33}, (_, r) => roundTo(pmf(20, r + 4), 4)), x0: 4}, id: 'b20', color: 'blue'}}]},
          {say: 'A normal curve with mean twenty and variance twenty fits it well.',
            do: [{draw: {fn: '0.0892*exp(-(x-20)^2/40)', id: 'nc', color: 'yellow'}}, {math: 'X \\approx N(20, 20)', id: 'nm'}]},
          {say: 'To find the chance that X is more than twenty five, count from the edge of the bar for twenty six, at twenty five and a half.',
            do: [{draw: {seg: [[25.5, 0], [25.5, 0.1]], id: 'cc', color: 'pink', dashed: true}}, {math: 'P(X > 25) \\approx P(Y > 25.5)', id: 'cont', note: 'continuity correction'}]}
        ]
      },
      {
        chapter: 'Adding counts, exam style',
        layout: 'board',
        beats: [
          {say: 'Two independent Poisson counts add to a Poisson. Calls with mean two plus emails with mean three give mean five.',
            do: [{title: 'Adding counts'}, {math: 'X \\sim \\text{Po}(2), \\quad Y \\sim \\text{Po}(3)', id: 'xy'}, {math: 'X + Y \\sim \\text{Po}(5)', id: 'sum'}]},
          {say: 'So the chance of exactly four in total is five to the four over four factorial, times e to the minus five. About zero point one seven five.',
            do: [{math: 'P(X + Y = 4) = \\dfrac{5^4}{4!}e^{-5} = 0.175', id: 'p4'}, {box: 'p4'}]},
          {say: 'Two percent of bolts are faulty. A box has a hundred and fifty. Estimate the chance of at most two faulty.',
            do: [{clear: 'board'}, {title: 'Exam style'}, {text: '$X \\sim \\text{B}(150,\\ 0.02)$. Estimate $P(X \\le 2)$.'}]},
          {say: 'The number of trials is large and p is small, so use a Poisson with mean np, which is three.',
            do: [{math: 'n = 150 > 50, \\quad np = 3 < 5', id: 'c'}, {math: 'X \\approx \\text{Po}(3)', id: 'po3'}]},
          {say: 'At most two means zero, one or two. Take out the common e to the minus three.',
            do: [{math: 'P(X \\le 2) = e^{-3}\\left(1 + 3 + 4.5\\right)', id: 'sum2'}]},
          {say: 'Eight and a half e to the minus three: about zero point four two three.',
            do: [{math: '= 8.5e^{-3} = 0.423', id: 'fin'}, {box: 'fin'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Mistake one: forgetting to scale. Two an hour is not lambda equals two for three hours.',
            do: [{title: 'Watch out'}, {math: 'P(X = 0) = e^{-2}', id: 'w1', note: 'wrong for $3$ hours'}, {strike: 'w1'}, {math: '\\lambda = 6:\\quad P(X = 0) = e^{-6}', id: 'r1'}]},
          {say: 'Mistake two: an off by one slip. At least three is one minus the chance of at most two.',
            do: [{math: 'P(X \\ge 3) = 1 - P(X \\le 3)', id: 'w2', note: 'wrong'}, {strike: 'w2'}, {math: 'P(X \\ge 3) = 1 - P(X \\le 2)', id: 'r2'}]},
          {say: 'Mistake three: using p as the mean. The Poisson mean is n times p.',
            do: [{math: 'B(100, 0.02) \\approx \\text{Po}(0.02)', id: 'w3', note: 'wrong'}, {strike: 'w3'}, {math: 'B(100, 0.02) \\approx \\text{Po}(2)', id: 'r3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.6, 9.6, 0, 0.32], axes: true, grid: true, ticks: [1, 0.1], axisLabels: ['r', 'P(X = r)']},
        beats: [
          {say: 'Recap. Random, single, independent events at a constant rate give a Poisson count. Find lambda for the interval first.',
            do: [{title: 'Recap'}, {draw: {bars: poBars(2, 10), id: 'b', color: 'blue'}}, {math: 'P(X = r) = \\dfrac{e^{-\\lambda}\\lambda^r}{r!}', id: 'f'}]},
          {say: 'Mean and variance are both lambda. For at least, use the complement.',
            do: [{math: '\\text{E}(X) = \\text{Var}(X) = \\lambda', id: 'mv'}]},
          {say: 'Independent Poissons add, and a binomial with n large and p small is close to Poisson with mean n p.',
            do: [{math: 'X + Y \\sim \\text{Po}(\\lambda + \\mu)', id: 'ad'}, {math: 'B(n, p) \\approx \\text{Po}(np)', id: 'ba'}]}
        ]
      }
    ]
  }
};
