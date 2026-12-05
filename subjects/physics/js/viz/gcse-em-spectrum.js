/* Twistor visual lecture — Cambridge IGCSE 0625 3.2.4 Dispersion of light, 3.3 Electromagnetic spectrum. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;
  const RAINBOW = [['red', '#ff4b4b'], ['orange', '#ff9a3c'], ['yellow', '#ffe14d'], ['green', '#5fd35f'], ['blue', '#4aa3ff'], ['indigo', '#6a5cff'], ['violet', '#b45cff']];
  const REG = [['radio', '#c98bff', '> 0.1 m'], ['microwaves', '#8e9bff', '1 mm – 0.1 m'], ['infrared', '#ff6b6b', '700 nm – 1 mm'], ['visible', 'rainbow', '400 – 700 nm'], ['ultraviolet', '#9b7bff', '10 – 400 nm'], ['X-rays', '#7fd3ff', '0.01 – 10 nm'], ['gamma', '#7dffb0', '< 0.01 nm']];

  /* a triangular prism with apex up; white light enters the left face and fans out */
  const prism = (r, S, x, y, s, a = 1, spread = 1, L = 330) => {
    const c = C(), A = [x, y - s * 0.75], B = [x - s * 0.65, y + s * 0.45], D = [x + s * 0.65, y + s * 0.45];
    r.poly([A, B, D], { c: c.blueA, w: 2, close: true, fill: c.blueE, fa: 0.35, a });
    const P = [lerp(A[0], B[0], 0.5), lerp(A[1], B[1], 0.5)], Q = [lerp(A[0], D[0], 0.55), lerp(A[1], D[1], 0.55)];
    r.line(P[0] - 260, P[1] + 70, P[0], P[1], { c: '#ffffff', w: 4, a });
    r.poly([P, [Q[0], Q[1] - 6], [Q[0], Q[1] + 6]], { fill: '#ffffff', fa: 0.25, stroke: false, close: true, a });
    RAINBOW.forEach(([n, col], i) => { const ang = (0.18 + i * 0.045) * spread; r.line(Q[0], Q[1] - 6 + i * 2, Q[0] + L * Math.cos(ang), Q[1] + L * Math.sin(ang), { c: col, w: 3, a }); });
    return Q;
  };

  const hook = {
    say: ['Send a narrow beam of white light into a glass prism.', 'It comes out as a fan of colours: red, orange, yellow, green, blue, indigo, violet. The prism has not added the colours. White light was a mixture of them all along.', ['Splitting light into its colours is called dispersion, and it is the first glimpse of a much bigger family of waves: the electromagnetic spectrum.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Light and the EM spectrum · 0625 3.2.4, 3.3', 'White light is a mixture');
      const Q = prism(r, S, 400, 290, 220, 1, S.at(1, 1.2));
      const a1 = S.at(1, 0.6, 1); if (a1 > 0) RAINBOW.forEach(([n, col], i) => { const ang = 0.18 + i * 0.045; r.txt(n, Q[0] + 345 * Math.cos(ang), Q[1] + 345 * Math.sin(ang) + i * 2, { size: 13, sans: true, c: col, a: a1 }); });
    }
  };

  const dispersion = {
    say: ['Why does a prism spread the colours? Each colour travels at a slightly different speed in glass, so each is refracted by a slightly different amount.', 'Violet light slows down most and bends most. Red light slows down least and bends least.', 'The colours always come in the same order: red, orange, yellow, green, blue, indigo, violet. In that order the frequency increases and the wavelength decreases. Red has the longest wavelength, about seven hundred nanometres; violet the shortest, about four hundred.', ['Light of one single frequency, one pure colour, is called monochromatic. A laser gives nearly monochromatic light.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Dispersion', 'Each colour refracts differently');
      prism(r, S, 300, 280, 200, 1, 1, 200);
      const a2 = S.at(2, 0.6);
      if (a2 > 0) RAINBOW.forEach(([n, col], i) => { const x = 640 + i * 38, lam = lerp(700, 400, i / 6), pts = []; for (let k = 0; k <= 40; k++) pts.push([x - 12 + 24 * Math.sin((k / 40) * Math.PI * 2 * (700 / lam) * 1.4 + S.w * 2) * 0.5, 160 + k * 5]); r.poly(pts, { c: col, w: 2, a: a2 * S.at(2, 0.4, i * 0.2) }); r.txt(`${lam.toFixed(0)}`, x, 380, { size: 11, sans: true, align: 'center', c: col, a: a2 }); });
      if (a2 > 0) { r.txt('wavelength / nm', 754, 404, { size: 13, sans: true, align: 'center', c: c.greyB, a: a2 }); r.arrow(640, 432, 870, 432, { c: c.yellow, w: 2, head: 9, a: a2 }); r.txt('frequency increases →', 754, 452, { size: 13, sans: true, align: 'center', c: c.yellow, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('monochromatic = one frequency', 330, 440, { size: 15, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  const band = (r, y, h, a = 1) => {
    const c = C(), x0 = 60, W = 840, w = W / 7;
    REG.forEach(([n, col], i) => { const x = x0 + i * w; if (col === 'rainbow') RAINBOW.forEach(([, cc], j) => r.rect(x + (j * w) / 7, y, w / 7 + 0.5, h, { fill: cc, fa: 0.85, stroke: false, a })); else r.rect(x, y, w, h, { fill: col, fa: 0.35, stroke: false, a }); r.txt(n, x + w / 2, y + h / 2, { size: 13, sans: true, align: 'center', c: col === 'rainbow' ? '#0c0e12' : c.ink, a }); });
    r.rect(x0, y, W, h, { c: c.greyB, w: 1.5, a });
    return { x0, w };
  };

  const spectrum = {
    say: ['Visible light is only a tiny part of the electromagnetic spectrum.', ['In order of increasing frequency and decreasing wavelength: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays.', 4], 'Radio waves can be kilometres long; gamma rays are smaller than an atom. Yet they are all the same kind of wave: transverse electric and magnetic vibrations that need no medium.', ['And in a vacuum they all travel at exactly the same speed: three times ten to the eight metres per second, the speed of light.', 1]],
    draw(r, S) {
      const c = C(), y = 250, h = 46, t = S.w;
      V.head(r, S, 'The electromagnetic spectrum', 'One family, seven regions');
      const B = band(r, y, h, S.at(1, 0.8));
      const pts = []; for (let k = 0; k <= 1200; k++) { const u = k / 1200, x = 60 + u * 840, ph = (Math.exp(u * 3.4) - 1) * 4.2; pts.push([x, 180 - 28 * Math.sin(ph * Math.PI - t * 3)]); } r.poly(pts, { c: c.yellow, w: 1.6, a: S.at(0, 0.8) });
      const a1 = S.at(1, 0.6); if (a1 > 0) { REG.forEach(([n, col, wl], i) => r.txt(wl, B.x0 + i * B.w + B.w / 2, y + h + 18, { size: 11, sans: true, align: 'center', c: c.greyB, a: a1 })); r.arrow(60, 352, 900, 352, { c: c.red, w: 2, head: 9, a: a1 }); r.txt('frequency increases, wavelength decreases', 480, 372, { size: 14, sans: true, align: 'center', c: c.red, a: a1 }); }
      V.eq(r, S, 3, 'c = 3.0 \\times 10^8\\ \\text{m/s in a vacuum}', 480, 425, { size: 22, box: [420, 48], bc: WL.C.green });
    }
  };

  const USES = [['broadcasting radio and TV', 'astronomy', 'RFID tags'], ['satellite TV', 'mobile phones', 'microwave ovens'], ['remote controls', 'thermal imaging', 'grills, alarms, fibres'], ['vision', 'photography', 'illumination'], ['security marking', 'detecting fake notes', 'sterilising water'], ['medical scanning', 'airport security'], ['sterilising food and equipment', 'detecting and treating cancer']];
  const uses = {
    say: ['Each region has its own uses.', 'Radio waves carry radio and television broadcasts, let astronomers study distant galaxies, and read RFID tags. Microwaves carry satellite television and mobile phone signals, and heat food in microwave ovens.', 'Infrared is used in grills, remote controls, intruder alarms, thermal imaging cameras and optical fibres. Visible light lets us see, take photographs and light our homes.', ['Ultraviolet makes security marks glow and shows up fake banknotes, and it sterilises water. X-rays scan bodies and luggage, and gamma rays sterilise food and medical equipment, and help detect and treat cancer.', 1]],
    draw(r, S) {
      const c = C(), y = 130, h = 40;
      V.head(r, S, 'Uses of electromagnetic waves', 'From radio to gamma');
      const B = band(r, y, h);
      USES.forEach((L, i) => { const k = i < 2 ? 1 : i < 4 ? 2 : 3, a = S.at(k, 0.5, (i % 2) * 1.2); if (a <= 0) return; L.forEach((u, j) => { const words = u.split(' '), mid = Math.ceil(words.length / 2), lines = u.length > 16 ? [words.slice(0, mid).join(' '), words.slice(mid).join(' ')] : [u]; lines.forEach((ln, q) => r.txt(ln, B.x0 + i * B.w + B.w / 2, y + h + 36 + j * 58 + q * 17, { size: 12, sans: true, align: 'center', c: c.ink, a })); }); });
    }
  };

  const dangers = {
    say: ['Electromagnetic waves carry energy, and too much can harm living cells.', 'Microwaves can heat the water inside body cells. Infrared can burn the skin.', 'Ultraviolet damages the surface cells of the skin and the eyes, and can lead to skin cancer and eye conditions.', ['X-rays and gamma rays are ionising: they can damage cells and cause mutations in their DNA, which may lead to cancer. That is why radiographers stand behind shields, and exposure is kept as short as possible.', 1]],
    draw(r, S) {
      const c = C(), y = 150, h = 40;
      V.head(r, S, 'Dangers', 'Energy that can harm cells');
      const B = band(r, y, h);
      [[1, 1, 'heat cells internally'], [2, 1, 'skin burns'], [4, 2, 'skin cancer, eye damage'], [5, 3, 'mutations, cancer'], [6, 3, 'mutations, cancer']].forEach(([i, k, txt]) => { const a = S.at(k, 0.6, i === 2 ? 1.2 : i === 6 ? 0.6 : 0); if (a <= 0) return; const x = B.x0 + i * B.w + B.w / 2; r.arrow(x, y + h + 60, x, y + h + 8, { c: c.red, w: 2.5, head: 10, a }); const ws = txt.split(' '), m = Math.ceil(ws.length / 2); [ws.slice(0, m).join(' '), ws.slice(m).join(' ')].forEach((ln, q) => r.txt(ln, x, y + h + 80 + q * 17, { size: 13, sans: true, align: 'center', c: c.red, a })); });
      const a3 = S.at(3, 0.6, 1.5); if (a3 > 0) r.txt('higher frequency → more energy per wave → more dangerous', 480, 430, { size: 15, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  const sats = {
    say: ['Microwaves pass straight through the atmosphere, so they are used to communicate with satellites.', 'A geostationary satellite orbits above the equator once every twenty-four hours, so it stays above the same point on the Earth. Dishes can point at it all the time: it carries satellite television and some satellite phones.', 'Low orbit satellites are much closer and move quickly across the sky. Some satellite phones use them, handing calls from one satellite to the next.', ['On the ground, mobile phones and wireless internet use microwaves, which pass through walls and need only short aerials; Bluetooth uses radio waves; and optical fibres carry visible light and infrared for cable television and broadband.', 1]],
    draw(r, S) {
      const c = C(), E = [360, 300], Re = 70, t = S.w;
      V.head(r, S, 'Communication', 'Microwaves to satellites');
      r.circle(E[0], E[1], Re, { c: c.blue, w: 2, fill: '#163449', fa: 1 }); const sp = t * 0.25; r.line(E[0] + Re * Math.cos(sp), E[1] + Re * Math.sin(sp), E[0] - Re * Math.cos(sp), E[1] - Re * Math.sin(sp), { c: c.blueA, w: 1, a: 0.4 });
      const a1 = S.at(1, 0.6); if (a1 > 0) { const Rg = 200, ang = sp - 0.6, sx = E[0] + Rg * Math.cos(ang), sy = E[1] + Rg * Math.sin(ang), gx = E[0] + Re * Math.cos(ang), gy = E[1] + Re * Math.sin(ang); r.circle(E[0], E[1], Rg, { c: c.dim, w: 1, dash: [4, 6], a: a1 }); r.rect(sx - 8, sy - 6, 16, 12, { c: c.yellow, w: 2, fill: c.yellow, fa: 0.6, a: a1 }); r.line(gx, gy, sx, sy, { c: c.purpleA, w: 2, dash: [5, 4], a: a1 }); r.txt('geostationary', sx + 14, sy - 10, { size: 13, sans: true, c: c.yellow, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { const Rl = 100; [0, 2.1, 4.2].forEach((o) => { const ang = t * 1.3 + o; r.dot(E[0] + Rl * Math.cos(ang), E[1] + Rl * Math.sin(ang), { r: 5, c: c.green, a: a2 }); }); r.circle(E[0], E[1], Rl, { c: c.green, w: 1, dash: [3, 5], a: a2 * 0.6 }); r.txt('low orbit', E[0] + 108, E[1] + 70, { size: 13, sans: true, c: c.green, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) [['mobile phones, Wi-Fi', 'microwaves'], ['Bluetooth', 'radio waves'], ['cable TV, broadband', 'optical fibres: light, IR']].forEach(([k, v], i) => { r.txt(k, 640, 220 + i * 56, { size: 16, c: c.ink, a: a3 }); r.txt(v, 640, 242 + i * 56, { size: 14, sans: true, c: c.purpleA, a: a3 }); });
    }
  };

  const digital = {
    say: ['Signals can be sent in two forms. An analogue signal varies continuously, like the sound wave it carries. A digital signal has only two values: on and off, one and zero.', ['Over long distances every signal weakens and picks up noise. Amplifying an analogue signal amplifies the noise with it.', 3], ['A digital signal can be regenerated: anything above the middle line is clearly a one, anything below a zero, so the noise is removed completely. Digital signals can also carry far more data each second, which is why sound and pictures are now sent digitally.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, noise = (x, k) => 6 * Math.sin(x * 0.9 + k) + 4 * Math.sin(x * 2.3 + 2 * k) + 3 * Math.sin(x * 5.1 + k * 0.7), nz = S.at(1, 1.2), regen = S.at(2, 1);
      V.head(r, S, 'Analogue and digital', 'Why digital signals travel further');
      const an = (x) => 30 * Math.sin(x / 26) + 14 * Math.sin(x / 9), bits = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1], dg = (x) => (bits[Math.floor(x / 34) % bits.length] ? 28 : -28);
      [[215, 'analogue', an, c.blue], [370, 'digital', dg, c.green]].forEach(([y0, n, f, col], k) => {
        r.txt(n, 70, y0 - 50, { size: 16, c: col });
        const pts = []; for (let x = 0; x <= 400; x += 2) pts.push([90 + x, y0 - f(x)]); r.poly(pts, { c: col, w: 2.4 });
        const p2 = []; for (let x = 0; x <= 400; x += 2) { let v = f(x) * 0.9 + nz * noise(x, k * 3 + t * 0.4); if (k === 1 && regen > 0.5) v = f(x); p2.push([500 + x, y0 - v]); } r.poly(p2, { c: k === 1 && regen > 0.5 ? c.green : col, w: 2.2 });
        r.arrow(440, y0, 490, y0, { c: c.greyB, w: 2, head: 9 }); if (k === 1) r.line(500, y0, 900, y0, { c: c.dim, w: 1, dash: [4, 5] });
      });
      if (nz > 0) r.txt('after a long distance: noise added', 700, 136, { size: 14, sans: true, align: 'center', c: c.red, a: nz });
      if (regen > 0) r.txt('regenerated: noise removed', 700, 445, { size: 15, sans: true, align: 'center', c: c.green, a: regen });
    }
  };

  const exam = {
    say: ['An exam-style question. A radio station broadcasts at a frequency of ninety-eight megahertz. A mobile phone uses microwaves of frequency one point eight gigahertz.', ['Find the wavelength of each, using the speed of light, three times ten to the eight metres per second. Pause and try.', 6], 'For the radio station: lambda equals c over f: three times ten to the eight, divided by ninety-eight times ten to the six. That is three point one metres.', ['For the phone: three times ten to the eight divided by one point eight times ten to the nine: zero point one seven metres, seventeen centimetres. Higher frequency, shorter wavelength, as the spectrum says.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Wavelengths from frequencies');
      V.readout(r, 90, 150, [['radio station', '98', 'MHz', c.purpleA], ['mobile phone', '1.8', 'GHz', c.blue], ['speed of light', '3.0 × 10⁸', 'm/s', c.ink]], { w: 320, a: S.at(0, 0.6) });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 300, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 301, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\lambda = \\frac{c}{f} = \\frac{3.0 \\times 10^8}{98 \\times 10^6} = 3.1\\ \\text{m}', 680, 190, { size: 22 });
      V.eq(r, S, 3, '\\lambda = \\frac{3.0 \\times 10^8}{1.8 \\times 10^9} = 0.17\\ \\text{m}', 680, 290, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A prism disperses white light into seven colours, from red, with the longest wavelength, to violet, with the shortest.', 'The electromagnetic spectrum: radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma, all at three times ten to the eight metres per second in a vacuum.', ['Each region has its uses and its dangers. Higher frequencies carry more energy and do more harm. Digital signals can be regenerated, so they travel further with less noise.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Light and the EM spectrum');
      const a1 = S.at(1, 0.6); if (a1 > 0) RAINBOW.forEach(([n, col], i) => r.rect(90 + i * 40, 150, 40, 30, { fill: col, fa: 0.9, stroke: false, a: a1 }));
      const a2 = S.at(2, 0.6); if (a2 > 0) band(r, 240, 44, a2);
      V.eq(r, S, 2, 'c = f\\lambda = 3.0 \\times 10^8\\ \\text{m/s}', 480, 340, { size: 24 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('higher frequency → more energy → more harm', 480, 410, { size: 16, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  WL.vizDef('gcse-em-spectrum', {
    hook: [hook], demo: false,
    plan: ['Dispersion of white light', 'The seven regions of the electromagnetic spectrum', 'Their uses and their dangers', 'Satellites, and analogue and digital signals'],
    chapters: [['Dispersion', [dispersion]], ['The spectrum', [spectrum, uses]], ['Dangers', [dangers]], ['Communication', [sats, digital]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
