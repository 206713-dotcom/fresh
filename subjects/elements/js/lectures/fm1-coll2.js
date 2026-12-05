/* Elements lecture: Elastic collisions in two dimensions (Pearson Edexcel 9FM0, Further Mechanics 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm1-coll2",
 "viz": [
  "wall",
  {
   "a": 60,
   "e": 0.5
  }
 ],
 "hook": "When a ball strikes a wall or another ball at an angle, split its velocity into two parts: one along the line of impact and one across it. Only the first part changes.",
 "ideas": [
  "At a smooth wall there is no friction, so the component of velocity parallel to the wall is unchanged by the impact.",
  "The component perpendicular to the wall reverses direction and is multiplied by e, just as in a direct collision.",
  "When two smooth spheres collide obliquely, the impulse acts along the line of centres. Use momentum and restitution along that line; the components perpendicular to it are unchanged.",
  "Rebuild the velocity from its new components to find the speed and the angle after impact, and so how far the path has been deflected."
 ],
 "examples": [
  {
   "q": "A smooth ball hits a smooth wall at $10$ m s$^{-1}$, moving at $60^\\circ$ to the wall, with $e = 0.5$. Find its speed after impact.",
   "steps": [
    "\\text{parallel: } 10\\cos 60^\\circ = 5 \\text{ (unchanged)}",
    "\\text{perpendicular: } 0.5 \\times 10\\sin 60^\\circ = 4.33",
    "\\text{speed} = \\sqrt{5^2 + 4.33^2} = 6.61 \\text{ m s}^{-1}"
   ],
   "a": "6.61\\text{ m s}^{-1}"
  },
  {
   "q": "For the same impact, find the angle between the ball’s new path and the wall.",
   "steps": [
    "\\tan\\beta = \\dfrac{4.33}{5}",
    "\\beta = 40.9^\\circ"
   ],
   "a": "40.9^\\circ"
  },
  {
   "q": "A ball with velocity $(4\\mathbf i - 3\\mathbf j)$ m s$^{-1}$ hits a smooth wall lying along the $x$-axis, with $e = \\frac23$. Find its velocity after impact.",
   "steps": [
    "\\text{The } \\mathbf i \\text{ component, along the wall, is unchanged: } 4",
    "\\text{The } \\mathbf j \\text{ component reverses and is multiplied by } \\tfrac23 \\text{, giving } 2",
    "4\\mathbf i + 2\\mathbf j"
   ],
   "a": "(4\\mathbf i + 2\\mathbf j)\\text{ m s}^{-1}"
  }
 ]
});
