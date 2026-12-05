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
  "1": [
   "force",
   {
    "kind": "ladder"
   }
  ],
  "2": [
   "force",
   {
    "kind": "incline",
    "a": 20
   }
  ],
  "3": [
   "force",
   {
    "kind": "pulley"
   }
  ]
 },
 "hook": "This lecture puts all the mechanics together: particles held by strings, ladders leaning on walls, and blocks on the edge of slipping. The method is always to draw, resolve, and take moments.",
 "ideas": [
  "For a body in equilibrium, resolve in two perpendicular directions and set each total to zero. Choose the directions to make the equations simple, often along and across a slope.",
  "For a ladder against a smooth wall, there are four forces: the weight at the middle, the wall’s reaction horizontally, and the ground’s reaction and friction at the foot. Resolve twice, and take moments about the foot.",
  "In limiting equilibrium, friction equals mu R and the body is about to move. Decide which way it would move, and point the friction the opposite way.",
  "For connected particles on rough surfaces, write F equals m a for each particle, including friction, which opposes the direction of motion."
 ],
 "examples": [
  {
   "q": "A particle of weight $20$ N hangs from two strings making angles of $30^\\circ$ and $60^\\circ$ with the horizontal. Find the tensions.",
   "steps": [
    "\\text{Horizontally: } T_1\\cos 30^\\circ = T_2\\cos 60^\\circ \\Rightarrow T_2 = \\sqrt3\\,T_1",
    "\\text{Vertically: } T_1\\sin 30^\\circ + T_2\\sin 60^\\circ = 20",
    "\\tfrac12 T_1 + \\tfrac32 T_1 = 20 \\Rightarrow T_1 = 10 \\text{ N},\\ T_2 = 17.3 \\text{ N}"
   ],
   "a": "10\\text{ N},\\ 17.3\\text{ N}"
  },
  {
   "q": "A uniform ladder of length $5$ m and weight $200$ N rests against a smooth wall at $60^\\circ$ to the ground, on the point of slipping. Find the coefficient of friction at the ground.",
   "steps": [
    "R = 200,\\quad F = S",
    "\\text{Moments about the foot: } S \\times 5\\sin 60^\\circ = 200 \\times 2.5\\cos 60^\\circ",
    "S = 57.7 \\text{ N},\\quad \\mu = \\dfrac{57.7}{200} = 0.289"
   ],
   "a": "0.289"
  },
  {
   "q": "A $3$ kg block rests on a rough plane inclined at $20^\\circ$, with $\\mu = 0.5$. Can friction alone hold it?",
   "steps": [
    "R = 3g\\cos 20^\\circ = 27.6 \\text{ N}",
    "F_{\\max} = 0.5 \\times 27.6 = 13.8 \\text{ N}",
    "3g\\sin 20^\\circ = 10.1 \\text{ N} < 13.8 \\text{ N, so it stays at rest}"
   ],
   "a": "\\text{yes}"
  }
 ]
});
