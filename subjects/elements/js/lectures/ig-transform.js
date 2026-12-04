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
  ]
 },
 "hook": "Transformations move shapes around the plane. There are four of them, and each one needs exactly the right details in its description to score full marks.",
 "ideas": [
  "A reflection flips a shape in a mirror line. Every point and its image are the same distance from the line. Describe it by giving the equation of the line, such as y equals minus x.",
  "A rotation turns a shape about a fixed centre. You need three facts: the centre, the angle and the direction, clockwise or anticlockwise. Tracing paper helps to find the centre.",
  "An enlargement changes the size from a centre. Multiply each distance from the centre by the scale factor. A fraction makes the shape smaller, and a negative factor sends the image through the centre to the other side.",
  "A translation slides a shape without turning it. Describe it with a column vector: the top number is the move to the right, the bottom number the move up."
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
   "q": "Translate the point $(3, -2)$ by the vector $\\begin{pmatrix} -4 \\\\ 5 \\end{pmatrix}$.",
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
  }
 ]
});
