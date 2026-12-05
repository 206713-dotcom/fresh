/* Elements — the opening film: mathematics in eight ideas, drawn with tens of thousands of points of light.
   One WebGL2 engine on the page's #stage canvas. It plays only when a student asks for it ("Watch the opening film"
   on the home page), loops behind the start screen with each idea's equation and a line about it, and stops after
   Enter. It is kept dim on purpose: no bright flashes, a soft glow, and every point at about half strength.
     1 Primes       every whole number n at distance n and angle n radians, primes lit: the arms are 22/7 and 355/113
     2 Pythagoras   the points in the squares on the two shorter sides flow into the square on the longest
     3 Euler        a steady turning traced through time: end-on a circle, side-on a sine wave
     4 Integration  strips under a curve, doubled from 4 to 128, settling on the area
     5 Fourier      41 circles turning at whole-number speeds draw the letter E (with the Gibbs ripples at its corners)
     6 Chance       a Galton board: twelve left-or-right bounces each, piling into a bell
     7 Chaos        tens of thousands of points flowing along one path of the Lorenz equations
     8 Infinity     the Mandelbrot set as a landscape, zooming a thousand times into a spiral on its edge
   Every position is worked out in the vertex shader from the point's index and the time, except two small tables
   made once at the start: the Lorenz path (a texture) and the Fourier coefficients of the E (uniforms).
   Additive points in a half-float target, a small bloom and a soft tone curve; fewer points and pixels if frames
   are slow; nothing moves for people who ask for reduced motion.
   API: EL.gfx.stage(canvas) → { to(kind, look), scrub(fn), pointer(x, y), play(), stop(), film(on, ui), outro(done) }
        kind 'home' | 'ig' | 'ma' | 'fm'; look { off: [x, y] in clip space, fit, alpha }; scrub(fn): fn(t, dt) returns
        { film: seconds } or { kind }, with off, fit and alpha. EL.gfx.CH (the ideas), EL.gfx.M (when each starts),
        EL.gfx.TR (the change-over), EL.gfx.music() (a short chord as you enter). */
