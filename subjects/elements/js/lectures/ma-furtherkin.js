/* Elements lecture: Further kinematics (Pearson Edexcel 9MA0, Mechanics Year 2 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-furtherkin",
 "viz": [
  "plot",
  {
   "x": [
    0,
    14
   ],
   "y": [
    0,
    6
   ],
   "sx": 2,
   "sy": 1,
   "par": [
    {
     "x": "2t",
     "y": "3t-0.5*t^2",
     "t": [
      0,
      6
     ]
    }
   ],
   "pts": [
    [
     0,
     0,
     "t = 0"
    ],
    [
     6,
     4.5,
     "t = 3"
    ],
    [
     12,
     0,
     "t = 6"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "vec",
   {
    "v": [
     [
      4,
      2,
      "ut"
     ],
     [
      -1,
      -2,
      "½at²"
     ]
    ],
    "sum": true,
    "rl": "displacement"
   }
  ]
 },
 "hook": "Motion in two dimensions is just two lots of one-dimensional motion side by side. Vectors keep them together, with constant-acceleration formulae for steady forces and calculus for everything else.",
 "ideas": [
  "With constant acceleration, the suvat equations work with vectors: v equals u plus a t, and the position is the starting position plus u t plus a half a t squared.",
  "When the position is a function of time, differentiate each component to get the velocity, and again to get the acceleration.",
  "Going the other way, integrate each component, and remember that the constant of integration is now a vector, found from the starting conditions.",
  "The speed is the magnitude of the velocity vector. The direction of motion is the direction of the velocity, which you can describe with an angle from a sketch."
 ],
 "examples": [
  {
   "q": "A particle starts at $(2\\mathbf i - \\mathbf j)$ m with velocity $(3\\mathbf i + 4\\mathbf j)$ m s$^{-1}$ and constant acceleration $(-\\mathbf i + 2\\mathbf j)$ m s$^{-2}$. Find its position after $2$ s.",
   "steps": [
    "\\mathbf r = \\mathbf r_0 + \\mathbf ut + \\tfrac12\\mathbf at^2",
    "= (2\\mathbf i - \\mathbf j) + 2(3\\mathbf i + 4\\mathbf j) + 2(-\\mathbf i + 2\\mathbf j)",
    "= 6\\mathbf i + 11\\mathbf j"
   ],
   "a": "(6\\mathbf i + 11\\mathbf j)\\text{ m}"
  },
  {
   "q": "$\\mathbf r = t^2\\mathbf i + (4t - t^3)\\mathbf j$. Find the velocity and the speed when $t = 2$.",
   "steps": [
    "\\mathbf v = 2t\\mathbf i + (4 - 3t^2)\\mathbf j",
    "t = 2: \\ \\mathbf v = 4\\mathbf i - 8\\mathbf j",
    "\\text{speed} = \\sqrt{16 + 64} = 8.94 \\text{ m s}^{-1}"
   ],
   "a": "4\\mathbf i - 8\\mathbf j,\\ 8.94\\text{ m s}^{-1}"
  },
  {
   "q": "A particle starts from rest with acceleration $\\mathbf a = 6t\\mathbf i - 2\\mathbf j$. Find $\\mathbf v$ when $t = 3$.",
   "steps": [
    "\\mathbf v = 3t^2\\mathbf i - 2t\\mathbf j + \\mathbf c",
    "\\mathbf v = \\mathbf 0 \\text{ at } t = 0 \\Rightarrow \\mathbf c = \\mathbf 0",
    "t = 3: \\ \\mathbf v = 27\\mathbf i - 6\\mathbf j"
   ],
   "a": "27\\mathbf i - 6\\mathbf j"
  }
 ]
});
