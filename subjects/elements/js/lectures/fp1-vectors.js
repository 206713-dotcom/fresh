/* Elements lecture: Vectors (Pearson Edexcel 9FM0, Further Pure 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-vectors",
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
     2.5,
     "b"
    ]
   ],
   "sum": true,
   "rl": "a + b"
  }
 ],
 "iv": {
  "3": [
   "solid",
   {
    "kind": "cuboid"
   }
  ]
 },
 "hook": "The vector product takes two vectors and produces a third, perpendicular to both. Its size measures area, and combined with the scalar product it measures volume, which makes it the natural tool for three-dimensional geometry.",
 "ideas": [
  "The vector product a cross b has magnitude a b sine theta and points perpendicular to both a and b, by the right-hand rule. Swapping the order reverses the direction: b cross a is minus a cross b.",
  "In components, use the determinant pattern. The first component is a two b three minus a three b two, the second a three b one minus a one b three, and the third a one b two minus a two b one.",
  "The magnitude of a cross b is the area of the parallelogram with sides a and b. Half of it is the area of the triangle.",
  "The scalar triple product, a dot b cross c, gives the volume of the parallelepiped built on the three vectors. A tetrahedron is one sixth of that."
 ],
 "examples": [
  {
   "q": "Find $\\mathbf a \\times \\mathbf b$ for $\\mathbf a = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$ and $\\mathbf b = \\begin{pmatrix} 4 \\\\ 5 \\\\ 6 \\end{pmatrix}$.",
   "steps": [
    "\\begin{pmatrix} 2 \\cdot 6 - 3 \\cdot 5 \\\\ 3 \\cdot 4 - 1 \\cdot 6 \\\\ 1 \\cdot 5 - 2 \\cdot 4 \\end{pmatrix}",
    "= \\begin{pmatrix} -3 \\\\ 6 \\\\ -3 \\end{pmatrix}"
   ],
   "a": "\\begin{pmatrix} -3 \\\\ 6 \\\\ -3 \\end{pmatrix}"
  },
  {
   "q": "Find the area of the triangle with vertices $A(1, 0, 0)$, $B(0, 2, 0)$ and $C(0, 0, 3)$.",
   "steps": [
    "\\overrightarrow{AB} = (-1, 2, 0),\\quad \\overrightarrow{AC} = (-1, 0, 3)",
    "\\overrightarrow{AB} \\times \\overrightarrow{AC} = (6, 3, 2)",
    "\\text{Area} = \\tfrac12\\sqrt{36 + 9 + 4} = \\tfrac72"
   ],
   "a": "3.5"
  },
  {
   "q": "A tetrahedron has edges $(1, 0, 0)$, $(0, 2, 0)$ and $(1, 1, 3)$ from one vertex. Find its volume.",
   "steps": [
    "\\mathbf b \\times \\mathbf c = (0, 2, 0) \\times (1, 1, 3) = (6, 0, -2)",
    "\\mathbf a \\cdot (\\mathbf b \\times \\mathbf c) = 6",
    "\\text{Volume} = \\tfrac16 \\times 6 = 1"
   ],
   "a": "1"
  }
 ]
});
