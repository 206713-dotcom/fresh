/* Elements lecture: Symmetry and angles (Cambridge IGCSE 0580 Core, C4.5–C4.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-angles",
 "viz": [
  "angles",
  {
   "kind": "parallel"
  }
 ],
 "iv": {
  "0": [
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
    "l": [
     "A",
     "B",
     "C"
    ],
    "ang": [
     [
      1,
      "x"
     ]
    ]
   }
  ],
  "1": [
   "angles",
   {
    "kind": "triangle"
   }
  ],
  "2": [
   "angles",
   {
    "kind": "parallel"
   }
  ],
  "3": [
   "angles",
   {
    "kind": "polygon",
    "n": 5
   }
  ],
  "4": [
   "angles",
   {
    "kind": "polygon",
    "n": 6
   }
  ],
  "5": [
   "trans",
   {
    "kind": "reflect"
   }
  ],
  "6": [
   "angles",
   {
    "kind": "polygon",
    "n": 5
   }
  ]
 },
 "hook": "So today, we're going to find missing angles and give the reason for every one. And by the end, you'll be able to use angle facts, parallel lines and polygons, and describe the symmetry of any shape. Have a look at a honeycomb. Bees build their cells as hexagons, and they fit together with no gaps at all. By the end of this lesson, you'll know exactly why: three angles of one hundred and twenty degrees make a full turn.",
 "ideas": [
  "So how do we name an angle? With three letters. Angle A B C is the angle at B, the middle letter, between the lines B A and B C. Have a look at the triangle: the angle marked x is at B, so it's angle A B C. And in the exam, every angle you find needs a reason. Use the proper words, like angles on a straight line add up to one hundred and eighty degrees.",
  "What are the basic angle facts? Angles on a straight line add up to one hundred and eighty degrees, and angles all the way round a point add up to three hundred and sixty. Where two straight lines cross, the vertically opposite angles are equal. Have a look at the triangle: its three angles always add up to one hundred and eighty. A quadrilateral's four angles add up to three hundred and sixty. That feels pretty reasonable, because a quadrilateral splits into two triangles.",
  "What happens with parallel lines? When a straight line crosses two parallel lines, three facts appear. Have a look at the angles marked a. Corresponding angles, in matching positions, are equal, and alternate angles, on opposite sides of the crossing line and between the parallel lines, are equal too. Co-interior angles, on the same side and between the parallel lines, add up to one hundred and eighty. Use these names as your reasons, not Z angles or F angles.",
  "So what do a polygon's angles add up to? From one corner, a polygon with n sides splits into n minus two triangles. Each triangle gives one hundred and eighty degrees, so the interior angles add up to n minus two, times one hundred and eighty. A pentagon gives three times one hundred and eighty, which is five hundred and forty. Have a look at the exterior angles. Walk all the way round any polygon and you turn exactly once, so they always add up to three hundred and sixty.",
  "What about regular polygons? Every exterior angle is the same, so one exterior angle is three hundred and sixty divided by the number of sides. The interior angle is one hundred and eighty minus the exterior angle, because together they make a straight line. For a regular hexagon, the exterior angle is sixty and the interior angle is one hundred and twenty. Have a look at the hexagon. And that's the honeycomb: three angles of one hundred and twenty meet at each point, making three hundred and sixty.",
  "So what is symmetry? A shape has line symmetry if a mirror line folds it exactly onto itself. Its order of rotational symmetry is how many times it fits onto itself in one full turn. Have a look at the shape and its reflection. A square has four lines of symmetry and order four. A parallelogram is the surprise: no lines of symmetry at all, but rotational symmetry of order two.",
  "And how does symmetry connect to a shape's properties? An isosceles triangle has one line of symmetry, right down the middle, which is why its base angles are equal. An equilateral triangle has three lines and order three. A rectangle and a rhombus each have two lines and order two, and a kite has one line and order one. Have a look at this regular pentagon. A regular polygon with n sides has n lines of symmetry and rotational symmetry of order n."
 ],
 "examples": [
  {
   "q": "In triangle $ABC$, angle $BAC = 52^\\circ$ and angle $ACB = 71^\\circ$. Find angle $ABC$, giving a reason.",
   "steps": [
    "\\text{Angles in a triangle add up to } 180^\\circ",
    "\\angle ABC = 180 - 52 - 71 = 57"
   ],
   "a": "57^\\circ",
   "say": [
    "Angle A B C is the angle at B, and angles in a triangle add up to one hundred and eighty degrees.",
    "So it's one hundred and eighty minus fifty two minus seventy one, which is fifty seven degrees."
   ]
  },
  {
   "q": "Three angles meet at a point. Two of them are $140^\\circ$ and $95^\\circ$. Find the third, giving a reason.",
   "steps": [
    "\\text{Angles at a point add up to } 360^\\circ",
    "360 - 140 - 95 = 125"
   ],
   "a": "125^\\circ",
   "say": [
    "Angles at a point add up to three hundred and sixty degrees.",
    "So the third angle is three hundred and sixty minus one hundred and forty minus ninety five, which is one hundred and twenty five degrees."
   ]
  },
  {
   "q": "Triangle $ABC$ is isosceles with $AB = AC$ and angle $BAC = 50^\\circ$. Find angle $ABC$.",
   "steps": [
    "\\text{The base angles are equal}",
    "(180 - 50) \\div 2 = 65"
   ],
   "a": "65^\\circ",
   "say": [
    "A B equals A C, so the base angles at B and C are equal.",
    "Take fifty from one hundred and eighty, then halve what's left: sixty five degrees."
   ]
  },
  {
   "q": "A line crosses two parallel lines. One angle is $72^\\circ$. The angle $x$ is co-interior with it. Find $x$.",
   "steps": [
    "\\text{Co-interior angles add up to } 180^\\circ",
    "x = 180 - 72 = 108"
   ],
   "a": "x = 108",
   "say": [
    "Co-interior angles add up to one hundred and eighty degrees.",
    "So x is one hundred and eighty minus seventy two, which is one hundred and eight."
   ]
  },
  {
   "q": "Find the sum of the interior angles of an octagon.",
   "steps": [
    "(8 - 2) \\times 180",
    "= 6 \\times 180 = 1080"
   ],
   "a": "1080^\\circ",
   "say": [
    "An octagon has eight sides, so it splits into six triangles.",
    "Six times one hundred and eighty is one thousand and eighty degrees."
   ]
  },
  {
   "q": "Each interior angle of a regular polygon is $150^\\circ$. How many sides does it have?",
   "steps": [
    "\\text{exterior angle} = 180 - 150 = 30^\\circ",
    "n = 360 \\div 30 = 12"
   ],
   "a": "12",
   "say": [
    "The exterior angle is one hundred and eighty minus one hundred and fifty, which is thirty degrees.",
    "The exterior angles add up to three hundred and sixty, so there are three hundred and sixty divided by thirty: twelve sides."
   ]
  },
  {
   "q": "Write down the number of lines of symmetry and the order of rotational symmetry of a regular pentagon.",
   "steps": [
    "\\text{A regular polygon with } n \\text{ sides has } n \\text{ lines and order } n"
   ],
   "a": "5 \\text{ lines, order } 5",
   "say": [
    "A regular polygon with n sides has n lines of symmetry and order n, so a regular pentagon has five of each."
   ]
  },
  {
   "q": "Write down the number of lines of symmetry and the order of rotational symmetry of a kite and of a rhombus.",
   "steps": [
    "\\text{kite: } 1 \\text{ line, order } 1",
    "\\text{rhombus: } 2 \\text{ lines, order } 2"
   ],
   "a": "\\text{kite } 1, 1;\\ \\text{rhombus } 2, 2",
   "say": [
    "A kite has just one line of symmetry, the diagonal through the corners where its pairs of equal sides meet, and it fits onto itself only once in a full turn, so order one.",
    "A rhombus has two lines of symmetry, its diagonals, and fits onto itself twice in a full turn, so order two."
   ]
  }
 ]
});
