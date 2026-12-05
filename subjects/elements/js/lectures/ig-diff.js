/* Elements lecture: Differentiation (Cambridge IGCSE 0580, E2.12). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-diff",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-3x"
   ],
   "x": [
    -2.5,
    2.5
   ],
   "y": [
    -4,
    4
   ],
   "sx": 1,
   "sy": 1,
   "tan": 0,
   "pts": [
    [
     -1,
     2,
     "max"
    ],
    [
     1,
     -2,
     "min"
    ]
   ]
  }
 ],
 "hook": "Differentiation finds the gradient of a curve at every point at once. With one rule you can find gradients, locate the highest and lowest points of a graph, and tell which is which.",
 "ideas": [
  "To differentiate a power of x, multiply by the power and reduce the power by one. Do it term by term. A number on its own disappears, because a flat line has gradient zero.",
  "The derivative is a formula for the gradient. To find the gradient at a particular point, substitute that point’s x coordinate into it.",
  "At a turning point the curve is momentarily flat, so the gradient is zero. Set the derivative equal to zero, solve for x, then substitute into the original equation to find y.",
  "Differentiate again to classify. If the second derivative is positive, the curve is bending upwards and the point is a minimum. If it is negative, it is a maximum."
 ],
 "examples": [
  {
   "q": "Find $\\dfrac{dy}{dx}$ for $y = 4x^3 - 6x^2 + 7$.",
   "steps": [
    "4x^3 \\to 12x^2,\\quad -6x^2 \\to -12x,\\quad 7 \\to 0",
    "\\dfrac{dy}{dx} = 12x^2 - 12x"
   ],
   "a": "12x^2 - 12x"
  },
  {
   "q": "Find the gradient of $y = x^3 - 4x$ at the point where $x = 2$.",
   "steps": [
    "\\dfrac{dy}{dx} = 3x^2 - 4",
    "x = 2: \\ 3(4) - 4 = 8"
   ],
   "a": "8"
  },
  {
   "q": "Find the turning points of $y = x^3 - 3x$ and say which is a maximum.",
   "steps": [
    "\\dfrac{dy}{dx} = 3x^2 - 3 = 0 \\Rightarrow x = \\pm 1",
    "x = 1: \\ y = -2;\\quad x = -1: \\ y = 2",
    "\\dfrac{d^2y}{dx^2} = 6x \\text{, which is } -6 \\text{ at } x = -1",
    "(-1, 2) \\text{ is a maximum and } (1, -2) \\text{ is a minimum}"
   ],
   "a": "\\text{maximum } (-1, 2),\\ \\text{minimum } (1, -2)"
  }
 ]
});
