// Continuous random variables (9709 Paper 6, section 6.3): properties of a probability density function (never negative,
// total area 1, single interval, domain may be infinite), probabilities as areas, the median and other percentiles by
// direct consideration of an area, and the mean and variance by integration. Explicit use of the cumulative distribution
// function is not on the syllabus, so the median is found from the area under the density. Needs only A Level Pure 1
// integration of powers of x (plus negative powers for the infinite-range density).
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A fraction p/q in lowest terms: TeX, parser string and value. */
const frac = (p, q) => {
  const g = gcd(Math.abs(p), q);
  const P = p / g, Q = q / g;
  return {p: P, q: Q, val: P / Q, tex: Q === 1 ? `${P}` : `\\dfrac{${P}}{${Q}}`, str: `${P}/${Q}`};
};
/** Number answer for a fraction: accepts the fraction or the equal decimal. */
const fracAns = f => (f.q === 1 ? {type: 'number', value: f.val} : {type: 'number', value: f.val, exact: f.str});
/** x^n written without a stray exponent 1. */
const pw = (v, n) => (n === 1 ? v : `${v}^{${n}}`);
/** Density figure for a practice card. */
const dens = (view, fn, domain, extra = []) => ({view, axes: true, grid: false, ticks: 1, axisLabels: ['x', 'f(x)'], items: [{fn, domain, color: 'blue'}, ...extra]});

