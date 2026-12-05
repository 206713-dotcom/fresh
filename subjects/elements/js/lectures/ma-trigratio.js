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
 "hook": "The sine and cosine rules solve any triangle, and the trigonometric graphs extend sine, cosine and tangent to every angle. This lecture covers both, including the ambiguous case that catches out so many students.",
 "ideas": [
  "Use the cosine rule with two sides and the angle between them, or with all three sides. Use the sine rule when you know a side with its opposite angle. The area is half a b sine C.",
  "The sine rule can give two possible angles, because sine of B equals sine of one eighty minus B. Check whether the obtuse one leaves room in the triangle: if it does, there are two triangles.",
  "The graphs give every solution. Sine is symmetrical about ninety degrees, cosine about zero and three sixty, and tangent repeats every one hundred and eighty degrees.",
  "Trigonometric graphs transform like any others. Sine of x plus thirty degrees is the sine graph moved left by thirty degrees; two sine x is stretched vertically by two."
 ],
 "examples": [
  {
   "q": "In triangle $ABC$, $a = 7$, $b = 8$ and $c = 9$. Find angle $A$.",
   "steps": [
    "\\cos A = \\dfrac{8^2 + 9^2 - 7^2}{2(8)(9)} = \\dfrac{96}{144}",
    "A = \\cos^{-1}\\tfrac23 = 48.2^\\circ"
   ],
   "a": "48.2^\\circ"
  },
  {
   "q": "In triangle $ABC$, $A = 30^\\circ$, $a = 5$ and $b = 8$. Find the possible values of $B$.",
   "steps": [
    "\\sin B = \\dfrac{8\\sin 30^\\circ}{5} = 0.8",
    "B = 53.1^\\circ \\text{ or } 180^\\circ - 53.1^\\circ = 126.9^\\circ",
    "\\text{Both fit, since } 30^\\circ + 126.9^\\circ < 180^\\circ"
   ],
   "a": "53.1^\\circ \\text{ or } 126.9^\\circ"
  },
  {
   "q": "Find the area of triangle $ABC$ with $a = 6$, $b = 9$ and $C = 120^\\circ$.",
   "steps": [
    "\\tfrac12 ab\\sin C = \\tfrac12 \\times 6 \\times 9 \\times \\sin 120^\\circ",
    "= 27 \\times \\tfrac{\\sqrt3}{2} = 23.4"
   ],
   "a": "23.4"
  }
 ]
});
