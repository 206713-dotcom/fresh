/* Physics Bites: the night sky behind the pages, as Twistor's (subjects/physics/js/void.js): still stars, drawn once and again
   only on a resize. Hidden on the white screen (tw.css). */
(function () {
  const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  /* ---------- static background: drawn once per resize ---------- */
  function drawVoid() {
    const cv = document.getElementById('void'); if (!cv) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5), W = innerWidth, H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    const r = rng(11), n = Math.round((W * H) / 4600);
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = r() * H * 0.98, m = Math.pow(r(), 3.2), a = 0.12 + 0.6 * m, s = 0.35 + 1.15 * m, w = r();
      c.fillStyle = `rgba(${Math.round(205 + 50 * w)},${Math.round(218 + 30 * w)},255,${a.toFixed(3)})`; c.beginPath(); c.arc(x, y, s, 0, 6.2832); c.fill();
      if (m > 0.55) { const gl = c.createRadialGradient(x, y, 0, x, y, 7 * s); gl.addColorStop(0, `rgba(170,205,255,${(0.18 * m).toFixed(3)})`); gl.addColorStop(1, 'rgba(170,205,255,0)'); c.fillStyle = gl; c.beginPath(); c.arc(x, y, 7 * s, 0, 6.2832); c.fill(); }
    }
  }
  let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawVoid, 120); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', drawVoid); else drawVoid();
})();
