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
  ]
 },
 "hook": "The ellipse and the hyperbola complete the family of conics. A single number, the eccentricity, says how stretched each one is, and their foci and directrices follow the same rule as the parabola’s.",
 "ideas": [
  "The ellipse x squared over a squared plus y squared over b squared equals one has the parameter form a cos theta, b sine theta. Its eccentricity e is less than one, with b squared equal to a squared times one minus e squared.",
  "The hyperbola x squared over a squared minus y squared over b squared equals one can be parametrised with a cosh t, b sinh t. Its eccentricity is more than one, and b squared equals a squared times e squared minus one.",
  "Both curves have foci at plus or minus a e, nought, and directrices at x equals plus or minus a over e.",
  "The focus–directrix property unites all the conics: the distance to the focus is e times the distance to the directrix. e less than one gives an ellipse, e equal to one a parabola, and e more than one a hyperbola."
 ],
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
