/* Elements lecture: Trigonometric ratios (Pearson Edexcel 9MA0, Pure Year 1 · Ch 9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-trigratio",
 "viz": [
  "tri",
  {
   "p": [
    [
     0,
     0
    ],
    [
     6,
     0
    ],
    [
     4,
     3
    ]
   ],
   "l": [
    "A",
    "B",
    "C"
   ],
   "s": [
    "c",
    "a",
    "b"
   ],
   "ang": [
    [
     0,
     "A"
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "unit",
   {
    "wave": true
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "sin(x*pi/180)",
     "cos(x*pi/180)"
    ],
    "x": [
     0,
     360
    ],
    "y": [
     -1.4,
     1.4
    ],
    "sx": 90,
    "sy": 0.5
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "sin(x*pi/180)",
     "sin((x+30)*pi/180)"
    ],
    "x": [
     0,
     360
    ],
    "y": [
     -1.4,
     1.4
    ],
    "sx": 90,
    "sy": 0.5
   }
  ]
 },
 "hook": "So today, we're going to solve any triangle you like, not just right-angled ones. And by the end, you'll be able to find a missing side or angle, spot when there are two possible triangles, and sketch the sine, cosine and tangent graphs from memory. Have a look at this triangle. No right angle anywhere. Back at GCSE that would have stopped you, but with the sine rule and the cosine rule, three facts are enough to find everything else. So let's see how.",
 "ideas": [
  "So which rule do you use? Well, the cosine rule links all three sides and one angle: a squared equals b squared plus c squared minus two b c cos A. Use it when you know two sides and the angle between them, or all three sides. The sine rule says a over sine A equals b over sine B: use it when you know a side and the angle opposite. And the area is a half a b sine C, with C the angle between a and b.",
  "Here's the surprising part about the sine rule. If it gives sine B equals nought point eight, there are two angles with that sine: fifty-three point one degrees, and one hundred and eighty minus that, one hundred and twenty-six point nine. So there can be two different triangles. Check each one: if the angles still add to less than one hundred and eighty, both fit.",
  "Why do those two angles have the same sine? Have a look at the wave on the board. Sine is symmetrical about ninety degrees, so sine theta equals sine of one hundred and eighty minus theta. Cosine is symmetrical about zero, so cos theta equals cos of three hundred and sixty minus theta. And tan repeats every one hundred and eighty degrees.",
  "Now the graphs themselves. Sine and cosine are waves that repeat every three hundred and sixty degrees, and they never go above one or below minus one. Cosine is just sine moved ninety degrees to the left. Tan is different: it repeats every one hundred and eighty degrees and shoots off to infinity at ninety and two hundred and seventy, where cos is zero. Those are its asymptotes.",
  "And these graphs transform just like any other. y equals sine of x plus thirty degrees moves left by thirty degrees: inside the bracket does the opposite, remember. y equals two sine x is twice as tall. And sine two x squashes the wave, so it repeats every one hundred and eighty degrees instead of three hundred and sixty. Have a look at the two waves on the board. The shifted one is the same wave, just starting thirty degrees earlier."
 ],
 "examples": [
  {
   "q": "In triangle $ABC$, $a = 7$, $b = 8$ and $c = 9$. Find angle $A$.",
   "steps": [
    "\\cos A = \\dfrac{8^2 + 9^2 - 7^2}{2(8)(9)} = \\dfrac{96}{144}",
    "A = \\cos^{-1}\\tfrac23 = 48.2^\\circ"
   ],
   "a": "48.2^\\circ",
   "say": [
    "We know all three sides, so use the cosine rule rearranged for cos A: ninety-six over one hundred and forty-four.",
    "So cos A is two thirds, and A is forty-eight point two degrees."
   ]
  },
  {
   "q": "In triangle $ABC$, $A = 30^\\circ$, $a = 5$ and $b = 8$. Find the possible values of $B$.",
   "steps": [
    "\\sin B = \\dfrac{8\\sin 30^\\circ}{5} = 0.8",
    "B = 53.1^\\circ \\text{ or } 180^\\circ - 53.1^\\circ = 126.9^\\circ",
    "\\text{Both fit, since } 30^\\circ + 126.9^\\circ < 180^\\circ"
   ],
   "a": "53.1^\\circ \\text{ or } 126.9^\\circ",
   "say": [
    "Use the sine rule: sine B is eight times sine thirty, over five, which is nought point eight.",
    "So B is fifty-three point one degrees, or one hundred and eighty minus that, one hundred and twenty-six point nine.",
    "Check: thirty plus one hundred and twenty-six point nine is still under one hundred and eighty, so both triangles exist."
   ]
  },
  {
   "q": "Find the area of triangle $ABC$ with $a = 6$, $b = 9$ and $C = 120^\\circ$.",
   "steps": [
    "\\tfrac12 ab\\sin C = \\tfrac12 \\times 6 \\times 9 \\times \\sin 120^\\circ",
    "= 27 \\times \\tfrac{\\sqrt3}{2} = 23.4"
   ],
   "a": "23.4",
   "say": [
    "Use a half a b sine C with the angle between the two sides.",
    "Sine one hundred and twenty is root three over two, so the area is about twenty-three point four."
   ]
  },
  {
   "q": "State the period of $y = \\tan 2x$ and of $y = \\cos\\left(\\frac{x}{2}\\right)$.",
   "steps": [
    "\\tan x \\text{ has period } 180^\\circ; \\ 2x \\text{ halves it: } 90^\\circ",
    "\\cos x \\text{ has period } 360^\\circ; \\ \\tfrac x2 \\text{ doubles it: } 720^\\circ"
   ],
   "a": "90^\\circ \\text{ and } 720^\\circ",
   "say": [
    "Tan x repeats every one hundred and eighty degrees, and two x is a horizontal stretch by a half, so tan two x repeats every ninety degrees.",
    "Cos x repeats every three hundred and sixty degrees, and x over two stretches it by two, so the period is seven hundred and twenty degrees."
   ]
  },
  {
   "q": "In triangle $ABC$, $b = 7$, $c = 10$ and $A = 50^\\circ$. Find $a$.",
   "steps": [
    "a^2 = 7^2 + 10^2 - 2(7)(10)\\cos 50^\\circ",
    "a^2 = 149 - 140\\cos 50^\\circ = 59.01",
    "a = 7.68"
   ],
   "a": "7.68",
   "say": [
    "We know two sides and the angle between them, so it's the cosine rule.",
    "Forty-nine plus one hundred is one hundred and forty-nine, take away one hundred and forty times cos fifty degrees: fifty-nine point nought one.",
    "Square root, and a is seven point six eight, to three significant figures."
   ]
  }
 ]
});
