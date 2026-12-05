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
  "2": [
   "angles",
   {
    "kind": "polygon",
    "n": 6
   }
  ],
  "3": [
   "angles",
   {
    "kind": "polygon",
    "n": 15
   }
  ],
  "4": [
   "angles",
   {
    "kind": "polygon",
    "n": 5
   }
  ]
 },
 "hook": "Angle facts are the grammar of geometry. A handful of rules about straight lines, triangles, parallel lines and polygons let you find any missing angle, as long as you give a reason for each step.",
 "ideas": [
  "Angles on a straight line add up to one hundred and eighty degrees, and angles around a point to three hundred and sixty. The angles in a triangle add up to one eighty, and in a quadrilateral to three sixty.",
  "When a line crosses two parallel lines, alternate angles, in a Z shape, are equal. Corresponding angles, in an F shape, are equal. Co-interior angles, in a C shape, add up to one hundred and eighty.",
  "The interior angles of a polygon with n sides add up to n minus two, times one hundred and eighty, because it splits into n minus two triangles. The exterior angles always add up to three hundred and sixty.",
  "In a regular polygon every exterior angle is the same, so three hundred and sixty divided by the exterior angle gives the number of sides. The interior angle is one hundred and eighty minus the exterior angle.",
  "A shape has line symmetry if a mirror line maps it onto itself, and rotational symmetry of order n if it fits onto itself n times in one full turn."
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
  }
 ]
});
