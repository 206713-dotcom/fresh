/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 · Trigonometry. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ig-pyth': {
      tw: { q: R`A ladder 5 m long leans against a wall with its foot 3 m from the wall. How high up the wall does it reach?`,
        h: R`The ladder, the wall and the ground make a right-angled triangle. Which side is the ladder?`,
        a: R`4\ \text{m}`,
        y: R`The ladder is the hypotenuse: $3^2 + h^2 = 5^2$, so $h^2 = 25 - 9 = 16$ and $h = 4$.` },
      tl: { q: R`A ramp rises 1 m over a horizontal distance of 10 m. Without a calculator: is its angle with the ground more or less than $45^\circ$? Why?`,
        h: R`At $45^\circ$ the rise and the run are equal.`,
        a: R`\text{less: } \tan\theta = 0.1`,
        y: R`$\tan\theta = \frac{\text{opp}}{\text{adj}} = \frac{1}{10}$. At $45^\circ$ the opposite and adjacent sides are equal, $\tan 45^\circ = 1$, so this gentle ramp is far below it: $\theta = \tan^{-1}0.1 \approx 5.7^\circ$.` },
      f: [
        { n: "Pythagoras' theorem", f: R`\pa{a}^2 + \pb{b}^2 = \pc{c}^2`,
          p: [[R`a`, R`one of the two shorter sides`], [R`b`, R`the other shorter side`], [R`c`, R`the hypotenuse: the longest side, opposite the right angle`]],
          d: R`Four copies of the triangle fit inside a square of side $a + b$, leaving a tilted square of side $c$ in the middle. So $(a + b)^2 = 4 \times \frac12ab + c^2$, which simplifies to $a^2 + b^2 = c^2$.`,
          u: R`Right-angled triangles only. For a shorter side, subtract: $a^2 = c^2 - b^2$.` },
        { n: 'Sine, cosine and tangent', f: R`\sin\theta = \dfrac{\pa{\text{opp}}}{\pc{\text{hyp}}}, \quad \cos\theta = \dfrac{\pb{\text{adj}}}{\pc{\text{hyp}}}, \quad \tan\theta = \dfrac{\pa{\text{opp}}}{\pb{\text{adj}}}`,
          p: [[R`\text{opp}`, R`the side opposite the angle $\theta$`], [R`\text{adj}`, R`the side next to $\theta$ that is not the hypotenuse`], [R`\text{hyp}`, R`the hypotenuse`]],
          d: R`All right-angled triangles with the same angle $\theta$ are similar, so the ratios of their sides are fixed numbers that depend only on $\theta$. Sine, cosine and tangent are the names of those ratios.`,
          u: R`Right-angled triangles. Label the sides from the angle, then choose the ratio that links the side you know to the side you want. For an angle use $\sin^{-1}$, $\cos^{-1}$ or $\tan^{-1}$, with the calculator in degrees.` }
      ],
      s: { q: R`From the top of a cliff 80 m high, the angle of depression of a boat is $23^\circ$. Find the horizontal distance from the foot of the cliff to the boat.`,
        st: [[R`\text{angle of elevation from the boat} = 23^\circ`, R`The angles of depression and elevation are alternate angles between horizontal lines, so they are equal.`],
          [R`\tan 23^\circ = \dfrac{\text{opp}}{\text{adj}} = \dfrac{80}{d}`, R`From the boat, the 80 m cliff is opposite the angle and the distance $d$ is adjacent: use tan.`],
          [R`d = \dfrac{80}{\tan 23^\circ}`, R`Multiply both sides by $d$, then divide by $\tan 23^\circ$.`],
          [R`= \dfrac{80}{0.4244\ldots} = 188.4\ldots`, R`Calculator in degrees.`]],
        a: R`188\ \text{m} \;\; (3 \text{ s.f.})` }
    },

    'ig-trigfun': {
      tw: { q: R`$\sin 30^\circ = 0.5$. Can you find another angle between $0^\circ$ and $180^\circ$ whose sine is also 0.5?`,
        h: R`The graph of $y = \sin x$ is symmetrical about $x = 90^\circ$.`,
        a: R`150^\circ`,
        y: R`The sine graph rises to 1 at $90^\circ$ and falls back the same way, so $\sin(180^\circ - 30^\circ) = \sin 30^\circ$: $\sin 150^\circ = 0.5$. A calculator only ever gives the first one.` },
      tl: { q: R`Draw an equilateral triangle with sides of 2 and cut it in half. Use the half to find $\sin 30^\circ$ and $\cos 30^\circ$ exactly.`,
        h: R`The half has hypotenuse 2 and shortest side 1. Find the third side with Pythagoras.`,
        a: R`\sin 30^\circ = \tfrac12, \quad \cos 30^\circ = \tfrac{\sqrt3}{2}`,
        y: R`The half has angles $30^\circ$, $60^\circ$ and $90^\circ$, and sides 1, $\sqrt{4 - 1} = \sqrt3$ and 2. The side opposite $30^\circ$ is 1, so $\sin 30^\circ = \frac12$ and $\cos 30^\circ = \frac{\sqrt3}{2}$.` },
      f: [
        { n: 'The second solution', f: R`\sin \pa{x} = \sin(\pb{180^\circ} - \pa{x}), \qquad \cos \pa{x} = \cos(\pc{360^\circ} - \pa{x})`,
          p: [[R`x`, R`the angle your calculator gives`], [R`180^\circ - x`, R`the other angle with the same sine`], [R`360^\circ - x`, R`the other angle with the same cosine`]],
          d: R`The sine graph is symmetrical about $90^\circ$ and the cosine graph about $180^\circ$, so each value comes up twice between $0^\circ$ and $360^\circ$.`,
          u: R`Solving $\sin x = k$ or $\cos x = k$ for $0^\circ \le x \le 360^\circ$: one angle from the calculator, the other from the symmetry. For $\tan x = k$ the second solution is $x + 180^\circ$.` },
        { n: 'Periods', f: R`\sin(\pa{x} + \pb{360^\circ}) = \sin \pa{x}, \qquad \tan(\pa{x} + \pc{180^\circ}) = \tan \pa{x}`,
          p: [[R`x`, R`any angle`], [R`360^\circ`, R`the period of sine and cosine`], [R`180^\circ`, R`the period of tangent`]],
          d: R`A full turn brings you back to where you started, so sine and cosine repeat every $360^\circ$. Tangent repeats twice as often.`,
          u: R`Sketching the graphs, and finding solutions outside $0^\circ$ to $360^\circ$.` }
      ],
      s: { q: R`Solve $\cos x = -0.4$ for $0^\circ \le x \le 360^\circ$.`,
        st: [[R`x = \cos^{-1}(-0.4) = 113.57\ldots^\circ`, R`The calculator gives one solution, between $0^\circ$ and $180^\circ$.`],
          [R`\cos x = \cos(360^\circ - x)`, R`The cosine graph is symmetrical about $180^\circ$.`],
          [R`x = 360^\circ - 113.57\ldots^\circ = 246.42\ldots^\circ`, R`The second solution.`],
          [R`x = 113.6^\circ \text{ or } 246.4^\circ`, R`Both are in the range. Check: $\cos 246.4^\circ \approx -0.40$.`]],
        a: R`x = 113.6^\circ \text{ or } x = 246.4^\circ` }
    },

    'ig-sincos': {
      tw: { q: R`In a triangle, side $a$ is opposite angle $A$ and side $b$ is opposite angle $B$. If angle $A$ is bigger than angle $B$, which side is longer?`,
        h: R`Imagine opening an angle wider: what happens to the side across from it?`,
        a: R`a`,
        y: R`The bigger the angle, the longer the side opposite it. The sine rule makes this exact: $\frac{a}{\sin A} = \frac{b}{\sin B}$, so the sides are in the same ratio as the sines of their opposite angles.` },
      tl: { q: R`Two sides of a triangle are 5 cm and 8 cm, with $60^\circ$ between them. Can you use SOH CAH TOA to find the third side? If not, what would you use?`,
        h: R`Is there a right angle?`,
        a: R`\text{No: the cosine rule}`,
        y: R`There is no right angle, so SOH CAH TOA does not apply. With two sides and the angle between them, the cosine rule works: $c^2 = 25 + 64 - 80\cos 60^\circ = 49$, so $c = 7$.` },
      f: [
        { n: 'The sine rule', f: R`\dfrac{\pa{a}}{\sin \pb{A}} = \dfrac{\pa{b}}{\sin \pb{B}} = \dfrac{\pa{c}}{\sin \pb{C}}`,
          p: [[R`a,\ b,\ c`, R`the sides`], [R`A,\ B,\ C`, R`the angles, each opposite the side with the same letter`]],
          d: R`Drop a perpendicular of height $h$ from $C$ to the side $c$. Then $h = b\sin A$ and also $h = a\sin B$, so $b\sin A = a\sin B$, which rearranges to $\frac{a}{\sin A} = \frac{b}{\sin B}$.`,
          u: R`When you know a side and its opposite angle, and one more side or angle. For an angle, use it upside down, $\frac{\sin A}{a} = \frac{\sin B}{b}$, and remember that $180^\circ - B$ may also work.` },
        { n: 'The cosine rule', f: R`\pa{a}^2 = \pb{b}^2 + \pb{c}^2 - 2\pb{b}\pb{c}\cos \pc{A}`,
          p: [[R`a`, R`the side opposite the angle $A$`], [R`b,\ c`, R`the two sides that make the angle`], [R`A`, R`the angle between $b$ and $c$`]],
          d: R`It is Pythagoras with a correction. When $A = 90^\circ$, $\cos A = 0$ and it becomes $a^2 = b^2 + c^2$; a smaller angle makes $a$ shorter, a larger one makes it longer.`,
          u: R`Two sides and the angle between them, for the third side; or three sides, for an angle: $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$.` },
        { n: 'The area of a triangle', f: R`\text{Area} = \tfrac12\pa{a}\pa{b}\sin \pb{C}`,
          p: [[R`a,\ b`, R`two sides`], [R`C`, R`the angle between them`]],
          d: R`With $a$ as the base, the perpendicular height is $b\sin C$, and the area is $\frac12 \times \text{base} \times \text{height}$.`,
          u: R`The area of any triangle when you know two sides and the angle between them.` }
      ],
      s: { q: R`In triangle $ABC$, $AB = 7$ cm, $AC = 10$ cm and angle $BAC = 50^\circ$. Find (a) $BC$, (b) angle $ABC$, (c) the area of the triangle.`,
        st: [[R`BC^2 = 7^2 + 10^2 - 2 \times 7 \times 10 \times \cos 50^\circ`, R`Two sides and the angle between them: the cosine rule.`],
          [R`= 149 - 89.99\ldots = 59.00\ldots \;\Rightarrow\; BC = 7.681\ldots`, R`Take the square root at the end, keeping the full value in the calculator.`],
          [R`\cos B = \dfrac{AB^2 + BC^2 - AC^2}{2 \times AB \times BC} = \dfrac{49 + 59.00\ldots - 100}{2 \times 7 \times 7.681\ldots}`, R`For angle $B$, the rearranged cosine rule gives one answer. The sine rule here would leave a choice between $B$ and $180^\circ - B$.`],
          [R`\cos B = 0.0744\ldots \;\Rightarrow\; B = 85.7^\circ`, R`$\cos^{-1}$.`],
          [R`\text{Area} = \tfrac12 \times 7 \times 10 \times \sin 50^\circ = 26.81\ldots`, R`Two sides and the angle between them.`]],
        a: R`\text{(a) } 7.68\ \text{cm} \quad \text{(b) } 85.7^\circ \quad \text{(c) } 26.8\ \text{cm}^2` }
    },

    'ig-3d': {
      tw: { q: R`A box is 3 cm by 4 cm by 12 cm. Can a straight stick 13 cm long fit inside it?`,
        h: R`First find the diagonal across the bottom of the box, then go up.`,
        a: R`\text{Yes, exactly: the diagonal is } 13\ \text{cm}`,
        y: R`The diagonal of the base is $\sqrt{3^2 + 4^2} = 5$. Going up 12 from there: $\sqrt{5^2 + 12^2} = 13$. So a 13 cm stick just fits from corner to corner.` },
      tl: { q: R`A pole stands upright on flat ground, and a wire runs from its top to a peg in the ground. Which angle is "the angle between the wire and the ground"?`,
        h: R`Look for the right-angled triangle that stands on the ground.`,
        a: R`\text{the angle at the peg, between the wire and the line to the foot of the pole}`,
        y: R`The angle between a line and a plane is the angle between the line and its "shadow" on the plane: here, the line along the ground from the peg to the foot of the pole. The pole, that line and the wire make a right-angled triangle.` },
      f: [
        { n: 'The diagonal of a cuboid', f: R`\pa{d} = \sqrt{\pb{a}^2 + \pc{b}^2 + \pd{c}^2}`,
          p: [[R`d`, R`the diagonal from one corner to the opposite corner`], [R`a`, R`the length`], [R`b`, R`the width`], [R`c`, R`the height`]],
          d: R`Pythagoras twice. The diagonal of the base is $\sqrt{a^2 + b^2}$, and it meets the vertical edge $c$ at a right angle, so $d^2 = (a^2 + b^2) + c^2$.`,
          u: R`The longest straight line in a cuboid. The same idea finds lengths in any solid with right angles.` },
        { n: 'The angle between a line and a plane', f: R`\tan\pa{\theta} = \dfrac{\pb{\text{height above the plane}}}{\pc{\text{length of the shadow}}}`,
          p: [[R`\theta`, R`the angle between the line and the plane`], [R`\text{height above the plane}`, R`the perpendicular distance from the top of the line down to the plane`], [R`\text{length of the shadow}`, R`the projection of the line on the plane`]],
          d: R`Dropping a perpendicular from the top of the line to the plane makes a right-angled triangle with the line and its shadow, so ordinary trigonometry works in it.`,
          u: R`Angles between an edge or a diagonal and a base or a face. Draw the triangle flat before you calculate.` }
      ],
      s: { q: R`A cuboid $ABCDEFGH$ has base $ABCD$, with $AB = 8$ cm and $BC = 6$ cm, and $G$ is 5 cm vertically above $C$. Find (a) the length $AG$, (b) the angle between $AG$ and the base $ABCD$.`,
        st: [[R`AC = \sqrt{8^2 + 6^2} = 10`, R`First the diagonal of the base, in the flat right-angled triangle $ABC$.`],
          [R`AG = \sqrt{AC^2 + CG^2} = \sqrt{100 + 25} = \sqrt{125}`, R`$G$ is directly above $C$, so triangle $ACG$ has a right angle at $C$.`],
          [R`AG = 11.18\ldots`, R`$\sqrt{125} = 5\sqrt5$.`],
          [R`\tan\theta = \dfrac{CG}{AC} = \dfrac{5}{10}`, R`The shadow of $AG$ on the base is $AC$, so the angle is $GAC$.`],
          [R`\theta = \tan^{-1} 0.5 = 26.56\ldots^\circ`, R`Inverse tan.`]],
        a: R`\text{(a) } 11.2\ \text{cm} \qquad \text{(b) } 26.6^\circ` }
    }
  });
})();
