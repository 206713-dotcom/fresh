/* Fresh Geography figures, topic 8: Development. Format: js/fig.js. */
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
  const csay = (f, t, s) => mid(f.say(t, s));

  G.def('t8-hdi-calculator', {
    t: 'HDI calculator', k: 'sim', h: 300,
    c: 'Build a country with the sliders and watch its Human Development Index. This is the UN Development Programme’s own method: three indices from 0 to 1, then their geometric mean. The ticks mark the UN’s groups: low, medium, high and very high.',
    draw(f) {
      const C = f.C, x0 = 200, x1 = 610, X = v => x0 + (x1 - x0) * v;
      const ROWS = [['Health index', C.warm], ['Education index', C.cool], ['Income index', C.sun]], RY = [46, 106, 166], HY = 246;
      [0, .25, .5, .75, 1].forEach(v => f.line(X(v), 30, X(v), 186, { stroke: C.faint, 'stroke-width': 1 }));
      [0, .5, 1].forEach(v => f.text(X(v), 204, String(v), { cls: 'sm mute', al: 'middle' }));
      const bars = [], vals = [];
      ROWS.forEach(([n, col], i) => {
        f.text(20, RY[i] - 9, n, { cls: 'sm' });
        vals.push(f.text(20, RY[i] + 22, '', { cls: 'b' }));
        f.rect(x0, RY[i] - 11, x1 - x0, 22, { fill: C.faint, stroke: 'none', rx: 4 });
        bars.push(f.rect(x0, RY[i] - 11, 0, 22, { fill: col, stroke: 'none', rx: 4 }));
      });
      const BANDS = [[0, .55, '#f1dcd6'], [.55, .7, '#f5e7cb'], [.7, .8, '#e3ecd2'], [.8, 1, '#cfe4d6']];
      BANDS.forEach(b => f.rect(X(b[0]), HY - 15, X(b[1]) - X(b[0]), 30, { fill: b[2], stroke: 'none' }));
      f.rect(x0, HY - 15, x1 - x0, 30, { stroke: C.line, 'stroke-width': 1 });
      [.55, .7, .8].forEach(v => f.line(X(v), HY - 19, X(v), HY + 19, { stroke: C.ink3, 'stroke-width': 1 }));
      [[0, '0'], [.55, '0.55'], [.7, '0.7'], [.8, '0.8'], [1, '1']].forEach(([v, s]) => f.text(X(v), HY + 36, s, { cls: 'sm mute', al: 'middle' }));
      f.text(20, HY - 13, 'HDI', { cls: 'lg b' });
      const hv = f.text(20, HY + 28, '', { cls: 'lg b', fill: C.teal });
      const hbar = f.rect(x0, HY - 6, 0, 12, { fill: C.teal, stroke: 'none', rx: 3 });
      const gni = v => { const g = 500 * Math.pow(160, v / 100); return g < 2000 ? Math.round(g / 10) * 10 : Math.round(g / 100) * 100; };
      const le = f.slider({ l: 'Life expectancy at birth', min: 40, max: 85, step: 0.5, v: 72, u: 'years', on: upd });
      const eys = f.slider({ l: 'Expected years of schooling', min: 4, max: 20, step: 0.5, v: 13, u: 'years', on: upd });
      const mys = f.slider({ l: 'Mean years of schooling', min: 1, max: 15, step: 0.5, v: 8, u: 'years', on: upd });
      const inc = f.slider({ l: 'GNI per capita (PPP)', min: 0, max: 100, step: 1, v: 67, fmt: v => 'US$ ' + f.fx(gni(v)), on: upd });
      function upd() {
        const L = le.get(), E = eys.get(), M = mys.get(), g = gni(inc.get());
        const hi = f.clamp((L - 20) / 65, 0, 1), ei = (Math.min(E, 18) / 18 + Math.min(M, 15) / 15) / 2;
        const ii = f.clamp((Math.log(g) - Math.log(100)) / (Math.log(75000) - Math.log(100)), 0, 1), hdi = Math.cbrt(hi * ei * ii);
        [hi, ei, ii].forEach((v, i) => { f.set(bars[i], { width: (X(v) - x0).toFixed(1) }); f.say(vals[i], f.fx(v, 3)); });
        f.set(hbar, { width: (X(hdi) - x0).toFixed(1) }); f.say(hv, f.fx(hdi, 3));
        const cat = hdi >= 0.8 ? 'very high' : hdi >= 0.7 ? 'high' : hdi >= 0.55 ? 'medium' : 'low';
        const lo = Math.min(hi, ei, ii), avg = (hi + ei + ii) / 3;
        const caps = (E > 18 ? ' Expected schooling counts only up to 18 years.' : '') + (g > 75000 ? ' Income counts only up to US$ 75,000.' : '');
        f.out(`Health (${f.fx(L, 1)} − 20) ÷ 65 = ${f.fx(hi, 3)}. Education: average of ${f.fx(Math.min(E, 18), 1)} ÷ 18 and ${f.fx(M, 1)} ÷ 15 = ${f.fx(ei, 3)}. Income uses the log of GNI: ${f.fx(ii, 3)}. ` +
          `HDI = cube root of (${f.fx(hi, 3)} × ${f.fx(ei, 3)} × ${f.fx(ii, 3)}) = <b>${f.fx(hdi, 3)}</b>: <b>${cat}</b> human development.` +
          (Math.max(hi, ei, ii) - lo > 0.2 ? ` It is a <b>geometric mean</b>, so the weakest index pulls it down: a simple average would give ${f.fx(avg, 3)}.` : ' Raise the lowest index to raise the HDI most.') + caps);
      }
      upd();
    }
  });

  G.def('t8-indicators-scatter', {
    t: 'How development indicators relate', k: 'sim', h: 350,
    c: 'Each dot is an invented model country, not a real one. Pick a social indicator and see how it changes as GNI per capita rises. The dashed line shows the trend; the orange dot is a model oil-rich country.',
    draw(f) {
      const C = f.C, x0 = 80, x1 = 580, y0 = 290, y1 = 52, LG = v => (Math.log(v) - Math.log(500)) / Math.log(200), X = t => x0 + (x1 - x0) * t;
      const IND = [
        { n: 'Life expectancy (years)', s: 'life expectancy', lo: 40, hi: 90, st: 10, fn: t => 52 + 30 * t, sd: 3 },
        { n: 'Infant mortality (deaths per 1,000 live births)', s: 'infant mortality', lo: 0, hi: 100, st: 20, fn: t => 90 * Math.exp(-3.2 * t), sd: 0.25, mul: true, neg: true },
        { n: 'Literacy rate (%)', s: 'the literacy rate', lo: 30, hi: 100, st: 10, fn: t => Math.min(99, 100 - 65 * Math.exp(-3.5 * t)), sd: 4 },
        { n: 'Calorie intake (kcal per person per day)', s: 'calorie intake', lo: 1800, hi: 3800, st: 500, fn: t => 2000 + 1500 * t, sd: 120 }
      ];
      const R = f.rand(31), nrm = () => (R() + R() + R() - 1.5) * 1.15, N = 20;
      const pts = []; for (let i = 0; i < N; i++) pts.push({ t: f.clamp((i + 0.15 + R() * 0.7) / N, 0.02, 0.98), e: IND.map(nrm) });
      const OUT_T = 0.8, OUT_AS = 0.45;
      const val = (I, t, e) => f.clamp(I.mul ? I.fn(t) * Math.exp(e * I.sd) : I.fn(t) + e * I.sd, I.lo, I.hi);
      f.line(x0, y1 - 8, x0, y0, {}); f.line(x0, y0, x1, y0, {});
      [1000, 10000, 100000].forEach(v => { const x = X(LG(v)); f.line(x, y0, x, y0 + 5, {}); f.text(x, y0 + 20, f.fx(v), { cls: 'sm mute', al: 'middle' }); });
      f.text((x0 + x1) / 2, y0 + 46, 'GNI per capita (US$, PPP, log scale)', { cls: 'sm b', al: 'middle' });
      const yt = f.text(20, 22, '', { cls: 'sm b' }), ax = f.g(), trend = f.path('', { stroke: C.ink3, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' });
      const dots = pts.map(() => f.circle(0, 0, 5, { fill: C.teal, stroke: C.paper, 'stroke-width': 1.2 }));
      const od = f.circle(0, 0, 6.5, { fill: C.hot, stroke: C.ink, 'stroke-width': 1.2 });
      let cur = 0;
      const Y = v => { const I = IND[cur]; return y0 - (y0 - y1) * (v - I.lo) / (I.hi - I.lo); };
      const ox = X(OUT_T), oy0 = (() => { cur = 0; return Y(val(IND[0], OUT_AS, -0.4)); })();
      const oil = up => f.label(ox, oy0, 'Oil-rich\nmodel country', { at: [ox, oy0 + (up ? -58 : 34)], al: 'middle', d: 'high GNI per capita from oil exports, but its services do not reach everyone, so its social indicators are worse than the trend. GNI is an average and hides inequality.' }), low = oil(false), high = oil(true);
      f.choice({ l: 'Indicator', o: ['Life expectancy', 'Infant mortality', 'Literacy', 'Calories'], v: 0, on: i => { cur = i; upd(); } });
      function upd() {
        const I = IND[cur];
        f.say(yt, I.n); f.clear(ax);
        for (let v = I.lo; v <= I.hi + 1e-9; v += I.st) { f.line(x0, Y(v), x1, Y(v), { stroke: C.faint, 'stroke-width': 1 }, ax); f.text(x0 - 8, Y(v) + 4, f.fx(v), { cls: 'sm mute', al: 'end' }, ax); }
        let d = ''; for (let t = 0; t <= 1.001; t += 0.04) d += (d ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(I.fn(t)).toFixed(1);
        trend.setAttribute('d', d);
        pts.forEach((p, i) => f.set(dots[i], { cx: X(p.t).toFixed(1), cy: Y(val(I, p.t, p.e[cur])).toFixed(1) }));
        const ov = val(I, OUT_AS, I.neg ? 0.4 : I.mul ? 0.4 : -0.4), oy = Y(ov);
        f.set(od, { cx: ox, cy: oy.toFixed(1) });
        [low, high].forEach(g => g.setAttribute('transform', `translate(0 ${(oy - oy0).toFixed(1)})`)); low.style.display = I.neg ? 'none' : ''; high.style.display = I.neg ? '' : 'none';
        const more = cur === 1 ? ' It falls steeply at first: it is a good sign of healthcare, sanitation and mothers’ education.' : cur === 3 ? ' Very high calorie intake in HICs can mean overeating, not better development.' : '';
        f.out((I.neg ? `<b>Negative correlation</b>: as GNI per capita rises, ${I.s} falls.` : `<b>Positive correlation</b>: as GNI per capita rises, ${I.s} rises too.`) + more +
          ` The orange model country is rich from oil, but its ${I.s} is ${I.neg ? 'higher' : 'lower'} than the trend: high GNI does not always mean good services for everyone.`);
      }
      upd();
    }
  });

  G.def('t8-living-quadrants', {
    t: 'Standard of living and quality of life', k: 'dia', h: 330,
    c: 'Standard of living is about money and possessions; quality of life is about wellbeing. They do not always go together. Tap each label, or press Hide labels and name the four corners.',
    draw(f) {
      const C = f.C, L = 60, M = 340, R = 620, T = 24, Mid = 160, B = 296;
      f.rect(L, T, M - L, Mid - T, { fill: '#eef3e4', stroke: 'none' }); f.rect(M, T, R - M, Mid - T, { fill: '#e3eedc', stroke: 'none' });
      f.rect(L, Mid, M - L, B - Mid, { fill: '#f4e6df', stroke: 'none' }); f.rect(M, Mid, R - M, B - Mid, { fill: '#f1ede2', stroke: 'none' });
      f.line(M, T, M, B, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '4 4' }); f.line(L, Mid, R, Mid, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '4 4' });
      f.arrow(L - 8, B, R + 8, B, { 'stroke-width': 1.6 }); f.arrow(L - 8, B, L - 8, T - 10, { 'stroke-width': 1.6 });
      f.text((L + R) / 2, B + 26, 'Standard of living', { cls: 'sm b', al: 'middle' });
      f.text(30, (T + B) / 2, 'Quality of life', { cls: 'sm b', al: 'middle', transform: `rotate(-90 30 ${(T + B) / 2})` });
      const house = (x, gy, big) => {
        const w = big ? 58 : 34, h = big ? 34 : 22;
        f.rect(x - w / 2, gy - h, w, h, { fill: big ? '#f6efe0' : C.land2, stroke: C.ink2, 'stroke-width': 1.2 });
        f.poly([[x - w / 2 - 5, gy - h], [x, gy - h - (big ? 24 : 18)], [x + w / 2 + 5, gy - h]], { fill: big ? C.warm : C.soil, stroke: C.ink2, 'stroke-width': 1.2 });
        f.rect(x - 5, gy - (big ? 16 : 12), 10, big ? 16 : 12, { fill: C.ink3, stroke: 'none' });
        if (big) { f.rect(x - 22, gy - 26, 10, 9, { fill: C.water, stroke: C.ink2, 'stroke-width': 1 }); f.rect(x + 12, gy - 26, 10, 9, { fill: C.water, stroke: C.ink2, 'stroke-width': 1 }); }
      };
      const tree = (x, gy) => { f.line(x, gy, x, gy - 20, { stroke: C.soil2, 'stroke-width': 3 }); f.circle(x, gy - 30, 15, { fill: C.veg, stroke: C.veg2, 'stroke-width': 1.2 }); };
      const smog = (x, gy) => {
        f.rect(x - 5, gy - 42, 10, 42, { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 });
        [[0, -54, 10], [12, -62, 12], [26, -58, 10]].forEach(([dx, dy, r]) => f.circle(x + dx, gy + dy, r, { fill: C.grey, stroke: 'none', opacity: 0.8 }));
      };
      const sun = (x, y) => { f.circle(x, y, 9, { fill: C.sun, stroke: 'none' }); for (let a = 0; a < 8; a++) { const c = Math.cos(a * Math.PI / 4), s = Math.sin(a * Math.PI / 4); f.line(x + c * 13, y + s * 13, x + c * 18, y + s * 18, { stroke: C.sun, 'stroke-width': 1.6 }); } };
      house(185, 112, false); tree(235, 112); sun(150, 54);
      house(455, 112, true); tree(525, 112);
      house(185, 246, false); smog(240, 246);
      house(455, 246, true); smog(530, 246);
      f.label(200, 128, 'Modest, happy', { dot: false, d: 'low standard of living but high quality of life: little money and few possessions, but a clean, safe place, good health and strong family and community life.' });
      f.label(480, 128, 'Rich and healthy', { dot: false, d: 'high standard of living and high quality of life: a good income and housing, and also healthy, safe and free.' });
      f.label(200, 264, 'Poor, unwell', { dot: false, d: 'low standard of living and low quality of life: low income and poor housing, little clean water or healthcare, and a polluted, unsafe place.' });
      f.label(480, 264, 'Rich, stressed', { dot: false, d: 'high standard of living but low quality of life: a good income and a big house, but long hours, stress, pollution or crime.' });
    }
  });

  G.def('t8-development-factors', {
    t: 'Why countries develop unevenly', k: 'dia', h: 340,
    c: 'Four groups of factors cause the development gap, and they reinforce each other. Tap each label, or press Hide labels and name them.',
    draw(f) {
      const C = f.C, B = [[12, 12, 'Environmental', C.veg], [400, 12, 'Economic', C.sun], [12, 178, 'Social', C.cool], [400, 178, 'Historical, political', C.warm]];
      const icon = [
        (x, y) => { f.path(`M${x - 18} ${y + 10}L${x - 4} ${y - 10}L${x + 4} ${y}L${x + 10} ${y - 6}L${x + 22} ${y + 10}Z`, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.2 }); },
        (x, y) => { f.rect(x - 16, y - 8, 22, 18, { fill: C.land2, stroke: C.soil2, 'stroke-width': 1.2 }); f.circle(x + 14, y + 2, 8, { fill: C.sun, stroke: C.clay, 'stroke-width': 1.2 }); },
        (x, y) => { f.path(`M${x - 18} ${y - 6}L${x} ${y - 12}L${x + 18} ${y - 6}L${x + 18} ${y + 10}L${x} ${y + 4}L${x - 18} ${y + 10}Z`, { fill: '#fff', stroke: C.cool, 'stroke-width': 1.2 }); f.line(x, y - 12, x, y + 4, { stroke: C.cool, 'stroke-width': 1.2 }); },
        (x, y) => { f.line(x - 10, y + 12, x - 10, y - 14, { stroke: C.ink2, 'stroke-width': 1.6 }); f.path(`M${x - 10} ${y - 14}L${x + 16} ${y - 10}L${x - 10} ${y - 2}Z`, { fill: C.warm, stroke: 'none' }); }
      ];
      B.forEach(([x, y, n, col], i) => {
        f.rect(x, y, 228, 150, { fill: '#fff', stroke: col, 'stroke-width': 1.6, rx: 12 });
        f.rect(x, y, 6, 150, { fill: col, stroke: 'none' });
        f.text(x + 18, y + 28, n, { cls: 'sm b' });
        icon[i](x + 200, y + (i === 3 ? 66 : 26));
      });
      f.circle(320, 170, 74, { fill: C.sky, stroke: C.teal, 'stroke-width': 1.6 });
      ctext(f, 320, 170, 'Development\ngap', { cls: 'sm b', fill: C.teal });
      [[240, 140, 258, 150], [400, 140, 382, 150], [240, 200, 258, 190], [400, 200, 382, 190]].forEach(([a, b, c, d]) => f.arrow(a, b, c, d, { stroke: C.ink3, 'stroke-width': 1.2 }));
      const L = (bx, by, row, text, d) => { const y = by + (row ? 112 : 72); f.label(bx + 22, y - 5, text, { at: [bx + 34, y - 5], al: 'start', d }); };
      L(12, 12, 0, 'Landlocked', 'no coastline, so goods must cross other countries, which raises the cost of trade.');
      L(12, 12, 1, 'Natural hazards', 'droughts, floods, tropical storms and earthquakes destroy crops, homes and infrastructure and set development back.');
      L(400, 12, 0, 'Primary exports', 'many LICs export raw materials and crops whose prices are low and unstable, and import expensive manufactured goods.');
      L(400, 12, 1, 'Debt', 'debt repayments take money away from health and education.');
      L(12, 178, 0, 'Low literacy', 'little schooling and low literacy keep skills, productivity and income low.');
      L(12, 178, 1, 'Poor healthcare', 'disease, and little clean water or sanitation, mean fewer people are well enough to work.');
      L(400, 178, 0, 'Colonialism', 'colonial powers took resources, set up economies based on exporting raw materials, and drew borders that later caused conflict.');
      L(400, 178, 1, 'Conflict', 'war, civil unrest and corruption destroy infrastructure, drive away investment and waste money and aid.');
    }
  });

  G.def('t8-cycle-of-poverty', {
    t: 'The cycle of poverty, and how to break it', k: 'sim', h: 380,
    c: 'Each problem causes the next, so poverty keeps itself going. Choose a way to step in and watch the cycle turn the other way.',
    draw(f) {
      const C = f.C, cx = 320, cy = 190, rx = 200, ry = 140, P = a => [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
      const NEG = ['Low income', 'Little money for\nschools, health', 'Poor health,\nfew skills', 'Low\nproductivity'];
      const POS = ['Rising income', 'More spent on\nschools, health', 'Healthier,\nmore skilled', 'Higher\nproductivity'];
      const ANG = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
      const ring = f.path('', { stroke: C.line, 'stroke-width': 10, opacity: 0.6 });
      let d = ''; for (let a = 0; a <= 360; a += 6) { const p = P(a * Math.PI / 180); d += (d ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); } ring.setAttribute('d', d + 'Z');
      const arcs = [];
      for (let i = 0; i < 4; i++) {
        const a0 = ANG[i] + (i % 2 ? 0.28 : 0.55), a1 = ANG[i] + Math.PI / 2 - (i % 2 ? 0.55 : 0.28); let s = '';
        for (let k = 0; k <= 12; k++) { const p = P(a0 + (a1 - a0) * k / 12); s += (s ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
        arcs.push(f.arrowPath(s, { stroke: C.ink2, 'stroke-width': 1.8 }));
      }
      const tok = f.g(), toks = [];
      for (let i = 0; i < 10; i++) toks.push({ a: i * Math.PI * 2 / 10, el: f.circle(0, 0, 4, { fill: C.ink3, stroke: 'none' }, tok) });
      const boxes = ANG.map((a, i) => {
        const p = P(a), g = f.g();
        const r = f.rect(p[0] - 95, p[1] - 27, 190, 54, { fill: '#f6e3dc', stroke: C.bad, 'stroke-width': 1.4, rx: 10 }, g);
        const t = ctext(f, p[0], p[1], NEG[i], { cls: 'sm b' }, g);
        return { r, t, on: false };
      });
      const ctr = ctext(f, cx, cy - 8, 'Cycle of\npoverty', { cls: 'b', fill: C.bad });
      const sub = ctext(f, cx, cy + 34, '', { cls: 'sm mute' });
      const STEP = [
        null,
        ['Free schooling', 1, '<b>Free primary education</b> breaks the link: children gain skills even when families are poor, so <b>productivity</b> and income rise, which leaves more to spend on health and school.'],
        ['Clinics, clean water', 2, '<b>Basic healthcare</b> and <b>clean water</b> mean fewer people are ill, so more can work and learn; output and income rise.'],
        ['Microfinance', 0, '<b>Microfinance</b> lends a little money to start a business, so income rises first, and families can then pay for school and health care.']
      ];
      let mode = 0, wave = -1, lp = null;
      const paint = i => { const b = boxes[i], on = mode > 0 && b.on; f.set(b.r, { fill: on ? '#dcefe2' : '#f6e3dc', stroke: on ? C.good : C.bad }); csay(f, b.t, on ? POS[i] : NEG[i]); };
      f.choice({
        l: 'Step in with', o: ['Nothing', 'Free schooling', 'Clinics, clean water', 'Microfinance'], v: 0, on: i => {
          mode = i; boxes.forEach(b => { b.on = false; });
          if (i) { wave = 0; boxes[STEP[i][1]].on = true; if (!lp || !lp.on) { boxes.forEach(b => { b.on = true; }); wave = -1; } }
          boxes.forEach((b, k) => paint(k)); say();
        }
      });
      function say() {
        const s = STEP[mode];
        csay(f, ctr, s ? 'Breaking\nthe cycle' : 'Cycle of\npoverty'); f.set(ctr, { fill: s ? C.good : C.bad });
        csay(f, sub, s ? s[0] : '');
        f.out(s ? s[2] : 'Each problem causes the next: <b>low income</b> leaves little money for <b>education and health</b>, so people stay unhealthy and unskilled, <b>productivity</b> stays low and so does income. This is the <b>cycle of poverty</b>.');
      }
      say();
      lp = f.loop((t, dt) => {
        toks.forEach(k => { k.a += dt * 0.8; const p = P(k.a); f.set(k.el, { cx: p[0].toFixed(1), cy: p[1].toFixed(1), fill: mode && boxes.every(b => b.on) ? C.good : C.ink3 }); });
        if (mode && wave >= 0) {
          wave += dt * 0.8;
          const start = STEP[mode][1];
          for (let s = 1; s <= 3; s++) if (wave > s * Math.PI / 2) { const k = (start + s) % 4; if (!boxes[k].on) { boxes[k].on = true; paint(k); } }
          if (wave > 3 * Math.PI / 2 + 0.1) wave = -1;
        }
      });
    }
  });

  G.def('t8-primary-exports', {
    t: 'Exporting primary products', k: 'sim', h: 300,
    c: 'A model country sells coffee to buy a tractor. Watch the price change year by year, then try processing the coffee before export. The prices come from a simple model, not real data.',
    draw(f) {
      const C = f.C, cx0 = 80, cx1 = 300, cy0 = 230, cy1 = 60, TRACTOR = 40000, R = f.rand(5);
      let mult = 1;
      f.text(18, 36, 'Price per tonne (US$)', { cls: 'sm b' });
      const tick = f.g();
      f.line(cx0, cy1 - 6, cx0, cy0, {}); f.line(cx0, cy0, cx1, cy0, {});
      f.text((cx0 + cx1) / 2, cy0 + 22, 'The last 12 years', { cls: 'sm mute', al: 'middle' });
      const Y = p => cy0 - (cy0 - cy1) * p / 5000;
      const line = f.path('', { stroke: C.clay, 'stroke-width': 2.4 }), dot = f.circle(0, 0, 5, { fill: C.clay, stroke: C.paper, 'stroke-width': 1.2 });
      const prices = []; let p = 2600; for (let i = 0; i < 13; i++) { p = f.clamp(p + (2600 - p) * 0.2 + (R() - 0.5) * 1700, 1200, 4300); prices.push(p); }
      f.text(350, 36, 'Tonnes to buy a tractor', { cls: 'sm b' });
      const sacks = [];
      for (let i = 0; i < 40; i++) {
        const x = 352 + (i % 10) * 26, y = 54 + Math.floor(i / 10) * 30;
        sacks.push(f.path(`M${x + 4} ${y + 7}Q${x} ${y + 26} ${x + 10} ${y + 26}Q${x + 20} ${y + 26} ${x + 16} ${y + 7}L${x + 13} ${y + 4}L${x + 7} ${y + 4}Z`, { fill: C.soil, stroke: C.soil2, 'stroke-width': 1 }));
      }
      const tr = f.g();
      f.rect(354, 238, 34, 22, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1.2 }, tr); f.rect(372, 222, 16, 18, { fill: 'none', stroke: C.ink2, 'stroke-width': 1.4 }, tr);
      f.rect(388, 244, 20, 14, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1.2 }, tr);
      f.circle(364, 266, 14, { fill: C.ink2, stroke: 'none' }, tr); f.circle(364, 266, 5, { fill: C.grey, stroke: 'none' }, tr);
      f.circle(402, 270, 9, { fill: C.ink2, stroke: 'none' }, tr); f.circle(402, 270, 3, { fill: C.grey, stroke: 'none' }, tr);
      const num = f.text(430, 254, '', { cls: 'lg b' }), what = f.text(430, 285, '', { cls: 'sm mute' });
      f.choice({ l: 'Export', o: ['Raw coffee beans', 'Roasted, packed coffee'], v: 0, on: i => { mult = i ? 3 : 1; draw(); } });
      function draw() {
        f.clear(tick);
        [1000, 2000, 3000, 4000].forEach(v => { f.line(cx0, Y(v), cx1, Y(v), { stroke: C.faint, 'stroke-width': 1 }, tick); f.text(cx0 - 6, Y(v) + 4, f.fx(v * mult), { cls: 'sm mute', al: 'end' }, tick); });
        const dx = (cx1 - cx0) / 12;
        line.setAttribute('d', prices.map((v, i) => (i ? 'L' : 'M') + (cx0 + i * dx).toFixed(1) + ' ' + Y(v).toFixed(1)).join(''));
        f.set(dot, { cx: cx1, cy: Y(prices[12]).toFixed(1) });
        const price = prices[12] * mult, n = Math.ceil(TRACTOR / price);
        sacks.forEach((s, i) => f.set(s, { opacity: i < n ? 1 : 0.12 }));
        f.say(num, n + ' tonnes'); f.say(what, mult > 1 ? 'roasted and packed' : 'of raw beans');
        f.out(`This year a tonne ${mult > 1 ? 'of roasted, packed coffee' : 'of raw coffee'} sells for <b>US$ ${f.fx(Math.round(price / 10) * 10)}</b>, so the country must export <b>${n} tonnes</b> to import one tractor. ` +
          (mult > 1 ? 'Processing at home <b>adds value</b>: fewer tonnes buy the same tractor, and roasting and packing create jobs at home.' : 'Prices of <b>primary products</b> are low and go up and down, so income is small and hard to plan.'));
      }
      draw();
      let acc = 0;
      f.loop((t, dt) => {
        acc += dt; if (acc < 1.6) return; acc = 0;
        prices.shift(); const q = prices[prices.length - 1];
        prices.push(f.clamp(q + (2600 - q) * 0.2 + (R() - 0.5) * 1700, 1200, 4300)); draw();
      });
    }
  });

  G.def('t8-sustainable-check', {
    t: 'Is this project sustainable?', k: 'sim', h: 330,
    c: 'Sustainable development has social, economic and environmental parts. Choose a project and see which circles it meets: green for yes, amber for partly, red for no, grey where it depends.',
    draw(f) {
      const C = f.C, CIR = [[320, 116, 'Social', 320, 52], [262, 214, 'Economic', 206, 268], [378, 214, 'Environmental', 440, 268]];
      const FILL = { y: [C.good, 0.26], p: [C.sun, 0.3], n: [C.bad, 0.24], d: [C.grey, 0.2] };
      const circ = CIR.map(c => f.circle(c[0], c[1], 98, { fill: C.good, 'fill-opacity': 0.2, stroke: C.ink2, 'stroke-width': 1.4 }));
      CIR.forEach(c => f.text(c[3], c[4], c[2], { cls: 'b halo', al: 'middle' }));
      const marks = CIR.map(c => f.g({ transform: `translate(${c[3]} ${c[4] + 24})` }));
      const mark = (g, k) => {
        f.clear(g); const col = FILL[k][0];
        f.circle(0, 0, 11, { fill: '#fff', stroke: col, 'stroke-width': 1.6 }, g);
        if (k === 'y') f.path('M-5 0L-1.5 4L5.5 -4', { stroke: col, 'stroke-width': 2.2 }, g);
        else if (k === 'n') f.path('M-4.5 -4.5L4.5 4.5M4.5 -4.5L-4.5 4.5', { stroke: col, 'stroke-width': 2.2 }, g);
        else if (k === 'p') f.path('M-5.5 0L5.5 0', { stroke: col, 'stroke-width': 2.4 }, g);
        else { f.circle(-4, 0, 1.4, { fill: col, stroke: 'none' }, g); f.circle(0, 0, 1.4, { fill: col, stroke: 'none' }, g); f.circle(4, 0, 1.4, { fill: col, stroke: 'none' }, g); }
      };
      const P = [
        ['p', 'y', 'n', 'A <b>top-down</b> project. It brings electricity and water for farms and industry, but large projects <b>may not help the poorest</b> and <b>may harm the environment</b>. Only partly sustainable.'],
        ['y', 'y', 'y', '<b>Appropriate technology</b>, run <b>bottom-up</b>: cheap, uses local materials and can be repaired locally, so it keeps working after outside help ends. Clean water improves health, and it does little harm to the environment.'],
        ['y', 'y', 'd', '<b>Fairtrade</b> guarantees farmers a minimum price (economic) and pays a premium for community projects such as schools (social). Its effect on the environment depends on how the crop is farmed.'],
        ['y', 'y', 'd', '<b>Microfinance</b>: small loans, often to women, to start a business. Income rises and women gain independence; the environmental effect depends on the business.'],
        ['p', 'n', 'd', 'Food aid saves lives in a crisis, but sent year after year it can <b>undercut local farmers</b> and make the country <b>dependent on aid</b>. Not sustainable on its own.']
      ];
      f.choice({ l: 'Project', o: ['Large dam', 'Village hand pump', 'Fairtrade co-op', 'Microfinance', 'Food aid every year'], v: 0, on: show });
      function show(i) {
        const p = P[i];
        // order in P: social, economic, environmental
        p.slice(0, 3).forEach((k, j) => { f.set(circ[j], { fill: FILL[k][0], 'fill-opacity': FILL[k][1] }); mark(marks[j], k); });
        f.out(p[3]);
      }
      show(0);
    }
  });

  G.def('t8-aid-flows', {
    t: 'Types of aid: where the money goes', k: 'sim', h: 330,
    c: 'Choose a type of aid and what it is for, and follow the money. Tied aid sends part of it back to the donor.',
    draw(f) {
      const C = f.C;
      const box = (x, y, s, col) => { const r = f.rect(x, y, 170, 56, { fill: '#fff', stroke: col || C.ink2, 'stroke-width': 1.4, rx: 10 }); const t = ctext(f, x + 85, y + 28, s, { cls: 'sm b' }); return { r, t }; };
      const lines = f.g(), coinG = f.g();
      const B = {
        donor: box(20, 36, 'Donor\ngovernment'), recv: box(450, 36, 'Receiving\ngovernment'), multi: box(235, 140, 'World Bank\nor UN'),
        pub: box(20, 250, 'The public'), ngo: box(235, 250, 'NGO (charity)'), comm: box(450, 250, '', C.teal)
      };
      const tiedTxt = f.text(320, 96, 'Back to donor’s firms', { cls: 'sm halo', al: 'middle', fill: C.bad });
      const SEG = {
        bil: [[192, 58, 448, 58], [535, 94, 535, 248]], back: [[448, 76, 192, 76]],
        multi: [[150, 94, 262, 138], [378, 138, 490, 94], [535, 94, 535, 248]], vol: [[192, 278, 233, 278], [407, 278, 448, 278]]
      };
      const ROUTE = {
        bil: [[105, 58], [535, 58], [535, 278]], back: [[105, 58], [535, 58], [535, 76], [105, 76]],
        multi: [[105, 64], [320, 168], [535, 64], [535, 278]], vol: [[105, 278], [320, 278], [535, 278]]
      };
      const TYPES = [
        ['bil', '<b>Bilateral aid</b> goes from one government straight to another, which spends it. Aid that passes through governments can be lost to <b>corruption</b>.'],
        ['tied', '<b>Tied aid</b>: the money must be spent on the donor’s goods or services, so much of it flows back to firms in the donor country.'],
        ['multi', '<b>Multilateral aid</b>: many governments give to organisations such as the World Bank or the UN, which pass it on to the countries that need it.'],
        ['vol', '<b>Voluntary aid</b>: the public give to <b>NGOs</b> (charities), which often run small community projects. These can be very effective and sustainable.']
      ];
      const PURP = [['Food, tents,\nmedicine', '<b>Short-term (emergency) aid</b> after a disaster saves lives, but it does not reduce uneven development on its own.'],
        ['Schools, wells,\nclinics', '<b>Long-term (development) aid</b> builds schools, clinics, wells and skills for the future.']];
      let type = 0, purp = 1, routes = [];
      const coins = []; for (let i = 0; i < 14; i++) coins.push({ u: i / 14, el: f.circle(0, 0, 4.5, { fill: C.sun, stroke: C.clay, 'stroke-width': 1 }, coinG) });
      lines.parentNode.insertBefore(coinG, lines.nextSibling);
      Object.values(B).forEach(b => { b.r.parentNode.appendChild(b.r); b.t.parentNode.appendChild(b.t); });
      tiedTxt.parentNode.appendChild(tiedTxt);
      const len = pts => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
      const at = (pts, u) => { let d = u * len(pts); for (let i = 1; i < pts.length; i++) { const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (d <= s) return [f.lerp(pts[i - 1][0], pts[i][0], d / s), f.lerp(pts[i - 1][1], pts[i][1], d / s)]; d -= s; } return pts[pts.length - 1]; };
      f.choice({ l: 'Aid', o: ['Bilateral', 'Tied', 'Multilateral', 'Voluntary'], v: 0, on: i => { type = i; upd(); } });
      f.choice({ l: 'For', o: ['Emergency', 'Development'], v: 1, on: i => { purp = i; upd(); } });
      function upd() {
        const k = TYPES[type][0], act = k === 'tied' ? ['bil', 'back'] : [k];
        f.clear(lines);
        ['bil', 'back', 'multi', 'vol'].forEach(s => {
          const on = act.includes(s) || (k === 'tied' && s === 'bil');
          if (s === 'back' && !on) return;
          SEG[s].forEach(q => (on ? f.arrow : f.line)(q[0], q[1], q[2], q[3], on ? { stroke: s === 'back' ? C.bad : C.clay, 'stroke-width': 2 } : { stroke: C.line, 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }, lines));
        });
        routes = act.map(s => ROUTE[s]);
        f.set(tiedTxt, { opacity: k === 'tied' ? 1 : 0 });
        csay(f, B.comm.t, PURP[purp][0]);
        const ngoOn = k === 'vol';
        f.set(B.pub.r, { opacity: ngoOn ? 1 : 0.45 }); f.set(B.ngo.r, { opacity: ngoOn ? 1 : 0.45 }); f.set(B.multi.r, { opacity: k === 'multi' ? 1 : 0.45 });
        f.set(B.donor.r, { opacity: ngoOn ? 0.45 : 1 }); f.set(B.recv.r, { opacity: ngoOn ? 0.45 : 1 });
        f.out(TYPES[type][1] + ' ' + PURP[purp][1]);
        place();
      }
      function place() { coins.forEach((c, i) => { const r = routes[i % routes.length], p = at(r, c.u % 1); f.set(c.el, { cx: p[0].toFixed(1), cy: p[1].toFixed(1) }); }); }
      upd();
      f.loop((t, dt) => { coins.forEach((c, i) => { c.u = (c.u + dt * 70 / len(routes[i % routes.length])) % 1; }); place(); });
    }
  });
})(window.GeoFig);
