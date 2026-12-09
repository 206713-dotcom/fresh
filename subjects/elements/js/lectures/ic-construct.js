/* Elements lecture: Geometrical terms, constructions and scale drawings (Cambridge IGCSE 0580 Core, C4.1–C4.3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-construct",
 "viz": [
  "tri",
  {
   "p": [
    [
     0,
     0
    ],
    [
     7,
     0
    ],
    [
     4.29,
     4.2
    ]
   ],
   "l": [
    "A",
    "B",
    "C"
   ],
   "s": [
    "7 cm",
    "5 cm",
    "6 cm"
   ]
  }
 ],
 "iv": {
  "0": [
   "angles",
   {
    "kind": "polygon",
    "n": 8
   }
  ],
  "1": [
   "solid",
   {
    "kind": "cuboid"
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
      7,
      0
     ],
     [
      4.29,
      4.2
     ]
    ],
    "l": [
     "A",
     "B",
     "C"
    ],
    "s": [
     "7 cm",
     "5 cm",
     "6 cm"
    ]
   }
  ],
  "3": [
   "table",
   {
    "h": [
     "Map",
     "Real life"
    ],
    "r": [
     [
      "1 cm",
      "50 000 cm"
     ],
     [
      "1 cm",
      "500 m"
     ],
     [
      "1 cm",
      "0.5 km"
     ],
     [
      "8 cm",
      "4 km"
     ]
    ],
    "hl": [
     [
      3,
      1
     ]
    ]
   }
  ],
  "4": [
   "construct",
   {
    "kind": "bearing",
    "deg": 125
   }
  ]
 },
 "hook": "Geometry has its own vocabulary, and exam questions expect you to use it exactly. This lesson covers the names of angles, shapes, solids and parts of a circle, how to construct a triangle with a ruler and compasses, how to read scale drawings and maps, and how to use three-figure bearings.",
 "ideas": [
  "Angles have names by size. An acute angle is less than ninety degrees, a right angle is exactly ninety, an obtuse angle is between ninety and one hundred and eighty, and a reflex angle is between one hundred and eighty and three hundred and sixty. Polygons are named by their sides: a pentagon has five, a hexagon six, an octagon eight and a decagon ten. A regular polygon has all its sides and all its angles equal.",
  "A circle has a centre and a radius, and the diameter is twice the radius. The distance all the way round is the circumference. A chord joins two points on the circle, a tangent touches it at just one point, an arc is part of the circumference, a sector is a slice like a piece of pizza, and a segment is the part cut off by a chord. Solids have faces, edges and vertices, and a net is the flat shape that folds up to make the solid.",
  "To construct a triangle from its three sides, draw the longest side with a ruler. Set your compasses to the second length and draw an arc from one end. Set them to the third length and draw an arc from the other end. Where the arcs cross is the third corner. Join it up with a ruler, and leave the arcs showing, because they are your working.",
  "A scale of one to fifty thousand means one centimetre on the map stands for fifty thousand centimetres in real life. That is five hundred metres, or half a kilometre. Multiply the map length by the scale number to get the real length, then change the units at the end.",
  "A bearing is an angle measured clockwise from north, written with three figures, such as nought four five. Due east is nought nine nought and due south is one eight nought. To turn round and find the bearing back, add one hundred and eighty degrees, or subtract it if the bearing is already more than one hundred and eighty."
 ],
 "examples": [
  {
   "q": "Write down the mathematical name for an angle of $250^\\circ$, and for a polygon with 10 sides.",
   "steps": [
    "250^\\circ \\text{ is between } 180^\\circ \\text{ and } 360^\\circ: \\text{ reflex}",
    "10 \\text{ sides: a decagon}"
   ],
   "a": "\\text{reflex; decagon}"
  },
  {
   "q": "How many faces, edges and vertices does a triangular prism have?",
   "steps": [
    "\\text{Faces: 2 triangles and 3 rectangles} = 5",
    "\\text{Edges: } 3 + 3 + 3 = 9",
    "\\text{Vertices: } 3 + 3 = 6"
   ],
   "a": "5,\\ 9,\\ 6"
  },
  {
   "q": "A map has a scale of $1 : 25,000$. Two villages are 8 cm apart on the map. Find the real distance in kilometres.",
   "steps": [
    "8 \\times 25\\,000 = 200\\,000 \\text{ cm}",
    "200\\,000 \\div 100 = 2000 \\text{ m}",
    "2000 \\div 1000 = 2 \\text{ km}"
   ],
   "a": "2 \\text{ km}"
  },
  {
   "q": "In a scale drawing, 1 cm represents 4 m. A hall is 26 m long. How long is it on the drawing?",
   "steps": [
    "26 \\div 4 = 6.5"
   ],
   "a": "6.5 \\text{ cm}"
  },
  {
   "q": "The bearing of $B$ from $A$ is $025^circ$. Find the bearing of $A$ from $B$.",
   "steps": [
    "\\text{The bearing back differs by } 180^\\circ",
    "25 + 180 = 205"
   ],
   "a": "205^\\circ"
  },
  {
   "q": "The bearing of $Q$ from $P$ is $310^circ$. Find the bearing of $P$ from $Q$.",
   "steps": [
    "310 > 180, \\text{ so subtract}",
    "310 - 180 = 130"
   ],
   "a": "130^\\circ"
  }
 ]
});
