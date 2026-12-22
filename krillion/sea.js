// Krillion: the sea behind the page, and what happens in it. One canvas, one loop, paused when the tab is hidden.
//   KrillSea.scroll(0..1, px)  the menu: how far down the page the student has scrolled is how deep the water is
//   KrillSea.plunge() -> Promise   the start of a dive, through the surface
//   KrillSea.dive(from, to, on) -> Promise   the krill swims down (metres)
//   KrillSea.meet(tier, onTitle) -> Promise  plays that rarity's moment (moments.js); a tap jumps to the name, then ends it
(function () {
  const root = document.documentElement, cv = document.getElementById('sea'), c = cv.getContext('2d');
  const C = window.KrillCreatures, M = window.KrillMoments, TAU = Math.PI * 2;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('is-lite');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, p) => a + (b - a) * p;
  const inOut = (p) => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  // water colours: metres, top of the screen, bottom of the screen
  const WATER = [[0, [43, 138, 128], [18, 88, 90]], [400, [24, 104, 104], [12, 66, 75]], [1000, [15, 74, 83], [8, 44, 56]], [2500, [9, 46, 60], [5, 26, 38]], [4500, [6, 27, 42], [4, 14, 25]], [7000, [5, 14, 28], [2, 6, 14]]];
  const LIFE = [[150, 1], [700, 2], [1600, 3], [2600, 4], [4200, 5], [9e9, 5]];                             // who drifts by in the distance, by depth
  let W = 0, H = 0, D = 1, depth = 0, menu = true, vel = 0, t = 0, last = 0, act = null, dark = 0, flash = 0, flashRgb = '255,255,255', shake = 0, alone = false, slow = 0, lean = false, rush = 0, way = 0;
  const snow = Array.from({ length: still ? 26 : 60 }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, s: Math.random() * TAU }));
  const drift = Array.from({ length: 5 }, (_, i) => ({ x: Math.random(), y: .12 + i * .18, v: (.008 + Math.random() * .012) * (i % 2 ? 1 : -1), s: .22 + Math.random() * .3 }));
  let bits = [];

  function size() {
    D = lean ? 1 : Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * D); cv.height = Math.round(H * D); for (const k in sprites) delete sprites[k]; if (still) paint();
  }
  function water(m) {
    let i = 0; while (i < WATER.length - 2 && m > WATER[i + 1][0]) i++;
    const a = WATER[i], b = WATER[i + 1], p = clamp((m - a[0]) / (b[0] - a[0]));
    return [1, 2].map((k) => `rgb(${a[k].map((v, j) => Math.round(mix(v, b[k][j], p))).join()})`);
  }
  const scale = () => Math.min(1.35, Math.max(.85, W / 620));
  const home = () => ({ x: W * .5, y: H * (menu ? .3 : W < 700 ? .74 : .72), s: scale() });

  // ---------- the rock walls at both sides, and what grows on them ----------
  const hash = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
  const rock = (y, k) => .5 + .27 * Math.sin(y * .006 + k * 2.1) + .16 * Math.sin(y * .017 + k * 5.3) + .09 * Math.sin(y * .049 + k);
  const tint = (m, up) => { let i = 0; while (i < WATER.length - 2 && m > WATER[i + 1][0]) i++; const a = WATER[i], b = WATER[i + 1], p = clamp((m - a[0]) / (b[0] - a[0])); return a[2].map((v, j) => Math.round(mix(v, b[2][j], p) * up)).join(); };
  function plant(i, side, x, y, s, col) {              // kelp near the surface, coral lower down, small lights in the dark
    const h = hash(i), dir = side ? -1 : 1, sway = Math.sin(t * .9 + i) * 7; c.save(); c.translate(x, y); c.scale(s * dir, s); c.strokeStyle = c.fillStyle = `rgb(${col})`; c.lineCap = 'round';
    if (depth < 750) for (let k = 0; k < 3; k++) { const l = 90 + k * 34 + h * 50, u = 16 + k * 15; c.lineWidth = 6 - k; c.beginPath(); c.moveTo(-8, k * 7); c.bezierCurveTo(u, -l * .3, u + sway, -l * .6, u + 5 + sway * 2, -l); c.stroke(); for (let q = .3; q < 1; q += .17) { c.beginPath(); c.ellipse(u + sway * q * 2 + 7, -l * q, 9, 3.6, -.7, 0, TAU); c.fill(); } }
    else if (depth < 2000) for (let k = -2; k < 3; k++) { c.lineWidth = 7; c.beginPath(); c.moveTo(-10, k * 3); c.quadraticCurveTo(14, k * 9, 40 + h * 18 - Math.abs(k) * 6, k * 21 + sway * .3); c.moveTo(20, k * 12); c.lineTo(34, k * 12 - 14); c.stroke(); }
    else for (let k = 0; k < 4; k++) { const u = 12 + k * 13 + sway * .2, v = -16 + ((k * 23 + h * 40) % 40), rgb = ['181,164,255', '143,212,136', '255,215,94', '122,184,242'][(i + k) & 3], a = .55 + .35 * Math.sin(t * 1.4 + k * 2 + i); c.lineWidth = 2.5; c.beginPath(); c.moveTo(-10, v * .6); c.quadraticCurveTo(u * .5, v * .7, u, v); c.stroke(); c.fillStyle = `rgba(${rgb},${a * .22})`; c.beginPath(); c.arc(u, v, 10, 0, TAU); c.fill(); c.fillStyle = `rgba(${rgb},${a})`; c.beginPath(); c.arc(u, v, 3.4, 0, TAU); c.fill(); }
    c.restore();
  }
  function walls() {
    const room = Math.max(0, (W - (menu ? 1060 : 690)) / 2), wide = Math.min(330, Math.max(W < 700 ? 24 : 46, room * .8)), at = menu ? way : way * 1.15;
    for (const [k, far, up] of [[0, .55, .82], [1, 1, .56]]) {
      const off = at * far, col = tint(depth, up); if (k) for (let i = Math.floor((off - 60) / 210); i <= (off + H + 170) / 210; i++) { const side = i & 1, y = i * 210 - off + hash(i) * 60, w = wide * rock(y + off, side + 2) * .8; plant(i, side, side ? W - w : w, y, Math.min(1.25, Math.max(.55, wide / 150)), tint(depth, .74)); }
      c.fillStyle = `rgb(${col})`;
      for (const side of [0, 1]) { c.beginPath(); c.moveTo(side ? W : 0, -20); for (let y = -20; y <= H + 24; y += 22) { const w = wide * rock(y + off, side + k * 2) * (k ? .8 : 1.25); c.lineTo(side ? W - w : w, y); } c.lineTo(side ? W : 0, H + 24); c.closePath(); c.fill(); }
    }
  }

  // ---------- drawing kit ----------
  const sprites = {}, glows = {}, buf = document.createElement('canvas'), bx = buf.getContext('2d'), buf2 = document.createElement('canvas'), by = buf2.getContext('2d');
  function sprite(kind, frame) {                     // a small creature drawn once per swimming pose, for shoals
    const key = kind + ':' + frame; if (sprites[key]) return sprites[key];
    const s = document.createElement('canvas'), px = Math.round(130 * .62 * D); s.width = s.height = px; const x = s.getContext('2d'); x.scale(px / 130, px / 130); x.translate(65, 65);
    if (kind === 'gold') C.krill(x, frame / 4 * TAU / 4.2, true); else C.draw(x, kind, frame / 4 * TAU / 9); return (sprites[key] = s);
  }
  function glowOf(rgb) {
    if (glows[rgb]) return glows[rgb]; const s = document.createElement('canvas'); s.width = s.height = 128; const x = s.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [p, a] of [[0, 1], [.2, .62], [.45, .24], [.75, .06], [1, 0]]) g.addColorStop(p, `rgba(${rgb},${a})`); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return (glows[rgb] = s);
  }
  let base = 1;                                       // the opacity a moment has asked for
  function creature(tier, x, y, s, rot = 0, flip = false, time = t) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * (flip ? -1 : 1), s); C.draw(c, tier, time); c.restore(); }
  function warped(draw, x, y, s, { amp = 3, rate = 5, rot = 0, flip = false }) {   // drawn to one side, then laid down in strips that ripple, so the body bends as it swims
    const px = Math.max(8, Math.round(200 * s * D)); if (buf.width !== px) { buf.width = buf.height = px; } else { bx.setTransform(1, 0, 0, 1, 0, 0); bx.clearRect(0, 0, px, px); }
    bx.setTransform(px / 200, 0, 0, px / 200, px / 2, px / 2); C.flat = true; draw(bx); C.flat = false;
    if (buf2.width !== px) buf2.width = buf2.height = px; else by.clearRect(0, 0, px, px); const n = Math.min(60, Math.ceil(px / 6)), k = px / 200;
    for (let i = 0; i < n; i++) { const u = i / n, x0 = Math.floor(u * px), w = Math.floor((i + 1) / n * px) - x0; by.drawImage(buf, x0, 0, w, px, x0, Math.sin(t * rate + u * 5) * amp * k * Math.pow(1 - u, 1.4), w, px); }
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * (flip ? -1 : 1), s); c.drawImage(buf2, -100, -100, 200, 200); c.restore();
  }
  const E = {
    c, clamp, get W() { return W; }, get H() { return H; }, get t() { return t; }, get S() { return scale(); }, get x() { return W * .5; }, get y() { return H * (W < 700 ? .6 : .62); },
    many: (n) => Math.round(lean ? n * .5 : W < 700 ? n * .8 : n),
    alpha(a) { base = clamp(a); c.globalAlpha = base; }, creature, quake(n) { shake = Math.max(shake, n); }, flash(a, rgb) { flash = a; flashRgb = rgb; }, crown: () => C.crown(c),
    glow(x, y, r, rgb, a) { if (a <= .004 || r < 1) return; c.globalAlpha = Math.min(1, a); c.drawImage(glowOf(rgb), x - r, y - r, r * 2, r * 2); c.globalAlpha = base; },
    dot(x, y, r, col) { if (r <= 0) return; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }, ring,
    star(x, y, r, rgb, a, rot = 0) { if (r <= .5) return; c.save(); c.translate(x, y); c.rotate(rot * .3); c.fillStyle = `rgba(${rgb},${clamp(a)})`; c.beginPath(); for (let i = 0; i < 8; i++) { const q = i / 8 * TAU, l = i % 2 ? r * .16 : r; c.lineTo(Math.cos(q) * l, Math.sin(q) * l); } c.fill(); c.restore(); },
    sprite(kind, x, y, s, rot, flip, i) { const im = sprite(kind, (Math.floor(t * 14) + i) % 4); c.save(); c.translate(x, y); c.rotate(rot); if (flip) c.scale(1, kind === 'gold' ? 1 : -1); if (flip && kind === 'gold') c.scale(-1, 1); c.drawImage(im, -65 * s, -65 * s, 130 * s, 130 * s); c.restore(); },
    krill(x, y, s, rot = 0, flip = false) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * (flip ? -1 : 1), s); C.krill(c, t, false); c.restore(); },
    swim: (tier, x, y, s, o = {}) => warped((k) => C.draw(k, tier, o.time ?? t), x, y, s, o), swimGold: (x, y, s, rot) => warped((k) => C.krill(k, t, true), x, y, Math.max(.05, s), { amp: 2.4, rate: 4, rot }),
    burst, bubble(x, y) { bits.push({ x, y, vx: (Math.random() - .5) * 30, vy: -60 - Math.random() * 90, r: 2 + Math.random() * 5, life: 1, fade: .7, rgb: '223,241,230', kind: 'bubble', a: 0 }); },
    slice(off, ang, line) {                            // the picture cut along a line, the two halves pushed apart
      const far = W + H, dx = Math.cos(ang) * off, dy = Math.sin(ang) * off; bx.setTransform(1, 0, 0, 1, 0, 0); if (buf.width !== cv.width || buf.height !== cv.height) { buf.width = cv.width; buf.height = cv.height; } bx.drawImage(cv, 0, 0);
      for (const m of [-1, 1]) { c.save(); c.translate(W / 2, H * .55); c.rotate(ang); c.beginPath(); c.rect(-far, m < 0 ? -far : 0, far * 2, far); c.clip(); c.rotate(-ang); c.translate(-W / 2 + dx * m, -H * .55 + dy * m); c.drawImage(buf, 0, 0, W, H); c.restore(); }
      c.save(); c.translate(W / 2, H * .55); c.rotate(ang); c.fillStyle = `rgba(255,255,255,${line})`; c.beginPath(); c.moveTo(-far / 2, 0); c.lineTo(0, -4 * line - 1); c.lineTo(far / 2, 0); c.lineTo(0, 4 * line + 1); c.fill(); c.restore();
    },
    once(name, at) { if (!act || act.s < at || act.o[name]) return false; act.o[name] = 1; return act.s - at < .3; },
    cue(name, i) { window.KrillSea.oncue?.(name, i); },
  };
  function burst(x, y, kind, n, power, rgb) {
    if (still) return; if (lean) n = Math.ceil(n * .5);
    for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (.25 + Math.random()) * power; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * .15, r: 1.5 + Math.random() * 3.8, life: 1, fade: .4 + Math.random() * .6, rgb, kind, a }); }
  }
  function ring(x, y, r, rgb, a, w) { c.strokeStyle = `rgba(${rgb},${a})`; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }

  function marks() {                                  // depth lines rush past on the way down, with the name of each new zone
    const a = clamp((vel - 60) / 260); if (a <= 0) return; const k = home(), px = 1.15; c.textBaseline = 'middle';
    for (let m = Math.max(100, Math.floor((depth - k.y / px) / 100) * 100); m < depth + (H - k.y) / px; m += 100) {
      const y = k.y + (m - depth) * px, z = window.KrillZones?.find((z) => z[0] === m && m), n = z ? clamp((y - H * .36) / 80) * .9 : .3; c.fillStyle = `rgba(228,238,178,${n * a})`; c.fillRect(0, y, z ? W : m % 500 ? 16 : 34, z ? 2 : 1.5);
      if (z && y < H * .36) continue; if (z) { c.font = `400 ${Math.min(54, W * .11)}px Anton, Impact, sans-serif`; c.textAlign = 'center'; c.fillText(z[1].toUpperCase(), W / 2, y - 40); } else if (m % 500 === 0) { c.font = '700 13px system-ui, sans-serif'; c.textAlign = 'left'; c.fillText(m.toLocaleString('en-GB') + ' m', 42, y); }
    }
  }
  function paint(dt = 0) {
    c.setTransform(D, 0, 0, D, 0, 0); c.globalAlpha = 1;
    const [a, b] = water(depth), g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (shake > .3) { c.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake *= Math.pow(.004, dt); }
    const sun = clamp(1 - depth / 700);
    if (sun > 0) {                                                                                          // light from the surface
      for (let i = 0; i < 6; i++) { const x = W * (.08 + i * .18) + Math.sin(t * .22 + i * 1.7) * 34, w = 34 + (i % 3) * 24, l = H * (.75 + (i % 2) * .2); const r = c.createLinearGradient(0, 0, 0, l); r.addColorStop(0, `rgba(228,238,178,${.17 * sun})`); r.addColorStop(1, 'rgba(228,238,178,0)'); c.fillStyle = r; c.beginPath(); c.moveTo(x, -10); c.lineTo(x + w, -10); c.lineTo(x + w * 2.2 - 120, l); c.lineTo(x - w - 120, l); c.fill(); }
    }
    if (!act) { const who = LIFE.find((l) => depth < l[0])[1]; for (const f of drift) { f.x += f.v * dt; f.y -= vel * .0004 * f.s * dt; if (f.y < -.15) { f.y = 1.15; f.x = Math.random(); } if (f.x > 1.15) f.x = -.15; if (f.x < -.15) f.x = 1.15; c.globalAlpha = .1 + f.s * .3; C.flat = true; creature(who, f.x * W, f.y * H, f.s * scale(), 0, f.v < 0, t * .7 + f.s * 40); C.flat = false; } }
    walls();
    for (const s of snow) {                                                                                 // drifting specks: they rush up as the krill dives
      s.y -= (vel * .00062 * s.z + .012 * s.z) * dt; if (s.y < -.12) { s.y = 1.05; s.x = Math.random(); }
      const x = (s.x + Math.sin(t * .3 + s.s) * .012) * W, y = s.y * H, streak = Math.min(150, vel * .05 * s.z);
      c.globalAlpha = .16 + s.z * .3; c.strokeStyle = '#dff1e6'; c.lineWidth = s.z * 2.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + streak + .1); c.stroke();
    }
    c.globalAlpha = 1; marks();
    if (act) { act.s += dt; dark = M[act.tier].dark(act.s); } else dark += -dark * Math.min(1, dt * 6);
    if (dark > .01) { c.fillStyle = `rgba(2,5,12,${dark})`; c.fillRect(-20, -20, W + 40, H + 40); }
    if (act) {
      base = 1; if (!act.told && act.s >= M[act.tier].title) { act.told = true; act.onTitle?.(); } M[act.tier].draw(E, act.s, act.o); base = 1; c.globalAlpha = 1;
    } else if (!menu && !alone) {
      const k = home(); c.save(); c.translate(k.x + Math.sin(t * .8) * 6, k.y + Math.sin(t * 1.6) * 5); c.rotate(clamp(vel / 1300) * 1.15 + Math.sin(t * 1.2) * .05); c.scale(k.s, k.s); C.krill(c, t, false, 1 + vel / 900); c.restore();
      if (vel > 60 && Math.random() < dt * 60) bits.push({ x: k.x + (Math.random() - .5) * 40, y: k.y - 20, vx: (Math.random() - .5) * 40, vy: -160 - Math.random() * 260, r: 2 + Math.random() * 6, life: 1, fade: .9, rgb: '223,241,230', kind: 'bubble' });
    }
    bits = bits.filter((q) => q.life > 0);
    for (const q of bits) {
      q.life -= dt * q.fade; q.x += q.vx * dt; q.y += q.vy * dt; if (q.kind !== 'bubble') { q.vx *= 1 - 1.6 * dt; q.vy = q.vy * (1 - 1.6 * dt) + 26 * dt; }
      const al = clamp(q.life * 1.6);
      if (q.kind === 'spark') { const r = q.r * (1.2 + .8 * Math.sin(t * 9 + q.a)); c.fillStyle = `rgba(${q.rgb},${al})`; c.beginPath(); const u = r * .3; c.moveTo(q.x, q.y - r * 2); c.lineTo(q.x + u, q.y - u); c.lineTo(q.x + r * 2, q.y); c.lineTo(q.x + u, q.y + u); c.lineTo(q.x, q.y + r * 2); c.lineTo(q.x - u, q.y + u); c.lineTo(q.x - r * 2, q.y); c.lineTo(q.x - u, q.y - u); c.fill(); if (!lean) { base = 1; E.glow(q.x, q.y, r * 4, q.rgb, al * .45); } }
      else ring(q.x, q.y, q.r, q.rgb, al * .8, 1.4);
    }
    if (flash > .01) { c.fillStyle = `rgba(${flashRgb},${flash})`; c.fillRect(-40, -40, W + 80, H + 80); flash -= dt * 1.5; }
    if (act && act.s >= M[act.tier].d) finish();
  }
  function finish() { const a = act; act = null; shake = 0; if (!a.told) a.onTitle?.(); a.done(); }
  function hurry(e) {                                 // a tap jumps to the name, and another ends the moment
    if (!act || act.s < .35 || (e.type === 'keydown' && !['Enter', ' ', 'Escape'].includes(e.key))) return;
    e.preventDefault(); if (!act.told) act.s = M[act.tier].title; else if (act.s > M[act.tier].title + .4) finish();
  }
  addEventListener('pointerdown', hurry, { passive: false }); addEventListener('keydown', hurry);

  let raf = 0;
  function loop(now) {
    raf = 0; const real = (now - last) / 1000 || 0, dt = Math.min(.1, real); last = now; t += dt;
    if (!lean && real < .3) { slow = mix(slow, real, .04); if (slow > .034) { lean = true; size(); } }        // a phone that can't keep up gets half the fish and fewer pixels
    if (dive) stepDive(now); else if (rush) { vel = rush; rush *= Math.pow(.09, dt); if (rush < 40) rush = vel = 0; } if (!menu) way += vel * dt; paint(dt); go();
  }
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
    still, oncue: null,
    hideKrill(v) { alone = v; if (still) paint(); },
    scroll(p, y) { menu = true; depth = p * 6600; way = y * .45; if (still) paint(); },
    at(m) { menu = false; alone = false; depth = way = m; vel = rush = 0; act = null; dive = null; bits = []; flash = 0; if (still) paint(); },
    dive(from, to, on) {
      if (still || document.hidden) { depth = to; on(to); paint(); return Promise.resolve(); }
      pd = from; pt = 0; menu = false; return new Promise((done) => { dive = { from, to, on, done, t0: performance.now(), ms: 900 + (to - from) * 1.3 }; go(); });
    },
    meet(tier, onTitle) {
      if (still) { paint(); const k = home(); creature(tier, k.x, k.y - 96, k.s * 1.4); onTitle?.(); return new Promise((d) => setTimeout(d, 1600)); }
      return new Promise((done) => { act = { tier, s: 0, o: {}, done, onTitle }; go(); });
    },
    plunge() {                                        // through the surface: bubbles, and the water rushing up
      alone = false; if (still) { paint(); return Promise.resolve(); } const k = home(); rush = 1500; for (let i = 0; i < 46; i++) bits.push({ x: k.x + (Math.random() - .5) * Math.min(W, 460), y: k.y - 40 + Math.random() * 160, vx: (Math.random() - .5) * 60, vy: -260 - Math.random() * 520, r: 2 + Math.random() * 11, life: 1, fade: .6, rgb: '223,241,230', kind: 'bubble', a: 0 });
      go(); return new Promise((d) => setTimeout(d, 950));
    },
    // a small still picture of a creature, for the lists
    icon(canvas, tier, px) { const d = Math.min(devicePixelRatio || 1, 2), x = canvas.getContext('2d'); canvas.width = px * d; canvas.height = px * d; x.scale(d, d); x.translate(px / 2, px / 2); const s = px / [0, 100, 104, 128, 138, 112, 150, 140, 128][tier]; x.scale(s, s); x.translate([0, 0, -4, -4, -14, -2, -4, -4, -4][tier], [0, 0, 0, -4, 0, 2, 0, 4, 8][tier]); C.flat = true; C.draw(x, tier, 1.3); C.flat = false; },
  };
})();
