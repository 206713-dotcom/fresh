/* Elements lecture: Methods in differential equations (Pearson Edexcel 9FM0, Core Pure 2 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-de",
 "viz": [
  "plot",
  {
   "x": [
    -3,
    3
   ],
   "y": [
    -3,
    4
   ],
   "sx": 1,
   "sy": 1,
   "field": "x-y",
   "sol": [
    -3,
    3.5
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "e^(-0.5x)*cos(3x)",
     "e^(-0.5x)",
     "-e^(-0.5x)"
    ],
    "x": [
     0,
     6
    ],
    "y": [
     -1.2,
     1.2
    ],
    "sx": 1,
    "sy": 0.5,
    "c": [
     "#2997ff",
     "rgba(245,245,247,.35)",
     "rgba(245,245,247,.35)"
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "e^(-x)*cos(2*x)"
    ],
    "x": [
     0,
     5
    ],
    "y": [
     -1,
     1.2
    ],
    "sx": 1,
    "sy": 0.5
   }
  ]
 },
 "hook": "Differential equations describe how things change, from cooling coffee to vibrating bridges. This lecture solves first-order linear equations with an integrating factor and second-order equations with an auxiliary equation.",
 "ideas": [
  "For d y by d x plus P y equals Q, multiply everything by the integrating factor, e to the integral of P. The left side becomes the derivative of y times the integrating factor, so you can integrate both sides.",
  "For a second-order equation a y double dash plus b y dash plus c y equals zero, try y equals e to the m x. That gives the auxiliary equation a m squared plus b m plus c equals zero.",
  "The roots decide the form. Two real roots give A e to the m one x plus B e to the m two x. A repeated root gives A plus B x, times e to the m x. Complex roots p plus or minus q i give e to the p x, times A cos q x plus B sine q x.",
  "When the right-hand side is not zero, the general solution is the complementary function plus a particular integral. Try a particular integral of the same form as the right-hand side.",
  "Boundary conditions, such as values of y and y dash at x equals zero, give equations for the constants A and B."
 ],
 "examples": [
  {
   "q": "Solve $\\dfrac{dy}{dx} + \\dfrac{y}{x} = x$ for $x > 0$.",
   "steps": [
    "\\text{Integrating factor } e^{\\int \\frac1x\\,dx} = x",
    "\\dfrac{d}{dx}(xy) = x^2 \\Rightarrow xy = \\tfrac{x^3}{3} + c",
    "y = \\tfrac{x^2}{3} + \\tfrac cx"
   ],
   "a": "y = \\tfrac{x^2}3 + \\tfrac cx"
  },
  {
   "q": "Find the general solution of $y'' - 5y' + 6y = 0$.",
   "steps": [
    "m^2 - 5m + 6 = 0 \\Rightarrow m = 2 \\text{ or } 3",
    "y = Ae^{2x} + Be^{3x}"
   ],
   "a": "y = Ae^{2x} + Be^{3x}"
  },
  {
   "q": "Find the general solution of $y'' + 2y' + 5y = 0$.",
   "steps": [
    "m^2 + 2m + 5 = 0 \\Rightarrow m = -1 \\pm 2i",
    "y = e^{-x}(A\\cos 2x + B\\sin 2x)"
   ],
   "a": "y = e^{-x}(A\\cos 2x + B\\sin 2x)"
  },
  {
   "q": "Find a particular integral for $y'' - 3y' + 2y = 4x$.",
   "steps": [
    "\\text{Try } y = ax + b: \\ y' = a,\\ y'' = 0",
    "-3a + 2(ax + b) = 4x \\Rightarrow 2a = 4,\\ -3a + 2b = 0",
    "a = 2,\\ b = 3: \\ y = 2x + 3"
   ],
   "a": "y = 2x + 3"
  }
 ]
});
