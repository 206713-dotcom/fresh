/* Elements lecture: Constant acceleration (Pearson Edexcel 9MA0, Mechanics Year 1 · Ch 9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-kinematics",
 "viz": [
  "plot",
  {
   "f": [
    "2+2x"
   ],
   "x": [
    0,
    5
   ],
   "y": [
    0,
    14
   ],
   "sx": 1,
   "sy": 2,
   "xl": "t",
   "yl": "v",
   "shade": [
    0,
    0,
    4
   ]
  }
 ],
 "iv": {
  "3": [
   "plot",
   {
    "f": [
     "14.7x-4.9x^2"
    ],
    "x": [
     0,
     3.2
    ],
    "y": [
     0,
     13
    ],
    "sx": 0.5,
    "sy": 2,
    "xl": "t",
    "yl": "h",
    "pts": [
     [
      1.5,
      11.025,
      "top: v = 0"
     ]
    ]
   }
  ]
 },
 "hook": "When acceleration is constant, five quantities describe the motion completely: displacement, starting velocity, final velocity, acceleration and time. Five equations link them, and choosing the right one is the whole skill.",
 "ideas": [
  "The suvat equations each leave out one of the five quantities. Learn them in a list: v equals u plus a t, s equals u t plus a half a t squared, v squared equals u squared plus two a s, s equals u plus v over two times t, and s equals v t minus a half a t squared.",
  "Write down s, u, v, a and t, fill in the three you know, and mark the one you want. Then pick the equation that does not contain the fifth.",
  "On a velocity–time graph, the gradient is the acceleration and the area under the graph is the displacement. For straight-line graphs, the areas are trapezia.",
  "Under gravity alone, the acceleration is nine point eight metres per second squared downwards. Choose up or down as positive at the start and stick to it, signs included."
 ],
 "examples": [
  {
   "q": "A car accelerates uniformly from $5$ m s$^{-1}$ to $25$ m s$^{-1}$ in $8$ s. Find the acceleration and the distance travelled.",
   "steps": [
    "a = \\dfrac{25 - 5}{8} = 2.5 \\text{ m s}^{-2}",
    "s = \\dfrac{(5 + 25) \\times 8}{2} = 120 \\text{ m}"
   ],
   "a": "2.5\\text{ m s}^{-2},\\ 120\\text{ m}"
  },
  {
   "q": "A ball is thrown vertically upwards at $14.7$ m s$^{-1}$. Find its greatest height and the time it takes to get there.",
   "steps": [
    "v^2 = u^2 + 2as: \\ 0 = 14.7^2 - 2(9.8)s \\Rightarrow s = 11.025",
    "\\text{greatest height } 11.0 \\text{ m}",
    "v = u + at: \\ 0 = 14.7 - 9.8t \\Rightarrow t = 1.5 \\text{ s}"
   ],
   "a": "11.0\\text{ m},\\ 1.5\\text{ s}"
  },
  {
   "q": "A train slows uniformly from $30$ m s$^{-1}$ to rest over $450$ m. Find the deceleration.",
   "steps": [
    "v^2 = u^2 + 2as: \\ 0 = 900 + 2a(450)",
    "a = -1 \\text{ m s}^{-2}",
    "\\text{The deceleration is } 1 \\text{ m s}^{-2}"
   ],
   "a": "1\\text{ m s}^{-2}"
  }
 ]
});
