/* Elements lecture: Hyperbolic functions (Pearson Edexcel 9FM0, Core Pure 2 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-hyper",
 "viz": [
  "plot",
  {
   "f": [
    "(e^x-e^(-x))/2",
    "(e^x+e^(-x))/2",
    "(e^x-e^(-x))/(e^x+e^(-x))"
   ],
   "x": [
    -3,
    3
   ],
   "y": [
    -4,
    4
   ],
   "sx": 1,
   "sy": 1
  }
 ],
 "hook": "The hyperbolic functions, sinh, cosh and tanh, are built from exponentials, yet they behave strikingly like sine, cos and tan. A hanging chain takes the shape of a cosh curve.",
 "ideas": [
  "Sinh x is e to the x minus e to the minus x, over two. Cosh x is the same with a plus. Tanh is sinh over cosh. Cosh is always at least one; tanh stays between minus one and one.",
  "The key identity is cosh squared minus sinh squared equals one. Compare it with cos squared plus sine squared equals one: the sign is different, which is Osborn’s rule in action.",
  "The inverse functions have logarithm forms. Arsinh x is l n of x plus the square root of x squared plus one, and arcosh x is l n of x plus the square root of x squared minus one, for x at least one.",
  "Differentiating is clean: sinh gives cosh, and cosh gives sinh, with no minus sign.",
  "The integral of one over the square root of x squared plus a squared is arsinh of x over a. Recognising this form saves a long substitution."
 ],
 "examples": [
  {
   "q": "Solve $\\cosh x = 2$, giving exact answers.",
   "steps": [
    "x = \\pm\\operatorname{arcosh} 2",
    "\\operatorname{arcosh} 2 = \\ln(2 + \\sqrt3)",
    "x = \\pm\\ln(2 + \\sqrt3)"
   ],
   "a": "\\pm\\ln(2 + \\sqrt3)"
  },
  {
   "q": "Solve $3\\sinh x + \\cosh x = 1$.",
   "steps": [
    "\\tfrac32(e^x - e^{-x}) + \\tfrac12(e^x + e^{-x}) = 1",
    "2e^x - e^{-x} = 1 \\Rightarrow 2e^{2x} - e^x - 1 = 0",
    "(2e^x + 1)(e^x - 1) = 0 \\Rightarrow e^x = 1",
    "x = 0"
   ],
   "a": "x = 0"
  },
  {
   "q": "Use the definitions to show that $\\cosh^2 x - \\sinh^2 x = 1$.",
   "steps": [
    "\\cosh^2 x = \\tfrac14(e^{2x} + 2 + e^{-2x})",
    "\\sinh^2 x = \\tfrac14(e^{2x} - 2 + e^{-2x})",
    "\\cosh^2 x - \\sinh^2 x = \\tfrac14 \\times 4 = 1"
   ],
   "a": "1"
  },
  {
   "q": "Differentiate $y = \\sinh 3x\\cosh x$.",
   "steps": [
    "u = \\sinh 3x,\\quad v = \\cosh x",
    "\\dfrac{dy}{dx} = 3\\cosh 3x\\cosh x + \\sinh 3x\\sinh x"
   ],
   "a": "3\\cosh 3x\\cosh x + \\sinh 3x\\sinh x"
  },
  {
   "q": "Find $\\displaystyle\\int \\frac{1}{\\sqrt{x^2 + 9}}\\,dx$.",
   "steps": [
    "\\int \\dfrac{1}{\\sqrt{x^2 + 3^2}}\\,dx",
    "= \\operatorname{arsinh}\\tfrac x3 + c"
   ],
   "a": "\\operatorname{arsinh}\\tfrac x3 + c"
  }
 ]
});
