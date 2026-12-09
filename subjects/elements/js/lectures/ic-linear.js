/* Elements lecture: Equations, formulas and simultaneous equations (Cambridge IGCSE 0580 Core, C2.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-linear",
 "viz": [
  "plot",
  {
   "f": [
    "(16-3x)/2",
    "(8-x)/2"
   ],
   "x": [
    -1,
    7
   ],
   "y": [
    -2,
    8
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     4,
     2,
     "(4, 2)"
    ]
   ]
  }
 ],
 "iv": {
  "1": [
   "table",
   {
    "h": [
     "step",
     "equation"
    ],
    "r": [
     [
      "start",
      "5 − 2x = 3(x + 7)"
     ],
     [
      "expand",
      "5 − 2x = 3x + 21"
     ],
     [
      "collect",
      "−16 = 5x"
     ],
     [
      "divide",
      "x = −3.2"
     ]
    ],
    "hl": [
     [
      3,
      1
     ]
    ]
   }
  ],
  "4": [
   "table",
   {
    "h": [
     "step",
     "formula"
    ],
    "r": [
     [
      "start",
      "v = u + at"
     ],
     [
      "subtract u",
      "v − u = at"
     ],
     [
      "divide by a",
      "t = (v − u) ÷ a"
     ]
    ],
    "hl": [
     [
      2,
      1
     ]
    ]
   }
  ]
 },
 "hook": "An equation is a balance: whatever you do to one side, you must do to the other. This lecture turns words into algebra, solves linear equations, solves two equations at the same time, and rearranges formulas.",
 "ideas": [
  "Turn words into algebra one phrase at a time. Two more than n is n plus two. Three times a number, add four, is three x plus four. If the result is ten, you have the equation three x plus four equals ten.",
  "To solve a linear equation, expand any brackets, collect the letter terms on one side and the numbers on the other, then divide. The answer does not have to be a whole number.",
  "With two equations and two letters, make the number in front of one letter the same in both equations. If the signs are the same, subtract the equations; if they are different, add them. That letter disappears. Solve for the other letter, then substitute back.",
  "In a problem in words, choose a letter for each unknown and write one equation for each fact. Three pens and two rulers costing four dollars twenty becomes three p plus two r equals four point two.",
  "To change the subject of a formula, undo what has been done to the new subject, in reverse order. From v equals u plus a t, subtract u, then divide by a, so t equals v minus u, all over a."
 ],
 "examples": [
  {
   "q": "Write an expression for a number that is $5$ less than $3$ times $n$.",
   "steps": [
    "3 \\text{ times } n \\text{ is } 3n",
    "5 \\text{ less than that is } 3n - 5"
   ],
   "a": "3n - 5"
  },
  {
   "q": "Solve $3x + 4 = 10$.",
   "steps": [
    "3x = 10 - 4 = 6",
    "x = 6 \\div 3 = 2"
   ],
   "a": "x = 2"
  },
  {
   "q": "Solve $5 - 2x = 3(x + 7)$.",
   "steps": [
    "5 - 2x = 3x + 21",
    "5 - 21 = 3x + 2x \\Rightarrow -16 = 5x",
    "x = -3.2"
   ],
   "a": "x = -3.2"
  },
  {
   "q": "Solve the simultaneous equations $3x + 2y = 16$ and $x + 2y = 8$.",
   "steps": [
    "\\text{Both have } +2y \\text{: subtract}",
    "2x = 8 \\Rightarrow x = 4",
    "4 + 2y = 8 \\Rightarrow y = 2"
   ],
   "a": "x = 4,\\ y = 2"
  },
  {
   "q": "Make $t$ the subject of $v = u + at$.",
   "steps": [
    "v - u = at",
    "t = \\dfrac{v - u}{a}"
   ],
   "a": "t = \\dfrac{v - u}{a}"
  }
 ]
});
