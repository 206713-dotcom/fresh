/* Twistor — Explore scenes: matter, heat, forces, motion and oscillations (kinds gas, states, expand, heatcurve,
   transfer, depth, float, planets, hooke, coaster, drag, stress, circle, shm, sankey, meas, med). */
(function () {
  'use strict';
  const FX = window.FreshExplore, { add, sub, scl, len, norm } = FX.v, { clamp, lerp, PI, TAU } = FX.m, N = FX.n, SF = FX.sf, I = (s) => `<i>${s}</i>`;
  const R_GAS = 8.31, KB = 1.38e-23;
  /* the time since the last frame, for scenes that move things step by step (0 while paused or when a control changes) */
  const step = (S) => { const dt = S.mem.lt == null ? 0 : clamp(S.t - S.mem.lt, 0, 0.05); S.mem.lt = S.t; return dt; };
  const hexMix = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(t, 0, 1))).toString(16).padStart(2, '0')).join(''); };
  const HOT = '#ff6b4a', COLD = '#5aa8ff';
  const spring = (g, a, b, coils, r, col, o) => FX.spring3(g, a, b, coils, r, col, o);
  const graph = (g, o) => { const fr = FX.frame(o); g.axes(fr, Object.assign({ tx: o.tx, ty: o.ty }, o.ax || {})); return fr; };

  /* ================= a gas in a box ================= */
  FX.def('gas', {
    p(sc) { const o = sc.o || {}; return o.m === 'piston' ? [['q', 'heat put in, <i>q</i>', -300, 300, 10, 200, 'J'], ['W', 'work done on the gas, <i>W</i>', -300, 300, 10, -100, 'J']] : [['T', 'temperature', 0, 600, 10, 300, 'K'], ['V', 'volume', 1, 3, 0.05, 2, 'litres']]; },
    ch(sc) { const o = sc.o || {}; return o.brown ? [['sm', 'Watch', [['gas', 'the gas molecules'], ['smoke', 'a smoke particle among them']], 'gas']] : []; },
    anim: true,
    view: { yaw: 0.5, pitch: 0.3, r: 3.4, at: [0, 0.2, 0] },
    init(S) { const rng = FX.rng(5), n = 46; S.mem.ps = []; for (let i = 0; i < n; i++) { const th = rng() * TAU, ph = Math.acos(2 * rng() - 1), sp = 0.6 + 0.8 * rng(); S.mem.ps.push({ p: [-1 + 2 * rng(), -1.2 + 2 * rng(), -0.8 + 1.6 * rng()], v: [sp * Math.sin(ph) * Math.cos(th), sp * Math.cos(ph), sp * Math.sin(ph) * Math.sin(th)] }); } S.mem.big = [0, 0, 0]; S.mem.hits = []; },
    build(g, S) {
      const P = S.P, pis = S.o.m === 'piston', dt = step(S);
      const U0 = 600, U = pis ? Math.max(30, U0 + P.q + P.W) : 0, Tk = pis ? 300 * (U / U0) : P.T;
      const h = pis ? 2.2 * (1 - P.W / 900) : 1.1 * P.V, y0 = -1.4, yT = y0 + h, X = 1.2, Z = 1;
      const speed = 1.15 * Math.sqrt(Tk / 300);
      g.box([-X, y0, -Z], [X, yT, Z], 'g', { a: 0.6 }); g.face([[-X, yT, -Z], [X, yT, -Z], [X, yT, Z], [-X, yT, Z]], 'a', 0.12); g.l([0, yT, 0], [0, yT + 0.8, 0], 'g', {}); g.tx([X + 0.15, yT, 0], 'piston', 'g', { size: 10, al: 'l' });
      /* move every molecule, bouncing off the walls; count the hits on the piston */
      const now = S.t; S.mem.hits = S.mem.hits.filter((x) => now - x < 1);
      S.mem.ps.forEach((m) => {
        for (let k = 0; k < 3; k++) m.p[k] += m.v[k] * speed * dt;
        [[-X, X], [y0, yT], [-Z, Z]].forEach(([lo, hi], k) => { if (m.p[k] < lo) { m.p[k] = 2 * lo - m.p[k]; m.v[k] = Math.abs(m.v[k]); } if (m.p[k] > hi) { m.p[k] = 2 * hi - m.p[k]; m.v[k] = -Math.abs(m.v[k]); if (k === 1 && dt) S.mem.hits.push(now); } m.p[k] = clamp(m.p[k], lo, hi); });
        g.pt(m.p, 'a', 3.2);
        if (Tk > 0 && S.P.sm !== 'smoke') g.l(m.p, add(m.p, scl(m.v, 0.12 * speed)), 'a', { a: 0.35 });
      });
      if (S.P.sm === 'smoke') {
        /* a smoke particle: far heavier, knocked about at random by the molecules (Brownian motion) */
        const rng = FX.rng(Math.floor(now * 30) + 1), b = S.mem.big, kick = 0.5 * Math.sqrt(Tk / 300) * dt;
        for (let k = 0; k < 3; k++) b[k] = clamp(b[k] + (rng() - 0.5) * kick * 6, [-X, y0, -Z][k] + 0.2, [X, yT, Z][k] - 0.2);
        (S.mem.trail = (S.mem.trail || []).concat([b.slice()])).splice(0, Math.max(0, S.mem.trail.length - 160)); g.pl(S.mem.trail, 'c', { a: 0.5 }); g.pt(b, 'c', 9);
      }
      S.mem.Tk = Tk; S.mem.U = U;
    },
    read(S) {
      const P = S.P, o = S.o;
      if (o.m === 'piston') { const dU = P.q + P.W; return `First law: Δ${I('U')} = ${I('q')} + ${I('W')} = ${N(P.q, 0)} + (${N(P.W, 0)}) = ${N(dU, 0)} J (${I('W')}: work done on the gas, so a gas that expands has ${I('W')} < 0) · internal energy ${N(S.mem.U, 0)} J, temperature ${N(S.mem.Tk, 0)} K · an ideal gas’s internal energy is all random kinetic energy, so ${I('U')} rises and falls with ${I('T')}`; }
      const n = 0.04, p = (n * R_GAS * P.T) / (P.V * 1e-3);
      const base = `${I('pV')} = ${I('nRT')}: ${I('p')} = ${N(n, 2)} mol × 8.31 × ${N(P.T, 0)} K ÷ ${N(P.V * 1e-3, 4)} m³ = ${N(p / 1000, 1)} kPa · the molecules hit the walls ${P.T > 0 ? 'more often and harder when they are hotter, more often in a smaller box' : 'no longer: at absolute zero (0 K) they have the least energy possible'}`;
      if (o.al) { const ek = 1.5 * KB * P.T, c = Math.sqrt((3 * KB * P.T) / 4.65e-26); return `${base} · mean kinetic energy of a molecule ³⁄₂${I('kT')} = ${SF(ek, 3)} J; for nitrogen ${I('c')}ᵣₘₛ = √(3${I('kT')}/${I('m')}) = ${N(c, 0)} m/s`; }
      if (S.P.sm === 'smoke') return 'Brownian motion: the smoke particle jiggles about at random because fast, invisible air molecules hit it unevenly from every side · hotter air, faster molecules, a livelier jiggle';
      return base;
    }
  });

  /* ================= solid, liquid and gas ================= */
  FX.def('states', {
    p: [['T', 'temperature within this state', 0, 1, 0.01, 0.4]],
    ch: [['st', 'State', [['solid', 'solid'], ['liquid', 'liquid'], ['gas', 'gas']], 'solid']],
    anim: true,
    view: { yaw: 0.55, pitch: 0.35, r: 3.2 },
    init(S) { const rng = FX.rng(3); S.mem.g = []; for (let i = 0; i < 27; i++) S.mem.g.push({ p: [-1.2 + 2.4 * rng(), -1.1 + 2.2 * rng(), -0.8 + 1.6 * rng()], v: norm([rng() - 0.5, rng() - 0.5, rng() - 0.5]), ph: rng() * TAU, ph2: rng() * TAU }); },
    build(g, S) {
      const P = S.P, t = S.t, dt = step(S), X = 1.45, Y = 1.3, Z = 1;
      g.box([-X, -Y, -Z], [X, Y, Z], 'g', { a: 0.45 });
      const sp = 0.45, M = S.mem.g, amp = 0.025 + 0.06 * P.T;
      if (P.st === 'solid') {
        /* in rows, touching, held by strong forces: each one only vibrates about its place */
        let i = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++, i++) { const m = M[i], w = 9 + 6 * P.T, p = [a * sp + amp * Math.sin(w * t + m.ph), -0.6 + b * sp + amp * Math.sin(w * 1.1 * t + m.ph2), c * sp + amp * Math.cos(w * 0.9 * t + m.ph)]; g.pt(p, 'a', 8); m.p = p; }
        for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { g.l([a * sp, -0.6 + b * sp, -sp], [a * sp, -0.6 + b * sp, sp], 'a', { a: 0.15 }); g.l([-sp, -0.6 + b * sp, a * sp], [sp, -0.6 + b * sp, a * sp], 'a', { a: 0.15 }); }
      } else if (P.st === 'liquid') {
        /* still touching, but no fixed places: they slide past one another and take the shape of the bottom of the box */
        let i = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++, i++) { const m = M[i], s = 0.35 + 0.6 * P.T, cx = a * sp * 1.35 + 0.3 * Math.sin(s * t * 0.7 + m.ph), cy = -0.95 + (b + 1) * sp * 0.62 + 0.05 * Math.sin(s * t + m.ph2), cz = c * sp * 1.2 + 0.28 * Math.cos(s * t * 0.6 + m.ph2); g.pt([cx + amp * Math.sin(12 * t + m.ph), cy, cz], 'a', 8); }
      } else {
        /* far apart, fast, in every direction, filling the box */
        const v = 1 + 2.2 * P.T; M.forEach((m) => { for (let k = 0; k < 3; k++) m.p[k] += m.v[k] * v * dt; [[-X, X], [-Y, Y], [-Z, Z]].forEach(([lo, hi], k) => { if (m.p[k] < lo + 0.06) { m.p[k] = lo + 0.06; m.v[k] = Math.abs(m.v[k]); } if (m.p[k] > hi - 0.06) { m.p[k] = hi - 0.06; m.v[k] = -Math.abs(m.v[k]); } }); g.pt(m.p, 'a', 8); g.l(m.p, add(m.p, scl(m.v, 0.25)), 'a', { a: 0.3 }); });
      }
    },
    read(S) {
      return { solid: 'Solid: particles close together in a regular pattern, held by strong forces · they vibrate about fixed places, more when hotter · fixed shape and volume', liquid: 'Liquid: particles still close together (about as dense as the solid) but in no pattern · they slide past each other · fixed volume, but it takes the shape of its container', gas: 'Gas: particles far apart, about ten times further than in a liquid, moving fast in straight lines between collisions · almost no forces between them · fills any container, easy to squash, about a thousand times less dense' }[S.P.st];
    }
  });

  /* ================= thermal expansion ================= */
  FX.def('expand', {
    p: [['dT', 'temperature rise', 0, 100, 1, 60, 'K']],
    view: { yaw: 0.3, pitch: 0.2, r: 3.8 },
    build(g, S) {
      const d = S.P.dT;
      /* the solid: a steel bar, its growth drawn fifty times larger */
      const L0 = 1.8, dL = L0 * 1.2e-5 * d * 50; g.box([-3.6, -0.2, -0.2], [-3.6 + L0 + dL, 0.2, 0.2], 'b', {}); g.box([-3.6, -0.2, -0.2], [-3.6 + L0, 0.2, 0.2], 'g', { d: 1, a: 0.4 }); g.tx([-2.7, 0.55, 0], 'steel bar (growth × 50)', 'b', { size: 10 });
      /* the liquid: a flask with a thin tube, like a thermometer */
      g.sph([0, -0.6, 0], 0.55, 'a', { a: 0.35 }, 6, 8); const hl = 0.2 + 1.6 * (d / 100); g.l([-0.06, -0.06, 0], [-0.06, 1.9, 0], 'g', {}); g.l([0.06, -0.06, 0], [0.06, 1.9, 0], 'g', {}); g.l([0, -0.06, 0], [0, hl, 0], 'a', { w: 3 }); g.tx([0, -1.4, 0], 'liquid in a flask', 'a', { size: 10 });
      /* the gas: a cylinder with a free piston */
      const h0 = 1.2, h = h0 * (1 + d / 293); g.box([2.4, -1.1, -0.45], [3.3, -1.1 + h, 0.45], 'c', { a: 0.5 }); g.face([[2.4, -1.1 + h, -0.45], [3.3, -1.1 + h, -0.45], [3.3, -1.1 + h, 0.45], [2.4, -1.1 + h, 0.45]], 'c', 0.3); g.l([2.4, -1.1 + h0, 0.45], [3.3, -1.1 + h0, 0.45], 'g', { d: 1 }); g.tx([2.85, -1.4, 0], 'gas, free piston', 'c', { size: 10 });
    },
    read(S) { const d = S.P.dT; return `For a ${N(d, 0)} K rise: steel grows by ${N(3.6e-5 * d * 100, 3)}% in volume, a liquid such as ethanol by about ${N(1.1e-3 * d * 100, 1)}%, a gas at constant pressure by ${N((d / 293) * 100, 1)}% · gases expand most because their particles are far apart and barely held · the particles move faster and take up more room; they do not get bigger · gaps in bridges and railways leave room for the solid to grow`; }
  });

  /* ================= a heating curve ================= */
  const HC = (() => { const m = 0.1, seg = [[m * 2100 * 20, -20, 0, 'ice warming', 'E = mcΔθ (ice, c = 2100 J/kg K)'], [m * 334000, 0, 0, 'melting', 'E = mL (L for melting = 334 kJ/kg)'], [m * 4200 * 100, 0, 100, 'water warming', 'E = mcΔθ (water, c = 4200 J/kg K)'], [m * 2.26e6, 100, 100, 'boiling', 'E = mL (L for boiling = 2260 kJ/kg)'], [m * 2000 * 20, 100, 120, 'steam warming', 'E = mcΔθ (steam, c = 2000 J/kg K)']]; let e = 0; seg.forEach((s) => { s.push(e); e += s[0]; }); return { seg, total: e }; })();
  const hcAt = (E) => { for (const [dE, a, b, name, f, e0] of HC.seg) if (E <= e0 + dE + 1e-9) return { th: a + ((b - a) * (E - e0)) / dE, name, f, frac: (E - e0) / dE }; const l = HC.seg[4]; return { th: 120, name: l[3], f: l[4], frac: 1 }; };
  FX.def('heatcurve', {
    p: [['E', 'energy put in', 0, 309, 1, 20, 'kJ']],
    anim: true,
    view: { yaw: 0.3, pitch: 0.2, r: 4 },
    build(g, S) {
      const E = S.P.E * 1000, st = hcAt(E), t = S.t;
      const fr = graph(g, { x: [0, 320], y: [-30, 130], w: 4.4, h: 3.2, at: [1.1, 0, 0], tx: 50, ty: 20, ax: { lab: { x: 'energy (kJ)', y: 'θ (°C)' } } }), M = fr.M;
      const pts = [M(0, -20)]; HC.seg.forEach(([dE, a, b, n, f, e0]) => pts.push(M((e0 + dE) / 1000, b))); g.pl(pts, 'a', { w: 1.8, a: 0.9 });
      g.pt(M(E / 1000, st.th), 'c', 6); g.l(M(E / 1000, -30), M(E / 1000, st.th), 'c', { d: 1, a: 0.5 });
      /* the beaker: ice, water or steam */
      const bx = -2.6; g.box([bx - 0.7, -1.4, -0.6], [bx + 0.7, 0.4, 0.6], 'g', { a: 0.5 });
      const rng = FX.rng(9), melt = st.name === 'melting' ? st.frac : E > HC.seg[1][5] + HC.seg[1][0] ? 1 : 0, boil = st.name === 'boiling' ? st.frac : E >= HC.seg[3][5] + HC.seg[3][0] ? 1 : 0;
      for (let i = 0; i < 36; i++) {
        const a = (i % 6) - 2.5, b = Math.floor(i / 6) % 3, c = Math.floor(i / 18) - 0.5, home = [bx + a * 0.2, -1.25 + b * 0.2, c * 0.4];
        const gone = rng() < boil, loose = rng() < melt;
        const p = gone ? [bx + (rng() - 0.5) * 1.2, -0.3 + ((rng() + t * (0.4 + rng())) % 1.6), (rng() - 0.5) * 1] : loose ? add(home, [0.06 * Math.sin(3 * t + i), 0.04 * Math.sin(2.3 * t + i * 1.7), 0.06 * Math.cos(2.7 * t + i)]) : add(home, [0.015 * Math.sin(17 * t + i), 0, 0]);
        g.pt(p, gone ? 'g' : loose ? 'a' : 'b', gone ? 4 : 5);
      }
      if (E > 0) for (let k = 0; k < 5; k++) g.l([bx - 0.5 + k * 0.25, -1.75, 0], [bx - 0.5 + k * 0.25 + 0.06 * Math.sin(7 * t + k), -1.5, 0], 'e', { a: 0.6 });
    },
    read(S) { const E = S.P.E * 1000, st = hcAt(E); return `100 g of ice from −20 °C · now <b>${st.name}</b> at ${N(st.th, 1)} °C${S.o.al ? ` (${N(st.th + 273, 1)} K)` : ''} · ${st.f} · ${st.th === 0 || st.th === 100 ? 'while it changes state the temperature stays the same: the energy breaks the bonds between particles instead of speeding them up' : 'the particles speed up, so the temperature rises'} · boiling takes ${N((226000 / HC.total) * 100, 0)}% of all the energy`; }
  });

  /* ================= conduction, convection, radiation ================= */
  FX.def('transfer', {
    ch: [['md', 'Transfer by', [['cond', 'conduction'], ['conv', 'convection'], ['rad', 'radiation']], 'cond'], ['mat', 'Rod made of', [['cu', 'copper'], ['glass', 'glass'], ['wood', 'wood']], 'cu']],
    anim: true,
    view: { yaw: 0.45, pitch: 0.3, r: 3.6 },
    build(g, S) {
      const P = S.P, t = S.t;
      if (P.md === 'cond') {
        const D = { cu: 1.6, glass: 0.12, wood: 0.025 }[P.mat], tl = t % 14, X0 = -2.6, L = 5.2;
        /* the hot end in a flame; heat spreads along as each particle jostles the next (and, in a metal, through free electrons) */
        g.ring([X0, 0, 0], [1, 0, 0], 0.32, 'g', { a: 0.6 }, 30); g.ring([X0 + L, 0, 0], [1, 0, 0], 0.32, 'g', { a: 0.6 }, 30); [0, 1, 2, 3].forEach((k) => { const a = k * PI / 2 + PI / 4; g.l([X0, 0.32 * Math.cos(a), 0.32 * Math.sin(a)], [X0 + L, 0.32 * Math.cos(a), 0.32 * Math.sin(a)], 'g', { a: 0.25 }); });
        for (let k = 0; k < 6; k++) g.l([X0 - 0.2 + k * 0.08, -1.1, 0], [X0 - 0.2 + k * 0.08 + 0.1 * Math.sin(9 * t + k), -0.5, 0], HOT, { a: 0.7 });
        for (let i = 0; i < 22; i++) for (let j = 0; j < 2; j++) { const x = X0 + 0.12 + (i * (L - 0.24)) / 21, Tn = Math.exp(-((x - X0) ** 2) / (4 * D * Math.max(0.05, tl) + 0.05)), amp = 0.015 + 0.07 * Tn; g.pt([x + amp * Math.sin(13 * t + i * 1.7 + j), (j - 0.5) * 0.24 + amp * Math.cos(11 * t + i), 0], hexMix(COLD, HOT, Tn), 4.5); }
      } else if (P.md === 'conv') {
        /* warm water rises above the heater, spreads, cools and sinks: a convection current */
        g.box([-2.2, -1.3, -0.8], [2.2, 1.3, 0.8], 'g', { a: 0.5 });
        for (let k = 0; k < 5; k++) g.l([-1.7 + k * 0.15, -1.75, 0], [-1.7 + k * 0.15 + 0.08 * Math.sin(9 * t + k), -1.35, 0], HOT, { a: 0.7 });
        const loop = (u) => { const a = u * TAU; return [-0.1 + 1.6 * Math.cos(a + PI), 0.85 * Math.sin(a + PI) * -1, 0]; };
        for (let i = 0; i < 40; i++) { const u = (i / 40 + t * 0.08) % 1, p = loop(u), z = ((i * 37) % 9) / 9 * 1.2 - 0.6, warm = clamp(0.5 - 0.5 * Math.cos((u - 0.1) * TAU), 0, 1); g.pt([p[0] + 0.06 * Math.sin(i), p[1] + 0.06 * Math.cos(i * 1.3), z], hexMix(COLD, HOT, 1 - warm), 4); }
        g.ar([-1.6, -0.5, 0.85], [-1.6, 0.5, 0.85], HOT, {}); g.ar([1.5, 0.5, 0.85], [1.5, -0.5, 0.85], COLD, {});
      } else {
        /* the hot object sends infrared out in every direction; no particles needed */
        g.sph([-1.8, 0, 0], 0.55, 'e', { a: 0.6 }, 6, 8);
        for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU, d = [Math.cos(a), Math.sin(a) * 0.7, Math.sin(a) * 0.7], s0 = 0.7 + ((t * 0.7 + k * 0.13) % 1) * 1.6; g.cv((u) => add([-1.8, 0, 0], add(scl(d, s0 + u * 0.5), scl(norm([-d[1], d[0], 0]), 0.06 * Math.sin(u * 18)))), 0, 1, 24, 'e', { a: 0.6 }); }
        g.box([0.9, -0.6, -0.4], [1.5, 0.6, 0.4], 'ink', { a: 0.9 }); g.face([[0.9, -0.6, 0.4], [1.5, -0.6, 0.4], [1.5, 0.6, 0.4], [0.9, 0.6, 0.4]], 'ink', 0.5); g.tx([1.2, 0.95, 0], 'matt black', 'ink', { size: 10 });
        g.box([2.1, -0.6, -0.4], [2.7, 0.6, 0.4], 'g', { a: 0.9 }); g.tx([2.4, 0.95, 0], 'shiny silver', 'g', { size: 10 });
        const tl = t % 12; g.l([1.2, 0.6, 0], [1.2, 0.6 + 0.08 * tl, 0], 'e', { w: 3 }); g.l([2.4, 0.6, 0], [2.4, 0.6 + 0.025 * tl, 0], 'e', { w: 3 });
      }
    },
    read(S) {
      const P = S.P;
      if (P.md === 'cond') return `Conduction: particles at the hot end vibrate harder and pass the energy to their neighbours; in metals free electrons carry it much faster · ${{ cu: 'copper is a good conductor: the far end warms quickly', glass: 'glass is a poor conductor', wood: 'wood is an insulator: the heat barely spreads' }[P.mat]}`;
      if (P.md === 'conv') return 'Convection: the water above the heater expands, becomes less dense and rises; cooler, denser water sinks to take its place · only in fluids (liquids and gases), never in solids';
      return 'Radiation: infrared waves, so it needs no particles and crosses a vacuum (that is how the Sun warms us) · hotter objects radiate more · dull black surfaces are the best absorbers and emitters, shiny surfaces the worst: the black can warms faster';
    }
  });

  /* ================= pressure ================= */
  const LIQ = { water: [1000, 'water'], oil: [800, 'oil'], sea: [1030, 'sea water'], merc: [13600, 'mercury'] };
  FX.def('depth', {
    p: [['d', 'depth', 0, 10, 0.1, 6, 'm']],
    ch: [['liq', 'Liquid', [['water', 'water'], ['oil', 'oil'], ['sea', 'sea water'], ['merc', 'mercury']], 'water']],
    view: { yaw: 0.4, pitch: 0.25, r: 3.8 },
    build(g, S) {
      const P = S.P, rho = LIQ[P.liq][0], Hw = 2.6, k = Hw / 10, y0 = 1.2;
      g.box([-1.4, y0 - Hw - 0.05, -0.7], [0, y0 + 0.4, 0.7], 'g', { a: 0.6 }); g.face([[-1.4, y0, -0.7], [0, y0, -0.7], [0, y0, 0.7], [-1.4, y0, 0.7]], 'a', 0.25); g.face([[-1.4, y0 - Hw, 0.7], [0, y0 - Hw, 0.7], [0, y0, 0.7], [-1.4, y0, 0.7]], 'a', 0.08);
      /* jets from holes: deeper, faster (v = √(2gh)), so they reach further */
      [2.5, 5, 7.5].forEach((dd) => { const v = Math.sqrt(2 * 9.8 * dd), yh = y0 - dd * k, yb = y0 - Hw; const tl = Math.sqrt((2 * (yh - yb)) / (9.8 * k)); g.cv((u) => { const tt = u * tl; return [tt * v * k * 0.55, yh - 0.5 * 9.8 * k * tt * tt, 0]; }, 0, 1, 30, 'a', { w: 1.5 }); g.pt([0, yh, 0], 'a', 2.5); });
      g.l([0.2, y0 - Hw, 0], [2.6, y0 - Hw, 0], 'g', { a: 0.5 });
      /* the gauge at the chosen depth: the liquid pushes on it equally from every side */
      const yd = y0 - P.d * k; g.pt([-0.7, yd, 0], 'c', 6); g.l([-1.6, y0, 0], [-1.6, yd, 0], 'c', { a: 0.6 }); g.tx([-1.75, (y0 + yd) / 2, 0], `${N(P.d, 1)} m`, 'c', { size: 11, al: 'r' });
      for (let k2 = 0; k2 < 6; k2++) { const a = (k2 / 6) * TAU, L = 0.12 + 0.03 * P.d * (rho / 1000) ** 0.5; g.ar(add([-0.7, yd, 0], [Math.cos(a) * (L + 0.18), Math.sin(a) * (L + 0.18), 0]), add([-0.7, yd, 0], [Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0]), 'c', { h: 0.08, a: 0.8 }); }
    },
    read(S) {
      const P = S.P, [rho, name] = LIQ[P.liq], dp = rho * 9.8 * P.d;
      return `${S.o.ks3 ? 'Deeper means more liquid pressing down from above' : `${I('Δp')} = ρ${I('gΔh')} = ${N(rho, 0)} × 9.8 × ${N(P.d, 1)} = ${N(dp / 1000, 1)} kPa`} in ${name}${S.o.ks3 ? '' : `, plus the atmosphere’s 101 kPa on top: ${N((dp + 101000) / 1000, 1)} kPa`} · pressure in a liquid acts equally in all directions · the deeper holes squirt faster${S.o.ks3 ? '' : ' · on a solid surface, pressure is force ÷ area: ' + I('p') + ' = ' + I('F') + '/' + I('A')}`;
    }
  });
  FX.def('float', {
    p: [['rb', 'density of the block', 0.1, 2.5, 0.05, 0.6, 'g/cm³'], ['rl', 'density of the liquid', 0.7, 1.5, 0.01, 1, 'g/cm³']],
    view: { yaw: 0.45, pitch: 0.25, r: 3.6 },
    build(g, S) {
      const P = S.P, s = 1, wl = 0.6, yb0 = -1.5, sink = P.rb >= P.rl, f = sink ? 1 : P.rb / P.rl;
      const bot = sink ? yb0 : wl - f * s, top = bot + s;
      g.box([-2, yb0, -1.2], [2, 1.2, 1.2], 'g', { a: 0.5 }); g.face([[-2, wl, -1.2], [2, wl, -1.2], [2, wl, 1.2], [-2, wl, 1.2]], 'a', 0.18); g.face([[-2, yb0, 1.2], [2, yb0, 1.2], [2, wl, 1.2], [-2, wl, 1.2]], 'a', 0.06);
      g.box([-s / 2, bot, -s / 2], [s / 2, top, s / 2], 'c', { w: 1.5 });
      const W = P.rb, U = P.rl * Math.min(1, (wl - bot) / s);
      g.ar([0, (bot + top) / 2, 0], [0, (bot + top) / 2 - 0.9 * W, 0], 'e', { w: 1.8 }); g.tx([0.15, (bot + top) / 2 - 0.9 * W, 0], 'weight', 'e', { size: 11, al: 'l' });
      g.ar([0.25, bot - 0.05, 0.3], [0.25, bot - 0.05 + 0.9 * U, 0.3], 'b', { w: 1.8 }); g.tx([0.4, bot + 0.9 * U, 0.3], 'upthrust', 'b', { size: 11, al: 'l' });
      /* the liquid pushes down on the top face and up on the bottom one, harder where it is deeper */
      if (S.o.al) { const deep = (y) => Math.max(0, wl - y); [-0.3, 0.3].forEach((x) => { if (deep(top) > 0) { const L = 0.2 + 0.5 * deep(top) * P.rl; g.ar([x, top + L, -0.55], [x, top, -0.55], 'd', { h: 0.1 }); } const L2 = 0.2 + 0.5 * deep(bot) * P.rl; g.ar([x, bot - L2, -0.55], [x, bot, -0.55], 'd', { h: 0.1 }); }); }
      S.mem.f = f; S.mem.sink = sink;
    },
    read(S) {
      const P = S.P, V = 1e-3, W = P.rb * 1000 * V * 9.8;
      if (S.mem.sink) return `The block is denser than the liquid (${N(P.rb, 2)} > ${N(P.rl, 2)} g/cm³), so even fully under, the liquid it pushes aside weighs less than it does: upthrust ${N(P.rl * 1000 * V * 9.8, 2)} N < weight ${N(W, 2)} N, and it sinks`;
      return `It floats ${N(S.mem.f * 100, 0)}% under: just enough to push aside its own weight of liquid (${N(W, 2)} N for this 10 cm cube) · Archimedes: upthrust = weight of liquid displaced${S.o.al ? ' · it comes from the pressure difference: the liquid pushes harder on the bottom face, which is deeper (Δp = ρgΔh)' : ''} · less dense than the liquid floats, denser sinks`;
    }
  });

  /* ================= mass and weight ================= */
  const BODY = { earth: [9.8, 'the Earth', 'b'], moon: [1.6, 'the Moon', 'g'], mars: [3.7, 'Mars', 'e'], jup: [24.8, 'Jupiter', 'c'] };
  FX.def('planets', {
    p: [['m', 'mass', 0.1, 5, 0.1, 2, 'kg']],
    ch: [['b', 'On', [['earth', 'the Earth'], ['moon', 'the Moon'], ['mars', 'Mars'], ['jup', 'Jupiter']], 'earth']],
    view: { yaw: 0.35, pitch: 0.2, r: 3.4 },
    build(g, S) {
      const P = S.P, [gs, name, col] = BODY[P.b], W = P.m * gs, ext = clamp(W / 40, 0, 1) * 2;
      g.cv((x) => [x, -1.9 - 0.25 * x * x * 0.1, 0], -3, 3, 40, col, { w: 1.6 }); g.tx([2.4, -1.65, 0], name, col, { size: 11 });
      g.l([-0.6, 1.8, 0], [0.6, 1.8, 0], 'g', { w: 2 }); spring(g, [0, 1.8, 0], [0, 1.3 - ext, 0], 10, 0.16, 'a', {});
      const yb = 1.3 - ext; g.box([-0.35, yb - 0.6, -0.35], [0.35, yb, 0.35], 'c', {}); g.tx([0, yb - 0.3, 0.4], `${N(P.m, 1)} kg`, 'c', { size: 11 });
      for (let k = 0; k <= 8; k++) { const y = 1.3 - (k / 8) * 2; g.l([0.3, y, 0], [0.45, y, 0], 'g', { a: 0.6 }); g.tx([0.55, y, 0], `${k * 5} N`, 'g', { size: 9, al: 'l' }); }
      g.ar([-0.6, yb - 0.3, 0], [-0.6, yb - 0.3 - clamp(W / 40, 0.05, 1.2), 0], 'e', { w: 1.8 }); g.tx([-0.75, yb - 0.6, 0], 'weight', 'e', { size: 11, al: 'r' });
    },
    read(S) { const P = S.P, [gs, name] = BODY[P.b]; return `${I('W')} = ${I('mg')} = ${N(P.m, 1)} kg × ${N(gs, 1)} N/kg = ${N(P.m * gs, 1)} N on ${name} · the mass is the same everywhere (the amount of matter); the weight is the pull of gravity on it, so it changes from place to place · a spring balance measures weight`; }
  });

  /* ================= Hooke's law ================= */
  const HK = { k: 25, lp: 8 };
  const hookeX = (F) => (F <= HK.lp ? F / HK.k : HK.lp / HK.k + (F - HK.lp) / HK.k + 0.02 * (F - HK.lp) ** 2);
  FX.def('hooke', {
    p: [['F', 'load', 0, 12, 0.25, 4, 'N']],
    view: { yaw: 0.3, pitch: 0.18, r: 3.8 },
    build(g, S) {
      const F = S.P.F, x = hookeX(F), ext = x * 2.2;
      g.l([-3.2, 1.9, 0], [-1.8, 1.9, 0], 'g', { w: 2 }); spring(g, [-2.5, 1.9, 0], [-2.5, 0.9 - ext, 0], 12, 0.16, F > HK.lp ? 'e' : 'a', {});
      g.box([-2.8, 0.3 - ext, -0.3], [-2.2, 0.9 - ext, 0.3], 'c', {}); g.tx([-2.5, 0.6 - ext, 0.35], `${N(F, 2)} N`, 'c', { size: 10 });
      g.l([-1.9, 0.9, 0], [-1.6, 0.9, 0], 'g', {}); g.l([-1.9, 0.9 - ext, 0], [-1.6, 0.9 - ext, 0], 'g', {}); g.l([-1.75, 0.9, 0], [-1.75, 0.9 - ext, 0], 'd', { w: 1.5 }); g.tx([-1.6, 0.9 - ext / 2, 0], 'extension', 'd', { size: 10, al: 'l' });
      const fr = graph(g, { x: [0, 0.7], y: [0, 13], w: 3, h: 3, at: [1.3, 0, 0], tx: 0.2, ty: 2, ax: { lab: { x: 'x (m)', y: 'F (N)' } } }), M = fr.M;
      g.cv((f) => M(hookeX(f), f), 0, 12, 80, 'a', { w: 1.6 }); g.pt(M(x, F), 'c', 5.5); g.pt(M(hookeX(HK.lp), HK.lp), 'e', 4); g.tx(add(M(hookeX(HK.lp), HK.lp), [0.15, -0.1, 0]), 'limit of proportionality', 'e', { size: 9, al: 'l' });
    },
    read(S) { const F = S.P.F, x = hookeX(F); return F <= HK.lp ? `Up to the limit of proportionality the extension is proportional to the load: ${I('F')} = ${I('kx')}, ${I('k')} = ${N(F, 2)} ÷ ${N(x, 3)} = ${HK.k} N/m (when ${I('F')} > 0) · double the load, double the extension · the gradient of the line is ${I('k')}` : `Past the limit of proportionality: ${N(x, 3)} m, more than ${I('F')}/${I('k')} = ${N(F / HK.k, 3)} m · the graph curves, and beyond the elastic limit the spring would not go back to its length`; }
  });

  /* ================= energy on a track ================= */
  const trackY = (x) => 0.16 * x * x;
  FX.def('coaster', {
    p: [['h', 'starting height', 0.3, 1.4, 0.05, 1.2, 'm'], ['mu', 'friction (energy lost each metre)', 0, 0.06, 0.005, 0, 'J/(N m)'], ['m', 'mass', 0.1, 2, 0.1, 0.5, 'kg']],
    anim: true,
    view: { yaw: 0.25, pitch: 0.18, r: 3.8 },
    init(S) { S.mem.x = null; },
    build(g, S) {
      const P = S.P, gg = S.o.g || 9.8, dt = step(S), xs = -Math.sqrt(P.h / 0.16), Hs = P.h;
      if (S.mem.x == null || S.mem.key !== P.h + ':' + P.mu) { S.mem.x = xs; S.mem.dir = 1; S.mem.E = Hs; S.mem.dist = 0; S.mem.key = P.h + ':' + P.mu; }
      /* move along the track keeping energy, less what friction takes */
      let x = S.mem.x; const sub_ = 8;
      for (let k = 0; k < sub_; k++) { const ke = S.mem.E - trackY(x); if (ke <= 1e-4) { S.mem.dir *= -1; x += S.mem.dir * 0.002; continue; } const v = Math.sqrt(2 * gg * ke), slope = 0.32 * x, ds = (v * dt) / sub_, dx = ds / Math.sqrt(1 + slope * slope); x += S.mem.dir * dx; S.mem.E = Math.max(0, S.mem.E - P.mu * ds); S.mem.dist += ds; }
      S.mem.x = x;
      const sc = 1.5, Y = (y) => -1.2 + y * sc, Xw = (q) => q * 1.15;
      g.cv((q) => [Xw(q), Y(trackY(q)), -0.3], -3, 3, 80, 'g', { w: 1.6 }); g.cv((q) => [Xw(q), Y(trackY(q)), 0.3], -3, 3, 80, 'g', { w: 1.6 }); for (let q = -3; q <= 3.01; q += 0.5) g.l([Xw(q), Y(trackY(q)), -0.3], [Xw(q), Y(trackY(q)), 0.3], 'g', { a: 0.4 });
      g.l([Xw(xs), Y(Hs), -0.5], [Xw(-xs), Y(Hs), -0.5], 'c', { d: 1, a: 0.5 }); g.pt([Xw(x), Y(trackY(x)) + 0.12, 0], 'c', 8);
      /* the energy, in three bars that always add up to the start */
      const Et = Hs, gpe = trackY(x), ke = Math.max(0, S.mem.E - gpe), heat = Et - S.mem.E, bh = 2.2 / Et, bx = 3.9, base = -1.2;
      [[gpe, 'a', 'gravity'], [ke, 'c', 'kinetic'], [heat, 'e', 'thermal']].forEach(([v, col, nm], k) => { const x0 = bx + k * 0.38; g.box([x0, base, -0.15], [x0 + 0.28, base + v * bh, 0.15], col, {}); g.tx([x0 + 0.14, base - 0.2, 0], nm, col, { size: 9 }); });
      S.mem.v = Math.sqrt(2 * gg * ke); S.mem.parts = [gpe, ke, heat];
    },
    read(S) { const P = S.P, gg = S.o.g || 9.8, [gp, ke, ht] = S.mem.parts || [0, 0, 0], Etot = P.m * gg * P.h; return `Total ${N(Etot, 2)} J (${I('mgh')} at the start) · now: gravitational ${N(P.m * gg * gp, 2)} J + kinetic ${N(P.m * gg * ke, 2)} J${P.mu > 0 ? ` + thermal ${N(P.m * gg * ht, 2)} J` : ''} · speed ${N(S.mem.v || 0, 2)} m/s · at the bottom with no friction ${I('v')} = √(2${I('gh')}) = ${N(Math.sqrt(2 * gg * P.h), 2)} m/s, whatever the mass · energy is never lost: ${P.mu > 0 ? 'friction moves it into the thermal store of the track and the air' : 'it just moves between the stores'}`; }
  });

  /* ================= falling through air ================= */
  FX.def('drag', {
    p: [['m', 'mass of the skydiver', 50, 120, 1, 80, 'kg'], ['A', 'area facing the air', 0.3, 1.2, 0.05, 0.7, 'm²'], ['tp', 'parachute opens at', 5, 60, 1, 25, 's']],
    ch: [['chute', 'Parachute', [['no', 'not opened'], ['yes', 'opened']], 'yes']],
    vis(S) { return S.P.chute === 'yes' ? ['m', 'A', 'tp'] : ['m', 'A']; },
    anim: true,
    view: { yaw: 0.3, pitch: 0.12, r: 4 },
    build(g, S) {
      const P = S.P, gg = 9.8, k1 = 0.5 * 1.2 * 1.0 * P.A, k2 = 0.5 * 1.2 * 1.4 * 25, v1 = Math.sqrt((P.m * gg) / k1), v2 = Math.sqrt((P.m * gg) / k2), Tend = 80, tt = ((S.t * 5) % (Tend + 10));
      const vAt = (t) => { if (P.chute !== 'yes' || t <= P.tp) return v1 * Math.tanh((gg * t) / v1); const vp = v1 * Math.tanh((gg * P.tp) / v1), u = (gg * (t - P.tp)) / v2, c0 = Math.atanh(Math.min(0.999999, v2 / vp)); return v2 / Math.tanh(u + c0); };
      const t = Math.min(tt, Tend), v = vAt(t), open = P.chute === 'yes' && t > P.tp, k = open ? k2 : k1, D = k * v * v, W = P.m * gg;
      S.mem.v = v; S.mem.t = t; S.mem.D = D; S.mem.W = W; S.mem.v1 = v1; S.mem.v2 = v2;
      /* the skydiver, with the air rushing past upwards */
      const c = [-2.6, 0.2, 0]; g.box(sub(c, [0.15, 0.35, 0.1]), add(c, [0.15, 0.35, 0.1]), 'c', {}); g.l(add(c, [-0.15, 0.25, 0]), add(c, [-0.5, 0.45, 0]), 'c', {}); g.l(add(c, [0.15, 0.25, 0]), add(c, [0.5, 0.45, 0]), 'c', {});
      if (open) { g.cv((a) => add(c, [0.9 * Math.cos(a), 1.5 + 0.35 * Math.sin(a), 0]), 0, PI, 30, 'b', { w: 1.6 }); g.l(add(c, [-0.9, 1.5, 0]), add(c, [0, 0.35, 0]), 'b', { a: 0.6 }); g.l(add(c, [0.9, 1.5, 0]), add(c, [0, 0.35, 0]), 'b', { a: 0.6 }); }
      for (let i = 0; i < 14; i++) { const x = c[0] - 1.1 + ((i * 0.37) % 2.2), y = -1.8 + (((i * 0.61) + (S.t * v) / 8) % 3.6); g.l([x, y, -0.5], [x, y + 0.1 + v / 120, -0.5], 'g', { a: 0.4 }); }
      g.ar(add(c, [0.32, 0, 0]), add(c, [0.32, -W / 900, 0]), 'e', { w: 1.8 }); g.tx(add(c, [0.45, -W / 900, 0]), 'weight', 'e', { size: 10, al: 'l' });
      g.ar(add(c, [-0.32, 0, 0]), add(c, [-0.32, Math.min(2, D / 900), 0]), 'a', { w: 1.8 }); g.tx(add(c, [-0.45, Math.min(2, D / 900), 0]), 'air resistance', 'a', { size: 10, al: 'r' });
      const fr = graph(g, { x: [0, Tend], y: [0, 70], w: 4, h: 3, at: [0.9, 0, 0], tx: 20, ty: 10, ax: { lab: { x: 't (s)', y: 'v (m/s)' } } }), M = fr.M;
      g.cv((x) => M(x, Math.min(70, vAt(x))), 0, Tend, 200, 'a', { a: 0.3 }); g.cv((x) => M(x, Math.min(70, vAt(x))), 0, t, Math.max(2, Math.ceil(t * 2.5)), 'a', { w: 1.8 }); g.pt(M(t, Math.min(70, v)), 'c', 5);
      g.l(M(0, Math.min(70, v1)), M(Tend, Math.min(70, v1)), 'g', { d: 1, a: 0.5 });
    },
    read(S) { const P = S.P, v = S.mem.v, a = (S.mem.W - S.mem.D) / P.m; return `At ${N(S.mem.t, 0)} s: ${N(v, 1)} m/s · weight ${N(S.mem.W, 0)} N, air resistance ${N(S.mem.D, 0)} N, so the resultant force is ${N(S.mem.W - S.mem.D, 0)} N and ${I('a')} = ${I('F')}/${I('m')} = ${N(a, 2)} m/s² · terminal velocity when they balance: ${N(S.mem.v1, 1)} m/s${P.chute === 'yes' ? `, then ${N(S.mem.v2, 1)} m/s with the parachute (a much bigger area, so a much bigger drag at the same speed)` : ''} · drag grows with speed (here as ${I('v')}²)`; }
  });

  /* ================= stress and strain ================= */
  const MAT = { steel: { E: 200e9, y: 250e6, u: 400e6, b: 0.2, n: 'steel' }, cu: { E: 120e9, y: 70e6, u: 220e6, b: 0.35, n: 'copper' } };
  const strainOf = (m, s) => (s <= m.y ? s / m.E : m.y / m.E + ((s - m.y) / (m.u - m.y)) ** 2 * m.b * 0.8);
  FX.def('stress', {
    p: [['F', 'load', 0, 400, 2, 100, 'N'], ['d', 'diameter of the wire', 0.5, 2, 0.05, 1, 'mm'], ['L', 'length', 0.5, 3, 0.1, 2, 'm']],
    ch: [['mat', 'Wire', [['steel', 'steel'], ['cu', 'copper']], 'steel']],
    view: { yaw: 0.25, pitch: 0.15, r: 4 },
    build(g, S) {
      const P = S.P, m = MAT[P.mat], A = PI * (P.d * 1e-3 / 2) ** 2, s = P.F / A, broke = s > m.u, e = broke ? null : strainOf(m, s);
      S.mem.A = A; S.mem.s = s; S.mem.e = e; S.mem.broke = broke;
      g.l([-3.4, 1.9, 0], [-2.2, 1.9, 0], 'g', { w: 2 }); const ext = broke ? 0 : Math.min(1.4, e * 60);
      if (broke) { g.l([-2.8, 1.9, 0], [-2.8, 0.6, 0], 'c', { w: 1.6 }); g.l([-2.8, 0.45, 0], [-2.8, -0.5, 0], 'c', { w: 1.6 }); g.box([-3.05, -1.4, -0.25], [-2.55, -0.9, 0.25], 'e', {}); g.tx([-2.8, 0.52, 0], 'snapped', 'e', { size: 11 }); }
      else { g.l([-2.8, 1.9, 0], [-2.8, -0.4 - ext, 0], 'c', { w: 1.6 }); g.box([-3.05, -0.9 - ext, -0.25], [-2.55, -0.4 - ext, 0.25], 'e', {}); g.tx([-2.45, -0.65 - ext, 0], `${N(P.F, 0)} N`, 'e', { size: 10, al: 'l' }); }
      const fr = graph(g, { x: [0, 0.32], y: [0, 450], w: 4, h: 3.2, at: [0.9, 0, 0], tx: 0.1, ty: 100, ax: { lab: { x: 'strain', y: 'stress (MPa)' } } }), M = fr.M;
      g.cv((q) => M(strainOf(m, q * 1e6), q), 0, m.u / 1e6, 160, 'a', { w: 1.6 }); g.pt(M(strainOf(m, m.u), m.u / 1e6), 'e', 4); g.tx(add(M(strainOf(m, m.u), m.u / 1e6), [0, 0.22, 0]), 'breaking stress', 'e', { size: 9 });
      g.pt(M(m.y / m.E, m.y / 1e6), 'd', 4); g.tx(add(M(m.y / m.E, m.y / 1e6), [0.12, 0, 0]), 'elastic limit', 'd', { size: 9, al: 'l' });
      if (!broke) g.pt(M(e, s / 1e6), 'c', 5.5);
    },
    read(S) {
      const P = S.P, m = MAT[P.mat], s = S.mem.s, e = S.mem.e;
      if (S.mem.broke) return `Stress ${N(s / 1e6, 0)} MPa is past the breaking stress of ${m.n} (${N(m.u / 1e6, 0)} MPa): the wire snaps · a thicker wire spreads the load over more area`;
      const ext = e * P.L, el = s <= m.y;
      return `Stress σ = ${I('F')}/${I('A')} = ${N(s / 1e6, 1)} MPa · strain ε = ${SF(e, 3)}, extension ${N(ext * 1000, 2)} mm on ${N(P.L, 1)} m · ${el ? `elastic: Young modulus ${I('E')} = σ/ε = ${N(m.E / 1e9, 0)} GPa; it goes back when unloaded · energy stored ½${I('F')}${I('x')} = ${N(0.5 * P.F * ext, 3)} J` : 'plastic: past the elastic limit it stretches much more and stays stretched'}`;
    }
  });

  /* ================= circular motion ================= */
  FX.def('circle', {
    p: [['v', 'speed', 1, 12, 0.1, 5, 'm/s'], ['r', 'radius', 0.3, 2, 0.05, 1, 'm'], ['m', 'mass', 0.1, 2, 0.05, 0.4, 'kg']],
    ch: [['cut', 'The string', [['no', 'holds'], ['yes', 'is cut once a turn']], 'no']],
    anim: true,
    view: { yaw: 0.4, pitch: 0.75, r: 3.6 },
    build(g, S) {
      const P = S.P, Rw = 0.6 + 0.9 * (P.r / 2), w = clamp(P.v / P.r, 0.4, 6) * 0.35, T = TAU / w, t = S.t;
      g.pt([0, 0, 0], 'g', 4); g.ring([0, 0, 0], [0, 1, 0], Rw, 'g', { d: 1, a: 0.5 }, 80);
      if (P.cut === 'yes') {
        const tl = t % (T * 1.4), th0 = 0;
        if (tl < T) { const th = th0 + w * tl, p = [Rw * Math.cos(th), 0, Rw * Math.sin(th)]; g.l([0, 0, 0], p, 'c', {}); g.pt(p, 'a', 7); }
        else { const p0 = [Rw, 0, 0], d = [0, 0, 1], p = add(p0, scl(d, (tl - T) * w * Rw)); g.l(p0, p, 'a', { d: 1 }); g.pt(p, 'a', 7); g.tx(add(p, [0.2, 0.2, 0]), 'off along the tangent', 'a', { size: 10, al: 'l' }); }
        return;
      }
      const th = w * t, p = [Rw * Math.cos(th), 0, Rw * Math.sin(th)], tg = [-Math.sin(th), 0, Math.cos(th)], inw = scl(norm(p), -1);
      g.l([0, 0, 0], p, 'c', { w: 1.2 }); g.pt(p, 'a', 7);
      g.ar(p, add(p, scl(tg, 0.25 + 0.08 * P.v)), 'b', { w: 1.6 }); g.tx(add(p, scl(tg, 0.4 + 0.08 * P.v)), 'velocity', 'b', { size: 10 });
      const ac = (P.v * P.v) / P.r; g.ar(p, add(p, scl(inw, clamp(0.15 + ac / 60, 0.15, Rw * 0.9))), 'e', { w: 1.6 }); g.tx(add(p, scl(inw, clamp(0.3 + ac / 60, 0.3, Rw))), 'acceleration', 'e', { size: 10 });
    },
    read(S) { const P = S.P, a = (P.v * P.v) / P.r; return `The speed stays ${N(P.v, 1)} m/s but the direction keeps changing, so it accelerates, towards the centre: ${I('a')} = ${I('v')}²/${I('r')} = ${N(a, 1)} m/s² · the string must pull with ${I('F')} = ${I('mv')}²/${I('r')} = ${N(P.m * a, 2)} N · ω = ${I('v')}/${I('r')} = ${N(P.v / P.r, 2)} rad/s, one turn in ${N((TAU * P.r) / P.v, 2)} s · ${P.cut === 'yes' ? 'with no pull to the centre it carries straight on: Newton’s first law' : 'cut the string and it flies off along the tangent'}`; }
  });

  /* ================= simple harmonic motion ================= */
  FX.def('shm', {
    p(sc) { const o = sc.o || {}; return o.m === 'damped' ? [['z', 'damping (1 = critical)', 0, 2, 0.02, 0.15], ['fd', 'driving frequency ÷ natural frequency', 0, 2, 0.01, 0.9]] : [['A', 'amplitude', 1, 10, 0.5, 6, 'cm'], ['k', 'spring constant', 5, 100, 1, 40, 'N/m'], ['m', 'mass', 0.1, 2, 0.05, 0.5, 'kg']]; },
    ch(sc) { const o = sc.o || {}; return o.m === 'damped' ? [['drv', 'The oscillator is', [['free', 'set going, then left'], ['forced', 'driven by a vibrator']], 'free']] : [['gr', 'Graph of', [['x', 'displacement'], ['v', 'velocity'], ['a', 'acceleration']], 'x']]; },
    vis(S) { return S.o.m === 'damped' ? (S.P.drv === 'forced' ? ['z', 'fd'] : ['z']) : ['A', 'k', 'm']; },
    anim: true,
    view: { yaw: 0.2, pitch: 0.15, r: 4 },
    build(g, S) {
      const P = S.P, t = S.t, dmp = S.o.m === 'damped';
      if (dmp) {
        const w0 = TAU * 0.6, z = P.z, forced = P.drv === 'forced', wd = P.fd * w0;
        let x;
        if (!forced) { const tl = t % 12, A = 1; if (z < 1) { const wdm = w0 * Math.sqrt(1 - z * z); x = A * Math.exp(-z * w0 * tl) * (Math.cos(wdm * tl) + (z / Math.sqrt(1 - z * z)) * Math.sin(wdm * tl)); } else if (z === 1) x = A * (1 + w0 * tl) * Math.exp(-w0 * tl); else { const s = Math.sqrt(z * z - 1), r1 = -w0 * (z - s), r2 = -w0 * (z + s); x = A * ((r2 * Math.exp(r1 * tl) - r1 * Math.exp(r2 * tl)) / (r2 - r1)); } S.mem.tl = tl; }
        else { const amp = 1 / Math.sqrt((1 - P.fd * P.fd) ** 2 + (2 * z * P.fd) ** 2), ph = Math.atan2(2 * z * P.fd, 1 - P.fd * P.fd); x = 0.25 * clamp(amp, 0, 12) * Math.cos(wd * t - ph); S.mem.amp = amp; }
        const xs = clamp(x, -1.6, 1.6);
        g.l([-3.2, 1.9, 0], [-2.2, 1.9, 0], 'g', { w: 2 }); spring(g, [-2.7, forced ? 1.9 + 0.12 * Math.cos(wd * t) : 1.9, 0], [-2.7, 0.1 + xs * 0.6, 0], 10, 0.15, 'a', {}); g.box([-2.95, -0.4 + xs * 0.6, -0.25], [-2.45, 0.1 + xs * 0.6, 0.25], 'c', {});
        if (forced) { g.tx([-2.7, 2.15, 0], 'vibrator', 'g', { size: 10 }); const fr = graph(g, { x: [0, 2], y: [0, 6], w: 4, h: 3, at: [0.9, 0, 0], tx: 0.5, ty: 1, ax: { lab: { x: 'f ÷ f₀', y: 'amplitude' } } }), M = fr.M; const Af = (r) => 1 / Math.sqrt((1 - r * r) ** 2 + (2 * z * r) ** 2); g.cv((r) => M(r, Math.min(6, Af(r))), 0, 2, 200, 'a', { w: 1.6 }); g.pt(M(P.fd, Math.min(6, Af(P.fd))), 'c', 5.5); }
        else { const fr = graph(g, { x: [0, 12], y: [-1.1, 1.1], w: 4.2, h: 2.8, at: [1, 0, 0], tx: 2, ty: 0.5, ax: { lab: { x: 't (s)', y: 'x' } } }), M = fr.M; const X = (u) => { if (z < 1) { const wdm = w0 * Math.sqrt(1 - z * z); return Math.exp(-z * w0 * u) * (Math.cos(wdm * u) + (z / Math.sqrt(1 - z * z)) * Math.sin(wdm * u)); } if (z === 1) return (1 + w0 * u) * Math.exp(-w0 * u); const s = Math.sqrt(z * z - 1), r1 = -w0 * (z - s), r2 = -w0 * (z + s); return (r2 * Math.exp(r1 * u) - r1 * Math.exp(r2 * u)) / (r2 - r1); }; g.cv((u) => M(u, X(u)), 0, 12, 300, 'a', { a: 0.3 }); g.cv((u) => M(u, X(u)), 0, S.mem.tl, Math.max(2, Math.ceil(S.mem.tl * 25)), 'a', { w: 1.8 }); if (z < 1) g.cv((u) => M(u, Math.exp(-z * w0 * u)), 0, 12, 100, 'g', { d: 1, a: 0.4 }); }
        return;
      }
      /* a mass on a spring beside a point going round a circle: the same motion */
      const w = Math.sqrt(P.k / P.m), T = TAU / w, Tv = clamp(T, 1.2, 4), wv = TAU / Tv, ph = wv * t, A = P.A / 10, x = A * Math.cos(ph);
      g.l([-3.3, 1.9, 0], [-2.3, 1.9, 0], 'g', { w: 2 }); spring(g, [-2.8, 1.9, 0], [-2.8, 0.25 + x, 0], 10, 0.15, 'a', {}); g.box([-3.05, -0.25 + x, -0.25], [-2.55, 0.25 + x, 0.25], 'c', {});
      g.l([-3.4, 0, 0], [-2.2, 0, 0], 'g', { d: 1, a: 0.4 });
      const cc = [-1.3, 0, 0]; g.ring(cc, [0, 0, 1], A, 'g', { a: 0.5 }, 60); const q = add(cc, [A * Math.sin(ph), A * Math.cos(ph), 0]); g.pt(q, 'd', 5); g.l(cc, q, 'd', { a: 0.6 }); g.l(q, [-2.5, q[1], 0], 'd', { d: 1, a: 0.5 });
      const fr = graph(g, { x: [0, 2], y: [-1.1, 1.1], w: 3.6, h: 2.6, at: [1.5, 0, 0], tx: 0.5, ty: 0.5, ax: { lab: { x: 't / T', y: P.gr } } }), M = fr.M, f = { x: (u) => Math.cos(TAU * u), v: (u) => -Math.sin(TAU * u), a: (u) => -Math.cos(TAU * u) }[P.gr];
      const uc = (ph / TAU) % 2; g.cv((u) => M(u, f(u)), 0, 2, 160, 'a', { a: 0.3 }); g.cv((u) => M(u, f(u)), 0, uc, Math.max(2, Math.ceil(uc * 80)), 'a', { w: 1.8 }); g.pt(M(uc, f(uc)), 'c', 5);
      S.mem.w = w; S.mem.ph = ph;
    },
    read(S) {
      const P = S.P;
      if (S.o.m === 'damped') {
        if (P.drv === 'forced') return `Driven at ${N(P.fd, 2)} × its natural frequency: amplitude ${N(S.mem.amp, 2)} × the static stretch · biggest near ${I('f')} = ${I('f')}₀: resonance · more damping, a lower and broader peak${P.z < 0.1 ? ' (very little damping here: a tall, sharp peak)' : ''}`;
        return `${P.z === 0 ? 'No damping: it would go on for ever' : P.z < 1 ? `Light damping: it swings with an amplitude that dies away exponentially` : P.z === 1 ? 'Critical damping: back to rest as fast as possible without overshooting (car suspension)' : 'Heavy damping: it creeps back slowly with no swing at all'} · damping takes energy out of the oscillator, usually as heat`;
      }
      const w = S.mem.w, T = TAU / w, A = P.A / 100, ph = S.mem.ph, x = A * Math.cos(ph);
      return `ω = √(${I('k')}/${I('m')}) = ${N(w, 2)} rad/s, ${I('T')} = 2π√(${I('m')}/${I('k')}) = ${N(T, 3)} s, whatever the amplitude · now ${I('x')} = ${N(x * 100, 1)} cm, ${I('a')} = −ω²${I('x')} = ${N(-w * w * x, 2)} m/s² · the acceleration always points back to the centre, in proportion to the displacement: that is what makes it simple harmonic · greatest speed ωA = ${N(w * A, 2)} m/s at the centre`;
    }
  });

  /* ================= where the energy goes ================= */
  const DEV = { fil: ['a filament lamp', 0.05, 'light', 'heat'], led: ['an LED lamp', 0.4, 'light', 'heat'], motor: ['an electric motor', 0.75, 'kinetic', 'heat and sound'], kettle: ['a kettle', 0.9, 'heating the water', 'heating the kettle and air'], car: ['a car engine', 0.25, 'kinetic', 'heat and sound'] };
  const RES = { coal: ['coal', 0.35, 'no', 'reliable; releases a lot of CO₂ and sulfur dioxide'], gas: ['natural gas', 0.5, 'no', 'reliable, quick to start; releases CO₂'], nuc: ['nuclear', 0.33, 'no', 'reliable; no CO₂, but radioactive waste'], wind: ['wind', 0.45, 'yes', 'no fuel, no CO₂; only when the wind blows'], solar: ['solar cells', 0.2, 'yes', 'no fuel; only in daylight'], hydro: ['hydroelectric', 0.85, 'yes', 'reliable, quick to start; floods valleys'], tidal: ['tidal', 0.8, 'yes', 'predictable, twice a day; few good sites'], geo: ['geothermal', 0.15, 'yes', 'constant; only where hot rocks are near the surface'], bio: ['biofuel', 0.3, 'yes', 'reliable; CO₂ out is taken in again by new crops'] };
  FX.def('sankey', {
    p: [['E', 'energy put in', 100, 1000, 10, 500, 'J']],
    ch(sc) { const o = sc.o || {}; return o.res ? [['r', 'Power station', Object.keys(RES).map((k) => [k, RES[k][0]]), 'coal']] : [['d', 'Device', Object.keys(DEV).map((k) => [k, DEV[k][0].replace(/^an? /, '')]), 'fil']]; },
    anim: true,
    view: { yaw: 0.3, pitch: 0.55, r: 3.8 },
    build(g, S) {
      const P = S.P, res = !!S.o.res, eff = res ? RES[P.r][1] : DEV[P.d][1], W = 2.2, wu = W * eff, ww = W - wu, t = S.t;
      /* a band as wide as the energy: in on the left, splitting into useful and wasted */
      const band = (pts, wdt, col, a) => { const ed1 = [], ed2 = []; pts.forEach((p, i) => { const q = pts[Math.min(i + 1, pts.length - 1)], r = pts[Math.max(i - 1, 0)], d = norm(sub(q, r)), nrm = [d[2], 0, -d[0]]; ed1.push(add(p, scl(nrm, wdt / 2))); ed2.push(sub(p, scl(nrm, wdt / 2))); }); g.pl(ed1, col, { w: 1.4 }); g.pl(ed2, col, { w: 1.4 }); for (let i = 1; i < pts.length; i++) g.face([ed1[i - 1], ed1[i], ed2[i], ed2[i - 1]], col, a); };
      const x0 = -3.2, xs = -1, mid = (W - wu) / 2;
      band([[x0, 0, 0], [xs, 0, 0]], W, 'a', 0.16);
      const up = []; for (let i = 0; i <= 20; i++) up.push([xs + (i / 20) * 3.6, 0, -W / 2 + wu / 2]); band(up, wu, 'f', 0.22);
      const dn = []; for (let i = 0; i <= 30; i++) { const a = (i / 30) * (PI / 2), R = 1.6; dn.push([xs + R * Math.sin(a), 0, W / 2 - ww / 2 + R * (1 - Math.cos(a))]); } band(dn, ww, 'e', 0.18);
      g.tx([x0 + 0.2, 0.15, -W / 2 - 0.25], `${N(P.E, 0)} J in`, 'a', { size: 11, al: 'l' }); g.tx([xs + 3.6, 0.15, -W / 2 + wu / 2], `${N(P.E * eff, 0)} J ${res ? 'electrical' : 'useful (' + DEV[P.d][2] + ')'}`, 'f', { size: 11, al: 'l' }); g.tx(add(dn[dn.length - 1], [0.3, 0.15, 0.2]), `${N(P.E * (1 - eff), 0)} J wasted${res ? ' (heat)' : ''}`, 'e', { size: 11, al: 'l' });
      for (let i = 0; i < 18; i++) { const u = ((i / 18 + t * 0.12) % 1); g.pt([x0 + u * (xs - x0), 0.02, -W / 2 + ((i * 7) % 18) / 18 * W], 'a', 2.2); }
    },
    read(S) {
      const P = S.P;
      if (S.o.res) { const [n, e, ren, note] = RES[P.r]; return `${n}: about ${N(e * 100, 0)}% of the energy becomes electricity · renewable: ${ren} · ${note}`; }
      const [n, e, use, waste] = DEV[P.d]; return `Efficiency = useful energy out ÷ total energy in × 100% = ${N(P.E * e, 0)} ÷ ${N(P.E, 0)} × 100% = ${N(e * 100, 0)}% for ${n} · the rest goes to ${waste}, spreading into the surroundings where it is no longer useful · nothing is lost: ${N(P.E * e, 0)} J + ${N(P.E * (1 - e), 0)} J = ${N(P.E, 0)} J`;
    }
  });

  /* ================= uncertainty and the gradient ================= */
  FX.def('meas', {
    p: [['u', 'uncertainty in each reading', 0, 25, 1, 10, '%']],
    ch: [['wl', 'Lines', [['best', 'line of best fit'], ['both', 'best and worst acceptable lines']], 'both']],
    view: { yaw: 0.2, pitch: 0.12, r: 3.6 },
    build(g, S) {
      const P = S.P, X = [1, 2, 3, 4, 5], Y = [2.1, 3.9, 6.2, 7.8, 10.1], u = P.u / 100;
      const fr = graph(g, { x: [0, 6], y: [0, 12], w: 5.4, h: 3.6, tx: 1, ty: 2, ax: { lab: { x: 'load (N)', y: 'extension (cm)' } } }), M = fr.M;
      g.grid(fr, 'xy', null, { a: 0.3 });
      X.forEach((x, i) => { const y = Y[i], e = y * u; g.pt(M(x, y), 'c', 4.5); if (e > 0) { g.l(M(x, y - e), M(x, y + e), 'c', {}); g.l(M(x - 0.08, y - e), M(x + 0.08, y - e), 'c', {}); g.l(M(x - 0.08, y + e), M(x + 0.08, y + e), 'c', {}); } });
      const n = X.length, mx = X.reduce((a, b) => a + b) / n, my = Y.reduce((a, b) => a + b) / n, sxy = X.reduce((s, x, i) => s + (x - mx) * (Y[i] - my), 0), sxx = X.reduce((s, x) => s + (x - mx) ** 2, 0), m = sxy / sxx, c = my - m * mx;
      g.l(M(0, c), M(6, c + 6 * m), 'a', { w: 1.6 });
      /* the worst acceptable lines: from the top of the first bar to the bottom of the last, and the other way */
      const y1h = Y[0] * (1 + u), y1l = Y[0] * (1 - u), y5h = Y[4] * (1 + u), y5l = Y[4] * (1 - u), mS = (y5h - y1l) / 4, mL = (y5l - y1h) / 4;
      if (P.wl === 'both' && u > 0) { g.l(M(0, y1l - mS), M(6, y1l + 5 * mS), 'e', { d: 1 }); g.l(M(0, y1h - mL), M(6, y1h + 5 * mL), 'e', { d: 1 }); }
      S.mem.m = m; S.mem.dm = Math.max(Math.abs(mS - m), Math.abs(m - mL));
    },
    read(S) { const P = S.P, m = S.mem.m, dm = S.mem.dm; return P.u === 0 ? `Gradient of the best-fit line: ${N(m, 3)} cm/N · with perfect readings there is no spread of acceptable lines` : `Best gradient ${N(m, 2)} cm/N · the worst acceptable lines (dashed) give ${N(m - dm, 2)} to ${N(m + dm, 2)}, so the gradient is ${N(m, 2)} ± ${N(dm, 2)} cm/N, a ${N((dm / m) * 100, 0)}% uncertainty · bigger error bars, a wider spread`; }
  });

  /* ================= medical imaging ================= */
  const MU = { soft: [0.2, 'soft tissue'], bone: [0.5, 'bone'], lead: [60, 'lead'] };
  FX.def('med', {
    p: [['x', 'thickness', 0.1, 10, 0.1, 3, 'cm']],
    ch: [['md', 'Imaging with', [['xray', 'X-rays'], ['us', 'ultrasound']], 'xray'], ['mat', 'X-rays through', [['soft', 'soft tissue'], ['bone', 'bone'], ['lead', 'lead']], 'bone']],
    vis(S) { return S.P.md === 'xray' ? ['x'] : []; },
    anim: true,
    view: { yaw: 0.35, pitch: 0.2, r: 4 },
    build(g, S) {
      const P = S.P, t = S.t;
      if (P.md === 'xray') {
        const mu = MU[P.mat][0], f = Math.exp(-mu * P.x), wx = 0.25 + 0.15 * P.x;
        g.box([-wx / 2 - 1, -1.2, -0.8], [wx / 2 - 1, 1.2, 0.8], 'g', { a: 0.7 }); g.tx([-1, 1.45, 0], MU[P.mat][1], 'g', { size: 11 });
        const rng = FX.rng(4); for (let i = 0; i < 40; i++) { const y = -1 + 2 * rng(), z = -0.6 + 1.2 * rng(), pass = rng() < f, ph = (t * 0.8 + rng()) % 1; const x = -3.4 + ph * 4.6; if (!pass && x > -1 - wx / 2) continue; g.pt([x, y, z], 'd', 2.4); }
        const fr = graph(g, { x: [0, 10], y: [0, 1.05], w: 2.6, h: 2.2, at: [2, 0, 0], tx: 2, ty: 0.5, ax: { lab: { x: 'x (cm)', y: 'I / I₀' } } }), M = fr.M; g.cv((u) => M(u, Math.exp(-mu * u)), 0, 10, 100, 'a', { w: 1.6 }); g.pt(M(P.x, f), 'c', 5);
        S.mem.f = f; return;
      }
      /* an ultrasound pulse: part reflects at each boundary, and the echo time gives the depth */
      const L = [['gel', 0, '#888888'], ['fat', 0.6, '#ffd84a'], ['muscle', 1.8, '#ff8f85'], ['bone', 3.2, '#e9ecf3']], c = 1540, depth = [0, 0.006, 0.018, 0.032];
      L.forEach(([n, x, col], k) => { const x0 = -2.4 + x, x1 = k < 3 ? -2.4 + L[k + 1][1] : 1.4; g.face([[x0, -1, 0.6], [x1, -1, 0.6], [x1, 1, 0.6], [x0, 1, 0.6]], col, 0.12); g.l([x0, -1, 0.6], [x0, 1, 0.6], col, { a: 0.7 }); g.tx([(x0 + x1) / 2, 1.25, 0.6], n, col, { size: 10 }); });
      g.box([-3.1, -0.3, 0.3], [-2.4, 0.3, 0.9], 'g', {}); g.tx([-2.75, -0.55, 0.6], 'probe', 'g', { size: 10 });
      const tl = (t * 0.5) % 1.8, xp = -2.4 + tl * 2.2; if (tl < 1.7) g.l([xp, -0.5, 0.6], [xp, 0.5, 0.6], 'c', { w: 2 });
      [1, 2, 3].forEach((k) => { const xb = -2.4 + L[k][1], back = tl * 2.2 - L[k][1]; if (back > 0 && back < L[k][1] + 0.1) g.l([xb - back, -0.3, 0.6], [xb - back, 0.3, 0.6], 'b', { a: 0.8 }); });
      const fr = graph(g, { x: [0, 45], y: [0, 1.1], w: 4, h: 1.4, at: [0.4, -2.1, 0], tx: 10, ty: 0.5, ax: { lab: { x: 'echo time (μs)', y: '' }, noy: 1 } }), M = fr.M;
      [[1, 0.5], [2, 0.3], [3, 0.95]].forEach(([k, h]) => { const tt = (2 * depth[k] / c) * 1e6; g.l(M(tt, 0), M(tt, h), 'b', { w: 2 }); });
    },
    read(S) {
      const P = S.P;
      if (P.md === 'xray') { const mu = MU[P.mat][0]; return `${I('I')} = ${I('I')}₀e<sup>−μx</sup>: through ${N(P.x, 1)} cm of ${MU[P.mat][1]} (μ = ${N(mu, 1)} cm⁻¹), ${N(S.mem.f * 100, P.mat === 'lead' ? 3 : 1)}% gets through · half-value thickness ln 2/μ = ${N(Math.LN2 / mu, 3)} cm · bone absorbs more than soft tissue, which is why it shows white on an X-ray`; }
      return 'At each boundary some ultrasound reflects: the fraction is ((Z₂ − Z₁)/(Z₂ + Z₁))², where Z = ρc is the acoustic impedance · depth = c × echo time ÷ 2 with c ≈ 1540 m/s in tissue · gel keeps air out: an air gap would reflect almost all of it';
    }
  });
})();
