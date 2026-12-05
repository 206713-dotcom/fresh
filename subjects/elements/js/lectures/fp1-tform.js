/* Elements lecture: The t-formulae (Pearson Edexcel 9FM0, Further Pure 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-tform",
 "viz": [
  "unit",
  {}
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "3*cos(x)+4*sin(x)",
     "3"
    ],
    "x": [
     0,
     6.3
    ],
    "y": [
     -6,
     6
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      0,
      3,
      "θ = 0"
     ],
     [
      1.8546,
      3,
      "θ = 1.85"
     ]
    ]
   }
  ]
 },
 "hook": "The t-formulae express sine, cos and tan of an angle in terms of one variable, t, the tangent of half the angle. They turn awkward trigonometric equations into ordinary algebra.",
 "ideas": [
  "With t equal to tan of theta over two, sine theta is two t over one plus t squared, cos theta is one minus t squared over one plus t squared, and tan theta is two t over one minus t squared.",
  "Substituting into a cos theta plus b sine theta equals c gives a quadratic in t. Solve it, then turn each t back into an angle with theta equals two arc tan t.",
  "The substitution misses theta equals pi, where tan of theta over two is undefined. Always test theta equals pi in the original equation separately.",
  "The same substitution can turn some trigonometric integrals into rational functions of t, which you can then integrate."
 ],
 "examples": [
  {
   "q": "Use $t = \\tan\\frac\\theta2$ to solve $3\\cos\\theta + 4\\sin\\theta = 3$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "3\\cdot\\dfrac{1 - t^2}{1 + t^2} + 4\\cdot\\dfrac{2t}{1 + t^2} = 3",
    "3 - 3t^2 + 8t = 3 + 3t^2 \\Rightarrow 2t(4 - 3t) = 0",
    "t = 0 \\Rightarrow \\theta = 0;\\quad t = \\tfrac43 \\Rightarrow \\theta = 2\\arctan\\tfrac43 = 1.85",
    "\\theta = \\pi: \\ -3 \\ne 3 \\text{, so there is no extra solution}"
   ],
   "a": "\\theta = 0,\\ 1.85"
  },
  {
   "q": "Show that $\\dfrac{1 - \\cos\\theta}{\\sin\\theta} = \\tan\\frac\\theta2$.",
   "steps": [
    "1 - \\cos\\theta = \\dfrac{2t^2}{1 + t^2}",
    "\\dfrac{2t^2}{1 + t^2} \\div \\dfrac{2t}{1 + t^2} = t = \\tan\\tfrac\\theta2"
   ],
   "a": "\\tan\\tfrac\\theta2"
  },
  {
   "q": "Use the substitution $t = \\tan\\frac x2$ to show that $\\displaystyle\\int_0^{\\pi/2} \\frac{1}{1 + \\sin x}\\,dx = 1$.",
   "steps": [
    "1 + \\sin x = \\dfrac{(1 + t)^2}{1 + t^2},\\quad dx = \\dfrac{2}{1 + t^2}\\,dt",
    "\\int_0^1 \\dfrac{2}{(1 + t)^2}\\,dt = \\left[-\\dfrac{2}{1 + t}\\right]_0^1",
    "= -1 + 2 = 1"
   ],
   "a": "1"
  },
  {
   "q": "If $\\tan\\frac\\theta2 = \\frac12$, find $\\sin\\theta$ and $\\cos\\theta$.",
   "steps": [
    "\\sin\\theta = \\dfrac{2 \\cdot \\frac12}{1 + \\frac14} = \\tfrac45",
    "\\cos\\theta = \\dfrac{1 - \\frac14}{1 + \\frac14} = \\tfrac35"
   ],
   "a": "\\tfrac45,\\ \\tfrac35"
  },
  {
   "q": "Use $t = \\tan\\frac\\theta2$ to solve $\\sin\\theta + \\cos\\theta = 1$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "\\dfrac{2t}{1 + t^2} + \\dfrac{1 - t^2}{1 + t^2} = 1 \\Rightarrow 2t + 1 - t^2 = 1 + t^2",
    "2t - 2t^2 = 0 \\Rightarrow t = 0 \\text{ or } t = 1",
    "\\theta = 0 \\text{ or } \\theta = \\tfrac\\pi2",
    "\\text{Check } \\theta = \\pi: \\ \\sin\\pi + \\cos\\pi = -1, \\text{ not a solution}"
   ],
   "a": "0,\\ \\tfrac\\pi2"
  },
  {
   "q": "Show that, with $t = \\tan\\frac\\theta2$, $\\dfrac{d\\theta}{dt} = \\dfrac{2}{1 + t^2}$.",
   "steps": [
    "\\dfrac{dt}{d\\theta} = \\tfrac12\\sec^2\\tfrac\\theta2",
    "= \\tfrac12\\left(1 + \\tan^2\\tfrac\\theta2\\right) = \\tfrac12(1 + t^2)",
    "\\dfrac{d\\theta}{dt} = \\dfrac{2}{1 + t^2}"
   ],
   "a": "\\dfrac{2}{1 + t^2}"
  },
  {
   "q": "Use the $t$-formulae to solve $2\\cos\\theta - \\sin\\theta = 2$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "\\dfrac{2(1 - t^2)}{1 + t^2} - \\dfrac{2t}{1 + t^2} = 2 \\Rightarrow 2 - 2t^2 - 2t = 2 + 2t^2",
    "4t^2 + 2t = 0 \\Rightarrow t = 0 \\text{ or } t = -\\tfrac12",
    "\\theta = 0 \\text{ or } \\theta = 2\\left(\\pi - \\arctan\\tfrac12\\right) = 5.36",
    "\\theta = \\pi: \\ 2\\cos\\pi - \\sin\\pi = -2, \\text{ not a solution}"
   ],
   "a": "0,\\ 5.36"
  }
 ]
});
