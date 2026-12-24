/* Elements lecture: Algebraic expressions (Pearson Edexcel 9MA0, Pure Year 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-algebra",
 "viz": [
  "table",
  {
   "h": [
    "×",
    "x²",
    "−3x",
    "+1"
   ],
   "r": [
    [
     "x",
     "x³",
     "−3x²",
     "x"
    ],
    [
     "+2",
     "2x²",
     "−6x",
     "+2"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     2
    ],
    [
     1,
     1
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "x^0.5",
     "x^(-1)",
     "x^1.5"
    ],
    "x": [
     0,
     4
    ],
    "y": [
     0,
     5
    ],
    "sx": 1,
    "sy": 1
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "x^3-9x"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -14,
     14
    ],
    "sx": 1,
    "sy": 4,
    "pts": [
     [
      -3,
      0,
      "−3"
     ],
     [
      0,
      0,
      "0"
     ],
     [
      3,
      0,
      "3"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to sharpen the algebra that every other A Level topic leans on. We'll start with the index laws, then multiply out and factorise bigger expressions. And by the end, you'll be able to clear a surd out of the bottom of a fraction in one clean line. Have a look at this grid. It's x plus two, multiplied by x squared minus three x plus one, with every product in its own box. Nothing gets missed, and that's the whole game today.",
 "ideas": [
  "So what does a negative or a fractional power actually mean? Well, the index laws don't care what the powers are. Multiply and you add the indices; raise a power to a power and you multiply them. That forces x to the minus one to be one over x, and x to the half to be the square root of x. Have a look at the three curves on the board: root x, one over x, and x to the power one and a half. Once every root and fraction is written as a power, simplifying is just adding and multiplying numbers.",
  "How do you multiply out a long bracket without losing a term? You multiply every term in the first bracket by every term in the second. Look at the grid: two rows times three columns gives six products. Then you collect like terms, so minus three x squared and two x squared make minus x squared. It's slow, but it's safe, and safe is what gets the marks.",
  "Now let's go the other way and factorise. Always take out the common factor first. What's left is often a quadratic, or a difference of two squares, and that breaks down again. So x cubed minus nine x becomes x, times x squared minus nine, and then x, times x minus three, times x plus three. Have a look at the graph: those three factors are exactly where the curve crosses the axis. Factorise fully means no bracket can be broken down any further.",
  "And now surds. Root a times root b is root a b, so root twelve is root four times root three, which is two root three. But here's the surprising part. You can't split a root over a plus sign: the root of a plus b isn't root a plus root b. To rationalise a denominator like root a plus root b, multiply top and bottom by root a minus root b. The difference of two squares wipes out the roots, and the bottom becomes just a minus b."
 ],
 "examples": [
  {
   "q": "Expand and simplify $(x + 2)(x^2 - 3x + 1)$.",
   "steps": [
    "x(x^2 - 3x + 1) = x^3 - 3x^2 + x",
    "2(x^2 - 3x + 1) = 2x^2 - 6x + 2",
    "x^3 - x^2 - 5x + 2"
   ],
   "a": "x^3 - x^2 - 5x + 2",
   "say": [
    "First, x times every term in the second bracket gives x cubed minus three x squared plus x.",
    "Then two times every term gives two x squared minus six x plus two.",
    "Collect like terms, and we get x cubed minus x squared minus five x plus two."
   ]
  },
  {
   "q": "Factorise completely $2x^3 - 18x$.",
   "steps": [
    "2x^3 - 18x = 2x(x^2 - 9)",
    "= 2x(x - 3)(x + 3)"
   ],
   "a": "2x(x - 3)(x + 3)",
   "say": [
    "Two x is in both terms, so take it out first: two x, times x squared minus nine.",
    "And x squared minus nine is a difference of two squares, so it's x minus three, times x plus three."
   ]
  },
  {
   "q": "Simplify $\\dfrac{(2x^{\\frac12})^3}{4x^{-1}}$.",
   "steps": [
    "(2x^{\\frac12})^3 = 8x^{\\frac32}",
    "\\dfrac{8x^{\\frac32}}{4x^{-1}} = 2x^{\\frac32 + 1}",
    "= 2x^{\\frac52}"
   ],
   "a": "2x^{\\frac52}",
   "say": [
    "Cube the bracket: two cubed is eight, and x to the half, cubed, is x to the three over two.",
    "Dividing by x to the minus one means we subtract minus one from the power, so we add one.",
    "Three halves plus one is five halves, so it's two x to the five over two."
   ]
  },
  {
   "q": "Rationalise the denominator of $\\dfrac{3}{\\sqrt5 - \\sqrt2}$.",
   "steps": [
    "\\text{Multiply top and bottom by } \\sqrt5 + \\sqrt2",
    "\\dfrac{3(\\sqrt5 + \\sqrt2)}{5 - 2}",
    "= \\sqrt5 + \\sqrt2"
   ],
   "a": "\\sqrt5 + \\sqrt2",
   "say": [
    "The bottom is root five minus root two, so multiply top and bottom by root five plus root two.",
    "The bottom is now a difference of two squares: five minus two, which is three.",
    "And the threes cancel, leaving root five plus root two."
   ]
  },
  {
   "q": "Simplify $\\sqrt{75} - \\sqrt{12}$.",
   "steps": [
    "\\sqrt{75} = \\sqrt{25}\\sqrt3 = 5\\sqrt3",
    "\\sqrt{12} = \\sqrt4\\sqrt3 = 2\\sqrt3",
    "5\\sqrt3 - 2\\sqrt3 = 3\\sqrt3"
   ],
   "a": "3\\sqrt3",
   "say": [
    "Look for the biggest square factor: seventy-five is twenty-five times three, so root seventy-five is five root three.",
    "Twelve is four times three, so root twelve is two root three.",
    "Now they're like terms: five root three take away two root three is three root three."
   ]
  }
 ]
});
