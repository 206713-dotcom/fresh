/* Fresh Biology: the picture that fills the first screen. The inside of a living animal cell, edge to edge: the nucleus with its
   rough endoplasmic reticulum, mitochondria, a Golgi body, vesicles and free ribosomes, under the cell membrane, with light coming
   through it. The organelles are pictures made for this page (site/cell/*.webp), set at different depths, so the whole cell
   shifts as you look round it. Touch a part and it does its job: a mitochondrion gives out ATP, the nucleus sends out mRNA, the
   Golgi body buds off vesicles, a vesicle goes to the membrane and empties outside, a motor protein hauls its load along.
   Cell.open(canvas, ground, name)   Cell.start()   Cell.stop()   Cell.show(part)   look: site/wow.css, ../wow.css, ../wow.js */
(function () {
  'use strict';
  const TAU = Math.PI * 2, still = matchMedia('(prefers-reduced-motion: reduce)'), BASE = (document.currentScript.src.match(/^.*\//) || [''])[0] + 'cell/', V = '?v=1';
  const IMG = {}, SOFT = {}; let c, g, gc, tag, W = 0, H = 0, U = 0, D = 1, tall = false, S = null, on = false, seen = true, raf = 0, last = 0, drawn = 0, t = 0, late = 0, sharp = 1.5, ready = false;
  let cam = [0, 0], aim = [0, 0], drag = null, hot = null, next = 3, tagAt = 0; const parts = [], ves = [], dust = [], sparks = [], rna = [], rings = [];
  const R = (a = 1, b = 0) => b + Math.random() * (a - b), cl = (x, a, b) => Math.max(a, Math.min(b, x)), ease = x => x * x * (3 - 2 * x);

  /* where everything is: in a wide frame the words have the left, in a tall one the top */
  function plan() {
    tall = W / H < .95; U = tall ? Math.min(H * .5, W * .97) : Math.min(H * .84, W * .49);
    S = tall ? { nuc: [.56, W < 600 ? .745 : .7], mito: [.27, W < 600 ? .885 : .9, .5, -.12], far: [.9, W < 600 ? .5 : .47, .26, .5], golgi: [.86, W < 600 ? .9 : .92, .3], tube: [[.3, .7], [-.05, .53]], dome: { x: .3, y: -1.35, rx: 1.5, ry: 2.345, a: .18, b: 1.35 } }
      : { nuc: [.757, .5], mito: [.545, .85, .5, -.06], far: [.585, .2, .24, -.45], golgi: [.94, .75, .3], tube: [[.64, .52], [.2, 1.04]], dome: { x: .4, y: 1.5, rx: 1.02, ry: 1.475, a: -Math.PI, b: 0 } };
    const words = tall && c.closest('.wow') && c.closest('.wow').querySelector('.wow-copy > :last-child'); if (words) S.nuc[1] = Math.max(S.nuc[1], (words.getBoundingClientRect().bottom - c.getBoundingClientRect().top + U * .455) / H);   // under the words, whatever their length
    if (H < 520 && !tall) S.dome.y -= .07;
    parts.length = 0; const add = (kind, img, [x, y], w, z, turn = 0, say = '') => { const i = IMG[img]; parts.push({ kind, img, x: x * W, y: y * H, w, h: w * i.height / i.width, z, turn, say, ph: R(TAU), hit: 0 }); };
    add('mito', 'mitoB', S.far, U * S.far[2], .35, S.far[3], 'Mitochondrion'); 
    add('nucleus', 'nucleus', S.nuc, U, 1, 0, 'Nucleus'); add('golgi', 'golgi', S.golgi, U * S.golgi[2], 1.4, 0, 'Golgi body'); add('mito', 'mitoA', S.mito, U * S.mito[2], 1.75, S.mito[3], 'Mitochondrion');
    ves.length = dust.length = sparks.length = rna.length = rings.length = 0; const n = tall ? 22 : 34;
    for (let i = 0; i < n; i++) { const z = .3 + Math.pow(i / n, 1.5) * 1.9; let x, y, k = 0; do { x = R(1.02, tall ? 0 : .06); y = R(1, tall ? .5 : .1); k++; } while (k < 60 && (Math.hypot(x * W - S.nuc[0] * W + U * .1, y * H - S.nuc[1] * H + U * .06) < U * .4 || (tall ? y < .54 : x < .5 && y < .93 && R() < .9))); const quiet = !tall && x < .5; ves.push({ x: x * W, y: y * H, z: quiet ? Math.min(z, .7) : z, r: U * (.008 + .021 * z * R(1.15, .6)) * (quiet ? .6 : 1), k: ['vesA', 'vesB', 'vesC', 'vesA'][i % 4], ph: R(TAU), vx: 0, vy: 0, ox: 0, oy: 0, go: 0 }); }
    for (let i = 0; i < (tall ? 60 : 110); i++) dust.push({ x: R(W), y: R(H), z: R(2.2, .2), ph: R(TAU), s: R(1.2, .6) });
  }
  /* a copy that is out of focus and sunk into the green: for things far away or very near */
  function soft(img, k, tint, a) { const w = Math.max(2, Math.round(img.width / k)), h = Math.max(2, Math.round(img.height / k)), p = 2, x = document.createElement('canvas'); x.width = w + p * 2; x.height = h + p * 2; const q = x.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(img, p, p, w, h); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = a; q.fillStyle = tint; q.fillRect(0, 0, x.width, x.height); return x; }

  /* the ground: green depth, light through the membrane, far parts, and the membrane itself, head by head. Drawn once a size */
  function ground() {
    const d = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(gc.clientWidth * d), h = Math.round(gc.clientHeight * d); gc.width = w; gc.height = h; const q = gc.getContext('2d'), ox = (gc.clientWidth - W) / 2, oy = (gc.clientHeight - H) / 2; q.scale(d, d); q.translate(ox, oy); const X = -ox, Y = -oy, WW = W + 2 * ox, HH = H + 2 * oy;
    let G = tall ? q.createLinearGradient(0, 0, W * .25, H) : q.createLinearGradient(0, H * .2, W, 0); (tall ? [[0, '#063a30'], [.36, '#05352c'], [.62, '#0c5d4a'], [1, '#063a31']] : [[0, '#032a24'], [.4, '#05382f'], [.74, '#0e6350'], [1, '#1b8467']]).forEach(([a, b]) => G.addColorStop(a, b)); q.fillStyle = G; q.fillRect(X, Y, WW, HH);
    const lx = tall ? W * .98 : W * .87, ly = tall ? H * .56 : -H * .12, lr = tall ? H * .46 : H * 1.02; G = q.createRadialGradient(lx, ly, 0, lx, ly, lr); G.addColorStop(0, 'rgba(196,255,190,.8)'); G.addColorStop(.26, 'rgba(112,226,166,.46)'); G.addColorStop(.62, 'rgba(50,160,122,.18)'); G.addColorStop(1, 'rgba(20,110,86,0)'); q.fillStyle = G; q.fillRect(X, Y, WW, HH);
    G = q.createRadialGradient(W * .5, H * 1.25, H * .1, W * .5, H * 1.25, H * .75); G.addColorStop(0, 'rgba(2,24,26,.85)'); G.addColorStop(1, 'rgba(2,24,26,0)'); q.fillStyle = G; q.fillRect(X, Y, WW, HH);
    // threads of the cytoskeleton, far off
    q.lineCap = 'round'; const [nx, ny] = [S.nuc[0] * W, S.nuc[1] * H]; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + Math.sin(i * 9.7) * .16, r0 = U * .3, r1 = U * (1 + .5 * Math.abs(Math.sin(i * 5.3))), b = Math.sin(i * 3.1) * .22; q.strokeStyle = `rgba(150,235,200,${.05 + .06 * Math.abs(Math.sin(i * 7.7))})`; q.lineWidth = U * .0045; q.beginPath(); q.moveTo(nx + Math.cos(a) * r0, ny + Math.sin(a) * r0); q.quadraticCurveTo(nx + Math.cos(a + b) * r1 * .6, ny + Math.sin(a + b) * r1 * .6, nx + Math.cos(a) * r1, ny + Math.sin(a) * r1); q.stroke(); }
    const far = (img, x, y, s, turn, a, k = 9) => { const o = soft(IMG[img], k, '#1a7d64', .55); q.save(); q.globalAlpha = a; q.translate(x * W, y * H); q.rotate(turn); q.drawImage(o, -s / 2, -s * o.height / o.width / 2, s, s * o.height / o.width); q.restore(); };
    if (tall) { far('mitoA', .1, .56, U * .22, .5, .6); far('mitoB', .95, .64, U * .2, -.7, .6); } else { far('mitoA', .5, .5, U * .17, .7, .42); far('mitoB', .47, .28, U * .1, -.3, .3); far('mitoA', .97, .5, U * .2, 1.2, .7); far('golgi', .52, .68, U * .13, .2, .35); }
    membrane(q);
  }
  const at = (a, off) => { const m = S.dome, rx = m.rx * W + off, ry = m.ry * H + off; return [m.x * W + Math.cos(a) * rx, m.y * H + Math.sin(a) * ry]; };
  function membrane(q) {
    const m = S.dome, s = U * (tall ? .025 : .024), tint = tall ? '#07493c' : '#137258', sh = Array.from({ length: 13 }, (_, i) => { const o = document.createElement('canvas'); o.width = o.height = 48; const k = o.getContext('2d'); k.drawImage(IMG.head, 0, 0, 48, 48); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = i / 12 * .9; k.fillStyle = tint; k.fillRect(0, 0, 48, 48); return o; });
    const walk = (off, step, fn) => { let i = 0; for (let a = m.a; a < m.b;) { const [x, y] = at(a, off), r = Math.hypot(Math.sin(a) * m.rx * W, Math.cos(a) * m.ry * H); if (x > -s * 3 && x < W + s * 3 + 60 && y > -s * 5 - 60 && y < H + s * 3) fn(x, y, a, i); i++; a += step / r; } };
    const head = (x, y, z, k) => q.drawImage(sh[k], x - z / 2, y - z / 2, z, z), T = s * 3.5, N = 13;
    // its inner face, row behind row
    for (let j = N; j > 0; j--) { const k = Math.pow(.93, j), off = -s * .66 * (1 - Math.pow(.93, j)) / .07; walk(off, s * k * .98, (x, y, a, i) => head(x + (j % 2) * s * k * .5, y, s * k, Math.min(12, Math.round(j * .92)))); }
    // the cut edge: heads outside, tails in the middle, heads inside
    walk(T, s * .98, (x, y) => head(x, y, s * 1.02, 0)); q.lineWidth = Math.max(1, s * .13); q.lineCap = 'round';
    walk(0, s * .98, (x, y, a, i) => { const [X, Y] = at(a, T), dx = X - x, dy = Y - y; for (const v of [-.2, .2]) for (const [p, r] of [[.12, .47], [.88, .53]]) { q.strokeStyle = r < .5 ? 'rgba(235,240,170,.75)' : 'rgba(250,236,170,.9)'; q.beginPath(); q.moveTo(x + dx * p + v * s, y + dy * p); q.quadraticCurveTo(x + dx * (p + r) / 2 + v * s * 2 + Math.sin(i * 2.3 + v * 9) * s * .16, y + dy * (p + r) / 2, x + dx * r + v * s * 1.1, y + dy * r); q.stroke(); } });
    const pr = IMG.prot; walk(0, s * 15.5, (x, y, a, i) => { const [X, Y] = at(a, T); q.save(); q.translate((x + X) / 2, (y + Y) / 2); q.rotate(Math.atan2(Y - y, X - x) + Math.PI / 2); const h = T * 1.75, w = h * pr.width / pr.height; q.drawImage(pr, -w / 2, -h / 2, w, h); q.restore(); });
    walk(0, s * .98, (x, y, a, i) => { if (i % 16 > 2) head(x, y, s * 1.1, 0); });
  }

  const px = (x, z) => x - cam[0] * z * U * .05, py = (y, z) => y - cam[1] * z * U * .04;
  function draw() {
    if (!ready) return; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); const T = t;
    const vs = z0 => z1 => { for (const v of ves) if (v.z >= z0 && v.z < z1) vesicle(v, T); }; vs(0)(.7);
    for (const e of dust) { const x = ((e.x + Math.sin(T * .16 + e.ph) * 26 + T * 2.2 * e.z) % (W + 40)) - 20, y = e.y + Math.cos(T * .13 + e.ph * 2) * 22, r = U * .0062 * (.4 + e.z * .55) * e.s, q = !tall && x < W * .48 ? .3 : tall && y < H * .52 ? .25 : .95; g.globalAlpha = q * (.45 + .2 * Math.min(2, e.z)); g.drawImage(IMG.ribo, px(x, e.z) - r, py(y, e.z) - r, r * 2, r * 2.5); } g.globalAlpha = 1;
    for (const p of parts) { if (p.kind === 'nucleus') { tube(T); } organ(p, T); if (p.kind === 'nucleus') { threads(); vs(.7)(1.6); } }
    vs(1.6)(9); lights();
  }
  function organ(p, T) {
    const b = p.kind === 'nucleus' ? .004 : .02, x = px(p.x, p.z) + Math.sin(T * .21 + p.ph) * U * b, y = py(p.y, p.z) + Math.cos(T * .27 + p.ph) * U * b, a = p.turn + Math.sin(T * .17 + p.ph) * (p.kind === 'nucleus' ? .012 : .06), k = p.hit ? Math.sin(p.hit * 13) * Math.exp(-p.hit * 3.4) * .045 : 0; p.sx = x; p.sy = y;
    g.save(); g.translate(x, y); g.rotate(a); g.scale(1 + k + (hot === p ? .012 : 0), 1 - k + (hot === p ? .012 : 0)); g.drawImage(p.z < .5 ? SOFT.far : IMG[p.img], -p.w / 2, -p.h / 2, p.w, p.h); g.restore();
  }
  function vesicle(v, T) {
    const x = px(v.x, v.z) + v.ox + Math.sin(T * .3 + v.ph) * U * .02 * v.z, y = py(v.y, v.z) + v.oy + Math.cos(T * .23 + v.ph * 1.7) * U * .022 * v.z; v.sx = x; v.sy = y; let r = v.r; if (v.go) r *= 1 - Math.pow(Math.max(0, v.go - .82) / .18, 2);
    const near = v.z > 1.9, i = near ? SOFT[v.k] : IMG[v.k]; g.globalAlpha = (!tall && x < W * .47 && !v.go ? .5 : near ? .9 : 1) * (v.age === undefined ? 1 : Math.min(1, v.age)); const R2 = near ? r * 1.5 : r; g.drawImage(i, x - R2, y - R2, R2 * 2, R2 * 2); g.globalAlpha = 1;
  }
  /* a microtubule, and a motor protein walking along it with a vesicle on its back */
  function tube(T) {
    const [[a, b], [e, f]] = S.tube, x1 = px(a * W, .8), y1 = py(b * H, .8), x2 = px(e * W, .8), y2 = py(f * H, .8), L = Math.hypot(x2 - x1, y2 - y1), w = U * .017; g.save(); g.translate(x1, y1); g.rotate(Math.atan2(y2 - y1, x2 - x1)); g.fillStyle = SOFT.tube; g.fillRect(0, -w / 2, L, w); g.strokeStyle = 'rgba(8,60,58,.34)'; g.lineWidth = 1; g.beginPath(); for (let x = w * .4; x < L; x += w * .62) { g.moveTo(x, -w / 2); g.lineTo(x + w * .22, w / 2); } g.stroke();
    const flip = x2 < x1 ? 1 : -1, r = U * .036, s = U * .03, q = (T * .045 + .38) % 1, k = q * L, ph = T * 3.1, m = { x: k, r }; S.walk = m; const fade = Math.min(1, q * 9, (1 - q) * 9); g.globalAlpha = fade; g.lineCap = 'round'; g.lineJoin = 'round';
    const base = flip * w * .5, hip = [k, base + flip * s * 1.05]; for (const o of [0, Math.PI]) { const u = ((ph + o) / TAU) % 1, lift = u < .5 ? Math.sin(u * TAU) : 0, fx = k + (u < .5 ? -1 + ease(u * 2) * 2 : 1 - (u - .5) * 4) * s * .42, fy = base + flip * lift * s * .34; g.strokeStyle = o ? '#e8a23a' : '#ffcb63'; g.lineWidth = s * .17; g.beginPath(); g.moveTo(...hip); g.quadraticCurveTo(k + s * .34, (hip[1] + fy) / 2, fx, fy + flip * s * .1); g.stroke(); g.fillStyle = g.strokeStyle; g.beginPath(); g.ellipse(fx, fy + flip * s * .1, s * .24, s * .16, 0, 0, TAU); g.fill(); }
    g.strokeStyle = '#ffd987'; g.lineWidth = s * .13; g.beginPath(); g.moveTo(...hip); g.lineTo(k - s * .1, hip[1] + flip * s * .8); g.stroke(); const cy = hip[1] + flip * (s * .8 + r * .9), bob = Math.sin(ph * 2) * s * .04; g.translate(k - s * .1, cy + bob); g.scale(1, flip); if (flip > 0) g.rotate(Math.PI); g.drawImage(IMG.vesC, -r, -r, r * 2, r * 2); const A = g.getTransform(); m.sx = A.e / D; m.sy = A.f / D; g.restore(); g.globalAlpha = 1;
  }
  function threads() { g.lineCap = 'round'; g.lineJoin = 'round'; for (const r of rna) { const k = r.t / r.d, a = Math.min(1, k * 6, (1 - k) * 3); if (r.t < 0) continue; g.globalAlpha = a; g.beginPath(); for (let i = 0; i <= 22; i++) { const u = k * 1.15 - i * .016, w = Math.sin(i * .85 - r.t * 4) * U * .009, e = Math.max(0, u), x = r.x + r.dx * e * U + -r.dy * w, y = r.y + r.dy * e * U + r.dx * w; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = 'rgba(40,12,60,.5)'; g.lineWidth = U * .011; g.stroke(); g.strokeStyle = '#ffe9a8'; g.lineWidth = U * .0062; g.stroke(); } g.globalAlpha = 1; }
  function lights() {
    for (const s of sparks) { const a = Math.min(1, (1 - s.t / s.d) * 2), r = s.r; g.globalAlpha = a * .3; g.fillStyle = '#ffb52e'; g.beginPath(); g.arc(s.x, s.y, r * 2.3, 0, TAU); g.fill(); g.globalAlpha = a; g.fillStyle = '#ffe27a'; g.beginPath(); g.arc(s.x, s.y, r, 0, TAU); g.fill(); g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(s.x - r * .25, s.y - r * .25, r * .45, 0, TAU); g.fill(); }
    for (const r of rings) { const k = r.t / r.d; g.globalAlpha = (1 - k) * (1 - k) * .7; g.strokeStyle = r.c || '#d6ffe6'; g.lineWidth = U * .006 * (1 - k) + 1; g.beginPath(); g.arc(r.x, r.y, U * (.02 + r.s * (1 - Math.pow(1 - k, 3))), 0, TAU); g.stroke(); } g.globalAlpha = 1;
  }

  /* what each part does */
  const atp = (p, n) => { p.hit = p.hit || .001; for (let i = 0; i < n; i++) { const a = R(TAU), v = U * R(.3, .1); sparks.push({ x: p.sx + Math.cos(a) * p.w * .3, y: p.sy + Math.sin(a) * p.h * .3, vx: Math.cos(a) * v, vy: Math.sin(a) * v - U * .03, r: U * R(.0075, .0042), t: 0, d: R(3.2, 1.6), ph: R(TAU) }); } };
  const mrna = (p, n) => { if (n > 1) p.hit = .001; const x0 = p.sx - p.w * .11, y0 = p.sy - p.h * .12; for (let i = 0; i < n; i++) { const a = -.95 + (n > 1 ? i / (n - 1) : R()) * 2.7; rna.push({ x: x0 + Math.cos(a) * U * .2, y: y0 + Math.sin(a) * U * .2, dx: Math.cos(a) * .42, dy: Math.sin(a) * .42, t: -i * .13, d: R(4.6, 3.6) }); } };
  function bud(p, n) { p.hit = .001; for (let i = 0; i < n; i++) { const v = ves[(bud.i = (bud.i || 0) + 1) % ves.length]; v.age = 0; v.x = p.x + (Math.random() - .5) * p.w * .7; v.y = p.y - p.h * .3; v.z = 1.2; v.r = U * R(.03, .02); v.ox = v.oy = 0; v.vx = -U * R(.5, .1); v.vy = -U * R(.5, .2); v.go = 0; } }
  function empty(v) { if (v.go) return; let best = 1e9; for (let i = 0; i <= 80; i++) { const a = S.dome.a + (S.dome.b - S.dome.a) * i / 80, [x, y] = at(a, 0), d = (x - v.sx) ** 2 + (y - v.sy) ** 2; if (x > 20 && x < W - 10 && y > 6 && y < H && d < best) { best = d; v.to = [x, y]; } } if (best === 1e9) { v.vy -= U * .6; return; } v.from = [v.sx, v.sy]; v.go = .001; }
  function push(x, y, k) { rings.push({ x, y, t: 0, d: 1.1, s: .22 }); for (const v of ves) { const dx = v.sx - x, dy = v.sy - y, d = Math.hypot(dx, dy) + 1, f = Math.max(0, 1 - d / (U * .42)) * U * k; v.vx += dx / d * f; v.vy += dy / d * f; } }
  function find(x, y) {
    if (S.walk && Math.hypot(S.walk.sx - x, S.walk.sy - y) < Math.max(26, S.walk.r * 1.5)) return { kind: 'walk', say: 'Motor protein' }; for (let i = ves.length; i--;) { const v = ves[i]; if (!v.go && v.r > 6 && Math.hypot(v.sx - x, v.sy - y) < Math.max(v.r, 17)) return v; }
    for (let i = parts.length; i--;) { const p = parts[i], a = -(p.turn), dx = x - p.sx, dy = y - p.sy, u = (dx * Math.cos(a) - dy * Math.sin(a)) / p.w * 2, w = (dx * Math.sin(a) + dy * Math.cos(a)) / p.h * 2; if (u * u + w * w < .92) { if (p.kind === 'nucleus' && Math.hypot(u + .25, w + .26) > .72) return { kind: 'er', say: 'Rough endoplasmic reticulum', of: p }; return p; } }
    const m = S.dome, k = Math.hypot((x - m.x * W) / (m.rx * W), (y - m.y * H) / (m.ry * H)), th = U * .1 / (m.ry * H); return k > 1 - th && k < 1 + th * 1.4 ? { kind: 'wall', say: 'Cell membrane' } : null;
  }
  const word = o => o && (o.say || 'Vesicle');
  function act(o, x, y) {
    if (!o) return push(x, y, .5); if (o.kind === 'mito') atp(o, 26); else if (o.kind === 'nucleus') mrna(o, 7); else if (o.kind === 'er') { mrna(o.of, 4); push(x, y, .3); } else if (o.kind === 'golgi') bud(o, 4); else if (o.kind === 'walk') { t += .4; push(x, y, .25); } else if (o.kind === 'wall') push(x, y, .5); else empty(o);
  }
  function label(o, x, y) { const s = word(o); if (!s) { tag.classList.remove('is-on'); return; } tag.textContent = s; const w = tag.offsetWidth; tag.style.transform = `translate(${Math.round(cl(x - w / 2, 8, W - w - 8))}px, ${Math.round(Math.max(8, y - 58))}px)`; tag.classList.add('is-on'); }

  function step(dt) {
    t += dt; for (let i = 0; i < 2; i++) cam[i] += ((drag ? aim[i] : aim[i] + (i ? Math.cos(t * .11) * .35 : Math.sin(t * .13) * .55)) - cam[i]) * Math.min(1, dt * 2.2); for (const p of parts) if (p.hit) { p.hit += dt; if (p.hit > 2) p.hit = 0; }
    for (const v of ves) { if (v.age !== undefined) v.age += dt * 1.6; if (v.go) { v.go += dt / 1.7; const k = ease(Math.min(1, v.go / .86)); v.ox += v.from[0] + (v.to[0] - v.from[0]) * k - v.sx; v.oy += v.from[1] + (v.to[1] - v.from[1]) * k - v.sy; if (v.go >= 1) { rings.push({ x: v.to[0], y: v.to[1], t: 0, d: 1.2, s: .13, c: '#f2ffd0' }); for (let i = 0; i < 12; i++) sparks.push({ x: v.to[0], y: v.to[1], vx: (Math.random() - .5) * U * .4, vy: (tall ? 1 : -1) * U * R(.3, .1), r: U * .004, t: 0, d: 1.3, ph: 0 }); v.go = 0; v.age = -1.5; v.ox = v.oy = v.vx = v.vy = 0; } continue; } v.ox += v.vx * dt; v.oy += v.vy * dt; const f = Math.exp(-dt * 1.7); v.vx = v.vx * f - v.ox * dt * .5; v.vy = v.vy * f - v.oy * dt * .5; if (v.age !== undefined && v.age < 0) v.r = v.r; }
    const run = (a, fn) => { for (let i = a.length; i--;) { const s = a[i]; s.t += dt; if (s.t > s.d) a.splice(i, 1); else if (fn) fn(s); } }; run(sparks, s => { const f = Math.exp(-dt * 1.1); s.vx = s.vx * f + Math.sin(t * 3 + s.ph) * U * .1 * dt; s.vy = s.vy * f - U * .035 * dt; s.x += s.vx * dt; s.y += s.vy * dt; }); run(rings); run(rna);
    if (t > next && parts.length) { next = t + 3.4; const k = (step.k = (step.k || 0) + 1) % 4; if (k === 1) atp(parts[3], 7); else if (k === 2) mrna(parts[1], 1 + (Math.random() * 2 | 0)); else if (k === 3) atp(parts[0], 4); else { const v = ves.find(v => v.z > .7 && v.sy < H * .5 && !v.go && v.r > 8); if (v) empty(v); } }
  }
  function frame(now) {
    raf = 0; if (!on || !seen || document.hidden) return; raf = requestAnimationFrame(frame); if (now - drawn < 30) return; const gap = now - drawn, dt = Math.min(.06, gap / 1000); drawn = now; if (window.BioIntro && window.BioIntro.playing && !window.BioIntro.landed) return; step(dt); draw(); if (tag.classList.contains('is-on') && tagAt && now > tagAt) { tagAt = 0; tag.classList.remove('is-on'); }
    if (gap > 60 && gap < 900) { if (++late > 30 && sharp > 1) { late = -200; sharp = 1; ves.splice(16); dust.splice(40); size(true); } } else if (late > 0) late--;
  }
  function size(keep) {
    const w = c.clientWidth, h = c.clientHeight; if (!w || !h || !ready) return; const d = Math.min(devicePixelRatio || 1, sharp, 2700 / w), moved = w !== W || h !== H; D = d; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } g.imageSmoothingQuality = 'high';
    if (moved && !keep) { W = w; H = h; plan(); const q = g.createLinearGradient(0, -U * .009, 0, U * .009); [[0, '#2f9d93'], [.3, '#9ff0da'], [.62, '#4bb9a9'], [1, '#176a66']].forEach(([a, b]) => q.addColorStop(a, b)); SOFT.tube = q; ground(); if (!t) for (let i = 0; i < 60; i++) step(.05); } draw();
  }
  function start() { on = true; if (!ready) return; if (!W) size(); if (still.matches) { draw(); return; } if (!raf && seen && !document.hidden) { drawn = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { on = false; cancelAnimationFrame(raf); raf = 0; }
  function listen() {
    const xy = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, up = () => { drag = null; aim = [0, 0]; c.classList.remove('is-drag'); };
    c.addEventListener('pointerdown', e => { const [x, y] = xy(e); drag = { x, y, x0: x, y0: y, far: 0 }; try { c.setPointerCapture(e.pointerId); } catch (z) { } });
    c.addEventListener('pointermove', e => { if (!ready) return; const [x, y] = xy(e); if (drag) { drag.far = Math.max(drag.far, Math.hypot(x - drag.x0, y - drag.y0)); if (drag.far > 8) { c.classList.add('is-drag'); tag.classList.remove('is-on'); aim = [cl(-(x - drag.x0) / W * 4.5, -2, 2), cl(-(y - drag.y0) / H * 3, -1.5, 1.5)]; if (still.matches) { cam = aim.slice(); draw(); } } return; }
      if (e.pointerType !== 'mouse') return; aim = [(x / W * 2 - 1) * .5, (y / H * 2 - 1) * .4]; const o = find(x, y); hot = o && o.w ? o : null; c.style.cursor = o ? 'pointer' : 'grab'; tagAt = 0; label(o, x, y); });
    c.addEventListener('pointerup', e => { if (!drag) return; const [x, y] = xy(e), tap = drag.far <= 8; up(); if (!tap || !ready) return; const o = find(x, y); act(o, x, y); label(o, x, y); tagAt = e.pointerType === 'mouse' ? 0 : performance.now() + 1900; if (still.matches) setTimeout(() => tag.classList.remove('is-on'), 1900); });
    c.addEventListener('pointercancel', up); c.addEventListener('pointerleave', () => { if (!drag) { aim = [0, 0]; hot = null; if (!tagAt) tag.classList.remove('is-on'); } });
  }
  window.Cell = {
    open(canvas, behind, name) {
      if (c) return start(); c = canvas; gc = behind; tag = name; g = c.getContext('2d'); on = true; listen();
      Promise.all(['nucleus', 'mitoA', 'mitoB', 'golgi', 'prot', 'vesA', 'vesB', 'vesC', 'head', 'ribo'].map(n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(IMG[n] = i); i.onerror = no; i.src = BASE + n + '.webp' + V; }))).then(() => {
        SOFT.far = soft(IMG.mitoB, 2.4, '#1c7f66', .26); ['vesA', 'vesB', 'vesC'].forEach(n => { SOFT[n] = soft(IMG[n], 9, '#0d5546', .12); }); ready = true; size(); c.parentNode.classList.add('is-ready'); if (on) start();
      }).catch(() => { });
      if (window.ResizeObserver) new ResizeObserver(() => size()).observe(c); else addEventListener('resize', () => size()); document.addEventListener('visibilitychange', () => { if (on) start(); }); still.addEventListener('change', () => { stop(); start(); }); if (window.WOW) WOW.on(v => { seen = v; if (v && on) start(); });
    },
    start, stop,
    show(kind) { const p = parts.filter(p => p.kind === kind).pop(); if (p) act(p, p.sx, p.sy); else if (kind === 'vesicle') { const v = ves.find(v => v.z > .8 && !v.go); if (v) empty(v); } }
  };
})();
