/* Elements lecture: Algebraic fractions and indices (Cambridge IGCSE 0580, E2.3–E2.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-algfrac",
 "viz": [
  "plot",
  {
   "f": [
    "(x-3)/x"
   ],
   "x": [
    -6,
    6
   ],
   "y": [
    -6,
    6
   ],
   "sx": 1,
   "sy": 1,
   "vl": [
    0
   ],
   "hl": [
    1
   ]
  }
 ],
 "hook": "So today, we're going to simplify, add, multiply and divide algebraic fractions, and finish off the laws of indices. And by the end, you'll be able to solve equations like four to the x equals thirty two without a calculator. Here's the reassuring part. Algebraic fractions follow exactly the same rules as ordinary fractions. If you can add a half and a third, you can add these. The one new skill is factorising before you cancel.",
 "ideas": [
  "Algebraic fractions follow exactly the same rules as number fractions. To simplify, factorise the top and the bottom completely, then cancel any factor that appears in both. Have a look at x squared minus nine, over x squared plus three x. The top is x minus three, times x plus three, and the bottom is x times x plus three. Cancel the x plus three, and you're left with x minus three, over x. But only whole factors cancel, never single terms.",
  "Let's add some fractions with number denominators. For x over three, plus x minus four over two, the lowest common denominator is six. Multiply the first top by two and the second top by three. Here's where people slip: the three multiplies the whole of x minus four, so put it in a bracket. That gives two x plus three x minus twelve, all over six, which is five x minus twelve, over six.",
  "When the denominators contain x, the idea is exactly the same. For two over x, plus three over x plus one, the common denominator is x times x plus one. Rewrite each fraction over it, then combine the tops. You get two x plus two, plus three x, which is five x plus two. Expand and simplify the top, but leave the bottom factorised, because that's the tidiest form.",
  "Multiplying is the easy one. Multiply the tops together and the bottoms together. Three a over four, times nine a over ten, is twenty seven a squared over forty. If anything cancels, cancel it first, because smaller numbers mean fewer mistakes. And if there are brackets, factorise them before you cancel.",
  "To divide, flip the second fraction and multiply, just as with numbers. So three a over four, divided by nine a over ten, is three a over four, times ten over nine a. The a's cancel, and so do some numbers, and the answer is five sixths. With quadratics, factorise everything first, then cancel. It's the same rule every time.",
  "The index laws work for letters too. Raise every factor inside the bracket to the power, numbers included. Two x cubed, all to the power four, is two to the four times x to the twelve, which is sixteen x to the twelve. A fractional power means a root, so twenty seven x to the six over eight, all to the power one third, is three x squared over two. The usual trap is forgetting to apply the power to the number.",
  "What about negative and fractional powers with letters? Same laws, just more care with the arithmetic. Six x to the minus two, divided by two x to the half, is three x to the power minus two, minus a half. That's three x to the minus five halves. And a negative power flips a fraction over. So x to the six over eight, all to the power minus one third, is two over x squared.",
  "So how do you solve an equation where x is in the power? Write both sides as powers of the same base. Four to the x equals thirty two becomes two to the two x equals two to the five. If the bases match, the powers must be equal, so two x is five, and x is five halves. You don't need logarithms for any of these.",
  "Here's a harder one: five to the x plus one equals twenty five to the x. The trick is to spot that twenty five is five squared. So the right hand side is five to the two x. Now the bases match, so x plus one equals two x, which means x equals one. Check it: five squared is twenty five, and twenty five to the one is twenty five as well."
 ],
 "examples": [
  {
   "q": "Simplify $\\dfrac{x^2 - 4}{x^2 + 5x + 6}$.",
   "steps": [
    "x^2 - 4 = (x - 2)(x + 2)",
    "x^2 + 5x + 6 = (x + 2)(x + 3)",
    "\\dfrac{(x - 2)(x + 2)}{(x + 2)(x + 3)} = \\dfrac{x - 2}{x + 3}"
   ],
   "a": "\\dfrac{x - 2}{x + 3}"
  },
  {
   "q": "Write $\\dfrac{3}{x - 1} - \\dfrac{2}{x + 2}$ as a single fraction.",
   "steps": [
    "\\text{Common denominator } (x - 1)(x + 2)",
    "\\dfrac{3(x + 2) - 2(x - 1)}{(x - 1)(x + 2)}",
    "= \\dfrac{x + 8}{(x - 1)(x + 2)}"
   ],
   "a": "\\dfrac{x + 8}{(x - 1)(x + 2)}"
  },
  {
   "q": "Solve $9^x = 27$.",
   "steps": [
    "9 = 3^2,\\quad 27 = 3^3",
    "3^{2x} = 3^3 \\Rightarrow 2x = 3",
    "x = \\tfrac32"
   ],
   "a": "x = \\tfrac32"
  },
  {
   "q": "Write $\\dfrac{2x}{3} - \\dfrac{3(x - 5)}{2}$ as a single fraction in its simplest form.",
   "steps": [
    "\\text{common denominator } 6",
    "\\dfrac{4x - 9(x - 5)}{6}",
    "= \\dfrac{4x - 9x + 45}{6}",
    "= \\dfrac{45 - 5x}{6}"
   ],
   "a": "\\dfrac{45 - 5x}{6}",
   "say": [
    "The lowest common denominator of three and two is six.",
    "Multiply the first top by two and the second top by three, keeping the bracket.",
    "Expand: minus nine times minus five is plus forty five.",
    "Collect the x terms: forty five minus five x, all over six."
   ]
  },
  {
   "q": "Simplify $\\dfrac{x^2 - 2x}{x^2 - 5x + 6}$.",
   "steps": [
    "x^2 - 2x = x(x - 2)",
    "x^2 - 5x + 6 = (x - 2)(x - 3)",
    "\\dfrac{x(x - 2)}{(x - 2)(x - 3)} = \\dfrac{x}{x - 3}"
   ],
   "a": "\\dfrac{x}{x - 3}",
   "say": [
    "Factorise the top by taking out x.",
    "Factorise the bottom: two numbers that multiply to six and add to minus five are minus two and minus three.",
    "Cancel the common factor x minus two, leaving x over x minus three."
   ]
  },
  {
   "q": "Solve $32^x = 2$.",
   "steps": [
    "32 = 2^5",
    "(2^5)^x = 2^{5x} = 2^1",
    "5x = 1,\\ \\ x = \\tfrac15"
   ],
   "a": "x = \\tfrac15",
   "say": [
    "Thirty two is two to the five.",
    "So the left side is two to the five x, and the right side is two to the one.",
    "The indices must be equal, so five x is one, and x is one fifth."
   ]
  }
 ]
});
