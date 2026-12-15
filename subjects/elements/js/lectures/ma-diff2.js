/* Elements lecture: Differentiation (Pearson Edexcel 9MA0, Pure Year 2 · Ch 9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-diff2",
 "viz": [
  "plot",
  {
   "f": [
    "sin(x)",
    "cos(x)"
   ],
   "x": [
    -3.2,
    6.4
   ],
   "y": [
    -1.6,
    1.6
   ],
   "sx": 1.5708,
   "sy": 0.5,
   "nums": false,
   "tan": 0
  }
 ],
 "iv": {
  "6": [
   "plot",
   {
    "x": [
     -6.5,
     6.5
    ],
    "y": [
     -5,
     5
    ],
    "sx": 1,
    "sy": 1,
    "par": [
     {
      "x": "5cos(t)",
      "y": "5sin(t)",
      "t": [
       0,
       "2pi"
      ]
     }
    ],
    "pts": [
     [
      3,
      4,
      "(3, 4)"
     ]
    ]
   }
  ],
  "7": [
   "plot",
   {
    "f": [
     "x^3-3x^2+2"
    ],
    "x": [
     -1.2,
     3.2
    ],
    "y": [
     -3,
     3
    ],
    "sx": 1,
    "sy": 1,
    "tan": 0,
    "pts": [
     [
      1,
      0,
      "inflection"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to differentiate almost anything: sines, exponentials, logs, products, quotients, and even curves where y isn't the subject. And by the end, you'll be able to find how fast a balloon's radius grows while you pump air into it. Have a look at the sine and cos waves on the board. Wherever sine is steepest, cos is at its peak. That's no coincidence: the gradient of sine x is cos x. So let's see why.",
 "ideas": [
  "Here are the new building blocks. The derivative of sine x is cos x, and the derivative of cos x is minus sine x. e to the x is its own derivative, and the derivative of l n x is one over x. But here's the trap: the trig results only work with x in radians. In degrees, you'd get an extra factor of pi over one hundred and eighty everywhere.",
  "So why is the derivative of sine x equal to cos x? Go back to first principles. Expand sine of x plus h with the addition formula, and split the fraction into two parts. As h shrinks to zero, cos h minus one, over h, goes to zero, and sine h over h goes to one. That's the small-angle approximations at work. What's left is cos x. The same method gives the derivative of cos x.",
  "What about a to the x, like two to the x? Write it as e to the x l n a, and differentiate: you get a to the x, times l n a. So the derivative of a to the k x is k, times a to the k x, times l n a. For trig with a multiple, the k comes out front: sine k x gives k cos k x. And tan k x gives k sec squared k x.",
  "Now the three rules that let you combine things. The chain rule is for a function of a function: differentiate the outside, then multiply by the derivative of the inside. The product rule: u prime v plus u v prime. The quotient rule: u prime v minus u v prime, all over v squared. Watch the order in the quotient rule. It has a minus sign, so swapping the terms flips the answer.",
  "What if x is given in terms of y, like x equals sine y? Here's a neat trick. Differentiate the other way round to get d x by d y, then flip it. d y by d x is one over d x by d y. It works because they're just reciprocals of each other, as long as neither is zero.",
  "You'll also need the derivatives of sec, cosec and cot. They come from the quotient rule on one over cos, one over sine and cos over sine. Sec x gives sec x tan x. Cosec x gives minus cosec x cot x. And cot x gives minus cosec squared x. Here's a pattern: the ones starting with co all pick up a minus sign.",
  "Some curves aren't written as y equals f of x. For a parametric curve, find d y by d t and d x by d t, and divide: d y by d x is d y by d t over d x by d t. For an implicit curve, like x squared plus y squared equals twenty-five, differentiate every term with respect to x. When you differentiate a y term, use the chain rule, so y squared becomes two y d y by d x. Have a look at the circle on the board, and its tangent at three, four.",
  "So what does the second derivative tell you? It's the rate of change of the gradient. Where f double prime is positive, the gradient is increasing, so the curve bends upwards: that's convex. Where it's negative, the curve is concave. And a point of inflection is where the curve switches from one to the other, so f double prime changes sign. Have a look at the board: the inflection is right where the bend flips.",
  "Connected rates of change link things that change together in time. Pump air into a spherical balloon, and its volume and radius both grow. You know how fast V changes, and you want how fast r changes. So use the chain rule: d V by d t equals d V by d r times d r by d t. You can find d V by d r from the formula for the volume.",
  "Finally, setting up a differential equation from words. Rate of change means a derivative with respect to time. Proportional to means equals k times. And decreasing means a minus sign. So \"the rate of decrease of r is inversely proportional to r squared\" becomes d r by d t equals minus k over r squared. Say that k is a positive constant."
 ],
 "examples": [
  {
   "q": "Differentiate $y = x^2\\sin x$.",
   "steps": [
    "u = x^2,\\ v = \\sin x",
    "\\dfrac{dy}{dx} = 2x\\sin x + x^2\\cos x"
   ],
   "a": "2x\\sin x + x^2\\cos x",
   "say": [
    "It's a product, so let u be x squared and v be sine x.",
    "u prime v plus u v prime: two x sine x plus x squared cos x."
   ]
  },
  {
   "q": "Differentiate $y = e^{3x^2}$.",
   "steps": [
    "\\text{Chain rule with } u = 3x^2",
    "\\dfrac{dy}{dx} = 6x\\,e^{3x^2}"
   ],
   "a": "6xe^{3x^2}",
   "say": [
    "It's a function of a function, with u equal to three x squared inside.",
    "e to the u stays the same, then multiply by the derivative of the inside, six x."
   ]
  },
  {
   "q": "Find $\\dfrac{dy}{dx}$ for $x^2 + y^2 = 25$, and the gradient at $(3, 4)$.",
   "steps": [
    "2x + 2y\\dfrac{dy}{dx} = 0",
    "\\dfrac{dy}{dx} = -\\dfrac xy",
    "\\text{At } (3, 4): \\ -\\tfrac34"
   ],
   "a": "-\\tfrac34",
   "say": [
    "Differentiate every term with respect to x, using the chain rule on y squared.",
    "Rearrange for d y by d x: it's minus x over y.",
    "At three, four, the gradient is minus three quarters."
   ]
  },
  {
   "q": "Differentiate $y = \\dfrac{\\ln x}{x}$.",
   "steps": [
    "u = \\ln x,\\ v = x",
    "\\dfrac{dy}{dx} = \\dfrac{\\frac1x \\cdot x - \\ln x \\cdot 1}{x^2}",
    "= \\dfrac{1 - \\ln x}{x^2}"
   ],
   "a": "\\dfrac{1 - \\ln x}{x^2}",
   "say": [
    "It's a quotient, with u equal to l n x and v equal to x.",
    "u prime v minus u v prime, all over v squared.",
    "Simplify the top: one minus l n x, over x squared."
   ]
  },
  {
   "q": "Prove from first principles that $\\dfrac{d}{dx}(\\sin x) = \\cos x$.",
   "steps": [
    "\\dfrac{\\sin(x + h) - \\sin x}{h} = \\dfrac{\\sin x\\cos h + \\cos x\\sin h - \\sin x}{h}",
    "= \\sin x\\left(\\dfrac{\\cos h - 1}{h}\\right) + \\cos x\\left(\\dfrac{\\sin h}{h}\\right)",
    "\\text{As } h \\to 0: \\ \\dfrac{\\cos h - 1}{h} \\to 0 \\text{ and } \\dfrac{\\sin h}{h} \\to 1",
    "\\text{So } \\dfrac{d}{dx}(\\sin x) = \\cos x"
   ],
   "a": "\\cos x",
   "say": [
    "Write the gradient of the chord, and expand sine of x plus h with the addition formula.",
    "Group the sine x terms and the cos x terms.",
    "As h goes to zero, the first bracket goes to zero and the second goes to one.",
    "So the limit is cos x."
   ]
  },
  {
   "q": "Differentiate $y = 3^{2x}$ and $y = \\sec 3x$.",
   "steps": [
    "\\dfrac{d}{dx}\\left(3^{2x}\\right) = 2 \\times 3^{2x}\\ln 3",
    "\\dfrac{d}{dx}(\\sec 3x) = 3\\sec 3x\\tan 3x"
   ],
   "a": "2 \\times 3^{2x}\\ln 3;\\ 3\\sec 3x\\tan 3x",
   "say": [
    "For three to the two x, the two comes out front, and you multiply by l n three.",
    "Sec gives sec tan, and the chain rule brings out the three."
   ]
  },
  {
   "q": "Given $x = 3\\tan 2y$, find $\\dfrac{dy}{dx}$ in terms of $x$.",
   "steps": [
    "\\dfrac{dx}{dy} = 6\\sec^2 2y = 6(1 + \\tan^2 2y)",
    "\\tan 2y = \\tfrac x3 \\Rightarrow \\dfrac{dx}{dy} = 6\\left(1 + \\tfrac{x^2}{9}\\right) = \\tfrac23(9 + x^2)",
    "\\dfrac{dy}{dx} = \\dfrac{3}{2(9 + x^2)}"
   ],
   "a": "\\dfrac{3}{2(9 + x^2)}",
   "say": [
    "Differentiate with respect to y: six sec squared two y, which is six times one plus tan squared two y.",
    "Tan two y is x over three, so d x by d y is two thirds of nine plus x squared.",
    "Flip it: d y by d x is three over two times nine plus x squared."
   ]
  },
  {
   "q": "A curve has $x = t^2$, $y = t^3$. Find the equation of the tangent at $t = 2$.",
   "steps": [
    "\\dfrac{dy}{dx} = \\dfrac{3t^2}{2t} = \\tfrac32t",
    "t = 2: \\ \\text{point } (4, 8), \\ \\text{gradient } 3",
    "y - 8 = 3(x - 4) \\Rightarrow y = 3x - 4"
   ],
   "a": "y = 3x - 4",
   "say": [
    "d y by d t over d x by d t: three t squared over two t, which is three halves t.",
    "At t equals two, the point is four, eight and the gradient is three.",
    "So the tangent is y equals three x minus four."
   ]
  },
  {
   "q": "Air is pumped into a spherical balloon at 20 cubic centimetres per second. Find the rate at which the radius increases when the radius is 5 cm.",
   "steps": [
    "V = \\tfrac43\\pi r^3 \\Rightarrow \\dfrac{dV}{dr} = 4\\pi r^2 = 100\\pi \\text{ at } r = 5",
    "\\dfrac{dr}{dt} = \\dfrac{dV}{dt} \\div \\dfrac{dV}{dr} = \\dfrac{20}{100\\pi}",
    "= \\dfrac{1}{5\\pi} = 0.0637 \\text{ cm s}^{-1}"
   ],
   "a": "0.0637\\text{ cm s}^{-1}",
   "say": [
    "From the volume formula, d V by d r is four pi r squared, which is one hundred pi when r is five.",
    "Chain rule: d r by d t is d V by d t divided by d V by d r, so twenty over one hundred pi.",
    "That's one over five pi: nought point nought six three seven centimetres per second."
   ]
  },
  {
   "q": "A mint sweet dissolves so that the rate of decrease of its radius $r$ is inversely proportional to $r^2$. Write a differential equation for $r$.",
   "steps": [
    "\\text{rate of change of } r: \\ \\dfrac{dr}{dt}",
    "\\text{inversely proportional to } r^2: \\ \\dfrac{k}{r^2}; \\ \\text{decreasing: minus}",
    "\\dfrac{dr}{dt} = -\\dfrac{k}{r^2}, \\ k > 0"
   ],
   "a": "\\dfrac{dr}{dt} = -\\dfrac{k}{r^2}",
   "say": [
    "Rate of change of r with time is d r by d t.",
    "Inversely proportional to r squared means k over r squared, and decreasing means a minus sign.",
    "So d r by d t equals minus k over r squared, where k is a positive constant."
   ]
  }
 ]
});
