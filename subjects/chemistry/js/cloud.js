/* Quilio: the picture that fills the first screen (look: wow.css beside this folder, shared part: ../../wow.css, ../../wow.js).
   One electron cloud, as big as the screen, in deep space: every dot is a sample of |psi|^2 of hydrogen (orbital.js). It turns
   slowly and every few seconds rearranges itself into the next orbital. Drag turns it, a tap makes it jump to the next one, and
   the dots part round the pointer. The entrance film (intro.js) ends on exactly this picture, so it asks place() where it is. */
(function () {
  'use strict';
  const TAU = 6.2831853, ORDER = ['2p', '3dxy', '4f', '3dz2', '3p', '2s'], SHOW = 11000, MORPH = 3000;
  const phone = () => innerWidth < 700, COUNT = innerWidth < 700 ? 13000 : matchMedia('(pointer: coarse)').matches ? 24000 : 32000;
  /* where the cloud sits in a frame of this size: the middle of it (-1 to 1, up is positive) and how big it is */
  function place(w, h) {
    const a = w / h, tall = a < .95;
    if (tall) return { x: .12, y: -.56, zoom: Math.min(2.5, 2.95 * a + .6) };
    return { x: a < 1.35 ? .44 : .4, y: -.02, zoom: Math.min(3.35, 2.05 * a) };
  }
  const VS = `attribute vec3 aFrom; attribute vec3 aTo; attribute float aSF; attribute float aST; attribute float aSeed;
uniform float uMix, uYaw, uPitch, uRoll, uAspect, uSize, uZoom, uTime, uBurst, uPush; uniform vec2 uCentre, uPtr;
varying float vSign; varying float vA; varying float vHeart; varying float vSeed;
void main(){
  float t = clamp(uMix*1.6 - aSeed*0.6, 0.0, 1.0); t = t*t*(3.0-2.0*t);
  vec3 p = mix(aFrom, aTo, t); float arc = sin(t*3.14159);
  p += arc*0.34*vec3(-p.z, sin(aSeed*40.0)*0.7, p.x); p *= 1.0 + arc*uBurst*(0.2 + aSeed*0.8);
  p += 0.012*vec3(sin(uTime*0.7 + aSeed*61.0), sin(uTime*0.6 + aSeed*97.0), sin(uTime*0.5 + aSeed*31.0));
  vHeart = exp(-dot(p,p)*5.0);
  float cy = cos(uYaw), sy = sin(uYaw), cp = cos(uPitch), sp = sin(uPitch), cr = cos(uRoll), sr = sin(uRoll);
  vec3 q = vec3(cy*p.x + sy*p.z, p.y, -sy*p.x + cy*p.z);
  q = vec3(q.x, cp*q.y - sp*q.z, sp*q.y + cp*q.z); q = vec3(cr*q.x - sr*q.y, sr*q.x + cr*q.y, q.z);
  float k = 1.0/max(0.5, 3.1 - q.z); vec2 s = q.xy*k*uZoom;
  vec2 away = s + uCentre*vec2(uAspect, 1.0) - uPtr*vec2(uAspect, 1.0); float d2 = dot(away, away);
  s += away/sqrt(d2 + 0.002)*uPush*0.17*exp(-d2*16.0);
  gl_Position = vec4(uCentre.x + s.x/uAspect, uCentre.y + s.y, 0.0, 1.0);
  float blur = abs(q.z - 0.1), grow = 1.0 + blur*blur*1.1 + pow(aSeed, 24.0)*1.1;
  gl_PointSize = max(1.6, uSize*k*grow);
  float edge = smoothstep(-1.02, -0.16 , gl_Position.x + (uAspect < 0.95 ? 2.0 : 0.0));
  float blink = 0.66 + 0.34*sin(uTime*(0.5 + aSeed*1.6) + aSeed*400.0);
  vA = blink*(0.35 + 0.65*smoothstep(-1.2, 0.9, q.z))/(0.55 + 0.45*grow*grow)*mix(0.12, 1.0, edge)*(1.0 + arc*0.5);
  vSign = mix(aSF, aST, t); vSeed = fract(aSeed*17.0);
}`;
  const FS = `precision mediump float; varying float vSign; varying float vA; varying float vHeart; varying float vSeed; uniform float uAlpha, uSoft;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = dot(c,c)*4.0; if (d > 1.0) discard;
  float a = mix(smoothstep(1.0, 0.1, d), (1.0-d)*(1.0-d), uSoft)*uAlpha*vA;
  vec3 pos = mix(vec3(0.1,0.42,1.0), vec3(0.36,0.86,1.0), vSeed), neg = mix(vec3(1.0,0.4,0.03), vec3(1.0,0.72,0.12), vSeed);
  vec3 col = mix(neg, pos, smoothstep(-0.35, 0.35, vSign)); col = mix(col, vec3(1.0,0.97,0.92), vHeart*0.35);
  gl_FragColor = vec4(col*a, 0.0);
}`;

  /* deep space: folds of blue and violet dust behind the cloud, and still stars. Drawn once for each size */
  function noise() {
    const N = 64, g = new Float32Array(N * N); let s = 7; for (let i = 0; i < g.length; i++) { s = (s * 16807) % 2147483647; g[i] = s / 2147483647; }
    const at = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, U = u * u * (3 - 2 * u), V = v * v * (3 - 2 * v), q = (a, b) => g[((b % N + N) % N) * N + (a % N + N) % N];
      return (q(X, Y) * (1 - U) + q(X + 1, Y) * U) * (1 - V) + (q(X, Y + 1) * (1 - U) + q(X + 1, Y + 1) * U) * V; };
    return (x, y, o) => { let v = 0, a = .5; for (let i = 0; i < o; i++) { v += a * at(x, y); x = x * 2.03 + 11.7; y = y * 2.03 + 5.3; a *= .5; } return v; };
  }
  function sky(c, box, P) {
    const dpr = Math.min(devicePixelRatio || 1, 1.5), W = Math.max(2, Math.round(c.clientWidth * dpr)), H = Math.max(2, Math.round(c.clientHeight * dpr)); if (c.width === W && c.height === H) return; c.width = W; c.height = H;
    const g = c.getContext('2d'), w = 300, h = Math.max(2, Math.round(w * H / W)), t = document.createElement('canvas'); t.width = w; t.height = h;
    const f = noise(), im = new ImageData(w, h), d = im.data, cx = (P.x + 1) / 2, cy = (1 - P.y) / 2, asp = W / H, tall = asp < .95, sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w * asp, v = y / h, dx = u - cx * asp, dy = v - cy, r = Math.sqrt(dx * dx + dy * dy);
      const wx = f(u * 2.1 + 3, v * 2.1, 3), wy = f(u * 2.1, v * 2.1 + 9, 3), n = f(u * 2.6 + wx * 2.4, v * 2.6 + wy * 2.4, 5), m = f(u * 1.7 + 20 + wy * 1.6, v * 1.7 + wx * 1.6, 4);
      const dust = sm(.42, .82, n) * (.3 + .9 * Math.exp(-r * r * 2.1)), violet = sm(.44, .8, m) * Math.exp(-r * r * 1.5), heart = Math.exp(-r * r * 3.6), quiet = tall ? sm(.3, .6, v) * .8 + .2 : sm(.2, .62, x / w) * .74 + .26, lane = sm(.5, .7, f(u * 3.2 + wx * 3, v * 3.2 - wy * 2, 4));
      const k = quiet * (1 - lane * .35), i = (y * w + x) * 4, j = (Math.random() - .5) * 1.6;
      d[i] = 5 + v * 5 + k * (dust * 14 + violet * 30 + heart * 5) + j; d[i + 1] = 12 + v * 13 + k * (dust * 46 + violet * 12 + heart * 16) + j; d[i + 2] = 34 + v * 30 + k * (dust * 88 + violet * 52 + heart * 40) + j; d[i + 3] = 255;
    }
    t.getContext('2d').putImageData(im, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(t, 0, 0, W, H);
    let s = 99; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, n = Math.round(W * H / 7200 / dpr);
    for (let i = 0; i < n; i++) { const x = R() * W, y = R() * H, b = R(), r = (b > .965 ? 1.5 : b > .8 ? .95 : .6) * dpr; g.globalAlpha = .25 + R() * .6; g.fillStyle = R() > .8 ? '#ffe2bd' : '#cfe4ff'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    g.globalAlpha = 1;
  }

  const P = { cur: null, yaw: .5, pitch: .22, roll: -.42 };
  let c, back, gl, g2, L, B, raf = 0, on = false, seen = true, mix = 1, t0 = 0, morph0 = 0, last = 0, drawn = 0, next = null, due = 0, N = COUNT, drag = null, vy = 0, push = 0, pushTo = 0, ptr = [0, 0], tell = () => {}, late = 0, sharp = 1.5, lean = 0, leanTo = 0, burst = .25;
  let from, to, sf, st, seed; const still = matchMedia('(prefers-reduced-motion: reduce)');
  const covered = () => window.GCIntro && window.GCIntro.playing && !window.GCIntro.landed;

  function setup() {
    try { gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
    if (gl) {
      const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }, v = mk(gl.VERTEX_SHADER, VS), f = mk(gl.FRAGMENT_SHADER, FS), p = v && f && gl.createProgram();
      if (p) { gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p); }
      if (!p || !gl.getProgramParameter(p, gl.LINK_STATUS)) { gl = null; const n = c.cloneNode(); c.replaceWith(n); c = n; }
      else {
        gl.useProgram(p); L = {}; B = {}; ['uMix', 'uYaw', 'uPitch', 'uRoll', 'uAspect', 'uSize', 'uZoom', 'uTime', 'uBurst', 'uPush', 'uCentre', 'uPtr', 'uAlpha', 'uSoft'].forEach(n => L[n] = gl.getUniformLocation(p, n));
        [['aFrom', 3], ['aTo', 3], ['aSF', 1], ['aST', 1], ['aSeed', 1]].forEach(([n, k]) => { const a = gl.getAttribLocation(p, n); B[n] = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, B[n]); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, k, gl.FLOAT, false, 0, 0); });
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
        c.addEventListener('webglcontextlost', e => { e.preventDefault(); stop(); gl = null; const n = c.cloneNode(); c.replaceWith(n); c = n; g2 = c.getContext('2d'); listen(); size(); start(); });
      }
    }
    if (!gl) { g2 = c.getContext('2d'); N = Math.min(N, 5000); }
    from = new Float32Array(N * 3); to = new Float32Array(N * 3); sf = new Float32Array(N); st = new Float32Array(N); seed = new Float32Array(N).map(Math.random); up('aSeed', seed);
  }
  function up(n, a) { if (!gl) return; gl.bindBuffer(gl.ARRAY_BUFFER, B[n]); gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW); }
  function size() {
    const d = Math.min(devicePixelRatio || 1, sharp, 2700 / Math.max(1, c.clientWidth)), w = Math.max(1, Math.round(c.clientWidth * d)), h = Math.max(1, Math.round(c.clientHeight * d)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    if (gl) gl.viewport(0, 0, w, h); if (back) sky(back, c, place(c.clientWidth, c.clientHeight)); draw(performance.now());
  }
  function set(id, now) {
    if (!Orbital.ORBS[id] || id === P.cur) return; if (mix < .82 && !now) { next = id; return; }
    const s = Orbital.sample(id, N), first = P.cur === null || now || still.matches; from.set(to); sf.set(st); to.set(s.pos); st.set(s.sg); P.cur = id; next = null;
    if (first) { from.set(to); sf.set(st); mix = 1; } else { mix = 0; morph0 = performance.now(); }
    up('aFrom', from); up('aTo', to); up('aSF', sf); up('aST', st); due = performance.now() + SHOW; tell(id, Orbital.ORBS[id]); if (!raf) draw(performance.now());
  }
  const after = () => ORDER[(ORDER.indexOf(P.cur) + 1) % ORDER.length];
  function draw(now) {
    if (!c || P.cur === null || covered()) return; const w = c.width, h = c.height, a = w / h, p = place(w, h), T = still.matches ? 3 : (now - t0) / 1000;
    const yaw = P.yaw + lean * .12, pitch = P.pitch + (still.matches ? 0 : Math.sin(T / 6.1) * .1), roll = P.roll + (still.matches ? 0 : Math.sin(T / 9.3) * .08);
    if (gl) {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(L.uMix, mix); gl.uniform1f(L.uYaw, yaw); gl.uniform1f(L.uPitch, pitch); gl.uniform1f(L.uRoll, roll); gl.uniform1f(L.uAspect, a); gl.uniform1f(L.uZoom, p.zoom); gl.uniform1f(L.uTime, T); gl.uniform1f(L.uBurst, burst); gl.uniform1f(L.uPush, push);
      gl.uniform2f(L.uCentre, p.x, p.y); gl.uniform2f(L.uPtr, ptr[0], ptr[1]); const unit = Math.min(h, w * 1.25) * Math.sqrt(32000 / N);
      gl.uniform1f(L.uSoft, 1); gl.uniform1f(L.uSize, unit * .15); gl.uniform1f(L.uAlpha, .03); gl.drawArrays(gl.POINTS, 0, Math.floor(N * .16));
      gl.uniform1f(L.uSoft, 0); gl.uniform1f(L.uSize, unit * .0098); gl.uniform1f(L.uAlpha, .95); gl.drawArrays(gl.POINTS, 0, N); return;
    }
    const g = g2, e = mix * mix * (3 - 2 * mix), cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll), X = (p.x + 1) / 2 * w, Y = (1 - p.y) / 2 * h, S = p.zoom * h / 2; g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 2; k++) { g.fillStyle = k ? 'rgba(96,170,255,.75)' : 'rgba(255,150,70,.75)'; for (let i = 0; i < N; i++) { if ((st[i] > 0) !== !!k) continue; const j = i * 3, x = from[j] + (to[j] - from[j]) * e, y = from[j + 1] + (to[j + 1] - from[j + 1]) * e, z = from[j + 2] + (to[j + 2] - from[j + 2]) * e;
      const x1 = cy * x + sy * z, z1 = cy * z - sy * x, y2 = cp * y - sp * z1, z2 = sp * y + cp * z1, m = S / (3.1 - z2), r = Math.max(1.2, h * .0024 * m / S * 3.1); g.fillRect(X + (cr * x1 - sr * y2) * m, Y - (sr * x1 + cr * y2) * m, r, r); } }
    g.globalCompositeOperation = 'source-over';
  }
  function frame(now) {
    raf = 0; if (!on || !seen || document.hidden || covered()) return; raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000), quick = drag || mix < 1 || push > .02; last = now;
    if (mix < 1) { mix = Math.min(1, (now - morph0) / MORPH); if (mix > .82 && next) set(next); } else if (now > due && !drag) { burst = .25; set(after()); }
    if (!drag) { P.yaw += dt * .13 + vy; vy *= .94; P.pitch += (.22 - P.pitch) * dt * .25; } push += (pushTo - push) * Math.min(1, dt * 5); lean += (leanTo - lean) * Math.min(1, dt * 2.5);
    if (!quick && now - drawn < 31) return; const gap = now - drawn; draw(now); drawn = now;
    /* a slow computer: fewer dots and pixels, once, rather than stuttering */
    if (gl && !drag && gap > 58 && gap < 1000) { if (++late > 24) { late = -1e9; N = Math.round(N * .45); sharp = 1; size(); } } else if (late > 0) late--;
  }
  function start() { on = true; if (still.matches) { draw(0); return; } if (!raf && seen && !document.hidden) { last = drawn = performance.now(); if (due < last) due = last + SHOW; raf = requestAnimationFrame(frame); } }
  function stop() { on = false; cancelAnimationFrame(raf); raf = 0; }
  function listen() {
    const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; };
    c.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, far: 0, t: performance.now() }; try { c.setPointerCapture(e.pointerId); } catch (x) { } c.classList.add('is-drag'); ptr = at(e); pushTo = 1; });
    c.addEventListener('pointermove', e => {
      ptr = at(e); if (e.pointerType === 'mouse') { pushTo = drag ? 0 : 1; leanTo = ptr[0]; } if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.far += Math.abs(dx) + Math.abs(dy); if (drag.far < 7) return; pushTo = 0;
      vy = dx * .005; P.yaw += vy; P.pitch = Math.max(-1.3, Math.min(1.3, P.pitch + dy * .005)); if (!raf) draw(performance.now());
    });
    const end = tap => { const d = drag; drag = null; c.classList.remove('is-drag'); pushTo = 0; if (d && tap && d.far < 7) { burst = 1.1; vy = .03; set(after()); } else due = Math.max(due, performance.now() + 6000); };
    c.addEventListener('pointerup', () => end(true)); c.addEventListener('pointercancel', () => end(false)); c.addEventListener('pointerleave', () => { pushTo = 0; leanTo = 0; });
  }
  window.Cloud = {
    N: COUNT, place, colours: [[.29, .67, 1], [1, .58, .22]],
    open(canvas, behind, onChange) {
      if (c) return start(); c = canvas; back = behind; tell = onChange || tell; t0 = performance.now(); setup(); this.N = N; set('2p', true); listen(); size();
      if (window.ResizeObserver) new ResizeObserver(() => size()).observe(c); else addEventListener('resize', size);
      document.addEventListener('visibilitychange', () => { if (on) start(); }); still.addEventListener('change', () => { stop(); start(); }); if (window.WOW) WOW.on(v => { seen = v; if (v && on) start(); }); start();
    },
    start, stop, set, get cur() { return P.cur; },
    /* the film hands over: the same cloud at the same angle */
    land(yaw, pitch) { if (window.GCIntro) window.GCIntro.landed = true; P.yaw = yaw; P.pitch = pitch; if (c) { size(); start(); } }
  };
})();
