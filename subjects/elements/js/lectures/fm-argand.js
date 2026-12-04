/* Elements lecture: Argand diagrams (Pearson Edexcel 9FM0, Core Pure 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-argand",
 "viz": [
  "argand",
  {
   "z": [
    [
     2,
     1.5,
     "z"
    ]
   ],
   "arg": true
  }
 ],
 "iv": {
  "1": [
   "argand",
   {
    "z": [
     [
      2,
      0.7,
      "z"
     ],
     [
      1,
      1.8,
      "w"
     ]
    ]
   }
  ],
  "2": [
   "argand",
   {
    "circ": [
     1,
     1,
     2
    ],
    "z": [
     [
      1,
      1,
      "z₁"
     ]
    ]
   }
  ],
  "3": [
   "argand",
   {
    "z": [
     [
      3,
      2.2,
      "arg(z − z₁) = θ"
     ]
    ],
    "arg": true
   }
  ]
 },
 "hook": "Complex numbers become pictures on the Argand diagram. Every complex number is a point, with a distance from the origin and an angle, and equations in z become circles, lines and half-lines.",
 "ideas": [
  "The modulus of z is its distance from the origin, the square root of a squared plus b squared. The argument is the angle from the positive real axis, between minus pi and pi. Always sketch the point to get the quadrant right.",
  "In modulus-argument form, z is r times cos theta plus i sine theta. Multiplying two complex numbers multiplies their moduli and adds their arguments; dividing divides and subtracts.",
  "The modulus of z minus z one equals r is a circle: every point at distance r from z one. The modulus of z minus z one equals the modulus of z minus z two is the perpendicular bisector of the two points.",
  "The argument of z minus z one equals theta is a half-line starting at z one, at angle theta to the horizontal. The starting point itself is not included."
 ],
 "examples": [
  {
   "q": "Find the modulus and argument of $z = -1 + \\sqrt3\\,i$.",
   "steps": [
    "|z| = \\sqrt{1 + 3} = 2",
    "\\text{second quadrant: } \\arg z = \\pi - \\tfrac\\pi3 = \\tfrac{2\\pi}{3}",
    "z = 2\\left(\\cos\\tfrac{2\\pi}{3} + i\\sin\\tfrac{2\\pi}{3}\\right)"
   ],
   "a": "2,\\ \\tfrac{2\\pi}3"
  },
  {
   "q": "$z_1 = 2\\left(\\cos\\frac\\pi6 + i\\sin\\frac\\pi6\\right)$ and $z_2 = 3\\left(\\cos\\frac\\pi3 + i\\sin\\frac\\pi3\\right)$. Find $z_1z_2$.",
   "steps": [
    "|z_1z_2| = 2 \\times 3 = 6",
    "\\arg(z_1z_2) = \\tfrac\\pi6 + \\tfrac\\pi3 = \\tfrac\\pi2",
    "z_1z_2 = 6\\left(\\cos\\tfrac\\pi2 + i\\sin\\tfrac\\pi2\\right) = 6i"
   ],
   "a": "6i"
  },
  {
   "q": "Describe the locus $|z - 3 + 2i| = 4$.",
   "steps": [
    "|z - (3 - 2i)| = 4",
    "\\text{A circle with centre } (3, -2) \\text{ and radius } 4"
   ],
   "a": "\\text{a circle, centre } 3 - 2i \\text{, radius } 4"
  },
  {
   "q": "Find the Cartesian equation of the locus $|z - 2| = |z + 4i|$.",
   "steps": [
    "(x - 2)^2 + y^2 = x^2 + (y + 4)^2",
    "-4x + 4 = 8y + 16",
    "x + 2y + 3 = 0"
   ],
   "a": "x + 2y + 3 = 0"
  }
 ]
});
