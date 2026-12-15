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
 "hook": "So today, we're going to master percentages, the maths of prices, pay and savings. And by the end, you'll be able to find an original price after a sale, and work out what savings are worth after years of compound interest. Here's a quick test. A jacket's price goes up by twenty percent, then the new price drops by twenty percent. Is it back where it started? Most people say yes. It isn't, and once you see the multiplier method, you'll never be fooled by that again.",
 "ideas": [
  "Let's start with the basics. Percent means out of a hundred, so thirty five percent is nought point three five. To find thirty five percent of eighty, just multiply: nought point three five times eighty is twenty eight. Going the other way, to write eighteen as a percentage of seventy two, divide eighteen by seventy two, then multiply by a hundred. That's twenty five percent. Notice that the number after the words out of always goes on the bottom.",
  "Here's the fastest tool for percentage changes: a single multiplier. To increase by twelve percent, you keep the whole hundred percent and add twelve, so you multiply by one point one two. To decrease by twelve percent, you keep eighty eight percent, so you multiply by nought point eight eight. And here's the surprising part. A rise of twenty percent, then a fall of twenty percent, doesn't bring you back to the start. One point two times nought point eight is nought point nine six, so you've lost four percent.",
  "How do you work out a percentage change? Find the change, divide it by the original amount, and multiply by a hundred. Always divide by the original, the value before the change, not the new value. If a price goes from fifty to sixty, the change is ten, and ten out of fifty is twenty percent. But if it then falls back from sixty to fifty, that's only a sixteen point seven percent fall.",
  "Shops talk in percentages all the time. Profit is how much more you sell something for than it cost you, and the percentage profit is that profit as a percentage of the cost price. Buy at forty, sell at fifty, and the profit is ten, which is twenty five percent of forty. A discount is just a percentage decrease. And a deposit is the part you pay up front, often a percentage of the full price, with the rest paid later.",
  "In a reverse percentage question you know the value after the change, and you want the original. The trap is to take the percentage off the new value. Instead, divide by the multiplier to undo it. If the price after a twenty percent rise is ninety six, the original was ninety six divided by one point two, which is eighty. Check it: twenty percent of eighty is sixteen, and eighty plus sixteen is ninety six.",
  "So what's the difference between simple and compound interest? Simple interest is the same amount every year: the principal times the rate times the number of years, divided by a hundred. Compound interest is added to the balance, so next year you earn interest on the interest as well. That's why compound interest uses a power: the principal times the multiplier to the power of the number of years. Over a long time, the gap between the two gets surprisingly large.",
  "Your calculator is a great tool, but only if you use it well. Keep the full value on the screen, or in the memory, and round only the final answer. Then read the display in context. In money, four point eight means four dollars eighty. And here's one that catches people out. Three point two five hours is not three hours twenty five minutes. It's three and a quarter hours, which is three hours fifteen minutes.",
  "To change minutes into hours, divide by sixty, so forty five minutes is nought point seven five of an hour. That makes two hours forty five minutes equal to two point seven five hours. With money, an exchange rate tells you how much of one currency you get for one unit of another. Multiply by the rate to go one way, and divide by it to come back. Then do a quick sense check: should you end up with more units, or fewer?",
  "On the twenty four hour clock, three fifteen in the afternoon is written fifteen fifteen, and three fifteen in the morning is nought three fifteen. To find the length of a journey, count up in steps: to the next hour, then whole hours, then the minutes left over. Time zones add one more step. Work out the arrival time in the departure city's time first. Then add or subtract the time difference to get the local time, and watch for the date changing at midnight."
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
  },
  {
   "q": "Express $45$ minutes as a percentage of $2$ hours.",
   "steps": [
    "2 \\text{ hours} = 120 \\text{ minutes}",
    "\\dfrac{45}{120} \\times 100\\% = 37.5\\%"
   ],
   "a": "37.5\\%",
   "say": [
    "Use the same units: two hours is one hundred and twenty minutes.",
    "Forty five out of one hundred and twenty, times a hundred, is thirty seven point five percent."
   ]
  },
  {
   "q": "A trader buys a bike for $240$ dollars and sells it for $282$ dollars. Find the percentage profit.",
   "steps": [
    "\\text{profit} = 282 - 240 = 42",
    "\\dfrac{42}{240} \\times 100\\% = 17.5\\%"
   ],
   "a": "17.5\\%",
   "say": [
    "The profit is two hundred and eighty two, take away two hundred and forty, which is forty two.",
    "Divide by the cost price, two hundred and forty, and multiply by a hundred: seventeen point five percent."
   ]
  },
  {
   "q": "A flight leaves City A at 22 40 local time and takes $7$ hours $35$ minutes. City B is $4$ hours ahead of City A. Find the local time in City B when the flight lands.",
   "steps": [
    "22\\,40 + 7\\text{ h} = 05\\,40 \\text{ (next day)}",
    "05\\,40 + 35\\text{ min} = 06\\,15 \\text{ in City A's time}",
    "06\\,15 + 4\\text{ h} = 10\\,15"
   ],
   "a": "10\\,15 \\text{ the next day}",
   "say": [
    "Add the seven hours first: twenty two forty becomes nought five forty, on the next day.",
    "Then the thirty five minutes takes it to nought six fifteen, still in City A's time.",
    "City B is four hours ahead, so the local time there is ten fifteen the next morning."
   ]
  }
 ]
});
