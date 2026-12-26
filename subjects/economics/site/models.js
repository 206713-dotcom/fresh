/* EcBiz Economics: live models. Each M.<name>(root) fills one .fig element. The diagrams use straight-line
   demand and supply in simple units, the way the IGCSE diagrams are drawn, so the numbers are illustrative. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, M = {}, kills = new Set(); let uid = 0;
  const reduce = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const C = { d: '#2f7a55', s: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#62786e', gold: '#a8822c', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (Math.round(x * 10) / 10).toFixed(1), f0 = x => Math.round(x);
  function cv(canvas, h) { const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600); canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h }; }
  function loop(canvas, step) {
    let on = false, raf = 0, last = 0, dead = false; const still = reduce();
    const tick = t => { if (!on || dead) return; const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; step(dt, t / 1000); raf = requestAnimationFrame(tick); };
    let io = null;
    if (still || !window.IntersectionObserver) { if (still) setTimeout(() => { if (!dead) step(1, 0); }, 0); else { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } }
    else { io = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !on) { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } else if (!v) { on = false; cancelAnimationFrame(raf); } }); io.observe(canvas); }
    const kill = () => { dead = true; on = false; cancelAnimationFrame(raf); if (io) io.disconnect(); }; kills.add(kill);
    return { poke: () => { if (still) step(1, performance.now() / 1000); } };
  }
  function frame(root, title, note) { root.className = 'fig'; root.innerHTML = `<div class="fig-head"><h3>${title}</h3><span class="live-dot">Live</span></div><div class="fig-body"></div>${note ? `<p class="fig-note">${note}</p>` : ''}`; return root.querySelector('.fig-body'); }
  const id = p => `m${++uid}-${p}`;
  const slider = (label, min, max, step, val, key) => { const i = id(key); return `<label for="${i}"><span>${label} <b data-out="${key}"></b></span><input id="${i}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`; };
  const seg = (items, on, key) => `<div class="seg" role="group" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === on ? 'is-on' : ''}">${t}</button>`).join('')}</div>`;
  function wire(body, state, ui, L) {
    body.addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return; state[k] = +e.target.value; ui(); L.poke(); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-seg] button'); if (!b) return; const s = b.parentElement; [...s.children].forEach(c => c.classList.toggle('is-on', c === b)); state[s.dataset.seg] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; ui(); L.poke(); });
  }
  const out = (body, k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };
  // a plot area in 0..1 units with the axes drawn the IGCSE way
  function plot(g, w, h, xl, yl, pad = { l: 46, r: 24, t: 20, b: 36 }) {
    const X = u => pad.l + u * (w - pad.l - pad.r), Y = v => h - pad.b - v * (h - pad.t - pad.b);
    g.clearRect(0, 0, w, h);
    g.save(); g.strokeStyle = 'rgba(47,122,85,.08)'; g.lineWidth = 1; g.beginPath();
    for (let i = 1; i < 5; i++) { g.moveTo(X(i / 5), Y(0)); g.lineTo(X(i / 5), Y(1)); g.moveTo(X(0), Y(i / 5)); g.lineTo(X(1), Y(i / 5)); }
    g.stroke(); g.strokeStyle = C.ink2; g.fillStyle = C.ink2; g.lineWidth = 1.6; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(X(0), Y(1.03)); g.lineTo(X(0), Y(0)); g.lineTo(X(1.03), Y(0)); g.stroke();
    g.beginPath(); g.moveTo(X(0), Y(1.03) - 7); g.lineTo(X(0) - 4, Y(1.03) + 1); g.lineTo(X(0) + 4, Y(1.03) + 1); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(X(1.03) + 7, Y(0)); g.lineTo(X(1.03) - 1, Y(0) - 4); g.lineTo(X(1.03) - 1, Y(0) + 4); g.closePath(); g.fill(); g.restore();
    txt(g, yl, X(0) + 10, Y(1.04), C.ink2, 12, 'left', 600); txt(g, xl, X(1.03), Y(0) + 22, C.ink2, 12, 'right', 600);
    return { X, Y, T: placer(g, h), used: { x: [], y: [] } };
  }
  /* Never under 12 px, and never cut off: a label that would cross the edge of the canvas is moved in. */
  function txt(g, s, x, y, col = C.ink, px = 13, al = 'left', w = 500) { g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, inside(g, s, x, al), y); }
  function inside(g, s, x, al) { const m = g.getTransform(), n = g.measureText(s).width, l = al === 'center' ? x - n / 2 : al === 'right' ? x - n : x; return x + cl(l, 3, Math.max(3, g.canvas.width / m.a - 3 - n)) - l; }
  /* A label with the page's white behind its letters, so a line that passes behind does not cut through it. */
  function txtOn(g, s, x, y, col, px, al = 'center', w = 700) { g.save(); g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.lineWidth = 3.4; g.lineJoin = 'round'; g.strokeStyle = '#fff'; x = inside(g, s, x, al); g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
  /* Labels that move with the sliders: each takes the first of its places ([x, y, alignment], …) that is clear of the lines and of the labels already put down. */
  function placer(g, h) {
    const segs = [], boxes = [], hit = (b, [x1, y1, x2, y2]) => { const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 3) || 1; for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; if (x > b[0] && x < b[2] && y > b[1] && y < b[3]) return true; } return false; };
    return {
      line(P, x1, y1, x2, y2) { segs.push([P.X(x1), P.Y(y1), P.X(x2), P.Y(y2)]); },
      put(s, places, col, px = 12, w = 700) {
        g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; const n = g.measureText(s).width, r = Math.max(12, px) * .6;
        const box = ([x, y, al]) => { const X = inside(g, s, x, al), l = al === 'center' ? X - n / 2 : al === 'right' ? X - n : X; return [l - 1, y - r, l + n + 1, y + r]; };
        const clash = b => segs.filter(q => hit(b, q)).length + 3 * boxes.filter(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]).length + (b[1] < 2 || b[3] > h - 2 ? 5 : 0);
        const best = places.map(p => [clash(box(p)), p]).reduce((a, b) => b[0] < a[0] ? b : a);
        boxes.push(box(best[1])); txtOn(g, s, best[1][0], best[1][1], col, px, best[1][2], w);
      }
    };
  }
  function ln(g, P, x1, y1, x2, y2, col, w = 3, dash) { if (P.T) P.T.line(P, x1, y1, x2, y2); g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(P.X(x1), P.Y(y1)); g.lineTo(P.X(x2), P.Y(y2)); g.stroke(); g.restore(); }
  // two guides close together: the second letter steps aside, and is left out when both are at the same place
  function guide(g, P, x, y, lx, ly) {
    ln(g, P, 0, y, x, y, C.ink3, 1.2, [3, 4]); ln(g, P, x, y, x, 0, C.ink3, 1.2, [3, 4]);
    const clear = (v, list, gap) => { const o = list.find(q => Math.abs(q - v) < gap); if (o != null) { if (Math.abs(o - v) < 1.5) return null; v = o + (v > o ? gap : -gap); } list.push(v); return v; };
    if (ly) { const v = clear(P.Y(y), P.used.y, 15); if (v != null) txt(g, ly, P.X(0) - 6, v, C.ink2, 12, 'right', 600); }
    if (lx) { const v = clear(P.X(x), P.used.x, 19); if (v != null) txt(g, lx, v, P.Y(0) + 13, C.ink2, 12, 'center', 600); }
  }
  function dot(g, P, x, y, col = C.gold, r = 5) { const px = P.X(x), py = P.Y(y); g.save(); g.globalAlpha = 0.16; g.fillStyle = col; g.beginPath(); g.arc(px, py, r * 2.3, 0, TAU); g.fill(); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.arc(px, py, r + 2, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(px, py, r, 0, TAU); g.fill(); }
  function area(g, P, pts, col, a = 0.22) { g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(P.X(x), P.Y(y)) : g.moveTo(P.X(x), P.Y(y))); g.closePath(); g.fill(); g.restore(); }
  const ease = (o, k, target, dt) => { o[k] += (target - o[k]) * cl(dt * 7); return o[k]; };
  // demand P = a - bQ, supply P = c + dQ (all in 0..1 units)
  const eqm = (a, b, c, d) => { const q = (a - c) / (b + d); return { q, p: a - b * q }; };

  /* ---------- 1. supply and demand ---------- */
  const CAUSES = { none: ['', 0, 0], income: ['Incomes rise (normal good)', 1, 0], fashion: ['It goes out of fashion', -1, 0], sub: ['A substitute gets cheaper', -1, 0], cost: ['Raw materials cost more', 0, -1], tech: ['Better technology', 0, 1], subsidy: ['The government gives a subsidy', 0, 1] };
  M.market = function (root) {
    const body = frame(root, 'Supply and demand', 'Pick a change and watch which curve moves. A change in the good’s own price is a movement along a curve; anything else shifts a curve.');
    const S = { cause: 'none', dS: 0, sS: 0 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${seg(Object.keys(CAUSES).map(k => [k, k === 'none' ? 'No change' : CAUSES[k][0]]), 'none', 'cause')}${slider('Demand shift', -1, 1, 0.05, 0, 'dS')}${slider('Supply shift', -1, 1, 0.05, 0, 'sS')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { d: 0, s: 0 };
    function ui() {
      if (CAUSES[S.cause] && S.cause !== S._last) { S._last = S.cause; S.dS = CAUSES[S.cause][1] * 0.6; S.sS = CAUSES[S.cause][2] * 0.6; body.querySelector('[data-k=dS]').value = S.dS; body.querySelector('[data-k=sS]').value = S.sS; }
      out(body, 'dS', S.dS > 0 ? 'right' : S.dS < 0 ? 'left' : 'none'); out(body, 'sS', S.sS > 0 ? 'right' : S.sS < 0 ? 'left' : 'none');
      const e0 = eqm(0.9, 1, 0.1, 1), e1 = eqm(0.9 + S.dS * 0.2, 1, 0.1 - S.sS * 0.2, 1);
      const dp = e1.p - e0.p, dq = e1.q - e0.q, w2 = v => Math.abs(v) < 0.005 ? 'stays the same' : v > 0 ? 'rises' : 'falls';
      read.innerHTML = `<span>Equilibrium price</span><span class="big">${w2(dp)}</span><span><b>Quantity traded:</b> ${w2(dq)}</span><span>${!S.dS && !S.sS ? 'Demand and supply meet at E. Try a change.' : (S.dS ? `Demand shifts ${S.dS > 0 ? 'right' : 'left'}${S.sS ? ' and ' : '.'}` : '') + (S.sS ? `supply shifts ${S.sS > 0 ? 'right' : 'left'}.` : '')}</span>${S.dS && S.sS ? '<span style="font-size:13px">When both curves move, one of price or quantity can go either way: it depends on which shift is bigger.</span>' : ''}`;
    }
    wire(body, S, ui, null || { poke: () => L.poke() });
    const L = loop(c, dt => {
      ease(sh, 'd', S.dS * 0.2, dt); ease(sh, 's', S.sS * 0.2, dt);
      const P = plot(g, w, h, 'Quantity', 'Price'), e0 = eqm(0.9, 1, 0.1, 1), a = 0.9 + sh.d, cc = 0.1 - sh.s, e = eqm(a, 1, cc, 1);
      if (Math.abs(sh.d) > 0.005) ln(g, P, 0, 0.9, 0.9, 0, C.ink3, 2, [6, 5]); if (Math.abs(sh.s) > 0.005) ln(g, P, 0, 0.1, 0.9, 1, C.ink3, 2, [6, 5]);
      ln(g, P, Math.max(0, a - 1), Math.min(1, a), Math.min(1, a), Math.max(0, a - 1), C.d);
      ln(g, P, 0, cc, 1 - cc, 1, C.s);
      if (Math.abs(sh.d) > 0.005 || Math.abs(sh.s) > 0.005) { guide(g, P, e0.q, e0.p, 'Q', 'P'); dot(g, P, e0.q, e0.p, C.ink3, 4); }
      guide(g, P, e.q, e.p, Math.abs(sh.d) + Math.abs(sh.s) > 0.01 ? 'Q₁' : 'Q', Math.abs(sh.d) + Math.abs(sh.s) > 0.01 ? 'P₁' : 'P'); dot(g, P, e.q, e.p);
      const ex = P.X(Math.min(1, a)), ey = P.Y(Math.max(0, a - 1)), sx = P.X(1 - cc), sy = P.Y(1), Ex = P.X(e.q), Ey = P.Y(e.p);
      P.T.put(Math.abs(sh.d) > 0.005 ? 'D₁' : 'D', [[ex + 6, ey - 10, 'left'], [ex - 22, ey - 8, 'right'], [ex + 2, ey - 28, 'left']], C.d, 14);
      P.T.put(Math.abs(sh.s) > 0.005 ? 'S₁' : 'S', [[sx + 6, sy, 'left'], [sx - 14, sy, 'right'], [sx + 4, sy + 18, 'left']], C.s, 14);
      P.T.put('E', [[Ex + 14, Ey, 'left'], [Ex, Ey - 17, 'center'], [Ex, Ey + 17, 'center'], [Ex + 12, Ey - 16, 'left']], C.ink, 13);
    });
    ui();
  };

  /* ---------- 2. price elasticity of demand ---------- */
  M.ped = function (root) {
    const body = frame(root, 'Price elasticity and revenue', 'Total revenue is price × quantity: the rectangle under the point. Cutting the price raises revenue only when demand is price elastic.');
    const S = { ped: 2, cut: 20 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${seg([[0.3, 'Inelastic (0.3)'], [1, 'Unitary (1)'], [2, 'Elastic (2)']], 2, 'ped')}${slider('Price cut', 0, 40, 1, 20, 'cut')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { p: 0.6, q: 0.4 };
    const P0 = 10, Q0 = 100;
    const after = () => { const pc = S.cut / 100, qc = pc * S.ped; return { p: P0 * (1 - pc), q: Q0 * (1 + qc) }; };
    function ui() { out(body, 'cut', S.cut + '%'); const a = after(), r0 = P0 * Q0, r1 = a.p * a.q, dr = (r1 - r0) / r0 * 100;
      read.innerHTML = `<span>Revenue change</span><span class="big" style="color:${dr > 0.5 ? C.d : dr < -0.5 ? C.red : C.ink}">${dr > 0 ? '+' : ''}${f1(dr)}%</span><span><b>Price:</b> $${P0.toFixed(2)} → $${a.p.toFixed(2)}</span><span><b>Quantity:</b> ${Q0} → ${f0(a.q)} (+${f0(S.cut * S.ped)}%)</span><span><b>PED</b> = % change in quantity ÷ % change in price = ${f0(S.cut * S.ped)} ÷ −${S.cut} = −${S.ped}</span>`; }
    const L = loop(c, dt => { const a = after(), tp = a.p / 20, tq = a.q / 200; ease(sh, 'p', tp, dt); ease(sh, 'q', tq, dt);
      const P = plot(g, w, h, 'Quantity', 'Price'); area(g, P, [[0, 0], [0, 0.5], [0.5, 0.5], [0.5, 0]], C.ink3, 0.12); area(g, P, [[0, 0], [0, sh.p], [sh.q, sh.p], [sh.q, 0]], C.gold, 0.3);
      ln(g, P, 0.5, 0.5, sh.q, sh.p, C.d, 2, [4, 4]); dot(g, P, 0.5, 0.5, C.ink3, 4); dot(g, P, sh.q, sh.p); txt(g, 'Old revenue', P.X(0.25), P.Y(0.5) - 11, C.ink2, 12, 'center', 600); txt(g, 'New revenue', P.X(sh.q / 2), P.Y(sh.p) + 14, '#7a5c12', 12, 'center', 700); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 3. production possibility curve ---------- */
  M.ppc = function (root) {
    const body = frame(root, 'Production possibility curve', 'The curve shows the most an economy can make with its resources. Moving along it has an opportunity cost; more or better resources shift it outward.');
    const S = { at: 50, grow: 0, pos: 'on' };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Mix: capital goods ↔ consumer goods', 5, 95, 1, 50, 'at')}${seg([['in', 'Inside'], ['on', 'On the curve'], ['out', 'Outside']], 'on', 'pos')}${slider('Economic growth (more or better resources)', 0, 30, 1, 0, 'grow')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { r: 0.75 };
    const pt = r => { const th = (S.at / 100) * Math.PI / 2, k = S.pos === 'in' ? 0.7 : S.pos === 'out' ? 1.18 : 1; return [Math.sin(th) * r * k, Math.cos(th) * r * k]; };
    function ui() { out(body, 'at', S.at < 40 ? 'more capital goods' : S.at > 60 ? 'more consumer goods' : 'balanced'); out(body, 'grow', S.grow ? '+' + S.grow + '%' : 'none');
      read.innerHTML = `<span>This point is</span><span class="big">${S.pos === 'in' ? 'inefficient' : S.pos === 'out' ? 'unattainable' : 'efficient'}</span><span>${S.pos === 'in' ? 'Some resources are unemployed or used badly: more of both goods is possible.' : S.pos === 'out' ? 'The economy cannot reach it with today’s resources, unless the curve shifts out.' : 'All resources are fully used. Making more of one good means giving up some of the other: the opportunity cost.'}</span>${S.grow ? '<span>The curve has shifted outward: more combinations are now attainable.</span>' : ''}`; }
    const L = loop(c, dt => { const r = ease(sh, 'r', 0.75 * (1 + S.grow / 100), dt); const P = plot(g, w, h, 'Consumer goods', 'Capital goods');
      g.save(); g.strokeStyle = C.d; g.lineWidth = 3; g.beginPath(); for (let a = 0; a <= Math.PI / 2 + 0.001; a += 0.02) { const x = Math.sin(a) * r, y = Math.cos(a) * r; a ? g.lineTo(P.X(x), P.Y(y)) : g.moveTo(P.X(x), P.Y(y)); } g.stroke(); g.restore();
      if (S.grow) { g.save(); g.strokeStyle = C.ink3; g.setLineDash([5, 5]); g.lineWidth = 2; g.beginPath(); for (let a = 0; a <= Math.PI / 2 + 0.001; a += 0.02) { const x = Math.sin(a) * 0.75, y = Math.cos(a) * 0.75; a ? g.lineTo(P.X(x), P.Y(y)) : g.moveTo(P.X(x), P.Y(y)); } g.stroke(); g.restore(); }
      const [x, y] = pt(r); guide(g, P, x, y); dot(g, P, x, y, S.pos === 'out' ? C.red : S.pos === 'in' ? C.blue : C.gold, 6); txt(g, 'PPC', P.X(Math.sin(0.25) * r) + 8, P.Y(Math.cos(0.25) * r) - 8, C.d, 14, 'left', 700); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 4. circular flow ---------- */
  M.flow = function (root) {
    const body = frame(root, 'The circular flow of income', 'A simplified model: national income settles where injections (investment, government spending, exports) equal withdrawals (saving, taxes, imports). Numbers are illustrative.');
    const S = { inj: 300, wr: 30 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Injections: I + G + X ($bn)', 100, 500, 10, 300, 'inj')}${slider('Share of each extra $ withdrawn (S + T + M)', 10, 60, 1, 30, 'wr')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { y: 1000 };
    const Y = () => S.inj / (S.wr / 100);
    function ui() { out(body, 'inj', '$' + S.inj + 'bn'); out(body, 'wr', S.wr + '%'); read.innerHTML = `<span>National income settles at</span><span class="big">$${f0(Y()).toLocaleString('en-GB')}bn</span><span>Withdrawals: ${S.wr}% × $${f0(Y())}bn = $${S.inj}bn, equal to injections.</span><span>Higher injections or lower withdrawals raise income; more saving, taxes or imports lower it.</span>`; }
    const L = loop(c, (dt, t) => { const y = ease(sh, 'y', Y(), dt); g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2 - 10, tw = w < 420 ? 92 : 124, rx = Math.min(w * 0.36, w / 2 - tw / 2 - 6, 260), ry = 80;
      const tag = (x, yy, s, col) => { g.fillStyle = '#fff'; g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(x - tw / 2, yy - 22, tw, 44, 12) : g.rect(x - tw / 2, yy - 22, tw, 44); g.fill(); g.stroke(); txt(g, s, x, yy, col, 14, 'center', 700); };
      g.strokeStyle = 'rgba(201,154,30,.35)'; g.lineWidth = 2; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.stroke();
      const n = Math.round(8 + y / 120); for (let k = 0; k < n; k++) { const u = (t * 0.12 + k / n) % 1, a = u * TAU; g.fillStyle = C.gold; g.beginPath(); g.arc(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 4, 0, TAU); g.fill(); }
      tag(cx - rx, cy, 'Households', C.d); tag(cx + rx, cy, 'Firms', C.s);
      const bw = 34, base = h - 18, sc = 120 / 600; g.fillStyle = C.lav; g.fillRect(cx - bw - 6, base - S.inj * sc, bw, S.inj * sc); g.fillStyle = C.red; g.fillRect(cx + 6, base - y * S.wr / 100 * sc, bw, y * S.wr / 100 * sc);
      txt(g, 'In', cx - bw / 2 - 6, base + 10, C.lav, 11, 'center', 700); txt(g, 'Out', cx + bw / 2 + 6, base + 10, C.red, 11, 'center', 700); txt(g, 'Income', cx, cy - 10, C.ink, 13, 'center', 600); txt(g, `$${f0(y).toLocaleString('en-GB')}bn`, cx, cy + 9, C.ink, 15, 'center', 700); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 5. price controls ---------- */
  M.controls = function (root) {
    const body = frame(root, 'Maximum and minimum prices', 'A maximum price set below equilibrium causes a shortage; a minimum price set above it causes a surplus. Set at the wrong side, neither has any effect.');
    const S = { kind: 'max', level: 35 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${seg([['max', 'Maximum price'], ['min', 'Minimum price']], 'max', 'kind')}${slider('Price set by the government', 10, 90, 1, 35, 'level')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { l: 0.35 };
    function ui() { out(body, 'level', S.level); const p = S.level / 100, qd = 0.9 - p, qs = p - 0.1, binding = S.kind === 'max' ? p < 0.5 : p > 0.5, gap = Math.abs(qd - qs);
      read.innerHTML = `<span>Result</span><span class="big">${!binding ? 'no effect' : S.kind === 'max' ? 'shortage' : 'surplus'}</span><span>${!binding ? `A ${S.kind === 'max' ? 'maximum' : 'minimum'} price on this side of equilibrium does not change the market price.` : S.kind === 'max' ? `Buyers want ${f0(qd * 100)} units but sellers offer only ${f0(qs * 100)}: a shortage of ${f0(gap * 100)}. Expect queues, rationing or black markets.` : `Sellers offer ${f0(qs * 100)} units but buyers want only ${f0(qd * 100)}: a surplus of ${f0(gap * 100)} that may need to be bought up or stored.`}</span>`; }
    const L = loop(c, dt => { const l = ease(sh, 'l', S.level / 100, dt); const P = plot(g, w, h, 'Quantity', 'Price');
      ln(g, P, 0, 0.9, 0.9, 0, C.d); ln(g, P, 0, 0.1, 0.9, 1, C.s); txt(g, 'S', P.X(0.9) + 6, P.Y(1), C.s, 14, 'left', 700); dot(g, P, 0.4, 0.5, C.ink3, 4);
      const qd = 0.9 - l, qs = l - 0.1, binding = S.kind === 'max' ? l < 0.5 : l > 0.5; ln(g, P, 0, l, 1, l, S.kind === 'max' ? C.red : C.blue, 3);
      if (binding) { const a = Math.min(qd, qs), b = Math.max(qd, qs); area(g, P, [[a, l], [b, l], [b, 0], [a, 0]], C.gold, 0.2); ln(g, P, a, l, b, l, C.gold, 7); guide(g, P, qd, l, 'Qd'); guide(g, P, qs, l, 'Qs'); P.T.put(S.kind === 'max' ? 'Shortage' : 'Surplus', [[P.X((a + b) / 2), P.Y(l) + (S.kind === 'max' ? 18 : -18), 'center'], [P.X((a + b) / 2), P.Y(l) + 18, 'center'], [P.X(b) + 8, P.Y(l) + 18, 'left']], '#7a5c12', 13); }
      P.T.put('D', [[P.X(0.9) + 6, P.Y(0) - 12, 'left'], [P.X(0.9) + 2, P.Y(0) - 30, 'left']], C.d, 14);
      P.T.put(S.kind === 'max' ? 'Maximum price' : 'Minimum price', [[P.X(1), P.Y(l) - 12, 'right'], [P.X(1), P.Y(l) + 14, 'right'], [P.X(0) + 8, P.Y(l) - 12, 'left'], [P.X(0) + 8, P.Y(l) + 14, 'left'], [P.X(0.5), P.Y(l) - 12, 'center']], S.kind === 'max' ? C.red : C.blue, 13); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 6. indirect taxes and subsidies ---------- */
  M.tax = function (root) {
    const body = frame(root, 'Indirect taxes and subsidies', 'A tax per unit shifts supply up by the tax; a subsidy shifts it down. Who pays most of a tax depends on how elastic demand is.');
    const S = { kind: 'tax', amt: 20, el: 1 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${seg([['tax', 'Indirect tax'], ['sub', 'Subsidy']], 'tax', 'kind')}${slider('Amount per unit', 0, 30, 1, 20, 'amt')}${seg([[0.5, 'Demand inelastic'], [1, 'Normal'], [2.5, 'Demand elastic']], 1, 'el')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { t: 0.2 };
    const demand = () => { const b = 1 / S.el; return { a: 0.5 + b * 0.4, b }; };
    function calc(t) { const D = demand(), e0 = eqm(D.a, D.b, 0.1, 1), sgn = S.kind === 'tax' ? 1 : -1, e1 = eqm(D.a, D.b, 0.1 + sgn * t, 1); return { D, e0, e1, sgn }; }
    function ui() { out(body, 'amt', S.amt); const t = S.amt / 100, r = calc(t), cons = Math.abs(r.e1.p - r.e0.p), share = t ? cons / t : 0;
      read.innerHTML = S.kind === 'tax' ? `<span>Price paid by consumers</span><span class="big">+${f0(cons * 100)}</span><span><b>Consumers pay</b> ${f0(share * 100)}% of the tax; <b>producers</b> ${f0((1 - share) * 100)}%.</span><span><b>Tax revenue:</b> ${f0(t * r.e1.q * 100)} (tax × quantity sold).</span>` : `<span>Price paid by consumers</span><span class="big">−${f0(cons * 100)}</span><span>Quantity rises from ${f0(r.e0.q * 100)} to ${f0(r.e1.q * 100)}.</span><span><b>Cost to the government:</b> ${f0(t * r.e1.q * 100)}.</span>`; }
    const L = loop(c, dt => { const t = ease(sh, 't', S.amt / 100, dt), r = calc(t), P = plot(g, w, h, 'Quantity', 'Price'), D = r.D;
      { const x0 = Math.max(0, (D.a - 1) / D.b); ln(g, P, x0, D.a - D.b * x0, Math.min(1, D.a / D.b), Math.max(0, D.a - D.b), C.d); } ln(g, P, 0, 0.1, 0.9, 1, C.s); const c1 = 0.1 + r.sgn * t; ln(g, P, 0, c1, 1 - c1, 1, C.s, 2.5, [7, 5]);
      txt(g, 'S', P.X(0.9) + 6, P.Y(1), C.s, 13, 'left', 700);
      const supplyP = r.e1.q + 0.1; area(g, P, [[0, r.e1.p], [r.e1.q, r.e1.p], [r.e1.q, supplyP], [0, supplyP]], r.sgn > 0 ? C.gold : C.lav, 0.28);
      guide(g, P, r.e0.q, r.e0.p, 'Q', 'P'); dot(g, P, r.e0.q, r.e0.p, C.ink3, 4); guide(g, P, r.e1.q, r.e1.p, 'Q₁', 'P₁'); dot(g, P, r.e1.q, r.e1.p);
      if (t > 0.01) { const x = P.X(1 - c1), y = P.Y(1); P.T.put(S.kind === 'tax' ? 'S + tax' : 'S − subsidy', S.kind === 'tax' ? [[x - 12, y + 2, 'right'], [x - 30, y + 16, 'right'], [x - 46, y + 34, 'right']] : [[P.X(1) + 20, P.Y(0.72), 'right'], [P.X(1) + 20, P.Y(0.62), 'right'], [P.X(1) + 20, P.Y(0.5), 'right'], [P.X(1) + 20, P.Y(0.4), 'right']], C.s); } });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 7. inflation: a basket of goods ---------- */
  const BASKET = [['Food', 25, 6], ['Housing', 30, 4], ['Transport', 15, 8], ['Clothing', 10, 1], ['Leisure', 20, 3]];
  M.inflation = function (root) {
    const body = frame(root, 'Measuring inflation: a basket of goods', 'A consumer price index weights each price change by how much households spend on it. Weights and changes here are made up to show the method.');
    const S = {}; BASKET.forEach((b, i) => S['p' + i] = b[2]);
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${BASKET.map((b, i) => slider(`${b[0]} (weight ${b[1]}%) price change`, -5, 15, 0.5, b[2], 'p' + i)).join('')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = BASKET.map(b => b[2]);
    const rate = () => BASKET.reduce((a, b, i) => a + b[1] / 100 * S['p' + i], 0);
    function ui() { BASKET.forEach((b, i) => out(body, 'p' + i, (S['p' + i] > 0 ? '+' : '') + S['p' + i] + '%')); const r = rate(), v5 = 100 / Math.pow(1 + r / 100, 5);
      read.innerHTML = `<span>Inflation rate (weighted)</span><span class="big">${r > 0 ? '+' : ''}${f1(r)}%</span><span>Each change × its weight, added up: ${BASKET.map((b, i) => `${b[1]}% × ${S['p' + i]}`).join(' + ')}.</span><span>At this rate, $100 would buy only about <b>$${f0(v5)}</b> of today’s goods in five years.</span>`; }
    const L = loop(c, dt => { g.clearRect(0, 0, w, h); const small = w < 420, bw = (w - (small ? 24 : 100)) / BASKET.length, x0 = small ? 8 : 80, zero = h * 0.58, sc = small ? 8 : 9, wy = h - (small ? 48 : 34);
      g.strokeStyle = C.line; g.beginPath(); g.moveTo(x0, zero); g.lineTo(w - 20, zero); g.stroke();
      BASKET.forEach((b, i) => { sh[i] += (S['p' + i] - sh[i]) * cl(dt * 7); const x = x0 + i * bw, v = sh[i], col = v >= 0 ? C.s : C.d, bh = v * sc; g.fillStyle = col; g.globalAlpha = 0.85; g.fillRect(x + 6, v >= 0 ? zero - bh : zero, bw - 22, Math.abs(bh)); g.globalAlpha = 1; g.fillStyle = 'rgba(201,154,30,.25)'; g.fillRect(x + 6, wy, (bw - 22) * b[1] / 30, 8); txt(g, b[0], x + bw / 2 - 5, small ? h - 28 + (i % 2) * 16 : h - 14, C.ink2, 12, 'center', 600); txt(g, (v > 0 ? '+' : '') + f1(v) + '%', x + bw / 2 - 8, v >= 0 ? zero - bh - 12 : zero - bh + 12, col, 12, 'center', 700); });
      txt(g, 'Weight', small ? x0 + 4 : 24, small ? wy - 11 : wy + 4, '#7a5c12', 12, 'left', 600); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 8. exchange rates ---------- */
  const FX = { none: ['No change', 0, 0], rates: ['Interest rates rise', 1, 0], exports: ['Demand for exports rises', 1, 0], imports: ['People buy more imports', 0, 1, 'people swap it for dollars to pay for imports'], spec: ['Speculators sell the currency', 0, 1, 'speculators sell it, expecting its value to fall'] };
  M.forex = function (root) {
    const body = frame(root, 'Floating exchange rates', 'The exchange rate is the price of a currency, set by its demand and supply on the foreign exchange market. Shown for a currency called the ringgit (RM) against the US dollar.');
    const S = { cause: 'none' };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${seg(Object.keys(FX).map(k => [k, FX[k][0]]), 'none', 'cause')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { d: 0, s: 0 };
    function ui() { const [, dd, ss, why] = FX[S.cause], e = eqm(0.9 + dd * 0.15, 1, 0.1 - ss * 0.15, 1), ch = e.p - 0.5, up = ch > 0.005, dn = ch < -0.005;
      read.innerHTML = `<span>The ringgit</span><span class="big">${up ? 'appreciates' : dn ? 'depreciates' : 'stays the same'}</span><span>${S.cause === 'none' ? 'Pick a change.' : dd ? `Demand for ringgit ${dd > 0 ? 'rises' : 'falls'}.` : `Supply of ringgit rises as ${why}.`}</span>${up ? '<span>Exports become dearer abroad and imports cheaper at home.</span>' : dn ? '<span>Exports become cheaper abroad and imports dearer at home.</span>' : ''}`; }
    const L = loop(c, dt => { const [, dd, ss] = FX[S.cause]; ease(sh, 'd', dd * 0.15, dt); ease(sh, 's', ss * 0.15, dt); const P = plot(g, w, h, 'Quantity of RM', 'US$ per RM'), a = 0.9 + sh.d, cc = 0.1 - sh.s, e = eqm(a, 1, cc, 1);
      if (Math.abs(sh.d) > 0.004) ln(g, P, 0, 0.9, 0.9, 0, C.ink3, 2, [6, 5]); if (Math.abs(sh.s) > 0.004) ln(g, P, 0, 0.1, 0.9, 1, C.ink3, 2, [6, 5]);
      ln(g, P, Math.max(0, a - 1), Math.min(1, a), Math.min(1, a), Math.max(0, a - 1), C.d); ln(g, P, 0, cc, Math.min(1, 1 - cc), Math.min(1, 1 + cc), C.s);
      guide(g, P, e.q, e.p, '', 'rate'); dot(g, P, e.q, e.p);
      const right = (q, y) => [P.X(q) + 10, P.Y(y), 'left'];
      P.T.put('D of RM', [right(a - 0.2, 0.21), right(a - 0.3, 0.31), right(a - 0.12, 0.13), [P.X(a - 0.2) - 12, P.Y(0.17), 'right']], C.d);
      P.T.put('S of RM', [right(0.93 - cc, 0.92), right(0.8 - cc, 0.78), [P.X(0.93 - cc) - 14, P.Y(0.95), 'right']], C.s); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 9. negative externalities ---------- */
  M.external = function (root) {
    const body = frame(root, 'Negative externalities', 'When production harms third parties, social cost (MSC) is above private cost (MPC). The free market overproduces; a tax equal to the external cost can correct it.');
    const S = { ext: 25, fix: 0 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('External cost per unit (pollution)', 0, 40, 1, 25, 'ext')}${seg([[0, 'Free market'], [1, 'Tax the external cost']], 0, 'fix')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { e: 0.25 };
    function ui() { out(body, 'ext', S.ext); const x = S.ext / 100, m = eqm(0.9, 1, 0.1, 1), s = eqm(0.9, 1, 0.1 + x, 1);
      read.innerHTML = `<span>${S.fix ? 'With the tax, output is' : 'The market produces'}</span><span class="big">${f0((S.fix ? s.q : m.q) * 100)} units</span><span>The socially best output is ${f0(s.q * 100)} units, where marginal social benefit equals marginal social cost.</span><span>${S.fix ? 'The tax makes producers pay the full cost, so the welfare loss disappears.' : `Overproduction of ${f0((m.q - s.q) * 100)} units creates a welfare loss (the shaded triangle).`}</span>`; }
    const L = loop(c, dt => { const x = ease(sh, 'e', S.ext / 100, dt), P = plot(g, w, h, 'Quantity', 'Costs and benefits'), m = eqm(0.9, 1, 0.1, 1), s = eqm(0.9, 1, 0.1 + x, 1);
      ln(g, P, 0, 0.9, 0.9, 0, C.d); ln(g, P, 0, 0.1, 0.9, 1, C.s); ln(g, P, 0, 0.1 + x, 0.9 - x, 1, C.red); 
      if (!S.fix && m.q - s.q > 0.005) area(g, P, [[s.q, s.p], [m.q, m.p + x], [m.q, m.p]], C.red, 0.3);
      guide(g, P, s.q, s.p, 'Q*'); dot(g, P, s.q, s.p, C.d, 5); guide(g, P, m.q, m.p, 'Qm'); dot(g, P, m.q, m.p, S.fix ? C.ink3 : C.gold, 5);
      P.T.put('MSB = MPB', [[w - 5, P.Y(0.36), 'right'], [w - 5, P.Y(0.44), 'right']], C.d); P.T.put('MPC', [[P.X(0.84) + 12, P.Y(0.92), 'left']], C.s); if (x > 0.02) P.T.put('MSC', [[P.X(0.9 - x) - 12, P.Y(0.96), 'right'], [P.X(0.8 - x) - 12, P.Y(0.88), 'right']], C.red); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 10. tariffs ---------- */
  M.tariff = function (root) {
    const body = frame(root, 'Free trade and tariffs', 'At the world price, domestic firms supply part of the market and the rest is imported. A tariff raises the domestic price: imports fall, domestic output rises and the government collects revenue.');
    const S = { tar: 10 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Tariff per unit', 0, 25, 1, 10, 'tar')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { t: 0.1 };
    const WP = 0.25;
    function ui() { out(body, 'tar', S.tar); const p = WP + S.tar / 100, qs = p - 0.1, qd = 0.9 - p, imp = Math.max(0, qd - qs);
      read.innerHTML = `<span>Imports</span><span class="big">${f0(imp * 100)} units</span><span><b>Domestic output:</b> ${f0((WP - 0.1) * 100)} → ${f0(qs * 100)}</span><span><b>Domestic demand:</b> ${f0((0.9 - WP) * 100)} → ${f0(qd * 100)}</span><span><b>Tariff revenue:</b> ${f0(S.tar * imp * 100)} (tariff × imports)</span>`; }
    const L = loop(c, dt => { const t = ease(sh, 't', S.tar / 100, dt), P = plot(g, w, h, 'Quantity', 'Price'), p = WP + t, qs = p - 0.1, qd = 0.9 - p;
      ln(g, P, 0, 0.9, 0.9, 0, C.d); ln(g, P, 0, 0.1, 0.9, 1, C.s); 
      ln(g, P, 0, WP, 1, WP, C.blue, 2.5);
      if (t > 0.004) { ln(g, P, 0, p, 1, p, C.lav, 2.5, [6, 4]); if (qd > qs) area(g, P, [[qs, p], [qd, p], [qd, WP], [qs, WP]], C.gold, 0.35); }
      if (qd > qs) { ln(g, P, qs, p, qd, p, C.gold, 6); } guide(g, P, qs, p, 'Qs'); guide(g, P, qd, p, 'Qd');
      P.T.put('D', [[P.X(0.9) + 6, P.Y(0) - 12, 'left']], C.d, 14); P.T.put('S (domestic)', [[P.X(0.9) - 14, P.Y(1), 'right']], C.s);
      P.T.put('World price', [[P.X(1), P.Y(WP) + 13, 'right'], [P.X(1) + 20, P.Y(WP) + 28, 'right'], [P.X(0) + 6, P.Y(WP) + 13, 'left']], C.blue);
      if (t > 0.004) P.T.put('World price + tariff', [[P.X(1) + 20, P.Y(p) - 13, 'right'], [P.X(1) + 20, P.Y(p) - 28, 'right'], [P.X(1) + 20, P.Y(p) - 44, 'right']], C.lav);
      if (qd - qs > 0.02) P.T.put('Imports', [[P.X((qs + qd) / 2), P.Y(p) + 15, 'center'], [P.X((qs + qd) / 2), P.Y(p) - 14, 'center'], [P.X((qs + qd) / 2), P.Y(p) + 40, 'center']], '#7a5c12'); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- which models belong to which lessons ---------- */
  const MAP = {
    l2864: ['ppc'], l2870: ['ppc'], l2871: ['ppc'], l2872: ['ppc'], l2873: ['market'], l2874: ['market'], l2875: ['market'], l2876: ['market'], l2877: ['market'], l2878: ['market'], l2879: ['market', 'controls'], l2880: ['market'],
    l2881: ['ped'], l2882: ['ped'], l2883: ['ped'], l2887: ['external'], l2888: ['controls'], l2889: ['tax'], l2890: ['external'], l2898: ['controls'],
    l2917: ['tax'], l2919: ['flow'], l2922: ['flow'], l2923: ['ppc'], l2929: ['inflation'], l2930: ['inflation'], l2931: ['inflation'],
    l2940: ['tariff'], l2943: ['tariff'], l2944: ['tariff'], l2945: ['forex'], l2946: ['forex'], l2947: ['forex'],
  };
  const NAMES = { market: 'Supply and demand', ped: 'Price elasticity and revenue', ppc: 'Production possibility curve', flow: 'The circular flow of income', controls: 'Maximum and minimum prices', tax: 'Indirect taxes and subsidies', inflation: 'Measuring inflation', forex: 'Floating exchange rates', external: 'Negative externalities', tariff: 'Free trade and tariffs' };
  window.Models = {
    has: lid => !!MAP[lid], list: lid => MAP[lid] || [], count: Object.keys(NAMES).length,
    all: () => Object.keys(NAMES).map(k => ({ name: k, title: NAMES[k], lectures: Object.keys(MAP).filter(l => MAP[l].includes(k)) })),
    mount(name, el) { try { M[name](el); } catch (e) { el.remove(); console.error('model ' + name, e); } },
    clear() { kills.forEach(k => { try { k(); } catch (e) { } }); kills.clear(); },
    _map: MAP,
  };
})();
