/* Elements lecture: Quadratics (Pearson Edexcel 9MA0, Pure Year 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-quad",
 "viz": [
  "plot",
  {
   "f": [
    "x^2-4x+1"
   ],
   "x": [
    -1,
    5
   ],
   "y": [
    -4,
    6
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     2,
     -3,
     "(2, −3)"
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "x^2-4x+1",
     "x^2-4x+4",
     "x^2-4x+6"
    ],
    "x": [
     -1,
     5
    ],
    "y": [
     -4,
     8
    ],
    "sx": 1,
    "sy": 1
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "x^4-5x^2+4"
    ],
    "x": [
     -2.6,
     2.6
    ],
    "y": [
     -3,
     6
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      -2,
      0
     ],
     [
      -1,
      0
     ],
     [
      1,
      0
     ],
     [
      2,
      0
     ]
    ]
   }
  ]
 },
 "hook": "Quadratics are the first curves you study properly. Completing the square shows where the graph turns, the formula solves any quadratic, and the discriminant tells you how many roots there are before you even look for them.",
 "ideas": [
  "Completing the square rewrites a quadratic as a squared bracket plus a constant. In x minus p, all squared, plus q, the turning point is p, q, and you can read it straight off.",
  "The quadratic formula works for every quadratic. Keep the plus or minus: it gives the two roots, which are symmetrical about the line of symmetry.",
  "The discriminant, b squared minus four a c, is what sits under the square root. Positive means two distinct real roots, zero means one repeated root, and negative means no real roots at all.",
  "Some equations are quadratics in disguise. x to the four minus five x squared plus four is a quadratic in x squared: substitute u for x squared, solve, then go back to x.",
  "When a quadratic models something real, like the height of a ball or the profit of a business, the turning point gives the maximum or the minimum value."
 ],
 "examples": [
  {
   "q": "Write $2x^2 - 12x + 7$ in the form $a(x + b)^2 + c$.",
   "steps": [
    "2(x^2 - 6x) + 7",
    "= 2\\left[(x - 3)^2 - 9\\right] + 7",
    "= 2(x - 3)^2 - 11"
   ],
   "a": "2(x - 3)^2 - 11"
  },
  {
   "q": "Find the values of $k$ for which $x^2 + kx + 9 = 0$ has no real roots.",
   "steps": [
    "b^2 - 4ac < 0 \\Rightarrow k^2 - 36 < 0",
    "(k - 6)(k + 6) < 0",
    "-6 < k < 6"
   ],
   "a": "-6 < k < 6"
  },
  {
   "q": "Solve $x^4 - 5x^2 + 4 = 0$.",
   "steps": [
    "\\text{Let } u = x^2: \\ u^2 - 5u + 4 = 0",
    "(u - 1)(u - 4) = 0 \\Rightarrow u = 1 \\text{ or } 4",
    "x = \\pm 1 \\text{ or } x = \\pm 2"
   ],
   "a": "x = \\pm 1,\\ \\pm 2"
  }
 ]
});
