/* Elements lecture: Pythagoras and trigonometry in 3D (Cambridge IGCSE 0580, E6.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-3d",
 "viz": [
  "solid",
  {
   "kind": "cuboid"
  }
 ],
 "iv": {
  "3": [
   "solid",
   {
    "kind": "pyramid",
    "h": true
   }
  ]
 },
 "hook": "Pythagoras and trigonometry work in three dimensions too. The trick is always the same: find a right-angled triangle hidden inside the solid, draw it flat, and solve it.",
 "ideas": [
  "The longest diagonal of a cuboid is the square root of a squared plus b squared plus c squared: Pythagoras used twice, first across the base and then up through the solid.",
  "Look for a right-angled triangle that lies in one flat plane. Sketch it on its own, mark the lengths you know, and the problem becomes two dimensional.",
  "The angle between a line and a plane is measured to the line’s shadow on the plane, its projection, not to an edge of the solid.",
  "For a pyramid whose top is directly above the centre of a square base, use half the diagonal of the base. It joins a corner to the point under the apex."
 ],
 "examples": [
  {
   "q": "Find the length of the diagonal of a cuboid $3$ cm by $4$ cm by $12$ cm.",
   "steps": [
    "d = \\sqrt{3^2 + 4^2 + 12^2}",
    "= \\sqrt{169} = 13 \\text{ cm}"
   ],
   "a": "13\\text{ cm}"
  },
  {
   "q": "For the same cuboid, find the angle between that diagonal and the base.",
   "steps": [
    "\\text{base diagonal} = \\sqrt{3^2 + 4^2} = 5",
    "\\tan\\theta = \\dfrac{12}{5}",
    "\\theta = 67.4^\\circ"
   ],
   "a": "67.4^\\circ"
  },
  {
   "q": "A pyramid has a square base of side $6$ cm, and its apex is $4$ cm above the centre of the base. Find the length of a sloping edge.",
   "steps": [
    "\\text{half the base diagonal} = \\tfrac12\\sqrt{6^2 + 6^2} = 3\\sqrt2",
    "\\text{edge} = \\sqrt{4^2 + (3\\sqrt2)^2} = \\sqrt{34}",
    "= 5.83 \\text{ cm}"
   ],
   "a": "5.83\\text{ cm}"
  },
  {
   "q": "A cuboid measures $5$ cm by $5$ cm by $10$ cm. Find the angle between a diagonal of the cuboid and its base.",
   "steps": [
    "\\text{base diagonal} = \\sqrt{5^2 + 5^2} = 7.07 \\text{ cm}",
    "\\tan\\theta = \\dfrac{10}{7.07}",
    "\\theta = 54.7^\\circ"
   ],
   "a": "54.7^\\circ"
  },
  {
   "q": "A vertical pole $8$ m tall stands at one corner of a horizontal field $30$ m by $40$ m. Find the angle of elevation of the top of the pole from the opposite corner.",
   "steps": [
    "\\text{diagonal of the field} = \\sqrt{30^2 + 40^2} = 50 \\text{ m}",
    "\\tan\\theta = \\dfrac{8}{50}",
    "\\theta = 9.1^\\circ"
   ],
   "a": "9.1^\\circ"
  }
 ]
});
