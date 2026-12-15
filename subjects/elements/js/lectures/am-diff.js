/* Elements lecture: am-diff (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-diff",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-3*x",
    "3*x^2-3"
   ],
   "x": [
    -2.5,
    2.5
   ],
   "y": [
    -4,
    6
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a"
   ]
  }
 ],
 "hook": "So today, we're going to measure how steep a curve is at a single point. And by the end, you'll be able to differentiate powers, exponentials, logs and trig functions, and combine them with the chain, product and quotient rules. Here's a bit of history. In the late sixteen hundreds, Isaac Newton in England and Gottfried Leibniz in Germany both invented calculus, and they argued for years about who got there first. The d y by d x notation we still use is Leibniz's. Have a look at the board: the blue curve, and below it the yellow curve of its gradient.",
 "ideas": [
  "So what does the gradient of a curve even mean? A curve keeps changing direction, so there's no single slope. Here's the idea. Take a point, and a second point a tiny step delta x along. The chord between them has gradient delta y over delta x. Now slide the second point closer and closer, so delta x shrinks towards zero. The chord's gradient settles down to one value, and that's the gradient of the curve at the point.",
  "Let's sort out the notation. The gradient function is called d y by d x, or f dash of x. If you differentiate it again, you get the second derivative, d two y by d x squared, or f double dash of x. It tells you how the gradient itself is changing. You'll use it later to tell maximum points from minimum points.",
  "Before you differentiate, here's a habit that saves marks. Rewrite everything as a power of x. A square root is a power of a half. One over x squared is x to the minus two. So four over root x is four x to the minus a half. The power rule then works for any fraction or negative power: bring the power down, and take one off.",
  "Now the standard results. x to the n differentiates to n x to the n minus one. e to the k x differentiates to k e to the k x, so e to the x is its own derivative, which is what makes e so special. And ln x differentiates to one over x. Learn these by heart. None of the calculus results are on the exam's list of formulas.",
  "And the trig ones. Sine differentiates to cos. Cos differentiates to minus sine. And tan differentiates to sec squared. But here's the catch: these only work with x in radians. In degrees you'd get an ugly extra factor, which is one reason mathematicians use radians.",
  "What if there's a function inside another function, like three x plus one, all to the five? Differentiate the outside, leaving the inside alone: five, times three x plus one to the four. Then multiply by the derivative of the inside, which is three. So the answer is fifteen, times three x plus one to the four. That's the chain rule.",
  "The chain rule works for every function, not just brackets. Write it as d y by d u times d u by d x. For e to the x squared, the inside is x squared, so you get two x e to the x squared. For ln of two x plus one, you get two over two x plus one. And for three x squared plus four, to the power a third, it's a third times the bracket to the minus two thirds, times six x, which simplifies to two x times the bracket to the minus two thirds.",
  "What about two functions multiplied together? Here's the surprising part: you can't just multiply their derivatives. Use the product rule: u d v by d x, plus v d u by d x. And for one function divided by another, use the quotient rule: v d u by d x, minus u d v by d x, all over v squared. Watch the order in the quotient rule, because the minus sign makes it matter."
 ],
 "examples": [
  {
   "q": "Differentiate $(3x^2 + 4)^{\\frac13}$ with respect to $x$.",
   "steps": [
    "\\frac{dy}{dx} = \\tfrac13(3x^2 + 4)^{-\\frac23} \\times 6x",
    "= 2x(3x^2 + 4)^{-\\frac23}"
   ],
   "a": "2x(3x^2 + 4)^{-\\frac23}",
   "say": [
    "First, bring down the third, take one off the power, and multiply by the derivative of the inside, six x.",
    "A third of six x is two x."
   ]
  },
  {
   "q": "$y = 4\\sqrt x - \\frac{6}{x^2}$. Find $\\frac{dy}{dx}$ and $\\frac{d^2y}{dx^2}$.",
   "steps": [
    "y = 4x^{\\frac12} - 6x^{-2}",
    "\\frac{dy}{dx} = 2x^{-\\frac12} + 12x^{-3}",
    "\\frac{d^2y}{dx^2} = -x^{-\\frac32} - 36x^{-4}"
   ],
   "a": "\\frac{dy}{dx} = \\frac{2}{\\sqrt x} + \\frac{12}{x^3}, \\quad \\frac{d^2y}{dx^2} = -\\frac{1}{x\\sqrt x} - \\frac{36}{x^4}",
   "say": [
    "First, rewrite both terms as powers of x.",
    "Differentiate each one: bring the power down, then take one off.",
    "Then differentiate again for the second derivative."
   ]
  },
  {
   "q": "Differentiate $e^{x^2}$, $\\ln(2x + 1)$ and $\\sin(3x + 1)$ with respect to $x$.",
   "steps": [
    "\\frac{d}{dx}e^{x^2} = 2x\\,e^{x^2}",
    "\\frac{d}{dx}\\ln(2x + 1) = \\frac{2}{2x + 1}",
    "\\frac{d}{dx}\\sin(3x + 1) = 3\\cos(3x + 1)"
   ],
   "a": "2xe^{x^2};\\ \\frac{2}{2x + 1};\\ 3\\cos(3x + 1)",
   "say": [
    "First, e to something stays the same, multiplied by the derivative of the power, two x.",
    "Then ln of something is one over it, times the derivative of the inside, two.",
    "Finally, sine becomes cos, times the derivative of the inside, three."
   ]
  }
 ]
});
