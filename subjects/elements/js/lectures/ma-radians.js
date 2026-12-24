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
 "hook": "So today, we're going to measure angles the way mathematicians actually prefer: in radians. And by the end, you'll be able to find arc lengths and sector areas in one line, and approximate sine of a tiny angle without a calculator. Have a look at this sector. Its arc is curved, but in radians its length is just the radius times the angle. No fractions of three hundred and sixty at all. So let's see where radians come from.",
 "ideas": [
  "So what is a radian? Take the radius of a circle and bend it round the edge. The angle it makes at the centre is one radian. Have a look at the circle on the board. The whole way round is two pi radii, so three hundred and sixty degrees is two pi radians, and one hundred and eighty degrees is pi. To convert degrees to radians, multiply by pi over one hundred and eighty.",
  "Now here's why radians are so useful. The arc length is just r theta, and the sector area is a half r squared theta. That feels pretty reasonable: a full circle has theta equals two pi, so the arc is two pi r, the circumference, and the area is pi r squared. But here's the trap: these formulas only work with theta in radians.",
  "What about a segment, the bit between a chord and the arc? It's the sector minus the triangle. The sector is a half r squared theta, and the triangle is a half r squared sine theta. So the segment is a half r squared, times theta minus sine theta. Check your calculator is in radians before you press sine.",
  "When theta is small and in radians, something lovely happens. Sine theta is about theta, tan theta is about theta, and cos theta is about one minus theta squared over two. Have a look at the board: near zero, the sine and tan curves hug the line y equals theta. So a messy expression with tiny angles can turn into simple algebra."
 ],
 "examples": [
  {
   "q": "Convert $135^\\circ$ to radians, and $\\frac{5\\pi}{6}$ to degrees.",
   "steps": [
    "135 \\times \\dfrac{\\pi}{180} = \\dfrac{3\\pi}{4}",
    "\\dfrac{5\\pi}{6} \\times \\dfrac{180}{\\pi} = 150^\\circ"
   ],
   "a": "\\tfrac{3\\pi}{4},\\ 150^\\circ",
   "say": [
    "Multiply by pi over one hundred and eighty: one hundred and thirty-five degrees is three pi over four.",
    "To go back, multiply by one hundred and eighty over pi: five pi over six is one hundred and fifty degrees."
   ]
  },
  {
   "q": "A sector has radius $6$ cm and angle $1.2$ radians. Find its arc length and its area.",
   "steps": [
    "s = r\\theta = 6 \\times 1.2 = 7.2 \\text{ cm}",
    "A = \\tfrac12 r^2\\theta = \\tfrac12 \\times 36 \\times 1.2 = 21.6 \\text{ cm}^2"
   ],
   "a": "7.2\\text{ cm},\\ 21.6\\text{ cm}^2",
   "say": [
    "Arc length is r theta: six times one point two, which is seven point two centimetres.",
    "Sector area is a half r squared theta: a half times thirty-six times one point two, which is twenty-one point six square centimetres."
   ]
  },
  {
   "q": "A chord subtends $\\frac{\\pi}{3}$ at the centre of a circle of radius $10$ cm. Find the area of the minor segment.",
   "steps": [
    "\\tfrac12 r^2(\\theta - \\sin\\theta) = 50\\left(\\tfrac\\pi3 - \\tfrac{\\sqrt3}{2}\\right)",
    "= 50 \\times 0.1812 = 9.06 \\text{ cm}^2"
   ],
   "a": "9.06\\text{ cm}^2",
   "say": [
    "Use the segment formula with r equals ten and theta equals pi over three.",
    "That's fifty times nought point one eight one two, which is nine point nought six square centimetres."
   ]
  },
  {
   "q": "For small $\\theta$, find an approximation to $\\dfrac{\\sin\\theta\\tan\\theta}{1 - \\cos\\theta}$.",
   "steps": [
    "\\sin\\theta \\approx \\theta,\\quad \\tan\\theta \\approx \\theta,\\quad 1 - \\cos\\theta \\approx \\tfrac{\\theta^2}{2}",
    "\\dfrac{\\theta^2}{\\theta^2 / 2} = 2"
   ],
   "a": "2",
   "say": [
    "Swap in the small-angle approximations: sine and tan are both about theta, and one minus cos theta is about theta squared over two.",
    "So the top is theta squared, the bottom is theta squared over two, and it simplifies to two."
   ]
  },
  {
   "q": "Given that $x$ is small, show that $\\dfrac{\\cos 3x - 1}{x\\sin 4x} \\approx -\\dfrac98$.",
   "steps": [
    "\\cos 3x \\approx 1 - \\dfrac{(3x)^2}{2} = 1 - \\tfrac92x^2 \\Rightarrow \\cos 3x - 1 \\approx -\\tfrac92x^2",
    "\\sin 4x \\approx 4x \\Rightarrow x\\sin 4x \\approx 4x^2",
    "\\dfrac{-\\frac92x^2}{4x^2} = -\\tfrac98"
   ],
   "a": "-\\tfrac98",
   "say": [
    "Use the cos approximation with three x as the angle: cos three x minus one is about minus nine halves x squared.",
    "Sine four x is about four x, so the bottom is about four x squared.",
    "The x squared cancels, leaving minus nine halves over four, which is minus nine eighths."
   ]
  },
  {
   "q": "A sector of radius $r$ cm and angle $0.8$ radians has perimeter $36$ cm. Find $r$ and the area of the sector.",
   "steps": [
    "2r + 0.8r = 36 \\Rightarrow 2.8r = 36",
    "r = 12.857\\ldots = 12.9 \\text{ cm}",
    "A = \\tfrac12r^2(0.8) = 0.4r^2 = 66.1 \\text{ cm}^2"
   ],
   "a": "r = 12.9\\text{ cm},\\ A = 66.1\\text{ cm}^2",
   "say": [
    "The perimeter is two radii plus the arc, and the arc is r times nought point eight.",
    "So two point eight r is thirty-six, and r is twelve point nine centimetres.",
    "The area is a half r squared times nought point eight, which is sixty-six point one square centimetres."
   ]
  }
 ]
});
