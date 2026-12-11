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
 "hook": "Means are not the only thing worth testing. This lecture tests and estimates variances, using the chi-squared distribution for one population and the F distribution to compare two.",
 "ideas": [
  "For a sample of n from a normal population, n minus one times S squared over sigma squared follows a chi-squared distribution with n minus one degrees of freedom. This is the test statistic for a variance.",
  "A confidence interval for sigma squared puts n minus one times s squared over the upper and the lower chi-squared critical values. It is not symmetric about s squared.",
  "To compare two variances, divide one sample variance by the other. Under the null hypothesis of equal variances, the ratio follows an F distribution. Put the larger variance on top, so you only need upper critical values."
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
  }
 ]
});
