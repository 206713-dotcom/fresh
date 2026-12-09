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
 "hook": "Two shapes are similar when one is an enlargement of the other: the same shape, but a different size. Photos, maps and models all work this way. This lesson finds the scale factor and uses it to work out missing lengths.",
 "ideas": [
  "In similar shapes all the matching angles are equal, and every length is multiplied by the same number, called the scale factor. If the scale factor is one, the shapes are the same shape and the same size, and we call them congruent.",
  "To find the scale factor, divide a length on the new shape by the matching length on the original shape. If a side of six centimetres becomes fifteen centimetres, the scale factor is fifteen divided by six, which is two point five.",
  "Once you know the scale factor, missing lengths are quick. Going from the small shape to the large shape, multiply by the scale factor. Going from the large shape back to the small shape, divide by it. Check that the larger shape gets the larger answer.",
  "The hard part is matching the sides correctly. Pair the shortest side with the shortest side, or the sides opposite equal angles. Turn or flip one shape if it helps. When a line inside a triangle is parallel to one side, it cuts off a small triangle that is similar to the whole triangle."
 ],
 "examples": [
  {
   "q": "A side of 4 cm on one shape matches a side of 10 cm on a similar shape. Find the scale factor.",
   "steps": [
    "10 \\div 4 = 2.5"
   ],
   "a": "2.5"
  },
  {
   "q": "Rectangle $A$ is 3 cm by 5 cm. Rectangle $B$ is similar and its shorter side is 7.5 cm. Find its longer side.",
   "steps": [
    "k = 7.5 \\div 3 = 2.5",
    "5 \\times 2.5 = 12.5 \\text{ cm}"
   ],
   "a": "12.5 \\text{ cm}"
  },
  {
   "q": "Triangles $ABC$ and $PQR$ are similar. $AB = 6$ cm, $PQ = 9$ cm and $QR = 12$ cm. Find $BC$.",
   "steps": [
    "k = 9 \\div 6 = 1.5",
    "BC = 12 \\div 1.5 = 8 \\text{ cm}"
   ],
   "a": "8 \\text{ cm}"
  },
  {
   "q": "In triangle $ABC$, $DE$ is parallel to $BC$, with $D$ on $AB$ and $E$ on $AC$. $AD = 3$ cm, $DB = 6$ cm and $DE = 4$ cm. Find $BC$.",
   "steps": [
    "AB = 3 + 6 = 9 \\text{ cm}",
    "k = \\dfrac{AB}{AD} = \\dfrac{9}{3} = 3",
    "BC = 4 \\times 3 = 12 \\text{ cm}"
   ],
   "a": "12 \\text{ cm}"
  },
  {
   "q": "A model car is similar to the real car. The model is 12 cm long and the real car is 4.2 m long. The real car is 1.4 m high. How high is the model?",
   "steps": [
    "4.2 \\text{ m} = 420 \\text{ cm}",
    "k = 420 \\div 12 = 35",
    "140 \\div 35 = 4 \\text{ cm}"
   ],
   "a": "4 \\text{ cm}"
  }
 ]
});
