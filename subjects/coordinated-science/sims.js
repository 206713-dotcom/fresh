// Coordinated Science simulations: live, hands-on models for fourteen syllabus ideas.
// Each draws on one canvas with a control panel beside it. The loop stops by itself when you leave the page
// and pauses while the tab is hidden, so nothing runs in the background.
const W = 720, H = 400, TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a, b) => a + Math.random() * (b - a);
const f1 = (n, d = 1) => (+n).toFixed(d).replace(/^-(?=.*[1-9])/, '−').replace(/^-/, ''); // a real minus sign, and no −0.0

export const SIMS = [
  {id: 'states', strand: 'chem', icon: '🧊', name: 'Particles and temperature', topic: 'C1', blurb: 'Heat ice to steam and watch the particles: vibrating, then sliding, then flying apart. The heating curve draws as you go.'},
  {id: 'osmosis', strand: 'bio', icon: '🥔', name: 'Osmosis in potato cells', topic: 'B3', blurb: 'Put potato in sugar solutions of different strengths. Watch water cross the membrane and find where the mass change is zero.'},
  {id: 'enzyme', strand: 'bio', icon: '⚙️', name: 'Enzyme activity', topic: 'B5', blurb: 'Change temperature and pH. See substrates fit the active site, then watch the enzyme denature.'},
  {id: 'photo', strand: 'bio', icon: '🌿', name: 'Rate of photosynthesis', topic: 'B6', blurb: 'Pondweed under a lamp. Change light, carbon dioxide and temperature, count the bubbles and find the limiting factor.'},
  {id: 'breathing', strand: 'bio', icon: '🫁', name: 'Breathing and exercise', topic: 'B11', blurb: 'Rest, walk, jog or sprint and watch the lungs, ribs and diaphragm. The spirometer trace shows the rate and depth of breathing.'},
  {id: 'electrolysis', strand: 'chem', icon: '🔋', name: 'Electrolysis', topic: 'C4', blurb: 'Ions move to the electrodes. Compare molten lead(II) bromide, brine, dilute sulfuric acid and copper(II) sulfate, with half-equations.'},
  {id: 'rates', strand: 'chem', icon: '⏱️', name: 'Rate of reaction', topic: 'C6', blurb: 'Collision theory live: raise temperature or concentration, add a catalyst and count the successful collisions.'},
  {id: 'titration', strand: 'chem', icon: '⚗️', name: 'Acid–alkali titration', topic: 'C12', blurb: 'Run acid from a burette into alkali, find the end-point with an indicator and watch the pH curve plot live.'},
  {id: 'motion', strand: 'phys', icon: '🚗', name: 'Motion graphs', topic: 'P1', blurb: 'Drive a car with a set speed and acceleration. Distance–time and speed–time graphs draw live: gradient is speed, area is distance.'},
  {id: 'density', strand: 'phys', icon: '⚓', name: 'Density: float or sink', topic: 'P1', blurb: 'Drop blocks of chosen mass and volume into water. Work out ρ = m ÷ V and watch the water level rise by displacement.'},
  {id: 'waves', strand: 'phys', icon: '🌊', name: 'Waves', topic: 'P3', blurb: 'Transverse and longitudinal waves. Change amplitude and frequency, read the wavelength and check v = fλ.'},
  {id: 'refraction', strand: 'phys', icon: '🔦', name: 'Refraction of light', topic: 'P3', blurb: 'Shine a ray into a glass block, read i and r and find n. Use a semicircular block to reach the critical angle.'},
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
  return {cv, g, set, P: theme(root), outs};
}
// colours come from the page's theme, so the canvas matches the text and controls around it
let probe = null; // made on first use, so this module can be imported without a DOM (tests)
const toHex = (c, d) => { probe = probe || document.createElement('canvas').getContext('2d'); probe.fillStyle = d; if (c) probe.fillStyle = c; const h = probe.fillStyle; return h[0] === '#' ? h : d; };
const rgbOf = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
let INK = '#0c2a1a';
function theme(root) {
  const cs = getComputedStyle(root), v = n => cs.getPropertyValue(n).trim();
  const ink = toHex(v('--q-ink'), '#0c2a1a'), [r, gg, b] = rgbOf(ink);
  const s = toHex(v('--s') || v('--k') || v('--accent'), '#17804a'), [sr, sg, sb] = rgbOf(s);
  INK = ink;
  return {s, ink, ink2: toHex(v('--q-ink-2'), '#3a5a48'), mute: toHex(v('--q-ink-3'), '#688a76'), line: v('--q-line') || `rgba(${r},${gg},${b},.12)`,
    a: al => `rgba(${r},${gg},${b},${al})`, soft: `rgba(${sr},${sg},${sb},.12)`, amber: '#e39a1c', red: '#d9483b', blue: '#3d7fd9', prod: '#93a89c', paper: '#fbfdfc'};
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
let MIN = 12; // the smallest letters, in scene units, that come out 12 px tall on this screen
let VW = W;   // width of a one-picture scene (waves, circuit): narrower on phones, which lay it out again
const HALF = 365, CUT = 355, NARROW = 360;
function run(cv, g, tick, split = true) {
  const out = cv.getContext('2d'), off = cv._off;
  let last = performance.now(), mode = '';
  const f = now => {
    if (!cv.isConnected) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!document.hidden) {
      const cw = cv.clientWidth || W, phone = cw < 560, stack = split && phone, m = stack ? 'stack' : phone ? 'narrow' : 'wide', lw = stack ? HALF : phone ? NARROW : W;
      if (m !== mode) { mode = m; cv.style.aspectRatio = `${lw} / ${stack ? H * 2 : H}`; }
      const dpr = Math.min(2, window.devicePixelRatio || 1), k = cw * dpr / lw;
      const vw = Math.round(cw * dpr), vh = Math.round((stack ? H * 2 : H) * k);
      if (cv.width !== vw || cv.height !== vh) { cv.width = vw; cv.height = vh; }
      const ow = Math.round(W * k), oh = Math.round(H * k);
      if (off.width !== ow || off.height !== oh) { off.width = ow; off.height = oh; }
      VW = split ? W : lw; MIN = 12 * lw / cw;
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
function text(g, s, x, y, {size = 13, w = 500, c = INK, a = 'left', b = 'alphabetic', halo = '', tiny = false} = {}) {
  g.font = `${w} ${tiny ? size : Math.max(size, MIN)}px Jost, system-ui, sans-serif`; // tiny: a charge inside an ion, named in the key
  g.textAlign = a; g.textBaseline = b;
  if (halo) { g.strokeStyle = halo; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeText(s, x, y); }
  g.fillStyle = c; g.fillText(s, x, y);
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
  g.strokeStyle = P.a(.07); g.lineWidth = 1;
  for (const v of yt) { g.beginPath(); g.moveTo(x, Y(v)); g.lineTo(x + w, Y(v)); g.stroke(); text(g, String(v).replace('-', '−'), x - 7, Y(v), {size: 11, c: P.mute, a: 'right', b: 'middle'}); }
  for (const v of xt) text(g, String(v), X(v), y + h + 15, {size: 11, c: P.mute, a: 'center'});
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
// a function drawn straight onto a graph, without building an array every frame
function plot(g, X, Y, f, a, b, n, col, width = 3, dash) {
  g.beginPath();
  for (let k = 0; k <= n; k++) { const x = a + (b - a) * k / n, px = X(x), py = Y(f(x)); k ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.strokeStyle = col; g.lineWidth = width; g.lineJoin = 'round'; g.lineCap = 'round'; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]);
}
function line(g, x1, y1, x2, y2, col, width = 1.4, dash) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = col; g.lineWidth = width; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]); }
function arrow(g, x1, y1, x2, y2, col, width = 2.5, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a);
  line(g, x1, y1, x2 - c * head * 0.7, y2 - s * head * 0.7, col, width);
  g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - Math.cos(a - 0.45) * head, y2 - Math.sin(a - 0.45) * head); g.lineTo(x2 - Math.cos(a + 0.45) * head, y2 - Math.sin(a + 0.45) * head); g.closePath(); g.fillStyle = col; g.fill();
}
const DASH = [5, 5];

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
    rrect(g, box.x, box.y, box.w, box.h, 16); g.fillStyle = T > 100 ? '#fff6ef' : T < 0 ? '#eef6fd' : '#f2f9f5'; g.fill(); g.strokeStyle = P.line; g.lineWidth = 1; g.stroke();
    ps.forEach((p, i) => ball(g, p.x, p.y, R - 0.5, kind(i) === 'g' ? P.amber : kind(i) === 'l' ? P.blue : P.s));
    // heating curve
    const A = axes(g, P, {x: 430, y: 62, w: 262, h: 258, x0: 0, x1: 100, y0: -40, y1: 160, xl: 'energy put in →', yl: 'temperature / °C', title: 'Heating curve', yt: [-40, 0, 50, 100, 150]});
    for (const [v, s] of [[0, 'melting point 0 °C'], [100, 'boiling point 100 °C']]) { g.setLineDash([4, 4]); g.strokeStyle = P.a(.25); g.beginPath(); g.moveTo(A.X(0), A.Y(v)); g.lineTo(A.X(100), A.Y(v)); g.stroke(); g.setLineDash([]); text(g, s, A.X(v ? 52 : 99), A.Y(v) - 6, {size: 11, c: P.ink2, a: 'right'}); }
    const pts = []; for (let e = 0; e <= 100; e += 1) pts.push([A.X(e), A.Y(phys(e).T)]);
    curve(g, pts, P.a(.18), 3);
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
      g.fillStyle = d > 0.85 ? '#b9c4bd' : P.s; g.fill(); g.lineWidth = 2; g.strokeStyle = P.a(.15); g.stroke();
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
    g.fillStyle = P.ink2; rrect(g, 30, 128, 22, 44, 5); g.fill(); g.fillStyle = P.ink2; g.fillRect(38, 172, 6, 190); g.fillRect(24, 358, 34, 8);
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
    const hi = []; for (let L = 0; L <= 100; L += 1) hi.push([A.X(L), A.Y(rate(L, 100, 30))]); curve(g, hi, P.a(.25), 2, [5, 5]);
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
    rrect(g, box.x, box.y, box.w, box.h, 16); g.fillStyle = `rgb(${245 + Math.round((st.T - 10) / 7)},${250 - Math.round((st.T - 10) / 10)},247)`; g.fill(); g.strokeStyle = P.line; g.lineWidth = 1; g.stroke();
    prods.forEach(q => { if (q.flash) { g.beginPath(); g.arc(q.x, q.y, 20 * (1 - q.flash / 0.45) + 6, 0, TAU); g.strokeStyle = `rgba(227,154,28,${q.flash * 2})`; g.lineWidth = 3; g.stroke(); } ball(g, q.x, q.y, 5, P.prod); });
    ps.forEach(q => ball(g, q.x, q.y, R, q.k === 'a' ? P.s : P.blue));
    // key
    ball(g, box.x + 16, box.y + box.h + 13, 5, P.s); text(g, 'acid', box.x + 26, box.y + box.h + 17, {size: 11.5, c: P.ink2});
    ball(g, box.x + 76, box.y + box.h + 13, 5, P.blue); text(g, 'metal', box.x + 86, box.y + box.h + 17, {size: 11.5, c: P.ink2});
    ball(g, box.x + 140, box.y + box.h + 13, 4, P.prod); text(g, 'product', box.x + 150, box.y + box.h + 17, {size: 11.5, c: P.ink2});
    const A = axes(g, P, {x: 446, y: 70, w: 246, h: 250, x0: 0, x1: 30, y0: 0, y1: 40, xl: 'time / s', yl: 'product made', title: 'Product against time', xt: [0, 10, 20, 30], yt: [0, 20, 40]});
    if (ghost) { curve(g, ghost.pts.map(([x, y]) => [A.X(x), A.Y(y)]), P.a(.28), 2.5, [6, 5]); const e = ghost.pts[ghost.pts.length - 1]; text(g, 'last run', A.X(e[0]) - 4, A.Y(e[1]) - 8, {size: 11, c: P.mute, a: 'right'}); }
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
  const x0 = 30, mid = 220;
  let time = 0;
  bind(root, st, (k, v) => (k === 'A' ? `${Math.round(v / 2)} cm` : `${f1(v)} Hz`), () => {});
  run(ui.cv, g, dt => {
    time += dt;
    const narrow = VW < W, PX = narrow ? 95 : 200, x1 = VW - 30, step = narrow ? 14 : 22, gap = narrow ? 6 : 9; // the same 3.3 m of rope on every screen
    const v = +st.v, lam = v / st.f, lpx = lam * PX, k = TAU / lpx, w = TAU * st.f;
    panel(g, 14, 40, VW - 28, 346, P);
    text(g, st.mode === 'trans' ? 'Transverse wave' : 'Longitudinal wave', 22, 28, {size: 20, w: 500, c: P.ink});
    const how = st.mode === 'trans' ? ['particles move up and down,', 'the wave moves along →'] : ['particles move back and forth', 'along the direction of the wave →'];
    if (narrow) how.forEach((s, i) => text(g, s, 24, 60 + i * 16, {size: 12, c: P.mute})); else text(g, how.join(' '), 706, 28, {size: 12, c: P.mute, a: 'right'});
    // scale
    for (let m = 0; m <= 3; m += narrow ? 1 : 0.5) { const x = x0 + m * PX; g.strokeStyle = P.a(.12); g.beginPath(); g.moveTo(x, 360); g.lineTo(x, 368); g.stroke(); text(g, `${m} m`, x, 380, {size: 10.5, c: P.mute, a: 'center'}); }
    g.strokeStyle = P.a(.12); g.beginPath(); g.moveTo(x0, 364); g.lineTo(x0 + 3.3 * PX, 364); g.stroke();
    if (st.mode === 'trans') {
      g.setLineDash([5, 6]); g.strokeStyle = P.a(.22); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, mid); g.lineTo(x1, mid); g.stroke(); g.setLineDash([]);
      const y = x => mid - st.A * Math.sin(w * time - k * (x - x0));
      const pts = []; for (let x = x0; x <= x1; x += 3) pts.push([x, y(x)]); curve(g, pts, P.s, 4);
      for (let x = x0; x <= x1; x += step) ball(g, x, y(x), narrow ? 4 : 5, x === x0 + step * 10 ? P.amber : P.s);
      // a crest near the middle for the λ bracket
      // λ: from any point to the next point in the same phase
      const c = x0 + (narrow ? 14 : 30), yb = mid - st.A - 40, yc = y(c);
      g.setLineDash([3, 4]); g.strokeStyle = P.a(.35); g.lineWidth = 1.3; g.beginPath(); g.moveTo(c, yb + 8); g.lineTo(c, yc); g.moveTo(c + lpx, yb + 8); g.lineTo(c + lpx, yc); g.stroke(); g.setLineDash([]);
      g.strokeStyle = P.ink; g.lineWidth = 1.8; g.beginPath(); g.moveTo(c, yb + 8); g.lineTo(c, yb); g.lineTo(c + lpx, yb); g.lineTo(c + lpx, yb + 8); g.stroke();
      rrect(g, c + lpx / 2 - 42, yb - 13, 84, 24, 12); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 1.2; g.stroke();
      text(g, `λ = ${f1(lam, 2)} m`, c + lpx / 2, yb + 4, {size: 13, w: 600, c: P.ink, a: 'center'});
      // A: rest position to the nearest crest
      let cr = x0 + ((((w * time) / k) - lpx / 4) % lpx + lpx) % lpx; if (cr > x1 - 20) cr -= lpx; if (cr < x0) cr += lpx;
      g.strokeStyle = P.amber; g.lineWidth = 2.6; g.beginPath(); g.moveTo(cr, mid); g.lineTo(cr, mid - st.A); g.stroke();
      g.beginPath(); g.moveTo(cr - 6, mid); g.lineTo(cr + 6, mid); g.moveTo(cr - 6, mid - st.A); g.lineTo(cr + 6, mid - st.A); g.stroke();
      text(g, 'amplitude', clamp(cr, x0 + 24, x1 - 24), mid - st.A - 10, {size: 12, w: 600, c: P.amber, a: 'center', halo: P.paper});
      text(g, 'rest position', x1, mid - 8, {size: 11, c: P.mute, a: 'right', halo: P.paper});
    } else {
      for (let x = x0; x <= x1; x += gap) {
        const dx = (st.A / 4) * (PX / 200) * Math.sin(w * time - k * (x - x0)), xx = x + dx;
        g.strokeStyle = Math.abs(x - (x0 + gap * 30)) < 1 ? P.amber : P.s; g.lineWidth = Math.abs(x - (x0 + gap * 30)) < 1 ? 3.5 : 2.2;
        g.beginPath(); g.moveTo(xx, mid - 60); g.lineTo(xx, mid + 60); g.stroke();
      }
      let c = x0 + ((((w * time) / k)) % lpx + lpx) % lpx; if (c + lpx > x1) c -= lpx; if (c < x0) c += lpx;
      if (c + lpx <= x1) {
        g.strokeStyle = P.ink; g.lineWidth = 1.6; g.beginPath(); g.moveTo(c, mid - 78); g.lineTo(c, mid - 86); g.lineTo(c + lpx, mid - 86); g.lineTo(c + lpx, mid - 78); g.stroke();
        rrect(g, c + lpx / 2 - 38, mid - 99, 76, 22, 11); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 1.2; g.stroke();
        text(g, `λ = ${f1(lam, 2)} m`, c + lpx / 2, mid - 84, {size: 12.5, w: 600, c: P.ink, a: 'center'});
        text(g, 'compression', clamp(c, x0 + 26, x1 - 26), mid + 82, {size: 11.5, w: 600, c: P.ink2, a: 'center'}); text(g, 'rarefaction', clamp(c + lpx / 2, x0 + 26, x1 - 26), mid + (lpx < 160 ? 99 : 82), {size: 11.5, c: P.mute, a: 'center'});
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
  const resistor = (x, y, lab, val) => { rrect(g, x - 40, y - 15, 80, 30, 6); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.s; g.lineWidth = 2.5; g.stroke(); text(g, lab, x, y + 5, {size: 13, w: 600, c: P.ink, a: 'center'}); text(g, val, x, y - 24, {size: 12, w: 600, c: P.s, a: 'center'}); };
  const meter = (x, y, I) => { g.beginPath(); g.arc(x, y, 15, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 2; g.stroke(); text(g, 'A', x, y + 5, {size: 14, w: 700, c: P.ink, a: 'center'});
    rrect(g, x - 34, y - 46, 68, 24, 12); g.fillStyle = '#fff'; g.fill(); g.fillStyle = P.soft; g.fill(); g.strokeStyle = P.line; g.lineWidth = 1; g.stroke(); text(g, `${f1(I, 2)} A`, x, y - 29.5, {size: 12.5, w: 600, c: P.s, a: 'center'}); };
  const battery = (x, y) => { g.fillStyle = P.paper; g.fillRect(x - 22, y - 16, 44, 32); g.strokeStyle = P.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 18, y - 6); g.lineTo(x + 18, y - 6); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(x - 9, y + 6); g.lineTo(x + 9, y + 6); g.stroke();
    text(g, '+', x + 26, y - 2, {size: 14, w: 700, c: P.ink}); text(g, `${f1(st.V)} V`, x - 30, y + 5, {size: 13, w: 600, c: P.ink, a: 'right'}); };
  run(ui.cv, g, dt => {
    off += dt;
    const ser = st.mode === 'series';
    const Rt = ser ? st.R1 + st.R2 : 1 / (1 / st.R1 + 1 / st.R2), I = st.V / Rt;
    const I1 = ser ? I : st.V / st.R1, I2 = ser ? I : st.V / st.R2, V1 = ser ? I * st.R1 : st.V, V2 = ser ? I * st.R2 : st.V;
    panel(g, 14, 40, VW - 28, 346, P);
    text(g, ser ? 'Series circuit' : 'Parallel circuit', 22, 28, {size: 20, w: 500, c: P.ink});
    const narrow = VW < W;
    text(g, 'dots show the direction of conventional current', narrow ? 24 : 706, narrow ? 60 : 28, {size: 12, c: P.mute, a: narrow ? 'left' : 'right'});
    const [L, Rr, r1, r2, mx, by] = narrow ? [92, 332, 160, 270, 212, 284] : [110, 610, 270, 450, 360, 215], T = narrow ? 124 : 100, B = 330;
    if (ser) {
      const loop = [[L, 215], [L, T], [Rr, T], [Rr, B], [L, B], [L, 215]];
      wire(loop); dots(loop, I, 0);
      resistor(r1, T, 'R₁', `${st.R1} Ω`); resistor(r2, T, 'R₂', `${st.R2} Ω`);
      meter(mx, B, I);
      text(g, `p.d. ${f1(V1, 2)} V`, r1, T + 36, {size: 12, w: 500, c: P.ink2, a: 'center'}); text(g, `p.d. ${f1(V2, 2)} V`, r2, T + 36, {size: 12, w: 500, c: P.ink2, a: 'center'});
    } else {
      const [jl, jr, rx, ax] = narrow ? [112, 318, 164, 268] : [220, 520, 330, 430], M = narrow ? 222 : 210;
      const main1 = [[L, 215], [L, T], [jl, T]], b1 = [[jl, T], [jr, T]], b2 = [[jl, T], [jl, M], [jr, M], [jr, T]], main2 = [[jr, T], [Rr, T], [Rr, B], [L, B], [L, 215]];
      [main1, b1, b2, main2].forEach(wire);
      dots(main1, I, 0); dots(b1, I1, 0); dots(b2, I2, 0); dots(main2, I, 0);
      [[jl, T], [jr, T]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fillStyle = P.ink; g.fill(); });
      resistor(rx, T, 'R₁', `${st.R1} Ω`); resistor(rx, M, 'R₂', `${st.R2} Ω`);
      meter(ax, T, I1); meter(ax, M, I2); meter(mx, B, I);
      text(g, `p.d. ${f1(V1, 2)} V`, rx, T + 36, {size: 12, w: 500, c: P.ink2, a: 'center'}); text(g, `p.d. ${f1(V2, 2)} V`, rx, M + 36, {size: 12, w: 500, c: P.ink2, a: 'center'});
    }
    battery(L, by);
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
    const ideal = []; for (let x = 0; x <= tMax; x += tMax / 80) ideal.push([A.X(x), A.Y(N0 * Math.pow(0.5, x / st.h))]); curve(g, ideal, P.a(.22), 2, [5, 5]);
    for (const [m, s] of [[1, '½'], [2, '¼']]) { const x = A.X(st.h * m), y = A.Y(N0 / Math.pow(2, m)); g.setLineDash([3, 4]); g.strokeStyle = P.amber; g.lineWidth = 1.4; g.beginPath(); g.moveTo(A.X(0), y); g.lineTo(x, y); g.lineTo(x, A.Y(0)); g.stroke(); g.setLineDash([]); text(g, `${s} left after ${m} half-li${m > 1 ? 'ves' : 'fe'}`, x + 6, y - 6, {size: 11.5, w: 600, c: P.ink2}); }
    curve(g, [...hist, [t, n]].map(([x, y]) => [A.X(x), A.Y(y)]), P.s, 3.5);
    marker(g, A.X(t), A.Y(n), P.s);
    set('n', `${n} of ${N0}`); set('t', `${f1(t)} s`); set('hl', f1(t / st.h, 2));
    set('note', 'Decay is random: you cannot say which nucleus goes next, but in every half-life about half of what is left decays. The curve never quite reaches zero, and it is bumpy because each decay is random.');
  });
}

/* ---------------- 8. osmosis (B3) ---------------- */
function osmosis(root) {
  const ISO = 0.3, st = {c: 0.1};
  const ui = frame(root, {alt: 'Water molecules crossing a partially permeable membrane between a potato cell and a sucrose solution, with a plant cell, a potato cylinder and a graph of percentage change in mass against sucrose concentration', reads: [['pct', 'Change in mass of potato'], ['net', 'Net movement of water'], ['cell', 'The potato cells are']],
    ctrls: slider('c', 'Sucrose solution concentration', 0, 1, 0.05, st.c, '0.10 mol/dm³')});
  const {g, P, set} = ui;
  const pctAt = c => -26 * Math.tanh((c - ISO) / 0.38); // typical class results: no change at about 0.30 mol/dm³
  const pass = c => 0.8 * Math.exp(-1.6 * c); // chance a water molecule at the membrane gets through: lower where there is more solute
  const Z = {x: 22, y: 64, w: 326, h: 120}, M = Z.x + Z.w / 2, XL = Z.x + 4, XR = Z.x + Z.w - 4;
  const water = Array.from({length: 44}, (_, i) => ({s: i % 2, x: i % 2 ? rnd(M + 6, XR) : rnd(XL, M - 6), y: rnd(Z.y + 4, Z.y + Z.h - 4), a: rnd(0, TAU)}));
  const sug = Array.from({length: 18}, (_, i) => ({s: i < 4 ? 0 : 1, x: i < 4 ? rnd(XL + 8, M - 14) : rnd(M + 14, XR - 8), y: rnd(Z.y + 10, Z.y + Z.h - 10), a: rnd(0, TAU)}));
  let pv = pctAt(st.c), nIn = 0, nOut = 0;
  // this is a close-up of a bigger volume: when a molecule crosses, one from the far side of the close-up drifts out of view,
  // and one drifts in on the other side, so neither side runs dry
  const swap = to => { let best = null; for (const q of water) if (q.s === to && (!best || Math.abs(q.x - M) > Math.abs(best.x - M))) best = q; if (best) { best.s = 1 - to; best.x = to ? XL : XR; } };
  bind(root, st, (k, v) => `${f1(v, 2)} mol/dm³`, () => {});
  run(ui.cv, g, dt => {
    const c = st.c, target = pctAt(c), out = Math.min(14, Math.round(c / ISO * 4)), pIn = pass(c), pOut = pass(ISO);
    pv += (target - pv) * Math.min(1, dt * 1.5);
    const fade = Math.exp(-dt / 10); nIn *= fade; nOut *= fade;
    for (const q of water) {
      q.a += rnd(-1, 1) * dt * 4; q.x += Math.cos(q.a) * 60 * dt; q.y += Math.sin(q.a) * 60 * dt;
      if (q.y < Z.y + 4 || q.y > Z.y + Z.h - 4) { q.a = -q.a; q.y = clamp(q.y, Z.y + 4, Z.y + Z.h - 4); }
      if (q.s === 0) {
        if (q.x < XL) { q.x = XL; q.a = Math.PI - q.a; }
        else if (q.x > M - 3) { if (Math.random() < pOut) { q.s = 1; q.x = M + 3; nOut++; swap(1); } else { q.x = M - 3; q.a = Math.PI - q.a; } }
      } else if (q.x > XR) { q.x = XR; q.a = Math.PI - q.a; }
      else if (q.x < M + 3) { if (Math.random() < pIn) { q.s = 0; q.x = M - 3; nIn++; swap(0); } else { q.x = M + 3; q.a = Math.PI - q.a; } }
    }
    for (let i = 0; i < 4 + out; i++) {
      const q = sug[i], lo = q.s ? M + 10 : XL + 6, hi = q.s ? XR - 6 : M - 10;
      q.a += rnd(-1, 1) * dt * 3; q.x += Math.cos(q.a) * 28 * dt; q.y += Math.sin(q.a) * 28 * dt;
      if (q.x < lo || q.x > hi) { q.a = Math.PI - q.a; q.x = clamp(q.x, lo, hi); }
      if (q.y < Z.y + 9 || q.y > Z.y + Z.h - 9) { q.a = -q.a; q.y = clamp(q.y, Z.y + 9, Z.y + Z.h - 9); }
    }
    const tint = `rgba(242,179,61,${f1(0.08 + 0.3 * c, 3)})`;
    // close-up of the membrane
    text(g, 'Osmosis in potato cells', 22, 28, {size: 20, w: 500, c: P.ink});
    panel(g, 14, 40, 340, 346, P);
    text(g, 'inside a cell (cell sap)', XL, Z.y - 8, {size: 11.5, w: 600, c: P.ink2});
    text(g, 'sucrose solution', XR, Z.y - 8, {size: 11.5, w: 600, c: P.ink2, a: 'right'});
    g.save(); rrect(g, Z.x, Z.y, Z.w, Z.h, 12); g.clip();
    g.fillStyle = '#eaf5e4'; g.fillRect(Z.x, Z.y, Z.w / 2, Z.h);
    g.fillStyle = '#fdfbf4'; g.fillRect(M, Z.y, Z.w / 2, Z.h); g.fillStyle = tint; g.fillRect(M, Z.y, Z.w / 2, Z.h);
    for (let i = 0; i < 4 + out; i++) ball(g, sug[i].x, sug[i].y, 7, P.amber);
    for (const q of water) ball(g, q.x, q.y, 3.4, P.blue, Math.min(1, 0.15 + (q.s ? XR - q.x : q.x - XL) / 18));
    g.restore();
    rrect(g, Z.x, Z.y, Z.w, Z.h, 12); g.strokeStyle = P.line; g.lineWidth = 1; g.stroke();
    line(g, M, Z.y + 2, M, Z.y + Z.h - 2, P.s, 4, [9, 6]);
    const ky = Z.y + Z.h + 16;
    ball(g, XL + 4, ky - 4, 3.4, P.blue); text(g, 'water', XL + 12, ky, {size: 11, c: P.ink2});
    text(g, 'partially permeable membrane', M, ky, {size: 11.5, w: 600, c: P.s, a: 'center'});
    ball(g, XR - 50, ky - 4, 5.5, P.amber); text(g, 'sucrose', XR, ky, {size: 11, c: P.ink2, a: 'right'});
    const net = Math.abs(c - ISO) < 0.026 ? 0 : c < ISO ? 1 : -1, ay = ky + 22;
    text(g, `last 10 s: in ${Math.round(nIn)}, out ${Math.round(nOut)}`, XL, ay + 4, {size: 11, c: P.mute});
    if (net) { arrow(g, M + 30 * net, ay, M - 30 * net, ay, P.blue, 3.5, 11); text(g, 'net flow of water', M + 42, ay + 4, {size: 11.5, w: 600, c: P.blue}); }
    else { arrow(g, M - 28, ay - 4, M + 28, ay - 4, P.blue, 2, 8); arrow(g, M + 28, ay + 4, M - 28, ay + 4, P.blue, 2, 8); text(g, 'equal both ways', M + 42, ay + 4, {size: 11.5, w: 600, c: P.blue}); }
    // one plant cell
    const turg = clamp(pv / 17, 0, 1), plas = clamp((-pv - 8) / 14, 0, 1), cx = 30, cy = 240, cw = 138, ch = 122;
    rrect(g, cx, cy, cw, ch, 10); g.fillStyle = '#fdfbf4'; g.fill(); g.fillStyle = tint; g.fill();
    const gap = 5 + plas * 20, r0 = 8 + plas * 26, vi = gap + 12 - turg * 5 + clamp(-pv, 0, 30) * 0.35;
    rrect(g, cx + gap, cy + gap, cw - 2 * gap, ch - 2 * gap, r0); g.fillStyle = '#e4f1d6'; g.fill(); g.strokeStyle = P.s; g.lineWidth = 1.6; g.stroke();
    rrect(g, cx + vi, cy + vi, cw - 2 * vi, ch - 2 * vi, Math.max(6, r0 - 6)); g.fillStyle = '#d3e3f6'; g.fill(); g.strokeStyle = 'rgba(63,127,214,.5)'; g.lineWidth = 1.2; g.stroke();
    if (cw - 2 * vi > 56) text(g, 'vacuole', cx + cw / 2, cy + ch / 2 + 4, {size: 11, c: '#41618a', a: 'center'});
    g.beginPath(); g.arc(cx + gap + 13, cy + gap + 13, 6, 0, TAU); g.fillStyle = '#7f9d6a'; g.fill();
    rrect(g, cx, cy, cw, ch, 10); g.strokeStyle = '#8a7a3a'; g.lineWidth = 5 + turg; g.stroke();
    const state = target >= 2 ? 'Turgid' : target >= -8 ? 'Flaccid' : 'Plasmolysed';
    text(g, `one cell: ${state.toLowerCase()}`, cx + cw / 2, 380, {size: 12, w: 600, c: P.ink, a: 'center'});
    // potato cylinder in the solution
    rrect(g, 184, 248, 164, 112, 12); g.fillStyle = '#fdfbf4'; g.fill(); g.fillStyle = tint; g.fill(); g.strokeStyle = P.line; g.lineWidth = 1; g.stroke();
    text(g, 'potato cylinder', 194, 266, {size: 11, c: P.mute});
    const k = 1 + pv / 100, L0 = 112, Lc = L0 * k, Hc = 30 * (1 + pv / 250);
    rrect(g, 266 - L0 / 2, 310 - 15, L0, 30, 15); g.setLineDash([4, 4]); g.strokeStyle = P.a(.35); g.lineWidth = 1.2; g.stroke(); g.setLineDash([]);
    rrect(g, 266 - Lc / 2, 310 - Hc / 2, Lc, Hc, Hc / 2); g.fillStyle = '#f1dfa6'; g.fill(); g.strokeStyle = '#c49a45'; g.lineWidth = 2; g.stroke();
    text(g, 'dashed: size at the start', 266, 350, {size: 10.5, c: P.mute, a: 'center'});
    text(g, `2.00 g → ${f1(2 * (1 + target / 100), 2)} g`, 266, 380, {size: 12, w: 600, c: P.ink, a: 'center'});
    // graph
    const A = axes(g, P, {x: 446, y: 70, w: 246, h: 250, x0: 0, x1: 1, y0: -30, y1: 20, xl: 'sucrose concentration / mol/dm³', yl: '% change in mass', title: 'Change in mass of potato', xt: [0, 0.2, 0.4, 0.6, 0.8, 1], yt: [-30, -20, -10, 0, 10, 20]});
    line(g, A.X(0), A.Y(0), A.X(1), A.Y(0), P.ink2, 1.4);
    text(g, 'gains mass', A.X(0.98), A.Y(15), {size: 11.5, w: 600, c: P.blue, a: 'right'});
    text(g, 'loses mass', A.X(0.03), A.Y(-25), {size: 11.5, w: 600, c: P.red});
    plot(g, A.X, A.Y, pctAt, 0, 1, 50, P.s, 3);
    line(g, A.X(ISO), A.Y(0), A.X(ISO), A.Y(-30), P.amber, 1.4, [4, 4]);
    text(g, 'no net movement', A.X(ISO) + 7, A.Y(0) - 8, {size: 11, c: P.ink2});
    text(g, `≈ ${f1(ISO, 2)}`, A.X(ISO) + 5, A.Y(-30) - 6, {size: 11, w: 600, c: P.amber});
    marker(g, A.X(c), A.Y(target), P.s);
    set('pct', `${target >= 0 ? '+' : '−'}${f1(Math.abs(target))} %`);
    set('net', net > 0 ? 'Into the cells' : net < 0 ? 'Out of the cells' : 'None (equal both ways)');
    set('cell', state);
    set('note', net > 0 ? `This solution is more dilute than the cell sap, so it has a higher water potential. Water moves into the cells by osmosis through the partially permeable membrane. The cells swell until the cell wall stops them: they become turgid and the potato gains mass. Sucrose molecules are too big to pass through.`
      : net < 0 ? `This solution is more concentrated than the cell sap, so it has a lower water potential. Water leaves the cells by osmosis. The cells become flaccid${state === 'Plasmolysed' ? ', and here the membrane and cytoplasm pull away from the cell wall: the cells are plasmolysed' : ''}. The potato loses mass.`
      : 'The solution has the same water potential as the cell sap. Water molecules still cross the membrane, but equally in both directions, so there is no net movement and no change in mass. Read this concentration from the graph where the line crosses zero.');
  });
}

/* ---------------- 9. breathing and exercise (B11) ---------------- */
function breathing(root) {
  const LV = {rest: 0, walk: 0.35, jog: 0.7, sprint: 1};
  const st = {lv: 'rest'};
  const ui = frame(root, {alt: 'A chest with lungs, ribs and diaphragm moving with each breath, beside a trace of the volume of air in the lungs against time', reads: [['rate', 'Breathing rate'], ['depth', 'Depth (air per breath)'], ['vent', 'Air breathed per minute'], ['co2', 'CO₂ in the blood']],
    ctrls: seg('lv', 'Physical activity', [['rest', 'Resting'], ['walk', 'Walking'], ['jog', 'Jogging'], ['sprint', 'Sprinting']], 'rest')});
  const {g, P, set} = ui;
  const N = 200, buf = new Float32Array(N); // the last 20 s, one sample every 0.1 s
  let n = 0, head = 0, acc = 0, co2 = 0, drive = 0, ph = 0;
  bind(root, st, () => '', () => {});
  const rib = (side, y, lift) => { // one rib curving from the breastbone round the side of the chest
    g.beginPath(); g.moveTo(184 + side * 8, y); g.quadraticCurveTo(184 + side * 92, y - 16 - lift, 184 + side * 116, y + 26 - lift * 0.6); g.stroke();
  };
  run(ui.cv, g, dt => {
    const L = LV[st.lv];
    co2 += (L - co2) * Math.min(1, dt / 4); // muscles make more CO₂; it builds up (or clears) over a few seconds
    drive += (co2 - drive) * Math.min(1, dt / 1.5); // the brain responds to the CO₂ level
    const rate = 12 + 28 * drive, depth = 0.5 + 2.5 * drive, base = 2.4 - 0.9 * drive;
    ph = (ph + TAU * rate / 60 * dt) % TAU;
    const f = (1 - Math.cos(ph)) / 2, vol = base + depth * f, inhale = Math.sin(ph) > 0;
    acc += dt; while (acc >= 0.1) { acc -= 0.1; buf[head] = vol; head = (head + 1) % N; n = Math.min(N, n + 1); }
    text(g, 'Breathing system', 22, 28, {size: 20, w: 500, c: P.ink});
    panel(g, 14, 40, 340, 346, P);
    // chest
    rrect(g, 52, 104, 264, 270, 70); g.fillStyle = '#fbefe6'; g.fill(); g.strokeStyle = '#e2c6b2'; g.lineWidth = 2; g.stroke();
    // trachea and bronchi
    g.strokeStyle = '#e2a99c'; g.lineWidth = 11; g.lineCap = 'round';
    g.beginPath(); g.moveTo(184, 148); g.lineTo(150, 182); g.moveTo(184, 148); g.lineTo(218, 182); g.stroke();
    g.fillStyle = '#f3d1c8'; g.fillRect(176, 52, 16, 98); g.strokeStyle = '#c98d80'; g.lineWidth = 1.5; g.strokeRect(176, 52, 16, 98);
    for (let y = 58; y < 148; y += 9) line(g, 177, y, 191, y, '#d9a597', 2);
    // lungs grow and shrink with the volume of air in them
    const s = 0.84 + 0.17 * (vol - 1.5) / 3.1, ry = 96 * s, rx = 54 * s;
    for (const lx of [128, 240]) {
      g.beginPath(); g.ellipse(lx, 236, rx, ry, 0, 0, TAU); g.fillStyle = '#f2aca2'; g.fill(); g.strokeStyle = '#d27a70'; g.lineWidth = 2; g.stroke();
      g.strokeStyle = 'rgba(178,84,74,.45)'; g.lineWidth = 2;
      const d = lx < 184 ? -1 : 1;
      g.beginPath(); g.moveTo(184 + d * 30, 180); g.lineTo(lx, 214); g.lineTo(lx + d * 24 * s, 262); g.moveTo(lx, 214); g.lineTo(lx - d * 14 * s, 270); g.moveTo(lx + d * 4, 232); g.lineTo(lx + d * 34 * s, 226); g.stroke();
    }
    text(g, 'lung', 262, 250, {size: 12, w: 600, c: '#8a3a32', a: 'center'});
    // heart sits between the lungs, a little to the left of the body (the right of the picture)
    g.beginPath(); g.ellipse(200, 270, 22, 27, -0.5, 0, TAU); g.fillStyle = '#c94a4a'; g.fill();
    // ribs lift up and out when breathing in
    const lift = f * (3 + 7 * drive);
    g.strokeStyle = 'rgba(196,170,140,.95)'; g.lineWidth = 5; g.lineCap = 'round';
    for (let k = 0; k < 5; k++) { rib(-1, 150 + k * 36, lift); rib(1, 150 + k * 36, lift); }
    // diaphragm: contracts and flattens when breathing in
    const yD = 334, dome = 48 - f * (18 + 14 * drive);
    g.save(); rrect(g, 52, 104, 264, 270, 70); g.clip();
    g.beginPath(); g.moveTo(54, yD); g.quadraticCurveTo(184, yD - dome * 2, 314, yD); g.lineTo(314, 372); g.lineTo(54, 372); g.closePath(); g.fillStyle = '#fbefe6'; g.fill();
    g.beginPath(); g.moveTo(54, yD); g.quadraticCurveTo(184, yD - dome * 2, 314, yD); g.strokeStyle = '#b7614f'; g.lineWidth = 5; g.stroke();
    g.restore();
    text(g, 'diaphragm', 184, yD - dome + 30, {size: 12, w: 600, c: '#8a3a32', a: 'center'});
    // labels
    text(g, 'trachea', 200, 70, {size: 11.5, w: 600, c: P.ink2});
    text(g, 'bronchus', 214, 96, {size: 11.5, w: 600, c: P.ink2}); line(g, 222, 100, 207, 164, P.a(.4), 1.2);
    text(g, 'ribs and', 24, 64, {size: 11.5, w: 600, c: P.ink2}); text(g, 'intercostal muscles', 24, 79, {size: 11.5, w: 600, c: P.ink2});
    line(g, 60, 84, 96, 150, P.a(.4), 1.2);
    text(g, inhale ? 'breathing in' : 'breathing out', 346, 64, {size: 12.5, w: 600, c: inhale ? P.s : P.amber, a: 'right'});
    arrow(g, 330, inhale ? 74 : 104, 330, inhale ? 104 : 74, inhale ? P.s : P.amber, 2.5, 8);
    // spirometer trace
    const A = axes(g, P, {x: 446, y: 70, w: 246, h: 250, x0: 0, x1: 20, y0: 0, y1: 6, xl: 'time / s', yl: 'volume of air in lungs / dm³', title: 'Lung volume (spirometer trace)', xt: [0, 5, 10, 15, 20], yt: [0, 1, 2, 3, 4, 5, 6]});
    g.beginPath();
    for (let i = 0; i < n; i++) { const v = buf[(head - n + i + N) % N], x = A.X(i / 10), y = A.Y(v); i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.strokeStyle = P.s; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke();
    if (n) marker(g, A.X((n - 1) / 10), A.Y(vol), P.s);
    // bracket showing the depth of one breath
    const bx = A.X(20) + 6, yt = A.Y(base + depth), yb = A.Y(base);
    line(g, bx - 4, yt, bx + 3, yt, P.amber, 2); line(g, bx - 4, yb, bx + 3, yb, P.amber, 2); line(g, bx, yt, bx, yb, P.amber, 2);
    text(g, `depth ${f1(depth)} dm³`, bx + 4, yt - 8, {size: 11.5, w: 600, c: P.amber, a: 'right'});
    set('rate', `${Math.round(rate)} breaths/min`);
    set('depth', `${f1(depth)} dm³`);
    set('vent', `${Math.round(rate * depth)} dm³/min`);
    const rising = L - co2 > 0.06, falling = co2 - L > 0.06;
    set('co2', rising ? 'Rising' : falling ? 'Falling' : co2 < 0.1 ? 'Normal' : 'Higher than at rest');
    set('note', rising ? 'You have started to work harder. Muscles respire faster and make more carbon dioxide. The brain detects the higher CO₂ concentration in the blood and makes you breathe faster and more deeply.'
      : falling ? 'Recovering: the extra carbon dioxide is being breathed out, so breathing slowly returns to the resting rate and depth.'
      : L === 0 ? 'At rest: about 12 breaths a minute, about 0.5 dm³ each. Breathing in, the intercostal muscles move the ribs up and out and the diaphragm contracts and flattens, so the chest volume increases and air is drawn in.'
      : `During exercise the muscles respire faster and make more CO₂. The brain detects the rise in CO₂ in the blood, so breathing gets faster and deeper: now about ${Math.round(rate)} breaths a minute of ${f1(depth)} dm³ each. More oxygen reaches the blood and CO₂ is removed faster.`);
  });
}

/* ---------------- 10. electrolysis (C4) ---------------- */
function electrolysis(root) {
  // label, charge shown on the ion, colour, radius
  const ION = {Pb: ['Pb²⁺', '2+', '#66727d', 9], Br: ['Br⁻', '−', '#b5561f', 8], Na: ['Na⁺', '+', '#7b5cc4', 8], Cl: ['Cl⁻', '−', '#5f9e2f', 8],
    H: ['H⁺', '+', '#d9483b', 6.5], OH: ['OH⁻', '−', '#1b9aa0', 7], SO4: ['SO₄²⁻', '2−', '#b8920f', 10], Cu: ['Cu²⁺', '2+', '#2b78c9', 9]};
  // bubble fill, outline, bubbles per electron compared with hydrogen
  const GAS = {H2: ['rgba(255,255,255,.92)', '#6c8fb8', 1], O2: ['rgba(255,255,255,.92)', '#8a9aa8', 0.5], Cl2: ['rgba(222,236,160,.95)', '#8fae3a', 1], Br2: ['rgba(206,120,64,.9)', '#9a4a1a', 1]};
  const GASY = {y0: 0, y1: 80, yt: [0, 20, 40, 60, 80], gy: 'volume of gas / cm³', gt: 'Volume of gas made'};
  const CUY = {y0: -0.25, y1: 0.25, yt: [-0.2, -0.1, 0, 0.1, 0.2], gy: 'change in mass / g', gt: 'Change in mass of each electrode'};
  const MODE = {
    pbbr2: {t: 'Molten lead(II) bromide (heated)', ions: [['Pb', 9], ['Br', 18]], dc: 'Pb', da: 'Br', ag: 'Br2', heat: true, liq: '#f3e6c8', cat: 'lead', an: 'bromine',
      prod: 'Lead and bromine', ceq: 'Pb²⁺ + 2e⁻ → Pb', aeq: '2Br⁻ → Br₂ + 2e⁻', y0: 0, y1: 0.7, yt: [0, 0.2, 0.4, 0.6], gy: 'mass made / g', gt: 'Mass of each product',
      ser: [['lead', '#66727d', e => e / 2 * 207], ['bromine', '#b5561f', e => e / 2 * 160]], see: ['Cathode: molten lead collects at the bottom.', 'Anode: red-brown bromine vapour.'],
      note: 'The solid is melted so the ions can move. Pb²⁺ ions move to the cathode, gain electrons (reduction) and form molten lead, which sinks. Br⁻ ions move to the anode and lose electrons, giving red-brown bromine.'},
    nacl: {t: 'Concentrated sodium chloride solution', ions: [['Na', 10], ['Cl', 10], ['H', 4], ['OH', 4]], dc: 'H', da: 'Cl', cg: 'H2', ag: 'Cl2', liq: '#edf4fa', cat: 'hydrogen', an: 'chlorine',
      prod: 'Hydrogen and chlorine', ceq: '2H⁺ + 2e⁻ → H₂', aeq: '2Cl⁻ → Cl₂ + 2e⁻', ...GASY,
      ser: [['hydrogen', '#3d7fd9', e => e / 2 * 24000], ['chlorine', '#7ea32c', e => e / 2 * 24000]], see: ['Bubbles of gas at both electrodes.', 'Anode gas is pale yellow-green, bleaches litmus.'],
      note: 'Water also gives H⁺ and OH⁻ ions. Hydrogen is less reactive than sodium, so H⁺ is discharged at the cathode, not Na⁺. Chlorine forms at the anode. Na⁺ and OH⁻ are left behind, so the solution becomes sodium hydroxide.'},
    h2so4: {t: 'Dilute sulfuric acid', ions: [['H', 12], ['SO4', 6], ['OH', 4]], dc: 'H', da: 'OH', cg: 'H2', ag: 'O2', liq: '#edf4fa', cat: 'hydrogen', an: 'oxygen',
      prod: 'Hydrogen and oxygen', ceq: '2H⁺ + 2e⁻ → H₂', aeq: '4OH⁻ → O₂ + 2H₂O + 4e⁻', ...GASY,
      ser: [['hydrogen', '#3d7fd9', e => e / 2 * 24000], ['oxygen', '#d9483b', e => e / 4 * 24000]], see: ['Bubbles of gas at both electrodes.', 'Twice the volume at the cathode as the anode.'],
      note: 'H⁺ ions gain electrons at the cathode to give hydrogen. At the anode OH⁻ ions lose electrons to give oxygen. Two electrons make one H₂ but four are needed for one O₂, so you collect twice the volume of hydrogen.'},
    cuc: {t: 'Copper(II) sulfate, carbon electrodes', ions: [['Cu', 10], ['SO4', 10], ['H', 3], ['OH', 3]], dc: 'Cu', da: 'OH', ag: 'O2', blue: true, coat: true, cat: 'copper', an: 'oxygen',
      prod: 'Copper and oxygen', ceq: 'Cu²⁺ + 2e⁻ → Cu', aeq: '4OH⁻ → O₂ + 2H₂O + 4e⁻', ...CUY,
      ser: [['cathode', '#b8643c', e => e / 2 * 64], ['anode', '#3e4349', () => 0]], see: ['Cathode: a pink-brown copper coating forms.', 'Anode: bubbles. The blue colour fades.'],
      note: 'Copper is less reactive than hydrogen, so Cu²⁺ is discharged at the cathode and a pink-brown coating of copper forms. Oxygen bubbles off the anode. Cu²⁺ ions are used up, so the blue colour fades and the solution becomes acidic.'},
    cucu: {t: 'Copper(II) sulfate, copper electrodes', ions: [['Cu', 10], ['SO4', 10], ['H', 3], ['OH', 3]], dc: 'Cu', da: '', cuA: true, blue: true, coat: true, cat: 'copper', an: 'dissolves',
      prod: 'Copper moves from anode to cathode', ceq: 'Cu²⁺ + 2e⁻ → Cu', aeq: 'Cu → Cu²⁺ + 2e⁻', ...CUY,
      ser: [['cathode', '#b8643c', e => e / 2 * 64], ['anode', '#7a4a2a', e => -e / 2 * 64]], see: ['Cathode gains mass; anode loses the same mass.', 'No gas forms. The blue colour stays the same.'],
      note: 'The copper anode dissolves: its atoms lose electrons and become Cu²⁺ ions. At the cathode Cu²⁺ ions gain electrons and copper is deposited. Ions are added as fast as they are removed, so the blue colour stays the same. This is how copper is purified.'},
  };
  const st = {m: 'pbbr2', I: 0.5, play: true};
  const ui = frame(root, {alt: 'An electrolysis cell: ions move to the electrodes, with products forming and a graph of the amount of product against time', reads: [['prod', 'Products'], ['ceq', 'At the cathode (−)'], ['aeq', 'At the anode (+)'], ['t', 'Time and charge']],
    ctrls: seg('m', 'Electrolyte', [['pbbr2', 'Molten PbBr₂'], ['nacl', 'Conc. NaCl(aq)'], ['h2so4', 'Dilute H₂SO₄'], ['cuc', 'CuSO₄(aq), carbon'], ['cucu', 'CuSO₄(aq), copper']], 'pbbr2')
      + slider('I', 'Current', 0.2, 1, 0.1, st.I, '0.5 A') + btns([['play', '❚❚ Pause'], ['reset', '↺ Start again', 1]])});
  const {g, P, set} = ui;
  const LX0 = 53, LX1 = 315, LS = 168, LB = 358, CX = 106, AX = 262, EW = 7, ET = 118, EB = 322;
  const pool = Array.from({length: 40}, () => ({on: false, k: '', x: 0, y: 0, a: 0}));
  const bub = Array.from({length: 48}, () => ({on: false, x: 0, y: 0, r: 0, gk: ''}));
  const puffs = Array.from({length: 14}, () => ({on: false, x: 0, y: 0, t: 0}));
  const drops = Array.from({length: 8}, () => ({on: false, x: 0, y: 0}));
  const flashes = Array.from({length: 10}, () => ({on: false, x: 0, y: 0, t: 0}));
  const hist = new Float64Array(121); // electrons passed (mol) every 5 s of the experiment
  let ne = 0, tE = 0, nh = 1, accC = 0, accA = 0, accD = 0, eOff = 0;
  const free = list => list.find(o => !o.on);
  const place = (q, k, x, y) => { q.on = true; q.k = k; q.x = x ?? rnd(126, 242); q.y = y ?? rnd(LS + 12, LB - 12); q.a = rnd(0, TAU); };
  function reset() {
    const md = MODE[st.m]; pool.forEach(q => (q.on = false)); bub.forEach(q => (q.on = false)); puffs.forEach(q => (q.on = false)); drops.forEach(q => (q.on = false));
    let i = 0; for (const [k, n] of md.ions) for (let j = 0; j < n; j++) place(pool[i++], k, rnd(LX0 + 12, LX1 - 12));
    ne = 0; tE = 0; nh = 1; hist[0] = 0;
  }
  reset();
  const playBtn = () => root.querySelector('[data-sact="play"]');
  bind(root, st, (k, v) => `${f1(v)} A`, (k, a) => {
    if (k === 'm') { reset(); st.play = true; playBtn().textContent = '❚❚ Pause'; }
    if (k === 'act:play') { if (tE >= 600) { reset(); st.play = true; } else st.play = !st.play; a.textContent = st.play ? '❚❚ Pause' : '▶ Run'; }
    if (k === 'act:reset') { reset(); st.play = true; playBtn().textContent = '❚❚ Pause'; }
  });
  const pushOut = (q, ex, half, r) => { q.x = ex + (q.x >= ex ? 1 : -1) * (half + r); q.a = Math.PI - q.a; };
  const wireDots = (x1, y1, x2, y2, x3, y3, ph) => { // electrons along a two-segment wire
    const l1 = Math.abs(x2 - x1) + Math.abs(y2 - y1), l2 = Math.abs(x3 - x2) + Math.abs(y3 - y2);
    for (let d = ph; d < l1 + l2; d += 22) {
      const [x, y] = d < l1 ? [x1 + (x2 - x1) * d / l1, y1 + (y2 - y1) * d / l1] : [x2 + (x3 - x2) * (d - l1) / l2, y2 + (y3 - y2) * (d - l1) / l2];
      g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fillStyle = P.amber; g.fill();
    }
  };
  run(ui.cv, g, dt => {
    const md = MODE[st.m], go = st.play && tE < 600, I = st.I;
    if (go) {
      const d = dt * 20; tE = Math.min(600, tE + d); ne += I * d / 96500; // 1 s on screen = 20 s of the experiment
      while (nh <= 120 && nh * 5 <= tE) hist[nh++] = ne;
      if (tE >= 600) { st.play = false; playBtn().textContent = '▶ Run again'; }
    }
    const mCu = ne / 2 * 64, frac = md.blue && !md.cuA ? Math.max(0, 1 - ne / 2 / 0.004) : 1;
    const ct = md.coat ? 1.5 + 8 * Math.min(1, mCu / 0.2) : 0, aw = md.cuA ? Math.max(3, EW - 4 * Math.min(1, mCu / 0.2)) : EW;
    const drift = go ? 10 + 26 * I : 0;
    let cuN = 0; for (const q of pool) if (q.on && q.k === 'Cu') cuN++;
    const cuT = Math.round(10 * frac);
    for (const q of pool) {
      if (!q.on) continue;
      const ion = ION[q.k], r = ion[3], pos = ion[1].includes('+');
      q.a += rnd(-1, 1) * dt * 5;
      q.x += (Math.cos(q.a) * 24 + Math.sign((pos ? CX : AX) - q.x) * drift) * dt; q.y += Math.sin(q.a) * 24 * dt;
      if (q.y > EB) q.y -= drift * 0.4 * dt;
      if (q.x < LX0 + r || q.x > LX1 - r) { q.a = Math.PI - q.a; q.x = clamp(q.x, LX0 + r, LX1 - r); }
      if (q.y < LS + r || q.y > LB - r) { q.a = -q.a; q.y = clamp(q.y, LS + r, LB - r); }
      if (q.y < EB + r && Math.abs(q.x - CX) < EW + ct + r) {
        if (go && pos && q.k === md.dc) {
          const fl = free(flashes); if (fl) { fl.on = true; fl.x = CX + (q.x >= CX ? EW + ct : -EW - ct); fl.y = q.y; fl.t = 0.4; }
          if (md.cuA) place(q, 'Cu', AX - aw - 12, rnd(LS + 14, EB - 6));
          else if (q.k === 'Cu' && cuN > cuT) { q.on = false; cuN--; }
          else place(q, q.k);
        } else pushOut(q, CX, EW + ct, r);
      } else if (q.y < EB + r && Math.abs(q.x - AX) < aw + r) {
        if (go && !pos && q.k === md.da) {
          const fl = free(flashes); if (fl) { fl.on = true; fl.x = AX + (q.x >= AX ? aw : -aw); fl.y = q.y; fl.t = 0.4; }
          place(q, q.k);
        } else pushOut(q, AX, aw, r);
      }
    }
    // products, paced by the charge that flows
    if (go) {
      if (md.cg) { accC += dt * 7 * I * GAS[md.cg][2]; while (accC >= 1) { accC--; const b = free(bub); if (b) { b.on = true; b.gk = md.cg; b.r = rnd(2.5, 4.5); b.x = CX + (Math.random() < 0.5 ? -1 : 1) * (EW + b.r + 1); b.y = rnd(LS + 14, EB - 4); } } }
      if (md.ag) { accA += dt * 7 * I * GAS[md.ag][2]; while (accA >= 1) { accA--; const b = free(bub); if (b) { b.on = true; b.gk = md.ag; b.r = rnd(2.5, 4.5); b.x = AX + (Math.random() < 0.5 ? -1 : 1) * (EW + b.r + 1); b.y = rnd(LS + 14, EB - 4); } } }
      if (md.heat) { accD += dt * 2.5 * I; while (accD >= 1) { accD--; const d = free(drops); if (d) { d.on = true; d.x = CX + rnd(-4, 4); d.y = EB + 4; } } }
      eOff = (eOff + dt * (20 + 50 * I)) % 22;
    }
    for (const b of bub) if (b.on) { b.y -= (36 + b.r * 6) * dt; if (b.y < LS + 2) { b.on = false; if (b.gk === 'Br2') { const p = free(puffs); if (p) { p.on = true; p.x = b.x; p.y = LS - 4; p.t = 0; } } } }
    for (const p of puffs) if (p.on && (p.t += dt) > 2.6) p.on = false; else if (p.on) p.y -= 16 * dt;
    for (const d of drops) if (d.on && (d.y += 70 * dt) > LB - 8) d.on = false;
    for (const fl of flashes) if (fl.on && (fl.t -= dt) <= 0) fl.on = false;
    // picture
    text(g, 'Electrolysis', 22, 28, {size: 20, w: 500, c: P.ink});
    text(g, md.t, 354, 28, {size: 11.5, c: P.mute, a: 'right'});
    panel(g, 14, 40, 340, 346, P);
    g.strokeStyle = P.ink2; g.lineWidth = 2.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(AX, ET); g.lineTo(AX, 67); g.lineTo(224, 67); g.moveTo(144, 67); g.lineTo(CX, 67); g.lineTo(CX, ET); g.stroke();
    if (go) { wireDots(AX, ET, AX, 67, 224, 67, eOff); wireDots(144, 67, CX, 67, CX, ET, eOff); }
    rrect(g, 144, 50, 80, 34, 10); g.fillStyle = P.ink2; g.fill();
    text(g, 'd.c.', 184, 72, {size: 12, w: 600, c: '#fff', a: 'center'});
    text(g, '−', 136, 60, {size: 15, w: 700, c: P.ink, a: 'right'}); text(g, '+', 232, 60, {size: 15, w: 700, c: P.ink});
    arrow(g, AX + 13, 104, AX + 13, 82, P.amber, 2, 7); text(g, 'e⁻', AX + 20, 98, {size: 11.5, w: 600, c: P.amber});
    arrow(g, CX - 13, 82, CX - 13, 104, P.amber, 2, 7); text(g, 'e⁻', CX - 20, 98, {size: 11.5, w: 600, c: P.amber, a: 'right'});
    g.fillStyle = md.blue ? `rgba(43,120,201,${f1(0.1 + 0.34 * frac, 3)})` : md.liq; g.fillRect(LX0, LS, LX1 - LX0, LB - LS);
    g.strokeStyle = P.ink2; g.lineWidth = 2.5; g.beginPath(); g.moveTo(50, 140); g.lineTo(50, 362); g.lineTo(318, 362); g.lineTo(318, 140); g.stroke();
    if (md.heat) for (const fx of [130, 184, 238]) { g.beginPath(); g.moveTo(fx - 9, 384); g.quadraticCurveTo(fx - 6, 370, fx, 365); g.quadraticCurveTo(fx + 6, 370, fx + 9, 384); g.fillStyle = 'rgba(227,154,28,.85)'; g.fill(); }
    const eCol = md.cuA ? '#c27a46' : '#3e4349';
    g.fillStyle = eCol; g.fillRect(CX - EW, ET, EW * 2, EB - ET);
    if (ct) { g.fillStyle = '#b8643c'; g.fillRect(CX - EW - ct, LS, EW * 2 + ct * 2, EB - LS + ct * 0.5); }
    g.fillStyle = eCol; g.fillRect(AX - EW, ET, EW * 2, LS - ET); g.fillRect(AX - aw, LS, aw * 2, EB - LS);
    if (md.heat) { const w = 16 + 150 * Math.min(1, ne / 2 * 207 / 0.7); g.beginPath(); g.ellipse(CX + 8, LB - 5, w / 2, 5, 0, 0, TAU); g.fillStyle = '#a9b3bb'; g.fill(); g.strokeStyle = '#7f8a93'; g.lineWidth = 1; g.stroke(); }
    for (const q of pool) if (q.on) { const ion = ION[q.k]; ball(g, q.x, q.y, ion[3], ion[2]); text(g, ion[1], q.x, q.y + 3.2, {size: ion[3] < 7 ? 8 : 9, tiny: true, w: 700, c: '#fff', a: 'center'}); }
    for (const b of bub) if (b.on) { const gs = GAS[b.gk]; g.beginPath(); g.arc(b.x, b.y, b.r, 0, TAU); g.fillStyle = gs[0]; g.fill(); g.strokeStyle = gs[1]; g.lineWidth = 1.3; g.stroke(); }
    for (const d of drops) if (d.on) { g.beginPath(); g.arc(d.x, d.y, 3.5, 0, TAU); g.fillStyle = '#9aa5ae'; g.fill(); }
    for (const p of puffs) if (p.on) { g.beginPath(); g.arc(p.x, p.y, 5 + p.t * 7, 0, TAU); g.fillStyle = `rgba(165,80,30,${f1(0.42 * (1 - p.t / 2.6), 3)})`; g.fill(); }
    for (const fl of flashes) if (fl.on) { g.beginPath(); g.arc(fl.x, fl.y, 4 + (0.4 - fl.t) * 26, 0, TAU); g.strokeStyle = `rgba(227,154,28,${f1(fl.t * 2.2, 3)})`; g.lineWidth = 2; g.stroke(); }
    text(g, 'cathode (−)', CX - 10, 112, {size: 11.5, w: 600, c: P.ink, a: 'right'});
    text(g, 'anode (+)', AX + 10, 112, {size: 11.5, w: 600, c: P.ink});
    text(g, md.cat, CX + 12, 156, {size: 11.5, w: 600, c: P.s});
    text(g, md.an, AX - 12, 156, {size: 11.5, w: 600, c: P.s, a: 'right'});
    // graph of products
    const A = axes(g, P, {x: 446, y: 60, w: 246, h: 150, x0: 0, x1: 10, y0: md.y0, y1: md.y1, xl: 'time / min', yl: md.gy, title: md.gt, xt: [0, 2, 4, 6, 8, 10], yt: md.yt});
    if (md.y0 < 0) line(g, A.X(0), A.Y(0), A.X(10), A.Y(0), P.ink2, 1.2);
    md.ser.forEach(([name, col, fn], j) => {
      g.beginPath();
      for (let i = 0; i < nh; i++) { const x = A.X(i * 5 / 60), y = A.Y(fn(hist[i])); i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.lineTo(A.X(tE / 60), A.Y(fn(ne))); g.strokeStyle = col; g.lineWidth = 3; g.lineJoin = 'round'; g.setLineDash(j ? [7, 4] : []); g.stroke(); g.setLineDash([]);
      const ly = A.Y(md.y1) + 10 + j * 16; line(g, A.X(0.3), ly, A.X(1.1), ly, col, 3, j ? [7, 4] : null);
      text(g, `${name}: ${f1(fn(ne), md.y1 > 1 ? 1 : 3).replace('-', '−')} ${md.y1 > 1 ? 'cm³' : 'g'}`, A.X(1.3), ly + 4, {size: 11.5, w: 600, c: P.ink2});
    });
    panel(g, 400, 268, 308, 118, P, '#fff');
    text(g, 'Ions in the electrolyte', 414, 290, {size: 11.5, w: 600, c: P.ink});
    md.ions.forEach(([k], j) => { const ion = ION[k]; ball(g, 422 + j * 70, 307, 7, ion[2]); text(g, ion[0], 433 + j * 70, 311, {size: 12, c: P.ink2}); });
    text(g, 'What you see', 414, 337, {size: 11.5, w: 600, c: P.ink});
    md.see.forEach((s, j) => text(g, s, 414, 355 + j * 16, {size: 11, c: P.ink2}));
    set('prod', md.prod); set('ceq', md.ceq); set('aeq', md.aeq);
    set('t', `${f1(tE / 60)} min · ${Math.round(ne * 96500)} C`);
    set('note', md.note);
  });
}

/* ---------------- 11. titration (C12) ---------------- */
function titration(root) {
  // colours of each indicator below and above its range (methyl orange also has an orange middle)
  const IND = {
    mo: {name: 'methyl orange', lo: 3.1, hi: 4.4, end: 4.0, ew: 'orange', a: [216, 53, 42], m: [239, 125, 34], b: [242, 194, 48], words: ['Red', 'Orange', 'Yellow']},
    thy: {name: 'thymolphthalein', lo: 9.3, hi: 10.5, end: 9.3, ew: 'colourless', a: [236, 243, 249], b: [47, 111, 208], words: ['Colourless', 'Pale blue', 'Blue']},
    phe: {name: 'phenolphthalein', lo: 8.2, hi: 10, end: 8.2, ew: 'colourless', a: [236, 243, 249], b: [224, 72, 154], words: ['Colourless', 'Pale pink', 'Pink']},
  };
  const CA = 0.1, VB = 25, st = {ind: 'mo', cb: 0.1, run: false};
  const ui = frame(root, {alt: 'A burette adding hydrochloric acid to sodium hydroxide and indicator in a conical flask, beside a graph of pH against volume of acid added', reads: [['v', 'Burette reading (acid added)'], ['ph', 'pH in the flask'], ['col', 'Indicator colour'], ['ep', 'End-point (titre)']],
    ctrls: seg('ind', 'Indicator', [['mo', 'Methyl orange'], ['thy', 'Thymolphthalein'], ['phe', 'Phenolphthalein']], 'mo')
      + slider('cb', 'Sodium hydroxide in the flask', 0.04, 0.18, 0.01, st.cb, '0.100 mol/dm³') + btns([['run', '▶ Open tap'], ['drop', '+ 1 drop'], ['reset', '↺ Refill', 1]])});
  const {g, P, set} = ui;
  // pH of the flask after V cm³ of acid, from the excess H⁺ or OH⁻ (and water's own ions at neutral)
  const pH = V => { const d = (st.cb * VB - CA * V) / (VB + V), x = Math.abs(d) / 2 + Math.sqrt(d * d / 4 + 1e-14); return d >= 0 ? 14 + Math.log10(x) : -Math.log10(x); };
  const mix = (p, q, t) => `rgb(${Math.round(p[0] + (q[0] - p[0]) * t)},${Math.round(p[1] + (q[1] - p[1]) * t)},${Math.round(p[2] + (q[2] - p[2]) * t)})`;
  const colour = (ind, p) => { const t = clamp((p - ind.lo) / (ind.hi - ind.lo), 0, 1); return ind.m ? (t < 0.5 ? mix(ind.a, ind.m, t * 2) : mix(ind.m, ind.b, t * 2 - 1)) : mix(ind.a, ind.b, t); };
  const word = (ind, p) => { const t = (p - ind.lo) / (ind.hi - ind.lo); return ind.words[t < 0.15 ? 0 : t > 0.85 ? 2 : 1]; };
  const drops = Array.from({length: 5}, () => ({on: false, y: 0}));
  let V = 0, ep = null, time = 0;
  const runBtn = () => root.querySelector('[data-sact="run"]');
  const stop = () => { st.run = false; runBtn().textContent = '▶ Open tap'; };
  const reset = () => { V = 0; ep = null; drops.forEach(d => (d.on = false)); stop(); };
  bind(root, st, (k, v) => `${f1(v, 3)} mol/dm³`, k => {
    if (k === 'ind' || k === 'cb' || k === 'act:reset') reset();
    if (k === 'act:run') { if (V >= 50) return; st.run = !st.run; runBtn().textContent = st.run ? '❚❚ Close tap' : '▶ Open tap'; }
    if (k === 'act:drop' && V < 50) { stop(); const d = drops.find(x => !x.on); if (d) { d.on = true; d.y = 292; } }
  });
  const py = v => 62 + v * 3.8; // burette scale: 0 cm³ at the top, 50 cm³ at the bottom
  const hw = y => 13 + (y - 318) / 60 * 63; // half-width of the flask at height y
  run(ui.cv, g, dt => {
    time += dt;
    const ind = IND[st.ind], surf = 362 - (VB + V) * 0.36;
    if (st.run) { V = Math.min(50, V + 1.2 * dt); if (V >= 50) stop(); }
    for (const d of drops) if (d.on && (d.y += 170 * dt) >= surf) { d.on = false; V = Math.min(50, V + 0.05); }
    const p = pH(V), Veq = VB * st.cb / CA;
    if (ep === null && V > 0 && p < ind.end) ep = Math.round(V * 20) / 20;
    const col = colour(ind, p);
    text(g, 'Titration', 22, 28, {size: 20, w: 500, c: P.ink});
    text(g, 'acid into alkali', 354, 28, {size: 12, c: P.mute, a: 'right'});
    panel(g, 14, 40, 340, 346, P);
    // stand and clamp
    g.fillStyle = P.mute; g.fillRect(56, 52, 6, 326); g.fillRect(30, 376, 52, 8);
    line(g, 62, 128, 162, 128, P.mute, 4); g.strokeStyle = P.mute; g.lineWidth = 2; g.strokeRect(161, 122, 30, 12);
    // burette
    g.fillStyle = 'rgba(206,226,244,.85)'; g.fillRect(167, py(V), 18, 252 - py(V)); if (V < 50) g.fillRect(167, 252, 18, 10);
    g.strokeStyle = P.ink2; g.lineWidth = 1.6; g.strokeRect(166, 52, 20, 210);
    for (let v = 0; v <= 50; v++) line(g, 166, py(v), 166 + (v % 5 ? 5 : 9), py(v), P.a(.5), v % 5 ? 0.8 : 1.3);
    for (let v = 0; v <= 50; v += 10) text(g, String(v), 161, py(v) + 3.5, {size: 10, c: P.ink2, a: 'right'});
    line(g, 167, py(V), 185, py(V), '#3f6f9e', 2);
    g.fillStyle = P.ink2; g.fillRect(169, 262, 14, 10);
    if (st.run) g.fillRect(174, 257, 4, 20); else g.fillRect(163, 265, 26, 4);
    g.fillStyle = V < 50 ? 'rgba(206,226,244,.95)' : '#fff'; g.fillRect(174, 272, 4, 20); g.strokeStyle = P.ink2; g.lineWidth = 1; g.strokeRect(174, 272, 4, 20);
    if (st.run) line(g, 176, 292, 176, surf, 'rgba(120,170,220,.9)', 2);
    for (const d of drops) if (d.on) { g.beginPath(); g.ellipse(176, d.y, 2.6, 3.6, 0, 0, TAU); g.fillStyle = 'rgba(120,170,220,.95)'; g.fill(); }
    // conical flask on a white tile
    g.fillStyle = '#fff'; g.fillRect(84, 378, 184, 7); g.strokeStyle = P.line; g.lineWidth = 1; g.strokeRect(84, 378, 184, 7);
    g.beginPath(); g.moveTo(176 - hw(surf), surf); g.lineTo(176 + hw(surf), surf); g.lineTo(252, 377); g.lineTo(100, 377); g.closePath(); g.fillStyle = col; g.fill();
    g.beginPath(); g.ellipse(176 + Math.sin(time * 3) * 22, surf + 10, 16, 3, 0, 0, TAU); g.fillStyle = 'rgba(255,255,255,.3)'; g.fill();
    g.beginPath(); g.moveTo(163, 300); g.lineTo(163, 318); g.lineTo(98, 378); g.lineTo(254, 378); g.lineTo(189, 318); g.lineTo(189, 300); g.strokeStyle = P.ink2; g.lineWidth = 2.2; g.lineJoin = 'round'; g.stroke();
    // labels
    text(g, 'hydrochloric acid', 200, 66, {size: 11.5, w: 600, c: P.ink2}); text(g, '0.100 mol/dm³', 200, 81, {size: 11, c: P.mute});
    rrect(g, 200, 94, 146, 58, 14); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.line; g.lineWidth = 1; g.stroke();
    text(g, 'burette reading', 212, 113, {size: 11, c: P.mute});
    text(g, `${(Math.round(V * 20) / 20).toFixed(2)} cm³`, 212, 140, {size: 20, w: 600, c: P.s});
    text(g, 'burette', 196, 200, {size: 11.5, w: 600, c: P.ink2}); text(g, 'tap', 194, 271, {size: 11, c: P.mute});
    text(g, 'conical flask', 156, 306, {size: 11.5, w: 600, c: P.ink2, a: 'right'});
    text(g, '25.0 cm³ NaOH', 256, 322, {size: 11, w: 600, c: P.ink2}); text(g, `${f1(st.cb, 3)} mol/dm³`, 256, 337, {size: 11, c: P.mute}); text(g, `+ ${ind.name}`, 256, 352, {size: 11, c: P.mute});
    // pH curve
    const A = axes(g, P, {x: 446, y: 62, w: 246, h: 258, x0: 0, x1: 50, y0: 0, y1: 14, xl: 'volume of acid added / cm³', yl: 'pH', title: 'pH as the acid is added', xt: [0, 10, 20, 30, 40, 50], yt: [0, 2, 4, 6, 8, 10, 12, 14]});
    g.fillStyle = 'rgba(227,154,28,.14)'; g.fillRect(A.X(0), A.Y(ind.hi), A.X(50) - A.X(0), A.Y(ind.lo) - A.Y(ind.hi));
    text(g, `${ind.name} changes`, A.X(49.5), A.Y(ind.hi) - 5, {size: 10.5, c: P.ink2, a: 'right'});
    line(g, A.X(0), A.Y(7), A.X(50), A.Y(7), P.a(.25), 1.2, [4, 4]);
    if (V > 0) plot(g, A.X, A.Y, pH, 0, V, Math.max(4, Math.ceil(V * 8)), P.s, 3);
    if (ep !== null) {
      line(g, A.X(ep), A.Y(0), A.X(ep), A.Y(14), P.amber, 1.5, [5, 4]);
      text(g, `end-point ${ep.toFixed(2)} cm³`, ep > 32 ? A.X(ep) - 5 : A.X(ep) + 5, A.Y(13.2), {size: 11, w: 600, c: P.amber, a: ep > 32 ? 'right' : 'left'});
    }
    marker(g, A.X(V), A.Y(p), P.s);
    set('v', `${(Math.round(V * 20) / 20).toFixed(2)} cm³`); set('ph', f1(p, 1)); set('col', word(ind, p)); set('ep', ep === null ? 'Not reached yet' : `${ep.toFixed(2)} cm³`);
    let note;
    if (ep !== null) {
      const n = CA * ep / 1000, calc = `Moles of HCl = 0.100 × ${ep.toFixed(2)} ÷ 1000 = ${n.toFixed(5)} mol. HCl + NaOH → NaCl + H₂O is 1 : 1, so the NaOH concentration = ${n.toFixed(5)} ÷ 0.0250 = ${(n / 0.025).toFixed(3)} mol/dm³.`;
      note = V > ep + 0.5 ? `Past the end-point: the acid is now in excess and the pH is low. Use the reading where the colour first changed. ${calc}` : `End-point: the ${ind.name} has just turned ${ind.ew}, so the acid and alkali have exactly reacted. Titre = ${ep.toFixed(2)} cm³. ${calc}`;
    } else note = V === 0 ? `Open the tap to run hydrochloric acid into the alkali, swirling the flask. The ${ind.name} starts ${word(ind, p).toLowerCase()}. When the colour starts to change, close the tap and add the acid one drop at a time.`
      : V < Veq - 2 ? 'The acid neutralises the alkali: H⁺ + OH⁻ → H₂O. While there is still excess alkali the pH falls only slowly. Keep swirling.'
      : 'Close to the end-point a single drop changes the pH a lot. Close the tap and add the acid drop by drop.';
    set('note', note);
  });
}

/* ---------------- 12. motion graphs (P1) ---------------- */
function motion(root) {
  const st = {u: 0, a: 2, play: false};
  const ui = frame(root, {alt: 'A car on a straight road with a speedometer, beside a distance–time graph and a speed–time graph drawn as it moves', reads: [['v', 'Speed'], ['s', 'Distance travelled'], ['t', 'Time'], ['a', 'Acceleration']],
    ctrls: slider('u', 'Starting speed', 0, 20, 1, st.u, '0 m/s') + slider('a', 'Acceleration (change it while it moves)', -3, 3, 0.5, st.a, '2.0 m/s²') + btns([['play', '▶ Go'], ['reset', '↺ Reset', 1]])});
  const {g, P, set} = ui;
  const SN = [10, 20, 25, 50, 100, 150, 200, 250, 300, 400], VN = [5, 10, 15, 20, 25, 30, 40, 50];
  const nice = (x, list) => list.find(q => q >= x * 1.02) || list[list.length - 1];
  const hs = new Float32Array(201), hv = new Float32Array(201), tick = new Float32Array(11);
  let t, s, v, n, nt;
  const reset = () => { t = 0; s = 0; v = st.u; n = 1; hs[0] = 0; hv[0] = v; nt = 1; tick[0] = 0; };
  reset();
  const playBtn = () => root.querySelector('[data-sact="play"]');
  bind(root, st, (k, x) => (k === 'u' ? `${x} m/s` : `${f1(x)} m/s²`), k => {
    if (k === 'u' || k === 'act:reset') { reset(); st.play = false; playBtn().textContent = '▶ Go'; }
    if (k === 'act:play') { if (t >= 10) reset(); st.play = !st.play; playBtn().textContent = st.play ? '❚❚ Pause' : '▶ Go'; }
  });
  run(ui.cv, g, dt => {
    if (st.play && t < 10) {
      const h = Math.min(dt, 10 - t), v2 = Math.max(0, v + st.a * h), tStop = st.a < 0 && v2 === 0 ? v / -st.a : h;
      s += (v + v2) / 2 * Math.min(h, tStop); v = v2; t += h;
      while (n <= 200 && n * 0.05 <= t + 1e-9) { hs[n] = s; hv[n] = v; n++; }
      while (nt <= 10 && nt <= t + 1e-9) tick[nt++] = s;
      if (t >= 10 - 1e-9) { t = 10; st.play = false; playBtn().textContent = '▶ Go again'; }
    }
    // keep the whole journey on the axes
    const a = st.a, tr = 10 - t, sAdd = a < 0 && v / -a < tr ? v * v / (-2 * a) : v * tr + 0.5 * a * tr * tr;
    let vMax = Math.max(v, v + a * tr); for (let i = 0; i < n; i++) vMax = Math.max(vMax, hv[i]);
    const S1 = nice(Math.max(s + sAdd, s), SN), V1 = nice(vMax, VN);
    const RX0 = 66, RX1 = 334, rx = d => RX0 + d / S1 * (RX1 - RX0);
    text(g, 'Car on a straight road', 22, 28, {size: 20, w: 500, c: P.ink});
    panel(g, 14, 40, 340, 346, P);
    // road and distance scale
    g.fillStyle = '#5b6670'; g.fillRect(22, 150, 326, 12);
    line(g, 22, 156, 348, 156, 'rgba(255,255,255,.7)', 1.5, [10, 8]);
    for (let k = 0; k <= 4; k++) { const x = rx(S1 * k / 4); line(g, x, 162, x, 168, P.ink2, 1.3); text(g, `${S1 * k / 4} m`, x, 181, {size: 10.5, c: P.mute, a: 'center'}); }
    // car (its front is at the distance travelled)
    const cx = rx(s);
    rrect(g, cx - 46, 128, 46, 16, 5); g.fillStyle = P.s; g.fill();
    rrect(g, cx - 36, 116, 24, 14, 4); g.fillStyle = '#fff'; g.fill(); g.fillStyle = P.soft; g.fill(); g.strokeStyle = P.s; g.lineWidth = 1.5; g.stroke();
    for (const wx of [cx - 36, cx - 10]) { g.beginPath(); g.arc(wx, 144, 6, 0, TAU); g.fillStyle = P.ink; g.fill(); }
    if (v > 0.2) { arrow(g, cx - 23, 100, Math.min(350, cx - 23 + 12 + v * 2.4), 100, P.s, 3, 9); text(g, 'v', cx - 30, 104, {size: 12, w: 700, c: P.s, a: 'right'}); }
    if (Math.abs(a) > 0.01 && v + a > 0) { arrow(g, cx - 23, 84, clamp(cx - 23 + a * 14, 16, 350), 84, P.amber, 3, 9); text(g, 'a', a > 0 ? cx - 30 : cx - 16, 88, {size: 12, w: 700, c: P.amber, a: a > 0 ? 'right' : 'left'}); }
    // where the car was each second: wider gaps mean faster
    text(g, 'position every second', 22, 206, {size: 11, c: P.mute});
    line(g, RX0, 220, RX1, 220, P.a(.15), 1.2);
    for (let i = 0; i < nt; i++) { g.beginPath(); g.arc(rx(tick[i]), 220, 4, 0, TAU); g.fillStyle = P.amber; g.fill(); }
    // speedometer
    const ox = 110, oy = 314, R = 62;
    g.beginPath(); g.arc(ox, oy, R, Math.PI, TAU); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.line; g.lineWidth = 1.5; g.stroke();
    for (let k = 0; k <= 50; k += 10) { const an = Math.PI + Math.PI * k / 50; line(g, ox + Math.cos(an) * (R - 9), oy + Math.sin(an) * (R - 9), ox + Math.cos(an) * R, oy + Math.sin(an) * R, P.ink2, 1.6); text(g, String(k), ox + Math.cos(an) * (R - 20), oy + Math.sin(an) * (R - 20) + 4, {size: 10, c: P.mute, a: 'center'}); }
    const na = Math.PI + Math.PI * Math.min(v, 50) / 50;
    line(g, ox, oy, ox + Math.cos(na) * (R - 14), oy + Math.sin(na) * (R - 14), P.red, 3);
    g.beginPath(); g.arc(ox, oy, 5, 0, TAU); g.fillStyle = P.ink; g.fill();
    text(g, `${f1(v)} m/s`, ox, oy + 26, {size: 16, w: 600, c: P.ink, a: 'center'});
    text(g, 'speedometer', ox, oy + 44, {size: 11, c: P.mute, a: 'center'});
    // stopwatch card
    rrect(g, 200, 252, 144, 120, 14); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = P.line; g.lineWidth = 1; g.stroke();
    [['t', `${f1(t, 2)} s`], ['s', `${f1(s)} m`], ['v', `${f1(v)} m/s`], ['a', `${f1(a)} m/s²`]].forEach(([k, val], i) => {
      text(g, k, 214, 280 + i * 26, {size: 13, w: 600, c: P.mute}); text(g, val, 332, 280 + i * 26, {size: 13, w: 600, c: i ? P.ink : P.s, a: 'right'});
    });
    // distance–time graph with the gradient (speed) at this moment
    const A = axes(g, P, {x: 446, y: 46, w: 246, h: 112, x0: 0, x1: 10, y0: 0, y1: S1, xl: 'time / s', yl: 'distance / m', title: 'Distance–time graph', xt: [0, 2, 4, 6, 8, 10], yt: [0, S1 / 2, S1]});
    g.beginPath(); for (let i = 0; i < n; i++) { const x = A.X(i * 0.05), y = A.Y(hs[i]); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.lineTo(A.X(t), A.Y(s));
    g.strokeStyle = P.s; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke();
    if (t > 0) {
      g.save(); g.beginPath(); g.rect(A.X(0), A.Y(S1), A.X(10) - A.X(0), A.Y(0) - A.Y(S1)); g.clip();
      line(g, A.X(t - 1.6), A.Y(s - 1.6 * v), A.X(t + 1.6), A.Y(s + 1.6 * v), P.amber, 2, [5, 4]); g.restore();
    }
    marker(g, A.X(t), A.Y(s), P.s);
    text(g, `gradient = speed = ${f1(v)} m/s`, A.X(0.2), A.Y(S1) + 12, {size: 11, w: 600, c: P.amber});
    // speed–time graph: the shaded area is the distance
    const B = axes(g, P, {x: 446, y: 252, w: 246, h: 100, x0: 0, x1: 10, y0: 0, y1: V1, xl: 'time / s', yl: 'speed / m/s', title: 'Speed–time graph', xt: [0, 2, 4, 6, 8, 10], yt: [0, V1 / 2, V1]});
    g.beginPath(); g.moveTo(B.X(0), B.Y(0)); for (let i = 0; i < n; i++) g.lineTo(B.X(i * 0.05), B.Y(hv[i])); g.lineTo(B.X(t), B.Y(v)); g.lineTo(B.X(t), B.Y(0)); g.closePath();
    g.fillStyle = P.soft; g.fill();
    g.beginPath(); for (let i = 0; i < n; i++) { const x = B.X(i * 0.05), y = B.Y(hv[i]); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.lineTo(B.X(t), B.Y(v));
    g.strokeStyle = P.s; g.lineWidth = 3; g.stroke();
    marker(g, B.X(t), B.Y(v), P.s);
    text(g, `area = distance = ${f1(s)} m`, B.X(0.2), B.Y(V1) + 12, {size: 11, w: 600, c: P.s});
    set('v', `${f1(v)} m/s`); set('s', `${f1(s)} m`); set('t', `${f1(t)} s`); set('a', `${f1(a)} m/s²`);
    const area = ` The area under the speed–time graph is the distance travelled: ${f1(s)} m.`;
    set('note', t === 0 && !st.play ? 'Set a starting speed and an acceleration, then press Go. You can change the acceleration while the car is moving and watch both graphs change.'
      : a > 0 ? `Accelerating: the speed rises by ${f1(a)} m/s every second, so the speed–time graph slopes up with gradient ${f1(a)} m/s². Each second the car goes further than the one before, so the distance–time graph curves upwards.${area}`
      : a < 0 && v > 0 ? `Decelerating: the speed falls by ${f1(-a)} m/s every second, so the speed–time graph slopes down. The distance–time graph gets less steep as the car slows.${area}`
      : v > 0 ? `Constant speed: the distance–time graph is a straight line and its gradient is the speed, ${f1(v)} m/s. The speed–time graph is flat because the acceleration is zero.${area}`
      : `At rest: the speed is zero, so the distance–time graph is flat (horizontal).${area}`);
  });
}

/* ---------------- 13. density, floating and sinking (P1) ---------------- */
function density(root) {
  const MAT = {cork: ['Cork', 0.24, '#c8a06a'], wood: ['Pine wood', 0.5, '#dcb57c'], ice: ['Ice', 0.92, '#e4f2fc'], al: ['Aluminium', 2.7, '#c4ccd3'], steel: ['Steel', 7.8, '#7d8790'], own: ['Your object', 0, '#a58bd8']};
  const st = {mat: 'wood', V: 100, m: 50};
  const ui = frame(root, {alt: 'A block dropped into a beaker of water that floats or sinks, beside a graph of mass against volume', reads: [['rho', 'Density ρ = m ÷ V'], ['calc', 'Working'], ['fs', 'In water it'], ['lvl', 'Water level']],
    ctrls: seg('mat', 'Material', [['cork', 'Cork'], ['wood', 'Wood'], ['ice', 'Ice'], ['al', 'Aluminium'], ['steel', 'Steel'], ['own', 'Your own']], 'wood')
      + slider('V', 'Volume', 10, 200, 5, st.V, '100 cm³') + slider('m', 'Mass', 1, 1600, 1, st.m, '50 g')});
  const {g, P, set} = ui;
  const K = 17, BX0 = 64, BX1 = 234, BOT = 372, AREA = 80, H0 = 500 / AREA; // 17 px per cm; the beaker is 10 cm × 8 cm inside
  const yPx = h => BOT - h * K;
  let y = 13.3, vy = 0, h = H0;
  const segOn = v => root.querySelectorAll('[data-sseg="mat"] button').forEach(b => { b.classList.toggle('on', b.dataset.v === v); b.setAttribute('aria-pressed', b.dataset.v === v); });
  const fromMat = () => { if (st.mat !== 'own') { st.m = Math.max(1, Math.round(MAT[st.mat][1] * st.V)); setSlider(root, 'm', st.m, `${st.m} g`); } };
  bind(root, st, (k, v) => (k === 'V' ? `${v} cm³` : `${v} g`), k => {
    if (k === 'mat' || k === 'V') fromMat();
    if (k === 'm' && st.mat !== 'own') { st.mat = 'own'; segOn('own'); }
    y = 13.3; vy = 0; // drop it in again
  });
  const level = (s, yb) => { // water level (cm) with the block's bottom at height yb
    const f = s * s / AREA, h1 = (H0 - f * yb) / (1 - f);
    return h1 <= yb ? H0 : h1 - yb >= s ? H0 + s * s * s / AREA : h1;
  };
  run(ui.cv, g, dt => {
    const s = Math.cbrt(st.V), rho = st.m / st.V;
    for (let k = 0; k < 2; k++) { // two small steps keep the bobbing steady
      const d = dt / 2; h = level(s, y);
      const sub = clamp(h - y, 0, s), acc = 150 * (s * s * sub / st.m - 1) - 6 * (sub / s) * vy;
      vy += acc * d; y += vy * d;
      if (y < 0) { y = 0; vy = 0; }
    }
    h = level(s, y);
    const floats = rho < 0.995, hEq = floats ? H0 + st.m / AREA : H0 + st.V / AREA;
    const mat = MAT[st.mat], name = st.mat === 'own' ? 'Your object' : mat[0];
    text(g, 'Float or sink?', 22, 28, {size: 20, w: 500, c: P.ink});
    text(g, 'water: ρ = 1.00 g/cm³', 354, 28, {size: 12, c: P.mute, a: 'right'});
    panel(g, 14, 40, 340, 346, P);
    // scale on the beaker
    for (let v = 0; v <= 1000; v += 50) { const yy = yPx(v / AREA); line(g, BX0 - (v % 100 ? 5 : 9), yy, BX0, yy, P.ink2, 1); if (v % 100 === 0 && v) text(g, String(v), BX0 - 12, yy + 3.5, {size: 9.5, c: P.ink2, a: 'right'}); }
    text(g, 'cm³', BX0 - 12, yPx(1000 / AREA) - 12, {size: 10, c: P.mute, a: 'right'});
    // block, then the water over it so the part under water looks wet
    const sp = s * K, bx = (BX0 + BX1) / 2 - sp / 2, by = yPx(y) - sp;
    g.fillStyle = mat[2]; g.fillRect(bx, by, sp, sp); g.strokeStyle = P.a(.45); g.lineWidth = 1.5; g.strokeRect(bx, by, sp, sp);
    g.fillStyle = 'rgba(90,160,225,.34)'; g.fillRect(BX0, yPx(h), BX1 - BX0, BOT - yPx(h));
    line(g, BX0, yPx(h), BX1, yPx(h), P.blue, 2);
    if (sp > 44) { const cx = bx + sp / 2, cy = by + sp / 2; rrect(g, cx - 27, cy - 10, 54, 20, 10); g.fillStyle = 'rgba(255,255,255,.94)'; g.fill(); text(g, `${st.m} g`, cx, cy + 4.5, {size: 11.5, w: 600, c: P.ink, a: 'center'}); }
    g.strokeStyle = P.ink2; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(BX0 - 4, yPx(13)); g.lineTo(BX0, yPx(13)); g.lineTo(BX0, BOT); g.lineTo(BX1, BOT); g.lineTo(BX1, yPx(13)); g.lineTo(BX1 + 4, yPx(13)); g.stroke();
    // start and current water levels
    line(g, BX1 + 4, yPx(H0), BX1 + 16, yPx(H0), P.mute, 1.4, [3, 3]);
    text(g, 'start 500 cm³', BX1 + 20, yPx(H0) + 4, {size: 11, c: P.mute});
    const ly = Math.min(yPx(h), yPx(H0) - 16);
    line(g, BX1 + 4, yPx(h), BX1 + 16, ly, P.blue, 1.4);
    text(g, `now ${Math.round(h * AREA)} cm³`, BX1 + 20, ly + 4, {size: 11, w: 600, c: P.blue});
    text(g, name, BX1 + 20, 84, {size: 12, w: 600, c: P.ink});
    text(g, `${st.m} g, ${st.V} cm³`, BX1 + 20, 101, {size: 11, c: P.ink2});
    text(g, `${f1(rho, 2)} g/cm³`, BX1 + 20, 117, {size: 11, c: P.ink2});
    // mass against volume: the gradient of each line is a density
    const Y1 = [250, 500, 1000, 1600, 2000].find(q => q >= st.m * 1.15) || 2000;
    const A = axes(g, P, {x: 446, y: 62, w: 246, h: 258, x0: 0, x1: 200, y0: 0, y1: Y1, xl: 'volume / cm³', yl: 'mass / g', title: 'Mass against volume', xt: [0, 50, 100, 150, 200], yt: [0, Y1 / 2, Y1]});
    g.beginPath(); g.moveTo(A.X(0), A.Y(0)); g.lineTo(A.X(200), A.Y(0)); g.lineTo(A.X(200), A.Y(200)); g.closePath(); g.fillStyle = 'rgba(63,127,214,.10)'; g.fill();
    for (const k in MAT) { const r = MAT[k][1]; if (!r) continue; const ve = Math.min(200, Y1 / r); line(g, A.X(0), A.Y(0), A.X(ve), A.Y(r * ve), k === st.mat ? P.a(.45) : P.a(.13), 1.2); }
    line(g, A.X(0), A.Y(0), A.X(200), A.Y(200), P.blue, 2.5);
    text(g, 'water', A.X(198), A.Y(200) - 7, {size: 11, w: 600, c: P.blue, a: 'right'});
    text(g, 'sinks in water', A.X(6), A.Y(Y1 * 0.9), {size: 11.5, w: 600, c: P.amber});
    text(g, 'floats', A.X(196), A.Y(0) - 8, {size: 11.5, w: 600, c: P.blue, a: 'right'});
    const ve = Math.min(200, Y1 / rho);
    line(g, A.X(0), A.Y(0), A.X(ve), A.Y(rho * ve), P.s, 2, [6, 4]);
    line(g, A.X(st.V), A.Y(st.m), A.X(st.V), A.Y(0), P.a(.25), 1, [3, 3]); line(g, A.X(st.V), A.Y(st.m), A.X(0), A.Y(st.m), P.a(.25), 1, [3, 3]);
    marker(g, A.X(st.V), A.Y(st.m), P.s);
    set('rho', `${f1(rho, 2)} g/cm³`);
    set('calc', `${st.m} g ÷ ${st.V} cm³ = ${f1(rho, 2)} g/cm³ = ${Math.round(rho * 1000)} kg/m³`);
    set('fs', rho < 0.995 ? `Floats (${Math.round(rho * 100)} % under water)` : rho > 1.005 ? 'Sinks' : 'Just floats, fully under water');
    set('lvl', `500 → ${Math.round(hEq * AREA)} cm³`);
    set('note', floats ? `${name} is less dense than water (${f1(rho, 2)} < 1.00 g/cm³), so it floats. Only part of it is under water, so the water level rises by less than its volume: ${st.m} cm³, not ${st.V} cm³. To find its volume by displacement you would have to push it right under.`
      : `${name} is denser than water (${f1(rho, 2)} > 1.00 g/cm³), so it sinks. It is completely under water, so the rise in water level equals its volume: ${st.V} cm³. This is how you find the volume of an irregular solid (displacement). Then ρ = m ÷ V.`);
  });
}

/* ---------------- 14. refraction and total internal reflection (P3) ---------------- */
function refraction(root) {
  const NAME = {'1.50': 'glass', '1.33': 'water', '2.42': 'diamond'}, D = Math.PI / 180;
  const st = {mode: 'rect', n: '1.50', i: 40};
  const ui = frame(root, {alt: 'A light ray entering a transparent block with the normal and the angles of incidence and refraction marked, beside a graph of angle of refraction against angle of incidence', reads: [['r', 'Angle of refraction'], ['i', 'Angle of incidence'], ['n', 'Refractive index n'], ['c', 'Critical angle']],
    ctrls: seg('mode', 'Block', [['rect', 'Rectangular'], ['semi', 'Semicircular']], 'rect') + seg('n', 'Material', [['1.50', 'Glass 1.50'], ['1.33', 'Water 1.33'], ['2.42', 'Diamond 2.42']], '1.50')
      + slider('i', 'Angle of incidence', 0, 89, 1, st.i, '40°')});
  const {g, P, set} = ui;
  const RAY = '#e0352b';
  const ray = (x1, y1, x2, y2, al = 1) => { g.globalAlpha = al * 0.2; line(g, x1, y1, x2, y2, RAY, 8); g.globalAlpha = al; line(g, x1, y1, x2, y2, RAY, 2.6); g.globalAlpha = 1; };
  const head = (x1, y1, x2, y2, al = 1) => { g.globalAlpha = al; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, a = Math.atan2(y2 - y1, x2 - x1); arrow(g, mx - Math.cos(a) * 6, my - Math.sin(a) * 6, mx + Math.cos(a) * 6, my + Math.sin(a) * 6, RAY, 2, 10); g.globalAlpha = 1; };
  const angle = (x, y, a0, a1, rad, lab, col, flip) => { // flip puts the label on the other side of the normal
    g.beginPath(); g.arc(x, y, rad, Math.min(a0, a1), Math.max(a0, a1)); g.strokeStyle = col; g.lineWidth = 1.8; g.stroke();
    const m0 = (a0 + a1) / 2, m = flip ? Math.PI - m0 : m0, tx = x + Math.cos(m) * (rad + 16), ty = y + Math.sin(m) * (rad + 16) + 4;
    g.font = `600 ${Math.max(12, MIN)}px Jost, system-ui, sans-serif`; const w = g.measureText(lab).width + 10;
    rrect(g, tx - w / 2, ty - 13, w, 18, 9); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill();
    text(g, lab, tx, ty, {size: 12, w: 600, c: col, a: 'center'});
  };
  bind(root, st, (k, v) => `${v}°`, () => {});
  run(ui.cv, g, () => {
    const n = +st.n, name = NAME[st.n], i = st.i, si = Math.sin(i * D), c = Math.asin(1 / n) / D, rect = st.mode === 'rect';
    const r = rect ? Math.asin(si / n) / D : n * si <= 1 ? Math.asin(n * si) / D : null, tir = r === null;
    text(g, rect ? 'Refraction' : tir ? 'Total internal reflection' : 'Refraction out of a block', 22, 28, {size: 20, w: 500, c: P.ink});
    panel(g, 14, 40, 340, 346, P);
    if (rect) {
      text(g, 'air', 26, 64, {size: 12, w: 600, c: P.mute});
      g.fillStyle = 'rgba(170,215,235,.45)'; g.fillRect(40, 170, 290, 130); g.strokeStyle = '#7fb5cc'; g.lineWidth = 2; g.strokeRect(40, 170, 290, 130);
      text(g, name, 322, 292, {size: 12, w: 600, c: '#3a7f9c', a: 'right'});
      text(g, 'air', 26, 380, {size: 12, w: 600, c: P.mute});
      const px = 130, qx = px + 130 * Math.tan(r * D), ci = Math.cos(i * D);
      line(g, px, 92, px, 248, P.a(.45), 1.3, [5, 4]); line(g, qx, 222, qx, 378, P.a(.45), 1.3, [5, 4]);
      text(g, 'normal', px + 5, 100, {size: 10.5, c: P.mute});
      const L = Math.min(125, si > 0.01 ? (px - 22) / si : 125), sx = px - L * si, sy = 170 - L * ci;
      const Lr = Math.min(90, si > 0.01 ? (348 - px) / si : 90);
      ray(px, 170, px + Lr * si, 170 - Lr * ci, 0.12 + 0.5 * Math.pow(i / 90, 4));
      ray(sx, sy, px, 170); head(sx, sy, px, 170);
      ray(px, 170, qx, 300); head(px, 170, qx, 300);
      const L2 = Math.min(110, (380 - 300) / Math.max(ci, 1e-3), si > 0.01 ? (348 - qx) / si : 110), ex = qx + L2 * si, ey = 300 + L2 * ci;
      ray(qx, 300, ex, ey); head(qx, 300, ex, ey);
      if (i > 0) { angle(px, 170, -Math.PI / 2 - i * D, -Math.PI / 2, 34, `i = ${i}°`, P.ink); angle(px, 170, Math.PI / 2 - r * D, Math.PI / 2, 40, `r = ${f1(r)}°`, '#2f6f8c', true); }
      text(g, 'the ray leaves parallel to the way it came in', 346, 64, {size: 11, c: P.mute, a: 'right'});
    } else {
      const cx = 184, cy = 205, R = 125;
      text(g, 'air', 26, 64, {size: 12, w: 600, c: P.mute});
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI); g.closePath(); g.fillStyle = 'rgba(170,215,235,.45)'; g.fill(); g.strokeStyle = '#7fb5cc'; g.lineWidth = 2; g.stroke();
      text(g, `${name} (semicircular block)`, 346, 380, {size: 11.5, w: 600, c: '#3a7f9c', a: 'right'});
      line(g, cx, 58, cx, 360, P.a(.45), 1.3, [5, 4]); text(g, 'normal', cx + 5, 66, {size: 10.5, c: P.mute});
      const ci = Math.cos(i * D), cc = c * D;
      line(g, cx, cy, cx - Math.sin(cc) * R, cy + Math.cos(cc) * R, 'rgba(227,154,28,.7)', 1.3, [3, 4]);
      text(g, `critical angle c = ${f1(c)}°`, 22, 380, {size: 11.5, w: 600, c: P.amber});
      const ex = cx - R * si, ey = cy + R * ci, sx = cx - (R + 40) * si, sy = cy + (R + 40) * ci;
      ray(sx, sy, ex, ey); head(sx, sy, ex, ey); ray(ex, ey, cx, cy); head(ex, ey, cx, cy);
      const weak = tir ? 1 : Math.pow(Math.min(1, n * si), 6);
      const fx = cx + (R + 40) * si, fy = cy + (R + 40) * ci;
      ray(cx, cy, fx, fy, tir ? 1 : 0.15 + 0.55 * weak); head(cx, cy, fx, fy, tir ? 1 : 0.15 + 0.55 * weak);
      if (!tir) {
        const sr = Math.sin(r * D), cr = Math.cos(r * D), L = Math.min(145, (cy - 52) / Math.max(cr, 1e-3), (348 - cx) / Math.max(sr, 1e-3));
        ray(cx, cy, cx + L * sr, cy - L * cr, 1 - 0.6 * weak); head(cx, cy, cx + L * sr, cy - L * cr, 1 - 0.6 * weak);
        if (i > 0) angle(cx, cy, -Math.PI / 2, -Math.PI / 2 + r * D, 40, `r = ${f1(r)}°`, P.ink);
      } else text(g, 'no ray leaves the flat side', 270, 120, {size: 12, w: 600, c: P.amber, a: 'center'});
      if (i > 0) angle(cx, cy, Math.PI / 2, Math.PI / 2 + i * D, 46, `i = ${i}°`, '#2f6f8c', true);
    }
    // graph
    const A = axes(g, P, {x: 446, y: 62, w: 246, h: 258, x0: 0, x1: 90, y0: 0, y1: 90, xl: 'angle of incidence i / °', yl: 'angle of refraction r / °', title: rect ? `Air into ${name}` : `${name[0].toUpperCase() + name.slice(1)} into air`, xt: [0, 30, 60, 90], yt: [0, 30, 60, 90]});
    line(g, A.X(0), A.Y(0), A.X(90), A.Y(90), P.a(.2), 1.2, [4, 4]);
    text(g, 'r = i', A.X(78), A.Y(86) + 5, {size: 10.5, c: P.mute, a: 'right'});
    if (rect) plot(g, A.X, A.Y, x => Math.asin(Math.sin(x * D) / n) / D, 0, 90, 60, P.s, 3);
    else {
      g.fillStyle = 'rgba(227,154,28,.12)'; g.fillRect(A.X(c), A.Y(90), A.X(90) - A.X(c), A.Y(0) - A.Y(90));
      text(g, 'total internal', (A.X(c) + A.X(90)) / 2, A.Y(40), {size: 11.5, w: 600, c: P.amber, a: 'center'});
      text(g, 'reflection', (A.X(c) + A.X(90)) / 2, A.Y(40) + 15, {size: 11.5, w: 600, c: P.amber, a: 'center'});
      line(g, A.X(c), A.Y(0), A.X(c), A.Y(90), P.amber, 1.5, [5, 4]);
      text(g, `c = ${f1(c)}°`, A.X(c) + 5, A.Y(6), {size: 11, w: 600, c: P.amber});
      plot(g, A.X, A.Y, x => Math.asin(Math.min(1, n * Math.sin(x * D))) / D, 0, c, 60, P.s, 3);
    }
    if (tir) marker(g, A.X(i), A.Y(90), P.amber); else marker(g, A.X(i), A.Y(r), P.s);
    set('i', rect ? `${i}° (in air)` : `${i}° (in ${name})`);
    set('r', tir ? 'None: all reflected' : rect ? `${f1(r)}° (in ${name})` : `${f1(r)}° (in air)`);
    set('n', i === 0 || tir ? `${st.n}` : rect ? `sin ${i}° ÷ sin ${f1(r)}° = ${f1(si / Math.sin(r * D), 2)}` : `sin ${f1(r)}° ÷ sin ${i}° = ${f1(Math.sin(r * D) / si, 2)}`);
    set('c', `${f1(c)}° (sin c = 1 ÷ n)`);
    set('note', rect ? (i === 0 ? 'Along the normal (i = 0°) the light does not change direction, although it still slows down in the block.'
        : `Light slows down when it enters ${name}, so it bends towards the normal: r (${f1(r)}°) is smaller than i (${i}°). It speeds up again as it leaves and bends away from the normal, so it comes out parallel to the incoming ray. n = sin i ÷ sin r.`)
      : tir ? `The angle of incidence (${i}°) is bigger than the critical angle (${f1(c)}°), so no light leaves the flat side: it is all reflected back inside. This is total internal reflection, which keeps light inside optical fibres.`
      : i === 0 ? 'The ray enters the curved side along a radius, so it does not bend there. At the flat side it travels along the normal, so it goes straight out.'
      : c - i < 3 ? `Just below the critical angle the refracted ray skims along the surface (r is close to 90°) and the reflected ray gets brighter. Go past ${f1(c)}° for total internal reflection.`
      : `The ray enters the curved side along a radius, so it does not bend there. At the flat side it goes from ${name} into air, speeds up and bends away from the normal: r (${f1(r)}°) is bigger than i (${i}°). Increase i past ${f1(c)}° to see total internal reflection.`);
  });
}

const VIEW = {states, enzyme, photo, rates, waves, circuit, halflife, osmosis, breathing, electrolysis, titration, motion, density, refraction};
export function mountSim(id, box) { (VIEW[id] || states)(box); }
