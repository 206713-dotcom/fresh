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
 "hook": "So today, we're going to draw graphs of lines, quadratics and reciprocals, and use them to solve equations. And by the end, you'll be able to plot a curve from a table of values, read off its roots, and sketch it with its line of symmetry. Throw a ball and watch its path. In 1638, Galileo showed that the path of a thrown object is a parabola: the same shape as a quadratic graph, upside down. So these curves aren't just on paper; they're flying past you all the time.",
 "ideas": [
  "So how do you draw a graph from an equation? Make a table of values: choose some x values and work out y for each one. For y equals x squared minus two x minus three, when x is minus two, y is four plus four minus three, which is five. Watch that sign: minus two, all squared, is plus four. Have a look at the graph. Plot each point carefully, then join them with one smooth curve, not straight lines.",
  "What shapes should you expect? The graph of y equals a x plus b is always a straight line. The graph of y equals x squared plus a x plus b is a U shape, and with minus x squared it's upside down, like a hill. Have a look at the graphs. The graph of y equals a over x is different again: it has two separate branches and no value at x equals zero, because you can't divide by zero. Knowing the shape first helps you spot a point you've plotted wrongly.",
  "So what are the roots? They're the solutions of x squared plus a x plus b equals zero. On the graph, they're where the curve crosses the x axis, because that's where y is zero. The graph of y equals x squared minus two x minus three crosses at minus one and three, so the roots are x equals minus one and x equals three. If the curve doesn't reach the x axis at all, there are no roots.",
  "How do you solve an equation using two graphs? Draw both, and read the x coordinates where they cross. Have a look where y equals x squared meets y equals x plus two. They cross at x equals minus one and at x equals two. That's because, at those points, x squared and x plus two are equal. So the crossing points solve x squared equals x plus two.",
  "And sketching? A sketch shows the right shape and where the graph meets the axes, without a table of values. Here's the surprising part: a quadratic is perfectly symmetrical. Its line of symmetry is halfway between the roots, so for roots at minus one and three, it's x equals one. Have a look at the curve. Find the roots, find where it crosses the y axis by putting x equals zero, then draw the U through those points."
 ],
 "examples": [
  {
   "q": "Find $y$ when $x = -2$ for $y = x^2 - 2x - 3$.",
   "steps": [
    "(-2)^2 - 2(-2) - 3",
    "= 4 + 4 - 3 = 5"
   ],
   "a": "y = 5",
   "say": [
    "Put minus two in for x, in brackets: minus two, all squared, minus two times minus two, minus three.",
    "That's four plus four minus three, which is five."
   ]
  },
  {
   "q": "Find $y$ when $x = 0.5$ for $y = \\dfrac{6}{x}$.",
   "steps": [
    "6 \\div 0.5",
    "= 12"
   ],
   "a": "y = 12",
   "say": [
    "It's six divided by nought point five.",
    "Dividing by a half doubles it, so y is twelve."
   ]
  },
  {
   "q": "The graph of $y = x^2 - 2x - 3$ crosses the $x$-axis at $x = -1$ and $x = 3$. Write down the solutions of $x^2 - 2x - 3 = 0$ and the line of symmetry.",
   "steps": [
    "\\text{Roots: } x = -1,\\ x = 3",
    "\\text{Symmetry: } x = \\dfrac{-1 + 3}{2} = 1"
   ],
   "a": "x = -1,\\ 3;\\quad x = 1",
   "say": [
    "The roots are where the graph crosses the x axis: minus one and three.",
    "The line of symmetry is halfway between them: x equals one."
   ]
  },
  {
   "q": "Find where the curve $y = x^2$ meets the line $y = x + 2$, using a table of values.",
   "steps": [
    "x = -1: \\ x^2 = 1,\\ x + 2 = 1",
    "x = 2: \\ x^2 = 4,\\ x + 2 = 4",
    "\\text{They meet at } (-1, 1) \\text{ and } (2, 4)"
   ],
   "a": "x = -1 \\text{ or } x = 2",
   "say": [
    "At x equals minus one, both give one.",
    "At x equals two, both give four.",
    "So they meet at minus one, one, and at two, four."
   ]
  },
  {
   "q": "Sketch $y = (x - 1)(x + 3)$, showing where it crosses the axes.",
   "steps": [
    "y = 0 \\text{ when } x = 1 \\text{ or } x = -3",
    "x = 0: \\ y = (-1)(3) = -3",
    "\\text{A U shape through } (-3, 0),\\ (1, 0),\\ (0, -3)"
   ],
   "a": "(-3, 0),\\ (1, 0),\\ (0, -3)",
   "say": [
    "y is zero when x minus one is zero or x plus three is zero, so at one and at minus three.",
    "When x is zero, y is minus one times three, which is minus three.",
    "So sketch a U shape through those three points."
   ]
  }
 ]
});
