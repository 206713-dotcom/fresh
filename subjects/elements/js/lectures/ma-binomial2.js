/* Elements lecture: Binomial expansion (Pearson Edexcel 9MA0, Pure Year 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-binomial2",
 "viz": [
  "plot",
  {
   "f": [
    "(1+x)^0.5",
    "1+0.5x-0.125x^2"
   ],
   "x": [
    -1,
    3
   ],
   "y": [
    -0.5,
    2.5
   ],
   "sx": 1,
   "sy": 0.5,
   "vl": [
    1
   ]
  }
 ],
 "hook": "So today, we're going to expand brackets raised to powers that aren't whole numbers, like a half, or minus one. And by the end, you'll be able to estimate the square root of one point nought two to five decimal places, by hand. Have a look at these two curves. One is root of one plus x, the other is just one plus a half x minus an eighth x squared. Near zero they're almost the same curve. But past x equals one, they split apart completely. So let's find out why.",
 "ideas": [
  "So how do you expand one plus x to a power like a half? Well, you use the same pattern as before: one, plus n x, plus n times n minus one over two factorial x squared, and so on. But here's the surprising part. When n isn't a positive whole number, the terms never stop, so you get an infinite series. And it only works when x is between minus one and one. Have a look at the board: the line at x equals one is where the approximation gives up.",
  "What if the bracket starts with a number that isn't one, like a plus b x? Then take a out first, so it becomes a to the n, times one plus b over a x, all to the n. And here's the trap: it's a to the power n outside, not just a. Then the expansion is valid when b over a times x is between minus one and one, so when the modulus of x is less than the modulus of a over b.",
  "The root of one plus x is one plus x to the half. Put n equals a half into the pattern, and you get one plus a half x minus an eighth x squared. For small x, those three terms are a great approximation. So to estimate a root, choose x so the bracket matches, and make sure that x is small and inside the range of validity.",
  "Some fractions are too complicated to expand directly. So what do you do? Split them into partial fractions first. Then each piece is a simple bracket to a power of minus one, which you can expand. Add the expansions together. And the whole thing is valid only where every piece is valid, so take the narrower range."
 ],
 "examples": [
  {
   "q": "Expand $(1 + 2x)^{-1}$ up to the term in $x^3$, and state when it is valid.",
   "steps": [
    "(1 + 2x)^{-1} = 1 + (-1)(2x) + \\dfrac{(-1)(-2)}{2!}(2x)^2 + \\dfrac{(-1)(-2)(-3)}{3!}(2x)^3",
    "= 1 - 2x + 4x^2 - 8x^3",
    "\\text{valid for } |2x| < 1 \\text{, so } |x| < \\tfrac12"
   ],
   "a": "1 - 2x + 4x^2 - 8x^3,\\ |x| < \\tfrac12",
   "say": [
    "Use the pattern with n equals minus one and two x in place of x.",
    "Simplify each term: one, minus two x, plus four x squared, minus eight x cubed.",
    "It's valid when the modulus of two x is less than one, so the modulus of x is less than a half."
   ]
  },
  {
   "q": "Expand $\\sqrt{4 - x}$ up to the term in $x^2$.",
   "steps": [
    "\\sqrt{4 - x} = 2\\left(1 - \\tfrac x4\\right)^{\\frac12}",
    "= 2\\left[1 - \\tfrac x8 - \\tfrac{x^2}{128}\\right]",
    "= 2 - \\tfrac x4 - \\tfrac{x^2}{64}"
   ],
   "a": "2 - \\tfrac x4 - \\tfrac{x^2}{64}",
   "say": [
    "Take out four, which becomes four to the half, so two, times one minus x over four, to the half.",
    "Expand the bracket with n equals a half and minus x over four.",
    "Multiply through by two: two minus x over four minus x squared over sixty-four."
   ]
  },
  {
   "q": "Use the expansion of $(1 + x)^{\\frac12}$ to estimate $\\sqrt{1.02}$.",
   "steps": [
    "\\sqrt{1 + x} \\approx 1 + \\tfrac12x - \\tfrac18x^2",
    "x = 0.02: \\ 1 + 0.01 - 0.00005",
    "= 1.00995"
   ],
   "a": "1.00995",
   "say": [
    "Use the first three terms of root of one plus x.",
    "Put x equals nought point nought two: one plus nought point nought one minus nought point nought nought nought nought five.",
    "So root one point nought two is about one point nought nought nine nine five."
   ]
  },
  {
   "q": "Express $\\dfrac{4 - 5x}{(1 + x)(2 - x)}$ in partial fractions, and hence expand it up to the term in $x^2$. State when the expansion is valid.",
   "steps": [
    "4 - 5x \\equiv A(2 - x) + B(1 + x): \\ A = 3,\\ B = -2",
    "3(1 + x)^{-1} = 3 - 3x + 3x^2 + \\cdots",
    "-2(2 - x)^{-1} = -\\left(1 - \\tfrac x2\\right)^{-1} = -1 - \\tfrac12x - \\tfrac14x^2 - \\cdots",
    "\\text{Total: } 2 - \\tfrac72x + \\tfrac{11}{4}x^2, \\text{ valid for } |x| < 1"
   ],
   "a": "2 - \\tfrac72x + \\tfrac{11}{4}x^2,\\ |x| < 1",
   "say": [
    "Split it first: x equals minus one gives A equals three, and x equals two gives B equals minus two.",
    "Expand three times one plus x to the minus one: three minus three x plus three x squared.",
    "For minus two over two minus x, take out the two: it becomes minus one times one minus x over two, to the minus one.",
    "Add them up. The first part needs the modulus of x less than one, the second less than two, so the whole thing is valid for the modulus of x less than one."
   ]
  },
  {
   "q": "Find the first three terms of $(8 + 3x)^{\\frac13}$ and state the range of validity.",
   "steps": [
    "(8 + 3x)^{\\frac13} = 2\\left(1 + \\tfrac38x\\right)^{\\frac13}",
    "= 2\\left[1 + \\tfrac13 \\cdot \\tfrac38x + \\dfrac{\\frac13\\left(-\\frac23\\right)}{2}\\left(\\tfrac38x\\right)^2\\right]",
    "= 2\\left[1 + \\tfrac18x - \\tfrac{1}{64}x^2\\right] = 2 + \\tfrac14x - \\tfrac{1}{32}x^2",
    "\\text{valid for } \\left|\\tfrac38x\\right| < 1 \\Rightarrow |x| < \\tfrac83"
   ],
   "a": "2 + \\tfrac14x - \\tfrac{1}{32}x^2,\\ |x| < \\tfrac83",
   "say": [
    "Take out eight, which becomes eight to the third, so two.",
    "Expand with n equals a third and three eighths x in place of x.",
    "Simplify inside, then multiply by two: two plus a quarter x minus one thirty-second x squared.",
    "It's valid when the modulus of three eighths x is less than one, so the modulus of x is less than eight thirds."
   ]
  }
 ]
});
