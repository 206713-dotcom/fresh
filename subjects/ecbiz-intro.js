/* Fresh Economics and Business: the entrance films, six seconds each, in the manner of Biology's.
   Economics  One trade: two lights pass money one way and goods the other. The camera pulls back about two thousand
              times without a cut, through a town and a city of trades, until the whole planet is a web of exchange
              with arcs of trade between its cities. The planet is abstract: its "continents" are clusters drawn at
              random, not a map. Gold pulses are money, pale green ones goods or services.
   Business   One idea: a spark on a dark plain. Streets spread from it like the traces of a circuit, glass towers rise
              where the streets have reached, their windows light up and traffic starts to move, while the camera
              cranes up over the city. The city is invented; heights cluster in a centre the way business districts do.
   Both end as Biology's does: the page's own light comes up and the subject opens.
   Drawing: WebGL2 into a half-float target, a small bloom, a filmic tone curve, vignette and grain. The planet's
   surface is solved per pixel (a ray meets a sphere), so it stays exact from street level to orbit; points behind the
   planet's limb are hidden by the same test. It lowers its own resolution if frames run slow. Without WebGL2, or for
   people who ask for reduced motion, the page simply opens. Click, tap or press a key to skip.
   The page decides whether the film plays (a class on <html>, set in its <head>), and the film starts when the page
   is ready (the "fresh-science-ready" event), as Biology's does.
   Testing: ?introT=3.2 holds one moment; window.__introT sets the moment; window.__introDT a fixed step. */
(function () {
  'use strict';
  const me = document.currentScript;
  const SUBJ = me && me.dataset.subject === 'business' ? 'business' : 'economics';
  const root = document.documentElement, el = document.getElementById('ebIntro');
  const FREEZE = /[?&]introT=([\d.]+)/.exec(location.search);
  const I = (window.EcBizIntro = { subject: SUBJ, playing: !!el && root.classList.contains('eb-intro'), done: false });
  const END = 6.0;
  const CAPS = SUBJ === 'economics'
    ? [[0.3, 1.85, 'One trade', 'Two people, each expecting to gain'], [2.05, 4.3, 'Eight billion people', 'trading with strangers'], [4.5, END, 'Economics', 'Cambridge IGCSE Economics 0455']]
    : [[0.3, 1.85, 'One idea', 'Something people need'], [2.05, 4.3, 'Thousands of people', 'organised to make it real'], [4.5, END, 'Business', 'Cambridge IGCSE Business Studies 0450']];
  let ended = false, started = false, raf = 0, gl = null, onResize = null;
  // any key skips; browser shortcuts (with Ctrl, Cmd or Alt) still work as usual
  const onKey = (e) => { if (e.key === 'Tab') return; if (!(e.ctrlKey || e.metaKey || e.altKey)) { e.preventDefault(); e.stopPropagation(); } finish(true); };
  function finish(fast) {
    if (ended) return; ended = true; cancelAnimationFrame(raf);
    removeEventListener('keydown', onKey, true); if (onResize) removeEventListener('resize', onResize);
    if (el) { el.style.transition = 'opacity ' + (fast ? 0.18 : 0.5) + 's ease'; el.style.opacity = '0'; el.style.pointerEvents = 'none'; }
    setTimeout(() => {
      try { const x = gl && gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) {}
      root.classList.remove('eb-intro'); if (el) el.remove(); I.playing = false; I.done = true; window.dispatchEvent(new Event('ecbiz-intro-done'));
    }, fast ? 200 : 520);
  }
  if (!I.playing) { if (el) el.remove(); root.classList.remove('eb-intro'); I.done = true; return; }

  /* ---------------- helpers ---------------- */
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x), sm = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const ease = (x) => { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function camera(eye, at, up, fov, asp, near, far) {
    const zf = norm([eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]]), xr = norm(cross(up, zf)), yu = cross(zf, xr);
    const V = [xr[0], yu[0], zf[0], 0, xr[1], yu[1], zf[1], 0, xr[2], yu[2], zf[2], 0, -dot(xr, eye), -dot(yu, eye), -dot(zf, eye), 1];
    const f = 1 / Math.tan(fov / 2), P = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0];
    const VP = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += P[k * 4 + r] * V[c * 4 + k]; VP[c * 4 + r] = s; }
    return { VP, eye, R: xr, U: yu, F: [-zf[0], -zf[1], -zf[2]], tanY: Math.tan(fov / 2), tanX: Math.tan(fov / 2) * asp };
  }

  const screen = (cam, p) => { const M = cam.VP, w = M[3] * p[0] + M[7] * p[1] + M[11] * p[2] + M[15]; if (w <= 1e-6) return [0.8, 1.2];
    return [(M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12]) / w * 0.5 + 0.5, (M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13]) / w * 0.5 + 0.5]; };

  const QV = `#version 300 es
out vec2 v;
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); v = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
  const DOWN = `#version 300 es
precision mediump float;
uniform sampler2D uT; uniform vec2 uTx; uniform float uKnee; in vec2 v; out vec4 o;
void main() { vec3 c = (texture(uT, v + uTx * vec2(-1.0, -1.0)).rgb + texture(uT, v + uTx * vec2(1.0, -1.0)).rgb + texture(uT, v + uTx * vec2(-1.0, 1.0)).rgb + texture(uT, v + uTx).rgb) * 0.25; o = vec4(max(c - uKnee, 0.0), 1.0); }`;
  const UP = `#version 300 es
precision mediump float;
uniform sampler2D uT, uAdd; uniform vec2 uTx; in vec2 v; out vec4 o;
void main() {
  vec3 c = texture(uT, v).rgb * 4.0 + (texture(uT, v + vec2(uTx.x, 0.0)).rgb + texture(uT, v - vec2(uTx.x, 0.0)).rgb + texture(uT, v + vec2(0.0, uTx.y)).rgb + texture(uT, v - vec2(0.0, uTx.y)).rgb) * 2.0
    + texture(uT, v + uTx).rgb + texture(uT, v - uTx).rgb + texture(uT, v + vec2(uTx.x, -uTx.y)).rgb + texture(uT, v + vec2(-uTx.x, uTx.y)).rgb;
  o = vec4(c / 16.0 + texture(uAdd, v).rgb, 1.0);
}`;
  const COMP = `#version 300 es
precision mediump float;
uniform sampler2D uS, uBl; uniform float uExpo, uBloom, uFade, uSeed, uFlood; uniform vec2 uRes, uSunUV; uniform vec3 uPage; in vec2 v; out vec4 o;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec3 c = aces((texture(uS, v).rgb + texture(uBl, v).rgb * uBloom) * uExpo);
  vec2 q = v - 0.5; q.x *= uRes.x / uRes.y;
  c *= 1.0 - 0.42 * smoothstep(0.4, 1.1, length(q));
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uSeed) * 43758.5453) - 0.5) * 0.014;
  c = max(c, 0.0) * uFade;
  float r = uFlood * 2.8, f = (1.0 - smoothstep(r - 0.55, r, length((v - uSunUV) * vec2(uRes.x / uRes.y, 1.0)))) * step(0.001, uFlood);
  o = vec4(mix(c, uPage, f), 1.0);
}`;
  const FS_POINT = `#version 300 es
