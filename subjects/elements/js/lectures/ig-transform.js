/* Elements lecture: Transformations (Cambridge IGCSE 0580, E7.1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-transform",
 "viz": [
  "trans",
  {
   "kind": "reflect"
  }
 ],
 "iv": {
  "1": [
   "trans",
   {
    "kind": "rotate"
   }
  ],
  "2": [
   "trans",
   {
    "kind": "enlarge"
   }
  ],
  "3": [
   "trans",
   {
    "kind": "translate"
   }
  ],
  "4": [
   "trans",
   {
    "kind": "enlarge"
   }
  ]
 },
 "hook": "So today, we're going to move shapes around the grid with four transformations: reflections, rotations, enlargements and translations. And by the end, you'll be able to describe any of them fully, with every detail the mark scheme wants. Have a look at the flag on the board. Flip it, turn it, stretch it or slide it, and each one is a transformation. And here's the key to the marks. A rotation described without its centre, or an enlargement without its scale factor, scores almost nothing.",
 "ideas": [
  "Let's start with reflection, the mirror move. Every point and its image are the same distance from the mirror line, on opposite sides. Have a look at the flag flipping over on the board. To describe a reflection, you just need the equation of the mirror line, like y equals minus x, or x equals two. And remember that x equals two is a vertical line, while y equals three is horizontal, so get them the right way round.",
  "A rotation turns a shape about a fixed point, the centre. For full marks you need three facts: the centre, the angle, and the direction, clockwise or anticlockwise. In IGCSE the angle is always a multiple of ninety degrees. Tracing paper really helps: trace the shape, hold it down at the centre with your pencil, and turn. A half turn of one eighty degrees is the only one that doesn't need a direction.",
  "An enlargement changes the size of a shape from a centre. Multiply each distance from the centre by the scale factor. Here's the surprising part. A fractional scale factor, like a half, makes the shape smaller, but it's still called an enlargement. And a negative scale factor sends the image through the centre to the other side, upside down. To describe one, give the centre and the scale factor.",
  "A translation slides a shape without turning or flipping it. Every point moves the same distance in the same direction. Describe it with a column vector: the top number is the move to the right, and the bottom number is the move up. Negative numbers mean left or down. So the vector minus four, five moves every point four left and five up.",
  "So how do you find the centre of an enlargement you're given? Join each corner of the object to the matching corner of the image, and extend the lines. They all meet at one point, and that's the centre. For the scale factor, divide a length on the image by the matching length on the object. For a rotation, the centre is the point that's the same distance from each corner and its image, so tracing paper and a little trial will find it.",
  "What happens if you do two transformations, one after the other? Do the first one, then apply the second to the image, not to the original shape. Often the result can be described as one single transformation. For example, reflecting in two parallel lines is the same as one translation. And reflecting in the x axis and then the y axis is a rotation of one eighty degrees about the origin."
 ],
 "examples": [
  {
   "q": "A transformation maps $(2, 3)$ to $(3, 2)$ and $(4, 1)$ to $(1, 4)$, and leaves $(5, 5)$ where it is. Describe it fully.",
   "steps": [
    "\\text{Points on } y = x \\text{ do not move}",
    "\\text{The } x \\text{ and } y \\text{ coordinates swap}",
    "\\text{Reflection in the line } y = x"
   ],
   "a": "\\text{reflection in } y = x"
  },
  {
   "q": "A triangle has vertices $(1, 1)$, $(3, 1)$ and $(1, 2)$. Rotate it $90^\\circ$ anticlockwise about the origin.",
   "steps": [
    "(x, y) \\to (-y, x)",
    "(1, 1) \\to (-1, 1),\\quad (3, 1) \\to (-1, 3),\\quad (1, 2) \\to (-2, 1)"
   ],
   "a": "(-1, 1),\\ (-1, 3),\\ (-2, 1)"
  },
  {
   "q": "Enlarge the point $(4, 2)$ by scale factor $-\\frac12$, centre the origin.",
   "steps": [
    "\\text{Multiply each coordinate by } -\\tfrac12",
    "(4, 2) \\to (-2, -1)"
   ],
   "a": "(-2, -1)"
  },
  {
   "q": "Translate the point $(3, -2)$ by $\\begin{pmatrix} -4 \\\\ 5 \\end{pmatrix}$.",
   "steps": [
    "(3 + (-4),\\ -2 + 5)",
    "= (-1, 3)"
   ],
   "a": "(-1, 3)"
  },
  {
   "q": "Describe fully the single transformation that maps $(1, 2)$ to $(3, 6)$ and $(2, 1)$ to $(6, 3)$.",
   "steps": [
    "\\text{Every coordinate is multiplied by } 3",
    "\\text{Enlargement, scale factor } 3, \\text{ centre } (0, 0)"
   ],
   "a": "\\text{enlargement, scale factor } 3, \\text{ centre } (0, 0)"
  },
  {
   "q": "Reflect the point $(5, 1)$ in the line $x = 2$.",
   "steps": [
    "(5, 1) \\text{ is } 3 \\text{ units to the right of } x = 2",
    "\\text{The image is } 3 \\text{ units to the left: } (-1, 1)"
   ],
   "a": "(-1, 1)"
  },
  {
   "q": "Rotate the point $(4, 1)$ through $180^\\circ$ about the centre $(2, 2)$.",
   "steps": [
    "\\text{From the centre to the point: } \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}",
    "\\text{Reverse it: } (2 - 2,\\ 2 + 1) = (0, 3)"
   ],
   "a": "(0, 3)"
  },
  {
   "q": "The point $(3, 2)$ is reflected in the $x$-axis, and its image is then reflected in the $y$-axis. Find the final image and describe the single transformation.",
   "steps": [
    "\\text{reflect in the } x\\text{-axis: } (3, 2) \\to (3, -2)",
    "\\text{reflect in the } y\\text{-axis: } (3, -2) \\to (-3, -2)",
    "(x, y) \\to (-x, -y)"
   ],
   "a": "(-3, -2);\\ \\text{rotation } 180^\\circ \\text{ about } (0, 0)",
   "say": [
    "Reflecting in the x axis changes the sign of y: three, minus two.",
    "Reflecting that in the y axis changes the sign of x: minus three, minus two.",
    "Both signs have changed, which is exactly a half turn about the origin."
   ]
  },
  {
   "q": "Triangle $A$ has vertices $(1, 1)$, $(2, 1)$ and $(1, 3)$. Its image $B$ has vertices $(3, 3)$, $(5, 3)$ and $(3, 7)$. Describe fully the enlargement that maps $A$ onto $B$.",
   "steps": [
    "\\text{scale factor} = \\dfrac{5 - 3}{2 - 1} = 2",
    "\\text{image} = \\text{centre} + 2(\\text{point} - \\text{centre})",
    "3 = c + 2(1 - c) \\Rightarrow c = -1",
    "\\text{check } (2, 1):\\ -1 + 2(2 + 1) = 5,\\ \\ -1 + 2(1 + 1) = 3"
   ],
   "a": "\\text{enlargement, scale factor } 2, \\text{ centre } (-1, -1)",
   "say": [
    "The bottom edge was one unit long and is now two, so the scale factor is two.",
    "Each image point is the centre plus twice the distance from the centre.",
    "Using the first corner, three equals c plus two times, one minus c, so c is minus one in both directions.",
    "Check another corner: two, one goes to five, three. So the centre is minus one, minus one."
   ]
  }
 ]
});
