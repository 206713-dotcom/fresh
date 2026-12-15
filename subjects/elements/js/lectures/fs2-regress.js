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
  "3": [
   "scatter",
   {
    "r": 0.05,
    "n": 20,
    "seed": 8,
    "xl": "x",
    "yl": "residual"
   }
  ],
  "4": [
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
 "hook": "So today, we're going to find the straight line that fits a set of data best. And by the end, you'll be able to work it out from summary statistics, use it to predict, and check whether a straight line was the right choice at all. A bit of history: in the 1880s, Francis Galton compared the heights of parents and their grown-up children. Very tall parents tended to have children a bit less tall, closer to the average. He called that regression towards the mean, and the name stuck to the line we'll draw today.",
 "ideas": [
  "So what does best fit actually mean? For each point, the residual is the vertical gap between the point and the line. Some are positive and some are negative, so we square them, and add them up. The least squares line is the one line that makes that total as small as possible. Use it to predict y from x. But only trust it within the range of the data, because outside it, the pattern might change.",
  "Here's the line itself. It's y equals a plus b x. The gradient b is S x y over S x x. And a is y bar minus b times x bar. Notice what that means: the line always passes through the point x bar, y bar. That's a lovely check on your answer.",
  "So where do the S's come from? S x y is the sum of x y, minus the sum of x times the sum of y, over n. It measures how x and y move together. S x x is the sum of x squared, minus the sum of x, squared, over n. Most exam questions give you the sums, so these two formulas do all the work.",
  "Now, is a straight line even the right model? Have a look at the residuals plotted here. If they're scattered randomly above and below zero, with no pattern, a linear model is reasonable. But if they curve, say positive at both ends and negative in the middle, a curve would fit better. That's the intuitive test the syllabus asks for.",
  "What if one residual is much bigger than all the others? That point is a possible outlier. So what do you do with it? Check it first: it might be a typing error or a faulty reading. If it's a mistake, remove it and recalculate the line. That's how you refine a model, one step at a time.",
  "Finally, one number for the total misfit. The residual sum of squares is S y y, minus S x y squared over S x x. It's exactly the total that the least squares line made as small as possible. A small value means the points sit close to the line. You don't need to derive the formula, but you do need to use it."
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
  },
  {
   "q": "For the same $8$ pairs, $\\sum x = 40$ and $\\sum x^2 = 242$. Find $S_{xx}$.",
   "steps": [
    "S_{xx} = \\sum x^2 - \\dfrac{\\left(\\sum x\\right)^2}{n}",
    "= 242 - \\dfrac{40^2}{8} = 242 - 200 = 42"
   ],
   "a": "42",
   "say": [
    "Use the sum of x squared, minus the sum of x, squared, over n.",
    "That's two hundred and forty two, minus sixteen hundred over eight, which is two hundred. So S x x is forty two, just as the question before used."
   ]
  },
  {
   "q": "The residuals for six points are $0.4$, $-0.3$, $0.1$, $3.2$, $-0.5$ and $0.2$. Comment.",
   "steps": [
    "\\text{Five residuals are small and scattered either side of } 0",
    "3.2 \\text{ is much larger: that point is a possible outlier}",
    "\\text{Check it; if it is an error, remove it and refit the line}"
   ],
   "a": "\\text{a possible outlier}",
   "say": [
    "Five of the residuals are small, and they sit on both sides of zero, so a straight line looks fine.",
    "But three point two is far bigger than the rest, so that point is a possible outlier.",
    "Check it, and if it's an error, take it out and work out the line again."
   ]
  }
 ]
});
