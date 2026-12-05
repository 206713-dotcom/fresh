/* Elements lecture: Kinematics (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-kin",
 "viz": [
  "plot",
  {
   "f": [
    "sqrt(4+2*x^2)"
   ],
   "x": [
    0,
    4
   ],
   "y": [
    0,
    7
   ],
   "sx": 1,
   "sy": 1,
   "xl": "x",
   "yl": "v",
   "pts": [
    [
     3,
     4.69,
     "v = √22"
    ]
   ]
  }
 ],
 "hook": "When acceleration depends on time, on position or on velocity, a different form of the derivative is needed in each case. Choosing the right one turns each problem into a differential equation you can separate.",
 "ideas": [
  "If the acceleration is given as a function of time, integrate with respect to t to get the velocity, and again to get the displacement.",
  "If it is a function of displacement x, write a as v d v by d x, which is also the derivative of a half v squared with respect to x. Then integrate with respect to x.",
  "If it depends on velocity, use d v by d t to link v and t, or v d v by d x to link v and x, and separate the variables.",
  "Each integration brings a constant. Use the starting conditions, such as the speed at x equals zero, to find it."
 ],
 "examples": [
  {
   "q": "A particle has acceleration $a = 2x$ m s$^{-2}$, and $v = 2$ m s$^{-1}$ when $x = 0$. Find $v$ when $x = 3$.",
   "steps": [
    "v\\dfrac{dv}{dx} = 2x \\Rightarrow \\tfrac12v^2 = x^2 + c",
    "x = 0,\\ v = 2 \\Rightarrow c = 2",
    "v^2 = 2x^2 + 4 \\Rightarrow v(3) = \\sqrt{22} = 4.69"
   ],
   "a": "4.69\\text{ m s}^{-1}"
  },
  {
   "q": "A particle moving at $20$ m s$^{-1}$ has acceleration $a = -0.1v^2$. Find the time it takes to slow to $10$ m s$^{-1}$.",
   "steps": [
    "\\dfrac{dv}{dt} = -0.1v^2 \\Rightarrow \\int v^{-2}\\,dv = \\int -0.1\\,dt",
    "\\dfrac1v = 0.1t + 0.05",
    "v = 10: \\ 0.1 = 0.1t + 0.05 \\Rightarrow t = 0.5 \\text{ s}"
   ],
   "a": "0.5\\text{ s}"
  },
  {
   "q": "A particle starts from rest at the origin with acceleration $a = 6t^2$. Find its displacement when $t = 2$.",
   "steps": [
    "v = 2t^3 \\text{, since } v = 0 \\text{ at } t = 0",
    "s = \\tfrac12t^4",
    "s(2) = 8 \\text{ m}"
   ],
   "a": "8\\text{ m}"
  }
 ]
});
