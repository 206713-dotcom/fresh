/* Fresh Biology: the entrance film, about eight and a half seconds, drawn as a molecular animation.
   Shot 1  a DNA double helix turning in the dark, close enough to see each sugar, phosphate and base:
           the bases are coloured by letter, so every A sits opposite a T and every C opposite a G.
   Shot 2  the helix is unzipped at a replication fork. Each old strand (blue backbone) is the template for a new one
           (gold backbone), built base by base, so each copy is one old strand and one new strand.
   Shot 3  the camera pulls back about two hundred and fifty times: DNA wound round histone spools (nucleosomes),
           the coiled fibre, then a whole chromosome of two identical sister chromatids joined at the centromere.
   Shot 4  the title, and the home page comes up.
   Every atom and protein is a lit sphere, drawn back to front in one WebGL pass, with depth of field and a drift of
   out-of-focus molecules, so it stays smooth on a phone. Scales are true to life where it matters (B-DNA: 2 nm wide,
   0.34 nm and about 34 degrees per base pair; nucleosome: 147 base pairs in 1.65 turns; chromatid about 0.7 um wide);
   the speed and the order of events are not (replication happens long before the chromosome condenses).
   Click, tap or press a key to skip. It does not play for people who ask for reduced motion. */
window.addEventListener('fresh-science-ready', () => {
  'use strict';
  const root = document.documentElement, el = document.getElementById('intro');
  const I = (window.BioIntro = { playing: root.classList.contains('intro'), done: false });
  let ended = false;
  function finish(fast) {
    if (ended) return; ended = true;
    el.style.transition = `opacity ${fast ? 0.18 : 0.5}s ease`; el.style.opacity = '0'; el.style.pointerEvents = 'none';
    setTimeout(() => { root.classList.remove('intro'); el.remove(); I.playing = false; I.done = true; window.dispatchEvent(new Event('bio-intro-done')); }, fast ? 200 : 520);
  }
  if (!I.playing || !el) { if (el) el.remove(); root.classList.remove('intro'); I.playing = false; I.done = true; return; }
  try { sessionStorage.setItem('bio.intro', '1'); } catch (e) { }
  const c = document.getElementById('introGL'), sky = document.getElementById('introSky'), flash = document.getElementById('introFlash'), cap = document.getElementById('introCap');
  let gl = null; try { gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
  if (!gl) { setTimeout(() => finish(true), 250); return; }

  /* ---------- drawing: one lit sphere per point, sorted far to near ---------- */
  const VS = `attribute vec3 aP; attribute float aR; attribute vec3 aC; attribute float aA;
uniform float uF, uAsp, uH, uFocus, uAp, uMax, uFogN, uFogF, uFade;
varying vec3 vC; varying float vA, vB, vFog;
void main(){
  float d = -aP.z;
  gl_Position = vec4(aP.x*uF/(uAsp*d), aP.y*uF/d, 0.0, 1.0);
  float px = aR*uF*uH/d, coc = uAp*abs(d - uFocus)/d*uH, s = px + coc;
  gl_PointSize = min(s, uMax);
  vB = clamp(coc/max(s, 1.0), 0.0, 0.92);
  vA = aA*uFade*mix(1.0, 0.55, vB);
  vC = aC; vFog = clamp((d - uFogN)/(uFogF - uFogN), 0.0, 1.0);
}`;
  const FS = `precision mediump float;
varying vec3 vC; varying float vA, vB, vFog;
uniform vec3 uFogC, uRim;
void main(){
  vec2 q = gl_PointCoord*2.0 - 1.0; q.y = -q.y;
  float r2 = dot(q, q); if (r2 > 1.0) discard;
  float rr = sqrt(r2), edge = 1.0 - smoothstep(1.0 - max(vB, 0.08), 1.0, rr);
  vec3 n = vec3(q, sqrt(max(0.0, 1.0 - r2))), L = normalize(vec3(-0.45, 0.62, 0.64));
  float dif = max(dot(n, L), 0.0), rim = pow(1.0 - n.z, 2.4), spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 26.0);
  vec3 col = vC*(0.2 + 0.92*dif) + uRim*rim*0.5 + vec3(spec*0.32);
  col = mix(col, vC*0.7 + uRim*0.12, vB);
  col = mix(col, uFogC, vFog);
  float a = vA*edge*(1.0 - vFog*0.55)*mix(1.0, 0.75 - 0.35*r2, vB);
  gl_FragColor = vec4(col*a, a);
}`;
  const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = mk(gl.VERTEX_SHADER, VS), fs = mk(gl.FRAGMENT_SHADER, FS), prog = gl.createProgram();
  if (!vs || !fs) { finish(true); return; }
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { finish(true); return; }
  gl.useProgram(prog); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
  const U = {}; ['uF', 'uAsp', 'uH', 'uFocus', 'uAp', 'uMax', 'uFogN', 'uFogF', 'uFade', 'uFogC', 'uRim'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
  const A = {}; ['aP', 'aR', 'aC', 'aA'].forEach(n => A[n] = gl.getAttribLocation(prog, n));
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  const STRIDE = 8 * 4;
  gl.enableVertexAttribArray(A.aP); gl.vertexAttribPointer(A.aP, 3, gl.FLOAT, false, STRIDE, 0);
  gl.enableVertexAttribArray(A.aR); gl.vertexAttribPointer(A.aR, 1, gl.FLOAT, false, STRIDE, 12);
  gl.enableVertexAttribArray(A.aC); gl.vertexAttribPointer(A.aC, 3, gl.FLOAT, false, STRIDE, 16);
  gl.enableVertexAttribArray(A.aA); gl.vertexAttribPointer(A.aA, 1, gl.FLOAT, false, STRIDE, 28);
  const ptRange = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE) || [1, 64];

  const small = window.innerWidth < 700, Q = small ? 0.55 : 1;           // fewer spheres on a phone
  const MAX = 9000, P = new Float32Array(MAX * 3), R = new Float32Array(MAX), C = new Float32Array(MAX * 3), AL = new Float32Array(MAX);
  const CAM = new Float32Array(MAX * 3), KEY = new Float32Array(MAX), OUT = new Float32Array(MAX * 8);
  let n = 0;
  function add(x, y, z, r, col, a) { if (n >= MAX || a <= 0.004) return; P[n * 3] = x; P[n * 3 + 1] = y; P[n * 3 + 2] = z; R[n] = r; C[n * 3] = col[0]; C[n * 3 + 1] = col[1]; C[n * 3 + 2] = col[2]; AL[n] = a; n++; }

  /* ---------- small tools ---------- */
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), sm = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }, lerp = (a, b, u) => a + (b - a) * u;
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rnd = rng(610);
  const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

  /* ---------- colours ---------- */
  const BASE = [[0.1, 0.74, 0.63], [0.98, 0.45, 0.36], [0.55, 0.47, 0.98], [0.99, 0.74, 0.27]];   // A teal, T coral, G violet, C amber
  const COMP = [1, 0, 3, 2];                                                                    // A-T, G-C
  const PHOS = [0.72, 0.84, 0.97], SUGAR = [0.5, 0.64, 0.84];                                    // an old strand: blue
  const PHOS_NEW = [0.99, 0.87, 0.58], SUGAR_NEW = [0.86, 0.7, 0.42];                            // a new strand: gold
  const HELICASE = [0.74, 0.82, 0.74], POLY = [0.84, 0.76, 0.7], HISTONE = [0.97, 0.7, 0.52];
  const SOUP = [[0.22, 0.42, 0.58], [0.26, 0.5, 0.52], [0.34, 0.38, 0.6], [0.45, 0.4, 0.5]];
  const FOG = [0.02, 0.07, 0.11], RIM = [0.55, 0.85, 1.0];

  /* ---------- B-DNA: 0.34 nm and 360/10.5 degrees per base pair, phosphates 0.95 nm from the axis ---------- */
  const RISE = 0.34, TWIST = 2 * Math.PI / 10.5, GROOVE = 2.55;          // the second strand sits 146 degrees round: major and minor grooves
  const SEQ = []; for (let i = 0; i < 220; i++) SEQ.push(Math.floor(rnd() * 4));
  const base = i => SEQ[((i % 220) + 220) % 220];
  // one nucleotide of strand s (0 or 1) of base pair i, in the helix's own frame (axis along x): phosphate, sugar, and the
  // base as two spheres on the line from this sugar to the partner's sugar, so each pair makes one rung across the helix
  const sugar = (i, s, phase) => { const th = i * TWIST + phase + (s ? GROOVE : 0) + (s ? -0.28 : 0.28); return [i * RISE + (s ? 0.3 : -0.3), 0.72 * Math.cos(th), 0.72 * Math.sin(th)]; };
  function nt(i, s, phase, out) {
    const th = i * TWIST + phase + (s ? GROOVE : 0), x = i * RISE + (s ? 0.12 : -0.12);
    const g = sugar(i, s, phase), h = sugar(i, 1 - s, phase), on = f => [g[0] + (h[0] - g[0]) * f, g[1] + (h[1] - g[1]) * f, g[2] + (h[2] - g[2]) * f];
    out.length = 0;
    out.push([x, 0.95 * Math.cos(th), 0.95 * Math.sin(th), 0.31, s]);   // phosphate
    out.push([g[0], g[1], g[2], 0.27, s]);                              // sugar
    const b1 = on(0.24), b2 = on(0.46);
    out.push([b1[0], b1[1], b1[2], 0.23, s + 2], [b2[0], b2[1], b2[2], 0.21, s + 2]);
    return out;
  }
  const tmp = [];
  const jit = (k, t) => 0.035 * Math.sin(t * 6.3 + k * 12.9898);
  // put one nucleotide into the scene; T is a function from the helix frame to world space
  function putNt(i, s, phase, t, T, colours, a, grow) {
    nt(i, s, phase, tmp);
    const bcol = BASE[s ? COMP[base(i)] : base(i)];
    for (let k = 0; k < tmp.length; k++) {
      const p = tmp[k], w = T(p[0], p[1], p[2]), j = i * 7 + s * 3 + k;
      const col = p[4] >= 2 ? bcol : (k === 0 ? colours[0] : colours[1]);
      add(w[0] + jit(j, t), w[1] + jit(j + 1.7, t), w[2] + jit(j + 3.1, t), p[3] * (grow == null ? 1 : grow), col, a);
    }
  }
  const ident = (x, y, z) => [x, y, z];
  const aspect = () => c.clientWidth / Math.max(1, c.clientHeight);   // below 0.82 the screen is tall: stand the helix up, step back
  // a globular protein: a lumpy ball of overlapping lobes (Fibonacci points on a sphere, plus a core)
  const LOBES = []; for (let h = 0; h < 13; h++) { const y = 1 - 2 * (h + 0.5) / 13, r = Math.sqrt(1 - y * y), a = h * 2.39996; LOBES.push([Math.cos(a) * r, y, Math.sin(a) * r, 0.55 + 0.12 * ((h * 5) % 4) / 3]); }
  function blob(x, y, z, size, col, a, spin) {
    add(x, y, z, size * 0.95, col, a);
    const cs = Math.cos(spin), sn = Math.sin(spin);
    for (const L of LOBES) add(x + (L[0] * cs - L[2] * sn) * size * 0.72, y + L[1] * size * 0.72, z + (L[0] * sn + L[2] * cs) * size * 0.72, L[3] * size, col, a);
  }

  /* ---------- the drift of out-of-focus molecules: a box around the camera's target, scaled to the shot ---------- */
  const SOUPN = Math.round(70 * Q), soup = [];
  for (let i = 0; i < SOUPN; i++) { const front = i % 9 === 0; soup.push({ x: rnd() * 2 - 1, y: rnd() * 2 - 1, z: front ? 0.42 + 0.12 * rnd() : -(0.55 + 1.1 * rnd()), r: (front ? 0.03 : 0.05) + 0.09 * rnd(), c: SOUP[i % 4], k: rnd() * 6.28, v: 0.02 + 0.05 * rnd() }); }
  function drawSoup(tx, ty, tz, scale, t, a) {
    for (const s of soup) {
      const z = s.z * scale, wide = s.z > 0 ? 0.5 : 1.6, x = (s.x + Math.sin(t * s.v * 3 + s.k) * 0.04) * scale * wide, y = (s.y + Math.cos(t * s.v * 2.3 + s.k) * 0.04) * scale * (s.z > 0 ? 0.35 : 1);
      add(tx + x, ty + y, tz + z, s.r * scale, s.c, 0.55 * a);
    }
  }

  /* ---------- shot 3: the chromosome, built once (units: nm) ---------- */
  // each sister chromatid is a rod about 700 nm wide, bent at the centromere; together they make the X
  const CHR = [];
  function chromatid(side) {
    const P0 = [side * 720, 2050, 0], C0 = [side * 190, -120, 0], P2 = [side * 860, -2350, 0];
    const P1 = [2 * C0[0] - (P0[0] + P2[0]) / 2, 2 * C0[1] - (P0[1] + P2[1]) / 2, 0];
    const at = v => [(1 - v) * (1 - v) * P0[0] + 2 * (1 - v) * v * P1[0] + v * v * P2[0], (1 - v) * (1 - v) * P0[1] + 2 * (1 - v) * v * P1[1] + v * v * P2[1], 0];
    const tan = v => norm([2 * (1 - v) * (P1[0] - P0[0]) + 2 * v * (P2[0] - P1[0]), 2 * (1 - v) * (P1[1] - P0[1]) + 2 * v * (P2[1] - P1[1]), 0]);
    const rad = v => 350 * (1 - 0.5 * Math.exp(-Math.pow((v - 0.5) / 0.07, 2))) * (0.7 + 0.3 * sm(0, 0.08, v) * sm(1, 0.92, v));
    return { at, tan, rad };
  }
  const CL = chromatid(-1), CR = chromatid(1);
  [[CL, [0.3, 0.6, 0.88]], [CR, [0.32, 0.68, 0.82]]].forEach(([ch, col]) => {
    const N4 = Math.round(1100 * Q);
    for (let k = 0; k < N4; k++) {
      const v = rnd(), q = ch.at(v), t = ch.tan(v), n1 = norm(cross(t, [0, 0, 1])), n2 = cross(t, n1), r = ch.rad(v) * (0.5 + 0.5 * Math.sqrt(rnd())), a = rnd() * 6.2832;
      const sh = 0.8 + 0.35 * rnd();
      CHR.push([q[0] + n1[0] * r * Math.cos(a) + n2[0] * r * Math.sin(a), q[1] + n1[1] * r * Math.cos(a) + n2[1] * r * Math.sin(a), n2[2] * r * Math.sin(a) + n1[2] * r * Math.cos(a), 80 + 55 * rnd(), [col[0] * sh, col[1] * sh, col[2] * sh]]);
    }
  });
  // where the camera starts: a point on the front of the left chromatid's upper arm
  const VP = 0.24, PQ = CL.at(VP), PR = CL.rad(VP), PT = [PQ[0], PQ[1], PR + 20];
  // the coiled fibre near that point: worm-like chains about 30 nm thick
  const FIB = [];
  for (let k = 0, NC = Math.round(34 * Q); k < NC; k++) {
    let a = rnd() * 6.2832, d = Math.sqrt(rnd()) * 520, x = PT[0] + Math.cos(a) * d, y = PT[1] + Math.sin(a) * d, z = PT[2] - 40 - rnd() * 140;
    let dir = norm([rnd() - 0.5, rnd() - 0.5, (rnd() - 0.5) * 0.6]);
    for (let s = 0; s < 46; s++) {
      dir = norm([dir[0] + (rnd() - 0.5) * 0.5, dir[1] + (rnd() - 0.5) * 0.5, dir[2] * 0.9 + (rnd() - 0.5) * 0.25]);
      x += dir[0] * 11; y += dir[1] * 11; z += dir[2] * 11;
      const sh = 0.85 + 0.3 * rnd(); FIB.push([x, y, z, 15, [0.42 * sh, 0.72 * sh, 0.9 * sh]]);
    }
  }
  // beads on a string: nucleosomes, each 147 base pairs wound 1.65 times round a histone octamer, joined by linker DNA
  const NUC = [];
  {
    const dirc = norm([1, 0.22, 0.08]), side = norm(cross(dirc, [0, 0, 1])), up = cross(side, dirc);
    let prev = null;
    for (let j = -7; j <= 7; j++) {
      const cx = PT[0] + dirc[0] * j * 17 + side[0] * (j % 2 ? 4 : -4), cy = PT[1] + dirc[1] * j * 17 + side[1] * (j % 2 ? 4 : -4), cz = PT[2] + 30 + up[2] * (j % 2 ? 2 : -2);
      // the disc's axis tilts from bead to bead
      const ax = norm([Math.sin(j * 1.7) * 0.6, Math.cos(j * 2.3) * 0.5, 0.8]), e1 = norm(cross(ax, [0.3, 0.9, 0.1])), e2 = cross(ax, e1);
      for (let h = 0; h < 8; h++) {                       // the histone octamer: two stacked rings of four
        const a = h % 4 * 1.5708 + (h > 3 ? 0.78 : 0), zz = h > 3 ? 1.15 : -1.15;
        NUC.push([cx + (e1[0] * Math.cos(a) + e2[0] * Math.sin(a)) * 1.7 + ax[0] * zz, cy + (e1[1] * Math.cos(a) + e2[1] * Math.sin(a)) * 1.7 + ax[1] * zz, cz + (e1[2] * Math.cos(a) + e2[2] * Math.sin(a)) * 1.7 + ax[2] * zz, 2.0, HISTONE]);
      }
      const W = 1.65 * 6.2832, steps = 52, pts = [];
      for (let s = 0; s <= steps; s++) {
        const a = -W / 2 + W * s / steps, hz = (s / steps - 0.5) * 2.6 * 1.65;
        pts.push([cx + (e1[0] * Math.cos(a) + e2[0] * Math.sin(a)) * 4.2 + ax[0] * hz, cy + (e1[1] * Math.cos(a) + e2[1] * Math.sin(a)) * 4.2 + ax[1] * hz, cz + (e1[2] * Math.cos(a) + e2[2] * Math.sin(a)) * 4.2 + ax[2] * hz]);
      }
      if (prev) {                                         // linker DNA from the last bead to this one
        const a0 = prev, b0 = pts[0], L = Math.hypot(b0[0] - a0[0], b0[1] - a0[1], b0[2] - a0[2]), m = Math.max(2, Math.round(L / 0.95));
        for (let s = 1; s < m; s++) { const u = s / m; NUC.push([lerp(a0[0], b0[0], u), lerp(a0[1], b0[1], u), lerp(a0[2], b0[2], u) + Math.sin(u * 3.14) * 1.5, 1.0, PHOS]); }
      }
      pts.forEach(p => NUC.push([p[0], p[1], p[2], 1.0, PHOS]));
      prev = pts[pts.length - 1];
    }
  }
  const CHC = [0, -150, 0];                               // the chromosome's middle
  const NC = [PT[0], PT[1], PT[2] + 30];                  // the middle of the string of beads

  /* ---------- the timeline ---------- */
  const T1 = 2.35, T2 = 4.8, T3 = 7.15, END = 8.5;        // shot starts and the end
  const CAPS = [
    [0.45, 2.15, 'DNA', 'pair'],
    [2.6, 4.6, 'Copied', 'Each strand is the template for a new one'],
    [4.95, 6.15, 'Histones', 'DNA winds round protein spools'],
    [6.45, 7.1, 'Chromosome', 'Coiled tight: two identical copies joined at the centromere'],
    [7.25, END - 0.3, 'Fresh Biology', 'Cambridge IGCSE 0610']
  ];
  let capOn = -1;
  function setCap(i) {
    if (i === capOn) return; capOn = i; cap.classList.remove('on');
    if (i < 0) return;
    setTimeout(() => {
      if (capOn !== i) return;
      const [, , title, line] = CAPS[i]; cap.firstChild.textContent = title; const sp = cap.lastChild; sp.textContent = '';
      if (line === 'pair') {                              // the letters in their own colours, the same as the bases on screen
        const hex = c => '#' + c.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
        const L = (ch, col) => { const b = document.createElement('i'); b.textContent = ch; b.style.color = hex(col); return b; };
        sp.append('Two strands, paired ', L('A', BASE[0]), '–', L('T', BASE[1]), ' and ', L('C', BASE[3]), '–', L('G', BASE[2]));
      } else sp.textContent = line;
      cap.classList.toggle('title', i === CAPS.length - 1); cap.classList.add('on');
    }, 90);
  }

  /* ---------- one frame ---------- */
  let cam = { eye: [0, 0, 10], at: [0, 0, 0], up: [0, 1, 0], fov: 0.9, focus: 10, ap: 0.05, fogN: 12, fogF: 40 };
  function shot1(t) {                                     // the helix glides past, turning
    const u = t / T1, phase = -t * 0.75, tx = lerp(-2.6, 2.4, ease(u));
    for (let i = -44; i <= 44; i++) { putNt(i, 0, phase, t, ident, [PHOS, SUGAR], 1); putNt(i, 1, phase, t, ident, [PHOS, SUGAR], 1); }
    const at = [tx, 0, 0], eye = [tx - 2.4 + 1.2 * u, 1.9 - 0.6 * u, 6.6 - 0.5 * u];
    const D = Math.hypot(eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]);
    cam = { eye, at, up: [0, 1, 0], fov: 0.95, focus: lerp(D * 2.4, D, ease(t / 0.9)), ap: 0.055, fogN: D * 1.3, fogF: D * 4 };
    drawSoup(at[0], at[1], at[2], 9, t, 1);
  }
  function shot2(t) {                                     // the replication fork moves left; two daughter helices grow behind it
    const u = (t - T1) / (T2 - T1), phase = 0.4 - t * 0.35, xf = lerp(7.5, -4.2, ease(u)), ALPHA = 0.48, SPOL = 2.3;
    for (let i = -60; i <= 60; i++) {
      const x = i * RISE;
      if (x > xf) { putNt(i, 0, phase, t, ident, [PHOS, SUGAR], 1); putNt(i, 1, phase, t, ident, [PHOS, SUGAR], 1); continue; }
      const s = xf - x;
      for (const k of [1, -1]) {                          // daughter k keeps old strand (k > 0 ? 0 : 1) and gains a new partner
        const b = -k * ALPHA * sm(0, 3.2, s), cb = Math.cos(b), sb = Math.sin(b), off = k * 1.25 * sm(0, 2.6, s);
        const T = (px, py, pz) => { const vx = px - xf, vy = py; return [xf + vx * cb - vy * sb, vx * sb + vy * cb + off, pz]; };
        const old = k > 0 ? 0 : 1, fresh = 1 - old;
        putNt(i, old, phase, t, T, [PHOS, SUGAR], 1);
        const g = clamp((s - SPOL) / 0.9, 0, 1);
        if (g > 0) {
          const seedA = (i * 13.37 + k * 7.1), fly = (1 - ease(g)) * 3.2;
          const Tn = (px, py, pz) => { const w = T(px, py, pz); return [w[0] + Math.sin(seedA) * fly, w[1] + k * Math.abs(Math.cos(seedA * 1.3)) * fly, w[2] + Math.cos(seedA * 0.7) * fly]; };
          putNt(i, fresh, phase, t, Tn, [PHOS_NEW, SUGAR_NEW], ease(g), 0.65 + 0.35 * g);
        }
      }
    }
    // helicase: a ring of six subunits round the DNA at the fork, turning as it unzips
    for (let h = 0; h < 6; h++) {
      const a = h * 1.0472 + t * 1.6;
      for (let l = 0; l < 3; l++) { const aa = a + (l - 1) * 0.3, rr = 1.75 + (l === 1 ? 0.25 : 0); add(xf + 0.5 + (l - 1) * 0.28, rr * Math.cos(aa), rr * Math.sin(aa), l === 1 ? 0.72 : 0.58, HELICASE, 0.95); }
    }
    // the two polymerases, one on each new helix, where the new strand is being built
    for (const k of [1, -1]) {
      const s = SPOL + 0.3, b = -k * ALPHA * sm(0, 3.2, s), off = k * 1.25 * sm(0, 2.6, s), cx = xf - s * Math.cos(b), cy = -s * Math.sin(b) + off;
      blob(cx, cy + k * 0.9, 0.9, 1.45, POLY, 0.92, t * 0.8 * k);
    }
    const back = aspect() < 0.82 ? 1.65 : 1, at = [xf - 2.4, -1.1, 0], eye = [at[0] + 3.4 * back, at[1] + 2.6 * back, at[2] + (11 - 1.2 * u) * back];
    const D = Math.hypot(eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]);
    cam = { eye, at, up: [0, 1, 0], fov: 0.95, focus: D, ap: 0.045, fogN: D * 1.25, fogF: D * 3.5 };
    drawSoup(at[0], at[1], at[2], 13, t, 1);
  }
  function shot3(t) {                                     // pull back from nucleosomes to the whole chromosome
    // a slow drift over the beads for the first second, then a pull back of about a hundred times
    const HOLD = 1.0, h = clamp((t - T2) / HOLD, 0, 1), u = clamp((t - T2 - HOLD) / (T3 - T2 - HOLD), 0, 1);
    const D = lerp(52, 72, h) * (aspect() < 0.82 ? 1.7 : 1) * Math.exp(Math.log(7200 / 72) * (0.5 - 0.5 * Math.cos(Math.PI * u)) + (t > T3 ? (t - T3) * 0.02 : 0));
    // on a wide screen the finished chromosome stands to the right, clear of the title
    const asp = aspect(), side = asp > 1.15 ? -0.36 * D * Math.tan(0.435) * asp : 0;
    const wT = sm(Math.log(120), Math.log(4200), Math.log(D)), END3 = [CHC[0] + side, CHC[1], CHC[2]];
    const at = [lerp(NC[0] - 8 + 16 * h, END3[0], wT), lerp(NC[1], END3[1], wT), lerp(NC[2], END3[2], wT)];
    const yaw = 0.2 - 0.12 * u - (t > T3 ? (t - T3) * 0.06 : 0), eye = [at[0] + D * Math.sin(yaw), at[1] + D * 0.12, at[2] + D * Math.cos(yaw)];
    const w2 = 1 - sm(150, 300, D), w3 = sm(110, 240, D) * (1 - sm(1300, 2600, D)), w4 = sm(480, 1300, D);
    const tail = t > T3 ? 1 - sm(END - 0.75, END - 0.2, t) : 1;
    if (w2 > 0.01) for (const p of NUC) add(p[0], p[1], p[2], p[3], p[4], w2);
    if (w3 > 0.01) for (const p of FIB) add(p[0], p[1], p[2], p[3], p[4], w3 * 0.9);
    if (w4 > 0.01) for (const p of CHR) add(p[0], p[1], p[2], p[3], p[4], w4 * tail);
    const focus = Math.hypot(eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]);
    cam = { eye, at, up: [0, 1, 0], fov: 0.87, focus, ap: 0.03, fogN: D * 1.15, fogF: D * 3 };
    drawSoup(at[0], at[1], at[2], D * 1.25, t, tail);
  }

  function size() { const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.6), w = Math.max(1, Math.round(c.clientWidth * dpr)), h = Math.max(1, Math.round(c.clientHeight * dpr)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } gl.viewport(0, 0, w, h); }
  const ORDER = []; for (let i = 0; i < MAX; i++) ORDER.push(i);
  function draw(t) {
    size(); n = 0;
    if (t < T1) shot1(t); else if (t < T2) shot2(t); else shot3(t);
    const W = c.width, H = c.height, asp = W / H, tall = asp < 0.82 && t < T2;      // on a tall screen the helix stands upright
    const f = norm([cam.at[0] - cam.eye[0], cam.at[1] - cam.eye[1], cam.at[2] - cam.eye[2]]), rt = norm(cross(f, cam.up)), up = cross(rt, f);
    const near = 0.02 * cam.focus; let m = 0;
    for (let i = 0; i < n; i++) {
      const dx = P[i * 3] - cam.eye[0], dy = P[i * 3 + 1] - cam.eye[1], dz = P[i * 3 + 2] - cam.eye[2], d = dx * f[0] + dy * f[1] + dz * f[2];
      if (d < near) continue;
      let x = dx * rt[0] + dy * rt[1] + dz * rt[2], y = dx * up[0] + dy * up[1] + dz * up[2];
      if (tall) { const s = x; x = -y; y = s; }
      CAM[i * 3] = x; CAM[i * 3 + 1] = y; CAM[i * 3 + 2] = -d; KEY[i] = d; ORDER[m++] = i;
    }
    const ord = ORDER.slice(0, m).sort((a, b) => KEY[b] - KEY[a]);
    for (let k = 0; k < m; k++) {
      const i = ord[k], o = k * 8;
      OUT[o] = CAM[i * 3]; OUT[o + 1] = CAM[i * 3 + 1]; OUT[o + 2] = CAM[i * 3 + 2]; OUT[o + 3] = R[i];
      OUT[o + 4] = C[i * 3]; OUT[o + 5] = C[i * 3 + 1]; OUT[o + 6] = C[i * 3 + 2]; OUT[o + 7] = AL[i];
    }
    // the cuts between shots are short dips to dark; the film fades up from dark at the start
    let fade = sm(0, 0.45, t) * (1 - 0.92 * Math.exp(-Math.pow((t - T1) / 0.13, 2))) * (1 - 0.92 * Math.exp(-Math.pow((t - T2) / 0.13, 2)));
    const uF = 1 / Math.tan(cam.fov / 2);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bufferData(gl.ARRAY_BUFFER, OUT.subarray(0, m * 8), gl.DYNAMIC_DRAW);
    gl.uniform1f(U.uF, uF); gl.uniform1f(U.uAsp, asp); gl.uniform1f(U.uH, H); gl.uniform1f(U.uFocus, cam.focus); gl.uniform1f(U.uAp, cam.ap);
    gl.uniform1f(U.uMax, Math.min(ptRange[1], H * 0.4)); gl.uniform1f(U.uFogN, cam.fogN); gl.uniform1f(U.uFogF, cam.fogF); gl.uniform1f(U.uFade, fade);
    gl.uniform3f(U.uFogC, FOG[0], FOG[1], FOG[2]); gl.uniform3f(U.uRim, RIM[0], RIM[1], RIM[2]);
    gl.drawArrays(gl.POINTS, 0, m);
    // the home page's light comes up behind the title
    const day = sm(END - 0.85, END - 0.1, t); sky.style.opacity = String(day); el.style.setProperty('--shade', String(1 - day));
    flash.style.opacity = '0';
    let ci = -1; CAPS.forEach((k, i) => { if (t >= k[0] && t < k[1]) ci = i; }); setCap(ci);
  }

  const FREEZE = /[?&]introT=([\d.]+)/.exec(location.search);   // for checking a single frame: ?introT=3.4
  let t0 = 0;
  function frame(now) {
    if (ended) return; if (!t0) t0 = now; const t = FREEZE ? +FREEZE[1] : (now - t0) / 1000;
    if (t >= END) { draw(END); finish(false); return; }
    draw(t); requestAnimationFrame(frame);
  }
  el.classList.add('mol');
  const skip = () => finish(true);
  el.addEventListener('pointerdown', skip); window.addEventListener('keydown', skip, { once: true });
  if (!FREEZE) setTimeout(() => finish(true), 14000);   // a tab that was hidden, or a very slow machine: never leave the film in the way
  requestAnimationFrame(frame);
}, { once: true });
