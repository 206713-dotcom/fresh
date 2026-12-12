/* Elements lecture: Percentages, calculators, time and money (Cambridge IGCSE 0580 Core, C1.13–C1.16). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-percent",
 "viz": [
  "bars",
  {
   "v": [
    480,
    408
   ],
   "l": [
    "price",
    "after 15% off"
   ],
   "show": true
  }
 ],
 "iv": {
  "0": [
   "frac",
   {
    "n": 3,
    "d": 4
   }
  ],
  "1": [
   "bars",
   {
    "v": [
     100,
     115,
     85
    ],
    "l": [
     "start",
     "+15%",
     "−15%"
    ],
    "show": true
   }
  ],
  "2": [
   "bars",
   {
    "v": [
     1000,
     1100,
     1210,
     1331
    ],
    "l": [
     "0",
     "1 year",
     "2 years",
     "3 years"
    ],
    "show": true
   }
  ],
  "4": [
   "table",
   {
    "h": [
     "",
     "Bus 1",
     "Bus 2"
    ],
    "r": [
     [
      "Station",
      "07 30",
      "08 15"
     ],
     [
      "Market",
      "07 42",
      "08 27"
     ],
     [
      "Airport",
      "08 31",
      "09 16"
     ]
    ],
    "hl": [
     [
      0,
      1
     ],
     [
      2,
      1
     ]
    ]
   }
  ]
 },
 "hook": "Percentages, time and money are the maths of everyday life: sale prices, pay rises, savings, timetables and holidays abroad. In this lesson you will find percentages of amounts, work out percentage changes, profit and loss, simple and compound interest, use a calculator sensibly, work with the twelve and twenty four hour clocks and time zones, and change money between currencies.",
 "ideas": [
  "Percent means out of one hundred. To find fifteen percent of two hundred and forty, multiply by nought point one five to get thirty six. To write one amount as a percentage of another, divide and multiply by one hundred: eighteen out of twenty four is seventy five percent. A percentage can be more than one hundred, when the new amount is bigger than the old one.",
  "To increase by a percentage, multiply by one plus the percentage over one hundred. A fifteen percent increase multiplies by one point one five, and a fifteen percent decrease, like a discount, multiplies by nought point eight five. Percentage profit or loss is the change divided by the original amount, times one hundred.",
  "Simple interest is the same every year: the amount, times the rate, times the number of years, divided by one hundred. Compound interest is added to the account each year, so next year you earn interest on the interest. A thousand dollars at ten percent compound interest becomes one thousand one hundred, then one thousand two hundred and ten, then one thousand three hundred and thirty one.",
  "Use your calculator efficiently. Keep every figure until the end and round only the final answer. Enter two hours thirty minutes as two point five hours. Read the display sensibly: four point eight in money means four dollars eighty, and three point two five hours means three hours fifteen minutes, not three hours twenty five.",
  "On the twenty four hour clock, three fifteen in the afternoon is written fifteen fifteen. To find a time difference, count on to the next whole hour, then to the end time. When a plane crosses time zones, change the times into one zone before you subtract. To change currency, multiply by the exchange rate, and divide to change back."
 ],
 "examples": [
  {
   "q": "Find $15\\%$ of $240$, and write $18$ as a percentage of $24$.",
   "steps": [
    "0.15 \\times 240 = 36",
    "\\dfrac{18}{24} \\times 100 = 75\\%"
   ],
   "a": "36;\\ 75\\%"
  },
  {
   "q": "A television costs &#36;480. In a sale prices are reduced by $15\\%$. Find the sale price.",
   "steps": [
    "\\text{multiplier} = 1 - 0.15 = 0.85",
    "480 \\times 0.85 = 408"
   ],
   "a": "\\$408"
  },
  {
   "q": "A shop buys a lamp for &#36;40 and sells it for &#36;52. Find the percentage profit.",
   "steps": [
    "\\text{profit} = 52 - 40 = 12",
    "\\dfrac{12}{40} \\times 100 = 30\\%"
   ],
   "a": "30\\%"
  },
  {
   "q": "&#36;2500 is invested for $2$ years at $3\\%$ per year. Find the interest if it is simple, and the value if it is compound.",
   "steps": [
    "\\text{simple: } \\dfrac{2500 \\times 3 \\times 2}{100} = 150",
    "\\text{compound: } 2500 \\times 1.03^2",
    "= 2652.25"
   ],
   "a": "\\$150;\\ \\$2652.25"
  },
  {
   "q": "A train leaves at 09 50 and arrives at 12 25. How long is the journey?",
   "steps": [
    "\\text{09 50 to 10 00} = 10 \\text{ min}",
    "\\text{10 00 to 12 25} = 2 \\text{ h } 25 \\text{ min}",
    "\\text{total} = 2 \\text{ h } 35 \\text{ min}"
   ],
   "a": "2 \\text{ h } 35 \\text{ min}"
  },
  {
   "q": "The exchange rate is &#36;1 = €0.92. Change &#36;50 into euros, and €230 into dollars.",
   "steps": [
    "50 \\times 0.92 = 46 \\text{ euros}",
    "230 \\div 0.92 = 250 \\text{ dollars}"
   ],
   "a": "46 \\text{ euros};\\ \\$250"
  }
 ]
});
