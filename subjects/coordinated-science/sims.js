// Coordinated Science simulations: live, hands-on models for seven syllabus ideas.
// Each draws on one canvas with a control panel beside it. The loop stops by itself when you leave the page
// and pauses while the tab is hidden, so nothing runs in the background.
const W = 720, H = 400, TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a, b) => a + Math.random() * (b - a);
const f1 = (n, d = 1) => (+n).toFixed(d);

export const SIMS = [
  {id: 'states', strand: 'chem', icon: '🧊', name: 'Particles and temperature', topic: 'C1', blurb: 'Heat ice to steam and watch the particles: vibrating, then sliding, then flying apart. The heating curve draws as you go.'},
  {id: 'enzyme', strand: 'bio', icon: '⚙️', name: 'Enzyme activity', topic: 'B5', blurb: 'Change temperature and pH. See substrates fit the active site, then watch the enzyme denature.'},
  {id: 'photo', strand: 'bio', icon: '🌿', name: 'Rate of photosynthesis', topic: 'B6', blurb: 'Pondweed under a lamp. Change light, carbon dioxide and temperature, count the bubbles and find the limiting factor.'},
  {id: 'rates', strand: 'chem', icon: '⏱️', name: 'Rate of reaction', topic: 'C6', blurb: 'Collision theory live: raise temperature or concentration, add a catalyst and count the successful collisions.'},
  {id: 'waves', strand: 'phys', icon: '🌊', name: 'Waves', topic: 'P3', blurb: 'Transverse and longitudinal waves. Change amplitude and frequency, read the wavelength and check v = fλ.'},
  {id: 'circuit', strand: 'phys', icon: '⚡', name: 'Series and parallel circuits', topic: 'P4', blurb: 'Set the battery and two resistors, switch between series and parallel and read every meter.'},
  {id: 'halflife', strand: 'phys', icon: '☢️', name: 'Radioactive decay', topic: 'P5', blurb: 'Watch 400 unstable nuclei decay at random and read the half-life off the graph.'},
];

/* ---------------- shared frame ---------------- */
const slider = (k, label, min, max, step, val, show) => `<label class="sl"><span>${label}<b data-o="${k}">${show}</b></span><input type="range" data-sk="${k}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
const seg = (k, label, opts, val) => `<div class="sl"><span>${label}</span><div class="seg" role="group" aria-label="${label}" data-sseg="${k}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" class="${v === val ? 'on' : ''}" aria-pressed="${v === val}">${l}</button>`).join('')}</div></div>`;
const btns = list => `<div class="sim2-btns">${list.map(([a, l, q]) => `<button type="button" class="btn${q ? ' btn-quiet' : ''}" data-sact="${a}">${l}</button>`).join('')}</div>`;

function frame(root, {ctrls, reads, alt}) {
  root.innerHTML = `<div class="sim2">
    <div class="sim2-stage"><canvas width="${W}" height="${H}" role="img" aria-label="${alt}"></canvas></div>
    <div class="sim2-side">
      <div class="sim2-ctrls">${ctrls}</div>
      <dl class="sim2-reads">${reads.map(([k, l]) => `<div data-rd="${k}"><dt>${l}</dt><dd data-r="${k}">—</dd></div>`).join('')}</dl>
      <p class="sim2-note" data-r="note" aria-live="polite"></p>
    </div></div>`;
  // everything draws onto an off-screen 720×400 scene; run() copies it onto the visible canvas,
  // side by side on wide screens and stacked (scene above graph) on phones
  const cv = root.querySelector('canvas'), off = document.createElement('canvas'), g = off.getContext('2d'), outs = {};
  cv._off = off;
  root.querySelectorAll('[data-r]').forEach(e => { outs[e.dataset.r] = e; });
  const set = (k, v) => { const e = outs[k]; if (e && e.textContent !== String(v)) e.textContent = v; };
  const cs = getComputedStyle(root);
  const P = {s: cs.getPropertyValue('--s').trim() || '#17804a', ink: '#0c2a1a', ink2: '#3a5a48', mute: '#7b9586', line: 'rgba(12,42,26,.13)', amber: '#e39a1c', red: '#d9483b', blue: '#3f7fd6', paper: '#f7fbf8'};
  return {cv, g, set, P, outs};
}
function bind(root, st, show, on) {
  root.addEventListener('input', e => {
    const k = e.target.dataset.sk; if (!k) return;
    st[k] = +e.target.value;
    const o = root.querySelector(`[data-o="${k}"]`); if (o) o.textContent = show(k, st[k]);
    on && on(k);
  });
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-sseg] button');
    if (b) {
      const k = b.parentElement.dataset.sseg; st[k] = b.dataset.v;
      b.parentElement.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      on && on(k);
    }
    const a = e.target.closest('[data-sact]'); if (a) on && on('act:' + a.dataset.sact, a);
  });
}
function setSlider(root, k, v, text) { const i = root.querySelector(`[data-sk="${k}"]`); if (i) i.value = v; const o = root.querySelector(`[data-o="${k}"]`); if (o) o.textContent = text; }
let FS = 1; // text scale: larger on phones when a scene cannot be stacked
const HALF = 365, CUT = 355;
function run(cv, g, tick, split = true) {
  const out = cv.getContext('2d'), off = cv._off;
  let last = performance.now(), mode = '';
  const f = now => {
    if (!cv.isConnected) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!document.hidden) {
      const cw = cv.clientWidth || W, stack = split && cw < 560, m = stack ? 'stack' : 'wide';
      if (m !== mode) { mode = m; cv.style.aspectRatio = stack ? `${HALF} / ${H * 2}` : `${W} / ${H}`; }
      const dpr = Math.min(2, window.devicePixelRatio || 1), k = cw * dpr / (stack ? HALF : W);
      const vw = Math.round(cw * dpr), vh = Math.round((stack ? H * 2 : H) * k);
      if (cv.width !== vw || cv.height !== vh) { cv.width = vw; cv.height = vh; }
      const ow = Math.round(W * k), oh = Math.round(H * k);
      if (off.width !== ow || off.height !== oh) { off.width = ow; off.height = oh; }
      FS = !split && cw < 560 ? 1.3 : 1;
      g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H);
      tick(dt);
      out.setTransform(1, 0, 0, 1, 0, 0); out.clearRect(0, 0, vw, vh);
      if (stack) { out.drawImage(off, 0, 0, HALF * k, oh, 0, 0, HALF * k, oh); out.drawImage(off, CUT * k, 0, HALF * k, oh, 0, oh, HALF * k, oh); }
      else out.drawImage(off, 0, 0);
    }
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

