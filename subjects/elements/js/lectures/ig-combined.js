/* Elements lecture: Combined events (Cambridge IGCSE 0580, E8.3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-combined",
 "viz": [
  "tree",
  {
   "p": [
    0.625,
    0.571,
    0.714
   ],
   "l": [
    "R",
    "B",
    "R",
    "B"
   ]
  }
 ],
 "iv": {
  "0": [
   "table",
   {
    "h": [
     "+",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6"
    ],
    "r": [
     [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7"
     ],
     [
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8"
     ],
     [
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
     ],
     [
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ],
     [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11"
     ],
     [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
     ]
    ],
    "side": true,
    "hl": [
     [
      0,
      6
     ],
     [
      1,
      5
     ],
     [
      2,
      4
     ],
     [
      3,
      3
     ],
     [
      4,
      2
     ],
     [
      5,
      1
     ]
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
     12,
     8,
     10,
     10
    ]
   }
  ]
 },
 "hook": "So today, we're going to work out the chances of two or more things happening together. And by the end, you'll be able to use sample spaces, Venn diagrams and tree diagrams to find any combined probability, with or without replacement. Here's a puzzle. If you flip a coin twice, what's the chance of getting at least one head? It isn't a half, and it isn't one. List all the possibilities, and you'll see it's three quarters.",
 "ideas": [
  "When two things happen together, like rolling two dice, how do you see every possibility? Draw a sample space diagram, a grid with one dice across the top and the other down the side. Have a look at the table on the board: thirty six cells, all equally likely. The highlighted ones are the totals of seven, and there are six of them. So the probability of a total of seven is six thirty sixths, which is one sixth.",
  "Independent events don't affect each other, like flipping a coin and rolling a dice. The probability of both happening is the product of their probabilities. So the chance of a head and a six is a half times a sixth, which is one twelfth. That feels pretty reasonable, because a head happens half the time, and a six in one sixth of those. So for and, multiply.",
  "Mutually exclusive events can't happen at the same time, like rolling a two and rolling a five with one dice. The probability of one or the other is the sum of their probabilities: a sixth plus a sixth, a third. But be careful. You can only add like this when the events can't overlap. So for or, with no overlap, add.",
  "Venn diagrams work for probability too. The overlap, A intersection B, gives the probability that both happen. The union, A union B, is everything in A or B or both. Have a look at the board. Out of forty, the overlap holds eight, so the probability of A intersection B is eight fortieths, a fifth. Everything inside the two circles adds up to thirty, so the probability of A union B is three quarters.",
  "For several stages, draw a tree diagram. The outcomes go at the ends of the branches, and the probabilities go along them. Multiply along each path to get the probability of that whole route. If several routes give the outcome you want, add their probabilities. And a quick check: all the routes together should add up to one.",
  "Here's a twist. Without replacement, the second probabilities change. With five red and three blue counters, the first red has a chance of five eighths. But now there's one fewer counter in the bag, and one fewer red. So the second red has a chance of four sevenths, and two reds is five eighths times four sevenths, which is five fourteenths."
 ],
 "examples": [
  {
   "q": "A coin is flipped and a dice is rolled. Find the probability of a head and a six.",
   "steps": [
    "\\text{Independent events: multiply}",
    "\\tfrac12 \\times \\tfrac16 = \\tfrac{1}{12}"
   ],
   "a": "\\tfrac1{12}"
  },
  {
   "q": "A bag has $5$ red and $3$ blue counters. Two are taken without replacement. Find the probability of one of each colour.",
   "steps": [
    "P(RB) = \\tfrac58 \\times \\tfrac37 = \\tfrac{15}{56}",
    "P(BR) = \\tfrac38 \\times \\tfrac57 = \\tfrac{15}{56}",
    "P = \\tfrac{30}{56} = \\tfrac{15}{28}"
   ],
   "a": "\\tfrac{15}{28}"
  },
  {
   "q": "It rains on any given day with probability $0.3$, independently. Find the probability that it rains on at least one of three days.",
   "steps": [
    "P(\\text{no rain on all three}) = 0.7^3 = 0.343",
    "P(\\text{at least one}) = 1 - 0.343 = 0.657"
   ],
   "a": "0.657"
  },
  {
   "q": "Two fair spinners are spun: one is numbered $1$ to $3$ and the other $1$ to $4$. The two scores are multiplied. Find the probability that the product is even.",
   "steps": [
    "3 \\times 4 = 12 \\text{ equally likely outcomes}",
    "\\text{odd product only if both odd: } \\{1, 3\\} \\times \\{1, 3\\} = 4 \\text{ outcomes}",
    "\\text{even: } 12 - 4 = 8",
    "P(\\text{even}) = \\tfrac{8}{12} = \\tfrac23"
   ],
   "a": "\\tfrac23",
   "say": [
    "A sample space grid has three rows and four columns, so twelve equally likely outcomes.",
    "A product is odd only when both scores are odd, one or three on each spinner, which is four outcomes.",
    "So eight outcomes give an even product.",
    "The probability is eight twelfths, which is two thirds."
   ]
  },
  {
   "q": "In a class of $30$, $18$ like tea, $15$ like coffee and $7$ like both. A student is chosen at random. Find $P(T \\cup C)$.",
   "steps": [
    "\\text{tea only} = 18 - 7 = 11,\\ \\ \\text{coffee only} = 15 - 7 = 8",
    "n(T \\cup C) = 11 + 7 + 8 = 26",
    "P(T \\cup C) = \\tfrac{26}{30} = \\tfrac{13}{15}"
   ],
   "a": "\\tfrac{13}{15}",
   "say": [
    "Fill the Venn diagram from the middle: seven like both, so eleven like only tea and eight like only coffee.",
    "Everyone in either circle is eleven plus seven plus eight, twenty six.",
    "So the probability of tea or coffee or both is twenty six thirtieths, thirteen fifteenths."
   ]
  }
 ]
});
