/* Elements lecture: Numerical methods (Pearson Edexcel 9FM0, Further Pure 1 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-numeric",
 "viz": [
  "plot",
  {
   "f": [
    "2*e^x-x-1"
   ],
   "x": [
    0,
    1.1
   ],
   "y": [
    0.5,
    4
   ],
   "sx": 0.25,
   "sy": 0.5,
   "pts": [
    [
     0,
     1
    ],
    [
     0.25,
     1.25
    ],
    [
     0.5,
     1.625
    ],
    [
     0.75,
     2.156
    ],
    [
     1,
     2.883
    ]
   ],
   "poly": true
  }
 ],
 "iv": {
  "3": [
   "plot",
   {
    "f": [
     "x^3"
    ],
    "x": [
     -0.2,
     2.2
    ],
    "y": [
     -1,
     9
    ],
    "sx": 0.5,
    "sy": 2,
    "shade": [
     0,
     0,
     2
    ]
   }
  ]
 },
 "hook": "Most differential equations cannot be solved exactly, and many integrals have no neat answer. Numerical methods step forward in small pieces and give answers as accurate as you need.",
 "ideas": [
  "Euler’s method steps along the tangent: the next y is the current y plus h times the gradient at the current point. Smaller steps give better accuracy.",
  "The midpoint method uses the gradient in the middle of a double step: the next y is the previous y plus two h times the gradient at the current point. It is usually more accurate than Euler.",
  "For second-order equations, approximate the second derivative by y one minus two y nought plus y minus one, all over h squared, and rearrange to step forward.",
  "Simpson’s rule fits parabolas through the strips: h over three, times the ends, plus four times the odd ordinates, plus twice the even ones. It needs an even number of strips."
 ],
 "examples": [
  {
   "q": "Use Euler's method with $h = 0.25$ on $y' = x + y$, $y(0) = 1$, to estimate $y(0.5)$.",
   "steps": [
    "y_1 = 1 + 0.25(0 + 1) = 1.25",
    "y_2 = 1.25 + 0.25(0.25 + 1.25) = 1.625"
   ],
   "a": "1.625"
  },
  {
   "q": "For $y' = x + y$ with $h = 0.25$, $y_0 = 1$ and $y_1 = 1.25$, use the midpoint method to estimate $y_2$.",
   "steps": [
    "y_2 = y_0 + 2h\\left(\\dfrac{dy}{dx}\\right)_1",
    "= 1 + 0.5(0.25 + 1.25) = 1.75"
   ],
   "a": "1.75"
  },
  {
   "q": "Use Simpson's rule with $2$ strips to estimate $\\int_0^2 x^3\\,dx$.",
   "steps": [
    "h = 1: \\ y_0 = 0,\\ y_1 = 1,\\ y_2 = 8",
    "\\tfrac13\\left[0 + 4(1) + 8\\right] = 4",
    "\\text{Exactly right, because Simpson's rule is exact for cubics}"
   ],
   "a": "4"
  }
 ]
});
