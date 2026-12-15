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
  "3": [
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
  "9": [
   "solid",
   {
    "kind": "cuboid"
   }
  ]
 },
 "hook": "So today, we're going to describe lines and planes in three dimensions, and measure the angles and distances between them. And by the end, you'll be able to find exactly where a line pierces a plane, and how far a point is from it. Picture an aircraft climbing away from a runway. Its path is a straight line, and the ground is a plane. Where the line meets the plane, and at what angle, are just the questions we're going to answer.",
 "ideas": [
  "So how do you write a line in three dimensions? Well, start at a point with position vector a, and walk along a direction b. Every point on the line is a plus lambda b, for some number lambda. A plane is different: it's fixed by one point, a, and a normal vector, n, sticking straight out of it. Every point r on the plane gives r dot n equals a dot n. That works because the vector from a to r lies in the plane, so it's perpendicular to n.",
  "There's a second way to write a line, the Cartesian form. Write out the three components of a plus lambda b, and make lambda the subject of each one. Then set them equal: x minus a one, over b one, equals y minus a two, over b two, equals z minus a three, over b three. So the numbers underneath are the direction, and the numbers being taken away give a point. Watch the signs: x plus two on top means the point has x coordinate minus two.",
  "A plane has other forms too. You can walk from a point in two different directions, so r equals a plus lambda b plus mu c. Or you can write it in Cartesian form, a x plus b y plus c z equals d. Here's the nice part: the coefficients a, b and c are the normal vector. So you can read a normal straight off the equation.",
  "Now the scalar product. Multiply matching components and add them up. It also equals the two lengths multiplied together, times cos theta, where theta is the angle between the vectors. So the scalar product gives you angles. And if it's zero, the vectors are perpendicular. That's the quickest perpendicular check there is.",
  "So what's the angle between two lines? It's just the angle between their direction vectors. And the angle between two planes is the angle between their normals. Think about it: tilt one plane, and its normal tilts by the same amount. If a question wants the acute angle, take the modulus of the scalar product. That keeps cos theta positive.",
  "The angle between a line and a plane is the odd one out. The normal sticks straight out of the plane. So if the line makes an angle with the normal, its angle with the plane is ninety degrees minus that. That's why the formula uses sine instead of cos. It's easy to forget, so draw a quick sketch every time.",
  "In two dimensions, two lines either meet or they're parallel. But in three dimensions there's a third option. Think of a road crossing over a railway on a bridge. They aren't parallel, but they never meet. Lines like that are called skew.",
  "So how do you test whether two lines meet? Set their position vectors equal, using lambda for one and mu for the other. That gives three equations in two unknowns. Solve two of them for lambda and mu, then check the third. If it works, the lines meet, and you can find the point. If not, and they aren't parallel, they're skew.",
  "Where does a line hit a plane? Write a general point on the line in terms of lambda. Put it into the plane's equation. That gives one equation in lambda, so solve it, then put lambda back into the line to get the point. If lambda disappears and you're left with something impossible, the line is parallel to the plane and never meets it.",
  "Distances in three dimensions always mean the shortest distance. And the shortest route always meets at a right angle. So there are three standard cases: a point to a plane, a point to a line, and the distance between two lines. Each one uses that perpendicular idea.",
  "For a point and a plane, there's a formula in the formula book. Write the plane as n one x plus n two y plus n three z plus d equals zero. Substitute the point's coordinates into the left-hand side, and take the modulus. Then divide by the length of the normal. Make sure the plane has zero on the right first, or d will have the wrong sign.",
  "For a point and a line, take a general point F on the line. The distance is shortest when the vector from the point to F is perpendicular to the line's direction. So set that scalar product to zero, solve for lambda, and find the length. Two skew lines work the same way, but now the joining vector must be perpendicular to both directions. That gives two equations, one for lambda and one for mu."
 ],
 "trap": "The angle between a line and a plane uses sine with the normal. It's ninety degrees minus the angle between the line and the normal.",
 "examples": [
  {
   "q": "Find where the line $\\mathbf r = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ meets the plane $x + y + z = 7$, and the acute angle between the line and the plane.",
   "steps": [
    "(1 + \\lambda) + (2 - \\lambda) + 2\\lambda = 7 \\Rightarrow \\lambda = 2",
    "\\text{Point: } (3, 0, 4)",
    "\\sin\\theta = \\dfrac{|\\mathbf b \\cdot \\mathbf n|}{|\\mathbf b||\\mathbf n|} = \\dfrac{2}{\\sqrt6\\sqrt3}",
    "\\theta = 28.1^\\circ"
   ],
   "a": "(3, 0, 4),\\ 28.1^\\circ",
   "say": [
    "Put the general point of the line into the plane: three plus two lambda equals seven, so lambda is two.",
    "That gives the point three, nought, four.",
    "For the angle, the scalar product of the direction and the normal is two. Use sine, because it's a line and a plane.",
    "So the angle is twenty eight point one degrees."
   ]
  },
  {
   "q": "Show that the lines $\\mathbf r = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $\\mathbf r = \\begin{pmatrix} 2 \\\\ 3 \\\\ 4 \\end{pmatrix} + \\mu\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}$ meet, and find the point where they meet.",
   "steps": [
    "x: \\ 1 + \\lambda = 2 \\Rightarrow \\lambda = 1",
    "y: \\ \\lambda = 3 + \\mu \\Rightarrow \\mu = -2",
    "z: \\ 2 = 4 + \\mu = 2 \\text{, which agrees}",
    "\\text{Point: } (2, 1, 2)"
   ],
   "a": "(2, 1, 2)",
   "say": [
    "Match the x components: lambda is one.",
    "Match the y components: mu is minus two.",
    "Now check the z components: two, and four plus minus two, which is also two. They agree, so the lines meet.",
    "Put lambda equals one into the first line: two, one, two."
   ]
  },
  {
   "q": "Find the shortest distance from $P(1, 2, 4)$ to the line $\\mathbf r = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$.",
   "steps": [
    "\\overrightarrow{PF} = \\begin{pmatrix} 1 + \\lambda \\\\ \\lambda \\\\ \\lambda \\end{pmatrix} - \\begin{pmatrix} 1 \\\\ 2 \\\\ 4 \\end{pmatrix} = \\begin{pmatrix} \\lambda \\\\ \\lambda - 2 \\\\ \\lambda - 4 \\end{pmatrix}",
    "\\overrightarrow{PF} \\cdot \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} = 3\\lambda - 6 = 0 \\Rightarrow \\lambda = 2",
    "\\overrightarrow{PF} = \\begin{pmatrix} 2 \\\\ 0 \\\\ -2 \\end{pmatrix},\\quad |\\overrightarrow{PF}| = \\sqrt8 = 2\\sqrt2"
   ],
   "a": "2\\sqrt2",
   "say": [
    "Take a general point F on the line, and the vector from P to F.",
    "It must be perpendicular to the direction, so the scalar product is zero, and lambda is two.",
    "Then the vector is two, nought, minus two, with length root eight, which is two root two."
   ]
  },
  {
   "q": "Find the shortest distance between the lines $\\mathbf r = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $\\mathbf r = \\begin{pmatrix} 0 \\\\ 0 \\\\ 3 \\end{pmatrix} + \\mu\\begin{pmatrix} 1 \\\\ -1 \\\\ 0 \\end{pmatrix}$.",
   "steps": [
    "\\overrightarrow{PQ} = \\begin{pmatrix} \\mu - \\lambda - 1 \\\\ -\\mu - \\lambda \\\\ 3 \\end{pmatrix}",
    "\\overrightarrow{PQ} \\cdot \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix} = -2\\lambda - 1 = 0 \\Rightarrow \\lambda = -\\tfrac12",
    "\\overrightarrow{PQ} \\cdot \\begin{pmatrix} 1 \\\\ -1 \\\\ 0 \\end{pmatrix} = 2\\mu - 1 = 0 \\Rightarrow \\mu = \\tfrac12",
    "\\overrightarrow{PQ} = \\begin{pmatrix} 0 \\\\ 0 \\\\ 3 \\end{pmatrix},\\quad \\text{distance } 3"
   ],
   "a": "3",
   "say": [
    "Join a general point on each line.",
    "Make it perpendicular to the first direction: lambda is minus a half.",
    "And to the second direction: mu is a half.",
    "Then the joining vector is nought, nought, three, so the shortest distance is three."
   ]
  },
  {
   "q": "Find the acute angle between the planes $2x - y + z = 3$ and $x + y + 2z = 1$.",
   "steps": [
    "\\mathbf n_1 \\cdot \\mathbf n_2 = 2 - 1 + 2 = 3",
    "|\\mathbf n_1| = \\sqrt6,\\quad |\\mathbf n_2| = \\sqrt6",
    "\\cos\\theta = \\tfrac36 = \\tfrac12 \\Rightarrow \\theta = 60^\\circ"
   ],
   "a": "60^\\circ",
   "say": [
    "Read the normals off the equations and take their scalar product: three.",
    "Both normals have length root six.",
    "So cos theta is a half, and the angle is sixty degrees."
   ]
  },
  {
   "q": "Write the line $\\mathbf r = \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix} + \\lambda\\begin{pmatrix} 4 \\\\ 1 \\\\ -2 \\end{pmatrix}$ in Cartesian form.",
   "steps": [
    "x = 2 + 4\\lambda,\\quad y = -1 + \\lambda,\\quad z = 3 - 2\\lambda",
    "\\lambda = \\dfrac{x - 2}{4} = \\dfrac{y + 1}{1} = \\dfrac{z - 3}{-2}"
   ],
   "a": "\\dfrac{x - 2}{4} = y + 1 = \\dfrac{z - 3}{-2}",
   "say": [
    "Write out the three components.",
    "Make lambda the subject of each, and set them equal."
   ]
  },
  {
   "q": "Find the angle between $\\mathbf a = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ and $\\mathbf b = \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$.",
   "steps": [
    "\\mathbf a \\cdot \\mathbf b = 2 - 2 + 4 = 4",
    "|\\mathbf a| = 3,\\quad |\\mathbf b| = 3",
    "\\cos\\theta = \\tfrac49 \\Rightarrow \\theta = 63.6^\\circ"
   ],
   "a": "63.6^\\circ",
   "say": [
    "The scalar product, a dot b, is two minus two plus four: four.",
    "Both vectors have length three.",
    "So cos theta is four ninths, and theta is sixty three point six degrees."
   ]
  },
  {
   "q": "Find the equation of the plane through $(1, 2, 3)$ with normal $\\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix}$, in the form $\\mathbf r \\cdot \\mathbf n = d$.",
   "steps": [
    "d = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} = 2 - 2 + 12 = 12",
    "\\mathbf r \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} = 12"
   ],
   "a": "\\mathbf r \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} = 12",
   "say": [
    "Find the constant by taking the scalar product of the point with the normal: two minus two plus twelve, which is twelve.",
    "So the plane is r dot two, minus one, four, equals twelve."
   ]
  },
  {
   "q": "Find the perpendicular distance from $(1, 1, 1)$ to the plane $2x - y + 2z = 10$.",
   "steps": [
    "\\dfrac{|2(1) - 1 + 2(1) - 10|}{\\sqrt{4 + 1 + 4}}",
    "= \\dfrac{|-7|}{3} = \\tfrac73"
   ],
   "a": "\\tfrac73",
   "say": [
    "Write the plane with zero on the right, put in the point, and divide by the length of the normal.",
    "The top is the modulus of minus seven, and the bottom is three, so the distance is seven thirds."
   ]
  }
 ]
});
