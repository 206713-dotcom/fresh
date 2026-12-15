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
 "hook": "So today, we're going to convert between units and find the perimeter and area of the shapes you meet most often, circles included. And by the end, you'll be able to find the area of a trapezium, the circumference of a circle and the arc of a sector. Over two thousand years ago, Archimedes trapped pi between two numbers by drawing shapes with ninety six sides inside and outside a circle. He showed it's a bit more than three and ten seventy firsts, and a bit less than three and one seventh. Your calculator does that for you now, but the idea is the same.",
 "ideas": [
  "So which units do you need? For length, there are ten millimetres in a centimetre, a hundred centimetres in a metre and a thousand metres in a kilometre. For mass, a thousand grams make a kilogram, and for capacity, a thousand millilitres make a litre. Have a look at the table. To go to a smaller unit, multiply, because you'll need more of them. To go to a bigger unit, divide.",
  "What about area and volume units? Here's the surprising part. A square metre is a hundred centimetres by a hundred centimetres, so it's ten thousand square centimetres, not a hundred. Have a look at the table. For volume, you cube the factor instead. And capacity links to volume neatly: one cubic centimetre is one millilitre, a litre is a thousand cubic centimetres, and a cubic metre holds a thousand litres.",
  "So what are the area formulas? A rectangle is length times width, and a triangle is half the base times the height. A parallelogram is base times height, and a trapezium is half the sum of the parallel sides, times the height. Have a look at the triangle. The height must always be the perpendicular height, at right angles to the base, not the sloping side. Only the triangle formula is given in the exam, so learn the rest, and remember the perimeter is just the distance all the way round.",
  "What about circles? The circumference is two pi r, or pi times the diameter, and the area is pi r squared. Have a look at the table. When a question says in terms of pi, leave pi in the answer, so a radius of six gives an area of thirty six pi. Otherwise, use the pi button and round at the end. These two formulas are on the formula list, so the skill is choosing the right one.",
  "And sectors? A sector is a slice of the circle, so it's a fraction of the whole: the angle over three hundred and sixty. Have a look at the sector. A ninety degree sector is a quarter, so its arc is a quarter of the circumference, and its area is a quarter of the area. In the Core exam, the angle will divide exactly into three hundred and sixty. Here's the trap with a sector's perimeter: don't forget the two radii as well as the arc."
 ],
 "examples": [
  {
   "q": "Change $3.5\\ \\text{m}^2$ into $\\text{cm}^2$.",
   "steps": [
    "1\\ \\text{m}^2 = 100 \\times 100 = 10\\,000\\ \\text{cm}^2",
    "3.5 \\times 10\\,000 = 35\\,000\\ \\text{cm}^2"
   ],
   "a": "35\\,000\\ \\text{cm}^2",
   "say": [
    "One square metre is a hundred times a hundred, ten thousand square centimetres.",
    "So three point five square metres is thirty five thousand square centimetres."
   ]
  },
  {
   "q": "A water tank holds $2.4\\ \\text{m}^3$. How many litres is this?",
   "steps": [
    "1\\ \\text{m}^3 = 1000\\ \\text{litres}",
    "2.4 \\times 1000 = 2400\\ \\text{litres}"
   ],
   "a": "2400\\ \\text{litres}",
   "say": [
    "One cubic metre holds a thousand litres.",
    "So two point four cubic metres is two thousand four hundred litres."
   ]
  },
  {
   "q": "Find the area of a trapezium with parallel sides $7$ cm and $11$ cm that are $5$ cm apart.",
   "steps": [
    "\\tfrac12(a + b)h",
    "= \\tfrac12(7 + 11) \\times 5 = 9 \\times 5 = 45\\ \\text{cm}^2"
   ],
   "a": "45\\ \\text{cm}^2",
   "say": [
    "Use half the sum of the parallel sides, times the height.",
    "Half of seven plus eleven is nine, and nine times five is forty five square centimetres."
   ]
  },
  {
   "q": "A circle has radius $6$ cm. Find its circumference and its area, in terms of $\\pi$.",
   "steps": [
    "C = 2 \\times \\pi \\times 6 = 12\\pi\\ \\text{cm}",
    "A = \\pi \\times 6^2 = 36\\pi\\ \\text{cm}^2"
   ],
   "a": "12\\pi\\ \\text{cm},\\ 36\\pi\\ \\text{cm}^2",
   "say": [
    "The circumference is two pi r: two times pi times six is twelve pi centimetres.",
    "The area is pi r squared: pi times thirty six is thirty six pi square centimetres."
   ]
  },
  {
   "q": "A sector has radius $8$ cm and angle $45^\\circ$. Find its area and its perimeter, correct to 3 significant figures.",
   "steps": [
    "\\dfrac{45}{360} = \\dfrac18 \\text{ of the circle}",
    "\\text{area} = \\tfrac18 \\times \\pi \\times 8^2 = 8\\pi = 25.1\\ \\text{cm}^2",
    "\\text{arc} = \\tfrac18 \\times 2 \\times \\pi \\times 8 = 2\\pi = 6.28\\ldots\\ \\text{cm}",
    "\\text{perimeter} = 6.28\\ldots + 8 + 8 = 22.3\\ \\text{cm}"
   ],
   "a": "25.1\\ \\text{cm}^2,\\ 22.3\\ \\text{cm}",
   "say": [
    "Forty five over three hundred and sixty is one eighth, so this sector is one eighth of the circle.",
    "The area is one eighth of pi times eight squared, which is eight pi, about twenty five point one square centimetres.",
    "The arc is one eighth of the circumference: two pi, about six point two eight centimetres.",
    "For the perimeter, add the two radii: six point two eight plus sixteen is twenty two point three centimetres."
   ]
  },
  {
   "q": "The circumference of a circle is $50$ cm. Find its radius, correct to 3 significant figures.",
   "steps": [
    "2\\pi r = 50",
    "r = \\dfrac{50}{2\\pi} = 7.957\\ldots",
    "r = 7.96\\ \\text{cm}"
   ],
   "a": "7.96\\ \\text{cm}",
   "say": [
    "The circumference is two pi r, so two pi r equals fifty.",
    "Divide fifty by two pi: seven point nine five seven and so on.",
    "To three significant figures, the radius is seven point nine six centimetres."
   ]
  }
 ]
});
