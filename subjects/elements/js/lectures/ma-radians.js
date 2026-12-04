/* Elements lecture: Radians (Pearson Edexcel 9MA0, Pure Year 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-radians",
 "viz": [
  "circ",
  {
   "kind": "sector"
  }
 ],
 "iv": {
  "0": [
   "unit",
   {}
  ],
  "3": [
   "plot",
   {
    "f": [
     "sin(x)",
     "x",
     "tan(x)"
    ],
    "x": [
     -1.5,
     1.5
    ],
    "y": [
     -1.6,
     1.6
    ],
    "sx": 0.5,
    "sy": 0.5
   }
  ]
 },
 "hook": "Degrees are a human invention; radians come from the circle itself. One radian is the angle where the arc equals the radius, and with radians the formulae for arcs, sectors and small angles become beautifully simple.",
 "ideas": [
  "A full turn is two pi radians, so pi radians is one hundred and eighty degrees. To convert degrees to radians, multiply by pi over one hundred and eighty.",
  "With the angle in radians, the arc length is r theta and the sector area is a half r squared theta. No fractions of three hundred and sixty are needed.",
  "A segment is a sector minus the triangle inside it. Its area is a half r squared, times theta minus sine theta.",
  "For small angles in radians, sine theta and tan theta are both close to theta, and cos theta is close to one minus a half theta squared. These approximations turn awkward expressions into simple ones."
 ],
 "examples": [
  {
   "q": "Convert $135^\\circ$ to radians, and $\\frac{5\\pi}{6}$ to degrees.",
   "steps": [
    "135 \\times \\dfrac{\\pi}{180} = \\dfrac{3\\pi}{4}",
    "\\dfrac{5\\pi}{6} \\times \\dfrac{180}{\\pi} = 150^\\circ"
   ],
   "a": "\\tfrac{3\\pi}{4},\\ 150^\\circ"
  },
  {
   "q": "A sector has radius $6$ cm and angle $1.2$ radians. Find its arc length and its area.",
   "steps": [
    "s = r\\theta = 6 \\times 1.2 = 7.2 \\text{ cm}",
    "A = \\tfrac12 r^2\\theta = \\tfrac12 \\times 36 \\times 1.2 = 21.6 \\text{ cm}^2"
   ],
   "a": "7.2\\text{ cm},\\ 21.6\\text{ cm}^2"
  },
  {
   "q": "A chord subtends $\\frac{\\pi}{3}$ at the centre of a circle of radius $10$ cm. Find the area of the minor segment.",
   "steps": [
    "\\tfrac12 r^2(\\theta - \\sin\\theta) = 50\\left(\\tfrac\\pi3 - \\tfrac{\\sqrt3}{2}\\right)",
    "= 50 \\times 0.1812 = 9.06 \\text{ cm}^2"
   ],
   "a": "9.06\\text{ cm}^2"
  },
  {
   "q": "For small $\\theta$, find an approximation to $\\dfrac{\\sin\\theta\\tan\\theta}{1 - \\cos\\theta}$.",
   "steps": [
    "\\sin\\theta \\approx \\theta,\\quad \\tan\\theta \\approx \\theta,\\quad 1 - \\cos\\theta \\approx \\tfrac{\\theta^2}{2}",
    "\\dfrac{\\theta^2}{\\theta^2 / 2} = 2"
   ],
   "a": "2"
  }
 ]
});
