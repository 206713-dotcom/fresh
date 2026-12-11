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
  "2": [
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
 "hook": "Ratio compares quantities, and proportion scales them. Recipes, maps, exchange rates, speed and density are all the same idea underneath: a fixed relationship between two amounts.",
 "ideas": [
  "To share in a ratio, add the parts to find how many shares there are, find the size of one share, then multiply. Sharing sixty in the ratio two to three makes five shares of twelve each.",
  "The unitary method goes through one. Find the cost of one item, then multiply up to the number you want. It works for any direct proportion.",
  "Speed, density and pressure are all rates: one quantity divided by another. Write the formula in words first, then substitute, and keep the units with the numbers.",
  "Units must match before you divide. Seventy two kilometres an hour is seventy two thousand metres in three thousand six hundred seconds, which is twenty metres per second."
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
  }
 ]
});
