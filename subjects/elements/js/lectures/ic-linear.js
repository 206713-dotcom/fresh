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
 "hook": "So today, we're going to turn words into equations and then solve them. And by the end, you'll be able to solve linear equations, solve two equations at once, and rearrange a formula to make any letter the subject. Here's a bit of history. The equals sign was invented in 1557 by a Welsh mathematician called Robert Recorde. He said nothing could be more equal than two parallel lines of the same length. Every equation you'll ever write still uses his two little lines.",
 "ideas": [
  "How do you turn words into algebra? Pick a letter for the unknown, then follow the words. A number two more than n is n plus two, and three times n, take away five, is three n minus five. I multiply a number by three, add four, and get ten becomes three x plus four equals ten. Formulas work the same way. If tickets cost eight dollars each plus a three dollar fee, the cost is C equals eight n plus three.",
  "So how do you solve a linear equation? Do the same thing to both sides, every time. If there are brackets, expand them first, then get the letters on one side and the numbers on the other. For five minus two x equals three, times x plus seven, the right hand side expands to three x plus twenty one. Add two x to both sides and take away twenty one, so minus sixteen equals five x. That gives x equals minus three point two, and yes, answers can be negative or decimals.",
  "What about two equations with two unknowns? Make the number in front of one letter the same in both equations. Then, if the signs are the same, subtract; if they're different, add. Have a look at the graph: the two lines cross at one point, and that point is the solution. Solve for the letter that's left. Then substitute it back into either equation to find the other one.",
  "How do word problems give simultaneous equations? Each fact becomes one equation. Three pens and two rulers cost four dollars twenty, so three p plus two r equals four point two. If two pens and one ruler cost two dollars sixty, that's two p plus r equals two point six. Two facts and two unknowns, so now you can solve them. And once you have p and r, check them in the words of the question, not just in your equations.",
  "And changing the subject? Undo the operations in reverse order, doing the same to both sides. In v equals u plus a t, the t was multiplied by a, and then u was added. So take away u first, which gives v minus u equals a t. Then divide by a. So t equals v minus u, all over a."
 ],
 "examples": [
  {
   "q": "Write an expression for a number that is $5$ less than $3$ times $n$.",
   "steps": [
    "3 \\text{ times } n \\text{ is } 3n",
    "5 \\text{ less than that is } 3n - 5"
   ],
   "a": "3n - 5",
   "say": [
    "Three times n is three n.",
    "Five less than that means take five away: three n minus five."
   ]
  },
  {
   "q": "Tickets cost &#36;8 each, and there is a booking fee of &#36;3 for the whole order. Write a formula for the total cost, $C$ dollars, of $n$ tickets, and use it to find $n$ when $C = 51$.",
   "steps": [
    "C = 8n + 3",
    "8n + 3 = 51",
    "8n = 48,\\quad n = 6"
   ],
   "a": "C = 8n + 3,\\ n = 6",
   "say": [
    "Each ticket adds eight dollars, and the fee is added once: C equals eight n plus three.",
    "Put fifty one in for C.",
    "Take away three to get forty eight, then divide by eight: six tickets."
   ]
  },
  {
   "q": "Solve $3x + 4 = 10$.",
   "steps": [
    "3x = 10 - 4 = 6",
    "x = 6 \\div 3 = 2"
   ],
   "a": "x = 2",
   "say": [
    "Take four from both sides: three x equals six.",
    "Divide both sides by three: x equals two."
   ]
  },
  {
   "q": "Solve $5 - 2x = 3(x + 7)$.",
   "steps": [
    "5 - 2x = 3x + 21",
    "5 - 21 = 3x + 2x \\Rightarrow -16 = 5x",
    "x = -3.2"
   ],
   "a": "x = -3.2",
   "say": [
    "Expand the bracket on the right: three x plus twenty one.",
    "Get the x terms together: add two x and take away twenty one on both sides, so minus sixteen equals five x.",
    "Divide by five: x equals minus three point two."
   ]
  },
  {
   "q": "Solve the simultaneous equations $3x + 2y = 16$ and $x + 2y = 8$.",
   "steps": [
    "\\text{Both have } +2y \\text{: subtract}",
    "2x = 8 \\Rightarrow x = 4",
    "4 + 2y = 8 \\Rightarrow y = 2"
   ],
   "a": "x = 4,\\ y = 2",
   "say": [
    "Both equations have plus two y, with the same sign, so subtract them.",
    "That leaves two x equals eight, so x is four.",
    "Put x equals four back in: four plus two y equals eight, so y is two."
   ]
  },
  {
   "q": "Make $t$ the subject of $v = u + at$.",
   "steps": [
    "v - u = at",
    "t = \\dfrac{v - u}{a}"
   ],
   "a": "t = \\dfrac{v - u}{a}",
   "say": [
    "Take u away from both sides.",
    "Then divide both sides by a."
   ]
  }
 ]
});
