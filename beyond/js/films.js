/* Fresh Beyond: the film engine. A film is data (beyond/films/<part>.json, format in FORMAT.md) drawn live on a canvas
   with KaTeX text laid over it, so it costs a few kilobytes and can be scrubbed like a video.
   The player is the video lessons' (js/video-lessons.js): recorded narration drives the picture, with captions a phrase at a
   time, full screen, speed and a stop at each question. This file prepares the scenes and draws them. Every frame is a pure
   function of the time. What a sentence names appears with that sentence (`when`).
   Another file can add a kind of scene: Films.kind(name, { build(st), overlay(st), paint(g, st, u, T) }). */
(function () {
  'use strict';
  const W = 960, H = 540, TAU = Math.PI * 2, V = 'f3', MORE = {};
  const C = { bg0: '#0a1914', bg1: '#11302a', grid: 'rgba(228,238,178,.07)', axis: 'rgba(228,238,178,.4)', tick: 'rgba(228,238,178,.62)', ink: '#f0f4e8', dim: '#9fb3a4', gold: '#e8bd62', gold2: '#f5dca2', lime: '#e4eeb2', blue: '#8cc8ff', rose: '#f6a58a', green: '#9fe0b6', fill: 'rgba(232,189,98,.22)' };
  const LINE = [C.lime, C.gold, C.blue, C.rose];
  const KINDS = ['title', 'list', 'steps', 'compare', 'equation', 'graph', 'series', 'param', 'polar', 'surface', 'contour', 'field', 'space', 'region'];
  const STILL = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = cl(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  const seg = (u, a, b) => ease((u - a) / (b - a));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const inl = s => window.GC ? String(s == null ? '' : s).split(/(\$[^$]+\$[.,;:?!)]+)/).map((x, i) => i % 2 ? `<span class="fm-nb">${GC.inline(x)}</span>` : GC.inline(x)).join('') : esc(s);   // a formula keeps the full stop after it
  const tx = (s, d) => window.GC ? GC.tex(s, d) : esc(s);
    // a number as it should be read: no 1e-3 where the answer is really 0, and a true minus sign
  const fmt = v => { if (!isFinite(v)) return '–'; const a = Math.abs(v); if (a < 5e-4) return '0'; return (a >= 1e5 || a < 0.01 ? v.toExponential(2) : String(+v.toFixed(a < 1 ? 3 : 2))).replace('-', '−'); };
  const mexpr = (s, vars) => { try { return BMath.fn(s, vars || ['x']); } catch (e) { return null; } };
  // a label may be LaTeX ("y = x^2", "\\frac{1}{x}") or plain text ("y = x²")
  // a plain label may have a power or an index in it ("half of H_n", "x = 9e^(−t/22) volts"): the words stay words, the index is set small
  const small = s => { let o = '', t = String(s), m; while ((m = /([\^_])(\{[^}]*\}|\((?:[^()]|\([^()]*\))*\)|[-−]?[\p{L}\p{N}.]*[\p{L}\p{N}])/u.exec(t))) { const k = m[1] === '^' ? 'sup' : 'sub'; o += esc(t.slice(0, m.index)) + `<${k}>${small(m[2].replace(/^[{(]|[})]$/g, ''))}</${k}>`; t = t.slice(m.index + m[0].length); } return o + esc(t); };
  // a board's line: maths between $ signs, and plain words in which E_n or e^(kt) is set small too
  const said = s => String(s || '').split(/(\$[^$]*\$)/).map(x => x[0] === '$' && x.length > 1 ? inl(x) : /[\^_]/.test(x) ? small(x) : inl(x)).join('');
  const label = s => !s ? '' : !/[\\^_{}]/.test(s) ? esc(s) : !/\\/.test(s) ? small(s) : tx(s, false);

  /* ---------- loading ---------- */
  let FILMS = [], BYL = {};
  function load(parts) {
    return Promise.all([...new Set(parts)].map(p => fetch(`films/${p}.json?v=${V}`).then(r => r.ok ? r.json() : null).catch(() => null))).then(list => {
      FILMS = []; BYL = {};
      list.forEach(d => { if (!d || !Array.isArray(d.films)) return; d.films.forEach(f => { if (!f || !f.lecture || !Array.isArray(f.scenes) || (window.BVL && BVL.has(f.lecture))) return; /* a lecture with a video lesson shows that instead */ const g = Object.assign({}, f, { title: f.title || 'Film', scenes: f.scenes.filter(s => s && (s.k || KINDS.includes(s.kind) || MORE[s.kind])) }); if (!g.scenes.length) return; FILMS.push(g); (BYL[g.lecture] = BYL[g.lecture] || []).push(g); }); });
      return FILMS;
    });
  }

  /* ---------- drawing helpers ---------- */
  let TS = 1;   // on a phone the numbers are drawn larger than the picture's scale, so they stay readable
  function txt(g, s, x, y, px, col, al, wt, font) { g.fillStyle = col || C.ink; g.font = `${wt || 400} ${((px || 18) * TS).toFixed(1)}px ${font || 'Jost, system-ui, sans-serif'}`; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function bgd(g) {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, C.bg1); bg.addColorStop(1, C.bg0); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const vg = g.createRadialGradient(W * .72, -60, 40, W * .72, -60, 720); vg.addColorStop(0, 'rgba(228,238,178,.09)'); vg.addColorStop(1, 'rgba(228,238,178,0)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  }
  function niceStep(span, target) { const raw = span / target, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
  // a plot box: maps (x, y) to pixels
  function box(v, r) {
    const [x0, x1] = v.x, [y0, y1] = v.y, R = r || { l: 70, r: 40, t: 74, b: 44 };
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
  function glow(g, pieces, col, w) { g.save(); g.globalAlpha = .13; stroke(g, pieces, col, (w || 3) * 3.6); g.restore(); stroke(g, pieces, col, w); }
  function clipBox(g, B, upto) { g.beginPath(); g.rect(B.L, B.T - 2, (upto == null ? 1 : upto) * B.Wd, B.Hd + 4); g.clip(); }
  function dot(g, x, y, r, col, hollow) { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); if (hollow) { g.fillStyle = C.bg1; g.fill(); g.lineWidth = 2.5; g.strokeStyle = col; g.stroke(); } else { g.fillStyle = col; g.fill(); } g.restore(); }
  function line(g, x1, y1, x2, y2, col, w, dash) { g.save(); g.strokeStyle = col; g.lineWidth = w || 2; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
  let quiet = false;   // no labels on the picture behind a title
  function tag(g, s, x, y, col, al) { if (quiet) return; g.save(); g.font = `500 ${(16 * TS).toFixed(1)}px Jost, system-ui, sans-serif`; const w = g.measureText(s).width + 20, h = 14 * TS; let xx = al === 'right' ? x - w : al === 'center' ? x - w / 2 : x; xx = cl(xx, 8, W - w - 8); y = cl(y, 62, H - 20); g.fillStyle = 'rgba(10,25,20,.82)'; g.strokeStyle = col || C.gold; g.lineWidth = 1; if (g.roundRect) { g.beginPath(); g.roundRect(xx, y - h, w, 2 * h, h); g.fill(); g.stroke(); } else { g.fillRect(xx, y - h, w, 2 * h); } txt(g, s, xx + w / 2, y + 1, 16, col || C.gold2, 'center', 500); g.restore(); }
  function simpson(f, a, b, n) { n = n || 600; const h = (b - a) / n; let s = 0; for (let k = 0; k <= n; k++) { const x = a + k * h; let y = f(x); if (!isFinite(y)) y = (f(x + h * 1e-3) + f(x - h * 1e-3)) / 2; s += (k === 0 || k === n ? 1 : k % 2 ? 4 : 2) * (isFinite(y) ? y : 0); } return s * h / 3; }
  const limAt = (f, a) => { const l = f(a - 1e-6), r = f(a + 1e-6); return isFinite(l) && isFinite(r) ? (l + r) / 2 : isFinite(l) ? l : r; };

  /* ---------- scene preparation: parse the maths once ---------- */
  // when the i-th of n things on a scene appears, as a share of the scene: with the sentence that names it (scene.at gives
  // the sentences by hand); `first` is the sentence to start from, kept for the picture itself
  function senOf(st, i, n, first) {
    const s = st.s, M = ((st.sc || {}).sen || []).length || 1; if (Array.isArray(s.at) && s.at[i] != null) return s.at[i];
    if (M === 1) return (first ? .35 : 0) + i * (first ? .5 : .85) / Math.max(1, n);
    const f = Math.min(first || 0, M - 1), room = M - f; return n <= room ? f + Math.floor(i * room / n) : f + i * room / n;
  }
  const when = (st, i, n, first) => window.BVLCore && st.sc ? BVLCore.uAt(st.sc, senOf(st, i, n, first)) : (first ? .32 : .05) + i * .5 / Math.max(1, n);
  const grow = (st, u, a, secs) => seg(u, a, a + (secs || 1.1) / Math.max(1.5, (st.sc || {}).d || 10));   // 0 to 1 over so many seconds
  function build(s, sc, film) {
    const st = { s, sc, film };
    if (MORE[s.kind]) { if (MORE[s.kind].build) MORE[s.kind].build(st); return st; }
    if (s.kind === 'title') {   // the title has the film's own first picture behind it
      const f = ((film || {}).scenes || []).find(x => ['graph', 'surface', 'param', 'polar', 'field', 'space', 'contour', 'region', 'series'].includes(x.kind) && !/limit/.test(String(x.show || '')));
      if (f) { st.ghost = build(f); st.ghost.sc = { d: 9, sen: [''], ss: [] }; }
      return st;
    }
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
        if (k === 'riemann') { const n = Math.max(1, Math.min(400, parseInt(p[3], 10) || 8)), how = p[4] || 'left', w = (b - a) / n, rs = []; for (let i = 0; i < n; i++) { const xl = a + i * w, xs = how === 'right' ? xl + w : how === 'mid' ? xl + w / 2 : xl; rs.push([xl, w, f0(xs)]); } const upto = m => { const q = [], wm = (b - a) / m; let t = 0; for (let i = 0; i < m; i++) { const xl = a + i * wm, y = f0(how === 'right' ? xl + wm : how === 'mid' ? xl + wm / 2 : xl); q.push([xl, wm, y]); t += isFinite(y) ? y * wm : 0; } return [q, t]; }; const lad = []; for (let m = 4; m < n; m *= 2) if (n >= 12) lad.push(upto(m)); return { lad, k, a, b, n, how, rs, sum: rs.reduce((t, r) => t + r[1] * (isFinite(r[2]) ? r[2] : 0), 0) }; }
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
      Object.assign(st, { f, N, n0, terms, sums, show, B: box({ x: [n0 - 0.8, n0 + N - 0.2], y: [lo - pad, hi + pad] }, { l: 80, r: 40, t: 100, b: 44 }) });
      try { st.tex = BMath.toTex(s.term, { vars: ['n'] }); } catch (e) { st.tex = ''; }
    } else if (s.kind === 'param' || s.kind === 'polar') {
      const t = s.t || [0, TAU], pts = [], fx = s.kind === 'param' ? mexpr(s.x, ['t']) : null, fy = s.kind === 'param' ? mexpr(s.y, ['t']) : null, fr = s.kind === 'polar' ? mexpr(s.r, ['t']) : null;
      for (let k = 0; k <= 700; k++) { const tt = lerp(t[0], t[1], k / 700); let x, y; if (fr) { const r = fr(tt); x = r * Math.cos(tt); y = r * Math.sin(tt); } else if (fx && fy) { x = fx(tt); y = fy(tt); } pts.push(isFinite(x) && isFinite(y) ? [x, y, tt] : null); }
      const ok = pts.filter(Boolean); let x0 = Math.min(...ok.map(p => p[0]), 0), x1 = Math.max(...ok.map(p => p[0]), 0), y0 = Math.min(...ok.map(p => p[1]), 0), y1 = Math.max(...ok.map(p => p[1]), 0);
      if (!ok.length) { x0 = y0 = -1; x1 = y1 = 1; }
      // equal scales on both axes, centred
      const R = { l: 60, r: 60, t: 76, b: 40 }, aw = W - R.l - R.r, ah = H - R.t - R.b, sx = (x1 - x0) * 1.15 || 2, sy = (y1 - y0) * 1.15 || 2, sc = Math.max(sx / aw, sy / ah), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      st.B = box({ x: [cx - aw * sc / 2, cx + aw * sc / 2], y: [cy - ah * sc / 2, cy + ah * sc / 2] }, R); st.pts = pts;
      try { st.tex = s.kind === 'polar' ? 'r = ' + BMath.toTex(s.r, { vars: ['t'] }).replace(/\bt\b/g, '\\theta') : `x = ${BMath.toTex(s.x, { vars: ['t'] })},\\; y = ${BMath.toTex(s.y, { vars: ['t'] })}`; } catch (e) { st.tex = ''; }
    }
    else if (s.kind === 'surface') build3(st);
    else if (s.kind === 'contour') buildContour(st);
    else if (s.kind === 'field') buildField(st);
    else if (s.kind === 'space') buildSpace(st);
    else if (s.kind === 'region') buildRegion(st);
    return st;
  }

  /* ---------- the text layer (KaTeX) for each kind ---------- */
  function overlay(st) {
    const s = st.s, at = (i, n, f) => ` data-at="${+senOf(st, i, n, f).toFixed(3)}"`, M = ((st.sc || {}).sen || []).length, lead = n => M > n ? 1 : 0;
    const head = s.h ? `<h4 class="fm-h" data-at="0">${inl(s.h)}</h4>` : '';
    if (MORE[s.kind]) return head + (MORE[s.kind].overlay ? MORE[s.kind].overlay(st) || '' : '');
    switch (s.kind) {
      case 'title': return `<div class="fm-title${s.title.length > 26 ? ' is-long' : ''}"><p class="fm-kick" data-at="0">Fresh Beyond</p><h3 data-at="0">${inl(s.title)}</h3>${s.sub ? `<p class="fm-sub" data-at="0.4">${inl(s.sub)}</p>` : ''}</div>`;
      case 'list': { const L = s.items || [], n = L.length; return `${head}<div class="fm-list${s.h ? ' has-h' : ''} vl-fit">${s.title && !s.h ? `<h4 data-at="0">${inl(s.title)}</h4>` : ''}<ul>${L.map((x, i) => `<li data-cur${at(i, n, lead(n))}>${said(x)}</li>`).join('')}</ul></div>`; }
      case 'steps': { const L = (s.steps || []).slice(0, 6), n = L.length; return `${head}<div class="fm-steps${s.h ? ' has-h' : ''} vl-fit"><ol>${L.map((x, i) => `<li data-cur${at(i, n, lead(n))}><b>${i + 1}</b><span>${said(x)}</span></li>`).join('')}</ol></div>`; }
      case 'compare': { const col = (c, k) => `<div class="fm-col" data-cur${at(k, 2, M > 2 ? lead(2) : 0)}><h4>${said((c || {}).title || '')}</h4><ul>${((c || {}).items || []).map(x => `<li>${said(x)}</li>`).join('')}</ul></div>`; return `${head}<div class="fm-compare${s.h ? ' has-h' : ''} vl-fit">${col(s.left, 0)}${col(s.right, 1)}</div>`; }
      case 'equation': { const L = s.lines || [], n = L.length; return `${head}<div class="fm-eq n${n}${s.h ? ' has-h' : ''} vl-fit">${s.title && !s.h ? `<h4 data-at="0">${inl(s.title)}</h4>` : ''}${L.map((x, i) => `<div class="fm-line${i === (s.box != null ? s.box : n > 1 ? n - 1 : -1) ? ' is-box' : ''}" data-cur data-w="1"${at(i, n, 0)}>${tx(x, true)}</div>`).join('')}</div>`; }
      case 'graph': return head + (s.label ? `<div class="fm-label" data-at="0">${keyed(st)}</div>` : '');
      case 'series': return `${head}<div class="fm-label" data-at="0">${st.tex ? tx('a_n = ' + st.tex, false) : ''}${s.limit != null && s.show !== 'terms' ? ` <span class="fm-lim">${tx('\\sum a_n \\to ' + fmt(s.limit).replace('−', '-'), false)}</span>` : ''}</div><div class="fm-read" data-at="0"><span data-live="sn"></span></div>`;
      case 'param': case 'polar': case 'surface': case 'contour': case 'field': case 'space': case 'region': return head + (st.tex ? `<div class="fm-label" data-at="0">${tx(st.tex, false)}</div>` : '');
    }
    return head;
  }
  // "y = eˣ, y = ln x and y = x" beside three curves: each name takes its own curve's colour
  function keyed(st) {
    const parts = String(st.s.label).split(/,\s+|\s+and\s+/).filter(Boolean), n = st.fns.length;
    return n > 1 && parts.length === n ? parts.map((p, i) => `<span style="color:${LINE[i % LINE.length]}">${label(p)}</span>`).join('<i>·</i>') : label(st.s.label);
  }
  // after each frame: the line being spoken is the bright one, and a live reading is refreshed
  function live(ov, st, t) {
    const L = st.cur || (st.cur = [...ov.querySelectorAll('[data-cur]')].map(el => [el, BVLCore.uAt(st.sc, +el.dataset.at) * st.sc.d])); let c = -1;
    L.forEach((x, i) => { if (x[1] <= t) c = i; }); if (c !== st.curAt) { st.curAt = c; L.forEach((x, i) => { x[0].classList.toggle('is-cur', i === c); x[0].classList.toggle('is-past', i < c); }); }
    if (st.liveText) { const el = ov.querySelector('[data-live]'); if (el && el.textContent !== st.liveText) el.textContent = st.liveText; }
  }

  /* ---------- the canvas layer for each kind ---------- */
  let ghostC = null;
  function paint(g, st, u, T) {
    const s = st.s; bgd(g);
    if (MORE[s.kind]) { if (MORE[s.kind].paint) MORE[s.kind].paint(g, st, u, T); return; }
    if (s.kind === 'title') {   // the film's first picture, drawing itself on the right and fading into the ground on the left
      if (st.ghost) {
        const c = ghostC || (ghostC = document.createElement('canvas')), k = Math.min(1600, Math.round(g.canvas.width * .74)); if (c.width !== k) { c.width = k; c.height = Math.round(k * H / W); }
        const q = c.getContext('2d'); q.setTransform(k / W, 0, 0, k / W, 0, 0); q.clearRect(0, 0, W, H); q.save(); quiet = true; inner(q, st.ghost, .1 + .9 * u, T); quiet = false; q.restore();
        q.globalCompositeOperation = 'destination-in'; const m = q.createLinearGradient(0, 0, W, 0); m.addColorStop(.06, 'rgba(0,0,0,0)'); m.addColorStop(.5, 'rgba(0,0,0,.8)'); m.addColorStop(1, 'rgba(0,0,0,1)'); q.fillStyle = m; q.fillRect(0, 0, W, H); q.globalCompositeOperation = 'source-over';
        g.drawImage(c, W * .3, H * .1, W * .72, H * .8);
      } else {
        const f = x => 448 - 34 * Math.sin(x / 150) - 14 * Math.sin(x / 61 + 1), k = grow(st, u, 0, 2.5), pts = []; for (let x = -10; x <= (W + 20) * k; x += 5) pts.push([x, f(x)]);
        if (pts.length > 1) glow(g, [pts], 'rgba(228,238,178,.75)', 2.4);
      }
      return;
    }
    if (['list', 'compare', 'equation', 'steps'].includes(s.kind)) return;
    // where the label had to go under the heading (a phone), the picture is drawn a little smaller, clear of it
    const k = cl((H - (st.clear || 0)) / (H - 70), .74, 1); g.save(); if (k < 1) { g.translate(W / 2 * (1 - k), H * (1 - k)); g.scale(k, k); } inner(g, st, u, T); g.restore();
  }
  function inner(g, st, u, T) {
    const s = st.s;
    if (s.kind === 'graph') return graph(g, st, u, T);
    if (s.kind === 'series') return series(g, st, u);
    if (s.kind === 'param' || s.kind === 'polar') return curveTrace(g, st, u);
    if (s.kind === 'surface') return paint3(g, st, u, T);
    if (s.kind === 'contour') return paintContour(g, st, u);
    if (s.kind === 'field') return paintField(g, st, u);
    if (s.kind === 'space') return paintSpace(g, st, u, T);
    if (s.kind === 'region') return paintRegion(g, st, u);
  }
  function graph(g, st, u, T) {
    let B = st.B; const nf = st.fns.length, own = nf > 1 && !st.items.some(i => i.k !== 'asymptote'), start = j => own ? when(st, j, nf, 0) : j * .5 / Math.max(3, (st.sc || {}).d || 10), draw = st.fns.map((f, j) => grow(st, u, start(j), 1.7));
    if (st.zoom) {   // zoom towards (a, L): the window shrinks around the point
      const z = seg(u, when(st, 0, 1, 1), 0.92), a = st.zoom.a, L = isFinite(st.zoom.y) ? st.zoom.y : 0, k = lerp(1, 1 / 9, z), v = st.v;
      const cx = lerp((v.x[0] + v.x[1]) / 2, a, z), cy = lerp((v.y[0] + v.y[1]) / 2, L, z), hx = (v.x[1] - v.x[0]) / 2 * k, hy = (v.y[1] - v.y[0]) / 2 * k;
      B = box({ x: [cx - hx, cx + hx], y: [cy - hy, cy + hy] });
    }
    axes(g, B, grow(st, u, 0, .8));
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
    const items = st.items, n = items.length, at = i => when(st, i, n, 1), f0 = st.fns[0];
    // a chord and a tangent at the same point: the chord's far end slides in until the chord is the tangent
    const iS = items.findIndex(i => i.k === 'secant'), iT = items.findIndex(i => i.k === 'tangent'), slide = iS >= 0 && iT > iS && Math.abs(items[iS].a - items[iT].a) < 1e-9 ? items[iS] : null;
    items.forEach((it, i) => {
      const k = grow(st, u, at(i), it.k === 'area' ? 2.4 : 2); if (k <= 0) return;
      if (it.k === 'area') { const xe = lerp(it.a, it.b, k); g.save(); clipBox(g, B); const sh = g.createLinearGradient(0, B.T, 0, B.T + B.Hd); sh.addColorStop(0, 'rgba(232,189,98,.42)'); sh.addColorStop(1, 'rgba(232,189,98,.12)'); g.fillStyle = sh; g.beginPath(); g.moveTo(B.X(it.a), B.Y(0)); for (let q = 0; q <= 160; q++) { const x = lerp(it.a, xe, q / 160), y = f0(x); g.lineTo(B.X(x), B.Y(isFinite(y) ? y : 0)); } g.lineTo(B.X(xe), B.Y(0)); g.closePath(); g.fill(); const ye = f0(xe); if (k < 1 && isFinite(ye)) line(g, B.X(xe), B.Y(0), B.X(xe), B.Y(ye), C.gold2, 2.4); g.restore(); if (k > .06) tag(g, `area ≈ ${fmt(k > .995 ? it.val : simpson(f0, it.a, xe, 80))}`, B.X((it.a + it.b) / 2), B.T + 20, C.gold2, 'center'); }
      if (it.k === 'riemann') {   // a few wide rectangles first, then twice as many, and again, up to the number named
        const t = (u - at(i)) * ((st.sc || {}).d || 10), step = it.lad.length ? Math.min(it.lad.length, Math.floor(Math.max(0, t - 1.6) / .8)) : 0, last = step >= it.lad.length, rs = last ? it.rs : it.lad[step][0], sum = last ? it.sum : it.lad[step][1], m = step ? rs.length : Math.ceil(rs.length * k);
        g.save(); clipBox(g, B); for (let q = 0; q < m; q++) { const [xl, w, h] = rs[q]; if (!isFinite(h)) continue; const X0 = B.X(xl), X1 = B.X(xl + w), Y0 = B.Y(0), Y1 = B.Y(h); g.fillStyle = 'rgba(140,200,255,.22)'; g.fillRect(Math.min(X0, X1), Math.min(Y0, Y1), Math.abs(X1 - X0), Math.abs(Y1 - Y0)); g.strokeStyle = 'rgba(140,200,255,.85)'; g.lineWidth = rs.length > 40 ? .7 : 1.3; g.strokeRect(Math.min(X0, X1), Math.min(Y0, Y1), Math.abs(X1 - X0), Math.abs(Y1 - Y0)); } g.restore();
        if (k > .6) tag(g, `${rs.length} ${it.how} rectangles: sum ≈ ${fmt(sum)}`, B.L + B.Wd - 10, B.T + 54, C.blue, 'right');
      }
    });
    paths.forEach((p, i) => {   // each curve is drawn by a moving pen
      const k = st.zoom && u > .3 ? 1 : draw[i], c = LINE[i % LINE.length]; if (k <= 0) return; g.save(); clipBox(g, B, k); glow(g, p, c, i ? 2.8 : 3.4); g.restore();
      if (k < 1) { const x = B.x0 + (B.x1 - B.x0) * k, y = st.fns[i](x); if (isFinite(y) && y > B.y0 && y < B.y1) { g.save(); g.globalAlpha = .25; dot(g, B.X(x), B.Y(y), 13, c); g.restore(); dot(g, B.X(x), B.Y(y), 5.5, C.ink); } }
    });
    items.forEach((it, i) => {
      const k = grow(st, u, at(i), it.k === 'taylor' ? 3.6 : 1.1); if (k <= 0) return;
      let sec = it; if (it === slide) { const z = seg(u, lerp(at(i), at(iT), .3), at(iT)), b = lerp(it.b, it.a, z * .985); if (u > at(iT) + .06) return; sec = { a: it.a, b, ya: it.ya, yb: f0(b) }; }
      g.save(); clipBox(g, B);
      if (it.k === 'tangent' && isFinite(it.m)) { const L = (B.x1 - B.x0) * 0.6 * k, x1 = it.a - L, x2 = it.a + L; line(g, B.X(x1), B.Y(it.y + it.m * (x1 - it.a)), B.X(x2), B.Y(it.y + it.m * (x2 - it.a)), C.gold2, 2.4); dot(g, B.X(it.a), B.Y(it.y), 6, C.gold2); }
      if (it.k === 'secant') { const xs = [B.x0, B.x1], m = (sec.yb - sec.ya) / (sec.b - sec.a); line(g, B.X(xs[0]), B.Y(sec.ya + m * (xs[0] - sec.a)), B.X(xs[1]), B.Y(sec.ya + m * (xs[1] - sec.a)), C.rose, 2.4, [8, 6]); dot(g, B.X(sec.a), B.Y(sec.ya), 6, C.rose); dot(g, B.X(sec.b), B.Y(sec.yb), 6 * k, C.rose); }
      if (it.k === 'point' && isFinite(it.y)) { const X = B.X(it.a), Y = B.Y(it.y); line(g, X, Y, X, lerp(Y, cl(B.Y(0), B.T, B.T + B.Hd), k), 'rgba(245,220,162,.45)', 1.4, [4, 5]); line(g, X, Y, lerp(X, cl(B.X(0), B.L, B.L + B.Wd), k), Y, 'rgba(245,220,162,.45)', 1.4, [4, 5]); g.globalAlpha = .22; dot(g, X, Y, 14 * k, C.gold2); g.globalAlpha = 1; }
      if (it.k === 'point') dot(g, B.X(it.a), B.Y(it.y), 6.5 * k, C.gold2);
      if (it.k === 'hole') dot(g, B.X(it.a), B.Y(it.y), 7 * k, C.gold2, true);
      if (it.k === 'asymptote' && isFinite(it.v)) { if (it.ax === 'x') line(g, B.X(it.v), B.T, B.X(it.v), B.T + B.Hd * k, C.rose, 2, [7, 7]); else line(g, B.L, B.Y(it.v), B.L + B.Wd * k, B.Y(it.v), C.rose, 2, [7, 7]); }
      if (it.k === 'limit') { const w = (B.x1 - B.x0) * 0.42 * (1 - seg(u, at(i), 0.92)) + (B.x1 - B.x0) * 0.04; [-1, 1].forEach(sg => { const x = it.a + sg * w, y = f0(x); if (isFinite(y)) dot(g, B.X(x), B.Y(y), 5.5, sg < 0 ? C.blue : C.green); }); if (isFinite(it.y)) line(g, B.L, B.Y(it.y), B.L + B.Wd, B.Y(it.y), 'rgba(246,220,160,.35)', 1.2, [4, 6]); }
      if (it.k === 'taylor' && it.c.length) {   // degree 0 up to n, one step at a time
        const deg = Math.min(it.n, Math.floor(k * (it.n + 1) - 1e-9)), P = x => { let s = 0, p = 1; for (let j = 0; j <= deg; j++) { s += (it.c[j] || 0) * p; p *= x - it.a; } return s; };
        stroke(g, plot(P, B, 360), C.blue, 2.6); g.restore(); g.save(); tag(g, `Taylor polynomial, degree ${deg}`, B.L + B.Wd - 10, B.T + 18, C.blue, 'right');
      }
      g.restore();
      if (k > .95) {
        if (it.k === 'tangent' && isFinite(it.m)) tag(g, `slope = ${fmt(Math.abs(it.m) < .01 ? 0 : it.m)}`, B.X(it.a) + 14, B.Y(it.y) + (st.items.some(o => o.k === 'point' && o.a === it.a) ? 28 : -26), C.gold2);
        if (it.k === 'secant') tag(g, `slope = ${fmt((sec.yb - sec.ya) / (sec.b - sec.a))}`, B.X(sec.b) + 14, B.Y(sec.yb) + 28, C.rose);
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
    const B = st.B, k = seg(u, 0.02, 0.8), polar = st.s.kind === 'polar';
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
    const s = st.s, f = mexpr(s.fn, ['x', 'y']), [x0, x1] = s.x || [-2, 2], [y0, y1] = s.y || [-2, 2], N = 32, Z = [];
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const v = f ? f(x0 + (x1 - x0) * i / N, y0 + (y1 - y0) * j / N) : NaN; Z.push(isFinite(v) ? v : NaN); }
    const fin = Z.filter(isFinite).sort((a, b) => a - b); let lo = s.z ? s.z[0] : fin[Math.floor(fin.length * .01)] || -1, hi = s.z ? s.z[1] : fin[Math.ceil(fin.length * .99) - 1] || 1; if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
    const nz = z => -0.62 + 1.24 * (cl(z, lo, hi) - lo) / (hi - lo), nx = x => -1 + 2 * (x - x0) / (x1 - x0), ny = y => -1 + 2 * (y - y0) / (y1 - y0);
    const d = (a, b, k) => { const h = 1e-4 * Math.max(1, Math.abs(k ? b : a)); return k ? (f(a, b + h) - f(a, b - h)) / (2 * h) : (f(a + h, b) - f(a - h, b)) / (2 * h); };
    Object.assign(st, { f, N, Z, lo, hi, nz, nx, ny, x0, x1, y0, y1, d, tex: 'z = ' + texOf(s.fn, ['x', 'y']) });
    st.items = showList(s).map(t => { const w = words3(t), a = num(w[1]), b = num(w[2]); if (w[0] === 'slice') { const m = /^([xy])\s*=\s*(.+)$/.exec(w.slice(1).join('')); return m ? { k: 'slice', ax: m[1], v: num(m[2]) } : null; } return { k: w[0], a, b }; }).filter(Boolean);
  }
  function paint3(g, st, u, T) {
    const P = view3(T, 184), grown = seg(u, 0, .2), { N, Z, nz } = st, z0 = -0.74, q = [];
    floor3(g, P, z0);
    if (st.items.some(i => i.k === 'contours')) {   // the level curves, drawn on the floor
      const k = seg(u, .3, .6); g.save(); g.globalAlpha = .8 * k; g.strokeStyle = C.lime; g.lineWidth = 1.3; g.beginPath();
      for (let L = 1; L <= 8; L++) march(Z, N, N, st.lo + (st.hi - st.lo) * L / 9).forEach(([p, r]) => { const A = P([-1 + 2 * p[0] / N, -1 + 2 * p[1] / N, z0]), B = P([-1 + 2 * r[0] / N, -1 + 2 * r[1] / N, z0]); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); });
      g.stroke(); g.restore();
    }
    const V = (i, j) => { const z = Z[j * (N + 1) + i]; return isFinite(z) ? [-1 + 2 * i / N, -1 + 2 * j / N, z0 + (nz(z) - z0) * grown] : null; };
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
      const k = Math.min(1, seg(u, Math.max(.2, when(st, i, st.items.length, 1)), Math.max(.2, when(st, i, st.items.length, 1)) + .14)); if (k <= 0 || grown < 1) return;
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
      const a0 = Math.max(.3, when(st, i, st.items.length, 1)), k = seg(u, a0, a0 + .13); if (k <= 0) return;
      if (it.k === 'constraint') { g.save(); g.globalAlpha = k; g.strokeStyle = C.gold2; g.lineWidth = 3.4; g.beginPath(); march(it.Z, nx, ny, 0).forEach(([p, q]) => { const A = map(p), Bq = map(q); g.moveTo(A[0], A[1]); g.lineTo(Bq[0], Bq[1]); }); g.stroke(); g.restore(); }
      if (it.k === 'gradients') { g.save(); g.globalAlpha = .85 * k; for (let a = 0; a < 13; a++) for (let b = 0; b < 7; b++) { const x = B.x0 + (B.x1 - B.x0) * (a + .5) / 13, y = B.y0 + (B.y1 - B.y0) * (b + .5) / 7, fx = st.d(x, y, 0), fy = st.d(x, y, 1), m = Math.hypot(fx, fy); if (!isFinite(m) || m < 1e-9) continue; const X = B.X(x), Y = B.Y(y), sx = B.Wd / (B.x1 - B.x0), sy = B.Hd / (B.y1 - B.y0), dx = fx * sx, dy = -fy * sy, dm = Math.hypot(dx, dy); arrow2(g, X, Y, X + dx / dm * 22, Y + dy / dm * 22, C.gold, 1.6, 6); } g.restore(); }
      if (it.k === 'point' || it.k === 'gradient') { dot(g, B.X(it.a), B.Y(it.b), 6 * k, C.gold2); if (k > .95 && it.k === 'point') tag(g, `f = ${fmt(st.f(it.a, it.b))}`, B.X(it.a) + 12, B.Y(it.b) - 22, C.gold2); }
      if (it.k === 'gradient') { const fx = st.d(it.a, it.b, 0), fy = st.d(it.a, it.b, 1), sx = B.Wd / (B.x1 - B.x0), sy = B.Hd / (B.y1 - B.y0), dx = fx * sx, dy = -fy * sy, dm = Math.hypot(dx, dy) || 1, L = 90 * k; arrow2(g, B.X(it.a), B.Y(it.b), B.X(it.a) + dx / dm * L, B.Y(it.b) + dy / dm * L, C.gold, 3.2, 12); if (k > .95) tag(g, `∇f = (${fmt(fx)}, ${fmt(fy)})`, B.X(it.a) + dx / dm * L + 10, B.Y(it.b) + dy / dm * L - 16, C.gold2); }
    });
  }
  function buildField(st) {
    const s = st.s, p = mexpr(s.p, ['x', 'y']), q = mexpr(s.q, ['x', 'y']); st.p = p; st.q = q; { const b = box({ x: s.x || [-3, 3], y: s.y || [-2, 2] }), ux = (b.x1 - b.x0) / b.Wd, uy = (b.y1 - b.y0) / b.Hd, m = Math.max(ux, uy), cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2; st.B = box({ x: [cx - m * b.Wd / 2, cx + m * b.Wd / 2], y: [cy - m * b.Hd / 2, cy + m * b.Hd / 2] }); }   // equal scales, so that a circle looks like one
    const F = (x, y) => [p ? p(x, y) : NaN, q ? q(x, y) : NaN]; st.F = F; let mx = 0;
    st.arrows = []; for (let a = 0; a < 18; a++) for (let b = 0; b < 10; b++) { const x = st.B.x0 + (st.B.x1 - st.B.x0) * (a + .5) / 18, y = st.B.y0 + (st.B.y1 - st.B.y0) * (b + .5) / 10, v = F(x, y), m = Math.hypot(v[0], v[1]); if (isFinite(m)) { mx = Math.max(mx, m); st.arrows.push([x, y, v, m]); } }
    st.mx = mx || 1; st.items = [];
    showList(s).forEach(t => {
      if (t === 'flow') {   // particles carried along the field, worked out once so that any moment can be drawn
        const r = (k => () => { k = (k * 16807) % 2147483647; return k / 2147483647; })(7), paths = [], span = Math.max(st.B.x1 - st.B.x0, st.B.y1 - st.B.y0), dt = span / 900 / (st.mx || 1) * 6;
        for (let k = 0; k < 70; k++) { let x = st.B.x0 + (st.B.x1 - st.B.x0) * r(), y = st.B.y0 + (st.B.y1 - st.B.y0) * r(); const pts = []; for (let n = 0; n < 160; n++) { if (n > 9 && (x < st.B.x0 || x > st.B.x1 || y < st.B.y0 || y > st.B.y1)) break; pts.push([x, y]); const v1 = F(x, y), v2 = F(x + v1[0] * dt / 2, y + v1[1] * dt / 2); if (!isFinite(v2[0]) || !isFinite(v2[1]) || Math.hypot(v2[0], v2[1]) * dt > span / 30) break; x += v2[0] * dt; y += v2[1] * dt; } pts.off = Math.floor(r() * pts.length); paths.push(pts); }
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
      const a0 = Math.max(.25, when(st, i, st.items.length, 1)), a = seg(u, a0, Math.max(a0 + .3, .92)); if (a <= 0) return;
      if (it.k === 'flow') { g.save(); clipBox(g, B); const n = Math.floor(a * 159); it.paths.forEach(pts => { const m = (n + pts.off) % pts.length, fade = cl(Math.min(m / 8, (pts.length - 1 - m) / 8)); g.globalAlpha = fade; g.strokeStyle = 'rgba(245,220,162,.5)'; g.lineWidth = 1.6; g.beginPath(); for (let j = Math.max(0, m - 10); j <= m; j++) { const X = B.X(pts[j][0]), Y = B.Y(pts[j][1]); if (j > Math.max(0, m - 10)) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); const e = pts[m]; dot(g, B.X(e[0]), B.Y(e[1]), 3.2, C.gold2); }); g.restore(); }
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
    const P = view3(T, 184), k = seg(u, .02, .55), cube = [-1, 1];
    g.save(); g.strokeStyle = C.grid; g.lineWidth = 1; g.beginPath();
    cube.forEach(a => cube.forEach(b => { [[[a, b, -.8], [a, b, .8]], [[a, -1, b * .8], [a, 1, b * .8]], [[-1, a, b * .8], [1, a, b * .8]]].forEach(([p, q]) => { const A = P(p), Bq = P(q); g.moveTo(A[0], A[1]); g.lineTo(Bq[0], Bq[1]); }); }));
    g.stroke(); g.restore(); floor3(g, P, -0.8);
    const m = Math.floor(500 * k); let prev = null;
    for (let n = 0; n <= m; n++) { const p = st.pts[n]; if (!p) { prev = null; continue; } const S = P(st.N3(p)); if (prev) { const al = cl(.55 - (S[2] + prev[2]) * .25, .25, 1); line(g, prev[0], prev[1], S[0], S[1], `rgba(228,238,178,${al.toFixed(2)})`, 3); } prev = S; }
    if (prev) dot(g, prev[0], prev[1], 6, C.gold2);
    st.items.forEach((it, i) => {
      const a0 = Math.max(.45, when(st, i, st.items.length, 1)), a = seg(u, a0, a0 + .12); if (a <= 0) return; const p = st.N3(st.R(it.t)), O = P(p), tip = v => P([p[0] + v[0] * .5 * a, p[1] + v[1] * .5 * a, p[2] + v[2] * .4 * a]);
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
      const R = { l: 60, r: 60, t: 76, b: 40 }, aw = W - R.l - R.r, ah = H - R.t - R.b, x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), sc = Math.max((x1 - x0) * 1.2 / aw, (y1 - y0) * 1.2 / ah, 1e-6), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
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

  /* ---------- the player: the video lessons', with a film's scenes in it ---------- */
  // the same preparation is used by the recording script, so a recording always matches its film (its sig) or is not used
  const lesson = f => BVLCore.prepare({ title: f.title, bare: 1, chapters: [{ t: f.title, s: f.scenes.map(s => s.k ? s : { k: 'film', f: s, film: f, n: s.say || '' }) }] });
  function mount(root, f) {
    if (!f || !f.scenes || !f.scenes.length || !window.BVL) { root.remove(); return () => { }; }
    let p = null, gone = false; root.className = 'film-host'; root.innerHTML = '<div class="film film-wait" aria-busy="true"></div>';
    BVL.audio('film-' + f.lecture, lesson(f), `audio/films/${f.lecture}.json`, `audio/films2/${f.lecture}.mp3`).then(v => {
      if (gone) return; p = BVL._player(root, v, 'film-' + f.lecture, { local: true, poster: true, film: true });
      root.firstChild.insertAdjacentHTML('afterbegin', `<div class="film-head"><span class="film-tag">Film</span><h3>${inl(f.title)}</h3></div>`);
    });
    return () => { gone = true; if (p) p.stop(); };
  }
  window.Films = { load, mount, lesson, build, overlay, live, KINDS, kind: (name, k) => { MORE[name] = k; }, paint: (g, st, u, T, ts) => { TS = ts || 1; quiet = false; paint(g, st, u, T); }, kit: { C, W, H, box, axes, plot, stroke, glow, line, dot, tag, txt, arrow: arrow2, when, grow, seg, ease, lerp, fmt, view3, floor3, ramp }, all: () => FILMS.slice(), has: id => !!BYL[id], of: id => BYL[id] || [], get count() { return FILMS.length; }, inCourse: S => FILMS.filter(f => S.all.some(L => L.id === f.lecture)).length };
})();
