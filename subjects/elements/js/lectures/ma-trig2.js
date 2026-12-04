/* Elements lecture: Trigonometry and modelling (Pearson Edexcel 9MA0, Pure Year 2 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-trig2",
 "viz": [
  "plot",
  {
   "f": [
    "3*cos(x)+4*sin(x)",
    "5*cos(x-0.9273)"
   ],
   "x": [
    0,
    6.3
   ],
   "y": [
    -6,
    6
   ],
   "sx": 1,
   "sy": 1,
   "hl": [
    5,
    -5
   ],
   "c": [
    "#2997ff",
    "rgba(255,214,10,.8)"
   ]
  }
 ],
 "hook": "The addition formulae are the engine of trigonometry. From them come the double-angle formulae, and from those the trick of combining a cos theta plus b sin theta into a single wave, which solves equations and finds maxima at once.",
 "ideas": [
  "Sine of A plus B is sine A cos B plus cos A sine B. Cos of A plus B is cos A cos B minus sine A sine B: notice the sign flips. Change plus to minus to get the formulae for A minus B.",
  "Put B equal to A, and you get the double-angle formulae: sine two A is two sine A cos A, and cos two A has three forms. Choose the form that leaves only one type of trig function in your equation.",
  "Any a cos theta plus b sine theta is a single wave, R cos of theta minus alpha. R is the square root of a squared plus b squared, and tan alpha is b over a.",
  "Once it is written as R cos of theta minus alpha, the maximum value is R, reached when theta equals alpha, and the minimum is minus R."
 ],
 "examples": [
  {
   "q": "Find the exact value of $\\sin 75^\\circ$.",
   "steps": [
    "\\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ",
    "= \\dfrac{\\sqrt2}{2} \\cdot \\dfrac{\\sqrt3}{2} + \\dfrac{\\sqrt2}{2} \\cdot \\dfrac12",
    "= \\dfrac{\\sqrt6 + \\sqrt2}{4}"
   ],
   "a": "\\dfrac{\\sqrt6 + \\sqrt2}{4}"
  },
  {
   "q": "Write $3\\cos\\theta + 4\\sin\\theta$ in the form $R\\cos(\\theta - \\alpha)$.",
   "steps": [
    "R\\cos\\alpha = 3,\\quad R\\sin\\alpha = 4",
    "R = \\sqrt{9 + 16} = 5",
    "\\tan\\alpha = \\tfrac43 \\Rightarrow \\alpha = 53.1^\\circ",
    "5\\cos(\\theta - 53.1^\\circ)"
   ],
   "a": "5\\cos(\\theta - 53.1^\\circ)"
  },
  {
   "q": "Solve $\\cos 2\\theta = \\sin\\theta$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "1 - 2\\sin^2\\theta = \\sin\\theta \\Rightarrow 2\\sin^2\\theta + \\sin\\theta - 1 = 0",
    "(2\\sin\\theta - 1)(\\sin\\theta + 1) = 0",
    "\\sin\\theta = \\tfrac12: \\ 30^\\circ,\\ 150^\\circ;\\quad \\sin\\theta = -1: \\ 270^\\circ"
   ],
   "a": "30^\\circ,\\ 150^\\circ,\\ 270^\\circ"
  }
 ]
});