precision mediump float;
in vec3 vC; out vec4 o;
void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q); if (d > 1.0) discard; o = vec4(vC * max(exp(-d * 4.0) - 0.018, 0.0), 0.0); }`;
  const FS_FLAT = `#version 300 es
precision mediump float;
in vec3 vC; out vec4 o;
void main() { o = vec4(vC, 0.0); }`;

  /* ================= Economics: one trade, then the planet ================= */
  function economics(G, prog) {
    const R = rng(1776), gauss = () => Math.sqrt(-2 * Math.log(R() + 1e-12)) * Math.cos(2 * Math.PI * R());
    const dirLL = (lat, lon) => { const a = lat * Math.PI / 180, b = lon * Math.PI / 180; return [Math.cos(a) * Math.sin(b), Math.sin(a), -Math.cos(a) * Math.cos(b)]; };
    const tangents = (p) => { const e = norm(cross([0, 1, 0], p)); return [e, cross(p, e)]; };        // east, north
    const offset = (p, a, b) => { const [e, n] = tangents(p); return norm(add(add(p, e, a), n, b)); };
    const S = dirLL(38, -20), FIN = dirLL(16, 8);
    const nodes = [], links = [];
    const node = (p, size, b) => { nodes.push(p[0] * 1.000002, p[1] * 1.000002, p[2] * 1.000002, size, b); return nodes.length / 5 - 1; };
    // two people, then the street, the town and the city around them
    const P1 = node(offset(S, -0.00012, 0.00002), 3.6e-5, 2.6), P2 = node(offset(S, 0.00012, -0.00002), 3.6e-5, 2.6);
    const lvl = (n, sg, size, b) => { const ids = []; for (let i = 0; i < n; i++) ids.push(node(offset(S, gauss() * sg, gauss() * sg), size * (0.6 + 0.8 * R()), b * (0.5 + R()))); return ids; };
    const C = lvl(90, 0.0007, 1.3e-5, 0.6), B = lvl(520, 0.0035, 9e-5, 0.8), A = lvl(2600, 0.02, 4.5e-4, 0.7);
    // towns round the city, so there is always something at every scale on the way out
    const towns = []; for (let k = 0; k < 46; k++) { const c = offset(S, (R() - 0.5) * 0.22, (R() - 0.5) * 0.18), ids = []; for (let i = 0; i < 36; i++) ids.push(node(offset(c, gauss() * 0.004, gauss() * 0.004), 0.0011 * (0.6 + 0.8 * R()), 0.6 + 0.5 * R())); towns.push([c, ids]); }
    // the rest of the world: continents of cities (random clusters, not a map)
    const conts = [S]; for (let i = 0; i < 6; i++) conts.push(norm([gauss(), gauss() * 0.6, gauss()]));
    const cities = [S];
    for (let i = 0; i < 150; i++) { const c = conts[i % conts.length]; cities.push(offset(c, gauss() * 0.33, gauss() * 0.28)); }
    const cityNodes = cities.map((c, k) => {
      if (k === 0) return A;
      const n = 40 + Math.floor(Math.pow(R(), 2.2) * 420), sg = 0.008 + 0.03 * R(), ids = [];
      for (let i = 0; i < n; i++) ids.push(node(offset(c, gauss() * sg, gauss() * sg), 0.0045 * (0.5 + R()), 0.6 + 0.6 * R()));
      return ids;
    });
    for (let i = 0; i < 7000; i++) { const c = conts[i % conts.length]; node(offset(c, gauss() * 0.5, gauss() * 0.42), 0.0032, 0.25 + 0.3 * R()); }
    const NN = nodes.length / 5;
    const pos = (i) => [nodes[i * 5], nodes[i * 5 + 1], nodes[i * 5 + 2]];
    const link = (a, b, kind, speed) => { const pa = Array.isArray(a) ? a : pos(a), pb = Array.isArray(b) ? b : pos(b), om = Math.acos(clamp(dot(norm(pa), norm(pb)), -1, 1)); links.push(...pa, ...pb, om, kind, R(), speed); };
    link(P1, P2, 0, 0.62);
    const near = (ids, i) => { let best = ids[0], bd = 9; const p = pos(i); for (let k = 0; k < 7; k++) { const j = ids[Math.floor(R() * ids.length)]; if (j === i) continue; const d = 1 - dot(p, pos(j)); if (d < bd) { bd = d; best = j; } } return best; };
    const web = (ids, n, kind, speed) => { for (let k = 0; k < n; k++) { const i = ids[Math.floor(R() * ids.length)]; link(i, near(ids, i), kind, speed * (0.7 + 0.6 * R())); } };
    web(C.concat([P1, P2]), 80, 1, 0.55); web(B, 340, 1, 0.5); web(A, 900, 1, 0.45);
    cityNodes.forEach((ids, k) => { if (k) web(ids, Math.min(40, Math.ceil(ids.length / 6)), 1, 0.45); });
    towns.forEach(([c, ids]) => { web(ids, 8, 1, 0.5); link(c, S, 1, 0.35); const o = towns[Math.floor(R() * towns.length)][0]; if (o !== c) link(c, o, 1, 0.35); });
    for (let k = 0; k < 220; k++) { const a = cities[Math.floor(R() * cities.length)], b = cities[Math.floor(R() * cities.length)]; if (a !== b) link(a, b, 2, 0.25 + 0.2 * R()); }
    for (let k = 0; k < 18; k++) link(S, cities[1 + Math.floor(R() * 150)], 2, 0.3);   // the first trade's city trades with the world
    const NL = links.length / 10;

    const HIDE = `bool hidden(vec3 q) { vec3 d = q - uEye; float L = length(d); d /= L; float B = dot(uEye, d), D = B * B - (dot(uEye, uEye) - 1.0); if (D <= 0.0) return false; float t = -B - sqrt(D); return t > 0.0 && t < L * 0.999; }`;
    const VS_N = `#version 300 es
precision highp float;
layout(location=0) in vec3 aP; layout(location=1) in vec2 aS;
uniform mat4 uVP; uniform vec3 uEye; uniform float uPx, uT, uFocus;
out vec3 vC;
${HIDE}
void main() {
  vec4 c = uVP * vec4(aP, 1.0);
  if (c.w <= 0.0 || hidden(aP)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; vC = vec3(0.0); return; }
  gl_Position = c;
  float px = aS.x * uPx / c.w, k = 1.0;
  if (px < 1.3) { k = px * px / 1.69; px = 1.3; }
  gl_PointSize = min(px, 40.0);
  vC = mix(vec3(1.0, 0.64, 0.47), vec3(0.98, 0.86, 0.52), clamp(aS.y, 0.0, 1.0)) * aS.y * k * (0.85 + 0.15 * sin(uT * 3.0 + aP.x * 9000.0)) * 0.9 * (gl_VertexID < 2 ? 1.0 : mix(0.18, 1.0, uFocus));
}`;
    const LINK_HEAD = `#version 300 es
