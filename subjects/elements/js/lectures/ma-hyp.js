/* Elements lecture: Hypothesis testing (Pearson Edexcel 9MA0, Statistics Year 1 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-hyp",
 "viz": [
  "bars",
  {
   "v": [
    0.0115,
    0.0576,
    0.1369,
    0.2054,
    0.2182,
    0.1746,
    0.1091,
    0.0545,
    0.0222,
    0.0074,
    0.002,
    0.0005,
    0.0001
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
    10,
    11,
    12
   ],
   "hl": [
    8,
    9,
    10,
    11,
    12
   ],
   "yl": "B(20, 0.2): critical region X ≥ 8"
  }
 ],
 "hook": "A hypothesis test asks whether a result is surprising enough to change your mind. This lecture sets up hypotheses, finds critical regions with the binomial distribution, and writes conclusions the way the mark scheme wants them.",
 "ideas": [
  "The null hypothesis says nothing has changed: p equals its usual value. The alternative says p has increased, decreased, or just changed. One direction is a one-tailed test; changed is two-tailed.",
  "Assume the null hypothesis is true. Find the probability of getting the observed result or something more extreme. If that is less than the significance level, reject the null hypothesis.",
  "The critical region is the set of results that would lead you to reject. Its actual probability, the actual significance level, is usually a little below the nominal five percent.",
  "In a two-tailed test, half the significance level goes in each tail: two and a half percent at each end for a five percent test.",
  "Conclude in context and without certainty. Say there is sufficient evidence to suggest the proportion has increased, never that it has been proved."
 ],
 "examples": [
  {
   "q": "A coin is thought to be biased towards heads. In $20$ throws there are $15$ heads. Test at the $5\\%$ level, given that $P(X \\ge 15) = 0.0207$ for $X \\sim B(20, 0.5)$.",
   "steps": [
    "H_0: p = 0.5,\\quad H_1: p > 0.5",
    "P(X \\ge 15) = 0.0207 < 0.05",
    "\\text{Reject } H_0: \\text{ there is evidence that the coin is biased towards heads}"
   ],
   "a": "\\text{reject } H_0"
  },
  {
   "q": "$X \\sim B(20, 0.2)$. Find the critical region for $H_1: p > 0.2$ at the $5\\%$ level, given $P(X \\ge 7) = 0.0867$ and $P(X \\ge 8) = 0.0321$.",
   "steps": [
    "P(X \\ge 8) = 0.0321 < 0.05",
    "P(X \\ge 7) = 0.0867 > 0.05",
    "\\text{critical region } X \\ge 8 \\text{, actual significance level } 3.21\\%"
   ],
   "a": "X \\ge 8"
  },
  {
   "q": "In a two-tailed test at the $10\\%$ level, how much probability goes in each tail?",
   "steps": [
    "\\text{Split the significance level equally}",
    "5\\% \\text{ in each tail}"
   ],
   "a": "5\\%"
  }
 ]
});
