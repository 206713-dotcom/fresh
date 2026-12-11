/* Elements lecture: Circles (Pearson Edexcel 9MA0, Pure Year 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-circles",
 "viz": [
  "plot",
  {
   "x": [
    -3,
    9
   ],
   "y": [
    -6.6,
    2.6
   ],
   "sx": 1,
   "sy": 1,
   "par": [
    {
     "x": "3+4cos(t)",
     "y": "-2+4sin(t)",
     "t": [
      0,
      "2pi"
     ]
    }
   ],
   "pts": [
    [
     3,
     -2,
     "(3, −2)"
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "circ",
   {
    "kind": "tangent"
   }
  ],
  "3": [
   "circ",
   {
    "kind": "chord"
   }
  ]
 },
 "hook": "A circle is every point at a fixed distance from a centre, and Pythagoras turns that into an equation. This lecture reads centres and radii from equations, finds tangents, and decides whether a line meets a circle at all.",
 "ideas": [
  "For a circle with centre a, b and radius r, every point satisfies x minus a, squared, plus y minus b, squared, equals r squared. Watch the signs: the equation has minus a, so a plus three in the bracket means the centre has minus three.",
  "If the equation is expanded, complete the square in x and in y separately. Collect the constants on the right, and you can read off the centre and the radius.",
  "A tangent is perpendicular to the radius at the point of contact. Find the gradient of the radius, take its negative reciprocal, and use the point to write the tangent’s equation.",
  "The perpendicular bisector of any chord passes through the centre. Two chords give two bisectors, and they cross at the centre.",
  "Substitute a line into a circle to get a quadratic. Its discriminant says whether the line cuts the circle twice, touches it as a tangent, or misses it."
 ],
 "examples": [
  {
   "q": "Find the centre and the radius of $x^2 + y^2 - 6x + 4y - 3 = 0$.",
   "steps": [
    "(x - 3)^2 - 9 + (y + 2)^2 - 4 - 3 = 0",
    "(x - 3)^2 + (y + 2)^2 = 16",
    "\\text{centre } (3, -2),\\ \\text{radius } 4"
   ],
   "a": "(3, -2),\\ r = 4"
  },
  {
   "q": "Find the equation of the tangent to $(x - 3)^2 + (y + 2)^2 = 25$ at the point $(6, 2)$.",
   "steps": [
    "\\text{radius gradient} = \\dfrac{2 - (-2)}{6 - 3} = \\tfrac43",
    "\\text{tangent gradient} = -\\tfrac34",
    "y - 2 = -\\tfrac34(x - 6) \\Rightarrow 3x + 4y - 26 = 0"
   ],
   "a": "3x + 4y - 26 = 0"
  },
  {
   "q": "Show that the line $y = x + 6$ does not meet the circle $x^2 + y^2 = 9$.",
   "steps": [
    "x^2 + (x + 6)^2 = 9 \\Rightarrow 2x^2 + 12x + 27 = 0",
    "b^2 - 4ac = 144 - 216 = -72 < 0",
    "\\text{No real roots, so the line misses the circle}"
   ],
   "a": "b^2 - 4ac < 0"
  }
 ]
});
