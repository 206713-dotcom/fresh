/* Elements lecture: Sequences (Cambridge IGCSE 0580 Core, C2.7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-seq",
 "viz": [
  "bars",
  {
   "f": "3n+2",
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
 "iv": {
  "0": [
   "bars",
   {
    "f": "n*(n+1)/2",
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
    "show": true,
    "c": "rgba(100,210,255,.8)"
   }
  ],
  "3": [
   "bars",
   {
    "f": "n^2+1",
    "n": 6,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "show": true,
    "c": "rgba(100,210,255,.8)"
   }
  ],
  "4": [
   "bars",
   {
    "f": "n^3+2",
    "n": 5,
    "l": [
     1,
     2,
     3,
     4,
     5
    ],
    "show": true,
    "c": "rgba(255,214,10,.8)"
   }
  ]
 },
 "hook": "So today, we're going to spot the patterns in sequences and write rules for them. And by the end, you'll be able to find the n th term of linear, simple quadratic and simple cubic sequences, and use it to find any term you like. Picture tins stacked in a triangle in a supermarket: one on top, then two, then three, then four. The running totals, one, three, six, ten, fifteen, make a sequence. With the right rule, you can find the hundredth term without building the stack.",
 "ideas": [
  "So how do you continue a sequence? Look at how it changes from one term to the next. One, three, six, ten, fifteen goes up by two, then three, then four, then five. Have a look at the bars: each one grows a bit more than the last. So the next gaps are six and seven, and the next two terms are twenty one and twenty eight. Always check your rule works for every term you're given, not just the first two.",
  "What's the difference between a term to term rule and an n th term? A term to term rule takes you from one term to the next, like add three. That's fine for the next term, but slow for the hundredth. The n th term gives any term straight from its position. For five, eight, eleven, fourteen, the n th term is three n plus two. Put in n equals one hundred, and you get three hundred and two in one step.",
  "So how do you find the n th term of a linear sequence? Find the common difference first, because that's the number in front of n. Then work out what you'd need to add to make the first term. For twenty, seventeen, fourteen, the difference is minus three, so start with minus three n. When n is one, minus three n is minus three, and you need twenty, so add twenty three. The n th term is twenty three minus three n.",
  "What if the differences aren't the same? Then the sequence might come from the square numbers. Have a look at the bars: one, four, nine, sixteen. Compare your sequence with them term by term, because that's the relationship between the two sequences. Two, five, ten, seventeen is always one more, so it's n squared plus one. And two, eight, eighteen, thirty two is always double, so it's two n squared.",
  "And cubic sequences? Compare them with the cube numbers: one, eight, twenty seven, sixty four. Have a look at the bars: they shoot up fast. Three, ten, twenty nine, sixty six is two more than each cube, so the n th term is n cubed plus two. Here's a tip: if a sequence grows really quickly, test it against the cubes. And check the rule on every term, not just the first."
 ],
 "examples": [
  {
   "q": "Write down the next two terms of $2,\\ 5,\\ 9,\\ 14,\\ 20,\\ \\dots$",
   "steps": [
    "\\text{Differences } 3,\\ 4,\\ 5,\\ 6",
    "20 + 7 = 27,\\quad 27 + 8 = 35"
   ],
   "a": "27,\\ 35",
   "say": [
    "Find the differences: three, four, five, six.",
    "So the next differences are seven and eight: twenty seven, then thirty five."
   ]
  },
  {
   "q": "Find the $n$th term of $5,\\ 8,\\ 11,\\ 14,\\ \\dots$",
   "steps": [
    "\\text{Common difference } 3 \\Rightarrow 3n",
    "5 - 3 = 2",
    "3n + 2"
   ],
   "a": "3n + 2",
   "say": [
    "The common difference is three, so start with three n.",
    "When n is one, three n is three, and the first term is five, so add two.",
    "The n th term is three n plus two."
   ]
  },
  {
   "q": "Find the $n$th term of $20,\\ 17,\\ 14,\\ 11,\\ \\dots$",
   "steps": [
    "\\text{Common difference } -3 \\Rightarrow -3n",
    "20 - (-3) = 23",
    "23 - 3n"
   ],
   "a": "23 - 3n",
   "say": [
    "The difference is minus three, so start with minus three n.",
    "To get from minus three to twenty, add twenty three.",
    "So the n th term is twenty three minus three n."
   ]
  },
  {
   "q": "The $n$th term of $3, 6, 9, 12, \\dots$ is $3n$. Use this to find the $n$th term of $1, 4, 7, 10, \\dots$ and of $6, 12, 18, 24, \\dots$",
   "steps": [
    "1, 4, 7, 10 \\text{ is } 2 \\text{ less: } 3n - 2",
    "6, 12, 18, 24 \\text{ is double: } 6n"
   ],
   "a": "3n - 2,\\ 6n",
   "say": [
    "Each term of the first sequence is two less than the multiples of three, so it's three n minus two.",
    "And six, twelve, eighteen, twenty four is double the multiples of three, so it's six n."
   ]
  },
  {
   "q": "Find the $n$th term of $2,\\ 8,\\ 18,\\ 32,\\ \\dots$",
   "steps": [
    "\\text{Square numbers: } 1,\\ 4,\\ 9,\\ 16",
    "\\text{Each term is double: } 2n^2"
   ],
   "a": "2n^2",
   "say": [
    "Compare with the square numbers: one, four, nine, sixteen.",
    "Each term is double the square, so the n th term is two n squared."
   ]
  },
  {
   "q": "Find the $n$th term of $3,\\ 10,\\ 29,\\ 66,\\ \\dots$",
   "steps": [
    "\\text{Cube numbers: } 1,\\ 8,\\ 27,\\ 64",
    "\\text{Each term is } 2 \\text{ more: } n^3 + 2"
   ],
   "a": "n^3 + 2",
   "say": [
    "Compare with the cube numbers: one, eight, twenty seven, sixty four.",
    "Each term is two more, so the n th term is n cubed plus two."
   ]
  }
 ]
});
