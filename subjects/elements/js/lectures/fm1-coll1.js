/* Elements lecture: Elastic collisions in one dimension (Pearson Edexcel 9FM0, Further Mechanics 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm1-coll1",
 "viz": [
  "collide",
  {
   "m": [
    2,
    1
   ],
   "u": [
    6,
    0
   ],
   "e": 0.5
  }
 ],
 "hook": "Not all collisions are perfectly bouncy. The coefficient of restitution measures how much bounce there is, and together with conservation of momentum it predicts the outcome of any direct collision.",
 "ideas": [
  "Newton’s law of restitution: the speed of separation is e times the speed of approach. e equals one is perfectly elastic, and e equals zero means the objects stick together.",
  "For two spheres, write the momentum equation and the restitution equation, with velocities measured in the same positive direction, and solve them together.",
  "When a sphere hits a fixed wall head on, it rebounds with e times its approach speed.",
  "Kinetic energy is conserved only when e equals one. Otherwise some is lost, to heat and sound, and you can find how much by comparing the totals before and after.",
  "After the first collision, compare the new velocities. If one sphere is now moving towards another faster than it is moving away, there will be another collision."
 ],
 "examples": [
  {
   "q": "Sphere $A$ (mass $2$ kg, $6$ m s$^{-1}$) hits sphere $B$ (mass $1$ kg, at rest) directly, with $e = 0.5$. Find their velocities after impact.",
   "steps": [
    "\\text{Momentum: } 2(6) = 2v_A + v_B",
    "\\text{Restitution: } v_B - v_A = 0.5 \\times 6 = 3",
    "v_A = 3 \\text{ m s}^{-1},\\ v_B = 6 \\text{ m s}^{-1}"
   ],
   "a": "v_A = 3,\\ v_B = 6"
  },
  {
   "q": "A ball hits a fixed wall directly at $8$ m s$^{-1}$, with $e = 0.6$. Find the rebound speed.",
   "steps": [
    "v = e \\times u",
    "= 0.6 \\times 8 = 4.8 \\text{ m s}^{-1}"
   ],
   "a": "4.8\\text{ m s}^{-1}"
  },
  {
   "q": "In the first collision, $A$ ($2$ kg) went from $6$ to $3$ m s$^{-1}$ and $B$ ($1$ kg) from rest to $6$ m s$^{-1}$. Find the kinetic energy lost.",
   "steps": [
    "\\text{before: } \\tfrac12(2)(6^2) = 36 \\text{ J}",
    "\\text{after: } \\tfrac12(2)(3^2) + \\tfrac12(1)(6^2) = 27 \\text{ J}",
    "\\text{lost} = 9 \\text{ J}"
   ],
   "a": "9\\text{ J}"
  }
 ]
});
