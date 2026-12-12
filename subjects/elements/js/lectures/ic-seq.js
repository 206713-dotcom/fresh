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
 "hook": "A sequence is a list of numbers that follows a rule. Once you know the rule for the nth term, you can find the hundredth term straight away, without writing out the ninety nine before it.",
 "ideas": [
  "To continue a sequence, look at how it changes from term to term. In one, three, six, ten, fifteen, the differences are two, three, four and five, so the next differences are six and seven, giving twenty one and twenty eight.",
  "A term-to-term rule tells you how to get the next term, such as add three. The nth term tells you any term from its position. For five, eight, eleven, fourteen, the rule is add three and the nth term is three n plus two.",
  "For a linear sequence, the common difference goes in front of n. Then find the number to add: the first term minus the difference. For twenty, seventeen, fourteen, the difference is minus three, so the nth term is twenty three minus three n.",
  "For a simple quadratic sequence, compare it with the square numbers one, four, nine, sixteen. Two, five, ten, seventeen is always one more, so its nth term is n squared plus one. Two, eight, eighteen, thirty two is double, so it is two n squared.",
  "For a simple cubic sequence, compare it with the cube numbers one, eight, twenty seven, sixty four. Three, ten, twenty nine, sixty six is always two more, so its nth term is n cubed plus two."
 ],
 "examples": [
  {
   "q": "Write down the next two terms of $2,\\ 5,\\ 9,\\ 14,\\ 20,\\ \\dots$",
   "steps": [
    "\\text{Differences } 3,\\ 4,\\ 5,\\ 6",
    "20 + 7 = 27,\\quad 27 + 8 = 35"
   ],
   "a": "27,\\ 35"
  },
  {
   "q": "Find the $n$th term of $5,\\ 8,\\ 11,\\ 14,\\ \\dots$",
   "steps": [
    "\\text{Common difference } 3 \\Rightarrow 3n",
    "5 - 3 = 2",
    "3n + 2"
   ],
   "a": "3n + 2"
  },
  {
   "q": "Find the $n$th term of $20,\\ 17,\\ 14,\\ 11,\\ \\dots$",
   "steps": [
    "\\text{Common difference } -3 \\Rightarrow -3n",
    "20 - (-3) = 23",
    "23 - 3n"
   ],
   "a": "23 - 3n"
  },
  {
   "q": "Find the $n$th term of $2,\\ 8,\\ 18,\\ 32,\\ \\dots$",
   "steps": [
    "\\text{Square numbers: } 1,\\ 4,\\ 9,\\ 16",
    "\\text{Each term is double: } 2n^2"
   ],
   "a": "2n^2"
  },
  {
   "q": "Find the $n$th term of $3,\\ 10,\\ 29,\\ 66,\\ \\dots$",
   "steps": [
    "\\text{Cube numbers: } 1,\\ 8,\\ 27,\\ 64",
    "\\text{Each term is } 2 \\text{ more: } n^3 + 2"
   ],
   "a": "n^3 + 2"
  }
 ]
});
