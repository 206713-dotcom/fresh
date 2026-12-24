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
 "hook": "So today, we're going to find probabilities when two things happen together. And by the end, you'll be able to use sample space diagrams, Venn diagrams and tree diagrams, and you'll know when to multiply and when to add. Roll two dice and add the scores. Seven comes up more often than any other total. Why seven? By the end of this lesson, you'll be able to show exactly why.",
 "ideas": [
  "So how do you list every outcome of two events? Draw a sample space diagram, with one event along the top and the other down the side. Have a look at the grid for two dice. There are six times six, thirty six outcomes, and they're all equally likely. Fill in each square with what you need, like the total of the two scores.",
  "How do you use it? Count the squares you want and divide by the total. A total of seven comes up in six of the thirty six squares, along one diagonal. So its probability is six thirty sixths, which is one sixth. And that's why seven wins: no other total has a diagonal that long. A total of two only happens one way, a double one.",
  "What about a Venn diagram? Add the numbers in the regions you want, then divide by the total of all the numbers. Have a look at the diagram. That total includes the number outside both circles, because those people are in the survey too. And read the question's words carefully. A or B means anything in either circle, but A and B means the overlap only.",
  "So how does a tree diagram work? Each set of branches is one event, with the probabilities written beside the branches and the outcomes at the ends. Have a look at the tree. Multiply along the branches to get the probability of one path. Then, if several paths give what you want, add them. And each pair of branches from one point always adds up to one.",
  "What does with replacement mean? You put the first item back before taking the second, so nothing changes. The second set of branches has the same probabilities as the first. From three red and two blue counters, red then red is three fifths times three fifths, which is nine twenty fifths. Have a look at the tree: the same numbers on both stages. And here's a shortcut for at least one: it's one minus the probability of none."
 ],
 "examples": [
  {
   "q": "A fair coin is thrown and a fair dice is rolled. Find the probability of a head and a six.",
   "steps": [
    "2 \\times 6 = 12 \\text{ equally likely outcomes, and only (H, 6) is wanted}",
    "\\tfrac12 \\times \\tfrac16 = \\tfrac{1}{12}"
   ],
   "a": "\\tfrac{1}{12}",
   "say": [
    "There are two times six, twelve equally likely outcomes, and head with a six is the only one we want.",
    "So the probability is a half times a sixth, which is one twelfth."
   ]
  },
  {
   "q": "Two fair dice are rolled and the scores are added. Find the probability that the total is $10$.",
   "steps": [
    "36 \\text{ outcomes in the sample space diagram}",
    "(4, 6),\\ (5, 5),\\ (6, 4): \\ 3 \\text{ outcomes}",
    "\\tfrac{3}{36} = \\tfrac{1}{12}"
   ],
   "a": "\\tfrac{1}{12}",
   "say": [
    "The sample space diagram has thirty six outcomes.",
    "A total of ten comes from four and six, five and five, and six and four: three outcomes.",
    "Three out of thirty six is one twelfth."
   ]
  },
  {
   "q": "In a club of $30$ members, $8$ swim only, $6$ swim and run, $10$ run only and $6$ do neither. A member is chosen at random. Find the probability that the member swims or runs or both.",
   "steps": [
    "8 + 6 + 10 = 24",
    "\\tfrac{24}{30} = \\tfrac45"
   ],
   "a": "\\tfrac45",
   "say": [
    "Add everyone who swims, runs, or does both: eight plus six plus ten is twenty four.",
    "Twenty four out of thirty simplifies to four fifths."
   ]
  },
  {
   "q": "A bag has $3$ red and $2$ blue counters. A counter is taken, replaced, and a second counter is taken. Find the probability that the two counters are different colours.",
   "steps": [
    "\\text{red then blue: } \\tfrac35 \\times \\tfrac25 = \\tfrac{6}{25}",
    "\\text{blue then red: } \\tfrac25 \\times \\tfrac35 = \\tfrac{6}{25}",
    "\\tfrac{6}{25} + \\tfrac{6}{25} = \\tfrac{12}{25}"
   ],
   "a": "\\tfrac{12}{25}",
   "say": [
    "Red then blue: three fifths times two fifths is six twenty fifths.",
    "Blue then red: two fifths times three fifths is also six twenty fifths.",
    "Add the two paths: twelve twenty fifths."
   ]
  },
  {
   "q": "The probability that a bus is late on any day is $0.15$, independently of other days. Find the probability that it is late on at least one of two days.",
   "steps": [
    "\\text{not late on either day: } 0.85 \\times 0.85 = 0.7225",
    "1 - 0.7225 = 0.2775"
   ],
   "a": "0.2775",
   "say": [
    "Not late on either day is nought point eight five times nought point eight five, which is nought point seven two two five.",
    "At least once is one minus that: nought point two seven seven five."
   ]
  },
  {
   "q": "Spinner $A$ lands on red with probability $0.4$ and spinner $B$ with probability $0.3$. Both are spun. Find the probability that they land on the same colour.",
   "steps": [
    "\\text{both red: } 0.4 \\times 0.3 = 0.12",
    "\\text{both blue: } 0.6 \\times 0.7 = 0.42",
    "0.12 + 0.42 = 0.54"
   ],
   "a": "0.54",
   "say": [
    "Both red: nought point four times nought point three is nought point one two.",
    "Both blue: nought point six times nought point seven is nought point four two.",
    "Add them: nought point five four."
   ]
  }
 ]
});
