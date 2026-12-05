/* Elements lecture: am-diffapp (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-diffapp",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-3*x"
   ],
   "x": [
    -2.5,
    2.5
   ],
   "y": [
    -4,
    4
   ],
   "sx": 1,
   "sy": 1,
   "tan": 0,
   "pts": [
    [
     -1,
     2,
     "max"
    ],
    [
     1,
     -2,
     "min"
    ]
   ]
  }
 ],
 "hook": "Once you can differentiate, you can find the slope of a curve anywhere, its highest and lowest points, and how fast one quantity changes when another does.",
 "ideas": [
  "The gradient of the tangent at x equals a is the derivative at a. The normal is the line at right angles to the tangent, so its gradient is minus one over the derivative.",
  "At a stationary point the gradient is zero. Differentiate again: if the second derivative is positive the curve is bending upwards, so it is a minimum; if it is negative, it is a maximum.",
  "When two quantities both change with time, link them with the chain rule: d y by d t equals d y by d x times d x by d t.",
  "For a small change in x, the change in y is about the gradient times the change in x. This gives quick approximations without recalculating."
 ]
});
