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
 "hook": "Elastic strings and springs push and pull with a force that depends on how far they are stretched. Hooke’s law gives that force, and the energy stored in the stretch joins kinetic and potential energy in the work–energy principle.",
 "ideas": [
  "Hooke’s law: the tension is lambda x over l, where lambda is the modulus of elasticity, x is the extension and l is the natural length.",
  "The elastic potential energy stored is lambda x squared over two l. Like gravitational potential energy, it can be turned into kinetic energy and back.",
  "A spring can be compressed, so it can push with a thrust. A string can only be stretched; once it goes slack, it exerts no force at all.",
  "In energy problems, include elastic potential energy alongside kinetic and gravitational energy, and check whether a string is taut throughout."
 ],
 "examples": [
  {
   "q": "An elastic string of natural length $1.2$ m and modulus $30$ N is stretched to a length of $1.5$ m. Find the tension and the elastic energy stored.",
   "steps": [
    "x = 0.3 \\text{ m}",
    "T = \\dfrac{30 \\times 0.3}{1.2} = 7.5 \\text{ N}",
    "\\text{EPE} = \\dfrac{30 \\times 0.3^2}{2 \\times 1.2} = 1.125 \\text{ J}"
   ],
   "a": "7.5\\text{ N},\\ 1.125\\text{ J}"
  },
  {
   "q": "A $2$ kg mass hangs in equilibrium on a spring of natural length $0.5$ m and modulus $98$ N. Find the extension.",
   "steps": [
    "T = 2g = 19.6 \\text{ N}",
    "19.6 = \\dfrac{98x}{0.5} \\Rightarrow x = 0.1 \\text{ m}"
   ],
   "a": "0.1\\text{ m}"
  },
  {
   "q": "A $0.5$ kg particle on a smooth table is attached to a spring of natural length $0.4$ m and modulus $20$ N. It is pulled out $0.2$ m and released. Find its speed as the spring reaches its natural length.",
   "steps": [
    "\\text{EPE} = \\dfrac{20 \\times 0.2^2}{2 \\times 0.4} = 1 \\text{ J}",
    "\\tfrac12(0.5)v^2 = 1",
    "v = 2 \\text{ m s}^{-1}"
   ],
   "a": "2\\text{ m s}^{-1}"
  }
 ]
});
