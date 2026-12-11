/* Elements lecture: Geometric and negative binomial distributions (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-geom",
 "viz": [
  "bars",
  {
   "f": "0.3*0.7^(n-1)",
   "n": 10,
   "l": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10
   ],
   "yl": "Geo(0.3)"
  }
 ],
 "hook": "How long do you wait for a success? The geometric distribution answers that for the first success, and the negative binomial for the r th. Both come from multiplying failures and successes in the right order.",
 "ideas": [
  "If each trial succeeds with probability p, the first success comes on trial x with probability one minus p, to the x minus one, times p: x minus one failures, then a success. The mean wait is one over p.",
  "The probability that you need more than x trials is one minus p to the x, because the first x trials must all fail. It is the quickest way to answer at least questions.",
  "For the r th success on trial x, the last trial must be a success, and the other r minus one successes can be anywhere in the first x minus one trials. That gives x minus one choose r minus one, times p to the r, times one minus p to the x minus r. The mean is r over p."
 ],
 "examples": [
  {
   "q": "A dice is rolled until a six appears. Find the probability that this takes exactly $4$ rolls, and the expected number of rolls.",
   "steps": [
    "X \\sim \\text{Geo}\\left(\\tfrac16\\right)",
    "P(X = 4) = \\left(\\tfrac56\\right)^3 \\tfrac16 = 0.0965",
    "E(X) = \\tfrac{1}{1/6} = 6"
   ],
   "a": "0.0965,\\ 6"
  },
  {
   "q": "For the same dice, find the probability that more than $10$ rolls are needed.",
   "steps": [
    "P(X > 10) = \\left(\\tfrac56\\right)^{10}",
    "= 0.1615"
   ],
   "a": "0.1615"
  },
  {
   "q": "A basketball player scores with probability $0.4$ each shot. Find the probability that her third basket comes on her sixth shot.",
   "steps": [
    "\\binom{5}{2}(0.4)^3(0.6)^3",
    "= 10 \\times 0.064 \\times 0.216 = 0.1382"
   ],
   "a": "0.1382"
  }
 ]
});