precision highp float;
layout(location=0) in vec3 aA; layout(location=1) in vec3 aB; layout(location=2) in vec4 aK;   // aK: angle, kind, phase, speed
uniform mat4 uVP; uniform vec3 uEye; uniform float uH, uT, uPx, uFocus;
out vec3 vC;
${HIDE}
vec3 arc(float s) { float lift = aK.y > 1.5 ? 0.025 + 0.1 * aK.x / 3.1416 : 0.25 * aK.x; return normalize(mix(aA, aB, s)) * (1.000003 + lift * 4.0 * s * (1.0 - s)); }
float lod() { float q = aK.x / max(uH, 1e-6); return smoothstep(0.005, 0.04, q) * (1.0 - smoothstep(1.4, 3.2, q)); }`;
    const VS_L = LINK_HEAD + `
void main() {
  int seg = gl_VertexID >> 1; float s = (float(seg) + float(gl_VertexID & 1)) / 24.0;
  vec3 p = arc(s);
  gl_Position = uVP * vec4(p, 1.0);
  vC = (aK.y > 1.5 ? vec3(1.0, 0.64, 0.47) * 0.13 : aK.y > 0.5 ? vec3(0.62, 0.72, 0.88) * 0.24 : vec3(1.0, 0.9, 0.6) * 0.5) * lod() * (hidden(p) ? 0.0 : 1.0) * (gl_InstanceID == 0 ? 1.0 : mix(0.15, 1.0, uFocus));
}`;
    const VS_U = LINK_HEAD + `
