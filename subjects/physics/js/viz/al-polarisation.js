/* Twistor visual lecture — Cambridge 9702 7.4–7.5: electromagnetic waves and the spectrum; polarisation and Malus's law. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2, DEG = Math.PI / 180;

  /* a polarising filter seen face-on: a disc with its transmission axis at angle th from the vertical */
  const filter = (r, x, y, R, th, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, cx = r.ctx, ux = Math.sin(th), uy = -Math.cos(th);
    r.circle(x, y, R, { fill: '#1c2430', fa: 0.85, c: c.greyB, w: 2, a });
    cx.save(); cx.beginPath(); cx.arc(x, y, R - 2, 0, TAU); cx.clip();
    const nx = Math.cos(th), ny = Math.sin(th);   /* hatching parallel to the axis u, stepped along the normal n */
    for (let k = -R; k <= R; k += 9) r.line(x + nx * k - ux * R, y + ny * k - uy * R, x + nx * k + ux * R, y + ny * k + uy * R, { c: c.greyB, w: 1, a: 0.35 * a });
    cx.restore();
    r.line(x - ux * (R + 10), y - uy * (R + 10), x + ux * (R + 10), y + uy * (R + 10), { c: o.c || c.yellow, w: 2.5, a });
  };

  /* wavelength (nm) → an approximate display colour */
  const spec = (nm) => { const s = [[400, [140, 80, 255]], [440, [60, 90, 255]], [490, [40, 200, 230]], [530, [70, 220, 90]], [580, [250, 230, 60]], [620, [255, 140, 40]], [700, [230, 30, 30]]]; for (let i = 0; i < s.length - 1; i++) if (nm <= s[i + 1][0]) { const f = (nm - s[i][0]) / (s[i + 1][0] - s[i][0]), q = s[i][1].map((v, j) => Math.round(lerp(v, s[i + 1][1][j], f))); return `rgb(${q[0]},${q[1]},${q[2]})`; } return 'rgb(230,30,30)'; };

  const hook = {
    say: ['Shine light through a polarising filter, then through a second one. Turn the second filter, and the light fades, until at ninety degrees almost nothing gets through, although each filter on its own looks clear.', ['This works only because light is a transverse wave. This lecture places light in the electromagnetic spectrum, and explains polarisation and the law for how much light gets through.', 1]],
    draw(r, S) {
      const c = C(), th = (S.w * 0.5) % TAU, I = Math.cos(th) ** 2;
      V.head(r, S, 'Light and polarisation · 9702 7.4–7.5', 'Two filters, one turning');
      r.rect(60, 262, 220, 36, { fill: c.yellow, fa: 0.35, stroke: false }); r.rect(280, 262, 220, 36, { fill: c.yellow, fa: 0.35 * 0.5, stroke: false }); r.rect(500, 262, 380, 36, { fill: c.yellow, fa: 0.35 * 0.5 * I, stroke: false });
      filter(r, 280, 280, 80, 0); filter(r, 500, 280, 80, th, { c: c.green });
      r.txt('unpolarised', 140, 240, { size: 13, sans: true, align: 'center', c: c.greyB }); r.txt('polarised', 390, 240, { size: 13, sans: true, align: 'center', c: c.greyB });
      r.txt(`angle between axes ${Math.round((((th / DEG) % 360) + 360) % 360)}°`, 500, 390, { size: 14, sans: true, align: 'center', c: c.green }); r.txt(`second filter passes ${(I * 100).toFixed(0)}%`, 720, 240, { size: 15, sans: true, align: 'center', c: c.yellow });
    }
  };

  /* the electromagnetic spectrum on a logarithmic wavelength axis */
  const spectrum = {
    say: ['Light is one member of a family: electromagnetic waves. They are all transverse, and in a vacuum they all travel at the same speed, c, three point oh oh times ten to the eight metres per second.', 'They differ only in wavelength, over an enormous range, so we use a logarithmic scale: each step is a factor of ten. Gamma rays around ten to the minus twelve metres; X-rays around ten to the minus ten; ultraviolet; visible light; infrared; microwaves around a centimetre; radio waves from metres to kilometres.', ['Visible light is the narrow sliver from about four hundred nanometres, violet, to seven hundred nanometres, red. Because c equals f lambda for all of them, short wavelength means high frequency.', 1]],
    draw(r, S) {
      const c = C(), X = (lg) => 80 + ((lg + 14) / 18) * 800, y = 230, a1 = S.at(1, 0.6);
      V.head(r, S, 'The electromagnetic spectrum', 'Same speed c, different wavelengths');
      V.eq(r, S, 0, 'c = f\\lambda = 3.00 \\times 10^{8}\\ \\text{m s}^{-1}', 480, 150, { size: 22 });
      const bands = [['γ-rays', -14, -11, c.purple], ['X-rays', -11, -8, c.blue], ['UV', -8, -6.4, c.purpleA], ['IR', -6.15, -3, c.red], ['microwaves', -3, -1, c.orange], ['radio', -1, 4, c.gold]];
      bands.forEach(([n, l0, l1, col], i) => { const a = a1 * S.at(1, 0.4, 0.4 * i); if (a <= 0) return; r.rect(X(l0), y, X(l1) - X(l0), 40, { fill: col, fa: 0.35, c: col, w: 1, a }); r.txt(n, (X(l0) + X(l1)) / 2, y + 20, { size: 13, sans: true, align: 'center', c: c.ink, a }); });
      if (a1 > 0) for (let nm = 400; nm <= 700; nm += 10) { const lg = Math.log10(nm * 1e-9); r.rect(X(lg), y, (X(Math.log10((nm + 10) * 1e-9)) - X(lg)) + 0.5, 40, { fill: spec(nm), fa: 1, stroke: false, a: a1 }); }
      r.line(80, y + 52, 880, y + 52, { c: c.greyB, w: 1.5 }); for (let lg = -14; lg <= 4; lg += 2) { r.line(X(lg), y + 48, X(lg), y + 56, { c: c.greyB, w: 1.5 }); r.txt(`10${lg < 0 ? '⁻' : ''}${String(Math.abs(lg)).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')}`, X(lg), y + 72, { size: 13, sans: true, align: 'center', c: c.greyB }); }
      r.txt('λ / m', 900, y + 54, { size: 13, sans: true, c: c.greyB }); r.txt('higher f →', 120, y + 100, { size: 13, sans: true, c: c.greyB }); r.txt('← lower f', 840, y + 100, { size: 13, sans: true, align: 'right', c: c.greyB });
      const a2 = S.at(2, 0.6);
      if (a2 > 0) { const xv = X(-6.3), y2 = 390; r.line(xv, y + 40, 280, y2, { c: c.greyB, w: 1, dash: [3, 4], a: a2 }); r.line(xv, y + 40, 680, y2, { c: c.greyB, w: 1, dash: [3, 4], a: a2 }); for (let i = 0; i < 400; i++) { const nm = 400 + (300 * i) / 400; r.rect(280 + i, y2, 1.2, 26, { fill: spec(nm), fa: 1, stroke: false, a: a2 }); } r.txt('400 nm', 280, y2 + 44, { size: 13, sans: true, align: 'center', c: c.ink, a: a2 }); r.txt('700 nm', 680, y2 + 44, { size: 13, sans: true, align: 'center', c: c.ink, a: a2 }); r.txt('visible', 480, y2 + 44, { size: 13, sans: true, align: 'center', c: c.ink, a: a2 }); }
    }
  };

  /* a transverse electromagnetic wave: electric and magnetic fields at right angles, both across the direction of travel */
  const em = {
    say: ['What is waving in an electromagnetic wave? An electric field and a magnetic field, oscillating in phase, at right angles to each other and both at right angles to the direction the wave travels.', ['Because the oscillations are across the direction of travel, electromagnetic waves are transverse, and the direction of the electric field oscillation defines the wave’s plane of polarisation.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, y0 = 290, L = 260, k = TAU / L, w = TAU / 2.6, dx = -0.55, dy = 0.38;
      V.head(r, S, 'An electromagnetic wave', 'Two fields, both transverse');
      r.arrow(80, y0, 890, y0, { c: c.greyB, w: 1.5, head: 10 }); r.txt('direction of travel', 830, y0 + 64, { size: 13, sans: true, align: 'center', c: c.greyB });
      const E = [], B = []; for (let x = 100; x <= 860; x += 4) { const s = Math.sin(k * (x - 100) - w * t); E.push([x, y0 - 90 * s]); B.push([x + dx * 90 * s, y0 + dy * 90 * s]); }
      for (let x = 100; x <= 860; x += 20) { const s = Math.sin(k * (x - 100) - w * t); r.line(x, y0, x, y0 - 90 * s, { c: c.yellow, w: 1.2, a: 0.6 }); r.line(x, y0, x + dx * 90 * s, y0 + dy * 90 * s, { c: c.blue, w: 1.2, a: 0.6 }); }
      r.poly(E, { c: c.yellow, w: 2.5 }); r.poly(B, { c: c.blue, w: 2.5 });
      r.txt('E (electric field)', 110, 170, { size: 14, sans: true, c: c.yellow }); r.txt('B (magnetic field)', 110, 410, { size: 14, sans: true, c: c.blue });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('plane of polarisation: the plane of the E oscillation', 560, 440, { size: 14, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  /* polarisation: unpolarised light has E in all transverse directions; a filter passes one */
  const polar = {
    say: ['Light from a lamp or the Sun is unpolarised: its electric field oscillates in every direction at right angles to the direction of travel, changing randomly.', 'A polarising filter only lets through the component of the oscillation along its transmission axis. What emerges is plane-polarised: oscillating in one plane only. On average, half the intensity of unpolarised light gets through.', ['Only transverse waves can be polarised. Sound, a longitudinal wave, oscillates along its direction of travel: there is no sideways direction for a filter to select, so sound cannot be polarised.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
      V.head(r, S, 'Polarisation', 'Selecting one direction of oscillation');
      [160, 270].forEach((x, j) => { for (let i = 0; i < 8; i++) { const an = (i / 8) * Math.PI + rnd(i + j * 9 + Math.floor(t * 3)) * 0.4, s = Math.sin(t * 9 + i * 1.3); r.arrow(x - 40 * Math.sin(an) * s, 280 + 40 * Math.cos(an) * s, x + 40 * Math.sin(an) * s, 280 - 40 * Math.cos(an) * s, { c: c.yellow, w: 1.6, head: 6, a: 0.7 }); } });
      r.txt('unpolarised', 215, 360, { size: 14, sans: true, align: 'center', c: c.greyB });
      filter(r, 400, 280, 70, 0, { a: S.at(1, 0.6) });
      const a1 = S.at(1, 0.6); if (a1 > 0) { [560, 680].forEach((x) => { const s = Math.sin(t * 9 + x); r.arrow(x, 280 + 40 * s, x, 280 - 40 * s, { c: c.yellow, w: 2, head: 7, a: a1 }); }); r.txt('plane-polarised', 620, 360, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); r.txt('I = ½ I₀ (on average)', 620, 390, { size: 14, sans: true, align: 'center', c: c.yellow, a: a1 }); }
      r.line(80, 280, 880, 280, { c: c.greyD, w: 1, dash: [4, 6] });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('sound is longitudinal: it cannot be polarised', 480, 440, { size: 15, sans: true, align: 'center', c: c.red, a: a2 });
    }
  };

  /* Malus's law: only the component along the analyser's axis passes; intensity ∝ amplitude² */
  const malus = {
    say: ['Plane-polarised light, amplitude A zero, meets a second filter, the analyser, whose axis is at an angle theta to the plane of polarisation. Split the oscillation into components: along the axis, A zero cos theta, which passes; and across it, which is absorbed.', 'Intensity is proportional to amplitude squared, so the transmitted intensity is I zero cos squared theta: Malus’s law.', ['At zero degrees everything passes; at forty-five degrees, half; at ninety degrees, nothing. And turning the analyser through a full circle gives two maxima and two zeros.', 1]],
    draw(r, S) {
      const c = C(), th = S.b >= 1 ? (S.since(1) * 0.45) % TAU : 0.6, X = 240, Y = 280, A = 120, ux = Math.sin(th), uy = -Math.cos(th), comp = A * Math.cos(th);
      V.head(r, S, 'Malus’s law', 'I = I₀ cos²θ');
      filter(r, X, Y, 150, th, { c: c.green });
      r.arrow(X, Y + A, X, Y - A, { c: c.yellow, w: 3, head: 11, both: true }); r.txt('A₀', X - 24, Y - A + 8, { size: 15, c: c.yellow });
      r.arrow(X - ux * comp, Y - uy * comp, X + ux * comp, Y + uy * comp, { c: c.green, w: 4, head: 12, both: Math.abs(comp) > 14 }); r.line(X, Y - A, X + ux * comp, Y + uy * comp, { c: c.greyB, w: 1, dash: [3, 4] });
      r.txt('A₀ cos θ passes', X + 160, 140, { size: 14, sans: true, c: c.green });
      const G = V.graph(r, { x: 520, y: 430, w: 380, h: 200, xr: [0, 360], yr: [0, 1.1], xt: 90, yt: 0.5, xl: 'θ / °', yl: 'I / I₀', grid: true }), a1 = S.at(1, 0.6); G.draw(a1);
      if (a1 > 0) { const d = ((th / DEG) % 360 + 360) % 360; G.curve((x) => Math.cos(x * DEG) ** 2, 0, 360, { c: c.yellow, w: 2.5, a: a1 }); G.dot(d, Math.cos(th) ** 2, { r: 6, c: c.green, a: a1 }); r.txt(`θ = ${d.toFixed(0)}°   I = ${(Math.cos(th) ** 2).toFixed(2)} I₀`, 710, 196, { size: 15, sans: true, align: 'center', c: c.green, a: a1 }); }
      V.eq(r, S, 1, 'I = I_{0}\\cos^{2}\\theta', 710, 150, { size: 26, c: WL.C.yellow });
    }
  };

  const exam = {
    say: ['An exam-style question. Unpolarised light of intensity eighty watts per square metre passes through two polarising filters whose transmission axes are at thirty degrees to each other.', ['Calculate the intensity of the light that emerges. Pause and try.', 6], 'The first filter polarises the light and halves its intensity: forty watts per square metre.', ['The second filter is at thirty degrees, so Malus’s law gives forty times cos squared thirty: thirty watts per square metre.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Two polarising filters');
      r.rect(60, 262, 140, 36, { fill: c.yellow, fa: 0.4, stroke: false }); r.rect(200, 262, 170, 36, { fill: c.yellow, fa: 0.2, stroke: false }); r.rect(370, 262, 140, 36, { fill: c.yellow, fa: 0.15, stroke: false }); filter(r, 200, 280, 60, 0); filter(r, 370, 280, 60, 30 * DEG, { c: c.green });
      r.txt('80 W m⁻²', 120, 240, { size: 13, sans: true, align: 'center', c: c.ink }); r.txt('30°', 370, 360, { size: 14, sans: true, align: 'center', c: c.green });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(600, 140, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 626, 141, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'I_{1} = \\tfrac{1}{2} \\times 80 = 40\\ \\text{W m}^{-2}', 720, 230, { size: 22 });
      V.eq(r, S, 3, 'I_{2} = 40\\cos^{2}30^{\\circ} = 30\\ \\text{W m}^{-2}', 720, 320, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Electromagnetic waves are transverse, and all travel at c in a vacuum. In order of increasing wavelength: gamma rays, X-rays, ultraviolet, visible light from four hundred to seven hundred nanometres, infrared, microwaves, radio waves.', 'Only transverse waves can be polarised. A polariser halves the intensity of unpolarised light.', ['For plane-polarised light through an analyser at angle theta, I equals I zero cos squared theta.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'EM waves and polarisation');
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('γ  ·  X  ·  UV  ·  visible (400–700 nm)  ·  IR  ·  microwaves  ·  radio', 480, 180, { size: 17, sans: true, align: 'center', c: c.ink, a: a1 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('only transverse waves can be polarised;  unpolarised → ½ I₀', 480, 250, { size: 17, sans: true, align: 'center', c: c.greyB, a: a2 });
      V.eq(r, S, 3, 'I = I_{0}\\cos^{2}\\theta', 480, 340, { size: 32, box: [320, 80] });
    }
  };

  WL.vizDef('al-polarisation', {
    hook: [hook], demo: false,
    plan: ['The electromagnetic spectrum', 'Electromagnetic waves are transverse', 'Polarisation', 'Malus’s law'],
    chapters: [['Electromagnetic waves', [spectrum, em]], ['Polarisation', [polar, malus]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
