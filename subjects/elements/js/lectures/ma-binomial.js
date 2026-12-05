/* Elements lecture: The binomial expansion (Pearson Edexcel 9MA0, Pure Year 1 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-binomial",
 "viz": [
  "bars",
  {
   "v": [
    1,
    6,
    15,
    20,
    15,
    6,
    1
   ],
   "l": [
    0,
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "show": true,
   "yl": "6 choose r"
  }
 ],
 "hook": "Multiplying out a bracket raised to a power by hand is slow. The binomial expansion writes down the answer directly, using the numbers in Pascal’s triangle, and it gives quick approximations as a bonus.",
 "ideas": [
  "n choose r counts the ways to pick r things from n. It equals n factorial over r factorial times n minus r factorial, and these numbers fill Pascal’s triangle, each one the sum of the two above it.",
  "To expand a plus b to the power n, the power of a goes down from n while the power of b goes up from zero, and each term is multiplied by n choose r.",
  "For one particular term, you do not need the whole expansion. The x to the r term in a plus b x, to the power n, is n choose r, times a to the n minus r, times b x to the r.",
  "When x is small, its higher powers are tiny, so the first few terms give a good approximation. One point nought one to the tenth is about one point one nought four five."
 ],
 "examples": [
  {
   "q": "Find the first three terms of $(2 - 3x)^5$ in ascending powers of $x$.",
   "steps": [
    "2^5 = 32",
    "\\binom51 2^4(-3x) = -240x",
    "\\binom52 2^3(-3x)^2 = 10 \\times 8 \\times 9x^2 = 720x^2",
    "32 - 240x + 720x^2"
   ],
   "a": "32 - 240x + 720x^2"
  },
  {
   "q": "Find the coefficient of $x^3$ in the expansion of $(1 + 2x)^8$.",
   "steps": [
    "\\binom83(2x)^3 = 56 \\times 8x^3",
    "= 448x^3"
   ],
   "a": "448"
  },
  {
   "q": "Use the expansion of $(1 + x)^{10}$ to estimate $1.01^{10}$.",
   "steps": [
    "(1 + x)^{10} \\approx 1 + 10x + 45x^2",
    "x = 0.01: \\ 1 + 0.1 + 0.0045",
    "\\approx 1.1045"
   ],
   "a": "1.1045"
  }
 ]
});
