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
 "hook": "So today, we're going to read the stories that graphs tell: journeys, filling tanks and changing money. And by the end, you'll be able to read a travel graph, work out a speed from its gradient, use a conversion graph and draw a distance time graph yourself. Think about a bus journey. The bus drives between stops, waits at each one, then sets off again. A travel graph tells that whole story in one picture, if you know how to read it.",
 "ideas": [
  "So what does the slope of a distance time graph tell you? It's the speed. Have a look at the graph. A steep line means you cover lots of distance in a short time, so you're going fast, and a gentler line is slower. A flat, horizontal line means the distance isn't changing at all, so you've stopped. And a line sloping back down means you're heading back towards the start.",
  "How do you work out a speed? Speed is distance divided by time, and average speed is the total distance divided by the total time, stops included. Here's the trap. For kilometres per hour, the time has to be in hours. Fifteen minutes is a quarter of an hour, nought point two five hours, not nought point one five. So thirty kilometres in twenty minutes is thirty divided by a third, which is ninety kilometres per hour.",
  "Does the gradient mean anything on other graphs? Yes: the gradient of any straight line graph is a rate of change. Have a look at this graph of water in a tank. The volume goes up by one hundred and sixty litres in eight minutes, so the gradient is twenty, and it fills at twenty litres per minute. The units of the gradient are the up units per across unit. So dollars against hours gives dollars per hour.",
  "How do you use a conversion graph? It's a straight line through the origin, because zero of one thing is zero of the other. Have a look at the graph of dollars and ringgit. Read across from the value you know to the line, then down or up to the other axis. And for values off the end of the graph? Scale up: if two hundred won't fit, read fifty and multiply by four.",
  "And how do you draw a distance time graph? Put time along the bottom and distance up the side, with sensible scales. Plot the end of each part of the journey, then join the points with straight lines. Have a look at the graph again: a stop is a flat line, and the journey home comes back down to zero. Every part of the story gets its own straight piece. And label both axes with their units, like minutes and kilometres."
 ],
 "examples": [
  {
   "q": "A car travels $150$ km in $2$ hours $30$ minutes. Find its average speed.",
   "steps": [
    "2 \\text{ h } 30 \\text{ min} = 2.5 \\text{ h}",
    "150 \\div 2.5 = 60"
   ],
   "a": "60 \\text{ km/h}",
   "say": [
    "Two hours thirty minutes is two point five hours.",
    "Distance over time: one hundred and fifty divided by two point five is sixty kilometres per hour."
   ]
  },
  {
   "q": "A student walks $2$ km to a shop in $30$ minutes. Find the speed in km/h.",
   "steps": [
    "30 \\text{ min} = 0.5 \\text{ h}",
    "2 \\div 0.5 = 4"
   ],
   "a": "4 \\text{ km/h}",
   "say": [
    "Thirty minutes is half an hour, nought point five hours.",
    "Two divided by nought point five is four kilometres per hour."
   ]
  },
  {
   "q": "The volume in a tank rises in a straight line from $20$ litres to $180$ litres in $8$ minutes. Find the rate of flow.",
   "steps": [
    "\\text{gradient} = \\dfrac{180 - 20}{8}",
    "= 20"
   ],
   "a": "20 \\text{ litres per minute}",
   "say": [
    "The gradient is the change in volume over the change in time: one hundred and sixty over eight.",
    "That's twenty litres per minute."
   ]
  },
  {
   "q": "A conversion graph shows that $40$ dollars is $180$ ringgit. Change $100$ dollars into ringgit.",
   "steps": [
    "100 = 40 \\times 2.5",
    "180 \\times 2.5 = 450"
   ],
   "a": "450 \\text{ ringgit}",
   "say": [
    "One hundred dollars is forty dollars times two point five.",
    "So multiply the ringgit by two point five too: four hundred and fifty ringgit."
   ]
  },
  {
   "q": "A cyclist rides $12$ km in $40$ minutes, rests for $20$ minutes, then rides home in $40$ minutes. Find the average speed for the whole time away.",
   "steps": [
    "\\text{total distance} = 24 \\text{ km}",
    "\\text{total time} = 100 \\text{ min} = \\tfrac{5}{3} \\text{ h}",
    "24 \\div \\tfrac53 = 14.4"
   ],
   "a": "14.4 \\text{ km/h}",
   "say": [
    "There and back is twenty four kilometres.",
    "The time away is forty plus twenty plus forty, one hundred minutes, which is five thirds of an hour.",
    "Twenty four divided by five thirds is fourteen point four kilometres per hour."
   ]
  }
 ]
});
