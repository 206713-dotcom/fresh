/* Elements — the entrance: a dance of higher dimensions, topology and special functions.
   One WebGL2 renderer on the page's #stage canvas, no libraries; the objects themselves are built in el-art.js. Eight
   mathematical objects, drawn in fine lines on a dark ground (or in inks on white), keep moving; the camera glides
   between them on one smooth spline, circling each in turn:
     1 Hopf fibration       the 3-sphere made of circles, any two linked once; turning in four dimensions
     2 Spherical harmonics  standing waves Y(ℓ, m) on a sphere, each melting into the next
     3 Trefoil knot         the (2, 3) torus knot as a rope of strands winding round it
     4 600-cell             {3, 3, 5}: 120 corners and 720 edges on the 3-sphere, turning in four dimensions
     5 Bessel drum          normal modes J_m(kr) cos mθ of a round membrane, each at its own pitch
     6 Klein bottle         one side, no inside; rings glide through the neck where it passes through itself
     7 Riemann zeta         ζ(σ + it) traced as t rises, for σ = 0.3, ½, 0.7; only σ = ½ meets zero
     8 Calabi–Yau           the surface z₁⁵ + z₂⁵ = 1 in C², projected into 3D and turning in four dimensions
   Lines are anti-aliased ribbons whose width follows depth; lines away from the focus widen and fade (depth of field)
   and far ones fade out. Calm on purpose: a dark ground, no glow, no flashes. Fewer pixels if frames are slow; one
   still picture for people who ask for reduced motion.
   API: EL.journey.start(canvas, { box, shift, light }) → { supported, play(), stop(), end(), outro(done), resize(),
        shift(x), seek(t), theme(light) }; EL.journey.music() plays a short chord (only when the student has turned music
        on). */
