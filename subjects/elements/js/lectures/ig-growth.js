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
 "hook": "So today, we're going to look at things that grow or shrink by the same percentage, again and again. And by the end, you'll be able to predict the value of a car after five years, or the size of a population after ten. There's an old story about a king who offered one grain of rice on the first square of a chessboard, two on the next, then four, doubling every square. It sounds tiny. But by the last square there'd be far more rice than the whole world grows in a year. That's exponential growth: repeated multiplying, not repeated adding.",
 "ideas": [
  "So how do we model growth of r percent a year? Each year, the amount is multiplied by the same number, one plus r over a hundred. After n years you've multiplied by it n times, so the amount is the starting value times the multiplier to the power n. For decay, the multiplier is less than one: one minus r over a hundred. Have a look at the two curves on the board. One climbs faster and faster, while the other falls more and more slowly and never quite reaches zero.",
  "The multiplier tells you everything. Times one point nought three five is growth of three point five percent each step. Times nought point eight five is a fall of fifteen percent, because you keep eighty five percent each time. So when you see a formula like two thousand times nought point nine to the power t, you know straight away it's losing ten percent a year. And the number in front is the starting value, when t is zero.",
  "When does the value first pass a target? Without logarithms, the method is to try whole numbers of years. Work out the value after each year, one after another, and stop at the first one that goes past the target. Show the value just before and just after, because that's your evidence. For example, five thousand growing at four percent a year passes six thousand after five years, not four.",
  "What's a half-life? It's the time a decaying quantity takes to halve, and radioactive substances are the classic example. After one half-life, half is left. After two, a quarter, and after three, one eighth, because a half times a half times a half is an eighth. Notice that it never actually reaches zero. It just keeps on halving."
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
