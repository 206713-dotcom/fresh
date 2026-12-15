/* Elements lecture: am-apgp (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-apgp",
 "viz": [
  "bars",
  {
   "f": "24*0.5^(n-1)",
   "n": 6,
   "l": [
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "show": true
  }
 ],
 "iv": {
  "1": [
   "bars",
   {
    "f": "2+3*(n-1)",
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
  ]
 },
 "hook": "So today, we're going to look at number patterns that grow by the same step, or by the same multiplier. And by the end, you'll be able to find any term, add up as many terms as you like, and even add up infinitely many terms and get a finite answer. That last part sounds impossible. Walk halfway to a wall, then half of what's left, then half again, forever. You'll take infinitely many steps, but you'll never cover more than the distance to the wall. Have a look at the board: each bar is half the one before.",
 "ideas": [
  "So what's the difference between the two types? In an arithmetic progression, you add the same amount every time. That's the common difference, d. In a geometric progression, you multiply by the same amount every time. That's the common ratio, r. So to tell which one you've got, subtract neighbouring terms, then divide them, and see which stays the same.",
  "Let's start with arithmetic. To get to the n-th term, you start at a and add d, n minus one times. So the n-th term is a plus n minus one, d. Have a look at the bars: they go up in equal steps. For the sum, pair the first term with the last, the second with the second last, and so on. Every pair adds up to the same thing, so the sum is n over two, times the first plus the last.",
  "Now geometric. The n-th term is a times r to the n minus one. Again it's n minus one, because the first term hasn't been multiplied yet. The sum of the first n terms is a, times one minus r to the n, all over one minus r. That formula's given in the exam, but you have to use it carefully with negative r.",
  "What if three terms are given with an unknown in them? Use the definition. If they're in arithmetic progression, the gap from the first to the second equals the gap from the second to the third. If they're geometric, the ratios match, so the middle term squared equals the first times the third. That gives you an equation for the unknown.",
  "So how can infinitely many terms add up to a finite number? If r is between minus one and one, the terms keep shrinking. So r to the n gets closer and closer to zero. That makes the sum formula settle down to a over one minus r. That's the sum to infinity, and it only works when the size of r is less than one.",
  "Exam questions often say: explain why this has a sum to infinity. So what do they want? Find r, and compare its size with one. For eight, minus four, two, the ratio is minus a half. Its size is less than one, so the sum to infinity exists, and it's eight over one and a half, which is sixteen thirds. But if r were one and a half, the terms would grow, and the sum would just keep getting bigger.",
  "What if you're given two terms but not a or d? Write each one as an equation. The third term is a plus two d. The seventh term is a plus six d. Now subtract them to get rid of a, and solve for d. Then put d back to find a. It's just simultaneous equations again.",
  "Finally, real-life questions. The hard part isn't the formula, it's deciding what a, d or r and n are. Something that grows by three percent a year is multiplied by one point nought three each time, so that's geometric. Something that goes up by the same amount each month is arithmetic. And read carefully whether they want one term, like the salary in year ten, or a sum, like the total earned over ten years."
 ],
 "examples": [
  {
   "q": "The first three terms of a geometric progression are $k$, $k + 6$ and $4k$, where $k$ is not zero. Find the possible values of $k$ and of the common ratio.",
   "steps": [
    "(k + 6)^2 = k \\times 4k",
    "k + 6 = \\pm 2k",
    "k = 6 \\Rightarrow 6,\\ 12,\\ 24,\\ r = 2",
    "k = -2 \\Rightarrow -2,\\ 4,\\ -8,\\ r = -2"
   ],
   "a": "k = 6,\\ r = 2 \\ \\text{ or } \\ k = -2,\\ r = -2",
   "say": [
    "First, in a geometric progression the middle term squared equals the first times the third.",
    "Square root both sides, keeping the plus or minus.",
    "k plus six equals two k gives k equals six, and a ratio of two.",
    "k plus six equals minus two k gives k equals minus two, and a ratio of minus two."
   ]
  },
  {
   "q": "Explain why the geometric progression $8, -4, 2, \\dots$ has a sum to infinity, and find it.",
   "steps": [
    "r = \\frac{-4}{8} = -\\frac12",
    "|r| = \\tfrac12 < 1, \\text{ so the sum to infinity exists}",
    "S_\\infty = \\frac{8}{1 - (-\\frac12)} = \\frac{8}{1.5}"
   ],
   "a": "\\frac{16}{3}",
   "say": [
    "First, the common ratio is minus four over eight, which is minus a half.",
    "Its size is less than one, so the terms shrink and the sum settles down.",
    "Then use a over one minus r. Careful with the double minus."
   ]
  },
  {
   "q": "Sam saves $50$ dollars in the first month and $10$ dollars more each month than the month before. How much has Sam saved in total after $2$ years?",
   "steps": [
    "a = 50,\\ d = 10,\\ n = 24",
    "S_{24} = \\frac{24}{2}[2(50) + 23(10)]",
    "= 12 \\times 330"
   ],
   "a": "3960 \\text{ dollars}",
   "say": [
    "First, it goes up by the same amount each month, so it's arithmetic, over twenty four months.",
    "Use n over two, times two a plus n minus one d.",
    "Twelve times three hundred and thirty."
   ]
  }
 ]
});
