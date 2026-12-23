/* Fresh Geography figures, topic 5: Climate change. Format: js/fig.js. */
(function (G) {
  'use strict';

  /* ---------- s5-1 Evidence and causes ---------- */
  G.def('t5-ice-core', {
    t: 'Reading an ice core', k: 'dia', h: 360,
    c: 'A drill cuts a long cylinder of ice out of an ice sheet. Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.path('M14 84 Q130 70 250 84 L250 316 L14 316Z', { fill: C.snow, stroke: C.ink3, 'stroke-width': 1.3 });
      f.path('M14 316 Q80 300 140 318 T250 312 L250 360 L14 360Z', { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.2 });
      let y = 92; for (let i = 0; i < 16; i++) { const g = 22 * Math.pow(0.84, i); y += g; if (y > 306) break; f.path(`M16 ${y.toFixed(1)} Q130 ${(y - 6).toFixed(1)} 248 ${y.toFixed(1)}`, { stroke: C.line, 'stroke-width': 1 }); }
      f.path('M112 78 L130 24 L148 78', { stroke: C.ink2, 'stroke-width': 2 }); f.line(118, 60, 142, 60, { stroke: C.ink2, 'stroke-width': 1.4 });
      f.line(130, 78, 130, 250, { stroke: C.ink, 'stroke-width': 2, 'stroke-dasharray': '5 4' });
      f.rect(124, 150, 12, 70, { fill: 'none', stroke: C.clay, 'stroke-width': 1.6 });
      f.path('M136 150 L300 30 M136 220 L300 340', { stroke: C.clay, 'stroke-width': 1, 'stroke-dasharray': '3 4' });
      const X0 = 300, X1 = 370;
      f.rect(X0, 30, X1 - X0, 310, { fill: '#f3f9fa', stroke: C.ink2, 'stroke-width': 1.5, rx: 6 });
      const R = f.rand(4); let yy = 34, k = 0;
      while (yy < 336) {
        const g = Math.max(3, 30 * Math.pow(0.86, k)); const y2 = Math.min(336, yy + g);
        f.rect(X0 + 1, yy, X1 - X0 - 2, y2 - yy, { fill: k % 2 ? '#e2eef1' : '#f7fbfc', stroke: 'none' });
        if (g > 7) for (let b = 0; b < Math.min(4, g / 7); b++) f.circle(X0 + 8 + R() * 54, yy + 3 + R() * (g - 6), 1.4 + R(), { fill: '#fff', stroke: C.ink3, 'stroke-width': 0.7 });
        yy = y2; k++;
      }
      f.circle(560, 112, 58, { fill: '#f3f9fa', stroke: C.ink2, 'stroke-width': 1.5 });
      f.path('M370 52 L506 88 M370 76 L518 150', { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 4' });
      [[540, 92, 9], [578, 84, 6], [560, 124, 11], [592, 130, 7], [528, 136, 6], [552, 72, 4]].forEach(([x, y, r]) => f.circle(x, y, r, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 }));
      f.text(560, 196, 'Close up', { cls: 'sm mute', al: 'middle' });
      f.label(130, 30, 'Drill', { at: [60, 34], al: 'end', dot: false, d: 'a hollow drill cuts out a long cylinder of ice, an <b>ice core</b>, from the Antarctic or Greenland ice sheet.' });
      f.label(60, 200, 'Ice sheet', { dot: false, d: 'snow builds up year after year and is pressed into ice, so the ice sheet holds a record of past climate.' });
      f.label(370, 46, 'Younger ice', { at: [400, 230], al: 'start', d: 'the top layers fell as snow most recently.' });
      f.label(370, 92, 'Annual layer', { at: [400, 262], al: 'start', d: 'each year’s snow forms a layer, so layers can be counted like tree rings. The types of oxygen and hydrogen atoms in the ice show the temperature when the snow fell.' });
      f.label(370, 330, 'Older ice', { at: [400, 330], al: 'start', d: 'the deepest ice is the oldest. The longest cores go back about 800,000 years. Deep layers are squashed thin by the weight above, so dates are less precise.' });
      f.label(560, 124, 'Air bubbles', { at: [600, 24], al: 'end', d: 'tiny bubbles of air trapped in the ice. Measuring the gases in them, such as carbon dioxide, shows past greenhouse gas levels.' });
      f.label(130, 250, 'Borehole', { at: [190, 292], al: 'start', d: 'the hole left by the drill; the core is lifted out in sections.' });
    }
  });

  G.def('t5-milankovitch', {
    t: 'Milankovitch cycles: the Earth’s orbit and tilt', k: 'sim', h: 340,
    c: 'Choose a cycle and watch it run. The changes are exaggerated so you can see them, and each cycle takes many thousands of years.',
    draw(f) {
      const C = f.C, ox = 190, oy = 162, A = 148, ex = 496, ey = 170, ER = 54;
      f.text(ox, 330, 'Orbit, from above', { cls: 'sm mute', al: 'middle' });
      f.text(ex, 330, 'The Earth’s axis', { cls: 'sm mute', al: 'middle' });
      const orbit = f.path('', { stroke: C.ink3, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' });
      const sun = f.circle(ox, oy, 18, { fill: C.sun, stroke: 'none' });
      const earth = f.circle(0, 0, 8, { fill: C.cool, stroke: '#fff', 'stroke-width': 1.5 });
      const shape = f.text(ox, oy + 54, '', { cls: 'sm b halo', al: 'middle' });
      f.line(ex, ey - 104, ex, ey + 104, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 4' });
      f.circle(ex, ey, ER, { fill: C.water, stroke: C.water2, 'stroke-width': 1.5 });
      const eq = f.line(0, 0, 0, 0, { stroke: C.paper, 'stroke-width': 1.6 });
      const axis = f.line(0, 0, 0, 0, { stroke: C.ink, 'stroke-width': 2.2 });
      const arc = f.path('', { stroke: C.clay, 'stroke-width': 1.6 });
      const wob = f.path('', { stroke: C.clay, 'stroke-width': 1.2, 'stroke-dasharray': '3 3', opacity: 0 });
      const tilt = f.text(ex + 22, 50, '', { cls: 'sm b halo', al: 'start', fill: C.clay });
      const yrs = f.text(ex, 300, '', { cls: 'sm halo', al: 'middle' });
      const M = [
        ['Eccentricity', 100000, 'The shape of the orbit changes from nearly circular to more oval (elliptical) and back, about every <b>100,000 years</b>. This changes how much solar energy the Earth gets when it is closest to and furthest from the sun.'],
        ['Obliquity', 41000, 'The tilt of the axis moves between about <b>22° and 24.5°</b> over about <b>41,000 years</b>. More tilt gives hotter summers and colder winters.'],
        ['Precession', 26000, 'The direction the axis points slowly wobbles, like a spinning top, in a cycle of about <b>26,000 years</b>. This changes which season happens when the Earth is closest to the sun.']
      ];
      let mode = 0;
      f.choice({ l: 'Cycle', o: M.map(m => m[0]), v: 0, on: i => { mode = i; f.out(M[i][2] + ' Together the cycles explain the pattern of <b>glacial</b> and <b>interglacial</b> periods.'); } });
      f.out(M[0][2] + ' Together the cycles explain the pattern of <b>glacial</b> and <b>interglacial</b> periods.');
      f.loop(t => {
        const p = (t * 0.12) % 1, wave = 0.5 - 0.5 * Math.cos(2 * Math.PI * p);
        const ba = mode === 0 ? 1 - 0.3 * wave : 0.97, B = A * ba, c = Math.sqrt(A * A - B * B);
        orbit.setAttribute('d', `M${ox + c - A} ${oy} a${A} ${B} 0 1 0 ${2 * A} 0 a${A} ${B} 0 1 0 ${-2 * A} 0`);
        const th = t * 0.9; f.set(earth, { cx: (ox + c + A * Math.cos(th)).toFixed(1), cy: (oy + B * Math.sin(th)).toFixed(1) });
        f.set(sun, { cx: ox, cy: oy });
        f.say(shape, mode === 0 ? (ba > 0.9 ? 'Nearly circular' : 'More oval') : '');
        let tl = 23.4, shown = 23.4, side = 1;
        if (mode === 1) { tl = 22 + 2.5 * wave; shown = tl; }
        if (mode === 2) { side = Math.cos(2 * Math.PI * p); shown = 23.4 * side; }
        const a = (mode === 1 ? (tl - 23.25) * 4 + 23.25 : shown) * Math.PI / 180, sx = Math.sin(a), cy2 = Math.cos(a);
        f.set(axis, { x1: (ex - sx * 96).toFixed(1), y1: (ey + cy2 * 96).toFixed(1), x2: (ex + sx * 96).toFixed(1), y2: (ey - cy2 * 96).toFixed(1) });
        f.set(eq, { x1: (ex - cy2 * ER).toFixed(1), y1: (ey - sx * ER).toFixed(1), x2: (ex + cy2 * ER).toFixed(1), y2: (ey + sx * ER).toFixed(1) });
        const r = 70, a0 = -Math.PI / 2, a1 = a0 + a;
        f.set(arc, { d: `M${ex} ${ey - r} A${r} ${r} 0 0 ${a > 0 ? 1 : 0} ${(ex + r * Math.cos(a1)).toFixed(1)} ${(ey + r * Math.sin(a1)).toFixed(1)}` });
        f.set(wob, { d: `M${ex - 40} ${ey - 92} a40 9 0 1 0 80 0 a40 9 0 1 0 -80 0`, opacity: mode === 2 ? 1 : 0 });
        f.say(tilt, mode === 2 ? 'Wobble' : `Tilt ${tl.toFixed(1)}°`);
        f.say(yrs, `Year ${f.fx(Math.round(p * M[mode][1] / 1000) * 1000)} of about ${f.fx(M[mode][1])}`);
      });
    }
  });

  G.def('t5-natural-causes', {
    t: 'Sunspots and volcanoes', k: 'sim', h: 390,
    c: 'Choose a natural cause and move through time. The temperature line comes from a simple model; the size of the volcanic cooling matches the notes (Pinatubo, 1991).',
    draw(f) {
      const C = f.C, gx0 = 70, gx1 = 610, gy0 = 216, gy1 = 338, GR = 176;
      f.rect(0, 0, f.W, GR, { fill: C.sky, stroke: 'none' });
      const strat = f.rect(0, 34, f.W, 46, { fill: C.grey, stroke: 'none', opacity: 0 });
      const stratT = f.text(626, 28, 'Stratosphere', { cls: 'sm mute', al: 'end' });
      const sunG = f.g(); f.circle(46, 46, 30, { fill: C.sun, stroke: 'none' }, sunG);
      const spots = []; [[36, 38], [54, 52], [44, 60], [60, 34], [30, 52], [50, 30], [40, 48], [64, 48]].forEach(([x, y]) => spots.push(f.circle(x, y, 3, { fill: C.clay, stroke: 'none', opacity: 0 }, sunG)));
      const volc = f.g(); f.path('M330 176 L404 104 L420 104 L500 176Z', { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1.2 }, volc);
      const plume = f.path('M412 104 Q396 84 410 62 Q440 42 470 58 Q500 42 520 60', { stroke: C.grey, 'stroke-width': 14, opacity: 0 }, volc);
      const rays = f.g();
      f.rect(0, GR, f.W, 2, { fill: C.land2, stroke: 'none' });
      const gG = f.g(), curve = f.path('', { stroke: C.ink3, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }), done = f.path('', { stroke: C.warm, 'stroke-width': 3 }), dot = f.circle(0, 0, 5, { fill: C.warm, stroke: '#fff' });
      const ytitle = f.text(gx0 - 4, gy0 - 16, '', { cls: 'sm b', al: 'start' }), xtitle = f.text((gx0 + gx1) / 2, 380, '', { cls: 'sm', al: 'middle' });
      let mode = 0;
      const sV = f.slider({ l: 'Years after the eruption', min: 0, max: 5, step: 0.25, v: 1, fmt: v => (v === 1 ? '1 year' : String(v) + ' years'), on: upd });
      const sS = f.slider({ l: 'Year', min: 0, max: 22, step: 1, v: 3, fmt: v => v + (v === 1 ? ' year' : ' years'), on: upd });
      const show = (s, on) => { s.el.closest('label').style.display = on ? '' : 'none'; };
      f.choice({ l: 'Cause', o: ['Volcanic eruption', 'Sunspot cycle', 'Maunder Minimum'], v: 0, on: i => { mode = i; upd(); } });
      const VT = t => -0.5 * (t / 1) * Math.exp(1 - t / 1), VA = t => t < 0.3 ? t / 0.3 : Math.exp(-(t - 0.3) / 0.9);
      const SN = y => 0.5 - 0.5 * Math.cos(2 * Math.PI * y / 11);
      function axes() {
        f.clear(gG);
        f.line(gx0, gy0, gx0, gy1, {}, gG); f.line(gx0, gy1, gx1, gy1, {}, gG);
        if (mode === 0) {
          for (let k = 0; k <= 3; k++) { const v = -k * 0.2, y = gy0 + (gy1 - gy0) * (-v / 0.6); f.line(gx0, y, gx1, y, { stroke: C.faint, 'stroke-width': 1 }, gG); f.text(gx0 - 8, y + 4, f.fx(v, 1), { cls: 'sm mute', al: 'end' }, gG); }
          for (let t = 0; t <= 5; t++) f.text(gx0 + (gx1 - gx0) * t / 5, gy1 + 16, String(t), { cls: 'sm mute', al: 'middle' }, gG);
        } else {
          f.text(gx0 - 8, gy0 + 18, 'More', { cls: 'sm mute', al: 'end' }, gG); f.text(gx0 - 8, gy1 - 6, 'Less', { cls: 'sm mute', al: 'end' }, gG);
          for (let y = 0; y <= 22; y += 11) f.text(gx0 + (gx1 - gx0) * y / 22, gy1 + 16, String(y), { cls: 'sm mute', al: 'middle' }, gG);
        }
      }
      function upd() {
        show(sV, mode === 0); show(sS, mode > 0); axes();
        f.clear(rays);
        f.say(ytitle, mode === 0 ? 'Change in global temperature (°C)' : 'Energy given out by the sun');
        f.say(xtitle, mode === 0 ? 'Years after the eruption' : 'Years');
        if (mode === 0) {
          const t = sV.get(), a = VA(t), X = q => gx0 + (gx1 - gx0) * q / 5, Y = v => gy0 + (gy1 - gy0) * (-v / 0.6);
          let d = '', dd = ''; for (let q = 0; q <= 5.001; q += 0.1) { d += (q ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Y(VT(q)).toFixed(1); if (q <= t + 0.001) dd += (q ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Y(VT(q)).toFixed(1); }
          curve.setAttribute('d', d); done.setAttribute('d', dd || `M${X(0)} ${Y(0)}`); f.set(dot, { cx: X(t).toFixed(1), cy: Y(VT(t)).toFixed(1) });
          strat.setAttribute('opacity', (0.55 * a).toFixed(2)); stratT.setAttribute('opacity', 1);
          plume.setAttribute('opacity', t < 0.5 ? 0.8 : 0); volc.setAttribute('opacity', 1); spots.forEach(s => s.setAttribute('opacity', 0));
          [140, 220, 300].forEach((x, i) => {
            const back = a > 0.15 + i * 0.3;
            f.line(x - 60, 20, back ? x : x + 60, back ? 60 : GR, { stroke: C.sun, 'stroke-width': 1.6 }, rays);
            if (back) f.arrow(x, 60, x + 50, 14, { stroke: C.sun, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, rays);
          });
          f.out(t < 0.3 ? 'A large explosive eruption throws ash and <b>sulfur dioxide</b> high into the stratosphere.'
            : t <= 3 ? `The sulfur dioxide forms tiny droplets (<b>aerosols</b>) that reflect sunlight back to space, so the Earth <b>cools</b>. Here the world is about <b>${f.fx(-VT(t), 1)} °C</b> cooler than before.`
              : 'The aerosols have fallen out of the atmosphere, so the cooling fades. A volcanic eruption cools the Earth for only <b>one to three years</b>.');
        } else {
          const y = sS.get(), X = q => gx0 + (gx1 - gx0) * q / 22, Y = v => gy0 + 22 + (gy1 - gy0 - 44) * (1 - v);
          const lvl = q => mode === 1 ? 0.35 + 0.3 * SN(q) : 0.3;
          let d = '', dd = ''; for (let q = 0; q <= 22.001; q += 0.25) { d += (q ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Y(lvl(q)).toFixed(1); if (q <= y + 0.001) dd += (q ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Y(lvl(q)).toFixed(1); }
          curve.setAttribute('d', d); done.setAttribute('d', dd || `M${X(0)} ${Y(lvl(0))}`); f.set(dot, { cx: X(y).toFixed(1), cy: Y(lvl(y)).toFixed(1) });
          strat.setAttribute('opacity', 0); stratT.setAttribute('opacity', 0); volc.setAttribute('opacity', 0);
          const n = mode === 1 ? Math.round(SN(y) * 8) : 0; spots.forEach((s, i) => s.setAttribute('opacity', i < n ? 1 : 0));
          [150, 260, 370, 480].forEach(x => f.line(x - 60, 20, x + 60, GR, { stroke: C.sun, 'stroke-width': mode === 1 ? 1.4 + SN(y) : 1.4 }, rays));
          f.out(mode === 1 ? `${n > 5 ? 'Many sunspots: the sun is more active and gives out <b>slightly more energy</b>.' : n < 3 ? 'Few sunspots: the sun gives out <b>slightly less energy</b>.' : 'The number of sunspots is changing.'} The number rises and falls in a cycle of about <b>11 years</b>. The change is small and cannot explain the warming since the mid-1900s.`
            : 'During the <b>Maunder Minimum</b> (about 1645 to 1715) there were very few sunspots, so the sun gave out slightly less energy. It came during the coldest part of the <b>Little Ice Age</b>.');
        }
      }
      upd();
    }
  });

  G.def('t5-greenhouse', {
    t: 'The greenhouse effect', k: 'sim', h: 380,
    c: 'Short-wave energy from the sun warms the ground; the ground gives off long-wave heat. Add or remove greenhouse gases and watch how much heat is sent back down. Temperatures between the two values in the notes come from a simple model.',
    draw(f) {
      const C = f.C, GY = 300, AT = 66, AB = 176;
      f.rect(0, 0, f.W, AT, { fill: '#dfe6ee', stroke: 'none' });
      f.rect(0, AT, f.W, AB - AT, { fill: C.sky, stroke: 'none' });
      f.rect(0, AB, f.W, GY - AB, { fill: '#f2f6f2', stroke: 'none' });
      f.rect(0, GY, f.W, f.H - GY, { fill: C.land, stroke: 'none' });
      f.path(`M0 ${GY} L${f.W} ${GY}`, { stroke: C.land2, 'stroke-width': 1.4 });
      f.circle(30, 28, 18, { fill: C.sun, stroke: 'none' });
      f.text(70, 34, 'Space', { cls: 'sm mute', al: 'start' });
      f.text(14, AB - 10, 'Atmosphere', { cls: 'sm mute halo', al: 'start' });
      f.text(14, GY + 24, 'Earth’s surface', { cls: 'sm mute', al: 'start' });
      f.line(250, 328, 280, 328, { stroke: C.sun, 'stroke-width': 2.4 }); f.text(288, 333, 'Short-wave (sunlight)', { cls: 'sm', al: 'start' });
      f.path('M250 358 q4 -4 8 0 t8 0 t8 0 t6 0', { stroke: C.warm, 'stroke-width': 2.4 }); f.text(288, 363, 'Long-wave (heat)', { cls: 'sm', al: 'start' });
      const R = f.rand(9), mol = [], mG = f.g();
      for (let i = 0; i < 24; i++) mol.push(f.circle(40 + R() * 480, AT + 10 + R() * (AB - AT - 20), 4, { fill: C.slate, stroke: '#fff', 'stroke-width': 1, opacity: 0 }, mG));
      const molT = f.label(0, 0, 'Greenhouse gases', { dot: false, d: 'gases such as water vapour, carbon dioxide, methane and nitrous oxide that absorb heat and send some of it back towards the surface.' });
      molT.setAttribute('transform', `translate(270 ${AB - 30})`);
      const TX = 588, T0 = 330, T1 = 120, TT = v => T0 + (T1 - T0) * (v + 30) / 70;
      f.rect(TX - 8, T1 - 10, 16, T0 - T1 + 10, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.3, rx: 8 });
      f.circle(TX, T0 + 12, 14, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1.3 });
      const merc = f.rect(TX - 4, 0, 8, 0, { fill: C.warm, stroke: 'none' });
      [[-18, '−18 °C'], [15, '15 °C']].forEach(([v, s]) => { f.line(TX - 12, TT(v), TX - 20, TT(v), { stroke: C.ink2, 'stroke-width': 1.2 }); f.text(TX - 24, TT(v) + 4, s, { cls: 'sm b halo', al: 'end' }); });
      const ph = [], pG = f.g();
      for (let i = 0; i < 26; i++) ph.push({ el: f.path('', { stroke: C.sun, 'stroke-width': 2.2 }, pG), x: 0, y: 0, s: 0, wait: R() * 3 });
      let p = 0;
      const gas = f.slider({ l: 'Greenhouse gases', min: 0, max: 2, step: 0.25, v: 1, fmt: v => v === 0 ? 'none' : v < 1 ? 'less than natural' : v === 1 ? 'natural level' : 'extra from people', on: upd });
      function upd() {
        const g = gas.get(); p = g === 0 ? 0 : 0.5 * g / (0.45 + 0.55 * g);
        mol.forEach((m, i) => m.setAttribute('opacity', i < Math.round(g * 9) ? 1 : 0));
        molT.setAttribute('opacity', g > 0 ? 1 : 0);
        const T = -18 + 33 * p / 0.5;
        f.set(merc, { y: TT(T).toFixed(1), height: (T0 - TT(T) + 4).toFixed(1) });
        f.out(g === 0 ? 'With no greenhouse gases, nearly all the long-wave heat escapes to space. The Earth’s average temperature would be about <b>−18 °C</b>.'
          : g < 1 ? 'With fewer greenhouse gases, less heat is sent back to the surface, so the Earth would be colder than it is.'
            : g === 1 ? 'The <b>natural greenhouse effect</b>: greenhouse gases absorb some of the long-wave heat and send it back towards the surface, keeping the Earth at about <b>15 °C</b>, warm enough for life.'
              : 'The <b>enhanced greenhouse effect</b>: people add more greenhouse gases (burning fossil fuels, deforestation, farming), so more heat is trapped and the Earth <b>warms</b> above its natural level.');
      }
      upd();
      const spawn = q => { q.s = 0; q.x = 70 + R() * 380; q.y = -10; q.dx = 0.25; };
      ph.forEach(spawn);
      f.loop((t, dt) => {
        ph.forEach(q => {
          if (q.wait > 0) { q.wait -= dt; q.el.setAttribute('d', ''); return; }
          const v = 150 * dt;
          if (q.s === 0) { q.y += v; q.x += v * q.dx; if (q.y >= GY) { q.s = 1; q.y = GY; q.turn = AT + R() * (AB - AT); } }
          else if (q.s === 1) { q.y -= v; if (q.turn && q.y <= q.turn) { if (R() < p) { q.s = 2; } q.turn = 0; } if (q.y < -10) { spawn(q); q.wait = R() * 0.6; } }
          else { q.y += v; if (q.y >= GY) { q.s = 1; q.turn = AT + R() * (AB - AT); } }
          if (q.s === 0) f.set(q.el, { d: `M${(q.x - 5).toFixed(1)} ${(q.y - 20).toFixed(1)} L${q.x.toFixed(1)} ${q.y.toFixed(1)}`, stroke: C.sun });
          else {
            const dir = q.s === 1 ? 1 : -1; let d = '';
            for (let k = 0; k <= 8; k++) { const yy = q.y + dir * k * 3; d += (k ? 'L' : 'M') + (q.x + Math.sin((yy - t * 40 * dir) / 3.2) * 3.5).toFixed(1) + ' ' + yy.toFixed(1); }
            f.set(q.el, { d, stroke: C.warm });
          }
        });
      });
    }
  });

  G.def('t5-ghg-sources', {
    t: 'Where greenhouse gases come from', k: 'dia', h: 380,
    c: 'The main human sources of greenhouse gases. Tap a label to see which gas it gives off and why, or press Hide labels and name them.',
    draw(f) {
      const C = f.C, GY = 300;
      f.rect(0, 0, f.W, GY, { fill: C.sky, stroke: 'none' });
      f.rect(0, GY, f.W, f.H - GY, { fill: C.land, stroke: 'none' });
      f.rect(0, 318, 250, 16, { fill: C.road, stroke: 'none' });
      f.path('M0 326 L250 326', { stroke: '#fff', 'stroke-width': 1, 'stroke-dasharray': '8 8' });
      f.path('M28 300 L28 214 L52 214 L52 300Z M60 300 Q70 260 62 226 L106 226 Q98 260 108 300Z', { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 });
      f.rect(14, 262, 110, 38, { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 });
      f.path('M40 210 Q30 190 44 176 Q60 160 52 140', { stroke: C.grey, 'stroke-width': 10, opacity: 0.6 });
      [[150, 270], [190, 274]].forEach(([x, y]) => { f.rect(x, y, 30, 30, { fill: '#f1e6d2', stroke: C.ink2, 'stroke-width': 1.2 }); f.path(`M${x - 4} ${y} L${x + 15} ${y - 16} L${x + 34} ${y}Z`, { fill: C.clay, stroke: C.ink2, 'stroke-width': 1.2 }); f.rect(x + 20, y - 18, 6, 12, { fill: C.rock2, stroke: 'none' }); });
      [[40, 312], [150, 330]].forEach(([x, y]) => { f.rect(x, y - 10, 36, 12, { fill: C.cool, stroke: C.ink2, 'stroke-width': 1, rx: 3 }); f.circle(x + 8, y + 3, 3.5, { fill: C.ink, stroke: 'none' }); f.circle(x + 28, y + 3, 3.5, { fill: C.ink, stroke: 'none' }); });
      [[276, 286], [326, 290]].forEach(([x, y]) => { f.path(`M${x} ${y} q0 -14 16 -14 h18 q10 0 10 12 v2Z`, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 }); f.circle(x + 12, y - 8, 3, { fill: C.ink, stroke: 'none' }); f.path(`M${x + 4} ${y} v10 M${x + 34} ${y} v10`, { stroke: C.ink2, 'stroke-width': 1.6 }); f.rect(x + 40, y - 16, 10, 8, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2, rx: 3 }); });
      f.rect(384, 296, 70, 6, { fill: C.soil, stroke: 'none' });
      f.path('M390 290 h26 v-14 h10 l8 14 h4 v8 h-48Z', { fill: C.warm, stroke: C.ink2, 'stroke-width': 1.2 });
      f.circle(398, 298, 6, { fill: C.ink, stroke: 'none' }); f.circle(430, 299, 4.5, { fill: C.ink, stroke: 'none' });
      [[452, 286], [458, 280], [464, 288]].forEach(([x, y]) => f.circle(x, y, 1.8, { fill: C.ink3, stroke: 'none' }));
      f.rect(476, 292, 70, 10, { fill: C.water, stroke: C.water2, 'stroke-width': 1 });
      for (let x = 482; x < 544; x += 10) f.path(`M${x} 294 l-3 -12 M${x} 294 l0 -14 M${x} 294 l3 -12`, { stroke: C.leaf, 'stroke-width': 1.2 });
      [[574, 300], [606, 300], [626, 300]].forEach(([x, y], i) => { f.rect(x - 3, y - 34, 6, 34, { fill: C.soil2, stroke: 'none' }); f.circle(x, y - 46, 15, { fill: i === 1 ? C.rock2 : C.leaf, stroke: C.veg2, 'stroke-width': 1 }); f.path(`M${x - 8} ${y - 34} C${x - 12} ${y - 46} ${x - 2} ${y - 50} ${x} ${y - 64} C${x + 4} ${y - 52} ${x + 12} ${y - 48} ${x + 8} ${y - 34}Z`, { fill: C.hot, stroke: C.lava, 'stroke-width': 1 }); });
      f.path('M590 240 Q580 210 598 190 Q614 170 604 150', { stroke: C.grey, 'stroke-width': 10, opacity: 0.6 });
      f.label(48, 214, 'Power station', { at: [20, 120], al: 'start', d: 'burning <b>coal, oil and gas</b> to make electricity releases <b>carbon dioxide</b>. Burning fossil fuels is the largest human cause.' });
      f.label(196, 262, 'Homes', { at: [196, 186], d: 'heating and cooking with fossil fuels release <b>carbon dioxide</b>.' });
      f.label(58, 312, 'Traffic', { at: [20, 362], al: 'start', d: 'vehicles burning petrol and diesel release <b>carbon dioxide</b>.' });
      f.label(310, 274, 'Cattle', { at: [310, 150], d: 'cattle and other livestock produce <b>methane</b> as they digest food. Methane traps much more heat per molecule than carbon dioxide.' });
      f.label(412, 282, 'Machinery', { at: [400, 236], d: 'farm machinery burns fuel, releasing <b>carbon dioxide</b>.' });
      f.label(460, 284, 'Fertiliser', { at: [470, 186], d: 'nitrogen fertilisers release <b>nitrous oxide</b>, which traps much more heat per molecule than carbon dioxide.' });
      f.label(512, 296, 'Rice paddy', { at: [512, 338], d: 'flooded rice paddies release <b>methane</b>.' });
      f.label(606, 254, 'Deforestation', { at: [626, 110], al: 'end', d: 'burning and cutting forests releases the carbon the trees stored as <b>carbon dioxide</b>, and leaves fewer trees to absorb it.' });
    }
  });

  /* ---------- s5-2 Impacts ---------- */
  G.def('t5-sea-level', {
    t: 'Sea-level rise on a low coast', k: 'sim', h: 350,
    c: 'Raise the sea and add a storm. The IPCC projects a rise of roughly 0.3 to 1 m by 2100. The land heights and the storm come from a simple model, and heights are stretched a lot.',
    draw(f) {
      const C = f.C, Y = h => 214 - h * 74;
      const PTS = [[0, -3], [120, -1.4], [170, -0.25], [200, 0.25], [226, 0.6], [246, 1.05], [266, 0.62], [292, 0.36], [380, 0.42], [420, 0.72], [440, 0.86], [520, 0.92], [560, 1.2], [640, 1.6]];
      const land = x => { for (let i = 1; i < PTS.length; i++) if (x <= PTS[i][0]) { const a = PTS[i - 1], b = PTS[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 1.6; };
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const water = f.path('', { fill: C.sea, stroke: C.water2, 'stroke-width': 1.2 });
      let d = 'M0 ' + Y(-3); for (let x = 0; x <= 640; x += 4) d += ` L${x} ${Y(land(x)).toFixed(1)}`; d += ` L640 ${f.H} L0 ${f.H}Z`;
      f.path(d, { fill: C.land, stroke: C.land2, 'stroke-width': 1.4 });
      f.path(`M166 ${Y(land(166))} L210 ${Y(land(210))} L246 ${Y(1.05)} L262 ${Y(land(262))}`, { stroke: C.sand, 'stroke-width': 5 });
      const salt = f.path('', { stroke: C.deep, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' });
      const saltT = f.text(0, 0, 'Salt water', { cls: 'sm halo', al: 'start', fill: C.deep });
      f.text(626, 330, 'Fresh groundwater', { cls: 'sm halo mute', al: 'end' });
      const crops = []; for (let x = 300; x <= 372; x += 12) { const g = f.g(); f.path(`M${x} ${Y(land(x))} l-4 -10 M${x} ${Y(land(x))} l0 -12 M${x} ${Y(land(x))} l4 -10`, { stroke: C.leaf, 'stroke-width': 1.6 }, g); crops.push({ x, g }); }
      const houses = [450, 478, 506].map(x => { const y = Y(land(x)), g = f.g(); f.rect(x - 9, y - 16, 18, 16, { fill: '#f1e6d2', stroke: C.ink2, 'stroke-width': 1.1 }, g); f.path(`M${x - 12} ${y - 16} L${x} ${y - 27} L${x + 12} ${y - 16}Z`, { fill: C.clay, stroke: C.ink2, 'stroke-width': 1.1 }, g); return { x, g }; });
      const top = f.path('', { stroke: C.water2, 'stroke-width': 1.6 });
      f.line(0, Y(0), 160, Y(0), { stroke: C.ink, 'stroke-width': 1.2, 'stroke-dasharray': '3 4' });
      f.text(12, Y(0) + 18, 'Sea level today', { cls: 'sm halo', al: 'start' });
      f.path(`M20 ${Y(0.3)} h-6 V${Y(1)} h6`, { stroke: C.clay, 'stroke-width': 1.6 });
      f.text(24, Y(1) + 4, 'IPCC range for 2100', { cls: 'sm halo', al: 'start', fill: C.clay });
      f.label(246, Y(1.05), 'Dune', { at: [246, 64], d: 'a ridge of sand that protects the low land behind it, until the sea is high enough to wash over it.' });
      f.label(336, Y(0.4) - 12, 'Farmland', { at: [336, 100], dot: false, d: 'low fields behind the dune. Flooding and salt water getting into the soil spoil the crops.' });
      f.label(478, Y(0.9) - 28, 'Village', { at: [478, 100], dot: false, d: 'homes on slightly higher ground. If they flood often, people may have to move.' });
      const rise = f.slider({ l: 'Sea-level rise', min: 0, max: 1, step: 0.1, v: 0, fmt: v => f.fx(v, 1) + ' m', on: upd });
      const storm = f.choice({ l: 'Weather', o: ['Calm', 'Storm'], v: 0, on: upd });
      function upd() {
        const s = rise.get(), st = storm.get() === 1, L = s + (st ? 0.6 : 0);
        let xs = 0; while (xs < 640 && land(xs) < L) xs += 2;
        let w = `M0 ${Y(L).toFixed(1)} L${xs} ${Y(L).toFixed(1)}`; for (let x = xs; x >= 0; x -= 4) w += ` L${x} ${Y(land(x)).toFixed(1)}`; w += ` L0 ${Y(-3)}Z`;
        water.setAttribute('d', w);
        let tp = ''; for (let x = 0; x <= xs; x += 8) tp += (x ? 'L' : 'M') + x + ' ' + (Y(L) + (st ? Math.sin(x / 14) * 5 : 0)).toFixed(1); top.setAttribute('d', tp);
        let sx = 0; while (sx < 640 && land(sx) < s) sx += 2;
        const reach = Math.min(560, sx + 90 + 150 * s);
        salt.setAttribute('d', `M${sx} ${(Y(land(sx)) + 4).toFixed(1)} Q${(sx + reach) / 2} ${(Y(land((sx + reach) / 2)) + 60).toFixed(1)} ${reach.toFixed(0)} ${f.H}`);
        f.set(saltT, { x: (sx + 30).toFixed(0), y: (Y(land(sx + 30)) + 36).toFixed(1) });
        const farm = xs > 300, vil = xs > 450;
        crops.forEach(c => c.g.setAttribute('opacity', xs > c.x ? 0.25 : 1));
        houses.forEach(h => h.g.setAttribute('opacity', xs > h.x ? 0.45 : 1));
        const bits = [];
        if (L > 0.3 && L <= 1.05) bits.push('The beach is drowned and waves erode the <b>dune</b>.');
        if (farm) bits.push('The sea washes over the dune and <b>floods the farmland</b>.');
        if (vil) bits.push('The <b>village floods</b>; people may have to move.');
        f.out(`<b>${f.fx(s, 1)} m rise${st ? ' plus a storm' : ''}.</b> ${bits.join(' ') || (s === 0 ? 'Today’s coast: the dune keeps the sea off the low land.' : 'The beach gets narrower.')} ${s > 0 ? 'Salt water also seeps further inland underground, spoiling soils and drinking water.' : ''}`);
      }
      upd();
    }
  });

  G.def('t5-impact-scales', {
    t: 'Impacts at different scales', k: 'dia', h: 400,
    c: 'Climate change affects places at local, national and global scale. Tap a label to see more, or press Hide labels and test yourself.',
    draw(f) {
      const C = f.C, cx = 320, cy = 206;
      f.path(`M${cx - 310} ${cy} a310 190 0 1 0 620 0 a310 190 0 1 0 -620 0`, { fill: '#e8f0ec', stroke: C.teal, 'stroke-width': 1.4 });
      f.path(`M${cx - 226} ${cy} a226 126 0 1 0 452 0 a226 126 0 1 0 -452 0`, { fill: '#f6efd9', stroke: C.clay, 'stroke-width': 1.4 });
      f.path(`M${cx - 132} ${cy} a132 64 0 1 0 264 0 a132 64 0 1 0 -264 0`, { fill: '#fff', stroke: C.warm, 'stroke-width': 1.4 });
      f.text(cx, cy - 38, 'Local', { cls: 'sm b', al: 'middle', fill: C.warm });
      f.text(cx, cy - 98, 'National', { cls: 'sm b', al: 'middle', fill: C.clay });
      f.text(cx, cy - 162, 'Global', { cls: 'sm b', al: 'middle', fill: C.teal });
      const L = (x, y, s, d) => f.label(x, y, s, { dot: false, d });
      L(cx, cy - 18, 'Flooded village', 'a village on a low coast or river is flooded more often, damaging homes and fields.');
      L(cx, cy + 12, 'Failed harvest', 'drought or floods destroy a farm’s crops, so a family loses food and income.');
      L(cx - 150, cy - 70, 'Economic losses', 'storms, floods and droughts damage roads, buildings and farms, costing a country a lot of money.');
      L(cx + 150, cy - 70, 'Moving inland', 'people move away from coasts that flood and erode, migrating within the country.');
      L(cx, cy + 86, 'Heatwaves', 'more frequent and more intense heatwaves harm health across a country, especially for elderly people.');
      L(cx - 200, cy - 150, 'Sea-level rise', 'rising seas threaten low-lying islands, deltas and coastal cities around the world.');
      L(cx + 200, cy - 150, 'Food prices', 'when harvests fail in many places, food prices rise around the world, threatening food security.');
      L(cx - 230, cy + 120, 'Climate migration', 'people forced to leave their countries because of climate impacts.');
      L(cx + 230, cy + 120, 'Coral bleaching', 'warmer oceans cause coral bleaching on reefs around the world.');
      f.text(cx, cy + 176, 'Most impacts fall hardest on the poorest people', { cls: 'sm halo', al: 'middle' });
    }
  });

  /* ---------- s5-3 Managing climate change ---------- */
  G.def('t5-agreements', {
    t: 'International climate agreements', k: 'dia', h: 300,
    c: 'A timeline of the agreements in the notes. Tap a label to see what each one did, or press Hide labels and test yourself.',
    draw(f) {
      const C = f.C, X = y => 64 + (y - 1990) * 14, LY = 150;
      f.arrow(26, LY, 626, LY, { stroke: C.ink2, 'stroke-width': 2 });
      for (let y = 1990; y <= 2025; y += 5) { f.line(X(y), LY - 5, X(y), LY + 5, { stroke: C.ink2, 'stroke-width': 1.4 }); f.text(X(y) + (y === 2020 ? 8 : 0), LY + (y % 10 ? -12 : 22), String(y), { cls: 'sm mute', al: y === 2020 ? 'end' : 'middle' }); }
      const E = (yr, s, row, d, col) => { const up = row < 0, y = up ? LY + row * 44 - 8 : LY + row * 44 + 18; return f.label(X(yr), LY, s, { at: [X(yr), y], col, d, cls: 'sm' }); };
      E(1992, '1992 UNFCCC', -1, 'the UN Framework Convention on Climate Change, agreed at the Rio Earth Summit. It set up the yearly climate talks (the COPs).');
      E(1997, '1997 Kyoto', 2, 'the <b>Kyoto Protocol</b> set legally binding targets for richer countries to cut emissions. It came into force in 2005, but the USA never ratified it and countries such as China and India had no targets.');
      E(2008, '2008 UK Act', -2, 'the UK’s <b>Climate Change Act</b>, which now sets a target of <b>net zero</b> emissions by 2050.');
      E(2015, '2015 Paris', 2, 'the <b>Paris Agreement</b>: keep warming well below 2 °C and try to limit it to 1.5 °C. Every country sets its own targets (NDCs) and updates them every five years. They are voluntary.');
      f.label(X(2020), LY, '2020 USA leaves', { at: [X(2020), LY - 52], al: 'end', col: C.bad, cls: 'sm', d: 'the USA left the Paris Agreement in 2020, rejoined in 2021, and left again in January 2026.' });
      E(2021, '2021 Glasgow', 1, 'the Glasgow COP added commitments on coal.');
      E(2023, '2023 Dubai', -2, 'the Dubai COP added a commitment to move away from fossil fuels.');
    }
  });

  G.def('t5-mitigation-adaptation', {
    t: 'Mitigation or adaptation?', k: 'sim', h: 380,
    c: 'Sort each response: does it tackle the cause (mitigation) or deal with the effects (adaptation)? Tap a box, or use the buttons under the picture.',
    draw(f) {
      const C = f.C;
      const ITEMS = [
        ['Wind farms', 0, 'Renewable energy replaces fossil fuels, so fewer greenhouse gases are released.'],
        ['Sea walls', 1, 'Sea walls protect people from rising seas and storms; they do not reduce emissions.'],
        ['Planting forests', 0, 'Trees absorb carbon dioxide from the atmosphere.'],
        ['Drought-resistant crops', 1, 'These help farmers cope with hotter, drier weather.'],
        ['Home insulation', 0, 'Better energy efficiency means less fuel is burned.'],
        ['Early warning systems', 1, 'Warnings help people escape storms and floods; they do not change the climate.'],
        ['Electric buses', 0, 'Public transport and electric vehicles cut emissions from burning fuel.'],
        ['Restoring mangroves', 1, 'Restored mangroves protect coasts from storms and rising seas.'],
        ['Carbon capture', 0, 'Carbon capture and storage traps carbon dioxide before it reaches the atmosphere.'],
        ['Storing water', 1, 'Storing water helps people get through droughts.']
      ];
      const order = ITEMS.map((x, i) => i), R = f.rand(17); for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      f.rect(170, 14, 300, 66, { fill: '#fff', stroke: C.ink3, 'stroke-width': 1.4, rx: 12 });
      const card = f.text(320, 54, '', { cls: 'lg', al: 'middle' }), count = f.text(320, 100, '', { cls: 'sm mute', al: 'middle' });
      const bins = [['Mitigation', 'Tackles the cause', C.teal, 16], ['Adaptation', 'Deals with the effects', C.clay, 330]].map(([n, s, col, x], k) => {
        const g = f.g({ tabindex: 0, role: 'button', 'aria-label': n, style: 'cursor:pointer' });
        f.rect(x, 118, 294, 250, { fill: '#fff', stroke: col, 'stroke-width': 1.8, rx: 12 }, g);
        f.text(x + 147, 144, n, { cls: 'b', al: 'middle', fill: col }, g); f.text(x + 147, 172, s, { cls: 'sm mute', al: 'middle' }, g);
        const list = f.g({}, g);
        g.addEventListener('click', () => put(k)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); put(k); } });
        return { x, col, list, n: 0 };
      });
      let at = 0, tries = 0, right = 0;
      function show() {
        if (at >= order.length) { f.say(card, 'All sorted!'); f.say(count, `${right} of ${order.length} right first time`); return; }
        f.say(card, ITEMS[order[at]][0]); f.say(count, `${at + 1} of ${order.length}`);
      }
      function put(k) {
        if (at >= order.length) return;
        const it = ITEMS[order[at]];
        if (it[1] !== k) { tries++; f.out(`<b>Not quite.</b> ${it[2]} So it is <b>${it[1] ? 'adaptation' : 'mitigation'}</b>. Try again.`); return; }
        if (!tries) right++; tries = 0;
        const b = bins[k]; f.text(b.x + 18, 206 + b.n * 31, '✓ ' + it[0], { cls: 'sm', al: 'start' }, b.list); b.n++;
        f.out(`<b>${it[0]}: ${k ? 'adaptation' : 'mitigation'}.</b> ${it[2]}`);
        at++; show();
        if (at >= order.length) f.out('All sorted. <b>Mitigation</b> is needed to stop the problem getting worse; <b>adaptation</b> is needed because some climate change is already happening. The best approach combines both.');
      }
      f.btn('Mitigation', () => put(0)); f.btn('Adaptation', () => put(1));
      show();
    }
  });
})(window.GeoFig);
