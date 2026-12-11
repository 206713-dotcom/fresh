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
 "hook": "Multiplying out a plus b to the power six by hand takes a page. The binomial expansion does it in one line, and it can pick out any single term you want without writing the others.",
 "ideas": [
  "In a plus b to the n, each term chooses a from some brackets and b from the rest. The number of ways to choose b from r of the n brackets is n C r, so the expansion is a to the n, plus n C one a to the n minus one b, and so on, down to b to the n.",
  "So the general term is n C r times a to the n minus r times b to the r. You can jump straight to any term by choosing r.",
  "For the term in x squared in two minus three x all to the fifth, take r equals two: five C two, times two cubed, times minus three x all squared. That is ten times eight times nine x squared: seven hundred and twenty x squared.",
  "For the term independent of x, find the power of x in the general term and set it to zero. In x plus two over x, all to the sixth, the power is six minus r minus r, so r is three, and the term is twenty times eight: one hundred and sixty."
 ]
});
