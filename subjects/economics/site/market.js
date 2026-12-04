/* EcBiz Economics: the live market on the start screen. A supply and demand diagram drawn large, with buyers and
   sellers meeting at the price; the curves move to show one idea at a time. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ez = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  // dark-on-light colours for the light Mint ledger hero (names kept from the old night palette)
  const K = { lime: '#2f7a55', gold: '#c99a2e', peach: '#b8672f', cream: '#36504a', lav: '#6a5a9a', mint: '#2a8577', dim: '#9fb5aa', red: '#c2483c', sky: '#3c7298' };
  const IDEAS = {
    equilibrium: { label: 'Equilibrium', say: 'Buyers (lime) and sellers (peach) meet where demand crosses supply. At that price the amount people want to buy equals the amount firms want to sell, so the market clears. The coins are trades happening at the equilibrium price.', key: [['Demand', K.lime], ['Supply', K.peach], ['Trades', K.gold]] },
    demand: { label: 'Demand rises', say: 'Something other than price makes people want more at every price: higher incomes, a trend, a cheaper complement. The whole demand curve shifts right, so the equilibrium price and quantity both rise.', key: [['Old demand', K.dim], ['New demand', K.lime], ['Supply', K.peach]] },
    supply: { label: 'Supply falls', say: 'Costs rise or a harvest fails, so firms offer less at every price. The supply curve shifts left: the price rises and the quantity traded falls. Watch the gap close as sellers drop out.', key: [['Demand', K.lime], ['Old supply', K.dim], ['New supply', K.peach]] },
    ceiling: { label: 'Price ceiling', say: 'A government sets a maximum price below equilibrium. More people want to buy at that price than firms will sell, so there is a shortage: the queue of buyers who leave empty-handed.', key: [['Maximum price', K.red], ['Shortage', K.gold]] },
    flow: { label: 'Circular flow', say: 'Households sell their labour to firms and spend their incomes on firms’ goods. Money (gold) flows one way and goods and work (lime) the other. Saving, taxes and imports leak out; investment, government spending and exports flow back in.', key: [['Money', K.gold], ['Goods and labour', K.lime], ['Leakages and injections', K.lav]] },
    trade: { label: 'Global trade', say: 'Countries specialise in what they produce at lower opportunity cost and trade the rest. Goods travel one way, payments come back, and exchange rates set the price of one currency in another.', key: [['Goods', K.lime], ['Payments', K.gold]] },
  };
  const ORDER = ['equilibrium', 'demand', 'supply', 'ceiling', 'flow', 'trade'];

  function View(canvas, opts) {
    const g = canvas.getContext('2d'), reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    let W = 0, H = 0, box = {}, wide = true, idea = 'equilibrium', t0 = 0, on = false, raf = 0, last = 0, mouse = null;
    const S = { dShift: 0, sShift: 0, ceil: 0, mode: 0 }, T = { dShift: 0, sShift: 0, ceil: 0, mode: 0 };   // shown and target values
    const coins = [], people = []; for (let i = 0; i < 40; i++) coins.push({ u: rnd(i), v: 0.25 + rnd(i + 9) * 0.35, k: i });
    for (let i = 0; i < 26; i++) people.push({ side: i % 2, i, x: 0, y: 0, ph: rnd(i + 3) * TAU });
    function size() { const d = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); wide = W >= 980; box = wide ? { x: W * 0.56, y: H * 0.13, w: W * 0.37, h: H * 0.56 } : { x: W * 0.1, y: H * 0.08, w: W * 0.8, h: H * 0.42 }; }
    const X = u => box.x + u * box.w, Y = v => box.y + (1 - v) * box.h;
    // straight-line curves in unit space: demand P = a - Q, supply P = b + Q
    const dA = () => 0.92 + S.dShift * 0.24;
    function eq() { const a = dA(), b = 0.08 + S.sShift * 0.24; const q = (a - b) / 2; return { q: cl(q, 0.05, 0.95), p: cl(a - q, 0.05, 0.95) }; }
    function apply(name, now) {
      idea = name; t0 = performance.now() / 1000;
      Object.assign(T, { dShift: name === 'demand' ? 1 : 0, sShift: name === 'supply' ? 1 : 0, ceil: name === 'ceiling' ? 1 : 0, mode: name === 'flow' ? 1 : name === 'trade' ? 2 : 0 });
      if (now || reduce) Object.assign(S, T);
      if (opts.onChange) opts.onChange(name, IDEAS[name]);
    }
    function line(x1, y1, x2, y2, col, w, a = 1, dash) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
    function text(s, x, y, col, px = 14, al = 'left', a = 1, w = 600) { g.save(); g.globalAlpha = a; g.fillStyle = col; g.font = `${w} ${px}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); }
    function glow(x, y, r, col, a = 1) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
    function fig(x, y, s, col, a = 1) { g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.arc(x, y - s * 1.05, s * 0.5, 0, TAU); g.fill(); g.beginPath(); g.moveTo(x - s * 0.72, y + s * 0.95); g.quadraticCurveTo(x - s * 0.78, y - s * 0.38, x, y - s * 0.4); g.quadraticCurveTo(x + s * 0.78, y - s * 0.38, x + s * 0.72, y + s * 0.95); g.closePath(); g.fill(); g.restore(); }
    function coin(x, y, r, a, spin) { const w = Math.max(0.8, Math.abs(Math.cos(spin)) * r); g.save(); g.globalAlpha = a; g.fillStyle = K.gold; g.beginPath(); g.ellipse(x, y, w, r, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(120,90,10,.6)'; g.lineWidth = 1; g.stroke(); g.restore(); }
    function box2(x, y, w, h, label, col, a) { g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,255,255,.85)'; g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, y - h / 2, w, h, 16) : g.rect(x - w / 2, y - h / 2, w, h); g.fill(); g.stroke(); g.restore(); text(label, x, y, col, 17, 'center', a, 600); }
    function curve(A, B, bend, u) { const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 - bend; return [(1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * mx + u * u * B[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * my + u * u * B[1]]; }
    function arc(A, B, bend, col, a, w = 2) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - bend, B[0], B[1]); g.stroke(); g.restore(); }

    function drawMarket(t, base) {
      const m = 1 - S.mode; if (m < 0.02) return; const a = m * base;
      line(X(0), Y(0), X(0), Y(1.02), K.cream, 2, a * 0.7); line(X(0), Y(0), X(1.02), Y(0), K.cream, 2, a * 0.7);
      text('Price', X(0) - 10, Y(1.06), K.cream, 13, 'right', a * 0.8, 500); text('Quantity', X(1.02), Y(0) + 22, K.cream, 13, 'right', a * 0.8, 500);
      const dA0 = 0.92, sB0 = 0.08;
      if (S.dShift > 0.02) line(X(0), Y(dA0), X(dA0), Y(0), K.dim, 2.5, a * 0.6, [6, 6]);
      if (S.sShift > 0.02) line(X(0), Y(sB0), X(1 - sB0), Y(1), K.dim, 2.5, a * 0.6, [6, 6]);
      const da = dA(), sb = 0.08 + S.sShift * 0.24;
      line(X(0), Y(da), X(Math.min(1, da)), Y(Math.max(0, da - 1)), K.lime, 4, a); text('D', X(Math.min(1, da)) + 8, Y(Math.max(0, da - 1)) - 4, K.lime, 16, 'left', a);
      line(X(0), Y(sb), X(1 - sb), Y(1), K.peach, 4, a); text('S', X(1 - sb) + 8, Y(1), K.peach, 16, 'left', a);
      const e = eq(), ex = X(e.q), ey = Y(e.p);
      line(X(0), ey, ex, ey, K.cream, 1.5, a * 0.5, [3, 6]); line(ex, ey, ex, Y(0), K.cream, 1.5, a * 0.5, [3, 6]);
      text('P*', X(0) - 10, ey, K.gold, 14, 'right', a); text('Q*', ex, Y(0) + 18, K.gold, 14, 'center', a);
      // traders: buyers on the demand side, sellers on the supply side, coins passing at the price
      const n = Math.round(lerp(13, 8, S.sShift)) + Math.round(S.dShift * 4);
      people.forEach((p, i) => { const k = i >> 1; if (k >= 13) return; const live = k < n; const side = p.side; const sx = side ? X(1.08) + (k % 2) * 16 : X(-0.11) - (k % 2) * 12, sy = Y(0.9 - (k / 13) * 0.85); if (!p.init) { p.x = sx; p.y = sy; p.init = 1; } p.x += (sx - p.x) * 0.08; p.y += (sy - p.y) * 0.08; fig(p.x + Math.sin(t * 1.5 + p.ph) * 1.5, p.y, wide ? 7 : 5, side ? K.peach : K.lime, a * (live ? 0.95 : 0.25)); });
      coins.forEach(c => { c.u += c.v * 0.016; if (c.u > 1) c.u -= 1; const k = c.k % 6, fromB = c.k % 2 === 0, A = [X(-0.12), Y(0.85 - k * 0.14)], B = [X(1.05), Y(0.85 - k * 0.14)], P = curve(fromB ? A : B, fromB ? B : A, (ey - box.y) * 0.25 * (fromB ? 1 : -1), c.u); coin(P[0], P[1], 4, a * Math.sin(c.u * Math.PI) * 0.9, t * 3 + c.k); });
      glow(ex, ey, 26, 'rgba(201,154,46,.35)', a); g.save(); g.globalAlpha = a; g.fillStyle = K.gold; g.beginPath(); g.arc(ex, ey, 6, 0, TAU); g.fill(); g.restore();
      if (S.ceil > 0.02) { const pc = e.p - 0.2, yc = Y(pc), qs = pc - 0.08, qd = 0.92 - pc; line(X(0), yc, X(1), yc, K.red, 3, a * S.ceil); text('Maximum price', X(1), yc - 14, K.red, 14, 'right', a * S.ceil);
        g.save(); g.globalAlpha = a * S.ceil * 0.25; g.fillStyle = K.gold; g.fillRect(X(qs), yc, X(qd) - X(qs), Y(0) - yc); g.restore(); line(X(qs), yc, X(qd), yc, K.gold, 6, a * S.ceil); text('Shortage', (X(qs) + X(qd)) / 2, yc + 20, K.gold, 14, 'center', a * S.ceil);
        for (let k = 0; k < 7; k++) fig(X(qd) + 20 + k * 15, Y(0) - 12, 6, K.lime, a * S.ceil * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + k)))); }
    }
    function drawFlow(t, base) {
      const a = base * cl(1 - Math.abs(S.mode - 1)); if (a < 0.02) return;
      const cx = box.x + box.w / 2, cy = box.y + box.h / 2, rx = box.w * 0.42, ry = box.h * 0.36;
      const Hh = [cx - rx, cy], Ff = [cx + rx, cy];
      box2(Hh[0], Hh[1], 150, 60, 'Households', K.lime, a); box2(Ff[0], Ff[1], 150, 60, 'Firms', K.peach, a);
      arc([Hh[0], cy - 34], [Ff[0], cy - 34], ry * 1.3, K.gold, a * 0.4, 2); arc([Ff[0], cy + 34], [Hh[0], cy + 34], -ry * 1.3, K.gold, a * 0.4, 2);
      text('Spending', cx, cy - ry * 0.75 - 18, K.gold, 14, 'center', a); text('Incomes', cx, cy + ry * 0.75 + 18, K.gold, 14, 'center', a);
      for (let k = 0; k < 14; k++) { const u = ((t * 0.18 + k / 14) % 1); const p = curve([Hh[0], cy - 34], [Ff[0], cy - 34], ry * 1.3, u); coin(p[0], p[1], 5, a * 0.95, t * 3 + k); const q = curve([Ff[0], cy + 34], [Hh[0], cy + 34], -ry * 1.3, u); coin(q[0], q[1], 5, a * 0.95, t * 3 + k + 2); }
      for (let k = 0; k < 9; k++) { const u = ((t * 0.14 + k / 9) % 1); const p = curve([Ff[0], cy - 20], [Hh[0], cy - 20], ry * 0.55, u); g.save(); g.globalAlpha = a * 0.9; g.fillStyle = K.lime; g.fillRect(p[0] - 4, p[1] - 4, 8, 8); g.restore(); }
      const leaks = [['Saving', 'Banks', -0.75], ['Taxes', 'Government', 0], ['Imports', 'Rest of the world', 0.75]];
      leaks.forEach(([l, n, dx], k) => { const x = cx + dx * rx * 0.8, y = cy + ry * 1.45; text(n, x, y + 4, K.lav, 13, 'center', a, 600); const u = ((t * 0.3 + k / 3) % 1); line(x - 10, cy + 20, x - 10, y - 12, K.lav, 1.5, a * 0.5, [3, 5]); coin(x - 10, lerp(cy + 20, y - 12, u), 3.5, a * 0.8, t * 4); line(x + 10, y - 12, x + 10, cy + 20, K.lav, 1.5, a * 0.5, [3, 5]); coin(x + 10, lerp(y - 12, cy + 20, u), 3.5, a * 0.8, t * 4 + 1); text(l, x - 14, (cy + y) / 2, K.lav, 12, 'right', a * 0.8, 500); });
    }
    function drawTrade(t, base) {
      const a = base * cl(1 - Math.abs(S.mode - 2)); if (a < 0.02) return;
      const P = [[0.12, 0.25, 'Malaysia', K.lime], [0.5, 0.12, 'China', K.peach], [0.88, 0.3, 'Germany', K.sky], [0.3, 0.8, 'Brazil', K.mint], [0.75, 0.78, 'Nigeria', K.lav]].map(p => [X(p[0]), Y(1 - p[1]), p[2], p[3]]);
      const R = [[0, 1], [1, 2], [0, 2], [3, 1], [4, 2], [3, 4], [0, 4], [1, 3]];
      R.forEach(([i, j], k) => { const A = P[i], B = P[j], bend = Math.hypot(B[0] - A[0], B[1] - A[1]) * 0.18; arc(A, B, bend, 'rgba(47,122,85,.45)', a * 0.5, 1.5); const u = ((t * 0.12 + k * 0.13) % 1), p = curve(A, B, bend, u); g.save(); g.globalAlpha = a * Math.sin(u * Math.PI); g.fillStyle = K.lime; g.fillRect(p[0] - 5, p[1] - 3.5, 10, 7); g.restore(); const q = curve(B, A, -bend, u); coin(q[0], q[1], 4, a * Math.sin(u * Math.PI), t * 3 + k); });
      P.forEach(p => { glow(p[0], p[1], 46, p[3] + '55', a); g.save(); g.globalAlpha = a; g.fillStyle = p[3]; g.beginPath(); g.arc(p[0], p[1], 9, 0, TAU); g.fill(); g.restore(); text(p[2], p[0], p[1] + 24, K.cream, 13, 'center', a, 500); });
    }
    function step(dt, t) {
      const k = reduce ? 1 : 1 - Math.pow(0.002, dt); for (const key in T) S[key] += (T[key] - S[key]) * k;
      g.clearRect(0, 0, W, H); const base = wide ? 1 : 0.22;
      drawMarket(t, base); drawFlow(t, base); drawTrade(t, base);
    }
    function frame(now) { if (!on) return; raf = requestAnimationFrame(frame); if (document.hidden) { last = now; return; } const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; step(dt, now / 1000); }
    canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top]; });
    addEventListener('resize', () => { size(); people.forEach(p => p.init = 0); if (reduce || !on) step(0.016, performance.now() / 1000); });
    size();
    this.reduce = reduce;
    this.set = (name, now) => { if (!IDEAS[name]) return; apply(name, now); if (reduce || !on) step(0.016, performance.now() / 1000); };
    this.next = () => this.set(ORDER[(ORDER.indexOf(idea) + 1) % ORDER.length]);
    this.start = () => { if (on) return; on = true; size(); last = performance.now(); if (reduce) step(0.016, last / 1000); else raf = requestAnimationFrame(frame); };
    this.stop = () => { on = false; cancelAnimationFrame(raf); };
  }
  window.Market = { View, IDEAS, ORDER };
})();
