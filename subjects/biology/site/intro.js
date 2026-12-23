/* Fresh Biology: the entrance film, about nine seconds, drawn as a molecular animation.
   Shot 1  DNA, atom by atom: a double helix that turns, flexes and trembles with heat. The bases are coloured by
           letter, so every A sits opposite a T and every C opposite a G.
   Shot 2  a replication fork: a ring-shaped helicase unzips the helix, a polymerase on each side builds the new strand
           from free nucleotides, and a sliding clamp holds each polymerase on. Old strands have blue backbones and
           new strands gold, so each copy is one old strand and one new strand.
   Shot 3  the camera pulls back about a hundredfold: DNA wound on histone spools (nucleosomes), the chromatin they
           make, then a whole chromosome of two identical sister chromatids joined at the centromere.
   Shot 4  the title, and the home page's light comes up.

   Scale. Units are angstroms (0.1 nm). The bases use the standard base geometry of Olson et al. (2001), so bond
   lengths and the Watson-Crick hydrogen bonds (2.9-3.1 A) are real; the sugar-phosphate backbone is built to B-DNA
   proportions (phosphorus about 9 A from the axis, 3.38 A and 34.3 degrees per base pair, a narrow minor groove and a
   wide major one). A nucleosome is 147 base pairs wound 1.65 times round a histone octamer; a chromatid is about
   0.7 um wide. The proteins are lumpy stand-ins of about the right size, not real structures, and the speed and
   order of events are not real either (DNA is copied long before the chromosome condenses).

   Drawing. Every atom (further out, every protein lump or chromatin blob) is a sphere written into a depth buffer, so
   spheres that overlap meet in true curves. Then: ambient occlusion darkens the crevices, a warm key light, a cool
   fill and a blue rim light shade the surfaces, out-of-focus depth is blurred, bright parts glow, and a little grain
   and vignette finish the frame. It needs WebGL 2; without it, the page simply opens. It lowers its own resolution
   if frames run slow. Click, tap or press a key to skip. It does not play for people who ask for reduced motion. */
