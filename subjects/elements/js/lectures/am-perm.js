/* Elements lecture: am-perm (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-perm",
 "viz": [
  "bars",
  {
   "v": [
    1,
    2,
    6,
    24,
    120,
    720
   ],
   "l": [
    "1!",
    "2!",
    "3!",
    "4!",
    "5!",
    "6!"
   ],
   "show": true
  }
 ],
 "hook": "So today, we're going to count without counting. And by the end, you'll be able to work out how many ways there are to arrange things or to choose them, even with awkward conditions attached. Here's a surprising fact to start. A deck of fifty two cards can be shuffled into more different orders than there are atoms on Earth. So every time you shuffle properly, you've almost certainly made an order that's never existed before. Have a look at the board: the factorials grow so fast they shoot off the top.",
 "ideas": [
  "So how many ways can you line up some different objects? Well, think about filling the places one at a time. With five books, there are five choices for the first place. Then four left for the second, three for the third, and so on. So it's five times four times three times two times one. We write that as five factorial.",
  "What exactly is a factorial? n factorial is n times every whole number below it, down to one. And here's the odd one. Zero factorial is defined to be one. That feels strange at first. But it's what makes the formulas work: there's exactly one way to choose nothing, and one way to choose everything.",
  "Now, what if you only arrange some of them? Choosing r things from n where the order matters is n P r. That's n factorial over n minus r, factorial. If the order doesn't matter, it's a selection, n C r. That's the same thing, divided by r factorial as well, because every group of r has been counted r factorial times.",
  "So how do you know which one to use? Ask yourself one question. If I swap two of the chosen things, is it a different outcome? Gold, silver and bronze from eight runners: swapping gold and silver changes the result, so it's a permutation, three hundred and thirty six. Picking three runners for a relay squad: swapping them changes nothing, so it's a combination, fifty six.",
  "What if some positions have rules? Deal with the fussy positions first. Say you're making four-digit even numbers from the digits one to seven, without repeats. The last digit has to be even, so it's two, four or six: that's three choices. Now the other three places have six, then five, then four choices. So it's three times six times five times four, which is three hundred and sixty.",
  "What if two people must stand together? Here's the trick. Glue them together and treat them as one block. Now arrange the block with everyone else. Then multiply by the number of ways to arrange the people inside the block. For two people, that's two.",
  "And if two people must be kept apart? You've got two good methods. One: arrange everyone else first, then put the two people into the gaps between them, including the ends. Two: count all the arrangements, and subtract the ones where they're together. The second one is often quicker, since you've just learned how to count together.",
  "What about at least one? Counting one, then two, then three separately takes ages. So turn it round. Count all the possible groups, then take away the groups with none at all. Whatever's left has at least one. It's quicker and much harder to get wrong.",
  "Finally, sometimes the unknown is n itself. Say n C two equals twenty eight. Write it out: n times n minus one, over two, equals twenty eight. So n squared minus n minus fifty six equals zero, which factorises to n minus eight, times n plus seven. n can't be negative, so n is eight."
 ],
 "examples": [
  {
   "q": "How many four-digit even numbers can be made from the digits $1, 2, 3, 4, 5, 6, 7$ if no digit is used more than once?",
   "steps": [
    "\\text{last digit: } 2, 4 \\text{ or } 6 \\Rightarrow 3 \\text{ ways}",
    "\\text{other three places: } 6 \\times 5 \\times 4 = 120",
    "3 \\times 120"
   ],
   "a": "360",
   "say": [
    "First, the number is even, so the last digit must be two, four or six.",
    "Then six digits are left for the first place, five for the next and four for the next.",
    "Multiply them together."
   ]
  },
  {
   "q": "Given that $\\binom{n}{2} = 28$, find the value of $n$.",
   "steps": [
    "\\frac{n(n - 1)}{2} = 28",
    "n^2 - n - 56 = 0",
    "(n - 8)(n + 7) = 0"
   ],
   "a": "n = 8",
   "say": [
    "First, write n C two as n times n minus one, over two.",
    "Multiply by two and rearrange.",
    "Factorise. n can't be negative, so n is eight."
   ]
  },
  {
   "q": "Eight runners are in a race. In how many ways can the gold, silver and bronze medals be awarded? In how many ways can three of the runners be chosen for a relay squad?",
   "steps": [
    "\\text{medals: order matters} \\Rightarrow {}^8P_3 = 8 \\times 7 \\times 6",
    "\\text{squad: order does not matter} \\Rightarrow {}^8C_3 = \\frac{336}{3!}"
   ],
   "a": "336;\\ 56",
   "say": [
    "First, swapping two medal winners changes the result, so it's a permutation.",
    "Then a squad is just a group, so it's a combination: divide by three factorial."
   ]
  }
 ]
});
