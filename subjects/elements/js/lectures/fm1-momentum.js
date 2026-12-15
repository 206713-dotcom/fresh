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
 "hook": "So today, we're going to look at what happens in a collision, when a bat hits a ball or two trucks crash together. And by the end, you'll be able to find the impulse of a hit, and use conservation of momentum to predict velocities after a collision, in one direction or in two. In 1668, the Royal Society in London asked for the rules of colliding bodies. Three scientists, John Wallis, Christopher Wren and Christiaan Huygens, sent in answers, and all of them rested on the quantity we now call momentum.",
 "ideas": [
  "So what is momentum? It's mass times velocity, m v. A slow lorry and a fast tennis ball can have the same momentum. And impulse is the change in momentum: I equals m v minus m u. When a constant force acts for a time t, the impulse is also F times t. So a big force for a short time, or a small force for a long time, can do the same job.",
  "Now the big principle. In a collision, if no outside forces act, the total momentum before equals the total momentum after. So add up m u for every body before, set it equal to the total of m v afterwards, and solve. Have a look at the two particles on the board: whatever one loses, the other gains.",
  "And in two dimensions? Momentum and impulse are vectors, so just work with vectors. Impulse equals m v minus m u still holds, with i and j components. Treat the i parts and the j parts as two separate equations.",
  "Watch the units. Impulse is measured in newton seconds, and momentum in kilogram metres per second. They're actually the same thing, because a newton is a kilogram metre per second squared. And always choose a positive direction: a velocity the other way is negative.",
  "But why is momentum conserved? Newton's third law. During the collision, A pushes on B exactly as hard as B pushes on A, for exactly the same time. So their impulses are equal and opposite, and the total change in momentum is zero. And if the bodies stick together, we say they coalesce, and they move on with one common velocity."
 ],
 "examples": [
  {
   "q": "A ball of mass $0.2$ kg moving at $15$ m s$^{-1}$ is hit straight back at $25$ m s$^{-1}$. Find the impulse on the ball.",
   "steps": [
    "\\text{Take the original direction as positive: } u = 15,\\ v = -25",
    "I = m(v - u) = 0.2(-25 - 15) = -8",
    "|I| = 8 \\text{ N s, opposite to the original motion}"
   ],
   "a": "8\\text{ N s}",
   "say": [
    "Take the ball's first direction as positive, so u is fifteen and v is minus twenty-five.",
    "The impulse is m, times v minus u: nought point two times minus forty, which is minus eight.",
    "So the impulse is eight newton seconds, in the opposite direction to the ball's original motion."
   ]
  },
  {
   "q": "Particles $A$ (mass $2$ kg, speed $5$ m s$^{-1}$) and $B$ (mass $3$ kg, at rest) collide and coalesce. Find their common velocity.",
   "steps": [
    "2(5) + 3(0) = (2 + 3)v",
    "v = 2 \\text{ m s}^{-1}"
   ],
   "a": "2\\text{ m s}^{-1}",
   "say": [
    "Momentum before: two times five, plus nothing for B. Afterwards they move together, so it's five v.",
    "So ten equals five v, and the common velocity is two metres per second."
   ]
  },
  {
   "q": "A $0.5$ kg particle with velocity $(4\\mathbf i + 2\\mathbf j)$ m s$^{-1}$ receives an impulse of $(\\mathbf i - 3\\mathbf j)$ N s. Find its new velocity.",
   "steps": [
    "m\\mathbf v = m\\mathbf u + \\mathbf I = (2\\mathbf i + \\mathbf j) + (\\mathbf i - 3\\mathbf j)",
    "0.5\\mathbf v = 3\\mathbf i - 2\\mathbf j",
    "\\mathbf v = 6\\mathbf i - 4\\mathbf j"
   ],
   "a": "(6\\mathbf i - 4\\mathbf j)\\text{ m s}^{-1}",
   "say": [
    "New momentum equals old momentum plus the impulse. The old momentum is nought point five times the velocity: two i plus j.",
    "Add the impulse, i minus three j, to get three i minus two j.",
    "Divide by the mass, nought point five: the new velocity is six i minus four j."
   ]
  },
  {
   "q": "In the collision where $A$ ($2$ kg, $5$ m s$^{-1}$) and $B$ ($3$ kg, at rest) coalesce and move at $2$ m s$^{-1}$, find the impulse on each particle.",
   "steps": [
    "I_B = 3(2 - 0) = 6 \\text{ N s}",
    "I_A = 2(2 - 5) = -6 \\text{ N s}",
    "\\text{Equal and opposite, as Newton's third law says}"
   ],
   "a": "6\\text{ N s each, in opposite directions}",
   "say": [
    "B goes from rest to two metres per second, so its impulse is three times two, six newton seconds.",
    "A goes from five down to two, so its impulse is two times minus three, minus six newton seconds.",
    "Equal and opposite, exactly as Newton's third law says."
   ]
  },
  {
   "q": "Particle $A$ ($2$ kg) moving with velocity $(3\\mathbf i + 2\\mathbf j)$ m s$^{-1}$ collides and coalesces with particle $B$ ($1$ kg) moving with velocity $(-3\\mathbf i + 5\\mathbf j)$ m s$^{-1}$. Find their common velocity.",
   "steps": [
    "2(3\\mathbf i + 2\\mathbf j) + 1(-3\\mathbf i + 5\\mathbf j) = 3\\mathbf v",
    "3\\mathbf i + 9\\mathbf j = 3\\mathbf v",
    "\\mathbf v = \\mathbf i + 3\\mathbf j"
   ],
   "a": "(\\mathbf i + 3\\mathbf j)\\text{ m s}^{-1}",
   "say": [
    "Total momentum before equals total momentum after, and afterwards it's one body of mass three.",
    "Add the vectors: six i plus four j, plus minus three i plus five j, makes three i plus nine j.",
    "Divide by three: the common velocity is i plus three j."
   ]
  }
 ]
});
