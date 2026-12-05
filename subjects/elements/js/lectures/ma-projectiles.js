/* Elements lecture: Projectiles (Pearson Edexcel 9MA0, Mechanics Year 2 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-projectiles",
 "viz": [
  "proj",
  {
   "u": 20,
   "a": 50
  }
 ],
 "hook": "A ball, a stone or a long jumper in flight all follow the same kind of path. Split the motion into horizontal and vertical parts, and two simple sets of equations describe it completely.",
 "ideas": [
  "Horizontally there is no force, so the velocity stays at u cos alpha. Vertically, gravity gives an acceleration of g downwards, starting from u sine alpha. Treat the two directions separately.",
  "On level ground, the time of flight is two u sine alpha over g, the greatest height is u squared sine squared alpha over two g, and the range is u squared sine two alpha over g. Know how to derive them, not just quote them.",
  "Eliminating time between the two directions shows that the path is a parabola, with y equal to x tan alpha minus a term in x squared.",
  "At the highest point the vertical velocity is zero, so the speed there is just the horizontal velocity, u cos alpha."
 ],
 "examples": [
  {
   "q": "A ball is kicked at $20$ m s$^{-1}$ at $30^\\circ$ above level ground. Find the time of flight and the range.",
   "steps": [
    "u_x = 20\\cos 30^\\circ = 17.32,\\quad u_y = 20\\sin 30^\\circ = 10",
    "y = 0: \\ 10t - 4.9t^2 = 0 \\Rightarrow t = 2.04 \\text{ s}",
    "\\text{range} = 17.32 \\times 2.04 = 35.3 \\text{ m}"
   ],
   "a": "2.04\\text{ s},\\ 35.3\\text{ m}"
  },
  {
   "q": "For the same kick, find the greatest height.",
   "steps": [
    "v_y = 0: \\ 0 = 10^2 - 2(9.8)h",
    "h = \\dfrac{100}{19.6} = 5.10 \\text{ m}"
   ],
   "a": "5.10\\text{ m}"
  },
  {
   "q": "A stone is thrown horizontally at $15$ m s$^{-1}$ from the top of a cliff $40$ m high. How far from the foot of the cliff does it land?",
   "steps": [
    "40 = \\tfrac12(9.8)t^2 \\Rightarrow t = 2.857 \\text{ s}",
    "x = 15 \\times 2.857 = 42.9 \\text{ m}"
   ],
   "a": "42.9\\text{ m}"
  }
 ]
});
