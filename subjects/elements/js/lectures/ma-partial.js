/* Elements lecture: Algebraic methods (Pearson Edexcel 9MA0, Pure Year 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-partial",
 "viz": [
  "plot",
  {
   "f": [
    "(5x+1)/((x-1)*(x+2))",
    "2/(x-1)",
    "3/(x+2)"
   ],
   "x": [
    -5,
    5
   ],
   "y": [
    -6,
    6
   ],
   "sx": 1,
   "sy": 2,
   "vl": [
    1,
    -2
   ]
  }
 ],
 "hook": "Year 2 algebra adds two powerful tools. Proof by contradiction shows something must be true because the opposite is impossible, and partial fractions split a complicated fraction into simple pieces you can integrate or expand.",
 "ideas": [
  "To prove by contradiction, assume the statement is false. Follow the logic until it produces something impossible, such as a number that is both odd and even. The assumption must have been wrong, so the statement is true.",
  "Two classic proofs are worth knowing well. Root two is irrational, because assuming it is a fraction in lowest terms forces both top and bottom to be even. And there are infinitely many primes, because any finite list leaves out a prime factor of their product plus one.",
  "Partial fractions reverse adding fractions. Write the fraction as A over the first factor plus B over the second, multiply through by the denominator, and substitute values of x that make each bracket zero.",
  "A repeated factor, x minus a all squared, needs two fractions: A over x minus a, and B over x minus a squared. Compare coefficients if substitution does not give every constant.",
  "If the top has a degree at least as big as the bottom, the fraction is improper. Divide first, then split what is left into partial fractions."
 ],
 "examples": [
  {
   "q": "Prove by contradiction that there is no largest even number.",
   "steps": [
    "\\text{Assume there is a largest even number, } N",
    "N + 2 \\text{ is even and larger than } N",
    "\\text{This contradicts the assumption, so there is no largest even number}"
   ],
   "a": "\\text{no largest even number}"
  },
  {
   "q": "Express $\\dfrac{5x + 1}{(x - 1)(x + 2)}$ in partial fractions.",
   "steps": [
    "5x + 1 \\equiv A(x + 2) + B(x - 1)",
    "x = 1: \\ 6 = 3A \\Rightarrow A = 2",
    "x = -2: \\ -9 = -3B \\Rightarrow B = 3",
    "\\dfrac{2}{x - 1} + \\dfrac{3}{x + 2}"
   ],
   "a": "\\dfrac{2}{x - 1} + \\dfrac{3}{x + 2}"
  },
  {
   "q": "Express $\\dfrac{x + 5}{(x - 1)^2(x + 1)}$ in partial fractions.",
   "steps": [
    "x + 5 \\equiv A(x - 1)(x + 1) + B(x + 1) + C(x - 1)^2",
    "x = 1: \\ B = 3;\\quad x = -1: \\ C = 1",
    "x^2 \\text{ terms: } 0 = A + C \\Rightarrow A = -1",
    "-\\dfrac{1}{x - 1} + \\dfrac{3}{(x - 1)^2} + \\dfrac{1}{x + 1}"
   ],
   "a": "-\\dfrac{1}{x - 1} + \\dfrac{3}{(x - 1)^2} + \\dfrac{1}{x + 1}"
  }
 ]
});
