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
 "hook": "A good chart shows the shape of data at a glance. This lecture draws and reads bar charts, pictograms, pie charts, stem-and-leaf diagrams and frequency tables.",
 "ideas": [
  "In a bar chart every bar has the same width, with equal gaps between them, and the height shows the frequency. A dual bar chart puts two bars side by side for each category, such as boys and girls. A composite bar chart stacks the parts in one bar, and you read each part by subtracting.",
  "A pictogram uses a symbol to stand for a number of items, and it must have a key. If one symbol stands for four ice creams, half a symbol stands for two, and three and a half symbols stand for fourteen.",
  "In a pie chart the whole circle, three hundred and sixty degrees, stands for the total. Each sector angle is the frequency divided by the total, times three hundred and sixty. With forty people, each person gets nine degrees. To read a pie chart, reverse the working.",
  "A stem-and-leaf diagram keeps every value and shows the shape of the data. The stems are usually the tens and the leaves the units, written in order, with a key such as three, line, seven means thirty seven. Because the values are in order, the median, mode and range can be read straight off.",
  "A frequency table shows how often each value occurs, and a bar chart can show the same distribution. Add the frequencies to find how many items there are, and use them to answer questions such as how many families have more than two children."
 ],
 "examples": [
  {
   "q": "$36$ students were asked how they travel to school, and $9$ of them walk. Find the pie chart sector angle for walking.",
   "steps": [
    "\\dfrac{9}{36} \\times 360^\\circ",
    "= 90^\\circ"
   ],
   "a": "90^\\circ"
  },
  {
   "q": "A pie chart shows how $72$ people travel to work. The train sector has an angle of $110^\\circ$. How many people travel by train?",
   "steps": [
    "360^\\circ \\text{ stands for } 72 \\text{ people, so each person is } 5^\\circ",
    "110 \\div 5 = 22"
   ],
   "a": "22"
  },
  {
   "q": "In a pictogram one symbol stands for $4$ ice creams. A row shows three and a half symbols. How many ice creams is that?",
   "steps": [
    "3 \\times 4 = 12",
    "\\text{half a symbol} = 2, \\text{ so } 12 + 2 = 14"
   ],
   "a": "14"
  },
  {
   "q": "A composite bar for one class goes from $0$ to $7$ for walk, $7$ to $19$ for bus and $19$ to $24$ for car. How many students travel by bus?",
   "steps": [
    "\\text{read the top and bottom of the bus part}",
    "19 - 7 = 12"
   ],
   "a": "12"
  },
  {
   "q": "A stem-and-leaf diagram shows $19$ heights in centimetres. The stems are $1, 2, 3, 4, 5$ with leaves $2\\,5\\,8$; $0\\,3\\,3\\,6\\,9$; $1\\,1\\,1\\,4\\,7\\,8$; $2\\,5\\,6$; $0\\,3$. Find the median and the range.",
   "steps": [
    "\\text{median: the } \\tfrac{19 + 1}{2} = 10\\text{th value} = 31",
    "\\text{range} = 53 - 12 = 41"
   ],
   "a": "31\\text{ cm},\\ 41\\text{ cm}"
  },
  {
   "q": "In a pie chart of $40$ people the tea sector is $126^\\circ$. In a pie chart of $60$ people it is $120^\\circ$. Which survey had more people choosing tea?",
   "steps": [
    "\\tfrac{126}{360} \\times 40 = 14",
    "\\tfrac{120}{360} \\times 60 = 20",
    "\\text{the second survey, even though its angle is smaller}"
   ],
   "a": "\\text{the second: } 20 > 14"
  }
 ]
});
