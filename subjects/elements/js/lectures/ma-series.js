/* Elements lecture: Sequences and series (Pearson Edexcel 9MA0, Pure Year 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-series",
 "viz": [
  "bars",
  {
   "f": "3+4*(n-1)",
   "n": 8,
   "l": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8
   ],
   "show": true
  }
 ],
 "iv": {
  "2": [
   "bars",
   {
    "f": "2*1.5^(n-1)",
    "n": 8,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8
    ],
    "show": true,
    "c": "rgba(255,214,10,.8)"
   }
  ],
  "4": [
   "bars",
   {
    "f": "16*(1-0.5^n)",
    "n": 8,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8
    ],
    "show": true,
    "max": 19,
    "c": "rgba(100,210,255,.8)",
    "yl": "partial sums approach 16"
   }
  ],
  "6": [
   "plot",
   {
    "f": [
     "0.5x+3"
    ],
    "x": [
     0,
     10
    ],
    "y": [
     0,
     10
    ],
    "sx": 2,
    "sy": 2,
    "cob": [
     0,
     0,
     6
    ]
   }
  ]
 },
 "hook": "So today, we're going to add up long lists of numbers without adding them one by one. And by the end, you'll be able to add infinitely many numbers and still get a finite answer. There's a famous story that a young Carl Friedrich Gauss, at school in Germany, added one to a hundred in seconds by pairing the numbers up. Have a look at these bars. Each one is four taller than the one before. That steady step is an arithmetic sequence, and Gauss's trick sums it. So let's see how.",
 "ideas": [
  "So what makes a sequence arithmetic? Each term is the one before plus the same amount, the common difference d. Start at a, add d once to get the second term, twice for the third, so the nth term is a plus n minus one lots of d. And the sum of the first n terms is n over two, times two a plus n minus one d.",
  "Where does that sum formula come from? Here's Gauss's trick. Write the sum forwards, then write it backwards underneath. Add each pair: every pair adds to the first term plus the last term. There are n pairs, so two S n equals n times a plus l, and S n is n over two times a plus l. So one plus two up to n is a half n, times n plus one. And yes, you need to be able to write this proof.",
  "A geometric sequence multiplies by the same number each time: the common ratio r. So the nth term is a times r to the n minus one. Have a look at the bars: multiplying by one point five makes them grow faster and faster. The sum of n terms is a, times one minus r to the n, over one minus r.",
  "And the proof of that sum is just as neat. Write S n, then multiply every term by r. The two lists are almost identical, so when you subtract, nearly everything cancels, and S n minus r S n is a minus a r to the n. Factorise, divide, done. And if a question gives you the sum and asks for n, the n is in a power, so take logs.",
  "Now the surprising part. Can you add infinitely many numbers and get a finite answer? Yes, if the terms shrink fast enough. When r is between minus one and one, r to the n gets closer and closer to zero, so the sum settles down to a over one minus r. Have a look at the bars creeping up to sixteen and never passing it. But if the modulus of r is one or more, there's no sum to infinity.",
  "Sigma is a short way to write a sum. The capital sigma means add up, and the numbers below and above it say where r starts and stops. So the sum from r equals one to twenty of three r plus two means five plus eight, all the way to sixty-two. It's arithmetic, so use the formula. And watch out for the sum of one from one to n: that's just n lots of one, so it's n.",
  "Some sequences are defined by a rule from one term to the next: u n plus one equals f of u n. You need a starting value, then you just keep applying the rule. Have a look at the cobweb on the board: it shows the terms homing in on a single value. Other rules make the terms climb forever, fall forever, or cycle round.",
  "So how do you prove a sequence is increasing? Show that every term is bigger than the one before: u n plus one greater than u n, for all n. Decreasing is the opposite. And a periodic sequence repeats. Take u one equals three and u n plus one equals one over u n. You get three, a third, three, a third, so it repeats every two terms: it's periodic with order two.",
  "Sequences model real money. If you save ten pounds more each month, that's arithmetic. If a salary rises by five percent each year, that's geometric, with ratio one point nought five. So which is it? Ask whether the change is a fixed amount or a fixed percentage. Then use the right formula, and check your answer makes sense."
 ],
 "examples": [
  {
   "q": "An arithmetic series has first term $3$ and common difference $4$. Find the sum of the first $20$ terms.",
   "steps": [
    "S_{20} = \\tfrac{20}{2}\\left[2(3) + 19(4)\\right]",
    "= 10 \\times 82 = 820"
   ],
   "a": "820",
   "say": [
    "Use the sum formula with a equals three, d equals four and n equals twenty.",
    "Two a is six, plus nineteen fours is seventy-six, so it's ten times eighty-two, which is eight hundred and twenty."
   ]
  },
  {
   "q": "A geometric series has first term $8$ and common ratio $\\frac34$. Find its sum to infinity.",
   "steps": [
    "|r| = \\tfrac34 < 1 \\text{, so the sum to infinity exists}",
    "S_\\infty = \\dfrac{8}{1 - \\frac34} = 32"
   ],
   "a": "32",
   "say": [
    "First check: r is three quarters, which is between minus one and one, so the sum to infinity exists.",
    "a over one minus r is eight over a quarter, which is thirty-two."
   ]
  },
  {
   "q": "Find the least $n$ for which $1 + 2 + 4 + \\dots + 2^{n-1}$ is greater than $1000$.",
   "steps": [
    "S_n = \\dfrac{1(2^n - 1)}{2 - 1} = 2^n - 1",
    "2^n - 1 > 1000 \\Rightarrow 2^n > 1001",
    "n = 10 \\text{, since } 2^9 = 512 \\text{ and } 2^{10} = 1024"
   ],
   "a": "n = 10",
   "say": [
    "It's geometric with a equals one and r equals two, so the sum is two to the n minus one.",
    "We need two to the n minus one greater than a thousand, so two to the n greater than a thousand and one.",
    "Two to the nine is five hundred and twelve, too small, and two to the ten is one thousand and twenty-four, so n is ten."
   ]
  },
  {
   "q": "Find $\\displaystyle\\sum_{r=1}^{20} (3r + 2)$.",
   "steps": [
    "r = 1: \\ 5; \\quad r = 20: \\ 62",
    "\\text{Arithmetic with } n = 20,\\ a = 5,\\ l = 62",
    "S = \\tfrac{20}{2}(5 + 62) = 670"
   ],
   "a": "670",
   "say": [
    "Write out the first and last terms: r equals one gives five, and r equals twenty gives sixty-two.",
    "Each term goes up by three, so it's arithmetic, with twenty terms.",
    "Use n over two times first plus last: ten times sixty-seven, which is six hundred and seventy."
   ]
  },
  {
   "q": "A geometric series has first term $5$ and common ratio $1.2$. Find the least $n$ for which $S_n > 1000$.",
   "steps": [
    "S_n = \\dfrac{5(1.2^n - 1)}{1.2 - 1} = 25(1.2^n - 1)",
    "25(1.2^n - 1) > 1000 \\Rightarrow 1.2^n > 41",
    "n\\ln 1.2 > \\ln 41 \\Rightarrow n > \\dfrac{\\ln 41}{\\ln 1.2} = 20.4",
    "n = 21"
   ],
   "a": "21",
   "say": [
    "Use the sum formula: five times one point two to the n minus one, over nought point two, which is twenty-five times one point two to the n minus one.",
    "Set it greater than a thousand: one point two to the n is greater than forty-one.",
    "The n is in the power, so take logs: n is greater than l n forty-one over l n one point two, which is twenty point four.",
    "n has to be a whole number, so the least n is twenty-one."
   ]
  },
  {
   "q": "Prove that the sum of the first $n$ natural numbers is $\\frac12n(n + 1)$.",
   "steps": [
    "S = 1 + 2 + \\cdots + (n - 1) + n",
    "S = n + (n - 1) + \\cdots + 2 + 1",
    "2S = (n + 1) + (n + 1) + \\cdots + (n + 1) = n(n + 1)",
    "S = \\tfrac12n(n + 1)"
   ],
   "a": "S = \\tfrac12n(n + 1)",
   "say": [
    "Write the sum forwards.",
    "Now write it backwards, underneath.",
    "Add the two lines pair by pair: every pair makes n plus one, and there are n pairs.",
    "Halve it, and the sum is a half n, times n plus one."
   ]
  },
  {
   "q": "Sam saves $100$ pounds in the first month and $10$ pounds more each month after that. How much has Sam saved after two years?",
   "steps": [
    "\\text{Arithmetic: } a = 100,\\ d = 10,\\ n = 24",
    "S_{24} = \\tfrac{24}{2}\\left[2(100) + 23(10)\\right]",
    "= 12 \\times 430 = 5160"
   ],
   "a": "5160 \\text{ pounds}",
   "say": [
    "A fixed amount more each month means arithmetic, with a hundred, ten, and twenty-four months.",
    "Use the sum formula: twelve times, two hundred plus two hundred and thirty.",
    "That's twelve times four hundred and thirty: five thousand one hundred and sixty pounds."
   ]
  }
 ]
});
