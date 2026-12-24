/* Elements lecture: Ratio, proportion and rates (Cambridge IGCSE 0580, E1.11–E1.12). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-ratio",
 "viz": [
  "frac",
  {
   "n": 2,
   "d": 5
  }
 ],
 "iv": {
  "4": [
   "plot",
   {
    "f": [
     "20x"
    ],
    "x": [
     0,
     5
    ],
    "y": [
     0,
     110
    ],
    "sx": 1,
    "sy": 20,
    "xl": "t",
    "yl": "d",
    "pts": [
     [
      3,
      60,
      "60 m in 3 s"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to work with ratio, proportion and rates, the maths behind recipes, maps and speedometers. And by the end, you'll be able to share any amount in a ratio and switch between kilometres per hour and metres per second without a second thought. Here's a puzzle. You drive sixty kilometres at thirty kilometres an hour, then sixty more at sixty kilometres an hour. Is your average speed forty five? It feels like it should be. But it's actually forty, and by the end you'll see exactly why.",
 "ideas": [
  "What does a ratio actually tell you? It compares the sizes of quantities, part to part. To simplify it, divide every part by the same number, ideally their highest common factor. Twenty to thirty to forty all divide by ten, giving two to three to four. But watch the units. Fifty centimetres to two metres isn't fifty to two. Change them into the same units first: fifty to two hundred, which is one to four.",
  "So how do you share in a ratio? Add the parts to find how many equal shares there are. Then divide to find the size of one share, and multiply up. Sharing sixty in the ratio two to three makes five shares of twelve each. So the two parts are twenty four and thirty six. Check that they add back to sixty, and they do.",
  "The unitary method goes through one. If five pens cost three dollars forty, one pen costs sixty eight cents. Then eight pens cost eight times that, five dollars forty four. It works for any direct proportion, like scaling a recipe from four people to ten. Find the amount for one person, then multiply. And it's the same idea behind a map scale, which tells you the real distance for one unit on the map.",
  "Which pack is better value? You can't compare prices until the amounts match. So work out the cost of the same amount for each, like the price per hundred grams. Five hundred grams for two dollars forty is forty eight cents per hundred grams. Seven hundred and fifty grams for three dollars forty five is forty six cents per hundred grams. So the bigger pack is better value, but only just. Always say which one, and show the comparison that proves it.",
  "What do speed, density and pressure have in common? They're all rates, one quantity divided by another. Speed is distance divided by time, density is mass divided by volume, and pressure is force divided by area. Write the formula in words first, then substitute. And keep the units with the numbers, because the unit of the answer tells you which way round you divided.",
  "You meet rates all the time in everyday life. Pay is in dollars per hour, and water flows in litres per minute. A car's fuel consumption might be fifteen kilometres per litre. Population density is the number of people divided by the area, so people per square kilometre. The method never changes: divide, and read the units.",
  "Here's where a lot of marks are lost. The units must match before you divide. Seventy two kilometres an hour means seventy two thousand metres in three thousand six hundred seconds. Divide, and that's twenty metres per second. And remember, average speed is the total distance divided by the total time, not the average of the speeds. That's why the puzzle at the start gives forty, not forty five."
 ],
 "examples": [
  {
   "q": "Share 180 kg in the ratio $4 : 5$.",
   "steps": [
    "4 + 5 = 9 \\text{ parts}",
    "180 \\div 9 = 20 \\text{ kg per part}",
    "4 \\times 20 = 80,\\quad 5 \\times 20 = 100"
   ],
   "a": "80\\text{ kg and }100\\text{ kg}"
  },
  {
   "q": "A car travels $150$ km in $2$ hours $30$ minutes. Find its average speed in m/s.",
   "steps": [
    "2 \\text{ hours } 30 \\text{ minutes} = 2.5 \\text{ hours}",
    "\\text{speed} = \\dfrac{150}{2.5} = 60 \\text{ km/h}",
    "60 \\text{ km/h} = \\dfrac{60\\,000 \\text{ m}}{3600 \\text{ s}} = 16.7 \\text{ m/s}"
   ],
   "a": "16.7\\text{ m/s}"
  },
  {
   "q": "A metal block has mass $540$ g and volume $200$ cm$^3$. Find its density.",
   "steps": [
    "\\text{density} = \\dfrac{\\text{mass}}{\\text{volume}}",
    "= \\dfrac{540}{200} = 2.7 \\text{ g/cm}^3"
   ],
   "a": "2.7\\text{ g/cm}^3"
  },
  {
   "q": "A recipe for $4$ people uses $300$ g of flour. How much flour is needed for $10$ people?",
   "steps": [
    "\\text{for } 1 \\text{ person: } 300 \\div 4 = 75 \\text{ g}",
    "\\text{for } 10 \\text{ people: } 75 \\times 10 = 750 \\text{ g}"
   ],
   "a": "750\\text{ g}"
  },
  {
   "q": "Twelve workers build a wall in $10$ days. How long would $15$ workers take, working at the same rate?",
   "steps": [
    "12 \\times 10 = 120 \\text{ worker-days}",
    "120 \\div 15 = 8 \\text{ days}"
   ],
   "a": "8\\text{ days}"
  },
  {
   "q": "A car travels $60$ km at $30$ km/h, then another $60$ km at $60$ km/h. Find its average speed for the whole journey.",
   "steps": [
    "\\text{times: } 60 \\div 30 = 2 \\text{ h},\\quad 60 \\div 60 = 1 \\text{ h}",
    "\\text{average speed} = \\dfrac{120}{3} = 40 \\text{ km/h}, \\text{ not } 45"
   ],
   "a": "40\\text{ km/h}"
  },
  {
   "q": "Write $1.2\\text{ m} : 45\\text{ cm}$ in its simplest form.",
   "steps": [
    "1.2\\text{ m} = 120\\text{ cm}",
    "120 : 45",
    "\\div 15:\\ \\ 8 : 3"
   ],
   "a": "8 : 3",
   "say": [
    "First make the units match: one point two metres is one hundred and twenty centimetres.",
    "So the ratio is one hundred and twenty to forty five.",
    "Both divide by fifteen, their highest common factor, giving eight to three."
   ]
  },
  {
   "q": "Pack A holds $400$ g for $3.20$ dollars. Pack B holds $650$ g for $5.00$ dollars. Which pack is better value?",
   "steps": [
    "\\text{A: } 3.20 \\div 4 = 0.80 \\text{ per } 100\\text{ g}",
    "\\text{B: } 5.00 \\div 6.5 = 0.769\\ldots \\text{ per } 100\\text{ g}",
    "0.769 < 0.80"
   ],
   "a": "\\text{Pack B}",
   "say": [
    "Pack A has four lots of a hundred grams, so it costs eighty cents per hundred grams.",
    "Pack B has six and a half lots, so it costs about seventy seven cents per hundred grams.",
    "Pack B costs less for the same amount, so Pack B is better value."
   ]
  },
  {
   "q": "A town has a population of $84\\,000$ and an area of $35\\text{ km}^2$. Find its population density.",
   "steps": [
    "\\text{population density} = \\dfrac{\\text{population}}{\\text{area}}",
    "= \\dfrac{84\\,000}{35} = 2400"
   ],
   "a": "2400 \\text{ people per km}^2",
   "say": [
    "Population density is the population divided by the area.",
    "Eighty four thousand divided by thirty five is two thousand four hundred people per square kilometre."
   ]
  }
 ]
});
