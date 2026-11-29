// Linear combinations of random variables (9709 Paper 6, section 6.2): E(aX + b), Var(aX + b), E(aX + bY),
// Var(aX + bY) for independent X and Y, and the fact that normal (and Poisson sums of Poisson) combinations stay
// in the same family. Normal probabilities themselves belong to al-s1-normal; the Poisson distribution to al-s2-poisson.
// The big idea students get wrong: n independent copies (variance n sigma^2) versus one value scaled by n (n^2 sigma^2).
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3). */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Tail probabilities of the standard normal for z = 1 and z = 2 (P(Z > z)), from tables. */
const TAIL = {1: 0.158655, 1.5: 0.0668072, 2: 0.0227501};
const SHOWN = {1: '0.159', 1.5: '0.0668', 2: '0.0228'};
const SHOWN_UP = {1: '0.841', 1.5: '0.933', 2: '0.977'};
/** Divisors of n up to 4. */
const smallDivs = n => [1, 2, 3, 4].filter(d => n % d === 0);

export default {
  id: 'al-s2-linear',
  title: 'Linear combinations of random variables',
  unit: 'al-stat2',
  tier: 'stat2',
  requires: ['al-s1-normal'],
  syllabus: {'9709': ['6.2']},
  summary: 'Find the mean and variance of aX + b and of aX + bY, and see why adding two copies of X is not the same as doubling X.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Real quantities are built from other quantities: the mass of a parcel is the sum of its contents, and the time saved by a new route is one journey subtracted from another. This topic gives you the exact rules for the mean and spread of such combinations.',
    sections: [
      {
        title: 'Means follow the arithmetic',
        body: [
          'If every value is multiplied by $a$ and then $b$ is added, the mean is treated in exactly the same way. Means of sums are sums of means, **whether or not the variables are independent**.',
          'So if $E(X) = 10$ and $E(Y) = 4$, then $E(3X - Y + 2) = 3 \\times 10 - 4 + 2 = 28$.'
        ],
        formula: 'E(aX + bY + c) = aE(X) + bE(Y) + c',
        tip: 'Sense check: if $X$ is usually around $10$, then $3X - Y + 2$ should be usually around $3 \\times 10 - 4 + 2$. For the mean, nothing surprising ever happens.'
      },
      {
        title: 'Variance: scaling matters, shifting does not',
        body: [
          'Adding a constant slides the whole distribution along but does not change how spread out it is, so it leaves the variance alone. Multiplying by $a$ stretches the spread by $|a|$, and variance is spread **squared**, so it is multiplied by $a^2$.',
          'This also explains why a minus sign disappears: $(-3)^2 = 9$, and reflecting a distribution does not make it any wider or narrower.'
        ],
        formula: '\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)',
        tip: 'The standard deviation is simpler: $\\text{SD}(aX + b) = |a| \\times \\text{SD}(X)$. If you are unsure, convert to standard deviation, scale it, and square again.'
      },
      {
        title: 'Two independent variables',
        body: [
          'If $X$ and $Y$ are **independent**, their spreads combine like the two shorter sides of a right-angled triangle: it is the variances (the squares) that add. A difference $X - Y$ is just as variable as a sum, so the variances add there too.',
          'Take $n$ independent copies $X_1 + X_2 + \\dots + X_n$ and the variance is $n\\sigma^2$. Multiply one value by $n$ and it is $n^2\\sigma^2$. The copies partly cancel each other out; scaling one value does not.',
          'Two facts about **types of distribution**: a combination $aX + bY$ of independent normal variables is itself normal, so find its mean and variance and use normal tables; and $X + Y$ for independent Poisson variables is Poisson with the means added.'
        ],
        formula: '\\operatorname{Var}(aX + bY) = a^2 \\operatorname{Var}(X) + b^2 \\operatorname{Var}(Y)',
        tip: 'Never subtract variances. A variance cannot be negative, and $\\operatorname{Var}(X) - \\operatorname{Var}(Y)$ easily could be.'
      }
    ],
    keyFacts: [
      {label: 'Mean of a combination', tex: 'E(aX + bY + c) = aE(X) + bE(Y) + c'},
      {label: 'Variance of a linear function', tex: '\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)'},
      {label: 'Variance of a combination (X, Y independent)', tex: '\\operatorname{Var}(aX + bY) = a^2 \\operatorname{Var}(X) + b^2 \\operatorname{Var}(Y)'},
      {label: 'Sum of n independent copies', tex: '\\operatorname{Var}(X_1 + \\dots + X_n) = n\\sigma^2'},
      {label: 'One value scaled by n', tex: '\\operatorname{Var}(nX) = n^2\\sigma^2'},
      {label: 'Normal combinations', tex: 'X \\sim N(\\mu_1, \\sigma_1^2),\\ Y \\sim N(\\mu_2, \\sigma_2^2) \\Rightarrow aX + bY \\sim N(a\\mu_1 + b\\mu_2,\\ a^2\\sigma_1^2 + b^2\\sigma_2^2)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Mean and variance of a combination',
      level: 1,
      question: '$X$ and $Y$ are independent, with $E(X) = 6$, $\\operatorname{Var}(X) = 2$, $E(Y) = 5$ and $\\operatorname{Var}(Y) = 3$. Find the mean and variance of $W = 4X - 3Y + 7$.',
      steps: [
        {text: 'The mean follows the arithmetic exactly: multiply each mean by its coefficient and add the constant.', tex: 'E(W) = 4(6) - 3(5) + 7 = 24 - 15 + 7 = 16'},
        {text: 'For the variance, the constant $+7$ only slides the distribution, so it vanishes.'},
        {text: 'Each coefficient is **squared**, so the $-3$ becomes $+9$. Because $X$ and $Y$ are independent, we add the two terms.', tex: '\\operatorname{Var}(W) = 4^2(2) + (-3)^2(3)'},
        {text: 'Evaluate. Check: the answer is positive, as every variance must be.', tex: '= 32 + 27 = 59'}
      ],
      answer: '$E(W) = 16$ and $\\operatorname{Var}(W) = 59$.'
    },
    {
      title: 'Copies versus scaling',
      level: 2,
      question: 'A tin of soup has mass with variance $\\sigma^2 = 25\\ \\text{g}^2$. Find the variance of (a) the total mass of $3$ independent tins, (b) three times the mass of a single tin.',
      steps: [
        {text: 'Part (a) is three different, independent tins. Their variances add, because the random differences partly cancel.', tex: '\\operatorname{Var}(X_1 + X_2 + X_3) = 25 + 25 + 25 = 75'},
        {text: 'Part (b) is one tin counted three times. Whatever error that one tin has is tripled, so the spread triples and the variance is multiplied by $3^2$.', tex: '\\operatorname{Var}(3X) = 3^2 \\times 25 = 225'},
        {text: 'Sense check: tripling one tin should be much more variable than three independent tins. $225 > 75$, as expected.'}
      ],
      answer: '(a) $75\\ \\text{g}^2$, (b) $225\\ \\text{g}^2$.'
    },
    {
      title: 'Probability from a difference',
      level: 3,
      question: 'The masses, in grams, of a pencil case and a calculator are independent, with $P \\sim N(210, 9^2)$ and $C \\sim N(190, 12^2)$. Find the probability that a pencil case is lighter than a calculator plus $5$ g, correct to 3 significant figures. (Use $P(Z < -1) = 0.1587$.)',
      steps: [
        {text: '"Lighter than the calculator plus 5 g" means $P < C + 5$, which is $P - C < 5$. Define $D = P - C$ and find its distribution.'},
        {text: 'The difference of independent normal variables is normal. The mean is the difference of the means.', tex: 'E(D) = 210 - 190 = 20'},
        {text: 'The variances **add**, even though we are subtracting: $(-1)^2 = 1$.', tex: '\\operatorname{Var}(D) = 9^2 + 12^2 = 81 + 144 = 225'},
        {text: 'So $D \\sim N(20, 15^2)$. The standard deviation is $\\sqrt{225} = 15$, not $9 + 12$.'},
        {text: 'Standardise, using the standard deviation, not the variance.', tex: 'P(D < 5) = P\\left(Z < \\dfrac{5 - 20}{15}\\right) = P(Z < -1)'},
        {text: 'Read from tables.', tex: '= 0.1587 \\approx 0.159'}
      ],
      answer: '$0.159$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$\\operatorname{Var}(X_1 + X_2) = 2^2 \\operatorname{Var}(X) = 4\\sigma^2$ for two independent copies of $X$',
      right: '$\\operatorname{Var}(X_1 + X_2) = \\sigma^2 + \\sigma^2 = 2\\sigma^2$, whereas $\\operatorname{Var}(2X) = 4\\sigma^2$',
      why: 'Two independent observations are not the same as one observation doubled. With two separate values, a high one is often cancelled by a low one, so the total is less spread out than twice a single value. Notice the standard deviation of the total is $\\sigma\\sqrt{2}$, not $2\\sigma$.'
    },
    {
      wrong: '$\\operatorname{Var}(X - Y) = \\operatorname{Var}(X) - \\operatorname{Var}(Y)$',
      right: '$\\operatorname{Var}(X - Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)$',
      why: 'The coefficient of $Y$ is $-1$, and coefficients are squared: $(-1)^2 = 1$. Test with $\\operatorname{Var}(X) = 4$ and $\\operatorname{Var}(Y) = 9$: the wrong rule gives $-5$, and no variance can be negative. Taking one thing away from another adds uncertainty, because both are uncertain.'
    },
    {
      wrong: '$\\operatorname{Var}(3X + 5) = 3 \\operatorname{Var}(X) + 5$',
      right: '$\\operatorname{Var}(3X + 5) = 3^2 \\operatorname{Var}(X) = 9\\operatorname{Var}(X)$',
      why: 'Variance is measured in squared units, so the multiplier is squared. The $+5$ slides every value along by the same amount, which changes the mean but not the spread. (The mean, in contrast, does follow the arithmetic: $E(3X + 5) = 3E(X) + 5$.)'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: '$E(X) = 6$ and $E(Y) = 4$. Find $E(3X - Y + 2)$.',
      answer: {type: 'number', value: 16},
      hint: 'Means follow the arithmetic: replace $X$ and $Y$ by their means.',
      solution: ['$E(3X - Y + 2) = 3E(X) - E(Y) + 2$', '$= 3(6) - 4 + 2 = 16$']},
    {id: 'q2', level: 1, calc: false,
      prompt: '$\\operatorname{Var}(X) = 5$. Find $\\operatorname{Var}(4X)$.',
      answer: {type: 'number', value: 80},
      hint: 'Variance is measured in squared units, so the multiplier is squared too.',
      solution: ['$\\operatorname{Var}(4X) = 4^2 \\operatorname{Var}(X)$', '$= 16 \\times 5 = 80$']},
    {id: 'q3', level: 1, calc: false,
      prompt: '$\\operatorname{Var}(X) = 9$. What is $\\operatorname{Var}(X + 10)$?',
      answer: {type: 'mcq', choices: ['$9$', '$19$', '$90$', '$100$'], correct: 0,
        why: {1: 'You added the constant to the variance. Adding $10$ to every value slides the distribution but does not change its spread.',
          2: 'You multiplied by $10$. Adding is not multiplying: only multiplication changes the spread.',
          3: 'You squared the $10$. The constant only shifts the values; it never enters the variance.'}},
      hint: 'Picture the distribution sliding $10$ units along the axis. Does it get any wider?',
      solution: ['Adding a constant shifts every value by the same amount, so the spread is unchanged.', '$\\operatorname{Var}(X + 10) = \\operatorname{Var}(X) = 9$']},
    {id: 'q4', level: 1, calc: false,
      prompt: '$X$ and $Y$ are independent with $\\operatorname{Var}(X) = 5$ and $\\operatorname{Var}(Y) = 3$. Find $\\operatorname{Var}(X - Y)$.',
      answer: {type: 'number', value: 8},
      hint: 'Write $X - Y$ as $1X + (-1)Y$ and square each coefficient.',
      solution: ['$\\operatorname{Var}(X - Y) = (1)^2 \\operatorname{Var}(X) + (-1)^2 \\operatorname{Var}(Y)$', '$= 5 + 3 = 8$']},
    {id: 'q5', level: 1, calc: false,
      prompt: '$X$ has variance $16$. Find the standard deviation of $3X$.',
      answer: {type: 'number', value: 12},
      hint: 'Find the standard deviation of $X$ first; scaling by $3$ multiplies a standard deviation by $3$.',
      solution: ['$\\text{SD}(X) = \\sqrt{16} = 4$', '$\\text{SD}(3X) = 3 \\times 4 = 12$ (check: $\\operatorname{Var}(3X) = 9 \\times 16 = 144$, and $\\sqrt{144} = 12$)']},
    {id: 'q6', level: 2, calc: false,
      prompt: '$E(X) = 10$ and $\\operatorname{Var}(X) = 4$. Find $E(5 - 2X)$.',
      answer: {type: 'number', value: -15},
      hint: 'Substitute the mean of $X$ into $5 - 2X$. The sign of the coefficient matters for the mean.',
      solution: ['$E(5 - 2X) = 5 - 2E(X)$', '$= 5 - 2(10) = -15$']},
    {id: 'q7', level: 2, calc: false,
      prompt: '$E(X) = 10$ and $\\operatorname{Var}(X) = 4$. Find $\\operatorname{Var}(5 - 2X)$.',
      answer: {type: 'number', value: 16},
      hint: 'The constant $5$ does not affect the spread. What happens to the coefficient $-2$?',
      solution: ['$\\operatorname{Var}(5 - 2X) = (-2)^2 \\operatorname{Var}(X)$', '$= 4 \\times 4 = 16$']},
    {id: 'q8', level: 2, calc: false,
      prompt: '$X_1$, $X_2$ and $X_3$ are three independent observations of a variable $X$ with $\\operatorname{Var}(X) = 6$. Find $\\operatorname{Var}(X_1 + X_2 + X_3)$.',
      answer: {type: 'number', value: 18},
      hint: 'These are separate observations, not one value multiplied by three. Variances of independent variables add.',
      solution: ['$\\operatorname{Var}(X_1 + X_2 + X_3) = 6 + 6 + 6$', '$= 18$']},
    {id: 'q9', level: 2, calc: false,
      prompt: '$X$ has variance $6$. Compare $A = X_1 + X_2 + X_3$ (three independent observations of $X$) with $B = 3X$ (one observation, tripled). Which statement is correct?',
      answer: {type: 'mcq', choices: ['$B$ has the larger variance: $54$ compared with $18$', '$A$ has the larger variance: $54$ compared with $18$', 'They have the same variance, $18$', 'They have the same variance, $54$'], correct: 0,
        why: {1: 'You have the numbers right but the wrong way round. $54$ is $\\operatorname{Var}(3X) = 9 \\times 6$, which belongs to $B$.',
          2: 'You treated $3X$ like three independent copies. But $3X$ is one value tripled, so its variance is $3^2 \\times 6 = 54$, not $18$.',
          3: 'You used $3^2$ for both. With three independent copies the variances simply add: $3 \\times 6 = 18$.'}},
      hint: 'Work out each variance separately: one adds three variances, the other squares a coefficient.',
      solution: ['$\\operatorname{Var}(A) = 6 + 6 + 6 = 18$', '$\\operatorname{Var}(B) = 3^2 \\times 6 = 54$', 'The tripled single value is more variable than three independent values, which partly cancel out.']},
    {id: 'q10', level: 2, calc: false,
      prompt: '$X \\sim N(20, 4)$ and $Y \\sim N(15, 9)$ are independent. $X - Y$ has a normal distribution. Find its mean and its variance. Give the mean and variance, separated by a comma.',
      answer: {type: 'set', values: [5, 13], var: null},
      hint: 'The mean follows the subtraction. For the variance, remember that $(-1)^2$ is positive.',
      solution: ['$E(X - Y) = 20 - 15 = 5$', '$\\operatorname{Var}(X - Y) = 4 + 9 = 13$', 'So $X - Y \\sim N(5, 13)$: mean $5$ and variance $13$.']},
    {id: 'q11', level: 3, calc: true,
      prompt: 'Apples have masses, in grams, that are normally distributed with mean $120$ and standard deviation $15$, independently of each other. Four apples are put into a bag of mass exactly $300$ g. Find the probability that the total mass of the bag and the four apples exceeds $840$ g. Give your answer to 3 significant figures.',
      answer: {type: 'number', value: 0.0227501, sf: 3},
      hint: 'The bag has a fixed mass, so it adds to the mean but contributes no variance. Find the distribution of the total of four apples, then standardise.',
      solution: ['$T = X_1 + X_2 + X_3 + X_4 + 300$', '$E(T) = 4(120) + 300 = 780$ and $\\operatorname{Var}(T) = 4 \\times 15^2 = 900$, so $\\text{SD} = 30$', '$P(T > 840) = P\\left(Z > \\dfrac{840 - 780}{30}\\right) = P(Z > 2)$', '$= 0.0228$ to 3 s.f.']},
    {id: 'q12', level: 3, calc: true,
      prompt: '$X$ and $Y$ are independent with $X \\sim N(40, 3^2)$ and $Y \\sim N(15, 2^2)$. Let $W = X - 2Y$. Find $P(W < 0)$ correct to 3 significant figures.',
      answer: {type: 'number', value: 0.0227501, sf: 3},
      hint: 'Find $E(W)$ and $\\operatorname{Var}(W)$ first. The $2$ in front of $Y$ must be squared in the variance.',
      solution: ['$E(W) = 40 - 2(15) = 10$', '$\\operatorname{Var}(W) = 3^2 + (-2)^2 \\times 2^2 = 9 + 16 = 25$, so $\\text{SD} = 5$', '$P(W < 0) = P\\left(Z < \\dfrac{0 - 10}{5}\\right) = P(Z < -2)$', '$= 0.0228$ to 3 s.f.']},
    {id: 'q13', level: 3, calc: true,
      prompt: '$X$ and $Y$ are independent Poisson variables with $X \\sim \\text{Po}(3)$ and $Y \\sim \\text{Po}(5)$. Find $P(X + Y = 6)$, correct to 3 significant figures.',
      answer: {type: 'number', value: Math.exp(-8) * 8 ** 6 / 720, sf: 3},
      hint: 'The sum of two independent Poisson variables is also Poisson. What should the new mean be?',
      solution: ['$X + Y \\sim \\text{Po}(3 + 5) = \\text{Po}(8)$', '$P(X + Y = 6) = \\dfrac{e^{-8} \\times 8^6}{6!}$', '$= 0.122$ to 3 s.f.']},
    {id: 'q14', level: 3, calc: false,
      prompt: '$X$ has mean $4$ and variance $9$. The variable $Y = aX + b$, where $a > 0$, has mean $19$ and variance $36$. Find the values of $a$ and $b$. Give your answer as $(a, b)$.',
      answer: {type: 'point', value: [2, 11]},
      hint: 'Use the variance equation first: it gives $a^2$ and, since $a > 0$, a single value of $a$. Then use the mean.',
      solution: ['$\\operatorname{Var}(Y) = a^2 \\times 9 = 36$, so $a^2 = 4$ and $a = 2$ (since $a > 0$)', '$E(Y) = 2(4) + b = 19$', '$b = 11$, so $(a, b) = (2, 11)$']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Mean of aX + bY + c
      id: 'g-mean', level: 1,
      make(r) {
        const [X, Y] = r.pick([['X', 'Y'], ['A', 'B'], ['S', 'T']]);
        const mx = r.int(3, 20), my = r.int(2, 15);
        const a = r.int(2, 5), b = r.nonzero(-4, 4), c = r.nonzero(-6, 9);
        const ans = a * mx + b * my + c;
        const expr = `${tex.coef(a, X, true)}${tex.coef(b, Y, false)}${tex.signed(c)}`;
        return {
          level: 1, calc: false,
          prompt: `$E(${X}) = ${mx}$ and $E(${Y}) = ${my}$. Find $E(${expr})$.`,
          answer: {type: 'number', value: ans},
          hint: 'Means follow the arithmetic: replace each variable by its mean, keeping the signs.',
          solution: [`$E(${expr}) = ${a}E(${X}) ${b < 0 ? '-' : '+'} ${Math.abs(b)}E(${Y}) ${c < 0 ? '-' : '+'} ${Math.abs(c)}$`,
            `$= ${a}(${mx}) ${b < 0 ? '-' : '+'} ${Math.abs(b)}(${my}) ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${ans}$`]
        };
      }
    },
    {
      // Variance or standard deviation of aX + b
      id: 'g-scale', level: 1,
      make(r) {
        const a = r.sign() * r.int(2, 5), b = r.nonzero(-8, 9);
        const name = r.pick(['X', 'Y', 'R']);
        const expr = `${tex.coef(a, name, true)}${tex.signed(b)}`;
        if (r.chance(0.5)) {
          const v = r.int(2, 9), ans = a * a * v;
          return {
            level: 1, calc: false,
            prompt: `$\\operatorname{Var}(${name}) = ${v}$. Find $\\operatorname{Var}(${expr})$.`,
            answer: {type: 'number', value: ans},
            hint: 'The constant does not change the spread. The multiplier is squared, even if it is negative.',
            solution: [`$\\operatorname{Var}(${expr}) = (${a})^2 \\operatorname{Var}(${name})$`, `$= ${a * a} \\times ${v} = ${ans}$`]
          };
        }
        const s = r.int(2, 8), ans = Math.abs(a) * s;
        return {
          level: 1, calc: false,
          prompt: `The standard deviation of $${name}$ is $${s}$. Find the standard deviation of $${expr}$.`,
          answer: {type: 'number', value: ans},
          hint: 'Adding a constant does not change the spread. Scaling multiplies the standard deviation by the size of the multiplier (never negative).',
          solution: [`$\\text{SD}(${expr}) = |${a}| \\times \\text{SD}(${name})$`, `$= ${Math.abs(a)} \\times ${s} = ${ans}$`]
        };
      }
    },
    {
      // Var(aX + bY), independent
      id: 'g-var2', level: 2,
      make(r) {
        const [X, Y] = r.pick([['X', 'Y'], ['A', 'B'], ['S', 'T']]);
        const vx = r.int(1, 9), vy = r.int(1, 9);
        const a = r.sign() * r.int(1, 4), b = r.sign() * r.int(1, 4);
        const ans = a * a * vx + b * b * vy;
        const expr = `${tex.coef(a, X, true)}${tex.coef(b, Y, false)}`;
        return {
          level: 2, calc: false,
          prompt: `$${X}$ and $${Y}$ are independent with $\\operatorname{Var}(${X}) = ${vx}$ and $\\operatorname{Var}(${Y}) = ${vy}$. Find $\\operatorname{Var}(${expr})$.`,
          answer: {type: 'number', value: ans},
          hint: 'Square each coefficient (so negatives become positive), multiply by the matching variance, then add.',
          solution: [`$\\operatorname{Var}(${expr}) = (${a})^2 \\operatorname{Var}(${X}) + (${b})^2 \\operatorname{Var}(${Y})$`,
            `$= ${a * a} \\times ${vx} + ${b * b} \\times ${vy} = ${a * a * vx} + ${b * b * vy} = ${ans}$`]
        };
      }
    },
    {
      // Independent copies versus one value scaled
      id: 'g-copies', level: 2,
      make(r) {
        const n = r.int(2, 6), v = r.int(2, 12);
        const thing = r.pick(['a tin of beans', 'a bag of flour', 'a packet of rice']);
        const variant = r.int(0, 2);
        if (variant === 0) {
          return {
            level: 2, calc: false,
            prompt: `The mass of ${thing} has variance $${v}\\ \\text{g}^2$. Find the variance of the total mass of $${n}$ independent ones.`,
            answer: {type: 'number', value: n * v, unit: 'g²'},
            hint: 'These are separate, independent items, so their variances add.',
            solution: [`$\\operatorname{Var}(X_1 + \\dots + X_{${n}}) = ${n} \\times ${v}$`, `$= ${n * v}\\ \\text{g}^2$`]
          };
        }
        if (variant === 1) {
          return {
            level: 2, calc: false,
            prompt: `$X$ is the mass of ${thing} and $\\operatorname{Var}(X) = ${v}\\ \\text{g}^2$. Find the variance of $${n}X$, that is, one item's mass multiplied by $${n}$.`,
            answer: {type: 'number', value: n * n * v, unit: 'g²'},
            hint: 'This is one value scaled up, not separate items. The multiplier gets squared.',
            solution: [`$\\operatorname{Var}(${n}X) = ${n}^2 \\times ${v}$`, `$= ${n * n} \\times ${v} = ${n * n * v}\\ \\text{g}^2$`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `$X$ is the mass of ${thing}, with $\\operatorname{Var}(X) = ${v}\\ \\text{g}^2$. Find $\\operatorname{Var}(${n}X) - \\operatorname{Var}(X_1 + \\dots + X_{${n}})$, where $X_1, \\dots, X_{${n}}$ are independent observations of $X$.`,
          answer: {type: 'number', value: n * (n - 1) * v, unit: 'g²'},
          hint: 'Work out each variance separately: one squares the multiplier, the other adds the variances of the copies.',
          solution: [`$\\operatorname{Var}(${n}X) = ${n}^2 \\times ${v} = ${n * n * v}$`, `$\\operatorname{Var}(X_1 + \\dots + X_{${n}}) = ${n} \\times ${v} = ${n * v}$`, `Difference: $${n * n * v} - ${n * v} = ${n * (n - 1) * v}\\ \\text{g}^2$`]
        };
      }
    },
    {
      // Standard deviation of aX + bY: sds chosen so the answer is a whole number
      id: 'g-sd2', level: 2,
      make(r) {
        const [p, q, h] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
        const a = r.pick(smallDivs(p)) * r.sign(), b = r.pick(smallDivs(q)) * r.sign();
        const sx = p / Math.abs(a), sy = q / Math.abs(b);
        const expr = `${tex.coef(a, 'X', true)}${tex.coef(b, 'Y', false)}`;
        return {
          level: 2, calc: false,
          prompt: `$X$ and $Y$ are independent. $X$ has standard deviation $${sx}$ and $Y$ has standard deviation $${sy}$. Find the standard deviation of $${expr}$.`,
          answer: {type: 'number', value: h},
          hint: 'Find the variances first, combine them with squared coefficients, and square-root at the very end.',
          solution: [`$\\operatorname{Var}(${expr}) = (${a})^2 \\times ${sx}^2 + (${b})^2 \\times ${sy}^2$`, `$= ${a * a * sx * sx} + ${b * b * sy * sy} = ${h * h}$`, `$\\text{SD} = \\sqrt{${h * h}} = ${h}$`]
        };
      }
    },
    {
      // Sum of n identical independent normal items plus a fixed container
      id: 'g-total', level: 3,
      make(r) {
        const z = r.pick([1, 1.5, 2]), upper = r.chance(0.5);
        const n = z === 1.5 ? 4 : r.pick([4, 9]), sd1 = r.int(2, 6), mu = r.int(20, 90), box = r.int(5, 30) * 10;
        const c = r.pick([['packet of crisps', 'packets of crisps'], ['bar of chocolate', 'bars of chocolate'], ['tin of beans', 'tins of beans']]);
        const sdT = sd1 * Math.sqrt(n), meanT = n * mu + box;
        const v = upper ? meanT + z * sdT : meanT - z * sdT;
        return {
          level: 3, calc: true,
          prompt: `The mass, in grams, of a ${c[0]} is normally distributed with mean $${mu}$ and standard deviation $${sd1}$. The masses are independent. ${n} ${c[1]} are placed in a box of mass exactly $${box}$ g. Find the probability that the total mass is ${upper ? 'greater' : 'less'} than $${v}$ g. Give your answer to 3 significant figures.`,
          answer: {type: 'number', value: TAIL[z], sf: 3},
          hint: 'The box has a fixed mass, so it changes the mean but adds no variance. Find the mean and standard deviation of the total, then standardise.',
          solution: [`$E(T) = ${n}(${mu}) + ${box} = ${meanT}$`, `$\\operatorname{Var}(T) = ${n} \\times ${sd1}^2 = ${n * sd1 * sd1}$, so $\\text{SD}(T) = ${sdT}$`,
            `$z = \\dfrac{${v} - ${meanT}}{${sdT}} = ${upper ? z : -z}$`, `$P(T ${upper ? '>' : '<'} ${v}) = P(Z ${upper ? '>' : '<'} ${upper ? z : -z}) = ${SHOWN[z]}$`]
        };
      }
    },
    {
      // P(A > B) for two independent normal variables
      id: 'g-diff', level: 3,
      make(r) {
        const z = r.pick([1, 1.5, 2]);
        const [sa, sb, h] = z === 1.5 ? [6, 8, 10] : r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
        const mb = r.int(20, 50), d = z * h, ma = mb + d;
        const [nameA, nameB, unit] = r.pick([['Route A', 'Route B', 'minutes'], ['Anna', 'Ben', 'marks'], ['Machine P', 'Machine Q', 'grams']]);
        const what = unit === 'minutes' ? 'journey time' : unit === 'marks' ? 'test score' : 'mass of a packet';
        return {
          level: 3, calc: true,
          prompt: `Independently, the ${what} for ${nameA} is $N(${ma}, ${sa}^2)$ and for ${nameB} is $N(${mb}, ${sb}^2)$ (in ${unit}). Find the probability that ${nameA} ${unit === 'minutes' ? 'is slower than' : unit === 'marks' ? 'scores more than' : 'is heavier than'} ${nameB}, to 3 significant figures.`,
          answer: {type: 'number', value: 1 - TAIL[z], sf: 3},
          hint: 'Define $D$ as the difference of the two variables. You need $P(D > 0)$. The variances add, even though you subtract.',
          solution: [`Let $A$ be for ${nameA} and $B$ for ${nameB}, and $D = A - B$: $E(D) = ${ma} - ${mb} = ${d}$`, `$\\operatorname{Var}(D) = ${sa}^2 + ${sb}^2 = ${h * h}$, so $\\text{SD} = ${h}$`,
            `$P(D > 0) = P\\left(Z > \\dfrac{0 - ${d}}{${h}}\\right) = P(Z > ${-z})$`, `$= ${SHOWN_UP[z]}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Why combine?',
        layout: 'figure',
        figure: {view: [-6.5, 6.5, -0.05, 0.48], axes: 'x', ticks: 1},
        beats: [
          {say: 'A machine fills bags of flour. The mass of one bag varies a little, like this bell shaped curve.',
            do: [{title: 'Combining random variables'}, {draw: {fn: 'exp(-x^2/2)/2.5066', id: 'one', color: 'blue', label: '$X$', labelAt: 0.9}}]},
          {say: 'Double that one bag, and every error is doubled. The curve flattens and spreads out wide.',
            do: [{draw: {fn: 'exp(-x^2/8)/5.0133', id: 'two', color: 'yellow', label: '$2X$', labelAt: 3.4}}]},
          {say: 'Now add two different bags instead. Highs and lows partly cancel, so the spread is less than double.',
            do: [{draw: {fn: 'exp(-x^2/4)/3.5449', id: 'sum', color: 'green', label: '$X_1 + X_2$', labelAt: 1.9}}]},
          {say: 'Today we find exactly how wide each curve is.',
            do: [{math: '\\text{SD}(2X) = 2\\,\\text{SD}(X)', id: 'sd2'}, {highlight: 'two'}]}
        ]
      },
      {
        chapter: 'Means',
        layout: 'board',
        beats: [
          {say: 'The mean is the easy part. It simply follows the arithmetic.',
            do: [{title: 'The mean'}, {math: 'E(aX + b) = aE(X) + b', id: 'm1'}]},
          {say: 'Double every value and add five, and the mean doubles and goes up by five.',
            do: [{math: 'E(2X + 5) = 2E(X) + 5', id: 'm2'}]},
          {say: 'With two variables, the means just add, independent or not.',
            do: [{math: 'E(aX + bY) = aE(X) + bE(Y)', id: 'm3'}, {box: 'm3'}]},
          {say: 'For example, with a mean of ten for X and four for Y, three X minus Y has mean three times ten, minus four. Twenty six.',
            do: [{math: 'E(3X - Y) = 3(10) - 4 = 26', id: 'm4'}]}
        ]
      },
      {
        chapter: 'Variance: shift and scale',
        layout: 'split',
        figure: {view: [-7, 8, -0.12, 1.15], axes: 'x', ticks: 1},
        beats: [
          {say: 'Here is X. Now add five to every value. The whole curve slides along, but it is no wider.',
            do: [{title: 'Shifting and scaling'}, {draw: {fn: '2.5*exp(-(x-m)^2/(2*s^2))/(2.5066*s)', params: {m: 0, s: 1}, id: 'C', color: 'blue'}},
              {animate: {id: 'C', to: {params: {m: 5}}, dur: 2}}]},
          {say: 'So adding a constant never changes the variance.',
            do: [{math: '\\operatorname{Var}(X + 5) = \\operatorname{Var}(X)', id: 'v1'}]},
          {say: 'Now multiply by two. The curve stretches, and the standard deviation doubles.',
            do: [{animate: {id: 'C', to: {params: {m: 0, s: 2}}, dur: 2}}, {math: '\\text{SD}(2X) = 2\\,\\text{SD}(X)', id: 'v2'}]},
          {say: 'Variance is spread squared. So doubling the spread multiplies the variance by four.',
            do: [{math: '\\operatorname{Var}(2X) = 4\\operatorname{Var}(X)', id: 'v3'}]},
          {say: 'In general, the variance of a X plus b is a squared times the variance of X.',
            do: [{clear: 'board'}, {math: '\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)', id: 'v4'}, {box: 'v4'}]},
          {say: 'A minus sign disappears too: minus three, squared, is nine. Flipping a curve does not change its width.',
            do: [{math: '\\operatorname{Var}(-3X) = 9\\operatorname{Var}(X)', id: 'v5'}]}
        ]
      },
      {
        chapter: 'Two variables',
        layout: 'split',
        figure: {view: [-0.8, 4.2, -0.7, 4.8], equal: true},
        beats: [
          {say: 'Now add two independent variables. X has standard deviation three, and Y has standard deviation four.',
            do: [{title: 'Independent variables'},
              {draw: [{seg: [[0, 0], [3, 0]], id: 'sx', color: 'blue', label: '$3$', anchor: 's'}, {seg: [[3, 0], [3, 4]], id: 'sy', color: 'pink', label: '$4$', anchor: 'e'}]},
              {math: '\\operatorname{Var}(X) = 9,\\ \\operatorname{Var}(Y) = 16', id: 'a1'}]},
          {say: 'Independent spreads combine at right angles, like the short sides of a triangle. The standard deviation of the sum is the long side.',
            do: [{draw: [{poly: [[0, 0], [3, 0], [3, 4]], color: 'muted'}, {seg: [[0, 0], [3, 4]], id: 'sh', color: 'green', label: '$5$', anchor: 'nw'}]}]},
          {say: 'So it is the variances that add: nine plus sixteen is twenty five. The standard deviation is five, not seven.',
            do: [{math: '\\operatorname{Var}(X + Y) = 9 + 16 = 25', id: 'a2'}, {box: 'a2'}]},
          {say: 'Subtracting changes nothing. Minus one, squared, is one, so the variances still add.',
            do: [{math: '\\operatorname{Var}(X - Y) = 9 + 16 = 25', id: 'a3'}]},
          {say: 'The rule: square each coefficient, multiply by its variance, and add.',
            do: [{clear: 'board'}, {math: '\\operatorname{Var}(aX + bY) = a^2 \\operatorname{Var}(X) + b^2 \\operatorname{Var}(Y)', id: 'a4'}, {box: 'a4'}]}
        ]
      },
      {
        chapter: 'Exam style example',
        layout: 'board',
        beats: [
          {say: 'Exam style. A is normal, mean forty, standard deviation three. B is normal, mean twenty five, standard deviation four. They are independent. Find the probability that A minus B is less than five.',
            do: [{title: 'Probability from a difference'}, {math: 'A \\sim N(40, 3^2),\\ B \\sim N(25, 4^2)', id: 'e1'}, {math: 'D = A - B,\\ \\text{find } P(D < 5)', id: 'e2'}]},
          {say: 'A normal minus a normal is normal, so we only need the mean and variance of D.',
            do: [{text: 'Normal combinations are normal.', tone: 'accent'}]},
          {say: 'The mean is forty minus twenty five: fifteen.',
            do: [{math: 'E(D) = 40 - 25 = 15', id: 'e3'}]},
          {say: 'The variance is nine plus sixteen. We add, even though we are subtracting. Twenty five.',
            do: [{math: '\\operatorname{Var}(D) = 3^2 + 4^2 = 25', id: 'e4'}]},
          {say: 'So D is normal with mean fifteen and standard deviation five.',
            do: [{clear: 'board'}, {math: 'D \\sim N(15, 5^2)', id: 'e5'}]},
          {say: 'Standardise: five minus fifteen, over five, is minus two.',
            do: [{math: 'z = \\dfrac{5 - 15}{5} = -2', id: 'e6'}]},
          {say: 'The probability below minus two is point zero two two eight.',
            do: [{math: 'P(Z < -2) = 0.0228', id: 'e7'}, {box: 'e7'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Time to try one yourself. X and Y are independent, with variances four and five.',
            do: [{title: 'Your turn'}, {math: '\\operatorname{Var}(X) = 4,\\ \\operatorname{Var}(Y) = 5', id: 't1'}]},
          {say: 'Find the variance of three X minus two Y. Remember what happens to each coefficient.',
            do: [{math: '\\operatorname{Var}(3X - 2Y) = {?}', id: 't2'},
              {try: 'Find $\\operatorname{Var}(3X - 2Y)$.', seconds: 9}]},
          {say: 'Nine times four is thirty six. Four times five is twenty. Add them: fifty six.',
            do: [{answer: '$3^2 \\times 4 + (-2)^2 \\times 5 = 36 + 20 = 56$'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'split',
        figure: {view: [-6.5, 6.5, -0.12, 1.15], axes: 'x', ticks: 1},
        beats: [
          {say: 'Slip one: two separate bags are not one bag doubled. Doubled is the wide yellow curve; two bags is the narrower green one.',
            do: [{title: 'Two traps'}, {draw: [{fn: '2.5*exp(-x^2/8)/5.0133', id: 'y', color: 'yellow'}, {fn: '2.5*exp(-x^2/4)/3.5449', id: 'g', color: 'green'}]}]},
          {say: 'Two bags have variance two sigma squared. One bag doubled has four sigma squared.',
            do: [{math: '\\operatorname{Var}(X_1 + X_2) = 2\\sigma^2', id: 'k1', note: 'green'}, {math: '\\operatorname{Var}(2X) = 4\\sigma^2', id: 'k2', note: 'yellow'}]},
          {say: 'Slip two: subtracting variances. This would give a negative number, which is impossible.',
            do: [{clear: 'board'}, {math: '\\operatorname{Var}(X - Y) = 9 - 16 = -7', id: 'k3', note: 'wrong: variance is never negative'}, {strike: 'k3'}]},
          {say: 'Subtracting variables still adds the variances.',
            do: [{math: '\\operatorname{Var}(X - Y) = 9 + 16 = 25', id: 'k4'}, {box: 'k4'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Means follow the arithmetic.',
            do: [{title: 'Recap'}, {math: 'E(aX + bY + c) = aE(X) + bE(Y) + c', id: 'r1'}]},
          {say: 'Variances square the coefficients, ignore constants, and add for independent variables.',
            do: [{math: '\\operatorname{Var}(aX + bY + c) = a^2 \\operatorname{Var}(X) + b^2 \\operatorname{Var}(Y)', id: 'r2'}]},
          {say: 'Copies add, scaling squares. Then, for normal variables, standardise and use tables.',
            do: [{text: 'n copies: $n\\sigma^2$. One value times n: $n^2\\sigma^2$.', tone: 'good'}]}
        ]
      }
    ]
  }
};
