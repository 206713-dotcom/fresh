/* Fresh Biology films: one short narrated film per syllabus topic, drawn live on a canvas from a scene list
   (extra/tNN.json "film"). Each scene kind has its own animation; captions are real text and the script is
   underneath. Narration uses recorded clips when a film has them (VOICED), otherwise the browser's voice. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ez = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // two looks: films are dark and cinematic, the diagrams in the lessons are light like a good textbook figure
  const THEME = {
    dark: { name: 'dark', bg0: '#041d20', bg1: '#0a3236', glowA: 'rgba(92,214,186,.22)', glowB: 'rgba(255,150,120,.14)', ink: '#f3fffb', soft: '#cfe9e2', dim: '#8db1aa', line: 'rgba(255,255,255,.14)', grid: 'rgba(255,255,255,.07)', panel: 'rgba(255,255,255,.05)', shadow: 'rgba(0,0,0,.30)', on: '#04262a', acc: ['#7ff0cc', '#ff9a7f', '#ffd56b', '#b9a2ff', '#8fd3ff', '#a6e783'] },
    light: { name: 'light', bg0: '#ffffff', bg1: '#eff9f5', glowA: 'rgba(18,160,135,.10)', glowB: 'rgba(240,120,90,.08)', ink: '#0b3532', soft: '#2f5a55', dim: '#6b8b86', line: 'rgba(12,71,68,.16)', grid: 'rgba(12,71,68,.075)', panel: 'rgba(255,255,255,.9)', shadow: 'rgba(12,60,55,.09)', on: '#ffffff', acc: ['#0f9a80', '#e2634a', '#c98f0c', '#6a52d6', '#2683c9', '#3d9a3a'] },
  };
  let P = THEME.dark;
  const K = { bg0: THEME.dark.bg0, bg1: THEME.dark.bg1 };
  const A = i => P.acc[((i % 6) + 6) % 6];
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
  const FONT = (w, px) => `${w} ${px}px Jost, system-ui, sans-serif`;
  const sc = (W, H) => cl(Math.min(W / 760, H / 430), 0.55, 1.5);
  const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

  function lines(g, text, maxW) { const words = String(text == null ? '' : text).split(/\s+/).filter(Boolean), out = []; let line = ''; for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; }
  function fit(g, text, maxW, maxH, px, minPx, w) { for (let p = Math.round(px); p >= minPx; p--) { g.font = FONT(w, p); const L = lines(g, text, maxW); if (L.length * p * 1.2 <= maxH && L.every(l => g.measureText(l).width <= maxW)) return { L, p }; } g.font = FONT(w, minPx); return { L: lines(g, text, maxW), p: minPx }; }
  // a block of wrapped text that shrinks until it fits; x is the centre (or the left edge when al is 'left'), cy the middle
  function textBlock(g, text, x, cy, maxW, maxH, px, col, a = 1, w = 500, al = 'center', minPx = 10) { if (a <= 0 || !text) return 0; const { L, p } = fit(g, text, Math.max(10, maxW), Math.max(p0(minPx), maxH), px, minPx, w); g.save(); g.globalAlpha *= cl(a); g.fillStyle = col; g.font = FONT(w, p); g.textAlign = al; g.textBaseline = 'middle'; const lh = p * 1.2, y0 = cy - (L.length - 1) * lh / 2; L.forEach((l, i) => g.fillText(l, x, y0 + i * lh)); g.restore(); return L.length * lh; }
  const p0 = m => m * 1.2;
  function T(g, s, x, y, col, px, al = 'center', w = 500, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); g.fillStyle = col; g.font = FONT(w, px); g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); }
  function rr(g, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  // a card: soft shadow, a gentle wash of its colour, a thin outline and a coloured strip along the top
  function card(g, x, y, w, h, col, a = 1, r = 16, strip = true) {
    if (a <= 0) return; g.save(); g.globalAlpha *= cl(a);
    g.fillStyle = P.shadow; rr(g, x, y + 5, w, h, r); g.fill();
    const gr = g.createLinearGradient(0, y, 0, y + h); if (P.name === 'dark') { gr.addColorStop(0, rgba(col, 0.2)); gr.addColorStop(1, rgba(col, 0.07)); } else { gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, rgba(col, 0.1)); }
    g.fillStyle = P.name === 'dark' ? '#082b2f' : '#ffffff'; rr(g, x, y, w, h, r); g.fill(); g.fillStyle = gr; g.fill(); g.strokeStyle = rgba(col, P.name === 'dark' ? 0.6 : 0.42); g.lineWidth = 1.5; g.stroke();
    if (strip) { g.save(); rr(g, x, y, w, h, r); g.clip(); g.fillStyle = col; g.fillRect(x, y, w, Math.max(3, h * 0.035)); g.restore(); }
    g.restore();
  }
  function badge(g, x, y, r, col, txt, a = 1, tc) { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); T(g, String(txt), x, y + r * 0.04, tc || P.on, r * 1.05, 'center', 600, a); }
  function glow(g, x, y, r, col, a = 1) { if (a <= 0 || r <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(col, 0.95 * cl(a))); gr.addColorStop(0.3, rgba(col, 0.4 * cl(a))); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  function head(g, x, y, ang, col, s) { g.fillStyle = col; g.beginPath(); g.moveTo(x + Math.cos(ang) * s * 0.35, y + Math.sin(ang) * s * 0.35); g.lineTo(x - s * Math.cos(ang - 0.5), y - s * Math.sin(ang - 0.5)); g.lineTo(x - s * Math.cos(ang + 0.5), y - s * Math.sin(ang + 0.5)); g.closePath(); g.fill(); }
  // an arrow along a gentle curve, with a bead of light running along it while the film plays
  function curve(g, x1, y1, x2, y2, bend, col, a = 1, t = null, w = 2.5) {
    if (a <= 0) return; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, cx = mx - dy / L * bend, cy = my + dx / L * bend, e = cl(a);
    const ex = lerp(x1, x2, e), ey = lerp(y1, y2, e), qx = lerp(x1, cx, e), qy = lerp(y1, cy, e), px2 = lerp(qx, lerp(cx, x2, e), e), py2 = lerp(qy, lerp(cy, y2, e), e);
    g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.globalAlpha *= 0.95; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(qx, qy, px2, py2); g.stroke(); if (e > 0.98) head(g, x2, y2, Math.atan2(y2 - cy, x2 - cx), col, 7 + w * 2.2);
    if (t != null && e > 0.98) { const p = (t * 0.55) % 1, q = 1 - p; glow(g, q * q * x1 + 2 * q * p * cx + p * p * x2, q * q * y1 + 2 * q * p * cy + p * p * y2, 6 + w * 2.5, col, Math.sin(p * Math.PI)); }
    g.restore(); void ex; void ey;
  }
  // the backdrop is drawn once per size and look, then copied each frame; films add a few slow-drifting cells
  const BGC = new Map();
  function paintBg(g, W, H, t) {
    const key = P.name + Math.round(W) + 'x' + Math.round(H); let c = BGC.get(key);
    if (!c) {
      c = document.createElement('canvas'); const d = Math.min(window.devicePixelRatio || 1, 2); c.width = Math.max(1, Math.round(W * d)); c.height = Math.max(1, Math.round(H * d)); const b = c.getContext('2d'); b.scale(d, d);
      const gr = b.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, P.bg0); gr.addColorStop(1, P.bg1); b.fillStyle = gr; b.fillRect(0, 0, W, H);
      let r = b.createRadialGradient(W * 0.1, H * 0.02, 0, W * 0.1, H * 0.02, W * 0.62); r.addColorStop(0, P.glowA); r.addColorStop(1, 'rgba(0,0,0,0)'); b.fillStyle = r; b.fillRect(0, 0, W, H);
      r = b.createRadialGradient(W * 0.94, H, 0, W * 0.94, H, W * 0.55); r.addColorStop(0, P.glowB); r.addColorStop(1, 'rgba(0,0,0,0)'); b.fillStyle = r; b.fillRect(0, 0, W, H);
      b.fillStyle = P.grid; const s = Math.max(16, W / 42); for (let y = s / 2; y < H; y += s) for (let x = s / 2; x < W; x += s) { b.beginPath(); b.arc(x, y, 0.9, 0, TAU); b.fill(); }
      if (BGC.size > 10) BGC.clear(); BGC.set(key, c);
    }
    g.drawImage(c, 0, 0, W, H);
    if (P.name === 'dark' && t != null) for (let i = 0; i < 7; i++) {
      const r = H * (0.05 + 0.035 * (i % 3)), x = ((rnd(i) + t * 0.006 * (1 + i % 3)) % 1) * (W + 2 * r) - r, y = H * (0.1 + 0.8 * rnd(i, 2)) + Math.sin(t * 0.4 + i) * 8;
      g.save(); g.globalAlpha = 0.08; g.strokeStyle = A(i); g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.globalAlpha = 0.06; g.fillStyle = A(i); g.beginPath(); g.arc(x + r * 0.2, y - r * 0.15, r * 0.32, 0, TAU); g.fill(); g.restore();
    }
  }
  function chipW(g, items, px) { g.font = FONT(500, px); return items.map(x => g.measureText(x).width + px * 1.5); }
  function chipRow(g, items, cx, cy, px, cols, a) {
    const ws = chipW(g, items, px), plus = px * 1.6, total = ws.reduce((s, w) => s + w, 0) + plus * Math.max(0, items.length - 1); let x = cx - total / 2; const h = px * 2.1;
    items.forEach((it, i) => { const col = cols[i % cols.length], b = cl(a * 1.6 - i * 0.25); g.save(); g.globalAlpha *= b; g.fillStyle = P.shadow; rr(g, x, cy - h / 2 + 4, ws[i], h, h / 2); g.fill(); g.fillStyle = P.name === 'dark' ? '#082b2f' : '#ffffff'; rr(g, x, cy - h / 2, ws[i], h, h / 2); g.fill(); g.fillStyle = rgba(col, P.name === 'dark' ? 0.22 : 0.12); g.fill(); g.strokeStyle = col; g.lineWidth = 1.6; g.stroke(); g.restore(); T(g, it, x + ws[i] / 2, cy + 1, P.ink, px, 'center', 500, b); x += ws[i]; if (i < items.length - 1) { T(g, '+', x + plus / 2, cy, P.dim, px * 1.1, 'center', 400, b); x += plus; } });
    return total;
  }

  const DRAW = {
    title(g, W, H, s, u, t) {
      const S = sc(W, H), n = s.art ? 0 : 44, amp = H * 0.07, cy = H * 0.82, mx = s.art ? W * 0.305 : W / 2, tw = s.art ? W * 0.5 : W * 0.82;   // with a cover picture the words sit on its left
      for (let i = 0; i < n; i++) { const x = W * (i + 0.5) / n, ph = i * 0.42 + (t || 0) * 1.1, z = Math.cos(ph), y1 = cy + Math.sin(ph) * amp, y2 = cy - Math.sin(ph) * amp, a = ez(u * 3 - i / n) * 0.75; if (a <= 0) continue; g.save(); g.globalAlpha *= a * 0.6; if (i % 2 === 0) { g.strokeStyle = P.line; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y1); g.lineTo(x, y2); g.stroke(); } g.globalAlpha *= 0.6 + 0.4 * z; g.fillStyle = A(0); g.beginPath(); g.arc(x, y1, Math.max(1, 3.2 * S + 1.4 * z), 0, TAU); g.fill(); g.globalAlpha = a * 0.6 * (0.6 - 0.4 * z); g.fillStyle = A(1); g.beginPath(); g.arc(x, y2, Math.max(1, 3.2 * S - 1.4 * z), 0, TAU); g.fill(); g.restore(); }
      const a = ez(u * 2.2), b = ez(u * 2.2 - 0.35);
      g.save(); try { g.letterSpacing = '3px'; } catch (e) { } T(g, 'FRESH BIOLOGY', mx, H * (s.art ? 0.155 : 0.24), A(0), Math.max(10, 13 * S), 'center', 600, a); g.restore();
      textBlock(g, s.title || '', mx, H * (s.art ? 0.37 : 0.41) + (1 - a) * 12, tw, H * (s.art ? 0.3 : 0.27), (s.art ? 50 : 56) * S, P.ink, a, 400, 'center', 18);
      const uw = W * 0.12 * b; if (uw > 1) { const gr = g.createLinearGradient(mx - uw, 0, mx + uw, 0); gr.addColorStop(0, A(0)); gr.addColorStop(1, A(1)); g.save(); g.globalAlpha *= b; g.fillStyle = gr; rr(g, mx - uw, H * (s.art ? 0.55 : 0.575), uw * 2, Math.max(3, 4 * S), 2); g.fill(); g.restore(); }
      textBlock(g, s.sub || '', mx, H * (s.art ? 0.64 : 0.665), s.art ? tw * 0.96 : W * 0.7, H * (s.art ? 0.13 : 0.1), 21 * S, P.soft, b, 400, 'center', 11);
    },
    list(g, W, H, s, u) {
      const S = sc(W, H), it = s.items || [], n = Math.max(1, it.length), two = n > 4 && W >= 540, cols = two ? 2 : 1, rows = Math.ceil(n / cols), gap = H * 0.035, cg = W * 0.03;
      const colW = (W * 0.86 - (cols - 1) * cg) / cols, rowH = Math.min(H * 0.17, (H * 0.84 - (rows - 1) * gap) / rows), y0 = (H - (rows * rowH + (rows - 1) * gap)) / 2;
      it.forEach((x, i) => { const c = two ? Math.floor(i / rows) : 0, r = two ? i % rows : i, a = ez(u * (n + 1.2) - i * 0.9), xx = W * 0.07 + c * (colW + cg) - (1 - a) * 30, yy = y0 + r * (rowH + gap), br = Math.min(rowH * 0.28, 17 * S);
        card(g, xx, yy, colW, rowH, A(i), a, 14, false); g.save(); g.globalAlpha *= a; g.fillStyle = A(i); rr(g, xx, yy, Math.max(4, 5 * S), rowH, 3); g.fill(); g.restore();
        badge(g, xx + 16 * S + br, yy + rowH / 2, br, A(i), i + 1, a); textBlock(g, x, xx + 28 * S + br * 2, yy + rowH / 2, colW - 40 * S - br * 2, rowH * 0.86, 21 * S, P.ink, a, 500, 'left', 10); });
    },
    flow(g, W, H, s, u, t) {
      const S = sc(W, H), st = s.steps || [], n = Math.max(1, st.length), horiz = W / H > 1.25 && (W >= 620 ? n <= 6 : n <= 4);
      if (horiz) {
        const gap = Math.max(22, W * 0.045), bw = Math.min((W * 0.9 - (n - 1) * gap) / n, 230 * S), bh = Math.min(H * 0.42, bw * 1.0), x0 = (W - (n * bw + (n - 1) * gap)) / 2, y = H * 0.5 - bh / 2;
        st.forEach((x, i) => { const a = ez(u * (n + 1) - i * 0.9), xx = x0 + i * (bw + gap), yy = y + (1 - a) * 14, br = 15 * S;
          card(g, xx, yy, bw, bh, A(i), a); badge(g, xx + bw / 2, yy, br, A(i), i + 1, a); textBlock(g, x, xx + bw / 2, yy + bh / 2 + br * 0.45, bw - 18 * S, bh - br * 2.4, 20 * S, P.ink, a, 500, 'center', 10);
          if (i < n - 1) curve(g, xx + bw + 3, H * 0.5, xx + bw + gap - 3, H * 0.5, 0, A(i), ez(u * (n + 1) - i * 0.9 - 0.7), t, 2.5 * S); });
      } else {
        const gap = H * 0.05, bw = Math.min(W * 0.78, 520 * S), bh = Math.min(H * 0.2, (H * 0.9 - (n - 1) * gap) / n), xx0 = (W - bw) / 2, y0 = (H - (n * bh + (n - 1) * gap)) / 2;
        st.forEach((x, i) => { const a = ez(u * (n + 1) - i * 0.9), yy = y0 + i * (bh + gap), xx = xx0 - (1 - a) * 24, br = Math.min(bh * 0.3, 14 * S);
          card(g, xx, yy, bw, bh, A(i), a, 12, false); badge(g, xx + 12 * S + br, yy + bh / 2, br, A(i), i + 1, a); textBlock(g, x, xx + 24 * S + br * 2, yy + bh / 2, bw - 36 * S - br * 2, bh * 0.86, 19 * S, P.ink, a, 500, 'left', 9);
          if (i < n - 1) curve(g, W / 2, yy + bh + 2, W / 2, yy + bh + gap - 2, 0, A(i), ez(u * (n + 1) - i * 0.9 - 0.7), t, 2 * S); });
      }
    },
    cycle(g, W, H, s, u, t) {
      const S = sc(W, H), st = s.steps || [], n = Math.max(1, st.length), cx = W / 2, cy = H * 0.52, rx = W * 0.33, ry = H * 0.34, bw = Math.min(W * 0.25, 200 * S), bh = Math.min(H * 0.18, 66 * S), pt = an => [cx + Math.cos(an) * rx, cy + Math.sin(an) * ry];
      g.save(); g.globalAlpha *= 0.45 * ez(u * 2); g.strokeStyle = P.line; g.lineWidth = 12 * S; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.stroke(); g.restore();
      for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i / n * TAU, span = TAU / n, a = ez(u * (n + 1) - i * 0.9 - 0.4); if (a <= 0) continue; const from = a0 + span * 0.3, to = a0 + span * (0.3 + 0.4 * a), col = A(i); g.save(); g.strokeStyle = col; g.lineWidth = 3 * S; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 24; k++) { const an = lerp(from, to, k / 24), [x, y] = pt(an); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); const [hx, hy] = pt(to), [bx, by] = pt(to - 0.02); if (a > 0.98) head(g, hx, hy, Math.atan2(hy - by, hx - bx), col, 9 + 4 * S); g.restore(); }
      if (t != null) { const an = -Math.PI / 2 + (t * 0.45) % TAU, [ox, oy] = pt(an); glow(g, ox, oy, 15 * S, A(2), ez(u * 2 - 0.6)); }
      g.save(); g.globalAlpha *= 0.35 * ez(u * 2); g.strokeStyle = A(0); g.lineWidth = 2.5 * S; g.beginPath(); g.arc(cx, cy, 16 * S, -0.3, TAU - 1.2); g.stroke(); head(g, cx + Math.cos(TAU - 1.2) * 16 * S, cy + Math.sin(TAU - 1.2) * 16 * S, TAU - 1.2 + Math.PI / 2, A(0), 8 * S); g.restore();
      st.forEach((x, i) => { const an = -Math.PI / 2 + i / n * TAU, a = ez(u * (n + 1) - i * 0.9), [px, py] = pt(an); card(g, px - bw / 2, py - bh / 2, bw, bh, A(i), a, 14); textBlock(g, x, px, py + 1, bw - 16 * S, bh * 0.82, 18 * S, P.ink, a, 500, 'center', 9); });
    },
    compare(g, W, H, s, u) {
      const S = sc(W, H), gap = W * 0.06, pw = (W * 0.88 - gap) / 2, ph = H * 0.8, y = H * 0.1;
      [[s.left, 0], [s.right, 1]].forEach(([side, k]) => { if (!side) return; const col = A(k), a = ez(u * 2.4 - k * 0.6), x = W * 0.06 + k * (pw + gap), yy = y + (1 - a) * 16, hh = ph * 0.2;
        card(g, x, yy, pw, ph, col, a, 18, false); g.save(); g.globalAlpha *= a; rr(g, x, yy, pw, ph, 18); g.clip(); g.fillStyle = rgba(col, P.name === 'dark' ? 0.3 : 0.14); g.fillRect(x, yy, pw, hh); g.fillStyle = col; g.fillRect(x, yy + hh - 2, pw, 2); g.restore();
        textBlock(g, side.title || '', x + pw / 2, yy + hh / 2, pw - 28 * S, hh * 0.86, 24 * S, P.name === 'dark' ? col : P.ink, a, 600, 'center', 11);
        const items = side.items || [], m = Math.max(1, items.length), rowH = Math.min((ph - hh - 16 * S) / m, 64 * S);
        items.forEach((it, i) => { const b = ez(u * 4 - k - i * 0.45), cy = yy + hh + 10 * S + i * rowH + rowH / 2; g.save(); g.globalAlpha *= b; g.fillStyle = rgba(col, 0.22); g.beginPath(); g.arc(x + 24 * S, cy, 9 * S, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x + 24 * S, cy, 4 * S, 0, TAU); g.fill(); g.restore(); textBlock(g, it, x + 42 * S, cy, pw - 58 * S, rowH * 0.92, 19 * S, P.ink, b, 400, 'left', 9); }); });
      if (s.left && s.right) badge(g, W / 2, y + ph * 0.1, 17 * S, P.name === 'dark' ? '#f3fffb' : '#0b3532', 'vs', ez(u * 2 - 0.8), P.name === 'dark' ? '#04262a' : '#ffffff');
    },
    equation(g, W, H, s, u, t) {
      const S = sc(W, H), L = (s.lhs || []).map(String), R = (s.rhs || []).map(String), a = ez(u * 2), b = ez(u * 2 - 0.6), c = ez(u * 2 - 1), lc = [A(0), A(4)], rc = [A(1), A(2)];
      let px = 22 * S; g.font = FONT(500, px); if (s.over) g.font = FONT(600, 15 * S);
      const ow = s.over ? (g.font = FONT(600, Math.max(10, 15 * S)), g.measureText(s.over).width + 30 * S) : 0, aw = Math.max(110 * S, ow + 20 * S);
      const rowW = (items, p) => chipW(g, items, p).reduce((x, y) => x + y, 0) + p * 1.6 * Math.max(0, items.length - 1);
      let horiz = false; for (let p = px; p >= 12; p--) { if (rowW(L, p) + rowW(R, p) + aw + 40 * S <= W * 0.94) { px = p; horiz = true; break; } }
      if (horiz) {
        const lw = rowW(L, px), rw = rowW(R, px), x0 = (W - (lw + rw + aw + 40 * S)) / 2, ax0 = x0 + lw + 20 * S, ax1 = ax0 + aw, cy = H * 0.5;
        chipRow(g, L, x0 + lw / 2, cy, px, lc, a); chipRow(g, R, ax1 + 20 * S + rw / 2, cy, px, rc, c); eqArrow(g, ax0, cy, ax1, cy, s.over, b, t, S);
      } else {
        let p1 = 22 * S; while (p1 > 10 && Math.max(rowW(L, p1), rowW(R, p1)) > W * 0.92) p1--;
        chipRow(g, L, W / 2, H * 0.24, p1, lc, a); eqArrow(g, W / 2, H * 0.36, W / 2, H * 0.64, s.over, b, t, S); chipRow(g, R, W / 2, H * 0.77, p1, rc, c);
      }
    },
    graph(g, W, H, s, u, t) {
      const S = sc(W, H), x0 = W * 0.15, y0 = H * 0.8, w = W * 0.76, h = H * 0.64, a0 = ez(u * 3);
      g.save(); g.globalAlpha *= a0; g.fillStyle = P.panel; rr(g, x0 - W * 0.05, y0 - h - H * 0.07, w + W * 0.08, h + H * 0.17, 14); g.fill(); g.strokeStyle = P.line; g.lineWidth = 1; g.stroke();
      g.strokeStyle = P.grid; g.lineWidth = 1; for (let i = 1; i <= 4; i++) { g.beginPath(); g.moveTo(x0, y0 - h * i / 4.3); g.lineTo(x0 + w, y0 - h * i / 4.3); g.stroke(); } for (let i = 1; i <= 5; i++) { g.beginPath(); g.moveTo(x0 + w * i / 5.3, y0); g.lineTo(x0 + w * i / 5.3, y0 - h); g.stroke(); }
      g.strokeStyle = P.soft; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0 - h); g.lineTo(x0, y0); g.lineTo(x0 + w, y0); g.stroke(); head(g, x0, y0 - h - 2, -Math.PI / 2, P.soft, 9); head(g, x0 + w + 2, y0, 0, P.soft, 9); g.restore();
      g.save(); g.translate(x0 - 22 * S, y0 - h / 2); g.rotate(-Math.PI / 2); textBlock(g, s.y || '', 0, 0, h, 22 * S, 15 * S, P.soft, a0, 500, 'center', 9); g.restore();
      textBlock(g, s.x || '', x0 + w / 2, y0 + 22 * S, w, 22 * S, 15 * S, P.soft, a0, 500, 'center', 9);
      const f = { 'rise-plateau': v => 1 - Math.exp(-v * 4), peak: v => Math.max(0, v < 0.6 ? Math.pow(v / 0.6, 1.5) : 1 - Math.pow((v - 0.6) / 0.3, 2)), rise: v => v, fall: v => 1 - v, sigmoid: v => 1 / (1 + Math.exp(-12 * (v - 0.45))) }[s.shape] || (v => v);
      const Y = v => y0 - cl(f(v)) * h * 0.9, end = ez(u * 1.6), N = Math.max(2, Math.round(90 * end));
      if (end > 0.01) {
        g.save(); g.beginPath(); g.moveTo(x0, y0); for (let i = 0; i <= N; i++) { const v = i / 90; g.lineTo(x0 + v * w, Y(v)); } g.lineTo(x0 + (N / 90) * w, y0); g.closePath(); const fg = g.createLinearGradient(0, y0 - h, 0, y0); fg.addColorStop(0, rgba(A(0), P.name === 'dark' ? 0.35 : 0.22)); fg.addColorStop(1, rgba(A(0), 0)); g.fillStyle = fg; g.fill();
        const sg = g.createLinearGradient(x0, 0, x0 + w, 0); sg.addColorStop(0, A(0)); sg.addColorStop(1, A(4)); g.strokeStyle = sg; g.lineWidth = 4 * S; g.lineJoin = g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= N; i++) { const v = i / 90; i ? g.lineTo(x0 + v * w, Y(v)) : g.moveTo(x0 + v * w, Y(v)); } g.stroke(); g.restore();
        if (end < 0.999) glow(g, x0 + (N / 90) * w, Y(N / 90), 14 * S, A(4), 1);
      }
      (s.marks || []).forEach(([p, lab], i) => { const a = ez(u * 2.4 - 1 - i * 0.3); if (a <= 0) return; const xx = x0 + p * w, yy = Y(p), col = A(1 + i % 3);
        g.save(); g.globalAlpha *= a * 0.7; g.strokeStyle = col; g.setLineDash([4, 5]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx, y0); g.stroke(); g.restore();
        g.save(); g.globalAlpha *= a; g.fillStyle = col; g.beginPath(); g.arc(xx, yy, 6 * S, 0, TAU); g.fill(); g.fillStyle = P.name === 'dark' ? '#04262a' : '#fff'; g.beginPath(); g.arc(xx, yy, 2.5 * S, 0, TAU); g.fill(); g.restore();
        g.font = FONT(600, Math.max(10, 14 * S)); const tw = Math.min(W * 0.3, g.measureText(lab).width + 18 * S), th = 24 * S, above = yy - h * 0.1 > y0 - h, ly = above ? yy - 22 * S : yy + 22 * S, lx = cl(xx, x0 + tw / 2, x0 + w - tw / 2);
        g.save(); g.globalAlpha *= a; g.fillStyle = P.name === 'dark' ? '#082b2f' : '#fff'; rr(g, lx - tw / 2, ly - th / 2, tw, th, th / 2); g.fill(); g.strokeStyle = col; g.lineWidth = 1.5; g.stroke(); g.restore(); textBlock(g, lab, lx, ly + 1, tw - 10 * S, th, 14 * S, P.ink, a, 600, 'center', 9); });
    },
    particles(g, W, H, s, u, t) {
      const S = sc(W, H), mode = s.mode || 'diffusion', mx = W / 2, top = H * 0.17, bot = H * 0.8, lx = W * 0.05, rx = W * 0.95, mg = 14 * S, T0 = t || 0, a0 = ez(u * 3);
      const solCol = A(2), watCol = A(4), bigCol = A(3);
      [[lx, mx - mg - lx, 0], [mx + mg, rx - mx - mg, 1]].forEach(([x, w, k]) => { g.save(); g.globalAlpha *= a0; const tint = mode === 'diffusion' ? (k ? 0.05 : 0.14) : mode === 'active' ? (k ? 0.14 : 0.05) : 0.08; g.fillStyle = rgba(mode === 'osmosis' ? watCol : solCol, tint); rr(g, x, top, w, bot - top, 16); g.fill(); g.strokeStyle = P.line; g.lineWidth = 1; g.stroke(); g.restore(); });
      textBlock(g, s.left || '', (lx + mx - mg) / 2, H * 0.09, mx - lx - mg - 10, H * 0.1, 17 * S, P.ink, a0, 600, 'center', 9); textBlock(g, s.right || '', (mx + mg + rx) / 2, H * 0.09, rx - mx - mg - 10, H * 0.1, 17 * S, P.ink, a0, 600, 'center', 9);
      // the membrane: a bilayer of phosphate heads with their tails pointing inwards
      g.save(); g.globalAlpha *= a0; for (let y = top + 4; y < bot - 2; y += 9 * S) { g.strokeStyle = rgba(A(0), 0.55); g.lineWidth = 1.2; g.beginPath(); g.moveTo(mx - 6 * S, y); g.lineTo(mx - 1.5 * S, y); g.moveTo(mx + 1.5 * S, y); g.lineTo(mx + 6 * S, y); g.stroke(); g.fillStyle = A(0); g.beginPath(); g.arc(mx - 7.5 * S, y, 3 * S, 0, TAU); g.arc(mx + 7.5 * S, y, 3 * S, 0, TAU); g.fill(); } g.restore();
      const cyC = (top + bot) / 2; if (mode === 'active') { g.save(); g.globalAlpha *= a0; g.fillStyle = rgba(bigCol, 0.9); rr(g, mx - 14 * S, cyC - 30 * S, 28 * S, 60 * S, 12 * S); g.fill(); g.fillStyle = P.name === 'dark' ? '#082b2f' : '#fff'; rr(g, mx - 5 * S, cyC - 22 * S, 10 * S, 44 * S, 5 * S); g.fill(); g.restore(); }
      const inBox = (k, rx0, ry0) => [k ? lerp(mx + mg + 10 * S, rx - 10 * S, rx0) : lerp(lx + 10 * S, mx - mg - 10 * S, rx0), lerp(top + 12 * S, bot - 12 * S, ry0)];
      const jig = (i, amp) => [Math.sin(T0 * 1.7 + i * 2.1) * amp, Math.cos(T0 * 1.3 + i * 1.7) * amp];
      const dot = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.35, 0, TAU); g.fill(); };
      g.save(); g.globalAlpha *= a0;
      if (mode === 'osmosis') {
        for (let i = 0; i < 64; i++) { const start = i < 44 ? 0 : 1, cross = start === 0 && rnd(i, 3) < 0.36, c0 = 0.12 + 0.6 * rnd(i, 4), p = cross ? ez((u - c0) / 0.22) : 0; const [ax, ay] = inBox(start, rnd(i, 5), rnd(i, 6)), [bx, by] = inBox(1, rnd(i, 7), rnd(i, 8)); let x = lerp(ax, bx, p), y = lerp(ay, by, p); const [jx, jy] = jig(i, 4 * S); dot(x + jx, y + jy, 3.4 * S, watCol); }
        for (let i = 0; i < 18; i++) { const k = i < 4 ? 0 : 1, [x, y] = inBox(k, rnd(i, 9) * 0.85 + 0.07, rnd(i, 10)), [jx, jy] = jig(i + 70, 2.5 * S); dot(x + jx, y + jy, 8 * S, bigCol); }
      } else if (mode === 'active') {
        for (let i = 0; i < 42; i++) { const start = i < 14 ? 0 : 1, k = i, cross = start === 0 && k < 9, c0 = 0.08 + k * 0.085; let p = cross ? cl((u - c0) / 0.12) : 0; const [ax, ay] = inBox(start, rnd(i, 5), rnd(i, 6)), [bx, by] = inBox(1, rnd(i, 7), rnd(i, 8)); let x, y; if (p <= 0) { x = ax; y = ay; } else if (p < 0.5) { const q = ez(p * 2); x = lerp(ax, mx, q); y = lerp(ay, cyC, q); } else { const q = ez((p - 0.5) * 2); x = lerp(mx, bx, q); y = lerp(cyC, by, q); } const [jx, jy] = p > 0 && p < 1 ? [0, 0] : jig(i, 3.5 * S); dot(x + jx, y + jy, 4.4 * S, solCol); if (p > 0.3 && p < 0.7) glow(g, mx, cyC, 34 * S, A(1), Math.sin((p - 0.3) / 0.4 * Math.PI)); }
      } else {
        for (let i = 0; i < 56; i++) { const start = i < 46 ? 0 : 1, cross = start === 0 ? rnd(i, 3) < 0.42 : rnd(i, 3) < 0.25, c0 = 0.1 + 0.65 * rnd(i, 4), p = cross ? ez((u - c0) / 0.2) : 0; const [ax, ay] = inBox(start, rnd(i, 5), rnd(i, 6)), [bx, by] = inBox(1 - start, rnd(i, 7), rnd(i, 8)); const [jx, jy] = jig(i, 4 * S); dot(lerp(ax, bx, p) + jx, lerp(ay, by, p) + jy, 4.4 * S, solCol); }
      }
      g.restore();
      const b = ez(u * 2 - 0.8), lab = mode === 'osmosis' ? 'net movement of water' : mode === 'active' ? 'against the gradient · uses energy' : 'net movement, down the gradient';
      curve(g, W * 0.36, H * 0.87, W * 0.64, H * 0.87, 0, mode === 'active' ? A(1) : A(0), b, t, 3 * S); textBlock(g, lab, W / 2, H * 0.945, W * 0.8, H * 0.07, 14 * S, P.soft, b, 500, 'center', 9);
    },
    cell(g, W, H, s, u, t) {
      const S = sc(W, H), type = s.cellType || 'animal', cx = W * 0.5, cy = H * 0.53, a = ez(u * 2), T0 = t || 0, at = {};
      const rib = (n, ok, RX, RY) => { for (let i = 0, k = 0; i < 400 && k < n; i++) { const px = cx + (rnd(i, 21) - 0.5) * 2 * RX, py = cy + (rnd(i, 22) - 0.5) * 2 * RY; if (!ok(px, py)) continue; g.fillStyle = A(2); g.beginPath(); g.arc(px, py, 2.1 * S, 0, TAU); g.fill(); if (!k) at.ribo = [px, py]; k++; } };
      const mito = (x, y, ang, sz) => { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = rgba(A(1), 0.35); g.strokeStyle = A(1); g.lineWidth = 2 * S; g.beginPath(); g.ellipse(0, 0, sz, sz * 0.48, 0, 0, TAU); g.fill(); g.stroke(); g.lineWidth = 1.4 * S; g.beginPath(); for (let k = 0; k <= 8; k++) { const xx = -sz * 0.75 + k * sz * 0.19; g.lineTo(xx, (k % 2 ? 1 : -1) * sz * 0.26); } g.stroke(); g.restore(); };
      const nucleus = (x, y, r) => { const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r); gr.addColorStop(0, rgba(A(3), 0.45)); gr.addColorStop(1, rgba(A(3), 0.2)); g.fillStyle = gr; g.strokeStyle = A(3); g.lineWidth = 2.5 * S; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke(); g.strokeStyle = rgba(A(3), 0.7); g.lineWidth = 1.2 * S; for (let k = 0; k < 4; k++) { g.beginPath(); for (let j = 0; j <= 10; j++) { const v = j / 10; g.lineTo(x - r * 0.6 + v * r * 1.2, y - r * 0.45 + k * r * 0.3 + Math.sin(v * 9 + k + T0 * 0.6) * r * 0.08); } g.stroke(); } g.fillStyle = A(3); g.beginPath(); g.arc(x + r * 0.25, y + r * 0.1, r * 0.2, 0, TAU); g.fill(); at.nucleus = [x, y]; };
      g.save(); g.globalAlpha *= a;
      if (type === 'plant') {
        const rx = Math.min(W * 0.25, H * 0.62), ry = H * 0.34, w0 = 9 * S;
        g.fillStyle = rgba(A(5), 0.18); rr(g, cx - rx, cy - ry, rx * 2, ry * 2, 14 * S); g.fill(); g.strokeStyle = A(5); g.lineWidth = w0; g.stroke(); at.wall = [cx - rx * 0.3, cy - ry];
        g.fillStyle = rgba(A(0), P.name === 'dark' ? 0.14 : 0.09); rr(g, cx - rx + w0, cy - ry + w0, rx * 2 - 2 * w0, ry * 2 - 2 * w0, 9 * S); g.fill(); g.strokeStyle = A(0); g.lineWidth = 2 * S; g.stroke(); at.membrane = [cx + rx - w0, cy + ry * 0.35]; at.cyto = [cx - rx * 0.7, cy + ry * 0.62];
        const vg = g.createLinearGradient(0, cy - ry * 0.55, 0, cy + ry * 0.55); vg.addColorStop(0, rgba(A(4), 0.3)); vg.addColorStop(1, rgba(A(4), 0.14)); g.fillStyle = vg; rr(g, cx - rx * 0.42, cy - ry * 0.52, rx * 1.05, ry * 1.04, 22 * S); g.fill(); g.strokeStyle = A(4); g.lineWidth = 2 * S; g.stroke(); at.vacuole = [cx + rx * 0.1, cy];
        nucleus(cx - rx * 0.68, cy - ry * 0.48, ry * 0.2);
        const CH = [[-0.68, 0.2], [-0.66, 0.6], [-0.3, 0.75], [0.15, 0.76], [0.6, 0.72], [0.75, 0.3], [0.74, -0.2], [0.7, -0.65], [0.25, -0.75], [-0.2, -0.76]];
        CH.forEach(([fx, fy], k) => { const x = cx + fx * rx, y = cy + fy * ry, ang = Math.atan2(fy, fx) + Math.PI / 2; g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = rgba(A(5), 0.55); g.strokeStyle = A(5); g.lineWidth = 1.5 * S; g.beginPath(); g.ellipse(0, 0, 13 * S, 6.5 * S, 0, 0, TAU); g.fill(); g.stroke(); g.strokeStyle = rgba(P.name === 'dark' ? '#ffffff' : '#1f5e1d', 0.55); g.lineWidth = 1; for (let j = -1; j <= 1; j++) { g.beginPath(); g.moveTo(j * 5 * S - 2 * S, -2.5 * S); g.lineTo(j * 5 * S - 2 * S, 2.5 * S); g.stroke(); } g.restore(); if (k === 6) at.chloro = [x, y]; });
        mito(cx - rx * 0.62, cy + ry * 0.35, 0.5, 11 * S); at.mito = [cx - rx * 0.62, cy + ry * 0.35];
        rib(14, (x, y) => (Math.abs(x - cx) < rx * 0.85 && Math.abs(y - cy) < ry * 0.85) && !(x > cx - rx * 0.48 && x < cx + rx * 0.7 && Math.abs(y - cy) < ry * 0.6), rx, ry);
      } else if (type === 'bacterium') {
        const rx = Math.min(W * 0.27, H * 0.75), ry = H * 0.19;
        const fl = (sgn) => { g.strokeStyle = A(2); g.lineWidth = 2.2 * S; g.beginPath(); for (let k = 0; k <= 30; k++) { const v = k / 30, x = cx + sgn * (rx + v * W * 0.12), y = cy + Math.sin(v * 12 - T0 * 4 * sgn) * ry * 0.22 * v; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
        fl(1); at.flag = [cx + rx + W * 0.06, cy];
        g.fillStyle = rgba(A(5), 0.16); rr(g, cx - rx, cy - ry, rx * 2, ry * 2, ry); g.fill(); g.strokeStyle = A(5); g.lineWidth = 6 * S; g.stroke(); at.wall = [cx - rx * 0.2, cy - ry];
        g.fillStyle = rgba(A(0), P.name === 'dark' ? 0.14 : 0.09); rr(g, cx - rx + 6 * S, cy - ry + 6 * S, rx * 2 - 12 * S, ry * 2 - 12 * S, ry - 6 * S); g.fill(); g.strokeStyle = A(0); g.lineWidth = 1.8 * S; g.stroke(); at.membrane = [cx + rx * 0.5, cy + ry - 6 * S]; at.cyto = [cx - rx * 0.7, cy + ry * 0.35];
        g.strokeStyle = A(3); g.lineWidth = 2.2 * S; g.beginPath(); for (let k = 0; k <= 80; k++) { const an = k / 80 * TAU, r = 1 + 0.18 * Math.sin(an * 7 + T0 * 0.5) + 0.1 * Math.sin(an * 3); const x = cx - rx * 0.05 + Math.cos(an) * rx * 0.38 * r, y = cy + Math.sin(an) * ry * 0.45 * r; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.stroke(); at.dna = [cx - rx * 0.05, cy - ry * 0.45];
        [[0.62, -0.3], [0.7, 0.32], [-0.68, -0.2]].forEach(([fx, fy], k) => { g.strokeStyle = A(1); g.lineWidth = 2 * S; g.beginPath(); g.arc(cx + fx * rx, cy + fy * ry, 7 * S, 0, TAU); g.stroke(); if (!k) at.plasmid = [cx + fx * rx, cy + fy * ry]; });
        rib(16, (x, y) => Math.abs(x - cx) < rx * 0.85 && Math.abs(y - cy) < ry * 0.7 && Math.hypot((x - cx) / (rx * 0.45), (y - cy) / (ry * 0.6)) > 1, rx, ry);
      } else {
        const rx = Math.min(W * 0.23, H * 0.58), ry = H * 0.34;
        g.beginPath(); for (let k = 0; k <= 72; k++) { const an = k / 72 * TAU, r = 1 + 0.035 * Math.sin(an * 3 + T0 * 0.8) + 0.025 * Math.sin(an * 5 - T0 * 0.5), x = cx + Math.cos(an) * rx * r, y = cy + Math.sin(an) * ry * r; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath();
        const cg = g.createRadialGradient(cx - rx * 0.3, cy - ry * 0.3, 0, cx, cy, rx * 1.1); cg.addColorStop(0, rgba(A(0), P.name === 'dark' ? 0.22 : 0.13)); cg.addColorStop(1, rgba(A(0), P.name === 'dark' ? 0.08 : 0.05)); g.fillStyle = cg; g.fill(); g.strokeStyle = A(0); g.lineWidth = 3 * S; g.stroke();
        at.membrane = [cx + Math.cos(-0.7) * rx, cy + Math.sin(-0.7) * ry]; at.cyto = [cx - rx * 0.5, cy + ry * 0.45];
        nucleus(cx + rx * 0.08, cy - ry * 0.05, ry * 0.3);
        [[-0.5, -0.38, 0.6], [0.52, 0.42, -0.4], [-0.15, 0.62, 0.1], [0.55, -0.45, 1.2]].forEach(([fx, fy, an], k) => { mito(cx + fx * rx, cy + fy * ry, an, 15 * S); if (!k) at.mito = [cx + fx * rx, cy + fy * ry]; });
        rib(26, (x, y) => Math.hypot((x - cx) / rx, (y - cy) / ry) < 0.82 && Math.hypot(x - cx - rx * 0.08, y - cy + ry * 0.05) > ry * 0.36, rx, ry);
      }
      g.restore();
      const KEY = l => { l = l.toLowerCase(); return /nucle/.test(l) ? 'nucleus' : /membrane/.test(l) ? 'membrane' : /wall/.test(l) ? 'wall' : /cytoplasm/.test(l) ? 'cyto' : /mitochond/.test(l) ? 'mito' : /ribosom/.test(l) ? 'ribo' : /chloroplast/.test(l) ? 'chloro' : /vacuole/.test(l) ? 'vacuole' : /plasmid/.test(l) ? 'plasmid' : /dna/.test(l) ? 'dna' : /flagell/.test(l) ? 'flag' : ''; };
      const labs = (s.labels || []).map((l, i) => ({ l, i, p: at[KEY(l)] || null }));
      const left = labs.filter((x, k) => x.p ? x.p[0] < cx : k % 2), right = labs.filter(x => !left.includes(x));
      const place = (arr, side) => { arr.sort((p, q) => (p.p ? p.p[1] : 0) - (q.p ? q.p[1] : 0)); const n = arr.length, gapY = (H * 0.78) / Math.max(1, n); arr.forEach((x, k) => { const b = ez(u * 3 - 0.8 - x.i * 0.3), col = A(x.i + (type === 'plant' ? 0 : 1)), ly = H * 0.14 + gapY * (k + 0.5), lx = side ? W * 0.965 : W * 0.035, colW = W * 0.2;
        g.font = FONT(600, Math.max(10, 16 * S)); const tw = Math.min(colW, g.measureText(x.l).width);
        if (x.p && b > 0) { g.save(); g.globalAlpha *= b; g.strokeStyle = col; g.lineWidth = 1.6 * S; const ex = side ? lx - tw - 8 * S : lx + tw + 8 * S; g.beginPath(); g.moveTo(ex, ly); g.lineTo(lerp(ex, x.p[0], 0.25), ly); g.lineTo(x.p[0], x.p[1]); g.stroke(); g.fillStyle = col; g.beginPath(); g.arc(x.p[0], x.p[1], 4 * S, 0, TAU); g.fill(); g.fillStyle = P.name === 'dark' ? '#04262a' : '#fff'; g.beginPath(); g.arc(x.p[0], x.p[1], 1.6 * S, 0, TAU); g.fill(); g.restore(); }
        textBlock(g, x.l, lx, ly, colW, gapY * 0.9, 16 * S, P.name === 'dark' ? col : P.ink, b, 600, side ? 'right' : 'left', 9); }); };
      place(left, 0); place(right, 1);
    },
    bars(g, W, H, s, u) {
      const S = sc(W, H), it = s.items || [], n = Math.max(1, it.length), vals = it.map(x => +x[1] || 0), mxv = Math.max(0, ...vals), mnv = Math.min(0, ...vals), span = (mxv - mnv) || 1;
      const raw = span / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), step = [1, 2, 2.5, 5, 10].map(k => k * mag).find(k => k >= raw) || raw, hi = Math.ceil(mxv / step) * step || step, lo = Math.floor(mnv / step) * step;
      const x0 = W * 0.13, yT = H * 0.13, yB = H * 0.74, w = W * 0.82, Y = v => lerp(yB, yT, (v - lo) / ((hi - lo) || 1)), a0 = ez(u * 3);
      g.save(); g.globalAlpha *= a0; g.font = FONT(500, Math.max(9, 12 * S)); g.textAlign = 'right'; g.textBaseline = 'middle';
      for (let v = lo; v <= hi + step * 0.01; v += step) { const y = Y(v); g.strokeStyle = Math.abs(v) < step * 1e-6 ? P.soft : P.grid; g.lineWidth = Math.abs(v) < step * 1e-6 ? 2 : 1; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + w, y); g.stroke(); g.fillStyle = P.dim; g.fillText(String(+v.toFixed(6)), x0 - 8 * S, y); }
      g.restore(); if (s.unit) textBlock(g, s.unit, x0, H * 0.06, w, H * 0.07, 14 * S, P.soft, a0, 500, 'left', 9);
      const bw = w / n, barW = Math.min(bw * 0.6, 90 * S);
      it.forEach(([lab, v0], i) => { const v = +v0 || 0, a = ez(u * 2 - i * 0.15), col = A(i), xx = x0 + i * bw + (bw - barW) / 2, yz = Y(0), yv = lerp(yz, Y(v), a), top = Math.min(yz, yv), hh = Math.abs(yv - yz);
        if (hh > 0.5) { const gr = g.createLinearGradient(0, top, 0, top + hh); gr.addColorStop(0, col); gr.addColorStop(1, rgba(col, 0.55)); g.save(); g.fillStyle = gr; rr(g, xx, top, barW, hh, Math.min(8 * S, barW / 3, hh / 2)); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; rr(g, xx + barW * 0.12, top + 3, barW * 0.18, Math.max(0, hh - 6), barW * 0.09); g.fill(); g.restore(); }
        const vt = `${v0}${s.unit && String(s.unit).length < 4 ? ' ' + s.unit : ''}`; g.font = FONT(600, Math.max(9, 13 * S)); const tw = g.measureText(vt).width + 14 * S, py = (v >= 0 ? top : top + hh) + (v >= 0 ? -15 * S : 15 * S);
        g.save(); g.globalAlpha *= a; g.fillStyle = P.name === 'dark' ? '#082b2f' : '#fff'; rr(g, xx + barW / 2 - tw / 2, py - 11 * S, tw, 22 * S, 11 * S); g.fill(); g.strokeStyle = col; g.lineWidth = 1.3; g.stroke(); g.restore(); T(g, vt, xx + barW / 2, py + 1, P.ink, Math.max(9, 13 * S), 'center', 600, a);
        textBlock(g, String(lab), x0 + i * bw + bw / 2, H * 0.85, bw - 6, H * 0.14, 14 * S, P.ink, a0, 500, 'center', 8); });
    },
  };
  function eqArrow(g, x1, y1, x2, y2, over, a, t, S) {
    if (a <= 0) return; const gr = g.createLinearGradient(x1, y1, x2, y2); gr.addColorStop(0, A(0)); gr.addColorStop(1, A(1)); const e = cl(a), ex = lerp(x1, x2, e), ey = lerp(y1, y2, e);
    g.save(); g.strokeStyle = gr; g.lineWidth = 4 * S; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(ex, ey); g.stroke(); if (e > 0.98) head(g, x2, y2, Math.atan2(y2 - y1, x2 - x1), A(1), 12 + 6 * S); g.restore();
    if (t != null && e > 0.98) for (let k = 0; k < 3; k++) { const p = ((t * 0.5) + k / 3) % 1; glow(g, lerp(x1, x2, p), lerp(y1, y2, p), 9 * S, A(2), Math.sin(p * Math.PI)); }
    if (over) { const vert = Math.abs(x2 - x1) < 1, mx = (x1 + x2) / 2, my = (y1 + y2) / 2; g.font = FONT(600, Math.max(10, 15 * S)); const tw = g.measureText(over).width + 22 * S, th = 26 * S, lx = vert ? mx + 20 * S + tw / 2 : mx, ly = vert ? my : my - 28 * S;
      g.save(); g.globalAlpha *= e; g.fillStyle = rgba(A(2), P.name === 'dark' ? 0.2 : 0.14); rr(g, lx - tw / 2, ly - th / 2, tw, th, th / 2); g.fill(); g.strokeStyle = A(2); g.lineWidth = 1.4; g.stroke(); g.restore(); T(g, over, lx, ly + 1, P.ink, Math.max(10, 15 * S), 'center', 600, e); }
  }
  const VOICED = {};   // filled in when a topic's narration has been recorded: { t05: { ext: 'mp3', d: [seconds per scene] } }
  const durOf = s => Math.max(4.5, String(s.say || '').split(/\s+/).length / 2.6 + 1.2);

  function mount(host, film, opts = {}) {
    const scenes = (film.scenes || []).filter(s => DRAW[s.kind]).map(s => opts.art && s.kind === 'title' ? { ...s, art: true } : s); if (!scenes.length) { host.remove(); return () => { }; }
    const rec = opts.voice, D = scenes.map((s, i) => rec && rec.d && rec.d[i] ? Math.max(3.5, rec.d[i] + 0.6) : durOf(s)); const starts = []; let tot = 0; D.forEach(d => { starts.push(tot); tot += d; });
    host.className = 'film bfilm'; host.innerHTML = `<div class="film-head"><span class="film-tag">Film</span><b>${esc(film.title || 'Film')}</b><span class="film-len">${Math.floor(tot / 60)}:${String(Math.round(tot % 60)).padStart(2, '0')}</span></div><div class="film-stage"><canvas></canvas>${opts.art ? `<img class="film-plate" src="${esc(opts.art)}" alt="" width="400" height="400" hidden>` : ''}<button type="button" class="film-big" aria-label="Play">▶</button></div><p class="film-cap" aria-live="polite"></p><div class="film-ctl"><button type="button" class="film-pp" aria-label="Play or pause">▶</button><input type="range" min="0" max="${tot.toFixed(2)}" step="0.01" value="0" aria-label="Position in the film"><span class="film-time"></span><button type="button" class="chip film-voice" aria-pressed="true">Voice: on</button></div><details class="film-script"><summary>Read the script</summary>${scenes.map(s => `<p>${esc(s.say)}</p>`).join('')}</details>`;
    const c = host.querySelector('canvas'), cap = host.querySelector('.film-cap'), rng = host.querySelector('input'), tm = host.querySelector('.film-time'), pp = host.querySelector('.film-pp'), big = host.querySelector('.film-big'), vb = host.querySelector('.film-voice'), plate = host.querySelector('.film-plate');
    let g, W, H, playing = false, pos = D[0] * 0.62, last = 0, raf = 0, cur = -1, voice = true, dead = false, audio = null;
    function size() { const d = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth || 640; H = Math.round(W * 9 / 16); c.style.height = H + 'px'; c.width = Math.round(W * d); c.height = Math.round(H * d); g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); }
    const sceneAt = p => { let i = 0; while (i < starts.length - 1 && p >= starts[i + 1]) i++; return i; };
    // narration: recorded clips if the film has them, otherwise the best British voice on the device. A scene does not
    // move on until its line has finished, so the picture and the words never drift apart.
    let speaking = false, utter = null;
    function say(i) {
      stopVoice(); if (!voice || !playing) return; speaking = true;
      if (rec && opts.base) { audio = new Audio(`${opts.base}${i + 1}.${rec.ext}`); audio.onended = audio.onerror = () => { speaking = false; }; audio.play().catch(() => { speaking = false; }); return; }
      try { utter = new SpeechSynthesisUtterance(scenes[i].say); const v = bestVoice(); if (v) utter.voice = v; utter.lang = (v && v.lang) || 'en-GB'; utter.rate = 1.0; utter.pitch = 1; utter.onend = utter.onerror = () => { speaking = false; }; speechSynthesis.speak(utter); } catch (e) { speaking = false; }
    }
    function stopVoice() { speaking = false; try { if (utter) utter.onend = null; speechSynthesis.cancel(); } catch (e) { } if (audio) { audio.onended = null; audio.pause(); audio = null; } }
    function draw(t) { const i = sceneAt(pos), s = scenes[i], u = cl((pos - starts[i]) / D[i]); P = THEME.dark; paintBg(g, W, H, t); const fade = cl(Math.min(cl(u * D[i] / 0.45), cl((1 - u) * D[i] / 0.45) + (speaking ? 1 : 0))), zs = 0.97 + 0.03 * ez(fade); g.save(); g.globalAlpha = fade; g.translate(W / 2, H / 2); g.scale(zs, zs); g.translate(-W / 2, -H / 2); DRAW[s.kind](g, W, H, s, u, t); g.restore(); if (plate) { plate.hidden = !s.art; plate.style.opacity = fade; } if (i !== cur) { cur = i; cap.textContent = s.say; say(i); } const tt = `${Math.floor(pos / 60)}:${String(Math.floor(pos % 60)).padStart(2, '0')} / ${Math.floor(tot / 60)}:${String(Math.round(tot % 60)).padStart(2, '0')}`; if (tm.textContent !== tt) tm.textContent = tt; rng.value = pos; }
    // only a film that is playing and on screen animates, at up to 30 frames a second; a paused film is drawn once
    let visible = true, dirty = true, lastFrame = 0;
    function tick(now) {
      if (dead) return; raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (playing) {
        const i = sceneAt(pos), end = i < starts.length - 1 ? starts[i + 1] : tot;
        const next = pos + dt; pos = (speaking && voice && next >= end - 0.05) ? end - 0.05 : next;   // wait for the line to finish
        if (pos >= tot - 0.01 && !speaking) { pos = tot - 0.01; setPlay(false); }
        try { if (window.speechSynthesis && speechSynthesis.paused) speechSynthesis.resume(); } catch (e) { }
      }
      if (!visible || document.hidden) return;
      if (playing ? now - lastFrame < 33 : !dirty) return;
      lastFrame = now; dirty = false; draw(now / 1000);
    }
    function setPlay(on) { playing = on; dirty = true; pp.textContent = on ? '❚❚' : '▶'; big.hidden = on; if (on) { BioFilms._stopOthers(stopMe); if (pos >= tot - 0.05 || pos <= D[0] * 0.62 + 0.01) pos = 0; cur = -1; } else stopVoice(); }
    const stopMe = () => { if (playing) setPlay(false); };
    pp.onclick = big.onclick = () => setPlay(!playing); c.onclick = () => setPlay(!playing);
    rng.oninput = () => { pos = +rng.value; cur = -1; dirty = true; stopVoice(); }; vb.onclick = () => { voice = !voice; vb.textContent = 'Voice: ' + (voice ? 'on' : 'off'); vb.setAttribute('aria-pressed', voice); cur = -1; if (!voice) stopVoice(); };
    const ro = window.ResizeObserver ? new ResizeObserver(() => { size(); dirty = true; }) : null; if (ro) ro.observe(c);
    const io = window.IntersectionObserver ? new IntersectionObserver(es => { visible = es[0].isIntersecting; dirty = true; if (!visible && playing) setPlay(false); }) : null; if (io) io.observe(c);
    size(); last = performance.now(); raf = requestAnimationFrame(tick); PLAYERS.add(stopMe);
    return () => { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect(); PLAYERS.delete(stopMe); stopVoice(); };
  }
  // the clearest British voice the device has (natural / neural voices first)
  let VOICE = null;
  function bestVoice() {
    if (VOICE) return VOICE; let vs = []; try { vs = speechSynthesis.getVoices(); } catch (e) { return null; }
    const en = vs.filter(v => /^en(-|_)/i.test(v.lang)); if (!en.length) return null;
    const score = v => (/natural|neural|online/i.test(v.name) ? 8 : 0) + (/en.GB/i.test(v.lang) ? 4 : /en.(AU|IE|NZ)/i.test(v.lang) ? 2 : 0) + (/google uk|sonia|libby|ryan|serena|daniel|kate/i.test(v.name) ? 3 : 0) + (v.localService ? 0 : 1);
    VOICE = en.sort((a, b) => score(b) - score(a))[0]; return VOICE;
  }
  try { speechSynthesis.onvoiceschanged = () => { VOICE = null; }; } catch (e) { }
  const PLAYERS = new Set();
  // a still of one scene, fully drawn (used for the diagrams in the lessons); it draws itself in once, when first seen
  function still(canvas, scene) {
    if (!DRAW[scene.kind]) return () => { };
    const d = Math.min(devicePixelRatio || 1, 2); let W = 0, H = 0, g, t0 = 0, raf = 0, dead = false;
    const size = () => { W = canvas.clientWidth || 600; H = Math.round(W * (W < 520 ? 0.82 : W < 700 ? 0.66 : 9 / 16)); canvas.style.height = H + 'px'; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); g = canvas.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); };
    const paint = u => { const keep = P; P = THEME.light; try { paintBg(g, W, H, null); DRAW[scene.kind](g, W, H, scene, u, null); } finally { P = keep; } };
    const run = now => { if (dead) return; if (!t0) t0 = now; const u = Math.min(0.999, (now - t0) / 1600); paint(u); if (u < 0.999) raf = requestAnimationFrame(run); };
    size(); paint(0.999);
    const io = window.IntersectionObserver ? new IntersectionObserver(es => { if (es[0].isIntersecting && !t0) { raf = requestAnimationFrame(run); io.disconnect(); } }) : null; if (io) io.observe(canvas);
    const ro = window.ResizeObserver ? new ResizeObserver(() => { size(); paint(0.999); }) : null; if (ro) ro.observe(canvas);
    return () => { dead = true; cancelAnimationFrame(raf); if (io) io.disconnect(); if (ro) ro.disconnect(); };
  }
  // one frame of one scene, for checking the drawings: BioFilms.frame(canvas, scene, { u: 0.9, dark: true, t: 2 })
  function frame(canvas, scene, o = {}) { const d = Math.min(devicePixelRatio || 1, 2), W = canvas.clientWidth || 640, H = canvas.clientHeight || Math.round(W * 9 / 16); canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); const g = canvas.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); const keep = P; P = o.dark ? THEME.dark : THEME.light; try { paintBg(g, W, H, o.dark ? (o.t || 0) : null); DRAW[scene.kind](g, W, H, scene, o.u == null ? 0.999 : o.u, o.dark ? (o.t || 2) : null); } finally { P = keep; } }
  // how long a film is, from its script: '3:28'
  const length = film => { const n = (film.scenes || []).filter(s => DRAW[s.kind]).reduce((a, s) => a + durOf(s), 0); return `${Math.floor(n / 60)}:${String(Math.round(n % 60)).padStart(2, '0')}`; };
  window.BioFilms = { mount, length, still, frame, VOICED, kinds: Object.keys(DRAW), _stopOthers(me) { PLAYERS.forEach(f => { if (f !== me) f(); }); } };
})();
