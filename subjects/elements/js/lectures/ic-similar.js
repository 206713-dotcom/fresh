/* Elements lecture: Similarity (Cambridge IGCSE 0580 Core, C4.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-similar",
 "viz": [
  "tri",
  {
   "p": [
    [
     0,
     0
    ],
    [
     3,
     0
    ],
    [
     1,
     2
    ]
   ],
   "s": [
    "3",
    "",
    ""
   ],
   "copy": 2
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
      3,
      0
     ],
     [
      1,
      2
     ]
    ],
    "ang": [
     [
      0,
      "a"
     ],
     [
      1,
      "b"
     ]
    ],
    "copy": 1.5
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
      6,
      0
     ],
     [
      2,
      3
     ]
    ],
    "s": [
     "6",
     "",
     ""
    ],
    "copy": 2.5
   }
  ],
  "2": [
   "table",
   {
    "h": [
     "Small",
     "Large"
    ],
    "r": [
     [
      "6 cm",
      "15 cm"
     ],
     [
      "4 cm",
      "4 × 2.5 = 10 cm"
     ],
     [
      "20 ÷ 2.5 = 8 cm",
      "20 cm"
     ]
    ],
    "hl": [
     [
      1,
      1
     ],
     [
      2,
      0
     ]
    ]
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
      5,
      0
     ],
     [
      2,
      4
     ]
    ],
    "l": [
     "B",
     "C",
     "A"
    ],
    "copy": 0.6
   }
  ]
 },
 "hook": "So today, we're going to work with similar shapes: shapes that are exact enlargements of each other. And by the end, you'll be able to find a scale factor and use it to work out any missing length. There's a famous story that the Greek thinker Thales found the height of a pyramid from its shadow. He waited until his own shadow was as long as he was tall, then measured the pyramid's shadow. Same sun, same angles, so the triangles are similar.",
 "ideas": [
  "So what makes two shapes similar? Their angles are all equal, and every length is multiplied by the same scale factor. One is just an enlargement of the other. Have a look at the two triangles: same shape, different size. And congruent shapes? They're the same shape and the same size, so their scale factor is one.",
  "How do you find the scale factor? Divide a new length by the matching original length. If a side of six centimetres becomes fifteen centimetres, the scale factor is fifteen divided by six, which is two point five. Here's the trap: it's never found by subtracting. Going from six to fifteen is times two point five, not plus nine. Have a look at the triangles: every side is multiplied, not added to.",
  "So how do you find a missing length? Going from the small shape to the large one, multiply by the scale factor. Going from large to small, divide by it. Have a look at the table: put matching sides in the same row, so you can see which way you're going. And a quick check helps. The bigger shape must have the bigger lengths.",
  "Which sides match? Corresponding sides are opposite equal angles, so the shortest goes with the shortest and the longest with the longest. When D E is parallel to B C, triangle A D E is similar to triangle A B C, because the parallel lines make equal angles. Have a look at the two triangles. Here's the surprising part: the side that matches A D is the whole of A B, not just D B. So add the pieces together first."
 ],
 "examples": [
  {
   "q": "A side of 4 cm on one shape matches a side of 10 cm on a similar shape. Find the scale factor.",
   "steps": [
    "10 \\div 4 = 2.5"
   ],
   "a": "2.5",
   "say": [
    "Divide the new length by the original: ten divided by four is two point five."
   ]
  },
  {
   "q": "Rectangle $A$ is 3 cm by 5 cm. Rectangle $B$ is similar and its shorter side is 7.5 cm. Find its longer side.",
   "steps": [
    "k = 7.5 \\div 3 = 2.5",
    "5 \\times 2.5 = 12.5 \\text{ cm}"
   ],
   "a": "12.5 \\text{ cm}",
   "say": [
    "The shorter sides match: seven point five divided by three gives a scale factor of two point five.",
    "So the longer side is five times two point five, which is twelve point five centimetres."
   ]
  },
  {
   "q": "Triangles $ABC$ and $PQR$ are similar. $AB = 6$ cm, $PQ = 9$ cm and $QR = 12$ cm. Find $BC$.",
   "steps": [
    "k = 9 \\div 6 = 1.5",
    "BC = 12 \\div 1.5 = 8 \\text{ cm}"
   ],
   "a": "8 \\text{ cm}",
   "say": [
    "A B matches P Q, so the scale factor is nine divided by six, which is one point five.",
    "B C is on the smaller triangle, so divide: twelve divided by one point five is eight centimetres."
   ]
  },
  {
   "q": "In triangle $ABC$, $DE$ is parallel to $BC$, with $D$ on $AB$ and $E$ on $AC$. $AD = 3$ cm, $DB = 6$ cm and $DE = 4$ cm. Find $BC$.",
   "steps": [
    "AB = 3 + 6 = 9 \\text{ cm}",
    "k = \\dfrac{AB}{AD} = \\dfrac{9}{3} = 3",
    "BC = 4 \\times 3 = 12 \\text{ cm}"
   ],
   "a": "12 \\text{ cm}",
   "say": [
    "The whole side A B is three plus six, nine centimetres.",
    "The scale factor is A B over A D, nine over three, which is three.",
    "So B C is four times three, twelve centimetres."
   ]
  },
  {
   "q": "A model car is similar to the real car. The model is 12 cm long and the real car is 4.2 m long. The real car is 1.4 m high. How high is the model?",
   "steps": [
    "4.2 \\text{ m} = 420 \\text{ cm}",
    "k = 420 \\div 12 = 35",
    "140 \\div 35 = 4 \\text{ cm}"
   ],
   "a": "4 \\text{ cm}",
   "say": [
    "Get the units the same: four point two metres is four hundred and twenty centimetres.",
    "The scale factor is four hundred and twenty divided by twelve, which is thirty five.",
    "The real height is one hundred and forty centimetres, so the model is one hundred and forty divided by thirty five: four centimetres."
   ]
  }
 ]
});
