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
 "hook": "A Level algebra starts where GCSE left off, but with no room for slips. This lecture sharpens the index laws, expands and factorises bigger expressions, and handles surds with confidence.",
 "ideas": [
  "The index laws hold for any powers, including negative and fractional ones. Write roots as fractional powers and reciprocals as negative powers, and every simplification becomes adding or multiplying indices.",
  "To multiply out longer brackets, multiply every term in one by every term in the other, then collect like terms. A grid stops you missing any of the products.",
  "Always look for a common factor first. What is left is often a quadratic, or a difference of two squares, that factorises again. Factorise fully means no bracket can be broken down any further.",
  "Surds multiply under one root. To rationalise a denominator such as root a plus root b, multiply top and bottom by root a minus root b, and the difference of two squares clears the roots."
 ],
 "examples": [
  {
   "q": "Expand and simplify $(x + 2)(x^2 - 3x + 1)$.",
   "steps": [
    "x(x^2 - 3x + 1) = x^3 - 3x^2 + x",
    "2(x^2 - 3x + 1) = 2x^2 - 6x + 2",
    "x^3 - x^2 - 5x + 2"
   ],
   "a": "x^3 - x^2 - 5x + 2"
  },
  {
   "q": "Factorise completely $2x^3 - 18x$.",
   "steps": [
    "2x^3 - 18x = 2x(x^2 - 9)",
    "= 2x(x - 3)(x + 3)"
   ],
   "a": "2x(x - 3)(x + 3)"
  },
  {
   "q": "Simplify $\\dfrac{(2x^{\\frac12})^3}{4x^{-1}}$.",
   "steps": [
    "(2x^{\\frac12})^3 = 8x^{\\frac32}",
    "\\dfrac{8x^{\\frac32}}{4x^{-1}} = 2x^{\\frac32 + 1}",
    "= 2x^{\\frac52}"
   ],
   "a": "2x^{\\frac52}"
  },
  {
   "q": "Rationalise the denominator of $\\dfrac{3}{\\sqrt5 - \\sqrt2}$.",
   "steps": [
    "\\text{Multiply top and bottom by } \\sqrt5 + \\sqrt2",
    "\\dfrac{3(\\sqrt5 + \\sqrt2)}{5 - 2}",
    "= \\sqrt5 + \\sqrt2"
   ],
   "a": "\\sqrt5 + \\sqrt2"
  }
 ]
});
