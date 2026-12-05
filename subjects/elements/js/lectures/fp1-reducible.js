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
 "hook": "Some differential equations look hopeless until the right substitution turns them into a type you already know. This lecture uses three standard substitutions to reduce difficult equations to separable, linear or constant-coefficient ones.",
 "ideas": [
  "For an equation where d y by d x depends only on y over x, substitute y equals v x. Then d y by d x is v plus x d v by d x, by the product rule, and the equation separates.",
  "A Bernoulli equation, d y by d x plus P y equals Q y to the n, becomes linear with z equals y to the power one minus n. Then use an integrating factor.",
  "An equation with x squared times the second derivative, x times the first derivative and y, becomes one with constant coefficients when x equals e to the u.",
  "Always finish by substituting back, so the answer is in the original variables x and y."
 ],
 "examples": [
  {
   "q": "Use $y = vx$ to solve $\\dfrac{dy}{dx} = \\dfrac{x + y}{x}$.",
   "steps": [
    "v + x\\dfrac{dv}{dx} = 1 + v",
    "\\dfrac{dv}{dx} = \\dfrac1x \\Rightarrow v = \\ln x + c",
    "y = x\\ln x + cx"
   ],
   "a": "y = x\\ln x + cx"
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
   "q": "Use $x = e^u$ to solve $x^2y'' + xy' - y = 0$.",
   "steps": [
    "x\\dfrac{dy}{dx} = \\dfrac{dy}{du},\\quad x^2\\dfrac{d^2y}{dx^2} = \\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}",
    "\\dfrac{d^2y}{du^2} - y = 0",
    "y = Ae^u + Be^{-u} = Ax + \\dfrac Bx"
   ],
   "a": "y = Ax + \\dfrac Bx"
  }
 ]
});
