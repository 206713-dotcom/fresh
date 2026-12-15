/* Elements lecture: Cumulative frequency (Cambridge IGCSE 0580, E9.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-cumfreq",
 "viz": [
  "plot",
  {
   "x": [
    0,
    55
   ],
   "y": [
    0,
    40
   ],
   "sx": 10,
   "sy": 5,
   "xl": "x",
   "yl": "cf",
   "pts": [
    [
     0,
     0
    ],
    [
     10,
     4
    ],
    [
     20,
     13
    ],
    [
     30,
     25
    ],
    [
     40,
     32
    ],
    [
     50,
     35
    ]
   ],
   "spline": true,
   "hl": [
    17.5
   ]
  }
 ],
 "hook": "So today, we're going to draw cumulative frequency graphs, which add the data up as they go. And by the end, you'll be able to read the median, the quartiles and any percentile straight off a curve. Here's where you might have met percentiles before. When a baby is weighed, a doctor might say it's on the seventy fifth percentile. That means it's heavier than about three quarters of babies of the same age.",
 "ideas": [
  "What does cumulative mean? It means adding up as you go. Start with the frequency of the first class, then add the next frequency, and the next, keeping a running total. Each cumulative frequency counts all the values up to the top of that class. And the last one must equal the total number of values, which is a handy check.",
  "Now plot each cumulative frequency at the upper boundary of its class. Why the upper boundary? Because only by the end of the class has all of it been counted. Mark each point with a small cross, and join them with a smooth curve, not straight lines. Have a look at the S shape on the board: it's steepest where the data are most crowded.",
  "Here's what makes the graph so useful. For n values, read across from n over two for the median, then down to the horizontal axis. The lower quartile is at n over four, and the upper quartile at three n over four. With eighty values, that's the fortieth, the twentieth and the sixtieth. Then the interquartile range is the upper quartile minus the lower.",
  "Percentiles work in exactly the same way. The ninetieth percentile is the value ninety percent of the way through the data, so read across from nine tenths of n. With sixty values, that's at fifty four. The tenth percentile would be at six. And the quartiles are just the twenty fifth and seventy fifth percentiles.",
  "Now here's the trap. How many values are more than forty? The graph gives cumulative frequencies, which count the values below a number, not above it. So read the cumulative frequency at forty, and subtract it from the total. If fifty two values are below forty out of eighty, then twenty eight are above it."
 ],
 "examples": [
  {
   "q": "A cumulative frequency graph shows $80$ values. Where do you read the median and the quartiles?",
   "steps": [
    "\\text{median at } \\tfrac{80}{2} = 40",
    "Q_1 \\text{ at } 20,\\quad Q_3 \\text{ at } 60",
    "\\text{Read across to the curve, then down to the value axis}"
   ],
   "a": "40\\text{th},\\ 20\\text{th and } 60\\text{th values}"
  },
  {
   "q": "From a graph of $80$ values, the cumulative frequency at $40$ is $52$. How many values are more than $40$?",
   "steps": [
    "\\text{values up to } 40 = 52",
    "80 - 52 = 28"
   ],
   "a": "28"
  },
  {
   "q": "For $40$ runners: up to $20$ min $6$, up to $25$ min $17$, up to $30$ min $31$, up to $35$ min $40$. Which points do you plot?",
   "steps": [
    "(20, 6),\\ (25, 17),\\ (30, 31),\\ (35, 40)",
    "\\text{Each cumulative frequency goes at the upper end of its class}"
   ],
   "a": "(20, 6),\\ (25, 17),\\ (30, 31),\\ (35, 40)"
  },
  {
   "q": "A cumulative frequency graph shows $60$ values. At which cumulative frequencies do you read the median and the 90th percentile?",
   "steps": [
    "\\text{median at } \\tfrac{60}{2} = 30",
    "\\text{90th percentile at } 0.9 \\times 60 = 54"
   ],
   "a": "30 \\text{ and } 54"
  },
  {
   "q": "A graph of $120$ exam marks gives $Q_1 = 34$ and $Q_3 = 61$. Find the interquartile range and say what it measures.",
   "steps": [
    "\\text{IQR} = 61 - 34 = 27",
    "\\text{The middle half of the marks are spread over } 27 \\text{ marks}"
   ],
   "a": "27"
  },
  {
   "q": "The masses of $100$ apples give $Q_1 = 142$ g, a median of $155$ g and $Q_3 = 163$ g. Find the interquartile range, and how many apples weigh more than $163$ g.",
   "steps": [
    "\\text{IQR} = 163 - 142 = 21 \\text{ g}",
    "Q_3 \\text{ is the } 75\\text{th value, so about } 100 - 75 = 25 \\text{ apples are heavier}"
   ],
   "a": "21\\text{ g},\\ 25"
  },
  {
   "q": "The times of $50$ swimmers are grouped as $40 < t \\le 50$: $6$, $50 < t \\le 60$: $14$, $60 < t \\le 70$: $20$ and $70 < t \\le 80$: $10$. Find the cumulative frequencies and the points to plot.",
   "steps": [
    "6,\\quad 6 + 14 = 20,\\quad 20 + 20 = 40,\\quad 40 + 10 = 50",
    "\\text{Plot at the upper boundaries: } (50, 6),\\ (60, 20),\\ (70, 40),\\ (80, 50)"
   ],
   "a": "6,\\ 20,\\ 40,\\ 50"
  },
  {
   "q": "On a cumulative frequency graph of $200$ test marks, the cumulative frequency at $30$ marks is $36$. What percentage of the students scored more than $30$?",
   "steps": [
    "200 - 36 = 164",
    "\\dfrac{164}{200} \\times 100 = 82\\%"
   ],
   "a": "82\\%"
  },
  {
   "q": "The swimmers’ curve passes through $(65, 31)$. Estimate how many swimmers took more than $65$ seconds.",
   "steps": [
    "\\text{Read the cumulative frequency at } 65: \\ 31",
    "50 - 31 = 19"
   ],
   "a": "19"
  }
 ]
});
