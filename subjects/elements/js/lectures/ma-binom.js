/* Elements lecture: Statistical distributions (Pearson Edexcel 9MA0, Statistics Year 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-binom",
 "viz": [
  "bars",
  {
   "v": [
    0.028,
    0.121,
    0.233,
    0.267,
    0.2,
    0.103,
    0.037,
    0.009,
    0.001,
    0,
    0
   ],
   "l": [
    0,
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
   "hl": 3,
   "yl": "P(X = r) for B(10, 0.3)"
  }
 ],
 "hook": "Many situations repeat the same yes-or-no trial a fixed number of times. The binomial distribution gives the probability of every possible number of successes, and it is the engine of hypothesis testing.",
 "ideas": [
  "A probability distribution lists every possible value of a random variable with its probability. Together the probabilities must add up to one.",
  "X is binomial when there is a fixed number of trials, each with two outcomes, the trials are independent, and the probability of success stays the same.",
  "The probability of exactly r successes is n choose r, times p to the r, times one minus p to the n minus r. The n choose r counts the different orders.",
  "For at most r, use the cumulative tables or your calculator. For at least r, use one minus the probability of at most r minus one, and check the boundary carefully."
 ],
 "examples": [
  {
   "q": "$X \\sim B(10, 0.3)$. Find $P(X = 3)$.",
   "steps": [
    "P(X = 3) = \\binom{10}{3}(0.3)^3(0.7)^7",
    "= 120 \\times 0.027 \\times 0.0823543 = 0.267"
   ],
   "a": "0.267"
  },
  {
   "q": "$X \\sim B(20, 0.4)$ and $P(X \\le 9) = 0.7553$. Find $P(X \\ge 10)$.",
   "steps": [
    "P(X \\ge 10) = 1 - P(X \\le 9)",
    "= 1 - 0.7553 = 0.2447"
   ],
   "a": "0.2447"
  },
  {
   "q": "A fair coin is thrown $8$ times. Explain why the number of heads, $X$, is binomial.",
   "steps": [
    "\\text{A fixed number of trials: } 8",
    "\\text{Two outcomes each time, and the throws are independent}",
    "P(\\text{head}) = 0.5 \\text{ every time, so } X \\sim B(8, 0.5)"
   ],
   "a": "X \\sim B(8, 0.5)"
  }
 ]
});
