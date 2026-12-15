/* Elements lecture: Reducible differential equations (Pearson Edexcel 9FM0, Further Pure 1 · Ch 9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-reducible",
 "viz": [
  "plot",
  {
   "x": [
    0.3,
    3
   ],
   "y": [
    -2,
    4
   ],
   "sx": 0.5,
   "sy": 1,
   "field": "(y+x)/x",
   "sol": [
    1,
    0
   ]
  }
 ],
 "hook": "So today, we're going to tackle differential equations that don't fit any method you know, at least not at first. And by the end, you'll be able to use a given substitution to turn them into a type you can solve. Think of it like finding the right key for a lock. The equation looks impossible, but the right change of variable makes it separable, linear, or one with constant coefficients. The exam always tells you which substitution to use. Your job is to carry it through carefully.",
 "ideas": [
  "Let's start with equations where d y by d x depends only on y over x, like x plus y, over x. Substitute y equals v x, where v is a new function of x. Here's the key step: by the product rule, d y by d x is v plus x d v by d x. Put that in, and the v on its own often cancels. What's left separates, with v on one side and x on the other.",
  "Next, Bernoulli equations: d y by d x plus P y equals Q y to the n. That power of y spoils the integrating factor method. So substitute z equals y to the power one minus n. Divide the whole equation by y to the n, and the equation in z turns out to be linear. Then use an integrating factor, as usual. Be careful with the chain rule when you find d z by d x.",
  "Now a second order type: a x squared y double dash, plus b x y dash, plus c y, equals f of x. The powers of x match the order of each derivative, and that's the clue. Substitute x equals e to the u. Then x d y by d x becomes d y by d u, and x squared times the second derivative becomes the second derivative in u, minus the first. The x's vanish, leaving constant coefficients.",
  "However you get there, finish properly. Solve the new equation, then substitute back to get the answer in x and y. With y equals v x, replace v by y over x. With x equals e to the u, e to the u is x, and u is l n x. An answer left in v or u won't get full marks."
 ],
 "trap": "Differentiate the substitution with the product rule: the derivative of v x is v plus x d v by d x, not just x d v by d x.",
 "examples": [
  {
   "q": "Use $y = vx$ to find the general solution of $\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2}{xy}$, for $x > 0$.",
   "steps": [
    "v + x\\dfrac{dv}{dx} = \\dfrac{1 + v^2}{v} = \\dfrac1v + v",
    "x\\dfrac{dv}{dx} = \\dfrac1v \\Rightarrow \\int v\\,dv = \\int \\dfrac1x\\,dx",
    "\\tfrac12v^2 = \\ln x + c",
    "y^2 = 2x^2(\\ln x + c)"
   ],
   "a": "y^2 = 2x^2(\\ln x + c)",
   "say": [
    "Substitute: the left side is v plus x d v by d x, and the right side divides through by x squared.",
    "The v's cancel, so separate the variables.",
    "Integrate both sides.",
    "Replace v by y over x, and tidy up."
   ]
  },
  {
   "q": "Use $z = y^{-1}$ to solve $\\dfrac{dy}{dx} + \\dfrac yx = xy^2$, for $x > 0$.",
   "steps": [
    "\\dfrac{dz}{dx} = -y^{-2}\\dfrac{dy}{dx}",
    "\\text{Divide by } y^2: \\ -\\dfrac{dz}{dx} + \\dfrac zx = x \\Rightarrow \\dfrac{dz}{dx} - \\dfrac zx = -x",
    "\\text{Integrating factor } \\tfrac1x: \\ \\dfrac{d}{dx}\\left(\\dfrac zx\\right) = -1 \\Rightarrow z = -x^2 + cx",
    "y = \\dfrac{1}{cx - x^2}"
   ],
   "a": "y = \\dfrac{1}{cx - x^2}",
   "say": [
    "Differentiate the substitution with the chain rule.",
    "Divide the equation by y squared, and replace each part with z. It's linear now.",
    "The integrating factor is one over x. Integrate, and multiply by x.",
    "Finally, y is one over z."
   ]
  },
  {
   "q": "Use $x = e^u$ to find the general solution of $x^2\\dfrac{d^2y}{dx^2} - 2x\\dfrac{dy}{dx} + 2y = x^3$.",
   "steps": [
    "x\\dfrac{dy}{dx} = \\dfrac{dy}{du},\\quad x^2\\dfrac{d^2y}{dx^2} = \\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}",
    "\\dfrac{d^2y}{du^2} - 3\\dfrac{dy}{du} + 2y = e^{3u}",
    "\\text{CF } Ae^u + Be^{2u};\\quad \\text{try } \\lambda e^{3u}: \\ 2\\lambda = 1 \\Rightarrow \\lambda = \\tfrac12",
    "y = Ax + Bx^2 + \\tfrac12x^3"
   ],
   "a": "y = Ax + Bx^2 + \\tfrac12x^3",
   "say": [
    "Use the standard results for x equals e to the u.",
    "Substitute, and the right side x cubed becomes e to the three u.",
    "The auxiliary equation has roots one and two. Try lambda e to the three u: lambda is a half.",
    "Swap e to the u back to x."
   ]
  },
  {
   "q": "Use $x = e^u$ to solve $x^2y'' + xy' - y = 0$.",
   "steps": [
    "x\\dfrac{dy}{dx} = \\dfrac{dy}{du},\\quad x^2\\dfrac{d^2y}{dx^2} = \\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}",
    "\\dfrac{d^2y}{du^2} - y = 0",
    "y = Ae^u + Be^{-u} = Ax + \\dfrac Bx"
   ],
   "a": "y = Ax + \\dfrac Bx"
  },
  {
   "q": "Use $z = y^{-1}$ to solve $\\dfrac{dy}{dx} + y = y^2$.",
   "steps": [
    "\\dfrac{dz}{dx} = -y^{-2}\\dfrac{dy}{dx}",
    "\\text{Divide by } y^2: \\ -\\dfrac{dz}{dx} + z = 1",
    "\\dfrac{dz}{dx} - z = -1 \\Rightarrow z = 1 + ce^x",
    "y = \\dfrac{1}{1 + ce^x}"
   ],
   "a": "y = \\dfrac{1}{1 + ce^x}"
  },
  {
   "q": "Use $y = vx$ to solve $\\dfrac{dy}{dx} = \\dfrac{x + y}{x}$.",
   "steps": [
    "v + x\\dfrac{dv}{dx} = 1 + v",
    "\\dfrac{dv}{dx} = \\dfrac1x \\Rightarrow v = \\ln x + c",
    "y = x\\ln x + cx"
   ],
   "a": "y = x\\ln x + cx"
  }
 ]
});
