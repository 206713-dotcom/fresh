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
 "hook": "With coordinates, geometry becomes arithmetic. Gradients tell you whether lines are parallel or perpendicular, and a few formulas give you lengths, midpoints and even areas.",
 "ideas": [
  "The gradient is the change in y over the change in x. The midpoint is the average of the coordinates. And the length comes from Pythagoras: the square root of the change in x squared plus the change in y squared.",
  "Parallel lines have the same gradient. Perpendicular lines have gradients that multiply to minus one: flip the fraction and change the sign.",
  "The perpendicular bisector of A B goes through the midpoint of A B, at right angles to it. So use the midpoint and the perpendicular gradient.",
  "Once you have a point and a gradient, the equation is y minus y one equals m times x minus x one. Rearrange it into whatever form the question asks for.",
  "For the area of a polygon from its vertices, list the coordinates in order round the shape, multiply across diagonally down and up, subtract, and halve the size of the result. It is called the shoelace method."
 ]
});
