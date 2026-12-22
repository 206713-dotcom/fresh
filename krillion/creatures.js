// Krillion: the eight creatures, drawn in code on a canvas (no pictures to download).
// Each is drawn about 100 units long, facing right, centred on 0,0; t is seconds. draw(ctx, tier, t)
(function () {
  const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos;
  const paths = {};
  const P = (d) => paths[d] || (paths[d] = new Path2D(d));
  const fill = (c, d, col) => { c.fillStyle = col; c.fill(P(d)); };
  const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  const oval = (c, x, y, a, b, rot, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, a, b, rot, 0, TAU); c.fill(); };
  const line = (c, pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(pts[0], pts[1]); if (pts.length === 6) c.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.stroke(); };
  const eye = (c, x, y, r) => { dot(c, x, y, r, '#fff'); dot(c, x + r * .22, y, r * .62, '#12232b'); dot(c, x + r * .4, y - r * .25, r * .22, '#fff'); };
  const halo = (c, x, y, r, rgb, a) => { if (window.KrillCreatures.flat) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };

  function krill(c, t, gold, speed = 1) {
    const col = gold ? ['#fff3b8', '#ffd75e', '#e9a92b', '#a86a10'] : ['#ffd9c2', '#ff9d72', '#f0704a', '#a83c28'];
    const w = t * 7 * speed, at = (i) => [24 - i * 9.4, -5 + i * i * .42 + sin(w * .6 - i * .55) * 1.6];
    // feelers, trailing back
    for (const k of [0, 1]) line(c, [36, -8 + k * 3, 58 + k * 4, -26 + k * 8 + sin(w * .4 + k) * 4, 30 - k * 14, -34 + k * 6 + sin(w * .4 + k) * 6], col[2], 1.1);
    line(c, [38, -5, 52, -8 + sin(w * .5) * 3, 64, -2 + sin(w * .5) * 5], col[1], 1.3);
    // tail fan
    const [tx, ty] = at(7);
    for (const a of [-.5, 0, .5]) { c.save(); c.translate(tx - 3, ty + 2); c.rotate(a + .45 + sin(w * .6 - 4) * .12); oval(c, -10, 0, 11, 3.6, 0, a ? col[1] : col[2]); c.restore(); }
    // swimming legs (paddle in a wave) and front legs
    for (let i = 3; i < 7; i++) { const [x, y] = at(i), s = sin(w - i * .9); line(c, [x, y + 5, x - 1 + s * 3, y + 12, x - 5 + s * 7, y + 17], col[1], 2.6 - i * .15); }
    for (let i = 0; i < 5; i++) { const s = sin(w * .5 - i * .7) * 2.4; line(c, [27 - i * 6, 4, 27 - i * 6 + 5 + s, 13, 21 - i * 6 + s, 19], col[2], 1.4); }
    for (let i = 7; i >= 2; i--) {
      const [x, y] = at(i), r = 10.4 - i * .85;
      oval(c, x, y, 7.2, r, .1 + i * .06, i % 2 ? col[1] : '#0000');
      oval(c, x, y, 6.8, r, .1 + i * .06, i % 2 ? col[1] : gold ? '#ffcf49' : '#ff8f61');
      oval(c, x + .5, y - r * .45, 4.6, r * .28, .1, col[0]);
      line(c, [x - 5.4, y - r * .62, x - 7.6, y, x - 5.2, y + r * .7], col[2], 1);
    }
    fill(c, 'M40-7C36-17 20-19 6-15C-1-13-2 4 4 7C16 11 34 8 40-2Z', col[1]);
    fill(c, 'M36-10C30-16 18-17 8-13C14-12 28-11 34-7Z', col[0]);
    fill(c, 'M40-7L50-9L40-3Z', col[2]);
    dot(c, 34, -7, 5, '#14242c'); dot(c, 35.6, -8.8, 1.6, '#fff');
  }

  function plankton(c, t) {
    const S = [[-34, -6, 9, 0], [-8, 12, 12, 1], [20, -12, 11, 2], [38, 10, 8, 0], [-18, -22, 6, 1], [6, -26, 5, 0], [2, 32, 6, 2]];
    S.forEach(([x, y, r, k], i) => {
      c.save(); c.translate(x + sin(t + i * 2) * 3, y + cos(t * .8 + i) * 3); c.rotate(t * .4 * (i % 2 ? 1 : -1) + i);
      if (k === 0) { dot(c, 0, 0, r, 'rgba(190,236,176,.35)'); dot(c, 0, 0, r * .62, '#8fd08a'); dot(c, r * .1, -r * .1, r * .25, '#e6f9d8'); for (let a = 0; a < 8; a++) line(c, [cos(a * TAU / 8) * r, sin(a * TAU / 8) * r, cos(a * TAU / 8) * r * 1.5, sin(a * TAU / 8) * r * 1.5], '#bfe8b2', 1); }
      if (k === 1) { oval(c, 0, 0, r * 1.25, r * .62, 0, 'rgba(214,244,200,.4)'); for (let a = -3; a <= 3; a++) line(c, [a * r * .3, -r * .42, a * r * .3, r * .42], '#a8dba0', 1.3); oval(c, 0, 0, r * .4, r * .3, 0, '#79c07a'); }
      if (k === 2) { oval(c, 0, 0, r, r * .55, 0, '#cfeec0'); oval(c, r * .3, 0, r * .5, r * .3, 0, '#8ccf88'); dot(c, r * .75, -r * .1, 1.8, '#e2543f'); line(c, [r * .7, -r * .2, 0, -r * 1.7, -r * .9, -r * 1.3], '#cfeec0', 1.2); line(c, [r * .7, r * .2, 0, r * 1.7, -r * .9, r * 1.3], '#cfeec0', 1.2); line(c, [-r, 0, -r * 1.7, 0], '#cfeec0', 1.4); }
      c.restore();
    });
  }

  function sardine(c, t) {
    const s = sin(t * 9) * 5;
    c.save(); c.translate(-38, 0); c.rotate(s * .03); fill(c, 'M4 0L-14-14C-10-4-10 4-14 14Z', '#7fb2c4'); c.restore();
    fill(c, 'M50 0C36-14 4-17-20-9L-40-2V2L-20 9C4 15 36 13 50 0Z', '#d9edf2');
    fill(c, 'M50 0C36-14 4-17-20-9L-40-2C-10-3 24-4 50 0Z', '#4b8ba6');
    fill(c, 'M10-13L-2-22L-10-12Z', '#5d9cb5'); fill(c, 'M6 12L-4 19L-8 11Z', '#9cc6d3');
    for (let i = 0; i < 5; i++) dot(c, 20 - i * 9, -1.5, 1.7, '#2f6b86');
    line(c, [32, -8, 28, 0, 32, 8], '#8fbccb', 1.4); eye(c, 40, -3, 3.8);
  }

  function turtle(c, t) {
    const f = sin(t * 2.4);
    c.save(); c.translate(-26, 12); c.rotate(-.5 + f * .2); oval(c, -8, 4, 13, 6, .4, '#5f9a5e'); c.restore();
    c.save(); c.translate(18, 8); c.rotate(.5 + f * .55); fill(c, 'M0 0C-4 18-18 36-34 42C-28 24-22 6-12-4Z', '#6dab69'); c.restore();
    fill(c, 'M32-6C44-18 60-14 60-3C60 7 44 9 32 6Z', '#86c47e'); eye(c, 51, -6, 3.6); line(c, [58, 1, 54, 3, 50, 2], '#477a47', 1.4);
    fill(c, 'M38 4C34 20-22 24-44 6Z', '#e4dca6');
    fill(c, 'M40 4C38-22 10-32-10-28C-30-24-42-8-48 6C-20 12 20 12 40 4Z', '#3f7f5a');
    for (const d of ['M-8-24L10-24L16-10L2-2L-14-10Z', 'M14-22C24-18 32-10 34-2L20-2L19-10Z', 'M-13-23L-18-10L-32-4C-30-12-22-20-13-23Z', 'M-17-7L0 1L-2 7C-14 7-26 6-34 3Z', 'M4 1L17-6L31 1C24 5 12 7 2 7Z']) fill(c, d, '#6fb47c');
    c.save(); c.translate(24, 6); c.rotate(.2 - f * .55); fill(c, 'M0 0C-2 14-12 30-26 36C-22 20-18 6-10-4Z', '#86c47e'); c.restore();
  }

  function swordfish(c, t) {
    const s = sin(t * 11);
    c.save(); c.translate(-44, 0); c.rotate(s * .16); fill(c, 'M4 0C-6-6-14-18-18-28C-6-20 2-10 6-3L6 3C2 10-6 20-18 28C-14 18-6 6 4 0Z', '#27598c'); c.restore();
    fill(c, 'M36-1L84-3L36 5Z', '#8fb8dc');
    fill(c, 'M42 0C30-14 2-16-24-8L-44-1V2L-24 7C2 13 30 11 42 3Z', '#cfe2f1');
    fill(c, 'M42 0C30-14 2-16-24-8L-44-1C-16-1 16-2 42 1Z', '#2f6aa6');
    fill(c, 'M16-12C12-26 4-34-8-38C-6-28-8-18-12-10Z', '#27598c'); fill(c, 'M12 9C4 18-4 24-14 26C-10 18-6 12-2 9Z', '#4f86ba');
    line(c, [24, -6, 19, 1, 23, 8], '#7ba4c9', 1.5); eye(c, 32, -4, 4);
  }

  function lantern(c, t) {
    const s = sin(t * 5) * .1;
    halo(c, 0, 8, 62, '150,130,255', .22);
    c.save(); c.translate(-36, 0); c.rotate(s); fill(c, 'M6 0L-16-16C-10-5-10 5-16 16Z', '#4a3f86'); c.restore();
    fill(c, 'M46 2C42-18 16-24-10-14L-38-3V4L-10 14C16 22 40 20 46 2Z', '#3a3270'); fill(c, 'M44-4C36-20 14-22-10-14L-38-3C-8-6 20-8 44-4Z', '#5a4ea6');
    fill(c, 'M10-19L-2-32L-14-13Z', '#4a3f86'); fill(c, 'M44 6C36 8 32 8 28 12C36 14 42 12 44 6Z', '#1d1840');
    for (let i = 0; i < 9; i++) { const a = .55 + .45 * sin(t * 4 - i * .7), x = 26 - i * 7.4, y = 12 - Math.abs(i - 2) * .9; halo(c, x, y, 8, '160,240,255', .5 * a); dot(c, x, y, 2.1, `rgba(214,250,255,${.4 + .6 * a})`); }
    for (let i = 0; i < 4; i++) dot(c, 14 - i * 9, 2, 1.5, `rgba(190,240,255,${.5 + .5 * sin(t * 4 + i)})`);
    dot(c, 32, -4, 9, '#e8e2ff'); dot(c, 33, -4, 6.2, '#140f33'); dot(c, 35.5, -7, 2, '#fff');
  }

  function squid(c, t) {
    for (let i = 0; i < 8; i++) {
      const y0 = -9 + i * 2.6, long = i === 1 || i === 6 ? 1.5 : 1;
      c.strokeStyle = i % 2 ? '#c94a6c' : '#e4698a'; c.lineCap = 'round'; let x = -14, y = y0;
      for (let k = 1; k <= 9; k++) { const nx = -14 - k * 6 * long, ny = y0 * (1 + k * .22) + sin(t * 3.2 - k * .7 + i) * k * .95; c.lineWidth = Math.max(1.2, 5.4 - k * .5); c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke(); x = nx; y = ny; }
      if (long > 1) oval(c, x - 3, y, 6, 3, 0, '#f08aa5');
    }
    const s = 1 + sin(t * 3) * .04; c.save(); c.scale(1, s);
    c.save(); c.translate(46, 0); fill(c, 'M22 0C8-6 0-22-18-26C-14-10-14 10-18 26C0 22 8 6 22 0Z', '#c94a6c'); c.restore();
    fill(c, 'M66 0C48-16 22-20 4-14L-14-11C-20-6-20 6-14 11L4 14C22 20 48 16 66 0Z', '#e4698a');
    fill(c, 'M60-3C44-14 22-17 6-11C22-11 42-9 60-3Z', '#ffb0c4');
    for (const [x, y, r] of [[34, 4, 3], [24, -3, 2.2], [44, 0, 2], [18, 6, 2.4], [30, -8, 1.8]]) dot(c, x, y, r, '#b83a5e'); c.restore();
    dot(c, -5, 1, 8.6, '#ffe9b8'); dot(c, -5, 1, 5.6, '#1c0f18'); dot(c, -3, -1.6, 1.9, '#fff');
  }

  function angler(c, t) {
    const open = 1 + sin(t * 2) * .1, lx = 56 + sin(t * 1.6) * 3, ly = -36 + cos(t * 1.9) * 3;
    halo(c, lx, ly, 64, '255,214,130', .42);
    c.save(); c.translate(-40, 2); c.rotate(sin(t * 4) * .14); fill(c, 'M6 0C-4-6-12-16-20-18C-15-6-15 8-20 20C-10 16-2 8 6 4Z', '#6b3a24'); c.restore();
    fill(c, 'M40-14C24-40-16-38-34-12C-44 2-34 26-10 32C14 38 36 28 42 14L16 4Z', '#8a4a2a');
    fill(c, 'M36-18C22-38-14-36-32-12C-14-24 14-28 36-18Z', '#b9683a');
    fill(c, 'M44-12C32-10 20-4 14 4C20 14 32 19 44 17C38 8 38-2 44-12Z', '#2a0f0c');
    c.fillStyle = '#fff6de';
    for (let i = 0; i < 6; i++) { const x = 42 - i * 4.7, y = -11 + i * 2.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4, y + 1.8); c.lineTo(x - 1, y + (9 - i) * open); c.fill(); }
    for (let i = 0; i < 6; i++) { const x = 42 - i * 4.7, y = 17 - i * 2.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4, y - 1.4); c.lineTo(x - .6, y - (10 - i) * open); c.fill(); }
    fill(c, 'M-4 6C-16 4-22 12-20 20C-10 20-4 14-4 6Z', '#6b3a24'); fill(c, 'M-10-34L-20-46L-26-28Z', '#6b3a24');
    for (const [x, y] of [[-20, -8], [-8, -18], [-24, 6], [0, 20], [-12, -4]]) dot(c, x, y, 2, '#6b3a24');
    dot(c, 18, -17, 6, '#ffe6a6'); dot(c, 20, -17, 3, '#1b0b08');
    line(c, [18, -30, 34, -62, lx, ly], '#a65a32', 2.6); dot(c, lx, ly, 6.5, '#fff1be'); dot(c, lx, ly, 3.6, '#ffffff');
  }

  function crown(c) {      // drawn on its own too: in the One in a Krillion moment it falls from above
    fill(c, 'M-12 4L-14-12L-6-4L0-16L6-4L14-12L12 4Z', '#fff0a8'); fill(c, 'M-12 1H12V5H-12Z', '#e9a92b'); dot(c, 0, -16, 2, '#ff8a5c'); dot(c, -14, -12, 1.7, '#ff8a5c'); dot(c, 14, -12, 1.7, '#ff8a5c');
  }
  function king(c, t) { halo(c, 0, 0, 74, '255,215,94', .34); krill(c, t, true); c.save(); c.translate(20, -21); c.rotate(.08); crown(c); c.restore(); }

  const ALL = [null, plankton, sardine, turtle, swordfish, lantern, squid, angler, king];
  window.KrillCreatures = { draw: (c, tier, t) => ALL[tier](c, t), krill, crown, halo };
})();
