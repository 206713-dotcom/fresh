/* Elements lecture: Roots of polynomials (Pearson Edexcel 9FM0, Core Pure 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-roots",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-6x^2+11x-6"
   ],
   "x": [
    0,
    4
   ],
   "y": [
    -3,
    3
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     1,
     0,
     "α = 1"
    ],
    [
     2,
     0,
     "β = 2"
    ],
    [
     3,
     0,
     "γ = 3"
    ]
   ]
  }
 ],
 "hook": "You can learn a great deal about the roots of a polynomial without ever finding them. The coefficients hold their sum, their product and more, and those let you build new equations with transformed roots.",
 "ideas": [
  "For a quadratic a x squared plus b x plus c, the roots add to minus b over a and multiply to c over a.",
  "For a cubic, the sum of the roots is minus b over a, the sum of the products in pairs is c over a, and the product of all three is minus d over a. The signs alternate as you go along.",
  "Many expressions in the roots can be written using sums and products. Alpha squared plus beta squared is the sum squared minus twice the product.",
  "To find an equation whose roots are two alpha, two beta and so on, substitute x equals w over two into the original equation and tidy up. The same idea works for any linear change of the roots."
 ],
 "examples": [
  {
   "q": "The roots of $2x^2 - 6x + 3 = 0$ are $\\alpha$ and $\\beta$. Find $\\alpha^2 + \\beta^2$.",
   "steps": [
    "\\alpha + \\beta = 3,\\quad \\alpha\\beta = \\tfrac32",
    "\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta",
    "= 9 - 3 = 6"
   ],
   "a": "6"
  },
  {
   "q": "The roots of $x^3 - 6x^2 + 11x - 6 = 0$ are $\\alpha$, $\\beta$ and $\\gamma$. Write down $\\sum\\alpha$, $\\sum\\alpha\\beta$ and $\\alpha\\beta\\gamma$.",
   "steps": [
    "\\sum\\alpha = 6",
    "\\sum\\alpha\\beta = 11",
    "\\alpha\\beta\\gamma = 6"
   ],
   "a": "6,\\ 11,\\ 6"
  },
  {
   "q": "The roots of $x^2 - 5x + 2 = 0$ are $\\alpha$ and $\\beta$. Find an equation whose roots are $2\\alpha$ and $2\\beta$.",
   "steps": [
    "\\text{Substitute } x = \\tfrac w2",
    "\\tfrac{w^2}{4} - \\tfrac{5w}{2} + 2 = 0",
    "w^2 - 10w + 8 = 0"
   ],
   "a": "w^2 - 10w + 8 = 0"
  }
 ]
});
