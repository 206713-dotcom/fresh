/* Elements lecture: Methods in calculus (Pearson Edexcel 9FM0, Core Pure 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-calc",
 "viz": [
  "plot",
  {
   "f": [
    "1/x^2"
   ],
   "x": [
    0,
    6
   ],
   "y": [
    0,
    2
   ],
   "sx": 1,
   "sy": 0.5,
   "shade": [
    0,
    1,
    6
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "1/sqrt(x)"
    ],
    "x": [
     0,
     5
    ],
    "y": [
     0,
     4
    ],
    "sx": 1,
    "sy": 1,
    "shade": [
     0,
     0.02,
     4
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "sin(x)"
    ],
    "x": [
     0,
     3.3
    ],
    "y": [
     -0.2,
     1.2
    ],
    "sx": 0.5,
    "sy": 0.25,
    "hl": [
     0.6366
    ],
    "shade": [
     0,
     0,
     "pi"
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "1/(1+x^2)"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -0.2,
     1.2
    ],
    "sx": 1,
    "sy": 0.25
   }
  ],
  "5": [
   "plot",
   {
    "f": [
     "1/(9+x^2)"
    ],
    "x": [
     -6,
     6
    ],
    "y": [
     -0.03,
     0.14
    ],
    "sx": 1,
    "sy": 0.05,
    "shade": [
     0,
     0,
     3
    ]
   }
  ]
 },
 "hook": "So today, we're going to push integration into some strange places. And by the end, you'll be able to find the area under a curve that stretches off to infinity, and still get a finite answer. Have a look at the curve y equals one over x squared. It goes on forever to the right, never quite touching the axis. You'd think the area under it must be infinite. But here's the surprise: from one to infinity, it's exactly one.",
 "ideas": [
  "So how do you integrate all the way to infinity? You can't put infinity into a formula, so we sneak up on it. Replace the infinite limit with a letter, t, and integrate as usual. Then ask what happens as t gets bigger and bigger. If the answer settles down to a number, the integral converges, and that number is its value. If it grows without limit, the integral diverges, and it has no value.",
  "There's a second kind of improper integral. Sometimes the limits are fine, but the function blows up at one end. One over root x, for example, shoots up at x equals zero. The trick is the same: replace the bad end with t, integrate, then let t tend to that end. From nought to four, this one comes to exactly four. So a curve can go infinitely high and still trap a finite area.",
  "What's the average height of a curve? Picture the area under it, then flatten it into a rectangle with the same width and the same area. The height of that rectangle is the mean value. So it's the integral from a to b, divided by b minus a. Have a look at sine x from nought to pi: its mean value is two over pi, about nought point six four.",
  "Now the inverse trig functions. The derivative of arc sine x is one over the square root of one minus x squared. And the derivative of arc tan x is one over one plus x squared. So where do they come from? Well, write y equals arc sine x, so sine y equals x. Differentiate implicitly, and use cos squared equals one minus sine squared.",
  "Arc cos is just like arc sine, but with a minus sign. That makes sense: arc sine x plus arc cos x is always pi over two, so their derivatives must cancel. And the chain rule works as usual. The derivative of arc tan of x squared is two x, over one plus x to the four. Don't forget to multiply by the derivative of the inside.",
  "So here's the payoff for integration. Turn those derivatives round, and you get two standard integrals. The integral of one over a squared plus x squared is one over a, times arc tan of x over a. And the integral of one over the square root of a squared minus x squared is arc sine of x over a. Watch the one over a: it's there for arc tan, but not for arc sine.",
  "What if the integral doesn't quite match? Then choose a substitution that makes it match. For the square root of a squared minus x squared, try x equals a sine theta, because one minus sine squared is cos squared. For a squared plus x squared, try x equals a tan theta, because one plus tan squared is sec squared. And for something like one over four plus nine x squared, take the nine out first, so x squared stands alone.",
  "Finally, partial fractions with a quadratic factor that won't factorise, like x squared plus four. Its numerator is a linear expression, A x plus B, not just a constant. When you integrate, split it into two pieces. The A x part gives a logarithm, because the top is a multiple of the derivative of the bottom. The constant part gives an arc tan."
 ],
 "trap": "An improper integral might not have a value at all. Replace the awkward limit with t and show the limit, rather than just substituting infinity.",
 "examples": [
  {
   "q": "Evaluate $\\displaystyle\\int_1^\\infty \\frac{1}{x^2}\\,dx$.",
   "steps": [
    "\\int_1^t x^{-2}\\,dx = \\left[-\\tfrac1x\\right]_1^t = 1 - \\tfrac1t",
    "\\text{As } t \\to \\infty,\\ \\tfrac1t \\to 0",
    "\\int_1^\\infty \\tfrac{1}{x^2}\\,dx = 1"
   ],
   "a": "1"
  },
  {
   "q": "Evaluate $\\displaystyle\\int_0^4 \\frac{1}{\\sqrt x}\\,dx$.",
   "steps": [
    "\\int_t^4 x^{-\\frac12}\\,dx = \\left[2\\sqrt x\\right]_t^4 = 4 - 2\\sqrt t",
    "\\text{As } t \\to 0,\\ 2\\sqrt t \\to 0",
    "\\int_0^4 \\dfrac{1}{\\sqrt x}\\,dx = 4"
   ],
   "a": "4",
   "say": [
    "The integrand is undefined at nought, so replace nought by t and integrate.",
    "As t tends to nought, two root t tends to nought.",
    "So the integral converges, to four."
   ]
  },
  {
   "q": "Differentiate $\\arcsin x + x\\sqrt{1 - x^2}$, simplifying your answer.",
   "steps": [
    "\\dfrac{d}{dx}\\arcsin x = \\dfrac{1}{\\sqrt{1 - x^2}}",
    "\\dfrac{d}{dx}\\left(x\\sqrt{1 - x^2}\\right) = \\sqrt{1 - x^2} - \\dfrac{x^2}{\\sqrt{1 - x^2}}",
    "\\text{Total: } \\dfrac{1 + (1 - x^2) - x^2}{\\sqrt{1 - x^2}} = \\dfrac{2(1 - x^2)}{\\sqrt{1 - x^2}}",
    "= 2\\sqrt{1 - x^2}"
   ],
   "a": "2\\sqrt{1 - x^2}",
   "say": [
    "The derivative of arc sine x is one over root one minus x squared.",
    "Use the product rule on the second part.",
    "Put everything over root one minus x squared.",
    "And simplify: two root one minus x squared."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int \\frac{1}{4 + 9x^2}\\,dx$.",
   "steps": [
    "\\dfrac{1}{4 + 9x^2} = \\dfrac19 \\cdot \\dfrac{1}{\\frac49 + x^2}",
    "\\int = \\dfrac19 \\cdot \\dfrac32\\arctan\\dfrac{3x}{2}",
    "= \\tfrac16\\arctan\\tfrac{3x}{2} + c"
   ],
   "a": "\\tfrac16\\arctan\\tfrac{3x}{2} + c",
   "say": [
    "Take the nine out, so it's a ninth of one over four ninths plus x squared. Here a is two thirds.",
    "Use the arc tan integral: one over a is three halves.",
    "Multiply out: a sixth arc tan of three x over two, plus c."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int \\frac{3x^2 + 3x + 5}{(x + 1)(x^2 + 4)}\\,dx$.",
   "steps": [
    "\\dfrac{3x^2 + 3x + 5}{(x + 1)(x^2 + 4)} = \\dfrac{A}{x + 1} + \\dfrac{Bx + C}{x^2 + 4}",
    "x = -1: \\ 5A = 5 \\Rightarrow A = 1",
    "x^2: \\ A + B = 3 \\Rightarrow B = 2;\\quad \\text{constants: } 4A + C = 5 \\Rightarrow C = 1",
    "\\int\\left(\\dfrac{1}{x + 1} + \\dfrac{2x}{x^2 + 4} + \\dfrac{1}{x^2 + 4}\\right)dx",
    "= \\ln|x + 1| + \\ln(x^2 + 4) + \\tfrac12\\arctan\\tfrac x2 + c"
   ],
   "a": "\\ln|x + 1| + \\ln(x^2 + 4) + \\tfrac12\\arctan\\tfrac x2 + c",
   "say": [
    "The quadratic factor gets a linear numerator, B x plus C.",
    "Put x equals minus one: five A equals five, so A is one.",
    "Compare the x squared terms and the constants: B is two and C is one.",
    "Split the quadratic part into two pieces.",
    "The two x piece gives a logarithm, and the one gives an arc tan."
   ]
  },
  {
   "q": "Show that $\\displaystyle\\int_1^\\infty \\frac1x\\,dx$ does not converge.",
   "steps": [
    "\\int_1^t \\tfrac1x\\,dx = \\left[\\ln x\\right]_1^t = \\ln t",
    "\\ln t \\to \\infty \\text{ as } t \\to \\infty",
    "\\text{So the integral diverges}"
   ],
   "a": "\\text{diverges}",
   "say": [
    "Replace infinity by t: the integral is l n t.",
    "As t gets larger, l n t grows without limit.",
    "So the integral has no value: it diverges. Compare that with one over x squared, which converged."
   ]
  },
  {
   "q": "Find the mean value of $\\sin x$ on the interval $[0, \\pi]$.",
   "steps": [
    "\\dfrac{1}{\\pi}\\int_0^\\pi \\sin x\\,dx = \\dfrac1\\pi\\left[-\\cos x\\right]_0^\\pi",
    "= \\dfrac{2}{\\pi}"
   ],
   "a": "\\tfrac2\\pi"
  },
  {
   "q": "Find $\\displaystyle\\int_0^3 \\frac{1}{9 + x^2}\\,dx$.",
   "steps": [
    "\\int \\dfrac{1}{3^2 + x^2}\\,dx = \\tfrac13\\arctan\\tfrac x3",
    "\\left[\\tfrac13\\arctan\\tfrac x3\\right]_0^3 = \\tfrac13 \\cdot \\tfrac\\pi4",
    "= \\tfrac{\\pi}{12}"
   ],
   "a": "\\tfrac\\pi{12}"
  }
 ]
});
