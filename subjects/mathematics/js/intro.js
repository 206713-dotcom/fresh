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
  const skip = () => finish(true);
  el.addEventListener('click', skip); window.addEventListener('keydown', skip, { once: true });
  setTimeout(() => { if (!ended && !t0) finish(true); }, 4000);   // the page never got a frame (a hidden tab): do not block the site
});
