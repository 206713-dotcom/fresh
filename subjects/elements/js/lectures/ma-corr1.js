/* Elements lecture: Correlation (Pearson Edexcel 9MA0, Statistics Year 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-corr1",
 "viz": [
  "scatter",
  {
   "r": 0.85,
   "line": true,
   "mean": true,
   "xl": "x",
   "yl": "y"
  }
 ],
 "iv": {
  "0": [
   "scatter",
   {
    "r": -0.65,
    "seed": 5
   }
  ],
  "5": [
   "scatter",
   {
    "r": 0.8,
    "line": true,
    "xl": "revision time",
    "yl": "score",
    "seed": 9
   }
  ]
 },
 "hook": "So today, we're going to look for patterns between two things, like revision time and test scores. And by the end, you'll be able to describe a correlation properly, read a regression line, and know when a prediction from it can be trusted. Here's something that's actually true: in many towns, ice cream sales and drownings rise and fall together. So does ice cream make people drown? Of course not. Hot weather drives both. Keep that in your head, because it's the first trap in this topic.",
 "ideas": [
  "So what is correlation? Have a look at the scatter diagram. If the points slope upwards, that's positive correlation. If they slope downwards, it's negative. And if there's no pattern, there's no correlation. But correlation doesn't mean one thing causes the other. Remember the ice creams.",
  "How strong is it? The closer the points sit to a straight line, the stronger the correlation. A tight band is strong, and a loose cloud with only a hint of a slope is weak. So a full description sounds like strong positive correlation, or weak negative correlation.",
  "Now the regression line of y on x. It's written y equals a plus b x. Here's the key part: b is the change in y for every one unit increase in x. And a is the value of y when x is zero, which may or may not mean anything in context.",
  "So when can we use the line to predict? Only inside the range of the data we've got. That's called interpolation, and it's fairly reliable, because we've seen how the data behave there. So check the range of x before you use the line.",
  "But what happens outside that range? That's extrapolation, and it's dangerous. The pattern might change, or stop altogether. A child's height grows steadily with age for a while, but you can't use that line to predict their height at forty. So if a question asks about a value outside the data, say the estimate is unreliable, and say why.",
  "Which variable goes where? The explanatory variable, the one you control or that comes first, goes on the x-axis. The response variable, the one that responds to it, goes on the y-axis. Revision time explains test score, so revision time goes along the bottom.",
  "Here's one that's easy to miss. Sometimes a scatter diagram shows two separate clusters, because the data come from different groups, like children and adults. One line through both groups can suggest a pattern that isn't really there. So spot the sections, and treat each group on its own."
 ],
 "examples": [
  {
   "q": "The regression line of $y$ on $x$ is $y = 4.2 + 0.85x$. Interpret $0.85$, and estimate $y$ when $x = 20$.",
   "steps": [
    "\\text{Each extra unit of } x \\text{ adds about } 0.85 \\text{ to } y",
    "y = 4.2 + 0.85 \\times 20 = 21.2"
   ],
   "a": "21.2",
   "say": [
    "The nought point eight five is the gradient, so y goes up by about nought point eight five for every one unit increase in x.",
    "Now put in x equals twenty: four point two plus seventeen, which is twenty-one point two."
   ]
  },
  {
   "q": "The values of $x$ run from $5$ to $30$. Is the line reliable for estimating $y$ at $x = 60$?",
   "steps": [
    "x = 60 \\text{ is outside the range of the data}",
    "\\text{This is extrapolation, so the estimate is unreliable}"
   ],
   "a": "\\text{no}",
   "say": [
    "The data only go from five to thirty, and sixty is way outside that range.",
    "So this is extrapolation, and no, it isn't reliable. The pattern might not carry on."
   ]
  },
  {
   "q": "Revision time and test score are recorded for $12$ students. Which is the explanatory variable?",
   "steps": [
    "\\text{Revision time may affect the score, not the other way round}",
    "\\text{Revision time is explanatory, on the } x\\text{-axis}"
   ],
   "a": "\\text{revision time}",
   "say": [
    "Ask yourself which one affects the other. More revision should lead to a better score, not the other way round.",
    "So revision time is the explanatory variable, and it goes on the x-axis."
   ]
  },
  {
   "q": "A scatter diagram of mass against age for a group of children and adults shows two separate clusters. Explain why a single regression line may be misleading.",
   "steps": [
    "\\text{The data come from two distinct sections of the population}",
    "\\text{Children grow quickly; adults' masses do not depend on age in the same way}",
    "\\text{One line would join the clusters and suggest a false trend, so treat each group separately}"
   ],
   "a": "\\text{two sections: model them separately}",
   "say": [
    "Two clusters tell you the data come from two different groups.",
    "Children put on mass as they grow, but for adults, age and mass aren't linked in the same way.",
    "So one line through both would show a trend that isn't really there. Model each group on its own."
   ]
  }
 ]
});
