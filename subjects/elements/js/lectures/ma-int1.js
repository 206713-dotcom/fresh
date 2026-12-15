/* Elements lecture: Integration (Pearson Edexcel 9MA0, Pure Year 1 · Ch 13). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-int1",
 "viz": [
  "plot",
  {
   "f": [
    "x^2"
   ],
   "x": [
    -1,
    3
   ],
   "y": [
    -1,
    9
   ],
   "sx": 1,
   "sy": 1,
   "shade": [
    0,
    0,
    2
   ],
   "rect": [
    0,
    0,
    2,
    8
   ]
  }
 ],
 "iv": {
  "5": [
   "plot",
   {
    "f": [
     "x*(x-2)"
    ],
    "x": [
     -0.5,
     3
    ],
    "y": [
     -1.5,
     3
    ],
    "sx": 1,
    "sy": 1,
    "shade": [
     0,
     0,
     2
    ]
   }
  ],
  "6": [
   "plot",
   {
    "f": [
     "4-x^2",
     "x+2"
    ],
    "x": [
     -3,
     2
    ],
    "y": [
     -1,
     5
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     -2,
     1
    ],
    "pts": [
     [
      -2,
      0
     ],
     [
      1,
      3
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to run differentiation backwards, and use it to find the exact area under a curve. And by the end, you'll be able to find the area trapped between a curve and a line, or between two curves, with no counting squares at all. Have a look at this curve, y equals x squared, with the area under it shaded from nought to two. The box around it has area sixteen, and the shaded part is much less than half of that. By the end of this, you'll know it's exactly eight thirds.",
 "ideas": [
  "So what is integration? Well, it's differentiation done in reverse. If differentiating F gives f, then integrating f gives F back. That's the fundamental theorem of calculus. But here's the catch. Differentiating kills any constant, so when you go backwards you can't know what it was. That's why every indefinite integral ends with plus c.",
  "How do you integrate x to the n? Reverse the two steps of differentiating. Differentiating multiplies by the power and then takes one off. So integrating adds one to the power, then divides by the new power. x squared becomes x cubed over three. It works for every n except minus one, because then you'd be dividing by zero.",
  "Integrate a sum one term at a time, and keep any number in front where it is. But you can't integrate a product or a quotient directly. So expand brackets and split fractions first, and write every root and fraction as a power. x plus two, all squared, over root x becomes x to the three halves plus four x to the half plus four x to the minus a half. Now each term is easy.",
  "So how do you find c? You need one extra fact: a point the curve goes through. Integrate the gradient function, put in the point's x and y, and solve for c. Then write out the curve's equation in full, with the number in place of c.",
  "A definite integral has limits, a and b. Integrate, then work out the answer at the top limit minus the answer at the bottom limit. The plus c cancels, so you can leave it out. And here's the surprising part: that number is the exact area under the curve between a and b, as long as the curve stays above the axis.",
  "What if the curve goes below the axis? Have a look at the board. Below the axis, y is negative, so the integral comes out negative. If a region is partly above and partly below, the two parts can cancel out. So find where the curve crosses the axis, integrate each part separately, and add the sizes.",
  "And the area between a line and a curve, or between two curves? Find where they cross: those are your limits. Then integrate the top graph minus the bottom graph. Have a look at the region on the board, trapped between four minus x squared and x plus two. Top minus bottom works even if part of the region dips below the x-axis."
 ],
 "examples": [
  {
   "q": "Find $\\displaystyle\\int (6x^2 - 4x + 3)\\,dx$.",
   "steps": [
    "6x^2 \\to 2x^3,\\quad -4x \\to -2x^2,\\quad 3 \\to 3x",
    "2x^3 - 2x^2 + 3x + c"
   ],
   "a": "2x^3 - 2x^2 + 3x + c",
   "say": [
    "Add one to each power and divide by the new power: six x squared gives two x cubed, minus four x gives minus two x squared, and three gives three x.",
    "Put it together, and don't forget plus c."
   ]
  },
  {
   "q": "A curve has gradient $\\dfrac{dy}{dx} = 3x^2 - 2$ and passes through $(1, 4)$. Find its equation.",
   "steps": [
    "y = x^3 - 2x + c",
    "4 = 1 - 2 + c \\Rightarrow c = 5",
    "y = x^3 - 2x + 5"
   ],
   "a": "y = x^3 - 2x + 5",
   "say": [
    "Integrate the gradient: y equals x cubed minus two x plus c.",
    "The curve goes through one, four, so four equals one minus two plus c, and c is five.",
    "So the curve is y equals x cubed minus two x plus five."
   ]
  },
  {
   "q": "Find the area enclosed by $y = x(x - 2)$ and the $x$-axis.",
   "steps": [
    "\\int_0^2 (x^2 - 2x)\\,dx = \\left[\\tfrac{x^3}{3} - x^2\\right]_0^2",
    "= \\tfrac83 - 4 = -\\tfrac43",
    "\\text{The region is below the axis, so the area is } \\tfrac43"
   ],
   "a": "\\tfrac43",
   "say": [
    "The curve crosses the axis at nought and two, so integrate x squared minus two x from nought to two.",
    "Top limit minus bottom limit: eight thirds minus four, which is minus four thirds.",
    "It's negative because the region is below the axis, so the area is four thirds."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int \\frac{(x + 2)^2}{\\sqrt x}\\,dx$.",
   "steps": [
    "\\frac{x^2 + 4x + 4}{x^{\\frac12}} = x^{\\frac32} + 4x^{\\frac12} + 4x^{-\\frac12}",
    "\\int = \\tfrac25x^{\\frac52} + 4 \\cdot \\tfrac23x^{\\frac32} + 4 \\cdot 2x^{\\frac12}",
    "= \\tfrac25x^{\\frac52} + \\tfrac83x^{\\frac32} + 8x^{\\frac12} + c"
   ],
   "a": "\\tfrac25x^{\\frac52} + \\tfrac83x^{\\frac32} + 8x^{\\frac12} + c",
   "say": [
    "Expand the top, then divide every term by x to the half.",
    "Now integrate each power: add one, and divide by the new power.",
    "Tidy up the numbers, and add c."
   ]
  },
  {
   "q": "Find the area enclosed by the curves $y = x^2 - 5x + 6$ and $y = 4 - x^2$.",
   "steps": [
    "x^2 - 5x + 6 = 4 - x^2 \\Rightarrow 2x^2 - 5x + 2 = 0 \\Rightarrow x = \\tfrac12,\\ 2",
    "\\text{Top} - \\text{bottom} = (4 - x^2) - (x^2 - 5x + 6) = -2x^2 + 5x - 2",
    "\\int_{\\frac12}^2 (-2x^2 + 5x - 2)\\,dx = \\left[-\\tfrac23x^3 + \\tfrac52x^2 - 2x\\right]_{\\frac12}^2",
    "= \\tfrac23 - \\left(-\\tfrac{11}{24}\\right) = \\tfrac98"
   ],
   "a": "\\tfrac98",
   "say": [
    "First find where they cross: two x squared minus five x plus two is zero, so x is a half or two.",
    "Four minus x squared is on top between them, so the integrand is top minus bottom: minus two x squared plus five x minus two.",
    "Integrate, and put in the limits two and a half.",
    "Two thirds minus minus eleven twenty-fourths is nine eighths."
   ]
  }
 ]
});
