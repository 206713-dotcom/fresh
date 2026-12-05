// Motion for the CS site: canvas backdrops (binary rain, packet network), reveal-on-scroll,
// a terminal typing effect, count-ups, text decoding and card tilt.
// One shared animation loop, capped at 30 fps, paused when off screen or the tab is hidden; still under reduced motion.
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const FINE = matchMedia('(hover: hover) and (pointer: fine)');
const live = new Set();
let raf = 0, last = 0;

function loop(now) {
  raf = 0;
  if (document.hidden || !live.size) return;
  if (now - last >= 33) { last = now; for (const fx of live) if (fx.on) fx.draw(now); }
  raf = requestAnimationFrame(loop);
}
const kick = () => { if (!raf && live.size && !RM.matches) raf = requestAnimationFrame(loop); };
document.addEventListener('visibilitychange', kick);

function sizeCanvas(c) {
  const r = c.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; return true; }
  return false;
}

const GLYPHS = '01010110 0x1F 0xA3 AND OR NOT XOR 1011 0110 FF 7E {} </> ;'.split('');
function rain(c) {
  const g = c.getContext('2d'); let cols = [], fs = 14;
  const reset = () => { sizeCanvas(c); fs = Math.max(12, Math.round(c.width / 70)); const n = Math.ceil(c.width / fs); cols = Array.from({length: n}, () => ({y: Math.random() * -40, v: .25 + Math.random() * .55, hot: Math.random() < .12})); g.fillStyle = '#0b1526'; g.fillRect(0, 0, c.width, c.height); };
  reset();
  return {resize: reset, draw() {
    g.fillStyle = 'rgba(11, 21, 38, .16)'; g.fillRect(0, 0, c.width, c.height);
    g.font = `${fs}px ui-monospace, monospace`;
    cols.forEach((col, i) => {
      const ch = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      g.fillStyle = col.hot ? 'rgba(255, 196, 92, .85)' : 'rgba(45, 212, 191, .55)';
      g.fillText(ch, i * fs, col.y * fs);
      col.y += col.v;
      if (col.y * fs > c.height + 40) { col.y = Math.random() * -20; col.v = .25 + Math.random() * .55; col.hot = Math.random() < .12; }
    });
  }};
}

function net(c) {
  const g = c.getContext('2d'); let nodes = [], edges = [], packets = [];
  const reset = () => {
    sizeCanvas(c); const W = c.width, H = c.height, n = Math.max(10, Math.min(26, Math.round(W * H / 26000)));
    nodes = Array.from({length: n}, () => ({x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25}));
    edges = [];
    nodes.forEach((a, i) => { nodes.map((b, j) => [j, Math.hypot(a.x - b.x, a.y - b.y)]).filter(([j]) => j !== i).sort((p, q) => p[1] - q[1]).slice(0, 2).forEach(([j]) => { if (!edges.some(e => (e[0] === j && e[1] === i))) edges.push([i, j]); }); });
    packets = Array.from({length: Math.round(edges.length * .6)}, () => ({e: (Math.random() * edges.length) | 0, t: Math.random(), v: .004 + Math.random() * .01, hot: Math.random() < .3}));
  };
  reset();
  return {resize: reset, draw() {
    const W = c.width, H = c.height, k = Math.min(window.devicePixelRatio || 1, 1.5);
    g.clearRect(0, 0, W, H);
    for (const p of nodes) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
    g.lineWidth = 1 * k; g.strokeStyle = 'rgba(126, 231, 218, .16)'; g.beginPath();
    for (const [i, j] of edges) { const a = nodes[i], b = nodes[j]; g.moveTo(a.x, a.y); g.lineTo(a.x, b.y); g.lineTo(b.x, b.y); }
    g.stroke();
    for (const p of nodes) { g.fillStyle = 'rgba(126, 231, 218, .45)'; g.fillRect(p.x - 2.5 * k, p.y - 2.5 * k, 5 * k, 5 * k); }
    for (const pk of packets) {
      pk.t += pk.v; if (pk.t > 1) { pk.t = 0; pk.e = (Math.random() * edges.length) | 0; }
      const [i, j] = edges[pk.e], a = nodes[i], b = nodes[j], L1 = Math.abs(b.y - a.y), L2 = Math.abs(b.x - a.x), d = pk.t * (L1 + L2);
      const x = d < L1 ? a.x : a.x + Math.sign(b.x - a.x) * (d - L1), y = d < L1 ? a.y + Math.sign(b.y - a.y) * d : b.y;
      g.fillStyle = pk.hot ? 'rgba(255, 196, 92, .95)' : 'rgba(45, 212, 191, .95)';
      g.beginPath(); g.arc(x, y, 2.4 * k, 0, 6.283); g.fill();
    }
  }};
}