export default {
  id: 'al-s2-continuous',
  title: 'Continuous random variables',
  unit: 'al-stat2',
  tier: 'stat2',
  requires: ['al-s1-discrete'],
  syllabus: {'9709': ['6.3']},
  summary: 'Use a probability density function: probabilities are areas, and the median, mean and variance come from integrating.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Waiting times, heights, masses and lifetimes can take any value in a range, so you cannot list their probabilities one by one. Instead a curve describes them, and areas under the curve are the probabilities.',
    sections: [
      {
        title: 'A density curve: probability is area',
        body: [
          'A **continuous random variable** $X$ can take any value in an interval, such as $0 \\le X \\le 4$. Its distribution is described by a **probability density function** (p.d.f.) $f(x)$. The height of the curve is not a probability: the **area** under the curve between two values is.',
          'Two properties make $f$ a valid p.d.f. It is never negative, $f(x) \\ge 0$, because an area cannot be negative. And the total area under it is $1$, because $X$ must take some value. For a density that is zero outside one interval, say $a \\le x \\le b$, this means $\\displaystyle\\int_a^b f(x)\\,dx = 1$.',
          'If $f$ contains an unknown constant $k$, use the total area to find it: integrate, set the result equal to $1$ and solve for $k$. The range can even be infinite, as in $f(x) = \\dfrac{3}{x^4}$ for $x \\ge 1$; then the integral is evaluated by letting the upper limit grow without bound.'
        ],
        formula: '\\int_a^b f(x)\\,dx = 1',
        tip: 'Sketch the density first. A picture shows at once whether it is a rectangle or triangle (so you can use area formulae) and whether your answer is sensible.'
      },
      {
        title: 'Finding probabilities',
        body: [
          'To find $P(c < X < d)$, integrate the density from $c$ to $d$. Where the density is a simple shape, a rectangle or a triangle, the area formula gives the same answer without integrating.',
          'The area above a single point has no width, so $P(X = c) = 0$ for every $c$. That is why $P(X < c)$ and $P(X \\le c)$ agree for a continuous variable, so it does not matter whether you write a strict inequality or not, and why $f(c)$ is not $P(X = c)$.',
          'Use $P(X > c) = 1 - P(X < c)$ when it saves work, for example with an infinite range.'
        ],
        formula: 'P(c < X < d) = \\int_c^d f(x)\\,dx',
        tip: 'Always integrate the **density**, between the limits of the event, and only over the range where the density is non-zero.'
      },
      {
        title: 'The median and other percentiles',
        body: [
          'The **median** $m$ splits the area in half: the probability of being below it is $\\tfrac12$. Write that as an integral from the lower end of the range up to $m$, set it equal to $\\tfrac12$ and solve for $m$.',
          'The same idea gives any percentile. The lower quartile $q$ has $\\displaystyle\\int_a^q f(x)\\,dx = 0.25$, and the $90$th percentile has area $0.9$ below it. You need no extra formula, just an area equation.'
        ],
        formula: '\\int_a^m f(x)\\,dx = \\tfrac12',
        tip: 'Check that your median lies inside the range of $X$. A median outside it means the equation was solved wrongly.'
      },
      {
        title: 'Mean and variance',
        body: [
          'For a discrete variable $E(X) = \\sum x\\,p$. For a continuous one the sum becomes an integral: each value $x$ is weighted by the density there. So $E(X) = \\int x\\,f(x)\\,dx$, taken over the range where $f$ is non-zero. In the same way $E(X^2) = \\int x^2 f(x)\\,dx$.',
          'The variance is found exactly as for a discrete variable: $\\operatorname{Var}(X) = E(X^2) - [E(X)]^2$. The standard deviation is its square root. If the density is symmetrical, the mean and the median both sit at the line of symmetry.'
        ],
        formula: 'E(X) = \\int x f(x)\\,dx, \\qquad \\operatorname{Var}(X) = \\int x^2 f(x)\\,dx - [E(X)]^2',
        tip: 'Multiply by $x$ (or $x^2$) **before** integrating. Integrating $f$ alone just returns the total area, $1$.'
      }
    ],
    keyFacts: [
      {label: 'Valid probability density function', tex: 'f(x) \\ge 0, \\qquad \\int f(x)\\,dx = 1'},
      {label: 'Probability for a continuous variable', tex: 'P(c < X < d) = \\int_c^d f(x)\\,dx'},
      {label: 'A single value has probability zero', tex: 'P(X = c) = 0'},
      {label: 'Median $m$ (half the area below it)', tex: '\\int_a^m f(x)\\,dx = \\tfrac12'},
      {label: 'Mean of a continuous variable', tex: 'E(X) = \\int x\\,f(x)\\,dx'},
      {label: 'Variance of a continuous variable', tex: '\\operatorname{Var}(X) = \\int x^2 f(x)\\,dx - [E(X)]^2'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Find k, then a probability',
      level: 1,
      question: 'The continuous random variable $X$ has p.d.f. $f(x) = kx^2$ for $0 \\le x \\le 3$, and $f(x) = 0$ otherwise. Find $k$ and $P(X < 2)$.',
      steps: [
        {text: 'The total area under a p.d.f. is $1$, so integrate over the whole range and set the result equal to $1$.', tex: '\\int_0^3 kx^2\\,dx = \\left[\\dfrac{kx^3}{3}\\right]_0^3 = 9k = 1'},
        {text: 'Solve for $k$.', tex: 'k = \\dfrac{1}{9}'},
        {text: 'A probability is an area, so integrate the density from the bottom of the range up to $2$. The lower limit is $0$ because the density is zero below it.', tex: 'P(X < 2) = \\int_0^2 \\dfrac{x^2}{9}\\,dx = \\left[\\dfrac{x^3}{27}\\right]_0^2'},
        {text: 'Substitute the limits.', tex: '= \\dfrac{8}{27} - 0 = \\dfrac{8}{27}'},
        {text: 'Sense check: $\\tfrac{8}{27} \\approx 0.30$. The density grows with $x$, so there is less probability below $2$ than the $\\tfrac23$ of the range a flat density would give. That fits.'}
      ],
      answer: '$k = \\dfrac19$ and $P(X < 2) = \\dfrac{8}{27}$'
    },
    {
      title: 'Probability and mean',
      level: 2,
      question: 'The p.d.f. of $X$ is $f(x) = \\dfrac{4x^3}{81}$ for $0 \\le x \\le 3$, and $0$ otherwise. Find $P(X > 2)$ and $E(X)$.',
      steps: [
        {text: 'Integrate the density over the event $2 < X < 3$. The upper limit is $3$ because the density is zero beyond it.', tex: 'P(X > 2) = \\int_2^3 \\dfrac{4x^3}{81}\\,dx = \\left[\\dfrac{x^4}{81}\\right]_2^3'},
        {text: 'Substitute the limits.', tex: '= \\dfrac{81}{81} - \\dfrac{16}{81} = \\dfrac{65}{81}'},
        {text: 'For the mean, multiply the density by $x$ **first**, then integrate over the whole range.', tex: 'E(X) = \\int_0^3 x \\cdot \\dfrac{4x^3}{81}\\,dx = \\int_0^3 \\dfrac{4x^4}{81}\\,dx'},
        {text: 'Integrate and substitute.', tex: '= \\left[\\dfrac{4x^5}{405}\\right]_0^3 = \\dfrac{4 \\times 243}{405} = \\dfrac{12}{5}'},
        {text: 'Sense check: the mean $2.4$ is inside the range $0$ to $3$ and nearer the top, as it should be for a density that is largest at $x = 3$.'}
      ],
      answer: '$P(X > 2) = \\dfrac{65}{81}$ and $E(X) = \\dfrac{12}{5} = 2.4$'
    },
    {
      title: 'Exam-style: k, median and variance',
      level: 3,
      question: 'The continuous random variable $X$ has p.d.f. $f(x) = kx(2 - x)$ for $0 \\le x \\le 2$, and $0$ otherwise. Show that $k = \\tfrac34$, and find the median and the variance of $X$.',
      steps: [
        {text: 'Expand first so each term is a power of $x$, then set the total area equal to $1$.', tex: '\\int_0^2 k(2x - x^2)\\,dx = k\\left[x^2 - \\dfrac{x^3}{3}\\right]_0^2 = k\\left(4 - \\dfrac83\\right) = \\dfrac{4k}{3}'},
        {text: 'Total area is $1$, so $\\tfrac{4k}{3} = 1$ and $k = \\tfrac34$, as required.'},
        {text: 'The curve $x(2 - x)$ is a symmetrical arch about $x = 1$, so half the area lies on each side of $1$. The median is $1$. (Check: $\\int_0^1 \\tfrac34(2x - x^2)\\,dx = \\tfrac34\\left(1 - \\tfrac13\\right) = \\tfrac12$.)'},
        {text: 'The mean of a symmetrical density is at its line of symmetry, so $E(X) = 1$. For the variance we still need $E(X^2)$: multiply by $x^2$ and integrate.', tex: 'E(X^2) = \\int_0^2 \\dfrac34 x^2(2x - x^2)\\,dx = \\dfrac34\\left[\\dfrac{x^4}{2} - \\dfrac{x^5}{5}\\right]_0^2 = \\dfrac34\\left(8 - \\dfrac{32}{5}\\right) = \\dfrac65'},
        {text: 'Subtract the mean squared.', tex: '\\operatorname{Var}(X) = \\dfrac65 - 1^2 = \\dfrac15'}
      ],
      answer: '$k = \\tfrac34$, median $= 1$, $\\operatorname{Var}(X) = \\tfrac15$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Finding the mean of $f(x) = \\dfrac{x}{8}$ on $0 \\le x \\le 4$ by integrating the density alone: $\\displaystyle\\int_0^4 \\dfrac{x}{8}\\,dx = 1$, so $E(X) = 1$.',
      right: '$E(X) = \\displaystyle\\int_0^4 x \\cdot \\dfrac{x}{8}\\,dx = \\left[\\dfrac{x^3}{24}\\right]_0^4 = \\dfrac{8}{3}$.',
      why: 'Integrating $f$ alone always gives the total area, $1$, whatever the distribution. The mean weights each value of $x$ by its density, so you must multiply by $x$ before integrating.'
    },
    {
      wrong: 'Stopping at $E(X^2)$, or subtracting the mean without squaring it: $\\operatorname{Var}(X) = 8 - \\dfrac83 = \\dfrac{16}{3}$.',
      right: '$\\operatorname{Var}(X) = E(X^2) - [E(X)]^2 = 8 - \\left(\\dfrac83\\right)^2 = \\dfrac89$.',
      why: 'The variance is measured in squared units, so the mean must be squared too. A quick check: the standard deviation $\\sqrt{16/3} \\approx 2.3$ would be far too wide for a variable that lives between $0$ and $4$ and has mean $2.7$.'
    },
    {
      wrong: 'Treating the height of the curve as a probability: "$f(2) = 0.25$, so $P(X = 2) = 0.25$".',
      right: '$P(X = 2) = 0$. Only areas are probabilities; the height $f(2)$ is a density, not a chance.',
      why: 'A single point has no width, so no area. This is also why a density can exceed $1$ on a narrow range (for example $f(x) = 4$ on $0 \\le x \\le 0.25$), which no probability could.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'A continuous random variable $X$ has constant density $f(x) = k$ for $2 \\le x \\le 6$, and $f(x) = 0$ otherwise. Find the value of $k$.',
      answer: {type: 'number', value: 0.25, exact: '1/4'},
      hint: 'The density is a rectangle. What must the area of the rectangle be?',
      solution: ['The rectangle has width $6 - 2 = 4$ and height $k$, so its area is $4k$.', 'The total area must be $1$: $4k = 1$, so $k = \\tfrac14$.'],
      figure: {view: [0, 8, -0.1, 0.45], axes: true, grid: false, ticks: [1, 0.1], axisLabels: ['x', 'f(x)'], items: [{rect: [[2, 0], 4, 0.25], color: 'blue'}]}},
    {id: 'q2', level: 1, calc: false,
      prompt: '$X$ is a continuous random variable with a probability density function $f$. What is $P(X = 3)$?',
      answer: {type: 'mcq', choices: ['$0$', '$f(3)$', '$\\dfrac{1}{3}$', '$1$'], correct: 0,
        why: {1: 'The height of the curve is a density, not a probability. Probability is area, and a single point has none.', 2: 'There is no rule that links the value $3$ to $\\tfrac13$. The area above a single point is zero.', 3: '$1$ is the total area under the whole curve, not the area above one point.'}},
      hint: 'Probability is an area. How wide is the strip above the single value $3$?',
      solution: ['Probability is the area under the density curve.', 'The strip above $x = 3$ has no width, so no area: $P(X = 3) = 0$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'The continuous random variable $X$ has p.d.f. $f(x) = \\dfrac18$ for $0 \\le x \\le 8$, and $0$ otherwise. Find $P(X < 3)$.',
      answer: {type: 'number', value: 0.375, exact: '3/8'},
      hint: 'The density is a rectangle of height $\\tfrac18$. How wide is the part of it below $3$?',
      solution: ['The area below $3$ is a rectangle of width $3 - 0 = 3$ and height $\\tfrac18$.', '$P(X < 3) = 3 \\times \\tfrac18 = \\tfrac38$.'],
      figure: {view: [-1, 9, -0.05, 0.2], axes: true, grid: false, ticks: [1, 0.05], axisLabels: ['x', 'f(x)'], items: [{rect: [[0, 0], 8, 0.125], color: 'blue'}, {rect: [[0, 0], 3, 0.125], color: 'green', fill: true}]}},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Which of these could be a probability density function?',
      answer: {type: 'mcq', choices: ['$f(x) = \\dfrac{x}{2}$ for $0 \\le x \\le 2$', '$f(x) = 1 - x$ for $0 \\le x \\le 2$', '$f(x) = x$ for $0 \\le x \\le 2$', '$f(x) = \\dfrac12$ for $0 \\le x \\le 4$'], correct: 0,
        why: {1: 'It is negative for $x > 1$ (for example $f(2) = -1$). A density can never be negative.', 2: 'It is never negative, but the area is $\\int_0^2 x\\,dx = 2$, not $1$.', 3: 'The rectangle has area $4 \\times \\tfrac12 = 2$, not $1$.'}},
      hint: 'Check two things: is it ever negative, and is the total area $1$?',
      solution: ['$\\displaystyle\\int_0^2 \\dfrac{x}{2}\\,dx = \\left[\\dfrac{x^2}{4}\\right]_0^2 = 1$ and $f(x) \\ge 0$, so this one works.', 'The others fail: $1 - x$ is negative, and $x$ and $\\tfrac12$ (on $0$ to $4$) both have total area $2$.']},
    {id: 'q5', level: 2, calc: false,
      prompt: 'The continuous random variable $X$ has p.d.f. $f(x) = kx^2$ for $0 \\le x \\le 3$, and $f(x) = 0$ otherwise. Find the value of $k$, as a fraction.',
      answer: {type: 'number', value: 1 / 9, exact: '1/9'},
      hint: 'Integrate $kx^2$ over the whole range and set the total equal to $1$.',
      solution: ['$\\displaystyle\\int_0^3 kx^2\\,dx = \\left[\\dfrac{kx^3}{3}\\right]_0^3 = 9k$', '$9k = 1$, so $k = \\tfrac19$.']},
    {id: 'q6', level: 2, calc: false,
      prompt: 'The p.d.f. of $X$ is $f(x) = \\dfrac{3x^2}{8}$ for $0 \\le x \\le 2$, and $0$ otherwise. Find $P(X > 1)$.',
      answer: {type: 'number', value: 0.875, exact: '7/8'},
      hint: 'Integrate from $1$ up to the top of the range, which is $2$, not infinity.',
      solution: ['$\\displaystyle P(X > 1) = \\int_1^2 \\dfrac{3x^2}{8}\\,dx = \\left[\\dfrac{x^3}{8}\\right]_1^2$', '$= \\dfrac88 - \\dfrac18 = \\dfrac78$'],
      figure: dens([-0.4, 2.6, -0.2, 1.7], '3x^2/8', [0, 2], [{shade: {fn: '3x^2/8', from: 1, to: 2}, color: 'green'}])},
    {id: 'q7', level: 2, calc: false,
      prompt: 'The p.d.f. of $X$ is $f(x) = \\dfrac{3x^2}{8}$ for $0 \\le x \\le 2$, and $0$ otherwise. Find $E(X)$.',
      answer: {type: 'number', value: 1.5, exact: '3/2'},
      hint: 'Multiply the density by $x$ before you integrate.',
      solution: ['$\\displaystyle E(X) = \\int_0^2 x \\cdot \\dfrac{3x^2}{8}\\,dx = \\int_0^2 \\dfrac{3x^3}{8}\\,dx$', '$= \\left[\\dfrac{3x^4}{32}\\right]_0^2 = \\dfrac{48}{32} = \\dfrac32$']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'The p.d.f. of $X$ is $f(x) = \\dfrac{x}{2}$ for $0 \\le x \\le 2$, and $0$ otherwise. Find $\\operatorname{Var}(X)$, as a fraction.',
      answer: {type: 'number', value: 2 / 9, exact: '2/9'},
      hint: 'You need $E(X)$ and $E(X^2)$ first. Then $\\operatorname{Var}(X) = E(X^2) - [E(X)]^2$.',
      solution: ['$E(X) = \\displaystyle\\int_0^2 \\dfrac{x^2}{2}\\,dx = \\left[\\dfrac{x^3}{6}\\right]_0^2 = \\dfrac43$', '$E(X^2) = \\displaystyle\\int_0^2 \\dfrac{x^3}{2}\\,dx = \\left[\\dfrac{x^4}{8}\\right]_0^2 = 2$', '$\\operatorname{Var}(X) = 2 - \\left(\\dfrac43\\right)^2 = 2 - \\dfrac{16}{9} = \\dfrac29$']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'The p.d.f. of $X$ is $f(x) = \\dfrac{x}{2}$ for $0 \\le x \\le 2$. A student writes $E(X) = \\displaystyle\\int_0^2 \\dfrac{x}{2}\\,dx = 1$. What is wrong?',
      answer: {type: 'mcq', choices: ['They integrated $f(x)$, which is the total area, instead of $x f(x)$.', 'They should have divided the answer by $2$ because there are two limits.', 'Nothing is wrong: $E(X) = 1$.', 'They should have integrated $x^2 f(x)$ instead.'], correct: 0,
        why: {1: 'There is no division by the number of limits. The fault is the missing factor of $x$ inside the integral.', 2: 'The integral of $f$ is always $1$, whatever the distribution. The real mean is $\\tfrac43$.', 3: '$\\int x^2 f(x)\\,dx$ is $E(X^2)$. The mean needs $\\int x f(x)\\,dx$.'}},
      hint: 'What does the integral of the density alone always equal?',
      solution: ['$\\int f(x)\\,dx$ is the total probability, $1$, for every density.', 'The mean needs $\\displaystyle\\int_0^2 x \\cdot \\dfrac{x}{2}\\,dx = \\left[\\dfrac{x^3}{6}\\right]_0^2 = \\dfrac43$.']},
    {id: 'q10', level: 2, calc: true,
      prompt: 'The p.d.f. of $X$ is $f(x) = \\dfrac{x}{2}$ for $0 \\le x \\le 2$, and $0$ otherwise. Find the median of $X$, correct to 3 significant figures.',
      answer: {type: 'number', value: Math.SQRT2, sf: 3},
      hint: 'The area from $0$ up to the median $m$ must be $\\tfrac12$. Integrate to $m$ and set it equal to $\\tfrac12$.',
      solution: ['$\\displaystyle\\int_0^m \\dfrac{x}{2}\\,dx = \\dfrac{m^2}{4} = \\dfrac12$', '$m^2 = 2$, so $m = \\sqrt2 = 1.414\\ldots$', 'Median $= 1.41$ (3 s.f.), which lies inside $0 \\le x \\le 2$.'],
      figure: dens([-0.3, 2.5, -0.1, 1.2], 'x/2', [0, 2], [{shade: {fn: 'x/2', from: 0, to: 1.4142}, color: 'green'}])},
    {id: 'q11', level: 3, calc: false,
      prompt: 'The continuous random variable $X$ has p.d.f. $f(x) = k(4 - x)$ for $0 \\le x \\le 4$, and $f(x) = 0$ otherwise, where $k$ is a constant. Find $P(X > 2)$.',
      answer: {type: 'number', value: 0.25, exact: '1/4'},
      hint: 'Find $k$ from the total area first. Then integrate $k(4 - x)$ from $2$ to $4$ (or use the area of a triangle).',
      solution: ['$\\displaystyle\\int_0^4 k(4 - x)\\,dx = k\\left[4x - \\dfrac{x^2}{2}\\right]_0^4 = k(16 - 8) = 8k = 1$, so $k = \\tfrac18$.', '$\\displaystyle P(X > 2) = \\int_2^4 \\dfrac{4 - x}{8}\\,dx = \\left[\\dfrac{4x - x^2/2}{8}\\right]_2^4 = \\dfrac{8 - 6}{8}$', '$P(X > 2) = \\tfrac14$. (Check: a triangle of base $2$ and height $f(2) = \\tfrac14$ has area $\\tfrac14$.)'],
      figure: dens([-0.5, 5, -0.08, 0.7], '(4-x)/8', [0, 4], [{shade: {fn: '(4-x)/8', from: 2, to: 4}, color: 'green'}])},
    {id: 'q12', level: 3, calc: false,
      prompt: 'The continuous random variable $X$ has p.d.f. $f(x) = \\dfrac{4}{x^5}$ for $x \\ge 1$, and $f(x) = 0$ otherwise. Find $P(X > 2)$.',
      answer: {type: 'number', value: 0.0625, exact: '1/16'},
      hint: 'Write the density as $4x^{-5}$ and integrate from $2$ to $\\infty$: the term in $x^{-4}$ tends to zero as $x$ grows.',
      solution: ['$\\displaystyle P(X > 2) = \\int_2^\\infty 4x^{-5}\\,dx = \\left[-x^{-4}\\right]_2^\\infty = \\left[-\\dfrac{1}{x^4}\\right]_2^\\infty$', 'As $x \\to \\infty$, $\\dfrac{1}{x^4} \\to 0$, so $P(X > 2) = 0 - \\left(-\\dfrac{1}{16}\\right) = \\dfrac{1}{16}$.']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'The continuous random variable $X$ has p.d.f. $f(x) = \\dfrac{2}{x^3}$ for $x \\ge 1$, and $f(x) = 0$ otherwise. Find $E(X)$.',
      answer: {type: 'number', value: 2},
      hint: 'Multiply by $x$ first, giving $2x^{-2}$, then integrate from $1$ to $\\infty$.',
      solution: ['$\\displaystyle E(X) = \\int_1^\\infty x \\cdot \\dfrac{2}{x^3}\\,dx = \\int_1^\\infty 2x^{-2}\\,dx = \\left[-\\dfrac{2}{x}\\right]_1^\\infty$', 'As $x \\to \\infty$, $\\dfrac2x \\to 0$, so $E(X) = 0 - (-2) = 2$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'The continuous random variable $X$ has p.d.f. $f(x) = \\dfrac{3x(4 - x)}{32}$ for $0 \\le x \\le 4$, and $f(x) = 0$ otherwise. Given that $E(X) = 2$, find $\\operatorname{Var}(X)$.',
      answer: {type: 'number', value: 0.8, exact: '4/5'},
      hint: 'Find $E(X^2)$ by integrating $x^2 f(x)$, then subtract $2^2$.',
      solution: ['$\\displaystyle E(X^2) = \\int_0^4 \\dfrac{3x^3(4 - x)}{32}\\,dx = \\dfrac{3}{32}\\int_0^4 (4x^3 - x^4)\\,dx = \\dfrac{3}{32}\\left[x^4 - \\dfrac{x^5}{5}\\right]_0^4$', '$= \\dfrac{3}{32}\\left(256 - \\dfrac{1024}{5}\\right) = \\dfrac{3}{32} \\times \\dfrac{256}{5} = \\dfrac{24}{5}$', '$\\operatorname{Var}(X) = \\dfrac{24}{5} - 2^2 = \\dfrac45$'],
      figure: dens([-0.5, 4.8, -0.1, 1.2], '3x(4-x)/32', [0, 4])}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Constant density on an interval: find k, or a probability read as the area of a rectangle
      id: 'g-uniform', level: 1,
      make(r) {
        const w = r.pick([4, 5, 8, 10]), a = r.int(0, 6), b = a + w;
        const v = r.pick(['x', 't']), V = v.toUpperCase();
        if (r.chance(0.35)) {
          return {
            level: 1, calc: false,
            prompt: `The continuous random variable $${V}$ has constant density $f(${v}) = k$ for $${a} \\le ${v} \\le ${b}$, and $f(${v}) = 0$ otherwise. Find the value of $k$.`,
            answer: fracAns(frac(1, w)),
            hint: 'The density is a rectangle. Its area must be $1$.',
            solution: [`The rectangle has width $${b} - ${a} = ${w}$ and height $k$, so its area is $${w}k$.`, `$${w}k = 1$, so $k = ${frac(1, w).tex}$.`]
          };
        }
        const len = r.int(1, w - 1), c = a + r.int(0, w - len), d = c + len, p = frac(len, w);
        return {
          level: 1, calc: false,
          prompt: `The continuous random variable $${V}$ has p.d.f. $f(${v}) = \\dfrac{1}{${w}}$ for $${a} \\le ${v} \\le ${b}$, and $0$ otherwise. Find $P(${c} < ${V} < ${d})$.`,
          answer: fracAns(p),
          hint: 'The density is a rectangle of height $\\tfrac{1}{' + w + '}$. How wide is the part between the two values?',
          solution: [`The area between $${c}$ and $${d}$ is a rectangle of width $${d} - ${c} = ${len}$ and height $\\dfrac{1}{${w}}$.`, `$P(${c} < ${V} < ${d}) = ${len} \\times \\dfrac{1}{${w}} = ${p.tex}$`],
          figure: {view: [a - 1, b + 1, -0.25 / w, 1.5 / w], axes: true, grid: false, ticks: [w >= 8 ? 2 : 1, 1 / w], axisLabels: [v, `f(${v})`],
            items: [{rect: [[a, 0], w, 1 / w], color: 'blue'}, {rect: [[c, 0], len, 1 / w], color: 'green', fill: true}]}
        };
      }
    },
    {
      // Find k for f = k x^n on [0, c] from the total area
      id: 'g-find-k', level: 2,
      make(r) {
        const n = r.pick([1, 2, 3, 4]), c = r.pick(n === 1 ? [2, 3, 4, 5, 6, 8] : n === 2 ? [2, 3, 4, 5] : n === 3 ? [2, 3, 4] : [2, 3]);
        const v = r.pick(['x', 't', 'y']), V = v.toUpperCase(), m = n + 1, k = frac(m, c ** m), co = frac(c ** m, m);
        const coTex = co.q === 1 ? `${co.p}k` : `\\dfrac{${co.p}k}{${co.q}}`;
        return {
          level: 2, calc: false,
          prompt: `The continuous random variable $${V}$ has p.d.f. $f(${v}) = k${pw(v, n)}$ for $0 \\le ${v} \\le ${c}$, and $f(${v}) = 0$ otherwise. Find the value of $k$, as a fraction.`,
          answer: fracAns(k),
          hint: 'The total area under a p.d.f. is $1$. Integrate over the whole range and set the result equal to $1$.',
          solution: [`$\\displaystyle\\int_0^{${c}} k${pw(v, n)}\\,d${v} = \\left[\\dfrac{k${pw(v, m)}}{${m}}\\right]_0^{${c}} = \\dfrac{${c ** m}k}{${m}}$`, `$${coTex} = 1$, so $k = ${k.tex}$.`]
        };
      }
    },
    {
      // Probability above or below a value for f = (n+1) x^n / c^(n+1)
      id: 'g-prob', level: 2,
      make(r) {
        const n = r.pick([1, 2, 3]), c = r.pick(n === 1 ? [2, 3, 4, 5] : n === 2 ? [2, 3, 4] : [2, 3]);
        const m = n + 1, d = r.int(1, c - 1), a = frac(m, c ** m), below = r.chance(0.5);
        const v = r.pick(['x', 't', 'y']), V = v.toUpperCase();
        const p = below ? frac(d ** m, c ** m) : frac(c ** m - d ** m, c ** m);
        return {
          level: 2, calc: false,
          prompt: `The continuous random variable $${V}$ has p.d.f. $f(${v}) = ${a.tex === '1' ? '' : a.tex}${pw(v, n)}$ for $0 \\le ${v} \\le ${c}$, and $0$ otherwise. Find $P(${V} ${below ? '<' : '>'} ${d})$.`,
          answer: fracAns(p),
          hint: below ? 'Integrate the density from the bottom of the range, $0$, up to the given value.' : 'Integrate from the given value up to the top of the range. (Or find the probability below it and subtract from $1$.)',
          solution: [`An antiderivative of the density is $\\dfrac{${pw(v, m)}}{${c ** m}}$.`,
            below ? `$\\displaystyle P(${V} < ${d}) = \\left[\\dfrac{${v}^{${m}}}{${c ** m}}\\right]_0^{${d}} = \\dfrac{${d ** m}}{${c ** m}}$` : `$\\displaystyle P(${V} > ${d}) = \\left[\\dfrac{${v}^{${m}}}{${c ** m}}\\right]_{${d}}^{${c}} = \\dfrac{${c ** m}}{${c ** m}} - \\dfrac{${d ** m}}{${c ** m}}$`,
            ...(below && p.p === d ** m && p.q === c ** m ? [] : [`$= ${p.tex}$`])]
        };
      }
    },
    {
      // Mean of f = (n+1) x^n / c^(n+1)
      id: 'g-mean', level: 2,
      make(r) {
        const n = r.pick([1, 2, 3]), c = r.pick(n === 1 ? [2, 3, 4, 5] : n === 2 ? [2, 3, 4] : [2, 3]);
        const m = n + 1, a = frac(m, c ** m), e = frac(m * c, n + 2);
        const v = r.pick(['x', 't', 'y']), V = v.toUpperCase();
        return {
          level: 2, calc: false,
          prompt: `The continuous random variable $${V}$ has p.d.f. $f(${v}) = ${a.tex === '1' ? '' : a.tex}${pw(v, n)}$ for $0 \\le ${v} \\le ${c}$, and $0$ otherwise. Find $E(${V})$${e.q === 1 ? '' : ', as a fraction'}.`,
          answer: fracAns(e),
          hint: 'Multiply the density by the variable first, then integrate over the range.',
          solution: [`$\\displaystyle E(${V}) = \\int_0^{${c}} ${v} \\cdot ${a.tex === '1' ? '' : a.tex}${pw(v, n)}\\,d${v} = \\int_0^{${c}} ${a.tex === '1' ? '' : a.tex}${pw(v, n + 1)}\\,d${v}$`,
            `$= \\left[${a.tex === '1' ? '' : a.tex}\\dfrac{${v}^{${n + 2}}}{${n + 2}}\\right]_0^{${c}} = ${a.tex === '1' ? '' : a.tex}\\times\\dfrac{${c ** (n + 2)}}{${n + 2}}$`,
            `$E(${V}) = ${e.tex}$`]
        };
      }
    },
    {
      // Median of f = (n+1) x^n / c^(n+1): solve an area equation (needs rounding)
      id: 'g-median', level: 3,
      make(r) {
        const n = r.pick([1, 2]), c = r.int(2, 9), m = n + 1, v = r.pick(['x', 't']), V = v.toUpperCase();
        const a = frac(m, c ** m), med = c * Math.pow(0.5, 1 / m);
        const root = n === 1 ? `\\sqrt{${c ** 2 / 2 === Math.floor(c ** 2 / 2) ? c ** 2 / 2 : `\\dfrac{${c ** 2}}{2}`}}` : `\\sqrt[3]{\\dfrac{${c ** 3}}{2}}`;
        return {
          level: 3, calc: true,
          prompt: `The continuous random variable $${V}$ has p.d.f. $f(${v}) = ${a.tex === '1' ? '' : a.tex}${pw(v, n)}$ for $0 \\le ${v} \\le ${c}$, and $0$ otherwise. Find the median of $${V}$, correct to 3 significant figures.`,
          answer: {type: 'number', value: med, sf: 3},
          hint: 'The area from $0$ up to the median $m$ must equal $\\tfrac12$. Integrate to $m$ and solve.',
          solution: [`$\\displaystyle\\int_0^m f(${v})\\,d${v} = \\left[\\dfrac{${v}^{${m}}}{${c ** m}}\\right]_0^m = \\dfrac{m^{${m}}}{${c ** m}} = \\dfrac12$`,
            `$m^{${m}} = \\dfrac{${c ** m}}{2}$, so $m = ${root} = ${(Math.floor(med * 1000) / 1000).toFixed(3)}\\ldots$`,
            `Median $= ${Number(med.toPrecision(3))}$ (3 s.f.), which lies in $0 \\le ${v} \\le ${c}$.`]
        };
      }
    },
    {
      // Probability above b for a density on [a, infinity): f = n a^n / x^(n+1)
      id: 'g-infinite', level: 3,
      make(r) {
        const n = r.pick([2, 3, 4, 5]), a = r.pick(n >= 4 ? [1, 2] : [1, 2, 3]), mult = r.pick([2, 3]), b = a * mult, co = n * a ** n;
        const p = frac(a ** n, b ** n);
        return {
          level: 3, calc: false,
          prompt: `The continuous random variable $X$ has p.d.f. $f(x) = \\dfrac{${co}}{x^{${n + 1}}}$ for $x \\ge ${a}$, and $f(x) = 0$ otherwise. Find $P(X > ${b})$.`,
          answer: fracAns(p),
          hint: `Write the density as $${co}x^{-${n + 1}}$ and integrate from $${b}$ to $\\infty$. The term in $x^{-${n}}$ tends to zero as $x$ grows.`,
          solution: [`$\\displaystyle P(X > ${b}) = \\int_{${b}}^\\infty ${co}x^{-${n + 1}}\\,dx = \\left[-\\dfrac{${a ** n}}{x^{${n}}}\\right]_{${b}}^\\infty$`,
            `As $x \\to \\infty$, $\\dfrac{${a ** n}}{x^{${n}}} \\to 0$, so $P(X > ${b}) = 0 + \\dfrac{${a ** n}}{${b ** n}}$`,
            `$P(X > ${b}) = ${p.tex}$`]
        };
      }
    },
    {
      // Variance of f = 2x / c^2 on [0, c]
      id: 'g-variance', level: 3,
      make(r) {
        const n = r.pick([1, 1, 2, 3]), m = n + 1;
        const c = r.pick(n === 1 ? [2, 3, 4, 5, 6, 8, 9] : n === 2 ? [2, 3, 4, 5] : [2, 3, 4]);
        const v = r.pick(['x', 't']), V = v.toUpperCase();
        const a = frac(m, c ** m), co = a.tex === '1' ? '' : a.tex;
        const e = frac(m * c, n + 2), e2 = frac(m * c * c, n + 3);
        const vp = e2.p * e.q * e.q - e.p * e.p * e2.q, vq = e2.q * e.q * e.q, vf = frac(vp, vq);
        return {
          level: 3, calc: false,
          prompt: `The continuous random variable $${V}$ has p.d.f. $f(${v}) = ${co}${pw(v, n)}$ for $0 \\le ${v} \\le ${c}$, and $0$ otherwise. Find $\\operatorname{Var}(${V})$${vf.q === 1 ? '' : ', as a fraction'}.`,
          answer: fracAns(vf),
          hint: `Find $E(${V})$ and $E(${V}^2)$ by integrating $${v}f(${v})$ and $${v}^2 f(${v})$. Then $\\operatorname{Var} = E(${V}^2) - [E(${V})]^2$.`,
          solution: [`$E(${V}) = \\displaystyle\\int_0^{${c}} ${co}${pw(v, n + 1)}\\,d${v} = ${co}\\left[\\dfrac{${v}^{${n + 2}}}{${n + 2}}\\right]_0^{${c}} = ${e.tex}$`,
            `$E(${V}^2) = \\displaystyle\\int_0^{${c}} ${co}${pw(v, n + 2)}\\,d${v} = ${co}\\left[\\dfrac{${v}^{${n + 3}}}{${n + 3}}\\right]_0^{${c}} = ${e2.tex}$`,
            `$\\operatorname{Var}(${V}) = ${e2.tex} - \\left(${e.tex}\\right)^2 = ${vf.tex}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Area is probability',
        layout: 'figure',
        figure: {view: [-0.6, 5, -0.07, 0.62], axes: true, grid: false, ticks: [1, 0.1], axisLabels: ['x', 'f(x)']},
        beats: [
          {say: 'How long does a process take, or how long is a piece of wire? Any value at all, not just whole numbers. That is a continuous random variable.',
            do: [{title: 'Continuous random variables'}, {text: 'A measurement $X$: any value from $0$ to $4$'}]},
          {say: 'We describe it with a curve called the probability density function, f of x. It never dips below the axis.',
            do: [{draw: {fn: 'x/8', domain: [0, 4], id: 'f', color: 'blue', label: '$y = f(x)$', labelAt: 3.2}}]},
          {say: 'Here is the big idea. Probability is area. The area under the curve from one to three is the probability that X lands between one and three.',
            do: [{draw: {shade: {fn: 'x/8', from: 1, to: 3}, id: 's1', color: 'green'}}, {math: 'P(1 < X < 3) = \\text{shaded area}', id: 'p1'}]},
          {say: 'And the whole area under the curve is exactly one, because X has to take some value.',
            do: [{fade: 's1'}, {draw: {shade: {fn: 'x/8', from: 0, to: 4}, id: 's2', color: 'blue'}}, {math: '\\text{total area} = 1', id: 'p2'}]}
        ]
      },
      {
        chapter: 'Finding k',
        layout: 'split',
        figure: {view: [-0.6, 5.2, -0.07, 0.62], axes: true, grid: false, ticks: [1, 0.1], axisLabels: ['x', 'f(x)']},
        beats: [
          {say: 'Suppose the density is k times x, for x from zero to four, and we do not know k yet.',
            do: [{title: 'Finding k'}, {math: 'f(x) = kx, \\quad 0 \\le x \\le 4', id: 'd'},
              {draw: {fn: 'x/8', domain: [0, 4], id: 'f', color: 'blue', dashed: true}}]},
          {say: 'The total area must be one. So integrate the density across its whole range.',
            do: [{math: '\\int_0^4 kx\\,dx = 1', id: 'i'}]},
          {say: 'The integral is k x squared over two, between zero and four. Put in the limits and we get eight k.',
            do: [{math: '\\left[\\dfrac{kx^2}{2}\\right]_0^4 = 8k', id: 'i2'}]},
          {say: 'Eight k equals one, so k is one eighth.',
            do: [{math: 'k = \\dfrac{1}{8}', id: 'k'}, {box: 'k'}]},
          {say: 'Check with the picture. A triangle, base four, height a half. Its area is half times four times a half: one.',
            do: [{draw: [{poly: [[0, 0], [4, 0], [4, 0.5]], color: 'green', fill: true}, {label: [4, 0.25], text: '$\\tfrac12$', anchor: 'e'}]},
              {text: 'Area $= \\tfrac12 \\times 4 \\times \\tfrac12 = 1$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Probabilities',
        layout: 'split',
        figure: {view: [-0.6, 5.2, -0.07, 0.62], axes: true, grid: false, ticks: [1, 0.1], axisLabels: ['x', 'f(x)']},
        beats: [
          {say: 'Now find the probability that X is between one and three. Shade that area, and integrate x over eight.',
            do: [{title: 'Probabilities'}, {draw: [{fn: 'x/8', domain: [0, 4], color: 'blue'}, {shade: {fn: 'x/8', from: 1, to: 3}, id: 's1', color: 'green'}]},
              {math: 'P(1 < X < 3) = \\int_1^3 \\dfrac{x}{8}\\,dx', id: 'a'}]},
          {say: 'The integral is x squared over sixteen. At three that is nine sixteenths, at one it is one sixteenth.',
            do: [{math: '= \\left[\\dfrac{x^2}{16}\\right]_1^3 = \\dfrac{9}{16} - \\dfrac{1}{16}', id: 'b'}]},
          {say: 'The difference is eight sixteenths: one half.',
            do: [{math: '= \\dfrac12', id: 'c'}, {box: 'c'}]},
          {say: 'Notice we never worried about less than or equal to. The probability that X equals exactly two is zero: a single point has no width, so no area.',
            do: [{clear: 'board'}, {fade: 's1'}, {draw: {seg: [[2, 0], [2, 0.25]], color: 'pink'}}, {math: 'P(X = 2) = 0', id: 'z', note: 'a line has no area'}]},
          {say: 'Your turn. Find the probability that X is less than two.',
            do: [{clear: 'board'}, {math: 'f(x) = \\dfrac{x}{8}, \\quad 0 \\le x \\le 4', id: 'g'}, {try: 'Find $P(X < 2)$.', seconds: 8}]},
          {say: 'Integrate from zero to two. x squared over sixteen gives four sixteenths: a quarter.',
            do: [{draw: {shade: {fn: 'x/8', from: 0, to: 2}, color: 'green'}}, {answer: '$\\displaystyle\\int_0^2 \\dfrac{x}{8}\\,dx = \\left[\\dfrac{x^2}{16}\\right]_0^2 = \\dfrac14$'}]}
        ]
      },
      {
        chapter: 'Median and mean',
        layout: 'split',
        figure: {view: [-0.6, 5.2, -0.07, 0.62], axes: true, grid: false, ticks: [1, 0.1], axisLabels: ['x', 'f(x)']},
        beats: [
          {say: 'The median splits the area in half. Call it m. The area from zero to m must be one half.',
            do: [{title: 'Median and mean'}, {draw: [{fn: 'x/8', domain: [0, 4], color: 'blue'}, {shade: {fn: 'x/8', from: 0, to: 2.8284}, color: 'green'}]},
              {math: '\\int_0^m \\dfrac{x}{8}\\,dx = \\dfrac12', id: 'a'}]},
          {say: 'That gives m squared over sixteen equals a half, so m squared is eight, and m is about two point eight three.',
            do: [{math: '\\dfrac{m^2}{16} = \\dfrac12 \\Rightarrow m = \\sqrt8', id: 'b'}, {math: 'm \\approx 2.83', id: 'c'}, {box: 'c'},
              {draw: [{seg: [[2.8284, 0], [2.8284, 0.42]], color: 'yellow'}, {label: [2.8284, 0.42], text: '$m$', anchor: 'e'}]}]},
          {say: 'The mean uses x times the density. Multiply by x, then integrate.',
            do: [{clear: 'board'}, {math: 'E(X) = \\int x\\,f(x)\\,dx', id: 'e1'}, {math: '= \\int_0^4 \\dfrac{x^2}{8}\\,dx', id: 'e2'}]},
          {say: 'That is x cubed over twenty four. At four, sixty four over twenty four: eight thirds.',
            do: [{math: '= \\left[\\dfrac{x^3}{24}\\right]_0^4 = \\dfrac{8}{3}', id: 'e3'}, {box: 'e3'},
              {draw: [{seg: [[2.6667, 0], [2.6667, 0.2]], color: 'pink'}, {label: [2.6667, 0.2], text: '$\\mu$', anchor: 'w'}]}]},
          {say: 'The mean is a little below the median. The density is skewed towards the lower values, which pulls the mean below the median.',
            do: [{text: 'Mean $\\approx 2.67$, median $\\approx 2.83$', tone: 'muted'}]}
        ]
      },
      {
        chapter: 'Variance',
        layout: 'split',
        figure: {view: [-0.6, 5.2, -0.07, 0.62], axes: true, grid: false, ticks: [1, 0.1], axisLabels: ['x', 'f(x)']},
        beats: [
          {say: 'For the variance we need E of X squared. Integrate x squared times the density.',
            do: [{title: 'Variance'}, {draw: [{fn: 'x/8', domain: [0, 4], color: 'blue'}, {shade: {fn: 'x/8', from: 0, to: 4}, color: 'blue'}]},{math: 'E(X^2) = \\int_0^4 x^2 \\cdot \\dfrac{x}{8}\\,dx', id: 'a'}]},
          {say: 'That is x to the fourth over thirty two, which at four is two hundred and fifty six over thirty two: eight.',
            do: [{math: '= \\left[\\dfrac{x^4}{32}\\right]_0^4 = 8', id: 'b'}]},
          {say: 'The variance is E of X squared, minus the mean squared. Eight, minus eight thirds, squared.',
            do: [{math: '\\operatorname{Var}(X) = 8 - \\left(\\dfrac83\\right)^2', id: 'c'}]},
          {say: 'Sixty four over nine is about seven point one, so the variance is eight ninths.',
            do: [{math: '= 8 - \\dfrac{64}{9} = \\dfrac89', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Exam-style: infinite range',
        layout: 'board',
        beats: [
          {say: 'Exam style. The density is three over x to the fourth, for x at least one. Show it is valid, then find the probability that X exceeds two.',
            do: [{title: 'An infinite range'}, {math: 'f(x) = \\dfrac{3}{x^4}, \\quad x \\ge 1', id: 'f'}]},
          {say: 'Write it as three x to the minus four. Its integral is minus one over x cubed.',
            do: [{math: '\\int_1^\\infty 3x^{-4}\\,dx = \\left[-\\dfrac{1}{x^3}\\right]_1^\\infty', id: 'i'}]},
          {say: 'As x gets huge, one over x cubed tends to zero. So the total is zero minus minus one: exactly one. A valid density.',
            do: [{math: '= 0 - (-1) = 1', id: 'ok', note: 'valid'}]},
          {say: 'Now the probability that X is above two. Same antiderivative, limits two to infinity.',
            do: [{clear: 'board'}, {math: 'P(X > 2) = \\left[-\\dfrac{1}{x^3}\\right]_2^\\infty', id: 'p'}]},
          {say: 'Zero, minus minus one eighth. The probability is one eighth.',
            do: [{math: '= 0 + \\dfrac18 = \\dfrac18', id: 'q'}, {box: 'q'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Mistake one. For the mean, integrating the density without the x. That just gives the total area: one.',
            do: [{title: 'Common mistakes'}, {math: 'E(X) = \\int_0^4 \\dfrac{x}{8}\\,dx = 1', id: 'w1', note: 'wrong: no $x$ multiplied in'}, {strike: 'w1'}]},
          {say: 'The mean needs x times f of x. Multiply first, then integrate.',
            do: [{math: 'E(X) = \\int_0^4 x \\cdot \\dfrac{x}{8}\\,dx = \\dfrac83', id: 'r1'}]},
          {say: 'Mistake two. Subtracting the mean without squaring it. Eight minus eight thirds is not the variance.',
            do: [{clear: 'board'}, {math: '\\operatorname{Var}(X) = 8 - \\dfrac83', id: 'w2', note: 'wrong: square the mean'}, {strike: 'w2'}]},
          {say: 'Square the mean: eight minus sixty four over nine, which is eight ninths.',
            do: [{math: '\\operatorname{Var}(X) = 8 - \\left(\\dfrac83\\right)^2 = \\dfrac89', id: 'r2'}]},
          {say: 'Mistake three. Thinking the height of the curve is a probability. P of X equals two is zero. Only areas are probabilities.',
            do: [{clear: 'board'}, {math: 'P(X = 2) = f(2)', id: 'w3', note: 'wrong: a height is not a probability'}, {strike: 'w3'}, {math: 'P(X = 2) = 0', id: 'r3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.6, 5.2, -0.07, 0.62], axes: true, grid: false, ticks: [1, 0.1], axisLabels: ['x', 'f(x)']},
        beats: [
          {say: 'Recap. A density is never negative, and the total area under it is one.',
            do: [{title: 'Recap'}, {draw: [{fn: 'x/8', domain: [0, 4], color: 'blue'}, {shade: {fn: 'x/8', from: 0, to: 4}, color: 'blue'}]}, {math: '\\int f(x)\\,dx = 1', id: 'r1'}]},
          {say: 'Probabilities are areas, found by integrating between the limits.',
            do: [{math: 'P(c < X < d) = \\int_c^d f(x)\\,dx', id: 'r2'}]},
          {say: 'The median is where the area below reaches one half.',
            do: [{math: '\\int_a^m f(x)\\,dx = \\dfrac12', id: 'r3'}]},
          {say: 'The mean integrates x times f. The variance integrates x squared times f, then subtracts the mean squared.',
            do: [{math: 'E(X) = \\int x f(x)\\,dx', id: 'r4'}, {math: '\\operatorname{Var}(X) = E(X^2) - [E(X)]^2', id: 'r5'}]}
        ]
      }
    ]
  }
};
