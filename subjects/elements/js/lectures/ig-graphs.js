/* Elements lecture: Graphs of functions (Cambridge IGCSE 0580, E2.10–E2.11). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-graphs",
 "viz": [
  "plot",
  {
   "f": [
    "x^2",
    "x^3",
    "1/x",
    "2^x"
   ],
   "x": [
    -3,
    3
   ],
   "y": [
    -4,
    6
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
 "iv": {
  "0": [
   "table",
   {
    "h": [
     "x",
     "−2",
     "−1",
     "0",
     "1",
     "2"
    ],
    "r": [
     [
      "y",
      "−14",
      "−6",
      "−4",
      "−2",
      "6"
     ]
    ],
    "side": true
   }
  ],
  "1": [
   "plot",
   {
    "f": [
     "x^2",
     "x^3",
     "1/x",
     "2^x"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -4,
     6
    ],
    "sx": 1,
    "sy": 1
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "2/x+1"
    ],
    "x": [
     -5,
     5
    ],
    "y": [
     -4,
     6
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     0
    ],
    "hl": [
     1
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "x^2-4x+7"
    ],
    "x": [
     -1,
     5
    ],
    "y": [
     0,
     12
    ],
    "sx": 1,
    "sy": 2,
    "vl": [
     2
    ],
    "pts": [
     [
      2,
      3,
      "(2, 3)"
     ]
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "x^3-x^2-2x"
    ],
    "x": [
     -2,
     3
    ],
    "y": [
     -4,
     6
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      -1,
      0,
      "−1"
     ],
     [
      0,
      0,
      "0"
     ],
     [
      2,
      0,
      "2"
     ]
    ]
   }
  ],
  "6": [
   "plot",
   {
    "f": [
     "x^2-2x+1",
     "x+2"
    ],
    "x": [
     -2,
     5
    ],
    "y": [
     -1,
     8
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      -0.303,
      1.697,
      "x ≈ −0.30"
     ],
     [
      3.303,
      5.303,
      "x ≈ 3.30"
     ]
    ]
   }
  ],
  "7": [
   "plot",
   {
    "f": [
     "x^2"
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
    "tan": 0
   }
  ]
 },
 "hook": "So today, we're going to draw, recognise and sketch the most important graphs in IGCSE. And by the end, you'll be able to solve equations just by reading where two graphs cross. Here's a bit of history. In the sixteen thirties, the French mathematician René Descartes had the idea of describing every point with two numbers. That simple idea joined algebra and geometry together. Every equation now has a picture, and every picture has an equation.",
 "ideas": [
  "So how do you draw an accurate graph? Start with a table of values. Take the x values the question gives you, and work out y for each one, carefully, with negatives in brackets. Have a look at the table for y equals x cubed plus x minus four. When x is two, y is eight plus two minus four, which is six. Plot each pair as a small cross, then join them with one smooth curve, never with straight segments.",
  "It really helps to know the main shapes on sight. The graph of x squared is a U-shaped parabola. The graph of x cubed climbs, flattens out, and climbs again. One over x has two separate branches that never touch the axes. And two to the x starts almost flat, passes through nought, one, then shoots upwards. Have a look at all four together on the board.",
  "Why does one over x never touch the axes? Because x can't be zero, and one over x can never be zero either. The lines a graph gets closer and closer to are called asymptotes. For a over x, plus b, the asymptotes are x equals zero and y equals b, because the whole graph has moved up by b. Exponential graphs, like a times r to the x, plus b, have one horizontal asymptote, y equals b. That's the shape of growth and decay, like a cooling cup of tea levelling off at room temperature.",
  "Where's the turning point of a quadratic? Completing the square tells you straight away. X squared minus four x plus seven is x minus two, all squared, plus three. A square can't be negative, so the smallest value happens when the bracket is zero, at x equals two. Then y is three, so the minimum point is two, three. And the graph is symmetrical about the vertical line x equals two.",
  "To sketch a cubic, factorise it first to find the roots. X cubed minus x squared minus two x has a common factor of x. That leaves x, times x minus two, times x plus one, so the graph crosses the x axis at minus one, zero and two. With a positive x cubed term, it comes up from the bottom left and finishes at the top right. So it rises through minus one, turns, comes down through zero, turns again, and climbs through two.",
  "So how can a graph solve an equation? Where two graphs cross, their y values are equal. So the x coordinates of the crossing points are the solutions of the equation you get by setting the two expressions equal. Read them off as accurately as you can. And since you're reading from a drawing, give them to the accuracy the grid allows, usually one decimal place.",
  "Here's a clever trick. To solve a new equation using a graph you already have, rearrange it so the drawn curve is on one side. Whatever is left on the other side is the line you need to draw. Have a look at the board. To solve x squared minus three x minus one equals zero with the graph of x squared minus two x plus one, add x plus two to both sides. So you draw y equals x plus two, and read the two crossings, about minus nought point three and three point three.",
  "A curve has a different gradient at every point, so how do you measure it? Draw a tangent, a straight line that just touches the curve at that point without cutting across it. Pick two points far apart on the tangent, and work out rise over run. Watch the tangent slide along the curve on the board, getting steeper as it goes. Your answer is only an estimate, so the mark scheme allows a range.",
  "A sketch isn't the same as a plot. It shows the right shape and labels the important points, but you don't need accurate scales. Mark where the graph meets both axes, any turning points, and any asymptotes. Make sure the symmetry looks right too. A neat sketch with the key points labelled is what gets the marks."
 ],
 "examples": [
  {
   "q": "You have the graph of $y = x^2 - 2x + 1$. Which line must you draw to solve $x^2 - 3x - 1 = 0$, and what are the solutions?",
   "steps": [
    "x^2 - 3x - 1 = 0 \\iff x^2 - 2x + 1 = x + 2",
    "\\text{Draw } y = x + 2",
    "\\text{It crosses the curve at } x \\approx -0.30 \\text{ and } x \\approx 3.30"
   ],
   "a": "y = x + 2;\\ x \\approx -0.30,\\ 3.30"
  },
  {
   "q": "Sketch $y = (x - 1)(x + 3)$, showing where it meets the axes and its turning point.",
   "steps": [
    "y = 0: \\ x = 1 \\text{ or } x = -3",
    "x = 0: \\ y = (-1)(3) = -3",
    "\\text{Turning point halfway between the roots: } x = -1, \\ y = -4"
   ],
   "a": "(-3, 0),\\ (1, 0),\\ (0, -3),\\ \\text{minimum } (-1, -4)"
  },
  {
   "q": "Estimate the gradient of $y = x^2$ at $x = 2$ by drawing a tangent.",
   "steps": [
    "\\text{Draw a tangent at } (2, 4)",
    "\\text{It passes close to } (1, 0) \\text{ and } (3, 8)",
    "\\text{gradient} \\approx \\dfrac{8 - 0}{3 - 1} = 4"
   ],
   "a": "4"
  },
  {
   "q": "Write down the equations of the asymptotes of $y = \\dfrac{3}{x} - 2$.",
   "steps": [
    "x = 0 \\text{ is not allowed, so } x = 0 \\text{ is an asymptote}",
    "\\dfrac3x \\text{ is never } 0, \\text{ so } y \\text{ is never } -2"
   ],
   "a": "x = 0 \\text{ and } y = -2",
   "say": [
    "You can't divide by zero, so the graph never reaches x equals zero: that's the vertical asymptote.",
    "Three over x is never zero, so y never quite reaches minus two: that's the horizontal asymptote."
   ]
  },
  {
   "q": "By completing the square, find the turning point of $y = x^2 + 6x + 5$.",
   "steps": [
    "x^2 + 6x + 5 = (x + 3)^2 - 9 + 5",
    "= (x + 3)^2 - 4",
    "\\text{least value when } x + 3 = 0"
   ],
   "a": "(-3, -4) \\text{, a minimum}",
   "say": [
    "Half of six is three, so write x plus three, all squared, then take away nine.",
    "Nine taken from five leaves minus four.",
    "The bracket is smallest, zero, when x is minus three, so the minimum point is minus three, minus four."
   ]
  },
  {
   "q": "Find where the graph of $y = x^3 - 4x$ crosses the $x$-axis.",
   "steps": [
    "x^3 - 4x = x(x^2 - 4)",
    "= x(x - 2)(x + 2)",
    "x(x - 2)(x + 2) = 0"
   ],
   "a": "x = -2,\\ 0,\\ 2",
   "say": [
    "Take out the common factor x.",
    "What's left is a difference of two squares.",
    "The product is zero when any factor is zero, so x is minus two, zero or two."
   ]
  }
 ]
});
