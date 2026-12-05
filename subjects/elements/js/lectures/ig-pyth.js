/* Elements lecture: Pythagoras and right-angled triangles (Cambridge IGCSE 0580, E6.1–E6.2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-pyth",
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
   "right": 1,
   "ang": [
    [
     0,
     "θ"
    ]
   ]
  }
 ],
 "hook": "Right-angled triangles are everywhere: ladders against walls, ramps, shadows and slopes. Pythagoras links the three sides, and sine, cosine and tangent link the sides to the angles.",
 "ideas": [
  "In a right-angled triangle, the square on the longest side, the hypotenuse, equals the sum of the squares on the other two. To find a shorter side, subtract instead of adding.",
  "Label the sides from the angle you care about: opposite, adjacent and hypotenuse. Then SOH CAH TOA: sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, tangent is opposite over adjacent.",
  "To find an angle, work out the ratio of the two sides you know, then use the inverse function on your calculator, shift then sine, cos or tan.",
  "An angle of elevation is measured upwards from the horizontal, and an angle of depression downwards from it. Draw the horizontal line first, then the triangle."
 ],
 "examples": [
  {
   "q": "A right-angled triangle has shorter sides $9$ cm and $12$ cm. Find the hypotenuse.",
   "steps": [
    "c^2 = 9^2 + 12^2 = 81 + 144 = 225",
    "c = 15 \\text{ cm}"
   ],
   "a": "15\\text{ cm}"
  },
  {
   "q": "In a right-angled triangle the hypotenuse is $10$ cm and one angle is $35^\\circ$. Find the side opposite this angle.",
   "steps": [
    "\\sin 35^\\circ = \\dfrac{\\text{opp}}{10}",
    "\\text{opp} = 10\\sin 35^\\circ = 5.74 \\text{ cm}"
   ],
   "a": "5.74\\text{ cm}"
  },
  {
   "q": "A ladder $5$ m long reaches $4.2$ m up a vertical wall. Find the angle it makes with the ground.",
   "steps": [
    "\\sin\\theta = \\dfrac{4.2}{5} = 0.84",
    "\\theta = \\sin^{-1} 0.84 = 57.1^\\circ"
   ],
   "a": "57.1^\\circ"
  }
 ]
});
