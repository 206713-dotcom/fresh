// Hypothesis tests and decision errors (9709 Paper 6, section 6.5): H0/H1, one- and two-tailed tests, significance level,
// p-value / critical region for a single observation from a binomial or Poisson distribution (direct evaluation; the
// normal approximation is left to the normal-approximation practice in al-s1-normal), a test of a population mean
// (normal, known variance), and Type I / Type II errors. The Poisson distribution itself belongs to al-s2-poisson.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
/** Sum of C(n, i) for i in [from, to]: the numerator of a probability for a fair coin (p = 0.5). */
const csum = (n, from, to) => { let s = 0; for (let i = from; i <= to; i++) s += choose(n, i); return s; };
const poisPmf = (l, k) => { let f = 1; for (let i = 2; i <= k; i++) f *= i; return Math.exp(-l) * l ** k / f; };
const poisCdf = (l, k) => { let s = 0; for (let i = 0; i <= k; i++) s += poisPmf(l, i); return s; };
/** Value to 3 significant figures, as a string. */
const s3 = x => String(Number(x.toPrecision(3)));
/** Φ(−z) for the few z used in the Type II generator. */
const PHI_NEG = {0.5: 0.308538, 1: 0.158655, 1.5: 0.0668072, 2: 0.0227501};

export default {
  id: 'al-s2-testing',
  title: 'Hypothesis tests and decision errors',
  unit: 'al-stat2',
  tier: 'stat2',
  requires: ['al-s2-sampling', 'al-s2-poisson'],
  syllabus: {'9709': ['6.5']},
  summary: 'Choose a tail, compare a p-value with the significance level, find critical regions and understand Type I and Type II errors.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Is a coin really fair when it lands heads nine times in ten? Is a new process really faster? A hypothesis test turns a hunch into a decision, and tells you exactly how likely it is that you are fooled by luck.',
    sections: [
      {
        title: 'The language of a test',
        body: [
          'A test starts by assuming that nothing has changed. That assumption is the **null hypothesis**, $H_0$, and it always gives the parameter one exact value, such as $H_0: p = 0.5$. The **alternative hypothesis**, $H_1$, says what we are looking for. If we only care about an increase, $H_1: p > 0.5$ is **one-tailed**; if any change counts, $H_1: p \\ne 0.5$ is **two-tailed**.',
          'Before looking at the data we choose a **significance level**, usually $5\\%$. It is the line between "this could easily be luck" and "this would be very surprising if $H_0$ were true".',
          'The **p-value** is the probability, assuming $H_0$ is true, of a result at least as extreme as the one observed, counting the tail that $H_1$ points to. If the p-value is at most the significance level, reject $H_0$; otherwise do not reject it.'
        ],
        formula: '\\text{p-value} \\le \\alpha \\ \\Rightarrow \\ \\text{reject } H_0',
        tip: 'Decide the tail from the **wording**: "increased", "more than" and "better" point up; "reduced" and "fewer" point down; "changed" or "different" means two tails.'
      },
      {
        title: 'One observation: binomial and Poisson',
        body: [
          'If the data is a single count $X$, then under $H_0$ it has a known distribution such as $X \\sim \\text{B}(n, p_0)$ or $X \\sim \\text{Po}(\\lambda_0)$. The p-value is a tail probability found by direct evaluation: an upper tail is $P(X \\ge k) = 1 - P(X \\le k - 1)$, a lower tail is $P(X \\le k)$.',
          'The tail **includes the observed value**. The chance of getting exactly the observed value says nothing useful: every single outcome is unlikely.',
          'In a **two-tailed** test the significance level is shared between the two tails, so each tail has probability at most $\\alpha / 2$. (When you compute a p-value, double the tail instead; the decision is the same.)'
        ],
        formula: 'H_0: p = p_0,\\quad X \\sim \\text{B}(n, p_0),\\quad \\text{p-value} = P(X \\ge k)\\ \\text{or}\\ P(X \\le k)',
        tip: 'Sense check: if the observed count is on the side of $H_1$ but close to what $H_0$ predicts, the p-value is large and you cannot reject.'
      },
      {
        title: 'Critical regions and a test of the mean',
        body: [
          'Instead of one result, you can find the **critical region** (rejection region) in advance: the set of values that lead to rejection. For a discrete variable take the largest tail with probability at most $\\alpha$. The remaining values form the **acceptance region**.',
          'To test a population mean, with $X \\sim \\text{N}(\\mu, \\sigma^2)$ known (or $n$ large), the sample mean has $\\bar X \\sim \\text{N}\\left(\\mu_0, \\dfrac{\\sigma^2}{n}\\right)$ under $H_0$. The **test statistic** is $z = \\dfrac{\\bar x - \\mu_0}{\\sigma / \\sqrt{n}}$, compared with the critical $z$ value ($1.645$ for a one-tailed $5\\%$ test, $1.96$ for two-tailed $5\\%$).',
          'Always finish in words, in context: "there is evidence at the $5\\%$ level that the mean mass has increased", or "there is insufficient evidence that the mean has changed".'
        ],
        formula: 'z = \\dfrac{\\bar x - \\mu_0}{\\sigma/\\sqrt{n}}',
        tip: 'Not rejecting $H_0$ does not mean $H_0$ is true. It means the evidence was not strong enough to say it is false.'
      },
      {
        title: 'Type I and Type II errors',
        body: [
          'A test can go wrong in two ways. A **Type I error** is rejecting $H_0$ when it is true; its probability is the chance of landing in the critical region when $H_0$ is true, which is the (actual) significance level. A **Type II error** is not rejecting $H_0$ when it is false.',
          'To find a Type II probability you must be told a specific true value (say $\\mu = 56.3$). Then find the probability that the result lands in the **acceptance** region when the data really follow that true distribution.'
        ],
        formula: 'P(\\text{Type I}) = P(\\text{in critical region} \\mid H_0\\ \\text{true})',
        tip: 'Type I: the test shouts "something has changed" when it has not. Type II: the test stays silent when something really has changed.'
      }
    ],
    keyFacts: [
      {label: 'Decision rule', tex: '\\text{p-value} \\le \\alpha \\Rightarrow \\text{reject } H_0'},
      {label: 'Upper-tail p-value (discrete)', tex: 'P(X \\ge k) = 1 - P(X \\le k - 1)'},
      {label: 'Two-tailed test', tex: '\\text{each tail} \\le \\alpha/2'},
      {label: 'Test statistic for a mean', tex: 'z = \\dfrac{\\bar x - \\mu_0}{\\sigma/\\sqrt{n}}'},
      {label: 'Type I error', tex: 'P(\\text{reject } H_0 \\mid H_0 \\text{ true})'},
      {label: 'Type II error', tex: 'P(\\text{do not reject } H_0 \\mid H_0 \\text{ false})'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A binomial test',
      level: 1,
      question: 'A coin is flipped $10$ times and lands heads $9$ times. Test, at the $5\\%$ significance level, whether the coin is biased towards heads.',
      steps: [
        {text: 'Let $p$ be the probability of heads. We assume the coin is fair until the data persuades us otherwise, and we are only looking for a bias **towards** heads, so the test is one-tailed.', tex: 'H_0: p = 0.5,\\quad H_1: p > 0.5'},
        {text: 'Under $H_0$ the number of heads is binomial.', tex: 'X \\sim \\text{B}(10, 0.5)'},
        {text: 'The p-value is the chance of a result **at least as extreme** as $9$ in the direction of $H_1$: $9$ or $10$ heads.', tex: 'P(X \\ge 9) = \\dfrac{10 + 1}{1024} = 0.0107'},
        {text: 'Compare with the significance level: $0.0107 < 0.05$, so the result would be very surprising if the coin were fair. Reject $H_0$.'},
        {text: 'Say it in context.'}
      ],
      answer: 'Reject $H_0$: there is evidence, at the $5\\%$ level, that the coin is biased towards heads.'
    },
    {
      title: 'A Poisson test',
      level: 2,
      question: 'A café usually receives $4$ complaints per week, modelled by a Poisson distribution. After a change of menu there are $8$ complaints in one week. Test at the $5\\%$ level whether the rate of complaints has increased.',
      steps: [
        {text: 'We are looking for an increase, so the alternative is one-tailed upwards.', tex: 'H_0: \\lambda = 4,\\quad H_1: \\lambda > 4'},
        {text: 'Under $H_0$ the weekly count is $X \\sim \\text{Po}(4)$. The upper tail includes the observed $8$, so we write it with a complement.', tex: 'P(X \\ge 8) = 1 - P(X \\le 7)'},
        {text: 'Use the Poisson tables or calculator for $P(X \\le 7)$.', tex: '= 1 - 0.9489 = 0.0511'},
        {text: 'This is **just above** $0.05$, so the result is not quite surprising enough. Do not reject $H_0$.'}
      ],
      answer: 'Do not reject $H_0$: there is insufficient evidence, at the $5\\%$ level, that the rate of complaints has increased.'
    },
    {
      title: 'A test of a mean',
      level: 3,
      question: 'A bus company claims the mean journey time is $40$ minutes. Journey times are normally distributed with standard deviation $9$ minutes. After new traffic lights, a random sample of $36$ journeys has mean $37.6$ minutes. Test, at the $5\\%$ level, whether the mean journey time has decreased.',
      steps: [
        {text: 'We are testing for a **decrease**, so $H_1$ points down: one-tailed, lower tail.', tex: 'H_0: \\mu = 40,\\quad H_1: \\mu < 40'},
        {text: 'Under $H_0$, the sample mean has a normal distribution with standard deviation $\\sigma/\\sqrt{n}$. Dividing by $\\sqrt{n}$ is what makes means of $36$ journeys far less variable than single journeys.', tex: '\\bar X \\sim \\text{N}\\left(40, \\dfrac{9^2}{36}\\right) = \\text{N}(40, 1.5^2)'},
        {text: 'Standardise the observed mean to get the test statistic.', tex: 'z = \\dfrac{37.6 - 40}{1.5} = -1.6'},
        {text: 'For a one-tailed $5\\%$ test the critical value is $z = -1.645$. Our $z = -1.6$ is **not** below $-1.645$, so it is not in the critical region. (Equivalent: $P(Z < -1.6) = 0.0548 > 0.05$.)'},
        {text: 'Do not reject $H_0$, and say it in context.'}
      ],
      answer: 'Do not reject $H_0$: there is insufficient evidence, at the $5\\%$ level, that the mean journey time has decreased.'
    }
  ],
  mistakes: [
    {
      wrong: '$p$-value $= 0.12 > 0.05$, so $H_0$ is true: the coin is fair.',
      right: 'The p-value is $0.12 > 0.05$, so we do not reject $H_0$: there is insufficient evidence that the coin is biased.',
      why: 'A test can only find evidence against $H_0$. Failing to find it is not proof: with only a few flips, even a biased coin often looks fair.'
    },
    {
      wrong: 'Observed $X = 8$ from $\\text{B}(10, 0.5)$, upper tail: p-value $= P(X = 8) = 0.0439$.',
      right: 'p-value $= P(X \\ge 8) = 0.0547$.',
      why: 'The p-value is the probability of a result **as extreme or more extreme**, so it includes every larger value. Here that changes the decision at $5\\%$.'
    },
    {
      wrong: 'Two-tailed test at $5\\%$: compare the lower tail $0.04$ with $0.05$ and reject.',
      right: 'Compare the tail $0.04$ with $\\alpha/2 = 0.025$ (or double it to $0.08$ and compare with $0.05$): do not reject.',
      why: 'In a two-tailed test the $5\\%$ is shared between two tails. Using the whole $5\\%$ on each tail would give a $10\\%$ test.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'A company says $40\\%$ of its customers buy online. A manager believes the proportion has **dropped**. Which pair of hypotheses should be tested?',
      answer: {type: 'mcq',
        choices: ['$H_0: p = 0.4,\\ H_1: p < 0.4$', '$H_0: p = 0.4,\\ H_1: p > 0.4$', '$H_0: p = 0.4,\\ H_1: p \\ne 0.4$', '$H_0: p < 0.4,\\ H_1: p = 0.4$'],
        correct: 0,
        why: {1: 'That tests for an increase. "Dropped" points to the lower tail.',
          2: 'Two-tailed tests are for "changed" or "different". The manager has a direction in mind.',
          3: 'The null hypothesis always states one exact value; the alternative holds the inequality.'}},
      hint: 'The null hypothesis is the company\'s claim. The alternative says which way the manager thinks it moved.',
      solution: ['$H_0$ is the claim: $p = 0.4$.', 'The manager thinks the proportion has gone down, so $H_1: p < 0.4$ (one-tailed, lower).']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'A one-tailed test is carried out at the $5\\%$ significance level and the p-value is $0.032$. Write either "reject" or "do not reject" for $H_0$.',
      answer: {type: 'text', accept: ['reject', 'reject h0', 'reject h_0', 'reject the null hypothesis']},
      hint: 'Compare the p-value with the significance level written as a decimal.',
      solution: ['$5\\% = 0.05$.', '$0.032 \\le 0.05$, so the result is surprising enough: reject $H_0$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'A **two-tailed** test is carried out at the $5\\%$ significance level. What is the largest probability allowed in each tail of the critical region? Give your answer as a decimal.',
      answer: {type: 'number', value: 0.025},
      hint: 'The significance level is shared equally between the two tails.',
      solution: ['Total $= 0.05$ shared between two tails.', 'Each tail: $0.05 \\div 2 = 0.025$.']},
    {id: 'q4', level: 1, calc: true,
      prompt: '$H_0: p = 0.5$, $H_1: p > 0.5$. In $10$ trials, $X \\sim \\text{B}(10, 0.5)$ under $H_0$ and $9$ successes are observed. Find the p-value, correct to 3 significant figures.',
      answer: {type: 'number', value: 11 / 1024, sf: 3},
      hint: 'The tail includes the observed value and everything above it. You need two probabilities.',
      solution: ['$P(X \\ge 9) = P(X = 9) + P(X = 10)$', '$= \\dfrac{10}{1024} + \\dfrac{1}{1024} = \\dfrac{11}{1024} = 0.0107$ (3 s.f.)']},
    // ---- Level 2
    {id: 'q5', level: 2, calc: true,
      prompt: '$X \\sim \\text{B}(12, 0.5)$ under $H_0: p = 0.5$. The alternative is $H_1: p < 0.5$ and the significance level is $5\\%$. The critical region is $X \\le c$. Find the largest possible value of $c$.',
      answer: {type: 'number', value: 2},
      hint: 'Find $P(X \\le c)$ for $c = 0, 1, 2, \\dots$ until it first goes above $0.05$.',
      solution: ['$P(X \\le 2) = \\dfrac{1 + 12 + 66}{4096} = \\dfrac{79}{4096} = 0.0193 \\le 0.05$.', '$P(X \\le 3) = \\dfrac{79 + 220}{4096} = 0.0730 > 0.05$.', 'So the largest $c$ is $2$.']},
    {id: 'q6', level: 2, calc: true,
      prompt: 'For a test with $X \\sim \\text{B}(12, 0.5)$ under $H_0: p = 0.5$ and critical region $X \\le 2$, find the probability of making a Type I error, correct to 3 significant figures.',
      answer: {type: 'number', value: 79 / 4096, sf: 3},
      hint: 'A Type I error means rejecting $H_0$ when it is true, so $p = 0.5$ and $X$ lands in the critical region.',
      solution: ['P(Type I) $= P(X \\le 2)$ when $p = 0.5$.', '$= \\dfrac{79}{4096} = 0.0193$ (3 s.f.). Note this is below $5\\%$ because $X$ is discrete.']},
    {id: 'q7', level: 2, calc: true,
      prompt: 'The number of faults per day in a factory is modelled by $\\text{Po}(4)$. After a new machine is installed there are $8$ faults in a day. To test whether the mean number of faults has increased, find the p-value, correct to 3 significant figures. (Use $P(X \\le 7) = 0.9489$ if you wish.)',
      answer: {type: 'number', value: 0.0511336, sf: 3},
      hint: 'Increase means upper tail, and the tail includes the observed $8$: write it as one minus a lower tail.',
      solution: ['$P(X \\ge 8) = 1 - P(X \\le 7)$', '$= 1 - 0.9489 = 0.0511$ (3 s.f.)', 'This is above $0.05$, so we would not reject $H_0$ at the $5\\%$ level.']},
    {id: 'q8', level: 2, calc: true,
      prompt: 'A population is normal with standard deviation $12$. To test $H_0: \\mu = 50$ against $H_1: \\mu \\ne 50$, a sample of $36$ values has mean $54.5$. Find the value of the test statistic $z$.',
      answer: {type: 'number', value: 2.25},
      hint: 'Divide the difference between the sample mean and $\\mu_0$ by the standard deviation of the sample mean, $\\sigma / \\sqrt{n}$.',
      solution: ['Standard deviation of $\\bar X$: $\\dfrac{12}{\\sqrt{36}} = 2$.', '$z = \\dfrac{54.5 - 50}{2} = 2.25$', 'This is beyond $1.96$, so $H_0$ would be rejected at the $5\\%$ level.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'A test at the $5\\%$ significance level gives a p-value of $0.08$. Which conclusion is correct?',
      answer: {type: 'mcq',
        choices: ['Do not reject $H_0$: there is insufficient evidence for $H_1$.', 'Reject $H_0$: there is evidence for $H_1$.', '$H_0$ is true, since the p-value is large.', 'There is an $8\\%$ chance that $H_0$ is false.'],
        correct: 0,
        why: {1: '$0.08 > 0.05$, so the result is not extreme enough to reject.',
          2: 'A test cannot prove $H_0$. A large p-value only means the evidence against it was weak.',
          3: 'The p-value is a probability about the data, assuming $H_0$ is true, not the probability that $H_0$ is false.'}},
      hint: 'Compare $0.08$ with $0.05$, then remember what "do not reject" does and does not mean.',
      solution: ['$0.08 > 0.05$, so we do not reject $H_0$.', 'This means there is insufficient evidence for $H_1$; it does not prove $H_0$.']},
    {id: 'q10', level: 2, calc: true,
      prompt: 'A population is normal with standard deviation $12$. A test of $H_0: \\mu = 50$ against $H_1: \\mu > 50$ at the $5\\%$ level uses a sample of $36$ values. The critical region is $\\bar X > c$. Find $c$, correct to 2 decimal places. (Use $z = 1.645$.)',
      answer: {type: 'number', value: 53.29, dp: 2},
      hint: 'First find the standard deviation of the sample mean, then $c = \\mu_0 + 1.645 \\times$ that.',
      solution: ['$\\bar X \\sim \\text{N}(50, 2^2)$ because $12 / \\sqrt{36} = 2$.', '$c = 50 + 1.645 \\times 2 = 50 + 3.29 = 53.29$.']},
    // ---- Level 3
    {id: 'q11', level: 3, calc: true,
      prompt: 'Historically, $30\\%$ of customers who visit a website make a purchase. After the website is redesigned, $9$ of $15$ randomly chosen customers make a purchase. Let $p$ be the new probability that a customer purchases. Test whether $p$ has increased by finding the p-value, correct to 3 significant figures.',
      answer: {type: 'number', value: 0.0152425, sf: 3},
      hint: 'Under $H_0$, $X \\sim \\text{B}(15, 0.3)$. The tail is $X \\ge 9$, which you can write as $1 - P(X \\le 8)$.',
      solution: ['$H_0: p = 0.3$, $H_1: p > 0.3$ (one-tailed). Under $H_0$, $X \\sim \\text{B}(15, 0.3)$.', '$P(X \\ge 9) = 1 - P(X \\le 8) = 1 - 0.9848 = 0.0152$ (3 s.f.)', 'Since $0.0152 < 0.05$, reject $H_0$: evidence at the $5\\%$ level that the proportion has increased.']},
    {id: 'q12', level: 3, calc: true,
      prompt: 'A normal population has standard deviation $12$. A test of $H_0: \\mu = 50$ against $H_1: \\mu > 50$ uses a sample of $36$ values and rejects $H_0$ if $\\bar x > 53.3$. Given that the true value of $\\mu$ is actually $56.3$, find the probability of a Type II error, correct to 3 significant figures. (Use $\\Phi(-1.5) = 0.0668$.)',
      answer: {type: 'number', value: 0.0668072, sf: 3},
      hint: 'A Type II error means $H_0$ is not rejected, so $\\bar X \\le 53.3$, but now $\\bar X$ is distributed about the **true** mean.',
      solution: ['If $\\mu = 56.3$ then $\\bar X \\sim \\text{N}(56.3, 2^2)$, since $12/\\sqrt{36} = 2$.', 'P(Type II) $= P(\\bar X \\le 53.3) = P\\left(Z \\le \\dfrac{53.3 - 56.3}{2}\\right) = P(Z \\le -1.5)$', '$= 0.0668$ (3 s.f.)']},
    {id: 'q13', level: 3, calc: true,
      prompt: 'A coin is flipped $20$ times to test $H_0: p = 0.5$ against $H_1: p \\ne 0.5$ at the $5\\%$ significance level, where $p$ is the probability of heads. The critical region is $X \\le 5$ or $X \\ge 15$. Find the actual significance level of the test, correct to 3 significant figures.',
      answer: {type: 'number', value: 2 * 0.020694733, sf: 3},
      hint: 'The actual significance level is the probability of falling in the critical region when $H_0$ is true. By symmetry the two tails are equal.',
      solution: ['Under $H_0$, $X \\sim \\text{B}(20, 0.5)$.', '$P(X \\le 5) = 0.0207$, and by symmetry $P(X \\ge 15) = 0.0207$.', 'Actual significance level $= 2 \\times 0.020695 = 0.0414$ (3 s.f.), that is $4.14\\%$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'A school claims the mean time to complete a puzzle is $12$ minutes. A teacher tests, at the $5\\%$ level, whether the mean time is **different**, using a normal model and a sample of $25$ pupils. The test statistic is $z = 1.5$. Which conclusion, in context, is correct? (The two-tailed critical values are $\\pm 1.96$.)',
      answer: {type: 'mcq',
        choices: ['There is insufficient evidence, at the $5\\%$ level, that the mean time differs from $12$ minutes.', 'There is evidence, at the $5\\%$ level, that the mean time is greater than $12$ minutes.', 'There is evidence, at the $5\\%$ level, that the mean time differs from $12$ minutes.', 'The mean time is $12$ minutes.'],
        correct: 0,
        why: {1: '$1.5$ is positive, but with a two-tailed test we are not allowed to pick a direction after the event, and in any case $1.5 < 1.96$.',
          2: '$|1.5| < 1.96$, so $z$ is not in the critical region. This would be a rejection.',
          3: 'A test cannot prove $H_0$: failing to reject is not the same as showing the mean is exactly $12$.'}},
      hint: 'Is $z = 1.5$ beyond $1.96$ in either direction? Then choose the wording that matches the decision.',
      solution: ['Critical region: $z < -1.96$ or $z > 1.96$.', '$z = 1.5$ lies between them, so do not reject $H_0$.', 'Conclusion in context: insufficient evidence, at the $5\\%$ level, that the mean time differs from $12$ minutes.']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Decision from a p-value (one-tailed) or from one tail of a two-tailed test
      id: 'g-decide', level: 1,
      make(r) {
        const alpha = r.pick([5, 10, 1, 5, 10]);
        const twoTail = r.chance(0.5);
        const a = alpha / 100;
        const reject = r.chance(0.5);
        // choose a value clearly on one side of the threshold
        const thr = twoTail ? a / 2 : a;
        const tail = reject ? roundTo(thr * r.pick([0.2, 0.4, 0.6, 0.8]), 4) : roundTo(thr * r.pick([1.4, 1.8, 2.5, 3]), 4);
        const ctx = r.pick(['a drug', 'a new teaching method', 'a coin', 'a machine']);
        const out = tail <= thr ? 'reject' : 'do not reject';
        const prompt = twoTail
          ? `A two-tailed test of ${ctx === 'a coin' ? 'a coin' : ctx} is carried out at the $${alpha}\\%$ significance level. The probability in the relevant tail is $${tex.num(tail)}$. Write "reject" or "do not reject" for $H_0$.`
          : `A one-tailed test of ${ctx} is carried out at the $${alpha}\\%$ significance level and the p-value is $${tex.num(tail)}$. Write "reject" or "do not reject" for $H_0$.`;
        return {
          level: 1, calc: false,
          prompt,
          answer: {type: 'text', accept: out === 'reject' ? ['reject', 'reject h0', 'reject h_0', 'reject the null hypothesis'] : ['do not reject', 'do not reject h0', 'do not reject h_0', 'do not reject the null hypothesis', 'accept h0', 'fail to reject']},
          hint: twoTail ? 'In a two-tailed test each tail is allowed half of the significance level.' : 'Write the significance level as a decimal and compare it with the p-value.',
          solution: twoTail
            ? [`Each tail may have at most $${alpha}\\% \\div 2 = ${tex.num(thr)}$.`, `$${tex.num(tail)} ${tail <= thr ? '\\le' : '>'} ${tex.num(thr)}$, so ${out} $H_0$.`]
            : [`$${alpha}\\% = ${tex.num(a)}$.`, `$${tex.num(tail)} ${tail <= thr ? '\\le' : '>'} ${tex.num(a)}$, so ${out} $H_0$.`]
        };
      }
    },
    {
      // Probability allowed in each tail of a two-tailed test
      id: 'g-tails', level: 1,
      make(r) {
        const alpha = r.pick([5, 10, 2, 1, 4]);
        const ans = alpha / 200;
        const ctx = r.pick(['the proportion of defective items', 'the mean time to load a page', 'the rate of calls to a helpline', 'the probability of heads']);
        return {
          level: 1, calc: false,
          prompt: `A hypothesis test is two-tailed, about ${ctx}, at the $${alpha}\\%$ significance level. What is the largest probability allowed in each tail of the critical region? Give your answer as a decimal.`,
          answer: {type: 'number', value: ans},
          hint: 'The significance level is shared equally between the two tails.',
          solution: [`Total probability in the critical region: $${alpha}\\% = ${tex.num(alpha / 100)}$.`, `Each tail: $${tex.num(alpha / 100)} \\div 2 = ${tex.num(ans)}$.`]
        };
      }
    },
    {
      // Binomial p-value for a fair coin (p = 0.5), upper or lower tail
      id: 'g-pvalue', level: 2,
      make(r) {
        const n = r.int(8, 14), upper = r.chance(0.5);
        let k = upper ? r.int(Math.ceil(n * 0.7), n - 1) : r.int(1, Math.floor(n * 0.3));
        let num = upper ? csum(n, k, n) : csum(n, 0, k);
        // keep the p-value roughly between 0.5% and 20%, and not exactly 3 s.f.
        let guard = 0;
        while ((num / 2 ** n > 0.2 || num / 2 ** n < 0.004 || Number(s3(num / 2 ** n)) === num / 2 ** n) && guard++ < 20) {
          k = upper ? Math.min(n - 1, Math.max(Math.ceil(n * 0.6), k + (num / 2 ** n > 0.2 ? 1 : -1))) : Math.max(1, Math.min(Math.floor(n * 0.4), k + (num / 2 ** n > 0.2 ? -1 : 1)));
          num = upper ? csum(n, k, n) : csum(n, 0, k);
        }
        const v = num / 2 ** n;
        const what = upper ? 'heads' : 'tails';
        const dir = upper ? `$H_1: p > 0.5$` : `$H_1: p < 0.5$`;
        const terms = upper ? `P(X \\ge ${k})` : `P(X \\le ${k})`;
        return {
          level: 2, calc: true,
          prompt: `A coin is flipped ${n} times. Let $p$ be the probability of ${what} and test $H_0: p = 0.5$ against ${dir}. ${k} of the ${n} results are ${what}, so $X \\sim \\text{B}(${n}, 0.5)$ under $H_0$ and $X = ${k}$ was observed. Find the p-value, correct to 3 significant figures.`,
          answer: {type: 'number', value: v, sf: 3},
          hint: upper ? 'The tail includes the observed value and all larger ones.' : 'The tail includes the observed value and all smaller ones.',
          solution: [`$${terms}$ with $X \\sim \\text{B}(${n}, 0.5)$: add the probabilities in the tail.`,
            `$= \\dfrac{${num}}{${2 ** n}}$ because each value $r$ has probability $\\binom{${n}}{r} \\div ${2 ** n}$, and the binomial coefficients in the tail add to $${num}$.`,
            `$= ${s3(v)}$ (3 s.f.)`]
        };
      }
    },
    {
      // Critical value of the sample mean (one-tailed, 5%)
      id: 'g-critmean', level: 2,
      make(r) {
        const se = r.pick([2, 4]), m = r.pick([3, 4, 5, 6]);
        const sigma = se * m, n = m * m;
        const mu0 = r.int(20, 80);
        const upper = r.chance(0.5);
        const shift = roundTo(1.645 * se, 3);
        const c = roundTo(upper ? mu0 + shift : mu0 - shift, 3);
        const thing = r.pick(['the mass, in grams, of a packet', 'the time, in seconds, to complete a task', 'the length, in millimetres, of a component']);
        const h1 = upper ? `\\mu > ${mu0}` : `\\mu < ${mu0}`;
        const rr = upper ? `\\bar X > c` : `\\bar X < c`;
        return {
          level: 2, calc: true,
          prompt: `${thing[0].toUpperCase() + thing.slice(1)} is normally distributed with standard deviation $${sigma}$. A test of $H_0: \\mu = ${mu0}$ against $H_1: ${h1}$ at the $5\\%$ level uses a sample of $${n}$ values. The critical region is $${rr}$. Find $c$, correct to 2 decimal places. (Use $z = 1.645$.)`,
          answer: {type: 'number', value: c, dp: 2},
          hint: `Find the standard deviation of the sample mean, $${sigma}/\\sqrt{${n}}$, first.`,
          solution: [`$\\bar X \\sim \\text{N}(${mu0}, ${se}^2)$ because $${sigma}/\\sqrt{${n}} = ${se}$.`,
            `$c = ${mu0} ${upper ? '+' : '-'} 1.645 \\times ${se} = ${mu0} ${upper ? '+' : '-'} ${tex.num(shift)} = ${tex.num(c)}$.`]
        };
      }
    },
    {
      // Test statistic z for a mean
      id: 'g-zstat', level: 2,
      make(r) {
        const se = r.pick([2, 3, 4]), m = r.pick([3, 4, 5, 6, 8]);
        const sigma = se * m, n = m * m;
        const mu0 = r.int(15, 90);
        const z = r.pick([-3, -2.5, -2, -1.5, -1, 1, 1.5, 2, 2.5, 3]);
        const xbar = roundTo(mu0 + z * se, 2);
        const ctx = r.pick([['The lifetime, in hours, of a type of battery', 'lifetimes'], ['The mass, in kilograms, of a bag of compost', 'masses'], ['The waiting time, in minutes, at a clinic', 'times']]);
        return {
          level: 2, calc: true,
          prompt: `${ctx[0]} is normally distributed with standard deviation $${sigma}$. To test $H_0: \\mu = ${mu0}$, a random sample of $${n}$ values gives a mean of $${tex.num(xbar)}$. Find the value of the test statistic $z$.`,
          answer: {type: 'number', value: z},
          hint: `Divide $\\bar x - \\mu_0$ by the standard deviation of the sample mean, $${sigma}/\\sqrt{${n}}$.`,
          solution: [`Standard deviation of $\\bar X$: $\\dfrac{${sigma}}{\\sqrt{${n}}} = ${se}$.`, `$z = \\dfrac{${tex.num(xbar)} - ${mu0}}{${se}} = \\dfrac{${tex.num(roundTo(xbar - mu0, 2))}}{${se}} = ${tex.num(z)}$`]
        };
      }
    },
    {
      // Probability of a Type II error in a normal test (upper tail, given critical value)
      id: 'g-type2', level: 3,
      make(r) {
        const se = r.pick([2, 4]), m = r.pick([3, 4, 5]);
        const sigma = se * m, n = m * m;
        const mu0 = r.int(20, 70);
        const zc = r.pick([1, 1.5, 2]);
        const c = mu0 + zc * se;
        const zt = r.pick([0.5, 1, 1.5, 2]);
        const mu1 = c + zt * se;
        const ans = PHI_NEG[zt];
        return {
          level: 3, calc: true,
          prompt: `A normal population has standard deviation $${sigma}$. A test of $H_0: \\mu = ${mu0}$ against $H_1: \\mu > ${mu0}$ uses a sample of $${n}$ values and rejects $H_0$ if $\\bar x > ${tex.num(c)}$. Given that the true value of $\\mu$ is $${tex.num(mu1)}$, find the probability of a Type II error, correct to 3 significant figures.`,
          answer: {type: 'number', value: ans, sf: 3},
          hint: `A Type II error means $H_0$ is not rejected, so $\\bar X \\le ${tex.num(c)}$, but $\\bar X$ is now centred on the true mean $${tex.num(mu1)}$.`,
          solution: [`If $\\mu = ${tex.num(mu1)}$ then $\\bar X \\sim \\text{N}(${tex.num(mu1)}, ${se}^2)$ because $${sigma}/\\sqrt{${n}} = ${se}$.`,
            `P(Type II) $= P(\\bar X \\le ${tex.num(c)}) = P\\left(Z \\le \\dfrac{${tex.num(c)} - ${tex.num(mu1)}}{${se}}\\right) = P(Z \\le -${tex.num(zt)})$`,
            `$= ${s3(ans)}$ (3 s.f.)`]
        };
      }
    },
    {
      // Probability of a Type I error in a Poisson upper-tail test
      id: 'g-poisson1', level: 3,
      make(r) {
        const l = r.pick([2, 3, 4, 5, 6, 8]);
        let c = l + 1;
        while (1 - poisCdf(l, c - 1) > 0.05) c++;
        const alpha = 1 - poisCdf(l, c - 1);
        const prev = 1 - poisCdf(l, c - 2);
        const ctx = r.pick(['emails received per hour', 'cars passing a checkpoint per minute', 'customers arriving at a counter per ten minutes']);
        return {
          level: 3, calc: true,
          prompt: `The number of ${ctx} is modelled by $X \\sim \\text{Po}(${l})$ under $H_0: \\lambda = ${l}$. A one-tailed test of $H_0$ against $H_1: \\lambda > ${l}$ at the $5\\%$ level has critical region $X \\ge c$, where $c$ is as small as possible. Find the probability of a Type I error, correct to 3 significant figures.`,
          answer: {type: 'number', value: alpha, sf: 3},
          hint: `Find the smallest $c$ with $P(X \\ge c) \\le 0.05$, then give that probability.`,
          solution: [`$P(X \\ge ${c - 1}) = ${s3(prev)} > 0.05$ but $P(X \\ge ${c}) = 1 - P(X \\le ${c - 1}) = ${s3(alpha)} \\le 0.05$.`, `So the critical region is $X \\ge ${c}$.`, `P(Type I) $= P(X \\ge ${c}) = ${s3(alpha)}$ (3 s.f.)`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Is it luck?',
        layout: 'figure',
        figure: {view: [-0.3, 11.3, 0, 290], axes: 'x', ticks: [0, 100], equal: false},
        beats: [
          {say: 'A coin lands heads nine times in ten flips. Is it unfair, or just luck?',
            do: [{title: 'Hypothesis tests'}, {draw: {bars: {values: [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1], labels: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}, id: 'all', color: 'blue'}}]},
          {say: 'If the coin is fair, this is how the number of heads would spread out. Nine or ten is far out in the tail.',
            do: [{draw: {bars: {values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 1], labels: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}, id: 'tail', color: 'pink'}}]},
          {say: 'A test asks one question: if the coin really is fair, how likely is a result this extreme?',
            do: [{highlight: 'tail'}]},
          {say: 'That probability is the p-value. Eleven out of one thousand and twenty four: about one percent.',
            do: [{math: 'P(X \\ge 9) = \\dfrac{11}{1024} \\approx 0.0107', id: 'p1'}, {box: 'p1'}]}
        ]
      },
      {
        chapter: 'Hypotheses',
        layout: 'board',
        beats: [
          {say: 'We start by assuming nothing special is happening. That is the null hypothesis, H zero.',
            do: [{title: 'The language of a test'}, {math: 'H_0: p = 0.5', id: 'h0', note: 'the coin is fair'}]},
          {say: 'The alternative, H one, says what we are looking for. Heads too likely means p is bigger than a half.',
            do: [{math: 'H_1: p > 0.5', id: 'h1', note: 'one-tailed'}]},
          {say: 'If any bias at all would count, H one says p is not a half. That is a two tailed test.',
            do: [{math: 'H_1: p \\ne 0.5', id: 'h2', note: 'two-tailed'}]},
          {say: 'We also choose a significance level in advance, usually five percent. It is our line between luck and strong evidence.',
            do: [{math: '\\alpha = 5\\% = 0.05', id: 'al'}]},
          {say: 'The rule: if the p-value is at most alpha, reject H zero. Otherwise, do not reject it.',
            do: [{math: '\\text{p-value} \\le \\alpha \\Rightarrow \\text{reject } H_0', id: 'rule'}, {box: 'rule'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'Back to the coin. Under H zero, the number of heads is binomial: ten flips, probability one half.',
            do: [{clear: 'board'}, {title: 'Nine heads in ten flips'}, {math: 'X \\sim \\text{B}(10, 0.5)', id: 'x'}]},
          {say: 'We saw nine, in the upper tail. So the p-value includes nine and everything more extreme.',
            do: [{math: 'P(X \\ge 9) = P(9) + P(10)', id: 'e1'}]},
          {say: 'Ten over one thousand and twenty four, plus one over one thousand and twenty four. About nought point nought one oh seven.',
            do: [{math: '= \\dfrac{10 + 1}{1024} = 0.0107', id: 'e2'}]},
          {say: 'That is below nought point nought five, so we reject H zero. There is evidence the coin favours heads.',
            do: [{math: '0.0107 < 0.05 \\Rightarrow \\text{reject } H_0', id: 'e3'}, {box: 'e3'}]},
          {say: 'Never use the chance of exactly nine. The p-value always counts nine or more.',
            do: [{text: 'p-value: "as extreme or more extreme"', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. Ten flips again, but eight heads this time. Upper tail, five percent. Reject or not?',
            do: [{clear: 'board'}, {math: 'X \\sim \\text{B}(10, 0.5),\\ x = 8', id: 'tq'}, {try: 'Find $P(X \\ge 8)$. Do you reject $H_0$ at $5\\%$?', seconds: 8}]},
          {say: 'Eight or more is fifty six over one thousand and twenty four: nought point nought five four seven. That is above five percent, so do not reject.',
            do: [{answer: '$P(X \\ge 8) = \\dfrac{56}{1024} = 0.0547 > 0.05$: do not reject $H_0$'}]},
          {say: 'Nearly the same result, but a different decision. The boundary really matters.',
            do: [{math: 'x = 9:\\ 0.0107 < 0.05 \\Rightarrow \\text{reject}', id: 'cmp1'}, {math: 'x = 8:\\ 0.0547 > 0.05 \\Rightarrow \\text{do not reject}', id: 'cmp2'}, {text: 'Not rejecting $H_0$ is not proof that it is true.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Critical region and Type I',
        layout: 'figure',
        figure: {view: [-0.3, 13.3, 0, 1000], axes: 'x', ticks: [0, 500]},
        beats: [
          {say: 'We can decide the rejection values in advance. Twelve flips, testing for too few heads.',
            do: [{title: 'Critical regions'}, {draw: {bars: {values: [1, 12, 66, 220, 495, 792, 924, 792, 495, 220, 66, 12, 1], labels: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']}, id: 'b', color: 'blue'}}]},
          {say: 'Nought, one and two heads total seventy nine out of four thousand and ninety six. That is under five percent.',
            do: [{draw: {bars: {values: [1, 12, 66, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], labels: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']}, id: 'cr', color: 'pink'}},
              {math: 'P(X \\le 2) = 79/4096 = 0.0193', id: 'c2'}]},
          {say: 'Add three heads and the total is nought point nought seven three, over five percent. So the critical region is X at most two.',
            do: [{math: 'P(X \\le 3) = 0.0730 > 0.05', id: 'c3'}]},
          {say: 'A Type I error is rejecting H zero when it is actually true. Its probability is the chance of landing in the critical region.',
            do: [{math: '\\text{P(Type I)} = P(X \\le 2) = 0.0193', id: 't1'}]},
          {say: 'Notice it is below five percent. For discrete data, the actual significance level is usually a little lower than we aimed for.',
            do: [{highlight: 'cr'}]}
        ]
      },
      {
        chapter: 'Testing a mean',
        layout: 'split',
        figure: {view: [42, 62, -0.04, 0.24], axes: 'x', ticks: 4},
        beats: [
          {say: 'Now a mean. A bag claims fifty grams on average, with standard deviation twelve. We weigh thirty six bags, hoping to show it is higher.',
            do: [{title: 'Test of a mean'}, {math: 'H_0: \\mu = 50', id: 'm0'}, {math: 'H_1: \\mu > 50', id: 'm1'}]},
          {say: 'If H zero is true, the sample mean is normal, with standard deviation twelve over root thirty six: that is two.',
            do: [{math: '\\bar X \\sim \\text{N}(50, 2^2)', id: 'xb'}, {draw: [{fn: 'exp(-(x-50)^2/8)/5.013', id: 'h0c', color: 'blue'}, {label: [50, 0.21], text: '$H_0$: mean 50', anchor: 'n'}]}]},
          {say: 'At five percent, upper tail, the critical z value is one point six four five. So we reject above fifty plus one point six four five times two.',
            do: [{math: 'c = 50 + 1.645 \\times 2 \\approx 53.3', id: 'cv'}, {draw: {shade: {fn: 'exp(-(x-50)^2/8)/5.013', from: 53.3, to: 62}, id: 'sh', color: 'pink'}}]},
          {say: 'The sample mean was fifty four point five. That is in the shaded region, so we reject H zero.',
            do: [{draw: {point: [54.5, 0], id: 'obs', color: 'yellow'}}, {math: '\\bar x = 54.5 > 53.3 \\Rightarrow \\text{reject } H_0', id: 'dec'}, {box: 'dec'}]},
          {say: 'In context: there is evidence, at the five percent level, that the mean mass of the bags exceeds fifty grams.',
            do: [{text: 'Always answer in context.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Type II error',
        layout: 'split',
        figure: {view: [42, 62, -0.04, 0.24], axes: 'x', ticks: 4},
        beats: [
          {say: 'A Type II error is the opposite slip: not rejecting H zero when it is false. Suppose the true mean is really fifty six point three.',
            do: [{title: 'Type II error'}, {draw: [{fn: 'exp(-(x-50)^2/8)/5.013', id: 'a', color: 'blue'}, {fn: 'exp(-(x-56.3)^2/8)/5.013', id: 'b', color: 'green'}, {label: [46.5, 0.21], text: '$H_0$: mean 50', anchor: 'n'}, {label: [59.5, 0.21], text: 'true: mean 56.3', anchor: 'n'}]}]},
          {say: 'We fail to reject whenever the sample mean is below fifty three point three. Shade that part of the true curve.',
            do: [{draw: {shade: {fn: 'exp(-(x-56.3)^2/8)/5.013', from: 42, to: 53.3}, id: 'sh2', color: 'orange'}}, {math: 'P(\\text{Type II}) = P(\\bar X \\le 53.3)', id: 'a1'}]},
          {say: 'Standardise using the true mean: fifty three point three, minus fifty six point three, over two, is minus one point five.',
            do: [{math: 'z = \\dfrac{53.3 - 56.3}{2} = -1.5', id: 'a2'}]},
          {say: 'The probability is nought point nought six six eight. That is the chance of a Type II error for this true mean.',
            do: [{math: 'P(Z \\le -1.5) = 0.0668', id: 'a3'}, {box: 'a3'}]}
        ]
      },
      {
        chapter: 'Mistakes and recap',
        layout: 'board',
        beats: [
          {say: 'First slip: p bigger than five percent does not prove H zero is true. The evidence was just too weak.',
            do: [{title: 'Common slips'}, {math: 'p > 0.05 \\Rightarrow H_0 \\text{ is true}', id: 'w1', note: 'wrong'}, {strike: 'w1'}]},
          {say: 'Second slip: in a two tailed test, double the tail, or compare each tail with half of alpha.',
            do: [{math: '\\text{two tails: each} \\le \\alpha/2', id: 'w2'}]},
          {say: 'To recap: state both hypotheses, find the p-value in the right tail, and compare it with the significance level.',
            do: [{clear: 'board'}, {title: 'Recap'}, {math: '\\text{p-value} \\le \\alpha \\Rightarrow \\text{reject } H_0', id: 'r1'}]},
          {say: 'Answer in context. Type I means rejecting a true H zero. Type II means missing a false one.',
            do: [{math: '\\text{Type I: reject true } H_0', id: 'r2'}, {math: '\\text{Type II: keep false } H_0', id: 'r3'}]}
        ]
      }
    ]
  }
};
