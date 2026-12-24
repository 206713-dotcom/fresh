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
 "hook": "So today, we're going to plot points, draw straight lines and measure how steep they are. And by the end, you'll be able to read coordinates in all four quadrants, draw a line from its equation and find its gradient from a grid. In 1637, the French mathematician René Descartes published the idea of fixing a point with two numbers. That one idea joined algebra and geometry together. It's why we still call them Cartesian coordinates.",
 "ideas": [
  "So how do you read a coordinate? Across first, then up or down. Have a look at the grid. The point minus three, two is three to the left of the origin and two up. A negative x means left, and a negative y means down. Remember it as along the corridor, then up the stairs.",
  "How do you draw y equals two x minus one? Make a table of values. When x is zero, y is minus one; when x is one, y is one; and when x is two, y is three. Have a look at the points: they sit in a perfect straight line. Plot at least three points, so a mistake shows up straight away. Then join them with a ruler, right across the grid.",
  "So what's the gradient? It's how steep the line is: the rise divided by the run. Pick two points where the line crosses grid corners exactly. Count the units up, then the units across. Up six and across three gives a gradient of six divided by three, which is two. So for every one unit across, the line goes up two.",
  "Does the direction matter? Yes, completely. Have a look at the lines. A line going up from left to right has a positive gradient, and a line going down has a negative gradient. A horizontal line has a gradient of zero, because it doesn't rise at all. So always read the line from left to right, like a sentence.",
  "And what if the axes have different scales? Here's where lots of marks go: count units, not squares. If one square up is five units and one square across is one unit, then four squares up is twenty units. Have a look at the scale on each axis before you count anything. Then the gradient is the units up divided by the units across."
 ],
 "examples": [
  {
   "q": "Write down the coordinates of the point that is 4 units to the left of the origin and 3 units down.",
   "steps": [
    "\\text{Left is negative: } x = -4",
    "\\text{Down is negative: } y = -3"
   ],
   "a": "(-4, -3)",
   "say": [
    "Left of the origin is negative, so x is minus four.",
    "Down is negative too, so y is minus three."
   ]
  },
  {
   "q": "Complete the table of values for $y = 3x - 2$ for $x = -1, 0, 1, 2$.",
   "steps": [
    "x = -1: \\ y = 3 \\times (-1) - 2 = -5",
    "x = 0: \\ y = -2",
    "x = 1: \\ y = 1, \\quad x = 2: \\ y = 4"
   ],
   "a": "-5,\\ -2,\\ 1,\\ 4",
   "say": [
    "When x is minus one, y is three times minus one, minus two, which is minus five.",
    "When x is zero, y is minus two.",
    "And when x is one and two, y is one and four."
   ]
  },
  {
   "q": "A straight line passes through the grid points $(1, 1)$ and $(4, 7)$. Find its gradient.",
   "steps": [
    "\\text{Across: } 4 - 1 = 3 \\text{ units}",
    "\\text{Up: } 7 - 1 = 6 \\text{ units}",
    "\\text{gradient} = \\dfrac{6}{3} = 2"
   ],
   "a": "2",
   "say": [
    "Across from one to four is three units.",
    "Up from one to seven is six units.",
    "So the gradient is six over three, which is two."
   ]
  },
  {
   "q": "A straight line passes through the grid points $(-2, 4)$ and $(2, -2)$. Find its gradient.",
   "steps": [
    "\\text{Across: 4 units to the right}",
    "\\text{Down: 6 units, so the rise is } -6",
    "\\text{gradient} = \\dfrac{-6}{4} = -\\dfrac32"
   ],
   "a": "-\\tfrac32",
   "say": [
    "From left to right, the line goes four units across.",
    "It goes down six units, so the rise is minus six.",
    "Minus six over four simplifies to minus three over two."
   ]
  },
  {
   "q": "On a graph, one square across is 1 unit and one square up is 5 units. A line goes up 4 squares for every 2 squares across. Find its gradient.",
   "steps": [
    "\\text{Rise} = 4 \\times 5 = 20 \\text{ units}",
    "\\text{Run} = 2 \\text{ units}",
    "\\text{gradient} = \\dfrac{20}{2} = 10"
   ],
   "a": "10",
   "say": [
    "Four squares up is four times five, twenty units.",
    "Two squares across is two units.",
    "So the gradient is twenty over two, which is ten."
   ]
  }
 ]
});
