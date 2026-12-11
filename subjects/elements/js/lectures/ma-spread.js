/* Elements lecture: Measures of location and spread (Pearson Edexcel 9MA0, Statistics Year 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-spread",
 "viz": [
  "normal",
  {
   "m": 0,
   "s": 1,
   "a": -1,
   "b": 1,
   "ml": "x̄",
   "sl": "σ"
  }
 ],
 "hook": "An average on its own hides how spread out the data are. This lecture calculates means and standard deviations from summary statistics, estimates medians from grouped data, and uses coding to make the numbers easier.",
 "ideas": [
  "The mean is the sum of the values over how many there are, or sum of f x over sum of f from a table. For grouped data, estimate the median by interpolation: assume the values in its class are spread evenly.",
  "The variance is the mean of the squares minus the square of the mean. The standard deviation is its square root, measured in the same units as the data.",
  "S x x is shorthand for the sum of x squared minus the square of the sum of x over n. Divide it by n and you have the variance again.",
  "Coding makes numbers smaller. If y equals x minus a, over b, then the mean of x is a plus b times the mean of y, and the standard deviation of x is b times that of y. Adding a never changes the spread."
 ],
 "examples": [
  {
   "q": "For $10$ values, $\\sum x = 52$ and $\\sum x^2 = 300$. Find the mean and the standard deviation.",
   "steps": [
    "\\bar x = \\dfrac{52}{10} = 5.2",
    "\\sigma^2 = \\dfrac{300}{10} - 5.2^2 = 30 - 27.04 = 2.96",
    "\\sigma = \\sqrt{2.96} = 1.72"
   ],
   "a": "5.2,\\ 1.72"
  },
  {
   "q": "Data are coded using $y = \\dfrac{x - 50}{4}$. The coded data have mean $2.5$ and standard deviation $1.2$. Find the mean and standard deviation of $x$.",
   "steps": [
    "x = 50 + 4y",
    "\\bar x = 50 + 4(2.5) = 60",
    "\\sigma_x = 4 \\times 1.2 = 4.8"
   ],
   "a": "60,\\ 4.8"
  },
  {
   "q": "In a table of $40$ values, $14$ lie below $10$ and the class $10 \\le x < 20$ holds $12$ values. Estimate the median.",
   "steps": [
    "\\text{median at the 20th value}",
    "20 - 14 = 6 \\text{ values into a class of } 12",
    "\\text{median} \\approx 10 + \\tfrac{6}{12} \\times 10 = 15"
   ],
   "a": "15"
  }
 ]
});
