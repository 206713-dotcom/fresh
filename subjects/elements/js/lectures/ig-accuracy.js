/* Elements lecture: Estimation and limits of accuracy (Cambridge IGCSE 0580, E1.9–E1.10). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-accuracy",
 "viz": [
  "line",
  {
   "a": 7.1,
   "b": 7.5,
   "step": 0.1,
   "seg": [
    7.25,
    7.35,
    true,
    false
   ],
   "m": [
    [
     "7.3",
     "7.3"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to work out how far a rounded measurement could be from the truth. We'll start with rounding and estimating. And by the end, you'll be able to find the largest and smallest possible values of a calculation built from rounded numbers. Think about a bridge with a sign saying the maximum height is three point five metres. If your lorry is three point five metres to the nearest ten centimetres, can you be sure it fits? It could really be as tall as three point five five metres, and that gap is exactly what this lesson is about.",
 "ideas": [
  "Let's start with rounding, because every bound comes from it. For decimal places, count digits after the decimal point. Three point four seven six two to two decimal places is three point four eight, because the next digit, six, rounds it up. For significant figures, start counting at the first digit that isn't zero. So nought point nought four nought seven two to three significant figures is nought point nought four nought seven. Notice that the zero between the four and the seven still counts, because we'd already started.",
  "So why estimate when you've got a calculator? Because an estimate tells you whether your answer is sensible. Round every number to one significant figure and work it out in your head. Have a look at forty eight point seven times three point one, all over nought point five two. That's about fifty times three, over nought point five, which is three hundred. If your calculator says three thousand, you know something was typed wrongly.",
  "How accurate should your final answer be? Unless the question tells you, give three significant figures. Money goes to the nearest cent, so four point eight on your calculator means four dollars eighty. And here's the important part. Keep every digit on your calculator until the very end, and round only the final answer. Rounding halfway through can push your answer outside the mark scheme.",
  "Now, every measurement is rounded, so it hides a range of true values. A length of seven point three centimetres, to one decimal place, could be anything from seven point two five up to seven point three five. But here's the subtle part. The upper bound is seven point three five, even though that value itself would round up to seven point four. That's why we write less than at the top end. The rule is half a unit of accuracy each way, so to the nearest metre, it's half a metre either side.",
  "What happens when you add or multiply rounded values? For the biggest possible sum or product, use both upper bounds. For the smallest, use both lower bounds. Subtraction is the twist. To make a difference as big as possible, take the biggest first number and subtract the smallest second number. So the upper bound of a minus b is the upper bound of a, minus the lower bound of b.",
  "Division works like subtraction. To make a fraction as big as possible, make the top as big as it can be and the bottom as small as it can be. To make it as small as possible, do the opposite. That's how you find the lower bound of a speed: the smallest distance divided by the largest time. So always ask yourself, which way does this number push the answer?"
 ],
 "examples": [
  {
   "q": "A length is $7.3$ cm, correct to 1 decimal place. Write down its bounds.",
   "steps": [
    "\\text{Half of } 0.1 \\text{ is } 0.05",
    "7.3 - 0.05 = 7.25,\\quad 7.3 + 0.05 = 7.35",
    "7.25 \\le l < 7.35"
   ],
   "a": "7.25 \\le l < 7.35"
  },
  {
   "q": "$a = 12$ and $b = 5$, both correct to the nearest whole number. Find the upper bound of $a - b$.",
   "steps": [
    "a_{\\max} = 12.5,\\quad b_{\\min} = 4.5",
    "(a - b)_{\\max} = a_{\\max} - b_{\\min}",
    "= 12.5 - 4.5 = 8"
   ],
   "a": "8"
  },
  {
   "q": "Estimate $\\dfrac{48.7 \\times 3.1}{0.52}$.",
   "steps": [
    "48.7 \\approx 50,\\quad 3.1 \\approx 3,\\quad 0.52 \\approx 0.5",
    "\\dfrac{50 \\times 3}{0.5} = \\dfrac{150}{0.5} = 300"
   ],
   "a": "300"
  },
  {
   "q": "Write $0.006\\,384\\,9$ correct to $3$ significant figures, and $5764$ correct to the nearest thousand.",
   "steps": [
    "\\text{first non-zero digit is } 6:\\ 0.006\\,38|49",
    "\\text{next digit } 4 < 5,\\ \\text{so } 0.00638",
    "5764:\\ \\text{between } 5000 \\text{ and } 6000,\\ \\text{hundreds digit } 7",
    "5764 \\approx 6000"
   ],
   "a": "0.00638 \\text{ and } 6000",
   "say": [
    "Start counting at the six, the first digit that isn't zero: six, three, eight.",
    "The next digit is four, which is less than five, so round down to nought point nought nought six three eight.",
    "Five thousand seven hundred and sixty four lies between five thousand and six thousand, and the hundreds digit is seven.",
    "Seven is five or more, so it rounds up to six thousand."
   ]
  },
  {
   "q": "A distance of $120$ m is measured to the nearest $10$ m, and the time taken is $15$ s to the nearest second. Find the lower bound of the average speed.",
   "steps": [
    "\\text{distance: } 115 \\le d < 125",
    "\\text{time: } 14.5 \\le t < 15.5",
    "\\text{lowest speed} = \\dfrac{\\text{lower bound of } d}{\\text{upper bound of } t}",
    "= \\dfrac{115}{15.5} = 7.419\\ldots"
   ],
   "a": "7.42\\text{ m/s}",
   "say": [
    "To the nearest ten metres, the distance is at least one hundred and fifteen and less than one hundred and twenty five.",
    "To the nearest second, the time is from fourteen point five up to fifteen point five.",
    "The slowest speed uses the smallest distance and the largest time.",
    "One hundred and fifteen divided by fifteen point five is seven point four one nine, so seven point four two metres per second to three significant figures."
   ]
  }
 ]
});
