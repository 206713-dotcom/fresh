/* Twistor visual lecture — Cambridge 9702 8.1–8.2: superposition, stationary waves (strings, air columns, microwaves) and diffraction. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;

  const curve = (r, f, x0, x1, y, o) => { const pts = []; for (let x = x0; x <= x1 + 0.1; x += 3) pts.push([x, y - f(x)]); r.poly(pts, o); };

  /* a ripple tank behind a barrier with a gap: Huygens sources across the gap, amplitude and phase precomputed once per gap */
  const tank = (() => {
    const cache = {}, S = 5, NX = 160, NY = 66, X0 = 80, Y0 = 128, BX = 40, LAM = 8;   /* cells of 5 px; wavelength 8 cells = 40 px; barrier at cell 40 */
    const build = (gap) => {
      const k = TAU / LAM, amp = new Float32Array(NX * NY), ph = new Float32Array(NX * NY), n = Math.max(6, Math.round(gap * 2)), cy = NY / 2;
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
        const id = j * NX + i;
        if (i < BX) { amp[id] = 1; ph[id] = k * i; continue; }
        let re = 0, im = 0; for (let s = 0; s < n; s++) { const ys = cy - gap / 2 + (gap * (s + 0.5)) / n, d = Math.hypot(i - BX, j - ys) + 0.5, a = 1 / Math.sqrt(d); re += a * Math.cos(k * (d + BX)); im += a * Math.sin(k * (d + BX)); }
        const norm = 2.2 / n; amp[id] = Math.hypot(re, im) * norm; ph[id] = Math.atan2(im, re);
      }
      return { amp, ph };
    };
    let cv = null, img = null;
    const draw = (r, gap, t, a = 1) => {
      if (typeof document === 'undefined') return; const F = cache[gap] || (cache[gap] = build(gap)), c = C();
      if (!cv) { cv = document.createElement('canvas'); cv.width = NX; cv.height = NY; img = cv.getContext('2d').createImageData(NX, NY); }
      const w = TAU / 1.2, d = img.data;
      for (let id = 0; id < NX * NY; id++) { const u = F.amp[id] * Math.cos(F.ph[id] - w * t), v = clamp(Math.sign(u) * Math.sqrt(Math.abs(u)), -1, 1), p = id * 4;   /* √ compresses the 1/√r fall-off so far wavefronts stay visible */ d[p] = 20 + 50 * (v + 1); d[p + 1] = 40 + 70 * (v + 1); d[p + 2] = 70 + 90 * (v + 1); d[p + 3] = 255; }
      cv.getContext('2d').putImageData(img, 0, 0); const cx = r.ctx; cx.save(); cx.globalAlpha = a; cx.imageSmoothingEnabled = true; cx.drawImage(cv, X0, Y0, NX * S, NY * S); cx.restore();
      const gy = Y0 + (NY / 2) * S, gp = (gap / 2) * S; r.rect(X0 + BX * S - 4, Y0, 8, NY * S / 2 - gp, { fill: c.greyB, fa: 1, stroke: false, a }); r.rect(X0 + BX * S - 4, gy + gp, 8, NY * S / 2 - gp, { fill: c.greyB, fa: 1, stroke: false, a });
      return { gyap: gy, lam: LAM * S, gpx: gap * S };
    };
    return { draw };
  })();

  const hook = {
    say: ['Pluck a guitar string. It blurs into a smooth shape, but some points on it never move at all.', ['The string is carrying two waves at once, travelling in opposite directions, and their sum stands still: a stationary wave. This lecture builds it from the principle of superposition, and then looks at waves spreading through gaps: diffraction.', 1]],
    draw(r, S) {
      const c = C(), n = 1 + (Math.floor(S.w / 3.2) % 3), L = 680, x0 = 140, y = 280, A = 70, w = 7, f = (x, t) => A * Math.sin((n * Math.PI * (x - x0)) / L) * Math.cos(w * t);
      V.head(r, S, 'Stationary waves · 9702 8.1–8.2', 'A plucked string');
      r.poly([[x0 - 10, y + 30], [x0, y], [x0 + 10, y + 30]], { fill: c.greyD, fa: 1, close: true, stroke: false }); r.poly([[x0 + L - 10, y + 30], [x0 + L, y], [x0 + L + 10, y + 30]], { fill: c.greyD, fa: 1, close: true, stroke: false });
      for (let q = 0; q < 6; q++) curve(r, (x) => f(x, (q * Math.PI) / (6 * w) * 2), x0, x0 + L, y, { c: c.blueA, w: 1, a: 0.15 });
      curve(r, (x) => f(x, S.w), x0, x0 + L, y, { c: c.yellow, w: 3 });
      for (let m = 1; m < n; m++) r.dot(x0 + (m * L) / n, y, { r: 6, c: c.red });
      if (n > 1) r.txt('these points never move', 480, 410, { size: 15, sans: true, align: 'center', c: c.red });
    }
  };

  /* two pulses pass through each other; the displacement at every point is the sum */
  const superpos = {
    say: ['The principle of superposition: when two or more waves meet at a point, the resultant displacement is the sum of their individual displacements.', 'Two upward pulses meet and briefly build a pulse twice as tall: constructive superposition. Then they pass straight through each other, unchanged.', ['An upward pulse meeting an equal downward pulse: for an instant the rope is completely flat. The energy has not vanished: the rope is still moving, and the pulses reappear.', 1]],
    draw(r, S) {
      const c = C(), inv = S.b >= 2 ? -1 : 1, T = 6, t = (S.w % T) - T / 2, v = 120, y = 280, g = (x) => 70 * Math.exp(-(x * x) / (2 * 30 * 30)), f1 = (x) => g(x - 480 - v * t), f2 = (x) => inv * g(x - 480 + v * t);
      V.head(r, S, 'Superposition', 'Displacements add');
      r.line(80, y, 880, y, { c: c.greyD, w: 1, dash: [4, 6] });
      curve(r, f1, 80, 880, y, { c: c.blue, w: 2, dash: [6, 5] }); curve(r, f2, 80, 880, y, { c: c.orange, w: 2, dash: [6, 5] }); curve(r, (x) => f1(x) + f2(x), 80, 880, y, { c: c.yellow, w: 3.5 });
      r.arrow(480 + v * t - 20, y - 100, 480 + v * t + 20, y - 100, { c: c.blue, w: 2, head: 8, a: Math.abs(t) > 0.8 ? 1 : 0.2 }); r.arrow(480 - v * t + 20, y + (inv > 0 ? -100 : 100), 480 - v * t - 20, y + (inv > 0 ? -100 : 100), { c: c.orange, w: 2, head: 8, a: Math.abs(t) > 0.8 ? 1 : 0.2 });
      V.eq(r, S, 0, 'y = y_{1} + y_{2}', 480, 150, { size: 26 });
      r.txt(inv > 0 ? 'constructive: up + up' : 'destructive: up + down', 480, 440, { size: 15, sans: true, align: 'center', c: c.yellow });
    }
  };

  /* two equal waves in opposite directions → a stationary wave 2A sin kx cos ωt */
  const formation = {
    say: ['Now send two identical waves, same frequency and amplitude, along the same line in opposite directions: blue to the right, orange to the left. Add them, point by point.', 'The sum, in yellow, does not travel. Some points, the nodes, never move: there the two waves always cancel. Halfway between them, at the antinodes, the oscillation is largest, twice the amplitude of each wave.', ['Adjacent nodes are half a wavelength apart. That is the key to measuring wavelengths with stationary waves.', 1]],
    draw(r, S) {
      const c = C(), y = 270, L = 240, k = TAU / L, w = TAU / 3, A = 45, t = S.w, x0 = 120, f1 = (x) => A * Math.sin(k * (x - x0) - w * t), f2 = (x) => A * Math.sin(k * (x - x0) + w * t);
      V.head(r, S, 'Forming a stationary wave', 'Two waves, opposite directions');
      r.line(100, y, 860, y, { c: c.greyD, w: 1, dash: [4, 6] });
      curve(r, f1, x0, 840, y, { c: c.blue, w: 1.8, a: 0.8 }); curve(r, f2, x0, 840, y, { c: c.orange, w: 1.8, a: 0.8 });
      const a1 = S.at(1, 0.6);
      if (a1 > 0) { curve(r, (x) => 2 * A * Math.sin(k * (x - x0)), x0, 840, y, { c: c.greyB, w: 1, a: 0.3 * a1 }); curve(r, (x) => -2 * A * Math.sin(k * (x - x0)), x0, 840, y, { c: c.greyB, w: 1, a: 0.3 * a1 }); curve(r, (x) => f1(x) + f2(x), x0, 840, y, { c: c.yellow, w: 3.5, a: a1 }); for (let x = x0; x <= 841; x += L / 2) { r.dot(x, y, { r: 6, c: c.red, a: a1 }); r.txt('N', x, y + 26, { size: 13, sans: true, align: 'center', c: c.red, a: a1 }); } for (let x = x0 + L / 4; x <= 841; x += L / 2) r.txt('AN', x, y - 2 * A - 18, { size: 13, sans: true, align: 'center', c: c.green, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.arrow(x0, y + 60, x0 + L / 2, y + 60, { c: c.yellow, w: 1.5, head: 8, both: true, a: a2 }); r.txt('λ/2', x0 + L / 4, y + 78, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 }); }
      V.eq(r, S, 1, 'y = 2A\\sin kx \\cos \\omega t', 640, 420, { size: 22 });
      r.txt('blue →', 120, 128, { size: 15, sans: true, c: c.blue }); r.txt('← orange', 840, 128, { size: 15, sans: true, align: 'right', c: c.orange });
    }
  };

  const compare = {
    say: ['How does a stationary wave differ from a progressive one? In a progressive wave every particle has the same amplitude; in a stationary wave, the amplitude varies from zero at a node to a maximum at an antinode.', 'In a progressive wave the phase changes steadily along the wave. In a stationary wave, all the particles between two adjacent nodes move in phase, and particles on opposite sides of a node are in antiphase.', ['And a progressive wave transfers energy along it; a stationary wave stores energy, with no net transfer.', 1]],
    draw(r, S) {
      const c = C(), rows = [['', 'progressive', 'stationary'], ['amplitude', 'same everywhere', 'zero at nodes → max at antinodes'], ['phase', 'changes along the wave', 'in phase between adjacent nodes; antiphase across a node'], ['energy', 'transferred', 'stored, no net transfer'], ['wavelength', 'crest to crest', 'twice the node spacing']];
      V.head(r, S, 'Progressive vs stationary', 'Four differences');
      rows.forEach((row, i) => { const a = i === 0 ? 1 : S.at(i === 1 ? 0 : i === 2 ? 1 : 2, 0.5, i === 4 ? 1 : 0), y = 150 + i * 62; if (a <= 0) return; if (i) r.line(80, y - 32, 900, y - 32, { c: c.greyD, w: 1, a }); r.txt(row[0], 90, y, { size: 14, sans: true, c: c.greyB, a }); r.txt(row[1], 260, y, { size: 14, sans: true, c: i ? c.blueA : c.ink, a }); r.txt(row[2], 480, y, { size: 14, sans: true, c: i ? c.yellow : c.ink, a }); });
    }
  };

  /* harmonics on a string fixed at both ends: L = nλ/2 */
  const strings = {
    say: ['A string fixed at both ends must have a node at each end. So only certain stationary waves fit: a whole number of half wavelengths must equal the length of the string.', 'The simplest, the fundamental, has one loop: the length is half a wavelength. The next fits two loops, a whole wavelength, at twice the frequency; then three loops at three times the frequency.', ['With wave speed v on the string, the frequencies are f equals n v over two L. Shorten the string or tighten it, and every frequency rises.', 1]],
    draw(r, S) {
      const c = C(), x0 = 160, L = 520, w = 6, show = S.b >= 1 ? 3 : 1;
      V.head(r, S, 'Stationary waves on a string', 'L = nλ/2');
      for (let n = 1; n <= show; n++) { const y = 160 + (n - 1) * 110, a = n === 1 ? S.at(0, 0.5) : S.at(1, 0.5, (n - 2) * 1.5), f = (x) => 40 * Math.sin((n * Math.PI * (x - x0)) / L) * Math.cos(w * n * S.w * 0.5); if (a <= 0) continue; r.line(x0 - 20, y - 30, x0 - 20, y + 30, { c: c.greyB, w: 4, a }); r.line(x0 + L + 20, y - 30, x0 + L + 20, y + 30, { c: c.greyB, w: 4, a }); r.line(x0 - 20, y, x0, y, { c: c.greyB, w: 2, a }); r.line(x0 + L, y, x0 + L + 20, y, { c: c.greyB, w: 2, a }); curve(r, (x) => 40 * Math.sin((n * Math.PI * (x - x0)) / L), x0, x0 + L, y, { c: c.blueA, w: 1, a: 0.3 * a }); curve(r, (x) => -40 * Math.sin((n * Math.PI * (x - x0)) / L), x0, x0 + L, y, { c: c.blueA, w: 1, a: 0.3 * a }); curve(r, f, x0, x0 + L, y, { c: c.yellow, w: 3, a }); r.txt(`n = ${n}:  L = ${n === 1 ? 'λ/2' : n === 2 ? 'λ' : '3λ/2'}`, 720, y - 8, { size: 15, sans: true, c: c.ink, a }); r.txt(`f = ${n === 1 ? '' : n}f₀`, 720, y + 16, { size: 15, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'f_{n} = \\frac{n v}{2L}', 790, 450, { size: 22, c: WL.C.yellow });
    }
  };

  /* air columns: displacement nodes at closed ends, antinodes at open ends; the resonance tube */
  const air = {
    say: ['Sound in a tube forms stationary waves too, but sound is longitudinal: the air moves along the tube. At a closed end the air cannot move, so there is a displacement node; at an open end, a displacement antinode.', 'A tube closed at one end resonates first when its length is a quarter of a wavelength, then three quarters, then five quarters. A tube open at both ends resonates at a half, one, three halves.', ['To measure the speed of sound, find two successive resonant lengths of a closed tube with a tuning fork. Their difference is half a wavelength, and the awkward end correction at the open end cancels out.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, w = 5;
      V.head(r, S, 'Stationary waves in air columns', 'Closed end: node.  Open end: antinode.');
      const tube = (y, L, closed, amp, lab, a) => { if (a <= 0) return; const x0 = 140; r.line(x0, y - 30, x0 + L, y - 30, { c: c.greyB, w: 2.5, a }); r.line(x0, y + 30, x0 + L, y + 30, { c: c.greyB, w: 2.5, a }); if (closed) r.line(x0, y - 30, x0, y + 30, { c: c.greyB, w: 5, a }); for (let row = 0; row < 3; row++) for (let i = 0; i <= 36; i++) { const xi = x0 + (L * i) / 36, s = 14 * amp((xi - x0) / L) * Math.cos(w * t); r.dot(xi + s, y - 18 + row * 18, { r: 2.4, c: c.blueA, a }); } curve(r, (x) => 24 * Math.abs(amp((x - x0) / L)), x0, x0 + L, y, { c: c.yellow, w: 1.5, a: 0.8 * a, dash: [4, 4] }); curve(r, (x) => -24 * Math.abs(amp((x - x0) / L)), x0, x0 + L, y, { c: c.yellow, w: 1.5, a: 0.8 * a, dash: [4, 4] }); r.txt(lab, x0 + L + 24, y, { size: 15, sans: true, c: c.ink, a }); };
      tube(180, 360, true, (u) => Math.sin((Math.PI / 2) * u), 'closed:  L = λ/4', S.at(0, 0.6));
      tube(290, 360, true, (u) => Math.sin(((3 * Math.PI) / 2) * u), 'closed:  L = 3λ/4', S.at(1, 0.6));
      tube(400, 360, false, (u) => Math.cos(Math.PI * u), 'open:  L = λ/2', S.at(1, 0.6, 1.5));
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('resonance tube:  L₂ − L₁ = λ/2   (end correction cancels)', 480, 460, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  /* microwaves reflected from a metal plate: a probe finds nodes λ/2 apart */
  const micro = {
    say: ['Microwaves from a transmitter reflect from a metal plate. The incident and reflected waves superpose to form a stationary wave between them.', 'Move a probe along the line and the signal on the meter rises and falls: maxima at antinodes, minima at nodes. Measure the distance across several nodes, divide by their number, and double it, to find the wavelength.', ['For ten point seven gigahertz microwaves, nodes are one point four centimetres apart: the wavelength is two point eight centimetres, and f lambda gives three times ten to the eight metres per second.', 1]],
    draw(r, S) {
      const c = C(), xT = 120, xP = 800, y = 260, L = 112, k = TAU / L, xpr = lerp(300, 760, (Math.sin(S.w * 0.35) + 1) / 2), env = (x) => Math.abs(Math.sin(k * (xP - x)));
      V.head(r, S, 'Stationary microwaves', 'Finding nodes with a probe');
      r.rr(xT - 60, y - 30, 60, 60, 6, { fill: '#2b3139', fa: 1, c: c.greyB, w: 1.5 }); r.poly([[xT, y - 20], [xT + 26, y - 34], [xT + 26, y + 34], [xT, y + 20]], { c: c.greyB, w: 1.5, fill: '#2b3139', fa: 1, close: true }); r.txt('transmitter', xT - 30, y + 52, { size: 12, sans: true, align: 'center', c: c.greyB });
      r.rect(xP, y - 90, 10, 180, { fill: c.greyB, fa: 1, stroke: false }); r.txt('metal plate', xP + 5, y + 108, { size: 12, sans: true, align: 'center', c: c.greyB });
      curve(r, (x) => 50 * env(x), xT + 30, xP, y, { c: c.blueA, w: 1, a: 0.5 }); curve(r, (x) => -50 * env(x), xT + 30, xP, y, { c: c.blueA, w: 1, a: 0.5 }); curve(r, (x) => 50 * Math.sin(k * (xP - x)) * Math.cos(S.w * 6), xT + 30, xP, y, { c: c.yellow, w: 2.5 });
      r.rect(xpr - 3, y + 60, 6, 40, { fill: c.red, fa: 1, stroke: false }); r.line(xpr, y + 100, xpr, 400, { c: c.red, w: 1.5 });
      const m = env(xpr); r.rr(xpr - 40, 400, 80, 40, 6, { fill: '#2b3139', fa: 1, c: c.greyB, w: 1.5 }); r.rect(xpr - 32, 428, 64 * m, 6, { fill: c.green, fa: 1, stroke: false }); r.txt('meter', xpr, 414, { size: 11, sans: true, align: 'center', c: c.greyB });
      const a1 = S.at(1, 0.6); if (a1 > 0) for (let x = xP; x > xT + 30; x -= L / 2) r.dot(x, y, { r: 5, c: c.red, a: a1 });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.arrow(xP - L, y - 70, xP - L / 2, y - 70, { c: c.yellow, w: 1.5, head: 7, both: true, a: a2 }); r.txt('λ/2 = 1.4 cm', xP - (3 * L) / 4, y - 86, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 }); }
    }
  };

  /* diffraction: plane waves through a gap; spreading is greatest when the gap is about one wavelength */
  const diffraction = {
    say: ['Diffraction is the spreading of a wave as it passes through a gap or around an edge. Here plane waves in a ripple tank arrive at a barrier with a gap about one wavelength wide: they spread out in almost perfect semicircles.', 'Widen the gap to four wavelengths, and the waves pass through mostly straight, spreading only a little at the edges.', ['So the spreading is most noticeable when the gap width is similar to the wavelength. That is why you hear round a doorway, where sound wavelengths are about a metre, but do not see round it: light’s wavelength is a million times smaller.', 1]],
    draw(r, S) {
      const c = C(), gap = S.b >= 1 ? 32 : 8;
      V.head(r, S, 'Diffraction', 'Spreading through a gap');
      const info = tank.draw(r, gap, S.w);
      if (info) { const s = gap === 8 ? 'gap ≈ λ: wide spreading' : 'gap = 4λ: little spreading'; r.rr(600, 140, 250, 30, 8, { fill: '#0d1118', fa: 0.88, c: c.yellow, w: 1 }); r.txt(s, 725, 155, { size: 15, sans: true, align: 'center', c: c.yellow }); r.rr(110, 140, 120, 30, 8, { fill: '#0d1118', fa: 0.88, stroke: false }); r.arrow(124, 155, 168, 155, { c: c.ink, w: 2, head: 8 }); r.txt('plane waves', 174, 155, { size: 12, sans: true, c: c.ink }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A string of length point eight zero metres, fixed at both ends, vibrates as a stationary wave with three antinodes, at a frequency of three hundred and sixty hertz.', ['Calculate the wavelength, the speed of the waves on the string, and the fundamental frequency. Pause and try.', 6], 'Three antinodes means three loops: the length is three half-wavelengths, so lambda is two thirds of point eight, point five three metres. The speed is f lambda: three sixty times point five three three, a hundred and ninety-two metres per second.', ['The fundamental has one loop, so its frequency is a third of three sixty: a hundred and twenty hertz.', 1]],
    draw(r, S) {
      const c = C(), x0 = 120, L = 360, y = 280;
      V.head(r, S, 'Exam practice', 'Three loops on a string');
      r.line(x0 - 14, y - 30, x0 - 14, y + 30, { c: c.greyB, w: 4 }); r.line(x0 + L + 14, y - 30, x0 + L + 14, y + 30, { c: c.greyB, w: 4 });
      curve(r, (x) => 50 * Math.sin((3 * Math.PI * (x - x0)) / L) * Math.cos(S.w * 7), x0, x0 + L, y, { c: c.yellow, w: 3 }); curve(r, (x) => 50 * Math.sin((3 * Math.PI * (x - x0)) / L), x0, x0 + L, y, { c: c.blueA, w: 1, a: 0.3 }); curve(r, (x) => -50 * Math.sin((3 * Math.PI * (x - x0)) / L), x0, x0 + L, y, { c: c.blueA, w: 1, a: 0.3 });
      r.arrow(x0, y + 80, x0 + L, y + 80, { c: c.greyB, w: 1.2, head: 7, both: true }); r.txt('0.80 m,  360 Hz', x0 + L / 2, y + 100, { size: 14, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(600, 140, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 626, 141, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\tfrac{3}{2}\\lambda = 0.80 \\Rightarrow \\lambda = 0.533\\ \\text{m}', 710, 220, { size: 20 });
      V.eq(r, S, 2, 'v = f\\lambda = 360 \\times 0.533 = 192\\ \\text{m s}^{-1}', 710, 285, { size: 20, dl: 2 });
      V.eq(r, S, 3, 'f_{1} = \\tfrac{360}{3} = 120\\ \\text{Hz}', 710, 360, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Superposition: where waves meet, displacements add. Two equal waves travelling in opposite directions form a stationary wave, with nodes and antinodes; adjacent nodes are half a wavelength apart.', 'Fixed ends of strings and closed ends of tubes are displacement nodes; open ends are antinodes. Microwaves reflected from a metal plate form stationary waves too.', ['Diffraction, the spreading of waves through a gap, is greatest when the gap is about one wavelength wide.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Superposition and diffraction');
      V.eq(r, S, 1, '\\text{node to node} = \\tfrac{\\lambda}{2}', 480, 190, { size: 28, box: [360, 72] });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('string, fixed ends: L = nλ/2', 480, 280, { size: 17, sans: true, align: 'center', c: c.ink, a: a2 }); r.txt('closed tube: L = λ/4, 3λ/4, …    open tube: L = λ/2, λ, …', 480, 312, { size: 17, sans: true, align: 'center', c: c.ink, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('diffraction is greatest when gap ≈ λ', 480, 390, { size: 17, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  WL.vizDef('al-stationary', {
    hook: [hook], demo: false,
    plan: ['The principle of superposition', 'How stationary waves form', 'Strings, air columns and microwaves', 'Diffraction'],
    chapters: [['Superposition', [superpos]], ['Stationary waves', [formation, compare]], ['Strings, air and microwaves', [strings, air, micro]], ['Diffraction', [diffraction]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
