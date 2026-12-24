/* Fresh Beyond: the maths film engine. Films are data (beyond/films/<part>.json, format in FORMAT.md) drawn live on a
   canvas, with KaTeX text laid over it, so a film costs a few kilobytes and can be scrubbed like a video.
   The player is Quilio's (subjects/chemistry/js/films.js): play/pause, seek, captions, a readable script, Voice on/off and
   speed. Each scene's narration is spoken as the scene starts and the scene waits for the voice to finish.
   Every frame is a pure function of the time, so seeking just draws another frame. Frames run at most 30 per second and
   only while a film is playing and on screen. */
(function () {
  'use strict';
  const W = 960, H = 540, TAU = Math.PI * 2, FRAME = 1000 / 30;
  const C = { bg0: '#0a1914', bg1: '#11302a', grid: 'rgba(228,238,178,.07)', axis: 'rgba(228,238,178,.4)', tick: 'rgba(228,238,178,.62)', ink: '#f0f4e8', dim: '#9fb3a4', gold: '#e8bd62', gold2: '#f5dca2', lime: '#e4eeb2', blue: '#8cc8ff', rose: '#f6a58a', green: '#9fe0b6', fill: 'rgba(232,189,98,.22)' };
  const LINE = [C.lime, C.gold, C.blue, C.rose];
  const KINDS = ['title', 'list', 'steps', 'compare', 'equation', 'graph', 'series', 'param', 'polar', 'surface', 'contour', 'field', 'space', 'region'].concat(window.LA ? LA.KINDS : []);
  const STILL = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = cl(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  const seg = (u, a, b) => ease((u - a) / (b - a));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const inl = s => window.GC ? GC.inline(s) : esc(s);
  const tx = (s, d) => window.GC ? GC.tex(s, d) : esc(s);
  const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const words = s => String(s || '').split(/\s+/).filter(Boolean).length;
  const fmt = v => !isFinite(v) ? '–' : Math.abs(v) >= 1000 || (Math.abs(v) < 0.01 && v !== 0) ? v.toExponential(2) : String(+v.toFixed(Math.abs(v) < 1 ? 3 : 2));
  const mexpr = (s, vars) => { try { return BMath.fn(s, vars || ['x']); } catch (e) { return null; } };
  // a label may be LaTeX ("y = x^2", "\\frac{1}{x}") or plain text ("y = x²")
  const label = s => !s ? '' : /[\\^_{}]/.test(s) ? tx(s, false) : esc(s);

  /* ---------- loading ---------- */
  let FILMS = [], BYL = {};
  function load(parts) {
    return Promise.all([...new Set(parts)].map(p => fetch(`films/${p}.json?v=b3`).then(r => r.ok ? r.json() : null).catch(() => null))).then(list => {
      FILMS = []; BYL = {};
      list.forEach(d => { if (!d || !Array.isArray(d.films)) return; d.films.forEach(f => { if (!f || !f.lecture || !Array.isArray(f.scenes) || (window.BVL && BVL.has(f.lecture))) return; /* a lecture with a video lesson shows that instead */ const g = prep(f); if (!g.scenes.length) return; FILMS.push(g); (BYL[g.lecture] = BYL[g.lecture] || []).push(g); }); });
      return FILMS;
    });
  }
  function prep(f) {
    const scenes = f.scenes.filter(s => s && KINDS.includes(s.kind)).map(s => Object.assign({}, s, { dur: cl(words(s.say) * 0.4 + 1.8, 5, 18) }));
    let a = 0; scenes.forEach(s => { s.t0 = a; a += s.dur; });
    return { lecture: f.lecture, title: f.title || 'Film', scenes, dur: a };
  }

  /* ---------- drawing helpers ---------- */
  function txt(g, s, x, y, px, col, al, wt, font) { g.fillStyle = col || C.ink; g.font = `${wt || 400} ${px || 18}px ${font || 'Jost, system-ui, sans-serif'}`; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function bgd(g) {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, C.bg1); bg.addColorStop(1, C.bg0); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const vg = g.createRadialGradient(W * .72, -60, 40, W * .72, -60, 720); vg.addColorStop(0, 'rgba(228,238,178,.09)'); vg.addColorStop(1, 'rgba(228,238,178,0)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  }
  function niceStep(span, target) { const raw = span / target, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
  // a plot box: maps (x, y) to pixels
  function box(v, r) {
    const [x0, x1] = v.x, [y0, y1] = v.y, R = r || { l: 70, r: 40, t: 54, b: 56 };
    const L = R.l, T = R.t, Wd = W - R.l - R.r, Hd = H - R.t - R.b;
    return { x0, x1, y0, y1, L, T, Wd, Hd, X: x => L + (x - x0) / (x1 - x0) * Wd, Y: y => T + (1 - (y - y0) / (y1 - y0)) * Hd, ix: px => x0 + (px - L) / Wd * (x1 - x0) };
  }
  function axes(g, B, a) {
    g.save(); g.globalAlpha = a == null ? 1 : a;
    const sx = niceStep(B.x1 - B.x0, 8), sy = niceStep(B.y1 - B.y0, 6);
    g.lineWidth = 1; g.strokeStyle = C.grid; g.beginPath();
    for (let x = Math.ceil(B.x0 / sx) * sx; x <= B.x1 + 1e-9; x += sx) { g.moveTo(B.X(x), B.T); g.lineTo(B.X(x), B.T + B.Hd); }
    for (let y = Math.ceil(B.y0 / sy) * sy; y <= B.y1 + 1e-9; y += sy) { g.moveTo(B.L, B.Y(y)); g.lineTo(B.L + B.Wd, B.Y(y)); }
    g.stroke();
    g.strokeStyle = C.axis; g.lineWidth = 1.6; g.beginPath();
    const ax = cl(B.Y(0), B.T, B.T + B.Hd), ay = cl(B.X(0), B.L, B.L + B.Wd);
    g.moveTo(B.L, ax); g.lineTo(B.L + B.Wd, ax); g.moveTo(ay, B.T); g.lineTo(ay, B.T + B.Hd); g.stroke();
    const dec = v => Math.abs(v) < 1e-9 ? '0' : String(+v.toPrecision(4)).replace('-', '−');
    for (let x = Math.ceil(B.x0 / sx) * sx; x <= B.x1 + 1e-9; x += sx) if (Math.abs(x) > sx / 2) txt(g, dec(x), B.X(x), ax + 16, 13, C.tick);
    for (let y = Math.ceil(B.y0 / sy) * sy; y <= B.y1 + 1e-9; y += sy) if (Math.abs(y) > sy / 2) txt(g, dec(y), ay - 8, B.Y(y), 13, C.tick, 'right');
    g.restore();
  }
  function plot(f, B, n) {   // sampled path pieces, broken at gaps and jumps
    n = n || 520; const pieces = []; let cur = [], py = null; const span = B.y1 - B.y0;
    for (let k = 0; k <= n; k++) {
      const x = B.x0 + (B.x1 - B.x0) * k / n; let y; try { y = f(x); } catch (e) { y = NaN; }
      const okv = isFinite(y) && y > B.y0 - 6 * span && y < B.y1 + 6 * span;
      if (!okv || (py !== null && Math.abs(y - py) > 2.5 * span && (y - (B.y0 + B.y1) / 2) * (py - (B.y0 + B.y1) / 2) < 0)) { if (cur.length > 1) pieces.push(cur); cur = []; py = okv ? y : null; if (okv) cur.push([B.X(x), B.Y(y)]); continue; }
      cur.push([B.X(x), B.Y(y)]); py = y;
    }
    if (cur.length > 1) pieces.push(cur); return pieces;
  }
  function stroke(g, pieces, col, w, dash) { g.save(); g.strokeStyle = col; g.lineWidth = w || 3; g.lineJoin = 'round'; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); pieces.forEach(p => { g.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) g.lineTo(p[i][0], p[i][1]); }); g.stroke(); g.restore(); }
  function clipBox(g, B, upto) { g.beginPath(); g.rect(B.L, B.T - 2, (upto == null ? 1 : upto) * B.Wd, B.Hd + 4); g.clip(); }
  function dot(g, x, y, r, col, hollow) { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); if (hollow) { g.fillStyle = C.bg1; g.fill(); g.lineWidth = 2.5; g.strokeStyle = col; g.stroke(); } else { g.fillStyle = col; g.fill(); } g.restore(); }
  function line(g, x1, y1, x2, y2, col, w, dash) { g.save(); g.strokeStyle = col; g.lineWidth = w || 2; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
  function tag(g, s, x, y, col, al) { g.save(); g.font = '500 15px Jost, system-ui, sans-serif'; const w = g.measureText(s).width + 16, xx = al === 'right' ? x - w : al === 'center' ? x - w / 2 : x; g.fillStyle = 'rgba(10,25,20,.82)'; g.strokeStyle = col || C.gold; g.lineWidth = 1; if (g.roundRect) { g.beginPath(); g.roundRect(xx, y - 13, w, 26, 13); g.fill(); g.stroke(); } else { g.fillRect(xx, y - 13, w, 26); } txt(g, s, xx + w / 2, y + 1, 15, col || C.gold2, 'center', 500); g.restore(); }
  function simpson(f, a, b, n) { n = n || 600; const h = (b - a) / n; let s = 0; for (let k = 0; k <= n; k++) { const x = a + k * h; let y = f(x); if (!isFinite(y)) y = (f(x + h * 1e-3) + f(x - h * 1e-3)) / 2; s += (k === 0 || k === n ? 1 : k % 2 ? 4 : 2) * (isFinite(y) ? y : 0); } return s * h / 3; }
  const limAt = (f, a) => { const l = f(a - 1e-6), r = f(a + 1e-6); return isFinite(l) && isFinite(r) ? (l + r) / 2 : isFinite(l) ? l : r; };

  /* ---------- scene preparation: parse the maths once ---------- */
  function build(s) {
    const st = { s };
    if (s.kind === 'graph') {
      const shows = [].concat(s.show || []).map(x => String(x).trim().split(/\s+/)), field = shows.some(x => x[0] === 'slopefield');
      const srcs = String(s.fn || '').split(';').map(x => x.trim()).filter(Boolean);
      st.field = field ? mexpr(srcs[0], ['x', 'y']) : null;
      st.fns = (field ? srcs.slice(1) : srcs).map(x => mexpr(x)).filter(Boolean);
      st.shows = shows; st.v = { x: s.x || [-5, 5], y: s.y || [-5, 5] }; st.B = box(st.v); st.paths = st.fns.map(f => plot(f, st.B));
      const f0 = st.fns[0];
      st.items = shows.map(p => {
        const k = p[0], a = parseFloat(p[1]), b = parseFloat(p[2]);
        if (!f0 && k !== 'slopefield' && k !== 'asymptote') return null;
        if (k === 'tangent') return { k, a, y: f0(a), m: f0.d(a) };
        if (k === 'secant') return { k, a, b, ya: f0(a), yb: f0(b) };
        if (k === 'area') return { k, a, b, val: simpson(f0, a, b) };
        if (k === 'riemann') { const n = Math.max(1, Math.min(400, parseInt(p[3], 10) || 8)), how = p[4] || 'left', w = (b - a) / n, rs = []; for (let i = 0; i < n; i++) { const xl = a + i * w, xs = how === 'right' ? xl + w : how === 'mid' ? xl + w / 2 : xl; rs.push([xl, w, f0(xs)]); } return { k, a, b, n, how, rs, sum: rs.reduce((t, r) => t + r[1] * (isFinite(r[2]) ? r[2] : 0), 0) }; }
        if (k === 'point') return { k, a, y: f0(a) };
        if (k === 'hole') return { k, a, y: limAt(f0, a) };
        if (k === 'asymptote') { const m = /^([xy])\s*=\s*(.+)$/.exec(p.slice(1).join('')); return m ? { k, ax: m[1], v: BMath.number(m[2]) } : null; }
        if (k === 'limit') return { k, a, y: limAt(f0, a) };
        if (k === 'taylor') { const n = Math.max(0, Math.min(20, parseInt(p[2], 10) || 3)); let c = []; try { c = f0.taylor(a, n); } catch (e) { } return { k, a, n, c }; }
        if (k === 'slopefield') return { k };
        return null;
      }).filter(Boolean);
      st.zoom = st.items.find(i => i.k === 'limit');
    } else if (s.kind === 'series') {
      const f = mexpr(s.term || '1/n^2', ['n']), N = Math.max(2, Math.min(200, s.n || 20)), n0 = s.from != null ? s.from : 1, terms = [], sums = []; let S = 0;
      for (let n = n0; n < n0 + N; n++) { const a = f ? f(n) : NaN; terms.push([n, a]); S += isFinite(a) ? a : 0; sums.push([n, S]); }
      const show = s.show || 'both', vals = [].concat(show !== 'terms' ? sums.map(p => p[1]) : [], show !== 'partial' ? terms.map(p => p[1]) : [], s.limit != null ? [s.limit] : [], [0]).filter(isFinite);
      let lo = Math.min(...vals), hi = Math.max(...vals); if (hi - lo < 1e-9) hi = lo + 1; const pad = (hi - lo) * 0.12;
      Object.assign(st, { f, N, n0, terms, sums, show, B: box({ x: [n0 - 0.8, n0 + N - 0.2], y: [lo - pad, hi + pad] }, { l: 80, r: 40, t: 86, b: 56 }) });
      try { st.tex = BMath.toTex(s.term, { vars: ['n'] }); } catch (e) { st.tex = ''; }
    } else if (s.kind === 'param' || s.kind === 'polar') {
      const t = s.t || [0, TAU], pts = [], fx = s.kind === 'param' ? mexpr(s.x, ['t']) : null, fy = s.kind === 'param' ? mexpr(s.y, ['t']) : null, fr = s.kind === 'polar' ? mexpr(s.r, ['t']) : null;
      for (let k = 0; k <= 700; k++) { const tt = lerp(t[0], t[1], k / 700); let x, y; if (fr) { const r = fr(tt); x = r * Math.cos(tt); y = r * Math.sin(tt); } else if (fx && fy) { x = fx(tt); y = fy(tt); } pts.push(isFinite(x) && isFinite(y) ? [x, y, tt] : null); }
      const ok = pts.filter(Boolean); let x0 = Math.min(...ok.map(p => p[0]), 0), x1 = Math.max(...ok.map(p => p[0]), 0), y0 = Math.min(...ok.map(p => p[1]), 0), y1 = Math.max(...ok.map(p => p[1]), 0);
      if (!ok.length) { x0 = y0 = -1; x1 = y1 = 1; }
      // equal scales on both axes, centred
      const R = { l: 60, r: 60, t: 60, b: 50 }, aw = W - R.l - R.r, ah = H - R.t - R.b, sx = (x1 - x0) * 1.15 || 2, sy = (y1 - y0) * 1.15 || 2, sc = Math.max(sx / aw, sy / ah), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      st.B = box({ x: [cx - aw * sc / 2, cx + aw * sc / 2], y: [cy - ah * sc / 2, cy + ah * sc / 2] }, R); st.pts = pts;
      try { st.tex = s.kind === 'polar' ? 'r = ' + BMath.toTex(s.r, { vars: ['t'] }).replace(/\bt\b/g, '\\theta') : `x = ${BMath.toTex(s.x, { vars: ['t'] })},\\; y = ${BMath.toTex(s.y, { vars: ['t'] })}`; } catch (e) { st.tex = ''; }
    }
    else if (s.kind === 'surface') build3(st);
    else if (s.kind === 'contour') buildContour(st);
    else if (s.kind === 'field') buildField(st);
    else if (s.kind === 'space') buildSpace(st);
    else if (s.kind === 'region') buildRegion(st);
    else if (window.LA && LA.ITEMS[s.kind]) st.item = Object.assign({}, s);
    return st;
  }

  /* ---------- the text layer (KaTeX) for each kind ---------- */
  function overlay(st) {
    const s = st.s;
    switch (s.kind) {
      case 'title': return `<div class="fm-title"><p class="fm-kick" data-at="0.02">Fresh Beyond</p><h3 data-at="0.06">${inl(s.title)}</h3>${s.sub ? `<p class="fm-sub" data-at="0.2">${inl(s.sub)}</p>` : ''}</div>`;
      case 'list': { const n = (s.items || []).length; return `<div class="fm-list">${s.title ? `<h4 data-at="0">${inl(s.title)}</h4>` : ''}<ul>${(s.items || []).map((x, i) => `<li data-at="${(0.06 + i * 0.7 / Math.max(1, n)).toFixed(3)}">${inl(x)}</li>`).join('')}</ul></div>`; }
      case 'steps': { const n = Math.min(6, (s.steps || []).length); return `<div class="fm-steps"><ol>${(s.steps || []).slice(0, 6).map((x, i) => `<li data-at="${(0.06 + i * 0.72 / Math.max(1, n)).toFixed(3)}"><b>${i + 1}</b><span>${inl(x)}</span></li>`).join('')}</ol></div>`; }
      case 'compare': { const col = (c, a0) => `<div class="fm-col" data-at="${a0}"><h4>${inl((c || {}).title || '')}</h4><ul>${((c || {}).items || []).map((x, i) => `<li data-at="${(a0 + 0.06 + i * 0.08).toFixed(3)}">${inl(x)}</li>`).join('')}</ul></div>`; return `<div class="fm-compare">${col(s.left, 0.05)}<span class="fm-vs" data-at="0.3">vs</span>${col(s.right, 0.42)}</div>`; }
      case 'equation': { const L = s.lines || [], n = L.length; return `<div class="fm-eq">${s.title ? `<h4 data-at="0">${inl(s.title)}</h4>` : ''}${L.map((x, i) => `<div class="fm-line" data-at="${(0.04 + i * 0.78 / Math.max(1, n)).toFixed(3)}" data-cur="${i}">${tx(x, true)}</div>`).join('')}</div>`; }
      case 'graph': return s.label ? `<div class="fm-label" data-at="0.05">${label(s.label)}</div>` : '';
      case 'series': return `<div class="fm-label" data-at="0.03">${st.tex ? tx('a_n = ' + st.tex, false) : ''}${s.limit != null && s.show !== 'terms' ? ` <span class="fm-lim">${tx('\\sum a_n \\to ' + fmt(s.limit), false)}</span>` : ''}</div><div class="fm-read" data-at="0.1"><span data-live="sn"></span></div>`;
      case 'param': case 'polar': case 'surface': case 'contour': case 'field': case 'space': case 'region': return st.tex ? `<div class="fm-label" data-at="0.04">${tx(st.tex, false)}</div>` : '';
    }
    return st.item && s.label ? `<div class="fm-label" data-at="0.04">${tx(s.label, false)}</div>` : '';
  }

  /* ---------- the canvas layer for each kind ---------- */
  function paint(g, st, u, T) {
    const s = st.s; bgd(g);
    if (s.kind === 'title') {   // behind the title: a curve across the frame, with its tangent gliding along it
      const f = x => 438 - 34 * Math.sin(x / 150) - 14 * Math.sin(x / 61 + 1), k = seg(u, 0, .55);
      g.save(); g.lineCap = 'round'; g.beginPath(); for (let x = -10; x <= W * k + 10; x += 5) { if (x < 0) g.moveTo(x, f(x)); else g.lineTo(x, f(x)); }
      g.strokeStyle = 'rgba(228,238,178,.14)'; g.lineWidth = 9; g.stroke(); g.strokeStyle = 'rgba(228,238,178,.75)'; g.lineWidth = 2.2; g.stroke();
      const a = Math.min(W * k, 150 + 660 * seg(u, .25, 1)), m = (f(a + 1) - f(a - 1)) / 2, L = 120 * seg(u, .2, .4);
      if (L > 1) { line(g, a - L, f(a) - m * L, a + L, f(a) + m * L, 'rgba(232,189,98,.85)', 2); dot(g, a, f(a), 5, C.gold2); }
      g.restore(); return;
    }
    if (s.kind === 'steps') { const n = Math.min(6, (s.steps || []).length), k = seg(u, 0.06, 0.06 + 0.72); g.save(); g.globalAlpha = .5; line(g, 132, 118, 132, 118 + (n - 1) * 62 * k, C.gold, 2); g.restore(); return; }
    if (s.kind === 'list' || s.kind === 'compare' || s.kind === 'equation') { g.save(); g.globalAlpha = .07; g.fillStyle = C.gold; g.fillRect(56, 60, 4, H - 120); g.restore(); return; }
    if (s.kind === 'graph') return graph(g, st, u, T);
    if (s.kind === 'series') return series(g, st, u);
    if (s.kind === 'param' || s.kind === 'polar') return curveTrace(g, st, u);
    if (s.kind === 'surface') return paint3(g, st, u, T);
    if (s.kind === 'contour') return paintContour(g, st, u);
    if (s.kind === 'field') return paintField(g, st, u);
    if (s.kind === 'space') return paintSpace(g, st, u, T);
    if (s.kind === 'region') return paintRegion(g, st, u);
    if (st.item) { LA.setText(1); return LA.ITEMS[s.kind](g, st.item, cl(u * s.dur / 1.2), u * s.dur); }   // the linear algebra kit (js/la-kit.js)
  }
  function graph(g, st, u, T) {
    let B = st.B; const draw = seg(u, 0.02, 0.3);
    if (st.zoom) {   // zoom towards (a, L): the window shrinks around the point
      const z = seg(u, 0.32, 0.88), a = st.zoom.a, L = isFinite(st.zoom.y) ? st.zoom.y : 0, k = lerp(1, 1 / 14, z), v = st.v;
      const cx = lerp((v.x[0] + v.x[1]) / 2, a, z), cy = lerp((v.y[0] + v.y[1]) / 2, L, z), hx = (v.x[1] - v.x[0]) / 2 * k, hy = (v.y[1] - v.y[0]) / 2 * k;
      B = box({ x: [cx - hx, cx + hx], y: [cy - hy, cy + hy] });
    }
    axes(g, B, seg(u, 0, .12));
    if (st.field) {   // slope field: short segments of slope f(x, y)
      const cols = 22, rows = 13, k = seg(u, 0.02, 0.4); g.save(); g.strokeStyle = C.blue; g.lineWidth = 1.6; g.globalAlpha = .75; g.beginPath();
      for (let i = 0; i < cols * k; i++) for (let j = 0; j < rows; j++) {
        const px = B.L + (i + .5) * B.Wd / cols, py = B.T + (j + .5) * B.Hd / rows, x = B.ix(px), y = B.y1 - (py - B.T) / B.Hd * (B.y1 - B.y0), m = st.field(x, y);
        if (!isFinite(m)) continue; const sx = B.Wd / (B.x1 - B.x0), sy = B.Hd / (B.y1 - B.y0), dx = 1, dy = m, len = Math.hypot(dx * sx, dy * sy) || 1, h = 11;
        g.moveTo(px - dx * sx / len * h, py + dy * sy / len * h); g.lineTo(px + dx * sx / len * h, py - dy * sy / len * h);
      }
      g.stroke(); g.restore();
    }
    const paths = st.zoom ? st.fns.map(f => plot(f, B)) : st.paths;
    // shading first, so the curve sits on top
    const items = st.items, n = items.length, at = i => 0.32 + i * 0.5 / Math.max(1, n), f0 = st.fns[0];
    items.forEach((it, i) => {
      const k = seg(u, at(i), at(i) + 0.22); if (k <= 0) return;
      if (it.k === 'area') { g.save(); clipBox(g, B); g.fillStyle = C.fill; g.beginPath(); const xe = lerp(it.a, it.b, k); g.moveTo(B.X(it.a), B.Y(0)); for (let q = 0; q <= 160; q++) { const x = lerp(it.a, xe, q / 160), y = f0(x); g.lineTo(B.X(x), B.Y(isFinite(y) ? y : 0)); } g.lineTo(B.X(xe), B.Y(0)); g.closePath(); g.fill(); g.restore(); if (k > .95) tag(g, `area ≈ ${fmt(it.val)}`, B.X((it.a + it.b) / 2), B.T + 20, C.gold2, 'center'); }
      if (it.k === 'riemann') { g.save(); clipBox(g, B); const m = Math.ceil(it.n * k); for (let q = 0; q < m; q++) { const [xl, w, h] = it.rs[q]; if (!isFinite(h)) continue; const X0 = B.X(xl), X1 = B.X(xl + w), Y0 = B.Y(0), Y1 = B.Y(h); g.fillStyle = 'rgba(140,200,255,.18)'; g.fillRect(Math.min(X0, X1), Math.min(Y0, Y1), Math.abs(X1 - X0), Math.abs(Y1 - Y0)); g.strokeStyle = 'rgba(140,200,255,.8)'; g.lineWidth = 1.2; g.strokeRect(Math.min(X0, X1), Math.min(Y0, Y1), Math.abs(X1 - X0), Math.abs(Y1 - Y0)); } g.restore(); if (k > .95) tag(g, `${it.n} ${it.how} rectangles: sum ≈ ${fmt(it.sum)}`, B.L + B.Wd - 10, B.T + 54, C.blue, 'right'); }
    });
    g.save(); clipBox(g, B, st.zoom ? 1 : draw); paths.forEach((p, i) => stroke(g, p, LINE[i % LINE.length], i ? 2.6 : 3.2)); g.restore();
    items.forEach((it, i) => {
      const k = seg(u, at(i), at(i) + 0.22); if (k <= 0) return;
      g.save(); clipBox(g, B);
      if (it.k === 'tangent' && isFinite(it.m)) { const L = (B.x1 - B.x0) * 0.6 * k, x1 = it.a - L, x2 = it.a + L; line(g, B.X(x1), B.Y(it.y + it.m * (x1 - it.a)), B.X(x2), B.Y(it.y + it.m * (x2 - it.a)), C.gold2, 2.4); dot(g, B.X(it.a), B.Y(it.y), 6, C.gold2); }
      if (it.k === 'secant') { const xs = [B.x0, B.x1], m = (it.yb - it.ya) / (it.b - it.a); line(g, B.X(xs[0]), B.Y(it.ya + m * (xs[0] - it.a)), B.X(xs[1]), B.Y(it.ya + m * (xs[1] - it.a)), C.rose, 2, [8, 6]); dot(g, B.X(it.a), B.Y(it.ya), 6, C.rose); dot(g, B.X(it.b), B.Y(it.yb), 6 * k, C.rose); }
      if (it.k === 'point') dot(g, B.X(it.a), B.Y(it.y), 6.5 * k, C.gold2);
      if (it.k === 'hole') dot(g, B.X(it.a), B.Y(it.y), 7 * k, C.gold2, true);
      if (it.k === 'asymptote' && isFinite(it.v)) { if (it.ax === 'x') line(g, B.X(it.v), B.T, B.X(it.v), B.T + B.Hd * k, C.rose, 2, [7, 7]); else line(g, B.L, B.Y(it.v), B.L + B.Wd * k, B.Y(it.v), C.rose, 2, [7, 7]); }
      if (it.k === 'limit') { const w = (B.x1 - B.x0) * 0.42 * (1 - seg(u, at(i), 0.95)) + (B.x1 - B.x0) * 0.04; [-1, 1].forEach(sg => { const x = it.a + sg * w, y = f0(x); if (isFinite(y)) dot(g, B.X(x), B.Y(y), 5.5, sg < 0 ? C.blue : C.green); }); if (isFinite(it.y)) line(g, B.L, B.Y(it.y), B.L + B.Wd, B.Y(it.y), 'rgba(246,220,160,.35)', 1.2, [4, 6]); }
      if (it.k === 'taylor' && it.c.length) {   // degree 0 up to n, one step at a time
        const deg = Math.min(it.n, Math.floor(k * (it.n + 1) - 1e-9)), P = x => { let s = 0, p = 1; for (let j = 0; j <= deg; j++) { s += (it.c[j] || 0) * p; p *= x - it.a; } return s; };
        stroke(g, plot(P, B, 360), C.blue, 2.6); g.restore(); g.save(); tag(g, `Taylor polynomial, degree ${deg}`, B.L + B.Wd - 10, B.T + 18, C.blue, 'right');
      }
      g.restore();
      if (k > .95) {
        if (it.k === 'tangent' && isFinite(it.m)) tag(g, `slope = ${fmt(it.m)}`, B.X(it.a) + 14, B.Y(it.y) - 26, C.gold2);
        if (it.k === 'secant') tag(g, `slope = ${fmt((it.yb - it.ya) / (it.b - it.a))}`, B.X(it.b) + 14, B.Y(it.yb) + 28, C.rose);
        if (it.k === 'point' && isFinite(it.y)) tag(g, `(${fmt(it.a)}, ${fmt(it.y)})`, B.X(it.a) + 14, B.Y(it.y) - 24, C.gold2);
        if (it.k === 'hole' && isFinite(it.y)) tag(g, `hole at (${fmt(it.a)}, ${fmt(it.y)})`, B.X(it.a) + 14, B.Y(it.y) - 26, C.gold2);
        if (it.k === 'asymptote' && isFinite(it.v)) tag(g, `${it.ax} = ${fmt(it.v)}`, it.ax === 'x' ? B.X(it.v) + 10 : B.L + 10, it.ax === 'x' ? B.T + 18 : B.Y(it.v) - 18, C.rose);
        if (it.k === 'limit' && isFinite(it.y)) tag(g, `x → ${fmt(it.a)}:  f(x) → ${fmt(it.y)}`, B.L + 10, B.T + B.Hd - 18, C.gold2);
      }
    });
  }
  function series(g, st, u) {
    const B = st.B, k = seg(u, 0.08, 0.86), m = Math.max(1, Math.ceil(st.N * k)); axes(g, B, seg(u, 0, .1));
    const bw = Math.max(2, B.Wd / st.N * 0.5);
    if (st.show !== 'partial') { g.save(); for (let i = 0; i < m; i++) { const [n, a] = st.terms[i]; if (!isFinite(a)) continue; g.fillStyle = 'rgba(140,200,255,.5)'; const y0 = B.Y(0), y1 = B.Y(a); g.fillRect(B.X(n) - bw / 2, Math.min(y0, y1), bw, Math.abs(y1 - y0)); } g.restore(); }
    if (st.s.limit != null && st.show !== 'terms') { line(g, B.L, B.Y(st.s.limit), B.L + B.Wd, B.Y(st.s.limit), C.rose, 1.6, [7, 6]); tag(g, `limit ${fmt(st.s.limit)}`, B.L + B.Wd - 8, B.Y(st.s.limit) - 18, C.rose, 'right'); }
    if (st.show !== 'terms') { g.save(); g.strokeStyle = 'rgba(232,189,98,.6)'; g.lineWidth = 1.6; g.beginPath(); for (let i = 0; i < m; i++) { const [n, S] = st.sums[i]; if (i) g.lineTo(B.X(n), B.Y(S)); else g.moveTo(B.X(n), B.Y(S)); } g.stroke(); g.restore(); for (let i = 0; i < m; i++) { const [n, S] = st.sums[i]; dot(g, B.X(n), B.Y(S), i === m - 1 ? 6 : 3.6, C.gold); } }
    txt(g, 'n', B.L + B.Wd + 18, cl(B.Y(0), B.T, B.T + B.Hd), 16, C.dim);
    st.liveText = st.show === 'terms' ? `a${sub(st.terms[m - 1][0])} = ${fmt(st.terms[m - 1][1])}` : `S${sub(st.sums[m - 1][0])} = ${fmt(st.sums[m - 1][1])}`;
  }
  const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  function curveTrace(g, st, u) {
    const B = st.B, k = seg(u, 0.06, 0.88), polar = st.s.kind === 'polar';
    if (polar) { g.save(); g.strokeStyle = C.grid; g.lineWidth = 1; const R = Math.max(Math.abs(B.x0), Math.abs(B.x1), Math.abs(B.y0), Math.abs(B.y1)), step = niceStep(R, 4); for (let r = step; r <= R * 1.5; r += step) { g.beginPath(); g.ellipse(B.X(0), B.Y(0), r / (B.x1 - B.x0) * B.Wd, r / (B.y1 - B.y0) * B.Hd, 0, 0, TAU); g.stroke(); } for (let a = 0; a < 12; a++) line(g, B.X(0), B.Y(0), B.X(0) + Math.cos(a * TAU / 12) * 2000, B.Y(0) - Math.sin(a * TAU / 12) * 2000, C.grid, 1); g.restore(); }
    axes(g, B, polar ? .55 : seg(u, 0, .1));
    const m = Math.floor((st.pts.length - 1) * k); g.save(); g.strokeStyle = C.gold; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath(); let pen = false, tip = null;
    for (let i = 0; i <= m; i++) { const p = st.pts[i]; if (!p) { pen = false; continue; } const X = B.X(p[0]), Y = B.Y(p[1]); if (pen) g.lineTo(X, Y); else g.moveTo(X, Y); pen = true; tip = p; }
    g.stroke(); g.restore();
    if (tip) { if (polar) line(g, B.X(0), B.Y(0), B.X(tip[0]), B.Y(tip[1]), 'rgba(140,200,255,.7)', 1.8); dot(g, B.X(tip[0]), B.Y(tip[1]), 6.5, C.gold2); tag(g, `${polar ? 'θ' : 't'} = ${fmt(tip[2])}`, B.L + 10, B.T + B.Hd - 16, C.gold2); }
  }

  /* ---------- Calculus 3: surfaces, level curves, vector fields, space curves and regions ---------- */
  const texOf = (src, vars) => { try { return BMath.toTex(src, { vars }); } catch (e) { return ''; } };
  const words3 = s => String(s).trim().split(/\s+/);
  const showList = s => [].concat(s.show || []).map(x => String(x).trim()).filter(Boolean);
  const num = v => BMath.number(v);
  function arrow2(g, x1, y1, x2, y2, col, w, head) { const an = Math.atan2(y2 - y1, x2 - x1), hd = head || 10; line(g, x1, y1, x2, y2, col, w || 2.4); g.save(); g.fillStyle = col; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hd * Math.cos(an - .42), y2 - hd * Math.sin(an - .42)); g.lineTo(x2 - hd * Math.cos(an + .42), y2 - hd * Math.sin(an + .42)); g.closePath(); g.fill(); g.restore(); }
  const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const RAMP = [[24, 74, 56], [116, 168, 110], [228, 238, 178], [232, 189, 98]];
  function ramp(t) { t = cl(t) * (RAMP.length - 1); const i = Math.min(RAMP.length - 2, Math.floor(t)); return mix(RAMP[i], RAMP[i + 1], t - i); }
  // marching squares: the segments where a grid of values crosses a level (grid coordinates)
  function march(Z, nx, ny, lv) {
    const out = [], at = (i, j) => Z[j * (nx + 1) + i];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const v = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]; if (v.some(x => !isFinite(x))) continue;
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], pts = [];
      for (let e = 0; e < 4; e++) { const a = v[e], b = v[(e + 1) % 4]; if ((a < lv) !== (b < lv)) { const k = (lv - a) / (b - a), p = c[e], q = c[(e + 1) % 4]; pts.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); } }
      if (pts.length === 2) out.push(pts); else if (pts.length === 4) { out.push([pts[0], pts[1]]); out.push([pts[2], pts[3]]); }
    }
    return out;
  }
  // a turning 3D view: x, y in [-1, 1], z in about [-0.7, 0.7]
  function view3(T, sc) {
    const yaw = -0.75 + (STILL ? 0 : T * 0.11), pit = 0.5, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), S = sc || 170;
    return p => { const X = p[0] * cy - p[1] * sy, Y = p[0] * sy + p[1] * cy; return [W / 2 + X * S, H / 2 + 22 - (p[2] * cp + Y * sp) * S, Y * cp - p[2] * sp]; };
  }
  function floor3(g, P, z0) {
    g.save(); g.strokeStyle = C.grid; g.lineWidth = 1; g.beginPath();
    for (let k = -4; k <= 4; k++) { const a = P([k / 4, -1, z0]), b = P([k / 4, 1, z0]), c = P([-1, k / 4, z0]), d = P([1, k / 4, z0]); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.moveTo(c[0], c[1]); g.lineTo(d[0], d[1]); }
    g.stroke(); const o = P([-1, -1, z0]);
    [[[1, -1, z0], 'x'], [[-1, 1, z0], 'y'], [[-1, -1, -z0], 'z']].forEach(([q, l]) => { const e = P(q); line(g, o[0], o[1], e[0], e[1], C.axis, 1.4); txt(g, l, e[0] + (e[0] - o[0]) * .06, e[1] + (e[1] - o[1]) * .06, 15, C.dim, 'center', 500); });
    g.restore();
  }
  function build3(st) {
    const s = st.s, f = mexpr(s.fn, ['x', 'y']), [x0, x1] = s.x || [-2, 2], [y0, y1] = s.y || [-2, 2], N = 26, Z = [];
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const v = f ? f(x0 + (x1 - x0) * i / N, y0 + (y1 - y0) * j / N) : NaN; Z.push(isFinite(v) ? v : NaN); }
    const fin = Z.filter(isFinite).sort((a, b) => a - b); let lo = s.z ? s.z[0] : fin[Math.floor(fin.length * .01)] || -1, hi = s.z ? s.z[1] : fin[Math.ceil(fin.length * .99) - 1] || 1; if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
    const nz = z => -0.62 + 1.24 * (cl(z, lo, hi) - lo) / (hi - lo), nx = x => -1 + 2 * (x - x0) / (x1 - x0), ny = y => -1 + 2 * (y - y0) / (y1 - y0);
    const d = (a, b, k) => { const h = 1e-4 * Math.max(1, Math.abs(k ? b : a)); return k ? (f(a, b + h) - f(a, b - h)) / (2 * h) : (f(a + h, b) - f(a - h, b)) / (2 * h); };
    Object.assign(st, { f, N, Z, lo, hi, nz, nx, ny, x0, x1, y0, y1, d, tex: 'z = ' + texOf(s.fn, ['x', 'y']) });
    st.items = showList(s).map(t => { const w = words3(t), a = num(w[1]), b = num(w[2]); if (w[0] === 'slice') { const m = /^([xy])\s*=\s*(.+)$/.exec(w.slice(1).join('')); return m ? { k: 'slice', ax: m[1], v: num(m[2]) } : null; } return { k: w[0], a, b }; }).filter(Boolean);
  }
  function paint3(g, st, u, T) {
    const P = view3(T), grow = seg(u, 0, .28), { N, Z, nz } = st, z0 = -0.74, q = [];
    floor3(g, P, z0);
    if (st.items.some(i => i.k === 'contours')) {   // the level curves, drawn on the floor
      const k = seg(u, .3, .6); g.save(); g.globalAlpha = .8 * k; g.strokeStyle = C.lime; g.lineWidth = 1.3; g.beginPath();
      for (let L = 1; L <= 8; L++) march(Z, N, N, st.lo + (st.hi - st.lo) * L / 9).forEach(([p, r]) => { const A = P([-1 + 2 * p[0] / N, -1 + 2 * p[1] / N, z0]), B = P([-1 + 2 * r[0] / N, -1 + 2 * r[1] / N, z0]); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); });
      g.stroke(); g.restore();
    }
    const V = (i, j) => { const z = Z[j * (N + 1) + i]; return isFinite(z) ? [-1 + 2 * i / N, -1 + 2 * j / N, z0 + (nz(z) - z0) * grow] : null; };
    const L3 = [-0.45, -0.55, 0.7];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const c = [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)]; if (c.some(x => !x)) continue;
      const pr = c.map(P), dep = (pr[0][2] + pr[1][2] + pr[2][2] + pr[3][2]) / 4;
      const e1 = [c[1][0] - c[0][0], c[1][1] - c[0][1], c[1][2] - c[0][2]], e2 = [c[3][0] - c[0][0], c[3][1] - c[0][1], c[3][2] - c[0][2]], n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]], nl = Math.hypot(...n) || 1;
      const sh = .5 + .5 * Math.abs((n[0] * L3[0] + n[1] * L3[1] + n[2] * L3[2]) / nl), hgt = (c[0][2] + c[2][2]) / 2;
      q.push([dep, pr, ramp((hgt + .62) / 1.24).map(v => Math.round(v * sh))]);
    }
    q.sort((a, b) => b[0] - a[0]);
    g.save(); g.lineWidth = .6; g.strokeStyle = 'rgba(10,25,20,.32)';
    q.forEach(([, pr, col]) => { g.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`; g.beginPath(); g.moveTo(pr[0][0], pr[0][1]); for (let k = 1; k < 4; k++) g.lineTo(pr[k][0], pr[k][1]); g.closePath(); g.fill(); g.stroke(); });
    g.restore();
    const on = (x, y) => { const z = st.f(x, y); return [st.nx(x), st.ny(y), nz(z)]; };
    st.items.forEach((it, i) => {
      const k = seg(u, .36 + i * .14, .5 + i * .14); if (k <= 0 || grow < 1) return;
      if (it.k === 'point' || it.k === 'gradient' || it.k === 'tangentplane') { const p = on(it.a, it.b), A = P(p), F = P([p[0], p[1], z0]); line(g, A[0], A[1], F[0], F[1], 'rgba(245,220,162,.6)', 1.4, [4, 5]); dot(g, A[0], A[1], 6, C.gold2); }
      if (it.k === 'tangentplane') { const z = st.f(it.a, it.b), fx = st.d(it.a, it.b, 0), fy = st.d(it.a, it.b, 1), r = .3 * k, hx = r * (st.x1 - st.x0) / 2, hy = r * (st.y1 - st.y0) / 2;
        const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => { const x = it.a + sx * hx, y = it.b + sy * hy; return P([st.nx(x), st.ny(y), nz(z + fx * (x - it.a) + fy * (y - it.b))]); });
        g.save(); g.fillStyle = 'rgba(232,189,98,.42)'; g.strokeStyle = C.gold2; g.lineWidth = 1.6; g.beginPath(); c.forEach((p, n) => n ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.stroke(); g.restore(); }
      if (it.k === 'gradient') { const fx = st.d(it.a, it.b, 0), fy = st.d(it.a, it.b, 1), m = Math.hypot(fx, fy) || 1, A = P([st.nx(it.a), st.ny(it.b), z0]), B = P([st.nx(it.a) + fx / m * .42 * k, st.ny(it.b) + fy / m * .42 * k, z0]); arrow2(g, A[0], A[1], B[0], B[1], C.gold, 3); if (k > .95) tag(g, `∇f = (${fmt(fx)}, ${fmt(fy)})`, B[0] + 10, B[1] - 16, C.gold2); }
      if (it.k === 'slice' && isFinite(it.v)) { g.save(); g.strokeStyle = C.gold; g.lineWidth = 3.2; g.beginPath(); for (let n = 0; n <= 80 * k; n++) { const t = n / 80, x = it.ax === 'x' ? it.v : st.x0 + (st.x1 - st.x0) * t, y = it.ax === 'y' ? it.v : st.y0 + (st.y1 - st.y0) * t, z = st.f(x, y); if (!isFinite(z)) continue; const p = P([st.nx(x), st.ny(y), nz(z)]); if (n) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); } g.stroke(); g.restore(); if (k > .95) tag(g, `slice ${it.ax} = ${fmt(it.v)}`, 24, H - 50, C.gold2); }
    });
  }
  function grid2(f, B, nx, ny) { const Z = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const v = f(B.x0 + (B.x1 - B.x0) * i / nx, B.y1 - (B.y1 - B.y0) * j / ny); Z.push(isFinite(v) ? v : NaN); } return Z; }
  function buildContour(st) {
    const s = st.s, f = mexpr(s.fn, ['x', 'y']); st.f = f; st.B = box({ x: s.x || [-3, 3], y: s.y || [-2, 2] }); st.nx = 64; st.ny = 36;
    st.Z = f ? grid2(f, st.B, st.nx, st.ny) : []; const fin = st.Z.filter(isFinite).sort((a, b) => a - b), lo = fin[Math.floor(fin.length * .02)] || 0, hi = fin[Math.ceil(fin.length * .98) - 1] || 1, n = Math.max(2, Math.min(24, s.levels || 9));
    st.lo = lo; st.hi = hi; st.levels = Array.from({ length: n }, (_, k) => lo + (hi - lo) * (k + 1) / (n + 1));
    if (typeof document !== 'undefined') {   // the colour map, drawn once into a small picture and scaled up smoothly
      const cv = document.createElement('canvas'); cv.width = st.nx; cv.height = st.ny; const cg = cv.getContext('2d'), img = cg.createImageData(st.nx, st.ny);
      for (let j = 0; j < st.ny; j++) for (let i = 0; i < st.nx; i++) { const v = st.Z[j * (st.nx + 1) + i], c = isFinite(v) ? ramp((v - lo) / (hi - lo || 1)) : [10, 25, 20], o = (j * st.nx + i) * 4; img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = isFinite(v) ? 255 : 0; }
      cg.putImageData(img, 0, 0); st.heat = cv;
    }
    st.d = (a, b, k) => { const h = 1e-4; return k ? (f(a, b + h) - f(a, b - h)) / (2 * h) : (f(a + h, b) - f(a - h, b)) / (2 * h); };
    st.items = showList(s).map(t => { const w = words3(t); if (w[0] === 'constraint') { const gx = mexpr(w.slice(1).join(' '), ['x', 'y']); return gx ? { k: 'constraint', Z: grid2(gx, st.B, st.nx, st.ny) } : null; } return { k: w[0], a: num(w[1]), b: num(w[2]) }; }).filter(Boolean);
    st.tex = 'f(x,y) = ' + texOf(s.fn, ['x', 'y']);
  }
  const gxy = (B, nx, ny) => ([i, j]) => [B.L + i / nx * B.Wd, B.T + j / ny * B.Hd];
  function paintContour(g, st, u) {
    const B = st.B, { nx, ny, Z } = st, map = gxy(B, nx, ny), heat = seg(u, 0, .2);
    if (st.heat) { g.save(); g.globalAlpha = heat * .32; g.imageSmoothingEnabled = true; g.drawImage(st.heat, B.L, B.T, B.Wd, B.Hd); g.restore(); }
    axes(g, B, seg(u, 0, .1));
    const n = st.levels.length;
    st.levels.forEach((lv, k) => { const a = seg(u, .12 + k * .4 / n, .2 + k * .4 / n); if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = `rgb(${ramp(.35 + .65 * k / Math.max(1, n - 1)).join(',')})`; g.lineWidth = 1.8; g.beginPath(); march(Z, nx, ny, lv).forEach(([p, q]) => { const A = map(p), Bq = map(q); g.moveTo(A[0], A[1]); g.lineTo(Bq[0], Bq[1]); }); g.stroke(); g.restore(); });
    st.items.forEach((it, i) => {
      const k = seg(u, .55 + i * .12, .68 + i * .12); if (k <= 0) return;
      if (it.k === 'constraint') { g.save(); g.globalAlpha = k; g.strokeStyle = C.gold2; g.lineWidth = 3.4; g.beginPath(); march(it.Z, nx, ny, 0).forEach(([p, q]) => { const A = map(p), Bq = map(q); g.moveTo(A[0], A[1]); g.lineTo(Bq[0], Bq[1]); }); g.stroke(); g.restore(); }
      if (it.k === 'gradients') { g.save(); g.globalAlpha = .85 * k; for (let a = 0; a < 13; a++) for (let b = 0; b < 7; b++) { const x = B.x0 + (B.x1 - B.x0) * (a + .5) / 13, y = B.y0 + (B.y1 - B.y0) * (b + .5) / 7, fx = st.d(x, y, 0), fy = st.d(x, y, 1), m = Math.hypot(fx, fy); if (!isFinite(m) || m < 1e-9) continue; const X = B.X(x), Y = B.Y(y), sx = B.Wd / (B.x1 - B.x0), sy = B.Hd / (B.y1 - B.y0), dx = fx * sx, dy = -fy * sy, dm = Math.hypot(dx, dy); arrow2(g, X, Y, X + dx / dm * 22, Y + dy / dm * 22, C.gold, 1.6, 6); } g.restore(); }
      if (it.k === 'point' || it.k === 'gradient') { dot(g, B.X(it.a), B.Y(it.b), 6 * k, C.gold2); if (k > .95 && it.k === 'point') tag(g, `f = ${fmt(st.f(it.a, it.b))}`, B.X(it.a) + 12, B.Y(it.b) - 22, C.gold2); }
      if (it.k === 'gradient') { const fx = st.d(it.a, it.b, 0), fy = st.d(it.a, it.b, 1), sx = B.Wd / (B.x1 - B.x0), sy = B.Hd / (B.y1 - B.y0), dx = fx * sx, dy = -fy * sy, dm = Math.hypot(dx, dy) || 1, L = 90 * k; arrow2(g, B.X(it.a), B.Y(it.b), B.X(it.a) + dx / dm * L, B.Y(it.b) + dy / dm * L, C.gold, 3.2, 12); if (k > .95) tag(g, `∇f = (${fmt(fx)}, ${fmt(fy)})`, B.X(it.a) + dx / dm * L + 10, B.Y(it.b) + dy / dm * L - 16, C.gold2); }
    });
  }
  function buildField(st) {
    const s = st.s, p = mexpr(s.p, ['x', 'y']), q = mexpr(s.q, ['x', 'y']); st.p = p; st.q = q; st.B = box({ x: s.x || [-3, 3], y: s.y || [-2, 2] });
    const F = (x, y) => [p ? p(x, y) : NaN, q ? q(x, y) : NaN]; st.F = F; let mx = 0;
    st.arrows = []; for (let a = 0; a < 18; a++) for (let b = 0; b < 10; b++) { const x = st.B.x0 + (st.B.x1 - st.B.x0) * (a + .5) / 18, y = st.B.y0 + (st.B.y1 - st.B.y0) * (b + .5) / 10, v = F(x, y), m = Math.hypot(v[0], v[1]); if (isFinite(m)) { mx = Math.max(mx, m); st.arrows.push([x, y, v, m]); } }
    st.mx = mx || 1; st.items = [];
    showList(s).forEach(t => {
      if (t === 'flow') {   // particles carried along the field, worked out once so that any moment can be drawn
        const r = (k => () => { k = (k * 16807) % 2147483647; return k / 2147483647; })(7), paths = [], span = Math.max(st.B.x1 - st.B.x0, st.B.y1 - st.B.y0), dt = span / 900 / (st.mx || 1) * 6;
        for (let k = 0; k < 70; k++) { let x = st.B.x0 + (st.B.x1 - st.B.x0) * r(), y = st.B.y0 + (st.B.y1 - st.B.y0) * r(); const pts = []; for (let n = 0; n < 160; n++) { pts.push([x, y]); const v1 = F(x, y), v2 = F(x + v1[0] * dt / 2, y + v1[1] * dt / 2); if (!isFinite(v2[0]) || !isFinite(v2[1])) break; x += v2[0] * dt; y += v2[1] * dt; } paths.push(pts); }
        st.items.push({ k: 'flow', paths });
      } else if (t.startsWith('curve')) {
        const body = t.slice(5).trim(), sc = body.indexOf(';'); if (sc < 0) return; const xs = body.slice(0, sc).trim(), rest = words3(body.slice(sc + 1)), t1 = num(rest.pop()), t0 = num(rest.pop()), fx = mexpr(xs, ['t']), fy = mexpr(rest.join(' '), ['t']);
        if (fx && fy && isFinite(t0) && isFinite(t1)) { const pts = []; for (let n = 0; n <= 300; n++) { const tt = t0 + (t1 - t0) * n / 300; pts.push([fx(tt), fy(tt)]); } st.items.push({ k: 'curve', pts }); }
      }
    });
    st.tex = `\\mathbf F = \\left(${texOf(s.p, ['x', 'y'])},\\ ${texOf(s.q, ['x', 'y'])}\\right)`;
  }
  function paintField(g, st, u) {
    const B = st.B, k = seg(u, 0, .35), sx = B.Wd / (B.x1 - B.x0), sy = B.Hd / (B.y1 - B.y0); axes(g, B, seg(u, 0, .1));
    st.arrows.forEach(([x, y, v, m], i) => { if (i / st.arrows.length > k) return; const X = B.X(x), Y = B.Y(y), dx = v[0] * sx, dy = -v[1] * sy, dm = Math.hypot(dx, dy); if (dm < 1e-9) { dot(g, X, Y, 2, C.dim); return; } const L = 8 + 18 * Math.sqrt(m / st.mx); g.save(); g.globalAlpha = .45 + .55 * m / st.mx; arrow2(g, X - dx / dm * L / 2, Y - dy / dm * L / 2, X + dx / dm * L / 2, Y + dy / dm * L / 2, C.lime, 1.6, 6); g.restore(); });
    st.items.forEach((it, i) => {
      const a = seg(u, .38 + i * .1, .9); if (a <= 0) return;
      if (it.k === 'flow') { g.save(); clipBox(g, B); const n = Math.floor(a * 159); it.paths.forEach(pts => { const m = Math.min(n, pts.length - 1); g.strokeStyle = 'rgba(245,220,162,.5)'; g.lineWidth = 1.6; g.beginPath(); for (let j = Math.max(0, m - 10); j <= m; j++) { const X = B.X(pts[j][0]), Y = B.Y(pts[j][1]); if (j > Math.max(0, m - 10)) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); const e = pts[m]; dot(g, B.X(e[0]), B.Y(e[1]), 3.2, C.gold2); }); g.restore(); }
      if (it.k === 'curve') { g.save(); clipBox(g, B); g.strokeStyle = C.gold; g.lineWidth = 3.2; g.beginPath(); const m = Math.floor(a * 300); for (let j = 0; j <= m; j++) { const p = it.pts[j]; if (!isFinite(p[0]) || !isFinite(p[1])) continue; if (j) g.lineTo(B.X(p[0]), B.Y(p[1])); else g.moveTo(B.X(p[0]), B.Y(p[1])); } g.stroke(); g.restore(); const e = it.pts[m]; if (e && isFinite(e[0])) dot(g, B.X(e[0]), B.Y(e[1]), 6, C.gold2); }
    });
  }
  function buildSpace(st) {
    const s = st.s, fx = mexpr(s.x, ['t']), fy = mexpr(s.y, ['t']), fz = mexpr(s.z, ['t']), [t0, t1] = s.t || [0, TAU], R = t => [fx ? fx(t) : NaN, fy ? fy(t) : NaN, fz ? fz(t) : NaN], pts = [];
    for (let n = 0; n <= 500; n++) { const t = t0 + (t1 - t0) * n / 500, p = R(t); pts.push(p.every(isFinite) ? p : null); }
    const ok = pts.filter(Boolean), lo = [0, 1, 2].map(i => Math.min(...ok.map(p => p[i]))), hi = [0, 1, 2].map(i => Math.max(...ok.map(p => p[i]))), c = lo.map((v, i) => (v + hi[i]) / 2), h = Math.max(...hi.map((v, i) => v - lo[i]), 1e-9) / 2;
    st.N3 = p => [(p[0] - c[0]) / h, (p[1] - c[1]) / h, (p[2] - c[2]) / h * .8]; st.pts = pts; st.R = R; st.t0 = t0; st.t1 = t1;
    const D = (t, e) => { const a = R(t - e), b = R(t + e); return a.map((v, i) => (b[i] - v) / (2 * e)); }, unit = v => { const m = Math.hypot(...v) || 1; return v.map(x => x / m); };
    st.items = showList(s).map(t => { const w = words3(t), tt = num(w[1]); if (!isFinite(tt)) return null; const T = unit(D(tt, 1e-4)); if (w[0] === 'tangent') return { k: 'tangent', t: tt, T };
      const T2 = unit(D(tt + 1e-3, 1e-4)), T1 = unit(D(tt - 1e-3, 1e-4)), Np = unit(T2.map((v, i) => v - T1[i])), Bv = [T[1] * Np[2] - T[2] * Np[1], T[2] * Np[0] - T[0] * Np[2], T[0] * Np[1] - T[1] * Np[0]]; return { k: 'frame', t: tt, T, N: Np, B: Bv }; }).filter(Boolean);
    st.tex = `\\mathbf r(t) = \\left(${texOf(s.x, ['t'])},\\ ${texOf(s.y, ['t'])},\\ ${texOf(s.z, ['t'])}\\right)`;
  }
  function paintSpace(g, st, u, T) {
    const P = view3(T, null), k = seg(u, .04, .7), cube = [-1, 1];
    g.save(); g.strokeStyle = C.grid; g.lineWidth = 1; g.beginPath();
    cube.forEach(a => cube.forEach(b => { [[[a, b, -.8], [a, b, .8]], [[a, -1, b * .8], [a, 1, b * .8]], [[-1, a, b * .8], [1, a, b * .8]]].forEach(([p, q]) => { const A = P(p), Bq = P(q); g.moveTo(A[0], A[1]); g.lineTo(Bq[0], Bq[1]); }); }));
    g.stroke(); g.restore(); floor3(g, P, -0.8);
    const m = Math.floor(500 * k); let prev = null;
    for (let n = 0; n <= m; n++) { const p = st.pts[n]; if (!p) { prev = null; continue; } const S = P(st.N3(p)); if (prev) { const al = cl(.55 - (S[2] + prev[2]) * .25, .25, 1); line(g, prev[0], prev[1], S[0], S[1], `rgba(228,238,178,${al.toFixed(2)})`, 3); } prev = S; }
    if (prev) dot(g, prev[0], prev[1], 6, C.gold2);
    st.items.forEach((it, i) => {
      const a = seg(u, .72 + i * .08, .86 + i * .08); if (a <= 0) return; const p = st.N3(st.R(it.t)), O = P(p), tip = v => P([p[0] + v[0] * .5 * a, p[1] + v[1] * .5 * a, p[2] + v[2] * .4 * a]);
      dot(g, O[0], O[1], 5.5, C.gold2);
      [['T', it.T, C.lime], ['N', it.N, C.gold], ['B', it.B, C.blue]].forEach(([l, v, col]) => { if (!v || (it.k === 'tangent' && l !== 'T')) return; const E = tip(v); arrow2(g, O[0], O[1], E[0], E[1], col, 3, 11); if (a > .95) txt(g, l, E[0] + (E[0] - O[0]) * .12, E[1] + (E[1] - O[1]) * .12, 17, col, 'center', 600); });
    });
  }
  function buildRegion(st) {
    const s = st.s;
    if (s.polar) {
      const fi = mexpr(s.inner || '0', ['t']), fo = mexpr(s.outer || '1', ['t']), [t0, t1] = s.t || [0, TAU], P = [];
      for (let n = 0; n <= 360; n++) { const t = t0 + (t1 - t0) * n / 360, ri = fi ? fi(t) : 0, ro = fo ? fo(t) : 1; P.push([t, ri, ro]); }
      const xs = P.flatMap(([t, a, b]) => [a * Math.cos(t), b * Math.cos(t)]).filter(isFinite).concat(0), ys = P.flatMap(([t, a, b]) => [a * Math.sin(t), b * Math.sin(t)]).filter(isFinite).concat(0);
      const R = { l: 60, r: 60, t: 60, b: 50 }, aw = W - R.l - R.r, ah = H - R.t - R.b, x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), sc = Math.max((x1 - x0) * 1.2 / aw, (y1 - y0) * 1.2 / ah, 1e-6), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      Object.assign(st, { polar: true, P, fi, fo, t0, t1, B: box({ x: [cx - aw * sc / 2, cx + aw * sc / 2], y: [cy - ah * sc / 2, cy + ah * sc / 2] }, R) });
      st.tex = `${texOf(s.inner || '0', ['t'])} \\le r \\le ${texOf(s.outer || '1', ['t'])}`.replace(/\bt\b/g, '\\theta');
    } else {
      const lo = mexpr(s.lower, ['x']), up = mexpr(s.upper, ['x']), [a, b] = s.x || [0, 1], ys = [0]; for (let n = 0; n <= 200; n++) { const x = a + (b - a) * n / 200; [lo, up].forEach(f => { const v = f ? f(x) : NaN; if (isFinite(v)) ys.push(v); }); }
      let y0 = Math.min(...ys), y1 = Math.max(...ys); const py = (y1 - y0) * .18 || 1, px = (b - a) * .18 || 1;
      Object.assign(st, { lo, up, a, b, B: box({ x: [a - px, b + px], y: [y0 - py, y1 + py] }) });
      st.tex = `${texOf(s.lower, ['x'])} \\le y \\le ${texOf(s.upper, ['x'])}`;
    }
    st.strips = showList(s).find(t => t.startsWith('strips')) || (s.polar ? 'strips' : '');
  }
  function paintRegion(g, st, u) {
    const B = st.B, fill = seg(u, .15, .4); axes(g, B, seg(u, 0, .1));
    if (st.polar) {
      g.save(); g.globalAlpha = fill; g.fillStyle = 'rgba(232,189,98,.24)'; g.beginPath(); st.P.forEach(([t, , r], n) => { const X = B.X(r * Math.cos(t)), Y = B.Y(r * Math.sin(t)); if (n) g.lineTo(X, Y); else g.moveTo(X, Y); }); st.P.slice().reverse().forEach(([t, r]) => g.lineTo(B.X(r * Math.cos(t)), B.Y(r * Math.sin(t)))); g.closePath(); g.fill(); g.restore();
      const draw = (i, col) => { const k = seg(u, 0, .25); g.save(); g.strokeStyle = col; g.lineWidth = 2.8; g.beginPath(); st.P.slice(0, Math.max(2, Math.ceil(st.P.length * k))).forEach((p, n) => { const r = p[i], X = B.X(r * Math.cos(p[0])), Y = B.Y(r * Math.sin(p[0])); if (n) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.stroke(); g.restore(); };
      draw(2, C.lime); draw(1, C.blue);
      const n = 16, m = Math.ceil(n * seg(u, .45, .9));
      for (let i = 0; i < m; i++) { const ta = st.t0 + (st.t1 - st.t0) * i / n, tb = st.t0 + (st.t1 - st.t0) * (i + 1) / n, tm = (ta + tb) / 2, ri = st.fi ? st.fi(tm) : 0, ro = st.fo ? st.fo(tm) : 1; if (!isFinite(ri) || !isFinite(ro)) continue;
        g.save(); g.strokeStyle = i === m - 1 ? C.gold2 : 'rgba(245,220,162,.55)'; g.fillStyle = i === m - 1 ? 'rgba(245,220,162,.25)' : 'rgba(245,220,162,.07)'; g.lineWidth = 1.2; g.beginPath(); for (let q = 0; q <= 8; q++) { const t = ta + (tb - ta) * q / 8; g[q ? 'lineTo' : 'moveTo'](B.X(ro * Math.cos(t)), B.Y(ro * Math.sin(t))); } for (let q = 8; q >= 0; q--) { const t = ta + (tb - ta) * q / 8; g.lineTo(B.X(ri * Math.cos(t)), B.Y(ri * Math.sin(t))); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
      return;
    }
    const { lo, up, a, b } = st, X = x => B.X(x);
    g.save(); g.globalAlpha = fill; g.fillStyle = 'rgba(232,189,98,.24)'; g.beginPath(); for (let n = 0; n <= 200; n++) { const x = a + (b - a) * n / 200, v = up(x); if (n) g.lineTo(X(x), B.Y(v)); else g.moveTo(X(x), B.Y(v)); } for (let n = 200; n >= 0; n--) { const x = a + (b - a) * n / 200; g.lineTo(X(x), B.Y(lo(x))); } g.closePath(); g.fill(); g.restore();
    g.save(); clipBox(g, B, seg(u, 0, .25)); stroke(g, plot(up, B), C.lime, 2.8); stroke(g, plot(lo, B), C.blue, 2.8); g.restore();
    const n = 12, m = Math.ceil(n * seg(u, .45, .9));
    if (st.strips === 'strips-y') {
      const ys = []; for (let q = 0; q <= 200; q++) { const x = a + (b - a) * q / 200; ys.push(lo(x), up(x)); } const f = ys.filter(isFinite), y0 = Math.min(...f), y1 = Math.max(...f), h = (y1 - y0) / n;
      for (let i = 0; i < m; i++) { const y = y0 + h * (i + .5); let start = null; const segs = []; for (let q = 0; q <= 240; q++) { const x = a + (b - a) * q / 240, inside = lo(x) <= y && y <= up(x); if (inside && start === null) start = x; if ((!inside || q === 240) && start !== null) { segs.push([start, inside ? x : x - (b - a) / 240]); start = null; } }
        segs.forEach(([xa, xb]) => { g.save(); g.fillStyle = i === m - 1 ? 'rgba(245,220,162,.35)' : 'rgba(245,220,162,.1)'; g.strokeStyle = 'rgba(245,220,162,.7)'; g.lineWidth = 1; const Y0 = B.Y(y + h / 2), Y1 = B.Y(y - h / 2); g.fillRect(X(xa), Y0, X(xb) - X(xa), Y1 - Y0); g.strokeRect(X(xa), Y0, X(xb) - X(xa), Y1 - Y0); g.restore(); }); }
    } else if (st.strips) {
      const w = (b - a) / n;
      for (let i = 0; i < m; i++) { const xm = a + w * (i + .5), y0 = lo(xm), y1 = up(xm); if (!isFinite(y0) || !isFinite(y1)) continue; g.save(); g.fillStyle = i === m - 1 ? 'rgba(245,220,162,.35)' : 'rgba(245,220,162,.1)'; g.strokeStyle = 'rgba(245,220,162,.7)'; g.lineWidth = 1; g.fillRect(X(a + w * i), B.Y(y1), X(a + w * (i + 1)) - X(a + w * i), B.Y(y0) - B.Y(y1)); g.strokeRect(X(a + w * i), B.Y(y1), X(a + w * (i + 1)) - X(a + w * i), B.Y(y0) - B.Y(y1)); g.restore(); }
    }
  }

  /* ---------- recorded narration (mp3 rendered by .beyond-narration, the same voice as the Chemistry videos) ---------- */
  // iPad and iPhone often keep the browser's speech voice silent, so a film plays its recorded track when one matches the script.
  let REC = null;
  fetch('audio/films/index.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).then(x => { REC = x || {}; }, () => { REC = {}; });
  // FNV-1a over code points: .beyond-narration/cues.py computes the same value, so an edited script never plays an old recording
  const fnv = t => { let h = 0x811c9dc5; for (const ch of String(t)) h = Math.imul(h ^ ch.codePointAt(0), 0x01000193) >>> 0; return h.toString(16).padStart(8, '0'); };
  let recEl = null;   // one shared element: iOS lets it keep playing new scenes once a tap has started it
  const recAudio = () => { if (!recEl) { recEl = new Audio(); recEl.preload = 'auto'; recEl.setAttribute('playsinline', ''); } return recEl; };

  /* ---------- the player ---------- */
  let narr = true; try { narr = localStorage.getItem('bx.film.voice') !== 'off'; } catch (e) { }
  let activeStop = null;
  function mount(root, f) {
    if (!f || !f.scenes || !f.scenes.length) { root.remove(); return () => { }; }
    root.className = 'film'; const uid = 'f' + Math.random().toString(36).slice(2, 8);
    root.innerHTML = `<div class="film-head"><span class="film-tag">Film</span><h3>${esc(f.title)}</h3><span class="film-len">${mmss(f.dur)}</span></div>
      <div class="film-stage" tabindex="0" role="group" aria-roledescription="film" aria-label="Film: ${esc(f.title)}. Space plays or pauses; the arrow keys skip."><canvas width="${W}" height="${H}" aria-hidden="true"></canvas><div class="fm-ov" aria-hidden="true"></div><button type="button" class="film-big" aria-label="Play the film"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></button></div>
      <p class="film-cap" id="${uid}-cap"></p>
      <div class="film-ctl"><button type="button" class="film-pp" aria-label="Play">▶</button><input type="range" min="0" max="${f.dur.toFixed(2)}" step="0.05" value="0" aria-label="Position in the film"><span class="film-time">0:00 / ${mmss(f.dur)}</span><button type="button" class="chip film-voice" aria-pressed="${narr}"${window.BeyondVoice && BeyondVoice.supported ? '' : ' hidden'}>Voice: ${narr ? 'on' : 'off'}</button><button type="button" class="chip film-rate" aria-label="Playback speed">1×</button></div>
      <details class="film-script"><summary>Read the script</summary><ol>${f.scenes.map(s => `<li>${esc(s.say || '')}</li>`).join('')}</ol></details>`;
    const c = root.querySelector('canvas'), g = c.getContext('2d'), ov = root.querySelector('.fm-ov'), stage = root.querySelector('.film-stage'), big = root.querySelector('.film-big'), pp = root.querySelector('.film-pp'), seek = root.querySelector('input'), cap = root.querySelector('.film-cap'), time = root.querySelector('.film-time'), rateB = root.querySelector('.film-rate'), voiceB = root.querySelector('.film-voice');
    let T = 0, started = false, poster = f.scenes[0].dur * 0.92, playing = false, last = 0, lastDraw = 0, raf = 0, dead = false, rate = 1, at = -1, st = null, speaking = false, spoken = -1, token = 0, spokeAt = 0, seen = true, revs = [];
    const V = window.BeyondVoice;
    let rec, recOn = false, recEnd = 0;
    const recOf = () => {
      if (rec !== undefined) return rec;
      if (!REC) return null;   // index still loading: the browser voice speaks for now
      const r = REC[f.lecture + '|' + f.title], says = f.scenes.map(s => s.say || '');
      rec = r && r.s === fnv(says.join('\n')) && r.d.length === says.length
        ? { url: 'https://junyi-chai.github.io/fresh-media/beyond/audio/films/' + r.f + '.mp3', d: r.d, at: r.d.map((x, k) => r.d.slice(0, k).reduce((a, b) => a + b, 0)) } : null;
      return rec;
    };
    const recStop = () => { if (recOn && recEl) recEl.pause(); recOn = false; };
    // Plays scene i's part of the recorded track; false when there is no recording (then the browser voice speaks).
    function recPlay(i) {
      const r = recOf(); if (!r) return false;
      const el = recAudio(), from = r.at[i];
      if (el.dataset.src !== r.url) { el.src = r.url; el.dataset.src = r.url; }
      el.playbackRate = rate;
      const seek = () => { try { el.currentTime = from; } catch (e) { } };
      if (el.readyState >= 1) seek(); else el.addEventListener('loadedmetadata', seek, { once: true });
      recOn = true; recEnd = from + r.d[i];
      const p = el.play();
      if (p && p.catch) p.catch(e => { if (e && e.name === 'AbortError') return; if (recOn) { recOn = false; rec = null; speaking = false; spoken = -1; } });
      return true;
    }
    const speakScene = i => {
      spoken = i; speaking = true; spokeAt = performance.now();
      if (recPlay(i)) return;
      const my = ++token, fin = () => { if (my === token) speaking = false; };
      V.speak(f.scenes[i].say || '', rate).then(fin, fin);
    };
    const canSpeak = () => narr && (recOf() || (V && V.supported));
    const hush = () => { token++; speaking = false; spoken = -1; recStop(); if (V) V.stop(); };
    const sceneAt = t => { for (let j = 0; j < f.scenes.length; j++) if (t < f.scenes[j].t0 + f.scenes[j].dur) return j; return f.scenes.length - 1; };
    function size() { const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(280, Math.round(c.clientWidth * dpr)); if (c.width !== w) { c.width = w; c.height = Math.round(w * H / W); } ov.style.fontSize = (c.clientWidth / W * 16).toFixed(2) + 'px'; }
    function enter(i) { at = i; st = build(f.scenes[i]); ov.className = 'fm-ov fm-' + f.scenes[i].kind; ov.innerHTML = overlay(st); revs = [...ov.querySelectorAll('[data-at]')].map(el => [el, +el.dataset.at, -1]); cap.textContent = f.scenes[i].say || ''; }
    function draw() {
      size(); const k = c.width / W; g.setTransform(k, 0, 0, k, 0, 0);
      const TT = started ? T : poster, i = sceneAt(TT); if (i !== at) enter(i);
      const s = f.scenes[i], t = cl(TT - s.t0, 0, s.dur), u = t / s.dur;
      try { paint(g, st, u, T); } catch (e) { }
      revs.forEach(r => { const o = +cl((u - r[1]) / 0.07).toFixed(2); if (o !== r[2]) { r[2] = o; r[0].style.opacity = o; r[0].style.transform = o < 1 ? `translateY(${((1 - o) * 0.6).toFixed(2)}em)` : ''; } });
      if (s.kind === 'equation') { const ls = ov.querySelectorAll('.fm-line'); let curL = -1; ls.forEach((el, j) => { if (+el.dataset.at <= u) curL = j; }); ls.forEach((el, j) => el.classList.toggle('is-cur', j === curL)); }
      if (st.liveText) { const el = ov.querySelector('[data-live]'); if (el && el.textContent !== st.liveText) el.textContent = st.liveText; }
      const fade = Math.min(1, t / 0.35, (s.dur - t) / 0.3 + 0.001); if (fade < 1 && started && T < f.dur - 0.01) { g.fillStyle = `rgba(10,25,20,${((1 - cl(fade)) * 0.8).toFixed(3)})`; g.fillRect(0, 0, W, H); }
      g.fillStyle = 'rgba(240,244,232,.45)'; g.font = '500 13px Jost, system-ui, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(`${i + 1} / ${f.scenes.length}`, 20, H - 16);
      if (!started) return; seek.value = T; time.textContent = `${mmss(T)} / ${mmss(f.dur)}`;
    }
    function tick(now) {
      if (dead || !playing) return; raf = requestAnimationFrame(tick);
      if (!seen || now - lastDraw < FRAME - 2) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now; lastDraw = now;
      const i = sceneAt(T), end = f.scenes[i].t0 + f.scenes[i].dur;
      if (spoken !== i && canSpeak()) speakScene(i);
      if (recOn && recEl && (recEl.ended || recEl.currentTime >= recEnd - 0.04)) { recEl.pause(); recOn = false; speaking = false; }
      if (speaking && now - spokeAt > (recOn ? 90000 : 30000)) { recStop(); speaking = false; }
      if (speaking && T + dt * rate >= end - 0.05) { T = Math.max(T, end - 0.05); draw(); return; }   // the scene waits for the voice
      T += dt * rate;
      if (T >= f.dur) { T = f.dur; draw(); set(false); big.hidden = false; big.setAttribute('aria-label', 'Play the film again'); return; }
      draw();
    }
    function set(on) {
      playing = on; if (on) { if (activeStop && activeStop !== stopMe) activeStop(); activeStop = stopMe; } else hush();
      pp.textContent = on ? '❚❚' : '▶'; pp.setAttribute('aria-label', on ? 'Pause' : 'Play'); root.classList.toggle('is-playing', on);
      if (on) { started = true; if (T >= f.dur - 0.05) T = 0; big.hidden = true;
        // start the narration inside the tap itself: iPhone and iPad only allow speech that begins in a tap
        if (canSpeak()) speakScene(sceneAt(T)); last = lastDraw = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); } else cancelAnimationFrame(raf);
    }
    function stopMe() { if (playing) set(false); }
    const jump = d => { started = true; T = cl(T + d, 0, f.dur); hush(); big.hidden = true; draw(); };
    voiceB.addEventListener('click', () => { narr = !narr; try { localStorage.setItem('bx.film.voice', narr ? 'on' : 'off'); } catch (e) { } voiceB.setAttribute('aria-pressed', narr); voiceB.textContent = 'Voice: ' + (narr ? 'on' : 'off'); if (!narr) hush(); });
    big.addEventListener('click', () => set(true)); pp.addEventListener('click', () => set(!playing)); c.addEventListener('click', () => set(!playing)); ov.addEventListener('click', () => set(!playing));
    seek.addEventListener('input', () => { started = true; T = +seek.value; big.hidden = true; hush(); draw(); });
    stage.addEventListener('keydown', e => { if (e.target !== stage) return; if (e.key === ' ' || e.key === 'k') { e.preventDefault(); set(!playing); } else if (e.key === 'ArrowRight') { e.preventDefault(); jump(5); } else if (e.key === 'ArrowLeft') { e.preventDefault(); jump(-5); } });
    rateB.addEventListener('click', () => { rate = rate === 1 ? 1.25 : rate === 1.25 ? 0.8 : 1; rateB.textContent = rate + '×'; if (recEl && recOn) recEl.playbackRate = rate; });
    const onVis = () => { if (document.hidden && playing) set(false); }; document.addEventListener('visibilitychange', onVis);
    let io = null; if (window.IntersectionObserver) { io = new IntersectionObserver(es => { es.forEach(e => { seen = e.isIntersecting; if (!seen && playing) set(false); }); }); io.observe(stage); }
    let ro = null; if (window.ResizeObserver) { ro = new ResizeObserver(() => { if (!playing) draw(); }); ro.observe(stage); }
    // the poster: the first scene, nearly complete
    draw(); seek.value = 0; time.textContent = `0:00 / ${mmss(f.dur)}`;
    return () => { dead = true; if (playing) hush(); if (activeStop === stopMe) activeStop = null; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis); if (io) io.disconnect(); if (ro) ro.disconnect(); };
  }
  window.Films = { load, mount, KINDS, all: () => FILMS.slice(), has: id => !!BYL[id], of: id => BYL[id] || [], get count() { return FILMS.length; }, inCourse: S => FILMS.filter(f => S.all.some(L => L.id === f.lecture)).length };
})();