/* ---------------- drawing helpers ---------------- */
function text(g, s, x, y, {size = 13, w = 500, c = '#0c2a1a', a = 'left', b = 'alphabetic', mono = false} = {}) {
  g.font = `${w} ${size * FS}px ${mono ? '"JetBrains Mono", ui-monospace, monospace' : 'Jost, system-ui, sans-serif'}`;
  g.fillStyle = c; g.textAlign = a; g.textBaseline = b; g.fillText(s, x, y);
}
function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function panel(g, x, y, w, h, P, fill = P.paper) { rrect(g, x, y, w, h, 14); g.fillStyle = fill; g.fill(); g.strokeStyle = P.line; g.lineWidth = 1; g.stroke(); }
function ball(g, x, y, r, col, alpha = 1) {
  g.globalAlpha = alpha; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = col; g.fill();
  g.beginPath(); g.arc(x - r * .32, y - r * .32, r * .38, 0, TAU); g.fillStyle = 'rgba(255,255,255,.45)'; g.fill(); g.globalAlpha = 1;
}
// a graph box: returns mappers from data space to canvas space
function axes(g, P, {x, y, w, h, x0, x1, y0, y1, xl, yl, title, xt = [], yt = []}) {
  panel(g, x - 46, y - 34, w + 62, h + 78, P, '#fff');
  if (title) text(g, title, x - 30, y - 12, {size: 13, w: 600, c: P.ink});
  const X = v => x + (v - x0) / (x1 - x0) * w, Y = v => y + h - (v - y0) / (y1 - y0) * h;
  g.strokeStyle = 'rgba(12,42,26,.07)'; g.lineWidth = 1;
  for (const v of yt) { g.beginPath(); g.moveTo(x, Y(v)); g.lineTo(x + w, Y(v)); g.stroke(); text(g, String(v), x - 7, Y(v), {size: 11, c: P.mute, a: 'right', b: 'middle', mono: true}); }
  for (const v of xt) text(g, String(v), X(v), y + h + 15, {size: 11, c: P.mute, a: 'center', mono: true});
  g.strokeStyle = P.ink2; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h); g.lineTo(x + w, y + h); g.stroke();
  text(g, xl, x + w, y + h + 32, {size: 11.5, c: P.ink2, a: 'right'});
  g.save(); g.translate(x - 34, y + h / 2); g.rotate(-Math.PI / 2); text(g, yl, 0, 0, {size: 11.5, c: P.ink2, a: 'center'}); g.restore();
  return {X, Y};
}
function curve(g, pts, col, width = 3, dash) {
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.strokeStyle = col; g.lineWidth = width; g.lineJoin = 'round'; g.lineCap = 'round'; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]);
}
function marker(g, x, y, col) { g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fillStyle = col + '33'; g.fill(); g.beginPath(); g.arc(x, y, 5.5, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke(); }

/* ---------------- 1. particles and temperature (C1) ---------------- */
function states(root) {
  const st = {e: 8, play: false};
  const ui = frame(root, {alt: 'Particles in a box beside a heating curve for water', reads: [['t', 'Temperature'], ['st', 'State'], ['go', 'Energy is used for']],
    ctrls: slider('e', 'Energy put in', 0, 100, 0.5, st.e, '8 %') + btns([['play', '▶ Heat steadily'], ['reset', 'Reset', 1]])});
  const {g, P, set} = ui;
  const SEG = [[0, 14], [14, 32], [32, 54], [54, 86], [86, 100]];
  function phys(e) {
    if (e < 14) return {T: -40 + 40 * e / 14, fl: 0, fg: 0};
    if (e < 32) return {T: 0, fl: (e - 14) / 18, fg: 0};
    if (e < 54) return {T: 100 * (e - 32) / 22, fl: 1, fg: 0};
    if (e < 86) return {T: 100, fl: 1 - (e - 54) / 32, fg: (e - 54) / 32};
    return {T: 100 + 60 * (e - 86) / 14, fl: 0, fg: 1};
  }
  const N = 48, COLS = 8, R = 10, box = {x: 22, y: 58, w: 316, h: 316};
  const ps = Array.from({length: N}, (_, i) => {
    const c = i % COLS, r = Math.floor(i / COLS);
    const hx = box.x + box.w / 2 + (c - (COLS - 1) / 2) * 21, hy = box.y + box.h - R - 3 - r * 21;
    return {hx, hy, x: hx, y: hy, vx: rnd(-1, 1), vy: rnd(-1, 1), ph: rnd(0, TAU), w: rnd(14, 22)};
  });
  let time = 0;
  bind(root, st, (k, v) => `${Math.round(v)} %`, (k, a) => {
    if (k === 'act:play') { st.play = !st.play; if (st.e >= 100) st.e = 0; a.textContent = st.play ? '❚❚ Pause' : '▶ Heat steadily'; }
    if (k === 'act:reset') { st.e = 0; st.play = false; root.querySelector('[data-sact="play"]').textContent = '▶ Heat steadily'; setSlider(root, 'e', 0, '0 %'); }
  });
  run(ui.cv, g, dt => {
    time += dt;
    if (st.play) { st.e = Math.min(100, st.e + dt * 5); setSlider(root, 'e', st.e, `${Math.round(st.e)} %`); if (st.e >= 100) { st.play = false; root.querySelector('[data-sact="play"]').textContent = '▶ Heat again'; } }
    const {T, fl, fg} = phys(st.e);
    const nG = Math.round(N * fg), nL = Math.round(N * fl) - 0, nS = N - nG - Math.min(nL, N - nG);
    const solidTop = box.y + box.h - Math.ceil(nS / COLS) * 21 - 4;
    const liqRows = Math.ceil((N - nG) / COLS) + 1.2, liqTop = box.y + box.h - liqRows * 21;
    const kind = i => (i >= N - nG ? 'g' : i >= nS ? 'l' : 's');
    const vL = 50 + Math.max(0, T) * 0.8, vG = 170 + Math.max(0, T - 100) * 1.6;
    // move
    ps.forEach((p, i) => {
      const k = kind(i);
      if (k === 's') {
        const amp = 0.8 + (T + 40) / 40 * 2.4;
        const tx = p.hx + Math.sin(time * p.w + p.ph) * amp, ty = p.hy + Math.cos(time * p.w * 1.1 + p.ph) * amp;
        p.x += (tx - p.x) * Math.min(1, dt * 6); p.y += (ty - p.y) * Math.min(1, dt * 6); p.vx = rnd(-1, 1); p.vy = rnd(-1, 1);
        return;
      }
      const sp = k === 'g' ? vG : vL;
      const ang = Math.atan2(p.vy, p.vx) + rnd(-1, 1) * dt * (k === 'l' ? 3 : 0.4);
      p.vx = Math.cos(ang) * sp; p.vy = Math.sin(ang) * sp + (k === 'l' ? 40 : 0);
      p.x += p.vx * dt; p.y += p.vy * dt;
      const top = k === 'g' ? box.y + R + 2 : liqTop, bottom = k === 'l' && nS ? solidTop - R : box.y + box.h - R - 2;
      if (p.x < box.x + R + 2) { p.x = box.x + R + 2; p.vx = Math.abs(p.vx); }
      if (p.x > box.x + box.w - R - 2) { p.x = box.x + box.w - R - 2; p.vx = -Math.abs(p.vx); }
      if (p.y < top) { p.y = k === 'l' ? p.y + (top - p.y) * Math.min(1, dt * 5) : top; p.vy = Math.abs(p.vy); }
      if (p.y > Math.max(top + 4, bottom)) { p.y = Math.max(top + 4, bottom); p.vy = -Math.abs(p.vy); }
    });
    for (let i = nS; i < N - nG; i++) for (let j = 0; j < N - nG; j++) {
      if (i === j) continue;
      const a = ps[i], b = ps[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1;
      if (d < 2 * R) { const push = (2 * R - d) / (j < nS ? 1 : 2); a.x += dx / d * push; a.y += dy / d * push; if (j >= nS) { b.x -= dx / d * push; b.y -= dy / d * push; } }
    }
    // box
    const label = nG === N ? 'Gas' : nS === N ? 'Solid' : nG ? 'Liquid boiling' : nS && nS < N ? 'Solid melting' : 'Liquid';
    text(g, label, box.x + 2, 32, {size: 22, w: 500, c: P.ink});
    text(g, 'water particles', box.x + box.w - 2, 32, {size: 12, c: P.mute, a: 'right'});
    rrect(g, box.x, box.y, box.w, box.h, 16); g.fillStyle = T > 100 ? '#fff6ef' : T < 0 ? '#eef6fd' : '#f2f9f5'; g.fill(); g.strokeStyle = P.ink2; g.lineWidth = 2; g.stroke();
    ps.forEach((p, i) => ball(g, p.x, p.y, R - 0.5, kind(i) === 'g' ? P.amber : kind(i) === 'l' ? P.blue : P.s));
    // heating curve
    const A = axes(g, P, {x: 430, y: 62, w: 262, h: 258, x0: 0, x1: 100, y0: -40, y1: 160, xl: 'energy put in →', yl: 'temperature / °C', title: 'Heating curve', yt: [-40, 0, 50, 100, 150]});
    for (const [v, s] of [[0, 'melting point 0 °C'], [100, 'boiling point 100 °C']]) { g.setLineDash([4, 4]); g.strokeStyle = 'rgba(12,42,26,.25)'; g.beginPath(); g.moveTo(A.X(0), A.Y(v)); g.lineTo(A.X(100), A.Y(v)); g.stroke(); g.setLineDash([]); text(g, s, A.X(99), A.Y(v) - 6, {size: 11, c: P.ink2, a: 'right'}); }
    const pts = []; for (let e = 0; e <= 100; e += 1) pts.push([A.X(e), A.Y(phys(e).T)]);
    curve(g, pts, 'rgba(12,42,26,.18)', 3);
    const done = []; for (let e = 0; e <= st.e; e += 0.5) done.push([A.X(e), A.Y(phys(e).T)]); done.push([A.X(st.e), A.Y(T)]);
    curve(g, done, P.s, 3.5);
    text(g, 'melting', A.X(23), A.Y(0) + 18, {size: 11, c: P.mute, a: 'center'}); text(g, 'boiling', A.X(70), A.Y(100) + 18, {size: 11, c: P.mute, a: 'center'});
    marker(g, A.X(st.e), A.Y(T), P.s);
    // read-outs
    set('t', `${Math.round(T)} °C`); set('st', label);
    const flat = SEG.findIndex(([a, b]) => st.e >= a && st.e < b);
    const plateau = flat === 1 || flat === 3;
    set('go', plateau ? 'Overcoming forces between particles' : 'Making particles move faster');
    set('note', plateau
      ? `The temperature stays at ${T} °C while it ${flat === 1 ? 'melts' : 'boils'}. The energy is overcoming the forces of attraction between particles, not raising their kinetic energy, so the graph is flat.`
      : nS === N ? 'In a solid the particles are close together in a regular arrangement and only vibrate about fixed positions. Heating makes them vibrate more.'
      : nG === N ? 'In a gas the particles are far apart, random and move quickly in all directions. Heating makes them move faster still.'
      : 'In a liquid the particles are close together but random, and slide past each other. Heating makes them move faster, so the temperature rises.');
  });
}

/* ---------------- 2. enzyme activity (B5) ---------------- */
function enzyme(root) {
  const ENZ = {amylase: {opt: 7, name: 'Amylase', sub: 'starch', prod: 'maltose'}, pepsin: {opt: 2, name: 'Pepsin (stomach)', sub: 'protein', prod: 'amino acids'}};
  const st = {T: 25, pH: 7, enz: 'amylase'};
  const ui = frame(root, {alt: 'Enzymes and substrate particles beside graphs of rate against temperature and pH', reads: [['rate', 'Rate of reaction'], ['site', 'Active site'], ['made', 'Products in last 10 s']],
    ctrls: seg('enz', 'Enzyme', [['amylase', 'Amylase'], ['pepsin', 'Pepsin']], 'amylase') + slider('T', 'Temperature', 0, 70, 1, st.T, '25 °C') + slider('pH', 'pH', 1, 13, 0.5, st.pH, '7')});
  const {g, P, set} = ui;
  const rT = T => (T <= 37 ? Math.pow(2, (T - 37) / 10) : Math.max(0, 1 - Math.pow((T - 37) / 21, 2)));
  const rP = (pH, opt) => Math.exp(-Math.pow((pH - opt) / 1.6, 2));
  const den = T => clamp((T - 41) / 16, 0, 1);
  const ens = [[110, 150], [250, 210], [120, 300]].map(([x, y], i) => ({x, y, busy: 0, ph: i * 2}));
  const subs = Array.from({length: 14}, () => ({x: rnd(30, 340), y: rnd(70, 370), vx: rnd(-1, 1), vy: rnd(-1, 1), cool: 0}));
  let prods = [], made = [], time = 0;
  bind(root, st, (k, v) => (k === 'T' ? `${v} °C` : String(v)), () => {});
  run(ui.cv, g, dt => {
    time += dt;
    const E = ENZ[st.enz], tr = rT(st.T), pr = rP(st.pH, E.opt), rate = tr * pr, d = Math.max(den(st.T), 1 - pr);
    const speed = 30 + st.T * 1.6;
    // stage
    panel(g, 14, 40, 340, 346, P);
    text(g, E.name, 22, 28, {size: 20, w: 500, c: P.ink});
    text(g, `${E.sub} → ${E.prod}`, 350, 28, {size: 12, c: P.mute, a: 'right'});
    subs.forEach(s => {
      if (s.bound) return;
      s.vx += rnd(-1, 1) * dt * 4; s.vy += rnd(-1, 1) * dt * 4; const m = Math.hypot(s.vx, s.vy) || 1; s.vx /= m; s.vy /= m;
      s.x += s.vx * speed * dt; s.y += s.vy * speed * dt; s.cool = Math.max(0, s.cool - dt);
      if (s.x < 30 || s.x > 338) s.vx *= -1; if (s.y < 58 || s.y > 372) s.vy *= -1; s.x = clamp(s.x, 30, 338); s.y = clamp(s.y, 58, 372);
    });
    ens.forEach(en => {
      const bob = Math.sin(time * 1.3 + en.ph) * 3, sx = en.x + 34, sy = en.y + bob;
      if (en.busy > 0) { en.busy -= dt; if (en.busy <= 0) { const s = en.sub; s.bound = false; s.x = rnd(30, 338); s.y = rnd(60, 80); s.cool = 1; prods.push({x: sx, y: sy, vx: 40, vy: -30, t: 0}, {x: sx, y: sy, vx: 40, vy: 30, t: 0}); made.push(time); } }
      else for (const s of subs) if (!s.bound && !s.cool && Math.hypot(s.x - sx, s.y - sy) < 22) { if (Math.random() < rate * 0.9) { s.bound = true; en.busy = 0.6; en.sub = s; } else { s.cool = 0.5; s.vx = Math.abs(s.vx); } break; }
      // enzyme body with an active site notch on the right
      const open = 0.42 * (1 - d) + 0.06, wob = d * 6;
      g.beginPath();
      for (let a = open; a <= TAU - open; a += 0.12) { const r = 30 + Math.sin(a * 5 + time * 2) * wob; g.lineTo(en.x + Math.cos(a) * r, sy + Math.sin(a) * r); }
      g.lineTo(en.x + 12 + d * 8, sy); g.closePath();
      g.fillStyle = d > 0.85 ? '#b9c4bd' : P.s; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(0,0,0,.15)'; g.stroke();
      if (en.busy > 0) { g.beginPath(); g.moveTo(sx - 18, sy); g.lineTo(sx + 2, sy - 12); g.lineTo(sx + 2, sy + 12); g.closePath(); g.fillStyle = P.amber; g.fill(); }
    });
    subs.forEach(s => { if (s.bound) return; g.beginPath(); g.moveTo(s.x - 9, s.y); g.lineTo(s.x + 7, s.y - 9); g.lineTo(s.x + 7, s.y + 9); g.closePath(); g.fillStyle = P.amber; g.fill(); });
    prods = prods.filter(p => (p.t += dt) < 1.6);
    prods.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = 1 - p.t / 1.6; g.beginPath(); g.moveTo(p.x - 6, p.y); g.lineTo(p.x + 5, p.y - 6); g.lineTo(p.x + 5, p.y + 6); g.closePath(); g.fillStyle = P.blue; g.fill(); g.globalAlpha = 1; });
    made = made.filter(t => time - t < 10);
    // graphs
    const A = axes(g, P, {x: 446, y: 46, w: 246, h: 112, x0: 0, x1: 70, y0: 0, y1: 1.05, xl: 'temperature / °C', yl: 'rate', title: 'Rate against temperature', xt: [0, 20, 37, 60]});
    const ptsT = []; for (let T = 0; T <= 70; T += 1) ptsT.push([A.X(T), A.Y(rT(T) * pr)]); curve(g, ptsT, P.s, 3);
    marker(g, A.X(st.T), A.Y(rate), P.s);
    const B = axes(g, P, {x: 446, y: 252, w: 246, h: 100, x0: 1, x1: 13, y0: 0, y1: 1.05, xl: 'pH', yl: 'rate', title: 'Rate against pH', xt: [1, 4, 7, 10, 13]});
    const ptsP = []; for (let p = 1; p <= 13; p += 0.1) ptsP.push([B.X(p), B.Y(rP(p, E.opt) * tr)]); curve(g, ptsP, P.amber, 3);
    marker(g, B.X(st.pH), B.Y(rate), P.amber);
    set('rate', `${Math.round(rate * 100)} % of max`);
    set('site', d > 0.85 ? 'Denatured' : d > 0.3 ? 'Changing shape' : 'Fits the substrate');
    set('made', String(made.length));
    set('note', d > 0.85 ? (den(st.T) > 0.85 ? 'Too hot: the active site has changed shape and the enzyme is denatured. The substrate no longer fits, so the reaction stops. Cooling down does not fix it.' : `This pH is far from the optimum (about ${E.opt}). The active site has changed shape, so the substrate no longer fits.`)
      : st.T < 30 ? 'Below the optimum: the molecules have less kinetic energy, so there are fewer successful collisions between substrate and active site.'
      : st.T <= 42 ? 'Near the optimum temperature (about 37 °C): the substrate is complementary to the active site and collisions are frequent, so the rate is highest.'
      : 'Above the optimum: the active site starts to change shape, so fewer substrate molecules fit and the rate falls quickly.');
  });
}

