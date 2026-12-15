/* Elements lecture: am-binom (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-binom",
 "viz": [
  "bars",
  {
   "v": [
    1,
    6,
    15,
    20,
    15,
    6,
    1
   ],
   "l": [
    "a⁶",
    "a⁵b",
    "a⁴b²",
    "a³b³",
    "a²b⁴",
    "ab⁵",
    "b⁶"
   ],
   "show": true,
   "hl": 3
  }
 ],
 "hook": "So today, we're going to expand brackets raised to big powers, without multiplying them out by hand. And by the end, you'll be able to expand any binomial, and find one particular term or coefficient straight away. The numbers we need form a famous pattern. Blaise Pascal wrote a whole book about it in the 1650s, but Chinese mathematicians like Yang Hui had drawn the same triangle centuries earlier. Have a look at the bars on the board. Those are the coefficients for a power of six, rising to the middle and falling again.",
 "ideas": [
  "So what does a plus b, all to the n, look like when you expand it? Every term has a power of a and a power of b. The power of a starts at n and counts down. The power of b starts at zero and counts up. And in each term the two powers add up to n. In front of each one sits a coefficient, n C r.",
  "Where do the coefficients come from? Pascal's triangle: each number is the sum of the two above it. Or use n C r on your calculator. But here's where marks go. You must simplify every term fully. For one plus two x, to the four, it's one, plus eight x, plus twenty four x squared, plus thirty two x cubed, plus sixteen x to the four. Every power of two has been worked out.",
  "What if you only want one term? You don't need the whole expansion. The general term is n C r, times a to the n minus r, times b to the r. Choose r to get the power you want. That's the whole method for finding a single term.",
  "Let's try it. In two minus three x, to the five, find the x squared term. So r is two. That's five C two, times two cubed, times minus three x, all squared. Here's the trap: the minus sign and the three are both squared, so it's plus nine x squared. Ten times eight times nine is seven hundred and twenty.",
  "What about the term independent of x? That's the term with no x at all, just a number. In x plus two over x, to the six, the general term has x to the six minus r, times one over x to the r. So the total power is six minus two r. Set that to zero, and r is three. The term is six C three times two cubed, which is one hundred and sixty.",
  "Now a harder one that exam papers love. Find the x squared coefficient in one plus three x, times two minus x, to the five. Expand the power just up to x squared: thirty two, minus eighty x, plus eighty x squared. Now, which pairs make x squared? One times eighty x squared, and three x times minus eighty x. Add them up: eighty minus two hundred and forty is minus one hundred and sixty."
 ],
 "examples": [
  {
   "q": "Expand $(1 + 2x)^4$, simplifying each coefficient.",
   "steps": [
    "1 + 4(2x) + 6(2x)^2 + 4(2x)^3 + (2x)^4",
    "= 1 + 8x + 6(4x^2) + 4(8x^3) + 16x^4"
   ],
   "a": "1 + 8x + 24x^2 + 32x^3 + 16x^4",
   "say": [
    "First, use the row one, four, six, four, one from Pascal's triangle.",
    "Then raise two x to each power, and multiply out."
   ]
  },
  {
   "q": "Find the coefficient of $x^2$ when $(2 - x)^5$ is expanded and multiplied by $(1 + 3x)$.",
   "steps": [
    "(2 - x)^5 = 32 - 80x + 80x^2 - \\dots",
    "x^2:\\ 1 \\times 80x^2 + 3x \\times (-80x)",
    "80 - 240"
   ],
   "a": "-160",
   "say": [
    "First, expand two minus x, to the five, up to x squared.",
    "Then pick the pairs that make x squared.",
    "Add the coefficients."
   ]
  },
  {
   "q": "Find the term independent of $x$ in the expansion of $\\left(x^2 + \\frac{2}{x}\\right)^6$.",
   "steps": [
    "{}^6C_r (x^2)^{6 - r}\\left(\\tfrac2x\\right)^r = {}^6C_r\\, 2^r x^{12 - 3r}",
    "12 - 3r = 0 \\Rightarrow r = 4",
    "{}^6C_4 \\times 2^4 = 15 \\times 16"
   ],
   "a": "240",
   "say": [
    "First, write the general term and collect the powers of x: twelve minus three r.",
    "Set that to zero, so r is four.",
    "Then six C four is fifteen, and two to the four is sixteen."
   ]
  }
 ]
});