(function () {
  'use strict';
  const EL = (window.EL = window.EL || {});
  const J = (EL.journey = EL.journey || {});
  const A = EL.art, { clamp, smooth, smoother, add, sub, scl, dot, cross, norm, hx } = A.v, { mul, T4, persp, look } = A.m;
  const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const PI = Math.PI, TAU = PI * 2;
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const wrap = (x, p) => { x = ((x % p) + p) % p; return x > p / 2 ? x - p : x; };

  /* ---------- what the captions say ---------- */
  const I = (s) => `<i>${s}</i>`, SP = (s) => `<sup>${s}</sup>`, SB = (s) => `<sub>${s}</sub>`;
  const STOPS = (J.STOPS = [
    { name: 'Hopf fibration', acc: '150,200,255', eq: `${I('S')}${SP(3)} → ${I('S')}${SP(2)}`, line: 'The sphere in four dimensions is made entirely of circles, and any two of them are linked once.' },
    { name: 'Spherical harmonics', acc: '255,196,150', eq: `${I('Y')}${SB(I('ℓ'))}${SP(I('m'))}(θ, φ)`, line: 'Standing waves on a sphere, each melting into the next. The same shapes describe atomic orbitals.' },
    { name: 'Trefoil knot', acc: '246,206,130', eq: 'the (2, 3) torus knot', line: 'The simplest true knot: no amount of pulling or twisting will undo it without cutting.' },
    { name: 'The 600-cell', acc: '180,170,255', eq: '{3, 3, 5}', line: '600 tetrahedra meeting in four dimensions: 120 corners and 720 edges, turning and projected into ours.' },
    { name: 'Bessel functions', acc: '255,170,140', eq: `${I('J')}${SB(I('m'))}(${I('kr')}) cos ${I('m')}θ`, line: 'The ways a round drum can ring. Each mode sings at its own pitch, and together they dance.' },
    { name: 'Klein bottle', acc: '120,220,205', eq: 'one side, no inside', line: 'A closed surface with no inside. In three dimensions it has to pass through itself; in four it would not.' },
    { name: 'Riemann zeta', acc: '255,214,130', eq: `ζ(½ + ${I('it')})`, line: 'Traced as t rises. Only the gold curve, σ = ½, passes through zero; the Riemann hypothesis says every non-trivial zero lies on it.' },
    { name: 'Calabi–Yau', acc: '200,170,255', eq: `${I('z')}${SB('1')}${SP('5')} + ${I('z')}${SB('2')}${SP('5')} = 1`, line: 'A slice of a six-dimensional shape from string theory, projected into three dimensions and turning in four.' }
  ]);

  /* ---------- how each kind of object turns its numbers into points (GLSL) ---------- */
  const KINDS = {
    s3: `uniform mat4 u_r4; uniform float u_pw, u_rmax, u_cw;
void fig(vec4 q, vec4 x, out vec3 p, out float c, out float a) {
  vec4 r = u_r4 * q; float d = max(u_pw - r.w, 0.03); p = r.xyz / d;
  a = 1.0 - smoothstep(0.6 * u_rmax, u_rmax, length(p)); p *= u_k; c = mix(x.x, 0.5 - 0.5 * r.w, u_cw);
}`,
    c2: `uniform mat4 u_r4; uniform float u_al;
void fig(vec4 q, vec4 x, out vec3 p, out float c, out float a) {
  vec4 r = u_r4 * q; p = vec3(r.x, r.z, cos(u_al) * r.y + sin(u_al) * r.w) * u_k; c = x.x; a = 1.0;
}`,
    klein: `uniform float u_gv, u_gu;
vec3 kb(float u, float v) {
  float cu = cos(u), su = sin(u), cv = cos(v), sv = sin(v), c2 = cu * cu, c3 = c2 * cu, c4 = c2 * c2, c5 = c4 * cu, c6 = c4 * c2, c7 = c6 * cu;
  return vec3(-2.0 / 15.0 * cu * (3.0 * cv - 30.0 * su + 90.0 * c4 * su - 60.0 * c6 * su + 5.0 * cu * cv * su),
    -1.0 / 15.0 * su * (3.0 * cv - 3.0 * c2 * cv - 48.0 * c4 * cv + 48.0 * c6 * cv - 60.0 * su + 5.0 * cu * cv * su - 5.0 * c3 * cv * su - 80.0 * c5 * cv * su + 80.0 * c7 * cv * su),
    2.0 / 15.0 * (3.0 + 5.0 * cu * su) * sv);
}
void fig(vec4 q, vec4 x, out vec3 p, out float c, out float a) {
  float u = q.x, v = q.y;
  if (x.z < 0.5) v += u_gv; else u = mod(u + u_gu, PI);
  p = (kb(u, v) - vec3(0.15, 2.1, 0.0)) * u_k; c = sin(u); a = 1.0;
}`,
    sh: `uniform ivec4 u_lm; uniform vec2 u_kn; uniform float u_s;
float plm(int l, int m, float x) {
  float pmm = 1.0, s = sqrt(max(1.0 - x * x, 0.0)), f = 1.0;
  for (int i = 1; i <= 8; i++) { if (i > m) break; pmm *= -f * s; f += 2.0; }
  if (l == m) return pmm;
  float p1 = x * float(2 * m + 1) * pmm;
  if (l == m + 1) return p1;
  float pl = 0.0;
  for (int L = 2; L <= 10; L++) { int n = m + L; if (n > l) break; pl = (x * float(2 * n - 1) * p1 - float(n + m - 1) * pmm) / float(n - m); pmm = p1; p1 = pl; }
  return pl;
}
float ylm(int l, int m, float k, float th, float ph) { int am = abs(m); float e = m > 0 ? cos(float(am) * ph) : (m < 0 ? sin(float(am) * ph) : 1.0); return k * plm(l, am, cos(th)) * e; }
void fig(vec4 q, vec4 x, out vec3 p, out float c, out float a) {
  float th = q.x, ph = q.y, Y = mix(ylm(u_lm.x, u_lm.y, u_kn.x, th, ph), ylm(u_lm.z, u_lm.w, u_kn.y, th, ph), u_s);
  p = (0.16 + abs(Y)) * vec3(sin(th) * cos(ph), cos(th), sin(th) * sin(ph)) * u_k;
  c = 0.5 + 0.5 * clamp(Y * 6.0, -1.0, 1.0); a = 0.3 + 0.7 * smoothstep(0.0, 0.3, abs(Y));
}`,
    zeta: `uniform float u_rev;
void fig(vec4 q, vec4 x, out vec3 p, out float c, out float a) { p = q.xyz * u_k; c = x.x; a = 1.0 - smoothstep(u_rev - 0.004, u_rev + 0.004, x.z); }`,
    drum: `uniform vec4 u_wt;
float bj(int m, float z) {
  float h = 0.5 * z, t = 1.0;
  for (int k = 1; k <= 4; k++) { if (k > m) break; t *= h / float(k); }
  float s = t, h2 = -h * h;
  for (int k = 1; k < 26; k++) { t *= h2 / (float(k) * float(k + m)); s += t; }
  return s;
}
void fig(vec4 q, vec4 x, out vec3 p, out float c, out float a) {
  float r = q.x, th = q.y;
  float h = u_wt.x * bj(0, 5.5201 * r) + u_wt.y * bj(2, 5.1356 * r) * cos(2.0 * th) + u_wt.z * bj(1, 7.0156 * r) * cos(th) + u_wt.w * bj(3, 9.7610 * r) * cos(3.0 * th);
  p = vec3(r * cos(th), h * 0.3, r * sin(th)) * u_k; c = 0.5 + 0.5 * clamp(h * 3.0, -1.0, 1.0); a = 1.0;
}`,
    rope: `uniform float u_sp, u_tw, u_rho;
vec3 kn(float s) { float r = 2.0 + cos(3.0 * s); return vec3(r * cos(2.0 * s), -sin(3.0 * s), r * sin(2.0 * s)); }
void fig(vec4 q, vec4 x, out vec3 p, out float c, out float a) {
  float s = q.x, al = q.y + u_sp + u_tw * s;
  vec3 K = kn(s), T = normalize(kn(s + 0.003) - kn(s - 0.003)), N = K - vec3(2.0 * cos(2.0 * s), 0.0, 2.0 * sin(2.0 * s));
  N = normalize(N - T * dot(N, T)); vec3 B = cross(T, N);
  p = (K + (N * cos(al) + B * sin(al)) * u_rho) * u_k; c = x.x; a = 1.0;
}`
  };
  /* every kind shares this: each segment becomes a ribbon a pixel or two wide, wider and fainter away from the focus */
  const VHEAD = `#version 300 es
precision highp float;
layout(location=0) in vec2 a_k;
layout(location=1) in vec4 a_pa; layout(location=2) in vec4 a_pb; layout(location=3) in vec4 a_x;
uniform mat4 u_m, u_vp; uniform vec2 u_res; uniform float u_w, u_focus, u_ap, u_fade, u_k, u_fogA, u_fogB, u_cyc;
uniform vec3 u_pal[4];
uniform vec4 u_q4; uniform vec3 u_c4; uniform float u_d4;
out vec4 v_col; out vec3 v_d;
const float PI = 3.14159265;
`;
  const VMAIN = `
/* on Enter the world turns through a fourth dimension: each point, taken as (x, y, z, 0) about the object's centre, is
   turned in the x–w plane and then the y–w plane, and seen in perspective from w = u_d4 */
vec3 turn4(vec3 p) {
  if (u_q4.y == 0.0 && u_q4.w == 0.0) return p;
  vec3 r = p - u_c4;
  float x = r.x * u_q4.x, w = r.x * u_q4.y;
  float y = r.y * u_q4.z - w * u_q4.w; w = r.y * u_q4.w + w * u_q4.z;
  return u_c4 + vec3(x, y, r.z) * (u_d4 / max(u_d4 - w, 0.2 * u_d4));
}
vec3 pal(float c, float l) {
  float s = u_cyc > 0.5 ? fract(c) * 4.0 : clamp(c, 0.0, 1.0) * 2.999;
  int k = int(floor(s)); float f = s - float(k); f = f * f * (3.0 - 2.0 * f);
  return mix(u_pal[k], u_pal[(k + 1) % 4], f) * l;
}
void main() {
  vec3 pa, pb; float ca, cb, aa, ab;
  fig(a_pa, a_x, pa, ca, aa); fig(a_pb, a_x, pb, cb, ab);
  vec4 A = u_vp * vec4(turn4((u_m * vec4(pa, 1.0)).xyz), 1.0), B = u_vp * vec4(turn4((u_m * vec4(pb, 1.0)).xyz), 1.0);
  if (A.w < 0.6 || B.w < 0.6) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); v_col = vec4(0.0); v_d = vec3(0.0, 1.0, 1.0); return; }
  vec2 sa = A.xy / A.w * u_res * 0.5, sb = B.xy / B.w * u_res * 0.5, dir = sb - sa;
  float len = length(dir); dir = len > 1e-3 ? dir / len : vec2(1.0, 0.0);
  vec4 P = mix(A, B, a_k.x);
  float dist = P.w, coc = u_ap * abs(dist - u_focus) / dist, w = u_w * clamp(u_focus / dist, 0.55, 2.0) + coc;
  float soft = 0.9 + 0.5 * coc, hw = 0.5 * w + 0.5 * soft + 0.3;
  P.xy += vec2(-dir.y, dir.x) * (a_k.y * hw) / (0.5 * u_res) * P.w;
  gl_Position = P;
  float fog = 1.0 - smoothstep(u_fogA, u_fogB, dist);
  v_col = vec4(pal(mix(ca, cb, a_k.x), a_x.y), mix(aa, ab, a_k.x) * u_fade * fog * clamp((u_w + 0.6) / (w + 0.6), 0.08, 1.0));
  v_d = vec3(a_k.y * hw, 0.5 * w, soft);
}`;
  const FS_LINE = `#version 300 es
precision highp float;
in vec4 v_col; in vec3 v_d; out vec4 o;
void main() { float a = v_col.a * (1.0 - smoothstep(v_d.y - 0.5 * v_d.z, v_d.y + 0.5 * v_d.z, abs(v_d.x))); o = vec4(v_col.rgb * a, a); }`;
  /* the ground: deep blue fading to black at the edges (or white fading to a pale grey), faintly tinted by the object in
     view; dithered so it never bands */
  const VQ = `#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0; gl_Position = vec4(p, 0.0, 1.0); }`;
  const FS_BG = `#version 300 es
precision highp float;
uniform vec2 u_res; uniform float u_shift, u_tk; uniform vec3 u_tint, u_c0, u_c1; out vec4 o;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 q = (gl_FragCoord.xy / u_res - vec2(0.5 + 0.5 * u_shift, 0.5)) * vec2(u_res.x / u_res.y, 1.0);
  float r = length(q);
  vec3 c = mix(u_c0, u_c1, smoothstep(0.0, 1.15, r));
  c = mix(c, u_tint, u_tk * (1.0 - smoothstep(0.0, 0.9, r)));
  o = vec4(c + (hash(gl_FragCoord.xy) - 0.5) / 255.0, 1.0);
}`;

  /* ---------- the eight objects (defined in el-art.js) and where each stands: h, the height of its centre; dist, how far
     the camera keeps; el, the camera's height coming in, passing and leaving ---------- */
  const STAGE = [['hopf', 0, 25, [2, 5, 7]], ['sh', 2, 19, [6, 1, -2]], ['rope', -1, 24, [-3, 2, 6]], ['cell600', 1, 23, [4, 0, 3]],
    ['drum', -3, 25, [10, 8, 11]], ['klein', 0, 21, [1, 4, 2]], ['zeta', 1, 24, [3, 6, 8]], ['cy', 2, 24, [5, 2, 3]]];
  const FIGS = STAGE.map(([name, h, dist, el]) => Object.assign({ name, h, dist, el }, A.FIG[name]));

  /* ---------- the camera: one closed spline through three points by each object (in, past, out), looking at the object
     while it passes; between two objects it pulls back and up so both are in view, turning from one to the next ---------- */
  const NF = FIGS.length, RG = 47, SW = 7, TR = 4, CYCLE = SW + TR, PER = NF * CYCLE, PULL = 30;
  /* the objects stand round a ring, and the camera goes round it clockwise, so the next object always comes in from the right */
  const CEN = FIGS.map((f, i) => { const b = -(i * TAU) / NF; return [RG * Math.cos(b), f.h, RG * Math.sin(b)]; });
  const KP = [], KT = [];
  FIGS.forEach((f, i) => {
    const b = -(i * TAU) / NF, out = [Math.cos(b), 0, Math.sin(b)], tg = [Math.sin(b), 0, -Math.cos(b)], C = CEN[i], R = f.dist, ca = Math.cos(0.72), sa = Math.sin(0.72), t0 = i * CYCLE;
    KP.push(add(C, add(scl(add(scl(out, ca), scl(tg, -sa)), R), [0, f.el[0], 0]))); KT.push(t0);
    KP.push(add(C, add(scl(out, R * 0.84), [0, f.el[1], 0]))); KT.push(t0 + SW / 2);
    KP.push(add(C, add(scl(add(scl(out, ca), scl(tg, sa)), R), [0, f.el[2], 0]))); KT.push(t0 + SW);
    const j = (i + 1) % NF, bm = -((i + 0.5) * TAU) / NF, Cm = scl(add(C, CEN[j]), 0.5);
    KP.push(add(Cm, add(scl([Math.cos(bm), 0, Math.sin(bm)], PULL), [0, (f.el[2] + FIGS[j].el[0]) / 2 + 5, 0]))); KT.push(t0 + SW + TR / 2);
  });
  const NK = KP.length;
  const key = (k) => { const n = ((k % NK) + NK) % NK; return { p: KP[n], t: KT[n] + Math.floor(k / NK) * PER }; };
  function camAt(t) {
    t = ((t % PER) + PER) % PER;
    let k = NK - 1; for (let j = 0; j < NK; j++) if (KT[j] <= t) k = j;
    const k0 = key(k - 1), k1 = key(k), k2 = key(k + 1), k3 = key(k + 2), D = k2.t - k1.t, s = (t - k1.t) / D, s2 = s * s, s3 = s2 * s;
    const m1 = scl(sub(k2.p, k0.p), D / (k2.t - k0.t)), m2 = scl(sub(k3.p, k1.p), D / (k3.t - k1.t));
    return add(add(scl(k1.p, 2 * s3 - 3 * s2 + 1), scl(m1, s3 - 2 * s2 + s)), add(scl(k2.p, 3 * s2 - 2 * s3), scl(m2, s3 - s2)));
  }
  function targetAt(t) {
    t = ((t % PER) + PER) % PER;
    const i = Math.floor(t / CYCLE), w = t - i * CYCLE;
    if (w <= SW) return { p: CEN[i], i, j: i, s: 0 };
    /* the eye leads: it reaches the next object three quarters of the way through the move */
    const s = smoother((w - SW) / (TR * 0.75));
    return { p: mix(CEN[i], CEN[(i + 1) % NF], s), i, j: (i + 1) % NF, s };
  }

  J.start = function (cv, ui = {}) {
    const no = { supported: false, play() {}, stop() {}, end() {}, outro(done) { if (done) done(); }, resize() {}, shift() {}, seek() {} };
    let gl = null;
    try { gl = cv.getContext('webgl2', { antialias: true, alpha: false, depth: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
    if (!gl) return no;
    function program(vs, fs) {
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
      const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const cache = {}, u = (n) => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(p, n)));
      return { p, u, f: (n, v) => gl.uniform1f(u(n), v), f2: (n, a, b) => gl.uniform2f(u(n), a, b), f4: (n, a, b, c, d) => gl.uniform4f(u(n), a, b, c, d), i4: (n, a, b, c, d) => gl.uniform4i(u(n), a, b, c, d), m4: (n, m) => gl.uniformMatrix4fv(u(n), false, m) };
    }
    let PB; const PK = {};
    try { PB = program(VQ, FS_BG); for (const k of Object.keys(KINDS)) PK[k] = program(VHEAD + KINDS[k] + VMAIN, FS_LINE); } catch (e) { return no; }

    /* one ribbon (two triangles) per segment, instanced */
    const empty = gl.createVertexArray(), cornerB = gl.createBuffer(), indexB = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cornerB); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, -1, 0, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    let figs;
    try {
      figs = FIGS.map((f) => {
        const data = A.segments(f.name), vao = gl.createVertexArray(); gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, cornerB); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexB);
        const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        [1, 2, 3].forEach((loc, k) => { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 48, k * 16); gl.vertexAttribDivisor(loc, 1); });
        gl.bindVertexArray(null);
        return { ...f, vao, n: data.length / 12 };
      });
    } catch (e) { return no; }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexB); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 2, 1, 3]), gl.STATIC_DRAW);

    let dpr = Math.min(window.devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 1.75), W = 1, H = 1, shift = ui.shift || 0, light = !!ui.light;
    /* on a white screen the same hues are drawn as darker inks */
    function paint() { figs.forEach((f) => { const P = A.colours(f.name, light); f.palF = new Float32Array(P.flat()); f.tint = P[1]; }); }
    const acc = (s) => (light ? A.ink(s.split(',').map((v) => v / 255)).map((v) => Math.round(v * 255)).join(',') : s);
    paint();
    function resize() { W = Math.max(1, Math.round(cv.clientWidth * dpr)); H = Math.max(1, Math.round(cv.clientHeight * dpr)); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } gl.viewport(0, 0, W, H); }
    resize();

    /* ---------- the words ---------- */
    let capNow = -2, capT = 0; const box_ = ui.box || null;
    function caption(i) {
      if (!box_ || i === capNow) return; capNow = i; clearTimeout(capT); box_.classList.add('out');
      if (i < 0) return;
      capT = setTimeout(() => { const s = STOPS[i]; box_.style.setProperty('--acc', acc(s.acc)); box_.innerHTML = `<p class="gf-name">${s.name}</p><p class="gf-eq">${s.eq}</p><p class="gf-line">${s.line}</p>`; box_.classList.remove('out'); }, 380);
    }

    /* ---------- the pointer looks around a little (mouse only) ---------- */
    const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
    const onMove = (e) => { if (e.pointerType !== 'mouse') return; ptr.x = (e.clientX / innerWidth) * 2 - 1; ptr.y = 1 - (e.clientY / innerHeight) * 2; };
    if (!REDUCED) addEventListener('pointermove', onMove, { passive: true });

    /* ---------- one frame ---------- */
    let t = 2.5, outK = 0;
    function frame() {
      /* on tall screens the camera stands further back, so each object still fits across */
      const tg = targetAt(t), c0 = camAt(t), back = W < H ? clamp((1.05 * H) / W, 1, 2.3) : 1, cb = add(tg.p, scl(sub(c0, tg.p), back));
      const eye = outK ? mix(cb, tg.p, 0.55 * smooth(outK)) : cb, ek = outK ? smooth(outK) : 0, qa = 1.2 * ek, qb = 0.8 * ek;
      ptr.sx += (ptr.x - ptr.sx) * 0.04; ptr.sy += (ptr.y - ptr.sy) * 0.04;
      const F = norm(sub(tg.p, eye)), Rv = norm(cross(F, [0, 1, 0]));
      /* a slight bank into the curves of the path */
      const hh = 0.2, acc = scl(add(sub(camAt(t + hh), scl(c0, 2)), camAt(t - hh)), 1 / (hh * hh)), roll = clamp(-dot(acc, Rv) * 0.012, -0.06, 0.06);
      const up = norm(add(scl([0, 1, 0], Math.cos(roll)), scl(Rv, Math.sin(roll))));
      const at = add(tg.p, add(scl(Rv, ptr.sx * 1.6), [0, ptr.sy, 0]));
      const asp = W / H, VP = mul(persp(0.82, asp, 0.5, 400, shift), look(eye, at, up)), focus = Math.hypot(at[0] - eye[0], at[1] - eye[1], at[2] - eye[2]);

      gl.disable(gl.BLEND);
      gl.useProgram(PB.p); gl.uniform2f(PB.u('u_res'), W, H); gl.uniform1f(PB.u('u_shift'), shift);
      gl.uniform3fv(PB.u('u_tint'), mix(figs[tg.i].tint, figs[tg.j].tint, tg.s)); gl.uniform1f(PB.u('u_tk'), light ? 0.035 : 0.045);
      gl.uniform3fv(PB.u('u_c0'), light ? [1, 1, 1] : [0.03, 0.042, 0.08]); gl.uniform3fv(PB.u('u_c1'), light ? [0.925, 0.94, 0.965] : [0.006, 0.008, 0.016]);
      gl.bindVertexArray(empty); gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const wpx = 1.15 * dpr;
      figs.forEach((f, i) => {
        const rel = wrap(t - i * CYCLE, PER), fade = smooth((rel + TR) / (TR + 0.4)) * (1 - smooth((rel - SW + 0.4) / (TR + 0.4)));
        if (fade < 0.003) return;
        const P = PK[f.kind]; gl.useProgram(P.p);
        const U = f.u(t, rel);
        for (const k in U) { const v = U[k], ty = A.UTYPE[k]; if (ty === 'i4') P.i4(k, v[0], v[1], v[2], v[3]); else if (ty === 'f2') P.f2(k, v[0], v[1]); else if (ty === 'f4') P.f4(k, v[0], v[1], v[2], v[3]); else if (v.length === 16) P.m4(k, v); else P.f(k, v); }
        const M = mul(T4(CEN[i]), f.model(t));
        P.m4('u_m', M); P.m4('u_vp', VP); P.f2('u_res', W, H); P.f('u_w', wpx); P.f('u_focus', focus); P.f('u_ap', 9 * dpr);
        P.f('u_fade', fade * f.alpha); P.f('u_k', f.k); P.f('u_fogA', 40); P.f('u_fogB', 120); P.f('u_cyc', f.cyc);
        P.f4('u_q4', Math.cos(qa), Math.sin(qa), Math.cos(qb), Math.sin(qb)); gl.uniform3fv(P.u('u_c4'), CEN[i]); P.f('u_d4', 16);
        gl.uniform3fv(P.u('u_pal'), f.palF);
        gl.bindVertexArray(f.vao); gl.drawElementsInstanced(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0, f.n);
      });
      gl.bindVertexArray(null);
      const rel = wrap(t - tg.i * CYCLE, PER);
      caption(tg.s === 0 && rel > 0.3 && rel < SW - 0.3 ? tg.i : -1);
    }

    /* ---------- the loop ---------- */
    let raf = 0, last = 0, slow = 0, alive = true;
    function tick(now) {
      raf = 0; if (!alive) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
      if (dt > 0.034) slow += dt; else slow = Math.max(0, slow - dt * 0.5);
      if (slow > 1.5 && dpr > 0.6) { slow = 0; dpr = Math.max(0.6, dpr * 0.8); resize(); }
      t += dt; if (outK) outK = Math.min(1, outK + dt / 1.2);
      frame();
      raf = requestAnimationFrame(tick);
    }
    const api = {
      supported: true,
      play() { if (REDUCED || raf || !alive) return; last = 0; raf = requestAnimationFrame(tick); },
      stop() { if (raf) cancelAnimationFrame(raf); raf = 0; },
      /* Enter: the view turns through a fourth dimension (1.2 s); the page starts to come forward part way through */
      outro(done) { if (REDUCED) { if (done) done(); return; } outK = 0.001; setTimeout(() => { if (done) done(); }, 620); },
      resize() { resize(); if (REDUCED || !raf) frame(); },
      shift(x) { shift = x; if (REDUCED || !raf) frame(); },
      /* stop for good and let go of the listeners */
      end() { alive = false; api.stop(); removeEventListener('pointermove', onMove); clearTimeout(capT); },
      /* for checks: jump to a moment of the film (seconds) and draw */
      seek(time) { t = time; frame(); },
      /* switch between the dark and the white screen */
      theme(l) { light = !!l; paint(); if (box_ && capNow >= 0) box_.style.setProperty('--acc', acc(STOPS[capNow].acc)); if (REDUCED || !raf) frame(); },
      get t() { return t; }, PER, CYCLE, SW, NF
    };
    if (REDUCED) { t = 4; frame(); }
    else api.play();
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); api.end(); }, { once: true });
    return api;
  };

  /* a short chord as you enter, only for students who turned music on */
  J.music = function () {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const ac = new AC(), now = ac.currentTime, out = ac.createGain();
    out.gain.setValueAtTime(0.0001, now); out.gain.exponentialRampToValueAtTime(0.16, now + 0.08); out.gain.exponentialRampToValueAtTime(0.0001, now + 2.6); out.connect(ac.destination);
    [261.63, 329.63, 392, 523.25].forEach((fq, k) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = k ? 'sine' : 'triangle'; o.frequency.value = fq; g.gain.value = k ? 0.5 : 0.35; o.connect(g); g.connect(out); o.start(now + k * 0.05); o.stop(now + 2.8); });
    setTimeout(() => { try { ac.close(); } catch (e) {} }, 3200);
  };
})();
