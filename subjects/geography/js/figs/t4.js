/* Fresh Geography figures, topic 4: Tectonic hazards. Format: js/fig.js. */
(function (G) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const MANTLE = '#ebc08f', ASTH = '#e6ad7c', LITHM = '#d9b98f', ASH = '#b9b3a8', GRANITE = '#dccaa6', BASALT = '#7d6f60';
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  /* a five-pointed star, used for earthquakes */
  const star = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return d + 'Z'; };
  /* height of a profile (list of [x, y], x increasing) at x */
  const at = (P, x) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const a = P[i - 1], b = P[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return P[P.length - 1][1]; };
  const line = P => 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  /* a clip path in the figure's defs */
  function clip(f, x, y, w, h) {
    const id = 't4c' + Math.floor(Math.random() * 1e9), cp = document.createElementNS(NS, 'clipPath');
    cp.setAttribute('id', id); f.defs.appendChild(cp); f.rect(x, y, w, h, { stroke: 'none' }, cp); return `url(#${id})`;
  }
  const flash = (t, ph, every) => Math.max(0, 1 - (((t + ph) % every) + every) % every / 0.6);

  /* ===================== 4.1 ===================== */

  G.def('t4-earth-layers', {
    t: 'Inside the Earth', k: 'dia', h: 380,
    c: 'Left: the Earth cut in half (the crust is drawn far thicker than it really is). Right: a close-up of the top, where the plates are. Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C, cx = 175, cy = 360, R = 160, rc = 87, ri = 31;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const half = r => `M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z`;
      f.path(half(R), { fill: C.rock2, stroke: 'none' });
      f.path(half(R - 5), { fill: MANTLE, stroke: 'none' });
      f.path(half(rc), { fill: C.hot, stroke: 'none' });
      f.path(half(ri), { fill: C.sun, stroke: 'none' });
      f.line(cx - R - 8, cy, cx + R + 8, cy, { stroke: C.ink2, 'stroke-width': 1.2 });
      /* close-up box */
      const x0 = 385, y0 = 30, x1 = 630, y1 = 350;
      f.rect(306, 274, 14, 14, { stroke: C.ink, 'stroke-width': 1.2 });
      f.line(320, 274, x0, y0, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '4 4' });
      f.line(320, 288, x0, y1, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '4 4' });
      f.rect(x0, y0, x1 - x0, y1 - y0, { fill: C.sky, stroke: 'none' });
      f.rect(x0, 106, x1 - x0, 124, { fill: LITHM, stroke: 'none' });
      f.rect(x0, 230, x1 - x0, y1 - 230, { fill: ASTH, stroke: 'none' });
      const R2 = f.rand(3);
      for (let i = 0; i < 14; i++) f.circle(x0 + 12 + R2() * 220, 250 + R2() * 90, 2 + R2() * 3, { fill: C.lava, stroke: 'none', opacity: 0.35 });
      f.rect(x0, 60, 115, 34, { fill: C.sea, stroke: 'none' });
      f.rect(x0, 92, 105, 14, { fill: BASALT, stroke: 'none' });
      f.poly([[470, 106], [482, 92], [497, 64], [520, 56], [545, 50], [560, 44], [575, 52], [600, 48], [630, 54], [630, 170], [600, 175], [570, 178], [540, 170], [510, 150], [482, 122]], { fill: GRANITE, stroke: C.rock2, 'stroke-width': 1 });
      f.line(x0, 230, x1, 230, { stroke: C.ink2, 'stroke-width': 1.2, 'stroke-dasharray': '6 5' });
      f.rect(x0, y0, x1 - x0, y1 - y0, { stroke: C.ink2, 'stroke-width': 1.2 });
      f.text(393, 50, 'Close-up', { cls: 'sm mute' });
      f.line(620, 56, 620, 230, { stroke: C.ink, 'stroke-width': 1.2 });
      f.line(614, 56, 620, 56, { stroke: C.ink, 'stroke-width': 1.2 }); f.line(614, 230, 620, 230, { stroke: C.ink, 'stroke-width': 1.2 });
      /* labels */
      f.label(63, 248, 'Crust', { at: [50, 192], d: 'the thin, rocky outer layer: oceanic crust under the oceans, continental crust under the land.' });
      f.label(128, 244, 'Mantle', { at: [128, 150], d: 'the thickest layer, about 2,900 km thick: hot, dense rock that is mostly solid but flows very slowly in convection currents.' });
      f.label(185, 301, 'Outer core', { at: [222, 106], d: 'liquid (molten) iron and nickel, about 2,200 km thick. Its movement creates the Earth’s magnetic field.' });
      f.label(187, 350, 'Inner core', { at: [292, 150], d: 'a solid ball of iron and nickel at the centre. It is about 5,000 to 6,000 °C but stays solid because of the enormous pressure.' });
      f.label(430, 99, 'Oceanic\ncrust', { at: [440, 156], al: 'middle', d: 'thin (about 5 to 10 km), dense basalt, and young: less than about 200 million years old.' });
      f.label(560, 104, 'Continental\ncrust', { dot: false, d: 'thicker (about 25 to 70 km), less dense, mostly granite, and can be billions of years old.' });
      f.label(620, 143, 'Lithosphere', { at: [604, 208], al: 'end', d: 'the crust and the rigid top of the mantle together, about 100 km thick. It is broken into the tectonic plates.' });
      f.label(507, 292, 'Asthenosphere', { dot: false, d: 'the weak, partly molten upper part of the mantle, on which the plates slowly move.' });
    }
  });

  G.def('t4-plate-movement', {
    t: 'What moves the plates', k: 'sim', h: 370,
    c: 'Choose a force to see how it moves the plates. The movement is sped up enormously: real plates move only a few centimetres a year.',
    draw(f) {
      const C = f.C, SEA = 60;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.rect(0, 100, f.W, 250, { fill: MANTLE, stroke: 'none' });
      f.rect(0, SEA, 520, 72, { fill: C.sea, stroke: 'none' });
      f.line(0, SEA, 520, SEA, { stroke: C.water2, 'stroke-width': 1.2 });
      const top = x => 118 - 18 * Math.exp(-Math.pow((x - 230) / 60, 2));
      /* magma under the ridge */
      f.poly([[230, 104], [214, 200], [246, 200]], { fill: C.lava, stroke: 'none', opacity: 0.8 });
      const ptsA = [], ptsB = [];
      for (let x = 226; x >= -10; x -= 12) ptsA.push([x, top(x) + 11]);
      for (let x = 234; x <= 480; x += 12) ptsB.push([x, top(x) + 11]);
      ptsB.push([505, 133], [530, 150], [555, 185], [578, 235], [595, 290], [606, 350]);
      const dA = f.smooth(ptsA), dB = f.smooth(ptsB), plate = { stroke: C.rock2, 'stroke-width': 22, 'stroke-linecap': 'butt' };
      f.path(dA, plate); f.path(dB, plate);
      const tick = { stroke: '#fff', 'stroke-width': 14, 'stroke-dasharray': '2 22', 'stroke-linecap': 'butt', opacity: 0.6 };
      const tA = f.path(dA, tick), tB = f.path(dB, tick);
      f.poly([[500, 124], [520, 90], [540, 62], [560, 52], [574, 50], [584, 26], [594, 26], [604, 50], [640, 52], [640, 150], [560, 152], [530, 146]], { fill: GRANITE, stroke: C.rock2, 'stroke-width': 1.2 });
      f.rect(0, 342, f.W, 28, { fill: C.hot, stroke: 'none' });
      f.text(320, 360, 'Heat from the core', { cls: 'sm b w', al: 'middle' });
      /* convection cells */
      const cells = [{ cx: 120, cy: 248, rx: 95, ry: 66, dir: -1 }, { cx: 365, cy: 248, rx: 125, ry: 66, dir: 1 }];
      const conv = f.g(), push = f.g(), pull = f.g(), dots = [];
      const arc = (c, a0, a1) => { const P = []; for (let i = 0; i <= 20; i++) { const a = a0 + (a1 - a0) * i / 20; P.push([c.cx + c.rx * Math.cos(a), c.cy + c.ry * Math.sin(a)]); } return line(P); };
      cells.forEach(c => {
        const A = { stroke: C.warm, 'stroke-width': 1.8 }, s = 0.3;
        if (c.dir < 0) { f.arrowPath(arc(c, -s, -Math.PI + s), A, conv); f.arrowPath(arc(c, Math.PI - s, s), A, conv); }
        else { f.arrowPath(arc(c, Math.PI + s, 2 * Math.PI - s), A, conv); f.arrowPath(arc(c, s, Math.PI - s), A, conv); }
        for (let i = 0; i < 16; i++) dots.push({ c, a: i / 16 * Math.PI * 2, el: f.circle(0, 0, 2.4, { fill: C.magma, stroke: 'none', opacity: 0.55 }, conv) });
      });
      f.arrow(212, 92, 160, 104, { stroke: C.cool, 'stroke-width': 3.2 }, push);
      f.arrow(248, 92, 300, 104, { stroke: C.cool, 'stroke-width': 3.2 }, push);
      f.arrow(533, 190, 568, 268, { stroke: C.slate, 'stroke-width': 3.2 }, pull);
      const rise = []; for (let i = 0; i < 5; i++) rise.push(f.circle(230, 200, 2.4, { fill: C.magma, stroke: 'none' }));
      f.arrow(190, 80, 100, 80, { stroke: C.ink2, 'stroke-width': 1.6 }); f.arrow(270, 80, 380, 80, { stroke: C.ink2, 'stroke-width': 1.6 });
      f.label(230, 101, 'Mid-ocean ridge', { at: [230, 34], d: 'where plates move apart and new, hot crust forms. It stands high because the new crust is hot.' });
      f.label(501, 124, 'Ocean trench', { at: [470, 34], d: 'the deep trench where the oceanic plate bends down into the mantle (a subduction zone).' });
      f.label(587, 300, 'Sinking plate', { at: [574, 334], al: 'end', d: 'the cold, dense edge of the oceanic plate sinking into the mantle.' });
      f.label(365, 248, 'Convection\ncurrent', { dot: false, d: 'hot mantle rock rises, spreads out beneath the plates, cools and sinks again.' });
      f.text(120, 252, 'Mantle', { cls: 'sm mute', al: 'middle' });
      const MODES = [
        ['All three', 'Three things move the plates. <b>Convection currents</b> in the mantle drag them, <b>ridge push</b> slides them away from the ridge and <b>slab pull</b> drags the sinking edge down.'],
        ['Convection', 'Heat from the core, mostly from <b>radioactive decay</b>, warms the mantle. Hot rock rises, spreads out under the plates, cools and sinks: a <b>convection current</b> that helps drag the plates along.'],
        ['Ridge push', 'New crust at the <b>mid-ocean ridge</b> is high and hot. As it cools it becomes denser and slides away from the ridge under gravity: <b>ridge push</b>.'],
        ['Slab pull', 'At the trench the cold, dense edge of the oceanic plate sinks into the mantle and pulls the rest of the plate after it: <b>slab pull</b>. Scientists now think slab pull and ridge push matter even more than convection.']
      ];
      let mode = 0;
      const show = () => { f.set(conv, { opacity: mode === 0 || mode === 1 ? 1 : 0.18 }); f.set(push, { opacity: mode === 0 || mode === 2 ? 1 : 0.15 }); f.set(pull, { opacity: mode === 0 || mode === 3 ? 1 : 0.15 }); f.out(MODES[mode][1]); };
      f.choice({ l: 'Show', o: MODES.map(m => m[0]), v: 0, on: i => { mode = i; show(); } });
      show();
      f.loop((t) => {
        const off = (-14 * t).toFixed(1); tA.setAttribute('stroke-dashoffset', off); tB.setAttribute('stroke-dashoffset', off);
        dots.forEach(p => { const a = p.a + p.c.dir * 0.35 * t; f.set(p.el, { cx: (p.c.cx + p.c.rx * Math.cos(a)).toFixed(1), cy: (p.c.cy + p.c.ry * Math.sin(a)).toFixed(1) }); });
        rise.forEach((el, i) => { const k = ((t * 0.4 + i / 5) % 1); f.set(el, { cy: (200 - k * 90).toFixed(1), cx: 230 + 4 * Math.sin(i * 2 + t), opacity: (1 - k).toFixed(2) }); });
      });
    }
  });

  G.def('t4-plate-boundaries', {
    t: 'The four types of plate boundary', k: 'sim', h: 330,
    c: 'Choose a boundary and watch the plates move. The white marks ride on the plates; stars are earthquakes. Not to scale, and the movement is sped up.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const groups = [0, 1, 2, 3].map(() => f.g({ display: 'none' }));
      const movers = [[], [], [], []], stars = [[], [], [], []], extra = [[], [], [], []];
      const plate = { stroke: C.rock2, 'stroke-width': 22, 'stroke-linecap': 'butt' };
      const tick = (d, g, w) => f.path(d, { stroke: '#fff', 'stroke-width': w || 14, 'stroke-dasharray': '2 22', 'stroke-linecap': 'butt', opacity: 0.6 }, g);
      const quake = (g, i, x, y, ph) => stars[i].push({ el: f.path(star(x, y, 9), { fill: C.sun, stroke: C.warm, 'stroke-width': 1.2, opacity: 0 }, g), ph });
      const lab = (g, x, y, s, o) => g.appendChild(f.label(x, y, s, o));
      /* 0 divergent */
      let g = groups[0];
      f.rect(0, 100, f.W, 230, { fill: MANTLE, stroke: 'none' }, g);
      f.rect(0, 70, f.W, 56, { fill: C.sea, stroke: 'none' }, g);
      f.line(0, 70, f.W, 70, { stroke: C.water2, 'stroke-width': 1.2 }, g);
      const top0 = x => 125 - 22 * Math.exp(-Math.pow((x - 320) / 75, 2));
      f.poly([[320, 106], [296, 330], [344, 330]], { fill: C.lava, stroke: 'none', opacity: 0.85 }, g);
      const pa = [], pb = []; for (let x = 313; x >= -10; x -= 12) pa.push([x, top0(x) + 11]); for (let x = 327; x <= 650; x += 12) pb.push([x, top0(x) + 11]);
      f.path(f.smooth(pa), plate, g); f.path(f.smooth(pb), plate, g);
      movers[0].push({ el: tick(f.smooth(pa), g), v: 14 }, { el: tick(f.smooth(pb), g), v: 14 });
      for (let i = 0; i < 5; i++) extra[0].push(f.circle(320, 300, 2.6, { fill: C.magma, stroke: 'none' }, g));
      f.text(120, 172, 'Oceanic plate', { cls: 'sm', al: 'middle' }, g); f.text(520, 172, 'Oceanic plate', { cls: 'sm', al: 'middle' }, g);
      f.arrow(292, 88, 212, 88, { stroke: C.ink2, 'stroke-width': 1.8 }, g); f.arrow(348, 88, 428, 88, { stroke: C.ink2, 'stroke-width': 1.8 }, g);
      quake(g, 0, 298, 118, 0); quake(g, 0, 344, 122, 1.1); quake(g, 0, 322, 132, 1.9);
      lab(g, 320, 104, 'Mid-ocean ridge', { at: [320, 36], d: 'a ridge of new crust on the ocean floor where plates move apart. On land the same process makes a rift valley.' });
      lab(g, 320, 230, 'Magma rises', { at: [410, 236], al: 'start', d: 'pressure falls as the plates part, so the mantle partly melts. Runny magma rises to fill the gap and cools to form new crust.' });
      /* 1 destructive */
      g = groups[1];
      f.rect(0, 100, f.W, 230, { fill: MANTLE, stroke: 'none' }, g);
      f.rect(0, 70, 380, 70, { fill: C.sea, stroke: 'none' }, g);
      f.line(0, 70, 380, 70, { stroke: C.water2, 'stroke-width': 1.2 }, g);
      const slab = f.smooth([[-10, 136], [250, 136], [320, 138], [355, 150], [385, 172], [415, 212], [445, 266], [465, 340]]);
      f.path(slab, plate, g); movers[1].push({ el: tick(slab, g), v: 14 });
      f.path('M440 232 C455 200 470 150 480 32', { stroke: C.lava, 'stroke-width': 4 }, g);
      f.circle(442, 222, 10, { fill: C.lava, stroke: 'none' }, g);
      f.poly([[336, 128], [352, 104], [372, 80], [395, 64], [430, 60], [462, 54], [474, 28], [486, 28], [498, 54], [530, 60], [640, 62], [640, 168], [560, 170], [470, 168], [420, 160], [380, 150], [356, 140]], { fill: GRANITE, stroke: C.rock2, 'stroke-width': 1.2 }, g);
      f.path('M480 168 L480 32', { stroke: C.lava, 'stroke-width': 4 }, g);
      const contTick = f.path('M650 115 L400 115', { stroke: C.rock2, 'stroke-width': 10, 'stroke-dasharray': '2 22', 'stroke-linecap': 'butt', opacity: 0.45 }, g);
      movers[1].push({ el: contTick, v: 5 });
      for (let i = 0; i < 6; i++) extra[1].push(f.circle(480, 26, 6, { fill: ASH, stroke: 'none' }, g));
      f.text(150, 176, 'Oceanic plate', { cls: 'sm', al: 'middle' }, g); f.text(632, 196, 'Continental plate', { cls: 'sm', al: 'end' }, g);
      f.arrow(150, 100, 250, 100, { stroke: C.ink2, 'stroke-width': 1.8 }, g); f.arrow(610, 44, 550, 44, { stroke: C.ink2, 'stroke-width': 1.8 }, g);
      quake(g, 1, 346, 140, 0); quake(g, 1, 382, 168, 0.8); quake(g, 1, 418, 222, 1.5); quake(g, 1, 446, 276, 2.1);
      lab(g, 337, 132, 'Ocean trench', { at: [300, 36], d: 'a deep trench in the ocean floor where the oceanic plate bends down into the mantle.' });
      lab(g, 485, 30, 'Volcano', { at: [552, 22], al: 'start', d: 'the sinking plate releases water that helps the mantle above melt. Thick, gas-rich magma rises and erupts explosively.' });
      lab(g, 400, 190, 'Subduction', { at: [330, 250], al: 'end', d: 'the denser oceanic plate is forced down into the mantle. Friction makes powerful earthquakes, shallow and deep.' });
      /* 2 collision */
      g = groups[2];
      f.rect(0, 100, f.W, 230, { fill: MANTLE, stroke: 'none' }, g);
      const crust = [[0, 92], [200, 90], [240, 80], [265, 52], [285, 62], [305, 30], [325, 44], [345, 26], [368, 58], [392, 76], [420, 88], [640, 92], [640, 170], [400, 176], [320, 218], [240, 176], [0, 170]];
      f.poly(crust, { fill: GRANITE, stroke: C.rock2, 'stroke-width': 1.2 }, g);
      for (let k = 0; k < 3; k++) {
        const P = []; for (let x = 0; x <= 640; x += 8) { const e = Math.exp(-Math.pow((x - 320) / 85, 2)); P.push([x, 112 + 20 * k - 40 * e + 9 * e * Math.sin((x - 320) / 14)]); }
        f.path(f.smooth(P), { stroke: C.rock2, 'stroke-width': 1.1, opacity: 0.7 }, g);
      }
      movers[2].push({ el: tick('M-10 150 L296 150', g, 10), v: 10 }, { el: tick('M650 150 L344 150', g, 10), v: 10 });
      f.text(120, 194, 'Continental plate', { cls: 'sm', al: 'middle' }, g); f.text(520, 194, 'Continental plate', { cls: 'sm', al: 'middle' }, g);
      f.arrow(90, 70, 190, 70, { stroke: C.ink2, 'stroke-width': 1.8 }, g); f.arrow(550, 70, 450, 70, { stroke: C.ink2, 'stroke-width': 1.8 }, g);
      quake(g, 2, 296, 118, 0); quake(g, 2, 342, 138, 0.9); quake(g, 2, 322, 100, 1.7);
      lab(g, 345, 28, 'Fold mountains', { at: [420, 30], al: 'start', d: 'neither plate is dense enough to sink, so the crust crumples and is pushed up into fold mountains such as the Himalayas.' });
      lab(g, 320, 200, 'No magma', { at: [400, 250], al: 'start', d: 'there is no subduction, so no crust melts into magma and there are no volcanoes.' });
      /* 3 conservative, seen from above */
      g = groups[3];
      f.rect(0, 50, f.W, 125, { fill: C.land, stroke: 'none' }, g);
      f.rect(0, 175, f.W, 125, { fill: C.land2, stroke: 'none' }, g);
      f.rect(0, 300, f.W, 30, { fill: C.sky, stroke: 'none' }, g);
      const sA = f.path('M650 112 L-10 112', { stroke: C.ink, 'stroke-width': 124, 'stroke-dasharray': '2.5 37.5', 'stroke-linecap': 'butt', opacity: 0.16 }, g);
      const sB = f.path('M-10 238 L650 238', { stroke: C.ink, 'stroke-width': 124, 'stroke-dasharray': '2.5 37.5', 'stroke-linecap': 'butt', opacity: 0.16 }, g);
      f.line(0, 175, f.W, 175, { stroke: C.bad, 'stroke-width': 2.2, 'stroke-dasharray': '9 5' }, g);
      f.arrow(390, 112, 250, 112, { stroke: C.ink, 'stroke-width': 3 }, g); f.arrow(250, 238, 390, 238, { stroke: C.ink, 'stroke-width': 3 }, g);
      f.text(16, 34, 'Seen from above', { cls: 'sm b mute' }, g);
      const slipStar = f.path(star(0, 0, 13), { fill: C.sun, stroke: C.warm, 'stroke-width': 1.4, opacity: 0 }, g);
      lab(g, 520, 175, 'Fault', { at: [560, 145], al: 'start', d: 'the crack between the plates. Friction locks them, pressure builds, then they slip suddenly.' });
      let lastSlip = -1;
      /* text for each */
      const MODES = [
        ['Constructive', '<b>Divergent (constructive)</b>: the plates move apart and magma rises to fill the gap, making new crust: a <b>mid-ocean ridge</b>, or a rift valley on land. Gentle (<b>effusive</b>) eruptions and frequent small, shallow earthquakes. Example: the Mid-Atlantic Ridge through Iceland.'],
        ['Destructive', '<b>Convergent (destructive)</b>: the denser oceanic plate is <b>subducted</b> under the other plate, making a deep <b>ocean trench</b>. Magma rises to <b>explosive</b> volcanoes, and there are powerful earthquakes, shallow and deep. Example: the Nazca plate sinking under South America (the Andes).'],
        ['Collision', '<b>Collision</b>: two continental plates push together. Neither is dense enough to sink, so the crust crumples into <b>fold mountains</b>. Strong earthquakes but <b>no volcanoes</b>. Example: India and Eurasia (the Himalayas).'],
        ['Conservative', '<b>Conservative (transform)</b>: the plates slide past each other. They lock, pressure builds, then they slip suddenly: an <b>earthquake</b>. Crust is neither made nor destroyed, so there are <b>no volcanoes</b>. Example: the San Andreas Fault, California.']
      ];
      let mode = 0;
      const show = () => { groups.forEach((x, i) => f.set(x, { display: i === mode ? null : 'none' })); f.out(MODES[mode][1]); };
      f.choice({ l: 'Boundary', o: MODES.map(m => m[0]), v: 0, on: i => { mode = i; show(); } });
      show();
      f.loop((t) => {
        movers[mode].forEach(m => m.el.setAttribute('stroke-dashoffset', (-m.v * t).toFixed(1)));
        stars[mode].forEach(s => f.set(s.el, { opacity: flash(t, s.ph, 2.6).toFixed(2) }));
        if (mode === 0) extra[0].forEach((el, i) => { const k = (t * 0.35 + i / 5) % 1; f.set(el, { cy: (320 - k * 190).toFixed(1), cx: (320 + 5 * Math.sin(i * 3 + t)).toFixed(1), opacity: (1 - k * 0.8).toFixed(2) }); });
        if (mode === 1) extra[1].forEach((el, i) => { const k = (t * 0.3 + i / 6) % 1; f.set(el, { cy: (26 - k * 30).toFixed(1), cx: (480 + k * 18 * Math.sin(i * 2)).toFixed(1), r: (5 + k * 12).toFixed(1), opacity: (0.9 - k * 0.8).toFixed(2) }); });
        if (mode === 3) {
          const P = 3, n = Math.floor(t / P), ph = t - n * P, e = ph < 2.5 ? 0 : (1 - Math.cos(Math.PI * (ph - 2.5) / 0.5)) / 2, D = 24 * (n + e);
          sA.setAttribute('stroke-dashoffset', (-D).toFixed(1)); sB.setAttribute('stroke-dashoffset', (-D).toFixed(1));
          if (n !== lastSlip && ph >= 2.5) { lastSlip = n; slipStar.setAttribute('transform', `translate(${80 + (n * 197) % 480} 175)`); }
          f.set(slipStar, { opacity: ph >= 2.5 ? 1 : Math.max(0, 1 - ph / 0.6) * (n > 0 ? 1 : 0) });
        }
      });
    }
  });

  /* ===================== 4.2 ===================== */

  G.def('t4-quake-waves', {
    t: 'Focus, epicentre and seismic waves', k: 'sim', h: 330,
    c: 'Change the depth of the focus and watch the waves reach the surface. Depths are not to scale.',
    draw(f) {
      const C = f.C, S = 80, EX = 320, FY = [130, 210, 300], DF = [1, 0.55, 0.3], vP = 110, vS = 65, vR = 55, PER = 6;
      f.rect(0, 0, f.W, S, { fill: C.sky, stroke: 'none' });
      f.rect(0, S, f.W, f.H - S, { fill: C.land, stroke: 'none' });
      f.line(0, S, f.W, S, { stroke: C.ink2, 'stroke-width': 1.4 });
      const legend = [['P waves', C.cool, 16], ['S waves', C.warm, 150], ['Surface waves', C.clay, 430]];
      legend.forEach(([s, col, x]) => { f.line(x, 18, x + 22, 18, { stroke: col, 'stroke-width': 3 }); f.text(x + 30, 23, s, { cls: 'sm' }); });
      const cl = clip(f, 0, S, f.W, f.H - S), wg = f.g({ 'clip-path': cl });
      const pR = f.circle(EX, 0, 0, { stroke: C.cool, 'stroke-width': 2.2 }, wg), sR = f.circle(EX, 0, 0, { stroke: C.warm, 'stroke-width': 2.2 }, wg);
      const surf = [f.path('', { stroke: C.clay, 'stroke-width': 2.6 }), f.path('', { stroke: C.clay, 'stroke-width': 2.6 })];
      const drop = f.line(EX, S, EX, 0, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 4' });
      const foc = f.path('', { fill: C.sun, stroke: C.warm, 'stroke-width': 1.2 });
      const houses = [110, 520, 600].map(x => { const h = f.g(); f.rect(-11, -16, 22, 16, { fill: C.built, stroke: C.ink2, 'stroke-width': 1 }, h); f.path('M-14 -16 L0 -27 L14 -16Z', { fill: C.clay, stroke: C.ink2, 'stroke-width': 1 }, h); return { x, h }; });
      const flab = FY.map(y => { const L = f.label(EX, y, 'Focus', { at: [EX + 64, y + 10], al: 'start', d: 'the point underground where the rocks break and the earthquake starts (the hypocentre).' }); f.set(L, { display: 'none' }); return L; });
      f.label(EX, S, 'Epicentre', { at: [EX, 64], d: 'the point on the surface directly above the focus. Shaking is usually strongest here and weakens with distance.' });
      const TXT = [
        'A <b>shallow</b> focus (0 to 70 km deep): the waves lose little energy before they reach the surface, so shaking at the <b>epicentre</b> is strongest and does the most damage.',
        'An <b>intermediate</b> focus (70 to 300 km deep): the waves lose more energy on the way up, so the shaking at the surface is weaker.',
        'A <b>deep</b> focus (300 to 700 km): the waves travel a long way and lose much of their energy, so the shaking at the surface is weakest.'
      ];
      let d = 0;
      const show = () => { flab.forEach((L, i) => f.set(L, { display: i === d ? null : 'none' })); f.set(drop, { y2: FY[d] }); foc.setAttribute('d', star(EX, FY[d], 9)); f.out(TXT[d] + ' <b>P waves</b> arrive first, then <b>S waves</b>; the slow <b>surface waves</b> do the most damage.'); };
      f.choice({ l: 'Focus', o: ['Shallow', 'Intermediate', 'Deep'], v: 0, on: i => { d = i; show(); } });
      show();
      f.loop((t) => {
        const fy = FY[d], tau = t % PER, depth = fy - S;
        f.set(pR, { cy: fy, r: (vP * tau).toFixed(1), opacity: Math.max(0, 1 - tau / PER).toFixed(2) });
        f.set(sR, { cy: fy, r: (vS * tau).toFixed(1), opacity: Math.max(0, 1 - tau / PER).toFixed(2) });
        const t0 = depth / vS, front = tau > t0 ? vR * (tau - t0) : -1, amp = 7 * DF[d];
        [-1, 1].forEach((sgn, k) => {
          if (front < 0) { surf[k].setAttribute('d', ''); return; }
          const P = []; for (let s = -36; s <= 0; s += 3) { const x = EX + sgn * (front + s); if (x < 0 || x > f.W) continue; P.push([x, S - amp * Math.exp(-front / 260) * Math.sin(s / 4) * (1 + s / 36)]); }
          surf[k].setAttribute('d', P.length > 1 ? line(P) : '');
        });
        houses.forEach(h => { const dist = Math.abs(h.x - EX), near = front >= 0 && Math.abs(front - dist - 18) < 22; const a = near ? 3.5 * DF[d] * Math.exp(-dist / 300) * Math.sin(t * 40) : 0; h.h.setAttribute('transform', `translate(${(h.x + a).toFixed(1)} ${S}) rotate(${(a * 1.2).toFixed(1)})`); });
      });
    }
  });

  G.def('t4-volcano-types', {
    t: 'Shield, strato-volcano and cinder cone', k: 'sim', h: 320,
    c: 'Choose a type of volcano and watch how it erupts. The shapes are not drawn to the same scale.',
    draw(f) {
      const C = f.C, B = 270;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.rect(0, B, f.W, f.H - B, { fill: C.land, stroke: 'none' });
      const shapes = [
        [[30, 270], [140, 246], [230, 212], [290, 192], [312, 188], [328, 188], [350, 192], [410, 212], [500, 246], [610, 270]],
        [[170, 270], [230, 232], [270, 184], [296, 126], [306, 100], [313, 106], [327, 106], [334, 100], [344, 126], [370, 184], [410, 232], [470, 270]],
        [[250, 270], [282, 238], [302, 216], [310, 214], [330, 214], [338, 216], [358, 238], [390, 270]]
      ];
      const vents = [188, 104, 214];
      const groups = shapes.map(() => f.g({ display: 'none' }));
      const scaled = (P, k) => P.map(p => [320 + (p[0] - 320) * k, B - (B - p[1]) * k]);
      f.poly(shapes[0], { fill: BASALT, stroke: C.ink2, 'stroke-width': 1.2 }, groups[0]);
      [0.66, 0.33].forEach(k => f.path(line(scaled(shapes[0], k)), { stroke: '#9a8b7a', 'stroke-width': 1 }, groups[0]));
      [1, 0.8, 0.6, 0.4, 0.2].forEach((k, i) => f.poly(scaled(shapes[1], k), { fill: i % 2 ? ASH : C.rock2, stroke: 'none' }, groups[1]));
      f.path(line(shapes[1]), { stroke: C.ink2, 'stroke-width': 1.2 }, groups[1]);
      f.poly(shapes[2], { fill: '#6e5a4a', stroke: C.ink2, 'stroke-width': 1.2 }, groups[2]);
      const R = f.rand(11); for (let i = 0; i < 30; i++) { const x = 262 + R() * 116, top = at(shapes[2], x); f.circle(x, top + 3 + R() * (B - top - 4), 1.6, { fill: '#a58e78', stroke: 'none' }, groups[2]); }
      f.text(100, 236, 'Gentle slopes', { cls: 'sm mute', al: 'middle' }, groups[0]);
      f.text(150, 200, 'Steep sides', { cls: 'sm mute', al: 'middle' }, groups[1]);
      groups[1].appendChild(f.label(372, 190, 'Ash and lava\nlayers', { at: [470, 170], al: 'start', d: 'each eruption adds a layer of ash and then lava, so the cone is built of alternating layers (a composite cone).' }));
      f.text(200, 250, 'Small, steep', { cls: 'sm mute', al: 'middle' }, groups[2]);
      const flows = [f.path('', { stroke: C.lava, 'stroke-width': 5 }), f.path('', { stroke: C.lava, 'stroke-width': 5 })];
      const bits = []; for (let i = 0; i < 16; i++) bits.push({ el: f.circle(0, 0, 3, { fill: C.lava, stroke: 'none', opacity: 0 }), r: f.rand(i + 5)() });
      const puffs = []; for (let i = 0; i < 9; i++) puffs.push(f.circle(320, 0, 8, { fill: ASH, stroke: 'none', opacity: 0 }));
      const l1 = f.text(16, 26, '', { cls: 'sm b' }), l2 = f.text(16, 52, '', { cls: 'sm' });
      const MODES = [
        ['Shield', 'Lava: runny, little gas', 'Eruption: effusive', '<b>Shield volcano</b>: runny basaltic lava with little gas flows a long way before it cools, so the volcano is very wide with <b>gentle slopes</b>. Eruptions are frequent and <b>effusive</b> (gentle). Found at divergent boundaries and hotspots, such as Mauna Loa, Hawaii.'],
        ['Strato-volcano', 'Magma: thick, gas-rich', 'Eruption: explosive', '<b>Strato-volcano (composite cone)</b>: thick, <b>viscous</b> magma traps gas until it bursts out <b>explosively</b>, with ash, bombs and lava that does not flow far. Layers of ash and lava build a tall, <b>steep-sided</b> cone. Found at destructive boundaries, such as Mount Fuji, Japan.'],
        ['Cinder cone', 'Loose cinders', 'From a single vent', '<b>Cinder cone</b>: loose pieces of cooled lava (<b>cinders</b>) are thrown out of a single vent and fall around it, building a small, steep hill. They often form on the sides of larger volcanoes and may erupt only once, like Parícutin in Mexico.']
      ];
      let mode = 0;
      const show = () => { groups.forEach((x, i) => f.set(x, { display: i === mode ? null : 'none' })); f.say(l1, MODES[mode][1]); f.say(l2, MODES[mode][2]); f.out(MODES[mode][3]); };
      f.choice({ l: 'Type', o: MODES.map(m => m[0]), v: 0, on: i => { mode = i; show(); } });
      show();
      f.loop((t) => {
        const P = shapes[mode], vy = vents[mode];
        const reach = mode === 0 ? 280 : mode === 1 ? 70 : 0, k = (t % 6) / 5, L = Math.min(1, k) * reach;
        flows.forEach((fl, j) => {
          if (!reach) { fl.setAttribute('d', ''); return; }
          const sg = j ? 1 : -1, pts = []; for (let s = mode === 0 ? 10 : 8; s <= L; s += 6) { const x = 320 + sg * s; pts.push([x, at(P, x) - 2]); }
          fl.setAttribute('d', pts.length > 1 ? line(pts) : ''); fl.setAttribute('opacity', t % 6 > 5.4 ? 0.3 : 1);
        });
        bits.forEach((b, i) => {
          let show = false, x = 0, y = 0;
          if (mode === 0 && i < 6) { const p = (t * 1.3 + i / 6) % 1; x = 320 + (b.r - 0.5) * 16; y = vy - 26 * 4 * p * (1 - p); show = true; }
          if (mode === 1 && i < 5) { const p = (t * 0.45 + i / 5) % 1, dx = (b.r - 0.5) * 2 * 150; x = 320 + dx * p; y = vy - 150 * 4 * p * (1 - p) + 0; const ground = at(P, x) - 3; if (p > 0.5 && y > ground) y = ground; show = true; }
          if (mode === 2) { const p = (t * 0.7 + i / 16) % 1, dx = (b.r - 0.5) * 2 * 70; x = 320 + dx * p; y = vy - 80 * 4 * p * (1 - p); const ground = at(P, x) - 2; if (p > 0.5 && y > ground) y = ground; show = true; }
          f.set(b.el, { cx: x.toFixed(1), cy: y.toFixed(1), opacity: show ? 1 : 0, r: mode === 1 ? 4 : mode === 2 ? 2.6 : 3, fill: mode === 2 ? '#5b4636' : mode === 1 ? C.rock2 : C.lava });
        });
        puffs.forEach((p, i) => {
          if (mode !== 1) { f.set(p, { opacity: 0 }); return; }
          const k2 = (t * 0.32 + i / 9) % 1;
          f.set(p, { cx: (320 + Math.sin(i * 2.3) * 22 * k2).toFixed(1), cy: (100 - k2 * 105).toFixed(1), r: (8 + 18 * k2).toFixed(1), opacity: (0.95 - 0.7 * k2).toFixed(2) });
        });
      });
    }
  });

  G.def('t4-volcano-parts', {
    t: 'The parts of a volcano', k: 'dia', h: 400,
    c: 'A strato-volcano cut in half. Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C, B = 300;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.rect(0, B, f.W, f.H - B, { fill: C.land2, stroke: 'none' });
      const P = [[110, 300], [170, 270], [230, 220], [275, 160], [300, 115], [306, 100], [314, 108], [326, 108], [334, 100], [340, 115], [365, 160], [410, 220], [470, 270], [530, 300]];
      const sc = k => P.map(p => [320 + (p[0] - 320) * k, B - (B - p[1]) * k]);
      [1, 0.8, 0.6, 0.4, 0.2].forEach((k, i) => f.poly(sc(k), { fill: i % 2 ? ASH : C.rock2, stroke: 'none' }));
      f.path(line(P), { stroke: C.ink2, 'stroke-width': 1.3 });
      f.poly([[405, 216], [451, 211], [455, 215], [459, 215], [463, 213], [466, 267]], { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1.2 });
      f.path('M320 250 C370 240 420 226 457 214', { stroke: C.lava, 'stroke-width': 5 });
      f.path('M225 355a95 27 0 1 0 190 0a95 27 0 1 0 -190 0Z', { fill: C.lava, stroke: C.magma, 'stroke-width': 1.4 });
      f.line(320, 330, 320, 106, { stroke: C.lava, 'stroke-width': 9, 'stroke-linecap': 'butt' });
      f.path(f.smooth([[300, 116], [276, 162], [236, 214], [200, 252], [165, 278]]), { stroke: C.lava, 'stroke-width': 6 });
      [[320, 82, 12], [308, 62, 16], [334, 48, 18], [316, 30, 21], [346, 24, 19], [292, 34, 17], [366, 36, 14]].forEach(([x, y, r]) => f.circle(x, y, r, { fill: ASH, stroke: 'none', opacity: 0.92 }));
      f.label(352, 34, 'Ash cloud', { at: [430, 46], al: 'start', d: 'fine ash and gas blasted high into the air. The wind can carry ash a very long way.' });
      f.label(320, 104, 'Crater', { at: [220, 88], al: 'end', d: 'the bowl-shaped hollow at the top of the volcano around the vent, made by explosions or by the summit collapsing.' });
      f.label(320, 196, 'Main vent', { at: [205, 160], al: 'end', d: 'the pipe (conduit) and opening through which magma, gas and ash rise from the magma chamber to the surface.' });
      f.label(457, 214, 'Secondary\ncone', { at: [524, 168], al: 'start', d: 'a smaller cone on the side of the volcano, built where magma reaches the surface through a side vent.' });
      f.label(390, 232, 'Side vent', { at: [524, 272], al: 'start', d: 'a branch off the main pipe that carries magma to the side of the volcano.' });
      f.label(250, 238, 'Layers', { at: [150, 214], al: 'end', d: 'alternating layers of ash and lava that build up the cone with each eruption.' });
      f.label(176, 272, 'Lava flow', { at: [122, 286], al: 'end', d: 'molten rock that has reached the surface (lava) flowing down the side.' });
      f.label(410, 352, 'Magma chamber', { at: [462, 366], al: 'start', d: 'a large underground store of magma (molten rock) beneath the volcano.' });
    }
  });

  G.def('t4-volcanic-hazards', {
    t: 'Volcanic hazards: how fast, how far', k: 'sim', h: 340,
    c: 'Choose a hazard and watch how fast and how far it travels towards the town. Speeds are not to scale.',
    draw(f) {
      const C = f.C, B = 270;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.rect(0, B, f.W, f.H - B, { fill: C.land, stroke: 'none' });
      const L = [[20, 270], [90, 225], [150, 160], [186, 96], [194, 84], [206, 84], [214, 96], [260, 150], [320, 215], [380, 268], [640, 270]];
      f.poly(L.slice(0, 10).concat([[380, 270]]), { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1.3 });
      const snow = f.poly([[172, 120], [186, 96], [194, 84], [206, 84], [214, 96], [232, 118], [216, 112], [200, 120], [186, 112]], { fill: C.snow, stroke: C.ink3, 'stroke-width': 0.8 });
      const town = f.g();
      [[480, 18, 20], [506, 16, 28], [530, 20, 16], [556, 16, 24], [580, 18, 18]].forEach(([x, w, h]) => { f.rect(x, B - h, w, h, { fill: C.built, stroke: C.ink2, 'stroke-width': 1 }, town); });
      f.text(530, 236, 'Town', { cls: 'sm b', al: 'middle' });
      const ashGround = f.rect(220, B - 1, 420, 0, { fill: '#8f8a82', stroke: 'none' });
      const flow = f.path('', { stroke: C.lava, 'stroke-width': 6 });
      const pool = []; for (let i = 0; i < 34; i++) pool.push(f.circle(0, 0, 2, { stroke: 'none', opacity: 0 }));
      const wind = f.g({ display: 'none' }); f.arrow(420, 28, 500, 28, { stroke: C.ink2, 'stroke-width': 1.6 }, wind); f.text(510, 33, 'Wind', { cls: 'sm', al: 'start' }, wind);
      const R = f.rand(21), rs = pool.map(() => [R(), R(), R()]);
      const flank = x => at(L, x);
      const MODES = [
        ['Lava flow', '<b>Lava flows</b> burn and bury everything in their path. Runny lava can flow quickly and far, but thick lava moves slowly, so most people can walk away. They affect only places near the volcano.'],
        ['Pyroclastic flow', '<b>Pyroclastic flows</b> are avalanches of very hot gas, ash and rock (often several hundred °C) that rush down the slopes, often at over 100 km/h. Too fast to escape: the <b>deadliest</b> hazard.'],
        ['Ash fall', '<b>Ash falls</b>: bombs and blocks fall near the vent, but the wind carries fine ash over huge areas. It collapses roofs, ruins crops, contaminates water, causes breathing problems and stops aircraft flying.'],
        ['Lahar', '<b>Lahars</b> are mudflows of ash and rock mixed with water from heavy rain or melted snow and ice. They travel fast down river valleys and can bury towns far from the volcano.'],
        ['Gases', '<b>Toxic gases</b> such as carbon dioxide, sulfur dioxide and hydrogen sulfide can suffocate or poison people and animals, and cause acid rain.']
      ];
      let mode = 0, t0 = 0, now = 0;
      const show = () => { t0 = now; f.set(wind, { display: mode === 2 ? null : 'none' }); f.set(ashGround, { height: 0, y: B - 1 }); f.set(snow, { opacity: 1 }); f.out(MODES[mode][1]); };
      f.choice({ l: 'Hazard', o: MODES.map(m => m[0]), v: 0, on: i => { mode = i; show(); } });
      show();
      f.loop((t) => {
        now = t; const T = t - t0, cyc = mode === 0 ? 9 : mode === 2 ? 8 : 5, k = (T % cyc) / cyc;
        let d = '';
        if (mode === 0 || mode === 3) {
          const end = mode === 0 ? 210 + Math.min(1, k * 1.2) * 210 : 210 + Math.min(1, k * 1.6) * 400;
          const P = []; for (let x = 212; x <= end; x += 6) P.push([x, flank(x) - 3]);
          d = P.length > 1 ? f.smooth(P) : '';
          f.set(flow, { stroke: mode === 0 ? C.lava : C.mud, 'stroke-width': mode === 0 ? 6 : 8 });
          f.set(snow, { opacity: mode === 3 ? (1 - Math.min(1, k * 2) * 0.6).toFixed(2) : 1 });
        }
        flow.setAttribute('d', d);
        pool.forEach((c, i) => {
          const r = rs[i]; let o = 0, x = 0, y = 0, rad = 2, fill = ASH;
          if (mode === 1 && i < 16) {
            const front = 212 + Math.min(1, k * 1.5) * 360, x1 = front - r[0] * 70; x = Math.max(206, x1); y = flank(x) - 6 - r[1] * 22 * (x - 200) / 360 - 4; rad = 6 + r[2] * 10 * Math.min(1, (x - 200) / 200); o = k < 0.92 ? 0.85 : 0.85 * (1 - (k - 0.92) / 0.08); fill = '#9d9184';
          } else if (mode === 2) {
            if (i < 12) { const p = (T * 0.25 + i / 12) % 1; x = 200 + p * 230 * p + r[0] * 14; y = 84 - Math.min(1, p * 2.5) * 60 - r[1] * 14; rad = 7 + p * 14; o = 0.8 - p * 0.4; fill = ASH; }
            else if (i < 15) { const p = (T * 0.6 + r[0]) % 1, dx = (r[1] - 0.5) * 140; x = 200 + dx * p; y = 84 - 90 * 4 * p * (1 - p); if (p > 0.5) y = Math.min(y, flank(x) - 3); rad = 3.5; o = 1; fill = C.rock2; }
            else { const p = (T * 0.22 + r[0]) % 1; x = 230 + r[1] * 400 + p * 20; y = 60 + p * (B - 62); rad = 1.6; o = 0.9; fill = '#7f7a72'; }
          } else if (mode === 4 && i < 14) {
            const p = (T * 0.12 + i / 14) % 1; x = 205 + p * 330 + r[0] * 20; y = 82 + Math.min(1, p * 1.6) * (flank(Math.min(380, x)) - 82 - 16) + r[1] * 8 - 6; rad = 10 + r[2] * 10; o = 0.35 * (1 - p * 0.6); fill = '#b9c46a';
          }
          f.set(c, { cx: x.toFixed(1), cy: y.toFixed(1), r: rad.toFixed(1), opacity: o.toFixed(2), fill });
        });
        if (mode === 2) { const hgt = Math.min(5, (T % cyc) * 0.7); f.set(ashGround, { height: hgt.toFixed(1), y: (B - hgt).toFixed(1) }); }
      });
    }
  });

  /* ===================== 4.3 ===================== */

  G.def('t4-quake-impacts', {
    t: 'What makes an earthquake a disaster', k: 'sim', h: 300,
    c: 'Change the magnitude, the country and the ground, and see what happens to the town. A simple model, not real data.',
    draw(f) {
      const C = f.C, B = 230;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const ground = f.rect(0, B, f.W, f.H - B, { fill: C.rock, stroke: 'none' });
      const grain = f.g(); const R0 = f.rand(9); for (let i = 0; i < 40; i++) f.circle(R0() * 640, B + 8 + R0() * 60, 1.4, { fill: C.ink3, stroke: 'none', opacity: 0.4 }, grain);
      const R = f.rand(4), bs = [];
      for (let i = 0; i < 9; i++) {
        const x = 30 + i * 44, w = 32, h = 40 + Math.floor(R() * 4) * 18, thr = 0.3 + R() * 2.4;
        const whole = f.g(), body = f.g({}, whole);
        f.rect(x, B - h, w, h, { fill: C.built, stroke: C.ink2, 'stroke-width': 1 }, body);
        for (let y = B - h + 8; y < B - 12; y += 18) { f.rect(x + 6, y, 7, 8, { fill: C.sky, stroke: 'none' }, body); f.rect(x + 19, y, 7, 8, { fill: C.sky, stroke: 'none' }, body); }
        const crack = f.path(`M${x + 16} ${B - h + 4} L${x + 12} ${B - h * 0.6} L${x + 20} ${B - h * 0.4} L${x + 14} ${B - 4}`, { stroke: C.ink, 'stroke-width': 1.4, opacity: 0 }, body);
        const rubble = f.poly([[x - 4, B], [x + 2, B - 12], [x + 10, B - 16], [x + 18, B - 10], [x + 26, B - 18], [x + 36, B]], { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1, opacity: 0 });
        bs.push({ x, w, thr, whole, body, crack, rubble });
      }
      f.text(530, 36, 'Deaths', { cls: 'sm b', al: 'middle' });
      f.text(530, 126, 'Economic loss', { cls: 'sm b', al: 'middle' });
      f.rect(450, 46, 160, 16, { fill: C.faint, stroke: C.line, 'stroke-width': 1 });
      f.rect(450, 136, 160, 16, { fill: C.faint, stroke: C.line, 'stroke-width': 1 });
      const barD = f.rect(450, 46, 0, 16, { fill: C.bad, stroke: 'none' }), barE = f.rect(450, 136, 0, 16, { fill: C.sun, stroke: 'none' });
      const wD = f.text(530, 82, '', { cls: 'sm', al: 'middle' }), wE = f.text(530, 172, '', { cls: 'sm', al: 'middle' });
      const word = v => v < 0.12 ? 'Low' : v < 0.4 ? 'Medium' : v < 0.7 ? 'High' : 'Very high';
      const mag = f.slider({ l: 'Magnitude', min: 5, max: 8, step: 0.5, v: 6.5, on: upd });
      const ctry = f.choice({ l: 'Country', o: ['LIC', 'HIC'], v: 0, on: upd });
      const soil = f.choice({ l: 'Ground', o: ['Solid rock', 'Soft, wet soil'], v: 0, on: upd });
      function upd() {
        const M = mag.get(), lic = ctry.get() === 0, soft = soil.get() === 1;
        const D = (M - 5.5) * 1.3 + (lic ? 0.9 : -0.7) + (soft ? 0.6 : 0);
        let col = 0, cr = 0, tl = 0;
        bs.forEach(b => {
          const collapse = D > b.thr + 0.8, crack = !collapse && D > b.thr, tilt = soft && !collapse && D > b.thr - 0.5;
          if (collapse) col++; else if (tilt) tl++; else if (crack) cr++;
          f.set(b.whole, { opacity: collapse ? 0 : 1, transform: tilt ? `rotate(${(b.x % 3) ? 7 : -7} ${b.x + b.w / 2} ${B}) translate(0 6)` : null });
          f.set(b.crack, { opacity: crack || tilt ? 1 : 0 }); f.set(b.rubble, { opacity: collapse ? 1 : 0 });
        });
        f.set(ground, { fill: soft ? '#a8916b' : C.rock });
        const deaths = Math.min(1, (col / 9) * (lic ? 1.5 : 0.6) + (tl + cr) / 9 * 0.08);
        const S = f.clamp((M - 5) / 3, 0, 1), econ = Math.min(1, (lic ? 0.3 : 1) * (0.5 * S + 0.5 * (col + 0.6 * tl + 0.4 * cr) / 9));
        f.set(barD, { width: (160 * deaths).toFixed(1) }); f.set(barE, { width: (160 * econ).toFixed(1) });
        f.say(wD, word(deaths)); f.say(wE, word(econ));
        f.out(`<b>${col} of 9</b> buildings collapse${tl ? `, <b>${tl}</b> sink and tilt` : ''}${cr ? `, <b>${cr}</b> crack` : ''}. ` +
          (lic ? 'In an <b>LIC</b> many buildings are poorly built and there are fewer drills and rescue teams, so more people die; property is worth less, so the money lost is smaller.' : 'In an <b>HIC</b> earthquake-resistant buildings and good emergency services save lives, but property is worth more, so the <b>economic loss</b> is often larger.') +
          (soft ? ' On soft, wet ground, <b>liquefaction</b> makes buildings sink and tilt.' : ''));
      }
      upd();
    }
  });

  G.def('t4-tsunami', {
    t: 'How a tsunami forms', k: 'sim', h: 320,
    c: 'Step through how an undersea earthquake at a destructive boundary makes a tsunami. Not to scale: the waves are drawn far taller than they are in the open ocean.',
    draw(f) {
      const C = f.C, SL = 110, X = []; for (let x = 0; x <= 640; x += 8) X.push(x);
      const FL = [[0, 272], [200, 272], [228, 292], [240, 270], [262, 250], [330, 215], [420, 165], [500, 124], [520, 112], [560, 104], [640, 98]];
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const land = f.path('', { fill: C.land2, stroke: C.ink2, 'stroke-width': 1.2 });
      f.path('M0 290 L200 291 L330 335', { stroke: C.rock2, 'stroke-width': 16, 'stroke-linecap': 'butt' });
      f.arrow(40, 290, 120, 290, { stroke: '#fff', 'stroke-width': 1.6 });
      const town = f.g();
      [[566, 16, 16], [588, 14, 22], [610, 18, 14]].forEach(([x, w, h]) => f.rect(x, at(FL, x) - h, w, h, { fill: C.built, stroke: C.ink2, 'stroke-width': 1 }, town));
      const water = f.path('', { fill: C.sea, stroke: C.water2, 'stroke-width': 1.4, opacity: 0.88 });
      const quake = f.path(star(262, 296, 11), { fill: C.sun, stroke: C.warm, 'stroke-width': 1.2, opacity: 0 });
      f.text(512, 98, 'Coast', { cls: 'sm mute', al: 'middle' });
      f.text(90, 312, 'Oceanic plate', { cls: 'sm mute', al: 'middle' });
      let stage = 0, since = 0;
      const cur = X.map(() => SL), bend = { v: 0 };
      const hump = (x, c, h, w) => h * Math.exp(-Math.pow((x - c) / w, 2));
      const floor = (x, b) => at(FL, x) + (x > 235 && x < 340 ? b * Math.sin(Math.PI * (x - 235) / 105) : 0);
      function target(x, tt) {
        if (stage === 0 || stage === 1 && tt < 0.3) return SL;
        if (stage === 1) return SL - hump(x, 285, 16, 45);
        if (stage === 2) { const p = (tt * 0.45) % 1; return SL - hump(x, 285 - 150 * p, 8, 40) - hump(x, 285 + 150 * p, 8, 40); }
        if (stage === 3) { const p = (tt * 0.35) % 1, c = 400 + 110 * Math.sqrt(p); return SL - hump(x, c, 8 + 30 * p, 40 - 18 * p); }
        const u = f.clamp((x - 380) / 130, 0, 1); return SL - 30 * u * u * (3 - 2 * u) + (x > 500 ? (x - 500) * 0.07 : 0) - 3 * Math.sin(x / 9 + tt * 3) * u;
      }
      f.steps([
        ['Pressure builds', 'The oceanic plate sinks under the continent. Friction locks the plates, so the edge of the top plate is dragged down and pressure builds up.'],
        ['The sea floor jumps', 'The rocks suddenly slip: an undersea <b>earthquake</b>. The sea floor springs up and lifts the whole column of water above it.'],
        ['Waves spread out', 'The raised water spreads out as a series of waves. In the deep ocean they are low but travel very fast.'],
        ['Waves grow near the coast', 'As the sea gets shallower the waves slow down, bunch up and grow much taller.'],
        ['The coast floods', 'The waves surge inland, flooding and destroying buildings far from the shore. More waves follow: a <b>tsunami</b> is a series of waves.']
      ], i => { stage = i; since = 0; });
      f.loop((t, dt) => {
        since += dt;
        const bt = stage === 0 ? 10 : -12, e = dt ? 1 - Math.exp(-dt * 6) : 1;
        bend.v += (bt - bend.v) * (stage === 1 ? 1 - Math.exp(-dt * 25) : e) || 0;
        if (!dt) bend.v = bt;
        const fl = X.map(x => floor(x, bend.v));
        land.setAttribute('d', 'M0 320 L' + X.map((x, i) => x + ' ' + fl[i].toFixed(1)).join(' L') + ' L640 320Z');
        X.forEach((x, i) => { const tg = target(x, since); cur[i] = dt ? cur[i] + (tg - cur[i]) * (stage >= 2 ? 1 - Math.exp(-dt * 12) : e) : tg; });
        const top = X.map((x, i) => [x, Math.min(cur[i], fl[i])]);
        water.setAttribute('d', line(top) + 'L' + X.map((x, i) => x + ' ' + fl[i].toFixed(1)).reverse().join(' L') + 'Z');
        f.set(quake, { opacity: stage === 1 ? Math.max(0, 1 - since / 1.5).toFixed(2) : 0 });
      });
    }
  });

  G.def('t4-magnitude-scale', {
    t: 'A logarithmic scale: magnitude', k: 'sim', h: 330,
    c: 'Set the magnitude of two earthquakes and compare their seismograph traces, drawn to the same scale. The traces come from a simple model.',
    draw(f) {
      const C = f.C, x0 = 92, x1 = 620, MAXA = 40, YS = [64, 160];
      const R = f.rand(5), N = 240, shape = [];
      for (let i = 0; i <= N; i++) { const x = i / N, s = (x - 0.16) / 0.06, env = x < 0.16 ? 0 : Math.min(1, s) * Math.exp(-(x - 0.22) * 4.2 * (x > 0.22 ? 1 : 0)); shape.push(env * Math.sin(i * 1.7 + R() * 0.8) * (0.6 + 0.4 * R())); }
      const traces = YS.map(y => { f.line(x0, y, x1, y, { stroke: C.faint, 'stroke-width': 1 }); return f.path('', { stroke: C.ink, 'stroke-width': 1.3 }); });
      const names = YS.map((y, i) => f.text(16, y + 6, '', { cls: 'lg b' }));
      const tiny = YS.map(y => f.text(x0 + 140, y - 10, '', { cls: 'sm mute' }));
      /* the ladder */
      const LY = 262, LX = m => 70 + (m - 2) * 520 / 7;
      f.text(70, 210, 'Each step: 10 times the wave height', { cls: 'sm mute' });
      f.line(LX(2), LY, LX(9), LY, { stroke: C.ink2, 'stroke-width': 1.2 });
      const arcs = [];
      for (let m = 2; m <= 9; m++) { f.line(LX(m), LY - 5, LX(m), LY + 5, { stroke: C.ink2, 'stroke-width': 1.2 }); f.text(LX(m), LY + 20, String(m), { cls: 'sm', al: 'middle' }); }
      for (let m = 2; m < 9; m++) { const a = LX(m), b = LX(m + 1); arcs.push({ p: f.path(`M${a + 4} ${LY - 6} Q${(a + b) / 2} ${LY - 30} ${b - 4} ${LY - 6}`, { stroke: C.line, 'stroke-width': 1.4 }), t: f.text((a + b) / 2, LY - 24, '×10', { cls: 'sm mute', al: 'middle' }) }); }
      const mk = ['A', 'B'].map(s => f.text(0, LY + 48, s, { cls: 'sm b', al: 'middle' }));
      const A = f.slider({ l: 'Earthquake A: magnitude', min: 2, max: 9, step: 1, v: 5, on: upd });
      const Bs = f.slider({ l: 'Earthquake B: magnitude', min: 2, max: 9, step: 1, v: 7, on: upd });
      const big = n => n >= 1e9 ? f.fx(n / 1e9, n >= 1e10 ? 0 : 0) + ' billion' : n >= 1e6 ? f.fx(n / 1e6, 0) + ' million' : f.fx(n, 0);
      const sig = n => { const p = Math.pow(10, Math.floor(Math.log10(n)) - 1); return Math.round(n / p) * p; };
      function upd() {
        const ms = [A.get(), Bs.get()], mx = Math.max(ms[0], ms[1]);
        ms.forEach((m, i) => {
          const amp = MAXA * Math.pow(10, m - mx);
          traces[i].setAttribute('d', 'M' + shape.map((v, k) => (x0 + (x1 - x0) * k / N).toFixed(1) + ' ' + (YS[i] - v * amp).toFixed(2)).join('L'));
          f.say(names[i], (i ? 'B ' : 'A ') + m);
          f.say(tiny[i], amp < 0.4 ? 'Too small to see at this scale' : '');
          f.set(mk[i], { x: LX(m) + (ms[0] === ms[1] ? (i ? 9 : -9) : 0) });
        });
        const lo = Math.min(ms[0], ms[1]), hi = mx;
        arcs.forEach((a, k) => { const on = k + 2 >= lo && k + 2 < hi; f.set(a.p, { stroke: on ? C.warm : C.line, 'stroke-width': on ? 2.2 : 1.4 }); f.set(a.t, { cls: on ? 't sm b' : 't sm mute', style: on ? 'fill:' + C.warm : null }); });
        const dlt = hi - lo;
        if (!dlt) { f.out('Both earthquakes have the same magnitude, so their traces are the same height.'); return; }
        const bigger = ms[1] > ms[0] ? 'B' : 'A', smaller = bigger === 'B' ? 'A' : 'B';
        f.out(`Earthquake ${bigger} (magnitude ${hi}) has <b>${big(Math.pow(10, dlt))} times</b> the wave height of ${smaller} (magnitude ${lo}) and releases about <b>${big(sig(Math.pow(10, 1.5 * dlt)))} times</b> more energy. The scale is <b>logarithmic</b>: each whole number is 10 times the wave height and about 32 times the energy.`);
      }
      upd();
    }
  });

  G.def('t4-intensity', {
    t: 'Intensity falls with distance', k: 'sim', h: 300,
    c: 'One earthquake, four towns. Change the magnitude and the buildings and read the Mercalli intensity in each town. The values come from a simple model, not real data.',
    draw(f) {
      const C = f.C, S = 170, EX = 50, DIST = [10, 50, 150, 400], TX = [140, 270, 410, 560];
      f.rect(0, 0, f.W, S, { fill: C.sky, stroke: 'none' });
      f.rect(0, S, f.W, f.H - S, { fill: C.land, stroke: 'none' });
      f.line(0, S, f.W, S, { stroke: C.ink2, 'stroke-width': 1.3 });
      f.path(star(EX, 236, 10), { fill: C.sun, stroke: C.warm, 'stroke-width': 1.2 });
      f.line(EX, S, EX, 226, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 4' });
      [60, 110, 170].forEach(r => f.path(`M${EX + r} ${S + 2} A${r} ${r * 0.62} 0 0 1 ${EX + r * 0.35} ${236 + r * 0.55}`, { stroke: C.ink3, 'stroke-width': 1, opacity: 0.45 }));
      f.text(16, 132, 'Epicentre', { cls: 'sm b' }); f.line(EX, 140, EX, S - 3, { stroke: C.ink3, 'stroke-width': 1 });
      f.text(EX, 278, 'Focus', { cls: 'sm', al: 'middle' });
      const towns = TX.map((x, i) => {
        f.text(x, S + 22, DIST[i] + ' km', { cls: 'sm mute halo', al: 'middle' });
        const num = f.text(x, 112, '', { cls: 'lg b', al: 'middle' });
        const hs = [-15, 15].map(dx => {
          const g = f.g(), body = f.g({}, g);
          f.rect(-10, -18, 20, 18, { fill: C.built, stroke: C.ink2, 'stroke-width': 1 }, body);
          f.path('M-13 -18 L0 -30 L13 -18Z', { fill: C.clay, stroke: C.ink2, 'stroke-width': 1 }, body);
          const crack = f.path('M-2 -17 L2 -11 L-3 -6 L1 -1', { stroke: C.ink, 'stroke-width': 1.2, opacity: 0 }, body);
          const rub = f.poly([[-13, 0], [-8, -7], [-2, -9], [4, -5], [10, -9], [14, 0]], { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1, opacity: 0 }, g);
          return { g, body, crack, rub, x: x + dx };
        });
        return { num, hs, I: 1 };
      });
      const DESC = ['', 'not felt', 'felt only by a few people at rest', 'felt indoors; hanging objects swing', 'felt by many indoors; dishes and windows rattle', 'felt by nearly everyone; small objects fall over', 'felt by all; plaster cracks, slight damage', 'slight damage to well-built buildings, a lot to poorly built ones', 'considerable damage; some buildings partly collapse', 'heavy damage; buildings shifted off their foundations', 'most masonry buildings destroyed', 'few buildings left standing', 'total destruction'];
      const COL = I => I >= 8 ? C.bad : I >= 6 ? C.hot : I >= 4 ? C.sun : C.ink3;
      const mag = f.slider({ l: 'Magnitude', min: 3, max: 9, step: 0.5, v: 6.5, on: upd });
      const bq = f.choice({ l: 'Buildings', o: ['Well built', 'Poorly built'], v: 0, on: upd });
      function upd() {
        const M = mag.get(), poor = bq.get() === 1;
        towns.forEach((tw, i) => {
          const I = Math.round(f.clamp(1.5 * M - 2.5 * Math.log10(Math.hypot(DIST[i], 10)) + 0.5 + (poor ? 1 : 0), 1, 12));
          tw.I = I; f.say(tw.num, ROMAN[I]); f.set(tw.num, { style: 'fill:' + COL(I) });
          tw.hs.forEach((h, j) => { const down = I >= 9 + j; f.set(h.body, { opacity: down ? 0 : 1 }); f.set(h.rub, { opacity: down ? 1 : 0 }); f.set(h.crack, { opacity: I >= 7 + j ? 1 : 0 }); });
        });
        const a = towns[0].I, z = towns[3].I;
        f.out(`One earthquake, one <b>magnitude</b> (${f.fx(M, 1)}), but the <b>intensity</b> falls with distance: <b>${ROMAN[a]}</b> at 10 km, <b>${ROMAN[z]}</b> at 400 km. At 10 km: ${DESC[a]}.${poor ? ' Poorly built houses suffer more damage, so the <b>Mercalli</b> value is higher.' : ''}`);
      }
      upd();
      f.loop((t) => {
        towns.forEach(tw => { const a = tw.I >= 3 ? (tw.I - 2) * 0.45 : 0; tw.hs.forEach((h, j) => h.g.setAttribute('transform', `translate(${(h.x + a * Math.sin(t * 30 + j)).toFixed(1)} ${S})`)); });
      });
    }
  });

  /* ===================== 4.4 ===================== */

  G.def('t4-early-warning', {
    t: 'Earthquake early warning', k: 'sim', h: 300,
    c: 'Move the city away from the epicentre and see how much warning it gets. Model wave speeds (P about 6 km/s, S about 3.5 km/s) and 5 seconds to detect the P waves and send the alert.',
    draw(f) {
      const C = f.C, EX = 50, Y = 110, K = 560 / 300, vP = 6, vS = 3.5, AL = 5, ax0 = 50, ax1 = 610, AY = 238, TS = s => ax0 + (ax1 - ax0) * s / 90;
      f.rect(0, 0, f.W, 196, { fill: '#eef3ea', stroke: 'none' });
      const cl = clip(f, 0, 0, f.W, 196), wg = f.g({ 'clip-path': cl });
      const pR = f.circle(EX, Y, 0, { stroke: C.cool, 'stroke-width': 2 }, wg), sR = f.circle(EX, Y, 0, { stroke: C.warm, 'stroke-width': 2.6 }, wg);
      const link = f.line(EX, Y, EX, Y, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 4' });
      f.path(star(EX, Y, 11), { fill: C.sun, stroke: C.warm, 'stroke-width': 1.2 });
      f.text(EX, 176, 'Epicentre', { cls: 'sm b', al: 'start', x: 16 });
      const city = f.g(), body = f.g({}, city);
      [[-16, 12, 26], [-3, 10, 36], [8, 12, 20]].forEach(([x, w, h]) => f.rect(x, -h, w, h, { fill: C.built, stroke: C.ink2, 'stroke-width': 1 }, body));
      const alert = f.circle(30, -44, 7, { fill: C.sun, stroke: C.warm, 'stroke-width': 1.2, opacity: 0 }, city);
      const cName = f.text(0, 0, 'City', { cls: 'sm b', al: 'middle' }), cDist = f.text(0, 0, '', { cls: 'sm mute', al: 'middle' });
      [['P waves', C.cool, 16], ['S waves', C.warm, 140]].forEach(([s, col, x]) => { f.line(x, 20, x + 20, 20, { stroke: col, 'stroke-width': 2.6 }); f.text(x + 27, 25, s, { cls: 'sm' }); });
      /* time axis */
      f.line(ax0, AY, ax1, AY, { stroke: C.ink2, 'stroke-width': 1.2 });
      for (let s = 0; s <= 90; s += 10) { f.line(TS(s), AY, TS(s), AY + 5, { stroke: C.ink2, 'stroke-width': 1 }); f.text(TS(s), AY + 20, String(s), { cls: 'sm mute', al: 'middle' }); }
      f.text((ax0 + ax1) / 2, AY + 50, 'Seconds after the earthquake', { cls: 'sm mute', al: 'middle' });
      const band = f.rect(0, AY - 10, 0, 10, { fill: C.good, stroke: 'none', opacity: 0.35 });
      const mA = f.line(0, AY - 16, 0, AY, { stroke: C.cool, 'stroke-width': 2 }), mS = f.line(0, AY - 16, 0, AY, { stroke: C.warm, 'stroke-width': 2 });
      const tA = f.text(0, AY - 20, 'Alert', { cls: 'sm b', style: 'fill:' + C.cool }), tS = f.text(0, AY - 20, 'Shaking', { cls: 'sm b', style: 'fill:' + C.warm });
      const cursor = f.line(0, AY - 22, 0, AY + 4, { stroke: C.ink, 'stroke-width': 1.2, opacity: 0.6 });
      let d = 100, sT = 0, cx = 0;
      const dist = f.slider({ l: 'Distance from the epicentre', min: 10, max: 300, step: 10, v: 100, u: 'km', on: v => { d = v; upd(); } });
      function upd() {
        cx = EX + d * K; sT = Math.hypot(d, 10) / vS;
        city.setAttribute('transform', `translate(${cx.toFixed(1)} ${Y + 18})`);
        f.set(cName, { x: cx, y: Y - 30 }); f.set(cDist, { x: Math.min(cx, f.W - 40), y: Y + 40 }); f.say(cDist, d + ' km');
        f.set(link, { x2: cx - 20 });
        const xa = TS(AL), xs = TS(sT), w = sT - AL;
        f.set(mA, { x1: xa, x2: xa }); f.set(mS, { x1: xs, x2: xs });
        f.set(band, { x: Math.min(xa, xs), width: Math.abs(xs - xa), fill: w > 0 ? C.good : C.bad });
        if (xs >= xa) { f.set(tA, { x: xa + 2, al: 'end' }); f.set(tS, xs > 540 ? { x: xs - 3, al: 'end' } : { x: xs - 2, al: 'start' }); } else { f.set(tS, { x: 6, al: 'start' }); f.set(tA, { x: Math.max(xa + 2, 118), al: 'start' }); }
        f.out(w > 0.5 ? `At <b>${d} km</b> the alert arrives about <b>${Math.round(w)} seconds</b> before the strong shaking: time to stop trains, move away from windows and take cover. The fast <b>P waves</b> are detected first; the slower S and surface waves do the damage.` : `At <b>${d} km</b> the strong shaking arrives before the alert can be sent: <b>no warning</b>. Close to the epicentre, early warning gives little or no time.`);
      }
      upd();
      f.loop((t) => {
        const span = sT + 8, tm = (t * 8) % span;
        f.set(pR, { r: (vP * tm * K).toFixed(1), opacity: tm < 0.1 ? 0 : 0.9 }); f.set(sR, { r: (vS * tm * K).toFixed(1), opacity: tm < 0.1 ? 0 : 0.9 });
        f.set(alert, { opacity: tm >= AL ? 1 : 0 });
        const shake = tm >= sT ? 2.5 * Math.sin(t * 40) : 0; body.setAttribute('transform', `translate(${shake.toFixed(1)} 0)`);
        f.set(cursor, { x1: TS(tm), x2: TS(tm) });
      });
    }
  });

  G.def('t4-volcano-monitoring', {
    t: 'Warning signs before an eruption', k: 'sim', h: 360,
    c: 'Move the slider through the weeks before an eruption and watch the warning signs build up. A simplified picture: real volcanoes vary. Tap an instrument to see what it measures.',
    draw(f) {
      const C = f.C, B = 280;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.rect(0, B, f.W, f.H - B, { fill: C.land2, stroke: 'none' });
      const chamber = f.path('M220 336a80 18 0 1 0 160 0a80 18 0 1 0 -160 0Z', { fill: C.lava, stroke: C.magma, 'stroke-width': 1.2 });
      const base = [[100, 280], [160, 240], [220, 180], [270, 118], [292, 92], [308, 92], [330, 118], [380, 180], [440, 240], [500, 280]];
      const cone = f.poly(base, { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1.3 });
      const pipe = f.rect(295, 200, 10, 120, { fill: C.lava, stroke: 'none' });
      const qs = [[285, 250], [318, 228], [300, 206], [276, 274], [326, 262], [306, 182], [290, 230], [312, 290]].map(([x, y]) => f.path(star(x, y, 7), { fill: C.sun, stroke: C.warm, 'stroke-width': 1, opacity: 0 }));
      const gas = []; for (let i = 0; i < 7; i++) gas.push(f.circle(300, 90, 6, { fill: '#c9cf7a', stroke: 'none', opacity: 0 }));
      const ash = []; for (let i = 0; i < 9; i++) ash.push(f.circle(300, 90, 8, { fill: ASH, stroke: 'none', opacity: 0 }));
      /* instruments */
      f.rect(124, 270, 16, 10, { fill: C.slate, stroke: C.ink, 'stroke-width': 1 });
      const tilt = f.g(); f.rect(-9, -5, 18, 5, { fill: C.slate, stroke: C.ink, 'stroke-width': 1 }, tilt); f.line(-10, -8, 10, -8, { stroke: C.ink, 'stroke-width': 1.6 }, tilt);
      const gps = f.g(); f.line(0, 0, 0, -14, { stroke: C.ink, 'stroke-width': 1.4 }, gps); f.path('M-7 -18 Q0 -10 7 -18', { stroke: C.ink, 'stroke-width': 1.4, fill: C.paper }, gps);
      const gpsArrow = f.line(0, 0, 0, 0, { stroke: C.bad, 'stroke-width': 2, 'marker-end': f.marker(C.bad) });
      f.rect(340, 96, 12, 10, { fill: C.slate, stroke: C.ink, 'stroke-width': 1 });
      f.rect(56, 40, 20, 12, { fill: C.slate, stroke: C.ink, 'stroke-width': 1 }); f.line(44, 46, 56, 46, { stroke: C.ink, 'stroke-width': 3 }); f.line(76, 46, 88, 46, { stroke: C.ink, 'stroke-width': 3 });
      f.line(66, 54, 250, 140, { stroke: C.cool, 'stroke-width': 1, 'stroke-dasharray': '4 5' });
      f.label(66, 52, 'Satellite', { at: [110, 30], al: 'start', d: 'satellites detect ground movement and heat from space.' });
      f.label(132, 271, 'Seismometer', { at: [84, 318], al: 'middle', d: 'detects the small earthquakes made as magma forces its way up.' });
      f.label(414, 206, 'Tiltmeter', { at: [500, 190], al: 'start', d: 'measures how much the ground is tilting as the volcano swells.' });
      f.label(196, 200, 'GPS', { at: [140, 160], al: 'end', d: 'GPS stations measure how far the ground moves as the volcano swells.' });
      f.label(346, 100, 'Gas sensor', { at: [430, 90], al: 'start', d: 'measures gases such as sulfur dioxide, which rise as magma nears the surface.' });
      const alertT = f.text(630, 36, '', { cls: 'lg b', al: 'end' });
      let u = 0;
      const days = f.slider({ l: 'Days of unrest', min: 0, max: 60, step: 1, v: 0, fmt: v => v + ' days', on: v => { u = v / 60; upd(); } });
      function upd() {
        const sw = Math.min(1, u / 0.85) * 16, P = base.map(([x, y]) => { const e = Math.exp(-Math.pow((y - 190) / 60, 2)); return [x + (x > 300 ? 1 : x < 300 ? -1 : 0) * sw * e, y - sw * 0.4 * e]; });
        cone.setAttribute('points', P.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '));
        const top = 320 - Math.min(1, u / 0.9) * 210; f.set(pipe, { y: top.toFixed(1), height: (330 - top).toFixed(1) });
        const gx = 196 - sw * Math.exp(-Math.pow((200 - 190) / 60, 2));
        tilt.setAttribute('transform', `translate(414 ${(206 - sw * 0.2).toFixed(1)}) rotate(${(u * 16).toFixed(1)})`);
        gps.setAttribute('transform', `translate(${gx.toFixed(1)} ${(200 - sw * 0.2).toFixed(1)})`);
        f.set(gpsArrow, { x1: gx - 4, y1: 186, x2: gx - 4 - sw * 1.6, y2: 186, opacity: sw > 2 ? 1 : 0 });
        const st = u < 0.2 ? 0 : u < 0.5 ? 1 : u < 0.9 ? 2 : 3;
        f.say(alertT, ['Alert: Normal', 'Alert: Watch', 'Alert: Evacuate', 'Erupting'][st]); f.set(alertT, { style: 'fill:' + [C.good, C.hot, C.bad, C.bad][st] });
        f.out([
          '<b>Normal.</b> The instruments show only background levels. Scientists keep watching.',
          '<b>Watch.</b> Magma is rising: <b>seismometers</b> record more small earthquakes, and the <b>tiltmeter</b> and <b>GPS</b> show the ground starting to swell.',
          '<b>Evacuate.</b> Swarms of small earthquakes, the side of the volcano bulging and more <b>sulfur dioxide</b> at the gas sensor. These warning signs give days or weeks of notice, so people can be moved to safety.',
          '<b>Eruption.</b> Because the warning signs were monitored, people had time to leave. At Mount Pinatubo in 1991, forecasts and evacuation saved thousands of lives.'
        ][st]);
      }
      upd();
      f.loop((t) => {
        const nq = Math.round(Math.min(1, u / 0.8) * qs.length);
        qs.forEach((q, i) => f.set(q, { opacity: i < nq ? flash(t, i * 0.37, 1.6 - u * 0.8).toFixed(2) : 0 }));
        const ng = u < 0.3 ? 0 : Math.round((u - 0.3) / 0.6 * gas.length);
        gas.forEach((g, i) => { const k = (t * 0.25 + i / gas.length) % 1; f.set(g, { cx: (302 + k * 60).toFixed(1), cy: (90 - k * 40).toFixed(1), r: (5 + k * 10).toFixed(1), opacity: i < ng && u < 0.9 ? (0.6 * (1 - k)).toFixed(2) : 0 }); });
        ash.forEach((a, i) => { const k = (t * 0.3 + i / ash.length) % 1; f.set(a, { cx: (300 + Math.sin(i * 2.1) * 26 * k).toFixed(1), cy: (90 - k * 95).toFixed(1), r: (8 + 18 * k).toFixed(1), opacity: u >= 0.9 ? (0.95 - 0.7 * k).toFixed(2) : 0 }); });
      });
    }
  });

  G.def('t4-quake-building', {
    t: 'Earthquake-resistant buildings', k: 'sim', h: 360,
    c: 'Watch the ground shake under an ordinary building and an earthquake-resistant one. The movement is exaggerated. Tap a label to see what each feature does.',
    draw(f) {
      const C = f.C, G0 = 300;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const grd = f.g(); f.rect(-30, G0, f.W + 60, f.H - G0, { fill: C.land, stroke: 'none' }, grd);
      for (let x = -20; x < 660; x += 26) f.line(x, G0 + 8, x - 8, G0 + 20, { stroke: C.land2, 'stroke-width': 1.4 }, grd);
      f.line(0, G0, f.W, G0, { stroke: C.ink2, 'stroke-width': 1.3 });
      /* ordinary */
      const ord = f.g();
      f.rect(40, 110, 110, 190, { fill: C.built, stroke: C.ink2, 'stroke-width': 1.2 }, ord);
      for (let y = 148; y < 300; y += 38) f.line(40, y, 150, y, { stroke: C.ink3, 'stroke-width': 1 }, ord);
      for (let y = 120; y < 290; y += 38) [54, 84, 114].forEach(x => f.rect(x, y, 18, 16, { fill: C.sky, stroke: 'none' }, ord));
      const cracks = f.g({ opacity: 0 }, ord);
      ['M60 150 L70 170 L64 186 L76 204', 'M128 226 L118 240 L126 256 L116 272', 'M92 112 L98 128 L90 140'].forEach(d => f.path(d, { stroke: C.ink, 'stroke-width': 1.6 }, cracks));
      /* resistant */
      const piles = f.g(); [262, 310, 358].forEach(x => f.line(x, G0, x, 352, { stroke: C.rock2, 'stroke-width': 5, 'stroke-linecap': 'butt' }, piles));
      f.rect(250, G0 - 4, 120, 6, { fill: C.rock2, stroke: 'none' }, piles);
      const iso = [262, 310, 358].map(x => f.path('', { fill: '#3d3d3d', stroke: C.ink, 'stroke-width': 1 }));
      const res = f.g();
      f.rect(250, 110, 120, 178, { fill: '#d6d3cb', stroke: C.ink, 'stroke-width': 1.2 }, res);
      [250, 310, 370].forEach(x => f.line(x, 110, x, 288, { stroke: C.slate, 'stroke-width': 3.2 }, res));
      for (let y = 110; y <= 288; y += 44.5) f.line(250, y, 370, y, { stroke: C.slate, 'stroke-width': 3.2 }, res);
      for (let y = 154.5; y < 288; y += 44.5) [[250, 310], [310, 370]].forEach(([a, b]) => { f.line(a, y, b, y + 44.5, { stroke: C.slate, 'stroke-width': 1.6 }, res); f.line(b, y, a, y + 44.5, { stroke: C.slate, 'stroke-width': 1.6 }, res); });
      const damp = f.g({}, res); f.line(0, 0, 0, 22, { stroke: C.ink, 'stroke-width': 1.2 }, damp); f.rect(-10, 22, 20, 14, { fill: C.clay, stroke: C.ink, 'stroke-width': 1 }, damp);
      f.text(95, 96, 'Ordinary', { cls: 'sm b', al: 'middle' }); f.text(310, 96, 'Resistant', { cls: 'sm b', al: 'middle' });
      f.label(310, 140, 'Counterweight', { at: [410, 110], al: 'start', d: 'a heavy weight near the top (a tuned mass damper) that swings against the sway, as in Taipei 101.' });
      f.label(370, 176, 'Steel frame', { at: [410, 160], al: 'start', d: 'a frame that bends without breaking, so the building does not collapse.' });
      f.label(340, 221, 'Cross-bracing', { at: [410, 210], al: 'start', d: 'diagonal steel braces that stiffen the frame and stop it twisting.' });
      f.label(358, 294, 'Base isolators', { at: [410, 262], al: 'start', d: 'rubber and steel bearings between the building and the ground that absorb the shaking.' });
      f.label(358, 334, 'Deep foundations', { at: [410, 336], al: 'start', d: 'foundations driven deep into the ground hold the building firmly.' });
      let A = 9;
      const TXT = {
        9: '<b>Strong shaking.</b> The ordinary building is fixed straight to the ground, so it shakes with it: the top sways most and the walls crack. Under the resistant building, <b>base isolators</b> absorb most of the shaking; its <b>steel frame</b> bends without breaking, <b>cross-bracing</b> stiffens it and the <b>counterweight</b> swings against the sway. These features save lives but are expensive.',
        4: '<b>Gentle shaking.</b> Both buildings survive, but the ordinary one still sways with the ground while the <b>base isolators</b> keep the resistant one almost still.'
      };
      f.choice({ l: 'Shaking', o: ['Gentle', 'Strong'], v: 1, on: i => { A = i ? 9 : 4; f.out(TXT[A]); if (!i) f.set(cracks, { opacity: 0 }); } });
      f.out(TXT[9]);
      const gAt = t => { const ph = t % 6, env = ph < 3.6 ? Math.sin(Math.PI * ph / 3.6) : 0; return A * env * Math.sin(2 * Math.PI * 1.8 * t); };
      f.loop((t) => {
        const g = gAt(t), lag = gAt(Math.max(0, t - 0.12)), ph = t % 6;
        grd.setAttribute('transform', `translate(${g.toFixed(2)} 0)`); piles.setAttribute('transform', `translate(${g.toFixed(2)} 0)`);
        ord.setAttribute('transform', `translate(${g.toFixed(2)} 0) translate(95 300) skewX(${(lag * 1.3).toFixed(2)}) translate(-95 -300)`);
        if (A > 5 && ph > 1.4 && ph < 3.6) f.set(cracks, { opacity: 1 });
        const rb = g * 0.12;
        res.setAttribute('transform', `translate(${rb.toFixed(2)} 0)`);
        damp.setAttribute('transform', `translate(${(310 - lag * 1.1).toFixed(1)} 118)`);
        iso.forEach((p, i) => { const x = [262, 310, 358][i]; p.setAttribute('d', `M${(x - 8 + g).toFixed(1)} ${G0} L${(x + 8 + g).toFixed(1)} ${G0} L${(x + 8 + rb).toFixed(1)} ${G0 - 12} L${(x - 8 + rb).toFixed(1)} ${G0 - 12}Z`); });
      });
    }
  });
})(window.GeoFig);
