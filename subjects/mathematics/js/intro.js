/* Fresh Mathematics: the entrance film. About seven seconds: one point becomes a line, the line bends into a curve,
   the curve opens into a surface, then a sphere, and the dots settle into the model of the start screen.
   The same dots are used all the way through. Click, tap or press a key to skip. */
window.addEventListener('fresh-science-ready', () => {
  'use strict';
  const root = document.documentElement, el = document.getElementById('intro');
  const I = (window.GCIntro = { playing: root.classList.contains('intro'), done: false });
  let ended = false, raf = 0;
  function finish(fast) {
    if (ended) return; ended = true; cancelAnimationFrame(raf);
    el.style.transition = `opacity ${fast ? 0.18 : 0.45}s ease`; el.style.opacity = '0'; el.style.pointerEvents = 'none';
    setTimeout(() => { root.classList.remove('intro'); el.remove(); I.playing = false; I.done = true; window.dispatchEvent(new Event('gc-intro-done')); }, fast ? 200 : 470);
  }
  if (!I.playing || !el) { if (el) el.remove(); I.playing = false; I.done = true; return; }
  try { sessionStorage.setItem('mq.intro', '1'); } catch (e) { }
  const skip = () => finish(true);
  el.addEventListener('click', skip); window.addEventListener('keydown', skip, { once: true });

  /* ---------- the prelude: a dark chalkboard where famous equations write themselves, then a flash into the film ---------- */
  function prelude(next) {
    const cv = document.createElement('canvas'); cv.id = 'introPre'; el.insertBefore(cv, el.firstChild);
    const g = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1); let W = 0, H = 0;
    const size = () => { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); window.addEventListener('resize', size);
    const EQ = ['e^(iπ) + 1 = 0', 'a² + b² = c²', '∫ eˣ dx = eˣ + C', 'x = (−b ± √(b² − 4ac)) / 2a', 'sin²θ + cos²θ = 1', 'Σ 1/n² = π²/6', 'φ = (1 + √5)/2', 'f′(x) = lim (f(x+h) − f(x))/h', 'C = 2πr', 'P(A|B) = P(A∩B)/P(B)', 'eˣ = Σ xⁿ/n!', 'V − E + F = 2'];
    const items = EQ.map((s, i) => ({ s, x: 0.08 + ((i * 0.618) % 1) * 0.84, y: 0.12 + ((i * 0.383 + 0.1) % 1) * 0.76, d: 0.08 + i * 0.11, z: 0.6 + ((i * 0.71) % 1) * 0.7 }));
    const digits = '3.14159265358979323846264338327950288419716939937510582097494459230781640628620899862803482534211706798214808651';
    let t0 = 0, done = false;
    const DUR = 2.7;
    function draw(now) {
      if (ended || done) return; requestAnimationFrame(draw); if (!t0) t0 = now; const t = (now - t0) / 1000;
      g.fillStyle = '#04140f'; g.fillRect(0, 0, W, H);
      const vg = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.7); vg.addColorStop(0, 'rgba(40,140,100,' + (0.22 + 0.1 * Math.sin(t * 3)).toFixed(3) + ')'); vg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
      // a graph-paper grid drawing itself in from the centre
      const gp = Math.min(1, t / 1.2), step = Math.max(28, Math.min(W, H) / 16); g.strokeStyle = 'rgba(120,255,190,0.09)'; g.lineWidth = 1; g.beginPath();
      for (let x = W / 2 % step; x < W; x += step) { const r = gp * H / 2; g.moveTo(x, H / 2 - r); g.lineTo(x, H / 2 + r); }
      for (let y = H / 2 % step; y < H; y += step) { const r = gp * W / 2; g.moveTo(W / 2 - r, y); g.lineTo(W / 2 + r, y); } g.stroke();
      g.strokeStyle = 'rgba(150,255,210,' + (0.35 * gp).toFixed(3) + ')'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(W / 2 - gp * W / 2, H / 2); g.lineTo(W / 2 + gp * W / 2, H / 2); g.moveTo(W / 2, H / 2 - gp * H / 2); g.lineTo(W / 2, H / 2 + gp * H / 2); g.stroke();
      // a glowing curve sweeping across: y = sin x, drawn like a comet
      const sweep = Math.min(1, Math.max(0, (t - 0.3) / 1.6)); g.save(); g.shadowColor = '#7dffc4'; g.shadowBlur = 18; g.lineWidth = 3; g.strokeStyle = '#a8ffd9'; g.beginPath();
      for (let i = 0; i <= 200 * sweep; i++) { const u = i / 200, X = u * W, Y = H / 2 - Math.sin(u * Math.PI * 4) * H * 0.16 * Math.exp(-((u - 0.5) ** 2) * 2); if (i === 0) g.moveTo(X, Y); else g.lineTo(X, Y); } g.stroke(); g.restore();
      // equations appearing letter by letter, drifting towards the viewer
      g.textAlign = 'center'; g.textBaseline = 'middle';
      items.forEach(it => { const k = (t - it.d) / 0.9; if (k <= 0) return; const n = Math.floor(Math.min(1, k) * it.s.length), fade = Math.min(1, k) * (t > DUR - 0.5 ? Math.max(0, (DUR - t) / 0.5) : 1), sc = 1 + (t - it.d) * 0.08 * it.z;
        g.save(); g.translate(it.x * W, it.y * H); g.scale(sc, sc); g.font = `400 ${Math.round(15 + 13 * it.z)}px Jost, system-ui, sans-serif`; g.shadowColor = 'rgba(120,255,190,.8)'; g.shadowBlur = 12; g.fillStyle = `rgba(210,255,235,${(0.35 + 0.5 * it.z) * fade})`; g.fillText(it.s.slice(0, n) + (n < it.s.length ? '▏' : ''), 0, 0); g.restore(); });
      // a ribbon of the digits of π streaming past
      g.font = '500 13px "JetBrains Mono", ui-monospace, monospace'; g.fillStyle = 'rgba(140,255,200,.28)'; g.textAlign = 'left'; g.fillText(digits, W - ((t * 260) % (W + 900)), H * 0.92);
      // the flash into the film
      if (t > DUR - 0.35) { g.fillStyle = `rgba(230,255,244,${Math.min(1, (t - (DUR - 0.35)) / 0.35)})`; g.fillRect(0, 0, W, H); }
      if (t >= DUR) { done = true; cv.style.transition = 'opacity .45s ease'; cv.style.opacity = '0'; setTimeout(() => cv.remove(), 480); next(); }
    }
    requestAnimationFrame(draw);
    setTimeout(() => { if (!t0 && !ended) { done = true; cv.remove(); next(); } }, 1500);
  }

  function film() {
    const c = document.getElementById('introGL'), sky = document.getElementById('introSky'), flash = document.getElementById('introFlash'), cap = document.getElementById('introCap');
    if (!window.MathHero) { setTimeout(() => finish(true), 250); return; }
    const wide = window.innerWidth >= 980, N = window.innerWidth < 700 ? 8000 : 15000;
    let V; try { V = new MathHero.View(c, { n: N, dpr: 1.5, zoom: 1.15, centre: [0, 0.2], drag: false, spin: 0, size: 2.9 }); } catch (e) { V = null; }
    if (!V || !V.gl) { setTimeout(() => finish(true), 250); return; }

    const fr = x => x - Math.floor(x), A1 = 0.7548776662466927, A2 = 0.5698402909980532, TAU = Math.PI * 2;
    const make = f => { const P = new Float32Array(N * 3), S = new Float32Array(N); for (let i = 0; i < N; i++) { const q = f(i, fr(i * A1), fr(i * A2)); P[i * 3] = q[0]; P[i * 3 + 1] = q[1]; P[i * 3 + 2] = q[2]; S[i] = q[3]; } return { P, S }; };
    const thin = v => (v - 0.5) * 0.02;
    const CLOUD = {
      point: make((i, u, v) => { const r = 0.035 * Math.cbrt(u), a = v * TAU, b = fr(i * 0.3819) * 2 - 1, s = Math.sqrt(1 - b * b); return [r * s * Math.cos(a), r * b, r * s * Math.sin(a), 1]; }),
      line: make((i, u, v) => { const x = (u * 2 - 1) * 1.25; return [x, x * 0.62 + thin(v), thin(fr(i * 0.3819)), x >= 0 ? 1 : -1]; }),
      parabola: make((i, u, v) => { const x = (u * 2 - 1) * 1.05; return [x, x * x * 1.25 - 0.62 + thin(v), thin(fr(i * 0.3819)), 1]; }),
      sine: make((i, u, v) => { const x = (u * 2 - 1) * 1.3, y = Math.sin(x * 4.6) * 0.55; return [x, y + thin(v), thin(fr(i * 0.3819)), y >= 0 ? 1 : -1]; }),
      saddle: MathHero.cloud('saddle', N), sphere: MathHero.cloud('sphere', N), ripple: MathHero.cloud('ripple', N),
    };
    // at (s) · shape · big caption · small caption · seconds the move takes
    const SCENES = [
      [0.00, 'point', '1', 'start with one point', 0.01],
      [0.75, 'line', 'y = x', 'one rule makes a line', 0.95],
      [1.95, 'parabola', 'y = x²', 'change the rule, bend the line', 0.95],
      [3.10, 'sine', 'y = sin x', 'or make it wave', 0.95],
      [4.20, 'saddle', 'y = x² − z²', 'add a dimension', 1.05],
      [5.35, 'sphere', 'x² + y² + z² = 1', 'every point 1 unit from the centre', 1.0],
      [6.45, 'ripple', 'Mathematics', 'from the first step up', 1.25],
    ], END = 8.05;
    const ease = t => t * t * (3 - 2 * t), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
    V.from = V.to = CLOUD.point; V.mix = 1; V.upload();
    let at = 0, t0 = 0, moveStart = 0, moveDur = 1;
    const say = (b, s) => { cap.classList.remove('on'); setTimeout(() => { if (ended) return; cap.querySelector('b').textContent = b; cap.querySelector('span').textContent = s; cap.classList.add('on'); }, 150); };
    say(SCENES[0][2], SCENES[0][3]);
    const hero = { centre: wide ? [0.4, 0.1] : [0, 0.74], zoom: wide ? 1.45 : 1.15 };
    function frame(now) {
      if (ended) return; raf = requestAnimationFrame(frame); if (!t0) t0 = now; const t = (now - t0) / 1000;
      while (at + 1 < SCENES.length && t >= SCENES[at + 1][0]) { at++; const s = SCENES[at]; V.from = V.to; V.to = CLOUD[s[1]]; V.upload(); moveStart = s[0]; moveDur = s[4]; say(s[2], s[3]); }
      const m = clamp((t - moveStart) / moveDur, 0, 1); V.mix = at === 0 ? 1 : m; V.burst = at >= 4 ? Math.sin(m * Math.PI) * 0.55 : Math.sin(m * Math.PI) * 0.12;
      sky.style.opacity = ease(clamp(t / 1.6, 0, 1)).toFixed(3);
      // the camera: face on for the flat curves, then tilt and turn once there is depth; at the end, move to where the start screen has its model
      const depth = ease(clamp((t - 4.2) / 1.4, 0, 1)); V.pitch = 0.05 + 0.37 * depth; V.yaw = -0.18 + t * 0.07 + depth * (t - 4.2) * 0.42;
      const land = ease(clamp((t - 6.45) / 1.5, 0, 1)); V.centre = [hero.centre[0] * land, 0.2 + (hero.centre[1] - 0.2) * land]; V.zoom = 1.15 + (hero.zoom - 1.15) * land;
      V.size = 2.9 - 0.3 * land; V.alpha = clamp(t / 0.5, 0, 1);
      flash.style.opacity = (at === SCENES.length - 1 ? Math.max(0, 0.5 * Math.sin(clamp((t - 6.45) / 0.7, 0, 1) * Math.PI)) : 0).toFixed(3);
      if (t > END - 0.9) cap.classList.remove('on');
      V.draw();
      if (t >= END) { const h = MathHero.main; if (h) { h.yaw = V.yaw; h.pitch = V.pitch; } finish(false); }
    }
    raf = requestAnimationFrame(frame);
  setTimeout(() => { if (!ended && !t0) finish(true); }, 4000);   // the page never got a frame (a hidden tab): do not block the site
  }
  prelude(film);
});
