/* EcBiz Business: the live scene on the start screen. One big idea at a time: the chain of production, cash
   flowing in and out, break-even, the product life cycle, stakeholders and global trade. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u;
  const K = { lime: '#e4eeb2', gold: '#f3d77a', peach: '#f6bb83', cream: '#f6efd8', lav: '#b79cff', mint: '#a8e6c1', dim: '#7f9c8c', red: '#ff8a7a', sky: '#9fd3f2' };
  const IDEAS = {
    chain: { label: 'Chain of production', say: 'Raw materials are extracted in the primary sector, made into products in the secondary sector and sold in the tertiary sector. Each stage adds value: the goods are worth more when they leave than when they arrived.', key: [['Primary', K.mint], ['Secondary', K.peach], ['Tertiary', K.sky], ['Value added', K.gold]] },
    cash: { label: 'Cash flow', say: 'Cash comes in from customers and goes out to suppliers, staff and landlords. A profitable business can still run out of cash if money leaves before it arrives, so the balance can dip into an overdraft.', key: [['Cash in', K.lime], ['Cash out', K.peach], ['Overdraft', K.red]] },
    breakeven: { label: 'Break-even', say: 'Fixed costs are paid whatever the output. Total cost rises from there, and revenue rises from zero. Where the lines cross is the break-even output: below it the business makes a loss, above it a profit.', key: [['Revenue', K.lime], ['Total cost', K.peach], ['Fixed cost', K.dim], ['Profit', K.gold]] },
    plc: { label: 'Product life cycle', say: 'A product is introduced, grows, matures and declines. An extension strategy, such as a new flavour or a new market, can lift sales again before decline sets in.', key: [['Sales', K.lime], ['Extension strategy', K.gold]] },
    stakeholders: { label: 'Stakeholders', say: 'Owners, employees, customers, suppliers, the government and the local community all have an interest in the business, and their objectives can conflict: higher wages, lower prices and higher profit pull in different directions.', key: [['The business', K.gold], ['Stakeholders', K.lime]] },
    trade: { label: 'Global trade', say: 'Businesses buy materials and sell products across borders. Exchange rates change the price of exports and imports, and multinationals produce in more than one country.', key: [['Goods', K.lime], ['Payments', K.gold]] },
  };
  const ORDER = ['chain', 'cash', 'breakeven', 'plc', 'stakeholders', 'trade'];

  // Business uses a light start screen, so the scene is drawn in deeper colours
  const LIGHT = { lime: '#2f7a55', gold: '#b8892a', peach: '#b8672f', cream: '#36504a', lav: '#6a5a9a', mint: '#2a8577', dim: '#9fb5aa', red: '#c2483c', sky: '#3c7298' };
  function View(canvas, opts) {
    const light = !!(opts && opts.light); if (light) Object.assign(K, LIGHT);
    const g = canvas.getContext('2d'), reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    let W = 0, H = 0, box = {}, wide = true, own = false, idea = 'chain', on = false, raf = 0, last = 0, t0 = 0;
    const A = {}; ORDER.forEach(k => A[k] = 0);
    // narrow screens: devices.css can give the scene its own grid row (--town-own-row: 1), so it fills that row instead of sitting faded behind the copy
    function size() { const d = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); own = getComputedStyle(canvas).getPropertyValue('--town-own-row').trim() === '1'; wide = W >= 980 && !own; box = wide ? { x: Math.max(W * 0.53, 600), y: H * 0.14, w: Math.min(700, W - Math.max(W * 0.53, 600) - W * 0.05 - 20), h: H * 0.62 } : own ? { x: W * 0.08, y: H * 0.12, w: W * 0.84, h: H * 0.7 } : { x: W * 0.1, y: H * 0.08, w: W * 0.8, h: H * 0.42 }; }
    const X = u => box.x + u * box.w, Y = v => box.y + (1 - v) * box.h;
    function line(x1, y1, x2, y2, col, w, a = 1, dash) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
    function text(s, x, y, col, px = 14, al = 'left', a = 1, w = 600) { g.save(); g.globalAlpha = a; g.fillStyle = col; g.font = `${w} ${px}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); }
    function glow(x, y, r, col, a = 1) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
    function coin(x, y, r, a, spin) { const w = Math.max(0.8, Math.abs(Math.cos(spin)) * r); g.save(); g.globalAlpha = a; g.fillStyle = K.gold; g.beginPath(); g.ellipse(x, y, w, r, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(120,90,10,.6)'; g.lineWidth = 1; g.stroke(); g.restore(); }
    function crate(x, y, s, col, a) { g.save(); g.globalAlpha = a; g.fillStyle = col; g.fillRect(x - s / 2, y - s / 2, s, s); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1; g.strokeRect(x - s / 2, y - s / 2, s, s); g.restore(); }
    function rbox(x, y, w, h, col, a, fill = light ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.07)') { g.save(); g.globalAlpha = a; g.fillStyle = fill; g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, y - h / 2, w, h, 14) : g.rect(x - w / 2, y - h / 2, w, h); g.fill(); g.stroke(); g.restore(); }
    function curve(P, Q, bend, u) { const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2 - bend; return [(1 - u) * (1 - u) * P[0] + 2 * (1 - u) * u * mx + u * u * Q[0], (1 - u) * (1 - u) * P[1] + 2 * (1 - u) * u * my + u * u * Q[1]]; }
    function arc(P, Q, bend, col, a, w = 2, dash) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(P[0], P[1]); g.quadraticCurveTo((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2 - bend, Q[0], Q[1]); g.stroke(); g.restore(); }
    function axes(a, xl, yl) { line(X(0), Y(0), X(0), Y(1.02), K.cream, 2, a * 0.7); line(X(0), Y(0), X(1.02), Y(0), K.cream, 2, a * 0.7); text(yl, X(0) - 10, Y(1.06), K.cream, 13, 'right', a * 0.8, 500); text(xl, X(1.02), Y(0) + 22, K.cream, 13, 'right', a * 0.8, 500); }

    // little buildings for the chain of production
    function farm(x, y, s, a) { g.save(); g.globalAlpha = a; g.strokeStyle = K.mint; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x - s, y + s * 0.6); g.lineTo(x + s, y + s * 0.6); g.stroke(); for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(x + i * s * 0.4, y + s * 0.6); g.quadraticCurveTo(x + i * s * 0.4 - 4, y, x + i * s * 0.4, y - s * 0.3); g.stroke(); g.fillStyle = K.mint; g.beginPath(); g.ellipse(x + i * s * 0.4 + 4, y - s * 0.2, 4, 2.4, -0.6, 0, TAU); g.fill(); } g.beginPath(); g.arc(x + s * 0.7, y - s * 0.9, s * 0.25, 0, TAU); g.fillStyle = K.gold; g.fill(); g.restore(); }
    function factory(x, y, s, a, t) { g.save(); g.globalAlpha = a; g.strokeStyle = K.peach; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x - s, y + s * 0.6); g.lineTo(x - s, y - s * 0.1); g.lineTo(x - s * 0.5, y - s * 0.4); g.lineTo(x - s * 0.5, y - s * 0.1); g.lineTo(x, y - s * 0.4); g.lineTo(x, y - s * 0.1); g.lineTo(x + s * 0.5, y - s * 0.4); g.lineTo(x + s * 0.5, y - s * 1.1); g.lineTo(x + s * 0.75, y - s * 1.1); g.lineTo(x + s * 0.75, y - s * 0.3); g.lineTo(x + s, y - s * 0.3); g.lineTo(x + s, y + s * 0.6); g.closePath(); g.stroke(); g.restore(); for (let k = 0; k < 4; k++) { const u = (t * 0.25 + k / 4) % 1; glow(x + s * 0.62 + u * 18, y - s * 1.2 - u * 30, 6 + u * 10, 'rgba(246,239,216,.55)', a * (1 - u)); } }
    function shop(x, y, s, a) { g.save(); g.globalAlpha = a; g.strokeStyle = K.sky; g.lineWidth = 2.2; g.strokeRect(x - s, y - s * 0.3, s * 2, s * 0.9); for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? 'rgba(159,211,242,.25)' : K.sky; g.beginPath(); g.moveTo(x - s + i * s * 0.4, y - s * 0.3); g.lineTo(x - s + (i + 1) * s * 0.4, y - s * 0.3); g.lineTo(x - s + (i + 0.5) * s * 0.4, y - s * 0.05); g.closePath(); g.fill(); } g.strokeRect(x - s * 0.2, y + s * 0.05, s * 0.4, s * 0.55); g.restore(); }
    function drawChain(t, a) {
      if (a < 0.02) return; const s = wide ? 30 : 22, yy = Y(0.5), xs = [X(0.1), X(0.5), X(0.9)], cols = [K.mint, K.peach, K.sky], names = ['Primary', 'Secondary', 'Tertiary'], eg = ['Farms, mines, fishing', 'Factories, construction', 'Shops, banks, transport'];
      line(xs[0], yy + s * 0.9, xs[2], yy + s * 0.9, K.dim, 2, a * 0.6, [8, 8]);
      farm(xs[0], yy, s, a); factory(xs[1], yy, s, a, t); shop(xs[2], yy, s, a);
      names.forEach((n, i) => { text(n, xs[i], yy + s * 1.8, cols[i], 16, 'center', a); text(eg[i], xs[i], yy + s * 1.8 + 20, K.cream, 12, 'center', a * 0.75, 400); });
      for (let k = 0; k < 9; k++) { const u = (t * 0.07 + k / 9) % 1, seg = u < 0.5 ? 0 : 1, v = (u % 0.5) * 2, x = lerp(xs[seg], xs[seg + 1], v), size = 8 + seg * 3 + v * 3; const col = seg ? K.sky : K.peach; crate(x, yy + s * 0.9 - size / 2 - 2 - Math.abs(Math.sin(v * Math.PI * 4)) * 2, size, v < 0.5 ? cols[seg] : col, a * Math.sin(Math.min(1, u * 8) * Math.PI / 2)); }
      [0, 1].forEach(i => { const mx = (xs[i] + xs[i + 1]) / 2, p = (t * 0.35 + i * 0.5) % 1; text('+ value', mx, yy - s * 0.4 - p * 40, K.gold, 14, 'center', a * Math.sin(p * Math.PI), 700); coin(mx - 30, yy - s * 0.4 - p * 40, 5, a * Math.sin(p * Math.PI), t * 3 + i); });
      text('Each stage adds value', X(0.5), Y(0.96), K.gold, 15, 'center', a, 600);
    }
    function drawCash(t, a) {
      if (a < 0.02) return; const cx = X(0.5), top = Y(0.86), bot = Y(0.1), w = box.w * 0.22, zero = Y(0.32);
      const bal = Math.sin(t * 0.6) * 0.32 + Math.sin(t * 1.3) * 0.12 + 0.18, lvl = lerp(zero, top, cl(bal / 0.6, -0.6, 1));
      rbox(cx, (top + bot) / 2, w, bot - top, K.cream, a * 0.6, 'rgba(255,255,255,.04)');
      g.save(); g.globalAlpha = a * 0.8; g.fillStyle = bal >= 0 ? (light ? 'rgba(47,122,85,.2)' : 'rgba(228,238,178,.55)') : (light ? 'rgba(194,72,60,.2)' : 'rgba(255,138,122,.55)'); g.fillRect(cx - w / 2 + 3, Math.min(lvl, zero), w - 6, Math.abs(zero - lvl)); g.restore();
      line(cx - w / 2 - 14, zero, cx + w / 2 + 14, zero, K.cream, 1.5, a * 0.7, [4, 5]); text('0', cx - w / 2 - 20, zero, K.cream, 12, 'right', a * 0.7, 500);
      text(bal >= 0 ? 'Cash in the bank' : 'Overdraft', cx, bot + 22, bal >= 0 ? K.lime : K.red, 15, 'center', a);
      const ins = [['Customers', 0.88]], outs = [['Suppliers', 0.82], ['Wages', 0.58], ['Rent', 0.34]];
      ins.forEach(([n, v]) => { const P = [X(0.02), Y(v)], Q = [cx - w / 2, top + 20]; text(n, P[0], P[1] - 18, K.lime, 14, 'left', a); arc(P, Q, -30, K.lime, a * 0.35, 1.5, [3, 5]); for (let k = 0; k < 7; k++) { const u = (t * 0.25 + k / 7) % 1, p = curve(P, Q, -30, u); coin(p[0], p[1], 5, a * Math.sin(u * Math.PI), t * 3 + k); } });
      text('Sales, loans, owners’ capital', X(0.02), Y(0.88) + 2, K.cream, 11.5, 'left', a * 0.6, 400);
      outs.forEach(([n, v], i) => { const P = [cx + w / 2, lerp(lvl, bot - 10, 0.3 + i * 0.25)], Q = [X(0.98), Y(v)]; text(n, Q[0], Q[1] - 18, K.peach, 14, 'right', a); arc(P, Q, 20, K.peach, a * 0.35, 1.5, [3, 5]); for (let k = 0; k < 4; k++) { const u = (t * 0.22 + k / 4 + i * 0.1) % 1, p = curve(P, Q, 20, u); coin(p[0], p[1], 4.5, a * Math.sin(u * Math.PI), t * 3 + k + i); } });
      text('Profit is not cash: timing matters', X(0.5), Y(0.98), K.gold, 15, 'center', a, 600);
    }
    function drawBreakeven(t, a) {
      if (a < 0.02) return; axes(a, 'Output', 'Costs and revenue');
      const FC = 0.3, vc = 0.45, p = 0.85, be = FC / (p - vc), q = 0.08 + ((Math.sin(t * 0.5 - 1.2) + 1) / 2) * 0.9;
      line(X(0), Y(FC), X(1), Y(FC), K.dim, 2.5, a, [6, 6]); text('Fixed cost', X(1), Y(FC) + 14, K.dim, 13, 'right', a, 500);
      line(X(0), Y(FC), X(1), Y(FC + vc), K.peach, 4, a); text('Total cost', X(1) + 6, Y(FC + vc), K.peach, 14, 'left', a);
      line(X(0), Y(0), X(1), Y(p), K.lime, 4, a); text('Revenue', X(1) + 6, Y(p), K.lime, 14, 'left', a);
      const rv = p * q, tc = FC + vc * q, prof = rv >= tc; g.save(); g.globalAlpha = a * 0.3; g.fillStyle = prof ? K.gold : K.red; g.fillRect(X(q) - 3, Y(Math.max(rv, tc)), 6, Y(Math.min(rv, tc)) - Y(Math.max(rv, tc))); g.restore();
      line(X(q), Y(rv), X(q), Y(tc), prof ? K.gold : K.red, 5, a); line(X(q), Y(Math.min(rv, tc)), X(q), Y(0), K.cream, 1.2, a * 0.5, [3, 5]);
      text(prof ? 'Profit' : 'Loss', X(q) + 10, Y((rv + tc) / 2), prof ? K.gold : K.red, 15, 'left', a, 700);
      glow(X(be), Y(p * be), 26, light ? 'rgba(201,154,46,.4)' : 'rgba(243,215,122,.7)', a); g.save(); g.globalAlpha = a; g.fillStyle = K.gold; g.beginPath(); g.arc(X(be), Y(p * be), 6, 0, TAU); g.fill(); g.restore();
      line(X(be), Y(p * be), X(be), Y(0), K.gold, 1.5, a * 0.7, [3, 5]); text('Break-even', X(be), Y(0) + 18, K.gold, 14, 'center', a);
    }
    function drawPlc(t, a) {
      if (a < 0.02) return; axes(a, 'Time', 'Sales');
      const f = (u, ext) => { let s = u < 0.15 ? 0.12 * (u / 0.15) ** 2 : u < 0.45 ? 0.12 + 0.6 * ((u - 0.15) / 0.3) : u < 0.68 ? 0.72 + 0.1 * Math.sin((u - 0.45) / 0.23 * Math.PI / 2) : 0.82 - 0.75 * ((u - 0.68) / 0.32) ** 1.3; if (ext && u > 0.68) s = 0.82 + 0.06 * Math.sin((u - 0.68) / 0.32 * Math.PI) - 0.3 * ((u - 0.68) / 0.32) ** 2; return Math.max(0.02, s); };
      const cyc = (t * 0.08) % 1.3, u = Math.min(1, cyc), ext = Math.floor(t * 0.08 / 1.3) % 2 === 1;
      const pth = e => { g.beginPath(); for (let i = 0; i <= 80; i++) { const v = i / 80; const x = X(v), y = Y(f(v, e)); i ? g.lineTo(x, y) : g.moveTo(x, y); } };
      g.save(); g.globalAlpha = a * 0.35; g.strokeStyle = K.lime; g.lineWidth = 3; pth(false); g.stroke(); if (ext) { g.strokeStyle = K.gold; g.setLineDash([6, 6]); pth(true); g.stroke(); } g.restore();
      g.save(); g.globalAlpha = a; g.strokeStyle = ext ? K.gold : K.lime; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= Math.round(u * 80); i++) { const v = i / 80; i ? g.lineTo(X(v), Y(f(v, ext))) : g.moveTo(X(v), Y(f(v, ext))); } g.stroke(); g.restore();
      const st = [[0, 0.15, 'Introduction'], [0.15, 0.45, 'Growth'], [0.45, 0.68, 'Maturity'], [0.68, 1, ext ? 'Extension' : 'Decline']];
      st.forEach(([s0, s1, n], i) => { if (i) line(X(s0), Y(0), X(s0), Y(1), K.cream, 1, a * 0.25, [3, 6]); const here = u >= s0 && u < s1; text(n, X((s0 + s1) / 2), Y(1.02), here ? (ext && i === 3 ? K.gold : K.lime) : K.cream, here ? 15 : 13, 'center', a * (here ? 1 : 0.55)); });
      glow(X(u), Y(f(u, ext)), 22, light ? 'rgba(47,122,85,.3)' : 'rgba(228,238,178,.7)', a); g.save(); g.globalAlpha = a; g.fillStyle = K.cream; g.beginPath(); g.arc(X(u), Y(f(u, ext)), 5.5, 0, TAU); g.fill(); g.restore();
      if (ext && u > 0.68) text('New flavour, new market, new look', X(0.84), Y(0.96), K.gold, 13, 'center', a, 600);
    }
    function drawStake(t, a) {
      if (a < 0.02) return; const cx = X(0.5), cy = Y(0.5), rx = box.w * 0.42, ry = box.h * 0.4;
      const S = [['Owners', 'profit'], ['Employees', 'pay and security'], ['Customers', 'low prices, quality'], ['Suppliers', 'regular orders'], ['Government', 'tax and jobs'], ['Community', 'jobs, clean air']];
      S.forEach(([n, wnt], i) => { const ang = i / S.length * TAU + t * 0.06 - Math.PI / 2, x = cx + Math.cos(ang) * rx, y = cy + Math.sin(ang) * ry; line(cx, cy, x, y, K.lime, 1.5, a * 0.3, [3, 6]); const u = (t * 0.4 + i / 6) % 1; coin(lerp(cx, x, u), lerp(cy, y, u), 3.5, a * Math.sin(u * Math.PI) * 0.9, t * 4 + i); glow(x, y, 34, 'rgba(228,238,178,.35)', a); g.save(); g.globalAlpha = a; g.fillStyle = K.lime; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill(); g.restore(); text(n, x, y - 20, K.cream, 14, 'center', a); text(wnt, x, y + 20, K.lime, 12, 'center', a * 0.8, 400); });
      glow(cx, cy, 60, light ? 'rgba(201,154,46,.28)' : 'rgba(243,215,122,.5)', a); rbox(cx, cy, 120, 46, K.gold, a, light ? '#fffaf0' : 'rgba(243,215,122,.12)'); text('The business', cx, cy, K.gold, 16, 'center', a, 700);
    }
    function drawTrade(t, a) {
      if (a < 0.02) return; const P = [[0.1, 0.25, 'Exporter', K.lime], [0.5, 0.1, 'Supplier abroad', K.peach], [0.9, 0.3, 'Customers abroad', K.sky], [0.28, 0.82, 'Factory overseas', K.mint], [0.74, 0.8, 'Head office', K.lav]].map(p => [X(p[0]), Y(1 - p[1]), p[2], p[3]]);
      const R = [[0, 2], [1, 0], [1, 3], [3, 2], [4, 3], [0, 4], [4, 2]];
      R.forEach(([i, j], k) => { const P0 = P[i], P1 = P[j], bend = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]) * 0.18; arc(P0, P1, bend, light ? 'rgba(47,122,85,.45)' : 'rgba(228,238,178,.5)', a * 0.5, 1.5); const u = ((t * 0.12 + k * 0.13) % 1), p = curve(P0, P1, bend, u); crate(p[0], p[1], 9, K.lime, a * Math.sin(u * Math.PI)); const q = curve(P1, P0, -bend, u); coin(q[0], q[1], 4, a * Math.sin(u * Math.PI), t * 3 + k); });
      P.forEach(p => { glow(p[0], p[1], 46, p[3] + '55', a); g.save(); g.globalAlpha = a; g.fillStyle = p[3]; g.beginPath(); g.arc(p[0], p[1], 9, 0, TAU); g.fill(); g.restore(); text(p[2], p[0], p[1] + 24, K.cream, 13, 'center', a, 500); });
      const r = 1.25 + Math.sin(t * 0.4) * 0.15; text(`$1 = ${r.toFixed(2)} €   ·   ${r > 1.25 ? 'exports dearer abroad' : 'exports cheaper abroad'}`, X(0.5), Y(1.02), K.gold, 14, 'center', a, 600);
    }
    const DRAW = { chain: drawChain, cash: drawCash, breakeven: drawBreakeven, plc: drawPlc, stakeholders: drawStake, trade: drawTrade };
    function step(dt, t) {
      // the old scene fades out first, then the new one fades in, so two scenes never sit on top of each other
      const k = reduce ? 1 : 1 - Math.pow(0.0005, dt), others = Math.max(0, ...ORDER.filter(n => n !== idea).map(n => A[n]));
      ORDER.forEach(n => { if (n !== idea) A[n] = Math.max(0, A[n] - (reduce ? 1 : dt * 2.4)); else if (others < 0.08) A[n] += (1 - A[n]) * k; });
      g.clearRect(0, 0, W, H); const base = wide ? 1 : own ? 0.9 : 0.35; const tt = reduce ? 6 : t - t0;
      if (light && (wide || own)) { const x0 = X(-0.08), y0 = Y(1.14), w0 = X(1.08) - x0, h0 = Y(-0.16) - y0; g.save(); g.fillStyle = 'rgba(255,255,255,.6)'; g.strokeStyle = 'rgba(20,42,35,.1)'; g.lineWidth = 1; g.beginPath(); g.roundRect ? g.roundRect(x0, y0, w0, h0, 22) : g.rect(x0, y0, w0, h0); g.fill(); g.stroke(); g.restore(); }
      ORDER.forEach(n => DRAW[n](tt, A[n] * base));
    }
    function frame(now) { if (!on) return; raf = requestAnimationFrame(frame); if (document.hidden) { last = now; return; } const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; step(dt, now / 1000); }
    addEventListener('resize', () => { size(); if (reduce || !on) step(0.016, performance.now() / 1000); });
    size();
    this.reduce = reduce;
    this.set = (name, now) => { if (!IDEAS[name]) return; idea = name; if (!t0) t0 = performance.now() / 1000; if (now || reduce) ORDER.forEach(n => A[n] = n === name ? 1 : 0); if (opts.onChange) opts.onChange(name, IDEAS[name]); if (reduce || !on) step(0.016, performance.now() / 1000); };
    this.next = () => this.set(ORDER[(ORDER.indexOf(idea) + 1) % ORDER.length]);
    this.start = () => { if (on) return; on = true; size(); last = performance.now(); if (reduce) step(0.016, last / 1000); else raf = requestAnimationFrame(frame); };
    this.stop = () => { on = false; cancelAnimationFrame(raf); };
  }
  window.Town = { View, IDEAS, ORDER };
})();
