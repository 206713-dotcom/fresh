/* Elements lecture: Equations of lines, parallel and perpendicular (Cambridge IGCSE 0580, E3.5–E3.7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-lineq",
 "viz": [
  "plot",
  {
   "f": [
    "2x+1",
    "2x-3",
    "-0.5x+2"
   ],
   "x": [
    -5,
    5
   ],
   "y": [
    -4,
    4
   ],
   "sx": 1,
   "sy": 1
  }
 ],
 "hook": "So today, we're going to find the equation of any straight line, and of lines parallel and perpendicular to it. And by the end, you'll be able to find the perpendicular bisector of two points: the line of all the points that are equally far from both. Here's where that's useful. Imagine two towns planning to share a new fire station, placed fairly between them. Every fair spot lies on the perpendicular bisector of the two towns.",
 "ideas": [
  "Every straight line, apart from vertical ones, can be written as y equals m x plus c. M is the gradient, and c is where the line crosses the y axis. Have a look at the three lines on the board: two of them are parallel, because they share the same m. If the equation is in another form, like three x plus two y equals six, rearrange it to make y the subject first. That gives y equals minus three halves x, plus three, so the gradient is minus three halves and the intercept is three.",
  "So what about vertical lines? On x equals four, every point has x equal to four, and its gradient can't be worked out at all. A horizontal line, like y equals minus two, has gradient zero. When you give an equation, make it fully simplified, with no fractions inside fractions. And when the graph is drawn for you, read the intercept off the y axis and count squares for the gradient.",
  "What if you know one point and the gradient? Use y minus y one equals m, times x minus x one. Put in the point and the gradient, then expand and tidy up. For a gradient of three through the point two, five, that's y minus five equals three times x minus two. So y equals three x minus one.",
  "Parallel lines have the same gradient, which makes sense, because they're equally steep. Perpendicular lines are the interesting ones. Their gradients multiply to minus one. So to find a perpendicular gradient, flip the fraction and change the sign. Perpendicular to two thirds is minus three halves, not minus two thirds.",
  "The perpendicular bisector of A B cuts A B in half, at right angles. So it has to pass through the midpoint of A B. And its gradient is perpendicular to the gradient of A B. Find both, then use the point and gradient method. That's why every point on it is the same distance from A as from B."
 ],
 "examples": [
  {
   "q": "Find the gradient and the $y$-intercept of $3x + 2y = 6$.",
   "steps": [
    "2y = -3x + 6",
    "y = -\\tfrac32 x + 3",
    "m = -\\tfrac32,\\quad c = 3"
   ],
   "a": "m = -\\tfrac32,\\ c = 3"
  },
  {
   "q": "Find the equation of the line through $(2, 5)$ that is perpendicular to $y = \\frac12 x - 4$.",
   "steps": [
    "m = -\\dfrac{1}{\\frac12} = -2",
    "y - 5 = -2(x - 2)",
    "y = -2x + 9"
   ],
   "a": "y = -2x + 9"
  },
  {
   "q": "Find the equation of the perpendicular bisector of $AB$, where $A$ is $(0, 2)$ and $B$ is $(4, 6)$.",
   "steps": [
    "\\text{midpoint } (2, 4),\\quad m_{AB} = \\dfrac{6 - 2}{4 - 0} = 1",
    "\\text{perpendicular gradient } -1",
    "y - 4 = -(x - 2) \\Rightarrow y = -x + 6"
   ],
   "a": "y = -x + 6"
  },
  {
   "q": "Find the equation of the line parallel to $y = 4x - 1$ that passes through $(1, -3)$.",
   "steps": [
    "m = 4",
    "y - (-3) = 4(x - 1)",
    "y = 4x - 7"
   ],
   "a": "y = 4x - 7",
   "say": [
    "Parallel lines have the same gradient, so m is four.",
    "Use the point one, minus three: y plus three equals four times x minus one.",
    "Expand and take three from both sides: y equals four x minus seven."
   ]
  },
  {
   "q": "Find the gradient of a line perpendicular to $2y = 3x + 1$.",
   "steps": [
    "y = \\tfrac32x + \\tfrac12,\\ \\ m = \\tfrac32",
    "m_\\perp = -\\dfrac{1}{\\frac32} = -\\tfrac23"
   ],
   "a": "-\\tfrac23",
   "say": [
    "Divide by two to make y the subject: the gradient is three halves.",
    "Flip it and change the sign: the perpendicular gradient is minus two thirds."
   ]
  }
 ]
});
