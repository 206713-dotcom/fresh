/* Elements lecture: Equations and inequalities (Pearson Edexcel 9MA0, Pure Year 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-ineq",
 "viz": [
  "plot",
  {
   "f": [
    "x^2-x-6"
   ],
   "x": [
    -4,
    5
   ],
   "y": [
    -8,
    8
   ],
   "sx": 1,
   "sy": 2,
   "vl": [
    -2,
    3
   ],
   "pts": [
    [
     -2,
     0,
     "−2"
    ],
    [
     3,
     0,
     "3"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "x^2-2x-3",
     "x+1"
    ],
    "x": [
     -3,
     6
    ],
    "y": [
     -5,
     9
    ],
    "sx": 1,
    "sy": 2,
    "pts": [
     [
      -1,
      0,
      "(−1, 0)"
     ],
     [
      4,
      5,
      "(4, 5)"
     ]
    ]
   }
  ],
  "1": [
   "plot",
   {
    "f": [
     "x^2",
     "2x-1",
     "2x-3"
    ],
    "x": [
     -2,
     3
    ],
    "y": [
     -3,
     6
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      1,
      1,
      "tangent"
     ]
    ]
   }
  ]
 },
 "hook": "Equations find points; inequalities find whole regions. This lecture solves a line and a curve together, uses the discriminant to decide whether they meet, and solves quadratic inequalities with a quick sketch.",
 "ideas": [
  "To find where a line meets a curve, rearrange the line to make one letter the subject and substitute it into the curve. You get a quadratic, and each solution is a point of intersection.",
  "The discriminant of that quadratic tells you how they meet. Negative: the line misses the curve. Zero: it just touches, so it is a tangent. Positive: it cuts the curve twice.",
  "To solve a quadratic inequality, find the critical values where the quadratic equals zero, sketch the parabola, and read off where it is above or below the axis.",
  "Set notation writes the answer precisely. The curly brackets mean the set of x such that, and the union symbol joins two separate parts of the answer.",
  "On a graph, shade the region that satisfies all the inequalities. A strict inequality has a dotted boundary, because the line itself is not included."
 ],
 "examples": [
  {
   "q": "Find the points where $y = x + 1$ meets $y = x^2 - 2x - 3$.",
   "steps": [
    "x^2 - 2x - 3 = x + 1",
    "x^2 - 3x - 4 = 0 \\Rightarrow (x - 4)(x + 1) = 0",
    "x = 4,\\ y = 5 \\quad \\text{or} \\quad x = -1,\\ y = 0"
   ],
   "a": "(4, 5),\\ (-1, 0)"
  },
  {
   "q": "Solve $x^2 - x - 6 > 0$.",
   "steps": [
    "(x - 3)(x + 2) = 0 \\Rightarrow x = 3 \\text{ or } x = -2",
    "\\text{The parabola is above the axis outside the roots}",
    "x < -2 \\text{ or } x > 3"
   ],
   "a": "x < -2 \\text{ or } x > 3"
  },
  {
   "q": "Find $k$ so that $y = 2x + k$ is a tangent to $y = x^2$.",
   "steps": [
    "x^2 = 2x + k \\Rightarrow x^2 - 2x - k = 0",
    "\\text{Tangent: } b^2 - 4ac = 0 \\Rightarrow 4 + 4k = 0",
    "k = -1"
   ],
   "a": "k = -1"
  }
 ]
});
