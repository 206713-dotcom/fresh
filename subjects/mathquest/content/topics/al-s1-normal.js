// The normal distribution (9709 Paper 5, section 5.5): X ~ N(mu, sigma^2), standardising with Z = (X - mu)/sigma,
// tail and "between" probabilities from the Phi table, finding x / mu / sigma from a probability, and the normal
// approximation to B(n, p) with a continuity correction. Binomial and discrete distributions are assumed
// (al-s1-discrete). Answers use 4 d.p. table values; a tolerance accepts a calculator's exact value too.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Standard normal cumulative distribution function Phi(z) (series for erf; accurate to ~1e-12 for |z| <= 5). */
const phi = z => {
  const x = Math.abs(z) / Math.SQRT2;
  let term = x, sum = x;
  for (let n = 1; n < 80; n++) { term *= -x * x / n; sum += term / (2 * n + 1); }
  const e = 2 / Math.sqrt(Math.PI) * sum;
  return z >= 0 ? 0.5 + e / 2 : 0.5 - e / 2;
};
/** Phi(z) as a 4 d.p. table gives it (negative z by symmetry, as a student would). */
const L = z => (z >= 0 ? roundTo(phi(z), 4) : roundTo(1 - roundTo(phi(-z), 4), 4));
/** P(Z > z) from the table. */
const R = z => roundTo(1 - L(z), 4);
/** A probability to 4 d.p. as text (keeps trailing zeros). */
/** True when the 4th decimal place is 0, so asking for 4 d.p. would not test rounding. */
const endsZero = x => Math.abs(roundTo(x * 1000, 6) - Math.round(roundTo(x * 1000, 6))) < 1e-9;
const p4 = x => roundTo(x, 4).toFixed(4);
/** Typed probability answer: 4 d.p., and a little slack so a calculator's exact value is accepted too. */
const prob = v => ({type: 'number', value: v, dp: 4, tol: 0.0002});
/** Bracket a negative number when it is substituted. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));

/** Working for a one-tail standard normal probability, with the table value. side: 'left' | 'right'. */
const tailLine = (z, side) => {
  const a = tex.num(Math.abs(z));
  if (side === 'left') {
    return z >= 0 ? `P(Z < ${tex.num(z)}) = \\Phi(${a}) = ${p4(L(z))}`
      : `P(Z < ${tex.num(z)}) = 1 - \\Phi(${a}) = 1 - ${p4(L(-z))} = ${p4(L(z))}`;
  }
  return z >= 0 ? `P(Z > ${tex.num(z)}) = 1 - \\Phi(${a}) = 1 - ${p4(L(z))} = ${p4(R(z))}`
    : `P(Z > ${tex.num(z)}) = \\Phi(${a}) = ${p4(R(z))}`;
};
/** Working for Phi(z) with negative z by symmetry. */
const phiLine = z => (z >= 0 ? `\\Phi(${tex.num(z)}) = ${p4(L(z))}`
  : `\\Phi(${tex.num(z)}) = 1 - \\Phi(${tex.num(-z)}) = 1 - ${p4(L(-z))} = ${p4(L(z))}`);

/** A standard normal bell curve, with optional shaded z-intervals and labelled z positions (drawn for practice cards). */
const BELL = '0.4*exp(-x^2/2)';
const bell = (shades = [], marks = []) => ({
  view: [-3.8, 3.8, -0.1, 0.47],
  items: [
    {seg: [[-3.8, 0], [3.8, 0]], color: 'muted'},
    ...shades.map(([a, b]) => ({shade: {fn: BELL, from: a, to: b}, color: 'pink'})),
    {fn: BELL, color: 'blue'},
    ...marks.flatMap(([z, text]) => [
      {seg: [[z, 0], [z, 0.4 * Math.exp(-z * z / 2)]], color: 'muted', dashed: true},
      {label: [z, 0], text, anchor: 's'}
    ])
  ]
});

