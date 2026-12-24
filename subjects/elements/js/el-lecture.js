/* Elements — the lecture engine. A lecture is chapters → scenes → beats, drawn live on a black board in soft chalk
   colours (no glows: every colour and shadow a lecture draws passes through chalk() below).
   A beat is a sentence of narration (spoken by the browser's voice and shown as a caption), a number (a silent
   pause, in seconds) or [sentence, extra seconds]. A beat lasts as long as its words take to say; if the voice
   runs longer, the staged drawing holds while the ambient motion carries on.
   Scene: { say: [beats], draw(g, S), tex: [[beat, TeX, x%, y%, {size, until, cls}]], ask: {q, a} }.
   S = { t: staged time, w: wall time, b: current beat, B: beat starts, at(k, d, delay) → 0..1, T: scene length }.
   Formulae rebuild themselves: a formula placed under another at the same x (a derivation) is built from the
   glyphs of the line above, which fly into place; {id: 'k'} makes a formula replace the earlier one with that id. */
/*
   EL.lec.def(spec) registers a lecture; EL.lec.mount(host, id) builds its player. */
(function () {
  const EL = (window.EL = window.EL || {});
  const LEC = (EL.lec = EL.lec || {});
  LEC.all = LEC.all || {};
  LEC.def = (spec) => { LEC.all[spec.id] = spec; spec.plan = plan(spec); };
  const WPS = 2.5, MIN = 2.2, GAP = 0.6;
  const words = (s) => String(s).trim().split(/\s+/).length;

  function plan(spec) {
    const scenes = [], chapters = []; let G0 = 0;
    spec.chapters.forEach(([title, list], ci) => {
      chapters.push({ title, g0: G0, i: ci });
      list.forEach((sc, si) => {
        const chStart = si === 0 && ci > 0;
        const B = [], D = [], txt = []; let t = chStart ? 3.1 : 0.4;
        sc.say.forEach((b) => {
          let s = '', d;
          if (typeof b === 'number') d = b;
          else if (Array.isArray(b)) { s = b[0]; d = Math.max(MIN, words(s) / WPS) + GAP + b[1]; }
          else { s = b; d = Math.max(MIN, words(s) / WPS) + GAP; }
          B.push(t); D.push(d); txt.push(s); t += d;
        });
        const T = t + 0.6;
        scenes.push({ sc, B, D, txt, T, g0: G0, ch: ci, chStart, title });
        G0 += T;
      });
    });
    return { scenes, chapters, total: G0 };
  }
  LEC.length = (id) => (LEC.all[id] ? LEC.all[id].plan.total : 0);
  /* every beat's sentence in playing order ('' for a silent beat), and a check on them: a recording made from other
     sentences (sig differs) is not used. The same code makes the recordings (.elements-narration/). */
  LEC.beats = (spec) => [].concat(...spec.plan.scenes.map((s) => s.txt));
  LEC.sig = (beats) => { let h = 0x811c9dc5; const t = beats.join('\n'); for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16).padStart(8, '0') + '-' + beats.length; };

  /* ---------- the board: drawing helpers in a 1600 × 900 space ---------- */
  /* chalk on a black board: blue, gold, cyan and pink stay apart for colour-blind students too (OKLab ΔE ≥ 15 for
     every pair, normal and simulated protan/deutan vision); green, used rarely, is labelled wherever it appears */
  const COL = (LEC.COL = { bg: '#000000', grid: 'rgba(230,234,239,.06)', grid2: 'rgba(230,234,239,.11)', ink: '#e6eaef', dim: 'rgba(230,234,239,.55)', blue: '#5e8ef0', cyan: '#70c6f4', gold: '#f0c650', pink: '#e3688c', green: '#5ccf8f' });
  /* the lectures were first written for a black board with bright colours; chalk() turns each of those colours into
     its chalk on the way to the canvas, and turns glows down to a soft edge */
  const CHALK = { '41,151,255': '94,142,240', '90,169,255': '94,142,240', '120,170,255': '94,142,240', '100,210,255': '112,198,244', '124,231,255': '112,198,244',
    '255,214,10': '240,198,80', '255,210,122': '236,204,140', '255,55,95': '227,104,140', '48,209,88': '92,207,143',
    '245,245,247': '230,234,239', '255,255,255': '230,234,239' };
  const soft = new Map();
  function toChalk(v) {
    if (typeof v !== 'string') return v;
    let o = soft.get(v); if (o) return o;
    const t = v.trim().toLowerCase(); let rgb = null, a = 1, m;
    if ((m = t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/))) { const h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1]; rgb = [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)).join(','); }
    else if ((m = t.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/))) { rgb = [m[1], m[2], m[3]].join(','); if (m[4] != null) a = +m[4]; }
    o = rgb && CHALK[rgb] ? `rgba(${CHALK[rgb]},${a})` : v;
    if (soft.size < 4000) soft.set(v, o);
    return o;
  }
  function chalk(ctx) {
    if (ctx.__chalk) return ctx; ctx.__chalk = true;
    const P = Object.getPrototypeOf(ctx);
    ['fillStyle', 'strokeStyle', 'shadowColor'].forEach((k) => { const d = Object.getOwnPropertyDescriptor(P, k); if (d) Object.defineProperty(ctx, k, { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, toChalk(v)); } }); });
    const sb = Object.getOwnPropertyDescriptor(P, 'shadowBlur');
    if (sb) Object.defineProperty(ctx, 'shadowBlur', { configurable: true, get() { return sb.get.call(this); }, set(v) { sb.set.call(this, Math.min(4, (+v || 0) * 0.25)); } });
    ['createLinearGradient', 'createRadialGradient', 'createConicGradient'].forEach((k) => {
      if (!P[k]) return; const f = P[k];
      ctx[k] = function () { const gr = f.apply(this, arguments), add = gr.addColorStop; gr.addColorStop = (at, c) => add.call(gr, at, toChalk(c)); return gr; };
    });
    return ctx;
  }
  const SANS = '-apple-system, "SF Pro Display", InterVariable, system-ui, sans-serif', MATH = 'KaTeX_Math, "Times New Roman", serif', MAIN = 'KaTeX_Main, "Times New Roman", serif';
  function board(ctx) {
    chalk(ctx);
    const g = { ctx, W: 1600, H: 900, C: COL };
    let vign = null, dots = null;
    /* black, a faint grain of chalk dust, and darker edges */
    g.clear = () => {
      ctx.fillStyle = COL.bg; ctx.fillRect(-200, -200, 2000, 1300);
      if (!vign) {
        vign = ctx.createRadialGradient(800, 450, 420, 800, 450, 1000); vign.addColorStop(0, 'rgba(0,0,0,0)'); vign.addColorStop(1, 'rgba(0,0,0,.5)');
        const c = document.createElement('canvas'); c.width = c.height = 40; const x = c.getContext('2d'); x.fillStyle = 'rgba(230,234,239,.05)'; x.beginPath(); x.arc(20, 20, 1.1, 0, 7); x.fill(); dots = ctx.createPattern(c, 'repeat');
      }
      ctx.fillStyle = dots; ctx.fillRect(-200, -200, 2000, 1300);
      ctx.fillStyle = vign; ctx.fillRect(-200, -200, 2000, 1300);
    };
    /* the chalk's tip on a line still being drawn */
    g.tip = (x, y, col = COL.ink) => { ctx.save(); ctx.fillStyle = COL.ink; ctx.globalAlpha *= 0.9; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); ctx.globalAlpha *= 0.3; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); ctx.restore(); };
    /* a coordinate view: maths box [x0,x1]×[y0,y1] drawn into the pixel box [px,py,pw,ph] */
    g.view = (x0, x1, y0, y1, px = 160, py = 90, pw = 1280, ph = 720) => {
      const v = { x0, x1, y0, y1, px, py, pw, ph };
      v.X = (x) => px + ((x - x0) / (x1 - x0)) * pw;
      v.Y = (y) => py + ph - ((y - y0) / (y1 - y0)) * ph;
      return v;
    };
    g.alpha = (a, fn) => { ctx.save(); ctx.globalAlpha *= EL.clamp(a, 0, 1); fn(); ctx.restore(); };
    g.line = (x1, y1, x2, y2, col = COL.ink, w = 3, p = 1, dash) => {
      if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + (x2 - x1) * p, y1 + (y2 - y1) * p); ctx.stroke(); ctx.restore();
      if (p < 0.995 && !dash) g.tip(x1 + (x2 - x1) * p, y1 + (y2 - y1) * p, col);
    };
    g.arrow = (x1, y1, x2, y2, col = COL.ink, w = 3, p = 1) => {
      if (p <= 0) return; const ex = x1 + (x2 - x1) * p, ey = y1 + (y2 - y1) * p, a = Math.atan2(ey - y1, ex - x1), h = 16 + w * 2;
      g.line(x1, y1, ex, ey, col, w);
      ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - h * Math.cos(a - 0.4), ey - h * Math.sin(a - 0.4)); ctx.lineTo(ex - h * Math.cos(a + 0.4), ey - h * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); ctx.restore();
    };
    g.dot = (x, y, r = 8, col = COL.gold, glow = true) => {
      ctx.save(); if (glow) { ctx.shadowColor = col; ctx.shadowBlur = 18; } ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
    };
    g.circle = (x, y, r, col = COL.ink, w = 3, p = 1, a0 = -Math.PI / 2) => {
      if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, r, a0, a0 + p * Math.PI * 2); ctx.stroke(); ctx.restore();
      if (p < 0.995) g.tip(x + r * Math.cos(a0 + p * Math.PI * 2), y + r * Math.sin(a0 + p * Math.PI * 2), col);
    };
    g.text = (s, x, y, o = {}) => {
      ctx.save(); ctx.fillStyle = o.col || COL.ink; ctx.globalAlpha *= o.a == null ? 1 : EL.clamp(o.a, 0, 1);
      ctx.font = `${o.italic && o.sans ? 'italic ' : ''}${o.weight || 400} ${o.size || 34}px ${o.sans ? SANS : o.italic ? MATH : MAIN}`;
      ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle'; ctx.fillText(s, x, y); ctx.restore();
    };
    g.rect = (x, y, w, h, col, fill) => { ctx.save(); if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); } if (col) { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); } ctx.restore(); };
    g.axes = (v, o = {}) => {
      const a = o.a == null ? 1 : o.a; if (a <= 0) return;
      g.alpha(a, () => {
        const yx = EL.clamp(0, v.y0, v.y1), xy = EL.clamp(0, v.x0, v.x1);
        g.arrow(v.px - 10, v.Y(yx), v.px + v.pw + 30, v.Y(yx), COL.dim, 2.5);
        g.arrow(v.X(xy), v.py + v.ph + 10, v.X(xy), v.py - 30, COL.dim, 2.5);
        g.text(o.xl || 'x', v.px + v.pw + 46, v.Y(yx), { italic: true, col: COL.dim, size: 32 });
        g.text(o.yl || 'y', v.X(xy), v.py - 50, { italic: true, col: COL.dim, size: 32 });
        if (o.ticks !== false) {
          const sx = o.sx || 1, sy = o.sy || 1;
          for (let x = Math.ceil(v.x0 / sx) * sx; x <= v.x1; x += sx) if (Math.abs(x) > 1e-9) { g.line(v.X(x), v.Y(yx) - 7, v.X(x), v.Y(yx) + 7, COL.dim, 2); if (o.nums !== false) g.text(String(+x.toFixed(3)), v.X(x), v.Y(yx) + 30, { size: 22, col: COL.dim, sans: true }); }
          for (let y = Math.ceil(v.y0 / sy) * sy; y <= v.y1; y += sy) if (Math.abs(y) > 1e-9) { g.line(v.X(xy) - 7, v.Y(y), v.X(xy) + 7, v.Y(y), COL.dim, 2); if (o.nums !== false) g.text(String(+y.toFixed(3)), v.X(xy) - 26, v.Y(y), { size: 22, col: COL.dim, sans: true, align: 'right' }); }
        }
      });
    };
    /* draw y = f(x) from x = a to b, revealed up to fraction p */
    g.plot = (v, f, a, b, p = 1, col = COL.blue, w = 4.5, glow = true) => {
      if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      if (glow) { ctx.shadowColor = col; ctx.shadowBlur = 14; }
      ctx.beginPath(); const n = 240, e = a + (b - a) * EL.clamp(p, 0, 1); let pen = false;
      ctx.rect(v.px - 40, v.py - 40, v.pw + 80, v.ph + 80); ctx.clip(); ctx.beginPath();
      let lastY = 0; for (let k = 0; k <= n; k++) { const x = a + ((e - a) * k) / n, y = f(x); if (!isFinite(y)) { pen = false; continue; } const X = v.X(x), Y = v.Y(y); if (Y < -2000 || Y > 3000) { pen = false; continue; } if (pen && Math.abs(Y - lastY) > v.ph * 0.9) pen = false; lastY = Y; pen ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); pen = true; }
      ctx.stroke(); ctx.restore();
      if (p < 0.995) { const y = f(e); if (isFinite(y) && v.Y(y) > v.py - 40 && v.Y(y) < v.py + v.ph + 40) g.tip(v.X(e), v.Y(y), col); }
    };
    g.curve = (pts, col = COL.blue, w = 4, p = 1) => { /* polyline of pixel points */
      if (p <= 0 || pts.length < 2) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 12;
      ctx.beginPath(); const n = Math.max(2, Math.floor(pts.length * EL.clamp(p, 0, 1))); ctx.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < n; k++) ctx.lineTo(pts[k][0], pts[k][1]); ctx.stroke(); ctx.restore();
      if (p < 0.995) g.tip(pts[n - 1][0], pts[n - 1][1], col);
    };
    /* text revealed from left to right, as if written */
    g.write = (s, x, y, o = {}, p = 1) => {
      if (p <= 0) return; ctx.save(); ctx.font = `${o.italic && o.sans ? 'italic ' : ''}${o.weight || 400} ${o.size || 34}px ${o.sans ? SANS : o.italic ? MATH : MAIN}`;
      const w = ctx.measureText(s).width, left = (o.align || 'center') === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x, h = (o.size || 34) * 1.6;
      ctx.beginPath(); ctx.rect(left - 20, y - h / 2, (w + 40) * EL.clamp(p, 0, 1), h); ctx.clip(); g.text(s, x, y, o); ctx.restore();
      if (p < 0.995) g.tip(left - 20 + (w + 40) * p, y, o.col || COL.cyan);
    };
    g.fillUnder = (v, f, a, b, col = 'rgba(90,169,255,.22)', base = 0) => {
      ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(v.X(a), v.Y(base));
      for (let k = 0; k <= 120; k++) { const x = a + ((b - a) * k) / 120; ctx.lineTo(v.X(x), v.Y(f(x))); }
      ctx.lineTo(v.X(b), v.Y(base)); ctx.closePath(); ctx.fill(); ctx.restore();
    };
    g.poly = (pts, col, fill, w = 3) => { ctx.save(); ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (col) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); } ctx.restore(); };
    return g;
  }
  LEC.board = board;

  /* the opening card of a lecture: Euclid's first construction behind the title */
  LEC.title = function (g, S, title, sub, by) {
    const A = [560, 600], B = [1040, 600], r = 480, Cp = [800, 600 - r * Math.sqrt(3) / 2];
    g.alpha(0.5, () => {
      g.line(A[0], A[1], B[0], B[1], COL.gold, 3, S.at(0, 1.1));
      g.circle(A[0], A[1], r, 'rgba(124,231,255,.55)', 2, S.at(0, 2.2, 0.5), 0);
      g.circle(B[0], B[1], r, 'rgba(124,231,255,.55)', 2, S.at(0, 2.2, 0.9), Math.PI);
      g.line(A[0], A[1], Cp[0], Cp[1], COL.gold, 2.5, S.at(0, 1, 2.8)); g.line(B[0], B[1], Cp[0], Cp[1], COL.gold, 2.5, S.at(0, 1, 3.1));
      [A, B].forEach((P) => S.at(0, 0.4) > 0 && g.dot(P[0], P[1], 7, COL.gold)); if (S.at(0, 0.4, 3.4) > 0) g.dot(Cp[0], Cp[1], 7, COL.gold);
    });
    g.write(title, 800, 404, { size: 104, weight: 700, sans: true }, S.at(0, 1.6, 0.6));
    g.text(sub, 800, 494, { size: 30, sans: true, weight: 500, col: COL.cyan, a: S.at(0, 1, 1.8) });
    if (by) g.text(by, 800, 548, { size: 26, sans: true, col: COL.dim, a: S.at(0, 1, 2.3) });
  };
  function chapterCard(g, s, t, n) {
    const a = t < 2.5 ? 1 : 1 - EL.ease((t - 2.5) / 0.6);
    if (a <= 0) return;
    g.alpha(a, () => {
      g.ctx.fillStyle = 'rgba(0,0,0,.94)'; g.ctx.fillRect(-200, -200, 2000, 1300);
      g.text('Chapter ' + n, 800, 340, { size: 30, sans: true, weight: 500, col: COL.cyan, a: EL.ease(t / 0.6) });
      g.write(s.title, 800, 432, { size: 84, weight: 700, sans: true }, EL.ease((t - 0.2) / 1.1));
      const p = EL.ease((t - 0.5) / 1.2), half = 300 * p;
      g.line(800 - half, 520, 800 + half, 520, COL.gold, 3);
      if (p > 0.98) { [500, 1100].forEach((x, k) => g.circle(x, 520, 26, 'rgba(255,210,122,.7)', 2, EL.ease((t - 1.6) / 0.6), k ? Math.PI : 0)); }
    });
  }

  /* ---------- formulae that rebuild themselves: matching glyphs fly from one formula into the next ---------- */
  const leaves = (el) => Array.from(el.querySelectorAll('.katex-html span')).filter((n) => !n.children.length && n.textContent.trim());
  const prepTex = (el) => leaves(el).forEach((n) => { n.style.display = 'inline-block'; });
  function morph(from, to, supersede) {
    if (!from || !to || typeof to.animate !== 'function') return false;
    const A = leaves(from).map((n) => ({ n, r: n.getBoundingClientRect(), t: n.textContent, used: false })), Bn = leaves(to);
    if (!A.length || !Bn.length) return false;
    const pairs = Bn.map((n, i) => { let best = null, bd = 9; A.forEach((a, j) => { if (a.used || a.t !== n.textContent) return; const d = Math.abs(j / A.length - i / Bn.length); if (d < bd) { bd = d; best = a; } }); if (best) best.used = true; return best; });
    if (pairs.filter(Boolean).length < Bn.length * 0.4) { A.forEach((a) => (a.used = false)); return false; }
    to.classList.add('morph-in');
    Bn.forEach((n, i) => {
      const a = pairs[i], r = n.getBoundingClientRect();
      if (a && r.width) {
        const dx = a.r.left + a.r.width / 2 - (r.left + r.width / 2), dy = a.r.top + a.r.height / 2 - (r.top + r.height / 2), sc = a.r.height / Math.max(1, r.height);
        n.animate([{ transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${sc.toFixed(3)})` }, { transform: 'none' }], { duration: 1000, delay: Math.min(i, 30) * 14, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' });
        if (supersede) a.n.style.visibility = 'hidden';
      } else n.animate([{ opacity: 0, transform: 'translateY(.25em)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 620, easing: 'ease-out', fill: 'backwards' });
    });
    to.querySelectorAll('.frac-line, svg, .rule').forEach((n) => n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 520, fill: 'backwards' }));
    if (supersede) from.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' });
    return true;
  }

  /* ---------- a moving preview of a lecture (the scene marked thumb: true), drawn without its formulae ---------- */
  LEC.thumb = function (canvas, id) {
    const spec = LEC.all[id]; if (!spec) return null;
    const P = spec.plan, s = P.scenes.find((x) => x.sc.thumb) || P.scenes[1], b0 = s.sc.thumb && s.sc.thumb.b != null ? s.sc.thumb.b : 0, len = (s.sc.thumb && s.sc.thumb.len) || 8;
    const ctx = canvas.getContext('2d'), g = board(ctx); let w = 0;
    return {
      frame(sec) {
        const r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
        if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
        ctx.setTransform(W / 1600, 0, 0, H / 900, 0, 0); w = sec;
        const t = s.B[Math.min(b0, s.B.length - 1)] + (sec % (len + 1.5));
        const S = { t: Math.min(t, s.T), w: sec, b: 0, B: s.B, D: s.D, T: s.T, at: (k, d = 1, delay = 0) => (k >= s.B.length ? 0 : EL.ease((Math.min(t, s.T) - s.B[k] - delay) / d)), since: (k) => Math.min(t, s.T) - s.B[k] };
        for (let k = 0; k < s.B.length; k++) if (S.t >= s.B[k]) S.b = k;
        g.clear(); try { s.sc.draw(g, S); } catch (e) {}
      },
      /* the scene at a fraction f (0..1) of the way from its preview beat to its end */
      at(f, wallSec) {
        const r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
        if (!W || !H) return;
        if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
        ctx.setTransform(W / 1600, 0, 0, H / 900, 0, 0);
        const t0 = s.B[Math.min(b0, s.B.length - 1)], t = t0 + (s.T - 0.6 - t0) * EL.clamp(f, 0, 1);
        const S = { t, w: wallSec || 0, b: 0, B: s.B, D: s.D, T: s.T, at: (k, d = 1, delay = 0) => (k >= s.B.length ? 0 : EL.ease((t - s.B[k] - delay) / d)), since: (k) => t - s.B[k] };
        for (let k = 0; k < s.B.length; k++) if (t >= s.B[k]) S.b = k;
        g.clear(); try { s.sc.draw(g, S); } catch (e) {}
      }
    };
  };

  /* ---------- the player ---------- */
  const fmt = (s) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  LEC.mount = function (host, id, opts = {}) {
    const spec = LEC.all[id]; if (!spec) { host.innerHTML = '<p class="muted">This lecture is not ready yet.</p>'; return null; }
    const P = spec.plan;
    host.innerHTML = `
      <div class="lx" tabindex="-1">
        <div class="lx-stage"><canvas class="lx-cv" aria-label="Lecture board: ${EL.esc(spec.title)}"></canvas><div class="lx-tex" aria-hidden="true"></div>
          <div class="lx-ask" hidden><p class="lx-ask-h">Try it first</p><div class="lx-ask-q"></div><div class="lx-ask-a" hidden></div><div class="lx-ask-b"><button type="button" class="btn ghost lx-reveal">Show the answer</button><button type="button" class="btn primary lx-cont">Continue</button></div></div>
          <div class="lx-bar lx-ctrl">
          <button type="button" class="lx-play" aria-label="Play"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5.5v13l10.5-6.5z" fill="currentColor"/><g class="i-pause" fill="currentColor"><rect x="6.5" y="5.5" width="4" height="13" rx="1"/><rect x="13.5" y="5.5" width="4" height="13" rx="1"/></g></svg></button>
          <span class="lx-time">0:00 / ${fmt(P.total)}</span>
          <div class="lx-scrub"><input type="range" min="0" max="${P.total.toFixed(1)}" step="0.1" value="0" aria-label="Position in the lecture"><div class="lx-ticks">${P.chapters.map((c) => `<i style="left:${((c.g0 / P.total) * 100).toFixed(2)}%"></i>`).join('')}</div></div>
          <button type="button" class="lx-voice" aria-pressed="true" title="Narration voice on or off">Voice</button>
          <select class="lx-rate" aria-label="Speed"><option value="0.9">0.9×</option><option value="1" selected>1×</option><option value="1.15">1.15×</option><option value="1.3">1.3×</option></select>
          <button type="button" class="lx-full" aria-label="Full screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
          </div>
          <button type="button" class="lx-big" aria-label="Play the lecture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg><span>Play · ${Math.round(P.total / 60)} min</span></button>
        </div>
        <p class="lx-cap" aria-live="polite"></p>
        <ol class="lx-chs">${P.chapters.map((c) => `<li><button type="button" data-g="${c.g0}"><span>${EL.esc(c.title)}</span><small>${fmt(c.g0)}</small></button></li>`).join('')}</ol>
      </div>`;
    const $ = (s) => host.querySelector(s);
    const cv = $('.lx-cv'), stage = $('.lx-stage'), texL = $('.lx-tex'), cap = $('.lx-cap'), range = $('.lx-scrub input'), timeL = $('.lx-time'), playB = $('.lx-play'), big = $('.lx-big'), askEl = $('.lx-ask');
    const ctx = cv.getContext('2d'), g = board(ctx);
    let started = false, G = 0, playing = false, raf = 0, last = 0, wall = 0, scI = -1, texEls = [], spokenBeat = -1, voice = true, rate = 1, asked = new Set(), held = 0, lastLxs = '';
    const synth = window.speechSynthesis;
    let voiceObj = null;
    /* the browser's own voice: an English voice on the device first, since online voices go silent on blocked or slow
       school networks, British where there is one. A voice that errors or stays silent for 3 s is dropped for the next */
    const bad = new Set();
    const pickVoice = () => {
      if (!synth) return;
      const rank = (x) => (x.localService ? 4 : 0) + (/en[-_]GB/i.test(x.lang) ? 2 : 0) + (/Natural|Daniel|Serena|Libby|Sonia|Google/i.test(x.name) ? 1 : 0);
      voiceObj = synth.getVoices().filter((x) => /^en/i.test(x.lang) && !bad.has(x.voiceURI)).sort((a, b) => rank(b) - rank(a))[0] || null;
    };
    if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }
    let speaking = false, utt = null, sayN = 0;
    /* a long sentence is said a clause at a time: some voices stop after about fifteen seconds */
    const pieces = (t) => { if (t.length <= 160) return [t]; const out = []; let cur = ''; t.split(/(?<=[,;:])\s+/).forEach((p) => { if (cur && (cur + ' ' + p).length > 160) { out.push(cur); cur = p; } else cur = cur ? cur + ' ' + p : p; }); if (cur) out.push(cur); return out; };
    function say(text) {
      if (!synth || !voice || !text) return;
      const n = ++sayN, v = voiceObj; let heard = false;
      try {
        if (synth.speaking || synth.pending) synth.cancel();
        if (synth.paused) synth.resume();
        speaking = true;
        pieces(String(text)).forEach((p, i, ps) => {
          const u = new SpeechSynthesisUtterance(p);
          if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
          u.rate = rate * 1.02;
          u.onstart = () => { heard = true; };
          u.onerror = (e) => { if (e && /interrupted|canceled/.test(e.error)) return; if (!heard && i === 0) failed(v, text, n); else if (utt === u) speaking = false; };
          if (i === ps.length - 1) { utt = u; u.onend = () => { if (utt === u) speaking = false; }; }
          synth.speak(u);
        });
        setTimeout(() => { if (!heard && n === sayN && voice && !synth.speaking) failed(v, text, n); }, 3000);
      } catch (e) { speaking = false; }   // speech can never stop the lecture
    }
    function failed(v, text, n) {
      if (n !== sayN || !playing || !v) { if (n === sayN) speaking = false; return; }
      bad.add(v.voiceURI); pickVoice();
      if (voiceObj) say(text); else speaking = false;     // no voice left: the captions carry on alone
    }
    function hush() { sayN++; try { if (synth) synth.cancel(); } catch (e) {} speaking = false; }

    function locate(Gt) { let k = P.scenes.findIndex((s) => Gt < s.g0 + s.T); if (k < 0) k = P.scenes.length - 1; return k; }
    let lastG = 0;
    function enterScene(k) {
      const jump = Math.abs(G - lastG) > 1.5 || k !== scI + 1;
      scI = k; const s = P.scenes[k];
      texL.querySelectorAll('.lx-t').forEach((el) => { if (jump) el.remove(); else { el.classList.add('gone'); el.classList.remove('on'); setTimeout(() => el.remove(), 700); } });
      texEls = (s.sc.tex || []).map(([b, tex, x, y, o = {}]) => {
        const el = document.createElement('div'); el.className = 'lx-t ' + (o.cls || '');
        el.style.left = x + '%'; el.style.top = y + '%'; if (o.size) el.style.fontSize = o.size + 'em'; if (o.align) el.dataset.align = o.align;
        el.innerHTML = o.html ? tex : EL.tex(tex, true); texL.appendChild(el); prepTex(el);
        return { el, b, until: o.until, x, y, o, on: false };
      });
      texEls.forEach((x, i) => {
        if (x.o.id) { for (let j = i - 1; j >= 0; j--) if (texEls[j].o.id === x.o.id) { x.ref = texEls[j]; if (texEls[j].until == null) texEls[j].until = x.b; break; } }
        else if (!x.o.still) texEls.forEach((y) => { if (y !== x && y.b < x.b && Math.abs(y.x - x.x) <= 2.5 && y.y < x.y && x.y - y.y <= 26 && (!x.ref || y.b > x.ref.b || (y.b === x.ref.b && y.y > x.ref.y))) x.ref = y; });
        if (x.ref) x.sup = x.ref.until != null && x.ref.until <= x.b;
      });
    }
    function sceneState(s, t) {
      let b = 0; for (let k = 0; k < s.B.length; k++) if (t >= s.B[k]) b = k;
      const at = (k, d = 1, delay = 0) => (k >= s.B.length ? 0 : EL.ease((t - s.B[k] - delay) / d));
      const since = (k) => (k >= s.B.length ? -1 : t - s.B[k]);
      return { t, w: wall, b, B: s.B, D: s.D, T: s.T, at, since };
    }
    function render() {
      const r = stage.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      const lxs = (r.width / 1600).toFixed(4); if (lxs !== lastLxs) { lastLxs = lxs; stage.style.setProperty('--lxs', lxs); }
      ctx.setTransform(w / 1600, 0, 0, h / 900, 0, 0);
      /* before the first play, the finished title card stands in as the poster */
      const poster = !started && G < 0.05, GG = poster ? Math.min(5.4, P.scenes[0].T - 0.1) : G;
      const k = locate(GG); if (k !== scI) enterScene(k);
      const s = P.scenes[k], t = GG - s.g0, S = sceneState(s, t);
      g.clear();
      /* the board never zooms or drifts: text scaled a little every frame is redrawn on a shifting pixel grid and shimmers */
      if (k > 0 && !s.chStart && t < 0.6 && Math.abs(GG - lastG) < 1.5) {
        const p = P.scenes[k - 1]; ctx.save(); ctx.globalAlpha = 1 - EL.ease(t / 0.6);
        try { p.sc.draw && p.sc.draw(g, sceneState(p, p.T)); } catch (e) {} ctx.restore();
        ctx.save(); ctx.globalAlpha = EL.ease(t / 0.6); try { s.sc.draw && s.sc.draw(g, S); } catch (e) { console.warn(e); } ctx.restore();
      } else { try { s.sc.draw && s.sc.draw(g, S); } catch (e) { console.warn(e); } }
      if (s.chStart && t < 3.2) chapterCard(g, s, t, s.ch + 1);
      const smooth = Math.abs(GG - lastG) < 1.5 && playing;
      lastG = GG;
      texEls.forEach((x) => {
        const on = t >= s.B[Math.min(x.b, s.B.length - 1)] && (x.until == null || t < s.B[Math.min(x.until, s.B.length - 1)]);
        if (on && !x.on) {
          const built = smooth && x.ref && morph(x.ref.el, x.el, x.sup);
          if (!built) { x.el.classList.remove('morph-in'); leaves(x.el).forEach((n) => (n.style.visibility = '')); }
        }
        if (!on && x.on && !x.sup) leaves(x.el).forEach((n) => (n.style.visibility = ''));
        x.on = on; x.el.classList.toggle('on', on);
      });
      const txt = !poster && t >= s.B[0] ? s.txt[S.b] || '' : '';
      if (cap.textContent !== txt) cap.textContent = txt;
      range.value = G.toFixed(1); timeL.textContent = fmt(G) + ' / ' + fmt(P.total);
      const ch = s.ch; host.querySelectorAll('.lx-chs li').forEach((li, i) => li.classList.toggle('on', i === ch));
      return { s, S, k };
    }
    function tick(now) {
      if (!playing) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now; wall += dt;
      const k = locate(G), s = P.scenes[k], t = G - s.g0;
      let b = 0; for (let j = 0; j < s.B.length; j++) if (t >= s.B[j]) b = j;
      const beatKey = k * 1000 + b;
      if (beatKey !== spokenBeat && t >= s.B[b]) { spokenBeat = beatKey; held = 0; say(s.txt[b]); }
      const end = b + 1 < s.B.length ? s.B[b + 1] : s.T;
      const wouldCross = t + dt * rate >= end - 0.02;
      /* a voice that never starts (blocked, or no voices installed) must not stall the lecture */
      if (speaking && synth && !synth.speaking && !synth.pending && held > 0.8) speaking = false;
      if (voice && speaking && wouldCross && held < 9) { held += dt; }
      else {
        /* the end of a scene with a question: stop and ask */
        if (s.sc.ask && !asked.has(k) && t + dt * rate >= s.T - 0.05) { asked.add(k); G = s.g0 + s.T - 0.06; render(); showAsk(s.sc.ask); return; }
        G = Math.min(P.total, G + dt * rate);
      }
      render();
      if (spec.topic) { const w0 = EL.P.w[spec.topic] || 0; if (G > w0 + 5) { EL.P.w[spec.topic] = Math.round(G); if (Math.round(G) % 15 === 0) EL.save(); } }
      if (G >= P.total) { pause(); EL.P.w[spec.topic] = Math.round(P.total); EL.save(); opts.onEnd && opts.onEnd(); return; }
      raf = requestAnimationFrame(tick);
    }
    const lx = host.querySelector('.lx'); let idleT = 0;
    const wake = () => { lx.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => { if (playing) lx.classList.add('idle'); }, 2600); };
    stage.addEventListener('pointermove', wake); stage.addEventListener('pointerdown', wake); lx.addEventListener('focusin', wake);
    function play() { if (playing) return; if (G >= P.total - 0.1) seek(0); playing = true; started = true;
      /* phones and iPads allow speech only from a tap, so a silent word is said inside it */
      if (synth && voice) try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } catch (e) {}
      wake(); opts.onPlay && opts.onPlay(); host.querySelector('.lx').classList.add('playing'); big.hidden = true; askEl.hidden = true; last = performance.now(); spokenBeat = -1; raf = requestAnimationFrame(tick); playB.setAttribute('aria-label', 'Pause'); }
    function pause() { if (playing && opts.onPause) opts.onPause(); playing = false; cancelAnimationFrame(raf); hush(); host.querySelector('.lx').classList.remove('playing'); playB.setAttribute('aria-label', 'Play'); EL.save(); }
    function seek(x) { G = EL.clamp(x, 0, P.total); spokenBeat = -1; held = 0; hush(); askEl.hidden = true; render(); }
    function showAsk(a) {
      pause(); askEl.hidden = false; askEl.querySelector('.lx-ask-q').innerHTML = EL.mtext(a.q);
      const ans = askEl.querySelector('.lx-ask-a'); ans.hidden = true; ans.innerHTML = EL.mtext(a.a);
      askEl.querySelector('.lx-reveal').hidden = false; askEl.querySelector('.lx-cont').focus();
    }
    askEl.querySelector('.lx-reveal').onclick = (e) => { askEl.querySelector('.lx-ask-a').hidden = false; e.target.hidden = true; };
    askEl.querySelector('.lx-cont').onclick = () => { askEl.hidden = true; G += 0.1; play(); };
    playB.onclick = () => (playing ? pause() : play());
    big.onclick = play;
    range.oninput = () => { big.hidden = true; seek(parseFloat(range.value)); };
    host.querySelector('.lx-voice').onclick = (e) => { voice = !voice; e.currentTarget.setAttribute('aria-pressed', voice); if (!voice) hush(); else spokenBeat = -1; };
    if (!synth) { const vb = host.querySelector('.lx-voice'); vb.disabled = true; vb.title = 'This browser has no speech voice; follow the captions.'; voice = false; }
    host.querySelector('.lx-rate').onchange = (e) => { rate = parseFloat(e.target.value); spokenBeat = -1; };
    host.querySelector('.lx-full').onclick = () => { const el = host.querySelector('.lx'); if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); };
    host.querySelectorAll('.lx-chs button').forEach((b) => (b.onclick = () => { seek(parseFloat(b.dataset.g) + 0.01); play(); }));
    host.querySelector('.lx').addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (e.key === ' ' || e.key === 'k') { e.preventDefault(); playing ? pause() : play(); }
      else if (e.key === 'ArrowRight') seek(G + 5); else if (e.key === 'ArrowLeft') seek(G - 5);
    });
    stage.addEventListener('click', (e) => { if (e.target === cv || e.target === texL) (playing ? pause() : play()); });
    const ro = new ResizeObserver(() => render()); ro.observe(stage);
    const startAt = opts.at != null ? opts.at : Math.min(EL.P.w[spec.topic] || 0, P.total - 1);
    seek(startAt > 20 && startAt < P.total - 30 ? startAt : 0);

    const vis = () => { if (document.hidden && playing) pause(); };
    document.addEventListener('visibilitychange', vis);
    return { play, pause, seek, destroy() { pause(); ro.disconnect(); document.removeEventListener('visibilitychange', vis); }, get t() { return G; }, total: P.total, chapters: P.chapters };
  };
})();