const MAKERS = {rain, net};
let io = null;
function watchCanvas(host) {
  const c = host.querySelector('.fx-canvas'), make = MAKERS[host.dataset.fx];
  if (!c || !make) return;
  const fx = make(c); fx.on = false; fx.host = host;
  if (RM.matches) { for (let i = 0; i < 40; i++) fx.draw(0); return; }
  live.add(fx);
  io ||= new IntersectionObserver(es => { for (const e of es) for (const f of live) if (f.host === e.target) f.on = e.isIntersecting; kick(); });
  io.observe(host);
  let rt = 0; const ro = new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => fx.resize(), 120); }); ro.observe(host);
  fx.cleanup = () => { io.unobserve(host); ro.disconnect(); live.delete(fx); };
}

// reveal cards and sections as they scroll in, with a small stagger
let rio = null;
function reveal(root) {
  const els = root.querySelectorAll('.topic-card, .kt-card, .note, .worked, .terms, .tool-card, .paper-head, .kt-h, .how');
  if (RM.matches || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  rio ||= new IntersectionObserver(es => {
    let i = 0;
    for (const e of es) if (e.isIntersecting) { const el = e.target; el.style.setProperty('--d', (i++ % 10) * 40 + 'ms'); el.classList.add('in'); rio.unobserve(el); if (el.matches('.kt-card')) decode(el.querySelector('[data-scr]')); }
  }, {rootMargin: '0px 0px -6% 0px'});
  els.forEach(e => { e.classList.add('rv'); rio.observe(e); });
}

// a term "decodes" from random characters the first time it appears
const POOL = '01ABCDEF#$%&<>/{}=+*';
function decode(el) {
  if (!el || el.dataset.done || RM.matches) return; el.dataset.done = 1;
  const txt = el.textContent; if (txt.length > 40) return;
  let f = 0; const steps = 10;
  const tick = () => {
    if (el.querySelector('mark')) { el.dataset.done = 1; return; }
    f++; const keep = Math.floor(txt.length * f / steps);
    el.textContent = txt.slice(0, keep) + txt.slice(keep).replace(/\S/g, () => POOL[(Math.random() * POOL.length) | 0]);
    if (f < steps) setTimeout(tick, 32); else if (!el.querySelector('mark')) el.textContent = txt;
  };
  tick();
}

// terminal typing, then count-ups
function typeOut(root) {
  root.querySelectorAll('[data-type]').forEach(el => {
    const txt = el.dataset.type, after = el.closest('pre')?.querySelector('[data-after]');
    const done = () => { el.textContent = txt; if (after) { after.classList.add('show'); countUp(after); } };
    if (RM.matches) return done();
    if (after) after.classList.remove('show');
    let i = 0; const step = () => { if (!el.isConnected) return; el.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(step, 22 + Math.random() * 30); else setTimeout(done, 220); };
    setTimeout(step, 250);
  });
}
function countUp(root) {
  root.querySelectorAll('[data-count]').forEach(el => {
    const to = Number(el.dataset.count); if (RM.matches) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 700;
    const f = now => { const p = Math.min(1, (now - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  });
}

// cards lean towards the pointer (mouse / trackpad only)
let tiltOn = false;
function tilt(root) {
  if (tiltOn || !FINE.matches || RM.matches) return; tiltOn = true;
  root.addEventListener('pointermove', e => {
    const c = e.target.closest('.topic-card, .kt-card'); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg'); c.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg');
    c.style.setProperty('--mx', (x + .5) * 100 + '%'); c.style.setProperty('--my', (y + .5) * 100 + '%');
  }, {passive: true});
  root.addEventListener('pointerout', e => { const c = e.target.closest('.topic-card, .kt-card'); if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); } }, {passive: true});
}

export function mountFx(root, animate = true) {
  for (const f of [...live]) if (!f.host.isConnected) f.cleanup?.();
  if (rio) { rio.disconnect(); rio = null; }
  root.querySelectorAll('[data-fx]').forEach(watchCanvas);
  if (animate) { reveal(root); typeOut(root); } else { root.querySelectorAll('[data-type]').forEach(el => { el.textContent = el.dataset.type; }); root.querySelectorAll('[data-after]').forEach(el => { el.classList.add('show'); el.querySelectorAll('[data-count]').forEach(c => { c.textContent = c.dataset.count; }); }); }
  tilt(root); kick();
}
