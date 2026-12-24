/* Elements lecture: Circle theorems (Cambridge IGCSE 0580, E4.7–E4.8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-circles",
 "viz": [
  "circ",
  {
   "kind": "centre"
  }
 ],
 "iv": {
  "0": [
   "circ",
   {
    "kind": "semi"
   }
  ],
  "1": [
   "circ",
   {
    "kind": "same"
   }
  ],
  "2": [
   "circ",
   {
    "kind": "tangent"
   }
  ],
  "3": [
   "circ",
   {
    "kind": "alt"
   }
  ],
  "4": [
   "circ",
   {
    "kind": "chord"
   }
  ],
  "5": [
   "circ",
   {
    "kind": "chord"
   }
  ]
 },
 "hook": "So today, we're going to discover the angle facts hiding inside every circle. And by the end, you'll be able to find missing angles in diagrams that look impossible, one theorem at a time. Here's something surprising to try. Draw a circle, draw a diameter, and pick any point on the edge. Join it to both ends of the diameter, and the angle you make is exactly ninety degrees, wherever you put the point. That result has been credited to Thales, over two and a half thousand years ago.",
 "ideas": [
  "Here's the first big result. The angle at the centre is twice the angle at the circumference, when both stand on the same arc. So if the angle at the edge is thirty eight degrees, the angle at the centre is seventy six. And here's a special case worth knowing on its own. When the arc is half the circle, the angle at the centre is a straight line, one eighty. So the angle in a semicircle is always ninety degrees, as the board shows.",
  "Move a point around the edge and watch the angle on the board. Angles standing on the same arc, in the same segment, are equal, so it doesn't change. Now put all four corners of a quadrilateral on the circle, and you've got a cyclic quadrilateral. Its opposite angles add up to one hundred and eighty degrees. So if one angle is a hundred and five, the angle opposite it is seventy five.",
  "A tangent touches the circle at just one point. Here's the key fact: it meets the radius at exactly ninety degrees there. That gives you a right-angled triangle, so Pythagoras and trigonometry come in. And if you draw two tangents from the same outside point, they're the same length. Together with the radii, they make a kite with two right angles.",
  "Now the trickiest one, the alternate segment theorem. The angle between a tangent and a chord equals the angle in the alternate segment, the one on the other side of the chord. Have a look at the board: the angle at the tangent matches the angle at the far corner of the triangle. To spot it, look for a triangle drawn inside the circle on that chord. And always name the theorem in full when you use it.",
  "Draw a line from the centre that meets a chord at right angles. Here's what happens: it cuts the chord exactly in half. Join the centre to one end of the chord, and you've got a right-angled triangle, with the radius as the hypotenuse. So a chord sixteen centimetres long in a circle of radius ten is six centimetres from the centre. That's a Pythagoras question in disguise.",
  "So what if two chords are the same length? Then they're the same distance from the centre. That feels pretty reasonable, because the circle is perfectly symmetrical. And turning the last fact around, the perpendicular bisector of any chord always passes through the centre. So draw the perpendicular bisectors of two different chords, and they cross exactly at the centre. That's how you'd find the centre of a circle when you only have part of it."
 ],
 "examples": [
  {
   "q": "$O$ is the centre of a circle. The angle at the circumference standing on arc $AB$ is $38^\\circ$. Find angle $AOB$.",
   "steps": [
    "\\text{The angle at the centre is twice the angle at the circumference}",
    "\\angle AOB = 2 \\times 38^\\circ = 76^\\circ"
   ],
   "a": "76^\\circ"
  },
  {
   "q": "$ABCD$ is a cyclic quadrilateral with angle $A = 105^\\circ$. Find angle $C$.",
   "steps": [
    "\\text{Opposite angles of a cyclic quadrilateral add up to } 180^\\circ",
    "\\angle C = 180^\\circ - 105^\\circ = 75^\\circ"
   ],
   "a": "75^\\circ"
  },
  {
   "q": "A tangent from $P$ touches a circle with centre $O$ and radius $5$ cm at $T$. $OP = 13$ cm. Find $PT$.",
   "steps": [
    "\\angle OTP = 90^\\circ \\text{ (tangent and radius)}",
    "PT^2 = 13^2 - 5^2 = 144",
    "PT = 12 \\text{ cm}"
   ],
   "a": "12\\text{ cm}"
  },
  {
   "q": "$AB$ is a diameter of a circle, and $C$ is a point on the circle. Angle $CAB = 35^\\circ$. Find angle $ABC$.",
   "steps": [
    "\\angle ACB = 90^\\circ \\text{ (angle in a semicircle)}",
    "\\angle ABC = 180^\\circ - 90^\\circ - 35^\\circ",
    "= 55^\\circ"
   ],
   "a": "55^\\circ",
   "say": [
    "Angle A C B stands on the diameter, so it's ninety degrees: the angle in a semicircle.",
    "The angles in triangle A B C add up to one eighty.",
    "So angle A B C is fifty five degrees."
   ]
  },
  {
   "q": "A tangent touches a circle at $A$. The chord $AB$ makes an angle of $58^\\circ$ with the tangent. $C$ is a point on the circle in the alternate segment. Find angle $ACB$.",
   "steps": [
    "\\text{angle between tangent and chord} = 58^\\circ",
    "\\angle ACB = 58^\\circ \\text{ (alternate segment theorem)}"
   ],
   "a": "58^\\circ",
   "say": [
    "The angle between the tangent and the chord A B is fifty eight degrees.",
    "By the alternate segment theorem, the angle in the opposite segment, A C B, is also fifty eight degrees."
   ]
  },
  {
   "q": "A chord of length $16$ cm is drawn in a circle of radius $10$ cm. Find the distance from the centre to the chord.",
   "steps": [
    "\\text{the perpendicular from the centre bisects the chord: } 8\\text{ cm}",
    "d^2 + 8^2 = 10^2",
    "d = \\sqrt{100 - 64} = 6"
   ],
   "a": "6\\text{ cm}",
   "say": [
    "The perpendicular from the centre cuts the chord in half, so each half is eight centimetres.",
    "The radius is the hypotenuse of a right-angled triangle with the half chord and the distance.",
    "One hundred minus sixty four is thirty six, so the distance is six centimetres."
   ]
  }
 ]
});
