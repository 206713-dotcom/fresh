/* Fresh Geography figures, topic 9: Changing economies. Format: js/fig.js. */
(function (G) {
  'use strict';

  /* text centred on a point, one line or several */
  function mid(t) {
    const sp = t.querySelectorAll('tspan');
    if (!sp.length) t.setAttribute('dy', '0.35em');
    else { t.removeAttribute('dy'); sp[0].setAttribute('dy', (-(sp.length - 1) * 0.575 + 0.35).toFixed(3) + 'em'); }
    return t;
  }
  const ctext = (f, x, y, s, a, p) => mid(f.text(x, y, s, Object.assign({ al: 'middle' }, a), p));
  const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  G.def('t9-four-sectors', {
    t: 'One product, four sectors', k: 'dia', h: 290,
    c: 'Follow chocolate from the farm to the lab: each step is a different sector of industry. Tap a label, or press Hide labels and name the sectors.',
    draw(f) {
      const C = f.C, gy = 182, PX = [12, 169, 326, 483], cx = i => PX[i] + 67;
      PX.forEach((x, i) => {
        f.rect(x, 16, 135, 258, { fill: ['#eef3e4', '#f3ece0', '#e6f0ef', '#eceef6'][i], stroke: 'none', rx: 12 });
        f.line(x + 12, gy, x + 123, gy, { stroke: C.ink3, 'stroke-width': 1.2 });
        if (i < 3) f.arrow(x + 138, 130, x + 155, 130, { stroke: C.ink2, 'stroke-width': 1.6 });
      });
      // primary: cocoa tree and basket
      let x = cx(0);
      f.rect(x - 22, gy - 44, 8, 44, { fill: C.soil2, stroke: 'none' });
      f.circle(x - 18, gy - 70, 30, { fill: C.veg, stroke: C.veg2, 'stroke-width': 1.2 });
      [[-26, -36], [-10, -30], [-18, -20]].forEach(([dx, dy]) => f.path(`M${x + dx} ${gy + dy - 8}q5 8 0 16q-5 -8 0 -16z`, { fill: C.clay, stroke: C.soil2, 'stroke-width': 0.8 }));
      f.path(`M${x + 14} ${gy - 18}L${x + 46} ${gy - 18}L${x + 40} ${gy}L${x + 20} ${gy}Z`, { fill: C.land2, stroke: C.soil2, 'stroke-width': 1.2 });
      [[22, -22], [30, -24], [38, -22]].forEach(([dx, dy]) => f.circle(x + dx, gy + dy, 4, { fill: C.clay, stroke: 'none' }));
      // secondary: factory
      x = cx(1);
      f.rect(x - 48, gy - 46, 84, 46, { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 });
      f.path(`M${x - 48} ${gy - 46}L${x - 34} ${gy - 62}L${x - 34} ${gy - 46}L${x - 20} ${gy - 62}L${x - 20} ${gy - 46}L${x - 6} ${gy - 62}L${x - 6} ${gy - 46}`, { fill: C.rock, stroke: C.ink2, 'stroke-width': 1.2 });
      f.rect(x + 22, gy - 96, 12, 50, { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1.2 });
      [[28, -106, 8], [38, -116, 10], [50, -122, 8]].forEach(([dx, dy, r]) => f.circle(x + dx, gy + dy, r, { fill: C.grey, stroke: 'none', opacity: 0.7 }));
      [-38, -20, -2, 16].forEach(dx => f.rect(x + dx, gy - 30, 12, 10, { fill: C.water, stroke: C.ink2, 'stroke-width': 1 }));
      // tertiary: shop
      x = cx(2);
      f.rect(x - 44, gy - 62, 88, 62, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 });
      for (let k = 0; k < 6; k++) f.path(`M${x - 50 + k * 16.7} ${gy - 78}l16.7 0l0 14q-8.35 6 -16.7 0z`, { fill: k % 2 ? '#fff' : C.warm, stroke: C.ink2, 'stroke-width': 1 });
      f.rect(x - 36, gy - 50, 34, 26, { fill: C.water, stroke: C.ink2, 'stroke-width': 1 });
      f.rect(x + 10, gy - 40, 22, 40, { fill: C.rock, stroke: C.ink2, 'stroke-width': 1 });
      [[-30, -32], [-20, -32], [-10, -32]].forEach(([dx, dy]) => f.rect(x + dx, gy + dy, 7, 8, { fill: C.soil2, stroke: 'none' }));
      // quaternary: computer and flask
      x = cx(3);
      f.rect(x - 50, gy - 84, 66, 46, { fill: C.deep, stroke: C.ink, 'stroke-width': 1.2, rx: 3 });
      f.polyline([[x - 42, gy - 48], [x - 30, gy - 58], [x - 20, gy - 52], [x - 4, gy - 72], [x + 8, gy - 66]], { stroke: C.sun, 'stroke-width': 1.6 });
      f.line(x - 17, gy - 38, x - 17, gy - 22, { stroke: C.ink2, 'stroke-width': 3 }); f.line(x - 32, gy - 20, x - 2, gy - 20, { stroke: C.ink2, 'stroke-width': 3 });
      f.path(`M${x + 28} ${gy - 60}L${x + 28} ${gy - 40}L${x + 16} ${gy}L${x + 54} ${gy}L${x + 42} ${gy - 40}L${x + 42} ${gy - 60}Z`, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 });
      f.path(`M${x + 21} ${gy - 18}L${x + 49} ${gy - 18}L${x + 54} ${gy}L${x + 16} ${gy}Z`, { fill: C.good, stroke: 'none', opacity: 0.7 });
      const SUB = ['Grows cocoa\nbeans', 'Makes the\nchocolate', 'Sells it in\nshops', 'Researches\nnew products'];
      SUB.forEach((s, i) => ctext(f, cx(i), 228, s, { cls: 'sm' }));
      const D = [
        'takes raw materials from the land or sea: farming, fishing, forestry, mining and quarrying.',
        'processes raw materials or manufactures products, including building and construction.',
        'provides services to people and businesses: retail, transport, healthcare, education, banking and tourism.',
        'knowledge-based: research and development, information technology and consultancy. Sometimes counted as part of the tertiary sector.'
      ];
      ['Primary', 'Secondary', 'Tertiary', 'Quaternary'].forEach((n, i) => f.label(cx(i), 30, n, { dot: false, d: D[i] }));
    }
  });

  G.def('t9-clark-fisher', {
    t: 'Clark–Fisher model: how jobs change', k: 'sim', h: 370,
    c: 'Slide a country from low to high development and watch where people work. Then try a country that skips industry. The shares come from a simple model, not real data.',
    draw(f) {
      const C = f.C, x0 = 70, x1 = 600, y0 = 300, y1 = 48, X = s => x0 + (x1 - x0) * s, Y = p => y0 - (y0 - y1) * p / 100;
      const K = [0, .2, .4, .55, .7, .85, 1];
      const PATHS = [
        { P: [75, 66, 45, 25, 10, 5, 2], S: [8, 12, 26, 35, 32, 24, 17], Q: [0, 0, 1, 2, 5, 10, 15] },
        { P: [75, 66, 45, 25, 10, 5, 2], S: [8, 9, 10, 11, 12, 12, 12], Q: [0, 0, 1, 2, 5, 10, 15] }
      ];
      const herm = (ys, s) => {
        let i = 0; while (i < K.length - 2 && s > K[i + 1]) i++;
        const m = k => k <= 0 ? (ys[1] - ys[0]) / (K[1] - K[0]) : k >= K.length - 1 ? (ys[k] - ys[k - 1]) / (K[k] - K[k - 1]) : (ys[k + 1] - ys[k - 1]) / (K[k + 1] - K[k - 1]);
        const h = K[i + 1] - K[i], t = (s - K[i]) / h, t2 = t * t, t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m(i) + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m(i + 1);
      };
      let path = 0;
      const at = s => { const W = PATHS[path], P = Math.max(0, herm(W.P, s)), S = Math.max(0, herm(W.S, s)), Q = Math.max(0, herm(W.Q, s)); return { P, S, Q, T: 100 - P - S - Q }; };
      const COL = [C.veg, C.rock, C.water, C.slate], NAMES = ['Primary', 'Secondary', 'Tertiary', 'Quaternary'];
      const areas = COL.map((c, i) => f.path('', { fill: c, 'fill-opacity': i === 3 ? 0.45 : 0.55, stroke: '#fff', 'stroke-width': 1 }));
      for (let p = 0; p <= 100; p += 25) f.text(x0 - 8, Y(p) + 4, String(p), { cls: 'sm mute', al: 'end' });
      f.line(x0, y1, x0, y0, {}); f.line(x0, y0, x1, y0, {});
      f.text(20, 22, '% of workers', { cls: 'sm b' });
      [[.15, 'LIC'], [.5, 'MIC'], [.85, 'HIC']].forEach(([s, n]) => f.text(X(s), y0 + 20, n, { cls: 'sm b', al: 'middle' }));
      f.arrow(x0, y0 + 42, x1, y0 + 42, { stroke: C.ink3, 'stroke-width': 1.2 });
      f.text((x0 + x1) / 2, y0 + 62, 'Development over time', { cls: 'sm mute', al: 'middle' });
      const names = NAMES.map(n => f.text(0, 0, n, { cls: 'sm b halo', al: 'middle' }));
      const mk = f.line(0, y1, 0, y0, { stroke: C.ink, 'stroke-width': 2 }), knob = f.circle(0, y1, 6, { fill: C.ink, stroke: '#fff', 'stroke-width': 1.5 });
      const sl = f.slider({ l: 'Level of development', min: 0, max: 100, step: 1, v: 15, fmt: v => v < 33 ? 'LIC' : v < 67 ? 'MIC' : 'HIC', on: upd });
      f.choice({ l: 'Path', o: ['Clark–Fisher', 'Skips industry'], v: 0, on: i => { path = i; draw(); upd(); } });
      function draw() {
        const hi = [[], [], [], []];
        for (let k = 0; k <= 60; k++) { const s = k / 60, a = at(s); let c = 0; [a.P, a.S, a.T, a.Q].forEach((v, j) => { hi[j].push([X(s), c, c + v]); c += v; }); }
        hi.forEach((pts, j) => { const top = pts.map(p => p[0].toFixed(1) + ' ' + Y(p[2]).toFixed(1)), bot = pts.slice().reverse().map(p => p[0].toFixed(1) + ' ' + Y(p[1]).toFixed(1)); areas[j].setAttribute('d', 'M' + top.join('L') + 'L' + bot.join('L') + 'Z'); });
        const POS = [.1, path ? .62 : .55, .86, .9];
        POS.forEach((s, j) => { const a = at(s), v = [a.P, a.S, a.T, a.Q], c = v.slice(0, j).reduce((x, y) => x + y, 0); f.set(names[j], { x: X(s).toFixed(1), y: (Y(c + v[j] / 2) + 5).toFixed(1) }); });
      }
      function upd() {
        const v = sl.get(), s = v / 100, a = at(s), x = X(s);
        f.set(mk, { x1: x, x2: x }); f.set(knob, { cx: x });
        const r = [a.P, a.S, a.Q].map(Math.round), T = 100 - r[0] - r[1] - r[2];
        const nums = `primary <b>${r[0]}%</b>, secondary <b>${r[1]}%</b>, tertiary <b>${T}%</b>, quaternary <b>${r[2]}%</b>. `;
        let why;
        if (s < 0.33) why = 'Most people farm, often for subsistence. There is little investment in factories, and services are few and often informal.';
        else if (s < 0.67) why = path ? 'Farming is mechanised and people move to cities, but this country goes <b>straight to services</b>, for example from oil or tourism. The model does not fit every country.' : 'Farming is mechanised and people move to cities. Factories are built, often by TNCs attracted by cheaper labour: <b>industrialisation</b>.';
        else why = path ? 'Most people work in services, and factory jobs never grew: one <b>limitation</b> of the model, which is based on the history of HICs.' : 'Few people farm, and factories close or move abroad, or use machines (<b>deindustrialisation</b>). Most people work in services, and <b>quaternary</b> jobs grow.';
        f.out(`<b>${v < 33 ? 'LIC' : v < 67 ? 'MIC' : 'HIC'}</b>: ` + nums + why);
      }
      draw(); upd();
    }
  });

  G.def('t9-location-factors', {
    t: 'Where should the factory go?', k: 'sim', h: 400,
    c: 'An imaginary region. Choose an industry and watch it move to the best site; the dashed lines show the factors that pull it there. Tap a place to see what it offers.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, f.H, { fill: C.land, stroke: 'none' });
      const coast = [[604, 0], [588, 80], [594, 160], [580, 240], [594, 320], [584, 400]];
      f.path(f.smooth(coast) + 'L640 400L640 0Z', { fill: C.sea, stroke: C.water2, 'stroke-width': 1.2 });
      // mountains, lake and dam
      [[30, 395, 95, 300], [80, 395, 160, 290], [150, 395, 225, 318]].forEach(([a, b, c, d]) => f.path(`M${a} ${b}L${c} ${d}L${2 * c - a} ${b}Z`, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.2 }));
      f.path(f.smooth([[60, 320], [90, 308], [108, 322], [86, 336], [62, 332]], true), { fill: C.water, stroke: C.water2, 'stroke-width': 1 });
      f.line(108, 312, 114, 336, { stroke: C.ink, 'stroke-width': 4 });
      // mine
      f.path('M80 100L95 66L110 100', { stroke: C.ink2, 'stroke-width': 2 }); f.circle(95, 70, 6, { fill: 'none', stroke: C.ink2, 'stroke-width': 1.6 });
      f.path('M112 104Q124 84 140 104Z', { fill: C.ink3, stroke: 'none' }); f.path('M56 104Q68 90 82 104Z', { fill: C.rock2, stroke: 'none' });
      // roads
      const road = 'M0 212L200 202L340 195L470 214L580 245', spur = 'M420 205L470 78';
      [road, spur].forEach(d => { f.path(d, { stroke: C.road, 'stroke-width': 6 }); f.path(d, { stroke: '#fff', 'stroke-width': 1, 'stroke-dasharray': '6 6' }); });
      // city
      const R = f.rand(3);
      for (let i = 0; i < 16; i++) { const x = 296 + (i % 8) * 11 + R() * 4, h = 10 + R() * 26, y = (i < 8 ? 190 : 214) - h; f.rect(x, y, 9, h, { fill: C.built, stroke: C.ink3, 'stroke-width': 0.8 }); }
      // airport
      f.rect(430, 62, 100, 12, { fill: C.road, stroke: 'none', transform: 'rotate(-8 480 68)' });
      f.line(436, 68, 524, 68, { stroke: '#fff', 'stroke-width': 1, 'stroke-dasharray': '6 5', transform: 'rotate(-8 480 68)' });
      // university
      f.rect(280, 312, 40, 18, { fill: '#f6efe0', stroke: C.ink2, 'stroke-width': 1.2 }); f.path('M276 312L300 300L324 312Z', { fill: C.slate, stroke: C.ink2, 'stroke-width': 1 });
      [286, 296, 306].forEach(x => f.line(x, 314, x, 328, { stroke: C.ink2, 'stroke-width': 1 }));
      // port
      f.rect(560, 238, 26, 18, { fill: C.rock2, stroke: 'none' });
      [[548, 230, C.warm], [548, 240, C.cool], [560, 228, C.sun]].forEach(([x, y, c]) => f.rect(x, y, 11, 8, { fill: c, stroke: C.ink2, 'stroke-width': 0.6 }));
      // economic zone
      f.rect(466, 286, 104, 58, { fill: '#f3ead2', stroke: C.clay, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' });
      [[478, 300], [510, 318], [540, 298]].forEach(([x, y]) => f.rect(x, y, 18, 12, { fill: C.built, stroke: C.ink3, 'stroke-width': 0.8 }));
      const F = {
        mine: [95, 86], airport: [480, 68], city: [338, 182], port: [572, 244], hep: [111, 324], uni: [300, 318], zone: [518, 315], road: [420, 205]
      };
      const rings = {}; Object.keys(F).forEach(k => { rings[k] = f.circle(F[k][0], F[k][1], 24, { fill: 'none', stroke: C.sun, 'stroke-width': 2.4, opacity: 0 }); });
      f.label(95, 86, 'Iron ore, coal', { at: [100, 36], al: 'middle', d: 'a mine with bulky raw materials. Heavy industry that uses them locates nearby to cut transport costs.' });
      f.label(480, 68, 'Airport', { at: [480, 30], al: 'middle', d: 'fast links for people and light, valuable goods.' });
      f.label(338, 182, 'City', { at: [338, 138], al: 'middle', d: 'the market: many customers, and many workers.' });
      f.label(572, 244, 'Port', { at: [602, 202], al: 'end', d: 'a container port: goods move cheaply between ships, trains and lorries.' });
      f.label(111, 324, 'HEP station', { at: [110, 370], al: 'middle', d: 'cheap, plentiful electricity from a dam in the mountains.' });
      f.label(300, 318, 'University', { at: [300, 364], al: 'middle', d: 'skilled, educated workers and research.' });
      f.label(518, 315, 'Economic zone', { at: [518, 368], al: 'middle', d: 'a special economic zone: low taxes, low rents and fewer rules to attract firms, next to the port and close to towns with many workers.' });
      f.label(250, 200, 'Motorway', { at: [236, 252], al: 'middle', d: 'good transport links lower costs and connect firms to suppliers and markets.' });
      const links = f.g(), fac = f.g();
      f.rect(-18, -8, 36, 22, { fill: C.warm, stroke: C.ink, 'stroke-width': 1.2 }, fac);
      f.path('M-18 -8L-10 -18L-10 -8L-2 -18L-2 -8', { fill: C.warm, stroke: C.ink, 'stroke-width': 1.2 }, fac);
      f.rect(8, -26, 7, 18, { fill: C.rock2, stroke: C.ink, 'stroke-width': 1 }, fac);
      const IND = [
        ['Steel works', [178, 128], ['mine'], 'Steel uses bulky <b>raw materials</b> (iron ore and coal) that lose weight in processing, so the works is built next to them to cut <b>transport</b> costs.'],
        ['Aluminium smelter', [190, 292], ['hep'], 'Smelting aluminium uses huge amounts of electricity, so it locates where <b>energy</b> is cheap and plentiful: next to the <b>HEP</b> station.'],
        ['Software firm', [380, 296], ['uni', 'road'], 'A <b>footloose</b> industry: no bulky raw materials, so it can go almost anywhere. It picks a pleasant science park near the university’s <b>skilled workers</b> and the motorway.'],
        ['Bakery', [404, 176], ['city'], 'Bread is perishable, so the bakery is close to its <b>market</b>: the customers in the city.'],
        ['Clothing factory', [512, 300], ['zone', 'port'], 'Needs many <b>cheap workers</b>. The <b>special economic zone</b> offers tax breaks and low rents, and the <b>container port</b> ships the clothes to markets far away.']
      ];
      let cur = 0, pos = [300, 260];
      const lineEls = [0, 1].map(() => f.line(0, 0, 0, 0, { stroke: C.clay, 'stroke-width': 1.6, 'stroke-dasharray': '5 4', opacity: 0 }, links));
      f.choice({ l: 'Industry', o: IND.map(x => x[0]), v: 0, on: i => { cur = i; say(); if (!lp.on) { pos = IND[cur][1].slice(); place(); } } });
      function say() { const I = IND[cur]; Object.keys(rings).forEach(k => f.set(rings[k], { opacity: I[2].includes(k) ? 1 : 0 })); f.out(`<b>${I[0]}</b>: ${I[3]}`); }
      function place() {
        fac.setAttribute('transform', `translate(${pos[0].toFixed(1)} ${pos[1].toFixed(1)})`);
        const I = IND[cur];
        lineEls.forEach((l, j) => { const k = I[2][j]; if (!k) { f.set(l, { opacity: 0 }); return; } f.set(l, { x1: pos[0].toFixed(1), y1: pos[1].toFixed(1), x2: F[k][0], y2: F[k][1], opacity: 1 }); });
      }
      say();
      const lp = f.loop((t, dt) => {
        const T = IND[cur][1], k = Math.min(1, dt * 3.5);
        pos = [pos[0] + (T[0] - pos[0]) * k, pos[1] + (T[1] - pos[1]) * k];
        if (!dt) pos = T.slice();
        place();
      });
    }
  });

  G.def('t9-globalisation', {
    t: 'The features of globalisation', k: 'dia', h: 360,
    c: 'Globalisation is many links growing at once. Tap each label, or press Hide labels and name the features.',
    draw(f) {
      const C = f.C, cx = 320, cy = 186, r = 84;
      f.circle(cx, cy, r, { fill: C.sea, stroke: C.deep, 'stroke-width': 1.6 });
      [-0.6, 0, 0.6].forEach(k => f.path(`M${cx - r * Math.sqrt(1 - k * k)} ${cy + r * k}Q${cx} ${cy + r * k + 14} ${cx + r * Math.sqrt(1 - k * k)} ${cy + r * k}`, { stroke: C.water2, 'stroke-width': 0.8 }));
      [0.35, 0.75].forEach(k => f.path(`M${cx} ${cy - r}Q${cx + r * k * 1.3} ${cy} ${cx} ${cy + r}Q${cx - r * k * 1.3} ${cy} ${cx} ${cy - r}`, { stroke: C.water2, 'stroke-width': 0.8 }));
      f.path(f.smooth([[cx - 60, cy - 30], [cx - 30, cy - 52], [cx - 4, cy - 40], [cx - 14, cy - 10], [cx - 40, cy + 8], [cx - 62, cy - 6]], true), { fill: C.land, stroke: C.land2, 'stroke-width': 1 });
      f.path(f.smooth([[cx + 14, cy + 4], [cx + 48, cy - 12], [cx + 66, cy + 16], [cx + 40, cy + 50], [cx + 16, cy + 36]], true), { fill: C.land, stroke: C.land2, 'stroke-width': 1 });
      const N = [[cx - 44, cy - 26], [cx + 44, cy + 14], [cx - 10, cy - 30], [cx + 30, cy + 36]];
      [[0, 1], [2, 3], [0, 3], [2, 1]].forEach(([a, b]) => f.path(`M${N[a][0]} ${N[a][1]}Q${(N[a][0] + N[b][0]) / 2} ${Math.min(N[a][1], N[b][1]) - 40} ${N[b][0]} ${N[b][1]}`, { stroke: C.warm, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }));
      N.forEach(p => f.circle(p[0], p[1], 3.5, { fill: C.warm, stroke: '#fff', 'stroke-width': 1 }));
      const L = (a, at, al, s, d) => { const p = [cx + r * Math.cos(a), cy + r * Math.sin(a)]; f.label(p[0], p[1], s, { at, al, d }); };
      L(-Math.PI / 2, [320, 44], 'middle', 'TNCs', 'transnational corporations operate in many countries, with headquarters in one and factories and offices in others.');
      L(-Math.PI / 4, [452, 74], 'start', 'World trade', 'trade has grown hugely, through global supply chains in which the parts of one product are made in several countries.');
      L(0, [436, 166], 'start', 'Investment (FDI)', 'foreign direct investment: firms from one country invest in businesses, factories or property in another.');
      L(Math.PI / 4, [452, 300], 'start', 'Transport', 'container ships and jet aircraft move goods and people faster and more cheaply.');
      L(Math.PI / 2, [320, 328], 'middle', 'Communications', 'the internet, mobile phones and satellites connect people and firms instantly.');
      L(3 * Math.PI / 4, [188, 300], 'end', 'Migration', 'more people move between countries to work, study and travel, including tourists and business travellers.');
      L(Math.PI, [150, 196], 'end', 'Culture', 'global brands, films, music, food and social media spread around the world.');
      L(-3 * Math.PI / 4, [188, 74], 'end', 'Trade agreements', 'the World Trade Organization and trade blocs reduce barriers to trade between countries.');
    }
  });

  G.def('t9-tnc-network', {
    t: 'How a TNC is organised', k: 'sim', h: 360,
    c: 'A model transnational corporation. Choose what to follow: decisions, products or profits. Tap a label to see what each part does.',
    draw(f) {
      const C = f.C, COL = [[0, 213, '#e6eef5', 'HIC'], [213, 427, '#f1ece0', 'MIC'], [427, 640, '#f4e8e2', 'LIC']];
      COL.forEach(([a, b, c, n]) => { f.rect(a, 0, b - a, f.H, { fill: c, stroke: 'none' }); f.text((a + b) / 2, 26, n, { cls: 'b', al: 'middle', fill: C.ink2 }); });
      const N = { hq: [106, 100], res: [106, 210], cusH: [106, 306], reg: [320, 100], br: [320, 210], cusM: [320, 306], sub: [533, 210] };
      const flowG = f.g(), dotG = f.g();
      const bld = (x, y, w, h, fill) => f.rect(x - w / 2, y - h / 2, w, h, { fill, stroke: C.ink2, 'stroke-width': 1.2 });
      // icons
      let [x, y] = N.hq; bld(x, y - 4, 30, 44, C.slate); for (let k = 0; k < 3; k++) f.line(x - 8, y - 18 + k * 10, x + 8, y - 18 + k * 10, { stroke: '#fff', 'stroke-width': 2 });
      [x, y] = N.res; bld(x - 8, y, 34, 24, '#fff'); f.path(`M${x + 14} ${y - 14}L${x + 14} ${y - 4}L${x + 8} ${y + 12}L${x + 28} ${y + 12}L${x + 22} ${y - 4}L${x + 22} ${y - 14}Z`, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 });
      [x, y] = N.reg; bld(x, y, 40, 28, C.built); for (let k = 0; k < 3; k++) f.rect(x - 14 + k * 10, y - 6, 6, 6, { fill: C.water, stroke: 'none' });
      const fac = (x, y, s) => { f.path(`M${x - 22 * s} ${y + 14 * s}L${x - 22 * s} ${y - 4 * s}L${x - 12 * s} ${y - 12 * s}L${x - 12 * s} ${y - 4 * s}L${x - 2 * s} ${y - 12 * s}L${x - 2 * s} ${y - 4 * s}L${x + 22 * s} ${y - 4 * s}L${x + 22 * s} ${y + 14 * s}Z`, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1.2 }); f.rect(x + 10 * s, y - 22 * s, 6 * s, 18 * s, { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1 }); };
      fac(...N.br, 1); fac(...N.sub, 0.85);
      const people = (x, y) => [-14, 0, 14].forEach(dx => { f.circle(x + dx, y - 8, 5, { fill: C.teal, stroke: 'none' }); f.path(`M${x + dx - 7} ${y + 12}Q${x + dx - 7} ${y - 2} ${x + dx} ${y - 2}Q${x + dx + 7} ${y - 2} ${x + dx + 7} ${y + 12}Z`, { fill: C.teal, stroke: 'none' }); });
      people(...N.cusH); people(...N.cusM);
      const lab = (k, s, d) => f.label(N[k][0], N[k][1] + 20, s, { dot: false, d });
      lab('hq', 'Headquarters', 'the head office, usually in the HIC where the TNC began. Most decisions are made and most research is done here, by highly skilled staff.');
      lab('res', 'Research centre', 'research and development, in a place with skilled workers.');
      lab('reg', 'Regional office', 'manages the TNC’s business in one part of the world.');
      lab('br', 'Branch plant', 'a factory owned by the TNC, often in an MIC or LIC where labour, land and taxes are cheaper and markets are growing.');
      lab('sub', 'Subcontractor', 'another company, paid to make parts or products under contract: outsourcing.');
      lab('cusH', 'Customers', 'markets for the products, in HICs and in fast-growing MICs.');
      lab('cusM', 'Customers', 'markets for the products, in HICs and in fast-growing MICs.');
      const seg = (p, q) => u => [f.lerp(p[0], q[0], u), f.lerp(p[1], q[1], u)];
      const curve = u => { const P0 = [130, 84], P1 = [420, 10], P2 = [516, 182], v = 1 - u; return [v * v * P0[0] + 2 * v * u * P1[0] + u * u * P2[0], v * v * P0[1] + 2 * v * u * P1[1] + u * u * P2[1]]; };
      const FLOW = [
        [C.slate, [seg([146, 100], [280, 100]), seg([320, 144], [320, 184]), curve], '<b>Decisions</b> flow out from the <b>headquarters</b> in the HIC: to the regional office, the <b>branch plant</b> and the <b>subcontractor</b> it pays to make parts (<b>outsourcing</b>).'],
        [C.clay, [seg([499, 210], [356, 210]), seg([146, 210], [284, 210]), seg([320, 250], [320, 280]), seg([288, 224], [138, 292])], 'Parts from the <b>subcontractor</b> and designs from the research centre go to the <b>branch plant</b>, which assembles the products and sends them to customers around the world: a global <b>supply chain</b>.'],
        [C.good, [seg([292, 190], [136, 96]), seg([280, 108], [146, 108])], 'Most <b>profits</b> flow back to the headquarters in the HIC, not to the host country: this is <b>leakage</b>. Top jobs and research stay there too.']
      ];
      const dots = []; for (let i = 0; i < 16; i++) dots.push(f.circle(0, 0, 4, { fill: C.ink, stroke: '#fff', 'stroke-width': 1 }, dotG));
      let cur = 0;
      f.choice({ l: 'Follow', o: ['Decisions', 'Parts and products', 'Profits'], v: 0, on: i => { cur = i; drawFlow(); } });
      function drawFlow() {
        const [col, segs, txt] = FLOW[cur]; f.clear(flowG);
        segs.forEach(s => { const pts = []; for (let k = 0; k <= 16; k++) pts.push(s(k / 16)); f.arrowPath('M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), { stroke: col, 'stroke-width': 2.2 }, flowG); });
        dots.forEach((d, i) => f.set(d, { fill: col, opacity: i < segs.length * 4 ? 1 : 0 }));
        f.out(txt); move(0);
      }
      function move(t) { const segs = FLOW[cur][1]; dots.forEach((d, i) => { if (i >= segs.length * 4) return; const p = segs[Math.floor(i / 4)](((i % 4) / 4 + t * 0.35) % 1); f.set(d, { cx: p[0].toFixed(1), cy: p[1].toFixed(1) }); }); }
      drawFlow();
      f.loop(t => move(t));
    }
  });

  G.def('t9-butler-model', {
    t: 'Butler model: a resort’s life cycle', k: 'sim', h: 380,
    c: 'Move through time and watch a resort grow, peak and then decline or be rejuvenated. The little beach shows its hotels. The curve is a model shape, not real data.',
    draw(f) {
      const C = f.C, x0 = 60, x1 = 610, y0 = 320, y1 = 40, X = t => x0 + (x1 - x0) * t / 100, Y = v => y0 - (y0 - y1 - 20) * v / 1.4;
      const B = [0, 15, 32, 55, 68, 80, 100], SN = ['Exploration', 'Involvement', 'Development', 'Consolidation', 'Stagnation'];
      const FUT = [['Rejuvenation', 0.3], ['Stabilisation', -0.06], ['Decline', -0.5]];
      let fut = 0;
      const V = (t, k) => { const v = 1 / (1 + Math.exp(-(t - 42) / 7)); return t <= 80 ? v : v + FUT[k == null ? fut : k][1] * sstep(80, 100, t); };
      const band = f.rect(0, y1, 0, y0 - y1, { fill: C.sun, 'fill-opacity': 0.12, stroke: 'none' });
      B.slice(1, -1).forEach(b => f.line(X(b), y1, X(b), y0, { stroke: C.line, 'stroke-width': 1, 'stroke-dasharray': '3 4' }));
      for (let i = 0; i < 6; i++) f.text(X((B[i] + B[i + 1]) / 2), y1 + 18, i < 5 ? String(i + 1) : 'Future', { cls: 'sm b mute', al: 'middle' });
      f.line(x0, y1, x0, y0, {}); f.line(x0, y0, x1, y0, {});
      f.text(20, 26, 'Number of visitors', { cls: 'sm b' });
      f.text((x0 + x1) / 2, y0 + 24, 'Time', { cls: 'sm b', al: 'middle' });
      f.line(x0, Y(0.95), X(80), Y(0.95), { stroke: C.bad, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' });
      f.text(x0 + 8, Y(0.95) - 7, 'Carrying capacity', { cls: 'sm halo', fill: C.bad });
      // little beach
      const bx = 92, by = 108;
      f.rect(bx - 8, by, 214, 6, { fill: C.sand, stroke: 'none' }); f.rect(bx - 8, by + 6, 214, 10, { fill: C.sea, stroke: 'none' });
      const hot = []; for (let i = 0; i < 9; i++) { const h = 14 + ((i * 7) % 5) * 4; hot.push(f.rect(bx + i * 22, by - h, 16, h, { fill: C.built, stroke: C.ink3, 'stroke-width': 0.8 })); }
      const tent = f.path(`M${bx + 90} ${by}L${bx + 98} ${by - 12}L${bx + 106} ${by}Z`, { fill: C.warm, stroke: 'none' });
      const ghosts = FUT.map(() => f.path('', { stroke: C.grey, 'stroke-width': 1.4, 'stroke-dasharray': '5 5' }));
      const curve = f.path('', { stroke: C.teal, 'stroke-width': 3 });
      const vl = f.line(0, 0, 0, y0, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '2 3' }), dot = f.circle(0, 0, 6, { fill: C.teal, stroke: '#fff', 'stroke-width': 1.5 });
      const stageOf = t => { for (let i = 0; i < 5; i++) if (t < B[i + 1]) return i; return 5; };
      const sl = f.slider({ l: 'Time', min: 0, max: 100, step: 1, v: 8, fmt: v => { const s = stageOf(v); return s < 5 ? SN[s] : FUT[fut][0]; }, on: upd });
      f.choice({ l: 'After stagnation', o: FUT.map(x => x[0]), v: 0, on: i => { fut = i; sl.set(sl.get()); } });
      const TXT = [
        '<b>Exploration</b>: a few adventurous visitors arrive. There are few facilities and little impact.',
        '<b>Involvement</b>: local people start to provide accommodation and services, and visitor numbers grow slowly.',
        '<b>Development</b>: rapid growth. Outside firms and TNCs build hotels and attractions, there is heavy advertising, and local control falls.',
        '<b>Consolidation</b>: growth slows. Tourism dominates the local economy, and some local people resent tourists.',
        '<b>Stagnation</b>: visitor numbers peak and the <b>carrying capacity</b> is reached. The resort is out of fashion and facilities become run down. Choose what happens next.'
      ];
      const FT = ['<b>Rejuvenation</b>: new investment and attractions bring visitors back.', '<b>Stabilisation</b>: numbers stay roughly steady, a step between decline and rejuvenation.', '<b>Decline</b>: visitors fall, hotels close and jobs are lost.'];
      const pathTo = (a, b, k) => { let d = ''; for (let t = a; t <= b + 1e-6; t += 1) d += (d ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(V(t, k)).toFixed(1); return d; };
      function upd() {
        const t = sl.get(), s = stageOf(t), v = V(t);
        f.set(band, { x: X(B[s]), width: X(B[s + 1]) - X(B[s]) });
        curve.setAttribute('d', t > 0 ? pathTo(0, t) : '');
        ghosts.forEach((g, k) => g.setAttribute('d', k === fut || t < 80 ? pathTo(Math.max(t, k === fut ? t : 80), 100, k) : ''));
        ghosts.forEach((g, k) => f.set(g, { opacity: k === fut ? 1 : 0.35 }));
        f.set(dot, { cx: X(t), cy: Y(v) }); f.set(vl, { x1: X(t), x2: X(t), y1: Y(v) + 6 });
        let built = 0; for (let u = 0; u <= t; u++) built = Math.max(built, Math.round(V(u) * 7));
        const open = Math.round(v * 7);
        hot.forEach((h, i) => f.set(h, { opacity: i < built ? 1 : 0, fill: i < open ? C.built : '#d9d6cf', stroke: i < open ? C.ink3 : C.grey }));
        f.set(tent, { opacity: built === 0 ? 1 : 0 });
        f.out(s < 5 ? TXT[s] : FT[fut]);
      }
      upd();
    }
  });

  G.def('t9-tourism-multiplier', {
    t: 'Tourist spending: multiplier and leakage', k: 'sim', h: 350,
    c: 'Each coin is tourist money. At each stop some leaves the area (leakage) and the rest is spent again locally. Change who owns the hotel and see how much income stays. The numbers come from a simple model.',
    draw(f) {
      const C = f.C, ex = 300, ey = 112, rx = 110, ry = 40;
      f.rect(132, 32, 348, 148, { fill: '#eef3e4', stroke: C.veg, 'stroke-width': 1.4, 'stroke-dasharray': '6 4', rx: 16 });
      f.text(140, 22, 'The local area', { cls: 'sm b', fill: C.veg2 });
      f.path(`M${ex - rx} ${ey}A${rx} ${ry} 0 1 1 ${ex + rx} ${ey}A${rx} ${ry} 0 1 1 ${ex - rx} ${ey}`, { stroke: C.line, 'stroke-width': 6 });
      f.arrowPath(`M${ex - 30} ${ey - ry + 1}L${ex + 10} ${ey - ry}`, { stroke: C.ink3, 'stroke-width': 1.4 });
      f.arrowPath(`M${ex + 30} ${ey + ry - 1}L${ex - 10} ${ey + ry}`, { stroke: C.ink3, 'stroke-width': 1.4 });
      const LEAK_H = u => { const P0 = [ex - rx, ey - 20], P1 = [380, -30], P2 = [548, 92], v = 1 - u; return [v * v * P0[0] + 2 * v * u * P1[0] + u * u * P2[0], v * v * P0[1] + 2 * v * u * P1[1] + u * u * P2[1]]; };
      { let d = ''; for (let k = 0; k <= 20; k++) { const p = LEAK_H(k / 20); d += (d ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); } f.arrowPath(d, { stroke: C.bad, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }); }
      f.arrow(ex + rx + 22, ey - 4, 544, 102, { stroke: C.bad, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' });
      f.arrow(84, ey, ex - rx - 26, ey, { stroke: C.ink3, 'stroke-width': 1.4 });
      const coinG = f.g();
      // tourist
      f.circle(52, 84, 9, { fill: C.cool, stroke: 'none' }); f.path('M38 128Q38 96 52 96Q66 96 66 128Z', { fill: C.cool, stroke: 'none' });
      f.rect(62, 104, 14, 16, { fill: C.hot, stroke: C.ink2, 'stroke-width': 1, rx: 2 });
      f.text(56, 150, 'Tourist', { cls: 'sm', al: 'middle' });
      // hotel and local firms
      f.rect(ex - rx - 20, ey - 30, 40, 50, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 });
      for (let k = 0; k < 6; k++) f.rect(ex - rx - 13 + (k % 2) * 16, ey - 22 + Math.floor(k / 2) * 13, 10, 8, { fill: C.water, stroke: 'none' });
      f.text(ex - rx, ey + 42, 'Hotel', { cls: 'sm', al: 'middle' });
      [[-18, 0], [0, -8], [18, 0]].forEach(([dx, dy]) => { f.rect(ex + rx + dx - 8, ey + dy - 6, 16, 22, { fill: C.land2, stroke: C.ink2, 'stroke-width': 1 }); f.path(`M${ex + rx + dx - 10} ${ey + dy - 6}L${ex + rx + dx} ${ey + dy - 16}L${ex + rx + dx + 10} ${ey + dy - 6}Z`, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1 }); });
      f.text(ex + rx, ey + 42, 'Workers, shops', { cls: 'sm', al: 'middle' });
      // leaves the area
      f.path('M548 96L612 96L620 90L612 104L548 104Z', { fill: C.grey, stroke: C.ink2, 'stroke-width': 1 });
      f.path('M574 96L590 76L598 76L590 96Z', { fill: C.grey, stroke: C.ink2, 'stroke-width': 1 });
      ctext(f, 580, 136, 'Leaves\nthe area', { cls: 'sm b', fill: C.bad });
      // rounds
      f.text(40, 204, 'Income in the area, round by round', { cls: 'sm b' });
      const bars = [], bv = [];
      for (let i = 0; i < 6; i++) {
        const x = 50 + i * 62;
        bars.push(f.rect(x, 320, 40, 0, { fill: C.sun, stroke: C.clay, 'stroke-width': 1 }));
        bv.push(f.text(x + 20, 314, '', { cls: 'sm', al: 'middle' }));
        f.text(x + 20, 340, String(i + 1), { cls: 'sm mute', al: 'middle' });
      }
      f.line(40, 320, 420, 320, {});
      f.text(450, 244, 'In all, about', { cls: 'sm' });
      const tot = f.text(450, 278, '', { cls: 'lg b', fill: C.teal });
      f.text(450, 318, 'from $100 spent', { cls: 'sm mute' });
      let L = 0.3;
      const sl = f.slider({ l: 'Leakage', min: 20, max: 80, step: 5, v: 30, u: '%', on: v => { L = v / 100; upd(); } });
      f.choice({ l: 'Hotel', o: ['Foreign-owned resort', 'Locally owned guesthouse'], v: 1, on: i => sl.set(i ? 30 : 70) });
      function upd() {
        for (let i = 0; i < 6; i++) { const v = 100 * Math.pow(1 - L, i), h = v * 0.8; f.set(bars[i], { y: (320 - h).toFixed(1), height: h.toFixed(1) }); f.say(bv[i], v >= 0.5 ? f.fx(v) : '0'); f.set(bv[i], { y: (314 - h).toFixed(1) }); }
        const T = 100 / L; f.say(tot, '$' + f.fx(T));
        f.out(`<b>Leakage</b> of ${Math.round(L * 100)}%: at each stop ${Math.round(L * 100)}% of the money leaves the area (profits to foreign owners, imported food and drink), and the rest is spent again locally. So $100 of tourist spending creates about <b>$${f.fx(T)}</b> of income in the area: the <b>multiplier effect</b>. ` +
          (L >= 0.6 ? 'Foreign-owned hotels, airlines and tour companies mean high leakage, so little stays.' : 'Local ownership means less leakage, so more of the money keeps circulating.'));
      }
      upd();
      // coins
      const top = u => { const a = Math.PI + Math.PI * u; return [ex + rx * Math.cos(a), ey + ry * Math.sin(a)]; };
      const bot = u => { const a = Math.PI * u; return [ex + rx * Math.cos(a), ey + ry * Math.sin(a)]; };
      const inn = u => [f.lerp(72, ex - rx, u), ey];
      const leakS = u => [f.lerp(ex + rx, 548, u), f.lerp(ey, 100, u)];
      const PATH = [inn, top, bot, LEAK_H, leakS], SPEED = [0.8, 0.5, 0.5, 0.45, 0.8];
      const R = f.rand(11), coins = [];
      for (let i = 0; i < 22; i++) coins.push({ st: -1, u: 0, el: f.circle(-20, -20, 4.5, { fill: C.sun, stroke: C.clay, 'stroke-width': 1, opacity: 0 }, coinG) });
      let wait = 0;
      f.loop((t, dt) => {
        wait -= dt;
        if (wait <= 0) { const c = coins.find(c => c.st < 0); if (c) { c.st = 0; c.u = 0; } wait = 0.7; }
        coins.forEach(c => {
          if (c.st < 0) { f.set(c.el, { opacity: 0 }); return; }
          c.u += dt * SPEED[c.st];
          if (c.u >= 1) {
            c.u = 0;
            if (c.st === 0 || c.st === 2) c.st = R() < L ? 3 : 1;
            else if (c.st === 1) c.st = R() < L ? 4 : 2;
            else c.st = -1;
          }
          if (c.st < 0) { f.set(c.el, { opacity: 0 }); return; }
          const p = PATH[c.st](c.u);
          f.set(c.el, { cx: p[0].toFixed(1), cy: p[1].toFixed(1), opacity: 1, fill: c.st >= 3 ? C.grey : C.sun });
        });
      });
    }
  });

  G.def('t9-tourism-impacts', {
    t: 'Benefits and problems of tourism', k: 'dia', h: 400,
    c: 'A model coastal resort. Green dots are benefits and red dots are problems. Tap each label, or press Hide labels and name them.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.path('M0 400L0 200Q80 150 150 92Q220 140 340 196L380 240L300 400Z', { fill: C.veg, stroke: C.veg2, 'stroke-width': 1.2 });
      f.path('M0 400L0 230L340 200L640 196L640 400Z', { fill: C.land, stroke: 'none' });
      f.path('M300 400Q360 300 420 262Q520 226 640 218L640 400Z', { fill: C.sea, stroke: C.water2, 'stroke-width': 1.2 });
      f.path('M300 400Q360 300 420 262Q520 226 640 218L640 230Q524 240 432 276Q376 314 322 400Z', { fill: C.sand, stroke: 'none' });
      // footpath on the hill
      f.path('M70 220L110 186L96 160L140 124L150 96', { stroke: C.soil, 'stroke-width': 4, 'stroke-dasharray': '2 0' });
      f.path('M60 226L118 184L86 158L134 120', { stroke: C.soil2, 'stroke-width': 1, opacity: 0.5 });
      // plane
      f.path('M440 56L520 50L532 44L520 58L440 62Z', { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 });
      f.path('M478 54L496 36L504 36L494 54Z', { fill: '#fff', stroke: C.ink2, 'stroke-width': 1 });
      f.path('M440 59L360 64', { stroke: C.grey, 'stroke-width': 3, 'stroke-dasharray': '8 6' });
      // hotels
      [[330, 176, 46, 52], [384, 162, 40, 62], [432, 170, 46, 50], [486, 178, 36, 36]].forEach(([x, y, w, h]) => {
        f.rect(x, y, w, h, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 });
        for (let r = y + 8; r < y + h - 8; r += 12) for (let c = x + 6; c < x + w - 8; c += 12) f.rect(c, r, 7, 6, { fill: C.water, stroke: 'none' });
      });
      // road with cars
      f.path('M0 300L320 252', { stroke: C.road, 'stroke-width': 9 }); f.path('M0 300L320 252', { stroke: '#fff', 'stroke-width': 1, 'stroke-dasharray': '8 8' });
      [[60, 286, C.warm], [130, 276, C.cool], [200, 265, C.sun]].forEach(([x, y, c]) => f.rect(x - 9, y - 6, 18, 9, { fill: c, stroke: C.ink2, 'stroke-width': 0.8, rx: 2, transform: `rotate(-8 ${x} ${y})` }));
      // craft market
      [[196, 222], [222, 218], [248, 214]].forEach(([x, y], i) => { f.path(`M${x - 11} ${y}L${x} ${y - 12}L${x + 11} ${y}Z`, { fill: [C.warm, C.sun, C.cool][i], stroke: C.ink2, 'stroke-width': 0.8 }); f.line(x - 9, y, x - 9, y + 10, { stroke: C.ink2, 'stroke-width': 1 }); f.line(x + 9, y, x + 9, y + 10, { stroke: C.ink2, 'stroke-width': 1 }); });
      // sewage pipe
      f.path('M300 330L372 348', { stroke: C.rock2, 'stroke-width': 5 });
      f.path(f.smooth([[372, 348], [392, 340], [404, 352], [390, 362]], true), { fill: C.mud, stroke: 'none', opacity: 0.7 });
      // coral reef and buoy
      [[470, 352, 14], [490, 346, 11], [508, 354, 13], [528, 348, 10]].forEach(([x, y, r]) => f.circle(x, y, r, { fill: '#e7a38d', stroke: C.clay, 'stroke-width': 1 }));
      f.line(570, 290, 570, 270, { stroke: C.ink2, 'stroke-width': 1.4 }); f.path('M570 270L586 276L570 282Z', { fill: C.bad, stroke: 'none' }); f.circle(570, 292, 6, { fill: C.sun, stroke: C.ink2, 'stroke-width': 1 });
      const G1 = C.good, R1 = C.bad;
      f.label(406, 196, 'Jobs', { at: [406, 136], al: 'middle', col: G1, d: 'benefit: work in hotels, restaurants and guiding, though it is often seasonal and low-paid.' });
      f.label(130, 276, 'New roads', { at: [120, 330], al: 'middle', col: G1, d: 'benefit: better roads, water and electricity that local people also use. Problem: more traffic brings congestion and noise.' });
      f.label(222, 214, 'Craft market', { at: [236, 176], al: 'middle', col: G1, d: 'benefit: new businesses selling crafts and food, and the multiplier effect spreads tourist money. Problem: traditional culture can change or be lost.' });
      f.label(570, 286, 'Park fees', { at: [570, 240], al: 'middle', col: G1, d: 'benefit: entry fees and tourist income pay for protecting the reef and wildlife.' });
      f.label(496, 350, 'Coral damage', { at: [496, 372], al: 'middle', col: R1, d: 'problem: divers, boats and anchors damage fragile coral reefs.' });
      f.label(388, 352, 'Sewage', { at: [330, 382], al: 'end', col: R1, d: 'problem: sewage from hotels and boats pollutes the sea.' });
      f.label(120, 150, 'Path erosion', { at: [110, 50], al: 'middle', col: R1, d: 'problem: many walkers wear away footpaths and the plants beside them.' });
      f.label(470, 58, 'Air travel', { at: [380, 30], al: 'end', col: R1, d: 'problem at the global scale: flights add to carbon emissions and climate change.' });
    }
  });
})(window.GeoFig);
