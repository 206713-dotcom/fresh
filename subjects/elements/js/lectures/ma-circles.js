/* Elements lecture: Circles (Pearson Edexcel 9MA0, Pure Year 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-circles",
 "viz": [
  "plot",
  {
   "x": [
    -3,
    9
   ],
   "y": [
    -6.6,
    2.6
   ],
   "sx": 1,
   "sy": 1,
   "par": [
    {
     "x": "3+4cos(t)",
     "y": "-2+4sin(t)",
     "t": [
      0,
      "2pi"
     ]
    }
   ],
   "pts": [
    [
     3,
     -2,
     "(3, −2)"
    ]
   ]
  }
 ],
 "iv": {
  "3": [
   "circ",
   {
    "kind": "tangent"
   }
  ],
  "4": [
   "circ",
   {
    "kind": "chord"
   }
  ]
 },
 "hook": "So today, we're going to write circles as equations, and then use three old facts from geometry to solve new problems with them. And by the end, you'll be able to find the one circle that passes through any three points you're given. Have a look at the board. This circle has its centre at three, minus two, and radius four. Every point on it is exactly four units from the centre, and that single fact is the whole equation. So let's write it down.",
 "ideas": [
  "So where does the equation of a circle come from? Well, take any point x, y on the circle. Its distance from the centre a, b is the radius, so by Pythagoras, x minus a, all squared, plus y minus b, all squared, equals r squared. That's it. And it works backwards: from the equation, the centre is a, b and the radius is the square root of the right-hand side.",
  "What if the equation comes all multiplied out? Then complete the square, once for x and once for y. x squared minus six x becomes x minus three, all squared, minus nine. y squared plus four y becomes y plus two, all squared, minus four. Gather the numbers on the right, and you can read off the centre three, minus two and radius four. And watch the signs: y plus two in the bracket means the centre's y-coordinate is minus two.",
  "There's a shortcut worth knowing. If the circle is x squared plus y squared plus two f x plus two g y plus c equals zero, then the centre is minus f, minus g. And the radius is the square root of f squared plus g squared minus c. Watch the signs: the centre's coordinates are the opposite sign to the coefficients. And if f squared plus g squared minus c is negative, it isn't a circle at all.",
  "Now the first geometry fact. A tangent touches the circle at one point, and it's perpendicular to the radius there. Have a look at the right angle on the board. So to find a tangent's equation, find the gradient of the radius, flip it and change the sign, and use the point where it touches.",
  "The second fact: the perpendicular bisector of any chord goes through the centre. Why? Well, the centre is the same distance from both ends of the chord, and that's exactly what the perpendicular bisector is: every point the same distance from both ends. So two chords give two bisectors, and they cross at the centre.",
  "The third fact: the angle in a semicircle is a right angle. So if you're told angle A B C is ninety degrees, then A C must be a diameter. That's a gift. The centre is the midpoint of A C, and the radius is half its length. You can also use it the other way: to show a point lies on a circle with diameter A C, show the angle there is a right angle.",
  "So how do you find the circle through three points? Here's the plan. Find the perpendicular bisector of two of the sides. Where they cross is the centre, because it's the same distance from all three points. Then the radius is the distance from the centre to any one of them. If the triangle has a right angle, it's even quicker: the hypotenuse is a diameter.",
  "Finally, does a line hit a circle? Substitute the line into the circle's equation to get a quadratic. Two roots means it cuts the circle twice. One repeated root means it's a tangent. And a negative discriminant means it misses completely. It's the same discriminant test you already know, just in a new place."
 ],
 "examples": [
  {
   "q": "Find the centre and the radius of $x^2 + y^2 - 6x + 4y - 3 = 0$.",
   "steps": [
    "(x - 3)^2 - 9 + (y + 2)^2 - 4 - 3 = 0",
    "(x - 3)^2 + (y + 2)^2 = 16",
    "\\text{centre } (3, -2),\\ \\text{radius } 4"
   ],
   "a": "(3, -2),\\ r = 4",
   "say": [
    "Complete the square for x and for y, keeping the minus nine and minus four.",
    "Gather the numbers on the right: nine plus four plus three is sixteen.",
    "So the centre is three, minus two, and the radius is the square root of sixteen, which is four."
   ]
  },
  {
   "q": "Find the equation of the tangent to $(x - 3)^2 + (y + 2)^2 = 25$ at the point $(6, 2)$.",
   "steps": [
    "\\text{radius gradient} = \\dfrac{2 - (-2)}{6 - 3} = \\tfrac43",
    "\\text{tangent gradient} = -\\tfrac34",
    "y - 2 = -\\tfrac34(x - 6) \\Rightarrow 3x + 4y - 26 = 0"
   ],
   "a": "3x + 4y - 26 = 0",
   "say": [
    "First the gradient of the radius, from the centre three, minus two to the point six, two: four over three.",
    "The tangent is perpendicular, so its gradient is minus three quarters.",
    "Use the point six, two, and clear the fractions: three x plus four y minus twenty-six equals zero."
   ]
  },
  {
   "q": "Show that the line $y = x + 6$ does not meet the circle $x^2 + y^2 = 9$.",
   "steps": [
    "x^2 + (x + 6)^2 = 9 \\Rightarrow 2x^2 + 12x + 27 = 0",
    "b^2 - 4ac = 144 - 216 = -72 < 0",
    "\\text{No real roots, so the line misses the circle}"
   ],
   "a": "b^2 - 4ac < 0",
   "say": [
    "Substitute y equals x plus six into the circle and simplify: two x squared plus twelve x plus twenty-seven equals zero.",
    "Now the discriminant: one hundred and forty-four minus two hundred and sixteen is minus seventy-two.",
    "It's negative, so there are no real roots, and the line misses the circle."
   ]
  },
  {
   "q": "Find the centre and radius of $x^2 + y^2 + 4x - 10y - 7 = 0$.",
   "steps": [
    "2f = 4,\\ 2g = -10 \\Rightarrow f = 2,\\ g = -5",
    "\\text{centre } (-f, -g) = (-2, 5)",
    "r = \\sqrt{2^2 + (-5)^2 - (-7)} = \\sqrt{36} = 6"
   ],
   "a": "(-2, 5),\\ r = 6",
   "say": [
    "Match it to the general form: two f is four, and two g is minus ten, so f is two and g is minus five.",
    "The centre has the opposite signs: minus two, five.",
    "The radius is the square root of four plus twenty-five plus seven, which is root thirty-six, so six."
   ]
  },
  {
   "q": "Find the equation of the circle through the points $A$, $B$ and $C$ at $(-3, 1)$, $(5, 5)$ and $(6, -2)$.",
   "steps": [
    "AB: \\text{ midpoint } (1, 3),\\ m_{AB} = \\tfrac12 \\Rightarrow \\text{bisector } y = -2x + 5",
    "AC: \\text{ midpoint } \\left(\\tfrac32, -\\tfrac12\\right),\\ m_{AC} = -\\tfrac13 \\Rightarrow \\text{bisector } y = 3x - 5",
    "-2x + 5 = 3x - 5 \\Rightarrow x = 2,\\ y = 1",
    "r^2 = (-3 - 2)^2 + (1 - 1)^2 = 25",
    "(x - 2)^2 + (y - 1)^2 = 25"
   ],
   "a": "(x - 2)^2 + (y - 1)^2 = 25",
   "say": [
    "Start with A B: its midpoint is one, three and its gradient is a half, so its perpendicular bisector has gradient minus two: y equals minus two x plus five.",
    "Now A C: midpoint three halves, minus a half, gradient minus a third, so the bisector has gradient three: y equals three x minus five.",
    "The centre is where the two bisectors cross: x is two and y is one.",
    "The radius squared is the distance squared from the centre to A, which is twenty-five.",
    "So the circle is x minus two, all squared, plus y minus one, all squared, equals twenty-five."
   ]
  },
  {
   "q": "The points $P$, $Q$ and $R$ at $(0, 0)$, $(6, 0)$ and $(0, 8)$ lie on a circle. Find its equation.",
   "steps": [
    "\\angle QPR = 90^\\circ \\text{ (the axes are perpendicular)}",
    "\\text{So } QR \\text{ is a diameter: centre } (3, 4)",
    "r = \\tfrac12 QR = \\tfrac12\\sqrt{6^2 + 8^2} = 5"
   ],
   "a": "(x - 3)^2 + (y - 4)^2 = 25",
   "say": [
    "P Q runs along the x-axis and P R up the y-axis, so the angle at P is a right angle.",
    "The angle in a semicircle is ninety degrees, so Q R is a diameter, and the centre is its midpoint, three, four.",
    "Q R is ten long, so the radius is five."
   ]
  }
 ]
});
