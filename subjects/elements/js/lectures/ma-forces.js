/* Elements lecture: Forces and motion (Pearson Edexcel 9MA0, Mechanics Year 1 · Ch 10). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-forces",
 "viz": [
  "force",
  {
   "kind": "incline",
   "a": 25
  }
 ],
 "iv": {
  "0": [
   "force",
   {
    "kind": "particle"
   }
  ],
  "3": [
   "force",
   {
    "kind": "pulley"
   }
  ],
  "4": [
   "force",
   {
    "kind": "pulley"
   }
  ]
 },
 "hook": "Newton’s laws connect forces to motion. Draw the forces, resolve them, and F equals m a does the rest, for single objects, for lifts, and for particles joined by strings over pulleys.",
 "ideas": [
  "Newton’s second law says the resultant force equals mass times acceleration. The resultant is what is left after all the forces in that direction are added, with signs.",
  "Start every question with a clear force diagram: weight down, the normal reaction perpendicular to the surface, tensions along strings, and friction against the motion.",
  "Resolve along the direction of motion, where F equals m a, and perpendicular to it, where the forces balance because there is no acceleration that way.",
  "For connected particles, write F equals m a for each particle separately, then solve the equations together. Or treat the whole system as one body to find the acceleration quickly.",
  "A light inextensible string over a smooth pulley has the same tension all the way along, and both particles have the same size of acceleration."
 ],
 "examples": [
  {
   "q": "A $5$ kg box is pulled along a smooth horizontal floor by a horizontal force of $20$ N. Find its acceleration.",
   "steps": [
    "F = ma: \\ 20 = 5a",
    "a = 4 \\text{ m s}^{-2}"
   ],
   "a": "4\\text{ m s}^{-2}"
  },
  {
   "q": "A lift of mass $800$ kg accelerates upwards at $0.5$ m s$^{-2}$. Find the tension in the cable.",
   "steps": [
    "T - 800g = 800 \\times 0.5",
    "T = 800(9.8 + 0.5) = 8240 \\text{ N}"
   ],
   "a": "8240\\text{ N}"
  },
  {
   "q": "Particles of mass $3$ kg and $2$ kg hang either side of a smooth pulley on a light inextensible string. Find the acceleration and the tension.",
   "steps": [
    "3g - T = 3a,\\quad T - 2g = 2a",
    "\\text{Add: } g = 5a \\Rightarrow a = 1.96 \\text{ m s}^{-2}",
    "T = 2(9.8 + 1.96) = 23.5 \\text{ N}"
   ],
   "a": "1.96\\text{ m s}^{-2},\\ 23.5\\text{ N}"
  }
 ]
});
