// Fresh Squeeze: the big screen's show. One canvas, one scene for each game (scenes.js), and what they share: particles,
// shake, a camera that punches in, a moment of stillness on impact, slow motion, juice on the lens, and sound on the beat.
//   const s = new SqueezeStage.Stage(canvas, 'boss', { clear: false, side: 300 }); s.set(state); s.event(e); s.close();
// `state` is { players: [{id, name, pip, score}] best first, all: how many, boss: {hp, max, up}, down }; an event is one of engine.js's show3.
// It draws only while the page is seen, and lowers its own sharpness and the number of drops when frames come slowly.
(function (root) {
  const { TAU, dot, INK } = root.SqueezeThings, rnd = (a, b) => a + Math.random() * (b - a), clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k;
  const E = { out: t => 1 - (1 - t) ** 3, in: t => t * t * t, io: t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2, spring: t => t <= 0 ? 0 : t >= 1 ? 1 : 2 ** (-9 * t) * Math.sin((t * 9 - .75) * TAU / 3) + 1 };
  const part = (t, a, b) => clamp((t - a) / (b - a)), bez = (a, b, c, t) => ({ x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * b.x + t * t * c.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * b.y + t * t * c.y });
  // a Pip as a picture: drawn once, then stamped
  const pics = {}; function pic(id, mood = '') { const k = id + mood; if (pics[k]) return pics[k]; const c = pics[k] = document.createElement('canvas'), im = new Image(); c.width = c.height = 200; im.onload = () => c.getContext('2d').drawImage(im, 0, 0, 200, 200); im.src = 'data:image/svg+xml,' + encodeURIComponent(root.Pips.pip(id, mood).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" ')); return c; }
  /** x is the middle, y the feet */
  function pip(g, id, x, y, size, mood = '', sq = 0, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(1 + sq * .5, 1 - sq); g.drawImage(pic(id, mood), -size / 2, -size * .94, size, size); g.restore(); }
  function text(g, s, x, y, size, f = '#fff', { edge = INK, w = size * .2, align = 'center', font = 'Anton,Impact,sans-serif' } = {}) { g.font = `400 ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; if (edge) { g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = edge; g.strokeText(s, x, y); } g.fillStyle = f; g.fillText(s, x, y); }
  function tag(g, s, x, y, size = 24) { g.font = `800 ${size}px ui-rounded,system-ui,sans-serif`; const w = g.measureText(s).width + size; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x - w / 2, y - size * .8, w, size * 1.6, size * .5); g.fill(); g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 1); }
  /** a spring that wobbles back to rest: hit it with `v` */
  class Spring { constructor(k = 180, d = 9, x = 0) { this.k = k; this.d = d; this.x = this.to = x; this.v = 0; } step(dt) { this.v += ((this.to - this.x) * this.k - this.v * this.d) * dt; this.x += this.v * dt; } }

  // ---------- sound: noise and sweeps, only when the student has turned sound on ----------
  let ac, noise; const FX = {
    whoosh: [['n', 0, .5, 500, 2600, .16]], launch: [['n', 0, .8, 200, 3200, .2], ['s', 0, .6, 120, 520, .06]], boom: [['n', 0, .7, 1400, 60, .42], ['o', 0, .6, 130, 32, .4]], mega: [['n', 0, 1.5, 2400, 40, .5], ['o', 0, 1.2, 110, 24, .5]], splat: [['n', 0, .16, 2600, 300, .3], ['o', 0, .12, 240, 70, .22]], pop: [['o', 0, .09, 420, 900, .16]],
    pour: [['n', 0, 1.1, 700, 1500, .12]], ice: [['s', 0, .5, 1800, 3400, .05], ['s', .08, .5, 2400, 4200, .04]], coin: [['s', 0, .09, 1320, 1320, .06], ['s', .07, .2, 1760, 1760, .06]], charge: [['s', 0, .8, 90, 420, .07]], crack: [['n', 0, .09, 5200, 1200, .3], ['n', .06, .12, 3800, 700, .22]], slurp: [['n', 0, .7, 300, 1800, .16]], tada: [['s', 0, .16, 523, 523, .07], ['s', .12, .16, 659, 659, .07], ['s', .24, .16, 784, 784, .07], ['s', .36, .5, 1047, 1047, .08]] };
  function play(name, vol = 1) {
    if (!root.SQ.read().sound || !FX[name]) return; try {
      ac ||= new (root.AudioContext || root.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); if (!noise) { noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      for (const [k, at, len, a, b, v] of FX[name]) { const t = ac.currentTime + at, out = ac.createGain(); out.gain.setValueAtTime(.0001, t); out.gain.exponentialRampToValueAtTime(v * vol, t + .012); out.gain.exponentialRampToValueAtTime(.0001, t + len); out.connect(ac.destination); let src; if (k === 'n') { src = ac.createBufferSource(); src.buffer = noise; src.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = .7; f.frequency.setValueAtTime(a, t); f.frequency.exponentialRampToValueAtTime(b, t + len); src.connect(f).connect(out); } else { src = ac.createOscillator(); src.type = k === 's' ? 'triangle' : 'sine'; src.frequency.setValueAtTime(a, t); src.frequency.exponentialRampToValueAtTime(b, t + len); src.connect(out); } src.start(t); src.stop(t + len + .03); }
    } catch { /* no sound here */ }
  }

  class Stage {
    constructor(canvas, mode, o = {}) {
      Object.assign(this, { c: canvas, g: canvas.getContext('2d'), o, mode, t: 0, bits: [], lens: [], shots: [], wait: [], shake: 0, zoom: new Spring(120, 13, 1), fx: 0, fy: 0, held: 0, slowT: 0, slowTo: 1, flash: 0, q: 1, ms: 12, state: { players: [], all: 0 } });
      this.ro = new ResizeObserver(() => this.size()); this.ro.observe(canvas); this.size(); this.scene = root.SqueezeScenes[mode](this); this.scene.size?.();
      this.seen = () => { this.last = 0; if (!document.hidden) this.go(); }; document.addEventListener('visibilitychange', this.seen); this.go();
    }
    size() { const c = this.c, w = c.clientWidth, h = c.clientHeight; if (!w || !h) return; const d = Math.min(devicePixelRatio || 1, 2, 2300 / w) * this.q; c.width = Math.round(w * d); c.height = Math.round(h * d); this.tall = w / h < .95; if (this.tall) { this.W = 600; this.H = 600 * h / w; } else { this.H = 900; this.W = 900 * w / h; } this.k = c.width / this.W; this.back = null; this.scene?.size?.(); }
    set(state) { this.state = state; this.scene.set?.(state); }
    event(e) { if (document.hidden) return; this.go(); if (e.k === 'fire') { this.wait.push(e); this.scene.queued?.(e); if (this.wait.length > 14) { const x = this.wait.shift(); this.scene.skip?.(x); } } else this.scene.small?.(e); }
    get busy() { return this.shots.length || this.wait.length || this.scene.busy?.(); }
    go() { if (!this.raf && !this.dead) this.raf = requestAnimationFrame(t => this.frame(t)); }
    close() { this.dead = true; cancelAnimationFrame(this.raf); this.ro.disconnect(); document.removeEventListener('visibilitychange', this.seen); }
    frame(now) {
      this.raf = 0; if (this.dead || document.hidden) return; if (!this.k || !this.c.clientWidth) { this.go(); return; } const real = this.last ? Math.min(.05, (now - this.last) / 1000) : .016; if (this.last) { this.ms = lerp(this.ms, now - this.last, .04); if (this.ms > 25 && this.q > .5 && this.t > 1.5) { this.q *= .78; this.ms = 15; this.size(); } } this.last = now; this.step(real); this.draw(); if (this.o.clear && !this.busy && !this.bits.length && !this.lens.length) { this.last = 0; return; } this.go();
    }
    step(real) {
      let dt = real; if (this.held > 0) { this.held -= real; dt = real * .02; } else if (this.slowT > 0) { this.slowT -= real; dt = real * this.slowTo; } this.t += dt;
      this.gap = (this.gap || 0) - dt; if (this.wait.length && this.gap <= 0 && this.shots.length < 4 && !this.scene.closed) { const e = this.wait.shift(), s = this.scene.fire(e); if (s) { s.t = 0; s.e = e; this.shots.push(s); } this.gap = (s?.gap || .9) * (this.wait.length > 5 ? .4 : this.wait.length > 2 ? .7 : 1); }
      for (const s of this.shots) { s.t += dt * (this.wait.length > 5 ? 1.35 : 1); s.step?.(s.t, dt); } this.shots = this.shots.filter(s => s.t < s.len);
      this.scene.step(dt); for (const b of this.bits) { b.t += dt; if (b.t < 0) continue; b.vy += b.g * dt; const f = 1 - b.drag * dt; b.vx *= f; b.vy *= f; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt; if (b.floor && b.y > b.floor && b.vy > 0) { b.y = b.floor; if (b.bounce) { b.vy *= -b.bounce; b.vx *= .7; b.va *= .6; } else { b.vy = b.vx = 0; b.g = 0; b.flat = 1; b.life = Math.min(b.life, b.t + .7); } } } this.bits = this.bits.filter(b => b.t < b.life);
      for (const l of this.lens) { l.t += dt; if (l.t > .5) l.y += dt * l.run * Math.min(1, l.t - .5); } this.lens = this.lens.filter(l => l.t < 3.2); this.shake = Math.max(0, this.shake - real * (this.shake * 5 + 6)); this.zoom.step(real); this.flash = Math.max(0, this.flash - real * 4.5);
    }
    draw() {
      const g = this.g, { W, H, k } = this; g.setTransform(k, 0, 0, k, 0, 0); if (this.o.clear) g.clearRect(0, 0, W, H); g.save();
      const s = this.shake, z = this.zoom.x; g.translate(W / 2 + Math.sin(this.t * 71) * s, H / 2 + Math.cos(this.t * 83) * s); g.rotate(Math.sin(this.t * 57) * s * .0006); g.scale(z, z); g.translate(-W / 2 - (this.fx - W / 2) * (1 - 1 / z), -H / 2 - (this.fy - H / 2) * (1 - 1 / z));
      this.scene.draw(g); g.restore();
      for (const l of this.lens) { g.globalAlpha = clamp((3.2 - l.t) * 1.2) * .9; const r = Math.max(0, l.r * E.back(clamp(l.t * 7))); g.fillStyle = l.c; g.beginPath(); g.ellipse(l.x, l.y, r, r * 1.06, 0, 0, TAU); for (const [a, d, q] of l.b) { g.moveTo(l.x + Math.cos(a) * r * d + r * q, l.y + Math.sin(a) * r * d); g.arc(l.x + Math.cos(a) * r * d, l.y + Math.sin(a) * r * d, r * q, 0, TAU); } g.fill(); if (l.t > .5) { g.fillStyle = l.c; g.beginPath(); g.roundRect(l.x - r * .16, l.y - l.run * (l.t - .5) * .5, r * .32, l.run * (l.t - .5) * .5 + r * .5, r * .16); g.fill(); } dot(g, l.x - r * .3, l.y - r * .35, r * .16, '#ffffff90', r * .26, .6); } g.globalAlpha = 1; this.scene.over?.(g);
      if (this.flash > 0) { g.globalAlpha = clamp(this.flash); g.fillStyle = '#fff8e0'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    }
    /** who sent what, sliding in on the left */
    banners(g, y, right) { this.shots.forEach((x, i) => { const p = E.back(clamp(x.t * 4)) - E.in(clamp((x.t - x.len + .35) * 4)), yy = y + i * 98; if (p <= .01) return; g.save(); g.font = '800 21px ui-rounded,system-ui,sans-serif'; let w = Math.max(280, 130 + g.measureText(x.e.name).width); g.font = '400 28px Anton,Impact,sans-serif'; w = Math.max(w, 134 + g.measureText(root.SqueezeGame.SHOTS[this.mode][x.e.i][0]).width); g.translate(right ? this.W - w * p : (p - 1) * 420, 0); g.fillStyle = INK; g.beginPath(); g.roundRect(right ? 0 : -30, yy, w + 30, 84, 26); g.fill(); pip(g, x.e.pip, 50, yy + 80, 80, 'wow'); g.font = '800 21px ui-rounded,system-ui,sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(x.e.name, 98, yy + 25); text(g, root.SqueezeGame.SHOTS[this.mode][x.e.i][0], 98, yy + 56, 28, '#ffe27a', { edge: 0, align: 'left' }); g.restore(); }); }
    // ---------- what scenes use ----------
    bit(b) { if (this.bits.length < 420 * this.q) this.bits.push({ x: 0, y: 0, vx: 0, vy: 0, g: 1500, drag: .3, t: 0, life: 1, r: 8, c: '#ff8f2e', kind: 'drop', a: rnd(0, 6), va: rnd(-8, 8), ...b }); }
    burst(x, y, n, o = {}) { const { c = ['#ff8f2e'], v = [200, 900], dir = -Math.PI / 2, fan = Math.PI, r = [5, 15], life = [.5, 1.2], ...x2 } = o; for (let i = 0; i < n * (this.q > .7 ? 1 : .6); i++) { const a = dir + rnd(-fan, fan), s = rnd(...v); this.bit({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: rnd(...r), life: rnd(...life), c: c[i % c.length], ...x2 }); } }
    ring(x, y, r, c = '#fff', w = 14, life = .5) { this.bits.push({ kind: 'ring', x, y, r, c, w, vx: 0, vy: 0, g: 0, drag: 0, a: 0, va: 0, t: 0, life }); }
    puff(x, y, n, o = {}) { this.burst(x, y, n, { kind: 'puff', c: ['#fff', '#fff3df', '#ffe3bd'], g: -60, drag: 3, v: [40, 220], r: [16, 40], life: [.5, 1.1], ...o }); }
    label(s, x, y, size = 50, c = '#fff', life = 1.3) { this.bits.push({ kind: 'text', s, x, y, size, c, vx: 0, vy: -90, g: 70, drag: .5, a: 0, va: 0, t: 0, life }); }
    splash(n, cols) { for (let i = 0; i < n; i++) this.lens.push({ x: rnd(.08, .92) * this.W, y: rnd(.08, .7) * this.H, r: rnd(26, 74), c: cols[i % cols.length], t: -i * .05, run: rnd(60, 190), b: Array.from({ length: 6 }, () => [rnd(0, TAU), rnd(.8, 1.7), rnd(.12, .42)]) }); }
    kick(n) { this.shake = Math.min(46, Math.max(this.shake, n)); }
    punch(z, x = this.W / 2, y = this.H / 2) { this.fx = x; this.fy = y; this.zoom.v += z * 9; }
    hold(s) { this.held = Math.max(this.held, s); } slow(f, s) { this.slowTo = f; this.slowT = s; }
    snd(n, v) { play(n, v); }
    /** all the loose bits, drawn by the scene where it wants them; pass a test to draw some now and the rest later */
    drawBits(g, which) {
      for (const b of this.bits) { if (b.t < 0 || (which && !which(b))) continue; const p = b.t / b.life; if (b.kind === 'drop') { const s = Math.hypot(b.vx, b.vy), r = b.r * (1 - p * p * .7); g.save(); g.translate(b.x, b.y); if (b.flat) g.scale(1.7, .3); else { g.rotate(Math.atan2(b.vy, b.vx)); g.scale(1 + Math.min(1.1, s / 900), 1 - Math.min(.4, s / 2600)); } dot(g, 0, 0, r, b.c); g.restore(); }
        else if (b.kind === 'puff') { g.globalAlpha = (1 - p) * .85; dot(g, b.x, b.y, b.r * (.5 + E.out(p) * 1.1), b.c); g.globalAlpha = 1; } else if (b.kind === 'ring') { g.globalAlpha = 1 - p; g.strokeStyle = b.c; g.lineWidth = b.w * (1 - p) + 1; g.beginPath(); g.arc(b.x, b.y, b.r * E.out(p), 0, TAU); g.stroke(); g.globalAlpha = 1; }
        else if (b.kind === 'text') { g.globalAlpha = clamp((1 - p) * 3); g.save(); g.translate(b.x, b.y); const z = E.spring(clamp(b.t * 2.2)); g.scale(z, z); text(g, b.s, 0, 0, b.size, b.c); g.restore(); g.globalAlpha = 1; } else if (b.kind === 'coin') { root.SqueezeThings.coin(g, b.x, b.y, b.r, Math.cos(b.a)); } else if (b.kind === 'star') { root.SqueezeThings.star(g, b.x, b.y, b.r * (1 - p), b.a, b.c); }
        else { g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.globalAlpha = clamp((1 - p) * 4); if (b.kind === 'shard') { g.fillStyle = b.c; g.beginPath(); g.moveTo(0, -b.r); g.lineTo(b.r * .8, b.r * .5); g.lineTo(-b.r * .6, b.r * .7); g.fill(); } else if (b.kind === 'paper') { g.scale(1, Math.cos(b.a * 2)); g.fillStyle = b.c; g.fillRect(-b.r, -b.r * .5, b.r * 2, b.r); } else if (b.kind === 'thing') { const z = b.r / 60; g.scale(z, z); root.SqueezeThings.T[b.c](g, this.t); } g.globalAlpha = 1; g.restore(); } }
    }
  }
  /** the player's own shot, close up on their phone: it drops in, hovers, is swapped or goes off the top. b.to('go' | 'swap', name) */
  class Bay {
    constructor(canvas, name) { Object.assign(this, { c: canvas, g: canvas.getContext('2d'), name, mode: 'in', t: 0, at: 0, puffs: [] }); this.tick = this.tick.bind(this); this.tick(performance.now()); }
    to(mode, name) { this.mode = mode; this.at = this.t; if (name) this.next = name; }
    close() { this.dead = 1; }
    tick(now) {
      if (this.dead || !this.c.isConnected) return; requestAnimationFrame(this.tick); const dt = this.last ? Math.min(.05, (now - this.last) / 1000) : 0, c = this.c, g = this.g, w = c.clientWidth, h = c.clientHeight, d = Math.min(2, devicePixelRatio || 1); this.last = now; this.t += dt; if (!w) return; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
      const u = this.t - this.at, z = Math.min(w, h) / 200; let y = h * .52, x = w / 2, r = Math.sin(this.t * 2) * .07, s = 0; if (this.mode === 'swap' && u > .3) { this.name = this.next; this.mode = 'in'; this.at = this.t; } else if (this.mode === 'swap') { x += E.in(u / .3) * w; r = u * 9; }
      if (this.mode === 'in') { const v = this.t - this.at; y = lerp(-h * .4, y, E.back(clamp(v * 2.4))); s = v > .25 && v < .7 ? Math.sin((v - .25) / .45 * Math.PI * 3) * .16 * (1 - (v - .25) / .45) : 0; } y += Math.sin(this.t * 2.6) * 5;
      if (this.mode === 'go') { if (u < .32) { s = E.out(u / .32) * .3; x += Math.sin(u * 95) * 3; y += u * 40; } else { const v = u - .32; y -= (v * 1.9) ** 2 * h * 1.6; s = -.22; r = 0; } for (let i = 0; i < 3 && u > .28 && y > -h; i++) this.puffs.push({ x: x + rnd(-18, 18), y: y + 60 * z, vx: rnd(-70, 70), vy: rnd(30, 190), r: rnd(9, 24) * z, t: 0, c: ['#fff', '#fff3da', '#ffd95a'][i] }); }
      for (const p of this.puffs) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = clamp(1 - p.t / .8); dot(g, p.x, p.y, p.r * (.6 + p.t), p.c); } g.globalAlpha = 1; this.puffs = this.puffs.filter(p => p.t < .8);
      if (y > -h) { if (this.mode !== 'go') dot(g, w / 2, h * .95, 42 * z * (1 - (h * .52 - y) / h * .5), '#00000030', 8 * z); g.save(); g.translate(x, y); g.rotate(r); g.scale(z * (1 + s * .6), z * (1 - s)); root.SqueezeThings.T[this.name](g, this.t); g.restore(); }
    }
  }
  root.SqueezeStage = { Stage, Bay, Spring, E, part, bez, lerp, clamp, rnd, pip, pic, text, tag, play };
})(window);
