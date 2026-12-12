/* Elements lecture: Units, area and circles (Cambridge IGCSE 0580 Core, C5.1–C5.3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-area",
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
     "change",
     "multiply by"
    ],
    "r": [
     [
      "km to m",
      "1000"
     ],
     [
      "m to cm",
      "100"
     ],
     [
      "cm to mm",
      "10"
     ],
     [
      "kg to g",
      "1000"
     ],
     [
      "litres to ml",
      "1000"
     ]
    ]
   }
  ],
  "1": [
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
  "2": [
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
  ],
  "3": [
   "table",
   {
    "h": [
     "circle, r = 5",
     "formula",
     "in terms of π"
    ],
    "r": [
     [
      "circumference",
      "2πr",
      "10π"
     ],
     [
      "area",
      "πr²",
      "25π"
     ]
    ]
   }
  ],
  "4": [
   "circ",
   {
    "kind": "sector"
   }
  ]
 },
 "hook": "Every wall you paint, every field you fence and every pizza you share is a question about length and area. This lesson starts with the metric units and how to change between them, then finds the perimeter and area of the four main flat shapes, and finishes with circles and the slices of a circle called sectors.",
 "ideas": [
  "Metric units go up in tens, hundreds and thousands. There are ten millimetres in a centimetre, a hundred centimetres in a metre and a thousand metres in a kilometre. A kilogram is a thousand grams, and a litre is a thousand millilitres. To change to a smaller unit, multiply, because you need more of them. To change to a larger unit, divide.",
  "Area and volume units are different. A square metre is a hundred centimetres by a hundred centimetres, so it holds ten thousand square centimetres, not a hundred. A cubic centimetre holds exactly one millilitre, so a litre is a thousand cubic centimetres, and a cubic metre holds a thousand litres.",
  "The area of a rectangle is length times width. A triangle is half of the base times the perpendicular height. A parallelogram is base times perpendicular height, never the sloping side. A trapezium is half the sum of the two parallel sides, times the distance between them. Only the triangle formula is given in the exam, so learn the other three. The perimeter is the total length all the way round the edge.",
  "For a circle, the circumference is two times pi times the radius, which is the same as pi times the diameter. The area is pi times the radius squared. Always check whether you have been given the radius or the diameter. If a question asks for an answer in terms of pi, leave the pi in your answer, for example twenty five pi.",
  "A sector is a slice of a circle, like a slice of pizza. Its angle tells you what fraction of the circle it is. A ninety degree sector is ninety out of three hundred and sixty, which is one quarter. So its arc is one quarter of the circumference, and its area is one quarter of the area of the circle. The perimeter of a sector is the arc plus the two straight radii."
 ],
 "examples": [
  {
   "q": "Change $3.5\\ \\text{m}^2$ into $\\text{cm}^2$.",
   "steps": [
    "1\\ \\text{m}^2 = 100 \\times 100 = 10\\,000\\ \\text{cm}^2",
    "3.5 \\times 10\\,000 = 35\\,000\\ \\text{cm}^2"
   ],
   "a": "35\\,000\\ \\text{cm}^2"
  },
  {
   "q": "A water tank holds $2.4\\ \\text{m}^3$. How many litres is this?",
   "steps": [
    "1\\ \\text{m}^3 = 1000\\ \\text{litres}",
    "2.4 \\times 1000 = 2400\\ \\text{litres}"
   ],
   "a": "2400\\ \\text{litres}"
  },
  {
   "q": "Find the area of a trapezium with parallel sides $7$ cm and $11$ cm that are $5$ cm apart.",
   "steps": [
    "\\tfrac12(a + b)h",
    "= \\tfrac12(7 + 11) \\times 5 = 9 \\times 5 = 45\\ \\text{cm}^2"
   ],
   "a": "45\\ \\text{cm}^2"
  },
  {
   "q": "A circle has radius $6$ cm. Find its circumference and its area, in terms of $\\pi$.",
   "steps": [
    "C = 2 \\times \\pi \\times 6 = 12\\pi\\ \\text{cm}",
    "A = \\pi \\times 6^2 = 36\\pi\\ \\text{cm}^2"
   ],
   "a": "12\\pi\\ \\text{cm},\\ 36\\pi\\ \\text{cm}^2"
  },
  {
   "q": "A sector has radius $8$ cm and angle $45^\\circ$. Find its area and its perimeter, correct to 3 significant figures.",
   "steps": [
    "\\dfrac{45}{360} = \\dfrac18 \\text{ of the circle}",
    "\\text{area} = \\tfrac18 \\times \\pi \\times 8^2 = 8\\pi = 25.1\\ \\text{cm}^2",
    "\\text{arc} = \\tfrac18 \\times 2 \\times \\pi \\times 8 = 2\\pi = 6.28\\ldots\\ \\text{cm}",
    "\\text{perimeter} = 6.28\\ldots + 8 + 8 = 22.3\\ \\text{cm}"
   ],
   "a": "25.1\\ \\text{cm}^2,\\ 22.3\\ \\text{cm}"
  },
  {
   "q": "The circumference of a circle is $50$ cm. Find its radius, correct to 3 significant figures.",
   "steps": [
    "2\\pi r = 50",
    "r = \\dfrac{50}{2\\pi} = 7.957\\ldots",
    "r = 7.96\\ \\text{cm}"
   ],
   "a": "7.96\\ \\text{cm}"
  }
 ]
});
