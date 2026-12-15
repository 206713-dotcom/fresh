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
 "iv": {
  "5": [
   "construct",
   {
    "kind": "bearing",
    "deg": 126.9
   }
  ]
 },
 "hook": "So today, we're going to work with right-angled triangles, finding missing sides and missing angles. And by the end, you'll be able to work out the height of a tree from its shadow, or how far a ship is from port. Here's a bit of history. The theorem is named after Pythagoras, a Greek thinker from around two and a half thousand years ago. But Babylonian clay tablets show people were already using the same relationship more than a thousand years before him.",
 "ideas": [
  "So what does Pythagoras' theorem actually say? In a right-angled triangle, the square on the longest side, the hypotenuse, equals the sum of the squares on the other two sides. Have a look at the three, four, five triangle on the board: nine plus sixteen is twenty five. To find the hypotenuse, square, add, and square root. To find a shorter side, square, subtract, and square root. And the hypotenuse is always the side opposite the right angle.",
  "What if an angle is involved? Label the sides from the angle you care about: opposite, adjacent and hypotenuse. Then remember SOH CAH TOA. Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent. Pick the one that uses the side you know and the side you want.",
  "To find an angle, work out the ratio of the two sides you know, then use the inverse function on your calculator, shift then sine, cos or tan. For example, tan theta equals five twelfths gives theta equals twenty two point six degrees. Give angles to one decimal place. And before you press anything, check your calculator is in degrees.",
  "An angle of elevation is measured upwards from the horizontal, like looking up at the top of a tower. An angle of depression is measured downwards from the horizontal, like looking down from a cliff at a boat. Draw the horizontal line first, then the triangle. Here's a useful fact. The angle of elevation from the boat equals the angle of depression from the cliff top, because they're alternate angles.",
  "What's the shortest way from a point to a line? Not a slanting path, but the one that meets the line at a right angle. That's the perpendicular distance. Any other path is the hypotenuse of a right-angled triangle, and the hypotenuse is always the longest side. So when a question asks how close something gets to a line, look for the right angle.",
  "Bearings and right-angled triangles go together beautifully. Draw a north line at each point, sketch the journey, and look for the right angle. Go eight kilometres east and then six kilometres south. Pythagoras gives the distance back to the start, ten kilometres. Tan gives the angle at the start, about fifty three point one degrees measured from south. So the bearing is one eighty minus that, which is one two six point nine degrees."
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
  },
  {
   "q": "From the top of a cliff $40$ m high, the angle of depression of a boat is $25^\\circ$. How far is the boat from the foot of the cliff?",
   "steps": [
    "\\text{angle of elevation from the boat} = 25^\\circ",
    "\\tan 25^\\circ = \\dfrac{40}{d}",
    "d = \\dfrac{40}{\\tan 25^\\circ} = 85.78\\ldots"
   ],
   "a": "85.8\\text{ m}",
   "say": [
    "The angle of depression from the cliff equals the angle of elevation from the boat, twenty five degrees, because they're alternate angles.",
    "From the boat, the cliff is opposite and the distance is adjacent, so use tan.",
    "Rearrange: forty divided by tan twenty five is about eighty five point eight metres."
   ]
  },
  {
   "q": "A ship sails $5$ km due north and then $12$ km due east. Find its distance and its bearing from the starting point.",
   "steps": [
    "d = \\sqrt{5^2 + 12^2} = 13",
    "\\tan\\theta = \\dfrac{12}{5},\\ \\ \\theta = 67.38\\ldots^\\circ",
    "\\text{measured clockwise from north}"
   ],
   "a": "13\\text{ km on a bearing of } 067.4^\\circ",
   "say": [
    "The two legs are at right angles, so Pythagoras gives thirteen kilometres.",
    "At the start, the angle from north has twelve opposite and five adjacent, so tan theta is twelve fifths, about sixty seven point four degrees.",
    "That angle is measured clockwise from north, so the bearing is nought six seven point four degrees."
   ]
  }
 ]
});
