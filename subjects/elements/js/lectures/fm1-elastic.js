/* Elements lecture: Elastic strings and springs (Pearson Edexcel 9FM0, Further Mechanics 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm1-elastic",
 "viz": [
  "shm",
  {
   "kind": "spring"
  }
 ],
 "iv": {
  "0": [
   "force",
   {
    "kind": "hang"
   }
  ]
 },
 "hook": "So today, we're going to model springs and elastic strings, from bungee cords to car suspensions. And by the end, you'll be able to find the tension in a stretched string, the energy stored in it, and use that energy to find speeds and extensions. In 1676, Robert Hooke published his law as a puzzle, the jumbled letters c e i i i n o s s s t t u v. Two years later he revealed the answer, in Latin: ut tensio, sic vis. As the extension, so the force.",
 "ideas": [
  "So how hard does a stretched string pull? Hooke's law says the tension is lambda x over l. Here x is the extension, l is the natural length, and lambda is the modulus of elasticity, measured in newtons. Have a look at the formula: stretch it twice as far, and the tension doubles.",
  "A stretched string also stores energy. The elastic potential energy is lambda x squared, over two l. Where does it come from? The tension grows steadily as you stretch, so the work done is the area under a straight-line graph: a triangle. And that triangle's area gives exactly this formula.",
  "Now a difference that catches people out. A spring can be stretched, giving a tension, or squashed, giving a thrust that pushes outwards. But a string can only be stretched. Once it's shorter than its natural length, it just goes slack, and the tension is zero.",
  "So how does this fit with energy? Elastic potential energy simply joins kinetic and gravitational potential energy in the work energy principle. If there's no friction, the total of all three stays the same. That's how you find the greatest extension of a bungee jump.",
  "What about stretching from one extension to another? The work done is the gain in elastic energy: lambda over two l, times x two squared minus x one squared. But here's the trap: you can't just use the change in extension squared. Square each extension first, then subtract."
 ],
 "examples": [
  {
   "q": "An elastic string of natural length $1.2$ m and modulus $30$ N is stretched to a length of $1.5$ m. Find the tension and the elastic energy stored.",
   "steps": [
    "x = 0.3 \\text{ m}",
    "T = \\dfrac{30 \\times 0.3}{1.2} = 7.5 \\text{ N}",
    "\\text{EPE} = \\dfrac{30 \\times 0.3^2}{2 \\times 1.2} = 1.125 \\text{ J}"
   ],
   "a": "7.5\\text{ N},\\ 1.125\\text{ J}",
   "say": [
    "The extension is the stretched length minus the natural length: one point five minus one point two, which is nought point three metres.",
    "Tension is lambda x over l: thirty times nought point three over one point two, which is seven point five newtons.",
    "Energy is lambda x squared over two l: thirty times nought point nought nine over two point four, which is one point one two five joules."
   ]
  },
  {
   "q": "A $2$ kg mass hangs in equilibrium on a spring of natural length $0.5$ m and modulus $98$ N. Find the extension.",
   "steps": [
    "T = 2g = 19.6 \\text{ N}",
    "19.6 = \\dfrac{98x}{0.5} \\Rightarrow x = 0.1 \\text{ m}"
   ],
   "a": "0.1\\text{ m}",
   "say": [
    "In equilibrium, the tension holds up the weight: two g, which is nineteen point six newtons.",
    "So nineteen point six equals ninety-eight x over nought point five, and x is nought point one metres."
   ]
  },
  {
   "q": "A $0.5$ kg particle on a smooth table is attached to a spring of natural length $0.4$ m and modulus $20$ N. It is pulled out $0.2$ m and released. Find its speed as the spring reaches its natural length.",
   "steps": [
    "\\text{EPE} = \\dfrac{20 \\times 0.2^2}{2 \\times 0.4} = 1 \\text{ J}",
    "\\tfrac12(0.5)v^2 = 1",
    "v = 2 \\text{ m s}^{-1}"
   ],
   "a": "2\\text{ m s}^{-1}",
   "say": [
    "At the start it's still, so all the energy is elastic: twenty times nought point two squared, over two times nought point four, which is one joule.",
    "At the natural length, there's no elastic energy left, so it's all kinetic: a half times nought point five times v squared equals one.",
    "So v squared is four, and v is two metres per second."
   ]
  },
  {
   "q": "An elastic string has natural length $0.5$ m and modulus $40$ N. Find the work done in stretching it from an extension of $0.1$ m to an extension of $0.3$ m.",
   "steps": [
    "W = \\dfrac{\\lambda(x_2^2 - x_1^2)}{2l}",
    "= \\dfrac{40(0.09 - 0.01)}{2 \\times 0.5}",
    "= 3.2 \\text{ J}"
   ],
   "a": "3.2\\text{ J}",
   "say": [
    "The work done is the gain in elastic energy: lambda, times x two squared minus x one squared, over two l.",
    "That's forty times, nought point nought nine minus nought point nought one, over one.",
    "So the work done is three point two joules."
   ]
  },
  {
   "q": "A particle of mass $0.5$ kg is attached to one end of a light elastic string of natural length $1$ m and modulus $49$ N; the other end is fixed at $O$. The particle is released from rest at $O$. Find its greatest extension.",
   "steps": [
    "\\text{At the lowest point it is at rest, a distance } 1 + x \\text{ below } O",
    "0.5g(1 + x) = \\dfrac{49x^2}{2 \\times 1}",
    "4.9 + 4.9x = 24.5x^2 \\Rightarrow 5x^2 - x - 1 = 0",
    "x = \\dfrac{1 + \\sqrt{21}}{10} = 0.558 \\text{ m}"
   ],
   "a": "0.558\\text{ m}",
   "say": [
    "At the lowest point the particle is momentarily at rest, one plus x metres below O.",
    "All the potential energy it has lost is now stored in the string: nought point five g times, one plus x, equals forty-nine x squared over two.",
    "Divide everything by four point nine, and it's a quadratic: five x squared minus x minus one equals zero.",
    "Take the positive root: one plus root twenty-one, over ten, which is about nought point five five eight metres."
   ]
  }
 ]
});
