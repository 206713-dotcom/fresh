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
 "hook": "Real accelerations change all the time, and then the suvat equations fail. Calculus takes over: differentiate to go from displacement to velocity to acceleration, and integrate to come back.",
 "ideas": [
  "Velocity is the rate of change of displacement, so v is d s by d t. Acceleration is the rate of change of velocity, so a is d v by d t, the second derivative of s.",
  "To go the other way, integrate. Integrate a to get v, and v to get s, and use the starting conditions, such as starting from rest at the origin, to find each constant.",
  "The velocity is greatest or least when its derivative, the acceleration, is zero. Solve a equals zero, then check it is the maximum you want.",
  "Distance is not always the same as displacement. Find when v is zero, because the particle may turn round there, and add up the distances for each part of the journey."
 ],
 "examples": [
  {
   "q": "A particle moves with $s = t^3 - 6t^2 + 9t$. Find when it is instantaneously at rest.",
   "steps": [
    "v = \\dfrac{ds}{dt} = 3t^2 - 12t + 9",
    "3(t - 1)(t - 3) = 0",
    "t = 1 \\text{ s and } t = 3 \\text{ s}"
   ],
   "a": "t = 1 \\text{ and } t = 3"
  },
  {
   "q": "For the same particle, find the total distance travelled in the first $4$ seconds.",
   "steps": [
    "s(0) = 0,\\ s(1) = 4,\\ s(3) = 0,\\ s(4) = 4",
    "\\text{distance} = 4 + 4 + 4",
    "= 12 \\text{ m}"
   ],
   "a": "12\\text{ m}"
  },
  {
   "q": "A particle starts from rest with acceleration $a = 6t - 4$ m s$^{-2}$. Find its velocity when $t = 3$.",
   "steps": [
    "v = \\int (6t - 4)\\,dt = 3t^2 - 4t + c",
    "v = 0 \\text{ at } t = 0 \\Rightarrow c = 0",
    "v(3) = 27 - 12 = 15 \\text{ m s}^{-1}"
   ],
   "a": "15\\text{ m s}^{-1}"
  }
 ]
});
