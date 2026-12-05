/* Elements lecture: Trigonometric functions (Pearson Edexcel 9MA0, Pure Year 2 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-trigfun",
 "viz": [
  "plot",
  {
   "f": [
    "1/cos(x)",
    "1/sin(x)"
   ],
   "x": [
    -6.3,
    6.3
   ],
   "y": [
    -4,
    4
   ],
   "sx": 1.5708,
   "sy": 1,
   "nums": false
  }
 ],
 "iv": {
  "1": [
   "unit",
   {
    "wave": true,
    "fn": "tan"
   }
  ],
  "2": [
   "plot",
   {
    "x": [
     -1.6,
     1.6
    ],
    "y": [
     -1.8,
     1.8
    ],
    "sx": 0.5,
    "sy": 0.5,
    "par": [
     {
      "x": "sin(t)",
      "y": "t",
      "t": [
       "-pi/2",
       "pi/2"
      ]
     },
     {
      "x": "t",
      "y": "t",
      "t": [
       -1.6,
       1.6
      ]
     }
    ]
   }
  ]
 },
 "hook": "Three more trigonometric functions, secant, cosecant and cotangent, are the reciprocals of the familiar ones. Together with two new identities and the inverse functions, they complete the trigonometry toolkit.",
 "ideas": [
  "Sec is one over cos, cosec is one over sine, and cot is one over tan. Their graphs have gaps wherever the original function is zero, with asymptotes there.",
  "Divide sine squared plus cos squared equals one by cos squared, and you get one plus tan squared equals sec squared. Divide by sine squared instead, and you get one plus cot squared equals cosec squared.",
  "Arc sine, arc cos and arc tan undo the trig functions, but only on a restricted domain, so that each output is unique. Arc sine always gives an angle between minus pi over two and pi over two.",
  "To prove an identity, start from the more complicated side and use identities until it becomes the other side. Never work on both sides at once as if it were an equation."
 ],
 "examples": [
  {
   "q": "Solve $\\sec\\theta = 2$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "\\cos\\theta = \\tfrac12",
    "\\theta = \\tfrac\\pi3 \\text{ or } \\tfrac{5\\pi}{3}"
   ],
   "a": "\\tfrac\\pi3,\\ \\tfrac{5\\pi}3"
  },
  {
   "q": "Solve $\\tan^2\\theta + \\sec\\theta = 1$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "\\sec^2\\theta - 1 + \\sec\\theta = 1 \\Rightarrow \\sec^2\\theta + \\sec\\theta - 2 = 0",
    "(\\sec\\theta + 2)(\\sec\\theta - 1) = 0",
    "\\cos\\theta = -\\tfrac12 \\text{ or } \\cos\\theta = 1",
    "\\theta = 0^\\circ,\\ 120^\\circ,\\ 240^\\circ"
   ],
   "a": "0^\\circ,\\ 120^\\circ,\\ 240^\\circ"
  },
  {
   "q": "Prove that $\\tan\\theta + \\cot\\theta \\equiv \\dfrac{1}{\\sin\\theta\\cos\\theta}$.",
   "steps": [
    "\\tan\\theta + \\cot\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta}",
    "= \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta}",
    "= \\dfrac{1}{\\sin\\theta\\cos\\theta}"
   ],
   "a": "\\text{as required}"
  }
 ]
});