/* ---------------- 3. photosynthesis (B6) ---------------- */
function photo(root) {
  const st = {L: 40, C: 60, T: 25};
  const ui = frame(root, {alt: 'Pondweed in a beaker under a lamp giving off bubbles, beside a graph of rate against light intensity', reads: [['b', 'Bubbles per minute'], ['lim', 'Limiting factor']],
    ctrls: slider('L', 'Light intensity', 0, 100, 1, st.L, '40 %') + slider('C', 'Carbon dioxide', 0, 100, 1, st.C, '0.06 %') + slider('T', 'Temperature', 0, 45, 1, st.T, '25 °C')});
  const {g, P, set} = ui;
  const fT = T => (T <= 30 ? Math.pow(2, (T - 30) / 10) : Math.max(0, 1 - Math.pow((T - 30) / 14, 2)));
  const caps = (L, C, T) => [L / 100 * 1.3, C / 100 * 1.3, fT(T)];
  const rate = (L, C, T) => Math.min(1, ...caps(L, C, T));
  let bubbles = [], acc = 0, time = 0;
  bind(root, st, (k, v) => (k === 'L' ? `${v} %` : k === 'C' ? `${f1(v / 1000, 2)} %` : `${v} °C`), () => {});
  run(ui.cv, g, dt => {
    time += dt;
    const r = rate(st.L, st.C, st.T), cs = caps(st.L, st.C, st.T), lim = r >= 1 ? -1 : cs.indexOf(Math.min(...cs));
    panel(g, 14, 40, 340, 346, P);
    text(g, 'Pondweed in water', 22, 28, {size: 20, w: 500, c: P.ink});
    // lamp
    const glow = st.L / 100;
    const grd = g.createRadialGradient(58, 150, 4, 58, 150, 150); grd.addColorStop(0, `rgba(255,214,90,${0.65 * glow})`); grd.addColorStop(1, 'rgba(255,214,90,0)');
    g.fillStyle = grd; g.fillRect(14, 40, 340, 346);
    g.fillStyle = '#3b4a42'; rrect(g, 30, 128, 22, 44, 5); g.fill(); g.fillStyle = '#3b4a42'; g.fillRect(38, 172, 6, 190); g.fillRect(24, 358, 34, 8);
    g.beginPath(); g.arc(58, 150, 14, 0, TAU); g.fillStyle = `rgb(${255},${Math.round(200 + 40 * glow)},${Math.round(120 * glow)})`; g.globalAlpha = 0.35 + 0.65 * glow; g.fill(); g.globalAlpha = 1;
    // beaker
    const bx = 150, by = 90, bw = 170, bh = 270;
    g.fillStyle = st.T > 32 ? '#e8f4f4' : '#e3f1fb'; g.fillRect(bx, by + 30, bw, bh - 30);
    g.strokeStyle = P.ink2; g.lineWidth = 2.5; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by + bh); g.lineTo(bx + bw, by + bh); g.lineTo(bx + bw, by); g.stroke();
    // pondweed
    for (let i = 0; i < 5; i++) {
      const x0 = bx + 60 + i * 12; g.beginPath(); g.moveTo(x0, by + bh - 4);
      for (let y = by + bh - 4; y > by + 140; y -= 10) g.lineTo(x0 + Math.sin(y * 0.05 + time + i) * 6, y);
      g.strokeStyle = '#2f8f4e'; g.lineWidth = 3; g.stroke();
      for (let y = by + bh - 20; y > by + 150; y -= 22) { g.beginPath(); g.ellipse(x0 + Math.sin(y * 0.05 + time + i) * 6 + (i % 2 ? 8 : -8), y, 9, 3.5, i % 2 ? -0.5 : 0.5, 0, TAU); g.fillStyle = '#46b06a'; g.fill(); }
    }
    acc += r * dt * 3.2;
    while (acc >= 1) { acc -= 1; bubbles.push({x: bx + 62 + rnd(-4, 50), y: by + rnd(150, 230), r: rnd(3.5, 6), w: rnd(0, TAU)}); }
    bubbles = bubbles.filter(b => (b.y -= 55 * dt) > by + 32);
    bubbles.forEach(b => { g.beginPath(); g.arc(b.x + Math.sin(time * 4 + b.w) * 2, b.y, b.r, 0, TAU); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill(); g.strokeStyle = '#4f86bf'; g.lineWidth = 1.6; g.stroke(); });
    text(g, `${Math.round(r * 192)} bubbles / min`, bx + bw / 2, by + bh + 18, {size: 12.5, w: 600, c: P.ink, a: 'center'});
    // graph
    const A = axes(g, P, {x: 446, y: 70, w: 246, h: 250, x0: 0, x1: 100, y0: 0, y1: 1.1, xl: 'light intensity →', yl: 'rate of photosynthesis', title: 'Rate against light intensity', xt: [0, 50, 100]});
    const pts = []; for (let L = 0; L <= 100; L += 1) pts.push([A.X(L), A.Y(rate(L, st.C, st.T))]); curve(g, pts, P.s, 3.5);
    const hi = []; for (let L = 0; L <= 100; L += 1) hi.push([A.X(L), A.Y(rate(L, 100, 30))]); curve(g, hi, 'rgba(12,42,26,.25)', 2, [5, 5]);
    text(g, 'best case: high CO₂, 30 °C', A.X(98), A.Y(1) - 8, {size: 11, c: P.mute, a: 'right'});
    marker(g, A.X(st.L), A.Y(r), P.s);
    const names = ['Light intensity', 'Carbon dioxide', 'Temperature'];
    set('b', String(Math.round(r * 192)));
    set('lim', lim < 0 ? 'None (maximum rate)' : names[lim]);
    set('note', lim === 0 ? 'Light is limiting: the graph is still rising here, so more light gives more bubbles. Changing CO₂ or temperature would not help yet.'
      : lim === 1 ? 'Carbon dioxide is limiting: the curve has levelled off, so more light makes no difference. Add more CO₂ to raise the plateau.'
      : lim === 2 ? (st.T > 32 ? 'Temperature is limiting: it is too hot, so the enzymes for photosynthesis start to denature and the rate falls.' : 'Temperature is limiting: the enzymes work slowly in the cold. Warm it up to raise the plateau.')
      : 'Every factor is high, so the plant is working at its maximum rate.');
  });
}

