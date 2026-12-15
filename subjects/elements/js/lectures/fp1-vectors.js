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
  ],
  "4": [
   "vec",
   {
    "v": [
     [
      1,
      1,
      "a"
     ],
     [
      3,
      1.5,
      "r − a"
     ]
    ],
    "rl": "r"
   }
  ],
  "6": [
   "solid",
   {
    "kind": "cuboid"
   }
  ]
 },
 "hook": "So today, we're going to meet a second way to multiply two vectors, and this time the answer is another vector. And by the end, you'll be able to find areas of triangles and volumes of solids in three dimensions in a couple of lines. Think about tightening a bolt with a spanner. You push sideways on the handle, but the bolt moves along its own axis, at right angles to both the handle and your push. That's the vector product at work. Physicists use it for turning forces, and we'll use it for geometry.",
 "ideas": [
  "So what is a cross b? It's a vector at right angles to both a and b. Its length is the length of a, times the length of b, times sine theta. And which way does it point? Use the right-hand rule: curl your fingers from a towards b, and your thumb points along a cross b. Here's the twist. b cross a points the opposite way, so swapping the order changes the sign.",
  "So how do you work it out? Write it like a three by three determinant, with i, j and k along the top row, then a, then b. The first component is a two b three minus a three b two. The second is a three b one minus a one b three. And the third is a one b two minus a two b one. Then check your answer: its scalar product with a, and with b, should both be zero.",
  "Why is it useful? Its length, the length of a times the length of b times sine theta, is exactly the area of the parallelogram with sides a and b. That's base times perpendicular height. So the area of a triangle is half the length of a cross b. Two quick facts: parallel vectors have a zero cross product, and i cross j is k.",
  "Now combine both products. The scalar triple product, a dot, b cross c, is the volume of the parallelepiped built on the three vectors: a slanted box. Take the modulus, because the answer can come out negative. A tetrahedron on the same three edges has one sixth of that volume. And if the triple product is zero, the three vectors are coplanar, so the box is flat.",
  "Here's another way to write a line. If r is on the line through a with direction b, then r minus a is parallel to b. And parallel vectors have a zero cross product. So the line is r minus a, cross b, equals the zero vector. It's especially handy for checking whether a point lies on a line.",
  "Next, some vocabulary. The direction ratios of a line are just the components of its direction: l, m and n. Divide each one by the length of the direction vector, and you get the direction cosines. They're the cosines of the angles the line makes with the x, y and z axes. And here's a neat check: their squares always add up to one.",
  "The vector product makes some old problems quicker. For a plane through a with directions b and c, the normal is b cross c, since it's perpendicular to both. And for two skew lines, b cross d is perpendicular to both directions. So the shortest distance is the part of any joining vector that lies along b cross d. Take the scalar product of the joining vector with b cross d, take the modulus, and divide by the length of b cross d."
 ],
 "trap": "The vector product isn't commutative: b cross a is minus a cross b. Keep the order exactly as the question gives it.",
 "examples": [
  {
   "q": "A tetrahedron has edges $(1, 0, 0)$, $(0, 2, 0)$ and $(1, 1, 3)$ from one vertex. Find its volume.",
   "steps": [
    "\\mathbf b \\times \\mathbf c = (0, 2, 0) \\times (1, 1, 3) = (6, 0, -2)",
    "\\mathbf a \\cdot (\\mathbf b \\times \\mathbf c) = 6",
    "\\text{Volume} = \\tfrac16 \\times 6 = 1"
   ],
   "a": "1"
  },
  {
   "q": "Find a Cartesian equation of the plane through $A(1, 0, 1)$, $B(2, 1, 0)$ and $C(0, 2, 3)$.",
   "steps": [
    "\\overrightarrow{AB} = \\begin{pmatrix} 1 \\\\ 1 \\\\ -1 \\end{pmatrix},\\quad \\overrightarrow{AC} = \\begin{pmatrix} -1 \\\\ 2 \\\\ 2 \\end{pmatrix}",
    "\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{pmatrix} 2 + 2 \\\\ 1 - 2 \\\\ 2 + 1 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -1 \\\\ 3 \\end{pmatrix}",
    "4x - y + 3z = 4(1) - 0 + 3(1) = 7"
   ],
   "a": "4x - y + 3z = 7",
   "say": [
    "Find two directions in the plane: A B and A C.",
    "Their cross product is a normal: four, minus one, three.",
    "Use point A to find the constant: seven. Check it with B and C."
   ]
  },
  {
   "q": "Find the shortest distance between the skew lines $\\mathbf r = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ and $\\mathbf r = \\begin{pmatrix} 0 \\\\ 1 \\\\ 2 \\end{pmatrix} + \\mu\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}$.",
   "steps": [
    "\\mathbf b \\times \\mathbf d = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} \\times \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ -1 \\\\ 1 \\end{pmatrix}",
    "\\mathbf c - \\mathbf a = \\begin{pmatrix} -1 \\\\ -1 \\\\ 2 \\end{pmatrix},\\quad (\\mathbf c - \\mathbf a) \\cdot (\\mathbf b \\times \\mathbf d) = 1 + 1 + 2 = 4",
    "\\text{distance} = \\dfrac{4}{\\sqrt3} = 2.31"
   ],
   "a": "\\tfrac{4}{\\sqrt3} \\approx 2.31",
   "say": [
    "The cross product of the two directions is perpendicular to both lines: minus one, minus one, one.",
    "Join a point on each line, and take its scalar product with that normal: four.",
    "Divide by the length of the normal, root three: about two point three one."
   ]
  },
  {
   "q": "Write the line through $(1, 2, 3)$ with direction $\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}$ in the form $(\\mathbf r - \\mathbf a) \\times \\mathbf b = \\mathbf 0$, and show that $(5, 0, 5)$ lies on it.",
   "steps": [
    "\\left(\\mathbf r - \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}\\right) \\times \\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix} = \\mathbf 0",
    "\\begin{pmatrix} 5 \\\\ 0 \\\\ 5 \\end{pmatrix} - \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -2 \\\\ 2 \\end{pmatrix} = 2\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}",
    "\\text{Parallel to } \\mathbf b, \\text{ so the cross product is } \\mathbf 0"
   ],
   "a": "(5, 0, 5) \\text{ is on the line}",
   "say": [
    "Write the line as r minus a, cross b, equals the zero vector.",
    "Take the point away from a: four, minus two, two, which is twice b.",
    "Parallel vectors have a zero cross product, so the point is on the line."
   ]
  },
  {
   "q": "Find the direction cosines of the line with direction $\\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$, and the angle it makes with the $x$-axis.",
   "steps": [
    "|\\mathbf b| = \\sqrt{4 + 1 + 4} = 3",
    "\\cos\\alpha = \\tfrac23,\\quad \\cos\\beta = -\\tfrac13,\\quad \\cos\\gamma = \\tfrac23",
    "\\alpha = \\arccos\\tfrac23 = 48.2^\\circ"
   ],
   "a": "\\tfrac23,\\ -\\tfrac13,\\ \\tfrac23;\\ 48.2^\\circ",
   "say": [
    "The direction has length three.",
    "Divide each component by three. Check: four ninths plus a ninth plus four ninths is one.",
    "The angle with the x axis has cos two thirds: forty eight point two degrees."
   ]
  },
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
  }
 ]
});
