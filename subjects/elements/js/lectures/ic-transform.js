/* Elements lecture: Transformations (Cambridge IGCSE 0580 Core, C7.1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-transform",
 "viz": [
  "trans",
  {
   "kind": "reflect"
  }
 ],
 "iv": {
  "0": [
   "trans",
   {
    "kind": "reflect"
   }
  ],
  "1": [
   "trans",
   {
    "kind": "rotate"
   }
  ],
  "2": [
   "tri",
   {
    "p": [
     [
      0,
      0
     ],
     [
      3,
      0
     ],
     [
      0,
      2
     ]
    ],
    "s": [
     "3",
     "",
     "2"
    ],
    "copy": 2
   }
  ],
  "3": [
   "trans",
   {
    "kind": "translate"
   }
  ]
 },
 "hook": "A transformation moves a shape to a new position on a grid. In this lesson there are four of them: reflections, rotations, enlargements and translations. You need to be able to draw each one, and to describe one fully when you are shown a shape and its image.",
 "ideas": [
  "A reflection flips a shape in a mirror line. Every point and its image are the same distance from the line, on opposite sides. Here the mirror line is vertical, like x equals two, or horizontal, like y equals minus one. The x axis is the line y equals zero, and the y axis is the line x equals zero. Describe a reflection by naming its mirror line.",
  "A rotation turns a shape about a fixed point called the centre. The turn is ninety, one hundred and eighty or two hundred and seventy degrees, and the centre is the origin, a corner of the shape, or the middle of one of its edges. A full description needs three things: the centre, the angle, and the direction, clockwise or anticlockwise. Tracing paper makes rotations easy to draw.",
  "An enlargement changes the size of a shape but keeps its shape. Every distance from the centre of enlargement is multiplied by the scale factor. A scale factor of two doubles every length, and a scale factor of one half makes every length half as long. To find the centre, draw lines through matching corners and see where they meet. Describe an enlargement with its scale factor and its centre.",
  "A translation slides a shape without turning or flipping it. It is described by a column vector. The top number is the move to the right, or to the left if it is negative. The bottom number is the move up, or down if it is negative."
 ],
 "examples": [
  {
   "q": "Reflect the point $(5, 1)$ in the line $x = 2$.",
   "steps": [
    "(5, 1) \\text{ is } 3 \\text{ units to the right of } x = 2",
    "\\text{The image is } 3 \\text{ units to the left: } (-1, 1)"
   ],
   "a": "(-1, 1)"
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
   "q": "Triangle $ABC$ has vertices $A(2, 2)$, $B(4, 1)$ and $C(4, 3)$. Rotate it through $180^\\circ$ about $A$.",
   "steps": [
    "A \\text{ is the centre, so it stays at } (2, 2)",
    "A \\to B \\text{ is } \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}; \\text{ reversed it is } \\begin{pmatrix} -2 \\\\ 1 \\end{pmatrix}, \\text{ so } B \\to (0, 3)",
    "A \\to C \\text{ is } \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}; \\text{ reversed it is } \\begin{pmatrix} -2 \\\\ -1 \\end{pmatrix}, \\text{ so } C \\to (0, 1)"
   ],
   "a": "(2, 2),\\ (0, 3),\\ (0, 1)"
  },
  {
   "q": "Enlarge the point $(5, 3)$ with scale factor $2$ and centre $(1, 1)$.",
   "steps": [
    "\\text{From the centre to the point: } \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}",
    "2 \\times \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 4 \\end{pmatrix}",
    "(1 + 8,\\ 1 + 4) = (9, 5)"
   ],
   "a": "(9, 5)"
  },
  {
   "q": "Translate the point $(3, -2)$ by the vector $\\begin{pmatrix} -4 \\\\ 5 \\end{pmatrix}$.",
   "steps": [
    "(3 + (-4),\\ -2 + 5)",
    "= (-1, 3)"
   ],
   "a": "(-1, 3)"
  },
  {
   "q": "Triangle $A$ has vertices $(1, 1)$, $(2, 1)$ and $(1, 3)$. Triangle $B$ has vertices $(3, 3)$, $(5, 3)$ and $(3, 7)$. Describe fully the single transformation that maps $A$ onto $B$.",
   "steps": [
    "\\text{The side from } (1, 1) \\text{ to } (2, 1) \\text{ has length } 1; \\text{ its image has length } 2",
    "\\text{Lines through matching corners meet at } (-1, -1)",
    "\\text{Enlargement, scale factor } 2, \\text{ centre } (-1, -1)"
   ],
   "a": "\\text{enlargement, scale factor } 2, \\text{ centre } (-1, -1)"
  }
 ]
});
