/* Elements lecture: Regression, correlation and hypothesis testing (Pearson Edexcel 9MA0, Statistics Year 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-corr",
 "viz": [
  "scatter",
  {
   "r": 0.9,
   "line": true,
   "mean": true,
   "xl": "x",
   "yl": "y",
   "seed": 21
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "0.301+0.176x"
    ],
    "x": [
     0,
     4
    ],
    "y": [
     0,
     1.2
    ],
    "sx": 1,
    "sy": 0.25,
    "xl": "x",
    "yl": "log y",
    "pts": [
     [
      0,
      0.301
     ],
     [
      1,
      0.477
     ],
     [
      2,
      0.653
     ],
     [
      3,
      0.829
     ]
    ]
   }
  ],
  "1": [
   "scatter",
   {
    "r": -0.85,
    "line": true,
    "seed": 4
   }
  ]
 },
 "hook": "In Year 2, correlation becomes something you can test. The product moment correlation coefficient measures how linear a relationship is, and a hypothesis test decides whether it could just be chance.",
 "ideas": [
  "If y equals a times b to the x, then log y equals log a plus x log b. A straight line of log y against x confirms the model, and its intercept and gradient give log a and log b.",
  "The product moment correlation coefficient, r, is always between minus one and one. Close to one means strong positive linear correlation, close to minus one strong negative, and near zero little linear correlation.",
  "To test for correlation, the null hypothesis is that the population coefficient rho is zero. Compare r with the critical value for your sample size and significance level from the tables.",
  "Write the conclusion in context, and without certainty: there is evidence of positive correlation between the two named quantities."
 ],
 "examples": [
  {
   "q": "A sample of $12$ pairs has $r = 0.68$. Test at the $5\\%$ level for positive correlation, given that the critical value is $0.4973$.",
   "steps": [
    "H_0: \\rho = 0,\\quad H_1: \\rho > 0",
    "0.68 > 0.4973",
    "\\text{Reject } H_0: \\text{ there is evidence of positive correlation}"
   ],
   "a": "\\text{reject } H_0"
  },
  {
   "q": "Data are modelled by $y = ab^x$. The regression line of $\\log y$ on $x$ is $\\log y = 0.3 + 0.2x$. Find $a$ and $b$.",
   "steps": [
    "\\log y = \\log a + x\\log b",
    "\\log a = 0.3 \\Rightarrow a = 10^{0.3} = 2.00",
    "\\log b = 0.2 \\Rightarrow b = 10^{0.2} = 1.58"
   ],
   "a": "a = 2.00,\\ b = 1.58"
  },
  {
   "q": "A scatter graph shows points lying on a clear U-shaped curve, and $r = 0.05$. What does this tell you?",
   "steps": [
    "r \\text{ measures linear correlation only}",
    "\\text{There is a strong relationship, but it is not linear}"
   ],
   "a": "\\text{strong but not linear}"
  }
 ]
});