/* ---------------- 4. rate of reaction (C6) ---------------- */
function rates(root) {
  const st = {T: 20, n: 24, cat: 'off'};
  const ui = frame(root, {alt: 'Reactant particles colliding in a box beside a graph of product made against time', reads: [['made', 'Product particles'], ['hit', 'Successful collisions'], ['time', 'Time']],
    ctrls: slider('T', 'Temperature', 10, 80, 1, st.T, '20 °C') + slider('n', 'Concentration (acid particles)', 8, 40, 1, st.n, '24') + seg('cat', 'Catalyst', [['off', 'None'], ['on', 'Added']], 'off') + btns([['again', '↺ Run again', 1]])});
  const {g, P, set} = ui;
  const box = {x: 22, y: 50, w: 330, h: 330}, R = 7;
  let ps, prods, t, hist, ghost = null, tries, hits;
  const speed = () => 70 * Math.sqrt((st.T + 273) / 293) * (1 + (st.T - 20) / 90);
  const chance = () => clamp(0.11 * Math.exp(2500 * (1 / 293 - 1 / (st.T + 273))) * (st.cat === 'on' ? 2.6 : 1), 0, 0.95);
  function reset(keep) {
    if (keep && hist && hist.length > 4) ghost = {pts: hist, lab: keep};
    const mk = k => ({k, x: rnd(box.x + R, box.x + box.w - R), y: rnd(box.y + R, box.y + box.h - R), a: rnd(0, TAU), cd: 0});
    ps = [...Array.from({length: st.n}, () => mk('a')), ...Array.from({length: 24}, () => mk('b'))];
    prods = []; t = 0; hist = [[0, 0]]; tries = 0; hits = 0;
  }
  const lab = () => `${st.T} °C, ${st.n} acid${st.cat === 'on' ? ', catalyst' : ''}`;
  reset();
  bind(root, st, (k, v) => (k === 'T' ? `${v} °C` : String(v)), k => { reset(ghostLab); ghostLab = lab(); });
  let ghostLab = lab();
  run(ui.cv, g, dt => {
    if (t < 30) t += dt;
    const sp = speed(), p = chance();
    ps.forEach(q => { q.a += rnd(-1, 1) * dt; q.x += Math.cos(q.a) * sp * dt; q.y += Math.sin(q.a) * sp * dt; q.cd = Math.max(0, q.cd - dt);
      if (q.x < box.x + R || q.x > box.x + box.w - R) { q.a = Math.PI - q.a; q.x = clamp(q.x, box.x + R, box.x + box.w - R); }
      if (q.y < box.y + R || q.y > box.y + box.h - R) { q.a = -q.a; q.y = clamp(q.y, box.y + R, box.y + box.h - R); } });
    for (const a of ps) { if (a.k !== 'a' || a.gone || a.cd) continue;
      for (const b of ps) { if (b.k !== 'b' || b.gone || b.cd) continue;
        if (Math.hypot(a.x - b.x, a.y - b.y) < 2 * R) {
          tries++;
          if (t < 30 && Math.random() < p) { a.gone = b.gone = true; hits++; prods.push({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, a: rnd(0, TAU), flash: 0.45}); }
          else { a.cd = b.cd = 0.25; const tmp = a.a; a.a = b.a; b.a = tmp; }
          break; } } }
    ps = ps.filter(q => !q.gone);
    prods.forEach(q => { q.flash = Math.max(0, q.flash - dt); q.a += rnd(-1, 1) * dt; q.x = clamp(q.x + Math.cos(q.a) * 25 * dt, box.x + 6, box.x + box.w - 6); q.y = clamp(q.y + Math.sin(q.a) * 25 * dt, box.y + 6, box.y + box.h - 6); });
    if (t < 30 && t - hist[hist.length - 1][0] > 0.25) hist.push([t, prods.length]);
    text(g, 'Collision theory', box.x, 32, {size: 20, w: 500, c: P.ink});
    rrect(g, box.x, box.y, box.w, box.h, 16); g.fillStyle = `rgb(${245 + Math.round((st.T - 10) / 7)},${250 - Math.round((st.T - 10) / 10)},247)`; g.fill(); g.strokeStyle = P.ink2; g.lineWidth = 2; g.stroke();
    prods.forEach(q => { if (q.flash) { g.beginPath(); g.arc(q.x, q.y, 20 * (1 - q.flash / 0.45) + 6, 0, TAU); g.strokeStyle = `rgba(227,154,28,${q.flash * 2})`; g.lineWidth = 3; g.stroke(); } ball(g, q.x, q.y, 5, '#8fa39a'); });
    ps.forEach(q => ball(g, q.x, q.y, R, q.k === 'a' ? P.s : P.blue));
    // key
    ball(g, box.x + 16, box.y + box.h + 13, 5, P.s); text(g, 'acid', box.x + 26, box.y + box.h + 17, {size: 11.5, c: P.ink2});
    ball(g, box.x + 76, box.y + box.h + 13, 5, P.blue); text(g, 'metal', box.x + 86, box.y + box.h + 17, {size: 11.5, c: P.ink2});
    ball(g, box.x + 140, box.y + box.h + 13, 4, '#8fa39a'); text(g, 'product', box.x + 150, box.y + box.h + 17, {size: 11.5, c: P.ink2});
    const A = axes(g, P, {x: 446, y: 70, w: 246, h: 250, x0: 0, x1: 30, y0: 0, y1: 40, xl: 'time / s', yl: 'product made', title: 'Product against time', xt: [0, 10, 20, 30], yt: [0, 20, 40]});
    if (ghost) { curve(g, ghost.pts.map(([x, y]) => [A.X(x), A.Y(y)]), 'rgba(12,42,26,.28)', 2.5, [6, 5]); const e = ghost.pts[ghost.pts.length - 1]; text(g, 'last run', A.X(e[0]) - 4, A.Y(e[1]) - 8, {size: 11, c: P.mute, a: 'right'}); }
    curve(g, [...hist, [t, prods.length]].map(([x, y]) => [A.X(x), A.Y(Math.min(40, y))]), P.s, 3.5);
    marker(g, A.X(t), A.Y(Math.min(40, prods.length)), P.s);
    set('made', String(prods.length)); set('hit', tries ? `${hits} of ${tries} (${Math.round(hits / tries * 100)} %)` : '0'); set('time', `${f1(t, 0)} s`);
    set('note', st.cat === 'on' ? 'A catalyst gives a route with a lower activation energy, so a bigger share of collisions succeed. It is not used up.'
      : st.T >= 50 ? 'Hot: particles move faster, so they collide more often, and more collisions have energy above the activation energy. Both raise the rate.'
      : st.n >= 32 ? 'High concentration: more acid particles in the same volume, so collisions are more frequent and the rate rises.'
      : 'Only collisions with at least the activation energy react. Watch the curve: it is steepest at the start and levels off as reactants are used up.');
  });
}

