/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Vectors in two dimensions. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-vectors': {
      tw: { q: R`A boat sails with velocity $(3\mathbf i + 4\mathbf j)$ km/h. How fast is it going?`,
        h: R`Speed is the length of the velocity vector.`,
        a: R`5\ \text{km/h}`,
        y: R`The speed is the magnitude, $\sqrt{3^2 + 4^2} = 5$ km/h. The vector itself also gives the direction.` },
      tl: { q: R`A particle starts at the point with position vector $2\mathbf i + \mathbf j$ and moves with velocity $\mathbf i + 3\mathbf j$ per second. Where is it after 2 seconds?`,
        h: R`Each second it adds one copy of the velocity.`,
        a: R`4\mathbf i + 7\mathbf j`,
        y: R`$\mathbf r = \mathbf r_0 + t\mathbf v = (2\mathbf i + \mathbf j) + 2(\mathbf i + 3\mathbf j) = 4\mathbf i + 7\mathbf j$.` },
      f: [
        { n: 'A unit vector', f: R`\pa{\hat{\mathbf v}} = \dfrac{\pb{\mathbf v}}{\pc{|\mathbf v|}}`,
          p: [[R`\hat{\mathbf v}`, R`a vector of length 1 in the direction of $\mathbf v$`], [R`\mathbf v`, R`the vector`], [R`|\mathbf v|`, R`its length`]],
          d: R`Dividing a vector by its own length keeps its direction and makes its length 1.`,
          u: R`A velocity with a given speed in a given direction: the speed times the unit vector.` },
        { n: 'Moving with constant velocity', f: R`\pa{\mathbf r} = \pb{\mathbf r_0} + \pc{t}\,\pd{\mathbf v}`,
          p: [[R`\mathbf r`, R`the position at time $t$`], [R`\mathbf r_0`, R`the starting position`], [R`t`, R`the time`], [R`\mathbf v`, R`the velocity`]],
          d: R`Each unit of time adds one copy of the velocity to the position.`,
          u: R`Moving objects, and whether they meet: set their position vectors equal and compare the $\mathbf i$ and $\mathbf j$ parts.` }
      ],
      s: { q: R`At noon ship $A$ is at $(2\mathbf i + 3\mathbf j)$ km and moves with velocity $(4\mathbf i + \mathbf j)$ km/h. Ship $B$ is at $(10\mathbf i - 5\mathbf j)$ km and moves with velocity $(2\mathbf i + 3\mathbf j)$ km/h. Show that the ships would meet, and find when and where.`,
        st: [[R`\mathbf r_A = (2 + 4t)\mathbf i + (3 + t)\mathbf j`, R`Start position plus $t$ times the velocity, $t$ hours after noon.`],
          [R`\mathbf r_B = (10 + 2t)\mathbf i + (-5 + 3t)\mathbf j`, R`The same for $B$.`],
          [R`2 + 4t = 10 + 2t \;\Rightarrow\; t = 4`, R`To meet, the $\mathbf i$ parts must be equal…`],
          [R`3 + t = -5 + 3t \;\Rightarrow\; t = 4`, R`…and the $\mathbf j$ parts at the same time. Both give $t = 4$, so the ships meet.`],
          [R`\mathbf r = (2 + 16)\mathbf i + (3 + 4)\mathbf j = 18\mathbf i + 7\mathbf j`, R`Substitute $t = 4$ into either position vector.`]],
        a: R`\text{at 4 pm, at } (18\mathbf i + 7\mathbf j)\ \text{km}` }
    }
  });
})();
