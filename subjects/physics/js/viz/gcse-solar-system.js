/* Twistor visual lecture — Cambridge IGCSE 0625 6.1.2 The Solar System. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI;

  /* name, distance from the Sun / AU, period / years, surface g / N per kg, density / g per cm³, orbital speed / km per s, colour key */
  const PL = [['Mercury', 0.39, 0.24, 3.7, 5.4, 47.4, 'greyB'], ['Venus', 0.72, 0.62, 8.9, 5.2, 35.0, 'gold'], ['Earth', 1.0, 1.0, 9.8, 5.5, 29.8, 'blue'], ['Mars', 1.52, 1.88, 3.7, 3.9, 24.1, 'red'],
    ['Jupiter', 5.2, 11.9, 24.8, 1.3, 13.1, 'orange'], ['Saturn', 9.58, 29.5, 10.4, 0.7, 9.7, 'yellow'], ['Uranus', 19.2, 84, 8.9, 1.3, 6.8, 'teal'], ['Neptune', 30.1, 165, 11.2, 1.6, 5.4, 'blueA']];
  const sun = (r, x, y, R, a = 1) => { const c = C(); r.glow(x, y, R * 2, c.yellow, 0.5 * a); r.dot(x, y, { r: R, c: c.yellow, a }); };
  /* Kepler: position on an ellipse (semi-major A px, eccentricity e) with the Sun at the focus, at time fraction u of a period */
  const kepler = (u, A, e) => { const M = TAU * u; let E = M; for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); const B = A * Math.sqrt(1 - e * e); return [A * (Math.cos(E) - e), B * Math.sin(E)]; };

  const hook = {
    say: ['If the Sun were a beach ball thirty centimetres across, the Earth would be a peppercorn about thirty metres away. Neptune, the furthest planet, would be almost a kilometre away.', ['The Solar System is mostly empty space, held together by the gravity of the Sun. Here it is with the distances to scale: the inner planets huddle close to the Sun.', 1]],
    draw(r, S) {
      const c = C(), x0 = 60, k = 840 / 30.1;
      V.head(r, S, 'The Solar System · 0625 6.1.2', 'Mostly empty space');
      sun(r, x0, 290, 10); r.line(x0, 290, 920, 290, { c: c.greyD, w: 1 });
      PL.forEach(([n, d, , , , , col], i) => { const a = S.at(0, 0.5, i * 0.5); if (a <= 0) return; const x = x0 + d * k; r.dot(x, 290, { r: i < 4 ? 3.5 : 6, c: c[col], a }); if (i >= 3) r.txt(n, x, i % 2 ? 268 : 316, { size: 13, sans: true, align: 'center', c: c.greyB, a }); });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.txt('distances to scale (sizes not)', 480, 400, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); r.txt('Mercury, Venus, Earth, Mars', 110, 340, { size: 12, sans: true, c: c.greyB, a: a1 }); }
    }
  };

  const members = {
    say: ['At the centre is the Sun, a star. Around it orbit eight planets: Mercury, Venus, Earth and Mars, then Jupiter, Saturn, Uranus and Neptune.', 'There are also minor planets, such as the dwarf planet Pluto, and thousands of asteroids, most of them between Mars and Jupiter. Most planets have moons, natural satellites that orbit them.', ['Comets are lumps of ice and dust on very elongated orbits. Near the Sun they heat up and grow a glowing tail, which always points away from the Sun.', 1]],
    draw(r, S) {
      const c = C(), cx = 400, cy = 290, k = 42, q = 0.42, t = S.w;
      V.head(r, S, 'What is in the Solar System?', 'The Sun, planets, minor planets, moons and comets');
      sun(r, cx, cy, 9);
      PL.forEach(([n, d, T, , , , col], i) => { const a = S.at(0, 0.5, i * 0.4); if (a <= 0) return; const R = k * Math.sqrt(d); r.poly(Array.from({ length: 61 }, (_, j) => [cx + R * Math.cos((j / 60) * TAU), cy + q * R * Math.sin((j / 60) * TAU)]), { c: c.greyD, w: 1, a }); const u = (t * 1.6) / Math.sqrt(T) + i; r.dot(cx + R * Math.cos(u), cy - q * R * Math.sin(u), { r: i < 4 ? 3.5 : 6, c: c[col], a }); r.dot(760, 160 + i * 26, { r: 5, c: c[col], a }); r.txt(n, 776, 160 + i * 26, { size: 14, sans: true, c: c.ink, a }); });
      const a1 = S.at(1, 0.6); if (a1 > 0) { for (let i = 0; i < 90; i++) { const u = i * 2.39996 + t * 0.15, R = k * Math.sqrt(2.2 + ((i * 37) % 13) / 13); r.dot(cx + R * Math.cos(u), cy - q * R * Math.sin(u), { r: 1.4, c: c.greyB, a: 0.8 * a1 }); } r.txt('asteroid belt', 760, 380, { size: 14, sans: true, c: c.greyB, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { const [px, py] = kepler((t * 0.08) % 1, 160, 0.9), X = cx - px, Y = cy - py * q; r.poly(Array.from({ length: 81 }, (_, j) => { const [a0, b0] = kepler(j / 80, 160, 0.9); return [cx - a0, cy - b0 * q]; }), { c: c.blueA, w: 1, dash: [4, 5], a: 0.6 * a2 }); const dx = X - cx, dy = Y - cy, L = Math.hypot(dx, dy) || 1, tl = Math.max(0, 70 - L * 0.25); r.line(X, Y, X + (dx / L) * tl, Y + (dy / L) * tl, { c: c.blueA, w: 3, a: 0.6 * a2 }); r.dot(X, Y, { r: 4, c: c.ink, a: a2 }); r.txt('comet', 760, 410, { size: 14, sans: true, c: c.blueA, a: a2 }); }
    }
  };

  const formation = {
    say: ['How did it form? The accretion model: about four and a half billion years ago, a huge, slowly spinning cloud of gas and dust began to collapse under its own gravity.', 'Most of the material fell to the centre and became the Sun. The rest, still spinning, flattened into a disc around it: an accretion disc.', 'Close to the young Sun it was hot, so only rock and metal could stay solid; these clumped together into the small, rocky inner planets. Further out it was cold enough for ices and gases, and the outer planets grew into gas giants.', ['That is why the four inner planets are small and rocky, and the four outer planets are huge and made mostly of gas.', 1]],
    draw(r, S) {
      const c = C(), cx = 480, cy = 290, t = S.w, col = S.b >= 1 ? ease(S.since(1) / 3) : 0, plan = S.at(2, 1.5);
      V.head(r, S, 'How the Solar System formed', 'The accretion model');
      for (let i = 0; i < 260; i++) {
        const R0 = 40 + ((i * 97) % 260), u = i * 2.39996 + (t * 18) / Math.pow(R0, 1.5) * (0.4 + col), R = lerp(R0 * 1.15, R0, col), flat = lerp(0.5, 0.3, col), hot = clamp(1 - (R - 40) / 130);
        r.dot(cx + R * Math.cos(u), cy - flat * R * Math.sin(u), { r: 1.6, c: hot > 0.5 ? c.orange : c.blueA, a: (0.25 + 0.5 * (1 - plan)) * (0.6 + 0.4 * hot) });
      }
      sun(r, cx, cy, lerp(4, 22, col));
      if (plan > 0) PL.slice(0, 8).forEach(([, d, , , , , cc], i) => { const R = 52 + i * 34, u = 1.3 * i + t / Math.pow(1 + i, 1.2); r.dot(cx + R * Math.cos(u), cy - 0.3 * R * Math.sin(u), { r: (i < 4 ? 4 : 9) * plan, c: c[cc], a: plan }); });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('hot: rock and metal', 280, 440, { size: 15, sans: true, align: 'center', c: c.orange, a: a2 }); r.txt('cold: ices and gases', 690, 440, { size: 15, sans: true, align: 'center', c: c.blueA, a: a2 }); }
    }
  };

  const gravity = {
    say: ['The Sun contains almost all of the mass of the Solar System, more than ninety-nine point eight percent. Its gravity is what keeps the planets in their orbits.', 'The strength of gravity at the surface of a planet depends on the planet’s mass: on giant Jupiter, g is about twenty-five newtons per kilogram; on small Mars, under four.', ['Gravitational field strength gets weaker with distance from a planet, or from the Sun. Twice as far from the centre of the Earth, it is only a quarter as strong.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.8), a2 = S.at(2, 0.8);
      V.head(r, S, 'Gravity in the Solar System', 'Mass and distance');
      const a0 = S.at(0, 0.6); if (a0 > 0) { r.rect(110, 150, 300 * a0, 22, { fill: c.yellow, fa: 0.7, stroke: false }); r.rect(110 + 300 * a0, 150, 2, 22, { fill: c.blue, fa: 1, stroke: false }); r.txt('Sun: 99.8 % of the mass', 110, 192, { size: 14, sans: true, c: c.yellow, a: a0 }); }
      if (a1 > 0) V.bars(r, 120, 430, PL.map(([n, , , g, , , col]) => [n.slice(0, 3), g, c[col]]), { max: 26, h: 200, bw: 34, gap: 14, a: a1, dp: 1, ls: 12 });
      if (a1 > 0) r.txt('g at the surface / N per kg', 372, 240, { size: 13, sans: true, c: c.greyB, a: a1 });
      if (a2 > 0) { const G = V.graph(r, { x: 620, y: 420, w: 260, h: 220, xr: [0, 5], yr: [0, 11], xt: 1, yt: 2, xl: 'r / R', yl: 'g / N per kg', grid: true }); G.draw(a2); G.curve((x) => 9.8 / (x * x), 1, 5, { c: c.blueA, p: a2 }); G.dot(1, 9.8, { c: c.blueA, a: a2 }); G.dot(2, 2.45, { c: c.yellow, a: a2 }); G.text('×¼', 2.15, 3.6, { c: c.yellow, size: 14, a: a2 }); }
    }
  };

  const orbits = {
    say: ['Planetary orbits are ellipses, not quite circles, and the Sun is not at the centre of the ellipse but off to one side. Only for a nearly circular orbit is the Sun close to the centre.', 'A planet moves fastest when it is closest to the Sun. As it falls inwards it loses gravitational potential energy and gains kinetic energy; as it climbs away it slows down again. Energy is conserved.', ['Compare the planets: the further a planet is from the Sun, the slower it moves, and the longer it takes to go round. Mercury takes eighty-eight days; Neptune takes a hundred and sixty-five years.', 1]],
    draw(r, S) {
      const c = C(), A = 180, e = 0.6, cx = 330, cy = 290, u = (S.w * 0.09) % 1, [px, py] = kepler(u, A, e), X = cx + px, Y = cy - py, rr = Math.hypot(px, py), v = Math.sqrt(2 / rr - 1 / A);
      V.head(r, S, 'Orbits', 'Ellipses, speed and distance');
      const pts = Array.from({ length: 101 }, (_, j) => { const [a0, b0] = kepler(j / 100, A, e); return [cx + a0, cy - b0]; }); r.poly(pts, { c: c.greyD, w: 1.5 });
      sun(r, cx, cy, 12); r.dot(cx - A * e, cy, { r: 3, c: c.greyB }); r.txt('centre', cx - A * e, cy + 18, { size: 12, sans: true, align: 'center', c: c.greyB });
      const [qx, qy] = kepler(u + 0.002, A, e), dx = qx - px, dy = -(qy - py), L = Math.hypot(dx, dy) || 1; r.arrow(X, Y, X + (dx / L) * 500 * v, Y + (dy / L) * 500 * v, { c: c.green, w: 2.5, head: 9 });
      r.dot(X, Y, { r: 8, c: c.blue }); if (S.b >= 1) { r.line(cx, cy, X, Y, { c: c.yellow, w: 1.2, dash: [4, 4] }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt(rr < A * 0.7 ? 'close: fast' : rr > A * 1.3 ? 'far: slow' : '', X, Y - 22, { size: 14, sans: true, align: 'center', c: c.green, a: a1 });
      const a2 = S.at(2, 0.8);
      if (a2 > 0) { const G = V.graph(r, { x: 600, y: 420, w: 270, h: 230, xr: [0, 32], yr: [0, 50], xt: 5, yt: 10, xl: 'd / AU', yl: 'orbital speed / km/s', grid: true }); G.draw(a2); G.curve((x) => 29.8 / Math.sqrt(x), 0.36, 32, { c: c.greyB, w: 1.2, dash: [5, 4], a: a2 }); PL.forEach(([n, d, , , , vv, col], i) => { G.dot(d, vv, { r: 5, c: c[col], a: a2 }); if (i >= 4) G.text(n, d + 0.6, vv + 3, { size: 11, c: c.greyB, a: a2 }); }); }
    }
  };

  const light = {
    say: ['Light is fast, but the Solar System is huge. Light travels at three times ten to the eight metres per second, and the Sun is one point five times ten to the eleven metres away.', 'So sunlight takes about five hundred seconds, a little over eight minutes, to reach us: we always see the Sun as it was eight minutes ago.', ['To Neptune, light takes about four hours. Time equals distance divided by speed.', 1]],
    draw(r, S) {
      const c = C(), x0 = 90, x1 = 870, k = (x1 - x0) / 30.1, ph = (S.w % 6) / 6;
      V.head(r, S, 'Light-travel times', 'Distance divided by speed');
      sun(r, x0, 300, 12); r.line(x0, 300, x1, 300, { c: c.greyD, w: 1 });
      PL.forEach(([n, d, , , , , col], i) => { r.dot(x0 + d * k, 300, { r: i < 4 ? 3 : 5, c: c[col] }); if (i === 2 || i === 7) r.txt(n, x0 + d * k, 326, { size: 13, sans: true, align: 'center', c: c.greyB }); });
      const lx = x0 + ph * (x1 - x0); r.glow(lx, 300, 16, c.yellow, 0.7); r.dot(lx, 300, { r: 4, c: c.yellow });
      V.eq(r, S, 0, 't = \\frac{d}{v}', 480, 180, { size: 30 });
      V.eq(r, S, 1, '\\frac{1.5 \\times 10^{11}}{3.0 \\times 10^{8}} = 500\\ \\text{s} \\approx 8.3\\ \\text{min}', 300, 410, { size: 20 });
      V.eq(r, S, 2, '\\frac{4.5 \\times 10^{12}}{3.0 \\times 10^{8}} = 15\\,000\\ \\text{s} \\approx 4.2\\ \\text{h}', 700, 410, { size: 20, c: WL.C.green });
    }
  };

  const exam = {
    say: ['An exam-style question. Mars is, on average, two point two eight times ten to the eleven metres from the Sun.', ['Calculate how long light from the Sun takes to reach Mars. Pause and try.', 6], 'Time equals distance divided by speed: two point two eight times ten to the eleven, divided by three times ten to the eight.', ['That is seven hundred and sixty seconds, about thirteen minutes.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Sunlight to Mars');
      sun(r, 150, 290, 30); r.dot(800, 290, { r: 12, c: c.red }); r.txt('Mars', 800, 320, { size: 14, sans: true, align: 'center', c: c.red }); r.arrow(190, 290, 784, 290, { c: c.yellow, w: 1.5, head: 9, dash: [6, 5] }); r.txt('2.28 × 10¹¹ m', 480, 270, { size: 15, sans: true, align: 'center', c: c.ink });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 't = \\frac{2.28 \\times 10^{11}}{3.0 \\times 10^{8}}', 480, 390, { size: 24 });
      V.eq(r, S, 3, '= 760\\ \\text{s} \\approx 13\\ \\text{min}', 480, 450, { size: 24, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'The Sun, eight planets, minor planets such as Pluto and the asteroids, moons, and comets. Rocky planets close in, gas giants further out: the accretion model explains why.', 'The Sun has almost all the mass, and its gravity holds the planets in elliptical orbits. Gravity weakens with distance, so outer planets move more slowly and take longer to orbit.', ['Light takes about eight minutes to reach us from the Sun: time equals distance over speed.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, a1 = S.at(1, 0.8);
      V.head(r, S, 'Summary', 'The Solar System');
      if (a1 > 0) { sun(r, 230, 290, 8, a1); PL.forEach(([, d, T, , , , col], i) => { const R = 30 * Math.sqrt(d), u = (t * 1.4) / Math.sqrt(T) + i; r.circle(230, 290, R, { c: c.greyD, w: 1, a: a1 }); r.dot(230 + R * Math.cos(u), 290 - R * Math.sin(u), { r: i < 4 ? 3 : 5, c: c[col], a: a1 }); }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('further out: slower, longer orbit', 680, 260, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 }); r.txt('rocky inside, gas giants outside', 680, 220, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 }); }
      V.eq(r, S, 3, 't = \\frac{d}{v}', 680, 340, { size: 28, c: WL.C.yellow });
    }
  };

  WL.vizDef('gcse-solar-system', {
    hook: [hook], demo: false,
    plan: ['What the Solar System contains', 'How it formed: the accretion model', 'Gravity and orbits', 'Light-travel times'],
    chapters: [['Members of the Solar System', [members]], ['Formation', [formation]], ['Gravity and orbits', [gravity, orbits]], ['Light-travel times', [light]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
