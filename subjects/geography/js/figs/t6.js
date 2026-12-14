/* Fresh Geography figures, topic 6: Changing populations. Format: js/fig.js. */
(function (G) {
  'use strict';

  /* a small person: feet at (x, y), about 26 units tall at s = 1 */
  function person(f, x, y, col, s, p) {
    s = s || 1; const g = f.g({}, p);
    f.circle(x, y - 21 * s, 4.6 * s, { fill: col, stroke: 'none' }, g);
    f.path(`M${x - 6 * s} ${y}L${x - 6 * s} ${y - 9 * s}Q${x - 6 * s} ${y - 15 * s} ${x} ${y - 15 * s}Q${x + 6 * s} ${y - 15 * s} ${x + 6 * s} ${y - 9 * s}L${x + 6 * s} ${y}Z`, { fill: col, stroke: 'none' }, g);
    return g;
  }

  G.def('t6-world-growth', {
    t: 'World population since 1700', k: 'dia', h: 340,
    c: 'The solid line runs through the UN milestones in the notes; the dashed part is the UN projection, which is only an estimate. Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C, x0 = 62, x1 = 600, y0 = 280, y1 = 40, X = y => x0 + (x1 - x0) * (y - 1700) / 400, Y = b => y0 - (y0 - y1) * b / 11;
      for (let b = 2; b <= 10; b += 2) { f.line(x0, Y(b), x1, Y(b), { stroke: C.faint, 'stroke-width': 1 }); f.text(x0 - 8, Y(b) + 4, String(b), { cls: 'sm mute', al: 'end' }); }
      for (let y = 1700; y <= 2100; y += 100) f.text(X(y), y0 + 20, String(y), { cls: 'sm mute', al: 'middle' });
      f.line(x0, y1 - 6, x0, y0, {}); f.line(x0, y0, x1, y0, {});
      f.text(x0 - 40, y1 - 16, 'Billions of people', { cls: 'sm b', al: 'start' });
      f.text((x0 + x1) / 2, y0 + 48, 'Year', { cls: 'sm', al: 'middle' });
      const past = [[1700, 0.6], [1750, 0.75], [1800, 1], [1850, 1.25], [1900, 1.65], [1927, 2], [1940, 2.3], [1950, 2.5], [1960, 3], [1975, 4.1], [1987, 5], [1999, 6], [2011, 7], [2022, 8]];
      const proj = [[2022, 8], [2035, 8.9], [2050, 9.6], [2065, 10.1], [2080, 10.3], [2100, 10.2]];
      const P = a => a.map(q => [X(q[0]), Y(q[1])]);
      f.path(f.smooth(P(proj)), { stroke: C.teal, 'stroke-width': 2.4, 'stroke-dasharray': '6 6' });
      f.path(f.smooth(P(past)), { stroke: C.teal, 'stroke-width': 3 });
      f.label(X(1720), Y(0.66), 'Slow growth', { at: [100, 238], al: 'start', d: 'for most of history high death rates almost cancelled out high birth rates, so the population grew very slowly.' });
      f.label(X(1800), Y(1), '1 bn by 1800', { at: [X(1800), 158], al: 'middle', d: 'the world reached about 1 billion people around 1800.' });
      f.label(X(1927), Y(2), '2 bn by 1930', { at: [420, 254], al: 'start', d: 'about 2 billion in the late 1920s: the second billion took only about 130 years.' });
      f.label(X(1970), Y(3.7), 'Population explosion', { at: [376, 196], al: 'end', d: 'the very rapid rise in the 20th century, caused mainly by falling death rates while birth rates stayed high.' });
      f.label(X(2011), Y(7), '7 bn in 2011', { at: [468, 150], al: 'end', d: 'the UN estimates the world passed 7 billion in 2011.' });
      f.label(X(2022), Y(8), '8 bn in 2022', { at: [482, 102], al: 'end', d: 'the UN estimates the world passed 8 billion in November 2022.' });
      f.label(X(2075), Y(10.25), 'UN projection', { at: [598, 22], al: 'end', d: 'growth is expected to slow and level off at around 10 billion later this century. It is an estimate that depends on how fast fertility falls.' });
    }
  });

  G.def('t6-natural-increase', {
    t: 'Natural increase and doubling time', k: 'sim', h: 330,
    c: 'Rates are per 1,000 people a year. Natural increase (%) = (birth rate − death rate) ÷ 10, and doubling time ≈ 70 ÷ growth rate (%). The starting population of 10 million is a model number.',
    draw(f) {
      const C = f.C, bx = 22, sc = 4;
      const rows = [C.good, C.bad, C.teal, C.cool].map((col, i) => {
        const y = 56 + i * 64;
        f.rect(bx, y + 8, 200, 14, { fill: C.faint, stroke: 'none', rx: 3 });
        return { t: f.text(bx, y, '', { cls: 'sm b', al: 'start' }), r: f.rect(bx, y + 8, 0, 14, { fill: col, stroke: 'none', rx: 3 }) };
      });
      const x0 = 312, x1 = 612, y0 = 262, y1 = 50, T = 50;
      const X = t => x0 + (x1 - x0) * t / T;
      const grid = f.g(), dbl = f.g();
      f.line(x0, y1 - 6, x0, y0, {}); f.line(x0, y0, x1, y0, {});
      for (let t = 0; t <= T; t += 10) f.text(X(t), y0 + 18, String(t), { cls: 'sm mute', al: 'middle' });
      f.text(x0, y1 - 18, 'Population (millions)', { cls: 'sm b', al: 'start' });
      f.text((x0 + x1) / 2, y0 + 52, 'Years from now', { cls: 'sm', al: 'middle' });
      const curve = f.path('', { stroke: C.teal, 'stroke-width': 3 });
      const br = f.slider({ l: 'Birth rate (per 1,000)', min: 5, max: 50, step: 1, v: 32, on: upd });
      const dr = f.slider({ l: 'Death rate (per 1,000)', min: 3, max: 30, step: 1, v: 10, on: upd });
      const mg = f.slider({ l: 'Net migration (per 1,000)', min: -10, max: 10, step: 1, v: 0, fmt: v => (v > 0 ? '+' : '') + f.fx(v), on: upd });
      function upd() {
        const B = br.get(), D = dr.get(), M = mg.get(), ni = (B - D) / 10, g = (B - D + M) / 10;
        f.say(rows[0].t, `Births: ${B} per 1,000`); f.set(rows[0].r, { width: B * sc });
        f.say(rows[1].t, `Deaths: ${D} per 1,000`); f.set(rows[1].r, { width: D * sc });
        f.say(rows[2].t, `Natural ${ni >= 0 ? 'increase' : 'decrease'}: ${f.fx(Math.abs(ni), 1)}%`); f.set(rows[2].r, { width: Math.abs(B - D) * sc, fill: ni >= 0 ? C.teal : C.bad });
        f.say(rows[3].t, `Migration: ${M > 0 ? '+' : ''}${f.fx(M)} per 1,000`); f.set(rows[3].r, { width: Math.abs(M) * sc, fill: M >= 0 ? C.cool : C.warm });
        const pop = t => 10 * Math.pow(1 + g / 100, t), top = pop(T), ymax = [20, 40, 80, 120, 160].find(v => v >= Math.max(top, 10.5)) || 160;
        const Y = p => y0 - (y0 - y1) * p / ymax;
        f.clear(grid);
        for (let k = 1; k <= 4; k++) { const v = ymax * k / 4; f.line(x0, Y(v), x1, Y(v), { stroke: C.faint, 'stroke-width': 1 }, grid); f.text(x0 - 8, Y(v) + 4, f.fx(v), { cls: 'sm mute', al: 'end' }, grid); }
        const pts = []; for (let t = 0; t <= T; t++) pts.push(X(t).toFixed(1) + ' ' + Y(pop(t)).toFixed(1));
        curve.setAttribute('d', 'M' + pts.join('L'));
        f.clear(dbl);
        const dt = g ? 70 / Math.abs(g) : Infinity;
        if (dt <= T) {
          const tgt = g > 0 ? 20 : 5, x = X(dt), y = Y(tgt);
          f.line(x0, y, x, y, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, dbl);
          f.line(x, y, x, y0, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, dbl);
          f.circle(x, y, 4, { fill: C.clay, stroke: '#fff' }, dbl);
          const right = x < 470;
          f.text(right ? x + 8 : x - 8, g > 0 ? y - 8 : y - 10, `${g > 0 ? 'Doubles' : 'Halves'} in ${f.fx(dt)} yr`, { cls: 'sm b halo', al: right ? 'start' : 'end', fill: C.clay }, dbl);
        }
        const nis = ni > 0 ? `Natural increase = (${B} − ${D}) ÷ 10 = <b>${f.fx(ni, 1)}%</b> a year.` : ni < 0 ? `Deaths are higher than births: a <b>natural decrease</b> of ${f.fx(-ni, 1)}% a year.` : 'Births and deaths are equal, so there is no natural change.';
        const ms = M ? ` With net migration of ${M > 0 ? '+' : ''}${M} per 1,000 the population changes by <b>${f.fx(g, 1)}%</b> a year.` : '';
        const ds = g > 0.05 ? ` At this rate it <b>doubles in about ${f.fx(dt)} years</b> (70 ÷ ${f.fx(g, 1)}).` : g < -0.05 ? ` It <b>falls</b>, halving in about ${f.fx(dt)} years.` : ' The population stays about the same.';
        f.out(nis + ms + ds);
      }
      upd();
    }
  });

  G.def('t6-fertility', {
    t: 'Why birth rates fall as countries develop', k: 'sim', h: 300,
    c: 'Tap each change to switch it on or off, and watch the fertility rate. Replacement level is about 2.1 children per woman. The numbers come from a simple model, not real data.',
    draw(f) {
      const C = f.C, BASE = 6.5;
      const F = [
        ['Girls in school', 0.75, 'More girls stay in <b>education</b> and women work outside the home, so they marry and have children later.'],
        ['Contraception', 0.72, '<b>Contraception</b> and family planning let couples choose how many children to have.'],
        ['Fewer baby deaths', 0.8, 'With lower <b>infant mortality</b>, parents no longer have extra children in case some die.'],
        ['City living', 0.86, 'In cities children cost more to raise and are not needed to work on farms.'],
        ['Pensions', 0.82, '<b>Pensions</b> replace children as support in old age.']
      ];
      const on = F.map(() => false), rows = [];
      F.forEach((x, i) => {
        const y = 22 + i * 54, g = f.g({ style: 'cursor:pointer', tabindex: 0, role: 'switch' });
        f.rect(18, y, 240, 42, { fill: C.paper, stroke: C.line, rx: 9 }, g);
        const box = f.rect(32, y + 12, 18, 18, { fill: '#fff', stroke: C.ink2, rx: 4 }, g);
        const tick = f.path(`M36 ${y + 21}l4 4 7-8`, { stroke: '#fff', 'stroke-width': 2.4, opacity: 0 }, g);
        f.text(62, y + 26, x[0], { al: 'start' }, g);
        const flip = () => { on[i] = !on[i]; upd(i); };
        g.addEventListener('click', flip); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
        rows.push({ g, box, tick });
      });
      const ax = 330, y0 = 282, y1 = 40, Y = v => y0 - (y0 - y1) * v / 7;
      f.line(ax, y1, ax, y0, {});
      [0, 2, 4, 6].forEach(v => f.text(ax - 7, Y(v) + 4, String(v), { cls: 'sm mute', al: 'end' }));
      const bar = f.rect(ax + 10, Y(BASE), 46, y0 - Y(BASE), { fill: C.clay, stroke: 'none', rx: 3 });
      f.line(ax, Y(2.1), 612, Y(2.1), { stroke: C.good, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' });
      f.text(612, Y(2.1) + 18, 'Replacement level', { cls: 'sm', al: 'end', fill: C.good });
      const num = f.text(524, 80, '', { cls: 'lg b', al: 'middle' });
      f.text(524, 178, 'children per woman', { cls: 'sm', al: 'middle' });
      const kids = []; for (let i = 0; i < 7; i++) kids.push(person(f, 446 + i * 26, 152, C.clay, 1.2));
      let all = false;
      f.btn('Switch all on or off', () => { all = !all; on.fill(all); upd(-1); });
      function upd(last) {
        const v = F.reduce((a, x, i) => a * (on[i] ? x[1] : 1), BASE);
        rows.forEach((r, i) => { f.set(r.box, { fill: on[i] ? C.teal : '#fff', stroke: on[i] ? C.teal : C.ink2 }); f.set(r.tick, { opacity: on[i] ? 1 : 0 }); r.g.setAttribute('aria-checked', String(on[i])); });
        f.set(bar, { y: Y(v).toFixed(1), height: (y0 - Y(v)).toFixed(1), fill: v < 2.1 ? C.cool : v < 3 ? C.teal : C.clay });
        f.say(num, f.fx(v, 1));
        kids.forEach((k, i) => k.setAttribute('opacity', Math.max(0.12, Math.min(1, v - i)).toFixed(2)));
        const why = last >= 0 ? (on[last] ? F[last][2] + ' ' : '') : '';
        f.out(`${why}Fertility rate: <b>${f.fx(v, 1)} children per woman</b> (model). ${v > 2.3 ? 'That is above replacement level, so the population will keep growing.' : v >= 1.95 ? 'That is about <b>replacement level</b>: each generation just replaces itself.' : 'That is below <b>replacement level</b>, so in the long run the population falls without immigration.'}${last < 0 && !on.some(Boolean) ? ' Tap a change to switch it on.' : ''}`);
      }
      upd(-1);
    }
  });

  G.def('t6-dtm', {
    t: 'The demographic transition model', k: 'sim', h: 300,
    c: 'Step through the five stages and watch the birth rate, death rate and total population, with the pyramid shape that goes with each stage. The lines show the general pattern of the model, not one country.',
    draw(f) {
      const C = f.C, x0 = 64, x1 = 462, y0 = 262, y1 = 58, B = [0, 0.16, 0.38, 0.62, 0.82, 1];
      const X = u => x0 + (x1 - x0) * u, Y = r => y0 - (y0 - y1) * r / 50;
      const ss = (a, b, u) => { const t = f.clamp((u - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
      const BR = u => f.lerp(f.lerp(38 + 2.5 * Math.sin(u * 70) * (1 - ss(0.1, 0.2, u)), 13 + 0.8 * Math.sin(u * 40), ss(0.4, 0.62, u)), 8.5, ss(0.8, 0.95, u));
      const DR = u => f.lerp(f.lerp(f.lerp(35 + 4 * Math.sin(u * 55 + 1) * (1 - ss(0.12, 0.2, u)), 17, ss(0.16, 0.38, u)), 10.5 + 0.6 * Math.sin(u * 30), ss(0.38, 0.62, u)), 12, ss(0.84, 1, u));
      const N = 160, U = [...Array(N + 1)].map((_, i) => i / N);
      const PP = U.map(u => 0.03 + 0.012 * Math.sin(u * 60) * (1 - ss(0.1, 0.2, u)) + 0.92 * ss(0.17, 0.74, u) - 0.07 * ss(0.84, 1, u));
      const PY = v => y0 - 8 - (y0 - y1 - 14) * v;
      const band = f.rect(X(0), y1, 0, y0 - y1, { fill: C.faint, stroke: 'none' });
      for (let r = 10; r <= 50; r += 10) { f.line(x0, Y(r), x1, Y(r), { stroke: C.faint, 'stroke-width': 1 }); f.text(x0 - 8, Y(r) + 4, String(r), { cls: 'sm mute', al: 'end' }); }
      B.slice(1, 5).forEach(b => f.line(X(b), y1, X(b), y0, { stroke: C.line, 'stroke-width': 1, 'stroke-dasharray': '4 4' }));
      const nums = B.slice(0, 5).map((b, i) => f.text((X(b) + X(B[i + 1])) / 2, y0 + 20, String(i + 1), { cls: 'sm b', al: 'middle' }));
      f.text(x0 - 8, y0 + 20, 'Stage', { cls: 'sm mute', al: 'end' });
      f.text(x0 - 44, 24, 'Rate per 1,000 a year', { cls: 'sm b', al: 'start' });
      const line = fn => U.map(u => [X(u), Y(fn(u))]);
      const pos = line(BR).concat(U.slice().reverse().map(u => [X(u), Y(Math.min(BR(u), DR(u)))]));
      const neg = line(DR).concat(U.slice().reverse().map(u => [X(u), Y(Math.min(BR(u), DR(u)))]));
      f.poly(pos, { fill: C.good, 'fill-opacity': 0.16, stroke: 'none' });
      f.poly(neg, { fill: C.bad, 'fill-opacity': 0.25, stroke: 'none' });
      const pl = pts => 'M' + pts.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L');
      f.path(pl(U.map((u, i) => [X(u), PY(PP[i])])), { stroke: C.ink, 'stroke-width': 2.4, 'stroke-dasharray': '7 4' });
      f.path(pl(line(BR)), { stroke: C.teal, 'stroke-width': 2.6 });
      f.path(pl(line(DR)), { stroke: C.warm, 'stroke-width': 2.6 });
      f.line(x0, y1 - 6, x0, y0, {}); f.line(x0, y0, x1, y0, {});
      f.label(X(0.3), Y(BR(0.3)), 'Birth rate', { at: [X(0.3) + 30, 76], al: 'start', d: 'live births per 1,000 people a year. It stays high in stage 2 and falls in stage 3.', col: C.teal });
      f.label(X(0.27), Y(DR(0.27)), 'Death rate', { at: [X(0.2), 226], al: 'start', d: 'deaths per 1,000 people a year. It falls first, in stage 2, with better food, water, sanitation and medicine.', col: C.warm });
      f.label(X(0.5), Y(26), 'Natural increase', { dot: false, cls: 'sm', d: 'the gap between the birth rate and the death rate. The wider the gap, the faster the population grows.' });
      f.label(X(0.8), PY(PP[Math.round(0.8 * N)]), 'Total population', { at: [X(0.66), 38], al: 'middle', d: 'small in stage 1, it grows rapidly in stages 2 and 3, levels off in stage 4 and starts to fall in stage 5.' });
      const cx = 552, top = 64, bh = 23, hw = 66;
      f.text(cx, top - 16, 'Pyramid shape', { cls: 'sm b', al: 'middle' });
      f.line(cx, top - 4, cx, top + bh * 8 + 2, { stroke: C.line, 'stroke-width': 1 });
      f.text(cx - 34, top + bh * 8 + 20, 'M', { cls: 'sm mute', al: 'middle' }); f.text(cx + 34, top + bh * 8 + 20, 'F', { cls: 'sm mute', al: 'middle' });
      const bars = []; for (let i = 0; i < 8; i++) { const y = top + bh * (7 - i) + 1; bars.push([f.rect(cx, y, 0, bh - 3, { fill: C.cool, stroke: 'none' }), f.rect(cx, y, 0, bh - 3, { fill: C.clay, stroke: 'none' })]); }
      const SH = [[1, 0.74, 0.55, 0.41, 0.3, 0.2, 0.12, 0.05], [1, 0.82, 0.66, 0.52, 0.4, 0.28, 0.17, 0.07], [0.86, 0.86, 0.8, 0.7, 0.57, 0.44, 0.3, 0.14], [0.62, 0.66, 0.68, 0.68, 0.66, 0.6, 0.5, 0.32], [0.48, 0.54, 0.62, 0.68, 0.7, 0.67, 0.6, 0.46]];
      let cur = [...SH[0]], tgt = SH[0], raf = 0;
      const paint = () => bars.forEach((b, i) => { const w = cur[i] * hw; f.set(b[0], { x: (cx - w - 1).toFixed(1), width: w.toFixed(1) }); f.set(b[1], { x: cx + 1, width: w.toFixed(1) }); });
      const anim = () => { let busy = false; cur = cur.map((v, i) => { const d = tgt[i] - v; if (Math.abs(d) > 0.004) busy = true; return v + d * 0.25; }); paint(); raf = busy && !f.RM ? requestAnimationFrame(anim) : 0; if (!raf) { cur = [...tgt]; paint(); } };
      f.done(() => cancelAnimationFrame(raf));
      paint();
      f.steps([
        ['Stage 1, high fluctuating.', 'Birth and death rates are both high and vary, so the population is small and grows little. Causes: no contraception, children needed for work, disease, famine and poor healthcare. No country is in stage 1 today.'],
        ['Stage 2, early expanding.', 'The <b>death rate falls fast</b> with better food, clean water, sanitation and medicine, but the birth rate stays high. <b>Natural increase</b> is high and the population grows rapidly. Some of the poorest LICs, such as Niger.'],
        ['Stage 3, late expanding.', 'The <b>birth rate falls quickly</b> (contraception, women in education and work, lower infant mortality, urbanisation); the death rate keeps falling more slowly. Growth continues but slows. Examples: India and Bangladesh.'],
        ['Stage 4, low fluctuating.', 'Birth and death rates are both low, so the population is large and stable, with slow or no growth. Examples: the USA and the UK.'],
        ['Stage 5, declining.', 'The birth rate falls <b>below</b> the death rate (red), so without immigration the population declines and ages. Examples: Japan, Italy and Germany.']
      ], i => {
        f.set(band, { x: X(B[i]).toFixed(1), width: (X(B[i + 1]) - X(B[i])).toFixed(1) });
        nums.forEach((n, k) => f.set(n, { fill: k === i ? C.teal : C.ink3 }));
        tgt = SH[i]; cancelAnimationFrame(raf); raf = requestAnimationFrame(anim);
      });
    }
  });

  /* ---------- a stable population model for the pyramid builder ---------- */
  function hazard(a, s, male) {
    const L = (x, y) => Math.exp(Math.log(x) + (Math.log(y) - Math.log(x)) * s);
    return (L(0.6, 0.002) * Math.exp(-1.0 * a) + L(0.007, 0.00008) + L(0.0004, 0.000006) * Math.exp((0.08 + 0.035 * s) * a)) * (male ? 1.15 : 0.88);
  }
  function survive(s, male) { const l = [1]; for (let a = 0; a < 110; a++) l.push(l[a] * Math.exp(-hazard(a + 0.5, s, male))); return l; }
  const e0 = l => { let e = 0; for (let a = 0; a < 110; a++) e += (l[a] + l[a + 1]) / 2; return e; };
  function lifeTables(target) {
    let lo = 0, hi = 1.8, M, F;
    for (let k = 0; k < 28; k++) { const s = (lo + hi) / 2; M = survive(s, true); F = survive(s, false); if ((e0(M) + e0(F)) / 2 < target) lo = s; else hi = s; }
    return { M, F };
  }

  G.def('t6-pyramid-builder', {
    t: 'Build a population pyramid', k: 'sim', h: 390,
    c: 'Change the birth rate and life expectancy and watch the shape; add migration to see its bulges and gaps. The pyramid comes from a simple population model, not a real country.',
    draw(f) {
      const C = f.C, cx = 250, gap = 22, y0 = 352, y1 = 52, nb = 18, bh = (y0 - y1) / nb, sc = 190 / 10;
      f.text(cx - gap - 95, y1 - 14, 'Males', { cls: 'sm b', al: 'middle', fill: C.cool });
      f.text(cx + gap + 95, y1 - 14, 'Females', { cls: 'sm b', al: 'middle', fill: C.clay });
      f.text(cx, y1 - 14, 'Age', { cls: 'sm b', al: 'middle' });
      const bars = [];
      for (let i = 0; i < nb; i++) {
        const y = y0 - (i + 1) * bh + 1;
        bars.push([f.rect(cx - gap, y, 0, bh - 2, { fill: C.cool, stroke: 'none' }), f.rect(cx + gap, y, 0, bh - 2, { fill: C.clay, stroke: 'none' })]);
        if (i % 2 === 0) f.text(cx, y + bh - 4, i === 17 ? '85+' : String(i * 5), { cls: 'sm mute', al: 'middle' });
      }
      [[15, 'dep'], [65, 'dep']].forEach(([a]) => { const y = y0 - a / 5 * bh; f.line(cx - gap - 196, y, cx + gap + 196, y, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 4' }); });
      f.line(cx - gap - 192, y0, cx + gap + 192, y0, { stroke: C.ink2, 'stroke-width': 1 });
      [[5, '5%'], [10, '10%']].forEach(([v, s]) => { f.text(cx - gap - v * sc, y0 + 22, s, { cls: 'sm mute', al: 'middle' }); f.text(cx + gap + v * sc, y0 + 22, s, { cls: 'sm mute', al: 'middle' }); });
      const px = 488, stat = (y, s) => { f.text(px, y, s, { cls: 'sm mute', al: 'start' }); return f.text(px, y + 38, '', { cls: 'lg b', al: 'start' }); };
      const sU = stat(64, 'Under 15'), sW = stat(136, '15 to 64'), sO = stat(208, '65 and over');
      f.text(px, 282, 'Dependency\nratio', { cls: 'sm mute', al: 'start' });
      const sD = f.text(px, 352, '', { cls: 'lg b', al: 'start' });
      const brS = f.slider({ l: 'Birth rate (per 1,000)', min: 8, max: 48, step: 1, v: 36, on: upd });
      const leS = f.slider({ l: 'Life expectancy', min: 40, max: 85, step: 1, v: 58, u: 'years', on: upd });
      const mgS = f.choice({ l: 'Migration', o: ['None', 'Young adults arrive', 'Young adults leave'], v: 0, on: upd });
      function upd() {
        const b = brS.get() / 1000, L = lifeTables(leS.get()), pm = 105 / 205, mode = mgS.get();
        const S = (r) => { let s = 0; for (let a = 0; a < 110; a++) s += Math.exp(-r * (a + 0.5)) * (pm * (L.M[a] + L.M[a + 1]) / 2 + (1 - pm) * (L.F[a] + L.F[a + 1]) / 2); return s; };
        let lo = -0.08, hi = 0.12; for (let k = 0; k < 40; k++) { const r = (lo + hi) / 2; if (b * S(r) > 1) lo = r; else hi = r; }
        const r = (lo + hi) / 2, dr = (b - r) * 1000;
        const M = Array(nb).fill(0), Fm = Array(nb).fill(0);
        for (let a = 0; a < 110; a++) {
          const w = Math.exp(-r * (a + 0.5)), i = Math.min(17, Math.floor(a / 5));
          let km = 1, kf = 1;
          if (a >= 20 && a < 50) { if (mode === 1) { km = 1.7; kf = 1.2; } else if (mode === 2) { km = 0.62; kf = 0.78; } }
          M[i] += b * pm * w * (L.M[a] + L.M[a + 1]) / 2 * km; Fm[i] += b * (1 - pm) * w * (L.F[a] + L.F[a + 1]) / 2 * kf;
        }
        const tot = M.concat(Fm).reduce((x, y) => x + y, 0), pc = v => v / tot * 100;
        bars.forEach((q, i) => { const wm = Math.min(196, pc(M[i]) * sc), wf = Math.min(196, pc(Fm[i]) * sc); f.set(q[0], { x: (cx - gap - wm).toFixed(1), width: wm.toFixed(1) }); f.set(q[1], { width: wf.toFixed(1) }); });
        const band = (a, z) => { let s = 0; for (let i = a; i < z; i++) s += pc(M[i]) + pc(Fm[i]); return s; };
        const u = Math.round(band(0, 3)), o = Math.round(band(13, 18)), w = 100 - u - o, dep = (u + o) / w * 100;
        f.say(sU, f.fx(u) + '%'); f.say(sW, f.fx(w) + '%'); f.say(sO, f.fx(o) + '%'); f.say(sD, f.fx(dep));
        const kind = u >= 35 ? 'a <b>youthful population</b>' : o >= 18 ? 'an <b>ageing population</b>' : 'neither very youthful nor very ageing';
        const ni = (brS.get() - dr) / 10;
        const mig = mode === 1 ? ' Arriving migrants, mostly young men, make a <b>bulge</b> at working ages.' : mode === 2 ? ' Emigration leaves <b>gaps</b> at working ages, so children and older people make up more of those left.' : '';
        f.out(`Under 15: <b>${f.fx(u)}%</b>, 65 and over: <b>${f.fx(o)}%</b>, so this is ${kind}. <b>Dependency ratio</b> = (${f.fx(u)} + ${f.fx(o)}) ÷ ${f.fx(w)} × 100 = <b>${f.fx(dep)}</b>. Model death rate ${f.fx(dr)} per 1,000, so natural ${ni >= 0 ? 'increase' : 'decrease'} is ${f.fx(Math.abs(ni), 1)}% a year.${mig}`);
      }
      upd();
    }
  });

  G.def('t6-two-pyramids', {
    t: 'Youthful and ageing pyramids', k: 'dia', h: 372,
    c: 'Typical shapes for an LIC with a youthful population and an HIC with an ageing one. The shapes are simplified, not real countries. Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C, y0 = 302, y1 = 84, nb = 18, bh = (y0 - y1) / nb, sc = 10.5;
      const Y1 = [9, 8.1, 7.2, 6.3, 5.5, 4.7, 4, 3.4, 2.8, 2.3, 1.9, 1.5, 1.15, 0.85, 0.6, 0.4, 0.25, 0.15];
      const AG = [3.6, 3.8, 4, 4.2, 4.5, 4.9, 5.3, 5.6, 5.8, 6, 6, 5.9, 5.7, 5.4, 4.9, 4.2, 3.3, 3.2];
      const pyr = (cx, D) => D.forEach((v, i) => { const y = y0 - (i + 1) * bh + 1, w = v * sc; f.rect(cx - w - 1, y, w, bh - 2, { fill: C.cool, stroke: 'none' }); f.rect(cx + 1, y, w, bh - 2, { fill: C.clay, stroke: 'none' }); });
      const L = 150, R = 490; pyr(L, Y1); pyr(R, AG);
      f.text(L, 30, 'Youthful', { cls: 'lg b', al: 'middle' }); f.text(R, 30, 'Ageing', { cls: 'lg b', al: 'middle' });
      [15, 65].forEach(a => { const y = y0 - a / 5 * bh; f.line(40, y, 600, y, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 4' }); f.text(320, y - 5, 'Age ' + a, { cls: 'sm mute', al: 'middle' }); });
      f.line(40, y0, 600, y0, { stroke: C.ink2, 'stroke-width': 1 });
      f.label(L - Y1[0] * sc, y0 - bh / 2, 'Wide base', { at: [L, y0 + 22], al: 'middle', d: 'many children under 15, from a high birth rate. The government must spend heavily on schools and on healthcare for mothers and babies.' });
      f.label(L + 6, y1 + 3, 'Narrow top', { at: [L, y1 - 10], al: 'middle', d: 'few people live past 65, because life expectancy is low.' });
      f.label(R - AG[0] * sc, y0 - bh / 2, 'Narrow base', { at: [R, y0 + 22], al: 'middle', d: 'few children, because birth and fertility rates are low (contraception, careers, the high cost of children).' });
      f.label(R + AG[16] * sc, y1 + bh * 1.5, 'Wide top', { at: [R, y1 - 10], al: 'middle', d: 'many people aged 65 and over, thanks to high life expectancy. Pensions, healthcare and care homes cost more.' });
      f.label(320, 206, 'Working age', { dot: false, d: 'people aged 15 to 64. Both shapes have many dependants for each of them, so both have a high dependency ratio.' });
    }
  });

  G.def('t6-migrant-types', {
    t: 'Types of migrant', k: 'dia', h: 336,
    c: 'Teal arrows are voluntary moves; red arrows are forced moves. Tap a label, or press Hide labels and name each kind of migrant.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, 320, f.H, { fill: C.land, stroke: 'none' });
      f.rect(320, 0, 320, f.H, { fill: '#efe8d4', stroke: 'none' });
      f.line(320, 0, 320, f.H, { stroke: C.clay, 'stroke-width': 2, 'stroke-dasharray': '8 6' });
      f.text(160, 26, 'Home country', { cls: 'b', al: 'middle' }); f.text(480, 26, 'Another country', { cls: 'b', al: 'middle' });
      f.text(330, f.H - 12, 'Border', { cls: 'sm', al: 'start', fill: C.clay });
      person(f, 60, 108, C.teal); f.arrow(78, 98, 540, 98, { stroke: C.teal, 'stroke-width': 2.4 }); person(f, 568, 108, C.teal);
      person(f, 60, 194, C.warm); f.arrow(78, 184, 420, 184, { stroke: C.warm, 'stroke-width': 2.4 });
      f.rect(428, 166, 40, 36, { fill: C.paper, stroke: C.ink2, rx: 6 }); f.text(448, 190, '?', { cls: 'b', al: 'middle' });
      f.arrow(472, 184, 548, 184, { stroke: C.warm, 'stroke-width': 2.4 }); person(f, 572, 194, C.warm);
      person(f, 60, 286, C.warm); f.arrow(78, 276, 236, 276, { stroke: C.warm, 'stroke-width': 2.4 });
      f.path('M246 290 L262 264 L278 290Z', { fill: C.paper, stroke: C.ink2 }); f.path('M268 290 L284 266 L300 290Z', { fill: C.paper, stroke: C.ink2 });
      f.label(200, 98, 'Economic migrant', { at: [200, 72], al: 'middle', d: 'chooses to move to another country to find work or better pay and living standards. The move is voluntary.' });
      f.label(250, 184, 'Asylum seeker', { at: [200, 158], al: 'middle', d: 'has fled and applied for protection in another country, but the claim (the ? box) has not yet been decided.' });
      f.label(572, 172, 'Refugee', { at: [572, 140], al: 'middle', d: 'forced to flee persecution, war or violence and cannot safely return. Protected by the 1951 Refugee Convention. An asylum seeker whose claim is accepted becomes a refugee.' });
      f.label(150, 276, 'Displaced (IDP)', { at: [150, 250], al: 'middle', d: 'internally displaced people are forced from their homes but stay inside their own country, so they are not international migrants.' });
    }
  });

  G.def('t6-push-pull', {
    t: 'Push, pull and intervening obstacles', k: 'sim', h: 320,
    c: 'Based on Lee’s model of migration. Raise the push and pull factors and the obstacles between, and watch how many people set out and how many get through. The numbers come from a simple model.',
    draw(f) {
      const C = f.C, O = [130, 160], D = [510, 160], R = 92, WX = 320;
      f.circle(O[0], O[1], R, { fill: '#efe2d0', stroke: C.warm, 'stroke-width': 1.6 });
      f.circle(D[0], D[1], R, { fill: '#dcebd7', stroke: C.good, 'stroke-width': 1.6 });
      f.text(O[0], 286, 'Origin', { cls: 'b', al: 'middle' }); f.text(D[0], 286, 'Destination', { cls: 'b', al: 'middle' }); f.text(WX, 286, 'Obstacles', { cls: 'b', al: 'middle' });
      const wall = f.rect(WX - 14, 160, 28, 0, { fill: C.rock2, stroke: C.ink2, rx: 3 });
      const spots = [[-50, -62], [-18, -72], [16, -72], [50, -62], [-62, 56], [-30, 68], [0, 72], [30, 68], [62, 56], [-74, -10]];
      const minus = spots.map(([dx, dy]) => f.line(O[0] + dx - 6, O[1] + dy, O[0] + dx + 6, O[1] + dy, { stroke: C.warm, 'stroke-width': 2.6 }));
      const plus = spots.map(([dx, dy]) => f.path(`M${D[0] - dx - 6} ${D[1] + dy}h12M${D[0] - dx} ${D[1] + dy - 6}v12`, { stroke: C.good, 'stroke-width': 2.6 }));
      const ex = [f.text(O[0], O[1] - 12, '', { cls: 'sm b halo', al: 'middle', fill: C.warm }), f.text(O[0], O[1] + 20, '', { cls: 'sm b halo', al: 'middle', fill: C.warm }),
        f.text(D[0], D[1] - 12, '', { cls: 'sm b halo', al: 'middle', fill: C.good }), f.text(D[0], D[1] + 20, '', { cls: 'sm b halo', al: 'middle', fill: C.good })];
      const TYPES = [
        ['Economic', ['Unemployment', 'Low wages'], ['Jobs', 'Higher wages']],
        ['Social', ['Poor schools', 'Poor healthcare'], ['Better services', 'Family there']],
        ['Political', ['War', 'Persecution'], ['Peace, safety', 'Human rights']],
        ['Environmental', ['Drought', 'Floods'], ['Fewer hazards', 'More pleasant']]
      ];
      const dots = []; const dg = f.g();
      for (let i = 0; i < 40; i++) dots.push({ st: 0, x: 0, y: 0, tx: 0, ty: 0, el: f.circle(0, 0, 4, { fill: C.ink, stroke: '#fff', 'stroke-width': 1, opacity: 0 }, dg) });
      const type = f.choice({ l: 'Factors', o: TYPES.map(t => t[0]), v: 0, on: upd });
      const push = f.slider({ l: 'Push factors', min: 0, max: 10, step: 1, v: 6, on: upd });
      const pull = f.slider({ l: 'Pull factors', min: 0, max: 10, step: 1, v: 6, on: upd });
      const obs = f.slider({ l: 'Intervening obstacles', min: 0, max: 10, step: 1, v: 4, on: upd });
      const pass = () => f.clamp(1 - obs.get() * 0.085, 0.12, 1);
      function upd() {
        const T = TYPES[type.get()], P = push.get(), Q = pull.get(), H = obs.get();
        minus.forEach((m, i) => m.setAttribute('opacity', i < P ? 1 : 0)); plus.forEach((m, i) => m.setAttribute('opacity', i < Q ? 1 : 0));
        f.say(ex[0], T[1][0]); f.say(ex[1], T[1][1]); f.say(ex[2], T[2][0]); f.say(ex[3], T[2][1]);
        const hh = 18 + H * 15; f.set(wall, { y: 160 - hh / 2, height: hh });
        const n = Math.round(pass() * 10), s = P + Q;
        f.out(`${s >= 14 ? 'Strong' : s >= 7 ? 'Some' : 'Few'} reasons to move: <b>push factors</b> at the origin (${T[1].join(', ').toLowerCase()}) and <b>pull factors</b> at the destination (${T[2].join(', ').toLowerCase()}). ${H ? `<b>Intervening obstacles</b> such as distance, cost, borders and visas stop some: about <b>${n} in 10</b> who set out get through.` : 'With no obstacles, everyone who sets out arrives.'}${H >= 6 ? ' Links such as a shared language or a migrant network make obstacles easier to cross.' : ''}`);
      }
      upd();
      const R0 = f.rand(3); let acc = 0;
      const inC = (c, r) => { const a = R0() * 6.283, d = Math.sqrt(R0()) * r; return [c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d]; };
      f.loop((t, dt) => {
        acc += dt * (push.get() + pull.get()) * 0.16;
        while (acc > 1) { acc -= 1; const d = dots.find(q => q.st === 0); if (!d) break; [d.x, d.y] = inC(O, 70); d.tx = WX - 22; d.ty = 120 + R0() * 80; d.st = 1; }
        dots.forEach(d => {
          if (!d.st) { d.el.setAttribute('opacity', 0); return; }
          const dx = d.tx - d.x, dy = d.ty - d.y, L = Math.hypot(dx, dy), v = 95 * dt;
          if (L > v) { d.x += dx / L * v; d.y += dy / L * v; }
          else if (d.st === 1) { if (R0() < pass()) { d.st = 2; [d.tx, d.ty] = inC(D, 68); d.x = WX + 22; } else { d.st = 3; [d.tx, d.ty] = inC(O, 68); } }
          else { d.st = 0; }
          f.set(d.el, { cx: d.x.toFixed(1), cy: d.y.toFixed(1), opacity: 1, fill: d.st === 3 ? C.warm : C.ink });
        });
      });
    }
  });

  G.def('t6-migration-impacts', {
    t: 'Impacts of migration', k: 'dia', h: 350,
    c: 'Migrants move one way and remittances flow back. Green dots are benefits, red dots are problems. Tap a label, or press Hide labels and name each impact.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, 310, f.H, { fill: C.land, stroke: 'none' }); f.rect(330, 0, 310, f.H, { fill: '#e9e6df', stroke: 'none' });
      f.text(155, 26, 'Country of origin', { cls: 'b', al: 'middle' }); f.text(485, 26, 'Destination', { cls: 'b', al: 'middle' });
      f.arrow(210, 58, 430, 58, { stroke: C.teal, 'stroke-width': 3 }); f.text(320, 48, 'Migrants', { cls: 'sm b', al: 'middle', fill: C.teal });
      f.arrow(430, 90, 210, 90, { stroke: C.sun, 'stroke-width': 3 });
      f.label(320, 90, 'Remittances', { at: [320, 106], al: 'middle', col: C.good, d: 'money migrants send home. It raises family incomes and pays for food, school and housing in the country of origin.' });
      const cell = (x, y) => [x + 75, y + 62];
      /* origin: brain drain (a doctor leaving) */
      let [a, b] = cell(0, 130); person(f, a - 10, b, C.ink2); f.path(`M${a - 16} ${b - 9}h12M${a - 10} ${b - 14}v10`, { stroke: C.bad, 'stroke-width': 2 }); f.arrow(a + 6, b - 10, a + 40, b - 10, { stroke: C.teal, 'stroke-width': 1.6 });
      f.label(a - 10, b + 2, 'Brain drain', { at: [a, b + 26], al: 'middle', col: C.bad, d: 'the loss of young, educated and skilled workers, such as doctors and nurses.' });
      /* origin: older people left */
      [a, b] = cell(150, 130); person(f, a - 16, b, C.ink3, 0.95); f.line(a - 6, b - 12, a - 3, b, { stroke: C.ink2, 'stroke-width': 1.6 }); person(f, a + 14, b, C.ink3, 0.95); person(f, a + 34, b, C.ink2, 0.6);
      f.label(a + 14, b + 2, 'Older people', { at: [a + 4, b + 26], al: 'middle', col: C.bad, d: 'with young adults gone, an older population and children are left behind, farms are short of labour and families are split.' });
      /* origin: less unemployment */
      [a, b] = cell(0, 235); f.rect(a - 30, b - 30, 44, 30, { fill: C.built, stroke: C.ink2 }); f.path(`M${a - 34} ${b - 30}L${a - 8} ${b - 46}L${a + 18} ${b - 30}`, { stroke: C.ink2, fill: C.rock }); person(f, a + 32, b, C.ink2, 0.9);
      f.label(a - 8, b + 2, 'Fewer jobless', { at: [a, b + 26], al: 'middle', col: C.good, d: 'less unemployment and less pressure on services for the people who stay.' });
      /* origin: skills brought back */
      [a, b] = cell(150, 235); person(f, a + 10, b, C.teal); f.arrow(a - 4, b - 10, a - 38, b - 10, { stroke: C.teal, 'stroke-width': 1.6 }); f.rect(a + 22, b - 16, 16, 12, { fill: C.soil, stroke: C.ink2, rx: 2 });
      f.label(a + 10, b + 2, 'New skills', { at: [a + 4, b + 26], al: 'middle', col: C.good, d: 'migrants may return with new skills and savings.' });
      /* destination: fills job gaps (crane) */
      [a, b] = cell(330, 130); f.line(a - 20, b, a - 20, b - 50, { stroke: C.sun, 'stroke-width': 3 }); f.line(a - 26, b - 46, a + 26, b - 46, { stroke: C.sun, 'stroke-width': 3 }); f.line(a + 20, b - 46, a + 20, b - 30, { stroke: C.ink2, 'stroke-width': 1 }); f.rect(a + 14, b - 30, 12, 8, { fill: C.rock2, stroke: 'none' }); person(f, a + 4, b, C.teal, 0.9);
      f.label(a + 4, b + 2, 'Fills job gaps', { at: [a, b + 26], al: 'middle', col: C.good, d: 'migrants fill labour shortages, often in farming, construction and care work; they pay tax and spend money, and young migrants offset an ageing population.' });
      /* destination: busy services (hospital queue) */
      [a, b] = cell(480, 130); f.rect(a - 34, b - 40, 40, 40, { fill: '#fff', stroke: C.ink2 }); f.path(`M${a - 20} ${b - 26}h12M${a - 14} ${b - 32}v12`, { stroke: C.bad, 'stroke-width': 3 });
      person(f, a + 14, b, C.ink3, 0.8); person(f, a + 28, b, C.ink3, 0.8); person(f, a + 42, b, C.ink3, 0.8);
      f.label(a + 28, b + 2, 'Busy services', { at: [a + 4, b + 26], al: 'middle', col: C.bad, d: 'more pressure on housing, schools and health services in some areas.' });
      /* destination: cultural diversity */
      [a, b] = cell(330, 235); person(f, a - 18, b, C.clay); person(f, a, b, C.teal); person(f, a + 18, b, C.sun);
      f.label(a, b + 2, 'Diversity', { at: [a, b + 26], al: 'middle', col: C.good, d: 'cultural diversity: new foods, languages, festivals and ideas.' });
      /* destination: tension */
      [a, b] = cell(480, 235); person(f, a - 20, b, C.ink3); person(f, a + 20, b, C.ink3); f.path(`M${a - 6} ${b - 28}l6 6-6 6 6 6`, { stroke: C.bad, 'stroke-width': 2 });
      f.label(a, b + 2, 'Tension', { at: [a, b + 26], al: 'middle', col: C.bad, d: 'tension and discrimination can grow, and wages may be held down in some low-paid jobs.' });
    }
  });
})(window.GeoFig);
