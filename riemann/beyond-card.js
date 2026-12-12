// Fresh Beyond home: the Riemann card's little board. It traces zeta(1/2 + it) as t climbs, and rings the origin
// at every zero. It runs only while the card is on screen and the tab is open; reduced motion (and Fresh's
// low graphics mode) gets the finished picture, drawn once. Beyond draws its home again on every visit to it, so
// RHCard.mount(card) returns the function that stops it.
window.RHCard = { mount(card) {
  const cv = card && card.querySelector('[data-rh-canvas]');
  if (!cv || !window.RH) return () => { };
  const stepEl = card.querySelector('[data-rh-step]'), readEl = card.querySelector('[data-rh-read]'), valEl = card.querySelector('[data-rh-val]');
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = 50, DT = 0.04, pts = [];
  for (let t = 0; t <= T + 1e-9; t += DT) pts.push(RH.zeta(0.5, t));
  const zeros = RH.zeros(T + 1);
  const g = cv.getContext('2d');
  let w = 0, h = 0, k = 1, ox = 0, oy = 0, raf = 0, on = false, start = 0;
  const LOOP = 26; // seconds for one climb
  function size() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    k = Math.min(w / 5.6, h / 4.8); ox = w * 0.5 - 1.1 * k; oy = h * 0.5;
    draw(still ? T : current());
  }
  const current = () => ((performance.now() - start) / 1000 % LOOP) / LOOP * (T + 4);
  function draw(t) {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = '#ffffff1a'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(12, oy); g.lineTo(w - 12, oy); g.moveTo(ox, 10); g.lineTo(ox, h - 10); g.stroke();
    const n = Math.min(pts.length - 1, Math.floor(Math.min(t, T) / DT));
    g.lineJoin = 'round';
    // the whole path so far, faint; the latest stretch bright
    g.strokeStyle = '#7fe0c0'; g.globalAlpha = 0.35; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(ox + pts[0][0] * k, oy - pts[0][1] * k);
    for (let i = 1; i <= n; i++) g.lineTo(ox + pts[i][0] * k, oy - pts[i][1] * k);
    g.stroke();
    const back = Math.floor(3 / DT);
    for (let j = Math.max(1, n - back); j <= n; j += 4) {
      g.globalAlpha = (j - (n - back)) / back; g.strokeStyle = '#dcef9f'; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(ox + pts[j - 1][0] * k, oy - pts[j - 1][1] * k);
      for (let i = j; i <= Math.min(n, j + 4); i++) g.lineTo(ox + pts[i][0] * k, oy - pts[i][1] * k);
      g.stroke();
    }
    g.globalAlpha = 1;
    let found = 0, last = -9;
    for (const z of zeros) { if (z > t) break; found++; last = z; }
    const since = t - last;
    if (since < 1.6 && !still) { const f = since / 1.6; g.globalAlpha = 1 - f; g.strokeStyle = '#f3c77a'; g.lineWidth = 2.5; g.beginPath(); g.arc(ox, oy, 6 + 34 * f, 0, 7); g.stroke(); g.globalAlpha = 1; }
    g.fillStyle = '#f3c77a'; g.beginPath(); g.arc(ox, oy, 3.5, 0, 7); g.fill();
    if (t <= T) { g.fillStyle = '#fff'; g.beginPath(); g.arc(ox + pts[n][0] * k, oy - pts[n][1] * k, 4.5, 0, 7); g.fill(); }
    stepEl.textContent = 't = ' + Math.min(t, T).toFixed(2);
    if (found) { readEl.textContent = 'Zero ' + found + ' on the line, at ½ + i·'; valEl.textContent = last.toFixed(4); }
    else { readEl.textContent = 'Climbing the critical line…'; valEl.textContent = ''; }
  }
  function frame() { draw(current()); raf = requestAnimationFrame(frame); }
  function run(v) {
    if (still || v === on) return;
    on = v;
    if (on) raf = requestAnimationFrame(frame); else cancelAnimationFrame(raf);
  }
  start = performance.now();
  const ro = 'ResizeObserver' in window ? new ResizeObserver(size) : null;
  if (ro) ro.observe(cv); else addEventListener('resize', size);
  size();
  let io = null, seen = false;
  const wake = () => run(seen && !document.hidden);
  if (!still && 'IntersectionObserver' in window) {
    io = new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; wake(); });
    io.observe(card);
    document.addEventListener('visibilitychange', wake);
  }
  return () => { run(false); if (ro) ro.disconnect(); else removeEventListener('resize', size); if (io) io.disconnect(); document.removeEventListener('visibilitychange', wake); };
} };
