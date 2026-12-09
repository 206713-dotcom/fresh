/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 Core · Transformations. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ic-transform': {
      tw: { q: R`A shape is enlarged by scale factor 2 from a centre $O$. One of its corners is 3 cm from $O$. How far from $O$ is that corner's image, and in which direction?`,
        h: R`The scale factor multiplies distances from the centre.`,
        a: R`6\ \text{cm, in the same direction}`,
        y: R`An enlargement multiplies every distance from the centre by the scale factor, along the same line from the centre. With scale factor $\frac12$ the image corner would be 1.5 cm from $O$.` },
      tl: { q: R`The point $(5, 1)$ is reflected in the vertical line $x = 2$. Where does it go?`,
        h: R`How far is the point from the line?`,
        a: R`(-1, 1)`,
        y: R`$(5, 1)$ is 3 units to the right of $x = 2$, so its image is 3 units to the left: $x = 2 - 3 = -1$. A reflection in a vertical line does not change the $y$-coordinate.` },
      f: [
        { n: 'A translation', f: R`(\pa{x}, \pb{y}) \to (\pa{x} + \pc{p}, \ \pb{y} + \pd{q}) \text{ for the vector } \begin{pmatrix} \pc{p} \\ \pd{q} \end{pmatrix}`,
          p: [[R`x`, R`the point's distance across`], [R`y`, R`the point's distance up`], [R`p`, R`the move to the right (left if negative)`], [R`q`, R`the move up (down if negative)`]],
          d: R`A translation slides every point by the same amount, so the same numbers are added to every point.`,
          u: R`Drawing and describing translations. Describe one with the word translation and its column vector.` },
        { n: 'An enlargement', f: R`\text{image} = \text{centre} + \pa{k} \times \pb{\begin{pmatrix} \text{across} \\ \text{up} \end{pmatrix}}`,
          p: [[R`k`, R`the scale factor: image length $\div$ object length`], [R`\begin{pmatrix} \text{across} \\ \text{up} \end{pmatrix}`, R`the step from the centre to the original point`]],
          d: R`An enlargement stretches every point away from, or towards, the centre by the same factor, along the line from the centre.`,
          u: R`Drawing and describing enlargements. $k > 1$ makes the shape bigger, a fraction between 0 and 1 makes it smaller. Describe one with its scale factor and centre.` },
        { n: 'Rotations about the origin', f: R`90^\circ \text{ clockwise: } (\pa{x}, \pb{y}) \to (\pb{y}, -\pa{x}), \qquad 180^\circ\text{: } (\pa{x}, \pb{y}) \to (-\pa{x}, -\pb{y})`,
          p: [[R`x`, R`the point's distance across`], [R`y`, R`the point's distance up`]],
          d: R`Turning the step "across $x$, up $y$" clockwise through $90^\circ$ makes it "across $y$, down $x$". A half turn reverses both. For $90^\circ$ anticlockwise, $(x, y) \to (-y, x)$.`,
          u: R`Rotations about $(0, 0)$. About a corner or the midpoint of an edge, use the step from the centre to the point instead of $(x, y)$, then add it back on to the centre. Describe a rotation with its centre, angle and direction.` }
      ],
      s: [
        { q: R`Triangle $ABC$ has vertices $A(2, 1)$, $B(5, 1)$ and $C(2, 3)$. It is rotated $90^\circ$ clockwise about $A$. Find the coordinates of the image.`,
          st: [[R`A \to (2, 1)`, R`The centre of rotation does not move.`],
            [R`A \to B: \begin{pmatrix} 3 \\ 0 \end{pmatrix} \to \begin{pmatrix} 0 \\ -3 \end{pmatrix}`, R`Turn the step from the centre: $(x, y) \to (y, -x)$ for $90^\circ$ clockwise.`],
            [R`B' = (2 + 0,\ 1 - 3) = (2, -2)`, R`Add the turned step back on to the centre.`],
            [R`A \to C: \begin{pmatrix} 0 \\ 2 \end{pmatrix} \to \begin{pmatrix} 2 \\ 0 \end{pmatrix}, \text{ so } C' = (4, 1)`, R`The same for $C$. A quick sketch, or tracing paper, checks it.`]],
          a: R`(2, 1),\ (2, -2),\ (4, 1)` },
        { q: R`Triangle $A$ has vertices $(5, 4)$, $(9, 4)$ and $(5, 8)$. Triangle $B$ has vertices $(3, 2)$, $(5, 2)$ and $(3, 4)$. Describe fully the single transformation that maps $A$ onto $B$.`,
          st: [[R`\text{the same shape, but smaller}`, R`The image is the same way up and smaller, so it is an enlargement.`],
            [R`k = \dfrac{5 - 3}{9 - 5} = \dfrac24 = \dfrac12`, R`Scale factor: an image length divided by the matching original length.`],
            [R`(5, 4) \to (3, 2) \text{ and } (9, 4) \to (5, 2)`, R`Draw lines through matching corners and extend them.`],
            [R`\text{they meet at } (1, 0)`, R`Check: from $(1, 0)$ to $(5, 4)$ is $\begin{pmatrix} 4 \\ 4 \end{pmatrix}$, and half of it lands on $(3, 2)$.`]],
          a: R`\text{Enlargement, scale factor } \tfrac12, \text{ centre } (1, 0)` }
      ]
    }
  });
})();
