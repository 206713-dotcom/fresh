/* Elements lecture: Further kinematics (Pearson Edexcel 9MA0, Mechanics Year 2 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-furtherkin",
 "viz": [
  "plot",
  {
   "x": [
    0,
    14
   ],
   "y": [
    0,
    6
   ],
   "sx": 2,
   "sy": 1,
   "par": [
    {
     "x": "2t",
     "y": "3t-0.5*t^2",
     "t": [
      0,
      6
     ]
    }
   ],
   "pts": [
    [
     0,
     0,
     "t = 0"
    ],
    [
     6,
     4.5,
     "t = 3"
    ],
    [
     12,
     0,
     "t = 6"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "vec",
   {
    "v": [
     [
      4,
      2,
      "ut"
     ],
     [
      -1,
      -2,
      "½at²"
     ]
    ],
    "sum": true,
    "rl": "displacement"
   }
  ]
 },
 "hook": "So today, we're going to take everything we know about motion and make it work in two dimensions, with vectors. And by the end, you'll be able to find where a particle is, how fast it's going and which way, and whether two moving objects will ever meet. Picture two ships out at sea, each sailing in a straight line. Their paths cross on the map, but will they actually be at that point at the same time? That's what air traffic controllers and ship navigators check all day, using position vectors.",
 "ideas": [
  "So how does suvat work with vectors? Exactly the same, just with i and j. The velocity is v equals u plus a t. And the position is r equals r nought, plus u t, plus a half a t squared, where r nought is where it started. Have a look at the arrows: each term is a vector, so keep the i parts and j parts separate.",
  "And projectiles fit right in. The only acceleration is gravity, so a is minus g j. The starting velocity is u cos alpha i, plus u sin alpha j. Put them into the vector formula, and you get the whole motion in one line. That's the same projectile as before, just written as a vector.",
  "What if the acceleration changes with time? Then use calculus, on each component separately. Velocity is d r by d t, and acceleration is d v by d t. So to differentiate t squared i plus t cubed j, just differentiate the t squared, and differentiate the t cubed.",
  "Going the other way, you integrate each component. But here's the trap: the constant of integration is now a vector, c, with an i part and a j part. Use the starting conditions to find it. If it starts from rest, c is the zero vector.",
  "Speed and velocity aren't the same. The speed is the magnitude of v, so use Pythagoras on its components. And the direction of motion is the direction of v. For example, a particle is moving parallel to i exactly when the j part of its velocity is zero.",
  "Do two particles collide? Here's the key: they have to be in the same place at the same time. So set their position vectors equal, and solve the i parts for t. Then check the j parts give the same t. If they do, they meet. And a particle is due north of a point when their i components are equal."
 ],
 "examples": [
  {
   "q": "A particle starts at $(2\\mathbf i - \\mathbf j)$ m with velocity $(3\\mathbf i + 4\\mathbf j)$ m s$^{-1}$ and constant acceleration $(-\\mathbf i + 2\\mathbf j)$ m s$^{-2}$. Find its position after $2$ s.",
   "steps": [
    "\\mathbf r = \\mathbf r_0 + \\mathbf ut + \\tfrac12\\mathbf at^2",
    "= (2\\mathbf i - \\mathbf j) + 2(3\\mathbf i + 4\\mathbf j) + 2(-\\mathbf i + 2\\mathbf j)",
    "= 6\\mathbf i + 11\\mathbf j"
   ],
   "a": "(6\\mathbf i + 11\\mathbf j)\\text{ m}",
   "say": [
    "Use the vector suvat: r equals r nought plus u t plus a half a t squared.",
    "With t equals two: the start, plus two lots of the velocity, plus two lots of the acceleration, since a half times four is two.",
    "Add the i parts and the j parts: six i plus eleven j."
   ]
  },
  {
   "q": "$\\mathbf r = t^2\\mathbf i + (4t - t^3)\\mathbf j$. Find the velocity and the speed when $t = 2$.",
   "steps": [
    "\\mathbf v = 2t\\mathbf i + (4 - 3t^2)\\mathbf j",
    "t = 2: \\ \\mathbf v = 4\\mathbf i - 8\\mathbf j",
    "\\text{speed} = \\sqrt{16 + 64} = 8.94 \\text{ m s}^{-1}"
   ],
   "a": "4\\mathbf i - 8\\mathbf j,\\ 8.94\\text{ m s}^{-1}",
   "say": [
    "Differentiate each part: two t i, plus four minus three t squared, j.",
    "At t equals two, that's four i minus eight j.",
    "The speed is the size of that: the square root of sixteen plus sixty-four, about eight point nine four metres per second."
   ]
  },
  {
   "q": "A particle starts from rest with acceleration $\\mathbf a = 6t\\mathbf i - 2\\mathbf j$. Find $\\mathbf v$ when $t = 3$.",
   "steps": [
    "\\mathbf v = 3t^2\\mathbf i - 2t\\mathbf j + \\mathbf c",
    "\\mathbf v = \\mathbf 0 \\text{ at } t = 0 \\Rightarrow \\mathbf c = \\mathbf 0",
    "t = 3: \\ \\mathbf v = 27\\mathbf i - 6\\mathbf j"
   ],
   "a": "27\\mathbf i - 6\\mathbf j",
   "say": [
    "Integrate each part: three t squared i, minus two t j, plus a constant vector c.",
    "It starts from rest, so v is zero at t equals zero, and c is the zero vector.",
    "At t equals three, v is twenty-seven i minus six j."
   ]
  },
  {
   "q": "A ball is projected from the origin with velocity $(12\\mathbf i + 14.7\\mathbf j)$ m s$^{-1}$, where $\\mathbf j$ is vertically upwards. Find its position vector after $2$ s.",
   "steps": [
    "\\mathbf r = (12\\mathbf i + 14.7\\mathbf j)t - 4.9t^2\\mathbf j",
    "t = 2:\\ \\mathbf r = 24\\mathbf i + 29.4\\mathbf j - 19.6\\mathbf j",
    "= 24\\mathbf i + 9.8\\mathbf j"
   ],
   "a": "(24\\mathbf i + 9.8\\mathbf j)\\text{ m}",
   "say": [
    "The acceleration is minus nine point eight j, so r equals the velocity times t, minus four point nine t squared j.",
    "At t equals two: twenty-four i plus twenty-nine point four j, minus nineteen point six j.",
    "So the ball is at twenty-four i plus nine point eight j."
   ]
  },
  {
   "q": "Particle $A$ starts at $(\\mathbf i + 2\\mathbf j)$ m with velocity $(2\\mathbf i + \\mathbf j)$ m s$^{-1}$. Particle $B$ starts at $(7\\mathbf i - 4\\mathbf j)$ m with velocity $(-\\mathbf i + 4\\mathbf j)$ m s$^{-1}$. Show that they collide, and find where.",
   "steps": [
    "\\mathbf r_A = (1 + 2t)\\mathbf i + (2 + t)\\mathbf j,\\quad \\mathbf r_B = (7 - t)\\mathbf i + (-4 + 4t)\\mathbf j",
    "\\mathbf i:\\ 1 + 2t = 7 - t \\Rightarrow t = 2",
    "\\mathbf j \\text{ at } t = 2:\\ 2 + 2 = 4 \\text{ and } -4 + 8 = 4 \\text{, equal}",
    "\\text{They collide at } (5\\mathbf i + 4\\mathbf j) \\text{ m}"
   ],
   "a": "t = 2,\\ (5\\mathbf i + 4\\mathbf j)\\text{ m}",
   "say": [
    "Write each position as start plus velocity times t.",
    "Set the i parts equal: one plus two t equals seven minus t, so t is two.",
    "Now check the j parts at t equals two: both are four. Same place, same time.",
    "So they collide, at five i plus four j."
   ]
  }
 ]
});
