// PE Training Ground: the picture on the home page (Linze, December 2026: "like wowwww"). A floodlit stadium at night, seen from
// beside the outside lane: the camera glides round the whole lap with the 400 m hurdles, in slow motion, past the crowd, the field
// events and the big screens (which light one stretch of track for each topic done). Press anywhere on the picture and the race runs
// at full speed while the crowd does the wave and the cameras flash.
// Two canvases: the stadium in WebGL (the ground by a distance to the kerb, the stands as one mesh, about 14,000 people as points),
// and the athletes over it in 2D, drawn by figure() in art.js, each pose kept once made. Runs only while the picture is on the
// screen; with reduced motion it is one still picture. Without WebGL the stands are a plain painted band.
import { figure, POSE, SKIN } from './art.js?v=2';

const TAU = Math.PI * 2, L = 42.2, R = 36.5, LANE = 1.22, RO = R + 8 * LANE, R8 = R + 7.5 * LANE, LAP = 4 * L + TAU * R8, SETS = 12, GAP = LAP / SETS, STAND = RO + 11;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seeded = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

// a place on the lap: q metres round (measured in lane 8), r metres from the middle of the bend; gives x, y, the way ahead and the way out
function track(q, r) {
  let d = ((q % LAP) + LAP) % LAP;
  if (d < 2 * L) return [-L + d, -r, 1, 0, 0, -1]; d -= 2 * L;
  if (d < Math.PI * R8) { const a = -Math.PI / 2 + d / R8, c = Math.cos(a), s = Math.sin(a); return [L + r * c, r * s, -s, c, c, s]; } d -= Math.PI * R8;
  if (d < 2 * L) return [L - d, r, -1, 0, 0, 1]; d -= 2 * L;
  const a = Math.PI / 2 + d / R8, c = Math.cos(a), s = Math.sin(a); return [-L + r * c, r * s, -s, c, c, s];
}

// ------------------------------------------------------------ how a hurdler moves
// one leg through a stride: [phase, thigh, shin, foot], 0 straight down, forward positive
const LEG = [[0, 82, -6, 76], [.1, 66, 18, 98], [.2, 34, 8, 96], [.27, 22, 0, 90], [.36, 2, -14, 88], [.46, -26, -40, 52], [.55, -33, -74, 14], [.66, -14, -112, -22], [.78, 26, -106, -16], [.9, 66, -48, 42], [1, 82, -6, 76]];
const key = (K, p) => { let i = 0; while (i < K.length - 2 && K[i + 1][0] <= p) i++; const a = K[i], b = K[i + 1], t = clamp((p - a[0]) / (b[0] - a[0])), e = t * t * (3 - 2 * t) * .5 + t * .5; return a.slice(1).map((v, j) => lerp(v, b[j + 1], e)); };
const running = (p) => { const c = Math.cos(TAU * p); return { t: 13, n: 3, lN: key(LEG, p % 1), lF: key(LEG, (p + .5) % 1), aN: [-7 - 55 * c, 83 - 57 * c, 95 - 55 * c], aF: [-7 + 55 * c, 83 + 57 * c, 95 + 55 * c] }; };
// over a hurdle: [time, lean, head, near thigh, shin, foot, far thigh, shin, foot, near upper arm, forearm, far upper arm, forearm]
const LEAP = (() => { const A = running(0), Z = running(.27), row = (t, p) => [t, p.t, p.n, ...p.lN, ...p.lF, p.aN[0], p.aN[1], p.aF[0], p.aF[1]];
  return [row(0, A), [.2, 24, -4, 92, 34, 118, -34, -66, 24, -58, 22, 74, 118], [.42, 40, -12, 86, 72, 158, -6, -92, -4, -40, 24, 88, 96], [.62, 40, -10, 72, 66, 150, 40, -96, -8, -6, 46, 78, 90], [.82, 27, -4, 44, 28, 112, 62, -78, 10, 34, 112, 8, 70], row(1, Z)]; })();
const leaping = (t) => { const k = key(LEAP, t); return { t: k[0], n: k[1], lN: k.slice(2, 5), lF: k.slice(5, 8), aN: [k[8], k[9], k[9] + 12], aF: [k[10], k[11], k[11] + 8] }; };
const footOf = (l) => 25 * Math.cos(l[0] * Math.PI / 180) + 24 * Math.cos(l[1] * Math.PI / 180) + (l[2] < 60 ? 5.5 : 3.9);
const LEN = 4.0, STEPS = 7, RUN = GAP - LEN; // metres in the air, strides between hurdles
// the pose at q metres, and how high the hips are (in hundredths of the athlete's height)
function moving(q) {
  const d = ((q % GAP) + GAP) % GAP;
  if (d < LEN) { const t = d / LEN, p = leaping(t), a = Math.max(footOf(running(0).lF), footOf(running(0).lN)), b = footOf(running(.27).lN); return { key: 'h' + Math.round(t * 34), pose: leaping(Math.round(t * 34) / 34), hip: lerp(a, b, t) + 4 * 15 * t * (1 - t) }; }
  const ph = .27 + (d - LEN) / RUN * (STEPS - .27), n = Math.round(ph * 32) % 32, p = running(n / 32), s = (ph % .5) * 2; // s: 0 and 1 in the air, .5 on the ground
  return { key: 'r' + n, pose: p, hip: Math.max(footOf(p.lN), footOf(p.lF)) + 2.6 * Math.max(0, Math.cos((s - .02) * TAU)) };
}

