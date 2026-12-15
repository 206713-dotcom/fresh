/* Elements lecture: Algebraic methods (Pearson Edexcel 9MA0, Pure Year 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-partial",
 "viz": [
  "plot",
  {
   "f": [
    "(5x+1)/((x-1)*(x+2))",
    "2/(x-1)",
    "3/(x+2)"
   ],
   "x": [
    -5,
    5
   ],
   "y": [
    -6,
    6
   ],
   "sx": 1,
   "sy": 2,
   "vl": [
    1,
    -2
   ]
  }
 ],
 "hook": "So today, we're going to prove things by showing that the opposite is impossible, and then break complicated fractions into simple pieces. And by the end, you'll be able to prove that root two can never be written as a fraction, which is something the ancient Greeks discovered, and it shocked them. Have a look at these three curves. The complicated one is exactly the sum of the two simple ones. Splitting it up like that is what makes it easy to integrate and expand later. So let's start with proof.",
 "ideas": [
  "So how does proof by contradiction work? Well, you assume the statement is false. Then you follow the logic, step by step, until you reach something impossible, like a number that's both odd and even. Since the logic was sound, the only thing that can be wrong is your assumption. So the statement must be true.",
  "There are two classic proofs you need to know. For root two: assume it's a over b, a fraction in its lowest terms. Square it, and you find a is even, and then b is even too. But here's the surprising part: then the fraction wasn't in its lowest terms, which is a contradiction. For primes: assume there's a finite list, multiply them all together and add one. That new number isn't divisible by any prime on the list, which is impossible.",
  "Algebraic fractions work exactly like number fractions. To simplify, factorise the top and the bottom and cancel common factors. To multiply, multiply the tops and the bottoms; to divide, flip the second fraction and multiply. And to add or subtract, find a common denominator first. Factorise every denominator before you start, so you can spot the lowest common one.",
  "So what are partial fractions? It's adding fractions in reverse. Five x plus one over x minus one, times x plus two, splits into A over x minus one, plus B over x plus two. Multiply through by the denominator, then choose clever values of x: x equals one kills the B term, and x equals minus two kills the A term. With three different linear factors, you use three fractions, and the same trick finds each one.",
  "What if a factor is repeated, like x minus a, all squared? Here's the trap. You need two fractions for it: A over x minus a, and B over x minus a, all squared. Why both? Because adding just B over x minus a squared to the others can't make every possible top. Substitute to find the easy constants, then compare coefficients of x squared for the last one.",
  "Partial fractions only work when the top has a lower degree than the bottom. If it doesn't, the fraction is improper, like an improper number fraction. So divide first, using algebraic division, to get a polynomial plus a proper fraction. Then split the proper fraction up as usual."
 ],
 "examples": [
  {
   "q": "Prove by contradiction that there is no largest even number.",
   "steps": [
    "\\text{Assume there is a largest even number, } N",
    "N + 2 \\text{ is even and larger than } N",
    "\\text{This contradicts the assumption, so there is no largest even number}"
   ],
   "a": "\\text{no largest even number}",
   "say": [
    "Assume the opposite: there is a largest even number, call it N.",
    "But N plus two is even too, and it's bigger than N.",
    "That contradicts our assumption, so there's no largest even number."
   ]
  },
  {
   "q": "Express $\\dfrac{5x + 1}{(x - 1)(x + 2)}$ in partial fractions.",
   "steps": [
    "5x + 1 \\equiv A(x + 2) + B(x - 1)",
    "x = 1: \\ 6 = 3A \\Rightarrow A = 2",
    "x = -2: \\ -9 = -3B \\Rightarrow B = 3",
    "\\dfrac{2}{x - 1} + \\dfrac{3}{x + 2}"
   ],
   "a": "\\dfrac{2}{x - 1} + \\dfrac{3}{x + 2}",
   "say": [
    "Write the fraction as A over x minus one plus B over x plus two, and multiply through by the denominator.",
    "Put x equals one, and the B term vanishes: six equals three A, so A is two.",
    "Put x equals minus two, and the A term vanishes: minus nine equals minus three B, so B is three.",
    "So it's two over x minus one, plus three over x plus two."
   ]
  },
  {
   "q": "Express $\\dfrac{x + 5}{(x - 1)^2(x + 1)}$ in partial fractions.",
   "steps": [
    "x + 5 \\equiv A(x - 1)(x + 1) + B(x + 1) + C(x - 1)^2",
    "x = 1: \\ B = 3;\\quad x = -1: \\ C = 1",
    "x^2 \\text{ terms: } 0 = A + C \\Rightarrow A = -1",
    "-\\dfrac{1}{x - 1} + \\dfrac{3}{(x - 1)^2} + \\dfrac{1}{x + 1}"
   ],
   "a": "-\\dfrac{1}{x - 1} + \\dfrac{3}{(x - 1)^2} + \\dfrac{1}{x + 1}",
   "say": [
    "Write it with three fractions, including two for the repeated factor, and multiply through.",
    "x equals one gives B equals three, and x equals minus one gives C equals one.",
    "No value of x isolates A, so compare the x squared terms: nought equals A plus C, so A is minus one.",
    "So it's minus one over x minus one, plus three over x minus one squared, plus one over x plus one."
   ]
  },
  {
   "q": "Prove by contradiction that $\\sqrt2$ is irrational.",
   "steps": [
    "\\text{Assume } \\sqrt2 = \\tfrac ab, \\ a, b \\text{ integers with no common factor}",
    "2 = \\tfrac{a^2}{b^2} \\Rightarrow a^2 = 2b^2, \\text{ so } a^2 \\text{ is even, so } a \\text{ is even: } a = 2k",
    "4k^2 = 2b^2 \\Rightarrow b^2 = 2k^2, \\text{ so } b \\text{ is even}",
    "a \\text{ and } b \\text{ have the common factor } 2: \\text{ a contradiction, so } \\sqrt2 \\text{ is irrational}"
   ],
   "a": "\\sqrt2 \\text{ is irrational}",
   "say": [
    "Assume the opposite: root two is a over b, a fraction in its lowest terms.",
    "Square both sides: a squared is two b squared, which is even, so a is even, and we can write a as two k.",
    "Then four k squared equals two b squared, so b squared is two k squared, and b is even too.",
    "But then a and b share a factor of two, which contradicts lowest terms, so root two is irrational."
   ]
  },
  {
   "q": "Express $\\dfrac{2x^2 + 5x - 4}{x(x - 1)(x + 2)}$ in partial fractions.",
   "steps": [
    "2x^2 + 5x - 4 \\equiv A(x - 1)(x + 2) + Bx(x + 2) + Cx(x - 1)",
    "x = 0: \\ -4 = -2A \\Rightarrow A = 2",
    "x = 1: \\ 3 = 3B \\Rightarrow B = 1; \\quad x = -2: \\ -6 = 6C \\Rightarrow C = -1",
    "\\dfrac2x + \\dfrac{1}{x - 1} - \\dfrac{1}{x + 2}"
   ],
   "a": "\\dfrac2x + \\dfrac{1}{x - 1} - \\dfrac{1}{x + 2}",
   "say": [
    "Three linear factors, so three fractions: multiply through by the whole denominator.",
    "Put x equals nought: minus four equals minus two A, so A is two.",
    "x equals one gives B equals one, and x equals minus two gives C equals minus one.",
    "So it's two over x, plus one over x minus one, minus one over x plus two."
   ]
  },
  {
   "q": "Express $\\dfrac{x^2 + 2x + 3}{(x + 1)(x + 3)}$ in the form $A + \\dfrac{B}{x + 1} + \\dfrac{C}{x + 3}$.",
   "steps": [
    "(x + 1)(x + 3) = x^2 + 4x + 3, \\text{ so the fraction is improper}",
    "\\dfrac{x^2 + 2x + 3}{x^2 + 4x + 3} = 1 + \\dfrac{-2x}{(x + 1)(x + 3)}",
    "-2x \\equiv B(x + 3) + C(x + 1): \\ x = -1 \\Rightarrow B = 1; \\ x = -3 \\Rightarrow C = -3",
    "1 + \\dfrac{1}{x + 1} - \\dfrac{3}{x + 3}"
   ],
   "a": "1 + \\dfrac{1}{x + 1} - \\dfrac{3}{x + 3}",
   "say": [
    "Top and bottom are both degree two, so the fraction is improper: divide first.",
    "The bottom goes in once, leaving a remainder of minus two x.",
    "Split the remainder: x equals minus one gives B equals one, and x equals minus three gives C equals minus three.",
    "So it's one, plus one over x plus one, minus three over x plus three."
   ]
  }
 ]
});
