/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Circular measure. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-radians': {
      tw: { q: R`Lay a piece of string as long as the radius around the edge of a circle. What angle does that arc make at the centre? More or less than $60^\circ$?`,
        h: R`In an equilateral triangle with sides $r$, the straight side is shorter than the arc it cuts off.`,
        a: R`\text{about } 57.3^\circ: 1 \text{ radian}`,
        y: R`An arc as long as the radius makes 1 radian at the centre, a little under $60^\circ$ because the arc bulges outwards. The whole circumference is $2\pi r$, so a full turn is $2\pi$ radians and $1 \text{ rad} = \frac{180^\circ}{\pi} \approx 57.3^\circ$.` },
      tl: { q: R`A sector has radius 10 cm and angle 0.5 radians. How long is its arc?`,
        h: R`How many radius-lengths of arc does 0.5 radians give?`,
        a: R`5\ \text{cm}`,
        y: R`One radian gives an arc one radius long, so 0.5 radians gives half a radius: $s = r\theta = 10 \times 0.5 = 5$ cm. That is why radians make the formulas so simple.` },
      f: [
        { n: 'Arc length and sector area', f: R`\pa{s} = \pb{r}\pc{\theta}, \qquad \pd{A} = \tfrac12\pb{r}^2\pc{\theta}`,
          p: [[R`s`, R`the arc length`], [R`r`, R`the radius`], [R`\theta`, R`the angle at the centre, in radians`], [R`A`, R`the area of the sector`]],
          d: R`A full circle is $2\pi$ radians, with arc $2\pi r$ and area $\pi r^2$. A sector of angle $\theta$ is the fraction $\frac{\theta}{2\pi}$ of it: $\frac{\theta}{2\pi} \times 2\pi r = r\theta$ and $\frac{\theta}{2\pi} \times \pi r^2 = \frac12r^2\theta$.`,
          u: R`Arcs, sectors and their perimeters, $2r + r\theta$, with the angle in radians.` },
        { n: 'The area of a segment', f: R`\pa{\text{segment}} = \tfrac12\pb{r}^2(\pc{\theta} - \sin\pc{\theta})`,
          p: [[R`\text{segment}`, R`the area between the chord and the arc`], [R`r`, R`the radius`], [R`\theta`, R`the angle at the centre, in radians`]],
          d: R`A segment is the sector minus the triangle: $\frac12r^2\theta - \frac12r^2\sin\theta$.`,
          u: R`Areas cut off by a chord. Put the calculator in radian mode for $\sin\theta$.` }
      ],
      s: { q: R`A sector $OAB$ has centre $O$, radius 8 cm and angle $AOB = 1.2$ radians. Find (a) the perimeter of the sector, (b) the area of the segment between the chord $AB$ and the arc $AB$.`,
        st: [[R`s = r\theta = 8 \times 1.2 = 9.6`, R`The arc length, with the angle in radians.`],
          [R`\text{perimeter} = 9.6 + 8 + 8 = 25.6`, R`Add the two radii.`],
          [R`\text{sector} = \tfrac12 \times 8^2 \times 1.2 = 38.4`, R`(b) The area of the sector.`],
          [R`\text{triangle} = \tfrac12 \times 8^2 \times \sin 1.2 = 29.82\ldots`, R`Two sides of 8 with an angle of 1.2 radians between them; calculator in radian mode.`],
          [R`\text{segment} = 38.4 - 29.82\ldots = 8.57\ldots`, R`The segment is the sector minus the triangle.`]],
        a: R`\text{(a) } 25.6\ \text{cm} \qquad \text{(b) } 8.57\ \text{cm}^2` }
    }
  });
})();
