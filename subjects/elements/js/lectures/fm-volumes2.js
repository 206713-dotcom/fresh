/* Elements lecture: Volumes of revolution (Pearson Edexcel 9FM0, Core Pure 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-volumes2",
 "viz": [
  "plot",
  {
   "f": [
    "sin(x)",
    "-sin(x)"
   ],
   "x": [
    -0.5,
    3.6
   ],
   "y": [
    -1.4,
    1.4
   ],
   "sx": 0.5,
   "sy": 0.5,
   "shade": [
    0,
    0,
    "pi"
   ],
   "c": [
    "#2997ff",
    "rgba(41,151,255,.45)"
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "x": [
     -0.5,
     4.5
    ],
    "y": [
     -4.5,
     4.5
    ],
    "sx": 1,
    "sy": 1,
    "par": [
     {
      "x": "t^2",
      "y": "2t",
      "t": [
       -2,
       2
      ]
     }
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "x",
     "x^2"
    ],
    "x": [
     -0.2,
     1.3
    ],
    "y": [
     -0.2,
     1.3
    ],
    "sx": 0.5,
    "sy": 0.5,
    "pts": [
     [
      0,
      0
     ],
     [
      1,
      1
     ]
    ]
   }
  ]
 },
 "hook": "Volumes of revolution in Core Pure 2 bring harder integrals: trigonometric ones that need identities, curves given parametrically, and regions trapped between two curves.",
 "ideas": [
  "The formula is still pi times the integral of y squared, but squaring may give something like sine squared x. Use the double-angle identity to rewrite it as a half, one minus cos two x, before integrating.",
  "For a parametric curve rotated about the x axis, change variable: the volume is pi times the integral of y squared times d x by d t, d t. The limits must be values of t.",
  "About the y axis, the parametric version is pi times the integral of x squared times d y by d t, d t.",
  "For a region between two curves, rotate the outer curve, rotate the inner curve, and subtract: the volume is pi times the integral of outer squared minus inner squared."
 ],
 "examples": [
  {
   "q": "The region under $y = \\sin x$ for $0 \\le x \\le \\pi$ is rotated through $2\\pi$ about the $x$-axis. Find the volume.",
   "steps": [
    "V = \\pi\\int_0^\\pi \\sin^2x\\,dx = \\tfrac\\pi2\\int_0^\\pi (1 - \\cos 2x)\\,dx",
    "= \\tfrac\\pi2\\left[x - \\tfrac12\\sin 2x\\right]_0^\\pi = \\tfrac{\\pi^2}{2}"
   ],
   "a": "\\tfrac{\\pi^2}2"
  },
  {
   "q": "A curve has $x = t^2$, $y = 2t$, for $0 \\le t \\le 2$. It is rotated through $2\\pi$ about the $x$-axis. Find the volume.",
   "steps": [
    "V = \\pi\\int y^2\\dfrac{dx}{dt}\\,dt = \\pi\\int_0^2 4t^2 \\cdot 2t\\,dt",
    "= 8\\pi\\left[\\tfrac{t^4}{4}\\right]_0^2 = 32\\pi"
   ],
   "a": "32\\pi"
  },
  {
   "q": "The region between $y = x$ and $y = x^2$ is rotated through $2\\pi$ about the $x$-axis. Find the volume.",
   "steps": [
    "\\text{The curves meet at } x = 0 \\text{ and } x = 1",
    "V = \\pi\\int_0^1 (x^2 - x^4)\\,dx",
    "= \\pi\\left(\\tfrac13 - \\tfrac15\\right) = \\tfrac{2\\pi}{15}"
   ],
   "a": "\\tfrac{2\\pi}{15}"
  }
 ]
});
