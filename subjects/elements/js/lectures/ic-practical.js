/* Elements lecture: Graphs in practical situations (Cambridge IGCSE 0580 Core, C2.9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-practical",
 "viz": [
  "plot",
  {
   "x": [
    0,
    80
   ],
   "y": [
    0,
    3
   ],
   "sx": 10,
   "sy": 0.5,
   "xl": "t",
   "yl": "d",
   "pts": [
    [
     0,
     0
    ],
    [
     30,
     2
    ],
    [
     45,
     2
    ],
    [
     75,
     0
    ]
   ],
   "poly": true
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "x": [
     0,
     10
    ],
    "y": [
     0,
     200
    ],
    "sx": 1,
    "sy": 20,
    "xl": "t",
    "yl": "V",
    "pts": [
     [
      0,
      20
     ],
     [
      8,
      180
     ]
    ],
    "poly": true
   }
  ],
  "3": [
   "plot",
   {
    "x": [
     0,
     40
    ],
    "y": [
     0,
     180
    ],
    "sx": 5,
    "sy": 20,
    "xl": "dollars",
    "yl": "ringgit",
    "pts": [
     [
      0,
      0
     ],
     [
      40,
      180
     ]
    ],
    "poly": true
   }
  ]
 },
 "hook": "Graphs tell stories. A travel graph shows a whole journey at a glance, and a conversion graph changes one unit into another. Reading them carefully is a reliable source of marks.",
 "ideas": [
  "On a distance–time graph, time goes across and distance goes up. The steeper the line, the faster the movement. A horizontal line means the distance is not changing, so the person has stopped. A line sloping back down means they are coming back.",
  "Speed is distance divided by time, and average speed is the total distance divided by the total time, stops included. For a speed in kilometres per hour, the time must be in hours: fifteen minutes is a quarter of an hour, nought point two five.",
  "The gradient of any straight-line graph is a rate of change. Divide the change up by the change across. If the volume in a tank rises by one hundred and sixty litres in eight minutes, water flows in at twenty litres per minute.",
  "A conversion graph is a straight line through the origin. Find the value on one axis, go to the line, then across to the other axis. For a value off the end of the graph, convert a smaller amount and multiply.",
  "To draw a distance–time graph from a description, plot the point at the end of each stage of the journey and join the points with straight lines. A stop is a horizontal line, and the return journey slopes back down to zero."
 ],
 "examples": [
  {
   "q": "A car travels $150$ km in $2$ hours $30$ minutes. Find its average speed.",
   "steps": [
    "2 \\text{ h } 30 \\text{ min} = 2.5 \\text{ h}",
    "150 \\div 2.5 = 60"
   ],
   "a": "60 \\text{ km/h}"
  },
  {
   "q": "A student walks $2$ km to a shop in $30$ minutes. Find the speed in km/h.",
   "steps": [
    "30 \\text{ min} = 0.5 \\text{ h}",
    "2 \\div 0.5 = 4"
   ],
   "a": "4 \\text{ km/h}"
  },
  {
   "q": "The volume in a tank rises in a straight line from $20$ litres to $180$ litres in $8$ minutes. Find the rate of flow.",
   "steps": [
    "\\text{gradient} = \\dfrac{180 - 20}{8}",
    "= 20"
   ],
   "a": "20 \\text{ litres per minute}"
  },
  {
   "q": "A conversion graph shows that $40$ dollars is $180$ ringgit. Change $100$ dollars into ringgit.",
   "steps": [
    "100 = 40 \\times 2.5",
    "180 \\times 2.5 = 450"
   ],
   "a": "450 \\text{ ringgit}"
  },
  {
   "q": "A cyclist rides $12$ km in $40$ minutes, rests for $20$ minutes, then rides home in $40$ minutes. Find the average speed for the whole time away.",
   "steps": [
    "\\text{total distance} = 24 \\text{ km}",
    "\\text{total time} = 100 \\text{ min} = \\tfrac{5}{3} \\text{ h}",
    "24 \\div \\tfrac53 = 14.4"
   ],
   "a": "14.4 \\text{ km/h}"
  }
 ]
});
