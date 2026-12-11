/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 · Transformations and vectors. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ig-transform': {
      tw: { q: R`A shape is enlarged by scale factor 2 from a centre $O$. One of its corners is 3 cm from $O$. How far from $O$ is that corner's image, and in which direction?`,
        h: R`The scale factor multiplies distances from the centre.`,
        a: R`6\ \text{cm, in the same direction}`,
        y: R`An enlargement multiplies every distance from the centre by the scale factor, along the same line from the centre. A negative scale factor would put the image on the other side of $O$.` },
      tl: { q: R`The point $(3, 1)$ is reflected in the line $y = x$. Where does it go?`,
        h: R`Sketch it: the line $y = x$ runs at $45^\circ$ through the origin.`,
        a: R`(1, 3)`,
        y: R`Reflecting in $y = x$ swaps the coordinates: $(3, 1) \to (1, 3)$. The mirror line $y = x$ is the perpendicular bisector of the segment between them.` },
      f: [
        { n: 'An enlargement', f: R`\pa{\overrightarrow{OP'}} = \pb{k}\,\pc{\overrightarrow{OP}}`,
          p: [[R`\overrightarrow{OP'}`, R`from the centre to the image of the point`], [R`k`, R`the scale factor`], [R`\overrightarrow{OP}`, R`from the centre to the original point`]],
          d: R`An enlargement stretches every point away from, or towards, the centre by the same factor, along the line from the centre.`,
          u: R`Drawing and describing enlargements. $0 < k < 1$ makes the shape smaller; $k < 0$ puts it on the other side of the centre, upside down. Describe one with its centre and scale factor.` },
        { n: 'A rotation of 90° about the origin', f: R`(\pa{x}, \pb{y}) \to (-\pb{y}, \pa{x})`,
          p: [[R`x`, R`the point's distance across`], [R`y`, R`the point's distance up`]],
          d: R`Turning the step "across $x$, up $y$" anticlockwise through $90^\circ$ makes it "left $y$, up $x$".`,
          u: R`Rotations of $90^\circ$ anticlockwise about $(0, 0)$. For $180^\circ$: $(x, y) \to (-x, -y)$; for $90^\circ$ clockwise: $(x, y) \to (y, -x)$. Describe a rotation with its centre, angle and direction.` }
      ],
      s: { q: R`Triangle $T$ has vertices $(1, 1)$, $(3, 1)$ and $(1, 2)$. (a) Enlarge $T$ by scale factor $-2$ with centre $(0, 0)$, and give the vertices of the image. (b) Describe fully the single transformation that maps the image back onto $T$.`,
        st: [[R`(x, y) \to (-2x, -2y)`, R`With centre $(0, 0)$, an enlargement multiplies both coordinates by the scale factor.`],
          [R`(1, 1) \to (-2, -2), \ \ (3, 1) \to (-6, -2), \ \ (1, 2) \to (-2, -4)`, R`The negative factor puts the image on the other side of the origin, upside down and twice the size.`],
          [R`\text{scale factor back} = \dfrac{1}{-2} = -\dfrac12`, R`To undo a scale factor of $-2$, use its reciprocal.`],
          [R`\text{enlargement, scale factor } -\tfrac12, \text{ centre } (0, 0)`, R`A full description names the transformation, the scale factor and the centre.`]],
        a: R`(-2, -2),\ (-6, -2),\ (-2, -4); \ \text{enlargement, s.f. } -\tfrac12, \text{ centre } (0, 0)` }
    },

    'ig-vectors': {
      tw: { q: R`You move $\begin{pmatrix} 3 \\ 4 \end{pmatrix}$ and then $\begin{pmatrix} 2 \\ -1 \end{pmatrix}$. What single move does the same job?`,
        h: R`Add the moves across, then the moves up.`,
        a: R`\begin{pmatrix} 5 \\ 3 \end{pmatrix}`,
        y: R`3 right then 2 right is 5 right; 4 up then 1 down is 3 up. Vectors add part by part, and the order does not matter.` },
      tl: { q: R`$A$ is at $(1, 2)$ and $B$ is at $(4, 6)$. Which vector takes you from $A$ to $B$, and how long is it?`,
        h: R`How far across, and how far up?`,
        a: R`\begin{pmatrix} 3 \\ 4 \end{pmatrix}, \ \text{length } 5`,
        y: R`From $A$ to $B$ is 3 across and 4 up, so $\overrightarrow{AB} = \mathbf b - \mathbf a = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$. Its magnitude is $\sqrt{3^2 + 4^2} = 5$.` },
      f: [
        { n: 'From one point to another', f: R`\pa{\overrightarrow{AB}} = \pb{\mathbf b} - \pc{\mathbf a}`,
          p: [[R`\overrightarrow{AB}`, R`the journey from $A$ to $B$`], [R`\mathbf b`, R`the position vector of $B$, the end`], [R`\mathbf a`, R`the position vector of $A$, the start`]],
          d: R`Go from $A$ back to the origin, which is $-\mathbf a$, then out to $B$, which is $+\mathbf b$.`,
          u: R`Any vector between two points: end minus start.` },
        { n: 'Magnitude', f: R`\left|\begin{pmatrix} \pa{x} \\ \pb{y} \end{pmatrix}\right| = \sqrt{\pa{x}^2 + \pb{y}^2}`,
          p: [[R`x`, R`the distance across`], [R`y`, R`the distance up`]],
          d: R`The vector is the hypotenuse of a right-angled triangle with sides $x$ and $y$.`,
          u: R`The length of a vector, the distance between two points, or a speed from a velocity.` },
        { n: 'Parallel vectors and collinear points', f: R`\pa{\overrightarrow{AB}} = \pb{k}\,\pc{\overrightarrow{BC}}`,
          p: [[R`\overrightarrow{AB}`, R`one vector`], [R`k`, R`a number`], [R`\overrightarrow{BC}`, R`another vector`]],
          d: R`If one vector is a multiple of another, they point the same way or opposite ways, so they are parallel. If they also share the point $B$, all three points lie on one line.`,
          u: R`Proving that lines are parallel, or that three points are collinear, in vector geometry.` }
      ],
      s: { q: R`$OABC$ is a parallelogram with $\overrightarrow{OA} = \mathbf a$ and $\overrightarrow{OC} = \mathbf c$. $M$ is the midpoint of $AB$, and $P$ lies on $OB$ with $OP : PB = 2 : 1$. Show that $C$, $P$ and $M$ lie on a straight line.`,
        st: [[R`\overrightarrow{AB} = \overrightarrow{OC} = \mathbf c, \quad \overrightarrow{OB} = \mathbf a + \mathbf c`, R`Opposite sides of a parallelogram are equal vectors.`],
          [R`\overrightarrow{OM} = \mathbf a + \tfrac12\mathbf c`, R`Go to $A$, then halfway along $AB$.`],
          [R`\overrightarrow{OP} = \tfrac23(\mathbf a + \mathbf c)`, R`$OP : PB = 2 : 1$, so $P$ is $\frac23$ of the way along $OB$.`],
          [R`\overrightarrow{CP} = \overrightarrow{OP} - \overrightarrow{OC} = \tfrac23\mathbf a - \tfrac13\mathbf c`, R`End minus start.`],
          [R`\overrightarrow{CM} = \overrightarrow{OM} - \overrightarrow{OC} = \mathbf a - \tfrac12\mathbf c`, R`End minus start again.`],
          [R`\overrightarrow{CP} = \tfrac23\left(\mathbf a - \tfrac12\mathbf c\right) = \tfrac23\,\overrightarrow{CM}`, R`$\overrightarrow{CP}$ is a multiple of $\overrightarrow{CM}$, so they are parallel; they share the point $C$, so $C$, $P$ and $M$ are on one straight line.`]],
        a: R`\overrightarrow{CP} = \tfrac23\overrightarrow{CM}, \text{ so } C, P, M \text{ are collinear}` }
    }
  });
})();