const CTX = [
  'The mass of a loaf of bread, $X$ grams, is',
  'The time taken to walk to school, $X$ minutes, is',
  'The height of a sunflower, $X$ cm, is',
  'The life of a battery, $X$ hours, is',
  'The mark, $X$, scored by a student in a test is',
  'The length of a steel pipe, $X$ mm, is'
];

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'al-s1-normal',
  title: 'The normal distribution',
  unit: 'al-stat1',
  tier: 'stat1',
  requires: ['al-s1-discrete'],
  syllabus: {'9709': ['5.5']},
  summary: 'Standardise a normal variable, read tail probabilities from the table, work backwards to find x, the mean or the standard deviation, and approximate a binomial with a continuity correction.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Heights, masses, reaction times and measurement errors all pile up in the same bell shape, so the normal distribution is how scientists, manufacturers and examiners decide what counts as typical and what counts as unusual.',
    sections: [
      {
        title: 'The bell curve and what the numbers mean',
        body: [
          'A **normal distribution** is a continuous distribution whose curve is a symmetrical bell. It is fixed by two numbers: the mean $\\mu$, which is where the middle sits, and the standard deviation $\\sigma$, which sets the spread. We write $X \\sim N(\\mu, \\sigma^2)$.',
          'Look at the second number: it is the **variance** $\\sigma^2$, not the standard deviation. In $N(50, 16)$ the variance is $16$, so the standard deviation is $\\sqrt{16} = 4$.',
          'Because $X$ is continuous, probability is **area under the curve**. The total area is $1$, the curve is symmetric about $\\mu$, so half the area is each side of the mean, and $P(X = \\text{a single value}) = 0$. That means $P(X > a)$ and $P(X \\ge a)$ are the same.'
        ],
        tip: 'Always sketch the curve and shade the area you want. The sketch tells you whether to subtract from $1$, and it catches answers that cannot be right (a small tail cannot have probability $0.84$).'
      },
      {
        title: 'Standardising and using the table',
        body: [
          'The table is only for the **standard normal** $Z \\sim N(0, 1)$. To use it, convert $X$ to $Z$: subtract the mean to centre the curve on $0$, then divide by $\\sigma$ so that one unit is one standard deviation. The $z$-value says how many standard deviations a value lies from the mean.',
          'The table gives $\\Phi(z) = P(Z < z)$, the area to the **left** of $z$. For a right tail use $P(Z > z) = 1 - \\Phi(z)$. For a negative $z$ use symmetry: $\\Phi(-z) = 1 - \\Phi(z)$. For an interval, take the larger left area minus the smaller: $P(a < Z < b) = \\Phi(b) - \\Phi(a)$.'
        ],
        formula: 'Z = \\dfrac{X - \\mu}{\\sigma}, \\qquad P(Z > z) = 1 - \\Phi(z), \\qquad \\Phi(-z) = 1 - \\Phi(z)',
        tip: 'Show the standardising line in full: $z = \\dfrac{x - \\mu}{\\sigma}$ with the numbers in. Cambridge mark schemes award a method mark for it.'
      },
      {
        title: 'Working backwards',
        body: [
          'Sometimes the probability is given and something is missing. Turn it into a left-tail probability, look **inside** the table for it to find $z$, then solve $z = \\dfrac{x - \\mu}{\\sigma}$ for the unknown.',
          'If a probability below $0.5$ is a left tail, the $z$-value is negative (the value lies below the mean). When two unknowns $\\mu$ and $\\sigma$ are involved, you get two equations $x_1 - \\mu = z_1 \\sigma$ and $x_2 - \\mu = z_2 \\sigma$. Subtract them to cancel $\\mu$.'
        ],
        tip: 'Check the sign of $z$ before you solve. A value below the mean has a negative $z$, and a quick sketch confirms it.'
      },
      {
        title: 'The normal approximation to the binomial',
        body: [
          'When $X \\sim B(n, p)$ with $n$ large, the bar chart looks like a bell. We use $Y \\sim N(np,\\ npq)$ as long as $np > 5$ and $nq > 5$, where $q = 1 - p$.',
          'But $X$ is discrete and $Y$ is continuous. The bar for the whole number $r$ covers the interval from $r - 0.5$ to $r + 0.5$, so we move the boundary by **half a unit** (the **continuity correction**) to include or exclude the right bars. At least $58$ means the bar for $58$ and everything above: $Y > 57.5$.'
        ],
        formula: 'X \\ge k \\to Y > k - 0.5, \\quad X \\le k \\to Y < k + 0.5, \\quad X > k \\to Y > k + 0.5, \\quad X < k \\to Y < k - 0.5',
        tip: 'Write the list of whole numbers you want first ("$58, 59, 60, \\ldots$"). The correct boundary is half a unit before the first one you need.'
      }
    ],
    keyFacts: [
      {label: 'Standardising', tex: 'Z = \\dfrac{X - \\mu}{\\sigma}, \\quad X \\sim N(\\mu, \\sigma^2)'},
      {label: 'Right tail', tex: 'P(Z > z) = 1 - \\Phi(z)'},
      {label: 'Negative z (symmetry)', tex: '\\Phi(-z) = 1 - \\Phi(z)'},
      {label: 'Between two values', tex: 'P(a < Z < b) = \\Phi(b) - \\Phi(a)'},
      {label: 'Normal approximation to B(n, p)', tex: 'Y \\sim N(np,\\ npq), \\quad np > 5,\\ nq > 5'},
      {label: 'Continuity correction', tex: 'P(X \\ge k) \\approx P(Y > k - 0.5)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A tail probability',
      level: 1,
      question: 'The mass $X$ g of a bag of flour is normally distributed with mean $500$ and variance $100$. Find the probability that a bag has mass less than $485$ g. (Use $\\Phi(1.5) = 0.9332$.)',
      steps: [
        {text: 'The second number in $N(\\mu, \\sigma^2)$ is the variance, so the standard deviation is its square root.', tex: '\\sigma = \\sqrt{100} = 10'},
        {text: 'The table is for $Z$, so standardise: subtract the mean, divide by $\\sigma$. A negative answer says $485$ is below the mean.', tex: 'z = \\dfrac{485 - 500}{10} = -1.5'},
        {text: 'We want the area to the left of $-1.5$. By symmetry this equals the right-hand tail beyond $+1.5$, which is $1 - \\Phi(1.5)$.', tex: 'P(X < 485) = P(Z < -1.5) = 1 - \\Phi(1.5)'},
        {text: 'Substitute the table value.', tex: '= 1 - 0.9332 = 0.0668'},
        {text: 'Sense check: $485$ is $1.5$ standard deviations below the mean, so a small tail of about $7\\%$ is believable.'}
      ],
      answer: '$0.0668$'
    },
    {
      title: 'Between two values',
      level: 2,
      question: '$X \\sim N(64, 16)$. Find $P(60 < X < 70)$. (Use $\\Phi(1.5) = 0.9332$ and $\\Phi(1) = 0.8413$.)',
      steps: [
        {text: 'The variance is $16$, so $\\sigma = 4$. Standardise both ends of the interval.', tex: 'z_1 = \\dfrac{60 - 64}{4} = -1, \\qquad z_2 = \\dfrac{70 - 64}{4} = 1.5'},
        {text: 'The area between two values is the larger left area minus the smaller left area.', tex: 'P(-1 < Z < 1.5) = \\Phi(1.5) - \\Phi(-1)'},
        {text: 'The table has no negative $z$, so use symmetry: the left tail below $-1$ equals $1 - \\Phi(1)$.', tex: '\\Phi(-1) = 1 - 0.8413 = 0.1587'},
        {text: 'Now subtract.', tex: '0.9332 - 0.1587 = 0.7745'},
        {text: 'Sense check: the interval runs from one standard deviation below the mean to $1.5$ above, which is a big chunk of the area, so about $77\\%$ is right.'}
      ],
      answer: '$0.7745$'
    },
    {
      title: 'Binomial approximated by the normal',
      level: 3,
      question: 'A student guesses the answer to each of $100$ true/false questions. Use a normal approximation to find the probability that she gets more than $60$ correct. (Use $\\Phi(2.1) = 0.9821$.)',
      steps: [
        {text: 'Let $X$ be the number correct, so $X \\sim B(100, 0.5)$. Check the conditions for a normal approximation.', tex: 'np = 50 > 5, \\quad nq = 50 > 5'},
        {text: 'Match the mean and variance of the binomial.', tex: 'Y \\sim N(50, 25), \\quad \\sigma = 5'},
        {text: '"More than $60$" means $61, 62, \\ldots$. The bar for $61$ starts at $60.5$, so that is the boundary: the continuity correction.', tex: 'P(X > 60) \\approx P(Y > 60.5)'},
        {text: 'Standardise the boundary.', tex: 'z = \\dfrac{60.5 - 50}{5} = 2.1'},
        {text: 'It is a right tail, so subtract the left area from $1$.', tex: 'P(Z > 2.1) = 1 - 0.9821 = 0.0179'}
      ],
      answer: '$0.0179$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'For $X \\sim N(50, 16)$: $z = \\dfrac{54 - 50}{16} = 0.25$.',
      right: '$\\sigma = \\sqrt{16} = 4$, so $z = \\dfrac{54 - 50}{4} = 1$.',
      why: 'The second number in $N(\\mu, \\sigma^2)$ is the **variance**. Dividing by it makes $z$ too small. Always take the square root first: $54$ is one standard deviation above the mean, not a quarter of one.'
    },
    {
      wrong: '$P(Z > 1.2) = \\Phi(1.2) = 0.8849$.',
      right: '$P(Z > 1.2) = 1 - 0.8849 = 0.1151$.',
      why: 'The table gives the area to the **left**. A right tail is the part that is left over, so subtract from $1$. A sketch shows it at once: the tail beyond $1.2$ is small, but $0.8849$ is most of the curve.'
    },
    {
      wrong: '$X \\sim B(100, 0.5)$: $P(X \\ge 58) \\approx P(Y > 58)$.',
      right: '$P(X \\ge 58) \\approx P(Y > 57.5)$.',
      why: 'The bar for $58$ spans $57.5$ to $58.5$, and we want all of it. $P(Y > 58)$ cuts the bar for $58$ in half and leaves half of it out.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q-z-score', level: 1, calc: false,
      prompt: '$X \\sim N(30, 25)$. Find the $z$-value corresponding to $x = 20$.',
      answer: {type: 'number', value: -2},
      hint: 'The 25 is the variance. Take its square root to get the standard deviation, then use $z = \\dfrac{x - \\mu}{\\sigma}$.',
      solution: ['$\\sigma = \\sqrt{25} = 5$', '$z = \\dfrac{20 - 30}{5} = \\dfrac{-10}{5} = -2$', 'A negative $z$ means $20$ is below the mean: two standard deviations below.']
    },
    {
      id: 'q-right-tail', level: 1, calc: false,
      prompt: 'For the standard normal variable $Z$, $\\Phi(1.2) = 0.8849$. Find $P(Z > 1.2)$.',
      figure: bell([[1.2, 3.8]], [[1.2, '$1.2$']]),
      answer: prob(0.1151),
      hint: 'The table gives the area to the left of $1.2$. The total area under the curve is $1$.',
      solution: ['$P(Z > 1.2) = 1 - \\Phi(1.2)$', '$= 1 - 0.8849 = 0.1151$']
    },
    {
      id: 'q-sd-mcq', level: 1, calc: false,
      prompt: '$X \\sim N(40, 64)$. What is the standard deviation of $X$?',
      answer: {
        type: 'mcq', choices: ['$8$', '$64$', '$40$', '$32$'], correct: 0,
        why: {
          1: '$64$ is the variance $\\sigma^2$, written second in $N(\\mu, \\sigma^2)$. The standard deviation is its square root.',
          2: '$40$ is the mean $\\mu$, the first parameter.',
          3: 'Halving $64$ is not the same as square-rooting it. $\\sigma = \\sqrt{\\sigma^2}$.'
        }
      },
      hint: 'In $N(\\mu, \\sigma^2)$ the second number is the variance.',
      solution: ['The parameters of $N(\\mu, \\sigma^2)$ are the mean and the variance.', '$\\sigma^2 = 64$, so $\\sigma = \\sqrt{64} = 8$.']
    },
    {
      id: 'q-unstandardise', level: 1, calc: false,
      prompt: '$X \\sim N(40, 64)$. A value of $X$ has a $z$-value of $-1.5$. Find this value of $X$.',
      answer: {type: 'number', value: 28},
      hint: 'Rearrange $z = \\dfrac{x - \\mu}{\\sigma}$ to make $x$ the subject, remembering that $\\sigma$ is the square root of the variance.',
      solution: ['$\\sigma = \\sqrt{64} = 8$', '$x = \\mu + z\\sigma = 40 + (-1.5) \\times 8 = 40 - 12$', '$x = 28$']
    },
    {
      id: 'q-cc-mcq', level: 1, calc: false,
      prompt: '$X$ is a discrete variable taking whole-number values and is approximated by a continuous normal variable $Y$. Which of these is the continuity-corrected form of $P(X \\le 12)$?',
      answer: {
        type: 'mcq', choices: ['$P(Y < 12.5)$', '$P(Y < 11.5)$', '$P(Y < 12)$', '$P(Y > 12.5)$'], correct: 0,
        why: {
          1: '$11.5$ would leave out half of the bar for $12$, but $X \\le 12$ includes the whole bar for $12$.',
          2: 'This is the uncorrected boundary: it cuts the bar for $12$ in half.',
          3: 'The direction is wrong: $X \\le 12$ is a left-hand region, so we need $Y <$ something.'
        }
      },
      hint: 'The bar for $12$ runs from $11.5$ to $12.5$. You want all of it, and everything below it.',
      solution: ['The bar for $12$ spans $11.5$ to $12.5$.', '$X \\le 12$ includes all of this bar, so the boundary is its right-hand edge.', '$P(X \\le 12) \\approx P(Y < 12.5)$.']
    },
    {
      id: 'q-tail-mass', level: 2, calc: false,
      prompt: 'The lifetime $X$ hours of a lamp is normally distributed with mean $200$ and variance $400$. Find $P(X > 230)$ to $4$ decimal places. (Use $\\Phi(1.5) = 0.9332$.)',
      figure: bell([[1.5, 3.8]], [[0, '$200$'], [1.5, '$230$']]),
      answer: prob(0.0668),
      hint: 'Variance $400$ means a standard deviation you can find by square-rooting. Standardise $230$, then use a right tail.',
      solution: ['$\\sigma = \\sqrt{400} = 20$', '$z = \\dfrac{230 - 200}{20} = 1.5$', '$P(X > 230) = P(Z > 1.5) = 1 - 0.9332 = 0.0668$']
    },
    {
      id: 'q-between', level: 2, calc: false,
      prompt: '$X \\sim N(60, 25)$. Find $P(55 < X < 70)$ to $4$ decimal places. (Use $\\Phi(2) = 0.9772$ and $\\Phi(1) = 0.8413$.)',
      figure: bell([[-1, 2]], [[0, '$60$'], [-1, '$55$'], [2, '$70$']]),
      answer: prob(0.8185),
      hint: 'Standardise both $55$ and $70$ with $\\sigma = 5$. For an interval, subtract the smaller left area from the larger.',
      solution: ['$\\sigma = 5$: $z_1 = \\dfrac{55 - 60}{5} = -1$, $z_2 = \\dfrac{70 - 60}{5} = 2$', '$P(-1 < Z < 2) = \\Phi(2) - \\Phi(-1)$', '$\\Phi(-1) = 1 - 0.8413 = 0.1587$', '$P = 0.9772 - 0.1587 = 0.8185$']
    },
    {
      id: 'q-find-x', level: 2, calc: false,
      prompt: '$X \\sim N(50, 16)$ and $P(X < x) = 0.9332$. Given that $\\Phi(1.5) = 0.9332$, find the value of $x$.',
      figure: bell([[-3.8, 1.5]], [[0, '$50$'], [1.5, '$x$']]),
      answer: {type: 'number', value: 56},
      hint: 'First decide the $z$-value that matches the probability, then reverse the standardising: $x = \\mu + z\\sigma$.',
      solution: ['$P(X < x) = 0.9332 = \\Phi(1.5)$, so $z = 1.5$.', '$\\sigma = \\sqrt{16} = 4$', '$x = 50 + 1.5 \\times 4 = 56$']
    },
    {
      id: 'q-standardise-mcq', level: 2, calc: false,
      prompt: '$X \\sim N(30, 4)$. Which of these is equal to $P(X > 34)$?',
      answer: {
        type: 'mcq', choices: ['$P(Z > 2)$', '$P(Z > 1)$', '$P(Z > 4)$', '$P(Z > 17)$'], correct: 0,
        why: {
          1: 'You divided by the variance $4$. The standard deviation is $\\sqrt{4} = 2$.',
          2: 'You subtracted the mean but did not divide by the standard deviation.',
          3: 'You divided $34$ by $2$ without subtracting the mean first.'
        }
      },
      hint: 'Standardise with $z = \\dfrac{x - \\mu}{\\sigma}$, and watch what the second number in $N(30, 4)$ is.',
      solution: ['$\\sigma = \\sqrt{4} = 2$', '$z = \\dfrac{34 - 30}{2} = 2$', '$P(X > 34) = P(Z > 2)$']
    },
    {
      id: 'q-find-sigma', level: 2, calc: false,
      prompt: '$X \\sim N(80, \\sigma^2)$ and $P(X > 92) = 0.0668$. Given that $\\Phi(1.5) = 0.9332$, find $\\sigma$.',
      figure: bell([[1.5, 3.8]], [[0, '$80$'], [1.5, '$92$']]),
      answer: {type: 'number', value: 8},
      hint: 'Write the probability as a left tail first. Then find $z$ from the table and solve $z = \\dfrac{92 - 80}{\\sigma}$.',
      solution: ['$P(X < 92) = 1 - 0.0668 = 0.9332$, so $z = 1.5$.', '$\\dfrac{92 - 80}{\\sigma} = 1.5$', '$\\sigma = \\dfrac{12}{1.5} = 8$']
    },
    {
      id: 'q-binom-small', level: 2, calc: false,
      prompt: '$X \\sim B(100, 0.5)$. Use a normal approximation to find $P(X < 45)$ to $4$ decimal places. (Use $\\Phi(1.1) = 0.8643$.)',
      answer: prob(0.1357),
      hint: 'Find the mean and variance of the approximating normal, then correct the boundary: $X < 45$ stops at $44$.',
      solution: ['$Y \\sim N(50, 25)$, so $\\sigma = 5$.', '$P(X < 45) = P(X \\le 44) \\approx P(Y < 44.5)$', '$z = \\dfrac{44.5 - 50}{5} = -1.1$', '$P(Z < -1.1) = 1 - 0.8643 = 0.1357$']
    },
    {
      id: 'q-mu-sigma', level: 3, calc: false,
      prompt: '$X \\sim N(\\mu, \\sigma^2)$, $P(X > 68) = 0.1587$ and $P(X < 44) = 0.0228$. Find $\\mu$ and $\\sigma$. Give your answer as $(\\mu, \\sigma)$. (Use $\\Phi(1) = 0.8413$ and $\\Phi(2) = 0.9772$.)',
      answer: {type: 'point', value: [60, 8]},
      hint: 'Turn each probability into a $z$-value (the second one is a left tail below the mean, so its $z$ is negative). Then solve the two equations for $\\mu$ and $\\sigma$.',
      solution: ['$P(X < 68) = 1 - 0.1587 = 0.8413$, so $\\dfrac{68 - \\mu}{\\sigma} = 1$.', '$P(X < 44) = 0.0228 = 1 - 0.9772$, so $\\dfrac{44 - \\mu}{\\sigma} = -2$.', '$68 - \\mu = \\sigma$ and $44 - \\mu = -2\\sigma$. Subtract: $24 = 3\\sigma$, so $\\sigma = 8$.', '$\\mu = 68 - 8 = 60$.']
    },
    {
      id: 'q-apples', level: 3, calc: true,
      prompt: 'The masses of apples from an orchard are normally distributed with mean $180$ g and standard deviation $10$ g. A box holds $500$ apples. Find the number of apples in the box that are expected to have mass between $165$ g and $195$ g, to the nearest whole number. (Use $\\Phi(1.5) = 0.9332$.)',
      figure: bell([[-1.5, 1.5]], [[0, '$180$'], [-1.5, '$165$'], [1.5, '$195$']]),
      answer: {type: 'number', value: 433, dp: 0},
      hint: 'The two ends are the same distance from the mean. Find the probability of lying between them, then multiply by the number of apples.',
      solution: ['$z = \\dfrac{195 - 180}{10} = 1.5$ and $z = \\dfrac{165 - 180}{10} = -1.5$', '$P(-1.5 < Z < 1.5) = 0.9332 - (1 - 0.9332) = 0.8664$', 'Expected number $= 500 \\times 0.8664 = 433.2$', 'About $433$ apples.']
    },
    {
      id: 'q-coin-exam', level: 3, calc: false,
      prompt: 'A fair coin is tossed $100$ times. The random variable $X$ is the number of heads. Use a normal approximation to find the probability of at most $41$ heads. Give your answer to $4$ decimal places. (Use $\\Phi(1.7) = 0.9554$.)',
      answer: prob(0.0446),
      hint: 'State the normal approximation and check $np > 5$ and $nq > 5$. At most $41$ includes the whole bar for $41$.',
      solution: ['$X \\sim B(100, 0.5)$, $np = nq = 50 > 5$, so $Y \\sim N(50, 25)$.', '$P(X \\le 41) \\approx P(Y < 41.5)$', '$z = \\dfrac{41.5 - 50}{5} = -1.7$', '$P(Z < -1.7) = 1 - 0.9554 = 0.0446$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Find a z-value from x (variance or standard deviation given)
      id: 'g-zscore', level: 1,
      make(r) {
        const sd = r.pick([2, 4, 6, 8, 10, 12]), mu = r.int(30, 90);
        const k = r.pick([-2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5]);
        const x = mu + k * sd, byVar = r.chance(0.5);
        const spread = byVar ? `variance $${sd * sd}$` : `standard deviation $${sd}$`;
        return {
          level: 1, calc: false,
          prompt: `${r.pick(CTX)} normally distributed with mean $${mu}$ and ${spread}. Find the $z$-value corresponding to $X = ${x}$.`,
          answer: {type: 'number', value: k},
          hint: 'Subtract the mean from the value, then divide by the standard deviation (the square root of the variance, if that is what you are given).',
          solution: [
            ...(byVar ? [`$\\sigma = \\sqrt{${sd * sd}} = ${sd}$`] : []),
            `$z = \\dfrac{x - \\mu}{\\sigma} = \\dfrac{${x} - ${mu}}{${sd}} = \\dfrac{${tex.num(x - mu)}}{${sd}} = ${tex.num(k)}$`
          ]
        };
      }
    },
    {
      // Find x from a z-value
      id: 'g-unstandardise', level: 1,
      make(r) {
        const sd = r.pick([2, 4, 6, 8, 10, 12]), mu = r.int(40, 90);
        const k = r.pick([-2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5]);
        const x = mu + k * sd, v = sd * sd;
        const letter = r.pick(['X', 'T', 'W']);
        return {
          level: 1, calc: false,
          prompt: `$${letter} \\sim N(${mu}, ${v})$. A value of $${letter}$ has a $z$-value of $${tex.num(k)}$. Find this value of $${letter}$.`,
          answer: {type: 'number', value: x},
          hint: 'Rearrange $z = \\dfrac{x - \\mu}{\\sigma}$ to make $x$ the subject. The second number in $N(\\mu, \\sigma^2)$ is the variance.',
          solution: [
            `$\\sigma = \\sqrt{${v}} = ${sd}$`,
            `$x = \\mu + z\\sigma = ${mu} + ${par(k)} \\times ${sd}$`,
            `$x = ${tex.num(x)}$`
          ]
        };
      }
    },
    {
      // Continuity correction: which boundary?
      id: 'g-continuity', level: 1,
      make(r) {
        const n = r.pick([40, 60, 80, 100, 200]), p = r.pick([0.3, 0.4, 0.5]);
        const k = r.int(Math.round(n * p) - 8, Math.round(n * p) + 8);
        const op = r.pick([
          {tex: '\\geq', cmp: '>', shift: -0.5, why: 'includes the bar for $k$ and everything above it'},
          {tex: '>', cmp: '>', shift: 0.5, why: 'starts with the bar for $k + 1$'},
          {tex: '\\leq', cmp: '<', shift: 0.5, why: 'includes the bar for $k$ and everything below it'},
          {tex: '<', cmp: '<', shift: -0.5, why: 'stops with the bar for $k - 1$'}
        ]);
        const c = k + op.shift;
        return {
          level: 1, calc: false,
          prompt: `$X \\sim B(${n}, ${p})$ is approximated by a normal variable $Y$. Using a continuity correction, $P(X ${op.tex} ${k})$ is approximated by $P(Y ${op.cmp} c)$. Find $c$.`,
          answer: {type: 'number', value: c},
          hint: 'Each whole number $r$ is the bar from $r - 0.5$ to $r + 0.5$. Write down which whole numbers you need, then find the edge of the first or last bar.',
          solution: [
            `$X ${op.tex} ${k}$ ${op.why.replace(/\$k \+ 1\$/, `$${k + 1}$`).replace(/\$k - 1\$/, `$${k - 1}$`).replace(/\$k\$/, `$${k}$`)}.`,
            `The boundary is half a unit from ${tex.num(op.shift > 0 ? k : k)}: $c = ${k} ${op.shift > 0 ? '+' : '-'} 0.5 = ${tex.num(c)}$`
          ]
        };
      }
    },
    {
      // One-tail probability, standardise then table
      id: 'g-tail', level: 2,
      make(r) {
        const sd = r.pick([4, 8, 12, 20]), mu = r.int(40, 120);
        const k = r.pick([-2.5, -2, -1.75, -1.5, -1.25, -1, -0.75, -0.5, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5]);
        const x = mu + k * sd, side = r.pick(['left', 'right']);
        const ans = side === 'left' ? L(k) : R(k);
        const rel = side === 'left' ? '<' : '>';
        const ctx = r.pick(CTX);
        return {
          level: 2, calc: false,
          prompt: `${ctx} normally distributed with mean $${mu}$ and variance $${sd * sd}$. Find $P(X ${rel} ${x})$ to $4$ decimal places.`,
          figure: bell([side === 'left' ? [-3.8, k] : [k, 3.8]], [[0, `$${mu}$`], [k, `$${x}$`]]),
          answer: prob(ans),
          hint: 'Standardise with the standard deviation (not the variance), sketch the area you want, and remember the table gives areas to the left.',
          solution: [
            `$\\sigma = \\sqrt{${sd * sd}} = ${sd}$, so $z = \\dfrac{${x} - ${mu}}{${sd}} = ${tex.num(k)}$`,
            `$${tailLine(k, side)}$`,
            `$P(X ${rel} ${x}) = ${p4(ans)}$`
          ]
        };
      }
    },
    {
      // Probability between two values
      id: 'g-between', level: 2,
      make(r) {
        const sd = r.pick([4, 8, 12, 20]), mu = r.int(40, 120);
        const zs = [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5];
        let a = r.pick(zs), b = r.pick(zs);
        while (b - a < 1 || endsZero(roundTo(L(b) - L(a), 4))) { a = r.pick(zs); b = r.pick(zs); }
        const x1 = mu + a * sd, x2 = mu + b * sd, ans = roundTo(L(b) - L(a), 4);
        const marks = [[a, `$${x1}$`], [b, `$${x2}$`]];
        if (Math.abs(a) >= 1 || Math.abs(b) >= 1) marks.unshift([0, `$${mu}$`]);
        if (Math.abs(a) < 1 && Math.abs(b) < 1) marks.length = 2;
        return {
          level: 2, calc: false,
          prompt: `$X \\sim N(${mu}, ${sd * sd})$. Find $P(${x1} < X < ${x2})$ to $4$ decimal places.`,
          figure: bell([[a, b]], Math.abs(a) >= 0.75 && Math.abs(b) >= 0.75 ? marks : marks.filter(m => m[0] !== 0)),
          answer: prob(ans),
          hint: 'Standardise both ends. The area between is the larger left area minus the smaller left area. Use symmetry for a negative $z$.',
          solution: [
            `$\\sigma = ${sd}$: $z_1 = \\dfrac{${x1} - ${mu}}{${sd}} = ${tex.num(a)}$, $z_2 = \\dfrac{${x2} - ${mu}}{${sd}} = ${tex.num(b)}$`,
            `$P(${tex.num(a)} < Z < ${tex.num(b)}) = \\Phi(${tex.num(b)}) - \\Phi(${tex.num(a)})$`,
            `$${phiLine(b)}$ and $${phiLine(a)}$`,
            `$P = ${p4(L(b))} - ${p4(L(a))} = ${p4(ans)}$`
          ]
        };
      }
    },
    {
      // Given a probability, find sigma or mu
      id: 'g-find-parameter', level: 2,
      make(r) {
        const sd = r.pick([2, 4, 6, 8, 10]), mu = r.int(30, 90);
        const k = r.pick([-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5]);
        const x = mu + k * sd, askSigma = r.chance(0.5), upper = r.chance(0.5);
        const pLeft = L(k), given = upper ? roundTo(1 - pLeft, 4) : pLeft;
        const stmt = `P(X ${upper ? '>' : '<'} ${x}) = ${p4(given)}`;
        const known = askSigma ? `$X \\sim N(${mu}, \\sigma^2)$` : `$X \\sim N(\\mu, ${sd * sd})$`;
        const zLine = upper
          ? `$P(X < ${x}) = 1 - ${p4(given)} = ${p4(pLeft)}$, so from the table $z = ${tex.num(k)}$.`
          : `From the table, $\\Phi(z) = ${p4(pLeft)}$ gives $z = ${tex.num(k)}$.`;
        return {
          level: 2, calc: false,
          prompt: `${known} and $${stmt}$. Find ${askSigma ? '$\\sigma$' : '$\\mu$'}.`,
          answer: {type: 'number', value: askSigma ? sd : mu},
          hint: 'Write the probability as a left tail, find the matching $z$-value inside the table, then solve $z = \\dfrac{x - \\mu}{\\sigma}$ for the unknown.',
          solution: askSigma
            ? [zLine, `$\\dfrac{${x} - ${mu}}{\\sigma} = ${tex.num(k)}$`, `$\\sigma = \\dfrac{${tex.num(x - mu)}}{${tex.num(k)}} = ${sd}$`]
            : [zLine, `$\\dfrac{${x} - \\mu}{${sd}} = ${tex.num(k)}$`, `$\\mu = ${x} - ${par(k)} \\times ${sd} = ${mu}$`]
        };
      }
    },
    {
      // Two probabilities give two equations for mu and sigma
      id: 'g-mu-sigma', level: 3,
      make(r) {
        const sd = r.pick([4, 6, 8, 10]), mu = r.int(30, 90);
        const zs = [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2];
        let k1 = r.pick(zs), k2 = r.pick(zs);
        while (k2 - k1 < 1) { k1 = r.pick(zs); k2 = r.pick(zs); }
        const x1 = mu + k1 * sd, x2 = mu + k2 * sd;
        const up1 = r.chance(0.5), up2 = r.chance(0.5);
        const pr = (x, k, up) => `P(X ${up ? '>' : '<'} ${x}) = ${p4(up ? R(k) : L(k))}`;
        const zl = (x, k, up) => (up
          ? `$P(X > ${x}) = ${p4(R(k))}$, so $P(X < ${x}) = ${p4(L(k))}$ and $z = ${tex.num(k)}$: $${x} - \\mu = ${tex.coef(k, '\\sigma', true)}$`
          : `$P(X < ${x}) = ${p4(L(k))}$, so $z = ${tex.num(k)}$: $${x} - \\mu = ${tex.coef(k, '\\sigma', true)}$`);
        return {
          level: 3, calc: false,
          prompt: `$X \\sim N(\\mu, \\sigma^2)$, $${pr(x1, k1, up1)}$ and $${pr(x2, k2, up2)}$. Find $\\mu$ and $\\sigma$. Give your answer as $(\\mu, \\sigma)$.`,
          answer: {type: 'point', value: [mu, sd]},
          hint: 'Convert each probability to a $z$-value, using symmetry or $1 - p$ where needed. That gives two equations in $\\mu$ and $\\sigma$: subtract them to remove $\\mu$.',
          solution: [
            zl(x1, k1, up1),
            zl(x2, k2, up2),
            `Subtract: $${x2} - ${x1} = ${tex.coef(k2 - k1, '\\sigma', true)}$, so $\\sigma = ${sd}$`,
            `$\\mu = ${x1} - ${par(k1)} \\times ${sd} = ${mu}$`
          ]
        };
      }
    },
    {
      // Normal approximation to B(n, 0.5) with continuity correction
      id: 'g-binom-approx', level: 3,
      make(r) {
        const n = r.pick([25, 100, 400]), mu = n / 2, sd = Math.sqrt(n) / 2;
        const op = r.pick([
          {tex: '\\geq', cmp: '>', shift: -0.5, side: 'right', say: 'at least'},
          {tex: '>', cmp: '>', shift: 0.5, side: 'right', say: 'more than'},
          {tex: '\\leq', cmp: '<', shift: 0.5, side: 'left', say: 'at most'},
          {tex: '<', cmp: '<', shift: -0.5, side: 'left', say: 'fewer than'}
        ]);
        let k, z;
        do { k = Math.round(mu + sd * r.pick([-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2])); z = roundTo((k + op.shift - mu) / sd, 2); } while (Math.abs(z) < 0.2 || Math.abs(z) > 2.6 || endsZero(op.side === 'left' ? L(z) : R(z)));
        const b = k + op.shift, ans = op.side === 'left' ? L(z) : R(z);
        const ctx = r.pick([
          `A student guesses the answer to each of $${n}$ true/false questions. Let $X$ be the number answered correctly.`,
          `A fair coin is tossed $${n}$ times. Let $X$ be the number of heads.`,
          `A fair two-sided spinner, red on one side and blue on the other, is spun $${n}$ times. Let $X$ be the number of times it lands on red.`
        ]);
        return {
          level: 3, calc: false,
          prompt: `${ctx} Use a normal approximation to find $P(X ${op.tex} ${k})$, giving your answer to $4$ decimal places.`,
          answer: prob(ans),
          hint: 'Find the mean and variance of the approximating normal and check the conditions. Then move the boundary by half a unit before you standardise.',
          solution: [
            `$X \\sim B(${n}, 0.5)$, $np = nq = ${tex.num(mu)} > 5$, so use $Y \\sim N(${tex.num(mu)}, ${tex.num(n / 4)})$ with $\\sigma = ${tex.num(sd)}$.`,
            `$P(X ${op.tex} ${k}) \\approx P(Y ${op.cmp} ${tex.num(b)})$`,
            `$z = \\dfrac{${tex.num(b)} - ${tex.num(mu)}}{${tex.num(sd)}} = ${tex.num(z)}$`,
            `$${tailLine(z, op.side)}$`
          ]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The bell curve', layout: 'figure',
        figure: {view: [0, 12, -0.07, 0.47]},
        beats: [
          {say: 'Heights, loaf masses, measurement errors: collect enough and the same shape appears.',
            do: [{title: 'The bell curve'}, {draw: [{seg: [[0, 0], [12, 0]], color: 'muted'}, {fn: 'exp(-(x-m)^2/(2*s^2))/(2.5066*s)', params: {m: 6, s: 1}, id: 'bell', color: 'blue'}]}]},
          {say: 'It is symmetrical about the middle, the mean, written mu.',
            do: [{draw: [{seg: [[6, 0], [6, 0.4]], id: 'mean', color: 'yellow', dashed: true}, {label: [6, 0], text: '$\\mu$', anchor: 's'}]}]},
          {say: 'Values near the mean are common. Further out, they get rarer.',
            do: [{math: 'X \\sim N(\\mu,\\ \\sigma^2)', id: 'nx'}]},
          {say: 'The spread is the standard deviation, sigma. Double it, and the curve spreads and sinks.',
            do: [{animate: {id: 'bell', to: {params: {s: 2}}, dur: 2.2}}]},
          {say: 'Shrink it again. Whatever the spread, the area under the curve is exactly one.',
            do: [{animate: {id: 'bell', to: {params: {s: 1}}, dur: 1.8}}, {replace: 'nx', math: '\\text{total area} = 1'}]},
          {say: 'Area is the key idea: the area between two values is the probability of landing between them.',
            do: [{draw: {shade: {fn: 'exp(-(x-6)^2/2)/2.5066', from: 6, to: 7.5}, id: 'sh', color: 'green'}}, {replace: 'nx', math: 'P(6 < X < 7.5) = \\text{shaded area}'}]}
        ]
      },
      {
        chapter: 'Standard normal and the table', layout: 'split',
        figure: {view: [-3.6, 3.6, -0.1, 0.46]},
        beats: [
          {say: 'The standard normal, Z, has mean zero and standard deviation one. Tables are written for this curve.',
            do: [{title: 'The standard normal'}, {draw: [{seg: [[-3.6, 0], [3.6, 0]], color: 'muted'}, {fn: BELL, id: 'zc', color: 'blue'}]}, {math: 'Z \\sim N(0, 1)', id: 'zz'}]},
          {say: 'The table gives the area to the left of a value z. It is called capital phi of z.',
            do: [{draw: {shade: {fn: BELL, from: -3.6, to: 1}, id: 'left', color: 'green'}}, {math: '\\Phi(1) = 0.8413', id: 'p1'}]},
          {say: 'For the area on the right, take the left area away from one.',
            do: [{fade: 'left'}, {draw: {shade: {fn: BELL, from: 1, to: 3.6}, id: 'right', color: 'pink'}}, {math: 'P(Z > 1) = 1 - 0.8413 = 0.1587', id: 'p2'}]},
          {say: 'By symmetry, the left tail below minus one is the same size.',
            do: [{fade: 'right'}, {draw: {shade: {fn: BELL, from: -3.6, to: -1}, id: 'tail', color: 'pink'}}, {math: 'P(Z < -1) = 0.1587', id: 'p4'}]},
          {say: 'Between two values, take the bigger left area and subtract the smaller one.',
            do: [{clear: 'board'}, {fade: 'tail'}, {draw: {shade: {fn: BELL, from: -1, to: 2}, id: 'mid', color: 'green'}}, {math: 'P(-1 < Z < 2) = \\Phi(2) - \\Phi(-1)', id: 'b1'}]},
          {say: 'That is point nine seven seven two, minus point one five eight seven. Always sketch and shade first: it tells you when to subtract.',
            do: [{math: '= 0.9772 - 0.1587', id: 'b2'}, {math: '= 0.8185', id: 'b3'}, {box: 'b3'}]}
        ]
      },
      {
        chapter: 'Standardising', layout: 'split',
        figure: {view: [38, 62, -0.016, 0.115]},
        beats: [
          {say: 'Real problems are not standard, so we convert. X is normal, mean fifty, variance sixteen.',
            do: [{title: 'Standardising'}, {draw: [{seg: [[38, 0], [62, 0]], color: 'muted'}, {fn: '0.0997*exp(-(x-50)^2/32)', color: 'blue'}, {label: [50, 0], text: '$50$', anchor: 's'}]}, {math: 'X \\sim N(50, 16)', id: 'x'}]},
          {say: 'Careful. Sixteen is the variance, so the standard deviation is its square root: four.',
            do: [{math: '\\sigma = \\sqrt{16} = 4', id: 'sd', note: '16 is $\\sigma^2$'}]},
          {say: 'We want the probability that X is more than fifty four.',
            do: [{draw: [{shade: {fn: '0.0997*exp(-(x-50)^2/32)', from: 54, to: 62}, id: 'tail', color: 'pink'}, {label: [54, 0], text: '$54$', anchor: 's'}]}, {math: 'P(X > 54)', id: 'q'}]},
          {say: 'Subtract the mean to centre the curve on zero, then divide by the standard deviation.',
            do: [{math: 'z = \\dfrac{x - \\mu}{\\sigma}', id: 'f'}]},
          {say: 'Fifty four is exactly one standard deviation above the mean.',
            do: [{math: 'z = \\dfrac{54 - 50}{4} = 1', id: 'z'}]},
          {say: 'So the question is the right tail beyond one, which we already found.',
            do: [{math: 'P(Z > 1) = 1 - 0.8413 = 0.1587', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Working backwards', layout: 'board',
        beats: [
          {say: 'Now the other way round. The mean is eighty, and the chance of beating ninety two is point zero six six eight.',
            do: [{title: 'Working backwards'}, {math: 'X \\sim N(80, \\sigma^2)', id: 'a'}, {math: 'P(X > 92) = 0.0668', id: 'b'}]},
          {say: 'Turn it into a left tail, then look inside the table for that area. It belongs to z equals one point five.',
            do: [{math: 'P(X < 92) = 0.9332', id: 'c'}, {math: '\\Phi(z) = 0.9332 \\Rightarrow z = 1.5', id: 'd'}]},
          {say: 'Write z as a formula, and solve for sigma.',
            do: [{math: '\\dfrac{92 - 80}{\\sigma} = 1.5', id: 'e'}, {math: '\\sigma = 12 \\div 1.5 = 8', id: 'f'}, {box: 'f'}]},
          {say: 'Your turn. Mean fifty, standard deviation four. Which value has probability point nine three three two below it?',
            do: [{clear: 'board'}, {math: 'X \\sim N(50, 16)', id: 't1'}, {math: 'P(X < x) = 0.9332', id: 't2'}, {try: 'Find $x$.', seconds: 8}]},
          {say: 'The z value is one point five again, so x is fifty plus one point five lots of four: fifty six.',
            do: [{answer: '$x = 50 + 1.5 \\times 4 = 56$'}]}
        ]
      },
      {
        chapter: 'Two unknowns', layout: 'split',
        figure: {view: [18, 60, -0.012, 0.08]},
        beats: [
          {say: 'Exam style. Masses are normal. Below thirty has probability point zero six six eight, below forty five, point eight four one three.',
            do: [{title: 'Find the mean and spread'}, {draw: [{seg: [[18, 0], [60, 0]], color: 'muted'}, {fn: '0.0665*exp(-(x-39)^2/72)', color: 'blue'}, {shade: {fn: '0.0665*exp(-(x-39)^2/72)', from: 18, to: 30}, color: 'pink'}, {shade: {fn: '0.0665*exp(-(x-39)^2/72)', from: 30, to: 45}, color: 'green'}, {seg: [[30, 0], [30, 0.0216]], color: 'pink', dashed: true}, {label: [30, 0], text: '$30$', anchor: 's'}, {seg: [[45, 0], [45, 0.0403]], color: 'green', dashed: true}, {label: [45, 0], text: '$45$', anchor: 's'}]}, {math: 'P(X < 30) = 0.0668', id: 'p1'}, {math: 'P(X < 45) = 0.8413', id: 'p2'}]},
          {say: 'The first is below one half, so z is negative: minus one point five.',
            do: [{math: '\\dfrac{30 - \\mu}{\\sigma} = -1.5', id: 'e1'}]},
          {say: 'The second is above a half, and the table gives z equals one.',
            do: [{math: '\\dfrac{45 - \\mu}{\\sigma} = 1', id: 'e2'}]},
          {say: 'Two unknowns, two equations. Clear the fractions.',
            do: [{clear: 'board'}, {math: '30 - \\mu = -1.5\\sigma', id: 'f1'}, {math: '45 - \\mu = \\sigma', id: 'f2'}]},
          {say: 'Subtract the first from the second. Mu cancels, leaving fifteen equals two point five sigma.',
            do: [{math: '15 = 2.5\\sigma', id: 'g1'}, {math: '\\sigma = 6', id: 'g2'}]},
          {say: 'Then mu is forty five minus six, which is thirty nine. Check: thirty nine minus nine is thirty.',
            do: [{math: '\\mu = 45 - 6 = 39', id: 'm'}, {box: 'm'}]}
        ]
      },
      {
        chapter: 'Continuity correction', layout: 'figure',
        figure: {view: [4.2, 16.8, -0.025, 0.21], ticks: [1, 0.05]},
        beats: [
          {say: 'Binomial counts are whole numbers, but the normal is continuous. Here are twenty coin tosses, with the curve over the bars.',
            do: [{title: 'Binomial meets normal'}, {draw: [{seg: [[4.2, 0], [16.8, 0]], color: 'muted'}, {rect: [[4.5, 0], 1, 0.0148], color: 'blue', fill: true}, {rect: [[5.5, 0], 1, 0.037], color: 'blue', fill: true}, {rect: [[6.5, 0], 1, 0.0739], color: 'blue', fill: true}, {rect: [[7.5, 0], 1, 0.1201], color: 'blue', fill: true}, {rect: [[8.5, 0], 1, 0.1602], color: 'blue', fill: true}, {rect: [[9.5, 0], 1, 0.1762], color: 'blue', fill: true}, {rect: [[10.5, 0], 1, 0.1602], color: 'blue', fill: true}, {rect: [[11.5, 0], 1, 0.1201], color: 'blue', fill: true}, {rect: [[12.5, 0], 1, 0.0739], color: 'blue', fill: true}, {rect: [[13.5, 0], 1, 0.037], color: 'blue', fill: true}, {rect: [[14.5, 0], 1, 0.0148], color: 'blue', fill: true}, {rect: [[15.5, 0], 1, 0.0046], color: 'blue', fill: true}, {rect: [[16.5, 0], 1, 0.0011], color: 'blue', fill: true}]}, {draw: {fn: '0.1784*exp(-(x-10)^2/10)', color: 'yellow'}}]},
          {say: 'Each bar is centred on its whole number. So the bar for fourteen runs from thirteen and a half to fourteen and a half.',
            do: [{draw: [{seg: [[13.5, 0], [13.5, 0.04]], color: 'pink', dashed: true}, {label: [13.5, 0], text: '$13.5$', anchor: 's'}, {seg: [[14.5, 0], [14.5, 0.04]], color: 'pink', dashed: true}, {label: [14.5, 0], text: '$14.5$', anchor: 's'}]}]},
          {say: 'Suppose we want fourteen or more. Those bars are the ones shaded pink.',
            do: [{draw: [{rect: [[13.5, 0], 1, 0.037], color: 'pink', fill: true}, {rect: [[14.5, 0], 1, 0.0148], color: 'pink', fill: true}, {rect: [[15.5, 0], 1, 0.0046], color: 'pink', fill: true}, {rect: [[16.5, 0], 1, 0.0011], color: 'pink', fill: true}]}, {math: 'X \\ge 14', id: 'x'}]},
          {say: 'On the curve, the shaded area must begin at the left edge of the fourteen bar: thirteen point five, not fourteen.',
            do: [{replace: 'x', math: 'P(X \\ge 14) \\approx P(Y > 13.5)'}]}
        ]
      },
      {
        chapter: 'The rule and an example', layout: 'board',
        beats: [
          {say: 'The rule is half a unit. For at least or at most, move outwards to take in the whole bar.',
            do: [{title: 'Continuity correction'}, {math: 'X \\ge k \\to Y > k - 0.5', id: 'r1'}, {math: 'X \\le k \\to Y < k + 0.5', id: 'r2'}]},
          {say: 'For more than or fewer than, move inwards. The approximation needs n p and n q both above five.',
            do: [{math: 'X > k \\to Y > k + 0.5', id: 'r3'}, {math: 'X < k \\to Y < k - 0.5', id: 'r4'}]},
          {say: 'A fair coin is tossed one hundred times. Find the probability of at least fifty eight heads.',
            do: [{clear: 'board'}, {math: 'X \\sim B(100, 0.5)', id: 'x'}, {math: 'P(X \\ge 58)', id: 'q'}]},
          {say: 'The mean is fifty, the variance is twenty five, so sigma is five.',
            do: [{math: 'Y \\sim N(50, 25)', id: 'y'}]},
          {say: 'At least fifty eight becomes more than fifty seven point five, and that standardises to one point five.',
            do: [{math: 'P(Y > 57.5), \\quad z = \\dfrac{57.5 - 50}{5} = 1.5', id: 'z'}]},
          {say: 'The right tail: one minus point nine three three two, which is point zero six six eight.',
            do: [{math: '= 1 - 0.9332 = 0.0668', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistakes', layout: 'board',
        beats: [
          {say: 'Two classic slips. First, dividing by the variance. Take the square root.',
            do: [{title: 'Watch out'}, {math: 'z = \\dfrac{54 - 50}{16} = 0.25', id: 'w1'}, {strike: 'w1'}, {math: 'z = \\dfrac{54 - 50}{\\sqrt{16}} = 1', id: 'r1', note: '16 is the variance, so divide by its root'}]},
          {say: 'Second, forgetting the table gives the left area. Above a value, subtract from one.',
            do: [{clear: 'board'}, {math: 'P(Z > 1.2) = 0.8849', id: 'w2'}, {strike: 'w2'}, {math: 'P(Z > 1.2) = 1 - 0.8849 = 0.1151', id: 'r2', note: '0.8849 is the left area'}]},
          {say: 'And in a binomial approximation, never forget the half unit.',
            do: [{math: 'P(X \\ge 58) \\approx P(Y > 57.5)', id: 'r3'}]},
          {say: 'Recap. Standardise: subtract the mean and divide by the standard deviation.',
            do: [{clear: 'board'}, {title: 'Recap'}, {math: 'z = \\dfrac{x - \\mu}{\\sigma}', id: 'k1'}]},
          {say: 'Subtract from one for a right tail. For a binomial, move the boundary half a unit.',
            do: [{math: 'P(Z > z) = 1 - \\Phi(z)', id: 'k2'}, {math: 'Y \\sim N(np,\\ npq)', id: 'k3'}, {box: 'k3'}]}
        ]
      }
    ]
  }
};
