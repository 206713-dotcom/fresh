/* Elements lecture: Non-right-angled triangles (Cambridge IGCSE 0580, E6.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-sincos",
 "viz": [
  "tri",
  {
   "p": [
    [
     0,
     0
    ],
    [
     7,
     0
    ],
    [
     2,
     4
    ]
   ],
   "l": [
    "A",
    "B",
    "C"
   ],
   "s": [
    "c",
    "a",
    "b"
   ],
   "ang": [
    [
     0,
     "A"
    ]
   ]
  }
 ],
 "hook": "Most triangles do not have a right angle, so SOH CAH TOA is not enough. The sine rule and the cosine rule solve any triangle, and one more formula gives its area.",
 "ideas": [
  "The sine rule pairs each side with the angle opposite it: a over sine A equals b over sine B. Use it when you know a side and the angle opposite it, plus one more fact.",
  "The cosine rule is Pythagoras with a correction: a squared equals b squared plus c squared, minus two b c cos A. Use it when you know two sides and the angle between them, or all three sides.",
  "The area of any triangle is half a b sine C, where C is the angle between the two sides a and b.",
  "When the sine rule gives an angle, there may be a second answer: one hundred and eighty minus it. Check whether that obtuse angle also fits in the triangle."
 ],
 "examples": [
  {
   "q": "In triangle $ABC$, $A = 40^\\circ$, $B = 75^\\circ$ and $a = 8$ cm. Find $b$.",
   "steps": [
    "\\dfrac{b}{\\sin 75^\\circ} = \\dfrac{8}{\\sin 40^\\circ}",
    "b = \\dfrac{8\\sin 75^\\circ}{\\sin 40^\\circ} = 12.0 \\text{ cm}"
   ],
   "a": "12.0\\text{ cm}"
  },
  {
   "q": "In triangle $ABC$, $b = 7$, $c = 9$ and $A = 50^\\circ$. Find $a$.",
   "steps": [
    "a^2 = 7^2 + 9^2 - 2(7)(9)\\cos 50^\\circ",
    "= 130 - 126\\cos 50^\\circ = 49.0",
    "a = 7.00"
   ],
   "a": "7.00"
  },
  {
   "q": "Find the area of a triangle with sides $6$ cm and $10$ cm and an angle of $30^\\circ$ between them.",
   "steps": [
    "\\text{Area} = \\tfrac12 ab\\sin C",
    "= \\tfrac12 \\times 6 \\times 10 \\times \\sin 30^\\circ = 15 \\text{ cm}^2"
   ],
   "a": "15\\text{ cm}^2"
  }
 ]
});
