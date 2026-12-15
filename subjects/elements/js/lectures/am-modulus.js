/* Elements lecture: am-modulus (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-modulus",
 "viz": [
  "plot",
  {
   "f": [
    "abs(x^2-4)",
    "x^2-4"
   ],
   "x": [
    -3.5,
    3.5
   ],
   "y": [
    -5,
    8
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "rgba(245,245,247,.45)"
   ]
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "abs(3*cos(x)-1)",
     "3*cos(x)-1"
    ],
    "x": [
     0,
     6.2832
    ],
    "y": [
     -4.5,
     4.5
    ],
    "sx": 1.5708,
    "sy": 1,
    "c": [
     "#2997ff",
     "rgba(245,245,247,.45)"
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "abs(2*x-1)",
     "5"
    ],
    "x": [
     -4,
     5
    ],
    "y": [
     -1,
     9
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "#ffd60a"
    ],
    "pts": [
     [
      3,
      5,
      "3"
     ],
     [
      -2,
      5,
      "−2"
     ]
    ]
   }
  ],
  "8": [
   "plot",
   {
    "f": [
     "abs(x^2-4)",
     "5"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -1,
     10
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "#ffd60a"
    ],
    "pts": [
     [
      -3,
      5,
      "−3"
     ],
     [
      3,
      5,
      "3"
     ]
    ]
   }
  ],
  "9": [
   "plot",
   {
    "f": [
     "(x+1)*(x-1)*(x-3)"
    ],
    "x": [
     -2,
     4
    ],
    "y": [
     -8,
     8
    ],
    "sx": 1,
    "sy": 2,
    "pts": [
     [
      -1,
      0,
      "−1"
     ],
     [
      1,
      0,
      "1"
     ],
     [
      3,
      0,
      "3"
     ],
     [
      0,
      3,
      "(0, 3)"
     ]
    ]
   }
  ],
  "10": [
   "plot",
   {
    "f": [
     "abs((x+1)*(x-1)*(x-3))",
     "(x+1)*(x-1)*(x-3)"
    ],
    "x": [
     -2,
     4
    ],
    "y": [
     -8,
     8
    ],
    "sx": 1,
    "sy": 2,
    "c": [
     "#2997ff",
     "rgba(245,245,247,.45)"
    ],
    "pts": [
     [
      -1,
      0,
      "−1"
     ],
     [
      1,
      0,
      "1"
     ],
     [
      3,
      0,
      "3"
     ]
    ]
   }
  ],
  "11": [
   "plot",
   {
    "f": [
     "(x+1)*(x-1)*(x-3)",
     "0"
    ],
    "x": [
     -2,
     4
    ],
    "y": [
     -8,
     8
    ],
    "sx": 1,
    "sy": 2,
    "c": [
     "#2997ff",
     "#ffd60a"
    ],
    "pts": [
     [
      -1,
      0,
      "−1"
     ],
     [
      1,
      0,
      "1"
     ],
     [
      3,
      0,
      "3"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to work with a function that throws away minus signs. And by the end, you'll be able to sketch modulus graphs, solve modulus equations and inequalities, and read cubic inequalities straight off a graph. Think about distance. If you walk three metres left or three metres right, you've still walked three metres. That's exactly what the modulus measures. The two straight bars we use for it were brought in by Karl Weierstrass in 1841. Have a look at this graph: everything that dipped below the axis has been folded back up.",
 "ideas": [
  "So what does the modulus actually do? Well, it gives the distance of a number from zero. Distance is never negative. So if x is positive or zero, the modulus of x is just x. If x is negative, it's minus x, which flips it to positive. So the modulus of minus seven is seven.",
  "How do we draw y equals the modulus of f of x? Start with the ordinary graph of f. Any part that's already above the axis stays exactly where it is. Any part below the axis gets reflected up, like folding the paper along the x axis. Have a look at x squared minus four. The dip between minus two and two has flipped up into a hump.",
  "Does that only work for straight lines and parabolas? No, it works for anything, including trig graphs. Take three cos x minus one. That wave goes from minus four up to two. Fold the bottom parts up, and now the graph runs from zero up to four. Notice the sharp corners where it touches the axis. They're the giveaway on a modulus sketch.",
  "Now let's solve an equation. The modulus of two x minus one equals five means two x minus one is five away from zero. So it's either five or minus five. That gives x equals three or x equals minus two. And when there's a modulus on both sides, there's a neat trick. Square both sides, because squaring gets rid of the bars, then solve the quadratic.",
  "But here's the surprising part. What if the right-hand side has an x in it? Take the modulus of x minus three equals two x. Split it as before: x minus three equals two x, or x minus three equals minus two x. That gives x equals minus three or x equals one. But a modulus can't equal a negative number, and two times minus three is negative. So minus three gets rejected, and only x equals one survives.",
  "What about a quadratic inside the bars? It's the same idea, you just get two quadratics. The modulus of x squared minus five equals four means x squared minus five is four, or minus four. The first gives x squared equals nine, so plus or minus three. The second gives x squared equals one, so plus or minus one. That's four answers, and a sketch shows why: the line cuts the folded curve four times.",
  "Now inequalities. The modulus of x minus three less than two means x is within two of three. So x sits between one and five. Greater than two means further than two away, so x is less than one, or x is greater than five. And if there's a number in front, like three times the modulus, divide by it first. That feels pretty reasonable: it's just tidying up before you start.",
  "What if there's a modulus on both sides of an inequality? Both sides are never negative, so you're allowed to square them. Take the modulus of x minus one, less than or equal to the modulus of x plus three. Squaring gives x minus one all squared, less than or equal to x plus three all squared. The x squared terms cancel, leaving minus eight x less than or equal to eight. Divide by minus eight, flip the sign, and x is greater than or equal to minus one.",
  "Sometimes squaring won't work, because one side could be negative. Then the safest method is a sketch. Find where the two graphs meet, draw them both, and read off where one is above the other. Have a look at the modulus of x squared minus four, and the line y equals five. They meet at minus three and three. The curve is above the line outside those, so x is less than minus three, or greater than three.",
  "Now cubics. If the cubic comes as three brackets, the roots are right there. x plus one, x minus one, x minus three crosses the axis at minus one, one and three. With a positive x cubed, it starts bottom left and ends top right. Find the y intercept too, by putting x equal to zero: here it's three. And if a bracket is squared, the curve just touches the axis there instead of crossing.",
  "And the modulus of a cubic? You already know how. Sketch the cubic first, with every intercept labelled. Then fold the parts below the axis upwards. Have a look: the dip between one and three is now a hump, and the far left tail has flipped up too. The examiners check that your intercepts are labelled, so don't skip them.",
  "Last one. How do you solve a cubic inequality from a graph? Draw the horizontal line y equals d, then look where the curve is above or below it. For greater than zero, d is just zero, so it's the x axis. Our cubic is above the axis between minus one and one, and again after three. So the answer is minus one less than x less than one, or x greater than three."
 ],
 "examples": [
  {
   "q": "Solve $|x - 3| = 2x$.",
   "steps": [
    "x - 3 = 2x \\Rightarrow x = -3",
    "x - 3 = -2x \\Rightarrow x = 1",
    "x = -3:\\ 2x = -6 < 0, \\text{ reject}",
    "x = 1:\\ |1 - 3| = 2 = 2(1)\\ \\checkmark"
   ],
   "a": "x = 1",
   "say": [
    "First, take the inside equal to two x. That gives x equals minus three.",
    "Then take the inside equal to minus two x. That gives x equals one.",
    "Check minus three: the right-hand side would be minus six, and a modulus can't be negative, so reject it.",
    "Check one: both sides are two, so it works."
   ]
  },
  {
   "q": "Solve $|x^2 - 5| = 4$.",
   "steps": [
    "x^2 - 5 = 4 \\Rightarrow x^2 = 9",
    "x^2 - 5 = -4 \\Rightarrow x^2 = 1"
   ],
   "a": "x = -3,\\ -1,\\ 1,\\ 3",
   "say": [
    "First, the inside equals four, so x squared is nine.",
    "Then the inside equals minus four, so x squared is one."
   ]
  },
  {
   "q": "Solve the inequality $|x - 1| \\le |x + 3|$.",
   "steps": [
    "(x - 1)^2 \\le (x + 3)^2",
    "x^2 - 2x + 1 \\le x^2 + 6x + 9",
    "-8x \\le 8"
   ],
   "a": "x \\ge -1",
   "say": [
    "First, both sides are never negative, so square them.",
    "Multiply out both brackets.",
    "The x squared terms cancel, leaving minus eight x less than or equal to eight. Dividing by minus eight flips the sign."
   ]
  },
  {
   "q": "Solve $(x + 1)(x - 1)(x - 3) < 0$.",
   "steps": [
    "\\text{roots } x = -1,\\ 1,\\ 3",
    "\\text{positive } x^3 \\text{ term: up from bottom left}",
    "\\text{below the axis for } x < -1 \\text{ and } 1 < x < 3"
   ],
   "a": "x < -1 \\text{ or } 1 < x < 3",
   "say": [
    "First, the curve crosses the axis at minus one, one and three.",
    "With a positive x cubed, it comes up from the bottom left.",
    "So it's below the axis before minus one, and again between one and three."
   ]
  },
  {
   "q": "Find the range of values of $y$ for $y = |3\\cos x - 1|$.",
   "steps": [
    "-1 \\le \\cos x \\le 1",
    "-4 \\le 3\\cos x - 1 \\le 2",
    "\\text{reflect the negative part: } 0 \\le y \\le 4"
   ],
   "a": "0 \\le y \\le 4",
   "say": [
    "First, cos x runs from minus one to one.",
    "So three cos x minus one runs from minus four to two.",
    "The modulus folds minus four up to four, and the lowest it can be is zero."
   ]
  }
 ]
});
