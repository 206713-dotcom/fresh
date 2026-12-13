/* Physics Bites: the entrance film, about eight seconds, in the manner of Quilio's.
   Thousands of dots move through five pictures of physics, each with a graph that draws itself in beside it:
     a travelling wave (two waves and their sum), the field of a magnet (the inverse-square law), black-body spectra at
     three temperatures (the curves and Wien's law through their peaks), an atom (its energy levels and a photon given out),
     and a spiral galaxy (Hubble's law). Then the camera falls through the middle onto the sky of the home page.
   It plays once per visit (sessionStorage pb.intro), or when Physics Bites is opened with #enter. Click, tap or press a
   key to skip. It does not play for people who ask for reduced motion (the page head decides). Light on purpose: one
   draw call for the dots and a few lines on a 2D canvas for the graphs. */
(function () {
  'use strict';
  const root = document.documentElement, el = document.getElementById('intro');
  if (!el) return;
  let ended = false;
  function finish(fast) {
    if (ended) return; ended = true;
    el.style.transition = `opacity ${fast ? 0.18 : 0.45}s ease`; el.style.opacity = '0'; el.style.pointerEvents = 'none';
    setTimeout(() => { root.classList.remove('intro'); el.remove(); }, fast ? 200 : 470);
  }
  if (!root.classList.contains('intro')) { el.remove(); return; }
  try { sessionStorage.setItem('pb.intro', '1'); } catch (e) { /* fine */ }
  const c = document.getElementById('introGL'), sky = document.getElementById('introSky'), cap = document.getElementById('introCap');
  let gl = null; try { gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); } catch (e) { gl = null; }
  if (!gl) { setTimeout(() => finish(true), 200); return; }
  ['click', 'keydown', 'touchstart'].forEach((ev) => addEventListener(ev, () => finish(true), { once: true, passive: true }));
  // the graphs: a 2D canvas over the dots
  const g2 = document.createElement('canvas'); g2.setAttribute('aria-hidden', 'true');
  g2.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  c.after(g2); const g = g2.getContext('2d');

  const small = innerWidth < 700, N = small ? 7000 : 13000, TAU = Math.PI * 2, R = Math.random;
  /* ---------- the five shapes: each point is x, y, z and a colour from -1 (navy) to 1 (amber) ---------- */
  function wave() { const a = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const x = (i / N - 0.5) * 3.2, row = i % 7, y = 0.32 * Math.sin(x * 3.4) + (row - 3) * 0.035 * Math.cos(x * 2), z = (R() - 0.5) * 0.25; a.set([x, y, z, Math.sin(x * 3.4) >= 0 ? 1 : -1], i * 4); } return a; }
  function field() { const a = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const k = 1 + (Math.floor(i / 6) % 7), phi = (i % 6) / 6 * Math.PI + (R() - 0.5) * 0.03, th = 0.1 + R() * (Math.PI - 0.2), r = (0.12 + k * 0.1) * 3 * Math.pow(Math.sin(th), 2), x = r * Math.cos(th) * 1.1, y = r * Math.sin(th) * (R() < 0.5 ? 1 : -1); a.set([x * 0.5, y * Math.cos(phi) * 0.5, y * Math.sin(phi) * 0.5, th < Math.PI / 2 ? 1 : -1], i * 4); } return a; }
  // Planck's law, wavelength in μm: B ∝ 1 / (λ⁵ (e^(14388/λT) − 1))
  const planck = (l, T) => 1 / (Math.pow(l, 5) * (Math.exp(14388 / (l * T)) - 1));
  const TS = [3000, 4500, 6000], BMAX = planck(2898 / 6000, 6000);
  function spectrum() {
    const a = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) {
      const j = i % 3, T = TS[j], l = 0.12 + R() * 2.4, b = planck(l, T) / BMAX, x = (l - 1.3) * 1.25, top = b * 1.15 - 0.55;
      const y = R() < 0.55 ? top + (R() - 0.5) * 0.02 : -0.55 + R() * (top + 0.55);
      a.set([x, y, (j - 1) * 0.32 + (R() - 0.5) * 0.04, [1, 0, -1][j]], i * 4);
    }
    return a;
  }
  function atom() { const a = new Float32Array(N * 4); for (let i = 0; i < N; i++) { if (i % 6 === 0) { const u = R() * TAU, v = Math.acos(2 * R() - 1), r = 0.12 * Math.cbrt(R()); a.set([r * Math.sin(v) * Math.cos(u), r * Math.sin(v) * Math.sin(u), r * Math.cos(v), R() < 0.5 ? 1 : -1], i * 4); continue; }
    const shell = i % 3, R0 = 0.5 + shell * 0.28, tilt = shell * 1.05, s = R() * TAU, w = (R() - 0.5) * 0.06, x = (R0 + w) * Math.cos(s), y0 = (R0 + w) * Math.sin(s); a.set([x, y0 * Math.cos(tilt), y0 * Math.sin(tilt), 1], i * 4); } return a; }
  function galaxy() {
    const a = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) {
      if (i % 7 === 0) { const u = R() * TAU, v = Math.acos(2 * R() - 1), r = 0.16 * Math.cbrt(R()); a.set([r * Math.sin(v) * Math.cos(u), r * Math.cos(v) * 0.5, r * Math.sin(v) * Math.sin(u), 1], i * 4); continue; }
      const arm = i % 2, r = 0.12 + Math.pow(R(), 0.8) * 1.15, th = arm * Math.PI + Math.log(r / 0.12) * 2.2 + (R() - 0.5) * 0.45 / (0.4 + r), h = (R() - 0.5) * 0.06;
      const z = r * Math.sin(th), tilt = 0.95;   // tipped towards the camera, so the arms show
      a.set([r * Math.cos(th), h * Math.cos(tilt) - z * Math.sin(tilt), h * Math.sin(tilt) + z * Math.cos(tilt), r < 0.4 ? 1 : r < 0.75 ? 0 : -1], i * 4);
    }
    return a;
  }
  const SH = [wave(), field(), spectrum(), atom(), galaxy()];
  // when each change starts (s); each takes MORPH s. Then the fall through the middle and the end.
  const STARTS = [1.15, 2.65, 4.15, 5.65], MORPH = 1.0, FALL = 6.95, END = 8.0;

  const VS = `attribute vec4 aFrom; attribute vec4 aTo; attribute float aSeed;
uniform float uMix, uYaw, uPitch, uAspect, uZoom, uSize, uFit, uOffY;
varying float vSign; varying float vDepth;
void main(){
  float t = clamp(uMix*1.5 - aSeed*0.5, 0.0, 1.0); t = t*t*(3.0-2.0*t);
  vec3 p = mix(aFrom.xyz, aTo.xyz, t);
  float arc = sin(t*3.14159); p += arc*0.35*vec3(-p.z, sin(aSeed*40.0)*0.5, p.x);
  float cy = cos(uYaw), sy = sin(uYaw), cp = cos(uPitch), sp = sin(uPitch);
  vec3 q = vec3(cy*p.x + sy*p.z, p.y, -sy*p.x + cy*p.z); q = vec3(q.x, cp*q.y - sp*q.z, sp*q.y + cp*q.z);
  float k = 1.0/max(0.25, 3.0 - q.z - uZoom);
  gl_Position = vec4(q.x*k*1.9*uFit/uAspect, q.y*k*1.9*uFit + uOffY*(1.0 - uZoom/2.85), 0.0, 1.0);
  gl_PointSize = uSize*k; vSign = mix(aFrom.w, aTo.w, t); vDepth = q.z;
}`;
  const FS = `precision mediump float; varying float vSign; varying float vDepth; uniform float uAlpha;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c,c); if (d > 0.25) discard;
  float a = smoothstep(0.25, 0.02, d) * uAlpha * (0.55 + 0.45*smoothstep(-1.0, 1.0, vDepth));
  vec3 col = mix(vec3(0.42, 0.5, 0.66), vec3(1.0, 0.68, 0.26), smoothstep(-0.9, 0.9, vSign)); gl_FragColor = vec4(col*a, a); }`;
  const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = mk(gl.VERTEX_SHADER, VS), fs = mk(gl.FRAGMENT_SHADER, FS), prog = gl.createProgram();
  if (!vs || !fs) return finish(true);
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return finish(true);
  gl.useProgram(prog); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const U = {}; ['uMix', 'uYaw', 'uPitch', 'uAspect', 'uZoom', 'uSize', 'uAlpha', 'uFit', 'uOffY'].forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });
  const buf = (name, arr, size) => { const loc = gl.getAttribLocation(prog, name), b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); return { b, loc, size }; };
  const seed = new Float32Array(N); for (let i = 0; i < N; i++) seed[i] = R(); buf('aSeed', seed, 1);
  const BF = buf('aFrom', SH[0], 4), BT = buf('aTo', SH[1], 4);
  const set = (B, arr) => { gl.bindBuffer(gl.ARRAY_BUFFER, B.b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); gl.vertexAttribPointer(B.loc, B.size, gl.FLOAT, false, 0, 0); };
  let seg = 0, W = 0, H = 0, dpr = 1;
  function size() { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; g2.width = W * dpr; g2.height = H * dpr; gl.viewport(0, 0, c.width, c.height); }
  size(); addEventListener('resize', size);
  const ez = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

  /* ---------- the graphs ---------- */
  const NAVY = '#f5f5f7', AMBER = '#ffb347', BLUE = '#7fb4ff', INK = 'rgba(245,245,247,', F = '-apple-system, BlinkMacSystemFont, "SF Pro Text", InterVariable, system-ui, sans-serif';
  const font = (px, w) => `${w || 500} ${px}px ${F}`;
  // draw the first p (0..1) of a curve given as points
  function trace(pts, p, col, lw, dash) {
    const n = Math.max(2, Math.floor(pts.length * p)); if (p <= 0) return;
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.strokeStyle = col; g.lineWidth = lw || 1.6; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]);
  }
  // a glass card with axes; fn draws inside it (x0, y0 the origin, w, h the plot size, p the progress)
  function card(x, y, w, h, a, p, title, xl, yl, fn) {
    if (a <= 0.01) return;
    g.save(); g.globalAlpha = a; g.translate(x, y + (1 - a) * 10);
    g.fillStyle = 'rgba(22,22,23,.86)'; g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1;
    g.beginPath(); g.roundRect ? g.roundRect(0, 0, w, h, 14) : g.rect(0, 0, w, h); g.fill(); g.stroke();
    const pl = 34, pb = 26, pt = 34, pr = 14, x0 = pl, y0 = h - pb, pw = w - pl - pr, ph = h - pb - pt;
    // grid
    g.strokeStyle = 'rgba(255,255,255,.06)'; g.beginPath();
    for (let i = 1; i < 6; i++) { const gx = x0 + (pw * i) / 6; g.moveTo(gx, y0); g.lineTo(gx, y0 - ph * ez(p * 2)); }
    for (let i = 1; i < 4; i++) { const gy = y0 - (ph * i) / 4; g.moveTo(x0, gy); g.lineTo(x0 + pw * ez(p * 2), gy); }
    g.stroke();
    // axes, with arrow heads and ticks
    const ax = ez(p * 1.6);
    g.strokeStyle = INK + '.7)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + pw * ax, y0); g.moveTo(x0, y0); g.lineTo(x0, y0 - ph * ax); g.stroke();
    g.beginPath(); for (let i = 1; i <= 6; i++) { const gx = x0 + (pw * i) / 6; if (gx <= x0 + pw * ax) { g.moveTo(gx, y0); g.lineTo(gx, y0 + 3); } } g.stroke();
    g.fillStyle = INK + '.55)'; g.font = font(11); g.textAlign = 'right'; g.fillText(xl, x0 + pw, y0 + 18); g.save(); g.translate(x0 - 10, y0 - ph); g.textAlign = 'right'; g.fillText(yl, 0, 4); g.restore();
    g.fillStyle = INK + '.85)'; g.font = font(13, 500); g.textAlign = 'left'; g.fillText(title, 14, 22);
    g.save(); g.beginPath(); g.rect(x0 - 2, y0 - ph - 8, pw + 10, ph + 10); g.clip();
    fn(x0, y0, pw, ph, ez((p - 0.15) / 0.85));
    g.restore(); g.restore();
  }
  const lab = (t, x, y, col, al) => { g.fillStyle = col; g.font = font(11, 500); g.textAlign = al || 'left'; g.fillText(t, x, y); };
  const dot = (x, y, r, col) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = col; g.fill(); };

  const SCENES = [
    // 1. a travelling wave: two waves and their sum
    { title: 'Superposition', xl: 'x', yl: 'y', eq: 'y = A sin(kx − ωt)', draw(x0, y0, w, h, p, s) {
      const mid = y0 - h / 2, f1 = [], f2 = [], sum = [];
      for (let i = 0; i <= 120; i++) { const u = i / 120, X = x0 + u * w, a = Math.sin(u * 13 - s * 4), b = Math.sin(u * 9.2 - s * 2.6 + 1); f1.push([X, mid - a * h * 0.18]); f2.push([X, mid - b * h * 0.18]); sum.push([X, mid - (a + b) * h * 0.2]); }
      trace(f1, p, 'rgba(127,180,255,.6)', 1.2, [4, 3]); trace(f2, p, 'rgba(255,179,71,.6)', 1.2, [4, 3]); trace(sum, p, NAVY, 2);
      if (p > 0.9) { lab('sum', sum[118][0], sum[118][1] - 8, NAVY, 'right'); }
    } },
    // 2. the inverse-square law
    { title: 'Inverse-square law', xl: 'r', yl: 'F', eq: 'F = kq₁q₂ / r²', draw(x0, y0, w, h, p) {
      const pts = []; for (let i = 0; i <= 100; i++) { const r = 0.5 + (i / 100) * 4.5; pts.push([x0 + ((r - 0.3) / 4.8) * w, y0 - Math.min(1.2, 1 / (r * r) * 1.0) * h * 0.82]); }
      g.fillStyle = 'rgba(255,255,255,.08)'; if (p > 0) { g.beginPath(); g.moveTo(pts[0][0], y0); const n = Math.floor(pts.length * p); for (let i = 0; i < n; i++) g.lineTo(pts[i][0], pts[i][1]); g.lineTo(pts[Math.max(0, n - 1)][0], y0); g.fill(); }
      trace(pts, p, NAVY, 2);
      [1, 2, 3].forEach((r, i) => { if (p > 0.35 + i * 0.2) { const X = x0 + ((r - 0.3) / 4.8) * w, Y = y0 - (1 / (r * r)) * h * 0.82; g.strokeStyle = 'rgba(255,179,71,.7)'; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(X, y0); g.lineTo(X, Y); g.stroke(); g.setLineDash([]); dot(X, Y, 3, AMBER); lab(['F', 'F/4', 'F/9'][i], X + 6, Y - 4, NAVY); } });
    } },
    // 3. black-body spectra and Wien's law
    { title: 'Black-body radiation', xl: 'λ / μm', yl: 'I', eq: 'λmax T = 2.9 × 10⁻³ m K', draw(x0, y0, w, h, p) {
      const X = (l) => x0 + ((l - 0.1) / 2.5) * w, Y = (b) => y0 - b * h * 0.9, cols = [AMBER, '#c2683a', BLUE];
      // the visible band
      if (p > 0.05) { const gr = g.createLinearGradient(X(0.38), 0, X(0.75), 0); ['#7a4fd6', '#2f7fe0', '#36b37e', '#f2c94c', '#eb6b3d'].forEach((cc, i) => gr.addColorStop(i / 4, cc)); g.globalAlpha *= 0.16; g.fillStyle = gr; g.fillRect(X(0.38), y0 - h, X(0.75) - X(0.38), h); g.globalAlpha /= 0.16; }
      const peaks = [];
      TS.forEach((T, j) => { const pts = []; for (let i = 0; i <= 140; i++) { const l = 0.12 + (i / 140) * 2.45; pts.push([X(l), Y(planck(l, T) / BMAX)]); } trace(pts, Math.min(1, p * 1.25 - j * 0.12), cols[j], 1.9); const lp = 2898 / T; peaks.push([X(lp), Y(planck(lp, T) / BMAX), T]); });
      if (p > 0.7) { const q = ez((p - 0.7) / 0.3); g.strokeStyle = INK + '.5)'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(peaks[0][0], peaks[0][1]); g.lineTo(peaks[0][0] + (peaks[2][0] - peaks[0][0]) * q, peaks[0][1] + (peaks[2][1] - peaks[0][1]) * q); g.stroke(); g.setLineDash([]);
        peaks.forEach(([px, py, T], j) => { dot(px, py, 3, cols[j]); lab(T + ' K', px + 7, py - 3, NAVY); }); }
    } },
    // 4. energy levels and a photon
    { title: 'Energy levels', xl: '', yl: 'E', eq: 'ΔE = hf', draw(x0, y0, w, h, p) {
      // hydrogen's levels, spaced out so they can be read (−13.6, −3.4, −1.51, −0.85 eV)
      const lev = [0.06, 0.5, 0.7, 0.83], names = ['n = 1   −13.6 eV', 'n = 2   −3.4 eV', 'n = 3', 'n = 4'], Yl = (u) => y0 - u * h;
      lev.forEach((u, i) => { const q = ez(p * 1.6 - i * 0.12); if (q <= 0) return; g.strokeStyle = i ? INK + '.6)' : NAVY; g.lineWidth = i ? 1.2 : 2; g.beginPath(); g.moveTo(x0 + 10, Yl(u)); g.lineTo(x0 + 10 + (w - 20) * q, Yl(u)); g.stroke(); if (q > 0.9) lab(names[i], x0 + w - 8, Yl(u) - 4, NAVY, 'right'); });
      if (p > 0.5) { g.strokeStyle = 'rgba(255,255,255,.25)'; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(x0 + 10, Yl(0.97)); g.lineTo(x0 + w - 10, Yl(0.97)); g.stroke(); g.setLineDash([]); lab('n = ∞   0 eV', x0 + w - 8, Yl(0.97) - 4, INK + '.5)', 'right'); }
      // an electron falls from n = 3 to n = 1 and a photon leaves
      const fall = ez((p - 0.45) / 0.3), ex = x0 + w * 0.36, ey = Yl(lev[2]) + (Yl(lev[0]) - Yl(lev[2])) * fall;
      if (p > 0.4) { g.strokeStyle = AMBER; g.lineWidth = 1.6; g.beginPath(); g.moveTo(ex, Yl(lev[2])); g.lineTo(ex, ey); g.stroke(); dot(ex, ey, 4.5, AMBER); }
      if (p > 0.75) { const q = ez((p - 0.75) / 0.25), sx = ex + 8, sy = (Yl(lev[0]) + Yl(lev[2])) / 2, pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push([sx + u * w * 0.34, sy - Math.sin(u * 26) * 5]); } trace(pts, q, BLUE, 1.5); if (q > 0.9) lab('photon, hf', sx + w * 0.34, sy - 10, BLUE, 'right'); }
    } },
    // 5. Hubble's law
    { title: 'Expanding Universe', xl: 'distance', yl: 'v', eq: 'v = H₀d', draw(x0, y0, w, h, p) {
      const pts = [[0.08, 0.1], [0.14, 0.12], [0.2, 0.24], [0.27, 0.22], [0.33, 0.36], [0.4, 0.37], [0.46, 0.5], [0.52, 0.47], [0.6, 0.62], [0.66, 0.6], [0.73, 0.74], [0.8, 0.79], [0.87, 0.84], [0.93, 0.95]];
      pts.forEach(([u, v], i) => { if (p > i / pts.length * 0.7) dot(x0 + u * w, y0 - v * h * 0.9, 3, i % 3 ? BLUE : AMBER); });
      const q = ez((p - 0.55) / 0.45); if (q > 0) { g.strokeStyle = NAVY; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + w * q, y0 - w * q * (h * 0.9 / w)); g.stroke(); if (q > 0.9) lab('gradient = H₀', x0 + w * 0.62, y0 - h * 0.76, NAVY, 'right'); }
    } }
  ];
  // when each scene's graph shows: from its picture forming to just after the next change starts
  const SHOW = [[0.2, STARTS[0] + 0.45], [STARTS[0] + 0.55, STARTS[1] + 0.45], [STARTS[1] + 0.55, STARTS[2] + 0.45], [STARTS[2] + 0.55, STARTS[3] + 0.45], [STARTS[3] + 0.55, FALL + 0.2]];
  function graphs(s) {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    // a faint graph paper over the whole screen, with a slow scan line
    const paper = ez(s / 0.6) * (1 - ez((s - FALL + 0.2) / 0.6));
    if (paper > 0.01) {
      g.strokeStyle = `rgba(255,255,255,${0.04 * paper})`; g.lineWidth = 1; g.beginPath();
      const step = small ? 36 : 48; for (let x = (W / 2) % step; x < W; x += step) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = (H / 2) % step; y < H; y += step) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
      g.strokeStyle = `rgba(255,255,255,${0.08 * paper})`; g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
      const sy = ((s * 0.22) % 1) * H; g.fillStyle = `rgba(255,255,255,${0.04 * paper})`; g.fillRect(0, sy, W, 2);
    }
    // the graph cards: left and right in turn (on phones, at the top)
    const cw = small ? Math.min(W - 32, 300) : Math.min(340, W * 0.27), ch = small ? 170 : 210;
    SCENES.forEach((sc, i) => {
      const [a0, a1] = SHOW[i]; if (s < a0 - 0.05 || s > a1 + 0.4) return;
      const a = ez((s - a0) / 0.35) * (1 - ez((s - a1) / 0.35)), p = ez((s - a0 - 0.1) / 1.05);
      const x = small ? (W - cw) / 2 : i % 2 ? W - cw - 40 : 40, y = small ? 70 : Math.max(40, H * 0.12);
      card(x, y, cw, ch, a, p, sc.title, sc.xl, sc.yl, (x0, y0, w, h, q) => sc.draw(x0, y0, w, h, q, s));
      // the equation, in a pill under the card
      if (a > 0.05) { g.save(); g.globalAlpha = a * ez((p - 0.5) / 0.4); g.font = font(14, 500); const tw = g.measureText(sc.eq).width + 26, px = x + 14, py = y + ch + 12; g.fillStyle = 'rgba(245,245,247,.95)'; g.beginPath(); g.roundRect ? g.roundRect(px, py, tw, 30, 15) : g.rect(px, py, tw, 30); g.fill(); g.fillStyle = '#000'; g.textAlign = 'left'; g.fillText(sc.eq, px + 13, py + 20); g.restore(); }
    });
  }

  const T0 = performance.now();
  function frame(now) {
    if (ended) return;
    const s = window.__pbIntroT != null ? window.__pbIntroT : (now - T0) / 1000;   // __pbIntroT: a fixed moment, for testing
    // which change is under way: the dots move from SH[seg] to SH[seg + 1]
    let j = 0; while (j < STARTS.length - 1 && s >= STARTS[j + 1] - 0.05) j++;
    if (j !== seg) { seg = j; set(BF, SH[j]); set(BT, SH[j + 1]); }
    const mix = ez((s - STARTS[seg]) / MORPH);
    const fall = ez((s - FALL) / 0.95);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.uMix, mix); gl.uniform1f(U.uYaw, 0.4 + s * 0.42); gl.uniform1f(U.uPitch, 0.25 + 0.18 * Math.sin(s * 0.8));
    gl.uniform1f(U.uAspect, W / H); gl.uniform1f(U.uFit, Math.min(1, (W / H) / 0.85)); gl.uniform1f(U.uOffY, W / H < 0.85 ? -0.22 : 0); gl.uniform1f(U.uZoom, fall * 2.85); gl.uniform1f(U.uSize, (small ? 3.2 : 4.2) * dpr);
    gl.uniform1f(U.uAlpha, 0.9 * (1 - ez((s - FALL - 0.55) / 0.4)));
    gl.drawArrays(gl.POINTS, 0, N);
    graphs(s);
    sky.style.opacity = String(ez((s - FALL + 0.05) / 0.9));
    if (s > STARTS[3] + 0.4 && s < FALL + 0.2) { if (!cap.classList.contains('on')) { cap.querySelector('b').textContent = 'Physics Bites'; cap.querySelector('span').textContent = 'IGCSE · A Level'; cap.classList.add('on'); } }
    else cap.classList.remove('on');
    if (s >= END) return finish(false);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
