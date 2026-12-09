/* Elements lecture: Indices and standard form (Cambridge IGCSE 0580 Core, C1.7–C1.8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-stdform",
 "viz": [
  "line",
  {
   "a": -6,
   "b": 9,
   "step": 3,
   "pow": true,
   "m": [
    [
     -2.2,
     "6.3 × 10⁻³"
    ],
    [
     4.65,
     "45 000"
    ],
    [
     8.18,
     "1.5 × 10⁸"
    ]
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "2^x"
    ],
    "x": [
     -3,
     4
    ],
    "y": [
     -1,
     12
    ],
    "sx": 1,
    "sy": 2,
    "pts": [
     [
      0,
      1,
      "2⁰ = 1"
     ],
     [
      -1,
      0.5,
      "2⁻¹ = ½"
     ],
     [
      3,
      8,
      "2³ = 8"
     ]
    ]
   }
  ],
  "2": [
   "table",
   {
    "h": [
     "number",
     "standard form"
    ],
    "r": [
     [
      "45 000",
      "4.5 × 10⁴"
     ],
     [
      "320 000",
      "3.2 × 10⁵"
     ],
     [
      "0.0063",
      "6.3 × 10⁻³"
     ],
     [
      "0.007",
      "7 × 10⁻³"
     ]
    ],
    "hl": [
     [
      0,
      1
     ],
     [
      2,
      1
     ]
    ]
   }
  ]
 },
 "hook": "Scientists write the distance to the Sun and the width of a hair with the same short code: a number between one and ten, times a power of ten. To use that code you need the rules of indices first. In this lesson you will use positive, zero and negative indices, and write and calculate with numbers in standard form.",
 "ideas": [
  "When you multiply powers of the same number, add the indices. When you divide, subtract them. When you raise a power to another power, multiply them. So two cubed, all squared, is two to the six, which is sixty four.",
  "Any number to the power zero is one. A negative index means one over: seven to the minus two is one over seven squared, which is one forty ninth. The rules still work: two to the minus three times two to the four is two to the one, which is just two.",
  "A number in standard form is a number from one up to, but not including, ten, multiplied by ten to a whole-number power. Forty five thousand is four point five times ten to the four. Nought point nought nought six three is six point three times ten to the minus three.",
  "To write a standard form number in full, move the digits. A positive power makes the number bigger: three point two times ten to the five is three hundred and twenty thousand. A negative power makes it smaller: seven times ten to the minus three is nought point nought nought seven.",
  "With a calculator, enter standard form with the times ten to the x key, never by typing times ten and a power by hand. Your answer may not be in standard form, so check it. Fifteen times ten to the seven must be rewritten as one point five times ten to the eight."
 ],
 "examples": [
  {
   "q": "Find the value of $2^{-3} \\times 2^4$.",
   "steps": [
    "2^{-3} \\times 2^4 = 2^{-3+4}",
    "= 2^1 = 2"
   ],
   "a": "2"
  },
  {
   "q": "Find the value of $7^{-2}$ and of $5^0$.",
   "steps": [
    "7^{-2} = \\dfrac{1}{7^2} = \\dfrac{1}{49}",
    "5^0 = 1"
   ],
   "a": "\\tfrac{1}{49},\\ 1"
  },
  {
   "q": "Write $45\\,000$ and $0.0063$ in standard form.",
   "steps": [
    "45\\,000 = 4.5 \\times 10\\,000 = 4.5 \\times 10^4",
    "0.0063 = 6.3 \\div 1000 = 6.3 \\times 10^{-3}"
   ],
   "a": "4.5 \\times 10^4,\\ 6.3 \\times 10^{-3}"
  },
  {
   "q": "Write $3.2 \\times 10^5$ as an ordinary number.",
   "steps": [
    "10^5 = 100\\,000",
    "3.2 \\times 100\\,000 = 320\\,000"
   ],
   "a": "320\\,000"
  },
  {
   "q": "Use a calculator to work out $(3 \\times 10^4) \\times (5 \\times 10^3)$. Give your answer in standard form.",
   "steps": [
    "3 \\times 5 = 15",
    "10^4 \\times 10^3 = 10^7",
    "15 \\times 10^7 = 1.5 \\times 10^8"
   ],
   "a": "1.5 \\times 10^8"
  }
 ]
});
