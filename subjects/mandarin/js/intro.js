/* Xinyu: the entrance film, about four seconds. A brush writes 中文 on rice paper, stroke by stroke and in the right order;
   a red seal stamps 新语 ("fresh language"); then the paper warms into the dawn of the home screen and the ink lifts away.
   Canvas 2D only. Click, tap or press a key to skip. It does not play for people who ask for reduced motion. */
window.addEventListener('fresh-science-ready', () => {
  'use strict';
  const root = document.documentElement, el = document.getElementById('intro');
  const I = (window.XYIntro = { playing: root.classList.contains('intro'), done: false });
  let ended = false;
  function finish(fast) {
    if (ended) return; ended = true;
    el.style.transition = `opacity ${fast ? 0.18 : 0.5}s ease`; el.style.opacity = '0'; el.style.pointerEvents = 'none';
    setTimeout(() => { root.classList.remove('intro'); el.remove(); I.playing = false; I.done = true; window.dispatchEvent(new Event('xy-intro-done')); }, fast ? 200 : 520);
  }
  if (!I.playing || !el) { if (el) el.remove(); I.playing = false; I.done = true; return; }
  try { sessionStorage.setItem('xy.intro', '1'); } catch (e) { }
  const c = document.getElementById('introInk'), sky = document.getElementById('introSky'), cap = document.getElementById('introCap'), g = c.getContext('2d');
  if (!g) { finish(true); return; }

  /* Strokes in a 100 × 100 box. Each is a list of segments ([x0,y0,cx,cy,x1,y1] is a curve, [x0,y0,x1,y1] a line)
     and a width profile: [start, middle, end] in box units. */
  const ZHONG = [
    { s: [[25, 31, 26, 67]], w: [5.4, 4.4, 4.4] },                                  // 丨 left side
    { s: [[25, 31, 75, 29], [75, 29, 74, 67]], w: [4.2, 3.8, 4.6], turn: true },   // 𠃍 top and right, turning down
    { s: [[27, 64, 73, 63]], w: [3.8, 3.6, 3.8] },                                  // 一 bottom of the box
    { s: [[50, 7, 50, 95]], w: [6.6, 5.6, 4.2] },                                   // 丨 the long middle stroke
  ];
  const WEN = [
    { s: [[47, 6, 55, 17]], w: [3, 5.5, 6.5] },                                     // 丶 dot
    { s: [[13, 27, 87, 26]], w: [4.4, 3.8, 4.8] },                                  // 一
    { s: [[67, 29, 60, 68, 14, 92]], w: [6.4, 5, 0.6] },                            // 丿 falling to the left
    { s: [[31, 36, 50, 72, 89, 89]], w: [2.6, 5, 8.4], press: true },               // ㇏ falling to the right, pressed at the end
  ];
  function sample(st) {   // points along a stroke, about one every half unit
    const P = [];
    st.s.forEach(seg => {
      const curve = seg.length === 6, n = 60;
      for (let i = P.length ? 1 : 0; i <= n; i++) { const t = i / n, u = 1 - t;
        P.push(curve ? [u * u * seg[0] + 2 * u * t * seg[2] + t * t * seg[4], u * u * seg[1] + 2 * u * t * seg[3] + t * t * seg[5]] : [seg[0] + (seg[2] - seg[0]) * t, seg[1] + (seg[3] - seg[1]) * t]); }
    });
    return P;
  }
  function width(st, u) {
    const [a, m, b] = st.w; let w = u < .5 ? a + (m - a) * (u / .5) : m + (b - m) * ((u - .5) / .5);
    if (u < .06) w *= .75 + u / .06 * .35;                          // the brush lands: a small bulge
    if (st.turn && Math.abs(u - .55) < .06) w *= 1.35;              // a press at the corner
    if (st.press && u > .9) w *= 1 - (u - .9) * 8;                  // the press stroke lifts off sideways
    return Math.max(.3, w);
  }
  const CHARS = [{ strokes: ZHONG.map(s => ({ ...s, P: sample(s) })), cap: ['zhōng', 'middle'] }, { strokes: WEN.map(s => ({ ...s, P: sample(s) })), cap: ['wén', 'writing'] }];
  // the timeline: each stroke takes its own time, with a short lift of the brush between strokes
  const T = []; let acc = .35;
  CHARS.forEach((ch, ci) => { ch.strokes.forEach(st => { const d = .17 + st.P.length * .0012; T.push({ ci, st, t0: acc, t1: acc + d }); acc += d + .05; }); if (ci === 0) acc += .1; });
  const WRITTEN = acc, SEAL = WRITTEN + .1, LIFT = SEAL + .55, END = LIFT + .75;

  let W = 0, H = 0, S = 0, ox = [0, 0], oy = 0;
  function size() {
    const d = Math.min(window.devicePixelRatio || 1, 1.5); W = c.clientWidth; H = c.clientHeight; c.width = Math.round(W * d); c.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0);
    S = Math.min(W * .36, H * .46, 380) / 100; const gap = S * 14; ox = [W / 2 - gap / 2 - S * 100, W / 2 + gap / 2]; oy = H * .44 - S * 50;
  }
  size(); window.addEventListener('resize', size);
  const ease = x => x * x * (3 - 2 * x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function stroke(st, ci, upto, ink) {
    const P = st.P, n = Math.max(1, Math.floor((P.length - 1) * upto)), x0 = ox[ci], y0 = oy;
    g.fillStyle = g.strokeStyle = ink; g.lineCap = 'round'; let px = 0, py = 0, pr = 0;
    for (let i = 0; i <= n; i++) {
      const u = i / (P.length - 1), r = width(st, u) * S / 2, x = x0 + P[i][0] * S, y = y0 + P[i][1] * S;
      g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
      if (i) { g.lineWidth = r + pr; g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke(); }   // join the dabs, so a thin tail stays one line
      px = x; py = y; pr = r;
      if (i % 3 === 0 && r > 1.5) { g.globalAlpha = .18; g.beginPath(); g.arc(x + r * .5, y - r * .35, r * .55, 0, 6.283); g.fill(); g.globalAlpha = 1; }   // dry-brush grain
    }
  }
  function seal(t) {   // a square red seal with 新语 cut in white, pressed down at the lower right of 文
    const k = clamp((t - SEAL) / .22, 0, 1); if (k <= 0) return;
    const s = S * 26, x = ox[1] + S * 100 - s * .55, y = oy + S * 100 - s * .2, sc = 1 + (1 - ease(k)) * .5;
    g.save(); g.translate(x + s / 2, y + s / 2); g.scale(sc, sc); g.rotate(-.04); g.globalAlpha = ease(k) * .95;
    g.fillStyle = '#b4281e'; g.beginPath(); g.roundRect ? g.roundRect(-s / 2, -s / 2, s, s, s * .08) : g.rect(-s / 2, -s / 2, s, s); g.fill();
    g.fillStyle = '#fff7ee'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${s * .38}px "Songti SC", "Noto Serif SC", "STSong", "SimSun", serif`;
    g.fillText('新', s * .2, -s * .2); g.fillText('语', s * .2, s * .22); g.font = `600 ${s * .26}px "Songti SC", "Noto Serif SC", serif`; g.fillText('文', -s * .2, -s * .2); g.fillText('印', -s * .2, s * .22);
    g.restore();
  }
  let capAt = -1;
  function caption(i) {
    if (i === capAt) return; capAt = i; cap.classList.remove('on');
    const L = i === 0 ? CHARS[0].cap : i === 1 ? CHARS[1].cap : i === 2 ? ['Zhōngwén', 'Chinese'] : ['', ''];
    setTimeout(() => { cap.firstChild.textContent = L[0]; cap.lastChild.textContent = L[1]; if (L[0]) cap.classList.add('on'); }, 60);
  }
  function draw(t) {
    g.clearRect(0, 0, W, H);
    const lift = ease(clamp((t - LIFT) / (END - LIFT), 0, 1));
    sky.style.opacity = String(lift);
    g.save(); g.globalAlpha = 1 - lift; g.translate(0, -lift * H * .08);
    for (const k of T) { if (t < k.t0) break; stroke(k.st, k.ci, clamp((t - k.t0) / (k.t1 - k.t0), 0, 1), '#1d0f0a'); }
    seal(t); g.restore();
    const lastZ = T.filter(k => k.ci === 0).pop();
    caption(t < lastZ.t1 ? 0 : t < WRITTEN ? 1 : t < LIFT ? 2 : 3);
  }
  const FREEZE = /[?&]introT=([\d.]+)/.exec(location.search);   // for checking a single frame: ?introT=1.4
  let t0 = 0;
  function frame(now) {
    if (ended) return; if (!t0) t0 = now; const t = FREEZE ? +FREEZE[1] : (now - t0) / 1000;
    if (t >= END) { draw(END); finish(false); return; }
    draw(t); requestAnimationFrame(frame);
  }
  const skip = () => finish(true);
  el.addEventListener('pointerdown', skip); window.addEventListener('keydown', skip, { once: true });
  if (!FREEZE) setTimeout(() => finish(true), 9000);   // a hidden tab or a very slow machine: never leave the film in the way
  draw(0); requestAnimationFrame(frame);
}, { once: true });
