/* Elements lecture: am-diff (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-diff",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-3*x",
    "3*x^2-3"
   ],
   "x": [
    -2.5,
    2.5
   ],
   "y": [
    -4,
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
 "hook": "Differentiation measures how fast something changes. In Additional Maths you meet the derivatives of every function on the syllabus, and three rules for combining them.",
 "ideas": [
  "For powers, bring the power down and reduce it by one: x to the n gives n x to the n minus one. For e to the k x the answer is k e to the k x, and for l n x it is one over x.",
  "With x in radians, sine x differentiates to cosine x, cosine x to minus sine x, and tangent x to secant squared x.",
  "For a function inside a function, use the chain rule: differentiate the outside, keep the inside, then multiply by the derivative of the inside. So three x plus one, to the fifth, gives five times three x plus one to the fourth, times three.",
  "For a product, u v, the derivative is u times the derivative of v, plus v times the derivative of u. For a quotient, u over v, it is v times u dash, minus u times v dash, all over v squared."
 ]
});
