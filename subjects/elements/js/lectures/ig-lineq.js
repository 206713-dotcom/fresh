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
 "hook": "Every straight line has an equation, and two numbers tell you everything about it: its gradient and where it crosses the y axis. This lecture finds equations of lines, including parallel and perpendicular ones.",
 "ideas": [
  "In y equals m x plus c, m is the gradient and c is where the line crosses the y axis. If the equation is in another form, rearrange it to make y the subject first.",
  "If you know a point on the line and the gradient, use y minus y one equals m times x minus x one. Then tidy it into the form the question asks for.",
  "Parallel lines have the same gradient. Perpendicular lines have gradients that multiply to minus one: flip the fraction and change the sign.",
  "The perpendicular bisector of A B cuts A B in half at right angles. It goes through the midpoint of A B and has the perpendicular gradient."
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
   "q": "Find the equation of the perpendicular bisector of $A(0, 2)$ and $B(4, 6)$.",
   "steps": [
    "\\text{midpoint } (2, 4),\\quad m_{AB} = \\dfrac{6 - 2}{4 - 0} = 1",
    "\\text{perpendicular gradient } -1",
    "y - 4 = -(x - 2) \\Rightarrow y = -x + 6"
   ],
   "a": "y = -x + 6"
  }
 ]
});