// ------------------------------------------------------------ drawings kept as paths, with colours filled in later
SKIN.key = ['@0', '@1'];
const kept = new Map(), box = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
function paths(k, opts) {
  if (kept.has(k)) return kept.get(k);
  box.innerHTML = figure({ x: 0, y: 0, h: 100, skin: 'key', top: '@2', legs: '@3', shoe: '@4', hairCol: '@5', sole: '@6', ...opts });
  const out = [], num = (e, n, d = 0) => (e.hasAttribute(n) ? +e.getAttribute(n) : d);
  const walk = (e, m, st) => {
    const t = e.getAttribute('transform'); if (t) { m = new DOMMatrix(m); for (const [, f, a] of t.matchAll(/(\w+)\(([^)]*)\)/g)) { const v = a.trim().split(/[\s,]+/).map(Number); if (f === 'translate') m = m.translate(v[0], v[1] || 0); else if (f === 'scale') m = m.scale(v[0], v[1] ?? v[0]); else if (f === 'rotate') m = m.rotate(v[0]); } }
    const s = { ...st }; for (const [n, a] of [['f', 'fill'], ['s', 'stroke'], ['w', 'stroke-width'], ['c', 'stroke-linecap']]) if (e.hasAttribute(a)) s[n] = e.getAttribute(a); if (e.hasAttribute('opacity')) s.o = (st.o ?? 1) * e.getAttribute('opacity');
    if (e.children.length && e.tagName === 'g') { for (const c of e.children) walk(c, m, s); return; }
    const p = new Path2D(); if (e.tagName === 'path') p.addPath(new Path2D(e.getAttribute('d')), m); else if (e.tagName === 'circle') { const q = new Path2D(); q.arc(num(e, 'cx'), num(e, 'cy'), num(e, 'r'), 0, TAU); p.addPath(q, m); } else if (e.tagName === 'ellipse') { const q = new Path2D(); q.ellipse(num(e, 'cx'), num(e, 'cy'), num(e, 'rx'), num(e, 'ry'), 0, 0, TAU); p.addPath(q, m); } else if (e.tagName === 'rect') { const q = new Path2D(); q.rect(num(e, 'x'), num(e, 'y'), num(e, 'width'), num(e, 'height')); p.addPath(q, m); } else if (e.tagName === 'text') { out.push({ text: e.textContent, m }); return; } else return;
    out.push({ p, f: s.f === 'none' ? null : s.f || '#000', s: s.s && s.s !== 'none' ? s.s : null, w: +(s.w || 1) * Math.hypot(m.a, m.b), c: s.c, o: s.o ?? 1 });
  };
  for (const e of [...box.children]) walk(e, new DOMMatrix(), {});
  box.innerHTML = ''; kept.set(k, out); return out;
}
function paint(g, list, x, y, s, look, flip) {
  g.save(); g.translate(x, y); g.scale(flip ? -s : s, s); const col = (c) => (c[0] === '@' ? look[+c[1]] : c);
  for (const q of list) {
    if (q.text) { g.save(); g.transform(q.m.a, q.m.b, q.m.c, q.m.d, q.m.e, q.m.f); g.font = '600 6.4px Jost,sans-serif'; g.textAlign = 'center'; g.fillStyle = '#16301f'; g.fillText(look[7] || q.text, 0, 2.6); g.restore(); continue; }
    g.globalAlpha = q.o; if (q.f) { g.fillStyle = col(q.f); g.fill(q.p); } if (q.s) { g.strokeStyle = col(q.s); g.lineWidth = q.w; g.lineCap = q.c || 'butt'; g.stroke(q.p); }
  }
  g.restore();
}
// skin, its shade, vest, shorts, shoes, hair, soles, number
const LOOKS = [
  ['#8a5637', '#5b3221', '#ffcf3f', '#0f3a2a', '#fff', '#1c1418', '#ffcf3f', '1'], ['#eebf98', '#c98a62', '#e8573a', '#1b2b3d', '#ffd24a', '#6b3a1c', '#fff', '4'],
  ['#a8683f', '#7a4327', '#f4f7f2', '#2a7a4b', '#ff7a52', '#1a1316', '#fff', '7'], ['#cf9566', '#a0663f', '#4aa3d8', '#13283c', '#fff', '#241a1e', '#ffd24a', '2'], ['#6d4128', '#4b2918', '#58c08a', '#10231c', '#ffd24a', '#120d10', '#fff', '5'],
];
const RACE = [[8, 0, 0, 'bun'], [6, -1.75, 1, 'pony'], [5, 2.3, 2, 'short'], [3, -.6, 3, 'short'], [2, 4.6, 4, 'afro']]; // lane, metres ahead, look, hair

