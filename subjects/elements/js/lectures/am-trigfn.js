/* Elements lecture: am-trigfn (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-trigfn",
 "viz": [
  "unit",
  {
   "wave": true
  }
 ],
 "iv": {
  "6": [
   "plot",
   {
    "f": [
     "tan(2*x)"
    ],
    "x": [
     0,
     3.1416
    ],
    "y": [
     -4,
     4
    ],
    "sx": 0.7854,
    "sy": 1,
    "vl": [
     0.7854,
     2.3562
    ]
   }
  ],
  "7": [
   "plot",
   {
    "f": [
     "2*cos(3*x)+1",
     "1"
    ],
    "x": [
     0,
     2.0944
    ],
    "y": [
     -1.5,
     3.5
    ],
    "sx": 0.5236,
    "sy": 1,
    "c": [
     "#2997ff",
     "rgba(245,245,247,.45)"
    ]
   }
  ]
 },
 "hook": "So today, we're going to free sine, cosine and tangent from the triangle. And by the end, you'll be able to find their values for any angle at all, sketch their graphs with the right amplitude, period and asymptotes, and use their three reciprocal cousins. Here's why this matters. Anything that repeats, like a sound wave, the tides, or the height of a seat on a big wheel, is described by a sine or cosine wave. Have a look at the board. As the point goes round the circle, its height traces out a wave.",
 "ideas": [
  "Let's start with the values you need without a calculator. Sine of thirty is a half, and cosine of thirty is root three over two. Sine and cosine of forty five are both root two over two. Tangent of forty five is one, and tangent of sixty is root three. If you forget them, draw a half-square or a half of an equilateral triangle, and they drop straight out.",
  "So what happens past ninety degrees? The point on the circle moves into other quadrants, and the signs change. In the first quadrant, all three are positive. In the second, only sine. In the third, only tangent. And in the fourth, only cosine. Some people remember it as all, silver, tea, cups.",
  "How do you find something like cosine of two hundred and forty? Find the acute angle it makes with the x axis. Two hundred and forty is sixty past one eighty, so the angle is sixty. It's in the third quadrant, where cosine is negative. So cosine of two hundred and forty is minus a half. And bigger angles just go round again: sine of three hundred and ninety is the same as sine of thirty.",
  "Now the three new ones. Secant is one over cosine. Cosecant is one over sine. And cotangent is one over tangent. Here's a trick to remember them: the third letter of each tells you which one it flips. sec, c for cos. cosec, s for sine. And each one is undefined wherever the function underneath is zero.",
  "So what do a, b and c do in y equals a sine b x plus c? The amplitude is a, which is how far the wave goes above and below its middle. The middle line is y equals c, so the wave runs from c minus a up to c plus a. And the period is three hundred and sixty over b. Here's the surprising part: a bigger b makes the period shorter, not longer, because it squeezes more waves in.",
  "What changes in radians? Only the full turn. Three hundred and sixty degrees becomes two pi. So the period of sine or cosine of b x is two pi over b. Tangent repeats twice as often, so its period is pi over b. So three sine two x has amplitude three and period pi.",
  "And tangent? Have a look at this graph. It's not a wave at all. It shoots off to infinity, so it has no amplitude. Instead it has vertical asymptotes, wherever cosine is zero. For tan two x, that's where two x is ninety degrees, two hundred and seventy, and so on, so x is forty five, one hundred and thirty five, and so on. On a sketch, the examiners want every asymptote labelled.",
  "So how do you sketch something like two cos three x plus one? Do it one change at a time. The three means three full cycles every three hundred and sixty degrees, so one cycle every one hundred and twenty. The two stretches it to go two above and two below the middle. The plus one lifts the middle line to y equals one. So it starts at a maximum of three, drops to a minimum of minus one, and comes back up."
 ],
 "examples": [
  {
   "q": "For $y = 3\\sin 2x + 1$, with $x$ in degrees, state the amplitude, the period, and the greatest and least values of $y$.",
   "steps": [
    "\\text{amplitude} = 3",
    "\\text{period} = \\frac{360°}{2} = 180°",
    "\\text{greatest} = 1 + 3 = 4, \\ \\text{least} = 1 - 3 = -2"
   ],
   "a": "3;\\ 180°;\\ 4 \\text{ and } -2",
   "say": [
    "First, the amplitude is the number in front of sine, which is three.",
    "Then the period is three hundred and sixty over two.",
    "The middle line is y equals one, so the wave goes three above and three below it."
   ]
  },
  {
   "q": "For $y = 2\\tan 3x + 1$, with $x$ in degrees, state the period and the equations of the asymptotes for $0^\\circ \\le x \\le 180^\\circ$.",
   "steps": [
    "\\text{period} = \\frac{180°}{3} = 60°",
    "3x = 90°,\\ 270°,\\ 450°"
   ],
   "a": "60°;\\ x = 30°,\\ x = 90°,\\ x = 150°",
   "say": [
    "First, tangent repeats every one hundred and eighty degrees, so divide by three.",
    "The asymptotes are where three x is ninety, two seventy or four fifty, so divide each by three."
   ]
  },
  {
   "q": "Find the exact values of $\\sin 390^\\circ$, $\\cos 240^\\circ$ and $\\sec 300^\\circ$.",
   "steps": [
    "\\sin 390° = \\sin 30° = \\tfrac12",
    "\\cos 240° = -\\cos 60° = -\\tfrac12",
    "\\cos 300° = \\cos 60° = \\tfrac12 \\Rightarrow \\sec 300° = 2"
   ],
   "a": "\\tfrac12,\\ -\\tfrac12,\\ 2",
   "say": [
    "First, three hundred and ninety is one full turn plus thirty.",
    "Then two hundred and forty is in the third quadrant, where cosine is negative, with a sixty degree angle.",
    "Finally, three hundred is in the fourth quadrant, where cosine is positive, and secant flips it."
   ]
  }
 ]
});
