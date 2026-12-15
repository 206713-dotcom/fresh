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
 "hook": "So today, we're going to learn the basic moves of algebra: substituting, simplifying, expanding and factorising. And by the end, you'll be able to tidy up any expression and check your answer by working backwards. Here's a bit of history. The word algebra comes from al-jabr, in the title of a book written in Baghdad around eight hundred and twenty AD by the mathematician al-Khwarizmi. Al-jabr means restoring, or putting things back together, and that's a lot of what we'll be doing.",
 "ideas": [
  "So why use letters at all? A letter stands for a number we don't know yet, or for any number at all, so one rule can cover every case. To substitute, put the number in place of the letter and follow the order of operations. When a is three and b is minus two, four a minus five b is twelve minus minus ten, which is twenty two. And here's the trap: b squared is minus two, all squared, which is plus four. Always put a negative number in brackets before you square it.",
  "How do you collect like terms? Only terms with exactly the same letters and powers can be added together. Two a plus five a is seven a, and three b take away nine b is minus six b. So two a plus three b plus five a minus nine b simplifies to seven a minus six b. But x and x squared are different terms, so they never combine.",
  "So how do you expand a bracket? Multiply every term inside by the term outside. Three x, times two x minus four y, gives six x squared minus twelve x y. Watch the signs when the outside term is negative. Minus two, times x minus four, is minus two x plus eight, because minus times minus is plus. That one catches lots of people out.",
  "What about two brackets? Multiply every term in the first bracket by every term in the second, so four multiplications in all. Have a look at the grid. For two x plus one, times x minus four, you get two x squared, minus eight x, plus x, minus four. Then collect the like terms in the middle: two x squared minus seven x minus four. The grid makes sure you don't miss any.",
  "And factorising? It's expanding backwards. Find the highest common factor of every term, numbers and letters, and take it outside the bracket. For nine x squared plus fifteen x y, the highest common factor is three x, which leaves three x plus five y inside. Factorise fully means there's nothing else you could take out. Then check by expanding: you should get back exactly what you started with."
 ],
 "examples": [
  {
   "q": "Find the value of $3x^2 - 2y$ when $x = -2$ and $y = 5$.",
   "steps": [
    "3 \\times (-2)^2 - 2 \\times 5",
    "= 3 \\times 4 - 10",
    "= 2"
   ],
   "a": "2",
   "say": [
    "Put minus two in brackets for x and five for y: three times minus two, all squared, minus two times five.",
    "Minus two squared is four, so that's twelve take away ten.",
    "Which gives two."
   ]
  },
  {
   "q": "Simplify $6a - 4b + 2a + 7b$.",
   "steps": [
    "6a + 2a = 8a",
    "-4b + 7b = 3b",
    "8a + 3b"
   ],
   "a": "8a + 3b",
   "say": [
    "Collect the a terms: six a plus two a is eight a.",
    "Then the b terms: minus four b plus seven b is three b.",
    "So the answer is eight a plus three b."
   ]
  },
  {
   "q": "Expand and simplify $5(x + 2) - 3(x - 4)$.",
   "steps": [
    "5x + 10 - 3x + 12",
    "= 2x + 22"
   ],
   "a": "2x + 22",
   "say": [
    "Expand each bracket, and be careful: minus three times minus four is plus twelve.",
    "Then collect like terms to get two x plus twenty two."
   ]
  },
  {
   "q": "Expand and simplify $(2x + 1)(x - 4)$.",
   "steps": [
    "2x \\times x = 2x^2,\\quad 2x \\times (-4) = -8x",
    "1 \\times x = x,\\quad 1 \\times (-4) = -4",
    "2x^2 - 8x + x - 4 = 2x^2 - 7x - 4"
   ],
   "a": "2x^2 - 7x - 4",
   "say": [
    "Multiply the two x by each term: two x squared and minus eight x.",
    "Then the one: plus x and minus four.",
    "Collect the x terms in the middle: two x squared minus seven x minus four."
   ]
  },
  {
   "q": "Factorise completely $12x^2 - 18xy$.",
   "steps": [
    "\\text{HCF of } 12 \\text{ and } 18 \\text{ is } 6;\\ \\text{both terms contain } x",
    "12x^2 - 18xy = 6x(2x - 3y)",
    "\\text{Check: } 6x \\times 2x - 6x \\times 3y = 12x^2 - 18xy"
   ],
   "a": "6x(2x - 3y)",
   "say": [
    "The highest common factor of twelve and eighteen is six, and both terms have an x.",
    "Take out six x, which leaves two x minus three y.",
    "Check by expanding: you get back twelve x squared minus eighteen x y."
   ]
  }
 ]
});
