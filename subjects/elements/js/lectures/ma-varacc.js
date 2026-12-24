/* Elements lecture: Variable acceleration (Pearson Edexcel 9MA0, Mechanics Year 1 · Ch 11). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-varacc",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-6x^2+9x",
    "3x^2-12x+9"
   ],
   "x": [
    0,
    4.5
   ],
   "y": [
    -4,
    8
   ],
   "sx": 1,
   "sy": 2,
   "xl": "t",
   "pts": [
    [
     1,
     4,
     "s = 4, v = 0"
    ],
    [
     3,
     0,
     "s = 0, v = 0"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to deal with motion where the acceleration keeps changing, so the suvat formulae just won't work. And by the end, you'll be able to use differentiation and integration to go between displacement, velocity and acceleration, and find when something stops or turns round. In the sixteen sixties, Isaac Newton invented his own version of calculus, partly to describe exactly this kind of changing motion. So this is calculus doing the job it was born for.",
 "ideas": [
  "So how are these quantities linked? Velocity is the rate of change of displacement, so v equals d s by d t. And acceleration is the rate of change of velocity, so a equals d v by d t, which is also the second derivative of s. Going down the chain, from s to v to a, you differentiate.",
  "And going back up? You integrate. s is the integral of v with respect to t, and v is the integral of a. But here's the catch: every integral gives you a constant. Use the starting conditions, like starting from rest at the origin, to find it.",
  "When is the velocity greatest? Same as any maximum in calculus: when its derivative is zero. So set d v by d t, the acceleration, equal to zero, and solve. And in the same way, the displacement is greatest or least when v equals zero.",
  "Now a classic trap. Distance travelled isn't always the same as displacement. If the particle stops and turns round, the displacement goes back down while the distance keeps adding up. So first find when v equals zero. Then add up the size of each part of the journey separately.",
  "But where do the suvat formulae come from? Calculus. If the acceleration is a constant, a, integrate it: v equals a t plus a constant, and since v equals u when t is zero, v equals u plus a t. Integrate again, and s equals u t plus a half a t squared. So suvat is just a special case of what we've been doing."
 ],
 "examples": [
  {
   "q": "A particle moves with $s = t^3 - 6t^2 + 9t$. Find when it is instantaneously at rest.",
   "steps": [
    "v = \\dfrac{ds}{dt} = 3t^2 - 12t + 9",
    "3(t - 1)(t - 3) = 0",
    "t = 1 \\text{ s and } t = 3 \\text{ s}"
   ],
   "a": "t = 1 \\text{ and } t = 3",
   "say": [
    "Differentiate the displacement: v equals three t squared, minus twelve t, plus nine.",
    "At rest means v equals zero. Take out three and factorise: three, times t minus one, times t minus three.",
    "So it's instantaneously at rest at t equals one and at t equals three seconds."
   ]
  },
  {
   "q": "For the same particle, find the total distance travelled in the first $4$ seconds.",
   "steps": [
    "s(0) = 0,\\ s(1) = 4,\\ s(3) = 0,\\ s(4) = 4",
    "\\text{distance} = 4 + 4 + 4",
    "= 12 \\text{ m}"
   ],
   "a": "12\\text{ m}",
   "say": [
    "It turns round at t equals one and t equals three, so find s at zero, one, three and four: nought, four, nought and four.",
    "So it goes four metres out, four back, then four out again.",
    "That's twelve metres in total, even though it finishes only four metres from the start."
   ]
  },
  {
   "q": "A particle starts from rest with acceleration $a = 6t - 4$ m s$^{-2}$. Find its velocity when $t = 3$.",
   "steps": [
    "v = \\int (6t - 4)\\,dt = 3t^2 - 4t + c",
    "v = 0 \\text{ at } t = 0 \\Rightarrow c = 0",
    "v(3) = 27 - 12 = 15 \\text{ m s}^{-1}"
   ],
   "a": "15\\text{ m s}^{-1}",
   "say": [
    "Integrate the acceleration: v equals three t squared minus four t, plus c.",
    "It starts from rest, so v is zero when t is zero, and c is zero.",
    "At t equals three, v is twenty-seven minus twelve, which is fifteen metres per second."
   ]
  },
  {
   "q": "A particle moves with constant acceleration $a$. At $t = 0$ it is at the origin with velocity $u$. Use calculus to show that $v = u + at$ and $s = ut + \\frac12at^2$.",
   "steps": [
    "v = \\int a\\,dt = at + c;\\quad t = 0,\\ v = u \\Rightarrow c = u",
    "v = u + at",
    "s = \\int (u + at)\\,dt = ut + \\tfrac12at^2 + k;\\quad t = 0,\\ s = 0 \\Rightarrow k = 0",
    "s = ut + \\tfrac12at^2"
   ],
   "a": "v = u + at,\\ s = ut + \\tfrac12at^2",
   "say": [
    "Integrate the constant acceleration: v equals a t plus c. At the start, v is u, so c is u.",
    "That's v equals u plus a t, the first suvat formula.",
    "Integrate again: s equals u t plus a half a t squared, plus another constant. It starts at the origin, so that constant is zero.",
    "So s equals u t plus a half a t squared. Calculus proves the formula."
   ]
  }
 ]
});
