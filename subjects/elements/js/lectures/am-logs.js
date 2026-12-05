/* Elements lecture: am-logs (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-logs",
 "viz": [
  "plot",
  {
   "f": [
    "2^x",
    "ln(x)/ln(2)",
    "x"
   ],
   "x": [
    -3,
    5
   ],
   "y": [
    -3,
    5
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a",
    "rgba(245,245,247,.45)"
   ]
  }
 ],
 "hook": "A logarithm answers one question: what power? The log base two of thirty two is five, because two to the five is thirty two. With three laws you can then turn hard powers into easy sums.",
 "ideas": [
  "Log base a of b equals c means exactly the same as a to the power c equals b. So log base two of thirty two is five, the log of one is always zero, and the log of the base itself is one.",
  "The laws come from the laws of indices. The log of a product is the sum of the logs, the log of a quotient is the difference, and the log of x to the power k is k times the log of x.",
  "To change base, divide: log base a of b equals log b over log a, in any base you like. So log base four of x is log base two of x divided by two, because log base two of four is two.",
  "To solve three to the x equals twenty, take logs of both sides. The power comes down in front: x log three equals log twenty, so x is log twenty over log three, about two point seven three.",
  "Some equations hide a quadratic. In four to the x minus three times two to the x minus four equals zero, let u be two to the x, so four to the x is u squared. Then u minus four times u plus one is zero. Two to the x is four, so x is two; two to the x can never be minus one."
 ]
});
