/* Twistor visual lecture — Cambridge IGCSE 0625 3.1 General properties of waves. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2, D2R = Math.PI / 180;

  /* the part of the line p0 + t·d inside the box [x0, x1] × [y0, y1]; null if none */
  const clip = (p0, d, x0, y0, x1, y1) => {
    let lo = -1e9, hi = 1e9;
    for (const [p, dd, a, b] of [[p0[0], d[0], x0, x1], [p0[1], d[1], y0, y1]]) {
      if (Math.abs(dd) < 1e-9) { if (p < a || p > b) return null; continue; }
      let t1 = (a - p) / dd, t2 = (b - p) / dd; if (t1 > t2) [t1, t2] = [t2, t1]; lo = Math.max(lo, t1); hi = Math.min(hi, t2);
    }
    return lo < hi ? [[p0[0] + d[0] * lo, p0[1] + d[1] * lo], [p0[0] + d[0] * hi, p0[1] + d[1] * hi]] : null;
  };
  /* the wavefront p·k = s (k a unit vector), clipped to a box, drawn in screen space at offset (ox, oy) */
  const front = (r, k, s, box, ox, oy, o) => { const seg = clip([k[0] * s, k[1] * s], [-k[1], k[0]], ...box); if (seg) r.line(ox + seg[0][0], oy + seg[0][1], ox + seg[1][0], oy + seg[1][1], o); };
  const tankBox = (r, x, y, w, h, a = 1) => r.rect(x, y, w, h, { c: C().greyB, w: 1.5, fill: '#0b2030', fa: 0.9, a });

  const hook = {
    say: ['Drop a stone into a pond. Ripples spread outwards, and a floating cork bobs up and down as they pass.', 'But the cork does not travel outwards with the ripples. It stays where it is.', ['The water only moves up and down. What travels across the pond is energy. A wave transfers energy without transferring matter.', 1]],
    draw(r, S) {
      const c = C(), y0 = 300, lam = 140, f = 0.6, A = 26, t = S.w, cx = 520;
      V.head(r, S, 'Waves · 0625 3.1', 'What actually moves?');
      const pts = []; for (let x = 60; x <= 900; x += 4) pts.push([x, y0 - A * Math.sin(2 * Math.PI * (x / lam - f * t))]);
      r.poly([...pts, [900, 460], [60, 460]], { fill: c.blueE, fa: 0.45, stroke: false, close: true }); r.poly(pts, { c: c.blue, w: 2.5 });
      const cy = y0 - A * Math.sin(2 * Math.PI * (cx / lam - f * t)); r.rr(cx - 14, cy - 16, 28, 18, 6, { c: c.gold, w: 2, fill: c.goldE, fa: 1 });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.line(cx, y0 - A - 30, cx, y0 + A + 10, { c: c.yellow, w: 1.2, dash: [4, 4], a: a1 }); r.arrow(cx + 40, y0 - 20, cx + 40, y0 - A - 22, { c: c.yellow, w: 2, head: 8, both: true, a: a1 }); r.txt('cork: up and down only', cx + 56, y0 - A - 6, { size: 15, sans: true, c: c.yellow, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.arrow(140, 190, 400, 190, { c: c.red, w: 3, head: 12, a: a2 }); r.txt('energy travels', 270, 170, { size: 16, sans: true, align: 'center', c: c.red, a: a2 }); }
    }
  };

  const anatomy = {
    say: ['Freeze a wave and draw its shape. The highest points are crests, or peaks; the lowest points are troughs.', 'The amplitude is the greatest distance a point moves from its rest position: from the middle line to a crest.', 'The wavelength is the distance from one point on a wave to the same point on the next wave, for example crest to crest.', ['Now let it run, and watch one point. The frequency is the number of waves that pass each second, measured in hertz. Two waves a second is two hertz.', 2]],
    draw(r, S) {
      const c = C(), y0 = 260, lam = 240, A = 70, x0 = 80, f = 0.5, run = S.b >= 3, t = run ? S.since(3) : 0;
      V.head(r, S, 'Describing a wave', 'Crest, trough, amplitude, wavelength');
      r.line(x0, y0, x0 + 760, y0, { c: c.dim, w: 1, dash: [5, 6] });
      const y = (x) => y0 - A * Math.sin(2 * Math.PI * ((x - x0) / lam - f * t) + Math.PI / 2 * 0);
      const pts = []; for (let x = x0; x <= x0 + 760; x += 3) pts.push([x, y(x)]); r.poly(pts, { c: c.blue, w: 3, p: S.at(0, 1.4) });
      const a0 = S.at(0, 0.6, 1); if (a0 > 0 && !run) { r.txt('crest', x0 + lam / 4, y0 - A - 18, { size: 15, sans: true, align: 'center', c: c.yellow, a: a0 }); r.txt('trough', x0 + (3 * lam) / 4, y0 + A + 22, { size: 15, sans: true, align: 'center', c: c.yellow, a: a0 }); }
      const a1 = V.on(S, 1, 3); if (a1 > 0) { r.arrow(x0 + lam * 1.25, y0, x0 + lam * 1.25, y0 - A, { c: c.green, w: 2.5, head: 10, a: a1 }); r.txt('amplitude', x0 + lam * 1.25 + 12, y0 - A / 2, { size: 15, sans: true, c: c.green, a: a1 }); }
      const a2 = V.on(S, 2, 3); if (a2 > 0) { r.arrow(x0 + lam / 4, y0 - A - 40, x0 + lam * 1.25, y0 - A - 40, { c: c.pink, w: 2.5, head: 10, both: true, a: a2 }); r.txt('wavelength λ', x0 + lam * 0.75, y0 - A - 58, { size: 15, sans: true, align: 'center', c: c.pink, a: a2 }); }
      if (run) { const px = x0 + 600, py = y(px); r.line(px, y0 - A - 10, px, y0 + A + 10, { c: c.yellow, w: 1.2, dash: [4, 4] }); r.dot(px, py, { r: 8, c: c.red }); V.readout(r, x0, 400, [['time', `${t.toFixed(1)} s`, '', c.ink], ['waves passed', `${Math.floor(t * f + 0.25)}`, '', c.yellow], ['frequency', `${f} Hz`, '', c.red]], { w: 260 }); }
    }
  };

  const speed = {
    say: ['How fast does a wave travel? Watch one crest.', 'In the time one complete wave passes a point, the crest moves forward exactly one wavelength.', 'If f waves pass each second, the crest moves f wavelengths each second. So the wave speed is the frequency times the wavelength: v equals f lambda.', ['Water waves with a frequency of five hertz and a wavelength of zero point four zero metres travel at five times zero point four: two metres per second.', 1]],
    draw(r, S) {
      const c = C(), y0 = 220, lam = 200, A = 50, x0 = 80, f = 0.25, t = S.w, xc = x0 + ((lam / 4 + f * lam * t) % (3 * lam));
      V.head(r, S, 'Wave speed', 'v = fλ');
      const pts = []; for (let x = x0; x <= x0 + 760; x += 3) pts.push([x, y0 - A * Math.sin(2 * Math.PI * ((x - x0) / lam - f * t))]); r.poly(pts, { c: c.blue, w: 3 });
      r.dot(xc, y0 - A, { r: 8, c: c.red, a: S.at(0, 0.6) });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.arrow(x0 + lam / 4, y0 - A - 34, x0 + lam * 1.25, y0 - A - 34, { c: c.pink, w: 2, head: 9, both: true, a: a1 }); r.txt('in one period T, the crest moves one λ', x0 + lam * 0.75, y0 - A - 52, { size: 14, sans: true, align: 'center', c: c.pink, a: a1 }); }
      V.eq(r, S, 2, 'v = \\frac{\\lambda}{T} = f\\lambda', 300, 380, { size: 34, box: [240, 86] });
      V.eq(r, S, 3, 'v = 5.0 \\times 0.40 = 2.0\\ \\text{m/s}', 700, 380, { size: 24 });
    }
  };

  const types = {
    say: ['In a transverse wave, the particles vibrate at right angles to the direction the energy travels. Waves on a rope, ripples on water, light and all electromagnetic waves are transverse, and so are seismic S-waves.', ['In a longitudinal wave, the particles vibrate back and forth along the direction the energy travels. Push and pull the end of a stretched spring and you see it.', 2], 'The wave is a pattern of compressions, where the particles are squashed together, and rarefactions, where they are spread apart. Sound waves and seismic P-waves are longitudinal.'],
    draw(r, S) {
      const c = C(), t = S.w, f = 0.6, lam = 180;
      V.head(r, S, 'Transverse and longitudinal', 'Which way do the particles move?');
      const a0 = S.at(0, 0.6); if (a0 > 0) { for (let i = 0; i < 34; i++) { const x = 80 + i * 22, y = 190 - 34 * Math.sin(2 * Math.PI * ((x - 80) / lam - f * t)); r.circle(x, y, 6, { c: c.blue, w: 1.5, fill: i === 12 ? c.red : c.blue, fa: 0.8, a: a0 }); } r.arrow(80 + 12 * 22 + 18, 150, 80 + 12 * 22 + 18, 230, { c: c.red, w: 2, head: 8, both: true, a: a0 }); r.arrow(700, 120, 860, 120, { c: c.yellow, w: 2.5, head: 10, a: a0 }); r.txt('energy', 780, 104, { size: 14, sans: true, align: 'center', c: c.yellow, a: a0 }); r.txt('transverse', 80, 120, { size: 18, c: c.blue, a: a0 }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) { const yl = 360; for (let i = 0; i < 46; i++) { const xe = 80 + i * 17, x = xe + 12 * Math.sin(2 * Math.PI * ((xe - 80) / lam - f * t)); r.line(x, yl - 28, x, yl + 28, { c: i === 20 ? c.red : c.teal, w: i === 20 ? 3 : 2, a: a1 }); } r.arrow(80 + 20 * 17 - 16, yl + 46, 80 + 20 * 17 + 16, yl + 46, { c: c.red, w: 2, head: 8, both: true, a: a1 }); r.arrow(700, 300, 860, 300, { c: c.yellow, w: 2.5, head: 10, a: a1 }); r.txt('longitudinal', 80, 302, { size: 18, c: c.teal, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { const ph = (f * t) % 1; const xc = 80 + lam * (0.5 + ph) - 0, xr = 80 + lam * (0 + ph); [[xc, 'C'], [xc + lam, 'C'], [xr + lam, 'R'], [xr + 2 * lam, 'R']].forEach(([x, k]) => { if (x > 80 && x < 860) r.txt(k === 'C' ? 'compression' : 'rarefaction', x, 422, { size: 13, sans: true, align: 'center', c: k === 'C' ? c.yellow : c.greyB, a: a2 }); }); }
    }
  };

  const tank = {
    say: ['A ripple tank shows water waves from above: each bright line is a wavefront, a crest seen from overhead.', ['Straight waves striking a flat barrier are reflected, with the angle of reflection equal to the angle of incidence.', 3], ['Over a shallower region the waves slow down. The frequency cannot change, so the wavelength gets shorter, and waves meeting the boundary at an angle change direction. This is refraction.', 3]],
    draw(r, S) {
      const c = C(), t = S.w, lam = 34, vt = (t * 30) % lam;
      V.head(r, S, 'The ripple tank', 'Reflection and refraction');
      const a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      if (a1 > 0) { const x = 60, y = 130, w = 400, h = 300, yb = 250, th = 40 * D2R, k = [Math.sin(th), Math.cos(th)], kp = [-k[1], k[0]], P = [w / 2, yb], s0 = P[0] * k[0] + P[1] * k[1], hw = 62;
        tankBox(r, x, y, w, h, a1); r.line(x, y + yb, x + w, y + yb, { c: c.greyB, w: 5, a: a1 });
        r.line(x + P[0], y + yb, x + P[0], y + 40, { c: c.dim, w: 1.2, dash: [4, 5], a: a1 }); r.txt('normal', x + P[0], y + 28, { size: 12, sans: true, align: 'center', c: c.dim, a: a1 });
        for (let n = Math.floor((s0 - 420) / lam); n < Math.ceil((s0 + 420) / lam); n++) { const s1 = n * lam + vt, cx = P[0] + k[0] * (s1 - s0), cy = P[1] + k[1] * (s1 - s0); let A = [cx - kp[0] * hw, cy - kp[1] * hw], B = [cx + kp[0] * hw, cy + kp[1] * hw]; if (A[1] > B[1]) [A, B] = [B, A];
          const draw = (p1, p2, col) => { const seg = clip(p1, [p2[0] - p1[0], p2[1] - p1[1]], 0, 0, w, yb); if (!seg) return; const t0 = Math.max(0, Math.min(1, ((seg[0][0] - p1[0]) * (p2[0] - p1[0]) + (seg[0][1] - p1[1]) * (p2[1] - p1[1])) / ((p2[0] - p1[0]) ** 2 + (p2[1] - p1[1]) ** 2))); const t1 = Math.max(0, Math.min(1, ((seg[1][0] - p1[0]) * (p2[0] - p1[0]) + (seg[1][1] - p1[1]) * (p2[1] - p1[1])) / ((p2[0] - p1[0]) ** 2 + (p2[1] - p1[1]) ** 2))); if (t1 - t0 < 1e-3) return; r.line(x + p1[0] + (p2[0] - p1[0]) * t0, y + p1[1] + (p2[1] - p1[1]) * t0, x + p1[0] + (p2[0] - p1[0]) * t1, y + p1[1] + (p2[1] - p1[1]) * t1, { c: col, w: 2.2, a: a1 * 0.95 }); };
          const M = (p) => [p[0], 2 * yb - p[1]];
          if (B[1] <= yb) draw(A, B, c.blueA); else if (A[1] >= yb) draw(M(A), M(B), c.teal); else { const u = (yb - A[1]) / (B[1] - A[1]), Q = [A[0] + (B[0] - A[0]) * u, yb]; draw(A, Q, c.blueA); draw(Q, M(B), c.teal); } }
        r.rect(x, y + yb + 3, w, h - yb - 3, { fill: '#0c0e12', fa: 1, stroke: false, a: a1 }); r.txt('barrier', x + w / 2, y + yb + 20, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 });
        r.txt('incident', x + 40, y + 60, { size: 13, sans: true, c: c.blueA, a: a1 }); r.txt('reflected', x + w - 40, y + 60, { size: 13, sans: true, align: 'right', c: c.teal, a: a1 }); }
      if (a2 > 0) { const x = 500, y = 130, w = 400, h = 300, ys = 140, th1 = 40 * D2R, n21 = 0.6, th2 = Math.asin(n21 * Math.sin(th1)), k1 = [Math.sin(th1), Math.cos(th1)], k2 = [Math.sin(th2), Math.cos(th2)], cc = ys * Math.cos(th1) - (ys * Math.cos(th2)) / n21;
        tankBox(r, x, y, w, h, a2); r.rect(x, y + ys, w, h - ys, { fill: '#123a4f', fa: 0.6, stroke: false, a: a2 }); r.line(x, y + ys, x + w, y + ys, { c: c.greyB, w: 1.5, dash: [6, 5], a: a2 });
        for (let n = -30; n < 30; n++) { const s = n * lam + vt; front(r, k1, s, [0, 0, w, ys], x, y, { c: c.blueA, w: 2, a: a2 * 0.9 }); front(r, k2, (s - cc) * n21, [0, ys, w, h], x, y, { c: c.blueA, w: 2, a: a2 * 0.9 }); }
        r.txt('deep', x + w - 40, y + 20, { size: 13, sans: true, c: c.greyB, a: a2 }); r.txt('shallow: slower, shorter λ', x + w - 10, y + h - 16, { size: 13, sans: true, align: 'right', c: c.greyB, a: a2 }); }
    }
  };

  const diffract = {
    say: ['When waves pass through a gap, or past the edge of an obstacle, they spread out. This is diffraction.', ['Through a gap much wider than the wavelength, the waves go mostly straight on, spreading only a little at the edges.', 3], ['Make the gap about as narrow as the wavelength and the waves spread out in almost perfect semicircles.', 3], ['So diffraction is greatest when the gap is similar in size to the wavelength. For a fixed gap, longer wavelengths spread more. That is why you can hear round a corner but not see round it: sound wavelengths are about the size of a doorway, light wavelengths are far smaller.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, lam = 30, vt = (t * 28) % lam;
      V.head(r, S, 'Diffraction', 'Waves spread through gaps');
      [[60, 160, 0.4, 1], [500, 36, 0.4, 2]].forEach(([x, gap, _, k]) => {
        const a = S.at(k, 0.6); if (a <= 0) return;
        const y = 130, w = 400, h = 300, by = 110, gx = w / 2;
        tankBox(r, x, y, w, h, a);
        for (let n = 0; n < 8; n++) { const yy = (n * lam + vt) % by; r.line(x + 6, y + yy, x + w - 6, y + yy, { c: c.blueA, w: 2, a: a * 0.9 }); }
        r.rect(x, y + by - 3, gx - gap / 2, 8, { fill: c.greyB, fa: 1, stroke: false, a }); r.rect(x + gx + gap / 2, y + by - 3, w - gx - gap / 2, 8, { fill: c.greyB, fa: 1, stroke: false, a });
        const spread = Math.min(Math.PI / 2, Math.asin(Math.min(1, lam / gap)) * (gap < 60 ? 2.2 : 1.4));
        for (let n = 0; n < 7; n++) { const d = n * lam + vt; if (d < 2 || by + d > h - 4) continue; if (gap > 60) { r.line(x + gx - gap / 2, y + by + d, x + gx + gap / 2, y + by + d, { c: c.blueA, w: 2, a: a * 0.9 * (1 - d / 220) }); [[x + gx - gap / 2, -1], [x + gx + gap / 2, 1]].forEach(([cx, sgn]) => { const pts = []; for (let i = 0; i <= 12; i++) { const ang = (i / 12) * spread; pts.push([cx + sgn * d * Math.sin(ang), y + by + d * Math.cos(ang)]); } r.poly(pts, { c: c.blueA, w: 2, a: a * 0.9 * (1 - d / 220) }); }); } else { const pts = []; for (let i = 0; i <= 30; i++) { const ang = -spread + (i / 30) * 2 * spread; pts.push([x + gx + d * Math.sin(ang), y + by + d * Math.cos(ang)]); } r.poly(pts.filter(([px, py]) => px > x && px < x + w && py < y + h), { c: c.blueA, w: 2, a: a * 0.9 * (1 - d / 240) }); } }
        r.txt(k === 1 ? 'gap much wider than λ' : 'gap about equal to λ', x + w / 2, y + h + 20, { size: 14, sans: true, align: 'center', c: c.greyB, a });
      });
    }
  };

  const exam = {
    say: ['An exam-style question. Twelve wave crests pass a post in four point zero seconds. The distance between neighbouring crests is zero point five zero metres.', ['Find the frequency and the speed of the waves. Then the waves move into shallower water, where their speed falls to one point zero metres per second: find their new wavelength. Pause and try.', 6], 'The frequency is the number of waves each second: twelve divided by four, three point zero hertz. The speed is f lambda: three times zero point five, one point five metres per second.', ['In shallow water the frequency stays at three hertz, because the source has not changed. So the new wavelength is v over f: one over three, zero point three three metres.', 1]],
    draw(r, S) {
      const c = C(), y0 = 230, t = S.w, sh = S.at(3, 1);
      V.head(r, S, 'Exam practice', 'Waves arriving at a post');
      const pts = []; for (let x = 60; x <= 560; x += 3) { const lam = x < 340 ? 100 : lerp(100, 67, sh); const ph = x < 340 ? (x - 60) / 100 : 280 / 100 + (x - 340) / lam; pts.push([x, y0 - 28 * Math.sin(2 * Math.PI * (ph - 0.6 * t))]); }
      r.poly(pts, { c: c.blue, w: 2.5 }); r.line(300, y0 - 70, 300, y0 + 60, { c: c.gold, w: 5 }); r.txt('post', 300, y0 + 80, { size: 13, sans: true, align: 'center', c: c.gold });
      if (sh > 0) r.rect(340, y0 + 34, 220, 20, { fill: c.goldE, fa: 0.4 * sh, stroke: false }); if (sh > 0) r.txt('shallow', 450, y0 + 66, { size: 13, sans: true, align: 'center', c: c.goldE, a: sh });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'f = \\frac{12}{4.0} = 3.0\\ \\text{Hz}', 760, 160, { size: 24 });
      V.eq(r, S, 2, 'v = f\\lambda = 3.0 \\times 0.50 = 1.5\\ \\text{m/s}', 760, 230, { size: 21 });
      V.eq(r, S, 3, '\\lambda = \\frac{v}{f} = \\frac{1.0}{3.0} = 0.33\\ \\text{m}', 760, 320, { size: 24, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Waves transfer energy without transferring matter. Amplitude, wavelength and frequency describe them, and v equals f lambda.', 'Transverse waves vibrate across the direction of travel; longitudinal waves vibrate along it, in compressions and rarefactions.', ['Waves reflect, refract when their speed changes, and diffract most through gaps about one wavelength wide.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Summary', 'Waves');
      const pts = []; for (let x = 80; x <= 520; x += 3) pts.push([x, 230 - 40 * Math.sin(2 * Math.PI * ((x - 80) / 160 - 0.3 * t))]); r.poly(pts, { c: c.blue, w: 3, a: S.at(1, 0.6) });
      V.eq(r, S, 1, 'v = f\\lambda', 760, 210, { size: 36, box: [190, 70] });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('transverse: EM waves, water, S-waves', 80, 340, { size: 16, sans: true, c: c.blue, a: a2 }); r.txt('longitudinal: sound, P-waves', 80, 368, { size: 16, sans: true, c: c.teal, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('reflection · refraction · diffraction', 640, 352, { size: 18, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  WL.vizDef('gcse-waves', {
    hook: [hook], demo: false,
    plan: ['Wavelength, amplitude and frequency', 'Wave speed: v = fλ', 'Transverse and longitudinal waves', 'Reflection, refraction and diffraction in a ripple tank'],
    chapters: [['Describing waves', [anatomy, speed]], ['Transverse and longitudinal', [types]], ['The ripple tank', [tank, diffract]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
