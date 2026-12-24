/* Fresh Geography figures, topic 2: Changing coastal environments. Format: js/fig.js. */
(function (G) {
  'use strict';

  /* a value read off a list of [x, y] points, straight between them */
  const along = (P, x) => {
    if (x <= P[0][0]) return P[0][1];
    for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const a = P[i - 1], b = P[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
    return P[P.length - 1][1];
  };
  const house = (f, x, y, s, p) => {
    const C = f.C;
    f.rect(x, y - 12 * s, 16 * s, 12 * s, { fill: C.paper, stroke: C.ink2, 'stroke-width': 1 }, p);
    f.path(`M${x - 2 * s} ${y - 12 * s}L${x + 8 * s} ${y - 20 * s}L${x + 18 * s} ${y - 12 * s}Z`, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1 }, p);
  };

  /* ===================== s2-1 ===================== */

  G.def('t2-erosion-processes', {
    t: 'Four ways waves erode a cliff', k: 'dia', h: 340,
    c: 'A cliff seen from the side, with the sea on the left. Tap a label, or press Hide labels and name each process.',
    draw(f) {
      const C = f.C, sea = 190;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.rect(0, sea, f.W, f.H - sea, { fill: C.sea, stroke: 'none' });
      f.line(0, sea, 392, sea, { stroke: C.water2, 'stroke-width': 1.2 });
      f.path('M0 324 Q200 318 330 302 L396 296 L396 340 L0 340Z', { fill: C.sand, stroke: C.land2, 'stroke-width': 1.2 });
      f.path('M640 62 L386 62 L382 110 L390 170 L392 178 Q404 180 420 196 Q408 214 393 220 L394 300 L396 340 L640 340Z', { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 });
      f.rect(386, 56, 254, 6, { fill: C.veg, stroke: 'none' });
      [100, 140, 250, 290].forEach(y => f.line(y > 200 ? 396 : 388, y, 640, y + 3, { stroke: C.rock2, 'stroke-width': 0.8, opacity: 0.5 }));
      // breaking wave
      f.path('M210 190 Q285 188 318 160 Q342 140 362 150 Q374 158 362 170 Q352 160 343 167 Q356 184 392 190Z', { fill: C.water, stroke: C.water2, 'stroke-width': 1.2 });
      f.arrow(150, 176, 210, 176, { stroke: C.water2, 'stroke-width': 1.6 });
      // hydraulic action: air squeezed into a crack
      f.path('M419 196 L446 190 L462 197 L494 186 L520 190', { stroke: C.ink2, 'stroke-width': 1.4 });
      f.path('M446 190 L452 176 M462 197 L470 210', { stroke: C.ink2, 'stroke-width': 1 });
      f.arrow(404, 202, 432, 196, { stroke: C.cool, 'stroke-width': 1.2 });
      f.arrow(404, 190, 434, 190, { stroke: C.cool, 'stroke-width': 1.2 });
      // corrasion: pebbles thrown at the cliff
      [[352, 208, 4.5], [368, 222, 3.5], [340, 226, 4]].forEach(([x, y, r]) => f.circle(x, y, r, { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1 }));
      f.arrow(322, 204, 344, 207, { stroke: C.ink2, 'stroke-width': 1.2 });
      f.arrow(372, 222, 388, 220, { stroke: C.ink2, 'stroke-width': 1.2 });
      // attrition: pebbles knocking together
      f.circle(170, 262, 7, { fill: C.rock, stroke: C.ink2, 'stroke-width': 1 });
      f.circle(189, 256, 6, { fill: C.rock, stroke: C.ink2, 'stroke-width': 1 });
      f.path('M179 248 L180 241 M184 250 L190 244 M175 250 L171 244', { stroke: C.ink2, 'stroke-width': 1 });
      // corrosion: rock dissolving
      [[372, 248], [380, 262], [366, 270], [384, 280], [374, 290], [362, 256], [386, 244]].forEach(([x, y]) => f.circle(x, y, 1.6, { fill: C.deep, stroke: 'none' }));
      f.text(40, 222, 'Sea', { cls: 'sm mute' });
      f.text(520, 100, 'Cliff', { cls: 'sm mute', al: 'middle' });
      f.label(470, 199, 'Hydraulic action', { at: [628, 252], al: 'end', d: 'the force of the waves squeezes air into cracks; when the wave pulls back the air expands suddenly, widening the cracks until rock breaks off.' });
      f.label(380, 268, 'Corrosion', { at: [628, 304], al: 'end', d: 'slightly acidic seawater dissolves soluble rocks such as limestone and chalk (also called solution).' });
      f.label(350, 210, 'Corrasion', { at: [258, 120], al: 'end', d: 'waves pick up sand and pebbles and hurl them at the cliff, scraping it away (also called abrasion).' });
      f.label(180, 260, 'Attrition', { at: [40, 300], al: 'start', d: 'pebbles carried by the waves knock into each other and become smaller and rounder. It wears down the load, not the cliff.' });
    }
  });

  G.def('t2-wave-types', {
    t: 'Constructive and destructive waves', k: 'sim', h: 290,
    c: 'Change how many waves break each minute and watch the swash, the backwash and the beach. The beach shapes come from a simple model.',
    draw(f) {
      const C = f.C, SL = 170;
      const GEN = [[0, 258], [120, 230], [250, 178], [460, 128], [520, 114], [556, 120], [640, 112]];
      const STP = [[0, 252], [220, 232], [350, 204], [400, 172], [444, 126], [474, 110], [640, 108]];
      let b = 0, target = 0, n = 7;
      const prof = x => f.lerp(along(GEN, x), along(STP, x), b);
      const shoreX = () => { let lo = 0, hi = 640; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (prof(m) > SL) lo = m; else hi = m; } return lo; };
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.rect(0, SL, f.W, f.H - SL, { fill: C.sea, stroke: 'none' });
      const waveFill = f.path('', { fill: C.sea, stroke: 'none' }), waveLine = f.path('', { stroke: C.water2, 'stroke-width': 1.4 });
      const beach = f.path('', { fill: C.sand, stroke: C.land2, 'stroke-width': 1.4 });
      const sheet = f.path('', { fill: C.water2, stroke: 'none', opacity: 0.6 });
      const pebG = f.g(), peb = [];
      const RP = f.rand(11); for (let i = 0; i < 9; i++) peb.push({ u: RP(), v: 0.06 + RP() * 0.08, dy: RP() * 3, el: f.circle(0, 0, 2.6 + RP() * 1.6, { fill: C.rock2, stroke: C.ink2, 'stroke-width': 0.8 }, pebG) });
      const swA = f.arrow(0, 0, 1, 1, { stroke: C.cool }), bwA = f.arrow(0, 0, 1, 1, { stroke: C.clay });
      const swT = f.text(0, 0, 'Swash', { cls: 'sm b halo', fill: C.cool }), bwT = f.text(0, 0, 'Backwash', { cls: 'sm b halo', al: 'end', fill: C.clay });
      f.text(24, SL + 44, 'Sea', { cls: 'sm mute' });
      f.text(600, 96, 'Beach', { cls: 'sm mute', al: 'middle' });
      const kindT = f.text(24, 36, '', { cls: 'b' });
      const sl = f.slider({ l: 'Waves breaking', min: 4, max: 16, step: 1, v: 7, u: 'a minute', on: v => { n = v; say(); if (!L.on) { b = target; frame(0, 0); } } });
      function say() {
        target = n <= 8 ? 0 : n >= 10 ? 1 : 0.5;
        f.say(kindT, n <= 8 ? 'Constructive waves' : n >= 10 ? 'Destructive waves' : 'In between');
        kindT.setAttribute('fill', n <= 8 ? C.good : n >= 10 ? C.bad : C.ink2);
        f.out(n <= 8 ? `<b>Constructive waves</b>: ${n} a minute, low with a long wavelength. The <b>swash</b> is stronger than the <b>backwash</b>, so sand is carried up the beach and left there. The beach becomes <b>wide and gently sloping</b>.`
          : n >= 10 ? `<b>Destructive waves</b>: ${n} a minute, high and steep with a short wavelength, often in storms. They plunge down, so the <b>backwash</b> is stronger than the <b>swash</b>. Sand is dragged away and the beach becomes <b>narrower and steeper</b>.`
            : `${n} a minute: between the two types. Swash and backwash are about equal, so the beach changes little.`);
      }
      function frame(t, dt) {
        b += (target - b) * Math.min(1, dt * 0.7);
        const k = (n - 4) / 12, A = f.lerp(7, 30, k), Lw = f.lerp(200, 80, k), per = 30 / n, c = Lw / per, xs = shoreX();
        const sharp = f.lerp(1, 4, k), R = f.lerp(150, 60, k);
        let d = `M0 ${SL}`;
        for (let x = 0; x <= xs; x += 6) { const u = ((x - c * t) % Lw + Lw) % Lw / Lw, bump = Math.pow((1 - Math.cos(u * 2 * Math.PI)) / 2, sharp); d += `L${x} ${(SL - A * bump * (0.6 + 0.6 * x / xs)).toFixed(1)}`; }
        waveLine.setAttribute('d', d); waveFill.setAttribute('d', d + `L${xs.toFixed(1)} ${SL}Z`);
        let bp = 'M0 290'; for (let x = 0; x <= 640; x += 16) bp += `L${x} ${prof(x).toFixed(1)}`; beach.setAttribute('d', bp + 'L640 290Z');
        const ph = (((c * t - xs) % Lw) + Lw) % Lw / Lw, s = ph < 0.4 ? R * Math.sin(ph / 0.4 * Math.PI / 2) : R * (1 - (ph - 0.4) / 0.6);
        let sp = `M${xs.toFixed(1)} ${SL}`; const pts = [];
        for (let x = xs; x <= xs + s; x += 6) pts.push([x, prof(x)]);
        pts.forEach(p => { sp += `L${p[0].toFixed(1)} ${(p[1] - 4).toFixed(1)}`; });
        for (let i = pts.length - 1; i >= 0; i--) sp += `L${pts[i][0].toFixed(1)} ${(pts[i][1] + 1).toFixed(1)}`;
        sheet.setAttribute('d', pts.length > 1 ? sp + 'Z' : '');
        const x1 = xs + 6, x2 = xs + Math.max(80, R * 0.9), w1 = n <= 8 ? 4.5 : n >= 10 ? 1.6 : 3, w2 = n <= 8 ? 1.6 : n >= 10 ? 4.5 : 3;
        f.set(swA, { x1: x1.toFixed(1), y1: (prof(x1) - 42).toFixed(1), x2: x2.toFixed(1), y2: (prof(x2) - 42).toFixed(1), 'stroke-width': w1 });
        f.set(bwA, { x1: x2.toFixed(1), y1: (prof(x2) - 12).toFixed(1), x2: (x1 + 4).toFixed(1), y2: (prof(x1 + 4) - 12).toFixed(1), 'stroke-width': w2 });
        f.set(swT, { x: (x2 + 8).toFixed(1), y: (prof(x2) - 46).toFixed(1) });
        f.set(bwT, { x: (x1 - 10).toFixed(1), y: (prof(x1) - 22).toFixed(1) });
        peb.forEach((p, i) => {
          p.u = (p.u + dt * p.v) % 1;
          const x = n <= 8 ? f.lerp(xs - 20, xs + R, p.u) : n >= 10 ? f.lerp(xs + 40, xs - 150, p.u) : xs - 10 + i * 6 + Math.sin(t * 2 + i) * 4;
          f.set(p.el, { cx: x.toFixed(1), cy: (prof(x) - 2.5 - p.dy).toFixed(1), opacity: n === 9 ? 1 : Math.sin(Math.PI * p.u).toFixed(2) });
        });
      }
      say(); b = target;
      const L = f.loop(frame);
    }
  });

  G.def('t2-longshore-drift', {
    t: 'Longshore drift from above', k: 'sim', h: 340,
    c: 'Turn the prevailing wind and follow the pebbles: the swash carries them up the beach at the angle of the waves, the backwash pulls them straight down. Speeds are not to scale.',
    draw(f) {
      const C = f.C, top = 118, shore = 212, base = 206, S = 66, per = 2.2;
      f.rect(0, 0, f.W, top, { fill: C.land, stroke: 'none' });
      f.rect(0, top, f.W, shore - top, { fill: C.sand, stroke: 'none' });
      f.line(0, top, f.W, top, { stroke: C.land2, 'stroke-width': 1.2 });
      f.rect(0, shore, f.W, f.H - shore, { fill: C.sea, stroke: 'none' });
      f.path(f.smooth([[0, shore], [120, shore - 3], [260, shore + 2], [400, shore - 2], [520, shore + 2], [640, shore - 1]]), { stroke: C.water2, 'stroke-width': 1.2 });
      const cid = 't2ld' + Math.floor(Math.random() * 1e6), cp = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
      cp.setAttribute('id', cid); f.rect(0, shore + 3, f.W, f.H - shore, { fill: '#000', stroke: 'none' }, cp); f.defs.appendChild(cp);
      const crestG = f.g({ 'clip-path': `url(#${cid})` }), crests = [];
      for (let i = 0; i < 12; i++) crests.push(f.line(0, 0, 0, 0, { stroke: '#fff', 'stroke-width': 1.6, opacity: 0.8 }, crestG));
      const swP = f.path('', { stroke: C.cool, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }), bwP = f.path('', { stroke: C.clay, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
      const pebG = f.g(), R = f.rand(5), peb = [];
      for (let i = 0; i < 7; i++) peb.push({ x: 40 + i * 88 + R() * 30, ph: R(), y: base - R() * 8, el: f.circle(0, 0, 5, { fill: C.rock2, stroke: C.ink, 'stroke-width': 1 }, pebG) });
      f.line(20, 30, 46, 30, { stroke: C.cool, 'stroke-width': 2 }); f.text(54, 34, 'Swash', { cls: 'sm' });
      f.line(20, 60, 46, 60, { stroke: C.clay, 'stroke-width': 2 }); f.text(54, 64, 'Backwash', { cls: 'sm' });
      const drA = f.arrow(0, 92, 0, 92, { stroke: C.ink, 'stroke-width': 2.2 }), drT = f.text(400, 80, '', { cls: 'sm b', al: 'middle' });
      const wA = f.arrow(0, 0, 0, 0, { stroke: C.deep, 'stroke-width': 2.4 });
      f.text(560, 330, 'Prevailing wind', { cls: 'sm b halo', al: 'middle', fill: C.deep });
      f.text(600, 150, 'Beach', { cls: 'sm mute', al: 'middle' });
      let a = -40, dx = 0, dy = -1;
      f.slider({ l: 'Prevailing wind', min: -60, max: 60, step: 5, v: a, fmt: v => v === 0 ? 'straight onshore' : `${Math.abs(v)}° from the ${v < 0 ? 'left' : 'right'}`, on: v => { a = v; setup(); if (!L.on) frame(0, 0); } });
      function setup() {
        const r = a * Math.PI / 180; dx = -Math.sin(r); dy = -Math.cos(r);
        const Lx = S * dx, Ly = -S * dy;
        let sw = '', bw = '', x = Lx >= 0 ? 30 : 610;
        for (let k = 0; k < 40 && x > -1 && x < 641; k++) { const x2 = x + Lx; if (x2 < 0 || x2 > 640) break; sw += `M${x.toFixed(1)} ${base}L${x2.toFixed(1)} ${(base - Ly).toFixed(1)}`; bw += `M${x2.toFixed(1)} ${(base - Ly).toFixed(1)}L${x2.toFixed(1)} ${base}`; x = x2; if (Math.abs(Lx) < 1) break; }
        swP.setAttribute('d', sw); bwP.setAttribute('d', bw);
        const cx = 560, cy = 280;
        f.set(wA, { x1: (cx - dx * 40).toFixed(1), y1: (cy - dy * 40).toFixed(1), x2: (cx + dx * 26).toFixed(1), y2: (cy + dy * 26).toFixed(1) });
        if (a === 0) { f.set(drA, { opacity: 0 }); f.say(drT, 'No drift along the coast'); }
        else { const l = a < 0; f.set(drA, { opacity: 1, x1: l ? 300 : 500, x2: l ? 500 : 300, y1: 92, y2: 92 }); f.say(drT, 'Longshore drift'); }
        const dir = a < 0 ? 'right' : 'left';
        f.out(a === 0 ? 'Waves arrive straight on, so the swash and backwash go straight up and down the beach. Pebbles move up and down but not along: <b>no longshore drift</b>.'
          : `The prevailing wind drives the waves in at an angle of ${Math.abs(a)}°. The <b>swash</b> carries pebbles up the beach at that angle; the <b>backwash</b> pulls them straight back down under gravity. Repeated, this zigzag moves material to the <b>${dir}</b> along the coast.`);
      }
      function frame(t, dt) {
        const sp = 46, gap = 44;
        crests.forEach((c, i) => {
          const s = ((i * gap - t * sp) % (12 * gap) + 12 * gap) % (12 * gap) - 215, px = 320 - dx * s, py = shore - dy * s;
          f.set(c, { x1: (px - dy * 600).toFixed(1), y1: (py + dx * 600).toFixed(1), x2: (px + dy * 600).toFixed(1), y2: (py - dx * 600).toFixed(1) });
        });
        const Lx = S * dx, Ly = -S * dy;
        peb.forEach(p => {
          p.ph += dt / per; if (p.ph >= 1) { p.ph -= 1; p.x += Lx; if (p.x > 660) p.x -= 700; if (p.x < -20) p.x += 700; }
          const up = p.ph < 0.5, q = up ? p.ph / 0.5 : 1;
          const y = up ? p.y - Ly * (p.ph / 0.5) : p.y - Ly * (1 - (p.ph - 0.5) / 0.5);
          f.set(p.el, { cx: (p.x + Lx * q).toFixed(1), cy: y.toFixed(1) });
        });
      }
      setup();
      const L = f.loop(frame);
    }
  });

  G.def('t2-wave-refraction', {
    t: 'Wave refraction on a headland', k: 'sim', h: 360,
    c: 'A coast seen from above. Watch the wave crests: they slow down in shallow water, bend round the headland and spread out in the bays. The dashed lines join points of equal depth.',
    draw(f) {
      const C = f.C, yc = x => 118 + 112 * Math.exp(-Math.pow((x - 320) / 105, 2));
      f.rect(0, 0, f.W, f.H, { fill: C.sea, stroke: 'none' });
      [70, 40, 16].forEach((D, i) => { let d = ''; for (let x = 0; x <= 640; x += 10) d += (x ? 'L' : 'M') + x + ' ' + (yc(x) + D + (2 - i) * 6).toFixed(1); f.path(d, { stroke: C.water2, 'stroke-width': 1, 'stroke-dasharray': '4 4', opacity: 0.6 }); });
      const crestG = f.g(), XS = []; for (let x = 0; x <= 640; x += 10) XS.push(x);
      const crests = []; for (let i = 0; i < 6; i++) crests.push({ y: XS.map(() => 380 + i * 64), el: f.path('', { stroke: '#fff', 'stroke-width': 2.2 }, crestG) });
      // land, beaches in the bays, cliffs on the headland
      let land = 'M0 0L640 0'; for (let x = 640; x >= 0; x -= 8) land += `L${x} ${yc(x).toFixed(1)}`; f.path(land + 'Z', { fill: C.land, stroke: C.land2, 'stroke-width': 1.4 });
      let sand = ''; const sw = x => 11 * (1 - Math.exp(-Math.pow((x - 320) / 120, 2)) * 1.05);
      for (let x = 0; x <= 640; x += 8) sand += (x ? 'L' : 'M') + x + ' ' + (yc(x) - 1).toFixed(1);
      for (let x = 640; x >= 0; x -= 8) sand += `L${x} ${(yc(x) + Math.max(0, sw(x))).toFixed(1)}`;
      f.path(sand + 'Z', { fill: C.sand, stroke: 'none' });
      for (let x = 262; x <= 378; x += 9) { const y = yc(x); f.line(x, y - 1, x, y - 9, { stroke: C.rock2, 'stroke-width': 1.2 }); }
      [[300, 350, 312, 246], [228, 350, 296, 236], [372, 350, 330, 246]].forEach(q => f.arrow(q[0], q[1], q[2], q[3], { stroke: C.warm, 'stroke-width': 1.3, 'stroke-dasharray': '5 4', opacity: 0.8 }));
      f.label(320, 196, 'Headland', { at: [320, 64], d: 'resistant rock sticking out into the sea. The water off it is shallow, so waves slow down and bend towards it.' });
      f.label(560, 132, 'Bay', { at: [560, 64], d: 'the deeper water here lets waves keep their speed and spread out, so they have less energy.' });
      f.label(90, 124, 'Beach', { at: [90, 64], d: 'with less energy in the bay, waves deposit sand and shingle.' });
      f.label(326, 238, 'Energy concentrated', { at: [628, 304], al: 'end', d: 'the bending crests focus wave energy on the headland, so it is eroded.' });
      f.label(110, 170, 'Energy spread out', { at: [14, 304], al: 'start', d: 'the crests spread out round the bay, so each part of the coast gets less energy and deposition happens.' });
      f.out('Waves slow down in the shallow water off the <b>headland</b> and bend towards it, so their energy is <b>concentrated</b> there and it is eroded. In the deeper water of the <b>bays</b> waves keep their speed and spread out; with less energy they <b>deposit</b> sand as beaches.');
      const draw = c => { let d = ''; XS.forEach((x, j) => { d += (j ? 'L' : 'M') + x + ' ' + c.y[j].toFixed(1); }); c.el.setAttribute('d', d); };
      const step = (dt, paint) => {
        crests.forEach(c => {
          let done = 0;
          XS.forEach((x, j) => {
            const dep = Math.min(130, c.y[j] - yc(x));
            if (dep > 3) c.y[j] -= 3.9 * Math.sqrt(dep) * dt; else { c.y[j] = yc(x) + 2; done++; }
          });
          if (done > XS.length * 0.92) { const low = Math.max(...crests.filter(o => o !== c).map(o => o.y[0])); c.y = XS.map(() => Math.max(372, low + 64)); }
          if (paint) { f.set(c.el, { opacity: (1 - done / XS.length * 0.7).toFixed(2) }); draw(c); }
        });
      };
      for (let i = 0; i < 140; i++) step(0.05, false);
      f.loop((t, dt) => step(dt, true));
    }
  });

  /* ===================== s2-2 ===================== */

  G.def('t2-headlands-bays', {
    t: 'Headlands, bays and coves', k: 'sim', h: 360,
    c: 'A coast seen from above, with the sea at the bottom. Choose how the rock bands lie, then move time on. The erosion rates come from a simple model.',
    draw(f) {
      const C = f.C, HARD = C.rock2, SOFT = '#d8c79c', N = 81, XS = [];
      for (let i = 0; i < N; i++) XS.push(i * 8);
      const hardAt = x => (x >= 120 && x < 250) || (x >= 420 && x < 540);
      const raw = XS.map(x => hardAt(x) ? 0.35 : 1.6), rs = raw.map((_, i) => { let s = 0, w = 0; for (let j = -12; j <= 12; j++) { const k = Math.min(N - 1, Math.max(0, i + j)), g = Math.exp(-j * j / 40); s += raw[k] * g; w += g; } return s / w; });
      // discordant
      const dG = f.g();
      [[0, 120, 0], [120, 250, 1], [250, 420, 0], [420, 540, 1], [540, 640, 0]].forEach(([a, b, h]) => f.rect(a, 0, b - a, f.H, { fill: h ? HARD : SOFT, stroke: 'none' }, dG));
      const dSand = f.path('', { fill: C.sand, stroke: 'none' }, dG), dSea = f.path('', { fill: C.sea, stroke: C.water2, 'stroke-width': 1.2 }, dG);
      const hT = f.text(185, 0, 'Headland', { cls: 'sm b halo', al: 'middle' }, dG), bT = f.text(335, 0, 'Bay', { cls: 'sm b halo', al: 'middle' }, dG);
      // concordant
      const cG = f.g({ display: 'none' });
      f.rect(0, 0, f.W, 92, { fill: HARD, stroke: 'none' }, cG); f.rect(0, 92, f.W, 120, { fill: SOFT, stroke: 'none' }, cG); f.rect(0, 212, f.W, f.H - 212, { fill: HARD, stroke: 'none' }, cG);
      const cSea = f.rect(0, 290, f.W, 120, { fill: C.sea, stroke: C.water2, 'stroke-width': 1.2 }, cG);
      const cSand = f.path('', { fill: C.sand, stroke: 'none' }, cG), cCove = f.path('', { fill: C.sea, stroke: C.water2, 'stroke-width': 1.2 }, cG);
      const cGap = f.rect(320, 212, 0, 80, { fill: C.sea, stroke: 'none' }, cG);
      const coveT = f.text(320, 0, 'Cove', { cls: 'sm b halo', al: 'middle' }, cG);
      // key
      f.rect(8, 8, 556, 30, { fill: C.paper, stroke: C.line, 'stroke-width': 1, rx: 6, opacity: 0.92 });
      f.rect(16, 16, 18, 14, { fill: HARD, stroke: C.ink2, 'stroke-width': 1 }); f.text(40, 28, 'Resistant rock', { cls: 'sm' });
      f.rect(330, 16, 18, 14, { fill: SOFT, stroke: C.ink2, 'stroke-width': 1 }); f.text(354, 28, 'Less resistant rock', { cls: 'sm' });
      let mode = 0, T = 0;
      f.choice({ l: 'Rock bands', o: ['At right angles (discordant)', 'Parallel (concordant)'], v: 0, on: i => { mode = i; upd(); } });
      f.slider({ l: 'Time', min: 0, max: 10, step: 0.5, v: 0, fmt: v => v === 0 ? 'start' : `${f.fx(v, 1)} of 10`, on: v => { T = v; upd(); } });
      function upd() {
        f.set(dG, { display: mode ? 'none' : null }); f.set(cG, { display: mode ? null : 'none' });
        if (mode === 0) {
          const y = XS.map((x, i) => 290 - T * 9.5 * rs[i]), sw = XS.map((x, i) => Math.max(0, (290 - y[i] - 34) * 0.2));
          let s = 'M0 360'; XS.forEach((x, i) => { s += `L${x} ${y[i].toFixed(1)}`; }); dSand.setAttribute('d', s + 'L640 360Z');
          let w = 'M0 360'; XS.forEach((x, i) => { w += `L${x} ${(y[i] + sw[i]).toFixed(1)}`; }); dSea.setAttribute('d', w + 'L640 360Z');
          const yh = y[23], yb = y[42] + sw[42];
          f.set(hT, { y: (yh + 34).toFixed(1), opacity: T >= 3 ? 1 : 0 }); f.set(bT, { y: Math.min(330, yb + 40).toFixed(1), opacity: T >= 3 ? 1 : 0 });
          f.out(T < 1 ? 'Bands of resistant and less resistant rock meet the coast <b>at right angles</b>: a <b>discordant coastline</b>. Move time on.'
            : 'The less resistant rock (such as clay or sand) is eroded faster, forming curved <b>bays</b> with sheltered beaches. The resistant rock (such as chalk or granite) is left sticking out as <b>headlands</b> with steep cliffs.' + (T >= 6 ? ' Wave refraction now concentrates erosion on the headlands.' : ''));
        } else {
          const coast = 290 - T * 2.5, gw = f.clamp((T - 3) / 1.5, 0, 1) * 34, r = f.clamp((T - 4) / 6, 0, 1);
          f.set(cSea, { y: coast.toFixed(1) }); f.set(cGap, { x: (320 - gw / 2).toFixed(1), width: gw.toFixed(1), height: (coast - 212 + 4).toFixed(1) });
          const ell = (rx, ry) => { let d = ''; for (let i = 0; i <= 40; i++) { const a = Math.PI * i / 40, x = 320 + rx * Math.cos(a), y = Math.max(96, 212 - ry * Math.sin(a)); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return d + 'Z'; };
          const rx = 22 + r * 140, ry = 14 + r * 118;
          cSand.setAttribute('d', r > 0 ? ell(rx, ry) : ''); cCove.setAttribute('d', r > 0 ? ell(Math.max(1, rx - 12), Math.max(1, ry - 12)) : '');
          f.set(coveT, { y: (212 - ry * 0.45).toFixed(1), opacity: r > 0.25 ? 1 : 0 });
          f.out(T < 3 ? 'The bands run <b>parallel</b> to the coast: a <b>concordant coastline</b>. The resistant rock at the front protects the softer rock behind, so the coast stays fairly straight.'
            : T < 5 ? 'Erosion along a crack has <b>breached</b> the resistant rock at the front.'
              : 'Behind the breach the sea erodes the less resistant rock quickly, forming a round <b>cove</b> with a narrow entrance.' + (r >= 1 ? ' The back of the cove reaches the next band of resistant rock, which erodes slowly.' : ''));
        }
      }
      upd();
    }
  });

  G.def('t2-wave-cut-platform', {
    t: 'Wave-cut notch, platform and cliff retreat', k: 'sim', h: 320,
    c: 'A cliff seen from the side. Move time on to watch the notch grow until the cliff above collapses, again and again, then switch the tide. Distances come from a simple model.',
    draw(f) {
      const C = f.C, HT = 204, LT = 248, X0 = 330, D = 70, yp = x => 226 + (560 - x) * 0.055;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      let pl = 'M0 320'; for (let x = 0; x <= 640; x += 20) pl += `L${x} ${yp(x).toFixed(1)}`; f.path(pl + 'L640 320Z', { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 });
      const water = f.rect(0, HT, f.W, f.H - HT, { fill: C.sea, stroke: 'none', opacity: 0.82 });
      f.line(0, HT, 640, HT, { stroke: C.water2, 'stroke-width': 1, 'stroke-dasharray': '6 4' }); f.line(0, LT, 640, LT, { stroke: C.water2, 'stroke-width': 1, 'stroke-dasharray': '6 4' });
      f.text(8, HT - 6, 'High tide', { cls: 'sm halo' }); f.text(8, LT - 6, 'Low tide', { cls: 'sm halo' });
      const ghosts = f.g(), rubble = f.g();
      const cliff = f.path('', { fill: C.land2, stroke: C.rock2, 'stroke-width': 1.4 }), grass = f.rect(0, 64, 0, 6, { fill: C.veg, stroke: 'none' });
      const crack = f.path('', { stroke: C.ink, 'stroke-width': 1.4 }), waveA = f.arrow(0, 0, 0, 0, { stroke: C.water2, 'stroke-width': 2 });
      const retA = f.arrow(0, 0, 0, 0, { stroke: C.clay, 'stroke-width': 1.6 }), retT = f.text(0, 38, 'Cliff retreats', { cls: 'sm b', al: 'middle', fill: C.clay });
      const notchL = f.line(0, 0, 0, 0, { stroke: C.ink2, 'stroke-width': 1 }), notchT = f.text(0, 0, 'Wave-cut notch', { cls: 'sm b halo', al: 'end' });
      const platT = f.text(0, 0, 'Wave-cut platform', { cls: 'sm b halo', al: 'middle' }), cliffT = f.text(0, 120, 'Cliff', { cls: 'sm b', al: 'middle' });
      let T = 0, tide = 0;
      f.choice({ l: 'Tide', o: ['High', 'Low'], v: 0, on: i => { tide = i; upd(); } });
      f.slider({ l: 'Time', min: 0, max: 3, step: 0.05, v: 0, fmt: v => { const n = Math.floor(v + 1e-6); return n + (n === 1 ? ' collapse' : ' collapses') + ' so far'; }, on: v => { T = v; upd(); } });
      function upd() {
        const n = Math.floor(T + 1e-6), fr = T - n, xf = X0 + n * D, nd = Math.min(1, fr / 0.85) * 46, y0 = yp(xf);
        f.set(water, { y: tide ? LT : HT, height: f.H - (tide ? LT : HT) });
        const wy = tide ? LT + 8 : y0 - 16, wx = tide ? Math.min(xf - 40, 200) : xf - 6;
        f.set(waveA, { x1: wx - 70, y1: wy, x2: wx, y2: wy });
        cliff.setAttribute('d', `M640 320L640 70L${xf} 70L${xf} ${(y0 - 30).toFixed(1)}Q${(xf + nd).toFixed(1)} ${(y0 - 22).toFixed(1)} ${(xf + nd).toFixed(1)} ${(y0 - 12).toFixed(1)}Q${(xf + nd * 0.8).toFixed(1)} ${(y0 - 2).toFixed(1)} ${xf} ${y0.toFixed(1)}L${xf} 320Z`);
        f.set(grass, { x: xf, width: 640 - xf });
        crack.setAttribute('d', fr > 0.8 && nd > 30 ? `M${(xf + nd).toFixed(1)} ${(y0 - 26).toFixed(1)}L${(xf + nd + 6).toFixed(1)} ${(y0 - 70).toFixed(1)}L${(xf + nd + 2).toFixed(1)} ${(y0 - 110).toFixed(1)}L${(xf + nd + 10).toFixed(1)} 70` : '');
        f.clear(ghosts); for (let k = 0; k < n; k++) f.line(X0 + k * D, 70, X0 + k * D, yp(X0 + k * D), { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 4' }, ghosts);
        f.clear(rubble);
        if (n >= 1 && fr < 0.5) { const R = f.rand(n * 7), m = Math.round(9 * (1 - fr * 2)); for (let i = 0; i < m; i++) { const x = xf - 8 - R() * 56, r = 4 + R() * 6; f.circle(x, yp(x) - r + 2, r, { fill: C.land2, stroke: C.rock2, 'stroke-width': 1 }, rubble); } }
        const moved = xf + nd * 0.2 - X0 > 8;
        f.set(retA, { x1: X0, y1: 52, x2: Math.max(X0 + 1, xf), y2: 52, opacity: n >= 1 ? 1 : 0 }); f.set(retT, { x: (X0 + xf) / 2, opacity: n >= 1 ? 1 : 0 });
        f.set(notchL, { x1: xf + nd * 0.5, y1: y0 - 14, x2: xf - 10, y2: y0 - 46, opacity: nd > 8 ? 1 : 0 });
        f.set(notchT, { x: xf - 12, y: y0 - 50, opacity: nd > 8 ? 1 : 0 });
        const px = Math.max(150, (X0 - 100 + xf) / 2); f.set(platT, { x: px, y: yp(px) + 26, opacity: n >= 1 ? 1 : 0 });
        f.set(cliffT, { x: (xf + 640) / 2 });
        let s;
        if (n === 0 && fr < 0.12) s = 'Destructive waves attack the foot of the cliff between high and low tide by <b>hydraulic action</b> and <b>corrasion</b>.';
        else if (fr < 0.12) s = 'The overhang has <b>collapsed</b>. Waves break up and carry away the fallen rock, and the attack starts again further inland.';
        else if (fr < 0.8) s = 'A <b>wave-cut notch</b> is cut into the foot of the cliff. The rock above is being <b>undercut</b>.';
        else s = 'The overhanging rock is no longer supported. Cracks open and it is about to <b>collapse</b>.';
        if (n >= 1) s += ` The cliff has <b>retreated</b> inland, leaving a gently sloping, rocky <b>wave-cut platform</b>, ${tide ? 'exposed now at low tide' : 'covered now at high tide'}.`;
        else if (tide) s += ' At low tide the waves cannot reach the foot of the cliff.';
        f.out(s);
      }
      upd();
    }
  });

  G.def('t2-cave-arch-stack', {
    t: 'Cave, arch, stack and stump', k: 'sim', h: 320,
    c: 'A headland seen from the side, with the sea all round its end. Step through the stages.',
    draw(f) {
      const C = f.C, HT = 236, LT = 264;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const g = f.g();
      const water = () => {
        f.rect(0, HT, f.W, f.H - HT, { fill: C.sea, stroke: 'none', opacity: 0.84 }, g);
        f.line(0, HT, 640, HT, { stroke: C.water2, 'stroke-width': 1.2 }, g);
        f.line(0, LT, 640, LT, { stroke: C.water2, 'stroke-width': 1, 'stroke-dasharray': '6 4' }, g);
        f.text(8, HT - 6, 'High tide', { cls: 'sm halo' }, g); f.text(8, LT + 18, 'Low tide', { cls: 'sm halo' }, g);
        f.arrow(632, 250, 584, 250, { stroke: C.water2, 'stroke-width': 1.8 }, g);
      };
      const rock = (pts) => f.path(f.smooth(pts, false) + 'L0 320Z', { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 }, g);
      const strata = (x1, x2) => [110, 150, 190].forEach(y => f.line(x1, y, x2, y + 2, { stroke: C.rock2, 'stroke-width': 0.8, opacity: 0.5 }, g));
      const tag = (x, y, s, tx, ty) => { f.line(x, y, tx, ty + 6, { stroke: C.ink2, 'stroke-width': 1 }, g); f.circle(x, y, 3, { fill: C.ink, stroke: C.paper, 'stroke-width': 1.2 }, g); f.text(tx, ty, s, { cls: 'b halo', al: 'middle' }, g); };
      const FULL = [[0, 62], [200, 66], [380, 72], [520, 78], [548, 86], [556, 130], [552, 210], [560, 320]];
      const CUT = [[0, 62], [200, 66], [380, 72], [420, 75], [438, 88], [442, 140], [436, 220], [444, 320]];
      function stage(s) {
        f.clear(g);
        rock(s >= 3 ? CUT : FULL); strata(0, s >= 3 ? 438 : 552);
        f.path(f.smooth((s >= 3 ? CUT : FULL).slice(0, 4)), { stroke: C.veg, 'stroke-width': 6, transform: 'translate(0 -2)' }, g);
        if (s === 0) { f.path('M470 79 L466 120 L474 160 L468 200 L472 246', { stroke: C.ink, 'stroke-width': 1.6 }, g); tag(470, 140, 'Crack', 470, 34); }
        if (s === 1) { f.path('M470 79 L466 120 L472 170', { stroke: C.ink, 'stroke-width': 1.2 }, g); f.path('M446 262 Q446 206 472 198 Q498 206 498 262Z', { fill: C.ink2, stroke: C.ink, 'stroke-width': 1.2 }, g); tag(472, 214, 'Cave', 472, 34); }
        if (s === 2) { f.path('M440 320 L440 214 Q440 160 472 156 Q504 160 504 214 L504 320Z', { fill: C.sky, stroke: C.rock2, 'stroke-width': 1.4 }, g); tag(472, 175, 'Arch', 472, 34); }
        if (s >= 3) {
          const top = s === 3 ? 92 : 246;
          f.path(s === 3 ? 'M500 320 L504 210 L498 130 L502 96 L522 90 L546 92 L556 130 L552 210 L560 320Z' : `M502 320 L505 ${top + 6} L520 ${top} L546 ${top + 2} L556 ${top + 8} L560 320Z`, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 }, g);
          const R = f.rand(s); for (let i = 0; i < 6; i++) { const x = 452 + R() * 40, r = 4 + R() * 5; f.circle(x, 300 - R() * 6, r, { fill: C.rock2, stroke: C.ink2, 'stroke-width': 0.8 }, g); }
        }
        if (s === 4) f.path('M384 262 Q384 222 402 216 Q420 222 420 262Z', { fill: C.ink2, stroke: C.ink, 'stroke-width': 1 }, g);
        water();
        if (s === 3) tag(528, 140, 'Stack', 528, 34);
        if (s === 4) { tag(530, 250, 'Stump', 560, 200); tag(402, 236, 'New cave', 320, 160); }
        f.text(170, 110, 'Headland', { cls: 'b halo', al: 'middle' }, g);
      }
      f.steps([
        ['Crack', 'Waves attack a line of weakness in the headland, such as a crack, joint or fault, by <b>hydraulic action</b> and <b>corrasion</b>.'],
        ['Cave', 'The crack is widened and deepened at the foot of the cliff into a <b>cave</b>.'],
        ['Arch', 'The cave is eroded right through the headland, forming an <b>arch</b>.'],
        ['Stack', 'Erosion at the base of the arch and weathering of its roof make the roof collapse. A tall column of rock, a <b>stack</b>, is left separated from the headland.'],
        ['Stump', 'The stack is undercut at its base and collapses, leaving a short <b>stump</b>, often covered at high tide. Meanwhile a new cave starts on the headland.']
      ], stage);
      stage(0);
    }
  });

  G.def('t2-spit', {
    t: 'How a spit forms', k: 'sim', h: 320,
    c: 'A coast seen from above, where it turns into a river mouth. Step through the stages.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, f.H, { fill: C.sea, stroke: 'none' });
      f.path('M0 0 L330 0 L330 60 Q330 118 296 134 L0 142Z', { fill: C.land, stroke: C.land2, 'stroke-width': 1.4 });
      f.path('M540 0 L640 0 L640 140 L600 138 Q552 132 544 90Z', { fill: C.land, stroke: C.land2, 'stroke-width': 1.4 });
      f.path('M0 148 L298 138', { stroke: C.sand, 'stroke-width': 12, 'stroke-linecap': 'butt' });
      f.arrow(480, 14, 480, 66, { stroke: C.water2, 'stroke-width': 1.6 }); f.text(490, 44, 'River', { cls: 'sm', al: 'start' });
      let zz = 'M24 160'; for (let x = 24; x < 250; x += 22) zz += ` l22 -16 l0 16`;
      f.path(zz, { stroke: C.clay, 'stroke-width': 1.5 });
      f.arrow(70, 184, 230, 184, { stroke: C.clay, 'stroke-width': 1.8 });
      f.text(150, 206, 'Longshore drift', { cls: 'sm b halo', al: 'middle', fill: C.clay });
      f.arrow(70, 276, 140, 216, { stroke: C.deep, 'stroke-width': 2.4 }); f.text(24, 304, 'Prevailing wind', { cls: 'sm b halo', fill: C.deep });
      const g = f.g();
      const SP = [[292, 140], [322, 147], [352, 151], [384, 153], [414, 153], [440, 150], [462, 145], [476, 136], [480, 122], [473, 108]];
      function stage(s) {
        f.clear(g);
        if (s >= 4) {
          f.path('M302 132 Q322 108 332 80 Q372 86 410 104 Q450 120 466 136 L456 143 Q400 147 340 143Z', { fill: '#a9bf80', stroke: C.veg2, 'stroke-width': 1 }, g);
          f.path('M340 140 Q356 122 380 116 Q404 118 430 134 M380 116 Q384 104 378 92', { stroke: C.water2, 'stroke-width': 1.2 }, g);
          f.text(392, 64, 'Saltmarsh', { cls: 'sm b halo', al: 'middle', fill: C.veg2 }, g);
        }
        const n = [0, 3, 7, 10, 10][s];
        if (n) { const d = f.smooth(SP.slice(0, n)); f.path(d, { stroke: C.land2, 'stroke-width': 15 }, g); f.path(d, { stroke: C.sand, 'stroke-width': 12 }, g); }
        if (s === 1) f.text(340, 184, 'Deposition', { cls: 'sm b halo', al: 'middle' }, g);
        if (s >= 2) f.text(390, 184, 'Spit', { cls: 'b halo', al: 'middle' }, g);
        if (s >= 3) {
          f.text(494, 116, 'Hooked end', { cls: 'sm b halo', al: 'start' }, g);
          f.arrow(590, 276, 530, 220, { stroke: C.deep, 'stroke-width': 2.4 }, g); f.text(630, 304, 'Wind changes', { cls: 'sm b halo', al: 'end', fill: C.deep }, g);
        }
      }
      f.steps([
        ['Longshore drift', 'Waves arrive at an angle set by the prevailing wind, so <b>longshore drift</b> carries sand and shingle along the coast.'],
        ['Deposition begins', 'Where the coast changes direction at the river mouth, the material is <b>deposited</b> and starts to build out into the sea.'],
        ['The spit grows', 'More material is added, forming a long, narrow ridge joined to the land at one end: a <b>spit</b>. The river keeps a channel open beyond it.'],
        ['Hooked end', 'A change in wind and wave direction curves the end round into a <b>hooked (recurved) end</b>.'],
        ['Saltmarsh', 'The water behind the spit is sheltered and calm, so mud is deposited and a <b>saltmarsh</b> forms.']
      ], stage);
      stage(0);
    }
  });

  /* ===================== s2-3 ===================== */

  G.def('t2-groynes', {
    t: 'Groynes and longshore drift', k: 'sim', h: 320,
    c: 'A beach seen from above, with longshore drift moving sand to the right. Add groynes and watch where the sand goes. The beach widths come from a simple model.',
    draw(f) {
      const C = f.C, back = 110, GR = [120, 240, 360, 480], N = 81, XS = [];
      for (let i = 0; i < N; i++) XS.push(i * 8);
      let W = XS.map(() => 50), mode = 0;
      const target = () => XS.map(x => { if (!mode) return 50; if (x >= 480) return 50 - 36 * Math.min(1, (x - 480) / 70); const l = Math.floor(x / 120) * 120; return 28 + 52 * (x - l) / 120; });
      f.rect(0, 0, f.W, back, { fill: C.land, stroke: 'none' });
      for (let i = 0; i < 9; i++) house(f, 40 + i * 68, 46 + (i % 2) * 14, 1);
      f.rect(0, back, f.W, f.H - back, { fill: C.sea, stroke: 'none' });
      const sand = f.path('', { fill: C.sand, stroke: C.land2, 'stroke-width': 1.2 });
      f.line(0, back, f.W, back, { stroke: C.land2, 'stroke-width': 1.4 });
      const grG = f.g({ opacity: 0 });
      GR.forEach(x => { f.line(x, back - 6, x, 212, { stroke: C.soil2, 'stroke-width': 4.5, 'stroke-linecap': 'butt' }, grG); });
      f.text(240, 232, 'Groyne', { cls: 'sm b halo', al: 'middle' }, grG);
      const starve = f.g({ opacity: 0 });
      [548, 590].forEach(x => f.arrow(x, 150, x, back + 6, { stroke: C.bad, 'stroke-width': 1.8 }, starve));
      f.text(566, 232, 'Beach starved', { cls: 'sm b halo', al: 'middle', fill: C.bad }, starve);
      const R = f.rand(3), dots = [], dG = f.g();
      for (let i = 0; i < 26; i++) dots.push({ x: R() * 640, ph: R() * 6, el: f.circle(0, 0, 2.6, { fill: C.soil2, stroke: 'none' }, dG) });
      f.arrow(250, 92, 390, 92, { stroke: C.ink, 'stroke-width': 2 }); f.text(320, 84, 'Longshore drift', { cls: 'sm b halo', al: 'middle' });
      f.arrow(40, 310, 96, 262, { stroke: C.deep, 'stroke-width': 2.4 }); f.text(104, 300, 'Prevailing wind', { cls: 'sm b halo', fill: C.deep });
      f.choice({ l: 'Defence', o: ['No groynes', 'Groynes'], v: 0, on: i => { mode = i; f.set(grG, { opacity: i }); say(); if (!L.on) { W = target(); frame(0, 0); } } });
      function say() {
        f.out(mode ? '<b>Groynes</b> trap sand moved by longshore drift on their updrift side, building a wider beach that absorbs wave energy. They are fairly cheap. But less sand passes on, so the beach <b>further along the coast</b> is starved of sand and erosion increases there.'
          : 'With no groynes, <b>longshore drift</b> carries sand along the whole beach. Sand arriving from further up the coast replaces the sand moved on, so the beach stays about the same width.');
      }
      function frame(t, dt) {
        const T = target(); W = W.map((w, i) => w + (T[i] - w) * Math.min(1, dt * 0.6));
        let d = `M0 ${back}`; XS.forEach((x, i) => { d += `L${x} ${(back + W[i]).toFixed(1)}`; }); sand.setAttribute('d', d + `L640 ${back}Z`);
        const st = W[XS.length - 5]; f.set(starve, { opacity: f.clamp((40 - st) / 20, 0, 1).toFixed(2) });
        dots.forEach(p => {
          let x = p.x + 30 * dt, op = 1;
          if (mode) {
            const k = Math.floor(p.x / 120);
            if (p.x < 480) { const end = (k + 1) * 120 - 5; if (x > end) { x = k * 120 + 6 + R() * 30; } op = f.clamp((end - x) / 14, 0, 1); }
            else { op = 0; if (x > 640) x = R() * 470; }
          } else if (x > 640) x -= 640;
          p.x = x; const i = Math.min(N - 1, Math.round(x / 8));
          f.set(p.el, { cx: x.toFixed(1), cy: (back + W[i] - 5 + Math.sin(t * 3 + p.ph) * 3).toFixed(1), opacity: op.toFixed(2) });
        });
      }
      say();
      const L = f.loop(frame);
    }
  });

  G.def('t2-coast-defences', {
    t: 'Protecting the coast: hard and soft engineering', k: 'sim', h: 276,
    c: 'Choose a defence and watch what happens to a wave that reaches it. Hard engineering builds structures; soft engineering works with natural processes.',
    draw(f) {
      const C = f.C, SL = 196;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const up = f.g({ transform: 'translate(0 -44)' });
      f.rect(0, SL, f.W, 130, { fill: C.sea, stroke: 'none' }, up);
      const waveFill = f.path('', { fill: C.sea, stroke: 'none' }, up), waveLine = f.path('', { stroke: C.water2, 'stroke-width': 1.4 }, up);
      f.path('M0 300 Q200 290 360 248 L640 230 L640 320 L0 320Z', { fill: C.sand, stroke: C.land2, 'stroke-width': 1.2 }, up);
      const g = f.g({}, up);
      const SPEC = [
        { n: 'Sea wall', shore: 420, z: null },
        { n: 'Rock armour', shore: 444, z: [352, 444] },
        { n: 'Gabions', shore: 446, z: [376, 446] },
        { n: 'Nourishment', shore: 336, z: [250, 470] },
        { n: 'Managed retreat', shore: 520, z: [330, 520] }
      ];
      const cliff = () => { f.path('M448 320 L446 220 L440 120 L640 120 L640 320Z', { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 }, g); f.rect(440, 114, 200, 6, { fill: C.veg, stroke: 'none' }, g); [520, 556, 592].forEach(x => house(f, x, 114, 1.1, g)); };
      const note = (x, y, s, al, col) => f.text(x, y, s, { cls: 'sm b halo', al: al || 'middle', fill: col || C.ink }, g);
      let mode = 0, p = -40, dir = 1, amp = 16;
      function build() {
        f.clear(g); const s = SPEC[mode];
        if (mode === 0) {
          f.path('M436 320 L436 152 L640 152 L640 320Z', { fill: C.land, stroke: C.land2, 'stroke-width': 1.2 }, g);
          f.path('M404 300 L408 252 Q420 200 418 168 Q414 150 402 146 L404 140 L446 140 L446 300Z', { fill: C.built, stroke: C.road, 'stroke-width': 1.4 }, g);
          [524, 562, 600].forEach(x => house(f, x, 152, 1.1, g));
          note(426, 126, 'Curved sea wall'); note(312, 150, 'Wave reflected', 'end', C.clay);
          f.arrow(384, 162, 322, 162, { stroke: C.clay, 'stroke-width': 1.8 }, g);
        } else if (mode === 1) {
          cliff();
          const R = f.rand(4); for (let k = 0; k < 4; k++) for (let x = 362 + k * 20; x <= 438; x += 19) { const y = 240 - k * 17 + R() * 3, r = 10 + R() * 3; f.path(`M${x - r} ${y}Q${x - r} ${y - r} ${x} ${y - r}Q${x + r} ${y - r * 0.8} ${x + r} ${y}Q${x + r * 0.7} ${y + r} ${x} ${y + r * 0.9}Q${x - r} ${y + r} ${x - r} ${y}Z`, { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1 }, g); }
          note(330, 150, 'Rock armour', 'end'); f.line(334, 154, 380, 200, { stroke: C.ink2, 'stroke-width': 1 }, g);
        } else if (mode === 2) {
          cliff();
          [[380, 222, 3], [402, 196, 2], [424, 170, 1]].forEach(([x, y, k]) => {
            for (let j = 0; j < k; j++) { const xx = x + j * 22; f.rect(xx, y, 22, 26, { fill: C.rock, stroke: C.ink2, 'stroke-width': 1.2 }, g); f.path(`M${xx + 7} ${y}V${y + 26}M${xx + 15} ${y}V${y + 26}M${xx} ${y + 9}H${xx + 22}M${xx} ${y + 17}H${xx + 22}`, { stroke: C.ink3, 'stroke-width': 0.7 }, g); }
          });
          note(330, 150, 'Gabions', 'end'); f.line(334, 154, 400, 200, { stroke: C.ink2, 'stroke-width': 1 }, g);
        } else if (mode === 3) {
          f.path('M150 298 Q260 250 336 196 Q420 168 480 160 L640 158 L640 320 L150 320Z', { fill: C.sand, stroke: 'none' }, g); f.path('M150 298 Q260 250 336 196 Q420 168 480 160 L640 158', { stroke: C.land2, 'stroke-width': 1.2 }, g);
          f.path('M330 246 Q380 214 420 196 Q470 178 520 166', { stroke: C.ink2, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, g);
          [540, 576, 612].forEach(x => house(f, x, 158, 1.1, g));
          f.path('M70 192 L150 192 L140 204 L80 204Z', { fill: C.slate, stroke: C.ink, 'stroke-width': 1 }, g); f.rect(118, 180, 14, 12, { fill: C.paper, stroke: C.ink, 'stroke-width': 1 }, g);
          f.path('M150 194 Q230 178 330 190', { stroke: C.ink2, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, g);
          note(110, 168, 'Ship adds sand'); note(430, 140, 'Wider, higher beach'); note(440, 220, 'Old beach', 'start', C.ink2);
        } else {
          f.path('M330 320 L330 208 Q400 204 470 205 L520 202 L520 320Z', { fill: C.mud, stroke: C.soil2, 'stroke-width': 1 }, g);
          f.path('M330 208 Q400 204 470 205 L520 202', { stroke: C.veg, 'stroke-width': 5 }, g);
          for (let x = 340; x < 516; x += 14) f.path(`M${x} 205l-3 -9M${x} 205l0 -11M${x} 205l3 -9`, { stroke: C.veg2, 'stroke-width': 1.2 }, g);
          f.path('M520 320 L520 188 L536 168 L560 168 L572 182 L640 182 L640 320Z', { fill: C.land, stroke: C.land2, 'stroke-width': 1.2 }, g);
          f.rect(318, 172, 12, 32, { fill: C.built, stroke: C.road, 'stroke-width': 1 }, g); f.path('M318 172 L322 166 L330 172', { stroke: C.road, 'stroke-width': 1 }, g);
          [584, 618].forEach(x => house(f, x, 182, 1, g));
          note(426, 176, 'Saltmarsh', 'middle', C.veg2); note(548, 150, 'New bank'); note(300, 150, 'Old wall breached', 'end');
          f.line(304, 154, 322, 168, { stroke: C.ink2, 'stroke-width': 1 }, g);
        }
        if (s.z) note(s.z[0] - 20, 280, 'Energy absorbed', 'end', C.good);
        const T = [
          '<b>Sea wall</b> (hard engineering): a curved concrete wall reflects wave energy back out to sea. <b>For:</b> protects towns and gives a promenade. <b>Against:</b> very expensive, can increase erosion at its base and further along the coast, and spoils the natural look.',
          '<b>Rock armour</b> (rip-rap, hard engineering): large boulders piled at the foot of the cliff absorb wave energy. <b>For:</b> cheaper than a sea wall. <b>Against:</b> can look out of place, and storms can move the boulders.',
          '<b>Gabions</b> (hard engineering): wire cages filled with rocks absorb wave energy. <b>For:</b> cheap. <b>Against:</b> they rust and break within years.',
          '<b>Beach nourishment</b> (soft engineering): sand or shingle is added to make the beach wider and higher, so it absorbs wave energy. <b>For:</b> looks natural and helps tourism. <b>Against:</b> it must be repeated often, which is expensive.',
          '<b>Managed retreat</b> (soft engineering): the sea is allowed to flood low-value land, which becomes saltmarsh that absorbs wave energy. <b>For:</b> cheap and creates habitat. <b>Against:</b> farmland or homes are lost, and owners may need compensation.'
        ];
        f.out(T[mode]); p = -40; dir = 1; amp = 16;
      }
      f.choice({ l: 'Defence', o: SPEC.map(s => s.n), v: 0, on: i => { mode = i; build(); if (!L.on) frame(0, 0); } });
      function frame(t, dt) {
        const s = SPEC[mode];
        p += dir * 110 * dt;
        if (s.z) { if (p > s.z[0]) amp = 16 * f.clamp(1 - (p - s.z[0]) / (s.z[1] - s.z[0]), 0, 1); if (p > s.z[1] + 20) { p = -40; amp = 16; } }
        else { if (dir > 0 && p > s.shore - 10) { dir = -1; amp = 13; } if (dir < 0 && p < -50) { dir = 1; p = -40; amp = 16; } }
        let d = `M0 ${SL}`;
        for (let x = 0; x <= s.shore; x += 6) d += `L${x} ${(SL - amp * Math.exp(-Math.pow((x - p) / 24, 2))).toFixed(1)}`;
        waveLine.setAttribute('d', d); waveFill.setAttribute('d', d + `L${s.shore} ${SL}Z`);
      }
      build();
      const L = f.loop(frame);
    }
  });

  G.def('t2-tropical-storm', {
    t: 'Inside a tropical storm', k: 'dia', h: 360,
    c: 'A slice through a tropical storm. Tap a label, or press Hide labels and name the parts. Heights are not to scale.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.rect(0, 300, f.W, 60, { fill: C.sea, stroke: 'none' });
      f.path('M0 300 Q40 294 80 300 T160 300 T240 300 T320 300 T400 300 T480 300 T560 300 T640 300', { stroke: C.water2, 'stroke-width': 1.4 });
      const TOP = [[30, 254], [36, 232]]; for (let x = 46, k = 0; x <= 286; x += 16, k++) TOP.push([x, 232 - 160 * Math.pow((x - 30) / 260, 1.4) - (k % 2 ? 0 : 9)]); TOP.push([284, 66]);
      const side = m => { const P = TOP.map(p => [m ? 640 - p[0] : p[0], p[1]]); const E = [[296, 80], [298, 180], [304, 268]].map(p => [m ? 640 - p[0] : p[0], p[1]]); return f.smooth(P.concat(E)) + `L${m ? 610 : 30} 266Z`; };
      [0, 1].forEach(m => f.path(side(m), { fill: C.cloud, stroke: C.grey, 'stroke-width': 1.2 }));
      [[250, 272], [270, 272], [366, 272], [386, 272], [160, 262], [450, 262]].forEach(([x, y]) => f.path(`M${x} ${y}l-6 20M${x + 9} ${y}l-6 20`, { stroke: C.cool, 'stroke-width': 1.2 }));
      [[260, 250], [380, 250]].forEach(([x]) => f.arrow(x, 250, x, 96, { stroke: C.warm, 'stroke-width': 2 }));
      f.arrow(320, 96, 320, 240, { stroke: C.ink3, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' });
      f.arrow(240, 50, 70, 50, { stroke: C.ink2, 'stroke-width': 1.6 }); f.arrow(400, 50, 570, 50, { stroke: C.ink2, 'stroke-width': 1.6 });
      f.arrow(20, 288, 210, 288, { stroke: C.deep, 'stroke-width': 2 }); f.arrow(620, 288, 430, 288, { stroke: C.deep, 'stroke-width': 2 });
      f.label(320, 170, 'Eye', { at: [320, 30], dot: true, d: 'the calm, clear centre of the storm. Air sinks here, so there is little cloud.' });
      f.label(392, 150, 'Eye wall', { at: [470, 112], al: 'start', d: 'a ring of very tall cloud around the eye, where the winds and rain are strongest.' });
      f.label(260, 200, 'Warm air rises', { at: [206, 150], al: 'end', d: 'warm, moist air rises rapidly over the ocean, which powers the storm.' });
      f.label(380, 84, 'Condensation', { at: [470, 76], al: 'start', d: 'the rising air cools and its water vapour condenses, releasing heat that drives the storm.' });
      f.label(120, 288, 'Air spirals in', { at: [24, 230], al: 'start', d: 'air rushes in to replace the rising air and spirals around the eye; the Coriolis effect makes it spin.' });
      f.label(500, 318, 'Warm ocean', { at: [630, 344], al: 'end', d: 'sea surface temperatures of at least about 26 to 27 °C supply the warm, moist air that fuels the storm.' });
    }
  });

  G.def('t2-coral-conditions', {
    t: 'What a coral reef needs', k: 'sim', h: 330,
    c: 'Change the water and watch the reef. The temperature and depth limits come from a simple model; real reefs vary.',
    draw(f) {
      const C = f.C, top = 34, PX = 4.4;
      f.rect(0, 0, f.W, top, { fill: C.sky, stroke: 'none' });
      const water = f.rect(0, top, f.W, f.H - top, { fill: C.sea, stroke: 'none' });
      const shade = []; for (let i = 0; i < 8; i++) shade.push(f.rect(0, top + i * 37, f.W, 38, { fill: C.deep, stroke: 'none', opacity: 0 }));
      const rays = []; for (let i = 0; i < 5; i++) rays.push(f.line(120 + i * 90, top, 150 + i * 90, top + 100, { stroke: '#fff7d6', 'stroke-width': 3, opacity: 0.5 }));
      f.line(0, top, f.W, top, { stroke: C.water2, 'stroke-width': 1.4 });
      const silt = f.g(), mud = [], R = f.rand(9);
      for (let i = 0; i < 34; i++) mud.push({ x: R() * 640, y: top + 10 + R() * 280, el: f.circle(0, 0, 1.8, { fill: C.mud, stroke: 'none' }, silt) });
      const reef = f.g(), ledge = f.path('', { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.2 }), corals = [];
      const CO = [['b', 262, 0.75], ['m', 296, 0.65], ['f', 330, 0.75], ['b', 366, 0.6], ['m', 400, 0.75], ['b', 436, 0.75], ['f', 470, 0.6], ['m', 504, 0.6]];
      CO.forEach(([k, x, s]) => {
        const el = k === 'b' ? f.path(`M${x} 0V${-26 * s}M${x} ${-12 * s}L${x - 11 * s} ${-24 * s}M${x} ${-16 * s}L${x + 10 * s} ${-30 * s}M${x - 11 * s} ${-24 * s}L${x - 14 * s} ${-32 * s}`, { 'stroke-width': 4.5 }, reef)
          : k === 'm' ? f.path(`M${x - 16 * s} 0Q${x - 16 * s} ${-20 * s} ${x} ${-20 * s}Q${x + 16 * s} ${-20 * s} ${x + 16 * s} 0Z`, { 'stroke-width': 1.2 }, reef)
            : f.path(`M${x} 0L${x - 14 * s} ${-30 * s}Q${x} ${-40 * s} ${x + 14 * s} ${-30 * s}Z`, { 'stroke-width': 1.2 }, reef);
        corals.push({ k, el });
      });
      const fishG = f.g(), fish = [];
      for (let i = 0; i < 6; i++) { const e = f.g({}, fishG); f.path('M0 0Q8 -5 14 0Q8 5 0 0ZM0 0L-6 -4L-6 4Z', { fill: [C.sun, C.cool, C.hot][i % 3], stroke: C.ink2, 'stroke-width': 0.7 }, e); fish.push({ e, x: 220 + i * 60, y: 0, ph: i * 1.3, v: 14 + i * 3 }); }
      f.line(58, top, 58, top + 60 * PX, { stroke: C.ink2, 'stroke-width': 1 });
      [0, 20, 40, 60].forEach(d => { f.line(52, top + d * PX, 58, top + d * PX, { stroke: C.ink2, 'stroke-width': 1 }); f.text(48, top + d * PX + 4, d + ' m', { cls: 'sm halo', al: 'end' }); });
      f.text(110, 74, 'Sunlight', { cls: 'sm b halo', fill: C.clay });
      const stT = f.text(624, 64, '', { cls: 'b halo', al: 'end' });
      let T = 26, D = 10, muddy = 0, y = top + D * PX, nFish = 6;
      f.slider({ l: 'Water temperature', min: 14, max: 34, step: 1, v: T, u: '°C', on: v => { T = v; upd(); } });
      f.slider({ l: 'Depth of the reef', min: 6, max: 60, step: 1, v: D, u: 'm', on: v => { D = v; upd(); } });
      f.choice({ l: 'Water', o: ['Clear open sea', 'Near a river mouth'], v: 0, on: i => { muddy = i; upd(); } });
      function upd() {
        const k = muddy ? 7 : 25, Lt = Math.exp(-D / k);
        f.set(water, { fill: muddy ? '#b9b48f' : C.sea });
        shade.forEach((s, i) => s.setAttribute('opacity', (0.72 * (1 - Math.exp(-(i * 37 + 18) / PX / k))).toFixed(2)));
        rays.forEach(r => f.set(r, { y2: top + Math.min(280, k * 1.6 * PX), opacity: muddy ? 0.25 : 0.5 }));
        f.set(silt, { opacity: muddy ? 1 : 0 });
        y = top + D * PX; ledge.setAttribute('d', `M170 330L236 ${y + 6}Q330 ${y - 3} 450 ${y + 2}L548 ${y + 8}L620 330Z`);
        reef.setAttribute('transform', `translate(0 ${(y + 2).toFixed(1)})`);
        const tSt = T < 18 ? 3 : T < 23 ? 1 : T <= 29 ? 0 : T <= 31 ? 1.5 : 2, lSt = Lt >= 0.35 ? 0 : Lt >= 0.18 ? 1 : 3, mSt = muddy ? 3 : 0, st = Math.max(tSt, lSt, mSt);
        const HEALTHY = [C.hot, '#d0648a', C.sun, '#b65a9a', C.warm, C.sun, '#d0648a', C.hot];
        corals.forEach((c, i) => {
          let col = HEALTHY[i];
          if (st === 1) col = '#c9a184'; if (st === 1.5) col = i % 2 ? '#f6f3ea' : '#d9a088'; if (st === 2) col = '#f6f3ea'; if (st === 3) col = C.grey;
          const vis = st === 3 && i % 2 ? 0 : 1;
          if (c.k === 'b') f.set(c.el, { stroke: col, opacity: vis }); else f.set(c.el, { fill: col, stroke: st >= 2 ? '#bdb8a8' : C.ink2, opacity: vis });
        });
        nFish = st === 0 ? 6 : st === 1 ? 3 : st === 1.5 ? 2 : st === 2 ? 1 : 0;
        f.say(stT, st === 0 ? 'Healthy reef' : st === 1 ? 'Struggling' : st === 1.5 ? 'Some bleaching' : st === 2 ? 'Bleached' : 'Dying or absent');
        stT.setAttribute('fill', st === 0 ? C.good : st === 3 ? C.bad : st >= 1.5 ? C.clay : C.ink2);
        const why = [];
        if (T < 18) why.push('Below about 18 °C coral rarely grows.');
        else if (T < 23) why.push('The water is cooler than ideal, so the coral grows slowly.');
        else if (T <= 29) why.push(`The water is warm (${T} °C).`);
        else if (T <= 31) why.push('The water is warmer than usual. Some coral is stressed and starts to <b>bleach</b>.');
        else why.push('Water this warm causes <b>coral bleaching</b>: the coral expels its algae and turns white, and may die.');
        if (muddy) why.push('Near a large river mouth the water is <b>muddy and less salty</b>. Mud blocks the sunlight and settles on the coral.');
        else if (lSt === 3) why.push('This deep, too little <b>sunlight</b> reaches the algae living in the coral.');
        else if (lSt === 1) why.push('Less <b>sunlight</b> reaches the algae at this depth.');
        else why.push('The water is clear, salty and shallow, so <b>sunlight</b> reaches the algae living in the coral polyps.');
        f.out(why.join(' '));
        if (!L.on) frame(0, 0);
      }
      function frame(t, dt) {
        fish.forEach((p, i) => {
          p.x += p.v * dt; if (p.x > 600) p.x = 200;
          f.set(p.e, { transform: `translate(${p.x.toFixed(1)} ${Math.max(top + 12, y - 44 - (i % 3) * 14 + Math.sin(t + p.ph) * 4).toFixed(1)})`, opacity: i < nFish ? 1 : 0 });
        });
        if (muddy) mud.forEach(m => { m.x = (m.x + 8 * dt) % 640; f.set(m.el, { cx: m.x.toFixed(1), cy: m.y }); });
      }
      const L = f.loop(frame);
      upd();
    }
  });

  G.def('t2-mangroves', {
    t: 'How mangroves protect a coast', k: 'dia', h: 330,
    c: 'A mangrove coast at high tide, seen from the side. Tap a label, or press Hide labels and name each part.',
    draw(f) {
      const C = f.C, HT = 160, LT = 214, GR = [[0, 296], [200, 262], [420, 212], [560, 168], [640, 158]];
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.rect(0, HT, f.W, f.H - HT, { fill: C.sea, stroke: 'none' });
      let wv = `M0 ${HT}`; for (let x = 0; x <= 540; x += 4) { const A = x < 240 ? 9 : 9 * Math.max(0.08, 1 - (x - 240) / 260); wv += `L${x} ${(HT - A * Math.sin(x / 14)).toFixed(1)}`; }
      f.path(wv, { stroke: C.water2, 'stroke-width': 1.6 });
      f.arrow(30, 128, 100, 128, { stroke: C.water2, 'stroke-width': 2 }); f.text(24, 116, 'Waves', { cls: 'sm b halo', fill: C.water2 });
      let gp = 'M0 330'; for (let x = 0; x <= 640; x += 10) gp += `L${x} ${along(GR, x).toFixed(1)}`; f.path(gp + 'L640 330Z', { fill: C.mud, stroke: C.soil2, 'stroke-width': 1.2 });
      let ml = 'M250 ' + along(GR, 250).toFixed(1); for (let x = 250; x <= 540; x += 10) ml += `L${x} ${(along(GR, x) - 6).toFixed(1)}`; f.path(ml + `L540 ${along(GR, 540).toFixed(1)}Z`, { fill: C.soil, stroke: 'none' });
      f.line(0, LT, 640, LT, { stroke: C.water2, 'stroke-width': 1, 'stroke-dasharray': '6 4' });
      f.text(8, HT - 6, 'High tide', { cls: 'sm halo' }); f.text(8, LT - 6, 'Low tide', { cls: 'sm halo' });
      [[300, 1], [372, 1.1], [446, 1], [512, 0.9]].forEach(([x, s]) => {
        const gy = along(GR, x), ry = gy - 50 * s;
        f.line(x, ry, x, 110 + (1 - s) * 30, { stroke: C.soil2, 'stroke-width': 4 });
        [-30, -18, -6, 8, 20, 32].forEach(o => f.path(`M${x} ${ry}Q${x + o * 0.4} ${ry + 4} ${x + o} ${along(GR, x + o)}`, { stroke: C.soil2, 'stroke-width': 1.8 }));
        const o = 28 + (1 - s) * 30; f.path(`M${x - 40 * s} ${84 + o}Q${x - 44 * s} ${50 + o} ${x - 10} ${54 + o}Q${x} ${34 + o} ${x + 16} ${52 + o}Q${x + 46 * s} ${50 + o} ${x + 40 * s} ${84 + o}Z`, { fill: C.leaf, stroke: C.veg2, 'stroke-width': 1.2 });
      });
      [[336, 214], [414, 196]].forEach(([x, y]) => f.path(`M${x} ${y}Q${x + 6} ${y - 4} ${x + 11} ${y}Q${x + 6} ${y + 4} ${x} ${y}ZM${x} ${y}L${x - 5} ${y - 3}L${x - 5} ${y + 3}Z`, { fill: C.sun, stroke: C.ink2, 'stroke-width': 0.7 }));
      [600, 622].forEach(x => house(f, x, along(GR, x), 1));
      f.label(330, 226, 'Prop roots', { at: [214, 300], al: 'end', d: 'tangled roots slow waves and storm surges, protecting the coast from erosion and flooding.' });
      f.label(470, 199, 'Trapped mud', { at: [470, 300], al: 'middle', d: 'the roots trap sediment, building up the land and reducing erosion.' });
      f.label(420, 196, 'Fish nursery', { at: [600, 262], al: 'end', d: 'young fish and shellfish shelter among the roots, supporting local fishing.' });
      f.label(372, 92, 'Carbon store', { at: [250, 40], al: 'end', d: 'mangroves store large amounts of carbon in their wood and the mud.' });
      f.label(512, 132, 'Wood and food', { at: [630, 40], al: 'end', d: 'they provide timber, fuelwood and food for local people.' });
      f.label(610, 150, 'Coast protected', { at: [632, 210], al: 'end', d: 'smaller waves reach the land behind, so homes are safer from waves and storm surges.' });
    }
  });
})(window.GeoFig);
