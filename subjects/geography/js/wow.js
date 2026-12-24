/* Fresh Geography: the picture that fills the first screen (Linze, 23 December 2026: "like wowwww"). One land from the snow to the sea,
   and a whole day passing over it: dragging across it (or the sun, or the arrow keys on "Time of day") moves the time, tapping the volcano makes it erupt.
   How it works: the still parts are drawn once as SVG with the kit in land.js, one picture for each depth, then painted on one canvas with the
   light of the hour (KEYS); what moves (sea, river, smoke, clouds, blades, boats, birds, lamps) is drawn on top, about 30 times a second,
   only while the picture is on the screen. World units: 1600 across on a wide screen, the horizon at y 600, the bottom at y 950. */
(function (root) {
  'use strict';
  const { K } = root.GeoArt, { path, poly, line, curve, circ, ell, rect, g, sm, R, tree, pine, palm, house, person } = K;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), rgb = (c, a = 1) => `rgba(${c.map(v => Math.round(v)).join()},${a})`, blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

  /* ---------- the hours: 0 dawn, .25 noon, .5 sunset, .75 midnight ---------- */
  const KEYS = [   // [time, top of the sky, middle, horizon, light on the land, haze, cloud, how much night]
    [0, '#1b3160', '#6a5c93', '#ffb489', '#d2a3b0', '#e9a596', '#f3b7a4', .35], [.07, '#1a4f86', '#6a93b8', '#ffd9a8', '#ffdcc0', '#f2cfae', '#ffe6cf', 0],
    [.25, '#0f5c97', '#3f97c4', '#cfeaf0', '#ffffff', '#c3e2ea', '#ffffff', 0], [.4, '#0e4a7c', '#5f8fb4', '#ffdca0', '#fff0d6', '#f4d9b4', '#fff0d8', 0],
    [.465, '#153a6c', '#96719a', '#ffb765', '#ffdab0', '#f9b888', '#ffd2a8', .05], [.52, '#1a2456', '#7d4a80', '#ff8f5a', '#c98a98', '#c9707a', '#f28b78', .5],
    [.58, '#0c1636', '#263163', '#7c5a86', '#5a5c96', '#4a4a80', '#6a5f92', .92], [.75, '#050b20', '#0e2147', '#27466f', '#39497f', '#22396a', '#3a4a78', 1], [.93, '#0a1431', '#24386b', '#7a6690', '#5c6298', '#4d5486', '#6a6796', .9], [1, '#1b3160', '#6a5c93', '#ffb489', '#d2a3b0', '#e9a596', '#f3b7a4', .35]
  ].map(k => [k[0], ...k.slice(1, 7).map(hex), k[7]]);
  function hour(t) { t = ((t % 1) + 1) % 1; let i = 0; while (KEYS[i + 1][0] < t) i++; const a = KEYS[i], b = KEYS[i + 1], u = ss(a[0], b[0], t), m = j => blend(a[j], b[j], u); return { t, top: m(1), mid: m(2), hor: m(3), tint: m(4), haze: m(5), cloud: m(6), night: mix(a[7], b[7], u) }; }

  /* ---------- the still parts, back to front ---------- */
  const ROCK = ['#c2946a', '#a4785a', '#6b4e4e', '#fffdf6', '#b3cbdc'];
  let uid = 0;
  // a mountain: a ridge down the middle, spurs on both faces, snow that runs down the gullies. Light from the left
  function peak(x, top, base, wl, wr, snow = 0, c = ROCK, k = 9) {
    const id = 'pk' + (++uid), h = base - top, L = [], M = [[x, top]], Q = []; let o = '';
    for (let i = 1; i <= k; i++) { const t = i / k, j = i < k ? 1 : 0; L.push([x - wl * Math.pow(t, 1.12) + R(-1, 1) * wl * .035 * j, top + h * t + R(-1, 1) * h * .022 * j]); Q.push([x + wr * Math.pow(t, 1.12) + R(-1, 1) * wr * .035 * j, top + h * t + R(-1, 1) * h * .022 * j]); M.push([x + wr * .16 * t + (i % 2 ? -1 : 1) * h * .045 * (1 - t * .4), top + h * t * 1.01]); }
    const body = [[x, top], ...Q, ...L.slice().reverse()], shade = [...M, ...Q.slice().reverse()];
    o += `<clipPath id="§${id}a"><path d="M${body.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z"/></clipPath><clipPath id="§${id}b"><path d="M${shade.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z"/></clipPath>`;
    o += poly(body, c[0]) + poly(shade, c[2]);
    let a = '', b = '';
    for (let i = 1; i < k; i++) {   // spurs: a darker side on the lit face, a lighter side on the shaded one
      const p = M[i], w = wl * (.12 + .5 * i / k), v = wr * (.1 + .42 * i / k), d = h * (.2 + R(0, .12));
      a += poly([p, [p[0] - w * R(.75, 1.05), p[1] + d * 1.25], [p[0] - w * .42, p[1] + d * 1.35], [p[0] - w * .16, p[1] + d * .55]], i % 2 ? c[1] : c[2], { opacity: i % 2 ? .75 : .42 });
      b += poly([p, [p[0] + v * R(.8, 1.1), p[1] + d * 1.2], [p[0] + v * .5, p[1] + d * 1.4], [p[0] + v * .2, p[1] + d * .5]], c[1], { opacity: i % 2 ? .5 : .26 });
    }
    o += g('translate(0 0)', a, { 'clip-path': `url(#§${id}a)` }) + g('translate(0 0)', b, { 'clip-path': `url(#§${id}b)` });
    if (snow) {
      const y = top + h * snow, z = [], n = Math.max(9, Math.round((wl + wr) * snow / 13)); for (let i = 0; i <= n; i++) z.push([x + wr * snow * 1.5 - (wl + wr) * snow * 1.5 * i / n, y + (i % 2 ? h * R(.05, .13) : -h * R(.05, .12)) + Math.abs(i / n - .5) * h * .1]);
      const cap = [[x - wl, top - 20], [x + wr, top - 20], [x + wr, y - h * .1], ...z, [x - wl, y - h * .1]];
      o += g('translate(0 0)', poly(cap, c[3]), { 'clip-path': `url(#§${id}a)` }) + g('translate(0 0)', poly(cap, c[4]), { 'clip-path': `url(#§${id}b)` });
      for (let i = 1; i < k * snow + 1; i++) { const p = M[i], w = wl * (.07 + .3 * i / k); o += g('translate(0 0)', poly([p, [p[0] - w, p[1] + h * .13], [p[0] - w * .35, p[1] + h * .12]], c[4], { opacity: .8 }), { 'clip-path': `url(#§${id}a)` }) + g('translate(0 0)', poly([M[i - 1], [p[0] + w * .8, p[1] + h * .05], [p[0] + w * .3, p[1] + h * .07]], c[3], { opacity: .5 }), { 'clip-path': `url(#§${id}b)` }); }
    }
    return o;
  }
  const grad = (id, a, b, x = 0) => `<linearGradient id="§${id}" x1="0" y1="0" x2="${x}" y2="${x ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const range = (x0, x1, y, amp, step, c) => { const a = [[x0 - 50, 640], [x0 - 40, 604], [x0 - 14, y + (600 - y) * .55]]; let i = 0; for (let x = x0 + 12; x < x1; x += step * R(.6, 1.3)) a.push([x, y + (i++ % 2 ? R(.1, 1) * amp : -R(.2, 1) * amp)]); a.push([x1, y], [x1, 640]); return poly(a, c); };

  function farS() { K.seed(11); return `<defs>${grad('f1', '#9cc0cf', '#cfe0e0')}${grad('f2', '#7da9b9', '#b9d3d2')}</defs>` + range(900, 1750, 466, 44, 46, 'url(#§f1)') + range(812, 1750, 540, 34, 40, 'url(#§f2)'); }

  // the river's line: [x, y, width]; it leaves the fall at the first point and meets the sea at the last
  const RIV = [[1044, 628, 58], [1036, 638, 34], [1004, 650, 22], [980, 663, 20], [1004, 677, 21], [1080, 686, 24], [1180, 699, 28], [1290, 716, 33], [1352, 742, 38], [1290, 770, 43], [1150, 778, 46], [1020, 758, 48], [900, 742, 54], [850, 744, 60], [780, 756, 92], [700, 768, 130]];
  function ribbon(a, grow = 0, dy = 0) {
    const L = [], M = [], sub = [];
    for (let i = 0; i < a.length - 1; i++) { const q = a[Math.max(0, i - 1)], r = a[i], s = a[i + 1], t = a[Math.min(a.length - 1, i + 2)]; for (let k = 0; k < 6; k++) { const u = k / 6, h = j => .5 * (2 * r[j] + (s[j] - q[j]) * u + (2 * q[j] - 5 * r[j] + 4 * s[j] - t[j]) * u * u + (3 * r[j] - q[j] - 3 * s[j] + t[j]) * u * u * u); sub.push([h(0), h(1), mix(r[2], s[2], u)]); } }
    sub.push(a[a.length - 1]);
    sub.forEach((p, i) => { const q = sub[Math.max(0, i - 1)], s = sub[Math.min(sub.length - 1, i + 1)], dx = s[0] - q[0], dy2 = (s[1] - q[1]) * 1.7, l = Math.hypot(dx, dy2) || 1, w = p[2] + grow; L.push([p[0] - dy2 / l * w / 2, p[1] + dy + dx / l * w / 3.3]); M.unshift([p[0] + dy2 / l * w / 2, p[1] + dy - dx / l * w / 3.3]); });
    return sm(L.concat(M), true);
  }

  const LAVA = ['M1398 322C1392 350 1404 372 1394 402 1386 432 1400 452 1388 486 1380 506 1386 520 1376 540', 'M1412 324C1418 350 1410 372 1424 398 1434 422 1426 440 1440 462', 'M1384 328C1374 356 1366 380 1350 408 1342 424 1340 436 1328 452'];
  function mountS() {
    K.seed(19); let s = `<defs>${grad('v1', '#b4623f', '#8d6a4a')}${grad('v2', '#5c2c2b', '#5b463c')}<linearGradient id="§ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#f6fcfd"/><stop offset="1" stop-color="#b4deeb"/></linearGradient><linearGradient id="§ice2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7cfe2" stop-opacity="0"/><stop offset=".35" stop-color="#a7cfe2"/><stop offset="1" stop-color="#8fc3da"/></linearGradient></defs>`;
    s += peak(1236, 372, 660, 190, 170, .3) + peak(928, 392, 660, 128, 170, .34);
    s += peak(1062, 236, 664, 236, 232, .42, ROCK, 11);
    /* the hanging valley and its glacier: snow gathers under the summit and winds down to the lip of the fall */
    s += path('M1022 440C1046 462 1012 482 992 506 974 530 984 556 990 580H1094C1100 552 1090 534 1098 512 1112 482 1134 462 1138 430 1100 410 1050 414 1022 440z', '#4c3e48', { opacity: .34 });
    s += path('M1040 384C1056 420 1078 432 1062 458 1044 484 1004 494 1002 526 1002 548 1014 558 1022 572 1036 580 1052 580 1066 572 1064 552 1052 544 1056 526 1064 500 1104 484 1112 448 1118 420 1110 400 1100 380 1080 366 1056 370 1040 384z', 'url(#§ice)') + path('M1100 380C1110 400 1118 420 1112 448 1104 484 1064 500 1056 526 1052 544 1064 552 1066 572 1060 577 1052 578 1046 578 1040 560 1026 548 1030 522 1036 494 1082 480 1088 446 1092 420 1084 398 1080 376z', 'url(#§ice2)');
    s += curve('M1064 440q24 8 48-4M1056 464q22 12 46 6M1034 482q18 14 42 12M1010 502q20 12 48 8M1003 526q26 9 52 2M1008 548q24 8 48 0', '#79aec6', 2, { opacity: .7 });
    /* the volcano: a composite cone */
    s += path('M1368 312C1346 384 1304 448 1244 512 1206 552 1160 596 1106 660H1760V560C1680 552 1600 520 1556 474 1504 424 1462 374 1442 312z', 'url(#§v1)') + path('M1404 316C1414 390 1424 452 1416 526 1412 580 1426 620 1444 660H1760V560C1680 552 1600 520 1556 474 1504 424 1462 374 1442 312z', 'url(#§v2)');
    for (let i = 0; i < 15; i++) { const t = i / 14, x0 = 1373 + 66 * t, x1 = 1200 + 460 * t, y1 = R(520, 640), y0 = R(330, 400), k = x0 > 1404; s += path(`M${x0 - 1} ${y0}Q${mix(x0, x1, .3)} ${mix(y0, y1, .5)} ${x1} ${y1}Q${mix(x0, x1, .34) + 7} ${mix(y0, y1, .5)} ${x0 + 2} ${y0}z`, k ? '#3d1d20' : '#7f3f2b', { opacity: .55 }); }
    s += path('M1368 312C1358 348 1344 376 1330 402 1348 396 1356 414 1370 398 1380 414 1392 396 1402 408 1412 394 1424 416 1438 400 1448 414 1460 402 1482 410 1462 376 1450 346 1442 312z', '#74453a') + path('M1404 312V408C1412 394 1424 416 1438 400 1448 414 1460 402 1482 410 1462 376 1450 346 1442 312z', '#44222180');
    s += LAVA.map((d, i) => curve(d, '#4a1a16', 11 - i * 2.4) + curve(d, '#ff7a2a', 7 - i * 2) + curve(d, '#ffd36a', 2.6 - i * .6)).join('');
    s += ell(1405, 312, 38, 8, '#2f1718') + path('M1370 313C1380 320 1396 322.500 1405 322.500 1418 322.500 1432 320 1440 313 1430 317 1416 318.500 1405 318.500 1392 318.500 1378 316 1370 313z', '#ffb14a');
    return s;
  }

  function hillS() {
    K.seed(23); let s = `<defs>${grad('h1', '#7fa060', '#93ad5e')}${grad('h2', '#56794a', '#7e9c52')}${grad('cl', '#a77f63', '#7c5d50')}</defs>`;
    s += path('M742 645C748 618 790 604 850 590 910 574 950 588 994 584 1010 582 1020 576 1030 578L1058 578C1076 574 1100 588 1140 580 1200 566 1250 590 1320 578 1400 564 1470 588 1550 572 1640 556 1690 566 1760 560V700H760z', 'url(#§h1)');
    s += path('M1090 588C1140 580 1200 566 1250 588 1330 578 1400 564 1470 588 1550 572 1640 556 1690 566 1760 560V700H1060C1090 660 1080 610 1090 588z', 'url(#§h2)', { opacity: .8 });
    /* the step the water falls over, its gorge */
    s += path('M972 590C990 566 1008 558 1022 562L1066 562C1082 556 1102 566 1116 588L1112 650C1060 664 1020 664 978 650z', 'url(#§cl)') + path('M1066 562C1082 556 1102 566 1116 588L1112 650C1096 655 1080 658 1062 659z', '#5b4344', { opacity: .7 }) + curve('M984 588l34 4M980 606l38 4M1070 584l32-4M1070 604l38-4M982 624l36 3', '#5f474a', 2, { opacity: .5 });
    for (let i = 0; i < 44; i++) { const x = R(772, 975); s += pine(x, 612 + R(-14, 12) - (x > 840 ? 8 : 0), R(.55, .95), ['#4c8560', '#2f5f4b', '#4f3b2a']); }
    for (let i = 0; i < 60; i++) { const x = R(1096, 1720); s += pine(x, 604 + R(-14, 22), R(.5, .95), ['#477c56', '#2b5844', '#4f3b2a']); }
    return s;
  }
  const BLADES = [[1470, 590, 1.15], [1530, 580, 1.25], [1592, 574, 1.1], [1180, 584, .9]];   // the wind farm: drawn live

  /* the city: towers, and the same windows again for the night picture */
  let WIN = '';
  function tower(x, y, w, h, f, s, win, o = {}) {
    const q = w * .34, cols = Math.max(2, Math.round(w / 7)), gap = w / cols, rows = Math.floor((h - 8) / 7); let a = rect(x, y - h, w, h, f) + poly([[x + w, y - h], [x + w + q, y - h + q * .34], [x + w + q, y - q * .1], [x + w, y]], s), d = '', e = '';
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const X = (x + gap * (i + .22)).toFixed(1), Y = (y - h + 6 + j * 7).toFixed(1), z = `M${X} ${Y}h${(gap * .56).toFixed(1)}v3.6h-${(gap * .56).toFixed(1)}z`; d += z; if (R() < .62) e += z; }
    WIN += path(e, ['#ffd98a', '#ffe9b8', '#ffc766', '#cfeaff'][R(0, 3.4) | 0]);
    if (o.top === 'step') a += rect(x + w * .2, y - h - 9, w * .6, 9, f) + rect(x + w * .62, y - h - 9, w * .18, 9, s); if (o.top === 'mast') { a += line([[x + w / 2, y - h], [x + w / 2, y - h - 26]], s, 2.4); WIN += circ(x + w / 2, y - h - 27, 2.2, '#ff5a4a'); } if (o.top === 'slope') a += poly([[x, y - h], [x + w, y - h - 16], [x + w, y - h]], f) + poly([[x + w, y - h - 16], [x + w + q, y - h + q * .34 - 8], [x + w + q, y - h + q * .34], [x + w, y - h]], s);
    return a + path(d, win, { opacity: .85 });
  }
  function twin(x, y, h) {   // the pair of towers with a bridge between them
    const one = X => { let a = ''; [[15, 0, .7], [12.500, .7, .14], [9.500, .84, .08], [6, .92, .05]].forEach(([w, f, k]) => { a += rect(X - w, y - h * (f + k), w * 2, h * k + 1, '#dfe9ea') + rect(X + w * .25, y - h * (f + k), w * .75, h * k + 1, '#93acb4'); for (let Y = y - h * f - 5; Y > y - h * (f + k); Y -= 6) { a += line([[X - w, Y], [X + w, Y]], '#6d919c', 1.6, { style: 'stroke-linecap:butt' }); WIN += line([[X - w + 1, Y], [X + w - 1, Y]], '#ffedc0', 1.7, { style: 'stroke-linecap:butt', 'stroke-dasharray': `${R(3, 7).toFixed(1)} ${R(1, 4).toFixed(1)}`, opacity: .9 }); } }); a += poly([[X - 4, y - h * .97], [X, y - h * 1.16], [X + 4, y - h * .97]], '#eef4f4'); WIN += circ(X, y - h * 1.16, 2, '#ff6a58'); return a; };
    return rect(x + 10, y - h * .46, 34, 5, '#c3d3d6') + line([[x + 12, y - h * .37], [x + 26, y - h * .455], [x + 41, y - h * .37]], '#c3d3d6', 2) + one(x) + one(x + 54);
  }
  function landS() {
    K.seed(31); WIN = ''; let s = `<defs>${grad('l1', '#a3b962', '#b4c069')}${grad('l2', '#8ba653', '#9fb65b')}${grad('sd', '#f3dfae', '#e3c688')}${grad('ck', '#f3e2bd', '#b98d5c')}</defs>`;
    /* the plain and its shore */
    s += path('M668 640C690 628 720 622 760 616 840 606 940 626 1040 624 1200 620 1400 612 1760 606V960H640C660 900 640 860 690 838 740 822 768 808 800 796 838 784 846 752 832 730 800 718 764 716 742 712 706 700 684 688 660 676 650 652 668 640z', 'url(#§sd)');
    s += path('M684 640C710 628 740 622 770 618 850 610 940 628 1040 626 1200 622 1400 614 1760 608V960H700C704 900 690 868 730 846 780 826 800 812 830 800 862 784 866 752 850 726 816 708 780 706 768 706 730 700 706 688 684 674 668 654 684 640z', 'url(#§l1)');
    s += path('M1090 660C1200 640 1400 650 1760 636V960H980C1010 880 960 800 1000 740 1020 706 1040 672 1090 660z', 'url(#§l2)');
    /* fields: strips of crops, each with its rows */
    const field = (a, c, l, m = 6) => { let o = poly(a, c); for (let i = 1; i < m; i++) { const t = i / m, e = (p, q) => [mix(p[0], q[0], t), mix(p[1], q[1], t)]; o += line([e(a[0], a[1]), e(a[3], a[2])], l, 1.7); } return o + `<path d="M${a.map(p => p.join(' ')).join('L')}Z" fill="none" stroke="#6f8c45" stroke-width="2.4"/>`; };
    s += field([[1462, 650], [1540, 646], [1570, 676], [1470, 681]], '#e6b94a', '#c4902f', 7) + field([[1540, 646], [1640, 641], [1696, 668], [1570, 676]], '#7f9f3f', '#5f7f30', 6) + field([[1470, 681], [1570, 676], [1606, 718], [1482, 724]], '#6b9040', '#4f7130', 8) + field([[1570, 676], [1696, 668], [1770, 708], [1606, 718]], '#f0cf6e', '#cda045', 7) + field([[1482, 724], [1606, 718], [1650, 770], [1494, 777]], '#a9743f', '#875528', 9) + field([[1606, 718], [1770, 708], [1800, 760], [1650, 770]], '#94b04a', '#6f8f38', 8);
    s += field([[1130, 806], [1240, 802], [1230, 850], [1090, 856]], '#e6b94a', '#c4902f', 9) + field([[1240, 802], [1352, 797], [1370, 846], [1230, 850]], '#7f9f3f', '#5f7f30', 8) + field([[1352, 797], [1482, 790], [1530, 838], [1370, 846]], '#f0cf6e', '#cda045', 9) + field([[1090, 662], [1160, 658], [1150, 678], [1070, 677]], '#d9b24a', '#b58a30', 7);
    /* an ox-bow lake, left behind by the river */
    s += curve('M884 676c-52-7-92 5-86 23 6 15 46 19 80 11', '#7f9950', 17) + curve('M884 675c-52-7-92 5-86 23 6 15 46 19 80 11', '#4aa3b4', 11) + curve('M874 672c-42-4-72 6-68 20', '#a9dce0', 2.4);
    /* the river's banks; the water itself is drawn live */
    s += path(ribbon(RIV.slice(0, 14), 16, 3), '#7d9648') + path(ribbon(RIV.slice(0, 14), 8, 1), '#cdbb80');
    /* roads and the bridge */
    s += curve('M1760 786C1660 790 1560 784 1500 786 1420 790 1380 786 1330 790 1240 800 1160 806 1100 826 1050 842 1010 850 960 848', '#efe2bd', 6.500);
    /* the city on the bank */
    s += path('M1164 690C1200 678 1300 676 1450 690 1470 700 1450 712 1420 712 1330 708 1240 704 1170 698z', '#8c9f63');
    const P = [['#e9dcc0', '#b39c78', '#4b7d8c'], ['#3f93a3', '#23606f', '#c8eef0'], ['#f4e8cd', '#bfa680', '#5a8694'], ['#d9683f', '#93401f', '#ffe3b8'], ['#56779c', '#35506f', '#d9e8f2'], ['#cfd9d4', '#8fa3a3', '#4b7d8c'], ['#2f7a86', '#1b4e5b', '#a8dfe2']];
    [[1188, 690, 24, 66, 0], [1214, 688, 26, 104, 1, 'mast'], [1246, 690, 20, 78, 5], [1366, 690, 26, 96, 6, 'slope'], [1398, 690, 26, 126, 4, 'mast'], [1430, 692, 22, 72, 2, 'step'], [1452, 696, 22, 46, 0]].forEach(([x, y, w, h, p, t]) => { s += tower(x, y, w, h, ...P[p], { top: t }); });
    s += twin(1290, 694, 168);
    [[1172, 697, 22, 34, 2], [1200, 698, 24, 50, 3], [1230, 700, 26, 40, 5], [1262, 702, 20, 56, 0, 'step'], [1322, 704, 24, 62, 1], [1352, 706, 26, 44, 3], [1384, 706, 24, 58, 0], [1414, 706, 28, 40, 4], [1448, 706, 20, 28, 2]].forEach(([x, y, w, h, p, t]) => { s += tower(x, y, w, h, ...P[p], { top: t }); });
    s += [1160, 1186, 1224, 1256, 1310, 1346, 1380, 1410, 1444, 1478].map((x, i) => tree(x, 706 + i * .9, .62)).join('');
    /* the village inside the bend */
    [[1076, 738, 20, 12], [1106, 734, 20, 12, '#fbeccb', '#8a4a2a'], [1138, 740, 24, 14], [1172, 736, 22, 13, '#ead0a0', '#a24425'], [1206, 742, 22, 13, '#fbeccb', '#b4532d'], [1092, 752, 24, 14, '#ead0a0', '#a24425'], [1128, 756, 24, 14, '#fbeccb', '#8a4a2a'], [1166, 754, 24, 14, '#f3e2c0', '#b4532d'], [1240, 746, 22, 13, '#f3e2c0', '#8a4a2a']].forEach(h => { s += house(...h); WIN += rect(h[0] + h[2] * .12, h[1] - h[3] * .72, h[2] * .2, h[3] * .34, '#ffd98a') + rect(h[0] + h[2] * .72, h[1] - h[3] * .72, h[2] * .2, h[3] * .34, '#ffd98a'); });
    s += rect(1148, 712, 13, 26, '#f7ead0') + rect(1156, 712, 5, 26, '#cdb78c') + poly([[1145, 713], [1154.500, 690], [1164, 713]], '#8a4a2a'); WIN += rect(1151, 718, 5, 7, '#ffd98a');   // the church, or the hall
    s += [1064, 1124, 1160, 1196, 1232, 1270].map((x, i) => tree(x, 760 - (i % 3) * 9, .6)).join('');
    for (let i = 0; i < 34; i++) { const x = R(860, 1020), y = R(770, 850); if (x > 880 && !(y < 800 && x < 900)) s += tree(x, y + (x < 830 ? 0 : 18), R(.6, .95), ['#6f9a45', '#47753a', '#5a4027']); } for (let i = 0; i < 20; i++) s += tree(R(760, 985), R(634, 662), R(.4, .6), ['#6f9a45', '#4a7a3c', '#5a4027']);
    
    return s;
  }
  const ROAD = [[1760, 786], [1660, 788], [1560, 785], [1500, 786], [1420, 789], [1330, 790], [1240, 800], [1160, 808], [1100, 826], [1040, 844], [960, 848]];

  /* the headland, its cliffs, arch and stack, and the lighthouse */
  function capeS() {
    K.seed(41); let s = `<defs>${grad('ck', '#fff3d8', '#d9ad75')}${grad('cs', '#c99a66', '#8f6440')}${grad('gr', '#b3c667', '#8fa850')}</defs>`;
    s += path('M404 800C430 792 470 790 520 792 620 797 740 812 860 838V965H664C640 930 604 910 566 902 520 896 486 896 470 896 462 880 440 878 432 896 420 898 412 894 402 896 392 870 406 830 404 800z', 'url(#§ck)');
    s += path('M556 797C620 802 740 812 860 838V965H664C640 930 610 912 588 906 596 876 584 846 556 797z', 'url(#§cs)') + path('M432 896C440 878 462 880 470 896L466 900H436z', '#5f4030');
    s += curve('M404 832q60 8 156 6M402 852q66 8 176 6M400 872q30 6 66 4M484 876q50 4 104 2', '#b8834e', 3, { opacity: .6 }) + curve('M582 838q60 6 120 24M592 858q60 8 116 28M592 880q56 8 96 26', '#7c5436', 3, { opacity: .5 }) + [[450, 816, 448, 892], [498, 818, 502, 894], [536, 818, 540, 892], [636, 830, 640, 904]].map(a => line([[a[0], a[1]], [a[2] + 5, (a[1] + a[3]) / 2], [a[2], a[3]]], '#9c6b3e', 2, { opacity: .45 })).join('');
    s += path('M404 800C430 792 470 790 520 792 620 797 740 812 860 838 960 858 1060 878 1180 890V965H748C744 930 730 890 690 862 650 838 600 822 552 817 500 814 440 814 405 812z', 'url(#§gr)') + path('M404 806C450 806 520 808 570 811 650 820 720 850 752 900 764 922 768 945 770 965H748C744 930 730 890 690 862 650 838 600 822 552 817 500 814 440 814 405 812z', '#6f8c3f', { opacity: .6 });
    s += [[724, 846, .7], [772, 852, .85], [842, 862, .8], [890, 884, 1], [812, 884, .95], [952, 884, .9], [1010, 896, 1]].map(p => tree(...p)).join('') + curve('M520 800C600 806 700 824 780 852 830 870 860 890 880 920', '#ead9a8', 4);
    s += path('M300 900C298 868 306 844 312 826 322 818 338 818 346 826 352 850 356 874 362 900z', '#f0d5a4') + path('M332 820C340 820 346 826 346 826 352 850 356 874 362 900H340C344 874 340 846 332 820z', '#a87846') + path('M308 830q20-14 40 0l-2 7q-18-7-36 0z', '#a2b95a') + curve('M304 854q24 6 48 2M302 876q26 6 56 2', '#b07f4c', 2.6, { opacity: .6 }) + path('M236 903c2-14 12-22 24-22s20 8 26 22z', '#e4c390') + path('M262 881c10 0 18 8 24 22h-18z', '#9c6f42');
    /* lighthouse */
    s += path('M446 796L451 694H473L478 796z', '#fffaf0') + path('M464 694H473L478 796H466z', '#c9cfd0') + path('M449.600 722.500L448.300 748H475.700L474.400 722.500zM447 774L446 796H478L477 774z', '#d8452f') + path('M464.500 722.500H474.400L475.700 748H465zM465.400 774H477L478 796H466z', '#a02c20') + rect(446, 688, 32, 6, '#34434c') + rect(452, 670, 20, 18, '#e8f3f3') + rect(465, 670, 7, 18, '#a7bcc0') + path('M449 671L462 657 475 671z', '#d8452f') + path('M462 657L475 671H464z', '#a02c20') + circ(462, 655, 2.500, '#34434c') + rect(457, 780, 9, 16, '#5a3a2c') + house(492, 797, 32, 18, '#fbf3df', '#b4532d') + house(536, 799, 24, 14, '#fbf3df', '#8a4a2a');
    return s;
  }
  const capeLit = () => rect(504, 783, 7, 8, '#ffd98a') + rect(542, 789, 6, 6, '#ffd98a') + rect(453, 671, 18, 16, '#fff3bf');

  /* the ledge in front, with two walkers reading their map, and the trees that frame the land */
  const FIR = ['#2f6b52', '#1b4438', '#0f2c27'];
  function fir(x, y, h, w, c = FIR) {
    let a = rect(x - h * .018, y - h * .14, h * .036, h * .16, '#4a3325'), n = 8; const q = (u, v) => `${u.toFixed(1)} ${v.toFixed(1)}`;
    for (let i = 0; i < n; i++) {   // boughs from the ground up, each a skirt with a scalloped hem, the left half lit
      const t = i / n, yb = y - h * .07 - h * .84 * t, W = w * (1 - t * .88) * .52, H = h * .26 * (1 - t * .3), hem = (x0, x1, m) => { let d = ''; for (let k = 0; k < m; k++) { const u = mix(x0, x1, (k + .5) / m), v = mix(x0, x1, (k + 1) / m), dip = z => yb - Math.pow(Math.abs(z - x) / W, 1.500) * H * .16; d += `Q${q(u, dip(u) + H * .13)} ${q(v, dip(v) - H * .03)}`; } return d; };
      const side = sg => `M${q(x, yb - H)}Q${q(x + sg * W * .34, yb - H * .42)} ${q(x + sg * W, yb - H * .16)}`; a += path(side(1) + hem(x + W, x - W, 6) + `Q${q(x - W * .34, yb - H * .42)} ${q(x, yb - H)}z`, i % 2 ? c[1] : c[3] || '#173d33') + path(side(-1) + hem(x - W, x - W * .1, 3) + 'z', c[0], { opacity: .85 });
    }
    return a;
  }
  function frontS() {
    K.seed(53); let s = `<defs>${grad('g1', '#7da04a', '#3f6a38')}${grad('g2', '#4f7f42', '#2a5238')}${grad('rk', '#8d7c70', '#4c4144')}</defs>`;
    s += path('M600 980C660 946 740 922 840 914 940 908 1020 906 1110 898 1180 892 1230 894 1290 890 1400 880 1500 860 1780 838V980H600z', 'url(#§g1)');
    s += path('M820 980C900 950 1040 930 1120 928 1240 926 1300 936 1420 918 1540 900 1640 890 1780 884V980z', 'url(#§g2)');
    s += path('M1046 914C1066 896 1120 886 1180 886 1232 884 1280 888 1300 900 1310 912 1298 924 1276 928 1220 938 1146 938 1090 933 1056 928 1042 922 1046 914z', 'url(#§rk)') + path('M1054 908C1078 893 1126 886 1180 886 1232 884 1280 888 1300 900 1254 911 1130 914 1054 908z', '#b3a191');
    for (let i = 0; i < 90; i++) { const x = R(790, 1720), y = 962 - Math.max(0, x - 760) * .078 + R(-4, 26); s += curve(`M${x} ${y}q${R(-6, -2)}-8 ${R(-9, -3)}-${R(10, 18)}M${x + 3} ${y}q1-10 ${R(1, 5)}-${R(12, 20)}M${x + 6} ${y}q4-7 ${R(6, 11)}-${R(9, 14)}`, ['#a9c763', '#86ab4d', '#c9d777'][i % 3], 2, { opacity: .85 }); }
    for (let i = 0; i < 26; i++) { const x = R(860, 1700), y = 958 - Math.max(0, x - 760) * .074 + R(0, 22); s += circ(x, y, R(2.2, 3.6), ['#fff6dc', '#ffcf5a', '#ff8f6a'][i % 3]); }
    s += fir(1530, 902, 236, 118) + fir(1700, 900, 400, 200) + fir(1602, 912, 320, 160) + fir(1462, 908, 150, 80) + fir(1650, 930, 220, 124);
    /* the two walkers, seen from behind: one points, one holds the map */
    const walker = (x, y, k, coat, dark, pack, packD, legs, hair, skin, arms) => g(`translate(${x} ${y}) scale(${k})`, path('M-10-44L-11-2h9L0-34 3-2h9L10-44z', legs) + path('M0-34L3-2h9L10-44H1z', '#0b1520', { opacity: .28 }) + path('M-12-3h11v5h-13zM3-3h10l2 5H3z', '#4a2f22') + arms + path('M-13-78C-12-86-6-89 0-89S12-86 13-78L14-40H-14z', coat) + path('M4-89C9-88 12-86 13-78L14-40H5z', dark) + path('M-10-82C-10-87 10-87 10-82L11-50C11-46-11-46-11-50z', pack) + path('M3-86C8-86 10-84 10-82L11-50C11-47 7-46.500 3-46.500z', packD) + rect(-7, -66, 14, 13, packD, { rx: 2.500 }) + rect(-11, -92, 22, 7, '#d9c9a4', { rx: 3.500 }) + rect(-3, -96, 6, 8, skin) + circ(0, -104, 9.500, skin) + hair);
    s += walker(1098, 913, 1.32, '#e2572f', '#ad3a1e', '#2f6f86', '#1f4e61', '#33475c', path('M-10-103C-11-116 11-117 10-103 10-97 8-94 6-93H-6C-8-94-10-97-10-103z', '#2a1c18') + path('M-3-97q3 12 -1 20 7-6 6-20z', '#2a1c18'), '#c98f62', curve('M-11-76L-34-91-56-102', '#e2572f', 8) + circ(-59, -103.500, 4, '#c98f62') + curve('M12-76L21-58 20-46', '#ad3a1e', 8));
    s += walker(1222, 912, 1.4, '#f2b33a', '#c4841d', '#7a4a86', '#573062', '#2f3f3a', path('M-11-105C-11-118 11-118 11-105z', '#3b7a68') + rect(-13, -107, 26, 4, '#2b5c4e', { rx: 2 }) + path('M-9-103q9 6 18 0l-2 8h-14z', '#3a241a'), '#e0b088', curve('M-12-74L-26-60-34-62', '#f2b33a', 8) + curve('M12-74L24-58 16-54', '#c4841d', 8) + g('translate(-46 -66) rotate(-8)', path('M-20-12L-7-16 7-12 20-16V9L7 13-7 9-20 13z', '#fbf4df') + path('M-7-16L7-12V13L-7 9z', '#e2d5b2') + curve('M-16-4q8 6 14-2t14 6M-14 6q12-8 28-2', '#4c9aa8', 2) + circ(11, -6, 2.200, '#d8452f')));
    s += line([[1136, 914], [1125, 850]], '#d9c9a4', 3);
    return s;
  }
  // name, svg, how far it moves with the pointer, haze (share of the horizon's colour at its foot)
  const PARTS = [['far', farS, 1, .42], ['mount', mountS, 2, .2], ['hill', hillS, 3, .1], ['land', landS, 4, .05], ['cape', capeS, 5, 0], ['front', frontS, 7, 0]];

  /* ---------- the engine ---------- */
  function start(host) {
    const cv = document.createElement('canvas'), c = cv.getContext('2d', { alpha: false }); host.append(cv);
    const L = {}, P = {}; let W = 0, H = 0, S = 1, D = 1, X0 = 0, Y0 = 0, tall = false, t = still ? .468 : .9, want = .455, now = 0, last = 0, on = false, raf = 0, drag = null, free = 0, px = 0, pxT = 0, sy = 0, boom = 0, slow = 0, lite = false, ready = false, turn = 0, M0 = 16, sprite = null;
    const mk = (w, h) => { const e = document.createElement('canvas'); e.width = Math.max(1, Math.round(w)); e.height = Math.max(1, Math.round(h)); return e; };
    const svg = body => { const id = 'gw' + (++uid) + '-', vb = `${X0 - M0} ${Y0} ${W / S + M0 * 2} ${H / S}`; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${Math.round((W / S + M0 * 2) * S * D)}" height="${Math.round(H * D)}" preserveAspectRatio="none">${body.replace(/§/g, id)}</svg>`; };
    const shot = body => new Promise(ok => { const i = new Image(), u = URL.createObjectURL(new Blob([svg(body)], { type: 'image/svg+xml' })); i.onload = () => { const e = mk((W / S + M0 * 2) * S * D, H * D); e.getContext('2d').drawImage(i, 0, 0, e.width, e.height); URL.revokeObjectURL(u); ok(e); }; i.onerror = () => { console.error('picture part failed'); ok(mk(1, 1)); }; i.src = u; });
    let art = null, job = 0;
    async function size() {
      const r = host.getBoundingClientRect(); if (!r.width || !r.height || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1 && ready)) return; const me = ++job;
      W = r.width; H = r.height; D = Math.min(lite ? 1 : 1.5, devicePixelRatio || 1, Math.sqrt(3.3e6 / (W * H))); tall = W / H < 1.12;
      S = tall ? W / (W < 620 ? 770 : 900) : Math.max(W / 1600, H / 1010); X0 = 1600 - W / S; Y0 = 950 - H / S; if (tall) X0 = W < 620 ? 836 : 740;
      cv.width = Math.round(W * D); cv.height = Math.round(H * D);
      if (!art) art = PARTS.map(p => [p[0], p[1]()]).concat([['win', '']]); art[6][1] = WIN + capeLit();
      const im = await Promise.all(art.map(a => shot(a[1]))); if (me !== job) return;
      art.forEach((a, i) => { L[a[0]] = im[i]; P[a[0]] = mk(im[i].width, im[i].height); });
      for (const k in WP) delete WP[k]; ready = true; light(hour(t), true); draw(0); go();
    }
    const WP = {}, p2 = (k, d) => WP[k] || (WP[k] = new Path2D(d));
    /* the light of the hour on each still part: its colours times the light, brighter toward the sun, with haze at its foot */
    const sunAt = q => { const day = q < .5, u = day ? q / .5 : (q - .5) / .5, a = Math.PI * u, xr = tall ? 1590 : 1330, xl = tall ? 868 : 742, top = tall ? (W < 620 ? 236 : 210) : Math.max(Y0 + 70, 90); return { x: mix(xr, xl, u), y: 612 - Math.sin(a) * (612 - top), day }; };
    function light1(p, q) {
      const src = L[p[0]], e = P[p[0]], k = e.getContext('2d'), s = sunAt(q.t), sx = (s.x - X0 + M0) * S * D, sy2 = (s.y - Y0) * S * D, f = p[3];
      k.globalCompositeOperation = 'copy'; k.drawImage(src, 0, 0); k.globalCompositeOperation = 'multiply';
      const w = s.day ? 1 - q.night : .35, a = k.createRadialGradient(sx, sy2, 0, sx, sy2, 900 * S * D), hot = blend(q.tint, s.day ? [255, 246, 226] : [150, 176, 226], .75 * w); a.addColorStop(0, rgb(hot)); a.addColorStop(.5, rgb(q.tint)); a.addColorStop(1, rgb(blend(q.tint, q.top, .22 * (1 - q.night * .5)))); k.fillStyle = a; k.fillRect(0, 0, e.width, e.height);
      if (p[0] === 'front' || p[0] === 'cape') { const b = p[0] === 'front' ? .72 : .9; k.fillStyle = rgb([255 * b, 255 * b, 255 * b]); if (q.t > .4 || q.t < .05) k.fillRect(0, 0, e.width, e.height); }
      k.globalCompositeOperation = 'source-atop'; if (q.night > .05) { k.fillStyle = rgb([30, 52, 110], .2 * q.night); k.fillRect(0, 0, e.width, e.height); }
      if (f) { const y = v => (v - Y0) * S * D, a2 = k.createLinearGradient(0, y(280), 0, y(670)); a2.addColorStop(0, rgb(q.haze, f * .45)); a2.addColorStop(1, rgb(q.haze, Math.min(.95, f * 1.9))); k.fillStyle = a2; k.fillRect(0, 0, e.width, e.height); }
      k.globalCompositeOperation = 'destination-in'; k.drawImage(src, 0, 0); k.globalCompositeOperation = 'source-over';
    }
    function light(q, all) { if (all) PARTS.forEach(p => light1(p, q)); else { light1(PARTS[turn], q); turn = (turn + 1) % PARTS.length; } }

    /* ---------- what moves ---------- */
    const rnd = (() => { let s = 77; return (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + s / 2147483647 * (b - a); }; })();
    const STARS = Array.from({ length: 190 }, () => [rnd(-1100, 1650), rnd(-800, 560), Math.pow(rnd(), 3) * 1.7 + .6, rnd(0, 9)]);
    const CLOUDS = [[.2, 150, 1.5, 3, 0], [.62, 250, 1.050, 4.200, 0], [.86, 96, 1.250, 2.600, 0], [.42, 350, .8, 5, 0], [.12, 452, .62, 4, 1], [.62, 486, .74, 3, 1]].map(([x, y, k, v, front]) => { const n = 6, b = Array.from({ length: n }, (_, j) => { const m = 1 - Math.abs(j - 2.300) / 3.600; return [(j - 2.500) * 31 + rnd(-5, 5), 15 + m * 24 + rnd(-3, 5)]; }); return { x, y, k, v, front, b }; });
    const PUFF = Array.from({ length: 34 }, (_, i) => ({ a: i / 34, o: rnd(-1, 1), r: rnd(.8, 1.25) })), GLINT = Array.from({ length: 150 }, () => [rnd(-1, 1), Math.pow(rnd(), 1.7), rnd(0, TAU), rnd(.7, 1.7)]), WAVES = Array.from({ length: 70 }, () => [rnd(-1200, 900), Math.pow(rnd(), 1.4), rnd(20, 70), rnd(0, TAU)]);
    const FLOCK = Array.from({ length: 9 }, (_, i) => [((i + 1) >> 1) * 17 + rnd(-3, 3), ((i + 1) >> 1) * (i % 2 ? 9 : -7) + rnd(-3, 3), rnd(0, 6)]), LAMPS = [0, .13, .27, .42, .55, .7, .86], SPARK = [];
    const along = (a, u) => { u = clamp(u) * (a.length - 1); const i = Math.min(a.length - 2, u | 0), f = u - i; return [mix(a[i][0], a[i + 1][0], f), mix(a[i][1], a[i + 1][1], f)]; };
    const disc = (x, y, r) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); };
    const part = (k, d, name = k) => { const e = P[name]; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(e, Math.round((-M0 * S - pxT * d * 1.7) * D), Math.round(Math.min(sy, 900) * (7 - d) * .02 * D)); world(d); };
    const world = d => c.setTransform(S * D, 0, 0, S * D, (-X0 * S - pxT * d * 1.7) * D, (-Y0 * S + Math.min(sy, 900) * (7 - d) * .02) * D);
    function cloud(o, q, a) {   // heaps on a flat base, the underside in shade
      const k = o.k, B = o.b, n = B.length - 1, heap = (dx, dy, f) => { c.beginPath(); B.forEach(b => disc(b[0] + dx, -b[1] * f + dy, b[1] * f)); c.rect(B[0][0] + dx, dy - 24 * f, B[n][0] - B[0][0], 24 * f); c.fill('nonzero'); };
      if (a < .02) return; c.save(); c.globalAlpha = a; c.translate(o.X, o.y); c.scale(k, k); c.fillStyle = rgb(blend(q.cloud, q.mid, .42)); heap(0, 0, 1); c.fillStyle = rgb(q.cloud); heap(-3, -7, .92); c.restore();
    }

    function draw(dt) {
      const q = hour(t), s = sunAt(q.t), W0 = W / S, H0 = H / S, tm = now, nt = q.night; world(0);
      /* sky */
      let a = c.createLinearGradient(0, Y0, 0, 606); a.addColorStop(0, rgb(q.top)); a.addColorStop(tall ? .62 : .5, rgb(blend(q.top, q.mid, .8))); a.addColorStop(.8, rgb(blend(q.mid, q.hor, .5))); a.addColorStop(1, rgb(q.hor)); c.fillStyle = a; c.fillRect(X0 - 40, Y0 - 40, W0 + 80, 680 - Y0);
      const st = ss(.45, .95, nt); if (st > 0) { for (const e of STARS) { if (e[0] < X0 || e[0] > X0 + W0 || e[1] < Y0) continue; c.fillStyle = `rgba(255,250,235,${st * (.45 + .5 * Math.abs(Math.sin(tm * .7 + e[3])))})`; c.beginPath(); c.arc(e[0], e[1], e[2], 0, TAU); c.fill(); }
        const sh = (tm * .09) % 1; if (sh < .1) { const u = sh / .1, x = X0 + W0 * .82 - u * 260, y = Y0 + 70 + u * 90, b = c.createLinearGradient(x, y, x + 90, y - 31); b.addColorStop(0, `rgba(255,255,255,${st * Math.sin(u * 3.14)})`); b.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = b; c.lineWidth = 2.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 90, y - 31); c.stroke(); } }
      /* the sun or the moon with its light */
      const r = tall ? 44 : 50, low = ss(.55, 0, Math.sin(Math.PI * (s.day ? q.t * 2 : (q.t - .5) * 2)));
      a = c.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.day ? 470 : 260); const gl = s.day ? blend([255, 246, 214], [255, 176, 92], low) : [176, 200, 246]; a.addColorStop(0, rgb(gl, s.day ? .85 : .42)); a.addColorStop(.18, rgb(gl, s.day ? .42 : .2)); a.addColorStop(1, rgb(gl, 0)); c.globalCompositeOperation = 'screen'; c.fillStyle = a; c.fillRect(s.x - 480, s.y - 480, 960, 960); c.globalCompositeOperation = 'source-over';
      /* calm, darker ground behind the words */
      if (tall) { a = c.createLinearGradient(0, Y0, 0, Y0 + H0 * .6); a.addColorStop(0, rgb(q.top, .8)); a.addColorStop(.72, rgb(q.top, .5)); a.addColorStop(1, rgb(q.top, 0)); c.fillStyle = a; c.fillRect(X0 - 40, Y0, W0 + 80, H0 * .6); }
      else { a = c.createLinearGradient(X0, 0, X0 + W0 * .62, 0); a.addColorStop(0, rgb(q.top, .92)); a.addColorStop(.5, rgb(q.top, .62)); a.addColorStop(1, rgb(q.top, 0)); c.fillStyle = a; c.fillRect(X0 - 40, Y0, W0 + 80, 606 - Y0); a = c.createLinearGradient(0, 500, 0, 606); a.addColorStop(0, rgb(q.hor, 0)); a.addColorStop(1, rgb(q.hor, .55)); c.fillStyle = a; c.fillRect(X0 - 40, 500, W0 + 80, 106); }
      if (s.day) { c.fillStyle = rgb(blend([255, 252, 236], [255, 214, 130], low)); c.beginPath(); c.arc(s.x, s.y, r, 0, TAU); c.fill(); }
      else { c.fillStyle = '#f6f1dc'; c.beginPath(); c.arc(s.x, s.y, r * .86, 0, TAU); c.fill(); c.fillStyle = 'rgba(176,186,206,.55)'; c.beginPath(); disc(s.x - 14, s.y - 8, 9); disc(s.x + 12, s.y + 10, 12); disc(s.x + 14, s.y - 17, 5); disc(s.x - 12, s.y + 18, 5); c.fill(); }
      P.sun = s;
      const span = W0 + 460; CLOUDS.forEach(o => { if (o.front || (tall && o.y < 160)) return; o.X = X0 - 230 + ((o.x * span + tm * o.v * 1.500) % span); if (o.y - 90 * o.k < Y0) return; cloud(o, q, (tall ? 1 : ss(.5, .64, (o.X - 110 * o.k - X0) / W0)) * ss(0, 120, X0 + W0 + 200 - o.X) * (1 - nt * .45)); });
      part('far', 1);
      /* sea */
      world(1); const SH = 600; a = c.createLinearGradient(0, SH, 0, 960); const deep = blend(q.top, [8, 52, 74], .45); a.addColorStop(0, rgb(blend(q.hor, q.mid, .35))); a.addColorStop(.12, rgb(blend(q.mid, deep, .35))); a.addColorStop(.55, rgb(blend(q.mid, deep, .85))); a.addColorStop(1, rgb(deep)); c.fillStyle = a; c.fillRect(X0 - 40, SH, W0 + 80, 380);
      a = c.createLinearGradient(X0, 0, X0 + W0 * .55, 0);
      c.lineCap = 'round'; for (const w of WAVES) { const y = SH + 8 + w[1] * 330, k = .35 + w[1] * 1.5, x = w[0] + Math.sin(tm * .25 + w[3]) * 14 * k; if (x < X0 - 90 || x > X0 + W0) continue; c.strokeStyle = rgb(blend(q.hor, [255, 255, 255], .35), (.1 + .16 * Math.abs(Math.sin(tm * .5 + w[3])))); c.lineWidth = 1 + k; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w[2] * k * .25, y - 3 * k, x + w[2] * k * .5, y); c.quadraticCurveTo(x + w[2] * k * .75, y + 3 * k, x + w[2] * k, y); c.stroke(); }
      const gw = s.day ? mix(.2, 1, low) : .75, gc = s.day ? blend([255, 255, 240], [255, 206, 120], low) : [226, 234, 250], gx = Math.min(s.x, 760); for (const e of GLINT) { const y = SH + 2 + e[1] * 330, w = 26 + e[1] * 120, x = gx + e[0] * w * (.5 + e[1]), al = gw * Math.max(0, Math.sin(tm * e[3] * 1.6 + e[2])); if (al < .04) continue; const l = (7 + e[1] * 40) * e[3]; c.fillStyle = rgb(gc, al * (.9 - e[1] * .45)); c.beginPath(); c.ellipse(x, y, l / 2, .9 + e[1] * 2, 0, 0, TAU); c.fill(); }
      ship(q, tm);
      /* smoke behind the rim, then the mountains */
      world(2); const pow = 1 + boom * .9; for (const o of PUFF) { const u = (o.a + tm * .021 * (1 + boom * .4)) % 1, x = 1406 + u * u * 330 + u * 60 + o.o * (10 + u * 46), y = 322 - Math.pow(u, .72) * (tall ? 200 : 236) * pow + o.o * 16 * u, rr = (13 + u * 66) * o.r * mix(1, pow, .5), al = ss(0, .05, u) * (1 - ss(.5, 1, u)) * .96; const base = blend(blend([122, 100, 98], q.cloud, .22 + u * .3), q.top, .1 + nt * .55); c.fillStyle = rgb(base, al); c.beginPath(); c.arc(x, y, rr, 0, TAU); c.fill(); c.fillStyle = rgb(blend(base, u < .2 ? blend([255, 122, 50], q.cloud, u / .2) : q.cloud, .3), al * .6); c.beginPath(); c.arc(x - rr * .22, y - rr * .2, rr * .68, 0, TAU); c.fill(); }
      part('mount', 2);
      const fl = .75 + .25 * Math.sin(tm * 2.3) * Math.sin(tm * 1.1 + 1), hot = clamp(nt * .85 + .12 + boom); c.lineCap = 'round'; if (nt > .1 || boom) { c.globalCompositeOperation = 'lighter'; a = c.createRadialGradient(1404, 330, 0, 1404, 330, 190); a.addColorStop(0, `rgba(255,112,36,${.55 * hot * fl})`); a.addColorStop(1, 'rgba(255,80,20,0)'); c.fillStyle = a; c.fillRect(1210, 140, 390, 390); c.globalCompositeOperation = 'source-over'; }
      LAVA.forEach((d, i) => { const z = p2('lv' + i, d); c.strokeStyle = `rgba(255,${108 + 30 * fl | 0},38,${.35 + .65 * hot})`; c.lineWidth = (6.5 - i * 1.7) * (1 + boom * .5); c.stroke(z); c.strokeStyle = `rgba(255,226,130,${(.4 + .6 * hot) * fl})`; c.lineWidth = 2.6 - i * .6; c.setLineDash([16, 13]); c.lineDashOffset = -tm * 13; c.stroke(z); c.setLineDash([]); });
      sparks(dt);
      /* low cloud on the slopes */
      CLOUDS.forEach(o => { if (o.front) { o.X = 700 + ((o.x * 1100 + tm * o.v * 1.600) % 1100); cloud(o, q, .92 * ss(720, 860, o.X) * (1 - ss(1620, 1780, o.X)) * (1 - nt * .5)); } });
      c.save(); c.translate(1300, 588); c.scale(1, .13); a = c.createRadialGradient(0, 0, 0, 0, 0, 480); a.addColorStop(0, rgb(q.haze, .5)); a.addColorStop(.6, rgb(q.haze, .34)); a.addColorStop(1, rgb(q.haze, 0)); c.fillStyle = a; c.fillRect(-480, -480, 960, 960); c.restore();
      part('hill', 3); fall(q, tm); BLADES.forEach((b, i) => turbine(b, q, tm + i * 1.7));
      part('land', 4); river(q, tm, s); spray(q, tm); lamps(q, tm, nt);
      if (nt > .15) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = ss(.15, .75, nt); c.drawImage(L.win, Math.round((-M0 * S - pxT * 6.8) * D), 0); c.globalAlpha = 1; world(4); a = c.createRadialGradient(1320, 660, 0, 1320, 660, 230); a.addColorStop(0, `rgba(255,190,100,${.3 * nt})`); a.addColorStop(1, 'rgba(255,170,80,0)'); c.globalCompositeOperation = 'lighter'; c.fillStyle = a; c.fillRect(1090, 430, 460, 460); c.globalCompositeOperation = 'source-over'; }
      boats(q, tm); part('cape', 5); beam(q, tm, nt); if (nt > .3) { c.globalAlpha = nt; c.fillStyle = '#ffe9a8'; c.fillRect(453, 671, 18, 16); c.fillStyle = '#ffd98a'; c.fillRect(504, 783, 7, 8); c.fillRect(542, 789, 6, 6); c.globalAlpha = 1; }
      foam(q, tm); balloon(q, tm); birds(q, tm); part('front', 7);
    }
    function fall(q, tm) {   // the waterfall, and the spray at its foot
      const w = blend([255, 255, 255], q.tint, .55 + q.night * .3); c.fillStyle = rgb(blend(w, [120, 190, 214], .35)); c.fill(p2('wf', 'M1021 566C1026 561 1062 561 1067 566L1073 632H1015z')); c.strokeStyle = rgb(w); c.lineCap = 'butt';
      for (let i = 0; i < 8; i++) { c.lineWidth = 3.200; c.setLineDash([17 + i * 7 % 11, 6 + i % 3 * 3]); c.lineDashOffset = -tm * (56 + i * 5) - i * 9; c.beginPath(); c.moveTo(1024.500 + i * 5.600, 565); c.lineTo(1019.500 + i * 7, 632); c.stroke(); } c.setLineDash([]);
    }
    function spray(q, tm) { const w = blend([255, 255, 255], q.tint, .5 + q.night * .3); for (let i = 0; i < 14; i++) { const u = (i / 14 + tm * .2) % 1; c.fillStyle = rgb(w, .55 * (1 - u)); c.beginPath(); c.arc(1044 + (i % 2 ? 1 : -1) * (8 + u * 30) * ((i * 37 % 10) / 10 + .35), 631 - u * 20, 6 + u * 10, 0, TAU); c.fill(); } }
    function river(q, tm, s) {
      const z = p2('riv', ribbon(RIV)), a = c.createLinearGradient(1150, 640, 700, 760), sky = blend(q.hor, q.mid, .55), dp = blend(q.top, [8, 52, 74], .45); a.addColorStop(0, rgb(blend(sky, [70, 160, 184], .4 * (1 - q.night * .6)))); a.addColorStop(.6, rgb(blend(blend(q.mid, q.top, .3), [30, 120, 146], .42 * (1 - q.night)))); a.addColorStop(1, rgb(blend(q.mid, dp, .74))); const cut = (x, w, f) => { c.save(); c.beginPath(); c.rect(x, 600, w, 260); c.clip(); c.fillStyle = f; c.fill(z); c.restore(); }, e = c.createLinearGradient(866, 0, 752, 0), C6 = blend(blend(q.mid, q.top, .3), [30, 120, 146], .42 * (1 - q.night)), C7 = blend(C6, blend(q.mid, dp, .74), .15);   // it fades into the sea at its mouth
      e.addColorStop(0, rgb(C7)); e.addColorStop(1, rgb(C7, 0)); cut(866, 600, a); cut(740, 126, e); c.save(); c.beginPath(); c.rect(820, 600, 700, 260); c.clip();
      if (q.night > .2) { c.save(); c.clip(z); for (let i = 0; i < 24; i++) { const x = 1176 + i * 12.400, h = 26 + (i * 53 % 34); c.fillStyle = `rgba(255,${200 + i * 7 % 40},${120 + i * 31 % 80},${.5 * q.night * (.5 + .5 * Math.sin(tm * 1.3 + i * 1.9))})`; for (let k = 0; k < 5; k++) c.fillRect(x + Math.sin(tm * 1.2 + k * 1.4 + i) * 2.600, 700 + k * h / 4, 3.600, 3); } c.restore(); }
      const mid = p2('rl', sm(RIV.slice(1, 14))), up = p2('rl2', sm(RIV.slice(4, 14).map(p => [p[0] - p[2] * .12, p[1] - p[2] * .14]))), lo = p2('rl3', sm(RIV.slice(6, 14).map(p => [p[0] + p[2] * .1, p[1] + p[2] * .13]))), lc = blend(q.hor, [255, 255, 255], .45); c.lineCap = 'round';
      c.strokeStyle = rgb(lc, .5); c.lineWidth = 2; c.setLineDash([26, 34]); c.lineDashOffset = -tm * 17; c.stroke(mid); c.setLineDash([14, 52]); c.lineDashOffset = -tm * 13; c.stroke(up); c.setLineDash([20, 66]); c.lineDashOffset = -tm * 14; c.strokeStyle = rgb(lc, .35); c.stroke(lo); c.setLineDash([]); c.restore();
    }
    function lamps(q, tm, nt) { LAMPS.forEach((o, i) => { const back = i % 2, u = (o + tm * .011) % 1, p = along(ROAD, back ? 1 - u : u), y = p[1] + (back ? -1.500 : 1.500); if (nt < .5) { c.fillStyle = rgb(blend(hex(['#d8452f', '#fff6e0', '#2f6f86', '#f2b33a'][i % 4]), q.tint, .2)); c.beginPath(); c.roundRect ? c.roundRect(p[0] - 5, y - 5, 10, 5, 2) : c.rect(p[0] - 5, y - 5, 10, 5); c.fill(); } else { const dx = back ? 1 : -1; c.fillStyle = `rgba(255,240,190,${nt})`; c.beginPath(); disc(p[0] + dx * 4, y - 3, 2); c.fill(); const a = c.createRadialGradient(p[0] + dx * 12, y - 2, 0, p[0] + dx * 12, y - 2, 16); a.addColorStop(0, `rgba(255,230,160,${.5 * nt})`); a.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = a; c.fillRect(p[0] + dx * 12 - 16, y - 12, 32, 20); c.fillStyle = `rgba(255,70,50,${nt})`; c.beginPath(); disc(p[0] - dx * 4, y - 3, 1.500); c.fill(); } }); }
    function turbine(b, q, tm) { const w = rgb(blend([255, 253, 244], q.tint, .5 + q.night * .4)), d = rgb(blend([190, 200, 200], q.tint, .6 + q.night * .3)); c.save(); c.translate(b[0], b[1]); c.scale(b[2], b[2]); c.fillStyle = w; c.beginPath(); c.moveTo(-2.300, 0); c.lineTo(-1.200, -84); c.lineTo(1.200, -84); c.lineTo(2.300, 0); c.fill(); c.fillStyle = d; c.beginPath(); c.moveTo(.4, 0); c.lineTo(.2, -84); c.lineTo(1.200, -84); c.lineTo(2.300, 0); c.fill(); c.translate(0, -85); c.rotate(tm * .75); c.fillStyle = w; for (let i = 0; i < 3; i++) { c.rotate(TAU / 3); c.beginPath(); c.moveTo(-1.700, 0); c.bezierCurveTo(-3.400, -14, -1.200, -34, 0, -48); c.bezierCurveTo(1.800, -34, 2.200, -14, 1.700, 0); c.fill(); } c.fillStyle = d; c.beginPath(); c.arc(0, 0, 3.200, 0, TAU); c.fill(); c.restore(); }
    function sail(x, y, k, q, tm, col) { c.save(); c.translate(x, y + Math.sin(tm * 1.1 + x) * 1.500 * k); c.rotate(Math.sin(tm * .8 + x) * .035); c.scale(k, k); const m = v => rgb(blend(hex(v), q.tint, .45 + q.night * .35)); c.fillStyle = m('#ffffff'); c.beginPath(); c.moveTo(1, -6); c.quadraticCurveTo(24, -22, 3, -66); c.closePath(); c.fill(); c.fillStyle = m(col); c.beginPath(); c.moveTo(-2, -6); c.quadraticCurveTo(-20, -14, -2, -54); c.closePath(); c.fill(); c.fillStyle = m('#6b4630'); c.fillRect(-1, -68, 2, 66); c.fillStyle = m('#fbf3df'); c.beginPath(); c.moveTo(-26, -5); c.lineTo(30, -5); c.quadraticCurveTo(22, 7, 14, 7); c.lineTo(-16, 7); c.quadraticCurveTo(-23, 5, -26, -5); c.fill(); c.fillStyle = m('#d8452f'); c.fillRect(-23, 0, 46, 2.500); c.fillStyle = rgb(blend(q.hor, [255, 255, 255], .5), .5); c.beginPath(); c.ellipse(2, 9, 34, 2, 0, 0, TAU); c.fill(); if (q.night > .4) { c.fillStyle = `rgba(255,224,150,${q.night})`; c.beginPath(); c.arc(1, -69, 2.600, 0, TAU); c.fill(); } c.restore(); }
    function ship(q, tm) { const W0 = W / S, w = Math.max(700, 860 - X0 + 200), x = X0 - 120 + ((tm * 3.600 + w * .52) % w), y = 612, m = v => rgb(blend(hex(v), q.haze, .35 + q.night * .2)); if (W0 < 1000 && x > 860) return; c.save(); c.translate(x, y); c.scale(.62, .62); ['#e3a02c', '#2f7f86', '#d5673a', '#4a6b8f', '#b4452a', '#d9c79c', '#2f7f86', '#e3a02c', '#4a6b8f', '#d5673a'].forEach((v, i) => { c.fillStyle = m(v); c.fillRect(-46 + (i % 5) * 17, -23 - (i / 5 | 0) * 10, 16, 9.400); }); c.fillStyle = m('#fbf3df'); c.fillRect(44, -40, 16, 27); c.fillStyle = m('#93342a'); c.beginPath(); c.moveTo(-60, -13); c.lineTo(72, -13); c.lineTo(64, 4); c.lineTo(-48, 4); c.fill(); if (q.night > .4) { c.fillStyle = `rgba(255,224,150,${q.night})`; for (let i = 0; i < 3; i++) c.fillRect(46 + i * 5, -34, 3, 3); } c.restore(); }
    function boats(q, tm) { const a = [[330, 690, .82, '#ffb347'], [604, 706, .72, '#d8452f'], [196, 748, 1.150, '#4aa3b4']]; if (X0 < -260) a.push([-160, 700, .9, '#ffb347'], [-420, 782, 1.300, '#d8452f']); a.forEach((b, i) => { const x = b[0] + Math.sin(tm * .05 + i * 2) * 34; if (x > X0 - 40) sail(x, b[1], b[2], q, tm + i, b[3]); }); }
    function foam(q, tm) { const w = rgb(blend([255, 255, 255], q.tint, .6 + q.night * .3), .75); c.strokeStyle = w; c.lineCap = 'round'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { const o = Math.sin(tm * .9 + i * 2) * 3; c.globalAlpha = .75 - i * .22; c.setLineDash([46 - i * 8, 16 + i * 12]); c.lineDashOffset = tm * 3 + i * 20; c.beginPath(); c.moveTo(222, 906 + i * 7 + o); c.quadraticCurveTo(260, 910 + i * 7 + o, 296, 904 + i * 7 + o); c.quadraticCurveTo(330, 910 + i * 7, 372, 902 + i * 7 + o); c.moveTo(392, 900 + i * 7 + o); c.quadraticCurveTo(450, 908 + i * 7, 520, 904 + i * 7 + o); c.quadraticCurveTo(566, 910 + i * 8, 584, 930 + i * 9 + o); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1; }
    function beam(q, tm, nt) { if (nt < .3) return; const an = tm * .55, k = Math.cos(an), dir = Math.sin(an), len = 640 * Math.abs(k) + 40, w = 26 + 60 * Math.abs(k), x = 462, y = 679, sgn = k < 0 ? -1 : 1; c.globalCompositeOperation = 'lighter'; let a = c.createLinearGradient(x, 0, x + sgn * len, 0); a.addColorStop(0, `rgba(255,240,180,${.55 * nt})`); a.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = a; c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x + sgn * len, y - w * .4 - 12); c.lineTo(x + sgn * len, y + w * .6 - 12); c.lineTo(x, y + 4); c.fill(); const f = 34 + 60 * Math.max(0, dir) * (1 - Math.abs(k)); a = c.createRadialGradient(x, y, 0, x, y, f); a.addColorStop(0, `rgba(255,244,200,${.9 * nt})`); a.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = a; c.fillRect(x - f, y - f, f * 2, f * 2); c.globalCompositeOperation = 'source-over'; }
    function balloon(q, tm) {
      const B = tall ? [[W < 620 ? 1212 : 1222, W < 620 ? 330 : 290, .6, 0]] : [[880, 300, 1.050, 0], [1262, Math.max(176, Y0 + 92), .6, 1]];
      B.forEach(([x, y, k, v], n) => { x += Math.sin(tm * .06 + n * 2) * 26; y += Math.sin(tm * .28 + n) * 9; c.save(); c.translate(x, y); c.scale(k, k); const glow = q.night * (.5 + .5 * Math.max(0, Math.sin(tm * .9 + n * 2))), m = h => rgb(blend(blend(hex(h), blend(hex(h), q.tint, .5), 1), [255, 190, 90], glow * .5)); const C = v ? ['#2f7f86', '#fff3d6', '#f2b33a'] : ['#e2572f', '#ffcf5a', '#fff3d6'];
        const lune = (a, b, col) => { c.fillStyle = m(col); c.beginPath(); c.moveTo(0, -58); c.bezierCurveTo(a * 62, -58, a * 62, -6, a * 13, 34); c.lineTo(b * 13, 34); c.bezierCurveTo(b * 62, -6, b * 62, -58, 0, -58); c.fill(); };
        lune(-1, 1, C[0]); lune(-.72, .72, C[1]); lune(-.42, .42, C[0]); lune(-.14, .14, C[2]); c.fillStyle = `rgba(20,20,60,${.2 * (1 - glow)})`; c.beginPath(); c.moveTo(0, -58); c.bezierCurveTo(62, -58, 62, -6, 13, 34); c.lineTo(5, 34); c.bezierCurveTo(40, -6, 44, -50, 0, -58); c.fill();
        c.strokeStyle = m('#5a3a2c'); c.lineWidth = 1.200; c.beginPath(); c.moveTo(-12, 34); c.lineTo(-7, 50); c.moveTo(12, 34); c.lineTo(7, 50); c.stroke(); c.fillStyle = m('#8a5a34'); c.beginPath(); c.moveTo(-8, 50); c.lineTo(8, 50); c.lineTo(6.500, 61); c.lineTo(-6.500, 61); c.fill(); if (glow > .1) { c.fillStyle = `rgba(255,220,120,${glow})`; c.beginPath(); c.arc(0, 40, 4, 0, TAU); c.fill(); } c.restore(); });
    }
    function birds(q, tm) { if (q.night > .8) return; c.strokeStyle = rgb(blend([40, 52, 66], q.haze, .15), 1 - q.night); c.lineWidth = 2.400; c.lineCap = 'round'; const W0 = W / S, u = (tm * .016 + .35) % 1, x = X0 + W0 * 1.05 - u * W0 * (tall ? 1.1 : .62), y = (tall ? 300 : 236) - Math.sin(u * 5) * 26; c.globalAlpha = tall ? 1 : ss(0, .12, u) * (1 - ss(.8, 1, u)); FLOCK.forEach(b => { const f = Math.sin(tm * 5 + b[2]) * 6, X = x + b[0], Y = y + b[1]; c.beginPath(); c.moveTo(X - 9, Y - f); c.quadraticCurveTo(X - 4, Y - 3, X, Y); c.quadraticCurveTo(X + 4, Y - 3, X + 9, Y - f); c.stroke(); }); c.globalAlpha = 1; }
    function sparks(dt) { if (boom > .2 && SPARK.length < 90) for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 1.100, v = 90 + Math.random() * 190 * boom; SPARK.push([1405, 308, Math.cos(a) * v, Math.sin(a) * v, 1 + Math.random() * 1.200, 1.500 + Math.random() * 3]); } for (let i = SPARK.length; i--;) { const p = SPARK[i]; p[0] += p[2] * dt; p[1] += p[3] * dt; p[3] += 150 * dt; p[4] -= dt; if (p[4] <= 0) { SPARK.splice(i, 1); continue; } c.fillStyle = `rgba(255,${150 + p[4] * 60 | 0},60,${Math.min(1, p[4])})`; c.beginPath(); c.arc(p[0], p[1], p[5], 0, TAU); c.fill(); } boom = Math.max(0, boom - dt * .28); }

    /* ---------- time ---------- */
    // left alone, the first visit runs from the end of the night to the golden hour, then a day takes about two and a half minutes, slower at the lovely hours
    const pace = q => .0062 * (q > .43 && q < .53 ? .5 : q > .1 && q < .4 ? 1.500 : q > .62 && q < .9 ? 1.100 : .8);
    function frame(ms) {
      raf = 0; if (!on || !ready) return; raf = requestAnimationFrame(frame); if (ms - last < gap) return; const dt = Math.min(.08, (ms - last) / 1000 || .03); last = ms; now += dt;
      if (intro > 0) { const u = clamp(1 - (intro -= dt) / 5.200), e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); t = .9 + .555 * e; if (intro <= 0) t = .455; } else if (!drag && ms > free) t += dt * pace(t); t = ((t % 1) + 1) % 1; pxT += (px - pxT) * .08;
      const t0 = performance.now(), q = hour(t); if (drag || intro > 0) { light(q); light(q); } else if (++beat % 3 === 0) light(q); draw(dt); const ms2 = performance.now() - t0; slow = slow * .95 + (dt > .055 || ms2 > 26 ? .05 : 0); if (slow > .6) { slow = 0; if (lite) gap = 80; else { lite = true; ready = false; W = 0; size(); } }
      if (rng && document.activeElement !== rng) rng.value = Math.round(t * 100);
    }
    let intro = still ? 0 : 5.200, beat = 0, gap = 31;
    const go = () => { if (still) { if (ready) draw(0); return; } if (on && ready && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    /* ---------- the student's hand: drag to move the day on, tap the volcano ---------- */
    const box = host.closest('.wow'), at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / S + X0, (e.clientY - r.top) / S + Y0]; }, onVolcano = p => p[0] > 1270 && p[0] < 1550 && p[1] > 290 && p[1] < 540 && Math.abs(p[0] - 1405) < 40 + (p[1] - 300) * .6;
    let from = null;
    box.addEventListener('pointerdown', e => { if (e.target.closest('a, button, input') || e.button) return; from = { x: e.clientX, t, p: at(e), id: e.pointerId, moved: false }; });
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') px = e.clientX / innerWidth * 2 - 1; if (!from || e.pointerId !== from.id) return; const dx = e.clientX - from.x; if (!from.moved && Math.abs(dx) > 7) { from.moved = true; drag = from; intro = 0; box.classList.add('is-drag'); try { box.setPointerCapture(e.pointerId); } catch (_) { } } if (from.moved) { t = (((from.t - dx / W * .62) % 1) + 1) % 1; if (still) { light(hour(t), true); draw(0); } } }, { passive: true });
    const end = e => { if (!from || e.pointerId !== from.id) return; if (!from.moved && e.type === 'pointerup' && onVolcano(from.p)) { boom = 1; if (still) draw(0); } from = drag = null; free = performance.now() + 2500; box.classList.remove('is-drag'); }; addEventListener('pointerup', end); addEventListener('pointercancel', end);
    const rng = box.querySelector('.geo-time'); if (rng) rng.addEventListener('input', () => { intro = 0; t = rng.value / 100; free = performance.now() + 9e3; light(hour(t), true); draw(0); });
    const scroller = host.closest('.start'); if (scroller) scroller.addEventListener('scroll', () => { sy = scroller.scrollTop; }, { passive: true });
    let rs = 0; new ResizeObserver(() => { clearTimeout(rs); rs = setTimeout(size, W ? 160 : 0); }).observe(host);
    if (root.WOW) root.WOW.on(v => { on = v; go(); }); else on = true;
    return { set(v) { intro = 0; t = v; free = Infinity; if (ready) { light(hour(t), true); draw(0.03); } }, boom() { boom = 1; } };
  }
  root.GeoWow = { start };
})(window);
