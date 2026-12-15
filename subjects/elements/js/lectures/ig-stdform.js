/* Elements lecture: Indices and standard form (Cambridge IGCSE 0580, E1.7–E1.8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-stdform",
 "viz": [
  "line",
  {
   "a": -6,
   "b": 9,
   "step": 3,
   "pow": true,
   "m": [
    [
     -3.14,
     "7.2 × 10⁻⁴"
    ],
    [
     3.48,
     "3000"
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
  ]
 },
 "hook": "So today, we're going to learn the rules that powers follow, and then use them to handle numbers that are huge or tiny. And by the end, you'll be able to work out things like twenty seven to the power two thirds without a calculator. Here's a real example. The mass of the Earth is about six followed by twenty four zeros, in kilograms. Writing out all those zeros is slow and easy to get wrong. Standard form writes it as six times ten to the twenty four, and the same idea handles the tiny size of an atom.",
 "ideas": [
  "So why do the index laws work? Think about two cubed times two to the four. That's three twos multiplied together, then four more, so seven twos altogether. That's why you add the indices when you multiply. Dividing cancels some of them out, so you subtract. And a power of a power, like two cubed all squared, is three twos done twice, so you multiply the indices to get six. Just remember that the base has to be the same.",
  "Now here's where it gets interesting. What could two to the power zero possibly mean? Well, follow the pattern: two cubed is eight, two squared is four, two to the one is two, and each step divides by two. So two to the zero is one, and two to the minus one is a half. A negative index means one over the positive power. A fractional index means a root, so twenty seven to the power two thirds is the cube root of twenty seven, which is three, then squared, which is nine.",
  "Standard form is a tidy way to write very big and very small numbers. The first number is at least one but less than ten, and it's multiplied by a power of ten. To find the power, count how many places the decimal point moves. Have a look at nought point nought nought nought seven two. The point moves four places to make seven point two, so it's seven point two times ten to the minus four. Big numbers get a positive power, and small numbers a negative one.",
  "Going back the other way is just as quick. A positive power makes the number bigger, so move the point to the right. Three point nought six times ten to the five is three hundred and six thousand. A negative power makes it smaller, so move the point to the left. Four point six times ten to the minus three is nought point nought nought four six. Then a quick check: is your answer a sensible size for that power?",
  "How do you multiply numbers in standard form? Multiply the front numbers, and add the powers of ten. Three times ten to the four, times five times ten cubed, gives fifteen times ten to the seven. But wait, fifteen isn't less than ten. So move one factor of ten across into the power. The answer is one point five times ten to the eight.",
  "Division works the same way, but you divide the front numbers and subtract the powers. Six times ten cubed, divided by eight times ten to the minus two, gives nought point seven five times ten to the five. Be careful with that subtraction: three take away minus two is five. Now the front number is too small. So take one ten from the power, and the answer becomes seven point five times ten to the four.",
  "Adding and subtracting is different, and this is where people slip. You can't just add the front numbers unless the powers of ten match. So rewrite one of them with the same power first, or change both into ordinary numbers. For example, three point two times ten to the four, plus five times ten cubed, is thirty two thousand plus five thousand. That's thirty seven thousand, or three point seven times ten to the four."
 ],
 "examples": [
  {
   "q": "Evaluate $27^{\\frac23}$ and $16^{-\\frac12}$.",
   "steps": [
    "27^{\\frac23} = \\left(\\sqrt[3]{27}\\right)^2 = 3^2 = 9",
    "16^{-\\frac12} = \\dfrac{1}{16^{\\frac12}} = \\dfrac14"
   ],
   "a": "9 \\text{ and } \\tfrac14"
  },
  {
   "q": "Work out $(4 \\times 10^{5}) \\times (6 \\times 10^{-2})$, giving your answer in standard form.",
   "steps": [
    "4 \\times 6 = 24",
    "10^{5} \\times 10^{-2} = 10^{3}",
    "24 \\times 10^{3} = 2.4 \\times 10^{4}"
   ],
   "a": "2.4 \\times 10^4"
  },
  {
   "q": "Work out $3.2 \\times 10^{4} + 5 \\times 10^{3}$, in standard form.",
   "steps": [
    "5 \\times 10^{3} = 0.5 \\times 10^{4}",
    "3.2 \\times 10^{4} + 0.5 \\times 10^{4} = 3.7 \\times 10^{4}"
   ],
   "a": "3.7 \\times 10^4"
  },
  {
   "q": "Find the value of $2^{-3} \\times 2^4$ and of $(2^3)^2$.",
   "steps": [
    "2^{-3} \\times 2^4 = 2^{-3 + 4} = 2^1 = 2",
    "(2^3)^2 = 2^{3 \\times 2} = 2^6 = 64"
   ],
   "a": "2 \\text{ and } 64",
   "say": [
    "Same base, multiplying, so add the indices: minus three plus four is one, and two to the one is two.",
    "A power of a power multiplies the indices: three times two is six, and two to the six is sixty four."
   ]
  },
  {
   "q": "Write $4.06 \\times 10^{-3}$ as an ordinary number.",
   "steps": [
    "10^{-3} \\text{ moves the point } 3 \\text{ places left}",
    "4.06 \\to 0.00406"
   ],
   "a": "0.00406",
   "say": [
    "A power of minus three makes the number smaller, so the point moves three places to the left.",
    "That gives nought point nought nought four nought six."
   ]
  },
  {
   "q": "Work out $(9 \\times 10^{5}) \\div (1.5 \\times 10^{-3})$, giving your answer in standard form.",
   "steps": [
    "9 \\div 1.5 = 6",
    "10^{5} \\div 10^{-3} = 10^{5 - (-3)} = 10^{8}",
    "6 \\times 10^{8}"
   ],
   "a": "6 \\times 10^{8}",
   "say": [
    "Divide the front numbers: nine divided by one point five is six.",
    "Subtract the powers: five take away minus three is eight.",
    "Six is between one and ten, so the answer is already in standard form."
   ]
  }
 ]
});
