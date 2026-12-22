// Krillion: the top of the sea, on the menu and before each dive. The title floats half in and half out of the water, and
// the part underwater bends as the waves pass. It has a canvas of its own that scrolls with the page; it stops when it is
// off the screen or the tab is hidden, and is one still picture for reduced motion.
//   KrillSurface.mount(canvas, ['Krillion'], { sky, ink, face })   one or more lines of title; the size is worked out to fit
// The Fresh homepage's Krillion section uses it too (home.js).
(function () {
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('is-lite');
  function mount(cv, lines, { sky: air = '#eef2ea', ink = '#203e32', face: FACE = 'Anton, Impact, "Arial Narrow Bold", sans-serif' } = {}) {
    const c = cv.getContext('2d'), dry = document.createElement('canvas'), wet = document.createElement('canvas');
    let W = 0, H = 0, D = 1, y0 = 0, tw = 0, th = 0, raf = 0, seen = true, last = 0, t = 0, slow = 0, lean = false;
    lines = lines.map((l) => l.toUpperCase());
    function letters() {                              // the title once in each colour; a frame only copies them
      const x = dry.getContext('2d'); x.font = `400 100px ${FACE}`;
      const wide = Math.max(...lines.map((l) => x.measureText(l).width)) / 100, px = Math.min((W - 28) / wide, H * (lines.length > 1 ? .27 : .5), 250), gap = px * 1.06;
      tw = Math.ceil(wide * px) + 8; th = Math.ceil(gap * lines.length + px * .16);
      for (const [k, top, end] of [[dry, ink, ink], [wet, '#f3f6ea', '#b9dcc4']]) {
        k.width = Math.ceil(tw * D); k.height = Math.ceil(th * D); const q = k.getContext('2d'); q.scale(D, D); q.font = `400 ${px}px ${FACE}`; q.textAlign = 'center'; q.textBaseline = 'alphabetic';
        const g = q.createLinearGradient(0, 0, 0, th); g.addColorStop(0, top); g.addColorStop(1, end); q.fillStyle = g; lines.forEach((l, i) => q.fillText(l, tw / 2, gap * i + px * .98));
      }
    }
    function size() { const r = cv.getBoundingClientRect(); if (!r.width) return; D = lean ? 1 : Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = Math.round(W * D); cv.height = Math.round(H * D); y0 = H * .6; letters(); draw(); }
    const wave = (x, k) => (k ? Math.sin(x * .011 - t * .7 + k * 2) * 6 + Math.sin(x * .023 + t * .5 + k) * 4 : Math.sin(x * .013 + t * 1.15) * 5 + Math.sin(x * .031 - t * .9) * 2.6);
    function edge(k, dy) { for (let x = -10; x <= W + 10; x += 10) c.lineTo(x, y0 + dy + wave(x, k)); }
    const over = (k, dy) => { c.beginPath(); c.moveTo(-10, -10); edge(k, dy); c.lineTo(W + 10, -10); c.closePath(); };
    const under = (k, dy) => { c.beginPath(); c.moveTo(-10, H + 10); edge(k, dy); c.lineTo(W + 10, H + 10); c.closePath(); };
    function draw() {
      c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H);
      const ty = y0 - th * (lines.length > 1 ? .56 : .6) + Math.sin(t * .9) * 3, tx = (W - tw) / 2, R = Math.min(W * .42, y0 * .82);
      c.save(); over(0, 0); c.clip();
      const sky = c.createLinearGradient(0, 0, 0, y0); sky.addColorStop(0, air); sky.addColorStop(1, '#dfe9ae'); c.fillStyle = sky; c.fillRect(0, 0, W, y0 + 20);
      c.fillStyle = '#fbfce8'; c.beginPath(); c.arc(W / 2, y0 + 4, R, 0, 7); c.fill();
      for (const [k, dy, col] of [[2, -15, '#a9cfae'], [1, -7, '#63ab98']]) { under(k, dy); c.fillStyle = col; c.fill(); }
      c.drawImage(dry, tx, ty, tw, th); c.restore();
      c.save(); under(0, 0); c.clip();
      const lit = c.createLinearGradient(0, y0, 0, H); lit.addColorStop(0, 'rgba(120,196,170,.55)'); lit.addColorStop(1, 'rgba(120,196,170,0)'); c.fillStyle = lit; c.fillRect(0, y0 - 14, W, H - y0 + 14);
      const from = Math.max(0, y0 - 14 - ty), step = 3;
      for (let y = Math.floor(from); y < th; y += step) { const h = Math.min(step, th - y), k = Math.min(1, (y - from) / 40); c.drawImage(wet, 0, y * D, tw * D, h * D, tx + (Math.sin(y * .11 + t * 2.3) * 3.4 + Math.sin(y * .043 - t * 1.4) * 3) * k, ty + y, tw, h + .5); }
      if (W) {                                         // the krill, up and down under its name
        const p = (t * .035) % 2, right = p < 1, x = right ? -90 + p * (W + 180) : W + 90 - (p - 1) * (W + 180), s = Math.min(1.1, Math.max(.7, W / 700));
        c.translate(still() ? W * .74 : x, y0 + (H - y0) * .72 + Math.sin(t * 1.3) * 7); c.rotate(Math.sin(t * 1.1) * .06); c.scale(right ? s : -s, s); window.KrillCreatures.krill(c, t, false, 1.2);
      }
      c.restore();
      c.lineCap = 'round'; c.strokeStyle = 'rgba(251,252,232,.95)'; c.lineWidth = 3; c.beginPath(); edge(0, 0); c.stroke();
      c.strokeStyle = 'rgba(251,252,232,.3)'; c.lineWidth = 2; c.beginPath(); edge(0, 9); c.stroke();
    }
    function loop(now) { raf = 0; if (!cv.isConnected) return gone(); const dt = (now - last) / 1000 || 0; t += Math.min(.1, dt); last = now; if (!lean && dt < .3) { slow += (dt - slow) * .04; if (slow > .034) { lean = true; size(); } } draw(); go(); }   // fewer pixels where it can't keep up
    function go() { if (!raf && seen && !document.hidden && !still()) raf = requestAnimationFrame(loop); }
    const eye = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; go(); }), fit = new ResizeObserver(size);
    function gone() { eye.disconnect(); fit.disconnect(); document.removeEventListener('visibilitychange', go); }
    eye.observe(cv); fit.observe(cv); document.addEventListener('visibilitychange', go);
    document.fonts?.load(`40px ${FACE}`).then(() => { if (cv.isConnected && W) { letters(); draw(); } }).catch(() => {});
  }
  window.KrillSurface = { mount };
})();
