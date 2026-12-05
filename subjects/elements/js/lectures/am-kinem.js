/* Elements lecture: am-kinem (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-kinem",
 "viz": [
  "plot",
  {
   "f": [
    "x^2-6*x+8"
   ],
   "x": [
    0,
    6
   ],
   "y": [
    -2,
    8
   ],
   "sx": 1,
   "sy": 1,
   "xl": "t",
   "yl": "v",
   "pts": [
    [
     2,
     0,
     "t = 2"
    ],
    [
     4,
     0,
     "t = 4"
    ]
   ]
  }
 ],
 "hook": "Kinematics is calculus in motion. Displacement, velocity and acceleration are linked by differentiation one way and integration the other, and every question is a journey along that chain.",
 "ideas": [
  "Velocity is the rate of change of displacement, so v is d s by d t. Acceleration is the rate of change of velocity, d v by d t, which is also the second derivative of s.",
  "Going the other way, integrate: s is the integral of v, and v is the integral of a. Each integration adds a constant, so use what you know at the start, often at t equals zero, to find it.",
  "A particle is instantaneously at rest when its velocity is zero. Set v equal to zero and solve for t.",
  "Displacement measures where it is; distance measures how far it travelled. If the particle turns back, find when v is zero, work out each stretch separately, and add their sizes."
 ]
});
