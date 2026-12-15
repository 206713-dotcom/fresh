/* Elements lecture: Quality of tests (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-quality",
 "viz": [
  "normal",
  {
   "m": 0,
   "s": 1,
   "a": 1.645,
   "ml": "",
   "sl": "σ"
  }
 ],
 "iv": {
  "1": [
   "normal",
   {
    "m": 0,
    "s": 1,
    "b": 0.6,
    "ml": "μ₁",
    "sl": "σ"
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "1-e^(-x)*(1+x+x^2/2+x^3/6+x^4/24+x^5/120)"
    ],
    "x": [
     0,
     12
    ],
    "y": [
     0,
     1.1
    ],
    "sx": 2,
    "sy": 0.25,
    "xl": "λ",
    "yl": "power"
   }
  ]
 },
 "hook": "So today, we're going to ask how good a hypothesis test actually is. Every test can get it wrong in two ways. It can reject a claim that was true, or it can miss a change that really happened. Think of a smoke alarm. It can go off when you're just making toast, or stay silent during a real fire. And by the end, you'll be able to work out the chance of each mistake, and the power of a test to spot a real change.",
 "ideas": [
  "So what's a Type One error? It's rejecting the null hypothesis when it's actually true: the alarm going off for toast. Its probability is called the size of the test. For a continuous test statistic, like a normal mean, the size is just the significance level. For a discrete one, like a Poisson count, it's the actual significance level, the probability of the critical region.",
  "A Type Two error is the other mistake. It's failing to reject the null hypothesis when it's actually false: the alarm staying quiet in a real fire. And here's the surprising part. You can't find its probability from the null hypothesis at all. It depends on what the true value of the parameter really is. So the question has to tell you a true value to work with.",
  "The power of a test is one minus the probability of a Type Two error. Put simply, it's the chance of correctly rejecting a null hypothesis that's false. So you calculate the probability of landing in the critical region, using the true value of the parameter, not the null one. High power is good: it means the test notices real changes.",
  "So how does power change? Have a look at the curve. When the true value is close to the null value, the power is low, because the change is hard to spot. As the true value moves further away, the power climbs towards one. That curve is the power function. You might be asked to plot a few points of it, or read it to say when a test does well.",
  "How do you choose between two tests? If they have the same size, pick the one with more power, because it's better at spotting real changes. That feels pretty reasonable. And there are two ways to boost power. Take a bigger sample. Or accept that tiny changes are always hard to detect, while big changes are easy."
 ],
 "examples": [
  {
   "q": "A test of $H_0: \\lambda = 2$ uses the critical region $X \\ge 6$, where $X \\sim \\text{Po}(\\lambda)$. Find the size of the test.",
   "steps": [
    "\\text{size} = P(X \\ge 6 \\mid \\lambda = 2)",
    "= 1 - 0.9834 = 0.0166"
   ],
   "a": "0.0166"
  },
  {
   "q": "For the same test, find the probability of a Type II error if in fact $\\lambda = 5$.",
   "steps": [
    "P(\\text{Type II}) = P(X \\le 5 \\mid \\lambda = 5)",
    "= 0.6160"
   ],
   "a": "0.6160"
  },
  {
   "q": "Hence find the power of the test when $\\lambda = 5$.",
   "steps": [
    "\\text{power} = 1 - 0.6160",
    "= 0.3840"
   ],
   "a": "0.3840"
  },
  {
   "q": "A sample of $16$ is taken from a normal population with standard deviation $4$, so $\\operatorname{Var}(\\bar X) = 1$. A test of $H_0: \\mu = 50$ against $H_1: \\mu > 50$ at the $5\\%$ level rejects $H_0$ when $\\bar x > 51.645$. Find the power of the test when $\\mu = 53$.",
   "steps": [
    "\\text{power} = P(\\bar X > 51.645 \\mid \\mu = 53)",
    "= P\\left(Z > \\dfrac{51.645 - 53}{1}\\right) = P(Z > -1.355)",
    "= 0.912"
   ],
   "a": "0.912",
   "say": [
    "Power is the chance of landing in the critical region when the true mean is fifty three.",
    "Standardise with the true mean: fifty one point six four five minus fifty three, over one, is minus one point three five five.",
    "The probability above minus one point three five five is nought point nine one two, so the test spots a change this big most of the time."
   ]
  }
 ]
});
