/* Physics Bites: the turning model on the home page, made of dots like Quilio's orbital: a magnetic field, a water wave
   and a solar system. Drag to turn it. It draws only while it is on screen, and holds still for reduced motion.
   PB.homeModel(el) -> stop() */
(function () {
  const PB = (window.PB = window.PB || {});
  const TAU = Math.PI * 2;
  const MODELS = [
    { key: 'field', t: 'Magnetic field', s: 'Field lines of a bar magnet, from N to S' },
    { key: 'wave', t: 'Water wave', s: 'Ripples spreading from two sources, crossing' },
    { key: 'orbit', t: 'Orbits', s: 'Planets held in their paths by gravity' }
  ];
  function build(key) {
    const P = []; // [x, y, z, colour 0/1, phase]
    if (key === 'field') {
      for (let k = 1; k <= 9; k++) for (let j = 0; j < 8; j++) {
        const phi = (j / 8) * TAU, r0 = 0.1 + k * 0.075;
        for (let i = 0; i < 70; i++) { const th = 0.12 + (i / 69) * (Math.PI - 0.24), r = r0 * 1.9 * Math.pow(Math.sin(th), 2); if (r < 0.06) continue; const x = r * Math.cos(th), y = r * Math.sin(th);
          P.push([x * 1.1, y * Math.cos(phi), y * Math.sin(phi), i < 35 ? 0 : 1, i / 69]); }
      }
      for (let i = 0; i < 260; i++) { const x = (Math.random() - 0.5) * 0.7, y = (Math.random() - 0.5) * 0.14, z = (Math.random() - 0.5) * 0.14; P.push([x, y, z, x > 0 ? 1 : 0, -1]); }
    } else if (key === 'wave') {
      for (let i = 0; i < 70; i++) for (let j = 0; j < 46; j++) P.push([(i / 69 - 0.5) * 2.4, 0, (j / 45 - 0.5) * 1.6, 0, 0]);
    } else {
      for (let i = 0; i < 500; i++) { const a = Math.random() * TAU, r = Math.random() * 0.13; P.push([r * Math.cos(a), (Math.random() - 0.5) * 0.12, r * Math.sin(a), 1, -1]); }
      [0.35, 0.55, 0.8, 1.05].forEach((R, k) => { for (let i = 0; i < 260; i++) { const a = (i / 260) * TAU; P.push([R * Math.cos(a), 0, R * Math.sin(a) * 0.98, 0, k + 1]); } });
    }
    return P;
  }
  PB.homeModel = function (el) {
    const cv = el.querySelector('canvas'), ctx = cv.getContext('2d'), title = el.querySelector('#mTitle'), sub = el.querySelector('#mSub'), chips = el.querySelector('#mChips');
    const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mi = 0, P = build(MODELS[0].key), yaw = 0.6, pitch = 0.32, raf = 0, alive = true, vis = true, t = 0, last = 0, drag = null, W = 0, H = 0, dpr = 1;
    chips.innerHTML = MODELS.map((m, i) => `<button type="button" data-i="${i}" class="${i ? '' : 'on'}">${m.t}</button>`).join('');
    const setM = (i) => { mi = i; P = build(MODELS[i].key); title.textContent = MODELS[i].t; sub.textContent = MODELS[i].s + ' · drag to turn'; chips.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i)); kick(); };
    chips.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setM(+b.dataset.i); });
    const size = () => { const r = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; kick(); };
    const ro = new ResizeObserver(size); ro.observe(cv);
    const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; kick(); }); io.observe(cv);
    cv.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY, yaw, pitch]; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
    cv.addEventListener('pointermove', (e) => { if (!drag) return; yaw = drag[2] + (e.clientX - drag[0]) * 0.008; pitch = Math.max(-1.2, Math.min(1.2, drag[3] + (e.clientY - drag[1]) * 0.006)); kick(); });
    const up = () => { drag = null; cv.style.cursor = ''; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    function frame(now) {
      raf = 0; if (!alive) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; if (!still) { t += dt; if (!drag) yaw += dt * 0.12; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const key = MODELS[mi].key, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), sc = Math.min(W, H) * 0.42, ox = W * 0.52, oy = H * 0.44;
      const out = [];
      for (let i = 0; i < P.length; i++) {
        let [x, y, z, col, ph] = P[i];
        if (key === 'wave') { const d1 = Math.hypot(x + 0.5, z), d2 = Math.hypot(x - 0.5, z); y = 0.07 * (Math.sin(d1 * 14 - t * 3) + Math.sin(d2 * 14 - t * 3)); col = y > 0 ? 0 : 1; }
        else if (key === 'field' && ph >= 0) { const s = (ph + t * 0.15) % 1; if ((s * 9) % 1 > 0.55) continue; }
        else if (key === 'orbit' && ph > 0) { const sp0 = 0.9 / Math.pow(ph, 1.5), a = Math.atan2(z, x), r = Math.hypot(x, z), aa = a + t * sp0 * 0.3; const lead = ((aa / TAU) % 1 + 1) % 1; x = r * Math.cos(aa); z = r * Math.sin(aa); if (lead > 0.02 && lead < 0.985) { if (Math.random() < 0.6) continue; } else col = 1; }
        const X = cy * x + sy * z, Z = -sy * x + cy * z, Y = cp * y - sp * Z, Z2 = sp * y + cp * Z, k = 1 / (2.6 - Z2);
        out.push([ox + X * sc * k * 2.2, oy - Y * sc * k * 2.2, Z2, col]);
      }
      out.sort((a, b) => a[2] - b[2]);
      for (const [x, y, z, col] of out) { const a = 0.35 + 0.5 * (z + 1) / 2, s = 1.6 + (z + 1) * 0.9; ctx.fillStyle = col ? `rgba(240,154,46,${a})` : `rgba(10,52,110,${a})`; ctx.fillRect(x - s / 2, y - s / 2, s, s); }
      if (vis && !document.hidden && !still) raf = requestAnimationFrame(frame); else if (still || !vis) last = 0;
    }
    function kick() { if (!raf && alive) raf = requestAnimationFrame(frame); }
    const onVis = () => { if (!document.hidden) kick(); }; document.addEventListener('visibilitychange', onVis);
    setM(0); size();
    return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  };
})();
