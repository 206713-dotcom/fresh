/* Elements lecture: Linear regression (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-regress",
 "viz": [
  "scatter",
  {
   "r": 0.9,
   "line": true,
   "mean": true,
   "xl": "x",
   "yl": "y",
   "seed": 13
  }
 ],
 "iv": {
  "2": [
   "scatter",
   {
    "r": 0.05,
    "n": 20,
    "seed": 8,
    "xl": "x",
    "yl": "residual"
   }
  ]
 },
 "hook": "The least squares regression line is the straight line that fits the data best, in a precise sense. This lecture calculates it from summary statistics and uses residuals to judge whether a straight line was the right model.",
 "ideas": [
  "The regression line of y on x is y equals a plus b x, where b is S x y over S x x, and a is y bar minus b times x bar.",
  "S x y is the sum of x y minus the product of the sum of x and the sum of y, over n. It measures how x and y vary together.",
  "A residual is the observed y minus the y predicted by the line. Plot the residuals: a random scatter supports the linear model, but a pattern means a curve would fit better.",
  "The residual sum of squares measures the total misfit. It equals S y y minus S x y squared over S x x, and the least squares line makes it as small as possible."
 ],
 "examples": [
  {
   "q": "For $8$ pairs, $\\sum x = 40$, $\\sum y = 96$, $S_{xx} = 42$ and $S_{xy} = 63$. Find the regression line of $y$ on $x$.",
   "steps": [
    "b = \\dfrac{63}{42} = 1.5",
    "\\bar x = 5,\\quad \\bar y = 12",
    "a = 12 - 1.5 \\times 5 = 4.5: \\ y = 4.5 + 1.5x"
   ],
   "a": "y = 4.5 + 1.5x"
  },
  {
   "q": "The point $(6, 14)$ is one of the data pairs. Find its residual.",
   "steps": [
    "\\text{predicted } y = 4.5 + 1.5 \\times 6 = 13.5",
    "\\text{residual} = 14 - 13.5 = 0.5"
   ],
   "a": "0.5"
  },
  {
   "q": "For the same data, $S_{yy} = 100$. Find the residual sum of squares.",
   "steps": [
    "\\text{RSS} = S_{yy} - \\dfrac{S_{xy}^2}{S_{xx}}",
    "= 100 - \\dfrac{63^2}{42} = 100 - 94.5 = 5.5"
   ],
   "a": "5.5"
  }
 ]
});
