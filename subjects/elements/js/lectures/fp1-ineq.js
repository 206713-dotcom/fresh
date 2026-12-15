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
 "hook": "So today, we're going to solve inequalities with fractions and modulus signs, without falling into the classic trap. And by the end, you'll be able to solve something like x over x minus two is greater than three, and be sure your answer is complete. Here's the trap. If you multiply both sides by x minus two, you're assuming it's positive. But if x is less than two, it's negative, and the inequality should have turned round. So we need methods that never have to guess.",
 "ideas": [
  "So what can we safely multiply by? A square is never negative, so multiplying by one never turns the inequality round. For x over x minus two greater than three, multiply both sides by x minus two, all squared. Then bring everything to one side and factorise. Don't cancel a factor like x minus two by dividing; collect it on one side instead. You'll find a common factor of x minus two, which makes the cubic easy.",
  "There's another method, and many people prefer it. Bring everything to one side, so the inequality compares with zero. Combine it into a single fraction. Then work out where that fraction is positive and where it's negative, with a sign table. It keeps the algebra simple, and you never have to multiply by anything.",
  "So where can the sign of a fraction change? Only at its critical values. Those are where the numerator is zero, so the fraction is zero, and where the denominator is zero, so the fraction is undefined. Mark them on a number line, and test one value in each region. Then decide carefully about the end points. A zero of the numerator is included for greater than or equal to, but a zero of the denominator never is.",
  "Now modulus inequalities. The quickest way is often a sketch. Draw both sides on the same axes, remembering that a modulus graph bounces off the x axis in a V shape. Find where the graphs cross by solving the equation, taking each part of the modulus separately. Then read off where one graph is above the other. Always check that your crossing points really are on both graphs."
 ],
 "trap": "A value that makes the denominator zero is never part of the solution, even with a greater than or equal to sign.",
 "examples": [
  {
   "q": "Solve $\\dfrac{2}{x - 1} \\ge \\dfrac{x}{x + 2}$.",
   "steps": [
    "\\dfrac{2}{x - 1} - \\dfrac{x}{x + 2} \\ge 0 \\Rightarrow \\dfrac{-x^2 + 3x + 4}{(x - 1)(x + 2)} \\ge 0",
    "\\dfrac{(x - 4)(x + 1)}{(x - 1)(x + 2)} \\le 0",
    "\\text{Critical values } -2,\\ -1,\\ 1,\\ 4",
    "\\text{Negative for } -2 < x < -1 \\text{ and } 1 < x < 4",
    "-2 < x \\le -1 \\text{ or } 1 < x \\le 4"
   ],
   "a": "-2 < x \\le -1 \\text{ or } 1 < x \\le 4",
   "say": [
    "Bring everything to one side and combine into one fraction.",
    "Multiply the top by minus one, which turns the inequality round, and factorise.",
    "The critical values are minus two, minus one, one and four.",
    "Test a value in each region: the fraction is negative between minus two and minus one, and between one and four.",
    "Include minus one and four, where the top is zero, but never minus two or one, where the bottom is zero."
   ]
  },
  {
   "q": "Solve $x^2 - 1 > 2(x + 1)$.",
   "steps": [
    "x^2 - 1 - 2(x + 1) > 0",
    "(x + 1)(x - 1) - 2(x + 1) = (x + 1)(x - 3) > 0",
    "x < -1 \\text{ or } x > 3"
   ],
   "a": "x < -1 \\text{ or } x > 3",
   "say": [
    "Don't divide by x plus one: bring everything to one side.",
    "Take out the common factor, x plus one.",
    "A positive quadratic is above zero outside its roots: x less than minus one, or x more than three."
   ]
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
  },
  {
   "q": "Solve $\\dfrac{x}{x - 2} > 3$.",
   "steps": [
    "\\dfrac{x}{x - 2} - 3 > 0 \\Rightarrow \\dfrac{-2x + 6}{x - 2} > 0",
    "\\text{Critical values } x = 2 \\text{ and } x = 3",
    "\\text{A sign table shows it is positive for } 2 < x < 3"
   ],
   "a": "2 < x < 3"
  }
 ]
});
