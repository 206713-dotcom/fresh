/* Elements lecture: Inequalities (Pearson Edexcel 9FM0, Further Pure 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-ineq",
 "viz": [
  "plot",
  {
   "f": [
    "x/(x-2)",
    "3"
   ],
   "x": [
    -2,
    6
   ],
   "y": [
    -4,
    8
   ],
   "sx": 1,
   "sy": 2,
   "vl": [
    2,
    3
   ],
   "pts": [
    [
     3,
     3,
     "x = 3"
    ]
   ]
  }
 ],
 "iv": {
  "3": [
   "plot",
   {
    "f": [
     "abs(x-3)",
     "2x"
    ],
    "x": [
     -2,
     5
    ],
    "y": [
     -3,
     7
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      1,
      2,
      "x = 1"
     ]
    ]
   }
  ]
 },
 "hook": "Inequalities with fractions hide a trap: you cannot multiply both sides by something whose sign you do not know. This lecture shows two safe methods, and how to handle the modulus.",
 "ideas": [
  "If you multiply both sides by an expression that might be negative, the inequality might need to turn round, and you cannot tell. Multiplying by its square is always safe, because a square is never negative.",
  "Alternatively, bring everything to one side, combine into a single fraction, and decide where it is positive or negative with a sign table.",
  "The critical values are where the numerator is zero, where the fraction is zero, and where the denominator is zero, where it is undefined. The sign can only change at these points.",
  "For a modulus inequality, sketch both sides on the same axes, find where the graphs cross by solving the equation, and read off where one graph is above the other."
 ],
 "examples": [
  {
   "q": "Solve $\\dfrac{x}{x - 2} > 3$.",
   "steps": [
    "\\dfrac{x}{x - 2} - 3 > 0 \\Rightarrow \\dfrac{-2x + 6}{x - 2} > 0",
    "\\text{Critical values } x = 2 \\text{ and } x = 3",
    "\\text{A sign table shows it is positive for } 2 < x < 3"
   ],
   "a": "2 < x < 3"
  },
  {
   "q": "Solve $\\dfrac{1}{x + 1} \\le 2$.",
   "steps": [
    "\\dfrac{1 - 2(x + 1)}{x + 1} \\le 0 \\Rightarrow \\dfrac{-2x - 1}{x + 1} \\le 0",
    "\\text{Critical values } x = -1 \\text{ and } x = -\\tfrac12",
    "x < -1 \\text{ or } x \\ge -\\tfrac12"
   ],
   "a": "x < -1 \\text{ or } x \\ge -\\tfrac12"
  },
  {
   "q": "Solve $|x - 3| > 2x$.",
   "steps": [
    "x \\ge 3: \\ x - 3 > 2x \\Rightarrow x < -3 \\text{, impossible}",
    "x < 3: \\ 3 - x > 2x \\Rightarrow x < 1",
    "x < 1"
   ],
   "a": "x < 1"
  }
 ]
});
