/* Elements lecture: Representations of data (Pearson Edexcel 9MA0, Statistics Year 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-repr",
 "viz": [
  "box",
  {
   "v": [
    12,
    20,
    26,
    33,
    45
   ],
   "ax": [
    10,
    60,
    5
   ],
   "out": [
    58
   ]
  }
 ],
 "iv": {
  "3": [
   "hist",
   {
    "h": [
     [
      0,
      10,
      0.8
     ],
     [
      10,
      15,
      2.4
     ],
     [
      15,
      20,
      3
     ],
     [
      20,
      30,
      1.2
     ],
     [
      30,
      50,
      0.3
     ]
    ],
    "ax": [
     0,
     50,
     10
    ]
   }
  ]
 },
 "hook": "So today, we're going to turn a list of numbers into a picture you can read at a glance. And by the end, you'll be able to read box plots, cumulative frequency graphs and histograms, spot an outlier, and compare two data sets like an examiner wants. Have a look at the box plot on the board. Five numbers, and one lonely point way out on the right. Is that point a mistake, or is it real? That's the first question we'll answer.",
 "ideas": [
  "So what counts as an outlier? A common rule is anything more than one and a half times the interquartile range below the lower quartile, or above the upper quartile. But here's the thing: the exam will always tell you which rule to use. So read the question, and use its rule.",
  "Have a look at the box plot. It shows the minimum, the lower quartile, the median, the upper quartile and the maximum. The whiskers stop at the smallest and largest values that aren't outliers, and any outliers get their own cross. So one picture shows you the middle, the spread and the oddities all at once.",
  "What about a cumulative frequency diagram? You plot the running total at the upper boundary of each class, and join the points with a smooth curve. To find the median, go across from n over two and read down. The quartiles come from n over four and three n over four, and any percentile works the same way.",
  "Now the histogram, and this is where people slip. The area of each bar is proportional to the frequency, not the height. So the height is the frequency density, which is the frequency divided by the class width. That way, a wide class doesn't look bigger just because it's wide.",
  "A frequency polygon is even simpler. Join the midpoints of the tops of the histogram's bars with straight lines. It's really useful for putting two distributions on the same axes, where two sets of bars would just get in each other's way. So if a question asks you to compare two shapes, think frequency polygon.",
  "Real data are messy, so we clean them first. That means removing errors, like a height of seventeen metres, and deciding what to do with missing values. And outliers need a decision too. Another rule you might be given is more than three standard deviations from the mean. But if an outlier is genuine, keep it.",
  "Comparing two data sets? Always give one measure of location, like the median, and one measure of spread, like the interquartile range. Then say what they mean in context. Not just the median is higher, but the girls scored higher on average, and their scores were more consistent.",
  "So which diagram should you use? Box plots are great for comparing groups side by side. Histograms suit continuous grouped data, and cumulative frequency is best for medians and quartiles. And be ready to criticise a diagram that misleads, like unequal class widths drawn with frequency on the vertical axis."
 ],
 "examples": [
  {
   "q": "A data set has $Q_1 = 20$, median $26$ and $Q_3 = 33$. Is the value $55$ an outlier, using the $1.5 \\times$ IQR rule?",
   "steps": [
    "\\text{IQR} = 33 - 20 = 13",
    "\\text{upper limit} = 33 + 1.5 \\times 13 = 52.5",
    "55 > 52.5 \\text{, so } 55 \\text{ is an outlier}"
   ],
   "a": "\\text{yes}",
   "say": [
    "The interquartile range is thirty-three take away twenty, which is thirteen.",
    "One and a half times thirteen is nineteen point five, so the upper limit is thirty-three plus nineteen point five, which is fifty-two point five.",
    "Fifty-five is above fifty-two point five, so yes, it's an outlier."
   ]
  },
  {
   "q": "In a histogram, the class $20 \\le x < 25$ has frequency $15$ and is drawn $3$ cm tall. How tall is the bar for $25 \\le x < 35$, frequency $12$?",
   "steps": [
    "\\text{f.d.} = \\tfrac{15}{5} = 3 \\text{ is drawn } 3 \\text{ cm tall: } 1 \\text{ cm per unit}",
    "\\text{f.d.} = \\tfrac{12}{10} = 1.2",
    "\\text{height} = 1.2 \\text{ cm}"
   ],
   "a": "1.2\\text{ cm}",
   "say": [
    "Fifteen in a class of width five gives a frequency density of three, and that bar is three centimetres tall, so one centimetre stands for a density of one.",
    "The next class has width ten, so its density is twelve over ten, which is one point two.",
    "So that bar is one point two centimetres tall."
   ]
  },
  {
   "q": "Boys: median $54$, IQR $12$. Girls: median $61$, IQR $8$. Compare their scores.",
   "steps": [
    "\\text{The median for the girls is higher, so they scored better on average}",
    "\\text{Their IQR is smaller, so their scores were more consistent}"
   ],
   "a": "\\text{girls higher and more consistent}",
   "say": [
    "Location first: the girls' median, sixty-one, is higher than the boys' fifty-four, so in context, the girls scored better on average.",
    "Spread next: their interquartile range, eight, is smaller than twelve, so their scores were more consistent."
   ]
  },
  {
   "q": "A cumulative frequency graph shows $120$ values. At which cumulative frequencies do you read the lower quartile, the median, the upper quartile and the $90$th percentile?",
   "steps": [
    "Q_1: \\tfrac{120}{4} = 30",
    "Q_2: \\tfrac{120}{2} = 60,\\quad Q_3: \\tfrac{3 \\times 120}{4} = 90",
    "P_{90}: 0.9 \\times 120 = 108"
   ],
   "a": "30,\\ 60,\\ 90,\\ 108",
   "say": [
    "The lower quartile is a quarter of the way up: a hundred and twenty over four is thirty.",
    "The median is halfway, at sixty, and the upper quartile is three quarters of the way, at ninety.",
    "And the ninetieth percentile is nought point nine times a hundred and twenty, which is a hundred and eight."
   ]
  },
  {
   "q": "A data set has mean $52$ and standard deviation $6$. An outlier is a value more than $3$ standard deviations from the mean. Is $72$ an outlier? Is $35$?",
   "steps": [
    "52 + 3 \\times 6 = 70,\\quad 52 - 3 \\times 6 = 34",
    "72 > 70 \\Rightarrow \\text{outlier}",
    "34 < 35 < 70 \\Rightarrow \\text{not an outlier}"
   ],
   "a": "72 \\text{ is; } 35 \\text{ is not}",
   "say": [
    "Three standard deviations is eighteen, so the limits are thirty-four and seventy.",
    "Seventy-two is above seventy, so it's an outlier.",
    "Thirty-five is just inside the lower limit of thirty-four, so it isn't."
   ]
  }
 ]
});
