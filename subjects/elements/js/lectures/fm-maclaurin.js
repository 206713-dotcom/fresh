/* Elements lecture: Series (Pearson Edexcel 9FM0, Core Pure 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-maclaurin",
 "viz": [
  "plot",
  {
   "f": [
    "sin(x)",
    "x",
    "x-x^3/6",
    "x-x^3/6+x^5/120"
   ],
   "x": [
    -4,
    4
   ],
   "y": [
    -2,
    2
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "rgba(255,214,10,.6)",
    "rgba(255,55,95,.7)",
    "#64d2ff"
   ]
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "f": "1-1/(n+1)",
    "n": 8,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8
    ],
    "show": true,
    "max": 1.1,
    "yl": "partial sums approach 1"
   }
  ]
 },
 "hook": "Infinite series can represent familiar functions exactly. This lecture sums series by making them collapse, then builds Maclaurin series, polynomials that match a function more and more closely near zero.",
 "ideas": [
  "The method of differences writes each term as f of r minus f of r plus one. In the sum, almost every term cancels with its neighbour, leaving only the first and the last.",
  "A Maclaurin series matches a function’s value and all its derivatives at zero. The coefficient of x to the r is the r th derivative at zero divided by r factorial.",
  "Learn the standard series for e to the x, l n of one plus x, sine x and cos x. They are in the formula book, but you need to recognise and use them quickly.",
  "For something like e to the two x, or e to the x sine x, substitute into a known series, or multiply two series, rather than differentiating from scratch."
 ],
 "examples": [
  {
   "q": "Use the method of differences to find $\\sum_{r=1}^n \\frac{1}{r(r + 1)}$.",
   "steps": [
    "\\dfrac{1}{r(r + 1)} = \\dfrac1r - \\dfrac{1}{r + 1}",
    "\\left(1 - \\tfrac12\\right) + \\left(\\tfrac12 - \\tfrac13\\right) + \\cdots + \\left(\\tfrac1n - \\tfrac{1}{n + 1}\\right)",
    "= 1 - \\dfrac{1}{n + 1} = \\dfrac{n}{n + 1}"
   ],
   "a": "\\dfrac{n}{n + 1}"
  },
  {
   "q": "Find the Maclaurin series of $e^{2x}$ up to the term in $x^3$.",
   "steps": [
    "e^u = 1 + u + \\tfrac{u^2}{2} + \\tfrac{u^3}{6} \\text{ with } u = 2x",
    "= 1 + 2x + 2x^2 + \\tfrac43x^3"
   ],
   "a": "1 + 2x + 2x^2 + \\tfrac43x^3"
  },
  {
   "q": "Find the series for $e^x\\sin x$ up to the term in $x^3$.",
   "steps": [
    "\\left(1 + x + \\tfrac{x^2}{2}\\right)\\left(x - \\tfrac{x^3}{6}\\right)",
    "= x + x^2 + \\tfrac{x^3}{2} - \\tfrac{x^3}{6} + \\cdots",
    "= x + x^2 + \\tfrac13x^3"
   ],
   "a": "x + x^2 + \\tfrac13x^3"
  }
 ]
});
