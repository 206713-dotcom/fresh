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
 "hook": "So today, we're going to describe motion in a straight line with calculus. And by the end, you'll be able to move between displacement, velocity and acceleration, find when a particle stops or turns round, work out the total distance it travels, and sketch all the graphs that go with it. Think about a lift going up, stopping, and coming back down. Its height, its velocity and its acceleration are all linked, and differentiation and integration are the links. Have a look at the board: this velocity graph dips below the axis between two and four. That's the particle going backwards.",
 "ideas": [
  "First, the words, because they really matter. Displacement is where the particle is, measured from a fixed point O. It can be negative if it's on the other side of O. Velocity has a sign too, which tells you the direction. Speed is just the size of the velocity, so it's never negative. And acceleration is how fast the velocity is changing.",
  "So how are they linked? Velocity is the rate of change of displacement, so v is d s by d t. Acceleration is the rate of change of velocity, so a is d v by d t. That's also the second derivative of s. So if you have s, just differentiate once for v, and again for a.",
  "What if you start with the acceleration? Then go backwards by integrating. Integrate a to get v, and integrate v to get s. But each integral brings a plus c. So use what you know about the start, like the particle starting from rest, or starting at O, to find each constant.",
  "When is the particle at rest? When its velocity is zero. We say instantaneously at rest, because it might only stop for a moment, like a ball at the top of its throw. So set v equal to zero and solve for t. That's often a quadratic.",
  "Here's a common mix-up. Where's the velocity biggest? Not where v is zero. It's where the velocity graph is flat, so where a equals zero. And where does the particle turn round? Where v is zero and changes sign, from forwards to backwards or the other way. Keep those two ideas separate.",
  "So what's the difference between displacement and distance? Here's the surprising part. If a particle goes forward five metres, then back five metres, its displacement is zero, but it's travelled ten metres. So for distance, find the times when it turns round. Work out the displacement over each stretch separately, and add their sizes. Never just put in the end time.",
  "Now the graphs. Have a look at this velocity-time graph. Its gradient at any point is the acceleration. The area under it is the displacement. And on a displacement–time graph, the gradient is the velocity. To sketch them, use the expressions: find where each one crosses the axes and where it turns, and label those points.",
  "What about speed-time and distance-time graphs? Speed is the size of the velocity, so take the velocity graph and reflect any part below the axis up above it. And distance–time? Distance can only go up. So where the displacement graph turns and comes back down, the distance graph turns too, but keeps climbing. That's the detail the examiners look for."
 ],
 "examples": [
  {
   "q": "The velocity of a particle is $v = 3t^2 - 30t + 72$ m s$^{-1}$. Find its acceleration when $t = 2$, and the times when it is at rest.",
   "steps": [
    "a = \\frac{dv}{dt} = 6t - 30",
    "t = 2:\\ a = 12 - 30 = -18",
    "v = 0:\\ t^2 - 10t + 24 = 0 \\Rightarrow (t - 4)(t - 6) = 0"
   ],
   "a": "a = -18 \\text{ m s}^{-2};\\ t = 4 \\text{ and } t = 6",
   "say": [
    "First, differentiate the velocity to get the acceleration.",
    "Put t equals two in: minus eighteen.",
    "Then set v to zero and divide by three: t is four or six."
   ]
  },
  {
   "q": "A particle moves in a straight line so that its displacement from $O$ is $s = 3t^3 - 10t^2 + 4t + 8$ m for $0 \\le t \\le 3$. Find the times when it is at rest, and the total distance it travels.",
   "steps": [
    "v = 9t^2 - 20t + 4 = (9t - 2)(t - 2) = 0 \\Rightarrow t = \\tfrac29,\\ 2",
    "s(0) = 8,\\ s\\left(\\tfrac29\\right) = 8.428,\\ s(2) = 0,\\ s(3) = 11",
    "0.428 + 8.428 + 11"
   ],
   "a": "19.9 \\text{ m}",
   "say": [
    "First, differentiate and set v to zero: t is two ninths or two.",
    "Then find where the particle is at the start, at each turning time, and at the end.",
    "Add the sizes of the three stretches."
   ]
  },
  {
   "q": "A particle starts from rest at $O$, and its velocity is $v = 6 - 6e^{-t}$ m s$^{-1}$. Find its acceleration when $t = 0$, and its displacement from $O$ when $t = 2$.",
   "steps": [
    "a = \\frac{dv}{dt} = 6e^{-t} \\Rightarrow a = 6 \\text{ at } t = 0",
    "s = \\int (6 - 6e^{-t})\\,dt = 6t + 6e^{-t} + c",
    "s = 0 \\text{ at } t = 0 \\Rightarrow c = -6",
    "t = 2:\\ s = 12 + 6e^{-2} - 6"
   ],
   "a": "a = 6 \\text{ m s}^{-2};\\ s = 6.81 \\text{ m}",
   "say": [
    "First, differentiate: the acceleration is six e to the minus t, which is six at the start.",
    "Then integrate the velocity, with a constant.",
    "It starts at O, so s is zero when t is zero, and c is minus six.",
    "Put t equals two in."
   ]
  },
  {
   "q": "For the particle with $v = 9t^2 - 20t + 4$, $0 \\le t \\le 3$, describe how to sketch its speed–time graph.",
   "steps": [
    "v = 4 \\text{ at } t = 0, \\ v = 0 \\text{ at } t = \\tfrac29 \\text{ and } t = 2,\\ v = 25 \\text{ at } t = 3",
    "v < 0 \\text{ for } \\tfrac29 < t < 2,\\ \\text{least } v \\text{ at } t = \\tfrac{10}{9}",
    "\\text{reflect that part in the } t\\text{-axis}"
   ],
   "a": "\\text{speed} = |v|: \\text{ a hump between } t = \\tfrac29 \\text{ and } t = 2",
   "say": [
    "First, find the key values: four at the start, zero at two ninths and at two, and twenty five at the end.",
    "Between two ninths and two the velocity is negative, lowest where a is zero.",
    "Speed is the size of the velocity, so fold that part up above the axis."
   ]
  }
 ]
});
