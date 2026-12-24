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
  "2": [
   "scatter",
   {
    "r": -0.85,
    "line": true,
    "seed": 4
   }
  ]
 },
 "hook": "So today, we're going to measure how close a set of points comes to a straight line, and then test whether a correlation is real or just chance. And by the end, you'll be able to straighten out curved data with logs, and carry out a full hypothesis test on a correlation coefficient. The idea goes back to Victorian England. Francis Galton compared the heights of parents and their grown-up children, and in the 1890s Karl Pearson turned his ideas into the number we still use today: the product moment correlation coefficient.",
 "ideas": [
  "So what if the data curve upwards, like something that keeps doubling? Have a look at the graph. If y equals a times b to the power x, take logs of both sides. You get log y equals log a, plus x times log b. That's a straight line! So we plot log y against x: the intercept is log a and the gradient is log b.",
  "And there's a second kind of curve. If y equals a times x to the power n, logs give log y equals log a, plus n log x. This time, both variables get logged. So we plot log y against log x, and the gradient is n itself.",
  "Now the number that measures straightness. The product moment correlation coefficient, r, is always between minus one and one. Close to one means strong positive linear correlation. Close to minus one means strong negative. And close to zero means no linear correlation at all.",
  "So what does r equals one actually mean? Every single point lies exactly on a straight line with a positive gradient. And r equals minus one means they all lie on a line with a negative gradient. You won't need the formula for r: your calculator works it out from the data.",
  "But is the correlation real, or just luck in this sample? That's a hypothesis test, and here's the key: the hypotheses are about rho, the correlation in the whole population. H nought says rho equals zero. H one says rho is greater than zero, less than zero, or not zero. Then compare r with the critical value from the table for your sample size.",
  "Sometimes you're given a p-value instead of a critical value. That's even easier. If the p-value is less than the significance level, reject H nought. If it's bigger, you don't have enough evidence.",
  "And finish in context, every time. Something like, there is evidence of positive correlation between temperature and ice cream sales. But remember the twist: r only measures straight-line correlation. A perfect U-shaped curve can have r close to zero."
 ],
 "examples": [
  {
   "q": "A sample of $12$ pairs has $r = 0.68$. Test at the $5\\%$ level for positive correlation, given that the critical value is $0.4973$.",
   "steps": [
    "H_0: \\rho = 0,\\quad H_1: \\rho > 0",
    "0.68 > 0.4973",
    "\\text{Reject } H_0: \\text{ there is evidence of positive correlation}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "We're testing for positive correlation, so H nought is rho equals zero, and H one is rho greater than zero.",
    "Our r, nought point six eight, is bigger than the critical value, nought point four nine seven three.",
    "So we reject H nought. There's evidence of positive correlation."
   ]
  },
  {
   "q": "Data are modelled by $y = ab^x$. The regression line of $\\log y$ on $x$ is $\\log y = 0.3 + 0.2x$. Find $a$ and $b$.",
   "steps": [
    "\\log y = \\log a + x\\log b",
    "\\log a = 0.3 \\Rightarrow a = 10^{0.3} = 2.00",
    "\\log b = 0.2 \\Rightarrow b = 10^{0.2} = 1.58"
   ],
   "a": "a = 2.00,\\ b = 1.58",
   "say": [
    "Take logs: log y equals log a, plus x log b.",
    "Match the intercept: log a is nought point three, so a is ten to the power nought point three, about two.",
    "Match the gradient: log b is nought point two, so b is ten to the power nought point two, about one point five eight."
   ]
  },
  {
   "q": "A scatter graph shows points lying on a clear U-shaped curve, and $r = 0.05$. What does this tell you?",
   "steps": [
    "r \\text{ measures linear correlation only}",
    "\\text{There is a strong relationship, but it is not linear}"
   ],
   "a": "\\text{strong but not linear}",
   "say": [
    "Remember, r only measures how close the points are to a straight line.",
    "So a value near zero here doesn't mean no relationship. There's a strong one, it just isn't linear."
   ]
  },
  {
   "q": "Data are modelled by $y = ax^n$. The regression line of $\\log y$ on $\\log x$ is $\\log y = 0.5 + 1.5\\log x$. Find $a$ and $n$.",
   "steps": [
    "\\log y = \\log a + n\\log x",
    "n = 1.5",
    "\\log a = 0.5 \\Rightarrow a = 10^{0.5} = 3.16"
   ],
   "a": "a = 3.16,\\ n = 1.5",
   "say": [
    "Take logs of the model: log y equals log a, plus n log x.",
    "Match the gradients: n is one point five.",
    "Match the intercepts: log a is nought point five, so a is ten to the power nought point five, about three point one six."
   ]
  },
  {
   "q": "For $20$ pairs of data, $r = -0.42$. Test at the $5\\%$ level whether there is negative correlation, given that the p-value is $0.033$.",
   "steps": [
    "H_0: \\rho = 0,\\quad H_1: \\rho < 0",
    "\\text{p-value} = 0.033 < 0.05",
    "\\text{Reject } H_0: \\text{ there is evidence of negative correlation}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "H nought is rho equals zero, and H one is rho less than zero.",
    "The p-value, nought point nought three three, is less than nought point nought five.",
    "So we reject H nought. There's evidence of negative correlation in the population."
   ]
  }
 ]
});
