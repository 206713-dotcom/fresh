/* Elements lecture: Differentiation (Pearson Edexcel 9MA0, Pure Year 2 · Ch 9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-diff2",
 "viz": [
  "plot",
  {
   "f": [
    "sin(x)",
    "cos(x)"
   ],
   "x": [
    -3.2,
    6.4
   ],
   "y": [
    -1.6,
    1.6
   ],
   "sx": 1.5708,
   "sy": 0.5,
   "nums": false,
   "tan": 0
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "x": [
     -6.5,
     6.5
    ],
    "y": [
     -5,
     5
    ],
    "sx": 1,
    "sy": 1,
    "par": [
     {
      "x": "5cos(t)",
      "y": "5sin(t)",
      "t": [
       0,
       "2pi"
      ]
     }
    ],
    "pts": [
     [
      3,
      4,
      "(3, 4)"
     ]
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "x^3-3x^2+2"
    ],
    "x": [
     -1.2,
     3.2
    ],
    "y": [
     -3,
     3
    ],
    "sx": 1,
    "sy": 1,
    "tan": 0,
    "pts": [
     [
      1,
      0,
      "inflection"
     ]
    ]
   }
  ]
 },
 "hook": "Year 2 differentiation can handle almost any function. With the derivatives of the standard functions and three rules for combining them, you can differentiate products, quotients, compositions, parametric curves and implicit equations.",
 "ideas": [
  "Learn the standard derivatives. Sine x gives cos x, cos x gives minus sine x, e to the x gives itself, and l n x gives one over x. The angles must be in radians.",
  "The chain rule handles a function of a function: differentiate the outside, then multiply by the derivative of the inside. The product rule is u dash v plus u v dash. The quotient rule is u dash v minus u v dash, over v squared.",
  "For a parametric curve, d y by d x is d y by d t divided by d x by d t. For an implicit equation, differentiate every term with respect to x, and every y term picks up a factor of d y by d x.",
  "A curve is convex where the second derivative is positive, bending upwards, and concave where it is negative. A point of inflection is where the concavity changes over."
 ],
 "examples": [
  {
   "q": "Differentiate $y = x^2\\sin x$.",
   "steps": [
    "u = x^2,\\ v = \\sin x",
    "\\dfrac{dy}{dx} = 2x\\sin x + x^2\\cos x"
   ],
   "a": "2x\\sin x + x^2\\cos x"
  },
  {
   "q": "Differentiate $y = e^{3x^2}$.",
   "steps": [
    "\\text{Chain rule with } u = 3x^2",
    "\\dfrac{dy}{dx} = 6x\\,e^{3x^2}"
   ],
   "a": "6xe^{3x^2}"
  },
  {
   "q": "Find $\\dfrac{dy}{dx}$ for $x^2 + y^2 = 25$, and the gradient at $(3, 4)$.",
   "steps": [
    "2x + 2y\\dfrac{dy}{dx} = 0",
    "\\dfrac{dy}{dx} = -\\dfrac xy",
    "\\text{At } (3, 4): \\ -\\tfrac34"
   ],
   "a": "-\\tfrac34"
  },
  {
   "q": "Differentiate $y = \\dfrac{\\ln x}{x}$.",
   "steps": [
    "u = \\ln x,\\ v = x",
    "\\dfrac{dy}{dx} = \\dfrac{\\frac1x \\cdot x - \\ln x \\cdot 1}{x^2}",
    "= \\dfrac{1 - \\ln x}{x^2}"
   ],
   "a": "\\dfrac{1 - \\ln x}{x^2}"
  }
 ]
});
