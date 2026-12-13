/* Physics Bites: the turning model on the home page, made of thousands of dots like Quilio's orbital. Five scenes:
   a bar magnet whose field lines carry flowing particles; two sources making an interference pattern on water;
   a solar system (planets with trails, a moon, an asteroid belt and a comet whose tail points away from the Sun);
   hydrogen's orbitals (sampled from |ψ|², coloured by the sign of ψ), changing from one to the next; and two black holes
   orbiting each other, denting space and sending out gravitational waves. Drag to turn it. It draws only while it is
   on screen, and holds still for reduced motion.
   PB.homeModel(el) -> stop() */
(function () {
  const PB = (window.PB = window.PB || {});
  const TAU = Math.PI * 2, R = Math.random;
  const small = () => innerWidth < 700;

  /* colours on the black screen: 0 = cool grey, 0.5 = white, 1 = amber; with 10 steps of opacity */
  const STOPS = [[108, 128, 168], [236, 237, 242], [255, 174, 66]];
  const LUT = [];
  for (let c = 0; c <= 20; c++) {
    const u = c / 20, k = u < 0.5 ? 0 : 1, f = u < 0.5 ? u * 2 : (u - 0.5) * 2, a = STOPS[k], b = STOPS[k + 1];
    const rgb = a.map((v, i) => Math.round(v + (b[i] - v) * f)).join(',');
    LUT.push(Array.from({ length: 11 }, (_, j) => `rgba(${rgb},${(j / 10).toFixed(2)})`));
  }

  /* ---------- the scenes. build() makes the fixed dots; step(t, add) adds the moving ones.
     A dot is [x, y, z, colour 0..1, size, opacity]. ---------- */
  // the field of a bar magnet (a dipole): r = r0 sin²θ in each plane through its axis
  const FIELD = {
    t: 'Magnetic field', yaw: 0.25, pitch: 0.3, s: 'A bar magnet: field lines from N to S, with the field flowing along them',
    build() {
      const P = [], planes = small() ? 8 : 12;
      for (let j = 0; j < planes; j++) for (let k = 1; k <= 9; k++) {
        const phi = (j / planes) * Math.PI, r0 = 0.13 + k * 0.062;
        for (let i = 0; i < 80; i++) {
          const th = 0.1 + (i / 79) * (Math.PI - 0.2), r = r0 * 1.9 * Math.pow(Math.sin(th), 2); if (r < 0.1) continue;
          const x = r * Math.cos(th) * 1.05, y = r * Math.sin(th);
          for (const sgn of [1, -1]) P.push([x, sgn * y * Math.cos(phi), sgn * y * Math.sin(phi), 1 - i / 79, 0.8, 0.55]);
        }
      }
      // the magnet: a solid bar, N half amber and S half violet
      for (let i = 0; i < 900; i++) { const x = (R() - 0.5) * 0.62, f = R(), y = (f < 0.5 ? (R() < 0.5 ? -1 : 1) * 0.07 : (R() - 0.5) * 0.14), z = (f < 0.5 ? (R() - 0.5) * 0.14 : (R() < 0.5 ? -1 : 1) * 0.07); P.push([x, y, z, x > 0 ? 1 : 0, 1.3, 1]); }
      return P;
    },
    step(t, add) {
      // particles flowing along the lines, from N round to S
      const planes = small() ? 8 : 12;
      for (let j = 0; j < planes; j++) for (let k = 1; k <= 9; k++) for (let q = 0; q < 2; q++) for (const sgn of [1, -1]) {
        const phi = (j / planes) * Math.PI, r0 = 0.13 + k * 0.062, s = (q / 2 + t * (0.16 - k * 0.008) + j * 0.13 + k * 0.07) % 1;
        const th = 0.1 + s * (Math.PI - 0.2), r = r0 * 1.9 * Math.pow(Math.sin(th), 2); if (r < 0.1) continue;
        const x = r * Math.cos(th) * 1.05, y = r * Math.sin(th);
        add(x, sgn * y * Math.cos(phi), sgn * y * Math.sin(phi), 1 - s, 1.7, 1);
      }
    }
  };
  // two coherent sources: waves on a surface, decaying as they spread; bright where they add, flat on the nodal lines
  const WAVE = {
    t: 'Water waves', yaw: 0.5, pitch: 0.62, s: 'Two sources in step: the waves add where they meet crest to crest, and cancel on the nodal lines',
    build() { return []; },
    step(t, add) {
      const nx = small() ? 70 : 104, nz = small() ? 48 : 70;
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const x = (i / (nx - 1) - 0.5) * 2.6, z = (j / (nz - 1) - 0.5) * 1.8, d1 = Math.hypot(x + 0.42, z), d2 = Math.hypot(x - 0.42, z);
        const y = 0.11 * (Math.sin(d1 * 15 - t * 3.2) / Math.sqrt(1 + d1 * 3) + Math.sin(d2 * 15 - t * 3.2) / Math.sqrt(1 + d2 * 3));
        add(x, y, z, Math.max(0, Math.min(1, 0.5 + y * 4.2)), 1.1, 0.75);
      }
      // the two dippers, bobbing
      for (const sx of [-0.42, 0.42]) for (let i = 0; i < 40; i++) add(sx + (R() - 0.5) * 0.03, 0.1 + i * 0.008 + 0.04 * Math.sin(t * 3.2), (R() - 0.5) * 0.03, 1, 2, 1);
    }
  };
  // the solar system: Kepler's third law sets each speed (T² ∝ a³)
  const PLANETS = [[0.34, 0.05, 0.05, 1.6, 0.9], [0.5, 0.02, -0.04, 2.2, 0.75], [0.68, 0.03, 0.03, 2.4, 0.3], [0.86, 0.08, -0.06, 2, 0.6], [1.32, 0.05, 0.04, 3.6, 0.85], [1.62, 0.06, -0.05, 3, 0.95]];
  const kepler = (a, e, inc, ang) => { const r = (a * (1 - e * e)) / (1 + e * Math.cos(ang)); const x = r * Math.cos(ang), z = r * Math.sin(ang); return [x, z * Math.sin(inc), z * Math.cos(inc)]; };
  const ORBIT = {
    t: 'Solar system', yaw: 0.6, pitch: 0.42, s: 'Planets on Kepler orbits, a moon, the asteroid belt and a comet whose tail points away from the Sun',
    build() {
      const P = [];
      for (let i = 0; i < 700; i++) { const u = R() * TAU, v = Math.acos(2 * R() - 1), r = 0.12 * (0.85 + 0.15 * R()); P.push([r * Math.sin(v) * Math.cos(u), r * Math.cos(v), r * Math.sin(v) * Math.sin(u), 1, 1.2, 0.9]); }
      PLANETS.forEach(([a, e, inc]) => { for (let i = 0; i < 180; i++) { const p = kepler(a, e, inc, (i / 180) * TAU); P.push([p[0], p[1], p[2], 0, 0.6, 0.22]); } });
      return P;
    },
    belt: null,
    step(t, add) {
      // the Sun's surface churns
      for (let i = 0; i < 90; i++) { const u = R() * TAU, v = Math.acos(2 * R() - 1), r = 0.13 + R() * 0.05; add(r * Math.sin(v) * Math.cos(u), r * Math.cos(v), r * Math.sin(v) * Math.sin(u), 0.85 + R() * 0.15, 1, 0.5); }
      PLANETS.forEach(([a, e, inc, size, col], k) => {
        const w = 0.9 / Math.pow(a, 1.5), ang = t * w + k * 1.7;
        // a trail a quarter of an orbit long, fading
        for (let i = 0; i < 46; i++) { const p = kepler(a, e, inc, ang - i * 0.03); add(p[0], p[1], p[2], col, 1.6 - i * 0.025, 1 - i / 46); }
        const p = kepler(a, e, inc, ang);
        for (let i = 0; i < 26; i++) { const u = R() * TAU, v = Math.acos(2 * R() - 1), r = 0.012 * size; add(p[0] + r * Math.sin(v) * Math.cos(u), p[1] + r * Math.cos(v), p[2] + r * Math.sin(v) * Math.sin(u), col, 1.8, 1); }
        if (k === 2) { const m = t * 5; for (let i = 0; i < 14; i++) { const q = m - i * 0.08; add(p[0] + 0.07 * Math.cos(q), p[1] + 0.015 * Math.sin(q), p[2] + 0.07 * Math.sin(q), 0.5, 1.3 - i * 0.05, 1 - i / 14); } }
      });
      // the asteroid belt, each rock at its own Kepler speed
      if (!this.belt) { this.belt = []; for (let i = 0; i < (small() ? 500 : 1100); i++) this.belt.push([1.02 + R() * 0.16, R() * TAU, (R() - 0.5) * 0.04]); }
      for (const [r, a0, h] of this.belt) { const a = a0 + t * 0.9 / Math.pow(r, 1.5); add(r * Math.cos(a), h, r * Math.sin(a), 0.4, 0.9, 0.55); }
      // a comet on a long ellipse: its tail points away from the Sun and grows near it
      const ce = 0.78, ca = 0.95, cang = (t * 0.35) % TAU, cp = kepler(ca, ce, 0.25, cang), cr = Math.hypot(cp[0], cp[1], cp[2]);
      const ux = cp[0] / cr, uy = cp[1] / cr, uz = cp[2] / cr, tail = Math.min(0.9, 0.18 / cr);
      for (let i = 0; i < 120; i++) { const d = (i / 120) * tail, s = (R() - 0.5) * 0.04 * (i / 120); add(cp[0] + ux * d + s, cp[1] + uy * d + s, cp[2] + uz * d + s, 0.15 + 0.6 * (1 - i / 120), 1.4 - i * 0.008, 1 - i / 120); }
    }
  };
  // hydrogen's orbitals: dots drawn at random from |ψ|², each coloured by the sign of ψ
  const ORBS = [
    ['2p', (r, c, s, phi) => r * Math.exp(-r / 2) * c, 5],
    ['3d', (r, c, s, phi) => r * r * Math.exp(-r / 3) * (3 * c * c - 1), 13],
    ['3d', (r, c, s, phi) => r * r * Math.exp(-r / 3) * s * s * Math.sin(2 * phi), 13],
    ['4f', (r, c, s, phi) => r * r * r * Math.exp(-r / 4) * (5 * c * c * c - 3 * c), 22],
    ['4f', (r, c, s, phi) => r * r * r * Math.exp(-r / 4) * s * s * c * Math.sin(2 * phi), 22]
  ];
  function sampleOrb(o, n) {
    const [, psi, L] = o, out = []; let max = 0;
    for (let i = 0; i < 4000; i++) { const x = (R() - 0.5) * 2 * L, y = (R() - 0.5) * 2 * L, z = (R() - 0.5) * 2 * L, r = Math.hypot(x, y, z) || 1e-6, v = psi(r, z / r, Math.hypot(x, y) / r, Math.atan2(y, x)); max = Math.max(max, v * v); }
    while (out.length < n) {
      const x = (R() - 0.5) * 2 * L, y = (R() - 0.5) * 2 * L, z = (R() - 0.5) * 2 * L, r = Math.hypot(x, y, z) || 1e-6, v = psi(r, z / r, Math.hypot(x, y) / r, Math.atan2(y, x));
      if (R() * max * 0.6 < v * v) out.push([x / L * 0.95, z / L * 0.95, y / L * 0.95, v > 0 ? 1 : 0]);
    }
    return out;
  }
  const ORB = {
    t: 'Atomic orbitals', yaw: 0.6, pitch: 0.25, s: 'Hydrogen: where the electron is likely to be, |ψ|², coloured by the sign of ψ',
    sets: null, n: 0,
    build() { this.n = small() ? 3200 : 5200; this.sets = ORBS.map((o) => sampleOrb(o, this.n)); return []; },
    label(t) { const i = Math.floor(t / 4.5) % ORBS.length; return `Hydrogen ${ORBS[i][0]} orbital: where the electron is likely to be (|ψ|²), coloured by the sign of ψ`; },
    step(t, add) {
      const i = Math.floor(t / 4.5) % ORBS.length, j = (i + 1) % ORBS.length, f = Math.max(0, Math.min(1, ((t % 4.5) - 3.4) / 1.1)), e = f * f * (3 - 2 * f);
      const A = this.sets[i], B = this.sets[j];
      for (let k = 0; k < this.n; k++) {
        const a = A[k], b = B[k], w = 0.012 * Math.sin(t * 2 + k);
        add(a[0] + (b[0] - a[0]) * e + w, a[1] + (b[1] - a[1]) * e - w, a[2] + (b[2] - a[2]) * e, a[3] + (b[3] - a[3]) * e, 1, 0.7);
      }
      for (let k = 0; k < 40; k++) { const u = R() * TAU, v = Math.acos(2 * R() - 1), r = 0.03; add(r * Math.sin(v) * Math.cos(u), r * Math.cos(v), r * Math.sin(v) * Math.sin(u), 0.5, 2, 1); }
    }
  };
  // two black holes in orbit: each dents space; the pair sends out a spiral of gravitational waves at twice the orbit's rate
  const HOLES = {
    t: 'Black holes', yaw: 0.6, pitch: 0.78, s: 'Two black holes orbiting each other, curving space and sending out gravitational waves',
    build() { return []; },
    step(t, add) {
      const n = small() ? 64 : 92, W2 = 0.27, a = t * 1.5, b1 = [W2 * Math.cos(a), W2 * Math.sin(a)], b2 = [-b1[0], -b1[1]];
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = (i / (n - 1) - 0.5) * 2.7, z = (j / (n - 1) - 0.5) * 2.7, r = Math.hypot(x, z);
        if (r > 1.38) continue;
        const r1 = Math.hypot(x - b1[0], z - b1[1]), r2 = Math.hypot(x - b2[0], z - b2[1]);
        const well = -0.05 / Math.sqrt(r1 * r1 + 0.01) - 0.05 / Math.sqrt(r2 * r2 + 0.01);
        const ph = Math.atan2(z, x), ripple = r > 0.36 ? 0.085 * Math.sin(2 * ph - 2 * a - r * 11) / (1 + r * 1.4) * Math.min(1, (r - 0.36) * 4) : 0;
        const y = Math.max(-0.75, well) + ripple + 0.12;
        add(x, y, z, Math.max(0, Math.min(1, 0.5 + ripple * 7 + well * 0.6)), (i % 4 === 0 || j % 4 === 0) ? 1.1 : 0.7, (i % 4 === 0 || j % 4 === 0) ? 0.85 : 0.4);
      }
      // the holes themselves, and the glowing gas they pull round
      for (const [bx, bz] of [b1, b2]) {
        for (let k = 0; k < 120; k++) { const u = R() * TAU, v = Math.acos(2 * R() - 1), r = 0.055; add(bx + r * Math.sin(v) * Math.cos(u), -0.3 + r * Math.cos(v), bz + r * Math.sin(v) * Math.sin(u), 0, 1.6, 1); }
        for (let k = 0; k < 60; k++) { const q = t * 6 + k * 0.25, r = 0.085 + (k % 3) * 0.012; add(bx + r * Math.cos(q), -0.3 + 0.008 * Math.sin(q * 2), bz + r * Math.sin(q), 1, 1.4, 1 - k / 70); }
      }
    }
  };
  const MODELS = [FIELD, WAVE, ORBIT, ORB, HOLES];

  PB.homeModel = function (el) {
    const cv = el.querySelector('canvas'), ctx = cv.getContext('2d'), title = el.querySelector('#mTitle'), sub = el.querySelector('#mSub'), chips = el.querySelector('#mChips');
    const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mi = 0, P = [], yaw = 0.6, pitch = 0.36, raf = 0, alive = true, vis = true, t = 0, last = 0, drag = null, W = 0, H = 0, dpr = 1, subTxt = '';
    // dots of this frame, in flat arrays (no garbage)
    const MAX = 40000, XS = new Float32Array(MAX), YS = new Float32Array(MAX), ZS = new Float32Array(MAX), CS = new Uint8Array(MAX), SS = new Float32Array(MAX), AS = new Uint8Array(MAX);
    let ord = new Uint32Array(MAX), n = 0;
    chips.innerHTML = MODELS.map((m, i) => `<button type="button" data-i="${i}" class="${i ? '' : 'on'}">${m.t}</button>`).join('');
    const setSub = (s) => { if (s !== subTxt) { subTxt = s; sub.textContent = s + ' · drag to turn'; } };
    const setM = (i) => { mi = i; P = MODELS[i].build(); t = 0; yaw = MODELS[i].yaw; pitch = MODELS[i].pitch; title.textContent = MODELS[i].t; setSub(MODELS[i].s); chips.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i)); kick(); };
    chips.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setM(+b.dataset.i); });
    const size = () => { const r = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; kick(); };
    const ro = new ResizeObserver(size); ro.observe(cv);
    const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; kick(); }); io.observe(cv);
    cv.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY, yaw, pitch]; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
    cv.addEventListener('pointermove', (e) => { if (!drag) return; yaw = drag[2] + (e.clientX - drag[0]) * 0.008; pitch = Math.max(-1.2, Math.min(1.3, drag[3] + (e.clientY - drag[1]) * 0.006)); kick(); });
    const up = () => { drag = null; cv.style.cursor = ''; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    let cy = 1, sy = 0, cp = 1, sp = 0, sc = 1, ox = 0, oy = 0;
    function add(x, y, z, col, s, a) {
      if (n >= MAX) return;
      const X = cy * x + sy * z, Z = -sy * x + cy * z, Y = cp * y - sp * Z, Z2 = sp * y + cp * Z, k = 1 / (2.7 - Z2);
      XS[n] = ox + X * sc * k * 2.3; YS[n] = oy - Y * sc * k * 2.3; ZS[n] = Z2; CS[n] = Math.round(col * 20); SS[n] = s * (1.3 + (Z2 + 1) * 0.6); AS[n] = Math.max(0, Math.min(10, Math.round(a * (0.45 + 0.35 * (Z2 + 1)) * 10))); n++;
    }
    function frame(now) {
      raf = 0; if (!alive) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; if (!still) { t += dt; if (!drag) yaw += dt * 0.12; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      cy = Math.cos(yaw); sy = Math.sin(yaw); cp = Math.cos(pitch); sp = Math.sin(pitch); sc = Math.min(W, H) * 0.42; ox = W * 0.52; oy = H * 0.44;
      const M = MODELS[mi]; n = 0;
      for (let i = 0; i < P.length; i++) { const p = P[i]; add(p[0], p[1], p[2], p[3], p[4], p[5]); }
      M.step(t, add);
      if (M.label) setSub(M.label(t));
      // far dots first
      for (let i = 0; i < n; i++) ord[i] = i;
      const o = ord.subarray(0, n); o.sort((a, b) => ZS[a] - ZS[b]);
      for (let k = 0; k < n; k++) { const i = o[k], s = SS[i]; if (!AS[i]) continue; ctx.fillStyle = LUT[CS[i]][AS[i]]; ctx.fillRect(XS[i] - s / 2, YS[i] - s / 2, s, s); }
      if (vis && !document.hidden && !still) raf = requestAnimationFrame(frame); else if (still || !vis) last = 0;
    }
    function kick() { if (!raf && alive) raf = requestAnimationFrame(frame); }
    const onVis = () => { if (!document.hidden) kick(); }; document.addEventListener('visibilitychange', onVis);
    setM(0); size();
    return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  };
})();
