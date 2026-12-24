/* Fresh Geography: the figures for mock Paper 4 (js/mocks/p4.js; drawn with js/mock.js's axes). GeoMock.handle is what the student plots.
   Not placed in a lesson. */
(function () {
  'use strict';
  const G = (typeof window !== 'undefined' && window.GeoFig) || globalThis.GeoFig;
  const D = () => GeoMock.data('p4');
  // a bar the student plots at x (w wide), and a cross
  const bar = (f, a, base, x, w, key, l, min, max, step) => GeoMock.handle(f, { key, l, dir: 'y', area: [x - 14, a.Y(max), w + 28, base - a.Y(max) + 24], from: y => min + (base - y) / (base - a.Y(max)) * (max - min), min, max, step,
    ghost: g => { f.rect(x, base - 26, w, 26, { stroke: f.C.cool, 'stroke-dasharray': '5 4' }, g); f.text(x + w / 2, base - 34, 'plot', { al: 'middle', cls: 'sm halo', fill: f.C.cool }, g); },
    draw: (g, v, col) => { f.rect(x, a.Y(v), w, base - a.Y(v), { fill: col, 'fill-opacity': .4, stroke: col, 'stroke-width': 2.4 }, g); } });

  G.def('m4-velocity', {
    t: 'Fig. 1.1: Velocity of the River Ashel', k: 'dia', h: 450, c: 'Fictional data. The faint lines are 0.02 m/s apart.',
    draw(f) {
      const C = f.C, a = GeoMock.axes(f, { x: [62, 616], y: [340, 56], xr: [0, 18], yr: [0, 0.6], yt: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6], yf: v => v.toFixed(1), ym: Array.from({ length: 30 }, (_, i) => i * .02), xt: Array.from({ length: 10 }, (_, i) => [i * 2, i * 2]), yl: 'Velocity (m/s)', xl: 'Distance from the source (km)' });
      const cross = (x, y, col, g, w) => f.path(`M${x - 7} ${y - 7}l14 14m0 -14l-14 14`, { stroke: col, 'stroke-width': w || 3 }, g);
      D().river.forEach(r => { if (r[0] === 5) return; const x = a.X(r[1]), y = a.Y(r[4]); cross(x, y, C.ink); f.text(x, y - 13, r[0], { al: 'middle', cls: 'sm halo' }); });
      const x5 = a.X(8.5); f.text(x5, 330, '5', { al: 'middle', cls: 'sm b halo', fill: C.cool });
      GeoMock.handle(f, { key: 'v5', l: 'Site 5', dir: 'y', area: [x5 - 24, 50, 48, 294], from: y => (340 - y) / (340 - a.Y(.6)) * .6, min: 0, max: .6, step: .01,
        ghost: g => { f.line(x5, 312, x5, 60, { stroke: C.cool, 'stroke-dasharray': '4 6' }, g); }, draw: (g, v, col) => cross(x5, a.Y(v), col, g, 4) });
      f.text(330, 424, 'The number beside each cross is its site.', { al: 'middle', cls: 'sm mute' });
    },
  });

  const eight = (id, t, c, col, o) => G.def(id, { t, k: 'dia', h: 420, c, draw(f) {
    const C = f.C, base = 330, a = GeoMock.axes(f, { x: [62, 624], y: [base, 56], xr: [0, 8], yr: [0, o.max], yt: o.yt, ym: o.ym, xt: Array.from({ length: 8 }, (_, i) => [i + .5, i + 1]), tick: false, yl: o.yl, xl: 'Site' });
    o.rows().forEach((r, i) => { const x = a.X(i + .5) - 20; if (o.plot[r[0]]) return bar(f, a, base, x, 40, o.plot[r[0]], 'Site ' + r[0], 0, o.max, o.step); f.rect(x, a.Y(r[col]), 40, base - a.Y(r[col]), { fill: C.water2, stroke: C.deep, 'stroke-width': 1.2 }); });
  } });
  eight('m4-bedload', 'Fig. 1.2: Mean size of the bedload', 'Fictional data. Mean long axis of 20 stones at each site.', 5, { max: 20, yt: [0, 4, 8, 12, 16, 20], ym: Array.from({ length: 20 }, (_, i) => i), yl: 'Mean long axis (cm)', step: .2, plot: { 6: 'b6' }, rows: () => D().river });
  eight('m4-people', 'Fig. 2.2: Pedestrians counted in 10 minutes', 'Fictional data. The faint lines are 5 people apart.', 2, { max: 160, yt: [0, 20, 40, 60, 80, 100, 120, 140, 160], ym: Array.from({ length: 32 }, (_, i) => i * 5), yl: 'Number of pedestrians', step: 1, plot: { 5: 'p5', 6: 'p6' }, rows: () => D().town });

  G.def('m4-town', {
    t: 'Fig. 2.1: The eight sites in Corvale', k: 'dia', h: 400, c: 'A fictional town.',
    draw(f) {
      const C = f.C, X = m => 46 + m * .39, y = 178;
      f.rect(0, 0, 640, 400, { fill: '#f3efe0', stroke: 'none' });
      f.rect(0, 26, X(500), 270, { fill: '#e6d5c8', stroke: 'none' }); f.rect(X(700), 26, 640 - X(700), 270, { fill: '#efe5d8', stroke: 'none' });
      f.rect(X(1060), 56, 118, 92, { fill: '#cfe0b4', stroke: C.veg }); [[20, 24], [52, 20], [90, 26], [24, 66], [62, 62], [98, 68]].forEach(p => f.circle(X(1060) + p[0], 56 + p[1], 8, { fill: C.leaf, stroke: 'none' })); f.text(X(1060) + 59, 48, 'Park', { al: 'middle', cls: 'sm halo' });
      const road = (d, w) => { f.path(d, { stroke: C.ink3, 'stroke-width': w + 2.5 }); f.path(d, { stroke: '#fff', 'stroke-width': w }); };
      road(`M0 ${y}H640`, 15); road(`M${X(600)} 26V296`, 22); f.path(`M${X(600)} 26V296`, { stroke: C.sun, 'stroke-width': 3, 'stroke-dasharray': '10 8' });
      f.rect(X(0) - 32, y - 62, 64, 50, { fill: '#fff', stroke: C.ink2 }); f.text(X(0) - 36, y - 98, 'Market', { cls: 'sm halo' }); f.text(X(0) - 36, y - 74, 'Square', { cls: 'sm halo' });
      const block = (m, w, dy, s) => { f.rect(X(m) - w / 2, y + dy, w, 34, { fill: '#c9b3a4', stroke: C.ink3 }); };
      block(200, 60, 24); block(400, 50, 24); block(400, 46, -56); block(1000, 50, 24); block(1200, 40, 24); block(1400, 40, 24); block(1400, 40, -56); block(200, 46, -56);
      f.text(X(200), y + 84, 'Shops', { al: 'middle', cls: 'sm halo' }); f.text(X(400), y - 64, 'Offices', { al: 'middle', cls: 'sm halo' }); f.text(X(1200), y + 84, 'Houses', { al: 'middle', cls: 'sm halo' });
      f.rect(X(800) - 28, y + 24, 60, 36, { fill: '#2f6f9c', stroke: C.ink }); f.text(X(800) + 2, y + 47, 'BUS', { al: 'middle', cls: 'sm b w' }); f.text(X(800) + 2, y + 84, 'Bus station', { al: 'middle', cls: 'sm halo' });
      f.text(X(600) + 18, 48, 'Ring road', { cls: 'sm halo' });
      D().town.forEach(r => { f.circle(X(r[1]), y, 12, { fill: C.warm, stroke: '#fff', 'stroke-width': 2 }); f.text(X(r[1]), y + 5, r[0], { al: 'middle', cls: 'sm b w' }); });
      f.line(X(0), 340, X(400), 340, { 'stroke-width': 3 }); [0, 200, 400].forEach(m => { f.line(X(m), 334, X(m), 346); f.text(X(m), 368, m, { al: 'middle', cls: 'sm' }); }); f.text(X(400) + 22, 346, 'm', { cls: 'sm' });
      f.circle(330, 340, 11, { fill: C.warm, stroke: '#fff', 'stroke-width': 2 }); f.text(350, 345, 'Site where students counted', { cls: 'sm' }); f.arrow(616, 392, 616, 356, { 'stroke-width': 2.4 }); f.text(606, 388, 'N', { al: 'end', cls: 'sm b' });
    },
  });

  G.def('m4-bipolar', {
    t: 'Fig. 2.3: Bi-polar profiles for Sites 4 and 7', k: 'dia', h: 430, c: 'Fictional data. Site 4 is drawn. For Site 7, traffic and greenery are already plotted.',
    draw(f) {
      const C = f.C, b = D().bipolar, x0 = 170, X = v => x0 + (v + 2) * 108, Y = i => 72 + i * 56;
      [-2, -1, 0, 1, 2].forEach(v => { f.line(X(v), 46, X(v), Y(4) + 26, { stroke: v ? C.line : C.ink3, 'stroke-width': v ? 1 : 1.6 }); f.text(X(v), 32, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v), { al: 'middle', cls: 'sm' }); });
      b.rows.forEach((s, i) => { f.line(X(-2), Y(i), X(2), Y(i), { stroke: C.faint, 'stroke-width': 1 }); f.text(16, Y(i) + 5, s, { cls: 'sm b' }); });
      f.polyline(b.s4.map((v, i) => [X(v), Y(i)]), { stroke: C.warm, 'stroke-width': 3 }); b.s4.forEach((v, i) => f.rect(X(v) - 6, Y(i) - 6, 12, 12, { fill: C.warm, stroke: C.paper, 'stroke-width': 1.5 }));
      f.polyline([3, 4].map(i => [X(b.s7[i]), Y(i)]), { stroke: C.teal, 'stroke-width': 3, 'stroke-dasharray': '8 5' }); [3, 4].forEach(i => f.circle(X(b.s7[i]), Y(i), 7, { fill: C.teal, stroke: C.paper, 'stroke-width': 1.5 }));
      ['l7', 'n7', 'h7'].forEach((key, i) => GeoMock.handle(f, { key, l: b.rows[i], dir: 'x', area: [X(-2) - 26, Y(i) - 24, 432 + 52, 48], from: x => (x - x0) / 108 - 2, min: -2, max: 2, step: 1,
        ghost: g => f.text(X(2) + 16, Y(i) + 5, '?', { cls: 'b', fill: C.cool }, g), draw: (g, v, col) => f.circle(X(v), Y(i), 8.5, { fill: col, stroke: C.paper, 'stroke-width': 2 }, g) }));
      const ky = Y(4) + 62; f.line(110, ky, 146, ky, { stroke: C.warm, 'stroke-width': 3 }); f.rect(122, ky - 6, 12, 12, { fill: C.warm, stroke: C.paper }); f.text(156, ky + 5, 'Site 4', { cls: 'sm' });
      f.line(330, ky, 366, ky, { stroke: C.teal, 'stroke-width': 3, 'stroke-dasharray': '8 5' }); f.circle(348, ky, 7, { fill: C.teal, stroke: C.paper }); f.text(376, ky + 5, 'Site 7', { cls: 'sm' }); f.text(x0 + 216, ky + 40, 'Poor (−) to good (+)', { al: 'middle', cls: 'sm mute' });
    },
  });
})();
