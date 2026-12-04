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
    let W = 0, H = 0, box = {}, wide = true, own = false, idea = 'equilibrium', t0 = 0, on = false, raf = 0, last = 0, mouse = null;
    const S = { dShift: 0, sShift: 0, ceil: 0, mode: 0 }, T = { dShift: 0, sShift: 0, ceil: 0, mode: 0 };   // shown and target values
    const people = []; let born = 0;   // born: when the curves first draw themselves in
    for (let i = 0; i < 26; i++) people.push({ side: i % 2, i, x: 0, y: 0, ph: rnd(i + 3) * TAU });
    function size() { const d = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); // wide screens: the chart takes the free space right of the text and stops above the controls card
      const foot = canvas.parentElement && canvas.parentElement.querySelector('.start-foot');
      const left = Math.max(W * 0.56, 690), top = Math.max(H * 0.12, 70), bottom = foot && foot.offsetTop > top ? foot.offsetTop - 56 : H * 0.72;
      const bw = W - left - W * 0.07 - 40, bh = bottom - top;
      own = getComputedStyle(canvas).position !== 'absolute';   // theme.css gives the chart its own row on smaller screens
      wide = !own && W >= 980 && bw >= 300 && bh >= 240;
      const ow = Math.min(W * 0.74, (H - 84) * 1.5);
      box = wide ? { x: left, y: top, w: bw, h: Math.min(bh, bw * 0.95) } : own ? { x: (W - ow) / 2, y: 34, w: ow, h: H - 84 } : { x: W * 0.1, y: H * 0.08, w: W * 0.8, h: H * 0.42 }; }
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

    // a straight segment in unit space, drawn up to `grow` of its length
    function seg(P, col, w, a, dash, grow = 1) { const [p0, p1] = P; line(X(p0[0]), Y(p0[1]), X(lerp(p0[0], p1[0], grow)), Y(lerp(p0[1], p1[1], grow)), col, w, a, dash); }
    function arrow(x1, y1, x2, y2, col, a, w = 2.4) {
      if (a < 0.02 || Math.hypot(x2 - x1, y2 - y1) < 14) return;
      const ang = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(ang) * 4, hy = y2 - Math.sin(ang) * 4;
      line(x1, y1, hx, hy, col, w, a);
      g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(x2, y2);
      g.lineTo(x2 - Math.cos(ang - 0.45) * 11, y2 - Math.sin(ang - 0.45) * 11); g.lineTo(x2 - Math.cos(ang + 0.45) * 11, y2 - Math.sin(ang + 0.45) * 11); g.closePath(); g.fill(); g.restore();
    }
    function pill(s, x, y, col, a, al = 'center', px = 13) {
      if (a < 0.02) return;
      g.save(); g.font = `600 ${px}px Jost, system-ui, sans-serif`; const w = g.measureText(s).width + 14, h = px + 9;
      const bx = al === 'left' ? x : al === 'right' ? x - w : x - w / 2;
      g.globalAlpha = a; g.fillStyle = 'rgba(255,255,255,.95)'; g.strokeStyle = col; g.globalAlpha = a * 0.35; g.lineWidth = 1;
      g.beginPath(); g.roundRect ? g.roundRect(bx, y - h / 2, w, h, h / 2) : g.rect(bx, y - h / 2, w, h); g.globalAlpha = a; g.fill(); g.globalAlpha = a * 0.4; g.stroke(); g.restore();
      text(s, bx + w / 2, y + 0.5, col, px, 'center', a, 600);
    }
    function ring(x, y, r, col, a) { g.save(); g.globalAlpha = a; g.fillStyle = '#fff'; g.strokeStyle = col; g.lineWidth = 2.2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke(); g.restore(); }
    function good(x, y, a) { g.save(); g.globalAlpha = a; g.fillStyle = K.peach; g.beginPath(); g.roundRect ? g.roundRect(x - 4.5, y - 4.5, 9, 9, 2.5) : g.rect(x - 4.5, y - 4.5, 9, 9); g.fill(); g.restore(); }

    function drawMarket(t, base) {
      const m = 1 - S.mode; if (m < 0.02) return; const a = m * base;
      const age = born ? t - born : 9, grow = reduce ? 1 : ez(age / 1.3), later = reduce ? 1 : ez((age - 1.1) / 0.6);
      const dA0 = 0.92, sB0 = 0.08, da = dA(), sb = 0.08 + S.sShift * 0.24;
      const dPts = A => [[Math.max(0, A - 1), Math.min(1, A)], [Math.min(1, A), Math.max(0, A - 1)]], sPts = B => [[0, B], [1 - B, 1]];

      // the figure card: soft white paper, a quiet grid, axes with arrowheads
      g.save(); g.globalAlpha = a * grow; g.fillStyle = 'rgba(255,255,255,.62)'; g.strokeStyle = 'rgba(20,42,35,.1)'; g.lineWidth = 1;
      const cx0 = X(-0.08), cy0 = Y(1.12), cw = X(1.1) - cx0, ch = Y(-0.14) - cy0;
      g.beginPath(); g.roundRect ? g.roundRect(cx0, cy0, cw, ch, 20) : g.rect(cx0, cy0, cw, ch); g.fill(); g.stroke(); g.restore();
      for (let i = 1; i < 4; i++) { line(X(i / 4), Y(0), X(i / 4), Y(1), 'rgba(47,122,85,.08)', 1, a * grow); line(X(0), Y(i / 4), X(1), Y(i / 4), 'rgba(47,122,85,.08)', 1, a * grow); }
      arrow(X(0), Y(0), X(0), Y(lerp(0, 1.06, grow)), K.cream, a * 0.85, 1.8); arrow(X(0), Y(0), X(lerp(0, 1.06, grow)), Y(0), K.cream, a * 0.85, 1.8);
      text('Price', X(0) + 10, Y(1.07), K.cream, 13, 'left', a * 0.85 * grow, 600); text('Quantity', X(1.06), Y(0) + 22, K.cream, 13, 'right', a * 0.85 * grow, 600);

      // old curves stay as faint dashes, with an arrow showing the shift
      const dMoved = S.dShift > 0.02, sMoved = S.sShift > 0.02;
      if (dMoved) { seg(dPts(dA0), K.dim, 2.5, a * S.dShift, [7, 7]); text('D1', X(dA0) + 8, Y(0) - 12, K.dim, 14, 'left', a * S.dShift); arrow(X(dA0 - 0.78) + 8, Y(0.78), X(da - 0.78) - 8, Y(0.78), K.lime, a * S.dShift); }
      if (sMoved) { seg(sPts(sB0), K.dim, 2.5, a * S.sShift, [7, 7]); text('S1', X(1 - sB0) + 8, Y(1), K.dim, 14, 'left', a * S.sShift); arrow(X(0.82 - sB0) - 8, Y(0.82), X(0.82 - sb) + 8, Y(0.82), K.peach, a * S.sShift); }
      const dP = dPts(da), sP = sPts(sb);
      seg(dP, K.lime, 4, a, null, grow); seg(sP, K.peach, 4, a, null, grow);
      text(dMoved ? 'D2' : 'D', X(dP[1][0]) + 8, Y(dP[1][1]) - 12, K.lime, 16, 'left', a * later, 700);
      text(sMoved ? 'S2' : 'S', X(sP[1][0]) + 8, Y(sP[1][1]), K.peach, 16, 'left', a * later, 700);

      // equilibrium: where they cross, with guides to both axes (the old one stays as a ring)
      const e = eq(), ex = X(e.q), ey = Y(e.p), moved = cl(S.dShift + S.sShift), e0 = { q: 0.42, p: 0.5 };
      const ga = a * later * (1 - S.ceil * 0.6);
      line(X(0), ey, ex, ey, K.cream, 1.4, ga * 0.6, [3, 5]); line(ex, ey, ex, Y(0), K.cream, 1.4, ga * 0.6, [3, 5]);
      if (moved > 0.02) {
        line(X(0), Y(e0.p), X(e0.q), Y(e0.p), K.dim, 1.2, ga * moved * 0.8, [2, 5]); line(X(e0.q), Y(e0.p), X(e0.q), Y(0), K.dim, 1.2, ga * moved * 0.8, [2, 5]);
        ring(X(e0.q), Y(e0.p), 5, K.dim, ga * moved); text('E1', X(e0.q) - 10, Y(e0.p) - 14, K.dim, 13, 'right', ga * moved, 700);
        text('P1', X(0) - 10, Y(e0.p), K.dim, 13, 'right', ga * moved, 700); text('Q1', X(e0.q), Y(0) + 16, K.dim, 13, 'center', ga * moved, 700);
        arrow(X(0) - 26, Y(e0.p), X(0) - 26, ey, K.gold, ga * moved, 2); arrow(X(e0.q), Y(0) + 32, ex, Y(0) + 32, K.gold, ga * moved, 2);
      }
      text(moved > 0.5 ? 'P2' : 'P', X(0) - 10, ey, K.cream, 14, 'right', ga, 700); text(moved > 0.5 ? 'Q2' : 'Q', ex, Y(0) + 16, K.cream, 14, 'center', ga, 700);

      // trading at the price: coins come from the buyers, goods from the sellers, and they meet on the curves
      const pc = e.p - 0.2, qs = pc - 0.08, tradeP = lerp(e.p, pc, S.ceil), tradeQ = lerp(e.q, qs, S.ceil), tx = X(tradeQ), ty = Y(tradeP);
      if (!reduce) for (let k = 0; k < 5; k++) {
        const u = (t * 0.22 + k / 5) % 1, f = Math.sin(u * Math.PI) * a * later;
        coin(lerp(X(-0.05), tx - 10, u), ty - 9, 4.5, f * 0.9, t * 3 + k);
        good(lerp(X(1.05), tx + 10, u), ty + 10, f * 0.85);
      }
      glow(ex, ey, 30, 'rgba(201,154,46,.4)', ga); ring(ex, ey, 7, K.gold, ga); g.save(); g.globalAlpha = ga; g.fillStyle = K.gold; g.beginPath(); g.arc(ex, ey, 4, 0, TAU); g.fill(); g.restore();
      text(moved > 0.5 ? 'E2' : 'E', ex + 12, ey - 14, K.gold, 14, 'left', ga, 700);

      // traders: buyers on the left, sellers on the right; the ones who trade stay bright
      text('Buyers', X(-0.11), Y(0.99), K.lime, 12, 'center', a * later, 700); text('Sellers', X(1.09), Y(0.99), K.peach, 12, 'center', a * later, 700);
      const n = Math.round(lerp(13, 8, S.sShift)) + Math.round(S.dShift * 4) - Math.round(S.ceil * 4);
      people.forEach((p, i) => { const k = i >> 1; if (k >= 13) return; const live = k < n; const side = p.side; const sx = side ? X(1.09) + (k % 2 ? 7 : -7) : X(-0.11) + (k % 2 ? 7 : -7), sy = Y(0.92 - (k / 13) * 0.86); if (!p.init) { p.x = sx; p.y = sy; p.init = 1; } p.x += (sx - p.x) * 0.08; p.y += (sy - p.y) * 0.08; const pop = reduce ? 1 : ez((age - 0.6 - k * 0.05) / 0.4); fig(p.x + Math.sin(t * 1.5 + p.ph) * 1.2, p.y, wide ? 7 : 5, side ? K.peach : K.lime, a * pop * (live ? 0.95 : 0.22)); });

      // a maximum price below equilibrium: buyers want more than sellers offer
      if (S.ceil > 0.02) {
        const c = a * S.ceil, yc = Y(pc), qd = 0.92 - pc;
        line(X(0), yc, X(1), yc, K.red, 3, c); pill('Maximum price', X(1), yc - 16, K.red, c, 'right');
        g.save(); g.globalAlpha = c * 0.12; g.fillStyle = K.gold; g.fillRect(X(qs), yc, X(qd) - X(qs), Y(0) - yc); g.restore();
        ring(X(qs), yc, 5, K.peach, c); ring(X(qd), yc, 5, K.lime, c);
        line(X(qs), yc, X(qs), Y(0), K.peach, 1.2, c * 0.7, [3, 4]); line(X(qd), yc, X(qd), Y(0), K.lime, 1.2, c * 0.7, [3, 4]);
        text('Qs', X(qs), Y(0) + 16, K.peach, 13, 'center', c, 700); text('Qd', X(qd), Y(0) + 16, K.lime, 13, 'center', c, 700);
        const sy2 = yc + (Y(0) - yc) * 0.45; arrow(X(qs) + 8, sy2, X(qd) - 2, sy2, K.gold, c, 2); arrow(X(qd) - 8, sy2, X(qs) + 2, sy2, K.gold, c, 2);
        pill('Shortage', (X(qs) + X(qd)) / 2, sy2 - 18, '#8a6a14', c);
      }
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
      g.clearRect(0, 0, W, H); const base = wide || own ? 1 : 0.22;
      drawMarket(t, base); drawFlow(t, base); drawTrade(t, base);
    }
    function frame(now) { if (!on) return; raf = requestAnimationFrame(frame); if (document.hidden) { last = now; return; } const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; step(dt, now / 1000); }
    canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top]; });
    addEventListener('resize', () => { size(); people.forEach(p => p.init = 0); if (reduce || !on) step(0.016, performance.now() / 1000); });
    size();
    this.reduce = reduce;
    this.set = (name, now) => { if (!IDEAS[name]) return; apply(name, now); if (reduce || !on) step(0.016, performance.now() / 1000); };
    this.next = () => this.set(ORDER[(ORDER.indexOf(idea) + 1) % ORDER.length]);
    this.start = () => { if (on) return; on = true; size(); last = performance.now(); if (!born) born = last / 1000; if (reduce) step(0.016, last / 1000); else raf = requestAnimationFrame(frame); };
    this.stop = () => { on = false; cancelAnimationFrame(raf); };
  }
  window.Market = { View, IDEAS, ORDER };
})();
