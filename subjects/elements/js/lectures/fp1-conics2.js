/* Elements lecture: Conic sections 2 (Pearson Edexcel 9FM0, Further Pure 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-conics2",
 "viz": [
  "plot",
  {
   "x": [
    -5,
    5
   ],
   "y": [
    -3.8,
    3.8
   ],
   "sx": 1,
   "sy": 1,
   "par": [
    {
     "x": "3cos(t)",
     "y": "2sin(t)",
     "t": [
      0,
      "2pi"
     ]
    }
   ],
   "pts": [
    [
     -2.236,
     0,
     "focus"
    ],
    [
     2.236,
     0,
     "focus"
    ]
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "1.5*sqrt(x^2/4-1)",
     "-1.5*sqrt(x^2/4-1)",
     "0.75x",
     "-0.75x"
    ],
    "x": [
     -6,
     6
    ],
    "y": [
     -4.6,
     4.6
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "#2997ff",
     "rgba(245,245,247,.35)",
     "rgba(245,245,247,.35)"
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "1.5*sqrt(x^2/4-1)",
     "-1.5*sqrt(x^2/4-1)",
     "0.75x",
     "-0.75x"
    ],
    "x": [
     -6,
     6
    ],
    "y": [
     -4.6,
     4.6
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "#2997ff",
     "rgba(245,245,247,.35)",
     "rgba(245,245,247,.35)"
    ]
   }
  ],
  "5": [
   "plot",
   {
    "f": [
     "x+3.606"
    ],
    "x": [
     -5,
     5
    ],
    "y": [
     -3.8,
     3.8
    ],
    "sx": 1,
    "sy": 1,
    "par": [
     {
      "x": "3cos(t)",
      "y": "2sin(t)",
      "t": [
       0,
       "2pi"
      ]
     }
    ]
   }
  ]
 },
 "hook": "So today, we're going to complete the family of conics with the ellipse and the hyperbola. And by the end, you'll be able to find a conic's foci and directrices from its equation, and use one number to say how stretched it is. Here's where you've seen an ellipse before. In the early 1600s, Johannes Kepler worked out that each planet travels round the Sun in an ellipse, with the Sun at one focus. So the shapes in this lesson are the shapes of the solar system.",
 "ideas": [
  "Let's start with the ellipse, x squared over a squared plus y squared over b squared equals one. It's like a circle that's been stretched. Its parameter form is a cos theta, b sine theta, which you can check with cos squared plus sine squared equals one. How stretched it is gets measured by the eccentricity, e. For an ellipse, e is less than one, and b squared equals a squared times one minus e squared.",
  "The hyperbola has a minus sign: x squared over a squared minus y squared over b squared equals one. You can parametrise it with a cosh t, b sinh t, because cosh squared minus sinh squared is one. That gives the right-hand branch. For a hyperbola, the eccentricity is more than one. And here's the trap: b squared equals a squared times e squared minus one, with the bracket the other way round.",
  "There's another parameter form for the hyperbola: a sec theta, b tan theta. That works because sec squared minus tan squared is one, and it covers both branches. Have a look at the dashed lines. Those are the asymptotes, y equals plus or minus b over a, x. Far from the centre, the hyperbola gets closer and closer to them.",
  "Both curves have two foci, at plus or minus a e, nought, on the x axis. And they have two directrices, the vertical lines x equals plus or minus a over e. Notice how they're arranged. For an ellipse, the foci are inside the curve and the directrices are outside it. For a hyperbola, it's the other way round.",
  "So what links all the conics? The focus directrix property. Pick any point on the curve. Its distance to a focus is e times its distance to the matching directrix. When e is less than one, you get an ellipse. When it's exactly one, a parabola. And when it's more than one, a hyperbola.",
  "Tangents and normals work just as before: find the gradient by differentiating implicitly, or with the parameter. And to test whether a line, y equals m x plus c, is a tangent, substitute and set the discriminant to zero. For the ellipse, that gives c squared equals a squared m squared plus b squared. For the hyperbola, it's a squared m squared minus b squared. Notice that familiar change of sign.",
  "Last, loci. A question might ask for the path traced by the midpoint of a chord, or by the point where two lines meet, as a point moves round the curve. Write that point's coordinates in terms of the parameter. Then eliminate the parameter, using an identity like cos squared plus sine squared equals one. What's left is the Cartesian equation of the locus."
 ],
 "trap": "The formulae for b squared differ by a sign. For an ellipse, b squared is a squared times one minus e squared; for a hyperbola, it's a squared times e squared minus one.",
 "examples": [
  {
   "q": "Find the eccentricity, the foci and the directrices of $\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1$.",
   "steps": [
    "16 = 25(1 - e^2) \\Rightarrow e = \\tfrac35",
    "\\text{foci } (\\pm 3, 0)",
    "\\text{directrices } x = \\pm\\tfrac{25}{3}"
   ],
   "a": "e = \\tfrac35,\\ (\\pm3, 0),\\ x = \\pm\\tfrac{25}3"
  },
  {
   "q": "For the hyperbola $\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1$, find the eccentricity, the foci, the directrices and the asymptotes.",
   "steps": [
    "9 = 16(e^2 - 1) \\Rightarrow e^2 = \\tfrac{25}{16} \\Rightarrow e = \\tfrac54",
    "\\text{foci } (\\pm ae, 0) = (\\pm 5, 0)",
    "\\text{directrices } x = \\pm\\tfrac ae = \\pm\\tfrac{16}{5}",
    "\\text{asymptotes } y = \\pm\\tfrac34x"
   ],
   "a": "e = \\tfrac54,\\ (\\pm5, 0),\\ x = \\pm\\tfrac{16}5,\\ y = \\pm\\tfrac34x",
   "say": [
    "For a hyperbola, b squared is a squared times e squared minus one, so e is five quarters.",
    "The foci are at plus or minus a e: plus or minus five.",
    "The directrices are at plus or minus a over e: sixteen fifths.",
    "And the asymptotes are y equals plus or minus b over a, x: three quarters."
   ]
  },
  {
   "q": "Find the equation of the tangent to $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$ at the point $(3\\cos\\theta, 2\\sin\\theta)$.",
   "steps": [
    "\\dfrac{dy}{dx} = \\dfrac{2\\cos\\theta}{-3\\sin\\theta}",
    "y - 2\\sin\\theta = -\\dfrac{2\\cos\\theta}{3\\sin\\theta}(x - 3\\cos\\theta)",
    "3y\\sin\\theta - 6\\sin^2\\theta = -2x\\cos\\theta + 6\\cos^2\\theta",
    "2x\\cos\\theta + 3y\\sin\\theta = 6"
   ],
   "a": "2x\\cos\\theta + 3y\\sin\\theta = 6",
   "say": [
    "Divide d y by d theta by d x by d theta.",
    "Use the point and the gradient.",
    "Multiply through by three sine theta.",
    "Collect the terms, and use cos squared plus sine squared equals one."
   ]
  },
  {
   "q": "Find the values of $c$ for which $y = x + c$ is a tangent to $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$.",
   "steps": [
    "4x^2 + 9(x + c)^2 = 36 \\Rightarrow 13x^2 + 18cx + 9c^2 - 36 = 0",
    "(18c)^2 - 4(13)(9c^2 - 36) = 0 \\Rightarrow -144c^2 + 1872 = 0",
    "c^2 = 13 \\Rightarrow c = \\pm\\sqrt{13}"
   ],
   "a": "c = \\pm\\sqrt{13}",
   "say": [
    "Substitute the line into the ellipse and collect the terms.",
    "Set the discriminant to zero.",
    "So c squared is thirteen. That matches a squared m squared plus b squared: nine plus four."
   ]
  },
  {
   "q": "$P(3\\cos\\theta, 2\\sin\\theta)$ moves on the ellipse $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$, and $A$ is $(3, 0)$. Find the locus of the midpoint $M$ of $AP$.",
   "steps": [
    "M = \\left(\\tfrac{3\\cos\\theta + 3}{2},\\ \\sin\\theta\\right)",
    "\\cos\\theta = \\dfrac{2x - 3}{3},\\quad \\sin\\theta = y",
    "\\left(\\dfrac{2x - 3}{3}\\right)^2 + y^2 = 1 \\Rightarrow (2x - 3)^2 + 9y^2 = 9"
   ],
   "a": "(2x - 3)^2 + 9y^2 = 9",
   "say": [
    "Average the coordinates of A and P.",
    "Make cos theta and sine theta the subjects.",
    "Then use cos squared plus sine squared equals one to remove theta. The locus is a smaller ellipse."
   ]
  },
  {
   "q": "Find the eccentricity of the hyperbola $\\dfrac{x^2}{9} - \\dfrac{y^2}{16} = 1$.",
   "steps": [
    "16 = 9(e^2 - 1)",
    "e^2 = \\tfrac{25}{9} \\Rightarrow e = \\tfrac53"
   ],
   "a": "\\tfrac53"
  },
  {
   "q": "Show that the point $(3\\cos\\theta, 2\\sin\\theta)$ lies on $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$.",
   "steps": [
    "\\tfrac{9\\cos^2\\theta}{9} + \\tfrac{4\\sin^2\\theta}{4} = \\cos^2\\theta + \\sin^2\\theta",
    "= 1"
   ],
   "a": "\\text{it lies on the ellipse}"
  }
 ]
});
