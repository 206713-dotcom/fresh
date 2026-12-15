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
  "2": [
   "unit",
   {
    "wave": true,
    "fn": "tan"
   }
  ],
  "3": [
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
 "hook": "So today, we're going to meet three new trig functions, secant, cosecant and cotangent, and then run the trig functions backwards. And by the end, you'll be able to solve equations and prove identities that mix all six. Have a look at these curves. They're sec x and cosec x, and they look nothing like a wave: they're U shapes, cut off by asymptotes. But every single point on them comes straight from cos and sine. So let's see how.",
 "ideas": [
  "So what are sec, cosec and cot? They're just reciprocals. Sec theta is one over cos theta, cosec theta is one over sine theta, and cot theta is one over tan theta. Here's a way to remember which is which: look at the third letter. Sec goes with cos, cosec goes with sine, and cot goes with tan.",
  "What do their graphs look like? Have a look at the board. Wherever cos is zero, sec is one over zero, so there's an asymptote. Where cos is one, sec is one too. And since cos is never bigger than one, sec is never between minus one and one. So the range of sec and cosec is y less than or equal to minus one, or y greater than or equal to one. Cot has asymptotes wherever sine is zero, and repeats every pi.",
  "There are two new identities, and you don't need to memorise them. Start with sine squared plus cos squared equals one. Divide every term by cos squared, and you get tan squared plus one equals sec squared. Divide by sine squared instead, and you get one plus cot squared equals cosec squared. Use them to turn an equation with two functions into one.",
  "Now run them backwards. Arcsine of x is the angle whose sine is x. But here's the problem: lots of angles have the same sine. So to make arcsine a function, we only allow answers between minus pi over two and pi over two. Arccos gives answers from nought to pi, and arctan gives answers strictly between minus pi over two and pi over two. Have a look at the board: the graph of arcsine is the sine graph's reflection in y equals x.",
  "So how do you prove an identity? Pick the more complicated side, and work on it alone until it turns into the other side. Don't move things across the equals sign, because you're trying to show they're equal, not assuming it. Useful moves: write everything in sine and cos, combine fractions, and look for sine squared plus cos squared."
 ],
 "examples": [
  {
   "q": "Solve $\\sec\\theta = 2$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "\\cos\\theta = \\tfrac12",
    "\\theta = \\tfrac\\pi3 \\text{ or } \\tfrac{5\\pi}{3}"
   ],
   "a": "\\tfrac\\pi3,\\ \\tfrac{5\\pi}3",
   "say": [
    "Sec theta is two, so cos theta is a half.",
    "Cos is a half at pi over three, and again at two pi minus pi over three, which is five pi over three."
   ]
  },
  {
   "q": "Solve $\\tan^2\\theta + \\sec\\theta = 1$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "\\sec^2\\theta - 1 + \\sec\\theta = 1 \\Rightarrow \\sec^2\\theta + \\sec\\theta - 2 = 0",
    "(\\sec\\theta + 2)(\\sec\\theta - 1) = 0",
    "\\cos\\theta = -\\tfrac12 \\text{ or } \\cos\\theta = 1",
    "\\theta = 0^\\circ,\\ 120^\\circ,\\ 240^\\circ"
   ],
   "a": "0^\\circ,\\ 120^\\circ,\\ 240^\\circ",
   "say": [
    "Swap tan squared for sec squared minus one, and you get a quadratic in sec: sec squared theta plus sec theta minus two equals zero.",
    "Factorise: sec theta plus two, times sec theta minus one.",
    "Flip each one to cos: cos theta is minus a half, or cos theta is one.",
    "So theta is nought, one hundred and twenty and two hundred and forty degrees."
   ]
  },
  {
   "q": "Prove that $\\tan\\theta + \\cot\\theta \\equiv \\dfrac{1}{\\sin\\theta\\cos\\theta}$.",
   "steps": [
    "\\tan\\theta + \\cot\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta}",
    "= \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta}",
    "= \\dfrac{1}{\\sin\\theta\\cos\\theta}"
   ],
   "a": "\\text{as required}",
   "say": [
    "Write tan and cot in terms of sine and cos.",
    "Put them over a common denominator: sine squared plus cos squared over sine cos.",
    "The top is one, so it's one over sine theta cos theta, as required."
   ]
  },
  {
   "q": "Find the exact value of $\\arccos\\left(-\\frac12\\right)$ and of $\\arctan\\sqrt3$.",
   "steps": [
    "\\cos\\theta = -\\tfrac12 \\text{ with } 0 \\le \\theta \\le \\pi: \\ \\theta = \\tfrac{2\\pi}{3}",
    "\\tan\\theta = \\sqrt3 \\text{ with } -\\tfrac\\pi2 < \\theta < \\tfrac\\pi2: \\ \\theta = \\tfrac\\pi3"
   ],
   "a": "\\tfrac{2\\pi}{3} \\text{ and } \\tfrac\\pi3",
   "say": [
    "Arccos gives an angle from nought to pi, and cos is minus a half at two pi over three.",
    "Arctan gives an angle between minus pi over two and pi over two, and tan is root three at pi over three."
   ]
  },
  {
   "q": "State the range of $y = 3 + 2\\sec x$.",
   "steps": [
    "\\sec x \\le -1 \\text{ or } \\sec x \\ge 1",
    "2\\sec x \\le -2 \\text{ or } 2\\sec x \\ge 2",
    "y \\le 1 \\text{ or } y \\ge 5"
   ],
   "a": "y \\le 1 \\text{ or } y \\ge 5",
   "say": [
    "Sec x is never between minus one and one.",
    "Doubling it: two sec x is at most minus two, or at least two.",
    "Add three: y is at most one, or at least five."
   ]
  },
  {
   "q": "Solve $2\\cot^2\\theta - 5\\operatorname{cosec}\\theta + 4 = 0$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "2(\\operatorname{cosec}^2\\theta - 1) - 5\\operatorname{cosec}\\theta + 4 = 0",
    "2\\operatorname{cosec}^2\\theta - 5\\operatorname{cosec}\\theta + 2 = 0 \\Rightarrow (2\\operatorname{cosec}\\theta - 1)(\\operatorname{cosec}\\theta - 2) = 0",
    "\\operatorname{cosec}\\theta = \\tfrac12 \\text{ is impossible}; \\ \\operatorname{cosec}\\theta = 2 \\Rightarrow \\sin\\theta = \\tfrac12",
    "\\theta = 30^\\circ,\\ 150^\\circ"
   ],
   "a": "30^\\circ,\\ 150^\\circ",
   "say": [
    "Swap cot squared for cosec squared minus one, so everything is in cosec.",
    "Tidy up and factorise: two cosec theta minus one, times cosec theta minus two.",
    "Cosec can't be a half, because it's never between minus one and one, so cosec theta is two, and sine theta is a half.",
    "So theta is thirty or one hundred and fifty degrees."
   ]
  }
 ]
});
