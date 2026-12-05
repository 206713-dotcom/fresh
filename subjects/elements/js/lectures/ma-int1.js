/* Elements lecture: Integration (Pearson Edexcel 9MA0, Pure Year 1 · Ch 13). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-int1",
 "viz": [
  "plot",
  {
   "f": [
    "x^2"
   ],
   "x": [
    -1,
    3
   ],
   "y": [
    -1,
    9
   ],
   "sx": 1,
   "sy": 1,
   "shade": [
    0,
    0,
    2
   ],
   "rect": [
    0,
    0,
    2,
    8
   ]
  }
 ],
 "iv": {
  "3": [
   "plot",
   {
    "f": [
     "x*(x-2)"
    ],
    "x": [
     -0.5,
     3
    ],
    "y": [
     -1.5,
     3
    ],
    "sx": 1,
    "sy": 1,
    "shade": [
     0,
     0,
     2
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "4-x^2",
     "x+2"
    ],
    "x": [
     -3,
     2
    ],
    "y": [
     -1,
     5
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     -2,
     1
    ],
    "pts": [
     [
      -2,
      0
     ],
     [
      1,
      3
     ]
    ]
   }
  ]
 },
 "hook": "Integration reverses differentiation, and it also measures the area under a curve. Those two ideas turn out to be the same thing, one of the most remarkable facts in mathematics.",
 "ideas": [
  "To integrate x to the n, add one to the power and divide by the new power. It works for every n except minus one. Integrate a sum term by term.",
  "Differentiating removes constants, so integrating must put one back: plus c. If you know one point on the curve, substitute it to find c.",
  "A definite integral has limits. Integrate, then substitute the top limit, substitute the bottom limit, and subtract. The constant cancels, so you can leave it out.",
  "Area below the x axis comes out negative. If a region crosses the axis, integrate each part separately and add their sizes.",
  "For the area between two curves, integrate the top curve minus the bottom curve, between the points where they meet."
 ],
 "examples": [
  {
   "q": "Find $\\displaystyle\\int (6x^2 - 4x + 3)\\,dx$.",
   "steps": [
    "6x^2 \\to 2x^3,\\quad -4x \\to -2x^2,\\quad 3 \\to 3x",
    "2x^3 - 2x^2 + 3x + c"
   ],
   "a": "2x^3 - 2x^2 + 3x + c"
  },
  {
   "q": "A curve has gradient $\\dfrac{dy}{dx} = 3x^2 - 2$ and passes through $(1, 4)$. Find its equation.",
   "steps": [
    "y = x^3 - 2x + c",
    "4 = 1 - 2 + c \\Rightarrow c = 5",
    "y = x^3 - 2x + 5"
   ],
   "a": "y = x^3 - 2x + 5"
  },
  {
   "q": "Find the area enclosed by $y = x(x - 2)$ and the $x$-axis.",
   "steps": [
    "\\int_0^2 (x^2 - 2x)\\,dx = \\left[\\tfrac{x^3}{3} - x^2\\right]_0^2",
    "= \\tfrac83 - 4 = -\\tfrac43",
    "\\text{The region is below the axis, so the area is } \\tfrac43"
   ],
   "a": "\\tfrac43"
  }
 ]
});
