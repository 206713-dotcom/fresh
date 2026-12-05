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
 "hook": "When the population standard deviation is unknown and the sample is small, the normal distribution is too optimistic. The t-distribution, with its heavier tails, gives honest confidence intervals and tests.",
 "ideas": [
  "With sigma unknown, replace it by the sample standard deviation s. For a normal population, x bar minus mu, over s over root n, follows a t-distribution with n minus one degrees of freedom.",
  "A confidence interval for the mean is x bar plus or minus the t critical value times s over root n. With few degrees of freedom the t value is bigger than the normal one, so the interval is wider.",
  "For paired data, such as before and after measurements on the same people, work with the differences and test whether their mean is zero.",
  "For two independent samples with a common variance, pool the variances: weight each sample variance by its degrees of freedom, n minus one, and divide by the total degrees of freedom."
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
  }
 ]
});
