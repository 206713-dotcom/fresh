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
                const rise = s.pts.find(q => q[0] >= (RAIN0 + s.tp) / 2 + 0.6), fall = s.pts.find(q => q[0] >= s.tp + (s.tp - RAIN0) * 1.1);
        const rT = f.text(0, 0, 'Rising limb', { cls: 'sm halo', al: 'end' }, ann), rx = rise ? Math.max(X(rise[0]) - 8, x0 + 6 + rT.getComputedTextLength()) : 0, close = rise && Y(rise[1]) - py < 18;
        f.text(Math.max(px + 8, close ? rx + 8 : 0), py - 6, 'Peak discharge', { cls: 'sm b halo', al: 'start' }, ann);
        f.set(rT, rise ? { x: rx, y: Y(rise[1]) } : { opacity: 0 });
        const tail = Y(Math.max(s.pts.find(q => q[0] >= 38)[1], BASE)) - 9;
        if (fall) f.text(X(fall[0]) + 8, X(fall[0]) > X(17) ? Math.min(Y(fall[1]) - 4, tail - 24) : Y(fall[1]) - 4, 'Falling limb', { cls: 'sm halo', al: 'start' }, ann);
        f.text(X(41), tail, 'Base flow', { cls: 'sm mute', al: 'middle' }, ann);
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

  /* ---------- helpers for the figures below (no page access) ---------- */
  // points along the same curve f.smooth draws (Catmull-Rom), n per segment
  function crs(P, n) {
    const out = [], L = P.length, at = i => P[Math.max(0, Math.min(L - 1, i))];
    for (let i = 0; i < L - 1; i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    out.push(P[L - 1].slice()); return out;
  }
  // the same line moved sideways by d (d > 0: to the right of the direction of travel, on screen)
  function side(P, d) {
    return P.map((p, i) => {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      const k = typeof d === 'function' ? d(i, P.length) : d;
      return [p[0] - dy / L * k, p[1] + dx / L * k];
    });
  }
  const pl = P => 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  const show = (f, el, on) => f.set(el, { display: on ? null : 'none' });

  /* ===== s1-1 ===== */

  G.def('t1-long-profile', {
    t: 'Long profile and cross-sections', k: 'dia', h: 370,
    c: 'The river bed from source to mouth, with the valley and channel at three points along it (not to scale). Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C, xa = 40, xb = 600, ya = 44, yb = 186, K = 3;
      const P = s => [xa + (xb - xa) * s, ya + (yb - ya) * (1 - Math.exp(-K * s)) / (1 - Math.exp(-K))];
      const pts = []; for (let s = 0; s <= 1.0001; s += 0.02) pts.push(P(s));
      f.rect(xb, yb, f.W - xb, 20, { fill: C.sea, stroke: 'none' });
      f.path(`M10 ${ya}L` + pl(pts).slice(1) + `L${xb} 206L10 206Z`, { fill: C.land, stroke: 'none' });
      f.line(10, 206, 630, 206, { stroke: C.line, 'stroke-width': 1 });
      f.path(pl(pts), { stroke: C.water2, 'stroke-width': 3.5 });
      [['A', 0.12], ['B', 0.5], ['C', 0.88]].forEach(([L, s]) => {
        const [x, y] = P(s); f.circle(x, y, 11, { fill: C.paper, stroke: C.ink, 'stroke-width': 1.4 });
        f.text(x, y + 4.5, L, { cls: 'sm b', al: 'middle' });
      });
      f.label(xa, ya, 'Source', { at: [70, 24], al: 'start', d: 'where the river begins, high up, so the bed is highest here.' });
      f.label(xb, yb, 'Mouth', { at: [560, 150], al: 'end', d: 'where the river meets the sea, at about sea level.' });
      f.label(...P(0.3), 'Concave profile', { at: [250, 96], al: 'start', d: 'steep in the upper course, gentler in the middle course and almost flat in the lower course.' });
      const SEC = [
        ['A: upper course', 'V-shaped valley', 'upper course: a narrow, shallow channel in a steep-sided valley; the river erodes mainly downwards (vertical erosion).',
          [[0, 250], [86, 302], [91, 310], [103, 310], [108, 302], [194, 250]], [[88, 304], [91, 310], [103, 310], [106, 304]], [45, 276]],
        ['B: middle course', 'Wider valley', 'middle course: gentler valley sides and a wider, deeper channel; the river erodes more sideways (lateral erosion).',
          [[0, 262], [55, 286], [76, 294], [80, 306], [114, 306], [118, 294], [139, 286], [194, 262]], [[77, 297], [80, 306], [114, 306], [117, 297]], [97, 301]],
        ['C: lower course', 'Floodplain', 'lower course: a wide, flat valley floor built of silt from floods, beside a wide, deep channel.',
          [[0, 268], [14, 290], [64, 294], [68, 314], [126, 314], [130, 294], [180, 290], [194, 268]], [[65, 297], [68, 314], [126, 314], [129, 297]], [36, 292]]
      ];
      SEC.forEach(([title, lab, d, land, wat, pt], i) => {
        const x0 = 14 + i * 209, sh = p => [x0 + p[0], p[1]];
        f.text(x0 + 97, 236, title, { cls: 'sm b', al: 'middle' });
        f.poly(land.map(sh).concat([[x0 + 194, 324], [x0, 324]]), { fill: C.land2, stroke: C.rock2, 'stroke-width': 1.2 });
        f.poly(wat.map(sh), { fill: C.water, stroke: C.water2, 'stroke-width': 1 });
        f.label(x0 + pt[0], pt[1], lab, { at: [x0 + 97, 334], al: 'middle', d });
      });
    }
  });

  G.def('t1-bradshaw', {
    t: 'The Bradshaw model: source to mouth', k: 'sim', h: 400,
    c: 'Slide from the source to the mouth and watch the channel and the eight characteristics change. The numbers come from a simple model, not a real river.',
    draw(f) {
      const C = f.C, xa = 40, xb = 600, ya = 30, yb = 84, K = 3;
      const prof = s => [xa + (xb - xa) * s, ya + (yb - ya) * (1 - Math.exp(-K * s)) / (1 - Math.exp(-K))];
      const pp = []; for (let s = 0; s <= 1.0001; s += 0.025) pp.push(prof(s));
      f.path(pl(pp) + `L${xb} 96L${xa} 96Z`, { fill: C.land, stroke: 'none' });
      f.path(pl(pp), { stroke: C.water2, 'stroke-width': 3 });
      f.text(xa + 8, 22, 'Source', { cls: 'sm mute', al: 'start' });
      f.text(xb, 72, 'Mouth', { cls: 'sm mute', al: 'end' });
      const dot = f.circle(xa, ya, 7, { fill: C.sun, stroke: C.ink, 'stroke-width': 1.4 });
      // channel cross-section
      f.text(20, 124, 'Channel at this point', { cls: 'sm b' });
      const CX = 170, WS = 170, PXW = 7, PXD = 32;
      const water = f.rect(0, WS, 0, 140, { fill: C.water, stroke: 'none' });
      const land = f.path('', { fill: C.land2, stroke: C.rock2, 'stroke-width': 1.2 });
      const bedG = f.g();
      f.line(30, 372, 100, 372, { stroke: C.ink2, 'stroke-width': 1.4 }); f.line(30, 367, 30, 377, { stroke: C.ink2, 'stroke-width': 1.2 }); f.line(100, 367, 100, 377, { stroke: C.ink2, 'stroke-width': 1.2 });
      f.text(108, 376, '10 m', { cls: 'sm mute' });
      f.text(170, 376, 'Depth stretched', { cls: 'sm mute' });
      // bars
      const BX = 504, BW = 118, ROWS = [['Increase downstream', 1], ['Discharge'], ['Width'], ['Depth'], ['Velocity'], ['Load amount'], ['Decrease downstream', 0], ['Load size'], ['Bed roughness'], ['Gradient']];
      const bars = {};
      ROWS.forEach((r, i) => {
        const y = 122 + i * 27;
        if (r.length > 1) { f.text(350, y, r[0], { cls: 'sm b', fill: r[1] ? C.teal : C.clay }); return; }
        f.text(352, y, r[0], { cls: 'sm' });
        f.rect(BX, y - 10, BW, 10, { fill: C.faint, stroke: 'none', rx: 3 });
        bars[r[0]] = f.rect(BX, y - 10, 10, 10, { fill: i < 6 ? C.teal : C.clay, stroke: 'none', rx: 3 });
      });
      const R = f.rand(11), jit = [...Array(9)].map(() => [...Array(7)].map(() => 0.55 + R() * 0.9)), bump = [...Array(41)].map(() => R() - 0.5);
      function upd(pc) {
        const s = pc / 100;
        const w = 3 + 37 * Math.pow(s, 0.9), d = 0.3 + 2.7 * Math.pow(s, 0.8), v = 0.3 + 1.2 * Math.pow(s, 0.7);
        const A = w * d, Q = A * v, size = 250 * Math.exp(-5.5 * s), rough = 1 - 0.85 * s, grad = Math.exp(-K * s), load = 0.06 + 0.94 * Math.pow(s, 0.8);
        const [px, py] = prof(s); f.set(dot, { cx: px.toFixed(1), cy: py.toFixed(1) });
        const half = w * PXW / 2, dm = d * 1.25 * PXD, bed = [];
        for (let k = 0; k <= 40; k++) { const u = -1 + k / 20; bed.push([CX + u * half, WS + dm * (1 - Math.pow(Math.abs(u), 4)) + (k % 40 ? bump[k] * 10 * rough : 0)]); }
        f.set(water, { x: (CX - half).toFixed(1), width: (2 * half).toFixed(1) });
        f.set(land, { d: `M20 ${WS - 20}L${(CX - half - 6).toFixed(1)} ${WS - 20}` + pl(bed).replace('M', 'L') + `L${(CX + half + 6).toFixed(1)} ${WS - 20}L320 ${WS - 20}L320 330L20 330Z` });
        f.clear(bedG);
        const r = 1.6 + 10 * Math.pow(size / 250, 0.6), ang = 1 - s;
        const n = Math.max(2, Math.min(9, Math.floor(1.6 * half / (2.2 * r))));
        for (let k = 0; k < n; k++) {
          const u = -0.8 + 1.6 * k / (n - 1), bx = CX + u * half, by = WS + dm * (1 - Math.pow(Math.abs(u), 4)) - r * 0.8;
          const poly = jit[k].map((j, q) => { const a = q / 7 * Math.PI * 2, rr = r * (1 + (j - 1) * ang); return [bx + rr * Math.cos(a), by + rr * Math.sin(a)]; });
          f.path(ang > 0.35 ? pl(poly) + 'Z' : f.smooth(poly, true), { fill: C.rock, stroke: C.rock2, 'stroke-width': 1 }, bedG);
        }
        const N = { Discharge: Q / 180, Width: w / 40, Depth: d / 3, Velocity: v / 1.5, 'Load amount': load, 'Load size': size / 250, 'Bed roughness': rough, Gradient: grad };
        for (const k in N) f.set(bars[k], { width: Math.max(4, BW * N[k]).toFixed(1) });
        const why = s < 0.25 ? 'Near the source the channel is narrow, shallow and rough, with big angular stones, so much of the water touches the bed and banks and <b>friction</b> slows it down.'
          : s < 0.7 ? 'Tributaries have added water, and <b>attrition</b> and <b>abrasion</b> have made the load smaller and rounder.'
            : 'The gradient is almost flat, yet the water flows faster: in a wide, deep, smooth channel a smaller share of the water touches the bed and banks, so less energy is lost to friction.';
        f.out(`Width <b>${f.fx(w, 1)} m</b> × mean depth <b>${f.fx(d, 1)} m</b> = area <b>${f.fx(A, 1)} m²</b>. Velocity <b>${f.fx(v, 1)} m/s</b>, so discharge = area × velocity = <b>${f.fx(Q, Q < 10 ? 1 : 0)} cumecs</b>. ${why}`);
      }
      f.slider({ l: 'Where along the river', min: 0, max: 100, step: 1, v: 10, fmt: v => v === 0 ? 'Source' : v === 100 ? 'Mouth' : v + '% of the way', on: upd });
      upd(10);
    }
  });

  G.def('t1-basin-system', {
    t: 'The drainage basin as a system', k: 'sim', h: 410,
    c: 'A slope beside a river. Change the land, the soil and the rain, and watch the arrows: the thicker the arrow, the more water takes that route. The numbers come from a simple model, not real measurements.',
    draw(f) {
      const C = f.C, SOIL = 36, surf = x => 140 + 100 * Math.pow(Math.min(x, 516) / 520, 1.3);
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const top = []; for (let x = 0; x <= 516; x += 12) top.push([x, surf(x)]);
      const chan = [[516, surf(516)], [524, 268], [576, 268], [584, 240], [640, 226]];
      f.path(pl(top.concat(chan)) + 'L640 410L0 410Z', { fill: C.rock, stroke: 'none' });
      const soil = f.path(pl(top) + `L516 ${surf(516) + SOIL}` + pl(top.map(p => [p[0], p[1] + SOIL]).reverse()).replace('M', 'L') + 'Z', { fill: C.soil, stroke: 'none' });
      const soilR = f.path(`M584 240L640 226L640 262L586 276Z`, { fill: C.soil, stroke: 'none' });
      f.path(pl(top.concat(chan)), { stroke: C.soil2, 'stroke-width': 1.4 });
      f.poly([[517, 246], [524, 268], [576, 268], [582, 246]], { fill: C.water, stroke: C.water2, 'stroke-width': 1.2 });
      f.text(14, 166, 'Soil', { cls: 'sm mute halo', al: 'start' });
      f.text(626, 398, 'Rock', { cls: 'sm mute', al: 'end' });
      // land uses
      const tree = (x, p, s) => { const y = surf(x); f.line(x, y, x, y - 22 * s, { stroke: C.soil2, 'stroke-width': 2.4 }, p); f.circle(x, y - 34 * s, 18 * s, { fill: C.veg, stroke: C.veg2, 'stroke-width': 1.2 }, p); };
      const always = f.g(); tree(200, always, 1);
      const forest = f.g(), farm = f.g(), town = f.g();
      [250, 300, 350, 410, 460].forEach((x, i) => tree(x, forest, i % 2 ? 0.85 : 1));
      for (let x = 240; x <= 480; x += 14) { const y = surf(x); f.path(`M${x - 4} ${y - 9}L${x} ${y}L${x + 4} ${y - 9}M${x} ${y}L${x} ${y - 11}`, { stroke: C.leaf, 'stroke-width': 1.3 }, farm); }
      [[240, 30, 34], [280, 34, 46], [326, 30, 30], [372, 36, 40], [424, 30, 32]].forEach(([x, w, h]) => { const y = surf(x + w); f.rect(x, y - h, w, h + 4, { fill: C.built, stroke: C.ink2, 'stroke-width': 1 }, town); });
      f.path(`M320 ${surf(320) + 10}L516 ${surf(516) + 10}`, { stroke: C.road, 'stroke-width': 3, 'stroke-dasharray': '7 4' }, town);
      // cloud and rain
      [[52, 40, 20], [80, 30, 26], [110, 40, 21]].forEach(([x, y, r]) => f.circle(x, y, r, { fill: C.cloud, stroke: C.ink3, 'stroke-width': 1 }));
      f.rect(34, 40, 92, 20, { fill: C.cloud, stroke: 'none' });
      f.line(32, 60, 130, 60, { stroke: C.ink3, 'stroke-width': 1 });
      const rain = []; for (let i = 0; i < 6; i++) { const x = 40 + i * 16; rain.push(f.line(x, 66, x - 8, surf(x) - 4, { stroke: C.cool, 'stroke-width': 1.2, 'stroke-dasharray': '6 9' })); }
      // flows: [name, path, colour, speed]
      const FL = {
        pre: ['M84 64L84 146', C.cool, 70],
        int: ['M236 96L214 116', C.leaf, 30],
        et: ['M262 122L300 62', C.ink3, 22],
        inf: [`M110 ${surf(110) - 2}L110 ${surf(110) + 26}`, C.deep, 16],
        per: [`M190 ${surf(190) + SOIL - 12}L190 ${surf(190) + SOIL + 26}`, C.deep, 8],
        over: [pl(crs([[320, surf(320) - 8], [420, surf(420) - 8], [508, surf(508) - 6]], 6)), C.cool, 75],
        thr: [pl(crs([[240, surf(240) + 18], [380, surf(380) + 18], [508, surf(508) + 16]], 6)), C.teal, 22],
        gw: ['M40 344Q330 348 540 282', C.slate, 7]
      };
      const ar = {};
      for (const k in FL) ar[k] = f.arrowPath(FL[k][0], { stroke: FL[k][1], 'stroke-width': 3, 'stroke-dasharray': '10 6' });
      f.label(84, 104, 'Precipitation', { at: [146, 34], al: 'start', cls: 'sm', d: 'rain, snow, sleet or hail: the input to the drainage basin.' });
      f.label(200, 118, 'Interception', { at: [172, 92], al: 'middle', cls: 'sm', d: 'leaves catch rain before it reaches the ground; some evaporates and some drips down.' });
      f.label(286, 84, 'Evapo-\ntranspiration', { at: [314, 40], al: 'start', cls: 'sm', d: 'evaporation and transpiration from leaves: an output that returns water to the air.' });
      f.label(420, surf(420) - 8, 'Overland flow', { at: [432, 160], al: 'start', cls: 'sm', d: 'water running over the surface when it cannot soak in: the fastest route to the river.' });
      f.label(550, 258, 'Channel flow', { at: [636, 200], al: 'end', cls: 'sm', d: 'water flowing in the river itself, carrying it out of the basin (discharge).' });
      f.label(110, surf(110) + 14, 'Infiltration', { at: [20, 226], al: 'start', cls: 'sm', d: 'water soaking into the soil from the surface.' });
      f.label(190, surf(190) + SOIL + 14, 'Percolation', { at: [150, 266], al: 'start', cls: 'sm', d: 'water moving down from the soil into the rock beneath.' });
      f.label(360, surf(360) + 18, 'Throughflow', { at: [336, 296], al: 'start', cls: 'sm', d: 'water moving sideways through the soil towards the river.' });
      f.label(200, 345, 'Groundwater flow', { at: [120, 388], al: 'start', cls: 'sm', d: 'the very slow movement of water through permeable rock to the river.' });
      const land = f.choice({ l: 'Land', o: ['Forest', 'Farmland', 'Town'], v: 0, on: upd });
      const soilC = f.choice({ l: 'Soil', o: ['Dry', 'Saturated'], v: 0, on: upd });
      const rainC = f.choice({ l: 'Rain', o: ['Steady', 'Intense'], v: 0, on: upd });
      const amt = {};
      function upd() {
        const li = land.get(), sat = soilC.get() === 1, hard = rainC.get() === 1;
        show(f, forest, li === 0); show(f, farm, li === 1); show(f, town, li === 2);
        f.set(soil, { fill: sat ? C.soil2 : C.soil }); f.set(soilR, { fill: sat ? C.soil2 : C.soil });
        const icp = [25, 10, 3][li], et = [20, 10, 4][li], ground = 100 - et;
        let fi = [0.85, 0.6, 0.15][li] * (sat ? 0.2 : 1) * (hard ? 0.65 : 1);
        const over = Math.round(ground * (1 - fi)), gw = Math.round(ground * fi * 0.45), thr = 100 - et - over - gw;
        Object.assign(amt, { pre: 100, int: icp, et, inf: thr + gw, per: gw, over, thr, gw });
        for (const k in ar) f.set(ar[k], { 'stroke-width': (1.2 + 5 * Math.min(1, amt[k] / 70)).toFixed(2), opacity: amt[k] < 1 ? 0.25 : 1 });
        const why = li === 2 ? 'Concrete and tarmac are <b>impermeable</b>, and drains carry the water straight to the river.'
          : sat ? 'The soil is <b>saturated</b>: it has no room for more water, so rain cannot soak in.'
            : hard ? 'The rain falls faster than it can soak in.'
              : li === 0 ? 'Trees <b>intercept</b> the rain and roots help it soak in, so most water reaches the river slowly.'
                : 'Crops intercept less rain than trees, so more reaches the ground at once.';
        f.out(`Of every 100 mm of rain: <b>${et} mm</b> goes back to the air by <b>evapotranspiration</b>; <b>${over} mm</b> runs off as <b>overland flow</b> (fast); <b>${thr} mm</b> moves by <b>throughflow</b> and <b>${gw} mm</b> by <b>groundwater flow</b> (slow). ${why}`);
      }
      upd();
      f.loop((t, dt) => {
        for (const k in ar) if (amt[k] >= 1) ar[k].setAttribute('stroke-dashoffset', (-t * FL[k][2]).toFixed(1));
        rain.forEach(r => r.setAttribute('stroke-dashoffset', (-t * 60).toFixed(1)));
      });
    }
  });

  G.def('t1-erosion-processes', {
    t: 'Four ways a river erodes', k: 'dia', h: 352,
    c: 'Hydraulic action, abrasion, attrition and solution. Press Hide labels and name each process from its picture, then tap to check.',
    draw(f) {
      const C = f.C, PW = 300, PH = 160, at = [[12, 12], [328, 12], [12, 184], [328, 184]];
      at.forEach(([x, y]) => { f.rect(x, y, PW, PH, { fill: C.water, stroke: C.line, 'stroke-width': 1, rx: 8 }); });
      const P = (i, a, b) => [at[i][0] + a, at[i][1] + b];
      // 1 hydraulic action
      { const [x, y] = at[0];
        f.path(`M${x + 200} ${y}L${x + 192} ${y + 50}L${x + 202} ${y + 90}L${x + 194} ${y + 160}L${x + 300} ${y + 160}L${x + 300} ${y}Z`, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 });
        [[66, 192, 244, 60], [104, 195, 252, 114], [138, 195, 232, 146]].forEach(([yy, fx0, x2, y3]) => f.poly([[x + fx0, y + yy - 4], [x + x2, y + y3], [x + fx0, y + yy + 4]], { fill: C.ink2, stroke: C.ink2, 'stroke-width': 1 }));
        [[60, 66], [40, 102], [76, 138]].forEach(([x1, yy]) => f.arrow(x + x1, y + yy, x + 186, y + yy, { stroke: C.deep, 'stroke-width': 2.4 }));
        [[206, 65, 2.2], [216, 64, 1.8], [208, 106, 2.2], [220, 108, 1.8]].forEach(([a, b, r]) => f.circle(x + a, y + b, r, { fill: C.paper, stroke: C.deep, 'stroke-width': 1 }));
      }
      // 2 abrasion
      { const [x, y] = at[1];
        f.path(`M${x} ${y + 122}Q${x + 80} ${y + 116} ${x + 150} ${y + 124}T${x + 300} ${y + 120}L${x + 300} ${y + 160}L${x} ${y + 160}Z`, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 });
        [[70, 110, 9], [160, 112, 11], [240, 108, 8]].forEach(([a, b, r]) => {
          f.circle(x + a, y + b, r, { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1 });
          for (let k = 1; k <= 3; k++) f.line(x + a - r - 4 - k * 9, y + 124 + (k % 2), x + a - r - k * 9, y + 125 + (k % 2), { stroke: C.clay, 'stroke-width': 1.6 });
        });
        f.arrow(x + 100, y + 70, x + 200, y + 70, { stroke: C.deep, 'stroke-width': 2.4 });
        [[186, 132], [196, 136], [96, 134]].forEach(([a, b]) => f.circle(x + a, y + b, 1.6, { fill: C.rock2, stroke: 'none' }));
      }
      // 3 attrition
      { const [x, y] = at[2];
        f.poly([[60, 78], [84, 64], [106, 76], [104, 102], [80, 114], [58, 98]].map(p => [x + p[0], y + p[1]]), { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 });
        f.poly([[118, 72], [146, 66], [160, 90], [146, 114], [120, 108], [112, 90]].map(p => [x + p[0], y + p[1]]), { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 });
        f.arrow(x + 30, y + 90, x + 52, y + 90, { stroke: C.deep, 'stroke-width': 2.2 }); f.arrow(x + 186, y + 90, x + 166, y + 90, { stroke: C.deep, 'stroke-width': 2.2 });
        [[-1, -1], [1, -1], [0, -1.3]].forEach(([a, b]) => f.line(x + 109 + a * 4, y + 66 + b * 2, x + 109 + a * 10, y + 56 + b * 4, { stroke: C.sun, 'stroke-width': 1.8 }));
        f.arrow(x + 200, y + 90, x + 226, y + 90, { stroke: C.ink2, 'stroke-width': 1.6 });
        f.circle(x + 252, y + 80, 11, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 }); f.circle(x + 276, y + 102, 9, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 }); f.circle(x + 252, y + 108, 6, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.2 });
        f.text(x + 110, y + 146, 'Angular', { cls: 'sm mute', al: 'middle' });
        f.text(x + 262, y + 146, 'Rounder', { cls: 'sm mute', al: 'middle' });
      }
      // 4 solution
      { const [x, y] = at[3];
        f.path(`M${x + 190} ${y}L${x + 196} ${y + 48}Q${x + 176} ${y + 78} ${x + 194} ${y + 108}L${x + 188} ${y + 160}L${x + 300} ${y + 160}L${x + 300} ${y}Z`, { fill: C.land, stroke: C.rock2, 'stroke-width': 1.4 });
        for (let r = 0; r < 4; r++) f.line(x + 200, y + 40 * r + 40, x + 300, y + 40 * r + 40, { stroke: C.rock2, 'stroke-width': 1 });
        [[230, 0, 40], [262, 40, 80], [230, 80, 120], [262, 120, 160]].forEach(([a, b1, b2]) => f.line(x + a, y + b1, x + a, y + b2, { stroke: C.rock2, 'stroke-width': 1 }));
        [[160, 70], [140, 92], [124, 62], [110, 108], [90, 80], [150, 118], [70, 100], [100, 52]].forEach(([a, b]) => f.text(x + a, y + b, '+', { cls: 'nochk', fill: C.deep, 'font-weight': 700, al: 'middle' }));
        f.text(x + 246, y + 150, 'Limestone', { cls: 'sm mute halo', al: 'middle' });
      }
      f.label(...P(0, 14, 22), 'Hydraulic action', { at: P(0, 14, 22), al: 'start', dot: false, cls: 'b', d: 'the force of the water hits the banks and forces air and water into cracks, loosening the rock.' });
      f.label(...P(1, 14, 22), 'Abrasion', { at: P(1, 14, 22), al: 'start', dot: false, cls: 'b', d: 'rocks carried by the river scrape and grind against the bed and banks, wearing them away.' });
      f.label(...P(2, 14, 22), 'Attrition', { at: P(2, 14, 22), al: 'start', dot: false, cls: 'b', d: 'rocks carried by the river knock into each other and break into smaller, rounder pieces.' });
      f.label(...P(3, 14, 22), 'Solution', { at: P(3, 14, 22), al: 'start', dot: false, cls: 'b', d: 'slightly acidic river water dissolves soluble rocks such as limestone and chalk (also called corrosion).' });
    }
  });

  /* ===== s1-2 ===== */

  G.def('t1-waterfall', {
    t: 'How a waterfall and gorge form', k: 'sim', h: 360,
    c: 'A side view along the river bed. Step through the stages, or tap a dot. Press Hide labels to test yourself on the rocks and landforms.',
    draw(f) {
      const C = f.C, TOP = 110, MID = 160, BED = 252;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const g = f.g();
      f.arrow(20, 30, 80, 30, { stroke: C.ink2 }); f.text(88, 34, 'Flow', { cls: 'sm mute' });
      const L = {
        hard: f.label(90, 122, 'Hard rock', { dot: false, d: 'resistant rock (such as dolerite or limestone) that is worn away slowly.' }),
        soft: f.label(90, 230, 'Soft rock', { dot: false, d: 'less resistant rock (such as shale or sandstone) that is worn away faster.' }),
        fall1: f.label(398, 190, 'Waterfall', { at: [470, 140], al: 'start', d: 'water falling over the step where hard rock lies on soft rock.' }),
        fall2: f.label(218, 190, 'Waterfall', { at: [120, 70], al: 'end', d: 'the waterfall, now further upstream than where it started.' }),
        pool1: f.label(420, 280, 'Plunge pool', { at: [520, 322], al: 'middle', d: 'a deep pool at the foot of the waterfall, eroded by hydraulic action and abrasion.' }),
        pool2: f.label(240, 280, 'Plunge pool', { at: [330, 322], al: 'middle', d: 'the plunge pool moves upstream with the waterfall.' }),
        over: f.label(345, 146, 'Overhang', { at: [420, 72], al: 'start', d: 'hard rock left sticking out with nothing beneath it, after the soft rock is undercut.' }),
        gorge: f.label(280, 92, 'Gorge', { at: [280, 70], al: 'middle', d: 'a narrow, steep-sided valley left in front of the waterfall as it retreats upstream.' })
      };
      const fall = (x, y1, y2) => {
        f.path(`M${x - 2} ${TOP - 4}C${x + 20} ${TOP - 3} ${x + 28} ${TOP + 30} ${x + 30} ${y2}`, { stroke: C.water, 'stroke-width': 9, opacity: 0.95 }, g);
        f.path(`M${x} ${TOP - 2}C${x + 16} ${TOP} ${x + 22} ${TOP + 30} ${x + 24} ${y2}`, { stroke: C.water2, 'stroke-width': 1.2 }, g);
      };
      function draw(st) {
        f.clear(g);
        const xf = [370, 370, 370, 370, 318, 190][st];
        // upstream water on the hard rock
        f.rect(0, TOP - 8, xf, 8, { fill: C.water, stroke: 'none' }, g);
        if (st === 0) {
          f.path(`M${xf} ${TOP - 8}L${xf} ${TOP + 14}L640 ${TOP + 38}L640 ${TOP + 30}L${xf + 2} ${TOP + 6}Z`, { fill: C.water, stroke: 'none' }, g);
          f.path(`M0 ${MID}L${xf} ${MID}L${xf} ${TOP + 20}L640 ${TOP + 44}L640 360L0 360Z`, { fill: C.land2, stroke: C.rock2, 'stroke-width': 1.4 }, g);
        } else {
          const pl0 = st === 5 ? 194 : st === 4 ? 324 : 374, pr = pl0 + 100;
          f.rect(xf, BED - 8, 640 - xf, 70, { fill: C.water, stroke: 'none' }, g);
          const face = st === 3 ? `L${xf} ${MID}L322 ${MID + 6}Q306 ${(MID + BED) / 2} 330 ${BED - 10}L${xf + 4} ${BED}` : `L${xf} ${BED}`;
          const pool = st >= 2 ? `L${pl0} ${BED}Q${(pl0 + pr) / 2} ${BED + 92} ${pr} ${BED}` : '';
          f.path(`M0 ${MID}L${xf} ${MID}` + face + pool + `L640 ${BED}L640 360L0 360Z`, { fill: C.land2, stroke: C.rock2, 'stroke-width': 1.4 }, g);
          if (st === 5) f.path(`M${xf} ${TOP}L370 ${TOP}L370 ${BED}`, { stroke: C.ink3, 'stroke-width': 1.4, 'stroke-dasharray': '5 5' }, g);
          if (st === 5) { f.arrow(282, 92, 196, 92, { stroke: C.clay, 'stroke-width': 1.4 }, g); f.arrow(282, 92, 364, 92, { stroke: C.clay, 'stroke-width': 1.4 }, g); }
          fall(xf, TOP, st >= 2 ? BED + 4 : BED - 4);
          if (st === 4 || st === 5) [[0, 0], [30, 8], [58, 2]].forEach(([dx, dy], i) => {
            const bx = pl0 + 24 + dx, by = BED + 26 + dy;
            f.poly([[bx - 12, by + 6], [bx - 8, by - 8], [bx + 7, by - 10], [bx + 13, by + 4], [bx + 2, by + 11]], { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.2, transform: `rotate(${i * 25 - 20} ${bx} ${by})` }, g);
          });
        }
        f.rect(0, TOP, xf, MID - TOP, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 }, g);
        for (let x = 40; x < xf - 10; x += 60) f.line(x, TOP + 6, x - 8, MID - 6, { stroke: C.rock2, 'stroke-width': 1 }, g);
        show(f, L.fall1, st >= 1 && st <= 4); show(f, L.fall2, st === 5);
        show(f, L.pool1, st >= 2 && st <= 4); show(f, L.pool2, st === 5);
        show(f, L.over, st === 3); show(f, L.gorge, st === 5);
        if (st === 4) { f.set(L.pool1, { transform: 'translate(-40 0)' }); f.set(L.fall1, { transform: 'translate(-52 0)' }); }
        else { f.set(L.pool1, { transform: null }); f.set(L.fall1, { transform: null }); }
      }
      f.steps([
        ['Hard rock over soft rock.', 'A band of hard (resistant) rock lies over soft (less resistant) rock. Downstream, the soft rock is worn away faster.'],
        ['A step forms.', 'The soft rock is eroded faster than the hard rock, so a step forms and the water falls over it.'],
        ['Plunge pool.', 'The falling water erodes a deep <b>plunge pool</b> at the bottom by <b>hydraulic action</b> and <b>abrasion</b>.'],
        ['Undercutting.', 'The soft rock behind the waterfall is undercut, leaving an <b>overhang</b> of hard rock with nothing beneath it.'],
        ['Collapse.', 'The overhang collapses. The rocks fall into the plunge pool, where they are swirled round and erode it further.'],
        ['Retreat and gorge.', 'This happens again and again, so the waterfall <b>retreats upstream</b>, leaving a steep-sided <b>gorge</b> in front of it.']
      ], draw);
      draw(0);
    }
  });

  G.def('t1-meander-section', {
    t: 'A meander from above and in cross-section', k: 'dia', h: 392,
    c: 'Above: one bend seen from the air. Below: the channel cut across along the line A to B. Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, 186, { fill: '#dfe6c8', stroke: 'none' });
      const P = crs([[0, 160], [80, 158], [150, 138], [200, 100], [250, 68], [320, 56], [390, 68], [440, 100], [490, 138], [560, 158], [640, 160]], 8);
      const n = P.length, mid = (i) => Math.sin(Math.PI * Math.max(0, Math.min(1, (i / (n - 1) - 0.18) / 0.64)));
      // the inside of the bend is to the right of the flow (downwards on screen)
      const inner = side(P, 20), outer = side(P, -20);
      const bar = side(P, (i) => 20 + 26 * mid(i));
      f.path(pl(inner.slice(Math.round(n * 0.2), Math.round(n * 0.8) + 1).concat(bar.slice(Math.round(n * 0.2), Math.round(n * 0.8) + 1).reverse())) + 'Z', { fill: C.sand, stroke: 'none' });
      f.path(pl(P), { stroke: C.water2, 'stroke-width': 44, 'stroke-linecap': 'butt' });
      f.path(pl(P), { stroke: C.water, 'stroke-width': 40, 'stroke-linecap': 'butt' });
      for (let i = Math.round(n * 0.22); i <= Math.round(n * 0.78); i += 2) {
        const a = outer[i], b = side(P, -29)[i]; f.line(a[0], a[1], b[0], b[1], { stroke: C.clay, 'stroke-width': 1.6 });
      }
      const fast = side(P, (i) => -11 * mid(i));
      f.arrowPath(pl(fast.slice(2, n - 2)), { stroke: C.deep, 'stroke-width': 2, 'stroke-dasharray': '7 5' });
      f.line(320, 10, 320, 116, { stroke: C.ink, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      f.text(330, 24, 'A', { cls: 'sm b' }); f.text(330, 118, 'B', { cls: 'sm b' });
      f.label(outer[Math.round(n * 0.36)][0], outer[Math.round(n * 0.36)][1] - 3, 'River cliff', { at: [170, 26], al: 'end', d: 'the steep outer bank, undercut by erosion where the water is deepest and fastest.' });
      f.label(320, 92, 'Slip-off slope', { at: [320, 150], al: 'middle', d: 'the gentle inner bank, built by deposition where the water is slow and shallow (a point bar).' });
      f.label(fast[Math.round(n * 0.62)][0], fast[Math.round(n * 0.62)][1], 'Fastest flow', { at: [470, 30], al: 'start', d: 'the line of fastest flow swings to the outside of the bend.' });
      // cross-section A to B
      f.text(20, 204, 'Cross-section from A to B', { cls: 'sm b' });
      const WS = 256;
      const bed = [[140, 236], [146, 262], [152, 300], [190, 320], [260, 314], [360, 292], [450, 270], [520, 254], [580, 244], [620, 240]];
      f.rect(140, WS, 400, 80, { fill: C.water, stroke: 'none' });
      f.path('M20 236L140 236' + pl(crs(bed, 6)).replace('M', 'L') + 'L620 382L20 382Z', { fill: C.land2, stroke: C.rock2, 'stroke-width': 1.4 });
      const bs = crs(bed, 6), xe = bs.find(p => p[0] > 300 && p[1] <= WS)[0];
      f.line(146, WS, xe, WS, { stroke: C.water2, 'stroke-width': 1.2 });
      f.text(28, 231, 'A', { cls: 'sm b' }); f.text(612, 230, 'B', { cls: 'sm b' });
      f.label(147, 274, 'Erosion', { at: [80, 300], al: 'middle', d: 'on the outside of the bend, hydraulic action and abrasion wear the bank away to form a river cliff.' });
      f.label(462, 268, 'Deposition', { at: [520, 316], al: 'middle', d: 'on the inside of the bend the water is slower and shallower, so it drops sediment.' });
      f.label(196, 306, 'Deepest water', { at: [300, 360], al: 'middle', d: 'the channel is deepest near the outside bank, where the fastest flow erodes the bed.' });
    }
  });

  G.def('t1-oxbow-lake', {
    t: 'From meander to oxbow lake', k: 'sim', h: 360,
    c: 'A river seen from above, over many years. Step through the stages, or tap a dot.',
    draw(f) {
      const C = f.C, cx = 320;
      f.rect(0, 0, f.W, f.H, { fill: '#dfe6c8', stroke: 'none' });
      f.arrow(20, 330, 76, 330, { stroke: C.ink2 }); f.text(84, 334, 'Flow', { cls: 'sm mute' });
      const g = f.g();
      const L = {
        neck: f.label(cx, 250, 'Neck', { at: [cx, 320], al: 'middle', d: 'the narrow strip of land between two bends of the meander.' }),
        lake: f.label(222, 140, 'Oxbow lake', { at: [110, 70], al: 'middle', d: 'a horseshoe-shaped lake: the old bend, cut off from the river.' }),
        dep: f.label(cx - 22, 246, 'Deposition', { at: [190, 320], al: 'middle', d: 'the river drops sediment that seals the ends of the old bend.' }),
        cut: f.label(400, 270, 'New channel', { at: [500, 320], al: 'middle', d: 'the shorter, straighter route the river takes after cutting through the neck.' })
      };
      const loop = g2 => [[0, 286], [100, 284], [190, 276], [cx - g2, 254], [cx - g2 - 40, 200], [220, 140], [250, 70], [cx, 44], [390, 70], [420, 140], [cx + g2 + 40, 200], [cx + g2, 254], [450, 276], [540, 284], [640, 286]];
      const river = (P, w, p) => { f.path(pl(P), { stroke: C.water2, 'stroke-width': w + 4, 'stroke-linecap': 'round' }, p); f.path(pl(P), { stroke: C.water, 'stroke-width': w, 'stroke-linecap': 'round' }, p); };
      const straight = crs([[0, 286], [100, 284], [190, 276], [cx, 266], [450, 276], [540, 284], [640, 286]], 8);
      function draw(st) {
        f.clear(g);
        const gap = st === 0 ? 58 : 14, P = crs(loop(gap), 8);
        if (st <= 1) {
          f.path(`M232 128A90 92 0 0 1 408 128`, { stroke: C.sand, 'stroke-width': 14, 'stroke-linecap': 'round' }, g);
          river(P, 18, g);
          if (st === 0) { f.arrow(cx - gap + 10, 226, cx - 14, 226, { stroke: C.clay, 'stroke-width': 2.2 }, g); f.arrow(cx + gap - 10, 226, cx + 14, 226, { stroke: C.clay, 'stroke-width': 2.2 }, g); }
        } else if (st === 2) {
          f.path(`M200 262Q${cx} 200 440 262Q${cx} 300 200 262Z`, { fill: C.water, stroke: 'none', opacity: 0.55 }, g);
          river(P, 18, g); river(straight, 14, g);
        } else {
          const i0 = 3 * 8 + 6, i1 = 11 * 8 - 6, lake = P.slice(i0, i1 + 1);
          f.path(pl(lake), { stroke: st === 4 ? '#9fb3a0' : C.water2, 'stroke-width': st === 4 ? 13 : 20, 'stroke-linecap': 'round' }, g);
          f.path(pl(lake), { stroke: st === 4 ? '#b9cfc0' : C.water, 'stroke-width': st === 4 ? 9 : 16, 'stroke-linecap': 'round' }, g);
          if (st === 4) for (let i = 4; i < lake.length - 4; i += 9) { const [x, y] = lake[i]; f.path(`M${x - 4} ${y + 2}L${x - 6} ${y - 8}M${x} ${y + 2}L${x} ${y - 10}M${x + 4} ${y + 2}L${x + 6} ${y - 8}`, { stroke: C.leaf, 'stroke-width': 1.3 }, g); }
          [[cx - 22, 254], [cx + 22, 254]].forEach(([x, y]) => f.path(`M${x - 18} ${y + 6}Q${x} ${y - 22} ${x + 18} ${y + 6}Z`, { fill: C.sand, stroke: C.soil, 'stroke-width': 1 }, g));
          river(straight, 18, g);
        }
        show(f, L.neck, st <= 1); show(f, L.lake, st >= 3); show(f, L.dep, st === 3); show(f, L.cut, st >= 2);
      }
      f.steps([
        ['A meander.', 'The fastest flow swings to the outside of each bend and erodes the bank; the slower water on the inside deposits sediment.'],
        ['The neck narrows.', 'Erosion on the outside of two bends brings them closer, so the <b>neck</b> of the meander gets narrower.'],
        ['A flood cuts through.', 'During a flood the river cuts through the neck, taking the shortest route.'],
        ['The old bend is sealed.', '<b>Deposition</b> seals off the old bend from the new, straighter channel.'],
        ['Oxbow lake.', 'A horseshoe-shaped <b>oxbow lake</b> is left. With no river flowing through it, it slowly dries out.']
      ], draw);
      draw(0);
    }
  });

  G.def('t1-levees', {
    t: 'Building a floodplain and levées', k: 'sim', h: 340,
    c: 'A cross-section across the valley. Add floods and watch the deposits build up. Heights are stretched so the thin layers show; it is a simple model, not a real river.',
    draw(f) {
      const C = f.C, cx = 320, half = 58, BANK = 228, BED = 280, WL = 252;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const XL = [], XR = []; for (let x = 0; x <= cx - half; x += 6) XL.push(x); XL.push(cx - half); for (let x = 640; x >= cx + half; x -= 6) XR.push(x); XR.push(cx + half);
      const dist = x => Math.abs(x - cx) - half, base = x => BANK - (x < 40 ? (40 - x) * 1.8 : 0) - (x > 600 ? (x - 600) * 1.8 : 0);
      const coarse = x => 5.4 * Math.exp(-dist(x) / 30), fine = 1.5;
      f.rect(cx - half, WL, 2 * half, BED - WL, { fill: C.water, stroke: 'none' });
      const flood = f.path('', { fill: C.water, stroke: 'none', opacity: 0.4 }), fl = f.path('', { stroke: C.water2, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' });
      const ground = f.g(), layers = f.g();
      f.path(pl(XL.map(x => [x, base(x)])) + `L${cx - half} ${BED}Q${cx} ${BED + 10} ${cx + half} ${BED}` + pl(XR.slice().reverse().map(x => [x, base(x)])).replace('M', 'L') + 'L640 340L0 340Z', { fill: C.land2, stroke: 'none' }, ground);
      const edge = f.path('', { stroke: C.soil2, 'stroke-width': 1.4 });
      f.label(100, 290, 'Floodplain', { dot: false, d: 'the wide, flat land beside the river, built up from silt (alluvium) dropped in floods.' });
      const lev = f.label(cx - half - 4, BANK - 4, 'Levée', { at: [cx - half - 80, BANK - 44], al: 'end', d: 'a natural raised bank, built up beside the channel by coarse material dropped in floods.' });
      f.label(cx, BED - 6, 'River channel', { at: [cx, 302], al: 'middle', d: 'the river in its normal flow, between its banks.' });
      const co = f.label(cx + half + 12, BANK - 2, 'Coarse material', { at: [496, 120], al: 'middle', d: 'sand and gravel: the heaviest load, dropped first as soon as the water leaves the channel.' });
      const fi = f.label(570, BANK - 1, 'Fine silt', { at: [604, 64], al: 'end', d: 'the finest load is carried furthest before it settles, leaving a thin layer across the floodplain.' });
      function upd(n) {
        f.clear(layers);
        const sL = XL.map(x => [x, base(x)]), sR = XR.map(x => [x, base(x)]);
        let crestPrev = BANK;
        for (let k = 1; k <= n; k++) {
          [sL, sR].forEach(S => {
            const mid = S.map(p => [p[0], p[1] - coarse(p[0])]), top = S.map(p => [p[0], p[1] - coarse(p[0]) - fine]);
            f.path(pl(S) + pl(mid.slice().reverse()).replace('M', 'L') + 'Z', { fill: C.sand, stroke: 'none' }, layers);
            f.path(pl(mid) + pl(top.slice().reverse()).replace('M', 'L') + 'Z', { fill: k % 2 ? C.mud : '#ae9d7c', stroke: 'none' }, layers);
            f.path(pl(top), { stroke: C.soil2, 'stroke-width': 0.5 }, layers);
            S.forEach((p, i) => { p[1] = top[i][1]; });
          });
          if (k === n) { const crest = sL[sL.length - 1][1] + coarse(cx - half) + fine; crestPrev = crest; }
        }
        const crest = sL[sL.length - 1][1];
        f.set(edge, { d: pl(sL) + `L${cx - half} ${BED}Q${cx} ${BED + 10} ${cx + half} ${BED}` + pl(sR.slice().reverse()).replace('M', 'L') });
        if (n) {
          const FL = crestPrev - 12, all = sL.concat(sR.slice().reverse());
          f.set(flood, { d: `M0 ${FL}L640 ${FL}` + pl(sR.map(p => [p[0], Math.max(FL, p[1])])).replace('M', 'L') + `L${cx + half} ${WL}L${cx - half} ${WL}` + pl(sL.slice().reverse().map(p => [p[0], Math.max(FL, p[1])])).replace('M', 'L') + 'Z' });
          const xs = all.filter(p => p[1] > FL).map(p => p[0]);
          f.set(fl, { d: `M${Math.min(...xs)} ${FL}L${Math.max(...xs)} ${FL}` });
        } else { f.set(flood, { d: '' }); f.set(fl, { d: '' }); }
        show(f, lev, n >= 2); f.set(lev, { transform: `translate(0 ${(crest - BANK).toFixed(1)})` });
        show(f, co, n >= 1); show(f, fi, n >= 1);
        f.out(n === 0 ? 'No floods yet. The river stays in its channel, and its banks are no higher than the floodplain.'
          : `After <b>${n} flood${n > 1 ? 's' : ''}</b>. Each time the river spills out of its channel it slows down at once, so the <b>coarse</b> sand and gravel drop first, beside the channel, building <b>levées</b>. Finer <b>silt (alluvium)</b> is carried further and spreads a thin layer across the <b>floodplain</b>.${n >= 5 ? ' The levées raise the banks, so the channel holds more water before it floods.' : ''}`);
      }
      f.slider({ l: 'Floods so far', min: 0, max: 10, step: 1, v: 0, on: upd });
      upd(0);
    }
  });

  /* ===== s1-3 ===== */

  G.def('t1-flood-management', {
    t: 'Managing a flood: try each strategy', k: 'sim', h: 300,
    c: 'A cross-section across a valley with a town on the floodplain. Pick a strategy, then change the storm. The depths come from a simple model, not a real river.',
    draw(f) {
      const C = f.C, FP = 220, TER = 120, U = 20;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const bedOf = s => s === 3 ? 300 : 280;
      const surf = (x, s) => x < 44 ? TER : x < 84 ? lerp(TER, FP, (x - 44) / 40) : x < 280 ? FP : x <= 360 ? bedOf(s) : x < 556 ? FP : x < 596 ? lerp(FP, TER, (x - 556) / 40) : TER;
      function lerp(a, b, t) { return a + (b - a) * t; }
      const ground = f.path('', { fill: C.land2, stroke: C.rock2, 'stroke-width': 1.4 });
      const houses = f.g(), park = f.g(), trees = f.g(), lev = f.g(), dam = f.g();
      const house = (x, y, p) => { f.rect(x - 11, y - 16, 22, 16, { fill: C.paper, stroke: C.ink2, 'stroke-width': 1.2 }, p); f.path(`M${x - 14} ${y - 15}L${x} ${y - 27}L${x + 14} ${y - 15}Z`, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1.2 }, p); };
      const HOME = [120, 170, 220, 420, 470, 520], ZONE = [12, 32, 608, 628];
      const homeG = f.g({}, houses), zoneG = f.g({}, houses);
      HOME.forEach(x => house(x, FP, homeG));
      ZONE.forEach(x => { f.rect(x - 8, TER - 12, 16, 12, { fill: C.paper, stroke: C.ink2, 'stroke-width': 1.1 }, zoneG); f.path(`M${x - 10} ${TER - 11}L${x} ${TER - 20}L${x + 10} ${TER - 11}Z`, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1.1 }, zoneG); });
      const tree = (x, y, r, p) => { f.line(x, y, x, y - r, { stroke: C.soil2, 'stroke-width': 2 }, p); f.circle(x, y - r - r * 0.7, r * 0.9, { fill: C.veg, stroke: C.veg2, 'stroke-width': 1.1 }, p); };
      [110, 160, 210, 430, 480, 530].forEach((x, i) => i % 2 ? tree(x, FP, 9, park) : f.path(`M${x - 16} ${FP - 2}l6 -6m4 6l6 -6m4 6l6 -6`, { stroke: C.leaf, 'stroke-width': 1.4 }, park));
      [[10, TER], [30, TER], [56, 148], [70, 183], [570, 183], [584, 148], [610, TER], [630, TER]].forEach(([x, y]) => tree(x, y, 8, trees));
      f.poly([[254, FP], [264, 192], [276, 192], [280, FP]], { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 }, lev);
      f.poly([[360, FP], [364, 192], [376, 192], [386, FP]], { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 }, lev);
      f.rect(478, 14, 150, 74, { fill: C.paper, stroke: C.line, 'stroke-width': 1, rx: 6 }, dam);
      f.text(490, 34, 'Dam upstream', { cls: 'sm b' }, dam);
      f.rect(490, 50, 84, 26, { fill: C.water, stroke: 'none' }, dam);
      f.poly([[574, 44], [584, 44], [596, 80], [574, 80]], { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 }, dam);
      f.line(596, 76, 618, 76, { stroke: C.water2, 'stroke-width': 3 }, dam);
      const water = f.path('', { fill: C.water, stroke: C.water2, 'stroke-width': 1.2, opacity: 0.85 });
      const oldBed = f.path('M282 280L358 280', { stroke: C.ink2, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      const S = ['None', 'Dam', 'Levées', 'Dredging', 'Afforestation', 'Zoning'];
      const strat = f.choice({ l: 'Strategy', o: S, v: 0, on: upd });
      const rain = f.slider({ l: 'Rain in the storm', min: 20, max: 120, step: 10, v: 70, u: 'mm', on: upd });
      const EV = [
        'With no management the town floods in a big storm.',
        '<b>Hard engineering.</b> The reservoir stores water and lets it out slowly, so the peak is much lower. It can also supply water and hydroelectric power, but it is very expensive, floods land and homes behind it, and traps sediment.',
        '<b>Hard engineering.</b> Raised banks let the channel hold more water and protect the land behind them, but they are costly to build and maintain.',
        '<b>Hard engineering.</b> A deeper channel holds more water and moves it away quickly. It protects this place, but can move the flood downstream and harms habitats.',
        '<b>Soft engineering.</b> Trees intercept rain and help it soak in, so the peak is lower and comes later. It is cheap and good for wildlife, but the trees take years to grow.',
        '<b>Soft engineering.</b> Homes are kept on higher land and the floodplain is used for parks and farmland. It is cheap and lowers losses, but it is hard where land is scarce and does not help buildings already there.'
      ];
      function upd() {
        const s = strat.get(), R = rain.get(), bed = bedOf(s);
        const h = 20 + R * 0.8 * (s === 1 ? 0.5 : s === 4 ? 0.8 : 1), y = bed - h;
        const bank = s === 2 ? 192 : FP, cap = bed - bank, over = y < bank;
        const top = []; for (let x = 0; x <= 640; x += 4) top.push([x, surf(x, s)]);
        f.set(ground, { d: pl(top) + 'L640 300L0 300Z' });
        show(f, oldBed, s === 3);
        const lo = over ? 0 : 280, hi = over ? 640 : 360, wt = top.filter(p => p[0] >= lo && p[0] <= hi && p[1] > y);
        f.set(water, { d: wt.length ? `M${wt[0][0]} ${y}L${wt[wt.length - 1][0]} ${y}` + pl(wt.slice().reverse()).replace('M', 'L') + 'Z' : '' });
        show(f, homeG, s !== 5); show(f, zoneG, s === 5); show(f, park, s === 5); show(f, trees, s === 4); show(f, lev, s === 2); show(f, dam, s === 1);
        const wet = s === 5 ? 0 : over && y < FP ? HOME.length : 0;
        const m = v => f.fx(v / U, 1) + ' m';
        let res = `Peak water level <b>${m(h)}</b> above the river bed; the channel holds <b>${m(cap)}</b>. `;
        res += !over ? 'It stays in its channel. ' : s === 5 ? '<b style="color:#cf4338">It floods</b>, but only parks and fields are under water. ' : s === 2 ? `<b style="color:#cf4338">The levées are overtopped</b>: water pours onto the floodplain behind them and the flooding can be worse. ` : `<b style="color:#cf4338">It floods</b>: ${wet} of ${HOME.length} homes are under water. `;
        f.out(res + EV[s]);
      }
      upd();
    }
  });

  G.def('t1-pollution-sources', {
    t: 'Where river pollution comes from', k: 'dia', h: 384,
    c: 'A river flowing past farms, a factory, a power station, a town, a mine and a road. Tap a label, or press Hide labels and name each source.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, f.H, { fill: '#e3e8cf', stroke: 'none' });
      const RP = crs([[0, 196], [110, 178], [220, 200], [330, 214], [440, 190], [540, 178], [640, 192]], 8), rAt = x => RP.reduce((a, p) => Math.abs(p[0] - x) < Math.abs(a[0] - x) ? p : a)[1];
      // farm
      f.poly([[30, 66], [190, 58], [196, 140], [36, 148]], { fill: C.veg, stroke: C.veg2, 'stroke-width': 1.2 });
      for (let i = 1; i < 8; i++) f.line(30 + i * 20, 66 - i, 36 + i * 20, 148 - i, { stroke: C.leaf, 'stroke-width': 1.2 });
      [[90, 150], [140, 146]].forEach(([x, y]) => f.arrow(x, y + 2, x - 4, rAt(x) - 14, { stroke: C.hot, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }));
      // factory
      f.path('M250 150L250 108L270 92L270 108L290 92L290 108L310 92L310 108L330 92L330 150Z', { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 });
      f.rect(334, 62, 12, 88, { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 });
      f.path(`M300 150L300 ${rAt(300) - 12}`, { stroke: C.ink2, 'stroke-width': 3 });
      // power station
      f.path('M456 150Q468 110 458 68L512 68Q502 110 514 150Z', { fill: C.grey, stroke: C.ink2, 'stroke-width': 1.2 });
      f.rect(524, 112, 64, 38, { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 });
      f.path(`M560 150L560 ${rAt(560) - 12}`, { stroke: C.ink2, 'stroke-width': 3 });
      // river
      f.path(pl(RP), { stroke: C.water2, 'stroke-width': 26, 'stroke-linecap': 'butt' });
      f.path(pl(RP), { stroke: C.water, 'stroke-width': 22, 'stroke-linecap': 'butt' });
      [[300, '#a0598a', 0.55, [[300, 0], [330, 0], [372, 2], [404, 1]]], [560, C.hot, 0.5, [[560, 0], [592, 0], [636, 1]]], [110, C.mud, 0.7, [[110, 0], [150, 1], [190, 3]]]].forEach(([x0, col, op, pts]) =>
        f.path(f.smooth(pts.map(([x, d]) => [x, rAt(x) + (x0 === 110 ? 5 : -5) + d])), { stroke: col, 'stroke-width': 7, opacity: op }));
      f.arrow(16, rAt(16) + 1, 60, rAt(60) - 2, { stroke: C.deep, 'stroke-width': 1.6 });
      // town and sewage
      [[40, 290], [74, 296], [108, 288], [142, 294], [58, 324], [96, 328], [132, 322]].forEach(([x, y]) => { f.rect(x - 11, y - 14, 22, 14, { fill: C.paper, stroke: C.ink2, 'stroke-width': 1.1 }); f.path(`M${x - 13} ${y - 13}L${x} ${y - 24}L${x + 13} ${y - 13}Z`, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1.1 }); });
      f.path(`M110 266L110 ${rAt(110) + 12}`, { stroke: C.ink2, 'stroke-width': 3 });
      // mine
      f.path('M236 300Q280 266 326 300Q280 322 236 300Z', { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1.2 });
      f.path('M330 304L356 262L392 304Z', { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.2 });
      f.path(f.smooth([[282, 284], [292, 256], [300, rAt(300) + 12]]), { stroke: C.clay, 'stroke-width': 2.6 });
      // road and rubbish
      f.path('M430 372L640 262', { stroke: C.road, 'stroke-width': 10, 'stroke-linecap': 'butt' });
      f.path('M430 372L640 262', { stroke: C.paper, 'stroke-width': 1, 'stroke-dasharray': '8 8' });
      f.arrow(598, 278, 598, rAt(598) + 16, { stroke: C.ink2, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' });
      [[458, 208, C.warm], [468, 212, C.cool], [476, 206, C.sun], [464, 216, C.grey], [484, 214, C.slate]].forEach(([x, y, c], i) => f.rect(x - 4, y - 4, 8 + (i % 2) * 3, 6 + (i % 3), { fill: c, stroke: C.ink2, 'stroke-width': 0.8, transform: `rotate(${i * 23} ${x} ${y})` }));
      f.label(112, 100, 'Fertilisers', { at: [112, 32], al: 'middle', cls: 'sm', d: 'nitrates and phosphates, pesticides and animal waste wash off fields into the river.' });
      f.label(290, 120, 'Factory waste', { at: [290, 32], al: 'middle', cls: 'sm', d: 'factories may discharge dyes, chemicals and heavy metals such as mercury, lead and chromium into rivers.' });
      f.label(485, 90, 'Warm water', { at: [520, 32], al: 'middle', cls: 'sm', d: 'power stations can release warm water, raising the temperature of the river (thermal pollution).' });
      f.label(110, 250, 'Untreated sewage', { at: [100, 362], al: 'middle', cls: 'sm', d: 'sewage flows into the river where there is no treatment, or where drains overflow in heavy rain.' });
      f.label(282, 298, 'Mining', { at: [290, 362], al: 'middle', cls: 'sm', d: 'mines release sediment and toxic metals, and can cause acid mine drainage.' });
      f.label(470, 212, 'Rubbish', { at: [470, 280], al: 'middle', cls: 'sm', d: 'plastics and household rubbish dumped in or beside rivers where waste collection is poor.' });
      f.label(560, 300, 'Road runoff', { at: [586, 362], al: 'middle', cls: 'sm', d: 'rain washes oil and other chemicals off roads into the river.' });
    }
  });

  G.def('t1-eutrophication', {
    t: 'Eutrophication step by step', k: 'sim', h: 320,
    c: 'A river beside farmland, seen from the side. Step through the stages and watch the oxygen bar. The oxygen levels are only a picture of the trend, not measurements.',
    draw(f) {
      const C = f.C, WS = 120, BED = 286;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.circle(60, 44, 20, { fill: C.sun, stroke: 'none' });
      const water = f.rect(150, WS, 490, BED - WS, { fill: C.water, stroke: 'none' });
      f.path(`M0 96L120 104Q150 108 160 ${WS}L176 ${BED}L640 ${BED}L640 320L0 320Z`, { fill: C.soil, stroke: C.soil2, 'stroke-width': 1.4 });
      f.path(`M0 96L120 104Q150 108 160 ${WS}`, { stroke: C.veg2, 'stroke-width': 4 });
      for (let x = 12; x < 130; x += 16) f.path(`M${x - 4} ${100 + x / 20 - 8}L${x} ${100 + x / 20}L${x + 4} ${100 + x / 20 - 8}`, { stroke: C.leaf, 'stroke-width': 1.3 });
      const rays = [0, 1, 2].map(i => f.line(84 - i * 4, 50 + i * 8, 380 + i * 90, BED - 10, { stroke: C.sun, 'stroke-width': 1.4, 'stroke-dasharray': '6 6', opacity: 0.8 }));
      const run = f.g(); [[40, 108], [80, 112], [116, 116]].forEach(([x, y]) => f.arrowPath(`M${x} ${y}Q${x + 40} ${y + 4} ${x + 80} ${y + 30}`, { stroke: C.hot, 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, run));
      const nut = f.g(), R = f.rand(5);
      for (let i = 0; i < 16; i++) f.circle(180 + R() * 420, WS + 20 + R() * 130, 2.4, { fill: C.hot, stroke: 'none' }, nut);
      const weeds = [...Array(7)].map((_, i) => f.path(`M${220 + i * 58} ${BED}q-8 -20 0 -40q8 -16 0 -34`, { stroke: C.leaf, 'stroke-width': 3 }));
      const bloom = f.g();
      for (let x = 160; x < 640; x += 14) f.circle(x, WS + 2 + (x % 28 ? 2 : -1), 9, { fill: C.leaf, stroke: 'none' }, bloom);
      const few = f.g(); [260, 420, 560].forEach(x => f.circle(x, WS + 2, 6, { fill: C.leaf, stroke: 'none' }, few));
      const dead = f.g(); for (let i = 0; i < 12; i++) f.circle(180 + R() * 440, WS + 40 + R() * 110, 3.5, { fill: C.soil2, stroke: 'none' }, dead);
      const deadBed = f.g(); for (let x = 190; x < 630; x += 22) f.path(`M${x - 10} ${BED}Q${x} ${BED - 8} ${x + 10} ${BED}Z`, { fill: C.soil2, stroke: 'none' }, deadBed);
      const bact = f.g(); for (let i = 0; i < 40; i++) f.circle(185 + R() * 440, BED - 4 - R() * 16, 1.4, { fill: C.ink, stroke: 'none' }, bact);
      const fish = [0, 1, 2, 3].map(i => {
        const g = f.g(); f.path('M-12 0Q-2 -8 10 0Q-2 8 -12 0ZM-12 0L-20 -6L-20 6Z', { fill: C.hot, stroke: C.ink2, 'stroke-width': 1 }, g); f.circle(5, -1.5, 1.4, { fill: C.ink, stroke: 'none' }, g);
        return { g, x: 220 + i * 100, y: 170 + (i % 2) * 40 + i * 6, dir: i % 2 ? -1 : 1, sp: 18 + i * 5 };
      });
      f.text(400, 34, 'Oxygen in the water', { cls: 'sm b', al: 'end' });
      f.rect(412, 22, 200, 14, { fill: C.faint, stroke: C.line, 'stroke-width': 1, rx: 4 });
      const ox = f.rect(412, 22, 200, 14, { fill: C.good, stroke: 'none', rx: 4 });
      let st = 0;
      function draw(s) {
        st = s;
        show(f, run, s === 0); show(f, nut, s <= 1); show(f, few, s === 0); show(f, bloom, s >= 1 && s <= 2); show(f, dead, s >= 2 && s <= 3);
        [...bloom.children].forEach(c => f.set(c, { fill: s === 2 ? '#8c8a4e' : C.leaf })); show(f, deadBed, s >= 2); show(f, bact, s >= 3);
        rays.forEach((r, i) => { const x1 = 84 - i * 4, y1 = 50 + i * 8, x2 = 380 + i * 90, y2 = BED - 10, k = s >= 1 && s <= 2 ? (WS - 4 - y1) / (y2 - y1) : 1; f.set(r, { x2: (x1 + k * (x2 - x1)).toFixed(1), y2: (y1 + k * (y2 - y1)).toFixed(1) }); });
        f.set(water, { fill: s === 0 ? C.water : s <= 2 ? '#8fb8a4' : '#97ab8f' });
        weeds.forEach(w => f.set(w, { stroke: s >= 2 ? C.soil2 : C.leaf }));
        const o = [0.95, 0.8, 0.55, 0.25, 0.08][s];
        f.set(ox, { width: (200 * o).toFixed(1), fill: o > 0.6 ? C.good : o > 0.3 ? C.sun : C.bad });
        fish.forEach(F => { const body = F.g.firstChild; f.set(body, { fill: s === 4 ? C.grey : C.hot }); });
      }
      f.steps([
        ['Nutrients wash in.', 'Fertilisers (nitrates and phosphates) and sewage wash off the land into the river.'],
        ['Algal bloom.', 'The nutrients make algae grow rapidly. The <b>algal bloom</b> covers the surface and blocks the light.'],
        ['Algae die.', 'Without light, plants below the surface die. The algae soon die too and sink.'],
        ['Bacteria use up the oxygen.', 'Bacteria decompose the dead algae and plants, using up the <b>oxygen</b> in the water.'],
        ['Fish die.', 'With too little oxygen, fish and other animals die and biodiversity falls. This is <b>eutrophication</b>.']
      ], draw);
      draw(0);
      f.loop((t, dt) => {
        fish.forEach((F, i) => {
          if (st === 4) { F.y = Math.max(WS + 10 + i * 3, F.y - 70 * dt); }
          else {
            const sp = F.sp * (st === 3 ? 0.4 : 1);
            F.x += F.dir * sp * dt; if (F.x > 610) F.dir = -1; if (F.x < 200) F.dir = 1;
            if (st < 4 && F.y < 160) F.y = 160 + i * 18;
          }
          F.g.setAttribute('transform', `translate(${F.x.toFixed(1)} ${(F.y + (st === 4 ? 0 : Math.sin(t * 2 + i) * 3)).toFixed(1)}) scale(${F.dir} ${st === 4 ? -1 : 1})`);
        });
      });
    }
  });
})(window.GeoFig);
