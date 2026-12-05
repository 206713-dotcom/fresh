/* Elements lecture: Linear and simultaneous equations (Cambridge IGCSE 0580, E2.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-linear",
 "viz": [
  "plot",
  {
   "f": [
    "2x-1",
    "5-x"
   ],
   "x": [
    -1,
    5
   ],
   "y": [
    -2,
    7
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     2,
     3,
     "(2, 3)"
    ]
   ]
  }
 ],
 "hook": "An equation is a balance: whatever you do to one side, you do to the other. This lecture solves linear equations, rearranges formulae, and solves pairs of equations together, including one where a curve meets a line.",
 "ideas": [
  "Undo the operations in reverse order, doing the same to both sides. If there are fractions, multiply every term by the common denominator first, and the fractions disappear.",
  "Changing the subject is solving an equation with letters. If the new subject appears twice, gather those terms on one side, factorise it out, and divide.",
  "For two linear equations, make the coefficients of one letter match, then add or subtract to eliminate it. Solve for the other letter and substitute back. Graphically, the answer is where the two lines cross.",
  "When one equation is a quadratic, substitute the linear one into it. You get a quadratic in one letter, usually with two solutions, and each gives its own partner value."
 ],
 "examples": [
  {
   "q": "Solve $\\dfrac{x + 2}{3} - \\dfrac{x - 1}{4} = 2$.",
   "steps": [
    "\\text{Multiply every term by } 12",
    "4(x + 2) - 3(x - 1) = 24",
    "x + 11 = 24",
    "x = 13"
   ],
   "a": "x = 13"
  },
  {
   "q": "Make $x$ the subject of $ax + b = cx + d$.",
   "steps": [
    "ax - cx = d - b",
    "x(a - c) = d - b",
    "x = \\dfrac{d - b}{a - c}"
   ],
   "a": "x = \\dfrac{d - b}{a - c}"
  },
  {
   "q": "Solve the simultaneous equations $y = x + 1$ and $x^2 + y^2 = 13$.",
   "steps": [
    "x^2 + (x + 1)^2 = 13",
    "2x^2 + 2x - 12 = 0 \\Rightarrow x^2 + x - 6 = 0",
    "(x + 3)(x - 2) = 0 \\Rightarrow x = -3 \\text{ or } x = 2",
    "y = -2 \\text{ or } y = 3"
   ],
   "a": "(-3, -2) \\text{ and } (2, 3)"
  }
 ]
});
