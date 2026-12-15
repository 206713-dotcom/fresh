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
 "hook": "So today, we're going to solve triangles that don't have a right angle. And by the end, you'll be able to find any missing side, any missing angle, and the area of any triangle from just three facts about it. Here's where this really mattered. Surveyors once measured one long baseline very carefully, then worked out every other distance from angles alone. Chains of triangles like that were used to map whole countries, with the sine rule used again and again.",
 "ideas": [
  "So how do you solve a triangle without a right angle? Start with the sine rule. It pairs each side with the angle opposite it: a over sine A equals b over sine B equals c over sine C. Have a look at the triangle on the board, where each side is named after the opposite corner. Use the sine rule when you know a side and the angle opposite it, plus one more fact. To find an angle, flip it over, so sine A over a equals sine B over b.",
  "But what if you know two sides and the angle between them? The sine rule can't start, because you don't have a matching pair. That's when you use the cosine rule: a squared equals b squared plus c squared, minus two b c cos A. Here's the nice part. If A is ninety degrees, cos A is zero, and it's just Pythagoras. To find an angle from three sides, rearrange it: cos A is b squared plus c squared minus a squared, all over two b c.",
  "What happens with an obtuse angle? The cosine of an angle between ninety and one eighty is negative. So if the cosine rule gives a negative value for cos A, then A is obtuse, and the calculator finds it correctly. That's a real advantage over the sine rule. So when you know all three sides, find the largest angle first, the one opposite the longest side, using the cosine rule.",
  "You can find the area of any triangle without knowing its height. Use a half a b sine C, where C is the angle between the two sides a and b. Why does it work? Because b sine C is exactly the height of the triangle above side a. So it's just half base times height in disguise. A triangle with sides six and ten and thirty degrees between them has an area of fifteen.",
  "Now here's the surprising part. When the sine rule gives you an angle, there might be a second answer. Sine B equals sine of one eighty minus B, so both angles have the same sine. Check whether that obtuse angle also fits, so that the angles still add up to less than one eighty. If it does, there are two possible triangles, and that's called the ambiguous case."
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
  },
  {
   "q": "A triangle has sides $5$ cm, $7$ cm and $10$ cm. Find its largest angle.",
   "steps": [
    "\\text{largest angle is opposite } 10\\text{ cm}",
    "\\cos C = \\dfrac{5^2 + 7^2 - 10^2}{2 \\times 5 \\times 7} = \\dfrac{-26}{70}",
    "C = \\cos^{-1}(-0.3714\\ldots) = 111.80\\ldots^\\circ"
   ],
   "a": "111.8^\\circ",
   "say": [
    "The largest angle is opposite the longest side, ten centimetres.",
    "Rearranged cosine rule: twenty five plus forty nine minus one hundred, over seventy, which is minus twenty six over seventy.",
    "The cosine is negative, so the angle is obtuse: one hundred and eleven point eight degrees."
   ]
  },
  {
   "q": "In triangle $ABC$, $a = 7$ cm, $b = 9$ cm and $A = 40^\\circ$. Find the two possible values of angle $B$.",
   "steps": [
    "\\dfrac{\\sin B}{9} = \\dfrac{\\sin 40^\\circ}{7}",
    "\\sin B = \\dfrac{9\\sin 40^\\circ}{7} = 0.8264\\ldots",
    "B = 55.74\\ldots^\\circ \\text{ or } 180^\\circ - 55.74\\ldots^\\circ = 124.25\\ldots^\\circ",
    "40^\\circ + 124.3^\\circ < 180^\\circ, \\text{ so both fit}"
   ],
   "a": "B = 55.7^\\circ \\text{ or } 124.3^\\circ",
   "say": [
    "Use the sine rule with the matching pair, side a and angle A.",
    "So sine B is nine sine forty over seven, about nought point eight two six.",
    "The calculator gives fifty five point seven degrees, and one eighty minus that gives one hundred and twenty four point three.",
    "Forty plus one hundred and twenty four point three is still under one eighty, so both triangles are possible."
   ]
  }
 ]
});
