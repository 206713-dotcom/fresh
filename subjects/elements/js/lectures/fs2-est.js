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
 "hook": "A single sample gives an estimate, but how good is it? This lecture covers unbiased estimators, standard errors and confidence intervals, which turn an estimate into a range that probably contains the truth.",
 "ideas": [
  "An estimator is unbiased if its expected value equals the parameter. The sample variance with n minus one on the bottom, S squared, is unbiased for sigma squared, which is why it is used.",
  "The standard error of the sample mean is sigma over root n: the standard deviation of the sample mean. Quadruple the sample size and you halve it.",
  "A ninety five percent confidence interval for mu is x bar plus or minus one point nine six standard errors. Use other z values for other confidence levels.",
  "The difference between two independent sample means is normal, with mean mu x minus mu y and variance sigma x squared over n x plus sigma y squared over n y. That gives intervals and tests for a difference."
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
  }
 ]
});
