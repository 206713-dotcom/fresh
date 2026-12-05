/* Elements lecture: Circular motion (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-circular",
 "viz": [
  "orbit",
  {}
 ],
 "iv": {
  "1": [
   "force",
   {
    "kind": "hang"
   }
  ]
 },
 "hook": "Anything moving in a circle is accelerating, even at constant speed, because its direction keeps changing. That acceleration points to the centre, and some real force has to provide it.",
 "ideas": [
  "Speed and angular speed are linked by v equals r omega. The acceleration towards the centre is r omega squared, which is the same as v squared over r.",
  "For a horizontal circle, resolve vertically, where the forces balance, and horizontally, where the resultant towards the centre equals m r omega squared.",
  "For a vertical circle the speed changes, so use energy to find the speed at any point, then F equals m v squared over r along the radius at that point.",
  "A particle on a string keeps moving in the circle while the tension is positive. It leaves the circle at the moment the tension falls to zero."
 ],
 "examples": [
  {
   "q": "A car of mass $1000$ kg drives round a horizontal circle of radius $50$ m at $15$ m s$^{-1}$. Find the friction force needed.",
   "steps": [
    "F = \\dfrac{mv^2}{r}",
    "= \\dfrac{1000 \\times 15^2}{50} = 4500 \\text{ N}"
   ],
   "a": "4500\\text{ N}"
  },
  {
   "q": "A particle on a string of length $0.8$ m moves in a vertical circle. Find the least speed at the top for the string to stay taut.",
   "steps": [
    "\\text{At the top: } T + mg = \\dfrac{mv^2}{0.8}",
    "T \\ge 0 \\Rightarrow v^2 \\ge 0.8g = 7.84",
    "v \\ge 2.8 \\text{ m s}^{-1}"
   ],
   "a": "2.8\\text{ m s}^{-1}"
  },
  {
   "q": "A particle moves in a circle of radius $2$ m at $3$ rad s$^{-1}$. Find its speed and its acceleration.",
   "steps": [
    "v = r\\omega = 2 \\times 3 = 6 \\text{ m s}^{-1}",
    "a = r\\omega^2 = 2 \\times 9 = 18 \\text{ m s}^{-2} \\text{ towards the centre}"
   ],
   "a": "6\\text{ m s}^{-1},\\ 18\\text{ m s}^{-2}"
  }
 ]
});
