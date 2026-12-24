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
 "hook": "So today, we're going to use two circle facts to find missing angles. And by the end, you'll be able to spot a right angle hiding in a circle and give the right reason for it in an exam. The first fact is often called Thales' theorem, after the Greek thinker Thales, who lived more than two and a half thousand years ago. Draw a triangle inside a circle, with a diameter as one side. The angle on the circle is always ninety degrees, every single time.",
 "ideas": [
  "So what's the angle in a semicircle? If A B is a diameter and C is any point on the circle, angle A C B is ninety degrees. Have a look at the circle. Move C anywhere round the edge, and the angle stays a right angle. Here's the catch: the right angle is at C, the point on the circle, not at the centre and not at A or B. Your reason is: the angle in a semicircle is ninety degrees.",
  "What about tangents? A tangent touches the circle at exactly one point, and it's always perpendicular to the radius there. So if P T touches the circle at T, angle O T P is ninety degrees. Have a look at the tangent and the radius meeting. That right angle often lets you use Pythagoras as well. Your reason is: the tangent is perpendicular to the radius.",
  "Why are radii so useful? Every radius of a circle is the same length. So if O A and O B are both radii, triangle O A B is isosceles. Have a look at the triangle. That means angle O A B equals angle O B A, the two base angles. Lots of circle questions hide an isosceles triangle like this, so look for two radii.",
  "So how do you finish a circle question? Use the circle fact, then ordinary angle facts, and name every one as a reason. In triangle A C B, angle A C B is ninety, because it's in a semicircle. If angle C A B is thirty five, then angle A B C is one hundred and eighty minus ninety minus thirty five. That's fifty five degrees, because angles in a triangle add up to one hundred and eighty."
 ],
 "examples": [
  {
   "q": "$AB$ is a diameter and $C$ is on the circle. Angle $CAB = 35^\\circ$. Find angle $ABC$.",
   "steps": [
    "\\angle ACB = 90^\\circ \\text{ (angle in a semicircle)}",
    "\\angle ABC = 180 - 90 - 35 = 55^\\circ \\text{ (angles in a triangle)}"
   ],
   "a": "55^\\circ",
   "say": [
    "Angle A C B is ninety degrees, because it's the angle in a semicircle.",
    "Angles in a triangle add up to one hundred and eighty, so angle A B C is one hundred and eighty minus ninety minus thirty five: fifty five degrees."
   ]
  },
  {
   "q": "$PT$ is a tangent at $T$ to a circle with centre $O$. Angle $TOP = 64^\\circ$. Find angle $OPT$.",
   "steps": [
    "\\angle OTP = 90^\\circ \\text{ (tangent perpendicular to radius)}",
    "\\angle OPT = 180 - 90 - 64 = 26^\\circ"
   ],
   "a": "26^\\circ",
   "say": [
    "Angle O T P is ninety degrees, because the tangent is perpendicular to the radius.",
    "So angle O P T is one hundred and eighty minus ninety minus sixty four, which is twenty six degrees."
   ]
  },
  {
   "q": "$A$ and $B$ are on a circle with centre $O$. Angle $AOB = 100^\\circ$. Find angle $OAB$.",
   "steps": [
    "OA = OB \\text{ (radii), so triangle } OAB \\text{ is isosceles}",
    "\\angle OAB = (180 - 100) \\div 2 = 40^\\circ"
   ],
   "a": "40^\\circ",
   "say": [
    "O A and O B are both radii, so triangle O A B is isosceles.",
    "Take one hundred from one hundred and eighty and halve it: forty degrees."
   ]
  },
  {
   "q": "$AB$ is a diameter and $C$ is on the circle. Angle $CAB = x^\\circ$ and angle $CBA = 2x^\\circ$. Find $x$.",
   "steps": [
    "\\angle ACB = 90^\\circ \\text{ (angle in a semicircle)}",
    "x + 2x = 90",
    "x = 30"
   ],
   "a": "x = 30",
   "say": [
    "Angle A C B is ninety degrees, the angle in a semicircle.",
    "So the other two angles, x and two x, add up to ninety.",
    "Three x is ninety, so x is thirty."
   ]
  },
  {
   "q": "A circle with centre $O$ has radius 6 cm. A tangent from $P$ touches it at $T$, and $PT = 8$ cm. Find $OP$.",
   "steps": [
    "\\angle OTP = 90^\\circ \\text{ (tangent perpendicular to radius)}",
    "OP^2 = 6^2 + 8^2 = 100",
    "OP = 10 \\text{ cm}"
   ],
   "a": "10 \\text{ cm}",
   "say": [
    "Angle O T P is ninety degrees, because the tangent is perpendicular to the radius.",
    "So use Pythagoras: O P squared is six squared plus eight squared, which is one hundred.",
    "O P is the square root of one hundred: ten centimetres."
   ]
  }
 ]
});
