/* Elements lecture: Matrix algebra (Pearson Edexcel 9FM0, Further Pure 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-matrix",
 "viz": [
  "grid",
  {
   "M": [
    [
     3,
     1
    ],
    [
     0,
     2
    ]
   ]
  }
 ],
 "hook": "An eigenvector is a direction a matrix only stretches, never turns. Finding eigenvalues and eigenvectors lets you diagonalise a matrix, which makes its powers easy and its behaviour clear.",
 "ideas": [
  "If M v equals lambda v, then v is an eigenvector and lambda its eigenvalue. Find the eigenvalues from the characteristic equation, the determinant of M minus lambda I equal to zero, then find an eigenvector for each.",
  "Put the eigenvectors as the columns of P and the eigenvalues down the diagonal of D, in the same order. Then M equals P D P inverse, and M to the n equals P D to the n P inverse, where D to the n just raises each diagonal entry to the power n.",
  "A symmetric matrix has perpendicular eigenvectors. Scale them to unit length and P becomes orthogonal, so its inverse is simply its transpose.",
  "The Cayley–Hamilton theorem says every matrix satisfies its own characteristic equation. Rearranged, it gives the inverse and high powers of the matrix in terms of lower ones."
 ],
 "examples": [
  {
   "q": "Find the eigenvalues and eigenvectors of $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$.",
   "steps": [
    "(4 - \\lambda)(3 - \\lambda) - 2 = 0 \\Rightarrow \\lambda^2 - 7\\lambda + 10 = 0",
    "\\lambda = 2 \\text{ or } 5",
    "\\lambda = 5: \\ \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix};\\quad \\lambda = 2: \\ \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}"
   ],
   "a": "\\lambda = 2,\\ 5"
  },
  {
   "q": "Use the Cayley–Hamilton theorem to write $M^{-1}$ in terms of $M$ and $I$, for $M = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$.",
   "steps": [
    "M^2 - 7M + 10I = 0",
    "M(7I - M) = 10I",
    "M^{-1} = \\tfrac{1}{10}(7I - M)"
   ],
   "a": "\\tfrac1{10}(7I - M)"
  },
  {
   "q": "The columns of $P$ are orthonormal eigenvectors of a symmetric matrix. Explain why $P^{-1} = P^{\\mathrm T}$.",
   "steps": [
    "\\text{The columns are perpendicular unit vectors}",
    "P^{\\mathrm T}P = I \\text{, because each dot product is } 0 \\text{ or } 1",
    "\\text{So } P^{-1} = P^{\\mathrm T}"
   ],
   "a": "P^{-1} = P^{\\mathrm T}"
  }
 ]
});
