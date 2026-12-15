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
  "1": [
   "grid",
   {
    "M": [
     [
      0,
      1
     ],
     [
      1,
      0
     ]
    ]
   }
  ],
  "3": [
   "grid",
   {
    "M": [
     [
      2,
      0
     ],
     [
      0,
      1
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
      1
     ],
     [
      0,
      -1.5
     ]
    ]
   }
  ],
  "6": [
   "solid",
   {
    "kind": "cuboid"
   }
  ],
  "7": [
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
  ],
  "8": [
   "grid",
   {
    "M": [
     [
      2,
      1
     ],
     [
      1,
      2
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to see every matrix as a movement of the plane. And by the end, you'll be able to write down the matrix for a reflection, rotation, stretch or enlargement in seconds, and find the lines a transformation leaves in place. Have a look at this grid. When a matrix acts on it, the gridlines stay straight and evenly spaced, and the origin doesn't move. That's what makes a transformation linear. So everything about it is decided by where just two arrows end up.",
 "ideas": [
  "So how do you find the matrix for a transformation? Well, follow the unit vectors. The image of i, the arrow one unit along, is the first column. The image of j, the arrow one unit up, is the second column. In three dimensions, the image of k is the third column. That's it: draw where those arrows go, and read off the matrix.",
  "Let's use that on reflections. Reflect in the x axis, and i stays put while j flips to minus j. So the matrix is one, nought, nought, minus one. Reflect in the line y equals x, and i and j swap places, giving nought, one, one, nought. For y equals minus x, they swap and change sign as well. You don't need to memorise these; just follow i and j.",
  "What about a rotation? Turn i anticlockwise by theta, and it lands at cos theta, sine theta. That's the first column. Turn j by the same angle, and it lands at minus sine theta, cos theta. So the matrix has cos theta, minus sine theta on top, and sine theta, cos theta below. Watch the direction: a clockwise turn means using minus theta.",
  "Enlargements and stretches are even simpler. An enlargement about the origin, scale factor k, multiplies everything by k, so it's k times the identity. A stretch parallel to the x axis only scales the x coordinate, so the matrix is a, nought, nought, one. A stretch parallel to the y axis scales y instead. And a negative k is still an enlargement; it just sends points through the origin to the other side.",
  "So what does the determinant mean here? It's the area scale factor. Have a look at the yellow square: its area gets multiplied by the determinant. A determinant of three triples every area. And if the determinant is negative, the shape has also been flipped over, so its orientation is reversed. Take the size of the determinant for the area, and its sign for the flip.",
  "Now, combining transformations. If you apply N first and then M, the single matrix is M times N. That feels backwards at first. But the vector sits on the right, so N touches it first: M times N times x is M acting on N x. So read a product from right to left.",
  "In three dimensions, the exam keeps it simple. Reflections are in one of the planes x equals nought, y equals nought or z equals nought, and each one just changes the sign of one coordinate. Rotations are about one of the axes, and that axis's coordinate stays the same. So a rotation about the z axis is the two by two rotation, with a one added in the corner. Careful with the y axis: there the minus sign moves to the bottom left. And a three by three determinant is the volume scale factor.",
  "Which points don't move at all? An invariant point satisfies M times x equals x. Write that out as two equations and solve them. Often you get a whole line of invariant points, because both equations turn out to be the same. And here's a difference worth knowing: an invariant line maps onto itself, but its points can slide along it.",
  "So how do you find invariant lines? Take a general point on y equals m x plus c, that's x, m x plus c. Apply the matrix to get its image. For the line to be invariant, the image must lie on the same line, for every x. So compare the coefficients of x and the constants, and solve for m and c. Lines through the origin are the ones with c equal to zero."
 ],
 "trap": "In M N, the transformation N happens first. Read a product of matrices from right to left.",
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
   "q": "$S$ is a reflection in $y = x$ and $R$ is a rotation of $90^\\circ$ anticlockwise about $O$. Find the matrix for $S$ followed by $R$, and describe it as a single transformation.",
   "steps": [
    "S \\text{ first, so the matrix is } RS",
    "\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}",
    "\\text{A reflection in the } y\\text{-axis}"
   ],
   "a": "\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}",
   "say": [
    "S happens first, so it goes on the right: the matrix is R times S.",
    "Multiply rows by columns: minus one, nought, nought, one.",
    "That sends i to minus i and keeps j, so it's a reflection in the y axis."
   ]
  },
  {
   "q": "Find the image of $(2, 1, 3)$ under a rotation of $90^\\circ$ about the $z$-axis, anticlockwise when viewed from above.",
   "steps": [
    "\\begin{pmatrix} \\cos 90^\\circ & -\\sin 90^\\circ & 0 \\\\ \\sin 90^\\circ & \\cos 90^\\circ & 0 \\\\ 0 & 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 0 & -1 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}",
    "\\begin{pmatrix} 0 & -1 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ 1 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 2 \\\\ 3 \\end{pmatrix}"
   ],
   "a": "(-1, 2, 3)",
   "say": [
    "Put ninety degrees into the rotation about the z axis. The z coordinate is left alone.",
    "Multiply: the point goes to minus one, two, three. Its height hasn't changed."
   ]
  },
  {
   "q": "Find the line of invariant points of $\\begin{pmatrix} 3 & -2 \\\\ 1 & 0 \\end{pmatrix}$.",
   "steps": [
    "3x - 2y = x \\text{ and } x = y",
    "\\text{Both give } y = x",
    "\\text{Every point on } y = x \\text{ is invariant}"
   ],
   "a": "y = x"
  },
  {
   "q": "Find the invariant lines of the transformation with matrix $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$.",
   "steps": [
    "\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\begin{pmatrix} x \\\\ mx + c \\end{pmatrix} = \\begin{pmatrix} (2 + m)x + c \\\\ (1 + 2m)x + 2c \\end{pmatrix}",
    "(1 + 2m)x + 2c = m\\left[(2 + m)x + c\\right] + c",
    "x: \\ 1 + 2m = 2m + m^2 \\Rightarrow m = \\pm 1",
    "\\text{constants: } 2c = mc + c \\Rightarrow c(1 - m) = 0",
    "m = 1: \\text{ any } c;\\quad m = -1: \\ c = 0"
   ],
   "a": "y = x + c \\text{ for every } c, \\text{ and } y = -x",
   "say": [
    "Map a general point on y equals m x plus c.",
    "The image must lie on the same line, so its y coordinate is m times its x coordinate, plus c.",
    "Compare the x terms: m squared is one, so m is one or minus one.",
    "Compare the constants: c times one minus m is zero.",
    "So when m is one, any c works, and when m is minus one, c must be zero."
   ]
  },
  {
   "q": "A triangle of area $5$ is transformed by $\\begin{pmatrix} 3 & 1 \\\\ -2 & 4 \\end{pmatrix}$. Find the area of the image.",
   "steps": [
    "\\det = 12 + 2 = 14",
    "\\text{area} = 14 \\times 5 = 70"
   ],
   "a": "70"
  }
 ]
});
