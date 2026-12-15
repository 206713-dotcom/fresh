/* Elements lecture: Equations of lines and parallel lines (Cambridge IGCSE 0580 Core, C3.5–C3.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-lineq",
 "viz": [
  "plot",
  {
   "f": [
    "2x+1",
    "2x-3"
   ],
   "x": [
    -4,
    4
   ],
   "y": [
    -5,
    6
   ],
   "sx": 1,
   "sy": 1
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "2x+3"
    ],
    "x": [
     -4,
     3
    ],
    "y": [
     -3,
     8
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      0,
      3,
      "(0, 3)"
     ]
    ]
   }
  ],
  "1": [
   "plot",
   {
    "f": [
     "2x-1"
    ],
    "x": [
     -2,
     4
    ],
    "y": [
     -4,
     7
    ],
    "sx": 1,
    "sy": 1,
    "poly": true,
    "pts": [
     [
      0,
      -1,
      "c = −1"
     ],
     [
      2,
      -1,
      "across 2"
     ],
     [
      2,
      3,
      "up 4"
     ]
    ]
   }
  ],
  "2": [
   "plot",
   {
    "x": [
     -5,
     5
    ],
    "y": [
     -5,
     5
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     4
    ],
    "hl": [
     -2
    ],
    "pts": [
     [
      4,
      3,
      "x = 4"
     ],
     [
      -3,
      -2,
      "y = −2"
     ]
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "4x-1",
     "4x-7"
    ],
    "x": [
     -2,
     4
    ],
    "y": [
     -8,
     8
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      1,
      -3,
      "(1, −3)"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to read a straight line's equation and write equations for the lines we're given. And by the end, you'll be able to find the gradient and y intercept straight from y equals m x plus c, and find the equation of a parallel line. Think about a taxi fare. There's a fixed charge when you get in, plus a set amount for every kilometre. Plot the cost against the distance and you get a straight line: the fixed charge is where it starts, and the price per kilometre is how steep it is.",
 "ideas": [
  "So what do m and c tell you? In y equals m x plus c, m is the gradient and c is the y intercept, where the line crosses the y axis. So y equals six x plus three has gradient six, and crosses the y axis at nought, three. Have a look at the graph. Change c, and the line slides up or down. Change m, and it tilts.",
  "How do you find the equation from a graph? Read c first, where the line cuts the y axis. Then pick two grid points on the line and count the rise over the run for m. Put both into y equals m x plus c. So a line through nought, minus one that goes up two for every one across is y equals two x minus one. Always give the equation fully simplified.",
  "What about vertical and horizontal lines? Every point on a vertical line has the same x coordinate, so its equation is x equals a number. And every point on a horizontal line has the same y coordinate, so its equation is y equals a number. Have a look at the graph. Here's a common slip: x equals four is a vertical line, even though the four sits on the horizontal axis. Its gradient can't be found, while y equals a number has a gradient of zero.",
  "So how do you find a parallel line? Parallel lines have the same gradient. Have a look at the graph: the two lines never meet because they're equally steep. For the line parallel to y equals four x minus one through one, minus three, m is four. Put in x equals one and y equals minus three: minus three equals four plus c, so c is minus seven. The answer is y equals four x minus seven."
 ],
 "examples": [
  {
   "q": "Write down the gradient and the $y$-intercept of $y = 6x + 3$.",
   "steps": [
    "y = mx + c \\text{ with } m = 6, \\ c = 3"
   ],
   "a": "\\text{gradient } 6, \\ y\\text{-intercept } 3",
   "say": [
    "Match it to y equals m x plus c: the gradient m is six, and the y intercept c is three."
   ]
  },
  {
   "q": "Write down the gradient of the line $y = 5 - 2x$.",
   "steps": [
    "y = 5 - 2x \\text{ is the same line as } y = -2x + 5",
    "\\text{The number multiplying } x \\text{ is } -2"
   ],
   "a": "-2",
   "say": [
    "Rearrange it: y equals five minus two x is the same as y equals minus two x plus five.",
    "The number multiplying x is minus two, so that's the gradient, sign included."
   ]
  },
  {
   "q": "A line crosses the $y$-axis at $(0, -1)$ and passes through the grid point $(2, 3)$. Find its equation.",
   "steps": [
    "c = -1",
    "\\text{From } (0, -1) \\text{ to } (2, 3): \\text{ up } 4, \\text{ across } 2, \\text{ so } m = 2",
    "y = 2x - 1"
   ],
   "a": "y = 2x - 1",
   "say": [
    "The line crosses the y axis at minus one, so c is minus one.",
    "From nought, minus one, to two, three, it goes up four and across two, so m is two.",
    "So the equation is y equals two x minus one."
   ]
  },
  {
   "q": "Write down the equation of the vertical line through $(4, 7)$.",
   "steps": [
    "\\text{Every point on a vertical line has the same } x\\text{-coordinate}",
    "x = 4"
   ],
   "a": "x = 4",
   "say": [
    "Every point on a vertical line has the same x coordinate.",
    "So the line is x equals four."
   ]
  },
  {
   "q": "Find the equation of the line parallel to $y = 4x - 1$ that passes through $(1, -3)$.",
   "steps": [
    "\\text{Parallel, so } m = 4",
    "-3 = 4 \\times 1 + c",
    "c = -7",
    "y = 4x - 7"
   ],
   "a": "y = 4x - 7",
   "say": [
    "Parallel lines have the same gradient, so m is four.",
    "Put in the point one, minus three: minus three equals four times one, plus c.",
    "So c is minus seven.",
    "The equation is y equals four x minus seven."
   ]
  }
 ]
});
