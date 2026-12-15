/* Elements lecture: Further hypothesis tests (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-hyp",
 "viz": [
  "plot",
  {
   "f": [
    "0.133*x^1.5*e^(-x/2)"
   ],
   "x": [
    0,
    16
   ],
   "y": [
    0,
    0.18
   ],
   "sx": 2,
   "sy": 0.05,
   "shade": [
    0,
    11.07,
    16
   ],
   "vl": [
    11.07
   ],
   "pts": [
    [
     11.07,
     0.012,
     "11.07"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to test spread, not just averages. Imagine a factory filling bottles. Getting the mean right isn't enough: if the amounts vary too much, some bottles overflow and some are half empty. And by the end, you'll be able to test a claim about a variance, give a confidence interval for it, and test whether two populations are equally spread out. We'll use two new distributions: chi-squared for one sample, and F for two.",
 "ideas": [
  "So what's the key fact? Take a sample of n from a normal population. Then n minus one, times S squared, over sigma squared, follows a chi-squared distribution with n minus one degrees of freedom. Have a look at the curve: it's skewed to the right, and never negative, because variances can't be negative. This only works if the population is normal, so say so.",
  "To test a claim that sigma squared equals some value, put that value into the formula: n minus one, times s squared, over the claimed variance. Then compare with the chi-squared critical values for n minus one degrees of freedom. If you're testing for an increase, use the upper tail. For a decrease, the lower tail. And for a two-tailed test, split the significance level, half in each tail.",
  "Now the confidence interval for sigma squared. Divide n minus one, times s squared, by the upper chi-squared value, and then by the lower one. Here's the surprising part. Dividing by the bigger number gives the lower limit, so the order flips. And because the chi-squared curve is lopsided, the interval isn't symmetric about s squared. That's fine, and it's expected.",
  "To compare two variances, divide one sample variance by the other. If the population variances are equal, that ratio follows an F distribution. The degrees of freedom are n one minus one on top, and n two minus one underneath, in that order. Put the larger sample variance on top, so the ratio is bigger than one. And remember the conditions: independent samples, from normal populations.",
  "So which critical value do you use? Because the larger variance is on top, you only ever need upper critical values. For a one-tailed test, use the full significance level. But for a two-tailed test, the significance level is split, so use half of it. A ten percent two-tailed test uses the upper five percent point. That's the step most people miss."
 ],
 "examples": [
  {
   "q": "A sample of $10$ from a normal population has $s^2 = 6.4$. Test $H_0: \\sigma^2 = 4$ against $H_1: \\sigma^2 > 4$ at $5\\%$, given that the upper $5\\%$ point of $\\chi^2_9$ is $16.919$.",
   "steps": [
    "\\dfrac{(n - 1)s^2}{\\sigma^2} = \\dfrac{9 \\times 6.4}{4} = 14.4",
    "14.4 < 16.919",
    "\\text{Do not reject } H_0: \\text{ no evidence that the variance has increased}"
   ],
   "a": "\\text{not significant}"
  },
  {
   "q": "Find a $95\\%$ confidence interval for $\\sigma^2$, with $n = 10$ and $s^2 = 6.4$, given the $\\chi^2_9$ points $2.700$ and $19.023$.",
   "steps": [
    "(n - 1)s^2 = 57.6",
    "\\left(\\dfrac{57.6}{19.023},\\ \\dfrac{57.6}{2.700}\\right) = (3.03,\\ 21.3)"
   ],
   "a": "(3.03,\\ 21.3)"
  },
  {
   "q": "Samples of $8$ and $11$ have $s_1^2 = 12.5$ and $s_2^2 = 5$. Find the $F$ statistic and its degrees of freedom.",
   "steps": [
    "F = \\dfrac{12.5}{5} = 2.5",
    "\\nu_1 = 7,\\quad \\nu_2 = 10"
   ],
   "a": "F = 2.5,\\ F_{7,10}"
  },
  {
   "q": "Samples of $8$ and $11$ from normal populations have $s_1^2 = 12.5$ and $s_2^2 = 5$. Test, at the $10\\%$ level, whether the population variances differ, given that the upper $5\\%$ point of $F_{7,10}$ is $3.14$.",
   "steps": [
    "H_0: \\sigma_1^2 = \\sigma_2^2,\\quad H_1: \\sigma_1^2 \\ne \\sigma_2^2",
    "F = \\dfrac{12.5}{5} = 2.5 \\text{, with } F_{7,10}",
    "\\text{Two-tailed at } 10\\% \\text{: compare with the upper } 5\\% \\text{ point, } 3.14",
    "2.5 < 3.14: \\text{ do not reject } H_0 \\text{; no evidence that the variances differ}"
   ],
   "a": "\\text{do not reject } H_0",
   "say": [
    "The null hypothesis is equal variances, and the alternative is that they differ, so it's two-tailed.",
    "Put the larger variance on top: twelve point five over five is two point five, with seven and ten degrees of freedom.",
    "Ten percent two-tailed means five percent in the upper tail, so the critical value is three point one four.",
    "Two point five is below that, so there's no evidence that the variances differ."
   ]
  }
 ]
});
