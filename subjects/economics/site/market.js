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
  // where the hero words end, in canvas pixels (the widest line of text, button or card)
  function textRight(canvas) {
    const copy = canvas.parentElement && canvas.parentElement.querySelector('.start-copy'); if (!copy) return 0;
    const rg = document.createRange(); let r = 0;
    copy.querySelectorAll('h1, .lede').forEach(e => { rg.selectNodeContents(e); r = Math.max(r, rg.getBoundingClientRect().right); });
    copy.querySelectorAll('.start-cta > *, .start-picks, .stage-pick > *').forEach(e => { r = Math.max(r, e.getBoundingClientRect().right); });
    return r ? r - canvas.getBoundingClientRect().left : 0;
  }

  function View(canvas, opts) {
    const g = canvas.getContext('2d'), reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    let W = 0, H = 0, box = {}, wide = true, own = false, idea = 'equilibrium', t0 = 0, on = false, raf = 0, last = 0, mouse = null;
    const S = { dShift: 0, sShift: 0, ceil: 0, mode: 0 }, T = { dShift: 0, sShift: 0, ceil: 0, mode: 0 };   // shown and target values
    const people = []; let born = 0;   // born: when the curves first draw themselves in
    for (let i = 0; i < 26; i++) people.push({ side: i % 2, i, x: 0, y: 0, ph: rnd(i + 3) * TAU });
    function size() { const d = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); // wide screens: the chart takes the free space right of the text and stops above the controls card
      const foot = canvas.parentElement && canvas.parentElement.querySelector('.start-foot'), big = W >= 1560;
      // big screens: start just right of where the words end, so the chart fills the screen with no empty gap
      const left = big ? Math.max(textRight(canvas) + Math.max(110, W * 0.05), W * 0.42) : Math.max(textRight(canvas) + 56, W * 0.5);
      const top = Math.max(H * (big ? 0.15 : 0.12), 70), bottom = foot && foot.offsetTop > top ? foot.offsetTop - 22 : H * 0.72;
      // the paper card reaches 0.12 above and 0.14 below the axes, so it must still clear the controls card
      const room = W - left - (big ? Math.max(W * 0.045, 80) : 36), bh = (bottom - top) / 1.14, bw = Math.min(room / 1.32, bh * (big ? 1.7 : 2.1));
      own = getComputedStyle(canvas).position !== 'absolute';   // theme.css gives the chart its own row on smaller screens
      wide = !own && W >= 980 && bw >= 300 && bh >= 240;
      const oh = (H - 16) / 1.26, ow = Math.min(W * (W < 420 ? 0.7 : 0.74), oh * 1.7);   // the paper card reaches 0.12 above and 0.14 below the axes
      box = wide ? { x: left + (room - bw * 1.32) / 2 + bw * 0.17, y: top, w: bw, h: Math.min(bh, bw * 0.95) } : own ? { x: (W - ow) / 2, y: 8 + oh * 0.12, w: ow, h: oh } : { x: W * 0.1, y: H * 0.08, w: W * 0.8, h: H * 0.42 }; }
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
    function htext(s, x, y, col, px, al, a, w) { if (a < 0.02) return; g.save(); g.globalAlpha = a; g.font = `${w} ${px}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 4; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
    function fig(x, y, s, col, a = 1) { g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.arc(x, y - s * 1.05, s * 0.5, 0, TAU); g.fill(); g.beginPath(); g.moveTo(x - s * 0.72, y + s * 0.95); g.quadraticCurveTo(x - s * 0.78, y - s * 0.38, x, y - s * 0.4); g.quadraticCurveTo(x + s * 0.78, y - s * 0.38, x + s * 0.72, y + s * 0.95); g.closePath(); g.fill(); g.restore(); }
    function coin(x, y, r, a, spin) { if (a < 0.02) return; const w = Math.max(0.8, Math.abs(Math.cos(spin)) * r); g.save(); g.globalAlpha = a; g.fillStyle = '#9a7424'; g.beginPath(); g.ellipse(x, y + 1, w, r, 0, 0, TAU); g.fill(); g.fillStyle = K.gold; g.beginPath(); g.ellipse(x, y, w, r, 0, 0, TAU); g.fill(); if (w > r * 0.5) { g.fillStyle = '#f2dc96'; g.beginPath(); g.ellipse(x - w * 0.22, y - r * 0.24, w * 0.38, r * 0.38, 0, 0, TAU); g.fill(); } g.restore(); }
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
      const cx0 = X(-0.17), cy0 = Y(1.12), cw = X(1.15) - cx0, ch = Y(-0.14) - cy0;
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
      ring(ex, ey, 7, K.gold, ga); g.save(); g.globalAlpha = ga; g.fillStyle = K.gold; g.beginPath(); g.arc(ex, ey, 4, 0, TAU); g.fill(); g.restore();
      pill(moved > 0.5 ? 'E2' : 'E', ex + 24, ey - 4, '#8a6a14', ga, 'center', 13);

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
    // ---------- shared bits for the flow and trade scenes ----------
    function rr(x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
    function paper(a) { if (a < 0.02) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,255,255,.62)'; g.strokeStyle = 'rgba(20,42,35,.1)'; g.lineWidth = 1; rr(X(-0.17), Y(1.12), X(1.15) - X(-0.17), Y(-0.14) - Y(1.12), 20); g.fill(); g.stroke(); g.restore(); }
    // a quadratic arc from A to B (a positive bend lifts the middle), drawn up to u1 of its length
    function qline(A, B, bend, col, w, a, dash, off, u1 = 1) {
      if (a < 0.02 || u1 <= 0.001) return; g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
      if (dash) { g.setLineDash(dash); g.lineDashOffset = off || 0; }
      g.beginPath(); for (let i = 0; i <= 36; i++) { const p = curve(A, B, bend, (i / 36) * u1); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); g.restore(); }
    function headAt(A, B, bend, u, col, a, s = 8) { if (a < 0.02) return; const p = curve(A, B, bend, u), q = curve(A, B, bend, u + 0.01), ang = Math.atan2(q[1] - p[1], q[0] - p[0]); g.save(); g.globalAlpha = a; g.fillStyle = col; g.translate(p[0], p[1]); g.rotate(ang); g.beginPath(); g.moveTo(s, 0); g.lineTo(-s * 0.65, -s * 0.65); g.lineTo(-s * 0.65, s * 0.65); g.closePath(); g.fill(); g.restore(); }
    function icon(kind, cx, cy, s, col) {
      g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 1.9; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
      if (kind === 'house') { g.moveTo(cx - s, cy - s * 0.05); g.lineTo(cx, cy - s); g.lineTo(cx + s, cy - s * 0.05); g.moveTo(cx - s * 0.72, cy - s * 0.3); g.lineTo(cx - s * 0.72, cy + s * 0.85); g.lineTo(cx + s * 0.72, cy + s * 0.85); g.lineTo(cx + s * 0.72, cy - s * 0.3); g.stroke(); g.fillRect(cx - s * 0.2, cy + s * 0.25, s * 0.4, s * 0.6); }
      else if (kind === 'factory') { g.moveTo(cx - s, cy + s * 0.85); g.lineTo(cx - s, cy - s * 0.1); g.lineTo(cx - s * 0.4, cy - s * 0.5); g.lineTo(cx - s * 0.4, cy - s * 0.1); g.lineTo(cx + s * 0.2, cy - s * 0.5); g.lineTo(cx + s * 0.2, cy - s); g.lineTo(cx + s * 0.65, cy - s); g.lineTo(cx + s * 0.65, cy + s * 0.85); g.closePath(); g.stroke(); }
      else if (kind === 'bank' || kind === 'gov') {
        if (kind === 'bank') { g.moveTo(cx - s, cy - s * 0.35); g.lineTo(cx, cy - s); g.lineTo(cx + s, cy - s * 0.35); g.closePath(); }
        else { g.arc(cx, cy - s * 0.35, s * 0.55, Math.PI, 0); g.moveTo(cx - s, cy - s * 0.35); g.lineTo(cx + s, cy - s * 0.35); }
        for (let i = -1; i <= 1; i++) { g.moveTo(cx + i * s * 0.6, cy - s * 0.15); g.lineTo(cx + i * s * 0.6, cy + s * 0.6); }
        g.moveTo(cx - s, cy + s * 0.85); g.lineTo(cx + s, cy + s * 0.85); g.stroke(); }
      else if (kind === 'globe') { g.arc(cx, cy, s, 0, TAU); g.moveTo(cx - s, cy); g.lineTo(cx + s, cy); g.moveTo(cx + s * 0.45, cy - s * 0.9); g.ellipse(cx, cy, s * 0.45, s, 0, -Math.PI / 2, Math.PI * 1.5); g.stroke(); }
      g.restore(); }
    // a white card with a coloured icon badge, a title and a small line under it
    function card(x, y, w, h, title, sub, col, a, kind) {
      if (a < 0.02) return; const bs = Math.min(19, h * 0.3); g.save(); g.font = `700 ${Math.min(17, h * 0.27)}px Jost, system-ui, sans-serif`; let need = g.measureText(title).width; g.font = '500 12px Jost, system-ui, sans-serif'; if (sub) need = Math.max(need, g.measureText(sub).width); g.restore(); if (kind) w = Math.max(w, need + bs * 2 + 40);
      const x0 = x - w / 2, y0 = y - h / 2, r = Math.min(18, h / 2.6);
      g.save(); g.globalAlpha = a * 0.09; g.fillStyle = '#14322a'; rr(x0 + 1, y0 + 6, w, h, r); g.fill();
      g.globalAlpha = a; g.fillStyle = '#fff'; rr(x0, y0, w, h, r); g.fill(); g.globalAlpha = a * 0.5; g.strokeStyle = col; g.lineWidth = 1.5; g.stroke();
      if (!kind) { g.restore(); text(title, x, y, col, 15, 'center', a, 700); return; }   // no room for a picture on a phone
      g.globalAlpha = a * 0.12; g.fillStyle = col; g.beginPath(); g.arc(x0 + bs + 12, y, bs, 0, TAU); g.fill(); g.globalAlpha = a; icon(kind, x0 + bs + 12, y, bs * 0.52, col); g.restore();
      const tx = x0 + bs * 2 + 22;
      if (sub) { text(title, tx, y - 9, col, Math.min(17, h * 0.27), 'left', a, 700); text(sub, tx, y + 11, K.cream, 12, 'left', a * 0.75, 500); }
      else text(title, tx, y, col, Math.min(17, h * 0.27), 'left', a, 700); }
    function parcel(x, y, s, col, a) { if (a < 0.02) return; g.save(); g.globalAlpha = a; g.fillStyle = col; rr(x - s, y - s * 0.8, s * 2, s * 1.6, 2.5); g.fill(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x, y - s * 0.8); g.lineTo(x, y + s * 0.8); g.moveTo(x - s, y - s * 0.15); g.lineTo(x + s, y - s * 0.15); g.stroke(); g.restore(); }
    const ends = u => cl(Math.min(u, 1 - u) * 9);   // fade items in and out near the cards

    // ---------- the circular flow of income ----------
    function drawFlow(t, base) {
      const a = base * cl(1 - Math.abs(S.mode - 1)); if (a < 0.02) return;
      const age = reduce ? 9 : t - t0, gr = reduce ? 1 : ez(age / 1.2), lab = reduce ? 1 : ez((age - 0.9) / 0.5);
      paper(a);
      const L0 = X(-0.12), bw = X(1.1) - L0, bh = box.h, nar = bw < 480, sc = cl(bh / 520, 1, 1.45), cw = nar ? bw * 0.37 : cl(bw * 0.21, 150, 240), ch = nar ? 44 : cl(bh * 0.12, 58, 80), cy = box.y + bh * 0.3;
      const Hx = L0 + cw / 2, Fx = L0 + bw - cw / 2, R1 = nar ? 116 : bh * 0.42, R2 = nar ? 34 : bh * 0.12, dash = -t * 26;
      const SP = [[Hx + cw * 0.12, cy - ch / 2], [Fx - cw * 0.12, cy - ch / 2], R1];    // spending: households to firms, over the top
      const IN = [[Fx - cw * 0.12, cy + ch / 2], [Hx + cw * 0.12, cy + ch / 2], -R1];   // incomes: firms to households, underneath
      const GS = [[Fx - cw / 2 - 4, cy - 13], [Hx + cw / 2 + 4, cy - 13], R2];          // goods and services: firms to households
      const LB = [[Hx + cw / 2 + 4, cy + 13], [Fx - cw / 2 - 4, cy + 13], -R2];         // labour: households to firms
      // the tracks: a soft band with a dashed line that runs the way the flow goes
      [[SP, K.gold], [IN, K.gold], [GS, K.lime], [LB, K.lime]].forEach(([L, col], i) => {
        const outer = i < 2;
        qline(L[0], L[1], L[2], col, outer ? 14 : 10, a * 0.13, null, 0, gr);
        qline(L[0], L[1], L[2], col, 2, a * 0.6, [2, 9], dash, gr);
        headAt(L[0], L[1], L[2], 0.86, col, a * lab, outer ? 9 : 7);
      });
      // money: spinning coins on the outer loop
      if (!reduce) for (let k = 0; k < 12; k++) { const u = (t * 0.1 + k / 12) % 1; const p = curve(...SP, u), q = curve(...IN, u); coin(p[0], p[1], 5.5 * sc, a * ends(u) * gr, t * 3 + k); coin(q[0], q[1], 5.5 * sc, a * ends(u) * gr, t * 3 + k + 1.7); }
      // goods (parcels) one way, workers the other, on the inner loop
      if (!reduce) for (let k = 0; k < 7; k++) { const u = (t * 0.08 + k / 7) % 1; const p = curve(...GS, u), q = curve(...LB, u); parcel(p[0], p[1], 5 * sc, K.lime, a * ends(u) * gr); fig(q[0], q[1] + 2, 5.5 * sc, K.mint, a * ends(u) * gr); }
      // leakages leave the income flow and injections come back into it
      const sy = box.y + bh * 0.98, sw = nar ? bw * 0.315 : cl(bw * 0.27, 150, 250), sh = nar ? 40 : cl(bh * 0.11, 50, 62);
      const tight = bw < 760; [['Banks', 'Saving out, investment in', 'bank', tight ? 0.16 : 0.2, 'Saving', 'Investment'], ['Government', 'Taxes out, spending in', 'gov', 0.5, 'Taxes', 'Gov. spending'], [tight ? 'Abroad' : 'Rest of the world', 'Imports out, exports in', 'globe', tight ? 0.84 : 0.8, 'Imports', 'Exports']].forEach(([n, sub, kind, fx, out, inn], k) => {
        const x = L0 + bw * fx, u = (x - IN[0][0]) / (IN[1][0] - IN[0][0]), top = nar && k === 1 ? cy + 114 : curve(...IN, cl(u))[1] + 8, bot = sy - sh / 2 - 4, la = a * lab;
        const gap = nar ? 8 : 12, ly = nar ? cy + (k === 1 ? 158 : 134) : (top + bot) / 2, lx = nar ? 13 : 20;
        arrow(x - gap, top, x - gap, bot, K.lav, la * 0.7, 1.6); arrow(x + gap, bot, x + gap, top, K.lav, la * 0.7, 1.6);
        if (!reduce) { const v = (t * 0.35 + k / 3) % 1; coin(x - gap, lerp(top, bot, v), 4 * sc, la * ends(v), t * 4 + k); coin(x + gap, lerp(bot, top, v), 4 * sc, la * ends(v), t * 4 + k + 1); }
        text(out, x - lx, ly, K.lav, Math.round(13 * sc), 'right', la, 600); text(nar && k === 1 ? 'Spending' : inn, x + lx, ly, K.lav, Math.round(13 * sc), 'left', la, 600);
        card(x, sy, sw, sh, n, bw > 700 ? sub : '', K.lav, a * lab, nar ? '' : kind);
      });
      card(Hx, cy, cw, ch, 'Households', bw > 620 ? 'Own the factors' : '', K.lime, a, nar ? '' : 'house'); card(Fx, cy, cw, ch, 'Firms', bw > 620 ? 'Make goods' : '', K.peach, a, nar ? '' : 'factory');
      const ap = L => curve(...L, 0.5);
      let p = ap(SP); pill('Spending on goods and services', p[0], p[1] - 18 * sc, '#8a6a14', a * lab, 'center', Math.round(13 * sc));
      p = ap(IN); pill('Incomes: wages, rent, interest, profit', p[0], p[1] + 18 * sc, '#8a6a14', a * lab, 'center', Math.round(13 * sc));
      p = ap(GS); pill('Goods and services', p[0], p[1] - (nar ? 15 : 16), K.lime, a * lab, 'center', Math.round(13 * sc));
      p = ap(LB); pill('Labour and other factors', p[0], p[1] + 16, K.lime, a * lab, 'center', Math.round(13 * sc));
    }

    // ---------- global trade ----------
    const NATIONS = [[0.08, 0.3, 'Malaysia', 'MYR', 'Palm oil', 'lime'], [0.5, 0.08, 'China', 'CNY', 'Electronics', 'peach'], [0.92, 0.3, 'Germany', 'EUR', 'Cars', 'sky'], [0.24, 0.88, 'Brazil', 'BRL', 'Coffee', 'mint'], [0.76, 0.88, 'Nigeria', 'NGN', 'Crude oil', 'lav']];
    const ROUTES = [[0, 1], [1, 2], [0, 2], [3, 1], [4, 2], [3, 4], [0, 4], [2, 3]];
    const RATES = [['EUR', 'MYR', 4.9], ['CNY', 'MYR', 0.62], ['EUR', 'BRL', 6.2], ['CNY', 'NGN', 210], ['MYR', 'NGN', 340]];   // example rates for the picture only
    function drawTrade(t, base) {
      const a = base * cl(1 - Math.abs(S.mode - 2)); if (a < 0.02) return;
      const age = reduce ? 9 : t - t0, gr = reduce ? 1 : ez(age / 1.2), lab = reduce ? 1 : ez((age - 0.7) / 0.5);
      paper(a);
      // a quiet globe grid behind everything
      const cx = X(0.49), cy = Y(0.5), rx = (X(1.08) - X(-0.1)) * 0.47, ry = box.h * 0.5, sc = cl(box.h / 520, 1, 1.45);
      g.save(); g.globalAlpha = a * gr; g.strokeStyle = 'rgba(47,122,85,.13)'; g.lineWidth = 1; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.stroke(); g.clip();
      g.beginPath(); for (let i = 1; i < 4; i++) g.ellipse(cx, cy, rx * i / 4, ry, 0, 0, TAU); for (let j = -2; j <= 2; j++) { g.moveTo(cx - rx, cy + j * ry * 0.36); g.lineTo(cx + rx, cy + j * ry * 0.36); } g.stroke(); g.restore();
      const XT = u => lerp(X(-0.1), X(1.08), u), P = NATIONS.map(n => ({ x: XT(n[0]), y: lerp(Y(1.03), Y(-0.05), n[1]), name: n[2], cur: n[3], ex: n[4], col: K[n[5]] }));
      ROUTES.forEach(([i, j], k) => {
        const A = [P[i].x, P[i].y], B = [P[j].x, P[j].y], d = Math.hypot(B[0] - A[0], B[1] - A[1]), bend = d * 0.16, back = d * 0.16 + 16;
        qline(A, B, bend, P[i].col, 6, a * 0.1, null, 0, gr); qline(A, B, bend, P[i].col, 1.6, a * 0.55, [2, 8], -t * 22, gr);
        qline(B, A, -back, '#c99a2e', 1.4, a * 0.5, [1, 7], -t * 22, gr);
        if (reduce) return;
        const u = (t * 0.09 + k * 0.137) % 1, p = curve(A, B, bend, u), q = curve(A, B, bend, u + 0.01), ang = Math.atan2(q[1] - p[1], q[0] - p[0]), f = a * ends(u) * gr;
        // a container ship's box in the exporter's colour, with a short wake
        for (let w = 1; w <= 3; w++) { const pw = curve(A, B, bend, Math.max(0, u - w * 0.018)); g.save(); g.globalAlpha = f * (0.25 - w * 0.06); g.fillStyle = P[i].col; g.beginPath(); g.arc(pw[0], pw[1], 3.2 - w * 0.6, 0, TAU); g.fill(); g.restore(); }
        g.save(); g.globalAlpha = f; g.translate(p[0], p[1]); g.rotate(ang); g.scale(sc, sc); g.fillStyle = P[i].col; rr(-8, -5, 16, 10, 2); g.fill(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-3, -5); g.lineTo(-3, 5); g.moveTo(2.5, -5); g.lineTo(2.5, 5); g.stroke(); g.restore();
        const v = (t * 0.09 + k * 0.137 + 0.5) % 1, c = curve(B, A, -back, v); coin(c[0], c[1], 4.5 * sc, a * ends(v) * gr, t * 3 + k);   // payment going back
      });
      P.forEach((p, k) => {
        const pop = reduce ? 1 : ez((age - k * 0.08) / 0.5), pa = a * pop, r = cl(box.h * 0.055, 20, 28);
        g.save(); g.globalAlpha = pa; g.fillStyle = '#fff'; g.strokeStyle = p.col; g.lineWidth = 3; g.beginPath(); g.arc(p.x, p.y, r, 0, TAU); g.fill(); g.stroke(); g.restore();
        text(p.cur, p.x, p.y + 0.5, p.col, Math.round(r * 0.5), 'center', pa, 700);
        const below = p.y < cy, ly = below ? p.y + r + 16 * sc : p.y - r - 32 * sc;
        const tx = cl(p.x, 56, W - 56); htext(p.name, tx, ly, K.cream, Math.round(14 * sc), 'center', pa, 700); htext('exports ' + p.ex.toLowerCase(), tx, ly + 17 * sc, p.col, Math.round(13 * sc), 'center', pa, 600);
      });
      // an exchange rate card in the middle: one rate at a time, gently moving
      const i = Math.floor((reduce ? 0 : t) / 4) % RATES.length, [c1, c2, r0] = RATES[i], rate = s => r0 * (1 + 0.012 * Math.sin(s * 0.9 + i) + 0.006 * Math.sin(s * 2.3 + i * 2));
      const fmt = v => v < 10 ? v.toFixed(2) : Math.round(v).toLocaleString('en-GB'), cwid = 220, chei = 82, x0 = cx - cwid / 2, y0 = box.w < 390 ? (P[0].y + P[3].y) / 2 - chei / 2 + 5 : cy - chei / 2 + box.h * 0.04;
      const ca = a * lab; if (ca < 0.02) return;
      g.save(); g.globalAlpha = ca * 0.09; g.fillStyle = '#14322a'; rr(x0 + 1, y0 + 6, cwid, chei, 16); g.fill(); g.globalAlpha = ca; g.fillStyle = '#fff'; rr(x0, y0, cwid, chei, 16); g.fill(); g.strokeStyle = 'rgba(168,130,44,.45)'; g.lineWidth = 1.5; g.stroke(); g.restore();
      text('Exchange rate (example)', x0 + 14, y0 + 16, '#8a6a14', 13, 'left', ca, 600);
      text(`1 ${c1} = ${fmt(rate(t))} ${c2}`, x0 + 14, y0 + 40, K.cream, 19, 'left', ca, 700);
      const up = rate(t) >= rate(t - 0.4); text(up ? '▲' : '▼', x0 + cwid - 16, y0 + 16, up ? K.lime : K.red, 11, 'right', ca, 700);
      g.save(); g.globalAlpha = ca; g.strokeStyle = up ? K.lime : K.red; g.lineWidth = 1.6; g.lineJoin = 'round'; g.beginPath();
      for (let s = 0; s <= 30; s++) { const tt = t - 6 + s * 0.2, v = (rate(tt) / r0 - 0.982) / 0.036, px = x0 + 14 + s * ((cwid - 28) / 30), py = y0 + chei - 8 - cl(v) * 12; s ? g.lineTo(px, py) : g.moveTo(px, py); }
      g.stroke(); g.restore();
    }
    function step(dt, t) {
      const k = reduce ? 1 : 1 - Math.pow(0.002, dt); for (const key in T) S[key] += (T[key] - S[key]) * k;
      g.clearRect(0, 0, W, H); const base = wide || own ? 1 : 0.22;
      drawMarket(t, base); drawFlow(t, base); drawTrade(t, base);
    }
    function frame(now) { if (!on) return; raf = requestAnimationFrame(frame); if (document.hidden) { last = now; return; } const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; step(dt, now / 1000); }
    canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); const k = W / (r.width || W); mouse = [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; });
    addEventListener('resize', () => { size(); people.forEach(p => p.init = 0); if (reduce || !on) step(0.016, performance.now() / 1000); });
    size();
    this.reduce = reduce;
    this.set = (name, now) => { if (!IDEAS[name]) return; apply(name, now); if (reduce || !on) step(0.016, performance.now() / 1000); };
    // one settled drawing, nothing moving
    this.still = name => { if (on || !IDEAS[name]) return; size(); born = -99; apply(name, true); step(1, performance.now() / 1000 + 9); };
    this.next = () => this.set(ORDER[(ORDER.indexOf(idea) + 1) % ORDER.length]);
    this.start = () => { if (on) return; on = true; size(); last = performance.now(); if (!born) born = last / 1000; if (reduce) step(0.016, last / 1000); else raf = requestAnimationFrame(frame); };
    this.stop = () => { on = false; cancelAnimationFrame(raf); };
  }
  window.Market = { View, IDEAS, ORDER };
})();
