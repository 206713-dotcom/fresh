/* Elements lecture: Algebraic methods (Pearson Edexcel 9MA0, Pure Year 1 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-poly",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-3x^2-4x+12"
   ],
   "x": [
    -3,
    4
   ],
   "y": [
    -8,
    16
   ],
   "sx": 1,
   "sy": 4,
   "pts": [
    [
     -2,
     0,
     "−2"
    ],
    [
     2,
     0,
     "2"
    ],
    [
     3,
     0,
     "3"
    ]
   ]
  }
 ],
 "hook": "Polynomials can be divided just like numbers, and one quick test, the factor theorem, finds their factors. This lecture also starts the language of proof: how mathematicians show something is always true.",
 "ideas": [
  "Algebraic fractions simplify the same way as number fractions. Factorise the top and the bottom fully, then cancel factors that appear in both.",
  "Long division works for polynomials. And the factor theorem gives a shortcut: x minus a is a factor exactly when f of a equals zero.",
  "To factorise a cubic, try small factors of the constant term as values of x. When one gives zero, you have a factor; divide by it, and factorise the quadratic that is left.",
  "Proof by deduction starts from facts you know and reasons to the result. Proof by exhaustion checks every possible case. And a single counter-example is enough to disprove a claim.",
  "A proof ends by stating clearly what has been shown, in words, for every case it covers."
 ],
 "examples": [
  {
   "q": "Show that $(x - 2)$ is a factor of $f(x) = x^3 - 3x^2 - 4x + 12$, and factorise $f(x)$ fully.",
   "steps": [
    "f(2) = 8 - 12 - 8 + 12 = 0 \\text{, so } (x - 2) \\text{ is a factor}",
    "f(x) = (x - 2)(x^2 - x - 6)",
    "= (x - 2)(x - 3)(x + 2)"
   ],
   "a": "(x - 2)(x - 3)(x + 2)"
  },
  {
   "q": "Prove that the sum of any two consecutive odd numbers is a multiple of $4$.",
   "steps": [
    "\\text{Let the numbers be } 2n + 1 \\text{ and } 2n + 3",
    "(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)",
    "4(n + 1) \\text{ is a multiple of } 4 \\text{ for every integer } n"
   ],
   "a": "4(n + 1)"
  },
  {
   "q": "Disprove the statement: \"$2^n + 1$ is prime for every positive integer $n$.\"",
   "steps": [
    "n = 3: \\ 2^3 + 1 = 9",
    "9 = 3 \\times 3 \\text{ is not prime}",
    "\\text{One counter-example disproves the statement}"
   ],
   "a": "n = 3 \\text{ gives } 9"
  }
 ]
});
