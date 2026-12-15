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
 "hook": "So today, we're going to use sine, cosine and tangent to find sides and angles in right angled triangles. And by the end, you'll be able to choose the right ratio every time and solve problems with bearings. In the 1850s, surveyors in India measured angles from far away and used exactly these ratios to work out the height of a mountain they called Peak Fifteen. Today we call it Mount Everest. They got within about ten metres of the modern height, without ever climbing it.",
 "ideas": [
  "So how do you name the sides? It all depends on the angle you're using, theta. The hypotenuse is opposite the right angle, and it's the longest side. The opposite side is across from theta. And the adjacent side is next to theta, but it isn't the hypotenuse. Have a look at the triangle, and label all three before you do anything else.",
  "What are the three ratios? Sine theta is the opposite over the hypotenuse, cos theta is the adjacent over the hypotenuse, and tan theta is the opposite over the adjacent. Have a look at the table. Remember them as SOH CAH TOA. To pick one, look at the two sides you know or want. Then choose the ratio that uses exactly those two.",
  "How do you find a side? Write down the ratio, then rearrange. If the unknown's on top, multiply, so the opposite is ten times sine thirty five degrees. But here's the trap. If the unknown is on the bottom, you divide instead: the hypotenuse is six divided by sine thirty five degrees. Have a look at the triangle and ask yourself whether the answer should be longer or shorter than the side you know.",
  "And how do you find an angle? Use the inverse function on your calculator, shift then tan, written tan to the minus one. If tan theta is five over twelve, then theta is tan to the minus one of five twelfths, which is twenty two point six degrees. Give angles in degrees, correct to one decimal place. And check your calculator is in degree mode before you start.",
  "So how do bearings come in? A bearing is measured clockwise from north, with three figures. Have a look at the north line. Draw a north line at the starting point, sketch the journey, and find the right angled triangle. Then use Pythagoras for a distance and trigonometry for an angle. Finally, turn the angle into a bearing: you might need to add it to ninety or one hundred and eighty."
 ],
 "examples": [
  {
   "q": "Triangle $ABC$ has a right angle at $B$, $AC = 10$ cm and angle $BAC = 35^\\circ$. Find $BC$.",
   "steps": [
    "\\sin 35^\\circ = \\dfrac{BC}{10}",
    "BC = 10\\sin 35^\\circ = 5.74\\ \\text{cm}"
   ],
   "a": "5.74\\ \\text{cm}",
   "say": [
    "We know the hypotenuse and want the opposite, so use sine: sine thirty five equals B C over ten.",
    "Multiply by ten: B C is ten sine thirty five, which is five point seven four centimetres."
   ]
  },
  {
   "q": "Triangle $ABC$ has a right angle at $B$, $AB = 8$ cm and $BC = 5$ cm. Find angle $BAC$.",
   "steps": [
    "\\tan A = \\dfrac{5}{8} = 0.625",
    "A = \\tan^{-1} 0.625 = 32.0^\\circ"
   ],
   "a": "32.0^\\circ",
   "say": [
    "B C is opposite angle A, and A B is adjacent, so use tan: five over eight is nought point six two five.",
    "Use inverse tan: angle A is thirty two point nought degrees."
   ]
  },
  {
   "q": "Triangle $ABC$ has a right angle at $B$, $BC = 6$ cm and angle $BAC = 28^\\circ$. Find $AC$.",
   "steps": [
    "\\sin 28^\\circ = \\dfrac{6}{AC}",
    "AC = \\dfrac{6}{\\sin 28^\\circ}",
    "= 12.8\\ \\text{cm}"
   ],
   "a": "12.8\\ \\text{cm}",
   "say": [
    "B C is opposite and A C is the hypotenuse, so sine twenty eight equals six over A C.",
    "The unknown is on the bottom, so divide: A C equals six over sine twenty eight.",
    "That's twelve point eight centimetres."
   ]
  },
  {
   "q": "A ladder $5$ m long reaches $4.2$ m up a vertical wall. Find the angle between the ladder and the ground.",
   "steps": [
    "\\sin\\theta = \\dfrac{4.2}{5} = 0.84",
    "\\theta = \\sin^{-1} 0.84 = 57.1^\\circ"
   ],
   "a": "57.1^\\circ",
   "say": [
    "The ladder is the hypotenuse and the height is opposite the angle, so sine theta is four point two over five, nought point eight four.",
    "Inverse sine gives fifty seven point one degrees."
   ]
  },
  {
   "q": "A boat sails $12$ km due north from a harbour, then $7$ km due east. Find its bearing from the harbour.",
   "steps": [
    "\\tan\\theta = \\dfrac{7}{12}, \\text{ with } \\theta \\text{ measured from north}",
    "\\theta = 30.3^\\circ",
    "\\text{bearing } 030.3^\\circ"
   ],
   "a": "030.3^\\circ",
   "say": [
    "Measure the angle from north: tan theta is seven over twelve.",
    "Inverse tan gives thirty point three degrees.",
    "Bearings have three figures, so it's nought three nought point three degrees."
   ]
  },
  {
   "q": "Town $B$ is $40$ km due east of town $A$, and town $C$ is $25$ km due south of $B$. Find the bearing of $C$ from $A$.",
   "steps": [
    "\\tan BAC = \\dfrac{25}{40}, \\text{ so } BAC = 32.0^\\circ",
    "\\text{east is } 090^\\circ, \\text{ and } C \\text{ is a further } 32.0^\\circ \\text{ clockwise}",
    "90 + 32.0 = 122.0^\\circ"
   ],
   "a": "122.0^\\circ",
   "say": [
    "Tan of angle B A C is twenty five over forty, so the angle is thirty two point nought degrees.",
    "East is nought nine nought, and C is a further thirty two degrees clockwise.",
    "Ninety plus thirty two point nought gives a bearing of one two two point nought degrees."
   ]
  }
 ]
});
