/* Elements lecture: am-perm (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-perm",
 "viz": [
  "bars",
  {
   "v": [
    1,
    2,
    6,
    24,
    120,
    720
   ],
   "l": [
    "1!",
    "2!",
    "3!",
    "4!",
    "5!",
    "6!"
   ],
   "show": true
  }
 ],
 "hook": "How many ways? Counting sounds childish until the numbers explode: just ten people can stand in a line in over three million ways. Two formulas, and a few tricks for conditions, make the counting manageable.",
 "ideas": [
  "For n different objects in a line, there are n choices for the first place, n minus one for the next, and so on down to one. That product is n factorial.",
  "If you only fill r places from n objects and the order matters, that is n P r, n factorial over n minus r factorial. If the order does not matter, you divide by the r factorial ways of ordering the chosen ones: n C r.",
  "When certain objects must stay together, glue them into one block. Arrange the block with everything else, then multiply by the ways to arrange the objects inside the block.",
  "When objects must be kept apart, either arrange the others first and drop the separated ones into the gaps, or count all arrangements and subtract the ones where they are together.",
  "For at least one, count everything and subtract the arrangements with none. It is far quicker than adding up exactly one, exactly two, and so on."
 ]
});
