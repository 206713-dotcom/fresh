/* Elements lecture: Estimation, confidence intervals and tests (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-est",
 "viz": [
  "normal",
  {
   "m": 0,
   "s": 1,
   "a": -1.96,
   "b": 1.96,
   "ml": "x̄",
   "sl": "σ/√n"
  }
 ],
 "hook": "So today, we're going to ask how much you can trust an estimate. A survey says the average screen time is four hours a day. But that's just one sample. Another sample would give a different answer. And by the end, you'll be able to judge an estimator, build a confidence interval, and test whether two populations have different means. A bit of history: confidence intervals were set out by the statistician Jerzy Neyman in the 1930s, and they're now everywhere, from opinion polls to drug trials.",
 "ideas": [
  "So what's an estimator? It's a formula you work out from a sample to estimate a population parameter, like using the sample mean to estimate mu. Some estimators aim slightly off target on average. That average error is the bias: the expected value of the estimator, minus the parameter. If the bias is zero, the estimator is unbiased. It hits the target on average.",
  "The sample mean is unbiased for mu, which feels pretty reasonable. But here's the surprising part. If you estimate the variance by dividing by n, you'll come out too small on average. Dividing by n minus one fixes it exactly. That's S squared, the unbiased estimator of sigma squared, and it's why your calculator has two standard deviation buttons.",
  "So how do you choose between two estimators? First, prefer one that's unbiased. Then, among the unbiased ones, prefer the one with the smaller variance, because its estimates cluster more tightly around the truth. You may have to find the expectation and the variance of each, then compare. Say both things in your answer: unbiased, and smaller variance.",
  "The standard error of the sample mean is sigma over root n. It's simply the standard deviation of the sample mean. Notice the root n. To halve the standard error, you need four times the sample size, not twice. That's why precise surveys get expensive so quickly.",
  "Now the confidence interval. When sigma is known, a ninety five percent interval for mu is x bar, plus or minus one point nine six standard errors. For ninety percent, use one point six four four nine. For ninety nine percent, use two point five seven five eight. A higher confidence level means a wider interval: you pay for confidence with precision.",
  "But what does ninety five percent actually mean? Here's the subtle bit. Once you've calculated an interval, it either contains mu or it doesn't. The ninety five percent describes the method: if you took many samples, ninety five percent of the intervals would contain mu. And there's a neat link with tests. A two-tailed test at five percent rejects a value of mu exactly when that value lies outside the ninety five percent interval.",
  "What about comparing two populations? The difference between two independent sample means is normal. Its mean is mu x minus mu y, and its variance is sigma x squared over n x, plus sigma y squared over n y. Remember, variances add. So the test statistic is the difference in sample means, minus the difference under the null hypothesis, all over the square root of that variance. Then compare it with the normal distribution.",
  "And if the population variances aren't known? With large samples, the central limit theorem comes to the rescue. Use the sample variances, s x squared and s y squared, in place of the population ones. The test statistic is now only approximately normal, but that's fine for large samples. And the populations don't even have to be normal. Say that you're using the central limit theorem, because that's a mark."
 ],
 "examples": [
  {
   "q": "A sample of $25$ from a normal population with $\\sigma = 5$ has mean $48.2$. Find a $95\\%$ confidence interval for $\\mu$.",
   "steps": [
    "\\text{standard error} = \\tfrac{5}{\\sqrt{25}} = 1",
    "48.2 \\pm 1.96 \\times 1",
    "(46.24,\\ 50.16)"
   ],
   "a": "(46.24,\\ 50.16)"
  },
  {
   "q": "Find an unbiased estimate of $\\sigma^2$ given $n = 10$, $\\sum x = 50$ and $\\sum x^2 = 290$.",
   "steps": [
    "S_{xx} = 290 - \\dfrac{50^2}{10} = 40",
    "s^2 = \\dfrac{40}{9} = 4.44"
   ],
   "a": "4.44"
  },
  {
   "q": "Samples of $50$ and $40$ come from populations with $\\sigma_x = 6$ and $\\sigma_y = 4$. Find the standard error of $\\bar X - \\bar Y$.",
   "steps": [
    "\\sqrt{\\tfrac{36}{50} + \\tfrac{16}{40}}",
    "= \\sqrt{1.12} = 1.06"
   ],
   "a": "1.06"
  },
  {
   "q": "$X_1$ and $X_2$ are independent observations from a population with mean $\\mu$ and variance $\\sigma^2$. Compare the estimators $T_1 = \\dfrac{X_1 + X_2}{2}$ and $T_2 = \\dfrac{X_1 + 2X_2}{3}$.",
   "steps": [
    "E(T_1) = \\tfrac{\\mu + \\mu}{2} = \\mu,\\quad E(T_2) = \\tfrac{\\mu + 2\\mu}{3} = \\mu \\text{: both unbiased}",
    "\\operatorname{Var}(T_1) = \\tfrac{\\sigma^2 + \\sigma^2}{4} = \\tfrac{\\sigma^2}{2},\\quad \\operatorname{Var}(T_2) = \\tfrac{\\sigma^2 + 4\\sigma^2}{9} = \\tfrac{5\\sigma^2}{9}",
    "\\tfrac{\\sigma^2}{2} < \\tfrac{5\\sigma^2}{9} \\text{, so } T_1 \\text{ is the better estimator}"
   ],
   "a": "T_1",
   "say": [
    "Both have expectation mu, so both are unbiased.",
    "For the variances, square the coefficients: T one has a half sigma squared, and T two has five ninths sigma squared.",
    "A half is less than five ninths, so T one has the smaller variance, and it's the better estimator."
   ]
  },
  {
   "q": "Samples of $50$ and $40$ from normal populations with $\\sigma_x = 6$ and $\\sigma_y = 4$ have means $82.4$ and $80.1$. Test, at the $5\\%$ level, whether $\\mu_x > \\mu_y$.",
   "steps": [
    "H_0: \\mu_x = \\mu_y,\\quad H_1: \\mu_x > \\mu_y",
    "z = \\dfrac{82.4 - 80.1}{\\sqrt{\\tfrac{36}{50} + \\tfrac{16}{40}}} = \\dfrac{2.3}{1.058} = 2.17",
    "2.17 > 1.6449: \\text{ reject } H_0 \\text{; there is evidence that } \\mu_x > \\mu_y"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "The null hypothesis is that the means are equal, and the alternative is that mu x is bigger.",
    "The test statistic is the difference, two point three, over the standard error, one point nought five eight, which is two point one seven.",
    "That's above the one-tailed critical value, one point six four four nine, so we reject the null hypothesis."
   ]
  },
  {
   "q": "Large samples of $100$ and $120$ have $\\bar x = 25.3$, $s_x^2 = 16$ and $\\bar y = 24.1$, $s_y^2 = 20$. Test, at the $5\\%$ level, whether the population means differ.",
   "steps": [
    "H_0: \\mu_x = \\mu_y,\\quad H_1: \\mu_x \\ne \\mu_y \\text{; the samples are large, so use the central limit theorem}",
    "z = \\dfrac{25.3 - 24.1}{\\sqrt{\\tfrac{16}{100} + \\tfrac{20}{120}}} = \\dfrac{1.2}{0.5715} = 2.10",
    "2.10 > 1.96: \\text{ reject } H_0 \\text{; there is evidence that the means differ}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "The alternative is just that the means differ, so it's two-tailed. The variances are only estimates, but the samples are large, so the central limit theorem lets us use them.",
    "The standard error is the square root of nought point one six plus nought point one six seven, about nought point five seven, so z is two point one nought.",
    "That's bigger than one point nine six, so we reject the null hypothesis: there's evidence that the means differ."
   ]
  }
 ]
});
