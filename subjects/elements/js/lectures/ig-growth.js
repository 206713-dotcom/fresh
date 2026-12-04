/* Elements lecture: Exponential growth and decay (Cambridge IGCSE 0580, E1.17). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-growth",
 "viz": [
  "plot",
  {
   "f": [
    "100*1.08^x",
    "100*0.85^x"
   ],
   "x": [
    0,
    10
   ],
   "y": [
    0,
    230
   ],
   "sx": 2,
   "sy": 50,
   "xl": "n",
   "yl": "A"
  }
 ],
 "hook": "Money in a savings account, a growing population and a cooling cup of tea all change by a percentage each step. Repeating the same multiplier again and again is exponential growth or decay.",
 "ideas": [
  "After n years of growth at r percent, the amount is the starting value times the multiplier to the power n. For decay, the multiplier is less than one.",
  "Read the percentage straight from the multiplier. Times one point nought three five is growth of three and a half percent each step. Times nought point eight five is a fall of fifteen percent.",
  "To find when a value first passes a target, try whole numbers of years, one after another, and stop at the first one that goes past it. Show the value just before and just after.",
  "The half-life of a decaying quantity is how long it takes to halve. After three half-lives, one eighth is left, because a half times a half times a half is an eighth."
 ],
 "examples": [
  {
   "q": "A car worth $12\\,000$ loses $15\\%$ of its value each year. Find its value after $3$ years.",
   "steps": [
    "\\text{multiplier} = 1 - 0.15 = 0.85",
    "12\\,000 \\times 0.85^3 = 7369.50"
   ],
   "a": "7369.50"
  },
  {
   "q": "A population of $5000$ grows by $4\\%$ a year. After how many whole years does it first exceed $6000$?",
   "steps": [
    "5000 \\times 1.04^4 = 5849.29",
    "5000 \\times 1.04^5 = 6083.26",
    "\\text{It first exceeds } 6000 \\text{ after } 5 \\text{ years}"
   ],
   "a": "5\\text{ years}"
  },
  {
   "q": "A substance has a half-life of $8$ days. What fraction of it remains after $24$ days?",
   "steps": [
    "24 \\div 8 = 3 \\text{ half-lives}",
    "\\left(\\tfrac12\\right)^3 = \\tfrac18"
   ],
   "a": "\\tfrac18"
  },
  {
   "q": "A house is bought for $200\\,000$ dollars, and its value rises by $5\\%$ a year. Find its value after $4$ years.",
   "steps": [
    "\\text{multiplier} = 1.05",
    "200\\,000 \\times 1.05^4 = 243\\,101.25"
   ],
   "a": "243\\,101.25\\text{ dollars}"
  },
  {
   "q": "$2000$ is invested at $3\\%$ a year compound interest. Find the interest earned in $5$ years.",
   "steps": [
    "2000 \\times 1.03^5 = 2318.55",
    "\\text{interest} = 2318.55 - 2000 = 318.55"
   ],
   "a": "318.55"
  },
  {
   "q": "Find the simple interest on $1500$ at $4\\%$ a year for $3$ years, and compare it with compound interest.",
   "steps": [
    "\\text{simple: } 1500 \\times 0.04 \\times 3 = 180",
    "\\text{compound: } 1500 \\times 1.04^3 - 1500 = 187.30",
    "\\text{Compound interest also earns interest on the interest}"
   ],
   "a": "180"
  }
 ]
});
