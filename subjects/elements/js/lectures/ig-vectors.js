/* Elements lecture: Vectors and vector geometry (Cambridge IGCSE 0580, E7.2–E7.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-vectors",
 "viz": [
  "vec",
  {
   "v": [
    [
     3,
     1,
     "a"
    ],
    [
     1,
     2,
     "b"
    ]
   ],
   "sum": true,
   "rl": "a + b"
  }
 ],
 "iv": {
  "1": [
   "vec",
   {
    "v": [
     [
      3,
      4,
      "5"
     ]
    ],
    "r": 5
   }
  ],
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
      -4,
      -2,
      "−2a"
     ]
    ]
   }
  ]
 },
 "hook": "A vector has a size and a direction, like a journey. Column vectors make them easy to add, scale and measure, and vector geometry proves facts about shapes without any angles at all.",
 "ideas": [
  "Add vectors by adding the top numbers and adding the bottom numbers. Multiplying by a number scales both. Geometrically, adding means following one arrow and then the other.",
  "The magnitude, or length, of a vector comes from Pythagoras: the square root of the top number squared plus the bottom number squared.",
  "To get from A to B, go back from A to the origin, then out to B. So the vector A B is b minus a. The order matters.",
  "Two vectors are parallel if one is a multiple of the other. If A B is a multiple of B C, the two share the point B as well, so A, B and C lie on one straight line."
 ],
 "examples": [
  {
   "q": "$\\mathbf a = \\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf b = \\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix}$. Find $2\\mathbf a + \\mathbf b$ and its magnitude.",
   "steps": [
    "2\\mathbf a = \\begin{pmatrix} 6 \\\\ -2 \\end{pmatrix}",
    "2\\mathbf a + \\mathbf b = \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}",
    "\\left|2\\mathbf a + \\mathbf b\\right| = \\sqrt{4^2 + 2^2} = \\sqrt{20} = 4.47"
   ],
   "a": "\\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix},\\ 4.47"
  },
  {
   "q": "$A$ and $B$ have position vectors $\\mathbf a$ and $\\mathbf b$, and $M$ is the midpoint of $AB$. Find $\\overrightarrow{OM}$.",
   "steps": [
    "\\overrightarrow{AB} = \\mathbf b - \\mathbf a",
    "\\overrightarrow{OM} = \\mathbf a + \\tfrac12(\\mathbf b - \\mathbf a)",
    "= \\tfrac12(\\mathbf a + \\mathbf b)"
   ],
   "a": "\\tfrac12(\\mathbf a + \\mathbf b)"
  },
  {
   "q": "$\\overrightarrow{AB} = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ and $\\overrightarrow{BC} = \\begin{pmatrix} 6 \\\\ 9 \\end{pmatrix}$. Show that $A$, $B$ and $C$ are collinear.",
   "steps": [
    "\\overrightarrow{BC} = 3\\overrightarrow{AB}",
    "\\text{So } AB \\text{ and } BC \\text{ are parallel, and they share the point } B",
    "A, B \\text{ and } C \\text{ lie on one straight line}"
   ],
   "a": "\\overrightarrow{BC} = 3\\overrightarrow{AB}"
  }
 ]
});
