/* Physics Bites: moving diagrams for the videos. PB.art.paint(name, ctx, w, h, t) draws one into a w × h box at time t (s).
   Each is a small loop of real physics (a car speeding up, a wave moving, charges flowing, a nucleus decaying), drawn with
   plain strokes so it stays light on phones. PB.art.forTopic(id) names the diagram for a topic. */
(function () {
  const PB = (window.PB = window.PB || {});
  const TAU = Math.PI * 2;
  const K = { ink: '#f5f5f7', soft: '#a1a1a6', dim: 'rgba(255,255,255,.32)', faint: 'rgba(255,255,255,.12)', blue: '#7fb4ff', orange: '#ffb86b', green: '#86e3b6', red: '#ff8f8a', purple: '#c49bff', yellow: '#ffd36b', teal: '#5fd6c8', panel: '#161617' };
  const FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", InterVariable, system-ui, sans-serif';
  let c = null;
  const L = (x1, y1, x2, y2, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w || 2; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); if (dash) c.setLineDash([]); };
  const O = (x, y, r, fill, stroke, w) => { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 2; c.stroke(); } };
  const R = (x, y, w, h, fill, stroke, lw, r) => { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r || 0); else c.rect(x, y, w, h); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } };
  const T = (s, x, y, col, size, align) => { c.fillStyle = col || K.soft; c.font = `500 ${size || 15}px ${FONT}`; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const A = (x1, y1, x2, y2, col, w) => {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy); if (len < 3) return;
    const ux = dx / len, uy = dy / len, hw = Math.min(11, len * 0.4);
    L(x1, y1, x2 - ux * hw * 0.7, y2 - uy * hw * 0.7, col, w || 3);
    c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - ux * hw - uy * hw * 0.55, y2 - uy * hw + ux * hw * 0.55); c.lineTo(x2 - ux * hw + uy * hw * 0.55, y2 - uy * hw - ux * hw * 0.55); c.closePath(); c.fill();
  };
  const P = (pts, col, w) => { if (pts.length < 2) return; c.strokeStyle = col; c.lineWidth = w || 2.5; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  // a small graph frame with axes, returns mapping
  const axes = (x, y, w, h, xl, yl) => { A(x, y + h, x + w, y + h, K.dim, 1.5); A(x, y + h, x, y, K.dim, 1.5); if (xl) T(xl, x + w - 4, y + h + 14, K.soft, 12, 'right'); if (yl) T(yl, x + 6, y - 6, K.soft, 12, 'left'); };
  const rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const cyc = (t, p) => (t % p) / p;

  const D = {};
  /* motion: a car speeding up, dots each second, and its v–t graph */
  D.motion = (w, h, t) => {
    const k = cyc(t, 6), a = 22, x0 = 40, road = h * 0.72, tt = k * 6, s = Math.min(w - 120, 0.5 * a * tt * tt * (w / 600));
    L(20, road + 22, w - 20, road + 22, K.dim, 2);
    for (let i = 0; i <= Math.floor(tt); i++) { const si = 0.5 * a * i * i * (w / 600); if (si <= w - 120) O(x0 + 30 + si, road + 34, 4, K.yellow); }
    const cx = x0 + s;
    R(cx, road - 8, 64, 24, K.blue, null, 0, 8); R(cx + 12, road - 22, 34, 16, K.blue, null, 0, 6); O(cx + 14, road + 17, 7, '#000', K.ink, 2); O(cx + 50, road + 17, 7, '#000', K.ink, 2);
    A(cx + 70, road + 4, cx + 70 + 16 + tt * 8, road + 4, K.orange, 3);
    const gx = w * 0.55, gy = 24, gw = w * 0.4, gh = h * 0.38; axes(gx, gy, gw, gh, 't', 'v');
    P([[gx, gy + gh], [gx + gw * Math.min(1, k * 1.05), gy + gh - gh * 0.9 * Math.min(1, k * 1.05)]], K.yellow, 3);
    T('gradient = acceleration', gx + gw * 0.55, gy + gh * 0.72, K.yellow, 13);
  };
  /* projectile: a ball's arc, with its two velocity components */
  D.projectile = (w, h, t) => {
    const k = cyc(t, 4), ux = 150, uy = 260, g = 240, T0 = (2 * uy) / g, tt = k * T0 * 1.05, sx = w / 700, x0 = 40, y0 = h - 40;
    L(20, y0, w - 20, y0, K.dim, 2);
    const pts = []; for (let i = 0; i <= 60; i++) { const ti = (i / 60) * Math.min(tt, T0); pts.push([x0 + ux * ti * sx * 1.6, y0 - (uy * ti - 0.5 * g * ti * ti) * sx * 1.2]); }
    c.setLineDash([5, 6]); P(pts, K.dim, 2); c.setLineDash([]);
    const ti = Math.min(tt, T0), bx = x0 + ux * ti * sx * 1.6, by = y0 - (uy * ti - 0.5 * g * ti * ti) * sx * 1.2, vy = uy - g * ti;
    A(bx, by, bx + 55, by, K.blue, 3); A(bx, by, bx, by - vy * 0.22, K.orange, 3); O(bx, by, 10, K.yellow);
    T('horizontal: steady', w - 30, 30, K.blue, 14, 'right'); T('vertical: g pulls it down', w - 30, 52, K.orange, 14, 'right');
  };
  /* forces: a crate pushed along the floor */
  D.forces = (w, h, t) => {
    const fy = h * 0.7, bx = w * 0.5 - 60 + 30 * Math.sin(t * 0.8), push = 1 + 0.25 * Math.sin(t * 1.6);
    L(20, fy, w - 20, fy, K.dim, 2); for (let x = 30; x < w - 20; x += 22) L(x, fy, x - 10, fy + 10, K.faint, 1.5);
    R(bx, fy - 90, 120, 90, K.panel, K.soft, 2, 6); T('m', bx + 60, fy - 45, K.soft, 20);
    A(bx - 100 * push, fy - 45, bx - 4, fy - 45, K.green, 4); T('push', bx - 70, fy - 62, K.green, 14);
    A(bx + 124, fy - 10, bx + 124 + 60, fy - 10, K.red, 4); T('friction', bx + 170, fy - 26, K.red, 14);
    A(bx + 60, fy - 45, bx + 60, fy + 50, K.orange, 4); T('weight', bx + 100, fy + 40, K.orange, 14);
    A(bx + 60, fy - 92, bx + 60, fy - 170, K.blue, 4); T('normal', bx + 104, fy - 150, K.blue, 14);
    T('resultant = push − friction', w / 2, 30, K.yellow, 16);
  };
  /* spring: a mass bouncing on a spring, and the force–extension line */
  D.spring = (w, h, t) => {
    const top = 24, x = w * 0.3, ext = 70 + 40 * Math.sin(t * 2.4), n = 14, end = top + 60 + ext;
    L(x - 60, top, x + 60, top, K.soft, 4);
    const pts = [[x, top]]; for (let i = 1; i < n; i++) pts.push([x + (i % 2 ? 18 : -18), top + 10 + ((end - top - 20) * i) / n]); pts.push([x, end]); P(pts, K.ink, 2.5);
    R(x - 30, end, 60, 50, K.blue, null, 0, 8); T('m', x, end + 25, '#000', 18);
    const gx = w * 0.58, gy = 40, gw = w * 0.34, gh = h * 0.55; axes(gx, gy, gw, gh, 'extension', 'F');
    P([[gx, gy + gh], [gx + gw * 0.75, gy + gh * 0.12]], K.yellow, 3); P([[gx + gw * 0.75, gy + gh * 0.12], [gx + gw * 0.95, gy + gh * 0.02]], K.red, 3);
    const e = (ext - 30) / 80; O(gx + gw * 0.75 * e, gy + gh - gh * 0.88 * e, 6, K.orange);
    T('F = kx', gx + gw * 0.3, gy + 16, K.yellow, 17); T('limit of proportionality', gx + gw * 0.7, gy - 14, K.red, 12);
  };
  /* moments: a see-saw that settles into balance */
  D.moments = (w, h, t) => {
    const px = w / 2, py = h * 0.62, ang = 0.18 * Math.cos(t * 1.3) * Math.exp(-cyc(t, 8) * 2.5), L1 = w * 0.32;
    c.save(); c.translate(px, py); c.rotate(ang); R(-L1 - 20, -8, 2 * L1 + 40, 12, K.soft, null, 0, 4);
    R(-L1 - 10, -60, 52, 52, K.blue, null, 0, 6); T('2 kg', -L1 + 16, -34, '#000', 15);
    R(L1 * 0.5 - 28, -84, 56, 76, K.orange, null, 0, 6); T('4 kg', L1 * 0.5, -46, '#000', 15);
    c.restore();
    c.fillStyle = K.dim; c.beginPath(); c.moveTo(px, py + 4); c.lineTo(px - 26, py + 52); c.lineTo(px + 26, py + 52); c.closePath(); c.fill();
    T('clockwise moment = anticlockwise moment', w / 2, 30, K.yellow, 16); T('2 × d = 4 × d/2', w / 2, 56, K.soft, 15);
  };
  /* energy: a pendulum trading kinetic and gravitational energy */
  D.energy = (w, h, t) => {
    const px = w * 0.36, py = 30, len = h * 0.62, th = 0.7 * Math.cos(t * 1.9), bx = px + len * Math.sin(th), by = py + len * Math.cos(th);
    L(px - 50, py, px + 50, py, K.soft, 4); L(px, py, bx, by, K.ink, 2); O(bx, by, 16, K.yellow);
    const ke = Math.pow(Math.sin(t * 1.9), 2), pe = 1 - ke, bxx = w * 0.72, base = h - 40, H = h * 0.6;
    R(bxx, base - H * ke, 40, H * ke, K.orange, null, 0, 4); R(bxx + 60, base - H * pe, 40, H * pe, K.blue, null, 0, 4);
    T('kinetic', bxx + 20, base + 16, K.orange, 13); T('potential', bxx + 80, base + 16, K.blue, 13);
    L(bxx - 10, base - H, bxx + 110, base - H, K.dim, 1.5, [4, 5]); T('total stays the same', bxx + 50, base - H - 14, K.soft, 13);
  };
  /* pressure: deeper water pushes harder */
  D.pressure = (w, h, t) => {
    const tx = w * 0.22, ty = 30, tw = w * 0.3, th = h - 70;
    R(tx, ty, tw, th, 'rgba(127,180,255,.18)', K.soft, 2);
    for (let i = 0; i < 3; i++) {
      const y = ty + th * (0.3 + 0.3 * i), v = 0.5 + i * 0.5, pts = [];
      for (let j = 0; j <= 20; j++) { const s = j / 20, x = tx + tw + s * 120 * v; pts.push([x, y + s * s * 90 / v]); }
      P(pts, K.blue, 3 + i);
      for (let k = 0; k < 4; k++) { const s = cyc(t + k * 0.25 + i * 0.1, 1), x = tx + tw + s * 120 * v; O(x, y + s * s * 90 / v, 3, K.ink); }
    }
    A(w * 0.82, ty + 10, w * 0.82, ty + th, K.orange, 3); T('depth h', w * 0.82 + 10, ty + th / 2, K.orange, 15, 'left');
    T('p = ρgh', w * 0.72, 30, K.yellow, 20);
  };
  /* gas: particles in a box hitting the walls */
  const GAS = []; for (let i = 0; i < 40; i++) GAS.push([rnd(i), rnd(i + 50), rnd(i + 99) * TAU, 0.6 + rnd(i + 7)]);
  D.gas = (w, h, t, o) => {
    const bx = w * 0.12, by = 30, bw = w * 0.56, bh = h - 60, sp = (o && o.hot) || 1;
    R(bx, by, bw, bh, null, K.soft, 3, 4);
    GAS.forEach(([x0, y0, a, s], i) => {
      const v = s * sp * 90, x = (x0 * bw + Math.cos(a) * v * t) % (2 * bw), y = (y0 * bh + Math.sin(a) * v * t) % (2 * bh);
      const fx = Math.abs(x < 0 ? x + 2 * bw : x), fy = Math.abs(y < 0 ? y + 2 * bh : y);
      const px = bx + (fx > bw ? 2 * bw - fx : fx), py = by + (fy > bh ? 2 * bh - fy : fy);
      O(Math.min(bx + bw - 6, Math.max(bx + 6, px)), Math.min(by + bh - 6, Math.max(by + 6, py)), 5, s > 1.2 ? K.orange : s > 0.9 ? K.yellow : K.blue);
    });
    T('faster particles →', w * 0.84, h * 0.4, K.orange, 14); T('more force on the walls', w * 0.84, h * 0.4 + 22, K.soft, 13); T('= higher pressure', w * 0.84, h * 0.4 + 44, K.yellow, 15);
  };
  /* heat: a rod warming along its length */
  D.heat = (w, h, t) => {
    const k = cyc(t, 7), y = h * 0.45, x0 = w * 0.12, x1 = w * 0.88, n = 18;
    for (let i = 0; i < n; i++) {
      const s = i / (n - 1), temp = Math.max(0, Math.min(1, k * 1.6 - s)), x = x0 + s * (x1 - x0), j = 2 + 7 * temp;
      for (let r = 0; r < 3; r++) O(x + j * Math.sin(t * 17 + i * 3 + r), y - 22 + r * 22 + j * Math.cos(t * 13 + i * 5 + r), 7, `rgb(${Math.round(127 + 128 * temp)},${Math.round(180 - 60 * temp)},${Math.round(255 - 160 * temp)})`);
    }
    for (let f = 0; f < 6; f++) { const fx = x0 - 30 + f * 8, fh = 26 + 12 * Math.sin(t * 9 + f); c.fillStyle = f % 2 ? K.orange : K.yellow; c.beginPath(); c.moveTo(fx - 8, y + 70); c.quadraticCurveTo(fx, y + 70 - fh * 2, fx + 8, y + 70); c.fill(); }
    T('vibrations pass from particle to particle', w / 2, h - 30, K.soft, 15); T('hot', x0, 34, K.orange, 15); T('cold', x1, 34, K.blue, 15);
  };
  /* thermometer and a heating curve with flat phase changes */
  D.thermo = (w, h, t) => {
    const k = cyc(t, 8), gx = w * 0.34, gy = 30, gw = w * 0.58, gh = h - 80;
    axes(gx, gy, gw, gh, 'time', 'temperature');
    const seg = [[0, 0.9], [0.2, 0.7], [0.45, 0.7], [0.6, 0.35], [0.82, 0.35], [1, 0.08]], pts = [];
    for (let i = 0; i <= 100; i++) { const s = i / 100; if (s > k) break; let y = 0.9; for (let j = 0; j < seg.length - 1; j++) if (s >= seg[j][0] && s <= seg[j + 1][0]) y = seg[j][1] + ((s - seg[j][0]) / (seg[j + 1][0] - seg[j][0])) * (seg[j + 1][1] - seg[j][1]); pts.push([gx + s * gw, gy + y * gh]); }
    P(pts, K.yellow, 3);
    T('melting', gx + gw * 0.32, gy + gh * 0.62, K.blue, 13); T('boiling', gx + gw * 0.71, gy + gh * 0.27, K.orange, 13);
    const tx = w * 0.13, lvl = pts.length ? 1 - (pts[pts.length - 1][1] - gy) / gh : 0.1;
    R(tx - 10, 34, 20, h - 110, null, K.soft, 2, 10); O(tx, h - 60, 18, K.red); R(tx - 5, h - 70 - (h - 120) * lvl, 10, (h - 120) * lvl + 10, K.red, null, 0, 4);
  };
  /* wave: a travelling transverse wave with wavelength and amplitude */
  D.wave = (w, h, t) => {
    const y0 = h * 0.5, A0 = h * 0.22, lam = w * 0.36, pts = [];
    L(20, y0, w - 20, y0, K.faint, 1.5);
    for (let x = 20; x <= w - 20; x += 4) pts.push([x, y0 - A0 * Math.sin((TAU * (x - 20)) / lam - t * 3)]);
    P(pts, K.blue, 3.5);
    const mx = 20 + lam * 1.25; O(mx, y0 - A0 * Math.sin((TAU * (mx - 20)) / lam - t * 3), 8, K.yellow);
    const c0 = ((t * 3) / TAU) * lam + lam * 0.25 + 20, cx = 20 + ((c0 - 20) % lam);
    L(cx, y0 - A0 - 26, cx + lam, y0 - A0 - 26, K.orange, 2); L(cx, y0 - A0 - 32, cx, y0 - A0 - 20, K.orange, 2); L(cx + lam, y0 - A0 - 32, cx + lam, y0 - A0 - 20, K.orange, 2);
    T('wavelength λ', cx + lam / 2, y0 - A0 - 44, K.orange, 15);
    A(w - 50, y0, w - 50, y0 - A0, K.green, 2.5); T('amplitude', w - 58, y0 - A0 / 2, K.green, 14, 'right');
    T('v = fλ', w / 2, h - 26, K.yellow, 20);
  };
  /* refraction: a ray bending into a glass block, with its normals */
  D.refract = (w, h, t) => {
    const bx = w * 0.3, by = h * 0.4, bw = w * 0.4, bh = h * 0.32, i = 0.55 + 0.25 * Math.sin(t * 0.7), n = 1.5, r = Math.asin(Math.sin(i) / n);
    R(bx, by, bw, bh, 'rgba(127,180,255,.16)', K.soft, 2);
    const ex = bx + bw * 0.3, ey = by, sx = ex - Math.tan(i) * by, sy = 0;
    L(ex, ey - 80, ex, ey + 80, K.dim, 1.5, [5, 6]);
    A(sx, sy, ex, ey, K.yellow, 3);
    const xx = ex + Math.tan(r) * bh; L(ex, ey, xx, by + bh, K.yellow, 3);
    L(xx, by + bh - 60, xx, by + bh + 80, K.dim, 1.5, [5, 6]);
    A(xx, by + bh, xx + Math.tan(i) * (h - by - bh), h, K.yellow, 3);
    T('slows down, bends towards the normal', w * 0.5, h * 0.18 - 10, K.soft, 14);
    T('n = sin i / sin r', w * 0.82, by + bh / 2, K.yellow, 17);
  };
  /* lens: three rays meeting at a focus */
  D.lens = (w, h, t) => {
    const lx = w * 0.45, ly = h * 0.5, f = w * 0.2;
    L(20, ly, w - 20, ly, K.dim, 1.5);
    c.strokeStyle = K.blue; c.lineWidth = 3; c.beginPath(); c.ellipse(lx, ly, 12, h * 0.36, 0, 0, TAU); c.stroke();
    O(lx + f, ly, 4, K.orange); O(lx - f, ly, 4, K.orange); T('F', lx + f, ly + 18, K.orange, 14); T('F', lx - f, ly + 18, K.orange, 14);
    const ph = cyc(t, 3);
    [-0.25, -0.12, 0, 0.12, 0.25].forEach((dy, j) => {
      const y = ly + dy * h, mx = lx, fx = lx + f, ex = w - 20, ey = y + ((ly - y) / f) * (ex - mx);
      L(30, y, mx, y, K.yellow, 2); L(mx, y, ex, ey, K.yellow, 2);
      const s = (ph + j * 0.13) % 1, px = s < 0.5 ? 30 + (mx - 30) * s * 2 : mx + (ex - mx) * (s - 0.5) * 2, py = s < 0.5 ? y : y + ((ly - y) / f) * (px - mx);
      O(px, py, 4, K.ink);
    });
    T('parallel rays meet at the principal focus', w / 2, 26, K.soft, 15);
  };
  /* sound/Doppler: a moving source squashes the waves in front */
  D.doppler = (w, h, t) => {
    const v = 0.5, speed = 120, cyclT = (w * 0.6) / (speed * v), tt = t % cyclT, sx = w * 0.2 + speed * v * tt, sy = h * 0.52;
    for (let k = 0; k < 9; k++) { const te = tt - k * 0.45; if (te < 0) break; const ex = w * 0.2 + speed * v * te, r = speed * (tt - te); O(ex, sy, r, null, k % 2 ? K.blue : 'rgba(127,180,255,.55)', 2); }
    O(sx, sy, 10, K.yellow);
    T('higher pitch in front', w * 0.82, 36, K.blue, 15); T('lower pitch behind', w * 0.18, 36, K.orange, 15);
  };
  /* interference: two sources and the pattern on a screen */
  D.interf = (w, h, t) => {
    const s1 = [w * 0.15, h * 0.4], s2 = [w * 0.15, h * 0.6], lam = 34;
    for (let k = 0; k < 9; k++) { const r = (k * lam + (t * 50) % lam); O(s1[0], s1[1], r, null, 'rgba(127,180,255,.4)', 1.5); O(s2[0], s2[1], r, null, 'rgba(255,184,107,.4)', 1.5); }
    O(s1[0], s1[1], 5, K.ink); O(s2[0], s2[1], 5, K.ink);
    const sx = w * 0.82; L(sx, 20, sx, h - 20, K.soft, 2);
    for (let y = 20; y < h - 20; y += 3) { const d = Math.hypot(sx - s1[0], y - s1[1]) - Math.hypot(sx - s2[0], y - s2[1]), I = Math.pow(Math.cos((Math.PI * d) / lam), 2); L(sx + 6, y, sx + 6 + 50 * I, y, `rgba(255,211,107,${0.25 + 0.75 * I})`, 3); }
    T('bright where the path difference is nλ', w * 0.5, h - 18, K.soft, 14);
  };
  /* circuit: charge flowing round a loop through a lamp */
  D.circuit = (w, h, t) => {
    const x0 = w * 0.16, y0 = h * 0.18, x1 = w * 0.84, y1 = h * 0.82, per = 2 * (x1 - x0 + y1 - y0);
    R(x0, y0, x1 - x0, y1 - y0, null, K.soft, 3, 4);
    R(x0 - 14, (y0 + y1) / 2 - 30, 28, 60, '#000'); L(x0 - 16, (y0 + y1) / 2 - 8, x0 + 16, (y0 + y1) / 2 - 8, K.ink, 3); L(x0 - 8, (y0 + y1) / 2 + 8, x0 + 8, (y0 + y1) / 2 + 8, K.ink, 6);
    T('cell', x0 - 34, (y0 + y1) / 2, K.soft, 13, 'right');
    const lx = (x0 + x1) / 2; O(lx, y0, 22, '#000', K.ink, 2.5); O(lx, y0, 13, `rgba(255,211,107,${0.55 + 0.3 * Math.sin(t * 6)})`); L(lx - 15, y0 - 15, lx + 15, y0 + 15, K.ink, 2); L(lx - 15, y0 + 15, lx + 15, y0 - 15, K.ink, 2);
    R(x1 - 26, (y0 + y1) / 2 - 22, 52, 44, '#000', K.blue, 2.5, 22); T('A', x1, (y0 + y1) / 2, K.blue, 18);
    for (let i = 0; i < 26; i++) {
      let d = ((i / 26) * per + t * 60) % per; let x, y;
      if (d < x1 - x0) { x = x0 + d; y = y1; } else if ((d -= x1 - x0) < y1 - y0) { x = x1; y = y1 - d; } else if ((d -= y1 - y0) < x1 - x0) { x = x1 - d; y = y0; } else { d -= x1 - x0; x = x0; y = y0 + d; }
      if (Math.hypot(x - lx, y - y0) > 24 && Math.hypot(x - x1, y - (y0 + y1) / 2) > 28) O(x, y, 3.5, K.yellow);
    }
    T('current: the same all the way round', w / 2, h - 12, K.soft, 14);
  };
  /* magnet: field lines from N to S, with flowing dots */
  D.magnet = (w, h, t) => {
    const cx = w / 2, cy = h / 2, mw = Math.min(180, w * 0.36), mh = 46;
    for (let k = 1; k <= 5; k++) {
      const a = mw * 0.5, b = 26 * k, pts = [], pts2 = [];
      for (let i = 0; i <= 60; i++) { const s = Math.PI * (i / 60); pts.push([cx - a * Math.cos(s) * (1 + k * 0.25), cy - b * Math.sin(s) - mh / 2 + 4]); pts2.push([cx - a * Math.cos(s) * (1 + k * 0.25), cy + b * Math.sin(s) + mh / 2 - 4]); }
      P(pts, K.faint, 2); P(pts2, K.faint, 2);
      const s = Math.PI * ((t * 0.25 + k * 0.17) % 1);
      O(cx + a * Math.cos(s) * (1 + k * 0.25), cy - b * Math.sin(s) - mh / 2 + 4, 3.5, K.teal); O(cx + a * Math.cos(s) * (1 + k * 0.25), cy + b * Math.sin(s) + mh / 2 - 4, 3.5, K.teal);
    }
    R(cx - mw / 2, cy - mh / 2, mw / 2, mh, K.red); R(cx, cy - mh / 2, mw / 2, mh, K.blue);
    T('N', cx + mw / 4, cy, '#000', 20); T('S', cx - mw / 4, cy, '#000', 20);
    T('field lines run from N to S', cx, 22, K.soft, 14);
  };
  /* generator / motor: a coil turning in a field, and the a.c. it makes */
  D.coil = (w, h, t) => {
    const cx = w * 0.3, cy = h * 0.5, th = t * 2.2, cw = 70 * Math.abs(Math.cos(th)) + 4;
    R(cx - 150, cy - 60, 40, 120, K.red); R(cx + 110, cy - 60, 40, 120, K.blue); T('N', cx - 130, cy, '#000', 18); T('S', cx + 130, cy, '#000', 18);
    for (let y = -40; y <= 40; y += 20) A(cx - 104, cy + y, cx + 104, cy + y, K.faint, 1.5);
    R(cx - cw, cy - 70, 2 * cw, 140, null, K.orange, 4, 4);
    const gx = w * 0.62, gy = h * 0.22, gw = w * 0.32, gh = h * 0.56; axes(gx, gy, gw, gh * 1, 'time', 'e.m.f.');
    const pts = []; for (let i = 0; i <= 80; i++) { const s = i / 80; pts.push([gx + s * gw, gy + gh / 2 - (gh * 0.42) * Math.sin(th - (1 - s) * 9)]); } P(pts, K.yellow, 3);
  };
  /* atom: nucleus and electrons */
  D.atom = (w, h, t) => {
    const cx = w / 2, cy = h / 2;
    for (let i = 0; i < 3; i++) { c.save(); c.translate(cx, cy); c.rotate((i * Math.PI) / 3 + t * 0.1); c.strokeStyle = K.faint; c.lineWidth = 2; c.beginPath(); c.ellipse(0, 0, h * 0.42, h * 0.15, 0, 0, TAU); c.stroke();
      const a = t * (1.6 + i * 0.3) + i * 2; O(h * 0.42 * Math.cos(a), h * 0.15 * Math.sin(a), 7, K.blue); c.restore(); }
    for (let i = 0; i < 12; i++) { const a = i * 2.4, r = 6 + 10 * Math.sqrt(i / 12); O(cx + r * Math.cos(a) + Math.sin(t * 9 + i) * 0.8, cy + r * Math.sin(a), 8, i % 2 ? K.red : K.soft); }
    T('protons + neutrons in a tiny nucleus', cx, h - 18, K.soft, 14);
  };
  /* decay: random nuclei decaying, and the halving curve */
  D.decay = (w, h, t) => {
    const k = cyc(t, 9), lam = 3, gx = w * 0.56, gy = 30, gw = w * 0.38, gh = h - 80, n = 10;
    for (let i = 0; i < n * n; i++) {
      const life = -Math.log(1 - rnd(i * 3.1)) / lam, x = w * 0.06 + (i % n) * (w * 0.42) / n + 10, y = 34 + Math.floor(i / n) * (h - 70) / n + 8;
      const gone = k > life; O(x, y, 6, gone ? 'rgba(164,172,255,.18)' : K.green);
      if (gone && k - life < 0.04) O(x, y, 14, null, K.yellow, 2);
    }
    axes(gx, gy, gw, gh, 'time', 'N');
    const pts = []; for (let i = 0; i <= 80; i++) { const s = i / 80; if (s > k) break; pts.push([gx + s * gw, gy + gh - gh * 0.92 * Math.exp(-lam * s)]); } P(pts, K.green, 3);
    const half = Math.log(2) / lam; L(gx, gy + gh - gh * 0.46, gx + half * gw, gy + gh - gh * 0.46, K.dim, 1.5, [4, 5]); L(gx + half * gw, gy + gh - gh * 0.46, gx + half * gw, gy + gh, K.dim, 1.5, [4, 5]);
    T('half-life', gx + half * gw, gy + gh + 14, K.yellow, 13);
  };
  /* orbit: a planet and its moon round a star */
  const STARS = []; for (let i = 0; i < 60; i++) STARS.push([rnd(i * 2.3), rnd(i * 5.1), rnd(i * 7.7)]);
  const sky = (w, h, t) => STARS.forEach(([x, y, s]) => O(x * w, y * h, 1 + s * 1.2, `rgba(238,240,255,${0.25 + 0.45 * Math.abs(Math.sin(t * (0.5 + s) + s * 9))})`));
  D.orbit = (w, h, t) => {
    sky(w, h, t);
    const cx = w / 2, cy = h / 2, a = Math.min(w * 0.36, h * 0.8), b = a * 0.55;
    c.strokeStyle = K.faint; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, cy, a, b, 0, 0, TAU); c.stroke();
    O(cx - a * 0.25, cy, 24, K.yellow);
    const th = t * 0.8, px = cx + a * Math.cos(th), py = cy + b * Math.sin(th); O(px, py, 10, K.blue);
    O(px + 22 * Math.cos(t * 4), py + 22 * Math.sin(t * 4), 4, K.soft);
    A(px, py, px + (cx - a * 0.25 - px) * 0.3, py + (cy - py) * 0.3, K.orange, 2.5); T('gravity provides the centripetal force', cx, h - 16, K.soft, 14);
  };
  /* circular motion: velocity along the tangent, force to the centre */
  D.circle = (w, h, t) => {
    const cx = w * 0.45, cy = h / 2, r = h * 0.34, th = t * 1.4, x = cx + r * Math.cos(th), y = cy + r * Math.sin(th);
    O(cx, cy, r, null, K.faint, 2); O(cx, cy, 4, K.soft); L(cx, cy, x, y, K.dim, 1.5, [4, 4]);
    A(x, y, x - 70 * Math.sin(th), y + 70 * Math.cos(th), K.blue, 3); A(x, y, x + (cx - x) * 0.45, y + (cy - y) * 0.45, K.orange, 3); O(x, y, 11, K.yellow);
    T('v along the tangent', w * 0.82, h * 0.4, K.blue, 14); T('F = mv²/r to the centre', w * 0.82, h * 0.4 + 24, K.orange, 14);
  };
  /* space: galaxies moving apart, redder the further they are */
  D.cosmos = (w, h, t) => {
    sky(w, h, t);
    const k = 1 + 0.35 * cyc(t, 10), cx = w / 2, cy = h / 2;
    for (let i = 0; i < 18; i++) {
      const a = rnd(i) * TAU, d = 30 + rnd(i + 9) * Math.min(w, h) * 0.38, x = cx + Math.cos(a) * d * k, y = cy + Math.sin(a) * d * k * 0.7, red = d / (Math.min(w, h) * 0.42);
      c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = `rgb(${Math.round(160 + 95 * red)},${Math.round(190 - 90 * red)},${Math.round(255 - 170 * red)})`; c.beginPath(); c.ellipse(0, 0, 10, 4, 0, 0, TAU); c.fill(); c.restore();
    }
    O(cx, cy, 6, K.ink); T('further away → moving away faster → more red-shift', cx, h - 16, K.soft, 14);
  };
  /* star life cycle: a sun that swells and shrinks */
  D.star = (w, h, t) => {
    sky(w, h, t);
    const k = cyc(t, 10), cx = w / 2, cy = h * 0.48;
    const r = k < 0.5 ? 40 : k < 0.75 ? 40 + 400 * (k - 0.5) : Math.max(10, 140 - 600 * (k - 0.75)), col = k < 0.5 ? K.yellow : k < 0.75 ? K.red : K.ink;
    O(cx, cy, r, col);
    T(k < 0.5 ? 'main sequence: fusion of hydrogen' : k < 0.75 ? 'red giant' : 'white dwarf', cx, h - 18, K.soft, 15);
  };
  /* photons: a photon hits a metal and an electron leaves */
  D.photon = (w, h, t) => {
    const k = cyc(t, 3), mx = w * 0.62, y = h * 0.42;
    R(mx, h * 0.2, 30, h * 0.6, K.soft, null, 0, 3); T('metal', mx + 15, h * 0.85, K.soft, 13);
    const px = 30 + (mx - 40) * Math.min(1, k * 1.6), pts = [];
    for (let x = px - 110; x <= px; x += 3) pts.push([x, y + 12 * Math.sin((x - px) / 8) * Math.exp(-Math.pow((x - px + 55) / 40, 2))]);
    P(pts, K.purple, 3); T('photon E = hf', 120, y - 40, K.purple, 15);
    if (k > 0.62) { const s = (k - 0.62) / 0.38, ex = mx + 30 + s * (w - mx - 60), ey = y - 10 - s * 60; O(ex, ey, 7, K.blue); A(ex, ey, ex + 40, ey - 18, K.blue, 2.5); T('electron', ex, ey - 22, K.blue, 13); }
  };
  /* spectra: an electron drops a level and gives out light */
  D.levels = (w, h, t) => {
    const k = cyc(t, 3), x0 = w * 0.15, x1 = w * 0.6, lv = [0.85, 0.55, 0.35, 0.22, 0.15].map((s) => 20 + s * (h - 40));
    lv.forEach((y, i) => { L(x0, y, x1, y, K.soft, 2); T('n = ' + (i + 1), x0 - 12, y, K.soft, 13, 'right'); });
    const from = 2, to = 1, ey = k < 0.4 ? lv[from] : k < 0.55 ? lv[from] + (lv[to] - lv[from]) * ((k - 0.4) / 0.15) : lv[to];
    O((x0 + x1) / 2, ey, 8, K.blue);
    if (k > 0.5) { const s = (k - 0.5) / 0.5, px = (x0 + x1) / 2 + s * (w - (x0 + x1) / 2 - 20), pts = []; for (let x = px - 60; x <= px; x += 3) pts.push([x, (lv[from] + lv[to]) / 2 + 8 * Math.sin(x / 5)]); P(pts, K.red, 2.5); }
    T('ΔE = hf', w * 0.8, 30, K.yellow, 18);
  };
  /* electric field: lines between charged plates, a charge pushed across */
  D.efield = (w, h, t) => {
    const x0 = w * 0.25, x1 = w * 0.75;
    R(x0 - 12, 30, 12, h - 60, K.red); R(x1, 30, 12, h - 60, K.blue); T('+', x0 - 6, 18, K.red, 18); T('−', x1 + 6, 18, K.blue, 18);
    for (let y = 50; y < h - 40; y += 34) A(x0 + 6, y, x1 - 8, y, K.faint, 2);
    const k = cyc(t, 3), px = x0 + 20 + (x1 - x0 - 50) * k * k; O(px, h / 2, 9, K.yellow); T('+', px, h / 2, '#000', 13);
    T('E = V / d, the same everywhere between the plates', w / 2, h - 12, K.soft, 14);
  };
  /* capacitor: charging and discharging through a resistor */
  D.capacitor = (w, h, t) => {
    const gx = w * 0.12, gy = 30, gw = w * 0.76, gh = h - 80, k = cyc(t, 6);
    axes(gx, gy, gw, gh, 'time', 'V across C');
    const pts = []; for (let i = 0; i <= 120; i++) { const s = i / 120; if (s > k) break; pts.push([gx + s * gw, gy + gh - gh * 0.9 * (s < 0.5 ? 1 - Math.exp(-s * 10) : Math.exp(-(s - 0.5) * 10) * (1 - Math.exp(-5)))]); }
    P(pts, K.teal, 3); T('charging', gx + gw * 0.22, gy + 12, K.teal, 14); T('discharging: Q = Q₀e^(−t/RC)', gx + gw * 0.74, gy + 12, K.orange, 14);
  };
  /* simple harmonic motion: a mass on a spring writing a sine curve */
  D.shm = (w, h, t) => {
    const cx = w * 0.22, cy = h / 2, A0 = h * 0.28, x = A0 * Math.cos(t * 2.2);
    L(cx, 16, cx, cy + x - 26, K.ink, 2); O(cx, cy + x, 20, K.blue);
    const pts = []; for (let i = 0; i <= 120; i++) { const s = i / 120; pts.push([cx + 40 + s * (w * 0.7), cy + A0 * Math.cos(t * 2.2 - s * 8)]); }
    P(pts, K.yellow, 3); L(cx + 26, cy + x, cx + 40, cy + x, K.dim, 1.5, [3, 3]);
    T('a = −ω²x', w * 0.7, 26, K.yellow, 18);
  };
  /* materials: a wire stretching, and stress against strain */
  D.material = (w, h, t) => {
    const k = cyc(t, 6), gx = w * 0.5, gy = 30, gw = w * 0.42, gh = h - 80;
    const wx = w * 0.2, ext = 30 + 80 * k; L(wx, 20, wx, 60 + ext, K.ink, 3); R(wx - 24, 60 + ext, 48, 40, K.orange, null, 0, 6); T('F', wx + 44, 80 + ext, K.orange, 16);
    axes(gx, gy, gw, gh, 'strain', 'stress');
    const pts = []; for (let i = 0; i <= 100; i++) { const s = i / 100; if (s > k) break; const y = s < 0.4 ? s * 2 : 0.8 + 0.2 * Math.sin(((s - 0.4) / 0.6) * 1.4); pts.push([gx + s * gw, gy + gh - y * gh * 0.9]); }
    P(pts, K.yellow, 3); T('gradient = Young modulus', gx + gw * 0.36, gy + gh * 0.55, K.yellow, 13);
  };
  /* vectors: two forces adding tip to tail */
  D.vectors = (w, h, t) => {
    const o = [w * 0.2, h * 0.8], a = [170, -40 - 30 * Math.sin(t)], b = [60 + 20 * Math.cos(t * 0.7), -150];
    A(o[0], o[1], o[0] + a[0], o[1] + a[1], K.blue, 4); A(o[0] + a[0], o[1] + a[1], o[0] + a[0] + b[0], o[1] + a[1] + b[1], K.orange, 4);
    A(o[0], o[1], o[0] + a[0] + b[0], o[1] + a[1] + b[1], K.yellow, 4);
    T('resultant', o[0] + (a[0] + b[0]) * 0.4 - 30, o[1] + (a[1] + b[1]) * 0.5, K.yellow, 15);
    T('add vectors tip to tail', w * 0.72, 40, K.soft, 15);
  };
  /* particles physics: a neutron turning into a proton (β⁻) */
  D.quarks = (w, h, t) => {
    const k = cyc(t, 4), cx = w * 0.35, cy = h / 2;
    O(cx, cy, 60, null, K.soft, 2);
    const q = k < 0.5 ? ['u', 'd', 'd'] : ['u', 'u', 'd'], cols = { u: K.red, d: K.blue };
    q.forEach((f, i) => { const a = (i * TAU) / 3 + t * 0.6, x = cx + 30 * Math.cos(a), y = cy + 30 * Math.sin(a); O(x, y, 16, cols[f]); T(f, x, y, '#000', 16); });
    T(k < 0.5 ? 'neutron (udd)' : 'proton (uud)', cx, cy + 86, K.ink, 15);
    if (k > 0.5) { const s = (k - 0.5) * 2; O(cx + 70 + s * 200, cy - s * 60, 7, K.yellow); T('e⁻', cx + 70 + s * 200, cy - s * 60 - 18, K.yellow, 14); O(cx + 70 + s * 180, cy + s * 50, 4, K.soft); T('ν̄', cx + 70 + s * 180, cy + s * 50 + 16, K.soft, 14); }
  };
  /* resources: wind turbine, solar panel, power station */
  D.resources = (w, h, t) => {
    const gy = h * 0.82; L(10, gy, w - 10, gy, K.dim, 2);
    const tx = w * 0.22; L(tx, gy, tx, gy - 140, K.soft, 4); for (let i = 0; i < 3; i++) { const a = t * 2 + (i * TAU) / 3; L(tx, gy - 140, tx + 70 * Math.cos(a), gy - 140 + 70 * Math.sin(a), K.ink, 5); }
    O(w * 0.55, 60, 26, K.yellow); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8 + t * 0.3; L(w * 0.55 + 34 * Math.cos(a), 60 + 34 * Math.sin(a), w * 0.55 + 46 * Math.cos(a), 60 + 46 * Math.sin(a), K.yellow, 2); }
    c.save(); c.translate(w * 0.55, gy - 30); c.rotate(-0.3); R(-50, -20, 100, 40, '#1d3a7a', K.blue, 2); c.restore();
    R(w * 0.78, gy - 90, 70, 90, K.panel, K.soft, 2); for (let i = 0; i < 4; i++) O(w * 0.78 + 20 + i * 6, gy - 110 - i * 14 - ((t * 20) % 14), 8 + i * 2, 'rgba(238,240,255,.18)');
    T('every resource ends in the same place: heating the surroundings', w / 2, h - 12, K.soft, 13);
  };
  /* earth: day, night and seasons from a tilted spinning Earth */
  D.earth = (w, h, t) => {
    sky(w, h, t);
    const cx = w * 0.55, cy = h / 2, r = h * 0.3;
    O(w * 0.08, cy, 40, K.yellow);
    for (let i = 0; i < 4; i++) A(w * 0.15, cy - 60 + i * 40, cx - r - 10, cy - 60 + i * 40, 'rgba(255,211,107,.5)', 2);
    O(cx, cy, r, '#1d3a7a'); c.save(); c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2); c.lineTo(cx, cy - r); c.fillStyle = 'rgba(0,0,0,.5)'; c.fill(); c.restore();
    c.save(); c.translate(cx, cy); c.rotate(0.41); L(0, -r - 24, 0, r + 24, K.soft, 2, [4, 4]); const m = (t * 0.6) % TAU; O(r * 0.8 * Math.sin(m), -r * 0.3, 6, Math.cos(m) > 0 ? K.green : 'rgba(134,227,182,.35)'); c.restore();
    T('the side facing the Sun has day', cx, h - 16, K.soft, 14);
  };
  /* measurement: a micrometer-style reading on a ruler */
  D.measure = (w, h, t) => {
    const y = h * 0.55, x0 = w * 0.08, x1 = w * 0.92; R(x0, y - 30, x1 - x0, 50, '#1b2154', K.soft, 1.5, 6);
    for (let i = 0; i <= 100; i++) { const x = x0 + 10 + i * (x1 - x0 - 20) / 100; L(x, y - 30, x, y - 30 + (i % 10 ? (i % 5 ? 10 : 16) : 24), K.ink, 1.2); if (i % 10 === 0) T(String(i / 10), x, y + 6, K.soft, 12); }
    const s = 0.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * 0.6)), xs = x0 + 10 + s * (x1 - x0 - 20);
    R(x0 + 10, y - 80, xs - x0 - 10, 30, K.orange, null, 0, 4); L(xs, y - 90, xs, y - 20, K.yellow, 2);
    T('reading: ' + (s * 10).toFixed(1) + ' cm  (± 0.1 cm)', w / 2, 34, K.yellow, 16);
  };
  /* medical: an ultrasound pulse reflecting at a boundary */
  D.ultra = (w, h, t) => {
    const k = cyc(t, 3), bx = w * 0.6, y = h / 2; R(bx, 20, w - bx - 20, h - 40, 'rgba(255,143,138,.15)', K.red, 2); T('tissue boundary', bx + (w - bx - 20) / 2, 36, K.red, 13);
    R(30, y - 30, 40, 60, K.soft, null, 0, 6); T('probe', 50, y + 46, K.soft, 13);
    const px = k < 0.5 ? 70 + (bx - 70) * k * 2 : bx - (bx - 70) * (k - 0.5) * 2, pts = [];
    for (let x = -30; x <= 30; x += 2) pts.push([px + x, y + 14 * Math.sin(x / 3) * Math.exp(-(x * x) / 300)]);
    P(pts, k < 0.5 ? K.teal : K.yellow, 3); T('the echo time gives the depth', w / 2, h - 10, K.soft, 14);
  };

  const MAP = {
    'gcse-measurement': 'measure', 'gcse-suvat': 'motion', 'gcse-mass-weight': 'forces', 'gcse-forces': 'spring', 'gcse-moments': 'moments', 'gcse-newton': 'forces',
    'gcse-energy': 'energy', 'gcse-work-power': 'energy', 'gcse-resources': 'resources', 'gcse-pressure': 'pressure', 'gcse-particles': 'gas', 'gcse-expansion': 'heat',
    'gcse-shc': 'thermo', 'gcse-heat-transfer': 'heat', 'gcse-waves': 'wave', 'gcse-reflection-refraction': 'refract', 'gcse-lenses': 'lens', 'gcse-em-spectrum': 'wave',
    'gcse-sound': 'doppler', 'gcse-magnetism': 'coil', 'gcse-static': 'efield', 'gcse-current-pd': 'circuit', 'gcse-circuits': 'circuit', 'gcse-power-cost': 'circuit',
    'gcse-series-parallel': 'circuit', 'gcse-safety': 'circuit', 'gcse-electromagnets': 'magnet', 'gcse-motor': 'coil', 'gcse-induction': 'coil', 'gcse-transformer': 'coil',
    'gcse-atom': 'atom', 'gcse-radiation': 'decay', 'gcse-radioactivity': 'decay', 'gcse-earth-moon': 'earth', 'gcse-solar-system': 'orbit', 'gcse-stars': 'star', 'gcse-orbits': 'cosmos',
    'al-units': 'vectors', 'al-kinematics': 'motion', 'al-projectile': 'projectile', 'al-dynamics': 'forces', 'al-momentum': 'forces', 'al-equilibrium': 'moments', 'al-fluids': 'pressure',
    'al-energy': 'energy', 'al-materials': 'material', 'al-waves': 'wave', 'al-doppler': 'doppler', 'al-polarisation': 'wave', 'al-stationary': 'wave', 'al-interference': 'interf',
    'al-current': 'circuit', 'al-resistivity': 'circuit', 'al-dc-circuits': 'circuit', 'al-potential-divider': 'circuit', 'al-particles': 'quarks', 'al-circular': 'circle',
    'al-gravfields': 'orbit', 'al-temperature': 'thermo', 'al-ideal-gas': 'gas', 'al-thermodynamics': 'gas', 'al-shm': 'shm', 'al-damping': 'shm', 'al-efields': 'efield',
    'al-capacitors': 'capacitor', 'al-bfields': 'magnet', 'al-induction': 'coil', 'al-ac': 'coil', 'al-photons': 'photon', 'al-photoelectric': 'photon', 'al-spectra': 'levels',
    'al-nuclear': 'atom', 'al-decay': 'decay', 'al-medical': 'ultra', 'al-astro': 'star', 'al-cosmology': 'cosmos',
    'oly-dimensions': 'measure', 'oly-frames': 'vectors', 'oly-collisions': 'forces', 'oly-rotation': 'circle', 'oly-oscillations': 'shm', 'oly-orbits': 'orbit',
    'oly-fluids': 'pressure', 'oly-thermo': 'gas', 'oly-kinetic': 'heat', 'oly-electrostatics': 'efield', 'oly-circuits': 'circuit', 'oly-magnetism': 'magnet',
    'oly-waves': 'wave', 'oly-optics': 'refract', 'oly-relativity': 'cosmos', 'oly-quantum': 'photon'
  };
  // a second diagram per topic, so long videos change picture
  const ALT = { motion: 'vectors', forces: 'vectors', spring: 'forces', energy: 'motion', gas: 'heat', heat: 'thermo', thermo: 'gas', wave: 'interf', refract: 'lens', lens: 'refract', doppler: 'wave',
    circuit: 'efield', magnet: 'coil', coil: 'magnet', atom: 'decay', decay: 'atom', orbit: 'circle', circle: 'orbit', cosmos: 'star', star: 'cosmos', photon: 'levels', levels: 'photon', efield: 'circuit',
    capacitor: 'circuit', shm: 'spring', material: 'spring', vectors: 'projectile', projectile: 'vectors', moments: 'forces', pressure: 'gas', interf: 'wave', quarks: 'atom', resources: 'energy', earth: 'orbit', measure: 'vectors', ultra: 'wave' };

  PB.art = {
    K, names: Object.keys(D),
    forTopic: (id) => MAP[id] || 'wave',
    alt: (name) => ALT[name] || name,
    paint(name, ctx, w, h, t, o) { const f = D[name] || D.wave; c = ctx; ctx.save(); try { f(w, h, t, o); } finally { ctx.restore(); } }
  };
})();