/* ---------------- 5. waves (P3) ---------------- */
function waves(root) {
  const st = {A: 50, f: 1, mode: 'trans', v: '2'};
  const ui = frame(root, {alt: 'A wave on a rope with its wavelength and amplitude marked', reads: [['f', 'Frequency'], ['l', 'Wavelength'], ['v', 'Wave speed v = fλ'], ['T', 'Period']],
    ctrls: seg('mode', 'Wave type', [['trans', 'Transverse'], ['long', 'Longitudinal']], 'trans') + seg('v', 'Medium', [['2', 'Rope · 2 m/s'], ['1', 'Spring · 1 m/s']], '2') + slider('A', 'Amplitude', 10, 80, 1, st.A, '25 cm') + slider('f', 'Frequency', 0.7, 3, 0.1, st.f, '1.0 Hz')});
  const {g, P, set} = ui;
  const PX = 200, x0 = 30, x1 = 690, mid = 210;
  let time = 0;
  bind(root, st, (k, v) => (k === 'A' ? `${Math.round(v / 2)} cm` : `${f1(v)} Hz`), () => {});
  run(ui.cv, g, dt => {
    time += dt;
    const v = +st.v, lam = v / st.f, lpx = lam * PX, k = TAU / lpx, w = TAU * st.f;
    panel(g, 14, 40, 692, 346, P);
    text(g, st.mode === 'trans' ? 'Transverse wave' : 'Longitudinal wave', 22, 28, {size: 20, w: 500, c: P.ink});
    text(g, st.mode === 'trans' ? 'particles move up and down, the wave moves along →' : 'particles move back and forth along the direction of the wave →', 706, 28, {size: 12, c: P.mute, a: 'right'});
    // scale
    for (let m = 0; m <= 3; m += 0.5) { const x = x0 + m * PX; g.strokeStyle = 'rgba(12,42,26,.12)'; g.beginPath(); g.moveTo(x, 360); g.lineTo(x, 368); g.stroke(); text(g, `${m} m`, x, 380, {size: 10.5, c: P.mute, a: 'center', mono: true}); }
    g.strokeStyle = 'rgba(12,42,26,.12)'; g.beginPath(); g.moveTo(x0, 364); g.lineTo(x0 + 3.3 * PX, 364); g.stroke();
    if (st.mode === 'trans') {
      g.setLineDash([5, 6]); g.strokeStyle = 'rgba(12,42,26,.22)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, mid); g.lineTo(x1, mid); g.stroke(); g.setLineDash([]);
      const y = x => mid - st.A * Math.sin(w * time - k * (x - x0));
      const pts = []; for (let x = x0; x <= x1; x += 3) pts.push([x, y(x)]); curve(g, pts, P.s, 4);
      for (let x = x0; x <= x1; x += 22) ball(g, x, y(x), 5, x === x0 + 22 * 10 ? P.amber : P.s);
      // a crest near the middle for the λ bracket
      // λ: from any point to the next point in the same phase
      const c = x0 + 30, yb = mid - st.A - 30, yc = y(c);
      g.setLineDash([3, 4]); g.strokeStyle = 'rgba(12,42,26,.35)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(c, yb + 8); g.lineTo(c, yc); g.moveTo(c + lpx, yb + 8); g.lineTo(c + lpx, yc); g.stroke(); g.setLineDash([]);
      g.strokeStyle = P.ink; g.lineWidth = 1.8; g.beginPath(); g.moveTo(c, yb + 8); g.lineTo(c, yb); g.lineTo(c + lpx, yb); g.lineTo(c + lpx, yb + 8); g.stroke();
      rrect(g, c + lpx / 2 - 42, yb - 13, 84, 24, 12); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 1.2; g.stroke();
      text(g, `λ = ${f1(lam, 2)} m`, c + lpx / 2, yb + 4, {size: 13, w: 600, c: P.ink, a: 'center'});
      // A: rest position to the nearest crest
      let cr = x0 + ((((w * time) / k) - lpx / 4) % lpx + lpx) % lpx; if (cr > x1 - 20) cr -= lpx; if (cr < x0) cr += lpx;
      g.strokeStyle = P.amber; g.lineWidth = 2.6; g.beginPath(); g.moveTo(cr, mid); g.lineTo(cr, mid - st.A); g.stroke();
      g.beginPath(); g.moveTo(cr - 6, mid); g.lineTo(cr + 6, mid); g.moveTo(cr - 6, mid - st.A); g.lineTo(cr + 6, mid - st.A); g.stroke();
      text(g, 'amplitude', cr + 10, mid - st.A / 2 + 4, {size: 12, w: 600, c: P.amber});
      text(g, 'rest position', x1, mid - 8, {size: 11, c: P.mute, a: 'right'});
    } else {
      for (let x = x0; x <= x1; x += 9) {
        const dx = (st.A / 4) * Math.sin(w * time - k * (x - x0)), xx = x + dx;
        g.strokeStyle = Math.abs(x - (x0 + 9 * 30)) < 1 ? P.amber : P.s; g.lineWidth = Math.abs(x - (x0 + 9 * 30)) < 1 ? 3.5 : 2.2;
        g.beginPath(); g.moveTo(xx, mid - 60); g.lineTo(xx, mid + 60); g.stroke();
      }
      let c = x0 + ((((w * time) / k)) % lpx + lpx) % lpx; if (c + lpx > x1) c -= lpx; if (c < x0) c += lpx;
      if (c + lpx <= x1) {
        g.strokeStyle = P.ink; g.lineWidth = 1.6; g.beginPath(); g.moveTo(c, mid - 78); g.lineTo(c, mid - 86); g.lineTo(c + lpx, mid - 86); g.lineTo(c + lpx, mid - 78); g.stroke();
        rrect(g, c + lpx / 2 - 38, mid - 99, 76, 22, 11); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 1.2; g.stroke();
        text(g, `λ = ${f1(lam, 2)} m`, c + lpx / 2, mid - 84, {size: 12.5, w: 600, c: P.ink, a: 'center'});
        text(g, 'compression', c, mid + 82, {size: 11.5, w: 600, c: P.ink2, a: 'center'}); text(g, 'rarefaction', c + lpx / 2, mid + 82, {size: 11.5, c: P.mute, a: 'center'});
      }
    }
    set('f', `${f1(st.f)} Hz`); set('l', `${f1(lam, 2)} m`); set('v', `${f1(st.f)} × ${f1(lam, 2)} = ${f1(v)} m/s`); set('T', `${f1(1 / st.f, 2)} s`);
    set('note', `Speed depends on the medium, so on the ${st.v === '2' ? 'rope' : 'spring'} v stays ${st.v}.0 m/s. A higher frequency gives a shorter wavelength. Amplitude does not change the speed or wavelength. The orange ${st.mode === 'trans' ? 'particle only moves up and down' : 'coil only moves back and forth'}: waves transfer energy, not matter.`);
  }, false);
}

