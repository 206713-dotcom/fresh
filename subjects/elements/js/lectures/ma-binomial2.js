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
 "hook": "The binomial expansion also works for negative and fractional powers. The difference is that it never stops: it becomes an infinite series, valid only for small enough x, and a superb tool for approximation.",
 "ideas": [
  "For any power n, one plus x to the n expands as one plus n x plus n times n minus one over two factorial x squared, and so on. For negative or fractional n, it goes on for ever and is valid only when the size of x is less than one.",
  "For a plus b x to the n, take out a to the n first, leaving one plus b over a times x, to the n. That bracket is valid when the size of b x over a is less than one.",
  "The square root of one plus x is approximately one plus a half x minus an eighth x squared. Substitute a small x to approximate roots, and compare with the calculator to see how good it is.",
  "For a fraction such as one over one plus x times one minus two x, split it into partial fractions first, then expand each part and add."
 ],
 "examples": [
  {
   "q": "Expand $(1 + 2x)^{-1}$ up to the term in $x^3$, and state when it is valid.",
   "steps": [
    "(1 + 2x)^{-1} = 1 + (-1)(2x) + \\dfrac{(-1)(-2)}{2!}(2x)^2 + \\dfrac{(-1)(-2)(-3)}{3!}(2x)^3",
    "= 1 - 2x + 4x^2 - 8x^3",
    "\\text{valid for } |2x| < 1 \\text{, so } |x| < \\tfrac12"
   ],
   "a": "1 - 2x + 4x^2 - 8x^3,\\ |x| < \\tfrac12"
  },
  {
   "q": "Expand $\\sqrt{4 - x}$ up to the term in $x^2$.",
   "steps": [
    "\\sqrt{4 - x} = 2\\left(1 - \\tfrac x4\\right)^{\\frac12}",
    "= 2\\left[1 - \\tfrac x8 - \\tfrac{x^2}{128}\\right]",
    "= 2 - \\tfrac x4 - \\tfrac{x^2}{64}"
   ],
   "a": "2 - \\tfrac x4 - \\tfrac{x^2}{64}"
  },
  {
   "q": "Use the expansion of $(1 + x)^{\\frac12}$ to estimate $\\sqrt{1.02}$.",
   "steps": [
    "\\sqrt{1 + x} \\approx 1 + \\tfrac12x - \\tfrac18x^2",
    "x = 0.02: \\ 1 + 0.01 - 0.00005",
    "= 1.00995"
   ],
   "a": "1.00995"
  }
 ]
});
