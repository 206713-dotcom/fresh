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
 "hook": "So today, we're going to use the rules of indices with letters as well as numbers. And by the end, you'll be able to simplify expressions like twelve a to the five, divided by three a to the minus two, and solve equations like two to the x equals thirty two. There's an old story about a chessboard. Put one grain of rice on the first square, two on the next, then four, then eight, doubling every time. By the last square, you'd need two to the power sixty three grains, far more rice than the whole world grows in a year. Powers grow fast.",
 "ideas": [
  "What does a zero or a negative index mean? Have a look at the table. Each time the power goes down by one, you divide by two, so two to the power zero is one, and two to the power minus one is a half. That's why any number, except zero, to the power zero is one. And a negative index means a reciprocal: two to the power minus three is one over two cubed, which is one eighth. Not minus eight.",
  "So what are the rules? When you multiply powers of the same letter, add the indices. When you divide, subtract them. And for a power of a power, multiply them. So x cubed times x to the four is x to the seven, and x to the seven divided by x squared is x to the five. It's the same three rules you met with numbers, just with letters.",
  "What happens when there are numbers in front? Deal with the numbers and each letter separately. Have a look at the table. For six x to the seven y to the four, times five x to the minus five y, multiply six by five to get thirty. Then add the x powers, seven plus minus five is two, and the y powers, four plus one is five. And when you divide twelve a to the five by three a to the minus two, the numbers give four, and five minus minus two is seven.",
  "What does a power outside a bracket do? It applies to everything inside, and that includes the number. So five x cubed, all squared, is five squared times x to the six. That's twenty five x to the six. Here's the classic mistake: writing five x to the six and forgetting to square the five. Or writing ten x to the six, which doubles instead of squaring.",
  "And how do you solve an equation like two to the x equals thirty two? Write both sides as powers of the same number. Thirty two is two to the power five, so x is five. Have a look at the graph: the curve of two to the x reaches thirty two exactly at x equals five. Negative answers work too, so three to the x equals one ninth gives x equals minus two."
 ],
 "examples": [
  {
   "q": "Find the value of $4^{-2}$.",
   "steps": [
    "4^{-2} = \\dfrac{1}{4^2}",
    "= \\dfrac{1}{16}"
   ],
   "a": "\\tfrac{1}{16}",
   "say": [
    "A negative index means a reciprocal: one over four squared.",
    "Four squared is sixteen, so it's one sixteenth."
   ]
  },
  {
   "q": "Simplify $3x^4 \\times 5x^2$.",
   "steps": [
    "3 \\times 5 = 15",
    "x^4 \\times x^2 = x^{4 + 2} = x^6"
   ],
   "a": "15x^6",
   "say": [
    "Multiply the numbers: three times five is fifteen.",
    "Add the indices: four plus two gives x to the power six."
   ]
  },
  {
   "q": "Simplify $12a^5 \\div 3a^{-2}$.",
   "steps": [
    "12 \\div 3 = 4",
    "a^5 \\div a^{-2} = a^{5 - (-2)} = a^7"
   ],
   "a": "4a^7",
   "say": [
    "Divide the numbers: twelve divided by three is four.",
    "Subtract the indices: five minus minus two is seven."
   ]
  },
  {
   "q": "Simplify $(2x^3y)^4$.",
   "steps": [
    "2^4 = 16",
    "(x^3)^4 = x^{12},\\quad y^4"
   ],
   "a": "16x^{12}y^4",
   "say": [
    "The power applies to the two as well: two to the power four is sixteen.",
    "Then multiply the indices: x to the twelve and y to the four."
   ]
  },
  {
   "q": "Find $x$ when $3^x = \\dfrac{1}{9}$.",
   "steps": [
    "9 = 3^2 \\text{, so } \\dfrac19 = 3^{-2}",
    "x = -2"
   ],
   "a": "x = -2",
   "say": [
    "Nine is three squared, so one ninth is three to the power minus two.",
    "The bases match, so x is minus two."
   ]
  }
 ]
});
