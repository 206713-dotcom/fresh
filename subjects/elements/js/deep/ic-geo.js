/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 Core · Geometry. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ic-construct': {
      tw: { q: R`On a map with scale $1 : 25\,000$, two villages are 8 cm apart. How far apart are they really, in kilometres?`,
        h: R`1 cm on the map is 25 000 cm on the ground. How many centimetres make a kilometre?`,
        a: R`2\ \text{km}`,
        y: R`$8 \times 25\,000 = 200\,000$ cm. There are 100 cm in a metre and 1000 m in a kilometre, so $100\,000$ cm in a kilometre: the villages are 2 km apart.` },
      tl: { q: R`You walk from $A$ to $B$ on a bearing of $070^\circ$. On which bearing must you walk to go straight back?`,
        h: R`Turning round to face the way you came is a half turn.`,
        a: R`250^\circ`,
        y: R`Facing back the other way adds $180^\circ$: $70 + 180 = 250$. If a bearing is more than $180^\circ$, subtract $180^\circ$ instead.` },
      f: [
        { n: 'Using a scale', f: R`1 : \pc{n} \;\Rightarrow\; \pa{\text{real length}} = \pb{\text{map length}} \times \pc{n}`,
          p: [[R`\text{real length}`, R`the true distance, in the same unit as the map length`], [R`\text{map length}`, R`the distance measured on the map or drawing`], [R`n`, R`the scale number`]],
          d: R`A scale of $1 : n$ means every real length is $n$ times the length on the map, in the same units.`,
          u: R`Maps and scale drawings. Divide by $n$ to go from real life to the map. Change units at the end: 100 cm = 1 m and 1000 m = 1 km.` },
        { n: 'A back bearing', f: R`\pa{\text{bearing back}} = \pb{\theta} \pm 180^\circ`,
          p: [[R`\text{bearing back}`, R`the bearing of the return journey`], [R`\theta`, R`the bearing there: add $180^\circ$ if it is less than $180^\circ$, subtract if it is more`]],
          d: R`Both bearings are measured clockwise from north, and the north lines at the two points are parallel. Facing the opposite way is a half turn.`,
          u: R`The bearing of $A$ from $B$ when you know the bearing of $B$ from $A$. Always write three figures: $045^\circ$, $205^\circ$.` }
      ],
      s: [
        { q: R`Using a ruler and compasses only, construct triangle $ABC$ with $AB = 7$ cm, $BC = 5$ cm and $AC = 6$ cm.`,
          st: [[R`\text{Draw } AB = 7 \text{ cm}`, R`Start with the longest side, drawn with a ruler.`],
            [R`\text{Arc of radius } 6 \text{ cm, centre } A`, R`Every point on this arc is 6 cm from $A$, so $C$ lies on it.`],
            [R`\text{Arc of radius } 5 \text{ cm, centre } B`, R`Every point on this arc is 5 cm from $B$, so $C$ lies on it too.`],
            [R`\text{Join } A \text{ and } B \text{ to the crossing point } C`, R`$C$ is the point on both arcs. Leave the arcs showing: they are the evidence of the construction.`]],
          a: R`\text{triangle } ABC \text{ with arcs shown}` },
        { q: R`A map has a scale of $1 : 50\,000$. (a) A road is 7.4 cm long on the map. Find its real length in kilometres. (b) Two towns are 6 km apart. How far apart are they on the map?`,
          st: [[R`7.4 \times 50\,000 = 370\,000\ \text{cm}`, R`Each centimetre on the map stands for 50 000 real centimetres.`],
            [R`370\,000\ \text{cm} = 3700\ \text{m} = 3.7\ \text{km}`, R`Divide by 100 for metres, then by 1000 for kilometres.`],
            [R`6\ \text{km} = 600\,000\ \text{cm}`, R`For (b), change the real distance to centimetres first.`],
            [R`600\,000 \div 50\,000 = 12\ \text{cm}`, R`Going from real life to the map, divide by the scale number.`]],
          a: R`\text{(a) } 3.7\ \text{km} \qquad \text{(b) } 12\ \text{cm}` }
      ]
    },

    'ic-similar': {
      tw: { q: R`A photo 10 cm wide and 15 cm high is enlarged so that it is 20 cm wide. How high is it now?`,
        h: R`The width has been doubled. What must happen to the height so the picture is not stretched?`,
        a: R`30\ \text{cm}`,
        y: R`For the picture to keep its shape, every length is multiplied by the same scale factor: $20 \div 10 = 2$, so the height is $15 \times 2 = 30$ cm.` },
      tl: { q: R`A side of 4 cm on one shape matches a side of 10 cm on a similar shape. Is the scale factor $6$ or $2.5$?`,
        h: R`Does a 2 cm side become 8 cm, or 5 cm?`,
        a: R`2.5`,
        y: R`Similar shapes are multiplied, not added to: $10 \div 4 = 2.5$. Adding 6 to every side would change the shape.` },
      f: [
        { n: 'Scale factor', f: R`\pa{k} = \dfrac{\pb{\text{new length}}}{\pc{\text{matching original length}}}`,
          p: [[R`k`, R`the scale factor: more than 1 for an enlargement, less than 1 for a reduction`], [R`\text{new length}`, R`a length on the image`], [R`\text{matching original length}`, R`the length it matches on the original`]],
          d: R`In similar shapes every length is multiplied by the same number, so dividing any matching pair gives that number.`,
          u: R`Every similar-shapes question. Make sure the two lengths match: corresponding sides, opposite equal angles.` },
        { n: 'Missing lengths', f: R`\pa{\text{large}} = \pc{\text{small}} \times \pb{k}, \qquad \pc{\text{small}} = \pa{\text{large}} \div \pb{k}`,
          p: [[R`\text{large}`, R`a length on the larger shape`], [R`k`, R`the scale factor from small to large`], [R`\text{small}`, R`the matching length on the smaller shape`]],
          d: R`Multiplying by $k$ enlarges; dividing by $k$ undoes it.`,
          u: R`Once $k$ is known. Check that the larger shape has the larger answer.` }
      ],
      s: { q: R`In triangle $ABC$, $D$ is on $AB$ and $E$ is on $AC$, with $DE$ parallel to $BC$. $AD = 4$ cm, $DB = 6$ cm and $DE = 3$ cm. Find $BC$.`,
        st: [[R`\triangle ADE \sim \triangle ABC`, R`$DE$ is parallel to $BC$, so the corresponding angles are equal and angle $A$ is shared: the triangles are similar.`],
          [R`AB = 4 + 6 = 10\ \text{cm}`, R`$AB$ matches $AD$; it is the whole side, not $DB$.`],
          [R`k = \dfrac{10}{4} = 2.5`, R`Scale factor from the small triangle to the large one.`],
          [R`BC = 3 \times 2.5 = 7.5\ \text{cm}`, R`$BC$ matches $DE$; going from small to large, multiply.`]],
        a: R`7.5\ \text{cm}` }
    },

    'ic-angles': {
      tw: { q: R`Tear the three corners off a paper triangle and put them side by side. What shape do the three angles make together?`,
        h: R`Try it with any triangle: the corners always fit together the same way.`,
        a: R`\text{a straight line}`,
        y: R`The three corners fit together along a straight line, so they add up to $180^\circ$, whatever the triangle.` },
      tl: { q: R`A regular hexagon has six equal angles. Walk all the way round it: how much do you turn altogether? How much at each corner?`,
        h: R`After one lap you are facing the way you started.`,
        a: R`360^\circ; \ 60^\circ`,
        y: R`One full lap is a turn of $360^\circ$, shared equally between six corners: $360 \div 6 = 60^\circ$. That is the exterior angle; the interior angle is $180 - 60 = 120^\circ$.` },
      f: [
        { n: 'Interior angle sum of a polygon', f: R`\pa{S} = (\pb{n} - 2) \times 180^\circ`,
          p: [[R`S`, R`the sum of the interior angles`], [R`n`, R`the number of sides`]],
          d: R`Lines from one corner to all the others cut the polygon into $n - 2$ triangles, and each triangle has $180^\circ$.`,
          u: R`Any polygon, regular or not. A pentagon: $3 \times 180 = 540^\circ$.` },
        { n: 'Angles of a regular polygon', f: R`\pa{e} = \dfrac{360^\circ}{\pb{n}}, \qquad \pc{i} = 180^\circ - \pa{e}`,
          p: [[R`e`, R`one exterior angle`], [R`n`, R`the number of sides`], [R`i`, R`one interior angle`]],
          d: R`The exterior angles of any polygon add up to $360^\circ$, and in a regular polygon they are all equal. An interior and an exterior angle lie on a straight line.`,
          u: R`Regular polygons only. Work backwards for the number of sides: $n = 360 \div e$.` },
        { n: 'Parallel lines', f: R`\pa{\text{corresponding}} = \pa{\text{equal}}, \quad \pb{\text{alternate}} = \pb{\text{equal}}, \quad \pc{\text{co-interior}}: a + b = 180^\circ`,
          p: [[R`\text{corresponding}`, R`angles in matching positions at the two crossings`], [R`\text{alternate}`, R`angles between the parallel lines, on opposite sides of the crossing line`], [R`\text{co-interior}`, R`angles between the parallel lines, on the same side of the crossing line`]],
          d: R`The crossing line meets both parallel lines at the same slope, so the four angles at one crossing repeat at the other.`,
          u: R`Any straight line crossing parallel lines. Give the name as the reason.` }
      ],
      s: { q: R`$AB$ is parallel to $CD$. A straight line crosses $AB$ at $P$ and $CD$ at $Q$. Angle $BPQ = (3x - 10)^\circ$ and angle $PQD = (2x + 15)^\circ$, and they are co-interior angles. Find $x$ and angle $BPQ$.`,
        st: [[R`(3x - 10) + (2x + 15) = 180`, R`Co-interior angles add up to $180^\circ$.`],
          [R`5x + 5 = 180`, R`Collect the $x$ terms and the numbers.`],
          [R`5x = 175 \;\Rightarrow\; x = 35`, R`Subtract 5, then divide by 5.`],
          [R`\angle BPQ = 3 \times 35 - 10 = 95^\circ`, R`Substitute back. Check: $2 \times 35 + 15 = 85$, and $95 + 85 = 180$.`]],
        a: R`x = 35, \ \angle BPQ = 95^\circ` }
    },

    'ic-circles': {
      tw: { q: R`Draw a circle and a diameter $AB$. Mark any point $C$ on the circle and join it to $A$ and $B$. Measure angle $ACB$. Try another point $C$.`,
        h: R`Measure carefully with a protractor. Does the answer change?`,
        a: R`90^\circ`,
        y: R`Wherever $C$ is on the circle, angle $ACB$ is $90^\circ$: the angle in a semicircle is a right angle.` },
      tl: { q: R`A wheel rests on flat ground. What angle does the spoke to the touching point make with the ground?`,
        h: R`The ground is a tangent to the wheel, and the spoke is a radius.`,
        a: R`90^\circ`,
        y: R`The tangent is perpendicular to the radius at the point of contact, so the spoke meets the ground at $90^\circ$.` },
      f: [
        { n: 'Angle in a semicircle', f: R`AB \text{ a diameter} \;\Rightarrow\; \angle \pa{ACB} = 90^\circ`,
          p: [[R`ACB`, R`the angle at any point $C$ on the circle, standing on the diameter $AB$`]],
          d: R`$OA$, $OB$ and $OC$ are radii, so triangles $OAC$ and $OBC$ are isosceles: angle $OCA =$ angle $A$ and angle $OCB =$ angle $B$. So angle $C =$ angle $A +$ angle $B$, and as the three angles of triangle $ABC$ add up to $180^\circ$, angle $C$ is half of it: $90^\circ$.`,
          u: R`Any triangle drawn on a diameter with its third corner on the circle. The right angle is at the point on the circle.` },
        { n: 'Tangent and radius', f: R`\angle \pa{OTP} = 90^\circ`,
          p: [[R`OTP`, R`the angle between the radius $OT$ and the tangent $PT$, at the point of contact $T$`]],
          d: R`The radius to the point of contact is the shortest line from the centre to the tangent, and the shortest line to a straight line is perpendicular to it.`,
          u: R`Any question with a tangent: draw the radius to the point of contact and mark the right angle. Often followed by angles in a triangle or Pythagoras.` }
      ],
      s: [
        { q: R`$A$ and $B$ are points on a circle with centre $O$. $TA$ is a tangent at $A$, and angle $TAB = 62^\circ$. Find angle $AOB$.`,
          st: [[R`\angle OAT = 90^\circ`, R`The tangent is perpendicular to the radius.`],
            [R`\angle OAB = 90 - 62 = 28^\circ`, R`Angle $OAT$ is split into angles $OAB$ and $BAT$.`],
            [R`\angle OBA = 28^\circ`, R`$OA = OB$ (radii), so triangle $OAB$ is isosceles.`],
            [R`\angle AOB = 180 - 28 - 28 = 124^\circ`, R`Angles in a triangle add up to $180^\circ$.`]],
          a: R`124^\circ` },
        { q: R`A circle with centre $O$ has radius 5 cm. $PT$ is a tangent touching the circle at $T$, and $OP = 13$ cm. Find $PT$.`,
          st: [[R`\angle OTP = 90^\circ`, R`Tangent perpendicular to radius, so triangle $OTP$ is right-angled at $T$.`],
            [R`PT^2 = 13^2 - 5^2 = 169 - 25 = 144`, R`Pythagoras: $OP$ is the hypotenuse, opposite the right angle.`],
            [R`PT = 12\ \text{cm}`, R`Square root.`]],
          a: R`12\ \text{cm}` }
      ]
    }
  });
})();
