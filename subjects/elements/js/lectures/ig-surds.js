/* Elements lecture: Surds (Cambridge IGCSE 0580, E1.18). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-surds",
 "viz": [
  "tri",
  {
   "p": [
    [
     0,
     0
    ],
    [
     6,
     0
    ],
    [
     6,
     6
    ]
   ],
   "s": [
    "6",
    "6",
    "6√2"
   ],
   "right": 1
  }
 ],
 "hook": "So today, we're going to work with surds, square roots that don't come out exactly. And by the end, you'll be able to simplify them, multiply out brackets with them, and clear them from the bottom of a fraction. Have a look at the triangle on the board. It's half of a square with sides of six, so its long side is six root two. As a decimal that's eight point four eight five, and the digits never end. But six root two is exact, and that's why exam questions ask for it.",
 "ideas": [
  "So how do you simplify a surd? Look for the biggest square number that divides the number under the root. For seventy two, that's thirty six. The square root of seventy two is the square root of thirty six times the square root of two. The square root of thirty six is six, so the answer is six root two. If you pick a smaller square, like four, you'll still get there, but it takes more steps.",
  "Surds behave just like letters in algebra. Three root two plus five root two is eight root two, in the same way that three x plus five x is eight x. So the square root of two hundred, take away the square root of thirty two, is ten root two minus four root two, which is six root two. But here's the catch. Root two plus root three can't be combined at all, because they're different surds. And never split a root over a sum: the square root of nine plus sixteen is five, not three plus four.",
  "What happens when you multiply out brackets? You do exactly what you'd do in algebra, with one extra fact: root two times root two is two. Have a look at three plus root two, multiplied by one minus root two. Three times one is three, and three times minus root two is minus three root two. Root two times one is root two, and root two times minus root two is minus two. Collect them up, and you get one minus two root two.",
  "Why would we want to get rid of a surd on the bottom of a fraction? It's the standard exact form, and it makes fractions much easier to compare and add. To rationalise, multiply the top and the bottom by the surd on the bottom. Root three times root three is three, so the root disappears from the denominator. Six over root three becomes six root three over three, which is two root three.",
  "Now, what if the bottom has two terms, like three plus root two? Multiplying by root two won't clear it. Instead, multiply the top and the bottom by three minus root two, the same terms with the sign in the middle changed. Here's the clever part. The difference of two squares wipes out the root: three squared minus root two squared is nine minus two, which is seven. So one over three plus root two becomes three minus root two, all over seven."
 ],
 "examples": [
  {
   "q": "Simplify $\\sqrt{72} + \\sqrt{50}$.",
   "steps": [
    "\\sqrt{72} = \\sqrt{36}\\sqrt2 = 6\\sqrt2",
    "\\sqrt{50} = \\sqrt{25}\\sqrt2 = 5\\sqrt2",
    "6\\sqrt2 + 5\\sqrt2 = 11\\sqrt2"
   ],
   "a": "11\\sqrt2"
  },
  {
   "q": "Rationalise the denominator of $\\dfrac{10}{\\sqrt5}$.",
   "steps": [
    "\\dfrac{10}{\\sqrt5} \\times \\dfrac{\\sqrt5}{\\sqrt5} = \\dfrac{10\\sqrt5}{5}",
    "= 2\\sqrt5"
   ],
   "a": "2\\sqrt5"
  },
  {
   "q": "Rationalise the denominator of $\\dfrac{4}{3 - \\sqrt5}$.",
   "steps": [
    "\\text{Multiply top and bottom by } 3 + \\sqrt5",
    "\\dfrac{4(3 + \\sqrt5)}{9 - 5} = \\dfrac{4(3 + \\sqrt5)}{4}",
    "= 3 + \\sqrt5"
   ],
   "a": "3 + \\sqrt5"
  },
  {
   "q": "Expand and simplify $(2 + \\sqrt5)(3 - \\sqrt5)$.",
   "steps": [
    "2 \\times 3 = 6,\\ \\ 2 \\times (-\\sqrt5) = -2\\sqrt5",
    "\\sqrt5 \\times 3 = 3\\sqrt5,\\ \\ \\sqrt5 \\times (-\\sqrt5) = -5",
    "6 - 2\\sqrt5 + 3\\sqrt5 - 5",
    "= 1 + \\sqrt5"
   ],
   "a": "1 + \\sqrt5",
   "say": [
    "Multiply the two by each term: six, and minus two root five.",
    "Then root five times each term: three root five, and minus five, because root five times root five is five.",
    "Write out all four terms.",
    "Six take away five is one, and minus two root five plus three root five is root five."
   ]
  },
  {
   "q": "Rationalise the denominator of $\\dfrac{1}{-1 + \\sqrt3}$.",
   "steps": [
    "\\text{Multiply top and bottom by } \\sqrt3 + 1",
    "(\\sqrt3 - 1)(\\sqrt3 + 1) = 3 - 1 = 2",
    "\\dfrac{1}{-1 + \\sqrt3} = \\dfrac{1 + \\sqrt3}{2}"
   ],
   "a": "\\dfrac{1 + \\sqrt3}{2}",
   "say": [
    "The bottom is root three minus one, so multiply the top and the bottom by root three plus one.",
    "The difference of two squares on the bottom gives three minus one, which is two.",
    "So the fraction becomes one plus root three, all over two."
   ]
  }
 ]
});
