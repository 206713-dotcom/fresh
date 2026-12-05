/* Twistor visual lecture — Cambridge IGCSE 0625 2.1 States of matter, the particle model and gases. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  /* stateless particle motion: a coordinate that bounces between 0 and L is a triangle wave of the unbounded one */
  const fold = (u, L) => { const m = ((u % (2 * L)) + 2 * L) % (2 * L); return m <= L ? m : 2 * L - m; };
  const rng = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const GAS = (() => { const R = rng(11); return Array.from({ length: 34 }, () => { const a = R() * 2 * Math.PI, s = 0.6 + 0.8 * R(); return { x: R(), y: R(), vx: Math.cos(a) * s, vy: Math.sin(a) * s }; }); })();
  /* gas in a box: ph is the distance travelled (px) by a particle of unit speed */
  const gasBox = (r, x0, y0, w, h, ph, o = {}) => {
    const c = C(), rad = o.rad || 6, W = w - 2 * rad, H = h - 2 * rad, a = o.a == null ? 1 : o.a; if (a <= 0) return;
    GAS.slice(0, o.n || GAS.length).forEach((p) => {
      const X = x0 + rad + fold(p.x * W + p.vx * ph, W), Y = y0 + rad + fold(p.y * H + p.vy * ph, H);
      r.circle(X, Y, rad, { c: o.c || c.blue, w: 1.5, fill: o.c || c.blue, fa: 0.75, a });
      if (o.hits && X > x0 + w - rad - 2.5) r.glow(x0 + w, Y, 14, c.orange, 0.7 * a);
    });
  };
  const solidBox = (r, x0, y0, w, h, t, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, n = o.n || 6, m = o.m || 5, s = o.s || 26, amp = o.amp == null ? 2 : o.amp; if (a <= 0) return;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const ph = i * 1.7 + j * 2.9; r.circle(x0 + (w - (n - 1) * s) / 2 + i * s + amp * Math.sin(t * 9 + ph), y0 + h - 14 - j * s + amp * Math.cos(t * 8 + ph * 1.3), 11, { c: o.c || c.gold, w: 1.5, fill: o.c || c.gold, fa: 0.7, a }); }
  };
  const LIQ = (() => { const R = rng(5), P = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) P.push([i * 24 + (j % 2) * 11 + R() * 5, j * 22 + R() * 4, R() * 6]); return P; })();
  const liquidBox = (r, x0, y0, w, h, t, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    LIQ.forEach(([px, py, ph], i) => { const row = Math.floor(i / 7), X = x0 + 22 + px + 11 * Math.sin(t * 0.7 + row * 1.9) + 1.5 * Math.sin(t * 5 + ph), Y = y0 + h - 14 - py + 1.5 * Math.cos(t * 4.3 + ph); r.circle(X, Y, 11, { c: o.c || c.teal, w: 1.5, fill: o.c || c.teal, fa: 0.7, a }); });
  };
  const box = (r, x, y, w, h, a = 1) => r.poly([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], { c: C().greyB, w: 2, a });

  /* a smooth random walk for the smoke particle */
  const WALK = (() => { const R = rng(3), P = [[0, 0]]; let vx = 0, vy = 0; for (let i = 0; i < 600; i++) { vx = 0.8 * vx + (R() - 0.5) * 6; vy = 0.8 * vy + (R() - 0.5) * 6; const [x, y] = P[P.length - 1]; P.push([clamp(x + vx, -110, 110), clamp(y + vy, -110, 110)]); } return P; })();
  const walkAt = (t) => { const u = (t * 9) % (WALK.length - 1), i = Math.floor(u), f = u - i; return [lerp(WALK[i][0], WALK[i + 1][0], f), lerp(WALK[i][1], WALK[i + 1][1], f)]; };

  const hook = {
    say: ['Shine a light on smoke in a small glass cell and look through a microscope. The bright specks of smoke jiggle about, never stopping, in random directions.', 'Nothing visible is pushing them. The air looks perfectly still.', ['This jiggling, called Brownian motion, was one of the first clues that everything is made of tiny particles in constant motion. This lecture is about that particle model.', 1]],
    draw(r, S) {
      const c = C(), cx = 300, cy = 290, R = 150;
      V.head(r, S, 'The particle model · 0625 2.1', 'Why does smoke jiggle?');
      r.circle(cx, cy, R, { c: c.greyB, w: 2, fill: '#0a0d12', fa: 1 });
      const t = S.w, ag = S.at(2, 0.8);
      if (ag > 0) GAS.forEach((p, i) => { const X = cx - R + fold(p.x * 2 * R + p.vx * t * 260, 2 * R), Y = cy - R + fold(p.y * 2 * R + p.vy * t * 260, 2 * R); if (Math.hypot(X - cx, Y - cy) < R - 4) r.dot(X, Y, { r: 2.2, c: c.blueA, a: ag * 0.8 }); });
      for (let k = 30; k >= 1; k--) { const [x, y] = walkAt(Math.max(0, t - k * 0.12)); r.dot(cx + x, cy + y, { r: 1.6, c: c.yellow, a: 0.25 * (1 - k / 30) }); }
      const [x, y] = walkAt(t); r.glow(cx + x, cy + y, 20, c.yellow, 0.45); r.circle(cx + x, cy + y, 7, { c: c.yellow, w: 1.5, fill: c.yellow, fa: 0.95 });
      r.txt('smoke particle', 560, 230, { size: 16, sans: true, c: c.yellow, a: S.at(0, 0.6) });
      r.txt('(magnified)', 560, 254, { size: 14, sans: true, c: c.greyB, a: S.at(0, 0.6) });
      if (ag > 0) { r.txt('air molecules: far too small to see,', 560, 320, { size: 15, sans: true, c: c.blueA, a: ag }); r.txt('moving very fast', 560, 342, { size: 15, sans: true, c: c.blueA, a: ag }); }
    }
  };

  const states = {
    say: ['In a solid, the particles are packed closely in a regular pattern. Strong forces hold them in place, so they can only vibrate about fixed positions. A solid keeps its shape and its volume.', 'In a liquid, the particles are still close together, but they are not fixed: they slide past one another at random. A liquid keeps its volume but flows to take the shape of its container.', 'In a gas, the particles are far apart, with very weak forces between them, and they move fast in random directions. A gas has no fixed shape or volume, and it is easy to squash.', ['Changing state: melting turns a solid into a liquid and freezing, or solidification, reverses it. Boiling and evaporation turn a liquid into a gas, and condensation reverses that.', 2]],
    draw(r, S) {
      const c = C(), y = 150, w = 200, h = 140, t = S.w;
      V.head(r, S, 'Solids, liquids and gases', 'Arrangement, separation, motion');
      [[80, 'solid', c.gold, 0], [380, 'liquid', c.teal, 1], [680, 'gas', c.blue, 2]].forEach(([x, n, col, k]) => {
        const a = S.at(k, 0.6); if (a <= 0) return;
        box(r, x, y, w, h, a);
        if (k === 0) solidBox(r, x, y, w, h, t, { a, n: 6, m: 4 }); else if (k === 1) liquidBox(r, x, y, w, h, t, { a }); else gasBox(r, x, y, w, h, t * 120, { a, n: 14, rad: 7 });
        r.txt(n, x + w / 2, y + h + 26, { size: 18, align: 'center', c: col, a });
        const props = [['regular, touching', 'vibrate in place', 'fixed shape and volume'], ['irregular, touching', 'slide past each other', 'fixed volume, flows'], ['far apart', 'fast, random', 'fills any container']][k];
        props.forEach((p, i) => r.txt(p, x + w / 2, y + h + 54 + i * 22, { size: 14, sans: true, align: 'center', c: c.greyB, a: a * S.at(k, 0.5, 1 + i * 0.6) }));
      });
      const a3 = S.at(3, 0.6); if (a3 > 0) {
        [[290, 368, ['melting'], 'freezing'], [590, 668, ['boiling,', 'evaporation'], 'condensation']].forEach(([x1, x2, f, b]) => { r.arrow(x1, y + 52, x2, y + 52, { c: c.red, w: 2.5, head: 10, a: a3 }); r.arrow(x2, y + 92, x1, y + 92, { c: c.blue, w: 2.5, head: 10, a: a3 }); f.forEach((L, i) => r.txt(L, (x1 + x2) / 2, y + 36 - (f.length - 1 - i) * 15, { size: 12, sans: true, align: 'center', c: c.red, a: a3 })); r.txt(b, (x1 + x2) / 2, y + 112, { size: 12, sans: true, align: 'center', c: c.blue, a: a3 }); });
      }
    }
  };

  const temp = {
    say: ['Heat a gas, and its particles move faster. Temperature is a measure of how fast they move: the higher the temperature, the greater the average kinetic energy of the particles.', ['Cool it, and they slow down. Plot the average kinetic energy against temperature, and the line points to a temperature at which the particles would have the least possible energy.', 3], 'That temperature is minus two hundred and seventy-three degrees Celsius. It is called absolute zero, and nothing can be colder.', ['The Kelvin scale starts at absolute zero. A temperature in kelvin is the Celsius temperature plus two hundred and seventy-three, so water freezes at two hundred and seventy-three kelvin, and room temperature is about three hundred.', 1]],
    draw(r, S) {
      const c = C(), th = S.b < 1 ? lerp(20, 100, ease(S.at(0, 3, 1))) : lerp(100, -150, ease(S.at(1, 4))), T = th + 273, sp = Math.sqrt(T / 293);
      V.head(r, S, 'Temperature and particle motion', 'Absolute zero: −273 °C');
      box(r, 80, 130, 230, 150); gasBox(r, 80, 130, 230, 150, S.w * 150 * sp, { n: 18, rad: 7, c: th > 60 ? c.orange : th < -100 ? c.blueA : c.blue });
      V.readout(r, 80, 300, [['temperature', `${th.toFixed(0)} °C`, '', c.ink], ['in kelvin', `${T.toFixed(0)} K`, '', c.yellow]], { w: 230, a: S.at(0, 0.6) });
      const G = V.graph(r, { x: 400, y: 420, w: 480, h: 260, xr: [-300, 150], yr: [0, 1.4], xt: 50, xtl: 100, xl: 'θ / °C', yl: 'average kinetic energy', grid: true, xfmt: (v) => String(v) });
      G.draw(S.at(0, 1));
      const f = (x) => Math.max(0, (x + 273) / 293);
      G.curve(f, -150, 120, { c: c.yellow, p: S.at(1, 1.6) });
      G.curve(f, -273, -150, { c: c.yellow, dash: [6, 6], p: S.at(1, 1.2, 2.2), w: 2 });
      G.dot(th, f(th), { c: c.red, glow: true });
      const a2 = S.at(2, 0.6); if (a2 > 0) { G.dot(-273, 0, { c: c.blue, a: a2 }); G.text('absolute zero', -268, 0.18, { c: c.blue, a: a2 }); }
      V.eq(r, S, 3, 'T\\ (\\text{K}) = \\theta\\ (^\\circ\\text{C}) + 273', 195, 420, { size: 22, box: [300, 48], bc: WL.C.yellow });
    }
  };

  const pressure = {
    say: ['Gas particles move fast in all directions, and they keep hitting the walls of their container.', 'Each collision is a tiny push on the wall. Billions of them every second add up to a steady force, and the force on each square metre of wall is the gas pressure.', ['Push the piston in, keeping the temperature the same. The same particles are crowded into a smaller space, so they hit the walls more often, and the pressure rises.', 3], ['Instead, heat the gas in a fixed volume. The particles move faster, so they hit the walls more often and harder. The pressure rises again.', 3]],
    draw(r, S) {
      const c = C(), x = 120, y = 140, h = 220, k2 = S.at(2, 1.2) * (1 - S.at(3, 0.8)), w = lerp(380, 230, k2), heat = S.at(3, 1.2, 0.8), sp = Math.sqrt(lerp(1, 1.4, heat));
      V.head(r, S, 'Gas pressure', 'Collisions with the walls');
      box(r, x, y, 380 + 60, h, 1);
      r.rect(x + w, y + 2, 14, h - 4, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1 }); r.rect(x + w + 14, y + h / 2 - 6, 70, 12, { c: c.greyB, w: 1.5, fill: '#3a3f48', fa: 1 });
      gasBox(r, x, y, w, h, S.w * 160 * sp, { rad: 7, hits: true, c: heat > 0.5 ? c.orange : c.blue });
      if (heat > 0) for (let i = 0; i < 5; i++) r.poly([[x + 40 + i * 70, y + h + 30], [x + 50 + i * 70, y + h + 12], [x + 60 + i * 70, y + h + 30]], { c: c.red, w: 2, a: heat * (0.6 + 0.4 * Math.sin(S.w * 6 + i)) });
      const p = (100 * 380) / w * lerp(1, 1.4, heat);
      V.readout(r, PX + 20, 180, [['volume', `${((w / 380) * 600).toFixed(0)} cm³`, '', c.ink], ['temperature', heat > 0.05 ? `${(27 + 120 * heat).toFixed(0)} °C` : '27 °C', '', c.red], ['pressure', `${p.toFixed(0)} kPa`, '', c.yellow]], { w: 250, a: S.at(1, 0.6) });
      V.eq(r, S, 1, 'p = \\frac{F}{A}', PX + 145, 360, { size: 28 });
    }
  };

  const boyle = {
    say: ['For a fixed mass of gas at a constant temperature, how exactly do pressure and volume depend on each other?', ['Squeeze six hundred cubic centimetres of air at one hundred kilopascals slowly, so it stays at room temperature. At three hundred cubic centimetres the pressure has doubled; at two hundred, it has tripled.', 4], 'Pressure times volume stays the same: sixty thousand in these units. p V equals a constant. On a graph of p against V, that is a curve that never reaches either axis.', ['Plot p against one over V instead, and the curve straightens into a line through the origin: pressure is inversely proportional to volume.', 1]],
    draw(r, S) {
      const c = C(), Vv = S.b < 1 ? 600 : lerp(600, 200, ease(clamp(S.since(1) / 6))), p = 60000 / Vv;
      V.head(r, S, 'Pressure and volume', 'pV = constant');
      const x0 = 70, y0 = 120, L = 270 * (Vv / 600);
      r.poly([[x0 + 300, y0], [x0, y0], [x0, y0 + 70], [x0 + 300, y0 + 70]], { c: c.greyB, w: 2 });
      r.rect(x0 + 2, y0 + 2, L, 66, { fill: c.blueE, fa: 0.45, stroke: false }); r.rect(x0 + L, y0 + 2, 12, 66, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1 }); r.rect(x0 + L + 12, y0 + 29, 50, 12, { c: c.greyB, w: 1.5, fill: '#3a3f48', fa: 1 });
      V.readout(r, 700, 112, [['V', `${Vv.toFixed(0)} cm³`, '', c.blue], ['p', `${p.toFixed(0)} kPa`, '', c.yellow], ['p × V', `${(p * Vv).toFixed(0)}`, '', c.green]], { w: 220 });
      const G1 = V.graph(r, { x: 90, y: 440, w: 300, h: 190, xr: [0, 700], yr: [0, 350], xt: 100, yt: 100, xtl: 200, xl: 'V / cm³', yl: 'p / kPa' });
      G1.draw(S.at(0, 1)); G1.pts([[600, 100], [400, 150], [300, 200], [200, 300]].filter(([v]) => v >= Vv - 1), { c: c.yellow });
      G1.curve((v) => 60000 / v, 175, 700, { c: c.blue, p: S.at(2, 1.6), w: 2.5 }); G1.dot(Vv, p, { c: c.red });
      const a3 = S.at(3, 0.6);
      if (a3 > 0) { const G2 = V.graph(r, { x: 540, y: 440, w: 300, h: 190, xr: [0, 0.006], yr: [0, 350], xt: 0.001, yt: 100, xtl: 0.002, xl: '1/V', yl: 'p / kPa', xfmt: (v) => v.toFixed(3) }); G2.draw(a3); G2.pts([[1 / 600, 100], [1 / 400, 150], [1 / 300, 200], [1 / 200, 300]], { c: c.yellow, a: a3 }); G2.curve((u) => 60000 * u, 0, 0.0058, { c: c.green, p: S.at(3, 1.6, 0.6) }); }
      V.eq(r, S, 2, 'pV = \\text{constant}', 565, 155, { size: 26, box: [240, 52], bc: WL.C.green });
    }
  };

  const exam = {
    say: ['An exam-style question. A syringe holds one hundred and twenty cubic centimetres of air at one hundred kilopascals. The end is sealed and the plunger is pushed in slowly until the volume is forty cubic centimetres. The temperature does not change.', ['Find the new pressure, and explain the change in terms of particles. Pause and try.', 6], 'p one V one equals p two V two: one hundred times one hundred and twenty equals p two times forty. So p two is three hundred kilopascals.', ['The same number of particles now move in a third of the space, at the same speed, so they hit each square metre of the walls three times as often. The pressure triples.', 1]],
    draw(r, S) {
      const c = C(), Vv = S.b < 2 ? 120 : lerp(120, 40, ease(S.at(2, 2.5))), L = 300 * (Vv / 120), x0 = 90, y0 = 190;
      V.head(r, S, 'Exam practice', 'Squeezing a syringe');
      r.poly([[x0 + 330, y0], [x0, y0], [x0, y0 + 80], [x0 + 330, y0 + 80]], { c: c.greyB, w: 2 }); r.rect(x0 - 16, y0 + 30, 16, 20, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1 });
      gasBox(r, x0, y0, L, 80, S.w * 140, { n: 16, rad: 6 });
      r.rect(x0 + L, y0 + 2, 10, 76, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1 }); r.rect(x0 + L + 10, y0 + 34, 140, 12, { c: c.greyB, w: 1.5, fill: '#3a3f48', fa: 1 });
      r.txt(`${Vv.toFixed(0)} cm³`, x0 + L / 2, y0 + 104, { size: 15, sans: true, align: 'center', c: c.blue });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'p_1V_1 = p_2V_2', 730, 170, { size: 26 });
      V.eq(r, S, 2, '100 \\times 120 = p_2 \\times 40', 730, 230, { size: 24 });
      V.eq(r, S, 2, 'p_2 = 300\\ \\text{kPa}', 730, 290, { size: 28, c: WL.C.green });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('same particles, a third of the space: three times as many hits', 480, 400, { size: 16, sans: true, align: 'center', c: c.ink, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Solids: fixed, vibrating particles. Liquids: close but free to slide. Gases: far apart and fast. Brownian motion shows the particles are there.', 'Temperature measures the average kinetic energy of the particles. Absolute zero is minus two hundred and seventy-three degrees Celsius, or zero kelvin.', ['Gas pressure comes from collisions with the walls. At constant temperature, p V is constant; at constant volume, heating raises the pressure.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, a1 = S.at(1, 0.6);
      V.head(r, S, 'Summary', 'The particle model');
      if (a1 > 0) { box(r, 50, 140, 190, 110, a1); solidBox(r, 50, 140, 190, 110, t, { a: a1, n: 6, m: 3 }); box(r, 260, 140, 200, 110, a1); liquidBox(r, 260, 140, 200, 110, t, { a: a1 }); box(r, 480, 140, 180, 110, a1); gasBox(r, 480, 140, 180, 110, t * 120, { a: a1, n: 10, rad: 6 }); }
      V.eq(r, S, 2, 'T\\ (\\text{K}) = \\theta\\ (^\\circ\\text{C}) + 273', 805, 180, { size: 21 });
      V.eq(r, S, 3, 'pV = \\text{constant}', 805, 270, { size: 26, box: [240, 54], bc: WL.C.green });
      V.eq(r, S, 3, 'p = \\frac{F}{A}\\ \\text{from collisions}', 300, 340, { size: 24 });
    }
  };

  WL.vizDef('gcse-particles', {
    hook: [hook], demo: false,
    plan: ['Solids, liquids and gases in the particle model', 'Temperature, particle speed and absolute zero', 'Gas pressure from collisions', 'pV = constant'],
    chapters: [['Solids, liquids and gases', [states]], ['Temperature', [temp]], ['Gas pressure', [pressure, boyle]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
