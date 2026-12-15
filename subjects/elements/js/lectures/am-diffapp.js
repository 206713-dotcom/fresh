/* Elements lecture: am-diffapp (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-diffapp",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-3*x"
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
 "hook": "So today, we're going to put differentiation to work. And by the end, you'll be able to find tangents and normals, find the highest and lowest points of a curve and prove which is which, solve real optimisation problems, and connect rates of change. Here's a real situation. A farmer has a hundred metres of fencing and a long wall. How should they build a rectangular pen against the wall to get the biggest area? By the end of this, it'll take you about four lines. Have a look at the board: a curve with a peak and a dip, where the gradient is exactly zero.",
 "ideas": [
  "So how do you find the gradient of a tangent? Differentiate, and substitute the x value. The tangent touches the curve and has exactly that gradient. The normal is the line at right angles to the tangent at the same point. So its gradient is minus one over the tangent's gradient.",
  "Now let's get the full equation. You need a point and a gradient. Take y equals x cubed minus two x at x equals two. The point is two, four. The derivative is three x squared minus two, which is ten at x equals two. So the tangent is y minus four equals ten, times x minus two, which is y equals ten x minus sixteen. And the normal has gradient minus a tenth, which gives x plus ten y minus forty two equals zero.",
  "What's a stationary point? It's where the curve is flat for a moment, so d y by d x is zero. Have a look at the peak and the dip on the board. To tell them apart, use the second derivative. If it's positive, the gradient is increasing, so the curve is a smile: a minimum. If it's negative, it's a frown: a maximum.",
  "But what if the second derivative is awkward, or zero? Then use the first derivative test. Check the sign of the gradient just before and just after the point. Going from positive to negative means up then down, so it's a maximum. Negative to positive means down then up, a minimum. And here's what earns the marks: actually write down the values you tested, so your conclusion is justified.",
  "Now the farmer's pen. How do you handle a real problem? Let the side coming out from the wall be x. The fence covers two of those and the long side, so the long side is a hundred minus two x. The area is x times a hundred minus two x. Differentiate: a hundred minus four x, which is zero when x is twenty five. The second derivative is minus four, so it's a maximum, and the biggest area is one thousand two hundred and fifty square metres.",
  "What about rates of change? Often two things change over time, and they're linked. Say a circle's area grows as its radius grows. You know how fast the area changes, and you want how fast the radius changes. The chain rule links them: d A by d t equals d A by d r times d r by d t. Write down what you know, what you want, and the link between them.",
  "Now small changes. If x changes by a tiny amount delta x, how much does y change? Over a tiny step, the curve looks just like its tangent. So delta y is approximately the gradient times delta x. That feels pretty reasonable: the steeper the curve, the bigger the change.",
  "Exam questions often put a letter in for the change. Say y equals x cubed, and x goes from two to two plus p. The gradient at two is three times four, which is twelve. So the change in y is about twelve p. And if you want an approximate value, add that change to the starting value: y is about eight plus twelve p."
 ],
 "examples": [
  {
   "q": "Find the equations of the tangent and the normal to $y = x^3 - 2x$ at the point where $x = 2$.",
   "steps": [
    "x = 2:\\ y = 8 - 4 = 4",
    "\\frac{dy}{dx} = 3x^2 - 2 = 10",
    "\\text{tangent: } y - 4 = 10(x - 2)",
    "\\text{normal: } y - 4 = -\\tfrac{1}{10}(x - 2)"
   ],
   "a": "y = 10x - 16; \\quad x + 10y - 42 = 0",
   "say": [
    "First, find the point: y is four.",
    "Then the gradient: three times four, minus two, is ten.",
    "The tangent goes through two, four with gradient ten.",
    "The normal has gradient minus a tenth. Multiply by ten and tidy up."
   ]
  },
  {
   "q": "Find the stationary point of $y = x + \\frac{4}{x}$ for $x > 0$, and use the first derivative test to determine its nature.",
   "steps": [
    "\\frac{dy}{dx} = 1 - \\frac{4}{x^2} = 0 \\Rightarrow x = 2,\\ y = 4",
    "x = 1.9:\\ \\frac{dy}{dx} = -0.108 < 0",
    "x = 2.1:\\ \\frac{dy}{dx} = 0.093 > 0"
   ],
   "a": "(2, 4) \\text{ is a minimum}",
   "say": [
    "First, set the gradient to zero: x squared is four, and x is positive, so x is two and y is four.",
    "Just before, at one point nine, the gradient is negative.",
    "Just after, at two point one, it's positive. Negative to positive means a minimum."
   ]
  },
  {
   "q": "A farmer has $100$ m of fencing to make a rectangular pen against a long wall, so only three sides need fencing. Find the greatest possible area.",
   "steps": [
    "A = x(100 - 2x) = 100x - 2x^2",
    "\\frac{dA}{dx} = 100 - 4x = 0 \\Rightarrow x = 25",
    "\\frac{d^2A}{dx^2} = -4 < 0 \\Rightarrow \\text{maximum}",
    "A = 25 \\times 50"
   ],
   "a": "1250 \\text{ m}^2",
   "say": [
    "First, let x be the side out from the wall, so the long side is a hundred minus two x.",
    "Differentiate and set to zero: x is twenty five.",
    "The second derivative is negative, so it's a maximum.",
    "The pen is twenty five by fifty."
   ]
  },
  {
   "q": "The volume of a sphere is increasing at a rate of $50$ cm$^3$ per second. Find the rate at which the radius is increasing when the radius is $5$ cm.",
   "steps": [
    "V = \\tfrac43\\pi r^3 \\Rightarrow \\frac{dV}{dr} = 4\\pi r^2 = 100\\pi",
    "\\frac{dV}{dt} = \\frac{dV}{dr} \\times \\frac{dr}{dt}",
    "50 = 100\\pi \\times \\frac{dr}{dt}"
   ],
   "a": "\\frac{dr}{dt} = \\frac{1}{2\\pi} = 0.159 \\text{ cm s}^{-1}",
   "say": [
    "First, differentiate the volume with respect to r, and put r equal to five.",
    "Then link the rates with the chain rule.",
    "Divide fifty by a hundred pi."
   ]
  },
  {
   "q": "$y = x^3$. Find, in terms of $p$, the approximate increase in $y$ when $x$ increases from $2$ to $2 + p$, where $p$ is small.",
   "steps": [
    "\\frac{dy}{dx} = 3x^2 = 12 \\text{ at } x = 2",
    "\\delta y \\approx \\frac{dy}{dx}\\,\\delta x = 12 \\times p"
   ],
   "a": "12p",
   "say": [
    "First, the gradient at x equals two is twelve.",
    "Then the change in y is about the gradient times the change in x, which is p."
   ]
  }
 ]
});
