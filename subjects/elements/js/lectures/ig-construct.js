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
  "2": [
   "construct",
   {
    "kind": "bearing",
    "deg": 45
   }
  ],
  "3": [
   "construct",
   {
    "kind": "bearing",
    "deg": 250
   }
  ]
 },
 "hook": "Before calculators, geometry was done with a ruler and a pair of compasses, and those constructions are still exact. This lecture covers constructions, scale drawings and bearings, the language of maps and navigation.",
 "ideas": [
  "To draw a triangle from three sides, draw one side with a ruler, then use compasses set to each of the other lengths to draw arcs from its ends. Where the arcs cross is the third corner. Leave the arcs showing: they are your working.",
  "A scale of one to fifty thousand means every centimetre on the map is fifty thousand centimetres in real life. Convert to metres or kilometres at the end by dividing by one hundred, then by a thousand.",
  "A bearing is an angle measured clockwise from north, always written with three figures. East is nought nine nought, and south west is two two five.",
  "To find the bearing back the other way, add one hundred and eighty degrees, or subtract it if the first bearing is more than one hundred and eighty."
 ],
 "examples": [
  {
   "q": "Construct the perpendicular bisector of a line $AB$ of length 8 cm.",
   "steps": [
    "\\text{Open the compasses to more than 4 cm}",
    "\\text{Draw arcs above and below } AB \\text{ from } A \\text{, then from } B",
    "\\text{Join the two crossing points with a ruler}"
   ],
   "a": "\\text{the line through the two crossings}"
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
  }
 ]
});
