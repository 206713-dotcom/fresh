/* Fresh: the entrance films for IGCSE Computer Science and Coordinated Science, about seven seconds each,
   in the manner of Chemistry's and Biology's. One 2D canvas; the particles live in 3D and are drawn in perspective.
   Coordinated Science  A living cell (a sphere of membrane round a nucleus), then an atom whose three orbits spin,
                        then an electromagnetic wave (E field and B field at right angles). The particles then draw
                        the subject's logo: three orbits in the three strand colours.
   Computer Science     One bit, then a byte, then a tunnel of bits rushing past, then </>, then the chip logo.
   Both end the same way: the particles scatter, the page's own sky comes up and the subject opens.
   Every moment is a pure function of time, so ?intro&introT=3.2 holds one exact frame for testing.
   The page decides whether the film plays (sci-intro-gate.js puts sci-intro on <html>: once per visit, never with
   reduced motion; ?intro forces it). Click, tap or press a key to skip. */
(function () {
  'use strict';
  const root = document.documentElement, el = document.getElementById('sciIntro');
  if (!el) return;
  if (!root.classList.contains('sci-intro')) { el.remove(); return; }
  const SUBJ = el.dataset.subject === 'cs' ? 'cs' : 'coordsci';
  const FREEZE = /[?&]introT=([\d.]+)/.exec(location.search);
  const cv = el.querySelector('canvas'), ctx = cv.getContext('2d', {alpha: false});
  const cap = el.querySelector('.si-cap'), capB = cap.querySelector('b'), capS = cap.querySelector('span');
  const skyEl = el.querySelector('.si-sky');
  try { sessionStorage.setItem('fresh.intro.' + SUBJ, '1'); } catch (e) { /* private mode */ }

  let W = 0, H = 0, S = 0, CX = 0, CY = 0;
  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    S = Math.min(W * .26, H * .24); CX = W / 2; CY = H * .42;
  }
  size();
  window.addEventListener('resize', size);

  const SMALL = Math.min(W, H) < 600;
  const N = SMALL ? 760 : 1500;
  const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const P = Array.from({length: N}, (_, i) => ({i, k: i / N, r1: rnd(), r2: rnd(), r3: rnd(), r4: rnd(), g: rnd() < .5 ? 0 : 1}));
  const STARS = Array.from({length: SMALL ? 50 : 110}, () => [rnd(), rnd(), .2 + rnd() * .6, rnd() * 6.28]);
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const ease = t => (t = clamp(t, 0, 1)) * t * (3 - 2 * t);
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  function rot(v, ax, ay, az) { // around z, then y, then x
    let [x, y, z] = v, c, s;
    if (az) { c = Math.cos(az); s = Math.sin(az); [x, y] = [x * c - y * s, x * s + y * c]; }
    if (ay) { c = Math.cos(ay); s = Math.sin(ay); [x, z] = [x * c + z * s, -x * s + z * c]; }
    if (ax) { c = Math.cos(ax); s = Math.sin(ax); [y, z] = [y * c - z * s, y * s + z * c]; }
    return [x, y, z];
  }
  const inBall = (p, r) => { const u = p.r2 * 2 - 1, a = p.r1 * 6.283, q = Math.sqrt(1 - u * u), m = Math.cbrt(p.r3) * r; return [Math.cos(a) * q * m, u * m, Math.sin(a) * q * m]; };
  // a shape point: [position, colour, alpha, size]
  const pt = (v, c, a = 1, s = 1) => [v, c, a, s];

  /* ================= Coordinated Science ================= */
  const C = {g1: hex('#7be8a0'), g2: hex('#2fae62'), g3: hex('#c8f7d6'), mito: hex('#ffd36b'),
    o1: hex('#ff9a4d'), o2: hex('#ffd9b3'), o3: hex('#ffb877'), white: [255, 250, 240],
    v1: hex('#a397ff'), v2: hex('#d2ccff'), cyan: hex('#7fd6ff'), axis: hex('#6b5a8a')};
  function cell(p, t) {
    const k = p.k, view = v => rot(v, .38, t * .5 + .4, 0);
    if (k < .55) { // membrane: an even sphere that breathes
      const n = Math.floor(.55 * N), j = p.i, y = 1 - 2 * (j + .5) / n, r = Math.sqrt(1 - y * y), f = j * 2.39996;
      const w = 1 + .05 * Math.sin(3 * f + 2.4 * t) + .04 * Math.sin(5 * y + 1.7 * t);
      return pt(view([Math.cos(f) * r * 1.3 * w, y * 1.08 * w, Math.sin(f) * r * 1.3 * w]), mix(C.g1, C.g3, (y + 1) / 2 * .5), .9);
    }
    if (k < .72) { const b = inBall(p, .4); return pt(view([b[0] + .28, b[1] - .1, b[2] + .1]), p.g ? C.g2 : mix(C.g2, C.g1, .5), 1, 1.1); }
    if (k < .8) { // a few mitochondria
      const m = p.i % 4, at = [[-.7, .35, .3], [-.45, -.55, -.35], [.55, .55, -.5], [-.15, .1, .85]][m], a = p.r1 * 6.283;
      return pt(view([at[0] + Math.cos(a) * .2, at[1] + Math.sin(a) * .08, at[2] + (p.r2 - .5) * .1]), C.mito, .85, .9);
    }
    const b = inBall(p, 1.12); return pt(view(b), C.g3, .32, .7);
  }
  function atom(p, t) {
    const k = p.k, view = v => rot(v, .32, t * .42, 0);
    if (k < .13) { const b = inBall(p, .26); return pt(view(b), p.g ? C.o1 : C.o2, 1, 1.25); }
    const o = p.i % 3, e = k < .16, dir = o === 1 ? -1 : 1;
    const a = p.r1 * 6.283 + t * (e ? 2.8 : .7) * dir;
    let v = [Math.cos(a) * 1.5, 0, Math.sin(a) * 1.5];
    v = rot(v, 1.15, 0, o * 1.047);
    return pt(view(v), e ? C.white : C.o3, e ? 1 : .75, e ? 1.9 : .85);
  }
  function wave(p, t) {
    const k = p.k, view = v => rot(v, .42, -.62 + t * .12, 0);
    const band = [0, .3, .45, .75, .9, 1].findIndex((b, j, a) => k < a[j + 1]), lo = [0, .3, .45, .75, .9][band], hi = [.3, .45, .75, .9, 1][band];
    const u = (k - lo) / (hi - lo), x = (u - .5) * 4.6, ph = Math.sin(2.1 * x - 3.4 * t) * .78;
    if (k < .3) return pt(view([x, ph, 0]), C.v1, 1, 1.05);                     // E field
    if (k < .45) return pt(view([x, ph * p.r2, 0]), C.v1, .35, .7);             // its field lines
    if (k < .75) return pt(view([x, 0, ph]), C.cyan, .9, .95);                  // B field
    if (k < .9) return pt(view([x, 0, ph * p.r2]), C.cyan, .3, .7);
    return pt(view([x, 0, 0]), C.axis, .5, .7);                                // direction of travel
  }
  function csLogo(p, t) { // the logo: three orbits in the strand colours round a glowing core
    const k = p.k, tilt = Math.sin(t * .9) * .08;
    if (k < .1) { const b = inBall(p, .22); return pt(rot(b, tilt, 0, 0), p.g ? C.white : C.o2, 1, 1.2); }
    const o = p.i % 3, e = k < .115, a = p.r1 * 6.283 + (e ? t * 2.2 : 0);
    const v = rot([Math.cos(a) * 1.55, Math.sin(a) * .58, 0], tilt, 0, o * 1.047);
    return pt(v, e ? C.white : [C.g1, C.o1, C.v1][o], e ? 1 : .95, e ? 1.8 : 1);
  }

  /* ================= Computer Science ================= */
  const K = {mint: hex('#7ef3c5'), cyan: hex('#67e8f9'), violet: hex('#bef264'), white: [236, 255, 246], pin: hex('#a7f3d0')};
  const BYTE = '01000011'; // the letter C
  let CODE = null;
  function codePoints() { // points inside "</>", sampled from text drawn off-screen, in model units (width about 2.6)
    const c = document.createElement('canvas'), w = 420, h = 220;
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '600 200px Jost, "Avenir Next", system-ui, sans-serif';
    g.fillText('</>', w / 2, h / 2 + 8);
    const d = g.getImageData(0, 0, w, h).data, pts = [];
    for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) if (d[(y * w + x) * 4 + 3] > 128) pts.push([(x - w / 2) / 160, (y - h / 2) / 160]);
    for (let i = pts.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pts[i], pts[j]] = [pts[j], pts[i]]; }
    return pts.length ? pts : [[0, 0]];
  }
  function bits(p, t) {
    if (t < 1) return p.i === 0 ? pt([0, 0, 0], K.mint, 1, 7 + Math.sin(t * 9) * .5) : pt([0, 0, 0], K.mint, 0, 1);
    if (p.i < 8) return pt(rot([(p.i - 3.5) * .42, 0, 0], 0, Math.sin(t * 1.3) * .35, 0), p.i % 2 ? K.cyan : K.mint, 1, 3.2);
    return pt([0, 0, 0], K.mint, 0, 1);
  }
  function tunnel(p, t) { // bits rush towards you down a tunnel
    const a = p.r1 * 6.283 + t * .35, r = 1.1 + p.r2 * 1.3, z = ((p.r3 * 12 - t * 6.5) % 12 + 12) % 12 - 2.6;
    const col = [K.cyan, K.mint, K.violet][Math.floor(p.r1 * 3)];
    return pt([Math.cos(a) * r, Math.sin(a) * r, z], col, clamp((9.4 - z) / 3, 0, 1) * clamp((z + 2.6) * 1.4, 0, 1), 1);
  }
  function code(p, t) {
    if (!CODE) CODE = codePoints();
    const q = CODE[p.i % CODE.length];
    return pt(rot([q[0], q[1], (p.r4 - .5) * .06], 0, Math.sin(t * 1.1) * .5, 0), mix(K.cyan, K.violet, clamp(q[0] / 2.6 + .5, 0, 1)), 1, .62);
  }
  function chip(p, t) { // the logo: a chip with pins round </>
    if (!CODE) CODE = codePoints();
    const k = p.k, tilt = Math.sin(t * .9) * .1;
    if (k < .5) { const q = CODE[p.i % CODE.length]; return pt(rot([q[0] * .55, q[1] * .55, 0], tilt, 0, 0), mix(K.mint, K.cyan, clamp(q[0] / 1.4 + .5, 0, 1)), 1, .55); }
    if (k < .82) { // the chip's outline, a rounded square
      const u = (k - .5) / .32 * 4, side = Math.floor(u), f = u - side, L = 1.05;
      const v = [[-L + 2 * L * f, -L], [L, -L + 2 * L * f], [L - 2 * L * f, L], [-L, L - 2 * L * f]][side].map(n => n * .88);
      return pt(rot([v[0], v[1], 0], tilt, 0, 0), K.white, .95, .6);
    }
    const pin = p.i % 12, side = Math.floor(pin / 3), at = (pin % 3 - 1) * .55, out = 1.1 + p.r2 * .32; // twelve pins
    const v = [[at, -out], [out, at], [at, out], [-out, at]][side];
    return pt(rot([v[0] * .88, v[1] * .88, 0], tilt, 0, 0), K.pin, .8, .6);
  }

  /* ================= the two films ================= */
  const FILMS = {
    coordsci: {
      bg: ['#03120a', '#0a2a18'], glow: [[47, 174, 98], [255, 140, 60], [150, 130, 255], [90, 220, 140]],
      phases: [[0, cell], [1.95, atom], [3.7, wave], [5.2, csLogo]], scatter: 6.25, end: 7.1,
      caps: [[.35, 1.8, 'Life', 'Biology · B1 to B19'], [2.15, 3.55, 'Matter', 'Chemistry · C1 to C12'], [3.9, 5.05, 'Energy', 'Physics · P1 to P6'], [5.35, 7.1, 'Coordinated Science', 'Cambridge IGCSE 0654 · Double Award']],
    },
    cs: {
      bg: ['#02110d', '#062a20'], glow: [[126, 243, 197], [103, 232, 249], [134, 239, 172], [16, 185, 129]],
      phases: [[0, bits], [1.75, tunnel], [3.55, code], [5.05, chip]], scatter: 6.25, end: 7.1,
      caps: [[.3, 1.6, 'One bit', 'a single 0 or 1'], [1.95, 3.4, 'Billions of bits', 'every program, picture and message'], [3.75, 4.95, 'Instructions', 'that a computer can follow'], [5.3, 7.1, 'Computer Science', 'Cambridge IGCSE 0478']],
    },
  };
  const F = FILMS[SUBJ], GLYPH = SUBJ === 'cs';

  // sprites, drawn once per colour: soft glowing dots, or glowing 0 and 1
  const SPR = new Map();
  function sprite(ch, c) {
    const key = ch + (c[0] >> 3) + ',' + (c[1] >> 3) + ',' + (c[2] >> 3);
    let s = SPR.get(key);
    if (s) return s;
    s = document.createElement('canvas');
    const g = s.getContext('2d'), col = c.map(v => Math.round(v)).join(',');
    if (ch === '.') {
      s.width = s.height = 32;
      const rg = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      rg.addColorStop(0, `rgba(255,255,255,1)`); rg.addColorStop(.12, `rgba(${col},1)`); rg.addColorStop(.32, `rgba(${col},.42)`); rg.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = rg; g.fillRect(0, 0, 32, 32);
    } else {
      s.width = 40; s.height = 48;
      g.font = '500 30px "JetBrains Mono", ui-monospace, Menlo, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.shadowColor = `rgb(${col})`; g.shadowBlur = 10; g.fillStyle = `rgb(${col})`; g.fillText(ch, 20, 25);
      g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.55)'; g.fillText(ch, 20, 25);
    }
    SPR.set(key, s);
    return s;
  }

  function at(p, t) { // where a particle is: inside one shape, or on its way between two (staggered, swinging round)
    const ph = F.phases;
    let n = 0;
    while (n + 1 < ph.length && t >= ph[n + 1][0]) n++;
    const cur = ph[n][1](p, t);
    if (n === 0) return cur;
    const b = ease((t - ph[n][0] - p.r1 * .22) / .62);
    if (b >= 1) return cur;
    const prev = ph[n - 1][1](p, t);
    let v = mix(prev[0], cur[0], b);
    const swing = Math.sin(b * Math.PI) * (.5 + p.r2 * .5);
    v = rot(v, 0, swing, 0);
    v[2] -= Math.sin(b * Math.PI) * .5 * p.r3;
    return [v, mix(prev[1], cur[1], b), prev[2] + (cur[2] - prev[2]) * b, prev[3] + (cur[3] - prev[3]) * b];
  }
  function glowAt(t) {
    const ph = F.phases;
    let n = 0;
    while (n + 1 < ph.length && t >= ph[n + 1][0]) n++;
    const b = n ? ease((t - ph[n][0]) / 1) : 1;
    return n ? mix(F.glow[n - 1], F.glow[n], b) : F.glow[0];
  }

  let done = false, capIdx = -1;
  function draw(t) {
    const out = ease((t - F.scatter) / .85);
    // backdrop: deep gradient, a coloured glow that follows the story, a few faint stars
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, F.bg[0]); bg.addColorStop(1, F.bg[1]);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const gc = glowAt(t).map(Math.round).join(','), gr = ctx.createRadialGradient(CX, CY, 0, CX, CY, Math.max(W, H) * .55);
    gr.addColorStop(0, `rgba(${gc},.22)`); gr.addColorStop(.45, `rgba(${gc},.06)`); gr.addColorStop(1, `rgba(${gc},0)`);
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = '#fff';
    for (const s of STARS) { ctx.globalAlpha = s[2] * (.55 + .45 * Math.sin(t * 1.6 + s[3])) * .5 * (1 - out); ctx.fillRect(s[0] * W, s[1] * H, 1.3, 1.3); }
    // particles in perspective
    const FOC = 3.4;
    for (const p of P) {
      let [v, c, a, sz] = at(p, t);
      if (a < .02) continue;
      if (out > 0) { // scatter towards and past the camera
        const d = Math.hypot(v[0], v[1]) || 1, push = out * out * (3 + p.r3 * 4);
        v = [v[0] + v[0] / d * push, v[1] + v[1] / d * push, v[2] - out * 2.6 * p.r4];
        a *= 1 - out;
      }
      const zz = FOC + v[2];
      if (zz < .35) continue;
      const sc = FOC / zz, x = CX + v[0] * S * sc, y = CY + v[1] * S * sc;
      if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue;
      ctx.globalAlpha = clamp(a * (.45 + .55 * clamp(sc, 0, 1.4)), 0, 1);
      if (GLYPH) {
        const ch = p.i < 8 && t < 1.95 ? (t < 1 ? '1' : BYTE[p.i]) : (Math.floor(t * 2.6 + p.r1 * 9) + p.g) % 2 ? '1' : '0';
        const w = 13 * sz * sc, h = w * 1.2;
        ctx.drawImage(sprite(ch, c), x - w / 2, y - h / 2, w, h);
      } else {
        const r = (4.2 + p.r2 * 3.4) * sz * sc;
        ctx.drawImage(sprite('.', c), x - r, y - r, r * 2, r * 2);
      }
    }
    // vignette
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    const vg = ctx.createRadialGradient(CX, H / 2, Math.min(W, H) * .35, CX, H / 2, Math.max(W, H) * .75);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

    skyEl.style.opacity = out.toFixed(3);
    el.classList.toggle('lite', t > F.scatter + .3);
    const i = F.caps.findIndex(c => t >= c[0] && t < c[1]);
    if (i !== capIdx) {
      capIdx = i;
      cap.classList.remove('on');
      if (i >= 0) { capB.textContent = F.caps[i][2]; capS.textContent = F.caps[i][3]; void cap.offsetWidth; cap.classList.add('on'); }
    }
  }

  function finish(fast) {
    if (done) return;
    done = true;
    el.style.transitionDuration = fast ? '.35s' : '.6s';
    el.classList.add('out');
    setTimeout(() => { root.classList.remove('sci-intro'); el.remove(); window.removeEventListener('resize', size); SPR.clear(); }, fast ? 360 : 620);
  }
  let t0 = 0;
  function frame(now) {
    if (done) return;
    if (!t0) t0 = now;
    const t = (now - t0) / 1000;
    draw(t);
    if (t >= F.end) return finish(false);
    requestAnimationFrame(frame);
  }
  ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, () => finish(true), {once: true, capture: true}));

  if (FREEZE) { draw(+FREEZE[1]); return; }
  const go = () => requestAnimationFrame(frame);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('600 40px Jost'), document.fonts.load('500 30px "JetBrains Mono"')]) : Promise.resolve();
  Promise.race([fonts, new Promise(r => setTimeout(r, 450))]).then(go, go);
})();
