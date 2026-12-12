/* Elements lecture: Coordinates, straight-line graphs and gradient (Cambridge IGCSE 0580 Core, C3.1–C3.3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-lines",
 "viz": [
  "plot",
  {
   "f": [
    "2x-1"
   ],
   "x": [
    -2,
    5
   ],
   "y": [
    -4,
    8
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     1,
     1,
     "A(1, 1)"
    ],
    [
     3,
     5,
     "B(3, 5)"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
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
    "pts": [
     [
      3,
      2,
      "(3, 2)"
     ],
     [
      -3,
      2,
      "(−3, 2)"
     ],
     [
      -2,
      -4,
      "(−2, −4)"
     ],
     [
      4,
      -1,
      "(4, −1)"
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
    "pts": [
     [
      0,
      -1,
      "(0, −1)"
     ],
     [
      1,
      1,
      "(1, 1)"
     ],
     [
      2,
      3,
      "(2, 3)"
     ]
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "2x-1"
    ],
    "x": [
     -1,
     5
    ],
    "y": [
     -2,
     9
    ],
    "sx": 1,
    "sy": 1,
    "poly": true,
    "pts": [
     [
      1,
      1,
      "A"
     ],
     [
      4,
      1,
      "across 3"
     ],
     [
      4,
      7,
      "up 6"
     ]
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "2x+1",
     "-x+3",
     "2"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -4,
     6
    ],
    "sx": 1,
    "sy": 1,
    "step": [
     1,
     2,
     3,
     3,
     3
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "5x+5"
    ],
    "x": [
     0,
     6
    ],
    "y": [
     0,
     40
    ],
    "sx": 1,
    "sy": 5
   }
  ]
 },
 "hook": "Every point on a flat grid can be named with two numbers, and every straight line has a steepness you can count. This lesson is about reading and plotting coordinates, drawing straight-line graphs from a table of values, and finding the gradient of a line by counting squares.",
 "ideas": [
  "A point is written as two numbers in a bracket. The first number tells you how far across to go, and the second how far up or down. Negative numbers go left or down. So the point minus three, two is three to the left of the origin and two up. Remember: along the corridor, then up the stairs.",
  "To draw a straight-line graph, make a table of values. Choose some values of x, such as nought, one and two, and work out y for each one. For y equals two x minus one, they give minus one, one and three. Plot at least three points, so that a mistake shows up, then join them with a ruler.",
  "The gradient tells you how steep a line is. Pick two points where the line crosses grid corners. Count how many units it goes up, and how many units it goes across. Then divide the rise by the run. Up six and across three gives a gradient of six divided by three, which is two.",
  "Read the direction from left to right. A line going uphill has a positive gradient. A line going downhill has a negative gradient, so put a minus sign in front. A flat, horizontal line has a gradient of nought, and the steeper the line, the bigger the number.",
  "Always check the scale on each axis before you count. If one square across is one unit but one square up is five units, then counting squares gives the wrong answer. Count the units shown by the numbers on the axes, not the squares."
 ],
 "examples": [
  {
   "q": "Write down the coordinates of the point that is 4 units to the left of the origin and 3 units down.",
   "steps": [
    "\\text{Left is negative: } x = -4",
    "\\text{Down is negative: } y = -3"
   ],
   "a": "(-4, -3)"
  },
  {
   "q": "Complete the table of values for $y = 3x - 2$ for $x = -1, 0, 1, 2$.",
   "steps": [
    "x = -1: \\ y = 3 \\times (-1) - 2 = -5",
    "x = 0: \\ y = -2",
    "x = 1: \\ y = 1, \\quad x = 2: \\ y = 4"
   ],
   "a": "-5,\\ -2,\\ 1,\\ 4"
  },
  {
   "q": "A straight line passes through the grid points $(1, 1)$ and $(4, 7)$. Find its gradient.",
   "steps": [
    "\\text{Across: } 4 - 1 = 3 \\text{ units}",
    "\\text{Up: } 7 - 1 = 6 \\text{ units}",
    "\\text{gradient} = \\dfrac{6}{3} = 2"
   ],
   "a": "2"
  },
  {
   "q": "A straight line passes through the grid points $(-2, 4)$ and $(2, -2)$. Find its gradient.",
   "steps": [
    "\\text{Across: 4 units to the right}",
    "\\text{Down: 6 units, so the rise is } -6",
    "\\text{gradient} = \\dfrac{-6}{4} = -\\dfrac32"
   ],
   "a": "-\\tfrac32"
  },
  {
   "q": "On a graph, one square across is 1 unit and one square up is 5 units. A line goes up 4 squares for every 2 squares across. Find its gradient.",
   "steps": [
    "\\text{Rise} = 4 \\times 5 = 20 \\text{ units}",
    "\\text{Run} = 2 \\text{ units}",
    "\\text{gradient} = \\dfrac{20}{2} = 10"
   ],
   "a": "10"
  }
 ]
});
