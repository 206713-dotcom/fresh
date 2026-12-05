/* Elements — the entrance: a dance of higher dimensions, topology and special functions.
   One WebGL2 renderer on the page's #stage canvas, no libraries. Eight mathematical objects, drawn in fine lines on a
   dark ground, keep moving; the camera glides between them on one smooth spline, circling each in turn:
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
   API: EL.journey.start(canvas, { box, shift }) → { supported, play(), stop(), end(), outro(done), resize(), shift(x),
        seek(t) }; EL.journey.music() plays a short chord (only when the student has turned music on). */
(function () {
  'use strict';
  const EL = (window.EL = window.EL || {});
  const J = (EL.journey = EL.journey || {});
  const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const PI = Math.PI, TAU = PI * 2, PHI = (1 + Math.sqrt(5)) / 2;
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const smoother = (x) => { x = clamp(x, 0, 1); return x * x * x * (x * (6 * x - 15) + 10); };
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const scl = (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const hx = (s) => [1, 3, 5].map((k) => parseInt(s.slice(k, k + 2), 16) / 255);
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

  /* ---------- the lines of each object (12 numbers a segment: its two ends, and colour, lightness, family, order) ---------- */
  function Lines() { this.a = []; }
  Lines.prototype.seg = function (p, q, x) { this.a.push(p[0], p[1], p[2], p[3] || 0, q[0], q[1], q[2], q[3] || 0, x[0], x[1], x[2] || 0, x[3] || 0); };
  Lines.prototype.poly = function (n, at, x) { let p = at(0); for (let k = 1; k <= n; k++) { const q = at(k / n); this.seg(p, q, x); p = q; } };
  const n4 = (q) => { const l = Math.hypot(q[0], q[1], q[2], q[3]); return q.map((v) => v / l); };

  function hopf() {
    const L = new Lines(), TH = [0.38, 0.82, 1.26, 1.7];
    TH.forEach((th, i) => {
      const c = Math.cos(th / 2), s = Math.sin(th / 2), light = 0.8 + 0.12 * i;
      for (let j = 0; j < 16; j++) {
        const lam = (j * TAU) / 16 + i * 0.2;
        L.poly(120, (u) => { const ps = u * TAU; return [c * Math.cos(ps), c * Math.sin(ps), s * Math.cos(ps - lam), s * Math.sin(ps - lam)]; }, [lam / TAU, light]);
      }
    });
    return L.a;
  }
  function cell600() {
    const V = [], L = new Lines();
    for (let i = 0; i < 4; i++) for (const s of [1, -1]) { const v = [0, 0, 0, 0]; v[i] = s; V.push(v); }
    for (let k = 0; k < 16; k++) V.push([0, 1, 2, 3].map((b) => ((k >> b) & 1 ? 0.5 : -0.5)));
    const base = [PHI / 2, 0.5, 1 / (2 * PHI), 0], perms = [];
    const P = (a, l) => { if (l === a.length) { perms.push(a.slice()); return; } for (let i = l; i < a.length; i++) { [a[l], a[i]] = [a[i], a[l]]; P(a, l + 1); [a[l], a[i]] = [a[i], a[l]]; } };
    P([0, 1, 2, 3], 0);
    const odd = (p) => { let c = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (p[i] > p[j]) c++; return c % 2; };
    for (const p of perms.filter((p) => !odd(p))) for (let s = 0; s < 8; s++) { const v = [0, 0, 0, 0]; for (let j = 0; j < 4; j++) v[p[j]] = j < 3 && (s >> j) & 1 ? -base[j] : base[j]; V.push(v); }
    for (let a = 0; a < V.length; a++) for (let b = a + 1; b < V.length; b++) {
      if (Math.abs(Math.hypot(V[a][0] - V[b][0], V[a][1] - V[b][1], V[a][2] - V[b][2], V[a][3] - V[b][3]) - 1 / PHI) > 1e-6) continue;
      L.poly(10, (u) => n4(V[a].map((x, k) => x + (V[b][k] - x) * u)), [0, 1]);
    }
    return L.a;
  }
  function calabiYau() {
    const L = new Lines(), cp = (r, i, p) => { const m = Math.pow(Math.hypot(r, i), p), a = Math.atan2(i, r) * p; return [m * Math.cos(a), m * Math.sin(a)]; };
    for (let k1 = 0; k1 < 5; k1++) for (let k2 = 0; k2 < 5; k2++) {
      const a1 = (TAU * k1) / 5, a2 = (TAU * k2) / 5;
      const at = (x, y) => {
        const ch = cp(Math.cosh(x) * Math.cos(y), Math.sinh(x) * Math.sin(y), 0.4), sh = cp(Math.cosh(x) * Math.sin(y), -Math.sinh(x) * Math.cos(y), 0.4);
        return [ch[0] * Math.cos(a1) - ch[1] * Math.sin(a1), ch[0] * Math.sin(a1) + ch[1] * Math.cos(a1), sh[0] * Math.cos(a2) - sh[1] * Math.sin(a2), sh[0] * Math.sin(a2) + sh[1] * Math.cos(a2)];
      };
      const c = (k1 * 5 + k2) / 25;
      for (let j = 0; j <= 7; j++) { const y = (j / 7) * (PI / 2); L.poly(24, (u) => at(-1.1 + 2.2 * u, y), [c, 1]); }
      for (let j = 0; j <= 8; j++) { const x = -1.1 + (2.2 * j) / 8; L.poly(16, (u) => at(x, (u * PI) / 2), [c, 0.85]); }
    }
    return L.a;
  }
  function klein() {
    const L = new Lines();
    for (let j = 0; j < 20; j++) { const v = (j * TAU) / 20; L.poly(120, (u) => [u * PI, v, 0, 0], [0, 1, 0]); }
    for (let j = 0; j < 26; j++) { const u = (j * PI) / 26; L.poly(64, (s) => [u, s * TAU, 0, 0], [0, 0.8, 1]); }
    return L.a;
  }
  function harmonics() {
    const L = new Lines();
    for (let j = 1; j < 24; j++) { const th = (j * PI) / 24; L.poly(96, (u) => [th, u * TAU, 0, 0], [0, 1]); }
    for (let j = 0; j < 32; j++) { const ph = (j * TAU) / 32; L.poly(64, (u) => [u * PI, ph, 0, 0], [0, 0.85]); }
    return L.a;
  }
  function drum() {
    const L = new Lines();
    for (let j = 1; j <= 14; j++) { const r = j / 14; L.poly(72, (u) => [r, u * TAU, 0, 0], [0, j === 14 ? 1.15 : 1]); }
    for (let j = 0; j < 36; j++) { const th = (j * TAU) / 36; L.poly(20, (u) => [u, th, 0, 0], [0, 0.8]); }
    return L.a;
  }
  function rope() {
    const L = new Lines();
    for (let j = 0; j < 16; j++) L.poly(360, (u) => [u * TAU, (j * TAU) / 16, 0, 0], [j % 2, 1]);
    return L.a;
  }
  /* ζ(s) by the Dirichlet eta series with Borwein's acceleration (n = 60: about 1e-10 here) */
  function zeta(sr, si) {
    const n = 60, d = [1]; let t = 1;
    for (let i = 1; i <= n; i++) { t *= (4 * (n + i - 1) * (n - i + 1)) / (2 * i * (2 * i - 1)); d.push(d[i - 1] + t); }
    let er = 0, ei = 0;
    for (let k = 0; k < n; k++) { const c = ((k % 2 ? -1 : 1) * (d[k] - d[n])) / d[n], l = Math.log(k + 1), m = Math.exp(-sr * l); er -= c * m * Math.cos(si * l); ei += c * m * Math.sin(si * l); }
    const m2 = Math.exp((1 - sr) * Math.LN2), dr = 1 - m2 * Math.cos(si * Math.LN2), di = m2 * Math.sin(si * Math.LN2), q = dr * dr + di * di;
    return [(er * dr + ei * di) / q, (ei * dr - er * di) / q];
  }
  const ZEROS = [14.134725, 21.022040, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151, 49.773832];
  function zetaLines() {
    const L = new Lines(), T = 50, Y = (t) => (t - 25) * 0.3, S = 1.9;
    for (const [sg, c, l] of [[0.3, 0, 0.6], [0.7, 0, 0.6], [0.5, 1, 1.1]]) {
      let p = null, pt = 0;
      for (let k = 0; k <= 1000; k++) { const t = (k / 1000) * T, z = zeta(sg, t), q = [z[0] * S, Y(t), z[1] * S]; if (p) L.seg(p, q, [c, l, pt / T]); p = q; pt = t; }
    }
    L.poly(40, (u) => [0, Y(u * T), 0], [0.5, 0.45, 0]);
    for (const z of ZEROS) L.poly(32, (u) => [0.38 * Math.cos(u * TAU), Y(z), 0.38 * Math.sin(u * TAU)], [1, 1.1, z / T]);
    return L.a;
  }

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
out vec4 v_col; out vec3 v_d;
const float PI = 3.14159265;
`;
  const VMAIN = `
vec3 pal(float c, float l) {
  float s = u_cyc > 0.5 ? fract(c) * 4.0 : clamp(c, 0.0, 1.0) * 2.999;
  int k = int(floor(s)); float f = s - float(k); f = f * f * (3.0 - 2.0 * f);
  return mix(u_pal[k], u_pal[(k + 1) % 4], f) * l;
}
void main() {
  vec3 pa, pb; float ca, cb, aa, ab;
  fig(a_pa, a_x, pa, ca, aa); fig(a_pb, a_x, pb, cb, ab);
  vec4 A = u_vp * (u_m * vec4(pa, 1.0)), B = u_vp * (u_m * vec4(pb, 1.0));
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
  /* the ground: a deep blue fading to black at the edges, faintly tinted by the object in view; dithered so it never bands */
  const VQ = `#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0; gl_Position = vec4(p, 0.0, 1.0); }`;
  const FS_BG = `#version 300 es
precision highp float;
uniform vec2 u_res; uniform float u_shift; uniform vec3 u_tint; out vec4 o;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 q = (gl_FragCoord.xy / u_res - vec2(0.5 + 0.5 * u_shift, 0.5)) * vec2(u_res.x / u_res.y, 1.0);
  float r = length(q);
  vec3 c = mix(vec3(0.030, 0.042, 0.080), vec3(0.006, 0.008, 0.016), smoothstep(0.0, 1.15, r)) + u_tint * 0.045 * (1.0 - smoothstep(0.0, 0.9, r));
  o = vec4(c + (hash(gl_FragCoord.xy) - 0.5) / 255.0, 1.0);
}`;

  /* ---------- 4×4 matrices, column-major ---------- */
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const T4 = (p) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, p[0], p[1], p[2], 1]);
  const RX = (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
  const RY = (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
  const RZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
  /* a turn of 4D space: by a in the plane of axes i, j and by b in the plane of axes k, l */
  const R4 = (i, j, a, k, l, b) => { const m = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    m[i * 4 + i] = ca; m[j * 4 + j] = ca; m[i * 4 + j] = sa; m[j * 4 + i] = -sa; m[k * 4 + k] = cb; m[l * 4 + l] = cb; m[k * 4 + l] = sb; m[l * 4 + k] = -sb; return m; };
  function persp(fy, asp, n, f, shift) { const t = 1 / Math.tan(fy / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, -shift, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]); }
  function look(e, c, up) { const z = norm(sub(e, c)), x = norm(cross(up, z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); }

  /* ---------- the eight objects: where they stand, how they are drawn, and how they move ----------
     h: height of the centre; dist: how far the camera keeps; el: camera heights coming in, passing, leaving */
  const SH_STATES = [[2, 0], [3, 2], [4, -3], [5, 1], [6, 4], [3, -1], [4, 2], [5, -4], [6, 0], [4, 4]];
  const shK = SH_STATES.map(([l, m]) => {
    const am = Math.abs(m), f = (n) => { let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };
    const K = Math.sqrt(((2 * l + 1) / (4 * PI)) * (f(l - am) / f(l + am))) * (m ? Math.SQRT2 : 1);
    const P = (x) => { let pmm = 1, s = Math.sqrt(1 - x * x), fct = 1; for (let i = 1; i <= am; i++) { pmm *= -fct * s; fct += 2; } if (l === am) return pmm; let p1 = x * (2 * am + 1) * pmm; if (l === am + 1) return p1; let pl = 0; for (let n = am + 2; n <= l; n++) { pl = (x * (2 * n - 1) * p1 - (n + am - 1) * pmm) / (n - am); pmm = p1; p1 = pl; } return pl; };
    let mx = 0; for (let i = 0; i <= 90; i++) for (let j = 0; j < 48; j++) { const th = (i / 90) * PI, ph = (j / 48) * TAU, e = m > 0 ? Math.cos(am * ph) : m < 0 ? Math.sin(am * ph) : 1; mx = Math.max(mx, Math.abs(K * P(Math.cos(th)) * e)); }
    return K / mx;
  });
  const FIGS = [
    { kind: 's3', lines: hopf, k: 3.1, alpha: 0.78, pal: ['#62d6cf', '#7c8dff', '#c98bff', '#ffb98a'], cyc: 1, h: 0, dist: 25, el: [2, 5, 7],
      set: (U, t) => { U.m4('u_r4', mul(R4(2, 3, 0.35 * t, 0, 1, 0.12 * t), R4(0, 3, 0.28 * Math.sin(0.13 * t), 1, 2, 0.2 * Math.sin(0.09 * t)))); U.f('u_pw', 1); U.f('u_rmax', 3.2); U.f('u_cw', 0); return mul(RX(0.5), RY(0.05 * t)); } },
    { kind: 'sh', lines: harmonics, k: 5.2, alpha: 0.7, pal: ['#5ea8ff', '#9cc8ff', '#ffd0a4', '#ff9e6e'], cyc: 0, h: 2, dist: 19, el: [6, 1, -2],
      set: (U, t) => { const p = t / 2.6, k = Math.floor(p), s = smoother((p - k - 0.45) / 0.55), n = SH_STATES.length, a = ((k % n) + n) % n, b = (a + 1) % n, A = SH_STATES[a], B = SH_STATES[b];
        U.i4('u_lm', A[0], A[1], B[0], B[1]); U.f2('u_kn', shK[a], shK[b]); U.f('u_s', s); return mul(RY(0.18 * t), RX(0.35)); } },
    { kind: 'rope', lines: rope, k: 2.2, alpha: 0.85, pal: ['#9fc3ff', '#cfe0ff', '#ffe2a6', '#f4bd5c'], cyc: 0, h: -1, dist: 24, el: [-3, 2, 6],
      set: (U, t) => { U.f('u_sp', 0.5 * t); U.f('u_tw', 3); U.f('u_rho', 0.42); return mul(RY(0.12 * t), RX(0.55 + 0.2 * Math.sin(0.1 * t))); } },
    { kind: 's3', lines: cell600, k: 4, alpha: 0.6, pal: ['#6fd0ff', '#7f9cff', '#b08cff', '#f3b8ff'], cyc: 0, h: 1, dist: 23, el: [4, 0, 3],
      set: (U, t) => { U.m4('u_r4', R4(0, 3, 0.13 * t, 1, 2, 0.21 * t)); U.f('u_pw', 1.18); U.f('u_rmax', 9); U.f('u_cw', 1); return RY(0.03 * t); } },
    { kind: 'drum', lines: drum, k: 7, alpha: 0.85, pal: ['#4f8dff', '#a9c8ff', '#ffd3b6', '#ff9878'], cyc: 0, h: -3, dist: 25, el: [10, 8, 11],
      set: (U, t) => { const e = (ph) => 0.15 + 0.85 * Math.pow(0.5 + 0.5 * Math.sin(0.23 * t + ph), 3);
        U.f4('u_wt', e(0) * Math.cos(0.55 * 5.5201 * t), e(1.6) * Math.cos(0.55 * 5.1356 * t), e(3.2) * Math.cos(0.55 * 7.0156 * t), e(4.7) * Math.cos(0.55 * 9.761 * t)); return RY(0.06 * t); } },
    { kind: 'klein', lines: klein, k: 2.4, alpha: 0.75, pal: ['#59d2c3', '#5fa8ff', '#8f86ff', '#c792ff'], cyc: 0, h: 0, dist: 21, el: [1, 4, 2],
      set: (U, t) => { U.f('u_gv', 0.25 * t); U.f('u_gu', 0.12 * t); return mul(RY(0.15 * t), RZ(0.25)); } },
    { kind: 'zeta', lines: zetaLines, k: 1, alpha: 0.9, pal: ['#6385c4', '#9fb5de', '#ffdc92', '#ffc35a'], cyc: 0, h: 1, dist: 24, el: [3, 6, 8],
      set: (U, t, rel) => { U.f('u_rev', smooth((rel + 1.5) / 8)); return RY(0.1 * t); } },
    { kind: 'c2', lines: calabiYau, k: 4.2, alpha: 0.55, pal: ['#6cd3ff', '#8f7dff', '#ff8fc8', '#ffc77d'], cyc: 1, h: 2, dist: 24, el: [5, 2, 3],
      set: (U, t) => { U.m4('u_r4', R4(0, 2, 0.07 * t, 1, 3, 0.05 * t)); U.f('u_al', 0.5 + 0.18 * t); return mul(RY(0.08 * t), RX(0.3)); } }
  ];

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
        const data = new Float32Array(f.lines()), vao = gl.createVertexArray(); gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, cornerB); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexB);
        const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        [1, 2, 3].forEach((loc, k) => { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 48, k * 16); gl.vertexAttribDivisor(loc, 1); });
        gl.bindVertexArray(null);
        return { ...f, vao, n: data.length / 12, palF: new Float32Array(f.pal.flatMap(hx)), tint: hx(f.pal[1]) };
      });
    } catch (e) { return no; }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexB); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 2, 1, 3]), gl.STATIC_DRAW);

    let dpr = Math.min(window.devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 1.75), W = 1, H = 1, shift = ui.shift || 0;
    function resize() { W = Math.max(1, Math.round(cv.clientWidth * dpr)); H = Math.max(1, Math.round(cv.clientHeight * dpr)); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } gl.viewport(0, 0, W, H); }
    resize();

    /* ---------- the words ---------- */
    let capNow = -2, capT = 0; const box_ = ui.box || null;
    function caption(i) {
      if (!box_ || i === capNow) return; capNow = i; clearTimeout(capT); box_.classList.add('out');
      if (i < 0) return;
      capT = setTimeout(() => { const s = STOPS[i]; box_.style.setProperty('--acc', s.acc); box_.innerHTML = `<p class="gf-name">${s.name}</p><p class="gf-eq">${s.eq}</p><p class="gf-line">${s.line}</p>`; box_.classList.remove('out'); }, 380);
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
      const eye = outK ? mix(cb, tg.p, 0.5 * smooth(outK)) : cb;
      ptr.sx += (ptr.x - ptr.sx) * 0.04; ptr.sy += (ptr.y - ptr.sy) * 0.04;
      const F = norm(sub(tg.p, eye)), Rv = norm(cross(F, [0, 1, 0]));
      /* a slight bank into the curves of the path */
      const hh = 0.2, acc = scl(add(sub(camAt(t + hh), scl(c0, 2)), camAt(t - hh)), 1 / (hh * hh)), roll = clamp(-dot(acc, Rv) * 0.012, -0.06, 0.06);
      const up = norm(add(scl([0, 1, 0], Math.cos(roll)), scl(Rv, Math.sin(roll))));
      const at = add(tg.p, add(scl(Rv, ptr.sx * 1.6), [0, ptr.sy, 0]));
      const asp = W / H, VP = mul(persp(0.82, asp, 0.5, 400, shift), look(eye, at, up)), focus = Math.hypot(at[0] - eye[0], at[1] - eye[1], at[2] - eye[2]);

      gl.disable(gl.BLEND);
      gl.useProgram(PB.p); gl.uniform2f(PB.u('u_res'), W, H); gl.uniform1f(PB.u('u_shift'), shift);
      gl.uniform3fv(PB.u('u_tint'), mix(figs[tg.i].tint, figs[tg.j].tint, tg.s));
      gl.bindVertexArray(empty); gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const wpx = 1.15 * dpr;
      figs.forEach((f, i) => {
        const rel = wrap(t - i * CYCLE, PER), fade = smooth((rel + TR) / (TR + 0.4)) * (1 - smooth((rel - SW + 0.4) / (TR + 0.4)));
        if (fade < 0.003) return;
        const P = PK[f.kind]; gl.useProgram(P.p);
        const M = mul(T4(CEN[i]), f.set(P, t, rel));
        P.m4('u_m', M); P.m4('u_vp', VP); P.f2('u_res', W, H); P.f('u_w', wpx); P.f('u_focus', focus); P.f('u_ap', 9 * dpr);
        P.f('u_fade', fade * f.alpha); P.f('u_k', f.k); P.f('u_fogA', 40); P.f('u_fogB', 120); P.f('u_cyc', f.cyc);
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
      t += dt; if (outK) outK = Math.min(1, outK + dt / 0.65);
      frame();
      raf = requestAnimationFrame(tick);
    }
    const api = {
      supported: true,
      play() { if (REDUCED || raf || !alive) return; last = 0; raf = requestAnimationFrame(tick); },
      stop() { if (raf) cancelAnimationFrame(raf); raf = 0; },
      outro(done) { if (REDUCED) { if (done) done(); return; } outK = 0.001; setTimeout(() => { if (done) done(); }, 650); },
      resize() { resize(); if (REDUCED || !raf) frame(); },
      shift(x) { shift = x; if (REDUCED || !raf) frame(); },
      /* stop for good and let go of the listeners */
      end() { alive = false; api.stop(); removeEventListener('pointermove', onMove); clearTimeout(capT); },
      /* for checks: jump to a moment of the film (seconds) and draw */
      seek(time) { t = time; frame(); },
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
