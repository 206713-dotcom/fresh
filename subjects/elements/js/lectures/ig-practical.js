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
  ]
 },
 "hook": "Graphs tell stories about motion. On a distance–time graph and a speed–time graph, the gradient and the area each mean something physical, and reading them is a guaranteed source of marks.",
 "ideas": [
  "On a distance–time graph, the steeper the line, the faster the object. The gradient is the speed. A flat section means the distance is not changing, so the object has stopped.",
  "On a speed–time graph the gradient is the acceleration, and a negative gradient is a deceleration. The area under the graph is the distance travelled.",
  "Split the area under a speed–time graph into simple shapes: triangles, rectangles and trapezia. A trapezium has area half the sum of the parallel sides, times the distance between them.",
  "A conversion graph, like pounds to kilograms, is a straight line through the origin because the two quantities are in proportion. Read across to the line and down to the other axis."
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
  }
 ]
});
