/* Elements lecture: Numerical methods (Pearson Edexcel 9MA0, Pure Year 2 · Ch 10). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-numeric",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-x-1"
   ],
   "x": [
    -1,
    2.5
   ],
   "y": [
    -3,
    5
   ],
   "sx": 0.5,
   "sy": 1,
   "pts": [
    [
     1,
     -1,
     "f(1) = −1"
    ],
    [
     2,
     5,
     "f(2) = 5"
    ],
    [
     1.3247,
     0,
     "root"
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "(x+1)^(1/3)"
    ],
    "x": [
     0,
     2
    ],
    "y": [
     0,
     2
    ],
    "sx": 0.5,
    "sy": 0.5,
    "cob": [
     0,
     0.2,
     6
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "x^3-x-1"
    ],
    "x": [
     0.5,
     2.2
    ],
    "y": [
     -2,
     6
    ],
    "sx": 0.5,
    "sy": 1,
    "tan": 0,
    "ta": [
     1.2,
     2
    ]
   }
  ],
  "6": [
   "plot",
   {
    "f": [
     "1/x"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -4,
     4
    ],
    "sx": 1,
    "sy": 1
   }
  ]
 },
 "hook": "So today, we're going to solve equations that no formula can crack, like x cubed minus x minus one equals zero, by homing in on the answer step by step. And by the end, you'll be able to find a root to as many decimal places as you like, and prove it's right. Have a look at this curve. At x equals one it's below the axis, and at x equals two it's above. Somewhere in between, it has to cross. So let's find out exactly where.",
 "ideas": [
  "So how do you know there's a root at all? If the function is continuous, with no gaps or jumps, and it changes sign between a and b, then it must cross zero somewhere in between. That feels pretty reasonable: you can't get from below the axis to above it without crossing. Have a look at the board: f of one is minus one, f of two is five, so there's a root between them.",
  "But here's the catch. No sign change doesn't mean no root. If you check an interval that's too wide, the curve might cross the axis twice and end up on the same side it started. Then f of a and f of b have the same sign, even though there are two roots in between. So keep your intervals small.",
  "Iteration is a way of homing in. Rearrange f of x equals zero into the form x equals g of x. Then start with a guess, x nought, put it into g, and get x one. Put that back in, and keep going. If the numbers settle down, they're closing in on a root. Have a look at the cobweb on the board: each step bounces between the curve and the line y equals x.",
  "What do the diagrams tell you? If the steps go towards the root from one side, like a staircase, it's a staircase diagram. If they spiral in, overshooting on alternate sides, it's a cobweb. But here's the surprising part: some rearrangements don't converge at all. The values run away, and you have to try a different rearrangement of the same equation.",
  "Newton–Raphson is usually much faster. Start at x n, and work out x n minus f of x n over f prime of x n. Each step roughly doubles the number of correct decimal places. You need the derivative, so differentiate f first, then just keep using the formula.",
  "So why does Newton–Raphson work? Have a look at the tangent on the board. At your current guess, draw the tangent to the curve, and follow it down to the x-axis. That's your next guess. Near a root, the tangent is a great stand-in for the curve. But near a turning point, the tangent is almost flat, so it hits the axis miles away, and the method goes wrong.",
  "Every method has its weak spot. A sign change only proves a root if the function is continuous: one over x changes sign at zero, but it has an asymptote there, not a root. Have a look at the board. And Newton–Raphson fails completely if f prime of x n is zero, because you'd be dividing by zero.",
  "Numerical methods matter because most real equations can't be solved exactly. So how do you prove an answer is correct to two decimal places? Check the bounds of the rounding interval. To show a root is one point three two, show f of one point three one five and f of one point three two five have opposite signs. Then the root is in that interval, and rounds to one point three two."
 ],
 "examples": [
  {
   "q": "Show that $x^3 - x - 1 = 0$ has a root between $1$ and $2$.",
   "steps": [
    "f(1) = -1 < 0,\\quad f(2) = 5 > 0",
    "f \\text{ is continuous and changes sign, so there is a root between } 1 \\text{ and } 2"
   ],
   "a": "\\text{a sign change}",
   "say": [
    "Work out f of one, which is minus one, and f of two, which is five.",
    "f is a polynomial, so it's continuous, and it changes sign, so there's a root between one and two."
   ]
  },
  {
   "q": "Use $x_{n+1} = \\sqrt[3]{x_n + 1}$ with $x_0 = 1$ to find $x_1$, $x_2$ and $x_3$.",
   "steps": [
    "x_1 = \\sqrt[3]{2} = 1.2599",
    "x_2 = \\sqrt[3]{2.2599} = 1.3123",
    "x_3 = \\sqrt[3]{2.3123} = 1.3224"
   ],
   "a": "1.3224",
   "say": [
    "Put one into the formula: the cube root of two, one point two five nine nine.",
    "Put that back in: x two is one point three one two three.",
    "And again: x three is one point three two two four."
   ]
  },
  {
   "q": "Apply one Newton–Raphson step to $f(x) = x^3 - x - 1$ from $x_0 = 1.5$.",
   "steps": [
    "f(1.5) = 0.875,\\quad f'(x) = 3x^2 - 1,\\quad f'(1.5) = 5.75",
    "x_1 = 1.5 - \\dfrac{0.875}{5.75} = 1.3478"
   ],
   "a": "1.3478",
   "say": [
    "f of one point five is nought point eight seven five, and f prime of one point five is five point seven five.",
    "So x one is one point five minus nought point eight seven five over five point seven five: one point three four seven eight."
   ]
  },
  {
   "q": "Show that $f(x) = e^x - 3x$ has a root between $0.6$ and $0.7$.",
   "steps": [
    "f(0.6) = e^{0.6} - 1.8 = 0.0221 > 0",
    "f(0.7) = e^{0.7} - 2.1 = -0.0862 < 0",
    "\\text{There is a sign change and } f \\text{ is continuous, so there is a root}"
   ],
   "a": "\\text{a sign change}",
   "say": [
    "f of nought point six is positive.",
    "f of nought point seven is negative.",
    "It changes sign, and it's continuous, so there's a root between them."
   ]
  },
  {
   "q": "Explain why $f(x) = \\dfrac{1}{x - 2}$ changes sign between $x = 1$ and $x = 3$, but has no root there.",
   "steps": [
    "f(1) = -1,\\quad f(3) = 1",
    "f \\text{ is not continuous: it has an asymptote at } x = 2",
    "\\text{The sign change comes from the asymptote, not from a root}"
   ],
   "a": "\\text{a discontinuity at } x = 2",
   "say": [
    "f of one is minus one, and f of three is one.",
    "But the function isn't continuous: there's an asymptote at x equals two.",
    "So the sign changes because of the asymptote, not because of a root."
   ]
  },
  {
   "q": "Use Newton–Raphson on $f(x) = x^2 - 5$, starting from $x_0 = 2$, to find $x_2$.",
   "steps": [
    "x_1 = 2 - \\dfrac{-1}{4} = 2.25",
    "x_2 = 2.25 - \\dfrac{0.0625}{4.5} = 2.2361"
   ],
   "a": "2.2361",
   "say": [
    "f prime of x is two x, so from two: two minus minus one over four, which is two point two five.",
    "Again: two point two five minus nought point nought six two five over four point five, which is two point two three six one."
   ]
  },
  {
   "q": "$f(x) = x^2 - 3x + 2$. Show that $f(0)$ and $f(3)$ have the same sign, and explain why this does not mean there is no root between $0$ and $3$.",
   "steps": [
    "f(0) = 2 > 0, \\quad f(3) = 9 - 9 + 2 = 2 > 0",
    "f(x) = (x - 1)(x - 2): \\text{ roots at } 1 \\text{ and } 2",
    "\\text{The curve crosses twice, so the signs at the ends match}"
   ],
   "a": "\\text{two roots, } x = 1 \\text{ and } x = 2",
   "say": [
    "Both values are two, so they have the same sign.",
    "But f factorises, and it has roots at one and two, both inside the interval.",
    "The curve goes down through the axis and back up, so an even number of crossings hides the sign change."
   ]
  },
  {
   "q": "Show that the equation $x^3 - x - 1 = 0$ has a root $\\alpha = 1.32$ correct to 2 decimal places.",
   "steps": [
    "f(1.315) = 1.315^3 - 1.315 - 1 = -0.0411 < 0",
    "f(1.325) = 1.325^3 - 1.325 - 1 = 0.0012 > 0",
    "\\text{Sign change and } f \\text{ continuous, so } 1.315 < \\alpha < 1.325",
    "\\text{So } \\alpha = 1.32 \\text{ to 2 d.p.}"
   ],
   "a": "\\alpha = 1.32",
   "say": [
    "Check the lower bound of the rounding interval: f of one point three one five is negative.",
    "And the upper bound: f of one point three two five is positive.",
    "There's a sign change and f is continuous, so the root lies between them.",
    "Every number in that interval rounds to one point three two."
   ]
  },
  {
   "q": "The equation $x^3 - x - 1 = 0$ is rearranged as $x = x^3 - 1$. Use $x_{n+1} = x_n^3 - 1$ with $x_0 = 1.5$ to find $x_1$ and $x_2$, and comment.",
   "steps": [
    "x_1 = 1.5^3 - 1 = 2.375",
    "x_2 = 2.375^3 - 1 = 12.40",
    "\\text{The values grow rapidly: the iteration diverges, so use another rearrangement}"
   ],
   "a": "2.375,\\ 12.40;\\ \\text{diverges}",
   "say": [
    "Cube one point five and take one: two point three seven five.",
    "Do it again: twelve point four.",
    "The root is about one point three two, but the values are running away, so this rearrangement diverges."
   ]
  },
  {
   "q": "Explain why Newton–Raphson fails for $f(x) = x^3 - 3x + 1$ with $x_0 = 1$.",
   "steps": [
    "f'(x) = 3x^2 - 3",
    "f'(1) = 0",
    "x_1 = 1 - \\dfrac{f(1)}{f'(1)} \\text{ needs division by } 0: \\text{ the tangent is horizontal}"
   ],
   "a": "f'(1) = 0",
   "say": [
    "Differentiate: f prime of x is three x squared minus three.",
    "At x equals one, that's zero.",
    "The formula would divide by zero: the tangent there is flat, so it never meets the x-axis."
   ]
  }
 ]
});