/* ---------------- 6. circuits (P4) ---------------- */
function circuit(root) {
  const st = {mode: 'series', V: 6, R1: 4, R2: 8};
  const ui = frame(root, {alt: 'A circuit diagram with a battery, two resistors and ammeters, with charges flowing', reads: [['I', 'Current from battery'], ['R', 'Total resistance'], ['V1', 'Resistor 1'], ['V2', 'Resistor 2']],
    ctrls: seg('mode', 'Connect the resistors in', [['series', 'Series'], ['parallel', 'Parallel']], 'series') + slider('V', 'Battery e.m.f.', 1.5, 12, 0.5, st.V, '6.0 V') + slider('R1', 'Resistor 1', 1, 20, 1, st.R1, '4 Ω') + slider('R2', 'Resistor 2', 1, 20, 1, st.R2, '8 Ω')});
  const {g, P, set} = ui;
  let off = 0;
  bind(root, st, (k, v) => (k === 'V' ? `${f1(v)} V` : `${v} Ω`), () => {});
  const len = pts => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  const at = (pts, d) => { for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay); if (d <= l) return [ax + (bx - ax) * d / l, ay + (by - ay) * d / l]; d -= l; } return pts[pts.length - 1]; };
  const wire = pts => curve(g, pts, P.ink2, 3);
  const dots = (pts, I, phase) => { const L = len(pts), gap = 26; for (let d = ((off * I * 40 + phase) % gap + gap) % gap; d < L; d += gap) { const [x, y] = at(pts, d); g.beginPath(); g.arc(x, y, 3.6, 0, TAU); g.fillStyle = P.amber; g.fill(); } };
  const resistor = (x, y, lab, val) => { rrect(g, x - 40, y - 15, 80, 30, 6); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.s; g.lineWidth = 2.5; g.stroke(); text(g, lab, x, y + 5, {size: 13, w: 600, c: P.ink, a: 'center'}); text(g, val, x, y - 24, {size: 12, w: 600, c: P.s, a: 'center', mono: true}); };
  const meter = (x, y, I) => { g.beginPath(); g.arc(x, y, 15, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 2; g.stroke(); text(g, 'A', x, y + 5, {size: 14, w: 700, c: P.ink, a: 'center'});
    rrect(g, x - 34, y - 46, 68, 24, 8); g.fillStyle = '#0c2a1a'; g.fill(); text(g, `${f1(I, 2)} A`, x, y - 29.5, {size: 12, w: 600, c: '#a7f3c4', a: 'center', mono: true}); };
  const battery = (x, y) => { g.fillStyle = '#f7fbf8'; g.fillRect(x - 22, y - 16, 44, 32); g.strokeStyle = P.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 18, y - 6); g.lineTo(x + 18, y - 6); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(x - 9, y + 6); g.lineTo(x + 9, y + 6); g.stroke();
    text(g, '+', x + 26, y - 2, {size: 14, w: 700, c: P.ink}); text(g, `${f1(st.V)} V`, x - 30, y + 5, {size: 13, w: 600, c: P.ink, a: 'right', mono: true}); };
  run(ui.cv, g, dt => {
    off += dt;
    const ser = st.mode === 'series';
    const Rt = ser ? st.R1 + st.R2 : 1 / (1 / st.R1 + 1 / st.R2), I = st.V / Rt;
    const I1 = ser ? I : st.V / st.R1, I2 = ser ? I : st.V / st.R2, V1 = ser ? I * st.R1 : st.V, V2 = ser ? I * st.R2 : st.V;
    panel(g, 14, 40, 692, 346, P);
    text(g, ser ? 'Series circuit' : 'Parallel circuit', 22, 28, {size: 20, w: 500, c: P.ink});
    text(g, 'dots show the direction of conventional current', 706, 28, {size: 12, c: P.mute, a: 'right'});
    const L = 110, Rr = 610, T = 100, B = 330;
    if (ser) {
      const loop = [[L, 215], [L, T], [Rr, T], [Rr, B], [L, B], [L, 215]];
      wire(loop); dots(loop, I, 0);
      resistor(270, T, 'R₁', `${st.R1} Ω`); resistor(450, T, 'R₂', `${st.R2} Ω`);
      meter(360, B, I);
      text(g, `p.d. ${f1(V1, 2)} V`, 270, T + 36, {size: 12, w: 500, c: P.ink2, a: 'center'}); text(g, `p.d. ${f1(V2, 2)} V`, 450, T + 36, {size: 12, w: 500, c: P.ink2, a: 'center'});
    } else {
      const jl = 220, jr = 520, M = 210;
      const main1 = [[L, 215], [L, T], [jl, T]], b1 = [[jl, T], [jr, T]], b2 = [[jl, T], [jl, M], [jr, M], [jr, T]], main2 = [[jr, T], [Rr, T], [Rr, B], [L, B], [L, 215]];
      [main1, b1, b2, main2].forEach(wire);
      dots(main1, I, 0); dots(b1, I1, 0); dots(b2, I2, 0); dots(main2, I, 0);
      [[jl, T], [jr, T]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fillStyle = P.ink; g.fill(); });
      resistor(330, T, 'R₁', `${st.R1} Ω`); resistor(330, M, 'R₂', `${st.R2} Ω`);
      meter(430, T, I1); meter(430, M, I2); meter(360, B, I);
      text(g, `p.d. ${f1(V1, 2)} V`, 330, T + 36, {size: 12, w: 500, c: P.ink2, a: 'center'}); text(g, `p.d. ${f1(V2, 2)} V`, 330, M + 36, {size: 12, w: 500, c: P.ink2, a: 'center'});
    }
    battery(L, 215);
    set('I', `${f1(I, 2)} A`); set('R', `${f1(Rt, 2)} Ω`);
    set('V1', `${f1(V1, 2)} V, ${f1(I1, 2)} A`); set('V2', `${f1(V2, 2)} V, ${f1(I2, 2)} A`);
    set('note', ser ? `Series: the current is the same everywhere (${f1(I, 2)} A). The p.d. is shared: ${f1(V1, 2)} V + ${f1(V2, 2)} V = ${f1(st.V)} V. Total resistance R = R₁ + R₂ = ${st.R1 + st.R2} Ω.`
      : `Parallel: each branch gets the full ${f1(st.V)} V. The currents add: ${f1(I1, 2)} A + ${f1(I2, 2)} A = ${f1(I, 2)} A. The combined resistance (${f1(Rt, 2)} Ω) is less than either resistor.`);
  }, false);
}

