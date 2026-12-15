/* Elements lecture: Confidence intervals and tests using the t-distribution (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-t",
 "viz": [
  "plot",
  {
   "f": [
    "0.3989*e^(-x^2/2)",
    "0.375*(1+x^2/4)^(-2.5)"
   ],
   "x": [
    -4.5,
    4.5
   ],
   "y": [
    0,
    0.45
   ],
   "sx": 1,
   "sy": 0.1,
   "c": [
    "rgba(245,245,247,.5)",
    "#2997ff"
   ]
  }
 ],
 "hook": "So today, we're going to deal with small samples where we don't know the population's standard deviation. And by the end, you'll be able to build confidence intervals and carry out tests for one mean, for paired data, and for the difference between two means. Here's a true story. In 1908, William Gosset was working for the Guinness brewery in Dublin, testing barley with tiny samples. The normal distribution gave answers that were too confident. Guinness wouldn't let him use his own name, so he published his fix as Student. That's why it's called Student's t.",
 "ideas": [
  "So what goes wrong with the normal distribution? When sigma is unknown, you replace it with the sample standard deviation, s. But s is only an estimate, and with a small sample it can be quite a long way off. So x bar minus mu, over s over root n, doesn't follow a normal distribution. It follows a t-distribution with n minus one degrees of freedom. Have a look at its curve: it's like the normal, but with heavier tails.",
  "The confidence interval is x bar, plus or minus the t critical value times s over root n. And here's the honest part. With only a few degrees of freedom, the t value is bigger than the normal one, so the interval is wider. That's the price of not knowing sigma. As the sample grows, t gets closer and closer to the normal.",
  "Testing a mean works the same way. Work out t: x bar minus the claimed mean, over s over root n. Then compare it with the t critical value for n minus one degrees of freedom, using the right tail. And state the condition: the population must be normal. Without that, the t-test isn't valid for a small sample.",
  "Now paired data, like the same students' scores before and after a revision course. So why not treat them as two separate samples? Because each pair belongs together, and comparing within each pair removes the differences between students. Work out the difference for every pair. Then do a one-sample t-test on those differences, with the null hypothesis that their mean is zero. The degrees of freedom are the number of pairs minus one.",
  "For two independent samples with the same population variance, we pool the information. Weight each sample variance by its degrees of freedom, n minus one. Add them, and divide by the total degrees of freedom, n one plus n two minus two. That pooled variance is the best estimate of the common variance.",
  "Then the test statistic is the difference in sample means, minus the difference under the null hypothesis, over s p times the square root of one over n x plus one over n y. It has n x plus n y minus two degrees of freedom. And the conditions matter: both populations normal, with equal variances, and the samples independent. For a confidence interval for the difference, use the same pieces: the difference, plus or minus t times that standard error."
 ],
 "examples": [
  {
   "q": "A sample of $9$ from a normal population has mean $52.4$ and $s = 3.6$. Find a $95\\%$ confidence interval for $\\mu$, given $t_8 = 2.306$.",
   "steps": [
    "\\dfrac{s}{\\sqrt n} = \\dfrac{3.6}{3} = 1.2",
    "52.4 \\pm 2.306 \\times 1.2 = 52.4 \\pm 2.77",
    "(49.63,\\ 55.17)"
   ],
   "a": "(49.63,\\ 55.17)"
  },
  {
   "q": "With the same sample, test $H_0: \\mu = 50$ against $H_1: \\mu > 50$ at $5\\%$, given that the upper $5\\%$ point of $t_8$ is $1.860$.",
   "steps": [
    "t = \\dfrac{52.4 - 50}{1.2} = 2",
    "2 > 1.860",
    "\\text{Reject } H_0: \\text{ evidence that the mean is more than } 50"
   ],
   "a": "\\text{reject } H_0"
  },
  {
   "q": "Find the pooled variance for samples with $n_1 = 6$, $s_1^2 = 10$ and $n_2 = 8$, $s_2^2 = 13$.",
   "steps": [
    "s_p^2 = \\dfrac{5 \\times 10 + 7 \\times 13}{6 + 8 - 2}",
    "= \\dfrac{141}{12} = 11.75"
   ],
   "a": "11.75"
  },
  {
   "q": "Eight students take a test before and after a course. The differences (after $-$ before) have $\\bar d = 1.5$ and $s_d = 1.8$. Test, at the $5\\%$ level, whether the course improves scores, given that the upper $5\\%$ point of $t_7$ is $1.895$.",
   "steps": [
    "H_0: \\mu_d = 0,\\quad H_1: \\mu_d > 0",
    "t = \\dfrac{1.5}{1.8/\\sqrt8} = \\dfrac{1.5}{0.6364} = 2.36",
    "2.36 > 1.895: \\text{ reject } H_0 \\text{; there is evidence that the course improves scores}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "Work with the differences: the null hypothesis is that their mean is zero, and the alternative is that it's positive.",
    "t is one point five, over one point eight over root eight, which is two point three six, with seven degrees of freedom.",
    "That's above one point eight nine five, so we reject the null hypothesis: there's evidence the course helps."
   ]
  },
  {
   "q": "Samples of $6$ and $8$ from normal populations with a common variance have means $24.0$ and $20.5$, and pooled variance $s_p^2 = 11.75$. Test $H_0: \\mu_1 = \\mu_2$ against $H_1: \\mu_1 > \\mu_2$ at the $5\\%$ level, given that the upper $5\\%$ point of $t_{12}$ is $1.782$.",
   "steps": [
    "s_p\\sqrt{\\tfrac16 + \\tfrac18} = 3.428 \\times 0.5401 = 1.851",
    "t = \\dfrac{24.0 - 20.5}{1.851} = 1.89",
    "1.89 > 1.782: \\text{ reject } H_0 \\text{; there is evidence that } \\mu_1 > \\mu_2"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "The standard error is the pooled standard deviation, three point four two eight, times the square root of a sixth plus an eighth. That's one point eight five one.",
    "So t is three point five over one point eight five one, which is one point eight nine, with six plus eight minus two, twelve degrees of freedom.",
    "That's above one point seven eight two, so we reject the null hypothesis: there's evidence that the first mean is bigger."
   ]
  }
 ]
});
