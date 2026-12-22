// Krillion: the sea behind the page, and what happens in it. One canvas, one loop, paused when the tab is hidden.
//   KrillSea.scroll(0..1)  the menu: how far down the page the student has scrolled is how deep the water is
//   KrillSea.dive(from, to) -> Promise   the krill swims down (metres)
//   KrillSea.meet(tier) -> Promise        the creature for that rarity arrives; the rarer, the bigger the moment
(function () {
  const root = document.documentElement, cv = document.getElementById('sea'), c = cv.getContext('2d');
  const C = window.KrillCreatures, TAU = Math.PI * 2;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('is-lite');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, p) => a + (b - a) * p;
  const inOut = (p) => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2), out = (p) => 1 - Math.pow(1 - p, 3);
  const back = (p) => 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
  // water colours: metres, top of the screen, bottom of the screen
  const WATER = [[0, [43, 138, 128], [18, 88, 90]], [400, [24, 104, 104], [12, 66, 75]], [1000, [15, 74, 83], [8, 44, 56]], [2500, [9, 46, 60], [5, 26, 38]], [4500, [6, 27, 42], [4, 14, 25]], [7000, [5, 14, 28], [2, 6, 14]]];
  const TINT = [null, '191,232,178', '190,226,236', '134,196,126', '110,170,230', '165,145,255', '240,120,155', '255,160,85', '255,215,94'];
  let W = 0, H = 0, D = 1, depth = 0, menu = true, vel = 0, t = 0, last = 0, act = null, dark = 0, flash = 0, flashRgb = '255,255,255';
  const snow = Array.from({ length: still ? 26 : 54 }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, s: Math.random() * TAU }));
  let bits = [];

  function size() {
    D = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * D); cv.height = Math.round(H * D); if (still) paint();
  }
  function water(m) {
    let i = 0; while (i < WATER.length - 2 && m > WATER[i + 1][0]) i++;
    const a = WATER[i], b = WATER[i + 1], p = clamp((m - a[0]) / (b[0] - a[0]));
    return [1, 2].map((k) => `rgb(${a[k].map((v, j) => Math.round(mix(v, b[k][j], p))).join()})`);
  }
  const home = () => ({ x: W * .5, y: H * (menu ? .3 : W < 700 ? .74 : .72), s: Math.min(1.35, Math.max(.85, W / 620)) });

  function creature(tier, x, y, s, rot = 0, flip = 1, time = t) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * flip, s); C.draw(c, tier, time); c.restore(); }
  function burst(x, y, rgb, n, power, kind) {
    if (still) return;
    for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (0.3 + Math.random()) * power; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * .15, r: 1.5 + Math.random() * 3.5, life: 1, fade: .5 + Math.random() * .7, rgb, kind, a }); }
  }
  function ring(x, y, r, rgb, a, w) { c.strokeStyle = `rgba(${rgb},${a})`; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }

  // ---------- what each creature does: p runs 0 to 1 ----------
  const MEET = [null,
    { d: 1.5, draw(p, k) { c.globalAlpha = Math.sin(p * Math.PI); creature(1, k.x, k.y - 78, k.s * 1.15); c.globalAlpha = 1; } },
    { d: 1.8, draw(p, k) { for (let i = 0; i < 11; i++) { const lag = (i % 4) * .07 + (i > 5 ? .05 : 0), x = mix(-160, W + 200, clamp((p * 1.25 - lag))), y = k.y - 90 + ((i * 37) % 120) - 40 + Math.sin(t * 3 + i) * 6; creature(2, x, y, k.s * (.5 + (i % 3) * .12), 0, 1, t + i * .3); } } },
    { d: 2.3, draw(p, k) { const x = mix(W + 120, -140, inOut(p) * .5 + p * .5); creature(3, x, k.y - 92 + Math.sin(p * 5) * 18, k.s * 1.35, Math.sin(p * 5 + 1) * .12, -1); } },
    { d: 1.9, draw(p, k, o) {
      const q = p < .45 ? out(p / .45) * .52 : mix(.52, 1.25, Math.pow((p - .45) / .55, 3)), x = mix(-190, W + 60, q);
      if (p < .42 || p > .62) for (let i = 0; i < 7; i++) { c.strokeStyle = `rgba(207,226,241,${.28 - i * .03})`; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 80 - i * 16, k.y - 120 + i * 12); c.lineTo(x - 210 - i * 26, k.y - 120 + i * 12); c.stroke(); }
      creature(4, x, k.y - 90, k.s * 1.5); if (!o.a && p > .4) { o.a = 1; burst(x + 80, k.y - 90, TINT[4], 22, 190); } } },
    { d: 2.5, dark: .55, draw(p, k, o) {
      const a = clamp(p * 4) * clamp((1 - p) * 5);
      for (let i = 0; i < 6; i++) { const on = clamp((p - .1 - i * .07) * 9); c.globalAlpha = a * on; const an = i / 6 * TAU + t * .35, r = Math.min(W * .36, 170); creature(5, k.x + Math.cos(an) * r, k.y - 86 + Math.sin(an) * 74, k.s * (.5 + .16 * Math.sin(an)), 0, Math.sin(an) > 0 ? -1 : 1, t + i); }
      c.globalAlpha = a; creature(5, k.x, k.y - 92, k.s * 1.3 * back(clamp(p * 3))); c.globalAlpha = 1; if (!o.a && p > .3) { o.a = 1; burst(k.x, k.y - 92, TINT[5], 34, 200, 'spark'); } } },
    { d: 2.8, dark: .5, draw(p, k, o) {
      const y = p < .5 ? mix(H + 260, k.y - 66, back(clamp(p / .45))) : mix(k.y - 66, -420, Math.pow((p - .5) / .5, 2.4));
      if (!o.a && p > .3) { o.a = 1; quake(9); burst(k.x, k.y - 40, TINT[6], 44, 260); }
      if (p > .55) for (let i = 0; i < 9; i++) { const q = (p - .55) / .45; C.halo(c, k.x + Math.sin(i * 2.4) * 80 * q, k.y - 30 + Math.cos(i * 1.7) * 60 * q, 50 + 90 * q, '20,8,26', .5 * (1 - q)); }
      creature(6, k.x, y, k.s * 2.1, -Math.PI / 2 + Math.sin(t * 2) * .06); } },
    { d: 3.2, dark: .94, draw(p, k, o) {
      const s = k.s * 2.5, cx = k.x - 20 * k.s, cy = k.y - 84, lx = cx + 56 * s, ly = cy - 36 * s;
      if (p < .42) { const q = clamp(p / .16); C.halo(c, mix(k.x, lx, .55), ly + 60, 90 * q, '255,214,130', .6 * q); c.fillStyle = '#fff1be'; c.beginPath(); c.arc(mix(k.x, lx, .55) + Math.sin(t * 2) * 6, ly + 60 + Math.cos(t * 2.4) * 5, 6.5 * q, 0, TAU); c.fill(); return; }
      if (!o.a) { o.a = 1; quake(14); flash = .5; flashRgb = '255,190,110'; burst(k.x, cy, TINT[7], 60, 330, 'spark'); }
      const q = clamp((p - .42) / .14), e = clamp((1 - p) * 6); c.globalAlpha = e; creature(7, cx, cy, s * mix(.55, 1, back(q))); c.globalAlpha = 1; } },
    { d: 4.4, dark: .72, draw(p, k, o) {
      const cy = k.y - 104 + (W < 700 ? 62 : 20), e = clamp((1 - p) * 5);
      c.save(); c.translate(k.x, cy); c.rotate(t * .22); const rays = clamp((p - .3) * 5) * e;            // slow golden rays
      for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); const g = c.createLinearGradient(0, 0, 0, -Math.max(W, H) * .7); g.addColorStop(0, `rgba(255,215,94,${.3 * rays})`); g.addColorStop(1, 'rgba(255,215,94,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(-46, -H * .7); c.lineTo(46, -H * .7); c.fill(); } c.restore();
      for (let i = 0; i < 34; i++) {                                                                        // the swarm spirals in, then circles
        const q = out(clamp(p * 2.6 - i * .012)), r = mix(Math.max(W, H) * .8, 96 * k.s + (i % 4) * 25, q), a = i * 2.399 + t * (1.1 - q * .4) + (1 - q) * 5;
        c.globalAlpha = e * clamp(q * 2); c.save(); c.translate(k.x + Math.cos(a) * r, cy + Math.sin(a) * r * .72); c.scale(.24 * k.s, .24 * k.s); c.rotate(a + Math.PI / 2); C.krill(c, t + i, true); c.restore();
      }
      if (!o.a && p > .3) { o.a = 1; quake(12); flash = .75; flashRgb = '255,232,150'; burst(k.x, cy, TINT[8], 120, 430, 'spark'); }
      if (!o.b && p > .5) { o.b = 1; burst(k.x, cy, '255,255,255', 40, 300, 'spark'); burst(k.x, cy, '255,157,114', 60, 360, 'spark'); }
      if (p > .3) { c.globalAlpha = e; creature(8, k.x, cy, k.s * 1.75 * back(clamp((p - .3) * 5)), Math.sin(t * 1.4) * .05); const q = clamp((p - .3) * 2.2); if (q < 1) ring(k.x, cy, q * Math.max(W, H) * .6, TINT[8], (1 - q) * .8, 7 * (1 - q) + 1); }
      c.globalAlpha = 1; } },
  ];
  let shake = 0, alone = false;
  function quake(n) { shake = still ? 0 : n; }

  function paint(dt = 0) {
    c.setTransform(D, 0, 0, D, 0, 0);
    const [a, b] = water(depth), g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (shake > .3) { c.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake *= .92; }
    const sun = clamp(1 - depth / 700);
    if (sun > 0) {                                                                                          // light from the surface
      for (let i = 0; i < 6; i++) { const x = W * (.08 + i * .18) + Math.sin(t * .22 + i * 1.7) * 34, w = 34 + (i % 3) * 24, l = H * (.75 + (i % 2) * .2); const r = c.createLinearGradient(0, 0, 0, l); r.addColorStop(0, `rgba(228,238,178,${.17 * sun})`); r.addColorStop(1, 'rgba(228,238,178,0)'); c.fillStyle = r; c.beginPath(); c.moveTo(x, -10); c.lineTo(x + w, -10); c.lineTo(x + w * 2.2 - 120, l); c.lineTo(x - w - 120, l); c.fill(); }
    }
    for (const s of snow) {                                                                                 // drifting specks: they rush up as the krill dives
      s.y -= (vel * .00042 * s.z + .012 * s.z) * dt * 1; if (s.y < -.03) { s.y = 1.03; s.x = Math.random(); }
      const x = (s.x + Math.sin(t * .3 + s.s) * .012) * W, y = s.y * H, streak = Math.min(90, vel * .028 * s.z);
      c.globalAlpha = .16 + s.z * .3; c.strokeStyle = '#dff1e6'; c.lineWidth = s.z * 2.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + streak + .1); c.stroke();
    }
    c.globalAlpha = 1;
    dark += ((act && MEET[act.tier].dark || 0) * (act && act.p < .86 ? 1 : 0) - dark) * Math.min(1, dt * 6);
    if (dark > .01) { c.fillStyle = `rgba(2,5,12,${dark})`; c.fillRect(-20, -20, W + 40, H + 40); }
    if (!menu) {
      const k = home(), big = act && act.tier === 8;
      if (act) { act.p = Math.min(1, act.p + dt / MEET[act.tier].d); MEET[act.tier].draw(act.p, k, act); }
      if (!alone && !big && !(act && act.tier === 7)) { c.save(); c.translate(k.x + Math.sin(t * .8) * 6, k.y + Math.sin(t * 1.6) * 5); c.rotate(clamp(vel / 1500) * 1.15 + Math.sin(t * 1.2) * .05); c.scale(k.s, k.s); C.krill(c, t, false, 1 + vel / 900); c.restore(); }
      if (vel > 60 && Math.random() < dt * 40) bits.push({ x: k.x + (Math.random() - .5) * 40, y: k.y - 20, vx: (Math.random() - .5) * 30, vy: -120 - Math.random() * 160, r: 2 + Math.random() * 5, life: 1, fade: .9, rgb: '223,241,230', kind: 'bubble' });
    }
    bits = bits.filter((q) => q.life > 0);
    for (const q of bits) {
      q.life -= dt * q.fade; q.x += q.vx * dt; q.y += q.vy * dt; if (q.kind !== 'bubble') { q.vx *= 1 - 1.6 * dt; q.vy = q.vy * (1 - 1.6 * dt) + 26 * dt; }
      const al = clamp(q.life * 1.6);
      if (q.kind === 'spark') { const r = q.r * (1.2 + .8 * Math.sin(t * 9 + q.a)); c.fillStyle = `rgba(${q.rgb},${al})`; c.beginPath(); c.moveTo(q.x, q.y - r * 2); c.lineTo(q.x + r * .5, q.y - r * .5); c.lineTo(q.x + r * 2, q.y); c.lineTo(q.x + r * .5, q.y + r * .5); c.lineTo(q.x, q.y + r * 2); c.lineTo(q.x - r * .5, q.y + r * .5); c.lineTo(q.x - r * 2, q.y); c.lineTo(q.x - r * .5, q.y - r * .5); c.fill(); }
      else ring(q.x, q.y, q.r, q.rgb, al * .8, 1.4);
    }
    if (flash > .01) { c.fillStyle = `rgba(${flashRgb},${flash})`; c.fillRect(-20, -20, W + 40, H + 40); flash -= dt * 1.5; }
    if (act && act.p >= 1) { const d = act.done; act = null; d(); }
  }
  let raf = 0;
  function loop(now) { raf = 0; const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; t += dt; if (dive) stepDive(now); paint(dt); go(); }
  function go() { if (!raf && !still && !document.hidden) raf = requestAnimationFrame(loop); }
  let dive = null;
  function stepDive(now) {
    const p = clamp((now - dive.t0) / dive.ms), d = mix(dive.from, dive.to, inOut(p)); vel = dt0(d); depth = d; dive.on(d);
    if (p >= 1) { const done = dive.done; dive = null; vel = 0; done(); }
  }
  let pd = 0, pt = 0; function dt0(d) { const n = performance.now(), v = pt ? (d - pd) / Math.max(1, n - pt) * 1000 : 0; pd = d; pt = n; return Math.max(0, Math.min(1600, v)); }
  addEventListener('resize', size); document.addEventListener('visibilitychange', () => { last = performance.now(); go(); });
  size(); go();

  window.KrillSea = {
    still, tint: TINT,
    hideKrill(v) { alone = v; if (still) paint(); },
    scroll(p) { menu = true; depth = p * 6600; if (still) paint(); },
    at(m) { menu = false; alone = false; depth = m; vel = 0; act = null; if (still) paint(); },
    dive(from, to, on) {
      if (still || document.hidden) { depth = to; on(to); paint(); return Promise.resolve(); }
      pd = from; pt = 0; menu = false; return new Promise((done) => { dive = { from, to, on, done, t0: performance.now(), ms: 700 + (to - from) * .9 }; go(); });
    },
    meet(tier) {
      if (still) { paint(); const k = home(); creature(tier, k.x, k.y - 96, k.s * 1.4); return Promise.resolve(); }
      return new Promise((done) => { act = { tier, p: 0, done }; go(); });
    },
    // a small still picture of a creature, for the lists
    icon(canvas, tier, px) { const d = Math.min(devicePixelRatio || 1, 2), x = canvas.getContext('2d'); canvas.width = px * d; canvas.height = px * d; x.scale(d, d); x.translate(px / 2, px / 2); const s = px / [0, 100, 104, 128, 138, 112, 150, 140, 128][tier]; x.scale(s, s); x.translate([0, 0, -4, -4, -14, -2, -4, -4, -4][tier], [0, 0, 0, -4, 0, 2, 0, 4, 8][tier]); C.flat = true; C.draw(x, tier, 1.3); C.flat = false; },
  };
})();
