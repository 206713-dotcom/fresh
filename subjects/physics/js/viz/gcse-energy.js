/* Twistor visual lecture — Cambridge IGCSE 0625 1.7.1 Energy. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  /* a roller-coaster track: height (px above the floor at y = 430) and a time table built from energy conservation */
  const H = (x) => 270 * Math.exp(-(((x - 150) / 110) ** 2)) + 170 * Math.exp(-(((x - 600) / 90) ** 2)) + 120 * Math.exp(-(((x - 900) / 80) ** 2)) + 10;
  const RIDE = (() => {
    const g = 260, h0 = H(150) + 3, T = [0], X = [150];
    for (let x = 150; x < 880; x += 1) { const ds = Math.hypot(1, H(x + 1) - H(x)), v = Math.sqrt(2 * g * (h0 - H(x + 0.5))); T.push(T[T.length - 1] + ds / v); X.push(x + 1); }
    return { T, X, h0, at: (t) => { let lo = 0, hi = T.length - 1; if (t >= T[hi]) return X[hi]; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m] <= t) lo = m; else hi = m; } return X[lo]; } };
  })();

  /* three bars for energy stores, as fractions of the total */
  const ebars = (r, x, y, items, o = {}) => V.bars(r, x, y, items, { max: 1, h: o.h || 140, bw: o.bw || 40, gap: o.gap || 18, values: false, ls: 13, a: o.a });

  const hook = {
    say: ['A roller-coaster car is let go from the top of the first hill.', 'It races down, climbs the next hill more slowly, then speeds up again. Its speed changes all the time.', ['But something stays the same: its total energy. Energy moves from one store to another, and none of it disappears. That idea runs through all of physics.', 1]],
    draw(r, S) {
      const c = C(), floor = 430;
      V.head(r, S, 'Energy · 0625 1.7.1', 'Something stays the same');
      const pts = []; for (let x = 60; x <= 920; x += 6) pts.push([x, floor - H(x)]);
      r.poly(pts, { c: c.greyB, w: 3 });
      const t = S.since(0) % (RIDE.T[RIDE.T.length - 1] + 1.2), x = RIDE.at(Math.max(0, t - 0.6)), y = floor - H(x);
      const sl = Math.atan2(H(x) - H(x + 2), 2);
      r.poly([[-16, -4], [16, -4], [14, -20], [-14, -20]].map(([u, v]) => [x + u * Math.cos(sl) - v * Math.sin(sl), y + u * Math.sin(sl) + v * Math.cos(sl)]), { c: c.yellow, w: 2, close: true, fill: c.goldE, fa: 0.8 });
      const ep = (H(x) - 10) / (RIDE.h0 - 10), ek = 1 - ep, a = S.at(2, 0.6);
      ebars(r, 765, 260, [['gravitational', ep, c.blue], ['kinetic', ek, c.yellow], ['total', 1, c.green]], { a, h: 130, bw: 34, gap: 30 });
    }
  };

  const STORES = [['kinetic', 'moving objects'], ['gravitational potential', 'raised objects'], ['chemical', 'fuels, food, batteries'], ['elastic (strain)', 'stretched or squashed'], ['nuclear', 'atomic nuclei'], ['electrostatic', 'charges'], ['internal (thermal)', 'hot objects']];
  const WAYS = [['mechanical work', 'by forces', 'yellow'], ['electrical work', 'by currents', 'blue'], ['heating', 'hot to cold', 'red'], ['waves', 'light, sound, other EM', 'purpleA']];

  const stores = {
    say: ['Energy is held in stores.', ['Kinetic, gravitational potential, chemical, elastic or strain, nuclear, electrostatic, and internal, also called thermal.', 2], 'It moves between stores in four ways: mechanical work done by forces, electrical work done by currents, heating, and waves such as light and sound.', ['Follow a battery-powered crane lifting a load. The battery’s chemical store is emptied by electrical work in the motor, and the motor does mechanical work on the load, filling its gravitational store.', 2], ['Some energy is transferred by heating to the internal store of the motor and the surroundings. It spreads out and becomes less useful, but none is created or destroyed. This is the principle of conservation of energy.', 1]],
    draw(r, S) {
      const c = C(), fl = S.at(3, 0.8), aG = 1 - fl;
      V.head(r, S, 'Stores and transfers', 'Where energy is, and how it moves');
      if (aG > 0) {
        STORES.forEach(([n, d], i) => { const col = i % 2, row = Math.floor(i / 2), x = 70 + col * 250, y = 130 + row * 80, a = aG * S.at(i < 2 ? 0 : 1, 0.5, i * 0.35); if (a <= 0) return; r.rr(x, y, 230, 62, 10, { c: c.blue, w: 1.5, fill: c.blueE, fa: 0.35, a }); r.txt(n, x + 14, y + 22, { size: 17, c: c.ink, a }); r.txt(d, x + 14, y + 44, { size: 13, sans: true, c: c.greyB, a }); });
        WAYS.forEach(([n, d, col], i) => { const y = 160 + i * 78, a = aG * S.at(2, 0.5, i * 0.6); if (a <= 0) return; r.arrow(640, y, 720, y, { c: c[col], w: 4, head: 13, a }); r.txt(n, 735, y - 8, { size: 17, c: c[col], a }); r.txt(d, 735, y + 14, { size: 13, sans: true, c: c.greyB, a }); });
      }
      if (fl > 0) {
        const node = (x, y, w, t, sub, col, a) => { if (a <= 0) return; r.rr(x - w / 2, y - 30, w, 60, 10, { c: col, w: 2, fill: '#0f141c', fa: 0.95, a }); r.txt(t, x, y - 8, { size: 16, align: 'center', c: col, a }); r.txt(sub, x, y + 14, { size: 13, sans: true, align: 'center', c: c.greyB, a }); };
        const a1 = S.at(3, 0.6, 0.4), a2 = S.at(3, 0.6, 2.4), a3 = S.at(4, 0.6);
        node(150, 220, 190, 'chemical store', 'battery', c.gold, a1);
        node(480, 220, 150, 'motor', '', c.greyB, a1);
        node(810, 220, 200, 'gravitational store', 'the load', c.blue, a2);
        node(480, 400, 250, 'internal (thermal) store', 'motor and surroundings', c.red, a3);
        const flow = (x1, y1, x2, y2, lab, col, a) => { if (a <= 0) return; r.arrow(x1, y1, x2, y2, { c: col, w: 5, head: 15, a }); const ph = (S.w * 0.8) % 1; r.dot(lerp(x1, x2, ph), lerp(y1, y2, ph), { r: 4, c: c.ink, a: a * 0.8 }); r.txt(lab, (x1 + x2) / 2, (y1 + y2) / 2 - 18, { size: 14, sans: true, align: 'center', c: col, a }); };
        flow(246, 220, 400, 220, 'electrical work', c.blue, a1);
        flow(556, 220, 706, 220, 'mechanical work', c.yellow, a2);
        flow(480, 252, 480, 366, '', c.red, a3); if (a3 > 0) r.txt('heating', 494, 312, { size: 14, sans: true, c: c.red, a: a3 });
      }
    }
  };

  const kinetic = {
    say: ['Kinetic energy is the energy in the store of a moving object. For a mass m at speed v, it is one half m v squared.', 'A one thousand kilogram car at ten metres per second: a half times a thousand times ten squared, fifty thousand joules.', 'Double the speed to twenty metres per second and the kinetic energy becomes two hundred thousand joules. Twice the speed, four times the energy, because the speed is squared.', ['So a graph of kinetic energy against speed is a parabola, not a straight line. Brakes must remove all of that energy, which is why the braking distance grows so quickly with speed.', 1]],
    draw(r, S) {
      const c = C(), v = S.b < 1 ? 10 * ease(S.at(0, 2.5)) : S.b < 2 ? 10 : 10 + 10 * ease(S.at(2, 2.5)), Ek = 0.5 * 1000 * v * v / 1000;
      V.head(r, S, 'Kinetic energy', 'E = ½mv²');
      const y = 175, off = (S.w * v * 9) % 60;
      r.line(60, y, 900, y, { c: c.greyD, w: 2 }); for (let i = 0; i < 16; i++) { const xx = 900 - ((i * 60 + off) % 860); r.line(xx, y + 10, xx - 26, y + 10, { c: 'rgba(236,236,236,0.2)', w: 2 }); }
      V.car(r, 300, y, { s: 1.2, c: c.blue, dist: S.w * v * 9 });
      const G = V.graph(r, { x: 100, y: 445, w: 480, h: 220, xr: [0, 25], yr: [0, 320], xt: 5, yt: 100, xl: 'speed / m/s', yl: 'kinetic energy / kJ' });
      G.draw(S.at(0, 1)); G.curve((u) => u * u / 2, 0, 25, { c: c.yellow, p: S.at(0, 2.2), w: 2.5 });
      G.dot(v, v * v / 2, { c: c.red, glow: true });
      if (S.b >= 2) { G.guides(10, 50, { a: S.at(2, 0.5), c: c.greyB }); G.guides(20, 200, { a: S.at(2, 0.5, 2.5), c: c.greyB }); G.text('×4', 21, 130, { c: c.red, a: S.at(2, 0.5, 2.6), size: 18 }); }
      V.readout(r, PX, 250, [['mass', '1000', 'kg', c.ink], ['speed', v.toFixed(1), 'm/s', c.blue], ['kinetic energy', `${Math.round(Ek)}`, 'kJ', c.yellow]], { w: PW });
      V.eq(r, S, 0, 'E_k = \\tfrac{1}{2}mv^2', EQX, 390, { size: 30, box: [200, 60] });
    }
  };

  const gpe = {
    say: ['Lift an object and you fill its gravitational potential store. The change is m g delta h.', ['Lift a two kilogram bag three metres onto a shelf: two times nine point eight times three, about fifty-nine joules.', 3], 'Every metre higher adds the same amount, so a graph of this energy against height is a straight line. Its gradient is the weight, m g: nineteen point six newtons.', ['Delta h is the change in vertical height. Carry the bag up a ramp to the same shelf and it gains exactly the same energy.', 1]],
    draw(r, S) {
      const c = C(), floor = 430, s = 75, h = 3 * ease(S.at(1, 3)), x0 = 200;
      V.head(r, S, 'Gravitational potential energy', 'ΔE = mgΔh');
      r.line(140, floor, 460, floor, { c: c.greyB, w: 2 });
      for (let k = 0; k <= 4; k++) { r.line(80, floor - k * s, 92, floor - k * s, { c: c.greyB, w: 1.4 }); r.txt(`${k} m`, 104, floor - k * s, { size: 13, sans: true, c: c.greyB }); }
      r.line(160, floor - 3 * s, 300, floor - 3 * s, { c: c.gold, w: 5 });
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.line(300, floor, 440, floor - 3 * s, { c: c.green, w: 2, dash: [6, 5], a: a3 }); r.txt('ramp: same Δh', 400, floor - 1.2 * s, { size: 14, sans: true, c: c.green, a: a3 }); }
      V.block(r, x0 - 26, floor - h * s - 44, 52, 44, '2 kg', { c: c.blue, fill: c.blueE });
      if (h > 0.05) { r.arrow(x0 + 46, floor, x0 + 46, floor - h * s, { c: c.yellow, w: 2, head: 9, both: false }); r.txt(`Δh = ${h.toFixed(1)} m`, x0 + 56, floor - h * s / 2, { size: 14, sans: true, c: c.yellow }); }
      const G = V.graph(r, { x: 560, y: 430, w: 300, h: 205, xr: [0, 4], yr: [0, 80], xt: 1, yt: 20, xl: 'Δh / m', yl: 'ΔE / J' });
      G.draw(S.at(0, 1)); G.curve((u) => 2 * 9.8 * u, 0, 4, { c: c.blue, p: S.at(2, 1.6) });
      G.dot(h, 19.6 * h, { c: c.yellow, glow: true });
      G.tri(1, 19.6, 3, 58.8, { p: S.at(2, 1.2, 1.4), a: V.on(S, 2, 3), run: '2 m', rise: '39.2 J' });
      V.eq(r, S, 0, '\\Delta E_p = mg\\Delta h', 710, 132, { size: 26, box: [220, 54] });
      V.eq(r, S, 1, '2 \\times 9.8 \\times 3.0 = 59\\ \\text{J}', 710, 184, { size: 21 });
    }
  };

  const conserve = {
    say: ['Drop a ball. As it falls, its gravitational store empties and its kinetic store fills.', ['With no air resistance, every joule that leaves the gravitational store arrives in the kinetic store. The total never changes.', 3], 'So m g h equals one half m v squared, and the mass cancels: v equals the square root of two g h. From five metres, about nine point nine metres per second, for a marble or a bowling ball alike.', ['With air resistance, some energy goes to the internal store of the air and the ball, so it lands more slowly. The total is still the same.', 3]],
    draw(r, S) {
      const c = C(), floor = 430, s = 56, drag = S.b >= 3, ge = drag ? 0.72 : 1, tf = Math.sqrt((2 * 5) / (9.8 * ge)), slow = 2.6;
      V.head(r, S, 'Conservation of energy', 'Stores trade, the total stays');
      r.line(140, floor, 500, floor, { c: c.greyB, w: 2 });
      for (let k = 0; k <= 5; k++) { r.line(80, floor - k * s, 92, floor - k * s, { c: c.greyB, w: 1.4 }); r.txt(`${k} m`, 104, floor - k * s, { size: 13, sans: true, c: c.greyB }); }
      const cyc = (S.w % (tf * slow + 1.4)) / slow, t = Math.min(tf, Math.max(0, cyc - 0.25)), fall = 0.5 * 9.8 * ge * t * t, h = 5 - fall;
      V.ball(r, 260, floor - h * s - 12, 12, { c: c.yellow, glow: true });
      const ep = h / 5, ek = (fall * ge) / 5, th = drag ? (fall * (1 - ge)) / 5 : 0;
      ebars(r, 600, 420, [['gravitational', ep, c.blue], ['kinetic', ek, c.yellow], ['thermal', th, c.red], ['total', 1, c.green]], { a: S.at(0, 0.6), h: 180, bw: 44, gap: 22 });
      V.readout(r, 300, 140, [['speed', (9.8 * ge * t).toFixed(1), 'm/s', c.yellow]], { w: 170, a: S.at(0, 0.6) });
      V.eq(r, S, 2, 'mgh = \\tfrac{1}{2}mv^2 \\Rightarrow v = \\sqrt{2gh}', 730, 140, { size: 22, out: 3 });
      V.eq(r, S, 2, '\\sqrt{2 \\times 9.8 \\times 5.0} = 9.9\\ \\text{m/s}', 730, 188, { size: 20, out: 3 });
    }
  };

  const sankey = {
    say: ['A Sankey diagram shows where energy goes. The width of each arrow is drawn to scale.', 'A filament lamp is supplied with one hundred joules by electrical work.', 'Only ten joules leave as light, the useful output. The other ninety joules heat the lamp and the room: wasted energy, which bends away.', ['The widths always add up: ten plus ninety is one hundred. Energy is conserved, even when most of it is wasted.', 1]],
    draw(r, S) {
      const c = C(), x0 = 120, xs = 400, yt = 200, W = 1.6;   /* px per joule */
      V.head(r, S, 'Sankey diagrams', 'Arrow width = energy');
      const a1 = S.at(1, 0.8), a2 = S.at(2, 0.8);
      if (a1 > 0) { r.poly([[x0, yt], [x0 + (xs - x0) * ease(a1), yt], [x0 + (xs - x0) * ease(a1), yt + 100 * W], [x0, yt + 100 * W]], { fill: c.blue, fa: 0.55, stroke: false, close: true }); r.txt('electrical work 100 J', x0, yt - 18, { size: 16, sans: true, c: c.blue, a: a1 }); }
      if (a2 > 0) {
        const p = ease(a2), L = 300 * p;
        r.poly([[xs, yt], [xs + L, yt], [xs + L + 10 * W / 2, yt + 5 * W], [xs + L, yt + 10 * W], [xs, yt + 10 * W]], { fill: c.yellow, fa: 0.75, stroke: false, close: true });
        r.txt('light 10 J', xs + L + 26, yt + 8, { size: 16, sans: true, c: c.yellow, a: a2 });
        const y1 = yt + 10 * W, R0 = 30, pts = [];
        for (let i = 0; i <= 20; i++) { const th = (i / 20) * (Math.PI / 2); pts.push([xs + (R0 + 90 * W) * Math.sin(th), y1 + (R0 + 90 * W) - (R0 + 90 * W) * Math.cos(th)]); }
        const inner = []; for (let i = 20; i >= 0; i--) { const th = (i / 20) * (Math.PI / 2); inner.push([xs + R0 * Math.sin(th), y1 + (R0 + 90 * W) - R0 * Math.cos(th)]); }
        const drop = 40 * p, yb = y1 + R0 + 90 * W;
        r.alpha(a2, () => r.poly([...pts, [xs + R0 + 90 * W, yb + drop], [xs + R0, yb + drop], ...inner], { fill: c.red, fa: 0.55, stroke: false, close: true }));
        r.txt('heating 90 J', xs + R0 + 90 * W + 14, yb + drop - 10, { size: 16, sans: true, c: c.red, a: a2 });
      }
      V.eq(r, S, 3, '100\\ \\text{J} = 10\\ \\text{J} + 90\\ \\text{J}', 760, 140, { size: 24, c: WL.C.green });
    }
  };

  const exam = {
    say: ['An exam-style question. A ball of mass zero point five zero kilograms is dropped from a height of one point eight metres.', ['Ignoring air resistance, find its speed just before it hits the ground. Then: it bounces back to only one point two metres. How much energy went to other stores? Pause and try.', 6], 'The gravitational store loses m g h: zero point five times nine point eight times one point eight, eight point eight two joules. All of it becomes kinetic energy.', 'So a half times zero point five times v squared equals eight point eight two: v is the square root of thirty-five point three, five point nine metres per second.', ['On the bounce it rises only one point two metres, so it lost the energy of the missing zero point six metres: zero point five times nine point eight times zero point six, two point nine joules, mostly to internal stores and sound.', 1]],
    draw(r, S) {
      const c = C(), floor = 420, s = 120;
      V.head(r, S, 'Exam practice', 'A dropped ball');
      r.line(60, floor, 360, floor, { c: c.greyB, w: 2 });
      r.line(110, floor - 1.8 * s, 330, floor - 1.8 * s, { c: c.blue, w: 1.2, dash: [5, 5] }); r.arrow(100, floor, 100, floor - 1.8 * s, { c: c.blue, w: 1.5, head: 8, both: true }); r.txt('1.8 m', 92, floor - 0.9 * s, { size: 14, sans: true, align: 'right', c: c.blue });
      r.line(110, floor - 1.2 * s, 330, floor - 1.2 * s, { c: c.green, w: 1.2, dash: [5, 5], a: S.at(1, 0.6) }); r.txt('1.2 m', 340, floor - 1.2 * s, { size: 14, sans: true, c: c.green, a: S.at(1, 0.6) });
      const T1 = Math.sqrt(3.6 / 9.8), T2 = Math.sqrt(2.4 / 9.8), cyc = (S.w % 4.2) / 2.2;
      let h; if (cyc < T1) h = 1.8 - 4.9 * cyc * cyc; else if (cyc < T1 + 2 * T2) { const u = cyc - T1 - T2; h = 1.2 - 4.9 * u * u; } else h = 0;
      V.ball(r, 220, floor - Math.max(0, h) * s - 12, 12, { c: c.yellow });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'mgh = 0.50 \\times 9.8 \\times 1.8 = 8.82\\ \\text{J}', 650, 170, { size: 22 });
      V.eq(r, S, 3, 'v = \\sqrt{\\frac{2 \\times 8.82}{0.50}} = 5.9\\ \\text{m/s}', 650, 250, { size: 24 });
      V.eq(r, S, 4, '0.50 \\times 9.8 \\times 0.6 = 2.9\\ \\text{J}', 650, 340, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Energy sits in stores: kinetic, gravitational, chemical, elastic, nuclear, electrostatic and internal. It moves by mechanical work, electrical work, heating and waves.', 'Kinetic energy is one half m v squared; a change in gravitational potential energy is m g delta h.', ['Energy is never created or destroyed. Sankey diagrams show it spreading into useful and wasted parts.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Energy');
      const a1 = S.at(1, 0.6); if (a1 > 0) STORES.forEach(([n], i) => r.txt(n, 90, 150 + i * 28, { size: 17, c: c.blue, a: a1 * S.at(1, 0.4, i * 0.2) }));
      V.eq(r, S, 2, 'E_k = \\tfrac{1}{2}mv^2', 680, 170, { size: 30, box: [210, 60] });
      V.eq(r, S, 2, '\\Delta E_p = mg\\Delta h', 680, 260, { size: 30, box: [230, 60] });
      V.eq(r, S, 3, 'E_{\\text{in}} = E_{\\text{useful}} + E_{\\text{wasted}}', 680, 360, { size: 24, c: WL.C.green });
    }
  };

  WL.vizDef('gcse-energy', {
    hook: [hook], demo: false,
    plan: ['Energy stores and the four ways energy is transferred', 'Kinetic energy: ½mv²', 'Gravitational potential energy: mgΔh', 'Conservation of energy', 'Sankey diagrams'],
    chapters: [['Stores and transfers', [stores]], ['Kinetic and gravitational energy', [kinetic, gpe]], ['Conservation of energy', [conserve, sankey]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
