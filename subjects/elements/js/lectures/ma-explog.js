/* Elements lecture: Exponentials and logarithms (Pearson Edexcel 9MA0, Pure Year 1 · Ch 14). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-explog",
 "viz": [
  "plot",
  {
   "f": [
    "e^x",
    "ln(x)",
    "x"
   ],
   "x": [
    -3,
    5
   ],
   "y": [
    -3,
    5
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a",
    "rgba(245,245,247,.45)"
   ]
  }
 ],
 "iv": {
  "4": [
   "plot",
   {
    "f": [
     "e^x"
    ],
    "x": [
     -2,
     2
    ],
    "y": [
     -1,
     7
    ],
    "sx": 1,
    "sy": 1,
    "tan": 0
   }
  ],
  "7": [
   "plot",
   {
    "f": [
     "0.3+0.3x"
    ],
    "x": [
     0,
     4
    ],
    "y": [
     0,
     1.6
    ],
    "sx": 1,
    "sy": 0.5,
    "xl": "x",
    "yl": "log y",
    "pts": [
     [
      0,
      0.3
     ],
     [
      1,
      0.6
     ],
     [
      2,
      0.9
     ],
     [
      3,
      1.2
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to meet the functions behind compound interest, radioactive decay and population growth: exponentials, and their inverses, logarithms. And by the end, you'll be able to solve an equation where the unknown is stuck in a power. Have a look at these two curves. One is e to the x, the other is l n x, and they're perfect mirror images in the line y equals x. That mirror is the whole story of logarithms. So let's start with the exponential.",
 "ideas": [
  "So what does y equals a to the x look like? Well, a to the zero is always one, so every one of these graphs goes through nought, one. If a is bigger than one, it grows faster and faster. If a is between nought and one, it decays towards zero. Either way, it never actually reaches the x-axis, so y equals zero is an asymptote. And if you add c, as in e to the a x plus b, plus c, the asymptote moves up to y equals c.",
  "So what is a logarithm? It's the power you need. Log base a of x is the number you raise a to, to get x. So log base two of eight is three, because two cubed is eight. And l n x is the log with base e, the special number about two point seven one eight.",
  "Why does l n x look like e to the x flipped over? Because it undoes it. e to the l n x is x, and l n of e to the x is x. Inverse functions reflect in the line y equals x, and that's exactly what the board shows. And here's the surprising part: because e to the x is always positive, l n x only exists for x greater than zero.",
  "Logs turn hard operations into easy ones. Adding logs multiplies the insides, and subtracting logs divides them. And a power inside a log comes out to the front as a multiplier. So log of x cubed is three log x. Two more you'll use: log base a of a is one, and log of one over x is minus log x. But log of a plus b doesn't split up at all.",
  "What makes e special? Have a look at the tangent on the board. The gradient of e to the x is e to the x: the curve is exactly as steep as it is high. More generally, the derivative of e to the k x is k e to the k x. So the rate of change is proportional to the value. That's exactly why it models anything that grows or decays in proportion to its size.",
  "So how do you solve three to the x equals twenty? The x is stuck in the power, so take logs of both sides. Then the power comes down to the front: x l n three equals l n twenty. Divide, and x is l n twenty over l n three, which is two point seven three.",
  "And when e is involved, use l n to undo it. If e to the two x plus one equals five, take l n of both sides, and two x plus one equals l n five. Going the other way, if l n of three x minus two equals four, use e to undo the l n: three x minus two equals e to the four. Then it's just a linear equation.",
  "Here's a clever use of logs with data. If y equals a b to the x, take logs: log y equals log a plus x log b. That's a straight line, with log y up the side and x along the bottom. Have a look at the board. The intercept gives you log a, and the gradient gives you log b.",
  "And if y equals a x to the n? Take logs again: log y equals log a plus n log x. Now plot log y against log x, and it's a straight line. This time the gradient is the power n itself, and the intercept is log a. So which one do you use? If x is in the power, plot against x. If x is the base, plot against log x.",
  "Finally, models. The initial value is whatever the model gives when t is zero. Then ask what happens for large t. An exponential growth model grows forever, which no real population can do. A decay model gets close to zero but never reaches it. Spotting these limitations, and suggesting a better model, is worth marks."
 ],
 "examples": [
  {
   "q": "Solve $3^x = 20$, giving your answer to 3 s.f.",
   "steps": [
    "x\\ln 3 = \\ln 20",
    "x = \\dfrac{\\ln 20}{\\ln 3} = 2.73"
   ],
   "a": "2.73",
   "say": [
    "Take l n of both sides, and the x comes down to the front: x l n three equals l n twenty.",
    "Divide by l n three: x is two point seven three, to three significant figures."
   ]
  },
  {
   "q": "Solve $\\log_2 x + \\log_2{(x - 2)} = 3$.",
   "steps": [
    "\\log_2 x(x - 2) = 3",
    "x(x - 2) = 8 \\Rightarrow x^2 - 2x - 8 = 0",
    "(x - 4)(x + 2) = 0 \\text{, and } x > 2 \\text{, so } x = 4"
   ],
   "a": "x = 4",
   "say": [
    "Add the logs by multiplying the insides: log base two of x, times x minus two, equals three.",
    "Undo the log: x times x minus two equals two cubed, which is eight, so x squared minus two x minus eight equals zero.",
    "So x is four or minus two, but you can't take the log of a negative number, so x is four."
   ]
  },
  {
   "q": "A population is modelled by $P = 200e^{0.3t}$. Find the rate of growth when $t = 5$.",
   "steps": [
    "\\dfrac{dP}{dt} = 0.3 \\times 200e^{0.3t} = 60e^{0.3t}",
    "t = 5: \\ 60e^{1.5} = 269"
   ],
   "a": "269 \\text{ per unit time}",
   "say": [
    "Differentiate: nought point three times two hundred e to the nought point three t, which is sixty e to the nought point three t.",
    "Put t equals five: sixty e to the one point five, which is about two hundred and sixty-nine."
   ]
  },
  {
   "q": "Solve $e^{2x + 1} = 5$ and $\\ln(3x - 2) = 4$, giving your answers to 3 s.f.",
   "steps": [
    "2x + 1 = \\ln 5 \\Rightarrow x = \\dfrac{\\ln 5 - 1}{2} = 0.305",
    "3x - 2 = e^4 \\Rightarrow x = \\dfrac{e^4 + 2}{3} = 18.9"
   ],
   "a": "x = 0.305;\\ x = 18.9",
   "say": [
    "Take l n of both sides to undo the e: two x plus one equals l n five, so x is nought point three nought five.",
    "Now use e to undo the l n: three x minus two equals e to the four, so x is eighteen point nine."
   ]
  },
  {
   "q": "A graph of $\\log_{10} y$ against $\\log_{10} x$ is a straight line with gradient $1.5$ and intercept $0.48$. Find $a$ and $n$ in $y = ax^n$.",
   "steps": [
    "\\log y = \\log a + n\\log x",
    "n = 1.5",
    "\\log a = 0.48 \\Rightarrow a = 10^{0.48} = 3.02"
   ],
   "a": "a = 3.02,\\ n = 1.5",
   "say": [
    "Take logs of y equals a x to the n: log y equals log a plus n log x.",
    "Match it to the straight line: the gradient is n, so n is one point five.",
    "The intercept is log a, so a is ten to the nought point four eight, which is three point nought two."
   ]
  },
  {
   "q": "The value of a car is modelled by $V = 20\\,000e^{-0.2t}$ pounds, $t$ years after it is new. Find its value when new, and when it first falls below 5000 pounds. Give one limitation of the model.",
   "steps": [
    "t = 0: \\ V = 20\\,000",
    "20\\,000e^{-0.2t} < 5000 \\Rightarrow e^{-0.2t} < 0.25 \\Rightarrow -0.2t < \\ln 0.25",
    "t > 5\\ln 4 = 6.93 \\text{ years}",
    "\\text{Limitation: the model never reaches } 0, \\text{ but an old car may be worth only scrap value}"
   ],
   "a": "20\\,000;\\ \\text{after } 6.93 \\text{ years}",
   "say": [
    "When it's new, t is zero, and e to the zero is one, so it's worth twenty thousand pounds.",
    "Set up the inequality, divide by twenty thousand, and take l n of both sides.",
    "Dividing by minus nought point two flips the inequality: t is greater than five l n four, which is six point nine three years.",
    "And one limitation: the model says the value never reaches zero, but a real car can end up worth almost nothing."
   ]
  }
 ]
});
