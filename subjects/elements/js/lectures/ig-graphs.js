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
  "3": [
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
 "hook": "Every equation has a picture. Learn the shapes of the standard graphs and you can sketch almost anything, solve equations by reading where curves cross, and estimate gradients without any algebra at all.",
 "ideas": [
  "Know four shapes on sight. x squared is a U-shaped parabola. x cubed climbs, flattens and climbs again. One over x has two branches that never touch the axes. Two to the x starts flat, passes through nought one, and then rockets upwards.",
  "Where two graphs cross, their y values are equal. So the x coordinates of the crossing points are the solutions of the equation you get by setting the two expressions equal.",
  "To solve a new equation with a graph you already have, rearrange it so the drawn curve is on one side. Whatever is left on the other side is the line you need to draw.",
  "A curve has a different gradient at every point. Draw a tangent that just touches the curve, pick two points far apart on it, and work out rise over run.",
  "A sketch is not a plot. It shows the shape, where the graph meets the axes, and any turning points, all labelled, without needing accurate scales."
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
  }
 ]
});
