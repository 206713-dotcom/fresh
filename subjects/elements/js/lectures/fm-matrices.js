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
   "solid",
   {
    "kind": "cuboid"
   }
  ],
  "5": [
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
  "9": [
   "solid",
   {
    "kind": "cuboid"
   }
  ],
  "10": [
   "solid",
   {
    "kind": "prism"
   }
  ]
 },
 "hook": "So today, we're going to treat a whole grid of numbers as one single object. And by the end, you'll be able to solve three equations in three unknowns in one go, and say what's happening geometrically when they can't be solved. The word matrix was coined by James Joseph Sylvester in 1850. His friend Arthur Cayley then worked out the rules for multiplying and inverting them. Those rules are what we'll build today.",
 "ideas": [
  "So what can you actually do with a matrix? Well, matrices of the same size add and subtract entry by entry, just as you'd hope. Multiplying by a number, a scalar, multiplies every entry. But multiplying two matrices needs them to fit together. The first must have as many columns as the second has rows; we say they're conformable. So a two by three matrix times a three by one matrix works, and gives a two by one matrix.",
  "So how does matrix multiplication work? Take a row of the first matrix and a column of the second. Multiply them pair by pair, and add up. That single number goes in the matching row and column of the answer. Here's the surprising part. A B is usually not the same as B A. Order really matters, so never swap matrices around without a reason.",
  "Numbers have zero and one, and matrices have them too. The zero matrix, O, is full of zeros, and adding it changes nothing. The identity matrix, I, has ones down the leading diagonal and zeros everywhere else. Multiply any matrix by I, on either side, and you get the same matrix back. Have a look: the identity leaves the grid exactly where it is.",
  "Now the determinant, starting with two by two. For the matrix a, b, c, d, the determinant is a d minus b c. To invert it, swap a and d, change the signs of b and c, and divide by the determinant. Want to check? Multiply the matrix by your inverse, and you should get the identity. That's a quick way to catch a slip in an exam.",
  "So what about a three by three determinant? We break it into two by two ones. Go along the top row. Take the first entry, times the two by two determinant left when you cover its row and column. Then subtract the second entry times its little determinant, and add the third. The signs go plus, minus, plus. That middle minus sign is the one that catches people out.",
  "What if the determinant is zero? Then the matrix is singular, and it has no inverse. Have a look at the grid: the whole plane gets squashed flat onto a line. Once two different points land in the same place, nothing can undo it. If the determinant isn't zero, the matrix is non-singular, and it has exactly one inverse.",
  "Inverting a three by three matrix takes four steps, so let's go slowly. First, find the minor of every entry: the two by two determinant you get by covering its row and column. Second, change the signs in a chessboard pattern, plus, minus, plus, to get the cofactors. Third, transpose, swapping rows and columns; that gives the adjugate. Finally, divide by the determinant. Your calculator can check the answer, but you need to be able to show the method.",
  "What's the inverse of a product? The inverse of A B is B inverse times A inverse. The order flips. Think of putting on socks and then shoes. To undo it, the shoes come off first, then the socks.",
  "Here's where it all pays off. Three equations in x, y and z can be written as one matrix equation: A times the column x, y, z equals the column of right-hand sides, b. If the determinant of A isn't zero, multiply both sides on the left by A inverse. Then x, y and z drop out in one line. Remember it's A inverse times b, in that order. The other way round wouldn't even be conformable.",
  "So what does a solution look like? Each equation in three unknowns is a plane in space. If the three planes meet at a single point, there's one unique solution. That happens exactly when the determinant isn't zero. If the determinant is zero, there's either no solution, or infinitely many.",
  "So how do we tell those apart? Eliminate one variable and compare the equations you get. If they agree, the system is consistent: the three planes share a whole line, like the pages of a book. That's called a sheaf. If they contradict each other, it's inconsistent. Then the planes might form a triangular prism, each pair meeting in a line, but never all three together. Or some of them might be parallel, so they never meet at all."
 ],
 "trap": "The inverse of A B reverses the order: it's B inverse times A inverse. Writing A inverse times B inverse is the classic slip.",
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
   "q": "Find the determinant of $\\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & 3 & -1 \\\\ 0 & 2 & 4 \\end{pmatrix}$.",
   "steps": [
    "2\\begin{vmatrix} 3 & -1 \\\\ 2 & 4 \\end{vmatrix} - 1\\begin{vmatrix} 1 & -1 \\\\ 0 & 4 \\end{vmatrix} + 0\\begin{vmatrix} 1 & 3 \\\\ 0 & 2 \\end{vmatrix}",
    "= 2(12 + 2) - 1(4 - 0) + 0",
    "= 28 - 4 = 24"
   ],
   "a": "24",
   "say": [
    "Expand along the top row, with signs plus, minus, plus.",
    "The first little determinant is twelve plus two, and the second is four minus nought.",
    "So the determinant is twenty eight minus four, which is twenty four."
   ]
  },
  {
   "q": "Find the inverse of $A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{pmatrix}$, and hence solve $x + y = 3$, $\\;y + z = 5$, $\\;x + z = 4$.",
   "steps": [
    "\\det A = 1(1 - 0) - 1(0 - 1) + 0 = 2",
    "\\text{minors: } \\begin{pmatrix} 1 & -1 & -1 \\\\ 1 & 1 & -1 \\\\ 1 & 1 & 1 \\end{pmatrix}",
    "\\text{cofactors: } \\begin{pmatrix} 1 & 1 & -1 \\\\ -1 & 1 & 1 \\\\ 1 & -1 & 1 \\end{pmatrix}",
    "A^{-1} = \\tfrac12\\operatorname{adj}A = \\tfrac12\\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 1 \\end{pmatrix}",
    "\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = A^{-1}\\begin{pmatrix} 3 \\\\ 5 \\\\ 4 \\end{pmatrix} = \\tfrac12\\begin{pmatrix} 2 \\\\ 4 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}"
   ],
   "a": "A^{-1} = \\tfrac12\\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 1 \\end{pmatrix};\\ x = 1,\\ y = 2,\\ z = 3",
   "say": [
    "Start with the determinant: expanding along the top row gives two.",
    "Next, the minor of each entry: cover its row and column, and work out the two by two determinant that's left.",
    "Change the signs in the chessboard pattern to get the cofactors.",
    "Transpose them to get the adjugate, and divide by the determinant, two.",
    "The equations are A times x, y, z equals three, five, four. Multiply on the left by A inverse: x is one, y is two and z is three."
   ]
  },
  {
   "q": "Show that the planes $x + y + z = 3$, $\\;x - y + 2z = 2$ and $2x + 3z = k$ do not meet at a single point. Describe their arrangement when $k = 5$ and when $k \\ne 5$.",
   "steps": [
    "\\det\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & -1 & 2 \\\\ 2 & 0 & 3 \\end{pmatrix} = 1(-3) - 1(3 - 4) + 1(2) = 0",
    "\\text{Add the first two: } 2x + 3z = 5",
    "k = 5: \\text{ consistent, a sheaf}",
    "k \\ne 5: \\text{ inconsistent, no normals parallel: a prism}"
   ],
   "a": "k = 5 \\text{: a sheaf; } k \\ne 5 \\text{: a prism}",
   "say": [
    "The determinant is zero, so the planes can't meet at a single point.",
    "Adding the first two equations eliminates y, and gives two x plus three z equals five.",
    "If k is five, the third plane agrees, so the system is consistent, and the planes form a sheaf through a common line.",
    "If k isn't five, it contradicts. No two normals are parallel, so the planes form a triangular prism."
   ]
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
