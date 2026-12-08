/* Physics Bites: the entrance film, about three and a half seconds, in the manner of Quilio's.
   Dots ride a wave; the wave curls into the field lines of a magnet; the field closes into an atom (a nucleus and its
   electron shells), and the camera falls through the nucleus onto the sky of the home page. It plays once per visit
   (sessionStorage pb.intro), or when Physics Bites is opened with #enter. Click, tap or press a key to skip. It does not
   play for people who ask for reduced motion (the page head decides). */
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

  const N = innerWidth < 700 ? 7000 : 13000, TAU = Math.PI * 2, R = Math.random;
  // three shapes: wave, magnetic field, atom. Each point: x, y, z, sign (colour)
  function wave() { const a = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const x = (i / N - 0.5) * 3.2, row = i % 7, y = 0.32 * Math.sin(x * 3.4) + (row - 3) * 0.035 * Math.cos(x * 2), z = (R() - 0.5) * 0.25; a.set([x, y, z, Math.sin(x * 3.4) >= 0 ? 1 : -1], i * 4); } return a; }
  function field() { const a = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const k = 1 + (i % 9), phi = R() * TAU, th = 0.1 + R() * (Math.PI - 0.2), r = (0.12 + k * 0.1) * 3 * Math.pow(Math.sin(th), 2), x = r * Math.cos(th) * 1.1, y = r * Math.sin(th); a.set([x, y * Math.cos(phi), y * Math.sin(phi), th < Math.PI / 2 ? 1 : -1], i * 4); } return a; }
  function atom() { const a = new Float32Array(N * 4); for (let i = 0; i < N; i++) { if (i % 6 === 0) { const u = R() * TAU, v = Math.acos(2 * R() - 1), r = 0.12 * Math.cbrt(R()); a.set([r * Math.sin(v) * Math.cos(u), r * Math.sin(v) * Math.sin(u), r * Math.cos(v), R() < 0.5 ? 1 : -1], i * 4); continue; }
    const shell = i % 3, R0 = 0.5 + shell * 0.28, tilt = shell * 1.05, s = R() * TAU, w = (R() - 0.5) * 0.06, x = (R0 + w) * Math.cos(s), y0 = (R0 + w) * Math.sin(s); a.set([x, y0 * Math.cos(tilt), y0 * Math.sin(tilt), 1], i * 4); } return a; }
  const SH = [wave(), field(), atom()];

  const VS = `attribute vec4 aFrom; attribute vec4 aTo; attribute float aSeed;
uniform float uMix, uYaw, uPitch, uAspect, uZoom, uSize;
varying float vSign; varying float vDepth;
void main(){
  float t = clamp(uMix*1.5 - aSeed*0.5, 0.0, 1.0); t = t*t*(3.0-2.0*t);
  vec3 p = mix(aFrom.xyz, aTo.xyz, t);
  float arc = sin(t*3.14159); p += arc*0.35*vec3(-p.z, sin(aSeed*40.0)*0.5, p.x);
  float cy = cos(uYaw), sy = sin(uYaw), cp = cos(uPitch), sp = sin(uPitch);
  vec3 q = vec3(cy*p.x + sy*p.z, p.y, -sy*p.x + cy*p.z); q = vec3(q.x, cp*q.y - sp*q.z, sp*q.y + cp*q.z);
  float k = 1.0/max(0.25, 3.0 - q.z - uZoom);
  gl_Position = vec4(q.x*k*1.9/uAspect, q.y*k*1.9, 0.0, 1.0);
  gl_PointSize = uSize*k; vSign = mix(aFrom.w, aTo.w, t); vDepth = q.z;
}`;
  const FS = `precision mediump float; varying float vSign; varying float vDepth; uniform float uAlpha;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c,c); if (d > 0.25) discard;
  float a = smoothstep(0.25, 0.02, d) * uAlpha * (0.55 + 0.45*smoothstep(-1.0, 1.0, vDepth));
  vec3 col = mix(vec3(0.94, 0.6, 0.18), vec3(0.05, 0.25, 0.55), smoothstep(-0.3, 0.3, vSign)); gl_FragColor = vec4(col*a, a); }`;
  const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = mk(gl.VERTEX_SHADER, VS), fs = mk(gl.FRAGMENT_SHADER, FS), prog = gl.createProgram();
  if (!vs || !fs) return finish(true);
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return finish(true);
  gl.useProgram(prog); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const U = {}; ['uMix', 'uYaw', 'uPitch', 'uAspect', 'uZoom', 'uSize', 'uAlpha'].forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });
  const buf = (name, arr, size) => { const loc = gl.getAttribLocation(prog, name), b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); return { b, loc, size }; };
  const seed = new Float32Array(N); for (let i = 0; i < N; i++) seed[i] = R(); buf('aSeed', seed, 1);
  const BF = buf('aFrom', SH[0], 4), BT = buf('aTo', SH[1], 4);
  const set = (B, arr) => { gl.bindBuffer(gl.ARRAY_BUFFER, B.b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); gl.vertexAttribPointer(B.loc, B.size, gl.FLOAT, false, 0, 0); };
  let seg = 0;
  function size() { const d = Math.min(2, devicePixelRatio || 1); c.width = innerWidth * d; c.height = innerHeight * d; gl.viewport(0, 0, c.width, c.height); }
  size(); addEventListener('resize', size);
  const T0 = performance.now(), ez = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  function frame(now) {
    if (ended) return;
    const s = (now - T0) / 1000;
    // 0–1.1 s wave → field, 1.25–2.35 s field → atom, 2.5–3.4 s fall through the nucleus
    let mix;
    if (s < 1.15) mix = ez((s - 0.15) / 0.95);
    else { if (seg === 0) { seg = 1; set(BF, SH[1]); set(BT, SH[2]); } mix = ez((s - 1.3) / 1.0); }
    const fall = ez((s - 2.45) / 0.95);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.uMix, mix); gl.uniform1f(U.uYaw, 0.4 + s * 0.55); gl.uniform1f(U.uPitch, 0.25 + 0.15 * Math.sin(s));
    gl.uniform1f(U.uAspect, innerWidth / innerHeight); gl.uniform1f(U.uZoom, fall * 2.85); gl.uniform1f(U.uSize, (innerWidth < 700 ? 3.2 : 4.2) * Math.min(2, devicePixelRatio || 1));
    gl.uniform1f(U.uAlpha, 0.9 * (1 - ez((s - 3.0) / 0.4)));
    gl.drawArrays(gl.POINTS, 0, N);
    sky.style.opacity = String(ez((s - 2.4) / 0.9));
    if (s > 0.5 && s < 2.6) { if (!cap.classList.contains('on')) { cap.querySelector('b').textContent = 'Physics Bites'; cap.querySelector('span').textContent = 'IGCSE · A Level'; cap.classList.add('on'); } }
    else cap.classList.remove('on');
    if (s >= 3.45) return finish(false);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
