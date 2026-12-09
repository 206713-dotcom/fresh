/* Elements lecture: Right-angled triangles (Cambridge IGCSE 0580 Core, C6.2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-trig",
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
    "adj",
    "opp",
    "hyp"
   ],
   "right": 1,
   "ang": [
    [
     0,
     "θ"
    ]
   ]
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
     "adjacent",
     "opposite",
     "hypotenuse"
    ],
    "right": 1,
    "ang": [
     [
      0,
      "θ"
     ]
    ]
   }
  ],
  "1": [
   "table",
   {
    "h": [
     "ratio",
     "sides"
    ],
    "r": [
     [
      "sin θ",
      "opp ÷ hyp"
     ],
     [
      "cos θ",
      "adj ÷ hyp"
     ],
     [
      "tan θ",
      "opp ÷ adj"
     ]
    ]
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
      8.2,
      0
     ],
     [
      8.2,
      5.7
     ]
    ],
    "s": [
     "",
     "opp",
     "10"
    ],
    "right": 1,
    "ang": [
     [
      0,
      "35°"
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
      8,
      0
     ],
     [
      8,
      5
     ]
    ],
    "s": [
     "8",
     "5",
     ""
    ],
    "right": 1,
    "ang": [
     [
      0,
      "θ"
     ]
    ]
   }
  ],
  "4": [
   "construct",
   {
    "kind": "bearing",
    "deg": 122
   }
  ]
 },
 "hook": "Pythagoras links the three sides of a right-angled triangle, but it says nothing about the angles. Sine, cosine and tangent fill that gap. With one side and one angle, or with two sides, you can find everything else, and that is how surveyors, pilots and ship navigators measure the world.",
 "ideas": [
  "Start by labelling the sides from the angle you are using. The hypotenuse is the longest side, opposite the right angle. The opposite side is across the triangle from your angle. The adjacent side is the one next to your angle that is not the hypotenuse.",
  "The three ratios are remembered as SOH CAH TOA. Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent. Pick the ratio that uses the side you know and the side you want.",
  "To find a side, write the ratio as an equation, then rearrange it. If the unknown side is on the top, multiply: the opposite side is ten times sine thirty five. If the unknown side is on the bottom, divide instead: the hypotenuse is six divided by sine twenty eight.",
  "To find an angle, work out the ratio of the two sides you know, then use the inverse function on your calculator, shift then sine, cos or tan. Give angles correct to one decimal place, and make sure your calculator is set to degrees.",
  "A bearing is an angle measured clockwise from north, written with three figures, such as zero three zero or one two two. Draw a north line at each point, sketch the journey, and find the right-angled triangle. Then use Pythagoras for distances and trigonometry for angles, and finally turn the angle into a bearing."
 ],
 "examples": [
  {
   "q": "Triangle $ABC$ has a right angle at $B$, $AC = 10$ cm and angle $BAC = 35^\\circ$. Find $BC$.",
   "steps": [
    "\\sin 35^\\circ = \\dfrac{BC}{10}",
    "BC = 10\\sin 35^\\circ = 5.74\\ \\text{cm}"
   ],
   "a": "5.74\\ \\text{cm}"
  },
  {
   "q": "Triangle $ABC$ has a right angle at $B$, $AB = 8$ cm and $BC = 5$ cm. Find angle $BAC$.",
   "steps": [
    "\\tan A = \\dfrac{5}{8} = 0.625",
    "A = \\tan^{-1} 0.625 = 32.0^\\circ"
   ],
   "a": "32.0^\\circ"
  },
  {
   "q": "Triangle $ABC$ has a right angle at $B$, $BC = 6$ cm and angle $BAC = 28^\\circ$. Find $AC$.",
   "steps": [
    "\\sin 28^\\circ = \\dfrac{6}{AC}",
    "AC = \\dfrac{6}{\\sin 28^\\circ}",
    "= 12.8\\ \\text{cm}"
   ],
   "a": "12.8\\ \\text{cm}"
  },
  {
   "q": "A ladder $5$ m long reaches $4.2$ m up a vertical wall. Find the angle between the ladder and the ground.",
   "steps": [
    "\\sin\\theta = \\dfrac{4.2}{5} = 0.84",
    "\\theta = \\sin^{-1} 0.84 = 57.1^\\circ"
   ],
   "a": "57.1^\\circ"
  },
  {
   "q": "A boat sails $12$ km due north from a harbour, then $7$ km due east. Find its bearing from the harbour.",
   "steps": [
    "\\tan\\theta = \\dfrac{7}{12}, \\text{ with } \\theta \\text{ measured from north}",
    "\\theta = 30.3^\\circ",
    "\\text{bearing } 030.3^\\circ"
   ],
   "a": "030.3^\\circ"
  },
  {
   "q": "Town $B$ is $40$ km due east of town $A$, and town $C$ is $25$ km due south of $B$. Find the bearing of $C$ from $A$.",
   "steps": [
    "\\tan BAC = \\dfrac{25}{40}, \\text{ so } BAC = 32.0^\\circ",
    "\\text{east is } 090^\\circ, \\text{ and } C \\text{ is a further } 32.0^\\circ \\text{ clockwise}",
    "90 + 32.0 = 122.0^\\circ"
   ],
   "a": "122.0^\\circ"
  }
 ]
});
