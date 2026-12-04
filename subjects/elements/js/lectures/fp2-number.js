/* Elements lecture: Number theory (Pearson Edexcel 9FM0, Further Pure 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-number",
 "viz": [
  "table",
  {
   "h": [
    "a",
    "b",
    "a mod b"
   ],
   "r": [
    [
     "252",
     "198",
     "54"
    ],
    [
     "198",
     "54",
     "36"
    ],
    [
     "54",
     "36",
     "18"
    ],
    [
     "36",
     "18",
     "0"
    ]
   ],
   "hl": [
    [
     3,
     1
    ]
   ]
  }
 ],
 "hook": "Number theory studies the whole numbers themselves: divisibility, remainders and primes. This lecture uses Euclid’s ancient algorithm, modular arithmetic and Fermat’s little theorem, plus the counting principles behind combinatorics.",
 "ideas": [
  "The Euclidean algorithm finds the highest common factor by repeated division: the gcd of a and b equals the gcd of b and the remainder. Stop when the remainder is zero; the last non-zero remainder is the answer.",
  "Bézout’s identity says the gcd can be written as a x plus b y for some integers x and y. Find them by working back up the steps of the Euclidean algorithm.",
  "a is congruent to b modulo n when n divides a minus b: they leave the same remainder. Congruences can be added and multiplied like equations.",
  "Fermat’s little theorem: if p is prime and does not divide a, then a to the p minus one is congruent to one modulo p. It makes huge powers easy to reduce.",
  "For counting, n factorial counts arrangements of n different things, and n choose r counts selections. Divide by factorials for repeated items, and handle restrictions case by case."
 ],
 "examples": [
  {
   "q": "Use the Euclidean algorithm to find $\\gcd(252, 198)$.",
   "steps": [
    "252 = 1 \\times 198 + 54",
    "198 = 3 \\times 54 + 36",
    "54 = 1 \\times 36 + 18",
    "36 = 2 \\times 18 + 0 \\Rightarrow \\gcd = 18"
   ],
   "a": "18"
  },
  {
   "q": "Find integers $x$ and $y$ with $252x + 198y = 18$.",
   "steps": [
    "18 = 54 - 36 = 54 - (198 - 3 \\times 54) = 4 \\times 54 - 198",
    "= 4(252 - 198) - 198 = 4 \\times 252 - 5 \\times 198",
    "x = 4,\\ y = -5"
   ],
   "a": "x = 4,\\ y = -5"
  },
  {
   "q": "Find the remainder when $3^{100}$ is divided by $7$.",
   "steps": [
    "3^6 \\equiv 1 \\pmod 7 \\text{ (Fermat)}",
    "3^{100} = (3^6)^{16} \\times 3^4 \\equiv 3^4 = 81",
    "81 \\equiv 4 \\pmod 7"
   ],
   "a": "4"
  },
  {
   "q": "How many different arrangements are there of the letters of the word LETTER?",
   "steps": [
    "6 \\text{ letters, with two Es and two Ts}",
    "\\dfrac{6!}{2!\\,2!} = \\dfrac{720}{4} = 180"
   ],
   "a": "180"
  }
 ]
});