// ------------------------------------------------------------ the stadium in WebGL
const HEAD = 'precision highp float; uniform vec3 uC; uniform vec4 uD; uniform vec4 uV; uniform float uT, uHy;';
const PROJ = `vec4 see(vec3 p) { vec2 d = p.xy - uC.xy; float X = dot(d, uD.xy), Z = dot(d, uD.zw); return vec4(uV.x / uV.y * X, uV.x * (p.z - uC.z) + uHy * Z, Z * 1.003 - .6, Z); }`;
const HAZE = 'vec3 haze(vec3 c, float d) { return mix(c, vec3(.055, .21, .20), 1. - exp(-d * .0052)); }';
const NIGHT = 'vec3 sky(float y) { return mix(mix(vec3(.16, .50, .45), vec3(.05, .25, .28), smoothstep(-.05, .42, y)), vec3(.015, .085, .13), smoothstep(.25, 1.3, y)); }';
const GROUND_F = `#extension GL_OES_standard_derivatives : enable
  ${HEAD} varying vec2 v; ${HAZE} ${NIGHT} float bar(float x, float w, float e) { return smoothstep(w + e, w - e, abs(x)); }
  void main() { float y = v.y - uHy; if (y > -.002) { vec3 c = sky(y); vec2 q = vec2(v.x * uV.y, y); vec2 g = q * 34. + vec2(uC.x + uC.y, 0.) * .0; vec2 h = floor(g); float n = fract(sin(dot(h, vec2(12.99, 78.23))) * 43758.55); c += vec3(.8, .95, 1.) * step(.955, n) * smoothstep(.10, .0, length(fract(g) - .5 - (n - .97) * 6.)) * smoothstep(.3, .9, y) * (.35 + .3 * sin(uT * .7 + n * 900.)); gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 120., 1.); return; }
    float Z = uC.z * uV.x / -y; vec2 p = uC.xy + uD.xy * (v.x * uV.y * Z / uV.x) + uD.zw * Z; float ax = max(0., abs(p.x) - ${L.toFixed(1)}), d = length(vec2(ax, p.y)), e = max(fwidth(d), .004), k = (d - ${R.toFixed(1)}) / ${LANE};
    vec2 ex = vec2(fwidth(p.x), fwidth(p.y)); float grain = fract(sin(dot(floor(p * 34.), vec2(12.99, 78.23))) * 43758.5); vec3 clay = mix(vec3(.76, .25, .14), vec3(.86, .32, .18), .5 + .5 * sin(p.x * .31 + p.y * .43)); clay *= .93 + .14 * grain * smoothstep(12., 2., Z);
    float mow = smoothstep(-.12, .12, sin(p.x * .62)); vec3 grass = mix(vec3(.10, .40, .22), vec3(.15, .52, .29), mow); grass *= .94 + .12 * grain * smoothstep(14., 3., Z);
    vec3 c = mix(grass, clay, smoothstep(-e, e, d - ${R.toFixed(1)})); float lane = abs(fract(k + .5) - .5) * ${LANE}, le = e, wide = .028; float ln = smoothstep(wide + le, wide - le * .2, lane) * step(-.2, k) * step(k, 8.2) * min(1., .056 / le * 1.2); c = mix(c, vec3(1., .97, .93), clamp(ln, 0., 1.) * .95);
    float ap = smoothstep(-e, e, d - ${(RO + .06).toFixed(2)}); c = mix(c, mix(vec3(.10, .34, .42), vec3(.12, .39, .47), step(.5, fract(p.x * .2 + p.y * .2))), ap); 
    float kerb = bar(d - ${(R - .05).toFixed(2)}, .06, e); c = mix(c, vec3(.96), kerb);
    // pitch lines and the finish
    float g1 = step(d, ${(R - 2).toFixed(1)}); float pl = max(bar(p.x, .07, ex.x), bar(length(p) - 9.15, .07, fwidth(length(p)))); float in1 = step(abs(p.x), 40.) * step(abs(p.y), 27.), fr = max(bar(abs(p.x) - 40., .08, ex.x) * step(abs(p.y), 27.), bar(abs(p.y) - 27., .08, ex.y) * step(abs(p.x), 40.)); c = mix(c, vec3(.9, 1., .94), max(pl * in1, fr) * g1 * .7);
    float fin = bar(p.x - ${L.toFixed(1)}, .05, ex.x) * step(p.y, 0.) * step(0., k) * step(k, 8.); c = mix(c, vec3(1.), fin);
    float pool = .74 + .42 * exp(-pow((Z - 9.) / 16., 2.)) + .14 * sin(p.x * .11 + 1.) * sin(p.y * .13); c *= pool * mix(.62, 1.06, smoothstep(0., 3.4, Z)) ; c = haze(c, max(0., Z - 14.) * .8); gl_FragColor = vec4(c, 1.); }`;
