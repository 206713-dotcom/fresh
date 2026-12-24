/* Elements lecture: Symmetry and angles (Cambridge IGCSE 0580, E4.5–E4.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-angles",
 "viz": [
  "angles",
  {
   "kind": "parallel"
  }
 ],
 "iv": {
  "0": [
   "angles",
   {
    "kind": "triangle"
   }
  ],
  "3": [
   "angles",
   {
    "kind": "polygon",
    "n": 6
   }
  ],
  "4": [
   "angles",
   {
    "kind": "polygon",
    "n": 15
   }
  ],
  "5": [
   "angles",
   {
    "kind": "polygon",
    "n": 5
   }
  ],
  "6": [
   "table",
   {
    "h": [
     "shape",
     "lines",
     "order"
    ],
    "r": [
     [
      "isosceles triangle",
      "1",
      "1"
     ],
     [
      "equilateral triangle",
      "3",
      "3"
     ],
     [
      "rectangle",
      "2",
      "2"
     ],
     [
      "rhombus",
      "2",
      "2"
     ],
     [
      "kite",
      "1",
      "1"
     ],
     [
      "regular n-gon",
      "n",
      "n"
     ]
    ]
   }
  ],
  "7": [
   "solid",
   {
    "kind": "pyramid",
    "h": true
   }
  ]
 },
 "hook": "So today, we're going to learn the angle facts that unlock almost every geometry question. And by the end, you'll be able to find any missing angle and give the proper reason for each step, which is where many of the marks are. Here's a question to start with. Why does every triangle's angles add up to one hundred and eighty degrees, whatever its shape? Tear the three corners off a paper triangle and put them side by side, and they always make a straight line. That's no accident, and it's where we'll begin.",
 "ideas": [
  "Let's start with the basics. Angles on a straight line add up to one hundred and eighty degrees, and angles around a point add up to three hundred and sixty. Have a look at the triangle on the board: its three angles add up to one eighty. A quadrilateral splits into two triangles, so its angles add up to three sixty. Learn these exactly, because you'll use them in almost every question.",
  "Where two straight lines cross, the angles opposite each other are equal. They're called vertically opposite angles. Why? Each one makes a straight line with the same neighbour, so they must be the same size. And here's how to name an angle precisely. Angle A B C means the angle at B, the middle letter, between the lines to A and to C.",
  "When a line crosses two parallel lines, lots of angles match. Alternate angles, in a Z shape, are equal. Corresponding angles, in an F shape, are equal too. Co-interior angles, in a C shape, add up to one hundred and eighty. But in the exam, write the proper names, alternate or corresponding, never Z angles or F angles.",
  "What do the angles inside a polygon add up to? Split it into triangles from one corner. A polygon with n sides splits into n minus two triangles, so its interior angles add up to n minus two, times one hundred and eighty. A hexagon, like the one on the board, gives four triangles, so seven hundred and twenty degrees. And here's the neat part. The exterior angles of any polygon always add up to three hundred and sixty.",
  "In a regular polygon, every exterior angle is the same size. So three hundred and sixty divided by the exterior angle gives you the number of sides. If the exterior angle is twenty four degrees, that's fifteen sides, like the polygon on the board. Then the interior angle is one hundred and eighty minus the exterior angle. That's usually the quickest route to any regular polygon question.",
  "What does it mean for a shape to be symmetrical? It has line symmetry if a mirror line maps it exactly onto itself. It has rotational symmetry of order n if it fits onto itself n times in one full turn. Have a look at the regular pentagon on the board: five lines of symmetry, and rotational symmetry of order five. A shape that only fits once has order one, which means no rotational symmetry.",
  "Symmetry tells you a lot about a shape's properties. An isosceles triangle has one line of symmetry, which is why its two base angles are equal. An equilateral triangle has three lines and order three. A rectangle and a rhombus each have two lines and order two, while a kite has just one line. Have a look at the table on the board, and notice that a regular polygon with n sides has n lines and order n.",
  "Solids can be symmetrical too, but now the mirror is a plane, slicing the solid into two matching halves. A cuboid with three different edge lengths has three planes of symmetry. A square-based pyramid, like the one on the board, has four planes, and an axis of rotational symmetry of order four through its apex. And a cylinder or a cone has infinitely many planes, because any slice through its central axis works."
 ],
 "examples": [
  {
   "q": "Find the interior angle of a regular octagon.",
   "steps": [
    "\\text{exterior angle} = 360^\\circ \\div 8 = 45^\\circ",
    "\\text{interior angle} = 180^\\circ - 45^\\circ = 135^\\circ"
   ],
   "a": "135^\\circ"
  },
  {
   "q": "The interior angles of a polygon add up to $1440^\\circ$. How many sides does it have?",
   "steps": [
    "(n - 2) \\times 180 = 1440",
    "n - 2 = 8 \\Rightarrow n = 10"
   ],
   "a": "10"
  },
  {
   "q": "Two parallel lines are crossed by a transversal. One angle is $64^\\circ$. Find the angle co-interior to it.",
   "steps": [
    "\\text{Co-interior angles add up to } 180^\\circ",
    "180^\\circ - 64^\\circ = 116^\\circ"
   ],
   "a": "116^\\circ"
  },
  {
   "q": "Two straight lines cross. One of the angles is $47^\\circ$. Find the other three angles, giving a reason for each.",
   "steps": [
    "\\text{vertically opposite: } 47^\\circ",
    "\\text{angles on a straight line: } 180^\\circ - 47^\\circ = 133^\\circ",
    "\\text{vertically opposite that: } 133^\\circ"
   ],
   "a": "47^\\circ,\\ 133^\\circ,\\ 133^\\circ",
   "say": [
    "The angle opposite the forty seven is also forty seven, because vertically opposite angles are equal.",
    "Its neighbour is one eighty minus forty seven, which is one hundred and thirty three, because angles on a straight line add up to one eighty.",
    "The last angle is opposite that one, so it's also one hundred and thirty three."
   ]
  },
  {
   "q": "Write down the number of planes of symmetry of a cuboid measuring $2$ cm by $3$ cm by $5$ cm, and of a cube.",
   "steps": [
    "\\text{cuboid: one plane through the middle of each pair of faces} = 3",
    "\\text{cube: } 3 \\text{ of those} + 6 \\text{ through opposite edges} = 9"
   ],
   "a": "3 \\text{ and } 9",
   "say": [
    "A cuboid with three different edges can only be cut through the middle of each pair of opposite faces, so it has three planes.",
    "A cube has those three, plus six more that slice diagonally through pairs of opposite edges, so nine in total."
   ]
  }
 ]
});
