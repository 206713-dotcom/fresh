/* Elements lecture: Hypothesis testing (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-hyp",
 "viz": [
  "bars",
  {
   "v": [
    0.1353,
    0.2707,
    0.2707,
    0.1804,
    0.0902,
    0.0361,
    0.012,
    0.0034,
    0.0009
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
    8
   ],
   "hl": [
    6,
    7,
    8
   ],
   "yl": "Po(2): critical region X ≥ 6"
  }
 ],
 "hook": "Hypothesis tests work for Poisson and geometric models too. Has the accident rate fallen? Is the success probability higher than claimed? The method is the same as before, with new distributions.",
 "ideas": [
  "For a Poisson test, the null hypothesis fixes lambda at its usual value, scaled to the interval observed. The alternative says it has increased, decreased or changed.",
  "The critical region is the set of most extreme values whose total probability is no more than the significance level. Build it from the tail inwards until adding another value would go over.",
  "The actual significance level is the probability of landing in the critical region when the null hypothesis is true. For discrete distributions it is usually less than the nominal level.",
  "For a geometric test, an early first success suggests p is larger than claimed, and a long wait suggests it is smaller."
 ],
 "examples": [
  {
   "q": "Accidents occurred at a rate of $2$ per week. After safety changes there is $1$ accident in $3$ weeks. Test at the $5\\%$ level whether the rate has fallen.",
   "steps": [
    "H_0: \\lambda = 6,\\quad H_1: \\lambda < 6 \\text{ (for 3 weeks)}",
    "P(X \\le 1) = e^{-6}(1 + 6) = 0.0174 < 0.05",
    "\\text{Reject } H_0: \\text{ there is evidence that the accident rate has fallen}"
   ],
   "a": "\\text{reject } H_0"
  },
  {
   "q": "Under $H_0$, $X \\sim \\text{Po}(2)$. Find the critical region for $H_1: \\lambda > 2$ at the $5\\%$ level.",
   "steps": [
    "P(X \\ge 5) = 1 - 0.9473 = 0.0527 > 0.05",
    "P(X \\ge 6) = 1 - 0.9834 = 0.0166 < 0.05",
    "X \\ge 6 \\text{, actual significance level } 1.66\\%"
   ],
   "a": "X \\ge 6"
  },
  {
   "q": "Under $H_0: p = 0.1$, a test rejects $H_0$ if the first success comes on trial $1$ or $2$. Find the actual significance level.",
   "steps": [
    "P(X \\le 2) = 1 - (0.9)^2",
    "= 0.19"
   ],
   "a": "19\\%"
  }
 ]
});
