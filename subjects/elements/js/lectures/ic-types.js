/* Elements lecture: Types of number and sets (Cambridge IGCSE 0580 Core, C1.1–C1.2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-types",
 "viz": [
  "line",
  {
   "a": -3,
   "b": 4,
   "m": [
    [
     "-2",
     "−2"
    ],
    [
     "1/3",
     "⅓"
    ],
    [
     "sqrt(2)",
     "√2"
    ],
    [
     "3",
     "3"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "line",
   {
    "a": -4,
    "b": 5,
    "m": [
     [
      "-3",
      "−3"
     ],
     [
      "0",
      "0"
     ],
     [
      "1",
      "1"
     ],
     [
      "4",
      "4"
     ]
    ]
   }
  ],
  "1": [
   "net",
   {
    "n": [
     [
      0.12,
      0,
      "72"
     ],
     [
      0,
      0.25,
      "2"
     ],
     [
      0.27,
      0.25,
      "36"
     ],
     [
      0.15,
      0.5,
      "2"
     ],
     [
      0.42,
      0.5,
      "18"
     ],
     [
      0.3,
      0.75,
      "2"
     ],
     [
      0.57,
      0.75,
      "9"
     ],
     [
      0.45,
      1,
      "3"
     ],
     [
      0.72,
      1,
      "3"
     ]
    ],
    "e": [
     [
      0,
      1
     ],
     [
      0,
      2
     ],
     [
      2,
      3
     ],
     [
      2,
      4
     ],
     [
      4,
      5
     ],
     [
      4,
      6
     ],
     [
      6,
      7
     ],
     [
      6,
      8
     ]
    ]
   }
  ],
  "2": [
   "venn",
   {
    "l": [
     "12",
     "18"
    ],
    "n": [
     "2",
     "2 × 3",
     "3",
     ""
    ]
   }
  ],
  "4": [
   "venn",
   {
    "l": [
     "F",
     "T"
    ],
    "n": [
     10,
     5,
     8,
     7
    ]
   }
  ]
 },
 "hook": "Every number has a family. Some are counting numbers, some are negative, some are fractions, and a few, like the square root of two and pi, can never be written as a fraction at all. In this lesson we sort numbers into their families, break whole numbers into primes, find highest common factors and lowest common multiples, and learn the language of sets and Venn diagrams.",
 "ideas": [
  "Natural numbers are the counting numbers: one, two, three, and so on. Integers are the natural numbers together with zero and the negative whole numbers. You also need to read big numbers in words and figures. Six billion is a six followed by nine zeros, and ten thousand and seven is one zero zero zero seven.",
  "A prime number has exactly two factors, one and itself, so one is not prime. Square numbers come from a number times itself, like nine and sixteen, and cube numbers from a number used three times, like eight and twenty seven. To write a number as a product of primes, keep dividing by primes. Seventy two is two times two times two times three times three, which is two cubed times three squared.",
  "The highest common factor is the biggest number that divides into both numbers. The lowest common multiple is the smallest number that both numbers divide into. For twelve and eighteen, the highest common factor is six and the lowest common multiple is thirty six. Listing factors and multiples works, and so does a Venn diagram of the prime factors.",
  "A rational number can be written as one integer divided by another, so nought point seven five, which is three quarters, is rational. The square root of two and pi are irrational: no fraction is exactly equal to them. The reciprocal of a number is one divided by it. The reciprocal of five is one fifth, and the reciprocal of two thirds is three over two.",
  "A set is a collection of elements. The union of A and B is everything in A or B or both. The intersection is only what is in both. A dash means the complement, everything not in the set, and n of A counts the elements of A. When you fill in a Venn diagram, put the number in both sets in the overlap first, then the rest of each circle, then the number outside both."
 ],
 "examples": [
  {
   "q": "Write $72$ as a product of its prime factors.",
   "steps": [
    "72 = 2 \\times 36",
    "36 = 2 \\times 18,\\quad 18 = 2 \\times 9",
    "9 = 3 \\times 3",
    "72 = 2^3 \\times 3^2"
   ],
   "a": "2^3 \\times 3^2"
  },
  {
   "q": "Find the HCF and the LCM of $12$ and $18$.",
   "steps": [
    "12 = 2^2 \\times 3,\\quad 18 = 2 \\times 3^2",
    "\\text{HCF} = 2 \\times 3 = 6",
    "\\text{LCM} = 2^2 \\times 3^2 = 36"
   ],
   "a": "\\text{HCF} = 6,\\ \\text{LCM} = 36"
  },
  {
   "q": "From the list $\\sqrt9,\\ \\sqrt{10},\\ 0.4,\\ \\pi,\\ -5$, write down the irrational numbers.",
   "steps": [
    "\\sqrt9 = 3 \\text{ is rational}",
    "0.4 = \\tfrac25 \\text{ and } -5 = \\tfrac{-5}{1} \\text{ are rational}",
    "\\sqrt{10} \\text{ and } \\pi \\text{ cannot be written as fractions}"
   ],
   "a": "\\sqrt{10},\\ \\pi"
  },
  {
   "q": "$\\mathscr E = \\{1, 2, \\dots, 10\\}$, $A = \\{\\text{even numbers}\\}$, $B = \\{\\text{multiples of } 3\\}$. Find $A \\cap B$ and $n(A \\cup B)$.",
   "steps": [
    "A = \\{2, 4, 6, 8, 10\\},\\quad B = \\{3, 6, 9\\}",
    "A \\cap B = \\{6\\}",
    "n(A \\cup B) = 5 + 3 - 1 = 7"
   ],
   "a": "A \\cap B = \\{6\\},\\ n(A \\cup B) = 7"
  },
  {
   "q": "In a class of $30$ students, $15$ play football, $13$ play tennis and $5$ play both. How many play neither?",
   "steps": [
    "\\text{Both: } 5",
    "\\text{football only} = 15 - 5 = 10,\\quad \\text{tennis only} = 13 - 5 = 8",
    "\\text{neither} = 30 - (10 + 5 + 8) = 7"
   ],
   "a": "7"
  }
 ]
});
