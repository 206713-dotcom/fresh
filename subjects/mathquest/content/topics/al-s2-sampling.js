// Sampling, estimation and confidence intervals (9709 Paper 6, section 6.4): random samples and why some methods are
// unsatisfactory; the sample mean as a random variable (E = mu, Var = sigma^2/n, normal if X is normal, CLT for large n);
// unbiased estimates of the mean and variance; confidence intervals for a mean (known sigma, or a large sample using s)
// and for a proportion (large sample). Normal-distribution tables are assumed (al-s1-normal); hypothesis tests are the
// next topic (al-s2-testing). Answers use 4 d.p. table values, with a little tolerance for a calculator.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Standard normal cumulative distribution function. */
const phi = z => {
  const x = Math.abs(z) / Math.SQRT2;
  let term = x, sum = x;
  for (let n = 1; n < 80; n++) { term *= -x * x / n; sum += term / (2 * n + 1); }
  const e = 2 / Math.sqrt(Math.PI) * sum;
  return z >= 0 ? 0.5 + e / 2 : 0.5 - e / 2;
};
/** Phi(z) as a 4 d.p. table gives it (negative z by symmetry). */
const L = z => (z >= 0 ? roundTo(phi(z), 4) : roundTo(1 - roundTo(phi(-z), 4), 4));
const p4 = x => roundTo(x, 4).toFixed(4);
const prob = v => ({type: 'number', value: v, dp: 4, tol: 0.0002});
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
const Z = {90: 1.645, 95: 1.96, 98: 2.326, 99: 2.576};
const num = tex.num;

/** Bell curve of a sample mean N(mu, se^2) with the tail beyond a shaded; for practice cards. */
function meanFig(mu, se, a, upper) {
  const lo = mu - 4 * se, hi = mu + 4 * se, pk = 1 / (se * 2.5066);
  const f = `exp(-(x-${mu})^2/${2 * se * se})/${roundTo(se * 2.5066, 4)}`;
  return {
    view: [lo, hi, -0.25 * pk, pk * 1.25], axes: 'x', ticks: se * 2,
    items: [{fn: f, color: 'blue'}, {shade: {fn: f, from: upper ? a : lo, to: upper ? hi : a}, color: 'green'},
      {label: [a, 0.14 * pk], text: `$${num(a)}$`, anchor: upper ? 'e' : 'w'}]
  };
}

