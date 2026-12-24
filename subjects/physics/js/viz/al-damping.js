/* Twistor visual lecture — Cambridge 9702 17.3: damping (light, critical, heavy), forced oscillations and resonance. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2, W0 = TAU;   /* natural angular frequency: 1 Hz */

  /* displacement after release from x = 1 at rest, for damping ratio z (z < 1 light, = 1 critical, > 1 heavy) */
  const free = (z) => (t) => {
    if (Math.abs(z - 1) < 1e-6) return (1 + W0 * t) * Math.exp(-W0 * t);
    if (z < 1) { const wd = W0 * Math.sqrt(1 - z * z); return Math.exp(-z * W0 * t) * (Math.cos(wd * t) + ((z * W0) / wd) * Math.sin(wd * t)); }
    const s = W0 * Math.sqrt(z * z - 1), r1 = -z * W0 + s, r2 = -z * W0 - s, A = -r2 / (r1 - r2), B = r1 / (r1 - r2); return A * Math.exp(r1 * t) + B * Math.exp(r2 * t);
  };
  /* steady-state amplitude of a driven oscillator, relative to its static response: 1 / √((1 − u²)² + (2zu)²), u = f / f0 */
  const amp = (z) => (u) => 1 / Math.sqrt((1 - u * u) ** 2 + (2 * z * u) ** 2);

  const hook = {
    say: ['Push a child on a swing in time with its swinging, and small pushes build a huge swing. Push at the wrong moments and nothing much happens.', ['When an oscillating system is driven at its own natural frequency, energy builds up cycle after cycle: resonance. Bridges, buildings and car suspensions are designed around it, and around its opposite: damping, which drains the energy away. This lecture is about both.', 1]],
    draw(r, S) {
      const c = C(), t = S.w % 12, z = 0.06, wd = W0, A = (1 - Math.exp(-z * W0 * t)) / (2 * z) * 0.12, th = Math.min(0.9, A) * Math.sin(wd * t), px = 400 + 230 * Math.sin(th), py = 130 + 230 * Math.cos(th);
      V.head(r, S, 'Damping and resonance · 9702 17.3', 'Pushes in time');
      r.line(320, 130, 480, 130, { c: c.greyB, w: 4 }); r.line(400, 130, px, py, { c: c.greyB, w: 1.5 }); r.rr(px - 22, py - 6, 44, 12, 4, { fill: c.orange, fa: 0.8, stroke: false });
      if (Math.cos(wd * t) > 0.93 && Math.sin(wd * t) < 0) r.arrow(px - 70, py, px - 28, py, { c: c.yellow, w: 3, head: 10 });
      V.readout(r, 650, 160, [['push frequency', '= natural', '', c.yellow], ['amplitude', `${(Math.min(0.9, A) * 57.3).toFixed(0)}°`, '']], { w: 250 });
    }
  };

  /* free oscillations and the three degrees of damping */
  const damping = {
    say: ['Left alone, a real oscillator loses energy to friction and air resistance, so its amplitude dies away: damping. With light damping it keeps oscillating at nearly its natural frequency, the amplitude shrinking exponentially.', 'With heavy damping, it does not oscillate at all: it creeps back slowly to equilibrium. In between is critical damping: the system returns to equilibrium in the shortest possible time, without overshooting.', ['A car’s suspension is designed to be close to critically damped: after a bump, the body settles quickly, without bouncing up and down.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 120, y: 330, w: 600, h: 180, xr: [0, 4], yr: [-1.1, 1.1], xt: 1, xl: 't / T₀', yl: 'x', grid: true }), t = (S.w * 0.7) % 4.5, a1 = S.at(1, 0.6);
      V.head(r, S, 'Damping', 'Light, critical, heavy');
      G.draw(1); G.curve(free(0.1), 0, 4, { c: c.yellow, w: 2.5, n: 400, upto: t }); G.curve((u) => Math.exp(-0.1 * W0 * u), 0, 4, { c: c.yellow, w: 1, dash: [4, 4], a: 0.5 }); G.curve((u) => -Math.exp(-0.1 * W0 * u), 0, 4, { c: c.yellow, w: 1, dash: [4, 4], a: 0.5 }); r.txt('light', 800, 300, { size: 15, sans: true, c: c.yellow });
      if (a1 > 0) { G.curve(free(1), 0, 4, { c: c.green, w: 3, a: a1, upto: t }); G.curve(free(3), 0, 4, { c: c.red, w: 2.5, a: a1, upto: t }); r.txt('critical', 800, 326, { size: 15, sans: true, c: c.green, a: a1 }); r.txt('heavy', 800, 352, { size: 15, sans: true, c: c.red, a: a1 }); }
      const masses = [[0.1, c.yellow], [1, c.green], [3, c.red]]; masses.forEach(([z, col], i) => { const a = i === 0 ? 1 : a1; if (a <= 0) return; const x = free(z)(Math.min(t, 4)), X = 330 + i * 170; r.line(X - 60, 410, X + 60, 410, { c: c.greyD, w: 1 }); r.line(X, 402, X, 418, { c: c.greyB, w: 1, a }); r.rr(X + 50 * x - 14, 390, 28, 18, 4, { fill: col, fa: 0.8, stroke: false, a }); });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('car suspension: close to critical — settles fast, no bouncing', 480, 450, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* forced oscillations: sweep the driving frequency through the natural frequency */
  const resonance = {
    say: ['Now drive the oscillator with a periodic force of frequency f. After a while it oscillates at the driving frequency, not its own, with an amplitude that depends on how close f is to the natural frequency f zero.', 'Sweep the driver slowly upwards. At low frequency the amplitude is small; as f approaches f zero it rises steeply to a maximum; beyond, it falls away again. Maximum amplitude when the driving frequency equals the natural frequency: resonance.', ['At resonance, the driving force is in step with the velocity, so the driver does positive work on the system every cycle, feeding in energy until the losses to damping balance it.', 1]],
    draw(r, S) {
      const c = C(), z = 0.08, u = S.b >= 1 ? 0.2 + 1.8 * ((S.since(1) * 0.08) % 1) : 0.6, A = amp(z)(u), G = V.graph(r, { x: 140, y: 430, w: 440, h: 260, xr: [0, 2], yr: [0, 7], xt: 0.5, xl: 'f / f₀', yl: 'amplitude', grid: true, ytl: false }), a1 = S.at(1, 0.6);
      V.head(r, S, 'Forced oscillations', 'Resonance at f = f₀');
      G.draw(1); if (a1 > 0) G.curve(amp(z), 0.01, 2, { c: c.yellow, w: 3, a: a1, n: 400, upto: u }); G.dot(u, Math.min(A, 7), { r: 6, c: c.yellow });
      r.line(G.X(1), G.Y(0), G.X(1), G.Y(7), { c: c.greyB, w: 1, dash: [4, 5] }); r.txt('f₀', G.X(1), G.Y(0) + 34, { size: 14, sans: true, align: 'center', c: c.greyB });
      const X = 760, ph = Math.atan2(2 * z * u, 1 - u * u), wt = TAU * 0.8 * u * S.w, x = ((40 * Math.min(A, 7)) / 7) * 2 * Math.sin(wt - ph), d = 18 * Math.sin(wt);   /* the mass lags the driver by φ: 0 below resonance, 90° at it, nearly 180° above */
      r.line(X - 30, 120, X + 30, 120, { c: c.greyB, w: 3 }); r.rr(X - 30, 120 + d - 8, 60, 8, 3, { fill: c.green, fa: 0.8, stroke: false }); r.txt('driver', X + 50, 120, { size: 12, sans: true, c: c.green });
      r.spring(X, 120 + d, X, 230 + x, { coils: 9, amp: 12, c: c.blueA }); r.rr(X - 26, 230 + x, 52, 40, 6, { fill: c.red, fa: 0.6, c: c.red, w: 2 });
      V.readout(r, 640, 380, [['f / f₀', u.toFixed(2), ''], ['amplitude', `× ${A.toFixed(1)}`, '', c.yellow]], { w: 220 });
    }
  };

  /* the effect of damping on the resonance curve */
  const curves = {
    say: ['How does damping change resonance? With more damping, less energy builds up: the peak is lower. The curve is also broader: the system responds over a wider range of frequencies.', 'And the peak moves slightly below the natural frequency as the damping increases. With very light damping, the peak is tall, narrow and almost exactly at f zero.', ['That is the designer’s choice. A radio tuner wants a tall, sharp peak to pick out one station. A building in an earthquake wants heavy damping, so no frequency can shake it to destruction.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 140, y: 430, w: 500, h: 270, xr: [0, 2], yr: [0, 7], xt: 0.5, xl: 'f / f₀', yl: 'amplitude', grid: true, ytl: false });
      V.head(r, S, 'Damping and resonance', 'Lower, broader, shifted');
      G.draw(1); [[0.08, c.yellow, 'light', 0], [0.2, c.orange, 'medium', 1], [0.5, c.red, 'heavy', 1]].forEach(([z, col, n, k], i) => { const a = k === 0 ? 1 : S.at(0, 0.6, i * 1.5); if (a <= 0) return; G.curve(amp(z), 0.01, 2, { c: col, w: 3, a, n: 400 }); const up = Math.sqrt(Math.max(0.01, 1 - 2 * z * z)); G.dot(up, amp(z)(up), { r: 5, c: col, a }); r.txt(n, 720, 200 + i * 30, { size: 15, sans: true, c: col, a }); });
      r.line(G.X(1), G.Y(0), G.X(1), G.Y(7), { c: c.greyB, w: 1, dash: [4, 5] });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('peaks move slightly below f₀', 790, 330, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('radio tuner: sharp peak wanted', 790, 380, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 }); r.txt('building in an earthquake: heavy damping', 790, 406, { size: 14, sans: true, align: 'center', c: c.red, a: a2 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A mass of point two five kilograms hangs from a spring of spring constant forty newtons per metre. The top of the spring is moved up and down with a frequency that is slowly increased from point five hertz to four hertz.', ['At what frequency is the amplitude greatest, and how would the amplitude–frequency graph change if the mass moved in oil? Pause and try.', 6], 'For a mass on a spring, the restoring force minus k x gives an acceleration minus k over m times x: SHM with omega squared equal to k over m. Omega is the square root of a hundred and sixty, twelve point six radians per second, so f zero is two point zero hertz. Resonance is at about two hertz.', ['In oil the damping is heavier: the peak is lower and broader, and slightly below two hertz.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Finding the resonant frequency');
      r.txt('m = 0.25 kg,  k = 40 N m⁻¹;  driver frequency 0.5 → 4.0 Hz', 480, 160, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'a = -\\frac{k}{m}x \\Rightarrow \\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{160} = 12.6\\ \\text{rad s}^{-1}', 480, 270, { size: 20 });
      V.eq(r, S, 2, 'f_{0} = \\frac{\\omega}{2\\pi} = 2.0\\ \\text{Hz}', 480, 335, { size: 22, dl: 3 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('in oil: heavier damping → lower, broader peak, slightly below 2.0 Hz', 480, 405, { size: 16, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Damping removes energy, so free oscillations die away: light damping oscillates with decaying amplitude; heavy damping creeps back without oscillating; critical damping returns fastest without overshooting.', 'A driven oscillator responds most strongly when the driving frequency equals its natural frequency: resonance.', ['More damping makes the resonance peak lower, broader, and slightly lower in frequency.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), a3 = S.at(3, 0.6);
      V.head(r, S, 'Summary', 'Damping and resonance');
      if (a1 > 0) r.txt('light: decaying oscillation  ·  critical: fastest, no overshoot  ·  heavy: slow creep', 480, 190, { size: 16, sans: true, align: 'center', c: c.ink, a: a1 });
      if (a2 > 0) r.txt('resonance: maximum amplitude when f_driver = f₀', 480, 270, { size: 19, sans: true, align: 'center', c: c.yellow, a: a2 });
      if (a3 > 0) r.txt('more damping → lower, broader peak, shifted slightly below f₀', 480, 350, { size: 16, sans: true, align: 'center', c: c.orange, a: a3 });
    }
  };

  WL.vizDef('al-damping', {
    hook: [hook], demo: false,
    plan: ['Light, critical and heavy damping', 'Forced oscillations and resonance', 'How damping changes resonance'],
    chapters: [['Damping', [damping]], ['Resonance', [resonance, curves]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
