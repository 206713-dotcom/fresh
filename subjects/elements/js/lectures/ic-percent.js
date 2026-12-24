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
     600,
     660
    ],
    "l": [
     "cash",
     "deposit + 12 payments"
    ],
    "show": true
   }
  ],
  "3": [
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
  "5": [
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
  ],
  "6": [
   "table",
   {
    "h": [
     "",
     "London",
     "Singapore"
    ],
    "r": [
     [
      "leaves",
      "22 40",
      "06 40"
     ],
     [
      "flight",
      "7 h 15 min",
      "7 h 15 min"
     ],
     [
      "lands",
      "05 55",
      "13 55"
     ]
    ],
    "hl": [
     [
      2,
      2
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to use percentages the way you'll meet them in real life: in sales, savings, wages and travel. And by the end, you'll be able to work out a sale price, a profit, the interest on savings, a journey time and an exchange of money. Picture a shop window that says fifteen percent off everything. Is that a good deal? And if you leave money in a bank for two years, how much will you have? These are exactly the questions percentages answer.",
 "ideas": [
  "So how do you find a percentage of an amount? Change the percentage to a decimal and multiply. Fifteen percent of two hundred and forty is nought point one five times two hundred and forty, which is thirty six. To write one amount as a percentage of another, make a fraction and times by a hundred: eighteen out of twenty four is seventy five percent. Have a look at the bar: three quarters shaded is seventy five percent. And percentages can go over a hundred, so if something doubles, it's now two hundred percent of what it was.",
  "What's the quickest way to increase or decrease by a percentage? Use a multiplier. An increase of fifteen percent multiplies by one point one five, and a decrease of fifteen percent multiplies by nought point eight five. Have a look at the bars: after fifteen percent off, you're left with eighty five percent. For a percentage profit or loss, divide the change by the original amount, then times by a hundred. But here's the trap: always divide by the original, never by the new amount.",
  "Now, what do shops mean by a discount or a deposit? A discount is money taken off the price. With a deposit, you pay part of the price now and the rest in regular instalments. Have a look at the bars: paying this way often costs more in total, so add the deposit and every instalment, then compare with the cash price. Your earnings can include a percentage too. Commission of five percent on eight thousand dollars of sales is four hundred dollars.",
  "So what's the difference between simple and compound interest? With simple interest, you earn the same amount every year: the principal times the rate times the number of years, all over a hundred. With compound interest, the interest is added on each year, so next year you earn interest on your interest. That's why you multiply by one plus the rate over a hundred, once for every year. Have a look at the bars: each year's growth is a bit bigger than the last. These formulas aren't given in the exam, so learn them.",
  "How do you use a calculator well? Keep every digit in the calculator and round only at the very end. Enter times as decimals of an hour: two hours thirty minutes is two point five hours. And read the display in context. In money, four point eight means four dollars eighty. In time, three point two five hours means three and a quarter hours, which is three hours fifteen minutes, not three hours twenty five.",
  "How does the twenty four hour clock work? For times after midday, add twelve to the hour, so three fifteen p.m. is fifteen fifteen. Have a look at the timetable. To find a time difference, count on to the next whole hour, then on to the end. And to change currency, multiply by the exchange rate. If one dollar is nought point nine two euros, fifty dollars is forty six euros, and to go back the other way, you divide.",
  "And what about time zones? First, know your units: sixty seconds in a minute, sixty minutes in an hour, twenty four hours in a day, seven days in a week and three hundred and sixty five days in a year. When you travel, work out the arrival time where you started, then change it to local time. Have a look at the table. A flight leaves London at twenty two forty and takes seven hours fifteen minutes, so it lands at five fifty five, London time. Singapore is eight hours ahead, so it's thirteen fifty five there."
 ],
 "examples": [
  {
   "q": "Find $15\\%$ of $240$, and write $18$ as a percentage of $24$.",
   "steps": [
    "0.15 \\times 240 = 36",
    "\\dfrac{18}{24} \\times 100 = 75\\%"
   ],
   "a": "36;\\ 75\\%",
   "say": [
    "Fifteen percent is nought point one five, and nought point one five times two hundred and forty is thirty six.",
    "Eighteen out of twenty four, times a hundred, is seventy five percent."
   ]
  },
  {
   "q": "A television costs &#36;480 before a sale. In the sale, prices are reduced by $15\\%$. Find the sale price.",
   "steps": [
    "\\text{multiplier} = 1 - 0.15 = 0.85",
    "480 \\times 0.85 = 408"
   ],
   "a": "\\$408",
   "say": [
    "Fifteen percent off leaves eighty five percent, so the multiplier is nought point eight five.",
    "Four hundred and eighty times nought point eight five is four hundred and eight dollars."
   ]
  },
  {
   "q": "A shop buys a lamp for &#36;40 and sells it for &#36;52 to a customer. Find the percentage profit.",
   "steps": [
    "\\text{profit} = 52 - 40 = 12",
    "\\dfrac{12}{40} \\times 100 = 30\\%"
   ],
   "a": "30\\%",
   "say": [
    "The profit is fifty two take away forty, which is twelve dollars.",
    "Divide by the original price, forty, then times by a hundred: thirty percent."
   ]
  },
  {
   "q": "A bike costs &#36;600 in cash. To pay in instalments, you pay a deposit of $20\\%$ and then $12$ monthly payments of &#36;45 each. How much more does it cost to pay in instalments?",
   "steps": [
    "\\text{deposit} = 0.2 \\times 600 = 120",
    "\\text{instalments} = 12 \\times 45 = 540",
    "120 + 540 = 660,\\quad 660 - 600 = 60"
   ],
   "a": "\\$60",
   "say": [
    "The deposit is twenty percent of six hundred, which is one hundred and twenty dollars.",
    "Twelve payments of forty five dollars add up to five hundred and forty dollars.",
    "So the total is six hundred and sixty dollars, which is sixty dollars more than paying cash."
   ]
  },
  {
   "q": "&#36;2500 is invested for $2$ years at $3\\%$ per year. Find the interest if it is simple, and the value if it is compound.",
   "steps": [
    "\\text{simple: } \\dfrac{2500 \\times 3 \\times 2}{100} = 150",
    "\\text{compound: } 2500 \\times 1.03^2",
    "= 2652.25"
   ],
   "a": "\\$150;\\ \\$2652.25",
   "say": [
    "Simple interest: two thousand five hundred times three times two, over a hundred, is one hundred and fifty dollars.",
    "Compound: multiply by one point nought three, once for each year.",
    "That gives two thousand six hundred and fifty two dollars and twenty five cents."
   ]
  },
  {
   "q": "A train leaves at 09 50 and arrives at 12 25. How long is the journey?",
   "steps": [
    "\\text{09 50 to 10 00} = 10 \\text{ min}",
    "\\text{10 00 to 12 25} = 2 \\text{ h } 25 \\text{ min}",
    "\\text{total} = 2 \\text{ h } 35 \\text{ min}"
   ],
   "a": "2 \\text{ h } 35 \\text{ min}",
   "say": [
    "Count on to the next hour: nine fifty to ten o'clock is ten minutes.",
    "Then ten o'clock to twelve twenty five is two hours twenty five minutes.",
    "Add them: two hours thirty five minutes."
   ]
  },
  {
   "q": "One US dollar is worth 0.92 euros. Change &#36;50 into euros, and 230 euros into dollars.",
   "steps": [
    "50 \\times 0.92 = 46 \\text{ euros}",
    "230 \\div 0.92 = 250 \\text{ dollars}"
   ],
   "a": "46 \\text{ euros};\\ \\$250",
   "say": [
    "To change dollars into euros, multiply: fifty times nought point nine two is forty six euros.",
    "To go back into dollars, divide: two hundred and thirty divided by nought point nine two is two hundred and fifty dollars."
   ]
  },
  {
   "q": "A flight leaves London at 22 40 local time and takes 7 hours 15 minutes. Singapore is 8 hours ahead of London. Find the local time in Singapore when the flight lands.",
   "steps": [
    "22\\ 40 + 7 \\text{ h } 15 \\text{ min} = 05\\ 55 \\text{ (London time, next day)}",
    "05\\ 55 + 8 \\text{ h} = 13\\ 55"
   ],
   "a": "13\\ 55",
   "say": [
    "Add the flight time to the London time: twenty two forty plus seven hours fifteen minutes is five fifty five the next morning, London time.",
    "Singapore is eight hours ahead, so add eight hours: thirteen fifty five."
   ]
  }
 ]
});
