/* Elements lecture: Forces and friction (Pearson Edexcel 9MA0, Mechanics Year 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-friction",
 "viz": [
  "force",
  {
   "kind": "incline",
   "a": 30
  }
 ],
 "hook": "Friction is why things stop, and why they stay put on slopes. This lecture adds friction to the force diagram, resolves on inclined planes, and finds the limits of equilibrium.",
 "ideas": [
  "On a slope at angle alpha, split the weight into two parts: m g sine alpha down the slope, and m g cos alpha into the slope.",
  "Friction can take any value up to mu R. When the body is moving, or just about to move, friction is at its maximum, mu R. Then we say it is limiting.",
  "Friction always acts against the motion, or against the direction the body would move if friction were not there.",
  "Resolve perpendicular to the plane first to find the normal reaction R. Only then can you work out mu R and resolve along the plane."
 ],
 "examples": [
  {
   "q": "A $4$ kg block rests on rough horizontal ground with $\\mu = 0.3$. Find the horizontal force needed to make it move.",
   "steps": [
    "R = 4g = 39.2 \\text{ N}",
    "F_{\\max} = \\mu R = 0.3 \\times 39.2 = 11.76 \\text{ N}",
    "\\text{A force greater than } 11.8 \\text{ N is needed}"
   ],
   "a": "11.8\\text{ N}"
  },
  {
   "q": "A $2$ kg block slides down a rough plane inclined at $30^\\circ$, with $\\mu = 0.2$. Find its acceleration.",
   "steps": [
    "R = 2g\\cos 30^\\circ = 16.97 \\text{ N}",
    "2g\\sin 30^\\circ - 0.2R = 2a \\Rightarrow 9.8 - 3.39 = 2a",
    "a = 3.20 \\text{ m s}^{-2}"
   ],
   "a": "3.20\\text{ m s}^{-2}"
  },
  {
   "q": "A $5$ kg box is pulled along rough horizontal ground by a rope at $30^\\circ$ above the horizontal, with tension $20$ N. Find the normal reaction.",
   "steps": [
    "\\text{Vertically: } R + 20\\sin 30^\\circ = 5g",
    "R = 49 - 10 = 39 \\text{ N}"
   ],
   "a": "39\\text{ N}"
  }
 ]
});
