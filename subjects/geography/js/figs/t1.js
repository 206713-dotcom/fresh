/* Fresh Geography figures, topic 1: Changing river environments. Format: js/fig.js. */
(function (G) {
  'use strict';

  G.def('t1-drainage-basin', {
    t: 'A drainage basin from above', k: 'dia', h: 400,
    c: 'Every drop of rain that falls inside the watershed ends up in this river. Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, f.H, { fill: C.land, stroke: 'none' });
      f.rect(0, 370, f.W, 30, { fill: C.sea, stroke: 'none' });
      f.path('M0 370 Q160 364 320 371 T640 368', { stroke: C.water2, 'stroke-width': 1.2 });
      const basin = [[330, 30], [460, 45], [560, 90], [590, 170], [540, 260], [450, 330], [400, 366], [352, 366], [260, 320], [150, 270], [80, 190], [95, 100], [190, 45]];
      f.path(f.smooth(basin, true), { fill: '#d9e4c4', stroke: 'none' });
      f.path(f.smooth(basin, true), { stroke: C.clay, 'stroke-width': 2, 'stroke-dasharray': '7 6' });
      [[190, 45], [330, 30], [460, 45], [560, 90], [95, 100]].forEach(([x, y]) => f.path(`M${x - 11} ${y + 5}L${x} ${y - 9}L${x + 11} ${y + 5}`, { stroke: C.rock2, 'stroke-width': 1.4 }));
      const river = (pts, w) => f.path(f.smooth(pts), { stroke: C.water2, 'stroke-width': w });
      river([[240, 75], [290, 120], [335, 160]], 1.6);
      river([[470, 60], [490, 120], [480, 170]], 1.6);
      river([[140, 130], [190, 160], [250, 190], [310, 205]], 2.4);
      river([[530, 120], [480, 170], [420, 225], [340, 255]], 2.4);
      river([[330, 62], [318, 110], [335, 160], [310, 205]], 2.4);
      river([[310, 205], [340, 255], [365, 300], [372, 345], [376, 372]], 4.5);
      f.text(560, 391, 'Sea', { cls: 'sm mute', al: 'middle' });
      f.label(560, 90, 'Watershed', { at: [606, 58], al: 'end', d: 'the edge of the basin, a ridge of high land that separates it from the next basin.' });
      f.label(330, 62, 'Source', { at: [410, 26], al: 'start', d: 'where the river begins, often a spring, marsh or melting glacier in high land.' });
      f.label(140, 130, 'Tributary', { at: [40, 70], al: 'start', d: 'a smaller stream that joins a larger river.' });
      f.label(310, 205, 'Confluence', { at: [262, 160], al: 'end', d: 'the point where two rivers or streams meet.' });
      f.label(376, 370, 'Mouth', { at: [458, 354], al: 'start', d: 'where the river ends, flowing into the sea, a lake or a larger river.' });
      f.label(455, 288, 'Drainage basin', { dot: false, d: 'the area of land drained by a river and its tributaries.' });
    }
  });

  G.def('t1-storm-hydrograph', {
    t: 'Storm hydrograph: what makes a flood', k: 'sim', h: 384,
    c: 'Change the rain, the land and the soil, and watch the peak and the lag time. The grey dashed line is the same rain on forest with dry soil. The numbers come from a simple model, not a real river.',
    draw(f) {
      const C = f.C, x0 = 62, x1 = 580, y0 = 320, y1 = 34, T = 48, QM = 60, RM = 25, BANK = 40, BASE = 6;
      const X = t => x0 + (x1 - x0) * t / T, Y = q => y0 - (y0 - y1) * q / QM, RY = r => y0 - (y0 - y1) * 0.5 * r / RM;
      for (let q = 0; q <= QM; q += 10) { f.line(x0, Y(q), x1, Y(q), { stroke: C.faint, 'stroke-width': 1 }); f.text(x0 - 8, Y(q) + 4, String(q), { cls: 'sm mute', al: 'end' }); }
      for (let t = 0; t <= T; t += 6) f.text(X(t), y0 + 18, String(t), { cls: 'sm mute', al: 'middle' });
      for (let r = 0; r <= 20; r += 10) f.text(x1 + 8, RY(r) + 4, String(r), { cls: 'sm', al: 'start', fill: C.cool });
      f.line(x0, y1 - 6, x0, y0, {}); f.line(x0, y0, x1, y0, {});
      f.text(x0 + 6, y1 - 12, 'Discharge (cumecs)', { cls: 'sm b' });
      f.text(x1, y1 - 12, 'Rainfall (mm per hour)', { cls: 'sm b', al: 'end', fill: C.cool });
      f.text((x0 + x1) / 2, y0 + 48, 'Hours from the start of the storm', { cls: 'sm', al: 'middle' });
      f.line(x0, Y(BANK), x1, Y(BANK), { stroke: C.bad, 'stroke-width': 1.2, 'stroke-dasharray': '6 5' });
      f.text(x1 - 4, Y(BANK) - 6, 'Bankfull', { cls: 'sm', al: 'end', fill: C.bad });
      const W8 = [1, 2, 4, 3, 2, 1], WS = 13, RAIN0 = 2, RAINPEAK = 4.5;
      const bars = f.g(), ghost = f.path('', { stroke: C.grey, 'stroke-width': 1.6, 'stroke-dasharray': '5 5' }), curve = f.path('', { stroke: C.teal, 'stroke-width': 3 });
      const ann = f.g(), lagG = f.g();
      const land = f.choice({ l: 'Land', o: ['Forest', 'Farmland', 'Town'], v: 1, on: upd });
      const soil = f.choice({ l: 'Soil before the storm', o: ['Dry', 'Saturated'], v: 0, on: upd });
      const rain = f.slider({ l: 'Rain in the storm', min: 10, max: 80, step: 5, v: 40, u: 'mm', on: upd });
      function shape(R, coef, lag) {
        const tp = RAINPEAK + lag, P = R * coef * 0.6, pts = [];
        for (let t = 0; t <= T; t += 0.5) { const s = (t - RAIN0) / (tp - RAIN0); pts.push([t, BASE + (s > 0 ? P * Math.pow(s, 3) * Math.exp(3 * (1 - s)) : 0)]); }
        return { pts, peak: BASE + P, tp };
      }
      function upd() {
        const R = rain.get(), li = land.get(), sat = soil.get() === 1;
        const coef = Math.min(0.95, [0.25, 0.45, 0.8][li] + (sat ? 0.25 : 0)), lag = Math.max(2, [12, 8, 4][li] - (sat ? 2 : 0));
        const s = shape(R, coef, lag), g = shape(R, 0.25, 12);
        f.clear(bars); W8.forEach((w, i) => { const r = R * w / WS; f.rect(X(RAIN0 + i) + 1, RY(r), X(1) - x0 - 2, y0 - RY(r), { fill: C.water, stroke: C.water2, 'stroke-width': 0.8 }, bars); });
        const d = p => 'M' + p.map(q => X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('L');
        ghost.setAttribute('d', d(g.pts)); curve.setAttribute('d', d(s.pts));
        f.clear(ann); f.clear(lagG);
        const px = X(s.tp), py = Y(s.peak), ly = Math.max(y1 + 8, py - 26);
        f.circle(px, py, 4.5, { fill: C.teal, stroke: '#fff' }, ann);
        f.text(px + 8, py - 6, 'Peak discharge', { cls: 'sm b halo', al: 'start' }, ann);
        const rise = s.pts.find(q => q[0] >= (RAIN0 + s.tp) / 2 + 0.6), fall = s.pts.find(q => q[0] >= s.tp + (s.tp - RAIN0) * 1.1);
        if (rise) f.text(Math.max(X(rise[0]) - 8, x0 + 118), Y(rise[1]), 'Rising limb', { cls: 'sm halo', al: 'end' }, ann);
        if (fall) f.text(X(fall[0]) + 8, Y(fall[1]) - 4, 'Falling limb', { cls: 'sm halo', al: 'start' }, ann);
        f.text(X(40), Y(BASE) - 8, 'Base flow', { cls: 'sm mute', al: 'middle' }, ann);
        f.line(X(RAINPEAK), RY(R * 4 / WS) - 4, X(RAINPEAK), ly, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, lagG);
        f.line(px, py - 6, px, ly, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, lagG);
        f.arrow(X(RAINPEAK) + 2, ly, px - 2, ly, { stroke: C.clay, 'stroke-width': 1.6 }, lagG);
        f.arrow(px - 2, ly, X(RAINPEAK) + 2, ly, { stroke: C.clay, 'stroke-width': 1.6 }, lagG);
        f.text((X(RAINPEAK) + px) / 2, ly - 7, `Lag time ${lag} h`, { cls: 'sm b halo', al: 'middle', fill: C.clay }, lagG);
        const over = s.peak > BANK;
        f.out(`Peak discharge <b>${f.fx(s.peak)} cumecs</b>, <b>${lag} hours</b> after the heaviest rain. ${over ? '<b style="color:#cf4338">Above bankfull: the river floods.</b>' : 'Below bankfull: the river stays in its channel.'} ${li === 2 ? 'Tarmac and drains send water to the river fast.' : li === 0 ? 'Trees intercept rain and roots help it soak in, so water reaches the river slowly.' : ''}${sat ? ' The soil is already full, so more rain runs off over the surface.' : ''}`);
      }
      upd();
    }
  });

  G.def('t1-river-transport', {
    t: 'How a river carries its load', k: 'sim', h: 300,
    c: 'Change the flow and watch which load moves. Big boulders only roll in a flood; dissolved minerals always travel with the water.',
    draw(f) {
      const C = f.C, top = 70, bedAt = x => 248 + 6 * Math.sin(x / 37) + 4 * Math.sin(x / 13);
      const water = f.rect(0, top, f.W, 200, { fill: C.water, stroke: 'none' });
      const bedPts = []; for (let x = 0; x <= f.W; x += 8) bedPts.push([x, bedAt(x)]);
      const surf = f.path('', { stroke: C.water2, 'stroke-width': 1.4 });
      f.path('M0 300 L' + bedPts.map(p => p[0] + ' ' + p[1].toFixed(1)).join(' L') + ' L640 300Z', { fill: C.soil, stroke: C.soil2, 'stroke-width': 1.4 });
      f.arrow(24, 42, 120, 42, { stroke: C.ink2 }); f.text(128, 46, 'Flow', { cls: 'sm', al: 'start' });
      const R = f.rand(7), sol = [], sus = [], peb = [], bou = [];
      const solG = f.g(), susG = f.g(), pebG = f.g(), bouG = f.g();
      for (let i = 0; i < 26; i++) sol.push({ x: R() * f.W, y: top + 14 + R() * 150, el: f.text(0, 0, '+', { cls: 'sm nochk', fill: C.deep, 'font-weight': 700 }, solG) });
      for (let i = 0; i < 70; i++) sus.push({ x: R() * f.W, y: top + 30 + R() * 140, ph: R() * 6, el: f.circle(0, 0, 1.6, { fill: C.mud, stroke: 'none' }, susG) });
      for (let i = 0; i < 9; i++) peb.push({ x: R() * f.W, ph: R() * 3, r: 4 + R() * 2, el: f.circle(0, 0, 5, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1 }, pebG) });
      for (let i = 0; i < 3; i++) bou.push({ x: 90 + i * 210 + R() * 40, r: 15 + R() * 5, rot: 0, el: f.g({}, bouG) });
      bou.forEach(b => { f.path(`M${-b.r} 0 Q${-b.r} ${-b.r} 0 ${-b.r} Q${b.r * 1.1} ${-b.r * 0.9} ${b.r} 0 Q${b.r * 0.8} ${b.r} 0 ${b.r} Q${-b.r * 0.9} ${b.r * 0.9} ${-b.r} 0Z`, { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1 }, b.el); f.line(-b.r * 0.4, -b.r * 0.4, b.r * 0.3, b.r * 0.2, { stroke: C.rock, 'stroke-width': 1 }, b.el); });
      f.label(500, 96, 'Solution', { dot: false, d: 'minerals dissolved in the water (shown as +) are carried along, whatever the flow.' });
      f.label(380, 150, 'Suspension', { dot: false, d: 'fine silt and clay are held up in the water, making it look muddy.' });
      f.label(250, 206, 'Saltation', { dot: false, d: 'small pebbles and sand bounce along the bed.' });
      f.label(70, 196, 'Traction', { dot: false, d: 'large boulders roll along the bed, usually only when the river is in flood.' });
      let mode = 1;
      const MODES = [
        ['Low flow', 'Only dissolved minerals and a little fine silt move. The pebbles and boulders stay where they are, and silt settles: <b>deposition</b>.'],
        ['Normal flow', 'Silt is carried in <b>suspension</b> and pebbles hop along the bed by <b>saltation</b>. The boulders are too heavy to move.'],
        ['Flood', 'With much more energy the river carries everything: the water turns brown with silt, pebbles bounce further, and even boulders roll by <b>traction</b>.']
      ];
      f.choice({ l: 'Flow', o: MODES.map(m => m[0]), v: 1, on: i => { mode = i; say(); } });
      const say = () => { f.out(MODES[mode][1]); water.setAttribute('fill', ['#9cc8cf', C.water, '#b3a888'][mode]); };
      say();
      f.loop((t, dt) => {
        const v = [14, 45, 110][mode];
        let d = 'M0 ' + top; for (let x = 0; x <= f.W; x += 16) d += ` L${x} ${(top + Math.sin(x / 30 - t * (1 + mode)) * (1.5 + mode)).toFixed(1)}`; surf.setAttribute('d', d);
        sol.forEach(p => { p.x = (p.x + v * dt) % f.W; f.set(p.el, { x: p.x.toFixed(1), y: p.y }); });
        sus.forEach((p, i) => {
          const show = mode > 0 || i < 18, vy = mode === 0 ? 6 : 0;
          p.x = (p.x + v * 0.9 * dt) % f.W; p.y = Math.min(bedAt(p.x) - 4, p.y + vy * dt); if (mode > 0 && p.y > bedAt(p.x) - 10) p.y = top + 30 + (i * 37 % 140);
          f.set(p.el, { cx: p.x.toFixed(1), cy: (p.y + Math.sin(t * 2 + p.ph) * 3).toFixed(1), opacity: show ? 1 : 0, r: mode === 2 ? 2 : 1.6 });
        });
        peb.forEach(p => {
          if (mode > 0) { p.x = (p.x + v * 0.55 * dt) % f.W; p.ph += dt * (mode === 2 ? 4.5 : 3); }
          const hop = mode === 0 ? 0 : Math.abs(Math.sin(p.ph)) * (mode === 2 ? 34 : 18);
          f.set(p.el, { cx: p.x.toFixed(1), cy: (bedAt(p.x) - p.r - hop).toFixed(1), r: p.r });
        });
        bou.forEach(b => {
          if (mode === 2) { const s = v * 0.12 * dt; b.x += s; b.rot += s / b.r * 57.3; if (b.x > f.W + b.r) b.x = -b.r; }
          b.el.setAttribute('transform', `translate(${b.x.toFixed(1)} ${(bedAt(b.x) - b.r + 2).toFixed(1)}) rotate(${b.rot.toFixed(1)})`);
        });
      });
    }
  });
})(window.GeoFig);
