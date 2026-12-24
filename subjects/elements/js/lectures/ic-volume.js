/* Elements lecture: Surface area and volume (Cambridge IGCSE 0580 Core, C5.4–C5.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-volume",
 "viz": [
  "solid",
  {
   "kind": "cylinder",
   "h": true
  }
 ],
 "iv": {
  "0": [
   "solid",
   {
    "kind": "cuboid"
   }
  ],
  "1": [
   "solid",
   {
    "kind": "prism"
   }
  ],
  "2": [
   "solid",
   {
    "kind": "cone",
    "h": true
   }
  ],
  "3": [
   "solid",
   {
    "kind": "sphere"
   }
  ],
  "4": [
   "table",
   {
    "h": [
     "piece",
     "area (cm²)"
    ],
    "r": [
     [
      "rectangle 10 × 6",
      "60"
     ],
     [
      "semicircle, r = 3",
      "14.1"
     ],
     [
      "whole shape",
      "74.1"
     ]
    ],
    "hl": [
     [
      2,
      1
     ]
    ]
   }
  ],
  "5": [
   "table",
   {
    "h": [
     "piece",
     "volume"
    ],
    "r": [
     [
      "cylinder, r = 3, h = 10",
      "90π"
     ],
     [
      "half sphere, r = 3",
      "18π"
     ],
     [
      "whole solid",
      "108π"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to find the volume and surface area of every solid on the Core syllabus. And by the end, you'll be able to handle cuboids, prisms, cylinders, pyramids, cones and spheres, and shapes made by joining them or cutting them up. Here's a lovely bit of history. Archimedes proved that a sphere fills exactly two thirds of the cylinder that wraps around it. He was so proud of it that he asked for a sphere inside a cylinder to be carved on his tomb.",
 "ideas": [
  "So how do you find the volume of a cuboid? Multiply the length, the width and the height. And the surface area? A cuboid has six faces in three matching pairs, so find the areas of three different faces, add them, and double. Have a look at the cuboid turning. Volume is in cubic units and surface area is in square units, and mixing them up is an easy mark lost.",
  "What's a prism? Any solid with the same cross section all the way through: a triangular prism, a cylinder, even a slice of a cylinder like a wedge of cheese. Have a look at this prism: slice it anywhere and you get the same triangle. Its volume is the area of the cross section times the length. A cylinder's cross section is a circle, so its volume is pi r squared h. Unroll a cylinder's curved surface and you get a rectangle, two pi r long and h high, so the curved area is two pi r h.",
  "And pyramids and cones? Here's the surprising part. A pyramid holds exactly a third of the prism with the same base and height. So its volume is a third times the base area times the height. A cone is a pyramid with a circular base, so its volume is a third pi r squared h. Have a look at the cone. Its curved surface area is pi r l, where l is the slant height, the sloping edge, not the vertical height.",
  "What about spheres? The volume is four thirds pi r cubed, and the surface area is four pi r squared. Have a look at the sphere. Half a sphere has half the volume, two thirds pi r cubed. But careful with its surface: the curved part is half of four pi r squared, and if the flat face counts, add that circle, pi r squared, too. All of these formulas are given in the exam, so the skill is choosing and using them.",
  "So how do you handle a compound shape on paper? Split it into shapes you know: rectangles, triangles and parts of circles. Have a look at the table. A rectangle ten by six with a semicircle on one end has an area of sixty plus half of pi times three squared, which is about seventy four point one. For the perimeter, walk round the outside only. Here's the trap: the edge where the two pieces join is inside the shape, so it doesn't count.",
  "And compound solids? Same idea in three dimensions. Have a look at the table: a cylinder with half a sphere on top is ninety pi plus eighteen pi, so one hundred and eight pi. Split a solid into simple pieces, then add their volumes, or subtract if a piece has been cut out. For a part of a solid, like half a sphere or a quarter of a cylinder, take that fraction of the whole. And for surface area, only count the faces you could actually touch from outside."
 ],
 "examples": [
  {
   "q": "A cuboid measures $8$ cm by $5$ cm by $3$ cm. Find its volume and its surface area.",
   "steps": [
    "V = 8 \\times 5 \\times 3 = 120\\ \\text{cm}^3",
    "\\text{faces: } 8 \\times 5 = 40,\\ 8 \\times 3 = 24,\\ 5 \\times 3 = 15",
    "\\text{surface area} = 2 \\times (40 + 24 + 15) = 158\\ \\text{cm}^2"
   ],
   "a": "120\\ \\text{cm}^3,\\ 158\\ \\text{cm}^2",
   "say": [
    "Multiply the three lengths: eight times five times three is one hundred and twenty cubic centimetres.",
    "Find the three different faces: forty, twenty four and fifteen.",
    "Add them and double: one hundred and fifty eight square centimetres."
   ]
  },
  {
   "q": "Find the volume of a cylinder with radius $4$ cm and height $10$ cm.",
   "steps": [
    "V = \\pi r^2 h = \\pi \\times 4^2 \\times 10",
    "= 160\\pi = 503\\ \\text{cm}^3"
   ],
   "a": "503\\ \\text{cm}^3",
   "say": [
    "Use pi r squared h: pi times four squared times ten.",
    "That's one hundred and sixty pi, about five hundred and three cubic centimetres."
   ]
  },
  {
   "q": "A pyramid has a square base of side $6$ cm and a vertical height of $10$ cm. Find its volume.",
   "steps": [
    "\\text{base area} = 6^2 = 36",
    "V = \\tfrac13 \\times 36 \\times 10 = 120\\ \\text{cm}^3"
   ],
   "a": "120\\ \\text{cm}^3",
   "say": [
    "The base is a square, so its area is six squared, thirty six.",
    "A third of thirty six times ten is one hundred and twenty cubic centimetres."
   ]
  },
  {
   "q": "A cone has radius $6$ cm, vertical height $8$ cm and slant height $10$ cm. Find its volume and its curved surface area.",
   "steps": [
    "V = \\tfrac13 \\times \\pi \\times 6^2 \\times 8 = 96\\pi = 302\\ \\text{cm}^3",
    "\\text{curved surface} = \\pi r l = \\pi \\times 6 \\times 10 = 60\\pi = 188\\ \\text{cm}^2"
   ],
   "a": "302\\ \\text{cm}^3,\\ 188\\ \\text{cm}^2",
   "say": [
    "The volume is a third pi r squared h: ninety six pi, about three hundred and two cubic centimetres.",
    "The curved surface uses the slant height: pi times six times ten is sixty pi, about one hundred and eighty eight square centimetres."
   ]
  },
  {
   "q": "A shape is a rectangle $10$ cm by $6$ cm with a semicircle of diameter $6$ cm on one short side. Find its area.",
   "steps": [
    "\\text{rectangle} = 10 \\times 6 = 60",
    "\\text{semicircle} = \\tfrac12 \\times \\pi \\times 3^2 = 14.13\\ldots",
    "\\text{total} = 74.1\\ \\text{cm}^2"
   ],
   "a": "74.1\\ \\text{cm}^2",
   "say": [
    "The rectangle is ten times six, sixty square centimetres.",
    "The semicircle has radius three: half of pi times nine, about fourteen point one three.",
    "Add them: seventy four point one square centimetres."
   ]
  },
  {
   "q": "The same shape is a rectangle $10$ cm by $6$ cm with a semicircle of diameter $6$ cm on one short side. Find its perimeter.",
   "steps": [
    "\\text{straight edges} = 10 + 10 + 6 = 26",
    "\\text{curved edge} = \\tfrac12 \\times \\pi \\times 6 = 9.42\\ldots",
    "26 + 9.42\\ldots = 35.4 \\text{ cm}"
   ],
   "a": "35.4 \\text{ cm}",
   "say": [
    "Walk round the outside: two long sides of ten and the far short side of six, so twenty six.",
    "The curved edge is half the circumference of a circle with diameter six: three pi, about nine point four two.",
    "The side under the semicircle is inside the shape, so it doesn't count: the perimeter is thirty five point four centimetres."
   ]
  },
  {
   "q": "Find the volume of half of a sphere of radius $6$ cm.",
   "steps": [
    "\\text{whole sphere: } \\tfrac43 \\times \\pi \\times 6^3 = 288\\pi",
    "\\text{half: } 288\\pi \\div 2 = 144\\pi = 452\\ \\text{cm}^3"
   ],
   "a": "452\\ \\text{cm}^3",
   "say": [
    "The whole sphere is four thirds pi times six cubed, which is two hundred and eighty eight pi.",
    "Half of that is one hundred and forty four pi, about four hundred and fifty two cubic centimetres."
   ]
  }
 ]
});
