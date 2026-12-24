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
     "unit",
     "equals"
    ],
    "r": [
     [
      "1 km",
      "1000 m"
     ],
     [
      "1 m",
      "100 cm"
     ],
     [
      "1 cm",
      "10 mm"
     ],
     [
      "1 kg",
      "1000 g"
     ],
     [
      "1 litre",
      "1000 ml"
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
  ]
 },
 "hook": "So today, we're going to work out perimeters and areas, from triangles to slices of a circle. And by the end, you'll be able to find the area of almost any flat shape, and convert between units without the classic mistake. Here's a bit of history. Over two thousand years ago, Archimedes trapped a circle between two shapes with ninety six sides each. That's how he showed that pi lies between three and ten seventy firsts, and three and one seventh.",
 "ideas": [
  "Before we calculate anything, let's get the units right. A kilometre is a thousand metres, a metre is a hundred centimetres, and a centimetre is ten millimetres. For mass, a kilogram is a thousand grams. And for capacity, a litre is a thousand millilitres. To change to a smaller unit, multiply, because you need more of them. To change to a bigger unit, divide.",
  "Now here's the surprising part. A metre is a hundred centimetres, but a square metre isn't a hundred square centimetres. Picture a square one metre on each side. It's a hundred centimetres by a hundred centimetres, so it's ten thousand square centimetres. In the same way, a cubic metre is a million cubic centimetres, and a litre is a thousand cubic centimetres. Have a look at the table: square the factor for areas, and cube it for volumes.",
  "Which formulae do you need for flat shapes? A triangle is half the base times the perpendicular height. A parallelogram is base times height, because you can cut off a triangle and slide it across to make a rectangle. A trapezium is half the sum of the parallel sides, times the height between them. And the height is always measured at right angles to the base, never along a sloping side.",
  "For a circle, the circumference is two pi r, or pi times the diameter. The area is pi r squared. The number pi is the same for every circle: the circumference divided by the diameter, about three point one four one six. When the question asks for an exact answer, leave pi in it.",
  "A sector is a slice of a circle, so it's a fraction of the whole circle. That fraction is the angle over three hundred and sixty. Multiply the circumference by that fraction for the arc length, and multiply the area by it for the sector area. So a sector of ninety degrees is a quarter of the circle, which feels pretty reasonable.",
  "Now let's be careful with the bigger piece. A major sector is the larger slice, so its angle is three hundred and sixty minus theta. And the perimeter of a sector isn't just the arc. You walk along the arc and then back along two radii, so add both of them on. If the question says in terms of pi, keep pi as a symbol, so a circle of radius five has area twenty five pi.",
  "Real shapes are often built from simpler pieces. Split a compound shape into rectangles, triangles and parts of circles, and add up the areas. Or, if it's a shape with a hole in it, work out the whole thing and subtract the hole. A segment, the part between a chord and an arc, is a good example. It's the sector minus the triangle, and that triangle's area is a half r squared sine theta."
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
  },
  {
   "q": "A sector has radius $6$ cm and angle $60^\\circ$. Find the perimeter of the major sector, in terms of $\\pi$.",
   "steps": [
    "\\text{major angle} = 360^\\circ - 60^\\circ = 300^\\circ",
    "\\text{arc} = \\dfrac{300}{360} \\times 2\\pi \\times 6 = 10\\pi",
    "\\text{perimeter} = 10\\pi + 6 + 6"
   ],
   "a": "10\\pi + 12\\text{ cm}",
   "say": [
    "The major sector uses the reflex angle, three sixty minus sixty, which is three hundred degrees.",
    "Its arc is three hundred over three sixty of the circumference, twelve pi, which is ten pi.",
    "Add the two radii, six and six, so the perimeter is ten pi plus twelve centimetres."
   ]
  },
  {
   "q": "A shape is made from a rectangle $10$ cm by $6$ cm with a semicircle of diameter $6$ cm on one of its short sides. Find its area.",
   "steps": [
    "\\text{rectangle} = 10 \\times 6 = 60",
    "\\text{semicircle} = \\tfrac12 \\times \\pi \\times 3^2 = 14.137\\ldots",
    "60 + 14.137\\ldots = 74.137\\ldots"
   ],
   "a": "74.1\\text{ cm}^2",
   "say": [
    "The rectangle is ten times six, sixty square centimetres.",
    "The semicircle has radius three, so its area is half of pi times nine, about fourteen point one four.",
    "Add them: seventy four point one square centimetres, to three significant figures."
   ]
  },
  {
   "q": "Convert $2.5$ litres into cubic centimetres and into cubic metres.",
   "steps": [
    "1\\text{ litre} = 1000\\text{ cm}^3:\\ \\ 2.5 \\times 1000 = 2500\\text{ cm}^3",
    "1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3:\\ \\ 2500 \\div 1\\,000\\,000 = 0.0025"
   ],
   "a": "2500\\text{ cm}^3 \\text{ and } 0.0025\\text{ m}^3",
   "say": [
    "A litre is a thousand cubic centimetres, so two point five litres is two thousand five hundred cubic centimetres.",
    "A cubic metre is a million cubic centimetres, so divide by a million: nought point nought nought two five cubic metres."
   ]
  }
 ]
});
