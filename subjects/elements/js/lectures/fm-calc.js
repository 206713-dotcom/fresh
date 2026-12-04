/* Elements lecture: Methods in calculus (Pearson Edexcel 9FM0, Core Pure 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-calc",
 "viz": [
  "plot",
  {
   "f": [
    "1/x^2"
   ],
   "x": [
    0,
    6
   ],
   "y": [
    0,
    2
   ],
   "sx": 1,
   "sy": 0.5,
   "shade": [
    0,
    1,
    6
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "sin(x)"
    ],
    "x": [
     0,
     3.3
    ],
    "y": [
     -0.2,
     1.2
    ],
    "sx": 0.5,
    "sy": 0.25,
    "hl": [
     0.6366
    ],
    "shade": [
     0,
     0,
     "pi"
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "1/(1+x^2)"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -0.2,
     1.2
    ],
    "sx": 1,
    "sy": 0.25
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "1/(9+x^2)"
    ],
    "x": [
     -6,
     6
    ],
    "y": [
     -0.03,
     0.14
    ],
    "sx": 1,
    "sy": 0.05,
    "shade": [
     0,
     0,
     3
    ]
   }
  ]
 },
 "hook": "This lecture pushes integration further: areas that stretch to infinity but are still finite, average values of functions, and the inverse trigonometric functions that appear when you integrate certain fractions.",
 "ideas": [
  "An improper integral has an infinite limit, or an integrand that blows up. Replace the awkward limit with t, integrate, and see what happens as t tends to the limit. If the result settles to a number, the integral converges.",
  "The mean value of a function over an interval is its integral divided by the length of the interval: the height of the rectangle with the same area.",
  "The derivative of arc sine x is one over the square root of one minus x squared, and the derivative of arc tan x is one over one plus x squared.",
  "So the integral of one over a squared plus x squared is one over a, arc tan x over a. And the integral of one over the square root of a squared minus x squared is arc sine x over a.",
  "When partial fractions leave a quadratic factor that will not factorise, split its numerator so that one part gives a logarithm and the other an arc tan."
 ],
 "examples": [
  {
   "q": "Evaluate $\\displaystyle\\int_1^\\infty \\frac{1}{x^2}\\,dx$.",
   "steps": [
    "\\int_1^t x^{-2}\\,dx = \\left[-\\tfrac1x\\right]_1^t = 1 - \\tfrac1t",
    "\\text{As } t \\to \\infty,\\ \\tfrac1t \\to 0",
    "\\int_1^\\infty \\tfrac{1}{x^2}\\,dx = 1"
   ],
   "a": "1"
  },
  {
   "q": "Find the mean value of $\\sin x$ on the interval $[0, \\pi]$.",
   "steps": [
    "\\dfrac{1}{\\pi}\\int_0^\\pi \\sin x\\,dx = \\dfrac1\\pi\\left[-\\cos x\\right]_0^\\pi",
    "= \\dfrac{2}{\\pi}"
   ],
   "a": "\\tfrac2\\pi"
  },
  {
   "q": "Find $\\displaystyle\\int_0^3 \\frac{1}{9 + x^2}\\,dx$.",
   "steps": [
    "\\int \\dfrac{1}{3^2 + x^2}\\,dx = \\tfrac13\\arctan\\tfrac x3",
    "\\left[\\tfrac13\\arctan\\tfrac x3\\right]_0^3 = \\tfrac13 \\cdot \\tfrac\\pi4",
    "= \\tfrac{\\pi}{12}"
   ],
   "a": "\\tfrac\\pi{12}"
  }
 ]
});
