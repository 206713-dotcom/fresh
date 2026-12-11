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
 "hook": "A straight line can be described completely by a short equation. Two numbers in that equation tell you how steep the line is and where it crosses the y axis. This lesson reads those numbers, finds equations from graphs, and finds lines that are parallel to each other.",
 "ideas": [
  "In the equation y equals m x plus c, the number m in front of x is the gradient, and the number c on its own is the y intercept, where the line crosses the y axis. So y equals six x plus three has a gradient of six and crosses the y axis at nought, three. Take the sign with the number: in y equals five minus two x, the gradient is minus two.",
  "To find the equation of a line from its graph, first read where it crosses the y axis. That number is c. Then count the rise and the run between two grid points on the line to get the gradient m. Put both into y equals m x plus c.",
  "Some lines have even simpler equations. A vertical line has the equation x equals a number, because every point on it has the same x coordinate. A horizontal line has the equation y equals a number. So x equals four is vertical, and y equals minus two is horizontal.",
  "Parallel lines have the same gradient. To find a line parallel to y equals four x minus one through the point one, minus three, keep the gradient four. Then put the point into y equals four x plus c: minus three equals four plus c, so c is minus seven, and the line is y equals four x minus seven."
 ],
 "examples": [
  {
   "q": "Write down the gradient and the $y$-intercept of $y = 6x + 3$.",
   "steps": [
    "y = mx + c \\text{ with } m = 6, \\ c = 3"
   ],
   "a": "\\text{gradient } 6, \\ y\\text{-intercept } 3"
  },
  {
   "q": "Write down the gradient of the line $y = 5 - 2x$.",
   "steps": [
    "y = 5 - 2x \\text{ is the same line as } y = -2x + 5",
    "\\text{The number multiplying } x \\text{ is } -2"
   ],
   "a": "-2"
  },
  {
   "q": "A line crosses the $y$-axis at $(0, -1)$ and passes through the grid point $(2, 3)$. Find its equation.",
   "steps": [
    "c = -1",
    "\\text{From } (0, -1) \\text{ to } (2, 3): \\text{ up } 4, \\text{ across } 2, \\text{ so } m = 2",
    "y = 2x - 1"
   ],
   "a": "y = 2x - 1"
  },
  {
   "q": "Write down the equation of the vertical line through $(4, 7)$.",
   "steps": [
    "\\text{Every point on a vertical line has the same } x\\text{-coordinate}",
    "x = 4"
   ],
   "a": "x = 4"
  },
  {
   "q": "Find the equation of the line parallel to $y = 4x - 1$ that passes through $(1, -3)$.",
   "steps": [
    "\\text{Parallel, so } m = 4",
    "-3 = 4 \\times 1 + c",
    "c = -7",
    "y = 4x - 7"
   ],
   "a": "y = 4x - 7"
  }
 ]
});
