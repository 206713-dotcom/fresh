/* Vertex Maths: the entrance film, about five and a half seconds (Quilio's format).
   Graph paper made of dots lets go and becomes, in turn, the Lorenz attractor, the Mandelbrot set as a relief,
   the (3, 7) torus knot and a Sierpiński tetrahedron. The camera falls into the tetrahedron and the dots land,
   one each, on the pattern the home page shows (golden angle, Ulam spiral, Pascal mod 2 or cardioid).
   The equations of each object are written beside it. Click, tap or press a key to skip.
   It does not play for people who ask for reduced motion. */
(function () {
  'use strict';
  const root = document.documentElement, el = document.getElementById('intro');
  const I = (window.VXIntro = { playing: root.classList.contains('intro'), done: false });
  let ended = false;
  function finish(fast) {
    if (ended) return; ended = true;
    el.style.transition = `opacity ${fast ? 0.18 : 0.45}s ease`; el.style.opacity = '0'; el.style.pointerEvents = 'none';
    setTimeout(() => { root.classList.remove('intro'); el.remove(); I.playing = false; I.done = true; window.dispatchEvent(new Event('vx-intro-done')); }, fast ? 200 : 470);
  }
  if (!I.playing || !el) { if (el) el.remove(); root.classList.remove('intro'); I.playing = false; I.done = true; return; }
  try { sessionStorage.setItem('vx.intro', '1'); } catch (e) { }
  const $ = id => document.getElementById(id);
  const c = $('introGL'), sky = $('introSky'), flash = $('introFlash'), cap = $('introCap'), eqs = $('introEq'), hud = $('introHud');
  let gl = null; try { gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
  if (!gl) { setTimeout(() => finish(true), 250); return; }

  const wide = window.innerWidth >= 980, N = window.innerWidth < 700 ? 9000 : 16000;
  // aTo is a point in space, or (on the last leg) a place on the screen: x, y in clip space and the dot's radius in pixels.
  const VS = `attribute vec3 aFrom; attribute vec3 aTo; attribute float aSF; attribute float aST; attribute float aSeed;
uniform float uMix, uYaw, uPitch, uAspect, uSize, uZoom, uGrow, uBurst, uLand; uniform vec2 uCentre;
varying float vSign; varying float vDepth; varying float vHot; varying float vAmp; varying float vLand;
vec3 cam(vec3 p){
  float cy = cos(uYaw), sy = sin(uYaw), cp = cos(uPitch), sp = sin(uPitch);
  vec3 q = vec3(cy*p.x + sy*p.z, p.y, -sy*p.x + cy*p.z);
  return vec3(q.x, cp*q.y - sp*q.z, sp*q.y + cp*q.z);
}
void main(){
  float t = clamp(uMix*1.5 - aSeed*0.5, 0.0, 1.0); t = t*t*(3.0-2.0*t);
  float arc = sin(t*3.14159);
  vAmp = mix(abs(aSF), abs(aST), t); vSign = mix(aSF, aST, t); vHot = arc;
  if (uLand > 0.5) {
    vec3 q = cam(aFrom*(1.0 + arc*uBurst*(0.2 + aSeed)));
    float k = 1.0/max(0.4, 3.1 - q.z);
    vec2 a = uCentre + q.xy*k*uZoom*vec2(1.0/uAspect, 1.0);
    vec2 sw = arc*0.35*vec2(-(aTo.y - a.y), aTo.x - a.x)*(aSeed - 0.5);
    gl_Position = vec4(mix(a, aTo.xy, t) + sw, 0.0, 1.0);
    gl_PointSize = mix(uSize*k*uGrow, aTo.z*2.0*uGrow, t);
    vDepth = mix(q.z, 1.2, t); vLand = t;
    return;
  }
  vec3 p = mix(aFrom, aTo, t);
  p += arc*0.55*vec3(-p.z - p.y*0.4, sin(aSeed*40.0)*0.7 + p.x*0.4, p.x);
  p *= 1.0 + arc*uBurst*(0.35 + aSeed);
  vec3 q = cam(p);
  float k = 1.0/max(0.4, 3.1 - q.z);
  gl_Position = vec4(uCentre.x + q.x*k*uZoom/uAspect, uCentre.y + q.y*k*uZoom, 0.0, 1.0);
  gl_PointSize = uSize*k*uGrow*(1.0 + arc*0.9);
  vDepth = q.z; vLand = 0.0;
}`;
  const FS = `precision mediump float;
varying float vSign; varying float vDepth; varying float vHot; varying float vAmp; varying float vLand;
uniform vec3 uPos; uniform vec3 uNeg; uniform vec3 uTintCol; uniform float uAlpha, uHalo, uTint;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = dot(c,c); if (d > 0.25) discard;
  float soft = smoothstep(0.25, 0.01, d), hard = 1.0 - smoothstep(0.19, 0.25, d);
  float a = mix(soft, hard, vLand) * uAlpha * vAmp * (0.5 + 0.5*smoothstep(-1.1, 1.1, vDepth));
  vec3 col = mix(uNeg, uPos, smoothstep(-0.05, 0.05, vSign));
  col = mix(col, uTintCol, uTint); col = mix(col, vec3(1.0, 0.97, 0.9), vHot*0.3*(1.0-uTint)*(1.0-vLand));
  col = mix(col, vec3(1.0), uHalo);
  gl_FragColor = vec4(col*a, a);
}`;
  const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = mk(gl.VERTEX_SHADER, VS), fs = mk(gl.FRAGMENT_SHADER, FS), prog = gl.createProgram();
  if (!vs || !fs) { finish(true); return; }
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { finish(true); return; }
  gl.useProgram(prog); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
  const U = {}, A = {}, B = {};
  ['uMix', 'uYaw', 'uPitch', 'uAspect', 'uSize', 'uZoom', 'uGrow', 'uBurst', 'uLand', 'uCentre', 'uPos', 'uNeg', 'uTintCol', 'uAlpha', 'uHalo', 'uTint'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
  ['aFrom', 'aTo', 'aSF', 'aST', 'aSeed'].forEach(n => { A[n] = gl.getAttribLocation(prog, n); B[n] = gl.createBuffer(); });
  const up = (name, arr, size) => { gl.bindBuffer(gl.ARRAY_BUFFER, B[name]); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(A[name]); gl.vertexAttribPointer(A[name], size, gl.FLOAT, false, 0, 0); };
  const seed = new Float32Array(N); for (let i = 0; i < N; i++) seed[i] = Math.random(); up('aSeed', seed, 1);
  const R = Math.random, cloud = () => ({ pos: new Float32Array(N * 3), sg: new Float32Array(N) });

  /* graph paper: dots along the lines of a grid, the axes heavier */
  function grid() {
    const o = cloud(), X = wide ? 1.75 : 1.2, Y = 1.05, s = 0.175;
    for (let i = 0; i < N; i++) {
      const axis = R() < 0.18, vert = R() < X / (X + Y);
      let a, b;
      if (axis) { a = 0; b = (R() * 2 - 1) * (vert ? Y : X); }
      else { const m = Math.round((vert ? X : Y) / s); a = (Math.floor(R() * (2 * m + 1)) - m) * s; b = (R() * 2 - 1) * (vert ? Y : X); }
      const x = vert ? a : b, y = vert ? b : a;
      o.pos.set([x, y, (R() - 0.5) * 0.02], i * 3); o.sg[i] = axis ? -1 : 1;
    }
    return o;
  }
  /* the Lorenz attractor, sigma 10, rho 28, beta 8/3 */
  function lorenz() {
    const o = cloud(); let x = 0.1, y = 0, z = 0; const dt = 0.005;
    const step = () => { const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - 8 / 3 * z; x += dx * dt; y += dy * dt; z += dz * dt; };
    for (let i = 0; i < 1500; i++) step();
    for (let i = 0; i < N; i++) { step(); step(); o.pos.set([x / 19 + (R() - 0.5) * 0.012, (z - 25) / 19, y / 19 + (R() - 0.5) * 0.012], i * 3); o.sg[i] = x > 0 ? 1 : -1; }
    return o;
  }
  /* the Mandelbrot set: its edge, raised by how long each point takes to escape */
  function mandel() {
    const o = cloud(); let n = 0, tries = 0; const MAX = 120;
    while (n < N && tries < 600000) {
      tries++;
      const cr = -2.1 + R() * 2.7, ci = (R() * 2 - 1) * 1.2;
      const q = (cr - 0.25) ** 2 + ci * ci, inside = q * (q + cr - 0.25) <= 0.25 * ci * ci || (cr + 1) ** 2 + ci * ci <= 1 / 16;
      let k = MAX;
      if (!inside) { let zr = 0, zi = 0; for (k = 0; k < MAX && zr * zr + zi * zi <= 4; k++) { const t = zr * zr - zi * zi + cr; zi = 2 * zr * zi + ci; zr = t; } }
      const keep = k >= MAX ? R() < 0.05 : k >= 9 && R() < Math.min(1, (k - 7) / 10);
      if (!keep) continue;
      const h = k >= MAX ? 0 : 0.42 * (1 - Math.min(1, Math.log(k) / Math.log(MAX)));
      o.pos.set([(cr + 0.7) / 1.3, ci / 1.3, h + (R() - 0.5) * 0.01], n * 3);
      o.sg[n] = k >= MAX ? 1 : (Math.floor(Math.log2(k)) % 2 ? -1 : 1); n++;
    }
    for (; n < N; n++) { const j = Math.floor(R() * Math.max(1, n)); o.pos.set(o.pos.subarray(j * 3, j * 3 + 3), n * 3); o.sg[n] = o.sg[j]; }
    return o;
  }
  /* the (3, 7) torus knot as a thin tube, striped along its length */
  function knot() {
    const o = cloud(), p = 3, q = 7, Rr = 0.72, r = 0.3;
    for (let i = 0; i < N; i++) {
      const th = R() * Math.PI * 2, rr = Rr + r * Math.cos(q * th);
      const u = R() * 2 - 1, v = R() * Math.PI * 2, w = Math.sqrt(1 - u * u) * 0.045;
      o.pos.set([rr * Math.cos(p * th) + w * Math.cos(v), r * Math.sin(q * th) + u * 0.045, rr * Math.sin(p * th) + w * Math.sin(v)], i * 3);
      o.sg[i] = Math.sin(th * 42) > 0 ? 1 : -1;
    }
    return o;
  }
  /* the Sierpiński tetrahedron by the chaos game */
  function sierp() {
    const o = cloud(), s = 1.05, V = [[s, s, s], [s, -s, -s], [-s, s, -s], [-s, -s, s]].map(v => v.map(x => x / Math.sqrt(3) * 1.15));
    let P = [0, 0, 0], last = 0;
    for (let i = -20; i < N; i++) {
      last = Math.floor(R() * 4); const v = V[last]; P = [(P[0] + v[0]) / 2, (P[1] + v[1]) / 2, (P[2] + v[2]) / 2];
      if (i >= 0) { o.pos.set([P[0], P[1] - 0.05, P[2]], i * 3); o.sg[i] = last < 2 ? 1 : -1; }
    }
    return o;
  }
  /* the home page's pattern, one dot per particle, measured on the screen; particles left over fly off and fade */
  function landing() {
    const W = window.innerWidth, H = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    let dots = null;
    try { const hero = window.VXHero && window.VXHero(); if (hero && hero.dots.length && hero.rect.width > 40 && hero.rect.bottom > 0 && hero.rect.top < H) dots = hero.dots.map(d => [d[0] + hero.rect.left, d[1] + hero.rect.top, d[2], d[3], d[4]]); } catch (e) { dots = null; }
    if (!dots) {   // not on the home page: a golden-angle sunflower in the middle of the screen
      dots = []; const Rm = Math.min(W, H) * 0.3, M = Math.min(1500, N), st = Rm / Math.sqrt(M);
      for (let n = 1; n <= M; n++) { const rr = st * Math.sqrt(n), th = n * 2.39996323; dots.push([W / 2 + rr * Math.cos(th), H / 2 + rr * Math.sin(th), 1.1 + 2.1 * rr / Rm, n % 13 < 5 ? 0 : 1, 0.5 + 0.4 * rr / Rm]); }
    }
    const o = cloud(), D = Math.min(dots.length, N);
    for (let i = 0; i < N; i++) {
      if (i < D) { const d = dots[i]; o.pos.set([d[0] / W * 2 - 1, 1 - d[1] / H * 2, d[2] * dpr], i * 3); o.sg[i] = (d[3] ? 1 : -1) * d[4]; }
      else { const a = R() * Math.PI * 2, m = 1.3 + R(); o.pos.set([Math.cos(a) * m, Math.sin(a) * m, 1], i * 3); o.sg[i] = 0; }
    }
    return o;
  }

  const LABEL = {
    lorenz: ['Lorenz', 'three equations that never repeat', ['ẋ = σ(y − x)', 'ẏ = x(ρ − z) − y', 'ż = xy − βz', 'σ = 10,  ρ = 28,  β = 8⁄3'], 'λ₁ ≈ 0.9056'],
    mandel: ['z² + c', 'one rule, iterated in the complex plane', ['z₀ = 0', 'zₙ₊₁ = zₙ² + c', 'c ∈ M  ⇔  |zₙ| ≤ 2 for every n', 'height = escape time'], 'area(M) ≈ 1.5065'],
    knot: ['T(3, 7)', 'a knot drawn on a doughnut', ['x = (R + r cos 7θ) cos 3θ', 'y = r sin 7θ', 'z = (R + r cos 7θ) sin 3θ', '0 ≤ θ < 2π'], 'crossings = 14'],
    sierp: ['Sierpiński', 'Pascal’s triangle mod 2, in three dimensions', ['Pₙ₊₁ = ½ (Pₙ + Vₖ)', 'k ∈ {1, 2, 3, 4} at random', 'dim = log 4 ⁄ log 2 = 2'], 'dim_H = 2'],
  };
  const SEQ = [{ to: 'lorenz', d: 0.95, burst: 1.4 }, { to: 'mandel', d: 0.8, burst: 0.35 }, { to: 'knot', d: 0.75, burst: 0.3 }, { to: 'sierp', d: 1.05, burst: 0.3 }, { to: 'land', d: 1.0, burst: 0.7, last: true }];
  const HOLD = 0.4, MAKE = { lorenz, mandel, knot, sierp }, clouds = { grid: grid() };
  SEQ.forEach(s => { if (MAKE[s.to] && !clouds[s.to]) clouds[s.to] = MAKE[s.to](); });
  let acc = HOLD; SEQ.forEach(s => { s.t0 = acc; acc += s.d; }); const END = acc;

  const eqLine = txt => { const s = document.createElement('span'); s.textContent = txt; return s; };
  let seg = -1, t0 = 0, hudExtra = '';
  function setSeg(i) {
    seg = i; const S = SEQ[i];
    if (S.last) clouds.land = landing();
    const from = i === 0 ? clouds.grid : clouds[SEQ[i - 1].to], to = clouds[S.to];
    up('aFrom', from.pos, 3); up('aTo', to.pos, 3); up('aSF', from.sg, 1); up('aST', to.sg, 1);
    const L = LABEL[S.to] || ['', '', [], ''];
    cap.classList.remove('on'); eqs.classList.remove('on');
    setTimeout(() => {
      cap.firstChild.textContent = L[0]; cap.lastChild.textContent = L[1]; if (L[0]) cap.classList.add('on');
      eqs.replaceChildren(...L[2].map(eqLine)); if (L[2].length) eqs.classList.add('on');
      hudExtra = L[3];
    }, 80);
  }
  function size() { const dpr = Math.min(window.devicePixelRatio || 1, 1.25), w = Math.max(1, Math.round(c.clientWidth * dpr)), h = Math.max(1, Math.round(c.clientHeight * dpr)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } gl.viewport(0, 0, w, h); }
  const ease = x => x * x * (3 - 2 * x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  up('aFrom', clouds.grid.pos, 3); up('aTo', clouds.grid.pos, 3); up('aSF', clouds.grid.sg, 1); up('aST', clouds.grid.sg, 1);
  const FREEZE = /[?&]introT=([\d.]+)/.exec(location.search);   // for checking a single frame: ?introT=1.4
  const nfmt = N.toLocaleString('en-GB').replace(/,/g, ' ');
  function frame(now) {
    if (ended) return; if (!t0) t0 = now; const t = FREEZE ? +FREEZE[1] : (now - t0) / 1000;
    if (t >= END + 0.12) { finish(false); draw(END, 1); return; }
    let i = -1; for (let k = 0; k < SEQ.length; k++) if (t >= SEQ[k].t0) i = k;
    if (i !== seg && i >= 0) setSeg(i);
    draw(t, i < 0 ? 0 : clamp((t - SEQ[i].t0) / (SEQ[i].d * 0.72), 0, 1));   // each shape is whole for the last part of its turn
    hud.textContent = `n = ${nfmt}   t = ${t.toFixed(3)} s${hudExtra ? '   ' + hudExtra : ''}`;
    requestAnimationFrame(frame);
  }
  function draw(t, mix) {
    size(); const w = c.width, h = c.height, asp = w / h, S = seg < 0 ? null : SEQ[seg], fit = Math.min(1, asp * 1.15);
    const tA = SEQ[0].t0, tS = SEQ[3].t0, tL = SEQ[4].t0, land = !!(S && S.last);
    // the camera: swaying round each object, then falling into the tetrahedron just before the dots land
    let zoom = 2.25 * fit * (1 + 0.08 * clamp((t - HOLD) / 3, 0, 1)), tint = 1, burst = S ? S.burst : 0;
    let yaw = 0, pitch = 0;
    if (t > tA) { const u = clamp((t - tA) / 0.55, 0, 1); tint = 1 - ease(u); yaw = 0.6 * Math.sin((t - tA) * 1.7); pitch = (0.22 + 0.12 * Math.sin((t - tA) * 1.1)) * ease(clamp((t - tA) / 0.6, 0, 1)); }
    if (t > tS + 0.8 && t < tL) { const u = (t - tS - 0.8) / (tL - tS - 0.8); zoom *= 1 + 4 * u * u * u; }
    if (land) { const u = clamp((t - tL) / 0.35, 0, 1); zoom *= 5 - 4 * ease(u); }
    const lp = land ? ease(clamp((t - tL) / SEQ[4].d * 1.5 - 0.2, 0, 1)) : 0;
    sky.style.opacity = String(ease(clamp((t - tA) / 0.7, 0, 1)));
    flash.style.opacity = String(Math.exp(-Math.pow((t - tL) / 0.12, 2)) * 0.85);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.uMix, mix); gl.uniform1f(U.uYaw, yaw); gl.uniform1f(U.uPitch, pitch); gl.uniform1f(U.uAspect, asp); gl.uniform1f(U.uZoom, zoom); gl.uniform1f(U.uBurst, burst);
    gl.uniform1f(U.uLand, land ? 1 : 0); gl.uniform2f(U.uCentre, 0, 0); gl.uniform1f(U.uSize, h * 0.0125 * Math.sqrt(24000 / N)); gl.uniform1f(U.uTint, tint);
    gl.uniform3f(U.uPos, 11 / 255, 74 / 255, 170 / 255); gl.uniform3f(U.uNeg, 240 / 255, 140 / 255, 40 / 255); gl.uniform3f(U.uTintCol, 0.04, 0.14, 0.25);
    gl.uniform1f(U.uHalo, 1); gl.uniform1f(U.uGrow, 3.0); gl.uniform1f(U.uAlpha, 0.12 * (1 - tint) * (1 - lp)); gl.drawArrays(gl.POINTS, 0, Math.floor(N * 0.3));
    gl.uniform1f(U.uHalo, 0); gl.uniform1f(U.uGrow, 1 + 0.25 * tint); gl.uniform1f(U.uAlpha, (0.5 + 0.35 * tint) * (1 - lp) + lp); gl.drawArrays(gl.POINTS, 0, N);
  }
  const skip = () => finish(true);
  el.addEventListener('pointerdown', skip); window.addEventListener('keydown', skip, { once: true });
  if (!FREEZE) setTimeout(() => finish(true), 10000);   // a hidden tab or a very slow machine: never leave the film in the way
  draw(0, 0); if (FREEZE) setTimeout(() => requestAnimationFrame(frame), 1200); else requestAnimationFrame(frame);
})();
