/* Twistor visual lecture — Cambridge 9702 4.1–4.2: turning effects of forces, couples and torque, equilibrium. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;

  /* the area centroid of a simple polygon: where a uniform lamina's weight acts */
  const centroid = (P) => { let k2 = 0, cx = 0, cy = 0; P.forEach(([x0, y0], i) => { const [x1, y1] = P[(i + 1) % P.length], k = x0 * y1 - x1 * y0; k2 += k; cx += (x0 + x1) * k; cy += (y0 + y1) * k; }); return [cx / (3 * k2), cy / (3 * k2)]; };

  const hook = {
    say: ['This toy bird balances on the tip of its beak, and if you nudge it, it rocks and settles back. It looks impossible.', ['The secret is where its weight acts. Weighted wing tips put its centre of gravity below the point of support, so any tilt produces a turning effect that rights it. This lecture is about turning effects, and about the conditions for an object to stay in equilibrium.', 1]],
    draw(r, S) {
      const c = C(), th = 0.25 * Math.sin(S.w * 2.2) * Math.exp(-((S.w % 6) * 0.25)), P = [480, 210];
      V.head(r, S, 'Equilibrium · 9702 4.1–4.2', 'A bird on its beak');
      r.poly([[P[0] - 10, P[1] + 220], [P[0] + 10, P[1] + 220], [P[0], P[1] + 6]], { fill: c.greyD, fa: 1, close: true, stroke: false });
      const R = (x, y) => [P[0] + x * Math.cos(th) - y * Math.sin(th), P[1] + x * Math.sin(th) + y * Math.cos(th)];
      r.poly([R(0, 0), R(-180, 70), R(-150, 90), R(-20, 30), R(20, 30), R(150, 90), R(180, 70)], { fill: c.blue, fa: 0.5, c: c.blueA, w: 2, close: true });
      r.circle(...R(0, -24), 22, { c: c.blueA, w: 2, fill: c.blue, fa: 0.6 }); [[-170, 82], [170, 82]].forEach(([x, y]) => r.circle(...R(x, y), 10, { c: c.orange, w: 2, fill: c.orange, fa: 0.8 }));
      const G = R(0, 62); r.dot(G[0], G[1], { r: 6, c: c.yellow }); V.force(r, G[0], G[1] + 6, 0, 1, 60, 'weight acts here: below the beak', { c: c.yellow, size: 13 });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('tilt it: the weight’s turning effect swings it back', 480, 455, { size: 15, sans: true, align: 'center', c: c.greyB, a: a1 });
    }
  };

  const cog = {
    say: ['An object’s weight is spread throughout it, but for turning effects we can treat the whole weight as acting at a single point: the centre of gravity.', 'To find the centre of gravity of a flat, irregular shape, hang it freely from one point. It settles with its centre of gravity directly below the pivot: mark a vertical line with a plumb line.', ['Hang it from a second point and draw a second line. The first line, marked on the card, turns with it: the centre of gravity is where the lines cross.', 1]],
    draw(r, S) {
      const c = C(), shape = [[-90, -60], [60, -90], [120, 10], [40, 90], [0, 40], [-70, 70], [-120, 0]], cg = centroid(shape), p1 = shape[1], p2 = shape[6];
      V.head(r, S, 'Centre of gravity', 'Where the weight acts');
      /* hang the card from piv: rotate so the centroid is straight below the pivot */
      const hang = (cx, cy, piv) => { const ang = Math.atan2(cg[0] - piv[0], cg[1] - piv[1]), co = Math.cos(ang), si = Math.sin(ang); return (p) => { const x = p[0] - piv[0], y = p[1] - piv[1]; return [cx + x * co - y * si, cy + x * si + y * co]; }; };
      const card = (R, a) => { r.poly(shape.map(R), { fill: c.teal, fa: 0.3, c: c.teal, w: 2, close: true, a }); };
      const a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      if (a1 > 0) { const R1 = hang(260, 160, p1); card(R1, a1); r.dot(260, 160, { r: 5, c: c.ink, a: a1 }); r.line(260, 160, 260, 430, { c: c.yellow, w: 1.5, dash: [5, 4], a: a1 }); r.txt('hang from one point', 260, 452, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      if (a2 > 0) {
        const R2 = hang(680, 160, p2); card(R2, a2); r.dot(680, 160, { r: 5, c: c.ink, a: a2 }); r.line(680, 160, 680, 430, { c: c.yellow, w: 1.5, dash: [5, 4], a: a2 });
        const L0 = R2(p1), L1 = R2([p1[0] + 1.7 * (cg[0] - p1[0]), p1[1] + 1.7 * (cg[1] - p1[1])]); r.line(L0[0], L0[1], L1[0], L1[1], { c: c.yellow, w: 1.5, a: 0.7 * S.at(2, 0.6, 0.8) });
        const g = R2(cg); r.dot(g[0], g[1], { r: 6, c: c.red, a: S.at(2, 0.6, 1.6) }); r.txt('centre of gravity', g[0] + 14, g[1] + 4, { size: 13, sans: true, c: c.red, a: S.at(2, 0.6, 1.6) }); r.txt('then from another', 680, 452, { size: 13, sans: true, align: 'center', c: c.greyB, a: a2 });
      }
      const a0 = S.at(0, 0.6) * (1 - a1); if (a0 > 0) { card((p) => [480 + p[0], 280 + p[1]], a0); r.dot(480 + cg[0], 280 + cg[1], { r: 6, c: c.red, a: a0 }); V.force(r, 480 + cg[0], 286 + cg[1], 0, 1, 80, 'W', { c: c.red, a: a0 }); }
    }
  };

  const moment = {
    say: ['The moment of a force about a point is the force times the perpendicular distance from the point to the line of action of the force.', 'Pull a spanner at right angles, at its end, and the perpendicular distance is the whole length of the handle. Pull at an angle theta to the handle and the perpendicular distance shrinks to d sin theta, so the moment is smaller.', ['That is why a door handle is far from the hinges, and why you push at right angles to the door.', 1]],
    draw(r, S) {
      const c = C(), th = S.b >= 1 ? lerp(Math.PI / 2, 0.6, ease(clamp(S.since(1) / 2.5))) : Math.PI / 2, P = [200, 250], L = 360, E = [P[0] + L, P[1]], F = [E[0] + 110 * Math.cos(th), E[1] - 110 * Math.sin(th)];
      V.head(r, S, 'The moment of a force', 'Force × perpendicular distance');
      r.rr(P[0] - 10, P[1] - 14, L + 20, 28, 12, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5 }); r.poly([[P[0] - 34, P[1] - 30], [P[0] + 6, P[1] - 30], [P[0] + 6, P[1] + 30], [P[0] - 34, P[1] + 30]], { c: c.greyB, w: 2, fill: '#3a414b', fa: 1, close: true });
      const Px = P[0] - 14, Py = P[1]; r.dot(Px, Py, { r: 6, c: c.yellow });
      const ux = Math.cos(th), uy = -Math.sin(th), t = (Px - E[0]) * ux + (Py - E[1]) * uy, foot = [E[0] + ux * t, E[1] + uy * t];
      r.line(E[0] - ux * 420, E[1] - uy * 420, E[0] + ux * 130, E[1] + uy * 130, { c: c.red, w: 1, dash: [5, 5], a: 0.6 });
      r.arrow(E[0], E[1], F[0], F[1], { c: c.red, w: 4, head: 14 }); r.txt('F', F[0] + 10, F[1] - 6, { size: 18, c: c.red });
      r.line(Px, Py, foot[0], foot[1], { c: c.yellow, w: 3 }); if (th < 1.5) r.right(foot[0], foot[1], Math.atan2(-(Py - foot[1]), Px - foot[0]), 10, { c: c.yellow });
      const dx = foot[0] - Px, dy = foot[1] - Py, dl = Math.hypot(dx, dy) || 1, nx = -dy / dl, ny = dx / dl; r.txt('perpendicular distance', (Px + foot[0]) / 2 + nx * 30, (Py + foot[1]) / 2 + ny * 30, { size: 13, sans: true, align: nx < -0.3 ? 'right' : 'center', c: c.yellow });
      if (th < 1.5) { r.angle(E[0], E[1], 34, 0, th, { c: c.ink, w: 1.5 }); r.txt('θ', E[0] + 44, E[1] - 14, { size: 15, c: c.ink }); }
      V.readout(r, 700, 120, [['F', '20', 'N', c.red], ['θ', `${Math.round((th * 180) / Math.PI)}`, '°'], ['moment', (20 * 0.3 * Math.sin(th)).toFixed(1), 'N m', c.yellow]], { w: 200 });
      r.txt('handle d = 0.30 m', 800, 236, { size: 12, sans: true, align: 'center', c: c.greyB });
      V.eq(r, S, 0, '\\text{moment} = F \\times d_{\\perp}', 790, 310, { size: 24 });
      V.eq(r, S, 1, '= F d \\sin\\theta', 800, 365, { size: 24, c: WL.C.yellow });
    }
  };

  const couple = {
    say: ['A couple is a pair of forces, equal in size and opposite in direction, whose lines of action do not coincide. Its resultant force is zero, so it produces rotation only: it turns without pushing the object along.', 'Two hands on a steering wheel push equally in opposite directions. The torque of the couple is one of the forces times the perpendicular distance between their lines of action: F times d.', ['Notice that the torque of a couple is the same about any point. Moments about the centre: F times d over two, twice; about one hand: F times d, once. Either way, F d.', 1]],
    draw(r, S) {
      const c = C(), cx = 360, cy = 290, R = 130, rot = -0.3;
      V.head(r, S, 'Couples and torque', 'Turning without moving along');
      r.circle(cx, cy, R, { c: c.greyB, w: 10 }); r.line(cx + R * Math.cos(rot), cy + R * Math.sin(rot), cx - R * Math.cos(rot), cy - R * Math.sin(rot), { c: c.greyB, w: 6 }); r.dot(cx, cy, { r: 12, c: c.greyD });
      const A = [cx - R * Math.cos(rot), cy - R * Math.sin(rot)], B = [cx + R * Math.cos(rot), cy + R * Math.sin(rot)], fx = Math.sin(rot), fy = -Math.cos(rot);
      r.arrow(A[0], A[1], A[0] + 90 * fx, A[1] + 90 * fy, { c: c.red, w: 4, head: 14 }); r.arrow(B[0], B[1], B[0] - 90 * fx, B[1] - 90 * fy, { c: c.red, w: 4, head: 14 }); r.txt('F', A[0] + 90 * fx - 22, A[1] + 90 * fy, { size: 18, c: c.red }); r.txt('F', B[0] - 90 * fx + 12, B[1] - 90 * fy, { size: 18, c: c.red });
      r.arcArrow(cx, cy, R + 34, -2.3, -1.2, { c: c.yellow, w: 2.5, head: 11, p: S.at(0, 1, 1) });
      const a1 = S.at(1, 0.6); if (a1 > 0) { const ox = -Math.sin(rot) * 26, oy = Math.cos(rot) * 26; r.arrow(A[0] + ox, A[1] + oy, B[0] + ox, B[1] + oy, { c: c.yellow, w: 1.5, head: 8, both: true, a: a1 }); r.txt('d', cx + ox * 1.9, cy + oy * 1.9, { size: 17, c: c.yellow, a: a1 }); }
      const a0 = S.at(0, 0.6, 1.5); if (a0 > 0) r.txt('resultant force = 0', 740, 150, { size: 15, sans: true, align: 'center', c: c.greyB, a: a0 });
      V.eq(r, S, 1, '\\tau = F d', 740, 220, { size: 30, c: WL.C.yellow });
      V.eq(r, S, 2, 'F\\tfrac{d}{2} + F\\tfrac{d}{2} = Fd', 740, 320, { size: 24 });
    }
  };

  const principle = {
    say: ['For an object to be in equilibrium, two conditions must hold: there is no resultant force, so it does not start moving; and there is no resultant torque, so it does not start turning.', 'The second condition is the principle of moments: about any point, the sum of the clockwise moments equals the sum of the anticlockwise moments. A four hundred newton child two metres from the pivot balances an eight hundred newton adult one metre from it.', ['The first condition then gives the force at the pivot: it must support the total weight, twelve hundred newtons, plus the weight of the beam.', 1]],
    draw(r, S) {
      const c = C(), tilt = S.b >= 1 ? 0 : 0.12 * Math.cos(S.w * 1.5) * Math.exp(-S.since(0) * 0.3), P = V.beam(r, 180, 780, 320, 480, { tilt });
      V.head(r, S, 'The principle of moments', 'Balanced turning effects');
      const [ax, ay] = P(280), [bx, by] = P(580); r.rr(ax - 18, ay - 50, 36, 44, 8, { fill: c.blue, fa: 0.6, stroke: false }); r.rr(bx - 24, by - 64, 48, 58, 8, { fill: c.orange, fa: 0.6, stroke: false });
      V.force(r, ax, ay + 8, 0, 1, 40, '400 N', { c: c.blueA, size: 13 }); V.force(r, bx, by + 8, 0, 1, 80, '800 N', { c: c.orange, size: 13 });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.arrow(280, 392, 480, 392, { c: c.blueA, w: 1.5, head: 8, both: true, a: a1 }); r.txt('2.0 m', 380, 410, { size: 13, sans: true, align: 'center', c: c.blueA, a: a1 }); r.arrow(480, 430, 580, 430, { c: c.orange, w: 1.5, head: 8, both: true, a: a1 }); r.txt('1.0 m', 530, 448, { size: 13, sans: true, align: 'center', c: c.orange, a: a1 }); }
      V.eq(r, S, 1, '400 \\times 2.0 = 800 \\times 1.0', 480, 160, { size: 24 });
      const a2 = S.at(2, 0.6); if (a2 > 0) V.force(r, 480, 322, 0, -1, 104, 'pivot force = 1200 N + beam’s weight', { c: c.green, size: 13, a: a2 });
    }
  };

  /* three forces in equilibrium: a picture hanging from two strings at 60° to the horizontal, drawn to one scale (3 px per N) */
  const triangle = {
    say: ['When three coplanar forces keep an object in equilibrium, their vectors, drawn tip to tail, form a closed triangle: they add to zero.', 'A picture of weight thirty newtons hangs from two strings, each at sixty degrees to the horizontal. Draw the weight downwards, then each tension in its own direction: the triangle closes.', ['Measuring the triangle, or using trigonometry, gives the tensions: here each string pulls with seventeen point three newtons, more than half the weight, because neither string is vertical.', 1]],
    draw(r, S) {
      const c = C(), th = Math.PI / 3, W = 30, T = W / (2 * Math.sin(th)), k = 3, half = 70, top = [320, 150 + half * Math.tan(th)];
      V.head(r, S, 'The triangle of forces', 'Three forces in equilibrium');
      r.line(160, 150, 480, 150, { c: c.greyB, w: 3 }); r.line(top[0] - half, 150, top[0], top[1], { c: c.greyB, w: 1.5 }); r.line(top[0] + half, 150, top[0], top[1], { c: c.greyB, w: 1.5 }); r.rect(top[0] - 55, top[1], 110, 60, { fill: c.gold, fa: 0.35, c: c.gold, w: 2 });
      r.angle(top[0] + half, 150, 26, Math.PI, Math.PI + th, { c: c.greyB, w: 1.2 }); r.txt('60°', top[0] + half - 46, 172, { size: 12, sans: true, align: 'center', c: c.greyB });
      V.force(r, top[0], top[1], -Math.cos(th), -Math.sin(th), T * k, 'T₁', { c: c.blueA, size: 15, align: 'right', lx: -10 }); V.force(r, top[0], top[1], Math.cos(th), -Math.sin(th), T * k, 'T₂', { c: c.green, size: 15 }); V.force(r, top[0], top[1] + 60, 0, 1, W * k, '30 N', { c: c.red, size: 15 });
      const a1 = S.at(1, 0.6);
      if (a1 > 0) { const O = [700, 150], s = 6.5, A = [O[0], O[1] + W * s], B = [A[0] + T * s * Math.cos(th), A[1] - T * s * Math.sin(th)]; r.arrow(O[0], O[1], A[0], A[1], { c: c.red, w: 3.5, head: 12, a: a1 }); r.arrow(A[0], A[1], B[0], B[1], { c: c.green, w: 3.5, head: 12, a: S.at(1, 0.6, 1) }); r.arrow(B[0], B[1], O[0], O[1], { c: c.blueA, w: 3.5, head: 12, a: S.at(1, 0.6, 2) }); r.txt('W', O[0] - 22, (O[1] + A[1]) / 2, { size: 16, c: c.red, a: a1 }); r.txt('T₂', (A[0] + B[0]) / 2 + 14, (A[1] + B[1]) / 2 + 12, { size: 16, c: c.green, a: S.at(1, 0.6, 1) }); r.txt('T₁', (B[0] + O[0]) / 2 + 14, (B[1] + O[1]) / 2 - 4, { size: 16, c: c.blueA, a: S.at(1, 0.6, 2) }); r.txt('closed: ΣF = 0', 760, 375, { size: 14, sans: true, align: 'center', c: c.greyB, a: S.at(1, 0.6, 2.5) }); }
      V.eq(r, S, 2, '2T\\sin 60^{\\circ} = 30 \\Rightarrow T = 17.3\\ \\text{N}', 700, 430, { size: 22, c: WL.C.yellow });
    }
  };

  const exam = {
    say: ['An exam-style question. A uniform plank of weight two hundred newtons and length four point zero metres rests on supports at its two ends. A person of weight six hundred newtons stands one point zero metre from the left-hand end.', ['Calculate the upward force from each support. Pause and try.', 6], 'Take moments about the left-hand support, to remove its unknown force. Clockwise: six hundred times one, plus two hundred times two, a thousand newton metres. Anticlockwise: the right-hand force times four. So it is two hundred and fifty newtons.', ['No resultant force: the two supports together hold up eight hundred newtons, so the left-hand support provides five hundred and fifty newtons.', 1]],
    draw(r, S) {
      const c = C(), X = (x) => 160 + x * 150, k = 0.12;   /* force arrows to one scale: 0.12 px per N */
      V.head(r, S, 'Exam practice', 'A plank on two supports');
      r.rect(X(0), 300, X(4) - X(0), 16, { fill: c.goldE, fa: 0.7, c: c.gold, w: 1.5 }); [0, 4].forEach((x) => r.poly([[X(x), 316], [X(x) - 16, 346], [X(x) + 16, 346]], { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5, close: true }));
      r.rr(X(1) - 14, 236, 28, 64, 8, { fill: c.blue, fa: 0.6, stroke: false }); V.force(r, X(1), 318, 0, 1, 600 * k, '600 N', { c: c.red, size: 13 }); V.force(r, X(2), 318, 0, 1, 200 * k, '200 N (at the centre)', { c: c.red, size: 13 });
      const a2 = S.at(2, 0.6); if (a2 > 0) V.force(r, X(4), 298, 0, -1, 250 * k, '250 N', { c: c.green, size: 13, a: a2 }); const a3 = S.at(3, 0.6); if (a3 > 0) V.force(r, X(0), 298, 0, -1, 550 * k, '550 N', { c: c.green, size: 13, a: a3 });
      r.arrow(X(0), 415, X(1), 415, { c: c.greyB, w: 1.2, head: 7, both: true }); r.txt('1.0 m', (X(0) + X(1)) / 2, 403, { size: 13, sans: true, align: 'center', c: c.greyB });
      r.arrow(X(0), 445, X(4), 445, { c: c.greyB, w: 1.2, head: 7, both: true }); r.txt('4.0 m', X(4) + 14, 445, { size: 13, sans: true, c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'R \\times 4.0 = 600 \\times 1.0 + 200 \\times 2.0', 600, 150, { size: 20 });
      V.eq(r, S, 3, 'R_{\\text{left}} = 800 - 250 = 550\\ \\text{N}', 600, 205, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Weight acts at the centre of gravity. The moment of a force is the force times the perpendicular distance from the pivot to its line of action. A couple, equal and opposite forces not in line, has a torque of one force times their separation.', 'Equilibrium needs no resultant force and no resultant torque: about any point, clockwise moments equal anticlockwise moments.', ['Three forces in equilibrium form a closed triangle.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Turning effects and equilibrium');
      V.eq(r, S, 1, 'M = F d_{\\perp} \\qquad \\tau = F d', 480, 180, { size: 26 });
      V.eq(r, S, 2, '\\sum F = 0, \\qquad \\sum M_{\\text{cw}} = \\sum M_{\\text{acw}}', 480, 270, { size: 26, box: [520, 70] });
      const a3 = S.at(3, 0.6); if (a3 > 0) { const O = [445, 345]; r.arrow(O[0], O[1], O[0], O[1] + 90, { c: c.red, w: 3, head: 10, a: a3 }); r.arrow(O[0], O[1] + 90, O[0] + 70, O[1] + 30, { c: c.green, w: 3, head: 10, a: a3 }); r.arrow(O[0] + 70, O[1] + 30, O[0], O[1], { c: c.blueA, w: 3, head: 10, a: a3 }); }
    }
  };

  WL.vizDef('al-equilibrium', {
    hook: [hook], demo: false,
    plan: ['Centre of gravity', 'Moments, couples and torque', 'The conditions for equilibrium', 'The triangle of forces'],
    chapters: [['Centre of gravity', [cog]], ['Moments and couples', [moment, couple]], ['Equilibrium', [principle, triangle]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
