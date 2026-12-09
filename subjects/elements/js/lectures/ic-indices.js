/* Elements lecture: Indices in algebra (Cambridge IGCSE 0580 Core, C2.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-indices",
 "viz": [
  "table",
  {
   "h": [
    "2³",
    "2²",
    "2¹",
    "2⁰",
    "2⁻¹",
    "2⁻²"
   ],
   "r": [
    [
     "8",
     "4",
     "2",
     "1",
     "½",
     "¼"
    ]
   ],
   "hl": [
    [
     0,
     3
    ],
    [
     0,
     4
    ],
    [
     0,
     5
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "table",
   {
    "h": [
     "numbers",
     "x",
     "y"
    ],
    "r": [
     [
      "6 × 5 = 30",
      "x⁷ × x⁻⁵ = x²",
      "y⁴ × y = y⁵"
     ]
    ],
    "hl": [
     [
      0,
      0
     ],
     [
      0,
      1
     ],
     [
      0,
      2
     ]
    ]
   }
  ],
  "3": [
   "table",
   {
    "h": [
     "(5x³)²",
     "means",
     "answer"
    ],
    "r": [
     [
      "5x³ × 5x³",
      "25 × x⁶",
      "25x⁶"
     ]
    ],
    "hl": [
     [
      0,
      2
     ]
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "2^x"
    ],
    "x": [
     -2,
     6
    ],
    "y": [
     0,
     36
    ],
    "sx": 1,
    "sy": 4,
    "pts": [
     [
      5,
      32,
      "2⁵ = 32"
     ]
    ]
   }
  ]
 },
 "hook": "An index tells you how many times a number is multiplied by itself. A few simple rules let you multiply, divide and raise powers without writing everything out, and they work for letters just as well as for numbers.",
 "ideas": [
  "Going down the powers of two, each step halves: eight, four, two, one, a half, a quarter. So two to the power nought is one, and two to the power minus one is a half. A negative index means one over the positive power.",
  "When you multiply powers of the same letter, add the indices. When you divide, subtract them. When you raise a power to another power, multiply the indices.",
  "In a longer expression, deal with each part separately. Multiply or divide the numbers in the ordinary way, then use the index rules for each letter in turn.",
  "A bracket raised to a power means the whole bracket is repeated. So five x cubed, all squared, is five x cubed times five x cubed, which is twenty five x to the six. The number is squared too.",
  "To solve an equation such as two to the x equals thirty two, write the right-hand side as a power of two. Thirty two is two to the five, so x is five. For a fraction such as one ninth, the index is negative."
 ],
 "examples": [
  {
   "q": "Find the value of $4^{-2}$.",
   "steps": [
    "4^{-2} = \\dfrac{1}{4^2}",
    "= \\dfrac{1}{16}"
   ],
   "a": "\\tfrac{1}{16}"
  },
  {
   "q": "Simplify $3x^4 \\times 5x^2$.",
   "steps": [
    "3 \\times 5 = 15",
    "x^4 \\times x^2 = x^{4 + 2} = x^6"
   ],
   "a": "15x^6"
  },
  {
   "q": "Simplify $12a^5 \\div 3a^{-2}$.",
   "steps": [
    "12 \\div 3 = 4",
    "a^5 \\div a^{-2} = a^{5 - (-2)} = a^7"
   ],
   "a": "4a^7"
  },
  {
   "q": "Simplify $(2x^3y)^4$.",
   "steps": [
    "2^4 = 16",
    "(x^3)^4 = x^{12},\\quad y^4"
   ],
   "a": "16x^{12}y^4"
  },
  {
   "q": "Find $x$ when $3^x = \\dfrac{1}{9}$.",
   "steps": [
    "9 = 3^2 \\text{, so } \\dfrac19 = 3^{-2}",
    "x = -2"
   ],
   "a": "x = -2"
  }
 ]
});
