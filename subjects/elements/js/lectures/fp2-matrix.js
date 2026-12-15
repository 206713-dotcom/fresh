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
 "hook": "So today, we're going to find the special directions of a matrix: the vectors it only stretches, without turning. And by the end, you'll be able to use them to raise a matrix to a huge power, and to find its inverse, with very little work. Here's where they turn up. Google's original PageRank, which ranked web pages, was built on an eigenvector of a gigantic matrix. And engineers use eigenvalues to find the frequencies at which a bridge or a building will shake.",
 "ideas": [
  "So what's an eigenvector? It's a vector that the matrix sends along its own line. M v equals lambda v, so v is just stretched by the scale factor lambda, the eigenvalue. Have a look at the grid: most vectors get turned, but along the eigenvectors, things only stretch. To find them, solve the determinant of M minus lambda I equals nought for lambda. Then, for each lambda, solve M minus lambda I, times v, equals the zero vector.",
  "That equation, the determinant of M minus lambda I equals nought, is called the characteristic equation. For a two by two matrix, it's a quadratic. For a three by three matrix, it's a cubic, so expect up to three eigenvalues. Expanding the determinant along a row with zeros in it saves a lot of work. And here's a handy check: the eigenvalues add up to the sum of the leading diagonal.",
  "Things aren't always so tidy. A repeated eigenvalue might only give one independent eigenvector, and then you can't make a full set. And a real matrix can have complex eigenvalues. They come in conjugate pairs, and their eigenvectors are complex too. A rotation is the classic example: no real vector stays on its own line.",
  "An eigenvector isn't unique. Any multiple of it works just as well. So sometimes you're asked for a normalised one, with length one. Just divide the vector by its modulus. For example, two, one becomes two over root five, one over root five.",
  "Now the big idea. Put the eigenvectors as the columns of a matrix P, and the eigenvalues down the diagonal of D, in the same order. Then P inverse M P equals D. So the matrix is diagonal, when you look at it in the right directions. Rearranged, M equals P D P inverse. That makes powers easy: M to the n is P D to the n P inverse, and D to the n just raises each diagonal entry to the power n.",
  "Symmetric matrices are especially nice. Their eigenvectors for different eigenvalues are always perpendicular. So normalise them, and the columns of P are perpendicular unit vectors. Then P transpose P is I, so P inverse is just P transpose. That's orthogonal diagonalisation, and it saves you from finding an inverse.",
  "Finally, the Cayley Hamilton theorem. Every matrix satisfies its own characteristic equation. So if the characteristic equation is lambda squared minus seven lambda plus ten equals nought, then M squared minus seven M plus ten I is the zero matrix. Multiply through by M inverse, and you've got the inverse in terms of M and I. Or multiply by M, to write high powers in terms of lower ones."
 ],
 "trap": "Keep the columns of P and the diagonal of D in the same order: the first column of P must be the eigenvector for the first eigenvalue in D.",
 "examples": [
  {
   "q": "$M = \\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 4 \\\\ 0 & 4 & -3 \\end{pmatrix}$. Find an orthogonal matrix $P$ and a diagonal matrix $D$ with $P^{\\mathrm T}MP = D$.",
   "steps": [
    "\\det(M - \\lambda I) = (2 - \\lambda)\\left[(3 - \\lambda)(-3 - \\lambda) - 16\\right] = (2 - \\lambda)(\\lambda^2 - 25)",
    "\\lambda = 2,\\ 5,\\ -5",
    "\\lambda = 2: \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix};\\quad \\lambda = 5: \\begin{pmatrix} 0 \\\\ 2 \\\\ 1 \\end{pmatrix};\\quad \\lambda = -5: \\begin{pmatrix} 0 \\\\ 1 \\\\ -2 \\end{pmatrix}",
    "P = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\frac{2}{\\sqrt5} & \\frac{1}{\\sqrt5} \\\\ 0 & \\frac{1}{\\sqrt5} & -\\frac{2}{\\sqrt5} \\end{pmatrix},\\quad D = \\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 5 & 0 \\\\ 0 & 0 & -5 \\end{pmatrix}"
   ],
   "a": "D = \\text{diag}(2, 5, -5)",
   "say": [
    "Expand the determinant along the first row, which has two zeros.",
    "So the eigenvalues are two, five and minus five. They add to two, the sum of the diagonal.",
    "Solve for each eigenvector. Check: they're perpendicular to each other.",
    "Normalise each one, and put them in P, in the same order as D."
   ]
  },
  {
   "q": "For $M = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$, find $P$ and $D$ with $P^{-1}MP = D$, and check it.",
   "steps": [
    "\\lambda = 5: \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix};\\quad \\lambda = 2: \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}",
    "P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix},\\quad P^{-1} = \\tfrac13\\begin{pmatrix} 2 & 1 \\\\ 1 & -1 \\end{pmatrix}",
    "P^{-1}MP = \\tfrac13\\begin{pmatrix} 2 & 1 \\\\ 1 & -1 \\end{pmatrix}\\begin{pmatrix} 5 & 2 \\\\ 5 & -4 \\end{pmatrix} = \\begin{pmatrix} 5 & 0 \\\\ 0 & 2 \\end{pmatrix}"
   ],
   "a": "P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix},\\ D = \\begin{pmatrix} 5 & 0 \\\\ 0 & 2 \\end{pmatrix}",
   "say": [
    "Use the eigenvalues and eigenvectors from before.",
    "Put the eigenvectors in as columns, and find the inverse.",
    "Multiply out: the result is diagonal, with five and two in the same order as the columns."
   ]
  },
  {
   "q": "Find the eigenvalues of $\\begin{pmatrix} 1 & -2 \\\\ 2 & 1 \\end{pmatrix}$, and an eigenvector for one of them.",
   "steps": [
    "(1 - \\lambda)^2 + 4 = 0 \\Rightarrow \\lambda = 1 \\pm 2i",
    "\\lambda = 1 + 2i: \\ \\begin{pmatrix} -2i & -2 \\\\ 2 & -2i \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\mathbf 0 \\Rightarrow y = -ix",
    "\\begin{pmatrix} 1 \\\\ -i \\end{pmatrix}"
   ],
   "a": "1 \\pm 2i;\\ \\begin{pmatrix} 1 \\\\ -i \\end{pmatrix}",
   "say": [
    "The characteristic equation has no real roots: one plus or minus two i, a conjugate pair.",
    "Put in one plus two i, and the first row gives y equals minus i x.",
    "So one, minus i, is an eigenvector."
   ]
  },
  {
   "q": "Show that $\\begin{pmatrix} 3 & 1 \\\\ -1 & 1 \\end{pmatrix}$ has a repeated eigenvalue and cannot be diagonalised.",
   "steps": [
    "(3 - \\lambda)(1 - \\lambda) + 1 = \\lambda^2 - 4\\lambda + 4 = (\\lambda - 2)^2",
    "\\lambda = 2: \\ \\begin{pmatrix} 1 & 1 \\\\ -1 & -1 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\mathbf 0 \\Rightarrow y = -x",
    "\\text{Only one independent eigenvector, } \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix} \\text{, so no invertible } P"
   ],
   "a": "\\lambda = 2 \\text{ (repeated); not diagonalisable}",
   "say": [
    "The characteristic equation is a perfect square, so two is repeated.",
    "Every eigenvector is a multiple of one, minus one.",
    "P needs two independent columns, so it can't be made."
   ]
  },
  {
   "q": "Use the Cayley–Hamilton theorem to find $M^{-1}$ for $M = \\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 4 \\\\ 0 & 4 & -3 \\end{pmatrix}$, given that $M^2 = \\begin{pmatrix} 4 & 0 & 0 \\\\ 0 & 25 & 0 \\\\ 0 & 0 & 25 \\end{pmatrix}$.",
   "steps": [
    "(2 - \\lambda)(\\lambda^2 - 25) = 0 \\Rightarrow \\lambda^3 - 2\\lambda^2 - 25\\lambda + 50 = 0",
    "M^3 - 2M^2 - 25M + 50I = 0 \\Rightarrow M^{-1} = \\tfrac{1}{50}\\left(-M^2 + 2M + 25I\\right)",
    "M^{-1} = \\tfrac{1}{50}\\begin{pmatrix} 25 & 0 & 0 \\\\ 0 & 6 & 8 \\\\ 0 & 8 & -6 \\end{pmatrix}"
   ],
   "a": "\\tfrac{1}{50}\\begin{pmatrix} 25 & 0 & 0 \\\\ 0 & 6 & 8 \\\\ 0 & 8 & -6 \\end{pmatrix}",
   "say": [
    "Expand the characteristic equation into a cubic.",
    "M satisfies it. Multiply through by M inverse, and rearrange.",
    "Put in M squared, M and I."
   ]
  },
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
