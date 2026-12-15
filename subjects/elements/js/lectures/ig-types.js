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
  "2": [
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
  "3": [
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
  "6": [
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
  "8": [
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
 "hook": "So today, we're going to sort numbers into their families and learn the language of sets. And by the end, you'll be able to break any whole number into primes, find a highest common factor in seconds, and fill in a Venn diagram with three circles. Here's a question to start with. Can every number be written as a fraction? It turns out the answer is no. More than two thousand years ago, Greek mathematicians proved that the square root of two can never be written as one whole number over another.",
 "ideas": [
  "So what kinds of number are there? Well, the natural numbers are the counting numbers: one, two, three, and on for ever. Add zero and the negative whole numbers, and you've got the integers. Square numbers come from multiplying a whole number by itself, so one, four, nine, sixteen. Cube numbers use it three times: one, eight, twenty seven, sixty four. You'll also need to read big numbers in words, so six billion is a six followed by nine zeros.",
  "Have a look at twelve. Its factors are the numbers that divide into it exactly: one, two, three, four, six and twelve. Its multiples are its times table: twelve, twenty four, thirty six, and so on. A prime number has exactly two factors, one and itself, so two, three, five, seven and eleven are all prime. But here's the catch. One has only one factor, so one is not prime, and two is the only even prime.",
  "Why do primes matter so much? Well, they're the building blocks of every whole number. Keep dividing by the smallest prime that works, two, then three, then five, and write what's left as a product. Three hundred and sixty becomes two cubed, times three squared, times five. And here's the remarkable part. No other set of primes multiplies to give three hundred and sixty, so every whole number has exactly one prime factorisation.",
  "Once both numbers are written as products of primes, the highest common factor takes only the primes they share, each to the lower power. The lowest common multiple takes every prime that appears in either number, each to the higher power. Have a look at the Venn diagram for sixty and seventy two. They share two times two times three, so the overlap gives an HCF of twelve. Multiply everything in both circles, five times twelve times six, and you get an LCM of three hundred and sixty.",
  "So which numbers can be written as fractions? A rational number is one integer divided by another, as long as the bottom isn't zero. Every terminating decimal is rational, and so is every recurring decimal, even nought point three recurring, which is one third. But the square root of two and pi are irrational. Their decimals go on for ever without repeating, so no fraction is exactly equal to them. That's why twenty two sevenths is only an approximation to pi.",
  "What's a reciprocal? Well, it's one divided by the number. The reciprocal of five is one fifth, and the reciprocal of two thirds is three halves: you just turn the fraction upside down. Multiply any number by its reciprocal and you always get one. That feels pretty reasonable, since five times one fifth is one. But zero has no reciprocal, because you can't divide by zero.",
  "Sets are just collections, and the notation is compact. The union of A and B, written with a cup, is everything in either set. The intersection, an upside down cup, is only what's in both. A dash means the complement, everything outside the set, and n of A counts how many elements A has. The curly E is the universal set, everything we're talking about, and the empty set has nothing in it at all. Finally, a rounded E means is an element of, and the subset sign means every element of one set is also in the other.",
  "Sometimes a set is too big to list, so we describe it with a rule instead. Have a look at this one: the set of x such that x is an integer, and x is at least two but less than seven. Read the colon as such that. So the elements are two, three, four, five and six. Seven isn't an element, because the rule says less than seven, and we write that with a crossed out element sign. In the same way, a crossed out subset sign means at least one element of A is missing from B.",
  "So how do you fill in a Venn diagram from a word problem? Always start in the middle. Put the number that's in both sets into the intersection first. Then subtract it to find what goes in the rest of each circle. Finally, take everything you've placed away from the total to find what lies outside both. The board shows thirty students, where eighteen study French, twelve study German and five study both: that's thirteen, five, seven, and five outside.",
  "What about three sets? The diagram now has eight regions, so it's easy to count someone twice. The rule is the same as before, just with one more layer. Start in the very centre, the part in all three sets. Then fill the three regions in exactly two sets, taking off the centre each time. Next come the parts in only one set, and last of all the region outside every circle. Check at the end that all eight regions add up to the total."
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
  },
  {
   "q": "List the elements of the set $\\{x : x \\text{ is a prime number},\\ 10 < x < 30\\}$.",
   "steps": [
    "\\text{Check each integer from } 11 \\text{ to } 29",
    "11,\\ 13,\\ 17,\\ 19,\\ 23,\\ 29 \\text{ have exactly two factors}",
    "\\{11, 13, 17, 19, 23, 29\\}"
   ],
   "a": "\\{11, 13, 17, 19, 23, 29\\}",
   "say": [
    "The rule says more than ten and less than thirty, so check every whole number from eleven to twenty nine.",
    "Only eleven, thirteen, seventeen, nineteen, twenty three and twenty nine have exactly two factors.",
    "So those six primes are the elements of the set."
   ]
  },
  {
   "q": "Of $40$ students, $20$ take art ($A$), $18$ take biology ($B$) and $15$ take chemistry ($C$). $4$ take all three, $7$ take $A$ and $B$, $6$ take $B$ and $C$, and $5$ take $A$ and $C$. How many take none of the three?",
   "steps": [
    "A \\cap B \\cap C = 4",
    "\\text{exactly two: } 7 - 4 = 3,\\ \\ 6 - 4 = 2,\\ \\ 5 - 4 = 1",
    "\\text{only } A = 20 - 4 - 3 - 1 = 12",
    "\\text{only } B = 18 - 4 - 3 - 2 = 9,\\ \\ \\text{only } C = 15 - 4 - 2 - 1 = 8",
    "4 + 3 + 2 + 1 + 12 + 9 + 8 = 39",
    "40 - 39 = 1"
   ],
   "a": "1",
   "say": [
    "Start in the centre: four students take all three.",
    "The seven who take art and biology include those four, so three take exactly those two. In the same way, two take exactly biology and chemistry, and one takes exactly art and chemistry.",
    "Art only is twenty, take away four, three and one, which leaves twelve.",
    "Biology only is nine, and chemistry only is eight.",
    "Add all seven regions inside the circles: thirty nine.",
    "So one student out of forty takes none of the three."
   ]
  }
 ]
});
