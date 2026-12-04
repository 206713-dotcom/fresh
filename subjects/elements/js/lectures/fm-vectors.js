/* Elements lecture: Vectors (Pearson Edexcel 9FM0, Core Pure 1 · Ch 9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-vectors",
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
     2,
     2,
     "λb"
    ]
   ],
   "sum": true,
   "rl": "r = a + λb"
  }
 ],
 "iv": {
  "1": [
   "vec",
   {
    "v": [
     [
      3,
      1,
      "a"
     ],
     [
      -1,
      3,
      "b"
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
 "hook": "In three dimensions, vectors describe lines and planes. The scalar product measures angles, and together they find where lines meet, how far apart things are, and the angles between them.",
 "ideas": [
  "A line through the point a in the direction b has vector equation r equals a plus lambda b. A plane with normal n through the point a has equation r dot n equals a dot n.",
  "The scalar product a dot b is the sum of the products of the components, and it also equals the magnitudes times cos theta. So it gives the angle between two vectors, and a zero scalar product means they are perpendicular.",
  "The angle between a line and a plane is ninety degrees minus the angle between the line and the normal, so it uses sine instead of cos.",
  "In three dimensions, two lines can be parallel, they can meet, or they can be skew: not parallel, yet never meeting.",
  "Perpendicular distances come from projections. The distance from a point to a plane, from a point to a line, and between two lines all have standard methods worth practising."
 ],
 "examples": [
  {
   "q": "Find the angle between $\\mathbf a = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ and $\\mathbf b = \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$.",
   "steps": [
    "\\mathbf a \\cdot \\mathbf b = 2 - 2 + 4 = 4",
    "|\\mathbf a| = 3,\\quad |\\mathbf b| = 3",
    "\\cos\\theta = \\tfrac49 \\Rightarrow \\theta = 63.6^\\circ"
   ],
   "a": "63.6^\\circ"
  },
  {
   "q": "Find the equation of the plane through $(1, 2, 3)$ with normal $\\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix}$, in the form $\\mathbf r \\cdot \\mathbf n = d$.",
   "steps": [
    "d = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} = 2 - 2 + 12 = 12",
    "\\mathbf r \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} = 12"
   ],
   "a": "\\mathbf r \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} = 12"
  },
  {
   "q": "Find the perpendicular distance from $(1, 1, 1)$ to the plane $2x - y + 2z = 10$.",
   "steps": [
    "\\dfrac{|2(1) - 1 + 2(1) - 10|}{\\sqrt{4 + 1 + 4}}",
    "= \\dfrac{|-7|}{3} = \\tfrac73"
   ],
   "a": "\\tfrac73"
  }
 ]
});
