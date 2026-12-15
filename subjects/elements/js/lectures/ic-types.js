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
  ],
  "5": [
   "line",
   {
    "a": 0,
    "b": 7,
    "seg": [
     2,
     5,
     true,
     true
    ]
   }
  ]
 },
 "hook": "So today, we're going to sort numbers into families and take whole numbers apart into primes. And by the end, you'll be able to find a highest common factor in seconds and fill in a Venn diagram without counting anyone twice. Here's something to start with. Around three hundred BC, the Greek mathematician Euclid proved that the primes never run out: however far you count, there's always another one. And primes are the building blocks that every whole number is made from. So let's meet the families first.",
 "ideas": [
  "So what counts as a natural number? Natural numbers are the counting numbers: one, two, three, and on forever. Integers are all the whole numbers, so they include zero and the negatives too, like minus four. Have a look at the number line: every whole number on it, positive, zero or negative, is an integer. You'll also need to switch between words and figures. Six billion is a six followed by nine zeros, and ten thousand and seven is written one, zero, zero, zero, seven.",
  "Now, what makes a number prime? A prime has exactly two factors: one and itself. So two, three, five and seven are prime. But here's the catch: one is not prime, because it only has one factor. Square numbers come from a number times itself, like nine and sixteen, and cube numbers from a number used three times, like eight and twenty seven. Have a look at this factor tree for seventy two. Keep splitting until every branch ends in a prime, and you get two cubed times three squared.",
  "So what's the highest common factor? It's the biggest number that divides into both of your numbers. And the lowest common multiple is the smallest number that both of them divide into. Take twelve and eighteen. Six divides both, and nothing bigger does, so the highest common factor is six. Thirty six is the first number in both times tables, so that's the lowest common multiple. Have a look at the Venn diagram: the shared primes in the middle multiply to the highest common factor, and everything in the diagram multiplies to the lowest common multiple.",
  "Which numbers are rational? Any number you can write as one integer over another. So nought point seven five is rational, because it's three quarters. But here's the surprising part. The square root of two and pi can never be written exactly as a fraction, however hard you try, so they're irrational. And the reciprocal? That's one divided by the number. The reciprocal of five is one fifth, and the reciprocal of two thirds is three over two: just flip the fraction.",
  "So how do we talk about sets? A set is a collection of elements, and n of A counts how many elements A has. The union of A and B is everything in A or B or both. The intersection is only what's in both. A dash means the complement, everything that's not in A, and the universal set holds everything we're looking at. Have a look at this Venn diagram: fill in the overlap first, then the rest of each circle, then the number outside both.",
  "And how do you describe a set without listing it? Write a rule inside curly brackets, and read it as: the set of all x such that, then the rule. So the set of all x such that x is a natural number is just one, two, three, and so on. Have a look at the number line. The set of all x such that x is between two and five, ends included, is every number from two to five, fractions as well. But watch the words: if the rule says x is an integer, you only take the whole numbers."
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
   "a": "2^3 \\times 3^2",
   "say": [
    "Seventy two is even, so start with two times thirty six.",
    "Thirty six is two times eighteen, and eighteen is two times nine.",
    "Nine isn't even, but it's three times three.",
    "Collect the primes: three twos and two threes, so two cubed times three squared."
   ]
  },
  {
   "q": "Find the HCF and the LCM of $12$ and $18$.",
   "steps": [
    "12 = 2^2 \\times 3,\\quad 18 = 2 \\times 3^2",
    "\\text{HCF} = 2 \\times 3 = 6",
    "\\text{LCM} = 2^2 \\times 3^2 = 36"
   ],
   "a": "\\text{HCF} = 6,\\ \\text{LCM} = 36",
   "say": [
    "First, write both numbers as products of primes.",
    "The highest common factor takes the primes they share, a two and a three, so it's six.",
    "The lowest common multiple takes the highest power of each prime, two squared times three squared, which is thirty six."
   ]
  },
  {
   "q": "From the list $\\sqrt9,\\ \\sqrt{10},\\ 0.4,\\ \\pi,\\ -5$, write down the irrational numbers.",
   "steps": [
    "\\sqrt9 = 3 \\text{ is rational}",
    "0.4 = \\tfrac25 \\text{ and } -5 = \\tfrac{-5}{1} \\text{ are rational}",
    "\\sqrt{10} \\text{ and } \\pi \\text{ cannot be written as fractions}"
   ],
   "a": "\\sqrt{10},\\ \\pi",
   "say": [
    "The square root of nine is exactly three, so that one's rational.",
    "Nought point four is two fifths, and minus five is minus five over one, so both of those are rational.",
    "But the square root of ten and pi can't be written as fractions, so they're the irrational ones."
   ]
  },
  {
   "q": "$\\mathscr E = \\{1, 2, \\dots, 10\\}$, $A = \\{\\text{even numbers}\\}$, $B = \\{\\text{multiples of } 3\\}$. List the elements in both $A$ and $B$, and find how many elements are in $A$ or $B$ or both.",
   "steps": [
    "A = \\{2, 4, 6, 8, 10\\},\\quad B = \\{3, 6, 9\\}",
    "A \\cap B = \\{6\\}",
    "n(A \\cup B) = 5 + 3 - 1 = 7"
   ],
   "a": "A \\cap B = \\{6\\},\\ n(A \\cup B) = 7",
   "say": [
    "Start by listing both sets: the even numbers up to ten, and the multiples of three.",
    "Only six is in both, so the intersection is just six.",
    "For the union, count five plus three, then take away the one we counted twice, which gives seven."
   ]
  },
  {
   "q": "$\\mathscr E$ is the set of integers from $1$ to $12$, and $A = \\{x : x \\text{ is a factor of } 12\\}$. List the elements of $A$, find $n{(A)}$, and list the elements of $A'$.",
   "steps": [
    "\\mathscr E = \\{1, 2, 3, \\dots, 12\\}",
    "A = \\{1, 2, 3, 4, 6, 12\\}",
    "n(A) = 6",
    "A' = \\{5, 7, 8, 9, 10, 11\\}"
   ],
   "a": "n{(A)} = 6,\\ A' = \\{5, 7, 8, 9, 10, 11\\}",
   "say": [
    "First, read the universal set: the integers from one to twelve, ends included.",
    "The factors of twelve are one, two, three, four, six and twelve.",
    "That's six elements, so n of A is six.",
    "The complement is everything else in the universal set: five, seven, eight, nine, ten and eleven."
   ]
  },
  {
   "q": "In a class of $30$ students, $15$ play football, $13$ play tennis and $5$ play both. How many play neither?",
   "steps": [
    "\\text{Both: } 5",
    "\\text{football only} = 15 - 5 = 10,\\quad \\text{tennis only} = 13 - 5 = 8",
    "\\text{neither} = 30 - (10 + 5 + 8) = 7"
   ],
   "a": "7",
   "say": [
    "Start with the overlap: five play both.",
    "So ten play only football, and eight play only tennis.",
    "Everyone in the circles adds up to twenty three, and thirty take away twenty three leaves seven."
   ]
  }
 ]
});