void main() {
  bool back = gl_VertexID == 1;
  float s = fract(aK.z + uT * aK.w * (back ? 0.83 : 1.0)); if (back) s = 1.0 - s;
  vec3 p = arc(s); vec4 c = uVP * vec4(p, 1.0);
  float a = lod() * (hidden(p) ? 0.0 : 1.0) * sin(3.1416 * s);
  if (c.w <= 0.0 || a < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; vC = vec3(0.0); return; }
  gl_Position = c;
  gl_PointSize = clamp(aK.x * 0.07 * uPx / c.w, 1.6, aK.y < 0.5 ? 26.0 : 9.0);
  vC = (back ? vec3(0.78, 0.88, 1.0) : vec3(1.0, 0.82, 0.4)) * a * (aK.y < 0.5 ? 2.6 : aK.y > 1.5 ? 1.2 : 1.0) * (gl_InstanceID == 0 ? 1.0 : mix(0.15, 1.0, uFocus));
}`;
    const FS_S = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform vec3 uEye, uR, uU, uF, uSun; uniform vec2 uTan; uniform float uSunK;
void main() {
  vec3 d = normalize(uF + (v.x * 2.0 - 1.0) * uTan.x * uR + (v.y * 2.0 - 1.0) * uTan.y * uU), e = uEye;
  float B = dot(e, d), D = B * B - (dot(e, e) - 1.0), near = sqrt(max(dot(e, e) - B * B, 0.0)), ca = dot(d, uSun);
  vec3 n = normalize(e + d * (-B - sqrt(max(D, 0.0))));
  vec2 ll = vec2(asin(clamp(n.y, -1.0, 1.0)), atan(n.z, n.x)) / 0.2618;
  vec2 g = abs(fract(ll + 0.5) - 0.5) / max(fwidth(ll), vec2(1e-6));
  vec3 col;
  if (D > 0.0 && -B - sqrt(D) > 0.0) {
    float day = max(dot(n, uSun), 0.0), rim = pow(1.0 - max(dot(n, -d), 0.0), 3.0);
    col = vec3(0.012, 0.024, 0.05) + vec3(0.06, 0.09, 0.14) * day * day + vec3(0.3, 0.45, 0.75) * rim * (0.4 + 2.0 * pow(max(ca, 0.0), 12.0) * uSunK);
    col += vec3(0.6, 0.7, 0.9) * 0.05 * (1.0 - smoothstep(0.0, 1.2, min(g.x, g.y)));
  } else {
    float fwd = pow(max(ca, 0.0), 60.0) * uSunK, ang = acos(clamp(ca, -1.0, 1.0));
    col = mix(vec3(0.034, 0.062, 0.1), vec3(0.05, 0.1, 0.16), 1.0 - v.y);                                  // the night edition's navy
    col += mix(vec3(0.08, 0.16, 0.36), vec3(1.0, 0.78, 0.55) * 1.4, fwd) * exp(-max(near - 1.0, 0.0) * mix(9.0, 13.0, fwd)) * step(B, 0.0);
    col += vec3(1.0, 0.86, 0.7) * uSunK * (exp(-ang * ang / 1.6e-4) * 40.0 + exp(-ang / 0.05) + exp(-ang / 0.3) * 0.12);
  }
  o = vec4(col, 1.0);
}`;
    const PN = prog(VS_N, FS_POINT), PL = prog(VS_L, FS_FLAT), PU = prog(VS_U, FS_POINT), PS = prog(QV, FS_S);
    if (!PN || !PL || !PU || !PS) return null;
    const vN = G.createVertexArray(); G.bindVertexArray(vN);
    G.bindBuffer(G.ARRAY_BUFFER, G.createBuffer()); G.bufferData(G.ARRAY_BUFFER, new Float32Array(nodes), G.STATIC_DRAW);
    G.enableVertexAttribArray(0); G.vertexAttribPointer(0, 3, G.FLOAT, false, 20, 0); G.enableVertexAttribArray(1); G.vertexAttribPointer(1, 2, G.FLOAT, false, 20, 12);
    const vL = G.createVertexArray(); G.bindVertexArray(vL);
    G.bindBuffer(G.ARRAY_BUFFER, G.createBuffer()); G.bufferData(G.ARRAY_BUFFER, new Float32Array(links), G.STATIC_DRAW);
    for (const [loc, n, off] of [[0, 3, 0], [1, 3, 12], [2, 4, 24]]) { G.enableVertexAttribArray(loc); G.vertexAttribPointer(loc, n, G.FLOAT, false, 40, off); G.vertexAttribDivisor(loc, 1); }
    const vE = G.createVertexArray(); G.bindVertexArray(null);
    const north = tangents(S)[1];
    function view(t, asp) {
      let h;
      if (t < 1.3) h = 7e-4 * (1 + 0.25 * t);
      else if (t < 4.7) h = 7e-4 * 1.325 * Math.pow(2.35 / (7e-4 * 1.325), ease((t - 1.3) / 3.4));
      else h = 2.35 * (1 + 0.05 * (t - 4.7));
      const w = sm(-1.3, 0.3, Math.log10(h)), yaw = -0.06 * t;
      const fin = [FIN[0] * Math.cos(yaw) - FIN[2] * Math.sin(yaw), FIN[1], FIN[0] * Math.sin(yaw) + FIN[2] * Math.cos(yaw)];
      const dir = norm(lerp3(norm(add(S, north, -0.5)), fin, w)), at = lerp3(S, [0, 0, 0], w);
      const tall = asp < 0.9, hh = h * (tall ? 1.25 : 1);
      return { cam: camera(add(at, dir, hh + w), at, norm(lerp3(north, [0, 1, 0], w)), tall ? 1.05 : 0.8, asp, Math.max(hh * 0.02, 1e-6), hh + w + 3.5), h: hh };
    }
    return {
      msaa: false, expo: 1.0, bloom: 0.75,
      draw(t, W, H) {
        const asp = W / H, { cam, h } = view(t, asp), uPx = H / (2 * cam.tanY), focus = sm(0.9, 1.9, t);
        // the sun stays just behind the planet as seen from the camera, then rises over its edge near the end
        const E = cam.eye, el = Math.hypot(E[0], E[1], E[2]), N = [-E[0] / el, -E[1] / el, -E[2] / el], tall = asp < 0.9;
        let T = add(cam.R.map((x) => x * (tall ? 0.45 : 0.92)), cam.U, tall ? 0.9 : 0.4); T = norm(add(T, N, -dot(T, N)));
        const a = Math.asin(Math.min(1, 1 / el)) + lerp(-0.07, 0.03, sm(4.2, 5.3, t)), sun = norm(add(N.map((x) => x * Math.cos(a)), T, Math.sin(a)));
        G.disable(G.DEPTH_TEST); G.disable(G.BLEND);
        G.useProgram(PS.p); G.uniform3fv(PS.u.uEye, cam.eye); G.uniform3fv(PS.u.uR, cam.R); G.uniform3fv(PS.u.uU, cam.U); G.uniform3fv(PS.u.uF, cam.F); G.uniform3fv(PS.u.uSun, sun); G.uniform1f(PS.u.uSunK, sm(3.9, 5.0, t)); G.uniform2f(PS.u.uTan, cam.tanX, cam.tanY);
        G.bindVertexArray(vE); G.drawArrays(G.TRIANGLES, 0, 3);
        G.enable(G.BLEND); G.blendFunc(G.ONE, G.ONE);
        G.useProgram(PL.p); G.uniformMatrix4fv(PL.u.uVP, false, cam.VP); G.uniform3fv(PL.u.uEye, cam.eye); G.uniform1f(PL.u.uH, h); G.uniform1f(PL.u.uT, t); G.uniform1f(PL.u.uFocus, focus);
        G.bindVertexArray(vL); G.drawArraysInstanced(G.LINES, 0, 48, NL);
        G.useProgram(PN.p); G.uniformMatrix4fv(PN.u.uVP, false, cam.VP); G.uniform3fv(PN.u.uEye, cam.eye); G.uniform1f(PN.u.uPx, uPx); G.uniform1f(PN.u.uT, t); G.uniform1f(PN.u.uFocus, focus);
        G.bindVertexArray(vN); G.drawArrays(G.POINTS, 0, NN);
        G.useProgram(PU.p); G.uniformMatrix4fv(PU.u.uVP, false, cam.VP); G.uniform3fv(PU.u.uEye, cam.eye); G.uniform1f(PU.u.uH, h); G.uniform1f(PU.u.uT, t); G.uniform1f(PU.u.uPx, uPx); G.uniform1f(PU.u.uFocus, focus);
        G.bindVertexArray(vL); G.drawArraysInstanced(G.POINTS, 0, 2, NL);
        G.disable(G.BLEND); G.bindVertexArray(null);
        return { sun: screen(cam, add(E, sun, 3)) };
      }
    };
  }

  /* ================= Business: one idea, then a city ================= */
  function business(G, prog) {
    const R = rng(1494);
    const towers = [];                                                   // x, z, width, depth, height, seed, distance from the start, -
    for (let i = -22; i < 22; i++) for (let j = -22; j < 22; j++) {
      const bx = i + 0.5, bz = j + 0.5, r = Math.hypot(bx, bz);
      if (r > 23 || (r > 2 && R() < 0.06)) continue;                    // the edge, and a few parks
      const split = r < 4 ? (R() < 0.6 ? 1 : 2) : R() < 0.35 ? 2 : 4;
      const lots = split === 1 ? [[0, 0, 1, 1]] : split === 2 ? [[-0.25, 0, 0.5, 1], [0.25, 0, 0.5, 1]] : [[-0.25, -0.25, 0.5, 0.5], [0.25, -0.25, 0.5, 0.5], [-0.25, 0.25, 0.5, 0.5], [0.25, 0.25, 0.5, 0.5]];
      for (const [ox, oz, w, d] of lots) {
        const cx = bx + ox * 0.84, cz = bz + oz * 0.84, rr = Math.hypot(cx, cz);
        let H = 0.12 + 0.32 * R() + 8.5 * Math.exp(-rr * rr / 50) * Math.pow(R(), 0.8);
        if (rr > 3.5 && R() < 0.02) H *= 1.7;
        towers.push(cx, cz, w * 0.84 - 0.1, d * 0.84 - 0.1, Math.min(H, rr < 3.5 ? 8.6 : 99), R(), rr, 0);
      }
    }
    const NT = towers.length / 8;
    const cube = [];
    const face = (n, ...ps) => { for (const k of [0, 1, 2, 0, 2, 3]) cube.push(...ps[k], ...n); };
    face([1, 0, 0], [0.5, 0, -0.5], [0.5, 0, 0.5], [0.5, 1, 0.5], [0.5, 1, -0.5]); face([-1, 0, 0], [-0.5, 0, 0.5], [-0.5, 0, -0.5], [-0.5, 1, -0.5], [-0.5, 1, 0.5]);
    face([0, 0, 1], [0.5, 0, 0.5], [-0.5, 0, 0.5], [-0.5, 1, 0.5], [0.5, 1, 0.5]); face([0, 0, -1], [-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 1, -0.5], [-0.5, 1, -0.5]);
    face([0, 1, 0], [-0.5, 1, -0.5], [0.5, 1, -0.5], [0.5, 1, 0.5], [-0.5, 1, 0.5]);
    // the sky at dawn, shared by everything so the haze and the horizon match
    const SKY = `
uniform vec3 uSun; uniform float uDawn, uSunK;
vec3 horizon(vec3 d) {
  float k = dot(normalize(d.xz + vec2(1e-6, 0.0)), normalize(uSun.xz)) * 0.5 + 0.5;
  return mix(vec3(0.014, 0.04, 0.034), mix(vec3(0.08, 0.15, 0.13), vec3(1.0, 0.72, 0.34), pow(k, 10.0)), uDawn);
}
vec3 sky(vec3 d) { return mix(horizon(d), mix(vec3(0.003, 0.01, 0.009), vec3(0.02, 0.06, 0.06), uDawn), smoothstep(0.0, 0.3, d.y)); }`;
    const VS_T = `#version 300 es
precision highp float;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aI; layout(location=3) in vec4 aJ;
uniform mat4 uVP; uniform float uR;
out vec3 vW; out vec3 vN; out vec3 vL; flat out vec3 vS; flat out vec3 vI;
void main() {
  float g = smoothstep(0.0, 1.0, clamp((uR - aJ.z) / 1.8, 0.0, 1.0)), h = max(aJ.x * g, 0.002);
  vS = vec3(aI.z, h, aI.w); vL = aP * vS; vN = aN; vI = vec3(aJ.y, g, clamp((uR - aJ.z) / 0.8 + 1.0, 0.0, 1.0));
  vW = vec3(aI.x, 0.0, aI.y) + vL;
  gl_Position = uVP * vec4(vW, 1.0);
}`;
    const FS_T = `#version 300 es
precision highp float;
in vec3 vW; in vec3 vN; in vec3 vL; flat in vec3 vS; flat in vec3 vI; out vec4 o;
uniform vec3 uEye;
${SKY}
float hash(vec3 p) { p = fract(p * vec3(443.897, 441.423, 437.195)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
float P(float x, float a, float b) { return floor(x) * (b - a) + clamp(fract(x), a, b) - a; }                 // integral of a repeating pulse
float pulse(float x, float w, float a, float b) { w = max(w, 1e-4); return (P(x + 0.5 * w, a, b) - P(x - 0.5 * w, a, b)) / w; }
void main() {
  vec3 N = normalize(vN), V = normalize(uEye - vW);
  float seed = vI.x, g = vI.y, h = vS.y, side = 1.0 - step(0.5, N.y);
  vec3 col = vec3(0.006, 0.012, 0.011) + sky(reflect(-V, N)) * (0.04 + 0.5 * pow(1.0 - abs(dot(N, V)), 4.0));
  float across = abs(N.x) > 0.5 ? vS.z * 0.5 - abs(vL.z) : vS.x * 0.5 - abs(vL.x);
  float e = mix(min(vS.x * 0.5 - abs(vL.x), vS.z * 0.5 - abs(vL.z)), min(across, h - vL.y), side);
  // windows: lit at random as each tower finishes; far away they blend to their average so they never shimmer
  vec2 cell = vec2((abs(N.x) > 0.5 ? vW.z : vW.x) / 0.085, vW.y / 0.105), fw = fwidth(cell);
  float inside = pulse(cell.x, fw.x, 0.2, 0.8) * pulse(cell.y, fw.y, 0.22, 0.78) * step(0.04, across);
  float occ = 0.22 + 0.5 * fract(seed * 7.13), r = hash(vec3(floor(cell), seed * 97.0)), blur = smoothstep(1.4, 3.0, max(fw.x, fw.y));
  float lit = mix(step(r, occ) * inside * (0.75 + 0.5 * fract(r * 31.0)), occ * 0.3, blur) * side * step(vW.y, h - 0.06) * smoothstep(0.55, 1.0, g);
  col += mix(mix(vec3(1.0, 0.8, 0.5), vec3(0.82, 0.95, 0.88), step(0.72, fract(r * 13.7 + seed))), vec3(0.95, 0.84, 0.62), blur) * lit * 1.5;
  float d = length(uEye - vW);
  col += vec3(0.45, 0.9, 0.72) * (0.16 + 0.9 * (1.0 - g)) * vI.z * (1.0 - smoothstep(0.0, 0.012 + d * 0.0012, e));                       // edges, like a drawing
  col += vec3(1.3, 1.0, 0.55) * 1.0 * (1.0 - g) * vI.z * exp(-pow((h - vL.y) / 0.05, 2.0)) * side;                  // the rising top
  col = mix(col, horizon(-V) * mix(0.5, 1.0, smoothstep(60.0, 250.0, d)), 1.0 - exp(-d * 0.005));
  o = vec4(col, 1.0);
}`;
    const VS_G = `#version 300 es
precision highp float;
layout(location=0) in vec3 aP;
uniform mat4 uVP; out vec3 vW;
void main() { vW = aP; gl_Position = uVP * vec4(aP, 1.0); }`;
    const FS_G = `#version 300 es
precision highp float;
in vec3 vW; out vec4 o;
uniform vec3 uEye; uniform float uR;
${SKY}
void main() {
  vec2 p = vW.xz; float r = length(p), city = exp(-max(r - 23.0, 0.0) / 16.0);
  vec2 gd = abs(fract(p + 0.5) - 0.5); float d = min(gd.x, gd.y), fw = fwidth(d) + 1e-4;
  float street = (1.0 - smoothstep(0.08 - fw, 0.08 + fw, d)) * city, lane = (1.0 - smoothstep(0.0, fw * 1.5, d)) * city;
  float on = 1.0 - smoothstep(uR - 1.2, uR, r), front = exp(-pow((r - uR) / 0.32, 2.0)) * step(0.01, uR) * mix(1.0, 0.35, smoothstep(20.0, 30.0, r));
  vec3 col = vec3(0.003, 0.007, 0.006) + street * (vec3(0.006, 0.018, 0.015) + vec3(0.05, 0.22, 0.16) * lane * on * 0.7);
  col += street * vec3(0.35, 1.1, 0.8) * front * 0.22 + vec3(0.3, 1.0, 0.75) * lane * front * 1.8;
  vec3 V = vW - uEye; float dd = length(V);
  col = mix(col, horizon(V / dd) * mix(0.5, 1.0, smoothstep(60.0, 250.0, dd)), 1.0 - exp(-dd * 0.005 - max(dd - 60.0, 0.0) * 0.012));
  o = vec4(col, 1.0);
}`;
    const VS_C = `#version 300 es
precision highp float;
uniform mat4 uVP; uniform float uR, uT, uPx;
out vec3 vC;
float h1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  float id = float(gl_VertexID), lane = mod(id, 176.0);
  float k = mod(lane, 44.0) - 22.0, axis = mod(floor(lane / 44.0), 2.0), dir = floor(lane / 88.0) * 2.0 - 1.0;
  float s = fract(h1(id * 1.37) + uT * (0.8 + 0.6 * h1(id * 2.11)) * 0.03 * dir) * 46.0 - 23.0;
  vec2 xz = axis < 0.5 ? vec2(s, k + 0.035 * dir) : vec2(k + 0.035 * dir, s);
  float r = length(xz), a = (1.0 - smoothstep(uR - 2.6, uR - 0.8, r)) * step(r, 23.0);
  vec4 c = uVP * vec4(xz.x, 0.02, xz.y, 1.0);
  gl_Position = c; gl_PointSize = clamp(0.035 * uPx / max(c.w, 0.01), 1.2, 7.0);
  vC = (dir > 0.0 ? vec3(1.0, 0.92, 0.78) : vec3(1.0, 0.28, 0.16)) * a * 0.9 * exp(-max(c.w, 0.0) * 0.009);
}`;
    const VS_K = `#version 300 es
precision highp float;
uniform mat4 uVP; uniform float uPx, uK; out vec3 vC;
void main() { vec4 c = uVP * vec4(0.0, 0.06, 0.0, 1.0); gl_Position = c; float big = gl_VertexID == 0 ? 1.0 : 0.0; gl_PointSize = clamp((big > 0.5 ? 0.5 : 0.09) * uPx / max(c.w, 0.01), 2.0, 260.0); vC = (big > 0.5 ? vec3(0.55, 1.0, 0.8) * 0.5 : vec3(1.4, 1.25, 0.95) * 2.5) * uK; }`;
    const FS_SKY = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform vec3 uR, uU, uF; uniform vec2 uTan;
${SKY}
void main() {
  vec3 d = normalize(uF + (v.x * 2.0 - 1.0) * uTan.x * uR + (v.y * 2.0 - 1.0) * uTan.y * uU);
  vec3 col = sky(d);
  vec2 q = vec2(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0))) * 160.0, c = floor(q);
  float hs = fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453);
  col += vec3(0.8, 0.85, 1.0) * step(0.997, hs) * smoothstep(0.05, 0.3, d.y) * (1.0 - smoothstep(0.0, 0.35, length(fract(q) - 0.5))) * 0.6 * (1.0 - uDawn);
  float ang = acos(clamp(dot(d, uSun), -1.0, 1.0));
  col += vec3(1.0, 0.92, 0.7) * uSunK * (exp(-ang * ang / 1.0e-4) * 40.0 + exp(-ang / 0.035) * 1.2 + exp(-ang / 0.22) * 0.18);
  o = vec4(col, 1.0);
}`;
    const PT = prog(VS_T, FS_T), PG = prog(VS_G, FS_G), PC = prog(VS_C, FS_POINT), PK = prog(VS_K, FS_POINT), PSK = prog(QV, FS_SKY);
    if (!PT || !PG || !PC || !PK || !PSK) return null;
    const vT = G.createVertexArray(); G.bindVertexArray(vT);
    G.bindBuffer(G.ARRAY_BUFFER, G.createBuffer()); G.bufferData(G.ARRAY_BUFFER, new Float32Array(cube), G.STATIC_DRAW);
    G.enableVertexAttribArray(0); G.vertexAttribPointer(0, 3, G.FLOAT, false, 24, 0); G.enableVertexAttribArray(1); G.vertexAttribPointer(1, 3, G.FLOAT, false, 24, 12);
    G.bindBuffer(G.ARRAY_BUFFER, G.createBuffer()); G.bufferData(G.ARRAY_BUFFER, new Float32Array(towers), G.STATIC_DRAW);
    G.enableVertexAttribArray(2); G.vertexAttribPointer(2, 4, G.FLOAT, false, 32, 0); G.vertexAttribDivisor(2, 1);
    G.enableVertexAttribArray(3); G.vertexAttribPointer(3, 4, G.FLOAT, false, 32, 16); G.vertexAttribDivisor(3, 1);
    const vG = G.createVertexArray(); G.bindVertexArray(vG);
    const GR = 300;
    G.bindBuffer(G.ARRAY_BUFFER, G.createBuffer()); G.bufferData(G.ARRAY_BUFFER, new Float32Array([-GR, 0, -GR, GR, 0, -GR, GR, 0, GR, -GR, 0, -GR, GR, 0, GR, -GR, 0, GR]), G.STATIC_DRAW);
    G.enableVertexAttribArray(0); G.vertexAttribPointer(0, 3, G.FLOAT, false, 12, 0);
    const vE = G.createVertexArray(); G.bindVertexArray(null);
    // the camera starts on the avenue x = 0, looking up it at the spark on the crossing, and only turns once it is above the towers
    const YAW = 0.55, SH = norm([-Math.sin(YAW) * Math.cos(0.2) - Math.cos(YAW) * Math.sin(0.2), 0, Math.cos(YAW) * Math.cos(0.2) - Math.sin(YAW) * Math.sin(0.2)]);
    const KEYS = [[0, 1.5, 0.3, 0, 0.06], [1.2, 4.0, 0.55, 0, 0.45], [2.6, 13, 1.8, 0, 4.2], [4.0, 20, 8, 0.25, 2.8], [5.3, 28, 10, YAW, 3.4], [6.5, 30, 9.8, YAW + 0.07, 3.6]];   // t, distance, height, turn, look-at height
    function path(t) {
      let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
      const k0 = KEYS[Math.max(0, i - 1)], k1 = KEYS[i], k2 = KEYS[i + 1], k3 = KEYS[Math.min(KEYS.length - 1, i + 2)], dt = k2[0] - k1[0];
      const u = clamp((t - k1[0]) / dt, 0, 1), u2 = u * u, u3 = u2 * u, out = [];
      for (let c = 1; c < 5; c++) {
        const m1 = (k2[c] - k0[c]) / (k2[0] - k0[0]) * dt, m2 = (k3[c] - k1[c]) / (k3[0] - k1[0]) * dt;
        out.push((2 * u3 - 3 * u2 + 1) * k1[c] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * k2[c] + (u3 - u2) * m2);
      }
      return out;
    }
    function view(t, asp) {
      const tall = asp < 0.9; let [rho, y, yaw, ay] = path(t);
      if (tall) { rho *= 1.35; y *= 1.1; }
      return camera([Math.sin(yaw) * rho, y, -Math.cos(yaw) * rho], [0, ay, 0], [0, 1, 0], tall ? 1.1 : 0.85, asp, 0.02, 700);
    }
    return {
      msaa: true, expo: 1.05, bloom: 0.8,
      draw(t, W, H) {
        const cam = view(t, W / H), uPx = H / (2 * cam.tanY), uR = 0.12 + 70 * Math.pow(clamp((t - 0.3) / 5.6, 0, 1), 2);
        const el = lerp(-0.05, 0.05, sm(4.0, 5.5, t)), sun = [SH[0] * Math.cos(el), Math.sin(el), SH[2] * Math.cos(el)], dawn = sm(3.4, 5.4, t), sk = sm(4.0, 4.8, t);
        const lightUp = (P) => { G.uniform3fv(P.u.uSun, sun); G.uniform1f(P.u.uDawn, dawn); G.uniform1f(P.u.uSunK, sk); };
        G.disable(G.DEPTH_TEST); G.disable(G.BLEND);
        G.useProgram(PSK.p); G.uniform3fv(PSK.u.uR, cam.R); G.uniform3fv(PSK.u.uU, cam.U); G.uniform3fv(PSK.u.uF, cam.F); G.uniform2f(PSK.u.uTan, cam.tanX, cam.tanY); lightUp(PSK);
        G.bindVertexArray(vE); G.drawArrays(G.TRIANGLES, 0, 3);
        G.enable(G.DEPTH_TEST); G.depthFunc(G.LEQUAL);
        G.useProgram(PG.p); G.uniformMatrix4fv(PG.u.uVP, false, cam.VP); G.uniform3fv(PG.u.uEye, cam.eye); G.uniform1f(PG.u.uR, uR); lightUp(PG);
        G.bindVertexArray(vG); G.drawArrays(G.TRIANGLES, 0, 6);
        G.useProgram(PT.p); G.uniformMatrix4fv(PT.u.uVP, false, cam.VP); G.uniform3fv(PT.u.uEye, cam.eye); G.uniform1f(PT.u.uR, uR); lightUp(PT);
        G.bindVertexArray(vT); G.drawArraysInstanced(G.TRIANGLES, 0, 30, NT);
        G.enable(G.BLEND); G.blendFunc(G.ONE, G.ONE); G.depthMask(false);
        G.useProgram(PC.p); G.uniformMatrix4fv(PC.u.uVP, false, cam.VP); G.uniform1f(PC.u.uR, uR); G.uniform1f(PC.u.uT, t); G.uniform1f(PC.u.uPx, uPx);
        G.bindVertexArray(vE); G.drawArrays(G.POINTS, 0, 7000);
        G.disable(G.DEPTH_TEST);
        G.useProgram(PK.p); G.uniformMatrix4fv(PK.u.uVP, false, cam.VP); G.uniform1f(PK.u.uPx, uPx); G.uniform1f(PK.u.uK, sm(0, 0.25, t) * (1 - 0.85 * sm(1.4, 3.0, t)));
        G.drawArrays(G.POINTS, 0, 2);
        G.depthMask(true); G.disable(G.BLEND); G.bindVertexArray(null);
        return { sun: screen(cam, add(cam.eye, sun, 50)) };
      }
    };
  }

  /* ================= running ================= */
  function start() {
    if (started || ended) return; started = true;
    try { sessionStorage.setItem(SUBJ + '.intro', '1'); } catch (e) {}
    const cv = document.getElementById('ebIntroGL'), sky = document.getElementById('ebIntroSky'), cap = document.getElementById('ebIntroCap');
    el.dataset.subject = SUBJ;
    el.addEventListener('pointerdown', () => finish(true));
    // the film ends in the page's own background: Economics dissolves into its navy hero, Business floods into its paper
    // (read late, once, so the page's theme has been applied by then)
    const FLOOD = SUBJ === 'business';
    let pageRGB = [0.93, 0.945, 0.91], adopted = false;
    function adopt() {
      adopted = true;
      const bg = getComputedStyle((!FLOOD && (document.querySelector('#start .hero') || document.querySelector('.hero'))) || document.body);
      for (const k of ['backgroundColor', 'backgroundImage', 'backgroundSize', 'backgroundPosition', 'backgroundRepeat']) sky.style[k] = bg[k];
      const rgba = (getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || []).map(Number);
      if (rgba.length >= 3 && (rgba.length < 4 || rgba[3] > 0.5)) pageRGB = rgba.slice(0, 3).map((x) => x / 255);
    }
    if (!FREEZE) addEventListener('keydown', onKey, true);
    try { gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
    if (!gl) { finish(true); return; }
    cv.addEventListener('webglcontextlost', () => finish(true));
    const G = gl;
    const prog = (vs, fs) => {
      const sh = (t, s) => { const o = G.createShader(t); G.shaderSource(o, s); G.compileShader(o); if (!G.getShaderParameter(o, G.COMPILE_STATUS)) { console.warn('[intro] shader', G.getShaderInfoLog(o)); return null; } return o; };
      const a = sh(G.VERTEX_SHADER, vs), b = sh(G.FRAGMENT_SHADER, fs); if (!a || !b) return null;
      const p = G.createProgram(); G.attachShader(p, a); G.attachShader(p, b); G.linkProgram(p);
      if (!G.getProgramParameter(p, G.LINK_STATUS)) { console.warn('[intro] link', G.getProgramInfoLog(p)); return null; }
      const u = {}, n = G.getProgramParameter(p, G.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const f = G.getActiveUniform(p, i); u[f.name] = G.getUniformLocation(p, f.name); }
      return { p, u };
    };
    const scene = SUBJ === 'economics' ? economics(G, prog) : business(G, prog);
    const PD = prog(QV, DOWN), PUp = prog(QV, UP), PCo = prog(QV, COMP);
    if (!scene || !PD || !PUp || !PCo) { finish(true); return; }
    el.classList.add('on');
    const hasF = !!G.getExtension('EXT_color_buffer_float'), IF = hasF ? G.RGBA16F : G.RGBA8, TY = hasF ? G.HALF_FLOAT : G.UNSIGNED_BYTE;
    const samples = scene.msaa && !window.__ebNoMSAA ? Math.min(4, G.getParameter(G.MAX_SAMPLES) || 0) : 0;
    let W = 0, H = 0, scale = 1, fb = null, rb = [], rt = null, lv = [];
    const target = (w, h) => {
      const t = G.createTexture(); G.bindTexture(G.TEXTURE_2D, t);
      for (const [k, v] of [[G.TEXTURE_MIN_FILTER, G.LINEAR], [G.TEXTURE_MAG_FILTER, G.LINEAR], [G.TEXTURE_WRAP_S, G.CLAMP_TO_EDGE], [G.TEXTURE_WRAP_T, G.CLAMP_TO_EDGE]]) G.texParameteri(G.TEXTURE_2D, k, v);
      G.texImage2D(G.TEXTURE_2D, 0, IF, w, h, 0, G.RGBA, TY, null);
      const f = G.createFramebuffer(); G.bindFramebuffer(G.FRAMEBUFFER, f); G.framebufferTexture2D(G.FRAMEBUFFER, G.COLOR_ATTACHMENT0, G.TEXTURE_2D, t, 0);
      return { t, f, w, h };
    };
    function targets() {
      [rt, ...lv.flatMap((l) => [l.d, l.u])].forEach((x) => { if (x) { G.deleteTexture(x.t); G.deleteFramebuffer(x.f); } });
      if (fb) G.deleteFramebuffer(fb); rb.forEach((r) => G.deleteRenderbuffer(r)); rb = [];
      fb = G.createFramebuffer(); G.bindFramebuffer(G.FRAMEBUFFER, fb);
      const c = G.createRenderbuffer(); G.bindRenderbuffer(G.RENDERBUFFER, c);
      if (samples) G.renderbufferStorageMultisample(G.RENDERBUFFER, samples, IF, W, H); else G.renderbufferStorage(G.RENDERBUFFER, IF, W, H);
      G.framebufferRenderbuffer(G.FRAMEBUFFER, G.COLOR_ATTACHMENT0, G.RENDERBUFFER, c);
      const d = G.createRenderbuffer(); G.bindRenderbuffer(G.RENDERBUFFER, d);
      if (samples) G.renderbufferStorageMultisample(G.RENDERBUFFER, samples, G.DEPTH_COMPONENT24, W, H); else G.renderbufferStorage(G.RENDERBUFFER, G.DEPTH_COMPONENT24, W, H);
      G.framebufferRenderbuffer(G.FRAMEBUFFER, G.DEPTH_ATTACHMENT, G.RENDERBUFFER, d); rb = [c, d];
      const ok = G.checkFramebufferStatus(G.FRAMEBUFFER) === G.FRAMEBUFFER_COMPLETE;
      rt = target(W, H); lv = [];
      let w = W, h = H; for (let i = 0; i < 4; i++) { w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); lv.push({ d: target(w, h), u: target(w, h) }); }
      G.bindFramebuffer(G.FRAMEBUFFER, null);
      return ok;
    }
    function resize() {
      const cw = cv.clientWidth || innerWidth, ch = cv.clientHeight || innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / Math.max(1, cw * ch))) * scale;
      const nw = Math.max(2, Math.round(cw * dpr)), nh = Math.max(2, Math.round(ch * dpr));
      if (nw === W && nh === H) return true;
      W = cv.width = nw; H = cv.height = nh;
      return targets();
    }
    if (!resize()) { finish(true); return; }
    onResize = resize; addEventListener('resize', resize);
    const vE = G.createVertexArray();
    let capOn = -1;
    function caption(t) {
      let i = -1; CAPS.forEach((c, k) => { if (t >= c[0] && t < c[1]) i = k; });
      if (i === capOn) return; capOn = i; cap.classList.remove('on');
      if (i < 0) return;
      cap.querySelector('b').textContent = CAPS[i][2]; cap.querySelector('span').textContent = CAPS[i][3];
      cap.classList.toggle('title', i === CAPS.length - 1); void cap.offsetWidth; cap.classList.add('on');
    }
    function render(t) {
      G.bindFramebuffer(G.FRAMEBUFFER, fb); G.viewport(0, 0, W, H);
      G.clearColor(0, 0, 0, 1); G.clearDepth(1); G.clear(G.COLOR_BUFFER_BIT | G.DEPTH_BUFFER_BIT);
      if (!adopted && t > 4.6) adopt();
      const info = scene.draw(t, W, H) || {}, su = (info.sun || [0.78, 0.8]).map((x) => clamp(x, -0.3, 1.3)), flood = FLOOD ? sm(5.0, 5.85, t) : 0;
      G.disable(G.DEPTH_TEST); G.disable(G.BLEND);
      G.bindFramebuffer(G.READ_FRAMEBUFFER, fb); G.bindFramebuffer(G.DRAW_FRAMEBUFFER, rt.f);
      G.blitFramebuffer(0, 0, W, H, 0, 0, W, H, G.COLOR_BUFFER_BIT, G.NEAREST);
      G.bindVertexArray(vE);
      let src = rt; G.useProgram(PD.p);
      lv.forEach((l, i) => { G.bindFramebuffer(G.FRAMEBUFFER, l.d.f); G.viewport(0, 0, l.d.w, l.d.h); G.activeTexture(G.TEXTURE0); G.bindTexture(G.TEXTURE_2D, src.t); G.uniform1i(PD.u.uT, 0); G.uniform2f(PD.u.uTx, 1 / src.w, 1 / src.h); G.uniform1f(PD.u.uKnee, i ? 0 : 0.35); G.drawArrays(G.TRIANGLES, 0, 3); src = l.d; });
      G.useProgram(PUp.p);
      for (let i = lv.length - 2; i >= 0; i--) {
        const lo = i === lv.length - 2 ? lv[i + 1].d : lv[i + 1].u, dst = lv[i].u;
        G.bindFramebuffer(G.FRAMEBUFFER, dst.f); G.viewport(0, 0, dst.w, dst.h);
        G.activeTexture(G.TEXTURE0); G.bindTexture(G.TEXTURE_2D, lo.t); G.uniform1i(PUp.u.uT, 0);
        G.activeTexture(G.TEXTURE1); G.bindTexture(G.TEXTURE_2D, lv[i].d.t); G.uniform1i(PUp.u.uAdd, 1);
        G.uniform2f(PUp.u.uTx, 1 / lo.w, 1 / lo.h); G.drawArrays(G.TRIANGLES, 0, 3);
      }
      G.bindFramebuffer(G.FRAMEBUFFER, null); G.viewport(0, 0, W, H); G.useProgram(PCo.p);
      G.activeTexture(G.TEXTURE0); G.bindTexture(G.TEXTURE_2D, rt.t); G.uniform1i(PCo.u.uS, 0);
      G.activeTexture(G.TEXTURE1); G.bindTexture(G.TEXTURE_2D, lv[0].u.t); G.uniform1i(PCo.u.uBl, 1); G.activeTexture(G.TEXTURE0);
      G.uniform1f(PCo.u.uExpo, scene.expo * (hasF ? 1 : 0.85)); G.uniform1f(PCo.u.uBloom, scene.bloom); G.uniform1f(PCo.u.uFade, sm(0, 0.4, t)); G.uniform1f(PCo.u.uFlood, flood); G.uniform2f(PCo.u.uSunUV, su[0], su[1]); G.uniform3fv(PCo.u.uPage, pageRGB); G.uniform1f(PCo.u.uSeed, (t * 37) % 100); G.uniform2f(PCo.u.uRes, W, H);
      G.drawArrays(G.TRIANGLES, 0, 3); G.bindVertexArray(null);
      caption(t);
      if (FLOOD) {
        const covered = clamp((flood * 2.8 - 0.3 - Math.hypot((0.14 - su[0]) * W / H, 0.17 - su[1])) / 0.5, 0, 1), day = sm(END - 0.2, END - 0.04, t);
        sky.style.opacity = String(day); cv.style.opacity = String(1 - day); el.style.setProperty('--shade', String(1 - covered)); cap.classList.toggle('day', covered > 0.5);
      } else { sky.style.opacity = String(sm(5.1, 5.25, t)); cv.style.opacity = String(1 - sm(5.25, 5.85, t)); }
    }
    let t = 0, last = -1, frames = 0, sum = 0, cut = false;
    function loop() {
      if (ended) return;
      raf = requestAnimationFrame(loop);
      const now = performance.now(), dt = last < 0 ? 0 : now - last; last = now;
      if (!FREEZE) t += typeof window.__introDT === 'number' ? window.__introDT : Math.min(dt, 50) / 1000;
      const tt = FREEZE ? (typeof window.__introT === 'number' ? window.__introT : +FREEZE[1]) : t;
      render(Math.min(tt, END)); if (FREEZE) window.__introDrawn = tt;
      if (!FREEZE && t >= END) { finish(false); return; }
      if (!FREEZE && !cut && typeof window.__introDT !== 'number') { frames++; if (frames > 8 && frames <= 38) sum += dt; if (frames === 38) { cut = true; if (sum / 30 > 28) { scale = 0.7; resize(); } } }
    }
    raf = requestAnimationFrame(loop);
  }

  // start when the page is ready, as Biology's film does (or now, if it already is)
  const loader = document.getElementById('science-loading');
  const go = () => { try { start(); } catch (e) { console.warn('[intro]', e); finish(true); } };
  if (FREEZE || !loader || loader.hidden) go(); else addEventListener('fresh-science-ready', go, { once: true });
})();
