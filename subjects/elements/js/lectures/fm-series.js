/* Elements lecture: Series (Pearson Edexcel 9FM0, Core Pure 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-series",
 "viz": [
  "bars",
  {
   "f": "n*(n+1)*(2*n+1)/6",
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
   "yl": "sum of the first n squares"
  }
 ],
 "hook": "Adding up a hundred squares by hand would take a while. Three standard formulae give the sums of r, r squared and r cubed instantly, and with them you can sum any polynomial series.",
 "ideas": [
  "Learn the three standard results. The sum of r is a half n times n plus one. The sum of r squared is a sixth n times n plus one times two n plus one. The sum of r cubed is a quarter n squared, n plus one squared.",
  "Sums split up. Pull out constant factors and sum each power separately. And the sum of the number one, n times, is n.",
  "To sum from k to n instead of from one, take the sum up to n and subtract the sum up to k minus one.",
  "Finish by factorising fully. Take out common factors such as n and n plus one, which usually appear in every term."
 ],
 "examples": [
  {
   "q": "Show that $\\sum_{r=1}^{n} r(r + 1) = \\frac13n(n + 1)(n + 2)$.",
   "steps": [
    "\\sum r^2 + \\sum r = \\tfrac16n(n + 1)(2n + 1) + \\tfrac12n(n + 1)",
    "= \\tfrac16n(n + 1)\\left[(2n + 1) + 3\\right]",
    "= \\tfrac16n(n + 1)(2n + 4) = \\tfrac13n(n + 1)(n + 2)"
   ],
   "a": "\\tfrac13n(n + 1)(n + 2)"
  },
  {
   "q": "Evaluate $\\sum_{r=11}^{20} r^2$.",
   "steps": [
    "\\sum_{1}^{20} r^2 = \\tfrac16(20)(21)(41) = 2870",
    "\\sum_{1}^{10} r^2 = \\tfrac16(10)(11)(21) = 385",
    "2870 - 385 = 2485"
   ],
   "a": "2485"
  },
  {
   "q": "Find $\\sum_{r=1}^{n} (6r^2 - 4r + 5)$ in terms of $n$.",
   "steps": [
    "6 \\cdot \\tfrac16n(n + 1)(2n + 1) - 4 \\cdot \\tfrac12n(n + 1) + 5n",
    "= n(n + 1)(2n + 1) - 2n(n + 1) + 5n",
    "= n\\left[(n + 1)(2n - 1) + 5\\right] = n(2n^2 + n + 4)"
   ],
   "a": "n(2n^2 + n + 4)"
  },
  {
   "q": "Evaluate $\\displaystyle\\sum_{r=1}^{10} r^3$.",
   "steps": [
    "\\tfrac14n^2(n + 1)^2 \\text{ with } n = 10",
    "= \\tfrac14(100)(121) = 3025"
   ],
   "a": "3025"
  },
  {
   "q": "Find $\\displaystyle\\sum_{r=1}^{n} (2r - 1)^2$ in terms of $n$, factorising fully.",
   "steps": [
    "\\sum(4r^2 - 4r + 1) = 4\\sum r^2 - 4\\sum r + n",
    "= \\tfrac23n(n + 1)(2n + 1) - 2n(n + 1) + n",
    "= \\tfrac13n\\left[2(n + 1)(2n + 1) - 6(n + 1) + 3\\right] = \\tfrac13n(4n^2 - 1)",
    "= \\tfrac13n(2n - 1)(2n + 1)"
   ],
   "a": "\\tfrac13n(2n - 1)(2n + 1)"
  }
 ]
});
