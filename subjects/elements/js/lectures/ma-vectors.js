/* Elements lecture: Vectors (Pearson Edexcel 9MA0, Pure Year 1 · Ch 11). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-vectors",
 "viz": [
  "vec",
  {
   "v": [
    [
     3,
     4,
     "a"
    ]
   ],
   "r": 5
  }
 ],
 "iv": {
  "3": [
   "vec",
   {
    "v": [
     [
      2,
      1,
      "a"
     ],
     [
      3,
      -1,
      "b"
     ]
    ],
    "sum": true,
    "rl": "a + b"
   }
  ],
  "4": [
   "vec",
   {
    "v": [
     [
      4,
      3,
      "v"
     ]
    ],
    "r": 5
   }
  ]
 },
 "hook": "Vectors describe anything with a size and a direction: a displacement, a velocity, a force. This lecture works with them in i, j form, finds magnitudes and directions, and uses them to prove geometric facts.",
 "ideas": [
  "The magnitude of a i plus b j is the square root of a squared plus b squared. For the direction, find an angle with tan equals b over a, then use a sketch to see which quadrant the vector is in.",
  "A unit vector has length one. Divide a vector by its own magnitude to get the unit vector in the same direction.",
  "The vector from A to B is b minus a, and the distance between A and B is the magnitude of that vector.",
  "Parallel vectors are multiples of each other. In geometry problems, write everything in terms of two non-parallel vectors, then compare the coefficients of each.",
  "Velocity is a vector; speed is its magnitude, and has no direction. Position after time t is the starting position plus t times the velocity, when the velocity is constant."
 ],
 "examples": [
  {
   "q": "Find the magnitude of $\\mathbf a = 5\\mathbf i - 12\\mathbf j$ and the angle it makes with $\\mathbf i$.",
   "steps": [
    "|\\mathbf a| = \\sqrt{25 + 144} = 13",
    "\\tan\\theta = \\dfrac{12}{5} \\Rightarrow \\theta = 67.4^\\circ",
    "\\text{Below } \\mathbf i \\text{, because the } \\mathbf j \\text{ part is negative}"
   ],
   "a": "13,\\ 67.4^\\circ \\text{ below } \\mathbf i"
  },
  {
   "q": "Find a unit vector in the direction of $3\\mathbf i + 4\\mathbf j$.",
   "steps": [
    "|3\\mathbf i + 4\\mathbf j| = 5",
    "\\hat{\\mathbf a} = \\tfrac15(3\\mathbf i + 4\\mathbf j) = 0.6\\mathbf i + 0.8\\mathbf j"
   ],
   "a": "0.6\\mathbf i + 0.8\\mathbf j"
  },
  {
   "q": "A boat starts at the origin with constant velocity $(6\\mathbf i + 8\\mathbf j)$ m s$^{-1}$. Find its speed and its position after $5$ s.",
   "steps": [
    "\\text{speed} = \\sqrt{6^2 + 8^2} = 10 \\text{ m s}^{-1}",
    "\\mathbf r = 5(6\\mathbf i + 8\\mathbf j) = 30\\mathbf i + 40\\mathbf j"
   ],
   "a": "10 \\text{ m s}^{-1},\\ 30\\mathbf i + 40\\mathbf j"
  }
 ]
});
