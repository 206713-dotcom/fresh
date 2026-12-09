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
 "hook": "Real numbers are rarely exact. A length measured as seven point three centimetres could really be anything from seven point two five up to seven point three five. In this lesson you will round to decimal places, significant figures and the nearest ten, hundred or thousand, estimate answers in your head, choose a sensible accuracy, and give the upper and lower bounds of a rounded value.",
 "ideas": [
  "To round, find the last digit you are keeping and look at the next digit. Five or more rounds up, four or less leaves it. Three point four five seven two to two decimal places is three point four six. For significant figures, start counting at the first digit that is not zero. Nought point nought nought four eight one six to two significant figures is nought point nought nought four eight. Five thousand seven hundred and sixty four to the nearest thousand is six thousand.",
  "To estimate, round every number to one significant figure and work it out in your head. Forty eight point seven times three point one, divided by nought point five two, becomes fifty times three divided by nought point five, which is three hundred.",
  "Always think about the context. Money is given to the nearest cent. If you need buses for a trip, round up, because everyone needs a seat. If you are filling boxes, round down, because only full boxes count.",
  "A rounded value could have been anything within half a unit either side. Fifteen centimetres to the nearest centimetre lies from fourteen point five up to fifteen point five. The lower bound is included, but the upper bound is not, because fifteen point five would round up to sixteen."
 ],
 "examples": [
  {
   "q": "Write $3.4572$ correct to $2$ decimal places, and $0.004\\,816$ correct to $2$ significant figures.",
   "steps": [
    "3.45|72 \\to 3.46 \\text{ (next digit 7)}",
    "0.0048|16 \\to 0.0048 \\text{ (next digit 1)}"
   ],
   "a": "3.46,\\ 0.0048"
  },
  {
   "q": "Write $5764$ correct to the nearest thousand.",
   "steps": [
    "5764 \\text{ lies between } 5000 \\text{ and } 6000",
    "\\text{the hundreds digit is } 7, \\text{ so round up}"
   ],
   "a": "6000"
  },
  {
   "q": "Estimate $\\dfrac{48.7 \\times 3.1}{0.52}$.",
   "steps": [
    "\\approx \\dfrac{50 \\times 3}{0.5}",
    "= \\dfrac{150}{0.5} = 300"
   ],
   "a": "300"
  },
  {
   "q": "$230$ students go on a trip. Each bus holds $52$ students. How many buses are needed?",
   "steps": [
    "230 \\div 52 = 4.42\\ldots",
    "\\text{round up: } 5 \\text{ buses}"
   ],
   "a": "5"
  },
  {
   "q": "A mass is $2.7$ kg, correct to $1$ decimal place. Write down the lower and upper bounds.",
   "steps": [
    "\\text{half of } 0.1 = 0.05",
    "2.7 - 0.05 = 2.65,\\quad 2.7 + 0.05 = 2.75"
   ],
   "a": "2.65 \\le m < 2.75"
  }
 ]
});
