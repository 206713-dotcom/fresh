/* Elements lecture: am-expgraph (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-expgraph",
 "viz": [
  "plot",
  {
   "f": [
    "e^x",
    "ln(x)",
    "x"
   ],
   "x": [
    -3,
    5
   ],
   "y": [
    -3,
    5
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
  "2": [
   "plot",
   {
    "f": [
     "2*e^(0.5*x)-3",
     "-3"
    ],
    "x": [
     -6,
     4
    ],
    "y": [
     -4,
     8
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "rgba(245,245,247,.45)"
    ]
   }
  ]
 },
 "hook": "There is one number that makes growth simplest of all: e, about two point seven one eight. The function e to the x is its own gradient, and its inverse, the natural logarithm, undoes it.",
 "ideas": [
  "The natural logarithm, written l n, is the logarithm to base e. So e to the l n x is x, and l n of e to the x is x: each undoes the other.",
  "The graph of e to the x passes through zero, one, rises faster and faster, and creeps towards the x axis on the left without ever reaching it: the x axis is an asymptote. The graph of l n x is its reflection in y equals x, through one, zero.",
  "For y equals A e to the k x plus c, the whole graph is lifted by c, so the asymptote is y equals c. Put x equals zero to find where it crosses the y axis: at A plus c.",
  "To solve e to the two x equals seven, take natural logs: two x equals l n seven, so x is half of l n seven. To solve l n of x plus one equals three, raise e to both sides: x plus one is e cubed."
 ]
});
