/* Twistor visual lecture — Cambridge 9702 8.3–8.4: interference, coherence, path difference, Young's double slit (λ = ax/D) and the diffraction grating (d sinθ = nλ). See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2, DEG = Math.PI / 180;

  /* two point sources in a ripple tank: each source's complex field precomputed once; per frame, add them with a phase offset δ */
  const pond = (() => {
    const S = 5, NX = 160, NY = 66, X0 = 80, Y0 = 128, LAM = 8, SX = 4, SEP = 24; let F = null, cv = null, img = null;
    const build = () => { const k = TAU / LAM, n = NX * NY, f = { r1: new Float32Array(n), i1: new Float32Array(n), r2: new Float32Array(n), i2: new Float32Array(n) }, ys = [NY / 2 - SEP / 2, NY / 2 + SEP / 2]; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const id = j * NX + i; ys.forEach((y, q) => { const d = Math.hypot(i - SX, j - y) + 0.6, a = 1 / Math.sqrt(d); f[q ? 'r2' : 'r1'][id] = a * Math.cos(k * d); f[q ? 'i2' : 'i1'][id] = a * Math.sin(k * d); }); } return f; };
    const draw = (r, t, dl = 0, a = 1) => {
      if (typeof document === 'undefined') return; F = F || build(); if (!cv) { cv = document.createElement('canvas'); cv.width = NX; cv.height = NY; img = cv.getContext('2d').createImageData(NX, NY); }
      const w = TAU / 1.2, cw = Math.cos(w * t), sw = Math.sin(w * t), cd = Math.cos(dl), sd = Math.sin(dl), d = img.data;
      for (let id = 0; id < NX * NY; id++) { const re = F.r1[id] + F.r2[id] * cd - F.i2[id] * sd, im = F.i1[id] + F.r2[id] * sd + F.i2[id] * cd, u = 1.6 * (re * cw + im * sw), v = clamp(Math.sign(u) * Math.sqrt(Math.abs(u)), -1, 1), p = id * 4; d[p] = 20 + 50 * (v + 1); d[p + 1] = 40 + 70 * (v + 1); d[p + 2] = 70 + 90 * (v + 1); d[p + 3] = 255; }
      cv.getContext('2d').putImageData(img, 0, 0); const cx = r.ctx; cx.save(); cx.globalAlpha = a; cx.imageSmoothingEnabled = true; cx.drawImage(cv, X0, Y0, NX * S, NY * S); cx.restore();
      return { s1: [X0 + SX * S, Y0 + (NY / 2 - SEP / 2) * S], s2: [X0 + SX * S, Y0 + (NY / 2 + SEP / 2) * S] };
    };
    return { draw };
  })();
  const tag = (r, s, x, y, col, a = 1, al = 'center') => { const w = 10 + s.length * 7.2, x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x; r.rr(x0, y - 12, w, 24, 6, { fill: '#0d1118', fa: 0.9, c: col, w: 1, a }); r.txt(s, x0 + w / 2, y, { size: 14, sans: true, align: 'center', c: col, a }); };

  const hook = {
    say: ['Two dippers tap the water of a ripple tank in step. Where their waves overlap, a pattern appears: lines of calm water fanning out between bands of strong ripples.', ['Along the calm lines, a crest from one source always arrives with a trough from the other: they cancel. This is interference, and with light it lets us measure wavelengths far smaller than anything we can see.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Interference · 9702 8.3–8.4', 'Two sources, one pattern');
      const s = pond.draw(r, S.w); if (s) { r.dot(...s.s1, { r: 5, c: c.yellow }); r.dot(...s.s2, { r: 5, c: c.yellow }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) tag(r, 'calm lines: crest meets trough', 700, 150, c.yellow, a1);
    }
  };

  /* path difference: constructive at nλ, destructive at (n + ½)λ, for sources in phase */
  const path = {
    say: ['Why calm here and rough there? Pick any point P. The waves from the two sources travel different distances to reach it: the path difference.', 'If the path difference is a whole number of wavelengths, the waves arrive in phase: crest on crest, constructive interference, maximum amplitude. If it is a whole number plus a half, they arrive in antiphase and cancel: destructive interference.', ['This assumes the two sources are in phase. If one source were half a cycle behind the other, the conditions would swap.', 1]],
    draw(r, S) {
      const c = C(), L = 40, s1 = [150, 230], s2 = [150, 350], yP = 290 + 150 * Math.sin(S.w * 0.25), P = [560, yP], r1 = Math.hypot(P[0] - s1[0], P[1] - s1[1]), r2 = Math.hypot(P[0] - s2[0], P[1] - s2[1]), dn = (r2 - r1) / L, amp = Math.abs(Math.cos(Math.PI * dn));
      V.head(r, S, 'Path difference', 'In phase or out of phase at P?');
      r.dot(...s1, { r: 7, c: c.yellow }); r.dot(...s2, { r: 7, c: c.yellow }); r.txt('S₁', s1[0] - 26, s1[1], { size: 15, c: c.yellow }); r.txt('S₂', s2[0] - 26, s2[1], { size: 15, c: c.yellow });
      r.line(...s1, ...P, { c: c.blue, w: 2 }); r.line(...s2, ...P, { c: c.orange, w: 2 }); r.line(560, 130, 560, 450, { c: c.greyD, w: 1, dash: [4, 6] }); r.circle(P[0], P[1], 8, { c: c.ink, w: 2, fill: c.ink, fa: 0.3 }); r.txt('P', P[0] - 22, P[1] - 10, { size: 15, c: c.ink });
      const pts = []; for (let y = 130; y <= 450; y += 2) { const d1 = Math.hypot(560 - s1[0], y - s1[1]), d2 = Math.hypot(560 - s2[0], y - s2[1]); pts.push([610 + 90 * Math.abs(Math.cos((Math.PI * (d2 - d1)) / L)), y]); } r.line(610, 130, 610, 450, { c: c.greyB, w: 1.5 }); r.poly(pts, { c: c.yellow, w: 2 }); r.dot(610 + 90 * amp, yP, { r: 5, c: c.yellow }); r.txt('amplitude along the line', 655, 116, { size: 12, sans: true, align: 'center', c: c.greyB });
      V.readout(r, 60, 390, [['path difference', `${dn.toFixed(2)} λ`, '', c.ink], ['', amp > 0.9 ? 'constructive' : amp < 0.15 ? 'destructive' : '—', '', amp > 0.9 ? c.green : amp < 0.15 ? c.red : c.greyB]], { w: 230, a: S.at(0, 0.6, 1) });
      V.eq(r, S, 1, '\\Delta = n\\lambda \\Rightarrow \\text{max}', 830, 200, { size: 18, c: WL.C.green });
      V.eq(r, S, 1, '\\Delta = (n + \\tfrac{1}{2})\\lambda \\Rightarrow \\text{min}', 830, 250, { size: 18, c: WL.C.red, dl: 2 });
    }
  };

  /* coherence: a constant phase difference keeps the pattern still; random phase jumps wash it out */
  const coherence = {
    say: ['For a pattern we can see, the sources must be coherent: same frequency, and a constant phase difference between them.', 'Watch what happens if the second source’s phase jumps about at random: the pattern shifts every instant, and averaged over time it washes out completely. That is why two separate lamps never show interference fringes: their light is emitted in random, independent bursts.', ['With light, the trick is to split one source into two: light from a single laser, or a single slit, passes through two slits, so the two beams keep in step.', 1]],
    draw(r, S) {
      const c = C(), inco = S.b === 1, dl = inco ? Math.floor(S.w * 6) * 2.3998 : 0;
      V.head(r, S, 'Coherence', 'A constant phase difference');
      const s = pond.draw(r, S.w, dl); if (s) { r.dot(...s.s1, { r: 5, c: c.yellow }); r.dot(...s.s2, { r: 5, c: inco ? c.red : c.yellow }); }
      tag(r, inco ? 'random phase jumps: no steady pattern' : 'coherent: the pattern stays put', 690, 150, inco ? c.red : c.green);
    }
  };

  /* Young's double slit: fringes spaced x = λD/a */
  const young = {
    say: ['Young’s double-slit experiment. Laser light falls on two narrow slits, a distance a apart. On a screen a distance D away, bright and dark fringes appear.', 'A bright fringe forms where the path difference, a sin theta, is a whole number of wavelengths. For small angles, sin theta is about x over D, so neighbouring bright fringes are separated by x equals lambda D over a.', ['To measure a wavelength: measure a, D and the fringe separation, best across many fringes, and use lambda equals a x over D. With slits half a millimetre apart and the screen two metres away, red light gives fringes two point four millimetres apart.', 1]],
    draw(r, S) {
      const c = C(), xs = 250, xsc = 700, yc = 280, pxmm = 20, lam = 600e-9, a = 0.5e-3, D = 2.0, b = 0.1e-3, I = (ymm) => { const st = (ymm * 1e-3) / D, ph = (Math.PI * a * st) / lam, be = (Math.PI * b * st) / lam, sinc = Math.abs(be) < 1e-6 ? 1 : Math.sin(be) / be; return Math.cos(ph) ** 2 * sinc * sinc; };
      V.head(r, S, 'Young’s double slit', 'λ = ax / D');
      r.rr(60, yc - 14, 60, 28, 5, { fill: '#2b3139', fa: 1, c: c.greyB, w: 1.5 }); r.txt('laser', 90, yc + 30, { size: 12, sans: true, align: 'center', c: c.greyB }); r.line(120, yc, xs, yc, { c: c.red, w: 3, a: 0.8 });
      r.rect(xs - 4, 140, 8, yc - 12 - 140, { fill: c.greyB, fa: 1, stroke: false }); r.rect(xs - 4, yc - 6, 8, 12, { fill: c.greyB, fa: 1, stroke: false }); r.rect(xs - 4, yc + 12, 8, 420 - yc - 12, { fill: c.greyB, fa: 1, stroke: false });
      for (let y = 130; y <= 430; y += 1) { const v = I((y - yc) / pxmm); r.line(xsc, y, xsc + 26, y, { c: `rgba(255,70,60,${(0.95 * v).toFixed(3)})`, w: 1.2 }); }
      r.rect(xsc, 130, 26, 300, { c: c.greyB, w: 1 }); r.txt('screen', xsc + 13, 452, { size: 12, sans: true, align: 'center', c: c.greyB });
      const a1 = S.at(1, 0.6);
      const G = []; for (let y = 130; y <= 430; y += 1.5) G.push([750 + 130 * I((y - yc) / pxmm), y]); r.line(750, 130, 750, 430, { c: c.greyB, w: 1.2 }); r.poly(G, { c: c.red, w: 2 }); r.txt('intensity', 815, 452, { size: 12, sans: true, align: 'center', c: c.greyB });
      const xf = (lam * D) / a * 1e3 * pxmm;
      if (a1 > 0) { r.line(xs, yc - 9, xsc, yc - xf, { c: c.yellow, w: 1.2, a: a1 }); r.line(xs, yc + 9, xsc, yc - xf, { c: c.yellow, w: 1.2, a: a1 }); r.line(xs, yc, xsc, yc, { c: c.greyD, w: 1, dash: [4, 5], a: a1 }); r.angle(xs, yc, 60, 0, Math.atan(xf / (xsc - xs)), { c: c.ink, w: 1.5, a: a1 }); r.txt('θ', xs + 72, yc - 12, { size: 14, c: c.ink, a: a1 }); r.arrow(xsc - 18, yc, xsc - 18, yc - xf, { c: c.yellow, w: 1.5, head: 6, both: true, a: a1 }); r.txt('x', xsc - 30, yc - xf / 2, { size: 15, c: c.yellow, a: a1 }); r.arrow(xs, 400, xsc, 400, { c: c.greyB, w: 1.2, head: 7, both: true, a: a1 }); r.txt('D', (xs + xsc) / 2, 416, { size: 15, c: c.greyB, a: a1 }); r.txt('a', xs - 16, yc, { size: 15, c: c.greyB, a: a1 }); }
      V.eq(r, S, 1, '\\lambda = \\frac{ax}{D}', 470, 160, { size: 28, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('a = 0.50 mm,  D = 2.0 m,  λ = 600 nm  →  x = 2.4 mm', 470, 452, { size: 14, sans: true, align: 'center', c: c.ink, a: a2 });
    }
  };

  /* the diffraction grating: many slits, the same maxima, much sharper */
  const grating = {
    say: ['A diffraction grating has hundreds of slits per millimetre. Between neighbouring slits the path difference is d sin theta, so a bright maximum appears wherever d sin theta equals n lambda: the zero order straight ahead, then first, second, and higher orders either side.', 'Compare two slits with many. The maxima are in exactly the same places, but with many slits they are far sharper and brighter. That is what makes a grating good for measuring wavelengths: the angles can be measured precisely.', ['The grating spacing d is one over the number of lines per metre. And since sin theta cannot exceed one, the highest order you can see is the whole-number part of d over lambda.', 1]],
    draw(r, S) {
      const c = C(), d = 2.5, N = S.b >= 1 ? 10 : 2, phi = (s) => Math.PI * d * s, I = (s, n) => { const p = phi(s), den = Math.sin(p); return Math.abs(den) < 1e-6 ? 1 : (Math.sin(n * p) / (n * den)) ** 2; };
      V.head(r, S, 'The diffraction grating', 'd sin θ = nλ');
      const gx = 160, gy = 290; for (let i = -9; i <= 9; i++) r.rect(gx - 3, gy + i * 12 - 4, 6, 8, { fill: c.greyB, fa: 1, stroke: false }); r.line(70, gy, gx - 4, gy, { c: c.green, w: 3 });
      [-2, -1, 0, 1, 2].forEach((n) => { const th = Math.asin(n / d), L = 170; r.line(gx + 4, gy, gx + 4 + L * Math.cos(th), gy - L * Math.sin(th), { c: c.green, w: n === 0 ? 3 : 2, a: 0.8 }); r.txt(`n = ${n}`, gx + 4 + (L + 26) * Math.cos(th), gy - (L + 26) * Math.sin(th), { size: 13, sans: true, align: 'center', c: c.ink }); });
      const G = V.graph(r, { x: 520, y: 430, w: 380, h: 200, xr: [-1, 1], yr: [0, 1.1], xt: 0.4, xl: 'sin θ', yl: 'I', grid: false, xfmt: (v) => v.toFixed(1) }); G.draw(1);
      G.curve((s) => I(s, 2), -1, 1, { c: c.blue, w: 2, n: 600, a: S.b >= 1 ? 0.5 : 1 }); if (S.b >= 1) G.curve((s) => I(s, N), -1, 1, { c: c.yellow, w: 2.5, n: 1200, a: S.at(1, 0.6) });
      r.txt(S.b >= 1 ? 'blue: 2 slits    yellow: 10 slits' : '2 slits', 890, 186, { size: 13, sans: true, align: 'right', c: c.greyB });
      V.eq(r, S, 0, 'd\\sin\\theta = n\\lambda', 710, 150, { size: 24, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('d = 1 / (lines per metre);   n_max = whole part of d/λ', 480, 465, { size: 14, sans: true, align: 'center', c: c.ink, a: a2 });
    }
  };

  const exam = {
    say: ['An exam-style question. Light of wavelength five hundred and eighty-nine nanometres falls normally on a diffraction grating with three hundred lines per millimetre.', ['Calculate the angle of the first-order maximum, and the highest order that can be observed. Pause and try.', 6], 'The spacing d is one over three hundred thousand lines per metre: three point three three micrometres. First order: sin theta equals lambda over d, point one seven seven, so theta is ten point two degrees.', ['The highest order: d over lambda is five point six six, so n equals five. A sixth order would need sin theta greater than one.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A grating and a sodium lamp');
      r.txt('λ = 589 nm,  300 lines per mm', 300, 180, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(620, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 646, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'd = \\frac{1}{3.00\\times10^{5}} = 3.33\\times10^{-6}\\ \\text{m}', 480, 250, { size: 20 });
      V.eq(r, S, 2, '\\sin\\theta_{1} = \\frac{589\\times10^{-9}}{3.33\\times10^{-6}} = 0.177 \\Rightarrow \\theta_{1} = 10.2^{\\circ}', 480, 320, { size: 20, dl: 2 });
      V.eq(r, S, 3, '\\frac{d}{\\lambda} = 5.66 \\Rightarrow n_{\\max} = 5', 480, 400, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Coherent sources, with a constant phase difference, produce a steady interference pattern. For sources in phase: path difference n lambda gives a maximum; n plus a half lambda, a minimum.', 'Young’s double slit: fringe separation x equals lambda D over a, so lambda equals a x over D.', ['A diffraction grating: d sin theta equals n lambda, with sharp maxima, ideal for measuring wavelength.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Interference');
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('coherent: same f, constant phase difference;  max at Δ = nλ,  min at Δ = (n + ½)λ', 480, 180, { size: 16, sans: true, align: 'center', c: c.ink, a: a1 });
      V.eq(r, S, 2, '\\lambda = \\frac{ax}{D}', 330, 290, { size: 30, box: [200, 84] });
      V.eq(r, S, 3, 'd\\sin\\theta = n\\lambda', 640, 290, { size: 30, box: [260, 84] });
    }
  };

  WL.vizDef('al-interference', {
    hook: [hook], demo: false,
    plan: ['Path difference and phase', 'Coherence', 'Young’s double slit', 'The diffraction grating'],
    chapters: [['Two-source interference', [path, coherence]], ['Young’s double slit', [young]], ['The diffraction grating', [grating]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
