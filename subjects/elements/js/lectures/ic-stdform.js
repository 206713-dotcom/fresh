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
 "hook": "So today, we're going to use the rules of indices and standard form, the way scientists write huge and tiny numbers. And by the end, you'll be able to write any number in standard form and calculate with it, with or without a calculator. Here's why it matters. The Sun is about one hundred and fifty million kilometres away from us. In standard form, that's just one point five times ten to the power eight kilometres. One short line, and no zeros to miscount.",
 "ideas": [
  "So what are the rules of indices? When you multiply powers of the same number, add the indices. When you divide, subtract them. And when you raise a power to another power, multiply the indices. So two cubed, all squared, is two to the power six, which is sixty four. That feels pretty reasonable when you write it out: two cubed times two cubed is six twos multiplied together.",
  "What happens with a zero index? Any number to the power zero is one, so five to the power zero is one, not zero. And here's the surprising part: a negative index doesn't make the number negative. It gives a reciprocal. Seven to the power minus two is one over seven squared, which is one forty ninth. Have a look at the graph: each step to the left halves the value, so two to the power minus one is a half. And two cubed divided by two to the power four is two to the power minus one too.",
  "So what is standard form? It's a number from one up to, but not including, ten, multiplied by a power of ten. The power has to be a whole number. Have a look at the table. Forty five thousand is four point five times ten to the power four. And small numbers get negative powers: nought point nought nought six three is six point three times ten to the power minus three.",
  "How do you get back to an ordinary number? Move the digits by the power. Have a look at the number line of powers of ten. A positive power makes the number bigger, so three point two times ten to the power five is three hundred and twenty thousand. A negative power makes it smaller, so seven times ten to the power minus three is nought point nought nought seven. Count the places carefully; that's where most slips happen.",
  "And with a calculator? Use the times ten to the x key to enter each number. Then check your answer is really in standard form. Three times ten to the power four, times five times ten cubed, gives fifteen times ten to the power seven. But fifteen is bigger than ten, so it's not finished. Write it as one point five times ten to the power eight."
 ],
 "examples": [
  {
   "q": "Find the value of $2^{-3} \\times 2^4$.",
   "steps": [
    "2^{-3} \\times 2^4 = 2^{-3+4}",
    "= 2^1 = 2"
   ],
   "a": "2",
   "say": [
    "Same base, so add the indices: minus three plus four.",
    "That's two to the power one, which is just two."
   ]
  },
  {
   "q": "Find the value of $7^{-2}$ and of $5^0$.",
   "steps": [
    "7^{-2} = \\dfrac{1}{7^2} = \\dfrac{1}{49}",
    "5^0 = 1"
   ],
   "a": "\\tfrac{1}{49},\\ 1",
   "say": [
    "A negative index means a reciprocal: one over seven squared, which is one forty ninth.",
    "And anything to the power zero is one."
   ]
  },
  {
   "q": "Write $45\\,000$ and $0.0063$ in standard form.",
   "steps": [
    "45\\,000 = 4.5 \\times 10\\,000 = 4.5 \\times 10^4",
    "0.0063 = 6.3 \\div 1000 = 6.3 \\times 10^{-3}"
   ],
   "a": "4.5 \\times 10^4,\\ 6.3 \\times 10^{-3}",
   "say": [
    "Forty five thousand is four point five times ten thousand, and ten thousand is ten to the power four.",
    "Nought point nought nought six three is six point three divided by a thousand, so the power is minus three."
   ]
  },
  {
   "q": "Write $3.2 \\times 10^5$ as an ordinary number.",
   "steps": [
    "10^5 = 100\\,000",
    "3.2 \\times 100\\,000 = 320\\,000"
   ],
   "a": "320\\,000",
   "say": [
    "Ten to the power five is a hundred thousand.",
    "So three point two times a hundred thousand is three hundred and twenty thousand."
   ]
  },
  {
   "q": "Use a calculator to work out $(3 \\times 10^4) \\times (5 \\times 10^3)$. Give your answer in standard form.",
   "steps": [
    "3 \\times 5 = 15",
    "10^4 \\times 10^3 = 10^7",
    "15 \\times 10^7 = 1.5 \\times 10^8"
   ],
   "a": "1.5 \\times 10^8",
   "say": [
    "Multiply the front numbers: three times five is fifteen.",
    "Then add the powers of ten: four plus three is seven.",
    "Fifteen is too big for standard form, so write it as one point five times ten to the power eight."
   ]
  },
  {
   "q": "Work out $(6 \\times 10^5) \\div (3 \\times 10^{-2})$. Give your answer in standard form.",
   "steps": [
    "6 \\div 3 = 2",
    "10^5 \\div 10^{-2} = 10^{5 - (-2)} = 10^7",
    "2 \\times 10^7"
   ],
   "a": "2 \\times 10^7",
   "say": [
    "Divide the front numbers: six divided by three is two.",
    "Then subtract the powers: five take away minus two is seven.",
    "Two is between one and ten, so two times ten to the power seven is already in standard form."
   ]
  }
 ]
});
