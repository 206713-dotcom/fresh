/* Elements lecture: Central limit theorem (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-clt",
 "viz": [
  "normal",
  {
   "m": 0,
   "s": 1,
   "ml": "μ",
   "sl": "σ/√n",
   "b": 1.5
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "v": [
     0.35,
     0.25,
     0.15,
     0.1,
     0.07,
     0.05,
     0.03
    ],
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    "yl": "any population…"
   }
  ]
 },
 "hook": "So today, we're going to meet one of the most surprising results in all of statistics. We'll start with a population that's nowhere near normal, lopsided and lumpy. And by the end, you'll be able to find probabilities for the mean of a big sample from almost any distribution. Here's the idea. Roll one dice and every number is equally likely, so the bars are flat. But roll a hundred dice and take the mean, again and again, and those means pile up into a beautiful bell curve. That's the central limit theorem.",
 "ideas": [
  "So what does the theorem actually say? Take a large sample from any distribution with mean mu and variance sigma squared. The sample mean is approximately normal, with mean mu and variance sigma squared over n. Have a look at the population here: it's nothing like a bell. And yet the sample mean still ends up normal. That's the surprising part, and no proof is needed.",
  "So the first job is always the same: find mu and sigma squared for the population. It might be a binomial, a Poisson, a geometric, a uniform, or just a table of probabilities. Use the formulas you already know, like one over p and one minus p over p squared for a geometric. Then divide the variance by n. Forgetting that division is the classic slip.",
  "Here's a neat special case. For a Poisson population with mean lambda, the variance is also lambda. So the sample mean is approximately normal, with mean lambda and variance lambda over n. That's handy when you're estimating a rate from lots of counts.",
  "And it isn't just the mean. The total of n observations is n times the mean, so it's approximately normal too, with mean n mu and variance n sigma squared. So if a question asks about a total, you can use either form. Just don't mix them up halfway through.",
  "So how big does n need to be? The bigger the sample, the better the approximation. And here's something reassuring: the spread of the sample mean shrinks as n grows, because sigma squared over n gets smaller. That's why big samples give more reliable estimates. If the population is very skewed, you need a bigger n before the bell shape appears."
 ],
 "examples": [
  {
   "q": "A population has mean $50$ and standard deviation $12$. Find the probability that the mean of a random sample of $36$ is more than $53$.",
   "steps": [
    "\\bar X \\approx N\\left(50, \\tfrac{144}{36}\\right) = N(50, 4)",
    "z = \\dfrac{53 - 50}{2} = 1.5",
    "P(\\bar X > 53) = 1 - 0.9332 = 0.0668"
   ],
   "a": "0.0668"
  },
  {
   "q": "Faults occur at a rate modelled by $\\text{Po}(4)$ per metre. Estimate the probability that the mean number per metre, over $50$ metres, is less than $3.8$.",
   "steps": [
    "\\bar X \\approx N\\left(4, \\tfrac{4}{50}\\right)",
    "z = \\dfrac{3.8 - 4}{\\sqrt{0.08}} = -0.707",
    "P = 0.240"
   ],
   "a": "0.240"
  },
  {
   "q": "Why does the central limit theorem need a large sample?",
   "steps": [
    "\\text{The sample mean is only approximately normal}",
    "\\text{The approximation improves as } n \\text{ grows, whatever the population's shape}"
   ],
   "a": "\\text{for a good approximation}"
  },
  {
   "q": "$X \\sim \\text{Geo}(0.25)$. A random sample of $40$ observations of $X$ is taken. Estimate the probability that the sample mean is more than $4.5$.",
   "steps": [
    "\\mu = \\tfrac{1}{0.25} = 4,\\quad \\sigma^2 = \\dfrac{0.75}{0.25^2} = 12",
    "\\bar X \\approx N\\left(4, \\tfrac{12}{40}\\right) = N(4, 0.3)",
    "P(\\bar X > 4.5) = P\\left(Z > \\dfrac{0.5}{\\sqrt{0.3}}\\right) = P(Z > 0.913) = 0.181"
   ],
   "a": "0.181",
   "say": [
    "First the population: a geometric with p a quarter has mean one over p, which is four, and variance nought point seven five over a sixteenth, which is twelve.",
    "By the central limit theorem, the sample mean is approximately normal with mean four and variance twelve over forty, which is nought point three.",
    "Standardise: nought point five over the square root of nought point three is nought point nine one three, and the probability above that is nought point one eight one."
   ]
  }
 ]
});
