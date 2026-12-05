/* Elements lecture: Matrices (Pearson Edexcel 9FM0, Core Pure 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-matrices",
 "viz": [
  "grid",
  {
   "M": [
    [
     2,
     1
    ],
    [
     1,
     1
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "grid",
   {
    "M": [
     [
      1,
      2
     ],
     [
      0.5,
      1
     ]
    ]
   }
  ],
  "4": [
   "solid",
   {
    "kind": "cuboid"
   }
  ]
 },
 "hook": "A matrix is a rectangle of numbers that acts as a single object. You can add, multiply and invert matrices, and they solve whole systems of equations at once.",
 "ideas": [
  "To multiply matrices, take each row of the first with each column of the second, multiplying pairs and adding. Order matters: A B is usually not B A.",
  "The determinant of a two by two matrix is a d minus b c. To invert it, swap a and d, change the signs of b and c, and divide by the determinant.",
  "If the determinant is zero, the matrix is singular. It squashes the plane flat, so nothing can undo it: there is no inverse.",
  "The inverse of a product reverses the order: the inverse of A B is B inverse times A inverse, like taking off socks and shoes in the opposite order to putting them on.",
  "Three linear equations in three unknowns are three planes. They can meet at a single point, a unique solution; in a line, infinitely many; or not at all, with no solution."
 ],
 "examples": [
  {
   "q": "Find the inverse of $\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$.",
   "steps": [
    "\\det = 3 \\times 2 - 1 \\times 5 = 1",
    "\\text{inverse} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}"
   ],
   "a": "\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}"
  },
  {
   "q": "Find the values of $k$ for which $\\begin{pmatrix} k & 4 \\\\ 3 & k + 1 \\end{pmatrix}$ is singular.",
   "steps": [
    "k(k + 1) - 12 = 0",
    "k^2 + k - 12 = 0 \\Rightarrow (k + 4)(k - 3) = 0",
    "k = -4 \\text{ or } k = 3"
   ],
   "a": "k = -4,\\ 3"
  },
  {
   "q": "$A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & 0 \\\\ 1 & 1 \\end{pmatrix}$. Find $AB$ and $BA$.",
   "steps": [
    "AB = \\begin{pmatrix} 4 & 2 \\\\ 1 & 1 \\end{pmatrix}",
    "BA = \\begin{pmatrix} 2 & 4 \\\\ 1 & 3 \\end{pmatrix}",
    "AB \\ne BA"
   ],
   "a": "AB \\ne BA"
  }
 ]
});
