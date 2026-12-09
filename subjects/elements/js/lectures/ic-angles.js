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
   "angles",
   {
    "kind": "triangle"
   }
  ],
  "1": [
   "angles",
   {
    "kind": "parallel"
   }
  ],
  "2": [
   "angles",
   {
    "kind": "polygon",
    "n": 5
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
   "trans",
   {
    "kind": "reflect"
   }
  ]
 },
 "hook": "A handful of angle facts lets you find almost any missing angle, as long as you say which fact you used. This lesson covers angles on lines and at points, angles in triangles and quadrilaterals, angles with parallel lines, the angles of regular polygons, and symmetry.",
 "ideas": [
  "Angles on a straight line add up to one hundred and eighty degrees, and angles all the way round a point add up to three hundred and sixty. Where two straight lines cross, the vertically opposite angles are equal. The angles in a triangle add up to one hundred and eighty, and in a quadrilateral to three hundred and sixty.",
  "When a straight line crosses two parallel lines, three facts appear. Corresponding angles, in matching positions, are equal. Alternate angles, on opposite sides of the crossing line and between the parallel lines, are equal. Co-interior angles, on the same side and between the parallel lines, add up to one hundred and eighty degrees. Use these names as your reasons.",
  "A polygon with n sides can be cut into n minus two triangles from one corner, so its interior angles add up to n minus two, times one hundred and eighty degrees. A pentagon gives three times one eighty, which is five hundred and forty. The exterior angles of any polygon always add up to three hundred and sixty.",
  "In a regular polygon every exterior angle is the same, so one exterior angle is three hundred and sixty divided by the number of sides. The interior angle is one hundred and eighty minus the exterior angle. For a regular hexagon, the exterior angle is sixty degrees and the interior angle is one hundred and twenty.",
  "A shape has line symmetry if a mirror line folds it exactly onto itself. Its order of rotational symmetry is how many times it fits onto itself in one full turn. A square has four lines of symmetry and order four. A rectangle has two of each. A parallelogram has no lines of symmetry but rotational symmetry of order two."
 ],
 "examples": [
  {
   "q": "Three angles meet at a point. Two of them are $140^circ$ and $95^circ$. Find the third, giving a reason.",
   "steps": [
    "\\text{Angles at a point add up to } 360^\\circ",
    "360 - 140 - 95 = 125"
   ],
   "a": "125^\\circ"
  },
  {
   "q": "Triangle $ABC$ is isosceles with $AB = AC$ and angle $BAC = 50^circ$. Find angle $ABC$.",
   "steps": [
    "\\text{The base angles are equal}",
    "(180 - 50) \\div 2 = 65"
   ],
   "a": "65^\\circ"
  },
  {
   "q": "A line crosses two parallel lines. One angle is $72^circ$. The angle $x$ is co-interior with it. Find $x$.",
   "steps": [
    "\\text{Co-interior angles add up to } 180^\\circ",
    "x = 180 - 72 = 108"
   ],
   "a": "x = 108"
  },
  {
   "q": "Find the sum of the interior angles of an octagon.",
   "steps": [
    "(8 - 2) \\times 180",
    "= 6 \\times 180 = 1080"
   ],
   "a": "1080^\\circ"
  },
  {
   "q": "Each interior angle of a regular polygon is $150^circ$. How many sides does it have?",
   "steps": [
    "\\text{exterior angle} = 180 - 150 = 30^\\circ",
    "n = 360 \\div 30 = 12"
   ],
   "a": "12"
  },
  {
   "q": "Write down the number of lines of symmetry and the order of rotational symmetry of a regular pentagon.",
   "steps": [
    "\\text{A regular polygon with } n \\text{ sides has } n \\text{ lines and order } n"
   ],
   "a": "5 \\text{ lines, order } 5"
  }
 ]
});
