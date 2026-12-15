/* Elements lecture: Groups (Pearson Edexcel 9FM0, Further Pure 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-groups",
 "viz": [
  "table",
  {
   "h": [
    "+₄",
    "0",
    "1",
    "2",
    "3"
   ],
   "r": [
    [
     "0",
     "0",
     "1",
     "2",
     "3"
    ],
    [
     "1",
     "1",
     "2",
     "3",
     "0"
    ],
    [
     "2",
     "2",
     "3",
     "0",
     "1"
    ],
    [
     "3",
     "3",
     "0",
     "1",
     "2"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     1
    ],
    [
     1,
     4
    ],
    [
     2,
     3
    ],
    [
     3,
     2
    ]
   ]
  }
 ],
 "iv": {
  "6": [
   "argand",
   {
    "roots": 4,
    "rr": 2.4
   }
  ]
 },
 "hook": "So today, we're going to find the structure hiding inside lots of different bits of maths. And by the end, you'll be able to tell when two sets that look completely different actually behave in exactly the same way. Think about rotating a square, adding hours on a clock, and multiplying by i. They seem unrelated, but they follow the same rules. A young French mathematician, Évariste Galois, used this idea around 1830 to explain why some equations can't be solved with a formula. He was killed in a duel at just twenty.",
 "ideas": [
  "So what makes a set a group? Four things. Closure: combining any two elements gives another element of the set. Associativity: brackets don't matter, so a b, then c, is a, then b c. An identity: an element that changes nothing. And inverses: every element has a partner that combines with it to give the identity.",
  "First, what's a binary operation? It's just a rule that takes two elements and gives you one back, like adding or multiplying. A Cayley table shows every possible result. Have a look at the table for adding mod four. Every element appears exactly once in each row, and once in each column. That's always true for a group, and it's called a Latin square. If a row has a repeat, it isn't a group.",
  "Groups turn up everywhere. The symmetries of a shape form a group, where you combine them by doing one after another. Non-singular matrices form a group under multiplication. Integers mod n form a group under addition. If p is prime, the numbers one up to p minus one form a group under multiplication, mod p. And permutations, ways of shuffling things, form a group under composition.",
  "Now a couple of words. The order of a group is just how many elements it has. The order of an element g is the smallest number of times you combine g with itself to get back to the identity. For example, in adding mod six, two has order three, because two plus two plus two is six, which is nought. Here's a twist: the identity always has order one.",
  "So what's a subgroup? It's a smaller group sitting inside a bigger one, using the same operation. To check, you don't need everything again. Associativity comes for free from the big group. So just check closure, that the identity is in there, and that each element's inverse is in there too.",
  "Here's a powerful result, Lagrange's theorem. The order of a subgroup always divides the order of the group. So a group of order ten can only have subgroups of order one, two, five or ten. And since each element generates a subgroup, the order of any element divides the order of the group too. It rules out lots of possibilities straight away.",
  "A cyclic group is one where a single element generates everything. Keep combining that element with itself, and you visit every element of the group. Have a look at the fourth roots of unity: i, then i squared, i cubed, i to the four. You go all the way round and back to one. So i generates the group, and so does minus i.",
  "So when are two groups the same? When they're isomorphic. That means there's a one-to-one matching between their elements that keeps the operation. Combine two elements and then match, or match and then combine: you get the same answer. The labels are different, but the Cayley tables have exactly the same pattern.",
  "And how do you show two groups aren't isomorphic? You only need one difference. Isomorphisms keep the order of every element. So count how many elements of each order there are in each group. If one group has an element of order four, and the other doesn't, they can't be isomorphic."
 ],
 "trap": "Lagrange's theorem works one way only. The order of a subgroup must divide the order of the group, but a divisor doesn't guarantee a subgroup of that order.",
 "examples": [
  {
   "q": "Show that $\\{1, 2, 3, 4\\}$ under multiplication modulo $5$ is a cyclic group, and find a generator.",
   "steps": [
    "\\text{Cayley table rows: } 1, 2, 3, 4;\\ \\ 2, 4, 1, 3;\\ \\ 3, 1, 4, 2;\\ \\ 4, 3, 2, 1",
    "\\text{Closed; identity } 1;\\ 2 \\text{ and } 3 \\text{ are inverses},\\ 4 \\text{ is self-inverse; associative}",
    "2^1 = 2,\\ 2^2 = 4,\\ 2^3 \\equiv 3,\\ 2^4 \\equiv 1",
    "2 \\text{ generates the group (so does } 3)"
   ],
   "a": "\\text{cyclic, generated by } 2",
   "say": [
    "Write out the Cayley table. Every product is in the set.",
    "One is the identity, two and three are inverses, and four is its own inverse. Multiplication is associative.",
    "Now take powers of two: two, four, three, one.",
    "Two visits every element, so it generates the group. Three does too."
   ]
  },
  {
   "q": "$G$ is $\\{1, 2, 3, 4\\}$ under multiplication modulo $5$, and $H$ is $\\{1, 3, 5, 7\\}$ under multiplication modulo $8$. Show that $G$ and $H$ are not isomorphic.",
   "steps": [
    "\\text{In } H: \\ 3^2 = 9 \\equiv 1,\\ 5^2 = 25 \\equiv 1,\\ 7^2 = 49 \\equiv 1",
    "\\text{Every element of } H \\text{ except } 1 \\text{ has order } 2",
    "\\text{In } G, \\ 2 \\text{ has order } 4",
    "\\text{Isomorphisms keep orders, so } G \\not\\cong H"
   ],
   "a": "\\text{not isomorphic}",
   "say": [
    "Square each element of H, mod eight: they all give one.",
    "So every element of H, apart from the identity, has order two.",
    "But in G, two has order four.",
    "An isomorphism keeps the order of each element, so they can't be isomorphic."
   ]
  },
  {
   "q": "Find all the subgroups of $\\{0, 1, 2, 3, 4, 5\\}$ under addition modulo $6$.",
   "steps": [
    "\\text{Lagrange: orders } 1,\\ 2,\\ 3 \\text{ or } 6",
    "\\{0\\},\\quad \\{0, 3\\},\\quad \\{0, 2, 4\\},\\quad \\text{the whole group}"
   ],
   "a": "\\{0\\},\\ \\{0, 3\\},\\ \\{0, 2, 4\\},\\ \\text{the group}",
   "say": [
    "By Lagrange, a subgroup has order one, two, three or six.",
    "Three has order two, and two has order three. That gives the two proper subgroups, along with the trivial one and the whole group."
   ]
  },
  {
   "q": "Find the order of the permutation $p = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 2 & 3 & 4 & 1 \\end{pmatrix}$.",
   "steps": [
    "p^2 = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 3 & 4 & 1 & 2 \\end{pmatrix}",
    "p^3 = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 4 & 1 & 2 & 3 \\end{pmatrix}",
    "p^4 = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 1 & 2 & 3 & 4 \\end{pmatrix} = e"
   ],
   "a": "4",
   "say": [
    "Apply p twice: one goes to two, then to three.",
    "Three times: one goes to four.",
    "Four times, everything is back where it started. So p has order four."
   ]
  },
  {
   "q": "Show that $\\{1, -1, i, -i\\}$ is a group under multiplication.",
   "steps": [
    "\\text{Closure: every product of two elements is in the set}",
    "\\text{Identity } 1;\\ 1 \\text{ and } -1 \\text{ are self-inverse, and } i \\text{ and } -i \\text{ are inverses}",
    "\\text{Multiplication of complex numbers is associative}"
   ],
   "a": "\\text{a group of order } 4"
  },
  {
   "q": "Find the order of each element of $\\{0, 1, 2, 3, 4, 5\\}$ under addition modulo $6$.",
   "steps": [
    "0 \\text{ has order } 1",
    "1 \\text{ and } 5 \\text{ have order } 6;\\quad 2 \\text{ and } 4 \\text{ have order } 3",
    "3 \\text{ has order } 2"
   ],
   "a": "1,\\ 6,\\ 3,\\ 2,\\ 3,\\ 6"
  },
  {
   "q": "A group has order $10$. What orders can its subgroups have?",
   "steps": [
    "\\text{Lagrange: the order of a subgroup divides } 10",
    "1,\\ 2,\\ 5 \\text{ or } 10"
   ],
   "a": "1,\\ 2,\\ 5,\\ 10"
  }
 ]
});
