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
 "iv": {
  "4": [
   "table",
   {
    "h": [
     "k",
     "1",
     "2",
     "3",
     "4"
    ],
    "r": [
     [
      "4ᵏ mod 7",
      "4",
      "2",
      "1",
      "4"
     ]
    ],
    "side": true,
    "hl": [
     [
      0,
      3
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to study whole numbers: how they divide, what they leave behind, and how to count with them. And by the end, you'll be able to find the remainder of a huge power in a few lines, and solve equations where only remainders matter. You use this every day without noticing. Every time you shop online, your card details are protected by codes built on remainders and prime numbers. And the key method here, the Euclidean algorithm, is more than two thousand years old: it's in Euclid's Elements.",
 "ideas": [
  "Let's start with something you've done since primary school: division with a remainder. Divide a by b, and you get a quotient q and a remainder r. So a equals q b plus r, where r is at least nought and less than b. That's the division theorem. And here's the important bit: q and r are unique. There's only one way to do it.",
  "So how do we find the highest common factor of two big numbers? The Euclidean algorithm. Divide the larger by the smaller, and keep the remainder. Then divide the smaller number by that remainder, and so on. Have a look at the table: each row's remainder moves up to be the next divisor. When the remainder hits zero, the last non-zero remainder is the H C F.",
  "Here's something surprising. You can always write the H C F as a combination of the two numbers: a x plus b y equals the H C F, for some integers x and y. That's Bézout's identity. To find x and y, run the Euclidean algorithm backwards. Start from the line that gives the H C F, and keep substituting the remainders from the lines above.",
  "Now congruences. a is congruent to b, mod n, means a and b leave the same remainder when you divide by n. Or, put another way, n divides a minus b. Think of a clock: fifteen hundred hours is three o'clock, because fifteen is congruent to three, mod twelve. And you can add and multiply congruences just like equations.",
  "Congruences behave really nicely. Every number is congruent to itself. If a is congruent to b, then b is congruent to a. And if a matches b, and b matches c, then a matches c. You can subtract them too. But the most useful is the power law: if a is congruent to b, then a to the k is congruent to b to the k. Have a look at the table: four cubed is congruent to one, mod seven, so the powers of four repeat every three steps.",
  "Fermat's little theorem gives a shortcut for primes. If p is prime and doesn't divide a, then a to the p minus one is congruent to one, mod p. So to find a big power mod p, split the index into multiples of p minus one, plus a bit left over. The multiples all become one. You don't need to prove it, but you do need to use it.",
  "Divisibility tests are quick checks that come from congruences. Ten is congruent to nought, mod two, five and ten, so only the last digit matters for those. A hundred is divisible by four, so for four, check the last two digits. Ten is congruent to one, mod three and nine, so add up the digits. For six, test for two and three. And here's the clever one: ten is congruent to minus one, mod eleven, so take the digits with alternating signs.",
  "So when can you solve a x congruent to b, mod n? Here's the rule: there's a solution exactly when the H C F of a and n divides b. If the H C F is one, a has an inverse, mod n. Use Bézout to find it: if a x plus n y equals one, then x is the inverse. Multiply both sides by it, and you're done. If the H C F is bigger than one but divides b, divide everything through by it first.",
  "Now counting. If a task has stages, multiply the numbers of choices at each stage. That's the multiplicative principle. If the cases are separate, add their counts. And sometimes it's quicker to count everything and subtract what you don't want. Here's a neat one: each element of a set is either in a subset or out of it, so a set of n elements has two to the n subsets.",
  "For arrangements, n different objects can be lined up in n factorial ways. If some are identical, divide by the factorial of each repeated group, because swapping identical objects doesn't make a new arrangement. And for selections, where order doesn't matter, use n choose r. When there's a restriction, split it into cases and handle each one separately.",
  "So when do you use n P r, and when n C r? Ask yourself: does the order matter? If you're picking a team, and positions don't matter, it's n C r. But if each player gets a particular position, the order counts, so it's n P r. That's n factorial over n minus r, factorial. And n P r is always r factorial times n C r."
 ],
 "trap": "A congruence a x congruent to b, mod n, has no solution when the H C F of a and n doesn't divide b. Check that before you hunt for an inverse.",
 "examples": [
  {
   "q": "Solve $7x \\equiv 3 \\pmod{12}$.",
   "steps": [
    "\\gcd(7, 12) = 1, \\text{ so there is a solution}",
    "12 = 1 \\times 7 + 5,\\quad 7 = 1 \\times 5 + 2,\\quad 5 = 2 \\times 2 + 1",
    "1 = 5 - 2 \\times 2 = 3 \\times 5 - 2 \\times 7 = 3 \\times 12 - 5 \\times 7",
    "7^{-1} \\equiv -5 \\equiv 7 \\pmod{12}",
    "x \\equiv 7 \\times 3 = 21 \\equiv 9 \\pmod{12}"
   ],
   "a": "x \\equiv 9 \\pmod{12}",
   "say": [
    "The H C F of seven and twelve is one, so there's a solution.",
    "Run the Euclidean algorithm.",
    "Work backwards to write one as a combination of twelve and seven.",
    "So minus five, which is seven, mod twelve, is the inverse of seven.",
    "Multiply three by the inverse: x is congruent to nine. Check: sixty three is five twelves plus three."
   ]
  },
  {
   "q": "Show that $6x \\equiv 4 \\pmod 9$ has no solutions, and solve $6x \\equiv 3 \\pmod 9$.",
   "steps": [
    "\\gcd(6, 9) = 3 \\text{ and } 3 \\nmid 4 \\text{, so no solutions}",
    "3 \\mid 3: \\ 6x \\equiv 3 \\pmod 9 \\Rightarrow 2x \\equiv 1 \\pmod 3",
    "x \\equiv 2 \\pmod 3",
    "x \\equiv 2,\\ 5 \\text{ or } 8 \\pmod 9"
   ],
   "a": "\\text{none};\\ x \\equiv 2, 5, 8 \\pmod 9",
   "say": [
    "The H C F of six and nine is three, which doesn't divide four, so there are no solutions.",
    "Three does divide three, so divide everything, including the modulus, by three.",
    "Two times two is four, which is one, mod three. So x is two, mod three.",
    "Back in mod nine, that's three solutions: two, five and eight."
   ]
  },
  {
   "q": "How many positive integers less than $1000$ contain the digit $3$ at least once?",
   "steps": [
    "\\text{Write } 0 \\text{ to } 999 \\text{ as three digits: } 10^3 = 1000 \\text{ strings}",
    "\\text{With no } 3: \\ 9 \\times 9 \\times 9 = 729",
    "\\text{With a } 3: \\ 1000 - 729 = 271 \\ (000 \\text{ has no } 3)"
   ],
   "a": "271",
   "say": [
    "Pad every number with leading zeros, so there are a thousand three-digit strings.",
    "Count the opposite: nine choices for each digit, so seven hundred and twenty nine with no three.",
    "Subtract: two hundred and seventy one. Zero isn't positive, but it has no three, so it doesn't change the count."
   ]
  },
  {
   "q": "A team of $11$ is chosen from a squad of $21$. How many ways are there (a) if positions do not matter, (b) if each player has a different position?",
   "steps": [
    "(a)\\ {}^{21}C_{11} = \\dfrac{21!}{11!\\,10!} = 352\\,716",
    "(b)\\ {}^{21}P_{11} = \\dfrac{21!}{10!} = 1.41 \\times 10^{13}"
   ],
   "a": "352\\,716;\\ 1.41 \\times 10^{13}",
   "say": [
    "Order doesn't matter, so it's twenty one choose eleven: three hundred and fifty two thousand, seven hundred and sixteen.",
    "Now positions matter, so it's twenty one P eleven: about one point four one times ten to the thirteen. That's eleven factorial times bigger."
   ]
  },
  {
   "q": "Find the least positive residue of $4^{20}$ modulo $7$.",
   "steps": [
    "4^3 = 64 = 9 \\times 7 + 1 \\Rightarrow 4^3 \\equiv 1 \\pmod 7",
    "4^{20} = \\left(4^3\\right)^6 \\times 4^2 \\equiv 1^6 \\times 16",
    "16 \\equiv 2 \\pmod 7"
   ],
   "a": "2",
   "say": [
    "Look for a power of four that's congruent to one: four cubed is sixty four, which is one more than sixty three.",
    "Split twenty into six lots of three, plus two, and use the power law.",
    "Sixteen leaves two when you divide by seven."
   ]
  },
  {
   "q": "Without dividing, show that $25828$ is divisible by $4$ and by $11$ but not by $3$.",
   "steps": [
    "\\text{Last two digits } 28 = 4 \\times 7 \\Rightarrow 4 \\mid 25828",
    "8 - 2 + 8 - 5 + 2 = 11 \\Rightarrow 11 \\mid 25828",
    "2 + 5 + 8 + 2 + 8 = 25 \\text{, not a multiple of } 3"
   ],
   "a": "25828 = 44 \\times 587",
   "say": [
    "The last two digits are twenty eight, a multiple of four.",
    "Take the digits from the right with alternating signs: eleven, so it's divisible by eleven.",
    "The digit sum is twenty five, which isn't a multiple of three."
   ]
  },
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
