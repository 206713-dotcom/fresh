/* Elements lecture: Graphs in practical situations (Cambridge IGCSE 0580, E2.9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-practical",
 "viz": [
  "plot",
  {
   "x": [
    0,
    40
   ],
   "y": [
    0,
    25
   ],
   "sx": 10,
   "sy": 5,
   "xl": "t",
   "yl": "v",
   "pts": [
    [
     0,
     0
    ],
    [
     8,
     20
    ],
    [
     30,
     20
    ],
    [
     38,
     0
    ]
   ],
   "poly": true
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "x": [
     0,
     40
    ],
    "y": [
     0,
     600
    ],
    "sx": 10,
    "sy": 100,
    "xl": "t",
    "yl": "d",
    "pts": [
     [
      0,
      0
     ],
     [
      10,
      500
     ],
     [
      20,
      500
     ],
     [
      35,
      0
     ]
    ],
    "poly": true
   }
  ],
  "1": [
   "plot",
   {
    "f": [
     "0.4*x^2"
    ],
    "x": [
     0,
     10
    ],
    "y": [
     0,
     40
    ],
    "sx": 2,
    "sy": 10,
    "xl": "t",
    "yl": "d",
    "tan": 0,
    "ta": [
     2,
     8
    ]
   }
  ]
 },
 "hook": "So today, we're going to read graphs that tell stories about motion and money. And by the end, you'll be able to find speed, acceleration and distance just from the shape of a graph. Picture a sprinter in a hundred metre race. They start from rest, speed up for a few seconds, then hold a steady top speed. A speed–time graph of that race shows all of it in one picture. The slope shows how hard they're accelerating, and the area underneath is exactly one hundred metres.",
 "ideas": [
  "So what does the slope of a distance–time graph tell you? It tells you the speed. The steeper the line, the faster the object is moving. A flat section means the distance isn't changing, so the object has stopped. And a line sloping back down means it's heading back towards the start. Read each section of the graph as one part of a journey.",
  "But real journeys aren't always made of straight lines. When a distance–time graph curves, the speed is changing all the time. So how fast is it going at one instant? Draw a tangent, a straight line that just touches the curve at that point. Then pick two points far apart on the tangent and work out rise over run. That gradient is the speed at that moment, and since you drew it by hand, it's an estimate.",
  "Now switch to a speed–time graph, and here's the surprising part. The gradient no longer means speed. It means acceleration, the change in speed each second. And the area under the graph is the distance travelled. Why? Because distance is speed times time, and that's exactly the height times the width of a thin strip under the graph.",
  "What does a line sloping downwards mean on a speed–time graph? The object is slowing down, which is a deceleration. Slowing from twenty metres per second to rest in eight seconds is a change of twenty in eight seconds. So the deceleration is two point five metres per second squared. If a question asks for the deceleration, give it as a positive number, because the word already tells you it's slowing.",
  "So how do you find the area under a speed–time graph? Split it into simple shapes: triangles, rectangles and trapezia. A triangle is half the base times the height. A trapezium is half the sum of the parallel sides, times the distance between them. Add up the pieces, and that's the total distance. Check the units too: metres per second times seconds gives metres.",
  "A conversion graph, like dollars to euros, is a straight line through the origin, because the two quantities are in proportion. Zero dollars is zero euros, and double the dollars means double the euros. To use it, read across from one axis to the line, then down to the other. And if a value is off the graph, convert a smaller amount and multiply up.",
  "Sometimes you'll draw the graph yourself from a table. Choose scales that use most of the grid, and keep them easy: one square for one unit, or two, or five, never something awkward like three. Label both axes, with units. Plot each point as a small, neat cross. Then decide whether the points should be joined with a ruler or with a smooth curve."
 ],
 "examples": [
  {
   "q": "A cyclist accelerates uniformly from rest to $12$ m/s in $8$ s, then travels at $12$ m/s for $20$ s. Find the distance travelled.",
   "steps": [
    "\\text{Triangle: } \\tfrac12 \\times 8 \\times 12 = 48",
    "\\text{Rectangle: } 20 \\times 12 = 240",
    "48 + 240 = 288 \\text{ m}"
   ],
   "a": "288\\text{ m}"
  },
  {
   "q": "A runner covers $400$ m in $80$ s at a steady pace. Find her speed from the distance–time graph.",
   "steps": [
    "\\text{speed} = \\text{gradient} = \\dfrac{400}{80}",
    "= 5 \\text{ m/s}"
   ],
   "a": "5\\text{ m/s}"
  },
  {
   "q": "A car slows uniformly from $25$ m/s to $10$ m/s in $6$ s. Find the deceleration and the distance travelled.",
   "steps": [
    "\\text{gradient} = \\dfrac{10 - 25}{6} = -2.5 \\text{, so the deceleration is } 2.5 \\text{ m/s}^2",
    "\\text{distance} = \\tfrac12(25 + 10) \\times 6 = 105 \\text{ m}"
   ],
   "a": "2.5\\text{ m/s}^2,\\ 105\\text{ m}"
  },
  {
   "q": "The tangent to a distance–time curve at $t = 4$ s passes through $(1, 0)$ and $(7, 30)$, with distance in metres. Estimate the speed at $t = 4$ s.",
   "steps": [
    "\\text{gradient} = \\dfrac{30 - 0}{7 - 1}",
    "= \\dfrac{30}{6} = 5"
   ],
   "a": "5\\text{ m/s}",
   "say": [
    "The speed at an instant is the gradient of the tangent: the rise divided by the run between the two points.",
    "Thirty metres in six seconds is five metres per second."
   ]
  }
 ]
});
