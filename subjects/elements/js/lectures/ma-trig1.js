/* Elements lecture: Trigonometric identities and equations (Pearson Edexcel 9MA0, Pure Year 1 · Ch 10). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-trig1",
 "viz": [
  "unit",
  {
   "wave": true
  }
 ],
 "iv": {
  "4": [
   "plot",
   {
    "f": [
     "sin(2*x*pi/180)"
    ],
    "x": [
     0,
     360
    ],
    "y": [
     -1.4,
     1.4
    ],
    "sx": 90,
    "sy": 0.5,
    "hl": [
     0.5
    ],
    "pts": [
     [
      15,
      0.5,
      "15°"
     ],
     [
      75,
      0.5,
      "75°"
     ],
     [
      195,
      0.5,
      "195°"
     ],
     [
      255,
      0.5,
      "255°"
     ]
    ]
   }
  ],
  "6": [
   "plot",
   {
    "f": [
     "2*cos(x*pi/180)^2-cos(x*pi/180)-1"
    ],
    "x": [
     0,
     360
    ],
    "y": [
     -1.5,
     2.5
    ],
    "sx": 90,
    "sy": 0.5,
    "pts": [
     [
      0,
      0,
      "0°"
     ],
     [
      120,
      0,
      "120°"
     ],
     [
      240,
      0,
      "240°"
     ],
     [
      360,
      0,
      "360°"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to find every angle that solves a trig equation, not just the one your calculator gives you. And by the end, you'll be able to solve something like six cos squared x plus sine x minus five equals zero, and get all four answers. Have a look at this point going round the circle. As it turns, its height traces out the sine wave. That one picture explains where every extra solution comes from. So let's use it.",
 "ideas": [
  "So what do sine and cosine mean for an angle bigger than ninety degrees? Well, take a circle of radius one, and turn a radius through the angle theta, anticlockwise from the positive x-axis. The point you land on is cos theta, sine theta. Cos is the across, sine is the up. That works for any angle at all, even negative ones or ones over three hundred and sixty.",
  "Now here's why your calculator isn't enough. It gives you one angle. But on the circle, there's almost always a second point at the same height, or the same across. So for sine, the second answer is one hundred and eighty minus the first. For cos it's three hundred and sixty minus the first. Then add or take away three hundred and sixty until you've got everything in the interval.",
  "Some values you're expected to know exactly. Sine thirty is a half, sine forty-five is root two over two, and sine sixty is root three over two. Cos goes the other way: cos thirty is root three over two and cos sixty is a half. Tan thirty is one over root three, tan forty-five is one, and tan sixty is root three. In radians, those angles are pi over six, pi over four and pi over three.",
  "Two identities hold for every angle. Sine squared plus cos squared equals one, which is just Pythagoras on the unit circle. And tan equals sine over cos. Why does that help? Because it lets you swap one function for another, so an equation with two different functions becomes an equation with just one.",
  "What about sine two theta equals a half? Here's the trick. If theta goes from nought to three hundred and sixty, then two theta goes from nought to seven hundred and twenty. So find every value of two theta in that bigger interval first, then halve them all. Have a look at the board: four solutions, not two, because the wave goes round twice.",
  "The same idea works for a shifted angle, like sine of x plus seventy degrees equals nought point five. Don't solve for x straight away. Let the whole bracket be your angle, and shift the interval: if x is between nought and three hundred and sixty, then x plus seventy is between seventy and four hundred and thirty. Find the angles in there, then take seventy off each one.",
  "Some trig equations are quadratics in disguise. Two cos squared theta minus cos theta minus one equals zero is just two c squared minus c minus one, with c for cos theta. Factorise it, and solve each bracket separately. But here's the trap: cos theta can't be more than one or less than minus one, so a bracket like that gives no solutions at all.",
  "And what if the quadratic mixes sine and cos? Use sine squared plus cos squared equals one to swap the squared one out. So six cos squared x becomes six, times one minus sine squared x. Now everything's in sine, and it's a quadratic you can factorise. That's the move to look for whenever you see a squared term next to a different function."
 ],
 "examples": [
  {
   "q": "Solve $\\sin\\theta = -0.6$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "\\sin^{-1}(-0.6) = -36.9^\\circ",
    "\\text{In range: } 180^\\circ + 36.9^\\circ \\text{ and } 360^\\circ - 36.9^\\circ",
    "\\theta = 216.9^\\circ,\\ 323.1^\\circ"
   ],
   "a": "216.9^\\circ,\\ 323.1^\\circ",
   "say": [
    "The calculator gives minus thirty-six point nine degrees, which isn't in the interval.",
    "Sine is negative in the third and fourth quarters, so the angles are one hundred and eighty plus thirty-six point nine, and three hundred and sixty minus thirty-six point nine.",
    "So theta is two hundred and sixteen point nine degrees, or three hundred and twenty-three point one degrees."
   ]
  },
  {
   "q": "Solve $2\\cos^2\\theta - \\cos\\theta - 1 = 0$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "(2\\cos\\theta + 1)(\\cos\\theta - 1) = 0",
    "\\cos\\theta = -\\tfrac12 \\Rightarrow \\theta = 120^\\circ,\\ 240^\\circ",
    "\\cos\\theta = 1 \\Rightarrow \\theta = 0^\\circ"
   ],
   "a": "0^\\circ,\\ 120^\\circ,\\ 240^\\circ",
   "say": [
    "It's a quadratic in cos theta, so factorise: two cos theta plus one, times cos theta minus one.",
    "Cos theta equals minus a half gives one hundred and twenty and two hundred and forty degrees.",
    "Cos theta equals one gives nought degrees."
   ]
  },
  {
   "q": "Solve $\\sin 2\\theta = \\frac12$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "0 \\le 2\\theta < 720^\\circ",
    "2\\theta = 30^\\circ,\\ 150^\\circ,\\ 390^\\circ,\\ 510^\\circ",
    "\\theta = 15^\\circ,\\ 75^\\circ,\\ 195^\\circ,\\ 255^\\circ"
   ],
   "a": "15^\\circ,\\ 75^\\circ,\\ 195^\\circ,\\ 255^\\circ",
   "say": [
    "If theta is from nought to three hundred and sixty, then two theta runs from nought to seven hundred and twenty.",
    "Sine is a half at thirty and one hundred and fifty, and again three hundred and sixty degrees later.",
    "Halve them all: fifteen, seventy-five, one hundred and ninety-five and two hundred and fifty-five degrees."
   ]
  },
  {
   "q": "Prove that $\\dfrac{1 - \\cos^2\\theta}{\\cos\\theta} \\equiv \\sin\\theta\\tan\\theta$.",
   "steps": [
    "1 - \\cos^2\\theta = \\sin^2\\theta",
    "\\dfrac{\\sin^2\\theta}{\\cos\\theta} = \\sin\\theta \\times \\dfrac{\\sin\\theta}{\\cos\\theta}",
    "= \\sin\\theta\\tan\\theta"
   ],
   "a": "\\sin\\theta\\tan\\theta",
   "say": [
    "Start with the left side: one minus cos squared theta is sine squared theta.",
    "Split it up: sine theta, times sine theta over cos theta.",
    "And sine over cos is tan, so it's sine theta tan theta, as required."
   ]
  },
  {
   "q": "Solve $\\sin(x + 70^\\circ) = 0.5$ for $0 < x < 360^\\circ$.",
   "steps": [
    "70^\\circ < x + 70^\\circ < 430^\\circ",
    "x + 70^\\circ = 150^\\circ \\text{ or } 390^\\circ \\ (30^\\circ \\text{ is out of range})",
    "x = 80^\\circ \\text{ or } x = 320^\\circ"
   ],
   "a": "80^\\circ,\\ 320^\\circ",
   "say": [
    "Shift the interval first: x plus seventy runs from seventy to four hundred and thirty degrees.",
    "Sine is a half at thirty, one hundred and fifty and three hundred and ninety degrees, but thirty is too small, so keep one hundred and fifty and three hundred and ninety.",
    "Take seventy off each: x is eighty or three hundred and twenty degrees."
   ]
  },
  {
   "q": "Solve $6\\cos^2 x + \\sin x - 5 = 0$ for $0 \\le x < 360^\\circ$.",
   "steps": [
    "6(1 - \\sin^2 x) + \\sin x - 5 = 0 \\Rightarrow 6\\sin^2 x - \\sin x - 1 = 0",
    "(3\\sin x + 1)(2\\sin x - 1) = 0",
    "\\sin x = \\tfrac12: \\ x = 30^\\circ,\\ 150^\\circ",
    "\\sin x = -\\tfrac13: \\ x = 180^\\circ + 19.5^\\circ,\\ 360^\\circ - 19.5^\\circ = 199.5^\\circ,\\ 340.5^\\circ"
   ],
   "a": "30^\\circ,\\ 150^\\circ,\\ 199.5^\\circ,\\ 340.5^\\circ",
   "say": [
    "Swap cos squared for one minus sine squared, and tidy up: six sine squared x minus sine x minus one equals zero.",
    "Factorise: three sine x plus one, times two sine x minus one.",
    "Sine x equals a half gives thirty and one hundred and fifty degrees.",
    "Sine x equals minus a third gives an angle of nineteen point five below the axis, so one hundred and ninety-nine point five and three hundred and forty point five degrees."
   ]
  },
  {
   "q": "Find the exact value of $\\cos 300^\\circ$ and of $\\tan 135^\\circ$.",
   "steps": [
    "\\cos 300^\\circ = \\cos(360^\\circ - 60^\\circ) = \\cos 60^\\circ = \\tfrac12",
    "\\tan 135^\\circ = \\tan(135^\\circ - 180^\\circ) = \\tan(-45^\\circ) = -1"
   ],
   "a": "\\tfrac12 \\text{ and } -1",
   "say": [
    "Three hundred is sixty short of a full turn, and cos is the same there, so cos three hundred is cos sixty, a half.",
    "Tan repeats every one hundred and eighty degrees, so tan one hundred and thirty-five is tan of minus forty-five, which is minus one."
   ]
  }
 ]
});
