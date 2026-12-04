/* Elements lecture: Types of number and sets (Cambridge IGCSE 0580, E1.1–E1.2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-types",
 "viz": [
  "line",
  {
   "a": -3,
   "b": 4,
   "m": [
    [
     "-5/2",
     "−5⁄2"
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
     "pi",
     "π"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "net",
   {
    "n": [
     [
      0.12,
      0,
      "360"
     ],
     [
      0,
      0.22,
      "2"
     ],
     [
      0.27,
      0.22,
      "180"
     ],
     [
      0.15,
      0.44,
      "2"
     ],
     [
      0.42,
      0.44,
      "90"
     ],
     [
      0.3,
      0.66,
      "2"
     ],
     [
      0.57,
      0.66,
      "45"
     ],
     [
      0.45,
      0.88,
      "3"
     ],
     [
      0.72,
      0.88,
      "15"
     ],
     [
      0.6,
      1.08,
      "3"
     ],
     [
      0.87,
      1.08,
      "5"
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
     ],
     [
      8,
      9
     ],
     [
      8,
      10
     ]
    ]
   }
  ],
  "1": [
   "venn",
   {
    "l": [
     "60",
     "72"
    ],
    "n": [
     "5",
     "2 × 2 × 3",
     "2 × 3",
     ""
    ]
   }
  ],
  "3": [
   "venn",
   {
    "l": [
     "A",
     "B"
    ],
    "n": [
     4,
     3,
     5,
     2
    ]
   }
  ],
  "4": [
   "venn",
   {
    "l": [
     "F",
     "G"
    ],
    "n": [
     13,
     5,
     7,
     5
    ]
   }
  ]
 },
 "hook": "Every number you will meet in this course belongs to a family. Some are whole, some are fractions, and some, like the square root of two and pi, can never be written as a fraction at all. This lecture sorts numbers into those families, breaks whole numbers into their prime building blocks, and introduces the language of sets.",
 "ideas": [
  "Primes are the building blocks of whole numbers. Keep dividing by the smallest prime that works, two, then three, then five, and write what is left as a product. Three hundred and sixty becomes two cubed, times three squared, times five, and no other set of primes multiplies to give it.",
  "Once both numbers are written as products of primes, the highest common factor takes only the primes they share, each to the lower power. The lowest common multiple takes every prime that appears in either, each to the higher power. A Venn diagram of the prime factors shows both: the overlap is the HCF, and everything together is the LCM.",
  "A rational number is one whole number divided by another. Every terminating or recurring decimal is rational. The square root of two and pi are irrational: their decimals go on for ever without repeating, so no fraction is exactly equal to them.",
  "Sets are collections, and the notation is compact. The union of A and B is everything in either set. The intersection is only what is in both. A dash means the complement, everything outside the set, and n of A counts the elements.",
  "When you fill in a Venn diagram, always start in the middle. Put the number in both sets into the intersection first, subtract it to find what goes in the rest of each circle, and finally work out what lies outside both."
 ],
 "examples": [
  {
   "q": "Write $360$ as a product of its prime factors.",
   "steps": [
    "360 = 2 \\times 180",
    "180 = 2 \\times 90,\\quad 90 = 2 \\times 45",
    "45 = 3 \\times 15 = 3 \\times 3 \\times 5",
    "360 = 2^3 \\times 3^2 \\times 5"
   ],
   "a": "2^3 \\times 3^2 \\times 5"
  },
  {
   "q": "Find the HCF and the LCM of $60$ and $72$.",
   "steps": [
    "60 = 2^2 \\times 3 \\times 5",
    "72 = 2^3 \\times 3^2",
    "\\text{HCF} = 2^2 \\times 3 = 12",
    "\\text{LCM} = 2^3 \\times 3^2 \\times 5 = 360"
   ],
   "a": "\\text{HCF} = 12,\\ \\text{LCM} = 360"
  },
  {
   "q": "In a class of $30$, $18$ study French, $12$ study German and $5$ study both. How many study neither?",
   "steps": [
    "\\text{Both: } 5",
    "\\text{French only} = 18 - 5 = 13,\\quad \\text{German only} = 12 - 5 = 7",
    "\\text{Neither} = 30 - (13 + 5 + 7) = 5"
   ],
   "a": "5"
  },
  {
   "q": "Which of $\\sqrt{16}$, $\\sqrt{20}$, $0.\\dot 3$ and $\\pi$ are irrational?",
   "steps": [
    "\\sqrt{16} = 4 \\text{ is rational}",
    "0.\\dot 3 = \\tfrac13 \\text{ is rational}",
    "\\sqrt{20} = 2\\sqrt5 \\text{ and } \\pi \\text{ never repeat, so they are irrational}"
   ],
   "a": "\\sqrt{20} \\text{ and } \\pi"
  }
 ]
});
