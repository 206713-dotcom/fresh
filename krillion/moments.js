// Krillion: the eight moments, one for each rarity. The rarer the answer, the longer and bigger its moment.
//   d      how long it lasts, in seconds          title   when the name lands on the screen
//   dark   how dark the water goes, by the second (0 to 1)
//   draw   (E, s, o): draw second s with sea.js's kit E; `o` keeps what this showing needs to remember
// Each is worked out from s alone (plus sparks), so a slow phone drops frames but never the timing.
(function () {
  const TAU = Math.PI * 2, { sin, cos, abs, min, max, pow, PI } = Math;
  const clamp = (v, a = 0, b = 1) => min(b, max(a, v)), mix = (a, b, p) => a + (b - a) * p;
  const at = (s, a, b) => clamp((s - a) / (b - a));                          // 0 before second a, 1 after second b
  const smooth = (p) => p * p * (3 - 2 * p), out = (p) => 1 - pow(1 - p, 3), into = (p) => p * p * p;
  const back = (p) => 1 + 2.7 * pow(p - 1, 3) + 1.7 * pow(p - 1, 2);
  const rnd = (i, k = 0) => { const v = sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };   // the same "random" every frame

  // ---------- 1 Plankton: the krill sets off a ripple of living light ----------
  const plankton = { d: 3.6, title: .7, dark: (s) => .42 * at(s, 0, .4) * (1 - at(s, 3, 3.6)), draw(E, s) {
    const { W, H, x: X, y: Y, S, t } = E, far = Math.hypot(W, H) * .62, e = 1 - at(s, 2.9, 3.6), n = E.many(130);
    for (let i = 0; i < n; i++) {
      const r = far * Math.sqrt((i + 1) / n), a = i * 2.39996 + s * .12, x = X + cos(a) * r, y = Y + sin(a) * r * .9;
      let b = .06; for (const t0 of [.1, .95, 1.8]) { const q = (s - t0) * far * .85 - r; if (q > 0) b += .95 * Math.exp(-q / 130); }
      b = min(1, b) * e; const z = 5 + rnd(i) * 15;
      E.glow(x, y + sin(t * 1.4 + i) * 5, z * (1 + b), i % 3 ? '150,240,190' : '120,220,255', b * .85); E.dot(x, y + sin(t * 1.4 + i) * 5, 1 + b * 1.8, `rgba(236,255,240,${b})`);
    }
    for (let i = 0; i < 5; i++) { const q = back(at(s, .25 + i * .16, .9 + i * .16)) * e, a = i / 5 * TAU + s * .3, r = min(W * .3, 170); if (q > 0) { E.alpha(min(1, q)); E.creature(1, X + cos(a) * r, Y + sin(a) * r * .75, S * (.55 + .2 * sin(a)) * q, s * .3 + i); } }
    E.alpha(e); E.creature(1, X, Y, S * 1.5 * back(at(s, .35, 1)), sin(s) * .1); E.alpha(1);
    if (E.once('a', .1)) E.cue('sparkle');
  } };

  // ---------- 2 Sardine: a whole shoal pours in, winds itself into a ball, and bursts away ----------
  const sardine = { d: 4.8, title: 1.5, dark: () => 0, draw(E, s) {
    const { W, H, x: X, y: Y, S } = E, n = E.many(150), R = min(W * .36, H * .22, 210), L = max(W, 700);
    const where = (i, s) => {
      const lag = rnd(i) * .9, q = smooth(at(s, .1 + lag, 1.2 + lag)), go = into(at(s, 3.35 + rnd(i, 5) * .35, 4.6 + rnd(i, 5) * .2));
      const lat = Math.acos(1 - 2 * (i + .5) / n) - PI / 2, a = i * 2.39996 + s * (2.5 + .5 * cos(lat)), rr = R * (.72 + .28 * rnd(i, 2)) * (1 + .06 * sin(s * 5 + i)) * (1 + .3 * into(at(s, 3, 3.4)));
      const bx = X + cos(a) * cos(lat) * rr * 1.25, by = Y + sin(lat) * rr + sin(a) * cos(lat) * rr * .22, z = sin(a) * cos(lat);
      const sx = -140 - (1 - q) * L * .4, sy = Y - H * .1 + sin(i) * 60;
      return [mix(sx, bx, q) + go * L * 1.7, mix(sy, by, q) - go * (80 + 260 * (rnd(i, 3) - .3)) + sin(q * PI) * -120, z];
    };
    for (const side of [0, 1]) for (let i = 0; i < n; i++) {                 // the far half first, then the near half
      const [x, y, z] = where(i, s); if ((z > 0) !== !!side || x < -120 || x > W + 120) continue;
      const [x0, y0] = where(i, s - .04), rot = Math.atan2(y - y0, x - x0), k = S * (.36 + .16 * (z + 1));
      E.alpha(.45 + .275 * (z + 1)); E.sprite(2, x, y, k, rot, abs(rot) > PI / 2, i);
      const shine = pow(max(0, sin(i * .9 + s * 6.5)), 14); if (shine > .1) E.glow(x, y, 34 * k, '235,250,255', shine * .8);
    }
    E.alpha(1); if (E.once('a', .2)) E.cue('whoosh'); if (E.once('b', 3.5)) { E.cue('whoosh'); E.burst(X, Y, 'bubble', 30, 260, '223,241,230'); }
  } };

  // ---------- 3 Turtle: the sun comes out, and an old turtle glides by with the krill on its back ----------
  const turtle = { d: 5.8, title: 1.7, dark: () => 0, draw(E, s) {
    const { W, H, x: X, y: Y, S, c } = E, e = at(s, 0, .9) * (1 - at(s, 5, 5.8));
    c.save(); c.globalCompositeOperation = 'lighter'; E.glow(X, -H * .08, max(W, H) * .8, '226,226,140', .5 * e);
    for (let i = 0; i < 7; i++) { const x = X + (i - 3) * W * .16 + sin(s * .5 + i) * 26, w = 24 + 26 * rnd(i), g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(244,246,190,${(.12 + .1 * sin(s * 1.1 + i * 2)) * e})`); g.addColorStop(1, 'rgba(244,246,190,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - w, -9); c.lineTo(x + w, -9); c.lineTo(x + (i - 3) * 70 + w * 3, H); c.lineTo(x + (i - 3) * 70 - w * 3, H); c.fill(); }
    c.restore();
    const path = (s) => { const q = at(s, 0, 5.7); return [mix(W + 190 * S, -260 * S, .5 * q + .5 * smooth(q)), Y + H * .13 * cos(q * PI * 1.25) + sin(s * 1.7) * 9, S * (.8 + 1.45 * sin(q * PI))]; };
    for (let i = 3; i > 0; i--) { const [x, y, k] = path(s - .22 - i * .3); E.alpha(.95); E.creature(3, x + 60 * S, y + (i % 2 ? -76 : 84) * S + sin(s * 3 + i) * 6, k * .27, .1 * sin(s * 2 + i), true, E.t * 1.7 + i); }
    const [x, y, k] = path(s), [x1, y1] = path(s + .1), rot = clamp(Math.atan2(y1 - y, x - x1) * -.7, -.4, .4);
    E.alpha(1); E.creature(3, x, y, k, -rot, true); E.krill(x + 4 * k, y - 38 * k, k * .42, -.12 + sin(s * 3) * .06, true);
    c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) E.glow(x + (sin(s * .9 + i * 1.7) * 34) * k, y + (-8 + cos(s * 1.2 + i * 2.3) * 14) * k, 15 * k, '230,240,160', .22 * e); c.restore();
    if (s < 5 && Math.random() < .3) E.bubble(x + 40 * k, y - 20 * k);
    if (E.once('a', .2)) E.cue('sparkle');
  } };

  // ---------- 4 Swordfish: a flash far off, then right past your nose, and the sea itself is cut in two ----------
  const swordfish = { d: 5.6, title: 3.75, dark: (s) => .34 * at(s, .8, 1.6) * (1 - at(s, 4.4, 5.4)), draw(E, s) {
    const { W, H, x: X, y: Y, S, c } = E, big = S * min(2.5, 1.5 + W / 900), L = W + 420 * big;
    const lines = (x, y, k, n, a) => { for (let i = 0; i < n; i++) { const yy = y + (rnd(i, 7) - .5) * 70 * k, len = (120 + 260 * rnd(i, 8)) * k; const g = c.createLinearGradient(x - 40 * k, 0, x - 40 * k - len, 0); g.addColorStop(0, `rgba(214,234,250,${a})`); g.addColorStop(1, 'rgba(214,234,250,0)'); c.strokeStyle = g; c.lineWidth = 1 + 2 * rnd(i, 9); c.beginPath(); c.moveTo(x - 40 * k, yy); c.lineTo(x - 40 * k - len, yy); c.stroke(); } };
    if (s < 1.1) { const q = at(s, .15, .95), x = mix(W + 120, -160, q); E.alpha(.5); c.save(); c.translate(x, 0); c.scale(-1, 1); lines(0, Y - H * .16, S * .5, 6, .5); c.restore(); E.creature(4, x, Y - H * .16, S * .5, -.04, true); E.alpha(1); }
    const wait = at(s, 1.1, 1.5) * (1 - at(s, 1.95, 2.05)); if (wait > 0) { E.glow(W * .06, Y, 60 + 60 * at(s, 1.4, 2), '200,226,255', wait * .8); E.star(W * .06, Y, (8 + 22 * at(s, 1.4, 2)) * wait, '240,248,255', wait, s); }
    if (s > 1.95 && s < 3.75) {                                               // in fast, almost stopped at the middle, out faster
      const q = s < 2.25 ? out(at(s, 1.95, 2.25)) * .47 : s < 3.35 ? mix(.47, .58, at(s, 2.25, 3.35)) : mix(.58, 1.25, into(at(s, 3.35, 3.72))), x = -210 * big + L * q, slow = s > 2.25 && s < 3.35;
      lines(x, Y, big, 14, slow ? .22 : .6); E.swim(4, x, Y + sin(s * 2) * 4, big, { amp: slow ? 3 : 5, rate: slow ? 4 : 22, rot: -.03, time: slow ? 2.2 + (s - 2.25) * .25 : E.t });
      if (slow) { const g = at(s, 2.45, 3.2), gx = x + mix(20, 84, g) * big; E.glow(gx, Y - 2 * big, 26 * big, '255,255,255', sin(g * PI) * .9); if (g > .8) E.star(x + 84 * big, Y - 3 * big, 30 * S * sin((g - .8) * 5 * PI), '255,255,255', 1, s * 2); }
    }
    if (E.once('a', .15)) E.cue('whoosh'); if (E.once('b', 1.95)) { E.cue('whoosh'); E.quake(8); } if (E.once('c', 3.4)) { E.cue('slash'); E.quake(16); E.flash(.7, '225,240,255'); E.burst(X, Y, 'spark', 60, 420, '190,220,250'); }
    const cut = at(s, 3.42, 3.6) * (1 - smooth(at(s, 4.05, 4.7))); if (cut > 0) E.slice(cut * 26 * S, -.34, 1 - at(s, 3.9, 4.6));
    if (s > 4.1) { const q = at(s, 4.1, 5); E.alpha(q * (1 - at(s, 5.2, 5.6))); E.swim(4, mix(W + 200, X - 6 * S, out(q)), Y, S * 1.7, { amp: 3, rate: 7, flip: true }); E.alpha(1); }
  } };

  // ---------- 5 Lanternfish: the lights go out, stars come on one by one, and the stars turn out to be a fish ----------
  const FISH = [[46, 2], [38, -11], [24, -18], [8, -20], [-2, -32], [-12, -14], [-28, -7], [-38, -3], [-52, -16], [-46, 0], [-52, 16], [-38, 4], [-24, 9], [-8, 14], [10, 17], [28, 13], [40, 8]], EYE = [32, -4];
  const lantern = { d: 7, title: 3.7, dark: (s) => .93 * at(s, 0, .5) * (1 - .3 * at(s, 3.4, 4)) * (1 - at(s, 6.3, 7)), draw(E, s) {
    const { W, H, x: X, y: Y, S, c } = E, k = min(W / 128, S * 3.4), e = 1 - at(s, 6.3, 7), P = FISH.map(([x, y]) => [X + x * k, Y + y * k]);
    for (let i = 0; i < E.many(70); i++) { const b = at(s, .4 + rnd(i) * 2.2, .8 + rnd(i) * 2.2) * (.35 + .3 * sin(s * 3 + i * 2)) * e; E.dot(rnd(i, 1) * W, rnd(i, 2) * H, .8 + rnd(i, 3) * 1.3, `rgba(190,215,255,${max(0, b)})`); }
    const fade = 1 - .75 * at(s, 3.5, 4);
    c.lineCap = 'round'; c.lineWidth = 1.5;
    P.forEach((p, i) => { const n = P[(i + 1) % P.length], q = at(s, 1 + i * .11, 1.3 + i * .11); if (q > 0) { c.strokeStyle = `rgba(150,190,255,${.6 * fade * e})`; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(mix(p[0], n[0], q), mix(p[1], n[1], q)); c.stroke(); } });
    P.concat([[X + EYE[0] * k, Y + EYE[1] * k]]).forEach((p, i) => { const q = back(at(s, .55 + i * .11, .95 + i * .11)); if (q > 0) { E.glow(p[0], p[1], 26 * S * q, '150,200,255', .75 * fade * e); E.star(p[0], p[1], (5 + 2 * sin(s * 5 + i)) * S * q * (.4 + .6 * fade), '235,246,255', e, i); } if (E.once('n' + i, .55 + i * .11) && i % 2 === 0) E.cue('note', i / 2); });
    if (s > 3.3) {
      const q = at(s, 3.3, 3.9); E.glow(X, Y, k * 90, '140,120,255', .55 * q * e);
      const N = E.many(16), orbit = (i, s) => { const a = i / N * TAU + s * .9, r = min(W * .47, 300) * (.75 + .25 * sin(i * 3)); return [X + cos(a) * r * out(q), Y + (sin(a) * .42 + .34 * sin(i * 2.4)) * r * out(q), sin(a)]; };
      const small = (near) => { for (let i = 0; i < N; i++) { const [x, y, z] = orbit(i, s); if ((z > 0) !== near) continue; for (let j = 1; j < 9; j++) { const [u, v] = orbit(i, s - j * .05); E.glow(u, v, 9 - j * .7, '150,230,255', .28 * (1 - j / 9) * q * e); } E.alpha((near ? 1 : .5) * q * e); E.creature(5, x, y, S * (.3 + .11 * (z + 1)), 0, z > 0, E.t + i); } E.alpha(1); };
      small(false); E.alpha(q * e); E.swim(5, X, Y + sin(s * 1.6) * 6, k * .97, { amp: 2.4, rate: 4 }); E.alpha(1); small(true);
    }
    if (E.once('z', 3.35)) { E.flash(.4, '170,190,255'); E.burst(X, Y, 'spark', 60, 330, '165,190,255'); E.quake(6); E.cue('boom'); }
  } };

  // ---------- 6 Giant squid: something pings back, an eye opens, and the arms come in from every side ----------
  function arm(E, bx, by, ang, len, w, curl, s) {                            // one arm, thick at the root, with suckers
    const c = E.c, n = 22, P = []; let x = bx, y = by, a = ang;
    for (let i = 0; i <= n; i++) { const u = i / n; P.push([x, y, a, w * pow(1 - u, .8) + 1.5]); a += (curl * u * u * 5 + sin(s * 2.3 - u * 5 + bx) * .5) / n; x += cos(a) * len / n; y += sin(a) * len / n; }
    const edge = (k, m) => { const [x, y, a, r] = P[k]; return [x + cos(a + m * PI / 2) * r, y + sin(a + m * PI / 2) * r]; };
    for (const [m, col] of [[1, '#a5385a'], [.55, '#d9597c']]) { c.fillStyle = col; c.beginPath(); for (let i = 0; i <= n; i++) { const [x, y, a, r] = P[i]; c.lineTo(x - cos(a + PI / 2) * r, y - sin(a + PI / 2) * r); } for (let i = n; i >= 0; i--) { const [x, y, a, r] = P[i]; c.lineTo(x + cos(a + PI / 2) * r * (m * 2 - 1), y + sin(a + PI / 2) * r * (m * 2 - 1)); } c.fill(); }
    for (let i = 2; i < n; i++) { const [x, y] = edge(i, .62), r = P[i][3] * .3; E.dot(x, y, r, '#ffd0db'); E.dot(x, y, r * .5, '#8e2c4a'); }
  }
  const squid = { d: 8, title: 4.9, dark: (s) => (.86 * at(s, 0, .5)) * (1 - .45 * at(s, 4.3, 4.8)) * (1 - at(s, 7.3, 8)), draw(E, s) {
    const { W, H, x: X, y: Y, S, c } = E, R = min(W * .3, H * .2, 220);
    for (const t0 of [.25, 1.05]) { const q = at(s, t0, t0 + 1.2); if (q > 0 && q < 1) for (let i = 0; i < 3; i++) E.ring(X, Y, max(1, q * max(W, H) * .8 - i * 18), '255,150,180', (1 - q) * (.8 - i * .22), 3 - i); }
    const ghost = max(sin(at(s, .5, 1) * PI) * .16, sin(at(s, 1.25, 1.95) * PI) * .42); if (ghost > .01) { E.alpha(ghost); E.swim(6, X, Y - H * .02, min(W / 100, H / 130), { amp: 0, rot: -PI / 2 + .1 }); E.alpha(1); }
    // the eye
    const lid = smooth(at(s, 1.95, 2.35)) * (1 - pow(max(0, sin(at(s, 2.9, 3.08) * PI)), .5)) * (1 - at(s, 3.62, 3.75));
    if (lid > .01) {
      E.glow(X, Y, R * 2.4, '255,120,150', .3 * lid); c.save(); c.beginPath(); c.moveTo(X - R * 1.5, Y); c.quadraticCurveTo(X, Y - R * 2 * lid, X + R * 1.5, Y); c.quadraticCurveTo(X, Y + R * 2 * lid, X - R * 1.5, Y); c.clip();
      const look = s < 2.55 ? 0 : s < 2.8 ? -smooth(at(s, 2.5, 2.62)) : s < 3.08 ? mix(-1, 1, smooth(at(s, 2.8, 2.9))) : 1 - smooth(at(s, 3.08, 3.2)), ix = X + look * R * .42, pr = R * mix(.5, .2, smooth(at(s, 3.2, 3.4)));
      const g = c.createRadialGradient(ix, Y, pr * .6, ix, Y, R); g.addColorStop(0, '#5a1022'); g.addColorStop(.28, '#ff9b54'); g.addColorStop(.62, '#ffd98f'); g.addColorStop(.92, '#c2703c'); g.addColorStop(1, '#3d0e1b'); c.fillStyle = '#f7dfc0'; c.fillRect(X - R * 2, Y - R * 2, R * 4, R * 4); E.dot(ix, Y, R, g);
      c.strokeStyle = 'rgba(120,40,30,.35)'; c.lineWidth = 1.6; for (let i = 0; i < 44; i++) { const a = i / 44 * TAU, r = R * (.72 + .2 * rnd(i)); c.beginPath(); c.moveTo(ix + cos(a) * pr * 1.15, Y + sin(a) * pr * 1.15); c.lineTo(ix + cos(a + .05) * r, Y + sin(a + .05) * r); c.stroke(); }
      E.dot(ix, Y, pr, '#0b0408'); E.dot(ix + R * .26, Y - R * .3, R * .13, 'rgba(255,255,255,.95)'); E.dot(ix - R * .3, Y + R * .32, R * .06, 'rgba(255,255,255,.6)');
      const sh = c.createLinearGradient(0, Y - R, 0, Y + R * .3); sh.addColorStop(0, 'rgba(30,4,14,.75)'); sh.addColorStop(1, 'rgba(30,4,14,0)'); c.fillStyle = sh; c.fillRect(X - R * 2, Y - R * 2, R * 4, R * 4); c.restore();
      c.strokeStyle = '#c94a6c'; c.lineWidth = 9 * S; c.lineCap = 'round'; c.beginPath(); c.moveTo(X - R * 1.5, Y); c.quadraticCurveTo(X, Y - R * 2 * lid, X + R * 1.5, Y); c.quadraticCurveTo(X, Y + R * 2 * lid, X - R * 1.5, Y); c.stroke();
    }
    // the arms, then the squid itself
    const rise = back(at(s, 4.2, 4.95)), away = into(at(s, 6.7, 7.7)), grab = out(at(s, 3.7, 4.15)) * (1 - smooth(at(s, 6.5, 7.2)));
    if (s > 4.2) { E.glow(X, Y, 260 * S, '255,110,150', .35 * min(1, rise) * (1 - away)); E.creature(6, X + sin(s * 1.3) * 8, mix(H + 300 * S, Y - 14 * S, rise) - away * H * 1.5, min(W / 135, S * 2.9), -PI / 2 + sin(s * 1.6) * .07); }
    if (grab > 0) [[.02, 1, -1.25, 1], [.98, 1, -1.9, -1], [0, .72, -.35, -1], [1, .72, PI + .35, 1], [.3, 1.02, -1.75, -1], [.72, 1.02, -1.4, 1], [0, .3, .4, 1], [1, .3, PI - .4, -1]].forEach(([u, v, a, m], i) => { const g = out(at(s, 3.66 + i * .05, 4.1 + i * .05)) * grab; const L = min(W * .62, 440) * (.75 + .35 * rnd(i, 4)) * (i > 5 ? .7 : 1); const away = 34 + (1 - g) * L * 1.15; arm(E, u * W - cos(a) * away, v * H - sin(a) * away, a, L, 19 * S * (1 + .3 * rnd(i)), m * (.35 + .3 * sin(s * 1.5 + i)), s); });
    // ink
    const ink = at(s, 6.45, 6.95), clear = at(s, 7, 8); if (ink > 0 && clear < 1) for (let i = 0; i < 22; i++) { const q = out(clamp(ink * 1.5 - rnd(i) * .5)), a = i * 2.4; E.glow(X + cos(a) * q * W * .5 * rnd(i, 2), Y + sin(a) * q * H * .5 * rnd(i, 3), (90 + max(W, H) * .32) * q, '16,5,20', .95 * (1 - clear)); }
    if (E.once('a', .25) || E.once('b', 1.05)) E.cue('ping'); if (E.once('c', 1.95)) E.cue('low'); if (E.once('d', 3.75)) { E.quake(20); E.cue('boom'); E.burst(X, Y, 'bubble', 50, 420, '255,220,230'); } if (E.once('e', 4.7)) { E.quake(9); E.burst(X, Y, 'spark', 50, 380, '255,150,180'); } if (E.once('f', 6.45)) E.cue('whoosh');
  } };

  // ---------- 7 Anglerfish: a kind little light in the dark. It is not kind. ----------
  function jaw(E, y, dir, n, len) {                                          // a row of teeth right across the screen, gum outwards
    const { c, W, H } = E, w = W / n; const g = c.createLinearGradient(0, y, 0, y - dir * H * .35); g.addColorStop(0, '#5c1d14'); g.addColorStop(.35, '#2a0b0a'); g.addColorStop(1, '#0b0304');
    for (let i = -1; i <= n; i++) { const l = len * (.62 + .5 * rnd(i + 3, dir + 2)), x = (i + (dir > 0 ? .5 : 1)) * w, h = w * .47; const k = c.createLinearGradient(0, y, 0, y + dir * l); k.addColorStop(0, '#b98d5a'); k.addColorStop(.3, '#f6e6bf'); k.addColorStop(1, '#fffdf2'); c.fillStyle = k; c.beginPath(); c.moveTo(x - h, y - dir * 12); c.quadraticCurveTo(x - h * .5, y + dir * l * .5, x + (rnd(i, 6) - .5) * w * .3, y + dir * l); c.quadraticCurveTo(x + h * .6, y + dir * l * .45, x + h, y - dir * 12); c.fill(); }
    c.fillStyle = g; c.beginPath(); c.moveTo(-40, y - dir * H * 1.3); for (let i = -1; i <= n + 1; i++) c.quadraticCurveTo((i - .5) * w, y + dir * 13, i * w, y); c.lineTo(W + 40, y - dir * H * 1.3); c.fill();
  }
  const angler = { d: 8.6, title: 5.6, dark: (s) => .975 * at(s, 0, .6) * (1 - .22 * at(s, 4.7, 5.2)) * (1 - at(s, 7.9, 8.6)), draw(E, s) {
    const { W, H, x: X, y: Y, S, c } = E, big = min(W / 128, S * 3), e = 1 - at(s, 7.9, 8.6);
    if (s < 3.2) {                                                            // the lure
      const q = at(s, .4, 1.1) * (s > 2.75 ? (s < 2.85 || (s > 2.93 && s < 2.98) ? .5 : 0) : 1), k = mix(.5, 1.35, smooth(at(s, .6, 2.6))), lx = X + 34 * S + sin(s * 1.5) * 16 * S, ly = Y - 30 * S + cos(s * 2.1) * 12 * S;
      E.glow(lx, ly, 210 * k * S, '255,196,110', .5 * q); E.glow(lx, ly, 70 * k * S, '255,232,170', .9 * q); E.dot(lx, ly, 7 * k * S, `rgba(255,252,232,${q})`);
      const a = smooth(at(s, .9, 2.7)), kx = mix(-80, lx - 78 * S, a), ky = mix(Y + 60 * S, ly + 14 * S, a) + sin(s * 4) * 4; E.alpha(q * (.35 + .65 * a)); E.krill(kx, ky, S * .95, sin(s * 2) * .08); E.alpha(1);
      for (let i = 0; i < 16; i++) { const z = rnd(i, 1) * TAU + s * .3, r = (30 + 120 * rnd(i, 2)) * S; E.dot(lx + cos(z) * r, ly + sin(z) * r, 1.3, `rgba(255,226,170,${.5 * q * (1 - r / (160 * S))})`); }
    }
    const eyes = at(s, 3.2, 3.3) * (1 - at(s, 3.95, 4)); if (eyes > 0) for (const m of [-1, 1]) { const x = X + m * min(W * .25, 170), y = Y - H * .13; E.glow(x, y, 70 * S, '255,150,60', .55 * eyes); E.dot(x, y, 15 * S, `rgba(255,222,140,${eyes})`); E.dot(x, y, 4.5 * S + 7 * S * (1 - at(s, 3.45, 3.6)), '#140606'); }
    const shut = s < 4.12 ? into(at(s, 3.65, 4.12)) : 1 - smooth(at(s, 4.55, 4.95)); if (s > 3.6 && s < 5) { const len = min(H * .2, 170); if (s > 4.5) E.glow(X, Y, max(W, H) * .6, '255,140,60', .5 * (1 - at(s, 4.6, 5))); jaw(E, mix(-H * .1 - len, Y - len * .4, shut), 1, W < 700 ? 6 : 10, len); jaw(E, mix(H * 1.1 + len, Y + len * .4, shut), -1, W < 700 ? 6 : 10, len); }
    if (s > 4.55) {                                                           // the whole fish, lit by its own lamp
      const q = out(at(s, 4.55, 5.1)), k = big * mix(.7, 1, q) * (1 + .02 * sin(s * 3)), y = Y + 14 * S + sin(s * 1.5) * 7, lx = X - 6 * k + (56 + sin(E.t * 1.6) * 3) * k, ly = y + (-36 + cos(E.t * 1.9) * 3) * k;
      E.glow(lx, ly, 250 * S, '255,180,90', .55 * q * e);
      E.alpha(q * e); E.swim(7, X - 6 * k, y, k, { amp: 1.8, rate: 3 }); E.alpha(1); E.glow(lx, ly, 74 * S, '255,232,170', .85 * q * e * (.85 + .15 * sin(s * 9)));
    }
    if (E.once('a', .5)) E.cue('sparkle'); if (E.once('b', 3.2)) E.cue('low'); if (E.once('c', 4.1)) { E.quake(30); E.cue('boom'); E.burst(X, Y, 'bubble', 60, 520, '255,214,170'); } if (E.once('d', 4.6)) { E.flash(.45, '255,170,90'); E.burst(X, Y, 'spark', 90, 520, '255,176,96'); }
  } };

  // ---------- 8 One in a Krillion ----------
  const krillion = { d: 13, title: 8.1, dark: (s) => .985 * at(s, 0, .7) * (s < 5.95 ? 1 : 1 - .32 * at(s, 5.95, 6.5)) * (1 - at(s, 12.2, 13)), draw(E, s) {
    const { W, H, x: X, S, c } = E, Y = E.y + 6, M = max(W, H), big = min(W / 118, S * 3.1), e = 1 - at(s, 12.2, 13), GOLD = '255,215,94';
    // a heartbeat in the dark
    [.8, 1.75, 2.6].forEach((b, i) => { const q = at(s, b, b + .85); if (q > 0 && q < 1) { E.glow(X, Y, (60 + 130 * out(q) + i * 30) * S, GOLD, (1 - q) * (.4 + i * .15)); E.ring(X, Y, (20 + 170 * out(q)) * S, GOLD, (1 - q) * .55, 2.5); } if (E.once('h' + i, b)) { E.cue('thump'); E.quake(3 + i * 2); } });
    // every krill in the sea turns to gold and spirals in
    if (s > 2.4 && s < 5.75) {
      const n = E.many(220), fall = into(at(s, 5, 5.65)); c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < n; i++) {
        const born = 2.4 + rnd(i) * 1.5, q = at(s, born, born + .5); if (!q) continue;
        const pos = (s) => { const life = s - 2.4, a = i * 2.39996 + life * life * .62, r = (mix(M * .72, 60 * S + rnd(i, 2) * min(W * .42, 330), smooth(at(s, born, born + 2)))) * (1 - fall); return [X + cos(a) * r, Y + sin(a) * r * (.55 + .4 * rnd(i, 3)), a]; };
        const [x, y, a] = pos(s), [u, v] = pos(s - .07); c.strokeStyle = `rgba(${i % 4 ? GOLD : '255,170,110'},${.5 * q})`; c.lineWidth = 1 + 1.8 * rnd(i, 4); c.beginPath(); c.moveTo(u, v); c.lineTo(x, y); c.stroke();
        if (i % 4 === 0) E.sprite('gold', x, y, S * .27, a + PI / 2, false, i); else E.dot(x, y, 1.4, `rgba(255,244,196,${q})`);
      }
      const core = at(s, 3, 5.6); E.glow(X, Y, (40 + 130 * core) * S * (1 + .1 * sin(s * 22)), '255,226,140', .25 + .7 * core); E.dot(X, Y, (3 + 11 * core) * S * (1 - .75 * at(s, 5.4, 5.75)), '#fffbe6'); c.restore();
    }
    if (s > 5.65 && s < 5.98) E.dot(X, Y, 3 * S, '#fffbe6');                  // held breath
    if (s > 5.95) {
      const q = s - 5.95, pop = back(at(s, 6, 6.75)), kx = X - 4 * big, ky = Y + 12 * S + sin(s * 1.6) * 6 + (s > 7.35 ? 9 * S * Math.exp(-(s - 7.35) * 7) * cos((s - 7.35) * 26) : 0), rot = sin(s * 1.2) * .05;
      c.save(); c.translate(X, Y); c.globalCompositeOperation = 'lighter'; for (const [m, n, sp] of [[1, 12, .16], [.62, 9, -.24]]) { c.save(); c.rotate(s * sp); for (let i = 0; i < n; i++) { c.rotate(TAU / n); const l = M * .85 * m * out(at(q, 0, .9)), g = c.createLinearGradient(0, 0, 0, -l); g.addColorStop(0, `rgba(255,214,104,${(.27 + .06 * sin(s * 3 + i)) * e})`); g.addColorStop(1, 'rgba(255,190,80,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(-3, 0); c.lineTo(-l * .085, -l); c.lineTo(l * .085, -l); c.lineTo(3, 0); c.fill(); } c.restore(); } c.restore();
      for (let i = 0; i < 4; i++) { const r = at(q, i * .16, 1.5 + i * .22); if (r > 0 && r < 1) E.ring(X, Y, out(r) * M * (.95 - i * .13), i % 2 ? '255,255,255' : GOLD, (1 - r) * .95, (16 - i * 3) * (1 - r) + 1); }
      E.glow(X, Y, 235 * S, '255,220,120', .5 * e);
      const N = E.many(26), ring = (near) => { for (let i = 0; i < N; i++) { const a = i / N * TAU + s * .85, z = sin(a); if ((z > 0) !== near) continue; const r = min(W * .46, 330) * out(at(s, 6.5, 7.6)); E.alpha((near ? 1 : .55) * e * at(s, 6.5, 7)); E.sprite('gold', X + cos(a) * r, Y + z * r * .34 + sin(s * 3 + i) * 5, S * (.2 + .08 * (z + 1)), z * -.2, z > 0, i); } E.alpha(1); };
      ring(false); E.alpha(e); E.swimGold(kx, ky, big * pop, rot);
      const fall = at(s, 6.95, 7.35); if (fall > 0) { c.save(); c.translate(kx, ky); c.rotate(rot); c.scale(big, big); c.translate(20, mix(-H / big, -21, into(fall))); c.rotate(.08 + (1 - fall) * 2.6); E.crown(); c.restore(); } E.alpha(1);
      if (E.once('land', 7.35)) { E.quake(14); E.cue('thump'); E.burst(kx + 20 * big, ky - 24 * big, 'spark', 40, 330, '255,240,170'); }
      const shine = at(s, 7.45, 8); if (shine > 0 && shine < 1) E.star(kx + 24 * big, ky - 38 * big, 44 * S * sin(shine * PI), '255,255,255', 1, s); ring(true);
      for (let i = 0; i < E.many(90); i++) {                                  // gold leaf, tumbling down
        const v = 70 + 120 * rnd(i, 1), y = ((s - 7) * v - rnd(i, 2) * H * 1.1); if (s < 7 || y < -20) continue; const yy = y % (H + 60) - 30, x = rnd(i, 3) * W + sin(s * 1.6 + i) * 26, f = cos(s * (3 + 3 * rnd(i, 4)) + i);
        c.fillStyle = f > 0 ? '#ffe489' : '#d99a24'; c.globalAlpha = e; c.save(); c.translate(x, yy); c.rotate(i + s); c.scale(1, abs(f) + .08); c.fillRect(-4, -6, 8, 12); c.restore(); } c.globalAlpha = 1;
    }
    if (E.once('v', 2.6)) E.cue('rise'); if (E.once('x', 5.95)) { E.cue('boom'); E.quake(34); E.flash(1, '255,248,220'); E.burst(X, Y, 'spark', 170, 760, GOLD); E.burst(X, Y, 'spark', 70, 520, '255,255,255'); }
    if (E.once('y', 8.1)) { E.burst(X, Y, 'spark', 90, 560, '255,190,120'); E.quake(8); } for (const b of [9, 9.7, 10.4]) if (E.once('w' + b, b)) { const x = W * (.2 + .6 * rnd(b * 10)), y = H * (.25 + .5 * rnd(b * 7)); E.burst(x, y, 'spark', 46, 330, b === 9.7 ? '255,157,114' : GOLD); E.ring(x, y, 30, GOLD, .8, 3); E.cue('sparkle'); }
  } };

  window.KrillMoments = [null, plankton, sardine, turtle, swordfish, lantern, squid, angler, krillion];
})();
