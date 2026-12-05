/* Elements lecture: Moments (Pearson Edexcel 9MA0, Mechanics Year 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-moments",
 "viz": [
  "force",
  {
   "kind": "beam"
  }
 ],
 "hook": "A force can turn as well as push. The turning effect, the moment, explains seesaws, cranes and shelves, and with it you can find the forces that hold a rod or a plank in balance.",
 "ideas": [
  "The moment of a force about a point is the force times the perpendicular distance from the point to the force’s line of action. It turns clockwise or anticlockwise.",
  "A body in equilibrium has no resultant force and no resultant moment. The total clockwise moment about any point equals the total anticlockwise moment.",
  "The weight of a uniform rod or plank acts at its midpoint. A non-uniform rod has its centre of mass somewhere else, often what the question asks you to find.",
  "When a plank is on the point of tilting about one support, it is about to lift off the other, so the reaction at the other support is zero."
 ],
 "examples": [
  {
   "q": "A uniform rod $AB$ of length $4$ m and weight $60$ N rests on supports at $A$ and at $C$, $1$ m from $B$. Find the reactions.",
   "steps": [
    "\\text{Moments about } A: \\ R_C \\times 3 = 60 \\times 2",
    "R_C = 40 \\text{ N}",
    "R_A = 60 - 40 = 20 \\text{ N}"
   ],
   "a": "R_A = 20\\text{ N},\\ R_C = 40\\text{ N}"
  },
  {
   "q": "A $30$ N child now stands at $B$, on the same rod. Does it tilt about $C$?",
   "steps": [
    "\\text{About } C: \\text{ the rod's weight gives } 60 \\times 1 = 60 \\text{ anticlockwise}",
    "\\text{The child gives } 30 \\times 1 = 30 \\text{ clockwise}",
    "3R_A = 60 - 30 \\Rightarrow R_A = 10 > 0 \\text{, so it does not tilt}"
   ],
   "a": "\\text{no}"
  },
  {
   "q": "A uniform plank of length $6$ m and mass $20$ kg rests on supports $P$ and $Q$, each $1$ m from an end. A $50$ kg man stands $2$ m from the end nearer $P$. Find the reactions.",
   "steps": [
    "\\text{Moments about } P: \\ 4R_Q = 20g \\times 2 + 50g \\times 1",
    "R_Q = 22.5g = 220.5 \\text{ N}",
    "R_P = 70g - 22.5g = 47.5g = 465.5 \\text{ N}"
   ],
   "a": "R_P = 465.5\\text{ N},\\ R_Q = 220.5\\text{ N}"
  }
 ]
});
