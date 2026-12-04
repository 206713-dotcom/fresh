/* Elements lecture: Integration techniques (Pearson Edexcel 9FM0, Further Pure 2 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-integ",
 "viz": [
  "plot",
  {
   "f": [
    "(2/3)*x^1.5"
   ],
   "x": [
    0,
    4
   ],
   "y": [
    0,
    6
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     0,
     0
    ],
    [
     3,
     3.464,
     "length 14/3"
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "sqrt(x)",
     "-sqrt(x)"
    ],
    "x": [
     -0.3,
     2.5
    ],
    "y": [
     -1.8,
     1.8
    ],
    "sx": 0.5,
    "sy": 0.5,
    "c": [
     "#2997ff",
     "rgba(41,151,255,.45)"
    ]
   }
  ]
 },
 "hook": "Integration measures more than area. This lecture builds reduction formulae for families of integrals, then finds the length of a curve and the area of a surface of revolution.",
 "ideas": [
  "A reduction formula links I n to I n minus one or I n minus two, usually by integration by parts. Work out the first one or two directly, then climb up the formula to the one you need.",
  "The length of a curve is the integral of the square root of one plus d y by d x squared, d x. For a parametric curve, use the square root of d x by d t squared plus d y by d t squared, d t.",
  "Rotate a curve about the x axis and its surface area is two pi times the integral of y d s, where d s is the little piece of arc length from the previous formula.",
  "Square roots of x squared plus one, or x squared minus one, often simplify with hyperbolic substitutions, because cosh squared minus sinh squared equals one."
 ],
 "examples": [
  {
   "q": "$I_n = \\displaystyle\\int_0^1 x^ne^x\\,dx$. Show that $I_n = e - nI_{n-1}$.",
   "steps": [
    "u = x^n,\\quad \\dfrac{dv}{dx} = e^x",
    "I_n = \\left[x^ne^x\\right]_0^1 - \\int_0^1 nx^{n-1}e^x\\,dx",
    "= e - nI_{n-1}"
   ],
   "a": "I_n = e - nI_{n-1}"
  },
  {
   "q": "Find the length of the curve $y = \\frac23x^{3/2}$ from $x = 0$ to $x = 3$.",
   "steps": [
    "\\dfrac{dy}{dx} = x^{\\frac12}",
    "s = \\int_0^3 \\sqrt{1 + x}\\,dx = \\left[\\tfrac23(1 + x)^{\\frac32}\\right]_0^3",
    "= \\tfrac23(8 - 1) = \\tfrac{14}{3}"
   ],
   "a": "\\tfrac{14}3"
  },
  {
   "q": "The curve $y = \\sqrt x$, $0 \\le x \\le 2$, is rotated through $2\\pi$ about the $x$-axis. Find the area of the surface.",
   "steps": [
    "y\\sqrt{1 + \\left(\\dfrac{dy}{dx}\\right)^2} = \\sqrt x\\sqrt{1 + \\tfrac{1}{4x}} = \\sqrt{x + \\tfrac14}",
    "S = 2\\pi\\int_0^2 \\sqrt{x + \\tfrac14}\\,dx = \\tfrac{4\\pi}{3}\\left[\\left(x + \\tfrac14\\right)^{\\frac32}\\right]_0^2",
    "= \\tfrac{4\\pi}{3}\\left(\\tfrac{27}{8} - \\tfrac18\\right) = \\tfrac{13\\pi}{3}"
   ],
   "a": "\\tfrac{13\\pi}3"
  }
 ]
});
