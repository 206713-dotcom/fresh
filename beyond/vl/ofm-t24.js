// OFM Physics topic 24 · Wave optics (one lesson for the whole topic)
// Colours: light gold, the second wave blue, path difference and angles violet, results lime, darkness and traps rose, glass and film blue.
(function () {
  'use strict';
  const PI = Math.PI, R = PI / 180, f3 = v => (+v).toFixed(3), GLASS = 'rgba(140,200,255,.20)';
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 20 }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, at, Object.assign({ dash: [6, 6], w: 1.8 }, o));
  const seg = (x1, y1, x2, y2, col, w, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: w || 2.6, hs: 0.01 }, o);
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at, w: 2.8 }, o);
  // a moving curve made of short pieces: y(x) is an expression in t
  const curve = (x0, x1, n, y, col, o) => Array.from({ length: n }, (_, i) => { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; return seg(f3(a) * 1, y(a), f3(b) * 1, y(b), col, 3.2, Object.assign({ dur: .5 }, o)); });
  // a ray with an arrowhead part of the way along
  const ray = (pts, at, o) => { o = o || {}; const col = o.col || 'gold', w = o.w || 2.8, k = o.k || .55; return [{ t: 'path', pts, col, w, at, dur: o.dur || 1.2 }].concat(pts.slice(1).map((q, i) => { const p = pts[i]; return Math.hypot(q[0] - p[0], q[1] - p[1]) < 50 ? null : { t: 'arrow', x1: p[0] + (q[0] - p[0]) * (k - .05), y1: p[1] + (q[1] - p[1]) * (k - .05), x2: p[0] + (q[0] - p[0]) * k, y2: p[1] + (q[1] - p[1]) * k, col, w, hs: 13, at, dur: o.dur || 1.2 }; }).filter(Boolean)); };
  const box = (x, y, w, h) => `M${f3(x)} ${f3(y)}H${f3(x + w)}V${f3(y + h)}H${f3(x)}Z`;

  // colours from the spectrum: the eye's three responses (smooth fits), then to the screen
  const g1 = (l, m, a, b) => Math.exp(-.5 * ((l - m) / (l < m ? a : b)) ** 2);
  const XYZ = l => [1.056 * g1(l, 599.8, 37.9, 31) + .362 * g1(l, 442, 16, 26.7) - .065 * g1(l, 501.1, 20.4, 26.2), .821 * g1(l, 568.8, 46.9, 40.5) + .286 * g1(l, 530.9, 16.3, 31.1), 1.217 * g1(l, 437, 11.8, 36) + .681 * g1(l, 459, 26, 13.8)];
  const rgb = (X, k) => { const c = [3.2406 * X[0] - 1.5372 * X[1] - .4986 * X[2], -.9689 * X[0] + 1.8758 * X[1] + .0415 * X[2], .0557 * X[0] - .204 * X[1] + 1.057 * X[2]].map(v => Math.max(0, v * k)); return `rgb(${c.map(v => Math.round(255 * Math.min(1, v <= .0031 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055))).join(',')})`; };
  const film = nt => { const s = [0, 0, 0]; for (let l = 390; l <= 710; l += 8) { const r = Math.sin(2 * PI * nt / l) ** 2, x = XYZ(l); for (let i = 0; i < 3; i++) s[i] += x[i] * r * 8 / 107; } return rgb(s, 1); };
  const hue = l => { const x = XYZ(l), m = Math.max(...x, .25); return rgb(x, .8 / m); };
  // the soap film in its frame, for a thickness (nm) that depends on the height
  const soap = (top, bot, pw) => Array.from({ length: 76 }, (_, i) => { const u = (i + .5) / 76; return { d: box(-150, i * 5, 300, 5.6), fill: film(1.33 * (top + (bot - top) * u ** pw)) }; });

  // one wave slipping past another: the slip goes smoothly from none to a whole wave and back
  const K = 2 * PI / 180, PH = '(3.14159*(1-cos(0.36*t)))', w1 = x => `170-34*sin(${f3(K * (x - 170))})`, w2 = x => `285-34*sin(${f3(K * (x - 170))}-${PH})`, w3 = x => `430-68*cos(${PH}/2)*sin(${f3(K * (x - 170))}-${PH}/2)`;

  // two slits, drawn to scale: 90 px apart, wavelength 15 px, screen 470 px away
  const SX = 150, CY = 315, D2 = 90, LAM = 15, SCR = 620, two = y => Math.cos(PI * (Math.hypot(SCR - SX, y - CY + D2 / 2) - Math.hypot(SCR - SX, y - CY - D2 / 2)) / LAM) ** 2;
  const rings = [-1, 1].flatMap(s => Array.from({ length: 31 }, (_, i) => ({ t: 'art', x: SX, y: CY + s * D2 / 2, s: `2+((36*t+${i * LAM})-465*floor((36*t+${i * LAM})/465))`, paths: [{ d: 'M.921 -.39A1 1 0 0 1 .921 .39', col: s < 0 ? 'gold' : 'blue', w: 1.7 }], at: s < 0 ? 0 : .5, dur: .4 })));
  const strip = Array.from({ length: 100 }, (_, i) => ({ d: box(0, i * 4, 26, 4.4), fill: `rgba(245,220,162,${f3(.04 + .96 * two(117 + i * 4))})` }));
  const peak = m => CY - (SCR - SX) * Math.tan(Math.asin(m * LAM / D2));

  // a pulse meeting a boundary: P seconds a round; the echo upside down (flip = -1) or not
  const TAU = '(4.4*(t/4.4-floor(t/4.4)))';
  const pulse = (Y, flip, v1, v2, t1, at) => curve(70, 890, 82, x => x <= 480 ? `${Y}-44*exp(-((${f3((480 - x) / v1)}+${TAU}-${t1})/0.16)^2)-(${flip * 26})*exp(-((${f3((480 - x) / v1)}-${TAU}+${t1})/0.16)^2)` : `${Y}-30*exp(-((${f3((x - 480) / v2)}-${TAU}+${t1})/0.16)^2)`, 'gold', { at });

  // Newton's rings from above: dark ring number m, when the lens has been lifted by U half wavelengths
  const U = '(0.34*t)', NR = 62, nr = (m, u) => `(${NR}*sqrt(abs(${m}-${u}))*(1+sign(${m}-${u}))/2*(1+sign(7.2-${m}+${u}))/2)`;
  const TH = '(150*exp(-0.3*t))';   // the soap film getting thinner
  const DARK = '#10251f';

  // one slit: twelve strips, the top half paired with the bottom half
  const sy = i => 190 + i * 20, TH1 = 15 * R, J = '(6*(0.9*t/6-floor(0.9*t/6)))';

  // the pattern of N slits, as heights against order
  const many = (N, x0, w, y0, h) => Array.from({ length: 1001 }, (_, i) => { const u = -2.35 + 4.7 * i / 1000, s = Math.sin(PI * u); return [x0 + w * i / 1000, y0 - h * (Math.abs(s) < 1e-6 ? 1 : (Math.sin(N * PI * u) / (N * s)) ** 2)]; });
  const gx = u => 90 + 780 * (u + 2.35) / 4.7;

  // two headlights through a 4 mm pupil: Airy discs, s in units of the Rayleigh limit
  const J1 = x => { let s = 0; for (let i = 0; i < 60; i++) { const a = (i + .5) * PI / 60; s += Math.cos(a - x * Math.sin(a)); } return s / 60; }, airy = r => { const x = 3.8317 * r; return x < 1e-4 ? 1 : (2 * J1(x) / x) ** 2; };
  const discs = s => Array.from({ length: 15 }, (_, k) => { const lv = ((k + .5) / 15) ** 1.35, un = 46, q = 3; let d = ''; for (let j = -28; j <= 28; j++) { let on = null; for (let i = -147; i <= 148; i += 1.5) { const x = i / un, y = j * q / un, v = Math.hypot(Math.max(0, Math.abs(x) - s / 2), y) < 1.75 && airy(Math.hypot(x - s / 2, y)) + airy(Math.hypot(x + s / 2, y)) > lv; if (v && on == null) on = i; if (!v && on != null) { d += box(on, j * q - q / 2, i - on, q + .3); on = null; } } } return d && { d, fill: 'rgba(250,226,165,.12)' }; }).filter(Boolean);
  const twin = (x, s, at) => ({ t: 'path', w: 2.6, col: 'gold', at, pts: Array.from({ length: 121 }, (_, i) => { const u = (i / 60 - 1) * 2.9; return [x + u * 46, 446 - 62 * (airy(Math.abs(u - s / 2)) + airy(Math.abs(u + s / 2)))]; }) });

  // a polarising sheet seen at a slant: a disc with lines along its axis (a: expression or number, degrees from upright)
  const sheet = (x, a, at, o) => { const moving = typeof a === 'string', c = moving ? `cos(${a})` : f3(Math.cos(a)) * 1, s = moving ? `sin(${a})` : f3(Math.sin(a)) * 1; return [Object.assign({ t: 'art', x, y: 300, paths: [{ d: 'M0 -100A52 100 0 0 1 0 100A52 100 0 0 1 0 -100Z', fill: 'rgba(140,200,255,.17)', col: 'blue', w: 2.6 }], at }, o), ...[-1, 0, 1].map(k => { const q = k * 34, h = Math.sqrt(1 - (k * .34) ** 2) * 88; const E = (u, v, sg) => moving ? `${u}${sg}` : 0; return Object.assign(seg(`${x}+0.52*(${q}*(${c})+${f3(h)}*(${s}))`, `300+${q}*(${s})-${f3(h)}*(${c})`, `${x}+0.52*(${q}*(${c})-${f3(h)}*(${s}))`, `300+${q}*(${s})+${f3(h)}*(${c})`, 'blue', 2, { at }), o); })]; };
  const AM = '(0.7854+0.6*sin(0.8*t))';

  // the grating dial of worked example 3
  const GX = 590, GY = 478, dir = (a, r) => [GX + r * Math.cos(a), GY - r * Math.sin(a)];
  const fan = (m, r, w) => Array.from({ length: 60 }, (_, i) => { const l = 400 + 5 * i, s0 = m * l / 2000, s1 = m * (l + 5.6) / 2000; if (s1 > 1) return null; const a = Math.asin(s0), b = Math.asin(s1), p = [dir(a, r), dir(b, r), dir(b, r + w), dir(a, r + w)]; return { d: 'M' + p.map(q => q.map(f3).join(' ')).join('L') + 'Z', fill: hue(l + 2.5) }; }).filter(Boolean);

  BVL.add('ofm-t24', {
    title: 'Wave optics',
    intro: 'A soap film turns black just before it pops. To see why, you need one habit: count how far each wave has travelled, and check whether it was turned upside down. Slits, films, gratings, telescopes and sunglasses all follow.',
    chapters: [
      { t: 'The film that goes black', sub: 'Light plus light can be nothing', s: [
        { k: 'draw', h: 'Hold a soap film upright, and wait',
          n: "Dip a wire frame in soapy water, and hold it upright. Bands of colour appear. The water drains, so the top gets thinner, and the bands slide down. Then a black stripe grows from the top. There's still soap there, with light falling on it. But nothing comes back. Seconds later, it pops. So why black?",
          items: [
            { t: 'art', x: 330, y: 120, paths: soap(190, 820, 1.1), at: 0, until: 2.5 }, { t: 'art', x: 330, y: 120, paths: soap(75, 760, 1.15), at: 2.2, until: 3.6 }, { t: 'art', x: 330, y: 120, paths: soap(2, 700, 2.3), at: 3.3 },
            { t: 'path', pts: [[180, 120], [480, 120], [480, 501], [180, 501]], close: true, col: 'ink', w: 6, at: 0 }, L(330, 120, 330, 100, 'ink', 0, { w: 6 }),
            T(520, 470, 'thick at the bottom', 'dim', 2), T(520, 180, 'thin at the top', 'dim', 2), A(545, 210, 545, 440, 'dim', 2), T(565, 325, 'water drains', 'dim', 2),
            T(520, 140, 'soap, lit, and black', 'rose', 4, { px: 24 }), A(514, 142, 430, 142, 'rose', 4) ] },
        { k: 'draw', h: 'Slide one wave along another',
          n: "Light is a wave, and waves add. Here are two, with their sum below. Slide the second one along. When crests meet crests, the sum is tall: bright. Slip it by half a wavelength, and crests meet troughs. The sum is flat: dark. So everything today is one question. How far has one wave slipped behind the other?",
          items: [
            T(60, 170, 'wave 1', 'gold', 0), T(60, 285, 'wave 2', 'blue', 0), T(60, 430, 'sum', 'lime', 1),
            L(170, 170, 890, 170, 'dim', 0, { w: 1 }), L(170, 285, 890, 285, 'dim', 0, { w: 1 }), L(170, 430, 890, 430, 'dim', 1, { w: 1 }),
            ...curve(170, 890, 60, w1, 'gold', { at: 0 }), ...curve(170, 890, 60, w2, 'blue', { at: 0 }), ...curve(170, 890, 60, w3, 'lime', { at: 0 }),
            seg(395, 226, `395+180*${PH}/6.28318`, 226, 'violet', 4, { at: 0 }), { t: 'mover', x: 395, y: 136, r: 7, col: 'gold', at: 0 }, { t: 'mover', x: `395+180*${PH}/6.28318`, y: 251, r: 7, col: 'blue', at: 0 },
            T(385, 226, 'slip', 'violet', 2, { al: 'r' }),
            T(480, 520, 'slip $0, \\lambda, 2\\lambda\\ldots$ bright $\\qquad$ slip $\\tfrac12\\lambda, \\tfrac32\\lambda\\ldots$ dark', 'ink', 4, { al: 'c' }) ] },
      ] },

      { t: 'Two slits', sub: 'Measuring a wavelength with a ruler', s: [
        { k: 'draw', h: 'One light, two doors',
          n: "Two lamps won't do it: their slips jump about at random, millions of times a second. You need coherent light, with a slip that holds still. So take one wave, and give it two doors. Each slit sends out its own ripples. Where gold crests ride on blue ones, the screen is bright. In between, dark.",
          items: [
            ...rings.map(r => Object.assign(r, { at: 2.2 })), ...Array.from({ length: 5 }, (_, i) => L(40 + i * 22, 130, 40 + i * 22, 500, 'dim', 1.6, { w: 1.8 })),
            L(SX, 110, SX, CY - 52, 'ink', 2, { w: 7 }), L(SX, CY - 38, SX, CY + 38, 'ink', 2, { w: 7 }), L(SX, CY + 52, SX, 520, 'ink', 2, { w: 7 }),
            { t: 'art', x: SCR, y: 115, paths: strip, at: 4 }, { t: 'rect', x: SCR, y: 115, w: 26, h: 400, col: 'dim', lw: 1.4, at: 2 },
            { t: 'path', pts: Array.from({ length: 201 }, (_, i) => [670 + 120 * two(115 + i * 2), 115 + i * 2]), col: 'gold2', w: 3, at: 4.5, dur: 2 },
            ...[2, 1, 0, -1, -2].map(m => T(806, peak(m), `bright: $${m ? (Math.abs(m) === 1 ? '' : Math.abs(m)) + '\\lambda' : '0'}$`, 'gold', 4.8, { px: 18 })),
            T(806, (peak(0) + peak(1)) / 2, 'dark: $\\tfrac12\\lambda$', 'rose', 5, { px: 18 }) ] },
        { k: 'draw', h: 'Where does the slip come from?',
          n: "Zoom in on the slits. The screen is far away, so the two rays to one spot are almost parallel. Drop a perpendicular from the top slit. Everything after that line is the same for both. So the lower ray has gone this much further. The little triangle has the slit gap, d, as its long side, and the same angle theta. So the extra path is d sine theta.",
          items: [
            ...Array.from({ length: 3 }, (_, i) => L(70 + i * 34, 130, 70 + i * 34, 500, 'dim', 0, { w: 1.8 })),
            L(220, 110, 220, 198, 'ink', 0, { w: 8 }), L(220, 222, 220, 408, 'ink', 0, { w: 8 }), L(220, 432, 220, 520, 'ink', 0, { w: 8 }),
            ...ray([[220, 210], [220 + 640 * Math.cos(-20 * R) * .47, 210 - 640 * .47 * Math.sin(20 * R)]], 1), ...ray([[220, 420], [220 + 660 * Math.cos(20 * R), 420 - 660 * Math.sin(20 * R)]], 1),
            T(660, 180, 'both to one far spot', 'dim', 1), T(365, 228, 'the same from here on', 'gold', 3),
            dash(220, 210, 220 + 210 * Math.sin(20 * R) * Math.cos(20 * R), 420 - 210 * Math.sin(20 * R) ** 2, 'ink', 2, { w: 2.4 }),
            L(220, 420, 220 + 210 * Math.sin(20 * R) * Math.cos(20 * R), 420 - 210 * Math.sin(20 * R) ** 2, 'violet', 4, { w: 8 }),
            { t: 'brace', x1: 190, y1: 210, x2: 190, y2: 420, at: 5 }, T(176, 315, '$d$', 'ink', 5, { al: 'r', px: 24 }),
            { t: 'angle', x: 220, y: 210, r: 82, a0: -PI / 2, a1: -PI / 2 + 20 * R, col: 'violet', at: 5.5 }, T(238, 312, '$\\theta$', 'violet', 5.5, { al: 'c', px: 22 }),
            dash(220, 420, 560, 420, 'dim', 5.5), { t: 'angle', x: 220, y: 420, r: 190, a0: 0, a1: 20 * R, col: 'violet', at: 5.5 }, T(428, 387, '$\\theta$', 'violet', 5.5, { px: 22 }),
            T(300, 462, 'extra path $= d\\sin\\theta$', 'violet', 6, { px: 27 }) ] },
        { k: 'eq', h: 'From the slip to the ruler',
          lines: ['\\text{bright: } d\\sin\\theta = m\\lambda', '\\sin\\theta \\approx \\tan\\theta = \\frac yD', '\\Delta y = \\frac{\\lambda D}{d}'], box: 2, at: [0, 1, 2],
          note: 'Needs $D \\gg d$ and small angles. In water $\\lambda \\to \\lambda/n$, so the bands close up.',
          n: "Bright means the extra path is a whole number of wavelengths. On a distant screen the angle is small, so its sine is nearly y over D. So neighbouring bands are lambda D over d apart. So a length under a thousandth of a millimetre turns into one you can measure with a ruler." },
        { k: 'calc', h: 'A laser pointer and a wall', q: 'A red laser ($\\lambda = 650\\,\\text{nm}$) shines through slits $0.20\\,\\text{mm}$ apart onto a wall $3.0\\,\\text{m}$ away. Find the spacing of the bright bands, and the distance from the centre to the third dark band. What is the spacing if everything is under water ($n = 1.33$)?',
          qn: 'A red laser, six hundred and fifty nanometres, shines through slits zero point two millimetres apart, onto a wall three metres away. Find the spacing of the bright bands, and how far the third dark band is from the centre. Then, what if it is all under water?',
          steps: [
            { s: '$\\Delta y = \\dfrac{\\lambda D}{d} = \\dfrac{(650\\times10^{-9})(3.0)}{0.20\\times10^{-3}} = 9.75\\,\\text{mm}$', why: 'everything in metres first', n: 'Lambda D over d, all in metres. Nine point seven five millimetres.' },
            { s: 'Third dark band: path difference $2.5\\lambda$, not $3\\lambda$ or $3.5\\lambda$', why: 'dark at $\\tfrac12, \\tfrac32, \\tfrac52$', n: 'Count the dark ones: a half, one and a half, two and a half. So the third has a slip of two and a half wavelengths.' },
            { s: '$y = 2.5 \\times 9.75 = 24.4\\,\\text{mm}$', why: 'two and a half spacings', n: 'Two and a half spacings: twenty four point four millimetres.' },
            { s: 'Under water: $\\dfrac{9.75}{1.33} = 7.33\\,\\text{mm}$', why: 'same frequency, shorter wavelength', n: 'Water shortens the wavelength by one point three three, and the pattern shrinks with it: seven point three three.' } ] },
        { k: 'q', q: 'Each slit alone would light the centre of the screen with intensity $I_0$. With both slits open, the intensity at the centre is',
          qn: 'Each slit alone would light the centre of the screen with intensity I nought. Open both. What is the intensity at the centre?',
          o: ['$I_0$', '$\\sqrt2\\,I_0$', '$2I_0$', '$4I_0$'], c: 3, a: '$4I_0$, and $I = 4I_0\\cos^2\\dfrac{\\phi}{2}$ elsewhere, $\\phi = \\dfrac{2\\pi}{\\lambda}\\times$ extra path',
          w: ['Amplitudes add: $E_0 + E_0 = 2E_0$', 'Intensity goes as amplitude squared: $2^2 = 4$', '$2I_0$ adds intensities. That is right only on average, or for two separate lamps'],
          an: "Four. Amplitudes add to double, and intensity is amplitude squared. Two separate lamps would give two. Free energy? No. The dark bands get nothing, so the average is still two." },
        { k: 'q', q: 'A sheet of mica, $n = 1.58$ and $5.0\\,\\mu\\text{m}$ thick, covers one slit. With $\\lambda = 580\\,\\text{nm}$, the pattern moves by',
          qn: 'A sheet of mica, index one point five eight and five micrometres thick, covers one slit. The wavelength is five hundred and eighty nanometres. How far does the pattern move, and which way?',
          o: ['$5.0$ bands, towards the covered slit', '$5.0$ bands, away from it', '$8.6$ bands, towards it', '$13.6$ bands, towards it'], c: 0, a: '$\\dfrac{(n-1)t}{\\lambda} = \\dfrac{0.58 \\times 5000}{580} = 5.0$ bands, towards it',
          w: ['The sheet delays its wave by an extra optical path $(n-1)t$', 'To make the slips equal again, that wave must have a shorter walk: move towards its slit', '$13.6$ uses $nt$, forgetting the air it replaced; $8.6$ uses $t$ alone'],
          an: "Five, towards the covered slit. The mica counts as n t, but it replaced t of air, so the extra is n minus one, times t. That wave is late, so the centre moves to where it has a shorter walk." },
      ] },

      { t: 'Thin films', sub: 'Back to the black stripe', s: [
        { k: 'draw', h: 'Some echoes come back upside down',
          n: "A film sends back two waves, one from each face. But reflection has a trick. At the top, a pulse goes from air into something denser. Part of it comes back, upside down. Below, a pulse goes the other way, from dense to light. Its echo comes back the right way up. Upside down is the same as slipping half a wavelength.",
          items: [
            { t: 'rect', x: 480, y: 112, w: 420, h: 176, col: 'rgba(0,0,0,0)', fill: GLASS, at: 1 }, { t: 'rect', x: 60, y: 322, w: 420, h: 176, col: 'rgba(0,0,0,0)', fill: GLASS, at: 4 },
            L(480, 112, 480, 288, 'blue', 1, { w: 4 }), L(480, 322, 480, 498, 'blue', 4, { w: 4 }),
            T(70, 134, 'air', 'dim', 1), T(890, 134, 'film', 'blue', 1, { al: 'r' }), T(70, 344, 'film', 'blue', 4), T(890, 344, 'air', 'dim', 4, { al: 'r' }),
            ...pulse(215, -1, 260, 195, 1.7, 2), ...pulse(425, 1, 195, 260, 2.1, 4),
            T(270, 272, 'echo flipped: counts as $\\tfrac12\\lambda$', 'rose', 3, { al: 'c' }), T(270, 482, 'echo not flipped', 'lime', 5, { al: 'c' }) ] },
        { k: 'draw', h: 'Two echoes from one film',
          n: "Here's the soap film, blown up. The first echo comes off the front, flipped. The second goes through, and bounces off the back, not flipped. It has walked twice the thickness, in water, where waves are shorter. So its extra path is two n t. Now make the film thinner and thinner. The extra path goes to nothing. But the flip stays. So the echoes cancel, for every colour at once. Black.",
          items: [
            { t: 'rect', x: 60, y: 260, w: 560, h: 150, col: 'rgba(0,0,0,0)', fill: GLASS, at: 0, until: 5 }, L(60, 260, 620, 260, 'blue', 0), L(60, 410, 620, 410, 'blue', 0, { until: 5 }), T(80, 385, 'soap film, $n$', 'blue', 0, { until: 5 }),
            { t: 'brace', x1: 585, y1: 262, x2: 585, y2: 408, at: 3, until: 5 }, T(600, 335, '$t$', 'ink', 3, { px: 23, until: 5 }),
            ...ray([[150, 115], [240, 260], [330, 115]], 1, { k: .6 }), { t: 'circle', x: 240, y: 260, r: 9, fill: 'rose', col: 'rose', at: 1.4 }, T(222, 285, 'flip', 'rose', 1.4, { al: 'r' }),
            { t: 'path', pts: [[240, 260], [300, 410], [360, 260]], col: 'violet', w: 4, at: 2, until: 5 }, ...ray([[360, 260], [450, 115]], 2.5, { k: .6 }).map(q => Object.assign(q, { until: 5 })), { t: 'circle', x: 300, y: 410, r: 9, col: 'lime', w: 3, at: 2.5, until: 5 }, T(300, 438, 'no flip', 'lime', 2.5, { al: 'c', until: 5 }),
            ...[seg(60, `260+${TH}`, 620, `260+${TH}`, 'blue', 2.4), seg(240, 260, `240+0.4*${TH}`, `260+${TH}`, 'violet', 4), seg(`240+0.4*${TH}`, `260+${TH}`, `240+0.8*${TH}`, 260, 'violet', 4), seg(`240+0.8*${TH}`, 260, `330+0.8*${TH}`, 115, 'gold', 2.8), { t: 'circle', x: `240+0.4*${TH}`, y: `260+${TH}`, r: 9, col: 'lime', w: 3 }].map(q => Object.assign(q, { at: 5, dur: .1 })), T(345, 235, 'thinner and thinner', 'blue', 5.4),
            T(338, 140, 'echo 1', 'gold', 1, { until: 5 }), T(458, 140, 'echo 2', 'gold', 2.5, { until: 5 }), T(80, 325, 'same path, opposite ways up', 'ink', 7), ...[[375, 1, 'gold', 'echo 1'], [435, -1, 'violet', 'echo 2'], [490, 0, 'lime', 'sum']].flatMap(([y, q, c, n], i) => [T(80, y, n, c, 7 + i * .3), { t: 'path', pts: Array.from({ length: 121 }, (_, j) => [170 + j * 3.6, y - 20 * q * Math.sin(j * PI / 20)]), col: c, w: 3, at: 7 + i * .3 }]),
            T(660, 170, 'extra path $2nt$', 'violet', 4, { px: 24 }), T(660, 215, 'plus one flip, $\\tfrac12\\lambda$', 'rose', 4.4, { px: 24 }),
            T(660, 300, '$t \\to 0$: path $\\to 0$', 'violet', 6, { px: 22 }), T(660, 340, 'the flip remains', 'rose', 7, { px: 22 }), T(660, 395, 'all cancel: black', 'ink', 8, { px: 24 }) ] },
        { k: 'eq', h: 'The film rule',
          lines: ['\\text{one flip, bright: } 2nt = \\left(m+\\tfrac12\\right)\\lambda', '\\text{one flip, dark: } 2nt = m\\lambda', '\\text{no flips, or two: swap them}'], box: 0, at: [0, 1, 2],
          note: '$\\lambda$ is the wavelength in air. Flip: only on reflection, and only off a higher $n$.',
          n: "So count the flips first. One flip: bright when two n t is a whole number and a half of wavelengths, and dark when it's whole. No flips, or two, and the flips cancel out, so swap the two rules." },
        { k: 'calc', h: 'What colour is the film?', q: 'White light ($400$ to $700\\,\\text{nm}$) falls straight onto a soap film, $n = 1.33$, which is $320\\,\\text{nm}$ thick and has air on both sides. Which visible wavelengths come back strongly, and which are missing?',
          qn: 'White light falls straight onto a soap film three hundred and twenty nanometres thick, index one point three three. Which visible wavelengths come back strongly, and which are missing?',
          fig: [ { t: 'art', x: 745, y: 175, paths: Array.from({ length: 60 }, (_, i) => ({ d: box(-150 + i * 5, 0, 5.5, 50), fill: hue(402.5 + 5 * i) })) }, { t: 'text', x: 595, y: 245, s: '400', px: 17, al: 'c', col: 'dim' }, { t: 'text', x: 895, y: 245, s: '700 nm', px: 17, al: 'c', col: 'dim' },
            { t: 'path', pts: Array.from({ length: 121 }, (_, i) => { const l = 400 + 2.5 * i; return [595 + i * 2.5, 410 - 110 * Math.sin(2 * PI * 425.6 / l) ** 2]; }), col: 'gold', w: 3.4, step: 1 }, { t: 'line', x1: 590, y1: 410, x2: 905, y2: 410, col: 'dim', w: 1.6, step: 1 }, { t: 'text', x: 745, y: 440, s: 'sent back by the film', px: 18, al: 'c', col: 'gold', step: 1 },
            { t: 'line', x1: 762.5, y1: 225, x2: 762.5, y2: 410, col: 'lime', dash: [5, 5], w: 1.8, step: 2 }, { t: 'text', x: 772, y: 278, s: '567', px: 20, al: 'l', col: 'lime', step: 2 }, { t: 'line', x1: 620.6, y1: 225, x2: 620.6, y2: 410, col: 'rose', dash: [5, 5], w: 1.8, step: 3 }, { t: 'text', x: 628, y: 278, s: '426', px: 20, al: 'l', col: 'rose', step: 3 } ],
          steps: [
            { s: 'Front: air to film, flip. Back: film to air, no flip. One flip.', why: 'decide this before writing any formula', n: 'Flips first. The front flips, the back does not. One flip.' },
            { s: '$2nt = 2(1.33)(320) = 851\\,\\text{nm}$', why: 'there and back, in the film', n: 'Two n t is eight hundred and fifty one nanometres.' },
            { s: 'Bright: $\\lambda = \\dfrac{851}{m + \\frac12} = 1702,\\ \\mathbf{567},\\ 340\\,\\text{nm}$', why: 'only $567\\,\\text{nm}$ is visible', n: 'Bright when that is a half, or one and a half, wavelengths. Only five hundred and sixty seven is visible: yellow green.' },
            { s: 'Dark: $\\lambda = \\dfrac{851}{m} = 851,\\ \\mathbf{426}\\,\\text{nm}$', why: 'violet is missing', n: 'Dark when it is a whole number: four hundred and twenty six, violet. So white light goes in, and this patch looks yellow green.' } ] },
        { k: 'draw', h: 'A film of air: Newton\'s rings',
          n: "The film can even be air. Rest a slightly curved lens on flat glass. The gap grows outwards, so equal gaps make circles. The middle is dark, because one of the two echoes is flipped. Now lift the lens. Every ring runs inwards, and vanishes at the centre. Each one that goes means the gap has grown by half a wavelength: about three ten-thousandths of a millimetre.",
          items: [
            { t: 'rect', x: 70, y: 430, w: 370, h: 50, col: 'blue', fill: GLASS, at: 0 }, { t: 'art', x: 255, y: 428, paths: [{ d: 'M-170 -62Q0 62 170 -62L170 -110H-170Z', fill: GLASS, col: 'blue', w: 2.4 }], at: 0, until: 4 }, { t: 'art', x: 255, y: '428-2.2*t', paths: [{ d: 'M-170 -62Q0 62 170 -62L170 -110H-170Z', fill: GLASS, col: 'blue', w: 2.4 }], at: 4, dur: .1 },
            T(255, 342, 'lens', 'blue', 0, { al: 'c' }), T(255, 456, 'flat glass', 'blue', 0, { al: 'c' }), ...[140, 255, 370].map(x => A(x, 135, x, 235, 'gold', 1)), T(255, 262, 'yellow light', 'gold', 1, { al: 'c' }), A(462, 410, 462, 320, 'lime', 4, { w: 5 }), T(462, 298, 'lift', 'lime', 4, { al: 'c' }),
            { t: 'circle', x: 690, y: 305, r: 170, fill: 'rgb(238,190,84)', col: 'rgb(238,190,84)', at: 2 }, T(690, 502, 'seen from above', 'dim', 2, { al: 'c' }),
            { t: 'circle', x: 690, y: 305, r: 19, fill: DARK, col: DARK, at: 2, until: 4 }, ...[1, 2, 3, 4, 5, 6, 7].map(m => ({ t: 'circle', x: 690, y: 305, r: NR * Math.sqrt(m), col: DARK, w: 15 / Math.sqrt(m), at: 2, until: 4 })),
            ...Array.from({ length: 16 }, (_, i) => ({ t: 'circle', x: 690, y: 305, r: nr(i, U), col: DARK, w: 7, at: 4, dur: .2 })),
            T(255, 506, 'dark rings: $r_m = \\sqrt{m\\lambda R}$', 'lime', 3, { al: 'c', px: 22 }) ] },
        { k: 'q', q: 'Glass ($n = 1.50$) is given a coating with $n = 1.25$ so that light of wavelength $500\\,\\text{nm}$ is not reflected. The thinnest coating that works is',
          qn: 'Glass, index one point five, gets a coating of index one point two five, so that light of five hundred nanometres is not reflected. What is the thinnest coating that works?',
          o: ['$83\\,\\text{nm}$', '$100\\,\\text{nm}$', '$125\\,\\text{nm}$', '$200\\,\\text{nm}$'], c: 1, a: '$t = \\dfrac{\\lambda}{4n} = \\dfrac{500}{4(1.25)} = 100\\,\\text{nm}$',
          w: ['Air to coating: flip. Coating to glass: flip. Two flips cancel', 'So dark needs $2nt = \\tfrac12\\lambda$', '$200$ counts one flip, $125$ forgets $n$, $83$ uses the index of the glass'],
          an: "A hundred. Each step is into something denser, so both faces flip, and the flips cancel. Dark then needs half a wavelength there and back: lambda over four n. Two hundred counts only one flip." },
      ] },

      { t: 'One slit', sub: 'A single door makes stripes too', s: [
        { k: 'draw', h: 'Pair them off',
          n: "Now close one slit. You still get bands! One slit is a whole row of sources. Split it in half, and pair each strip in the top half with the one exactly half a slit below it. Tilt until the two edges differ by one full wavelength. Then every pair differs by half a wavelength. Each pair cancels. So a sine theta equals lambda is the first dark place.",
          items: [
            L(250, 110, 250, 178, 'ink', 0, { w: 8 }), L(250, 422, 250, 520, 'ink', 0, { w: 8 }),
            ...Array.from({ length: 12 }, (_, i) => ({ t: 'circle', x: 250, y: sy(i), r: 5.5, fill: i < 6 ? 'gold' : 'blue', col: i < 6 ? 'gold' : 'blue', at: 2 })),
            { t: 'brace', x1: 212, y1: 180, x2: 212, y2: 420, at: 0.5 }, T(196, 300, '$a$', 'ink', 0.5, { al: 'r', px: 24 }), T(120, 240, 'top half', 'gold', 3, { al: 'c' }), T(120, 360, 'bottom half', 'blue', 3, { al: 'c' }),
            ...Array.from({ length: 12 }, (_, i) => L(258, sy(i) - 8 * Math.tan(TH1), 560, sy(i) - 310 * Math.tan(TH1), i < 6 ? 'gold' : 'blue', 4, { w: 1.4 })),
            dash(250, 180, 250 + 240 * Math.sin(TH1) * Math.cos(TH1), 420 - 240 * Math.sin(TH1) ** 2, 'ink', 4), L(250, 420, 250 + 240 * Math.sin(TH1) * Math.cos(TH1), 420 - 240 * Math.sin(TH1) ** 2, 'violet', 4.5, { w: 7 }), T(290, 440, 'edge to edge: $a\\sin\\theta = \\lambda$', 'violet', 4.5),
            { t: 'circle', x: 250, y: `190+20*floor(${J})`, r: 13, col: 'rose', w: 3.4, at: 3 }, { t: 'circle', x: 250, y: `310+20*floor(${J})`, r: 13, col: 'rose', w: 3.4, at: 3 },
            T(600, 200, 'each pair: $\\dfrac a2\\sin\\theta = \\dfrac\\lambda2$', 'rose', 5, { px: 21 }), T(600, 270, 'so each pair cancels', 'rose', 6, { px: 23 }), T(600, 350, 'dark: $a\\sin\\theta = m\\lambda$', 'lime', 7, { px: 25 }), T(600, 390, '$m = 1, 2, 3\\ldots$ but not $0$', 'lime', 7, { px: 20 }) ] },
        { k: 'draw', h: 'Squeeze it, and it spreads',
          n: "Here is the light on the screen. A tall middle, twice as wide as the rest, and faint side bands. The first one has under five percent of the brightness. Now make the slit half as wide. The pattern gets twice as wide, and lower. Squeeze light, and it spreads. With two real slits you see both at once: fine bands, living under this broad hump.",
          items: [
            { t: 'graph', x: 90, y: 130, w: 780, h: 320, xr: [-3, 3], yr: [0, 1.05], fns: [{ f: '(sin(pi*x)/(pi*x))^2', col: 'gold', w: 3.6 }], at: 0, dur: 1.8 },
            { t: 'graph', x: 90, y: 130, w: 780, h: 320, xr: [-3, 3], yr: [0, 1.05], fns: [{ f: '0.25*(sin(pi*x/2)/(pi*x/2))^2', col: 'blue', w: 3.6 }], at: 3, dur: 1.8 },
            T(885, 478, '$y$', 'ink', 0), T(492, 122, 'brightness', 'ink', 0), ...[-2, -1, 1, 2].map(m => T(480 + 130 * m, 474, `$${m < 0 ? '-' : ''}${Math.abs(m) === 2 ? 2 : ''}\\lambda D/a$`, 'dim', 0, { al: 'c', px: 18 })),
            { t: 'brace', x1: 350, y1: 503, x2: 610, y2: 503, col: 'gold', at: 1 }, T(624, 503, 'middle: $2\\lambda D/a$', 'gold', 1), T(660, 408, '$4.7\\%$', 'gold', 2, { al: 'c', px: 18 }), T(560, 200, 'slit $a$', 'gold', 0), T(650, 300, 'slit $\\tfrac12 a$: twice as wide,', 'blue', 4), T(650, 330, 'a quarter as bright', 'blue', 5) ] },
        { k: 'q', q: 'Light of wavelength $500\\,\\text{nm}$ passes through one slit $0.10\\,\\text{mm}$ wide. On a screen $2.0\\,\\text{m}$ away, the bright middle band is',
          qn: 'Light of five hundred nanometres passes through one slit, a tenth of a millimetre wide. How wide is the middle band, on a screen two metres away?',
          o: ['$5.0\\,\\text{mm}$', '$10\\,\\text{mm}$', '$20\\,\\text{mm}$', '$24\\,\\text{mm}$'], c: 2, a: '$\\dfrac{2\\lambda D}{a} = \\dfrac{2(500\\times10^{-9})(2.0)}{1.0\\times10^{-4}} = 20\\,\\text{mm}$',
          w: ['Dark at $\\lambda D/a = 10\\,\\text{mm}$ on each side of the centre', '$10$ is only half the band, from the middle to the first dark place', '$24$ uses $1.22$, which belongs to round holes'],
          an: "Twenty. The first dark places are ten millimetres either side, so the band between them is twenty. Twenty four borrows a factor of one point two two, which is for round holes. We'll meet it soon." },
        { k: 'tip', warn: true, h: 'Two formulas that look the same', wrong: '$a\\sin\\theta = m\\lambda$ gives the bright places, like $d\\sin\\theta = m\\lambda$.', strikeAt: 1,
          p: 'Between slits, $d\\sin\\theta = m\\lambda$ is bright: whole waves in step. Across one slit, $a\\sin\\theta = m\\lambda$ is dark: everything pairs off. If $d = 3a$, band $3$ lands on a dark place and is missing.',
          n: "The same shape, and the opposite meaning. Between two slits, a whole wavelength means bright. Across one slit, it means everything pairs off: dark. And if d is three times a, the third band lands exactly on a dark place, and goes missing." },
      ] },

      { t: 'Many slits, small eyes', sub: 'Gratings, and the limit of seeing', s: [
        { k: 'draw', h: 'More slits, sharper lines',
          n: "Two slits give soft, blurry bands. Use six, same spacing. The peaks stay put, but get thinner. Use forty. Now they're needles. Why? Step slightly off a peak, and with many slits somebody out there is always half a wave behind you, ready to cancel you. That's a grating. Each colour gets its own sharp line, so white light becomes a spectrum.",
          items: [
            { t: 'path', pts: many(2, 90, 780, 440, 270), col: 'gold', w: 3.4, at: 0, until: 1.3, dur: 2 }, { t: 'path', pts: many(6, 90, 780, 440, 270), col: 'gold', w: 3.4, at: 1.3, until: 3.2, dur: 2 }, { t: 'path', pts: many(40, 90, 780, 440, 270), col: 'gold', w: 2.8, at: 3.2, dur: 2 },
            L(80, 440, 890, 440, 'axis', 0, { w: 2 }), T(890, 130, '$2$ slits', 'ink', 0, { al: 'r', px: 26, until: 1.3 }), T(890, 130, '$6$ slits', 'ink', 1.5, { al: 'r', px: 26, until: 3.2 }), T(890, 130, '$40$ slits', 'ink', 3.4, { al: 'r', px: 26 }),
            ...[-2, -1, 0, 1, 2].map(m => T(gx(m), 464, `$${m}$`, 'dim', 0, { al: 'c' })), T(480, 502, 'order $m$, at $d\\sin\\theta = m\\lambda$', 'lime', 0, { al: 'c', px: 23 }), T(60, 120, 'brightness', 'dim', 0, { px: 18 }) ] },
        { k: 'calc', h: 'Spectra that collide', q: 'White light ($400$ to $700\\,\\text{nm}$) falls straight on a grating with $500$ lines per millimetre. How many complete spectra are there on each side, and at what angle does the third order start to spill over the second?',
          qn: 'White light, four hundred to seven hundred nanometres, falls straight on a grating with five hundred lines per millimetre. How many complete spectra are there on each side? And at what angle does the third order start to spill over the second?',
          fig: [ { t: 'line', x1: GX, y1: 455, x2: GX, y2: 500, col: 'blue', w: 6 }, { t: 'arrow', x1: 562, y1: GY, x2: 586, y2: GY, col: 'ink', w: 2.6 }, { t: 'line', x1: GX, y1: GY, x2: 930, y2: GY, col: 'dim', dash: [5, 6], w: 1.6 }, { t: 'text', x: 905, y: 500, s: '$0^\\circ$', al: 'c', px: 18, col: 'dim' },
            { t: 'art', x: 0, y: 0, paths: fan(1, 226, 26), step: 1 }, { t: 'art', x: 0, y: 0, paths: fan(2, 226, 26), step: 1 }, { t: 'art', x: 0, y: 0, paths: fan(3, 262, 26), step: 2 },
            { t: 'text', x: dir(16 * R, 196)[0], y: dir(16 * R, 196)[1], s: '1st', al: 'c', px: 19, step: 1 }, { t: 'text', x: dir(29 * R, 192)[0], y: dir(29 * R, 192)[1], s: '2nd', al: 'c', px: 19, step: 1 }, { t: 'text', x: dir(58 * R, 314)[0], y: dir(58 * R, 314)[1], s: '3rd', al: 'c', px: 19, step: 2 },
            { t: 'line', x1: GX, y1: GY, x2: dir(36.87 * R, 312)[0], y2: dir(36.87 * R, 312)[1], col: 'violet', dash: [6, 5], w: 2.4, step: 3 }, { t: 'text', x: dir(36.87 * R, 316)[0] + 4, y: dir(36.87 * R, 318)[1] - 8, s: '$36.9^\\circ$', col: 'violet', al: 'c', px: 20, step: 3 } ],
          steps: [
            { s: '$d = \\dfrac{1\\,\\text{mm}}{500} = 2000\\,\\text{nm}$, so $\\sin\\theta = \\dfrac{m\\lambda}{2000}$', why: 'put $d$ and $\\lambda$ in the same unit', n: 'The spacing is two thousand nanometres, so sine theta is m lambda over two thousand.' },
            { s: '1st: $11.5^\\circ$ to $20.5^\\circ$. 2nd: $23.6^\\circ$ to $44.4^\\circ$.', why: 'violet to red', n: 'First order: eleven point five degrees to twenty point five. Second: twenty three point six to forty four point four. Both complete.' },
            { s: '3rd, red: $\\dfrac{3 \\times 700}{2000} > 1$, impossible. So $2$ complete spectra.', why: 'sine cannot pass $1$: always round down', n: 'In third order, red would need a sine above one. So it is cut short, and only two are complete.' },
            { s: '3rd starts at $\\sin\\theta = \\dfrac{3 \\times 400}{2000}$: $\\theta = 36.9^\\circ$', why: 'there it lands on $600\\,\\text{nm}$ of the 2nd', n: 'Its violet starts at thirty six point nine degrees, well inside the second order. It lands on top of orange light, six hundred nanometres. That happens with any grating.' } ] },
        { k: 'draw', h: 'How far away is that car?',
          n: "Your pupil is an opening too, so every distant light reaches you as a small disc, never a point. Here are two headlights, one point four metres apart. At three kilometres, two lamps. At sixteen, one blur. The limit comes when the middle of one disc sits on the first dark ring of the other: theta is one point two two lambda over D. For a four millimetre pupil, that's eight point three kilometres.",
          items: [
            ...[[185, 8.345 / 3, '3 km', 1.6], [480, 1, '8.3 km', 3], [775, 8.345 / 16, '16 km', 2.5]].flatMap(([x, s, n, at]) => [{ t: 'art', x, y: 240, paths: discs(s), at }, twin(x, s, at + .2), L(x - 134, 446, x + 134, 446, 'dim', at, { w: 1.4 }), T(x, 132, n, 'ink', at, { al: 'c', px: 23 })]),
            T(185, 472, 'two', 'lime', 1.8, { al: 'c' }), T(480, 472, 'just two', 'gold', 3.3, { al: 'c' }), T(775, 472, 'one blur', 'rose', 2.7, { al: 'c' }),
            T(480, 510, 'limit: $\\theta_{\\min} = 1.22\\lambda/D$', 'lime', 3.8, { al: 'c', px: 23 }) ] },
      ] },

      { t: 'Which way light shakes', sub: 'Polarisation', s: [
        { k: 'draw', h: 'Add a filter, get more light',
          n: "Light shakes sideways, and lamps shake it in every direction. A polaroid sheet passes only the part along its axis. Half the light gets through. Put a second sheet across it, and nothing does. Now slip a third one between them, tilted. Light comes back! Each sheet keeps the part along its own axis, so the middle one hands the last one something it can pass. Turn it, and watch. Best at forty five degrees: an eighth of the lamp's light.",
          items: [
            { t: 'circle', x: 95, y: 300, r: 24, fill: 'gold', col: 'gold2', at: 1 }, ...[0, 45, 90, 135].map(a => ({ t: 'arrow', x1: 180 - 42 * Math.cos(a * R) * .6, y1: 300 + 42 * Math.sin(a * R), x2: 180 + 42 * Math.cos(a * R) * .6, y2: 300 - 42 * Math.sin(a * R), col: 'gold', w: 2.4, hs: 9, at: 1 })), T(180, 430, '$I_0$', 'gold', 1, { al: 'c', px: 23 }),
            ...sheet(280, 0, 2), L(375, 236, 375, 364, 'gold', 3, { w: 5 }), T(375, 430, '$\\tfrac12 I_0$', 'gold', 3, { al: 'c', px: 23 }),
            ...sheet(730, PI / 2, 4), T(850, 300, 'dark', 'rose', 4.5, { al: 'c', px: 23, until: 6 }),
            ...sheet(505, AM, 5), seg(`620+0.6*64*cos(${AM})*sin(${AM})`, `300-64*cos(${AM})*cos(${AM})`, `620-0.6*64*cos(${AM})*sin(${AM})`, `300+64*cos(${AM})*cos(${AM})`, 'gold', 5, { at: 5.6 }), T(620, 430, '$\\tfrac12 I_0\\cos^2\\alpha$', 'gold', 7, { al: 'c', px: 21 }),
            seg(`850-0.9*64*cos(${AM})*sin(${AM})`, 300, `850+0.9*64*cos(${AM})*sin(${AM})`, 300, 'gold', 5, { at: 6 }), T(850, 430, '$\\tfrac18 I_0$ at $45^\\circ$', 'gold', 8, { al: 'c', px: 21 }),
            T(280, 168, 'axis up', 'blue', 2, { al: 'c' }), T(505, 168, 'tilted by $\\alpha$', 'blue', 5, { al: 'c' }), T(730, 168, 'axis across', 'blue', 4, { al: 'c' }), T(480, 502, 'already polarised: $I = I_0\\cos^2\\theta \\qquad$ straight from a lamp: $\\tfrac12 I_0$', 'lime', 8, { al: 'c', px: 21 }) ] },
        { k: 'q', q: 'Light from a lamp, intensity $I_0$, meets three sheets. The second is at $30^\\circ$ to the first, and the third at $90^\\circ$ to the first. The intensity that gets out is',
          qn: 'Light from a lamp, intensity I nought, meets three sheets. The second is at thirty degrees to the first. The third is at ninety degrees to the first. How much gets out?',
          o: ['$0$', '$\\tfrac{3}{32}I_0$', '$\\tfrac18 I_0$', '$\\tfrac{3}{16}I_0$'], c: 1, a: '$\\tfrac12 I_0 \\times \\cos^2 30^\\circ \\times \\cos^2 60^\\circ = \\tfrac{3}{32}I_0$',
          w: ['Lamp light is halved by the first sheet', 'Then $30^\\circ$, then $90^\\circ - 30^\\circ = 60^\\circ$: always the angle from the sheet before', '$\\tfrac3{16}$ forgets the half, $\\tfrac18$ is the answer for $45^\\circ$'],
          an: "Three thirty-seconds. A half, then three quarters, then a quarter, since the last angle is sixty, measured from the sheet before. Three sixteenths forgets that lamp light is halved first." },
        { k: 'draw', h: 'Why sunglasses work on a lake',
          n: "You can get polarised light free, off water. The electrons in the water shake, and send the reflected ray. But no electron radiates along its own line of shaking. So when the reflected and bent rays are at right angles, one direction is missing. What's left shakes flat, along the surface. That happens when tan theta is n: fifty three degrees for water. Polaroid sunglasses pass only upright light, and the glare is gone.",
          items: [
            { t: 'rect', x: 60, y: 330, w: 560, h: 180, col: 'rgba(0,0,0,0)', fill: 'rgba(140,200,255,.2)', at: 0 }, L(60, 330, 620, 330, 'blue', 0), T(80, 486, 'water', 'blue', 0), dash(330, 120, 330, 500, 'dim', 0),
            ...ray([[330 - 250 * Math.sin(53.06 * R), 330 - 250 * Math.cos(53.06 * R)], [330, 330]], 0), ...ray([[330, 330], [330 + 270 * Math.sin(53.06 * R), 330 - 270 * Math.cos(53.06 * R)]], 1, { k: .7 }), ...ray([[330, 330], [330 + 180 * Math.sin(36.94 * R), 330 + 180 * Math.cos(36.94 * R)]], 1, { k: .7, col: 'gold2' }),
            { t: 'path', pts: [[330 + 26 * Math.sin(53.06 * R), 330 - 26 * Math.cos(53.06 * R)], [330 + 26 * (Math.sin(53.06 * R) + Math.sin(36.94 * R)), 330 + 26 * (Math.cos(36.94 * R) - Math.cos(53.06 * R))], [330 + 26 * Math.sin(36.94 * R), 330 + 26 * Math.cos(36.94 * R)]], col: 'rose', w: 2.4, at: 3 }, T(372, 342, '$90^\\circ$', 'rose', 3, { px: 20 }),
            { t: 'angle', x: 330, y: 330, r: 62, a0: PI / 2, a1: PI / 2 + 53.06 * R, col: 'violet', at: 5 }, T(292, 250, '$\\theta_B$', 'violet', 5, { al: 'c', px: 22 }),
            ...[.42, .58, .86].map(k => ({ t: 'sym', x: 330 + 270 * k * Math.sin(53.06 * R), y: 330 - 270 * k * Math.cos(53.06 * R), s: 'out', r: 9, col: 'lime', at: 4 })), T(570, 160, 'shakes flat', 'lime', 4, { px: 23 }),
            T(660, 250, '$\\tan\\theta_B = \\dfrac{n_2}{n_1}$', 'lime', 5, { px: 24 }), T(660, 310, '$\\theta_B = 53.1^\\circ$', 'violet', 5.5, { px: 24 }),
            { t: 'art', x: 760, y: 420, paths: [{ d: 'M-95 -24H-12Q-14 30 -52 30Q-92 30 -95 -24Z', fill: 'rgba(15,30,40,.9)', col: 'ink', w: 3 }, { d: 'M95 -24H12Q14 30 52 30Q92 30 95 -24Z', fill: 'rgba(15,30,40,.9)', col: 'ink', w: 3 }, { d: 'M-12 -18Q0 -28 12 -18', col: 'ink', w: 4 }, ...[-72, -52, -32, 32, 52, 72].map(x => ({ d: `M${x} -16V${Math.abs(x) === 52 ? 22 : 12}`, col: 'blue', w: 2 }))], at: 6 }, T(760, 476, 'axes upright', 'blue', 6, { al: 'c' }) ] },
      ] },

      { t: 'Exam practice', sub: 'A hair between two sheets of glass', s: [
        { k: 'tip', oly: true, h: 'Lloyd\'s mirror, and lines too close to split',
          p: 'A source just above a mirror interferes with its own reflection, as if with a second slit. Where the mirror meets the screen both paths are equal, yet it is dark: the flip. A grating of $N$ lines splits $\\lambda$ from $\\lambda + \\Delta\\lambda$ if $\\dfrac{\\lambda}{\\Delta\\lambda} \\le mN$.',
          n: "Olympiad corner. Put a source just above a mirror, and it interferes with its own reflection. At the mirror's edge the paths are equal, yet it's dark. That's the flip, caught in the act. And a grating with N lines can split two close wavelengths if lambda over the gap is at most m N. Sodium's two yellows need about a thousand lines." },
        { k: 'tip', h: 'Say these to get the marks',
          p: 'Coherent: same frequency and a constant phase difference. Young: state $D \\gg d$ and small $\\theta$. Films: name which face gives the phase change of $\\pi$, and why (higher $n$).',
          n: "Exam words. Coherent means the same frequency, and a constant phase difference, not in phase. With slits, state that D is much bigger than d. With films, say which face gives the phase change of pi, and why." },
        { k: 'xq', ctx: 'Two flat glass plates $6.0\\,\\text{cm}$ long touch along one edge. A hair holds them apart at the other edge, leaving a thin wedge of air. Yellow light, $\\lambda = 590\\,\\text{nm}$, shines straight down. Seen from above, the dark bands are $0.50\\,\\text{mm}$ apart.',
          ctxn: 'Two flat glass plates, six centimetres long, touch along one edge. A hair holds the other edge apart. Yellow light of five hundred and ninety nanometres shines straight down. The dark bands are half a millimetre apart.',
          fig: [ { t: 'path', pts: [[560, 452], [800, 452], [800, 470], [560, 470]], close: true, col: 'blue', fill: GLASS, w: 2.2 }, { t: 'path', pts: [[560, 451], [800, 416], [798, 398], [558, 433]], close: true, col: 'blue', fill: GLASS, w: 2.2 }, { t: 'circle', x: 783, y: 435, r: 14, fill: 'gold', col: 'gold2' }, { t: 'text', x: 808, y: 435, s: 'hair', px: 18, col: 'gold' }, { t: 'brace', x1: 560, y1: 490, x2: 800, y2: 490 }, { t: 'text', x: 680, y: 512, s: '$6.0\\,\\text{cm}$', al: 'c', px: 18 } ],
          parts: [
            { q: 'Explain why it is dark along the edge where the plates touch.', qn: 'Explain why it is dark where the plates touch.', m: 3,
              a: ['B1 The gap is zero there, so there is no path difference', 'B1 Light reflected at the lower face (air to glass, higher $n$) has a phase change of $\\pi$; at the upper face it has none', 'B1 The two waves are in antiphase and cancel'],
              an: 'No gap, so no path difference. The lower face, air to glass, gives a phase change of pi, and the upper face gives none. So the waves are exactly out of step, and cancel. One mark for each.' },
            { q: 'Find the thickness of the hair.', qn: 'Find the thickness of the hair.', m: 3,
              a: ['M1 From one dark band to the next the gap grows by $\\dfrac\\lambda2$', 'M1 Number of spacings $= \\dfrac{60}{0.50} = 120$', 'A1 $h = 120 \\times \\dfrac{590}{2}\\,\\text{nm} = 3.5\\times10^{-5}\\,\\text{m}$'], w: 'Using $\\lambda$ per band gives double.',
              an: 'Each band means the gap has grown by half a wavelength, because the light crosses it twice. There are a hundred and twenty spacings. So the hair is a hundred and twenty times two hundred and ninety five nanometres: thirty five micrometres.' },
            { q: 'Water ($n = 1.33$) fills the wedge. Find the new spacing.', qn: 'Water fills the wedge. Find the new spacing of the bands.', m: 2,
              a: ['M1 Each band now needs $2n\\,\\Delta t = \\lambda$', 'A1 Spacing $= \\dfrac{0.50}{1.33} = 0.38\\,\\text{mm}$'],
              an: 'In water the wavelength is shorter, so the bands close up by one point three three: zero point three eight millimetres. And the edge stays dark, because glass is still denser than water.' } ] },
        { k: 'sum', p: ['Two slits: bright at $d\\sin\\theta = m\\lambda$, spacing $\\lambda D/d$, peak $4I_0$', 'Films: count flips, then $2nt$', 'One slit: dark at $a\\sin\\theta = m\\lambda$, middle band $2\\lambda D/a$', 'Grating: same angles, sharp lines; round an order down', 'Seeing: $\\theta = 1.22\\lambda/D$. Polaroid: $\\tfrac12$, then $\\cos^2\\theta$'],
          n: "So, back to the soap. The stripe is black because the two echoes have no distance between them, and one is upside down. Everything else was the same two questions. How much further did this wave go? And did it get flipped? Now go and make a bubble, and watch the top." },
      ] },
    ],
  });
})();
