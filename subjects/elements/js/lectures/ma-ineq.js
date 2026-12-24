/* Elements lecture: Equations and inequalities (Pearson Edexcel 9MA0, Pure Year 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-ineq",
 "viz": [
  "plot",
  {
   "f": [
    "x^2-x-6"
   ],
   "x": [
    -4,
    5
   ],
   "y": [
    -8,
    8
   ],
   "sx": 1,
   "sy": 2,
   "vl": [
    -2,
    3
   ],
   "pts": [
    [
     -2,
     0,
     "−2"
    ],
    [
     3,
     0,
     "3"
    ]
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "x^2-2x-3",
     "x+1"
    ],
    "x": [
     -3,
     6
    ],
    "y": [
     -5,
     9
    ],
    "sx": 1,
    "sy": 2,
    "pts": [
     [
      -1,
      0,
      "(−1, 0)"
     ],
     [
      4,
      5,
      "(4, 5)"
     ]
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "x^2",
     "2x-1",
     "2x-3"
    ],
    "x": [
     -2,
     3
    ],
    "y": [
     -3,
     6
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      1,
      1,
      "tangent"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to solve two equations at once, and then swap the equals sign for a less than or a greater than. And by the end, you'll be able to say exactly where one graph sits below another, and shade it. Have a look at this parabola. It's y equals x squared minus x minus six, and it dips below the axis between minus two and three. That one picture answers a whole inequality. So let's learn to read it.",
 "ideas": [
  "So how do you solve two straight-line equations together? Well, there are two ways. You can eliminate: scale the equations so one unknown has the same coefficient, then add or subtract to knock it out. Or you can substitute: make one letter the subject and put it into the other equation. Either way, you get one point, which is where the two lines cross.",
  "Now one equation is a line and the other is a curve. Here you always substitute: rearrange the linear one, and put it into the quadratic. You get a quadratic in one letter, so you can get two answers. Have a look at the board: the line meets the parabola twice, at minus one, nought and at four, five. Each x needs its own y, so always pair them up.",
  "So what if the line misses the curve completely? After you substitute, the quadratic has no real roots, so its discriminant is negative. If the discriminant is zero, there's exactly one point where they meet, and the line just touches the curve. That's a tangent, and it's the line on the board kissing the parabola at one, one.",
  "Linear inequalities work just like equations, with one twist. If you multiply or divide both sides by a negative number, the inequality turns round. Why? Well, three is bigger than two, but minus three is smaller than minus two. So three minus two x greater than eleven gives minus two x greater than eight, and then x is less than minus four.",
  "For a quadratic inequality, don't try to do it in your head. Find the critical values by solving the equals version. Then sketch the curve. For greater than zero, you want where the curve is above the axis, which is the two outside bits. For less than zero, you want the bit in between. That's why x squared minus x minus six greater than zero gives x less than minus two, or x greater than three.",
  "Here's a neat way to see it. If you want p x squared plus q x plus r to be less than a x plus b, you're asking: where is the curve below the line? Find where they cross, then look at the sketch. The answer is the x-values between or outside those crossings, whatever the picture shows. It's the same skill, just with a line instead of the axis.",
  "So what if x is on the bottom of a fraction? Here's the surprising part: you can't just multiply by x, because x might be negative, and that would flip the sign. Instead, multiply both sides by x squared, which is always positive. Six over x less than two becomes six x less than two x squared. Now it's an ordinary quadratic inequality, and you just remember x can't be zero.",
  "How do you write the answer properly? Two separate pieces are joined with or. In set notation that's a union: the set of x with x less than minus two, union the set of x with x greater than three. A single piece in the middle, like x between one and four, is the intersection: x greater than one and x less than four.",
  "Finally, regions on a graph. Draw each boundary line or curve, then shade the side that fits. A strict inequality, less than or greater than, gets a dotted boundary, because points on it don't count. Less than or equal to gets a solid one. Test a point like the origin if you're not sure which side to shade."
 ],
 "examples": [
  {
   "q": "Find the points where $y = x + 1$ meets $y = x^2 - 2x - 3$.",
   "steps": [
    "x^2 - 2x - 3 = x + 1",
    "x^2 - 3x - 4 = 0 \\Rightarrow (x - 4)(x + 1) = 0",
    "x = 4,\\ y = 5 \\quad \\text{or} \\quad x = -1,\\ y = 0"
   ],
   "a": "(4, 5),\\ (-1, 0)",
   "say": [
    "Both are equal to y, so set them equal: x squared minus two x minus three equals x plus one.",
    "Bring everything to one side and factorise: x minus four, times x plus one, equals zero.",
    "So x is four, giving y equals five, or x is minus one, giving y equals zero."
   ]
  },
  {
   "q": "Solve $x^2 - x - 6 > 0$.",
   "steps": [
    "(x - 3)(x + 2) = 0 \\Rightarrow x = 3 \\text{ or } x = -2",
    "\\text{The parabola is above the axis outside the roots}",
    "x < -2 \\text{ or } x > 3"
   ],
   "a": "x < -2 \\text{ or } x > 3",
   "say": [
    "First find the critical values: x is three or minus two.",
    "This is a U-shaped curve, so it's above the axis outside the roots.",
    "So x is less than minus two, or x is greater than three."
   ]
  },
  {
   "q": "Find $k$ so that $y = 2x + k$ is a tangent to $y = x^2$.",
   "steps": [
    "x^2 = 2x + k \\Rightarrow x^2 - 2x - k = 0",
    "\\text{Tangent: } b^2 - 4ac = 0 \\Rightarrow 4 + 4k = 0",
    "k = -1"
   ],
   "a": "k = -1",
   "say": [
    "Set them equal and rearrange: x squared minus two x minus k equals zero.",
    "A tangent touches once, so the discriminant is zero: four plus four k equals zero.",
    "So k equals minus one."
   ]
  },
  {
   "q": "Solve the simultaneous equations $3x + 2y = 8$ and $2x - 3y = 1$.",
   "steps": [
    "\\times 3: \\ 9x + 6y = 24; \\quad \\times 2: \\ 4x - 6y = 2",
    "\\text{Add: } 13x = 26 \\Rightarrow x = 2",
    "3(2) + 2y = 8 \\Rightarrow y = 1"
   ],
   "a": "x = 2,\\ y = 1",
   "say": [
    "Make the y coefficients match: multiply the first by three and the second by two.",
    "Now the y terms are plus six y and minus six y, so add, and thirteen x equals twenty-six, so x is two.",
    "Put x equals two back in the first equation, and y is one."
   ]
  },
  {
   "q": "Solve $x + y = 5$ and $x^2 + y^2 = 13$.",
   "steps": [
    "y = 5 - x \\Rightarrow x^2 + (5 - x)^2 = 13",
    "2x^2 - 10x + 12 = 0 \\Rightarrow x^2 - 5x + 6 = 0",
    "(x - 2)(x - 3) = 0 \\Rightarrow x = 2,\\ y = 3 \\ \\text{or} \\ x = 3,\\ y = 2"
   ],
   "a": "(2, 3),\\ (3, 2)",
   "say": [
    "Make y the subject of the linear one, and substitute it into the quadratic.",
    "Expand and tidy up, then divide by two: x squared minus five x plus six equals zero.",
    "So x is two or three, and each x gives its own y: the points are two, three and three, two."
   ]
  },
  {
   "q": "Find the values of $x$ for which the curve $y = x^2 - 3x$ is below the line $y = x + 5$.",
   "steps": [
    "x^2 - 3x < x + 5 \\Rightarrow x^2 - 4x - 5 < 0",
    "(x - 5)(x + 1) < 0: \\text{ critical values } -1,\\ 5",
    "\\text{Below the line between the crossings: } -1 < x < 5"
   ],
   "a": "-1 < x < 5",
   "say": [
    "Below the line means less than, so write the inequality and bring everything to one side.",
    "Factorise to get the critical values, minus one and five.",
    "The curve dips below the line between its two crossings, so x is between minus one and five."
   ]
  },
  {
   "q": "Solve $\\dfrac{6}{x} < 2$.",
   "steps": [
    "\\times x^2 \\ (x^2 > 0): \\ 6x < 2x^2",
    "2x^2 - 6x > 0 \\Rightarrow 2x(x - 3) > 0",
    "x < 0 \\ \\text{or} \\ x > 3"
   ],
   "a": "\\{x : x < 0\\} \\cup \\{x : x > 3\\}",
   "say": [
    "Multiply both sides by x squared, which is positive, so the sign stays the same.",
    "Bring it to one side and factorise: two x, times x minus three, is greater than zero.",
    "The critical values are nought and three, and greater than zero means the outside bits: x less than nought, or x greater than three."
   ]
  }
 ]
});
