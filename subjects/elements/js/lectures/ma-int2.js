/* Elements lecture: Integration (Pearson Edexcel 9MA0, Pure Year 2 · Ch 11). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-int2",
 "viz": [
  "plot",
  {
   "f": [
    "1/(1+x^2)"
   ],
   "x": [
    -0.5,
    2.5
   ],
   "y": [
    -0.2,
    1.2
   ],
   "sx": 0.5,
   "sy": 0.5,
   "shade": [
    0,
    0,
    2
   ],
   "rect": [
    0,
    0,
    2,
    4
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "e^(0.5x)",
     "cos(x)"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -1.5,
     4
    ],
    "sx": 1,
    "sy": 1
   }
  ],
  "4": [
   "plot",
   {
    "x": [
     -3,
     3
    ],
    "y": [
     -1,
     6
    ],
    "sx": 1,
    "sy": 1,
    "field": "0.5*y",
    "sol": [
     -3,
     0.3
    ]
   }
  ]
 },
 "hook": "Year 2 integration brings a toolbox of techniques: standard integrals, spotting derivatives, integration by parts, the trapezium rule, and separating the variables in differential equations.",
 "ideas": [
  "The integral of e to the k x is one over k e to the k x. The integral of one over x is l n of the modulus of x. And the integral of cos k x is one over k sine k x. Always divide by the k.",
  "If the top of a fraction is the derivative of the bottom, the integral is the natural log of the bottom. Adjust a constant factor first if you need to.",
  "Integration by parts reverses the product rule. Choose u to be the part that gets simpler when you differentiate it, often a power of x, and let d v by d x be the rest.",
  "The trapezium rule estimates an area with straight-topped strips: h over two, times the first plus the last plus twice all the middle ordinates. More strips give a better estimate.",
  "In a separable differential equation, put all the y terms with d y and all the x terms with d x, then integrate both sides. Use the given condition to find the constant."
 ],
 "examples": [
  {
   "q": "Find $\\displaystyle\\int \\frac{2x}{x^2 + 1}\\,dx$.",
   "steps": [
    "\\text{The top is the derivative of the bottom}",
    "= \\ln(x^2 + 1) + c"
   ],
   "a": "\\ln(x^2 + 1) + c"
  },
  {
   "q": "Find $\\displaystyle\\int x e^{x}\\,dx$.",
   "steps": [
    "u = x,\\quad \\dfrac{dv}{dx} = e^x \\Rightarrow v = e^x",
    "\\int xe^x\\,dx = xe^x - \\int e^x\\,dx",
    "= xe^x - e^x + c"
   ],
   "a": "xe^x - e^x + c"
  },
  {
   "q": "Solve $\\dfrac{dy}{dx} = xy$, given that $y = 2$ when $x = 0$.",
   "steps": [
    "\\int \\dfrac1y\\,dy = \\int x\\,dx",
    "\\ln|y| = \\tfrac12x^2 + c \\Rightarrow y = Ae^{\\frac12x^2}",
    "y(0) = 2 \\Rightarrow A = 2: \\ y = 2e^{\\frac12x^2}"
   ],
   "a": "y = 2e^{\\frac12x^2}"
  },
  {
   "q": "Use the trapezium rule with $4$ strips to estimate $\\displaystyle\\int_0^2 \\frac{1}{1 + x^2}\\,dx$.",
   "steps": [
    "h = 0.5: \\ y = 1,\\ 0.8,\\ 0.5,\\ 0.3077,\\ 0.2",
    "\\tfrac{0.5}{2}\\left[1 + 2(0.8 + 0.5 + 0.3077) + 0.2\\right]",
    "= 1.104"
   ],
   "a": "1.104"
  },
  {
   "q": "Find $\\displaystyle\\int_1^e \\ln x\\,dx$.",
   "steps": [
    "u = \\ln x,\\ \\dfrac{dv}{dx} = 1: \\quad \\int \\ln x\\,dx = x\\ln x - \\int x \\cdot \\dfrac1x\\,dx",
    "= x\\ln x - x + c",
    "\\left[x\\ln x - x\\right]_1^e = (e - e) - (0 - 1) = 1"
   ],
   "a": "1"
  },
  {
   "q": "Use the substitution $u = 1 + x^2$ to find $\\displaystyle\\int_0^1 x(1 + x^2)^3\\,dx$.",
   "steps": [
    "\\dfrac{du}{dx} = 2x;\\quad x = 0 \\Rightarrow u = 1,\\quad x = 1 \\Rightarrow u = 2",
    "\\tfrac12\\int_1^2 u^3\\,du = \\tfrac12\\left[\\tfrac{u^4}{4}\\right]_1^2",
    "= \\tfrac12 \\times \\tfrac{15}{4} = \\tfrac{15}{8}"
   ],
   "a": "\\tfrac{15}{8}"
  },
  {
   "q": "Find $\\displaystyle\\int \\cos 3x\\,dx$ and $\\displaystyle\\int e^{-2x}\\,dx$.",
   "steps": [
    "\\int \\cos 3x\\,dx = \\tfrac13\\sin 3x + c",
    "\\int e^{-2x}\\,dx = -\\tfrac12e^{-2x} + c"
   ],
   "a": "\\tfrac13\\sin 3x + c,\\ -\\tfrac12e^{-2x} + c"
  },
  {
   "q": "Solve $\\dfrac{dy}{dx} = \\dfrac{y}{x}$ for $x, y > 0$, given that $y = 6$ when $x = 2$.",
   "steps": [
    "\\int \\dfrac1y\\,dy = \\int \\dfrac1x\\,dx \\Rightarrow \\ln y = \\ln x + c",
    "y = Ax",
    "6 = 2A \\Rightarrow y = 3x"
   ],
   "a": "y = 3x"
  }
 ]
});
