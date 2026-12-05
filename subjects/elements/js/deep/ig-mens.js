/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 · Mensuration. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ig-area': {
      tw: { q: R`How many square centimetres are in one square metre? Picture a square 1 m by 1 m.`,
        h: R`1 m is 100 cm along each side.`,
        a: R`10\,000`,
        y: R`The square is 100 cm by 100 cm, so it holds $100 \times 100 = 10\,000$ squares of 1 cm. Area units convert by the square of the length factor.` },
      tl: { q: R`A pizza of radius 10 cm is cut into 8 equal slices. What is the angle of each slice at the centre, and what fraction of the pizza is it?`,
        h: R`The slices share the $360^\circ$ at the centre.`,
        a: R`45^\circ, \ \tfrac18`,
        y: R`$360 \div 8 = 45^\circ$, and a $45^\circ$ sector is $\frac{45}{360} = \frac18$ of the circle: $\frac18 \times \pi \times 10^2 \approx 39.3\ \text{cm}^2$.` },
      f: [
        { n: 'Sectors and arcs', f: R`\text{sector area} = \dfrac{\pa{\theta}}{360} \times \pi \pb{r}^2, \qquad \text{arc length} = \dfrac{\pa{\theta}}{360} \times 2\pi \pb{r}`,
          p: [[R`\theta`, R`the angle at the centre, in degrees`], [R`r`, R`the radius`]],
          d: R`A sector with angle $\theta$ is the fraction $\frac{\theta}{360}$ of the whole circle, so it has that fraction of the area $\pi r^2$ and of the circumference $2\pi r$.`,
          u: R`Sectors and arcs. The perimeter of a sector is the arc plus two radii.` },
        { n: 'A trapezium', f: R`A = \tfrac12(\pa{a} + \pb{b})\,\pc{h}`,
          p: [[R`a`, R`one of the parallel sides`], [R`b`, R`the other parallel side`], [R`h`, R`the perpendicular distance between them`]],
          d: R`Two copies of the trapezium, one turned upside down, fit together into a parallelogram with base $a + b$ and height $h$. The trapezium is half of it.`,
          u: R`Trapezia, and the area under a straight-line speed–time graph.` }
      ],
      s: { q: R`A sector of a circle has radius 9 cm and angle $80^\circ$. Find (a) its area, (b) its perimeter. Give your answers correct to 3 significant figures.`,
        st: [[R`\dfrac{80}{360} = \dfrac29`, R`The sector is $\frac29$ of the circle.`],
          [R`\text{area} = \tfrac29 \times \pi \times 9^2 = 18\pi`, R`That fraction of $\pi r^2$.`],
          [R`18\pi = 56.54\ldots\ \text{cm}^2`, R`Use the $\pi$ key.`],
          [R`\text{arc} = \tfrac29 \times 2\pi \times 9 = 4\pi = 12.56\ldots\ \text{cm}`, R`The same fraction of the circumference $2\pi r$.`],
          [R`\text{perimeter} = 4\pi + 9 + 9 = 30.56\ldots\ \text{cm}`, R`The perimeter is the arc plus the two straight radii.`]],
        a: R`\text{(a) } 56.5\ \text{cm}^2 \qquad \text{(b) } 30.6\ \text{cm}` }
    },

    'ig-volume': {
      tw: { q: R`A cone and a cylinder have the same base and the same height. How many cones full of water would fill the cylinder?`,
        h: R`The cone's volume formula has a fraction in front.`,
        a: R`3`,
        y: R`$V_{\text{cone}} = \frac13\pi r^2h$ and $V_{\text{cylinder}} = \pi r^2h$, so three cones fill the cylinder. Every pyramid is a third of the prism with the same base and height.` },
      tl: { q: R`A cylinder has radius 3 cm and height 10 cm. Without a calculator, write its volume in terms of $\pi$.`,
        h: R`The area of the circular base times the height.`,
        a: R`90\pi\ \text{cm}^3`,
        y: R`The base has area $\pi r^2 = 9\pi$, and the height 10 gives $90\pi \approx 283\ \text{cm}^3$. A cylinder is a prism with a circular cross-section.` },
      f: [
        { n: 'A prism', f: R`\pa{V} = \pb{A} \times \pc{l}`,
          p: [[R`V`, R`the volume`], [R`A`, R`the area of the cross-section`], [R`l`, R`the length of the prism`]],
          d: R`A prism is the same cross-section repeated along its length, so its volume is that area times the length.`,
          u: R`Cuboids, cylinders ($A = \pi r^2$) and triangular prisms; not pyramids or cones, which taper.` },
        { n: 'A cone', f: R`\pa{V} = \tfrac13\pi\pb{r}^2\pc{h}, \qquad \text{curved surface} = \pi\pb{r}\pd{l}`,
          p: [[R`V`, R`the volume`], [R`r`, R`the radius of the base`], [R`h`, R`the vertical height`], [R`l`, R`the slant height: $l^2 = r^2 + h^2$`]],
          d: R`A cone is a pyramid with a circular base, and a pyramid is one third of the prism with the same base and height. The curved surface unrolls into a sector of radius $l$.`,
          u: R`Cones; for a frustum, take the small cone from the large one.` },
        { n: 'A sphere', f: R`V = \tfrac43\pi\pa{r}^3, \qquad A = 4\pi\pa{r}^2`,
          p: [[R`r`, R`the radius`]],
          d: R`Archimedes showed that a sphere fills two-thirds of the cylinder that just contains it: $\frac23 \times \pi r^2 \times 2r = \frac43\pi r^3$.`,
          u: R`Spheres and hemispheres. A solid hemisphere's surface also includes the flat circle: $2\pi r^2 + \pi r^2 = 3\pi r^2$.` }
      ],
      s: { q: R`A solid cone has base radius 5 cm and vertical height 12 cm. Find (a) its volume, (b) its total surface area. Give your answers in terms of $\pi$.`,
        st: [[R`V = \tfrac13\pi \times 5^2 \times 12`, R`The cone formula with $r = 5$ and $h = 12$.`],
          [R`= 100\pi\ \text{cm}^3`, R`$\frac13 \times 25 \times 12 = 100$.`],
          [R`l = \sqrt{5^2 + 12^2} = 13`, R`The curved surface needs the slant height. The radius, height and slant height make a right-angled triangle.`],
          [R`\text{curved surface} = \pi \times 5 \times 13 = 65\pi`, R`$\pi rl$ uses the slant height, not the vertical height.`],
          [R`\text{total} = 65\pi + \pi \times 5^2 = 90\pi\ \text{cm}^2`, R`A solid cone also has its flat circular base.`]],
        a: R`\text{(a) } 100\pi\ \text{cm}^3 \qquad \text{(b) } 90\pi\ \text{cm}^2` }
    }
  });
})();
