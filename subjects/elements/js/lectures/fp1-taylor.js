/* Elements lecture: Taylor series (Pearson Edexcel 9FM0, Further Pure 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-taylor",
 "viz": [
  "plot",
  {
   "f": [
    "ln(x)",
    "x-1",
    "(x-1)-(x-1)^2/2+(x-1)^3/3"
   ],
   "x": [
    0.1,
    3
   ],
   "y": [
    -2.5,
    1.5
   ],
   "sx": 0.5,
   "sy": 0.5,
   "vl": [
    1
   ]
  }
 ],
 "hook": "So today, we're going to build series that work near any point you like, not just near zero. And by the end, you'll be able to use them to find limits that look impossible, and even to solve differential equations one term at a time. Here's the problem. l n x has no value at zero, so it can't have a Maclaurin series. But near x equals one, l n x behaves beautifully. Brook Taylor published this idea in 1715, and the series carries his name.",
 "ideas": [
  "So what's a Taylor series? It's a Maclaurin series that's been moved to a new centre, x equals a. It matches the function's value at a, its gradient at a, its second derivative at a, and so on. So instead of powers of x, we use powers of x minus a. The coefficient of x minus a, to the r, is the r th derivative at a, divided by r factorial. Set a to zero, and you get the Maclaurin series back.",
  "When do you need one? Whenever you care about values near a point other than zero. Have a look at l n x near one. The straight line is the first term, and adding the squared and cubed terms bends it closer and closer to the curve. The nearer x is to one, the better the approximation. That's how you'd estimate something like l n of one point one, by hand.",
  "Series are also brilliant for limits. Suppose the limit gives nought over nought. Expand the top and the bottom as series. Then the lowest powers of x cancel, and you can divide through. Now let x tend to zero, and every term that still has an x disappears. What's left is the limit.",
  "And here's a surprising use: solving differential equations without integrating. You know y, and maybe y dash, at the starting point. Put them into the equation to get the second derivative there. Then differentiate the whole equation to get the third derivative, and so on. Put those values into the Taylor series, and you've built the solution term by term."
 ],
 "trap": "Expand in powers of x minus a, not powers of x. Keep each bracket, x minus a, together, and don't multiply them out.",
 "examples": [
  {
   "q": "Find the Taylor series of $\\sin x$ in ascending powers of $(x - \\pi)$, up to the term in $(x - \\pi)^3$.",
   "steps": [
    "f(\\pi) = 0,\\ f'(\\pi) = \\cos\\pi = -1,\\ f''(\\pi) = -\\sin\\pi = 0,\\ f'''(\\pi) = -\\cos\\pi = 1",
    "\\sin x = -(x - \\pi) + \\dfrac{(x - \\pi)^3}{3!} - \\cdots"
   ],
   "a": "-(x - \\pi) + \\tfrac16(x - \\pi)^3",
   "say": [
    "Differentiate three times, and put in x equals pi each time.",
    "Divide each by the right factorial, and keep the powers of x minus pi."
   ]
  },
  {
   "q": "Use series to find $\\displaystyle\\lim_{x \\to 0} \\frac{x - \\arctan x}{x^3}$.",
   "steps": [
    "\\arctan x = x - \\tfrac{x^3}{3} + \\tfrac{x^5}{5} - \\cdots",
    "\\dfrac{x - \\arctan x}{x^3} = \\dfrac{\\frac{x^3}{3} - \\frac{x^5}{5} + \\cdots}{x^3} = \\tfrac13 - \\tfrac{x^2}{5} + \\cdots",
    "\\to \\tfrac13"
   ],
   "a": "\\tfrac13",
   "say": [
    "Use the series for arc tan x.",
    "The x terms cancel, so divide through by x cubed.",
    "As x tends to nought, only a third is left."
   ]
  },
  {
   "q": "Find a series solution, in ascending powers of $x$ up to $x^4$, of $\\dfrac{d^2y}{dx^2} + x\\dfrac{dy}{dx} + y = 0$, given $y = 1$ and $\\dfrac{dy}{dx} = 0$ at $x = 0$.",
   "steps": [
    "y'' = -xy' - y \\Rightarrow y''(0) = -1",
    "y''' = -2y' - xy'' \\Rightarrow y'''(0) = 0",
    "y^{(4)} = -3y'' - xy''' \\Rightarrow y^{(4)}(0) = 3",
    "y = 1 - \\tfrac{x^2}{2} + \\tfrac{3}{4!}x^4 = 1 - \\tfrac12x^2 + \\tfrac18x^4"
   ],
   "a": "1 - \\tfrac12x^2 + \\tfrac18x^4",
   "say": [
    "Rearrange for the second derivative, and put in the starting values: minus one.",
    "Differentiate the equation, using the product rule on x y dash: the third derivative at nought is nought.",
    "Differentiate again: the fourth derivative at nought is three.",
    "Build the series, dividing each derivative by its factorial."
   ]
  },
  {
   "q": "Use series to find $\\displaystyle\\lim_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{x^2}$.",
   "steps": [
    "e^{2x} = 1 + 2x + 2x^2 + \\tfrac43x^3 + \\cdots",
    "\\dfrac{e^{2x} - 1 - 2x}{x^2} = 2 + \\tfrac43x + \\cdots \\to 2"
   ],
   "a": "2",
   "say": [
    "Expand e to the two x.",
    "The first two terms cancel, so divide by x squared and let x tend to nought: the limit is two."
   ]
  },
  {
   "q": "Find the Taylor series of $\\ln x$ about $x = 1$, up to the term in $(x - 1)^3$.",
   "steps": [
    "f(1) = 0,\\ f'(1) = 1,\\ f''(1) = -1,\\ f'''(1) = 2",
    "\\ln x = (x - 1) - \\tfrac12(x - 1)^2 + \\tfrac13(x - 1)^3"
   ],
   "a": "(x - 1) - \\tfrac12(x - 1)^2 + \\tfrac13(x - 1)^3"
  },
  {
   "q": "Use series to find $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin x - x}{x^3}$.",
   "steps": [
    "\\sin x = x - \\tfrac{x^3}{6} + \\tfrac{x^5}{120} - \\cdots",
    "\\dfrac{\\sin x - x}{x^3} = -\\tfrac16 + \\tfrac{x^2}{120} - \\cdots",
    "\\to -\\tfrac16"
   ],
   "a": "-\\tfrac16"
  },
  {
   "q": "Find a series solution of $y' = x + y$ with $y(0) = 1$, up to the term in $x^3$.",
   "steps": [
    "y'(0) = 0 + 1 = 1",
    "y'' = 1 + y' \\Rightarrow y''(0) = 2,\\quad y''' = y'' \\Rightarrow y'''(0) = 2",
    "y \\approx 1 + x + \\tfrac{2}{2!}x^2 + \\tfrac{2}{3!}x^3 = 1 + x + x^2 + \\tfrac13x^3"
   ],
   "a": "1 + x + x^2 + \\tfrac13x^3"
  }
 ]
});
