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
  "3": [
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
 "hook": "When two quantities move together, a scatter graph shows it and a regression line describes it. This lecture interprets correlation and regression lines, and shows when a prediction can be trusted.",
 "ideas": [
  "Correlation describes how closely the points follow a straight line, and whether it slopes up or down. Strong correlation does not mean one variable causes the other: both may depend on a third.",
  "The regression line of y on x is y equals a plus b x. The gradient b is the change in y for each extra unit of x, which is the number you are usually asked to interpret.",
  "Predictions inside the range of the data are interpolation, and fairly reliable. Predictions outside the range are extrapolation, and the pattern may not continue.",
  "The explanatory variable, the one that may cause a change, goes on the x axis. The response variable goes on the y axis."
 ],
 "examples": [
  {
   "q": "The regression line of $y$ on $x$ is $y = 4.2 + 0.85x$. Interpret $0.85$, and estimate $y$ when $x = 20$.",
   "steps": [
    "\\text{Each extra unit of } x \\text{ adds about } 0.85 \\text{ to } y",
    "y = 4.2 + 0.85 \\times 20 = 21.2"
   ],
   "a": "21.2"
  },
  {
   "q": "The values of $x$ run from $5$ to $30$. Is the line reliable for estimating $y$ at $x = 60$?",
   "steps": [
    "x = 60 \\text{ is outside the range of the data}",
    "\\text{This is extrapolation, so the estimate is unreliable}"
   ],
   "a": "\\text{no}"
  },
  {
   "q": "Revision time and test score are recorded for $12$ students. Which is the explanatory variable?",
   "steps": [
    "\\text{Revision time may affect the score, not the other way round}",
    "\\text{Revision time is explanatory, on the } x\\text{-axis}"
   ],
   "a": "\\text{revision time}"
  }
 ]
});
