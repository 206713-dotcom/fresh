/* Elements lecture: Methods in calculus (Pearson Edexcel 9FM0, Further Pure 1 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-calc",
 "viz": [
  "plot",
  {
   "f": [
    "(e^(2x)-1)/(3x)"
   ],
   "x": [
    -1,
    1
   ],
   "y": [
    -0.5,
    2.5
   ],
   "sx": 0.5,
   "sy": 0.5,
   "pts": [
    [
     0,
     0.667,
     "limit ⅔"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "x^2*e^x"
    ],
    "x": [
     -4,
     1.5
    ],
    "y": [
     -0.5,
     3
    ],
    "sx": 1,
    "sy": 1,
    "tan": 0
   }
  ]
 },
 "hook": "This lecture collects three powerful calculus techniques: Leibniz’s theorem for repeated derivatives of products, L’Hôpital’s rule for limits, and the Weierstrass substitution for trigonometric integrals.",
 "ideas": [
  "Leibniz’s theorem gives the n th derivative of a product u v in one go. It looks like the binomial expansion: n choose r, times the n minus r th derivative of u, times the r th derivative of v. If u is a polynomial, most terms vanish.",
  "L’Hôpital’s rule: if a limit gives nought over nought, or infinity over infinity, the limit of f over g equals the limit of f dash over g dash. Check the indeterminate form first, and apply it again if necessary.",
  "The Weierstrass substitution, t equals tan of x over two, with d x equal to two over one plus t squared, d t, turns integrals of sine and cos into integrals of fractions in t."
 ],
 "examples": [
  {
   "q": "Find $\\dfrac{d^4}{dx^4}\\left(x^2e^x\\right)$.",
   "steps": [
    "\\binom40x^2e^x + \\binom41(2x)e^x + \\binom42(2)e^x",
    "= e^x(x^2 + 8x + 12)"
   ],
   "a": "e^x(x^2 + 8x + 12)"
  },
  {
   "q": "Use L'Hôpital's rule to find $\\displaystyle\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$.",
   "steps": [
    "\\tfrac00 \\text{: differentiate the top and the bottom}",
    "\\lim \\dfrac{\\sin x}{2x} \\text{ is } \\tfrac00 \\text{ again}",
    "\\lim \\dfrac{\\cos x}{2} = \\tfrac12"
   ],
   "a": "\\tfrac12"
  },
  {
   "q": "Use $t = \\tan\\frac x2$ to find $\\displaystyle\\int \\frac{1}{1 + \\cos x}\\,dx$.",
   "steps": [
    "1 + \\cos x = \\dfrac{2}{1 + t^2},\\quad dx = \\dfrac{2}{1 + t^2}\\,dt",
    "\\int \\dfrac{1 + t^2}{2} \\cdot \\dfrac{2}{1 + t^2}\\,dt = \\int 1\\,dt",
    "= t + c = \\tan\\tfrac x2 + c"
   ],
   "a": "\\tan\\tfrac x2 + c"
  }
 ]
});
