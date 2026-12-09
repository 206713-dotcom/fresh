/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 Core · Trigonometry. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ic-pyth': {
      tw: { q: R`A right-angled triangle has shorter sides 3 cm and 4 cm. Is the longest side 7 cm, 5 cm or something else? Draw it and measure.`,
        h: R`Two sides of a triangle always add to more than the third side.`,
        a: R`5\ \text{cm}`,
        y: R`$3^2 + 4^2 = 9 + 16 = 25 = 5^2$. The squares of the sides add up, not the sides themselves: 7 cm would be a flat line, not a triangle.` },
      tl: { q: R`A ladder 5 m long has its foot 3 m from a wall. Without a calculator, how high up the wall does it reach?`,
        h: R`The ladder is the hypotenuse, so subtract.`,
        a: R`4\ \text{m}`,
        y: R`$5^2 - 3^2 = 25 - 9 = 16$ and $\sqrt{16} = 4$. The ladder is the longest side, opposite the right angle between the wall and the ground.` },
      f: [
        { n: "Pythagoras' theorem", f: R`\pa{a}^2 + \pb{b}^2 = \pc{c}^2`,
          p: [[R`a`, R`one of the two shorter sides`], [R`b`, R`the other shorter side`], [R`c`, R`the hypotenuse: the longest side, opposite the right angle`]],
          d: [[R`(a + b)^2`, R`Put four copies of the triangle inside a square of side $a + b$, leaving a tilted square of side $c$ in the middle.`],
            [R`(a + b)^2 = 4 \times \tfrac12ab + c^2`, R`The big square is the four triangles plus the middle square.`],
            [R`a^2 + 2ab + b^2 = 2ab + c^2`, R`Expand the bracket.`],
            [R`a^2 + b^2 = c^2`, R`Take $2ab$ from both sides.`]],
          u: R`Any right-angled triangle where two sides are known and the third is wanted. For the hypotenuse $c = \sqrt{a^2 + b^2}$; for a shorter side $a = \sqrt{c^2 - b^2}$.` }
      ],
      s: { q: R`An isosceles triangle has two sides of 9 cm and a base of 10 cm. Find (a) its perpendicular height, (b) its area. Give your answers correct to 3 significant figures.`,
        st: [[R`\text{half the base} = 5\ \text{cm}`, R`The height from the top meets the base at its midpoint, making two right-angled triangles.`],
          [R`h^2 + 5^2 = 9^2`, R`In one half, the 9 cm side is the hypotenuse.`],
          [R`h^2 = 81 - 25 = 56`, R`A shorter side is wanted, so subtract.`],
          [R`h = \sqrt{56} = 7.483\ldots`, R`Square root, and keep the full value for the next part.`],
          [R`\text{area} = \tfrac12 \times 10 \times 7.483\ldots = 37.41\ldots`, R`Half the base times the perpendicular height.`]],
        a: R`\text{(a) } 7.48\ \text{cm} \qquad \text{(b) } 37.4\ \text{cm}^2` }
    },

    'ic-trig': {
      tw: { q: R`Two right-angled triangles both have an angle of $30^\circ$. In the small one, the hypotenuse is 2 cm and the side opposite the $30^\circ$ angle is 1 cm. In the big one, they are 10 cm and 5 cm. In each, divide the opposite side by the hypotenuse. What do you notice?`,
        h: R`The triangles are the same shape, one is just bigger.`,
        a: R`\text{Both give } 0.5`,
        y: R`Triangles with the same angles are similar, so the ratio of two sides is the same in both. Your calculator stores that fixed ratio: press $\sin 30$ and it shows 0.5. Every angle has its own sine, cosine and tangent.` },
      tl: { q: R`In a right-angled triangle, angle $A = 40^\circ$ and the hypotenuse is 10 cm. Which ratio links the hypotenuse with the side opposite $A$?`,
        h: R`SOH CAH TOA.`,
        a: R`\sin`,
        y: R`$\sin A = \frac{\text{opp}}{\text{hyp}}$, so $\text{opp} = 10\sin 40^\circ = 6.43\ \text{cm}$. Cosine would give the adjacent side, and tangent does not use the hypotenuse.` },
      f: [
        { n: 'Sine, cosine and tangent', f: R`\sin\pa{\theta} = \dfrac{\pb{\text{opp}}}{\pd{\text{hyp}}}, \quad \cos\pa{\theta} = \dfrac{\pc{\text{adj}}}{\pd{\text{hyp}}}, \quad \tan\pa{\theta} = \dfrac{\pb{\text{opp}}}{\pc{\text{adj}}}`,
          p: [[R`\theta`, R`the angle you are using (not the right angle)`], [R`\text{opp}`, R`the side opposite $\theta$`], [R`\text{adj}`, R`the side next to $\theta$ that is not the hypotenuse`], [R`\text{hyp}`, R`the hypotenuse, opposite the right angle`]],
          d: R`Right-angled triangles with the same angle $\theta$ are similar, so each ratio of two sides depends only on $\theta$. The calculator stores these ratios.`,
          u: R`Right-angled triangles with one side and one angle known (to find a side), or two sides known (to find an angle with $\sin^{-1}$, $\cos^{-1}$ or $\tan^{-1}$). Give angles to 1 decimal place.` },
        { n: 'A bearing', f: R`\text{bearing of } \pa{B} \text{ from } \pb{A} = \text{angle clockwise from north at } \pb{A}`,
          p: [[R`B`, R`the place you are looking at`], [R`A`, R`the place you are standing, where the north line is drawn`]],
          d: R`Bearings are measured from north, clockwise, and written with three figures: $030^\circ$, $122^\circ$. The bearing back, of $A$ from $B$, differs by $180^\circ$.`,
          u: R`Journeys and maps. Draw a north line at each point, find the right-angled triangle, then turn the angle you work out into a bearing.` }
      ],
      s: [
        { q: R`Triangle $ABC$ has a right angle at $B$. $BC = 6$ cm and angle $BAC = 28^\circ$. Find $AC$, correct to 3 significant figures.`,
          st: [[R`BC = \text{opp},\ AC = \text{hyp}`, R`Label from angle $A$: $BC$ is across from it and $AC$ is opposite the right angle.`],
            [R`\sin 28^\circ = \dfrac{6}{AC}`, R`Opposite and hypotenuse: SOH.`],
            [R`AC = \dfrac{6}{\sin 28^\circ}`, R`The unknown is on the bottom, so multiply both sides by $AC$ and divide by $\sin 28^\circ$.`],
            [R`= 12.78\ldots`, R`Calculator in degrees.`]],
          a: R`12.8\ \text{cm}` },
        { q: R`Town $B$ is 40 km due east of town $A$. Town $C$ is 25 km due south of $B$. Find the bearing of $C$ from $A$, correct to 1 decimal place.`,
          st: [[R`\text{angle } ABC = 90^\circ`, R`East then south: the turn at $B$ is a right angle.`],
            [R`\tan BAC = \dfrac{25}{40}`, R`From angle $A$, $BC = 25$ is opposite and $AB = 40$ is adjacent.`],
            [R`BAC = \tan^{-1} 0.625 = 32.00\ldots^\circ`, R`Inverse tangent.`],
            [R`\text{bearing} = 90^\circ + 32.0^\circ = 122.0^\circ`, R`East is a bearing of $090^\circ$, and $C$ is a further $32.0^\circ$ clockwise from east.`]],
          a: R`122.0^\circ` }
      ]
    }
  });
})();
