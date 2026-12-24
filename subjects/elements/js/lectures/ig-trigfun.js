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
   "tri",
   {
    "p": [
     [
      0,
      0
     ],
     [
      1,
      0
     ],
     [
      1,
      1
     ]
    ],
    "s": [
     "1",
     "1",
     "√2"
    ],
    "right": 1,
    "ang": [
     [
      0,
      "45°"
     ]
    ]
   }
  ],
  "2": [
   "unit",
   {
    "wave": true,
    "fn": "tan"
   }
  ],
  "4": [
   "unit",
   {
    "wave": true,
    "fn": "tan"
   }
  ],
  "5": [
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
  ],
  "6": [
   "plot",
   {
    "f": [
     "cos(x*pi/180)"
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
     -0.5
    ],
    "pts": [
     [
      120,
      -0.5,
      "120°"
     ],
     [
      240,
      -0.5,
      "240°"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to see sine, cosine and tangent as waves that go on for ever, not just ratios in a triangle. And by the end, you'll be able to solve equations like sine x equals a half and find every answer between nought and three hundred and sixty degrees. Here's where those waves turn up in real life. The height of a seat on a big wheel rises and falls in a sine wave as the wheel turns. So does the alternating current in the wires of your home.",
 "ideas": [
  "Where do the exact values come from? Two special triangles. Half of an equilateral triangle with sides of two has sides one, root three and two, like the one on the board. From the thirty degree corner, the opposite side is one and the hypotenuse is two, so sine thirty is a half. Cos thirty is root three over two, and tan sixty is root three. And half of a square with sides of one gives the forty five degree values, so tan forty five is one.",
  "Let's fill in the rest of the table. At nought degrees, sine is zero and cos is one, and at ninety degrees it's the other way round. In the half square on the board, sine and cos of forty five are both one over root two, which is root two over two. Sine sixty is root three over two, cos sixty is a half, and tan thirty is one over root three, or root three over three. Notice that sine thirty equals cos sixty. That's no coincidence, because they come from the same triangle.",
  "Here's the big idea. Sine, cosine and tangent aren't just ratios in triangles. They're functions of any angle, with graphs that repeat for ever. The sine and cosine graphs are waves between minus one and one that repeat every three hundred and sixty degrees. The tangent graph repeats every one hundred and eighty degrees. Have a look at the point going round the circle on the board, drawing the graph as it goes.",
  "The graphs are symmetrical, and that's how a second solution appears. Sine of x equals sine of one eighty minus x, because the sine wave is symmetrical about ninety degrees. Cos of x equals cos of three sixty minus x, because the cos wave is symmetrical about one eighty. So whenever your calculator gives you one angle, the symmetry gives you its partner.",
  "What about tan? Its graph has gaps at ninety and two hundred and seventy degrees, where it shoots off towards infinity. Those vertical lines are asymptotes, because tan ninety can't be worked out. And since tan repeats every one eighty degrees, its second solution is always one eighty more than the first. So tan x equals one gives forty five degrees and two hundred and twenty five degrees.",
  "Let's solve sine x equals a half, between nought and three sixty. The calculator gives thirty degrees. Have a look at the graph: the line y equals a half crosses the wave twice. The symmetry gives one eighty minus thirty, which is one hundred and fifty degrees. So there are two answers, and the exam expects both.",
  "Often the equation needs tidying up first. For two cos x plus one equals zero, get cos x on its own: cos x equals minus a half. The calculator gives one hundred and twenty degrees. Then use the symmetry of cos: three sixty minus one twenty is two hundred and forty. So the solutions are one hundred and twenty and two hundred and forty degrees, where the line crosses the wave on the board."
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
  },
  {
   "q": "Solve $\\sin x = \\dfrac{\\sqrt3}{2}$ for $0^\\circ \\le x \\le 360^\\circ$.",
   "steps": [
    "\\sin 60^\\circ = \\dfrac{\\sqrt3}{2},\\ \\ x = 60^\\circ",
    "x = 180^\\circ - 60^\\circ = 120^\\circ"
   ],
   "a": "60^\\circ,\\ 120^\\circ",
   "say": [
    "Root three over two is the exact value of sine sixty, so x is sixty degrees.",
    "Sine is symmetrical about ninety, so the other solution is one eighty minus sixty, one hundred and twenty degrees."
   ]
  },
  {
   "q": "Solve $3\\tan x + 3 = 0$ for $0^\\circ \\le x \\le 360^\\circ$.",
   "steps": [
    "\\tan x = -1",
    "\\tan^{-1}(-1) = -45^\\circ",
    "-45^\\circ + 180^\\circ = 135^\\circ,\\ \\ 135^\\circ + 180^\\circ = 315^\\circ"
   ],
   "a": "135^\\circ,\\ 315^\\circ",
   "say": [
    "Take three and divide by three: tan x is minus one.",
    "The calculator gives minus forty five degrees, which is outside the range.",
    "Tan repeats every one eighty, so add one eighty to get one hundred and thirty five, and again to get three hundred and fifteen."
   ]
  }
 ]
});
