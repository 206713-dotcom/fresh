/* Elements lecture: Ratio, proportion and rates (Cambridge IGCSE 0580 Core, C1.11–C1.12). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-ratio",
 "viz": [
  "frac",
  {
   "n": 2,
   "d": 5
  }
 ],
 "iv": {
  "1": [
   "bars",
   {
    "v": [
     24,
     36
    ],
    "l": [
     "2 parts",
     "3 parts"
    ],
    "show": true
   }
  ],
  "2": [
   "table",
   {
    "h": [
     "people",
     "flour (g)"
    ],
    "r": [
     [
      "4",
      "300"
     ],
     [
      "1",
      "75"
     ],
     [
      "10",
      "750"
     ]
    ],
    "hl": [
     [
      1,
      1
     ]
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "12x"
    ],
    "x": [
     0,
     4
    ],
    "y": [
     0,
     50
    ],
    "sx": 1,
    "sy": 10,
    "xl": "t",
    "yl": "d",
    "pts": [
     [
      3.75,
      45,
      "45 km in 3.75 h"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to use ratios to share things out fairly and rates to compare things properly. And by the end, you'll be able to split any amount in a ratio, read a map scale, find the best buy and work out an average speed. Think about a recipe that serves four, when you've got ten people coming round. That's ratio. Or two bags of rice at different prices and sizes: which one's the better deal? That's a rate, and it's exactly what the shop hopes you won't work out.",
 "ideas": [
  "So how do you simplify a ratio? Divide every part by the same number, as many times as you can. Twenty to thirty to forty divides by ten to give two to three to four. But here's the trap: the units have to match first. Fifty centimetres to two metres isn't fifty to two. It's fifty to two hundred, which simplifies to one to four.",
  "How do you share in a ratio? Add the parts to find how many shares there are. Then find what one share is worth, and multiply. Have a look at the bars. Sixty dollars in the ratio two to three is five shares, so one share is twelve dollars. That gives twenty four dollars and thirty six dollars, and a quick check: they add back up to sixty.",
  "What's proportion? If one thing doubles, the other doubles too. The safest method is to find one, then scale. A recipe for four needs six hundred grams of flour, so one person needs one hundred and fifty grams, and ten people need one thousand five hundred. Have a look at the table: map scales work the same way, so one to fifty thousand means one centimetre on the map is five hundred metres in real life. And for best value, find the cost of one unit of each, then pick the lowest.",
  "So what's a rate? It compares two different quantities. Pay per hour, an exchange rate, litres per minute for a flow, and kilometres per litre for fuel are all rates. Population density is people per square kilometre. For density and pressure, the formula is given in the question: density is mass divided by volume, and pressure is force divided by area. Just keep the units matched to the formula, like grams and cubic centimetres for a density in grams per cubic centimetre.",
  "And average speed? It's the total distance divided by the total time. A cyclist rides forty five kilometres in three hours forty five minutes. Here's the surprising part: that's not three point four five hours. Forty five minutes is three quarters of an hour, so it's three point seven five hours. Have a look at the graph: forty five divided by three point seven five gives twelve kilometres per hour."
 ],
 "examples": [
  {
   "q": "Write $20 : 30 : 40$ in its simplest form.",
   "steps": [
    "\\text{divide each part by } 10",
    "2 : 3 : 4"
   ],
   "a": "2 : 3 : 4",
   "say": [
    "Every part divides by ten.",
    "So the simplest form is two to three to four."
   ]
  },
  {
   "q": "Share &#36;60 in the ratio $2 : 3$.",
   "steps": [
    "2 + 3 = 5 \\text{ parts}",
    "60 \\div 5 = 12",
    "2 \\times 12 = 24,\\quad 3 \\times 12 = 36"
   ],
   "a": "\\$24 \\text{ and } \\$36",
   "say": [
    "Two plus three makes five shares.",
    "Sixty divided by five means one share is twelve dollars.",
    "Two shares are twenty four dollars and three shares are thirty six dollars."
   ]
  },
  {
   "q": "The scale of a map is $1 : 50\\,000$. Two towns are $6$ cm apart on the map. How far apart are they in km?",
   "steps": [
    "6 \\times 50\\,000 = 300\\,000 \\text{ cm}",
    "300\\,000 \\text{ cm} = 3000 \\text{ m} = 3 \\text{ km}"
   ],
   "a": "3 \\text{ km}",
   "say": [
    "Six centimetres on the map is six times fifty thousand, three hundred thousand centimetres, in real life.",
    "Divide by a hundred for metres, then by a thousand for kilometres: three kilometres."
   ]
  },
  {
   "q": "Which is better value: a 500 gram bag for &#36;2.60 or a 750 gram bag for &#36;3.75?",
   "steps": [
    "2.60 \\div 5 = 0.52 \\text{ per 100 g}",
    "3.75 \\div 7.5 = 0.50 \\text{ per 100 g}",
    "\\text{the 750 g bag is cheaper per 100 g}"
   ],
   "a": "\\text{the 750 g bag}",
   "say": [
    "Find the cost of one hundred grams of the small bag: two dollars sixty divided by five is fifty two cents.",
    "For the large bag, three dollars seventy five divided by seven point five is fifty cents.",
    "Fifty cents beats fifty two cents, so the seven hundred and fifty gram bag is better value."
   ]
  },
  {
   "q": "A block has mass $540$ g and volume $200$ cm$^3$. Using $\\text{density} = \\dfrac{\\text{mass}}{\\text{volume}}$, find its density.",
   "steps": [
    "\\text{density} = \\dfrac{540}{200}",
    "= 2.7 \\text{ g/cm}^3"
   ],
   "a": "2.7 \\text{ g/cm}^3",
   "say": [
    "Put the numbers into the formula: five hundred and forty over two hundred.",
    "That's two point seven grams per cubic centimetre."
   ]
  },
  {
   "q": "A town has a population of $45\\,000$ and an area of $18$ km$^2$. Using $\\text{population density} = \\dfrac{\\text{population}}{\\text{area}}$, find its population density.",
   "steps": [
    "\\dfrac{45\\,000}{18}",
    "= 2500"
   ],
   "a": "2500 \\text{ people per square kilometre}",
   "say": [
    "Divide the population by the area: forty five thousand over eighteen.",
    "That's two thousand five hundred people per square kilometre."
   ]
  },
  {
   "q": "A cyclist travels $45$ km in $3$ hours $45$ minutes. Find the average speed.",
   "steps": [
    "45 \\text{ min} = \\tfrac{45}{60} = 0.75 \\text{ h}",
    "3 \\text{ h } 45 \\text{ min} = 3.75 \\text{ h}",
    "45 \\div 3.75 = 12 \\text{ km/h}"
   ],
   "a": "12 \\text{ km/h}",
   "say": [
    "Forty five minutes is forty five sixtieths of an hour, which is nought point seven five.",
    "So the time is three point seven five hours.",
    "Forty five divided by three point seven five is twelve kilometres per hour."
   ]
  }
 ]
});
