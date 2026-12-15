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
      "z₁"
     ],
     [
      1,
      1.8,
      "z₂"
     ],
     [
      3,
      2.5,
      "z₁ + z₂"
     ]
    ]
   }
  ],
  "2": [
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
  "3": [
   "argand",
   {
    "z": [
     [
      1.5,
      2.6,
      "z₁"
     ],
     [
      2,
      0.5,
      "z₂"
     ]
    ],
    "arg": true
   }
  ],
  "4": [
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
  "5": [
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
  ],
  "6": [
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
      "a"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to turn complex numbers into pictures. Every complex number becomes a point, with a distance from the origin and a direction. And by the end, you'll be able to look at an equation like the modulus of z minus three equals two, and see a circle straight away. The diagram is named after Jean-Robert Argand, who published the idea in 1806. Once you see complex numbers this way, multiplying them turns into stretching and turning.",
 "ideas": [
  "So how far is a plus b i from the origin? Well, it's Pythagoras: the modulus is the square root of a squared plus b squared. The argument is the angle from the positive real axis, measured anticlockwise, and we keep it bigger than minus pi and no bigger than pi. Here's where people slip. The calculator's inverse tan can't tell which quadrant you're in. So always sketch the point first, then adjust the angle.",
  "Have a look at this diagram. Each complex number is drawn as an arrow from the origin, just like a vector. So adding z one and z two is adding vectors: put them tip to tail, and the sum is the far corner of the parallelogram. Subtracting works the same way. And here's the really useful part. The modulus of z one minus z two is the distance between the two points.",
  "Since a is r cos theta and b is r sine theta, we can write z as r, times cos theta plus i sine theta. That's modulus argument form. So what happens when you multiply two of these? Well, the moduli multiply and the arguments add. It comes straight from the compound angle formulae. So multiplying by a complex number stretches and turns. Multiplying by i, for example, turns everything a quarter turn anticlockwise.",
  "Division undoes multiplication, so it does the opposite. You divide the moduli and subtract the arguments. Have a look at the two arrows: the angle between them is the argument of the quotient. One thing to watch. After adding or subtracting arguments, your answer might fall outside the range from minus pi to pi. If it does, add or take away two pi to bring it back.",
  "Now the payoff. The modulus of z minus z one is the distance from z to z one. So the modulus of z minus z one equals r says: every point exactly r away from z one. That's a circle, centred at z one, with radius r. And the modulus of z minus z one equals the modulus of z minus z two says: equally far from both points. That's the perpendicular bisector of the line joining them. Watch the signs inside: the modulus of z plus three minus two i is the distance from minus three plus two i.",
  "What about an argument? The argument of z minus z one equals theta means the arrow from z one to z points in direction theta. So the locus is a half-line, starting at z one and heading off at angle theta to the horizontal. It only goes one way, so it isn't a whole line. And the starting point itself isn't included, because there z minus z one would be zero, and zero has no argument.",
  "Exam questions often swap the equals sign for an inequality, and then you shade a region. The modulus of z minus a, less than or equal to r, is everything inside the circle, edge included. The modulus of z minus a less than or equal to the modulus of z minus b is the half of the plane nearer to a. And an argument between alpha and beta gives a wedge between two half-lines from a. When there are several conditions, shade where they all overlap. Then test one point, just to make sure it really fits."
 ],
 "trap": "Find the argument from a sketch, never straight from the calculator. Minus one minus i sits in the third quadrant, so its argument is minus three pi over four. The calculator would give pi over four, which points the opposite way.",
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
   "q": "$z_1 = 4\\left(\\cos\\frac{5\\pi}{6} + i\\sin\\frac{5\\pi}{6}\\right)$ and $z_2 = 2\\left(\\cos\\left(-\\frac\\pi3\\right) + i\\sin\\left(-\\frac\\pi3\\right)\\right)$. Find $\\frac{z_1}{z_2}$ in modulus–argument form.",
   "steps": [
    "\\left|\\tfrac{z_1}{z_2}\\right| = \\tfrac42 = 2",
    "\\arg\\tfrac{z_1}{z_2} = \\tfrac{5\\pi}{6} - \\left(-\\tfrac\\pi3\\right) = \\tfrac{7\\pi}{6}",
    "\\tfrac{7\\pi}{6} - 2\\pi = -\\tfrac{5\\pi}{6}",
    "\\tfrac{z_1}{z_2} = 2\\left(\\cos\\left(-\\tfrac{5\\pi}{6}\\right) + i\\sin\\left(-\\tfrac{5\\pi}{6}\\right)\\right)"
   ],
   "a": "2\\left(\\cos\\left(-\\tfrac{5\\pi}{6}\\right) + i\\sin\\left(-\\tfrac{5\\pi}{6}\\right)\\right)",
   "say": [
    "Divide the moduli: four over two is two.",
    "Subtract the arguments: five pi over six, take away minus pi over three, gives seven pi over six.",
    "That's bigger than pi, so take away two pi to get minus five pi over six.",
    "So the quotient has modulus two and argument minus five pi over six."
   ]
  },
  {
   "q": "Find the Cartesian equation of the locus $|z - 2| = |z + 4i|$.",
   "steps": [
    "(x - 2)^2 + y^2 = x^2 + (y + 4)^2",
    "-4x + 4 = 8y + 16",
    "x + 2y + 3 = 0"
   ],
   "a": "x + 2y + 3 = 0"
  },
  {
   "q": "$z$ lies on the circle $|z - 4i| = 2$. Find the greatest value of $\\arg z$.",
   "steps": [
    "\\text{Centre } 4i, \\text{ radius } 2: \\text{ draw the tangent from } O",
    "\\sin\\alpha = \\tfrac24 \\Rightarrow \\alpha = \\tfrac\\pi6 \\text{ from the imaginary axis}",
    "\\arg z = \\tfrac\\pi2 + \\tfrac\\pi6 = \\tfrac{2\\pi}{3}"
   ],
   "a": "\\tfrac{2\\pi}3",
   "say": [
    "Sketch it: a circle centred at four i with radius two. The greatest argument is along the tangent from the origin on the left.",
    "The radius meets the tangent at a right angle, so sine alpha is two over four, and alpha is pi over six.",
    "That's measured from the imaginary axis, so the argument is pi over two plus pi over six, which is two pi over three."
   ]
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
   "q": "$z_1 = 2 + i$ and $z_2 = -1 + 3i$. Find $z_1 + z_2$ and $|z_1 - z_2|$.",
   "steps": [
    "z_1 + z_2 = 1 + 4i",
    "z_1 - z_2 = 3 - 2i",
    "|z_1 - z_2| = \\sqrt{3^2 + 2^2} = \\sqrt{13}"
   ],
   "a": "1 + 4i,\\ \\sqrt{13}",
   "say": [
    "Add the real parts and the imaginary parts: one plus four i.",
    "Subtract the same way: three minus two i.",
    "Its modulus is the square root of nine plus four, root thirteen. That's the distance between the two points."
   ]
  }
 ]
});