const MESH_V = `${HEAD} attribute vec4 a; attribute vec3 b; varying vec3 vB; varying float vZ; varying float vS; ${PROJ} void main() { vec4 p = see(a.xyz); vZ = max(0., p.w); vB = b; vS = a.w; gl_Position = p; }`;
const MESH_F = `#extension GL_OES_standard_derivatives : enable
  ${HEAD} varying vec3 vB; varying float vZ; varying float vS; uniform float uGo; ${HAZE}
  void main() { float k = floor(vB.x + .5), u = vB.y; vec3 c;
    if (k < .5) { float i = floor(vS / 7. + uT * .12), m = mod(i, 5.); c = m < .5 ? vec3(1., .80, .24) : m < 1.5 ? vec3(.16, .62, .38) : m < 2.5 ? vec3(.93, .95, .92) : m < 3.5 ? vec3(.91, .34, .22) : vec3(.12, .42, .58); c *= .72 + .28 * smoothstep(.0, .12, u) * smoothstep(1., .82, u); c *= 1.05; }
    else if (k < 1.5) { c = mix(vec3(.05, .22, .17), vec3(.09, .33, .25), step(.5, fract(u * 12.))); float ai = smoothstep(.6, .4, abs(fract(vS / 18.) - .5) * 18.); c = mix(c, vec3(.20, .52, .40), ai * .8); }
    else if (k < 2.5) { float w = .5 + .5 * sin(vS * .16 - uT * (.8 + uGo * 3.)); c = mix(vec3(.10, .52, .36), vec3(1., .82, .32), smoothstep(.55, .9, w)); }
    else if (k < 3.5) c = mix(vec3(.03, .12, .11), vec3(.05, .17, .15), u);
    else if (k < 4.5) { c = mix(vec3(.10, .34, .30), vec3(.03, .12, .12), u); c = mix(c, vec3(.02, .09, .09), smoothstep(.5, .1, abs(fract(vS / 12.) - .5) * 12.) * .8); }
    else c = mix(vec3(.75, .9, .84), vec3(.95, 1., .97), u);
    gl_FragColor = vec4(haze(c, vZ), 1.); }`;
const CROWD_V = `${HEAD} attribute vec4 a; attribute vec3 b; uniform float uGo, uWave, uPx; varying vec4 vC; varying float vP; ${PROJ} ${HAZE}
  void main() { float up = pow(max(0., cos((a.w - uWave) * .5)), 60.) * uGo, fl = step(.9965 - uGo * .012, fract(sin(floor(uT * 5. + b.y * 5.) * 12.9 + b.x * 78.2) * 43758.5)); vec3 p = a.xyz; p.z += up * .9 + .10 * abs(sin(uT * (1.6 + b.x * 1.6 + uGo * 3.) + b.y * 40.)); vec4 c = see(p); gl_Position = c; if (c.w < 6.) gl_Position = vec4(2., 2., 2., 1.); float px = .92 * uV.x * uPx * .5 / c.w; gl_PointSize = max(1.5, px * (1. + fl * 1.1 + up * .25)); vP = fl > .5 ? 0. : px;
    float h = b.z; vec3 k = h < .5 ? vec3(.99, .92, .80) : h < 1.5 ? vec3(1., .80, .27) : h < 2.5 ? vec3(.93, .42, .28) : h < 3.5 ? vec3(.56, .84, .72) : h < 4.5 ? vec3(.28, .60, .82) : vec3(.10, .30, .26); k *= .68 + .42 * b.x + up * .5; vC = vec4(fl > .5 ? vec3(1., 1., .96) : haze(k, c.w * .8), 1.); }`;
const CROWD_F = `precision highp float; varying vec4 vC; varying float vP; void main() { vec2 p = gl_PointCoord * 2. - 1.; float a; if (vP > 9.) { float hd = length(p - vec2(0., -.52)) - .30, sh = max(length((p - vec2(0., .75)) / vec2(.72, 1.)) - .82, -p.y - .12); a = step(min(hd, sh), 0.); gl_FragColor = vec4(mix(vC.rgb, vec3(.42, .26, .18), step(hd, 0.)), 1.); } else { a = step(length(p), 1.); gl_FragColor = vC; } if (a < .5) discard; }`;
const LIGHT_V = `${HEAD} attribute vec4 a; uniform float uPx; varying float vK; ${PROJ} void main() { vec4 c = see(a.xyz); gl_Position = c; if (c.w < 4.) gl_Position = vec4(2., 2., 2., 1.); vK = a.w; gl_PointSize = min(512., (a.w > .5 ? 26. : 2.3) * uV.x * uPx * .5 / c.w); }`;
const LIGHT_F = `precision highp float; varying float vK; void main() { vec2 p = gl_PointCoord * 2. - 1.; float d = length(p); if (vK > .5) { float g = pow(max(0., 1. - d), 2.6) * .34 + pow(max(0., 1. - abs(p.y) * 9.), 2.) * pow(max(0., 1. - abs(p.x)), 2.) * .22; gl_FragColor = vec4(vec3(1., .97, .86) * g, 1.); } else gl_FragColor = vec4(vec3(1., .99, .94) * smoothstep(1., .5, d), 1.); }`;
const SCREEN_V = `${HEAD} attribute vec4 a; attribute vec3 b; varying vec2 vU; ${PROJ} void main() { gl_Position = see(a.xyz); vU = b.xy; }`;
const SCREEN_F = `precision highp float; varying vec2 vU; uniform sampler2D uTex; void main() { gl_FragColor = vec4(texture2D(uTex, vU).rgb, 1.); }`;

