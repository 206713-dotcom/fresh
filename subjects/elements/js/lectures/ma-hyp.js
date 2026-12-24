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
 "hook": "So today, we're going to answer a question like this: is this coin actually biased, or was that just luck? And by the end, you'll be able to run a proper hypothesis test, find a critical region, and write a conclusion the way the mark scheme wants it. In the 1920s, a scientist called Muriel Bristol told the statistician Ronald Fisher that she could taste whether the milk or the tea had gone into the cup first. Fisher designed a test to check her claim. That little tea party helped shape the method we're learning today.",
 "ideas": [
  "So where do we start? With two hypotheses. The null hypothesis, H nought, says nothing has changed: p equals its usual value. The alternative, H one, says what we suspect. If we think p has gone up, or gone down, that's a one-tailed test. If we only think it has changed, either way, that's two-tailed. And always write them in terms of the population parameter p.",
  "What are we actually measuring? The test statistic, which here is X, the number of successes in our sample. Here's the big idea: we only have a sample, but we're using it to make a claim about the whole population. That's why we can never be certain.",
  "So how does the test work? Assume H nought is true. Then find the probability of getting the result we observed, or something even more extreme. If that probability is smaller than the significance level, the result is too unlikely to be luck, and we reject H nought.",
  "That probability has a name: the p-value. The smaller it is, the stronger the evidence against H nought. And what does the significance level really mean? It's the probability of rejecting H nought when it was actually true. So a five percent test will wrongly reject a true H nought about one time in twenty.",
  "Instead of a p-value, you can find the critical region. That's every value that would make you reject H nought. Its probability, worked out under H nought, is the actual significance level, which is usually a bit less than the one you were given. That's because a binomial variable jumps in whole numbers, so you can rarely hit five percent exactly.",
  "Two more words. The critical value is the first value inside the critical region, the edge of it. And all the values outside the critical region make up the acceptance region, where we don't reject H nought. So if a question says the critical value is eight, the critical region starts at eight.",
  "In a two-tailed test, we split the significance level equally between the two tails. So a ten percent test puts five percent in each tail. That feels pretty fair, because we're watching for a change in either direction. But it does mean each tail is smaller, so you need stronger evidence to reject H nought.",
  "But which tail do you check? Here's the trick: work out the expected value, n times p. If the observed value is above it, look at the upper tail. If it's below, look at the lower tail. Then compare with half the significance level.",
  "Finally, the conclusion. Write it in context and never sound certain. Say something like, there is sufficient evidence to suggest the proportion has increased. Never say it proves it. And if you don't reject H nought, say there's insufficient evidence, not that H nought is true."
 ],
 "examples": [
  {
   "q": "A coin is thought to be biased towards heads. In $20$ throws there are $15$ heads. Test at the $5\\%$ level, given that $P(X \\ge 15) = 0.0207$ for $X \\sim B(20, 0.5)$.",
   "steps": [
    "H_0: p = 0.5,\\quad H_1: p > 0.5",
    "P(X \\ge 15) = 0.0207 < 0.05",
    "\\text{Reject } H_0: \\text{ there is evidence that the coin is biased towards heads}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "We think it's biased towards heads, so H nought is p equals a half, and H one is p greater than a half.",
    "Assuming H nought, the chance of fifteen or more heads is nought point nought two nought seven, which is less than nought point nought five.",
    "So we reject H nought. There's sufficient evidence to suggest the coin is biased towards heads."
   ]
  },
  {
   "q": "$X \\sim B(20, 0.2)$. Find the critical region for $H_1: p > 0.2$ at the $5\\%$ level, given $P(X \\ge 7) = 0.0867$ and $P(X \\ge 8) = 0.0321$.",
   "steps": [
    "P(X \\ge 8) = 0.0321 < 0.05",
    "P(X \\ge 7) = 0.0867 > 0.05",
    "\\text{critical region } X \\ge 8 \\text{, actual significance level } 3.21\\%"
   ],
   "a": "X \\ge 8",
   "say": [
    "We want the upper tail, with probability at most five percent.",
    "Seven or more has probability nought point nought eight six seven, which is too big.",
    "Eight or more has nought point nought three two one, which is small enough, so the critical region is X at least eight."
   ]
  },
  {
   "q": "In a two-tailed test at the $10\\%$ level, how much probability goes in each tail?",
   "steps": [
    "\\text{Split the significance level equally}",
    "5\\% \\text{ in each tail}"
   ],
   "a": "5\\%",
   "say": [
    "Two tails share the ten percent equally.",
    "So each tail gets five percent."
   ]
  },
  {
   "q": "$X \\sim B(20, 0.3)$. Find the critical region for a two-tailed test of $H_0: p = 0.3$ at the $10\\%$ level, and the actual significance level. Use $P(X \\le 2) = 0.0355$, $P(X \\le 3) = 0.1071$, $P(X \\le 8) = 0.8867$ and $P(X \\le 9) = 0.9520$.",
   "steps": [
    "\\text{Each tail: } 5\\% = 0.05",
    "\\text{Lower: } P(X \\le 2) = 0.0355 < 0.05,\\ \\text{but } P(X \\le 3) = 0.1071 \\text{ is too big}",
    "\\text{Upper: } P(X \\ge 10) = 1 - 0.9520 = 0.0480 < 0.05,\\ \\text{but } P(X \\ge 9) = 0.1133 \\text{ is too big}",
    "\\text{Critical region } X \\le 2 \\text{ or } X \\ge 10;\\ 0.0355 + 0.0480 = 0.0835"
   ],
   "a": "X \\le 2 \\text{ or } X \\ge 10,\\ 8.35\\%",
   "say": [
    "Two-tailed at ten percent, so each tail gets five percent.",
    "Lower tail: two or fewer is nought point nought three five five, inside five percent, but three or fewer is too big.",
    "Upper tail: ten or more is one minus nought point nine five two, which is nought point nought four eight. Nine or more would be too big.",
    "So the critical region is X at most two or X at least ten, and the actual significance level is nought point nought eight three five, or eight point three five percent."
   ]
  },
  {
   "q": "For the same test, $X = 9$ is observed. Find the p-value and state the conclusion.",
   "steps": [
    "np = 20 \\times 0.3 = 6,\\ \\text{and } 9 > 6, \\text{ so use the upper tail}",
    "P(X \\ge 9) = 1 - 0.8867 = 0.1133",
    "0.1133 > 0.05 \\Rightarrow \\text{do not reject } H_0"
   ],
   "a": "0.1133:\\ \\text{insufficient evidence that } p \\ne 0.3",
   "say": [
    "The expected value is twenty times nought point three, which is six. Nine is above that, so we look at the upper tail.",
    "Nine or more has probability one minus nought point eight eight six seven, which is nought point one one three three.",
    "That's more than the five percent in this tail, so we don't reject H nought. There's insufficient evidence that p has changed."
   ]
  }
 ]
});
