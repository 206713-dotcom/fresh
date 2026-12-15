/* Elements lecture: Applications of forces (Pearson Edexcel 9MA0, Mechanics Year 2 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-appforces",
 "viz": [
  "force",
  {
   "kind": "hang"
  }
 ],
 "iv": {
  "2": [
   "force",
   {
    "kind": "ladder"
   }
  ],
  "3": [
   "force",
   {
    "kind": "incline",
    "a": 20
   }
  ],
  "5": [
   "force",
   {
    "kind": "pulley"
   }
  ]
 },
 "hook": "So today, we're going to put everything together: forces at angles, friction and moments, on real things like hanging weights, ladders and slopes. And by the end, you'll be able to solve the classic ladder question, and handle particles on rough slopes, still or moving. Here's a real rule. Safety guides tell you to set a ladder one unit out from the wall for every four units up. Lean it more than that and the foot can slide away. Today we'll see the maths that explains why.",
 "ideas": [
  "Let's start with a particle in equilibrium, like a weight hanging from two strings. Nothing's accelerating, so the resultant force is zero. Resolve in two directions at right angles, usually horizontally and vertically, and set each total to zero. Two equations, two unknown tensions.",
  "But what about a rigid body, like a rod or a ladder, with forces pulling at different angles? Now it could turn as well as slide. So resolve in two directions, and take moments about one point. That gives you three equations, enough for three unknowns. And pick a point where an unknown force acts, so it vanishes from the moments.",
  "Here's the classic: a ladder against a smooth wall. Smooth means the wall only pushes straight out, with no friction. Resolve horizontally and vertically, then take moments about the foot. Have a look at the diagram: friction at the foot acts towards the wall, against the way the foot wants to slide.",
  "Limiting equilibrium means it's just about to move. That's the moment friction reaches its maximum, so F equals mu R. But before you write that, decide which way it's about to move. Friction always acts the other way.",
  "Now a twist. What if you pull a block up a rough slope with a rope at an angle to the slope? Part of the pull lifts the block off the slope. So the normal reaction gets smaller, and so does the friction. Resolve perpendicular to the slope first, to find R, before anything else.",
  "And connected particles on rough surfaces? Same plan as before: F equals m a for each particle. The only new bit is friction, which opposes each particle's motion. Find each normal reaction first, then each friction force, then solve the equations together."
 ],
 "examples": [
  {
   "q": "A particle of weight $20$ N hangs from two strings making angles of $30^\\circ$ and $60^\\circ$ with the horizontal. Find the tensions.",
   "steps": [
    "\\text{Horizontally: } T_1\\cos 30^\\circ = T_2\\cos 60^\\circ \\Rightarrow T_2 = \\sqrt3\\,T_1",
    "\\text{Vertically: } T_1\\sin 30^\\circ + T_2\\sin 60^\\circ = 20",
    "\\tfrac12 T_1 + \\tfrac32 T_1 = 20 \\Rightarrow T_1 = 10 \\text{ N},\\ T_2 = 17.3 \\text{ N}"
   ],
   "a": "10\\text{ N},\\ 17.3\\text{ N}",
   "say": [
    "Horizontally, the two pulls balance: T one cos thirty equals T two cos sixty. So T two is root three times T one.",
    "Vertically, the upward parts hold up the twenty newton weight: T one sin thirty plus T two sin sixty equals twenty.",
    "Swap in T two: a half T one, plus three halves T one, is two T one, so T one is ten newtons and T two is about seventeen point three newtons."
   ]
  },
  {
   "q": "A uniform ladder of length $5$ m and weight $200$ N rests against a smooth wall at $60^\\circ$ to the ground, on the point of slipping. Find the coefficient of friction at the ground.",
   "steps": [
    "R = 200,\\quad F = S",
    "\\text{Moments about the foot: } S \\times 5\\sin 60^\\circ = 200 \\times 2.5\\cos 60^\\circ",
    "S = 57.7 \\text{ N},\\quad \\mu = \\dfrac{57.7}{200} = 0.289"
   ],
   "a": "0.289",
   "say": [
    "Resolve: the ground's reaction R holds up the weight, two hundred newtons, and the friction F balances the wall's push, S.",
    "Take moments about the foot. The wall's push is five sin sixty high, and the weight acts two point five cos sixty along the ground.",
    "So S is about fifty-seven point seven newtons, and mu is F over R: fifty-seven point seven over two hundred, which is about nought point two eight nine."
   ]
  },
  {
   "q": "A $3$ kg block rests on a rough plane inclined at $20^\\circ$, with $\\mu = 0.5$. Can friction alone hold it?",
   "steps": [
    "R = 3g\\cos 20^\\circ = 27.6 \\text{ N}",
    "F_{\\max} = 0.5 \\times 27.6 = 13.8 \\text{ N}",
    "3g\\sin 20^\\circ = 10.1 \\text{ N} < 13.8 \\text{ N, so it stays at rest}"
   ],
   "a": "\\text{yes}",
   "say": [
    "Into the slope: R equals three g cos twenty, about twenty-seven point six newtons.",
    "So the most friction can give is nought point five times that, about thirteen point eight newtons.",
    "The weight pulls down the slope with three g sin twenty, only ten point one newtons. That's less than thirteen point eight, so friction can hold it."
   ]
  },
  {
   "q": "A uniform rod $AB$ of length $2$ m and weight $40$ N is hinged at $A$ to a vertical wall. It is held horizontal by a light string from $B$ to a point on the wall above $A$, the string making $30^\\circ$ with the rod. Find the tension and the force at the hinge.",
   "steps": [
    "\\text{Moments about } A: \\ T\\sin 30^\\circ \\times 2 = 40 \\times 1 \\Rightarrow T = 40 \\text{ N}",
    "\\text{Horizontally: } H = T\\cos 30^\\circ = 34.6 \\text{ N}",
    "\\text{Vertically: } V + T\\sin 30^\\circ = 40 \\Rightarrow V = 20 \\text{ N}",
    "\\text{Hinge force} = \\sqrt{34.6^2 + 20^2} = 40 \\text{ N}"
   ],
   "a": "T = 40\\text{ N},\\ \\text{hinge } 40\\text{ N}",
   "say": [
    "Take moments about the hinge, so its unknown force disappears. The string's vertical part, T sin thirty, acts two metres out, and the weight acts at the middle: T is forty newtons.",
    "Horizontally, the hinge pushes back against the string's horizontal part: forty cos thirty, about thirty-four point six newtons.",
    "Vertically, the hinge and the string share the weight: V plus twenty equals forty, so V is twenty newtons.",
    "Put the two parts together with Pythagoras, and the hinge force is forty newtons."
   ]
  },
  {
   "q": "A $5$ kg box rests on a rough slope inclined at $20^\\circ$, with $\\mu = 0.4$. A rope pulls it up the slope at $15^\\circ$ to the line of the slope. Find the tension $P$ when the box is about to slide up.",
   "steps": [
    "R = 5g\\cos 20^\\circ - P\\sin 15^\\circ",
    "P\\cos 15^\\circ = 5g\\sin 20^\\circ + 0.4R",
    "P(\\cos 15^\\circ + 0.4\\sin 15^\\circ) = 5g(\\sin 20^\\circ + 0.4\\cos 20^\\circ) = 35.18",
    "P = 32.9 \\text{ N}"
   ],
   "a": "32.9\\text{ N}",
   "say": [
    "Into the slope: the rope lifts the box a little, so R is five g cos twenty, minus P sin fifteen.",
    "Along the slope, it's about to slide up, so friction acts down: P cos fifteen equals five g sin twenty, plus nought point four R.",
    "Put R in and collect the P terms: P times, cos fifteen plus nought point four sin fifteen, equals thirty-five point one eight.",
    "So P is about thirty-two point nine newtons."
   ]
  }
 ]
});
