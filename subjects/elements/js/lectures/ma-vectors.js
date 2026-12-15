/* Elements lecture: Vectors (Pearson Edexcel 9MA0, Pure Year 1 · Ch 11). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-vectors",
 "viz": [
  "vec",
  {
   "v": [
    [
     3,
     4,
     "a"
    ]
   ],
   "r": 5
  }
 ],
 "iv": {
  "5": [
   "vec",
   {
    "v": [
     [
      2,
      1,
      "a"
     ],
     [
      3,
      -1,
      "b"
     ]
    ],
    "sum": true,
    "rl": "a + b"
   }
  ],
  "7": [
   "vec",
   {
    "v": [
     [
      4,
      3,
      "v"
     ]
    ],
    "r": 5
   }
  ]
 },
 "hook": "So today, we're going to work with quantities that have a direction as well as a size: vectors. And by the end, you'll be able to find where a boat is after five seconds, or which force keeps an object perfectly still. Have a look at this arrow. It goes three across and four up, so it's three i plus four j, and Pythagoras tells you it's five long. Size and direction, both in one object. So let's learn to handle it.",
 "ideas": [
  "So how long is a vector? Well, a i plus b j is a units across and b units up, so by Pythagoras its magnitude is the square root of a squared plus b squared. And its direction? Use tan theta equals b over a, but always sketch it first. Here's why: minus three i minus four j has the same tan as three i plus four j, but it points the opposite way.",
  "Now going the other way. If you know a vector is ten long at thirty degrees above i, how do you get its components? Well, the across part is ten cos thirty and the up part is ten sine thirty. That's just right-angled trig. And column form is the same thing written vertically: a on top, b underneath, means a i plus b j.",
  "A unit vector is a vector of length one. So how do you make one in a given direction? Divide the vector by its own magnitude. Three i plus four j has length five, so the unit vector is a fifth of three i plus four j: nought point six i plus nought point eight j. You'll use this whenever you need a direction without a size.",
  "How do you add vectors in a picture? Follow the first one, then start the second from where it ends. The resultant goes straight from the start to the finish: that's the triangle law. The parallelogram law is the same idea, with both arrows starting at the same point. And multiplying by a number k stretches the vector by k; if k is negative, it flips round as well.",
  "Position vectors tell you where points are, measured from the origin. So how do you get from A to B? Go back from A to the origin, then out to B. That's minus a plus b, so A B is b minus a. End minus start, every time. And the distance from A to B is just the magnitude of that vector.",
  "How can you tell if two vectors are parallel? One is a multiple of the other. And here's the key move in geometry questions. If you've written something two ways, both in terms of a and b, and a and b aren't parallel, then the a parts must match and the b parts must match. Have a look at the board: there's only one way to make a given vector from a and b.",
  "Here's a classic. A, B and C are three corners of a parallelogram A B C D. Where's D? Well, opposite sides are equal and parallel, so A D equals B C. That means d minus a equals c minus b, so d is a plus c minus b. No drawing needed, though a sketch helps you get the order of the letters right.",
  "Velocity is a vector, because it has a direction. Speed is just its size, so speed is the magnitude of the velocity. Have a look at the arrow on the board: velocity four i plus three j means a speed of five. And at constant velocity, the position after t seconds is the starting position plus t times the velocity.",
  "Forces are vectors too. When several forces act on an object, the resultant is what you get by adding them all up. And if the object stays still, it's in equilibrium, so the resultant is the zero vector. That gives you two equations, one for the i parts and one for the j parts, so you can find two unknowns."
 ],
 "examples": [
  {
   "q": "Find the magnitude of $\\mathbf a = 5\\mathbf i - 12\\mathbf j$ and the angle it makes with $\\mathbf i$.",
   "steps": [
    "|\\mathbf a| = \\sqrt{25 + 144} = 13",
    "\\tan\\theta = \\dfrac{12}{5} \\Rightarrow \\theta = 67.4^\\circ",
    "\\text{Below } \\mathbf i \\text{, because the } \\mathbf j \\text{ part is negative}"
   ],
   "a": "13,\\ 67.4^\\circ \\text{ below } \\mathbf i",
   "say": [
    "The magnitude is the square root of twenty-five plus one hundred and forty-four, which is thirteen.",
    "For the angle, tan theta is twelve over five, so theta is sixty-seven point four degrees.",
    "The j part is negative, so the vector points below i."
   ]
  },
  {
   "q": "Find a unit vector in the direction of $3\\mathbf i + 4\\mathbf j$.",
   "steps": [
    "|3\\mathbf i + 4\\mathbf j| = 5",
    "\\hat{\\mathbf a} = \\tfrac15(3\\mathbf i + 4\\mathbf j) = 0.6\\mathbf i + 0.8\\mathbf j"
   ],
   "a": "0.6\\mathbf i + 0.8\\mathbf j",
   "say": [
    "First its magnitude: root of nine plus sixteen, which is five.",
    "Divide the vector by five: nought point six i plus nought point eight j."
   ]
  },
  {
   "q": "A boat starts at the origin with constant velocity $(6\\mathbf i + 8\\mathbf j)$ m s$^{-1}$. Find its speed and its position after $5$ s.",
   "steps": [
    "\\text{speed} = \\sqrt{6^2 + 8^2} = 10 \\text{ m s}^{-1}",
    "\\mathbf r = 5(6\\mathbf i + 8\\mathbf j) = 30\\mathbf i + 40\\mathbf j"
   ],
   "a": "10 \\text{ m s}^{-1},\\ 30\\mathbf i + 40\\mathbf j",
   "say": [
    "Speed is the magnitude of the velocity: root of thirty-six plus sixty-four, which is ten metres per second.",
    "Position is time times velocity: five lots of six i plus eight j is thirty i plus forty j."
   ]
  },
  {
   "q": "A vector has magnitude $10$ and makes an angle of $30^\\circ$ above $\\mathbf i$. Write it in $\\mathbf i, \\mathbf j$ form.",
   "steps": [
    "10\\cos 30^\\circ = 10 \\times \\tfrac{\\sqrt3}{2} = 5\\sqrt3",
    "10\\sin 30^\\circ = 10 \\times \\tfrac12 = 5",
    "5\\sqrt3\\,\\mathbf i + 5\\mathbf j"
   ],
   "a": "5\\sqrt3\\,\\mathbf i + 5\\mathbf j",
   "say": [
    "The across part is ten cos thirty, which is five root three.",
    "The up part is ten sine thirty, which is five.",
    "So the vector is five root three i plus five j."
   ]
  },
  {
   "q": "$ABCD$ is a parallelogram. $A$, $B$ and $C$ are the points $(1, 2)$, $(4, 3)$ and $(6, 7)$. Find the position vector of $D$.",
   "steps": [
    "\\overrightarrow{AD} = \\overrightarrow{BC} \\Rightarrow \\mathbf d - \\mathbf a = \\mathbf c - \\mathbf b",
    "\\mathbf d = \\mathbf a + \\mathbf c - \\mathbf b = (1 + 6 - 4)\\mathbf i + (2 + 7 - 3)\\mathbf j",
    "\\mathbf d = 3\\mathbf i + 6\\mathbf j"
   ],
   "a": "3\\mathbf i + 6\\mathbf j",
   "say": [
    "In a parallelogram, A D is the same vector as B C, so d minus a equals c minus b.",
    "So d is a plus c minus b: work out the i parts and the j parts separately.",
    "That gives three i plus six j, so D is the point three, six."
   ]
  },
  {
   "q": "Forces $\\mathbf F_1 = (2\\mathbf i + 3\\mathbf j)$ N and $\\mathbf F_2 = (4\\mathbf i - 7\\mathbf j)$ N act on a particle. Find the magnitude of the resultant, and the third force needed for equilibrium.",
   "steps": [
    "\\mathbf R = \\mathbf F_1 + \\mathbf F_2 = 6\\mathbf i - 4\\mathbf j",
    "|\\mathbf R| = \\sqrt{36 + 16} = \\sqrt{52} = 7.21 \\text{ N}",
    "\\mathbf F_3 = -\\mathbf R = -6\\mathbf i + 4\\mathbf j"
   ],
   "a": "7.21\\text{ N};\\ (-6\\mathbf i + 4\\mathbf j)\\text{ N}",
   "say": [
    "Add the forces, i parts with i parts and j parts with j parts: six i minus four j.",
    "Its magnitude is root fifty-two, which is seven point two one newtons.",
    "For equilibrium the total must be zero, so the third force is exactly the opposite: minus six i plus four j."
   ]
  }
 ]
});
