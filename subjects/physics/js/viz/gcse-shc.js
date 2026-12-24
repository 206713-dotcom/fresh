/* Twistor visual lecture — Cambridge IGCSE 0625 2.2.2 Specific heat capacity, 2.2.3 Melting, boiling and evaporation. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;
  const rng = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const fold = (u, L) => { const m = ((u % (2 * L)) + 2 * L) % (2 * L); return m <= L ? m : 2 * L - m; };

  /* a beaker with liquid, a heater coil and a thermometer */
  const beaker = (r, x, y, w, h, col, th, lab, o = {}) => {
    const c = C(), lv = h * 0.72;
    r.rect(x + 2, y + h - lv, w - 4, lv - 2, { fill: col, fa: 0.4, stroke: false });
    r.poly([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], { c: c.greyB, w: 2 });
    const hx = x + w * 0.32; r.line(hx, y - 20, hx, y + h - 40, { c: c.greyB, w: 2 }); for (let i = 0; i < 5; i++) r.circle(hx, y + h - 34 + i * 4, 6, { c: o.on ? c.red : c.greyB, w: 1.6 });
    const tx = x + w * 0.7, top = y - 40, bot = y + h - 20; r.rr(tx - 5, top, 10, bot - top, 5, { c: c.greyB, w: 1.5 }); r.circle(tx, bot + 4, 8, { c: c.greyB, w: 1.5, fill: c.red, fa: 0.8 });
    const yl = lerp(bot - 10, top + 10, clamp((th - 10) / 60)); r.rect(tx - 2, yl, 4, bot - yl, { fill: c.red, fa: 0.9, stroke: false });
    r.txt(lab, x + w / 2, y + h + 22, { size: 15, sans: true, align: 'center', c: col });
    r.txt(`${th.toFixed(1)} °C`, tx + 14, top + 8, { size: 13, sans: true, c: c.red });
  };

  const hook = {
    say: ['Two identical beakers hold the same mass of liquid, half a kilogram each: water in one, cooking oil in the other. Identical fifty watt heaters warm them both.', ['After ten minutes the oil is thirty degrees warmer, but the water has warmed by less than fifteen.', 3], ['The same energy went into each. Water simply needs more energy for each degree of temperature rise. That property is its specific heat capacity.', 1]],
    draw(r, S) {
      const c = C(), t = V.clock(S, [[0, 0, 600]], 45), tw = 20 + (50 * t) / (0.5 * 4200), to = 20 + (50 * t) / (0.5 * 2000);
      V.head(r, S, 'Heating · 0625 2.2.2', 'Same energy, different temperature rise');
      beaker(r, 90, 255, 120, 145, c.blue, tw, 'water', { on: t < 600 }); beaker(r, 290, 255, 120, 145, c.gold, to, 'oil', { on: t < 600 });
      const G = V.graph(r, { x: 530, y: 420, w: 360, h: 250, xr: [0, 10], yr: [20, 60], xt: 2, yt: 10, xl: 't / min', yl: 'θ / °C' });
      G.draw(S.at(0, 1)); G.curve((m) => 20 + (50 * m * 60) / 2100, 0, 10, { upto: Math.max(t / 60, 0.001), c: c.blue }); G.curve((m) => 20 + (50 * m * 60) / 1000, 0, 10, { upto: Math.max(t / 60, 0.001), c: c.gold });
      V.readout(r, 90, 120, [['time', `${(t / 60).toFixed(1)} min`, '', c.ink], ['energy into each', `${((50 * t) / 1000).toFixed(1)} kJ`, '', c.yellow]], { w: 320 });
    }
  };

  const defn = {
    say: ['Heating an object increases its internal energy. Its particles move faster, so its temperature rises.', 'The specific heat capacity, c, is the energy needed to raise the temperature of one kilogram of a substance by one degree Celsius.', 'So the energy needed is the mass times the specific heat capacity times the temperature rise: delta E equals m c delta theta.', ['Water’s specific heat capacity is about four thousand two hundred joules per kilogram per degree. Warming two kilograms of water from twenty to eighty degrees takes two times four thousand two hundred times sixty: just over half a million joules.', 2], ['That large value is why water is used in heating and cooling systems, and why seas warm and cool more slowly than land.', 1]],
    draw(r, S) {
      const c = C(), th = S.b < 3 ? 20 : lerp(20, 80, ease(S.at(3, 5))), E = 2 * 4200 * (th - 20);
      V.head(r, S, 'Specific heat capacity', 'c = ΔE ÷ (mΔθ)');
      V.eq(r, S, 1, 'c = \\frac{\\Delta E}{m\\,\\Delta\\theta}', 250, 180, { size: 34, box: [230, 90] });
      V.eq(r, S, 2, '\\Delta E = mc\\,\\Delta\\theta', 250, 290, { size: 30 });
      const G = V.graph(r, { x: 520, y: 420, w: 360, h: 240, xr: [0, 600], yr: [0, 100], xt: 100, yt: 20, xl: 'ΔE / kJ', yl: 'θ / °C' });
      const a3 = S.at(3, 0.8); if (a3 > 0) { G.draw(a3); G.curve((e) => 20 + (e * 1000) / (2 * 4200), 0, 504, { c: c.blue, upto: Math.max(0.001, E / 1000) }); G.dot(E / 1000, th, { c: c.red }); }
      V.readout(r, 130, 360, [['mass', '2.0', 'kg', c.ink], ['temperature', `${th.toFixed(0)}`, '°C', c.red], ['energy supplied', `${(E / 1000).toFixed(0)}`, 'kJ', c.yellow]], { w: 260, a: S.at(3, 0.6) });
      V.eq(r, S, 3, '2.0 \\times 4200 \\times 60 = 504\\,000\\ \\text{J}', 700, 140, { size: 20 });
    }
  };

  const expt = {
    say: ['To measure the specific heat capacity of a metal, use a one kilogram aluminium block with two holes: one for an electric heater, one for a thermometer.', 'Wrap the block in insulation, and put a drop of oil in the thermometer hole for good thermal contact.', ['Switch on the fifty watt heater and record the temperature every minute. After a short delay, while the heat spreads, the temperature rises steadily.', 3], 'Use the straight part of the graph. The temperature rises twenty degrees in six minutes, three hundred and sixty seconds, while the heater supplies fifty times three hundred and sixty: eighteen thousand joules. So c is eighteen thousand divided by one times twenty: nine hundred joules per kilogram per degree.', ['Some energy always escapes to the surroundings, so the temperature rise is smaller than it should be, and the measured value comes out too high. Insulation reduces that error.', 1]],
    draw(r, S) {
      const c = C(), t = V.clock(S, [[2, 0, 600]], 40), th = (u) => 20 + Math.max(0, (50 * (u - 25 + 25 * Math.exp(-u / 25))) / 900);
      V.head(r, S, 'Measuring c', 'A heater, a block, a thermometer');
      const x = 110, y = 220, a0 = S.at(0, 0.6);
      r.rect(x, y, 200, 150, { c: c.greyB, w: 2, fill: '#5d646f', fa: 0.9, a: a0 }); r.rect(x + 50, y - 30, 16, 120, { c: c.red, w: 2, fill: '#2a1010', fa: 1, a: a0 }); r.rr(x + 132, y - 60, 12, 150, 6, { c: c.greyB, w: 1.5, a: a0 }); r.txt('heater', x + 58, y - 44, { size: 13, sans: true, align: 'center', c: c.red, a: a0 }); r.txt('thermometer', x + 160, y - 70, { size: 13, sans: true, c: c.greyB, a: a0 });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.rect(x - 16, y - 2, 232, 168, { c: c.goldE, w: 3, dash: [8, 5], a: a1 }); r.txt('insulation', x + 100, y + 190, { size: 13, sans: true, align: 'center', c: c.goldE, a: a1 }); }
      const G = V.graph(r, { x: 520, y: 420, w: 360, h: 250, xr: [0, 10], yr: [20, 60], xt: 2, yt: 10, xl: 't / min', yl: 'θ / °C' });
      G.draw(S.at(2, 0.8)); if (S.b >= 2) { G.pts([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((m) => [m, th(m * 60)]).filter(([m]) => m * 60 <= t + 1), { c: c.yellow }); G.curve((m) => th(m * 60), 0, 10, { upto: Math.max(0.001, t / 60), c: c.orange, w: 2 }); }
      G.tri(2, th(120), 8, th(480), { p: S.at(3, 1.2), a: V.on(S, 3, 4), run: '6 min', rise: `${(th(480) - th(120)).toFixed(0)} °C` });
      V.eq(r, S, 3, 'c = \\frac{50 \\times 360}{1.0 \\times 20} = 900\\ \\text{J/(kg °C)}', 750, 128, { size: 20 });
    }
  };

  /* heating curve for 1 kg of ice at 1000 W: segments in seconds */
  const SEG = [[0, 42, -20, 0], [42, 376, 0, 0], [376, 796, 0, 100], [796, 3056, 100, 100], [3056, 3096, 100, 120]];
  const thAt = (t) => { for (const [a, b, y1, y2] of SEG) if (t <= b) return lerp(y1, y2, clamp((t - a) / (b - a))); return 120; };

  const curve = {
    say: ['Heat a block of ice from minus twenty degrees, at a steady rate, and watch its temperature.', 'The temperature rises to zero degrees, then stops. The ice is melting. Energy is still going in, but the temperature does not change until all the ice has melted.', 'During melting, the energy separates the particles, overcoming the forces that hold them in the solid. It does not make them move faster, so the temperature stays at the melting point.', ['The water then warms to one hundred degrees, and the temperature stops again while it boils. Drawn to scale, this flat part is the longest of all: pulling the particles completely apart, into a gas, takes far more energy than warming the water.', 3], ['At standard atmospheric pressure water melts at zero and boils at one hundred degrees Celsius. Cooling runs the same steps backwards: condensation and then solidification, each at a fixed temperature, releasing energy as they happen.', 1]],
    draw(r, S) {
      const c = C(), tt = S.b >= 3 ? 376 + clamp(S.since(3) / 9) * 2720 : S.b >= 1 ? 42 + clamp(S.since(1) / 5) * 334 : clamp(S.since(0) / 3) * 42;
      V.head(r, S, 'Melting and boiling', 'Energy goes in; the temperature waits');
      const G = V.graph(r, { x: 100, y: 430, w: 760, h: 250, xr: [0, 3200], yr: [-30, 130], xt: 400, yt: 20, xl: 'time / s', yl: 'θ / °C', xtl: 800, ytl: 20 });
      G.draw(S.at(0, 1)); G.curve(thAt, 0, 3096, { upto: Math.max(0.5, tt), c: c.yellow, n: 400 }); G.dot(tt, thAt(tt), { c: c.red, glow: true });
      const lab = (x, y, s, col, a) => { if (a > 0) G.text(s, x, y, { c: col, a }); };
      lab(70, -12, 'melting at 0 °C', c.blue, S.at(1, 0.6, 2)); lab(1300, 108, 'boiling at 100 °C', c.red, S.at(3, 0.6, 5)); lab(40, 62, 'water warms', c.teal, S.at(3, 0.6, 1.5));
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('energy separates particles, not speeds them up', 640, 150, { size: 15, sans: true, align: 'center', c: c.ink, a: a2 });
    }
  };

  /* evaporation: particles at a spread of speeds; the fast ones near the surface escape */
  const EV = (() => { const R = rng(9); return Array.from({ length: 40 }, () => { const s = Math.sqrt(-2 * Math.log(Math.max(1e-6, R()))) * 0.7 + 0.15, a = R() * 2 * Math.PI; return { x: R(), y: R(), vx: Math.cos(a) * s, vy: Math.sin(a) * s, s, ph: R() * 40 }; }); })();
  const evap = {
    say: ['In a liquid, the particles do not all move at the same speed. Some are slow, some are fast.', 'A particle near the surface that is moving fast enough can break free from the attraction of the others and escape. That is evaporation.', 'Only the most energetic particles escape, so the average kinetic energy of those left behind falls: the liquid cools. Sweat cools your skin in exactly this way.', 'Evaporation is faster when the liquid is warmer, when its surface area is larger, and when air moves across the surface to carry the vapour away.', ['Boiling is different. It happens at one fixed temperature, throughout the liquid, as bubbles of vapour form inside it. Evaporation happens at any temperature, and only at the surface.', 1]],
    draw(r, S) {
      const c = C(), x = 90, y = 200, w = 300, h = 200, surf = y + 40, t = S.w;
      V.head(r, S, 'Evaporation', 'The fastest particles escape');
      r.rect(x + 2, surf, w - 4, y + h - surf - 2, { fill: c.blueE, fa: 0.35, stroke: false }); r.poly([[x, y - 40], [x, y + h], [x + w, y + h], [x + w, y - 40]], { c: c.greyB, w: 2 });
      EV.forEach((p, i) => {
        const fast = p.s > 1.25, esc = fast && S.b >= 1, cyc = (t * 0.25 + p.ph / 40) % 1;
        if (esc && cyc < 0.6) { const u = cyc / 0.6, X = x + 20 + p.x * (w - 40) + 40 * u * Math.cos(p.ph), Y = surf - 6 - u * 105; r.circle(X, Y, 5, { c: c.red, w: 1.5, fill: c.red, fa: 0.8, a: 1 - u }); return; }
        const X = x + 8 + fold(p.x * (w - 16) + p.vx * t * 70, w - 16), Y = surf + 8 + fold(p.y * (h - 56) + p.vy * t * 70, h - 56);
        r.circle(X, Y, 5, { c: fast ? c.red : p.s < 0.6 ? c.blueA : c.teal, w: 1.5, fill: fast ? c.red : p.s < 0.6 ? c.blueA : c.teal, fa: 0.8 });
      });
      const G = V.graph(r, { x: 520, y: 420, w: 340, h: 175, xr: [0, 3], yr: [0, 1.1], xt: 0.5, xl: 'energy', yl: 'number of particles', ytl: false, xtl: false, grid: false });
      G.draw(S.at(0, 1)); const f = (e) => 2.6 * Math.sqrt(e) * Math.exp(-1.8 * e) * (S.b >= 2 ? 1 - 0.25 * S.at(2, 2) * clamp((e - 1) / 0.6) : 1);
      G.fill(f, 0, 3, { c: c.teal, fa: 0.25 }); G.curve(f, 0, 3, { c: c.teal, w: 2.2 }); if (S.b >= 1) { G.fill(f, 1.25, 3, { c: c.red, fa: 0.5, a: S.at(1, 0.6) }); r.line(G.X(1.25), G.Y(0), G.X(1.25), G.Y(1.0), { c: c.red, w: 1.5, dash: [5, 5], a: S.at(1, 0.6) }); G.text('can escape', 1.3, 0.85, { c: c.red, a: S.at(1, 0.6) }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) ['warmer', 'larger surface', 'moving air'].forEach((s, i) => r.txt(`faster: ${s}`, 520, 132 + i * 24, { size: 15, sans: true, c: c.yellow, a: a3 * S.at(3, 0.4, i * 0.7) }));
    }
  };

  const exam = {
    say: ['An exam-style question. A fifty watt heater warms a zero point five zero kilogram aluminium block for three hundred seconds. Its temperature rises from twenty to fifty-two degrees Celsius.', ['Calculate the specific heat capacity of aluminium from these results. The accepted value is nine hundred joules per kilogram per degree: explain why the result differs. Pause and try.', 6], 'Energy supplied: fifty times three hundred, fifteen thousand joules. Temperature rise: thirty-two degrees.', 'So c is fifteen thousand divided by zero point five times thirty-two: nine hundred and forty joules per kilogram per degree.', ['That is higher than nine hundred, because some of the energy escaped to the surroundings instead of heating the block. The block warmed less than it would have, so the calculated c is too big. Better insulation would bring it closer.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Specific heat capacity of aluminium');
      V.readout(r, 90, 150, [['heater power', '50', 'W', c.red], ['time', '300', 's', c.ink], ['mass', '0.50', 'kg', c.ink], ['temperature', '20 → 52', '°C', c.yellow]], { w: 300, a: S.at(0, 0.6) });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 330, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 331, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\Delta E = Pt = 50 \\times 300 = 15\\,000\\ \\text{J}', 680, 170, { size: 20 });
      V.eq(r, S, 3, 'c = \\frac{15\\,000}{0.50 \\times 32} = 940\\ \\text{J/(kg °C)}', 680, 250, { size: 22 });
      const a4 = S.at(4, 0.6); if (a4 > 0) r.txt('energy lost → smaller Δθ → c too high', 680, 330, { size: 16, sans: true, align: 'center', c: c.green, a: a4 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Heating raises internal energy. The energy needed is m c delta theta, and water’s large c means it takes a lot of energy to warm.', 'At the melting and boiling points energy goes in with no change in temperature: it separates the particles.', ['Evaporation lets the fastest particles escape from the surface, cooling what is left.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Heating and changes of state');
      V.eq(r, S, 1, '\\Delta E = mc\\,\\Delta\\theta', 250, 190, { size: 32, box: [250, 64] });
      const a2 = S.at(2, 0.6); if (a2 > 0) { const G = V.graph(r, { x: 480, y: 330, w: 400, h: 170, xr: [0, 3200], yr: [-30, 130], grid: false }); G.draw(a2); G.curve(thAt, 0, 3096, { c: c.yellow, n: 400, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('evaporation: fastest particles leave → liquid cools', 480, 410, { size: 17, sans: true, align: 'center', c: c.teal, a: a3 });
    }
  };

  WL.vizDef('gcse-shc', {
    hook: [hook], demo: false,
    plan: ['Specific heat capacity: ΔE = mcΔθ', 'Measuring c in the laboratory', 'Melting and boiling: energy with no temperature change', 'Evaporation and cooling'],
    chapters: [['Specific heat capacity', [defn, expt]], ['Changes of state', [curve]], ['Evaporation', [evap]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
