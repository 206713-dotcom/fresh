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
 "hook": "So today, we're going to take Pythagoras and trigonometry into three dimensions. And by the end, you'll be able to find lengths and angles inside cuboids and pyramids, including the angle between a line and a flat surface. Here's a practical question. Will a one metre umbrella fit inside a suitcase that's only eighty centimetres long? Not along the side. But it might fit across the diagonal, from a bottom corner to the opposite top corner, and finding that diagonal is exactly what we'll do.",
 "ideas": [
  "How long is the longest rod that fits inside a box? That's the diagonal of the cuboid, from one corner to the opposite corner. Use Pythagoras twice. First go across the base, to get the square root of a squared plus b squared. Then go up through the solid, using the height c. Put together, the diagonal is the square root of a squared plus b squared plus c squared.",
  "Here's the method for every three dimensional problem. Look for a right-angled triangle that lies flat in one plane, inside the solid. Sketch it on its own, as a flat triangle. Mark the lengths you know, and the right angle. Now the problem is two dimensional, and you already know how to solve those.",
  "What's the angle between a line and a plane? Imagine a light shining straight down onto the plane. The line casts a shadow on the plane, called its projection. The angle you want is between the line and its shadow, not between the line and an edge of the solid. So in a cuboid, the angle between the diagonal and the base sits in the triangle made by the diagonal, the base diagonal and a vertical edge.",
  "Pyramids are a favourite. When the top is directly above the centre of a square base, the key length is half the diagonal of the base. It joins a corner to the point right underneath the apex. Have a look at the pyramid on the board. That half diagonal, the vertical height and a sloping edge make a right-angled triangle."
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
