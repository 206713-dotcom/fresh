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
 "hook": "So today, we're going to test claims about rates and probabilities. Has the accident rate on a road really fallen since the speed cameras went up? Is a new machine really less likely to make a faulty part? And by the end, you'll be able to set up and carry out a test for the mean of a Poisson distribution, and for the parameter of a geometric one. The method is the one you already know. Only the distributions are new.",
 "ideas": [
  "So how do we start? With the hypotheses, always written in terms of the parameter. For a Poisson test, the null hypothesis fixes lambda at its usual value. The alternative says it has gone up, gone down, or just changed. And here's the trap. If the data cover three weeks, scale lambda to three weeks before you do anything else.",
  "Next, the critical region. That's the set of the most extreme values, whose total probability is no more than the significance level. Build it from the tail inwards. Keep adding values until one more would take you over the level. Have a look at the bars: the critical region is the little group right out at the edge.",
  "But here's the surprising part. With a discrete distribution you usually can't hit five percent exactly. The actual significance level is the true probability of landing in the critical region when the null hypothesis is true. It's usually a bit less than the level you were asked for. Questions love asking for it, so always be ready to state it.",
  "What if the alternative just says the rate has changed? Then it's a two-tailed test. Split the significance level in half, and put one half in each tail. So at five percent, each tail can hold at most two and a half percent. Find the two tails separately, then add their probabilities for the actual significance level.",
  "Now the geometric test. Say the null hypothesis is that p equals some value. If the first success comes really early, that suggests p is bigger than claimed. If you wait a long time, that suggests p is smaller. So for a long wait you need the chance of waiting at least that long. That's one minus p, to the power x minus one, because the first x minus one trials all failed.",
  "Finally, the conclusion. Compare your probability with the significance level, or your value with the critical region. Then say it in context: there is evidence that the accident rate has fallen, or there isn't. Never say the null hypothesis is proved. Not rejecting it just means the data aren't unusual enough."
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
  },
  {
   "q": "A machine is claimed to make a faulty item with probability $0.2$. After a service, the first faulty item is the $15$th one made. Test, at the $5\\%$ level, whether the probability has decreased.",
   "steps": [
    "H_0: p = 0.2,\\quad H_1: p < 0.2,\\quad X \\sim \\text{Geo}(0.2)",
    "P(X \\ge 15) = 0.8^{14} = 0.0440",
    "0.0440 < 0.05: \\text{ reject } H_0 \\text{; there is evidence that the probability of a fault has decreased}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "The null hypothesis is p equals nought point two, and a long wait points to a smaller p, so the alternative is p less than nought point two.",
    "Waiting at least fifteen items means the first fourteen were all fine: nought point eight to the power fourteen, which is nought point nought four four.",
    "That's less than nought point nought five, so we reject the null hypothesis. There's evidence that the machine now makes faults less often."
   ]
  },
  {
   "q": "Under $H_0$, $X \\sim \\text{Po}(8)$. Find the critical region for a test of $H_1: \\lambda \\ne 8$ at the $5\\%$ level, and its actual significance level.",
   "steps": [
    "\\text{Lower tail: } P(X \\le 2) = 0.0138 < 0.025,\\quad P(X \\le 3) = 0.0424 > 0.025",
    "\\text{Upper tail: } P(X \\ge 14) = 0.0342 > 0.025,\\quad P(X \\ge 15) = 0.0173 < 0.025",
    "X \\le 2 \\text{ or } X \\ge 15,\\quad \\text{actual significance level } 0.0138 + 0.0173 = 0.0311"
   ],
   "a": "X \\le 2 \\text{ or } X \\ge 15",
   "say": [
    "It's two-tailed, so each tail can hold at most two and a half percent. In the lower tail, up to two is fine, but up to three goes over.",
    "In the upper tail, fourteen or more is too big, but fifteen or more fits.",
    "So the critical region is X at most two, or X at least fifteen, and the actual significance level is the two tails added: nought point nought three one one."
   ]
  }
 ]
});
