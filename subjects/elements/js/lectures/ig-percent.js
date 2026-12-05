/* Elements lecture: Percentages, calculators, time and money (Cambridge IGCSE 0580, E1.13–E1.16). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-percent",
 "viz": [
  "bars",
  {
   "v": [
    80,
    96,
    76.8
   ],
   "l": [
    "start",
    "after +20%",
    "then −20%"
   ],
   "show": true
  }
 ],
 "hook": "Percentages are fractions out of a hundred, and the fastest way to use them is with a single multiplier. This lecture covers increases, decreases, reverse percentages and interest, plus the time and money questions that sit alongside them.",
 "ideas": [
  "To increase by a percentage, multiply by one plus that percentage as a decimal. A rise of twelve percent is times one point one two. A fall of twelve percent is times nought point eight eight.",
  "Percentage change is the change divided by the original amount, times one hundred. Always divide by the original, not by the new value.",
  "In a reverse percentage question you know the value after the change. Divide by the multiplier to undo it. If a price after a twenty percent rise is ninety six, the original was ninety six divided by one point two, which is eighty.",
  "Simple interest is the same amount every year. Compound interest is added to the balance, so next year earns interest on the interest. That is why compound interest uses a power.",
  "With time, convert minutes to hours by dividing by sixty: forty five minutes is nought point seven five of an hour. With money, multiply by the exchange rate to go one way and divide to come back."
 ],
 "examples": [
  {
   "q": "A price rises by $15\\%$ to $92$. Find the original price.",
   "steps": [
    "\\text{multiplier} = 1 + 0.15 = 1.15",
    "\\text{original} = 92 \\div 1.15 = 80"
   ],
   "a": "80"
  },
  {
   "q": "Find the compound interest on $2000$ at $3\\%$ a year for $4$ years.",
   "steps": [
    "2000 \\times 1.03^4 = 2251.02",
    "\\text{interest} = 2251.02 - 2000 = 251.02"
   ],
   "a": "251.02"
  },
  {
   "q": "A train leaves at 09:47 and arrives at 13:12. How long is the journey?",
   "steps": [
    "09{:}47 \\to 10{:}00 \\text{ is } 13 \\text{ minutes}",
    "10{:}00 \\to 13{:}12 \\text{ is } 3 \\text{ hours } 12 \\text{ minutes}",
    "\\text{Total: } 3 \\text{ hours } 25 \\text{ minutes}"
   ],
   "a": "3\\text{ hours }25\\text{ minutes}"
  }
 ]
});
