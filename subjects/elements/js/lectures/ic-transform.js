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
 "hook": "So today, we're going to move shapes around a grid by reflecting, rotating, enlarging and translating them. And by the end, you'll be able to draw each one and describe it fully, with every detail an examiner wants. Have a look at the prints of the Dutch artist Escher. He filled whole pictures with lizards, birds and fish that slide, turn and flip into each other with no gaps. Every one of those moves is a transformation.",
 "ideas": [
  "So how does a reflection work? Each point lands the same distance from the mirror line, but on the other side. Have a look at the shape and its image. The mirror lines you'll meet are vertical, like x equals two, or horizontal, like y equals minus one. Count the squares from each corner straight across to the line, then count the same again on the other side. To describe a reflection, give the equation of the mirror line.",
  "What do you need for a rotation? Three things: the centre, the angle and the direction. The angle will be ninety, one hundred and eighty or two hundred and seventy degrees, and the centre might be the origin, a corner of the shape or the middle of an edge. Have a look at the shape turning. Tracing paper really helps: trace the shape, pin the centre with your pencil, and turn. A half turn doesn't need a direction, but ninety degrees always does.",
  "So what's an enlargement? It changes the size but keeps the shape, from a centre, by a scale factor. Every distance from the centre gets multiplied by the scale factor. Have a look at the triangles. A scale factor of two doubles every length. And here's the surprising part: a scale factor of a half makes the shape smaller, though we still call it an enlargement. To describe one, give the centre and the scale factor.",
  "And a translation? Every point slides the same distance in the same direction, with no turning. We describe it with a column vector. The top number is how far right, or left if it's negative. The bottom number is how far up, or down if it's negative. So a vector of minus four over five moves every point four left and five up."
 ],
 "examples": [
  {
   "q": "Reflect the point $(5, 1)$ in the line $x = 2$.",
   "steps": [
    "(5, 1) \\text{ is } 3 \\text{ units to the right of } x = 2",
    "\\text{The image is } 3 \\text{ units to the left: } (-1, 1)"
   ],
   "a": "(-1, 1)",
   "say": [
    "The point five, one is three units to the right of the line x equals two.",
    "So its image is three units to the left: minus one, one."
   ]
  },
  {
   "q": "A triangle has vertices $(1, 1)$, $(3, 1)$ and $(1, 2)$. Rotate it $90^\\circ$ anticlockwise about the origin.",
   "steps": [
    "(x, y) \\to (-y, x)",
    "(1, 1) \\to (-1, 1),\\quad (3, 1) \\to (-1, 3),\\quad (1, 2) \\to (-2, 1)"
   ],
   "a": "(-1, 1),\\ (-1, 3),\\ (-2, 1)",
   "say": [
    "A quarter turn anticlockwise about the origin sends x, y to minus y, x.",
    "So the corners go to minus one, one, then minus one, three, then minus two, one."
   ]
  },
  {
   "q": "Triangle $ABC$ has vertices $A$ at $(2, 2)$, $B$ at $(4, 1)$ and $C$ at $(4, 3)$. Rotate it through $180^\\circ$ about $A$.",
   "steps": [
    "A \\text{ is the centre, so it stays at } (2, 2)",
    "A \\to B \\text{ is } \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}; \\text{ reversed it is } \\begin{pmatrix} -2 \\\\ 1 \\end{pmatrix}, \\text{ so } B \\to (0, 3)",
    "A \\to C \\text{ is } \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}; \\text{ reversed it is } \\begin{pmatrix} -2 \\\\ -1 \\end{pmatrix}, \\text{ so } C \\to (0, 1)"
   ],
   "a": "(2, 2),\\ (0, 3),\\ (0, 1)",
   "say": [
    "A is the centre, so it stays where it is.",
    "From A to B is two right and one down, so turn that round: two left and one up, which puts B at nought, three.",
    "From A to C is two right and one up, so C goes two left and one down, to nought, one."
   ]
  },
  {
   "q": "Enlarge the point $(5, 3)$ with scale factor $2$ and centre $(1, 1)$.",
   "steps": [
    "\\text{From the centre to the point: } \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}",
    "2 \\times \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 4 \\end{pmatrix}",
    "(1 + 8,\\ 1 + 4) = (9, 5)"
   ],
   "a": "(9, 5)",
   "say": [
    "From the centre to the point is four across and two up.",
    "Double it for scale factor two: eight across and four up.",
    "Add that to the centre: nine, five."
   ]
  },
  {
   "q": "Translate the point $(3, -2)$ by $\\begin{pmatrix} -4 \\\\ 5 \\end{pmatrix}$.",
   "steps": [
    "(3 + (-4),\\ -2 + 5)",
    "= (-1, 3)"
   ],
   "a": "(-1, 3)",
   "say": [
    "Add the vector: three plus minus four, and minus two plus five.",
    "So the image is at minus one, three."
   ]
  },
  {
   "q": "Triangle $A$ has vertices $(1, 1)$, $(2, 1)$ and $(1, 3)$. Triangle $B$ has vertices $(3, 3)$, $(5, 3)$ and $(3, 7)$. Describe fully the single transformation that maps $A$ onto $B$.",
   "steps": [
    "\\text{The side from } (1, 1) \\text{ to } (2, 1) \\text{ has length } 1; \\text{ its image has length } 2",
    "\\text{Lines through matching corners meet at } (-1, -1)",
    "\\text{Enlargement, scale factor } 2, \\text{ centre } (-1, -1)"
   ],
   "a": "\\text{enlargement, scale factor } 2, \\text{ centre } (-1, -1)",
   "say": [
    "The side from one, one to two, one is one unit long, and its image is two units long, so the scale factor is two.",
    "Lines through matching corners all meet at minus one, minus one, so that's the centre.",
    "So it's an enlargement, scale factor two, centre minus one, minus one."
   ]
  }
 ]
});
