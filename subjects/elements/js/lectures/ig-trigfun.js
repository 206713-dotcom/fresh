/* Elements lecture: Exact values and trigonometric functions (Cambridge IGCSE 0580, E6.3–E6.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-trigfun",
 "viz": [
  "unit",
  {
   "wave": true
  }
 ],
 "iv": {
  "0": [
   "tri",
   {
    "p": [
     [
      0,
      0
     ],
     [
      1.732,
      0
     ],
     [
      1.732,
      1
     ]
    ],
    "s": [
     "√3",
     "1",
     "2"
    ],
    "right": 1,
    "ang": [
     [
      0,
      "30°"
     ]
    ]
   }
  ],
  "1": [
   "unit",
   {
    "wave": true,
    "fn": "tan"
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "sin(x*pi/180)"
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
      30,
      0.5,
      "30°"
     ],
     [
      150,
      0.5,
      "150°"
     ]
    ]
   }
  ]
 },
 "hook": "Sine, cosine and tangent are not just ratios in right-angled triangles. They are functions with wave-shaped graphs that repeat for ever, and some of their values are worth knowing exactly.",
 "ideas": [
  "Two triangles give the exact values. Half a square, with sides one, one and root two, gives the forty five degree values. Half an equilateral triangle, with sides one, root three and two, gives thirty and sixty degrees.",
  "The sine and cosine graphs are waves between minus one and one that repeat every three hundred and sixty degrees. The tangent graph repeats every one hundred and eighty degrees and has gaps where it shoots off to infinity.",
  "The graphs are symmetrical. Sine of x equals sine of one eighty minus x, and cos of x equals cos of three sixty minus x. That is how a second solution appears.",
  "To solve sine x equals a half between nought and three sixty, the calculator gives thirty degrees. The symmetry gives one eighty minus thirty, one hundred and fifty degrees, as well."
 ],
 "examples": [
  {
   "q": "Find the exact value of $\\sin 60^\\circ \\times \\cos 30^\\circ$.",
   "steps": [
    "\\sin 60^\\circ = \\dfrac{\\sqrt3}{2},\\quad \\cos 30^\\circ = \\dfrac{\\sqrt3}{2}",
    "\\dfrac{\\sqrt3}{2} \\times \\dfrac{\\sqrt3}{2} = \\dfrac34"
   ],
   "a": "\\tfrac34"
  },
  {
   "q": "Solve $\\cos x = -0.5$ for $0^\\circ \\le x \\le 360^\\circ$.",
   "steps": [
    "\\cos^{-1}(-0.5) = 120^\\circ",
    "\\cos x = \\cos(360^\\circ - x) \\Rightarrow x = 240^\\circ",
    "x = 120^\\circ \\text{ or } 240^\\circ"
   ],
   "a": "120^\\circ,\\ 240^\\circ"
  },
  {
   "q": "Solve $\\sin x = 0.8$ for $0^\\circ \\le x \\le 360^\\circ$, to 1 decimal place.",
   "steps": [
    "\\sin^{-1} 0.8 = 53.1^\\circ",
    "x = 180^\\circ - 53.1^\\circ = 126.9^\\circ",
    "x = 53.1^\\circ \\text{ or } 126.9^\\circ"
   ],
   "a": "53.1^\\circ,\\ 126.9^\\circ"
  },
  {
   "q": "Solve $\\tan x = 1$ for $0^\\circ \\le x \\le 360^\\circ$.",
   "steps": [
    "\\tan^{-1} 1 = 45^\\circ",
    "\\tan \\text{ repeats every } 180^\\circ",
    "x = 45^\\circ \\text{ or } 225^\\circ"
   ],
   "a": "45^\\circ,\\ 225^\\circ"
  },
  {
   "q": "Solve $\\sin x = -0.5$ for $0^\\circ \\le x \\le 360^\\circ$.",
   "steps": [
    "\\sin 30^\\circ = 0.5, \\text{ and } \\sin x \\text{ is negative between } 180^\\circ \\text{ and } 360^\\circ",
    "x = 180^\\circ + 30^\\circ = 210^\\circ",
    "x = 360^\\circ - 30^\\circ = 330^\\circ"
   ],
   "a": "210^\\circ,\\ 330^\\circ"
  },
  {
   "q": "State the greatest value of $y = 3\\sin x$, and the value of $x$ between $0^\\circ$ and $360^\\circ$ where it occurs.",
   "steps": [
    "\\sin x \\text{ is greatest, } 1, \\text{ at } x = 90^\\circ",
    "y = 3 \\times 1 = 3"
   ],
   "a": "3 \\text{ at } x = 90^\\circ"
  },
  {
   "q": "Solve $\\tan x = -2$ for $0^\\circ \\le x \\le 360^\\circ$, to 1 decimal place.",
   "steps": [
    "\\tan^{-1}(-2) = -63.4^\\circ",
    "\\tan x \\text{ repeats every } 180^\\circ: \\ -63.4^\\circ + 180^\\circ = 116.6^\\circ",
    "116.6^\\circ + 180^\\circ = 296.6^\\circ"
   ],
   "a": "116.6^\\circ,\\ 296.6^\\circ"
  }
 ]
});
