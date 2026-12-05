/* Elements lecture: am-circle (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-circle",
 "viz": [
  "plot",
  {
   "par": [
    {
     "x": "1+3*cos(t)",
     "y": "2+3*sin(t)",
     "t": [
      0,
      6.2832
     ]
    }
   ],
   "f": [
    "-0.75*x+8.25"
   ],
   "x": [
    -4,
    7
   ],
   "y": [
    -2,
    7
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     1,
     2,
     "centre"
    ],
    [
     3.4,
     3.8,
     ""
    ]
   ]
  }
 ],
 "hook": "A circle is every point at the same distance from a centre. Pythagoras turns that sentence into an equation, and from the equation you can find centres, radii and tangents.",
 "ideas": [
  "A point x, y is on the circle with centre a, b and radius r exactly when its distance from the centre is r. By Pythagoras, x minus a squared plus y minus b squared equals r squared.",
  "When the equation is expanded, complete the square in x and in y. From x squared plus y squared plus two g x plus two f y plus c equals zero, the centre is minus g, minus f, and the radius is the square root of g squared plus f squared minus c.",
  "A tangent meets the radius at a right angle. So find the gradient of the radius to the point, flip it and change its sign, and you have the gradient of the tangent.",
  "To see whether a line meets a circle, substitute the line into the circle. Two solutions, the line cuts the circle; one, it is a tangent; none, it misses."
 ]
});
