/* Elements lecture: Constant acceleration (Pearson Edexcel 9MA0, Mechanics Year 1 · Ch 9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-kinematics",
 "viz": [
  "plot",
  {
   "f": [
    "2+2x"
   ],
   "x": [
    0,
    5
   ],
   "y": [
    0,
    14
   ],
   "sx": 1,
   "sy": 2,
   "xl": "t",
   "yl": "v",
   "shade": [
    0,
    0,
    4
   ]
  }
 ],
 "iv": {
  "6": [
   "plot",
   {
    "f": [
     "14.7x-4.9x^2"
    ],
    "x": [
     0,
     3.2
    ],
    "y": [
     0,
     13
    ],
    "sx": 0.5,
    "sy": 2,
    "xl": "t",
    "yl": "h",
    "pts": [
     [
      1.5,
      11.025,
      "top: v = 0"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to predict exactly where something will be, and how fast it'll be going, when it speeds up steadily. And by the end, you'll be able to use the five suvat formulae, read motion graphs, and handle anything thrown straight up in the air. Back in the early sixteen hundreds, Galileo rolled balls down gentle slopes and timed them. He found that the distance covered grew with the square of the time. That pattern is hiding inside one of the formulae we're about to use.",
 "ideas": [
  "First, some words that sound the same but aren't. Position is where you are, measured from a fixed origin. Displacement is how far you are from where you started, in a particular direction, so it can be negative. Distance is just how far you've travelled in total. In the same way, velocity has a direction, but speed is only its size. So distance and speed can never be negative.",
  "Here are the five formulae. v equals u plus a t. s equals u t plus a half a t squared. v squared equals u squared plus two a s. s equals u plus v, over two, times t. And s equals v t minus a half a t squared. But here's the catch: they only work when the acceleration is constant.",
  "So how do you choose one? Write down s, u, v, a and t, and fill in the three you know. Then cross out the one you don't need, and pick the formula without it. Any three quantities give you the other two. That's the whole trick.",
  "Now the graphs. Have a look at a displacement time graph. Its gradient is the velocity. A steeper line means faster, a downward slope means moving back towards the start, and a flat line means the object's not moving at all.",
  "On a velocity time graph, the gradient is the acceleration. And the area underneath is the displacement. So a trapezium-shaped graph gives you the distance covered just by finding the area of a trapezium. And if the graph dips below the time axis, the object is moving backwards.",
  "But where do the formulae come from? Have a look at a straight-line velocity time graph. Its gradient is a, so v equals u plus a t. Its area is a trapezium, u plus v over two, times t. Now swap v for u plus a t, and you get s equals u t plus a half a t squared. You can be asked to derive these, so practise it.",
  "What about something thrown straight up? With no air resistance, the acceleration is g, nine point eight metres per second squared, downwards, all the way up and all the way down. Pick a positive direction, usually up, and stick to it. And here's the surprising part: at the very top, the velocity is zero, but the acceleration is still nine point eight downwards."
 ],
 "examples": [
  {
   "q": "A car accelerates uniformly from $5$ m s$^{-1}$ to $25$ m s$^{-1}$ in $8$ s. Find the acceleration and the distance travelled.",
   "steps": [
    "a = \\dfrac{25 - 5}{8} = 2.5 \\text{ m s}^{-2}",
    "s = \\dfrac{(5 + 25) \\times 8}{2} = 120 \\text{ m}"
   ],
   "a": "2.5\\text{ m s}^{-2},\\ 120\\text{ m}",
   "say": [
    "The acceleration is the change in velocity over the time: twenty over eight, which is two point five metres per second squared.",
    "For the distance, use s equals u plus v over two, times t: thirty over two times eight is a hundred and twenty metres."
   ]
  },
  {
   "q": "A ball is thrown vertically upwards at $14.7$ m s$^{-1}$. Find its greatest height and the time it takes to get there.",
   "steps": [
    "v^2 = u^2 + 2as: \\ 0 = 14.7^2 - 2(9.8)s \\Rightarrow s = 11.025",
    "\\text{greatest height } 11.0 \\text{ m}",
    "v = u + at: \\ 0 = 14.7 - 9.8t \\Rightarrow t = 1.5 \\text{ s}"
   ],
   "a": "11.0\\text{ m},\\ 1.5\\text{ s}",
   "say": [
    "At the top, v is zero. So using v squared equals u squared plus two a s, with a as minus nine point eight, we get s equals eleven point nought two five.",
    "So the greatest height is about eleven point nought metres.",
    "For the time, use v equals u plus a t: zero equals fourteen point seven minus nine point eight t, so t is one point five seconds."
   ]
  },
  {
   "q": "A train slows uniformly from $30$ m s$^{-1}$ to rest over $450$ m. Find the deceleration.",
   "steps": [
    "v^2 = u^2 + 2as: \\ 0 = 900 + 2a(450)",
    "a = -1 \\text{ m s}^{-2}",
    "\\text{The deceleration is } 1 \\text{ m s}^{-2}"
   ],
   "a": "1\\text{ m s}^{-2}",
   "say": [
    "We know u, v and s, and want a, so use v squared equals u squared plus two a s.",
    "Zero equals nine hundred plus nine hundred a, so a is minus one.",
    "A negative acceleration while moving forwards is a deceleration, of one metre per second squared."
   ]
  },
  {
   "q": "A particle moves $12$ m east, then $5$ m west, taking $4$ s in all. Find the distance travelled, the displacement, the average speed and the average velocity.",
   "steps": [
    "\\text{distance} = 12 + 5 = 17 \\text{ m}",
    "\\text{displacement} = 12 - 5 = 7 \\text{ m east}",
    "\\text{average speed} = \\tfrac{17}{4} = 4.25 \\text{ m s}^{-1},\\quad \\text{average velocity} = \\tfrac74 = 1.75 \\text{ m s}^{-1} \\text{ east}"
   ],
   "a": "17\\text{ m},\\ 7\\text{ m east},\\ 4.25,\\ 1.75\\text{ m s}^{-1}\\text{ east}",
   "say": [
    "Distance is everything travelled: twelve plus five, seventeen metres.",
    "Displacement is where it ends up from the start: twelve east, then five back, so seven metres east.",
    "Average speed is distance over time, four point two five metres per second. Average velocity uses displacement, so one point seven five metres per second east."
   ]
  },
  {
   "q": "Using $v = u + at$ and $s = \\dfrac{(u + v)t}{2}$, show that $s = ut + \\frac12at^2$.",
   "steps": [
    "s = \\dfrac{(u + v)t}{2}",
    "= \\dfrac{(u + u + at)t}{2}",
    "= \\dfrac{2ut + at^2}{2} = ut + \\tfrac12at^2"
   ],
   "a": "s = ut + \\tfrac12at^2",
   "say": [
    "Start from the area of the trapezium: s equals u plus v, over two, times t.",
    "Now replace v with u plus a t.",
    "That gives two u t plus a t squared, all over two, which is u t plus a half a t squared."
   ]
  },
  {
   "q": "A displacement–time graph is a straight line from $(0, 0)$ to $(5, 20)$, then horizontal until $t = 8$. Describe the motion.",
   "steps": [
    "\\text{gradient} = \\tfrac{20}{5} = 4",
    "0 \\le t \\le 5:\\ \\text{constant velocity } 4 \\text{ m s}^{-1}",
    "5 \\le t \\le 8:\\ \\text{at rest, } 20 \\text{ m from the start}"
   ],
   "a": "4\\text{ m s}^{-1} \\text{ for 5 s, then at rest}",
   "say": [
    "The gradient of the first part is twenty over five, which is four.",
    "So for the first five seconds it moves with a constant velocity of four metres per second.",
    "Then the line's flat, so from five to eight seconds it's at rest, twenty metres from where it started."
   ]
  }
 ]
});
