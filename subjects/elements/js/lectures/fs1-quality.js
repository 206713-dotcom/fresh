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
 "hook": "Every test can make mistakes. It can reject a true hypothesis, or fail to reject a false one. This lecture measures both kinds of error and the power of a test to detect a real change.",
 "ideas": [
  "A Type One error is rejecting the null hypothesis when it is actually true. Its probability is the actual significance level, also called the size of the test.",
  "A Type Two error is failing to reject the null hypothesis when it is actually false. Its probability depends on what the true value of the parameter is.",
  "The power of a test is one minus the probability of a Type Two error: the probability of correctly rejecting a false null hypothesis.",
  "Power changes with the true value of the parameter. The power function shows how quickly a test gets better at spotting a change as the change gets bigger."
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
  }
 ]
});
