/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 Core · Mensuration. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ic-area': {
      tw: { q: R`How many square centimetres are in one square metre? Picture a square 1 m by 1 m.`,
        h: R`1 m is 100 cm along each side.`,
        a: R`10\,000`,
        y: R`The square is 100 cm by 100 cm, so it holds $100 \times 100 = 10\,000$ squares of 1 cm. Area units convert by the square of the length factor, not by 100.` },
      tl: { q: R`A pizza is cut into 8 equal slices. What is the angle of each slice at the centre, and what fraction of the pizza is it?`,
        h: R`The slices share the $360^\circ$ at the centre.`,
        a: R`45^\circ, \ \tfrac18`,
        y: R`$360 \div 8 = 45^\circ$, and a $45^\circ$ sector is $\frac{45}{360} = \frac18$ of the circle. So it has $\frac18$ of the area and $\frac18$ of the circumference.` },
      f: [
        { n: 'A trapezium', f: R`A = \tfrac12(\pa{a} + \pb{b})\,\pc{h}`,
          p: [[R`a`, R`one of the parallel sides`], [R`b`, R`the other parallel side`], [R`h`, R`the perpendicular distance between them`]],
          d: R`Two copies of the trapezium, one turned upside down, fit together into a parallelogram with base $a + b$ and height $h$. The trapezium is half of it. This formula is not on the formula list, so learn it.`,
          u: R`Any trapezium. Use the perpendicular height, never a sloping side.` },
        { n: 'Circumference and area of a circle', f: R`C = 2\pi\pa{r}, \qquad A = \pi\pa{r}^2`,
          p: [[R`r`, R`the radius, half the diameter`]],
          d: R`$\pi$ is the number of times the diameter fits round the circle, about 3.14, so $C = \pi d = 2\pi r$. Cut a circle into thin slices and lay them top to tail: they make a shape close to a rectangle $\pi r$ long and $r$ high, so the area is $\pi r^2$.`,
          u: R`Circles. Halve a diameter first. Leave $\pi$ in the answer when the question asks for it in terms of $\pi$.` },
        { n: 'A sector', f: R`\text{arc} = \dfrac{\pa{\theta}}{360} \times 2\pi \pb{r}, \qquad \text{sector area} = \dfrac{\pa{\theta}}{360} \times \pi \pb{r}^2`,
          p: [[R`\theta`, R`the angle at the centre, in degrees`], [R`r`, R`the radius`]],
          d: R`A sector with angle $\theta$ is the fraction $\frac{\theta}{360}$ of the whole circle. For $\theta = 90^\circ$ that is $\frac14$, for $60^\circ$ it is $\frac16$, so it has that fraction of the circumference and of the area.`,
          u: R`Sectors whose angle divides into $360^\circ$. The perimeter of a sector is the arc plus two radii.` }
      ],
      s: { q: R`A sector of a circle has radius 8 cm and angle $45^\circ$. Find (a) its area, (b) its perimeter. Give your answers correct to 3 significant figures.`,
        st: [[R`\dfrac{45}{360} = \dfrac18`, R`The sector is one eighth of the circle.`],
          [R`\text{area} = \tfrac18 \times \pi \times 8^2 = 8\pi`, R`One eighth of the area $\pi r^2$.`],
          [R`8\pi = 25.13\ldots\ \text{cm}^2`, R`Use the $\pi$ key.`],
          [R`\text{arc} = \tfrac18 \times 2 \times \pi \times 8 = 2\pi = 6.283\ldots\ \text{cm}`, R`One eighth of the circumference $2\pi r$.`],
          [R`\text{perimeter} = 6.283\ldots + 8 + 8 = 22.28\ldots\ \text{cm}`, R`The perimeter is the curved arc plus the two straight radii.`]],
        a: R`\text{(a) } 25.1\ \text{cm}^2 \qquad \text{(b) } 22.3\ \text{cm}` }
    },

    'ic-volume': {
      tw: { q: R`A cone and a cylinder have the same circular base and the same height. How many cones full of water would fill the cylinder?`,
        h: R`Look at the fraction in front of the cone's volume formula.`,
        a: R`3`,
        y: R`$V_{\text{cone}} = \frac13\pi r^2h$ and $V_{\text{cylinder}} = \pi r^2h$, so three cones fill the cylinder. In the same way a pyramid is one third of the prism with the same base and height.` },
      tl: { q: R`A cuboid is 5 cm by 4 cm by 3 cm. How many faces does it have, and how many different face sizes?`,
        h: R`Opposite faces match.`,
        a: R`6 \text{ faces, } 3 \text{ sizes}`,
        y: R`The faces come in pairs: $5 \times 4$, $5 \times 3$ and $4 \times 3$. So the surface area is $2 \times (20 + 15 + 12) = 94\ \text{cm}^2$.` },
      f: [
        { n: 'A prism', f: R`\pa{V} = \pb{A} \times \pc{l}`,
          p: [[R`V`, R`the volume`], [R`A`, R`the area of the cross-section`], [R`l`, R`the length of the prism`]],
          d: R`A prism is the same cross-section repeated along its length, so its volume is that area times the length. A cuboid is a prism with a rectangle as cross-section, and a cylinder is a prism with a circle: $V = \pi r^2h$.`,
          u: R`Cuboids, cylinders and any solid with a uniform cross-section; not pyramids or cones, which taper to a point.` },
        { n: 'A cone', f: R`\pa{V} = \tfrac13\pi\pb{r}^2\pc{h}, \qquad \text{curved surface} = \pi\pb{r}\pd{l}`,
          p: [[R`V`, R`the volume`], [R`r`, R`the radius of the base`], [R`h`, R`the vertical height`], [R`l`, R`the slant height, down the sloping side`]],
          d: R`A cone is a pyramid with a circular base, and a pyramid holds one third of the prism with the same base and height. Both formulas are on the formula list.`,
          u: R`Cones. The volume uses the vertical height $h$; the curved surface uses the slant height $l$.` },
        { n: 'A sphere', f: R`V = \tfrac43\pi\pa{r}^3, \qquad A = 4\pi\pa{r}^2`,
          p: [[R`r`, R`the radius`]],
          d: R`Archimedes showed that a sphere fills two thirds of the cylinder that just holds it: $\frac23 \times \pi r^2 \times 2r = \frac43\pi r^3$. Both formulas are on the formula list.`,
          u: R`Spheres, and half spheres: halve the volume, and for the total surface add the flat circle, $2\pi r^2 + \pi r^2$.` }
      ],
      s: [
        { q: R`A cone has base radius 5 cm, vertical height 12 cm and slant height 13 cm. Find (a) its volume, (b) its total surface area. Give your answers in terms of $\pi$.`,
          st: [[R`V = \tfrac13\pi \times 5^2 \times 12`, R`The cone formula with $r = 5$ and $h = 12$, the vertical height.`],
            [R`= 100\pi\ \text{cm}^3`, R`$\frac13 \times 25 \times 12 = 100$.`],
            [R`\text{curved surface} = \pi \times 5 \times 13 = 65\pi`, R`$\pi rl$ uses the slant height, 13, not the height 12.`],
            [R`\text{total} = 65\pi + \pi \times 5^2 = 90\pi\ \text{cm}^2`, R`A solid cone also has its flat circular base.`]],
          a: R`\text{(a) } 100\pi\ \text{cm}^3 \qquad \text{(b) } 90\pi\ \text{cm}^2` },
        { q: R`A solid is a cylinder of radius 3 cm and height 10 cm with half of a sphere of radius 3 cm on top. Find its total volume, correct to 3 significant figures.`,
          st: [[R`\text{cylinder} = \pi \times 3^2 \times 10 = 90\pi`, R`Split the solid into two simple pieces. The cylinder is a prism: circle area times height.`],
            [R`\text{whole sphere} = \tfrac43 \times \pi \times 3^3 = 36\pi`, R`The sphere formula from the formula list.`],
            [R`\text{half sphere} = 36\pi \div 2 = 18\pi`, R`Only half of the sphere is used.`],
            [R`\text{total} = 90\pi + 18\pi = 108\pi = 339.29\ldots`, R`Add the pieces, then use the $\pi$ key.`]],
          a: R`339\ \text{cm}^3` }
      ]
    }
  });
})();
