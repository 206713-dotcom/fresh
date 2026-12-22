/* Fresh Geography: the drawing kit and the land on the first screen. One landscape holds the course: each topic is a place in it (GeoArt.places).
   GeoArt.land(viewBox) returns the whole land as SVG text; js/scenes.js draws each topic's own scenes with the same kit.
   Light always comes from the upper left, the wind blows in from the sea on the left (so rain falls on the near side of the mountains and the ash drifts right). */
(function (root) {
  'use strict';
  let seed = 1; const R = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (seed - 1) / 2147483646 * (b - a); };
  const n = v => Math.round(v * 10) / 10, pt = a => a.map(p => n(p[0]) + ' ' + n(p[1])).join('L');
  const at = o => o ? ' ' + Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(' ') : '';
  const K = {
    seed: s => { seed = s; }, R,
    path: (d, f, o) => `<path d="${d}" fill="${f}"${at(o)}/>`,
    poly: (a, f, o) => `<path d="M${pt(a)}Z" fill="${f}"${at(o)}/>`,
    line: (a, c, w = 2, o) => `<path d="M${pt(a)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${at(o)}/>`,
    curve: (d, c, w = 2, o) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${at(o)}/>`,
    circ: (x, y, r, f, o) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${at(o)}/>`,
    ell: (x, y, a, b, f, o) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}"${at(o)}/>`,
    rect: (x, y, w, h, f, o) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${f}"${at(o)}/>`,
    g: (tr, s, o) => `<g transform="${tr}"${at(o)}>${s}</g>`,
    // a smooth line through points (Catmull-Rom), as path data
    sm(a, close) {
      const p = i => close ? a[(i + a.length) % a.length] : a[Math.max(0, Math.min(a.length - 1, i))]; let d = `M${n(a[0][0])} ${n(a[0][1])}`;
      for (let i = 0; i < a.length - (close ? 0 : 1); i++) { const [q, r, s, t] = [p(i - 1), p(i), p(i + 1), p(i + 2)]; d += `C${n(r[0] + (s[0] - q[0]) / 6)} ${n(r[1] + (s[1] - q[1]) / 6)} ${n(s[0] - (t[0] - r[0]) / 6)} ${n(s[1] - (t[1] - r[1]) / 6)} ${n(s[0])} ${n(s[1])}`; }
      return d + (close ? 'Z' : '');
    },
    // a ribbon of water: points [x, y, width]; the width counts across the line, squashed for the low view
    ribbon(a, f, o) {
      const L = [], M = [], sub = [];
      for (let i = 0; i < a.length - 1; i++) { const q = a[Math.max(0, i - 1)], r = a[i], s = a[i + 1], t = a[Math.min(a.length - 1, i + 2)]; for (let k = 0; k < 6; k++) { const u = k / 6, h = j => .5 * (2 * r[j] + (s[j] - q[j]) * u + (2 * q[j] - 5 * r[j] + 4 * s[j] - t[j]) * u * u + (3 * r[j] - q[j] - 3 * s[j] + t[j]) * u * u * u); sub.push([h(0), h(1), r[2] + (s[2] - r[2]) * u]); } }
      sub.push(a[a.length - 1]);
      sub.forEach((p, i) => { const q = sub[Math.max(0, i - 1)], s = sub[Math.min(sub.length - 1, i + 1)], dx = s[0] - q[0], dy = (s[1] - q[1]) * 1.6, l = Math.hypot(dx, dy) || 1; L.push([p[0] - dy / l * p[2] / 2, p[1] + dx / l * p[2] / 3.2]); M.unshift([p[0] + dy / l * p[2] / 2, p[1] - dx / l * p[2] / 3.2]); });
      return K.path(K.sm(L.concat(M), true), f, o);
    },
    // a mountain: lit face left, shaded face right, snow on top if s > 0 (the share of the height)
    mtn(x, top, base, wl, wr, c, s = 0, k = 5) {
      const jag = (x0, y0, x1, y1, m, amp) => { const o = []; for (let i = 1; i < m; i++) { const t = i / m; o.push([x0 + (x1 - x0) * t + R(-amp, amp), y0 + (y1 - y0) * t + R(-amp, amp) * .7]); } return o; }, h = base - top;
      const l = [[x, top], ...jag(x, top, x - wl, base, k, h * .035), [x - wl, base]], r = [[x, top], ...jag(x, top, x + wr, base, k, h * .035), [x + wr, base]];
      const mid = [[x, top]]; for (let i = 1; i < 6; i++) mid.push([x + wr * .1 * i / 2 + (i % 2 ? -1 : 1) * h * .05, top + h * i / 5.4]); mid.push([x + wr * .32, base]);
      let out = K.poly([...l, ...r.slice().reverse()], c[0]) + K.poly([...mid, ...r.slice().reverse().slice(0, -1)], c[1]);
      for (let i = 1; i < 4; i++) { const m = mid[i + 1], q = [m[0] - wl * (.16 + i * .07), m[1] + h * .2]; out += K.poly([mid[i], [m[0] - h * .02, m[1] + h * .03], q], c[1], { opacity: .55 }); }
      for (let i = 1; i < 4; i++) { const m = mid[i + 1]; out += K.poly([[m[0] + wr * .05, m[1] - h * .04], [m[0] + wr * (.2 + i * .06), m[1] + h * .19], [m[0] + wr * (.08 + i * .03), m[1] + h * .2]], c[0], { opacity: .4 }); }
      if (s) {
        const yS = top + h * s, side = (L, sg) => { const i = L.findIndex(p => p[1] >= yS), a = L[i - 1] || L[0], b = L[i], t = (yS - a[1]) / ((b[1] - a[1]) || 1); return [...L.slice(0, i), [a[0] + (b[0] - a[0]) * t, yS]]; };
        const A = side(l), B = side(r), a = A[A.length - 1], b = B[B.length - 1], z = []; for (let i = 1; i < 9; i++) z.push([a[0] + (b[0] - a[0]) * i / 9, yS + (i % 2 ? h * .1 : -h * .05) + R(-h * .02, h * .02)]);
        const mids = mid.filter(p => p[1] < yS), cut = z.filter(p => p[0] > (mids[mids.length - 1] || [x])[0]);
        out += K.poly([...A, ...z, ...B.slice().reverse()], c[2]) + K.poly([...mids, ...cut, ...B.slice().reverse().slice(0, -1)], c[3]);
      }
      return out;
    },
    cloud: (x, y, s, f = '#fff', o) => K.g(`translate(${n(x)} ${n(y)}) scale(${s})`, K.path('M-46 12a15 15 0 0 1 3-30 25 25 0 0 1 46-9 19 19 0 0 1 32 12 14 14 0 0 1 4 27z', f), o),
    tree: (x, y, s, c = ['#5f8a3c', '#3f6a33', '#5a4027']) => K.g(`translate(${n(x)} ${n(y)}) scale(${s})`, K.rect(-2, -12, 4, 12, c[2]) + K.path('M-13-16a10 10 0 0 1 4-14 11 11 0 0 1 20 1 9 9 0 0 1 1 16 14 14 0 0 1-25-3z', c[1]) + K.path('M-13-16a10 10 0 0 1 4-14 11 11 0 0 1 14-5c-2 8-7 13-9 21z', c[0])),
    pine: (x, y, s, c = ['#3f7355', '#275442', '#5a4027']) => K.g(`translate(${n(x)} ${n(y)}) scale(${s})`, K.rect(-1.5, -5, 3, 5, c[2]) + K.path('M0-38 11-5H-11z', c[1]) + K.path('M0-38V-5H-11z', c[0])),
    palm: (x, y, s, c = ['#6b9b46', '#3f7038', '#a07a4c']) => K.g(`translate(${n(x)} ${n(y)}) scale(${s})`, K.curve('M0 0C2-14 3-26 9-40', c[2], 3.4) + K.path('M9-40C-2-52-14-46-18-34-8-42 2-42 9-40zM9-40C4-28-4-26-8-18 0-22 8-28 9-40z', c[0]) + K.path('M9-40C16-54 30-50 34-38 24-44 16-43 9-40zM9-40C16-34 24-30 26-20 16-24 10-30 9-40zM9-40C8-52 14-60 24-60 18-54 14-48 9-40z', c[1])),
    house: (x, y, w, h, wall = '#f3e2c0', roof = '#b4532d', side = '#d8bf93', roofs = '#8f3d1f') => { const q = w * .36, e = h * .55; return K.rect(x, y - h, w, h, wall) + K.poly([[x + w, y - h], [x + w + q, y - h - q * .15], [x + w + q, y - q * .35], [x + w, y]], side) + K.poly([[x - 2, y - h], [x + w * .5, y - h - e], [x + w, y - h]], wall) + K.poly([[x + w * .5, y - h - e], [x + w * .5 + q, y - h - e - q * .15], [x + w + q + 2, y - h - q * .1], [x + w + 1, y - h + 1]], roofs) + K.line([[x - 2, y - h], [x + w * .5, y - h - e], [x + w + 1, y - h + 1]], roof, Math.max(1.4, w * .09)) + K.rect(x + w * .36, y - h * .62, w * .28, h * .62, '#6b4630'); },
    // a block of offices or flats: lit front, shaded side, rows of windows
    block: (x, y, w, h, f = '#e7d9bd', s = '#b79f7a', win = '#3d6f7a', o = {}) => { const q = w * .3, cols = o.c || Math.max(2, Math.round(w / 9)), gap = w / cols; let a = K.rect(x, y - h, w, h, f) + K.poly([[x + w, y - h], [x + w + q, y - h + q * .28], [x + w + q, y], [x + w, y]], s); for (let i = 0; i < cols; i++) a += `<path d="M${n(x + gap * (i + .5))} ${n(y - h + 6)}V${n(y - 5)}" stroke="${win}" stroke-width="${n(gap * .48)}" stroke-dasharray="${o.d || '5 4'}"/>`; return a; },
    turbine: (x, y, s, a = 12, c = '#fbf6e8', d = '#c9cdbf') => K.g(`translate(${n(x)} ${n(y)}) scale(${s})`, K.poly([[-2.4, 0], [-1.2, -78], [1.2, -78], [2.4, 0]], c) + K.poly([[.4, 0], [.2, -78], [1.2, -78], [2.4, 0]], d) + K.g('translate(0 -79)', K.g(`rotate(${a})`, [0, 120, 240].map(r => K.path('M-1.6 0C-3-14-1-32 0-44 1.6-32 2-14 1.6 0z', c, { transform: `rotate(${r})` })).join('')) + K.circ(0, 0, 3.2, d))),
    person: (x, y, h, c = '#d9582b', legs = '#24404a', skin = '#c98f62', hair = '#2b211c', arm = '') => K.g(`translate(${n(x)} ${n(y)}) scale(${n(h) / 40})`, K.path('M-5-18H5L4.5 0H1L0-12-1 0H-4.5z', legs) + K.path('M-6.5-30a5 5 0 0 1 5-4h3a5 5 0 0 1 5 4l1 13h-15z', c) + K.path('M1-34h.5a5 5 0 0 1 5 4l1 13H2z', '#000', { opacity: .13 }) + arm + K.circ(0, -39, 5.2, skin) + K.path('M-5.6-39a5.6 5.6 0 0 1 11.2-1.4C3-43-2-43-5.6-39z', hair)),
    ship: (x, y, s, hull = '#b4452a') => K.g(`translate(${n(x)} ${n(y)}) scale(${s})`, ['#e3a02c', '#2f7f86', '#d5673a', '#f1e4c6', '#4a6b8f', '#e3a02c', '#b4452a', '#2f7f86', '#d9c79c', '#4a6b8f', '#d5673a', '#e3a02c'].map((c, i) => K.rect(-44 + (i % 6) * 15, -22 - (i / 6 | 0) * 10, 14, 9.4, c)).join('') + K.path('M48-36h16v24H48z', '#fbf3df') + K.path('M57-36h7v24h-7z', '#d8cbab') + K.rect(50, -32, 11, 3, '#24404a') + K.path('M-58-13H72L64 6H-46z', hull) + K.path('M-49 1H66L64 6H-46z', '#6e2616')),
    crane: (x, y, s, c = '#e3a02c', d = '#a86c17') => K.g(`translate(${n(x)} ${n(y)}) scale(${s})`, K.line([[-12, 0], [-9, -52]], c, 3.4) + K.line([[10, 0], [8, -52]], d, 3.4) + K.line([[-10, -26], [9, -26]], d, 2.6) + K.line([[-48, -54], [26, -54]], c, 4) + K.line([[0, -54], [0, -74], [-44, -55]], d, 1.6) + K.line([[0, -74], [24, -55]], d, 1.6) + K.line([[-34, -52], [-34, -34]], '#3a2a20', 1.2) + K.rect(-41, -34, 14, 7, '#2f7f86')),
    waves: (x, y, w, c, m = 3, o = { opacity: .5 }) => { let d = ''; for (let i = 0; i < m; i++) { const a = x + R(0, w), l = R(24, 70); d += `M${n(a)} ${n(y + R(-6, 6))}q${n(l / 4)}-4 ${n(l / 2)} 0t${n(l / 2)} 0`; } return K.curve(d, c, 2, o); },
    // a stand of rainforest seen from the side: rounded crowns, lit from the upper left
    canopy(x0, x1, y, r, cols, step = 1.25) { let a = ''; for (let x = x0; x < x1; x += r * step * R(.8, 1.2)) { const q = r * R(.8, 1.25), Y = y + R(-r * .3, r * .3), c = cols[R(0, cols.length) | 0]; a += K.ell(x, Y, q, q * .8, c[1]) + K.ell(x - q * .18, Y - q * .16, q * .76, q * .58, c[0]) + (R() > .5 ? K.ell(x - q * .3, Y - q * .32, q * .34, q * .2, c[2]) : ''); } return a; },
    lerp: (a, b, t) => a + (b - a) * t,
  };
  const { path, poly, line, curve, circ, ell, rect, g, sm, ribbon, mtn, cloud, tree, pine, palm, house, block, turbine, person, ship, crane, waves, canopy } = K;

  let uid = 0, landBody = '';
  function draw() {
    if (landBody) return landBody; seed = 7; let s = '';
    /* sky, clouds drifting in from the sea */
    s += rect(-1200, -700, 4000, 1300, 'url(#§sky)') + rect(-1200, 340, 4000, 240, 'url(#§glow)');
    s += cloud(690, 418, 1.1, '#f6dcae', { opacity: .55 }) + cloud(610, 470, .8, '#f9e3ba', { opacity: .6 });
    s += [[560, 500, 260], [1120, 330, 420], [1330, 420, 300]].map(([x, y, w]) => path(`M${x} ${y}q${w * .25}-9 ${w * .5}-2t${w * .5} 0q-${w * .3} 9-${w * .55} 5t-${w * .45}-3z`, '#fbe9c4', { opacity: .5 })).join('');
    /* far ranges */
    const range = (x0, x1, y, amp, step, c) => { const a = [[x0, 600], [x0, y + amp]]; for (let x = x0 + step; x < x1; x += step * R(.7, 1.3)) a.push([x, y + (a.length % 2 ? R(0, amp * .5) : -R(amp * .3, amp))]); a.push([x1, y], [x1, 600]); return poly(a, c); };
    s += range(640, 1700, 486, 70, 62, '#8db8ab') + range(560, 1760, 526, 46, 50, '#6fa396');
    /* the sea to the horizon */
    s += rect(-1200, 566, 2600, 900, 'url(#§sea)');
    s += path('M-1200 566H760v5H-1200z', '#d7e6cf', { opacity: .55 });
    /* mountains: a glacier peak in the middle, a composite volcano on the right */
    s += mtn(850, 372, 600, 170, 160, ['#a77a56', '#6d5148', '#fbf8ee', '#bcd0d2'], .2) + mtn(1180, 368, 610, 170, 180, ['#a77a56', '#6d5148', '#fbf8ee', '#bcd0d2'], .22);
    s += mtn(1015, 292, 616, 236, 224, ['#b98a5f', '#75554b', '#fffdf5', '#b7cfd4'], .36, 7);
    s += path('M952 384C960 420 948 456 956 492 960 512 950 526 940 540L1052 540C1040 520 1048 496 1050 470 1052 436 1072 416 1084 388 1040 372 990 372 952 384z', '#5f4840', { opacity: .55 });   // the trough it has cut
    s += path('M944 388C964 400 972 420 968 446 964 474 978 488 974 510 972 520 966 528 962 538 984 546 1014 546 1032 538 1026 520 1034 502 1030 480 1026 454 1046 430 1060 410 1068 400 1076 394 1086 390 1070 372 1046 384 1016 364 992 372 968 370 944 388z', '#e9f5f3') + path('M1086 390C1070 372 1046 384 1016 364 1020 390 1012 408 1002 428 992 452 1006 474 1002 500 1000 518 1000 530 1002 543 1014 543 1024 541 1032 538 1026 520 1034 502 1030 480 1026 454 1046 430 1060 410 1068 400 1076 394 1086 390z', '#b5d6da');
    s += curve('M1012 392C1004 416 988 436 990 460 994 486 988 510 984 538', '#8aa7a8', 3, { opacity: .8 }) + curve('M966 420q16 8 32 2M970 452q12 6 22 3M976 484q10 6 20 3M974 512q12 6 22 3M1016 420q12 4 24-4M1006 470q10 5 20 0M1006 506q12 4 24-2', '#86b4bd', 2);
    s += path('M946 540q48-15 102 0 5 9-7 14-44-9-86 0-13-5-9-14z', '#7b6252') + path('M946 540q48-15 102 0l-8 5q-44-10-88 0z', '#a3866c');   // terminal moraine
    /* relief rain on the windward side */
    s += [[766, 0], [784, 6], [802, -2], [820, 5], [838, 0], [856, 7]].map(([x, d]) => line([[x, 408 + d], [x - 13, 452 + d]], '#d9ebe6', 2, { opacity: .7 })).join('') + cloud(800, 396, 1.35, '#dfe9e2') + cloud(844, 384, 1.5, '#f7f6ea') + cloud(756, 402, .9, '#c4d6d1');
    /* the volcano */
    const lv = 'M1366 300C1342 368 1298 436 1236 500 1190 546 1130 592 1070 626H1760C1670 594 1610 552 1566 500 1510 436 1464 368 1442 300z';
    s += path(lv, '#a65a38') + path('M1404 304C1412 380 1420 450 1412 520 1410 566 1424 600 1440 626H1760C1670 594 1610 552 1566 500 1510 436 1464 368 1442 300z', '#63322a');
    s += path('M1368 322C1350 376 1312 440 1262 496M1382 326C1374 390 1346 462 1306 530M1395 334C1396 400 1378 480 1356 552', 'none', { stroke: '#8a452d', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .75 }) + path('M1428 330C1446 396 1480 460 1520 512M1420 350C1428 430 1446 494 1470 548', 'none', { stroke: '#4a231f', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .7 });
    s += path('M1366 300C1356 334 1344 360 1328 388 1350 380 1362 396 1374 380 1384 398 1394 378 1404 390 1414 376 1428 398 1440 382 1450 392 1462 382 1480 390 1462 360 1448 328 1442 300z', '#6e4238') + path('M1404 304V390C1414 376 1428 398 1440 382 1450 392 1462 382 1480 390 1462 360 1448 328 1442 300z', '#472420');
    s += path('M1398 306C1392 340 1402 366 1392 398 1386 424 1396 440 1386 466 1398 456 1404 430 1404 404 1412 372 1402 344 1410 306z', '#f0762c') + path('M1401 306C1398 334 1405 356 1398 386 1404 362 1402 334 1406 306z', '#ffc65c');
    s += [[1404, 268, 24], [1424, 236, 32], [1462, 208, 40], [1514, 186, 46], [1576, 170, 54], [1650, 158, 62], [1735, 148, 70]].map(([x, y, r]) => circ(x, y, r, '#6a5550') + circ(x - r * .7, y + r * .35, r * .62, '#6a5550') + circ(x + r * .6, y - r * .3, r * .6, '#6a5550')).join('');
    s += [[1400, 264, 17], [1416, 230, 23], [1452, 200, 29], [1502, 176, 33], [1562, 158, 39], [1634, 144, 45], [1718, 134, 50]].map(([x, y, r]) => circ(x, y, r, '#937a70') + circ(x - r * .7, y + r * .1, r * .55, '#937a70')).join('') + [[1410, 220, 13], [1446, 188, 16], [1496, 164, 18], [1556, 144, 21], [1628, 128, 24]].map(([x, y, r]) => circ(x, y, r, '#b7a094')).join('');
    s += ell(1404, 300, 38, 7.5, '#472420') + ell(1404, 300, 28, 4.6, '#f0762c');
    /* foothills, with the wind farm on the ridge */
    s += path('M600 602C650 580 700 588 760 574 830 556 880 578 930 566 960 560 976 556 990 560 1010 556 1040 560 1080 548 1140 532 1190 556 1250 546 1330 532 1400 566 1470 552 1540 540 1600 556 1800 536V640H640z', '#7e9a55');
    s += path('M990 560C1010 556 1040 560 1080 548 1140 532 1190 556 1250 546 1330 532 1400 566 1470 552 1540 540 1600 556 1800 536V640C1500 596 1200 660 1006 612z', '#62834a');
    s += path('M604 606C670 592 740 604 830 592 900 584 950 596 1000 590 1100 598 1200 580 1330 592 1440 600 1560 586 1800 592V700H660z', '#8fa75a');
    s += [[1262, 560, .92, 8], [1312, 556, .84, 52], [1356, 562, .92, 88], [1218, 566, .74, 30]].map(a => turbine(...a)).join('');
    K.seed(21); for (let i = 0; i < 15; i++) s += pine(R(690, 950), R(580, 606), R(.5, .75)); for (let i = 0; i < 10; i++) s += pine(R(1035, 1170), R(576, 600), R(.45, .7));
    /* the lowland */
    s += path('M596 606C640 600 660 610 700 610 900 600 1100 620 1300 606 1420 600 1560 608 1800 600V1000H820C800 960 742 936 690 884 654 850 700 826 742 806 790 784 800 762 770 742 744 726 690 724 660 704 636 686 640 664 622 648 606 634 578 624 596 606z', '#a8b765') + path('M900 720C1040 690 1240 720 1400 700 1520 690 1640 704 1800 690V1000H820C800 960 800 760 900 720z', '#93a856');
    /* farmland */
    const field = (a, c, l, m = 5) => { let o = poly(a, c); for (let i = 1; i < m; i++) { const t = i / m; o += line([[K.lerp(a[0][0], a[1][0], t), K.lerp(a[0][1], a[1][1], t)], [K.lerp(a[3][0], a[2][0], t), K.lerp(a[3][1], a[2][1], t)]], l, 1.6); } return o; };
    s += field([[1452, 622], [1530, 618], [1560, 654], [1462, 658]], '#d9a93c', '#b98526', 7) + field([[1534, 618], [1620, 612], [1690, 648], [1566, 654]], '#7f9a3e', '#5f7c30') + field([[1464, 662], [1562, 658], [1598, 704], [1478, 708]], '#5f8238', '#48692c', 8) + field([[1568, 657], [1696, 652], [1800, 700], [1604, 704]], '#e2bd5c', '#c0953a', 7) + field([[1374, 626], [1446, 622], [1456, 658], [1372, 662]], '#8b6a3a', '#6f5029', 6) + field([[1372, 666], [1458, 662], [1470, 708], [1370, 712]], '#c9c25a', '#a39c3c', 6);
    s += house(1420, 690, 30, 18, '#b8412a', '#7d2618', '#8c2e1c', '#e8dcc0') + rect(1470, 664, 12, 26, '#dcd8c6') + rect(1477, 664, 5, 26, '#b3ad97') + ell(1476, 664, 6, 3, '#f7f3e4');
    /* the river: waterfall, meanders, an ox-bow lake, a delta */
    const riv = [[994, 536, 5], [986, 556, 7], [992, 578, 9], [1010, 600, 11], [1062, 616, 14], [1090, 634, 17], [1040, 652, 19], [962, 656, 21], [924, 672, 23], [968, 692, 25], [1046, 700, 27], [1062, 722, 29], [990, 738, 31], [890, 730, 32], [816, 704, 33], [742, 690, 32], [668, 690, 28]];
    s += ribbon(riv.map(p => [p[0], p[1] + 3, p[2] + 9]), '#7f9546') + ribbon(riv, '#2f8f9a');
    s += path('M982 562l16-2 5 34c-8 4-20 3-26-1z', '#8b7464') + path('M984 560h13l4 33c-7 3-13 2-20 0z', '#e8f5f1') + curve('M988 564l-1 26M993 564l2 26', '#9fd0d3', 1.8) + ell(991, 596, 18, 4.5, '#d5eeea');
    s += curve(sm(riv.slice(4, 12).map(p => [p[0] - 3, p[1] - 2])), '#8fd0cf', 2.4, { opacity: .8 }) + curve(sm(riv.slice(11, 16).map(p => [p[0], p[1] - 3])), '#8fd0cf', 2.6, { opacity: .7 });
    s += curve('M886 646c-34-6-60 4-56 16 4 10 30 14 52 9', '#7f9546', 13) + curve('M886 645c-34-6-60 4-56 16 4 10 30 14 52 9', '#2f8f9a', 9) + curve('M878 643c-28-3-46 4-44 14', '#8fd0cf', 2);   // the ox-bow lake
    s += path('M724 668C690 650 660 640 622 638 590 634 560 640 540 652 528 660 540 666 530 676 520 686 538 692 534 702 534 714 560 712 574 722 594 732 640 726 676 718 700 714 722 704 730 692z', '#c3b56b') + path('M724 668C690 650 660 640 622 638 590 634 560 640 540 652 580 644 660 650 716 678z', '#d9cd8b') + path('M560 668q40-10 84 4l-6 6q-40-8-76-2zM580 698q34-6 70 0l-10 8q-30 2-58-2z', '#8a9a55', { opacity: .7 });
    s += [[[740, 690, 28], [694, 682, 17], [630, 664, 12], [548, 654, 14]], [[714, 690, 22], [650, 690, 15], [590, 688, 12], [522, 686, 14]], [[716, 692, 20], [672, 702, 13], [624, 710, 11], [566, 718, 14]]].map(a => ribbon(a, '#2f8f9a')).join('') + ell(510, 686, 44, 9, '#7fbfb2', { opacity: .45 }) + ell(532, 652, 34, 7, '#7fbfb2', { opacity: .4 }) + ell(548, 722, 34, 7, '#7fbfb2', { opacity: .4 });
    /* a spit across the far inlet */
    s += path('M604 604C566 600 520 602 488 612 474 618 478 626 490 622 500 616 520 612 544 611 570 610 590 614 606 620z', '#e6d39b') + path('M604 604C566 600 520 602 488 612 520 605 566 604 604 609z', '#fdf2c8') + path('M548 618q34-4 66 6l-4 12q-34 0-62-10z', '#8a9a55', { opacity: .85 });
    /* the city, on the north bank */
    s += ell(1240, 690, 130, 14, '#7d9148');
    s += [[1150, 676, 26, 44, '#d9c7a4', '#a98d68'], [1180, 672, 22, 74, '#e9dcbd', '#b79f7a'], [1206, 674, 28, 112, '#2c7480', '#1a525e', '#8fd0cf'], [1240, 670, 24, 86, '#f1e4c6', '#bda37c'], [1268, 674, 30, 134, '#3b8a92', '#1f5f6a', '#b9e4dd'], [1304, 672, 24, 70, '#d5673a', '#94401f', '#ffe3b0'], [1330, 676, 26, 48, '#e9dcbd', '#b79f7a']].map(b => block(...b)).join('') + line([[1283, 540], [1283, 518]], '#1f5f6a', 2.4);
    s += [[1136, 692, 18, 34, '#c9b48d', '#97805c'], [1162, 694, 24, 30, '#f1e4c6', '#bda37c'], [1192, 694, 20, 40, '#d5673a', '#94401f', '#ffe3b0'], [1220, 696, 26, 28, '#e9dcbd', '#b79f7a'], [1254, 694, 22, 44, '#4a6b8f', '#304a68', '#cfe0e6'], [1284, 696, 28, 30, '#d9c7a4', '#a98d68'], [1318, 694, 22, 24, '#f1e4c6', '#bda37c']].map(b => block(...b)).join('');
    s += [1130, 1216, 1250, 1348, 1362].map((x, i) => tree(x, 700 - (i % 2) * 3, .55)).join('');
    /* the port, on deeper water beside the delta */
    s += g('translate(6 -16)', (() => { let s = '';
    s += path('M654 742L812 736 834 764 700 778z', '#cbbd9c') + path('M654 742l46 36v9l-46-34z', '#8f7f60') + path('M700 778l134-14v9l-134 14z', '#a59473');
    s += [[748, 762], [768, 760], [788, 758], [758, 753], [778, 751]].map(([x, y], i) => rect(x, y - 8, 18, 8, ['#d5673a', '#2f7f86', '#e3a02c', '#4a6b8f', '#b4452a'][i])).join('');
    s += crane(690, 768, .84) + crane(728, 764, .84) + ship(606, 772, .74) + path('M556 777q40 6 104 0', 'none', { stroke: '#bfe0d8', 'stroke-width': 2.5, opacity: .7 });
    return s; })());
    /* farm road, bridge, and the village with its school */
    s += curve('M1096 762C1130 748 1150 730 1168 706', '#e6d8b0', 7) + curve('M1096 762C1040 786 960 780 900 800 850 818 800 806 760 812', '#e6d8b0', 7) + curve('M1096 762C1180 770 1260 742 1340 742 1420 742 1480 720 1600 726', '#e6d8b0', 7);
    s += [[1000, 776, 24, 15], [1034, 768, 22, 14, '#fbeccb', '#8a4a2a'], [972, 790, 26, 16, '#ead0a0', '#b4532d'], [1010, 798, 26, 16, '#fbeccb', '#a24425'], [1048, 792, 24, 15, '#f3e2c0', '#b4532d'], [944, 806, 24, 15, '#fbeccb', '#8a4a2a'], [1082, 786, 22, 14, '#ead0a0', '#a24425']].map(h => house(...h)).join('');
    s += [988, 1070, 936, 1108].map((x, i) => tree(x, 790 + (i % 2) * 14, .7)).join('');
    s += rect(1226, 742, 70, 22, '#f7ead0') + poly([[1296, 742], [1316, 738], [1316, 760], [1296, 764]], '#cdb78c') + poly([[1220, 742], [1232, 728], [1310, 725], [1318, 738], [1296, 743]], '#2f7f86') + poly([[1238, 739], [1244, 731], [1280, 729.5], [1278, 738]], '#1d3f5c') + line([[1251, 738.5], [1256, 731]], '#8fb7c9', 1) + line([[1264, 738], [1268, 730]], '#8fb7c9', 1) + [1234, 1248, 1274, 1286].map(x => rect(x, 748, 8, 7, '#2f7f86')).join('') + rect(1260, 749, 9, 15, '#6b4630') + line([[1214, 764], [1214, 730]], '#6b5a44', 2) + path('M1214 730h15l-4 5 4 5h-15z', '#e3a02c');   // the school
    s += [[1330, 766, .8], [1204, 772, .7]].map(a => tree(...a)).join('');
    /* the beach in the bay, then the headland with its arch, stack and stump */
    s += path('M770 806C736 818 700 834 694 858 690 884 736 930 800 966L870 1000H980C880 950 800 890 776 850 768 834 780 818 796 808z', '#f0dba2') + path('M694 858C690 884 736 930 800 966L870 1000H836C770 966 700 906 682 866z', '#cfe8dd', { opacity: .9 });
    s += path('M830 790C720 776 610 762 540 770 470 762 400 772 352 790 336 800 340 806 352 806 370 802 384 802 396 806L470 812 560 822C640 832 700 846 760 852 800 836 830 820 850 806z', '#a9b95f') + path('M772 800C700 772 610 762 540 770 470 762 400 772 352 790 420 780 500 780 560 784 640 786 720 796 840 806L830 790z', '#c0cb74');
    // cliff face, layered rock, the arch
    s += path('M346 800C360 804 380 802 396 806L470 812 560 822C640 832 700 846 760 852 752 872 730 884 706 884 660 890 640 884 610 888 580 892 560 882 530 886 500 890 480 880 458 884L452 884C452 850 442 838 424 838 404 838 394 852 394 884L366 886C352 880 356 860 350 846 354 830 344 816 346 800z', '#e2b777') + path('M560 822C640 832 700 846 760 852 752 872 730 884 706 884 660 890 640 884 610 888 604 866 590 848 560 822z', '#b9824a') + path('M452 884C452 850 442 838 424 838 414 838 406 842 401 850 420 846 434 858 436 884z', '#8a5a32');
    s += curve('M352 822q22 6 46 2M456 830q50 10 110 14 90 12 160 26M354 856q18 5 38 0M456 856q60 10 130 12 60 4 130 8', '#a56f3c', 3, { opacity: .7 }) + [[482, 818, 482, 880], [520, 822, 518, 884], [556, 826, 560, 882], [600, 830, 606, 886], [650, 838, 652, 884], [694, 846, 692, 882]].map(a => line([[a[0], a[1]], [a[2] + 4, (a[1] + a[3]) / 2], [a[2], a[3]]], '#9a6636', 2, { opacity: .55 })).join('');
    s += path('M262 884C258 850 266 826 272 806 280 800 296 800 302 806 308 830 312 856 318 884z', '#e2b777') + path('M290 802C300 802 302 806 302 806 308 830 312 856 318 884H296C300 856 296 826 290 802z', '#b07a45') + path('M270 808q16-12 33 0l-2 6q-14-6-30 0z', '#a9b95f') + curve('M266 830q20 6 42 2M264 858q24 6 50 2', '#a56f3c', 3, { opacity: .7 }) + path('M196 888c2-14 10-20 20-20s18 6 22 20z', '#c9975a') + path('M218 868c8 0 16 6 20 20h-16z', '#93612f');
    s += curve('M180 890q40 8 68 0 40-10 80 2 60 8 120 0 70 8 140 0 60 6 120-4', '#e4f3ea', 4, { opacity: .85 }) + curve('M200 902q60 8 130 0 90 10 200 2 90 6 170-8', '#e4f3ea', 2.4, { opacity: .5 });
    /* trig pillar and walkers on the headland; students with ranging poles on the beach */
    s += poly([[540, 776], [543, 752], [553, 752], [556, 776]], '#fbf6e8') + poly([[549, 752], [553, 752], [556, 776], [550, 776]], '#c4bfae') + person(574, 780, 24, '#d9582b') + person(524, 781, 23, '#2f7f86', '#3a2a20', '#8d5a3a') + poly([[584, 766], [594, 763], [594, 771], [584, 774]], '#fbf6e8');
    const pole = (x, y, h) => { let o = ''; for (let i = 0; i < 6; i++) o += line([[x, y - h * i / 6], [x, y - h * (i + 1) / 6]], i % 2 ? '#fff' : '#d0342c', 3.2, { 'stroke-linecap': 'butt' }); return o; };
    s += pole(752, 866, 40) + pole(816, 896, 44) + line([[752, 846], [816, 872]], '#fff8e4', 1.4) + person(768, 872, 34, '#e3a02c', '#24404a', '#8d5a3a') + person(834, 902, 37, '#2f7f86', '#3a2a20', '#e0b088', '#6b3a1e');
    /* rainforest in the foreground */
    K.seed(5);
    const green = [['#5f9440', '#2f6233', '#8fbb55'], ['#4a8342', '#235232', '#79ab4c'], ['#7a9f3c', '#446b2b', '#b0c65b']], dk = [['#2f6b3a', '#1a4630', '#4f8c44'], ['#3a7540', '#1f4d32', '#5c984a']];
    s += canopy(1140, 1800, 806, 28, green, 1);
    s += [[1168, 806], [1392, 790], [1500, 796], [1584, 784]].map(([x, y]) => line([[x, y + 60], [x, y - 30]], '#cbb58e', 5) + ell(x, y - 34, 40, 19, '#2f6233') + ell(x - 8, y - 39, 30, 13, '#6f9f45') + ell(x - 14, y - 43, 14, 5, '#a5c45c')).join('');
    s += canopy(1090, 1800, 846, 34, dk, .95) + canopy(1060, 1800, 896, 42, dk, .9) + rect(1040, 905, 900, 100, '#1a4630');
    s += [[1190, 846], [1330, 836], [1460, 850], [1560, 838]].map(([x, y]) => line([[x, y + 70], [x, y]], '#8f7a58', 5)).join('') + canopy(1120, 1800, 880, 26, green, 1.9) + [[1120, 900, 1.1], [1270, 905, 1.3], [1420, 900, 1.2], [1560, 905, 1.4]].map(a => palm(a[0], a[1], a[2], ['#8bb552', '#4d8440', '#a07a4c'])).join('');
    /* light on the water */
    K.seed(3); s += [590, 612, 640, 720, 760, 820, 860].map((y, i) => waves(60 + i * 10, y, 380 - i * 20, '#9ed3cb', 3, { opacity: .38 })).join('') + waves(-500, 640, 500, '#9ed3cb', 6, { opacity: .3 }) + waves(-700, 780, 700, '#9ed3cb', 7, { opacity: .3 });
    s += g('translate(492 598) scale(.7)', path('M0 0h34l-6 9H5z', '#fbf3df') + path('M15-2V-34L2-6zM18-2V-30L31-6z', '#fbf3df') + path('M18-2V-30L31-6z', '#d8cbab'));
    s += [[430, 700], [462, 688], [448, 716]].map(([x, y]) => curve(`M${x} ${y}q6-6 10 0q5-6 11-1`, '#f7f6ea', 2.4)).join('');
    return landBody = s;
  }
  const defs = '<defs><linearGradient id="§sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c3a43"/><stop offset=".5" stop-color="#0f4a53"/><stop offset=".72" stop-color="#237278"/><stop offset=".86" stop-color="#7fb3a3"/><stop offset="1" stop-color="#f4d9a2"/></linearGradient><linearGradient id="§glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d99a" stop-opacity="0"/><stop offset="1" stop-color="#f9dfa6" stop-opacity=".75"/></linearGradient><linearGradient id="§sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fa8a2"/><stop offset=".1" stop-color="#2b7f86"/><stop offset=".4" stop-color="#145a65"/></linearGradient></defs>';
  const wrap = (box, body, o = '') => { const id = 'ga' + (++uid) + '-'; return `<svg viewBox="${box}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false" ${o}>${(defs + body).replace(/§/g, id)}</svg>`; };
  // where each topic is on the land: [address, number, name, x, y]
  const places = [['paper1-t1', '1', 'Rivers', 1040, 652], ['paper1-t2', '2', 'Coasts', 424, 772], ['paper1-t3', '3', 'Ecosystems', 1450, 836], ['paper1-t4', '4', 'Tectonic hazards', 1330, 446], ['paper1-t5', '5', 'Climate change', 998, 428], ['paper2-t6', '6', 'Populations', 1030, 748], ['paper2-t7', '7', 'Towns and cities', 1236, 556], ['paper2-t8', '8', 'Development', 1272, 728], ['paper2-t9', '9', 'Economies', 706, 734], ['paper2-t10', '10', 'Food and energy', 1500, 650]];
  root.GeoArt = { K, wrap, places, land: (box = '0 0 1600 900', o) => wrap(box, draw(), o) };
})(window);
