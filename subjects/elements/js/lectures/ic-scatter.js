/* Elements lecture: Scatter diagrams (Cambridge IGCSE 0580 Core, C9.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-scatter",
 "viz": [
  "scatter",
  {
   "r": 0.85,
   "line": true,
   "xl": "hours revising",
   "yl": "test mark"
  }
 ],
 "iv": {
  "0": [
   "scatter",
   {
    "r": 0.85,
    "xl": "height",
    "yl": "shoe size"
   }
  ],
  "1": [
   "scatter",
   {
    "r": -0.8,
    "xl": "temperature",
    "yl": "coats sold",
    "seed": 7
   }
  ],
  "2": [
   "scatter",
   {
    "r": 0.85,
    "line": true,
    "xl": "hours revising",
    "yl": "test mark"
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "4x-20"
    ],
    "x": [
     10,
     30
    ],
    "y": [
     0,
     120
    ],
    "sx": 5,
    "sy": 20,
    "xl": "temperature",
    "yl": "ice creams",
    "pts": [
     [
      25,
      80,
      "estimate 80"
     ]
    ]
   }
  ],
  "4": [
   "scatter",
   {
    "r": 0,
    "xl": "house number",
    "yl": "mass",
    "seed": 5
   }
  ]
 },
 "hook": "So today, we're going to look for links between two sets of data using scatter diagrams. And by the end, you'll be able to plot one, describe the correlation and use a line of best fit to make an estimate. In the 1880s, the scientist Francis Galton plotted the heights of parents against the heights of their grown up children. Tall parents tended to have tall children. That idea of tended to is exactly what a scatter diagram shows.",
 "ideas": [
  "So how do you draw a scatter diagram? Each pair of values becomes one point, with one value across and the other up. Have a look at the diagram. Mark each point with a small, neat cross, exactly at its coordinates. Don't join them up. It's the pattern of the whole cloud of points that matters.",
  "What does correlation mean? Positive correlation means that as one value goes up, the other tends to go up too, like hours revising and test scores. Negative correlation means that as one goes up, the other tends to go down, like temperature and coats sold. And zero correlation means there's no pattern at all. Have a look at the points. The closer they hug a straight line, the stronger the correlation.",
  "So how do you draw a line of best fit? By eye, with a ruler, as one straight line. It should run across the whole set of data, following the trend. Have a look at the line. Roughly as many points should sit on each side of it, all the way along. It doesn't have to go through any of the points, and it doesn't have to go through the origin.",
  "How do you use the line to estimate? Go from the value you know on one axis to the line, then across or down to the other axis. Have a look at the graph. An estimate inside the range of your data is reliable. But here's the surprising part: outside the range, it can be nonsense, like a negative number of ice creams. So only trust estimates within the data.",
  "And does correlation prove that one thing causes the other? No. Ice cream sales and sunburn are positively correlated, but ice cream doesn't cause sunburn; hot sunny weather causes both. Have a look at the points again. Correlation tells you there's a pattern, but it doesn't tell you why. In an exam, describe the correlation, then explain it carefully in context."
 ],
 "examples": [
  {
   "q": "What type of correlation would you expect between the outside temperature and the number of coats sold?",
   "steps": [
    "\\text{as the temperature goes up, fewer coats are sold}",
    "\\text{one increases while the other decreases}"
   ],
   "a": "\\text{negative correlation}",
   "say": [
    "As the temperature goes up, fewer coats are sold.",
    "One goes up while the other goes down, so that's negative correlation."
   ]
  },
  {
   "q": "The line of best fit for some data, with $x$ from $5$ to $25$, is $y = 2x + 30$. Estimate $y$ when $x = 12$.",
   "steps": [
    "y = 2 \\times 12 + 30",
    "= 54"
   ],
   "a": "54",
   "say": [
    "Twelve is inside the data, from five to twenty five, so put x equals twelve into the line: two times twelve plus thirty.",
    "That gives fifty four."
   ]
  },
  {
   "q": "The line of best fit for temperature, $x$ $^\\circ$C, and ice creams sold, $y$, is $y = 4x - 20$. Estimate the temperature on a day when $60$ ice creams are sold.",
   "steps": [
    "4x - 20 = 60",
    "4x = 80",
    "x = 20"
   ],
   "a": "20\\ ^\\circ\\text{C}",
   "say": [
    "Put y equals sixty into the line: four x minus twenty equals sixty.",
    "Add twenty to both sides: four x equals eighty.",
    "Divide by four: twenty degrees."
   ]
  },
  {
   "q": "Points on a scatter diagram are $(2, 77)$, $(3, 68)$, $(4, 66)$, $(5, 58)$, $(6, 30)$, $(7, 52)$ and $(8, 43)$. Which point does not follow the trend?",
   "steps": [
    "\\text{the values of } y \\text{ fall by about 5 each time } x \\text{ goes up by 1}",
    "(6, 30) \\text{ is far below this trend}"
   ],
   "a": "(6, 30)",
   "say": [
    "The y values fall by about five each time x goes up by one.",
    "But six, thirty sits far below that trend, so that's the point that doesn't fit."
   ]
  },
  {
   "q": "The same line, $y = 4x - 20$, was drawn for temperatures from $10$ to $30$ $^\\circ$C. Why should it not be used for $0$ $^\\circ$C?",
   "steps": [
    "0 \\text{ is outside the range of the data}",
    "\\text{it would even give } 4 \\times 0 - 20 = -20 \\text{ ice creams}"
   ],
   "a": "\\text{extrapolation is unreliable}",
   "say": [
    "Nought degrees is outside the range of the data, which went from ten to thirty.",
    "In fact, the line would give four times nought minus twenty: minus twenty ice creams, which is impossible."
   ]
  }
 ]
});
