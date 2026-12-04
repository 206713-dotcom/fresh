/* Elements — the opening film, drawn live with WebGL2.
   One cloud of points (up to 120 000) is moved entirely on the GPU between mathematical objects: Euclid's first
   construction, a golden-angle sunflower, a torus, a Klein bottle, the map w = z², the Lorenz attractor and the
   word "Elements". A Mandelbrot zoom is drawn by a second shader. The music is synthesised (Web Audio) from the
   harmonic series of a low A, so the page needs no audio files.
   EL.film(canvas, {mode:'film'|'ambient', onCue, onEnd}) → { play, stop, destroy, seek, length }. */
(function () {
  const EL = (window.EL = window.EL || {});

  const VS = `#version 300 es
precision highp float;
in vec3 aL; in vec2 aT;
uniform float uT, uM, uDraw, uPow, uAsp, uSize, uAlpha, uN, uFit, uSpin;
uniform vec2 uOff, uTilt;
uniform vec3 uMouse;
uniform int uA, uB;
out vec3 vC; out float vA;
const float PI = 3.14159265;
float h1(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
mat3 rotY(float a){ float c = cos(a), s = sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rotX(float a){ float c = cos(a), s = sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
vec2 seg(vec2 a, vec2 b, float t){ return mix(a, b, t); }
vec2 construction(float u){
  vec2 A = vec2(-.5, -.29), B = vec2(.5, -.29), C = vec2(0., .576);
  float L0 = 1., L1 = 2. * PI, tot = 3. + 4. * PI, d = u * tot;
  if (d < L0) return seg(A, B, d);
  d -= L0; if (d < L1) { float a = d; return B + vec2(cos(PI + a), sin(PI + a)) * -1.0 * vec2(-1., 1.); }
  d -= L1; if (d < L1) { float a = d; return A + vec2(cos(a), sin(a)); }
  d -= L1; if (d < 1.) return seg(A, C, d);
  d -= 1.; return seg(C, B, min(d, 1.));
}
vec3 shape(int s, float i, float u){
  if (s == 0) {
    float uu = min(u, uDraw);
    vec2 p = construction(uu) * .5 + vec2(0., .07);
    float j = (h1(i + 2.) - .5) * .006;
    return vec3(p + j, (h1(i + 5.) - .5) * .02);
  }
  if (s == 1) {
    float k = floor(u * 2600.), r = .86 * sqrt(k / 2600.), th = k * 2.3999632 + uT * .05;
    float rr = .006 * sqrt(h1(i)), aa = h1(i + 1.) * 2. * PI;
    return vec3(r * cos(th) + rr * cos(aa), r * sin(th) + rr * sin(aa), (h1(i + 3.) - .5) * .02);
  }
  if (s == 2) {
    float a = fract(i * .6180339887) * 2. * PI, b = u * 2. * PI;
    vec3 p = vec3((.56 + .22 * cos(b)) * cos(a), .22 * sin(b), (.56 + .22 * cos(b)) * sin(a));
    return rotX(.55) * rotY(uT * .25) * p;
  }
  if (s == 3) {
    float a = fract(i * .6180339887) * 2. * PI, b = u * 2. * PI;
    float w = 2. + cos(a * .5) * sin(b) - sin(a * .5) * sin(2. * b);
    vec3 p = vec3(w * cos(a), w * sin(a), sin(a * .5) * sin(b) + cos(a * .5) * sin(2. * b)) * .2;
    return rotX(1.05) * rotY(uT * .2) * p;
  }
  if (s == 4) {
    float L = 50., li = floor(u * L), t = fract(u * L) * 2. - 1., g = (mod(li, 25.) / 12.) - 1.;
    vec2 z = li < 25. ? vec2(g, t) : vec2(t, g);
    float r = length(z), th = atan(z.y, z.x);
    vec2 w = pow(max(r, 1e-4), uPow) * vec2(cos(th * uPow), sin(th * uPow));
    return vec3(w * .62 / pow(1.42, uPow - 1.), 0.);
  }
  if (s == 5) return rotX(.15) * rotY(.35 * sin(uT * .18)) * aL;
  if (s == 6) return vec3(aT, 0.);
  /* s == 7: a Fibonacci sphere */
  float y = 1. - 2. * u, r = sqrt(1. - y * y), th = i * 2.3999632;
  return rotX(.4) * rotY(uT * .2) * vec3(r * cos(th), y, r * sin(th)) * .62;
}
void main(){
  float i = float(gl_VertexID), u = i / uN;
  vec3 pa = shape(uA, i, u), pb = shape(uB, i, u);
  float d = h1(i + 9.) * .35, m = smoothstep(0., 1., clamp((uM - d) / .65, 0., 1.));
  vec3 p = mix(pa, pb, m);
  p += sin(m * PI) * .28 * vec3(sin(i * .011 + uT), cos(i * .013 + uT * 1.3), sin(i * .007 + uT * .7));
  p = rotY(uSpin) * p;
  p = rotX(uTilt.y * .2) * rotY(uTilt.x * .3) * p;
  float persp = 2.2 / (2.2 + p.z);
  vec2 cp = vec2(p.x * persp * uFit / uAsp, p.y * persp * uFit) + uOff;
  /* the pointer pushes nearby points aside and lights them up */
  vec2 dm = (cp - uMouse.xy) * vec2(uAsp, 1.);
  float r2 = dot(dm, dm), fall = exp(-r2 * 14.) * uMouse.z;
  cp += dm / sqrt(max(r2, 1e-4)) * fall * .075 * vec2(1. / uAsp, 1.);
  gl_Position = vec4(cp, 0., 1.);
  float spark = step(.985, h1(i + 11.));
  gl_PointSize = uSize * persp * (.6 + h1(i + 7.) * .9) * (1. + spark * 1.4);
  vC = mix(vec3(.12, .36, 1.), vec3(.62, .86, 1.), h1(i + 3.));
  vC = mix(vC, vec3(1.), spark * .8);
  vA = uAlpha * (.55 + .45 * h1(i + 13.)) * (1. + 1.8 * fall);
}`;
  const FS = `#version 300 es
precision mediump float;
in vec3 vC; in float vA; out vec4 o;
void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .05, d) * vA; o = vec4(vC * a, a); }`;
  const VQ = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p; gl_Position = vec4(p, 0., 1.); }`;
  const FQ = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform vec2 uC; uniform float uS, uAl, uAsp, uR, uT;
void main(){
  vec2 q = uv * vec2(uAsp, 1.); float c0 = cos(uR), s0 = sin(uR);
  vec2 c = uC + mat2(c0, s0, -s0, c0) * q * uS, z = vec2(0.);
  float n = 0.; const float M = 230.;
  for (float k = 0.; k < M; k++) { z = vec2(z.x * z.x - z.y * z.y, 2. * z.x * z.y) + c; if (dot(z, z) > 64.) break; n++; }
  vec3 col = vec3(.008, .02, .05);
  if (n < M) {
    float mu = n - log2(log2(dot(z, z))) + 4.;
    float t = fract(mu * .03 + uT * .025);
    vec3 a = vec3(.02, .06, .18), b = vec3(.09, .33, .95), c = vec3(.6, .86, 1.);
    col = t < .4 ? mix(a, b, t / .4) : t < .7 ? mix(b, c, (t - .4) / .3) : mix(c, a, (t - .7) / .3);
    col = mix(vec3(.01, .03, .09), col, smoothstep(0., 24., mu));
  }
  o = vec4(col * uAl, 1.);
}`;

  function compile(gl, vs, fs) {
    const pr = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([k, src]) => {
      const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(pr, s);
    });
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    return pr;
  }
  function lorenz(N) {
    const a = new Float32Array(N * 3); let x = 0.1, y = 0, z = 0; const dt = 0.0045;
    for (let k = -2000; k < N; k++) {
      const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - (8 / 3) * z;
      x += dx * dt; y += dy * dt; z += dz * dt;
      if (k >= 0) { a[k * 3] = x / 36; a[k * 3 + 1] = (z - 25) / 36; a[k * 3 + 2] = y / 36; }
    }
    return a;
  }
  function word(N, text) {
    const c = document.createElement('canvas'), W = 1400, H = 340; c.width = W; c.height = H;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `700 230px -apple-system, "SF Pro Display", InterVariable, system-ui, sans-serif`; g.fillText(text, W / 2, H / 2 + 8);
    const d = g.getImageData(0, 0, W, H).data, pts = [];
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 128) pts.push(x, y);
    const a = new Float32Array(N * 2), r = EL.rng(7), n = pts.length / 2 || 1;
    for (let k = 0; k < N; k++) { const j = Math.floor(r() * n); a[k * 2] = ((pts[j * 2] || W / 2) / W - 0.5) * 1.7 + (r() - 0.5) * 0.002; a[k * 2 + 1] = -((pts[j * 2 + 1] || H / 2) / H - 0.5) * 0.41 + (r() - 0.5) * 0.002; }
    return a;
  }

  /* ---------- the film's timeline ---------- */
  const SS = EL.smoothRange = (t, a, b) => EL.ease((t - a) / (b - a));
  const CUES = (EL.filmCues = [
    { t: 0.6, text: 'A point is that which has no part.', by: 'Euclid, <i>Elements</i>, Book I, Definition 1' },
    { t: 3.2, text: 'On a given straight line, construct an equilateral triangle.', by: '<i>Elements</i>, Book I, Proposition 1' },
    { t: 10.4, tex: R('\\theta_n = n \\times 137.5^\\circ,\\qquad r_n = c\\sqrt{n}'), text: 'Each seed turns by the golden angle. No two ever line up.' },
    { t: 17.4, tex: R('V - E + F = 0'), text: 'A torus. Its Euler characteristic is zero, whatever you draw on it.' },
    { t: 24.4, text: 'A Klein bottle: one surface, no inside and no outside.' },
    { t: 31.4, tex: R('w = z^{2}'), text: 'Every angle is kept, yet the plane is wrapped around twice.' },
    { t: 39.4, tex: R('\\dot x = \\sigma(y - x),\\;\\; \\dot y = x(\\rho - z) - y,\\;\\; \\dot z = xy - \\beta z'), text: 'Three short equations. The path never repeats.' },
    { t: 47.6, tex: R('z_{n+1} = z_n^{\\,2} + c'), text: 'One rule, repeated. Detail without end.' },
    { t: 58.2, tex: R('e^{i\\pi} + 1 = 0'), text: '' }
  ]);
  function R(s) { return s; }
  const LEN = 66;
  function frame(t) {
    /* returns the shader state for time t */
    const s = { A: 0, B: 0, M: 0, draw: 0, pow: 1, alpha: 1, frac: 0, fs: 2.6, spin: 0 };
    const seq = [[0, 10, 0], [10, 17, 1], [17, 24, 2], [24, 31, 3], [31, 39, 4], [39, 47, 5]];
    if (t < 3) { s.draw = 0; s.alpha = SS(t, 0, 1.5) * 0.9; return s; }
    if (t < 10) { s.draw = EL.ease((t - 3) / 6.6); return s; }
    for (let k = 1; k < seq.length; k++) {
      const [a, b, sh] = seq[k];
      if (t >= a && t < b) { s.A = seq[k - 1][2]; s.B = sh; s.M = SS(t, a, a + 2.2); s.draw = 1; if (sh === 4) s.pow = 1 + EL.ease((t - 33) / 5); if (s.A === 4) s.pow = 2; return s; }
    }
    if (t < 58) { /* Mandelbrot */
      s.A = 5; s.B = 7; s.M = SS(t, 47, 50); s.alpha = 1 - SS(t, 47.2, 49.5) * 0.92; s.frac = SS(t, 47, 49.2) * (1 - SS(t, 56.6, 58));
      s.fz = EL.clamp((t - 47) / 10, 0, 1); return s;
    }
    s.A = 7; s.B = 6; s.M = SS(t, 58.2, 62.4); s.alpha = 0.08 + SS(t, 57.6, 59.5) * 0.92; return s;
  }

  EL.film = function (canvas, opts = {}) {
    const ambient = opts.mode === 'stage';
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    let prog, quad;
    try { prog = compile(gl, VS, FS); quad = compile(gl, VQ, FQ); } catch (e) { console.warn('Elements film:', e); return null; }
    const small = Math.min(innerWidth, innerHeight) < 700;
    const N = ambient ? (small ? 30000 : 64000) : small ? 70000 : 120000;
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const buf = (data, loc, size) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); return b; };
    buf(lorenz(N), gl.getAttribLocation(prog, 'aL'), 3);
    const tb = buf(word(N, 'Elements'), gl.getAttribLocation(prog, 'aT'), 2);
    /* re-sample the word once the serif face has loaded */
    if (document.fonts && document.fonts.load) document.fonts.load('700 100px InterVariable').then(() => { gl.bindBuffer(gl.ARRAY_BUFFER, tb); gl.bufferData(gl.ARRAY_BUFFER, word(N, 'Elements'), gl.STATIC_DRAW); }).catch(() => {});
    const qv = gl.createVertexArray(); gl.bindVertexArray(qv);
    const qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const ql = gl.getAttribLocation(quad, 'p'); gl.enableVertexAttribArray(ql); gl.vertexAttribPointer(ql, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['uT', 'uM', 'uDraw', 'uPow', 'uAsp', 'uSize', 'uAlpha', 'uN', 'uFit', 'uSpin', 'uA', 'uB', 'uOff', 'uTilt', 'uMouse'].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));
    const Q = {}; ['uC', 'uS', 'uAl', 'uAsp', 'uR', 'uT'].forEach((n) => (Q[n] = gl.getUniformLocation(quad, n)));

    let W = 0, H = 0, dpr = 1;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, ambient ? 1.5 : 1.75);
      const r = canvas.getBoundingClientRect(), w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
      if (w !== W || h !== H) { W = canvas.width = w; H = canvas.height = h; }
    }
    let t0 = 0, raf = 0, playing = false, T = 0, cue = -1, ended = false;
    /* ---------- the stage: one point cloud behind the pages, steered by the app ----------
       to(shape, {off, fit, alpha, cycle}) morphs to a shape (queued if a morph is running);
       pointer(x, y) tilts the object and parts the points around the cursor (x, y in −1..1). */
    const ST = { A: 7, B: 7, t0: -99, dur: 2.6, queue: null, drawT0: -99, cycle: null, cycT: 0,
      off: [0, 0], offT: [0, 0], fit: 1, fitT: 1, alpha: 0, alphaT: 1, tilt: [0, 0], tiltT: [0, 0], mouse: [0, 0, 0], mT: 0, last: 0 };
    function stageFrame(t, asp) {
      const dt = Math.min(0.05, Math.max(0, t - ST.last)); ST.last = t;
      const r = ST.scrub ? ST.scrub(t, dt) : null;
      if (r) { if (r.off) ST.offT = r.off; if (r.fit != null) ST.fitT = r.fit; if (r.alpha != null) ST.alphaT = r.alpha; ST.lastScrub = r; }
      const k = 1 - Math.pow(0.02, dt);
      ST.off[0] += (ST.offT[0] - ST.off[0]) * k; ST.off[1] += (ST.offT[1] - ST.off[1]) * k;
      ST.fit += (ST.fitT - ST.fit) * k; ST.alpha += (ST.alphaT - ST.alpha) * k;
      const kt = 1 - Math.pow(0.12, dt);
      ST.tilt[0] += (ST.tiltT[0] - ST.tilt[0]) * kt; ST.tilt[1] += (ST.tiltT[1] - ST.tilt[1]) * kt;
      ST.mouse[2] += ((t - ST.mT < 1.4 ? 1 : 0) - ST.mouse[2]) * kt;
      if (r) return { A: r.A, B: r.B, M: r.M, draw: r.draw == null ? 1 : r.draw, pow: r.pow == null ? 2 : r.pow, alpha: 1, frac: 0, spin: r.spin || 0, big: r.big };
      let M = EL.ease((t - ST.t0) / ST.dur);
      if (M >= 1 && ST.queue) { const q = ST.queue; ST.queue = null; go(q[0], q[1], t); M = 0; }
      else if (M >= 1 && ST.cycle && t - ST.t0 > ST.dur + 8) { const c = ST.cycle; ST.cycT = (ST.cycT + 1) % c.length; go(c[ST.cycT], null, t); M = 0; }
      const grid = ST.A === 4 || ST.B === 4;
      return { A: ST.A, B: ST.B, M, draw: ST.B === 0 ? EL.clamp((t - ST.drawT0 - 0.5) / 5.5, 0, 1) : 1, pow: grid ? 1.5 + 0.5 * Math.sin(t * 0.35) : 2, alpha: 1, frac: 0, spin: 0 };
    }
    function go(shape, o, t) {
      if (shape !== ST.B) { ST.A = ST.B; ST.B = shape; ST.t0 = t; if (shape === 0) ST.drawT0 = t; }
      if (o) { if (o.off) ST.offT = o.off.slice(); if (o.fit != null) ST.fitT = o.fit; if (o.alpha != null) ST.alphaT = o.alpha; }
    }
    function draw(t) {
      size(); gl.viewport(0, 0, W, H);
      const asp = W / H, fit = asp < 1 ? asp * 1.05 : asp < 1.3 ? 0.95 : 1;
      let s;
      if (ambient) { s = stageFrame(t, asp); api.last = s; }
      else s = frame(t);
      gl.clearColor(0.012, 0.035, 0.085, 1); gl.clear(gl.COLOR_BUFFER_BIT);
      if (s.frac > 0.001) {
        gl.disable(gl.BLEND); gl.useProgram(quad); gl.bindVertexArray(qv);
        const z = s.fz || 0;
        gl.uniform2f(Q.uC, EL.lerp(-0.6, -0.743643887, EL.ease(z * 1.6)), EL.lerp(0, 0.131825904, EL.ease(z * 1.6)));
        gl.uniform1f(Q.uS, 1.6 * Math.pow(0.00045 / 1.6, EL.ease(z)));
        gl.uniform1f(Q.uAl, s.frac); gl.uniform1f(Q.uAsp, asp); gl.uniform1f(Q.uR, z * 0.9); gl.uniform1f(Q.uT, t);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(prog); gl.bindVertexArray(vao);
      gl.uniform1f(U.uT, t); gl.uniform1f(U.uM, s.M); gl.uniform1f(U.uDraw, s.draw); gl.uniform1f(U.uPow, s.pow);
      gl.uniform1f(U.uAsp, asp); gl.uniform1f(U.uFit, ambient ? fit * ST.fit : fit); gl.uniform1f(U.uN, N); gl.uniform1f(U.uSpin, s.spin || 0);
      gl.uniform2f(U.uTilt, ST.tilt[0], ST.tilt[1]); gl.uniform3f(U.uMouse, ST.mouse[0], ST.mouse[1], ST.mouse[2]);
      gl.uniform1f(U.uSize, (ambient ? 1.7 : small ? 2.1 : 1.6) * dpr * Math.sqrt(Math.min(W, H) / (900 * dpr)) * (s.big || (s.A === 0 && s.B === 0 && s.draw < 0.02 ? 3 : 1)));
      gl.uniform1f(U.uAlpha, s.alpha * (ambient ? (small ? 0.5 : 0.4) * ST.alpha : small ? 0.5 : 0.34));
      gl.uniform1i(U.uA, s.A); gl.uniform1i(U.uB, s.B);
      if (ambient) gl.uniform2f(U.uOff, ST.off[0], ST.off[1]); else gl.uniform2f(U.uOff, 0, 0);
      gl.drawArrays(gl.POINTS, 0, N);
      if (!ambient) {
        let c = -1; CUES.forEach((q, k) => { if (t >= q.t) c = k; });
        if (c !== cue) { cue = c; opts.onCue && opts.onCue(c, CUES[c]); }
        if (t >= LEN && !ended) { ended = true; opts.onEnd && opts.onEnd(); }
      }
    }
    function loop(now) {
      if (!playing) return;
      T = ambient ? (now - t0) / 1000 : Math.min((now - t0) / 1000, LEN + 30);
      draw(ambient ? T : Math.min(T, LEN + 0.01));
      raf = requestAnimationFrame(loop);
    }
    const api = {
      length: LEN,
      play() { if (playing) return; playing = true; t0 = performance.now() - T * 1000; raf = requestAnimationFrame(loop); },
      stop() { playing = false; cancelAnimationFrame(raf); },
      seek(t) { T = t; t0 = performance.now() - t * 1000; if (!playing) draw(t); },
      to(shape, o = {}) {
        ST.cycle = o.cycle || null; ST.cycT = 0;
        if (EL.ease((T - ST.t0) / ST.dur) < 1 && shape !== ST.B) { ST.queue = [shape, o]; if (o.off) ST.offT = o.off.slice(); if (o.alpha != null) ST.alphaT = o.alpha; if (o.fit != null) ST.fitT = o.fit; }
        else go(shape, o, T);
        if (!playing) { ST.off = ST.offT.slice(); ST.fit = ST.fitT; ST.alpha = ST.alphaT; ST.A = ST.B; ST.t0 = T - 99; draw(T); }
      },
      pointer(x, y) { ST.tiltT = [x, y]; ST.mouse[0] = x; ST.mouse[1] = y; ST.mT = T; },
      /* drive the stage from outside, frame by frame: fn(t, dt) → {A, B, M, draw, pow, off, fit, alpha, spin} or null */
      scrub(fn) {
        if (!fn && ST.scrub && ST.lastScrub) { const l = ST.lastScrub; ST.A = ST.B = l.M > 0.5 ? l.B : l.A; ST.t0 = T - 99; ST.queue = null; }
        ST.scrub = fn || null; ST.lastScrub = null; if (!playing) draw(T);
      },
      get playing() { return playing; },
      still(t) { draw(t); },
      get t() { return T; },
      destroy() { api.stop(); const x = gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); }
    };
    return api;
  };

  /* ---------- the music: harmonics of A1 (55 Hz), building with the film ---------- */
  EL.filmMusic = function () {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    const ac = new AC(), out = ac.createGain(); out.gain.value = 0;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400; lp.Q.value = 0.6;
    /* a simple feedback echo for space */
    const dl = ac.createDelay(1.5), fb = ac.createGain(), wet = ac.createGain(); dl.delayTime.value = 0.42; fb.gain.value = 0.38; wet.gain.value = 0.35;
    lp.connect(out); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(out); out.connect(ac.destination);
    const now = ac.currentTime + 0.05, f0 = 55;
    const voices = [];
    /* partial k enters at time when[k]: the harmonic series 1, 2, 3, 4, 5, 6, 8 — an A major chord built from integers */
    const plan = [[1, 0, 0.32], [2, 0.5, 0.2], [3, 10, 0.12], [4, 17, 0.1], [5, 24, 0.08], [6, 31, 0.06], [8, 39, 0.05], [10, 47, 0.04], [12, 49, 0.035]];
    plan.forEach(([k, at, g]) => {
      [-1, 1].forEach((det) => {
        const o = ac.createOscillator(), gg = ac.createGain();
        o.type = k === 1 ? 'triangle' : 'sine'; o.frequency.value = f0 * k * (1 + det * 0.0016);
        gg.gain.setValueAtTime(0, now); gg.gain.setValueAtTime(0, now + at); gg.gain.linearRampToValueAtTime(g / 2, now + at + 4);
        o.connect(gg); gg.connect(lp); o.start(now); voices.push(o);
      });
    });
    out.gain.linearRampToValueAtTime(0.5, now + 3);
    lp.frequency.setValueAtTime(380, now); lp.frequency.linearRampToValueAtTime(900, now + 30); lp.frequency.linearRampToValueAtTime(2600, now + 50);
    lp.frequency.linearRampToValueAtTime(5200, now + 57); lp.frequency.linearRampToValueAtTime(1400, now + 64);
    out.gain.linearRampToValueAtTime(0.62, now + 50); out.gain.linearRampToValueAtTime(0.75, now + 57); out.gain.linearRampToValueAtTime(0.42, now + 64);
    /* a bell when the title forms: A5 with inharmonic partials */
    [[880, 0.12], [880 * 2.76, 0.05], [880 * 5.4, 0.025], [1320, 0.06]].forEach(([f, g]) => {
      const o = ac.createOscillator(), gg = ac.createGain(); o.frequency.value = f;
      gg.gain.setValueAtTime(0, now + 58.6); gg.gain.linearRampToValueAtTime(g, now + 58.65); gg.gain.exponentialRampToValueAtTime(0.0001, now + 64);
      o.connect(gg); gg.connect(dl); gg.connect(out); o.start(now + 58.5); o.stop(now + 65); voices.push(o);
    });
    return {
      ac,
      fade(sec = 2.5) { const t = ac.currentTime; out.gain.cancelScheduledValues(t); out.gain.setValueAtTime(out.gain.value, t); out.gain.linearRampToValueAtTime(0, t + sec); setTimeout(() => { voices.forEach((o) => { try { o.stop(); } catch (e) {} }); ac.close(); }, sec * 1000 + 200); },
      mute(on) { ac[on ? 'suspend' : 'resume'](); }
    };
  };
})();
