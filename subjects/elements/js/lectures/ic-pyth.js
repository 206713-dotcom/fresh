/* Elements lecture: Pythagoras' theorem (Cambridge IGCSE 0580 Core, C6.1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-pyth",
 "viz": [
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
     4,
     3
    ]
   ],
   "s": [
    "4",
    "3",
    "5"
   ],
   "right": 1
  }
 ],
 "iv": {
  "0": [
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
      4,
      3
     ]
    ],
    "s": [
     "a",
     "b",
     "c"
    ],
    "right": 1
   }
  ],
  "1": [
   "tri",
   {
    "p": [
     [
      0,
      0
     ],
     [
      8,
      0
     ],
     [
      8,
      6
     ]
    ],
    "s": [
     "8",
     "6",
     "10"
    ],
    "right": 1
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
      12,
      0
     ],
     [
      12,
      5
     ]
    ],
    "s": [
     "?",
     "5",
     "13"
    ],
    "right": 1
   }
  ],
  "3": [
   "tri",
   {
    "p": [
     [
      0,
      0
     ],
     [
      1.8,
      0
     ],
     [
      1.8,
      5.7
     ]
    ],
    "s": [
     "1.8 m",
     "wall",
     "6 m"
    ],
    "right": 1
   }
  ]
 },
 "hook": "So today, we're going to use the most famous theorem in maths: Pythagoras' theorem. And by the end, you'll be able to find any missing side of a right angled triangle, and spot the right angles hiding in ladders, rectangles and journeys. It's named after Pythagoras, a Greek thinker from about two and a half thousand years ago. But clay tablets show that Babylonian scribes were using the same idea more than a thousand years before he was born.",
 "ideas": [
  "So what does the theorem say? In a right angled triangle, a squared plus b squared equals c squared, where c is the hypotenuse. Have a look at the triangle. The hypotenuse is the longest side, and it's always opposite the right angle. Three, four, five is the classic example: nine plus sixteen is twenty five. It only works for right angled triangles, so check for the little square first.",
  "How do you find the hypotenuse? Square the two shorter sides, add them, then square root. For sides of nine and twelve, that's eighty one plus one hundred and forty four, which is two hundred and twenty five. The square root is fifteen. Have a look at the triangle: the answer is longer than both of the other sides, which is exactly what it should be.",
  "And a shorter side? Square, subtract, then square root. If the hypotenuse is thirteen and one side is five, that's one hundred and sixty nine minus twenty five, which is one hundred and forty four. So the side is twelve. Here's the trap: if you add when you should subtract, your shorter side comes out longer than the hypotenuse, which can't happen. That's your built in check.",
  "So how do you use it in a problem? Find the right angle first, then sketch the triangle. A ladder against a wall makes one with the ground, and the diagonal of a rectangle cuts it into two. The height of an isosceles triangle splits it into two right angled halves. And a journey north then east makes one too. Have a look at the triangle, and label the hypotenuse before you calculate anything."
 ],
 "examples": [
  {
   "q": "A right-angled triangle has shorter sides $9$ cm and $12$ cm. Find the hypotenuse.",
   "steps": [
    "c^2 = 9^2 + 12^2 = 81 + 144 = 225",
    "c = \\sqrt{225} = 15\\ \\text{cm}"
   ],
   "a": "15\\ \\text{cm}",
   "say": [
    "Nine squared plus twelve squared is eighty one plus one hundred and forty four, which is two hundred and twenty five.",
    "The square root of two hundred and twenty five is fifteen centimetres."
   ]
  },
  {
   "q": "The hypotenuse of a right-angled triangle is $13$ cm and one side is $5$ cm. Find the third side.",
   "steps": [
    "a^2 = 13^2 - 5^2 = 169 - 25 = 144",
    "a = \\sqrt{144} = 12\\ \\text{cm}"
   ],
   "a": "12\\ \\text{cm}",
   "say": [
    "We want a shorter side, so subtract: thirteen squared minus five squared is one hundred and forty four.",
    "The square root of one hundred and forty four is twelve centimetres."
   ]
  },
  {
   "q": "A right-angled triangle has shorter sides $5$ cm and $9$ cm. Find the hypotenuse, correct to 3 significant figures.",
   "steps": [
    "c^2 = 5^2 + 9^2 = 106",
    "c = \\sqrt{106} = 10.29\\ldots = 10.3\\ \\text{cm}"
   ],
   "a": "10.3\\ \\text{cm}",
   "say": [
    "Five squared plus nine squared is twenty five plus eighty one, one hundred and six.",
    "The square root is ten point two nine and so on, so ten point three centimetres to three significant figures."
   ]
  },
  {
   "q": "A ladder $6$ m long leans against a vertical wall, with its foot $1.8$ m from the wall. How far up the wall does it reach?",
   "steps": [
    "h^2 = 6^2 - 1.8^2 = 36 - 3.24 = 32.76",
    "h = \\sqrt{32.76} = 5.72\\ \\text{m}"
   ],
   "a": "5.72\\ \\text{m}",
   "say": [
    "The ladder is the hypotenuse, so subtract: thirty six minus three point two four is thirty two point seven six.",
    "The square root gives five point seven two metres."
   ]
  },
  {
   "q": "An isosceles triangle has two sides of $9$ cm and a base of $10$ cm. Find its perpendicular height.",
   "steps": [
    "\\text{The height cuts the base in half: } 5\\ \\text{cm}",
    "h^2 = 9^2 - 5^2 = 81 - 25 = 56",
    "h = \\sqrt{56} = 7.48\\ \\text{cm}"
   ],
   "a": "7.48\\ \\text{cm}",
   "say": [
    "The height cuts the base in half, so each half is five centimetres.",
    "Nine is the hypotenuse, so subtract: eighty one minus twenty five is fifty six.",
    "The square root of fifty six is seven point four eight centimetres."
   ]
  },
  {
   "q": "A walker goes $7$ km due north and then $4$ km due west. How far is the walker from the starting point?",
   "steps": [
    "d^2 = 7^2 + 4^2 = 49 + 16 = 65",
    "d = \\sqrt{65} = 8.06\\ \\text{km}"
   ],
   "a": "8.06\\ \\text{km}",
   "say": [
    "North then west makes a right angle, so add the squares: forty nine plus sixteen is sixty five.",
    "The square root of sixty five is eight point nought six kilometres."
   ]
  }
 ]
});
