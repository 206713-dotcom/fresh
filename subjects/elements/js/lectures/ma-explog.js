/* Elements lecture: Exponentials and logarithms (Pearson Edexcel 9MA0, Pure Year 1 · Ch 14). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-explog",
 "viz": [
  "plot",
  {
   "f": [
    "e^x",
    "ln(x)",
    "x"
   ],
   "x": [
    -3,
    5
   ],
   "y": [
    -3,
    5
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a",
    "rgba(245,245,247,.45)"
   ]
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "e^x"
    ],
    "x": [
     -2,
     2
    ],
    "y": [
     -1,
     7
    ],
    "sx": 1,
    "sy": 1,
    "tan": 0
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "0.3+0.3x"
    ],
    "x": [
     0,
     4
    ],
    "y": [
     0,
     1.6
    ],
    "sx": 1,
    "sy": 0.5,
    "xl": "x",
    "yl": "log y",
    "pts": [
     [
      0,
      0.3
     ],
     [
      1,
      0.6
     ],
     [
      2,
      0.9
     ],
     [
      3,
      1.2
     ]
    ]
   }
  ]
 },
 "hook": "Exponentials describe growth that feeds on itself, from bacteria to interest to radioactive decay. Logarithms are their inverses, the tool for solving equations where the unknown is a power.",
 "ideas": [
  "A logarithm answers the question: what power? Log base a of x equals n means a to the n equals x. The natural log, l n, uses the special base e.",
  "The log laws mirror the index laws. The log of a product is the sum of the logs, the log of a quotient is the difference, and the log of a power brings the power down in front.",
  "The function e to the k x has gradient k times itself. That is the defining property of exponential growth: the rate of change is proportional to the current amount.",
  "To solve an equation like three to the x equals twenty, take logs of both sides. The power comes down, and x equals l n twenty over l n three.",
  "If y equals a times b to the x, taking logs gives log y equals log a plus x log b. So plotting log y against x gives a straight line, with gradient log b and intercept log a."
 ],
 "examples": [
  {
   "q": "Solve $3^x = 20$, giving your answer to 3 s.f.",
   "steps": [
    "x\\ln 3 = \\ln 20",
    "x = \\dfrac{\\ln 20}{\\ln 3} = 2.73"
   ],
   "a": "2.73"
  },
  {
   "q": "Solve $\\log_2 x + \\log_2(x - 2) = 3$.",
   "steps": [
    "\\log_2 x(x - 2) = 3",
    "x(x - 2) = 8 \\Rightarrow x^2 - 2x - 8 = 0",
    "(x - 4)(x + 2) = 0 \\text{, and } x > 2 \\text{, so } x = 4"
   ],
   "a": "x = 4"
  },
  {
   "q": "A population is modelled by $P = 200e^{0.3t}$. Find the rate of growth when $t = 5$.",
   "steps": [
    "\\dfrac{dP}{dt} = 0.3 \\times 200e^{0.3t} = 60e^{0.3t}",
    "t = 5: \\ 60e^{1.5} = 269"
   ],
   "a": "269 \\text{ per unit time}"
  }
 ]
});
