/* Twistor visual lecture — Cambridge IGCSE 0625 2.3 Transfer of thermal energy. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;
  /* complementary error function (Abramowitz and Stegun 7.1.26), for heat spreading along a rod */
  const erfc = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x); return x >= 0 ? y : 2 - y; };
  /* a temperature (0 cold to 1 hot) as a colour */
  const tcol = (u) => { u = clamp(u); const a = [88, 196, 221], b = [244, 211, 69], d = [252, 98, 85], p = u < 0.5 ? a.map((v, i) => lerp(v, b[i], u * 2)) : b.map((v, i) => lerp(v, d[i], u * 2 - 1)); return `rgb(${p.map((v) => Math.round(v)).join(',')})`; };

  const hook = {
    say: ['On a cold morning, a metal bench and a wooden bench sit side by side. Both are at five degrees Celsius.', 'Yet the metal feels much colder to touch.', ['It is not colder. Metal simply carries energy away from your warm hand much faster than wood does. This lecture is about the three ways thermal energy moves: conduction, convection and radiation.', 1]],
    draw(r, S) {
      const c = C(), t = S.since(1) < 0 ? 0 : S.since(1);
      V.head(r, S, 'Thermal energy transfer · 0625 2.3', 'Same temperature, different feel');
      [[100, 'metal', c.greyB, 1], [500, 'wood', c.goldE, 0.08]].forEach(([x, n, col, k]) => {
        r.rect(x, 280, 320, 60, { c: col, w: 2, fill: col, fa: 0.35 });
        r.txt(`${n}: 5 °C`, x + 160, 365, { size: 16, sans: true, align: 'center', c: col });
        const a = S.at(1, 0.6); if (a <= 0) return;
        r.rr(x + 110, 200, 100, 64, 20, { c: c.pink, w: 2, fill: c.pink, fa: 0.25, a }); r.txt('hand 33 °C', x + 160, 186, { size: 14, sans: true, align: 'center', c: c.pink, a });
        const n2 = Math.round(2 + 8 * k); for (let i = 0; i < n2; i++) { const ph = ((S.w * 0.9 + i / n2) % 1); r.arrow(x + 120 + (i * 80) / n2, 262 + ph * 10, x + 120 + (i * 80) / n2, 290 + ph * 30, { c: c.red, w: 2, head: 7, a: a * (1 - ph) }); }
        const ts = 33 - 18 * (1 - Math.exp(-t * (k > 0.5 ? 0.6 : 0.05))); r.txt(`skin ${ts.toFixed(0)} °C`, x + 160, 232, { size: 14, sans: true, align: 'center', c: c.ink, a });
      });
    }
  };

  const conduction = {
    say: ['Heat one end of a rod. Thermal energy spreads along it from the hot end to the cold end. This is conduction.', ['Compare a copper rod with a glass rod. The copper warms along its length far faster: copper is a good conductor, glass a poor one, an insulator.', 3], 'In every solid, the vibrating particles at the hot end jostle their neighbours, passing the vibration along. That alone is slow.', ['Metals also contain free electrons that move fast through the whole metal. They carry energy quickly from the hot end to the cold end, which is why metals are the best conductors.', 2], ['Liquids conduct poorly, and gases worst of all: their particles are further apart, so energy is passed on far less often. Trapped air is an excellent insulator.', 1]],
    draw(r, S) {
      const c = C(), t = S.b < 1 ? 0 : Math.max(0.05, S.since(1)), y1 = 160, y2 = 250, x0 = 120, L = 460;
      V.head(r, S, 'Conduction', 'Passed along from particle to particle');
      [[y1, 1, 'copper'], [y2, 0.012, 'glass']].forEach(([y, D, n]) => {
        for (let i = 0; i < 46; i++) { const u = (i + 0.5) / 46, T = erfc(u / (2 * Math.sqrt(D * t * 0.05))); r.rect(x0 + i * 10, y, 10, 30, { fill: tcol(T), fa: 0.85, stroke: false }); }
        r.rect(x0, y, L, 30, { c: c.greyB, w: 1.5 }); r.txt(n, x0 + L + 14, y + 15, { size: 16, sans: true, c: c.ink });
        for (let k = 0; k < 3; k++) r.poly([[x0 - 30 + k * 8, y + 36], [x0 - 24 + k * 8, y - 6], [x0 - 18 + k * 8, y + 36]], { c: c.red, w: 2, a: 0.5 + 0.5 * Math.sin(S.w * 7 + k) });
      });
      const a2 = S.at(2, 0.6), yl = 380, tt = S.w;
      if (a2 > 0) for (let i = 0; i < 14; i++) { const amp = 7 * Math.exp(-i / 4.5), ph = i * 0.6; r.circle(140 + i * 34 + amp * Math.sin(tt * 12 - ph), yl + amp * 0.6 * Math.cos(tt * 10 - ph), 10, { c: c.gold, w: 1.5, fill: tcol(Math.exp(-i / 4.5)), fa: 0.8, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) for (let k = 0; k < 9; k++) { const u = ((tt * 0.6 + k / 9) % 1), x = 130 + u * 470, y = yl - 22 + 44 * (((k * 37) % 11) / 11); r.dot(x, y, { r: 3, c: c.blueA, a: a3 * (1 - u * 0.5) }); }
      if (a3 > 0) r.txt('free electrons', 620, yl - 20, { size: 14, sans: true, c: c.blueA, a: a3 });
      if (a2 > 0) r.txt('vibrations passed on', 620, yl + 8, { size: 14, sans: true, c: c.gold, a: a2 });
      const a4 = S.at(4, 0.6); if (a4 > 0) r.txt('good: metals · poor: liquids, gases, plastics, wood, glass', 480, 452, { size: 15, sans: true, align: 'center', c: c.greyB, a: a4 });
    }
  };

  /* convection: tracers round a loop in a beaker heated at the bottom left */
  const loopPt = (u, x, y, w, h) => { const P = 2 * (w + h); let d = ((u % 1) + 1) % 1 * P; if (d < h) return [x, y + h - d, 'up']; d -= h; if (d < w) return [x + d, y, 'across']; d -= w; if (d < h) return [x + w, y + d, 'down']; d -= h; return [x + w - d, y + h, 'back']; };
  const convection = {
    say: ['Liquids and gases are poor conductors, but they can move. Heat a beaker of water at the bottom, on one side.', 'The water near the flame warms and expands. The same mass now takes up more volume, so it is less dense, and it rises.', 'Cooler, denser water sinks to take its place, is heated in turn, and rises too. The circulation that results is a convection current.', ['Convection carries energy through every liquid and gas. A radiator warms a whole room this way: warm air rises above it, spreads across the ceiling, cools and sinks on the far side of the room.', 1]],
    draw(r, S) {
      const c = C(), x = 100, y = 140, w = 300, h = 280, t = S.w;
      V.head(r, S, 'Convection', 'Warm rises, cool sinks');
      r.rect(x + 2, y + 20, w - 4, h - 22, { fill: c.blueE, fa: 0.3, stroke: false }); r.poly([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], { c: c.greyB, w: 2 });
      for (let k = 0; k < 3; k++) r.poly([[x + 30 + k * 16, y + h + 30], [x + 38 + k * 16, y + h + 6], [x + 46 + k * 16, y + h + 30]], { c: c.red, w: 2, a: 0.5 + 0.5 * Math.sin(S.w * 7 + k) });
      const a1 = S.at(1, 0.6);
      if (a1 > 0) for (let i = 0; i < 26; i++) { const u = (t * 0.07 + i / 26) % 1, [px, py, seg] = loopPt(u, x + 50, y + 55, w - 100, h - 100), T = seg === 'up' ? 0.9 : seg === 'across' ? 0.6 : seg === 'down' ? 0.15 : 0.3; r.circle(px + 8 * Math.sin(i * 2.1), py + 6 * Math.cos(i * 1.7), 5, { c: tcol(T), w: 1, fill: tcol(T), fa: 0.85, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.arrow(x + 50, y + h - 60, x + 50, y + 90, { c: c.red, w: 3, head: 11, a: a2 }); r.arrow(x + w - 50, y + 90, x + w - 50, y + h - 60, { c: c.blue, w: 3, head: 11, a: a2 }); r.txt('warm, less dense: rises', x + w + 20, y + 120, { size: 14, sans: true, c: c.red, a: a2 }); r.txt('cool, denser: sinks', x + w + 20, y + 230, { size: 14, sans: true, c: c.blue, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) { const rx = 640, ry = 170, rw = 280, rh = 230; r.rect(rx, ry, rw, rh, { c: c.greyB, w: 2, a: a3 }); r.rect(rx + 10, ry + rh - 70, 30, 60, { c: c.red, w: 2, fill: c.red, fa: 0.3, a: a3 }); r.txt('radiator', rx + 25, ry + rh + 18, { size: 13, sans: true, align: 'center', c: c.red, a: a3 }); for (let i = 0; i < 14; i++) { const u = (t * 0.06 + i / 14) % 1, [px, py, seg] = loopPt(u, rx + 25, ry + 25, rw - 50, rh - 50), T = seg === 'up' ? 0.9 : seg === 'across' ? 0.6 : seg === 'down' ? 0.15 : 0.3; r.circle(px, py, 4, { c: tcol(T), fill: tcol(T), fa: 0.85, w: 1, a: a3 }); } }
    }
  };

  const LESLIE = [['dull black', 2.6, '#2b3038'], ['shiny black', 1.8, '#4a515c'], ['dull white', 1.2, '#d8dde3'], ['shiny silver', 0.45, '#c3cad3']];
  const radiation = {
    say: ['The third way needs no material at all. Every object gives out infrared radiation, a kind of electromagnetic wave. That is how the Sun’s energy reaches us across empty space.', 'The hotter the surface, the more infrared it emits each second, and a larger surface emits more too.', ['The type of surface matters as well. Fill a metal cube, painted differently on each side, with hot water, and point an infrared detector at each face from the same distance.', 2], ['The dull black face emits most; the shiny silver face emits least. The same rule works in reverse: dull black surfaces are the best absorbers, while shiny surfaces reflect infrared away.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Radiation', 'Infrared needs no medium');
      const a0 = S.at(0, 0.6), a1 = S.at(1, 0.6);
      [[150, 0.45, '40 °C'], [330, 1, '90 °C']].forEach(([x, k, lab], i) => {
        const a = i === 0 ? a0 : a1; if (a <= 0) return;
        r.circle(x, 260, 40, { c: tcol(k), w: 2, fill: tcol(k), fa: 0.5, a }); r.txt(lab, x, 260, { size: 14, sans: true, align: 'center', c: '#0c0e12', a });
        const n = Math.round(4 + 8 * k); for (let j = 0; j < n; j++) { const ang = (j / n) * 2 * Math.PI, ph = (t * 0.7 + j * 0.13) % 1, R0 = 46 + ph * 70, pts = []; for (let q = 0; q <= 12; q++) { const rr = R0 + q * 2.2; pts.push([x + rr * Math.cos(ang) - 4 * Math.sin(q * 1.6) * Math.sin(ang), 260 + rr * Math.sin(ang) + 4 * Math.sin(q * 1.6) * Math.cos(ang)]); } r.poly(pts, { c: c.red, w: 1.6, a: a * (1 - ph) * 0.9 }); }
      });
      const a2 = S.at(2, 0.6); if (a2 > 0) { const x = 520, y = 200; LESLIE.forEach(([n, v, col], i) => { r.rect(x + i * 70, y, 60, 60, { c: c.greyB, w: 1.5, fill: col, fa: 1, a: a2 }); if (/shiny/.test(n)) r.line(x + i * 70 + 10, y + 50, x + i * 70 + 40, y + 10, { c: '#ffffff', w: 2, a: a2 * 0.6 }); }); r.txt('four faces of a cube of hot water', x + 135, y - 18, { size: 13, sans: true, align: 'center', c: c.greyB, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) V.bars(r, 528, 420, LESLIE.map(([n, v]) => [n, v, c.red]), { max: 2.8, h: 120, bw: 46, gap: 24, dp: 1, ls: 11, a: a3 });
      if (a3 > 0) r.txt('detector reading', 660, 290, { size: 13, sans: true, align: 'center', c: c.greyB, a: a3 });
    }
  };

  const balance = {
    say: ['Put a cold object in sunshine. It absorbs radiation at a steady rate, so its temperature rises.', 'But as it warms, it emits more radiation itself.', ['Eventually it emits energy as fast as it absorbs it. The temperature stops rising and stays constant: it has reached thermal equilibrium.', 2], ['The Earth is kept at a steady temperature in the same way: it absorbs sunlight and emits infrared into space. Greenhouse gases absorb some of that outgoing infrared, so the balance is reached at a higher temperature.', 1]],
    draw(r, S) {
      const c = C(), tt = V.clock(S, [[0, 0, 10]], 0.8), T = (u) => 20 + 40 * (1 - Math.exp(-u / 2.5));
      V.head(r, S, 'Thermal equilibrium', 'Energy in = energy out');
      const G = V.graph(r, { x: 100, y: 430, w: 380, h: 240, xr: [0, 10], yr: [0, 70], xt: 2, yt: 10, xl: 'time', yl: 'temperature / °C', xtl: false });
      G.draw(S.at(0, 1)); G.curve(T, 0, 10, { upto: Math.max(0.001, tt), c: c.yellow }); G.dot(tt, T(tt), { c: c.red });
      const H = V.graph(r, { x: 560, y: 430, w: 320, h: 240, xr: [0, 10], yr: [0, 1.2], xl: 'time', yl: 'power', xtl: false, ytl: false });
      H.draw(S.at(0, 1)); H.curve(() => 1, 0, 10, { upto: Math.max(0.001, tt), c: c.yellow }); H.curve((u) => 1 - Math.exp(-u / 2.5), 0, 10, { upto: Math.max(0.001, tt), c: c.red, a: S.at(1, 0.6) });
      H.text('absorbed', 6.5, 1.08, { c: c.yellow, a: S.at(0, 0.6) }); H.text('emitted', 6.5, 0.8, { c: c.red, a: S.at(1, 0.6) });
      const a2 = S.at(2, 0.6); if (a2 > 0) G.text('constant: in = out', 5.2, 64, { c: c.green, a: a2 });
    }
  };

  const uses = {
    say: ['Everyday design uses all three. A saucepan has a metal base, a good conductor, so energy reaches the food quickly, and a plastic or wooden handle, a poor conductor, so it stays cool to hold.', 'In a car, hot coolant from the engine flows through a radiator with thin metal fins and a large surface area. Air flowing past carries the energy away.', ['A fire draws in fresh air at its base: the hot gases above it are less dense and rise, so cooler air with fresh oxygen flows in to replace them.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, a0 = S.at(0, 0.6), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'Conduction, convection, radiation at work', 'Designed with heat in mind');
      if (a0 > 0) { r.rr(80, 250, 200, 90, 8, { c: c.greyB, w: 2, fill: '#5d646f', fa: 0.8, a: a0 }); r.rect(80, 330, 200, 14, { fill: c.orange, fa: 0.9, stroke: false, a: a0 }); r.rr(280, 270, 120, 18, 9, { c: c.goldE, w: 2, fill: c.goldE, fa: 0.6, a: a0 }); r.txt('metal base: conducts', 180, 372, { size: 13, sans: true, align: 'center', c: c.orange, a: a0 }); r.txt('wooden handle: insulates', 292, 308, { size: 13, sans: true, c: c.goldE, a: a0 }); }
      if (a1 > 0) { const x = 470, y = 190; for (let i = 0; i < 9; i++) r.line(x + i * 14, y, x + i * 14, y + 160, { c: c.greyB, w: 3, a: a1 }); r.rect(x - 10, y - 14, 132, 14, { c: c.red, w: 2, fill: c.red, fa: 0.4, a: a1 }); for (let k = 0; k < 6; k++) { const u = (t * 0.5 + k / 6) % 1; r.arrow(x - 40 + u * 220, y + 30 + k * 22, x - 10 + u * 220, y + 30 + k * 22, { c: c.blueA, w: 2, head: 7, a: a1 * (1 - u) }); } r.txt('radiator fins', x + 56, y + 185, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      if (a2 > 0) { const x = 780, y = 380; for (let k = 0; k < 5; k++) r.poly([[x - 40 + k * 20, y], [x - 30 + k * 20, y - 50 - 20 * Math.sin(t * 5 + k)], [x - 20 + k * 20, y]], { c: c.orange, w: 2, fill: c.orange, fa: 0.4, a: a2 }); r.arrow(x - 120, y - 10, x - 50, y - 10, { c: c.blue, w: 3, head: 10, a: a2 }); r.arrow(x + 120, y - 10, x + 50, y - 10, { c: c.blue, w: 3, head: 10, a: a2 }); r.arrow(x, y - 80, x, y - 190, { c: c.red, w: 3, head: 10, a: a2 }); r.txt('hot gases rise', x + 10, y - 150, { size: 13, sans: true, c: c.red, a: a2 }); r.txt('fresh air in', x, y + 26, { size: 13, sans: true, align: 'center', c: c.blue, a: a2 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A metal cube is filled with hot water. Its four sides are dull black, shiny black, dull white and shiny silver. An infrared detector is held ten centimetres from each side in turn.', ['Which side gives the highest reading, and why must the distance be the same each time? Pause and try.', 6], 'The dull black side gives the highest reading: dull black surfaces are the best emitters of infrared radiation.', 'The distance must stay the same, because the radiation spreads out: the further the detector, the less it receives. Distance would be a second variable, and the test would not be fair.', ['Repeat with hotter water, and every reading rises, because a hotter surface emits more radiation each second.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Which surface emits best?');
      LESLIE.forEach(([n, v, col], i) => { r.rect(90 + i * 80, 170, 66, 66, { c: c.greyB, w: 1.5, fill: col, fa: 1 }); r.txt(n, 123 + i * 80, 254, { size: 12, sans: true, align: 'center', c: c.greyB }); });
      r.rect(94, 330, 60, 30, { c: c.ink, w: 2 }); r.line(154, 345, 204, 345, { c: c.ink, w: 2 }); r.txt('IR detector', 124, 378, { size: 13, sans: true, align: 'center', c: c.ink }); r.arrow(124, 326, 124, 266, { c: c.greyB, w: 1.5, head: 7, both: true }); r.txt('10 cm', 116, 296, { size: 12, sans: true, align: 'right', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 420, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 421, { size: 16, sans: true, c: c.yellow, a }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) V.bars(r, 560, 300, LESLIE.map(([n, v]) => [n, v, c.red]), { max: 2.8, h: 130, bw: 50, gap: 24, values: false, ls: 11, a: a2 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('same distance: a fair test', 690, 370, { size: 16, sans: true, align: 'center', c: c.green, a: a3 });
      const a4 = S.at(4, 0.6); if (a4 > 0) r.txt('hotter water → every reading rises', 690, 400, { size: 16, sans: true, align: 'center', c: c.yellow, a: a4 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Conduction: energy passed from particle to particle, fastest in metals, where free electrons carry it.', 'Convection: in liquids and gases, warm fluid expands, becomes less dense and rises, setting up a current.', ['Radiation: infrared, needing no medium. Dull black surfaces emit and absorb best; shiny surfaces reflect. A steady temperature means energy in equals energy out.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Three ways to move thermal energy');
      [['conduction', 'particle to particle · free electrons in metals', c.gold], ['convection', 'less dense fluid rises · currents', c.red], ['radiation', 'infrared · no medium · dull black best', c.purpleA]].forEach(([n, d, col], i) => { const a = S.at(i + 1, 0.6); if (a <= 0) return; r.txt(n, 120, 180 + i * 90, { size: 26, c: col, a }); r.txt(d, 120, 212 + i * 90, { size: 16, sans: true, c: c.greyB, a }); });
    }
  };

  WL.vizDef('gcse-heat-transfer', {
    hook: [hook], demo: false,
    plan: ['Conduction, and why metals conduct best', 'Convection currents', 'Infrared radiation and surfaces', 'Thermal equilibrium'],
    chapters: [['Conduction', [conduction]], ['Convection', [convection]], ['Radiation', [radiation, balance]], ['Putting it to use', [uses]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