function stadium(cv) {
  const gl = cv.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'low-power' }); if (!gl || !gl.getExtension('OES_standard_derivatives')) return null;
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s.trim()); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = (n) => gl.getUniformLocation(p, n), U = {}; for (const n of ['uC', 'uD', 'uV', 'uT', 'uHy', 'uGo', 'uWave', 'uPx', 'uTex']) U[n] = u(n); return { p, U, a: gl.getAttribLocation(p, 'a'), b: gl.getAttribLocation(p, 'b') }; };
  const P = { ground: prog('attribute vec2 a; varying vec2 v; void main() { v = a; gl_Position = vec4(a, .9999, 1.); }', GROUND_F), mesh: prog(MESH_V, MESH_F), crowd: prog(CROWD_V, CROWD_F), light: prog(LIGHT_V, LIGHT_F), screen: prog(SCREEN_V, SCREEN_F) };
  const buf = (d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return { b, n: d.length }; };
  // the stands: this outline carried once round the lap (metres out from the barrier, height, kind)
  const OUT = [[0, 0, 0, 0], [0, 1.25, 0, 1], [0, 1.25, 1, 0], [13, 8.4, 1, 1], [13, 8.4, 2, 0], [13, 9.9, 2, 1], [13, 9.9, 1, 0], [22, 15.8, 1, 1], [22, 15.8, 3, 0], [22, 20.5, 3, 1], [22, 20.5, 4, 1], [9, 22, 4, 0], [9, 22, 5, 0], [9, 22.9, 5, 1]];
  const mesh = [], M = 132, perim = (r) => (4 * L + TAU * r) / LAP;
  for (let j = 0; j < OUT.length; j += 2) for (let i = 0; i < M; i++) { const q = (n, o) => { const s = n / M * LAP, t = track(s, STAND + o[0]); return [t[0], t[1], o[1], s * 1.35, o[2], o[3], 0]; }; const a = q(i, OUT[j]), b = q(i + 1, OUT[j]), c = q(i, OUT[j + 1]), d = q(i + 1, OUT[j + 1]); mesh.push(...a, ...b, ...c, ...b, ...d, ...c); }
  const r = seeded(17), crowd = [], blocks = Array.from({ length: 40 }, () => Math.floor(r() * 6));
  for (const [d0, h0, rows] of [[.9, 1.9, 12], [13.9, 10.6, 8]]) for (let i = 0; i < rows; i++) { const out = STAND + d0 + i, n = Math.floor((4 * L + TAU * out) / .92); for (let j = 0; j < n; j++) { const s = (j + r() * .35) / n * LAP; if (r() < .07 || Math.abs((s * 1.35 / 18) % 1 - .5) < .05) continue; const p = track(s, out), team = blocks[Math.floor(s / LAP * 20) + (d0 > 5 ? 20 : 0)]; crowd.push(p[0], p[1], h0 + i * .62, s / LAP * TAU, r(), r(), r() < .5 ? team : Math.floor(r() * 6)); } }
  const lights = []; for (let i = 0; i < 28; i++) { const s = (i + .5) / 28 * LAP; for (let k = -3; k <= 3; k++) for (const h of [0, .95]) { const p = track(s + k * 1.0, STAND + 8.8); lights.push(p[0], p[1], 22.1 + h, 0); } const p = track(s, STAND + 8.6); lights.push(p[0], p[1], 22.5, 1); }
  // four big screens hang under the roof
  const screens = []; for (const s of [L * .55, 2 * L + Math.PI * R8 * .5, 2 * L + Math.PI * R8 + L * 1.1, 4 * L + Math.PI * R8 * 1.5]) { const p = track(s, STAND + 10.5), w = 9.4, a = [p[0] - p[2] * w, p[1] - p[3] * w], b = [p[0] + p[2] * w, p[1] + p[3] * w], v = (q, h, u, t) => [q[0], q[1], h, 0, u, t, 0]; screens.push(...v(a, 11.4, 1, 1), ...v(b, 11.4, 0, 1), ...v(a, 21, 1, 0), ...v(b, 11.4, 0, 1), ...v(b, 21, 0, 0), ...v(a, 21, 1, 0)); }
  const B = { quad: buf([-1, -1, 3, -1, -1, 3]), mesh: buf(mesh), crowd: buf(crowd), lights: buf(lights), screens: buf(screens) }, tex = gl.createTexture();
  gl.disable(gl.CULL_FACE); gl.depthFunc(gl.LEQUAL);
  return {
    picture(c) { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); },
    draw(V, S) {
      gl.viewport(0, 0, cv.width, cv.height); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
      const use = (k, b, size, stride) => { const p = P[k], U = p.U; gl.useProgram(p.p); for (let i = 0; i < 4; i++) gl.disableVertexAttribArray(i); U.uC && gl.uniform3f(U.uC, V.cam[0], V.cam[1], V.h); U.uD && gl.uniform4f(U.uD, V.right[0], V.right[1], V.fwd[0], V.fwd[1]); U.uV && gl.uniform4f(U.uV, V.f, V.A, 0, 0); U.uT && gl.uniform1f(U.uT, S.t % 900); U.uHy && gl.uniform1f(U.uHy, V.hy); U.uGo && gl.uniform1f(U.uGo, S.go); U.uWave && gl.uniform1f(U.uWave, S.wave); U.uPx && gl.uniform1f(U.uPx, cv.height); gl.bindBuffer(gl.ARRAY_BUFFER, b.b); gl.enableVertexAttribArray(p.a); gl.vertexAttribPointer(p.a, size, gl.FLOAT, false, stride * 4, 0); if (p.b >= 0) { gl.enableVertexAttribArray(p.b); gl.vertexAttribPointer(p.b, 3, gl.FLOAT, false, stride * 4, 16); } return b.n / stride; };
      gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.drawArrays(gl.TRIANGLES, 0, use('ground', B.quad, 2, 2)); gl.enable(gl.DEPTH_TEST);
      gl.drawArrays(gl.TRIANGLES, 0, use('mesh', B.mesh, 4, 7)); gl.bindTexture(gl.TEXTURE_2D, tex); gl.drawArrays(gl.TRIANGLES, 0, use('screen', B.screens, 4, 7));
      gl.drawArrays(gl.POINTS, 0, use('crowd', B.crowd, 4, 7)); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.drawArrays(gl.POINTS, 0, use('light', B.lights, 4, 4)); gl.depthMask(true);
    },
  };
}
// what the big screens show: the lap, lit as far as the student has got, with a runner on it
function bigScreen(done, total) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#04140f'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#dff3e8'; g.lineWidth = 12; g.strokeRect(6, 6, 500, 244); g.translate(256, 128);
  const Lx = 96, r = 74, per = 4 * Lx + TAU * r, at = (d) => { d %= per; if (d < 2 * Lx) return [-Lx + d, r]; d -= 2 * Lx; if (d < Math.PI * r) { const a = Math.PI / 2 - d / r; return [Lx + r * Math.cos(a), r * Math.sin(a)]; } d -= Math.PI * r; if (d < 2 * Lx) return [Lx - d, -r]; d -= 2 * Lx; const a = -Math.PI / 2 - d / r; return [-Lx + r * Math.cos(a), r * Math.sin(a)]; };
  g.lineWidth = 24; for (let i = 0; i < total; i++) { g.strokeStyle = i < done ? '#ffcf3f' : '#c8522d'; g.beginPath(); for (let k = 0; k <= 8; k++) { const p = at((i + .08 + .84 * k / 8) / total * per); k ? g.lineTo(...p) : g.moveTo(...p); } g.stroke(); }
  paint(g, paths('screen', { pose: POSE.sprint, hair: 'short', leg: 'tight', sleeve: 'none' }), -4, -2, .98, LOOKS[0]); return c;
}

