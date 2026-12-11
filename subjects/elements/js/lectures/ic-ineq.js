/* Elements lecture: Inequalities (Cambridge IGCSE 0580 Core, C2.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-ineq",
 "viz": [
  "line",
  {
   "a": -5,
   "b": 5,
   "seg": [
    -3,
    1,
    true,
    false
   ]
  }
 ],
 "iv": {
  "1": [
   "line",
   {
    "a": -2,
    "b": 8,
    "ray": [
     3,
     1,
     false
    ]
   }
  ],
  "3": [
   "line",
   {
    "a": -5,
    "b": 3,
    "seg": [
     -3,
     1,
     true,
     false
    ],
    "m": [
     [
      -3,
      "−3"
     ],
     [
      -2,
      "−2"
     ],
     [
      -1,
      "−1"
     ],
     [
      0,
      "0"
     ]
    ]
   }
  ],
  "4": [
   "line",
   {
    "a": 12,
    "b": 24,
    "ray": [
     18,
     1,
     true
    ]
   }
  ]
 },
 "hook": "An inequality describes a whole range of numbers instead of a single answer. This lecture reads and writes inequalities, shows them on a number line, and picks out the whole numbers that fit.",
 "ideas": [
  "There are four signs. Less than, greater than, less than or equal to, and greater than or equal to. The pointed end always faces the smaller number. And x greater than three includes three point one, three and a half, and every other number above three, not just the whole numbers.",
  "On a number line, an open circle means the end number is not included; use it for less than and greater than. A filled circle means the end number is included; use it for the signs with or equal to.",
  "A double inequality such as minus three is less than or equal to x, which is less than one, means x lies between the two numbers. Draw a filled circle at minus three, an open circle at one, and join them with a line.",
  "To list the integers that fit, start at one end and check whether that end is included. For minus three up to but not including one, the integers are minus three, minus two, minus one and nought.",
  "Words have exact meanings. At least eighteen means eighteen or more. Under twelve means less than twelve. No more than five means five or fewer. Write the matching sign, and check with a value at the edge."
 ],
 "examples": [
  {
   "q": "Write down the inequality shown by a number line with an open circle at $2$ and an arrow to the right.",
   "steps": [
    "\\text{Open circle: } 2 \\text{ is not included}",
    "\\text{Arrow to the right: larger numbers}"
   ],
   "a": "x > 2"
  },
  {
   "q": "Show $-1 < x \\le 4$ on a number line.",
   "steps": [
    "\\text{Open circle at } -1",
    "\\text{Filled circle at } 4",
    "\\text{Join them with a line}"
   ],
   "a": "-1 < x \\le 4"
  },
  {
   "q": "List the integers $n$ with $-3 \\le n < 1$.",
   "steps": [
    "-3 \\text{ is included},\\ 1 \\text{ is not}",
    "n = -3,\\ -2,\\ -1,\\ 0"
   ],
   "a": "-3,\\ -2,\\ -1,\\ 0"
  },
  {
   "q": "The mass, $m$ kg, of a suitcase must be no more than $23$ kg. Write this as an inequality.",
   "steps": [
    "\\text{No more than } 23 \\text{ means } 23 \\text{ or less}"
   ],
   "a": "m \\le 23"
  },
  {
   "q": "$x$ is an integer with $x > -2$ and $x \\le 3$. List the possible values of $x$.",
   "steps": [
    "-2 < x \\le 3",
    "x = -1,\\ 0,\\ 1,\\ 2,\\ 3"
   ],
   "a": "-1,\\ 0,\\ 1,\\ 2,\\ 3"
  }
 ]
});
