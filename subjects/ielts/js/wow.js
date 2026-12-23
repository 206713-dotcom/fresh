/* Fresh IELTS: the picture that fills the first screen (Linze, 23 December 2026: "like wowwww"). The band scale as nine great steps rising out of
   the sea to a university under a huge moon. A student climbs to the band saved in the band calculator, and to any step that is tapped or dragged to;
   each step climbed lights its lamp, and band 9 sets off the fireworks. The tower clock tells the real time.
   The still parts are drawn once as SVG, one picture for each depth, then painted on one canvas about 30 times a second with what moves, only while
   the picture is on the screen. World units: 1600 across on a wide screen, the horizon at y 662, the bottom at y 950.
     IELTSWow.start(host, band) -> { to(band) }   the student walks there */
(function (root) {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const R = (x, y, w, h, f, m = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${m}/>`, P = (d, f, m = '') => `<path d="${d}" fill="${f}" ${m}/>`, C = (x, y, r, f, m = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${m}/>`, S = (d, c, w, m = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${m}/>`;
  const G = (id, a, b, x = 0, y = 1) => `<linearGradient id="§${id}" x1="0" y1="0" x2="${x}" y2="${y}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  let seed = 9; const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (seed - 1) / 2147483646 * (b - a); };

  /* ---------- the steps ---------- */
  const SX = 584, DX = 74, DY = 50, SY = 912, SEA = 662, BX = -44, BY = -23, tread = k => SY - DY * k, stepX = k => SX + DX * (k - 1), END = stepX(10);
  const MOON = { x: 965, y: 418, r: 190 };

  /* ---------- the still parts, back to front ---------- */
  // the far shore: hills, and a line of places where the test can take you (a clock tower, sails, a tall mast, a wheel, a bridge)
  function farS() {
    seed = 5; let s = `<defs>${G('h1', '#4f9f8f', '#8fbf9a')}${G('h2', '#1f6f6b', '#3b8a7c')}</defs>`;
    s += P('M-1400 662V622Q-1180 566 -960 606T-560 596T-180 612T140 590T470 606T760 584T1040 600T1400 572T1900 600V662z', 'url(#§h1)', 'opacity=".7"');
    const D = '#17605f', L = '#2f8379'; let c = '';
    for (let x = -1350; x < 720; x += rnd(12, 26)) { const h = rnd(10, 34), w = rnd(9, 20); if (x > 30 && x < 660 || x < -120) c += R(x, 660 - h, w, h + 4, D) + R(x, 660 - h, w * .3, h + 4, L); }
    c += R(86, 598, 11, 64, D) + R(86, 598, 4, 64, L) + P('M84 599l7.500 -17 7.500 17z', D) + C(91.500, 607, 3.200, '#ffe2a0');                          // clock tower
    c += [[214, 40, 30], [234, 34, 26], [254, 28, 21], [270, 20, 14]].map(([x, h, w]) => P(`M${x} 662q2 -${h} ${w} -${h}q-4 ${h * .6} -2 ${h}z`, D) + P(`M${x} 662q2 -${h} ${w} -${h}q-${w * .7} ${h * .3} -${w * .7} ${h}z`, L)).join('') + R(204, 656, 100, 7, D);   // sails
    c += R(402, 570, 4, 92, D) + P('M398 590h12l-2 7h-8z', D) + S('M404 556v16', D, 1.800);                                                     // mast
    c += S('M520 662l12 -32 12 32', D, 2.600) + C(532, 624, 27, 'none', `stroke="${D}" stroke-width="2.600"`) + Array.from({ length: 12 }, (_, i) => { const a = i / 12 * TAU, x = 532 + Math.cos(a) * 27, y = 624 + Math.sin(a) * 27; return S(`M532 624L${x.toFixed(1)} ${y.toFixed(1)}`, D, .8) + C(x.toFixed(1), y.toFixed(1), 2.200, '#ffd98a'); }).join('');   // wheel
    c += S('M-90 662V604M10 662V604', D, 4) + S('M-160 640Q-110 634 -90 606Q-40 656 10 606Q30 634 80 640', D, 1.800) + S('M-170 647H84', D, 3) + Array.from({ length: 14 }, (_, i) => S(`M${-84 + i * 7} ${640 - Math.abs(i - 6.500) * 3.400}V647`, D, .8)).join('');   // bridge
    s += c + P('M-1400 664V646Q-1000 628 -700 648T-200 650T300 652T700 640T1100 642T1900 634V664z', 'url(#§h2)');
    for (let i = 0; i < 90; i++) { const x = rnd(-1300, 760), y = rnd(638, 658); s += R(x.toFixed(1), y.toFixed(1), 2.200, 2.600, ['#ffd98a', '#ffedbd', '#ffb861'][i % 3], `opacity="${rnd(.5, 1).toFixed(2)}"`); }
    return s;
  }

  // the rock the university stands on, its terraces and lit arches, then the hall, the dome and the clock tower
  const CLOCK = { x: 1322, y: 258, r: 25 };
  let GLOW = '';
  const lit = (d, m = '') => { GLOW += P(d, '#ffd27a', m); return P(d, '#ffc65f', m); };
  function cityS() {
    seed = 21; GLOW = ''; let s = `<defs>${G('k1', '#17706a', '#0a3f40')}${G('k2', '#0e5552', '#083436')}${G('w1', '#fff6dd', '#ecd3a0')}${G('w2', '#d8b981', '#a88956')}${G('d1', '#9fdcc8', '#3f9e8d')}${G('d2', '#2f8a7d', '#1b6560')}</defs>`;
    const y0 = tread(9);
    /* rock and terraces */
    s += P(`M${END - 4} ${y0}H1800V980H${END - 4}z`, 'url(#§k1)') + P(`M1440 ${y0}H1800V980H1440z`, 'url(#§k2)', 'opacity=".55"');
    for (let j = 0; j < 9; j++) for (let i = 0; i < 18; i++) if (rnd() < .42) { const x = END + 8 + i * 32 + (j % 2) * 15, y = y0 + 52 + j * 52; s += R(x, y, 24, 3, '#083a3b', 'opacity=".5" rx="1.500"'); }
    s += R(END - 4, y0, 600, 11, '#f2dcae') + R(END - 4, y0 + 11, 600, 7, '#0a3b3c') + R(END + 40, 640, 560, 9, '#d9c08c') + R(END + 40, 649, 560, 6, '#083637') + P(`M${END + 40} 640l-26 -14v10l26 13z`, '#0a3b3c');
    const arch = (x, y, w, h) => { const r = w / 2; return `M${x} ${y}v-${h - r}a${r} ${r} 0 0 1 ${w} 0v${h - r}z`; };
    for (let i = 0; i < 7; i++) { const x = END + 44 + i * 62; s += P(arch(x - 5, 604, 48, 92), '#083637') + lit(arch(x, 604, 38, 84), 'opacity=".92"') + R(x + 17.500, 522, 3, 82, '#7a5a26') + R(x, 562, 38, 3, '#7a5a26'); }
    for (let i = 0; i < 6; i++) { const x = END + 66 + i * 76; s += P(arch(x - 6, 800, 62, 122), '#07302f') + P(arch(x, 800, 50, 114), '#0c4b49') + (i % 2 ? '' : lit(arch(x + 12, 800, 26, 70), 'opacity=".85"')); }
    /* balustrade along the top */
    s += R(END + 6, y0 - 30, 600, 6, '#fff0cc'); for (let x = END + 10; x < 1800; x += 15) s += P(`M${x} ${y0 - 24}q5 12 0 24h7q-5 -12 0 -24z`, '#e2c78f');
    /* dome behind the hall */
    s += R(1468, 236, 116, 80, 'url(#§w2)') + R(1468, 236, 40, 80, '#fff0cc') + [0, 1, 2, 3, 4].map(i => P(arch(1476 + i * 22, 306, 12, 46), '#ffc65f')).join('') + P('M1458 240a68 74 0 0 1 136 0z', 'url(#§d2)') + P('M1458 240a68 74 0 0 1 60 -73q-28 26 -26 73z', 'url(#§d1)') + S('M1506 238q2 -46 20 -70M1546 238q-2 -46 -20 -70', '#1b6560', 2.400) + R(1454, 236, 144, 8, '#fdeecb') + R(1517, 140, 18, 28, 'url(#§w2)') + R(1517, 140, 7, 28, '#fff6dd') + P('M1513 141q13 -20 26 0z', '#3f9e8d') + S('M1526 131v-20', '#f2dcae', 2.600) + C(1526, 108, 5.500, '#ffc65f');
    /* the hall: steps, columns, pediment */
    s += R(1392, 300, 300, 132, '#c9a86c') + R(1392, 300, 300, 14, '#a4834b');
    for (let i = 0; i < 9; i++) { const x = 1414 + i * 34; s += lit(arch(x + 3, 426, 12, 88), 'opacity=".9"'); }
    for (let i = 0; i < 9; i++) { const x = 1398 + i * 34; s += R(x, 308, 16, 118, 'url(#§w2)') + R(x, 308, 7, 118, '#fff6dd') + R(x - 3, 304, 22, 6, '#fdeecb') + R(x - 3, 424, 22, 7, '#fdeecb'); }
    s += R(1382, 288, 320, 17, '#fdeecb') + R(1382, 299, 320, 6, '#cbab6e') + P('M1378 290L1534 226L1690 290z', '#dcbf87') + P('M1378 290L1534 226V236L1408 290z', '#fff8e4') + P('M1422 284L1534 240L1646 284z', '#c5a263') + C(1534, 266, 10, '#fff0cc') + C(1534, 266, 5, '#a4834b') + R(1384, 430, 320, 10, '#fdeecb') + R(1376, 438, 330, 14, '#dcbf87');
    /* the clock tower */
    s += R(1284, 206, 76, 246, 'url(#§w2)') + R(1284, 206, 27, 246, 'url(#§w1)') + R(1278, 300, 88, 9, '#fdeecb') + R(1278, 309, 88, 5, '#a4834b') + R(1276, 200, 92, 12, '#fdeecb') + R(1276, 212, 92, 5, '#b7975c');
    s += P('M1280 200L1322 88L1364 200z', 'url(#§d2)') + P('M1280 200L1322 88L1326 100L1310 200z', 'url(#§d1)') + [[1294, 178], [1336, 178]].map(([x, y]) => P(`M${x} ${y + 22}v-16l8 -10 8 10v16z`, '#1b6560') + lit(`M${x + 4} ${y + 22}v-13l4 -5 4 5v13z`)).join('') + R(1280, 192, 10, 10, '#fff0cc') + R(1354, 192, 10, 10, '#c9a86c') + S('M1322 90V52', '#f2dcae', 3);
    s += C(1322, 258, 33, '#8c6b35') + C(1322, 258, 29, '#fffbef') + Array.from({ length: 12 }, (_, i) => { const a = i / 12 * TAU, u = i % 3 ? 22.500 : 20; return S(`M${(1322 + Math.cos(a) * u).toFixed(1)} ${(258 + Math.sin(a) * u).toFixed(1)}L${(1322 + Math.cos(a) * 26).toFixed(1)} ${(258 + Math.sin(a) * 26).toFixed(1)}`, '#6b4f22', i % 3 ? 1.600 : 3); }).join('');
    s += lit('M1314 374v-26a8 8 0 0 1 16 0v26z') + P('M1306 440v-36a16 16 0 0 1 32 0v36z', '#6b4a1f') + R(1284, 440, 76, 12, '#fdeecb');
    /* cypresses and lamps on the terrace */
    const cyp = (x, h) => P(`M${x} ${y0 - 2}q-${h * .2} -${h * .42} 0 -${h}q${h * .2} ${h * .58} 0 ${h}z`, '#0f4d48') + P(`M${x} ${y0 - 2}q-${h * .2} -${h * .42} 0 -${h}q${h * .02} ${h * .58} 0 ${h}z`, '#2b8272');
    return s + cyp(1376, 92) + cyp(1392, 66) + cyp(1270, 58);
  }

  // the stone of the steps: courses, a little moss, arches at their feet (the faces themselves are drawn live, as they light up)
  function stoneS() {
    seed = 33; let s = '';
    for (let k = 1; k <= 9; k++) { const x = stepX(k), y = tread(k); for (let j = 0; j < 11; j++) { const yy = y + 66 + j * 30; if (yy > 940) break; s += R(x + 1, yy, DX - 2, 1.600, '#052f31', 'opacity=".26"') + R(x + ((j + k) % 2 ? 24 : 50), yy, 1.600, 30, '#052f31', 'opacity=".26"'); if (rnd() < .3) s += R(x + rnd(6, 40), yy + 6, 20, 16, '#fff', 'opacity=".05" rx="2"'); }
      if (k > 4) { const w = 34, h = 50 + (k - 5) * 14; s += P(`M${x + 20} 905v-${h}a17 17 0 0 1 34 0v${h}z`, '#062c2e', 'opacity=".62"') + S(`M${x + 20} 905v-${h}a17 17 0 0 1 34 0`, '#7fd0bd', 2, 'opacity=".3"'); } }
    return s;
  }

  // the harbour in front: the wall, bollards, a garden at the right
  function frontS() {
    seed = 47; let s = `<defs>${G('q1', '#0b4344', '#052a2d')}${G('b1', '#12605a', '#063334')}</defs>`;
    s += P('M-1400 980V936H470L520 912H1180Q1300 900 1420 902T1900 880V980z', 'url(#§q1)') + P('M-1400 936H470L520 912H1180V917H522L472 941H-1400z', '#d8bf8a') + P('M-1400 941H472L522 917H1180V921H524L474 946H-1400z', '#062c2e');
    for (let x = -1360; x < 470; x += 92) s += P(`M${x} 936v-15q-7 -9 0 -12h15q7 3 0 12v15z`, '#0a3b3c') + P(`M${x} 936v-15q-7 -9 0 -12h5v27z`, '#2f7f76') + (x + 92 < 470 ? S(`M${x + 15} 918q38 22 77 0`, '#0a3b3c', 3) : '');
    const bush = (x, y, r, a = '#1a6f63', b = '#0c4a46') => { let o = ''; for (let i = 0; i < 7; i++) { const X = x + (i - 3) * r * .5, Y = y - (3 - Math.abs(i - 3)) * r * .3, q = r * rnd(.55, .8); o += C(X.toFixed(1), Y.toFixed(1), q.toFixed(1), b) + C((X - q * .2).toFixed(1), (Y - q * .24).toFixed(1), (q * .74).toFixed(1), a); } return o; };
    s += [[1250, 936, 34], [1350, 930, 44], [1470, 934, 52], [1600, 926, 66], [1700, 920, 60]].map(b => bush(...b)).join('');
    for (let i = 0; i < 46; i++) { const x = rnd(1226, 1690), y = rnd(896, 948) - (x - 1226) * .03; s += C(x.toFixed(1), y.toFixed(1), rnd(2.600, 4.600).toFixed(1), ['#ffcf6b', '#ff9a78', '#fff0cc'][i % 3]); }
    return s;
  }
  const PARTS = [['far', farS, 1], ['city', cityS, 3], ['stone', stoneS, 4], ['front', frontS, 6]];

  function start(host, band) {
    const cv = document.createElement('canvas'), c = cv.getContext('2d', { alpha: false }); host.append(cv);
    const L = {}, M0 = 16; let W = 0, H = 0, X = 1, D = 1, X0 = 0, Y0 = 0, tall = false, ready = false, lite = false, on = false, raf = 0, now = 0, last = 0, gap = 31, slow = 0, px = 0, pxT = 0, sy = 0, job = 0, uid = 0, art = null;
    const mk = (w, h) => { const e = document.createElement('canvas'); e.width = Math.max(1, Math.round(w)); e.height = Math.max(1, Math.round(h)); return e; };
    const shot = body => new Promise(ok => { const id = 'iw' + (++uid) + '-', w = W / X + M0 * 2, i = new Image(), u = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${X0 - M0} ${Y0} ${w} ${H / X}" width="${Math.round(w * X * D)}" height="${Math.round(H * D)}" preserveAspectRatio="none">${body.replace(/§/g, id)}</svg>`], { type: 'image/svg+xml' })); i.onload = () => { const e = mk(w * X * D, H * D); e.getContext('2d').drawImage(i, 0, 0, e.width, e.height); URL.revokeObjectURL(u); ok(e); }; i.onerror = () => { console.error('picture part failed'); ok(mk(1, 1)); }; i.src = u; });
    async function size() {
      const r = host.getBoundingClientRect(); if (!r.width || !r.height || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1 && ready)) return; const me = ++job;
      W = r.width; H = r.height; D = Math.min(lite ? 1 : 1.5, devicePixelRatio || 1, Math.sqrt(3.3e6 / (W * H))); tall = W / H < 1.12;
      X = tall ? W / (W < 620 ? 770 : 940) : Math.min(W / 1600, H / 905); X0 = tall ? (W < 620 ? 672 : 640) : 1600 - W / X; Y0 = 950 - H / X;
      cv.width = Math.round(W * D); cv.height = Math.round(H * D); if (!art) { art = PARTS.map(p => [p[0], p[1]()]); art.push(['glow', GLOW]); }
      const im = await Promise.all(art.map(a => shot(a[1]))); if (me !== job) return; art.forEach((a, i) => { L[a[0]] = im[i]; }); L.calm = calm(); ready = true; draw(0); go();
    }
    function calm() {   // darker, quiet sky behind the words, made once
      const e = mk(W / 2, H / 2), k = e.getContext('2d'), w = e.width, h = e.height, y = v => (v - Y0) * X / 2; let a = tall ? k.createLinearGradient(0, 0, 0, y(270)) : k.createLinearGradient(0, 0, w * .6, 0); a.addColorStop(0, tall ? 'rgba(4,42,48,.75)' : 'rgba(4,42,48,.92)'); a.addColorStop(.62, tall ? 'rgba(4,42,48,.5)' : 'rgba(4,46,52,.68)'); a.addColorStop(1, 'rgba(4,46,52,0)'); k.fillStyle = a; k.fillRect(0, 0, w, h);
      if (!tall) { k.globalCompositeOperation = 'destination-in'; a = k.createLinearGradient(0, y(500), 0, y(650)); a.addColorStop(0, '#000'); a.addColorStop(1, 'transparent'); k.fillStyle = a; k.fillRect(0, 0, w, h); } return e;
    }
    const world = d => c.setTransform(X * D, 0, 0, X * D, (-X0 * X - pxT * d * 1.700) * D, (-Y0 * X + Math.min(sy, 900) * (6 - d) * .022) * D);
    const part = (k, d) => { c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(L[k], Math.round((-M0 * X - pxT * d * 1.700) * D), Math.round(Math.min(sy, 900) * (6 - d) * .022 * D)); world(d); };

    /* ---------- where the student is: b runs from 1 to 9.5 ---------- */
    let b = still ? band : Math.max(1, band - 2.500), to = band, face = 1, walk = 0, party = 0, throwT = 0, wait = still ? 0 : 1.100; const glow = Array(10).fill(0); for (let k = 1; k <= 9; k++) glow[k] = k <= Math.floor(b) ? 1 : 0;
    const spot = v => { const k = Math.min(9, Math.floor(v)), f = k === 9 ? Math.min(v - 9, .5) : v - k, u = k < 9 ? clamp((f - .56) / .44) : 0; const x0 = 2 + Math.min(f, .56) * 28; return [stepX(k) + mix(x0, DX + 2, k < 9 ? u : 0), tread(k) - 9 - ss(0, .8, u) * DY - Math.sin(Math.PI * u) * 13]; };

    const STARS = Array.from({ length: 170 }, () => [rnd(-1100, 1650), rnd(-900, 500), Math.pow(rnd(), 3) * 1.700 + .6, rnd(0, 9)]), GLINT = Array.from({ length: 130 }, () => [rnd(-1, 1), Math.pow(rnd(), 1.600), rnd(0, TAU), rnd(.7, 1.700)]), WAVES = Array.from({ length: 60 }, () => [rnd(-1200, 1000), Math.pow(rnd(), 1.300), rnd(24, 74), rnd(0, TAU)]), VEIL = [[.1, 330, 1.200], [.5, 392, .9], [.78, 500, 1.400], [.3, 540, 1]], GULL = Array.from({ length: 5 }, (_, i) => [i * 1.300, rnd(.6, 1), rnd(0, 5)]), FIRE = [];

    function draw(dt) {
      const W0 = W / X, H0 = H / X, tm = now; world(0);
      let a = c.createLinearGradient(0, Y0, 0, SEA + 6); a.addColorStop(0, '#042a30'); a.addColorStop(.4, '#07474a'); a.addColorStop(.7, '#14736b'); a.addColorStop(.88, '#5fae8f'); a.addColorStop(1, '#f7d08a'); c.fillStyle = a; c.fillRect(X0 - 40, Y0 - 40, W0 + 80, SEA + 60 - Y0);
      for (const e of STARS) { if (e[0] < X0 || e[0] > X0 + W0 || e[1] < Y0) continue; c.fillStyle = `rgba(255,248,224,${(.4 + .5 * Math.abs(Math.sin(tm * .7 + e[3]))) * (1 - ss(200, 520, e[1]))})`; c.beginPath(); c.arc(e[0], e[1], e[2], 0, TAU); c.fill(); }
      /* the moon */
      const m = MOON; a = c.createRadialGradient(m.x, m.y, m.r * .8, m.x, m.y, m.r * 2.700); a.addColorStop(0, 'rgba(255,216,130,.5)'); a.addColorStop(.35, 'rgba(255,206,120,.16)'); a.addColorStop(1, 'rgba(255,206,120,0)'); c.fillStyle = a; c.fillRect(m.x - 520, m.y - 520, 1040, 1040);
      c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(L.calm, 0, 0, cv.width, cv.height); world(0);
      a = c.createLinearGradient(m.x - m.r, m.y - m.r, m.x + m.r, m.y + m.r); a.addColorStop(0, '#fff3c4'); a.addColorStop(.5, '#ffdf8f'); a.addColorStop(1, '#ffbf57'); c.fillStyle = a; c.beginPath(); c.arc(m.x, m.y, m.r, 0, TAU); c.fill();
      c.fillStyle = 'rgba(226,150,62,.17)'; c.beginPath(); [[-70, -60, 44], [30, -96, 24], [78, -20, 34], [-20, 40, 56], [-112, 34, 26], [70, 86, 30], [-60, 118, 22], [8, -34, 15], [124, 44, 16]].forEach(k => { c.moveTo(m.x + k[0] + k[2], m.y + k[1]); c.arc(m.x + k[0], m.y + k[1], k[2], 0, TAU); }); c.fill(); c.fillStyle = 'rgba(255,248,214,.34)'; c.beginPath(); [[-75, -65, 32], [-26, 34, 42], [74, -25, 24]].forEach(k => { c.moveTo(m.x + k[0] + k[2], m.y + k[1]); c.arc(m.x + k[0], m.y + k[1], k[2], 0, TAU); }); c.fill();
      plane(tm, W0);
      /* long thin clouds across it */
      const span = W0 + 700; VEIL.forEach(([u, y, k], i) => { const x = X0 - 350 + ((u * span + tm * (4 + i * 1.300)) % span), al = tall ? .5 : .5 * ss(X0 + W0 * .52, X0 + W0 * .66, x); if (al < .02) return; c.fillStyle = `rgba(255,232,182,${al})`; c.beginPath(); c.moveTo(x - 210 * k, y); c.bezierCurveTo(x - 120 * k, y - 20 * k, x - 60 * k, y - 26 * k, x - 10 * k, y - 16 * k); c.bezierCurveTo(x + 50 * k, y - 34 * k, x + 120 * k, y - 12 * k, x + 210 * k, y - 4 * k); c.bezierCurveTo(x + 110 * k, y + 8 * k, x - 80 * k, y + 10 * k, x - 210 * k, y); c.fill(); });
      fire(dt); part('far', 1); sea(tm, W0); gulls(tm, W0);
      part('city', 3); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .14 + .06 * Math.sin(tm * 1.300) + party * .2; c.drawImage(L.glow, Math.round((-M0 * X - pxT * 5.100) * D), Math.round(Math.min(sy, 900) * .066 * D)); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; world(3); clock(tm);
      steps(tm); part('stone', 4); steps2(tm); student(tm, dt); part('front', 6);
    }
    function sea(tm, W0) {
      let a = c.createLinearGradient(0, SEA, 0, 950); a.addColorStop(0, '#c9bd84'); a.addColorStop(.07, '#4f9f8c'); a.addColorStop(.3, '#137069'); a.addColorStop(1, '#06363b'); c.fillStyle = a; c.fillRect(X0 - 40, SEA, W0 + 80, 300); c.lineCap = 'round';
      for (const w of WAVES) { const y = SEA + 9 + w[1] * 270, k = .35 + w[1] * 1.500, x = w[0] + Math.sin(tm * .25 + w[3]) * 14 * k; if (x < X0 - 120 || x > X0 + W0) continue; c.strokeStyle = `rgba(170,226,206,${.12 + .2 * Math.abs(Math.sin(tm * .5 + w[3]))})`; c.lineWidth = 1 + k; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w[2] * k * .25, y - 3 * k, x + w[2] * k * .5, y); c.quadraticCurveTo(x + w[2] * k * .75, y + 3 * k, x + w[2] * k, y); c.stroke(); }
      const gx = tall ? 800 : 700; for (const e of GLINT) { const y = SEA + 2 + e[1] * 260, w = 90 + e[1] * 130, x = mix(MOON.x - 60, gx, Math.min(1, e[1] * 2)) + e[0] * w * (.5 + e[1] * .8), al = Math.max(0, Math.sin(tm * e[3] * 1.500 + e[2])); if (al < .05) continue; const l = (9 + e[1] * 40) * e[3]; c.fillStyle = `rgba(255,224,148,${al * (.95 - e[1] * .5)})`; c.beginPath(); c.ellipse(x, y, l / 2, 1 + e[1] * 2.100, 0, 0, TAU); c.fill(); }
      ferry(mix(110, 470, .5 + .5 * Math.sin(tm * .035 + .6)), 712, .95, tm); if (X0 < -200) boat(-60, 760, 1.100, tm); boat(236 + Math.sin(tm * .05) * 20, 806, 1.250, tm + 2);
    }
    function ferry(x, y, k, tm) { c.save(); c.translate(x, y + Math.sin(tm * .9) * 1.200); c.scale(k, k); const q = (f, ...a) => { c.fillStyle = f; c.fillRect(...a); }; q('#fff3d4', -40, -30, 84, 14); q('#e2c995', -40, -19, 84, 3); q('#fff3d4', -26, -43, 54, 13); q('#ef6a45', 8, -60, 13, 19); q('#ffd98a', 8, -55, 13, 4); for (let i = 0; i < 7; i++) q('#ffc65f', -34 + i * 11, -27, 6, 6); for (let i = 0; i < 4; i++) q('#ffc65f', -20 + i * 12, -40, 7, 6); c.fillStyle = '#d1553a'; c.beginPath(); c.moveTo(-62, -16); c.lineTo(70, -16); c.lineTo(54, 5); c.lineTo(-52, 5); c.fill(); q('#fff3d4', -60, -16, 128, 3.500); for (let i = 0; i < 3; i++) { const u = (i / 3 + tm * .12) % 1; c.fillStyle = `rgba(222,236,220,${.4 * (1 - u)})`; c.beginPath(); c.arc(14 - u * 44, -64 - u * 26, 5 + u * 13, 0, TAU); c.fill(); } c.fillStyle = 'rgba(255,214,130,.5)'; for (let i = 0; i < 6; i++) c.fillRect(-34 + i * 13 + Math.sin(tm * 2 + i) * 2, 9 + (i % 3) * 5, 9, 2); c.fillStyle = 'rgba(214,240,226,.6)'; c.beginPath(); c.ellipse(2, 7, 72, 2.400, 0, 0, TAU); c.fill(); c.restore(); }
    function boat(x, y, k, tm) { c.save(); c.translate(x, y + Math.sin(tm * 1.100) * 1.800); c.rotate(Math.sin(tm * .8) * .035); c.scale(k, k); c.fillStyle = '#fff3d4'; c.beginPath(); c.moveTo(2, -6); c.quadraticCurveTo(28, -26, 3, -72); c.fill(); c.fillStyle = '#ef6a45'; c.beginPath(); c.moveTo(-3, -6); c.quadraticCurveTo(-24, -16, -2, -58); c.fill(); c.fillStyle = '#5d3f22'; c.fillRect(-1, -75, 2.400, 72); c.fillStyle = '#f0d9a6'; c.beginPath(); c.moveTo(-30, -5); c.lineTo(34, -5); c.quadraticCurveTo(26, 8, 16, 8); c.lineTo(-18, 8); c.quadraticCurveTo(-27, 6, -30, -5); c.fill(); c.fillStyle = '#0f5e57'; c.fillRect(-26, 1, 52, 2.600); c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(0, -77, 2.800, 0, TAU); c.fill(); c.fillStyle = 'rgba(214,240,226,.5)'; c.beginPath(); c.ellipse(2, 10, 40, 2.200, 0, 0, TAU); c.fill(); c.restore(); }
    function plane(tm, W0) {
      const u = (tm / 40 + .22) % 1, x = mix(X0 + W0 * (tall ? -.2 : .5), X0 + W0 + 260, u), y = tall ? mix(420, 190, u) : mix(330, 96, u), al = tall ? 1 : ss(.02, .2, u); c.save(); c.globalAlpha = al; c.translate(x, y); c.rotate(-.27); const s = tall ? .62 : .8; c.scale(s, s);
      const g = c.createLinearGradient(-430, 0, -50, 0); g.addColorStop(0, 'rgba(255,240,206,0)'); g.addColorStop(1, 'rgba(255,240,206,.85)'); c.fillStyle = g; c.beginPath(); c.moveTo(-430, 3); c.lineTo(-46, -3); c.lineTo(-46, 4); c.fill();
      const f = (h, d) => { c.fillStyle = h; c.fill(new Path2D(d)); }; f('#cfe9e2', 'M-46 0l-14 -21h10l20 18z'); f('#fffaf0', 'M-50 -2q50 -10 84 -8q18 2 22 9q-6 8 -22 9h-60q-20 -2 -24 -10z'); f('#a9cfc6', 'M-46 4q50 5 100 -4q-8 7 -20 8h-60q-14 0 -20 -4z'); f('#e4f3ee', 'M2 0l-32 34h13l38 -31z'); f('#cfe9e2', 'M2 -8l-16 -20h9l22 19z'); f('#2c6c68', 'M41 -6q9 1 11 4h-12z'); c.fillStyle = '#2c6c68'; for (let i = 0; i < 7; i++) c.fillRect(-26 + i * 8, -4, 4, 3);
      if (Math.sin(tm * 4) > .55) { c.fillStyle = '#ff6a4d'; c.beginPath(); c.arc(-28, 35, 3.400, 0, TAU); c.fill(); } c.restore();
    }
    function gulls(tm, W0) { c.strokeStyle = '#fff3d4'; c.lineWidth = 2.600; c.lineCap = 'round'; GULL.forEach(([o, k, v]) => { const r = tm * .13 * k + o * 1.200, x = (tall ? 830 : 800) + Math.cos(r) * (tall ? 110 : 190), y = 600 + Math.sin(r * 1.300) * 34 - v * 6, f = Math.sin(tm * 5 * k + v) * 5; c.beginPath(); c.moveTo(x - 12, y - f); c.quadraticCurveTo(x - 5, y - 4, x, y); c.quadraticCurveTo(x + 5, y - 4, x + 12, y - f); c.stroke(); }); }
    function clock(tm) { const d = new Date(), h = (d.getHours() % 12 + d.getMinutes() / 60) / 12 * TAU, m = d.getMinutes() / 60 * TAU, k = CLOCK, hand = (a, l, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(k.x, k.y); c.lineTo(k.x + Math.sin(a) * l, k.y - Math.cos(a) * l); c.stroke(); }; c.strokeStyle = '#4a3413'; c.lineCap = 'round'; hand(h, 12, 4); hand(m, 19, 2.600); c.fillStyle = '#ef6a45'; c.beginPath(); c.arc(k.x, k.y, 2.800, 0, TAU); c.fill(); c.fillStyle = '#ef6a45'; const w = Math.sin(tm * 2.400) * 4; c.beginPath(); c.moveTo(1323, 53); c.quadraticCurveTo(1344, 48 + w, 1366, 56 - w); c.lineTo(1357, 64 - w * .6); c.lineTo(1366, 73 - w); c.quadraticCurveTo(1344, 66 + w, 1323, 72); c.fill(); }
    const lerpC = (a, b2, t) => `rgb(${a.map((v, i) => Math.round(mix(v, b2[i], t))).join()})`;
    function steps(tm) {
      for (let k = 1; k <= 9; k++) {
        const x = stepX(k), y = tread(k), g = glow[k], w = DX + (k === 9 ? 6 : 0);
        c.fillStyle = lerpC([7, 56, 58], [10, 92, 84], g); c.beginPath(); c.moveTo(x, y); c.lineTo(x + BX, y + BY); c.lineTo(x + BX, y + BY + DY); c.lineTo(x, y + DY); c.fill();
        c.fillStyle = lerpC([150, 176, 146], [255, 233, 184], g); c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w + BX, y + BY); c.lineTo(x + BX, y + BY); c.fill(); c.fillStyle = lerpC([96, 128, 112], [240, 190, 104], g); c.beginPath(); c.moveTo(x + BX, y + BY); c.lineTo(x + w + BX, y + BY); c.lineTo(x + w + BX + 6, y + BY + 3.500); c.lineTo(x + BX + 6, y + BY + 3.500); c.fill();
        const a = c.createLinearGradient(0, y, 0, y + 330); a.addColorStop(0, lerpC([14, 84, 82], [38, 166, 148], g)); a.addColorStop(1, lerpC([7, 50, 54], [10, 78, 76], g)); c.fillStyle = a; c.fillRect(x, y, w, 960 - y); c.fillStyle = lerpC([176, 200, 164], [255, 244, 208], g); c.fillRect(x, y, w, 6); c.fillStyle = 'rgba(3,34,38,.4)'; c.fillRect(x, y + 6, w, 4); c.fillStyle = 'rgba(3,34,38,.35)'; c.fillRect(x, y + 6, 2, 960 - y);
      }
    }
    function steps2(tm) {
      c.textAlign = 'center'; c.font = '600 32px Jost, system-ui, sans-serif';
      for (let k = 1; k <= 9; k++) {
        const x = stepX(k), y = tread(k), g = glow[k]; c.fillStyle = lerpC([104, 160, 146], [255, 247, 220], g); c.fillText(k, x + DX / 2, y + 46);
        // the lamp at the back of each step
        const lx = x + BX + 13, ly = y + BY + 2; c.fillStyle = '#052c2f'; c.fillRect(lx - 1.700, ly - 44, 3.400, 46); c.fillRect(lx - 5, ly - 1, 10, 4); c.fillStyle = lerpC([44, 104, 98], [255, 236, 176], g); c.beginPath(); c.moveTo(lx - 6, ly - 58); c.lineTo(lx + 6, ly - 58); c.lineTo(lx + 4, ly - 44); c.lineTo(lx - 4, ly - 44); c.fill(); c.fillStyle = '#052c2f'; c.beginPath(); c.moveTo(lx - 8, ly - 58); c.lineTo(lx, ly - 65); c.lineTo(lx + 8, ly - 58); c.fill();
        if (g > .03) { c.globalCompositeOperation = 'lighter'; const r = 46 + 3 * Math.sin(tm * 2.100 + k), a = c.createRadialGradient(lx, ly - 51, 0, lx, ly - 51, r); a.addColorStop(0, `rgba(255,206,110,${.6 * g})`); a.addColorStop(.3, `rgba(255,186,90,${.2 * g})`); a.addColorStop(1, 'rgba(255,180,80,0)'); c.fillStyle = a; c.fillRect(lx - r, ly - 51 - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over'; }
      }
    }
    function student(tm, dt) {
      const [x, y] = spot(b), mv = Math.abs(to - b) > .01, sw = mv ? Math.sin(walk * TAU) : 0, up = mv ? Math.abs(Math.sin(walk * TAU)) * 2 : Math.sin(tm * 1.800) * .6, K = 1.330;
      c.fillStyle = 'rgba(3,40,42,.35)'; c.beginPath(); c.ellipse(x + 2, tread(Math.min(9, Math.floor(b + (b % 1 > .8 ? .2 : 0)))) - 7, 32, 5, 0, 0, TAU); c.fill();
      c.save(); c.translate(x, y - up); c.scale(K * face, K); c.lineCap = 'round'; c.lineJoin = 'round'; const li = (col, w, ...p) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); }, f = (h, d) => { c.fillStyle = h; c.fill(new Path2D(d)); };
      // back leg, front leg
      const leg = (s, col) => { const kx = -2 + s * 9 + 3, fx = -2 + s * 15 - (s < 0 ? 2 : 0), fy = -2 - Math.max(0, -s) * 4 + up / K; li(col, 9, -1, -35, kx, -19, fx, fy); li('#0b2b30', 6, fx - 1, fy + 1, fx + 7, fy + 1); };
      leg(mv ? -sw : -.6, '#0a3b52'); const joy = b >= 8.900 && party > .2;
      if (joy) li('#c94d2c', 7, -5, -58, -17, -74, -13, -90); f('#d9961a', 'M-13 -68q-13 1 -13 15v15q0 7 8 7h8z'); f('#ffb52e', 'M-13 -68q-13 1 -13 15v5h13z'); leg(mv ? sw : .55, '#12536f');
      f('#ef6a45', 'M-12 -65q10 -8 20 0l5 33q-15 5 -27 0z'); f('#c94d2c', 'M2 -68q5 1 6 3l5 33q-4 1 -8 2z');
      if (joy) { li('#f58a68', 7, 4, -58, 17, -73, 15, -90); c.fillStyle = '#f3c39b'; c.beginPath(); c.arc(15, -92, 4.200, 0, TAU); c.arc(-13, -92, 4.200, 0, TAU); c.fill(); } else {
        const q = mv ? sw * 5 : 0; li('#f58a68', 7, 4, -58, 13 + q * .5, -46, 21 + q, -37); c.fillStyle = '#f3c39b'; c.beginPath(); c.arc(22 + q, -36, 4.200, 0, TAU); c.fill(); c.save(); c.translate(q, 0); li('#5d4a21', 2.600, 18, -29, 18, -36, 27, -36, 27, -29); f('#fff6e2', 'M12 -29h22a4 4 0 0 1 4 4v15a4 4 0 0 1 -4 4h-22a4 4 0 0 1 -4 -4v-15a4 4 0 0 1 4 -4z'); c.fillStyle = '#b8965a'; c.fillRect(15, -29, 3, 23); c.fillRect(28, -29, 3, 23); c.fillStyle = '#ef6a45'; c.beginPath(); c.arc(22.500, -17, 3.600, 0, TAU); c.fill(); c.restore(); }
      c.fillStyle = '#dba67c'; c.fillRect(-3, -74, 8, 9); c.fillStyle = '#f3c39b'; c.beginPath(); c.arc(1, -81, 10.500, 0, TAU); c.fill(); f('#2b1a14', 'M-10 -79q-3 -15 11 -15q11 0 11 9q-8 -1 -11 -5q-1 7 -5 13q-2 2 -6 -2z'); c.fillStyle = '#2b1a14'; c.beginPath(); c.arc(6, -80, 1.200, 0, TAU); c.fill();
      // the scarf in the wind
      const w = i => Math.sin(tm * 4.500 - i * 1.100) * (1 + i * 1.500); c.strokeStyle = '#2fa693'; c.lineWidth = 6.500; c.beginPath(); c.moveTo(6, -69); c.quadraticCurveTo(-2, -65, -8, -69); c.stroke(); c.lineWidth = 5.500; c.beginPath(); c.moveTo(-7, -69); c.bezierCurveTo(-16, -72 + w(1), -22, -64 + w(2), -32 - (mv ? 5 : 0), -70 + w(3)); c.stroke();
      if (throwT > 0) { const u = 1 - throwT, hy = -112 - Math.sin(Math.PI * u) * 86; c.save(); c.translate(1, hy); c.rotate(u * 9); f('#12343a', 'M-17 0L0 -7L17 0L0 7z'); f('#0b2328', 'M-9 3v7q9 5 18 0v-7L0 7z'); li('#ffc65f', 2, 0, 0, 13, 3, 13, 11); c.restore(); } else if (joy) { f('#0b2328', 'M-9 -92v5q10 -5 20 0v-5z'); f('#12343a', 'M-18 -93L1 -101L20 -93L1 -86z'); li('#ffc65f', 2, 1, -93, 15, -90, 15, -82); }
      c.restore();
    }
    /* fireworks over the university when band 9 is reached */
    function fire(dt) {
      if (party > 0) { party = Math.max(0, party - dt / 9); if (party > .12 && Math.random() < dt * 2.600) { const h = [[255, 206, 107], [255, 138, 101], [143, 226, 204], [255, 243, 208], [190, 160, 255]][Math.random() * 5 | 0], x = tall ? 760 + Math.random() * 620 : 830 + Math.random() * 720, y = (tall ? 250 : Math.max(Y0 + 60, 90)) + Math.random() * 170, n = 46, r = 90 + Math.random() * 70; for (let i = 0; i < n; i++) { const a = i / n * TAU, v = r * (i % 2 ? 1 : .62); FIRE.push([x, y, Math.cos(a) * v, Math.sin(a) * v, 1.700 + Math.random() * .5, h]); } } }
      if (!FIRE.length) return; c.lineCap = 'round'; for (let i = FIRE.length; i--;) { const p = FIRE[i]; p[4] -= dt; if (p[4] <= 0) { FIRE.splice(i, 1); continue; } const s = Math.exp(-dt * 1.500); p[2] *= s; p[3] = p[3] * s + 26 * dt; p[0] += p[2] * dt; p[1] += p[3] * dt; c.strokeStyle = `rgba(${p[5].join()},${Math.min(1, p[4])})`; c.lineWidth = 3.600; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] - p[2] * .16, p[1] - p[3] * .16); c.stroke(); }
    }

    function frame(ms) {
      raf = 0; if (!on || !ready) return; raf = requestAnimationFrame(frame); if (ms - last < gap) return; const dt = Math.min(.08, (ms - last) / 1000 || .03); last = ms; now += dt; pxT += (px - pxT) * .08;
      if (wait > 0) wait -= dt; else if (Math.abs(to - b) > .004) { const v = (drag ? 5 : 1.150) * dt, d = clamp(to - b, -v, v), was = b; b += d; face = d < 0 ? -1 : 1; walk += Math.abs(d) * 1.700; if (was < 9 && b >= 9) { party = 1; throwT = 1; } } else { b = to; if (!drag) face = 1; }
      if (throwT > 0) throwT = Math.max(0, throwT - dt / 1.700); if (b < 8.900) party = Math.min(party, .1);
      for (let k = 1; k <= 9; k++) glow[k] += (clamp(b + 1.060 - k > .99 ? 1 : (b + 1 - k) * .8) - glow[k]) * Math.min(1, dt * 7);
      const t0 = performance.now(); draw(dt); const c2 = performance.now() - t0; slow = slow * .95 + (dt > .055 || c2 > 26 ? .05 : 0); if (slow > .6) { slow = 0; if (lite) gap = 80; else { lite = true; ready = false; W = 0; size(); } }
    }
    const go = () => { if (still) { if (ready) { for (let k = 1; k <= 9; k++) glow[k] = clamp(k <= b ? 1 : (b + 1 - k) * .8); draw(0); } return; } if (on && ready && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    /* ---------- the student's hand: tap a step, or drag along them ---------- */
    const box = host.closest('.wow'), rng = box.querySelector('.band-pick'), bandAt = e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / X + X0, y = (e.clientY - r.top) / X + Y0, v = (x - SX) / DX + 1; return v > .4 && v < 10.200 && y > tread(clamp(v, 1, 9)) - 170 ? clamp(Math.round(v * 2 - .5) / 2, 1, 9) : 0; };
    let drag = false, down = null; const set = v => { if (v === to) return; to = v; wait = 0; if (rng) { rng.value = v; rng.setAttribute('aria-valuetext', 'Band ' + v); } if (still) { b = v; go(); } };
    box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { px = e.clientX / innerWidth * 2 - 1; box.classList.toggle('is-step', !e.target.closest('a, button') && bandAt(e) > 0); } if (down === e.pointerId) { const v = bandAt(e); if (v) { drag = true; set(v); } } });
    box.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a, button, input')) return; const v = bandAt(e); if (v) { down = e.pointerId; } }); const up = e => { if (down !== e.pointerId) return; const v = bandAt(e); if (!drag && v && e.type === 'pointerup') { if (v === 9 && to === 9 && b >= 9) { party = 1; throwT = 1; } set(v); } down = null; drag = false; }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
    if (rng) { rng.value = band; rng.addEventListener('input', () => set(+rng.value)); }
    const scroller = host.closest('.start'); if (scroller) scroller.addEventListener('scroll', () => { sy = scroller.scrollTop; }, { passive: true });
    let rs = 0; new ResizeObserver(() => { clearTimeout(rs); rs = setTimeout(size, W ? 160 : 0); }).observe(host);
    if (root.WOW) root.WOW.on(v => { on = v; go(); }); else on = true;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (still && ready) draw(0); });
    return { to: set };
  }
  root.IELTSWow = { start, PARTS };
})(window);
