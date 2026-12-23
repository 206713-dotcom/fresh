/* Fresh SAT: the picture on the home page (Linze, December 2026: "like wowwww"). A sea of answer bubbles, filled in here and there
   like an answer sheet, runs to the horizon under a night sky; over it thousands of bubbles gather into one huge shape after
   another: a rocket, an open book, a graduation cap, a pencil, a parabola. The pointer parts the bubbles; a tap on the shape
   scatters it and the next one gathers; a tap on the sea sends out a ring that fills the bubbles in as it passes.
   One WebGL canvas (#sky), points only, no libraries. Without WebGL the same picture is drawn once in 2D. Runs only while the
   picture is on the screen (WOW.on); with reduced motion it is one still picture. Shapes are at SHAPES, colours at C. */
(() => {
  'use strict';
  const cv = document.getElementById('sky'); if (!cv) return;
  const wow = cv.closest('.wow'), TAU = Math.PI * 2, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seeded = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const C = { white: [.95, .97, 1], pale: [.66, .77, 1], royal: [.27, .47, .98], deep: [.13, .26, .72], gold: [1, .79, .24], amber: [.93, .6, .12], coral: [.98, .42, .3], wood: [.98, .83, .62], ink: [.09, .16, .45], silver: [.8, .85, .95] };

  /* ---------- the shapes: bubbles set out evenly on surfaces, about -1..1, y up, z towards the student ---------- */
  const N = 5600, GAP = .042;
  function maker() {
    const out = [], put = (x, y, z, nx, ny, nz, c, s = 1, flow = 0) => out.push([x, y, z, nx, ny, nz, c[0], c[1], c[2], s, flow]);
    // a turned body: r(y) from y0 to y1, col(y, angle, x)
    const turned = (y0, y1, r, col, gap = GAP) => { let k = 0; for (let y = y0; y <= y1;) { const R = Math.max(.001, r(y)), slope = (r(y + .004) - r(y - .004)) / .008, n = Math.max(1, Math.round(TAU * R / gap)), l = Math.hypot(1, slope); for (let i = 0; i < n; i++) { const a = (i + (k % 2) / 2) / n * TAU, c = Math.cos(a), s = Math.sin(a); put(R * c, y, R * s, c / l, -slope / l, s / l, col(y, a, R * c, R * s)); } y += gap * .9 / l; k++; } };
    // a flat face: inside(u, v) on a grid, at(u, v) gives its place, n its normal
    const face = (u0, u1, v0, v1, inside, at, n, col, gap = GAP) => { let k = 0; for (let v = v0; v <= v1 + 1e-6; v += gap * .9, k++) for (let u = u0 + (k % 2) * gap / 2; u <= u1 + 1e-6; u += gap) if (inside(u, v)) { const p = at(u, v), m = typeof n === 'function' ? n(u, v) : n; put(p[0], p[1], p[2], m[0], m[1], m[2], col(u, v, k)); } };
    // a cord along points
    const cord = (f, len, R, col, gap = GAP) => { const n = Math.round(len / gap / .85); for (let i = 0; i <= n; i++) { const t = i / n, p = f(t), m = Math.max(1, Math.round(TAU * R / gap)); for (let j = 0; j < m; j++) { const a = (j + i % 2 / 2) / m * TAU, q = f(Math.min(1, t + .01)), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, ex = -dy / l, ey = dx / l; put(p[0] + ex * R * Math.cos(a), p[1] + ey * R * Math.cos(a), p[2] + R * Math.sin(a), ex * Math.cos(a), ey * Math.cos(a), Math.sin(a), col(t)); } } };
    return { out, put, turned, face, cord };
  }
  const SHAPES = [
    { key: 'rocket', tilt: -.42, lean: .12, turn: -.25, spin: .5, up: .1, make() {
      const m = maker(), r = y => y > .3 ? .37 * Math.pow(Math.max(0, 1 - ((y - .3) / .84) ** 2), .72) : y > -.3 ? .37 : .37 - .13 * ((-.3 - y) / .42) ** 1.5;
      m.turned(-.72, 1.135, r, (y, a, x) => { const d = Math.hypot(x, y - .2); if (d < .115) return C.deep; if (d < .175) return C.gold; const e = Math.hypot(x, y + .13); if (e < .045) return C.gold; return y > .7 ? C.coral : y > .64 ? C.gold : y < -.4 && y > -.5 ? C.royal : y < -.6 ? C.pale : C.white; });
      m.turned(-.84, -.73, y => .19 + (-.73 - y) * .7, () => C.amber);
      // four fins, each with two sides and an edge
      const P = [[.31, -.2], [.76, -.74], [.76, -1.04], [.58, -.9], [.24, -.7]], inside = (u, v) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > v) !== (P[j][1] > v) && u < (P[j][0] - P[i][0]) * (v - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
      for (let f = 0; f < 4; f++) { const a = f * TAU / 4 + .5, c = Math.cos(a), s = Math.sin(a); for (const w of [-1, 1]) m.face(.24, .78, -1.06, -.2, inside, (u, v) => [u * c - w * .028 * s, v, u * s + w * .028 * c], [-s * w, 0, c * w], u => u > .7 ? C.gold : C.coral, GAP * 1.05); }
      const rnd = seeded(5); for (let i = 0; i < 620; i++) { const a = rnd() * TAU, q = Math.sqrt(rnd()) * .19; m.put(q * Math.cos(a), -.84, q * Math.sin(a), 0, 0, 1, C.gold, 1.25, 1); }
      return m.out;
    } },
    { key: 'book', tilt: 0, lean: -.62, turn: 0, spin: .34, up: .04, make() {
      const m = maker(), h = u => .34 * Math.sin(Math.PI * Math.pow(u, .52)) * (1 - u * .35) - .05, W = 1.16, H = .8;
      for (const side of [-1, 1]) {
        m.face(.02, 1, -H, H, () => true, (u, v) => [side * u * W, v, h(u)], u => { const s = (h(Math.min(1, u + .01)) - h(Math.max(0, u - .01))) / .02 / W, l = Math.hypot(1, s); return [-side * s / l, 0, 1 / l]; },
          (u, v) => { const row = Math.round((H - v) / .1), col = u > .1 && u < .9, line = row > 1 && row < 15 && Math.abs((H - v) - row * .1) < .02; return !(line && col) ? C.white : side < 0 && (row === 5 || row === 6) && u < .84 ? C.gold : side > 0 && row > 8 ? C.white : row === 2 ? C.royal : u > .55 + .33 * Math.abs(Math.sin(row * 7.3)) ? C.white : C.pale; }, .037);
        // the stack of pages under the top one, and the cover
        for (let k = 1; k < 4; k++) { for (let v = -H; v <= H; v += GAP) m.put(side * W, v, h(1) - k * .035, side, 0, .2, C.silver); for (let u = .03; u < 1; u += GAP / W) m.put(side * u * W, -H, h(u) - k * .035, 0, -1, .2, C.silver); }
        m.face(.0, 1.06, -H - .07, H + .07, (u, v) => u > .98 || Math.abs(v) > H + .01 || (Math.round(u * 40) + Math.round(v * 30)) % 2 === 0, (u, v) => [side * u * W, v, h(Math.min(1, u)) - .15], [0, 0, 1], () => C.coral, .047);
      }
      // the bars of a chart stand on the right page
      [.22, .38, .3, .56].forEach((t, i) => m.face(.02, .15, -.62, -.62 + t, () => true, (u, v) => [.2 + i * .2 + u, v, h((.27 + i * .2) / W) + .03], [0, 0, 1], () => i === 3 ? C.gold : C.royal, .034));
      return m.out;
    } },
    { key: 'cap', tilt: .1, lean: .56, turn: .1, spin: .5, up: .06, k: .88, make() {
      const m = maker(), S = .8, rot = (u, v, y) => [(u + v) * .7071 * 1.06, y, (v - u) * .7071 * 1.06];
      for (const w of [1, -1]) m.face(-S, S, -S, S, () => true, (u, v) => rot(u, v, .3 + w * .03), [0, w, 0], (u, v) => Math.max(Math.abs(u), Math.abs(v)) > S - .05 ? C.pale : C.royal, .041);
      for (let t = -S; t <= S; t += GAP * .9) for (const [u, v, nx, nz] of [[t, S, .7, .7], [t, -S, -.7, -.7], [S, t, .7, -.7], [-S, t, -.7, .7]]) { const p = rot(u, v, .3); m.put(p[0], p[1], p[2], nx, 0, nz, C.pale); }
      m.turned(-.36, .26, y => .52 + .05 * Math.cos((y + .36) * 5) - (y < -.3 ? .01 : 0), y => y < -.27 ? C.gold : C.deep);
      m.turned(.33, .4, y => Math.sqrt(Math.max(0, .1 * .1 - ((y - .33) * 1.2) ** 2)), () => C.gold, .034);
      const E = [.62, .36, .6]; // where the cord goes over the edge
      const A = [0, .36, 0]; m.cord(t => [A[0] + (E[0] - A[0]) * t, .37, A[2] + (E[2] - A[2]) * t], .86, .018, () => C.gold, .034);
      m.cord(t => [E[0] + .03 * t, .37 - .56 * t, E[2] + .03 * t], .56, .018, () => C.gold, .034);
      m.turned(-.24, -.17, () => .055, () => C.amber, .034); for (const q of m.out.slice(-1 * m.out.filter(p => p[6] === C.amber[0]).length)) { q[0] += E[0] + .03; q[2] += E[2] + .03; }
      const n0 = m.out.length; m.turned(-.62, -.25, y => .05 + (-.25 - y) * .16, () => C.gold, .034); for (let i = n0; i < m.out.length; i++) { m.out[i][0] += E[0] + .03; m.out[i][2] += E[2] + .03; }
      return m.out;
    } },
    { key: 'pencil', tilt: -.66, lean: .1, turn: .3, spin: .7, up: .06, make() {
      const m = maker(), hex = a => .9 + .1 * Math.cos(6 * a), R = .235;
      m.turned(-.5, .78, () => R, (y, a) => Math.cos(6 * a) > .55 ? C.amber : C.gold);
      for (const p of m.out) { const a = Math.atan2(p[2], p[0]), k = hex(a), f = Math.round((a - TAU / 12) / (TAU / 6)) * TAU / 6 + TAU / 12; p[0] *= k; p[2] *= k; p[3] = Math.cos(f); p[5] = Math.sin(f); }
      m.turned(.79, .97, () => R * .97, y => (Math.round(y * 26) % 2 ? C.silver : C.pale)); m.turned(.98, 1.2, y => R * .93 * Math.pow(Math.max(0, 1 - ((y - .98) / .23) ** 4), .5), () => C.coral);
      m.turned(-1.16, -.51, y => R * .96 * (y + 1.17) / .66, y => y < -.95 ? C.royal : C.wood);
      return m.out;
    } },
    { key: 'curve', tilt: 0, lean: .3, turn: 0, spin: .42, up: -.02, k: .96, make() {
      const m = maker(), f = r => -.82 + 1.62 * r * r;
      for (let i = 1, r = .06; r <= .985; i++, r += .055 / Math.hypot(1, 3.24 * r)) { const n = Math.round(TAU * r / .058); for (let j = 0; j < n; j++) { const a = (j + i % 2 / 2) / n * TAU, c = Math.cos(a), s = Math.sin(a), l = Math.hypot(1, 3.24 * r); if (s > -.03) continue; m.put(r * c, f(r), r * s, -3.24 * r * c / l, 1 / l, -3.24 * r * s / l, r > .95 ? C.pale : C.royal, .86); } }
      m.cord(t => { const u = t * 2 - 1, x = Math.sign(u) * Math.pow(Math.abs(u), .72) * 1.0; return [x, f(Math.abs(x)), 0]; }, 4, .05, () => C.gold, .042);
      m.cord(t => [t * 2.5 - 1.25, -.84, 0], 2.5, .014, () => C.white, .04); m.cord(t => [0, -1 + t * 2.1, 0], 2.1, .014, () => C.white, .04);
      m.turned(-.93, -.71, y => Math.sqrt(Math.max(0, .11 * .11 - (y + .82) ** 2)), () => C.coral, .034);
      return m.out;
    } }
  ];
  // every shape has the same number of bubbles, in no order, so they cross as they change places; spare ones have no size
  const DATA = SHAPES.map(() => null), F = 11;
  function points(i) {
    if (DATA[i]) return DATA[i];
    const p = SHAPES[i].make(), r = seeded(7 + i), a = new Float32Array(N * F); while (p.length < N) { const q = p[r() * p.length | 0].slice(); q[9] = 0; p.push(q); }
    for (let k = p.length - 1; k > 0; k--) { const j = r() * (k + 1) | 0; [p[k], p[j]] = [p[j], p[k]]; }
    for (let k = 0; k < N; k++) a.set(p[k], k * F); return DATA[i] = a;
  }

  /* ---------- where things stand, for a wide, a tall and a phone screen ---------- */
  let W = 1, H = 1, A = 1, D = 1, V = {};
  const f = 1.9, Z0 = 9;
  function view() {
    const tall = innerWidth <= 620 || innerWidth <= 860 && H > W, k = W / H;
    const last = wow.querySelector('.wow-copy').lastElementChild.getBoundingClientRect(), end = 1 - (last.bottom - cv.getBoundingClientRect().top + 16) / H * 2, low = -.84;
    V = tall ? { hy: -.64, top: end, sx: .04, sy: (end + low) / 2, s: Math.min((end - low) / 2 / 1.06, .76 * k) } : { hy: -.42, sx: k > 1.75 ? .43 : .47, sy: .1, s: Math.min(.66, .46 * k) };
    V.tall = tall; if (!tall) V.top = 1.05; V.Z = Z0; V.S = V.s * Z0 / f / 1.05; V.X = V.sx * A * Z0 / f; V.Y = (V.sy - V.hy) * Z0 / f;
  }
  /* ---------- the sea: rows of bubbles in fours, one row further away than the last ---------- */
  function seaPoints() {
    const near = f / (V.hy + 1) * .8, out = [], r = seeded(11), G = .125; let k = 0;
    for (let z = near; z < 46; k++) { const lod = Math.pow(2, Math.max(0, Math.floor(Math.log2(z / 7)))), g = G * lod, half = z * A / f * 1.08 + .3, n = Math.ceil(half / g); for (let i = -n; i <= n; i++) { const four = Math.floor(i / 4), l = i - four * 4, h = Math.sin(four * 91.7 + k * 47.3) * 43758.5, pick = Math.floor((h - Math.floor(h)) * 4); out.push((i + four * .55 * 0) * g + (l - 1.5) * -.012 * lod, z, g * .43, l, pick === l ? 1 : 0, r()); } z += Math.max(g * .92, z * .011); }
    return new Float32Array(out);
  }
  function airPoints() { // stars, and loose bubbles that rise slowly
    const r = seeded(29), out = []; const n = V.tall ? 26 : 64;
    for (let i = 0; i < 420; i++) out.push(r() * 2 - 1, V.hy + .08 + (1 - V.hy) * Math.pow(r(), .8), .0009 + .0022 * r() * r(), 4, 0, r());
    for (let i = 0; i < n; i++) { const q = r(), x = V.tall ? r() * 2 - 1 : .02 + .98 * Math.pow(r(), .85); out.push(x, r(), .006 + .02 * q * q * q, r() * 4 | 0, r() < .3 ? 1 : 0, r()); }
    return new Float32Array(out);
  }

  /* ---------- drawing ---------- */
  const HEAD = 'precision highp float;';
  const DOT = `${HEAD} varying vec4 vC; varying vec4 vI; uniform sampler2D uTex;
    void main() { vec2 p = gl_PointCoord * 2. - 1.; p.y /= vI.y; float d = length(p), px = 2. / vI.z; if (d > 1.) discard;
      float a = smoothstep(1., 1. - px * 1.4, d), rim = smoothstep(.80 - px, .80 + px * .3, d); vec3 c = vC.rgb; c = mix(c, c * vec3(.58, .64, .84), rim * .75 * vI.w);
      c += vec3(.10, .10, .09) * smoothstep(.75, .0, length(p - vec2(-.3, -.36))) * vI.w;
      if (vI.x < 3.5 && vI.z > 13.) { vec2 q = p * .5 + .5; float t = texture2D(uTex, vec2((clamp(q.x, .02, .98) + floor(vI.x + .5)) / 4., q.y)).a; c = mix(c, vC.r > .85 && vC.b < .5 ? vec3(.10, .15, .36) : dot(vC.rgb, vec3(.33)) > .62 ? vec3(.14, .26, .62) : vec3(.86, .92, 1.), t * smoothstep(13., 20., vI.z)); }
      gl_FragColor = vec4(c, a * vC.a); }`;
  const SHAPE_V = `${HEAD} attribute vec3 pA, pB, nA, nB; attribute vec3 cA, cB; attribute vec2 sA, sB; attribute vec3 r;
    uniform mat3 mA, mB; uniform vec4 uP; uniform vec3 uAt; uniform vec2 uUp; uniform float uS, uM, uT, uA, uH, uHy, uBang; uniform vec3 uFrom; varying vec4 vC; varying vec4 vI;
    vec3 flame(vec3 p, float on, out float q) { q = fract(uT * .8 + r.y) * on; p.y -= q * (.55 + .75 * r.z); p.xz *= 1. - q * .72; p.x += on * q * .05 * sin(uT * 9. + r.x * 30.); return p; }
    void main() { float m = clamp(uM * 1.7 - r.x * .7, 0., 1.); m = m * m * (3. - 2. * m); float qa, qb;
      vec3 a = mA * flame(pA, sA.y, qa), b = mB * flame(pB, sB.y, qb); a.y += uUp.x; b.y += uUp.y; vec3 p = mix(a, b, m), n = normalize(mix(mA * nA, mB * nB, m) + 1e-4);
      float go = sin(3.14159 * m); vec3 away = normalize(p - uFrom + (r - .5) * .9); p += away * go * (.35 + 1.15 * r.z) * uBang; float w = go * 2.2 * (r.y - .5); p.xz = mat2(cos(w), -sin(w), sin(w), cos(w)) * p.xz;
      p += (r - .5) * .014 * sin(uT * 1.3 + r.zxy * 20.);
      float Z = ${Z0.toFixed(1)} - p.z * uS; vec3 P = vec3(p.xy * uS + uAt.xy, Z); vec4 c = vec4(${f} / uA * P.x, ${f} * P.y + uHy * Z, Z * 1.02 - 1.01, Z);
      vec2 s = c.xy / c.w * vec2(uA, 1.) - uP.xy; float k = uP.z * exp(-dot(s, s) / uP.w); c.xy += normalize(s + 1e-4) * vec2(1. / uA, 1.) * k * .2 * c.w * (.5 + r.x);
      vec3 col = mix(cA, cB, m); float q = mix(qa, qb, m), on = mix(sA.y, sB.y, m); col = mix(col, vec3(.98, .36, .24), smoothstep(.25, .8, q));
      float lit = max(0., dot(n, normalize(vec3(-.5, .62, .6)))), back = smoothstep(-.1, .25, n.z); float sh = mix(.30 + .8 * lit, 1.05, max(on, k)); sh *= mix(.62, 1., max(back, on)); col = mix(col * mix(vec3(.26, .30, .62), vec3(.62, .36, .40), smoothstep(.1, .5, col.r - col.b)), col, min(1., sh)) * (1. + .1 * max(0., sh - 1.));
      float size = mix(sA.x, sB.x, m) * ${(GAP * .5).toFixed(4)} * (1. - q * .75) * (1. + k * .7 + go * .5); gl_Position = c; float px = size * uS * ${f} * uH / Z * 1.17; gl_PointSize = max(px, 1.); if (px < .6) gl_Position = vec4(2., 2., 2., 1.); vC = vec4(col, 1.); vI = vec4(floor(r.z * 4.), 1., px, 1.); }`;
  const WAVE = `float hgt(vec2 p, float t) { return .085 * sin(p.x * .9 + p.y * .55 + t * .62) + .06 * sin(p.x * -1.3 + p.y * 1.05 + t * .8) + .035 * sin(p.x * 2.3 + p.y * 1.7 - t * 1.15) + .16 * sin(p.y * .32 - t * .33 + p.x * .12) * smoothstep(4., 14., p.y); }`;
  const SEA_V = `${HEAD} attribute vec4 a; attribute vec2 b; uniform vec4 uR[4], uP; uniform float uT, uA, uH, uHy, uSun; uniform vec3 uFog; varying vec4 vC; varying vec4 vI; ${WAVE}
    void main() { vec2 p = a.xy; float y = hgt(p, uT), e = .05, slope = (hgt(p + vec2(0., .12), uT) - y) / .12, sx = (hgt(p + vec2(.12, 0.), uT) - y) / .12, wet = 0.;
      for (int i = 0; i < 4; i++) { float d = distance(p, uR[i].xy) / uR[i].w, q = d - uR[i].z * 1.9, w = exp(-q * q * 5.) * exp(-uR[i].z * .55) * step(0., uR[i].z); y += w * .22 * uR[i].w; wet = max(wet, w); wet = max(wet, step(d, uR[i].z * 1.9) * exp(-uR[i].z * .7) * step(0., uR[i].z) * .85 * step(.35, b.y)); }
      float Z = p.y; vec4 c = vec4(${f} / uA * p.x, ${f} * (y - 1.) + uHy * Z, Z * 1.02 - 1.01, Z); vec2 s = c.xy / c.w * vec2(uA, 1.) - uP.xy; float k = uP.z * exp(-dot(s, s) / uP.w); c.y += k * .05 * Z;
      float crest = smoothstep(-.16, .24, y), sun = exp(-pow((p.x / Z * ${f} / uA - uSun) * (uA * 2.6 - .25 * Z / 10.), 2.)), glint = sun * smoothstep(-.02, .16, -slope + sx * .4 + .04 * sin(uT * 2. + b.y * 40.));
      vec3 un = mix(vec3(.075, .16, .50), vec3(.34, .52, 1.), crest * .75 + .3 * clamp(-slope * 2., 0., 1.)), gold = mix(vec3(.93, .58, .14), vec3(1., .82, .3), crest); float full = b.x * step(.42 + .3 * smoothstep(5., 14., Z), fract(b.y * 7.3 + floor(Z) * .13)); full = max(full, max(smoothstep(.25, .6, wet), k)); full = max(full, step(.5, glint * step(.35, b.y)));
      vec3 col = mix(un, gold, full); col = mix(col, col * 1.12 + vec3(.12, .08, .02), glint); col = mix(col, uFog + vec3(.1, .07, 0.) * sun, smoothstep(9., 44., Z) * .92);
      float px = a.z * ${f} * uH / Z * (1. + k * .35 + wet * .2); gl_Position = c; gl_PointSize = max(px, 1.2); vC = vec4(col, 1.); vI = vec4(a.w, clamp(.62 + 1.1 / Z - slope * .5, .5, 1.), px, 1.); }`;
  const AIR_V = `${HEAD} attribute vec4 a; attribute vec2 b; uniform vec4 uP; uniform float uT, uA, uH, uHy, uTop; varying vec4 vC; varying vec4 vI;
    void main() { bool star = a.w > 3.5; vec2 p = a.xy; float al = 1.; if (star) { al = .35 + .6 * b.y * (.75 + .25 * sin(uT * (.6 + b.y) + b.y * 90.)); al *= smoothstep(uHy, uHy + .5, p.y); } else { float t = fract(p.y + uT * .006 * (.6 + b.y)); p.y = mix(uHy + .02, uTop, t); p.x += .012 * sin(uT * .4 + b.y * 40.); al = smoothstep(0., .12, t) * (uTop > 1. ? 1. : 1. - smoothstep(.75, 1., t)) * (.35 + .5 * smoothstep(.006, .02, a.z)); }
      vec2 s = p * vec2(uA, 1.) - uP.xy; float k = star ? 0. : uP.z * exp(-dot(s, s) / uP.w); p += normalize(s + 1e-4) * k * .1;
      gl_Position = vec4(p, .99, 1.); float px = a.z * uH; gl_PointSize = max(px, 1.); vC = vec4(star ? vec3(.86, .91, 1.) : b.x > .5 ? vec3(1., .79, .24) : vec3(.52, .66, 1.), al); vI = vec4(a.w, 1., px, star ? 0. : 1.); }`;
  // the sky: night above, broad flat rings of lighter blue round a sun that is half up
  const SKY_V = `${HEAD} attribute vec2 a; varying vec2 v; void main() { v = a; gl_Position = vec4(a, .999, 1.); }`;
  const SKY_F = `${HEAD} varying vec2 v; uniform float uA, uHy, uSun, uH, uT; uniform vec3 uFog;
    void main() { float y = (v.y - uHy) / (1. - uHy); float up = step(uHy, v.y); vec3 c = mix(uFog, mix(vec3(.055, .14, .46), vec3(.02, .045, .17), smoothstep(.25, 1., y)), smoothstep(-.02, .5, y));
      vec2 p = vec2((v.x - uSun) * uA, v.y - uHy + .06); float r = length(p), e = 1.6 / uH; float g = 0.; for (int i = 0; i < 6; i++) { float R = .42 + .27 * float(i) + .012 * sin(uT * .25 + float(i)); g += smoothstep(R + e, R - e, r) * (.052 - .004 * float(i)); } c += vec3(.30, .52, 1.) * g * 1.5 * up;
      float R = .275, on = smoothstep(R + e, R - e, r) * up; c = mix(mix(uFog * .95, vec3(.05, .11, .38), smoothstep(.02, .3, uHy - v.y)), c, up); c = mix(c, mix(vec3(1., .56, .28), vec3(1., .83, .36), smoothstep(-.05, .32, p.y)), on);
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 160.; gl_FragColor = vec4(c, 1.); }`;
  const FOG = [.20, .35, .80];

  let gl = null, P = {}, B = {}, L = {}, ready = false;
  function start() {
    gl = cv.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'low-power' }); if (!gl) return false;
    const prog = (v, fr) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, fr]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}, a = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); } for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i++) { const n = gl.getActiveAttrib(p, i).name; a[n] = gl.getAttribLocation(p, n); } return { p, u, a }; };
    try { P = { sky: prog(SKY_V, SKY_F), air: prog(AIR_V, DOT), sea: prog(SEA_V, DOT), shape: prog(SHAPE_V, DOT) }; } catch (e) { console.warn(e.message); gl = null; return false; }
    B = { quad: buf(new Float32Array([-1, -1, 3, -1, -1, 3])), shapes: SHAPES.map(() => null) }; const r = seeded(3), s = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) s[i] = r(); B.seed = buf(s);
    letters(); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL); return true;
  }
  const buf = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
  const shapeBuf = i => B.shapes[i] || (B.shapes[i] = buf(points(i)));
  function letters() { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); x.font = '600 38px Jost, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; [...'ABCD'].forEach((l, i) => x.fillText(l, i * 64 + 32, 34)); if (!L.t) L.t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, L.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
  let slow = 1, begun = false; // nothing is made until the home page is shown
  function size() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; if (!begun) { begun = true; start(); } D = Math.max(.7, Math.min(1.5, devicePixelRatio || 1) * slow); W = w; H = h; A = W / H; cv.width = Math.round(W * D); cv.height = Math.round(H * D); view();
    if (gl) { for (const k of ['sea', 'air']) if (B[k]) gl.deleteBuffer(B[k]); const s = seaPoints(), a = airPoints(); B.sea = buf(s); B.seaN = s.length / 6; B.air = buf(a); B.airN = a.length / 6; }
    ready = true;
  }

  /* ---------- what is happening: which shape, the pointer, rings on the sea ---------- */
  let now = 0, from = 0, to = 0, mix = 1, wait = 9.5, bang = 1, at = [0, 0, 0], ptr = { x: 9, y: 9, k: 0, on: false }, rings = [], ringN = 0, spin = 0;
  const mul = (a, b) => { const o = []; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o[c * 3 + r] = a[r] * b[c * 3] + a[3 + r] * b[c * 3 + 1] + a[6 + r] * b[c * 3 + 2]; return o; };
  const RX = a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, s, 0, -s, c]; }, RY = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 1, 0, s, 0, c]; }, RZ = a => { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, -s, c, 0, 0, 0, 1]; };
  const pose = i => { const s = SHAPES[i], t = still ? 0 : now; const M = mul(RZ(s.tilt + .03 * Math.sin(t * .5)), mul(RX(s.lean + .05 * Math.sin(t * .37)), RY(s.turn + s.spin * Math.sin(t * .28) + spin))); return s.k ? M.map(v => v * s.k) : M; };
  const lift = i => SHAPES[i].up + (still ? 0 : .035 * Math.sin(now * .7));
  function change(p) { from = to; to = (to + 1) % SHAPES.length; mix = still ? 1 : 0; wait = 11; at = p || [0, 0, 0]; bang = p ? 1.15 : .62; }
  const world = (nx, ny) => { const z = f / Math.max(.03, V.hy - ny); return [nx * A * z / f, z]; };
  function draw() {
    if (!ready) return; if (!gl) return flat();
    gl.viewport(0, 0, cv.width, cv.height); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); const sun = V.sx + (V.tall ? 0 : .02);
    const use = k => { const p = P[k]; for (let i = 0; i < 12; i++) gl.disableVertexAttribArray(i); gl.useProgram(p.p); const u = p.u; u.uA && gl.uniform1f(u.uA, A); u.uH && gl.uniform1f(u.uH, cv.height); u.uHy && gl.uniform1f(u.uHy, V.hy); u.uT && gl.uniform1f(u.uT, now % 3600); u.uSun && gl.uniform1f(u.uSun, sun); u.uTop && gl.uniform1f(u.uTop, V.top); u.uFog && gl.uniform3fv(u.uFog, FOG); u.uP && gl.uniform4f(u.uP, ptr.x * A, ptr.y, ptr.k, V.tall ? .03 : .035); return p; };
    const attr = (p, n, b, size, stride, off) => { const l = p.a[n]; if (l === undefined || l < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride * 4, off * 4); };
    gl.disable(gl.DEPTH_TEST); let p = use('sky'); attr(p, 'a', B.quad, 2, 2, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    p = use('air'); attr(p, 'a', B.air, 4, 6, 0); attr(p, 'b', B.air, 2, 6, 4); gl.drawArrays(gl.POINTS, 0, B.airN);
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    p = use('shape'); const a = shapeBuf(from), b = shapeBuf(to); for (const [k, q] of [['A', a], ['B', b]]) { attr(p, 'p' + k, q, 3, F, 0); attr(p, 'n' + k, q, 3, F, 3); attr(p, 'c' + k, q, 3, F, 6); attr(p, 's' + k, q, 2, F, 9); } attr(p, 'r', B.seed, 3, 3, 0);
    gl.uniformMatrix3fv(p.u.mA, false, pose(from)); gl.uniformMatrix3fv(p.u.mB, false, pose(to)); gl.uniform2f(p.u.uUp, lift(from), lift(to)); gl.uniform1f(p.u.uS, V.S); gl.uniform1f(p.u.uM, mix); gl.uniform1f(p.u.uBang, bang); gl.uniform3fv(p.u.uFrom, at); gl.uniform3f(p.u.uAt, V.X, V.Y, 0); gl.drawArrays(gl.POINTS, 0, N);
    p = use('sea'); const R = []; for (let i = 0; i < 4; i++) { const q = rings[i]; R.push(q ? q[0] : 0, q ? q[1] : 0, q && now - q[2] < 9 ? now - q[2] : -1, q ? q[3] : 1); } gl.uniform4fv(p.u.uR, R); attr(p, 'a', B.sea, 4, 6, 0); attr(p, 'b', B.sea, 2, 6, 4); gl.drawArrays(gl.POINTS, 0, B.seaN);
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.BLEND);
  }
  // without WebGL: the same picture, once, back to front
  function flat() {
    const g = cv.getContext('2d'); if (!g) return; const k = cv.width / 2, h = cv.height / 2, X = x => (x + 1) * k, Y = y => (1 - y) * h, rgb = c => `rgb(${c.map(v => Math.round(Math.min(1, v) * 255))})`, hy = Y(V.hy);
    const s = g.createLinearGradient(0, 0, 0, hy); s.addColorStop(0, '#050b2b'); s.addColorStop(.5, '#0e2475'); s.addColorStop(1, rgb(FOG)); g.fillStyle = s; g.fillRect(0, 0, cv.width, cv.height);
    for (let i = 5; i >= 0; i--) { g.fillStyle = 'rgba(90,150,255,.08)'; g.beginPath(); g.arc(X(V.sx), hy, (.42 + .27 * i) * h, Math.PI, 0); g.fill(); } g.fillStyle = '#ffc352'; g.beginPath(); g.arc(X(V.sx), hy, .275 * h, Math.PI, 0); g.fill();
    const dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(.6, r), 0, TAU); g.fill(); }, sea = seaPoints(), m = pose(to), d = points(to), ps = []; g.fillStyle = '#16307f'; g.fillRect(0, hy, cv.width, cv.height);
    for (let i = 0; i < N; i++) { const q = i * F; if (!d[q + 9]) continue; const y0 = d[q + 1] - (d[q + 10] ? (i % 97) / 97 * .9 : 0), T = r => m[r] * d[q] + m[3 + r] * y0 + m[6 + r] * d[q + 2], nl = m[1] * d[q + 3] + m[4] * d[q + 4] + m[7] * d[q + 5], Z = Z0 - T(2) * V.S; ps.push([Z, X((T(0) * V.S + V.X) * f / A / Z), Y((( T(1) + lift(to)) * V.S + V.Y) * f / Z + V.hy), GAP * .5 * V.S * f * h / Z, rgb([d[q + 6], d[q + 7], d[q + 8]].map(v => v * (.72 + .28 * nl)))]); }
    for (let i = sea.length - 6; i >= 0; i -= 6) { const z = sea[i + 1], t = Math.max(0, Math.min(1, (z - 5) / 30)); dot(X(sea[i] * f / A / z), Y(V.hy - f / z), sea[i + 2] * f * h / z, sea[i + 4] ? '#e8b13a' : rgb([.16 + t * .05, .30 + t * .06, .70 + t * .1])); }
    ps.sort((a, b) => b[0] - a[0]).forEach(q => dot(q[1], q[2], q[3], q[4]));
  }

  let raf = 0, last = 0, on = false, late = 0, seen = 0, half = false;
  function frame(t) {
    raf = 0; if (!on || document.hidden) return; raf = requestAnimationFrame(frame); const gap = t - last; if (gap < (slow < .5 ? 62 : 24)) return; const dt = Math.min(.06, gap / 1000); last = t;
    if (gap < 400 && ++seen > 30) { late = late * .95 + (gap > 48 ? 1 : 0) * .05; if (late > .6 && slow > .5) { slow *= .72; late = 0; seen = 0; size(); } } // a slow device gets fewer pixels
    now += dt; if (mix < 1) mix = Math.min(1, mix + dt / 2.1); else if ((wait -= dt) < 0) change();
    ptr.k += ((ptr.on ? 1 : 0) - ptr.k) * Math.min(1, dt * 7); spin *= Math.pow(.35, dt); draw();
  }
  const wake = () => { if (!raf && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const here = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2]; };
  let down = null;
  wow.addEventListener('pointermove', e => { const [x, y] = here(e); if (down && ptr.on) spin += (x - ptr.x) * A * 1.1; ptr.x = x; ptr.y = y; if (e.pointerType === 'mouse' || down) ptr.on = !e.target.closest('a, button'); });
  wow.addEventListener('pointerdown', e => { if (e.target.closest('a, button')) return; const [x, y] = here(e); ptr.x = x; ptr.y = y; ptr.on = true; down = [e.clientX, e.clientY]; });
  const off = e => { if (e.pointerType !== 'mouse' || e.type === 'pointerleave') ptr.on = false; down = null; };
  wow.addEventListener('pointerup', off); wow.addEventListener('pointercancel', off); wow.addEventListener('pointerleave', off);
  wow.addEventListener('click', e => {
    if (e.target.closest('a, button')) return; const [x, y] = here(e);
    const dx = (x - V.sx) * A, dy = y - V.sy; if (Math.hypot(dx, dy) < V.s * 1.12 && mix === 1) { change([dx / V.s, dy / V.s, .4]); if (still) draw(); return; }
    if (still) return; if (y < V.hy - .01) { const [wx, wz] = world(x, y); rings[ringN++ % 4] = [wx, wz, now, Math.max(.6, wz / 5)]; } else { const [wx, wz] = world(x, V.hy - .2); rings[ringN++ % 4] = [wx, wz, now, 1.6]; }
  });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; }); cv.addEventListener('webglcontextrestored', () => { L = {}; if (start()) { size(); draw(); } });
  document.addEventListener('visibilitychange', wake);
  now = still ? 1.2 : 0; size(); draw();
  if (document.fonts && document.fonts.load) document.fonts.load('600 38px Jost').then(() => { if (gl) letters(); if (still) draw(); }, () => {});
  let rt = 0; new ResizeObserver(() => { cancelAnimationFrame(rt); rt = requestAnimationFrame(() => { size(); draw(); }); }).observe(cv);
  const run = s => { on = s; if (s) wake(); }; if (window.WOW) WOW.on(run); else run(true);
  window.SATSky = { change: () => change([0, 0, .4]), go(i, t) { from = to = i % SHAPES.length; mix = 1; wait = 1e9; if (t !== undefined) now = t; draw(); } };
})();
