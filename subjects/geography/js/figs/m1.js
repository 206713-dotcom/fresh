/* Fresh Geography: the figures for mock Paper 1 (js/mocks/p1.js; drawn with js/mock.js's axes). Not placed in a lesson. */
(function () {
  'use strict';
  const G = (typeof window !== 'undefined' && window.GeoFig) || globalThis.GeoFig;
  const D = () => GeoMock.data('p1'), n1 = v => v.toFixed(1);

  G.def('m1-arc', {
    t: 'Fig. 1.1: The Sarnel Islands and the Orrin Trench', k: 'dia', h: 560,
    c: 'A fictional island group. The arrows show which way each plate is moving.',
    draw(f) {
      const C = f.C, x0 = 66, y0 = 20, s = 90, X = lon => x0 + (lon - 146) * s, Y = lat => y0 + (14 - lat) * s, tr = lat => 150.5 - 0.125 * (lat - 12) * (lat - 12);
      f.rect(x0, y0, 6 * s, 4 * s, { fill: C.sea, stroke: 'none' });
      const T = []; for (let l = 10; l <= 14.001; l += 0.25) T.push([X(tr(l)), Y(l)]);
      f.path(f.smooth(T) + `L${X(152)} ${Y(14)}L${X(152)} ${Y(10)}Z`, { fill: C.water, stroke: 'none' });
      for (let i = 0; i <= 6; i++) { f.line(X(146 + i), y0, X(146 + i), Y(10), { stroke: C.line, 'stroke-width': 1 }); f.text(X(146 + i), Y(10) + 24, `${146 + i}°E`, { al: 'middle', cls: 'sm' }); }
      for (let i = 0; i <= 4; i++) { f.line(x0, Y(10 + i), X(152), Y(10 + i), { stroke: C.line, 'stroke-width': 1 }); f.text(x0 - 8, Y(10 + i) + 5, `${10 + i}°N`, { al: 'end', cls: 'sm' }); }
      f.path(f.smooth(T), { stroke: C.deep, 'stroke-width': 5 }); T.forEach((p, i) => { if (i % 2) f.poly([[p[0] - 3, p[1] - 8], [p[0] - 3, p[1] + 8], [p[0] - 15, p[1]]], { fill: C.deep, stroke: 'none' }); });
      const V = [[13.5, 148.75], [13.0, 148.88], [12.5, 148.97], [12.0, 149.0], [11.5, 148.97], [11.0, 148.88], [10.5, 148.75]];
      V.forEach(([la, lo], i) => { const r = [15, 20, 14, 24, 17, 21, 13][i], x = X(lo), y = Y(la); f.path(f.smooth([[x - r, y + 3], [x - r * .4, y - r * .8], [x + r * .7, y - r * .6], [x + r, y + r * .4], [x, y + r * .8]], true), { fill: C.land, stroke: C.land2 }); f.poly([[x - 9, y + 7], [x + 9, y + 7], [x, y - 10]], { fill: C.warm, stroke: C.paper, 'stroke-width': 1 }); });
      f.text(X(149) - 20, Y(12) - 24, 'Mount Halen', { al: 'end', cls: 'b halo' }); f.line(X(149) - 26, Y(12) - 20, X(149) - 10, Y(12) - 4, { stroke: C.ink, 'stroke-width': 1 });
      const at = { A: 13.4, B: 11.3, C: 12.55, D: 11.75, E: 12.8, F: 10.7 };
      D().quakes.forEach(q => { const la = at[q[0]], x = X(tr(la) - q[1] / 108.5), y = Y(la); f.circle(x, y, 11, { fill: C.paper, stroke: C.ink, 'stroke-width': 2 }); f.text(x, y + 5, q[0], { al: 'middle', cls: 'sm b' }); });
      f.text(X(146.15), Y(10.25), 'Plate Q', { cls: 'lg halo' }); f.text(X(151.9), Y(13.6), 'Plate P', { cls: 'lg halo', al: 'end' });
      f.arrow(X(151.85), Y(12.7), X(151.05), Y(12.7), { 'stroke-width': 4 }); f.arrow(X(146.2), Y(11.1), X(146.75), Y(11.1), { 'stroke-width': 4 });
      f.text(X(151.95), Y(10.2), 'Orrin Trench', { cls: 'halo', al: 'end' }); f.line(X(151.1), Y(10.42), X(150.3), Y(10.55), { stroke: C.ink, 'stroke-width': 1 });
      const ky = Y(10) + 66; f.poly([[x0, ky + 5], [x0 + 18, ky + 5], [x0 + 9, ky - 12]], { fill: C.warm, stroke: 'none' }); f.text(x0 + 26, ky + 4, 'Volcano', { cls: 'sm' });
      f.circle(x0 + 142, ky - 2, 10, { fill: C.paper, stroke: C.ink, 'stroke-width': 2 }); f.text(x0 + 160, ky + 4, 'Epicentre of an earthquake', { cls: 'sm' });
      const kb = ky + 48, km = s / 108.5 * 200; f.line(x0, kb, x0 + km, kb, { 'stroke-width': 3 }); [0, .5, 1].forEach(q => { f.line(x0 + km * q, kb - 6, x0 + km * q, kb + 6); f.text(x0 + km * q, kb + 26, q * 200, { al: 'middle', cls: 'sm' }); }); f.text(x0 + km + 14, kb + 6, 'km', { cls: 'sm' });
      f.arrow(X(151.7), kb + 24, X(151.7), kb - 20, { 'stroke-width': 2.5 }); f.text(X(151.7) - 12, kb + 4, 'N', { cls: 'b', al: 'end' });
    },
  });

  G.def('m1-meander', {
    t: 'Fig. 2.1: A meander on the River Lenn', k: 'dia', h: 640, c: 'A fictional river. Top: seen from above. Bottom: the cross-section from X to Y.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, 640, 262, { fill: '#e9efd9', stroke: 'none' });
      const mid = [[-20, 60], [90, 70], [190, 130], [300, 205], [420, 190], [500, 110], [560, 50], [660, 30]], d = f.smooth(mid);
      f.path(d, { stroke: C.water2, 'stroke-width': 62 }); f.path(d, { stroke: C.water, 'stroke-width': 56 });
      f.path(f.smooth([[232, 142], [270, 160], [320, 170], [372, 164], [410, 148], [436, 122], [420, 118], [360, 140], [300, 142]], true), { fill: C.sand, stroke: C.land2 });
      f.path(f.smooth([[226, 188], [290, 234], [350, 237], [430, 222], [478, 186]]), { stroke: C.soil2, 'stroke-width': 5 }); for (let i = 0; i < 9; i++) { const x = 248 + i * 25, y = [203, 219, 229, 234, 237, 235, 231, 225, 214][i]; f.line(x, y + 3, x + 2, y + 14, { stroke: C.soil2, 'stroke-width': 1.6 }); }
      f.arrowPath('M20 66C70 66 110 80 150 104', { stroke: C.paper, 'stroke-width': 3 }); f.arrowPath('M500 116C520 90 540 66 570 50', { stroke: C.paper, 'stroke-width': 3 });
      f.line(352, 246, 336, 130, { 'stroke-width': 2, 'stroke-dasharray': '6 5' }); f.text(366, 256, 'X', { cls: 'lg b halo' }); f.text(326, 122, 'Y', { cls: 'lg b halo', al: 'end' });
      f.text(24, 172, 'Direction of flow', { cls: 'sm halo' });
      // the cross-section, X on the left
      const x0 = 74, x1 = 600, ys = 372, m = 62, X = v => x0 + v / 13 * (x1 - x0), Y = v => ys + v * m, P = D().channel;
      f.rect(x0, ys - 72, x1 - x0, 72 + 2.75 * m, { fill: '#f4f8f8', stroke: 'none' });
      for (let i = 0; i <= 13; i++) f.line(X(i), ys - 72, X(i), Y(2.75), { stroke: C.faint, 'stroke-width': 1 }); for (let v = 0; v <= 2.5; v += .5) { f.line(x0, Y(v), x1, Y(v), { stroke: C.line, 'stroke-width': 1 }); f.text(x0 - 8, Y(v) + 5, n1(v), { al: 'end', cls: 'sm' }); }
      const bed = P.map(p => `${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('L');
      f.path(`M${bed}Z`, { fill: C.water, stroke: 'none' });
      f.path(`M${x0} ${Y(2.75)}L${x0} ${ys - 62}L${X(0) + 1} ${ys - 60}L${bed}L${X(13)} ${ys - 14}L${x1} ${Y(2.75)}Z`, { fill: C.soil, stroke: 'none' });
      f.path(`M${X(0)} ${ys - 60}L${bed}L${X(13)} ${ys - 14}`, { stroke: C.soil2, 'stroke-width': 2.5 }); f.line(X(0), ys, X(12), ys, { stroke: C.deep, 'stroke-width': 2 });
      f.text(x0 + 8, ys - 48, 'X', { cls: 'lg b halo' }); f.text(x1 - 4, ys - 24, 'Y', { cls: 'lg b halo', al: 'end' }); f.text((x0 + x1) / 2, ys - 10, 'water surface', { al: 'middle', cls: 'sm' });
      for (let i = 0; i <= 12; i += 2) f.text(X(i), Y(2.75) + 24, i, { al: 'middle', cls: 'sm' });
      f.text((x0 + x1) / 2, Y(2.75) + 52, 'Distance from X (m)', { al: 'middle', cls: 'sm' }); f.text(6, ys - 84, 'Depth (m)', { cls: 'sm' });
    },
  });

  G.def('m1-hydro', {
    t: 'Fig. 2.2: The River Lenn at Lennbridge after two storms', k: 'dia', h: 500, c: 'Fictional data. The rainfall was the same in both storms. A cumec is one cubic metre of water a second.',
    draw(f) {
      const C = f.C, d = D(), a = GeoMock.axes(f, { x: [62, 620], y: [380, 66], xr: [0, 48], yr: [0, 80], ym: [10, 30, 50, 70], yt: [0, 20, 40, 60, 80], xt: Array.from({ length: 13 }, (_, i) => [i * 4, i % 2 ? '' : i * 4]), yl: 'Discharge (cumecs), rainfall (mm)', xl: 'Hours after the storm began' });
      d.rain.forEach((v, i) => f.rect(a.X(i + 1) - 5, a.Y(v), 10, 380 - a.Y(v), { fill: C.cool, stroke: 'none', opacity: .55 }));
      f.line(62, a.Y(d.hydro.bank), 620, a.Y(d.hydro.bank), { stroke: C.bad, 'stroke-width': 1.8, 'stroke-dasharray': '7 5' }); f.text(618, a.Y(d.hydro.bank) - 8, 'Bankfull', { al: 'end', cls: 'sm halo' });
      f.path(f.smooth(d.hydro.before.map(p => [a.X(p[0]), a.Y(p[1])])), { stroke: C.moss, 'stroke-width': 3, 'stroke-dasharray': '9 5' });
      f.path(f.smooth(d.hydro.after.map(p => [a.X(p[0]), a.Y(p[1])])), { stroke: C.warm, 'stroke-width': 3.4 });
      GeoMock.key(f, 40, 464, [[C.moss, 'Before', '9 5'], [C.warm, 'After', '']], 150); GeoMock.key(f, 350, 464, [[C.cool, 'Rainfall (both storms)']]);
    },
  });

  G.def('m1-coast', {
    t: 'Fig. 3.1: The coast at Marren', k: 'dia', h: 480, c: 'A fictional place.',
    draw(f) {
      const C = f.C, KM = 76;
      f.rect(0, 0, 640, 480, { fill: C.sea, stroke: 'none' });
      f.path(`M0 0L640 0L640 270L560 262L470 250L414 236L392 190L352 150L330 96L322 0L262 0L268 96L262 160L246 214L226 262L150 262L60 258L0 262Z`, { fill: C.land, stroke: 'none' });
      f.path('M322 0L330 96L352 150L392 190L414 236', { stroke: C.land2, 'stroke-width': 1.5 }); f.path('M262 0L268 96L262 160L246 214L226 262', { stroke: C.land2, 'stroke-width': 1.5 });
      f.path('M264 60L268 96L262 160L250 206L262 250C320 250 380 252 424 246L414 236L392 190L352 150L330 96L324 60Z', { fill: C.sea, stroke: 'none' });
      f.path(f.smooth([[262, 218], [300, 206], [356, 208], [390, 222], [404, 236], [360, 248], [290, 252], [250, 248]], true), { fill: '#c9d5a8', stroke: 'none' });
      for (let i = 0; i < 9; i++) f.path(`M${272 + i * 14} ${230 + (i % 3) * 5}l3 -8m0 8l5 -7`, { stroke: C.veg2, 'stroke-width': 1.2 });
      // beach in the west, groynes with sand built up on their west side
      f.path('M0 262L60 258L150 262L226 262L226 276L150 274L60 270L0 272Z', { fill: C.sand, stroke: 'none' });
      [44, 84, 124, 164].forEach(x => { f.path(`M${x - 34} 266L${x} 292L${x} 262Z`, { fill: C.sand, stroke: 'none' }); f.line(x, 256, x, 298, { stroke: C.soil2, 'stroke-width': 4 }); });
      // the spit: 3 km from its root at x = 226 to its tip
      f.path('M214 258C290 262 370 262 428 252C440 248 446 238 440 226C452 232 458 246 448 260C436 274 380 276 300 276C260 277 230 276 214 274Z', { fill: C.sand, stroke: '#cdb77c', 'stroke-width': 1.4 });
      f.text(330, 300, 'S', { cls: 'lg b halo', al: 'middle' }); f.line(330, 284, 330, 272);
      // cliffs in the east
      f.path('M470 250L560 262L640 270', { stroke: C.rock2, 'stroke-width': 5 }); for (let x = 476; x < 636; x += 13) { const y = 250 + (x - 470) * .125; f.line(x, y - 2, x + 2, y - 13, { stroke: C.rock2, 'stroke-width': 1.8 }); }
      const town = (x, y, w, h) => f.rect(x, y, w, h, { fill: '#d3b6a5', stroke: C.built }); town(40, 176, 104, 62); town(522, 196, 60, 36);
      f.text(92, 168, 'Marren', { al: 'middle', cls: 'b halo' }); f.text(552, 188, 'Sandle', { al: 'middle', cls: 'b halo' });
      f.text(296, 34, 'River', { al: 'middle', cls: 'sm halo' }); f.text(334, 200, 'Saltmarsh', { al: 'middle', cls: 'sm halo' });
      f.text(20, 324, 'Groynes', { cls: 'sm halo' }); f.line(60, 310, 82, 294, { 'stroke-width': 1 }); f.text(590, 306, 'Cliffs', { al: 'middle', cls: 'sm halo' });
      [[23, '1', 300], [146, '2', 300], [470, '3', 280], [530, '4', 288], [618, '5', 296]].forEach(([x, s], i) => { const y = i < 2 ? 232 + (i ? 10 : 8) : [232, 240, 250][i - 2]; f.circle(x, y, 10, { fill: C.paper, stroke: C.ink }); f.text(x, y + 5, s, { al: 'middle', cls: 'sm b' }); });
      f.arrow(60, 432, 118, 370, { stroke: C.deep, 'stroke-width': 4 }); f.text(128, 400, 'Main direction of', { cls: 'sm' }); f.text(128, 424, 'wind and waves', { cls: 'sm' });
      const kx = 390, ky = 424; f.line(kx, ky, kx + 3 * KM, ky, { 'stroke-width': 3 }); [0, 1, 2, 3].forEach(k => { f.line(kx + k * KM, ky - 6, kx + k * KM, ky + 6); f.text(kx + k * KM, ky + 28, k, { al: 'middle', cls: 'sm' }); }); f.text(kx - 12, ky + 6, 'km', { cls: 'sm', al: 'end' });
      f.arrow(606, 80, 606, 24, { 'stroke-width': 2.5 }); f.text(596, 60, 'N', { al: 'end', cls: 'b' }); f.circle(414, 346, 10, { fill: C.paper, stroke: C.ink }); f.text(432, 351, 'Site in Fig. 3.2', { cls: 'sm' });
    },
  });

  const pairs = (id, t, c, key, o) => G.def(id, { t, k: 'dia', h: o.h || 440, c, draw(f) {
    const C = f.C, R = D()[key], bot = (o.h || 440) - 100, n = R.length, a = GeoMock.axes(f, { x: [58, 624], y: [bot, 56], xr: [0, n], yr: o.yr, yt: o.yt, ym: o.ym, xt: R.map((r, i) => [i + .5, r[0]]), tick: false, yl: o.yl, xl: o.xl });
    R.forEach((r, i) => [1, 2].forEach(k => { const x = a.X(i + .5) + (k === 1 ? -34 : 2), y = a.Y(r[k]); f.rect(x, y, 32, bot - y, { fill: o.col[k - 1](C), stroke: 'none' }); f.text(x + 16, y - 6, n1(r[k]), { al: 'middle', cls: 'sm' }); }));
    GeoMock.key(f, 140, bot + (o.xl ? 86 : 68), [[o.col[0](C), o.key[0]], [o.col[1](C), o.key[1]]], 210);
  } });
  pairs('m1-retreat', 'Fig. 3.2: How fast the coast retreated at five sites', 'Fictional data. The sites are marked on Fig. 3.1. The groynes were built in 2010.', 'retreat',
    { yr: [0, 2.8], yt: [0, .5, 1, 1.5, 2, 2.5], yl: 'Average retreat (m a year)', xl: 'Site, from west to east', col: [C => C.water2, C => C.warm], key: ['1990 to 2010', '2010 to 2025'], h: 460 });
  pairs('m1-ghg', 'Fig. 4.1: Greenhouse gas emissions, 1990 and 2024', 'All greenhouse gases, counted as the same warming effect in carbon dioxide (CO₂e).', 'ghg',
    { yr: [0, 17], yt: [0, 4, 8, 12, 16], ym: [2, 6, 10, 14], yl: 'Billion tonnes of CO₂e', col: [C => C.water2, C => C.warm], key: ['1990', '2024'], h: 430 });

  G.def('m1-sea', {
    t: 'Fig. 4.2: Sea level at Talu, 1995 to 2025', k: 'dia', h: 420, c: 'Fictional data, measured from the level in 1995.',
    draw(f) {
      const C = f.C, S = D().sea, a = GeoMock.axes(f, { x: [58, 610], y: [330, 56], xr: [1995, 2025], yr: [0, 16], yt: [0, 4, 8, 12, 16], ym: Array.from({ length: 16 }, (_, i) => i), xt: S.map(p => [p[0], p[0]]), yl: 'Change in sea level (cm)', xl: 'Year' });
      const P = S.map(p => [a.X(p[0]), a.Y(p[1])]); f.polyline(P, { stroke: C.cool, 'stroke-width': 3.2 }); P.forEach(p => f.circle(p[0], p[1], 5, { fill: C.cool, stroke: C.paper, 'stroke-width': 1.5 }));
    },
  });
})();
