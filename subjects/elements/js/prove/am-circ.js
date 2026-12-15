/* Elements — Prove it simulations: Additional Mathematics 0606 · Coordinate geometry of the circle. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  EL.prove.add({
    'am-circle': [
      { v: { a: [-4, 4, 1, 2], b: [-4, 4, 1, -1], r: [1, 5, 0.5, 3], s: [-0.95, 0.95, 0.05, 0.4] },
        sim: R`Pick a vertical line and search up it for a point that fits $(x - a)^2 + (y - b)^2 = r^2$. Then turn a ruler about $(a, b)$ until it points at that point and read off how far away it is: always $r$.`,
        a: 'Distance read off the ruler', b: R`$r$ from the equation`,
        run: (v, S) => {
          const x = v.a + v.s * v.r, E = (y) => (x - v.a) ** 2 + (y - v.b) ** 2 - v.r * v.r;
          const y = S.root(E, v.b, v.b + v.r + 1);
          const phi = Math.atan2(y - v.b, x - v.a), d = Math.cos(phi) * (x - v.a) + Math.sin(phi) * (y - v.b);
          return { a: d, b: v.r,
            note: R`The point found is $(${x.toFixed(2)}, ${y.toFixed(2)})$.`,
            fig: { x: [-10, 10], y: [-10, 10], eq: true, circles: [{ x: v.a, y: v.b, r: v.r }],
              segs: [{ x1: x, y1: -10, x2: x, y2: 10, c: 5, d: true }, { x1: v.a, y1: v.b, x2: x, y2: y, c: 1 }],
              pts: [{ x: v.a, y: v.b, c: 4, l: '(a, b)' }, { x, y, c: 2 }] } };
        }, tol: 1e-9 },
      { v: { g: [-4, 4, 1, -2], f: [-4, 4, 1, 1], c: [-10, -1, 1, -4] },
        sim: R`Find the circle $x^2 + y^2 + 2gx + 2fy + c = 0$ the hard way: cut it with a horizontal chord and a vertical chord, take their midpoints to find the centre, and half the vertical chord through the centre as the radius. Compare with centre $(-g, -f)$ and $r = \sqrt{g^2 + f^2 - c}$.`,
        a: 'Radius measured from chords', b: R`$\sqrt{g^2 + f^2 - c}$`,
        run: (v, S) => {
          const E = (x, y) => x * x + y * y + 2 * v.g * x + 2 * v.f * y + v.c;
          let px = 0, py = 0, lo = Infinity;
          for (let x = -6; x <= 6; x += 0.5) for (let y = -6; y <= 6; y += 0.5) if (E(x, y) < lo) { lo = E(x, y); px = x; py = y; }
          const xl = S.root((x) => E(x, py), px, px - 30), xr = S.root((x) => E(x, py), px, px + 30), cx = (xl + xr) / 2;
          const yd = S.root((y) => E(cx, y), py, py - 30), yu = S.root((y) => E(cx, y), py, py + 30), cy = (yd + yu) / 2, rad = (yu - yd) / 2;
          const r = Math.sqrt(v.g * v.g + v.f * v.f - v.c);
          return { a: rad, b: r, ok: Math.abs(rad - r) < 1e-6 && Math.abs(cx + v.g) < 1e-6 && Math.abs(cy + v.f) < 1e-6,
            note: R`Centre from the chords: $(${cx.toFixed(3)}, ${cy.toFixed(3)})$; the formula says $(${-v.g}, ${-v.f})$.`,
            fig: { x: [-12, 12], y: [-12, 12], eq: true, circles: [{ x: -v.g, y: -v.f, r }],
              segs: [{ x1: xl, y1: py, x2: xr, y2: py, c: 1 }, { x1: cx, y1: yd, x2: cx, y2: yu, c: 3 }],
              pts: [{ x: cx, y: cy, c: 2, l: 'centre' }, { x: xl, y: py, c: 1, r: 3 }, { x: xr, y: py, c: 1, r: 3 }] } };
        } }
    ]
  });
})();
