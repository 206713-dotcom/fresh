/* Elements lecture: Algebraic manipulation (Cambridge IGCSE 0580 Core, C2.1–C2.2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-manip",
 "viz": [
  "table",
  {
   "h": [
    "×",
    "2x",
    "+1"
   ],
   "r": [
    [
     "x",
     "2x²",
     "x"
    ],
    [
     "−4",
     "−8x",
     "−4"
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
   "table",
   {
    "h": [
     "a",
     "b",
     "4a − 5b"
    ],
    "r": [
     [
      "3",
      "−2",
      "12 + 10 = 22"
     ],
     [
      "−1",
      "4",
      "−4 − 20 = −24"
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
   "table",
   {
    "h": [
     "",
     "9x²",
     "15xy"
    ],
    "r": [
     [
      "factors",
      "3 × 3 × x × x",
      "3 × 5 × x × y"
     ],
     [
      "common",
      "3 × x",
      "3 × x"
     ]
    ],
    "side": true,
    "hl": [
     [
      1,
      1
     ],
     [
      1,
      2
     ]
    ]
   }
  ]
 },
 "hook": "Algebra uses letters to stand for numbers, so one rule can cover every case at once. This lecture shows how to put numbers into expressions, tidy them up, multiply out brackets, and take a common factor back out.",
 "ideas": [
  "A letter stands for a number. To substitute, replace each letter with its value and work it out in the usual order: powers first, then multiply, then add and subtract. Put negative numbers in brackets, so that b squared with b equal to minus two is plus four.",
  "Like terms have exactly the same letters with the same powers. Add and subtract their numbers and keep the letters: two a plus five a is seven a, but two a plus three b cannot be combined.",
  "To expand a single bracket, multiply every term inside by the term outside. Watch the signs: minus two times minus four is plus eight.",
  "To expand two brackets, multiply each term in the first bracket by each term in the second. That gives four terms. Then collect the two middle terms, which are usually like terms.",
  "Factorising is expanding in reverse. Find the highest common factor of every term, both the number and the letters, write it outside a bracket, and put what is left inside. Expand your answer to check it."
 ],
 "examples": [
  {
   "q": "Find the value of $3x^2 - 2y$ when $x = -2$ and $y = 5$.",
   "steps": [
    "3 \\times (-2)^2 - 2 \\times 5",
    "= 3 \\times 4 - 10",
    "= 2"
   ],
   "a": "2"
  },
  {
   "q": "Simplify $6a - 4b + 2a + 7b$.",
   "steps": [
    "6a + 2a = 8a",
    "-4b + 7b = 3b",
    "8a + 3b"
   ],
   "a": "8a + 3b"
  },
  {
   "q": "Expand and simplify $5(x + 2) - 3(x - 4)$.",
   "steps": [
    "5x + 10 - 3x + 12",
    "= 2x + 22"
   ],
   "a": "2x + 22"
  },
  {
   "q": "Expand and simplify $(2x + 1)(x - 4)$.",
   "steps": [
    "2x \\times x = 2x^2,\\quad 2x \\times (-4) = -8x",
    "1 \\times x = x,\\quad 1 \\times (-4) = -4",
    "2x^2 - 8x + x - 4 = 2x^2 - 7x - 4"
   ],
   "a": "2x^2 - 7x - 4"
  },
  {
   "q": "Factorise completely $12x^2 - 18xy$.",
   "steps": [
    "\\text{HCF of } 12 \\text{ and } 18 \\text{ is } 6;\\ \\text{both terms contain } x",
    "12x^2 - 18xy = 6x(2x - 3y)",
    "\\text{Check: } 6x \\times 2x - 6x \\times 3y = 12x^2 - 18xy"
   ],
   "a": "6x(2x - 3y)"
  }
 ]
});
