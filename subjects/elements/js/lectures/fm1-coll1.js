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
 "hook": "So today, we're going to work out exactly how bouncy a collision is, and what happens to the speeds afterwards. And by the end, you'll be able to find the velocities of two spheres after they collide, the kinetic energy lost, and whether there'll be another collision. Isaac Newton tested this himself. He hung balls of different materials as pendulums and let them crash together, and found that the ratio of the speeds afterwards to the speeds before depended on what the balls were made of.",
 "ideas": [
  "So what is the coefficient of restitution? It's a number, e, that measures bounciness. Newton's law of restitution says the speed of separation equals e times the speed of approach. And e is always between nought and one. Have a look at the two spheres: the closing speed before becomes a separating speed after, cut down by e.",
  "What do the two extremes mean? e equals one is perfectly elastic. The spheres separate as fast as they approached, and no kinetic energy is lost. e equals zero is perfectly inelastic. There's no separation at all, so they stick together and move on as one.",
  "So how do you find the velocities after the collision? You need two equations. Conservation of momentum gives one. Newton's law of restitution gives the other. Two equations, two unknown velocities, and you solve them together.",
  "What about a ball hitting a fixed wall straight on? The wall doesn't move, so momentum isn't conserved, because the wall gives an impulse. But restitution still works: the rebound speed is e times the speed it hit at. And it comes back in the opposite direction.",
  "Here's the surprising part: kinetic energy is usually lost, even though momentum is conserved. It turns into sound, heat and squashing. Unless e equals one, some always disappears. To find how much, work out the total kinetic energy before and after, and subtract.",
  "And successive impacts? After one collision, check the new velocities. If the sphere behind is moving faster in the same direction, or they're now heading towards each other, there'll be another collision. Questions often end with a wall, which sends one sphere back towards the other."
 ],
 "examples": [
  {
   "q": "Sphere $A$ (mass $2$ kg, $6$ m s$^{-1}$) hits sphere $B$ (mass $1$ kg, at rest) directly, with $e = 0.5$. Find their velocities after impact.",
   "steps": [
    "\\text{Momentum: } 2(6) = 2v_A + v_B",
    "\\text{Restitution: } v_B - v_A = 0.5 \\times 6 = 3",
    "v_A = 3 \\text{ m s}^{-1},\\ v_B = 6 \\text{ m s}^{-1}"
   ],
   "a": "v_A = 3,\\ v_B = 6",
   "say": [
    "Momentum: two times six equals two v A plus v B.",
    "Restitution: B moves away from A at e times the closing speed, so v B minus v A equals nought point five times six, which is three.",
    "Solve them together: v A is three metres per second and v B is six."
   ]
  },
  {
   "q": "A ball hits a fixed wall directly at $8$ m s$^{-1}$, with $e = 0.6$. Find the rebound speed.",
   "steps": [
    "v = e \\times u",
    "= 0.6 \\times 8 = 4.8 \\text{ m s}^{-1}"
   ],
   "a": "4.8\\text{ m s}^{-1}",
   "say": [
    "Against a fixed wall, the rebound speed is e times the approach speed.",
    "So it's nought point six times eight, four point eight metres per second, back the way it came."
   ]
  },
  {
   "q": "In the first collision, $A$ ($2$ kg) went from $6$ to $3$ m s$^{-1}$ and $B$ ($1$ kg) from rest to $6$ m s$^{-1}$. Find the kinetic energy lost.",
   "steps": [
    "\\text{before: } \\tfrac12(2)(6^2) = 36 \\text{ J}",
    "\\text{after: } \\tfrac12(2)(3^2) + \\tfrac12(1)(6^2) = 27 \\text{ J}",
    "\\text{lost} = 9 \\text{ J}"
   ],
   "a": "9\\text{ J}",
   "say": [
    "Before, only A moves: a half times two times six squared is thirty-six joules.",
    "After: a half times two times three squared, plus a half times one times six squared, makes nine plus eighteen, twenty-seven joules.",
    "So nine joules of kinetic energy has been lost."
   ]
  },
  {
   "q": "After the first collision, $A$ moves at $3$ m s$^{-1}$ and $B$ at $6$ m s$^{-1}$, both towards a fixed wall. $B$ hits the wall directly, with $e = 0.5$. Show that $A$ and $B$ will collide again.",
   "steps": [
    "B \\text{ rebounds at } 0.5 \\times 6 = 3 \\text{ m s}^{-1}",
    "v_A = 3 \\text{ towards the wall},\\ v_B = -3 \\text{ away from it}",
    "\\text{They are moving towards each other, so they collide again}"
   ],
   "a": "\\text{yes, they meet again}",
   "say": [
    "B hits the wall at six, so it comes back at half that: three metres per second.",
    "Now A is still moving towards the wall at three, and B is coming back at three.",
    "They're heading straight for each other, so there'll definitely be a second collision."
   ]
  },
  {
   "q": "A sphere of mass $3$ kg moving at $4$ m s$^{-1}$ hits a sphere of mass $1$ kg at rest, and they coalesce. Find the value of $e$ and the kinetic energy lost.",
   "steps": [
    "\\text{Coalesce: no separation, so } e = 0",
    "3(4) = 4v \\Rightarrow v = 3 \\text{ m s}^{-1}",
    "\\text{KE lost} = \\tfrac12(3)(4^2) - \\tfrac12(4)(3^2) = 24 - 18 = 6 \\text{ J}"
   ],
   "a": "e = 0,\\ 6\\text{ J}",
   "say": [
    "They stick together, so the speed of separation is zero, and e is zero.",
    "Momentum: three times four equals four v, so they move on at three metres per second.",
    "Kinetic energy before is twenty-four joules and after is eighteen, so six joules is lost."
   ]
  }
 ]
});
