/* Elements lecture: am-simul (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-simul",
 "viz": [
  "plot",
  {
   "f": [
    "x+1"
   ],
   "par": [
    {
     "x": "5*cos(t)",
     "y": "5*sin(t)",
     "t": [
      0,
      6.2832
     ]
    }
   ],
   "x": [
    -7,
    7
   ],
   "y": [
    -6,
    6
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     3,
     4,
     "(3, 4)"
    ],
    [
     -4,
     -3,
     "(−4, −3)"
    ]
   ]
  }
 ],
 "hook": "When one equation is a straight line and the other is a curve, elimination by adding and subtracting no longer works. Substitution does, and every answer it gives is a point where the two graphs meet.",
 "ideas": [
  "Start with the linear equation, because it is easy to rearrange. Make x or y the subject, then substitute that expression into the other equation, so only one letter is left.",
  "What you get is usually a quadratic. Solve it, and remember each root is only half of a point: go back to the linear equation to find the matching value of the other letter.",
  "Take y equals x plus one with x squared plus y squared equals twenty five. Substituting gives x squared plus x plus one squared equals twenty five, which simplifies to x squared plus x minus twelve equals zero. So x is three or minus four, and the points are three, four and minus four, minus three.",
  "The number of solutions is the number of meeting points. Two for a line through a circle, one when the line is a tangent, and none when it misses."
 ]
});
