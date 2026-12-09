/* Elements lecture: Graphs of functions and sketching curves (Cambridge IGCSE 0580 Core, C2.10–C2.11). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-graphs",
 "viz": [
  "plot",
  {
   "f": [
    "x^2-2x-3"
   ],
   "x": [
    -3,
    5
   ],
   "y": [
    -5,
    8
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     -1,
     0,
     "x = −1"
    ],
    [
     3,
     0,
     "x = 3"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "x^2-2x-3"
    ],
    "x": [
     -3,
     5
    ],
    "y": [
     -5,
     8
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      -2,
      5
     ],
     [
      -1,
      0
     ],
     [
      0,
      -3
     ],
     [
      1,
      -4
     ],
     [
      2,
      -3
     ],
     [
      3,
      0
     ],
     [
      4,
      5
     ]
    ]
   }
  ],
  "1": [
   "plot",
   {
    "f": [
     "2x+1",
     "x^2",
     "-x^2+4",
     "4/x"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -6,
     8
    ],
    "sx": 1,
    "sy": 1,
    "step": [
     4,
     4,
     4,
     4,
     4
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "x^2",
     "x+2"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -1,
     9
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      -1,
      1,
      "(−1, 1)"
     ],
     [
      2,
      4,
      "(2, 4)"
     ]
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "x^2-2x-3"
    ],
    "x": [
     -3,
     5
    ],
    "y": [
     -5,
     8
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     1
    ],
    "pts": [
     [
      -1,
      0
     ],
     [
      3,
      0
     ]
    ]
   }
  ]
 },
 "hook": "Every equation has a picture. With a table of values you can draw straight lines, U-shaped curves and the two branches of a reciprocal graph, and then solve equations just by reading where the graphs cross.",
 "ideas": [
  "To make a table of values, put each x value into the equation. Square negative numbers carefully: when x is minus two, x squared is plus four. Plot the points, then join them with a smooth curve, or with a ruler if the graph is a straight line.",
  "Learn the shapes. y equals a x plus b is a straight line. x squared plus a x plus b is a U shape. Minus x squared plus a x plus b is upside down, like a hill. And a over x has two separate branches, with no point where x is nought.",
  "The roots of a quadratic equation, where the expression equals nought, are where its graph crosses the x axis. Read off the x coordinates there. A graph that crosses twice gives two roots.",
  "To solve an equation using two graphs, find where they cross and read the x coordinates. For x squared equals x plus two, the curve and the line cross at x equals minus one and x equals two. To solve the quadratic equal to a number, draw the horizontal line y equals that number.",
  "A quadratic graph is symmetrical. Its line of symmetry is halfway between the roots, so if the roots are minus one and three, it is the line x equals one. A sketch shows the right shape and marks where the graph crosses the axes."
 ],
 "examples": [
  {
   "q": "Find $y$ when $x = -2$ for $y = x^2 - 2x - 3$.",
   "steps": [
    "(-2)^2 - 2(-2) - 3",
    "= 4 + 4 - 3 = 5"
   ],
   "a": "y = 5"
  },
  {
   "q": "Find $y$ when $x = 0.5$ for $y = \\dfrac{6}{x}$.",
   "steps": [
    "6 \\div 0.5",
    "= 12"
   ],
   "a": "y = 12"
  },
  {
   "q": "The graph of $y = x^2 - 2x - 3$ crosses the $x$-axis at $x = -1$ and $x = 3$. Write down the solutions of $x^2 - 2x - 3 = 0$ and the line of symmetry.",
   "steps": [
    "\\text{Roots: } x = -1,\\ x = 3",
    "\\text{Symmetry: } x = \\dfrac{-1 + 3}{2} = 1"
   ],
   "a": "x = -1,\\ 3;\\quad x = 1"
  },
  {
   "q": "Find where the curve $y = x^2$ meets the line $y = x + 2$, using a table of values.",
   "steps": [
    "x = -1: \\ x^2 = 1,\\ x + 2 = 1",
    "x = 2: \\ x^2 = 4,\\ x + 2 = 4",
    "\\text{They meet at } (-1, 1) \\text{ and } (2, 4)"
   ],
   "a": "x = -1 \\text{ or } x = 2"
  },
  {
   "q": "Sketch $y = (x - 1)(x + 3)$, showing where it crosses the axes.",
   "steps": [
    "y = 0 \\text{ when } x = 1 \\text{ or } x = -3",
    "x = 0: \\ y = (-1)(3) = -3",
    "\\text{A U shape through } (-3, 0),\\ (1, 0),\\ (0, -3)"
   ],
   "a": "(-3, 0),\\ (1, 0),\\ (0, -3)"
  }
 ]
});
