/* Fresh Geography: the figures for mock Paper 2 (js/mocks/p2.js; drawn with js/mock.js's axes). Not placed in a lesson. */
(function () {
  'use strict';
  const G = (typeof window !== 'undefined' && window.GeoFig) || globalThis.GeoFig;
  const D = () => GeoMock.data('p2');

  G.def('m2-map', {
    t: 'Fig. 1.1: Map extract, Dunmere (1:50 000)', k: 'dia', h: 636, c: 'A fictional place. Heights are in metres; contours are every 20 m. Press Enlarge to read the grid closely.',
    draw(f) {
      const C = f.C, K = 96, x0 = 44, y0 = 16, X = e => x0 + (e - 32) * K, Y = n => y0 + (14 - n) * K, P = l => l.map(p => [X(p[0]), Y(p[1])]);
      const clip = f.set(document.createElementNS('http://www.w3.org/2000/svg', 'clipPath'), { id: 'm2-clip' }); f.defs.appendChild(clip); f.rect(x0, y0, 6 * K, 4 * K, {}, clip);
      const g = f.g({ 'clip-path': 'url(#m2-clip)' });
      f.rect(x0, y0, 6 * K, 4 * K, { fill: '#fbfaf0', stroke: 'none' }, g);
      // woodland, marsh, built-up land
      f.path(f.smooth(P([[32.0, 12.55], [32.35, 12.5], [32.75, 12.62], [32.6, 12.85], [32.1, 12.9], [31.9, 12.7]]), true), { fill: '#cfe0b4', stroke: 'none' }, g);
      f.path(f.smooth(P([[35.32, 10.2], [35.9, 10.15], [36.1, 10.45], [35.85, 10.6], [35.4, 10.55]]), true), { fill: '#d9ead9', stroke: C.veg, 'stroke-dasharray': '5 4' }, g);
      f.path(f.smooth(P([[34.15, 12.0], [34.3, 12.75], [34.9, 12.95], [35.45, 12.75], [35.75, 12.3], [35.6, 11.85], [35.1, 11.62], [34.5, 11.7]]), true), { fill: '#e3cfc0', stroke: 'none' }, g);
      f.path(f.smooth(P([[37.45, 11.9], [37.5, 12.3], [37.95, 12.32], [37.98, 11.95]]), true), { fill: '#e3cfc0', stroke: 'none' }, g);
      // contours: high land in the north-west, a hill in the north-east
      const con = (pts, h, at, o) => { f.path(f.smooth(P(pts)), Object.assign({ stroke: '#b9805a', 'stroke-width': h % 100 ? 1.1 : 2 }, o), g); if (at) f.text(X(at[0]), Y(at[1]) + 4, h, { al: 'middle', cls: 'sm halo', fill: '#8f5a37' }, g); };
      con([[34.35, 14.1], [34.1, 13.4], [33.95, 12.8], [33.9, 12.1], [33.75, 11.4], [33.3, 10.8], [32.7, 10.4], [31.9, 10.2]], 20, [32.95, 10.56]);
      con([[33.98, 14.1], [33.78, 13.45], [33.6, 12.85], [33.55, 12.2], [33.4, 11.65], [32.9, 11.2], [31.9, 10.95]], 40, [32.62, 11.07]);
      con([[33.55, 14.1], [33.42, 13.5], [33.22, 12.95], [32.85, 12.5], [32.4, 12.2], [31.9, 12.05]], 60, [32.55, 12.28]);
      con([[33.3, 14.1], [33.18, 13.5], [32.98, 13.08], [32.6, 12.95], [31.9, 12.95]], 80);
      con([[33.12, 14.1], [33.02, 13.55], [32.82, 13.24], [32.5, 13.1], [31.9, 13.08]], 100, [32.82, 13.24]);
      con([[32.95, 14.1], [32.87, 13.6], [32.66, 13.36], [32.4, 13.24], [31.9, 13.2]], 120);
      con([[32.8, 14.1], [32.72, 13.66], [32.52, 13.48], [31.9, 13.32]], 140);
      con([[32.62, 14.1], [32.55, 13.76], [32.3, 13.6], [31.9, 13.46]], 160, [32.5, 13.7]);
      f.circle(X(32.15), Y(13.85), 2.5, { fill: C.ink, stroke: 'none' }, g); f.text(X(32.21), Y(13.85) + 5, 172, { cls: 'sm halo' }, g);
      con([[36.2, 14.1], [36.35, 13.6], [36.7, 13.2], [37.3, 13.05], [38.1, 13.1]], 20, [36.35, 13.6]);
      con([[36.55, 14.1], [36.7, 13.72], [37.05, 13.42], [38.1, 13.32]], 40, [37.05, 13.42]); con([[36.95, 14.1], [37.1, 13.85], [37.45, 13.62], [38.1, 13.58]], 60);
      // river, railway, roads
      const riv = f.smooth(P([[35.6, 14.1], [35.5, 13.5], [35.15, 12.9], [34.98, 12.3], [35.05, 11.7], [34.8, 11.2], [34.95, 10.7], [35.2, 10.3], [35.15, 9.9]]));
      f.path(riv, { stroke: C.water2, 'stroke-width': 9 }, g); f.path(riv, { stroke: '#a9d3dc', 'stroke-width': 6 }, g);
      const rail = f.smooth(P([[36.35, 9.9], [36.0, 10.8], [35.68, 11.5], [35.6, 12.1], [35.85, 12.75], [36.0, 13.3], [35.95, 14.1]]));
      f.path(rail, { stroke: C.ink, 'stroke-width': 4.5 }, g); f.path(rail, { stroke: C.paper, 'stroke-width': 1.8, 'stroke-dasharray': '7 7' }, g);
      const road = (pts, w, col) => { const d = f.smooth(P(pts)); f.path(d, { stroke: C.ink2, 'stroke-width': w + 2 }, g); f.path(d, { stroke: col, 'stroke-width': w }, g); };
      road([[34.6, 14.1], [34.72, 13.2], [34.75, 12.3]], 4, '#f3d77a'); road([[34.75, 12.3], [34.45, 11.4], [34.2, 10.6], [34.3, 9.9]], 4, '#f3d77a'); road([[35.45, 12.25], [35.75, 11.75], [36.35, 11.35], [36.9, 10.6], [37.4, 9.9]], 4, '#f3d77a');
      road([[31.9, 11.7], [32.8, 11.78], [33.6, 12.08], [34.4, 12.28], [35.0, 12.3], [35.6, 12.24], [36.5, 12.0], [37.4, 11.98], [38.1, 11.92]], 6, '#e58b74');
      // sites
      const site = (pts, s, at) => { f.poly(P(pts), { fill: 'rgba(74,90,138,.16)', stroke: '#4a5a8a', 'stroke-width': 2.6, 'stroke-dasharray': '7 4' }, g); f.text(X(at[0]), Y(at[1]) + 6, s, { al: 'middle', cls: 'lg b halo', fill: '#38467a' }, g); };
      site([[35.15, 10.72], [35.82, 10.72], [35.62, 11.32], [35.12, 11.28]], 'A', [35.42, 11.0]); site([[32.95, 11.92], [33.55, 12.14], [33.48, 12.52], [33.0, 12.42]], 'B', [33.24, 12.24]);
      // features
      const box = (e, n, s, col) => { const w = s.length > 1 ? 42 : 21; f.rect(X(e) - w / 2, Y(n) - 11, w, 22, { fill: col || C.paper, stroke: C.ink, rx: 3, 'stroke-width': 1.4 }, g); f.text(X(e), Y(n) + 5, s, { al: 'middle', cls: 'sm b', fill: col ? '#fff' : C.ink }, g); };
      const m = D().map;
      box(m.hospital[0], m.hospital[1], 'H', '#2f6f9c'); box(35.35, 12.58, 'S'); box(34.62, 11.95, 'Bus');
      f.circle(X(m.station[0]), Y(m.station[1]), 7.5, { fill: '#c0392b', stroke: C.ink, 'stroke-width': 1.6 }, g);
      for (let i = 0; i < 6; i++) f.rect(X(35.86) + (i % 3) * 11, Y(11.7) + (i / 3 | 0) * 11, 8, 8, { fill: '#8d8a86', stroke: 'none' }, g);
      const ch = m.church; f.rect(X(ch[0]) - 5, Y(ch[1]) - 3, 10, 9, { fill: C.ink, stroke: 'none' }, g); f.path(`M${X(ch[0])} ${Y(ch[1]) - 15}v11m-4 -7h8`, { 'stroke-width': 2 }, g);
      f.text(X(34.98), Y(13.02) - 4, 'Dunmere', { al: 'middle', cls: 'lg b halo' }, g); f.text(X(37.56), Y(12.42), 'Carrow', { al: 'middle', cls: 'b halo' }, g); f.text(X(35.62), Y(13.72), 'River Dun', { cls: 'sm halo', al: 'end', fill: C.deep }, g);
      // the grid
      for (let e = 32; e <= 38; e++) { f.line(X(e), y0, X(e), Y(10), { stroke: '#5d87b5', 'stroke-width': 1, opacity: .75 }); f.text(X(e), Y(10) + 24, e, { al: 'middle', cls: 'b', fill: '#33608f' }); }
      for (let n = 10; n <= 14; n++) { f.line(x0, Y(n), X(38), Y(n), { stroke: '#5d87b5', 'stroke-width': 1, opacity: .75 }); f.text(x0 - 8, Y(n) + 5, n, { al: 'end', cls: 'b', fill: '#33608f' }); }
      // key
      const ky = Y(10) + 62, item = (c, r, draw, s) => { const x = 20 + c * 210, y = ky + r * 34; draw(x + 14, y); f.text(x + 38, y + 5, s, { cls: 'sm' }); };
      const small = (x, y, s, col) => { const w = s.length > 1 ? 42 : 22; f.rect(x - w / 2, y - 12, w, 23, { fill: col || C.paper, stroke: C.ink, rx: 3 }); f.text(x, y + 5, s, { al: 'middle', cls: 'sm b', fill: col ? '#fff' : C.ink }); };
      item(0, 0, (x, y) => { f.line(x - 14, y, x + 14, y, { stroke: C.ink2, 'stroke-width': 8 }); f.line(x - 14, y, x + 14, y, { stroke: '#e58b74', 'stroke-width': 6 }); }, 'Main road');
      item(0, 1, (x, y) => { f.line(x - 14, y, x + 14, y, { stroke: C.ink2, 'stroke-width': 6 }); f.line(x - 14, y, x + 14, y, { stroke: '#f3d77a', 'stroke-width': 4 }); }, 'Other road');
      item(0, 2, (x, y) => { f.line(x - 14, y, x + 14, y, { stroke: C.ink, 'stroke-width': 4.5 }); f.line(x - 14, y, x + 14, y, { stroke: C.paper, 'stroke-width': 1.8, 'stroke-dasharray': '7 7' }); f.circle(x, y, 7, { fill: '#c0392b', stroke: C.ink }); }, 'Railway station');
      item(0, 3, (x, y) => f.path(f.smooth([[x - 14, y + 4], [x, y - 4], [x + 14, y + 3]]), { stroke: '#b9805a', 'stroke-width': 1.6 }), 'Contour');
      item(0, 4, (x, y) => f.rect(x - 14, y - 9, 28, 18, { fill: '#e3cfc0', stroke: 'none' }), 'Built-up area');
      item(1, 0, (x, y) => small(x, y, 'H', '#2f6f9c'), 'Hospital'); item(1, 1, (x, y) => small(x, y, 'S'), 'School'); item(1, 2, (x, y) => small(x - 6, y, 'Bus'), 'Bus station');
      item(1, 3, (x, y) => { f.rect(x - 5, y - 1, 10, 9, { fill: C.ink, stroke: 'none' }); f.path(`M${x} ${y - 13}v11m-4 -7h8`, { 'stroke-width': 2 }); }, 'Church');
      item(1, 4, (x, y) => f.rect(x - 14, y - 9, 28, 18, { fill: '#cfe0b4', stroke: 'none' }), 'Woodland');
      item(2, 0, (x, y) => { for (let i = 0; i < 6; i++) f.rect(x - 14 + (i % 3) * 11, y - 9 + (i / 3 | 0) * 11, 8, 8, { fill: '#8d8a86', stroke: 'none' }); }, 'Industrial estate');
      item(2, 1, (x, y) => f.rect(x - 14, y - 9, 28, 18, { fill: '#d9ead9', stroke: C.veg, 'stroke-dasharray': '4 3' }), 'Nature reserve');
      item(2, 2, (x, y) => f.rect(x - 13, y - 9, 26, 18, { fill: 'rgba(74,90,138,.16)', stroke: '#4a5a8a', 'stroke-width': 2.2, 'stroke-dasharray': '6 3' }), 'Site for homes');
      item(2, 3, (x, y) => { f.circle(x, y, 2.5, { fill: C.ink, stroke: 'none' }); }, 'Spot height');
      f.line(420, ky + 136, 420 + K, ky + 136, { 'stroke-width': 3 }); f.line(420, ky + 130, 420, ky + 142); f.line(420 + K, ky + 130, 420 + K, ky + 142); f.text(420 + K + 10, ky + 141, '1 km', { cls: 'sm' });
      f.arrow(624, ky + 162, 624, ky + 126, { 'stroke-width': 2.4 }); f.text(624, ky + 120, 'N', { al: 'middle', cls: 'sm b' });
    },
  });

  G.def('m2-urban', {
    t: 'Fig. 1.2: Urban population, 1960 to 2020', k: 'dia', h: 430, c: 'Two fictional countries.',
    draw(f) {
      const C = f.C, d = D().urban, a = GeoMock.axes(f, { x: [58, 498], y: [330, 56], xr: [1960, 2020], yr: [0, 100], yt: [0, 20, 40, 60, 80, 100], ym: [10, 30, 50, 70, 90], xt: d.years.map(y => [y, y]), yl: 'People living in urban areas (%)', xl: 'Year' });
      [['M', C.teal, ''], ['N', C.warm, '9 5']].forEach(([k, col, dash]) => { const P = d.years.map((y, i) => [a.X(y), a.Y(d[k][i])]); f.polyline(P, { stroke: col, 'stroke-width': 3.2, 'stroke-dasharray': dash || null }); P.forEach((p, i) => { f.circle(p[0], p[1], 5, { fill: col, stroke: C.paper, 'stroke-width': 1.5 }); f.text(p[0] + (i ? 0 : 16), p[1] - 12, d[k][i], { al: 'middle', cls: 'sm halo' }); }); f.text(a.X(2020) + 14, a.Y(d[k][3]) + 5, 'Country ' + k, { cls: 'sm b' }); });
    },
  });

  G.def('m2-pyramids', {
    t: 'Fig. 2.1: Population pyramids', k: 'dia', h: 866, c: 'Two fictional countries. Each bar is a percentage of the country’s total population.',
    draw(f) {
      const C = f.C, d = D(), cx = 320, gap = 46, u = 29, rh = 20;
      [['R', 40], ['S', 474]].forEach(([k, top]) => {
        const y0 = top + 8, H = rh * 16; f.text(cx, top - 14, 'Country ' + k, { al: 'middle', cls: 'lg b' }); f.text(cx - gap - 120, top - 12, 'Male', { al: 'middle', cls: 'sm' }); f.text(cx + gap + 120, top - 12, 'Female', { al: 'middle', cls: 'sm' });
        for (let v = 0; v <= 8; v++) [-1, 1].forEach(s => { const x = cx + s * (gap + v * u); f.line(x, y0, x, y0 + H, { stroke: v % 2 ? C.faint : C.line, 'stroke-width': 1 }); if (v % 2 === 0) f.text(x, y0 + H + 20, v, { al: 'middle', cls: 'sm' }); });
        d.ages.forEach((g, i) => { const y = y0 + H - (i + 1) * rh; f.rect(cx - gap - d[k].m[i] * u, y + 1, d[k].m[i] * u, rh - 2, { fill: C.cool, stroke: 'none' }); f.rect(cx + gap, y + 1, d[k].f[i] * u, rh - 2, { fill: C.hot, stroke: 'none' }); if (i % 2 === 0 || i === 15) f.text(cx, y + 15, g, { al: 'middle', cls: 'sm' }); });
        f.text(cx, y0 + H + 40, 'Percentage of the total population', { al: 'middle', cls: 'sm' });
      });
    },
  });

  G.def('m2-migration', {
    t: 'Fig. 2.2: Migration to and from Country T', k: 'dia', h: 450, c: 'A fictional country.',
    draw(f) {
      const C = f.C, d = D().migration, a = GeoMock.axes(f, { x: [58, 612], y: [330, 56], xr: [1990, 2025], yr: [0, 100], yt: [0, 20, 40, 60, 80, 100], ym: [10, 30, 50, 70, 90], xt: d.years.map(y => [y, y]), yl: 'Thousand people a year', xl: 'Year' });
      [['in', C.teal, ''], ['out', C.warm, '9 5']].forEach(([k, col, dash]) => { const P = d.years.map((y, i) => [a.X(y), a.Y(d[k][i])]); f.polyline(P, { stroke: col, 'stroke-width': 3.2, 'stroke-dasharray': dash || null }); P.forEach(p => f.circle(p[0], p[1], 5, { fill: col, stroke: C.paper, 'stroke-width': 1.5 })); });
      GeoMock.key(f, 90, 424, [[C.teal, 'Immigration (in)', ''], [C.warm, 'Emigration (out)', '9 5']], 260);
    },
  });

  G.def('m2-scatter', {
    t: 'Fig. 3.1: GNI per person and life expectancy', k: 'dia', h: 440, c: 'Twelve fictional countries, including W, X, Y and Z.',
    draw(f) {
      const C = f.C, a = GeoMock.axes(f, { x: [58, 610], y: [340, 56], xr: [0, 50], yr: [55, 85], yt: [55, 60, 65, 70, 75, 80, 85], xt: [0, 10, 20, 30, 40, 50].map(v => [v, v]), yl: 'Life expectancy (years)', xl: 'GNI per person (thousand US$)' });
      D().scatter.forEach(p => { const x = a.X(p[0]), y = a.Y(p[1]); f.path(`M${x - 6} ${y - 6}l12 12m0 -12l-12 12`, { stroke: p[2] ? C.warm : C.teal, 'stroke-width': 2.8 }); if (p[2]) f.text(x + 12, y + (p[2] === 'Y' ? -6 : 16), p[2], { cls: 'b halo' }); });
    },
  });

  const bars = (id, t, c, rows, cols, names, h) => G.def(id, { t, k: 'dia', h, c, draw(f) {
    const C = f.C, R = rows(), x0 = 74, w = 540, X = v => x0 + v / 100 * w, bot = 40 + R.length * 72;
    for (let v = 0; v <= 100; v += 10) { f.line(X(v), 30, X(v), bot, { stroke: v % 20 ? C.faint : C.line, 'stroke-width': 1 }); if (v % 20 === 0) f.text(X(v), bot + 22, v, { al: 'middle', cls: 'sm' }); }
    R.forEach((r, i) => { let at = 0; const y = 40 + i * 72; f.text(x0 - 10, y + 32, r[0], { al: 'end', cls: 'b' }); r.slice(1).forEach((v, k) => { f.rect(X(at), y, v / 100 * w, 50, { fill: cols(C)[k], stroke: C.paper, 'stroke-width': 1.5 }); at += v; }); });
    f.text(x0 + w / 2, bot + 46, 'Percentage', { al: 'middle', cls: 'sm' });
    names.forEach((s, i) => { const x = 40 + (i % 2) * 290, y = bot + 84 + (i / 2 | 0) * 30; f.rect(x, y - 13, 18, 16, { fill: cols(C)[i], stroke: 'none' }); f.text(x + 28, y, s, { cls: 'sm' }); });
  } });
  bars('m2-exports', 'Fig. 3.2: What Country W and Country Z export', 'Two fictional countries. Each bar is all of the country’s exports by value.', () => ['W', 'Z'].map(k => [k, ...D().exports[k]]), C => [C.leaf, C.hot, C.cool], ['Primary products', 'Manufactured goods', 'Services'], 310);
  bars('m2-jobs', 'Fig. 4.1: Employment in Country V', 'A fictional country.', () => D().jobs.map(r => r), C => [C.leaf, C.hot, C.cool, C.slate], ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], 390);

  G.def('m2-tourists', {
    t: 'Fig. 4.2: Tourists at Resort P and Resort Q', k: 'dia', h: 440, c: 'Two fictional resorts, in one year.',
    draw(f) {
      const C = f.C, d = D().tourists, a = GeoMock.axes(f, { x: [58, 628], y: [330, 56], xr: [0, 12], yr: [0, 100], yt: [0, 20, 40, 60, 80, 100], ym: [10, 30, 50, 70, 90], xt: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map((m, i) => [i + .5, m]), tick: false, yl: 'Tourists (thousands)', xl: 'Month' });
      d.P.forEach((v, i) => { f.rect(a.X(i) + 5, a.Y(v), 18, 330 - a.Y(v), { fill: C.warm, stroke: 'none' }); f.rect(a.X(i) + 24, a.Y(d.Q[i]), 18, 330 - a.Y(d.Q[i]), { fill: C.water2, stroke: 'none' }); });
      GeoMock.key(f, 60, 418, [[C.warm, 'Resort P (coast)'], [C.water2, 'Resort Q (mountains)']], 260);
    },
  });
})();
