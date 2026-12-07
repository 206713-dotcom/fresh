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

  /* rec: a recording's [start, length] for each beat (0 for a silent one); a recorded beat lasts as long as its sound */
  function plan(spec, rec) {
    const scenes = [], chapters = []; let G0 = 0, i = 0;
    spec.chapters.forEach(([title, list], ci) => {
      chapters.push({ title, g0: G0, i: ci });
      list.forEach((sc, si) => {
        const chStart = si === 0 && ci > 0;
        const B = [], D = [], txt = [], i0 = i; let t = chStart ? 3.1 : 0.4;
        sc.say.forEach((b) => {
          let s = '', d; const r = rec && rec[i]; i++;
          if (typeof b === 'number') d = b;
          else {
            s = Array.isArray(b) ? b[0] : b;
            d = Math.max(MIN, r ? r[1] : words(s) / WPS) + GAP + (Array.isArray(b) ? b[1] : 0);
          }
          B.push(t); D.push(d); txt.push(s); t += d;
        });
        const T = t + 0.6;
        scenes.push({ sc, B, D, txt, T, g0: G0, ch: ci, chStart, title, i0 });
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

  /* ---------- sound: the narrating voice and soft cues ----------
     The voice is the browser's own. The best one on the device is chosen (natural and neural voices first, the
     novelty voices never), and the student can pick another; the choice is kept in this browser ('el-sound').
     The cues are tiny Web Audio tones made on the spot (no files): a chalk tap as a line is written, a soft chime at
     a new chapter, two notes when a question waits, a closing chord. They start only once the lecture plays. */
  const SND = (LEC.sound = LEC.sound || {});
  const pref = (() => { try { return JSON.parse(localStorage.getItem('el-sound')) || {}; } catch (e) { return {}; } })();
  SND.pref = { voice: pref.voice || '', fx: pref.fx !== false, rate: +pref.rate || 1 };
  SND.save = () => { try { localStorage.setItem('el-sound', JSON.stringify(SND.pref)); } catch (e) {} };
  const NOVELTY = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Princess|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Kathy|Grandma|Grandpa|Rocko|Shelley|Flo|Eddy|Reed|Sandy/i;
  const REGION = { GB: 'UK', US: 'US', AU: 'Australia', IE: 'Ireland', IN: 'India', ZA: 'South Africa', NZ: 'New Zealand', CA: 'Canada', SG: 'Singapore' };
  function vScore(v) {
    const n = v.name; let k = 0;
    if (/Natural|Neural/i.test(n)) k += 50; else if (/Online/i.test(n)) k += 40;
    if (/Premium/i.test(n)) k += 45; else if (/Enhanced/i.test(n)) k += 35;
    if (/Siri/i.test(n)) k += 30; if (/Google/i.test(n)) k += 10;
    if (v.localService) k += 15;
    if (/Sonia|Libby|Ryan|Thomas|Maisie|Daniel|Serena|Kate|Stephanie|Martha|Arthur|Oliver|Jamie|Aria|Jenny|Guy|Ava|Samantha|Karen|Moira|Natasha|William/i.test(n)) k += 8;
    if (/en[-_]GB/i.test(v.lang)) k += 12; else if (/en[-_](AU|IE|NZ)/i.test(v.lang)) k += 6; else if (/en[-_]US/i.test(v.lang)) k += 4;
    if (/espeak|robot/i.test(n)) k -= 40;
    return k;
  }
  SND.voices = () => {
    const all = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
    return all.filter((v) => /^en/i.test(v.lang) && !NOVELTY.test(v.name)).sort((a, b) => vScore(b) - vScore(a));
  };
  SND.label = (v) => {
    const r = (v.lang.split(/[-_]/)[1] || '').toUpperCase();
    let n = v.name.replace(/^Microsoft\s+/i, '').replace(/\s*Online\s*\(Natural\)/i, '').replace(/\s*-\s*English.*$/i, '').replace(/^Google\s+(UK|US)\s+English\s+/i, 'Google ').replace(/\s*\((Enhanced|Premium)\)/i, ' ($1)').trim();
    return n + (REGION[r] ? ' · ' + REGION[r] : '');
  };
  SND.bad = new Set();
  SND.pick = () => { const vs = SND.voices().filter((x) => !SND.bad.has(x.voiceURI)); if (SND.pref.voice && SND.pref.voice !== 'off') { const v = vs.find((x) => x.voiceURI === SND.pref.voice); if (v) return v; } return vs[0] || null; };

  let ac = null, bus = null, last = 0;
  function audio() {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    /* iPhones mute web sounds on silent unless the page says it is playing media, as a video does */
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    try { ac = new AC(); } catch (e) { return null; }
    /* a soft room: a short made-up reverb under a gentle low-pass, so the tones sound like a wooden bar in a hall */
    const len = Math.round(ac.sampleRate * 1.4), ir = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200;
    const master = ac.createGain(); master.gain.value = 0.22;
    const rev = ac.createConvolver(); rev.buffer = ir; const wet = ac.createGain(); wet.gain.value = 0.28;
    bus = ac.createGain(); bus.connect(lp); lp.connect(master); lp.connect(rev); rev.connect(wet); wet.connect(master); master.connect(ac.destination);
    return ac;
  }
  /* a mallet note: a sine with a quickly fading overtone, like a soft marimba */
  function note(f, at, vol = 0.5, len = 1.6) {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), g2 = ac.createGain();
    o.type = 'sine'; o.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f * 3.99;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, at + len);
    g2.gain.setValueAtTime(0, at); g2.gain.linearRampToValueAtTime(vol * 0.22, at + 0.006); g2.gain.exponentialRampToValueAtTime(0.0008, at + 0.18);
    o.connect(g); o2.connect(g2); g.connect(bus); g2.connect(bus); o.start(at); o2.start(at); o.stop(at + len + 0.05); o2.stop(at + 0.25);
  }
  /* chalk on the board: a breath of filtered noise */
  let noise = null;
  function scratch(at) {
    if (!noise) { const n = Math.round(ac.sampleRate * 0.12); noise = ac.createBuffer(1, n, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.3 ? 1 : 0.35); }
    const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = noise; src.playbackRate.value = 0.85 + Math.random() * 0.3; bp.type = 'bandpass'; bp.frequency.value = 2600 + Math.random() * 1400; bp.Q.value = 0.9;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.16, at + 0.004); g.gain.exponentialRampToValueAtTime(0.001, at + 0.09);
    src.connect(bp); bp.connect(g); g.connect(bus); src.start(at); src.stop(at + 0.12);
  }
  const CUES = {
    chalk: () => scratch(ac.currentTime + 0.01),
    chapter: (t) => { note(659.25, t, 0.42); note(987.77, t + 0.16, 0.34, 2); },
    ask: (t) => { note(587.33, t, 0.4, 1.2); note(880, t + 0.14, 0.36, 1.6); },
    start: (t) => { [392, 493.88, 587.33].forEach((f, i) => note(f, t + i * 0.09, 0.26, 2.4)); },
    end: (t) => { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, t + i * 0.12, 0.3, 2.8)); }
  };
  SND.cue = (name) => {
    try { if (!SND.pref.fx || !audio()) return; } catch (e) { return; }
    const now = ac.currentTime; if (name === 'chalk' && now - last < 0.11) return; if (name === 'chalk') last = now;
    try { CUES[name](now + 0.02); } catch (e) {}
  };
  SND.wake = () => { try { if (SND.pref.fx) audio(); } catch (e) {} };

  /* ---------- recorded narration (made by .elements-narration/, voice as MathQuest 2.0's videos) ----------
     audio/lec/<id>.json here says where each beat's sentence sits in <id>.mp3, kept in the media repo */
  LEC.MEDIA = 'https://junyi-chai.github.io/fresh-media/subjects/elements/audio/lec/';
  const recs = {};
  LEC.rec = (spec) => {
    const sig = LEC.sig(LEC.beats(spec));
    return (recs[spec.id] = recs[spec.id] || fetch(`audio/lec/${spec.id}.json?h=${sig}`).then((r) => (r.ok ? r.json() : null))
      .then((j) => (j && j.v === 1 && j.sig === sig && Array.isArray(j.b) ? { b: j.b, url: `${LEC.MEDIA}${spec.id}.mp3?h=${sig}` } : null)).catch(() => null)
      .then((r) => (spec._rec = r)));
  };

  /* ---------- the player ---------- */
  const fmt = (s) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  LEC.mount = function (host, id, opts = {}) {
    const spec = LEC.all[id]; if (!spec) { host.innerHTML = '<p class="muted">This lecture is not ready yet.</p>'; return null; }
    let P = spec.plan;
    host.innerHTML = `
      <div class="lx" tabindex="-1">
        <div class="lx-stage"><canvas class="lx-cv" aria-label="Lecture board: ${EL.esc(spec.title)}"></canvas><div class="lx-tex" aria-hidden="true"></div>
          <div class="lx-ask" hidden><p class="lx-ask-h">Try it first</p><div class="lx-ask-q"></div><div class="lx-ask-a" hidden></div><div class="lx-ask-b"><button type="button" class="btn ghost lx-reveal">Show the answer</button><button type="button" class="btn primary lx-cont">Continue</button></div></div>
          <div class="lx-bar lx-ctrl">
          <button type="button" class="lx-play" aria-label="Play"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5.5v13l10.5-6.5z" fill="currentColor"/><g class="i-pause" fill="currentColor"><rect x="6.5" y="5.5" width="4" height="13" rx="1"/><rect x="13.5" y="5.5" width="4" height="13" rx="1"/></g></svg></button>
          <span class="lx-time">0:00 / ${fmt(P.total)}</span>
          <div class="lx-scrub"><input type="range" min="0" max="${P.total.toFixed(1)}" step="0.1" value="0" aria-label="Position in the lecture"><div class="lx-ticks">${P.chapters.map((c) => `<i style="left:${((c.g0 / P.total) * 100).toFixed(2)}%"></i>`).join('')}</div></div>
          <button type="button" class="lx-snd" aria-label="Sound" aria-expanded="false" title="Voice, speed and sounds"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path class="i-wave" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path class="i-mute" d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
          <div class="lx-sndp" hidden>
            <label>Voice <select class="lx-vsel"></select></label>
            <label>Speed <select class="lx-rate"><option value="0.9">0.9×</option><option value="1">1×</option><option value="1.15">1.15×</option><option value="1.3">1.3×</option></select></label>
            <label class="lx-fxl"><input type="checkbox" class="lx-fx"> Board sounds</label>
          </div>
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
    let started = false, G = 0, playing = false, raf = 0, last = 0, wall = 0, scI = -1, texEls = [], spokenBeat = -1, voice = SND.pref.voice !== 'off', rate = SND.pref.rate, asked = new Set(), held = 0, lastLxs = '';
    const synth = window.speechSynthesis;
    let voiceObj = null, rec = null, au = null, clipEnd = 0, clipOn = false;
    const vsel = $('.lx-vsel'), sndB = $('.lx-snd'), sndP = $('.lx-sndp');
    const fillVoices = () => {
      const vs = SND.voices(), best = vs.find((x) => !SND.bad.has(x.voiceURI));
      vsel.innerHTML = (rec ? '<option value="">Recorded voice</option>' : `<option value="">Best on this device${best ? ' (' + EL.esc(SND.label(best)) + ')' : ''}</option>`) + vs.slice(0, 14).map((v) => `<option value="${EL.esc(v.voiceURI)}">${EL.esc(SND.label(v))}</option>`).join('') + '<option value="off">Off (captions only)</option>';
      vsel.value = SND.pref.voice; if (vsel.value !== SND.pref.voice) vsel.value = '';
    };
    const pickVoice = () => { if (!synth) return; voiceObj = SND.pick(); fillVoices(); };
    if (synth) { pickVoice(); synth.addEventListener ? synth.addEventListener('voiceschanged', pickVoice) : (synth.onvoiceschanged = pickVoice); }
    let speaking = false, utt = null;
    /* long sentences go one clause at a time: some voices cut off after about fifteen seconds, and short pieces sound less hurried */
    const pieces = (t) => (t.length < 170 ? [t] : t.match(/[^.;:!?]+[.;:!?]*\s*/g).reduce((a, x) => { if (a.length && a[a.length - 1].length + x.length < 150) a[a.length - 1] += x; else a.push(x); return a; }, []).map((x) => x.trim()).filter(Boolean));
    /* a voice that stays silent (an online voice on a blocked network, one not downloaded) is dropped for the next one */
    let sayN = 0;
    function failed(v, text, n) {
      if (n !== sayN || !playing) return;
      if (v) SND.bad.add(v.voiceURI); else return;
      voiceObj = SND.pick(); fillVoices(); say(text);
    }
    function say(text) {
      if (!synth || !voice || !text) return;
      const n = ++sayN, v = voiceObj; let heard = false;
      try {
        if (synth.speaking || synth.pending) synth.cancel();
        if (synth.paused) synth.resume();
        speaking = true;
        const ps = pieces(String(text));
        ps.forEach((p, i) => {
          const u = new SpeechSynthesisUtterance(p);
          try { if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB'; } catch (e) { u.lang = 'en-GB'; }
          u.rate = rate * 0.98; u.pitch = 1; u.volume = 1;
          u.onstart = () => { heard = true; };
          u.onerror = (e) => { if (e && /interrupted|canceled/.test(e.error)) return; if (!heard && i === 0) failed(v, text, n); else if (utt === u) speaking = false; };
          if (i === ps.length - 1) { utt = u; u.onend = () => { if (utt === u) speaking = false; }; }
          synth.speak(u);
        });
        setTimeout(() => { if (!heard && n === sayN && voice && !synth.speaking) failed(v, text, n); }, 3000);
      } catch (e) { speaking = false; }
    }
    function hush() { sayN++; try { if (synth) synth.cancel(); } catch (e) {} try { if (au) au.pause(); } catch (e) {} clipOn = false; speaking = false; }
    /* the recording, when there is one and the student has not picked a device voice: each beat plays its own stretch */
    const recOn = () => !!(rec && voice && SND.pref.voice === '');
    function clip(r, off) {
      if (!r || off >= r[1] - 0.05) return;
      clipEnd = r[0] + r[1]; clipOn = speaking = true;
      const go = () => { try { au.currentTime = r[0] + off; } catch (e) {} };
      au.muted = false; au.playbackRate = rate;
      if (au.readyState >= 1) go(); else au.addEventListener('loadedmetadata', go, { once: true });
      try { const pr = au.play(); if (pr && pr.catch) pr.catch((e) => { if (e && e.name === 'NotAllowedError') clipOn = speaking = false; }); } catch (e) { clipOn = speaking = false; }
    }
    function speak(k, b, off) {
      const s = P.scenes[k];
      if (recOn()) clip(rec.b[s.i0 + b], Math.max(0, off || 0)); else say(s.txt[b]);
    }
    /* the recording could not be played (no network): the browser's voice takes over */
    function recFail() {
      if (!rec || gone) return; rec = null; clipOn = speaking = false; fillVoices();
      if (playing) spokenBeat = -1;
    }
    /* a recording with other timings: the same spot in the lecture on the new timeline */
    function useRec(r) {
      const Q = plan(spec, r.b), k = locate(G), s = P.scenes[k], q = Q.scenes[k], t = G - s.g0;
      let b = 0; for (let j = 0; j < s.B.length; j++) if (t >= s.B[j]) b = j;
      const nG = t < s.B[0] ? q.g0 + t : q.g0 + q.B[b] + Math.min(1, (t - s.B[b]) / s.D[b]) * q.D[b];
      rec = r; P = Q; G = Math.min(P.total, nG);
      au = new Audio(); au.preload = 'metadata'; au.src = r.url;
      au.addEventListener('error', recFail);
      range.max = P.total.toFixed(1);
      host.querySelectorAll('.lx-ticks i').forEach((x, i) => (x.style.left = ((P.chapters[i].g0 / P.total) * 100).toFixed(2) + '%'));
      host.querySelectorAll('.lx-chs button').forEach((x, i) => { x.dataset.g = P.chapters[i].g0; x.querySelector('small').textContent = fmt(P.chapters[i].g0); });
      big.querySelector('span').textContent = `Play · ${Math.round(P.total / 60)} min`;
      if (!synth) { vsel.disabled = false; voice = SND.pref.voice !== 'off'; muteIcon(); }
      fillVoices();
      if (playing) { spokenBeat = -1; hush(); }
      render();
    }

    function locate(Gt) { let k = P.scenes.findIndex((s) => Gt < s.g0 + s.T); if (k < 0) k = P.scenes.length - 1; return k; }
    let lastG = 0;
    function enterScene(k) {
      const jump = Math.abs(G - lastG) > 1.5 || k !== scI + 1;
      scI = k; const s = P.scenes[k];
      if (!jump && playing && s.chStart) SND.cue('chapter');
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
          if (smooth) SND.cue('chalk');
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
      if (beatKey !== spokenBeat && t >= s.B[b]) { spokenBeat = beatKey; held = 0; speak(k, b, t - s.B[b]); }
      if (clipOn && (au.ended || au.currentTime >= clipEnd - 0.03)) { au.pause(); clipOn = speaking = false; }
      const end = b + 1 < s.B.length ? s.B[b + 1] : s.T;
      const wouldCross = t + dt * rate >= end - 0.02;
      /* a voice that never starts (blocked, or no voices installed) must not stall the lecture */
      if (speaking && !clipOn && synth && !synth.speaking && !synth.pending && held > 0.8) speaking = false;
      if (voice && speaking && wouldCross && held < 9) { held += dt; }
      else {
        /* the end of a scene with a question: stop and ask */
        if (s.sc.ask && !asked.has(k) && t + dt * rate >= s.T - 0.05) { asked.add(k); G = s.g0 + s.T - 0.06; render(); showAsk(s.sc.ask); SND.cue('ask'); return; }
        G = Math.min(P.total, G + dt * rate);
      }
      render();
      if (spec.topic) { const w0 = EL.P.w[spec.topic] || 0; if (G > w0 + 5) { EL.P.w[spec.topic] = Math.round(G); if (Math.round(G) % 15 === 0) EL.save(); } }
      if (G >= P.total) { pause(); SND.cue('end'); EL.P.w[spec.topic] = Math.round(P.total); EL.save(); opts.onEnd && opts.onEnd(); return; }
      raf = requestAnimationFrame(tick);
    }
    const lx = host.querySelector('.lx'); let idleT = 0;
    const wake = () => { lx.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => { if (playing && sndP.hidden) lx.classList.add('idle'); }, 2600); };
    stage.addEventListener('pointermove', wake); stage.addEventListener('pointerdown', wake); lx.addEventListener('focusin', wake);
    function play() { if (playing) return; if (G >= P.total - 0.1) seek(0); SND.wake(); if (G < 0.5) SND.cue('start'); playing = true; started = true; wake(); opts.onPlay && opts.onPlay(); host.querySelector('.lx').classList.add('playing'); big.hidden = true; askEl.hidden = true; last = performance.now(); spokenBeat = -1; raf = requestAnimationFrame(tick); playB.setAttribute('aria-label', 'Pause');
      try { const k = locate(G), s = P.scenes[k], t = G - s.g0; let b = 0; for (let j = 0; j < s.B.length; j++) if (t >= s.B[j]) b = j; if (t >= s.B[b] && s.txt[b]) { spokenBeat = k * 1000 + b; held = 0; speak(k, b, t - s.B[b]); }
        else if (recOn()) { au.muted = true; const pr = au.play(); if (pr && pr.then) pr.then(() => { if (!clipOn) au.pause(); au.muted = false; }, () => { au.muted = false; }); }
        else if (synth && voice) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } } catch (e) {} }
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
    const fxB = $('.lx-fx'), rateS = $('.lx-rate');
    const muteIcon = () => lx.classList.toggle('muted', !voice && !SND.pref.fx);
    fxB.checked = SND.pref.fx; rateS.value = String(rate); if (rateS.value !== String(rate)) { rate = 1; rateS.value = '1'; }
    sndB.onclick = (e) => { e.stopPropagation(); sndP.hidden = !sndP.hidden; sndB.setAttribute('aria-expanded', !sndP.hidden); if (!sndP.hidden) wake(); };
    sndP.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('click', closeP);
    function closeP() { if (!sndP.hidden) { sndP.hidden = true; sndB.setAttribute('aria-expanded', 'false'); } }
    vsel.onchange = () => {
      SND.pref.voice = vsel.value; SND.save(); voice = vsel.value !== 'off'; voiceObj = SND.pick(); muteIcon();
      hush();
      if (!voice) return; if (playing) { spokenBeat = -1; return; }
      if (recOn()) { const r = rec.b.find((x) => x), n = ++sayN; clip(r, 0); setTimeout(() => { if (n === sayN && !playing) hush(); }, Math.min(4, r[1]) * 1000 / rate); }
      else say('This is how the lecture will sound.');
    };
    fxB.onchange = () => { SND.pref.fx = fxB.checked; SND.save(); muteIcon(); if (fxB.checked) SND.cue('chapter'); };
    if (!synth) { vsel.innerHTML = '<option value="off">No voice in this browser: follow the captions</option>'; vsel.disabled = true; voice = false; }
    muteIcon();
    rateS.onchange = (e) => { rate = parseFloat(e.target.value); SND.pref.rate = rate; SND.save(); if (au) au.playbackRate = rate; if (!clipOn) spokenBeat = -1; };
    host.querySelector('.lx-full').onclick = () => { const el = host.querySelector('.lx'); if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); };
    host.querySelectorAll('.lx-chs button').forEach((b) => (b.onclick = () => { seek(parseFloat(b.dataset.g) + 0.01); play(); }));
    host.querySelector('.lx').addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !sndP.hidden) { closeP(); sndB.focus(); return; }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (e.key === ' ' || e.key === 'k') { e.preventDefault(); playing ? pause() : play(); }
      else if (e.key === 'ArrowRight') seek(G + 5); else if (e.key === 'ArrowLeft') seek(G - 5);
    });
    stage.addEventListener('click', (e) => { if (e.target === cv || e.target === texL) (playing ? pause() : play()); });
    const ro = new ResizeObserver(() => render()); ro.observe(stage);
    const startAt = opts.at != null ? opts.at : Math.min(EL.P.w[spec.topic] || 0, P.total - 1);
    seek(startAt > 20 && startAt < P.total - 30 ? startAt : 0);
    let gone = false;
    if (spec._rec) useRec(spec._rec); else if (spec._rec === undefined) LEC.rec(spec).then((r) => { if (r && !gone) useRec(r); });

    const vis = () => { if (document.hidden && playing) pause(); };
    document.addEventListener('visibilitychange', vis);
    return { play, pause, seek, destroy() { gone = true; pause(); if (au) { au.removeAttribute('src'); au.load(); } ro.disconnect(); document.removeEventListener('visibilitychange', vis); document.removeEventListener('click', closeP); }, get t() { return G; }, get total() { return P.total; } };
  };
})();
