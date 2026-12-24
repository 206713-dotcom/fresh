/* Elements lecture: The binomial expansion (Pearson Edexcel 9MA0, Pure Year 1 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-binomial",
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
    0,
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "show": true,
   "yl": "6 choose r"
  }
 ],
 "hook": "So today, we're going to expand brackets raised to big powers, like two minus three x, all to the power five, without multiplying it out five times. And by the end, you'll be able to pick out any single term you want, straight away. Have a look at these bars. They're one, six, fifteen, twenty, fifteen, six, one: a row of Pascal's triangle. Those numbers are hiding inside every expansion of a bracket to the sixth power. So let's find out why.",
 "ideas": [
  "So where do the coefficients come from? Well, each row of Pascal's triangle is made by adding the two numbers above. But for a big power, you don't want to build twenty rows. Instead, use n choose r, which is n factorial over r factorial times n minus r factorial. And n factorial just means n times every whole number below it, down to one.",
  "Now the expansion itself. a plus b, to the power n, starts with a to the n. Then each term has one less power of a and one more power of b, with n choose r in front. Have a look at the powers: they always add up to n. So the terms go a to the n, then a to the n minus one times b, all the way down to b to the n.",
  "Usually you only want one term. The term in x to the r, in a plus b x to the n, is n choose r, times a to the n minus r, times b x, all to the r. But here's the trap. The b goes inside the bracket with the x, so it gets raised to the power too. In two minus three x to the fifth, the x squared term uses minus three x, all squared, which is plus nine x squared.",
  "Why bother with just the first few terms? Because when x is small, the later terms are tiny. So one point nought one to the tenth is one plus x to the tenth with x equals nought point nought one. The first three terms give one point one nought four five, and the rest barely change it. That's how you estimate a power without a calculator.",
  "You'll see n choose r written another way too: a capital C with n before it and r after it. Why does it have that name? Because it counts the number of ways to choose r things from n. That's exactly what happens when you expand: you choose which r of the n brackets give you a b. And it's why the same numbers turn up in binomial probability in statistics."
 ],
 "examples": [
  {
   "q": "Find the first three terms of $(2 - 3x)^5$ in ascending powers of $x$.",
   "steps": [
    "2^5 = 32",
    "\\binom51 2^4(-3x) = -240x",
    "\\binom52 2^3(-3x)^2 = 10 \\times 8 \\times 9x^2 = 720x^2",
    "32 - 240x + 720x^2"
   ],
   "a": "32 - 240x + 720x^2",
   "say": [
    "The first term is two to the five, which is thirty-two.",
    "The x term is five, times two to the four, times minus three x: minus two hundred and forty x.",
    "The x squared term is ten, times two cubed, times minus three x all squared, which is plus nine x squared: seven hundred and twenty x squared.",
    "So the first three terms are thirty-two, minus two hundred and forty x, plus seven hundred and twenty x squared."
   ]
  },
  {
   "q": "Find the coefficient of $x^3$ in the expansion of $(1 + 2x)^8$.",
   "steps": [
    "\\binom83(2x)^3 = 56 \\times 8x^3",
    "= 448x^3"
   ],
   "a": "448",
   "say": [
    "We want r equals three: eight choose three, times two x, all cubed.",
    "Eight choose three is fifty-six, and two cubed is eight, so the coefficient is four hundred and forty-eight."
   ]
  },
  {
   "q": "Use the expansion of $(1 + x)^{10}$ to estimate $1.01^{10}$.",
   "steps": [
    "(1 + x)^{10} \\approx 1 + 10x + 45x^2",
    "x = 0.01: \\ 1 + 0.1 + 0.0045",
    "\\approx 1.1045"
   ],
   "a": "1.1045",
   "say": [
    "Take the first three terms of one plus x, to the tenth.",
    "Put x equals nought point nought one: one, plus nought point one, plus nought point nought nought four five.",
    "So one point nought one to the tenth is about one point one nought four five."
   ]
  },
  {
   "q": "The coefficient of $x^2$ in the expansion of $(1 + kx)^6$ is $60$. Find the possible values of $k$.",
   "steps": [
    "\\binom62(kx)^2 = 15k^2x^2",
    "15k^2 = 60 \\Rightarrow k^2 = 4",
    "k = \\pm 2"
   ],
   "a": "k = 2 \\text{ or } k = -2",
   "say": [
    "The x squared term is six choose two, times k x, all squared, which is fifteen k squared x squared.",
    "Set the coefficient equal to sixty, so k squared is four.",
    "And don't forget the negative root: k is two or minus two."
   ]
  },
  {
   "q": "Use factorials to find $\\binom{10}{3}$.",
   "steps": [
    "\\binom{10}{3} = \\dfrac{10!}{3!\\,7!}",
    "= \\dfrac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1}",
    "= 120"
   ],
   "a": "120",
   "say": [
    "Ten choose three is ten factorial over three factorial times seven factorial.",
    "The seven factorial cancels everything below eight, leaving ten times nine times eight over three times two times one.",
    "That's seven hundred and twenty over six, which is one hundred and twenty."
   ]
  }
 ]
});
