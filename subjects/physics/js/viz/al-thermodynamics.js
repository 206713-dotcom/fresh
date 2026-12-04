/* Twistor visual lecture — Cambridge 9702 16: internal energy, work done by a gas (W = pΔV), the first law ΔU = q + W. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const MOL = (() => { const R = rng(33), o = []; for (let i = 0; i < 40; i++) o.push([R(), R(), R() * 6.28, R() * 6.28, 0.7 + 0.6 * R()]); return o; })();
  const tri = (u, L) => { const m = ((u % (2 * L)) + 2 * L) % (2 * L); return m <= L ? m : 2 * L - m; };
  /* gas in a cylinder of length len px (piston at the right); speed scale s */
  const cylinder = (r, x, y, len, H, t, s, o = {}) => { const c = C(), Wc = o.W || 520; r.line(x, y, x + Wc, y, { c: c.greyB, w: 3 }); r.line(x, y + H, x + Wc, y + H, { c: c.greyB, w: 3 }); r.line(x, y, x, y + H, { c: c.greyB, w: 3 }); r.rect(x + len, y + 3, 14, H - 6, { fill: c.greyB, fa: 0.9, stroke: false }); r.rect(x + len + 14, y + H / 2 - 5, 160, 10, { fill: c.greyD, fa: 1, stroke: false }); MOL.forEach(([u, v, p, q, k]) => r.dot(x + 6 + tri(u * (len - 12) + 70 * s * k * t * Math.cos(p), len - 12), y + 6 + tri(v * (H - 12) + 70 * s * k * t * Math.sin(p), H - 12), { r: 3, c: o.c || c.blueA })); };

  const hook = {
    say: ['Pump up a bicycle tyre quickly, and the end of the pump gets warm. Nothing hot touched it.', ['Pushing the piston in does work on the air. That energy has to go somewhere: into the random motion of the air molecules, which raises their temperature. This lecture is about internal energy, and the first law of thermodynamics that keeps the accounts.', 1]],
    draw(r, S) {
      const c = C(), ph = (S.w % 3) / 3, len = 360 - 200 * (ph < 0.5 ? ease(ph * 2) : 1 - ease((ph - 0.5) * 2)), T = 20 + 18 * (1 - (len - 160) / 200), s = Math.sqrt((T + 273) / 293);
      V.head(r, S, 'Thermodynamics · 9702 16', 'Why does a pump get hot?');
      cylinder(r, 120, 200, len, 120, S.w, s, { c: T > 30 ? c.orange : c.blueA });
      V.readout(r, 660, 140, [['gas temperature', T.toFixed(0), '°C', T > 30 ? c.red : c.ink]], { w: 240 });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('work done ON the gas → its internal energy rises', 480, 420, { size: 16, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  /* internal energy: random KE + PE of all the molecules */
  const internal = {
    say: ['Internal energy is the sum of the random kinetic energies and the potential energies of all the molecules in a system. Kinetic, from their random motion; potential, from the forces between them.', 'Raise the temperature and the molecules move faster: the kinetic part grows. Melt or boil the substance at a constant temperature, and the molecules are pulled apart: the potential part grows instead.', ['In an ideal gas there are no forces between molecules, so no potential energy: its internal energy is all kinetic, and is proportional to the thermodynamic temperature.', 1]],
    draw(r, S) {
      const c = C(), st = S.b >= 1 ? Math.min(3, S.since(1) / 2.2) : 0, KE = [30, 60, 60, 90][Math.floor(st)], PE = [20, 20, 70, 70][Math.floor(st)], lab = ['solid, cold', 'solid, hotter (KE ↑)', 'melted, same T (PE ↑)', 'liquid, hotter (KE ↑)'][Math.floor(st)], a2 = S.at(2, 0.6);
      V.head(r, S, 'Internal energy', 'U = Σ random KE + Σ PE');
      V.eq(r, S, 0, 'U = \\sum E_{k,\\,\\text{random}} + \\sum E_{p}', 480, 160, { size: 24 });
      const X = 180, base = 420; [['KE', KE, c.orange], ['PE', PE, c.purpleA || c.purple], ['U', KE + PE, c.yellow]].forEach(([n, v, col], i) => { r.rect(X + i * 90, base - v * 1.0, 60, v * 1.0, { fill: col, fa: 0.5, c: col, w: 1.5 }); r.txt(n, X + 30 + i * 90, base + 20, { size: 15, sans: true, align: 'center', c: c.ink }); });
      r.txt(lab, X + 120, 210, { size: 16, sans: true, align: 'center', c: c.ink });
      if (a2 > 0) { r.rr(560, 240, 340, 130, 12, { fill: '#0d1118', fa: 0.9, c: c.blueA, w: 1, a: a2 }); r.txt('ideal gas: no intermolecular forces', 730, 270, { size: 15, sans: true, align: 'center', c: c.blueA, a: a2 }); r.txt('→ PE = 0,  U = total KE', 730, 300, { size: 15, sans: true, align: 'center', c: c.ink, a: a2 }); r.txt('U = 3/2 NkT ∝ T', 730, 336, { size: 17, sans: true, align: 'center', c: c.yellow, a: a2 }); }
    }
  };

  /* work done by an expanding gas: W = pΔV, the area under the p–V graph */
  const work = {
    say: ['When a gas expands, it pushes its piston outwards and does work. At constant pressure p, the force on a piston of area A is p A; moving it a distance delta x does work p A delta x, which is p delta V.', 'On a pressure–volume graph, that work is the area under the line. If the pressure changes during the expansion, the work is still the area under the curve.', ['Expansion: the gas does work on its surroundings. Compression: the surroundings do work on the gas. The sign matters in the first law.', 1]],
    draw(r, S) {
      const c = C(), q = S.b >= 1 ? 1 : ease(clamp((S.since(0) - 1) / 3)), V1 = 2, V2 = 5, Vn = lerp(V1, V2, q), p = 1.0, len = 120 + 60 * (Vn - V1) / 1.5, a1 = S.at(1, 0.6);
      V.head(r, S, 'Work done by a gas', 'W = pΔV');
      cylinder(r, 80, 170, len, 110, S.w, 1, { W: 440 }); r.arrow(80 + len + 30, 150, 80 + len + 80, 150, { c: c.green, w: 2.5, head: 9 }); r.txt('pA', 80 + len + 55, 136, { size: 14, sans: true, align: 'center', c: c.green });
      if (q > 0.02) { r.arrow(80 + 120, 300, 80 + len, 300, { c: c.yellow, w: 1.5, head: 7, both: true }); r.txt('Δx', 80 + (120 + len) / 2, 318, { size: 14, sans: true, align: 'center', c: c.yellow }); }
      const G = V.graph(r, { x: 570, y: 430, w: 290, h: 180, xr: [0, 6], yr: [0, 1.5], xt: 1, yt: 0.5, xl: 'V / 10⁻³ m³', yl: 'p / 10⁵ Pa', grid: true }); G.draw(1);
      G.fill(() => p, V1, V2, { upto: Vn, c: c.yellow, fa: 0.3 }); G.curve(() => p, V1, V2, { upto: Vn, c: c.orange, w: 3 }); G.dot(Vn, p, { r: 5, c: c.yellow }); r.txt(`W = pΔV = ${((Vn - V1) * 100).toFixed(0)} J`, G.X(3.5), G.Y(0.5), { size: 15, sans: true, align: 'center', c: c.ink });
      if (a1 > 0) { G.curve((v) => (p * V1) / v * 1.0, 1.4, 5.6, { c: c.blue, w: 2, a: a1 * 0.7, dash: [6, 5] }); r.txt('changing p: still the area under the curve', 750, 200, { size: 13, sans: true, align: 'center', c: c.blueA, a: a1 }); }
      V.eq(r, S, 0, 'W = F\\Delta x = pA\\Delta x = p\\Delta V', 280, 400, { size: 22, c: WL.C.yellow });
    }
  };

  /* the first law: ΔU = q + W, with the signs spelled out */
  const first = {
    say: ['The first law of thermodynamics is conservation of energy for a system: the increase in internal energy equals the energy supplied to it by heating plus the work done on it. Delta U equals q plus W.', 'Signs: q is positive when energy flows into the system by heating; W is positive when work is done on the system, as in a compression, and negative when the system does work, as when a gas expands.', ['Three checks. Compress a gas quickly, with no time for heating: W positive, q zero, so U rises and the gas gets hotter. Expand a gas slowly at constant temperature: U is constant, so the heat taken in exactly equals the work it does. Heat a solid: almost no work, so delta U equals q.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), X = 300, Y = 290;
      V.head(r, S, 'The first law of thermodynamics', 'ΔU = q + W');
      V.eq(r, S, 0, '\\Delta U = q + W', 480, 150, { size: 32, c: WL.C.yellow });
      r.rr(X - 70, Y - 60, 140, 120, 16, { fill: c.blueE, fa: 0.4, c: c.blueA, w: 2 }); r.txt('system', X, Y, { size: 16, sans: true, align: 'center', c: c.ink }); r.txt('U', X, Y + 26, { size: 15, sans: true, align: 'center', c: c.yellow });
      if (a1 > 0) { r.arrow(X - 200, Y - 20, X - 76, Y - 20, { c: c.red, w: 4, head: 12, a: a1 }); r.txt('q > 0: heating in', X - 140, Y - 42, { size: 14, sans: true, align: 'center', c: c.red, a: a1 }); r.arrow(X + 200, Y + 20, X + 76, Y + 20, { c: c.green, w: 4, head: 12, a: a1 }); r.txt('W > 0: work done on it', X + 140, Y + 46, { size: 14, sans: true, align: 'center', c: c.green, a: a1 }); }
      if (a2 > 0) { [['fast compression', 'q = 0,  W > 0  →  ΔU > 0 (hotter)'], ['slow expansion at constant T', 'ΔU = 0  →  q = −W'], ['heating a solid', 'W ≈ 0  →  ΔU = q']].forEach(([a, b], i) => { const y = 260 + i * 56, al = S.at(2, 0.5, 2 + i * 1.6); r.txt(a, 560, y, { size: 15, sans: true, c: c.ink, a: al }); r.txt(b, 560, y + 22, { size: 14, sans: true, c: c.yellow, a: al }); }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A gas at a constant pressure of one point zero times ten to the five pascals expands from two point zero to five point zero times ten to the minus three cubic metres, while seven hundred and fifty joules of thermal energy are supplied to it.', ['Calculate the change in the gas’s internal energy. Pause and try.', 6], 'The work done by the gas is p delta V: ten to the five times three times ten to the minus three, three hundred joules. So the work done on the gas is minus three hundred joules.', ['Delta U equals q plus W: seven hundred and fifty plus minus three hundred, four hundred and fifty joules. The rest of the energy left as work done on the surroundings.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Heating an expanding gas');
      r.txt('p = 1.0 × 10⁵ Pa;  V: 2.0 → 5.0 × 10⁻³ m³;  q = +750 J', 480, 160, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'W_{\\text{by gas}} = p\\Delta V = 1.0\\times10^{5} \\times 3.0\\times10^{-3} = 300\\ \\text{J} \\Rightarrow W = -300\\ \\text{J}', 480, 270, { size: 19 });
      V.eq(r, S, 3, '\\Delta U = q + W = 750 - 300 = 450\\ \\text{J}', 480, 360, { size: 24, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Internal energy is the sum of the random kinetic and potential energies of the molecules. For an ideal gas it is all kinetic, and proportional to T.', 'A gas expanding at constant pressure does work p delta V: the area under the p–V graph.', ['The first law: delta U equals q, the heating of the system, plus W, the work done on the system.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Thermodynamics');
      V.eq(r, S, 1, 'U = \\sum E_{k} + \\sum E_{p}', 480, 190, { size: 26 });
      V.eq(r, S, 2, 'W = p\\Delta V', 480, 280, { size: 26 });
      V.eq(r, S, 3, '\\Delta U = q + W', 480, 380, { size: 32, box: [300, 80], c: WL.C.yellow });
    }
  };

  WL.vizDef('al-thermodynamics', {
    hook: [hook], demo: false,
    plan: ['Internal energy', 'Work done by a gas: W = pΔV', 'The first law: ΔU = q + W'],
    chapters: [['Internal energy', [internal]], ['Work and the first law', [work, first]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
