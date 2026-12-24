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
    function size() { const d = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); own = getComputedStyle(canvas).getPropertyValue('--town-own-row').trim() === '1'; wide = W >= 980 && !own; box = wide ? sceneBox() : own ? { x: W * 0.08, y: H * 0.12, w: W * 0.84, h: H * 0.7 } : { x: W * 0.1, y: H * 0.08, w: W * 0.8, h: H * 0.42 }; }
    // wide screens: the scene sits right beside the words and fills the rest of the screen (no empty gap)
    function sceneBox() { const big = W >= 1560, left = big ? Math.max(textRight(canvas) + Math.max(150, W * 0.07), W * 0.42) : Math.max(W * 0.53, 600);
      const foot = canvas.parentElement && canvas.parentElement.querySelector('.start-foot'), top = H * (big ? 0.17 : 0.14);
      // the paper card reaches 0.16 of the height below the scene, so it must stop above the controls under it
      const limit = foot && foot.offsetTop > top + 200 ? foot.offsetTop - 18 : H * 0.86, h = Math.min(H * (big ? 0.6 : 0.62), (limit - top) / 1.16);
      const room = W - left - (big ? Math.max(W * 0.045, 80) : W * 0.05 + 20), w = Math.min(room / 1.16, big ? h * 1.75 : 700);
      return { x: left + (room - w * 1.16) / 2 + w * 0.08, y: top, w, h }; }
    const X = u => box.x + u * box.w, Y = v => box.y + (1 - v) * box.h;
    function line(x1, y1, x2, y2, col, w, a = 1, dash) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
    function text(s, x, y, col, px = 14, al = 'left', a = 1, w = 600) { g.save(); g.globalAlpha = a; g.fillStyle = col; g.font = `${w} ${px}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); }
    function glow(x, y, r, col, a = 1) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
    function coin(x, y, r, a, spin) { if (a < 0.02) return; const w = Math.max(0.8, Math.abs(Math.cos(spin)) * r); g.save(); g.globalAlpha = a; g.fillStyle = '#9a7424'; g.beginPath(); g.ellipse(x, y + 1, w, r, 0, 0, TAU); g.fill(); g.fillStyle = K.gold; g.beginPath(); g.ellipse(x, y, w, r, 0, 0, TAU); g.fill(); if (w > r * 0.5) { g.fillStyle = '#f2dc96'; g.beginPath(); g.ellipse(x - w * 0.22, y - r * 0.24, w * 0.38, r * 0.38, 0, 0, TAU); g.fill(); } g.restore(); }
    function crate(x, y, s, col, a) { g.save(); g.globalAlpha = a; g.fillStyle = col; g.fillRect(x - s / 2, y - s / 2, s, s); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1; g.strokeRect(x - s / 2, y - s / 2, s, s); g.restore(); }
    function rbox(x, y, w, h, col, a, fill = light ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.07)') { g.save(); g.globalAlpha = a; g.fillStyle = fill; g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, y - h / 2, w, h, 14) : g.rect(x - w / 2, y - h / 2, w, h); g.fill(); g.stroke(); g.restore(); }
    function curve(P, Q, bend, u) { const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2 - bend; return [(1 - u) * (1 - u) * P[0] + 2 * (1 - u) * u * mx + u * u * Q[0], (1 - u) * (1 - u) * P[1] + 2 * (1 - u) * u * my + u * u * Q[1]]; }
    function arc(P, Q, bend, col, a, w = 2, dash) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(P[0], P[1]); g.quadraticCurveTo((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2 - bend, Q[0], Q[1]); g.stroke(); g.restore(); }
    // ---------- drawing helpers ----------
    const sc = () => cl(box.h / 520, 0.8, 1.25);
    // the width a card needs for its title and small line
    function cardW(title, sub, s, min) { g.save(); g.font = `700 ${Math.round(15 * s)}px Jost, system-ui, sans-serif`; let w = g.measureText(title).width; g.font = `500 ${Math.round(11.5 * s)}px Jost, system-ui, sans-serif`; w = Math.max(w, g.measureText(sub).width); g.restore(); return Math.max(min, w + 34); }
    const ez = u => { u = cl(u); return u * u * (3 - 2 * u); }, ends = u => cl(Math.min(u, 1 - u) * 9);
    function rr(x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
    function paperCard(x0, y0, w, h, r, col, a, lw = 1.5) {
      if (a < 0.02) return; g.save();
      if (light) { g.globalAlpha = a * 0.08; g.fillStyle = '#14322a'; rr(x0 + 1, y0 + 6, w, h, r); g.fill(); }
      g.globalAlpha = a; g.fillStyle = light ? '#fff' : 'rgba(255,255,255,.07)'; rr(x0, y0, w, h, r); g.fill();
      g.globalAlpha = a * 0.5; g.strokeStyle = col; g.lineWidth = lw; g.stroke(); g.restore(); }
    function pill(s, x, y, col, a, px = 13, filled = false) {
      if (a < 0.02) return; g.save(); g.font = `700 ${px}px Jost, system-ui, sans-serif`; const w = g.measureText(s).width + px * 1.3, h = px + 11;
      g.globalAlpha = a; g.fillStyle = filled ? col : (light ? '#fff' : 'rgba(255,255,255,.1)'); rr(x - w / 2, y - h / 2, w, h, h / 2); g.fill();
      if (!filled) { g.globalAlpha = a * 0.45; g.strokeStyle = col; g.lineWidth = 1.2; g.stroke(); } g.restore();
      text(s, x, y + 0.5, filled ? '#fff' : col, px, 'center', a, 700); }
    function htext(s, x, y, col, px, al, a, w = 600) { if (a < 0.02) return; g.save(); g.globalAlpha = a; g.font = `${w} ${px}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; if (light) { g.lineJoin = 'round'; g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 4; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
    function arrow(x1, y1, x2, y2, col, a, w = 2) {
      if (a < 0.02 || Math.hypot(x2 - x1, y2 - y1) < 12) return; const ang = Math.atan2(y2 - y1, x2 - x1);
      line(x1, y1, x2 - Math.cos(ang) * 4, y2 - Math.sin(ang) * 4, col, w, a);
      g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - Math.cos(ang - 0.45) * 10, y2 - Math.sin(ang - 0.45) * 10); g.lineTo(x2 - Math.cos(ang + 0.45) * 10, y2 - Math.sin(ang + 0.45) * 10); g.closePath(); g.fill(); g.restore(); }
    function qline(P, Q, bend, col, w, a, dash, off) {
      if (a < 0.02) return; g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; if (dash) { g.setLineDash(dash); g.lineDashOffset = off || 0; }
      g.beginPath(); g.moveTo(P[0], P[1]); g.quadraticCurveTo((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2 - bend, Q[0], Q[1]); g.stroke(); g.restore(); }
    function dot(x, y, r, col, a) { if (a < 0.02) return; g.save(); g.globalAlpha = a * 0.16; g.fillStyle = col; g.beginPath(); g.arc(x, y, r * 2.4, 0, TAU); g.fill(); g.globalAlpha = a; g.fillStyle = light ? '#fff' : '#0d1f18'; g.beginPath(); g.arc(x, y, r + 2.5, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
    // a stack of coins seen from the side
    function stack(x, y, n, r, a) { if (a < 0.02) return; g.save(); g.globalAlpha = a; for (let i = 0; i < n; i++) { const yy = y - i * r * 0.42; g.fillStyle = '#9a7424'; g.beginPath(); g.ellipse(x, yy + r * 0.16, r, r * 0.36, 0, 0, TAU); g.fill(); g.fillStyle = i === n - 1 ? '#e2bf62' : K.gold; g.beginPath(); g.ellipse(x, yy, r, r * 0.36, 0, 0, TAU); g.fill(); } g.restore(); }
    function axes(a, xl, yl) {
      g.save(); g.globalAlpha = a; g.strokeStyle = light ? 'rgba(47,122,85,.08)' : 'rgba(255,255,255,.06)'; g.lineWidth = 1; g.beginPath();
      for (let i = 1; i < 5; i++) { g.moveTo(X(i / 5), Y(0)); g.lineTo(X(i / 5), Y(1)); g.moveTo(X(0), Y(i / 5)); g.lineTo(X(1), Y(i / 5)); } g.stroke(); g.restore();
      arrow(X(0), Y(0), X(0), Y(1.06), K.cream, a * 0.85, 1.8); arrow(X(0), Y(0), X(1.05), Y(0), K.cream, a * 0.85, 1.8);
      text(yl, X(0) + 10, Y(1.07), K.cream, 13, 'left', a * 0.85, 600); text(xl, X(1.05), Y(0) + 22, K.cream, 13, 'right', a * 0.85, 600); }

    // little buildings for the chain of production
    function farm(x, y, s, a) { g.save(); g.globalAlpha = a; g.strokeStyle = K.mint; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - s, y + s * 0.6); g.lineTo(x + s, y + s * 0.6); g.stroke(); for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(x + i * s * 0.4, y + s * 0.6); g.quadraticCurveTo(x + i * s * 0.4 - s * 0.12, y, x + i * s * 0.4, y - s * 0.3); g.stroke(); g.fillStyle = K.mint; g.beginPath(); g.ellipse(x + i * s * 0.4 + s * 0.12, y - s * 0.2, s * 0.13, s * 0.08, -0.6, 0, TAU); g.fill(); } g.beginPath(); g.arc(x + s * 0.72, y - s * 0.9, s * 0.24, 0, TAU); g.fillStyle = K.gold; g.fill(); g.restore(); }
    function factory(x, y, s, a, t) { g.save(); g.globalAlpha = a; g.strokeStyle = K.peach; g.lineWidth = 2.4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - s, y + s * 0.6); g.lineTo(x - s, y - s * 0.1); g.lineTo(x - s * 0.5, y - s * 0.4); g.lineTo(x - s * 0.5, y - s * 0.1); g.lineTo(x, y - s * 0.4); g.lineTo(x, y - s * 0.1); g.lineTo(x + s * 0.5, y - s * 0.4); g.lineTo(x + s * 0.5, y - s * 1.1); g.lineTo(x + s * 0.75, y - s * 1.1); g.lineTo(x + s * 0.75, y - s * 0.3); g.lineTo(x + s, y - s * 0.3); g.lineTo(x + s, y + s * 0.6); g.closePath(); g.stroke(); g.restore(); for (let k = 0; k < 4; k++) { const u = (t * 0.25 + k / 4) % 1; glow(x + s * 0.62 + u * s * 0.6, y - s * 1.2 - u * s, s * (0.2 + u * 0.35), light ? 'rgba(120,140,130,.35)' : 'rgba(246,239,216,.55)', a * (1 - u)); } }
    function shop(x, y, s, a) { g.save(); g.globalAlpha = a; g.strokeStyle = K.sky; g.lineWidth = 2.4; g.strokeRect(x - s, y - s * 0.3, s * 2, s * 0.9); for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? (light ? 'rgba(60,114,152,.18)' : 'rgba(159,211,242,.25)') : K.sky; g.beginPath(); g.moveTo(x - s + i * s * 0.4, y - s * 0.3); g.lineTo(x - s + (i + 1) * s * 0.4, y - s * 0.3); g.lineTo(x - s + (i + 0.5) * s * 0.4, y - s * 0.02); g.closePath(); g.fill(); } g.strokeRect(x - s * 0.2, y + s * 0.05, s * 0.4, s * 0.55); g.restore(); }

    // ---------- 1. chain of production: three stage cards, belts between them and the value piling up ----------
    function drawChain(t, a) {
      if (a < 0.02) return; const s = sc(), cw = box.w * 0.215, ch = box.h * 0.48, cy = Y(0.66), xs = [X(0.1), X(0.5), X(0.9)], cols = [K.mint, K.peach, K.sky];
      const names = ['Primary', 'Secondary', 'Tertiary'], eg = ['Farms, mines, fishing', 'Factories, construction', 'Shops, banks, transport'], vals = [2, 6, 15];
      pill('Each stage adds value', X(0.5), Y(1.07), K.gold, a, Math.round(13 * s));
      for (let i = 0; i < 2; i++) {   // a conveyor belt from one stage to the next
        const x1 = xs[i] + cw / 2 + 8, x2 = xs[i + 1] - cw / 2 - 8, by = cy + ch * 0.02, bh = 12 * s;
        g.save(); g.globalAlpha = a; g.fillStyle = light ? '#e4ede6' : 'rgba(255,255,255,.1)'; rr(x1, by - bh / 2, x2 - x1, bh, bh / 2); g.fill();
        g.strokeStyle = light ? '#a9bdb2' : K.dim; g.lineWidth = 2; g.setLineDash([2, 9 * s]); g.lineDashOffset = -t * 40; g.beginPath(); g.moveTo(x1 + bh / 2, by); g.lineTo(x2 - bh / 2, by); g.stroke(); g.restore();
        for (let k = 0; k < 3; k++) { const u = (t * 0.15 + k / 3) % 1, x = lerp(x1 + 12, x2 - 12, u), f = a * ends(u), yy = by - bh / 2 - 7 * s;
          if (i === 0) { g.save(); g.globalAlpha = f; g.fillStyle = K.mint; g.beginPath(); g.ellipse(x, yy, 9 * s, 6 * s, 0, 0, TAU); g.fill(); g.strokeStyle = light ? '#fff' : 'rgba(0,0,0,.3)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x - 5 * s, yy); g.lineTo(x + 5 * s, yy); g.stroke(); g.restore(); }
          else { g.save(); g.globalAlpha = f; g.fillStyle = K.peach; rr(x - 8 * s, yy - 7 * s, 16 * s, 14 * s, 3); g.fill(); g.strokeStyle = light ? 'rgba(255,255,255,.85)' : 'rgba(0,0,0,.3)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x, yy - 7 * s); g.lineTo(x, yy + 7 * s); g.stroke(); g.restore(); } }
        const mx = (x1 + x2) / 2, bob = Math.sin(t * 2 + i) * 3; pill('+ value', mx, by - 46 * s + bob, K.gold, a, Math.round(12 * s));
      }
      xs.forEach((x, i) => {
        const x0 = x - cw / 2, y0 = cy - ch / 2; paperCard(x0, y0, cw, ch, 18, cols[i], a);
        g.save(); g.globalAlpha = a; g.fillStyle = cols[i]; rr(x0 + 16, y0 + 14, 26 * s, 4, 2); g.fill(); g.restore();
        const is = Math.min(cw, ch) * 0.2, iy = cy - ch * 0.08;
        if (i === 0) farm(x, iy, is, a); else if (i === 1) factory(x, iy, is, a, t); else shop(x, iy, is, a);
        text(names[i], x, cy + ch * 0.25, cols[i], Math.round(17 * s), 'center', a, 700); if (box.w > 460) text(eg[i], x, cy + ch * 0.25 + 20 * s, K.cream, Math.round(12 * s), 'center', a * 0.75, 500);
        // the value so far, as a growing pile of coins
        const n = Math.max(1, Math.round(vals[i] * cl(a * 1.1))), r = 15 * s, base = Y(0.08);
        stack(x, base, n, r, a); pill('Worth £' + vals[i], x, Y(-0.04), K.gold, a, Math.round(13 * s), i === 2);
        if (i) htext('+£' + (vals[i] - vals[i - 1]), (xs[i - 1] + x) / 2, Y(0.06) - 6 * s, K.gold, Math.round(13 * s), 'center', a * 0.9, 700);
      });
      for (let i = 0; i < 2; i++) arrow(xs[i] + 30 * s, Y(0.06) - 22 * s, xs[i + 1] - 30 * s, Y(0.06) - 22 * s, K.gold, a * 0.35, 1.5);
    }

    // ---------- 2. cash flow: money in from customers, out to suppliers, staff and the landlord ----------
    function drawCash(t, a) {
      if (a < 0.02) return; const s = sc(), cx = X(0.5), top = Y(0.92), bot = Y(0.08), w = box.w * 0.2, zero = Y(0.34);
      const bal = Math.sin(t * 0.6) * 0.32 + Math.sin(t * 1.3) * 0.12 + 0.18, lvl = lerp(zero, top, cl(bal / 0.6, -0.6, 1)), neg = bal < 0;
      const x0 = cx - w / 2, inner = 6;
      paperCard(x0, top, w, bot - top, 20, K.cream, a);
      // the cash, with a gently moving surface
      g.save(); g.globalAlpha = a; rr(x0 + inner, top + inner, w - inner * 2, bot - top - inner * 2, 14); g.clip();
      const fill = neg ? K.red : K.lime; g.globalAlpha = a * 0.2; g.fillStyle = fill; g.beginPath(); g.moveTo(x0, zero);
      for (let x = x0; x <= x0 + w + 6; x += 6) g.lineTo(x, lvl + Math.sin(x * 0.045 + t * 2.2) * 3 * s);
      g.lineTo(x0 + w + 6, zero); g.closePath(); g.fill(); g.globalAlpha = a * 0.7; g.strokeStyle = fill; g.lineWidth = 2; g.beginPath();
      for (let x = x0; x <= x0 + w + 6; x += 6) { const yy = lvl + Math.sin(x * 0.045 + t * 2.2) * 3 * s; x === x0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); g.restore();
      line(x0 - 14, zero, x0 + w + 14, zero, K.cream, 1.5, a * 0.7, [4, 5]); text('£0', x0 - 20, zero, K.cream, 12, 'right', a * 0.75, 600);
      const amt = Math.round(Math.abs(bal) * 200) * 100; pill(neg ? 'Overdraft  −£' + amt.toLocaleString('en-GB') : 'Cash in the bank  £' + amt.toLocaleString('en-GB'), cx, bot + 26 * s, neg ? K.red : K.lime, a, Math.round(13 * s), true);
      pill('Profit is not cash: timing matters', X(0.5), Y(1.08), K.gold, a, Math.round(13 * s));
      const chei = 50 * s; let cwid = cardW('Customers', 'Sales, loans, owners’ capital', s, box.w * 0.2);
      // in: customers
      const inY = Y(0.8), cx0 = X(-0.04); paperCard(cx0, inY - chei / 2, cwid, chei, 14, K.lime, a); text('Customers', cx0 + 16, inY - 8 * s, K.lime, Math.round(15 * s), 'left', a, 700); text('Sales, loans, owners’ capital', cx0 + 16, inY + 11 * s, K.cream, Math.round(11.5 * s), 'left', a * 0.75, 500);
      const P = [cx0 + cwid, inY], Q = [x0 + inner, top + 30 * s]; qline(P, Q, 26, K.lime, 8, a * 0.12); qline(P, Q, 26, K.lime, 2, a * 0.6, [2, 9], -t * 26);
      for (let k = 0; k < 7; k++) { const u = (t * 0.25 + k / 7) % 1, p = curve(P, Q, 26, u); coin(p[0], p[1], 5.5 * s, a * ends(u), t * 3 + k); }
      // out: suppliers, wages, rent
      [['Suppliers', 'Materials', 0.84], ['Wages', 'Staff pay', 0.56], ['Rent', 'Premises', 0.28]].forEach(([n, sub, v], i) => {
        const ow = cardW(n, sub, s, box.w * 0.17), yy = Y(v), cxr = X(1.04) - ow; paperCard(cxr, yy - chei / 2, ow, chei, 14, K.peach, a); text(n, cxr + 16, yy - 8 * s, K.peach, Math.round(15 * s), 'left', a, 700); text(sub, cxr + 16, yy + 11 * s, K.cream, Math.round(11.5 * s), 'left', a * 0.75, 500);
        const P2 = [x0 + w - inner, lerp(top + 40 * s, bot - 30 * s, 0.15 + i * 0.32)], Q2 = [cxr, yy]; qline(P2, Q2, 18, K.peach, 8, a * 0.12); qline(P2, Q2, 18, K.peach, 2, a * 0.6, [2, 9], -t * 26);
        for (let k = 0; k < 4; k++) { const u = (t * 0.22 + k / 4 + i * 0.1) % 1, p = curve(P2, Q2, 18, u); coin(p[0], p[1], 5 * s, a * ends(u), t * 3 + k + i); }
      });
    }

    // ---------- 3. break-even: the loss and profit areas shaded, a moving output that reads off the gap ----------
    function drawBreakeven(t, a) {
      if (a < 0.02) return; const s = sc(); axes(a, 'Output (units)', 'Costs and revenue (£)');
      const FC = 0.3, vc = 0.45, p = 0.85, be = FC / (p - vc), q = 0.08 + ((Math.sin(t * 0.5 - 1.2) + 1) / 2) * 0.9;
      g.save(); g.globalAlpha = a * 0.12; g.fillStyle = K.red; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(be), Y(p * be)); g.lineTo(X(0), Y(FC)); g.closePath(); g.fill();
      g.fillStyle = K.lime; g.globalAlpha = a * 0.14; g.beginPath(); g.moveTo(X(be), Y(p * be)); g.lineTo(X(1), Y(p)); g.lineTo(X(1), Y(FC + vc)); g.closePath(); g.fill(); g.restore();
      htext('Loss', X(be * 0.22), Y((p * be * 0.2 + FC * 1.1) / 2), K.red, Math.round(15 * s), 'center', a * 0.85, 700); htext('Profit', X(be + (1 - be) * 0.72), Y(FC + vc * 1.12 + 0.08), K.lime, Math.round(14 * s), 'center', a * 0.85 * cl((0.7 - q) * 6), 700);
      line(X(0), Y(FC), X(1), Y(FC), K.dim, 2.5, a, [6, 6]); htext('Fixed costs', X(1), Y(FC) + 14, K.cream, 13, 'right', a * 0.8, 600);
      line(X(0), Y(FC), X(1), Y(FC + vc), K.peach, 4, a); pill('Total costs', X(1) + 8, Y(FC + vc) + 14, K.peach, a, 12);
      line(X(0), Y(0), X(1), Y(p), K.lime, 4, a); pill('Revenue', X(1) + 4, Y(p) - 16, K.lime, a, 12);
      const rv = p * q, tc = FC + vc * q, prof = rv >= tc, col = prof ? K.lime : K.red;
      line(X(q), Y(Math.min(rv, tc)), X(q), Y(0), K.cream, 1.2, a * 0.5, [3, 5]);
      line(X(q), Y(rv), X(q), Y(tc), col, 5, a); dot(X(q), Y(rv), 4, K.lime, a); dot(X(q), Y(tc), 4, K.peach, a);
      const gap = Math.round(Math.abs(rv - tc) * 100) * 100; pill((prof ? 'Profit £' : 'Loss £') + gap.toLocaleString('en-GB'), X(q) + (q > 0.75 ? -70 : 70) * s, Y((rv + tc) / 2), col, a, Math.round(12 * s), true);
      glow(X(be), Y(p * be), 26, light ? 'rgba(201,154,46,.4)' : 'rgba(243,215,122,.7)', a); dot(X(be), Y(p * be), 6, K.gold, a);
      line(X(be), Y(p * be), X(be), Y(0), K.gold, 1.5, a * 0.7, [3, 5]); pill('Break-even', X(be), Y(0) + 22, K.gold, a, 12);
    }

    // ---------- 4. product life cycle: the sales curve draws itself through tinted stages ----------
    function drawPlc(t, a) {
      if (a < 0.02) return; const s = sc(); axes(a, 'Time', 'Sales');
      const f = (u, ext) => { let v = u < 0.15 ? 0.12 * (u / 0.15) ** 2 : u < 0.45 ? 0.12 + 0.6 * ((u - 0.15) / 0.3) : u < 0.68 ? 0.72 + 0.1 * Math.sin((u - 0.45) / 0.23 * Math.PI / 2) : 0.82 - 0.75 * ((u - 0.68) / 0.32) ** 1.3; if (ext && u > 0.68) v = 0.82 + 0.06 * Math.sin((u - 0.68) / 0.32 * Math.PI) - 0.3 * ((u - 0.68) / 0.32) ** 2; return Math.max(0.02, v); };
      const cyc = (t * 0.08) % 1.3, u = Math.min(1, cyc), ext = Math.floor(t * 0.08 / 1.3) % 2 === 1;
      const st = [[0, 0.15, 'Introduction'], [0.15, 0.45, 'Growth'], [0.45, 0.68, 'Maturity'], [0.68, 1, ext ? 'Extension' : 'Decline']];
      st.forEach(([s0, s1], i) => { if (i % 2) { g.save(); g.globalAlpha = a * (light ? 0.05 : 0.04); g.fillStyle = light ? '#2f7a55' : '#fff'; g.fillRect(X(s0), Y(1), X(s1) - X(s0), Y(0) - Y(1)); g.restore(); } });
      const pth = (e, upto) => { g.beginPath(); const n = Math.round(upto * 80); for (let i = 0; i <= n; i++) { const v = i / 80; const x = X(v), y = Y(f(v, e)); i ? g.lineTo(x, y) : g.moveTo(x, y); } };
      g.save(); g.globalAlpha = a * 0.3; g.strokeStyle = K.lime; g.lineWidth = 3; g.setLineDash([2, 6]); pth(false, 1); g.stroke(); g.restore();
      const col = ext ? K.gold : K.lime;
      g.save(); g.globalAlpha = a * 0.13; g.fillStyle = col; pth(ext, u); g.lineTo(X(u), Y(0)); g.lineTo(X(0), Y(0)); g.closePath(); g.fill(); g.restore();
      g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round'; pth(ext, u); g.stroke(); g.restore();
      st.forEach(([s0, s1, n], i) => { if (i) line(X(s0), Y(0), X(s0), Y(1), K.cream, 1, a * 0.25, [3, 6]); const here = u >= s0 && u < s1 || (i === 3 && u >= 1); pill(n, X((s0 + s1) / 2), Y(0.95), here ? (ext && i === 3 ? K.gold : K.lime) : K.dim, a * (here ? 1 : 0.8), Math.round(12 * s), here); });
      glow(X(u), Y(f(u, ext)), 22, light ? 'rgba(47,122,85,.3)' : 'rgba(228,238,178,.7)', a); dot(X(u), Y(f(u, ext)), 5.5, col, a);
      if (ext && u > 0.68) pill('New flavour, new market, new look', X(0.84), Y(0.86), K.gold, a, Math.round(12 * s));
    }

    // ---------- 5. stakeholders around the business, one in focus at a time ----------
    function drawStake(t, a) {
      if (a < 0.02) return; const s = sc(), cx = X(0.5), cy = Y(0.5), rx = box.w * 0.4, ry = box.h * 0.42;
      const S = [['Owners', 'High profit', K.gold], ['Employees', 'Good pay, job security', K.lime], ['Customers', 'Low prices, quality', K.sky], ['Suppliers', 'Regular orders, paid on time', K.peach], ['Government', 'Tax, jobs, obeying the law', K.lav], ['Community', 'Jobs, clean air', K.mint]];
      const hi = Math.floor(t / 2.6) % S.length, ch = 52 * s, cw = Math.max(...S.map(q => cardW(q[0], q[1], s, 150))) + 14;
      S.forEach(([n, wnt, col], i) => {
        const ang = i / S.length * TAU - Math.PI / 2, x = cx + Math.cos(ang) * rx, y = cy + Math.sin(ang) * ry, on = i === hi;
        line(cx, cy, x, y, col, on ? 2.4 : 1.5, a * (on ? 0.8 : 0.3), on ? null : [3, 6]);
        for (let k = 0; k < 2; k++) { const u = (t * 0.35 + i / 6 + k / 2) % 1; coin(lerp(cx, x, u), lerp(cy, y, u), 4 * s, a * ends(u) * (on ? 1 : 0.6), t * 4 + i + k); }
        if (on) glow(x, y, cw * 0.48, light ? 'rgba(201,154,46,.1)' : 'rgba(243,215,122,.2)', a);
        paperCard(x - cw / 2, y - ch / 2, cw, ch, 14, col, a, on ? 2.5 : 1.2);
        dot(x - cw / 2 + 18, y, 5, col, a);
        text(n, x - cw / 2 + 32, y - 9 * s, col, Math.round(15 * s), 'left', a, 700); text(wnt, x - cw / 2 + 32, y + 11 * s, K.cream, Math.round(11.5 * s), 'left', a * (on ? 0.95 : 0.7), 500);
      });
      glow(cx, cy, 70 * s, light ? 'rgba(201,154,46,.26)' : 'rgba(243,215,122,.5)', a);
      paperCard(cx - 75 * s, cy - 30 * s, 150 * s, 60 * s, 18, K.gold, a, 2); text('The business', cx, cy, K.gold, Math.round(17 * s), 'center', a, 700);
      htext('Objectives can conflict', cx, cy + 50 * s, K.cream, Math.round(12 * s), 'center', a * 0.8, 600);
    }

    // ---------- 6. global trade: goods shipped out, payments back, and an exchange rate that moves ----------
    function drawTrade(t, a) {
      if (a < 0.02) return; const s = sc();
      const P = [[0.08, 0.3, 'Exporter', K.lime], [0.5, 0.06, 'Supplier abroad', K.peach], [0.92, 0.3, 'Customers abroad', K.sky], [0.24, 0.9, 'Factory overseas', K.mint], [0.76, 0.9, 'Head office', K.lav]].map(p => ({ x: X(p[0]), y: Y(1 - p[1]), name: p[2], col: p[3] }));
      const cxm = X(0.5), cym = Y(0.5);
      g.save(); g.globalAlpha = a; g.strokeStyle = light ? 'rgba(47,122,85,.12)' : 'rgba(255,255,255,.07)'; g.lineWidth = 1; g.beginPath(); g.ellipse(cxm, cym, box.w * 0.47, box.h * 0.5, 0, 0, TAU); g.stroke(); g.clip(); g.beginPath();
      for (let i = 1; i < 4; i++) g.ellipse(cxm, cym, box.w * 0.47 * i / 4, box.h * 0.5, 0, 0, TAU); for (let j = -2; j <= 2; j++) { g.moveTo(cxm - box.w * 0.5, cym + j * box.h * 0.18); g.lineTo(cxm + box.w * 0.5, cym + j * box.h * 0.18); } g.stroke(); g.restore();
      const R = [[0, 2], [1, 0], [1, 3], [3, 2], [4, 3], [0, 4], [4, 2]];
      R.forEach(([i, j], k) => {
        const A0 = [P[i].x, P[i].y], B0 = [P[j].x, P[j].y], d = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]), bend = d * 0.16, back = bend + 16;
        qline(A0, B0, bend, P[i].col, 6, a * 0.1); qline(A0, B0, bend, P[i].col, 1.6, a * 0.55, [2, 8], -t * 22); qline(B0, A0, -back, K.gold, 1.3, a * 0.45, [1, 7], -t * 22);
        const u = (t * 0.09 + k * 0.137) % 1, p = curve(A0, B0, bend, u), q = curve(A0, B0, bend, Math.min(1, u + 0.01)), ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
        g.save(); g.globalAlpha = a * ends(u); g.translate(p[0], p[1]); g.rotate(ang); g.scale(s, s); g.fillStyle = P[i].col; rr(-8, -5, 16, 10, 2); g.fill(); g.strokeStyle = light ? 'rgba(255,255,255,.8)' : 'rgba(0,0,0,.3)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-3, -5); g.lineTo(-3, 5); g.moveTo(2.5, -5); g.lineTo(2.5, 5); g.stroke(); g.restore();
        const v = (u + 0.5) % 1, c = curve(B0, A0, -back, v); coin(c[0], c[1], 4.5 * s, a * ends(v), t * 3 + k);
      });
      P.forEach(p => { const r = cl(box.h * 0.04, 12, 20); glow(p.x, p.y, r * 2, light ? p.col + '22' : p.col + '55', a); g.save(); g.globalAlpha = a; g.fillStyle = light ? '#fff' : '#0d1f18'; g.strokeStyle = p.col; g.lineWidth = 3; g.beginPath(); g.arc(p.x, p.y, r, 0, TAU); g.fill(); g.stroke(); g.fillStyle = p.col; g.beginPath(); g.arc(p.x, p.y, r * 0.42, 0, TAU); g.fill(); g.restore(); const below = p.y < cym; htext(p.name, p.x, below ? p.y + r + 18 * s : p.y - r - 16 * s, K.cream, Math.round(14 * s), 'center', a, 700); });
      // exchange rate card
      const r = 1.25 + Math.sin(t * 0.4) * 0.15, up = Math.cos(t * 0.4) > 0, cw = 250 * s, ch = 70 * s, x0 = cxm - cw / 2, y0 = cym - ch / 2;
      paperCard(x0, y0, cw, ch, 16, K.gold, a); text('EXCHANGE RATE', x0 + 14, y0 + 16 * s, K.gold, Math.round(10.5 * s), 'left', a, 700);
      text('$1 = €' + r.toFixed(2), x0 + 14, y0 + 38 * s, K.cream, Math.round(19 * s), 'left', a, 700);
      text(up ? '▲ $ stronger: exports dearer abroad' : '▼ $ weaker: exports cheaper abroad', x0 + 14, y0 + 58 * s, up ? K.red : K.lime, Math.round(11 * s), 'left', a, 600);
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
  // where the hero words end, in canvas pixels (the widest line of text, button or card)
  function textRight(canvas) {
    const copy = canvas.parentElement && canvas.parentElement.querySelector('.start-copy'); if (!copy) return 0;
    const rg = document.createRange(); let r = 0;
    copy.querySelectorAll('h1, .lede').forEach(e => { rg.selectNodeContents(e); r = Math.max(r, rg.getBoundingClientRect().right); });
    copy.querySelectorAll('.start-cta > *, .start-picks, .stage-pick > *').forEach(e => { r = Math.max(r, e.getBoundingClientRect().right); });
    return r ? r - canvas.getBoundingClientRect().left : 0;
  }
  window.Town = { View, IDEAS, ORDER };
})();