/* ---------------- 7. radioactive decay (P5) ---------------- */
function halflife(root) {
  const st = {h: 4, play: true};
  const ui = frame(root, {alt: 'A grid of 400 nuclei decaying beside a graph of undecayed nuclei against time', reads: [['n', 'Undecayed nuclei'], ['t', 'Time'], ['hl', 'Half-lives passed']],
    ctrls: slider('h', 'Half-life', 1, 8, 0.5, st.h, '4.0 s') + btns([['play', '❚❚ Pause'], ['reset', '↺ Start again', 1]])});
  const {g, P, set} = ui;
  const N0 = 400;
  let nuc, t, hist, flash;
  const reset = () => { nuc = new Uint8Array(N0); t = 0; hist = [[0, N0]]; flash = new Float32Array(N0); };
  reset();
  bind(root, st, (k, v) => `${f1(v)} s`, (k, a) => {
    if (k === 'h') reset();
    if (k === 'act:play') { st.play = !st.play; a.textContent = st.play ? '❚❚ Pause' : '▶ Play'; }
    if (k === 'act:reset') { reset(); st.play = true; root.querySelector('[data-sact="play"]').textContent = '❚❚ Pause'; }
  });
  run(ui.cv, g, dt => {
    const tMax = st.h * 5;
    let n = 0;
    if (st.play && t < tMax) {
      t += dt; const p = 1 - Math.exp(-Math.LN2 / st.h * dt);
      for (let i = 0; i < N0; i++) if (!nuc[i] && Math.random() < p) { nuc[i] = 1; flash[i] = 0.5; }
    }
    for (let i = 0; i < N0; i++) { if (!nuc[i]) n++; flash[i] = Math.max(0, flash[i] - dt); }
    if (st.play && t - hist[hist.length - 1][0] > tMax / 120) hist.push([t, n]);
    text(g, '400 unstable nuclei', 22, 28, {size: 20, w: 500, c: P.ink});
    panel(g, 14, 40, 346, 346, P);
    for (let i = 0; i < N0; i++) {
      const x = 32 + (i % 20) * 15.8 + 7, y = 58 + Math.floor(i / 20) * 15.8 + 7;
      if (flash[i] > 0) { g.beginPath(); g.arc(x, y, 6 + (0.5 - flash[i]) * 16, 0, TAU); g.strokeStyle = `rgba(227,154,28,${flash[i] * 1.6})`; g.lineWidth = 2; g.stroke(); }
      g.beginPath(); g.arc(x, y, 5.6, 0, TAU);
      if (nuc[i]) { g.fillStyle = '#dfe7e2'; g.fill(); } else { g.fillStyle = P.s; g.fill(); }
    }
    const A = axes(g, P, {x: 446, y: 70, w: 246, h: 250, x0: 0, x1: tMax, y0: 0, y1: 400, xl: 'time / s', yl: 'undecayed nuclei', title: 'Decay curve', yt: [0, 100, 200, 400], xt: [0, st.h, st.h * 2, st.h * 3, st.h * 4, st.h * 5].map(v => +f1(v, 1))});
    const ideal = []; for (let x = 0; x <= tMax; x += tMax / 80) ideal.push([A.X(x), A.Y(N0 * Math.pow(0.5, x / st.h))]); curve(g, ideal, 'rgba(12,42,26,.22)', 2, [5, 5]);
    for (const [m, s] of [[1, '½'], [2, '¼']]) { const x = A.X(st.h * m), y = A.Y(N0 / Math.pow(2, m)); g.setLineDash([3, 4]); g.strokeStyle = P.amber; g.lineWidth = 1.4; g.beginPath(); g.moveTo(A.X(0), y); g.lineTo(x, y); g.lineTo(x, A.Y(0)); g.stroke(); g.setLineDash([]); text(g, `${s} left after ${m} half-li${m > 1 ? 'ves' : 'fe'}`, x + 6, y - 6, {size: 11.5, w: 600, c: P.ink2}); }
    curve(g, [...hist, [t, n]].map(([x, y]) => [A.X(x), A.Y(y)]), P.s, 3.5);
    marker(g, A.X(t), A.Y(n), P.s);
    set('n', `${n} of ${N0}`); set('t', `${f1(t)} s`); set('hl', f1(t / st.h, 2));
    set('note', 'Decay is random: you cannot say which nucleus goes next, but in every half-life about half of what is left decays. The curve never quite reaches zero, and it is bumpy because each decay is random.');
  });
}

const VIEW = {states, enzyme, photo, rates, waves, circuit, halflife};
export function mountSim(id, box) { (VIEW[id] || states)(box); }
