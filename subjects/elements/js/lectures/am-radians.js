/* Elements lecture: am-radians (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-radians",
 "viz": [
  "unit",
  {}
 ],
 "hook": "So today, we're going to measure angles the way mathematicians do, in radians. And by the end, you'll be able to find arc lengths, sector areas and segment areas, even for shapes built out of several pieces. Here's the idea. Wrap the radius of a circle around its edge, and the angle it covers is one radian. It's a natural unit that comes from the circle itself, not from the number three hundred and sixty. The word radian was first used in print in 1873, in exam questions set by the engineer James Thomson.",
 "ideas": [
  "So how big is a radian? Well, half a turn is pi radians, and that's one hundred and eighty degrees. So one radian is about fifty seven degrees. To convert, use pi equals one hundred and eighty. Pi over six is thirty degrees, pi over four is forty five, pi over three is sixty, and pi over two is ninety. Learn those four, they come up constantly.",
  "Why bother with radians at all? Because the formulas become beautifully simple. The arc length is just r theta. The sector area is a half r squared theta. In degrees you'd need fractions of three hundred and sixty every time. But here's the catch: theta must be in radians, or the answers are wrong.",
  "Now, what's a segment? It's the piece between a chord and the arc, like a slice of an orange cut straight across. To find its area, take the whole sector, and subtract the triangle. The triangle's area is a half r squared sine theta. So the segment is a half r squared, times theta minus sine theta. Make sure your calculator's in radian mode for that sine.",
  "What about the perimeter of a sector? Students often forget the straight sides. Going round the edge, you've got two radii and the arc. So it's two r plus r theta. Have a look at the board: two straight edges and one curved one.",
  "Exam questions love compound shapes. So how do you handle them? Split the shape into pieces you know: sectors, triangles and rectangles. For a chord, use two r sine of half the angle, or the cosine rule. For a triangle, a half a b sine C. Then add or subtract the pieces, and keep the unrounded values until the very end.",
  "And on the non-calculator paper? Leave pi in your answer. A sector of radius six centimetres and angle pi over three has arc length six times pi over three, which is two pi. Its area is a half, times thirty six, times pi over three, which is six pi. That's exact, and that's exactly what the mark scheme wants."
 ],
 "examples": [
  {
   "q": "A sector $OAB$ has centre $O$, radius $6$ cm and angle $1.2$ radians. Find the perimeter and the area of the segment cut off by the chord $AB$.",
   "steps": [
    "\\text{arc } AB = 6 \\times 1.2 = 7.2",
    "AB = 2 \\times 6\\sin 0.6 = 6.776",
    "\\text{perimeter} = 7.2 + 6.776 = 13.98",
    "\\text{area} = \\tfrac12(6^2)(1.2 - \\sin 1.2) = 4.823"
   ],
   "a": "13.98 \\text{ cm}; \\ 4.82 \\text{ cm}^2",
   "say": [
    "First, the arc is r theta: six times one point two, which is seven point two.",
    "Then the chord is two r sine of half the angle, in radians.",
    "The segment's edge is the arc plus the chord.",
    "Finally, the segment area is the sector minus the triangle."
   ]
  },
  {
   "q": "A sector has radius $6$ cm and angle $\\frac{\\pi}{3}$. Find its arc length and its area, leaving your answers in terms of $\\pi$.",
   "steps": [
    "s = 6 \\times \\frac\\pi3 = 2\\pi",
    "A = \\tfrac12 \\times 36 \\times \\frac\\pi3 = 6\\pi"
   ],
   "a": "2\\pi \\text{ cm}; \\ 6\\pi \\text{ cm}^2",
   "say": [
    "First, the arc is r theta: six times pi over three.",
    "Then the area is a half r squared theta: eighteen times pi over three."
   ]
  }
 ]
});
