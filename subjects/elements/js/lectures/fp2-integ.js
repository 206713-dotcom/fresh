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
  "3": [
   "plot",
   {
    "x": [
     -1.5,
     4.8
    ],
    "y": [
     -2.6,
     2.6
    ],
    "sx": 1,
    "sy": 1,
    "pol": [
     {
      "r": "2+2*cos(t)",
      "t": [
       0,
       "2pi"
      ]
     }
    ]
   }
  ],
  "4": [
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
 "hook": "So today, we're going to measure curves: their length, and the area of the surface you get when you spin them. And by the end, you'll be able to find the length of a cardioid, and prove that the surface of a sphere is four pi r squared. Here's some history. Archimedes found the surface area of a sphere more than two thousand years ago, using clever geometry. He was so proud of it that he asked for a sphere and a cylinder to be carved on his tomb. With calculus, we can do it in three lines.",
 "ideas": [
  "Let's start with reduction formulae. Suppose I n is an integral with a power n in it. Integrating by parts usually turns it into a similar integral with a smaller power. So you get a formula linking I n to I n minus one, or to I n minus two. Then you only need to work out the simplest one directly, and the formula climbs up to the one you want.",
  "Here's a classic: I n is the integral of sine to the n of x, from nought to pi over two. Write sine to the n as sine to the n minus one, times sine x. Integrate by parts, and the boundary term vanishes at both limits. You'll get a cos squared in the integral, so replace it with one minus sine squared. Then rearrange: n I n equals n minus one, times I n minus two.",
  "So how long is a curve? Zoom in on a tiny piece. It's almost straight, so by Pythagoras, its length is the square root of d x squared plus d y squared. Add up all the pieces, and you get the arc length formula. In Cartesian form, it's the integral of root one plus d y by d x squared, d x. And in parametric form, it's root of d x by d t squared plus d y by d t squared, d t.",
  "And in polar form? A tiny piece has a part along the radius, d r, and a part going round, r d theta. So by Pythagoras again, the arc length is the integral of root r squared plus d r by d theta squared. Have a look at this cardioid. Its length comes out as a whole number, sixteen, which is a lovely surprise.",
  "Now spin the curve round the x axis. Each tiny piece of length d s sweeps out a thin band, like a slice of a lampshade. Its radius is y, so its area is two pi y times d s. Add them all up, and the surface area is two pi times the integral of y d s. Have a look at the curve and its mirror image: that's the surface of revolution, seen from the side.",
  "The same idea works in any form. In parametric form, d s is root of d x by d t squared, plus d y by d t squared, times d t. So the surface area is two pi times the integral of y times that. If you spin about the y axis instead, the radius is x, so use x in place of y. And in polar form, the radius is r sine theta.",
  "These integrals often have awkward square roots in them, like root one plus x squared. That's where hyperbolic substitutions help. If you see root one plus x squared, try x equals sinh u, because one plus sinh squared is cosh squared. If you see root x squared minus one, try x equals cosh u. And don't forget to change the limits."
 ],
 "trap": "For surface area, the radius of each band is y, the distance from the axis, so the integrand is y d s, not just d s.",
 "examples": [
  {
   "q": "$I_n = \\displaystyle\\int_0^{\\pi/2}\\sin^n x\\,dx$. Show that $nI_n = (n - 1)I_{n-2}$ for $n \\ge 2$, and find $I_4$.",
   "steps": [
    "I_n = \\int_0^{\\pi/2}\\sin^{n-1}x\\sin x\\,dx = \\left[-\\sin^{n-1}x\\cos x\\right]_0^{\\pi/2} + (n - 1)\\int_0^{\\pi/2}\\sin^{n-2}x\\cos^2 x\\,dx",
    "= 0 + (n - 1)\\int_0^{\\pi/2}\\sin^{n-2}x\\left(1 - \\sin^2 x\\right)dx = (n - 1)I_{n-2} - (n - 1)I_n",
    "nI_n = (n - 1)I_{n-2}",
    "I_0 = \\tfrac\\pi2,\\quad I_2 = \\tfrac12 \\cdot \\tfrac\\pi2 = \\tfrac\\pi4,\\quad I_4 = \\tfrac34 \\cdot \\tfrac\\pi4 = \\tfrac{3\\pi}{16}"
   ],
   "a": "I_4 = \\tfrac{3\\pi}{16}",
   "say": [
    "Split off one sine, and integrate by parts.",
    "The boundary term is nought at both ends. Replace cos squared with one minus sine squared.",
    "Collect the I n terms on the left.",
    "Start from I nought, which is pi over two, and climb up: I four is three pi over sixteen."
   ]
  },
  {
   "q": "Find the length of the cardioid $r = 2(1 + \\cos\\theta)$.",
   "steps": [
    "r^2 + \\left(\\dfrac{dr}{d\\theta}\\right)^2 = 4(1 + \\cos\\theta)^2 + 4\\sin^2\\theta = 8(1 + \\cos\\theta) = 16\\cos^2\\tfrac\\theta2",
    "s = 2\\int_0^\\pi 4\\cos\\tfrac\\theta2\\,d\\theta",
    "= 2\\left[8\\sin\\tfrac\\theta2\\right]_0^\\pi = 16"
   ],
   "a": "16",
   "say": [
    "Expand and use cos squared plus sine squared. Then the double angle formula makes it a perfect square.",
    "It's symmetrical about the initial line, so double the top half, where cos of theta over two is positive.",
    "So the length is sixteen."
   ]
  },
  {
   "q": "Find the length of the astroid $x = \\cos^3 t$, $y = \\sin^3 t$, $0 \\le t \\le 2\\pi$.",
   "steps": [
    "\\dot x = -3\\cos^2 t\\sin t,\\quad \\dot y = 3\\sin^2 t\\cos t",
    "\\sqrt{\\dot x^2 + \\dot y^2} = 3|\\sin t\\cos t|",
    "s = 4\\int_0^{\\pi/2} 3\\sin t\\cos t\\,dt = 4\\left[\\tfrac32\\sin^2 t\\right]_0^{\\pi/2} = 6"
   ],
   "a": "6",
   "say": [
    "Differentiate both with the chain rule.",
    "Square, add, and take out the common factor: three times sine t cos t.",
    "Use the four-fold symmetry and integrate over the first quarter: the length is six."
   ]
  },
  {
   "q": "Use $x = r\\cos t$, $y = r\\sin t$, $0 \\le t \\le \\pi$, to show that a sphere of radius $r$ has surface area $4\\pi r^2$.",
   "steps": [
    "\\dot x^2 + \\dot y^2 = r^2\\sin^2 t + r^2\\cos^2 t = r^2",
    "S = 2\\pi\\int_0^\\pi r\\sin t \\cdot r\\,dt",
    "= 2\\pi r^2\\left[-\\cos t\\right]_0^\\pi = 4\\pi r^2"
   ],
   "a": "4\\pi r^2",
   "say": [
    "The speed along the semicircle is just r.",
    "Spin the semicircle round the x axis: two pi times y, times d s.",
    "Integrate: two pi r squared times two."
   ]
  },
  {
   "q": "Use $x = \\sinh u$ to find the length of $y = \\tfrac12x^2$ from $x = 0$ to $x = 1$.",
   "steps": [
    "s = \\int_0^1\\sqrt{1 + x^2}\\,dx",
    "x = \\sinh u: \\ \\int_0^{\\text{arsinh}\\,1}\\cosh^2 u\\,du = \\tfrac12\\left[u + \\sinh u\\cosh u\\right]_0^{\\text{arsinh}\\,1}",
    "= \\tfrac12\\left(\\ln(1 + \\sqrt2) + \\sqrt2\\right) = 1.15"
   ],
   "a": "\\tfrac12\\left(\\sqrt2 + \\ln(1 + \\sqrt2)\\right) \\approx 1.15",
   "say": [
    "The gradient is x, so the integrand is root one plus x squared.",
    "Substitute x equals sinh u. Use the double angle form of cosh squared, and change the limits.",
    "Arsinh one is l n of one plus root two, and cosh of it is root two. So the length is about one point one five."
   ]
  },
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
