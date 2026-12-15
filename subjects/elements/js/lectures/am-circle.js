/* Elements lecture: am-circle (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-circle",
 "viz": [
  "plot",
  {
   "par": [
    {
     "x": "1+3*cos(t)",
     "y": "2+3*sin(t)",
     "t": [
      0,
      6.2832
     ]
    }
   ],
   "f": [
    "-0.75*x+8.25"
   ],
   "x": [
    -4,
    7
   ],
   "y": [
    -2,
    7
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     1,
     2,
     "centre"
    ],
    [
     3.4,
     3.8,
     ""
    ]
   ]
  }
 ],
 "iv": {
  "5": [
   "plot",
   {
    "par": [
     {
      "x": "5*cos(t)",
      "y": "5*sin(t)",
      "t": [
       0,
       6.2832
      ]
     },
     {
      "x": "6+sqrt(13)*cos(t)",
      "y": "sqrt(13)*sin(t)",
      "t": [
       0,
       6.2832
      ]
     }
    ],
    "x": [
     -6,
     10
    ],
    "y": [
     -6,
     6
    ],
    "sx": 2,
    "sy": 2,
    "pts": [
     [
      0,
      0,
      ""
     ],
     [
      6,
      0,
      ""
     ]
    ]
   }
  ],
  "6": [
   "plot",
   {
    "par": [
     {
      "x": "5*cos(t)",
      "y": "5*sin(t)",
      "t": [
       0,
       6.2832
      ]
     },
     {
      "x": "6+sqrt(13)*cos(t)",
      "y": "sqrt(13)*sin(t)",
      "t": [
       0,
       6.2832
      ]
     }
    ],
    "x": [
     -6,
     10
    ],
    "y": [
     -6,
     6
    ],
    "sx": 2,
    "sy": 2,
    "vl": [
     4
    ],
    "pts": [
     [
      4,
      3,
      "(4, 3)"
     ],
     [
      4,
      -3,
      "(4, −3)"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to write a circle as an equation. And by the end, you'll be able to find any circle's centre and radius, find tangents, and work out whether a line or another circle cuts it, touches it, or misses it. Think about a phone mast. Its signal reaches a fixed distance in every direction, so its edge is a circle. Two masts overlap where two circles cross. Have a look at the board: a circle and a line just touching it at one point.",
 "ideas": [
  "So where does the equation of a circle come from? Well, every point on a circle is the same distance r from the centre. Take the centre a, b and any point x, y on the circle. By Pythagoras, x minus a all squared, plus y minus b all squared, equals r squared. That's the whole equation. Watch the signs, though: x plus three means the centre has x coordinate minus three.",
  "What if the equation's been multiplied out? You might see x squared plus y squared plus two g x plus two f y plus c equals zero. Complete the square on the x terms and on the y terms. The centre comes out as minus g, minus f. And the radius is the square root of g squared plus f squared minus c. If that comes out negative, it isn't a circle at all.",
  "How do you find a circle's equation from information? You only ever need two things: the centre and the radius. If you're given a diameter A B, the centre is the midpoint of A B. The radius is then the distance from the centre to A, or half the length of A B. Put them into the standard form and you're done.",
  "Now tangents. Here's the key fact: a tangent meets the radius at a right angle. So to find the tangent at a point P, first find the gradient of the radius from the centre to P. The tangent's gradient is minus one over that. Then use y minus y one equals m, times x minus x one, through P. No calculus needed. And the normal at P goes the other way, straight through the centre.",
  "So does a line cut a circle, touch it, or miss it? Substitute the line into the circle's equation. You get a quadratic in x. Two solutions means it cuts the circle, and the piece inside is a chord. One repeated solution means it's a tangent. No real solutions means it misses. So the discriminant decides it, just like with a parabola.",
  "What about two circles? Have a look at these two. The trick is the distance between the centres, d. If d equals the two radii added, the circles just touch on the outside. If d is bigger, they're too far apart to meet. If d equals the difference of the radii, one touches the other from inside. And if d is in between, they cross at two points.",
  "Here's the surprising part. Where two circles cross, you can find the line through both crossing points without solving anything hard. Expand both equations, and subtract one from the other. The x squared and y squared terms cancel, leaving a straight line: that's the common chord. Then solve it with either circle to get the points. For these two, the chord is x equals four, and the points are four, three and four, minus three."
 ],
 "examples": [
  {
   "q": "$A$ is $(-1, 2)$ and $B$ is $(5, 10)$. Find the equation of the circle with diameter $AB$.",
   "steps": [
    "\\text{centre} = \\left(\\frac{-1 + 5}{2}, \\frac{2 + 10}{2}\\right) = (2, 6)",
    "AB = \\sqrt{6^2 + 8^2} = 10 \\Rightarrow r = 5"
   ],
   "a": "(x - 2)^2 + (y - 6)^2 = 25",
   "say": [
    "First, the centre is the midpoint of A B, which is two, six.",
    "Then A B is ten long, so the radius is five."
   ]
  },
  {
   "q": "The circles $x^2 + y^2 = 25$ and $x^2 + y^2 - 12x + 23 = 0$ meet at two points. Find the equation of the common chord and the points of intersection.",
   "steps": [
    "(x^2 + y^2 - 25) - (x^2 + y^2 - 12x + 23) = 0",
    "12x - 48 = 0 \\Rightarrow x = 4",
    "16 + y^2 = 25 \\Rightarrow y = \\pm 3"
   ],
   "a": "x = 4;\\ (4, 3) \\text{ and } (4, -3)",
   "say": [
    "First, write both equations equal to zero and subtract them.",
    "The squared terms cancel, leaving twelve x minus forty eight, so the chord is x equals four.",
    "Put x equals four into the first circle: y squared is nine."
   ]
  },
  {
   "q": "Show that the circles $x^2 + y^2 = 4$ and $(x - 5)^2 + y^2 = 9$ touch, and find the point where they touch.",
   "steps": [
    "\\text{centres } (0, 0),\\ (5, 0);\\ r_1 = 2,\\ r_2 = 3",
    "d = 5 = r_1 + r_2",
    "\\text{the point is } 2 \\text{ along from } (0, 0) \\text{ towards } (5, 0)"
   ],
   "a": "\\text{they touch at } (2, 0)",
   "say": [
    "First, read off the centres and radii.",
    "The centres are five apart, which is exactly two plus three, so they touch on the outside.",
    "The touching point is on the line of centres, two units from the origin."
   ]
  },
  {
   "q": "Determine whether the line $y = x + 1$ is a tangent to, a chord of, or misses the circle $x^2 + y^2 - 4x - 2y - 4 = 0$.",
   "steps": [
    "x^2 + (x + 1)^2 - 4x - 2(x + 1) - 4 = 0",
    "2x^2 - 4x - 5 = 0",
    "b^2 - 4ac = 16 + 40 = 56 > 0"
   ],
   "a": "\\text{two points of intersection: the line is a chord}",
   "say": [
    "First, substitute y equals x plus one into the circle.",
    "Tidy it up into a quadratic.",
    "The discriminant is fifty six, which is positive, so there are two meeting points."
   ]
  }
 ]
});
