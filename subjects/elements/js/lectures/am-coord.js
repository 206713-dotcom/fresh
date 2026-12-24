/* Elements lecture: am-coord (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-coord",
 "viz": [
  "plot",
  {
   "f": [
    "2*x/3+1",
    "-3*x/2+4"
   ],
   "x": [
    -3,
    5
   ],
   "y": [
    -2,
    6
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a"
   ]
  }
 ],
 "hook": "So today, we're going to do geometry with nothing but numbers. And by the end, you'll be able to find gradients, midpoints and lengths, write the equation of any line, and find the line that cuts another exactly in half at right angles. This idea changed maths. In 1637, René Descartes published La Géométrie, and showed that every line and curve could be described by an equation. That's why we still call them Cartesian coordinates. Have a look at the board: two lines crossing at a perfect right angle.",
 "ideas": [
  "So what are the three things you can find from two points? Well, the gradient is the change in y over the change in x, rise over run. The midpoint is just the average of the x's and the average of the y's. And the length comes from Pythagoras: square the change in x, square the change in y, add them, and take the square root. Three formulas, and you'll use them in every question.",
  "When are two lines parallel? When they have exactly the same gradient. And perpendicular? Here's the surprising part. The gradients don't just change sign. They multiply to give minus one. So flip the fraction and change the sign. If one gradient is two thirds, the perpendicular one is minus three over two.",
  "Now, what's a perpendicular bisector? Bisect means cut in half, and perpendicular means at right angles. So it's the line that cuts A B in half and meets it at ninety degrees. That tells you both things you need. It passes through the midpoint of A B. And its gradient is minus one over the gradient of A B.",
  "So how do you write the equation once you have a point and a gradient? Use y minus y one equals m, times x minus x one. Put in the gradient and the point, then tidy it up. It's much quicker than finding c separately. And it works every time, even with awkward fractions.",
  "What forms can a line's equation take? You'll see y equals m x plus c, and also a x plus b y plus c equals zero, often with whole numbers. Questions might ask for either, so read carefully. And here's a quick check that's worth marks. A point is on a line if its coordinates make the equation true. Where two lines cross, both equations are true at once, so solve them simultaneously.",
  "Last one. How do you find the area of a shape from its corners? List the vertices in order going round the shape, and repeat the first one at the end. Multiply diagonally down to the right, then diagonally up to the right, and subtract. Halve the result and take its size. It's sometimes called the shoelace method, because the crossing pattern looks like laces."
 ],
 "examples": [
  {
   "q": "The line $L$ passes through the points $(-2, 1)$ and $(4, 4)$. Find the equation of $L$ in the form $ax + by + c = 0$, and the coordinates of the point where $L$ meets the line $y = x - 1$.",
   "steps": [
    "m = \\frac{4 - 1}{4 - (-2)} = \\frac12",
    "y - 1 = \\tfrac12(x + 2)",
    "x - 2y + 4 = 0",
    "x - 2(x - 1) + 4 = 0 \\Rightarrow x = 6",
    "y = 6 - 1 = 5"
   ],
   "a": "x - 2y + 4 = 0; \\ (6, 5)",
   "say": [
    "First, the gradient is three over six, which is a half.",
    "Then use y minus y one equals m, times x minus x one, with the point minus two, one.",
    "Multiply by two and collect everything on one side.",
    "Now substitute y equals x minus one into it, which gives x equals six.",
    "Finally, y is six minus one, which is five."
   ]
  }
 ]
});
