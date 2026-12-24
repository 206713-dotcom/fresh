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
 "hook": "So today, we're going to divide polynomials, crack cubics open, and then write our first proper proofs. And by the end, you'll be able to prove something is true for every whole number, not just the ones you happen to try. Have a look at this cubic. It crosses the axis at minus two, two and three. If you know just one of those, the factor theorem hands you the rest. So let's start there.",
 "ideas": [
  "So how do you simplify an algebraic fraction? Exactly like a number fraction: factorise the top and the bottom, then cancel what's common. But here's the trap. You can only cancel factors, things that multiply everything, never single terms that are added on. So x plus two over x plus five doesn't simplify at all.",
  "Now dividing polynomials. Long division works just like it does with numbers: divide the leading terms, multiply back, subtract, bring down the next term. And here's the shortcut that saves you the division when you're hunting for factors. The factor theorem says x minus a is a factor of f of x exactly when f of a is zero. Why? Because if x minus a divides in exactly, then x equals a makes the whole thing zero.",
  "What if the factor looks like two x minus one, or three x minus two? Same idea. Two x minus one is zero when x is a half, so two x minus one is a factor exactly when f of a half is zero. In general, a x minus b is a factor when f of b over a is zero. So don't only try whole numbers when you're hunting for roots.",
  "So how do you factorise a cubic from scratch? Try small values like one, minus one, two and minus two: the root has to divide the constant term. Once f of something is zero, you have a factor. Divide by it to get a quadratic, then factorise that. Have a look at the board: f of two is zero, and the quadratic left over gives the other two roots.",
  "Now proof. Proof by deduction starts from facts you know and takes logical steps to the result, like writing an even number as two n. Proof by exhaustion splits the problem into a few cases and checks every single one. And to disprove a statement, you only need one counter-example. That feels pretty reasonable: one exception is enough to break an \"always\".",
  "But here's what costs the most marks. Checking a few examples is not a proof, however many you check. Use letters, so it works for every case. And always finish with a sentence that says what you've shown, using the words of the question: so n squared plus n is even for every integer n."
 ],
 "examples": [
  {
   "q": "Show that $(x - 2)$ is a factor of $f(x) = x^3 - 3x^2 - 4x + 12$, and factorise $f(x)$ fully.",
   "steps": [
    "f(2) = 8 - 12 - 8 + 12 = 0 \\text{, so } (x - 2) \\text{ is a factor}",
    "f(x) = (x - 2)(x^2 - x - 6)",
    "= (x - 2)(x - 3)(x + 2)"
   ],
   "a": "(x - 2)(x - 3)(x + 2)",
   "say": [
    "Try x equals two: eight minus twelve minus eight plus twelve is zero, so x minus two is a factor.",
    "Divide by x minus two to get the quadratic x squared minus x minus six.",
    "And that factorises, so f of x is x minus two, times x minus three, times x plus two."
   ]
  },
  {
   "q": "Prove that the sum of any two consecutive odd numbers is a multiple of $4$.",
   "steps": [
    "\\text{Let the numbers be } 2n + 1 \\text{ and } 2n + 3",
    "(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)",
    "4(n + 1) \\text{ is a multiple of } 4 \\text{ for every integer } n"
   ],
   "a": "4(n + 1)",
   "say": [
    "Any odd number is two n plus one, and the next one is two n plus three.",
    "Add them: four n plus four, which is four times n plus one.",
    "n plus one is a whole number, so the sum is a multiple of four, for every integer n."
   ]
  },
  {
   "q": "Disprove the statement: \"$2^n + 1$ is prime for every positive integer $n$.\"",
   "steps": [
    "n = 3: \\ 2^3 + 1 = 9",
    "9 = 3 \\times 3 \\text{ is not prime}",
    "\\text{One counter-example disproves the statement}"
   ],
   "a": "n = 3 \\text{ gives } 9",
   "say": [
    "Try n equals three: two cubed plus one is nine.",
    "Nine is three times three, so it isn't prime.",
    "That one counter-example is enough to show the statement is false."
   ]
  },
  {
   "q": "Show that $(3x - 2)$ is a factor of $f(x) = 6x^3 + 11x^2 - x - 6$, and factorise $f(x)$ completely.",
   "steps": [
    "f\\left(\\tfrac23\\right) = 6 \\cdot \\tfrac{8}{27} + 11 \\cdot \\tfrac49 - \\tfrac23 - 6 = \\tfrac{16 + 44 - 6 - 54}{9} = 0",
    "f(x) = (3x - 2)(2x^2 + 5x + 3)",
    "= (3x - 2)(2x + 3)(x + 1)"
   ],
   "a": "(3x - 2)(2x + 3)(x + 1)",
   "say": [
    "Three x minus two is zero when x is two thirds, so work out f of two thirds: it comes to zero, so three x minus two is a factor.",
    "Divide by three x minus two: the quotient is two x squared plus five x plus three.",
    "And that quadratic factorises into two x plus three, times x plus one."
   ]
  },
  {
   "q": "Given that $p$ is a prime with $3 < p < 25$, prove by exhaustion that $(p - 1)(p + 1)$ is a multiple of $12$.",
   "steps": [
    "p = 5, 7, 11, 13, 17, 19, 23",
    "(p - 1)(p + 1) = 24,\\ 48,\\ 120,\\ 168,\\ 288,\\ 360,\\ 528",
    "= 12 \\times 2,\\ 12 \\times 4,\\ 12 \\times 10,\\ 12 \\times 14,\\ 12 \\times 24,\\ 12 \\times 30,\\ 12 \\times 44",
    "\\text{Every case is a multiple of } 12, \\text{ so the statement is true}"
   ],
   "a": "\\text{true for every prime } 3 < p < 25",
   "say": [
    "First list every case: the primes between three and twenty-five are five, seven, eleven, thirteen, seventeen, nineteen and twenty-three.",
    "Work out p minus one times p plus one for each one.",
    "Each answer is twelve times a whole number.",
    "We've checked every single case, so the statement is proved."
   ]
  }
 ]
});
