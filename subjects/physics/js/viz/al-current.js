/* Twistor visual lecture — Cambridge 9702 9.1–9.2: current as flow of charge carriers, Q = It, I = Anvq, potential difference, power. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  /* carriers in a pipe: random jiggle about drifting base positions; base drifts at v px/s, wrapping inside [x0, x1] */
  const CAR = (() => { const R = rng(9), out = []; for (let i = 0; i < 90; i++) out.push({ u: R(), y: R(), p: R() * 6.28, q: R() * 6.28, w: 6 + R() * 6 }); return out; })();
  const carriers = (r, t, o) => { const c = C(), L = o.x1 - o.x0; CAR.slice(0, o.n || 60).forEach((k, i) => { const base = o.x0 + ((((k.u * L + o.v * t) % L) + L) % L), j = o.jig == null ? 10 : o.jig, x = base + j * Math.sin(k.w * t + k.p), hy = typeof o.h === 'function' ? o.h(base) : o.h, y = o.y + (k.y - 0.5) * (hy - 12) + j * 0.6 * Math.sin(k.w * 1.3 * t + k.q); r.dot(x, y, { r: o.r || 3.5, c: i === 0 && o.mark ? c.red : o.c || c.blueA, a: o.a }); }); };

  const hook = {
    say: ['Close a switch and a lamp across the room lights at once. Yet the electrons in the wire drift along at well under a millimetre per second, while jiggling randomly at enormous speeds.', ['How can both be true? The current is a flow of charge carriers, all pushed at the same moment by the electric field all around the circuit. This lecture is about how to describe that flow: current, potential difference and power.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Electric current · 9702 9.1–9.2', 'Slow drift, instant light');
      r.rr(80, 220, 800, 120, 60, { fill: c.orange, fa: 0.12, c: c.orange, w: 2 });
      carriers(r, t, { x0: 100, x1: 860, y: 280, h: 110, v: -12, n: 70, mark: true, jig: 14 });
      r.arrow(380, 380, 580, 380, { c: c.yellow, w: 2.5, head: 10 }); r.txt('conventional current', 480, 400, { size: 14, sans: true, align: 'center', c: c.yellow });
      r.arrow(580, 190, 480, 190, { c: c.blueA, w: 2, head: 9 }); r.txt('electrons drift (slowly)', 530, 172, { size: 14, sans: true, align: 'center', c: c.blueA });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('the field acts on every carrier at once', 480, 440, { size: 16, sans: true, align: 'center', c: c.green, a: a1 });
    }
  };

  /* current = rate of flow of charge; charge comes in whole numbers of e */
  const charge = {
    say: ['Electric current is the rate of flow of charge: I equals Q over t. One ampere is one coulomb passing a point every second.', 'Charge is quantised: every charge is a whole-number multiple of the elementary charge, e, one point six times ten to the minus nineteen coulombs. So one coulomb is six point two five times ten to the eighteen electrons.', ['In a metal the charge carriers are free electrons; in an electrolyte, positive and negative ions; in a semiconductor, electrons and holes. Conventional current is the direction positive charge would flow.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, gx = 480, cnt = Math.floor(Math.max(0, t) * ((50 * 60) / 760));   /* 50 carriers over 760 px at 60 px/s cross the line at this rate */
      V.head(r, S, 'Current is the flow of charge', 'I = Q / t');
      r.rr(80, 240, 800, 100, 50, { fill: c.orange, fa: 0.1, c: c.orange, w: 2 }); carriers(r, t, { x0: 100, x1: 860, y: 290, h: 90, v: 60, n: 50, c: c.yellow, jig: 3 });
      r.line(gx, 232, gx, 348, { c: c.green, w: 3 }); r.txt('count the charge passing here', gx, 216, { size: 13, sans: true, align: 'center', c: c.green });
      V.eq(r, S, 0, 'I = \\frac{Q}{t}', 230, 160, { size: 28 });
      V.readout(r, 600, 130, [['charges passed', `${cnt}`, ''], ['time', `${t.toFixed(1)}`, 's']], { w: 220 });
      V.eq(r, S, 1, 'Q = Ne, \\quad e = 1.60\\times10^{-19}\\ \\text{C}', 330, 400, { size: 22, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('metal: electrons  ·  electrolyte: ions  ·  semiconductor: electrons and holes', 480, 455, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* deriving I = nAvq: every carrier in a slab of length vt crosses the end face in time t */
  const nav = {
    say: ['How is current related to what the charges are doing? Take a wire of cross-sectional area A, with n charge carriers per cubic metre, each of charge q, drifting at average speed v.', 'In a time t, every carrier within a distance v t of the end face passes through it. That slab has volume A v t, so it contains n A v t carriers, carrying charge n A v t q.', ['Divide by the time: I equals n A v q. For copper, n is about ten to the twenty-nine per cubic metre, so the drift speed for an ampere through a square millimetre is only a fraction of a millimetre per second.', 1]],
    draw(r, S) {
      const c = C(), t = S.b >= 1 ? (S.since(1) % 4) : 0, x0 = 120, x1 = 700, y = 280, h = 120, v = 40, L = v * 4, xe = 600, sl = xe - L;
      V.head(r, S, 'Deriving I = nAvq', 'Counting carriers in a slab');
      r.rr(x0, y - h / 2, x1 - x0, h, 20, { fill: c.orange, fa: 0.08, c: c.orange, w: 2 }); r.ctx.save(); r.ctx.beginPath(); r.ctx.ellipse(xe, y, 18, h / 2, 0, 0, Math.PI * 2); r.ctx.strokeStyle = c.green; r.ctx.lineWidth = 2.5; r.ctx.stroke(); r.ctx.restore(); r.txt('A', xe + 26, y - h / 2 - 6, { size: 16, c: c.green });
      const a1 = S.at(1, 0.6); if (a1 > 0) { const xs = sl + v * t; r.rect(xs, y - h / 2 + 2, Math.max(0, Math.min(L, xe - xs)), h - 4, { fill: c.yellow, fa: 0.18, stroke: false, a: a1 }); r.arrow(sl, y + h / 2 + 22, xe, y + h / 2 + 22, { c: c.yellow, w: 1.5, head: 7, both: true, a: a1 }); r.txt('v t', (sl + xe) / 2, y + h / 2 + 40, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 }); }
      carriers(r, S.b >= 1 ? S.since(1) : 0, { x0: x0 + 10, x1: x1 - 10, y, h, v, n: 70, c: c.ink, jig: 0, r: 3 });
      V.readout(r, 730, 150, [['n', 'carriers / m³'], ['q', 'charge each'], ['v', 'drift speed']].map(([a, b]) => [a, b, '']), { w: 210 });
      V.eq(r, S, 1, 'Q = n(Avt)q', 820, 330, { size: 22 });
      V.eq(r, S, 2, 'I = \\frac{Q}{t} = nAvq', 820, 395, { size: 26, c: WL.C.yellow });
    }
  };

  /* same current through a thin section: the carriers must drift faster */
  const narrow = {
    say: ['Charge cannot pile up anywhere, so in a series circuit the current is the same everywhere. Where the wire narrows to a quarter of the area, the carriers must drift four times as fast.', ['In a semiconductor the number density n is about a million times smaller than in a metal, so for the same current through the same area the drift speed is a million times greater.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, wide = 120, thin = 60, hf = (x) => (x < 360 || x > 600 ? wide : thin);
      V.head(r, S, 'Same current, different drift speeds', 'I = nAvq with I fixed');
      r.poly([[80, 280 - wide / 2], [360, 280 - wide / 2], [380, 280 - thin / 2], [580, 280 - thin / 2], [600, 280 - wide / 2], [880, 280 - wide / 2]], { c: c.orange, w: 2 }); r.poly([[80, 280 + wide / 2], [360, 280 + wide / 2], [380, 280 + thin / 2], [580, 280 + thin / 2], [600, 280 + wide / 2], [880, 280 + wide / 2]], { c: c.orange, w: 2 });
      const vw = 30, vn = vw * 4, CARS = 24; for (let lane = 0; lane < 4; lane++) for (let i = 0; i < CARS; i++) { const s0 = (i / CARS) * 1 + lane * 0.011, T0 = (360 - 80) / vw, T1 = (600 - 360) / vn, T2 = (880 - 600) / vw, P = T0 + T1 + T2, tt = (((t + s0 * P) % P) + P) % P; let x; if (tt < T0) x = 80 + vw * tt; else if (tt < T0 + T1) x = 360 + vn * (tt - T0); else x = 600 + vw * (tt - T0 - T1); const hh = hf(x), y = 280 + ((lane + 0.5) / 4 - 0.5) * (hh - 16); r.dot(x, y, { r: 3, c: c.blueA }); }
      r.txt('A, v', 220, 200, { size: 16, sans: true, align: 'center', c: c.ink }); r.txt('A/4, 4v', 480, 230, { size: 16, sans: true, align: 'center', c: c.yellow }); r.txt('A, v', 740, 200, { size: 16, sans: true, align: 'center', c: c.ink });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('semiconductor: n ≈ 10⁻⁶ × metal  →  v ≈ 10⁶ × faster for the same I and A', 480, 420, { size: 15, sans: true, align: 'center', c: c.greyB, a: a1 });
    }
  };

  /* potential difference: energy transferred per unit charge */
  const pd = {
    say: ['Each coulomb of charge passing through a component transfers some energy to it. The potential difference across the component is the energy transferred per unit charge: V equals W over Q. One volt is one joule per coulomb.', 'Here, every coulomb leaving the twelve volt battery carries twelve joules. Passing through the lamp, each coulomb transfers twelve joules to it, as light and thermal energy, and returns with none to spare.', ['Careful with the words: the potential difference is a property of two points, measured across a component, with a voltmeter connected in parallel.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, L = 1760, pos = (s) => { s = ((s % L) + L) % L; if (s < 600) return [180 + s, 150]; if (s < 880) return [780, 150 + (s - 600)]; if (s < 1480) return [780 - (s - 880), 430]; return [180, 430 - (s - 1480)]; };
      V.head(r, S, 'Potential difference', 'Energy per unit charge');
      r.rr(180, 150, 600, 280, 4, { c: c.greyB, w: 2 }); V.comp(r, 'battery', 180, 350, 180, 230, { label: '12 V', lx: -46 }); V.comp(r, 'lamp', 780, 230, 780, 350, { lit: 0.8 });
      for (let i = 0; i < 12; i++) { const s = i * (L / 12) + t * 60, [x, y] = pos(s), u = ((s % L) + L) % L, E = u >= 1560 && u < 1680 ? (12 * (u - 1560)) / 120 : u >= 1680 || u < 680 ? 12 : u < 800 ? 12 * (1 - (u - 680) / 120) : 0;   /* gains 12 J/C in the battery, gives it all up in the lamp */ r.circle(x, y, 9, { fill: c.yellow, fa: 0.25 + 0.05 * E, c: c.yellow, w: 1.5 }); if (E > 0.1) r.rect(x - 4, y - 14 - E * 2.2, 8, E * 2.2, { fill: c.green, fa: 0.9, stroke: false }); }
      V.eq(r, S, 0, 'V = \\frac{W}{Q}', 480, 240, { size: 30 });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('green bar: energy carried by each coulomb', 480, 318, { size: 14, sans: true, align: 'center', c: c.green, a: a1 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('p.d. is measured across a component (voltmeter in parallel)', 480, 356, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* power: P = VI, and with V = IR, P = I²R = V²/R */
  const power = {
    say: ['Power is energy per second. Each coulomb transfers V joules, and I coulombs pass every second, so the power is V times I: joules per coulomb times coulombs per second.', 'Combine with V equals I R and you get two more forms: P equals I squared R, and P equals V squared over R. Use whichever matches the quantities you know.', ['Notice the squares: for a fixed resistor, doubling the current quadruples the power. That is why transmission lines carry small currents at high voltage.', 1]],
    draw(r, S) {
      const c = C(), R = 10, G = V.graph(r, { x: 560, y: 430, w: 320, h: 220, xr: [0, 3], yr: [0, 90], xt: 1, yt: 20, xl: 'I / A', yl: 'P / W', grid: true }), a2 = S.at(2, 0.6);
      V.head(r, S, 'Electrical power', 'P = VI = I²R = V²/R');
      V.eq(r, S, 0, 'P = \\frac{W}{t} = \\frac{W}{Q}\\cdot\\frac{Q}{t} = VI', 270, 170, { size: 22 });
      V.eq(r, S, 1, 'P = I^{2}R', 200, 270, { size: 26, c: WL.C.yellow }); V.eq(r, S, 1, 'P = \\frac{V^{2}}{R}', 360, 270, { size: 26, c: WL.C.yellow, dl: 1.5 });
      G.draw(S.at(0, 0.8, 1)); if (a2 > 0) { const I = 3 * ((S.since(2) * 0.3) % 1); G.curve((x) => x * x * R, 0, 3, { c: c.orange, w: 3, a: a2 }); G.dot(I, I * I * R, { r: 6, c: c.yellow, a: a2 }); r.txt(`R = 10 Ω:  I = ${I.toFixed(1)} A,  P = ${(I * I * R).toFixed(0)} W`, 770, 178, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 }); }
      const a3 = S.at(2, 0.6, 2); if (a3 > 0) r.txt('double I → four times P', 270, 370, { size: 16, sans: true, align: 'center', c: c.orange, a: a3 });
    }
  };

  const exam = {
    say: ['An exam-style question. A copper wire of cross-sectional area one point zero square millimetres carries a current of three point zero amperes. Copper has eight point five times ten to the twenty-eight free electrons per cubic metre.', ['Calculate the average drift speed of the electrons. Pause and try.', 6], 'Rearrange I equals n A v q: v equals I over n A q. Remember the area in square metres: one point zero times ten to the minus six.', ['v equals three over eight point five times ten to the twenty-eight, times ten to the minus six, times one point six times ten to the minus nineteen: two point two times ten to the minus four metres per second, about a fifth of a millimetre per second.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Drift speed in copper');
      r.txt('A = 1.0 mm²,  I = 3.0 A,  n = 8.5 × 10²⁸ m⁻³', 480, 170, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(450, 230, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 476, 231, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'v = \\frac{I}{nAq}, \\qquad A = 1.0\\times10^{-6}\\ \\text{m}^{2}', 480, 260, { size: 22 });
      V.eq(r, S, 3, 'v = \\frac{3.0}{(8.5\\times10^{28})(1.0\\times10^{-6})(1.60\\times10^{-19})} = 2.2\\times10^{-4}\\ \\text{m s}^{-1}', 480, 350, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Current is the rate of flow of charge, I equals Q over t, and charge comes in whole numbers of e. For carriers of density n and charge q drifting at v through area A, I equals n A v q.', 'Potential difference is energy transferred per unit charge: V equals W over Q.', ['Power is V I, which is also I squared R and V squared over R.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Current, p.d. and power');
      V.eq(r, S, 1, 'I = \\frac{Q}{t} \\qquad Q = Ne \\qquad I = nAvq', 480, 180, { size: 26 });
      V.eq(r, S, 2, 'V = \\frac{W}{Q}', 480, 270, { size: 28 });
      V.eq(r, S, 3, 'P = VI = I^{2}R = \\frac{V^{2}}{R}', 480, 370, { size: 28, box: [420, 84] });
    }
  };

  WL.vizDef('al-current', {
    hook: [hook], demo: false,
    plan: ['Current as a flow of charge carriers', 'Deriving I = nAvq', 'Potential difference', 'Power'],
    chapters: [['Charge and current', [charge, nav, narrow]], ['Potential difference and power', [pd, power]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
