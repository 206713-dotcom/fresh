/* Elements lecture: Surface area and volume (Cambridge IGCSE 0580, E5.4–E5.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-volume",
 "viz": [
  "solid",
  {
   "kind": "cylinder",
   "h": true
  }
 ],
 "iv": {
  "0": [
   "solid",
   {
    "kind": "prism"
   }
  ],
  "1": [
   "solid",
   {
    "kind": "cylinder"
   }
  ],
  "2": [
   "solid",
   {
    "kind": "cone",
    "h": true
   }
  ],
  "3": [
   "solid",
   {
    "kind": "sphere"
   }
  ],
  "4": [
   "solid",
   {
    "kind": "sphere"
   }
  ],
  "6": [
   "solid",
   {
    "kind": "frustum"
   }
  ]
 },
 "hook": "So today, we're going to find how much space a solid takes up, and how much material it takes to cover it. And by the end, you'll be able to find the volume and surface area of prisms, cones, spheres, and solids built from them. Here's a bit of history. Archimedes proved that a sphere has exactly two thirds of the volume of the cylinder that just fits around it. He was so proud of it that he asked for a sphere inside a cylinder to be carved on his tomb.",
 "ideas": [
  "What's the volume of a prism? A prism has the same cross-section all the way through, like a loaf of bread you can slice. So its volume is the area of that cross-section times the length. Have a look at the triangular prism on the board. A cylinder is just a prism with a circular cross-section, so its volume is pi r squared h. And the word prism covers any solid with the same cross-section all the way along.",
  "Surface area is the total area of all the faces, like the wrapping paper needed to cover the solid. For a cuboid, there are three pairs of matching rectangles, so it's two times, l w plus l h plus w h. A cylinder is trickier. Imagine unrolling its curved surface: it becomes a rectangle, with height h and width equal to the circumference, two pi r. So the curved surface is two pi r h, and a closed cylinder adds two circles, two pi r squared.",
  "So what about solids that come to a point? A pyramid or a cone is exactly a third of the prism that would surround it. So its volume is a third of the base area times the height. For a cone, that's a third pi r squared h. And the curved surface of a cone is pi r l, where l is the slant height, the sloping length, not the vertical height.",
  "A sphere has volume four thirds pi r cubed, and surface area four pi r squared. Those formulae are given in the exam, but you need to use them correctly. If you know the volume and need the radius, work backwards: divide by four thirds pi, then take the cube root. A sphere with volume two hundred and eighty eight pi has r cubed equal to two hundred and sixteen, so r is six.",
  "A hemisphere is half a sphere, so its volume is two thirds pi r cubed. Its curved surface is half of four pi r squared, which is two pi r squared. But here's the catch. A solid hemisphere also has a flat circular face, pi r squared. So its total surface area is three pi r squared, not two.",
  "Lots of exam solids are built from simpler ones, like a cone sitting on top of a cylinder. For the volume, work out each part and add them. Surface area needs more thought. Only count the surfaces you could touch from the outside. Where the cone joins the cylinder, that circle is hidden inside, so leave it out.",
  "A frustum is a cone with its top sliced off, like a bucket or a lampshade. Find the volume of the whole cone, then subtract the small cone that was removed. Use similar triangles to find any missing height. Its curved surface works the same way: the big cone's curved surface minus the small one's. And don't forget the two circular ends if the question wants the total."
 ],
 "examples": [
  {
   "q": "Find the volume of a cylinder with radius $4$ cm and height $10$ cm.",
   "steps": [
    "V = \\pi r^2 h = \\pi \\times 4^2 \\times 10",
    "= 160\\pi = 503 \\text{ cm}^3"
   ],
   "a": "503\\text{ cm}^3"
  },
  {
   "q": "A cone has radius $6$ cm and vertical height $8$ cm. Find its volume and its curved surface area.",
   "steps": [
    "V = \\tfrac13\\pi \\times 6^2 \\times 8 = 96\\pi = 302 \\text{ cm}^3",
    "l = \\sqrt{6^2 + 8^2} = 10",
    "\\text{curved surface} = \\pi r l = 60\\pi = 188 \\text{ cm}^2"
   ],
   "a": "302\\text{ cm}^3,\\ 188\\text{ cm}^2"
  },
  {
   "q": "A sphere has volume $288\\pi$ cm$^3$. Find its radius.",
   "steps": [
    "\\tfrac43\\pi r^3 = 288\\pi",
    "r^3 = 216",
    "r = 6 \\text{ cm}"
   ],
   "a": "6\\text{ cm}"
  },
  {
   "q": "Find the total surface area of a closed cylinder with radius $3$ cm and height $10$ cm.",
   "steps": [
    "\\text{curved} = 2\\pi \\times 3 \\times 10 = 60\\pi",
    "\\text{two ends} = 2\\pi \\times 3^2 = 18\\pi",
    "60\\pi + 18\\pi = 78\\pi = 245.04\\ldots"
   ],
   "a": "245\\text{ cm}^2",
   "say": [
    "The curved surface is two pi r h: two pi times three times ten, which is sixty pi.",
    "The two circular ends are two pi r squared, eighteen pi.",
    "Together that's seventy eight pi, about two hundred and forty five square centimetres."
   ]
  },
  {
   "q": "Find the total surface area of a solid hemisphere of radius $4$ cm. Give your answer in terms of $\\pi$.",
   "steps": [
    "\\text{curved} = 2\\pi \\times 4^2 = 32\\pi",
    "\\text{flat face} = \\pi \\times 4^2 = 16\\pi",
    "32\\pi + 16\\pi = 48\\pi"
   ],
   "a": "48\\pi\\text{ cm}^2",
   "say": [
    "The curved surface is half of four pi r squared, so two pi times sixteen, thirty two pi.",
    "The flat circle is pi times sixteen, sixteen pi.",
    "The total is forty eight pi square centimetres."
   ]
  },
  {
   "q": "A solid is made from a cone of radius $3$ cm and height $4$ cm on top of a cylinder of radius $3$ cm and height $10$ cm. Find its volume.",
   "steps": [
    "\\text{cylinder} = \\pi \\times 3^2 \\times 10 = 90\\pi",
    "\\text{cone} = \\tfrac13 \\times \\pi \\times 3^2 \\times 4 = 12\\pi",
    "90\\pi + 12\\pi = 102\\pi = 320.44\\ldots"
   ],
   "a": "320\\text{ cm}^3",
   "say": [
    "The cylinder is pi r squared h: pi times nine times ten, ninety pi.",
    "The cone is a third of pi times nine times four, twelve pi.",
    "Add them: one hundred and two pi, about three hundred and twenty cubic centimetres."
   ]
  },
  {
   "q": "A cone of radius $6$ cm and height $12$ cm has a cone of radius $2$ cm and height $4$ cm cut from its top. Find the volume of the frustum that is left.",
   "steps": [
    "\\text{large cone} = \\tfrac13\\pi \\times 6^2 \\times 12 = 144\\pi",
    "\\text{small cone} = \\tfrac13\\pi \\times 2^2 \\times 4 = \\tfrac{16}{3}\\pi",
    "144\\pi - \\tfrac{16}{3}\\pi = \\tfrac{416}{3}\\pi = 435.6\\ldots"
   ],
   "a": "436\\text{ cm}^3",
   "say": [
    "The whole cone is a third of pi times thirty six times twelve, which is one hundred and forty four pi.",
    "The small cone is a third of pi times four times four, sixteen thirds of pi.",
    "Subtract: four hundred and sixteen thirds of pi, about four hundred and thirty six cubic centimetres."
   ]
  }
 ]
});
