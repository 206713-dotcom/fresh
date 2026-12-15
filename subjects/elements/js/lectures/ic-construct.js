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
    "kind": "parallel"
   }
  ],
  "1": [
   "angles",
   {
    "kind": "polygon",
    "n": 8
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
      3,
      4
     ]
    ],
    "l": [
     "A",
     "B",
     "C"
    ],
    "s": [
     "6",
     "5",
     "5"
    ]
   }
  ],
  "3": [
   "solid",
   {
    "kind": "cuboid"
   }
  ],
  "4": [
   "angles",
   {
    "kind": "triangle"
   }
  ],
  "5": [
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
  "6": [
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
  "7": [
   "construct",
   {
    "kind": "bearing",
    "deg": 125
   }
  ]
 },
 "hook": "So today, we're going to learn the words of geometry and use a ruler, compasses and protractor properly. And by the end, you'll be able to name any shape, construct a triangle from its three sides, read a map scale and use three figure bearings. Here's where it all began. Over two thousand years ago, the very first construction in Euclid's Elements was an equilateral triangle, drawn with nothing but a straight edge and compasses. That's exactly the method you'll use today.",
 "ideas": [
  "So what are the basic words? A point marks a position, and a vertex is a corner where two or more lines meet. Have a look at the two lines with a third line crossing them. Parallel lines never meet; they stay exactly the same distance apart, like railway tracks. Perpendicular lines meet at a right angle. And in a polygon, the interior angles are the ones inside, while an exterior angle sits between one side and the next side, extended outwards.",
  "How do we name angles? An acute angle is less than ninety degrees, and a right angle is exactly ninety. Obtuse is between ninety and one hundred and eighty, and reflex is bigger than one hundred and eighty. Polygons are named by their sides: a pentagon has five, a hexagon six, an octagon eight and a decagon ten. Have a look at this octagon. Its sides and angles are all equal, so it's regular; if they weren't, it would be irregular.",
  "What are the special triangles? Equilateral has three equal sides, isosceles has two, and scalene has none. And a right angled triangle has one angle of ninety degrees. Have a look at this one: two sides of five, so it's isosceles. Quadrilaterals have names too. A rhombus has four equal sides, a parallelogram has two pairs of parallel sides, a trapezium has exactly one pair, and a kite has two pairs of equal sides next to each other.",
  "What words go with circles? The radius goes from the centre to the edge, and the diameter goes right across, so it's twice the radius. The circumference is the distance all the way round. A chord joins two points on the circle, and a tangent just touches it at one point. An arc is part of the circumference, a sector is a slice like a pizza, and a segment is the part cut off by a chord. And solids? Have a look at this cuboid: it has faces, edges and vertices, and its net is the flat shape that folds up to make it.",
  "How do you measure accurately? Lines go to the nearest millimetre, with the ruler's zero right at the start of the line. For an angle, put the protractor's centre on the vertex and line up zero with one arm. Here's the trap: a protractor has two scales. Always count up from the zero on the arm you started with, so you don't read sixty when it's one hundred and twenty. Have a look at the triangle: each of its angles is measured the same way.",
  "So how do you construct a triangle from three sides? Draw one side with a ruler first. Set your compasses to the second length and draw an arc from one end. Then set them to the third length and draw an arc from the other end. Have a look at the triangle: where the arcs cross is the third corner, so join it to both ends. Leave the arcs showing, because they prove you constructed it. And a rhombus is just two of these triangles, back to back.",
  "What does a map scale mean? A scale of one to fifty thousand means one centimetre on the map is fifty thousand centimetres in real life. That's five hundred metres, or half a kilometre. Have a look at the table. Multiply to go from the map to real life, and divide to go back. And in a scale drawing, use a ruler for every straight edge.",
  "And bearings? A bearing is measured clockwise from north and always written with three figures, so forty five degrees is nought four five. North is nought nought nought, east is nought nine nought, south is one eight nought and west is two seven nought. So if D is due east of C, the bearing of D from C is nought nine nought. Have a look at the north line and the turn clockwise from it. The bearing back is different by one hundred and eighty degrees: if B from A is nought two five, then A from B is two nought five."
 ],
 "examples": [
  {
   "q": "Write down the mathematical name for an angle of $250^\\circ$, and for a polygon with 10 sides.",
   "steps": [
    "250^\\circ \\text{ is between } 180^\\circ \\text{ and } 360^\\circ: \\text{ reflex}",
    "10 \\text{ sides: a decagon}"
   ],
   "a": "\\text{reflex; decagon}",
   "say": [
    "Two hundred and fifty degrees is between one hundred and eighty and three hundred and sixty, so it's a reflex angle.",
    "A polygon with ten sides is a decagon."
   ]
  },
  {
   "q": "How many faces, edges and vertices does a triangular prism have?",
   "steps": [
    "\\text{Faces: 2 triangles and 3 rectangles} = 5",
    "\\text{Edges: } 3 + 3 + 3 = 9",
    "\\text{Vertices: } 3 + 3 = 6"
   ],
   "a": "5,\\ 9,\\ 6",
   "say": [
    "Faces: two triangles at the ends and three rectangles round the sides, so five.",
    "Edges: three on each triangle and three running along the length, so nine.",
    "Vertices: three at each end, so six."
   ]
  },
  {
   "q": "A net of a cuboid is made of six rectangles: two are $5$ cm by $3$ cm, two are $5$ cm by $2$ cm and two are $3$ cm by $2$ cm. Find the surface area and the volume of the cuboid.",
   "steps": [
    "\\text{surface area} = 2(15 + 10 + 6)",
    "= 62 \\text{ cm}^2",
    "\\text{volume} = 5 \\times 3 \\times 2 = 30 \\text{ cm}^3"
   ],
   "a": "62 \\text{ cm}^2,\\ 30 \\text{ cm}^3",
   "say": [
    "The surface area is the area of the whole net: two lots of fifteen, ten and six.",
    "That's sixty two square centimetres.",
    "The cuboid is five by three by two, so its volume is thirty cubic centimetres."
   ]
  },
  {
   "q": "A map has a scale of $1 : 25,000$. Two villages are 8 cm apart on the map. Find the real distance in kilometres.",
   "steps": [
    "8 \\times 25\\,000 = 200\\,000 \\text{ cm}",
    "200\\,000 \\div 100 = 2000 \\text{ m}",
    "2000 \\div 1000 = 2 \\text{ km}"
   ],
   "a": "2 \\text{ km}",
   "say": [
    "Eight centimetres on the map is eight times twenty five thousand: two hundred thousand centimetres.",
    "Divide by a hundred for metres: two thousand metres.",
    "And divide by a thousand for kilometres: two kilometres."
   ]
  },
  {
   "q": "In a scale drawing, each centimetre represents $4$ m. A hall is $26$ m long. How long is it on the drawing?",
   "steps": [
    "26 \\div 4 = 6.5"
   ],
   "a": "6.5 \\text{ cm}",
   "say": [
    "Each centimetre stands for four metres, so divide twenty six by four: six point five centimetres."
   ]
  },
  {
   "q": "The bearing of $B$ from $A$ is $025^\\circ$. Find the bearing of $A$ from $B$.",
   "steps": [
    "\\text{The bearing back differs by } 180^\\circ",
    "25 + 180 = 205"
   ],
   "a": "205^\\circ",
   "say": [
    "The bearing back differs by one hundred and eighty degrees.",
    "Twenty five plus one hundred and eighty is two hundred and five, so it's two nought five."
   ]
  },
  {
   "q": "The bearing of $Q$ from $P$ is $310^\\circ$. Find the bearing of $P$ from $Q$.",
   "steps": [
    "310 > 180, \\text{ so subtract}",
    "310 - 180 = 130"
   ],
   "a": "130^\\circ",
   "say": [
    "Three hundred and ten is more than one hundred and eighty, so subtract this time.",
    "Three hundred and ten minus one hundred and eighty is one hundred and thirty, so it's one three nought."
   ]
  },
  {
   "q": "Point $D$ is due east of point $C$. Write down the bearing of $D$ from $C$, and the bearing of $C$ from $D$.",
   "steps": [
    "\\text{east} = 090^\\circ",
    "090 + 180 = 270"
   ],
   "a": "090^\\circ,\\ 270^\\circ",
   "say": [
    "Due east is a quarter turn clockwise from north, so the bearing of D from C is nought nine nought.",
    "Add one hundred and eighty for the bearing back: two seven nought, which is due west."
   ]
  }
 ]
});
