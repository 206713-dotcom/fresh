/* Elements lecture: Numerical methods (Pearson Edexcel 9MA0, Pure Year 2 · Ch 10). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-numeric",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-x-1"
   ],
   "x": [
    -1,
    2.5
   ],
   "y": [
    -3,
    5
   ],
   "sx": 0.5,
   "sy": 1,
   "pts": [
    [
     1,
     -1,
     "f(1) = −1"
    ],
    [
     2,
     5,
     "f(2) = 5"
    ],
    [
     1.3247,
     0,
     "root"
    ]
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "(x+1)^(1/3)"
    ],
    "x": [
     0,
     2
    ],
    "y": [
     0,
     2
    ],
    "sx": 0.5,
    "sy": 0.5,
    "cob": [
     0,
     0.2,
     6
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "x^3-x-1"
    ],
    "x": [
     0.5,
     2.2
    ],
    "y": [
     -2,
     6
    ],
    "sx": 0.5,
    "sy": 1,
    "tan": 0,
    "ta": [
     1.2,
     2
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "1/x"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -4,
     4
    ],
    "sx": 1,
    "sy": 1
   }
  ]
 },
 "hook": "Most equations cannot be solved exactly. Numerical methods find roots to any accuracy you like, by spotting sign changes and by iterating a formula until it settles down.",
 "ideas": [
  "If a continuous function is negative at one point and positive at another, its graph must cross the axis in between. A sign change locates a root.",
  "Rearrange f of x equals zero into x equals g of x, then iterate: put a starting value in, get a new value out, and repeat. A staircase or cobweb diagram shows whether the values close in on the root or run away.",
  "Newton–Raphson follows the tangent down to the axis: the next value is x minus f of x over f dash of x. When it works, it converges very fast.",
  "Methods can fail. A function with a jump, like one over x, can change sign without a root. And Newton–Raphson breaks down near a turning point, where f dash is zero."
 ],
 "examples": [
  {
   "q": "Show that $x^3 - x - 1 = 0$ has a root between $1$ and $2$.",
   "steps": [
    "f(1) = -1 < 0,\\quad f(2) = 5 > 0",
    "f \\text{ is continuous and changes sign, so there is a root between } 1 \\text{ and } 2"
   ],
   "a": "\\text{a sign change}"
  },
  {
   "q": "Use $x_{n+1} = \\sqrt[3]{x_n + 1}$ with $x_0 = 1$ to find $x_1$, $x_2$ and $x_3$.",
   "steps": [
    "x_1 = \\sqrt[3]{2} = 1.2599",
    "x_2 = \\sqrt[3]{2.2599} = 1.3123",
    "x_3 = \\sqrt[3]{2.3123} = 1.3224"
   ],
   "a": "1.3224"
  },
  {
   "q": "Apply one Newton–Raphson step to $f(x) = x^3 - x - 1$ from $x_0 = 1.5$.",
   "steps": [
    "f(1.5) = 0.875,\\quad f'(x) = 3x^2 - 1,\\quad f'(1.5) = 5.75",
    "x_1 = 1.5 - \\dfrac{0.875}{5.75} = 1.3478"
   ],
   "a": "1.3478"
  },
  {
   "q": "Show that $f(x) = e^x - 3x$ has a root between $0.6$ and $0.7$.",
   "steps": [
    "f(0.6) = e^{0.6} - 1.8 = 0.0221 > 0",
    "f(0.7) = e^{0.7} - 2.1 = -0.0862 < 0",
    "\\text{There is a sign change and } f \\text{ is continuous, so there is a root}"
   ],
   "a": "\\text{a sign change}"
  },
  {
   "q": "Explain why $f(x) = \\dfrac{1}{x - 2}$ changes sign between $x = 1$ and $x = 3$, but has no root there.",
   "steps": [
    "f(1) = -1,\\quad f(3) = 1",
    "f \\text{ is not continuous: it has an asymptote at } x = 2",
    "\\text{The sign change comes from the asymptote, not from a root}"
   ],
   "a": "\\text{a discontinuity at } x = 2"
  },
  {
   "q": "Use Newton–Raphson on $f(x) = x^2 - 5$, starting from $x_0 = 2$, to find $x_2$.",
   "steps": [
    "x_1 = 2 - \\dfrac{-1}{4} = 2.25",
    "x_2 = 2.25 - \\dfrac{0.0625}{4.5} = 2.2361"
   ],
   "a": "2.2361"
  }
 ]
});
