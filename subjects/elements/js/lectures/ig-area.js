/* Elements lecture: Units, area and circles (Cambridge IGCSE 0580, E5.1–E5.3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-area",
 "viz": [
  "circ",
  {
   "kind": "sector"
  }
 ],
 "iv": {
  "0": [
   "table",
   {
    "h": [
     "m → cm",
     "length",
     "area",
     "volume"
    ],
    "r": [
     [
      "multiply by",
      "100",
      "10 000",
      "1 000 000"
     ]
    ]
   }
  ],
  "1": [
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
      2,
      4
     ]
    ],
    "s": [
     "b",
     "",
     ""
    ]
   }
  ]
 },
 "hook": "Area measures how much surface a shape covers. This lecture collects the formulae for triangles, parallelograms, trapezia and circles, cuts sectors out of circles, and converts area units correctly.",
 "ideas": [
  "A metre is a hundred centimetres, so a square metre is a hundred times a hundred, ten thousand square centimetres. A cubic metre is a million cubic centimetres, and a litre is a thousand cubic centimetres.",
  "A triangle is half base times perpendicular height. A parallelogram is base times height. A trapezium is half the sum of the parallel sides, times the height between them.",
  "The circumference of a circle is two pi r, and its area is pi r squared. Leave answers in terms of pi when the question asks for an exact answer.",
  "A sector is a fraction of a circle: the angle over three hundred and sixty. Multiply the circumference by that fraction for the arc length, and the area by it for the sector area."
 ],
 "examples": [
  {
   "q": "Find the area of a trapezium with parallel sides $7$ cm and $11$ cm that are $5$ cm apart.",
   "steps": [
    "\\tfrac12(a + b)h",
    "= \\tfrac12(7 + 11) \\times 5 = 45 \\text{ cm}^2"
   ],
   "a": "45\\text{ cm}^2"
  },
  {
   "q": "A sector has radius $9$ cm and angle $80^\\circ$. Find its arc length and its area.",
   "steps": [
    "\\text{arc} = \\dfrac{80}{360} \\times 2\\pi \\times 9 = 12.6 \\text{ cm}",
    "\\text{area} = \\dfrac{80}{360} \\times \\pi \\times 9^2 = 56.5 \\text{ cm}^2"
   ],
   "a": "12.6\\text{ cm},\\ 56.5\\text{ cm}^2"
  },
  {
   "q": "Convert $3.5$ m$^2$ to cm$^2$.",
   "steps": [
    "1 \\text{ m}^2 = 100 \\times 100 = 10\\,000 \\text{ cm}^2",
    "3.5 \\times 10\\,000 = 35\\,000 \\text{ cm}^2"
   ],
   "a": "35\\,000\\text{ cm}^2"
  }
 ]
});
