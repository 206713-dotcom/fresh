/* Elements lecture: am-linearise (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-linearise",
 "viz": [
  "plot",
  {
   "f": [
    "3*x+0.5"
   ],
   "x": [
    0,
    1
   ],
   "y": [
    0,
    4
   ],
   "sx": 0.2,
   "sy": 1,
   "xl": "lg x",
   "yl": "lg y",
   "pts": [
    [
     0.2,
     1.1,
     ""
    ],
    [
     0.6,
     2.3,
     ""
    ]
   ]
  }
 ],
 "hook": "Real data rarely lies on a straight line. But many curves become straight lines if you plot the right things, usually the logarithms, and a straight line gives up its secrets through its gradient and intercept.",
 "ideas": [
  "The idea is to match your relationship to capital Y equals m capital X plus c, where capital X and capital Y are whatever you plot. Then the gradient is m and the intercept is c.",
  "For y equals a x to the n, take logs: lg y equals n lg x plus lg a. Plot lg y against lg x. The gradient is the power n, and the intercept is lg a.",
  "For y equals A times b to the x, take logs: lg y equals x lg b plus lg A. Now plot lg y against plain x. The gradient is lg b and the intercept is lg A.",
  "For y equals A e to the k x, use natural logs: l n y equals k x plus l n A. The gradient is k itself.",
  "From a graph, read two points that lie on the line, work out the gradient, then substitute one point to get the intercept. Finally undo the logarithm: if lg a is point five, then a is ten to the point five."
 ]
});
