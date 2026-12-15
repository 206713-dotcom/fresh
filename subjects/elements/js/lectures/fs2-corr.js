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
  "2": [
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
 "hook": "So today, we're going to measure how strongly two things are linked. Do taller people have bigger hands? Do two judges at a talent show agree? And by the end, you'll be able to calculate two different correlation coefficients, choose the right one, and test whether a correlation is real. A bit of history: Charles Spearman, a psychologist, published his rank coefficient in 1904, because his data were rankings, not measurements. So we'll meet both kinds.",
 "ideas": [
  "So how do we measure a straight-line link? The product moment correlation coefficient, r, is S x y over the square root of S x x times S y y. It's always between minus one and one. One means a perfect line going up, minus one a perfect line going down, and zero means no straight-line link at all. Have a look at the scatter: the tighter the points hug a line, the closer r gets to one.",
  "Here's something useful. Coding doesn't change r. If you replace x by x minus a, over b, you're just sliding and stretching the axes, and the shape of the scatter stays the same. So r for the coded data is the same as r for the original data. That feels pretty reasonable. Just watch for a negative multiplier: that flips the sign of r.",
  "Now Spearman's coefficient. Rank each variable separately, from one to n. For each pair, find d, the difference between the two ranks. Then r s is one, minus six times the sum of d squared, over n times n squared minus one. Have a look at the table: rank, subtract, square, add.",
  "But what if two values are equal? Here's the rule. Tied values share the mean of the ranks they would have taken. So if two values tie for second and third place, they both get two and a half. When there are ties, the d squared formula is only approximate. So put the ranks into your calculator and find their product moment coefficient instead.",
  "So which one should you use? The product moment coefficient measures a straight-line link, and its test needs the data to come from a bivariate normal population. Spearman's works with ranks, so use it when you only have rankings, or when the link is curved but always goes up, or always goes down. In an exam, give the reason in context.",
  "Finally, the test. The null hypothesis is that the population correlation, rho, is zero. The alternative says rho is positive, negative, or just not zero. Then compare your coefficient with the critical value for your sample size and significance level, from the right table. And here's the surprising part: the product moment critical values only work if the population is bivariate normal. You don't need to check that formally, but you do need to know it."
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
  },
  {
   "q": "Data are coded with $u = \\dfrac{x - 100}{5}$ and $v = 2y + 3$. The PMCC between $u$ and $v$ is $0.83$. Find the PMCC between $x$ and $y$.",
   "steps": [
    "\\text{Linear coding with positive multipliers does not change } r",
    "r_{xy} = r_{uv} = 0.83"
   ],
   "a": "0.83",
   "say": [
    "Both codings just slide and stretch the axes by positive amounts, so the shape of the scatter doesn't change.",
    "So the correlation is still nought point eight three."
   ]
  },
  {
   "q": "Rank the values $12, 15, 15, 18, 20$ in ascending order.",
   "steps": [
    "15 \\text{ and } 15 \\text{ would take ranks } 2 \\text{ and } 3",
    "\\text{Each takes the mean, } \\tfrac{2 + 3}{2} = 2.5",
    "\\text{ranks: } 1,\\ 2.5,\\ 2.5,\\ 4,\\ 5"
   ],
   "a": "1,\\ 2.5,\\ 2.5,\\ 4,\\ 5",
   "say": [
    "The two fifteens would take ranks two and three.",
    "So they share the mean of those, two and a half.",
    "That gives ranks one, two and a half, two and a half, four and five. Notice the next rank is still four."
   ]
  },
  {
   "q": "For $10$ pairs of bivariate normal data, $r = 0.62$. Test $H_0: \\rho = 0$ against $H_1: \\rho > 0$ at the $5\\%$ level, given the critical value $0.5494$.",
   "steps": [
    "0.62 > 0.5494",
    "\\text{Reject } H_0: \\text{ there is evidence of positive correlation}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "Nought point six two is bigger than the critical value, nought point five four nine four.",
    "So we reject the null hypothesis: there's evidence of positive correlation in the population."
   ]
  }
 ]
});
