/* Elements lecture: am-int (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-int",
 "viz": [
  "plot",
  {
   "f": [
    "x^2"
   ],
   "x": [
    -0.5,
    3
   ],
   "y": [
    -0.5,
    6
   ],
   "sx": 1,
   "sy": 1,
   "shade": [
    0,
    0,
    2
   ]
  }
 ],
 "hook": "So today, we're going to run differentiation backwards. And by the end, you'll be able to integrate powers, exponentials, trig functions and one over x, find the equation of a curve from its gradient, and work out areas bounded by curves and lines. Here's the surprising part. Finding a gradient and finding an area sound like completely different problems. But they turn out to be opposites of each other, and that discovery is what made calculus so powerful. Have a look at the board: the shaded area under the curve is exactly what an integral measures.",
 "ideas": [
  "So what does integrating actually do? It undoes differentiating. If the gradient is three x squared, then the curve could be x cubed. But it could also be x cubed plus five, or x cubed minus two, because constants vanish when you differentiate. So we add plus c, an arbitrary constant. Forget it on an indefinite integral, and you lose a mark.",
  "How do you integrate a power? Add one to the power, then divide by the new power. That's just the power rule backwards. It works for every power except minus one, because you'd be dividing by zero. And for a bracket like a x plus b, to the n, do the same, but also divide by a, the number in front of x.",
  "Now, can we pin down c? Yes, if you know one point on the curve. Say the gradient is six x minus two, and the curve goes through one, five. Integrate to get three x squared minus two x plus c. Put in x equals one and y equals five: five equals one plus c. So c is four, and the curve is y equals three x squared minus two x plus four.",
  "What about e and one over x? e to the a x plus b integrates to one over a, times e to the a x plus b. And one over a x plus b integrates to one over a, times ln of a x plus b. That's the missing case: one over x is x to the minus one, and it integrates to ln x. Have you noticed the pattern? Every time there's an a x plus b inside, you divide by a.",
  "And the trig functions? Think about what differentiates to them. Cos differentiates to minus sine, so sine integrates to minus cos. Sine differentiates to cos, so cos integrates to sine. Sec squared integrates to tan. And with a x plus b inside, divide by a again. Angles must be in radians.",
  "So what's a definite integral? It has limits, a bottom number and a top number. Integrate, then put in the top limit, and subtract what you get from the bottom limit. The c's cancel, so you don't need one. Take cos two x from nought to pi over six. It integrates to a half sine two x. At pi over six that's a half sine pi over three, which is root three over four, and at nought it's zero.",
  "Now areas. The area between a curve and the x axis is the integral of y between the limits. And the area between a line and a curve? Integrate the top one minus the bottom one. That way you never have to work out two areas and subtract them separately.",
  "What about two curves? It's the same idea. Find where they cross, because those x values are your limits. Then integrate top minus bottom. And some regions are built from more than one piece. Then work out each piece, using integration for curved parts and simple geometry for triangles or rectangles, and add them up.",
  "Here's a clever trick the exam loves. Sometimes you're told the derivative of something first. Say d by d x of x ln x is ln x plus one. Then you can integrate ln x plus one straight away: it's x ln x plus c. So read the earlier parts of the question carefully. They're often a hint for what comes next."
 ],
 "examples": [
  {
   "q": "A curve has gradient $\\frac{dy}{dx} = 6x - 2$ and passes through the point $(1, 5)$. Find the equation of the curve.",
   "steps": [
    "y = \\int (6x - 2)\\,dx = 3x^2 - 2x + c",
    "5 = 3 - 2 + c \\Rightarrow c = 4"
   ],
   "a": "y = 3x^2 - 2x + 4",
   "say": [
    "First, integrate, and don't forget the constant.",
    "Then put in x equals one and y equals five to find c."
   ]
  },
  {
   "q": "Find $\\int \\left(\\sec^2(2x + 1) + \\frac{4}{2x - 1}\\right)dx$.",
   "steps": [
    "\\int \\sec^2(2x + 1)\\,dx = \\tfrac12\\tan(2x + 1)",
    "\\int \\frac{4}{2x - 1}\\,dx = 4 \\times \\tfrac12\\ln(2x - 1)"
   ],
   "a": "\\tfrac12\\tan(2x + 1) + 2\\ln(2x - 1) + c",
   "say": [
    "First, sec squared integrates to tan, and we divide by the two in front of x.",
    "Then one over two x minus one integrates to a half ln of it, times four."
   ]
  },
  {
   "q": "Evaluate $\\int_0^{\\pi/6} \\cos 2x\\,dx$, giving your answer in exact form.",
   "steps": [
    "\\Big[\\tfrac12\\sin 2x\\Big]_0^{\\pi/6}",
    "= \\tfrac12\\sin\\frac\\pi3 - \\tfrac12\\sin 0"
   ],
   "a": "\\frac{\\sqrt3}{4}",
   "say": [
    "First, cos two x integrates to a half sine two x.",
    "Then top limit minus bottom limit: a half times root three over two."
   ]
  },
  {
   "q": "Find the area of the region enclosed by the curves $y = x^2$ and $y = 2x - x^2$.",
   "steps": [
    "x^2 = 2x - x^2 \\Rightarrow 2x^2 - 2x = 0 \\Rightarrow x = 0,\\ 1",
    "\\int_0^1 \\big((2x - x^2) - x^2\\big)\\,dx = \\int_0^1 (2x - 2x^2)\\,dx",
    "= \\Big[x^2 - \\tfrac23x^3\\Big]_0^1 = 1 - \\tfrac23"
   ],
   "a": "\\tfrac13",
   "say": [
    "First, find where the curves meet: x is nought or one.",
    "Between them, two x minus x squared is on top, so integrate top minus bottom.",
    "Then substitute the limits."
   ]
  },
  {
   "q": "The region $R$ is bounded by the curve $y = x^2$, the line $y = 6 - x$ and the $x$-axis, for $x \\ge 0$. Find the area of $R$.",
   "steps": [
    "x^2 = 6 - x \\Rightarrow x = 2 \\ (x \\ge 0)",
    "\\int_0^2 x^2\\,dx = \\tfrac83",
    "\\text{triangle from } x = 2 \\text{ to } x = 6: \\ \\tfrac12 \\times 4 \\times 4 = 8",
    "\\tfrac83 + 8"
   ],
   "a": "\\tfrac{32}{3}",
   "say": [
    "First, the curve and the line meet at x equals two.",
    "From nought to two the region is under the curve.",
    "From two to six it's a triangle under the line, which reaches the axis at six.",
    "Add the two areas."
   ]
  },
  {
   "q": "Given that $\\frac{d}{dx}(x\\ln x) = \\ln x + 1$, find $\\int \\ln x\\,dx$.",
   "steps": [
    "\\int (\\ln x + 1)\\,dx = x\\ln x + c",
    "\\int \\ln x\\,dx = x\\ln x - \\int 1\\,dx"
   ],
   "a": "x\\ln x - x + c",
   "say": [
    "First, reverse the given result: ln x plus one integrates to x ln x.",
    "Then take away the integral of one, which is x."
   ]
  }
 ]
});
