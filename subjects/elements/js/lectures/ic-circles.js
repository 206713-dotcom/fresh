/* Elements lecture: Circle theorems (Cambridge IGCSE 0580 Core, C4.7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-circles",
 "viz": [
  "circ",
  {
   "kind": "semi"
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
    "kind": "tangent"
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
      4,
      0
     ],
     [
      2,
      3
     ]
    ],
    "l": [
     "A",
     "B",
     "O"
    ],
    "s": [
     "",
     "r",
     "r"
    ],
    "ang": [
     [
      0,
      "a"
     ],
     [
      1,
      "a"
     ]
    ]
   }
  ],
  "3": [
   "angles",
   {
    "kind": "triangle"
   }
  ]
 },
 "hook": "Circles hide right angles in two places, and spotting them unlocks many angle questions. This lesson uses the angle in a semicircle and the angle between a tangent and a radius, together with the angle facts you already know, and shows how to give a reason for every step.",
 "ideas": [
  "Draw a diameter across a circle, then join both ends of it to any other point on the circle. The angle at that point is always ninety degrees. This is the angle in a semicircle, and it is true wherever the point is on the circle.",
  "A tangent touches a circle at exactly one point. The radius drawn to that point always meets the tangent at ninety degrees. In an exam, write the reason as: the tangent is perpendicular to the radius.",
  "Every radius of a circle is the same length. So a triangle with the centre as one corner and two points on the circle as the others has two equal sides. It is isosceles, and its two base angles are equal.",
  "Most questions join a circle fact to an ordinary angle fact. Find the right angle first, then use angles in a triangle adding up to one hundred and eighty degrees, or angles on a straight line. Name each fact as your reason, for example: angle in a semicircle, then angles in a triangle."
 ],
 "examples": [
  {
   "q": "$AB$ is a diameter and $C$ is on the circle. Angle $CAB = 35^circ$. Find angle $ABC$.",
   "steps": [
    "\\angle ACB = 90^\\circ \\text{ (angle in a semicircle)}",
    "\\angle ABC = 180 - 90 - 35 = 55^\\circ \\text{ (angles in a triangle)}"
   ],
   "a": "55^\\circ"
  },
  {
   "q": "$PT$ is a tangent at $T$ to a circle with centre $O$. Angle $TOP = 64^circ$. Find angle $OPT$.",
   "steps": [
    "\\angle OTP = 90^\\circ \\text{ (tangent perpendicular to radius)}",
    "\\angle OPT = 180 - 90 - 64 = 26^\\circ"
   ],
   "a": "26^\\circ"
  },
  {
   "q": "$A$ and $B$ are on a circle with centre $O$. Angle $AOB = 100^circ$. Find angle $OAB$.",
   "steps": [
    "OA = OB \\text{ (radii), so triangle } OAB \\text{ is isosceles}",
    "\\angle OAB = (180 - 100) \\div 2 = 40^\\circ"
   ],
   "a": "40^\\circ"
  },
  {
   "q": "$AB$ is a diameter and $C$ is on the circle. Angle $CAB = x^circ$ and angle $CBA = 2x^circ$. Find $x$.",
   "steps": [
    "\\angle ACB = 90^\\circ \\text{ (angle in a semicircle)}",
    "x + 2x = 90",
    "x = 30"
   ],
   "a": "x = 30"
  },
  {
   "q": "A circle with centre $O$ has radius 6 cm. A tangent from $P$ touches it at $T$, and $PT = 8$ cm. Find $OP$.",
   "steps": [
    "\\angle OTP = 90^\\circ \\text{ (tangent perpendicular to radius)}",
    "OP^2 = 6^2 + 8^2 = 100",
    "OP = 10 \\text{ cm}"
   ],
   "a": "10 \\text{ cm}"
  }
 ]
});
