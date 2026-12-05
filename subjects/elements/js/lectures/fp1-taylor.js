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
 "hook": "A Maclaurin series works near zero. A Taylor series works near any point you choose, which is what you need for functions like l n x that do not behave well at zero. It also evaluates tricky limits and solves differential equations.",
 "ideas": [
  "The Taylor series about x equals a matches the function and all its derivatives at a. It is written in powers of x minus a, with the r th derivative at a divided by r factorial as each coefficient.",
  "Use a Taylor series to approximate a function near a point where a Maclaurin series is no use, such as l n x near x equals one.",
  "For a limit that gives nought over nought, expand the top and the bottom as series. Cancel the common power of x, and the limit appears as x tends to the value.",
  "For a differential equation, differentiate the equation repeatedly to find the second, third and higher derivatives at the starting point, then build the series solution term by term."
 ],
 "examples": [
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
