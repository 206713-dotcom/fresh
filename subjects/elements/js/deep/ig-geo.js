/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 · Geometry. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ig-construct': {
      tw: { q: R`On a map with scale $1 : 25\,000$, two villages are 8 cm apart. How far apart are they really, in kilometres?`,
        h: R`1 cm on the map is 25 000 cm on the ground. How many centimetres make a kilometre?`,
        a: R`2\ \text{km}`,
        y: R`$8 \times 25\,000 = 200\,000$ cm. There are $100\,000$ cm in a kilometre, so the villages are 2 km apart.` },
      tl: { q: R`The bearing of $B$ from $A$ is $070^\circ$. What is the bearing of $A$ from $B$?`,
        h: R`Turning round to face the way you came is a half turn.`,
        a: R`250^\circ`,
        y: R`Facing back the other way adds $180^\circ$: $70 + 180 = 250$. If a bearing is more than $180^\circ$, subtract $180^\circ$ instead.` },
      f: [
        { n: 'Using a scale', f: R`1 : \pc{n} \;\Rightarrow\; \pa{\text{real length}} = \pb{\text{map length}} \times \pc{n}`,
          p: [[R`\text{real length}`, R`the true distance, in the same unit as the map length`], [R`\text{map length}`, R`the distance measured on the map`], [R`n`, R`the scale number`]],
          d: R`A scale of $1 : n$ means every length on the map is $n$ times smaller than in real life, in the same units.`,
          u: R`Maps and scale drawings. Change the units at the end: 100 cm = 1 m and 100 000 cm = 1 km. Areas scale by $n^2$.` },
        { n: 'A back bearing', f: R`\pa{\text{bearing back}} = \pb{\theta} \pm 180^\circ`,
          p: [[R`\text{bearing back}`, R`the bearing of the return journey`], [R`\theta`, R`the bearing there: add $180^\circ$ if it is less than $180^\circ$, subtract if it is more`]],
          d: R`Both bearings are measured clockwise from north, and the north lines at the two points are parallel. Facing the opposite way is a half turn.`,
          u: R`The bearing of $A$ from $B$ when you know the bearing of $B$ from $A$. For other angles, use the parallel north lines and co-interior angles.` }
      ],
      s: { q: R`A map has a scale of $1 : 50\,000$. (a) A road is 7.4 cm long on the map. Find its real length in kilometres. (b) A lake has a real area of $3.2\ \text{km}^2$. Find its area on the map.`,
        st: [[R`7.4 \times 50\,000 = 370\,000\ \text{cm}`, R`Each centimetre on the map stands for 50 000 real centimetres.`],
          [R`370\,000\ \text{cm} = 3.7\ \text{km}`, R`There are 100 000 cm in 1 km.`],
          [R`1\ \text{cm} \text{ on the map} = 50\,000\ \text{cm} = 0.5\ \text{km}`, R`For (b), first find what 1 cm stands for.`],
          [R`1\ \text{cm}^2 \text{ on the map} = 0.5^2 = 0.25\ \text{km}^2`, R`A 1 cm square on the map is a 0.5 km by 0.5 km square on the ground: areas scale by the square.`],
          [R`3.2 \div 0.25 = 12.8\ \text{cm}^2`, R`Count how many of those squares make up the lake.`]],
        a: R`\text{(a) } 3.7\ \text{km} \qquad \text{(b) } 12.8\ \text{cm}^2` }
    },

    'ig-similar': {
      tw: { q: R`A photo is enlarged so that every length doubles. Does the enlargement need twice as much ink, or more?`,
        h: R`How many copies of the small photo fit inside the big one?`,
        a: R`4 \text{ times as much}`,
        y: R`Doubling the width and the height fits $2 \times 2 = 4$ copies of the original inside. Areas scale by the square of the length factor.` },
      tl: { q: R`Two similar cylinders: one is 3 times as tall as the other. How many times as much does it hold?`,
        h: R`Every length is multiplied by 3: the height, and both directions across.`,
        a: R`27`,
        y: R`A volume multiplies three lengths together, and each one is $\times 3$, so the volume is $\times 3^3 = 27$.` },
      f: [
        { n: 'Scale factors for length, area and volume', f: R`\text{length} \times \pa{k}, \qquad \text{area} \times \pb{k^2}, \qquad \text{volume} \times \pc{k^3}`,
          p: [[R`k`, R`the length scale factor: new length ÷ old length`], [R`k^2`, R`the area factor`], [R`k^3`, R`the volume factor`]],
          d: R`An area is a length times a length, so both factors of $k$ multiply: $k \times k$. A volume has three lengths: $k^3$.`,
          u: R`Similar shapes and solids. Given an area or a volume ratio, take the square root or the cube root to get back to $k$ first.` },
        { n: 'Similar triangles', f: R`\dfrac{\pa{PQ}}{\pb{AB}} = \dfrac{\pa{QR}}{\pb{BC}} = \dfrac{\pa{RP}}{\pb{CA}} = k`,
          p: [[R`PQ,\ QR,\ RP`, R`the sides of the larger triangle`], [R`AB,\ BC,\ CA`, R`the matching sides of the smaller triangle, opposite the equal angles`]],
          d: R`If the angles are equal, one triangle is an enlargement of the other, so every side is multiplied by the same factor $k$.`,
          u: R`Missing lengths in similar triangles. Match the sides opposite equal angles. Two pairs of equal angles prove two triangles are similar.` }
      ],
      s: { q: R`Two similar bottles have heights 12 cm and 18 cm. The smaller bottle holds 400 ml. (a) How much does the larger bottle hold? (b) The surface area of the larger bottle is $540\ \text{cm}^2$. Find the surface area of the smaller bottle.`,
        st: [[R`k = \dfrac{18}{12} = 1.5`, R`The length scale factor from small to large.`],
          [R`\text{volume factor} = 1.5^3 = 3.375`, R`Volumes scale by $k^3$.`],
          [R`400 \times 3.375 = 1350\ \text{ml}`, R`Multiply the smaller volume by the volume factor.`],
          [R`\text{area factor} = 1.5^2 = 2.25`, R`Areas scale by $k^2$.`],
          [R`540 \div 2.25 = 240\ \text{cm}^2`, R`Going from large to small, divide by the factor.`]],
        a: R`\text{(a) } 1350\ \text{ml} \qquad \text{(b) } 240\ \text{cm}^2` }
    },

    'ig-angles': {
      tw: { q: R`Without measuring: what do the interior angles of a hexagon add up to?`,
        h: R`Split the hexagon into triangles from one corner.`,
        a: R`720^\circ`,
        y: R`From one corner, 3 diagonals split the hexagon into 4 triangles of $180^\circ$ each: $4 \times 180 = 720$. An $n$-sided polygon splits into $n - 2$ triangles.` },
      tl: { q: R`A regular polygon has exterior angles of $24^\circ$. How many sides does it have?`,
        h: R`Walk round the polygon. How far do you turn altogether?`,
        a: R`15`,
        y: R`Walking once round any polygon turns you through $360^\circ$ in total. Each turn is $24^\circ$, so there are $360 \div 24 = 15$ corners.` },
      f: [
        { n: 'Interior angles of a polygon', f: R`\pa{S} = (\pb{n} - 2) \times 180^\circ`,
          p: [[R`S`, R`the sum of the interior angles`], [R`n`, R`the number of sides`]],
          d: R`From one vertex, $n - 3$ diagonals cut the polygon into $n - 2$ triangles, and the angles of each triangle add to $180^\circ$.`,
          u: R`Any polygon, regular or not. In a regular polygon each interior angle is $\frac{S}{n}$.` },
        { n: 'Exterior angles of a regular polygon', f: R`\pa{n} \times \pb{e} = 360^\circ`,
          p: [[R`n`, R`the number of sides`], [R`e`, R`each exterior angle: the turn at each corner`]],
          d: R`Walking once round the polygon you turn through one full turn, $360^\circ$, made of $n$ equal turns.`,
          u: R`Regular polygons: from the number of sides to the exterior angle and back. The interior angle is $180^\circ - e$.` }
      ],
      s: { q: R`Each interior angle of a regular polygon is $156^\circ$. Find the number of sides, and the sum of the interior angles.`,
        st: [[R`e = 180^\circ - 156^\circ = 24^\circ`, R`An interior and an exterior angle lie on a straight line, so they add to $180^\circ$.`],
          [R`n = \dfrac{360^\circ}{24^\circ} = 15`, R`The exterior angles add to $360^\circ$, and here they are all equal.`],
          [R`S = (15 - 2) \times 180^\circ = 2340^\circ`, R`The interior angle sum with $n = 15$.`],
          [R`15 \times 156^\circ = 2340^\circ`, R`Check: 15 equal angles of $156^\circ$ give the same total.`]],
        a: R`15 \text{ sides}; \ 2340^\circ` }
    },

    'ig-circles': {
      tw: { q: R`Draw a circle and a diameter, and pick a point on the circle. Join the point to both ends of the diameter. What is the angle at the point, wherever you put it?`,
        h: R`Try the point at the very top of the circle.`,
        a: R`90^\circ`,
        y: R`The angle in a semicircle is always $90^\circ$. It is a special case of the angle at the centre being twice the angle at the circumference: a diameter makes $180^\circ$ at the centre.` },
      tl: { q: R`A cyclic quadrilateral has an angle of $70^\circ$. What is the angle opposite it?`,
        h: R`Opposite angles of a cyclic quadrilateral are linked.`,
        a: R`110^\circ`,
        y: R`Opposite angles of a cyclic quadrilateral add to $180^\circ$, so $180 - 70 = 110$. Their arcs make the whole circle, $360^\circ$ at the centre, which is $180^\circ$ at the circumference.` },
      f: [
        { n: 'The angle at the centre', f: R`\pa{\angle AOB} = 2 \times \pb{\angle APB}`,
          p: [[R`\angle AOB`, R`the angle at the centre $O$, standing on the arc $AB$`], [R`\angle APB`, R`the angle at the circumference at $P$, standing on the same arc`]],
          d: R`Join $P$ to $O$. This makes two isosceles triangles, since $OA$, $OB$ and $OP$ are radii. The outside angle of each one at $O$ is twice its base angle, and adding the two gives twice the angle at $P$.`,
          u: R`An angle at the centre and an angle at the circumference on the same arc. With a diameter, $180^\circ$ at the centre, it gives the angle in a semicircle, $90^\circ$.` },
        { n: 'A cyclic quadrilateral', f: R`\pa{\angle A} + \pb{\angle C} = 180^\circ`,
          p: [[R`\angle A`, R`an angle of the quadrilateral`], [R`\angle C`, R`the angle opposite it`]],
          d: R`The angles at the centre on the two arcs make $360^\circ$. Each angle at the circumference is half of its arc's angle at the centre, so the pair make $180^\circ$.`,
          u: R`Any quadrilateral with all four corners on a circle.` }
      ],
      s: { q: R`$A$, $B$, $C$ and $D$ lie on a circle with centre $O$. Angle $AOC = 130^\circ$. $B$ lies on the major arc $AC$ and $D$ on the minor arc. Find angle $ABC$ and angle $ADC$, giving reasons.`,
        st: [[R`\angle ABC = \tfrac12 \times 130^\circ = 65^\circ`, R`The angle at the centre is twice the angle at the circumference on the same arc, the minor arc $AC$.`],
          [R`\angle ADC = 180^\circ - 65^\circ = 115^\circ`, R`$ABCD$ is a cyclic quadrilateral, so opposite angles add to $180^\circ$.`],
          [R`\text{reflex } \angle AOC = 360^\circ - 130^\circ = 230^\circ`, R`Check another way: angles around a point add to $360^\circ$.`],
          [R`\angle ADC = \tfrac12 \times 230^\circ = 115^\circ`, R`$D$ stands on the major arc, which makes the reflex angle at the centre.`]],
        a: R`\angle ABC = 65^\circ, \quad \angle ADC = 115^\circ` }
    }
  });
})();
