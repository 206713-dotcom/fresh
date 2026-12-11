/* Elements lecture: Correlation (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-corr",
 "viz": [
  "scatter",
  {
   "r": 0.75,
   "line": true,
   "seed": 17
  }
 ],
 "iv": {
  "1": [
   "table",
   {
    "h": [
     "x rank",
     "y rank",
     "d",
     "d²"
    ],
    "r": [
     [
      "1",
      "2",
      "−1",
      "1"
     ],
     [
      "2",
      "1",
      "1",
      "1"
     ],
     [
      "3",
      "4",
      "−1",
      "1"
     ],
     [
      "4",
      "3",
      "1",
      "1"
     ],
     [
      "5",
      "5",
      "0",
      "0"
     ]
    ]
   }
  ]
 },
 "hook": "Two coefficients measure correlation. The product moment correlation coefficient measures how well the points fit a straight line; Spearman’s rank coefficient measures whether one variable tends to rise as the other does, in any shape.",
 "ideas": [
  "The product moment correlation coefficient r is S x y divided by the square root of S x x times S y y. It is always between minus one and one.",
  "For Spearman’s coefficient, rank each variable separately, find the difference d between the ranks of each pair, and use one minus six times the sum of d squared, over n times n squared minus one.",
  "Use the product moment coefficient when the data are bivariate normal. Use Spearman’s when you only have ranks, or the relationship is curved but always increasing or always decreasing.",
  "To test either coefficient, compare it with the critical value from the correct table for the sample size and the significance level, and state the conclusion in context."
 ],
 "examples": [
  {
   "q": "$S_{xx} = 40$, $S_{yy} = 90$ and $S_{xy} = 48$. Find the product moment correlation coefficient.",
   "steps": [
    "r = \\dfrac{48}{\\sqrt{40 \\times 90}}",
    "= \\dfrac{48}{60} = 0.8"
   ],
   "a": "0.8"
  },
  {
   "q": "Two judges rank $6$ entries, and $\\sum d^2 = 8$. Find Spearman's rank correlation coefficient.",
   "steps": [
    "r_s = 1 - \\dfrac{6 \\times 8}{6(36 - 1)}",
    "= 1 - \\dfrac{48}{210} = 0.771"
   ],
   "a": "0.771"
  },
  {
   "q": "Spearman's coefficient is $0.771$ for $n = 6$, and the one-tailed $5\\%$ critical value is $0.8286$. Conclude.",
   "steps": [
    "0.771 < 0.8286",
    "\\text{Do not reject } H_0: \\text{ no evidence of agreement between the judges}"
   ],
   "a": "\\text{not significant}"
  }
 ]
});