// ------------------------------------------------------------ the field events inside the track: [metres round, metres from the kerb, height, look, drawing]
const spear = (q) => `<g transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(-17)"><path d="M-44 .9L66 .2L72 0L66 -.2L-44 -.9Z" fill="#fff"/></g>`;
const FIELD = [
  [L * .3, 5.5, 1.8, 1, 'jav', { pose: POSE.javelin, hair: 'bun', leg: 'tight', sleeve: 'none', slim: 1, hold: spear }], [L * 1.5, 4.2, 1.8, 2, 'str', { pose: POSE.stretch, hair: 'pony', leg: 'tight', slim: 1 }],
  [2 * L + 34, 9, 1.8, 3, 'jump', { pose: POSE.fosbury, hair: 'pony', leg: 'brief', sleeve: 'none', slim: 1 }, 'bar'], [2 * L + 70, 5, 1.85, 4, 'shot', { pose: POSE.shot, hair: 'short', leg: 'tight', sleeve: 'none', hold: (q) => `<circle cx="${q[0].toFixed(1)}" cy="${(q[1] - 2).toFixed(1)}" r="3.4" fill="#dfe7e2"/>` }],
  [2 * L + Math.PI * R8 + 20, 4.6, 1.8, 0, 'jav', { pose: POSE.javelin, hair: 'bun', leg: 'tight', sleeve: 'none', slim: 1, hold: spear }], [2 * L + Math.PI * R8 + 62, 5.2, 1.8, 2, 'cheer', { pose: POSE.cheer, hair: 'short' }],
  [4 * L + Math.PI * R8 + 40, 9, 1.8, 1, 'jump', { pose: POSE.fosbury, hair: 'pony', leg: 'brief', sleeve: 'none', slim: 1 }, 'bar'], [4 * L + Math.PI * R8 + 86, 4.4, 1.8, 4, 'str', { pose: POSE.stretch, hair: 'pony', leg: 'tight', slim: 1 }],
];

