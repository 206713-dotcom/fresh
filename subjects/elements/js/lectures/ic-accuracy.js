/* Elements lecture: Estimation and limits of accuracy (Cambridge IGCSE 0580 Core, C1.9–C1.10). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-accuracy",
 "viz": [
  "line",
  {
   "a": 7.1,
   "b": 7.5,
   "step": 0.1,
   "seg": [
    7.25,
    7.35,
    true,
    false
   ],
   "m": [
    [
     "7.3",
     "7.3"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "line",
   {
    "a": 3.44,
    "b": 3.47,
    "step": 0.01,
    "m": [
     [
      "3.4572",
      "3.4572"
     ],
     [
      "3.46",
      "3.46"
     ]
    ]
   }
  ],
  "3": [
   "line",
   {
    "a": 14,
    "b": 16,
    "step": 0.5,
    "seg": [
     14.5,
     15.5,
     true,
     false
    ],
    "m": [
     [
      "15",
      "15 cm"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to round numbers sensibly and find out how far off a rounded number could really be. And by the end, you'll be able to estimate any calculation in your head and write down the upper and lower bounds of a measurement. Think about Mount Everest. Its official height, from a survey in 2020, is eight thousand eight hundred and forty nine metres. But that's rounded to the nearest metre, so the true height could be up to half a metre either way.",
 "ideas": [
  "So how do you round? Find the last digit you're keeping, then look at the next one along. Five or more rounds up; four or less leaves it alone. Have a look at the number line: three point four five seven two sits closer to three point four six, so that's two decimal places. Significant figures start at the first digit that isn't zero, so nought point nought nought four eight one six to two significant figures is nought point nought nought four eight. And five thousand seven hundred and sixty four to the nearest thousand is six thousand.",
  "How do you estimate a calculation? Round every number to one significant figure, then work it out in your head. Forty eight point seven times three point one, over nought point five two, becomes fifty times three, over nought point five. That's one hundred and fifty divided by a half, which is three hundred. But here's the part people miss: dividing by nought point five doubles the number. An estimate is a quick check that your calculator answer is about right.",
  "So how accurate should your answer be? It depends on the context. Money goes to the nearest cent, so two decimal places of a dollar. And sometimes you have to round up, whatever the next digit says. If two hundred and thirty students need buses that hold fifty two each, four point four two buses isn't an answer. You need five buses, or some students stay behind.",
  "How far off could a rounded number be? Up to half a unit either way. Have a look at the number line: fifteen centimetres to the nearest centimetre could be anything from fourteen point five up to, but not including, fifteen point five. In the same way, seven point three centimetres to one decimal place lies between seven point two five and seven point three five. So seven point two five is the lower bound and seven point three five is the upper bound. And forty metres to the nearest ten metres lies between thirty five and forty five metres."
 ],
 "examples": [
  {
   "q": "Write $3.4572$ correct to $2$ decimal places, and $0.004\\,816$ correct to $2$ significant figures.",
   "steps": [
    "3.45|72 \\to 3.46 \\text{ (next digit 7)}",
    "0.0048|16 \\to 0.0048 \\text{ (next digit 1)}"
   ],
   "a": "3.46,\\ 0.0048",
   "say": [
    "For two decimal places, the next digit is seven, so round up to three point four six.",
    "For two significant figures, start counting at the four; the next digit is one, so it stays nought point nought nought four eight."
   ]
  },
  {
   "q": "Write $5764$ correct to the nearest thousand.",
   "steps": [
    "5764 \\text{ lies between } 5000 \\text{ and } 6000",
    "\\text{the hundreds digit is } 7, \\text{ so round up}"
   ],
   "a": "6000",
   "say": [
    "Five thousand seven hundred and sixty four lies between five thousand and six thousand.",
    "The hundreds digit is seven, which is five or more, so round up to six thousand."
   ]
  },
  {
   "q": "Estimate $\\dfrac{48.7 \\times 3.1}{0.52}$.",
   "steps": [
    "\\approx \\dfrac{50 \\times 3}{0.5}",
    "= \\dfrac{150}{0.5} = 300"
   ],
   "a": "300",
   "say": [
    "Round each number to one significant figure: fifty times three, over nought point five.",
    "That's one hundred and fifty divided by nought point five, which is three hundred."
   ]
  },
  {
   "q": "By writing each number correct to $1$ significant figure, estimate the value of $\\dfrac{41.3}{9.79 \\times 0.765}$.",
   "steps": [
    "\\approx \\dfrac{40}{10 \\times 0.8}",
    "= \\dfrac{40}{8} = 5"
   ],
   "a": "5",
   "say": [
    "Forty one point three rounds to forty, nine point seven nine to ten, and nought point seven six five to nought point eight.",
    "Ten times nought point eight is eight, and forty divided by eight is five."
   ]
  },
  {
   "q": "$230$ students go on a trip. Each bus holds $52$ students. How many buses are needed?",
   "steps": [
    "230 \\div 52 = 4.42\\ldots",
    "\\text{round up: } 5 \\text{ buses}"
   ],
   "a": "5",
   "say": [
    "Two hundred and thirty divided by fifty two is about four point four two.",
    "You can't have part of a bus, so round up: five buses."
   ]
  },
  {
   "q": "A mass is $2.7$ kg, correct to $1$ decimal place. Write down the lower and upper bounds.",
   "steps": [
    "\\text{half of } 0.1 = 0.05",
    "2.7 - 0.05 = 2.65,\\quad 2.7 + 0.05 = 2.75"
   ],
   "a": "2.65 \\le m < 2.75",
   "say": [
    "Half of the accuracy, nought point one, is nought point nought five.",
    "Take it away and add it on: two point six five kilograms and two point seven five kilograms."
   ]
  },
  {
   "q": "The length of a field is $40$ m, correct to the nearest $10$ m. Write down the lower and upper bounds of the length.",
   "steps": [
    "\\text{half of } 10 = 5",
    "40 - 5 = 35,\\quad 40 + 5 = 45"
   ],
   "a": "35 \\text{ and } 45",
   "say": [
    "The length is rounded to the nearest ten metres, so it could be up to half of ten, five metres, either way.",
    "So the lower bound is thirty five metres and the upper bound is forty five metres."
   ]
  }
 ]
});
