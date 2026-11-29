/* Fresh Biology: the entrance film, about three and a half seconds.
   A drift of specks gathers into a living cell; the cell's nucleus unwinds into a turning DNA double helix; the helix
   lays itself out as a leaf, the leaf folds into a beating heart, and the heart becomes a cell again as the home sky
   comes up. Every shape is a cloud of points drawn in one WebGL pass, so it stays smooth on a phone.
   Click, tap or press a key to skip. It does not play for people who ask for reduced motion. */
window.addEventListener('fresh-science-ready', () => {
  'use strict';
  const root = document.documentElement, el = document.getElementById('intro');
  const I = (window.BioIntro = { playing: root.classList.contains('intro'), done: false });
  let ended = false;
  function finish(fast) {
    if (ended) return; ended = true;
    el.style.transition = `opacity ${fast ? 0.18 : 0.45}s ease`; el.style.opacity = '0'; el.style.pointerEvents = 'none';
    setTimeout(() => { root.classList.remove('intro'); el.remove(); I.playing = false; I.done = true; window.dispatchEvent(new Event('bio-intro-done')); }, fast ? 200 : 470);
  }
  if (!I.playing || !el) { if (el) el.remove(); root.classList.remove('intro'); I.playing = false; I.done = true; return; }
  try { sessionStorage.setItem('bio.intro', '1'); } catch (e) { }
  const c = document.getElementById('introGL'), sky = document.getElementById('introSky'), flash = document.getElementById('introFlash'), cap = document.getElementById('introCap');
  let gl = null; try { gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
  if (!gl) { setTimeout(() => finish(true), 250); return; }

  const wide = window.innerWidth >= 980, N = window.innerWidth < 700 ? 11000 : 22000;
  const VS = `attribute vec3 aFrom; attribute vec3 aTo; attribute float aSF; attribute float aST; attribute float aSeed;
uniform float uMix, uYaw, uPitch, uRoll, uTurn, uAspect, uSize, uZoom, uGrow, uBurst, uBeat; uniform vec2 uCentre;
varying float vSign; varying float vDepth; varying float vHot;
void main(){
  float t = clamp(uMix*1.5 - aSeed*0.5, 0.0, 1.0); t = t*t*(3.0-2.0*t);
  vec3 p = mix(aFrom, aTo, t);
  float arc = sin(t*3.14159);
  p += arc*0.5*vec3(sin(aSeed*31.0)*0.6 - p.y*0.5, cos(aSeed*47.0)*0.6 + p.x*0.4, p.x*0.6);
  p *= (1.0 + arc*uBurst*(0.3 + aSeed)) * (1.0 + uBeat);
  float cr = cos(uRoll), sr = sin(uRoll);
  p = vec3(p.x, cr*p.y - sr*p.z, sr*p.y + cr*p.z);
  float cy = cos(uYaw), sy = sin(uYaw), cp = cos(uPitch), sp = sin(uPitch);
  vec3 q = vec3(cy*p.x + sy*p.z, p.y, -sy*p.x + cy*p.z);
  q = vec3(q.x, cp*q.y - sp*q.z, sp*q.y + cp*q.z);
  float ct = cos(uTurn), st = sin(uTurn); q.xy = vec2(ct*q.x - st*q.y, st*q.x + ct*q.y);
  float k = 1.0/max(0.4, 3.1 - q.z);
  gl_Position = vec4(uCentre.x + q.x*k*uZoom/uAspect, uCentre.y + q.y*k*uZoom, 0.0, 1.0);
  gl_PointSize = uSize*k*uGrow*(1.0 + arc*0.8);
  vSign = mix(aSF, aST, t); vDepth = q.z; vHot = arc;
}`;
  const FS = `precision mediump float;
varying float vSign; varying float vDepth; varying float vHot;
uniform vec3 uPos; uniform vec3 uNeg; uniform vec3 uTintCol; uniform float uAlpha, uHalo, uTint;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = dot(c,c); if (d > 0.25) discard;
  float a = smoothstep(0.25, 0.01, d) * uAlpha * (0.5 + 0.5*smoothstep(-1.1, 1.1, vDepth));
  vec3 col = mix(uNeg, uPos, smoothstep(-0.3, 0.3, vSign));
  col = mix(col, uTintCol, uTint); col = mix(col, vec3(1.0, 0.98, 0.92), vHot*0.3*(1.0-uTint));
  col = mix(col, vec3(1.0), uHalo);
  gl_FragColor = vec4(col*a, a);
}`;
  const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = mk(gl.VERTEX_SHADER, VS), fs = mk(gl.FRAGMENT_SHADER, FS), prog = gl.createProgram();
  if (!vs || !fs) { finish(true); return; }
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { finish(true); return; }
  gl.useProgram(prog); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
  const U = {}, A = {}, B = {};
  ['uMix', 'uYaw', 'uPitch', 'uRoll', 'uTurn', 'uAspect', 'uSize', 'uZoom', 'uGrow', 'uBurst', 'uBeat', 'uCentre', 'uPos', 'uNeg', 'uTintCol', 'uAlpha', 'uHalo', 'uTint'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
  ['aFrom', 'aTo', 'aSF', 'aST', 'aSeed'].forEach(n => { A[n] = gl.getAttribLocation(prog, n); B[n] = gl.createBuffer(); });
  const up = (name, arr, size) => { gl.bindBuffer(gl.ARRAY_BUFFER, B[name]); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(A[name]); gl.vertexAttribPointer(A[name], size, gl.FLOAT, false, 0, 0); };
  const seed = new Float32Array(N); for (let i = 0; i < N; i++) seed[i] = Math.random(); up('aSeed', seed, 1);

  /* ---- the shapes: each one is N points (x, y, z) and a colour sign (+1 teal, -1 coral) ---- */
  const R = Math.random, J = s => (R() - 0.5) * s;
  function cloud(fill) { const pos = new Float32Array(N * 3), sg = new Float32Array(N); for (let i = 0; i < N; i++) { const [x, y, z, s] = fill(i, R()); pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; sg[i] = s; } return { pos, sg }; }
  const onSphere = r => { const u = R() * 2 - 1, a = R() * 6.2832, s = Math.sqrt(1 - u * u); return [r * s * Math.cos(a), r * u, r * s * Math.sin(a)]; };
  const inSphere = r => { const p = onSphere(1), k = r * Math.cbrt(R()); return [p[0] * k, p[1] * k, p[2] * k]; };
  // specks drifting in a shallow dish, like a sample under the microscope
  const specks = cloud(() => { const a = R() * 6.2832, d = Math.sqrt(R()) * 1.5; return [Math.cos(a) * d * 1.3, Math.sin(a) * d * 0.7, J(0.2), R() < 0.8 ? 1 : -1]; });
  // an animal cell: membrane, nucleus with a nucleolus, mitochondria and ribosome specks in the cytoplasm
  const MITO = [[-0.55, -0.35, 0.2, 0.6], [0.5, -0.45, -0.1, -0.5], [-0.35, 0.5, -0.25, 1.9], [0.62, 0.3, 0.25, 2.6]];
  const cell = cloud((i, u) => {
    if (u < 0.5) { const p = onSphere(1); return [p[0] * 1.12 + J(0.03), p[1] * 0.92 + J(0.03), p[2] * 0.85 + J(0.03), 1]; }
    if (u < 0.74) { const p = onSphere(0.34); return [p[0] + 0.12 + J(0.02), p[1] + 0.08 + J(0.02), p[2] + J(0.02), -1]; }
    if (u < 0.8) { const p = inSphere(0.1); return [p[0] + 0.16, p[1] + 0.12, p[2], -1]; }
    if (u < 0.92) { const [mx, my, mz, ang] = MITO[i % 4], t = J(1), r = Math.sqrt(R()) * 0.07, a = R() * 6.2832, lx = t * 0.2, ly = Math.cos(a) * r; return [mx + lx * Math.cos(ang) - ly * Math.sin(ang), my + lx * Math.sin(ang) + ly * Math.cos(ang), mz + Math.sin(a) * r, -1]; }
    const p = inSphere(0.9); return [p[0] * 1.1, p[1] * 0.85, p[2] * 0.75, 1];
  });
  // a DNA double helix lying across the screen: two sugar-phosphate backbones and the base pairs between them
  const HL = 1.45, TW = 4.3, RAD = 0.36, PAIRS = 26;
  const dna = cloud((i, u) => {
    if (u < 0.66) { const x = J(2 * HL), th = x * TW + (i % 2) * Math.PI; return [x, RAD * Math.cos(th) + J(0.05), RAD * Math.sin(th) + J(0.05), 1]; }
    const k = i % PAIRS, x = -HL + (k + 0.5) * (2 * HL / PAIRS), th = x * TW, t = R(), r = RAD * (1 - 2 * t);
    return [x + J(0.03), r * Math.cos(th) + J(0.025), r * Math.sin(th) + J(0.025), t < 0.5 ? -1 : 0.2 - (k % 2) * 1.2];
  });
  // a leaf: the blade, the midrib, side veins and the stalk
  const LW = x => 0.55 * Math.pow(Math.max(0, 1 - Math.pow(x / 1.25, 2)), 0.75) * (1 - 0.18 * x / 1.25);
  const leaf = cloud((i, u) => {
    if (u < 0.62) { const x = J(2.5), w = LW(x), y = J(2 * w); return [x, y, 0.22 * Math.pow(y / 0.55, 2) - 0.12 * x * x * 0.2 + J(0.02), 1]; }
    if (u < 0.74) { const x = J(2.5); return [x, J(0.025), J(0.02), -1]; }
    if (u < 0.93) { const n = i % 14, x0 = -1.05 + (Math.floor(n / 2) + 0.4) * 0.3, side = n % 2 ? 1 : -1, t = R(), x = x0 + t * 0.32, y = side * t * LW(x) * 0.88; return [x, y, 0.22 * Math.pow(y / 0.55, 2) + J(0.015), -1]; }
    const t = R(); return [-1.25 - t * 0.45, -t * 0.08 + J(0.025), J(0.025), -1];
  });
  // a heart: a rounded heart shape with the aorta and pulmonary artery rising from the top
  const heart = cloud((i, u) => {
    if (u < 0.3) { const a = R() * 6.2832, hx = 16 * Math.pow(Math.sin(a), 3), hy = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); return [hx / 17 + J(0.03), hy / 17 - 0.05 + J(0.03), J(0.08), -1]; }
    if (u < 0.36) { const t = R(); return [0.05 - t * 0.12 + J(0.02), 0.42 - t * 1.25 + J(0.02), 0.3 + J(0.04), 0.1]; }
    if (u < 0.86) { const a = R() * 6.2832, s = Math.sqrt(R()), hx = 16 * Math.pow(Math.sin(a), 3), hy = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a), z = (R() < 0.5 ? -1 : 1) * 0.42 * Math.sqrt(Math.max(0, 1 - s * s)); return [s * hx / 17 * 1.05, s * hy / 17 * 1.05 - 0.05, z, -1]; }
    const left = i % 2, t = R(), a = R() * 6.2832, r = 0.075;
    if (left) { const ang = t * 2.4; return [-0.12 + 0.28 * (1 - Math.cos(ang)) * 0.6 + Math.cos(a) * r, 0.55 + 0.45 * Math.sin(ang) * 0.75 + Math.sin(a) * r * 0.6, Math.sin(a) * r, 1]; }
    return [0.2 + t * 0.08 + Math.cos(a) * r, 0.5 + t * 0.42 + Math.sin(a) * r * 0.4, Math.sin(a) * r - 0.1, 1];
  });
  for (let i = 0; i < N * 3; i++) heart.pos[i] *= 0.84;
  const SHAPES = { specks, cell, dna, leaf, heart };
  const LABEL = { cell: ['Cell', 'the unit of life'], dna: ['DNA', 'the code in every nucleus'], leaf: ['Leaf', 'light into food'], heart: ['Heart', 'a double pump'] };
  const SEQ = [{ to: 'cell', d: 0.78, burst: 1.2 }, { to: 'dna', d: 0.62, burst: 0.3 }, { to: 'leaf', d: 0.58, burst: 0.3 }, { to: 'heart', d: 0.72, burst: 0.3 }, { to: 'cell', d: 0.85, burst: 0.9, last: true }];
  const HOLD = 0.3; let acc = HOLD; SEQ.forEach(s => { s.t0 = acc; acc += s.d; }); const END = acc;
  const heroZoom = wide ? 1.7 : 1.3, heroCen = wide ? [0.4, 0.02] : [0, 0.5];
  let seg = -1, t0 = 0;
  function setSeg(i) {
    seg = i; const from = i === 0 ? specks : SHAPES[SEQ[i - 1].to], to = SHAPES[SEQ[i].to];
    up('aFrom', from.pos, 3); up('aTo', to.pos, 3); up('aSF', from.sg, 1); up('aST', to.sg, 1);
    const L = SEQ[i].last ? ['', ''] : LABEL[SEQ[i].to]; cap.classList.remove('on'); setTimeout(() => { cap.firstChild.textContent = L[0]; cap.lastChild.textContent = L[1]; if (L[0]) cap.classList.add('on'); }, 70);
  }
  function size() { const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(1, Math.round(c.clientWidth * dpr)), h = Math.max(1, Math.round(c.clientHeight * dpr)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } gl.viewport(0, 0, w, h); }
  const ease = x => x * x * (3 - 2 * x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  up('aFrom', specks.pos, 3); up('aTo', specks.pos, 3); up('aSF', specks.sg, 1); up('aST', specks.sg, 1);
  const FREEZE = /[?&]introT=([\d.]+)/.exec(location.search);   // for checking a single frame: ?introT=1.4
  function frame(now) {
    if (ended) return; if (!t0) t0 = now; const t = FREEZE ? +FREEZE[1] : (now - t0) / 1000;
    if (t >= END + 0.1) { finish(false); draw(END, 1); return; }
    let i = -1; for (let k = 0; k < SEQ.length; k++) if (t >= SEQ[k].t0) i = k;
    if (i !== seg && i >= 0) setSeg(i);
    draw(t, i < 0 ? 0 : clamp((t - SEQ[i].t0) / SEQ[i].d, 0, 1)); requestAnimationFrame(frame);
  }
  function draw(t, mix) {
    size(); const w = c.width, h = c.height, asp = w / h, S = seg < 0 ? null : SEQ[seg], fit = Math.min(1, asp * 1.1);
    const tA = SEQ[0].t0, tD = SEQ[1].t0, tLf = SEQ[2].t0, tH = SEQ[3].t0, tL = SEQ[4].t0;
    let zoom = 2.15 * fit * (1 + 0.08 * clamp((t - HOLD) / 2.5, 0, 1)), cen = [0, 0], tint = 1, burst = S ? S.burst : 0;
    // the camera sways gently; the helix makes one full turn about its own axis; the leaf tilts back to show its veins
    let yaw = 0.42 * Math.sin((t - tA) * 1.3), pitch = 0.22, roll = 0, beat = 0;
    // on a tall screen the helix and the leaf stand upright
    const turn = asp < 0.9 ? 1.5708 * ease(clamp((t - tD) / 0.4, 0, 1)) * (1 - ease(clamp((t - tH) / 0.4, 0, 1))) : 0;
    if (turn) zoom *= Math.min(1 / fit, 1 + 0.9 * turn / 1.5708);
    if (t > tA) tint = 1 - ease(clamp((t - tA) / 0.5, 0, 1));
    if (t > tD && t < tLf + 0.3) roll = 6.2832 * ease(clamp((t - tD) / (tLf + 0.3 - tD), 0, 1));
    if (t > tLf && t < tH + 0.25) pitch = 0.22 + 0.45 * Math.sin(Math.PI * clamp((t - tLf) / (tH + 0.25 - tLf), 0, 1));
    if (t > tH + 0.25 && t < tL) { const u = (t - tH - 0.25) / 0.36; beat = 0.07 * Math.exp(-Math.pow((u % 1) - 0.25, 2) * 60); yaw *= 0.4; }
    if (t >= tL) { const p = clamp((t - tL) / SEQ[4].d, 0, 1), u = ease(p), v = 1 - Math.pow(1 - p, 3); zoom = (0.6 + (heroZoom - 0.6) * v) * fit; cen = [heroCen[0] * u, heroCen[1] * u]; }
    sky.style.opacity = String(ease(clamp((t - tL + 0.1) / 0.6, 0, 1)));
    flash.style.opacity = String(Math.exp(-Math.pow((t - tL) / 0.12, 2)) * 0.9);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.uMix, mix); gl.uniform1f(U.uYaw, yaw); gl.uniform1f(U.uPitch, pitch); gl.uniform1f(U.uRoll, roll); gl.uniform1f(U.uTurn, turn); gl.uniform1f(U.uBeat, beat); gl.uniform1f(U.uAspect, asp); gl.uniform1f(U.uZoom, zoom); gl.uniform1f(U.uBurst, burst);
    gl.uniform2f(U.uCentre, cen[0], cen[1]); gl.uniform1f(U.uSize, h * 0.0122 * Math.sqrt(22000 / N)); gl.uniform1f(U.uTint, tint);
    gl.uniform3f(U.uPos, 0.03, 0.47, 0.42); gl.uniform3f(U.uNeg, 0.96, 0.4, 0.33); gl.uniform3f(U.uTintCol, 0.07, 0.6, 0.5);
    gl.uniform1f(U.uHalo, 1); gl.uniform1f(U.uGrow, 3.4); gl.uniform1f(U.uAlpha, 0.026 * (1 - tint)); gl.drawArrays(gl.POINTS, 0, N);
    gl.uniform1f(U.uHalo, 0); gl.uniform1f(U.uGrow, 1 + 0.25 * tint); gl.uniform1f(U.uAlpha, 0.5 + 0.3 * tint); gl.drawArrays(gl.POINTS, 0, N);
  }
  const skip = () => finish(true);
  el.addEventListener('pointerdown', skip); window.addEventListener('keydown', skip, { once: true });
  if (!FREEZE) setTimeout(() => finish(true), 9000);   // a tab that was hidden, or a very slow machine: never leave the film in the way
  draw(0, 0); requestAnimationFrame(frame);
}, { once: true });
