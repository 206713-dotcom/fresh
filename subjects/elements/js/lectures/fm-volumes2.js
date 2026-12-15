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
    "f": [
     "cosh(x)",
     "-cosh(x)"
    ],
    "x": [
     -1.8,
     1.8
    ],
    "y": [
     -2.2,
     2.2
    ],
    "sx": 1,
    "sy": 1,
    "shade": [
     0,
     -1,
     1
    ],
    "c": [
     "#2997ff",
     "rgba(41,151,255,.45)"
    ]
   }
  ],
  "2": [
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
  "4": [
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
 "hook": "So today, we're going to find volumes of solids made by spinning harder curves: sine waves, exponentials, and curves given by parameters. And by the end, you'll be able to find the volume of a shape like a rugby ball, made from a sine curve. Have a look at this arch of y equals sine x. Spin it about the x axis, and you get a smooth, pointed solid. The formula is the same as before. What's new is the integration.",
 "ideas": [
  "So what's harder this time? The formula is still pi times the integral of y squared. But squaring sine x gives sine squared x, and you can't integrate that directly. So use the double angle identity: sine squared x is a half, times one minus cos two x. Cos squared works the same way, with a plus sign. After that, it's routine.",
  "Exponentials and hyperbolic functions are friendlier. Square e to the x, and you get e to the two x, which integrates to a half e to the two x. For cosh squared x, there's an identity just like the trig one: a half, times one plus cosh two x. Notice the plus sign there. Hyperbolic identities often look like trig ones, but with a sign changed.",
  "Now curves given by parameters, with x and y both in terms of t. We still want pi times the integral of y squared, d x. But we can only integrate with respect to t. So swap d x for d x by d t, times d t. And here's the bit people forget: the limits must change to values of t too.",
  "About the y axis, everything swaps over. The volume is pi times the integral of x squared, times d y by d t, d t. Again, use t limits. A quick sketch helps: check which values of t give the bottom and the top of the region.",
  "What about a region trapped between two curves? Spin it, and you get a solid with a hole through the middle, like a ring. So rotate the outer curve, rotate the inner curve, and subtract. That's pi times the integral of the outer y squared, minus the inner y squared. Careful: that's not the same as squaring the difference. And first find where the curves meet, to get the limits."
 ],
 "trap": "In the parametric formula, the limits must be values of t, not x. Change them before you integrate.",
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
   "q": "The region under $y = \\cosh x$ for $-1 \\le x \\le 1$ is rotated through $2\\pi$ about the $x$-axis. Find the volume, to 3 significant figures.",
   "steps": [
    "V = \\pi\\int_{-1}^1 \\cosh^2x\\,dx = \\tfrac\\pi2\\int_{-1}^1 (1 + \\cosh 2x)\\,dx",
    "= \\tfrac\\pi2\\left[x + \\tfrac12\\sinh 2x\\right]_{-1}^1",
    "= \\tfrac\\pi2(2 + \\sinh 2) = 8.84"
   ],
   "a": "8.84",
   "say": [
    "Use cosh squared equals a half, one plus cosh two x.",
    "Integrate: x plus a half sinh two x.",
    "Between minus one and one, that's two plus sinh two, times pi over two: eight point eight four."
   ]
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
   "q": "A curve has $x = 2t$, $y = t^2$, for $0 \\le t \\le 2$. The region between the curve, the $y$-axis and the line $y = 4$ is rotated through $2\\pi$ about the $y$-axis. Find the volume.",
   "steps": [
    "V = \\pi\\int x^2\\dfrac{dy}{dt}\\,dt = \\pi\\int_0^2 4t^2 \\cdot 2t\\,dt",
    "= 8\\pi\\left[\\tfrac{t^4}{4}\\right]_0^2 = 32\\pi"
   ],
   "a": "32\\pi",
   "say": [
    "About the y axis, use x squared times d y by d t, with t going from nought to two.",
    "Integrate: thirty two pi. You can check it in Cartesian form, since y is x squared over four."
   ]
  },
  {
   "q": "The region between $y = x$ and $y = x^2$ is rotated through $2\\pi$ about the $x$-axis. Find the volume.",
   "steps": [
    "\\text{The curves meet at } x = 0 \\text{ and } x = 1",
    "V = \\pi\\int_0^1 (x^2 - x^4)\\,dx",
    "= \\pi\\left(\\tfrac13 - \\tfrac15\\right) = \\tfrac{2\\pi}{15}"
   ],
   "a": "\\tfrac{2\\pi}{15}"
  },
  {
   "q": "The region bounded by $y = e^x$, the $y$-axis and the line $y = e$ is rotated through $2\\pi$ about the $y$-axis. Find the exact volume.",
   "steps": [
    "x = \\ln y,\\quad V = \\pi\\int_1^e (\\ln y)^2\\,dy",
    "\\int (\\ln y)^2\\,dy = y(\\ln y)^2 - 2y\\ln y + 2y",
    "V = \\pi\\left[(e - 2e + 2e) - (0 - 0 + 2)\\right] = \\pi(e - 2)"
   ],
   "a": "\\pi(e - 2)",
   "say": [
    "About the y axis we need x in terms of y: x is l n y, and y goes from one to e.",
    "Integrate l n y, squared, by parts twice.",
    "Put in the limits: the volume is pi, times e minus two."
   ]
  },
  {
   "q": "The region under $y = e^x$ for $0 \\le x \\le \\ln 2$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
   "steps": [
    "V = \\pi\\int_0^{\\ln 2} e^{2x}\\,dx = \\tfrac\\pi2\\left[e^{2x}\\right]_0^{\\ln 2}",
    "= \\tfrac\\pi2(4 - 1) = \\tfrac{3\\pi}{2}"
   ],
   "a": "\\tfrac{3\\pi}2",
   "say": [
    "Square e to the x to get e to the two x, and integrate.",
    "e to the two l n two is four, so the volume is three pi over two."
   ]
  }
 ]
});
