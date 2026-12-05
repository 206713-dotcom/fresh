/* Elements lecture: am-modulus (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-modulus",
 "viz": [
  "plot",
  {
   "f": [
    "abs(x^2-4)",
    "x^2-4"
   ],
   "x": [
    -3.5,
    3.5
   ],
   "y": [
    -5,
    8
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "rgba(245,245,247,.45)"
   ]
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "abs(2*x-1)",
     "5"
    ],
    "x": [
     -4,
     5
    ],
    "y": [
     -1,
     9
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "#ffd60a"
    ],
    "pts": [
     [
      3,
      5,
      "3"
     ],
     [
      -2,
      5,
      "−2"
     ]
    ]
   }
  ]
 },
 "hook": "The modulus of a number is its size, with the sign thrown away. On a graph that means anything below the x axis gets flipped up above it, and in equations it means every modulus hides two cases.",
 "ideas": [
  "The modulus of x is the distance of x from zero. If x is positive or zero it stays the same; if it is negative, the modulus is minus x, which is positive.",
  "To draw y equals the modulus of f of x, draw y equals f of x first, then reflect every part that lies below the x axis up in the axis. Nothing above the axis changes.",
  "To solve the modulus of two x minus one equals five, the inside is either five or minus five. So two x minus one is five, giving x equals three, or two x minus one is minus five, giving x equals minus two. With a modulus on both sides you can square both sides instead.",
  "The modulus of x minus three less than two means x is within two of three: between one and five. Greater than two means further than two away: less than one, or greater than five.",
  "A cubic with factors x minus a, x minus b and x minus c crosses the axis at a, b and c. With a positive x cubed term it starts bottom left and ends top right, and where a factor is squared the curve just touches the axis and turns back."
 ]
});
