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
 "hook": "So today, we're going to boil a whole data set down to two numbers: where the middle is, and how spread out it is. And by the end, you'll be able to find a mean and a standard deviation from just a few totals, and even undo a code someone's put on the data. Think about two classes that both average sixty percent on a test. In one, everybody scored between fifty-five and sixty-five. In the other, the scores run from ten to a hundred. Same average, completely different classes. That difference is what spread measures.",
 "ideas": [
  "Let's start with the mean. It's the total divided by how many there are, so the sum of x over n. With a frequency table, it's the sum of f times x over the sum of f. For grouped data, we estimate the median by interpolation: we assume the values are spread evenly through each class. That feels pretty reasonable, as long as the classes aren't too wide.",
  "So what about the other averages? The mode is simply the most common value, and for grouped data we talk about the modal class. The median is the middle value once the data are in order. With n values, it's the n plus one over two th value. So with nine values it's the fifth, and with ten it's halfway between the fifth and the sixth.",
  "Now the quartiles split the data into quarters. For grouped data, the lower quartile is the n over four th value and the upper quartile is the three n over four th. Percentiles work the same way: the tenth percentile is the n over ten th value. Each one is found by the same interpolation we used for the median.",
  "How spread out is it? The range, the largest minus the smallest, is quick, but one odd value ruins it. The interquartile range, the upper quartile minus the lower, covers the middle half of the data. And interpercentile ranges, like the ninetieth minus the tenth percentile, cut off the extremes in the same way.",
  "Here's the big one: the variance. It's the mean of the squares, minus the square of the mean. So the sum of x squared over n, take away x bar squared. Then the standard deviation, sigma, is the square root of the variance, and it's back in the same units as the data.",
  "Have a look at S x x. It's the sum of x squared, minus the sum of x, all squared, over n. And the variance is just S x x over n. That's handy when the question only gives you summary statistics, like the sum of x and the sum of x squared.",
  "So what does coding do? We swap each x for y equals x minus a, over b. Work out the mean and standard deviation of the nicer y values, then undo the code: x bar is a plus b times y bar, and sigma x is b times sigma y. But here's the surprising part. The a doesn't touch the standard deviation at all, because sliding every value along doesn't change how spread out they are.",
  "So which measures should you use? The mean and standard deviation use every single value, which is great, but an extreme value drags them around. For skewed data, or data with outliers, the median and interquartile range give a fairer picture. In the exam, say which you'd use and why, in context."
 ],
 "examples": [
  {
   "q": "For $10$ values, $\\sum x = 52$ and $\\sum x^2 = 300$. Find the mean and the standard deviation.",
   "steps": [
    "\\bar x = \\dfrac{52}{10} = 5.2",
    "\\sigma^2 = \\dfrac{300}{10} - 5.2^2 = 30 - 27.04 = 2.96",
    "\\sigma = \\sqrt{2.96} = 1.72"
   ],
   "a": "5.2,\\ 1.72",
   "say": [
    "The mean is the sum, fifty-two, divided by ten, so five point two.",
    "The variance is the mean of the squares, thirty, take away five point two squared, which leaves two point nine six.",
    "Square root that, and the standard deviation is about one point seven two."
   ]
  },
  {
   "q": "Data are coded using $y = \\dfrac{x - 50}{4}$. The coded data have mean $2.5$ and standard deviation $1.2$. Find the mean and standard deviation of $x$.",
   "steps": [
    "x = 50 + 4y",
    "\\bar x = 50 + 4(2.5) = 60",
    "\\sigma_x = 4 \\times 1.2 = 4.8"
   ],
   "a": "60,\\ 4.8",
   "say": [
    "Rearrange the code to get x on its own: x equals fifty plus four y.",
    "So the mean of x is fifty plus four times two point five, which is sixty.",
    "For the spread, only the four matters: four times one point two is four point eight."
   ]
  },
  {
   "q": "In a table of $40$ values, $14$ lie below $10$ and the class $10 \\le x < 20$ holds $12$ values. Estimate the median.",
   "steps": [
    "\\text{median at the 20th value}",
    "20 - 14 = 6 \\text{ values into a class of } 12",
    "\\text{median} \\approx 10 + \\tfrac{6}{12} \\times 10 = 15"
   ],
   "a": "15",
   "say": [
    "With forty values, the median is the twentieth.",
    "Fourteen are below ten, so we need six more out of the twelve in the next class.",
    "Six twelfths of the class width of ten is five, so the median is about fifteen."
   ]
  },
  {
   "q": "Find the median, the mode and the range of $2,\\ 5,\\ 5,\\ 6,\\ 9,\\ 11,\\ 14,\\ 15$.",
   "steps": [
    "n = 8,\\ \\tfrac{n+1}{2} = 4.5\\text{th value}",
    "\\text{median} = \\tfrac{6 + 9}{2} = 7.5",
    "\\text{mode} = 5,\\quad \\text{range} = 15 - 2 = 13"
   ],
   "a": "7.5,\\ 5,\\ 13",
   "say": [
    "There are eight values, so the median is the four and a halfth value: halfway between the fourth and the fifth.",
    "The fourth is six and the fifth is nine, so the median is seven point five.",
    "Five appears twice, so it's the mode, and the range is fifteen take away two, which is thirteen."
   ]
  },
  {
   "q": "Grouped data: $0 \\le x < 10$: $8$; $\\;10 \\le x < 20$: $20$; $\\;20 \\le x < 30$: $32$; $\\;30 \\le x < 40$: $20$. Estimate the interquartile range.",
   "steps": [
    "n = 80:\\ Q_1 \\text{ is the 20th value, } Q_3 \\text{ the 60th}",
    "Q_1 = 10 + \\tfrac{20 - 8}{20} \\times 10 = 16",
    "Q_3 = 20 + \\tfrac{60 - 28}{32} \\times 10 = 30",
    "\\text{IQR} = 30 - 16 = 14"
   ],
   "a": "14",
   "say": [
    "There are eighty values, so the lower quartile is the twentieth and the upper quartile is the sixtieth.",
    "Eight values are below ten, so we need twelve more of the twenty in the next class: twelve twentieths of ten is six, giving sixteen.",
    "Twenty-eight are below twenty, so we need thirty-two of the thirty-two in that class, which takes us right to thirty.",
    "So the interquartile range is thirty take away sixteen, which is fourteen."
   ]
  },
  {
   "q": "For the same data, estimate the $10$th to $90$th interpercentile range.",
   "steps": [
    "P_{10}: \\text{8th value} = 10",
    "P_{90}: \\text{72nd value} = 30 + \\tfrac{72 - 60}{20} \\times 10 = 36",
    "P_{90} - P_{10} = 36 - 10 = 26"
   ],
   "a": "26",
   "say": [
    "The tenth percentile is the eighth value, and exactly eight values are below ten, so it's ten.",
    "The ninetieth percentile is the seventy-second value: twelve of the twenty in the last class, so thirty plus six, which is thirty-six.",
    "So the ten to ninety interpercentile range is thirty-six take away ten, which is twenty-six."
   ]
  }
 ]
});