(function () {
  'use strict';
  const EL = (window.EL = window.EL || {});
  const gfx = (EL.gfx = EL.gfx || {});
  const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const TR = 2.2;
  const I = (s) => '<i>' + s + '</i>', SB = (s) => '<sub>' + s + '</sub>', SP = (s) => '<sup>' + s + '</sup>', T_ = '&#8201;';
  /* cam: e eye, a target, f vertical field of view, d how fast it turns */
  const CH = (gfx.CH = [
    { name: 'Primes', hold: 7.6, acc: '255,206,120', cam: { e: [0, 0.5, 10.4], a: [0, 0, 0], f: 0.66, d: 0.01 },
      eq: ['(' + I('r') + ',' + T_ + I('θ') + ')', T_ + '=' + T_, '(' + I('p') + ',' + T_ + I('p') + ')'],
      line: 'Every prime p, at distance p and angle p radians. The arms are π’s best fractions, 22/7 and 355/113, made visible.',
      who: 'Prime spirals. Why the arms appear goes back to Dirichlet, 1837', story: 'Primes have a shape.' },
    { name: 'Pythagoras', hold: 7.2, acc: '130,215,255', cam: { e: [0.4, 0.3, 10.2], a: [0, 0, 0], f: 0.62, d: 0.008 },
      eq: [I('a') + SP('2'), T_ + '+' + T_ + I('b') + SP('2'), T_ + '=' + T_ + I('c') + SP('2')],
      line: 'The squares on the two shorter sides hold exactly as much as the square on the longest. Every point of the small squares fills the large one.',
      who: 'Pythagoras; proved in Euclid’s Elements, Book I, Proposition 47', story: 'Two squares make a third.' },
    { name: 'Euler', hold: 7.4, acc: '200,160,255', cam: { e: [0, 0.6, -13], a: [0, 0, 0], f: 0.48, d: 0 },
      eq: [I('e') + SP(I('iθ')), T_ + '=' + T_ + 'cos' + T_ + I('θ'), T_ + '+' + T_ + I('i') + T_ + 'sin' + T_ + I('θ')],
      line: 'Turn at a steady speed and you trace a circle. Seen from the side, the same turning is a sine wave. Half a turn gives e^iπ + 1 = 0.',
      who: 'Leonhard Euler, 1748', story: 'A circle is a wave, seen from the side.' },
    { name: 'Integration', hold: 7.2, acc: '120,230,200', cam: { e: [0.3, 0.5, 9.6], a: [0, -0.15, 0], f: 0.62, d: 0.008 },
      eq: ['∫' + SB(I('a')) + SP(I('b')) + T_ + I('f') + '(' + I('x') + ')' + T_ + 'd' + I('x'), T_ + '=' + T_ + 'lim' + T_ + 'Σ' + T_ + I('f') + '(' + I('x') + SB(I('i')) + ')' + T_ + 'Δ' + I('x')],
      line: 'Cut the area under a curve into thin strips and add them up. As the strips get thinner, the sum settles on one number.',
      who: 'Newton and Leibniz, 1670s; made rigorous by Riemann, 1854', story: 'Add up infinitely many thin strips.' },
    { name: 'Fourier', hold: 7.8, acc: '255,170,120', cam: { e: [0, 0, 10.2], a: [0, 0, 0], f: 0.64, d: 0.006 },
      eq: [I('f') + '(' + I('t') + ')', T_ + '=' + T_ + 'Σ' + T_ + I('c') + SB(I('n')) + T_ + I('e') + SP(I('int'))],
      line: 'Any closed drawing, even a letter, is a sum of circles turning at whole-number speeds. Forty-one of them draw this E.',
      who: 'Joseph Fourier, 1807', story: 'Circles on circles can draw anything.' },
    { name: 'Chance', hold: 7.8, acc: '255,140,170', cam: { e: [0, 0, 10.8], a: [0, -0.1, 0], f: 0.66, d: 0.004 },
      eq: [I('φ') + '(' + I('x') + ')', T_ + '=' + T_ + '<span class="fr"><span>1</span><span>√2' + I('π') + '</span></span>', T_ + I('e') + SP('−' + I('x') + '²/2')],
      line: 'Each ball goes left or right at random, twelve times. No one ball can be predicted, yet together they build the same bell every time.',
      who: 'Abraham de Moivre, 1733; Galton’s board, 1889', story: 'Chance, many times over, is predictable.' },
    { name: 'Chaos', hold: 7.2, acc: '120,190,255', cam: { e: [-6.0, 1.0, 7.4], a: [0, 0, 0], f: 0.72, d: 0.03 },
      eq: [I('ẋ') + T_ + '=' + T_ + I('σ') + '(' + I('y') + '−' + I('x') + '),', T_ + I('ẏ') + T_ + '=' + T_ + I('x') + '(' + I('ρ') + '−' + I('z') + ')' + '−' + I('y') + ',', T_ + I('ż') + T_ + '=' + T_ + I('xy') + '−' + I('βz')],
      line: 'Three short equations, and a path that never repeats and never settles. Two starts a hair apart soon end up on different wings.',
      who: 'Edward Lorenz, 1963', story: 'Simple rules, and no two paths alike.' },
    { name: 'Infinity', hold: 8.4, acc: '150,200,255', cam: { e: [0, 0, 10], a: [0, 0, 0], f: 0.62, d: 0 },
      eq: [I('z') + SB(I('n') + '+1'), T_ + '=' + T_ + I('z') + SB(I('n')) + SP('2'), T_ + '+' + T_ + I('c')],
      line: 'Square and add, again and again. The numbers that never escape make a shape with detail at every scale: this is a thousandfold zoom.',
      who: 'Benoît Mandelbrot, 1980', story: 'One line of algebra, detail without end.' }
  ]);
  gfx.TR = TR;
  const M = (gfx.M = [0]); CH.forEach((c, i) => M.push(M[i] + TR + c.hold));
  const CYCLE = (gfx.CYCLE = M[CH.length]);
  /* which idea sits behind each kind of page */
  const KIND = { ig: 1, ma: 3, fm: 7, home: -1 };

  /* ---------- the Fourier coefficients of a block letter E ---------- */
  const FK = 20, NF = 2 * FK + 1;
  function fourierE() {
    const P = [[0, 0], [2.6, 0], [2.6, 0.6], [0.7, 0.6], [0.7, 1.7], [2.2, 1.7], [2.2, 2.3], [0.7, 2.3], [0.7, 3.4], [2.6, 3.4], [2.6, 4], [0, 4], [0, 0]];
    const seg = [], Ms = 1024; let L = 0;
    for (let i = 0; i < P.length - 1; i++) { const l = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); seg.push([L, l, i]); L += l; }
    const z = [];
    for (let m = 0; m < Ms; m++) { const s = (m / Ms) * L; let k = 0; while (k < seg.length - 1 && s > seg[k][0] + seg[k][1]) k++; const [s0, l, i] = seg[k], f = (s - s0) / l; z.push([P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]); }
    let cx = 0, cy = 0; z.forEach((p) => { cx += p[0]; cy += p[1]; }); cx /= Ms; cy /= Ms;
    const S = 1.12, out = new Float32Array(NF * 4);
    const order = [0]; for (let k = 1; k <= FK; k++) order.push(k, -k);
    order.forEach((k, j) => {
      let re = 0, im = 0;
      if (k !== 0) for (let m = 0; m < Ms; m++) { const a = (-2 * Math.PI * k * m) / Ms, x = z[m][0] - cx, y = z[m][1] - cy; re += x * Math.cos(a) - y * Math.sin(a); im += x * Math.sin(a) + y * Math.cos(a); }
      out[j * 4] = k; out[j * 4 + 1] = (re / Ms) * S; out[j * 4 + 2] = (im / Ms) * S; out[j * 4 + 3] = 0;
    });
    return out;
  }
  /* ---------- one long path of the Lorenz equations, scaled to the scene: 16 384 points, z up ---------- */
  function lorenzPath() {
    const n = 16384, out = new Float32Array(n * 4), s = 10, r = 28, b = 8 / 3, h = 0.005;
    let x = 1, y = 1, z = 1;
    const f = (x, y, z) => [s * (y - x), x * (r - z) - y, x * y - b * z];
    const step = () => {
      const k1 = f(x, y, z), k2 = f(x + (h / 2) * k1[0], y + (h / 2) * k1[1], z + (h / 2) * k1[2]), k3 = f(x + (h / 2) * k2[0], y + (h / 2) * k2[1], z + (h / 2) * k2[2]), k4 = f(x + h * k3[0], y + h * k3[1], z + h * k3[2]);
      x += (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); z += (h / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
    };
    for (let i = 0; i < 1500; i++) step();
    for (let i = 0; i < n; i++) { step(); out[i * 4] = x * 0.1; out[i * 4 + 1] = (z - 25.5) * 0.1; out[i * 4 + 2] = y * 0.1; out[i * 4 + 3] = 1; }
    return out;
  }

  /* ---------- the particles ---------- */
  const VS = `#version 300 es
precision highp float;
precision highp int;
uniform float uN, uTA, uTB, uMix, uTime, uPx, uAsp, uWarp, uFade, uMaxPx;
uniform int uA, uB;
uniform mat4 uVP;
uniform vec4 uPtr, uPulse, uLook;
uniform vec4 uFc[${NF}];
uniform highp sampler2D uLz;
out vec3 vCol;
const float PI = 3.14159265, TAU = 6.28318531;
struct F { vec3 p; vec3 c; float s; };
uint hs(uint x) { x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16; return x; }
float rn(uint i, uint s) { return float(hs(i * 0x9e3779b1u + hs(s + 0x632be5abu)) >> 8) * (1.0 / 16777216.0); }
float gs(uint i, uint s) { return sqrt(-2.0 * log(max(rn(i, s), 1e-7))) * cos(TAU * rn(i, s + 1u)); }
vec3 ball(uint i, uint s) { return vec3(gs(i, s), gs(i, s + 2u), gs(i, s + 4u)); }
vec3 hsv(float h, float s, float v) { vec3 k = clamp(abs(fract(h + vec3(0.0, 2.0, 1.0) / 3.0) * 6.0 - 3.0) - 1.0, 0.0, 1.0); return v * mix(vec3(1.0), k, s); }

F stars(uint id) {
  F f;
  float z = rn(id, 1u) * 2.0 - 1.0, ph = TAU * rn(id, 2u), r = sqrt(max(0.0, 1.0 - z * z));
  f.p = vec3(r * cos(ph), z * 0.8, r * sin(ph)) * (24.0 + 16.0 * rn(id, 3u));
  float m = pow(rn(id, 4u), 8.0), tw = 0.75 + 0.25 * sin(uTime * (0.6 + 1.7 * rn(id, 5u)) + TAU * rn(id, 6u));
  f.c = mix(vec3(0.55, 0.65, 1.0), vec3(0.9, 0.92, 1.0), rn(id, 7u)) * (0.035 + 1.1 * m) * tw;
  f.s = 0.07 + 0.2 * m;
  return f;
}

/* 1 primes: n at (n, n) in polar coordinates */
bool prime(uint n) {
  if (n < 2u) return false;
  if (n < 4u) return true;
  if ((n & 1u) == 0u) return false;
  for (uint k = 3u; k < 1024u; k += 2u) { if (k * k > n) return true; if (n % k == 0u) return false; }
  return true;
}
F sPrimes(uint id, float t) {
  F f; uint n = id + 1u; float fn = float(n);
  float zoom = exp(mix(log(360.0), log(uN), smoothstep(0.8, 8.2, t)));
  float a = fn + 0.035 * t, s = 4.5 / zoom;
  f.p = vec3(cos(a), sin(a), 0.0) * fn * s + vec3(0.0, 0.0, (rn(id, 3u) - 0.5) * 0.06);
  float far = smoothstep(zoom * 1.08, zoom * 0.82, fn);
  if (prime(n)) { f.c = mix(vec3(1.0, 0.74, 0.38), vec3(0.78, 0.88, 1.0), rn(id, 4u)) * (0.55 + 0.55 * rn(id, 5u)) * far; f.s = 0.05; }
  else { f.c = vec3(0.18, 0.32, 0.8) * 0.2 * smoothstep(4000.0, 700.0, zoom) * far; f.s = 0.042; }
  return f;
}

/* 2 Pythagoras: right angle at C(0,0), B(4,0), A(0,3); squares outward; the small squares' points flow into the big one */
const vec2 PY[24] = vec2[24](vec2(0.0, 0.0), vec2(4.0, 0.0), vec2(4.0, 0.0), vec2(0.0, 3.0), vec2(0.0, 3.0), vec2(0.0, 0.0),
  vec2(0.0, 0.0), vec2(-3.0, 0.0), vec2(-3.0, 0.0), vec2(-3.0, 3.0), vec2(-3.0, 3.0), vec2(0.0, 3.0),
  vec2(0.0, 0.0), vec2(0.0, -4.0), vec2(0.0, -4.0), vec2(4.0, -4.0), vec2(4.0, -4.0), vec2(4.0, 0.0),
  vec2(4.0, 0.0), vec2(7.0, 4.0), vec2(7.0, 4.0), vec2(3.0, 7.0), vec2(3.0, 7.0), vec2(0.0, 3.0));
F sPyth(uint id, float t) {
  F f; float u = (float(id) + 0.5) / uN, k = 0.52; vec2 off = vec2(-2.0, -1.5);
  if (u < 0.93) {
    float w = u / 0.93, s1 = rn(id, 11u), s2 = rn(id, 12u);
    bool onA = w < 9.0 / 25.0;
    vec2 q = onA ? vec2(-3.0 * s1, 3.0 * s2) : vec2(4.0 * s1, -4.0 * s2);
    vec2 tg = onA ? vec2(s1, s2 * 9.0 / 25.0) : vec2(s1, 9.0 / 25.0 + s2 * 16.0 / 25.0);
    vec2 big = vec2(0.0, 3.0) + tg.x * vec2(4.0, -3.0) + tg.y * vec2(3.0, 4.0);
    float d = rn(id, 13u), e = clamp((t - 3.4 - 1.8 * d) / 1.7, 0.0, 1.0); e = e * e * (3.0 - 2.0 * e);
    vec2 dir = big - q, pp = normalize(vec2(-dir.y, dir.x) + 1e-5);
    vec2 pos = mix(q, big, e) + pp * sin(PI * e) * 0.7;
    f.p = vec3((pos + off) * k, (rn(id, 14u) - 0.5) * 0.05 + sin(PI * e) * 0.4);
    vec3 col = onA ? vec3(0.32, 0.82, 1.0) : vec3(0.62, 0.5, 1.0);
    f.c = col * (0.5 + 0.35 * rn(id, 15u)) * (1.0 + 0.8 * sin(PI * e));
    f.s = 0.045;
  } else {
    float w = (u - 0.93) / 0.07 * 12.0; int sg = int(min(floor(w), 11.0)); float fr = fract(w);
    vec2 p = mix(PY[sg * 2], PY[sg * 2 + 1], fr);
    float on = sg < 9 ? 1.0 : smoothstep(2.6, 3.6, t);
    f.p = vec3((p + off) * k, 0.0);
    f.c = vec3(0.9, 0.94, 1.0) * 0.85 * on;
    f.s = 0.045;
  }
  return f;
}

/* 3 Euler: a helix through time; the camera swings from end-on (a circle) to side-on (a wave) */
F sEuler(uint id, float t) {
  F f; float u = (float(id) + 0.5) / uN, R = 1.75;
  float run = mod(t * 1.4, 8.0 * PI) - 4.0 * PI;
  if (u < 0.88) {
    float th = (u / 0.88) * 8.0 * PI - 4.0 * PI;
    float near = exp(-pow((th - run) / 0.4, 2.0));
    f.p = vec3(R * cos(th), R * sin(th), th * 0.31) + ball(id, 22u) * 0.022;
    f.c = hsv(fract(th / TAU), 0.5, 1.0) * (0.32 + 0.22 * rn(id, 21u)) + vec3(1.0, 0.95, 0.85) * near * 2.2;
    f.s = 0.042 + 0.05 * near;
  } else if (u < 0.95) {
    float a = TAU * rn(id, 23u);
    f.p = vec3(R * cos(a), R * sin(a), 0.0);
    f.c = vec3(1.0, 0.85, 0.5) * 0.35; f.s = 0.04;
  } else {
    float w = rn(id, 24u) * 2.0 - 1.0, which = rn(id, 25u);
    f.p = which < 0.5 ? vec3(0.0, 0.0, w * 4.2 * PI * 0.31) : which < 0.75 ? vec3(w * 2.6, 0.0, 0.0) : vec3(0.0, w * 2.6, 0.0);
    f.c = vec3(0.7, 0.75, 1.0) * 0.18; f.s = 0.035;
  }
  return f;
}

/* 4 integration: Riemann strips under a curve, doubling from 4 to 128 */
float curveF(float x) { return 0.8 + 0.9 * sin(1.2 * x) + 0.25 * x; }
vec2 strip(float s, float v, float n) {
  float j = floor(s * n), sx = 0.05 + 0.9 * fract(s * n), x = (j + sx) / n * 4.0, top = curveF((j + 0.5) / n * 4.0);
  return vec2(-3.0 + x * 1.5, -1.75 + v * top * 1.32);
}
F sCalc(uint id, float t) {
  F f; float u = (float(id) + 0.5) / uN;
  if (u < 0.9) {
    float lev = clamp((t - 2.0) / 1.05, 0.0, 5.0), l0 = min(floor(lev), 4.0), fr = smoothstep(0.1, 0.9, lev - l0);
    float n0 = 4.0 * exp2(l0), s = rn(id, 31u), v = pow(rn(id, 32u), 0.8);
    vec2 p = mix(strip(s, v, n0), strip(s, v, n0 * 2.0), fr);
    f.p = vec3(p, (rn(id, 33u) - 0.5) * 0.06);
    float edge = smoothstep(0.86, 1.0, v);
    f.c = mix(vec3(0.15, 0.45, 1.0), vec3(0.4, 0.95, 0.85), v) * (0.32 + 0.6 * edge);
    f.s = 0.042;
  } else if (u < 0.97) {
    float x = rn(id, 34u) * 4.0;
    f.p = vec3(-3.0 + x * 1.5, -1.75 + curveF(x) * 1.32, 0.0);
    f.c = vec3(1.0, 0.82, 0.45) * 1.1; f.s = 0.05;
  } else {
    f.p = vec3(-3.4 + rn(id, 35u) * 6.8, -1.75, 0.0);
    f.c = vec3(0.7, 0.75, 1.0) * 0.25; f.s = 0.035;
  }
  return f;
}

/* 5 Fourier: the letter E drawn by circles on circles */
vec2 fsum(float u, int upto) {
  vec2 z = vec2(0.0);
  for (int k = 0; k < ${NF}; k++) { if (k >= upto) break; vec4 c = uFc[k]; float a = TAU * c.x * u, ca = cos(a), sa = sin(a); z += vec2(c.y * ca - c.z * sa, c.y * sa + c.z * ca); }
  return z;
}
F sFourier(uint id, float t) {
  F f; float u = (float(id) + 0.5) / uN, head = clamp((t - 1.4) / 5.6, 0.0, 1.0);
  vec2 off = vec2(0.0, 0.0);
  if (u < 0.74) {
    float s = u / 0.74; vec2 z = fsum(s, ${NF});
    float since = head - s, on = since >= 0.0 ? 0.42 + 1.6 * exp(-since * 14.0) : 0.02;
    f.p = vec3(z + off, (rn(id, 41u) - 0.5) * 0.04);
    f.c = mix(vec3(1.0, 0.62, 0.38), vec3(1.0, 0.9, 0.75), rn(id, 42u)) * on;
    f.s = 0.044;
  } else if (u < 0.97) {
    float w = (u - 0.74) / 0.23; int k = 1 + int(min(floor(w * ${NF - 1}.0), ${NF - 2}.0));
    vec2 ctr = fsum(head, k); vec4 c = uFc[k]; float r = length(c.yz), a = TAU * rn(id, 43u);
    f.p = vec3(ctr + r * vec2(cos(a), sin(a)) + off, 0.0);
    f.c = vec3(0.45, 0.7, 1.0) * (0.06 + 0.5 * min(r, 0.6)) * (1.0 - 0.5 * head * head);
    f.s = 0.035;
  } else {
    float w = (u - 0.97) / 0.03 * 12.0; int k = int(min(floor(w), 11.0)); float fr = fract(w);
    vec2 a = fsum(head, k + 1), b = fsum(head, k + 2);
    f.p = vec3(mix(a, b, fr) + off, 0.0);
    f.c = vec3(0.9, 0.95, 1.0) * 0.5; f.s = 0.04;
  }
  return f;
}

/* 6 chance: a Galton board of twelve rows, filling bins in binomial proportion */
const float PB[13] = float[13](1.0, 12.0, 66.0, 220.0, 495.0, 792.0, 924.0, 792.0, 495.0, 220.0, 66.0, 12.0, 1.0);
F sGalton(uint id, float t) {
  F f; float u = (float(id) + 0.5) / uN, dx = 0.42, top = 2.95, rowH = 0.19, floorY = -3.0, HM = 2.35;
  if (u < 0.92) {
    float w = u / 0.92, acc = 0.0, pb = 1.0 / 4096.0; int b = 12;
    for (int k = 0; k < 13; k++) { float p = PB[k] / 4096.0; if (w < acc + p) { b = k; pb = p; break; } acc += p; }
    float q = clamp((w - acc) / pb, 0.0, 1.0);
    float tau = 0.3 + 4.9 * (q * 0.86 + 0.14 * rn(id, 51u)), fall = 1.2, age = t - tau;
    vec2 pos; float glow = 0.0;
    if (age < 0.0) { f.p = vec3(0.0, top + 0.5, 0.0); f.c = vec3(0.0); f.s = 0.0; return f; }
    if (age < fall) {
      float rf = age / fall * 12.0; int r = int(min(floor(rf), 11.0)); float fr = fract(rf);
      int rights = 0, before = 0; bool next = false;
      for (int k = 0; k < 12; k++) {
        bool R = rn(id, 60u + uint(k)) * float(12 - k) < float(b - rights);
        if (k < r) { if (R) rights++; } else { next = R; before = rights; break; }
      }
      float x0 = (2.0 * float(before) - float(r)) * dx * 0.5, x1 = x0 + (next ? 0.5 : -0.5) * dx;
      float e = fr * fr * (3.0 - 2.0 * fr);
      pos = vec2(mix(x0, x1, e), top - (float(r) + fr) * rowH + 0.05 * sin(PI * fr));
      glow = 1.0;
    } else {
      float drop = clamp((age - fall) / 0.4, 0.0, 1.0);
      float x = (float(b) - 6.0) * dx + (rn(id, 52u) - 0.5) * dx * 0.78, y = floorY + q * HM * PB[b] / 924.0 + 0.02;
      pos = vec2(x, mix(top - 12.0 * rowH, y, drop * drop));
      glow = 1.0 - drop;
    }
    f.p = vec3(pos, (rn(id, 53u) - 0.5) * 0.06);
    f.c = mix(vec3(1.0, 0.5, 0.7), vec3(1.0, 0.82, 0.55), rn(id, 54u)) * (0.38 + 0.25 * rn(id, 55u) + 0.9 * glow);
    f.s = 0.042;
  } else if (u < 0.96) {
    float w = rn(id, 56u) * 78.0; float r = floor((sqrt(8.0 * w + 1.0) - 1.0) * 0.5); float j = floor(w - r * (r + 1.0) * 0.5);
    f.p = vec3((j - r * 0.5) * dx, top - r * rowH - rowH * 0.5, 0.0);
    f.c = vec3(0.75, 0.8, 1.0) * 0.4; f.s = 0.04;
  } else {
    float x = (rn(id, 57u) * 2.0 - 1.0) * 3.1;
    f.p = vec3(x, floorY + HM * exp(-x * x / (6.0 * dx * dx)) + 0.04, 0.0);
    f.c = vec3(1.0, 0.92, 0.7) * 1.2 * smoothstep(5.4, 6.6, t); f.s = 0.05;
  }
  return f;
}

/* 7 chaos: points flowing along one Lorenz path, read from a texture */
vec3 lz(float k) {
  k = mod(k, 16384.0); int i = int(k), j = (i + 1) % 16384; float fr = fract(k);
  return mix(texelFetch(uLz, ivec2(i % 128, i / 128), 0).xyz, texelFetch(uLz, ivec2(j % 128, j / 128), 0).xyz, fr);
}
F sLorenz(uint id, float t) {
  F f; float k = rn(id, 71u) * 16384.0 + t * 95.0;
  vec3 p = lz(k), d = lz(k + 3.0) - p;
  f.p = p + ball(id, 72u) * 0.012;
  f.c = mix(vec3(0.3, 0.62, 1.0), vec3(1.0, 0.72, 0.36), smoothstep(-0.9, 0.9, p.x * 1.3)) * (0.3 + 0.25 * rn(id, 73u)) * (0.6 + length(d) * 3.5);
  f.s = 0.04;
  return f;
}

/* 8 infinity: the Mandelbrot set as a landscape, zooming into the seahorse valley */
F sMandel(uint id, float t) {
  F f; float G = floor(sqrt(uN * 1.6)), Gy = floor(uN / G), fi = float(id);
  if (fi >= G * Gy) { f.p = vec3(0.0); f.c = vec3(0.0); f.s = 0.0; return f; }
  float gx = (mod(fi, G) + rn(id, 81u) - 0.5) / (G - 1.0) * 2.0 - 1.0, gy = (floor(fi / G) + rn(id, 82u) - 0.5) / (Gy - 1.0) * 2.0 - 1.0;
  float zf = smoothstep(4.0, 10.6, t), sc = exp(mix(log(1.6), log(0.0017), zf));
  vec2 ctr = mix(vec2(-0.6, 0.0), vec2(-0.74364388703, 0.13182590421), smoothstep(0.0, 0.3, zf));
  vec2 c = ctr + vec2(gx, gy / 1.6) * sc, z = vec2(0.0);
  int MX = 80 + int(zf * 150.0); float it = 0.0, m2 = 0.0;
  for (int i = 0; i < 240; i++) { if (i >= MX) break; z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c; m2 = dot(z, z); if (m2 > 256.0) break; it += 1.0; }
  bool inside = m2 <= 256.0;
  float nu = inside ? 0.0 : it + 1.0 - log2(max(1.0, log2(m2) * 0.5)), h = inside ? 0.0 : pow(clamp(nu / float(MX), 0.0, 1.0), 0.45);
  f.p = vec3(gx * 3.4, -gy * 2.12, h * 0.35);
  vec3 pal = 0.5 + 0.5 * cos(TAU * (nu * 0.02 + vec3(0.58, 0.64, 0.82)));
  float edge = smoothstep(1.0, 0.8, abs(gx)) * smoothstep(1.0, 0.78, abs(gy));
  f.c = (inside ? vec3(0.04, 0.07, 0.2) * 0.35 : pal * (0.06 + 1.25 * h * h)) * edge;
  f.s = 0.05;
  return f;
}

F form(int k, uint id, float t) {
  if (k == 0) return sPrimes(id, t);
  if (k == 1) return sPyth(id, t);
  if (k == 2) return sEuler(id, t);
  if (k == 3) return sCalc(id, t);
  if (k == 4) return sFourier(id, t);
  if (k == 5) return sGalton(id, t);
  if (k == 6) return sLorenz(id, t);
  if (k == 7) return sMandel(id, t);
  return stars(id);
}

void main() {
  uint id = uint(gl_VertexID);
  F a = form(uA, id, uTA), r = a;
  if (uMix > 0.0) {
    F b = form(uB, id, uTB);
    float d = rn(id, 250u);
    if (uA == 7 && uB == 0) {   /* the end is a beginning: everything falls to a point and bursts out again */
      float fall = smoothstep(0.0, 0.42, uMix - 0.05 * d), out1 = smoothstep(0.48, 1.0, uMix - 0.1 * d + 0.05);
      r.p = mix(mix(a.p, ball(id, 251u) * 0.14, fall * fall), b.p, out1);
      r.c = mix(a.c * (1.0 - 0.55 * fall), b.c, out1);
      r.s = mix(a.s, b.s, out1);
    } else {
      float e = clamp((uMix - d * 0.45) / 0.55, 0.0, 1.0); e = e * e * (3.0 - 2.0 * e);
      r.p = mix(a.p, b.p, e) + ball(id, 252u) * (0.3 + 0.08 * length(a.p - b.p)) * sin(PI * e);
      r.c = mix(a.c, b.c, e) * (1.0 + 0.15 * sin(PI * e));
      r.s = mix(a.s, b.s, e);
    }
  }
  vec4 cl = uVP * vec4(r.p, 1.0);
  if (cl.w < 0.05 || r.s <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; vCol = vec3(0.0); return; }
  vec2 nd = cl.xy / cl.w;
  float gain = uFade, size = 1.0;
  if (uPtr.z > 0.001) {     /* the pointer: a small lens */
    vec2 q = vec2(nd.x * uAsp, nd.y), bv = q - uPtr.xy; float bl = length(bv) + 1e-5, te = uPtr.w;
    float im = 0.5 * (bl + sqrt(bl * bl + 4.0 * te * te)), uu = bl / te;
    q = uPtr.xy + bv / bl * mix(bl, im, uPtr.z);
    nd = vec2(q.x / uAsp, q.y);
    gain *= mix(1.0, min(0.5 * ((uu * uu + 2.0) / (uu * sqrt(uu * uu + 4.0)) + 1.0), 1.5), uPtr.z);
  }
  if (uPulse.w > 0.0) {
    vec2 q = vec2(nd.x * uAsp, nd.y), dq = q - uPulse.xy; float dl = length(dq) + 1e-5;
    float ring = exp(-pow((dl - uPulse.z * 1.2) / 0.07, 2.0)) * uPulse.w;
    q += dq / dl * ring * 0.035; nd = vec2(q.x / uAsp, q.y); gain *= 1.0 + ring * 0.4;
  }
  if (uWarp > 0.0) { float w = uWarp * uWarp; nd *= 1.0 + 2.6 * w; size *= 1.0 + 1.2 * w; gain *= 1.0 - 0.8 * uWarp; }
  nd = uLook.xy + nd * uLook.z;   /* where the picture sits on the page, and how big */
  size *= mix(1.0, uLook.z, 0.5);
  gl_Position = vec4(nd * cl.w, cl.z, cl.w);
  float px = r.s * uPx / cl.w * size;
  if (px < 1.4) { gain *= (px / 1.4) * (px / 1.4); px = 1.4; }
  gl_PointSize = min(px, uMaxPx);
  vCol = r.c * gain * pow(65536.0 / uN, 0.7) * uLook.w;
}`;
  const FS = `#version 300 es
precision mediump float;
in vec3 vCol; uniform float uDirect; out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q);
  if (d > 1.0) discard;
  vec3 c = vCol * max(exp(-d * 4.0) - 0.0183, 0.0);
  o = vec4(c, uDirect * max(c.r, max(c.g, c.b)));
}`;
  const QV = `#version 300 es
out vec2 v;
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); v = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
  const DOWN = `#version 300 es
precision mediump float;
uniform sampler2D uT; uniform vec2 uTx; uniform float uKnee; in vec2 v; out vec4 o;
void main() {
  vec3 c = (texture(uT, v + uTx * vec2(-1.0, -1.0)).rgb + texture(uT, v + uTx * vec2(1.0, -1.0)).rgb + texture(uT, v + uTx * vec2(-1.0, 1.0)).rgb + texture(uT, v + uTx).rgb) * 0.25;
  o = vec4(max(c - uKnee, 0.0), 1.0);
}`;
  const UP = `#version 300 es
precision mediump float;
uniform sampler2D uT, uAdd; uniform vec2 uTx; in vec2 v; out vec4 o;
void main() {
  vec3 c = texture(uT, v).rgb * 4.0
    + (texture(uT, v + vec2(uTx.x, 0.0)).rgb + texture(uT, v - vec2(uTx.x, 0.0)).rgb + texture(uT, v + vec2(0.0, uTx.y)).rgb + texture(uT, v - vec2(0.0, uTx.y)).rgb) * 2.0
    + texture(uT, v + uTx).rgb + texture(uT, v - uTx).rgb + texture(uT, v + vec2(uTx.x, -uTx.y)).rgb + texture(uT, v + vec2(-uTx.x, uTx.y)).rgb;
  o = vec4(c / 16.0 + texture(uAdd, v).rgb, 1.0);
}`;
  const COMP = `#version 300 es
precision mediump float;
uniform sampler2D uS, uBl; uniform float uExpo, uBloom, uFlash, uSeed; in vec2 v; out vec4 o;
void main() {
  vec3 c = texture(uS, v).rgb + texture(uBl, v).rgb * uBloom + uFlash;
  c = vec3(1.0) - exp(-c * uExpo);
  vec2 g = v - 0.5; c *= 1.0 - 0.35 * dot(g, g);
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uSeed) * 43758.5453) - 0.5) * 0.008;
  o = vec4(max(c, 0.0), 1.0);
}`;

  const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

  gfx.stage = function (cv) {
    const no = { supported: false, to() {}, scrub() {}, pointer() {}, play() {}, stop() {}, film() {}, outro(d) { if (d) d(); } };
    let gl = null;
    try { gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
    if (!gl) return no;
    function shader(type, src) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) { console.warn('[elements] shader:', gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    function program(vs, fs) {
      const a = shader(gl.VERTEX_SHADER, vs), b = shader(gl.FRAGMENT_SHADER, fs); if (!a || !b) return null;
      const p = gl.createProgram(); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn('[elements] link:', gl.getProgramInfoLog(p)); return null; }
      const u = {}, nu = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < nu; i++) { const inf = gl.getActiveUniform(p, i); u[inf.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, inf.name); }
      return { p, u };
    }
    const PP = program(VS, FS), PD = program(QV, DOWN), PU = program(QV, UP), PC = program(QV, COMP);
    if (!PP || !PD || !PU || !PC) return no;
    const vao = gl.createVertexArray();
    const maxPx = (gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE) || [1, 64])[1] || 64;
    const hasF = !!gl.getExtension('EXT_color_buffer_float');
    let IF = hasF ? gl.RGBA16F : gl.RGBA8, TY = hasF ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, direct = false;
    /* the two tables */
    const FC = fourierE();
    const lzTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, lzTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 128, 128, 0, gl.RGBA, gl.FLOAT, lorenzPath());

    let W = 2, H = 2, dpr = 1, scale = 1, NMAX = 65536, N = 65536, rtS = null, lv = [], quality = 'film';
    if (Math.min(innerWidth, innerHeight) < 700 || (navigator.hardwareConcurrency || 8) <= 4) NMAX = N = 32768;
    N = Math.min(NMAX, 40000); quality = 'page';         /* pages until the start screen asks for the film */
    function target(w, h) {
      const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, IF, w, h, 0, gl.RGBA, TY, null);
      const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      if (!ok) { gl.deleteFramebuffer(fb); gl.deleteTexture(tex); return null; }
      return { tex, fb, w, h };
    }
    const drop = (t) => { if (t) { gl.deleteFramebuffer(t.fb); gl.deleteTexture(t.tex); } };
    function targets() {
      drop(rtS); lv.forEach((l) => { drop(l.d); drop(l.u); }); rtS = null; lv = [];
      if (direct) return;
      rtS = target(W, H);
      if (!rtS && IF !== gl.RGBA8) { IF = gl.RGBA8; TY = gl.UNSIGNED_BYTE; rtS = target(W, H); }
      if (!rtS) { direct = true; return; }
      let w = W, h = H;
      for (let i = 0; i < 4; i++) { w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); const d = target(w, h), u = target(w, h); if (!d || !u) { direct = true; return; } lv.push({ d, u }); }
    }
    /* the backdrop behind the pages draws fewer pixels and points than the film */
    function resize() {
      const cw = cv.clientWidth || innerWidth, ch = cv.clientHeight || innerHeight, q = quality === 'film' ? 1 : 0.72;
      dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.2e6 / Math.max(1, cw * ch))) * scale * q;
      const nw = Math.max(2, Math.round(cw * dpr)), nh = Math.max(2, Math.round(ch * dpr));
      if (nw === W && nh === H && (rtS || direct)) return;
      W = cv.width = nw; H = cv.height = nh; targets();
      if (REDUCED || !running) draw(performance.now(), 0);
    }

    /* ---------- time: the film, or one idea held, or a scrub ---------- */
    let T = 0;                                          /* film time while the film plays */
    let mode = 'hold', scrubFn = null, held = -1, heldT = TR, prev = null, swapAt = -1e9;
    const look = { off: [0, 0], fit: 1, alpha: 1 }, want = { off: [0, 0], fit: 1, alpha: 1 };
    function state(Tf) {
      const cyc = Math.floor(Tf / CYCLE), t = Tf - cyc * CYCLE;
      let i = 0; while (i < CH.length - 1 && t >= M[i + 1]) i++;
      const loc = t - M[i], s = { i, loc, a: i, ta: loc, b: i, tb: loc, mix: 0 };
      if (loc < TR) {
        if (i === 0 && cyc === 0) Object.assign(s, { a: 9, ta: 0, mix: loc / TR });
        else { const from = (i + CH.length - 1) % CH.length; Object.assign(s, { a: from, ta: loc + TR + CH[from].hold, mix: loc / TR }); }
      }
      return s;
    }
    /* holding one idea: its own clock runs and loops; changing idea flows across in TR seconds */
    function heldState(now, dt) {
      heldT += dt; const c = CH[held];
      if (heldT > TR + c.hold) heldT = TR + 0.6;
      const s = { i: held, loc: heldT, a: held, ta: heldT, b: held, tb: heldT, mix: 0 };
      if (prev) { const k = (now - swapAt) / 1000 / TR; if (k >= 1) prev = null; else { prev.t += dt; Object.assign(s, { a: prev.k, ta: prev.t, mix: k }); } }
      return s;
    }
    function camOf(k, t) {
      const c = CH[k === 9 ? 0 : k].cam, a = c.a;
      let e = c.e;
      if (k === 9) e = lerp3(a, e, 2.4);
      if (k === 2) { const g = ease((t - 2.6) / 4.2) * Math.PI * 0.5; return { e: [13 * Math.sin(g) + 0.4, 0.6 + 0.4 * Math.sin(g), -13 * Math.cos(g)], a, f: c.f }; }
      const dx = e[0] - a[0], dz = e[2] - a[2], ang = (c.d == null ? 0.02 : c.d) * (t - 4);
      const ca = Math.cos(ang), sa = Math.sin(ang);
      return { e: [a[0] + dx * ca - dz * sa, e[1] + 0.05 * Math.sin(t * 0.37), a[2] + dx * sa + dz * ca], a, f: c.f };
    }

    /* ---------- the words and the dots (the start screen gives the boxes) ---------- */
    let box = null, dotsEl = null, capNow = -2, capTimer = 0, dotNow = -1;
    const capHTML = (i) => { const c = CH[i]; return `<div><p class="gf-eq">${c.eq.map((h, k) => `<span style="--i:${k}">${h}</span>`).join('')}</p><p class="gf-line">${c.line}</p><p class="gf-who">${c.who}</p></div>`; };
    function caption(i) {
      if (!box || i === capNow) return;
      const was = capNow; capNow = i; clearTimeout(capTimer);
      if (i < 0) { box.classList.add('out'); return; }
      const put = () => { if (capNow !== i || !box) return; box.style.setProperty('--acc', CH[i].acc); box.innerHTML = capHTML(i); box.classList.remove('out'); };
      if (was < 0) put(); else { box.classList.add('out'); capTimer = setTimeout(put, 600); }
    }
    function dots(i) {
      if (!dotsEl || i === dotNow) return; dotNow = i;
      dotsEl.style.setProperty('--acc', CH[i].acc);
      dotsEl.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
    }
    let still = 0;
    function go(j) {
      j = Math.max(0, Math.min(CH.length - 1, j | 0));
      if (REDUCED) { still = j; draw(performance.now(), 0); return; }
      T = Math.floor(T / CYCLE) * CYCLE + M[j] + TR * 0.02;
    }

    /* ---------- the pointer: a small lens; a tap: a ripple ---------- */
    const ptr = { x: 0, y: 0, s: 0, last: -1e9 }; let pulse = null;

    /* ---------- drawing ---------- */
    let warpAt = 0, alive = true, raf = 0, last = -1, running = false, lastDraw = performance.now(), fadeIn = REDUCED ? 1 : 0;
    function draw(now, dt) {
      let s, Tf;
      if (REDUCED && mode === 'film') { Tf = M[still] + TR + CH[still].hold * 0.55; s = state(Tf); }
      else if (mode === 'scrub' && scrubFn) {
        const r = scrubFn(now / 1000, dt) || {};
        if (r.off) want.off = r.off; if (r.fit != null) want.fit = r.fit; if (r.alpha != null) want.alpha = r.alpha;
        if (r.film != null) { Tf = REDUCED ? r.film : r.film; s = state(Tf); prev = null; held = -1; }
        else { const k = r.kind != null && KIND[r.kind] != null ? KIND[r.kind] : -1; if (k >= 0) { if (held !== k) setHeld(k, now); s = heldState(now, dt); } else { T += dt * 0.6; s = state(T); } }
      } else if (mode === 'hold' && held >= 0) s = heldState(now, dt);
      else { Tf = T; s = state(T); }
      Tf = Tf == null ? s.loc : Tf;
      /* the look eases towards where the page wants the picture */
      const k = REDUCED ? 1 : 1 - Math.exp(-dt * 3.2);
      look.off[0] += (want.off[0] - look.off[0]) * k; look.off[1] += (want.off[1] - look.off[1]) * k;
      look.fit += (want.fit - look.fit) * k; look.alpha += (want.alpha - look.alpha) * k;
      const m = ease(s.mix), ca = camOf(s.a, s.ta), cb = camOf(s.b, s.tb);
      const eye = lerp3(ca.e, cb.e, m), at = lerp3(ca.a, cb.a, m), f0 = ca.f + (cb.f - ca.f) * m;
      const as = W / H; let ty = Math.tan(f0 / 2);
      if (as < 1.25) ty *= Math.min(1.9, 1.25 / as);                                  /* narrow screens: widen the view */
      const zf = norm([eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]]), xr = norm(cross([0, 1, 0], zf)), yu = cross(zf, xr);
      const V = [xr[0], yu[0], zf[0], 0, xr[1], yu[1], zf[1], 0, xr[2], yu[2], zf[2], 0, -dot(xr, eye), -dot(yu, eye), -dot(zf, eye), 1];
      const fy = 1 / ty, nr = 0.05, fr = 200, P = [fy / as, 0, 0, 0, 0, fy, 0, 0, 0, 0, (fr + nr) / (nr - fr), -1, 0, 0, (2 * fr * nr) / (nr - fr), 0];
      const VP = new Float32Array(16);
      for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let x = 0; for (let q = 0; q < 4; q++) x += P[q * 4 + r] * V[c * 4 + q]; VP[c * 4 + r] = x; }
      const pOn = !REDUCED && now - ptr.last < 1600 ? 1 : 0; ptr.s += (pOn - ptr.s) * Math.min(1, dt * 4);
      let pu = [0, 0, 0, 0];
      if (pulse) { const age = (now - pulse.t0) / 1000; if (age > 1.4) pulse = null; else pu = [pulse.x, pulse.y, age, 1 - age / 1.4]; }
      let warp = 0;
      if (warpAt) { const q = Math.min(1, (now - warpAt) / 1400); warp = Math.sin(Math.PI * q) * 0.4; if (q >= 1) warpAt = 0; }
      fadeIn = Math.min(1, fadeIn + dt / 1.4);
      const flash = s.a === 7 && s.b === 0 ? 0.02 * Math.exp(-Math.pow((s.mix - 0.47) / 0.05, 2)) : 0;

      gl.bindVertexArray(vao);
      gl.useProgram(PP.p); const u = PP.u;
      gl.uniform1f(u.uN, N); gl.uniform1i(u.uA, s.a); gl.uniform1i(u.uB, s.b); gl.uniform1f(u.uTA, s.ta); gl.uniform1f(u.uTB, s.tb);
      gl.uniform1f(u.uMix, s.mix); gl.uniform1f(u.uTime, now / 1000); gl.uniform1f(u.uPx, H / (2 * ty)); gl.uniform1f(u.uAsp, as);
      gl.uniform1f(u.uWarp, warp); gl.uniform1f(u.uFade, ease(fadeIn)); gl.uniform1f(u.uMaxPx, maxPx); gl.uniformMatrix4fv(u.uVP, false, VP);
      gl.uniform4f(u.uPtr, ptr.x, ptr.y, ptr.s, 0.075); gl.uniform4fv(u.uPulse, pu);
      gl.uniform4f(u.uLook, look.off[0], look.off[1], look.fit, look.alpha);
      gl.uniform4fv(u.uFc, FC);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, lzTex); gl.uniform1i(u.uLz, 2);
      gl.uniform1f(u.uDirect, direct ? 1 : 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, direct ? null : rtS.fb); gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
      if (look.alpha > 0.004) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.drawArrays(gl.POINTS, 0, N); gl.disable(gl.BLEND); }
      if (!direct) {
        let src = rtS;
        gl.useProgram(PD.p);
        lv.forEach((l, i) => { gl.bindFramebuffer(gl.FRAMEBUFFER, l.d.fb); gl.viewport(0, 0, l.d.w, l.d.h); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.tex); gl.uniform1i(PD.u.uT, 0); gl.uniform2f(PD.u.uTx, 1 / src.w, 1 / src.h); gl.uniform1f(PD.u.uKnee, i === 0 ? 0.08 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); src = l.d; });
        gl.useProgram(PU.p);
        for (let i = lv.length - 2; i >= 0; i--) {
          const lo = i === lv.length - 2 ? lv[i + 1].d : lv[i + 1].u, dst = lv[i].u;
          gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb); gl.viewport(0, 0, dst.w, dst.h);
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, lo.tex); gl.uniform1i(PU.u.uT, 0);
          gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, lv[i].d.tex); gl.uniform1i(PU.u.uAdd, 1);
          gl.uniform2f(PU.u.uTx, 1 / lo.w, 1 / lo.h); gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
        gl.useProgram(PC.p);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, rtS.tex); gl.uniform1i(PC.u.uS, 0);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, lv[0].u.tex); gl.uniform1i(PC.u.uBl, 1);
        gl.uniform1f(PC.u.uExpo, hasF && IF !== gl.RGBA8 ? 0.95 : 1.25); gl.uniform1f(PC.u.uBloom, 0.35); gl.uniform1f(PC.u.uFlash, flash * look.alpha);
        gl.uniform1f(PC.u.uSeed, (now % 1000) * 0.001);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.activeTexture(gl.TEXTURE0);
      }
      if (mode === 'film') { caption(REDUCED ? still : s.mix === 0 || s.loc >= TR * 0.45 ? s.i : -1); dots(REDUCED ? still : s.b); }
    }
    function setHeld(k, now) {
      if (held === k) return;
      if (held >= 0) prev = { k: held, t: heldT }; else if (mode !== 'hold') { const s = state(T); prev = { k: s.b, t: s.tb }; }
      swapAt = now; held = k; heldT = 0.6;
    }

    /* ---------- running ---------- */
    let frames = 0, sum = 0, cuts = 0;
    function loop() {
      if (!alive || !running) return;
      raf = requestAnimationFrame(loop);
      const now = performance.now(), dt = last < 0 ? 0 : Math.min(0.05, (now - last) / 1000); last = now;
      if (document.hidden) return;
      if (mode === 'film') T += dt;
      draw(now, dt);
      /* slow frames: fewer points, fewer pixels (twice at most) */
      if (cuts < 2 && !window.__elNoCut) {
        frames++; if (frames > 30 && frames <= 90) sum += dt * 1000;
        if (frames === 90) { const ms = sum / 60; if (ms > 26) { cuts++; NMAX = Math.max(16384, NMAX >> 1); N = Math.min(N, NMAX); scale *= 0.82; W = H = 0; resize(); frames = 0; sum = 0; } else cuts = 2; }
      }
    }
    addEventListener('resize', resize);
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); alive = false; cancelAnimationFrame(raf); });
    resize();
    const api = {
      supported: true,
      get detail() { return { points: N, dpr: Math.round(dpr * 100) / 100, bloom: !direct, float: IF !== gl.RGBA8, mode, held }; },
      /* the film behind the start screen, with its words and dots, or off again for the pages */
      film(on, ui) {
        if (on) {
          mode = 'film'; quality = 'film'; N = NMAX; W = H = 0; resize();
          box = (ui && ui.box) || null; dotsEl = (ui && ui.dots) || null; capNow = -2; dotNow = -1;
          if (box) { box.classList.add('out'); box.innerHTML = ''; }
          if (dotsEl) {
            dotsEl.innerHTML = CH.map((c, i) => `<button type="button" data-i="${i}" aria-label="${i + 1}. ${c.name}" title="${c.name}"></button>`).join('');
            dotsEl.onclick = (e) => { const b = e.target.closest && e.target.closest('button[data-i]'); if (b) go(+b.dataset.i); };
            dotsEl.hidden = false;
          }
          want.off = ui && ui.off ? ui.off : [0, 0]; want.fit = ui && ui.fit ? ui.fit : 1; want.alpha = ui && ui.alpha != null ? ui.alpha : 1;
          if (!want.off) want.off = [0, 0];
          look.off = want.off.slice(); look.fit = want.fit; look.alpha = want.alpha;
        } else {
          clearTimeout(capTimer); if (box) box.classList.add('out'); box = null; if (dotsEl) dotsEl.onclick = null; dotsEl = null;
          quality = 'page'; N = Math.min(NMAX, 40000); W = H = 0; resize();
          if (mode === 'film') { const s = state(T); held = s.b; heldT = s.tb; mode = 'hold'; }
        }
        api.play();
      },
      /* the points rush outwards and fade: for Enter */
      outro(done) { warpAt = performance.now(); setTimeout(() => { if (done) done(); }, REDUCED ? 0 : 650); },
      layoutFilm(o) { if (o.off) want.off = o.off; if (o.fit) want.fit = o.fit; },
      to(kind, lk) {
        if (mode === 'film') return;
        scrubFn = null; mode = 'hold';
        const k = KIND[kind] != null ? KIND[kind] : -1;
        if (k >= 0) setHeld(k, performance.now());
        else if (held < 0) { const s = state(T); held = s.b; heldT = s.tb; }
        if (lk) { if (lk.off) want.off = lk.off.slice(); if (lk.fit != null) want.fit = lk.fit; if (lk.alpha != null) want.alpha = lk.alpha; }
        if (REDUCED) draw(performance.now(), 0);
      },
      scrub(fn) { if (mode === 'film') return; scrubFn = fn; mode = fn ? 'scrub' : 'hold'; if (REDUCED && fn) draw(performance.now(), 0); },
      pointer(x, y) { ptr.x = x * (W / H); ptr.y = y; ptr.last = performance.now(); },
      tap(x, y) { ptr.x = x * (W / H); ptr.y = y; ptr.last = performance.now(); pulse = { x: ptr.x, y: ptr.y, t0: performance.now() }; },
      go,
      play() { if (!alive || running) return; if (REDUCED) { draw(performance.now(), 0); return; } running = true; last = -1; raf = requestAnimationFrame(loop); },
      stop() { running = false; cancelAnimationFrame(raf); },
      renderAt(t) { const keep = T, km = mode; mode = 'film'; T = t; draw(performance.now(), 0.016); T = keep; mode = km; }
    };
    return api;
  };

  /* ---------- a chord as you enter: A add9, rising, and a bell ---------- */
  gfx.music = function () {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    const ac = new AC(), out = ac.createGain(), verb = ac.createConvolver(), wet = ac.createGain(), lp = ac.createBiquadFilter();
    out.gain.value = 0.0001; lp.type = 'lowpass'; lp.frequency.value = 900; wet.gain.value = 0.5;
    const len = ac.sampleRate * 3, ir = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4); }
    verb.buffer = ir; lp.connect(out); lp.connect(verb); verb.connect(wet); wet.connect(out); out.connect(ac.destination);
    const t0 = ac.currentTime + 0.03, hz = (m) => 440 * Math.pow(2, (m - 69) / 12), osc = [];
    const tone = (f, at, dur, g, type, att, rel) => { const o = ac.createOscillator(), e = ac.createGain(); o.type = type || 'sine'; o.frequency.value = f; e.gain.setValueAtTime(0, t0 + at); e.gain.linearRampToValueAtTime(g, t0 + at + att); e.gain.setValueAtTime(g, t0 + at + Math.max(att, dur - rel)); e.gain.linearRampToValueAtTime(0, t0 + at + dur); o.connect(e); e.connect(lp); o.start(t0 + at); o.stop(t0 + at + dur + 0.1); osc.push(o); };
    [45, 52, 59, 61, 64, 69].forEach((m, i) => { tone(hz(m), i * 0.06, 4.2, (i === 0 ? 0.1 : 0.05) / (1 + i * 0.1), i === 0 ? 'triangle' : 'sine', 0.9, 2.6); tone(hz(m) * 1.003, i * 0.06, 4.2, 0.02, 'sine', 1.1, 2.6); });
    [[hz(81), 0.09], [hz(81) * 2.76, 0.035], [hz(88), 0.045]].forEach(([f, g]) => tone(f, 0.55, 4.5, g, 'sine', 0.01, 4.4));
    out.gain.exponentialRampToValueAtTime(0.75, t0 + 0.6); lp.frequency.linearRampToValueAtTime(5200, t0 + 1.6);
    out.gain.setValueAtTime(0.75, t0 + 2.6); out.gain.exponentialRampToValueAtTime(0.0001, t0 + 5);
    setTimeout(() => { try { ac.close(); } catch (e) {} }, 5600);
    return { stop() { try { ac.close(); } catch (e) {} } };
  };
})();
