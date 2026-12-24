/* Elements lecture: Geometrical terms, constructions and scale drawings (Cambridge IGCSE 0580, E4.1–E4.3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-construct",
 "viz": [
  "construct",
  {
   "kind": "bisector"
  }
 ],
 "iv": {
  "1": [
   "angles",
   {
    "kind": "polygon",
    "n": 5
   }
  ],
  "2": [
   "solid",
   {
    "kind": "cuboid"
   }
  ],
  "3": [
   "circ",
   {
    "kind": "sector"
   }
  ],
  "6": [
   "construct",
   {
    "kind": "bearing",
    "deg": 45
   }
  ],
  "7": [
   "construct",
   {
    "kind": "bearing",
    "deg": 250
   }
  ]
 },
 "hook": "So today, we're going to learn the language of geometry, then draw with a ruler and compasses, and find our way with bearings. And by the end, you'll be able to construct a triangle exactly, read a map scale, and find the bearing back home. Here's something remarkable. Over two thousand years ago, the Greek mathematician Euclid wrote a book called the Elements, built on drawings made with just a straight edge and compasses. Those constructions are still exact today, without measuring a single angle.",
 "ideas": [
  "Let's start with the words, because exam questions use them precisely. An acute angle is less than ninety degrees, a right angle is exactly ninety, and an obtuse angle is between ninety and one hundred and eighty. A reflex angle is more than one eighty but less than three sixty. Two shapes are congruent if they're identical, the same shape and the same size. They're similar if they're the same shape, but one is an enlargement of the other by a scale factor.",
  "Triangles come in four kinds: equilateral with three equal sides, isosceles with two, scalene with none, and right-angled. Then there are the special quadrilaterals: square, rectangle, rhombus, parallelogram, kite and trapezium. A trapezium has exactly one pair of parallel sides, and a rhombus has four equal sides. A regular polygon has all its sides and all its angles equal, like the pentagon on the board. And remember the names: a pentagon has five sides, a hexagon six, an octagon eight and a decagon ten.",
  "Now let's go three dimensional. A solid has faces, which are its flat surfaces, edges where two faces meet, and vertices, the corners. Have a look at the cuboid: six faces, twelve edges and eight vertices. The other solids to know are the prism, cylinder, pyramid, cone, sphere, hemisphere and frustum. A net is the flat shape you'd cut out and fold up to make the solid. Add up the areas on the net, and that's the surface area.",
  "Circles have their own vocabulary, and it's worth getting exactly right. The radius goes from the centre to the edge, and the diameter goes right across through the centre. The circumference is the distance all the way round. A chord joins two points on the circle, and a tangent touches it at just one point. A sector is a slice between two radii, like the one on the board, while a segment is the part cut off by a chord. And an arc is part of the circumference, minor if it's the shorter one and major if it's the longer.",
  "So how do you draw a triangle when you only know its three sides? Draw one side with a ruler, measured to the millimetre. Set your compasses to the second length and draw an arc from one end. Then set them to the third length and draw an arc from the other end. Where the arcs cross is the third corner. And here's the important part: leave the arcs showing, because they're your working.",
  "A scale of one to fifty thousand means every centimetre on the map is fifty thousand centimetres in real life. That's a lot of centimetres, so convert at the end. Divide by a hundred to get metres, five hundred, then by a thousand to get kilometres, nought point five. So one centimetre on the map is half a kilometre on the ground. For a scale drawing, run it backwards and divide the real length by the scale.",
  "What's a bearing? It's an angle measured clockwise from north, always written with three figures. Have a look at the board: start at the north line and turn clockwise until you're pointing at the place. Due east is nought nine nought, due south is one eight nought, and south west is two two five. The key is to measure from the north line at the point you're travelling from.",
  "What's the bearing back the other way? The two north lines are parallel, so the angles are linked. Add one hundred and eighty degrees, or subtract it if the first bearing is more than one hundred and eighty. So if A to B is nought seven nought, then B to A is two five nought. As a check, the two bearings should always differ by exactly one eighty."
 ],
 "examples": [
  {
   "q": "Construct triangle $ABC$ with $AB = 8$ cm, $BC = 6$ cm and $AC = 7$ cm, using only a ruler and compasses.",
   "steps": [
    "\\text{Draw } AB = 8\\text{ cm with a ruler}",
    "\\text{Compasses set to } 7\\text{ cm: draw an arc centred at } A",
    "\\text{Compasses set to } 6\\text{ cm: draw an arc centred at } B",
    "C \\text{ is where the arcs cross; join } AC \\text{ and } BC"
   ],
   "a": "\\text{triangle } ABC, \\text{ with the construction arcs showing}",
   "say": [
    "Draw the longest side, A B, eight centimetres long, with a ruler.",
    "Set the compasses to seven centimetres and draw an arc from A, because A C is seven.",
    "Set them to six centimetres and draw an arc from B, because B C is six.",
    "The arcs cross at C. Join it to A and to B, and leave the arcs showing."
   ]
  },
  {
   "q": "A map has scale $1 : 25\\,000$. Two towns are $6.4$ cm apart on the map. How far apart are they?",
   "steps": [
    "6.4 \\times 25\\,000 = 160\\,000 \\text{ cm}",
    "160\\,000 \\text{ cm} = 1600 \\text{ m} = 1.6 \\text{ km}"
   ],
   "a": "1.6\\text{ km}"
  },
  {
   "q": "The bearing of $B$ from $A$ is $065^\\circ$. Find the bearing of $A$ from $B$.",
   "steps": [
    "\\text{The back bearing differs by } 180^\\circ",
    "065^\\circ + 180^\\circ = 245^\\circ"
   ],
   "a": "245^\\circ"
  },
  {
   "q": "How many faces, edges and vertices does a triangular prism have?",
   "steps": [
    "\\text{faces: } 2 \\text{ triangles} + 3 \\text{ rectangles} = 5",
    "\\text{edges: } 3 + 3 + 3 = 9",
    "\\text{vertices: } 3 + 3 = 6"
   ],
   "a": "5 \\text{ faces},\\ 9 \\text{ edges},\\ 6 \\text{ vertices}",
   "say": [
    "There are two triangular ends and three rectangular sides: five faces.",
    "Each triangle has three edges, and three more edges run along the length: nine edges.",
    "Each triangle has three corners: six vertices."
   ]
  }
 ]
});
