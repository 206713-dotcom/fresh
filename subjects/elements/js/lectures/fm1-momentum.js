/* Elements lecture: Momentum and impulse (Pearson Edexcel 9FM0, Further Mechanics 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm1-momentum",
 "viz": [
  "collide",
  {
   "m": [
    2,
    3
   ],
   "u": [
    5,
    0
   ],
   "e": 0
  }
 ],
 "iv": {
  "2": [
   "vec",
   {
    "v": [
     [
      4,
      2,
      "mu"
     ],
     [
      1,
      -3,
      "I"
     ]
    ],
    "sum": true,
    "rl": "mv"
   }
  ]
 },
 "hook": "Momentum is mass times velocity, and in a collision it is never lost, only shared out. Impulse measures the change in momentum, and together they describe every collision and every kick.",
 "ideas": [
  "Momentum is m v, a vector. Impulse is the change in momentum, m v minus m u; for a constant force acting for time t, it is also F t.",
  "When objects collide, the total momentum before equals the total momentum after, as long as no external impulse acts. Write one equation and solve for the unknown velocity.",
  "In two dimensions, momentum and impulse are vectors. Add them component by component, in i and j.",
  "Impulse is measured in newton seconds and momentum in kilogram metres per second. They are the same units, which is why impulse can change momentum directly."
 ],
 "examples": [
  {
   "q": "A ball of mass $0.2$ kg moving at $15$ m s$^{-1}$ is hit straight back at $25$ m s$^{-1}$. Find the impulse on the ball.",
   "steps": [
    "\\text{Take the original direction as positive: } u = 15,\\ v = -25",
    "I = m(v - u) = 0.2(-25 - 15) = -8",
    "|I| = 8 \\text{ N s, opposite to the original motion}"
   ],
   "a": "8\\text{ N s}"
  },
  {
   "q": "Particles $A$ (mass $2$ kg, speed $5$ m s$^{-1}$) and $B$ (mass $3$ kg, at rest) collide and coalesce. Find their common velocity.",
   "steps": [
    "2(5) + 3(0) = (2 + 3)v",
    "v = 2 \\text{ m s}^{-1}"
   ],
   "a": "2\\text{ m s}^{-1}"
  },
  {
   "q": "A $0.5$ kg particle with velocity $(4\\mathbf i + 2\\mathbf j)$ m s$^{-1}$ receives an impulse of $(\\mathbf i - 3\\mathbf j)$ N s. Find its new velocity.",
   "steps": [
    "m\\mathbf v = m\\mathbf u + \\mathbf I = (2\\mathbf i + \\mathbf j) + (\\mathbf i - 3\\mathbf j)",
    "0.5\\mathbf v = 3\\mathbf i - 2\\mathbf j",
    "\\mathbf v = 6\\mathbf i - 4\\mathbf j"
   ],
   "a": "(6\\mathbf i - 4\\mathbf j)\\text{ m s}^{-1}"
  }
 ]
});
