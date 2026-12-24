/* Elements lecture: Algebraic manipulation (Cambridge IGCSE 0580, E2.1–E2.2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-manip",
 "viz": [
  "table",
  {
   "h": [
    "×",
    "x",
    "−5"
   ],
   "r": [
    [
     "x",
     "x²",
     "−5x"
    ],
    [
     "+3",
     "3x",
     "−15"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     2
    ],
    [
     1,
     1
    ]
   ]
  }
 ],
 "hook": "So today, we're going to learn the two moves at the heart of algebra: expanding brackets, and factorising them back. And by the end, you'll be able to factorise everything from a simple common factor to a cubic, and complete the square. Here's why it matters. Factorising an expression is like breaking a number into its prime factors. Once an expression is factorised, solving equations, simplifying fractions and sketching graphs all get much easier.",
 "ideas": [
  "Why do we use letters at all? Because a letter stands for any number, so one formula covers every case at once. To substitute, swap each letter for its value, and put negative numbers in brackets. If a is minus three, then two a squared is two times minus three, squared, which is two times nine, eighteen. Without the brackets, it's easy to square only the three and get minus eighteen. And to simplify, collect like terms: the a squared terms together, the a b terms together, and the numbers together.",
  "Expanding means every term in the first bracket multiplies every term in the second. Have a look at the grid on the board. One bracket goes across the top, the other down the side, and each cell is a product: x times x, x times minus five, three times x, three times minus five. Then collect the like terms. So x plus three, times x minus five, is x squared minus two x minus fifteen. And two x minus one, all squared, is four x squared minus four x plus one, not four x squared plus one.",
  "What about three brackets? Don't try to do them all at once. Multiply two of them first, then multiply that answer by the third. For x minus two, times x plus three, times two x plus one, the first pair gives x squared plus x minus six. Then multiply each of those three terms by two x plus one, and collect up. You get two x cubed, plus three x squared, minus eleven x, minus six.",
  "Factorising is expanding run backwards. The first thing to look for is a common factor. Take out the highest common factor of every term, numbers and letters. In nine x squared plus fifteen x y, every term has a three and an x, so it's three x, times three x plus five y. And here's what the mark scheme means by fully. If you only take out the three, you haven't finished.",
  "So what do you do with four terms and no common factor? Group them in pairs. Have a look at a x plus b x plus two a y plus two b y. The first pair has a common x, giving x times a plus b. The second pair has a common two y, giving two y times a plus b. Now both parts share the bracket a plus b, so take it out. The answer is a plus b, times x plus two y.",
  "To factorise x squared plus b x plus c, look for two numbers that multiply to give c and add to give b. For x squared plus x minus twelve, you need a product of minus twelve and a sum of one. Four and minus three work. So it's x plus four, times x minus three. Watch the signs: a negative c means one number is positive and the other is negative.",
  "Spot this one whenever you see one square taken away from another. A squared minus b squared is a minus b, times a plus b. Why? Expand it, and the middle terms, minus a b and plus a b, cancel each other out. It works with numbers in front too. Nine x squared minus four y squared is three x minus two y, times three x plus two y.",
  "Now try expanding x plus five, all squared. You get x squared plus ten x plus twenty five. So whenever the first and last terms are squares, and the middle term is twice their product, you've got a perfect square. Four x squared minus twelve x plus nine is two x minus three, all squared, because two times two x times three is twelve x. Spotting it saves you a whole method.",
  "What if x squared has a number in front, like six x squared plus seven x minus three? Multiply that number by the constant: six times minus three is minus eighteen. Now find two numbers that multiply to minus eighteen and add to seven, which are nine and minus two. Split the middle term into nine x minus two x, and factorise in pairs. You get three x minus one, times two x plus three.",
  "Here's a cubic that looks scary but isn't. Two x cubed plus five x squared minus three x has an x in every term. So take out the x first, and you're left with x times a quadratic, two x squared plus five x minus three. Now factorise the quadratic as usual. The answer is x, times two x minus one, times x plus three.",
  "Completing the square writes a quadratic as a bracket squared plus a number. Halve the coefficient of x, and write x plus that half, all squared. That bracket gives you an extra number you didn't want, the half squared, so take it away. For x squared plus six x plus two, half of six is three, so it's x plus three, all squared, minus nine, plus two. That's x plus three, all squared, minus seven.",
  "But what if there's a two in front of x squared? Take it out of the x terms first. Two x squared minus twelve x plus five becomes two, times x squared minus six x, plus five. Complete the square inside the bracket to get x minus three, all squared, minus nine. Then multiply back out carefully, because that minus nine becomes minus eighteen. So the answer is two times x minus three, all squared, minus thirteen."
 ],
 "examples": [
  {
   "q": "Expand and simplify $(2x - 3)(x + 4)$.",
   "steps": [
    "2x \\times x = 2x^2,\\quad 2x \\times 4 = 8x",
    "-3 \\times x = -3x,\\quad -3 \\times 4 = -12",
    "2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12"
   ],
   "a": "2x^2 + 5x - 12"
  },
  {
   "q": "Factorise $6x^2 + x - 2$.",
   "steps": [
    "6 \\times (-2) = -12 = 4 \\times (-3),\\quad 4 - 3 = 1",
    "6x^2 + 4x - 3x - 2",
    "= 2x(3x + 2) - (3x + 2) = (2x - 1)(3x + 2)"
   ],
   "a": "(2x - 1)(3x + 2)"
  },
  {
   "q": "Write $x^2 - 8x + 5$ in the form $(x + a)^2 + b$.",
   "steps": [
    "x^2 - 8x = (x - 4)^2 - 16",
    "x^2 - 8x + 5 = (x - 4)^2 - 16 + 5",
    "= (x - 4)^2 - 11"
   ],
   "a": "(x - 4)^2 - 11"
  },
  {
   "q": "Find the value of $3a^2 - 2ab$ when $a = -2$ and $b = 5$.",
   "steps": [
    "3(-2)^2 = 3 \\times 4 = 12",
    "2ab = 2 \\times (-2) \\times 5 = -20",
    "12 - (-20) = 32"
   ],
   "a": "32",
   "say": [
    "Minus two, squared, is four, so three a squared is twelve.",
    "Two a b is two times minus two times five, which is minus twenty.",
    "Twelve take away minus twenty is thirty two."
   ]
  },
  {
   "q": "Expand and simplify $(x + 1)(x - 4)(3x + 2)$.",
   "steps": [
    "(x + 1)(x - 4) = x^2 - 3x - 4",
    "(x^2 - 3x - 4)(3x + 2) = 3x^3 + 2x^2 - 9x^2 - 6x - 12x - 8",
    "= 3x^3 - 7x^2 - 18x - 8"
   ],
   "a": "3x^3 - 7x^2 - 18x - 8",
   "say": [
    "Expand the first two brackets: x squared minus three x minus four.",
    "Multiply each of those terms by three x plus two, giving six terms.",
    "Collect the like terms: three x cubed, minus seven x squared, minus eighteen x, minus eight."
   ]
  },
  {
   "q": "Factorise $6xy - 9x + 4y - 6$.",
   "steps": [
    "6xy - 9x = 3x(2y - 3)",
    "4y - 6 = 2(2y - 3)",
    "3x(2y - 3) + 2(2y - 3) = (2y - 3)(3x + 2)"
   ],
   "a": "(2y - 3)(3x + 2)",
   "say": [
    "The first pair has a common factor of three x, leaving two y minus three.",
    "The second pair has a common factor of two, leaving two y minus three again.",
    "Both parts share the bracket two y minus three, so take it out: two y minus three, times three x plus two."
   ]
  },
  {
   "q": "Factorise completely $3x^3 - 12x$.",
   "steps": [
    "3x^3 - 12x = 3x(x^2 - 4)",
    "x^2 - 4 = (x - 2)(x + 2)",
    "3x(x - 2)(x + 2)"
   ],
   "a": "3x(x - 2)(x + 2)",
   "say": [
    "Take out the common factor, three x.",
    "What's left, x squared minus four, is a difference of two squares.",
    "So completely factorised, it's three x, times x minus two, times x plus two."
   ]
  },
  {
   "q": "Write $3x^2 + 12x - 1$ in the form $a(x + b)^2 + c$.",
   "steps": [
    "3x^2 + 12x - 1 = 3(x^2 + 4x) - 1",
    "x^2 + 4x = (x + 2)^2 - 4",
    "3\\left[(x + 2)^2 - 4\\right] - 1 = 3(x + 2)^2 - 12 - 1",
    "= 3(x + 2)^2 - 13"
   ],
   "a": "3(x + 2)^2 - 13",
   "say": [
    "Take the three out of the x terms only.",
    "Complete the square inside: x plus two, all squared, minus four.",
    "Multiply back by three, so the minus four becomes minus twelve.",
    "Then minus twelve minus one is minus thirteen."
   ]
  }
 ]
});
