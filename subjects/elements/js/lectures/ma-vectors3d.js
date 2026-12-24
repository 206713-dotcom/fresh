/* Elements lecture: Vectors (Pearson Edexcel 9MA0, Pure Year 2 · Ch 12). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-vectors3d",
 "viz": [
  "solid",
  {
   "kind": "cuboid"
  }
 ],
 "hook": "So today, we're going to take everything you know about vectors and add a third direction: up. And by the end, you'll be able to find the distance between two points in space, and the force on an object pushed three ways at once. Have a look at this box. To get from one corner to the opposite corner, you go along, across and up. That's three components, and Pythagoras still works, just twice over. So let's set up the axes.",
 "ideas": [
  "So how do we describe a point in three dimensions? Add a z-axis, at right angles to both the x-axis and the y-axis. Then i, j and k are unit vectors along the three axes. A vector like two i minus j plus three k is two along, one back, and three up, and you can write it as a column with three numbers. Everything else works just like two dimensions: add, subtract and multiply each component separately. And two vectors are parallel if one is a multiple of the other.",
  "How far apart are two points in space? Use Pythagoras twice. Have a look at the box: first find the diagonal across the floor, then use that and the height to find the diagonal through the middle. The result is beautifully simple: the square root of the x gap squared, plus the y gap squared, plus the z gap squared.",
  "And the magnitude of a vector is exactly the same idea. a i plus b j plus c k has magnitude the square root of a squared plus b squared plus c squared. So two i minus j plus two k has magnitude root nine, which is three. A unit vector is still the vector divided by its magnitude. So the unit vector in the direction of two i minus j plus two k is a third of it.",
  "What angle does a vector make with the x-axis? Here's the neat part. The x component is the adjacent side, and the magnitude is the hypotenuse. So cos theta x equals a over the magnitude. Do the same with b and c to get the angles with the y and z axes. It works even when the vector doesn't lie in any of the flat planes.",
  "In geometry problems, the same trick from two dimensions still works, but here's the catch. In three dimensions you can have three vectors that aren't parallel and don't lie in the same plane. If something is written two ways in terms of them, all three coefficients must match. That gives you up to three equations, so you can find up to three unknowns.",
  "Vectors in space are perfect for mechanics. When several forces act on a particle, the resultant force is just their vector sum. Then Newton's second law, F equals m a, works with vectors too: divide the resultant force by the mass to get the acceleration vector. And the magnitude of that vector gives the size of the acceleration."
 ],
 "examples": [
  {
   "q": "$A$ is the point $(1, -2, 3)$ and $B$ is the point $(4, 2, 15)$. Find the distance $AB$.",
   "steps": [
    "\\overrightarrow{AB} = 3\\mathbf i + 4\\mathbf j + 12\\mathbf k",
    "|AB| = \\sqrt{9 + 16 + 144} = 13"
   ],
   "a": "13",
   "say": [
    "Subtract the coordinates: the vector from A to B is three i plus four j plus twelve k.",
    "Its length is the root of nine plus sixteen plus one hundred and forty-four, which is root one hundred and sixty-nine, so thirteen."
   ]
  },
  {
   "q": "Find the angle between $\\mathbf v = 2\\mathbf i - \\mathbf j + 2\\mathbf k$ and the positive $x$-axis.",
   "steps": [
    "|\\mathbf v| = \\sqrt{4 + 1 + 4} = 3",
    "\\cos\\theta_x = \\tfrac23",
    "\\theta_x = 48.2^\\circ"
   ],
   "a": "48.2^\\circ",
   "say": [
    "First the magnitude: root of four plus one plus four, which is three.",
    "Cos theta x is the x component over the magnitude: two thirds.",
    "So the angle is forty-eight point two degrees."
   ]
  },
  {
   "q": "$\\overrightarrow{OA} = \\mathbf a$ and $\\overrightarrow{OB} = \\mathbf b$. The point $P$ divides $AB$ in the ratio $1 : 2$. Find $\\overrightarrow{OP}$.",
   "steps": [
    "\\overrightarrow{AP} = \\tfrac13\\overrightarrow{AB} = \\tfrac13(\\mathbf b - \\mathbf a)",
    "\\overrightarrow{OP} = \\mathbf a + \\tfrac13(\\mathbf b - \\mathbf a) = \\tfrac23\\mathbf a + \\tfrac13\\mathbf b"
   ],
   "a": "\\tfrac23\\mathbf a + \\tfrac13\\mathbf b",
   "say": [
    "P is a third of the way from A to B, so A P is a third of b minus a.",
    "Start at O, go to A, then along A P: two thirds a plus a third b."
   ]
  },
  {
   "q": "Show that $\\mathbf a = 2\\mathbf i - 4\\mathbf j + 6\\mathbf k$ is parallel to $\\mathbf b = -\\mathbf i + 2\\mathbf j - 3\\mathbf k$.",
   "steps": [
    "-2\\mathbf b = 2\\mathbf i - 4\\mathbf j + 6\\mathbf k",
    "\\mathbf a = -2\\mathbf b, \\text{ so } \\mathbf a \\text{ is parallel to } \\mathbf b"
   ],
   "a": "\\mathbf a = -2\\mathbf b",
   "say": [
    "Look for a multiplier: minus two times b gives two i minus four j plus six k.",
    "That's exactly a, so a is minus two b, and the vectors are parallel, pointing in opposite directions."
   ]
  },
  {
   "q": "$ABCD$ is a parallelogram. $A$, $B$ and $C$ are the points $(1, 0, 2)$, $(3, 1, -1)$ and $(4, 5, 0)$. Find the coordinates of $D$.",
   "steps": [
    "\\overrightarrow{AD} = \\overrightarrow{BC} \\Rightarrow \\mathbf d = \\mathbf a + \\mathbf c - \\mathbf b",
    "\\mathbf d = (1 + 4 - 3)\\mathbf i + (0 + 5 - 1)\\mathbf j + (2 + 0 + 1)\\mathbf k",
    "D(2, 4, 3)"
   ],
   "a": "(2, 4, 3)",
   "say": [
    "Opposite sides of a parallelogram are equal vectors, so A D equals B C, and d is a plus c minus b.",
    "Work it out component by component.",
    "So D is the point two, four, three."
   ]
  },
  {
   "q": "A particle of mass $2$ kg is acted on by forces $(2\\mathbf i - \\mathbf j + 3\\mathbf k)$ N and $(4\\mathbf i + 5\\mathbf j - \\mathbf k)$ N. Find its acceleration and the magnitude of the acceleration.",
   "steps": [
    "\\mathbf R = 6\\mathbf i + 4\\mathbf j + 2\\mathbf k",
    "\\mathbf a = \\tfrac12\\mathbf R = 3\\mathbf i + 2\\mathbf j + \\mathbf k \\text{ m s}^{-2}",
    "|\\mathbf a| = \\sqrt{9 + 4 + 1} = \\sqrt{14} = 3.74 \\text{ m s}^{-2}"
   ],
   "a": "(3\\mathbf i + 2\\mathbf j + \\mathbf k)\\text{ m s}^{-2},\\ 3.74\\text{ m s}^{-2}",
   "say": [
    "Add the forces: six i plus four j plus two k newtons.",
    "F equals m a, so divide by the mass, two: the acceleration is three i plus two j plus k.",
    "Its magnitude is root fourteen, which is three point seven four metres per second squared."
   ]
  }
 ]
});
