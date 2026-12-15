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
 "hook": "So today, we're going to add up long lists of numbers without adding them one at a time. And by the end, you'll be able to find the sum of a hundred squares in a single line. Here's a trick to start with. Write the numbers one to a hundred, and underneath, write them backwards. Every column adds up to a hundred and one, and there are a hundred columns. So twice the sum is a hundred times a hundred and one, and the sum is five thousand and fifty.",
 "ideas": [
  "So where does that trick lead? Well, it gives the first standard result: the sum of r, from one to n, is a half n, times n plus one. There are two more to learn. The sum of r squared is a sixth n, times n plus one, times two n plus one. And the sum of r cubed is a quarter n squared, times n plus one all squared. Here's a nice surprise: that last one is just the square of the first.",
  "So what about something messier, like six r squared minus four r plus five? Sums split up nicely. Pull the constants out to the front, and sum each power on its own. Here's the bit people forget. The sum of the number five, from r equals one to n, is five n, because you're adding five, n times. It isn't just five.",
  "What if the sum doesn't start at one? Say it runs from r equals eleven to twenty. Well, take the sum all the way up to twenty, then subtract the part you don't want, the sum up to ten. In general, you subtract the sum up to k minus one, not up to k. That feels fiddly, but think about it: you want to keep the k th term, so you mustn't take it away.",
  "Last, the tidying up. Exam questions usually say show that the sum equals some factorised form. So take out common factors first, like n and n plus one, which turn up in almost every term. Then simplify what's left inside the bracket. Avoid multiplying everything out; it's slower, and it's easier to get wrong."
 ],
 "trap": "The sum of a constant isn't the constant. The sum of five, from one to n, is five n, because you add five, n times.",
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
  },
  {
   "q": "Show that $\\displaystyle\\sum_{r=1}^n r^2(r + 2) = \\tfrac1{12}n(n + 1)(3n^2 + 11n + 4)$.",
   "steps": [
    "\\sum r^3 + 2\\sum r^2 = \\tfrac14n^2(n + 1)^2 + \\tfrac13n(n + 1)(2n + 1)",
    "= \\tfrac1{12}n(n + 1)\\left[3n(n + 1) + 4(2n + 1)\\right]",
    "= \\tfrac1{12}n(n + 1)(3n^2 + 11n + 4)"
   ],
   "a": "\\tfrac1{12}n(n + 1)(3n^2 + 11n + 4)",
   "say": [
    "Expand the bracket to r cubed plus two r squared, and use the two standard results.",
    "Take out a twelfth n, times n plus one, from both terms.",
    "Tidy the square bracket: three n squared plus eleven n plus four."
   ]
  }
 ]
});
