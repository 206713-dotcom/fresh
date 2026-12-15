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
 "hook": "So today, we're going to learn about the roots of an equation without ever solving it. And by the end, you'll be able to build a brand new equation whose roots are, say, double the old ones, in a few lines. Here's the idea. Multiply out x minus two, times x minus three, and you get x squared minus five x plus six. The five is the sum of the roots, and the six is their product. So the coefficients have been carrying information about the roots all along.",
 "ideas": [
  "Let's start with a quadratic, a x squared plus b x plus c. Divide through by a, and compare it with x minus alpha, times x minus beta. You'll see the sum of the roots, alpha plus beta, is minus b over a. And the product, alpha beta, is c over a. Notice the minus sign on the sum. That's the one people drop.",
  "So what changes for a cubic? Well, now there are three quantities: the sum of the roots, the sum of the products in pairs, and the product of all three. They're minus b over a, c over a, and minus d over a. See the pattern? The signs alternate, minus, plus, minus, as you move along the coefficients. So you only need to remember one rule, not three.",
  "A quartic just carries the pattern on. With coefficients a, b, c, d and e, the sum of the roots is minus b over a. The sum of the pairs is c over a, and the sum of the triples is minus d over a. Here's the part that surprises people: the product of all four roots is plus e over a. That's because the signs keep alternating, so the fourth one is a plus.",
  "So how do you find something like alpha squared plus beta squared, without the roots? Well, square the sum. Alpha plus beta, all squared, gives alpha squared plus beta squared plus two alpha beta. So alpha squared plus beta squared is the sum squared, minus twice the product. Every symmetric expression can be rebuilt from sums and products like this.",
  "Here are three more you'll meet a lot, for a cubic. The sum of the squares is the sum all squared, minus twice the sum of the pairs. The sum of one over each root is the sum of the pairs, divided by the product, once you put the fractions over a common denominator. And k plus alpha, times k plus beta, times k plus gamma, expands to k cubed, plus k squared times the sum, plus k times the sum of the pairs, plus the product. Have a look at how each piece lines up with a coefficient.",
  "What about the sum of the cubes? There's a neat shortcut. Each root satisfies the equation, so you can write alpha cubed in terms of alpha squared, alpha and a constant. Do that for every root and add them up. Then the sum of the cubes comes out of sums you already know. There's also a formula: the sum cubed, minus three times the sum times the sum of pairs, plus three times the product.",
  "Now the clever part. Suppose you want an equation whose roots are two alpha, two beta and two gamma. Let w be a new root, so w equals two x, and x equals w over two. Substitute x equals w over two into the original equation, and multiply through to clear the fractions. The new equation's roots are exactly the doubled ones. And you never had to find the original roots at all.",
  "This works for any linear change. For roots alpha plus three, beta plus three and so on, w is x plus three, so substitute x equals w minus three. Expand carefully, and collect the powers of w. Then check your answer with the sum of the roots: each root went up by three, so for a cubic the sum goes up by nine. That quick check catches most slips."
 ],
 "trap": "Watch the signs. They alternate along the coefficients, so for a quartic the product of the roots is plus e over a, not minus.",
 "examples": [
  {
   "q": "The roots of $2x^4 - 3x^3 + 5x - 4 = 0$ are $\\alpha$, $\\beta$, $\\gamma$ and $\\delta$. Find $\\sum\\alpha$, $\\sum\\alpha\\beta$, $\\sum\\alpha\\beta\\gamma$ and $\\alpha\\beta\\gamma\\delta$.",
   "steps": [
    "a = 2,\\ b = -3,\\ c = 0,\\ d = 5,\\ e = -4",
    "\\sum\\alpha = \\tfrac32,\\quad \\sum\\alpha\\beta = 0",
    "\\sum\\alpha\\beta\\gamma = -\\tfrac52,\\quad \\alpha\\beta\\gamma\\delta = \\tfrac{-4}{2} = -2"
   ],
   "a": "\\tfrac32,\\ 0,\\ -\\tfrac52,\\ -2",
   "say": [
    "Read off the coefficients, and notice there's no x squared term, so c is zero.",
    "The sum is minus b over a, three halves, and the sum of pairs is c over a, which is zero.",
    "The sum of triples is minus d over a, minus five halves, and the product is e over a, minus two."
   ]
  },
  {
   "q": "The roots of $x^3 - 2x^2 + 4x - 5 = 0$ are $\\alpha$, $\\beta$ and $\\gamma$. Find $\\frac1\\alpha + \\frac1\\beta + \\frac1\\gamma$ and $(3 + \\alpha)(3 + \\beta)(3 + \\gamma)$.",
   "steps": [
    "\\sum\\alpha = 2,\\quad \\sum\\alpha\\beta = 4,\\quad \\alpha\\beta\\gamma = 5",
    "\\sum\\tfrac1\\alpha = \\dfrac{\\sum\\alpha\\beta}{\\alpha\\beta\\gamma} = \\tfrac45",
    "(3 + \\alpha)(3 + \\beta)(3 + \\gamma) = 27 + 9(2) + 3(4) + 5 = 62"
   ],
   "a": "\\tfrac45,\\ 62",
   "say": [
    "The sum is two, the sum of pairs is four, and the product is five.",
    "The sum of the reciprocals is the sum of pairs over the product: four fifths.",
    "Expand the product: twenty seven, plus nine times two, plus three times four, plus five, which is sixty two."
   ]
  },
  {
   "q": "For the same cubic, $x^3 - 2x^2 + 4x - 5 = 0$, find $\\alpha^2 + \\beta^2 + \\gamma^2$ and $\\alpha^3 + \\beta^3 + \\gamma^3$.",
   "steps": [
    "\\sum\\alpha^2 = 2^2 - 2(4) = -4",
    "\\text{Each root satisfies } \\alpha^3 = 2\\alpha^2 - 4\\alpha + 5",
    "\\sum\\alpha^3 = 2(-4) - 4(2) + 3(5) = -1"
   ],
   "a": "-4,\\ -1",
   "say": [
    "The sum of squares is two squared minus twice four: minus four. A negative sum of squares tells you some roots aren't real.",
    "Rearrange the equation: each root's cube is two times its square, minus four times the root, plus five.",
    "Add that up for all three roots, and remember the five is added three times. That gives minus one."
   ]
  },
  {
   "q": "The roots of $x^3 - 3x^2 + 2x - 5 = 0$ are $\\alpha$, $\\beta$ and $\\gamma$. Find a cubic equation with roots $\\alpha - 1$, $\\beta - 1$ and $\\gamma - 1$.",
   "steps": [
    "w = x - 1 \\Rightarrow x = w + 1",
    "(w + 1)^3 - 3(w + 1)^2 + 2(w + 1) - 5 = 0",
    "w^3 + 3w^2 + 3w + 1 - 3w^2 - 6w - 3 + 2w + 2 - 5 = 0",
    "w^3 - w - 5 = 0"
   ],
   "a": "w^3 - w - 5 = 0",
   "say": [
    "Let w be x minus one, so x is w plus one.",
    "Substitute that into the original equation.",
    "Expand each bracket carefully.",
    "Collect the terms: w cubed minus w minus five equals zero. Check: the sum of the new roots is zero, which is three, take away one for each root."
   ]
  },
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