window.addEventListener('fresh-science-ready', () => {
  'use strict';
  const root = document.documentElement, el = document.getElementById('intro');
  const I = (window.BioIntro = { playing: root.classList.contains('intro'), done: false });
  let ended = false;
  function finish(fast) {
    if (ended) return; ended = true; I.landed = true;
    el.style.transition = `opacity ${fast ? 0.18 : 0.5}s ease`; el.style.opacity = '0'; el.style.pointerEvents = 'none';
    setTimeout(() => { root.classList.remove('intro'); el.remove(); I.playing = false; I.done = true; window.dispatchEvent(new Event('bio-intro-done')); }, fast ? 200 : 520);
  }
  if (!I.playing || !el) { if (el) el.remove(); root.classList.remove('intro'); I.playing = false; I.done = true; return; }
  try { sessionStorage.setItem('bio.intro', '1'); } catch (e) { }
  const cv = document.getElementById('introGL'), sky = document.getElementById('introSky'), flash = document.getElementById('introFlash'), cap = document.getElementById('introCap');
  let gl = null;
  try { gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
  if (!gl) { finish(true); return; }
  cv.addEventListener('webglcontextlost', () => finish(true));
  el.classList.add('mol');

  /* =====================================================================================================
     the renderer
     ===================================================================================================== */
  const GEO_VS = `#version 300 es
layout(location = 0) in vec3 aP; layout(location = 1) in float aR; layout(location = 2) in vec3 aC; layout(location = 3) in float aA;
uniform mat4 uView, uModel; uniform float uF, uAsp, uH, uNear, uPA, uPB, uScale, uAlpha, uMaxPt;
out vec3 vC; out vec3 vCen; out float vRad;
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec4 v = uView * (uModel * vec4(aP, 1.0));
  float r = aR * uScale * length(uModel[0].xyz), d = -v.z;
  vC = aC; vCen = v.xyz; vRad = r;
  if (d < uNear || r <= 0.0 || hash(aP) > aA * uAlpha) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  gl_Position = vec4(v.x * uF / uAsp, v.y * uF, uPA * v.z + uPB, d);
  gl_PointSize = min(r * uF * uH / d, uMaxPt);
}`;
  const GEO_FS = `#version 300 es
precision highp float;
in vec3 vC; in vec3 vCen; in float vRad; uniform float uPA, uPB;
layout(location = 0) out vec4 oAlb; layout(location = 1) out vec4 oNrm;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0; q.y = -q.y;
  float r2 = dot(q, q); if (r2 > 1.0) discard;
  vec3 n = vec3(q, sqrt(1.0 - r2));
  float z = vCen.z + n.z * vRad;
  gl_FragDepth = ((uPA * z + uPB) / -z) * 0.5 + 0.5;
  oAlb = vec4(vC, 1.0); oNrm = vec4(n * 0.5 + 0.5, 1.0);
}`;
  const QUAD_VS = `#version 300 es
out vec2 vUv;
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); vUv = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
  const COMMON = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform float uF, uAsp, uPA, uPB;
float viewZ(float d) { return -uPB / ((d * 2.0 - 1.0) + uPA); }
vec3 viewPos(vec2 uv, float d) { float z = viewZ(d); return vec3((uv.x * 2.0 - 1.0) * uAsp * -z / uF, (uv.y * 2.0 - 1.0) * -z / uF, z); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
`;
  const AO_FS = COMMON + `
uniform sampler2D tDep, tNrm; uniform vec3 uK[14]; uniform float uRad;
void main() {
  float d = texture(tDep, vUv).r; if (d >= 1.0) { o = vec4(1.0); return; }
  vec3 P = viewPos(vUv, d), N = normalize(texture(tNrm, vUv).xyz * 2.0 - 1.0);
  float a = hash2(gl_FragCoord.xy) * 6.2831853; vec3 rv = vec3(cos(a), sin(a), 0.3);
  vec3 T = normalize(rv - N * dot(rv, N)), B = cross(N, T);
  float occ = 0.0;
  for (int i = 0; i < 14; i++) {
    vec3 s = P + (T * uK[i].x + B * uK[i].y + N * uK[i].z) * uRad;
    vec2 su = vec2(s.x * uF / (uAsp * -s.z), s.y * uF / -s.z) * 0.5 + 0.5;
    float sz = viewZ(texture(tDep, clamp(su, 0.001, 0.999)).r);
    float range = smoothstep(0.0, 1.0, uRad / max(abs(P.z - sz), 1e-4));
    occ += (sz >= s.z + uRad * 0.03 ? 1.0 : 0.0) * range;
  }
  o = vec4(vec3(1.0 - occ / 14.0), 1.0);
}`;
  const LIGHT_FS = COMMON + `
uniform sampler2D tAlb, tNrm, tDep, tAO; uniform vec2 uAoTx; uniform float uFogN, uFogF;
uniform vec3 uFogC, uBg0, uBg1, uKey, uFill, uRim;
void main() {
  float d = texture(tDep, vUv).r;
  vec2 cuv = vUv - 0.5; cuv.x *= uAsp;
  vec3 bg = mix(uBg0, uBg1, smoothstep(0.0, 0.95, length(cuv)));
  if (d >= 1.0) { o = vec4(bg, 1.0); return; }
  vec3 alb = texture(tAlb, vUv).rgb, N = normalize(texture(tNrm, vUv).xyz * 2.0 - 1.0), P = viewPos(vUv, d), V = normalize(-P);
  float ao = 0.25 * (texture(tAO, vUv + uAoTx * vec2(-0.8, -0.8)).r + texture(tAO, vUv + uAoTx * vec2(0.8, -0.8)).r + texture(tAO, vUv + uAoTx * vec2(-0.8, 0.8)).r + texture(tAO, vUv + uAoTx * vec2(0.8, 0.8)).r);
  ao = ao * ao * (3.0 - 2.0 * ao);
  vec3 L1 = normalize(vec3(-0.55, 0.62, 0.56)), L2 = normalize(vec3(0.7, -0.35, 0.5));
  float d1 = max((dot(N, L1) + 0.3) / 1.3, 0.0), d2 = max(dot(N, L2), 0.0);
  float sp = pow(max(dot(N, normalize(L1 + V)), 0.0), 60.0), fr = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 col = alb * (0.1 + d1 * uKey + d2 * uFill) * ao + uKey * sp * 0.5 * ao + uRim * fr * (0.3 + 0.7 * ao) * (0.55 + 0.45 * alb);
  col += alb * alb * 0.06 * (1.0 - fr);
  float f = smoothstep(uFogN, uFogF, -P.z);
  o = vec4(mix(col, uFogC, f * 0.9), 1.0);
}`;
  const BRIGHT_FS = COMMON + `
uniform sampler2D tLit; uniform vec2 uTx;
void main() {
  vec3 c = 0.25 * (texture(tLit, vUv + uTx * vec2(-1.0, -1.0)).rgb + texture(tLit, vUv + uTx * vec2(1.0, -1.0)).rgb + texture(tLit, vUv + uTx * vec2(-1.0, 1.0)).rgb + texture(tLit, vUv + uTx * vec2(1.0, 1.0)).rgb);
  o = vec4(max(c - 0.58, 0.0) * 1.7, 1.0);
}`;
  const BLUR_FS = COMMON + `
uniform sampler2D tSrc; uniform vec2 uDir;
void main() {
  vec3 c = texture(tSrc, vUv).rgb * 0.227;
  c += (texture(tSrc, vUv + uDir * 1.385).rgb + texture(tSrc, vUv - uDir * 1.385).rgb) * 0.316;
  c += (texture(tSrc, vUv + uDir * 3.231).rgb + texture(tSrc, vUv - uDir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`;
  const FINAL_FS = COMMON + `
uniform sampler2D tLit, tDep, tBloom; uniform vec2 uRes; uniform float uFocus, uAp, uMaxCoc, uFade, uTime, uBloomK;
float coc(float d) { float z = -viewZ(d); return clamp(uAp * abs(z - uFocus) / z * uRes.y, 0.0, uMaxCoc); }
void main() {
  float c0 = coc(texture(tDep, vUv).r);
  vec3 acc = texture(tLit, vUv).rgb; float ws = 1.0;
  if (c0 > 0.7) {
    for (int i = 0; i < 24; i++) {
      float r = sqrt((float(i) + 0.5) / 24.0), a = float(i) * 2.39996 + hash2(gl_FragCoord.xy) * 0.6;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * r * c0 / uRes;
      float w = smoothstep(0.0, 1.0, coc(texture(tDep, uv).r) - r * c0 + 1.0);
      acc += texture(tLit, uv).rgb * w; ws += w;
    }
  }
  vec3 col = acc / ws + texture(tBloom, vUv).rgb * uBloomK;
  col = (1.0 - exp(-1.6 * col)) / (1.0 - exp(-1.6));
  float l = dot(col, vec3(0.299, 0.587, 0.114)); col = max(mix(vec3(l), col, 1.1), 0.0);
  vec2 cuv = (vUv - 0.5) * vec2(uAsp, 1.0);
  col *= 1.0 - 0.42 * smoothstep(0.35, 1.15, length(cuv));
  col += (hash2(gl_FragCoord.xy + fract(uTime * 7.31) * 113.0) - 0.5) * 0.028;
  o = vec4(col * uFade, 1.0);
}`;
  function shader(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn('intro shader', gl.getShaderInfoLog(s)); return null; } return s; }
  function program(vs, fs) {
    const v = shader(gl.VERTEX_SHADER, vs), f = shader(gl.FRAGMENT_SHADER, fs); if (!v || !f) return null;
    const p = gl.createProgram(); gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn('intro program', gl.getProgramInfoLog(p)); return null; }
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  }
  const PG = program(GEO_VS, GEO_FS), PAO = program(QUAD_VS, AO_FS), PL = program(QUAD_VS, LIGHT_FS), PBR = program(QUAD_VS, BRIGHT_FS), PBL = program(QUAD_VS, BLUR_FS), PF = program(QUAD_VS, FINAL_FS);
  if (!PG || !PAO || !PL || !PBR || !PBL || !PF) { finish(true); return; }
  const quad = gl.createVertexArray();
  const maxPt = (gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE) || [1, 64])[1];

  // render targets, rebuilt when the size changes
  let T = null;
  function tex(w, h, ifmt, fmt, type, filt) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; }
  function fbo(cols, dep) {
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    cols.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0));
    if (dep) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, dep, 0);
    gl.drawBuffers(cols.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
    return gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE ? f : null;
  }
  function targets(W, H) {
    if (T) { T.tx.forEach(t => gl.deleteTexture(t)); T.fb.forEach(f => gl.deleteFramebuffer(f)); }
    const W2 = Math.max(1, W >> 1), H2 = Math.max(1, H >> 1), W4 = Math.max(1, W >> 2), H4 = Math.max(1, H >> 2), L = gl.LINEAR, Nn = gl.NEAREST;
    const alb = tex(W, H, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, Nn), nrm = tex(W, H, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, Nn), dep = tex(W, H, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, Nn);
    const ao = tex(W2, H2, gl.R8, gl.RED, gl.UNSIGNED_BYTE, L), lit = tex(W, H, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, L), b1 = tex(W4, H4, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, L), b2 = tex(W4, H4, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, L);
    const gF = fbo([alb, nrm], dep), aoF = fbo([ao]), litF = fbo([lit]), b1F = fbo([b1]), b2F = fbo([b2]);
    T = { W, H, W2, H2, W4, H4, alb, nrm, dep, ao, lit, b1, b2, gF, aoF, litF, b1F, b2F, tx: [alb, nrm, dep, ao, lit, b1, b2], fb: [gF, aoF, litF, b1F, b2F].filter(Boolean) };
    return !!(gF && aoF && litF && b1F && b2F);
  }

  /* ---------- small tools ---------- */
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), sm = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }, lerp = (a, b, u) => a + (b - a) * u;
  const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const ID = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  // a model matrix: scale s, turn by angle about the unit axis (ax, ay, az), then move to (tx, ty, tz)
  function M(tx, ty, tz, ax, ay, az, ang, s) {
    const c = Math.cos(ang), n = Math.sin(ang), C = 1 - c, m = new Float32Array(16);
    m[0] = (c + ax * ax * C) * s; m[1] = (ay * ax * C + az * n) * s; m[2] = (az * ax * C - ay * n) * s;
    m[4] = (ax * ay * C - az * n) * s; m[5] = (c + ay * ay * C) * s; m[6] = (az * ay * C + ax * n) * s;
    m[8] = (ax * az * C + ay * n) * s; m[9] = (ay * az * C - ax * n) * s; m[10] = (c + az * az * C) * s;
    m[12] = tx; m[13] = ty; m[14] = tz; m[15] = 1; return m;
  }
  function mul(a, b) { const m = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) m[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return m; }
  const rnd = rng(610), small = Math.min(innerWidth, innerHeight) < 700, Q = small ? 0.6 : 1;

  // the ambient-occlusion kernel: points in a hemisphere, more of them close in
  const KER = new Float32Array(42);
  { const r = rng(7); for (let i = 0; i < 14; i++) { let x, y, z; do { x = r() * 2 - 1; y = r() * 2 - 1; z = r(); } while (x * x + y * y + z * z > 1 || z < 0.15); const s = 0.12 + 0.88 * Math.pow((i + 1) / 14, 2); KER[i * 3] = x * s; KER[i * 3 + 1] = y * s; KER[i * 3 + 2] = z * s; } }

  // sphere buffers: [x, y, z, r, red, green, blue, alpha] per sphere
  function vao(data, dynamic) {
    const v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, dynamic ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 32, 16);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 32, 28);
    gl.bindVertexArray(null);
    return { v, b, n: data.length / 8 };
  }
  const pack = list => { const d = new Float32Array(list.length * 8); list.forEach((p, i) => { d.set([p[0], p[1], p[2], p[3], p[4], p[5], p[6], 1], i * 8); }); return d; };
  const MAXD = 16000, DYN = new Float32Array(MAXD * 8), dyn = vao(DYN, true);
  let nd = 0;
  function add(x, y, z, r, cr, cg, cb) { if (nd >= MAXD || r <= 0) return; const o = nd * 8; DYN[o] = x; DYN[o + 1] = y; DYN[o + 2] = z; DYN[o + 3] = r; DYN[o + 4] = cr; DYN[o + 5] = cg; DYN[o + 6] = cb; DYN[o + 7] = 1; nd++; }

  /* =====================================================================================================
     the molecules
     ===================================================================================================== */
  const R_EL = { C: 1.7, N: 1.55, O: 1.52, P: 1.8 };
  const DEG = Math.PI / 180, OMEGA = 2 * Math.PI / 10.5, RISE = 3.38;
  // bases in the standard base-pair frame (Olson et al. 2001): x towards the major groove, y towards strand 1's C1'
  const BASEAT = {
    A: [['N', -1.291, 4.498], ['C', 0.024, 4.897], ['N', 0.877, 3.902], ['C', 0.071, 2.771], ['C', 0.369, 1.398], ['N', 1.611, 0.909], ['N', -0.668, 0.532], ['C', -1.912, 1.023], ['N', -2.32, 2.29], ['C', -1.267, 3.124]],
    G: [['N', -1.289, 4.551], ['C', 0.023, 4.962], ['N', 0.87, 3.969], ['C', 0.071, 2.833], ['C', 0.424, 1.46], ['O', 1.554, 0.955], ['N', -0.7, 0.641], ['C', -1.999, 1.087], ['N', -2.949, 0.139], ['N', -2.342, 2.364], ['C', -1.265, 3.177]],
    T: [['N', -1.284, 4.5], ['C', -1.462, 3.135], ['O', -2.562, 2.608], ['N', -0.298, 2.407], ['C', 0.994, 2.897], ['O', 1.944, 2.119], ['C', 1.106, 4.338], ['C', 2.466, 4.961], ['C', -0.024, 5.057]],
    C: [['N', -1.285, 4.542], ['C', -1.472, 3.158], ['O', -2.628, 2.709], ['N', -0.391, 2.344], ['C', 0.837, 2.868], ['N', 1.875, 2.027], ['C', 1.056, 4.275], ['C', -0.023, 5.068]]
  };
  const COMPL = { A: 'T', T: 'A', G: 'C', C: 'G' };
  // the sugar-phosphate backbone of strand 1: [element, degrees from C1' round the axis, height, distance from axis]
  const PHI_C = Math.atan2(5.346, -2.479);
  const BB = [['C', 0, 0, 5.893], ['O', 8, 0.7, 6.4], ['C', 8, 1.6, 7.7], ['C', 1, 0.7, 8.2], ['C', -2, -0.4, 7.2], ['O', -4, -0.5, 8.7],
    ['C', 12, 2.4, 8.2], ['O', 19, 2.9, 8.7], ['P', 24, 2.1, 8.9], ['O', 26, 3.2, 10.0], ['O', 31, 1.4, 9.8]];
  // one base pair: [x, y, z, radius, part, element]; parts 0 and 1 are the backbones of strands 1 and 2, 2 and 3 their
  // bases. Strand 2 is strand 1 turned half a turn about the x axis (the pair's two-fold axis).
  function pairAtoms(b) {
    const out = [];
    for (const [e, dp, dz, r] of BB) { const ph = PHI_C + dp * DEG; out.push([r * Math.cos(ph), r * Math.sin(ph), dz, R_EL[e], 0, e], [r * Math.cos(ph), -r * Math.sin(ph), -dz, R_EL[e], 1, e]); }
    for (const [e, x, y] of BASEAT[b]) out.push([x, y, 0, R_EL[e], 2, e]);
    for (const [e, x, y] of BASEAT[COMPL[b]]) out.push([x, -y, 0, R_EL[e], 3, e]);
    return out;
  }
  const BASECOL = { A: [0.1, 0.72, 0.6], T: [0.97, 0.42, 0.33], G: [0.55, 0.44, 0.97], C: [0.99, 0.71, 0.22] };
  const OLD = { C: [0.42, 0.59, 0.88], O: [0.56, 0.72, 0.97], P: [0.8, 0.88, 1.0], N: [0.45, 0.6, 0.9] };
  const NEW = { C: [0.9, 0.66, 0.3], O: [0.98, 0.79, 0.44], P: [1.0, 0.9, 0.62], N: [0.9, 0.68, 0.36] };
  const elTone = e => e === 'N' ? 0.84 : e === 'O' ? 1.12 : 1;

  // every atom of a 121 base-pair stretch, kept in typed arrays and placed fresh each frame
  const NBP = 60, SEQ = [];
  for (let i = 0; i <= 2 * NBP; i++) SEQ.push('ATGC'[Math.floor(rnd() * 4)]);
  const tmpA = [];
  for (let i = -NBP; i <= NBP; i++) { const L = SEQ[i + NBP]; for (const a of pairAtoms(L)) tmpA.push([i, L, a]); }
  const DN = tmpA.length, DI = new Int16Array(DN), DS = new Uint8Array(DN), DX = new Float32Array(DN), DY = new Float32Array(DN), DZ = new Float32Array(DN), DR = new Float32Array(DN), DK = new Float32Array(DN), DCO = new Float32Array(DN * 3), DCN = new Float32Array(DN * 3);
  tmpA.forEach(([i, L, a], k) => {
    DI[k] = i; DS[k] = a[4] & 1; DX[k] = a[0]; DY[k] = a[1]; DZ[k] = a[2]; DR[k] = a[3] * 0.97; DK[k] = rnd() * 50;
    const v = 0.9 + 0.2 * rnd();
    let co, cn;
    if (a[4] >= 2) { const b = BASECOL[a[4] === 2 ? L : COMPL[L]], t = elTone(a[5]); co = cn = [b[0] * t, b[1] * t, b[2] * t]; }
    else { co = OLD[a[5]]; cn = NEW[a[5]]; }
    for (let j = 0; j < 3; j++) { DCO[k * 3 + j] = co[j] * v; DCN[k * 3 + j] = cn[j] * v; }
  });

  // a protein stand-in: the surface of a union of ellipsoid lobes, covered in atoms with a little roughness
  function lumps(lobes, spacing, rA, seed) {
    const r = rng(seed), out = [];
    lobes.forEach((L, li) => {
      const [cx, cy, cz, ax, ay, az, col] = L;
      const area = 4 * Math.PI * Math.pow((Math.pow(ax * ay, 1.6) + Math.pow(ax * az, 1.6) + Math.pow(ay * az, 1.6)) / 3, 1 / 1.6), n = Math.round(area / (spacing * spacing));
      for (let k = 0; k < n; k++) {
        const u = r() * 2 - 1, a = r() * 6.2832, s = Math.sqrt(1 - u * u), b = 1 + (r() - 0.5) * 0.18;
        const px = cx + ax * s * Math.cos(a) * b, py = cy + ay * u * b, pz = cz + az * s * Math.sin(a) * b;
        let inside = false;
        for (let j = 0; j < lobes.length && !inside; j++) { if (j === li) continue; const M2 = lobes[j]; if (((px - M2[0]) / M2[3]) ** 2 + ((py - M2[1]) / M2[4]) ** 2 + ((pz - M2[2]) / M2[5]) ** 2 < 0.9) inside = true; }
        if (inside) continue;
        const sh = 0.84 + 0.26 * r();
        out.push([px, py, pz, rA * (0.8 + 0.45 * r()), col[0] * sh, col[1] * sh, col[2] * sh]);
      }
    });
    return out;
  }
  const turnX = (list, a) => list.map(p => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a), p[3], p[4], p[5], p[6]]);
  // the replicative helicase: a ring of six subunits that closes round the DNA
  const HEL = [];
  for (let j = 0; j < 6; j++) { const col = j % 2 ? [0.56, 0.8, 0.68] : [0.68, 0.84, 0.6]; HEL.push(...turnX(lumps([[0, 25, 0, 15, 12, 13, col], [-14, 21, 0, 9, 9, 10, col], [8, 33, 5, 8, 7, 7, col]], 3.3, 2.3, 100 + j), j * Math.PI / 3)); }
  // a DNA polymerase, roughly a cupped hand (palm, fingers, thumb, proofreading domain) round the new double helix
  const POL = lumps([[0, 17, 0, 17, 13, 16, [0.82, 0.66, 0.74]], [13, 28, 6, 11, 9, 10, [0.88, 0.74, 0.64]], [-12, 27, -7, 11, 9, 10, [0.82, 0.66, 0.74]], [4, 3, 21, 12, 10, 11, [0.76, 0.6, 0.72]], [-6, 31, 15, 9, 8, 8, [0.88, 0.74, 0.64]]], 3.3, 2.4, 300);
  // the sliding clamp: a ring of six domains round the new double helix
  const CLAMP = [];
  for (let j = 0; j < 6; j++) CLAMP.push(...turnX(lumps([[0, 26, 0, 10, 8, 13, j % 2 ? [0.72, 0.68, 0.94] : [0.78, 0.72, 0.96]]], 3.3, 2.2, 400 + j), j * Math.PI / 3));
  // a free nucleotide (one strand's sugar, phosphate and base), one shape per letter
  const NUCL = {}; 'ATGC'.split('').forEach(L => { NUCL[L] = pairAtoms(L).filter(a => a[4] === 0 || a[4] === 2).map(a => { const c = a[4] === 2 ? BASECOL[L].map(v => v * elTone(a[5])) : NEW[a[5]]; return [a[0], a[1] - 4.5, a[2], a[3], c[0], c[1], c[2]]; }); });
  // the crowd: proteins of many shapes, which the depth of field turns into a soft, busy background
  const SOUPC = [[0.3, 0.46, 0.6], [0.34, 0.54, 0.54], [0.42, 0.42, 0.62], [0.5, 0.46, 0.52], [0.3, 0.5, 0.44], [0.55, 0.5, 0.42]];
  const SOUP = [];
  for (let i = 0, NS = Math.round(30 * Q); i < NS; i++) {
    const r = rng(900 + i), col = SOUPC[i % SOUPC.length], lob = [];
    for (let k = 0, nl = 1 + Math.floor(r() * 3); k < nl; k++) lob.push([(r() - 0.5) * 0.9, (r() - 0.5) * 0.9, (r() - 0.5) * 0.9, 0.45 + r() * 0.35, 0.4 + r() * 0.3, 0.45 + r() * 0.35, col]);
    const front = i % 8 === 0;
    SOUP.push({ g: vao(pack(lumps(lob, 0.16, 0.11, 950 + i))), x: r() * 2 - 1, y: r() * 2 - 1, z: front ? 0.3 + 0.18 * r() : -(0.9 + 2.6 * r()), s: front ? 0.05 + 0.03 * r() : 0.12 + 0.12 * r(), ax: norm([r() - 0.5, r() - 0.5, r() - 0.5]), w: (r() - 0.5) * 2.4, p: r() * 6.28, vx: (r() - 0.5) * 0.08, vy: (r() - 0.5) * 0.06 });
  }
  const hel = vao(pack(HEL)), pol = vao(pack(POL)), clampV = vao(pack(CLAMP)), nucl = {}; 'ATGC'.split('').forEach(L => nucl[L] = vao(pack(NUCL[L])));
  const FREE = []; for (let i = 0; i < 16; i++) FREE.push({ L: 'ATGC'[i % 4], side: i % 2 ? 1 : -1, a: rnd() * 6.28, r: 28 + rnd() * 30, h: (rnd() - 0.5) * 50, w: 1.5 + rnd() * 2.5, ax: norm([rnd() - 0.5, rnd() - 0.5, rnd() - 0.5]), sp: 2 + rnd() * 5 });

  /* ---------- shot 3: nucleosomes, chromatin and a chromosome (built once, in angstroms) ---------- */
  // each sister chromatid is a rod about 0.7 um wide, bent at the centromere; together they make the X
  function chromatid(side) {
    const P0 = [side * 7200, 20500], C0 = [side * 1900, -1200], P2 = [side * 8600, -23500], P1 = [2 * C0[0] - (P0[0] + P2[0]) / 2, 2 * C0[1] - (P0[1] + P2[1]) / 2];
    const at = v => [(1 - v) ** 2 * P0[0] + 2 * (1 - v) * v * P1[0] + v * v * P2[0], (1 - v) ** 2 * P0[1] + 2 * (1 - v) * v * P1[1] + v * v * P2[1], 0];
    const tan = v => norm([2 * (1 - v) * (P1[0] - P0[0]) + 2 * v * (P2[0] - P1[0]), 2 * (1 - v) * (P1[1] - P0[1]) + 2 * v * (P2[1] - P1[1]), 0]);
    const rad = v => 3500 * (1 - 0.5 * Math.exp(-(((v - 0.5) / 0.07) ** 2))) * (0.7 + 0.3 * sm(0, 0.08, v) * sm(1, 0.92, v));
    return { at, tan, rad };
  }
  const CL = chromatid(-1), CR = chromatid(1), CHR = [];
  [[CL, [0.3, 0.58, 0.88]], [CR, [0.34, 0.66, 0.82]]].forEach(([ch, col]) => {
    for (let k = 0, n = Math.round(1500 * Q); k < n; k++) {
      const v = rnd(), q = ch.at(v), t = ch.tan(v), n1 = norm(cross(t, [0, 0, 1])), n2 = cross(t, n1), r = ch.rad(v) * (0.55 + 0.45 * Math.sqrt(rnd())), a = rnd() * 6.2832, sh = 0.78 + 0.38 * rnd();
      CHR.push([q[0] + (n1[0] * Math.cos(a) + n2[0] * Math.sin(a)) * r, q[1] + (n1[1] * Math.cos(a) + n2[1] * Math.sin(a)) * r, (n1[2] * Math.cos(a) + n2[2] * Math.sin(a)) * r, 650 + 500 * rnd(), col[0] * sh, col[1] * sh, col[2] * sh]);
    }
  });
  const VP = 0.24, PQ = CL.at(VP), PT = [PQ[0], PQ[1], CL.rad(VP) + 200];
  // chromatin near that point: irregular chains of nucleosomes (lilac DNA, warm histone cores)
  const FIB = [];
  for (let k = 0, nc = Math.round(42 * Q); k < nc; k++) {
    let a = rnd() * 6.2832, d = Math.sqrt(rnd()) * 5400, x = PT[0] + Math.cos(a) * d, y = PT[1] + Math.sin(a) * d, z = PT[2] - 300 - rnd() * 1500, dir = norm([rnd() - 0.5, rnd() - 0.5, (rnd() - 0.5) * 0.6]);
    for (let s = 0; s < 64; s++) {
      dir = norm([dir[0] + (rnd() - 0.5) * 0.7, dir[1] + (rnd() - 0.5) * 0.7, dir[2] * 0.9 + (rnd() - 0.5) * 0.3]);
      x += dir[0] * 105; y += dir[1] * 105; z += dir[2] * 105;
      const warm = rnd() < 0.35, sh = 0.85 + 0.3 * rnd(), c = warm ? [0.95, 0.66, 0.5] : [0.56, 0.66, 0.94];
      FIB.push([x + (rnd() - 0.5) * 60, y + (rnd() - 0.5) * 60, z + (rnd() - 0.5) * 60, 52 + 14 * rnd(), c[0] * sh, c[1] * sh, c[2] * sh]);
    }
  }
  // beads on a string: each nucleosome is 147 base pairs wound 1.65 turns round a histone octamer (two each of H2A,
  // H2B, H3 and H4), joined to the next by linker DNA. DNA here is three spheres per base pair: two backbones, one base.
  const NUCS = [], NC = [PT[0], PT[1], PT[2] + 300];
  {
    const HCOL = [[0.98, 0.6, 0.36], [0.99, 0.78, 0.4], [0.95, 0.52, 0.47], [0.96, 0.7, 0.54]];   // H3, H4, H2A, H2B
    const dirc = norm([1, 0.22, 0.08]), side = norm(cross(dirc, [0, 0, 1]));
    let prev = null, bp = 0;
    const dnaBp = (p, T0, N0) => {                       // three spheres for one base pair, centred on p
      const B0 = cross(T0, N0), th = bp * OMEGA, L = SEQ[bp % SEQ.length], c1 = OLD.O, c2 = BASECOL[L];
      const at = (a, rr) => [p[0] + (N0[0] * Math.cos(a) + B0[0] * Math.sin(a)) * rr, p[1] + (N0[1] * Math.cos(a) + B0[1] * Math.sin(a)) * rr, p[2] + (N0[2] * Math.cos(a) + B0[2] * Math.sin(a)) * rr];
      const a1 = at(th, 8.4), a2 = at(th + 2.55, 8.4), a3 = at(th + 1.28, 3.2);
      NUCS.push([a1[0], a1[1], a1[2], 3.5, c1[0], c1[1], c1[2]], [a2[0], a2[1], a2[2], 3.5, c1[0] * 0.92, c1[1] * 0.92, c1[2] * 0.95], [a3[0], a3[1], a3[2], 3.3, c2[0] * 0.9, c2[1] * 0.9, c2[2] * 0.9]);
      bp++;
    };
    for (let j = -Math.round(6 * Q); j <= Math.round(6 * Q); j++) {
      const z0 = j % 2 ? 40 : -40, cx = NC[0] + dirc[0] * j * 175 + side[0] * z0, cy = NC[1] + dirc[1] * j * 175 + side[1] * z0, cz = NC[2] + dirc[2] * j * 175 + (j % 3) * 20;
      const ax = norm([Math.sin(j * 1.7) * 0.7, Math.cos(j * 2.3) * 0.6, 0.75]), e1 = norm(cross(ax, [0.3, 0.9, 0.1])), e2 = cross(ax, e1);
      for (let h = 0; h < 8; h++) {                     // the octamer: two stacked rings of four lobes
        const a = (h % 4) * 1.5708 + (h > 3 ? 0.78 : 0), up = h > 3 ? 11 : -11, col = HCOL[h % 4];
        const ox = (e1[0] * Math.cos(a) + e2[0] * Math.sin(a)) * 16 + ax[0] * up, oy = (e1[1] * Math.cos(a) + e2[1] * Math.sin(a)) * 16 + ax[1] * up, oz = (e1[2] * Math.cos(a) + e2[2] * Math.sin(a)) * 16 + ax[2] * up;
        for (const p of lumps([[0, 0, 0, 14, 12, 14, col]], 4, 2.8, 500 + h + j * 8)) NUCS.push([cx + ox + p[0], cy + oy + p[1], cz + oz + p[2], p[3], p[4], p[5], p[6]]);
      }
      const W = 1.65 * 2 * Math.PI, RS = 41.8, PITCH = 24, nbp = 147, pts = [];
      for (let s = 0; s < nbp; s++) {
        const a = -W / 2 + W * s / (nbp - 1), hz = (s / (nbp - 1) - 0.5) * PITCH * 1.65, k = PITCH / (2 * Math.PI * RS);
        const rad = [e1[0] * Math.cos(a) + e2[0] * Math.sin(a), e1[1] * Math.cos(a) + e2[1] * Math.sin(a), e1[2] * Math.cos(a) + e2[2] * Math.sin(a)];
        const tg = norm([-e1[0] * Math.sin(a) + e2[0] * Math.cos(a) + ax[0] * k, -e1[1] * Math.sin(a) + e2[1] * Math.cos(a) + ax[1] * k, -e1[2] * Math.sin(a) + e2[2] * Math.cos(a) + ax[2] * k]);
        pts.push([[cx + rad[0] * RS + ax[0] * hz, cy + rad[1] * RS + ax[1] * hz, cz + rad[2] * RS + ax[2] * hz], tg, rad]);
      }
      if (prev) {                                       // linker DNA from the last nucleosome to this one
        const a0 = prev, b0 = pts[0][0], d = [b0[0] - a0[0], b0[1] - a0[1], b0[2] - a0[2]], Ld = Math.hypot(d[0], d[1], d[2]), T0 = norm(d), N0 = norm(cross(T0, [0.2, 0.3, 0.93])), m = Math.max(2, Math.round(Ld / RISE));
        for (let s = 1; s < m; s++) { const u = s / m; dnaBp([a0[0] + d[0] * u, a0[1] + d[1] * u, a0[2] + d[2] * u + Math.sin(u * Math.PI) * 18], T0, N0); }
      }
      pts.forEach(([p, tg, rad]) => dnaBp(p, tg, rad));
      prev = pts[pts.length - 1][0];
    }
  }
  const chrV = vao(pack(CHR)), fibV = vao(pack(FIB)), nucV = vao(pack(NUCS)), CHC = [0, -1500, 0];

  /* =====================================================================================================
     the shots
     ===================================================================================================== */
  const T1 = 2.5, T2 = 5.0, T3 = 7.4, END = 8.8;
  const CAPS = [
    [0.5, 2.3, 'DNA', 'pair'],
    [2.75, 4.8, 'Copied', 'Each strand is the template for a new one'],
    [5.15, 6.4, 'Histones', 'DNA winds round protein spools'],
    [6.7, 7.35, 'Chromosome', 'Coiled tight: two identical copies joined at the centromere'],
    [7.5, END - 0.3, 'Fresh Biology', 'Cambridge IGCSE 0610']
  ];
  const aspect = () => cv.clientWidth / Math.max(1, cv.clientHeight);
  let cam = null, draws = [];
  // the crowd, and specks of water and ions that dart past; D is the camera's distance, so it scales with the shot
  function crowd(at, D, t, k) {
    for (const s of SOUP) {
      const x = at[0] + (s.x * 2.2 + Math.sin(t * 0.7 + s.p) * 0.05 + s.vx * t) * D, y = at[1] + (s.y * 1.3 + Math.cos(t * 0.6 + s.p) * 0.05 + s.vy * t) * D, z = at[2] + s.z * D;
      draws.push([s.g, M(x, y, z, s.ax[0], s.ax[1], s.ax[2], s.p + t * s.w, s.s * D * k)]);
    }
    for (let i = 0, n = Math.round(34 * Q); i < n; i++) {
      const h = (i * 0.618) % 1, sp = 0.35 + 0.5 * ((i * 0.37) % 1), x = (((h + t * sp * 0.35) % 1) * 2 - 1) * 1.1 * D, y = (((i * 0.754) % 1) * 2 - 1) * 0.65 * D + Math.sin(t * 9 + i) * 0.01 * D;
      add(at[0] + x, at[1] + y, at[2] + (0.2 + 0.3 * ((i * 0.29) % 1)) * D, (0.004 + 0.004 * ((i * 0.47) % 1)) * D, 0.6, 0.78, 0.9);
    }
  }
  function shot1(t) {                                   // the helix glides past, turning, bending and trembling
    const u = t / T1, spin = -t * 1.15;
    for (let k = 0; k < DN; k++) {
      const i = DI[k]; if (i < -36 || i > 36) continue;
      const th = i * OMEGA + spin, c = Math.cos(th), s = Math.sin(th), U = i * RISE + DZ[k], j = DK[k];
      const v = DX[k] * c - DY[k] * s + 2.6 * Math.sin(U * 0.034 - t * 1.9), w = DX[k] * s + DY[k] * c + 2.1 * Math.cos(U * 0.027 - t * 1.4);
      add(U + 0.2 * Math.sin(t * 23 + j), v + 0.2 * Math.sin(t * 19 + j * 1.7), w + 0.2 * Math.sin(t * 21 + j * 2.3), DR[k], DCO[k * 3], DCO[k * 3 + 1], DCO[k * 3 + 2]);
    }
    const tx = lerp(-30, 26, ease(u)), at = [tx, 0, 0], eye = [tx - 26 + 13 * u, 19 - 6 * u, 62 - 4 * u], D = Math.hypot(eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]);
    cam = { eye, at, up: [0, 1, 0], fov: 0.95, focus: lerp(D * 2.6, D, ease(t / 1.0)), ap: 0.042, fogN: D * 1.4, fogF: D * 5.5, ao: 5.2, D };
    crowd(at, D, t, 1);
  }
  function shot2(t) {                                   // the fork moves left; two daughter helices grow behind it
    const u = (t - T1) / (T2 - T1), spin = 0.4 - t * 2.6, xf = lerp(75, -42, ease(u)), ALPHA = 0.48, SPOL = 26;
    const arm = (kk, sd) => { const b = -kk * ALPHA * sm(0, 32, sd); return [Math.cos(b), Math.sin(b), kk * 12.5 * sm(0, 26, sd)]; };
    for (let k = 0; k < DN; k++) {
      const i = DI[k]; if (i < -58 || i > 58) continue;
      const th = i * OMEGA + spin, c = Math.cos(th), s = Math.sin(th), U = i * RISE + DZ[k], j = DK[k], st = DS[k];
      const v = DX[k] * c - DY[k] * s, w = DX[k] * s + DY[k] * c;
      const jx = 0.2 * Math.sin(t * 23 + j), jy = 0.2 * Math.sin(t * 19 + j * 1.7), jz = 0.2 * Math.sin(t * 21 + j * 2.3);
      if (i * RISE > xf) { add(U + jx, v + jy + 1.6 * Math.sin(U * 0.05 - t * 2), w + jz, DR[k], DCO[k * 3], DCO[k * 3 + 1], DCO[k * 3 + 2]); continue; }
      const sd = xf - i * RISE;
      // the old strand, single and loose until its new partner arrives, in its own daughter helix
      const kk = st ? -1 : 1, [cb, sb, off] = arm(kk, sd), loose = sm(0, 6, sd) * (1 - sm(SPOL, SPOL + 14, sd)) * 1.4;
      const vx = U - xf, lv = v + loose * Math.sin(t * 7 + i * 0.9), lw = w + loose * Math.cos(t * 6 + i * 0.7);
      add(xf + vx * cb - lv * sb + jx, vx * sb + lv * cb + off + jy, lw + jz, DR[k], DCO[k * 3], DCO[k * 3 + 1], DCO[k * 3 + 2]);
      // the same atom, copied in gold, is the new strand of the other daughter: it flies in and snaps into place
      const g = clamp((sd - SPOL) / 10, 0, 1); if (g <= 0) continue;
      const [cb2, sb2, off2] = arm(-kk, sd), e = ease(g), fly = (1 - e) * 34, sa = i * 13.37 + kk * 7.1;
      add(xf + vx * cb2 - v * sb2 + jx + Math.sin(sa) * fly, vx * sb2 + v * cb2 + off2 + jy - kk * Math.abs(Math.cos(sa * 1.3)) * fly, w + jz + Math.cos(sa * 0.7) * fly, DR[k] * (0.55 + 0.45 * e), DCN[k * 3], DCN[k * 3 + 1], DCN[k * 3 + 2]);
    }
    // the helicase ring turns round the DNA at the fork
    draws.push([hel, M(xf + 13, 0, 0, 1, 0, 0, t * 4.2, 0.82)]);
    // a polymerase and a clamp on each new double helix, and free nucleotides darting round them
    for (const kk of [1, -1]) {
      const s = SPOL + 5, b = -kk * ALPHA * sm(0, 32, s), off = kk * 12.5 * sm(0, 26, s), px = xf - s * Math.cos(b), py = -s * Math.sin(b) + off;
      // the polymerase sits mostly behind the DNA, so the new strand it is building stays in view
      const wob = 0.08 * Math.sin(t * 5 + kk);
      draws.push([pol, mul(M(px, py, -3, 0, 0, 1, b + wob, 0.74), M(0, 0, 0, 1, 0, 0, -Math.PI / 2 + 0.35 * kk, 1))]);
      const s2 = SPOL + 66, b2 = -kk * ALPHA, off2 = kk * 12.5, qx = xf - s2 * Math.cos(b2), qy = -s2 * Math.sin(b2) + off2;
      draws.push([clampV, mul(M(qx, qy, 0, 0, 0, 1, b2, 0.8), M(0, 0, 0, 1, 0, 0, t * 1.5 * kk, 1))]);
    }
    for (const f of FREE) {
      const a = f.a + t * f.w, s = SPOL + 10, b = -f.side * ALPHA * 0.6, px = xf - s * Math.cos(b) + Math.cos(a) * f.r, py = -s * Math.sin(b) + f.side * 30 + Math.sin(a * 1.3) * f.r * 0.6, pz = f.h + Math.sin(a * 0.8) * 20;
      draws.push([nucl[f.L], M(px, py, pz - 10, f.ax[0], f.ax[1], f.ax[2], t * f.sp, 1)]);
    }
    const back = aspect() < 0.82 ? 1.6 : 1, at = [xf - 34, -6, 0], eye = [at[0] + 40 * back, at[1] + 34 * back, at[2] + (168 - 16 * u) * back], D = Math.hypot(eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]);
    cam = { eye, at, up: [0, 1, 0], fov: 0.95, focus: D, ap: 0.034, fogN: D * 1.3, fogF: D * 4.5, ao: 7, D };
    crowd(at, D, t, 1.4);
  }
  function shot3(t) {                                   // a slow drift over the beads, then a pull back of about a hundredfold
    const HOLD = 1.0, h = clamp((t - T2) / HOLD, 0, 1), u = clamp((t - T2 - HOLD) / (T3 - T2 - HOLD), 0, 1), tall = aspect() < 0.82;
    const D = lerp(520, 720, h) * (tall ? 1.7 : 1) * Math.exp(Math.log(72000 / 720) * (0.5 - 0.5 * Math.cos(Math.PI * u)) + (t > T3 ? (t - T3) * 0.02 : 0));
    const asp = aspect(), side = asp > 1.15 ? -0.36 * D * Math.tan(0.435) * asp : 0;   // on a wide screen the chromosome ends to the right of the title
    const wT = sm(Math.log(1200), Math.log(42000), Math.log(D)), END3 = [CHC[0] + side, CHC[1], CHC[2]];
    const at = [lerp(NC[0] - 80 + 160 * h, END3[0], wT), lerp(NC[1], END3[1], wT), lerp(NC[2], END3[2], wT)];
    const yaw = 0.2 - 0.12 * u - (t > T3 ? (t - T3) * 0.06 : 0), eye = [at[0] + D * Math.sin(yaw), at[1] + D * 0.12, at[2] + D * Math.cos(yaw)];
    const w2 = 1 - sm(1500, 3000, D), w3 = sm(1100, 2400, D) * (1 - sm(13000, 26000, D)), w4 = sm(4800, 13000, D), tail = t > T3 ? 1 - sm(END - 0.75, END - 0.2, t) : 1;
    if (w2 > 0.01) draws.push([nucV, ID, w2, 0.6 + 0.4 * w2]);
    if (w3 > 0.01) draws.push([fibV, ID, w3, 0.6 + 0.4 * w3]);
    if (w4 > 0.01) draws.push([chrV, ID, w4 * tail, 0.6 + 0.4 * w4]);
    const focus = Math.hypot(eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]);
    cam = { eye, at, up: [0, 1, 0], fov: 0.87, focus, ap: 0.028, fogN: D * 1.2, fogF: D * 3.6, ao: D * 0.045, D };
    crowd(at, D, t, 1.6);
  }

  /* =====================================================================================================
     one frame
     ===================================================================================================== */
  let scale = Math.min(window.devicePixelRatio || 1, small ? 1.3 : 1.5), lastW = 0, lastH = 0;
  function size() {
    const cw = Math.max(1, cv.clientWidth), ch = Math.max(1, cv.clientHeight), most = small ? 1.0e6 : 2.2e6;
    const s = Math.min(scale, Math.sqrt(most / (cw * ch))), W = Math.max(2, Math.round(cw * s)), H = Math.max(2, Math.round(ch * s));
    if (W !== lastW || H !== lastH) { cv.width = W; cv.height = H; lastW = W; lastH = H; if (!targets(W, H)) { finish(true); return false; } }
    return true;
  }
  function bindTex(unit, t, P, name) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(P.u[name], unit); }
  function quadPass(P, fb, w, h) { gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, w, h); gl.useProgram(P.p); gl.bindVertexArray(quad); }
  function proj(P, F, asp, PA, PB) { gl.uniform1f(P.u.uF, F); gl.uniform1f(P.u.uAsp, asp); gl.uniform1f(P.u.uPA, PA); gl.uniform1f(P.u.uPB, PB); }
  let capOn = -1;
  function setCap(i) {
    if (i === capOn) return; capOn = i; cap.classList.remove('on');
    if (i < 0) return;
    setTimeout(() => {
      if (capOn !== i) return;
      const [, , title, line] = CAPS[i]; cap.firstChild.textContent = title; const sp = cap.lastChild; sp.textContent = '';
      if (line === 'pair') {                            // the letters in the colours of the bases on screen
        const hex = c => '#' + c.map(v => Math.round(Math.min(1, v * 1.08) * 255).toString(16).padStart(2, '0')).join('');
        const L = ch => { const b = document.createElement('i'); b.textContent = ch; b.style.color = hex(BASECOL[ch]); return b; };
        sp.append('Two strands, paired ', L('A'), '–', L('T'), ' and ', L('C'), '–', L('G'));
      } else sp.textContent = line;
      cap.classList.toggle('title', i === CAPS.length - 1); cap.classList.add('on');
    }, 90);
  }
  function render(t) {
    if (!size()) return;
    nd = 0; draws = [];
    if (t < T1) shot1(t); else if (t < T2) shot2(t); else shot3(t);
    const W = T.W, H = T.H, asp = W / H, tall = asp < 0.82 && t < T2;
    // the camera; on a tall screen the helix stands upright
    const up0 = tall ? [1, 0, 0] : cam.up, f = norm([cam.at[0] - cam.eye[0], cam.at[1] - cam.eye[1], cam.at[2] - cam.eye[2]]), rt = norm(cross(f, up0)), up = cross(rt, f), e = cam.eye;
    const view = new Float32Array([rt[0], up[0], -f[0], 0, rt[1], up[1], -f[1], 0, rt[2], up[2], -f[2], 0, -(rt[0] * e[0] + rt[1] * e[1] + rt[2] * e[2]), -(up[0] * e[0] + up[1] * e[1] + up[2] * e[2]), f[0] * e[0] + f[1] * e[1] + f[2] * e[2], 1]);
    const F = 1 / Math.tan(cam.fov / 2), near = cam.focus * 0.03, far = cam.focus * 12, PA = -(far + near) / (far - near), PB = -2 * far * near / (far - near);
    // 1. the spheres, into colour, normal and depth
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.gF); gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(PG.p); const u = PG.u;
    gl.uniformMatrix4fv(u.uView, false, view); gl.uniform1f(u.uF, F); gl.uniform1f(u.uAsp, asp); gl.uniform1f(u.uH, H); gl.uniform1f(u.uNear, near); gl.uniform1f(u.uPA, PA); gl.uniform1f(u.uPB, PB); gl.uniform1f(u.uMaxPt, Math.min(maxPt, H * 0.6));
    if (nd) {
      gl.bindBuffer(gl.ARRAY_BUFFER, dyn.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, DYN.subarray(0, nd * 8));
      gl.uniformMatrix4fv(u.uModel, false, ID); gl.uniform1f(u.uScale, 1); gl.uniform1f(u.uAlpha, 1); gl.bindVertexArray(dyn.v); gl.drawArrays(gl.POINTS, 0, nd);
    }
    for (const [g, m, a, s] of draws) { gl.uniformMatrix4fv(u.uModel, false, m); gl.uniform1f(u.uAlpha, a == null ? 1 : a); gl.uniform1f(u.uScale, s == null ? 1 : s); gl.bindVertexArray(g.v); gl.drawArrays(gl.POINTS, 0, g.n); }
    gl.disable(gl.DEPTH_TEST);
    // 2. ambient occlusion, at half size
    quadPass(PAO, T.aoF, T.W2, T.H2); bindTex(0, T.dep, PAO, 'tDep'); bindTex(1, T.nrm, PAO, 'tNrm');
    gl.uniform3fv(PAO.u.uK, KER); gl.uniform1f(PAO.u.uRad, cam.ao); proj(PAO, F, asp, PA, PB); gl.drawArrays(gl.TRIANGLES, 0, 3);
    // 3. light
    quadPass(PL, T.litF, W, H); bindTex(0, T.alb, PL, 'tAlb'); bindTex(1, T.nrm, PL, 'tNrm'); bindTex(2, T.dep, PL, 'tDep'); bindTex(3, T.ao, PL, 'tAO');
    gl.uniform2f(PL.u.uAoTx, 1 / T.W2, 1 / T.H2); proj(PL, F, asp, PA, PB);
    gl.uniform1f(PL.u.uFogN, cam.fogN); gl.uniform1f(PL.u.uFogF, cam.fogF); gl.uniform3f(PL.u.uFogC, 0.03, 0.085, 0.11);
    gl.uniform3f(PL.u.uBg0, 0.045, 0.13, 0.17); gl.uniform3f(PL.u.uBg1, 0.006, 0.024, 0.038);
    gl.uniform3f(PL.u.uKey, 1.08, 1.0, 0.9); gl.uniform3f(PL.u.uFill, 0.2, 0.34, 0.52); gl.uniform3f(PL.u.uRim, 0.42, 0.76, 1.0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // 4. glow: the bright parts, blurred at quarter size
    quadPass(PBR, T.b1F, T.W4, T.H4); bindTex(0, T.lit, PBR, 'tLit'); gl.uniform2f(PBR.u.uTx, 1 / W, 1 / H); gl.drawArrays(gl.TRIANGLES, 0, 3);
    quadPass(PBL, T.b2F, T.W4, T.H4); bindTex(0, T.b1, PBL, 'tSrc'); gl.uniform2f(PBL.u.uDir, 1.6 / T.W4, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    quadPass(PBL, T.b1F, T.W4, T.H4); bindTex(0, T.b2, PBL, 'tSrc'); gl.uniform2f(PBL.u.uDir, 0, 1.6 / T.H4); gl.drawArrays(gl.TRIANGLES, 0, 3);
    // 5. depth of field, glow, tone, vignette and grain, to the screen; short dips to dark between shots
    const fade = sm(0, 0.5, t) * (1 - 0.94 * Math.exp(-(((t - T1) / 0.13) ** 2))) * (1 - 0.94 * Math.exp(-(((t - T2) / 0.13) ** 2)));
    quadPass(PF, null, W, H); bindTex(0, T.lit, PF, 'tLit'); bindTex(1, T.dep, PF, 'tDep'); bindTex(2, T.b1, PF, 'tBloom'); proj(PF, F, asp, PA, PB);
    gl.uniform2f(PF.u.uRes, W, H); gl.uniform1f(PF.u.uFocus, cam.focus); gl.uniform1f(PF.u.uAp, cam.ap); gl.uniform1f(PF.u.uMaxCoc, H * 0.032); gl.uniform1f(PF.u.uFade, fade);
    gl.uniform1f(PF.u.uTime, t); gl.uniform1f(PF.u.uBloomK, 0.6);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
    // the green of the home page's cell comes up behind the title
    const day = sm(END - 0.85, END - 0.1, t); sky.style.opacity = String(day); cv.style.opacity = String(1 - day); el.style.setProperty('--shade', String(1 - day)); flash.style.opacity = '0';
    let ci = -1; CAPS.forEach((k, i) => { if (t >= k[0] && t < k[1]) ci = i; }); setCap(ci);
  }

  const FREEZE = /[?&]introT=([\d.]+)/.exec(location.search);   // for checking a single frame: ?introT=3.4
  let t0 = 0, last = 0, slow = 0, frames = 0;
  function frame(now) {
    if (ended) return;
    if (!t0) t0 = now;
    const t = FREEZE ? (typeof window.__introT === 'number' ? window.__introT : +FREEZE[1]) : (now - t0) / 1000;   // __introT: frame-by-frame capture
    if (!FREEZE && last) {                              // a slow machine draws fewer pixels; a very slow one skips the film
      const dt = now - last; frames++; slow = frames === 1 ? dt : slow * 0.85 + dt * 0.15;
      if (frames > 12 && slow > 36 && scale > 0.5) { scale = Math.max(0.5, scale * 0.8); frames = 0; }
      else if (frames > 12 && slow > 95) { finish(true); return; }
    }
    last = now;
    if (t >= END) { render(END); finish(false); return; }
    render(t); requestAnimationFrame(frame);
  }
  const skip = () => finish(true);
  el.addEventListener('pointerdown', skip); window.addEventListener('keydown', skip, { once: true });
  if (!FREEZE) setTimeout(() => finish(true), 16000);   // a tab that was hidden, or a very slow machine: never leave the film in the way
  requestAnimationFrame(frame);
}, { once: true });
