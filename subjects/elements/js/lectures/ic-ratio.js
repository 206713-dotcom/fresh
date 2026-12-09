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
 "hook": "Ratio compares amounts, and proportion scales them up or down. Recipes, maps, exchange rates, wages and speed all follow the same idea: find the value of one part or one unit, then multiply. This lesson covers simplifying and sharing in a ratio, recipes, map scales, best buys, rates and average speed.",
 "ideas": [
  "A ratio is simplified like a fraction: divide every part by the same number. Twenty to thirty to forty simplifies to two to three to four. If the parts have units, make the units the same first, so forty five minutes to two hours becomes forty five to one hundred and twenty, which is three to eight.",
  "To share in a ratio, add the parts to find how many shares there are, find the size of one share, then multiply. Sixty dollars shared in the ratio two to three makes five shares of twelve dollars, so the amounts are twenty four and thirty six dollars.",
  "For proportion, go through one. If a recipe for four people uses three hundred grams of flour, one person needs seventy five grams, so ten people need seven hundred and fifty grams. A map scale of one to fifty thousand means one centimetre on the map is fifty thousand centimetres, or half a kilometre, on the ground. For best value, work out the cost of the same amount of each pack.",
  "A rate tells you how much of one thing for each one of another: dollars per hour, euros per dollar, litres per minute, kilometres per litre. Density is mass divided by volume and pressure is force divided by area. The question gives you those formulas, so substitute carefully and keep the units.",
  "Average speed is the total distance divided by the total time. You must change minutes into hours first. Three hours forty five minutes is three point seven five hours, so forty five kilometres in that time is an average speed of twelve kilometres per hour."
 ],
 "examples": [
  {
   "q": "Write $20 : 30 : 40$ in its simplest form.",
   "steps": [
    "\\text{divide each part by } 10",
    "2 : 3 : 4"
   ],
   "a": "2 : 3 : 4"
  },
  {
   "q": "Share &#36;60 in the ratio $2 : 3$.",
   "steps": [
    "2 + 3 = 5 \\text{ parts}",
    "60 \\div 5 = 12",
    "2 \\times 12 = 24,\\quad 3 \\times 12 = 36"
   ],
   "a": "\\$24 \\text{ and } \\$36"
  },
  {
   "q": "The scale of a map is $1 : 50\\,000$. Two towns are $6$ cm apart on the map. How far apart are they in km?",
   "steps": [
    "6 \\times 50\\,000 = 300\\,000 \\text{ cm}",
    "300\\,000 \\text{ cm} = 3000 \\text{ m} = 3 \\text{ km}"
   ],
   "a": "3 \\text{ km}"
  },
  {
   "q": "A 500 g bag costs &#36;2.60 and a 750 g bag costs &#36;3.75. Which is better value?",
   "steps": [
    "2.60 \\div 5 = 0.52 \\text{ per 100 g}",
    "3.75 \\div 7.5 = 0.50 \\text{ per 100 g}",
    "\\text{the 750 g bag is cheaper per 100 g}"
   ],
   "a": "\\text{the 750 g bag}"
  },
  {
   "q": "A block has mass $540$ g and volume $200$ cm$^3$. Using $\\text{density} = \\dfrac{\\text{mass}}{\\text{volume}}$, find its density.",
   "steps": [
    "\\text{density} = \\dfrac{540}{200}",
    "= 2.7 \\text{ g/cm}^3"
   ],
   "a": "2.7 \\text{ g/cm}^3"
  },
  {
   "q": "A cyclist travels $45$ km in $3$ hours $45$ minutes. Find the average speed.",
   "steps": [
    "45 \\text{ min} = \\tfrac{45}{60} = 0.75 \\text{ h}",
    "3 \\text{ h } 45 \\text{ min} = 3.75 \\text{ h}",
    "45 \\div 3.75 = 12 \\text{ km/h}"
   ],
   "a": "12 \\text{ km/h}"
  }
 ]
});
