/* Fresh Geography figures, topic 7: Changing towns and cities. Format: js/fig.js. */
(function (G) {
  'use strict';

  /* a small person: feet at (x, y), about 26 units tall at s = 1 */
  function person(f, x, y, col, s, p) {
    s = s || 1; const g = f.g({}, p);
    f.circle(x, y - 21 * s, 4.6 * s, { fill: col, stroke: 'none' }, g);
    f.path(`M${x - 6 * s} ${y}L${x - 6 * s} ${y - 9 * s}Q${x - 6 * s} ${y - 15 * s} ${x} ${y - 15 * s}Q${x + 6 * s} ${y - 15 * s} ${x + 6 * s} ${y - 9 * s}L${x + 6 * s} ${y}Z`, { fill: col, stroke: 'none' }, g);
    return g;
  }
  /* a shack of scrap materials, base at (x, y) */
  function shack(f, x, y, w, col, p) {
    const h = w * 0.7;
    f.rect(x, y - h, w, h, { fill: col, stroke: '#5a4a3a', 'stroke-width': 1 }, p);
    f.path(`M${x - 2} ${y - h + 1}L${x + w + 2} ${y - h - 4}`, { stroke: '#6b6b68', 'stroke-width': 3 }, p);
  }
  /* a simple house, base at (x, y) */
  function house(f, x, y, w, col, p) {
    const h = w * 0.7;
    f.rect(x, y - h, w, h, { fill: col, stroke: '#5a4a3a', 'stroke-width': 1 }, p);
    f.path(`M${x - 2} ${y - h}L${x + w / 2} ${y - h - w * 0.45}L${x + w + 2} ${y - h}Z`, { fill: '#9a4f25', stroke: 'none' }, p);
  }

  G.def('t7-urban-growth', {
    t: 'Urban growth and urbanisation', k: 'sim', h: 350,
    c: 'Choose a country, then change rural-urban migration and natural increase in the city. Watch the number of city dwellers (urban growth) and their share of the population (urbanisation). The numbers come from a simple model, not real data.',
    draw(f) {
      const C = f.C, x0 = 66, x1 = 556, y0 = 280, y1 = 56, YRS = 30;
      const bx = i => x0 + 34 + i * (x1 - x0 - 68) / 6;
      f.rect(170, 14, 14, 12, { fill: C.built, stroke: 'none' }); f.text(190, 25, 'Urban', { cls: 'sm', al: 'start' });
      f.rect(268, 14, 14, 12, { fill: C.veg, stroke: 'none' }); f.text(288, 25, 'Rural', { cls: 'sm', al: 'start' });
      f.line(368, 20, 392, 20, { stroke: C.warm, 'stroke-width': 2.6 }); f.text(398, 25, '% urban (right)', { cls: 'sm', al: 'start' });
      const grid = f.g(), bars = [], dots = f.g();
      for (let i = 0; i <= 6; i++) { bars.push([f.rect(bx(i) - 18, y0, 36, 0, { fill: C.built, stroke: 'none' }), f.rect(bx(i) - 18, y0, 36, 0, { fill: C.veg, stroke: 'none' })]); f.text(bx(i), y0 + 18, String(i * 5), { cls: 'sm mute', al: 'middle' }); }
      f.line(x0, y1 - 4, x0, y0, {}); f.line(x0, y0, x1, y0, {}); f.line(x1, y1 - 4, x1, y0, { stroke: C.warm, 'stroke-width': 1 });
      [0, 50, 100].forEach(p => f.text(x1 + 8, y0 - (y0 - y1) * p / 100 + 4, p + '%', { cls: 'sm', al: 'start', fill: C.warm }));
      f.text((x0 + x1) / 2, y0 + 44, 'Years', { cls: 'sm', al: 'middle' });
      f.text(x0 - 50, 25, 'Millions', { cls: 'sm b', al: 'start' });
      const share = f.path('', { stroke: C.warm, 'stroke-width': 2.6 });
      const DEF = [[25, 2.5, 2, 2.5], [80, 0.2, 0.5, 0.3]];
      let ready = false;
      const ctry = f.choice({ l: 'Country', o: ['LIC, 25% urban', 'HIC, 80% urban'], v: 0, on: i => { ready = false; mg.set(DEF[i][2]); ni.set(DEF[i][3]); ready = true; upd(); } });
      const mg = f.slider({ l: 'Rural people moving to cities each year', u: '%', min: 0, max: 4, step: 0.5, v: 2, on: () => ready && upd() });
      const ni = f.slider({ l: 'Natural increase in the city', u: '% a year', min: 0, max: 3, step: 0.1, v: 2.5, on: () => ready && upd() });
      ready = true;
      function upd() {
        const d = DEF[ctry.get()], m = mg.get() / 100, n = ni.get() / 100, rn = d[1] / 100;
        let U = 20 * d[0] / 100, R = 20 - U, fromMig = 0, fromNI = 0; const S = [[U, R]];
        for (let y = 1; y <= YRS; y++) { const a = R * m, b = U * n; fromMig += a; fromNI += b; U += a + b; R += R * rn - a; if (y % 5 === 0) S.push([U, R]); }
        const top = Math.max(...S.map(s => s[0] + s[1])), ymax = [20, 40, 60, 80, 100].find(v => v >= top) || 100, Y = v => y0 - (y0 - y1) * v / ymax;
        f.clear(grid);
        for (let k = 1; k <= 4; k++) { const v = ymax * k / 4; f.line(x0, Y(v), x1, Y(v), { stroke: C.faint, 'stroke-width': 1 }, grid); f.text(x0 - 8, Y(v) + 4, f.fx(v), { cls: 'sm mute', al: 'end' }, grid); }
        S.forEach((s, i) => { f.set(bars[i][0], { y: Y(s[0]).toFixed(1), height: (y0 - Y(s[0])).toFixed(1) }); f.set(bars[i][1], { y: Y(s[0] + s[1]).toFixed(1), height: (Y(s[0]) - Y(s[0] + s[1])).toFixed(1) }); });
        const P = p => y0 - (y0 - y1) * p / 100, pc = S.map(s => s[0] / (s[0] + s[1]) * 100);
        share.setAttribute('d', 'M' + pc.map((p, i) => bx(i).toFixed(1) + ' ' + P(p).toFixed(1)).join('L'));
        f.clear(dots); pc.forEach((p, i) => f.circle(bx(i), P(p), 3.5, { fill: C.warm, stroke: '#fff' }, dots));
        const U30 = S[6][0], gain = U30 - S[0][0], mp = gain > 0 ? fromMig / (fromMig + fromNI) * 100 : 0;
        f.out(`City dwellers: ${f.fx(S[0][0], 1)} → <b>${f.fx(U30, 1)} million</b> (<b>urban growth</b>). Share living in towns: ${f.fx(pc[0])}% → <b>${f.fx(pc[6])}%</b> (<b>urbanisation</b>). ${gain > 0.05 ? `About ${f.fx(mp)}% of the growth came from <b>rural-urban migration</b> and ${f.fx(100 - mp)}% from <b>natural increase</b> in the city.` : 'The cities hardly grow.'}${ctry.get() === 1 ? ' Few rural people are left to move and birth rates are low, so urban growth is slow.' : n >= 0.02 ? ' Natural increase is high because most migrants are young adults who start families in the city.' : ''}`);
      }
      upd();
    }
  });

  G.def('t7-rural-urban', {
    t: 'Why people move to the city', k: 'dia', h: 300,
    c: 'Push factors (red dots) drive people out of the countryside; pull factors (green dots) draw them to the city. Tap a label, or press Hide labels and name each factor.',
    draw(f) {
      const C = f.C, gy = 230;
      f.rect(0, 0, f.W, gy, { fill: C.sky, stroke: 'none' });
      f.rect(0, gy, 316, f.H - gy, { fill: C.land2, stroke: 'none' }); f.rect(316, gy, 324, f.H - gy, { fill: C.built, stroke: 'none' });
      /* countryside */
      f.rect(10, gy - 4, 92, 8, { fill: C.sand, stroke: 'none' });
      f.path(`M20 ${gy - 2}l10 6 8-4M50 ${gy}l12 4 6-6M78 ${gy - 2}l8 6`, { stroke: C.soil2, 'stroke-width': 1.2 });
      [24, 46, 70, 92].forEach(x => f.path(`M${x} ${gy - 4}q-2 -8 -7 -10M${x} ${gy - 4}q2 -7 6 -9`, { stroke: C.mud, 'stroke-width': 1.4 }));
      f.circle(40, 62, 15, { fill: C.sun, stroke: 'none' });
      f.rect(118, gy - 26, 30, 18, { fill: C.hot, stroke: C.ink2, rx: 3 }); f.rect(132, gy - 40, 14, 14, { fill: 'none', stroke: C.ink2 });
      f.circle(126, gy - 6, 8, { fill: C.ink2, stroke: 'none' }); f.circle(150, gy - 4, 5, { fill: C.ink2, stroke: 'none' });
      person(f, 196, gy, C.ink2); f.line(206, gy - 22, 214, gy, { stroke: C.soil2, 'stroke-width': 2 });
      f.path(`M240 ${gy}V${gy - 22}H286V${gy}Z`, { fill: C.land, stroke: C.ink2 }); f.path(`M234 ${gy - 22}L263 ${gy - 44}L292 ${gy - 22}`, { fill: C.mud, stroke: C.ink2 });
      /* migrants on the road */
      f.arrow(200, 54, 440, 54, { stroke: C.ink2, 'stroke-width': 2.4 });
      [296, 318, 340].forEach((x, i) => person(f, x, gy + 32, [C.teal, C.clay, C.ink2][i], 0.8));
      /* city */
      f.path(`M352 ${gy}V${gy - 70}H372V${gy - 120}H384V${gy - 70}H420V${gy}Z`, { fill: C.rock2, stroke: C.ink2 });
      f.rect(432, gy - 92, 70, 92, { fill: '#fff', stroke: C.ink2 }); f.path(`M459 ${gy - 70}h16M467 ${gy - 78}v16`, { stroke: C.bad, 'stroke-width': 4 });
      house(f, 512, gy, 22, C.land); house(f, 540, gy, 22, C.sand);
      f.rect(572, gy - 160, 56, 160, { fill: C.slate, stroke: C.ink2 });
      for (let r = 0; r < 9; r++) for (let c = 0; c < 3; c++) f.rect(578 + c * 17, gy - 150 + r * 17, 9, 9, { fill: (r + c) % 3 ? C.sun : '#d5d8e8', stroke: 'none' });
      f.label(320, 54, 'Rural-urban migration', { at: [320, 42], al: 'middle', dot: false, d: 'the movement of people from the countryside to towns and cities.' });
      const push = { col: C.bad }, pull = { col: C.good };
      f.label(56, gy - 6, 'Drought', Object.assign({ at: [56, 172], al: 'middle', d: 'drought, floods, soil erosion and desertification destroy crops and livelihoods.' }, push));
      f.label(134, gy - 30, 'Farm machines', Object.assign({ at: [134, 132], al: 'middle', d: 'farms are mechanised, so fewer workers are needed; farms may also be too small to live on.' }, push));
      f.label(196, gy - 28, 'Low farm pay', Object.assign({ at: [204, 92], al: 'middle', d: 'farm work is poorly paid and seasonal, and there are few other jobs.' }, push));
      f.label(263, gy - 40, 'Few services', Object.assign({ at: [262, 168], al: 'middle', d: 'few schools, hospitals, clean water or electricity in rural areas.' }, push));
      f.label(378, gy - 120, 'Factory jobs', Object.assign({ at: [386, 92], al: 'middle', d: 'more jobs in factories, offices and the informal sector, and higher wages.' }, pull));
      f.label(467, gy - 92, 'Healthcare', Object.assign({ at: [470, 122], al: 'middle', d: 'better access to healthcare and education.' }, pull));
      f.label(536, gy - 4, 'Family there', Object.assign({ at: [540, gy + 26], al: 'middle', d: 'family and friends who have already moved help newcomers (chain migration).' }, pull));
      f.label(600, gy - 160, 'Bright lights', Object.assign({ at: [634, 62], al: 'end', d: 'the “bright lights” image of exciting city life.' }, pull));
    }
  });

  G.def('t7-informal-settlement', {
    t: 'Where unplanned settlements grow', k: 'dia', h: 330,
    c: 'Unplanned settlements grow on land nobody else wants, often right beside the wealth of the city. Tap a label, or press Hide labels and name each site.',
    draw(f) {
      const C = f.C, gy = 262;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const hill = [[456, gy], [500, 240], [540, 206], [580, 160], [612, 122], [640, 104], [640, f.H], [456, f.H]];
      f.poly(hill, { fill: C.land2, stroke: 'none' }); f.path(f.smooth(hill.slice(0, 6)), { stroke: C.soil2, 'stroke-width': 1.4 });
      f.rect(0, gy, 460, f.H - gy, { fill: C.land2, stroke: 'none' }); f.line(0, gy, 460, gy, { stroke: C.soil2, 'stroke-width': 1.4 });
      f.path(`M8 ${gy}Q30 ${gy + 14} 52 ${gy}Z`, { fill: C.water2, stroke: 'none' });
      f.line(4, gy - 26, 160, gy - 26, { stroke: C.cool, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' });
      f.text(8, gy - 32, 'Flood level', { cls: 'sm', al: 'start', fill: C.cool });
      [[62, '#a5876a'], [86, '#8d8d86'], [110, '#b4925f'], [134, '#9c7a5a']].forEach(([x, c]) => shack(f, x, gy, 20, c));
      f.path(`M168 ${gy}Q200 ${gy - 46} 238 ${gy}Z`, { fill: C.mud, stroke: C.soil2 });
      [[184, 250, '#d8c9a0'], [200, 236, '#cf4338'], [214, 246, '#4f8f9b'], [196, 252, '#e4dbc3'], [224, 254, '#ecd9a4']].forEach(([x, y, c]) => f.rect(x, y, 6, 4, { fill: c, stroke: 'none', transform: `rotate(${x % 40} ${x} ${y})` }));
      f.path(`M246 ${gy}L258 ${gy - 18}H296L308 ${gy}Z`, { fill: C.rock, stroke: C.rock2 });
      f.line(256, gy - 20, 298, gy - 20, { stroke: C.ink2, 'stroke-width': 2.4 });
      for (let x = 258; x < 298; x += 8) f.line(x, gy - 23, x, gy - 17, { stroke: C.ink2, 'stroke-width': 1.4 });
      [[312, '#a5876a'], [334, '#8d8d86']].forEach(([x, c]) => shack(f, x, gy, 18, c));
      [[364, 150, 30], [398, 196, 26], [428, 122, 26]].forEach(([x, y, w]) => { f.rect(x, y, w, gy - y, { fill: C.slate, stroke: C.ink2 }); for (let r = y + 10; r < gy - 10; r += 16) f.line(x + 6, r, x + w - 6, r, { stroke: '#d5d8e8', 'stroke-width': 3 }); });
      [[492, 244], [516, 230], [540, 208], [560, 186], [580, 162], [598, 140]].forEach(([x, y], i) => shack(f, x, y + 2, 16, ['#a5876a', '#8d8d86', '#b4925f', '#9c7a5a'][i % 4]));
      f.arrow(616, 150, 590, 196, { stroke: C.bad, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
      f.label(140, gy - 20, 'Floodplain', { at: [140, 196], al: 'middle', d: 'flat land beside a river that floods. Homes here are at high risk of flooding and disease.' });
      f.label(203, gy - 30, 'Rubbish dump', { at: [203, 150], al: 'middle', d: 'people build beside dumps and many earn a living picking and recycling waste, but the land is polluted and unhealthy.' });
      f.label(321, gy - 14, 'Beside railway', { at: [312, 110], al: 'middle', d: 'narrow strips of land beside railway lines are unused, so shacks are built there despite the noise and danger.' });
      f.label(441, 128, 'Office towers', { at: [420, 64], al: 'middle', d: 'business districts and gated communities can sit right next to slums: a sign of inequality in a fast-growing city.' });
      f.label(560, 184, 'Steep slope', { at: [540, 120], al: 'end', d: 'steep hillsides are left empty by formal building, but homes here risk landslides in heavy rain.' });
      f.label(134, gy - 6, 'Scrap materials', { at: [140, 304], al: 'middle', d: 'homes built from wood, metal sheets and plastic, with no legal right to the land, few services and a high risk of fire.' });
    }
  });

  G.def('t7-services-gap', {
    t: 'When services cannot keep up', k: 'sim', h: 350,
    c: 'Change how fast the city grows and how fast new water and sanitation are built, then move through the years. The city starts with 2 million people, 80% of them served. The numbers come from a simple model.',
    draw(f) {
      const C = f.C, x0 = 70, x1 = 600, y0 = 250, y1 = 50, T = 20, X = t => x0 + (x1 - x0) * t / T;
      f.line(80, 20, 104, 20, { stroke: C.ink, 'stroke-width': 2.6 }); f.text(110, 25, 'All people', { cls: 'sm', al: 'start' });
      f.line(250, 20, 274, 20, { stroke: C.teal, 'stroke-width': 2.6 }); f.text(280, 25, 'With services', { cls: 'sm', al: 'start' });
      f.rect(440, 14, 16, 12, { fill: C.bad, 'fill-opacity': 0.25, stroke: 'none' }); f.text(462, 25, 'Without', { cls: 'sm', al: 'start' });
      const grid = f.g(), gap = f.path('', { fill: C.bad, 'fill-opacity': 0.2, stroke: 'none' });
      const pl = f.path('', { stroke: C.ink, 'stroke-width': 2.6 }), sl = f.path('', { stroke: C.teal, 'stroke-width': 2.6 });
      f.line(x0, y1 - 4, x0, y0, {}); f.line(x0, y0, x1, y0, {});
      for (let t = 0; t <= T; t += 5) f.text(X(t), y0 + 18, String(t), { cls: 'sm mute', al: 'middle' });
      f.text(x0 + 10, y1 + 6, 'Millions', { cls: 'sm b', al: 'start' });
      const mark = f.line(0, y1, 0, y0, { stroke: C.clay, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' });
      const markT = f.text(0, y0 + 48, '', { cls: 'sm b', al: 'middle', fill: C.clay });
      const homes = f.g();
      const gr = f.slider({ l: 'City growth', min: 1, max: 8, step: 0.5, v: 6, u: '% a year', on: upd });
      const inv = f.slider({ l: 'Growth of services', min: 0, max: 8, step: 0.5, v: 3, u: '% a year', on: upd });
      const yr = f.slider({ l: 'Year', min: 0, max: 20, step: 1, v: 20, on: upd });
      function upd() {
        const g = gr.get() / 100, i = inv.get() / 100, P = t => 2 * Math.pow(1 + g, t), S = t => Math.min(P(t), 1.6 * Math.pow(1 + i, t));
        const ymax = [4, 6, 8, 10].find(v => v >= P(T)) || 10, Y = v => y0 - (y0 - y1) * v / ymax;
        f.clear(grid);
        for (let k = 1; k <= 4; k++) { const v = ymax * k / 4; f.line(x0, Y(v), x1, Y(v), { stroke: C.faint, 'stroke-width': 1 }, grid); f.text(x0 - 8, Y(v) + 4, f.fx(v, v % 1 ? 1 : 0), { cls: 'sm mute', al: 'end' }, grid); }
        const ts = [...Array(T * 2 + 1)].map((_, k) => k / 2), a = ts.map(t => [X(t), Y(P(t))]), b = ts.map(t => [X(t), Y(S(t))]);
        const d = q => 'M' + q.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
        pl.setAttribute('d', d(a)); sl.setAttribute('d', d(b)); gap.setAttribute('d', d(a.concat(b.slice().reverse())) + 'Z');
        const y = yr.get(), p = P(y), s = S(y), w = p - s, pc = w / p * 100;
        f.set(mark, { x1: X(y), x2: X(y) }); f.set(markT, { x: f.clamp(X(y), x0 + 30, x1 - 30) }); f.say(markT, 'Year ' + y);
        f.clear(homes);
        const nb = Math.round(pc / 10);
        for (let k = 0; k < 10; k++) { const x = 150 + k * 36; if (k >= 10 - nb) shack(f, x, 342, 22, ['#a5876a', '#8d8d86', '#b4925f'][k % 3], homes); else house(f, x, 342, 22, C.land, homes); }
        f.text(130, 338, '10 homes:', { cls: 'sm mute', al: 'end' }, homes);
        f.out(`Year ${y}: <b>${f.fx(p, 1)} million</b> people, ${f.fx(s, 1)} million with clean water and sanitation, so <b>${f.fx(w, 1)} million (${f.fx(pc)}%) without</b>. ${g > i ? 'The city grows faster than services are built, so the gap widens: more people live in <b>unplanned settlements</b>, and dirty water spreads diseases such as cholera.' : 'Services are built as fast as the city grows, so the share without them shrinks. Once built, they reach many people at low cost per person.'}`);
      }
      upd();
    }
  });

  G.def('t7-fringe', {
    t: 'The rural-urban fringe', k: 'dia', h: 320,
    c: 'A walk from the edge of the city into the countryside: the fringe is where urban and rural land uses meet. Tap a label, or press Hide labels and name each land use.',
    draw(f) {
      const C = f.C, gy = 240;
      f.rect(0, 0, f.W, gy, { fill: C.sky, stroke: 'none' }); f.rect(0, gy, f.W, f.H - gy, { fill: C.land, stroke: 'none' });
      f.line(0, gy, f.W, gy, { stroke: C.ink3, 'stroke-width': 1.2 });
      [[12, 120, 28], [44, 90, 30], [78, 136, 26]].forEach(([x, y, w]) => { f.rect(x, y, w, gy - y, { fill: C.slate, stroke: C.ink2 }); for (let r = y + 10; r < gy - 8; r += 15) f.line(x + 5, r, x + w - 5, r, { stroke: '#d5d8e8', 'stroke-width': 3 }); });
      for (let i = 0; i < 4; i++) house(f, 126 + i * 23, gy, 18, [C.sand, C.land2, C.sand, C.land2][i]);
      f.rect(222, gy - 34, 66, 34, { fill: '#cfe0e6', stroke: C.ink2 }); for (let x = 228; x < 284; x += 11) f.line(x, gy - 28, x, gy - 6, { stroke: '#8fb2bc', 'stroke-width': 4 });
      f.rect(296, gy - 6, 46, 6, { fill: C.road, stroke: 'none' }); f.line(300, gy - 3, 338, gy - 3, { stroke: '#fff', 'stroke-width': 1, 'stroke-dasharray': '4 4' });
      f.path(`M306 ${gy - 6}v-8h10l4 -5h8l4 5h4v8Z`, { fill: C.warm, stroke: 'none' });
      f.rect(352, gy - 40, 92, 40, { fill: C.rock, stroke: C.ink2 }); f.rect(352, gy - 46, 92, 6, { fill: C.warm, stroke: 'none' });
      [360, 382, 404, 426].forEach(x => f.rect(x, gy - 16, 12, 16, { fill: '#cfe0e6', stroke: C.ink2, 'stroke-width': 1 }));
      f.path(`M456 ${gy}Q486 ${gy - 52} 518 ${gy}Z`, { fill: C.mud, stroke: C.soil2 });
      f.path(`M470 ${gy - 20}l6 -6M488 ${gy - 32}l8 2M502 ${gy - 18}l4 -6`, { stroke: C.soil2, 'stroke-width': 2 });
      [[528, C.veg], [548, C.leaf], [568, C.veg]].forEach(([x, c]) => f.rect(x, gy - 6, 20, 6, { fill: c, stroke: 'none' }));
      [536, 556].forEach(x => f.path(`M${x} ${gy - 6}v-10M${x - 4} ${gy - 12}l4 -4 4 4`, { stroke: C.leaf, 'stroke-width': 1.6 }));
      house(f, 594, gy, 16, C.sand); f.rect(614, gy - 26, 12, 26, { fill: C.land2, stroke: C.ink2 }); f.path(`M612 ${gy - 26}L620 ${gy - 40}L628 ${gy - 26}Z`, { fill: C.clay, stroke: 'none' });
      f.line(120, gy + 18, 520, gy + 18, { stroke: C.clay, 'stroke-width': 1.6 }); f.line(120, gy + 12, 120, gy + 24, { stroke: C.clay, 'stroke-width': 1.6 }); f.line(520, gy + 12, 520, gy + 24, { stroke: C.clay, 'stroke-width': 1.6 });
      f.label(320, gy + 18, 'Rural-urban fringe', { at: [320, gy + 32], al: 'middle', dot: false, d: 'the zone at the edge of a city where urban and rural land uses meet and mix.' });
      f.text(50, gy + 40, 'City', { cls: 'b', al: 'middle' }); f.text(636, gy + 40, 'Countryside', { cls: 'b', al: 'end' });
      f.label(160, gy - 24, 'Housing estate', { at: [178, 160], al: 'middle', d: 'new homes built on greenfield land as the city sprawls outwards.' });
      f.label(255, gy - 34, 'Business park', { at: [262, 108], al: 'middle', d: 'offices and light industry on cheaper land with good road access.' });
      f.label(319, gy - 8, 'Ring road', { at: [322, 190], al: 'middle', d: 'roads built round the city edge; commuters add traffic, congestion and air pollution.' });
      f.label(398, gy - 46, 'Shopping centre', { at: [398, 146], al: 'middle', d: 'out-of-town shopping centres with big car parks, on land cheaper than in the city centre.' });
      f.label(486, gy - 26, 'Landfill site', { at: [486, 100], al: 'middle', d: 'the city’s waste is dumped at its edge.' });
      f.label(548, gy - 14, 'Farmland', { at: [552, 192], al: 'middle', d: 'farmland and habitats are lost as the city spreads; farms may suffer fly-tipping and vandalism.' });
      f.label(620, gy - 40, 'Village', { at: [634, 116], al: 'end', d: 'villages near the city can be swallowed up by sprawl and lose their character.' });
    }
  });

  G.def('t7-sprawl', {
    t: 'Urban sprawl and the green belt', k: 'sim', h: 380,
    c: 'Let the city grow for up to 30 years. Try high and low car use, a green belt and building on brownfield sites first. The map and numbers come from a simple model, not a real city.',
    draw(f) {
      const C = f.C, cx = 320, cy = 190, R0 = 50, GB = [80, 112], cs = 20, U = 10;
      const VIL = [[96, -0.5], [150, 2.8], [140, 4.4], [160, 1.15], [150, 5.75]].map(([r, a]) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      const OUT = VIL.filter(([x, y]) => Math.hypot(x - cx, y - cy) > GB[1] + 10);
      const cells = [];
      for (let y = 0; y < f.H; y += cs) for (let x = 0; x < f.W; x += cs) {
        const mx = x + cs / 2, my = y + cs / 2, d = Math.hypot(mx - cx, my - cy);
        cells.push({ d, mx, my, el: f.rect(x + 0.5, y + 0.5, cs - 1, cs - 1, { stroke: 'none', fill: C.veg }), alt: ((x + y) / cs) % 2 });
      }
      const belt = f.g();
      f.circle(cx, cy, GB[0], { stroke: C.moss, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, belt); f.circle(cx, cy, GB[1], { stroke: C.moss, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, belt);
      const vils = VIL.map(([x, y]) => { const g = f.g(); [[-6, -3], [4, -5], [-2, 5], [7, 4]].forEach(([dx, dy]) => f.rect(x + dx - 3, y + dy - 3, 6, 6, { fill: C.clay, stroke: '#fff', 'stroke-width': 0.8 }, g)); return g; });
      f.circle(cx, cy, 5, { fill: C.ink, stroke: '#fff', 'stroke-width': 1.4 });
      f.text(cx, cy - 10, 'City centre', { cls: 'sm b halo', al: 'middle' });
      const beltT = f.text(cx - GB[1] - 6, cy - 34, 'Green belt', { cls: 'sm b halo', al: 'end', fill: C.moss });
      const yrs = f.slider({ l: 'Years of growth', min: 0, max: 30, step: 1, v: 20, on: upd });
      const car = f.choice({ l: 'Car use', o: ['Low', 'High'], v: 1, on: upd });
      const plan = f.choice({ l: 'Planning', o: ['No controls', 'Green belt', 'Brownfield first'], v: 0, on: upd });
      function upd() {
        const y = yrs.get(), hiCar = car.get() === 1, p = plan.get(), growth = Math.pow(1.04, y) - 1, A0 = Math.PI * R0 * R0;
        let newA = growth * A0 / (hiCar ? 0.6 : 1); if (p === 2) newA *= 0.6;
        let R = Math.sqrt(R0 * R0 + newA / Math.PI), vr = 0;
        if (p === 1 && R > GB[0]) { const over = newA - Math.PI * (GB[0] * GB[0] - R0 * R0); R = GB[0]; vr = Math.sqrt(over / OUT.length / Math.PI + 64); }
        let lost = 0, dsum = 0, dn = 0;
        cells.forEach(c => {
          const inV = vr > 0 && OUT.some(([x, yy]) => Math.hypot(c.mx - x, c.my - yy) < vr);
          const built = c.d < R || inV, wasBuilt = c.d < R0, inBelt = p === 1 && c.d >= GB[0] && c.d < GB[1];
          if (built && !wasBuilt) { lost++; dsum += c.d; dn++; }
          f.set(c.el, { fill: built ? (c.d < R0 ? '#8f8a80' : C.built) : inBelt ? '#6f9550' : c.alt ? '#a9c27f' : '#b5cb8e' });
        });
        belt.setAttribute('opacity', p === 1 ? 1 : 0); beltT.setAttribute('opacity', p === 1 ? 1 : 0);
        const swallowed = VIL.filter(([x, yy]) => Math.hypot(x - cx, yy - cy) < R - 6).length;
        vils.forEach((g, i) => { const [x, yy] = VIL[i]; g.setAttribute('opacity', Math.hypot(x - cx, yy - cy) < R - 6 ? 0.35 : 1); });
        const area = Math.PI * R * R / (U * U) + (vr ? OUT.length * Math.PI * vr * vr / (U * U) : 0), km = dn ? dsum / dn / U : 0;
        const plans = [
          hiCar ? ' With high car use people commute further and want bigger homes and gardens, so the city spreads at a lower density.' : '',
          ` The <b>green belt</b> stops the city spreading, so new building <b>jumps beyond it</b> to the villages, and commutes get longer.`,
          ' Building on <b>brownfield sites</b> first reuses land inside the city, so far less countryside is lost.'
        ];
        f.out(y ? `After ${y} years: built-up area <b>${f.fx(area)} km²</b> (was ${f.fx(A0 / (U * U))} km²), so about <b>${f.fx(area - A0 / (U * U))} km² of countryside</b> built over.${lost ? '' : ''} New homes are about <b>${f.fx(km, 1)} km</b> from the centre.${swallowed ? ` <b>${swallowed} village${swallowed > 1 ? 's' : ''} swallowed</b> by the city.` : ''}${p ? plans[p] : plans[0]}` : 'Move the years slider to let the city grow.');
      }
      upd();
    }
  });

  G.def('t7-strategies', {
    t: 'Managing urban growth: four housing strategies', k: 'sim', h: 320,
    c: 'Choose a strategy and see where people end up living compared with the jobs in the city centre. Costs are compared as the notes describe them, not measured.',
    draw(f) {
      const C = f.C, gy = 236;
      f.rect(0, 0, f.W, gy, { fill: C.sky, stroke: 'none' }); f.rect(0, gy, f.W, f.H - gy, { fill: C.land2, stroke: 'none' });
      [[16, 96, 28], [48, 70, 30], [82, 112, 26]].forEach(([x, y, w]) => { f.rect(x, y, w, gy - y, { fill: C.slate, stroke: C.ink2 }); for (let r = y + 10; r < gy - 8; r += 15) f.line(x + 5, r, x + w - 5, r, { stroke: '#d5d8e8', 'stroke-width': 3 }); });
      f.text(60, gy + 22, 'Jobs', { cls: 'sm b', al: 'middle' });
      f.text(470, 26, 'Cost', { cls: 'sm b', al: 'end' });
      const costB = [0, 1, 2, 3].map(i => f.rect(480 + i * 34, 14, 28, 14, { fill: C.faint, stroke: C.line, rx: 3 }));
      const scene = f.g(), dist = f.g();
      const S = [
        ['Slum upgrading', 1, 230, 'Residents get <b>legal title</b> to their land, with water, sanitation, paved paths and electricity, and improve their own homes. It is cheap, keeps the community together near its work, and people invest once they feel secure. It may not reach the poorest renters, and rising values can push them out. It is <b>sustainable</b> because it involves the community and does not move people.'],
        ['Site and service', 2, 540, 'The government provides <b>plots with basic services</b> (water, drains, roads) and people build their own homes. It is cheaper than building finished housing, but plots are often <b>far from jobs</b> and the poorest may not afford one.'],
        ['Clear and rebuild', 3, 450, 'The slum is <b>demolished</b> and people are moved to new high-rise flats with services. The homes are modern and safe, but it is expensive, destroys the community and informal businesses, and the flats may be too expensive or too far from work, so people <b>return to slums</b>.'],
        ['New town', 4, 580, 'A <b>new town</b> is built away from the main city to take its overspill. It relieves pressure on the core city, but it is very costly, may become a commuter town that adds to traffic, and some stay half-empty.']
      ];
      const pick = f.choice({ l: 'Strategy', o: S.map(s => s[0]), v: 0, on: draw });
      const tag = (x, y, s, al) => f.text(x, y, s, { cls: 'sm b halo', al: al || 'middle' }, scene);
      function draw() {
        const i = pick.get(), s = S[i]; f.clear(scene); f.clear(dist);
        costB.forEach((b, k) => f.set(b, { fill: k < s[1] ? C.clay : C.faint }));
        if (i === 0) {
          [140, 172, 204, 236, 268].forEach((x, k) => house(f, x, gy, 24, [C.sand, C.land, '#e8c9a8', C.sand, C.land][k], scene));
          f.line(132, gy + 6, 300, gy + 6, { stroke: C.rock2, 'stroke-width': 5 }, scene);
          f.path(`M300 ${gy}V${gy - 70}M292 ${gy - 62}h16`, { stroke: C.ink2, 'stroke-width': 2 }, scene); f.path(`M300 ${gy - 64}Q220 ${gy - 50} 140 ${gy - 64}`, { stroke: C.ink2, 'stroke-width': 1 }, scene);
          f.path(`M322 ${gy}V${gy - 22}h10v6`, { stroke: C.cool, 'stroke-width': 3 }, scene); f.circle(332, gy - 10, 3, { fill: C.cool, stroke: 'none' }, scene);
          tag(214, gy - 80, 'Homes improved'); tag(330, gy - 40, 'Water', 'start');
        } else {
          [140, 164, 188, 212, 236, 260].forEach((x, k) => i === 2 ? f.rect(x, gy - 6, 18, 6, { fill: C.rock, stroke: C.rock2 }, scene) : shack(f, x, gy, 20, ['#a5876a', '#8d8d86', '#b4925f'][k % 3], scene));
          tag(210, gy - 40, i === 2 ? 'Demolished' : 'Slum stays');
        }
        if (i === 1) {
          for (let k = 0; k < 5; k++) { const x = 470 + k * 30; f.rect(x, gy - 2, 26, 4, { fill: C.sand, stroke: C.soil2, 'stroke-width': 0.8 }, scene); if (k % 2 === 0) shack(f, x + 3, gy - 2, 20, '#b4925f', scene); }
          f.line(466, gy + 8, 620, gy + 8, { stroke: C.cool, 'stroke-width': 2.4 }, scene);
          tag(544, gy - 40, 'Serviced plots');
        }
        if (i === 2) {
          [[420, 110], [456, 90]].forEach(([x, y]) => { f.rect(x, y, 30, gy - y, { fill: C.rock, stroke: C.ink2 }, scene); for (let r = y + 8; r < gy - 6; r += 12) for (let c = 0; c < 3; c++) f.rect(x + 4 + c * 9, r, 5, 6, { fill: '#cfe0e6', stroke: 'none' }, scene); });
          tag(452, 76, 'New flats');
        }
        if (i === 3) {
          f.rect(296, gy - 4, 236, 6, { fill: C.road, stroke: 'none' }, scene);
          [[320, C.warm], [380, C.cool], [440, C.clay], [496, C.warm]].forEach(([x, c]) => f.path(`M${x} ${gy - 4}v-7h9l4 -5h8l4 5h4v7Z`, { fill: c, stroke: 'none' }, scene));
          f.rect(560, gy - 64, 26, 64, { fill: C.rock, stroke: C.ink2 }, scene); [540, 566, 592].forEach((x, k) => house(f, x, gy, 22, [C.sand, C.land, '#e8c9a8'][k], scene));
          tag(580, gy - 80, 'New town'); tag(420, gy - 30, 'Commuter traffic');
        }
        const hx = s[2], near = hx < 300;
        f.arrow(84, gy + 46, hx - 6, gy + 46, { stroke: near ? C.good : C.bad, 'stroke-width': 1.8 }, dist);
        f.arrow(hx - 6, gy + 46, 84, gy + 46, { stroke: near ? C.good : C.bad, 'stroke-width': 1.8 }, dist);
        f.text((84 + hx) / 2, gy + 70, near ? 'Near jobs' : 'Far from jobs', { cls: 'sm b', al: 'middle', fill: near ? C.good : C.bad }, dist);
        f.out(s[3]);
      }
      draw();
    }
  });

  G.def('t7-sustainable-city', {
    t: 'Features of a sustainable city', k: 'dia', h: 370,
    c: 'Strategies that meet people’s needs now without harming the environment or future generations. Tap a label, or press Hide labels and name each feature.',
    draw(f) {
      const C = f.C, gy = 230;
      f.rect(0, 0, f.W, gy, { fill: C.sky, stroke: 'none' }); f.rect(0, gy, f.W, f.H - gy, { fill: C.land2, stroke: 'none' });
      [[22, 196], [44, 204], [66, 192], [34, 214], [58, 218]].forEach(([x, y]) => { f.line(x, gy, x, y + 8, { stroke: C.soil2, 'stroke-width': 2 }); f.circle(x, y, 11, { fill: C.leaf, stroke: 'none' }); });
      [86, 114, 142].forEach((x, k) => house(f, x, gy, 24, [C.sand, C.land, '#e8c9a8'][k]));
      f.path(`M172 ${gy}V${gy - 20}h8v6`, { stroke: C.cool, 'stroke-width': 3 }); f.circle(180, gy - 8, 3, { fill: C.cool, stroke: 'none' });
      f.rect(196, gy - 90, 50, 90, { fill: C.sand, stroke: C.ink2 }); for (let r = gy - 80; r < gy - 8; r += 14) for (let c = 0; c < 3; c++) f.rect(202 + c * 15, r, 8, 8, { fill: '#cfe0e6', stroke: 'none' });
      f.path(`M252 ${gy}V${gy - 40}h10V${gy}`, { fill: C.clay, stroke: C.ink2 }); f.path(`M250 ${gy - 40}h14`, { stroke: C.ink2, 'stroke-width': 2 });
      [[276, 100, 30], [310, 70, 34], [348, 120, 28]].forEach(([x, y, w]) => { f.rect(x, y, w, gy - y, { fill: C.slate, stroke: C.ink2 }); for (let r = y + 10; r < gy - 8; r += 15) f.line(x + 5, r, x + w - 5, r, { stroke: '#d5d8e8', 'stroke-width': 3 }); });
      f.rect(392, gy - 42, 64, 42, { fill: '#d9e4c4', stroke: C.ink2 });
      f.path(`M412 ${gy - 14}l12 -18 12 18z`, { stroke: C.good, 'stroke-width': 2.4 });
      [[478, 22], [520, 26]].forEach(([x, r]) => { f.path(`M${x - r} ${gy}V${gy - 14}A${r} 6 0 0 1 ${x + r} ${gy - 14}V${gy}Z`, { fill: '#cfd8da', stroke: C.ink2 }); f.path(`M${x - r + 4} ${gy - 13}A${r - 4} 4 0 0 1 ${x + r - 4} ${gy - 13}`, { stroke: C.water2, 'stroke-width': 2 }); });
      f.path(`M560 ${gy}Q600 ${gy + 8} 640 ${gy}V${gy + 14}H560Z`, { fill: C.water, stroke: 'none' });
      f.rect(0, gy, f.W, 22, { fill: C.road, stroke: 'none' });
      f.rect(250, gy + 2, 170, 18, { fill: C.warm, 'fill-opacity': 0.45, stroke: 'none' });
      f.rect(290, gy - 2, 80, 22, { fill: C.bad, stroke: C.ink2, rx: 4 }); [298, 316, 334, 352].forEach(x => f.rect(x, gy + 2, 12, 8, { fill: '#cfe0e6', stroke: 'none' }));
      f.rect(0, gy + 22, f.W, 8, { fill: C.good, 'fill-opacity': 0.55, stroke: 'none' });
      f.circle(474, gy + 26, 4, { stroke: C.ink, 'stroke-width': 1.4 }); f.circle(490, gy + 26, 4, { stroke: C.ink, 'stroke-width': 1.4 }); f.path(`M474 ${gy + 26}l6 -8h8l2 8M482 ${gy + 18}l-2 -6`, { stroke: C.ink, 'stroke-width': 1.4 });
      f.rect(0, gy + 50, f.W, 34, { fill: '#b9ad92', stroke: 'none' });
      f.rect(110, gy + 56, 110, 22, { fill: C.cool, stroke: C.ink2, rx: 6 }); [118, 140, 162, 184, 204].forEach(x => f.rect(x, gy + 60, 12, 8, { fill: '#cfe0e6', stroke: 'none' }));
      f.label(44, 200, 'Green belt', { at: [12, 120], al: 'start', d: 'a protected ring of countryside where building is restricted, which stops sprawl and protects farmland and habitats.' });
      f.label(130, gy - 24, 'Upgraded homes', { at: [124, 166], al: 'middle', d: 'slum upgrading: land rights, clean water, sanitation and electricity, so people improve their own homes without being moved.' });
      f.label(221, gy - 90, 'Brownfield flats', { at: [226, 98], al: 'middle', d: 'new homes on land built on before (an old factory site), which saves countryside.' });
      f.label(424, gy - 42, 'Recycling', { at: [424, 156], al: 'middle', d: 'regular rubbish collection and recycling, including support for informal waste pickers, protects health and the environment.' });
      f.label(500, gy - 20, 'Sewage works', { at: [520, 116], al: 'middle', d: 'sewage treatment and drains stop untreated waste polluting rivers and spreading disease.' });
      f.label(165, gy + 67, 'Metro', { at: [165, 316], al: 'middle', d: 'an underground railway: carries many people fast, cutting congestion and air pollution, but costly to build.' });
      f.label(330, gy + 10, 'BRT lane', { at: [330, 316], al: 'middle', d: 'bus rapid transit: buses with their own lanes and stations, fast public transport at lower cost than a metro.' });
      f.label(482, gy + 30, 'Cycle lane', { at: [500, 316], al: 'middle', d: 'safe lanes for bikes cut traffic, pollution and carbon emissions.' });
    }
  });
})(window.GeoFig);
