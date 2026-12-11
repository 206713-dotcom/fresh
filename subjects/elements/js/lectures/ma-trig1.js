/* Elements lecture: Trigonometric identities and equations (Pearson Edexcel 9MA0, Pure Year 1 · Ch 10). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-trig1",
 "viz": [
  "unit",
  {
   "wave": true
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "sin(2*x*pi/180)"
    ],
    "x": [
     0,
     360
    ],
    "y": [
     -1.4,
     1.4
    ],
    "sx": 90,
    "sy": 0.5,
    "hl": [
     0.5
    ],
    "pts": [
     [
      15,
      0.5,
      "15°"
     ],
     [
      75,
      0.5,
      "75°"
     ],
     [
      195,
      0.5,
      "195°"
     ],
     [
      255,
      0.5,
      "255°"
     ]
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "2*cos(x*pi/180)^2-cos(x*pi/180)-1"
    ],
    "x": [
     0,
     360
    ],
    "y": [
     -1.5,
     2.5
    ],
    "sx": 90,
    "sy": 0.5,
    "pts": [
     [
      0,
      0,
      "0°"
     ],
     [
      120,
      0,
      "120°"
     ],
     [
      240,
      0,
      "240°"
     ],
     [
      360,
      0,
      "360°"
     ]
    ]
   }
  ]
 },
 "hook": "A calculator gives one answer to a trigonometric equation, but there are usually more. This lecture finds them all, uses the two key identities, and solves equations with double angles and squared terms.",
 "ideas": [
  "Picture the unit circle, or sketch the graph, to find every solution in the interval. The calculator gives one value; symmetry gives the others.",
  "Two identities are true for every angle: sine squared plus cos squared equals one, and tan equals sine over cos. Use them to rewrite an equation in terms of one function.",
  "For an equation in two theta, first find the interval for two theta, which is twice as long. Find every solution for two theta in it, then halve them all.",
  "A quadratic in sine or cos factorises like any quadratic. Solve each factor separately, and remember that sine or cos can never be bigger than one."
 ],
 "examples": [
  {
   "q": "Solve $\\sin\\theta = -0.6$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "\\sin^{-1}(-0.6) = -36.9^\\circ",
    "\\text{In range: } 180^\\circ + 36.9^\\circ \\text{ and } 360^\\circ - 36.9^\\circ",
    "\\theta = 216.9^\\circ,\\ 323.1^\\circ"
   ],
   "a": "216.9^\\circ,\\ 323.1^\\circ"
  },
  {
   "q": "Solve $2\\cos^2\\theta - \\cos\\theta - 1 = 0$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "(2\\cos\\theta + 1)(\\cos\\theta - 1) = 0",
    "\\cos\\theta = -\\tfrac12 \\Rightarrow \\theta = 120^\\circ,\\ 240^\\circ",
    "\\cos\\theta = 1 \\Rightarrow \\theta = 0^\\circ"
   ],
   "a": "0^\\circ,\\ 120^\\circ,\\ 240^\\circ"
  },
  {
   "q": "Solve $\\sin 2\\theta = \\frac12$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "0 \\le 2\\theta < 720^\\circ",
    "2\\theta = 30^\\circ,\\ 150^\\circ,\\ 390^\\circ,\\ 510^\\circ",
    "\\theta = 15^\\circ,\\ 75^\\circ,\\ 195^\\circ,\\ 255^\\circ"
   ],
   "a": "15^\\circ,\\ 75^\\circ,\\ 195^\\circ,\\ 255^\\circ"
  },
  {
   "q": "Prove that $\\dfrac{1 - \\cos^2\\theta}{\\cos\\theta} \\equiv \\sin\\theta\\tan\\theta$.",
   "steps": [
    "1 - \\cos^2\\theta = \\sin^2\\theta",
    "\\dfrac{\\sin^2\\theta}{\\cos\\theta} = \\sin\\theta \\times \\dfrac{\\sin\\theta}{\\cos\\theta}",
    "= \\sin\\theta\\tan\\theta"
   ],
   "a": "\\sin\\theta\\tan\\theta"
  }
 ]
});
