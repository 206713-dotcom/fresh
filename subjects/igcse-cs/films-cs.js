/* IGCSE Computer Science (Cambridge 0478): short narrated films. They plug into chemistry's film engine
   (../chemistry/js/films.js, which must load first) and use its drawing kit and player. Every frame is a pure
   function of the time, so a film can be scrubbed; static data is worked out once, next to each film. */
(function () {
  'use strict';
  const Fm = window.Films;
  if (!Fm || !Fm.kit || !Fm._F) return;
  const F = Fm._F, K = Fm.kit;
  const { atom, txt, line, ring, curve, C, TAU, ez, sg, lerp, cl, rnd } = K;
  const PI = Math.PI, MONO = '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace', CW = 0.6;
  const RED = '#ff6b6b', PUR = '#c792ff', DIM = 'rgba(160,190,230,.35)', FAINT = 'rgba(160,190,230,.15)', PANE = 'rgba(120,170,255,.07)', DEEP = 'rgba(6,20,42,.82)', WIRE = 'rgba(160,190,230,.42)';
  const PT = { x: 0, y: 0 };
  const NUM = []; for (let i = 0; i <= 300; i++) NUM.push(String(i));

  /* ---------- drawing helpers ---------- */
  function mono(g, s, x, y, px = 22, col = C.ink, al = 'center', a = 1, wt = 500) {
    if (a <= 0.01) return; g.save(); g.globalAlpha = cl(a); g.fillStyle = col; g.font = `${wt} ${px}px ${MONO}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore();
  }
  function rr(g, x, y, w, h, r, fill, stroke, a = 1, lw = 2) {
    if (a <= 0.01 || w <= 0 || h <= 0) return; r = Math.min(r, w / 2, h / 2);
    g.save(); g.globalAlpha = cl(a); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } g.restore();
  }
  function dot(g, x, y, r, col, a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha = cl(a); g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
  function glow(g, x, y, r, col, a = 1) {   // col must be a #rrggbb colour
    if (a <= 0.01) return; g.save(); g.globalAlpha = cl(a); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col + '66'); gr.addColorStop(1, col + '00'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore();
  }
  function poly(g, p, col = DIM, w = 2, a = 1, dash) {
    if (a <= 0.01) return; g.save(); g.globalAlpha = cl(a); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; if (dash) g.setLineDash(dash);
    g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); g.restore();
  }
  function along(p, k) {   // point a fraction k of the way along polyline p (flat [x,y,x,y...]); returns the shared PT
    let L = 0; for (let i = 2; i < p.length; i += 2) L += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]);
    let d = cl(k) * L;
    for (let i = 2; i < p.length; i += 2) { const s = Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); if (d <= s || i === p.length - 2) { const f = s ? cl(d / s) : 1; PT.x = lerp(p[i - 2], p[i], f); PT.y = lerp(p[i - 1], p[i + 1], f); return PT; } d -= s; }
    PT.x = p[0]; PT.y = p[1]; return PT;
  }
  function arrowK(g, x1, y1, x2, y2, k, col = C.e, a = 1, w = 2.5) { if (k <= 0.02) return; K.arrow(g, x1, y1, lerp(x1, x2, k), lerp(y1, y2, k), col, a, w); }
  const head = (g, s, col = C.ink, a = 1) => txt(g, s, 480, 52, 32, col, 'center', a, 300);
  const note = (g, s, y, a = 1, col = C.dim, px = 19) => txt(g, s, 480, y, px, col, 'center', a);
  function chip(g, s, x, y, col = C.e, a = 1, px = 16, fill = DEEP) {
    if (a <= 0.01) return; const w = s.length * px * CW + 24, h = px + 16; rr(g, x - w / 2, y - h / 2, w, h, h / 2, fill, col, a, 2); mono(g, s, x, y + 1, px, col, 'center', a, 600);
  }
  const tok = (g, s, p, k, col = C.e, px = 15) => { if (k <= 0 || k >= 1) return; const q = along(p, k); chip(g, s, q.x, q.y, col, 1, px); };
  function tick(g, x, y, s, col = C.P, a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha = cl(a); g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - s, y); g.lineTo(x - s * 0.3, y + s * 0.7); g.lineTo(x + s, y - s * 0.7); g.stroke(); g.restore(); }
  function cross(g, x, y, s, col = RED, a = 1) { line(g, x - s, y - s, x + s, y + s, col, 4, a); line(g, x + s, y - s, x - s, y + s, col, 4, a); }

  /* icons */
  function screen(g, x, y, w, h, col = C.A, a = 1) { rr(g, x - w / 2, y - h / 2, w, h, 8, 'rgba(78,163,255,.12)', col, a, 2.5); line(g, x, y + h / 2, x, y + h / 2 + 12, col, 3, a); line(g, x - 22, y + h / 2 + 13, x + 22, y + h / 2 + 13, col, 3, a); }
  function server(g, x, y, col = C.A, a = 1, hot = 0) {
    glow(g, x, y, 70, col, hot * a);
    for (let i = 0; i < 3; i++) { const yy = y - 40 + i * 28; rr(g, x - 36, yy, 72, 24, 5, 'rgba(78,163,255,.12)', col, a, 2); line(g, x - 26, yy + 12, x + 8, yy + 12, col, 2, a * 0.6); dot(g, x + 24, yy + 12, 3.5, C.P, a); }
  }
  function router(g, x, y, a = 1, hot = 0) {
    glow(g, x, y, 44, C.A, (0.25 + hot) * a); dot(g, x, y, 20, '#0b2446', a); ring(g, x, y, 20, C.A, a, 2.5);
    line(g, x - 10, y - 4, x + 10, y - 4, C.ink, 2, a); line(g, x - 10, y + 4, x + 10, y + 4, C.ink, 2, a); dot(g, x + 10, y - 4, 2.5, C.ink, a); dot(g, x - 10, y + 4, 2.5, C.ink, a);
  }
  function person(g, x, y, col, a = 1) { if (a <= 0.01) return; dot(g, x, y - 28, 14, col, a); g.save(); g.globalAlpha = cl(a); g.fillStyle = col; g.beginPath(); g.arc(x, y + 22, 27, PI, 0); g.closePath(); g.fill(); g.restore(); }
  function keyI(g, x, y, col, a = 1, s = 1) { if (a <= 0.01) return; ring(g, x - 14 * s, y, 9 * s, col, a, 4 * s); line(g, x - 5 * s, y, x + 24 * s, y, col, 4 * s, a); line(g, x + 15 * s, y, x + 15 * s, y + 8 * s, col, 4 * s, a); line(g, x + 23 * s, y, x + 23 * s, y + 6 * s, col, 4 * s, a); }
  function lock(g, x, y, k, col, a = 1) {   // k: 0 open, 1 shut
    if (a <= 0.01) return; const lift = (1 - ez(k)) * 10;
    g.save(); g.globalAlpha = cl(a); g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 10, y - 2); g.lineTo(x - 10, y - 10 - lift); g.arc(x, y - 10 - lift, 10, PI, 0); g.lineTo(x + 10, y - 2 - lift); g.stroke(); g.restore();
    rr(g, x - 16, y - 4, 32, 26, 5, col, null, a); dot(g, x, y + 8, 3.5, '#0b2244', a);
  }
  function doc(g, x, y, w, h, col = C.ink, a = 1) {
    if (a <= 0.01) return; const f = Math.min(w, h) * 0.25;
    g.save(); g.globalAlpha = cl(a); g.beginPath(); g.moveTo(x - w / 2, y - h / 2); g.lineTo(x + w / 2 - f, y - h / 2); g.lineTo(x + w / 2, y - h / 2 + f); g.lineTo(x + w / 2, y + h / 2); g.lineTo(x - w / 2, y + h / 2); g.closePath();
    g.fillStyle = 'rgba(234,242,255,.1)'; g.fill(); g.strokeStyle = col; g.lineWidth = 2.5; g.lineJoin = 'round'; g.stroke(); g.restore();
    for (let i = 0; i < 4; i++) line(g, x - w * 0.3, y - h * 0.12 + i * h * 0.15, x + w * (i === 3 ? 0.05 : 0.3), y - h * 0.12 + i * h * 0.15, col, 2, a * 0.5);
  }
  function chipI(g, x, y, s, a = 1, hot = 0) {   // a microprocessor
    glow(g, x, y, s * 1.1, C.e, hot * a);
    for (let i = 0; i < 6; i++) { const o = -s / 2 + s * (i + 0.5) / 6; line(g, x + o, y - s / 2 - 12, x + o, y - s / 2, DIM, 3, a); line(g, x + o, y + s / 2, x + o, y + s / 2 + 12, DIM, 3, a); line(g, x - s / 2 - 12, y + o, x - s / 2, y + o, DIM, 3, a); line(g, x + s / 2, y + o, x + s / 2 + 12, y + o, DIM, 3, a); }
    rr(g, x - s / 2, y - s / 2, s, s, 10, '#12305a', C.e, a, 2.5);
  }
  function thermo(g, x, y, lvl, a = 1) { rr(g, x - 8, y - 78, 16, 80, 8, 'rgba(0,0,0,.35)', C.ink, a, 1.5); rr(g, x - 4, y - 8 - 64 * cl(lvl), 8, 64 * cl(lvl) + 8, 4, RED, null, a); dot(g, x, y + 8, 13, RED, a); }
  function heaterI(g, x, y, on, a = 1, T = 0) {
    glow(g, x, y, 90, C.B, on * a);
    rr(g, x - 50, y - 26, 100, 52, 8, on > 0.5 ? 'rgba(255,154,60,.3)' : PANE, on > 0.5 ? C.B : DIM, a, 2);
    for (let i = 0; i < 5; i++) line(g, x - 32 + i * 16, y - 14, x - 32 + i * 16, y + 14, on > 0.5 ? '#ffc58a' : DIM, 3, a);
    for (let i = 0; i < 3; i++) { const xx = x - 24 + i * 24; poly(g, [xx, y - 34, xx + 6 * Math.sin(T * 6 + i), y - 46, xx, y - 58, xx + 6 * Math.sin(T * 6 + i + 1), y - 70], C.B, 2.5, on * a); }
  }

  /* code: pseudocode and SQL, coloured token by token */
  const KW = /^(FOR|TO|NEXT|STEP|OUTPUT|INPUT|WHILE|DO|ENDWHILE|REPEAT|UNTIL|IF|THEN|ELSE|ENDIF|AND|OR|NOT|TRUE|FALSE|SELECT|FROM|WHERE|ORDER|BY|DESC|ASC|COUNT|SUM)$/;
  function prep(lines) {
    return lines.map(s => { const out = []; let o = 0; (s.match(/\s+|[A-Za-z_][A-Za-z_0-9]*|\d+|"[^"]*"|<>|<=|>=|./g) || []).forEach(w => {
      const col = /^\s/.test(w) ? null : KW.test(w) ? '#7cc0ff' : /^\d/.test(w) ? '#ffb46b' : /^"/.test(w) ? '#8ee08e' : /^(←|<|>|=|<>|<=|>=|\*|\+|-)$/.test(w) ? C.e : C.ink;
      if (col) out.push([w, o, col]); o += w.length; }); return out; });
  }
  function code(g, P, x, y, px, lh, w, a = 1, hi = -1, hiA = 1) {
    if (hi >= 0 && hiA > 0.01) { const yy = y + hi * lh; rr(g, x - 16, yy - lh / 2 + 2, w, lh - 4, 6, 'rgba(255,216,74,.13)', null, a * hiA); line(g, x - 16, yy - lh / 2 + 6, x - 16, yy + lh / 2 - 6, C.e, 3, a * hiA); }
    for (let i = 0; i < P.length; i++) { const ln = P[i]; for (let j = 0; j < ln.length; j++) mono(g, ln[j][0], x + ln[j][1] * px * CW, y + i * lh, px, ln[j][2], 'left', a, 500); }
  }
  function ttab(g, x, y, heads, rows, hi, a = 1, cw = 52, rh = 34, px = 20) {   // truth table / trace table; x = left edge, y = header centre
    const w = heads.length * cw;
    rr(g, x, y - rh / 2, w, rh * (rows.length + 1), 10, PANE, DIM, a, 1.5); line(g, x, y + rh / 2, x + w, y + rh / 2, DIM, 1.5, a);
    if (hi >= 0 && hi < rows.length) rr(g, x + 3, y + rh / 2 + hi * rh + 2, w - 6, rh - 4, 6, 'rgba(255,216,74,.18)', C.e, a, 1.5);
    for (let c = 0; c < heads.length; c++) { const last = c === heads.length - 1; txt(g, heads[c], x + cw * (c + 0.5), y, px - 3, last ? C.e : C.dim, 'center', a, 600); for (let r = 0; r < rows.length; r++) mono(g, NUM[rows[r][c]] || String(rows[r][c]), x + cw * (c + 0.5), y + (r + 1) * rh, px, r === hi ? (last ? C.e : C.ink) : last ? 'rgba(255,216,74,.7)' : C.dim, 'center', a, 600); }
  }

  /* ================= 1.1 Binary ================= */
  const PV = [128, 64, 32, 16, 8, 4, 2, 1], B77 = [0, 1, 0, 0, 1, 1, 0, 1];
  const S77 = [[1, 0.06, '77 − 64 = 13'], [4, 0.28, '13 − 8 = 5'], [5, 0.5, '5 − 4 = 1'], [7, 0.72, '1 − 1 = 0']];
  const bX = i => 480 + (i - 3.5) * 100;
  function bitCell(g, i, on, a = 1, pv = 0, pvCol = C.e, hi = null) {
    if (a <= 0.01) return; const x = bX(i), y = 226, k = ez(on), lit = k > 0.5;
    glow(g, x, y + 56, 74, C.A, 0.5 * k * a);
    rr(g, x - 40, y, 80, 114, 14, lit ? 'rgba(78,163,255,.2)' : PANE, hi || (lit ? C.A : DIM), a, hi ? 3 : 2);
    rr(g, x - 13, y + 14, 26, 50, 13, 'rgba(0,0,0,.3)', DIM, a, 1.5);
    atom(g, x, lerp(y + 51, y + 27, k), 10, lit ? C.A : '#5d6f88', '', a);
    mono(g, lit ? '1' : '0', x, y + 90, 30, lit ? C.ink : C.dim, 'center', a, 600);
    if (pv > 0.01) mono(g, NUM[PV[i]], x, y - 26, 22, pvCol, 'center', a * pv, 600);
  }
  F['cs-binary'] = { title: 'Binary', scenes: [
    [7, 'Computers store all data in binary. Each bit is either 0 or 1, like a switch that is off or on.', (g, u, t) => {
      head(g, 'bits');
      const ph = t * 1.3, n = Math.floor(ph), f = sg(ph - n, 0, 0.3);
      for (let i = 0; i < 8; i++) bitCell(g, i, lerp(rnd(i * 7 + n) > 0.5 ? 1 : 0, rnd(i * 7 + n + 1) > 0.5 ? 1 : 0, f), sg(u, i * 0.04, i * 0.04 + 0.2));
      txt(g, '0 = off', 390, 410, 24, C.dim, 'center', sg(u, 0.35, 0.55)); txt(g, '1 = on', 570, 410, 24, C.A, 'center', sg(u, 0.45, 0.65));
    }],
    [7, 'Eight bits make one byte. Each column has a place value, doubling from right to left: 1, 2, 4, 8, 16, 32, 64 and 128.', (g, u) => {
      head(g, 'place values');
      for (let i = 0; i < 8; i++) { const s = (7 - i) * 0.08, a = sg(u, s, s + 0.14); bitCell(g, i, 0, 1, a); if (i < 7) txt(g, '×2', bX(i) + 50, 200, 14, C.dim, 'center', a * 0.8); }
      const b = sg(u, 0.68, 0.82); line(g, bX(0) - 40, 374, bX(7) + 40, 374, C.dim, 2, b); line(g, bX(0) - 40, 364, bX(0) - 40, 374, C.dim, 2, b); line(g, bX(7) + 40, 364, bX(7) + 40, 374, C.dim, 2, b);
      txt(g, '8 bits = 1 byte', 480, 404, 24, C.ink, 'center', sg(u, 0.7, 0.85));
      note(g, 'each place value is double the one to its right', 446, sg(u, 0.8, 0.95));
    }],
    [9, 'To convert 77, work from the left. 64 fits, leaving 13; then 8 fits, leaving 5; then 4, leaving 1; then 1, leaving 0.', (g, u) => {
      head(g, 'denary 77 to binary');
      for (let i = 0; i < 8; i++) { let on = 0, hi = null; for (let s = 0; s < 4; s++) if (S77[s][0] === i) { on = sg(u, S77[s][1], S77[s][1] + 0.1); if (u > S77[s][1] - 0.04 && u < S77[s][1] + 0.2) hi = C.e; } bitCell(g, i, on, 1, 1, on > 0.5 ? C.e : C.dim, hi); }
      for (let k = 0; k < 4; k++) mono(g, S77[k][2], 165 + k * 210, 410, 22, k === 3 ? C.P : C.ink, 'center', sg(u, S77[k][1] + 0.04, S77[k][1] + 0.14));
      note(g, 'nothing left over, so the conversion is done', 458, sg(u, 0.86, 0.96), C.P);
    }],
    [7, 'So 77 in binary has a 1 in the 64, 8, 4 and 1 columns, because 64 + 8 + 4 + 1 = 77. Every other column holds a 0.', (g, u) => {
      head(g, 'the answer');
      const z = sg(u, 0.5, 0.65);
      for (let i = 0; i < 8; i++) bitCell(g, i, B77[i], 1, 1, B77[i] ? C.e : C.dim, !B77[i] && z > 0.5 ? C.B : null);
      mono(g, '64 + 8 + 4 + 1 = 77', 480, 400, 26, C.ink, 'center', sg(u, 0.05, 0.25));
      const a = sg(u, 0.28, 0.45), x0 = 480 - 13 * 44 * CW / 2;
      mono(g, '77 = ', x0, 458, 44, C.e, 'left', a, 600); mono(g, '01001101', x0 + 5 * 44 * CW, 458, 44, C.A, 'left', a, 700);
    }],
    [8, 'One byte has 256 different patterns, so it can hold the denary values 0 to 255. All zeros is 0, and all ones is 255.', (g, u) => {
      head(g, '0 to 255');
      const v = Math.round(lerp(0, 255, sg(u, 0.12, 0.82)));
      for (let i = 0; i < 8; i++) bitCell(g, i, (v >> (7 - i)) & 1, 1, 1, C.dim);
      txt(g, 'denary', 480, 386, 16, C.dim); mono(g, NUM[v], 480, 428, 50, v === 255 ? C.P : C.e, 'center', 1, 600);
      note(g, '2⁸ = 256 different values', 478, sg(u, 0.84, 0.96), C.ink);
    }],
  ] };

  /* ================= 1.1 Hexadecimal ================= */
  const HEXD = '0123456789ABCDEF';
  const hX = i => 480 + (i % 8 - 3.5) * 96, hY = i => (i < 8 ? 178 : 318);
  const nX = (i, s) => 480 + (i - 3.5) * 74 + (i < 4 ? -1 : 1) * 44 * s;
  const NIB_L = 480 - 2 * 74 - 44, NIB_R = 480 + 2 * 74 + 44;
  function nibs(g, s, a = 1) {
    for (let i = 0; i < 8; i++) { const x = nX(i, s), on = B77[i]; rr(g, x - 30, 200, 60, 76, 10, on ? 'rgba(78,163,255,.18)' : PANE, on ? C.A : DIM, a, 2); mono(g, on ? '1' : '0', x, 239, 32, on ? C.ink : C.dim, 'center', a, 600); }
  }
  F['cs-hex'] = { title: 'Hexadecimal', scenes: [
    [8, 'Hexadecimal is base 16. It uses the digits 0 to 9 and then the letters A to F, which stand for the denary values 10 to 15.', (g, u) => {
      head(g, 'hexadecimal');
      const hl = sg(u, 0.62, 0.8);
      for (let i = 0; i < 16; i++) {
        const a = sg(u, i * 0.035, i * 0.035 + 0.15), L = i >= 10, on = L && hl > 0.3;
        rr(g, hX(i) - 36, hY(i) - 50, 72, 100, 12, on ? 'rgba(255,154,60,.16)' : PANE, on ? C.B : DIM, a, 2);
        mono(g, HEXD[i], hX(i), hY(i) - 12, 38, on ? C.B : C.ink, 'center', a, 600);
        txt(g, NUM[i], hX(i), hY(i) + 30, 16, on ? C.B : C.dim, 'center', a * (L ? 0.5 + 0.5 * hl : 0.8));
      }
      note(g, 'hex digit (top)   ·   denary value (bottom)', 412, sg(u, 0.45, 0.6));
      note(g, 'A = 10   B = 11   C = 12   D = 13   E = 14   F = 15', 452, hl, C.B, 20);
    }],
    [7, 'Each hex digit stands for exactly four bits, called a nibble. To convert a byte to hex, split it into two nibbles.', (g, u) => {
      head(g, 'nibbles');
      nibs(g, sg(u, 0.22, 0.55));
      const b = sg(u, 0.58, 0.75);
      [NIB_L, NIB_R].forEach(cx => { line(g, cx - 140, 300, cx + 140, 300, C.e, 2, b); line(g, cx - 140, 292, cx - 140, 300, C.e, 2, b); line(g, cx + 140, 292, cx + 140, 300, C.e, 2, b); txt(g, 'nibble', cx, 326, 20, C.e, 'center', b); });
      note(g, '4 bits = 1 nibble = 1 hex digit', 420, sg(u, 0.72, 0.88), C.ink, 22);
    }],
    [9, 'Convert each nibble on its own, using the place values 8, 4, 2 and 1. The left nibble is 4, and the right nibble is 8 + 4 + 1 = 13, which is D.', (g, u) => {
      head(g, 'binary to hex');
      nibs(g, 1);
      for (let i = 0; i < 8; i++) mono(g, NUM[[8, 4, 2, 1][i % 4]], nX(i, 1), 178, 18, C.e, 'center', sg(u, 0.03, 0.16), 600);
      const m = sg(u, 0.74, 0.92);
      mono(g, '4', lerp(NIB_L, 462, m), lerp(340, 446, m), lerp(40, 56, m), C.A, 'center', sg(u, 0.18, 0.3), 700);
      mono(g, '8 + 4 + 1 = 13', NIB_R, 322, 20, C.ink, 'center', sg(u, 0.36, 0.5) * (1 - m));
      mono(g, 'D', lerp(NIB_R, 498, m), lerp(366, 446, m), lerp(40, 56, m), C.B, 'center', sg(u, 0.52, 0.64), 700);
      txt(g, '= 13', NIB_R + 46, 368, 18, C.dim, 'left', sg(u, 0.52, 0.64) * (1 - m));
    }],
    [7, 'So this byte is 4D in hex. To check, the hex place values are 16 and 1, so 4D is 4 × 16 + 13 = 77.', (g, u) => {
      head(g, 'check: 4D = 77');
      mono(g, '16', 400, 132, 22, C.e, 'center', 1, 600); mono(g, '1', 560, 132, 22, C.e, 'center', 1, 600);
      rr(g, 350, 160, 100, 100, 14, PANE, C.A, 1, 2); rr(g, 510, 160, 100, 100, 14, PANE, C.B, 1, 2);
      mono(g, '4', 400, 212, 56, C.A, 'center', 1, 700); mono(g, 'D', 560, 212, 56, C.B, 'center', 1, 700);
      mono(g, '4 × 16 = 64', 400, 296, 20, C.ink, 'center', sg(u, 0.1, 0.25)); mono(g, 'D = 13', 560, 296, 20, C.ink, 'center', sg(u, 0.22, 0.36));
      mono(g, '64 + 13 = 77', 480, 352, 30, C.P, 'center', sg(u, 0.36, 0.52), 600);
      const c = k => sg(u, 0.62 + k * 0.08, 0.76 + k * 0.08);
      chip(g, 'binary 01001101', 250, 436, C.A, c(0), 17); chip(g, 'hex 4D', 480, 436, C.B, c(1), 17); chip(g, 'denary 77', 680, 436, C.e, c(2), 17);
      txt(g, '=', 380, 436, 22, C.dim, 'center', c(1)); txt(g, '=', 582, 436, 22, C.dim, 'center', c(2));
    }],
    [8, 'Hex is used because it is shorter and easier for people to read than binary, so mistakes are less likely. Examples include colour codes, MAC addresses and error codes.', (g, u) => {
      head(g, 'where hex is used');
      const xs = [180, 480, 780];
      for (let k = 0; k < 3; k++) {
        const a = sg(u, 0.08 + k * 0.14, 0.26 + k * 0.14), x = xs[k], y = 128 + (1 - a) * 30;
        rr(g, x - 130, y, 260, 240, 16, PANE, DIM, a, 2);
        txt(g, ['colour code', 'MAC address', 'error code'][k], x, y + 30, 21, C.ink, 'center', a, 500);
        if (k === 0) { rr(g, x - 54, y + 62, 108, 64, 10, '#4DA3FF', C.ink, a, 1.5); mono(g, '#4DA3FF', x, y + 160, 24, C.A, 'center', a, 600); txt(g, 'red 4D · green A3 · blue FF', x, y + 200, 14, C.dim, 'center', a); }
        if (k === 1) { rr(g, x - 64, y + 66, 128, 54, 6, 'rgba(123,224,123,.14)', C.P, a, 2); for (let p = 0; p < 9; p++) line(g, x - 52 + p * 13, y + 120, x - 52 + p * 13, y + 130, '#e6c36a', 4, a); rr(g, x - 20, y + 78, 40, 30, 4, '#12305a', C.P, a, 1.5); mono(g, '00:1A:2B:3C:4D:5E', x, y + 160, 17, C.P, 'center', a, 600); txt(g, 'identifies a network device', x, y + 200, 14, C.dim, 'center', a); }
        if (k === 2) { g.save(); g.globalAlpha = cl(a); g.beginPath(); g.moveTo(x, y + 62); g.lineTo(x + 38, y + 126); g.lineTo(x - 38, y + 126); g.closePath(); g.strokeStyle = C.B; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(); g.restore(); txt(g, '!', x, y + 104, 30, C.B, 'center', a, 600); mono(g, '0x80070057', x, y + 160, 22, C.B, 'center', a, 600); txt(g, 'shows which fault happened', x, y + 200, 14, C.dim, 'center', a); }
      }
      note(g, '2 hex digits = 1 byte, much shorter than 8 bits', 430, sg(u, 0.7, 0.86), C.ink);
    }],
  ] };

  /* ================= 2.1 Packet switching ================= */
  const NN = { A: [90, 290], B: [870, 290], r1: [255, 170], r2: [255, 410], r3: [480, 118], r4: [480, 290], r5: [480, 446], r6: [705, 170], r7: [705, 410] };
  const LINKS = [['A', 'r1'], ['A', 'r2'], ['r1', 'r2'], ['r1', 'r3'], ['r1', 'r4'], ['r2', 'r4'], ['r2', 'r5'], ['r3', 'r6'], ['r3', 'r4'], ['r4', 'r5'], ['r4', 'r6'], ['r4', 'r7'], ['r5', 'r7'], ['r6', 'r7'], ['r6', 'B'], ['r7', 'B']].map(([a, b]) => [NN[a][0], NN[a][1], NN[b][0], NN[b][1]]);
  const SLOT = [1, 3, 0, 2];   // packet 3 arrives first, then 1, 4, 2
  const ROUTES = [['A', 'r1', 'r3', 'r6', 'B'], ['A', 'r2', 'r5', 'r7', 'B'], ['A', 'r1', 'r4', 'r7', 'B'], ['A', 'r2', 'r4', 'r6', 'B']].map((r, n) => r.flatMap(k => NN[k]).concat([764 + SLOT[n] * 50, 470]));
  const POS = new Float64Array(8);
  const routerHot = (x, y) => { let h = 0; for (let n = 0; n < 4; n++) h = Math.max(h, 1 - Math.hypot(POS[n * 2] - x, POS[n * 2 + 1] - y) / 40); return cl(h) * 0.6; };
  const PWIN = [[0, 0.55], [0.08, 0.86], [0.16, 0.47], [0.24, 0.7]];
  const PCOL = [C.A, C.B, C.P, PUR];
  const ROUT = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7'].map(k => NN[k]);
  function pkt(g, x, y, n, a = 1, s = 1) { const w = 44 * s, h = 26 * s; rr(g, x - w / 2, y - h / 2, w, h, 5 * s, DEEP, PCOL[n], a, 2); rr(g, x - w / 2 + 3, y - h / 2 + 3, 6 * s, h - 6, 2, C.A, null, a * 0.8); rr(g, x + w / 2 - 3 - 4 * s, y - h / 2 + 3, 4 * s, h - 6, 2, C.P, null, a * 0.8); mono(g, NUM[n + 1], x, y + 1, 14 * s, PCOL[n], 'center', a, 700); }
  function network(g, a = 1, hot) {
    for (let i = 0; i < LINKS.length; i++) { const l = LINKS[i]; line(g, l[0], l[1], l[2], l[3], DIM, 2, a); }
    for (let i = 0; i < ROUT.length; i++) router(g, ROUT[i][0], ROUT[i][1], a, hot ? hot(ROUT[i][0], ROUT[i][1]) : 0);
    screen(g, 90, 280, 92, 62, C.A, a); screen(g, 870, 280, 92, 62, C.P, a);
    txt(g, 'sender', 90, 346, 17, C.dim, 'center', a); txt(g, 'receiver', 870, 346, 17, C.dim, 'center', a);
  }
  const PK = { x0: 110, x1: 430, x2: 740, x3: 850, y: 150, h: 78 };
  function packetDiagram(g, aH, aP, aT) {
    const y = PK.y, h = PK.h;
    rr(g, PK.x0, y, PK.x1 - PK.x0, h, 12, 'rgba(78,163,255,.18)', C.A, aH, 2.5); txt(g, 'header', (PK.x0 + PK.x1) / 2, y + h / 2, 26, C.A, 'center', aH, 500);
    rr(g, PK.x1 + 6, y, PK.x2 - PK.x1 - 12, h, 12, 'rgba(255,154,60,.16)', C.B, aP, 2.5); txt(g, 'payload', (PK.x1 + PK.x2) / 2, y + h / 2, 26, C.B, 'center', aP, 500);
    rr(g, PK.x2, y, PK.x3 - PK.x2, h, 12, 'rgba(123,224,123,.16)', C.P, aT, 2.5); txt(g, 'trailer', (PK.x2 + PK.x3) / 2, y + h / 2, 22, C.P, 'center', aT, 500);
  }
  F['cs-packets'] = { title: 'Packet switching', scenes: [
    [7, 'Data sent across a network is broken down into small units called packets. Each packet is sent on its own.', (g, u) => {
      head(g, 'packets');
      doc(g, 480, 250, 130, 160, C.ink, 1 - 0.8 * sg(u, 0.32, 0.6)); txt(g, 'photo.jpg', 480, 350, 18, C.dim, 'center', 1 - sg(u, 0.3, 0.5));
      for (let n = 0; n < 4; n++) { const kk = sg(u, 0.3 + n * 0.05, 0.62 + n * 0.05); pkt(g, lerp(480, 480 + (n - 1.5) * 150, kk), lerp(250, 300, kk), n, sg(u, 0.28 + n * 0.05, 0.36 + n * 0.05), 2.2); }
      note(g, 'the file is split into numbered packets', 420, sg(u, 0.7, 0.85), C.ink, 21);
    }],
    [8, 'Each packet has a header, a payload and a trailer. The header holds the sender’s IP address, the destination IP address and the packet number.', (g, u) => {
      head(g, 'inside a packet');
      packetDiagram(g, sg(u, 0.02, 0.14), sg(u, 0.08, 0.2) * 0.45, sg(u, 0.12, 0.24) * 0.45);
      line(g, 122, 240, 122, 392, C.A, 3, sg(u, 0.25, 0.35));
      const R = [['sender’s IP address', '192.168.0.5'], ['destination IP address', '81.2.69.160'], ['packet number', '2 of 4']];
      for (let r = 0; r < 3; r++) { const a = sg(u, 0.3 + r * 0.15, 0.42 + r * 0.15); txt(g, R[r][0], 146, 268 + r * 52, 21, C.ink, 'left', a); mono(g, R[r][1], 560, 268 + r * 52, 21, C.A, 'left', a, 600); }
    }],
    [7, 'The payload is the actual data being sent. The trailer marks the end of the packet and holds error-checking data, such as a cyclic redundancy check (CRC).', (g, u) => {
      head(g, 'inside a packet');
      const aP = sg(u, 0.05, 0.2), aT = sg(u, 0.45, 0.6);
      packetDiagram(g, 0.45, 0.45 + 0.55 * aP, 0.45 + 0.55 * aT);
      txt(g, 'the actual data', (PK.x1 + PK.x2) / 2, 270, 21, C.ink, 'center', sg(u, 0.12, 0.26));
      mono(g, '01001101 01100001 …', (PK.x1 + PK.x2) / 2, 306, 18, C.B, 'center', sg(u, 0.18, 0.32));
      line(g, 795, 236, 795, 372, C.P, 3, sg(u, 0.5, 0.6));
      txt(g, 'marks the end of the packet', 795, 396, 20, C.ink, 'right', sg(u, 0.55, 0.68)); txt(g, 'error check, e.g. CRC', 795, 432, 20, C.P, 'right', sg(u, 0.68, 0.8));
    }],
    [9, 'Each router reads the destination IP address and sends the packet on by the best route available at that moment. So packets from the same file can take different routes.', (g, u) => {
      head(g, 'routing');
      for (let n = 0; n < 4; n++) { const q = along(ROUTES[n], sg(u, PWIN[n][0], PWIN[n][1])); POS[n * 2] = q.x; POS[n * 2 + 1] = q.y; }
      network(g, 1, routerHot);
      for (let n = 0; n < 4; n++) { const a = ROUTES[n], la = 0.35 * sg(u, PWIN[n][0], PWIN[n][0] + 0.05); for (let i = 0; i < 4; i++) line(g, a[i * 2], a[i * 2 + 1], a[i * 2 + 2], a[i * 2 + 3], PCOL[n], 3, la); }
      for (let n = 0; n < 4; n++) pkt(g, POS[n * 2], POS[n * 2 + 1], n, sg(u, PWIN[n][0] - 0.03, PWIN[n][0] + 0.02));
      txt(g, 'arrived:', 736, 470, 15, C.dim, 'right', sg(u, 0.44, 0.5));
    }],
    [8, 'Packets may arrive out of order. At the destination they are reassembled into the right order using the packet numbers.', (g, u) => {
      head(g, 'reassembly');
      const s = sg(u, 0.18, 0.55), m = sg(u, 0.68, 0.9);
      for (let n = 0; n < 4; n++) {
        const x0 = 480 + (SLOT[n] - 1.5) * 150, x1 = 480 + (n - 1.5) * 150, dir = SLOT[n] > n ? -1 : 1;
        const x = lerp(lerp(x0, x1, s), 480, m), y = 250 + dir * 70 * Math.sin(PI * s) * (SLOT[n] === n ? 0 : 1);
        pkt(g, x, y, n, 1 - m, 2.2);
      }
      txt(g, 'arrived:  3, 1, 4, 2', 480, 140, 20, C.dim, 'center', 1 - sg(u, 0.12, 0.2)); txt(g, 'sorted:  1, 2, 3, 4', 480, 140, 20, C.P, 'center', sg(u, 0.5, 0.6) * (1 - m));
      doc(g, 480, 260, 130, 160, C.P, m); txt(g, 'photo.jpg', 480, 360, 18, C.P, 'center', m);
      note(g, 'the file is complete again', 430, sg(u, 0.85, 0.95), C.ink, 21);
    }],
  ] };

  /* ================= 2.2 Parity check ================= */
  const SENT = [0, 1, 0, 1, 1, 0, 0, 1], ONE = [0, 1, 1, 1, 1, 0, 0, 1], TWO = [0, 1, 1, 1, 1, 0, 1, 1];
  const ONES_S = [1, 3, 4, 7], ONES_1 = [1, 2, 3, 4, 7];
  const pX = (i, cx, sp) => cx + (i - 3.5) * sp;
  function pbits(g, b, cx, y, sp, cw, a = 1, bad = 0, pA = 1, px) {
    for (let i = 0; i < 8; i++) {
      const x = pX(i, cx, sp), on = b[i], isBad = (bad >> i) & 1, aa = i === 0 ? a * pA : a;
      rr(g, x - cw / 2, y - cw * 0.6, cw, cw * 1.2, 10, isBad ? 'rgba(255,107,107,.22)' : on ? 'rgba(78,163,255,.18)' : PANE, isBad ? RED : i === 0 ? C.B : on ? C.A : DIM, aa, i === 0 || isBad ? 3 : 2);
      mono(g, on ? '1' : '0', x, y + 1, px || cw * 0.5, isBad ? RED : on ? C.ink : C.dim, 'center', aa, 600);
    }
  }
  const badge = (g, x, y, n, a, col = C.e) => { if (a <= 0.01) return; dot(g, x, y, 15, col, a); mono(g, NUM[n], x, y + 1, 16, '#0b2244', 'center', a, 700); };
  F['cs-parity'] = { title: 'Parity check', scenes: [
    [9, 'With even parity, the parity bit is set so that the total number of ones in the byte is even. This data already has four ones, so the parity bit is 0.', (g, u) => {
      head(g, 'even parity');
      const pa = sg(u, 0.74, 0.86);
      pbits(g, SENT, 480, 262, 92, 72, 1, 0, pa);
      rr(g, pX(0, 480, 92) - 36, 262 - 43, 72, 86, 10, null, C.B, 1 - pa, 2); mono(g, '?', pX(0, 480, 92), 263, 34, C.B, 'center', 1 - pa, 600);
      for (let k = 0; k < 4; k++) badge(g, pX(ONES_S[k], 480, 92), 184, k + 1, sg(u, 0.2 + k * 0.11, 0.26 + k * 0.11));
      txt(g, 'parity bit', pX(0, 480, 92), 338, 18, C.B, 'center', 1); txt(g, '7 data bits', pX(4, 480, 92), 338, 18, C.dim, 'center', 1);
      mono(g, 'four 1s → even → parity bit 0', 480, 420, 22, C.ink, 'center', sg(u, 0.64, 0.76));
    }],
    [8, 'The byte is sent. On the way, interference changes one bit, so a 0 arrives as a 1.', (g, u, t) => {
      head(g, 'sent');
      screen(g, 90, 380, 92, 62, C.A); screen(g, 870, 380, 92, 62, C.P); txt(g, 'sender', 90, 446, 17, C.dim); txt(g, 'receiver', 870, 446, 17, C.dim);
      line(g, 140, 380, 820, 380, DIM, 3);
      const cx = lerp(300, 660, sg(u, 0.05, 0.92)), hit = cx > 480;
      const fl = sg(u, 0.4, 0.47) * (1 - sg(u, 0.56, 0.68));
      glow(g, 480, 250, 120, C.e, fl * 0.8); poly(g, [506, 140, 472, 236, 500, 250, 462, 350], C.e, 5, fl); txt(g, 'interference', 560, 150, 18, C.e, 'left', fl);
      pbits(g, hit ? ONE : SENT, cx, 250, 50, 42, 1, hit ? 4 : 0, 1, 22);
      dot(g, cx, 380, 7, C.e, 1); glow(g, cx, 380, 26, C.e, 0.7);
      txt(g, '0 → 1', pX(2, cx, 50), 198, 18, RED, 'center', sg(u, 0.55, 0.65));
    }],
    [8, 'The receiver counts the ones. There are now five, an odd number, so it knows an error happened during transmission.', (g, u) => {
      head(g, 'check');
      pbits(g, ONE, 480, 262, 92, 72, 1, 0, 1);
      for (let k = 0; k < 5; k++) badge(g, pX(ONES_1[k], 480, 92), 184, k + 1, sg(u, 0.1 + k * 0.09, 0.16 + k * 0.09), k === 4 ? RED : C.e);
      mono(g, 'five 1s → odd', 480, 380, 26, RED, 'center', sg(u, 0.6, 0.7), 600);
      const e = sg(u, 0.72, 0.84); cross(g, 395, 436, 11, RED, e); txt(g, 'error detected', 418, 436, 24, RED, 'left', e, 500);
    }],
    [9, 'A parity check cannot show which bit is wrong. And if two bits change, the number of ones is even again, so the error is not detected.', (g, u) => {
      head(g, 'limits');
      txt(g, 'one bit changed', 40, 178, 17, C.dim, 'left'); pbits(g, ONE, 480, 178, 62, 50, 1, 0, 1, 24);
      for (let i = 0; i < 8; i++) mono(g, '?', pX(i, 480, 62), 128, 22, C.e, 'center', sg(u, 0.08 + i * 0.02, 0.2 + i * 0.02), 700);
      txt(g, 'error found…', 760, 168, 18, C.ink, 'left', sg(u, 0.2, 0.3)); txt(g, 'but which bit?', 760, 194, 18, C.e, 'left', sg(u, 0.26, 0.36));
      const b = sg(u, 0.46, 0.58);
      txt(g, 'two bits changed', 40, 340, 17, C.dim, 'left', b); pbits(g, TWO, 480, 340, 62, 50, b, (1 << 2) | (1 << 6), 1, 24);
      txt(g, 'six 1s: even', 760, 330, 18, C.ink, 'left', sg(u, 0.62, 0.72)); txt(g, 'error missed', 760, 356, 18, RED, 'left', sg(u, 0.7, 0.8));
      note(g, 'the receiver thinks this byte is fine', 430, sg(u, 0.8, 0.92), RED);
    }],
    [9, 'When an error is found, the data must be sent again. With an automatic repeat request (ARQ), the sender resends if it gets a negative acknowledgement, or no acknowledgement before a timeout.', (g, u) => {
      head(g, 'resend: ARQ');
      const S = 250, R = 710;
      chip(g, 'sender', S, 104, C.A, 1, 16); chip(g, 'receiver', R, 104, C.P, 1, 16);
      line(g, S, 124, S, 470, DIM, 2, 1, [6, 6]); line(g, R, 124, R, 470, DIM, 2, 1, [6, 6]);
      const k1 = sg(u, 0.02, 0.18), k2 = sg(u, 0.28, 0.44), k3 = sg(u, 0.5, 0.66), k4 = sg(u, 0.72, 0.88);
      arrowK(g, S, 150, R, 192, k1, C.A); txt(g, 'data', 480, 152, 17, C.A, 'center', k1);
      cross(g, R + 26, 192, 9, RED, sg(u, 0.18, 0.24)); txt(g, 'error', R + 44, 192, 16, RED, 'left', sg(u, 0.18, 0.24));
      arrowK(g, R, 218, S, 260, k2, C.B); txt(g, 'negative acknowledgement', 480, 222, 17, C.B, 'center', k2);
      arrowK(g, S, 290, R, 332, k3, C.A); txt(g, 'data sent again', 480, 292, 17, C.A, 'center', k3);
      arrowK(g, R, 358, S, 400, k4, C.P); txt(g, 'acknowledgement', 480, 362, 17, C.P, 'center', k4); tick(g, S - 30, 400, 10, C.P, sg(u, 0.88, 0.94));
      note(g, 'no acknowledgement before the timeout? The sender resends too.', 452, sg(u, 0.9, 0.98), C.ink, 17);
    }],
  ] };

  /* ================= 2.3 Encryption ================= */
  const PLAIN = 'MEET AT NOON', CIPH = 'Q7#XK9W@ZRF!';
  function textCard(g, x, y, w, s, n, col, a = 1, label, px = 20) {   // card centred on x,y showing the first n characters of s
    rr(g, x - w / 2, y - 28, w, 56, 12, DEEP, col, a, 2);
    if (label) txt(g, label, x, y - 44, 16, col, 'center', a, 500);
    mono(g, n >= s.length ? s : s.slice(0, n), x, y + 1, px, col, 'center', a, 600);
  }
  F['cs-encrypt'] = { title: 'Encryption', scenes: [
    [8, 'Encryption uses an encryption algorithm and a key to turn plaintext into ciphertext. Ciphertext makes no sense to anyone who does not have the key to decrypt it.', (g, u, t) => {
      head(g, 'encryption');
      textCard(g, 190, 280, 240, PLAIN, 99, C.ink, sg(u, 0.02, 0.15), 'plaintext');
      const kk = sg(u, 0.18, 0.36);
      rr(g, 390, 220, 180, 120, 16, PANE, C.e, sg(u, 0.08, 0.2), 2); txt(g, 'encryption', 480, 268, 18, C.e, 'center', sg(u, 0.08, 0.2)); txt(g, 'algorithm', 480, 292, 18, C.e, 'center', sg(u, 0.08, 0.2));
      keyI(g, 480, lerp(150, 196, kk), C.e, sg(u, 0.12, 0.2), 1.2); txt(g, 'key', 530, 150, 16, C.e, 'left', sg(u, 0.12, 0.2) * (1 - kk));
      const flow = sg(u, 0.38, 0.45) * (1 - sg(u, 0.85, 0.92));
      for (let i = 0; i < 4; i++) { const f = ((t * 0.9 + i / 4) % 1); dot(g, lerp(315, 385, f), 280, 4, C.ink, flow); dot(g, lerp(575, 645, f), 280, 4, C.B, flow); }
      textCard(g, 770, 280, 240, CIPH, Math.floor(sg(u, 0.42, 0.85) * 12.99), C.B, sg(u, 0.38, 0.45), 'ciphertext');
      note(g, 'unreadable without the key', 410, sg(u, 0.86, 0.96), C.B);
    }],
    [8, 'Symmetric encryption uses the same key to encrypt and to decrypt. The problem is that the key has to be sent to the receiver, and it could be intercepted on the way.', (g, u) => {
      head(g, 'symmetric');
      person(g, 140, 250, C.A); person(g, 820, 250, C.P); txt(g, 'sender', 140, 300, 17, C.dim); txt(g, 'receiver', 820, 300, 17, C.dim);
      line(g, 200, 240, 760, 240, DIM, 2, 1, [8, 8]);
      keyI(g, 140, 340, C.e, 1, 1.1);
      const k = sg(u, 0.15, 0.6), g2 = sg(u, 0.42, 0.62);
      keyI(g, lerp(210, 790, k), 214, C.e, k > 0 && k < 1 ? 1 : 0, 0.9);
      keyI(g, 820, 340, C.e, sg(u, 0.58, 0.64), 1.1);
      txt(g, 'same key', 480, 340, 20, C.e, 'center', sg(u, 0.62, 0.74));
      person(g, 480, 420, RED, sg(u, 0.3, 0.4)); txt(g, 'interceptor', 480, 466, 16, RED, 'center', sg(u, 0.3, 0.4));
      line(g, 480, 372, 480, 252, RED, 2, sg(u, 0.38, 0.44) * (1 - sg(u, 0.8, 0.9)), [4, 6]);
      keyI(g, 480 + 70 * g2, lerp(214, 404, g2), C.e, g2 > 0 ? 1 : 0, 0.9);
      txt(g, 'copied!', 610, 370, 18, RED, 'center', sg(u, 0.62, 0.72));
    }],
    [9, 'Asymmetric encryption uses a matching pair of keys. The receiver’s public key can be given to anyone, and the sender uses it to encrypt the message.', (g, u) => {
      head(g, 'asymmetric');
      person(g, 140, 220, C.A); person(g, 820, 220, C.P); txt(g, 'sender', 140, 270, 17, C.dim); txt(g, 'receiver', 820, 270, 17, C.dim);
      keyI(g, 780, 330, C.P, 1, 1.1); keyI(g, 880, 330, C.B, 1, 1.1); txt(g, 'public', 780, 362, 15, C.P); txt(g, 'private', 880, 362, 15, C.B);
      const k = sg(u, 0.12, 0.42); keyI(g, lerp(780, 140, k), 330 - 60 * Math.sin(PI * k), C.P, sg(u, 0.1, 0.14), 1.1);
      txt(g, 'public key: anyone may have it', 480, 160, 18, C.P, 'center', sg(u, 0.2, 0.3) * (1 - sg(u, 0.9, 1)));
      const e = sg(u, 0.52, 0.72);
      textCard(g, 220, 430, 240, e > 0.5 ? CIPH : PLAIN, 99, e > 0.5 ? C.B : C.ink, sg(u, 0.4, 0.5));
      lock(g, 220, 376, e, C.P, sg(u, 0.45, 0.52));
      txt(g, 'encrypted with the public key', 520, 430, 18, C.P, 'left', sg(u, 0.74, 0.86));
    }],
    [9, 'Only the matching private key can decrypt the message, and the receiver never shares it. So even someone who has the public key cannot read the message.', (g, u) => {
      head(g, 'private key');
      person(g, 140, 220, C.A); person(g, 820, 220, C.P); txt(g, 'sender', 140, 270, 17, C.dim); txt(g, 'receiver', 820, 270, 17, C.dim);
      const k = sg(u, 0.04, 0.36), d = sg(u, 0.5, 0.68), x = lerp(220, 700, k);
      textCard(g, x, 430, 240, d > 0.5 ? PLAIN : CIPH, 99, d > 0.5 ? C.P : C.B, 1);
      lock(g, x, 376, 1 - d, d > 0.5 ? C.P : C.B, 1 - sg(u, 0.72, 0.82));
      keyI(g, lerp(880, x + 6, sg(u, 0.38, 0.5)), lerp(330, 376, sg(u, 0.38, 0.5)), C.B, 1 - sg(u, 0.66, 0.74), 1.1);
      txt(g, 'private', 880, 362, 15, C.B, 'center', 1 - sg(u, 0.36, 0.42));
      person(g, 480, 160, RED, sg(u, 0.1, 0.2)); keyI(g, 540, 150, C.P, sg(u, 0.1, 0.2), 0.9); txt(g, 'has the public key', 480, 212, 15, RED, 'center', sg(u, 0.14, 0.24));
      cross(g, 600, 150, 10, RED, sg(u, 0.74, 0.84)); txt(g, 'still cannot decrypt', 620, 150, 17, RED, 'left', sg(u, 0.76, 0.86));
    }],
    [8, 'Encryption does not stop data being intercepted. It stops anyone who intercepts it from understanding it.', (g, u) => {
      head(g, 'what encryption does');
      person(g, 140, 250, C.A); person(g, 820, 250, C.P);
      line(g, 200, 240, 760, 240, DIM, 2, 1, [8, 8]);
      const k = sg(u, 0.05, 0.7), c = sg(u, 0.3, 0.55);
      const got = sg(u, 0.72, 0.8) > 0.5; textCard(g, lerp(250, 650, k), 200, 200, got ? PLAIN : CIPH, 99, got ? C.P : C.B, 1, null, 18);
      person(g, 480, 400, RED, sg(u, 0.15, 0.25));
      textCard(g, 480 + 160 * c, lerp(200, 400, c), 200, CIPH, 99, C.B, c > 0.02 ? 1 : 0, null, 18);
      mono(g, '???', 800, 400, 26, RED, 'center', sg(u, 0.55, 0.65), 700);
      txt(g, 'intercepted, but meaningless', 640, 452, 18, RED, 'center', sg(u, 0.6, 0.72));
      txt(g, 'decrypted by the receiver', 650, 150, 17, C.P, 'center', sg(u, 0.74, 0.84));
    }],
  ] };

  /* ================= 3.1 Fetch–decode–execute ================= */
  const RG = { PC: [70, 130, 150, 60], MAR: [330, 130, 150, 60], CIR: [70, 250, 150, 60], MDR: [330, 250, 150, 60], CU: [70, 380, 150, 80], ALU: [300, 380, 110, 80], ACC: [430, 380, 150, 80] };
  const RGK = Object.keys(RG);
  const MEM = [['20', 'LOAD 24'], ['21', 'ADD 25'], ['22', 'STORE 26'], ['23', ''], ['24', '7'], ['25', '5']];
  const memY = i => 170 + i * 44;
  const P_PC_MAR = [220, 160, 330, 160], P_ADDR = [480, 160, 700, 160], P_DATA = [700, 280, 480, 280], P_MDR_CIR = [330, 280, 220, 280], P_CIR_CU = [145, 310, 145, 380], P_CU_MAR = [220, 420, 265, 420, 265, 176, 330, 176], P_MDR_ACC = [405, 310, 405, 345, 505, 345, 505, 380];
  const INNER = [P_PC_MAR, P_MDR_CIR, P_CIR_CU, P_CU_MAR, P_MDR_ACC];
  const DESC = { PC: ['program counter (PC)', 'address of the next instruction'], MAR: ['memory address register (MAR)', 'address to read from or write to'], MDR: ['memory data register (MDR)', 'data or instruction from memory'], CIR: ['current instruction register (CIR)', 'the instruction being decoded'], ACC: ['accumulator (ACC)', 'holds results of calculations'], CU: ['control unit (CU)', 'decodes instructions, sends signals'], ALU: ['arithmetic logic unit (ALU)', 'does calculations and logic'] };
  const INTRO = ['PC', 'MAR', 'MDR', 'CIR', 'CU', 'ALU', 'ACC'];
  function fde(g, V, act, row, a = 1) {
    rr(g, 40, 100, 560, 380, 18, 'rgba(120,170,255,.04)', DIM, a, 2); txt(g, 'CPU', 56, 115, 14, C.dim, 'left', a, 600);
    for (let i = 0; i < INNER.length; i++) poly(g, INNER[i], DIM, 2, a, [5, 6]);
    line(g, 480, 160, 700, 160, 'rgba(78,163,255,.35)', 8, a); line(g, 480, 280, 700, 280, 'rgba(255,154,60,.35)', 8, a);
    txt(g, 'address bus', 590, 140, 14, C.A, 'center', a); txt(g, 'data bus', 590, 302, 14, C.B, 'center', a);
    for (let j = 0; j < RGK.length; j++) {
      const n = RGK[j], r = RG[n], on = act === n;
      if (on) glow(g, r[0] + r[2] / 2, r[1] + r[3] / 2, 110, C.e, 0.7 * a);
      rr(g, r[0], r[1], r[2], r[3], 10, on ? 'rgba(255,216,74,.14)' : PANE, on ? C.e : DIM, a, on ? 3 : 2);
      txt(g, n, r[0] + 10, r[1] + 15, 14, on ? C.e : C.dim, 'left', a, 600);
      if (V && V[n]) mono(g, V[n], r[0] + r[2] / 2, r[1] + r[3] / 2 + 8, 20, C.ink, 'center', a, 600);
    }
    rr(g, 700, 140, 220, 286, 12, 'rgba(120,170,255,.04)', DIM, a, 2); txt(g, 'memory (RAM)', 810, 122, 16, C.dim, 'center', a, 600);
    line(g, 770, 146, 770, 420, FAINT, 1, a);
    for (let i = 0; i < MEM.length; i++) {
      const on = row === i;
      if (i) line(g, 704, memY(i) - 22, 916, memY(i) - 22, FAINT, 1, a);
      if (on) rr(g, 706, memY(i) - 19, 208, 38, 8, 'rgba(255,216,74,.16)', C.e, a, 2);
      mono(g, MEM[i][0], 736, memY(i), 17, C.dim, 'center', a); mono(g, MEM[i][1], 844, memY(i), 17, on ? C.e : C.ink, 'center', a, 600);
    }
  }
  function desc(g, l1, l2, a, col = C.e) { txt(g, l1, 810, 450, 16, col, 'center', a, 600); txt(g, l2, 810, 474, 15, C.dim, 'center', a); }
  F['cs-fde'] = { title: 'The fetch–decode–execute cycle', scenes: [
    [8, 'Inside the CPU are the control unit, the arithmetic logic unit and registers: the PC, MAR, MDR, CIR and the accumulator. Instructions and data are held in memory (RAM).', (g, u) => {
      head(g, 'inside the CPU');
      const i = Math.min(6, Math.floor(cl((u - 0.14) / 0.84) * 7)), n = u > 0.14 ? INTRO[i] : '';
      fde(g, { PC: '20' }, n, -1, sg(u, 0, 0.14));
      if (n) { const f = ((u - 0.14) / 0.84 * 7) % 1; desc(g, DESC[n][0], DESC[n][1], sg(f, 0, 0.15) * (i < 6 ? 1 - sg(f, 0.88, 1) : 1)); }
    }],
    [9, 'Fetch: the address in the PC is copied to the MAR and sent along the address bus. The instruction stored at that address comes back along the data bus to the MDR.', (g, u) => {
      head(g, 'fetch');
      const k1 = sg(u, 0.04, 0.24), k2 = sg(u, 0.28, 0.48), k3 = sg(u, 0.58, 0.84);
      fde(g, { PC: '20', MAR: k1 >= 1 ? '20' : '', MDR: k3 >= 1 ? 'LOAD 24' : '' }, u < 0.26 ? 'PC' : u < 0.5 ? 'MAR' : u < 0.86 ? '' : 'MDR', u > 0.48 ? 0 : -1);
      tok(g, '20', P_PC_MAR, k1); tok(g, '20', P_ADDR, k2); tok(g, 'LOAD 24', P_DATA, k3);
      if (u > 0.5 && u < 0.86) desc(g, 'memory location 20', 'holds the instruction LOAD 24', sg(u, 0.5, 0.56));
    }],
    [7, 'The instruction is copied from the MDR to the CIR. The PC is incremented by 1, so it holds the address of the next instruction.', (g, u) => {
      head(g, 'fetch');
      const k = sg(u, 0.05, 0.38), inc = sg(u, 0.5, 0.6);
      fde(g, { PC: inc > 0.5 ? '21' : '20', MAR: '20', MDR: 'LOAD 24', CIR: k >= 1 ? 'LOAD 24' : '' }, u < 0.38 ? 'MDR' : u < 0.48 ? 'CIR' : 'PC', -1);
      tok(g, 'LOAD 24', P_MDR_CIR, k);
      const p = sg(u, 0.5, 0.7); mono(g, '+1', 244, 150 - 26 * p, 22, C.P, 'center', p * (1 - sg(u, 0.85, 0.97)), 700);
      desc(g, 'PC incremented: 20 → 21', 'it now points to the next instruction', sg(u, 0.6, 0.72));
    }],
    [7, 'Decode: the control unit decodes the instruction in the CIR, working out what has to be done.', (g, u) => {
      head(g, 'decode');
      const k = sg(u, 0.05, 0.34);
      fde(g, { PC: '21', MAR: '20', MDR: 'LOAD 24', CIR: 'LOAD 24', CU: k >= 1 ? 'LOAD 24' : '' }, u < 0.34 ? 'CIR' : 'CU', -1);
      tok(g, 'LOAD 24', P_CIR_CU, k);
      desc(g, 'LOAD: copy a value into the ACC', '24: from memory address 24', sg(u, 0.45, 0.6));
    }],
    [9, 'Execute: the instruction is carried out, here loading the value 7 from address 24 into the ACC, with any calculation done by the ALU. Then the cycle repeats for the next instruction.', (g, u) => {
      head(g, 'execute');
      const k1 = sg(u, 0.02, 0.2), k2 = sg(u, 0.22, 0.38), k3 = sg(u, 0.46, 0.62), k4 = sg(u, 0.66, 0.82);
      fde(g, { PC: '21', MAR: k1 >= 1 ? '24' : '20', MDR: k3 >= 1 ? '7' : 'LOAD 24', CIR: 'LOAD 24', CU: 'LOAD 24', ACC: k4 >= 1 ? '7' : '' }, u < 0.2 ? 'CU' : u < 0.38 ? 'MAR' : u < 0.62 ? '' : u < 0.82 ? 'MDR' : 'ACC', u > 0.38 && u < 0.64 ? 4 : -1);
      tok(g, '24', P_CU_MAR, k1); tok(g, '24', P_ADDR, k2); tok(g, '7', P_DATA, k3); tok(g, '7', P_MDR_ACC, k4);
      desc(g, 'cycle repeats', 'fetch the next instruction from address 21', sg(u, 0.86, 0.96), C.P);
    }],
  ] };

  /* ================= 4.1 Interrupts ================= */
  const RING_L = ['fetch', 'decode', 'execute'], RING_C = [C.A, C.B, C.P];
  function fdeRing(g, cx, cy, r, ph, a = 1, gate = 0, gateCol = C.e) {
    for (let k = 0; k < 3; k++) {
      const a0 = -PI / 2 + k * TAU / 3 + 0.08, a1 = a0 + TAU / 3 - 0.16, am = (a0 + a1) / 2;
      g.save(); g.globalAlpha = cl(a * 0.85); g.strokeStyle = RING_C[k]; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, r, a0, a1); g.stroke(); g.restore();
      txt(g, RING_L[k], cx + (r + 44) * Math.cos(am), cy + (r + 40) * Math.sin(am), 18, RING_C[k], 'center', a, 500);
    }
    glow(g, cx, cy - r, 46, gateCol, gate * a); rr(g, cx - 9, cy - r - 9, 18, 18, 4, gateCol, null, a);
    txt(g, 'check for interrupts', cx, cy - r - 32, 15, C.dim, 'center', a);
    const an = -PI / 2 + ph * TAU; atom(g, cx + r * Math.cos(an), cy + r * Math.sin(an), 11, C.e, '', a);
  }
  function kbd(g, x, y, a = 1, hot = 0) {
    rr(g, x - 84, y - 32, 168, 64, 10, PANE, C.ink, a, 2);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) { const h = hot && r === 1 && c === 4; rr(g, x - 76 + c * 15.5, y - 24 + r * 16, 12, 12, 3, h ? C.e : 'rgba(234,242,255,.18)', null, a); }
    glow(g, x - 6, y, 40, C.e, hot ? a : 0);
  }
  function printer(g, x, y, a = 1, warn = 0) {
    rr(g, x - 34, y - 52, 68, 30, 4, 'rgba(234,242,255,.08)', DIM, a, 2); rr(g, x - 60, y - 24, 120, 54, 10, PANE, C.ink, a, 2); line(g, x - 36, y + 16, x + 36, y + 16, DIM, 3, a);
    glow(g, x + 44, y - 10, 24, RED, warn * a); dot(g, x + 44, y - 10, 5, warn > 0.5 ? RED : C.P, a);
  }
  const P_KB = [676, 170, 420, 250], P_PR = [690, 396, 420, 340], P_WAIT = [690, 396, 490, 160];
  const REGS = [['PC', '145'], ['ACC', '12'], ['CIR', 'ADD 31']];
  function task(g, prog, paused, a = 1) {
    rr(g, 160, 106, 640, 56, 12, PANE, DIM, a, 2); txt(g, 'task: word processor', 184, 134, 18, C.ink, 'left', a, 500);
    rr(g, 400, 126, 290, 16, 8, 'rgba(0,0,0,.3)', null, a); rr(g, 400, 126, 290 * cl(prog), 16, 8, paused ? C.B : C.A, null, a);
    if (paused) { rr(g, 722, 122, 8, 24, 2, C.B, null, a); rr(g, 738, 122, 8, 24, 2, C.B, null, a); }
    else { g.save(); g.globalAlpha = cl(a); g.fillStyle = C.P; g.beginPath(); g.moveTo(724, 122); g.lineTo(746, 134); g.lineTo(724, 146); g.closePath(); g.fill(); g.restore(); }
    txt(g, paused ? 'paused' : 'running', 760, 134, 15, paused ? C.B : C.P, 'left', a, 600);
  }
  function regBoxes(g, nL, nR, a = 1) {   // nL / nR: 0..1 visibility of each side's values
    rr(g, 160, 210, 270, 210, 14, PANE, DIM, a, 2); txt(g, 'CPU registers', 295, 236, 17, C.dim, 'center', a, 600);
    rr(g, 530, 210, 270, 210, 14, PANE, DIM, a, 2); txt(g, 'saved state (in memory)', 665, 236, 17, C.dim, 'center', a, 600);
    for (let r = 0; r < 3; r++) { const y = 280 + r * 46; mono(g, REGS[r][0], 184, y, 18, C.dim, 'left', a); mono(g, REGS[r][1], 404, y, 18, C.ink, 'right', a * nL[r], 600); mono(g, REGS[r][0], 554, y, 18, C.dim, 'left', a); mono(g, REGS[r][1], 774, y, 18, C.e, 'right', a * nR[r], 600); }
  }
  const ONES3 = [1, 1, 1];
  const ISR_L = ['stop sending data to the printer', 'show “Add paper” on screen', 'wait for the printer to be ready', 'return to the paused task'];
  const PRIO = [['high', RED, 'hardware failure'], ['medium', C.B, 'printer out of paper'], ['low', C.P, 'key pressed']];
  F['cs-interrupts'] = { title: 'Interrupts', scenes: [
    [8, 'An interrupt is a signal sent to the CPU by a device or by software, saying that something needs attention. Examples are a key being pressed or a printer running out of paper.', (g, u, t) => {
      head(g, 'interrupts');
      fdeRing(g, 300, 300, 115, (t * 0.45) % 1, 0.55);
      kbd(g, 760, 170, sg(u, 0.02, 0.15), u > 0.18 && u < 0.3); txt(g, 'key pressed', 760, 228, 17, C.ink, 'center', sg(u, 0.18, 0.3));
      printer(g, 760, 400, sg(u, 0.36, 0.5), sg(u, 0.5, 0.56)); txt(g, 'printer out of paper', 760, 462, 17, C.ink, 'center', sg(u, 0.52, 0.64));
      tok(g, 'interrupt', P_KB, sg(u, 0.2, 0.45), RED, 14); tok(g, 'interrupt', P_PR, sg(u, 0.56, 0.82), RED, 14);
      glow(g, 300, 300, 160, RED, 0.5 * (sg(u, 0.44, 0.47) - sg(u, 0.5, 0.58) + sg(u, 0.8, 0.83) - sg(u, 0.86, 0.94)));
    }],
    [8, 'The CPU does not stop straight away. It checks for interrupts at the end of each fetch–decode–execute cycle.', (g, u) => {
      head(g, 'checked every cycle');
      const ph = u < 4 / 7 ? u * 1.75 : 1, f = ph % 1, pass = cl(1 - Math.min(f, 1 - f) * 14), found = sg(u, 0.57, 0.62);
      fdeRing(g, 300, 300, 115, ph, 1, Math.max(pass * 0.8, found), found > 0 ? RED : C.e);
      printer(g, 780, 400, 1, 1);
      const w = sg(u, 0.1, 0.28), m = sg(u, 0.6, 0.72);
      if (w > 0 && w < 1) tok(g, 'interrupt', P_WAIT, w, RED, 14);
      else if (w >= 1) chip(g, 'interrupt', lerp(490, 300, m), lerp(160, 185, m), RED, 1 - sg(u, 0.7, 0.76), 14);
      txt(g, 'waiting…', 490, 196, 15, RED, 'center', sg(u, 0.28, 0.34) * (1 - sg(u, 0.58, 0.62)));
      txt(g, 'the current cycle finishes first', 720, 270, 17, C.dim, 'center', sg(u, 0.3, 0.45));
      txt(g, 'interrupt detected', 300, 300, 20, RED, 'center', sg(u, 0.64, 0.74), 600);
    }],
    [8, 'When an interrupt is detected, the current task is paused and its state, such as the contents of the registers, is saved.', (g, u) => {
      head(g, 'pause and save');
      task(g, lerp(0.3, 0.42, sg(u, 0, 0.16)), u > 0.16);
      const kr = r => sg(u, 0.3 + r * 0.14, 0.5 + r * 0.14);
      regBoxes(g, ONES3, [kr(0) >= 1 ? 1 : 0, kr(1) >= 1 ? 1 : 0, kr(2) >= 1 ? 1 : 0]);
      for (let r = 0; r < 3; r++) { const k = kr(r); if (k > 0 && k < 1) chip(g, REGS[r][1], lerp(370, 740, k), 280 + r * 46 - 30 * Math.sin(PI * k), C.e, 1, 16, '#0b2244'); }
      note(g, 'so the task can carry on later exactly where it stopped', 456, sg(u, 0.82, 0.94));
    }],
    [8, 'The interrupt service routine (ISR) for that interrupt is then run, for example to tell the user to add paper.', (g, u) => {
      head(g, 'interrupt service routine');
      task(g, 0.42, true, 0.6);
      rr(g, 120, 200, 500, 230, 14, PANE, C.e, 1, 2); txt(g, 'ISR: printer out of paper', 370, 228, 18, C.e, 'center', 1, 600);
      const hi = lerp(-0.5, 3, sg(u, 0.08, 0.86));
      if (hi >= 0) rr(g, 140, 266 + hi * 42 - 17, 460, 34, 6, 'rgba(255,216,74,.13)', null, 1);
      for (let i = 0; i < 4; i++) txt(g, (i + 1) + '.  ' + ISR_L[i], 156, 266 + i * 42, 17, i <= hi + 0.5 ? C.ink : C.dim, 'left', 1);
      printer(g, 800, 410, 1, 1);
      const p = sg(u, 0.38, 0.5); rr(g, 690, 236, 220, 76, 12, '#f3f6fb', null, p); txt(g, 'Printer out of paper.', 800, 262, 16, '#0b2244', 'center', p, 600); txt(g, 'Add paper.', 800, 288, 16, '#0b2244', 'center', p);
    }],
    [9, 'The saved state is then restored and the task carries on from where it stopped. Interrupts have priorities, so one with a higher priority is dealt with first.', (g, u) => {
      head(g, u < 0.5 ? 'restore and resume' : 'priorities');
      const run = u > 0.36;
      task(g, run ? lerp(0.42, 0.9, sg(u, 0.36, 1)) : 0.42, !run);
      const fade = 1 - sg(u, 0.48, 0.56), kr = r => sg(u, 0.04 + r * 0.08, 0.2 + r * 0.08);
      if (fade > 0.01) regBoxes(g, [kr(0) >= 1 ? 1 : 0, kr(1) >= 1 ? 1 : 0, kr(2) >= 1 ? 1 : 0], ONES3, fade);
      for (let r = 0; r < 3; r++) { const k = kr(r); if (k > 0 && k < 1) chip(g, REGS[r][1], lerp(740, 370, k), 280 + r * 46 - 30 * Math.sin(PI * k), C.e, 1, 16, '#0b2244'); }
      for (let r = 0; r < 3; r++) { const a = sg(u, 0.56 + r * 0.08, 0.66 + r * 0.08), y = 250 + r * 64; rr(g, 260, y - 24, 440, 48, 12, PANE, PRIO[r][1], a, 2); txt(g, PRIO[r][0], 290, y, 18, PRIO[r][1], 'left', a, 600); txt(g, PRIO[r][2], 410, y, 18, C.ink, 'left', a); }
      txt(g, 'handled first', 720, 250, 16, RED, 'left', sg(u, 0.82, 0.92)); txt(g, 'waits', 720, 378, 16, C.dim, 'left', sg(u, 0.86, 0.96));
    }],
  ] };

  /* ================= 5.1 DNS: from URL to web page ================= */
  const URL_S = 'www.example.com', IP_S = '203.0.113.7';
  function bwin(g, x, y, w, h, url, a = 1) {
    rr(g, x, y, w, h, 12, 'rgba(10,28,56,.94)', DIM, a, 2); rr(g, x, y, w, 36, 12, 'rgba(120,170,255,.14)', null, a);
    for (let i = 0; i < 3; i++) dot(g, x + 18 + i * 14, y + 18, 4.5, ['#ff6b6b', '#ffd84a', '#7be07b'][i], a);
    rr(g, x + 66, y + 7, w - 82, 22, 11, 'rgba(0,0,0,.3)', DIM, a, 1); mono(g, url, x + 80, y + 18, 14, C.ink, 'left', a);
  }
  const DNS1 = [['school.org', '198.51.100.4'], ['news.net', '192.0.2.44'], ['shop.com', '203.0.113.80']];
  const DNS2 = [['games.io', '198.51.100.9'], [URL_S, IP_S]];
  function dnsTable(g, x, y, w, rows, hi, a, okRow = -1, done = 0) {
    rr(g, x, y, w, 40 + rows.length * 34, 12, DEEP, DIM, a, 2); txt(g, 'domain name', x + 14, y + 20, 14, C.dim, 'left', a, 600); txt(g, 'IP address', x + w - 14, y + 20, 14, C.dim, 'right', a, 600);
    for (let r = 0; r < rows.length; r++) {
      const yy = y + 54 + r * 34, on = hi === r, ok = okRow === r && done > 0.5;
      if (on || ok) rr(g, x + 6, yy - 15, w - 12, 30, 6, ok ? 'rgba(123,224,123,.18)' : 'rgba(255,216,74,.14)', ok ? C.P : C.e, a, 1.5);
      mono(g, rows[r][0], x + 14, yy, 14, ok ? C.P : C.ink, 'left', a); mono(g, rows[r][1], x + w - 14, yy, 14, ok ? C.P : C.dim, 'right', a);
    }
  }
  function dnsNet(g, aW = 1, hot1 = 0, hot2 = 0, hotW = 0, aD = 1) {
    line(g, 190, 290, 420, 170, DIM, 2, aD, [6, 6]); line(g, 520, 150, 750, 150, DIM, 2, aD, [6, 6]); line(g, 190, 320, 750, 400, DIM, 2, aW, [6, 6]);
    screen(g, 130, 300, 120, 80, C.A); txt(g, 'web browser', 130, 372, 17, C.dim);
    server(g, 470, 150, C.A, aD, hot1); txt(g, 'DNS server', 470, 210, 17, C.dim, 'center', aD);
    server(g, 800, 150, C.A, aD, hot2); txt(g, 'another DNS server', 800, 210, 17, C.dim, 'center', aD);
    server(g, 800, 400, C.P, aW, hotW); txt(g, 'web server', 800, 460, 17, C.dim, 'center', aW);
  }
  const P_B_D1 = [190, 290, 420, 170], P_D1_D2 = [520, 150, 750, 150], P_D2_D1 = [750, 150, 520, 150], P_D1_B = [420, 170, 190, 290], P_B_W = [190, 320, 750, 400];
  F['cs-dns'] = { title: 'From URL to web page', scenes: [
    [7, 'You type a URL, such as www.example.com, into a web browser. To find the website, the browser first needs its IP address.', (g, u, t) => {
      head(g, 'the URL');
      const n = Math.floor(sg(u, 0.06, 0.45) * 15.99);
      bwin(g, 180, 120, 600, 300, URL_S.slice(0, n) + ((t * 2) % 1 < 0.5 && u < 0.5 ? '|' : ''));
      txt(g, 'URL: Uniform Resource Locator', 480, 230, 20, C.dim, 'center', sg(u, 0.3, 0.45));
      chip(g, 'IP address = ?', 480, 320, C.e, sg(u, 0.55, 0.7), 22);
      txt(g, 'computers find each other by IP address, not by name', 480, 460, 18, C.dim, 'center', sg(u, 0.72, 0.86));
    }],
    [8, 'The browser sends the domain name to a domain name server (DNS). The DNS server searches its database of domain names and matching IP addresses.', (g, u) => {
      head(g, 'ask the DNS');
      const scan = u < 0.4 ? -1 : Math.min(2, Math.floor((u - 0.4) / 0.14));
      dnsNet(g, 0, scan >= 0 ? 0.4 : 0, 0, 0, 1);
      tok(g, URL_S, P_B_D1, sg(u, 0.05, 0.35), C.e, 14);
      dnsTable(g, 330, 248, 290, DNS1, u > 0.82 ? -1 : scan, sg(u, 0.3, 0.4));
      for (let r = 0; r < 3; r++) cross(g, 640, 302 + r * 34, 7, RED, sg(u, 0.5 + r * 0.14, 0.54 + r * 0.14));
      txt(g, 'not found here', 475, 432, 18, RED, 'center', sg(u, 0.84, 0.92));
    }],
    [9, 'If it does not have the record, it asks another DNS server. The IP address that is found is sent back to the browser.', (g, u) => {
      head(g, 'find the IP address');
      dnsNet(g, 0, 0.3 * (sg(u, 0.66, 0.7) - sg(u, 0.74, 0.8)), sg(u, 0.28, 0.32) * (1 - sg(u, 0.5, 0.56)) * 0.5, 0, 1);
      tok(g, URL_S, P_D1_D2, sg(u, 0.05, 0.28), C.e, 14);
      dnsTable(g, 650, 230, 290, DNS2, u > 0.3 && u < 0.4 ? 0 : -1, sg(u, 0.2, 0.3), 1, sg(u, 0.38, 0.44));
      tok(g, IP_S, P_D2_D1, sg(u, 0.5, 0.68), C.P, 14); tok(g, IP_S, P_D1_B, sg(u, 0.7, 0.92), C.P, 14);
      chip(g, IP_S, 130, 420, C.P, sg(u, 0.9, 0.97), 16);
    }],
    [7, 'The browser uses the IP address to send a request to the web server that hosts the website.', (g, u) => {
      head(g, 'request the page');
      dnsNet(g, 1, 0, 0, sg(u, 0.58, 0.64) * 0.6, 0.3);
      chip(g, IP_S, 130, 420, C.P, 1, 16);
      tok(g, 'request', P_B_W, sg(u, 0.1, 0.58), C.e, 15);
      doc(g, 900, 400, 44, 56, C.P, sg(u, 0.64, 0.76)); txt(g, 'index.html', 900, 444, 14, C.P, 'center', sg(u, 0.64, 0.76));
    }],
    [8, 'The web server sends the website’s HTML back to the browser. The browser interprets the HTML and renders the web page on screen.', (g, u) => {
      head(g, 'render the page');
      server(g, 840, 290, C.P, 1, sg(u, 0, 0.05) * (1 - sg(u, 0.1, 0.2)) * 0.6); txt(g, 'web server', 840, 350, 17, C.dim);
      bwin(g, 60, 110, 480, 340, URL_S);
      tok(g, 'HTML', [790, 290, 545, 290], sg(u, 0.04, 0.3), C.P, 16);
      const hA = sg(u, 0.3, 0.42) * (1 - sg(u, 0.56, 0.66)), rA = sg(u, 0.6, 0.72);
      const H = ['<html>', '  <h1>Example</h1>', '  <p>Welcome…</p>', '  <img src="map.png">', '</html>'];
      for (let i = 0; i < H.length; i++) mono(g, H[i], 90, 180 + i * 34, 17, i === 0 || i === 4 ? '#7cc0ff' : C.ink, 'left', hA);
      txt(g, 'Example', 90, 190, 34, C.ink, 'left', rA, 600);
      for (let i = 0; i < 3; i++) rr(g, 90, 232 + i * 22, [380, 340, 250][i], 10, 5, 'rgba(234,242,255,.22)', null, rA);
      rr(g, 90, 310, 200, 116, 10, 'rgba(78,163,255,.3)', C.A, rA, 1.5); rr(g, 310, 310, 200, 116, 10, 'rgba(123,224,123,.2)', C.P, rA, 1.5);
      txt(g, 'HTML received', 300, 470, 16, C.dim, 'center', hA); txt(g, 'page rendered', 300, 470, 16, C.P, 'center', rA);
    }],
  ] };

  /* ================= 6.1 Automated systems ================= */
  function greenhouse(g, x, y, w, h, heat = 0, warm = 0, lvl = 0.35, a = 1, T = 0) {
    const top = y + h * 0.36, rf = xx => (xx < x + w / 2 ? top - (top - y) * (xx - x) / (w / 2) : top - (top - y) * (x + w - xx) / (w / 2));
    g.save(); g.globalAlpha = cl(a); g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, top); g.lineTo(x + w / 2, y); g.lineTo(x + w, top); g.lineTo(x + w, y + h); g.closePath();
    g.fillStyle = 'rgba(150,220,255,.07)'; g.fill(); if (warm > 0.01) { g.fillStyle = 'rgba(255,154,60,' + (0.16 * warm).toFixed(3) + ')'; g.fill(); }
    g.strokeStyle = '#9fd3ff'; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(); g.restore();
    for (let i = 1; i < 4; i++) { const xx = x + w * i / 4; line(g, xx, rf(xx), xx, y + h, 'rgba(159,211,255,.4)', 1.5, a); }
    line(g, x, top, x + w, top, 'rgba(159,211,255,.4)', 1.5, a); line(g, x - 30, y + h, x + w + 30, y + h, '#6b8f5e', 3, a);
    for (let i = 0; i < 3; i++) {
      const px = x + w * (0.34 + i * 0.16), py = y + h;
      rr(g, px - 14, py - 22, 28, 22, 4, '#8a5a3c', null, a); line(g, px, py - 22, px, py - 74, '#5fbf6a', 3, a);
      g.save(); g.globalAlpha = cl(a); g.fillStyle = '#5fbf6a'; for (let l = 0; l < 3; l++) { g.beginPath(); g.ellipse(px + (l % 2 ? 10 : -10), py - 40 - l * 12, 11, 5, l % 2 ? -0.5 : 0.5, 0, TAU); g.fill(); } g.restore();
    }
    thermo(g, x + 30, y + h - 26, lvl, a); heaterI(g, x + w - 62, y + h - 34, heat, a, T);
  }
  const tY = v => 400 - (v - 16) / 8 * 230;
  function graph(g, x0, x1, a = 1) {
    line(g, x0, 150, x0, 400, C.dim, 2, a); line(g, x0, 400, x1, 400, C.dim, 2, a);
    txt(g, 'temperature / °C', x0 - 6, 132, 15, C.dim, 'left', a); txt(g, 'time', (x0 + x1) / 2, 422, 15, C.dim, 'center', a);
    line(g, x0, tY(22), x1, tY(22), C.e, 2, a, [7, 6]); txt(g, 'stored value 22 °C', x1, tY(22) - 16, 15, C.e, 'right', a);
    for (const v of [18, 20, 22]) mono(g, NUM[v], x0 - 10, tY(v), 13, C.dim, 'right', a);
  }
  const tempAt = v => 18 + 4 * sg(v, 0.1, 0.7);
  const DIG = ['1', '0', '1', '1', '0', '1'];
  const LOOPN = [['sensor', C.A, 290, 150], ['ADC', C.e, 440, 290], ['microprocessor', C.e, 290, 430], ['actuator', C.B, 140, 290]];
  F['cs-control'] = { title: 'Automated systems', scenes: [
    [8, 'An automated system uses sensors, a microprocessor and actuators to control a process without a person needing to do it. Here, it keeps a greenhouse warm.', (g, u, t, T) => {
      head(g, 'automated systems');
      greenhouse(g, 80, 140, 400, 300, 0, 0, 0.35, sg(u, 0, 0.15), T);
      const B = [['sensor', 'measures the temperature', C.A], ['microprocessor', 'compares and decides', C.e], ['actuator', 'switches the heater on or off', C.B]];
      for (let i = 0; i < 3; i++) {
        const a = sg(u, 0.2 + i * 0.18, 0.34 + i * 0.18), y = 160 + i * 110;
        rr(g, 580, y, 310, 70, 14, PANE, B[i][2], a, 2); txt(g, B[i][0], 735, y + 25, 21, B[i][2], 'center', a, 500); txt(g, B[i][1], 735, y + 50, 15, C.dim, 'center', a);
        if (i) K.arrow(g, 735, y - 36, 735, y - 6, B[i][2], a);
      }
    }],
    [8, 'A temperature sensor sends its readings as an analogue signal. An analogue-to-digital converter (ADC) changes them into digital data that the microprocessor can use.', (g, u, t) => {
      head(g, 'sensor to ADC');
      thermo(g, 90, 320, 0.4, 1); txt(g, 'sensor', 90, 370, 17, C.dim);
      const aW = sg(u, 0.05, 0.2), aD = sg(u, 0.35, 0.5);
      curve(g, x => 290 + 34 * Math.sin(x / 26 - t * 3), 130, 380, C.A, 3, aW); txt(g, 'analogue signal', 255, 362, 17, C.A, 'center', aW);
      rr(g, 390, 236, 140, 108, 14, PANE, C.e, sg(u, 0.15, 0.3), 2.5); txt(g, 'ADC', 460, 290, 30, C.e, 'center', sg(u, 0.15, 0.3), 600);
      txt(g, 'analogue-to-digital converter', 460, 372, 15, C.dim, 'center', sg(u, 0.2, 0.35));
      for (let i = 0; i < 6; i++) { const px = 548 + ((i * 30 + t * 60) % 180), e = cl(Math.min((px - 548) / 22, (728 - px) / 22)); mono(g, DIG[i], px, 290, 24, C.e, 'center', aD * e, 700); }
      txt(g, 'digital data', 638, 362, 17, C.e, 'center', aD);
      chipI(g, 830, 290, 100, sg(u, 0.4, 0.55), sg(u, 0.6, 0.7) * 0.5); txt(g, 'micro-', 830, 280, 16, C.ink, 'center', sg(u, 0.4, 0.55)); txt(g, 'processor', 830, 300, 16, C.ink, 'center', sg(u, 0.4, 0.55));
    }],
    [8, 'The microprocessor compares the reading with a stored value. If the temperature is below 22 °C, it sends a signal to the actuator to switch the heater on.', (g, u, t, T) => {
      head(g, 'compare');
      thermo(g, 80, 320, 0.3, 1); txt(g, 'sensor', 80, 370, 17, C.dim);
      tok(g, '18 °C', [110, 270, 360, 270], sg(u, 0.04, 0.22), C.A, 16);
      chipI(g, 480, 280, 220, 1, sg(u, 0.45, 0.55) * 0.5);
      txt(g, 'reading', 400, 214, 16, C.dim, 'left', sg(u, 0.22, 0.3)); mono(g, '18 °C', 560, 214, 20, C.A, 'right', sg(u, 0.22, 0.3), 600);
      txt(g, 'stored value', 400, 248, 16, C.dim, 'left', sg(u, 0.3, 0.38)); mono(g, '22 °C', 560, 248, 20, C.e, 'right', sg(u, 0.3, 0.38), 600);
      mono(g, '18 < 22 ?', 480, 300, 24, C.ink, 'center', sg(u, 0.42, 0.5), 600);
      mono(g, 'yes → heater ON', 480, 338, 18, C.B, 'center', sg(u, 0.52, 0.6), 600);
      tok(g, 'ON', [600, 280, 760, 280], sg(u, 0.62, 0.78), C.B, 16);
      heaterI(g, 830, 290, sg(u, 0.78, 0.84), 1, T); txt(g, 'actuator: heater', 830, 350, 17, C.dim);
    }],
    [9, 'The heater warms the greenhouse. When the reading reaches the stored value, the microprocessor signals the actuator to switch the heater off.', (g, u, t, T) => {
      head(g, 'heater on, then off');
      const temp = tempAt(u), on = u < 0.7 ? 1 : 0;
      greenhouse(g, 60, 150, 400, 290, 1 - sg(u, 0.7, 0.75), sg(u, 0.1, 0.7), 0.3 + 0.35 * (temp - 18) / 4, 1, T);
      graph(g, 560, 900);
      curve(g, x => tY(tempAt((x - 560) / 340)), 560, 900, C.B, 3.5, 1, u);
      chip(g, temp.toFixed(1) + ' °C', 640, 470, C.ink, 1, 18); chip(g, on ? 'heater ON' : 'heater OFF', 820, 470, on ? C.B : C.dim, 1, 18);
    }],
    [8, 'This repeats in a continuous loop: the sensor keeps sending readings, so the temperature is kept close to the stored value without anyone checking it.', (g, u, t) => {
      head(g, 'a continuous loop');
      ring(g, 290, 290, 140, DIM, 1, 2, [6, 8]);
      const an = -PI / 2 + ((t * 0.32) % 1) * TAU; atom(g, 290 + 140 * Math.cos(an), 290 + 140 * Math.sin(an), 10, C.e);
      for (let i = 0; i < 4; i++) { const n = LOOPN[i], w = n[0].length * 10 + 40; rr(g, n[2] - w / 2, n[3] - 22, w, 44, 12, '#0e2a50', n[1], 1, 2); txt(g, n[0], n[2], n[3], 17, n[1], 'center', 1, 500); }
      graph(g, 600, 910, sg(u, 0.1, 0.25));
      curve(g, x => tY(22 + 0.7 * Math.sin((x - 600) / 18)), 600, 910, C.B, 3, sg(u, 0.1, 0.25), sg(u, 0.15, 0.9));
      txt(g, 'kept close to 22 °C', 755, 460, 17, C.ink, 'center', sg(u, 0.75, 0.9));
    }],
  ] };

  /* ================= 7.3 Bubble sort ================= */
  const BS = (() => {
    const a = [5, 2, 8, 1, 4], ev = []; let last = a.length - 1, pass = 0;
    for (;;) {
      pass++; let any = false;
      for (let j = 0; j < last; j++) { const s = a[j] > a[j + 1]; ev.push({ a: a.slice(), j, s, pass, lab: s ? `${a[j]} > ${a[j + 1]}  →  swap` : `${a[j]} < ${a[j + 1]}  →  no swap` }); if (s) { const x = a[j]; a[j] = a[j + 1]; a[j + 1] = x; any = true; } }
      ev[ev.length - 1].last = true; last--; if (!any) break;
    }
    return { ev, end: a.slice() };
  })();
  const sbX = i => 480 + (i - 2) * 124;
  const BORD = [0, 1, 2, 3].map(j => [0, 1, 2, 3, 4].filter(x => x !== j && x !== j + 1).concat([j + 1, j]));
  function bubble(g, k) {
    const n = BS.ev.length, fin = k >= n, e = fin ? n - 1 : Math.floor(k), f = fin ? 1 : k - e, E = BS.ev[e];
    const arr = fin ? BS.end : E.a, sorted = fin ? 5 : E.pass - 1 + (E.last && f > 0.95 ? 1 : 0), sw = !fin && E.s ? sg(f, 0.3, 0.85) : 0;
    for (let o = 0; o < 5; o++) {   // the compared pair is drawn last, the hopping bar on top
      const i = fin ? o : BORD[E.j][o];
      const v = arr[i], cmp = !fin && (i === E.j || i === E.j + 1) && f < 0.95, at = sw > 0.5 ? (i === E.j ? i + 1 : i === E.j + 1 ? i - 1 : i) : i, done = at >= 5 - sorted;
      let x = sbX(i), lift = 0;
      if (sw > 0 && i === E.j) { x = lerp(sbX(i), sbX(i + 1), sw); lift = 60 * Math.sin(PI * sw); }
      if (sw > 0 && i === E.j + 1) x = lerp(sbX(i), sbX(i - 1), sw);
      const h = v * 34, col = done ? C.P : cmp ? (E.s ? C.B : C.e) : C.A;
      if (cmp) glow(g, x, 400 - h / 2 - lift, 80, col, 0.5);
      rr(g, x - 42, 400 - h - lift, 84, h, 10, '#0c2748', null, 1);
      rr(g, x - 42, 400 - h - lift, 84, h, 10, done ? 'rgba(123,224,123,.25)' : cmp ? 'rgba(255,216,74,.2)' : 'rgba(78,163,255,.2)', col, 1, 2.5);
      mono(g, NUM[v], x, 428 - lift, 28, col, 'center', 1, 700);
    }
    if (!fin) { mono(g, E.lab, 480, 470, 20, E.s ? C.B : C.e, 'center', sg(f, 0.05, 0.25), 600); txt(g, 'pass ' + E.pass, 900, 110, 20, C.dim, 'right', 1, 600); }
    return fin;
  }
  const BCODE = prep(['Last ← 5', 'REPEAT', '   Swapped ← FALSE', '   FOR Index ← 1 TO Last - 1', '      IF List[Index] > List[Index + 1]', '         THEN', '            Temp ← List[Index]', '            List[Index] ← List[Index + 1]', '            List[Index + 1] ← Temp', '            Swapped ← TRUE', '      ENDIF', '   NEXT Index', '   Last ← Last - 1', 'UNTIL NOT Swapped']);
  const BNOTES = [[1, 'outer loop: one pass each time'], [3, 'inner loop: compare neighbours'], [9, 'flag: a swap happened'], [13, 'stop when a pass has no swaps']];
  F['cs-bubble'] = { title: 'Bubble sort', scenes: [
    [7, 'A bubble sort compares each pair of neighbouring values and swaps them if they are in the wrong order. 5 is bigger than 2, so they swap.', (g, u) => { head(g, 'bubble sort'); bubble(g, lerp(0, 0.999, sg(u, 0.25, 0.9))); }],
    [8, 'This carries on along the list. At the end of the first pass, the largest value, 8, has bubbled up to the end, where it stays.', (g, u) => { head(g, 'pass 1'); bubble(g, lerp(1, 3.999, sg(u, 0.03, 0.9))); }],
    [9, 'Each pass puts the next largest value into its place, so each pass can stop one position earlier than the one before.', (g, u) => { head(g, 'passes 2 and 3'); bubble(g, lerp(4, 8.999, sg(u, 0.03, 0.95))); }],
    [7, 'In pass 4 there are no swaps, so the list must be in order and the algorithm stops.', (g, u) => {
      head(g, 'no swaps: stop');
      const fin = bubble(g, lerp(9, 10, sg(u, 0.08, 0.55)));
      if (fin) { mono(g, 'no swaps in this pass → sorted', 480, 470, 20, C.P, 'center', sg(u, 0.58, 0.7), 600); }
    }],
    [9, 'In pseudocode, the passes repeat until a pass makes no swaps. A Boolean flag called Swapped records whether any swap happened.', (g, u) => {
      head(g, 'bubble sort in pseudocode');
      const idx = cl(u, 0, 0.999) * 14, hi = Math.floor(idx) + sg(idx % 1, 0.75, 1);
      code(g, BCODE, 70, 110, 18, 26, 500, 1, Math.min(13, hi), 1);
      for (let i = 0; i < 4; i++) { const a = sg(u, 0.1 + i * 0.18, 0.22 + i * 0.18); txt(g, '← ' + BNOTES[i][1], 600, 110 + BNOTES[i][0] * 26, 16, i === 2 ? C.e : C.dim, 'left', a); }
    }],
  ] };

  /* ================= 8.1 Iteration ================= */
  const C_FOR = prep(['FOR Count ← 1 TO 3', '   OUTPUT Count * 2', 'NEXT Count']);
  const C_WHILE = prep(['Total ← 10', 'WHILE Total < 5 DO', '   Total ← Total + 1', 'ENDWHILE', 'OUTPUT Total']);
  const C_REP = prep(['Total ← 10', 'REPEAT', '   Total ← Total + 1', 'UNTIL Total > 5', 'OUTPUT Total']);
  F['cs-loops'] = { title: 'Iteration: loops', scenes: [
    [7, 'A FOR loop is count-controlled: it repeats a set number of times. Here the loop variable, Count, goes from 1 to 3.', (g, u) => {
      head(g, 'FOR loops');
      code(g, C_FOR, 180, 180, 32, 58, 600, sg(u, 0, 0.15), 0, sg(u, 0.2, 0.3));
      const a1 = sg(u, 0.3, 0.42); line(g, 180 + 12 * 32 * CW, 156, 180 + 18 * 32 * CW, 156, C.e, 2, a1); txt(g, 'start and end values', 180 + 15 * 32 * CW, 136, 16, C.e, 'center', a1);
      for (let i = 0; i < 3; i++) { const a = sg(u, 0.5 + i * 0.12, 0.6 + i * 0.12), x = 380 + i * 100; dot(g, x, 420, 26, C.A, a * 0.25); ring(g, x, 420, 26, C.A, a, 2.5); mono(g, NUM[i + 1], x, 421, 22, C.ink, 'center', a, 700); }
      txt(g, 'Count = ', 300, 420, 18, C.dim, 'right', sg(u, 0.5, 0.6));
      txt(g, 'runs 3 times', 760, 420, 20, C.A, 'center', sg(u, 0.84, 0.94));
    }],
    [9, 'A trace table records the values as the code runs. Each time round the loop, Count goes up by 1 and Count times 2 is output: 2, 4 and then 6.', (g, u) => {
      head(g, 'trace table');
      const seg = (u - 0.06) / 0.28, it = Math.max(0, Math.min(2, Math.floor(seg))), f = seg - it, end = u > 0.9;
      const ln = seg < 0 ? 0 : end ? 2 : f < 0.33 ? 0 : f < 0.66 ? 1 : 2;
      code(g, C_FOR, 80, 210, 24, 50, 430, 1, ln, seg < 0 ? 0 : 1);
      const rows = []; for (let r = 0; r < 3; r++) { const v = r < it || (r === it && f > 0.1) || end; const o = r < it || (r === it && f > 0.45) || end; rows.push([v ? r + 1 : ' ', o ? (r + 1) * 2 : ' ']); }
      ttab(g, 600, 190, ['Count', 'OUTPUT'], rows, end ? -1 : it, 1, 130, 50, 26);
      txt(g, 'loop ends after Count = 3', 730, 400, 18, C.P, 'center', sg(u, 0.9, 0.98));
    }],
    [8, 'A WHILE loop is pre-condition: the condition is tested before the loop body runs. If it is false at the start, the body runs zero times.', (g, u) => {
      head(g, 'WHILE: pre-condition');
      const hi = u < 0.22 ? 0 : u < 0.6 ? 1 : 4;
      code(g, C_WHILE, 120, 170, 24, 50, 400, 1, hi, sg(u, 0.04, 0.12));
      chip(g, '10 < 5  →  FALSE', 300, 430, RED, sg(u, 0.3, 0.42), 18);
      const j = sg(u, 0.5, 0.62); poly(g, [100, 220, 78, 220, 78, 370, 100, 370], RED, 3, j, [6, 5]); K.arrow(g, 82, 370, 102, 370, RED, j);
      txt(g, '← skipped', 430, 270, 16, RED, 'left', j);
      rr(g, 620, 190, 260, 170, 16, PANE, DIM, sg(u, 0.6, 0.7), 2); txt(g, 'body ran', 750, 236, 18, C.dim, 'center', sg(u, 0.6, 0.7)); mono(g, '0 times', 750, 290, 38, RED, 'center', sg(u, 0.66, 0.76), 700); mono(g, 'OUTPUT: 10', 750, 334, 17, C.ink, 'center', sg(u, 0.72, 0.82));
    }],
    [8, 'A REPEAT UNTIL loop is post-condition: the condition is tested after the loop body runs. So the body always runs at least once.', (g, u) => {
      head(g, 'REPEAT … UNTIL: post-condition');
      const hi = u < 0.18 ? 0 : u < 0.28 ? 1 : u < 0.5 ? 2 : u < 0.76 ? 3 : 4;
      code(g, C_REP, 120, 170, 24, 50, 400, 1, hi, sg(u, 0.04, 0.12));
      chip(g, 'Total = 11', 300, 430, C.e, sg(u, 0.34, 0.44) * (1 - sg(u, 0.5, 0.56)), 18);
      chip(g, '11 > 5  →  TRUE', 300, 430, C.P, sg(u, 0.56, 0.66), 18);
      rr(g, 620, 190, 260, 170, 16, PANE, DIM, sg(u, 0.7, 0.78), 2); txt(g, 'body ran', 750, 236, 18, C.dim, 'center', sg(u, 0.7, 0.78)); mono(g, '1 time', 750, 290, 38, C.P, 'center', sg(u, 0.74, 0.82), 700); mono(g, 'OUTPUT: 11', 750, 334, 17, C.ink, 'center', sg(u, 0.8, 0.88));
    }],
    [8, 'Use a FOR loop when you know how many times to repeat. Use WHILE or REPEAT UNTIL when it depends on a condition, such as checking that an input is valid.', (g, u) => {
      head(g, 'which loop?');
      const D = [['FOR … NEXT', 'count-controlled', 'a set number of times', C.A], ['WHILE … ENDWHILE', 'pre-condition', 'may run 0 times', C.B], ['REPEAT … UNTIL', 'post-condition', 'runs at least once', C.P]];
      for (let i = 0; i < 3; i++) { const a = sg(u, 0.06 + i * 0.16, 0.22 + i * 0.16), x = 180 + i * 300, y = 150 + (1 - a) * 24; rr(g, x - 135, y, 270, 220, 16, PANE, D[i][3], a, 2); mono(g, D[i][0], x, y + 44, 18, D[i][3], 'center', a, 700); txt(g, D[i][1], x, y + 110, 20, C.ink, 'center', a, 500); txt(g, D[i][2], x, y + 150, 17, C.dim, 'center', a); }
      note(g, 'condition-controlled loops suit input validation', 430, sg(u, 0.7, 0.85), C.ink);
    }],
  ] };

  /* ================= 9.3 SQL ================= */
  const STU = [['S01', 'Aisha', '10A', 82], ['S02', 'Ben', '10B', 65], ['S03', 'Chen', '10A', 91], ['S04', 'Dara', '10C', 58], ['S05', 'Eli', '10B', 74], ['S06', 'Farah', '10C', 70]];
  const SCOL = [['StudentID', 150], ['Name', 170], ['Form', 120], ['Score', 120]], SX0 = 480 - 280;
  const SCX = []; { let x = SX0; for (const c of SCOL) { SCX.push(x + c[1] / 2); x += c[1]; } }
  const Q1 = prep(['SELECT Name, Score FROM Students WHERE Score > 70']);
  const Q2 = prep(['SELECT Name, Score FROM Students', 'WHERE Score > 70', 'ORDER BY Score DESC']);
  const Q3 = prep(['SELECT COUNT(*) FROM Students', 'WHERE Score > 70']), Q4 = prep(['SELECT SUM(Score) FROM Students', 'WHERE Score > 70']);
  const MATCH = [0, 2, 4], SORTED = [1, 0, 2];
  function stuTable(g, y0, rh, a, rowA, colHi, rowHi) {   // rowA(r) and rowHi(r) give 0..1; colHi: bit mask of highlighted columns
    rr(g, SX0, y0, 560, rh * 7, 12, PANE, DIM, a, 2); rr(g, SX0, y0, 560, rh, 12, 'rgba(120,170,255,.14)', null, a);
    for (let c = 0; c < 4; c++) { const on = (colHi >> c) & 1; if (on) rr(g, SCX[c] - SCOL[c][1] / 2 + 3, y0 + 3, SCOL[c][1] - 6, rh * 7 - 6, 8, 'rgba(255,216,74,.08)', C.e, a, 2); txt(g, SCOL[c][0], SCX[c], y0 + rh / 2, 17, on ? C.e : C.ink, 'center', a, 600); }
    for (let r = 0; r < 6; r++) {
      const y = y0 + rh * (r + 1.5), ra = rowA(r), h = rowHi(r);
      if (h > 0.01) rr(g, SX0 + 4, y - rh / 2 + 3, 552, rh - 6, 6, 'rgba(123,224,123,.16)', C.P, a * h, 1.5);
      for (let c = 0; c < 4; c++) mono(g, c === 3 ? NUM[STU[r][3]] : STU[r][c], SCX[c], y, 17, h > 0.5 ? C.P : C.ink, 'center', a * ra, c === 3 ? 600 : 500);
    }
  }
  function resTable(g, x0, y0, order, k, a) {   // two-column result; order: target slot of each matching record; k: 0..1 move to that order
    rr(g, x0, y0, 360, 200, 12, PANE, DIM, a, 2); rr(g, x0, y0, 360, 50, 12, 'rgba(120,170,255,.14)', null, a);
    txt(g, 'Name', x0 + 110, y0 + 25, 18, C.e, 'center', a, 600); txt(g, 'Score', x0 + 270, y0 + 25, 18, C.e, 'center', a, 600);
    for (let i = 0; i < 3; i++) { const r = MATCH[i], s = lerp(i, order[i], k), y = y0 + 75 + s * 50, mv = order[i] === i ? 0 : Math.sin(PI * k), dx = 30 * mv * (order[i] < i ? -1 : 1); if (mv > 0.01) rr(g, x0 + 12 + dx, y - 20, 336, 40, 10, '#0f2c52', C.B, a * cl(mv * 4), 1.5); mono(g, STU[r][1], x0 + 110 + dx, y, 20, C.ink, 'center', a, 500); mono(g, NUM[STU[r][3]], x0 + 270 + dx, y, 20, C.P, 'center', a, 700); }
  }
  F['cs-sql'] = { title: 'SQL queries', scenes: [
    [8, 'A database table holds records in rows and fields in columns. StudentID is the primary key: a value that is different for every record.', (g, u) => {
      head(g, 'a database table');
      txt(g, 'table: Students', SX0 + 560, 112, 18, C.e, 'right', sg(u, 0, 0.1), 600);
      const rec = sg(u, 0.3, 0.42) * (1 - sg(u, 0.5, 0.56)), fld = sg(u, 0.52, 0.6) * (1 - sg(u, 0.68, 0.74));
      stuTable(g, 136, 46, 1, r => sg(u, 0.04 + r * 0.04, 0.14 + r * 0.04), (fld > 0.5 ? 2 : 0) | (u > 0.74 ? 1 : 0), r => (r === 2 ? rec : 0));
      txt(g, '← a record', SX0 + 570, 136 + 46 * 3.5, 17, C.P, 'left', rec);
      txt(g, 'a field ↓', SCX[1], 122, 17, C.e, 'center', fld);
      const pk = sg(u, 0.76, 0.86); keyI(g, SCX[0] - 34, 122, C.e, pk, 0.8); txt(g, 'primary key', SCX[0] - 2, 122, 16, C.e, 'left', pk, 600);
    }],
    [9, 'SELECT lists the fields to show, FROM names the table and WHERE gives the search condition. Only records with a Score greater than 70 are returned.', (g, u) => {
      head(g, 'SELECT … FROM … WHERE');
      code(g, Q1, 480 - 49 * 20 * CW / 2, 112, 20, 30, 0, sg(u, 0, 0.1));
      const scan = r => 0.2 + r * 0.1;
      stuTable(g, 150, 42, 1, r => (u < scan(r) + 0.05 || STU[r][3] > 70 ? 1 : 0.3), u > 0.08 ? 10 : 0, r => (STU[r][3] > 70 ? sg(u, scan(r), scan(r) + 0.05) : 0));
      for (let r = 0; r < 6; r++) { const y = 150 + 42 * (r + 1.5), a = sg(u, scan(r), scan(r) + 0.05); if (STU[r][3] > 70) tick(g, SX0 + 590, y, 9, C.P, a); else cross(g, SX0 + 590, y, 7, RED, a); }
      const p = u > 0.18 && u < 0.82 ? Math.min(5, Math.floor((u - 0.18) / 0.1)) : -1; if (p >= 0) { const y = 150 + 42 * (p + 1.5); K.arrow(g, SX0 - 50, y, SX0 - 12, y, C.e, 1); }
      note(g, 'Score > 70', 474, sg(u, 0.85, 0.95), C.e, 18);
    }],
    [7, 'The query returns three records, showing only the Name and Score fields. Farah is not included, because 70 is not greater than 70.', (g, u) => {
      head(g, 'the result');
      resTable(g, 300, 120, SORTED, 0, sg(u, 0.02, 0.2));
      const f = sg(u, 0.4, 0.55); mono(g, 'Farah', 410, 345, 20, C.dim, 'center', f); mono(g, '70', 570, 345, 20, C.dim, 'center', f); line(g, 360, 345, 610, 345, RED, 3, sg(u, 0.55, 0.65));
      mono(g, '70 > 70 is FALSE', 480, 410, 20, RED, 'center', sg(u, 0.62, 0.74), 600);
    }],
    [8, 'Adding ORDER BY Score DESC sorts the results by Score from highest to lowest. ASC would sort them from lowest to highest.', (g, u) => {
      head(g, 'ORDER BY');
      code(g, Q2, 250, 104, 19, 28, 0, 1);
      resTable(g, 300, 200, SORTED, sg(u, 0.3, 0.7), 1);
      const a = sg(u, 0.7, 0.82); K.arrow(g, 700, 280, 700, 380, C.B, a); txt(g, 'highest', 716, 280, 16, C.B, 'left', a); txt(g, 'lowest', 716, 380, 16, C.B, 'left', a);
    }],
    [8, 'COUNT counts how many records match, and SUM adds up the values in a numeric field. Here COUNT gives 3, and SUM of Score gives 247.', (g, u) => {
      head(g, 'COUNT and SUM');
      const a1 = sg(u, 0.03, 0.15), a2 = sg(u, 0.4, 0.52);
      rr(g, 80, 116, 800, 140, 16, PANE, DIM, a1, 2); code(g, Q3, 110, 156, 20, 32, 0, a1);
      K.arrow(g, 640, 186, 700, 186, C.e, sg(u, 0.18, 0.26)); mono(g, '3', 770, 186, 46, C.e, 'center', sg(u, 0.22, 0.32), 700); txt(g, 'records', 770, 226, 15, C.dim, 'center', sg(u, 0.22, 0.32));
      rr(g, 80, 290, 800, 140, 16, PANE, DIM, a2, 2); code(g, Q4, 110, 330, 20, 32, 0, a2);
      K.arrow(g, 640, 360, 700, 360, C.e, sg(u, 0.56, 0.64)); mono(g, '247', 790, 360, 46, C.e, 'center', sg(u, 0.6, 0.7), 700); txt(g, '82 + 91 + 74', 790, 400, 15, C.dim, 'center', sg(u, 0.68, 0.8));
    }],
  ] };

  /* ================= 10.1 Logic gates ================= */
  function gate(g, type, x, y, a = 1, on = 0) {   // x,y: left edge, middle
    if (a <= 0.01) return;
    if (on) glow(g, x + 50, y, 80, C.e, 0.45 * a);
    g.save(); g.globalAlpha = cl(a); g.beginPath();
    if (type === 'AND') { g.moveTo(x, y - 40); g.lineTo(x + 55, y - 40); g.arc(x + 55, y, 40, -PI / 2, PI / 2); g.lineTo(x, y + 40); g.closePath(); }
    else if (type === 'OR') { g.moveTo(x, y - 40); g.quadraticCurveTo(x + 62, y - 40, x + 100, y); g.quadraticCurveTo(x + 62, y + 40, x, y + 40); g.quadraticCurveTo(x + 24, y, x, y - 40); g.closePath(); }
    else { g.moveTo(x, y - 36); g.lineTo(x + 76, y); g.lineTo(x, y + 36); g.closePath(); }
    g.fillStyle = on ? 'rgba(255,216,74,.16)' : 'rgba(120,170,255,.10)'; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke();
    if (type === 'NOT') { g.beginPath(); g.arc(x + 84, y, 8, 0, TAU); g.fillStyle = '#0b2244'; g.fill(); g.stroke(); }
    g.restore();
    txt(g, type, x + (type === 'NOT' ? 26 : 40), y, 14, C.dim, 'center', a, 600);
  }
  const GOUT = { AND: 95, OR: 100, NOT: 92 }, GIN = { AND: 0, OR: 9, NOT: 0 };
  function wire(g, p, v, a = 1) { if (v) poly(g, p, 'rgba(255,216,74,.22)', 11, a); poly(g, p, v ? C.e : WIRE, v ? 4 : 3, a); }
  function pin(g, x, y, name, v, a = 1, right) { const bx = right ? x + 20 : x - 54; rr(g, bx, y - 17, 34, 34, 8, DEEP, DIM, a, 1.5); txt(g, name, bx + 17, y, 17, C.ink, 'center', a, 600); dot(g, x, y, 15, v ? C.e : '#20375c', a); mono(g, v ? '1' : '0', x, y + 1, 16, v ? '#0b2244' : C.dim, 'center', a, 700); }
  const TT_NOT = [[0, 1], [1, 0]], TT_AND = [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]], TT_OR = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]];
  const TT3 = []; for (let i = 0; i < 8; i++) { const A = (i >> 2) & 1, B = (i >> 1) & 1, Cc = i & 1; TT3.push([A, B, Cc, (A & B) | (1 - Cc)]); }
  function twoIn(g, type, u) {
    const i = Math.min(3, Math.floor(u * 4)), A = (i >> 1) & 1, B = i & 1, X = type === 'AND' ? A & B : A | B, gx = 330;
    wire(g, [170, 250, gx + GIN[type], 250], A); wire(g, [170, 290, gx + GIN[type], 290], B); wire(g, [gx + GOUT[type], 270, 600, 270], X);
    gate(g, type, gx, 270, 1, X); pin(g, 170, 250, 'A', A); pin(g, 170, 290, 'B', B); pin(g, 600, 270, 'X', X, 1, true);
    ttab(g, 700, 170, ['A', 'B', 'X'], type === 'AND' ? TT_AND : TT_OR, i, 1, 60, 40, 22);
    mono(g, type === 'AND' ? 'X = A AND B' : 'X = A OR B', 390, 420, 26, C.ink, 'center', 1, 600);
  }
  F['cs-gates'] = { title: 'Logic gates', scenes: [
    [7, 'A NOT gate has one input and inverts it. An input of 0 gives an output of 1, and an input of 1 gives an output of 0.', (g, u) => {
      head(g, 'NOT');
      const A = Math.floor(u * 4) % 2, X = 1 - A;
      wire(g, [170, 270, 330, 270], A); wire(g, [422, 270, 600, 270], X); gate(g, 'NOT', 330, 270, 1, X); pin(g, 170, 270, 'A', A); pin(g, 600, 270, 'X', X, 1, true);
      ttab(g, 730, 200, ['A', 'X'], TT_NOT, A, 1, 60, 40, 22);
      mono(g, 'X = NOT A', 390, 420, 26, C.ink, 'center', 1, 600);
    }],
    [8, 'An AND gate gives an output of 1 only when both of its inputs are 1.', (g, u) => { head(g, 'AND'); twoIn(g, 'AND', u); }],
    [8, 'An OR gate gives an output of 1 when either input is 1, or when both are.', (g, u) => { head(g, 'OR'); twoIn(g, 'OR', u); }],
    [9, 'Gates join together to make logic circuits. For X = (A AND B) OR NOT C, work out each gate’s output in turn to complete the truth table.', (g, u) => {
      head(g, 'a logic circuit');
      const i = Math.min(7, Math.floor(u * 8)), r = TT3[i], A = r[0], B = r[1], Cc = r[2], P = A & B, Q = 1 - Cc, X = r[3];
      wire(g, [110, 180, 250, 180], A); wire(g, [110, 220, 250, 220], B); wire(g, [110, 380, 250, 380], Cc);
      wire(g, [345, 200, 400, 200, 400, 270, 459, 270], P); wire(g, [342, 380, 400, 380, 400, 310, 459, 310], Q); wire(g, [550, 290, 620, 290], X);
      gate(g, 'AND', 250, 200, 1, P); gate(g, 'NOT', 250, 380, 1, Q); gate(g, 'OR', 450, 290, 1, X);
      pin(g, 110, 180, 'A', A); pin(g, 110, 220, 'B', B); pin(g, 110, 380, 'C', Cc); pin(g, 620, 290, 'X', X, 1, true);
      mono(g, 'A AND B = ' + P, 300, 140, 15, P ? C.e : C.dim, 'center', 1, 600); mono(g, 'NOT C = ' + Q, 300, 440, 15, Q ? C.e : C.dim, 'center', 1, 600);
      ttab(g, 690, 108, ['A', 'B', 'C', 'X'], TT3, i, 1, 54, 38, 19);
    }],
  ] };

  /* scene start times and lengths: films.js only works these out for films that exist when it loads */
  Object.keys(F).forEach(n => { if (n.slice(0, 3) !== 'cs-') return; const f = F[n]; let a = 0; f.scenes.forEach(s => { s.t0 = a; a += s[0]; }); f.dur = a; });
  window.CS_FILMS = { '1.1': ['cs-binary', 'cs-hex'], '2.1': ['cs-packets'], '2.2': ['cs-parity'], '2.3': ['cs-encrypt'], '3.1': ['cs-fde'], '4.1': ['cs-interrupts'], '5.1': ['cs-dns'], '6.1': ['cs-control'], '7.3': ['cs-bubble'], '8.1b': ['cs-loops'], '9.3': ['cs-sql'], '10.1': ['cs-gates'] };
})();
