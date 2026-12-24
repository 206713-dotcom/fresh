/* Elements lecture: am-quad (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-quad",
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
    10
   ],
   "sx": 1,
   "sy": 2,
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
  "0": [
   "plot",
   {
    "f": [
     "2*(x-3)^2-13"
    ],
    "x": [
     -1,
     7
    ],
    "y": [
     -14,
     10
    ],
    "sx": 1,
    "sy": 2,
    "pts": [
     [
      3,
      -13,
      "(3, −13)"
     ]
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "x^2-4*x+1"
    ],
    "x": [
     -0.5,
     5.5
    ],
    "y": [
     -4,
     8
    ],
    "sx": 1,
    "sy": 2,
    "pts": [
     [
      2,
      -3,
      "(2, −3)"
     ],
     [
      5,
      6,
      "(5, 6)"
     ],
     [
      0,
      1,
      ""
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to take the most famous curve in school maths, the parabola, and find out everything about it. And by the end, you'll be able to find its highest or lowest point, sketch it, solve it, and say exactly where it sits above or below the axis. People have been solving quadratics for a very long time. Clay tablets from ancient Babylon, nearly four thousand years old, already show the method we now call completing the square. Have a look at this curve. Every quadratic graph is this same shape, just stretched, flipped or moved.",
 "ideas": [
  "So how do we find the lowest point of a quadratic without drawing it? Well, we complete the square. Take two x squared minus twelve x plus five. Take out the two, halve the x coefficient, and tidy up. You get two, times x minus three all squared, minus thirteen. A square is never negative, so the smallest it can be is zero, when x is three. That makes the minimum point three, minus thirteen.",
  "Once it's in that form, the vertex just drops out. In a times x plus p all squared plus q, the vertex is minus p, q. Watch the sign on p, it flips. And which way up is it? If a is positive, the curve is a smile with a minimum. If a is negative, it's a frown with a maximum.",
  "Is there another way to find the vertex? Yes, and you'll use it a lot later. At the turning point, the gradient is zero. So differentiate: d y by d x is two a x plus b. Set that to zero and you get x equals minus b over two a. For our example, four x minus twelve is zero, so x is three again. Same answer, two different routes.",
  "Now let's sketch it properly. You need three things on your sketch. Mark the vertex. Mark where it cuts the y axis, which is just c. And mark the roots, if it has any. Then draw one smooth curve that's symmetrical about the vertical line through the vertex. No sharp point at the bottom, please.",
  "Here's where students lose marks. What's the range if the domain is cut short? Have a look at x squared minus four x plus one, for x between zero and five. The vertex is at two, giving minus three. That's the lowest value. But the highest value isn't at the vertex, it's at an end. f of five is six, which beats f of zero, which is one. So the range is minus three up to six.",
  "How do you actually solve a quadratic equation? You've got three tools. Factorising is quickest when it works. Completing the square always works, and so does the formula, minus b plus or minus the square root of b squared minus four a c, all over two a. Take x squared minus four x plus one equals zero. That's x minus two, all squared, equals three, so x is two plus or minus root three.",
  "Now here's the surprising part. Some equations don't look like quadratics at all, but they are. Take x to the four thirds, plus x to the two thirds, minus twelve. Notice that x to the four thirds is just x to the two thirds, squared. So call x to the two thirds u. You get u squared plus u minus twelve equals zero, so u is three or minus four. Then go back to x. x to the two thirds equals three gives x equals plus or minus three root three, and minus four gives nothing real.",
  "So how do we solve a quadratic inequality? Never by guessing. Find the roots first. For x squared minus x minus six, they're minus two and three. Sketch the curve through them. Greater than zero means above the axis, and that happens on the outside: x less than minus two, or x greater than three. Two separate pieces, so write them with the word or.",
  "And the inside? Less than or equal to zero means on or below the axis. That's the dip between the roots. So the answer is one interval: minus two is less than or equal to x, which is less than or equal to three. That feels pretty reasonable once you've got the sketch in front of you."
 ],
 "examples": [
  {
   "q": "$f(x) = x^2 - 4x + 1$ for $0 \\le x \\le 5$. Find the range of $f$.",
   "steps": [
    "f(x) = (x - 2)^2 - 3",
    "\\text{vertex } (2, -3) \\text{ is inside the domain}",
    "f(0) = 1,\\ f(5) = 6"
   ],
   "a": "-3 \\le f(x) \\le 6",
   "say": [
    "First, complete the square: x minus two all squared, minus three.",
    "The vertex, two, minus three, is inside the domain, so minus three is the least value.",
    "Then check both ends: f of zero is one and f of five is six, so six is the greatest."
   ]
  },
  {
   "q": "Solve $x^{\\frac43} + x^{\\frac23} - 12 = 0$.",
   "steps": [
    "u = x^{\\frac23}: \\ u^2 + u - 12 = 0",
    "(u + 4)(u - 3) = 0",
    "x^{\\frac23} = 3 \\Rightarrow x^2 = 27",
    "x^{\\frac23} = -4 \\text{ has no real solution}"
   ],
   "a": "x = \\pm 3\\sqrt3",
   "say": [
    "First, let u be x to the two thirds, so the equation becomes u squared plus u minus twelve equals zero.",
    "Factorise: u is three or minus four.",
    "x to the two thirds equals three means x squared is twenty seven.",
    "And x to the two thirds can't be negative, so minus four gives nothing."
   ]
  },
  {
   "q": "Solve $x^2 - 4x + 1 = 0$ by completing the square, giving your answers in surd form.",
   "steps": [
    "(x - 2)^2 - 4 + 1 = 0",
    "(x - 2)^2 = 3",
    "x - 2 = \\pm\\sqrt3"
   ],
   "a": "x = 2 \\pm \\sqrt3",
   "say": [
    "First, halve the minus four to get x minus two, all squared, then take away the four you added.",
    "That leaves x minus two, all squared, equals three.",
    "Square root both sides, and remember the plus or minus."
   ]
  }
 ]
});
