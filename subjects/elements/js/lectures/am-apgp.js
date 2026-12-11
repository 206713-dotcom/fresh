/* Elements lecture: am-apgp (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-apgp",
 "viz": [
  "bars",
  {
   "f": "24*0.5^(n-1)",
   "n": 6,
   "l": [
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "show": true
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "f": "2+3*(n-1)",
    "n": 7,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    "show": true
   }
  ]
 },
 "hook": "Some sequences grow by adding the same amount, others by multiplying by the same amount. Each kind has a formula for any term and for the sum, and geometric ones can even add up to a finite total forever.",
 "ideas": [
  "In an arithmetic progression you add d each time, so the nth term is a plus n minus one d. The sum of n terms is n over two times two a plus n minus one d, or n over two times the first plus the last term.",
  "In a geometric progression you multiply by r each time, so the nth term is a r to the n minus one, and the sum of n terms is a times one minus r to the n, over one minus r.",
  "When r is between minus one and one, the terms shrink towards zero, and the sum approaches a fixed number: a over one minus r. That is the sum to infinity.",
  "Most questions give you two facts. Each fact is an equation in a and d, or a and r: the third term is a plus two d, the seventh is a plus six d. Solve them together, then answer the question."
 ]
});
