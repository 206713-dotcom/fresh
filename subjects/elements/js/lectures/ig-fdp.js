/* Elements lecture: Powers, roots, fractions and decimals (Cambridge IGCSE 0580, E1.3–E1.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-fdp",
 "viz": [
  "frac",
  {
   "n": 5,
   "d": 8
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "f": "n^2",
    "n": 7,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    "show": true
   }
  ],
  "3": [
   "line",
   {
    "a": 0.4,
    "b": 0.5,
    "step": 0.02,
    "m": [
     [
      "5/11",
      "0.4545…"
     ],
     [
      "0.45",
      "0.45",
      "#64d2ff"
     ]
    ]
   }
  ],
  "5": [
   "line",
   {
    "a": 0.2,
    "b": 0.5,
    "step": 0.05,
    "m": [
     [
      "2/7",
      "2⁄7"
     ],
     [
      "0.35",
      "35%"
     ],
     [
      "3/8",
      "3⁄8"
     ],
     [
      "0.4",
      "0.4"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to move between fractions, decimals and percentages until it feels automatic. And by the end, you'll be able to turn any recurring decimal into an exact fraction, and calculate with negatives and mixed numbers without slipping. Here's something to think about. One third as a decimal is nought point three three three, and the threes never stop. So how can a decimal that never ends be exactly equal to a simple fraction? We'll prove it, with a trick that takes two lines.",
 "ideas": [
  "Which numbers should you just know? Learn the squares up to fifteen squared, and the cubes of one to five and of ten. Have a look at the bars on the board: one, four, nine, sixteen, twenty five, growing faster and faster. Once you know them, roots are instant. The square root of one hundred and forty four is twelve, and the cube root of one hundred and twenty five is five. On a non-calculator paper, that saves you real time.",
  "Squares and cubes are just the start. Two to the power five means five twos multiplied together, which is thirty two. Roots run the other way. The fourth root of eighty one asks which number, used four times, makes eighty one, and the answer is three. And here's something that feels odd at first. You can take the cube root of a negative number: the cube root of minus eight is minus two, because minus two cubed is minus eight.",
  "Let's get the words straight. A proper fraction is less than one, like three quarters. An improper fraction is top heavy, like eleven quarters, and a mixed number has a whole part, like two and three quarters. Those last two are the same number, because two wholes make eight quarters, plus three more is eleven. To turn a fraction into a decimal, divide the top by the bottom, so three eighths is nought point three seven five. Multiply by a hundred and you've got the percentage, thirty seven point five percent.",
  "So how do you turn a recurring decimal back into a fraction? Call it x. Multiply by ten for each digit in the repeating block, so for nought point four five recurring, that's a hundred x. Now subtract the original x. The endless tail lines up perfectly and cancels, leaving ninety nine x equals forty five. So x is forty five ninety ninths, which simplifies to five elevenths.",
  "But what if only part of it recurs? Take nought point one seven, with just the seven recurring. Here's the trick. Multiply by ten and by a hundred, so that both copies have the recurring part starting straight after the decimal point. A hundred x is seventeen point seven recurring, and ten x is one point seven recurring. Subtract, and the sevens cancel, so ninety x equals sixteen. That makes x sixteen ninetieths, or eight forty fifths.",
  "How do you put fractions, decimals and percentages in order? Change them all into decimals first. Then compare them digit by digit, from the left. Have a look at the number line: two sevenths, thirty five percent, three eighths and nought point four, from smallest to largest. Finally, write your answer using the original forms, not the decimals. And use the symbols carefully: less than, greater than, less than or equal to, and not equal to all mean different things.",
  "Why do we flip the second fraction when we divide? Well, dividing by four fifths asks how many four fifths fit in, and that's the same as multiplying by five quarters. So two thirds divided by four fifths is two thirds times five quarters, which is ten twelfths, or five sixths. With mixed numbers, there's one extra step. Make them improper fractions first, or you'll get the wrong answer. One and a half times one and a half is nine quarters, not one and a quarter.",
  "Negative numbers trip up lots of people, so let's be careful. Subtracting a negative is the same as adding: minus three, take away minus five, is plus two. When you multiply or divide, two negatives make a positive, so minus four times minus six is twenty four. If just one of them is negative, the answer is negative. Temperatures are a good check. If it's minus seven degrees and it warms up by twelve degrees, you count up through zero to five degrees.",
  "Brackets come first, then powers, then multiplication and division, and finally addition and subtraction. So three plus four times two is eleven, not fourteen. Multiplication and division have equal rank, so you work them from left to right. The same goes for addition and subtraction. Your calculator follows exactly this order, so type the expression just as it's written, with brackets wherever you need them."
 ],
 "examples": [
  {
   "q": "Write $0.\\dot 4\\dot 5$ as a fraction in its simplest form.",
   "steps": [
    "x = 0.454545\\ldots",
    "100x = 45.4545\\ldots",
    "100x - x = 45 \\Rightarrow 99x = 45",
    "x = \\dfrac{45}{99} = \\dfrac{5}{11}"
   ],
   "a": "\\tfrac{5}{11}"
  },
  {
   "q": "Work out $2\\frac13 \\div 1\\frac34$.",
   "steps": [
    "2\\tfrac{1}{3} = \\tfrac73,\\quad 1\\tfrac{3}{4} = \\tfrac74",
    "\\tfrac73 \\div \\tfrac74 = \\tfrac73 \\times \\tfrac47",
    "= \\tfrac{28}{21} = \\tfrac43 = 1\\tfrac{1}{3}"
   ],
   "a": "1\\tfrac13"
  },
  {
   "q": "Write in order, smallest first: $\\frac38$, $0.4$, $35\\%$, $\\frac27$.",
   "steps": [
    "\\tfrac38 = 0.375,\\quad 35\\% = 0.35,\\quad \\tfrac27 = 0.2857\\ldots",
    "0.2857 < 0.35 < 0.375 < 0.4"
   ],
   "a": "\\tfrac27,\\ 35\\%,\\ \\tfrac38,\\ 0.4"
  },
  {
   "q": "Write $0.2\\dot 3$ as a fraction in its simplest form.",
   "steps": [
    "x = 0.2333\\ldots",
    "100x = 23.333\\ldots,\\ \\ 10x = 2.333\\ldots",
    "90x = 21",
    "x = \\tfrac{21}{90} = \\tfrac{7}{30}"
   ],
   "a": "\\tfrac{7}{30}",
   "say": [
    "Call the decimal x. Only the three recurs.",
    "Multiply by a hundred and by ten, so both copies have the threes starting right after the point.",
    "Subtract: the threes cancel, and ninety x equals twenty one.",
    "So x is twenty one ninetieths, which simplifies to seven thirtieths."
   ]
  },
  {
   "q": "Work out $5^2 \\times \\sqrt[3]{8}$ without a calculator.",
   "steps": [
    "5^2 = 25",
    "\\sqrt[3]{8} = 2 \\text{ because } 2^3 = 8",
    "25 \\times 2 = 50"
   ],
   "a": "50",
   "say": [
    "Five squared is twenty five.",
    "The cube root of eight is two, because two cubed is eight.",
    "Twenty five times two is fifty."
   ]
  },
  {
   "q": "At midnight the temperature is $-4^\\circ$C. By midday it has risen by $11^\\circ$C, and by night it falls by $9^\\circ$C. Find the temperature at night.",
   "steps": [
    "-4 + 11 = 7",
    "7 - 9 = -2"
   ],
   "a": "-2^\\circ\\text{C}",
   "say": [
    "Start at minus four and count up eleven: that passes zero and reaches seven.",
    "Then fall nine from seven, which takes you two below zero."
   ]
  }
 ]
});
