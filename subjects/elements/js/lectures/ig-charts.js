/* Elements lecture: Charts, diagrams and scatter graphs (Cambridge IGCSE 0580, E9.4–E9.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-charts",
 "viz": [
  "pie",
  {
   "v": [
    12,
    8,
    5,
    5
   ],
   "l": [
    "Bus",
    "Car",
    "Walk",
    "Cycle"
   ]
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "v": [
     12,
     8,
     5,
     5
    ],
    "l": [
     "Bus",
     "Car",
     "Walk",
     "Cycle"
    ],
    "show": true
   }
  ],
  "2": [
   "table",
   {
    "h": [
     "stem",
     "leaves"
    ],
    "r": [
     [
      "2",
      "5 8"
     ],
     [
      "3",
      "1 4 4 8"
     ],
     [
      "4",
      "0 2 6"
     ],
     [
      "5",
      "3"
     ]
    ],
    "side": true
   }
  ],
  "3": [
   "scatter",
   {
    "r": 0.85,
    "line": true,
    "xl": "height",
    "yl": "shoe size"
   }
  ],
  "4": [
   "scatter",
   {
    "r": -0.75,
    "line": true,
    "mean": true
   }
  ]
 },
 "hook": "So today, we're going to draw and read the charts that show data at a glance. And by the end, you'll be able to build pie charts and stem-and-leaf diagrams, and use scatter graphs to spot whether two things are related. Here's a bit of history. In the eighteen fifties, the nurse Florence Nightingale used her own circular charts to show that more soldiers were dying of disease than of their wounds. Her charts helped persuade the British government to improve hygiene in its hospitals.",
 "ideas": [
  "Which chart should you use? A bar chart is the simplest: bars of equal width, with gaps between them, and the height showing the frequency. To compare two groups, a dual bar chart puts their bars side by side. A composite bar chart stacks the parts on top of each other in a single bar, so you can see the total too. And a pictogram uses symbols, so it always needs a key, like one figure for four people.",
  "In a pie chart, the whole circle, three hundred and sixty degrees, stands for the total. So each angle is that category's fraction of the total, times three hundred and sixty. Have a look at the pie chart on the board, for thirty students. Twelve come by bus, which is twelve thirtieths of three sixty, a hundred and forty four degrees. Going backwards, the frequency is the angle over three sixty, times the total.",
  "A stem-and-leaf diagram keeps every value while showing the shape of the data. The stem holds the tens, and the leaves hold the units, written in order. And here's the part people forget: it always needs a key, like three, line, one means thirty one. Because the data are already in order, the median and the quartiles are easy to count off.",
  "Scatter diagrams show whether two quantities are related. Plot each pair as a small cross. Positive correlation means both tend to increase together, and negative correlation means one goes up as the other goes down. If there's no pattern at all, that's zero correlation. But here's the catch: correlation alone never proves that one thing causes the other.",
  "A line of best fit is a single ruled line through the middle of the points, with roughly as many above it as below, all the way along. It doesn't have to pass through any of the points, or through the origin. Use it to estimate values inside the range of the data. Estimating far beyond the data is called extrapolation, and it's unreliable, because the pattern might not continue."
 ],
 "examples": [
  {
   "q": "Of $30$ students, $12$ come by bus, $8$ by car, $5$ walk and $5$ cycle. Find the pie chart angle for bus.",
   "steps": [
    "\\dfrac{12}{30} \\times 360^\\circ",
    "= 144^\\circ"
   ],
   "a": "144^\\circ"
  },
  {
   "q": "In a stem-and-leaf diagram, the stem $3$ has leaves $1, 4, 4, 8$, and the key says $3$ | $1$ means $31$. List the values.",
   "steps": [
    "\\text{Each leaf joins the stem}",
    "31,\\ 34,\\ 34,\\ 38"
   ],
   "a": "31,\\ 34,\\ 34,\\ 38"
  },
  {
   "q": "A scatter graph shows that taller people tend to have larger shoe sizes. Describe the correlation, and say whether height causes shoe size.",
   "steps": [
    "\\text{As height increases, shoe size tends to increase: positive correlation}",
    "\\text{Correlation alone does not show that one causes the other}"
   ],
   "a": "\\text{positive correlation}"
  },
  {
   "q": "A pie chart shows how $72$ people travel to work. The train sector has an angle of $110^\\circ$. How many people travel by train?",
   "steps": [
    "360^\\circ \\text{ stands for } 72 \\text{ people, so each person is } 5^\\circ",
    "110 \\div 5 = 22"
   ],
   "a": "22"
  },
  {
   "q": "A stem-and-leaf diagram shows $15$ values. Which value is the median?",
   "steps": [
    "\\text{The diagram already puts the values in order}",
    "\\text{median} = \\left(\\tfrac{15 + 1}{2}\\right)\\text{th} = 8\\text{th value}"
   ],
   "a": "\\text{the } 8\\text{th value}"
  },
  {
   "q": "A line of best fit passes through $(20, 35)$ and $(60, 75)$. Estimate $y$ when $x = 45$, and explain why an estimate at $x = 150$ would be unreliable.",
   "steps": [
    "\\text{gradient} = \\dfrac{75 - 35}{60 - 20} = 1, \\text{ so } y = x + 15",
    "x = 45: \\ y = 60",
    "x = 150 \\text{ is far outside the data, and extrapolation is unreliable}"
   ],
   "a": "60"
  },
  {
   "q": "In a pictogram, one symbol stands for $4$ people. A row shows $5\\frac12$ symbols. How many people does it stand for?",
   "steps": [
    "\\text{half a symbol} = 4 \\div 2 = 2 \\text{ people}",
    "5 \\times 4 + 2 = 22"
   ],
   "a": "22",
   "say": [
    "One symbol is four people, so half a symbol is two people.",
    "Five whole symbols are twenty people, plus two more, so twenty two."
   ]
  }
 ]
});
