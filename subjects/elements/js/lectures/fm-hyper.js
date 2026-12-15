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
 "iv": {
  "3": [
   "plot",
   {
    "f": [
     "ln(x+sqrt(x^2+1))",
     "ln(x+sqrt(x^2-1))"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -3,
     3
    ],
    "sx": 1,
    "sy": 1
   }
  ]
 },
 "hook": "So today, we're going to meet a family of functions that look like trig, but are built from e to the x. And by the end, you'll be able to solve equations like cosh x equals two exactly, and integrate fractions that would otherwise need a long substitution. Picture a chain hanging between two hooks. It sags into a curve that looks a bit like a parabola, but it isn't one. It's a cosh curve, called a catenary, from the Latin word for chain.",
 "ideas": [
  "So what are these functions? Sinh x is e to the x minus e to the minus x, all over two. Cosh x is the same with a plus sign. And tanh x is sinh over cosh, just like tan is sine over cos. Have a look at the graphs. Cosh is the hanging chain, sinh is an S shape through the origin, and tanh flattens out between two horizontal asymptotes.",
  "Unlike sine and cos, these functions aren't periodic, so their ranges look different. All three are defined for every real x. Sinh x takes every real value. But cosh x is never less than one, because the two exponentials always add up to at least two. And tanh x stays strictly between minus one and one. Like cos, cosh is an even function, while sinh and tanh are odd.",
  "So what's the hyperbolic version of cos squared plus sine squared equals one? Square the definitions and subtract, and you get cosh squared x minus sinh squared x equals one. Here's the twist: there's a minus where the trig identity has a plus. There's a handy rule for converting trig identities, called Osborn's rule. Swap each trig function for its hyperbolic version, and change the sign of any term containing a product of two sines. It works for the double angle formulae too.",
  "Now the inverses. Because these functions are built from exponentials, their inverses come out as logarithms. Arsinh x is l n of x plus the square root of x squared plus one, for every x. Arcosh x is l n of x plus the square root of x squared minus one, but only for x at least one. Since cosh isn't one to one, we choose the positive value. So arcosh always gives an answer of nought or more.",
  "Artanh x is a half l n of one plus x over one minus x, and it only works between minus one and one. So where do these log forms come from? Let's derive one. Say y is arsinh x, so x is sinh y. Write sinh y using exponentials, and multiply through by e to the y. That gives a quadratic in e to the y. Solve it, and reject the negative root, because e to the y is always positive.",
  "Differentiating is clean. The derivative of sinh x is cosh x, and the derivative of cosh x is sinh x. Notice there's no minus sign this time, unlike cos. That's because differentiating e to the minus x gives a minus sign that fixes everything up. So in some ways, the hyperbolic functions are simpler than the trig ones.",
  "What about tanh? Use the quotient rule, and the identity you just met. The derivative of tanh x is sech squared x, where sech is one over cosh. And the chain rule works as usual, so tanh three x differentiates to three sech squared three x. Reverse these to integrate: cosh integrates to sinh, and sinh integrates to cosh.",
  "Now the integrals that make all this worthwhile. The integral of one over the square root of x squared plus a squared is arsinh of x over a. That's the hyperbolic partner of the arc sine integral. So when you see a plus inside the square root, think sinh. It's in the formula book, but recognising it is the real skill.",
  "And with a minus inside, the integral of one over the square root of x squared minus a squared is arcosh of x over a. That's for x bigger than a. For something that doesn't quite match, choose a substitution yourself. Use x equals a sinh u for a square root of x squared plus a squared, and x equals a cosh u for x squared minus a squared. The identity cosh squared minus sinh squared equals one then gets rid of the square root."
 ],
 "trap": "The identity is cosh squared minus sinh squared equals one. There's a minus sign where the trig identity has a plus.",
 "examples": [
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
   "q": "Show that $\\operatorname{artanh}x = \\frac12\\ln\\left(\\dfrac{1 + x}{1 - x}\\right)$ for $-1 < x < 1$.",
   "steps": [
    "y = \\operatorname{artanh}x \\Rightarrow x = \\tanh y = \\dfrac{e^{2y} - 1}{e^{2y} + 1}",
    "xe^{2y} + x = e^{2y} - 1 \\Rightarrow e^{2y}(1 - x) = 1 + x",
    "y = \\tfrac12\\ln\\left(\\dfrac{1 + x}{1 - x}\\right)"
   ],
   "a": "\\tfrac12\\ln\\left(\\dfrac{1 + x}{1 - x}\\right)",
   "say": [
    "Write x as tanh y, and multiply the top and bottom of the definition by e to the y.",
    "Multiply up, and collect the e to the two y terms.",
    "Take logs and halve. One minus x isn't zero, because x is less than one."
   ]
  },
  {
   "q": "Differentiate $\\tanh 3x$, and hence find $\\displaystyle\\int \\operatorname{sech}^2 3x\\,dx$.",
   "steps": [
    "\\dfrac{d}{dx}\\tanh 3x = 3\\operatorname{sech}^2 3x",
    "\\int \\operatorname{sech}^2 3x\\,dx = \\tfrac13\\tanh 3x + c"
   ],
   "a": "3\\operatorname{sech}^2 3x,\\ \\tfrac13\\tanh 3x + c",
   "say": [
    "By the chain rule, the derivative is three sech squared three x.",
    "So integrating sech squared three x gives a third tanh three x, plus c."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int \\frac{1}{\\sqrt{4x^2 + 9}}\\,dx$.",
   "steps": [
    "\\dfrac{1}{\\sqrt{4x^2 + 9}} = \\dfrac12 \\cdot \\dfrac{1}{\\sqrt{x^2 + \\frac94}}",
    "\\int = \\tfrac12\\operatorname{arsinh}\\dfrac{x}{\\frac32} + c",
    "= \\tfrac12\\operatorname{arsinh}\\tfrac{2x}{3} + c"
   ],
   "a": "\\tfrac12\\operatorname{arsinh}\\tfrac{2x}{3} + c",
   "say": [
    "Take the four out of the square root: it comes out as two. Now a is three halves.",
    "It's the arsinh integral, so the answer is a half arsinh of x over three halves.",
    "Tidy up: a half arsinh of two x over three, plus c."
   ]
  },
  {
   "q": "Evaluate $\\displaystyle\\int_2^4 \\frac{1}{\\sqrt{x^2 - 4}}\\,dx$, giving an exact answer.",
   "steps": [
    "\\int \\dfrac{1}{\\sqrt{x^2 - 2^2}}\\,dx = \\operatorname{arcosh}\\dfrac x2",
    "\\left[\\operatorname{arcosh}\\tfrac x2\\right]_2^4 = \\operatorname{arcosh}2 - \\operatorname{arcosh}1",
    "= \\ln(2 + \\sqrt3) - 0 = \\ln(2 + \\sqrt3)"
   ],
   "a": "\\ln(2 + \\sqrt3)",
   "say": [
    "A minus inside the square root means arcosh, with a equal to two.",
    "Put in the limits.",
    "Arcosh two is l n of two plus root three, and arcosh one is zero."
   ]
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
   "q": "Solve $\\cosh x = 2$, giving exact answers.",
   "steps": [
    "x = \\pm\\operatorname{arcosh} 2",
    "\\operatorname{arcosh} 2 = \\ln(2 + \\sqrt3)",
    "x = \\pm\\ln(2 + \\sqrt3)"
   ],
   "a": "\\pm\\ln(2 + \\sqrt3)"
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
