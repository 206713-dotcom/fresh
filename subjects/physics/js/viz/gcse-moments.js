/* Twistor visual lecture — Cambridge IGCSE 0625 1.5.2 Turning effect of forces, 1.5.3 Centre of gravity. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2, D2R = Math.PI / 180;

  /* a weight hanging on a string from (x, y) */
  const hang = (r, x, y, label, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, L = o.L || 44, w = o.w || 52, h = o.h || 30; if (a <= 0) return;
    r.line(x, y, x, y + L, { c: c.greyB, w: 1.5, a });
    V.block(r, x - w / 2, y + L, w, h, label, { a, c: o.c || c.gold, fill: o.fill || c.goldE, size: 14 });
  };
  /* a uniform rule on a pivot with weights hanging from it; returns the beam mapper */
  const rule = (r, px, by, s, tilt, loads, o = {}) => {
    const c = C(), P = V.beam(r, px - 0.5 * s, px + 0.5 * s, by, px, { tilt, a: o.a });
    for (let k = -5; k <= 5; k++) { const [X, Y] = P(px + k * 0.1 * s); r.line(X, Y - 6, X, Y + 6, { c: c.ink, w: 1, a: 0.55 * (o.a == null ? 1 : o.a) }); }
    loads.forEach(([d, W, col, a]) => { const [X, Y] = P(px + d * s); hang(r, X, Y + 6, `${W.toFixed(1)} N`, { c: col, fill: col === c.blue ? c.blueE : col === c.teal ? c.tealE : c.goldE, a: a == null ? o.a : a }); });
    return P;
  };

  const hook = {
    say: ['Push a door close to its hinges. It hardly moves.', 'Push just as hard at the handle, and it swings open.', ['So the size of a force is not the whole story. Where it acts decides how much it turns things. That turning effect is called a moment.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Turning effects · 0625 1.5.2', 'Same push, different turn');
      [[140, 50, 0, 0.022, 'pushed near the hinge'], [540, 250, 1, 0.1, 'pushed at the handle']].forEach(([hx, dpx, k, alpha, lab]) => {
        const hy = 360, L = 280, a = S.at(k, 0.6); if (a <= 0) return;
        const tt = Math.max(0, S.since(k)), th = Math.min(1.35, 0.5 * alpha * tt * tt), ux = Math.cos(th), uy = -Math.sin(th);
        r.line(hx - 60, hy, hx, hy, { c: c.greyB, w: 8, a }); r.line(hx + L + 6, hy, hx + L + 50, hy, { c: c.greyB, w: 8, a });
        r.arcArrow(hx, hy, L, 0, -th, { c: 'rgba(236,236,236,0.25)', w: 1.2, dash: [4, 6], head: 0.1, a });
        r.line(hx, hy, hx + ux * L, hy + uy * L, { c: c.gold, w: 9, a });
        r.circle(hx, hy, 7, { c: c.ink, w: 2, fill: c.greyD, fa: 1, a });
        const Px = hx + ux * dpx, Py = hy + uy * dpx;
        r.arrow(Px + Math.sin(th) * 60, Py + Math.cos(th) * 60, Px + Math.sin(th) * 6, Py + Math.cos(th) * 6, { c: c.red, w: 4, head: 13, a });
        r.txt('30 N', Px + Math.sin(th) * 60 + 10, Py + Math.cos(th) * 60 + 8, { size: 15, sans: true, c: c.red, a });
        r.txt(lab, hx + L / 2, hy + 90, { size: 16, sans: true, align: 'center', c: c.greyB, a });
      });
    }
  };

  const spanner = {
    say: ['The moment of a force is its turning effect about a pivot.', 'It equals the force multiplied by the perpendicular distance from the pivot to the line of action of the force.', 'Twenty newtons at right angles to a spanner, a quarter of a metre from the nut, gives a moment of twenty times zero point two five: five newton metres.', ['Pull at a slant and only the perpendicular distance counts. Extend the line of the force, and draw the perpendicular to it from the pivot. Here it is just zero point one five metres, so the moment falls to three newton metres.', 1], 'Pull straight along the spanner and the line of the force passes through the pivot. The perpendicular distance is zero, so the moment is zero however hard you pull.'],
    draw(r, S) {
      const c = C(), ox = 200, oy = 280, s = 1000, F = 20;
      V.head(r, S, 'The moment of a force', 'Force × perpendicular distance');
      const phi = (S.b >= 4 ? lerp(36.87, 0, ease(S.at(4, 1.4))) : S.b >= 3 ? lerp(90, 36.87, ease(S.at(3, 1.4))) : 90) * D2R;
      const dx = Math.cos(phi), dy = Math.sin(phi), Qx = ox + 0.25 * s, Qy = oy;
      r.rr(ox - 4, oy - 13, 330, 26, 13, { c: c.greyB, w: 2, fill: '#2a2f38', fa: 1 });
      r.circle(ox, oy, 34, { c: c.greyB, w: 2, fill: '#2a2f38', fa: 1 });
      r.poly(Array.from({ length: 6 }, (_, i) => [ox + 18 * Math.cos(i * Math.PI / 3), oy + 18 * Math.sin(i * Math.PI / 3)]), { c: c.gold, w: 2, close: true, fill: c.goldE, fa: 0.8 });
      r.dot(ox, oy, { r: 4, c: c.ink });
      const aF = S.at(0, 0.6);
      r.line(Qx - dx * 330, Qy - dy * 330, Qx + dx * 230, Qy + dy * 230, { c: 'rgba(252,98,85,0.45)', w: 1.5, dash: [6, 6], a: S.at(1, 0.6) });
      r.arrow(Qx, Qy, Qx + dx * 120, Qy + dy * 120, { c: c.red, w: 4.5, head: 15, a: aF });
      r.txt('20 N', Qx + dx * 120 + 12, Qy + dy * 120 + 4, { size: 16, sans: true, c: c.red, a: aF });
      /* the perpendicular from the pivot to the line of action */
      const t = (ox - Qx) * dx + (oy - Qy) * dy, fx = Qx + dx * t, fy = Qy + dy * t, dperp = Math.abs((ox - Qx) * dy - (oy - Qy) * dx);
      const ap = S.at(1, 0.6);
      if (dperp > 3 && ap > 0) {
        r.line(ox, oy, fx, fy, { c: c.green, w: 3, a: ap });
        const aO = Math.atan2(-(oy - fy), ox - fx); r.right(fx, fy, aO - Math.PI / 2, 11, { c: c.green, w: 1.6, a: ap });
        r.txt(`d = ${(dperp / s).toFixed(2)} m`, (ox + fx) / 2 - (phi < 1.2 ? 66 : 0), (oy + fy) / 2 + (phi < 1.2 ? -6 : 34), { size: 16, sans: true, align: 'center', c: c.green, a: ap });
      }
      const M = F * dperp / s;
      V.readout(r, PX, 290, [['force F', '20', 'N', c.red], ['perpendicular distance d', (dperp / s).toFixed(2), 'm', c.green], ['moment', M.toFixed(1), 'N m', c.yellow]], { w: PW, a: S.at(2, 0.6) });
      V.eq(r, S, 1, '\\text{moment} = F \\times d', EQX, 190, { size: 28, box: [250, 64] });
    }
  };

  const principle = {
    say: ['A uniform metre rule balances on a pivot at its centre. Hang a six newton weight thirty centimetres to the left of the pivot.', 'That weight turns the rule anticlockwise. Its moment is six times zero point three zero, one point eight newton metres, and the rule tips.', ['Now hang a four newton weight on the right and slide it outwards. Its clockwise moment grows with its distance from the pivot.', 3], 'At forty-five centimetres the rule balances, because four times zero point four five is also one point eight newton metres.', ['This is the principle of moments. For an object in equilibrium, the total clockwise moment about a point equals the total anticlockwise moment about the same point.', 1]],
    draw(r, S) {
      const c = C(), px = 480, by = 230, s = 600;
      V.head(r, S, 'The principle of moments', 'Clockwise balances anticlockwise');
      const dR = S.b < 2 ? null : 0.2 + 0.25 * ease(clamp(S.since(2) / 7)), acw = 6 * 0.3, cw = dR == null ? 0 : 4 * dR;
      const tilt = clamp((cw - acw) * 0.2, -0.15, 0.15);
      const loads = [[-0.3, 6, c.gold]]; if (dR != null) loads.push([dR, 4, c.blue, S.at(2, 0.5)]);
      const P = rule(r, px, by, s, tilt, loads);
      const [lx, ly] = P(px - 0.3 * s); r.txt('30 cm', (lx + px) / 2, ly - 22, { size: 14, sans: true, align: 'center', c: c.gold });
      if (dR != null) { const [rx, ry] = P(px + dR * s); r.txt(`${(dR * 100).toFixed(0)} cm`, (rx + px) / 2, ry - 22, { size: 14, sans: true, align: 'center', c: c.blue, a: S.at(2, 0.5) }); }
      V.bars(r, 370, 440, [['anticlockwise', acw, c.gold], ['clockwise', cw, c.blue]], { max: 2, h: 100, bw: 70, gap: 80, dp: 2, a: S.at(1, 0.6), fmt: (v) => `${v.toFixed(2)} N m` });
      V.eq(r, S, 3, '4.0 \\times 0.45 = 6.0 \\times 0.30 = 1.8\\ \\text{N m}', 480, 140, { size: 22, out: 4 });
      V.eq(r, S, 4, '\\textstyle\\sum \\text{clockwise moments} = \\sum \\text{anticlockwise moments}', 480, 140, { size: 21, c: WL.C.green });
    }
  };

  const equil = {
    say: ['Balanced moments are only half the story. The rule is not moving up or down either, so the forces on it must balance too.', 'Down: six newtons, four newtons, and the rule’s own weight, one newton. A uniform rule’s weight acts at its centre, here right over the pivot, so it has no moment about it.', 'So the pivot pushes up with eleven newtons. Up equals down: no resultant force.', ['An object is in equilibrium only when both are true: no resultant force and no resultant moment.', 1], ['With several forces on each side, add their moments. Two newtons at forty centimetres plus three newtons at twenty gives one point four newton metres anticlockwise; seven newtons at twenty centimetres gives one point four clockwise. Balanced again, and now the pivot pushes up with thirteen newtons.', 2]],
    draw(r, S) {
      const c = C(), px = 480, by = 210, s = 600, aB = S.at(4, 0.9), aA = 1 - aB;
      V.head(r, S, 'Equilibrium', 'No resultant force, no resultant moment');
      const loads = [[-0.3, 6, c.gold, aA], [0.45, 4, c.blue, aA], [-0.4, 2, c.gold, aB], [-0.2, 3, c.gold, aB], [0.2, 7, c.teal, aB]].filter((l) => l[3] > 0.01);
      rule(r, px, by, s, 0, loads);
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.arrow(px, by, px, by + 36, { c: c.red, w: 3, head: 10, a: a1 }); r.txt('rule 1.0 N', px - 22, by + 52, { size: 14, sans: true, c: c.red, align: 'right', a: a1 }); }
      const up = lerp(11, 13, aB), a2 = S.at(2, 0.6);
      if (a2 > 0) { r.arrow(px, by + 112, px, by + 42, { c: c.green, w: 4, head: 13, a: a2 }); r.txt(`${up.toFixed(0)} N`, px + 12, by + 96, { size: 16, sans: true, c: c.green, a: a2 }); }
      const down = up, acw = lerp(1.8, 1.4, aB);
      V.bars(r, 120, 440, [['down', down, c.red], ['up', up, c.green]], { max: 14, h: 80, bw: 54, gap: 30, a: S.at(2, 0.6), fmt: (v) => `${v.toFixed(0)} N` });
      V.bars(r, 640, 440, [['anticlockwise', acw, c.gold], ['clockwise', acw, c.blue]], { max: 2, h: 80, bw: 54, gap: 60, a: S.at(3, 0.6), fmt: (v) => `${v.toFixed(1)} N m` });
      r.txt('forces', 182, 330, { size: 15, sans: true, align: 'center', c: c.greyB, a: S.at(2, 0.6) });
      r.txt('moments', 724, 330, { size: 15, sans: true, align: 'center', c: c.greyB, a: S.at(3, 0.6) });
    }
  };

  /* an irregular lamina: polygon and three holes, shifted so its centre of gravity is at the origin */
  const LAM = (() => {
    const P = [[-120, -60], [-40, -112], [70, -96], [140, -24], [118, 62], [30, 108], [-80, 96], [-142, 24]], H = [[-100, -54], [116, -16], [-14, 90]];
    let A = 0, gx = 0, gy = 0;
    for (let i = 0; i < P.length; i++) { const [x0, y0] = P[i], [x1, y1] = P[(i + 1) % P.length], f = x0 * y1 - x1 * y0; A += f; gx += (x0 + x1) * f; gy += (y0 + y1) * f; }
    A /= 2; gx /= 6 * A; gy /= 6 * A;
    const poly = P.map(([x, y]) => [x - gx, y - gy]), holes = H.map(([x, y]) => [x - gx, y - gy]);
    const inside = (x, y) => { let k = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) k = !k; } return k; };
    const lines = holes.map(([hx, hy]) => { const L = Math.hypot(hx, hy), ux = -hx / L, uy = -hy / L; let t = L; while (inside(hx + ux * (t + 2), hy + uy * (t + 2)) && t < 400) t += 2; return [hx, hy, hx + ux * t, hy + uy * t]; });
    return { poly, holes, lines };
  })();

  const cog = {
    say: ['The centre of gravity of an object is the point where its whole weight may be taken to act.', ['To find it for a flat, irregular shape, hang the shape from a pin through a hole. It swings, then settles with its centre of gravity directly below the pin. Hang a plumb line from the pin and mark the vertical.', 2], ['Hang it from a second hole and mark the new vertical line.', 3], ['The centre of gravity is where the lines cross. A line from a third hole is a check: it passes through the same point.', 3]],
    draw(r, S) {
      const c = C(), X0 = 480, Y0 = 160;
      V.head(r, S, 'Centre of gravity', 'Hang it, and let gravity find it');
      const k = S.b < 1 ? 0 : Math.min(2, S.b - 1), tt = S.b < 1 ? 99 : S.since(k + 1);
      const [hx, hy] = LAM.holes[k], beta = Math.atan2(-hy, -hx), phi = Math.PI / 2 - beta + 0.6 * Math.exp(-tt / 1.5) * Math.cos(2.7 * tt);
      const T = ([x, y]) => { const dx = x - hx, dy = y - hy; return [X0 + dx * Math.cos(phi) - dy * Math.sin(phi), Y0 + dx * Math.sin(phi) + dy * Math.cos(phi)]; };
      r.poly(LAM.poly.map(T), { c: c.blue, w: 2, close: true, fill: c.blueE, fa: 0.45 });
      LAM.holes.forEach((h) => { const [x, y] = T(h); r.circle(x, y, 5, { c: c.ink, w: 1.5, fill: '#0c0e12', fa: 1 }); });
      [[1, 0], [2, 1], [3, 2]].forEach(([b, i]) => { const a = S.b > b ? 1 : S.at(b, 0.8, 4.2); if (a <= 0) return; const [x1, y1, x2, y2] = LAM.lines[i]; const [p, q] = [T([x1, y1]), T([x2, y2])]; r.line(p[0], p[1], q[0], q[1], { c: [c.yellow, c.pink, c.green][i], w: 2.2, a }); });
      const aG = S.at(3, 0.6); if (aG > 0) { const [gx, gy] = T([0, 0]); r.dot(gx, gy, { r: 6, c: c.red, a: aG }); r.txt('G', gx + 12, gy - 12, { size: 18, c: c.red, a: aG }); }
      const ap = S.at(1, 0.6); if (ap > 0) { r.line(X0, Y0, X0, Y0 + 300, { c: c.greyB, w: 1.2, a: ap }); r.poly([[X0 - 7, Y0 + 300], [X0 + 7, Y0 + 300], [X0, Y0 + 318]], { fill: c.greyB, fa: 1, close: true, stroke: false, a: ap }); r.txt('plumb line', X0 + 14, Y0 + 300, { size: 14, sans: true, c: c.greyB, a: ap }); }
      r.dot(X0, Y0, { r: 5, c: c.gold });
    }
  };

  const stable = {
    say: ['Where the centre of gravity sits decides how stable an object is.', ['Tilt each block about one bottom corner. While the vertical line through its centre of gravity still falls inside the base, the weight turns the block back.', 3], ['Once that line falls outside the base, the weight turns the block the other way, and it topples. Let go.', 2], 'So a low centre of gravity and a wide base make an object stable. That is why racing cars are low and wide.'],
    draw(r, S) {
      const c = C(), ground = 400;
      V.head(r, S, 'Stability', 'Keep the weight over the base');
      r.line(60, ground, 900, ground, { c: c.greyB, w: 2 });
      [[300, 60, 170, true], [660, 160, 80, false]].forEach(([x, w, h, tall]) => {
        let th = S.b < 1 ? 0 : 25 * D2R * ease(clamp(S.since(1) / 3));
        if (S.b >= 2) { const tr = S.since(2); th = tall ? Math.min(Math.PI / 2, 25 * D2R + 0.5 * 3 * tr * tr) : Math.max(0, 25 * D2R - 0.5 * 3 * tr * tr); }
        const cx = x + w / 2, R = (dx, dy) => [cx + dx * Math.cos(th) - dy * Math.sin(th), ground + dx * Math.sin(th) + dy * Math.cos(th)];
        r.poly([R(-w, 0), R(-w, -h), R(0, -h), R(0, 0)], { c: tall ? c.gold : c.blue, w: 2, close: true, fill: tall ? c.goldE : c.blueE, fa: 0.5 });
        const [gx, gy] = R(-w / 2, -h / 2), out = gx > cx;
        r.dot(cx, ground, { r: 5, c: c.ink });
        r.line(gx, gy, gx, ground, { c: out ? c.red : c.green, w: 1.6, dash: [5, 5], a: S.at(1, 0.6) });
        r.arrow(gx, gy, gx, gy + 46, { c: c.red, w: 3, head: 10 }); r.dot(gx, gy, { r: 5, c: c.yellow });
        const a2 = S.at(2, 0.6, 0.8); if (a2 > 0) r.txt(tall ? 'topples' : 'falls back', x, 440, { size: 17, sans: true, align: 'center', c: tall ? c.red : c.green, a: a2 });
        r.txt(tall ? 'high G, narrow base' : 'low G, wide base', x, 150, { size: 15, sans: true, align: 'center', c: c.greyB, a: S.at(0, 0.6) });
      });
    }
  };

  const exam = {
    say: ['An exam-style question. A uniform plank four metres long, weighing two hundred newtons, is pivoted at its centre. A child weighing three hundred newtons sits one point six metres from the pivot.', ['Where must a child weighing four hundred newtons sit to balance it, and how large is the force from the pivot? Pause and try.', 6], 'Take moments about the pivot. The plank’s weight acts at the pivot, so it has no moment there. The first child’s moment: three hundred times one point six, four hundred and eighty newton metres.', 'So four hundred times d must also be four hundred and eighty: d is one point two metres, on the other side of the pivot.', ['The pivot supports everything: three hundred plus four hundred plus two hundred, nine hundred newtons upwards.', 1]],
    draw(r, S) {
      const c = C(), px = 480, by = 250, s = 150, bal = S.b >= 3;
      V.head(r, S, 'Exam practice', 'Balancing a see-saw');
      const tilt = bal ? -0.14 * (1 - ease(S.at(3, 1.2))) : -0.14 * ease(S.at(0, 1.4, 0.4));
      const P = V.beam(r, px - 2 * s, px + 2 * s, by, px, { tilt });
      const kid = (d, W, col, a) => { const [X, Y] = P(px + d * s); V.block(r, X - 26, Y - 62, 52, 56, `${W} N`, { a, c: col, fill: col === c.blue ? c.blueE : c.goldE, size: 14 }); };
      kid(-1.6, 300, c.gold, 1);
      if (bal) kid(1.2, 400, c.blue, S.at(3, 0.6));
      const [lx, ly] = P(px - 1.6 * s); r.txt('1.6 m', (lx + px) / 2, ly + 22, { size: 14, sans: true, align: 'center', c: c.gold });
      if (bal) { const [rx, ry] = P(px + 1.2 * s); r.txt('d = 1.2 m', (rx + px) / 2, ry + 22, { size: 14, sans: true, align: 'center', c: c.blue, a: S.at(3, 0.6) }); }
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      const a4 = S.at(4, 0.6); if (a4 > 0) { r.arrow(px, by + 110, px, by + 40, { c: c.green, w: 4, head: 13, a: a4 }); r.txt('900 N', px + 12, by + 96, { size: 16, sans: true, c: c.green, a: a4 }); }
      V.eq(r, S, 2, '300 \\times 1.6 = 480\\ \\text{N m}', 770, 330, { size: 22 });
      V.eq(r, S, 3, '400 \\times d = 480 \\Rightarrow d = 1.2\\ \\text{m}', 770, 378, { size: 22 });
      V.eq(r, S, 4, '300 + 400 + 200 = 900\\ \\text{N}', 770, 426, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A moment is force times the perpendicular distance from the pivot to the line of the force, in newton metres.', 'In equilibrium, the clockwise moments balance the anticlockwise moments, and the forces balance too.', ['The weight acts at the centre of gravity. Find it by hanging and plumb lines, and keep it low and over a wide base for stability.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Moments and the centre of gravity');
      V.eq(r, S, 1, '\\text{moment} = F \\times d_{\\perp}', 300, 190, { size: 30, box: [330, 70] });
      V.eq(r, S, 2, '\\textstyle\\sum M_{\\text{cw}} = \\sum M_{\\text{acw}}', 300, 290, { size: 28 });
      V.eq(r, S, 2, '\\textstyle\\sum F_{\\uparrow} = \\sum F_{\\downarrow}', 300, 350, { size: 28 });
      const a3 = S.at(3, 0.6); if (a3 > 0) { const ground = 400; r.line(600, ground, 900, ground, { c: c.greyB, w: 2, a: a3 }); r.poly([[640, ground], [640, ground - 70], [800, ground - 70], [800, ground]], { c: c.blue, w: 2, close: true, fill: c.blueE, fa: 0.5, a: a3 }); r.dot(720, ground - 35, { r: 6, c: c.yellow, a: a3 }); r.arrow(720, ground - 35, 720, ground + 0, { c: c.red, w: 3, head: 10, a: a3 }); r.txt('low G, wide base: stable', 750, 440, { size: 15, sans: true, align: 'center', c: c.green, a: a3 }); }
    }
  };

  WL.vizDef('gcse-moments', {
    hook: [hook], demo: false,
    plan: ['What a moment is: force × perpendicular distance', 'The principle of moments', 'The two conditions for equilibrium', 'Finding the centre of gravity', 'Stability'],
    chapters: [['The moment of a force', [spanner]], ['The principle of moments', [principle, equil]], ['Centre of gravity and stability', [cog, stable]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
