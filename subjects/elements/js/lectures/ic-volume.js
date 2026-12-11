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
 "hook": "Volume is how much space a solid takes up, and surface area is how much material it takes to wrap it. Boxes, tins, balls and ice cream cones are the solids in this lesson, and most of their formulas are given on the exam paper. The skill is knowing which formula to use, and how to break an unusual shape into familiar pieces.",
 "ideas": [
  "The volume of a cuboid is length times width times height, measured in cubic units. Its surface area is the total area of its six faces. The faces come in three matching pairs, so find the three different areas, add them and double the total. Drawing the net can help you see every face.",
  "A prism has the same cross-section all the way through, like a loaf of bread. Its volume is the area of the cross-section times the length. A cylinder is a prism with a circle as its cross-section, so its volume is pi r squared times the height. Its curved surface unrolls into a rectangle, with area two pi r times the height.",
  "A pyramid or a cone comes to a point, and it holds exactly one third of the prism with the same base and height. So the volume is one third of the base area times the vertical height. The curved surface of a cone is pi times the radius times the slant height, which is the distance down the sloping side, not the height straight up.",
  "A sphere has volume four thirds pi r cubed, and surface area four pi r squared. For half of a sphere, halve the volume. If you need the total surface of half a sphere, remember it has a flat circle as well as the curved part.",
  "Many shapes are made of simpler pieces. Split the shape up, find each piece, and add them, or subtract a piece that has been cut away. Read carefully to see which surfaces are on the outside, because a face where two pieces are joined is hidden, and it does not count in the surface area."
 ],
 "examples": [
  {
   "q": "A cuboid measures $8$ cm by $5$ cm by $3$ cm. Find its volume and its surface area.",
   "steps": [
    "V = 8 \\times 5 \\times 3 = 120\\ \\text{cm}^3",
    "\\text{faces: } 8 \\times 5 = 40,\\ 8 \\times 3 = 24,\\ 5 \\times 3 = 15",
    "\\text{surface area} = 2 \\times (40 + 24 + 15) = 158\\ \\text{cm}^2"
   ],
   "a": "120\\ \\text{cm}^3,\\ 158\\ \\text{cm}^2"
  },
  {
   "q": "Find the volume of a cylinder with radius $4$ cm and height $10$ cm.",
   "steps": [
    "V = \\pi r^2 h = \\pi \\times 4^2 \\times 10",
    "= 160\\pi = 503\\ \\text{cm}^3"
   ],
   "a": "503\\ \\text{cm}^3"
  },
  {
   "q": "A pyramid has a square base of side $6$ cm and a vertical height of $10$ cm. Find its volume.",
   "steps": [
    "\\text{base area} = 6^2 = 36",
    "V = \\tfrac13 \\times 36 \\times 10 = 120\\ \\text{cm}^3"
   ],
   "a": "120\\ \\text{cm}^3"
  },
  {
   "q": "A cone has radius $6$ cm, vertical height $8$ cm and slant height $10$ cm. Find its volume and its curved surface area.",
   "steps": [
    "V = \\tfrac13 \\times \\pi \\times 6^2 \\times 8 = 96\\pi = 302\\ \\text{cm}^3",
    "\\text{curved surface} = \\pi r l = \\pi \\times 6 \\times 10 = 60\\pi = 188\\ \\text{cm}^2"
   ],
   "a": "302\\ \\text{cm}^3,\\ 188\\ \\text{cm}^2"
  },
  {
   "q": "Find the volume of half of a sphere of radius $6$ cm.",
   "steps": [
    "\\text{whole sphere: } \\tfrac43 \\times \\pi \\times 6^3 = 288\\pi",
    "\\text{half: } 288\\pi \\div 2 = 144\\pi = 452\\ \\text{cm}^3"
   ],
   "a": "452\\ \\text{cm}^3"
  },
  {
   "q": "A shape is a rectangle $10$ cm by $6$ cm with a semicircle of diameter $6$ cm on one short side. Find its area.",
   "steps": [
    "\\text{rectangle} = 10 \\times 6 = 60",
    "\\text{semicircle} = \\tfrac12 \\times \\pi \\times 3^2 = 14.13\\ldots",
    "\\text{total} = 74.1\\ \\text{cm}^2"
   ],
   "a": "74.1\\ \\text{cm}^2"
  }
 ]
});
