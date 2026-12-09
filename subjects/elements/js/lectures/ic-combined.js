/* Elements lecture: Combined events (Cambridge IGCSE 0580 Core, C8.3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-combined",
 "viz": [
  "tree",
  {
   "p": [
    0.6,
    0.6,
    0.6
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
    "side": true
   }
  ],
  "1": [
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
  "2": [
   "venn",
   {
    "n": [
     8,
     6,
     10,
     6
    ],
    "l": [
     "S",
     "R"
    ]
   }
  ],
  "3": [
   "tree",
   {
    "p": [
     0.4,
     0.3,
     0.3
    ],
    "l": [
     "R",
     "B",
     "R",
     "B"
    ]
   }
  ],
  "4": [
   "tree",
   {
    "p": [
     0.6,
     0.6,
     0.6
    ],
    "l": [
     "R",
     "B",
     "R",
     "B"
    ]
   }
  ]
 },
 "hook": "Often two things happen together: two dice are rolled, or two counters are taken one after the other. This lecture finds probabilities of combined events with sample space diagrams, Venn diagrams and tree diagrams, always with replacement.",
 "ideas": [
  "When two things happen, such as rolling two dice, list every possible outcome in a sample space diagram. Two dice give six times six, which is thirty six, equally likely outcomes.",
  "To find a probability from a sample space diagram, count the outcomes you want and divide by the total. A total of seven appears six times out of thirty six, so its probability is six thirty sixths, which is one sixth.",
  "A Venn diagram shows how many are in each group, how many are in both, and how many are in neither. Add the numbers in the regions you want, and divide by the total of all the numbers, remembering the number outside both circles.",
  "A tree diagram shows one event and then another. The outcomes go at the ends of the branches and the probabilities beside them. Multiply along the branches to find the probability of one route, then add the routes that give what you want. Each pair of branches adds up to one.",
  "With replacement, the first item goes back before the second is chosen, so the probabilities on the second branches are the same as on the first. From three red and two blue counters, the probability of two reds is three fifths times three fifths, which is nine twenty fifths."
 ],
 "examples": [
  {
   "q": "A fair coin is thrown and a fair dice is rolled. Find the probability of a head and a six.",
   "steps": [
    "2 \\times 6 = 12 \\text{ equally likely outcomes, and only (H, 6) is wanted}",
    "\\tfrac12 \\times \\tfrac16 = \\tfrac{1}{12}"
   ],
   "a": "\\tfrac{1}{12}"
  },
  {
   "q": "Two fair dice are rolled and the scores are added. Find the probability that the total is $10$.",
   "steps": [
    "36 \\text{ outcomes in the sample space diagram}",
    "(4, 6),\\ (5, 5),\\ (6, 4): \\ 3 \\text{ outcomes}",
    "\\tfrac{3}{36} = \\tfrac{1}{12}"
   ],
   "a": "\\tfrac{1}{12}"
  },
  {
   "q": "In a club of $30$ members, $8$ swim only, $6$ swim and run, $10$ run only and $6$ do neither. A member is chosen at random. Find the probability that the member swims or runs or both.",
   "steps": [
    "8 + 6 + 10 = 24",
    "\\tfrac{24}{30} = \\tfrac45"
   ],
   "a": "\\tfrac45"
  },
  {
   "q": "A bag has $3$ red and $2$ blue counters. A counter is taken, replaced, and a second counter is taken. Find the probability that the two counters are different colours.",
   "steps": [
    "\\text{red then blue: } \\tfrac35 \\times \\tfrac25 = \\tfrac{6}{25}",
    "\\text{blue then red: } \\tfrac25 \\times \\tfrac35 = \\tfrac{6}{25}",
    "\\tfrac{6}{25} + \\tfrac{6}{25} = \\tfrac{12}{25}"
   ],
   "a": "\\tfrac{12}{25}"
  },
  {
   "q": "The probability that a bus is late on any day is $0.15$, independently of other days. Find the probability that it is late on at least one of two days.",
   "steps": [
    "\\text{not late on either day: } 0.85 \\times 0.85 = 0.7225",
    "1 - 0.7225 = 0.2775"
   ],
   "a": "0.2775"
  },
  {
   "q": "Spinner $A$ lands on red with probability $0.4$ and spinner $B$ with probability $0.3$. Both are spun. Find the probability that they land on the same colour.",
   "steps": [
    "\\text{both red: } 0.4 \\times 0.3 = 0.12",
    "\\text{both blue: } 0.6 \\times 0.7 = 0.42",
    "0.12 + 0.42 = 0.54"
   ],
   "a": "0.54"
  }
 ]
});
