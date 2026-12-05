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
 "hook": "Every measurement is rounded, so every measurement hides a range of possible true values. This lecture finds those ranges, the bounds, and shows how they combine when you add, subtract, multiply and divide.",
 "ideas": [
  "To estimate, round every number to one significant figure and work it out in your head. The estimate checks your calculator answer: if they are wildly different, something was typed wrongly.",
  "A measurement rounded to some unit can be up to half a unit away from the true value. Seven point three to one decimal place could be anything from seven point two five up to, but not including, seven point three five.",
  "For the biggest possible sum or product, use both upper bounds. For the biggest possible difference, take the largest first number and subtract the smallest second number.",
  "Division works the same way. To make a fraction as big as possible, make the top as big as it can be and the bottom as small as it can be."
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
  }
 ]
});