export function mount(wow, { done, total }) {
  const back = wow.querySelector('.st-back'), front = wow.querySelector('.st-front'), g = front.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let S3 = null;
  try { S3 = stadium(back); } catch (e) { console.warn(e.message); }
  if (S3) { const show = () => S3 && S3.picture(bigScreen(done, total)); show(); } else back.style.display = 'none';
  let W = 1, H = 1, D = 1, slow = 1, q = GAP * 3 - 9, t = 3, go = 0, hold = false, wave = 0, V = {}, sparks = [], dead = false; const rnd = seeded(41);
  if (still) q = Math.round(q / GAP) * GAP + LEN * .5;
  function size() {
    W = wow.clientWidth; H = wow.clientHeight; if (!W || !H) return false; D = Math.max(.7, Math.min(1.5, devicePixelRatio || 1) * slow); for (const c of [back, front]) { c.width = Math.round(W * D); c.height = Math.round(H * D); }
    const tall = innerWidth <= 620 || (innerWidth <= 860 && H > W), last = wow.querySelector('.wow-copy').lastElementChild.getBoundingClientRect(), end = 1 - (last.bottom - wow.getBoundingClientRect().top + 14) / H * 2, A = W / H;
    const top = tall ? Math.min(.2, end - .05) : .36, foot = tall ? -.80 : -.84, f = tall ? 1.25 : 1.4; V = { ...V, A, f, tall, hy: tall ? lerp(foot, top, .42) : -.40, sx: tall ? -.04 : A > 1.75 ? .36 : .40, D: 1.82 * f / (top - foot) }; V.h = (V.hy - foot) * V.D / f; V.psi = Math.atan(V.sx * A / f) - (tall ? -.2 : .02); return true;
  }
  const see = (p, h) => { const x = p[0] - V.cam[0], y = p[1] - V.cam[1], X = x * V.right[0] + y * V.right[1], Z = x * V.fwd[0] + y * V.fwd[1]; return [(V.f / V.A * X / Z + 1) / 2 * W, (1 - (V.f * (h - V.h) / Z + V.hy)) / 2 * H, Z, V.f * H / 2 / Z]; };
  const poly = (pts, c) => { g.fillStyle = c; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); };
  // a hurdle across one lane; part 0 is what is behind its runner, part 1 what is in front
  function hurdle(s, lane, part) {
    const at = (o, a, h) => { const p = track(s + a, R + (lane - 1 + o) * LANE); return see(p, h); }, c = at(.5, 0, .4); if (c[2] < .5 || c[0] < -300 || c[0] > W + 300) return; const T = .024;
    const post = (o) => { poly([at(o, -T, 0), at(o, T, 0), at(o, T, .8), at(o, -T, .8)], '#e8efe9'); poly([at(o, -.6, 0), at(o, .03, 0), at(o, .03, .035), at(o, -.6, .035)], '#b9c7c0'); };
    const b = (o0, o1, col) => { poly([at(o0, -T, .84), at(o1, -T, .84), at(o1, -T, .68), at(o0, -T, .68)], col); poly([at(o0, -T, .845), at(o1, -T, .845), at(o1, T, .845), at(o0, T, .845)], '#fff'); };
    if (!part) { post(.1); for (let i = 0; i < 3; i++) b(.06 + i * .15, .21 + i * .15, i % 2 ? '#e8573a' : '#fff'); } else { for (let i = 3; i < 6; i++) b(.06 + i * .15, .21 + i * .15, i % 2 ? '#e8573a' : '#fff'); post(.92); }
  }
  function athlete(s, lane, look, hair) {
    const m = moving(s), p = track(s, R + (lane - .5) * LANE), a = see(p, 0); if (a[2] < .5) return; const u = a[3] * 1.82 / 100, air = clamp((m.hip - 48) / 20);
    for (const dx of [-26, 22]) { g.globalAlpha = .26 - .12 * air; g.fillStyle = '#2a0c08'; g.beginPath(); g.ellipse(a[0] + dx * u * (1 + air), a[1] + 1 * u, 36 * u * (1 + air * .3), Math.max(1, 3.4 * u * (V.h * 1.2 + .25)), 0, 0, TAU); g.fill(); } g.globalAlpha = 1;
    paint(g, paths(hair + m.key, { pose: m.pose, hair, leg: 'tight', sleeve: 'none', slim: hair !== 'short', bib: '1' }), a[0], a[1] - m.hip * u, u, LOOKS[look]);
  }
  function draw() {
    const me = track(q, R8), c = track(q, R8 + V.D); V.cam = [c[0], c[1]]; const n = [me[4], me[5]], k = [me[2], me[3]], cs = Math.cos(V.psi), sn = Math.sin(V.psi); V.fwd = [-n[0] * cs - k[0] * sn, -n[1] * cs - k[1] * sn]; V.right = [V.fwd[1], -V.fwd[0]];
    if (S3) S3.draw(V, { t, go, wave });
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    for (const [s, r, h, look, key, o, bar] of FIELD) { const p = track(s, R - r), a = see(p, 0); if (a[2] < 3 || a[0] < W * (V.tall ? -.1 : .34) || a[0] > W + 120) continue; const u = a[3] * h / 100; g.globalAlpha = .3; g.fillStyle = '#04180f'; g.beginPath(); g.ellipse(a[0], a[1], 34 * u, 3 * u, 0, 0, TAU); g.fill(); g.globalAlpha = 1;
      if (bar) { const w = 70 * u; g.fillStyle = '#2f7fb8'; g.fillRect(a[0] - 8 * u, a[1] - 34 * u, w * 1.5, 34 * u); g.fillStyle = '#5aa9d8'; g.fillRect(a[0] - 8 * u, a[1] - 34 * u, w * 1.5, 7 * u); g.strokeStyle = '#fff'; g.lineWidth = Math.max(1, 2.4 * u); g.beginPath(); g.moveTo(a[0] - 34 * u, a[1]); g.lineTo(a[0] - 34 * u, a[1] - 112 * u); g.moveTo(a[0] + 40 * u, a[1]); g.lineTo(a[0] + 40 * u, a[1] - 112 * u); g.stroke(); g.strokeStyle = '#ffcf3f'; g.beginPath(); g.moveTo(a[0] - 34 * u, a[1] - 92 * u); g.lineTo(a[0] + 40 * u, a[1] - 92 * u); g.stroke(); }
      paint(g, paths('f' + key, o), a[0], a[1] - (bar ? 116 : 49) * u, u, LOOKS[look]); }
    // far lanes first: the hurdle behind the runner, the runner, the hurdle in front
    const near = Math.round((q - LEN * .52) / GAP), sets = []; for (let i = near - 2; i <= near + 1; i++) sets.push(i * GAP + LEN * .52);
    for (let lane = 1; lane <= 8; lane++) { for (const s of sets) hurdle(s, lane, 0); for (const [l, dx, look, hair] of RACE) if (l === lane) athlete(q + dx, lane, look, hair); for (const s of sets) hurdle(s, lane, 1); }
    g.fillStyle = '#ffb08a'; for (const p of sparks) { g.globalAlpha = clamp(p.l * 1.6) * .8; g.beginPath(); g.arc(p.x, p.y, p.r, 0, TAU); g.fill(); } g.globalAlpha = 1;
  }
  let raf = 0, last = 0, on = false, late = 0, seen = 0, ground = 0;
  function frame(now) {
    if (dead) return; if (!wow.isConnected) { dead = true; return; } raf = 0; if (!on || document.hidden) return; raf = requestAnimationFrame(frame); if (document.querySelector('dialog.edition-film[open]')) return; const gap = now - last; if (gap < (slow < .5 ? 62 : 24)) return; const dt = Math.min(.06, gap / 1000); last = now;
    if (gap < 400 && ++seen > 30) { late = late * .95 + (gap > 48 ? 1 : 0) * .05; if (late > .6 && slow > .5) { slow *= .75; late = 0; seen = 0; size(); } }
    go += ((hold ? 1 : 0) - go) * Math.min(1, dt * (hold ? 4 : .9)); t += dt; wave += dt * (1.1 + go); q = (q + dt * lerp(2.9, 8.6, go)) % LAP;
    // dust off the spikes each time a foot leaves the ground
    const m = moving(q), n = m.key[0] === 'r' ? +m.key.slice(1) : -1, off = n >= 0 && (n % 16 === 14); if (off && !ground && S3) { const a = see(track(q - .5, R8), 0); for (let i = 0; i < 7; i++) sparks.push({ x: a[0], y: a[1], vx: -(20 + 60 * rnd()) * H / 700, vy: -(20 + 70 * rnd()) * H / 700, r: (.8 + 1.6 * rnd()) * H / 700, l: .9 }); } ground = off;
    for (const p of sparks) { p.l -= dt * 1.5; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * H / 700 * dt; } sparks = sparks.filter((p) => p.l > 0); draw();
  }
  const wake = () => { if (!raf && !still && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  wow.addEventListener('pointerdown', (e) => { if (!e.target.closest('a, button')) { hold = true; setTimeout(() => { if (!down) hold = false; }, 1600); down = true; } }); let down = false;
  for (const k of ['pointerup', 'pointercancel', 'pointerleave']) wow.addEventListener(k, () => { if (down) { down = false; setTimeout(() => { if (!down) hold = false; }, 1500); } });
  document.addEventListener('visibilitychange', wake);
  back.addEventListener('webglcontextlost', (e) => { e.preventDefault(); S3 = null; }); back.addEventListener('webglcontextrestored', () => { try { S3 = stadium(back); S3.picture(bigScreen(done, total)); } catch { S3 = null; } });
  if (size()) draw(); let rt = 0; new ResizeObserver(() => { cancelAnimationFrame(rt); rt = requestAnimationFrame(() => { if (!dead && size()) draw(); }); }).observe(wow);
  const run = (s) => { on = s; if (s) wake(); }; if (window.WOW) { WOW.on(run); WOW.find(); } else run(true);
  wow.stadium = { at(m, g0 = 0) { q = m; go = g0; on = false; draw(); }, GAP, LAP };
}
