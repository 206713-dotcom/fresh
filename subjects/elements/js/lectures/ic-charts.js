/* Elements lecture: Statistical charts and diagrams (Cambridge IGCSE 0580 Core, C9.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-charts",
 "viz": [
  "pie",
  {
   "v": [
    14,
    10,
    9,
    7
   ],
   "l": [
    "Tea",
    "Coffee",
    "Juice",
    "Water"
   ]
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "v": [
     7,
     5,
     4,
     8
    ],
    "l": [
     "Maths",
     "Science",
     "English",
     "Art"
    ],
    "show": true,
    "yl": "number of students"
   }
  ],
  "1": [
   "table",
   {
    "h": [
     "Day",
     "Ice creams (● = 4)"
    ],
    "r": [
     [
      "Monday",
      "● ● ●"
     ],
     [
      "Tuesday",
      "● ● ◖"
     ],
     [
      "Wednesday",
      "● ● ● ● ◖"
     ]
    ],
    "side": true
   }
  ],
  "2": [
   "pie",
   {
    "v": [
     14,
     10,
     9,
     7
    ],
    "l": [
     "Tea",
     "Coffee",
     "Juice",
     "Water"
    ]
   }
  ],
  "3": [
   "table",
   {
    "h": [
     "stem",
     "leaves"
    ],
    "r": [
     [
      "1",
      "2 5 8"
     ],
     [
      "2",
      "0 3 3 6 9"
     ],
     [
      "3",
      "1 1 1 4 7 8"
     ],
     [
      "4",
      "2 5 6"
     ],
     [
      "5",
      "0 3"
     ]
    ],
    "side": true,
    "hl": [
     [
      2,
      1
     ]
    ]
   }
  ],
  "4": [
   "bars",
   {
    "v": [
     3,
     7,
     10,
     3,
     2
    ],
    "l": [
     0,
     1,
     2,
     3,
     4
    ],
    "show": true,
    "yl": "children per family: frequency"
   }
  ]
 },
 "hook": "So today, we're going to draw and read the charts that turn data into pictures. And by the end, you'll be able to work with bar charts, pie charts, pictograms, stem and leaf diagrams and frequency tables. Here's a bit of history. The Scottish engineer William Playfair invented the pie chart in 1801. More than two hundred years later, it's still one of the most used charts in the world, and one of the most misread.",
 "ideas": [
  "So what makes a good bar chart? Bars of equal width, with equal gaps between them, and a labelled scale up the side. Have a look at the bars. A dual bar chart puts two bars side by side for each category, so you can compare, say, boys and girls. A composite bar chart stacks the parts into one bar instead. To read one part, take the bottom of that part from the top of it.",
  "How does a pictogram work? Each symbol stands for a number of items, and the key tells you how many. Have a look at the table. If one symbol stands for four cars, half a symbol stands for two cars. So three and a half symbols is fourteen cars. No key, no marks, so always include one.",
  "So how do you draw a pie chart? Each sector's angle is its frequency over the total frequency, times three hundred and sixty degrees. Have a look at the pie. All the angles must add up to three hundred and sixty, which is a good check. To read one backwards, find how many degrees one item is worth, then divide. Use a protractor and draw each angle to the nearest degree.",
  "What's a stem and leaf diagram? The stem is the first digit, like the tens, and each leaf is the next digit. The leaves must be in order, and there must be a key, like three, line, seven means thirty seven. Have a look at the table. Because every value is still there, you can read off the median, the mode and the range directly. Count along the leaves to the middle one for the median.",
  "And a frequency table? It shows how often each value occurs. Have a look at the bars. The frequencies add up to the number of items in the data, so that's a quick check you haven't missed any. From the table, you can draw a bar chart or find averages. And from any chart, you can draw conclusions, like which choice is most popular and how two groups compare."
 ],
 "examples": [
  {
   "q": "$36$ students were asked how they travel to school, and $9$ of them walk. Find the pie chart sector angle for walking.",
   "steps": [
    "\\dfrac{9}{36} \\times 360^\\circ",
    "= 90^\\circ"
   ],
   "a": "90^\\circ",
   "say": [
    "Walking is nine out of thirty six, times three hundred and sixty degrees.",
    "That's a quarter of three hundred and sixty: ninety degrees."
   ]
  },
  {
   "q": "A pie chart shows how $72$ people travel to work. The train sector has an angle of $110^\\circ$. How many people travel by train?",
   "steps": [
    "360^\\circ \\text{ stands for } 72 \\text{ people, so each person is } 5^\\circ",
    "110 \\div 5 = 22"
   ],
   "a": "22",
   "say": [
    "Three hundred and sixty degrees stands for seventy two people, so each person is five degrees.",
    "One hundred and ten divided by five is twenty two people."
   ]
  },
  {
   "q": "In a pictogram one symbol stands for $4$ ice creams. A row shows three and a half symbols. How many ice creams is that?",
   "steps": [
    "3 \\times 4 = 12",
    "\\text{half a symbol} = 2, \\text{ so } 12 + 2 = 14"
   ],
   "a": "14",
   "say": [
    "Three whole symbols is three times four, twelve.",
    "Half a symbol is two more, so fourteen ice creams."
   ]
  },
  {
   "q": "A composite bar for one class goes from $0$ to $7$ for walk, $7$ to $19$ for bus and $19$ to $24$ for car. How many students travel by bus?",
   "steps": [
    "\\text{read the top and bottom of the bus part}",
    "19 - 7 = 12"
   ],
   "a": "12",
   "say": [
    "The bus part goes from seven up to nineteen.",
    "So the number who travel by bus is nineteen minus seven, which is twelve."
   ]
  },
  {
   "q": "A stem-and-leaf diagram shows $19$ heights in centimetres. The stems are $1, 2, 3, 4, 5$ with leaves $2\\,5\\,8$; $0\\,3\\,3\\,6\\,9$; $1\\,1\\,1\\,4\\,7\\,8$; $2\\,5\\,6$; $0\\,3$. Find the median and the range.",
   "steps": [
    "\\text{median: the } \\tfrac{19 + 1}{2} = 10\\text{th value} = 31",
    "\\text{range} = 53 - 12 = 41"
   ],
   "a": "31\\text{ cm},\\ 41\\text{ cm}",
   "say": [
    "There are nineteen values, so the median is the tenth: thirty one.",
    "The range is the biggest minus the smallest: fifty three minus twelve is forty one."
   ]
  },
  {
   "q": "In a pie chart of $40$ people the tea sector is $126^\\circ$. In a pie chart of $60$ people it is $120^\\circ$. Which survey had more people choosing tea?",
   "steps": [
    "\\tfrac{126}{360} \\times 40 = 14",
    "\\tfrac{120}{360} \\times 60 = 20",
    "\\text{the second survey, even though its angle is smaller}"
   ],
   "a": "\\text{the second: } 20 > 14",
   "say": [
    "In the first survey, one hundred and twenty six out of three hundred and sixty of forty people is fourteen.",
    "In the second, one hundred and twenty out of three hundred and sixty of sixty people is twenty.",
    "So the second survey had more tea drinkers, even though its angle is smaller."
   ]
  }
 ]
});
