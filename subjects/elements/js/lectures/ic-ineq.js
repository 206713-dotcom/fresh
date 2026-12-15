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
 "hook": "So today, we're going to read, write and draw inequalities. And by the end, you'll be able to show an inequality on a number line and list every whole number that fits it. The less than and greater than signs first appeared in print in 1631, in a book by the English mathematician Thomas Harriot. Today you'll see the idea everywhere. In a lift, it's at most eight people, and on a ride, you must be at least one hundred and twenty centimetres tall.",
 "ideas": [
  "So what do the four symbols mean? Less than, greater than, less than or equal to, and greater than or equal to. The open end of the sign always faces the bigger number. Here's the part people forget. The inequality x greater than three means every number above three, not just four, five and six. Three point one, and even three point nought nought one, fit too.",
  "How do you show an inequality on a number line? Draw a circle at the end number, and a line or an arrow along the numbers that work. Have a look at this number line. An open circle means that number is not included, for less than or greater than. A filled circle means it is included, for less than or equal to and greater than or equal to. That one little circle is worth a mark.",
  "What about an inequality with two ends? Minus three is less than or equal to x, which is less than one, means x lies between minus three and one. Have a look at the line: there's a filled circle at minus three, because minus three is allowed. And there's an open circle at one, because one isn't. Join them with a straight line.",
  "So which whole numbers fit? List the integers between the ends, then check each end on its own. For minus three is less than or equal to x, which is less than one, minus three is in and one is out. So the integers are minus three, minus two, minus one and zero. Have a look at the line: that's four integers, not five. And zero is an integer, so don't skip it.",
  "And how do words turn into symbols? At least eighteen means eighteen or more, so greater than or equal to eighteen. Under twelve means less than twelve, with twelve itself left out. No more than five means five or less, so less than or equal to five. Have a look at the line. Read the words slowly, because one word decides whether the end is included."
 ],
 "examples": [
  {
   "q": "Write down the inequality shown by a number line with an open circle at $2$ and an arrow to the right.",
   "steps": [
    "\\text{Open circle: } 2 \\text{ is not included}",
    "\\text{Arrow to the right: larger numbers}"
   ],
   "a": "x > 2",
   "say": [
    "An open circle means two itself is not included.",
    "The arrow points right, towards bigger numbers, so x is greater than two."
   ]
  },
  {
   "q": "Show $-1 < x \\le 4$ on a number line.",
   "steps": [
    "\\text{Open circle at } -1",
    "\\text{Filled circle at } 4",
    "\\text{Join them with a line}"
   ],
   "a": "-1 < x \\le 4",
   "say": [
    "Minus one is not included, so draw an open circle there.",
    "Four is included, so its circle is filled in.",
    "Then join the two circles with a straight line."
   ]
  },
  {
   "q": "List the integers $n$ with $-3 \\le n < 1$.",
   "steps": [
    "-3 \\text{ is included},\\ 1 \\text{ is not}",
    "n = -3,\\ -2,\\ -1,\\ 0"
   ],
   "a": "-3,\\ -2,\\ -1,\\ 0",
   "say": [
    "Minus three is included, but one is not.",
    "So n can be minus three, minus two, minus one or zero."
   ]
  },
  {
   "q": "The mass, $m$ kg, of a suitcase must be no more than $23$ kg. Write this as an inequality.",
   "steps": [
    "\\text{No more than } 23 \\text{ means } 23 \\text{ or less}"
   ],
   "a": "m \\le 23",
   "say": [
    "No more than twenty three means twenty three or less, so m is less than or equal to twenty three."
   ]
  },
  {
   "q": "$x$ is an integer with $x > -2$ and $x \\le 3$. List the possible values of $x$.",
   "steps": [
    "-2 < x \\le 3",
    "x = -1,\\ 0,\\ 1,\\ 2,\\ 3"
   ],
   "a": "-1,\\ 0,\\ 1,\\ 2,\\ 3",
   "say": [
    "Write the two facts as one inequality: x is greater than minus two, and less than or equal to three.",
    "Minus two is out and three is in, so x is minus one, zero, one, two or three."
   ]
  }
 ]
});
