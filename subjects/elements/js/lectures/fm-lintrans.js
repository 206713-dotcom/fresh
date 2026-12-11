/* Elements lecture: Linear transformations (Pearson Edexcel 9FM0, Core Pure 1 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-lintrans",
 "viz": [
  "grid",
  {
   "M": [
    [
     0,
     -1
    ],
    [
     1,
     0
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "grid",
   {
    "M": [
     [
      2,
      1
     ],
     [
      0,
      1
     ]
    ]
   }
  ],
  "2": [
   "grid",
   {
    "M": [
     [
      1,
      1
     ],
     [
      0,
      -1.5
     ]
    ]
   }
  ],
  "4": [
   "grid",
   {
    "M": [
     [
      1,
      0.8
     ],
     [
      0,
      1
     ]
    ]
   }
  ]
 },
 "hook": "Every two by two matrix is a transformation of the plane: rotations, reflections, enlargements, stretches and shears. Seeing matrices as movements makes their algebra make sense.",
 "ideas": [
  "The columns of a matrix tell you where the unit vectors go. The first column is the image of i, and the second is the image of j. That is the quickest way to write down a matrix for a transformation.",
  "An anticlockwise rotation by theta about the origin has cos theta, minus sine theta on the top row, and sine theta, cos theta on the bottom.",
  "The determinant is the area scale factor. A determinant of three triples every area. A negative determinant also flips the shape over, reversing its orientation.",
  "M N means apply N first, then M, because the matrix nearest the vector acts first.",
  "An invariant point does not move: M times x equals x. An invariant line maps onto itself, though points on it may slide along it."
 ],
 "examples": [
  {
   "q": "Find the matrix for a rotation of $90^\\circ$ anticlockwise about the origin, and the image of $(3, 1)$.",
   "steps": [
    "\\begin{pmatrix} \\cos 90^\\circ & -\\sin 90^\\circ \\\\ \\sin 90^\\circ & \\cos 90^\\circ \\end{pmatrix} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}",
    "\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 3 \\end{pmatrix}"
   ],
   "a": "(-1, 3)"
  },
  {
   "q": "A triangle of area $5$ is transformed by $\\begin{pmatrix} 3 & 1 \\\\ -2 & 4 \\end{pmatrix}$. Find the area of the image.",
   "steps": [
    "\\det = 12 + 2 = 14",
    "\\text{area} = 14 \\times 5 = 70"
   ],
   "a": "70"
  },
  {
   "q": "Find the line of invariant points of $\\begin{pmatrix} 3 & -2 \\\\ 1 & 0 \\end{pmatrix}$.",
   "steps": [
    "3x - 2y = x \\text{ and } x = y",
    "\\text{Both give } y = x",
    "\\text{Every point on } y = x \\text{ is invariant}"
   ],
   "a": "y = x"
  }
 ]
});
