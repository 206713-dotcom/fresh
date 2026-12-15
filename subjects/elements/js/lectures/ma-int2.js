/* Elements lecture: Integration (Pearson Edexcel 9MA0, Pure Year 2 · Ch 11). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-int2",
 "viz": [
  "plot",
  {
   "f": [
    "1/(1+x^2)"
   ],
   "x": [
    -0.5,
    2.5
   ],
   "y": [
    -0.2,
    1.2
   ],
   "sx": 0.5,
   "sy": 0.5,
   "shade": [
    0,
    0,
    2
   ],
   "rect": [
    0,
    0,
    2,
    4
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "e^(0.5x)",
     "cos(x)"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -1.5,
     4
    ],
    "sx": 1,
    "sy": 1
   }
  ],
  "11": [
   "plot",
   {
    "x": [
     -3,
     3
    ],
    "y": [
     -1,
     6
    ],
    "sx": 1,
    "sy": 1,
    "field": "0.5*y",
    "sol": [
     -3,
     0.3
    ]
   }
  ]
 },
 "hook": "So today, we're going to build a full toolkit for integration: standard results, identities, substitution, parts, partial fractions, and then estimates when nothing exact works. And by the end, you'll be able to solve a differential equation and use it to predict the future of a population. Have a look at this curve, one over one plus x squared, with the area under it shaded. The rectangles show the idea behind every integral: add up thin strips. So let's start with the results you'll use most.",
 "ideas": [
  "So what are the standard integrals? Each one is a derivative you already know, run backwards. e to the k x integrates to one over k, e to the k x. One over x integrates to l n of the modulus of x: the modulus is there because you can't take the log of a negative number. And cos k x integrates to one over k sine k x. Have a look at the board: that's e to the half x and cos x.",
  "What if the inside is a x plus b? Integrate as if it were just x, then divide by a. That's the chain rule in reverse. So sine k x gives minus one over k cos k x. Sec squared k x gives one over k tan k x. And here's a surprising one: tan x integrates to l n of the modulus of sec x.",
  "Some things you can't integrate directly, like sine squared x. So what do you do? Use an identity to turn it into something you can. From the cos two x formula, sine squared x is a half, times one minus cos two x. Cos squared x is a half, times one plus cos two x. And tan squared x is sec squared x minus one. Each of those integrates easily.",
  "Here's a pattern worth spotting. If the top of a fraction is the derivative of the bottom, the integral is l n of the modulus of the bottom. So two x over x squared plus one integrates to l n of x squared plus one. If the top is only a multiple of the derivative, adjust with a number in front.",
  "Substitution is the chain rule in reverse. Choose u to be the awkward inside part. Find d u by d x, and use it to replace d x. Then everything should be in u. But here's the trap: in a definite integral, change the limits to values of u too. Otherwise, swap back to x before you put the numbers in.",
  "Integration by parts is the product rule in reverse. Pick u to be the part that gets simpler when you differentiate it, like x or l n x. Then u v minus the integral of v d u by d x. Sometimes the new integral needs parts again. And the integral of l n x needs parts too: take u as l n x and d v by d x as one, and you get x l n x minus x.",
  "How do you integrate a fraction with a factorised denominator? Split it into partial fractions first. Each piece is a number over a linear bracket, and that integrates to a log. So two over x minus one becomes two l n of the modulus of x minus one. Then combine the logs at the end, using the laws of logs.",
  "Areas work just as before: integrate y with respect to x between the limits. But what if the curve is parametric? Then swap d x for d x by d t, d t. So the area is the integral of y times d x by d t, with respect to t. And the limits must be values of t, not x.",
  "So why does an integral give an area? Picture the area split into thin strips, each of width delta x and height f of x. Add up all their areas. As the strips get thinner and thinner, that sum gets closer and closer to the exact area. That limit is the definite integral. That's where the long S of the integral sign comes from: it stands for sum.",
  "What if you can't integrate the function at all? Then estimate with the trapezium rule. Split the area into n strips of width h, and treat each strip as a trapezium. The formula is h over two, times the first y plus the last y, plus twice all the ones in between. Make a table of values first, so you don't miss any.",
  "Is a trapezium estimate too big or too small? Look at the shape. If the curve bends upwards, it's convex, and the straight tops of the trapezia sit above it, so you over-estimate. If it bends downwards, it's concave, and you under-estimate. And more strips always hug the curve more closely.",
  "A differential equation links a function to its own derivative. If you can separate it, with all the y terms on one side and all the x terms on the other, then integrate both sides. Have a look at the board: the little arrows show the gradient at each point, and the solution curve follows them. Remember just one plus c, and use a given point to find it.",
  "Finally, what does the solution mean? In a model, the constants come from the information you're given, like the population at the start. Then you can use the solution to predict. But here's the important part: ask whether it still makes sense for large t. A population that grows forever isn't realistic, so suggest a limitation, or a better model."
 ],
 "examples": [
  {
   "q": "Find $\\displaystyle\\int \\frac{2x}{x^2 + 1}\\,dx$.",
   "steps": [
    "\\text{The top is the derivative of the bottom}",
    "= \\ln(x^2 + 1) + c"
   ],
   "a": "\\ln(x^2 + 1) + c",
   "say": [
    "The top, two x, is exactly the derivative of the bottom, x squared plus one.",
    "So the integral is l n of x squared plus one, plus c."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int x e^{x}\\,dx$.",
   "steps": [
    "u = x,\\quad \\dfrac{dv}{dx} = e^x \\Rightarrow v = e^x",
    "\\int xe^x\\,dx = xe^x - \\int e^x\\,dx",
    "= xe^x - e^x + c"
   ],
   "a": "xe^x - e^x + c",
   "say": [
    "Let u be x, because it gets simpler, and d v by d x be e to the x, so v is e to the x.",
    "Use the formula: x e to the x minus the integral of e to the x.",
    "So it's x e to the x minus e to the x, plus c."
   ]
  },
  {
   "q": "Solve $\\dfrac{dy}{dx} = xy$, given that $y = 2$ when $x = 0$.",
   "steps": [
    "\\int \\dfrac1y\\,dy = \\int x\\,dx",
    "\\ln|y| = \\tfrac12x^2 + c \\Rightarrow y = Ae^{\\frac12x^2}",
    "y(0) = 2 \\Rightarrow A = 2: \\ y = 2e^{\\frac12x^2}"
   ],
   "a": "y = 2e^{\\frac12x^2}",
   "say": [
    "Separate the variables: one over y d y on one side, x d x on the other.",
    "Integrate: l n of y is a half x squared plus c, so y is A e to the half x squared.",
    "When x is nought, y is two, so A is two."
   ]
  },
  {
   "q": "Use the trapezium rule with $4$ strips to estimate $\\displaystyle\\int_0^2 \\frac{1}{1 + x^2}\\,dx$.",
   "steps": [
    "h = 0.5: \\ y = 1,\\ 0.8,\\ 0.5,\\ 0.3077,\\ 0.2",
    "\\tfrac{0.5}{2}\\left[1 + 2(0.8 + 0.5 + 0.3077) + 0.2\\right]",
    "= 1.104"
   ],
   "a": "1.104",
   "say": [
    "With four strips, h is nought point five, and the y-values are one, nought point eight, nought point five, nought point three nought seven seven and nought point two.",
    "Put them into the formula: the ends once, the middle values twice.",
    "That gives about one point one nought four."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int_1^e \\ln x\\,dx$.",
   "steps": [
    "u = \\ln x,\\ \\dfrac{dv}{dx} = 1: \\quad \\int \\ln x\\,dx = x\\ln x - \\int x \\cdot \\dfrac1x\\,dx",
    "= x\\ln x - x + c",
    "\\left[x\\ln x - x\\right]_1^e = (e - e) - (0 - 1) = 1"
   ],
   "a": "1",
   "say": [
    "Use parts with u equal to l n x and d v by d x equal to one, so v is x, and the new integral is x times one over x.",
    "That's just the integral of one, so the integral of l n x is x l n x minus x, plus c.",
    "Put in the limits e and one: e minus e, take away nought minus one, which is exactly one."
   ]
  },
  {
   "q": "Use the substitution $u = 1 + x^2$ to find $\\displaystyle\\int_0^1 x(1 + x^2)^3\\,dx$.",
   "steps": [
    "\\dfrac{du}{dx} = 2x;\\quad x = 0 \\Rightarrow u = 1,\\quad x = 1 \\Rightarrow u = 2",
    "\\tfrac12\\int_1^2 u^3\\,du = \\tfrac12\\left[\\tfrac{u^4}{4}\\right]_1^2",
    "= \\tfrac12 \\times \\tfrac{15}{4} = \\tfrac{15}{8}"
   ],
   "a": "\\tfrac{15}{8}",
   "say": [
    "d u by d x is two x, and the limits change: x equals nought gives u equals one, and x equals one gives u equals two.",
    "x d x is a half d u, so it becomes a half the integral of u cubed from one to two.",
    "That's a half times fifteen quarters, which is fifteen eighths."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int \\cos 3x\\,dx$ and $\\displaystyle\\int e^{-2x}\\,dx$.",
   "steps": [
    "\\int \\cos 3x\\,dx = \\tfrac13\\sin 3x + c",
    "\\int e^{-2x}\\,dx = -\\tfrac12e^{-2x} + c"
   ],
   "a": "\\tfrac13\\sin 3x + c,\\ -\\tfrac12e^{-2x} + c",
   "say": [
    "Cos three x integrates to a third sine three x.",
    "And e to the minus two x integrates to minus a half e to the minus two x."
   ]
  },
  {
   "q": "Solve $\\dfrac{dy}{dx} = \\dfrac{y}{x}$ for $x, y > 0$, given that $y = 6$ when $x = 2$.",
   "steps": [
    "\\int \\dfrac1y\\,dy = \\int \\dfrac1x\\,dx \\Rightarrow \\ln y = \\ln x + c",
    "y = Ax",
    "6 = 2A \\Rightarrow y = 3x"
   ],
   "a": "y = 3x",
   "say": [
    "Separate the variables, and integrate both sides: l n y equals l n x plus c.",
    "Take exponentials: y equals A x.",
    "When x is two, y is six, so A is three, and y equals three x."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int (2x - 1)^4\\,dx$ and $\\displaystyle\\int \\sec^2 2x\\,dx$.",
   "steps": [
    "\\int (2x - 1)^4\\,dx = \\frac{(2x - 1)^5}{5 \\times 2} + c = \\frac{(2x - 1)^5}{10} + c",
    "\\int \\sec^2 2x\\,dx = \\tfrac12\\tan 2x + c"
   ],
   "a": "\\frac{(2x - 1)^5}{10} + c;\\ \\tfrac12\\tan 2x + c",
   "say": [
    "Raise the power by one and divide by it, then divide by two as well, for the two x inside.",
    "Sec squared integrates to tan, and dividing by two gives a half tan two x."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int \\sin^2 x\\,dx$.",
   "steps": [
    "\\sin^2 x = \\tfrac12(1 - \\cos 2x)",
    "\\int \\tfrac12(1 - \\cos 2x)\\,dx = \\tfrac12\\left(x - \\tfrac12\\sin 2x\\right)",
    "= \\tfrac12x - \\tfrac14\\sin 2x + c"
   ],
   "a": "\\tfrac12x - \\tfrac14\\sin 2x + c",
   "say": [
    "Use the identity first: sine squared x is a half, times one minus cos two x.",
    "Integrate each part: one gives x, and cos two x gives a half sine two x.",
    "So it's a half x minus a quarter sine two x, plus c."
   ]
  },
  {
   "q": "Find the exact value of $\\displaystyle\\int_2^3 \\frac{5x + 1}{(x - 1)(x + 2)}\\,dx$.",
   "steps": [
    "\\frac{5x + 1}{(x - 1)(x + 2)} = \\frac{2}{x - 1} + \\frac{3}{x + 2}",
    "\\int_2^3 = \\Big[2\\ln|x - 1| + 3\\ln|x + 2|\\Big]_2^3",
    "= (2\\ln 2 + 3\\ln 5) - (0 + 3\\ln 4) = 3\\ln 5 - 4\\ln 2",
    "= \\ln\\tfrac{125}{16}"
   ],
   "a": "\\ln\\tfrac{125}{16}",
   "say": [
    "Split into partial fractions: two over x minus one, plus three over x plus two.",
    "Each part integrates to a log.",
    "Put in the limits: l n one is zero, and three l n four is six l n two, leaving three l n five minus four l n two.",
    "Combine with the laws of logs: l n of one hundred and twenty-five over sixteen."
   ]
  },
  {
   "q": "A curve has $x = t^2$, $y = 2t$. Find the area between the curve, the $x$-axis and the line $x = 4$, for $y \\ge 0$.",
   "steps": [
    "x = 0 \\Rightarrow t = 0; \\quad x = 4 \\Rightarrow t = 2",
    "\\text{Area} = \\int_0^2 y\\frac{dx}{dt}\\,dt = \\int_0^2 2t \\times 2t\\,dt",
    "= \\int_0^2 4t^2\\,dt = \\left[\\tfrac43t^3\\right]_0^2 = \\tfrac{32}{3}"
   ],
   "a": "\\tfrac{32}{3}",
   "say": [
    "Turn the x limits into t limits: x equals nought is t equals nought, and x equals four is t equals two.",
    "d x by d t is two t, so the area is the integral of two t times two t.",
    "That's four thirds t cubed from nought to two: thirty-two thirds."
   ]
  },
  {
   "q": "Write $\\displaystyle\\lim_{\\delta x \\to 0}\\sum_{x = 1}^{3} 2x\\,\\delta x$ as an integral and evaluate it.",
   "steps": [
    "\\lim_{\\delta x \\to 0}\\sum_{x = 1}^{3} 2x\\,\\delta x = \\int_1^3 2x\\,dx",
    "= \\left[x^2\\right]_1^3 = 9 - 1 = 8"
   ],
   "a": "8",
   "say": [
    "The limit of the sum of strips is the integral of two x from one to three.",
    "Integrate to x squared, and put in the limits: nine minus one, which is eight."
   ]
  },
  {
   "q": "Use the trapezium rule with $2$ strips to estimate $\\displaystyle\\int_0^1 e^x\\,dx$, and say whether it is an over-estimate or an under-estimate.",
   "steps": [
    "h = 0.5: \\ y = 1,\\ e^{0.5} = 1.6487,\\ e = 2.7183",
    "\\tfrac{0.5}{2}\\left[1 + 2(1.6487) + 2.7183\\right] = 1.754",
    "e^x \\text{ is convex, so this is an over-estimate (the exact value is } e - 1 = 1.718)"
   ],
   "a": "1.754,\\ \\text{over-estimate}",
   "say": [
    "With two strips, h is nought point five, so the y-values are one, e to the nought point five, and e.",
    "Put them into the formula: about one point seven five four.",
    "e to the x bends upwards, so it's convex, and the trapezia sit above the curve: it's an over-estimate."
   ]
  },
  {
   "q": "A population grows so that $\\dfrac{dN}{dt} = 0.2N$, with $N = 50$ when $t = 0$. Solve the equation, find $N$ when $t = 10$, and comment on the model for large $t$.",
   "steps": [
    "\\int \\frac1N\\,dN = \\int 0.2\\,dt \\Rightarrow \\ln N = 0.2t + c",
    "N = Ae^{0.2t}; \\ t = 0: \\ A = 50",
    "t = 10: \\ N = 50e^2 = 369",
    "\\text{As } t \\to \\infty, N \\to \\infty: \\text{ unrealistic, as food and space are limited}"
   ],
   "a": "N = 50e^{0.2t};\\ 369",
   "say": [
    "Separate the variables and integrate: l n N equals nought point two t plus c.",
    "So N is A e to the nought point two t, and at t equals nought, A is fifty.",
    "At t equals ten, N is fifty e squared, about three hundred and sixty-nine.",
    "But the model grows forever, which a real population can't do, because food and space run out."
   ]
  }
 ]
});
