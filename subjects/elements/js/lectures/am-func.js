/* Elements lecture: am-func (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-func",
 "viz": [
  "plot",
  {
   "f": [
    "2*x+1",
    "(x-1)/2",
    "x"
   ],
   "x": [
    -4,
    4
   ],
   "y": [
    -4,
    4
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a",
    "rgba(245,245,247,.45)"
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "x^2+3"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -1,
     12
    ],
    "sx": 1,
    "sy": 2,
    "hl": [
     3
    ]
   }
  ]
 },
 "hook": "A function is a machine: a number goes in, exactly one number comes out. Additional Maths asks you to join machines together, to run them backwards, and to say exactly which numbers are allowed in and which can come out.",
 "ideas": [
  "The domain is the set of numbers you are allowed to put in, and the range is the set of numbers that come out. For f of x equals x squared plus three, every square is at least zero, so every output is at least three: the range is f of x greater than or equal to three.",
  "f g of x means put x into g first, then put the answer into f. Order matters. With f of x equals two x plus one and g of x equals x squared, f g of x is two x squared plus one, but g f of x is two x plus one, all squared.",
  "An inverse runs the machine backwards, and only a one-one function has one, because each output must come from a single input. To find it, write y equals f of x, rearrange to make x the subject, then swap the letters.",
  "The inputs of the inverse are the outputs of the function, so the domain of f inverse is the range of f. On a graph, the inverse is the reflection of the function in the line y equals x.",
  "f squared of x means f of f of x, the machine used twice. And doing f then its inverse brings you back where you started: f inverse of f of x is just x."
 ]
});
