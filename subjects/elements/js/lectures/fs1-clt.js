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
 "hook": "The central limit theorem is one of the most surprising results in statistics. Whatever the shape of the population, the mean of a large sample is approximately normally distributed.",
 "ideas": [
  "Take a large sample from any distribution with mean mu and variance sigma squared. The sample mean is approximately normal, with mean mu and variance sigma squared over n.",
  "For a Poisson population with mean lambda, the variance is also lambda, so the sample mean is approximately normal with mean lambda and variance lambda over n.",
  "The bigger the sample, the better the approximation, and the narrower the spread of the sample mean. That is why large samples give more reliable estimates."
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
  }
 ]
});
