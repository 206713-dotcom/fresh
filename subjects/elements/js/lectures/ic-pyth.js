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
 "hook": "Over two thousand years ago, people noticed something remarkable about every right-angled triangle. The squares on its two shorter sides always add up to the square on the longest side. That one fact lets you find a missing side whenever you can spot a right angle, from a ladder against a wall to the diagonal of a football pitch.",
 "ideas": [
  "In a right-angled triangle, the longest side is called the hypotenuse. It is always opposite the right angle. Pythagoras' theorem says that a squared plus b squared equals c squared, where c is the hypotenuse and a and b are the two shorter sides.",
  "To find the hypotenuse, square the two shorter sides, add them, then take the square root. With sides of six and eight, thirty six plus sixty four is one hundred, and the square root of one hundred is ten.",
  "To find one of the shorter sides, square the two sides you know, subtract the smaller from the larger, then take the square root. If the hypotenuse is thirteen and one side is five, one hundred and sixty nine take away twenty five is one hundred and forty four, so the missing side is twelve. Always check that the hypotenuse is still the longest side.",
  "In a word problem, look for the right angle first, and sketch it. A ladder, the wall and the ground make a right-angled triangle. So does the diagonal of a rectangle with two of its sides. An isosceles triangle splits into two right-angled triangles down the middle. And a journey due north and then due east has a right angle where it turns."
 ],
 "examples": [
  {
   "q": "A right-angled triangle has shorter sides $9$ cm and $12$ cm. Find the hypotenuse.",
   "steps": [
    "c^2 = 9^2 + 12^2 = 81 + 144 = 225",
    "c = \\sqrt{225} = 15\\ \\text{cm}"
   ],
   "a": "15\\ \\text{cm}"
  },
  {
   "q": "The hypotenuse of a right-angled triangle is $13$ cm and one side is $5$ cm. Find the third side.",
   "steps": [
    "a^2 = 13^2 - 5^2 = 169 - 25 = 144",
    "a = \\sqrt{144} = 12\\ \\text{cm}"
   ],
   "a": "12\\ \\text{cm}"
  },
  {
   "q": "A right-angled triangle has shorter sides $5$ cm and $9$ cm. Find the hypotenuse, correct to 3 significant figures.",
   "steps": [
    "c^2 = 5^2 + 9^2 = 106",
    "c = \\sqrt{106} = 10.29\\ldots = 10.3\\ \\text{cm}"
   ],
   "a": "10.3\\ \\text{cm}"
  },
  {
   "q": "A ladder $6$ m long leans against a vertical wall, with its foot $1.8$ m from the wall. How far up the wall does it reach?",
   "steps": [
    "h^2 = 6^2 - 1.8^2 = 36 - 3.24 = 32.76",
    "h = \\sqrt{32.76} = 5.72\\ \\text{m}"
   ],
   "a": "5.72\\ \\text{m}"
  },
  {
   "q": "An isosceles triangle has two sides of $9$ cm and a base of $10$ cm. Find its perpendicular height.",
   "steps": [
    "\\text{The height cuts the base in half: } 5\\ \\text{cm}",
    "h^2 = 9^2 - 5^2 = 81 - 25 = 56",
    "h = \\sqrt{56} = 7.48\\ \\text{cm}"
   ],
   "a": "7.48\\ \\text{cm}"
  },
  {
   "q": "A walker goes $7$ km due north and then $4$ km due west. How far is the walker from the starting point?",
   "steps": [
    "d^2 = 7^2 + 4^2 = 49 + 16 = 65",
    "d = \\sqrt{65} = 8.06\\ \\text{km}"
   ],
   "a": "8.06\\ \\text{km}"
  }
 ]
});
