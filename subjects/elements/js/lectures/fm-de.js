/* Elements lecture: Methods in differential equations (Pearson Edexcel 9FM0, Core Pure 2 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-de",
 "viz": [
  "plot",
  {
   "x": [
    -3,
    3
   ],
   "y": [
    -3,
    4
   ],
   "sx": 1,
   "sy": 1,
   "field": "x-y",
   "sol": [
    -3,
    3.5
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "x^2/3+1/x",
     "x^2/3+2/x",
     "x^2/3",
     "x^2/3-1/x"
    ],
    "x": [
     0.2,
     3
    ],
    "y": [
     -3,
     5
    ],
    "sx": 0.5,
    "sy": 1
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "e^(-0.5x)*cos(3x)",
     "e^(-0.5x)",
     "-e^(-0.5x)"
    ],
    "x": [
     0,
     6
    ],
    "y": [
     -1.2,
     1.2
    ],
    "sx": 1,
    "sy": 0.5,
    "c": [
     "#2997ff",
     "rgba(245,245,247,.35)",
     "rgba(245,245,247,.35)"
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "e^(-x)*cos(2*x)"
    ],
    "x": [
     0,
     5
    ],
    "y": [
     -1,
     1.2
    ],
    "sx": 1,
    "sy": 0.5
   }
  ]
 },
 "hook": "So today, we're going to solve equations where the unknown isn't a number, but a whole function. And by the end, you'll be able to solve the second order equations that describe things like a car's suspension or a swaying bridge. Have a look at this picture. Each little arrow shows the gradient the differential equation demands at that point. A solution is a curve that follows the arrows everywhere. So solving the equation means finding every curve that fits.",
 "ideas": [
  "Let's start with first order equations of the form d y by d x plus P y equals Q. The trick is to multiply everything by the integrating factor, e to the integral of P. Why that? Because then the left side is exactly the derivative of y times the integrating factor, by the product rule. So you can integrate both sides directly. Make sure the equation is in standard form first, with d y by d x on its own. And don't forget the constant of integration.",
  "That constant matters. The general solution has an arbitrary constant, so it describes a whole family of curves. Have a look: each value of the constant gives a different curve. A boundary condition, like y equals nought when x equals nought, picks out just one of them. That's the particular solution. Exam questions sometimes ask you to sketch a few members of the family, so know what changing the constant does.",
  "Now second order equations, like a y double dash plus b y dash plus c y equals zero, with constant coefficients. What sort of function could work? Well, e to the m x is a good guess, because its derivatives are just multiples of itself. Substitute it in, cancel the e to the m x, and you're left with a quadratic: a m squared plus b m plus c equals zero. That's the auxiliary equation.",
  "The roots of the auxiliary equation decide everything, so look at its discriminant. If it's positive, there are two real roots, and y is A e to the m one x, plus B e to the m two x. If it's zero, there's a repeated root, and y is A plus B x, all times e to the m x. If it's negative, the roots are complex, p plus or minus q i. Then y is e to the p x, times A cos q x plus B sine q x. That's an oscillation, growing or dying away depending on p.",
  "What if the right-hand side isn't zero? Then solve it in two parts. First, the complementary function: the solution with zero on the right, which you already know how to find. Second, a particular integral: any one function that gives the right-hand side. The general solution is the complementary function plus the particular integral. The constants A and B belong to the complementary function only.",
  "So how do you find a particular integral? Guess one with the same shape as the right-hand side, with unknown coefficients. For k e to the p x, try lambda e to the p x. For a linear expression, try a plus b x, and for a quadratic, a plus b x plus c x squared, even if some terms are missing. For cos omega x or sine omega x, try both together, lambda cos plus mu sine. Substitute it in, and compare coefficients.",
  "Finally, the boundary conditions. Typically you're told y and d y by d x when x is nought. Put the first into the general solution to get one equation in A and B. Then differentiate the general solution, and put in the second. Solve the two equations together. Always find the constants after adding the particular integral, not before."
 ],
 "trap": "If your trial particular integral is already part of the complementary function, it gives zero, so it can't work. Multiply it by x and try again.",
 "examples": [
  {
   "q": "Solve $\\dfrac{dy}{dx} + 2y = 4$, given that $y = 0$ when $x = 0$.",
   "steps": [
    "\\text{Integrating factor } e^{\\int 2\\,dx} = e^{2x}",
    "\\dfrac{d}{dx}\\left(ye^{2x}\\right) = 4e^{2x} \\Rightarrow ye^{2x} = 2e^{2x} + c",
    "y = 2 + ce^{-2x}",
    "y(0) = 0 \\Rightarrow c = -2: \\ y = 2 - 2e^{-2x}"
   ],
   "a": "y = 2 - 2e^{-2x}",
   "say": [
    "The integrating factor is e to the two x.",
    "The left side becomes the derivative of y e to the two x. Integrate both sides.",
    "Divide by e to the two x: that's the general solution, a whole family of curves.",
    "The condition picks out c equals minus two."
   ]
  },
  {
   "q": "Find the general solution of $y'' + 2y' + 5y = 0$.",
   "steps": [
    "m^2 + 2m + 5 = 0 \\Rightarrow m = -1 \\pm 2i",
    "y = e^{-x}(A\\cos 2x + B\\sin 2x)"
   ],
   "a": "y = e^{-x}(A\\cos 2x + B\\sin 2x)"
  },
  {
   "q": "Find the general solution of $y'' - 4y' + 4y = 3e^x$.",
   "steps": [
    "m^2 - 4m + 4 = 0 \\Rightarrow m = 2 \\text{ (repeated)}: \\ \\text{CF } (A + Bx)e^{2x}",
    "\\text{Try } y = \\lambda e^x: \\ \\lambda - 4\\lambda + 4\\lambda = 3 \\Rightarrow \\lambda = 3",
    "y = (A + Bx)e^{2x} + 3e^x"
   ],
   "a": "y = (A + Bx)e^{2x} + 3e^x",
   "say": [
    "The auxiliary equation has a repeated root, two, so the complementary function is A plus B x, times e to the two x.",
    "Try lambda e to the x. Every derivative is lambda e to the x, so lambda is three.",
    "Add them together for the general solution."
   ]
  },
  {
   "q": "Find the general solution of $y'' + y' - 2y = 10\\cos x$.",
   "steps": [
    "m^2 + m - 2 = 0 \\Rightarrow m = 1,\\ -2: \\ \\text{CF } Ae^x + Be^{-2x}",
    "\\text{Try } y = \\lambda\\cos x + \\mu\\sin x",
    "(-3\\lambda + \\mu)\\cos x + (-\\lambda - 3\\mu)\\sin x = 10\\cos x",
    "-3\\lambda + \\mu = 10,\\ \\lambda + 3\\mu = 0 \\Rightarrow \\lambda = -3,\\ \\mu = 1",
    "y = Ae^x + Be^{-2x} - 3\\cos x + \\sin x"
   ],
   "a": "y = Ae^x + Be^{-2x} - 3\\cos x + \\sin x",
   "say": [
    "The auxiliary equation factorises, with roots one and minus two.",
    "The right-hand side is a cos, so try lambda cos x plus mu sine x.",
    "Differentiate twice, substitute, and collect the cos terms and the sine terms.",
    "Compare coefficients: lambda is minus three and mu is one.",
    "Add the complementary function and the particular integral."
   ]
  },
  {
   "q": "Solve $y'' + 4y = 8x$, given that $y = 1$ and $\\dfrac{dy}{dx} = 0$ when $x = 0$.",
   "steps": [
    "m^2 + 4 = 0 \\Rightarrow m = \\pm 2i: \\ \\text{CF } A\\cos 2x + B\\sin 2x",
    "\\text{Try } y = ax + b: \\ 4(ax + b) = 8x \\Rightarrow a = 2,\\ b = 0",
    "y = A\\cos 2x + B\\sin 2x + 2x",
    "y(0) = 1 \\Rightarrow A = 1;\\quad y'(0) = 2B + 2 = 0 \\Rightarrow B = -1",
    "y = \\cos 2x - \\sin 2x + 2x"
   ],
   "a": "y = \\cos 2x - \\sin 2x + 2x",
   "say": [
    "The roots are plus or minus two i, so the complementary function is A cos two x plus B sine two x.",
    "Try a linear particular integral. Its second derivative is zero, so a is two and b is nought.",
    "Write the general solution first.",
    "Now use the conditions: A is one, and differentiating gives B equals minus one.",
    "So the particular solution is cos two x minus sine two x plus two x."
   ]
  },
  {
   "q": "Solve $\\dfrac{dy}{dx} + \\dfrac{y}{x} = x$ for $x > 0$.",
   "steps": [
    "\\text{Integrating factor } e^{\\int \\frac1x\\,dx} = x",
    "\\dfrac{d}{dx}(xy) = x^2 \\Rightarrow xy = \\tfrac{x^3}{3} + c",
    "y = \\tfrac{x^2}{3} + \\tfrac cx"
   ],
   "a": "y = \\tfrac{x^2}3 + \\tfrac cx"
  },
  {
   "q": "Find the general solution of $y'' - 5y' + 6y = 0$.",
   "steps": [
    "m^2 - 5m + 6 = 0 \\Rightarrow m = 2 \\text{ or } 3",
    "y = Ae^{2x} + Be^{3x}"
   ],
   "a": "y = Ae^{2x} + Be^{3x}"
  },
  {
   "q": "Find a particular integral for $y'' - 3y' + 2y = 4x$.",
   "steps": [
    "\\text{Try } y = ax + b: \\ y' = a,\\ y'' = 0",
    "-3a + 2(ax + b) = 4x \\Rightarrow 2a = 4,\\ -3a + 2b = 0",
    "a = 2,\\ b = 3: \\ y = 2x + 3"
   ],
   "a": "y = 2x + 3"
  }
 ]
});
