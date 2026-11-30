/* Fresh Mathematics: equations as clouds of dots.
   Every dot is one point (x, y, z) that fits the equation of the shape. Pick another shape and the same dots move to
   their new places. Colour shows which side of the shape a dot is on. WebGL when available, Canvas 2D otherwise. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), A1 = 0.7548776662466927, A2 = 0.5698402909980532, GA = Math.PI * (3 - Math.sqrt(5));
  // each shape: p(i, N) -> [x, y, z, sign]; y is up; the shape fits inside a ball of radius about 1.15
  const lorenzPts = (() => { let c = null; return N => { if (c && c.N === N) return c; const P = new Float32Array(N * 3); let x = 0.1, y = 0, z = 0; const dt = 0.006; for (let k = 0; k < 800; k++) { const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - 8 / 3 * z; x += dx * dt; y += dy * dt; z += dz * dt; } const step = Math.max(1, Math.round(26000 / N)); for (let i = 0; i < N; i++) { for (let k = 0; k < step; k++) { const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - 8 / 3 * z; x += dx * dt; y += dy * dt; z += dz * dt; } P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; } P.N = N; c = P; return P; }; })();
  const SHAPES = {
    ripple: { label: 'Ripple', eq: 'y = e^(−r) × cos r', say: 'One equation makes this whole surface. r is the distance from the middle, so the height depends only on how far out you are: a wave that fades as it spreads.',
      p(i) { const u = fr(i * A1), v = fr(i * A2), r = Math.sqrt(u) * 1.12, a = v * TAU, h = Math.cos(r * 11.5) * Math.exp(-r * 1.7); return [r * Math.cos(a), h * 0.34, r * Math.sin(a), h >= 0 ? 1 : -1]; } },
    torus: { label: 'Torus', eq: '(√(x² + z²) − R)² + y² = r²', say: 'A circle swept around another circle. Blue dots are on the outside half of the ring, orange dots on the inside.',
      p(i) { const u = fr(i * A1) * TAU, v = fr(i * A2) * TAU, R = 0.74, r = 0.31; return [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u), Math.cos(v) >= 0 ? 1 : -1]; } },
    saddle: { label: 'Saddle', eq: 'y = x² − z²', say: 'It curves up one way and down the other. The point in the middle is a minimum in one direction and a maximum in the other.',
      p(i) { const x = fr(i * A1) * 2 - 1, z = fr(i * A2) * 2 - 1, h = x * x - z * z; return [x * 0.86, h * 0.62, z * 0.86, h >= 0 ? 1 : -1]; } },
    sphere: { label: 'Sphere', eq: 'x² + y² + z² = 1', say: 'Every dot is exactly 1 unit from the centre. The dots are placed with the golden angle, the same rule a sunflower uses for its seeds.',
      p(i, N) { const y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), a = i * GA; return [r * Math.cos(a) * 0.98, y * 0.98, r * Math.sin(a) * 0.98, (Math.floor(i / 233) % 2) ? -1 : 1]; } },
    mobius: { label: 'Möbius strip', eq: 'a band with one half-twist', say: 'A band with only one side. Follow the blue edge once round and you arrive on the orange edge without ever crossing over.',
      p(i) { const u = fr(i * A1) * TAU, w = (fr(i * A2) * 2 - 1) * 0.36, c = Math.cos(u / 2), s = Math.sin(u / 2), R = 0.82; return [(R + w * c) * Math.cos(u), w * s, (R + w * c) * Math.sin(u), w >= 0 ? 1 : -1]; } },
    bell: { label: 'Bell surface', eq: 'y = e^(−r²)', say: 'The bell curve of statistics, spun into a hill. Most of the dots are near the middle and very few are far out.',
      p(i) { const u = fr(i * A1), v = fr(i * A2), r = Math.sqrt(u) * 1.12, a = v * TAU, h = Math.exp(-((r * 2.3) ** 2)); return [r * Math.cos(a), h * 0.95 - 0.38, r * Math.sin(a), h >= 0.3679 ? 1 : -1]; } },
    lorenz: { label: 'Lorenz attractor', eq: 'three linked rates of change', say: 'Three short equations for how x, y and z change. The path loops for ever and never repeats: this is what chaos looks like.',
      p(i, N) { const P = lorenzPts(N), x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; return [x / 24, (z - 25) / 24, y / 24, x >= 0 ? 1 : -1]; } },
  };
  const ORDER = ['ripple', 'torus', 'saddle', 'sphere', 'mobius', 'bell', 'lorenz'];
  const cloud = (k, N) => { const s = SHAPES[k], P = new Float32Array(N * 3), S = new Float32Array(N); for (let i = 0; i < N; i++) { const q = s.p(i, N); P[i * 3] = q[0]; P[i * 3 + 1] = q[1]; P[i * 3 + 2] = q[2]; S[i] = q[3]; } return { P, S }; };

  const VS = `attribute vec3 aFrom; attribute vec3 aTo; attribute float aSF; attribute float aST; attribute float aSeed;
uniform float uMix, uYaw, uPitch, uAspect, uSize, uZoom, uBurst; uniform vec2 uCentre;
varying float vSign; varying float vDepth;
void main(){
  float t = clamp(uMix*1.5 - aSeed*0.5, 0.0, 1.0); t = t*t*(3.0-2.0*t);
  vec3 p = mix(aFrom, aTo, t);
  float arc = sin(t*3.14159);
  p += arc*0.42*vec3(-p.z, sin(aSeed*40.0)*0.6, p.x);
  p *= 1.0 + arc*uBurst*(0.3 + aSeed);
  float cy = cos(uYaw), sy = sin(uYaw), cp = cos(uPitch), sp = sin(uPitch);
  p = vec3(p.x*cy + p.z*sy, p.y, -p.x*sy + p.z*cy);
  p = vec3(p.x, p.y*cp - p.z*sp, p.y*sp + p.z*cp);
  float s = 3.4/(3.4 - p.z)*uZoom;
  gl_Position = vec4(p.x*s/uAspect + uCentre.x, p.y*s + uCentre.y, 0.0, 1.0);
  gl_PointSize = uSize*s*(0.75 + 0.5*aSeed);
  vSign = mix(aSF, aST, t); vDepth = p.z;
}`;
  const FS = `precision mediump float; varying float vSign; varying float vDepth; uniform float uAlpha;
void main(){
  vec2 d = gl_PointCoord - 0.5; float r = dot(d, d); if (r > 0.25) discard;
  float a = smoothstep(0.25, 0.08, r)*(0.5 + 0.38*clamp(vDepth + 0.6, 0.0, 1.2))*uAlpha;
  vec3 blue = vec3(0.035, 0.235, 0.6), orange = vec3(0.93, 0.43, 0.06);
  vec3 col = mix(orange, blue, smoothstep(-0.25, 0.25, vSign));
  gl_FragColor = vec4(col*a, a);
}`;

  class View {
    constructor(canvas, o) {
      o = o || {}; this.c = canvas; this.o = o; this.N = o.n || 14000; this.zoom = o.zoom || 1.5; this.centre = o.centre || [0, 0]; this.dprCap = o.dpr || 1.25;
      this.yaw = 0.6; this.pitch = 0.42; this.spin = o.spin === undefined ? 0.16 : o.spin; this.mix = 1; this.burst = 0; this.alpha = 1; this.size = o.size || 2.6; this.drag = false; this.running = false; this.cur = null; this.t0 = 0;
      this.reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      this.seed = new Float32Array(this.N); for (let i = 0; i < this.N; i++) this.seed[i] = fr(Math.sin(i * 127.1 + 311.7) * 43758.5453);
      this.from = cloud(ORDER[0], this.N); this.to = this.from;
      let gl = null; try { gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); } catch (e) { gl = null; }
      this.gl = gl; if (gl) this.initGL(); else this.g2 = canvas.getContext('2d');
      this.resize = this.resize.bind(this); this.tick = this.tick.bind(this); window.addEventListener('resize', this.resize); this.resize();
      if (o.drag !== false) this.bindDrag();
    }
    initGL() {
      const gl = this.gl, sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }, pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr); this.pr = pr;
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { this.gl = null; this.g2 = null; return; }
      this.buf = {}; ['aFrom', 'aTo', 'aSF', 'aST', 'aSeed'].forEach(n => { this.buf[n] = gl.createBuffer(); });
      this.U = {}; ['uMix', 'uYaw', 'uPitch', 'uAspect', 'uSize', 'uZoom', 'uBurst', 'uCentre', 'uAlpha'].forEach(n => { this.U[n] = gl.getUniformLocation(pr, n); });
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
      this.put('aSeed', this.seed, 1); this.upload();
    }
    put(name, arr, size) { const gl = this.gl, loc = gl.getAttribLocation(this.pr, name); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf[name]); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); }
    upload() { if (!this.gl) return; this.put('aFrom', this.from.P, 3); this.put('aTo', this.to.P, 3); this.put('aSF', this.from.S, 1); this.put('aST', this.to.S, 1); }
    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, this.dprCap), w = this.c.clientWidth || window.innerWidth, h = this.c.clientHeight || window.innerHeight;
      this.c.width = Math.max(2, Math.round(w * dpr)); this.c.height = Math.max(2, Math.round(h * dpr)); this.W = this.c.width; this.H = this.c.height; this.dpr = dpr;
      if (this.gl) this.gl.viewport(0, 0, this.W, this.H); if (!this.running) this.draw();
    }
    bindDrag() {
      const c = this.c; let px = 0, py = 0;
      c.addEventListener('pointerdown', e => { this.drag = true; px = e.clientX; py = e.clientY; try { c.setPointerCapture(e.pointerId); } catch (er) { } });
      c.addEventListener('pointermove', e => { if (!this.drag) return; this.yaw += (e.clientX - px) * 0.008; this.pitch = Math.max(-1.3, Math.min(1.3, this.pitch + (e.clientY - py) * 0.006)); px = e.clientX; py = e.clientY; if (!this.running) this.draw(); });
      const up = () => { this.drag = false; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.style.touchAction = 'pan-y';
    }
    set(k, instant) {
      if (!SHAPES[k]) return; const next = cloud(k, this.N);
      if (instant || this.reduce || !this.cur) { this.from = next; this.to = next; this.mix = 1; }
      else { // start from where the dots are now (the old target), move to the new shape
        this.from = this.to; this.to = next; this.mix = 0; this.t0 = performance.now();
      }
      this.cur = k; this.upload(); if (this.o.onChange) this.o.onChange(k, SHAPES[k]); if (!this.running) this.draw();
    }
    // move to any cloud of points { P, S } (the entrance film uses this)
    morphTo(c) { this.from = this.to; this.to = c; this.mix = 0; this.t0 = performance.now(); this.upload(); }
    next() { const i = ORDER.indexOf(this.cur); this.set(ORDER[(i + 1) % ORDER.length]); }
    start() { if (this.running) return; this.running = true; this.last = performance.now(); if (this.reduce) { this.running = false; this.draw(); return; } requestAnimationFrame(this.tick); }
    stop() { this.running = false; }
    tick(t) {
      if (!this.running) return; requestAnimationFrame(this.tick); if (document.hidden) { this.last = t; return; }
      const dt = Math.min(0.05, (t - this.last) / 1000); this.last = t;
      if (!this.drag) this.yaw += this.spin * dt;
      if (this.mix < 1) this.mix = Math.min(1, (t - this.t0) / (this.morphMs || 1700));
      this.draw();
    }
    draw() {
      const gl = this.gl;
      if (gl) {
        gl.clear(gl.COLOR_BUFFER_BIT); const U = this.U;
        gl.uniform1f(U.uMix, this.mix); gl.uniform1f(U.uYaw, this.yaw); gl.uniform1f(U.uPitch, this.pitch); gl.uniform1f(U.uAspect, this.W / this.H); gl.uniform1f(U.uSize, this.size * this.dpr); gl.uniform1f(U.uZoom, this.zoom * (this.W < this.H ? this.W / this.H * 1.25 : 1) * 0.62); gl.uniform1f(U.uBurst, this.burst); gl.uniform2f(U.uCentre, this.centre[0], this.centre[1]); gl.uniform1f(U.uAlpha, this.alpha);
        gl.drawArrays(gl.POINTS, 0, this.N); return;
      }
      const g = this.g2; if (!g) return; g.clearRect(0, 0, this.W, this.H);
      const e = this.mix * this.mix * (3 - 2 * this.mix), cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch), A = this.from.P, B = this.to.P, S = this.to.S, asp = this.W / this.H, z0 = this.zoom * (this.W < this.H ? asp * 1.25 : 1) * 0.62, step = this.N > 5000 ? 3 : 1;
      for (let i = 0; i < this.N; i += step) {
        let x = A[i * 3] + (B[i * 3] - A[i * 3]) * e, y = A[i * 3 + 1] + (B[i * 3 + 1] - A[i * 3 + 1]) * e, z = A[i * 3 + 2] + (B[i * 3 + 2] - A[i * 3 + 2]) * e;
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp, s = 3.4 / (3.4 - z2) * z0;
        const X = (x1 * s / asp + this.centre[0] + 1) / 2 * this.W, Y = (1 - (y2 * s + this.centre[1])) / 2 * this.H;
        g.fillStyle = S[i] > 0 ? 'rgba(29,117,98,.55)' : 'rgba(237,110,15,.6)'; g.fillRect(X, Y, 2 * this.dpr, 2 * this.dpr);
      }
    }
    destroy() { this.stop(); window.removeEventListener('resize', this.resize); }
  }
  window.MathHero = { SHAPES, ORDER, View, cloud };
})();
