/* Elements lecture: am-expgraph (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-expgraph",
 "viz": [
  "plot",
  {
   "f": [
    "e^x",
    "ln(x)",
    "x"
   ],
   "x": [
    -3,
    5
   ],
   "y": [
    -3,
    5
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a",
    "rgba(245,245,247,.45)"
   ]
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "3^x",
     "ln(x)/ln(3)",
     "x"
    ],
    "x": [
     -3,
     5
    ],
    "y": [
     -3,
     5
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "#ffd60a",
     "rgba(245,245,247,.45)"
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "2*e^(0.5*x)-3",
     "-3"
    ],
    "x": [
     -6,
     4
    ],
    "y": [
     -4,
     8
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "rgba(245,245,247,.45)"
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "2*ln(x+3)"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -4,
     5
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     -3
    ],
    "pts": [
     [
      -2,
      0,
      "(−2, 0)"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to meet the most important number in calculus, e, and its partner, the natural logarithm. And by the end, you'll be able to sketch their graphs with every asymptote labelled, and solve equations with e and ln in them. Here's where e came from. In 1683, Jacob Bernoulli was studying compound interest. He asked what happens if you add the interest more and more often, every month, every day, every second. The answer settled down to a number, about two point seven one eight, and that number is e.",
 "ideas": [
  "So what is ln x? Well, it's just log base e of x, the natural logarithm. That means e and ln undo each other. e to the ln x is x, and ln of e to the x is x. Whenever you see them side by side, they cancel. That's the move you'll use in almost every equation today.",
  "Now the graphs. Have a look at y equals e to the x. It goes through nought, one, and it climbs faster and faster to the right. To the left it gets closer and closer to the x axis but never touches it, so y equals zero is an asymptote. And y equals ln x is its reflection in the line y equals x. It goes through one, nought, and it has the y axis as an asymptote.",
  "Is e special, or does any base do this? Any base bigger than one gives the same shape. Three to the x also goes through nought, one, with the x axis as an asymptote. And log base three of x is its reflection, through one, nought. Notice why both exponentials go through nought, one: anything to the power zero is one. The base only changes how steep the curve is.",
  "What happens when we transform the graph? Take A e to the k x, plus c. The plus c lifts the whole curve up by c, so the asymptote moves from y equals zero to y equals c. To find where it crosses the y axis, put x equal to zero. e to the zero is one, so you get A plus c. The exam always wants the asymptote written as an equation, like y equals minus three.",
  "And the log graph? For k ln of a x plus b, the danger is the inside of the log. You can't take the log of zero or a negative number. So the asymptote is where the inside is zero: x equals minus b over a. For two ln of x plus three, that's x equals minus three. It crosses the x axis where the inside equals one, because ln one is zero. That's at minus two, nought.",
  "Now let's solve. e to the two x equals seven. Take ln of both sides, and the ln cancels the e. So two x is ln seven, and x is a half ln seven. Going the other way, ln of x plus one equals three. Take e to the power of both sides: x plus one is e cubed. So x is e cubed minus one.",
  "Here's the surprising part. Some of these equations are quadratics in disguise. Take three e to the x equals twelve minus five e to the minus x. Multiply everything by e to the x, and e to the minus x times e to the x is just one. You get three e to the two x minus twelve e to the x plus five equals zero. Now let u be e to the x, and solve the quadratic. The same trick works with logs: in two, ln five x all squared, plus ln five x, minus six, just let u be ln five x."
 ],
 "examples": [
  {
   "q": "Solve $3e^x = 12 - 5e^{-x}$, giving your answers correct to 3 significant figures.",
   "steps": [
    "3e^{2x} = 12e^x - 5",
    "3u^2 - 12u + 5 = 0, \\ u = e^x",
    "u = \\frac{12 \\pm \\sqrt{84}}{6} = 3.528 \\text{ or } 0.4725",
    "x = \\ln 3.528 \\text{ or } \\ln 0.4725"
   ],
   "a": "x = 1.26 \\text{ or } x = -0.750",
   "say": [
    "First, multiply every term by e to the x.",
    "Let u be e to the x, and you have a quadratic.",
    "The formula gives u is about three point five three, or about nought point four seven.",
    "Both are positive, so take ln of each."
   ]
  },
  {
   "q": "Solve $2(\\ln 5x)^2 + \\ln 5x - 6 = 0$, giving your answers correct to 3 significant figures.",
   "steps": [
    "u = \\ln 5x: \\ 2u^2 + u - 6 = 0",
    "(2u - 3)(u + 2) = 0",
    "\\ln 5x = 1.5 \\Rightarrow x = \\frac{e^{1.5}}{5}",
    "\\ln 5x = -2 \\Rightarrow x = \\frac{e^{-2}}{5}"
   ],
   "a": "x = 0.896 \\text{ or } x = 0.0271",
   "say": [
    "First, let u be ln five x.",
    "Factorise: u is one and a half, or minus two.",
    "If ln five x is one and a half, then five x is e to the one and a half.",
    "If ln five x is minus two, then five x is e to the minus two."
   ]
  },
  {
   "q": "Sketch $y = 3e^{-2x} - 1$, stating the equation of the asymptote and the coordinates of the points where the curve meets the axes.",
   "steps": [
    "\\text{as } x \\to \\infty,\\ 3e^{-2x} \\to 0",
    "x = 0:\\ y = 3 - 1 = 2",
    "y = 0:\\ e^{-2x} = \\tfrac13 \\Rightarrow x = \\tfrac12\\ln 3"
   ],
   "a": "y = -1;\\ (0, 2);\\ \\left(\\tfrac12\\ln 3, 0\\right)",
   "say": [
    "First, as x gets large, three e to the minus two x shrinks to zero, so the asymptote is y equals minus one.",
    "Then put x equal to zero: y is three minus one, which is two.",
    "Finally, put y equal to zero: e to the minus two x is a third, so x is a half ln three."
   ]
  },
  {
   "q": "For $y = 2\\ln(x + 3)$, state the equation of the asymptote and find where the curve meets the axes.",
   "steps": [
    "x + 3 = 0 \\Rightarrow x = -3",
    "y = 0:\\ x + 3 = 1 \\Rightarrow x = -2",
    "x = 0:\\ y = 2\\ln 3"
   ],
   "a": "x = -3;\\ (-2, 0);\\ (0, 2\\ln 3)",
   "say": [
    "First, the inside of the log can't be zero, so the asymptote is x equals minus three.",
    "Then ln is zero when its inside is one, so x is minus two.",
    "Finally, put x equal to zero: y is two ln three."
   ]
  }
 ]
});
