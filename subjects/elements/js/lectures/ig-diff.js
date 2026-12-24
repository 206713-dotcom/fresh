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
 "hook": "So today, we're going to find the gradient of a curve at any point, using one simple rule. And by the end, you'll be able to find the highest and lowest points of a graph exactly, and say which is which. Here's a bit of history. In the late sixteen hundreds, Isaac Newton in England and Gottfried Leibniz in Germany each invented calculus, independently. The d y by d x notation we still use today is the one Leibniz chose.",
 "ideas": [
  "So how do you find the gradient of a curve without drawing anything? You differentiate. For a power of x, multiply by the power, then reduce the power by one. So two x cubed becomes six x squared, and minus five x becomes minus five. A number on its own disappears, because a flat line has gradient zero. Do it term by term, and write d y by d x for the result.",
  "But what if the expression has brackets? You can't differentiate each bracket on its own. Expand first, then differentiate term by term. Two x minus one, times x plus three, is two x squared plus five x minus three. So d y by d x is four x plus five. Once every term is a number times a power of x, you're ready.",
  "The derivative is a formula for the gradient everywhere at once. To find the gradient at one particular point, substitute that point's x coordinate into it. Have a look at the curve on the board, with its tangent sliding along. Where the curve climbs steeply, the derivative is big and positive. Where it falls, the derivative is negative.",
  "So where are the turning points? At the top of a hill or the bottom of a valley, the curve is momentarily flat, so the gradient is zero. Set d y by d x equal to zero and solve for x. Then substitute each x back into the original equation, not the derivative, to find y. For x cubed minus three x, that gives turning points at minus one, two, and at one, minus two.",
  "Now, which is the maximum and which is the minimum? Differentiate again to get the second derivative, d two y by d x squared. If it's positive, the curve is bending upwards like a smile, so the point is a minimum. If it's negative, it's bending downwards like a frown, so it's a maximum. For x cubed minus three x, the second derivative is six x, which is negative at minus one and positive at one.",
  "There's another method that doesn't need a second derivative. Check the gradient just either side of the turning point. If it goes positive, zero, negative, the curve went up and then down, so it's a maximum. If it goes negative, zero, positive, it's a minimum. Any method is fine in the exam, as long as you show your working."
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
  },
  {
   "q": "Find $\\dfrac{dy}{dx}$ for $y = (x + 2)(x - 5)$.",
   "steps": [
    "y = x^2 - 5x + 2x - 10",
    "y = x^2 - 3x - 10",
    "\\dfrac{dy}{dx} = 2x - 3"
   ],
   "a": "2x - 3",
   "say": [
    "First expand the brackets: x squared, minus five x, plus two x, minus ten.",
    "Collect the like terms: x squared minus three x minus ten.",
    "Now differentiate term by term: two x minus three. The number on its own disappears."
   ]
  },
  {
   "q": "The curve $y = x^2 - 6x + 1$ has a turning point where $x = 3$. Use the gradient either side to decide whether it is a maximum or a minimum.",
   "steps": [
    "\\dfrac{dy}{dx} = 2x - 6",
    "x = 2:\\ \\ \\dfrac{dy}{dx} = -2",
    "x = 4:\\ \\ \\dfrac{dy}{dx} = 2",
    "-,\\ 0,\\ +"
   ],
   "a": "\\text{a minimum}",
   "say": [
    "Differentiate: two x minus six.",
    "Just before, at x equals two, the gradient is minus two, so the curve is going down.",
    "Just after, at x equals four, the gradient is plus two, so it's going up.",
    "Down, flat, then up: that's a minimum."
   ]
  }
 ]
});
