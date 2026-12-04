/* Elements lecture: Straight line graphs (Pearson Edexcel 9MA0, Pure Year 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-coord",
 "viz": [
  "plot",
  {
   "f": [
    "0.5x+1",
    "-2x+6"
   ],
   "x": [
    -2,
    6
   ],
   "y": [
    -1,
    5
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     2,
     2,
     "(2, 2)"
    ],
    [
     4,
     -2,
     "(4, −2)"
    ]
   ]
  }
 ],
 "hook": "Straight lines are the simplest graphs, and the most useful. This lecture writes their equations in every standard form, uses gradients to spot parallel and perpendicular lines, and turns lines into models of real situations.",
 "ideas": [
  "With a point and a gradient, use y minus y one equals m times x minus x one. Edexcel often asks for the form a x plus b y plus c equals zero, with whole numbers, so clear any fractions at the end.",
  "Parallel lines share a gradient. Perpendicular gradients multiply to minus one, so take the negative reciprocal: a gradient of two thirds becomes minus three halves.",
  "The distance formula is Pythagoras on the grid. Combined with perpendicular lines, it gives the base and height of a triangle, and so its area.",
  "In a straight-line model, the gradient is the rate of change, such as cost per hour, and the intercept is the starting value. Always say what each one means in context."
 ],
 "examples": [
  {
   "q": "Find the equation of the line through $(2, -1)$ and $(6, 7)$, in the form $ax + by + c = 0$.",
   "steps": [
    "m = \\dfrac{7 - (-1)}{6 - 2} = 2",
    "y + 1 = 2(x - 2) \\Rightarrow y = 2x - 5",
    "2x - y - 5 = 0"
   ],
   "a": "2x - y - 5 = 0"
  },
  {
   "q": "Find where $y = \\frac12x + 1$ meets the perpendicular line through $(4, -2)$.",
   "steps": [
    "m = -2: \\ y + 2 = -2(x - 4) \\Rightarrow y = -2x + 6",
    "\\tfrac12 x + 1 = -2x + 6 \\Rightarrow x = 2",
    "y = 2"
   ],
   "a": "(2, 2)"
  },
  {
   "q": "A plumber charges $C = 35 + 28h$ pounds for a job lasting $h$ hours. Interpret the gradient and the intercept.",
   "steps": [
    "\\text{Gradient } 28: \\text{ each extra hour costs 28 pounds}",
    "\\text{Intercept } 35: \\text{ a fixed call-out charge}"
   ],
   "a": "28 \\text{ per hour; } 35 \\text{ fixed}"
  }
 ]
});