export default {
  id: 'al-s2-sampling',
  title: 'Sampling, standard errors and confidence intervals',
  unit: 'al-stat2',
  tier: 'stat2',
  requires: ['al-s2-linear'],
  syllabus: {'9709': ['6.4']},
  summary: 'Find the distribution of a sample mean, estimate a population mean and variance, and build confidence intervals.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Pollsters, quality inspectors and doctors can almost never measure everyone, so they measure a sample and use it to say something about the whole population. This topic shows how far a sample can be trusted, and how to say so with numbers.',
    sections: [
      {
        title: 'Samples, populations and randomness',
        body: [
          'The **population** is everything you want to know about; a **sample** is the part you actually measure. A sample is only useful if it is **random**: every member of the population has an equal chance of being chosen, and the choices are independent.',
          'In practice, number the members $1$ to $N$ and pick numbers with a random-number generator (ignoring repeats). A sample is unsatisfactory when it is too small, or biased: volunteers, the first names on a list, or people at one place and time (shoppers at $10$ am on a Tuesday) are not typical of everyone.'
        ],
        tip: 'When asked why a method is unsatisfactory, name the group that is left out or over-represented, and say the sample may not be representative.'
      },
      {
        title: 'The sample mean is a random variable',
        body: [
          'Take a random sample of size $n$ from a population with mean $\\mu$ and variance $\\sigma^2$. Another sample would give a different mean $\\bar X$, so $\\bar X$ has its own distribution: it is centred on $\\mu$, but is less spread out than single values, because high and low values cancel out.',
          'The spread of $\\bar X$ is its **standard error**, $\\sigma/\\sqrt{n}$. Quadrupling $n$ halves it. If $X$ is normal then $\\bar X$ is exactly normal. For any population, the **central limit theorem** says that for large $n$ (about $30$ or more) $\\bar X$ is approximately normal.'
        ],
        formula: '\\bar X \\sim N\\left(\\mu,\\ \\dfrac{\\sigma^2}{n}\\right)',
        tip: 'To find $P(\\bar X < a)$, standardise with the standard error, not the standard deviation: $z = \\dfrac{a - \\mu}{\\sigma/\\sqrt{n}}$.'
      },
      {
        title: 'Unbiased estimates',
        body: [
          'Usually $\\mu$ and $\\sigma^2$ are unknown. An **unbiased** estimate is one that is right on average over many samples. The sample mean $\\bar x = \\dfrac{\\sum x}{n}$ is an unbiased estimate of $\\mu$.',
          'For the variance, the sample sits closer to its own mean than to the true mean, so dividing by $n$ would give estimates that are too small on average. Dividing by $n - 1$ fixes this. Use whichever form suits the data you are given.'
        ],
        formula: 's^2 = \\dfrac{\\sum (x - \\bar x)^2}{n - 1} = \\dfrac{\\sum x^2 - n\\bar x^2}{n - 1}',
        tip: 'Check that $\\sum x^2 - n\\bar x^2$ is not negative: if it is, you have squared wrongly. The estimate $s$ is the square root of $s^2$.'
      },
      {
        title: 'Confidence intervals',
        body: [
          'A **confidence interval** is a range of believable values for $\\mu$. For a $95\\%$ interval, $\\bar X$ lies within $1.96$ standard errors of $\\mu$ with probability $0.95$, so turning that round gives $\\bar x \\pm 1.96\\,\\dfrac{\\sigma}{\\sqrt n}$. Use $z = 1.645$ for $90\\%$, $2.326$ for $98\\%$ and $2.576$ for $99\\%$. If the population is normal with known $\\sigma$ this is exact; for a large sample you may use $s$ in place of $\\sigma$.',
          'Meaning: $95\\%$ describes the method. In the long run $95\\%$ of intervals made this way contain $\\mu$. A wider interval (more confidence, or smaller $n$) is more likely to catch $\\mu$ but tells you less.',
          'For a **proportion**, a large sample with $\\hat p = x/n$ gives the interval $\\hat p \\pm z\\sqrt{\\dfrac{\\hat p(1 - \\hat p)}{n}}$.'
        ],
        formula: '\\bar x \\pm z\\,\\dfrac{\\sigma}{\\sqrt n}',
        tip: 'Width $= 2z\\sigma/\\sqrt{n}$. To halve the width you need four times the sample, not twice.'
      }
    ],
    keyFacts: [
      {label: 'Distribution of the sample mean', tex: '\\bar X \\sim N\\left(\\mu,\\ \\dfrac{\\sigma^2}{n}\\right)'},
      {label: 'Standard error of the mean', tex: '\\text{SE} = \\dfrac{\\sigma}{\\sqrt n}'},
      {label: 'Unbiased estimates', tex: '\\hat\\mu = \\bar x,\\quad s^2 = \\dfrac{\\sum x^2 - n\\bar x^2}{n - 1}'},
      {label: 'Confidence interval for a mean', tex: '\\bar x \\pm z\\,\\dfrac{\\sigma}{\\sqrt n}'},
      {label: 'Common z-values', tex: '90\\%: 1.645,\\ \\ 95\\%: 1.96,\\ \\ 99\\%: 2.576'},
      {label: 'Confidence interval for a proportion', tex: '\\hat p \\pm z\\sqrt{\\dfrac{\\hat p(1-\\hat p)}{n}}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'An unbiased estimate of the variance',
      level: 1,
      question: 'A random sample of $8$ values has $\\sum x = 96$ and $\\sum x^2 = 1264$. Find unbiased estimates of the population mean and variance.',
      steps: [
        {text: 'The sample mean is an unbiased estimate of the population mean, so divide the total by the number of values.', tex: '\\bar x = \\dfrac{96}{8} = 12'},
        {text: 'For the variance use the summary form of the formula: the sum of squares minus $n\\bar x^2$, then divide by $n - 1$.', tex: 's^2 = \\dfrac{1264 - 8 \\times 12^2}{7}'},
        {text: 'Work out the top first: $8 \\times 144 = 1152$.', tex: 's^2 = \\dfrac{1264 - 1152}{7} = \\dfrac{112}{7} = 16'},
        {text: 'Sense check: dividing by $8$ instead would give $14$, a smaller (biased) estimate. The $n - 1$ makes it a little bigger.'}
      ],
      answer: '$\\bar x = 12$ and $s^2 = 16$'
    },
    {
      title: 'Probability for a sample mean',
      level: 2,
      question: 'The masses of bags of flour are normally distributed with mean $500$ g and standard deviation $12$ g. A random sample of $9$ bags is taken. Find the probability that the mean mass is less than $494$ g.',
      steps: [
        {text: 'The population is normal, so the sample mean is exactly normal, with the same mean and variance $\\sigma^2/n$.', tex: '\\bar X \\sim N\\left(500,\\ \\dfrac{12^2}{9}\\right) = N(500,\\ 4^2)'},
        {text: 'So the standard error is $4$ g, not $12$ g: we are asking about a mean of nine bags, which varies less than one bag.'},
        {text: 'Standardise using the standard error.', tex: 'z = \\dfrac{494 - 500}{4} = -1.5'},
        {text: 'The area below $-1.5$ is one minus the area below $1.5$, by symmetry.', tex: 'P(Z < -1.5) = 1 - 0.9332 = 0.0668'}
      ],
      answer: '$0.0668$'
    },
    {
      title: 'Confidence interval and sample size',
      level: 3,
      question: 'The times taken to complete a puzzle have standard deviation $6$ minutes. A random sample of $36$ people has mean time $41.5$ minutes. (a) Find a $95\\%$ confidence interval for the population mean. (b) Find the smallest sample size for which the width of a $95\\%$ interval is less than $2$ minutes.',
      steps: [
        {text: '(a) The standard error comes first: sigma over root $n$.', tex: '\\dfrac{6}{\\sqrt{36}} = 1'},
        {text: 'A $95\\%$ interval uses $z = 1.96$: go $1.96$ standard errors either side of the sample mean.', tex: '41.5 \\pm 1.96 \\times 1 = (39.54,\\ 43.46)'},
        {text: '(b) The width is twice the margin, $2 \\times 1.96 \\times \\dfrac{6}{\\sqrt n}$, and we need it below $2$.', tex: '\\dfrac{2 \\times 1.96 \\times 6}{\\sqrt n} < 2'},
        {text: 'Rearrange for $\\sqrt{n}$: multiply by $\\sqrt{n}$ and divide by $2$.', tex: '\\sqrt n > \\dfrac{23.52}{2} = 11.76'},
        {text: 'Square both sides: $n > 138.29\\ldots$. The sample size must be a whole number, and larger is needed, so round up.', tex: 'n > 138.3 \\Rightarrow n = 139'}
      ],
      answer: '(a) $(39.54,\\ 43.46)$ minutes; (b) $n = 139$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'A sample of $25$ with $\\sigma = 10$: "$z = \\dfrac{a - \\mu}{10}$", using $\\sigma$ for the sample mean.',
      right: 'Use the standard error: $z = \\dfrac{a - \\mu}{10/\\sqrt{25}} = \\dfrac{a - \\mu}{2}$.',
      why: 'A mean of $25$ values varies much less than one value. If $\\sigma$ were right, taking a bigger sample would never help. Variance is $\\sigma^2/n$, so the standard deviation is $\\sigma/\\sqrt{n}$.'
    },
    {
      wrong: '$s^2 = \\dfrac{\\sum x^2 - n\\bar x^2}{n}$, dividing by $n$ when estimating the population variance.',
      right: '$s^2 = \\dfrac{\\sum x^2 - n\\bar x^2}{n - 1}$.',
      why: 'Data sit closer to their own mean $\\bar x$ than to the true $\\mu$, so dividing by $n$ is too small on average. Dividing by $n - 1$ corrects it. Test with $n = 8$, top $= 112$: $14$ is biased low, $16$ is the unbiased estimate.'
    },
    {
      wrong: '"There is a $95\\%$ chance that the true mean lies in $(39.54, 43.46)$" or "$95\\%$ of the data lie in this interval".',
      right: 'In the long run, $95\\%$ of intervals constructed this way contain the true mean $\\mu$.',
      why: 'Once calculated, the interval either contains $\\mu$ or it does not; the $95\\%$ describes how often the method works. The interval is about $\\mu$, not about where individual data values lie (those are far more spread out).'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'A population has standard deviation $12$. A random sample of $36$ is taken. Find the standard error of the sample mean.',
      answer: {type: 'number', value: 2},
      hint: 'Standard error means the standard deviation of the sample mean: divide sigma by the square root of the sample size.',
      solution: ['$\\text{SE} = \\dfrac{\\sigma}{\\sqrt{n}} = \\dfrac{12}{\\sqrt{36}} = \\dfrac{12}{6}$', '$\\text{SE} = 2$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'A population has variance $49$. Find the variance of the mean of a random sample of size $7$.',
      answer: {type: 'number', value: 7},
      hint: 'The variance of a sample mean is the population variance divided by the sample size.',
      solution: ['$\\text{Var}(\\bar X) = \\dfrac{\\sigma^2}{n} = \\dfrac{49}{7}$', '$\\text{Var}(\\bar X) = 7$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'A school has $200$ students on a numbered list. The head wants a random sample of $20$ to ask about school meals. Which method is best?',
      answer: {type: 'mcq',
        choices: ['Take the first $20$ students on the list', 'Ask for $20$ volunteers at assembly', 'Generate $20$ different random numbers from $1$ to $200$ and take those students', 'Take the $20$ students in her own tutor group'],
        correct: 2,
        why: {0: 'The first names on a list may share something (such as being in the same class or alphabetically first), so not everyone has an equal chance.',
          1: 'Volunteers choose themselves, and are likely to have stronger opinions than most students: self-selection bias.',
          3: 'A single tutor group is not typical of the whole school, and most students have no chance of being picked.'}},
      hint: 'In a random sample every student has the same chance of being selected.',
      solution: ['A random-number generator gives each student an equal chance.', 'The other methods leave out students or let people choose themselves, so they are biased.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'A random sample of five values is $4,\\ 7,\\ 9,\\ 10,\\ 15$. Find an unbiased estimate of the population mean.',
      answer: {type: 'number', value: 9},
      hint: 'The sample mean is an unbiased estimate of the population mean.',
      solution: ['$\\sum x = 4 + 7 + 9 + 10 + 15 = 45$', '$\\bar x = \\dfrac{45}{5} = 9$']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'A $95\\%$ confidence interval for $\\mu$ is calculated using $\\bar x = 20$ and a standard error of $2$. Find the margin of error, $1.96 \\times$ standard error.',
      answer: {type: 'number', value: 3.92},
      hint: 'The margin of error is how far you go either side of the sample mean.',
      solution: ['$\\text{margin} = 1.96 \\times 2$', '$\\text{margin} = 3.92$']},

    // ---- Level 2
    {id: 'q6', level: 2, calc: false,
      prompt: 'A random sample of $10$ values has $\\sum x = 60$ and $\\sum x^2 = 414$. Find an unbiased estimate of the population variance.',
      answer: {type: 'number', value: 6},
      hint: 'Find the sample mean first. Then subtract $n\\bar x^2$ from the sum of squares and divide by $n - 1$.',
      solution: ['$\\bar x = \\dfrac{60}{10} = 6$', '$s^2 = \\dfrac{414 - 10 \\times 6^2}{9} = \\dfrac{414 - 360}{9}$', '$s^2 = \\dfrac{54}{9} = 6$']},
    {id: 'q7', level: 2, calc: false,
      prompt: '$X$ is normally distributed with mean $80$ and variance $25$. A random sample of $25$ observations is taken. Find $P(\\bar X > 81)$. Give your answer to 4 decimal places.',
      figure: meanFig(80, 1, 81, true),
      answer: prob(0.1587),
      hint: 'Find the variance of $\\bar X$ first: it is $25 \\div 25$. Standardise using the standard error.',
      solution: ['$\\bar X \\sim N(80,\\ 25/25) = N(80,\\ 1^2)$', '$z = \\dfrac{81 - 80}{1} = 1$', '$P(Z > 1) = 1 - 0.8413 = 0.1587$']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'A random sample of size $n$ is replaced by a random sample of size $4n$ from the same population. What happens to the standard error of the sample mean?',
      answer: {type: 'mcq', choices: ['It is halved', 'It is quartered', 'It is doubled', 'It stays the same'], correct: 0,
        why: {1: 'The standard error is $\\sigma/\\sqrt{n}$, so it depends on the square root of $n$: four times the data gives half the spread, not a quarter.',
          2: 'More data makes the sample mean less variable, so the standard error gets smaller.',
          3: 'The population standard deviation stays the same, but the standard error divides it by $\\sqrt{n}$, so it does change.'}},
      hint: 'Compare $\\sigma/\\sqrt{n}$ with $\\sigma/\\sqrt{4n}$.',
      solution: ['$\\dfrac{\\sigma}{\\sqrt{4n}} = \\dfrac{\\sigma}{2\\sqrt{n}} = \\dfrac{1}{2}\\times\\dfrac{\\sigma}{\\sqrt{n}}$', 'The standard error is halved.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'The readings are normally distributed with population standard deviation $10$. A random sample of $25$ readings has mean $84$. Find a $95\\%$ confidence interval for the population mean. Give the two end points correct to 2 decimal places.',
      answer: {type: 'set', values: [80.08, 87.92], tol: 0.011},
      hint: 'Work out the standard error, then multiply it by $1.96$ to get the margin either side of the mean.',
      solution: ['$\\text{SE} = \\dfrac{10}{\\sqrt{25}} = 2$', '$\\text{margin} = 1.96 \\times 2 = 3.92$', '$84 \\pm 3.92 = (80.08,\\ 87.92)$']},
    {id: 'q10', level: 2, calc: true,
      prompt: 'Lengths of bolts have standard deviation $4$ mm. A random sample of $64$ bolts is taken. Find the margin of error of a $99\\%$ confidence interval for the mean, correct to 3 decimal places.',
      answer: {type: 'number', value: 1.288, dp: 3, unit: 'mm'},
      hint: 'For $99\\%$ the z-value is $2.576$. Find the standard error before multiplying.',
      solution: ['$\\text{SE} = \\dfrac{4}{\\sqrt{64}} = 0.5$', '$\\text{margin} = 2.576 \\times 0.5 = 1.288$ mm']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'A $95\\%$ confidence interval for a population mean is found to be $(12.4,\\ 15.6)$. Which statement is correct?',
      answer: {type: 'mcq',
        choices: ['In the long run, $95\\%$ of intervals found in this way contain the population mean', 'There is a $95\\%$ probability that the population mean lies between $12.4$ and $15.6$', '$95\\%$ of the population values lie between $12.4$ and $15.6$', 'The sample mean is $95\\%$ likely to be $14$'],
        correct: 0,
        why: {1: 'The population mean is a fixed number. This particular interval either contains it or not; the $95\\%$ is about the method, not this interval.',
          2: 'The interval is about the mean, not individual values. Individual values are far more spread out than the mean.',
          3: 'The sample mean is the centre of the interval, $14$, exactly. The $95\\%$ does not describe the sample mean.'}},
      hint: 'Ask what repeats when the "95%" is quoted: the sample, the interval, or the population?',
      solution: ['The population mean is fixed. Each sample gives a different interval.', 'Ninety-five percent of the intervals made this way capture the true mean.']},

    // ---- Level 3
    {id: 'q12', level: 3, calc: true,
      prompt: 'The standard deviation of a normal population is known to be $15$. A $95\\%$ confidence interval for the mean is to have width at most $6$. Find the smallest sample size needed.',
      answer: {type: 'number', value: 97},
      hint: 'The width is $2 \\times 1.96 \\times \\sigma/\\sqrt{n}$. Rearrange the inequality for $\\sqrt{n}$, square, and round the right way.',
      solution: ['$2 \\times 1.96 \\times \\dfrac{15}{\\sqrt{n}} \\le 6$', '$\\sqrt{n} \\ge \\dfrac{58.8}{6} = 9.8$', '$n \\ge 96.04$, so the smallest whole number is $n = 97$']},
    {id: 'q13', level: 3, calc: true,
      prompt: 'In a random sample of $200$ voters, $120$ say they will vote for the Green party. Find an approximate $95\\%$ confidence interval for the proportion of all voters who will vote Green. Give the end points to 3 decimal places.',
      answer: {type: 'set', values: [0.532, 0.668], tol: 0.001},
      hint: 'The sample proportion is $\\hat p = 120/200$. The standard error is $\\sqrt{\\hat p(1 - \\hat p)/n}$.',
      solution: ['$\\hat p = \\dfrac{120}{200} = 0.6$', '$\\text{SE} = \\sqrt{\\dfrac{0.6 \\times 0.4}{200}} = \\sqrt{0.0012} = 0.03464\\ldots$', '$0.6 \\pm 1.96 \\times 0.03464 = 0.6 \\pm 0.0679$', '$(0.532,\\ 0.668)$']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'The masses of apples are normally distributed with mean $150$ g and standard deviation $20$ g. A random sample of $16$ apples is taken. Find the probability that the mean mass is between $145$ g and $158$ g. Give your answer to 4 decimal places.',
      answer: prob(0.7865),
      hint: 'The standard error is $20/\\sqrt{16}$. Standardise both ends and use $\\Phi(z_2) - \\Phi(z_1)$.',
      solution: ['$\\bar X \\sim N(150,\\ 20^2/16) = N(150,\\ 5^2)$', '$z_1 = \\dfrac{145 - 150}{5} = -1,\\quad z_2 = \\dfrac{158 - 150}{5} = 1.6$', '$P = \\Phi(1.6) - \\Phi(-1) = 0.9452 - (1 - 0.8413) = 0.9452 - 0.1587 = 0.7865$']},
    {id: 'q15', level: 3, calc: true,
      prompt: 'A random sample of $100$ observations has $\\sum x = 4120$ and $\\sum x^2 = 170\\,635$. Using unbiased estimates of the population mean and variance, find a $95\\%$ confidence interval for the population mean. Give the end points to 3 decimal places.',
      answer: {type: 'set', values: [40.612, 41.788], tol: 0.001},
      hint: 'Start with $\\bar x = 41.2$ and $s^2$. With $n = 100$ the sample is large, so use $s$ in place of $\\sigma$.',
      solution: ['$\\bar x = \\dfrac{4120}{100} = 41.2$', '$s^2 = \\dfrac{170635 - 100 \\times 41.2^2}{99} = \\dfrac{170635 - 169744}{99} = \\dfrac{891}{99} = 9$, so $s = 3$', '$\\text{SE} = \\dfrac{3}{\\sqrt{100}} = 0.3$, margin $= 1.96 \\times 0.3 = 0.588$', '$41.2 \\pm 0.588 = (40.612,\\ 41.788)$']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Standard error or variance of the sample mean
      id: 'g-se', level: 1,
      make(r) {
        if (r.chance(0.5)) {
          const s = r.pick([2, 3, 4, 5, 6, 8, 10]), n = s * s, se = r.int(1, 6), sigma = se * s;
          const ctx = r.pick([['masses of eggs', 'g'], ['journey times', 'minutes'], ['heights of seedlings', 'cm'], ['battery lifetimes', 'hours']]);
          return {
            level: 1, calc: false,
            prompt: `The ${ctx[0]} in a population have standard deviation $${sigma}$ ${ctx[1]}. A random sample of $${n}$ is taken. Find the standard error of the sample mean.`,
            answer: {type: 'number', value: se, unit: ctx[1]},
            hint: 'Divide the population standard deviation by the square root of the sample size.',
            solution: [`$\\text{SE} = \\dfrac{\\sigma}{\\sqrt{n}} = \\dfrac{${sigma}}{\\sqrt{${n}}} = \\dfrac{${sigma}}{${s}}$`, `$\\text{SE} = ${se}$ ${ctx[1]}`]
          };
        }
        const n = r.pick([4, 5, 8, 10, 20, 25]), q = r.int(2, 12), V = n * q;
        return {
          level: 1, calc: false,
          prompt: `A population has variance $${V}$. A random sample of size $${n}$ is taken. Find the variance of the sample mean $\\bar X$.`,
          answer: {type: 'number', value: q},
          hint: 'The variance of the sample mean is the population variance divided by the sample size.',
          solution: [`$\\text{Var}(\\bar X) = \\dfrac{\\sigma^2}{n} = \\dfrac{${V}}{${n}}$`, `$\\text{Var}(\\bar X) = ${q}$`]
        };
      }
    },
    {
      // Unbiased estimate of the mean from raw data
      id: 'g-mean', level: 1,
      make(r) {
        const m = r.int(30, 70);
        const d = [r.nonzero(-6, 6), r.nonzero(-6, 6), r.nonzero(-6, 6), r.nonzero(-6, 6)];
        d.push(-d.reduce((a, b) => a + b, 0));
        const xs = r.shuffle(d.map(v => m + v));
        const sum = xs.reduce((a, b) => a + b, 0);
        return {
          level: 1, calc: false,
          prompt: `A random sample of five values from a population is $${xs.join(',\\ ')}$. Find an unbiased estimate of the population mean.`,
          answer: {type: 'number', value: m},
          hint: 'The sample mean is an unbiased estimate of the population mean.',
          solution: [`$\\sum x = ${xs.join(' + ')} = ${sum}$`, `$\\bar x = \\dfrac{${sum}}{5} = ${m}$`]
        };
      }
    },
    {
      // Unbiased estimate of variance (or standard deviation) from summary statistics
      id: 'g-var', level: 2,
      make(r) {
        const n = r.pick([8, 10, 12, 15, 20]), m = r.int(5, 30);
        const sd = r.chance(0.4);
        const v = sd ? r.pick([4, 9, 16, 25]) : r.int(2, 14);
        const sx = n * m, sxx = (n - 1) * v + n * m * m;
        const top = sxx - n * m * m;
        return {
          level: 2, calc: false,
          prompt: `A random sample of $${n}$ values has $\\sum x = ${num(sx)}$ and $\\sum x^2 = ${num(sxx)}$. Find an unbiased estimate of the population ${sd ? 'standard deviation' : 'variance'}.`,
          answer: {type: 'number', value: sd ? Math.sqrt(v) : v},
          hint: 'Find $\\bar x$ first, then use $\\dfrac{\\sum x^2 - n\\bar x^2}{n - 1}$.' + (sd ? ' The question asks for the standard deviation.' : ''),
          solution: [`$\\bar x = \\dfrac{${num(sx)}}{${n}} = ${m}$`,
            `$s^2 = \\dfrac{${num(sxx)} - ${n} \\times ${m}^2}{${n - 1}} = \\dfrac{${num(sxx)} - ${num(n * m * m)}}{${n - 1}} = \\dfrac{${num(top)}}{${n - 1}} = ${v}$`,
            sd ? `$s = \\sqrt{${v}} = ${Math.sqrt(v)}$` : `Unbiased estimate of the variance: $${v}$`]
        };
      }
    },
    {
      // P(sample mean above/below a value) for a normal population
      id: 'g-xbar-prob', level: 2,
      make(r) {
        const s = r.pick([2, 3, 4, 5, 6]), n = s * s, se = r.int(1, 4), sigma = se * s;
        const mu = r.int(20, 120), zz = r.pick([0.5, 1, 1.5, 2, 2.5]) * r.sign();
        const a = mu + zz * se, upper = r.chance(0.5);
        const ans = upper ? L(-zz) : L(zz);
        const ctx = r.pick([['The lifetimes of a type of lamp', 'hours'], ['The masses of packets of rice', 'g'], ['The times taken to assemble a toy', 'minutes'], ['The lengths of a type of rod', 'mm']]);
        return {
          level: 2, calc: false,
          figure: meanFig(mu, se, a, upper),
          prompt: `${ctx[0]} are normally distributed with mean $${mu}$ ${ctx[1]} and standard deviation $${sigma}$ ${ctx[1]}. A random sample of $${n}$ is taken. Find the probability that the sample mean is ${upper ? 'greater' : 'less'} than $${num(a)}$ ${ctx[1]}. Give your answer to 4 decimal places.`,
          answer: prob(ans),
          hint: `The sample mean has standard deviation $\\sigma/\\sqrt{n}$, not $\\sigma$. Standardise with that.`,
          solution: [`$\\bar X \\sim N\\left(${mu},\\ \\dfrac{${sigma}^2}{${n}}\\right) = N(${mu},\\ ${se}^2)$`,
            `$z = \\dfrac{${num(a)} - ${mu}}{${se}} = ${num(zz)}$`,
            upper ? `$P(\\bar X > ${num(a)}) = P(Z > ${num(zz)}) = ${p4(ans)}$` : `$P(\\bar X < ${num(a)}) = P(Z < ${num(zz)}) = ${p4(ans)}$`]
        };
      }
    },
    {
      // Confidence interval for a mean, sigma known
      id: 'g-ci', level: 2,
      make(r) {
        const s = r.pick([4, 5, 6, 8, 10]), n = s * s, se = r.int(1, 4), sigma = se * s;
        const lvl = r.pick([90, 95, 99]), z = Z[lvl];
        const xb = r.int(40, 180), mg = roundTo(z * se, 3);
        const lo = roundTo(xb - mg, 3), hi = roundTo(xb + mg, 3);
        const ctx = r.pick(['reaction times (in milliseconds)', 'daily sales (in pounds)', 'masses of newborn lambs (in grams)', 'waiting times (in seconds)']);
        return {
          level: 2, calc: true,
          prompt: `The standard deviation of ${ctx} is known to be $${sigma}$. A random sample of $${n}$ values has mean $${xb}$. Find a $${lvl}\\%$ confidence interval for the population mean. Give the end points correct to 2 decimal places.`,
          answer: {type: 'set', values: [lo, hi], tol: 0.011},
          hint: `For $${lvl}\\%$ confidence use $z = ${z}$. Standard error first, then go that many standard errors either side of the mean.`,
          solution: [`$\\text{SE} = \\dfrac{${sigma}}{\\sqrt{${n}}} = ${se}$`, `$\\text{margin} = ${z} \\times ${se} = ${num(mg)}$`, `$${xb} \\pm ${num(mg)} = (${num(lo)},\\ ${num(hi)})$`]
        };
      }
    },
    {
      // Smallest n for a confidence interval of given width
      id: 'g-width', level: 3,
      make(r) {
        let sigma, w, lvl, z, k, n0;
        do {
          sigma = r.pick([8, 10, 12, 15, 20, 25]); w = r.pick([2, 3, 4, 5, 6, 8]); lvl = r.pick([95, 99]); z = Z[lvl];
          k = 2 * z * sigma / w; n0 = k * k;
        } while (n0 < 20 || n0 > 1500 || Math.abs(n0 - Math.round(n0)) < 0.05);
        const n = Math.ceil(n0);
        return {
          level: 3, calc: true,
          prompt: `The standard deviation of a normal population is $${sigma}$. A $${lvl}\\%$ confidence interval for the mean is to have width at most $${w}$. Find the smallest sample size required.`,
          answer: {type: 'number', value: n},
          hint: `The width is $2z\\sigma/\\sqrt{n}$ with $z = ${z}$. Rearrange for $\\sqrt{n}$ and square, then round up.`,
          solution: [`$2 \\times ${z} \\times \\dfrac{${sigma}}{\\sqrt{n}} \\le ${w}$`, `$\\sqrt{n} \\ge \\dfrac{${num(roundTo(2 * z * sigma, 4))}}{${w}} = ${num(roundTo(k, 4))}$`, `$n \\ge ${num(roundTo(n0, 2))}$, so the smallest sample size is $n = ${n}$`]
        };
      }
    },
    {
      // Confidence interval for a proportion
      id: 'g-prop', level: 3,
      make(r) {
        const n = r.pick([100, 200, 250, 400, 500]), p = r.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.6, 0.65, 0.7, 0.75]);
        const x = Math.round(p * n), ph = x / n, lvl = r.pick([90, 95, 99]), z = Z[lvl];
        const se = Math.sqrt(ph * (1 - ph) / n), mg = z * se;
        const lo = roundTo(ph - mg, 3), hi = roundTo(ph + mg, 3);
        const ctx = r.pick([['voters, ', 'say they will vote for the local candidate', 'all voters who would say this'], ['customers, ', 'prefer the new recipe', 'all customers who prefer it'], ['bulbs, ', 'germinate', 'all bulbs that germinate'], ['drivers, ', 'wear a seat belt', 'all drivers who wear a seat belt']]);
        return {
          level: 3, calc: true,
          prompt: `In a random sample of $${n}$ ${ctx[0]}$${x}$ ${ctx[1]}. Find an approximate $${lvl}\\%$ confidence interval for the proportion of ${ctx[2]}. Give the end points correct to 3 decimal places.`,
          answer: {type: 'set', values: [lo, hi], tol: 0.0011},
          hint: `Find $\\hat p = x/n$, then use $\\hat p \\pm z\\sqrt{\\hat p(1 - \\hat p)/n}$ with $z = ${z}$.`,
          solution: [`$\\hat p = \\dfrac{${x}}{${n}} = ${num(ph)}$`, `$\\text{SE} = \\sqrt{\\dfrac{${num(ph)} \\times ${num(roundTo(1 - ph, 2))}}{${n}}} = ${num(roundTo(se, 5))}${roundTo(se, 5) === se ? '' : '\\ldots'}$`,
            `$${num(ph)} \\pm ${z} \\times ${num(roundTo(se, 5))} = ${num(ph)} \\pm ${num(roundTo(mg, 4))}$`, `$(${num(lo)},\\ ${num(hi)})$`]
        };
      }
    },
    {
      // Large sample, sigma unknown: estimate s then confidence interval
      id: 'g-large', level: 3,
      make(r) {
        const n = r.pick([100, 400]), xb = r.int(300, 900) / 10, v = r.pick([4, 9, 16, 25]), s = Math.sqrt(v);
        const sx = roundTo(n * xb, 4), sxx = roundTo((n - 1) * v + n * xb * xb, 4);
        const se = s / Math.sqrt(n), mg = roundTo(1.96 * se, 4);
        const lo = roundTo(xb - mg, 4), hi = roundTo(xb + mg, 4);
        const sq = roundTo(n * xb * xb, 2);
        return {
          level: 3, calc: true,
          prompt: `A random sample of $${n}$ observations from a population of unknown variance has $\\sum x = ${num(sx)}$ and $\\sum x^2 = ${num(sxx)}$. Find an approximate $95\\%$ confidence interval for the population mean. Give the end points correct to 3 decimal places.`,
          answer: {type: 'set', values: [lo, hi], tol: 0.0011},
          hint: 'The sample is large, so use $s$ (from the unbiased variance estimate) in place of $\\sigma$.',
          solution: [`$\\bar x = \\dfrac{${num(sx)}}{${n}} = ${num(xb)}$`,
            `$s^2 = \\dfrac{${num(sxx)} - ${n} \\times ${num(xb)}^2}{${n - 1}} = \\dfrac{${num(sxx)} - ${num(sq)}}{${n - 1}} = ${v}$, so $s = ${s}$`,
            `$\\text{SE} = \\dfrac{${s}}{\\sqrt{${n}}} = ${num(roundTo(se, 4))}$, margin $= 1.96 \\times ${num(roundTo(se, 4))} = ${num(mg)}$`,
            `$${num(xb)} \\pm ${num(mg)} = (${num(lo)},\\ ${num(hi)})$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Samples', layout: 'board',
        beats: [
          {say: 'A biscuit maker cannot weigh every biscuit. So she weighs a sample, and learns about the whole population.',
            do: [{title: 'Samples and populations'}, {text: '**Population**: everything we want to know about'}, {text: '**Sample**: the part we actually measure'}]},
          {say: 'A good sample is random: every biscuit has the same chance of being picked. Volunteers, or the first few, are biased.',
            do: [{text: '**Random**: equal chance for every member', tone: 'good'}, {text: 'Volunteers or the first few: **biased**', tone: 'warn'}]},
          {say: 'To pick fairly, number the members and use random numbers.',
            do: [{text: 'Number them, then choose with random numbers', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'The sample mean', layout: 'split',
        figure: {view: [20, 80, -0.03, 0.19]},
        beats: [
          {say: 'Suppose biscuit masses follow a bell curve, with mean fifty grams and standard deviation ten.',
            do: [{title: 'The sample mean'}, {draw: [{seg: [[20, 0], [80, 0]], color: 'muted'}, {fn: 'exp(-(x-50)^2/(2*s^2))/(2.5066*s)', params: {s: 10}, id: 'pop', color: 'blue'}, {label: [50, 0], text: '$\\mu$', anchor: 's'}]}, {math: 'X \\sim N(50,\\ 10^2)', id: 'x'}]},
          {say: 'Weigh four biscuits and find their mean. That is one number, and a different sample gives a different mean.',
            do: [{draw: [{point: [53, 0], id: 'm1', color: 'yellow'}, {point: [47.5, 0], id: 'm2', color: 'yellow'}, {point: [51, 0], id: 'm3', color: 'yellow'}]}]},
          {say: 'Repeat again and again. The means cluster around the same centre, but more tightly than single biscuits.',
            do: [{draw: {fn: 'exp(-(x-50)^2/(2*s^2))/(2.5066*s)', params: {s: 5}, id: 'xb', color: 'yellow'}}]},
          {say: 'So the sample mean is itself a random variable, and its average is mu, the same as the population.',
            do: [{math: 'E(\\bar X) = \\mu', id: 'e'}]},
          {say: 'Its variance is sigma squared over n. The standard deviation, sigma over root n, is called the standard error.',
            do: [{math: '\\text{Var}(\\bar X) = \\dfrac{\\sigma^2}{n}', id: 'v', note: 'standard error $= \\dfrac{\\sigma}{\\sqrt{n}}$'}]},
          {say: 'Take four times as many biscuits, sixteen, and the curve is half as wide.',
            do: [{animate: {id: 'xb', to: {params: {s: 2.5}}, dur: 2}}, {math: 'n = 16:\\ \\ \\dfrac{10}{\\sqrt{16}} = 2.5', id: 'n16'}]}
        ]
      },
      {
        chapter: 'Any population', layout: 'figure',
        figure: {view: [-0.4, 8, -0.1, 1.15]},
        beats: [
          {say: 'Not every population is a bell. This one is skewed: lots of small values and a long tail of large ones.',
            do: [{title: 'The central limit theorem'}, {draw: [{seg: [[0, 0], [8, 0]], color: 'muted'}, {fn: 'exp(-x/2)/2', domain: [0, 8], id: 'sk', color: 'blue'}]}]},
          {say: 'Take many samples of twenty five from it, and find each mean.',
            do: [{draw: [{point: [1.6, 0], color: 'yellow'}, {point: [2.2, 0], color: 'yellow'}, {point: [1.9, 0], color: 'yellow'}, {point: [2.5, 0], color: 'yellow'}, {point: [1.7, 0], color: 'yellow'}]}]},
          {say: 'The means form a bell, centred on the population mean, which is two.',
            do: [{draw: {fn: 'exp(-(x-2)^2/0.32)/1.0026', domain: [0.4, 3.6], id: 'bell', color: 'yellow'}}]},
          {say: 'That is the central limit theorem: for a large sample, the sample mean is approximately normal, whatever the population looks like.',
            do: [{math: 'n \\text{ large:}\\ \\ \\bar X \\approx N\\left(\\mu,\\ \\dfrac{\\sigma^2}{n}\\right)'}]}
        ]
      },
      {
        chapter: 'Worked example', layout: 'split',
        figure: {view: [484, 516, -0.03, 0.11]},
        beats: [
          {say: 'Bag masses are normal: mean five hundred grams, standard deviation twelve. Find the chance that nine bags have a mean below four hundred and ninety four.',
            do: [{title: 'Probability for a mean'}, {math: 'X \\sim N(500,\\ 12^2),\\ \\ n = 9', id: 'q'}, {math: 'P(\\bar X < 494)', id: 'p'}]},
          {say: 'The sample mean has variance one hundred and forty four over nine, which is sixteen. So the standard error is four.',
            do: [{math: '\\bar X \\sim N\\left(500,\\ \\dfrac{144}{9}\\right) = N(500,\\ 4^2)', id: 'd'}, {draw: [{seg: [[484, 0], [516, 0]], color: 'muted'}, {fn: 'exp(-(x-500)^2/32)/10.026', id: 'c', color: 'blue'}, {label: [500, 0], text: '$500$', anchor: 's'}]}]},
          {say: 'Mark four hundred and ninety four, and shade everything below it.',
            do: [{draw: [{shade: {fn: 'exp(-(x-500)^2/32)/10.026', from: 484, to: 494}, id: 'sh', color: 'green'}, {label: [494, 0], text: '$494$', anchor: 's'}]}]},
          {say: 'Standardise with the standard error. Six below the mean is one and a half standard errors, so z is minus one point five.',
            do: [{math: 'z = \\dfrac{494 - 500}{4} = -1.5', id: 'z'}]},
          {say: 'The tables give point nine three three two for one point five. By symmetry, one minus that: point zero six six eight.',
            do: [{math: 'P = 1 - 0.9332 = 0.0668', id: 'a'}, {box: 'a'}]},
          {say: 'Your turn. The population standard deviation is twenty, and the sample size is one hundred. What is the standard error?',
            do: [{clear: 'board'}, {math: '\\sigma = 20,\\ \\ n = 100', id: 'tq'}, {try: 'Find the standard error of the sample mean.', seconds: 7}]},
          {say: 'Twenty over root one hundred is twenty over ten: two.',
            do: [{answer: '$\\dfrac{20}{\\sqrt{100}} = \\dfrac{20}{10} = 2$'}]}
        ]
      },
      {
        chapter: 'Unbiased estimates', layout: 'board',
        beats: [
          {say: 'Usually mu and sigma are unknown, so we estimate them. The sample mean x bar is an unbiased estimate of mu.',
            do: [{title: 'Unbiased estimates'}, {math: '\\hat\\mu = \\bar x = \\dfrac{\\sum x}{n}', id: 'mu', note: 'right on average'}]},
          {say: 'For the variance, divide by n minus one, not n. A sample sits closer to its own mean than the true one, so dividing by n is too small.',
            do: [{math: 's^2 = \\dfrac{\\sum x^2 - n\\bar x^2}{n - 1}', id: 's2'}]},
          {say: 'Example. Eight values, with total ninety six, and sum of squares twelve hundred and sixty four.',
            do: [{clear: 'board'}, {math: 'n = 8,\\ \\ \\sum x = 96,\\ \\ \\sum x^2 = 1264', id: 'g'}]},
          {say: 'The mean is ninety six over eight, which is twelve. Then twelve sixty four, minus eight times twelve squared, over seven.',
            do: [{math: '\\bar x = 12', id: 'xb'}, {math: 's^2 = \\dfrac{1264 - 8 \\times 12^2}{7}', id: 'f'}]},
          {say: 'That is one hundred and twelve over seven: sixteen.',
            do: [{math: 's^2 = \\dfrac{112}{7} = 16', id: 'r'}, {box: 'r'}]},
          {say: 'The common slip is dividing by eight. That gives fourteen: too small, a biased estimate.',
            do: [{clear: 'board'}, {math: '\\dfrac{112}{8} = 14', id: 'w', note: 'wrong: divide by $n - 1$'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Confidence intervals', layout: 'split',
        figure: {view: [-3.6, 3.6, -0.07, 0.46]},
        beats: [
          {say: 'A confidence interval is a range of believable values for mu. Start with the curve of the sample mean, measured in standard errors.',
            do: [{title: 'Confidence intervals'}, {draw: [{seg: [[-3.6, 0], [3.6, 0]], color: 'muted'}, {fn: '0.3989*exp(-x^2/2)', id: 'bell', color: 'blue'}]}]},
          {say: 'Ninety five percent of the area lies within one point nine six standard errors of the middle.',
            do: [{draw: [{shade: {fn: '0.3989*exp(-x^2/2)', from: -1.96, to: 1.96}, id: 'sh', color: 'green'}, {label: [-1.96, 0], text: '$-1.96$', anchor: 's'}, {label: [1.96, 0], text: '$1.96$', anchor: 's'}, {label: [0, 0.2], text: '$95\\%$'}]}]},
          {say: 'So x bar is usually within one point nine six standard errors of mu. Turn that round: mu is within that distance of x bar.',
            do: [{math: '\\bar x \\pm 1.96\\,\\dfrac{\\sigma}{\\sqrt{n}}', id: 'ci', note: '$95\\%$ interval'}, {box: 'ci'}]},
          {say: 'Other levels use other z values: one point six four five for ninety percent, two point five seven six for ninety nine.',
            do: [{math: '90\\%:\\ z = 1.645', id: 'z90'}, {math: '99\\%:\\ z = 2.576', id: 'z99'}]},
          {say: 'Example. Sigma is six, thirty six readings, mean forty one point five.',
            do: [{clear: 'board'}, {math: '\\sigma = 6,\\ n = 36,\\ \\bar x = 41.5', id: 'e'}]},
          {say: 'The standard error is six over six, one. So the margin is one point nine six times one.',
            do: [{math: '\\text{SE} = \\dfrac{6}{\\sqrt{36}} = 1', id: 'se'}, {math: '1.96 \\times 1 = 1.96', id: 'mg'}]},
          {say: 'The interval runs from thirty nine point five four to forty three point four six.',
            do: [{math: '(39.54,\\ 43.46)', id: 'res'}, {box: 'res'}]}
        ]
      },
      {
        chapter: 'What ninety five percent means', layout: 'figure',
        figure: {view: [38, 62, -0.5, 10.8]},
        beats: [
          {say: 'Here is the true mean, mu. It is fixed, but unknown.',
            do: [{title: 'What does ninety five percent mean?'}, {draw: [{seg: [[50, 0], [50, 10.4]], id: 'mu', color: 'yellow', dashed: true}, {label: [50, 0], text: '$\\mu$', anchor: 's'}]}]},
          {say: 'Each sample gives its own interval. Here are the first five.',
            do: [{draw: [{seg: [[45, 1], [53, 1]], color: 'blue'}, {seg: [[49, 2], [57, 2]], color: 'blue'}, {seg: [[43, 3], [51, 3]], color: 'blue'}, {seg: [[48, 4], [56, 4]], color: 'blue'}, {seg: [[53, 5], [61, 5]], color: 'pink'}]}]},
          {say: 'Five more. Again most catch mu. Only the pink one from before missed it.',
            do: [{draw: [{seg: [[44, 6], [52, 6]], color: 'blue'}, {seg: [[47, 7], [55, 7]], color: 'blue'}, {seg: [[42.5, 8], [50.5, 8]], color: 'blue'}, {seg: [[46.5, 9], [54.5, 9]], color: 'blue'}, {seg: [[49.5, 10], [57.5, 10]], color: 'blue'}]}]},
          {say: 'So ninety five percent describes the method: in the long run, nineteen in twenty such intervals catch mu.',
            do: [{math: '\\text{about } 95\\% \\text{ of intervals contain } \\mu'}]}
        ]
      },
      {
        chapter: 'Recap', layout: 'board',
        beats: [
          {say: 'Recap. The sample mean has mean mu and standard error sigma over root n, and is normal for large samples or a normal population.',
            do: [{title: 'Recap'}, {math: '\\bar X \\sim N\\left(\\mu,\\ \\dfrac{\\sigma^2}{n}\\right)', id: 'r1'}]},
          {say: 'Estimate the variance by dividing by n minus one.',
            do: [{math: 's^2 = \\dfrac{\\sum x^2 - n\\bar x^2}{n - 1}', id: 'r2'}]},
          {say: 'A confidence interval goes z standard errors either side of x bar.',
            do: [{math: '\\bar x \\pm z\\,\\dfrac{\\sigma}{\\sqrt{n}}', id: 'r3'}]},
          {say: 'For a proportion, use p hat, plus or minus z root p hat times one minus p hat, over n.',
            do: [{math: '\\hat p \\pm z\\sqrt{\\dfrac{\\hat p(1 - \\hat p)}{n}}', id: 'r4'}, {box: 'r4'}]}
        ]
      }
    ]
  }
};
