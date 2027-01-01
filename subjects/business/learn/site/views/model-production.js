/* EcBiz Business — productivity, production methods and stock systems for lesson 4.1 (IGCSE Business 0264).
 *
 * One live model in three linked parts, all built from lesson 4.1 only:
 *   1. Labour productivity = total output ÷ number of workers. The sliders default to the lesson's furniture
 *      factory case (12,000 chairs a month, 40 production workers → 300 chairs per worker). The canvas plots
 *      chairs per worker against the number of workers, with the current point marked.
 *   2. Production method (job / batch / flow): a small diagram and three illustrative characteristic bars
 *      (volume, variety, customisation).
 *   3. Stock system (hold inventory / just-in-time): three illustrative bars for the storage and working
 *      capital tied up versus supply-risk trade-off, with a Kaizen note in the read-out.
 *
 * Every fact in the read-out comes from lesson 4.1. The method and stock bars are qualitative and labelled
 * "Illustrative" on screen. Registered through Models.register() (models.js), so Models.mount() and its
 * ResizeObserver redraw work like every other model; controls use the shared data-k / data-seg conventions.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Chart palette, copied from models.js: Midnight (html.dark) paints on a dark canvas, so the inks are
     light there. Picked at draw time, not at script load, because theme-shop.js applies html.dark later. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const TAU = Math.PI * 2;
  const f0 = x => Math.round(x).toLocaleString('en-GB');
  const f1 = x => (Math.round(x * 10) / 10).toFixed(1);
  /* Productivity to one decimal only when it is not a whole number of chairs. */
  const pf = x => { const r = Math.round(x * 10) / 10; return Number.isInteger(r) ? f0(r) : f1(r); };
  const workerWord = n => n === 1 ? 'worker' : 'workers';
  let C = C_DAY;

  function cv(canvas, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function txt(g, s, x, y, col = C.ink, px = 13, al = 'left', w = 500) {
    g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`;
    g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y);
  }
  /* A value label that may sit over a line: the canvas colour behind the glyphs keeps it readable. */
  function txtOn(g, s, x, y, col, px, al = 'center', w = 700) {
    g.save(); g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle';
    g.lineWidth = 3.4; g.lineJoin = 'round'; g.strokeStyle = C.surface; g.strokeText(s, x, y);
    g.fillStyle = col; g.fillText(s, x, y); g.restore();
  }
  function ln(g, P, x1, y1, x2, y2, col, w = 3, dash) {
    g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; if (dash) g.setLineDash(dash);
    g.beginPath(); g.moveTo(P.X(x1), P.Y(y1)); g.lineTo(P.X(x2), P.Y(y2)); g.stroke(); g.restore();
  }
  function dot(g, P, x, y, col = C.gold, r = 5) {
    const px = P.X(x), py = P.Y(y);
    g.save(); g.globalAlpha = 0.16; g.fillStyle = col; g.beginPath(); g.arc(px, py, r * 2.3, 0, TAU); g.fill(); g.restore();
    g.fillStyle = C.surface; g.beginPath(); g.arc(px, py, r + 2, 0, TAU); g.fill();
    g.fillStyle = col; g.beginPath(); g.arc(px, py, r, 0, TAU); g.fill();
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
  function bar(g, x, y0, y1, w, col, a = 1, r = 6) {
    const top = Math.min(y0, y1), hh = Math.abs(y1 - y0);
    g.save(); g.globalAlpha = a; g.fillStyle = col; rr(g, x - w / 2, top, w, Math.max(1, hh), r); g.fill(); g.restore();
  }
  /* Same axes as models.js plot(): unit square mapped inside the padding, arrows on both axes. */
  function plot(g, w, h, xl, yl, pad) {
    const X = u => pad.l + u * (w - pad.l - pad.r), Y = v => h - pad.b - v * (h - pad.t - pad.b);
    g.clearRect(0, 0, w, h);
    g.save(); g.strokeStyle = 'rgba(47,122,85,.08)'; g.lineWidth = 1; g.beginPath();
    for (let i = 1; i < 5; i++) { g.moveTo(X(i / 5), Y(0)); g.lineTo(X(i / 5), Y(1)); g.moveTo(X(0), Y(i / 5)); g.lineTo(X(1), Y(i / 5)); }
    g.stroke(); g.strokeStyle = C.ink2; g.fillStyle = C.ink2; g.lineWidth = 1.6; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(X(0), Y(1.03)); g.lineTo(X(0), Y(0)); g.lineTo(X(1.03), Y(0)); g.stroke();
    g.beginPath(); g.moveTo(X(0), Y(1.03) - 7); g.lineTo(X(0) - 4, Y(1.03) + 1); g.lineTo(X(0) + 4, Y(1.03) + 1); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(X(1.03) + 7, Y(0)); g.lineTo(X(1.03) - 1, Y(0) - 4); g.lineTo(X(1.03) - 1, Y(0) + 4); g.closePath(); g.fill(); g.restore();
    txt(g, yl, X(0) + 10, Y(1.04), C.ink2, 12, 'left', 600); txt(g, xl, X(1.03), Y(0) + 22, C.ink2, 12, 'right', 600);
    return { X, Y };
  }
  const niceMax = v => {
    const p = Math.pow(10, Math.floor(Math.log10(Math.max(1, v)))), n = v / p;
    return (n <= 1 ? 1 : n <= 1.2 ? 1.2 : n <= 1.5 ? 1.5 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 3 ? 3 : n <= 4 ? 4 : n <= 5 ? 5 : n <= 6 ? 6 : n <= 8 ? 8 : 10) * p;
  };

  /* Lesson 4.1 content only. Method bars are qualitative (1–3) and labelled illustrative on screen:
     job = one bespoke item at a time (uniqueness); batch = groups of identical items (low volume/variety);
     flow = a continuous line for large volumes (mass demand). */
  const METHOD = {
    job: { name: 'Job', full: 'Job production', trait: 'Job production makes one bespoke item at a time.', vol: 1, var: 3, cus: 3, volT: 'Low', varT: 'High', cusT: 'High' },
    batch: { name: 'Batch', full: 'Batch production', trait: 'Batch production makes groups of identical items.', vol: 1, var: 1, cus: 1, volT: 'Low', varT: 'Low', cusT: 'Low' },
    flow: { name: 'Flow', full: 'Flow production', trait: 'Flow production uses a continuous line for large volumes.', vol: 3, var: 1, cus: 1, volT: 'High', varT: 'Low', cusT: 'Low' }
  };
  const CAPTION = { job: ['one bespoke', 'item at a time'], batch: ['groups of', 'identical items'], flow: ['continuous line', 'for large volumes'] };

  /* Hold inventory: storage and working capital tied up are high, supply risk lower. Just-in-time: stock
     arrives when needed, so storage and capital tied up are low but supply risk is higher. Illustrative. */
  const STOCK = {
    hold: {
      name: 'Hold inventory', head: 'Hold inventory',
      text: 'Businesses hold inventory to meet demand, protect against delays and benefit from bulk buying.',
      trade: 'Storage and working capital tied up are high; supply risk is lower. Too much stock ties up working capital, while too little risks stockouts.',
      bars: [0.92, 0.92, 0.22], labels: ['High', 'High', 'Low']
    },
    jit: {
      name: 'Just-in-time (JIT)', head: 'Just-in-time',
      text: 'Just-in-time orders stock to arrive when needed, reducing storage but raising supply risk.',
      trade: 'Storage and working capital tied up are low, but supply risk is high: too little stock risks stockouts.',
      bars: [0.18, 0.22, 0.9], labels: ['Low', 'Low', 'High']
    }
  };

  const CSS = `
.fig .read > .prd-sec { display: grid; gap: 6px; padding-top: 10px; border-top: 1px dashed var(--line-2); min-width: 0; }
.fig .read > .prd-sec:first-child { padding-top: 0; border-top: 0; }
.fig .read .prd-lab { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-3); font-weight: 600; }
.fig .read .prd-case { display: block; margin-top: 2px; padding-top: 8px; border-top: 1px dashed var(--line-2); font-size: 13px; }
html.dark .fig .read .prd-case { border-top-color: var(--line); color: var(--ink-2); }`;
  if (!document.getElementById('bm-production-css')) {
    const st = document.createElement('style'); st.id = 'bm-production-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  let uid = 0;
  const id = p => `bmprd${++uid}-${p}`;
  const slider = (label, min, max, step, val, key) => {
    const i = id(key);
    return `<label for="${i}"><span>${label} <b data-out="${key}"></b></span><input id="${i}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
  };
  const pick = (label, items, on, key) => {
    const lid = id('l' + key);
    return `<div class="cf-field"><span class="cf-flab" id="${lid}">${label}</span><div class="seg" role="group" aria-labelledby="${lid}" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${String(v) === String(on) ? 'is-on' : ''}">${t}</button>`).join('')}</div></div>`;
  };
  function frame(root, title, note) {
    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>${title}</h3><span class="live-dot">Live</span></div><div class="fig-body"></div>${note ? `<p class="fig-note">${note}</p>` : ''}`;
    return root.querySelector('.fig-body');
  }
  const out = (body, k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };

  window.Models.register('production', 'Productivity and production methods', function (root) {
    const body = frame(root, 'Productivity and production methods',
      'Labour productivity = total output ÷ number of workers (or worker-hours). Higher productivity lowers unit costs and improves competitiveness. Job production makes one bespoke item at a time, batch production makes groups of identical items and flow production uses a continuous line for large volumes. Just-in-time orders stock to arrive when needed, reducing storage but raising supply risk. The 12,000-chair, 40-worker furniture factory is the lesson’s case; method and stock bars are illustrative.');

    /* S holds every control: the two sliders and the two segmented choices. */
    const S = { output: 12000, workers: 40, method: 'batch', stock: 'hold' };

    body.innerHTML = `<div class="fig-split"><canvas role="img" aria-label="Chairs per worker against number of workers, with current labour productivity marked, plus illustrative bars comparing production methods and stock systems"></canvas><div class="ctl">
        ${slider('Total output (chairs per month)', 0, 20000, 500, S.output, 'output')}
        ${slider('Number of workers', 1, 100, 1, S.workers, 'workers')}
        ${pick('Production method', [['job', 'Job'], ['batch', 'Batch'], ['flow', 'Flow']], S.method, 'method')}
        ${pick('Stock system', [['hold', 'Hold inventory'], ['jit', 'Just-in-time']], S.stock, 'stock')}
        <div class="read"></div>
      </div></div>`;

    const canvas = body.querySelector('canvas'), read = body.querySelector('.read');

    /* ---------- canvas: productivity chart on top, method and stock panels below ---------- */
    function drawProd(g, w, h1, small) {
      const pad = small ? { l: 50, r: 16, t: 28, b: 36 } : { l: 62, r: 24, t: 30, b: 40 };
      const output = S.output, wk = S.workers, prod = output / wk;
      const yMax = niceMax(Math.max(prod, 300) * 1.3);
      const P = plot(g, w, h1, 'Number of workers', 'Chairs per worker', pad), X = P.X, Y = P.Y;

      /* y ticks and guides at half and full height */
      [0.5, 1].forEach(u => { g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(X(0), Y(u)); g.lineTo(X(1), Y(u)); g.stroke(); g.restore(); });
      txt(g, '0', X(0) - 8, Y(0), C.ink3, 11, 'right');
      txt(g, f0(yMax / 2), X(0) - 8, Y(0.5), C.ink3, 11, 'right');
      txt(g, f0(yMax), X(0) - 8, Y(1), C.ink3, 11, 'right');
      const ticks = small ? [1, 50, 100] : [1, 25, 50, 75, 100];
      ticks.forEach(t => txt(g, String(t), X(t / 100), Y(0) + 11, C.ink3, small ? 10 : 11, 'center'));

      /* lesson-case benchmark (300 chairs per worker): dashed line and a legend outside the plot */
      const lv = 300 / yMax;
      if (lv >= 0.14) {
        ln(g, P, 0, lv, 1, lv, C.gold, 1.4, [5, 4]);
        const ltxt = small ? 'Lesson case: 300' : 'Lesson case: 300 per worker', lfs = small ? 10 : 11;
        g.font = `600 ${Math.max(12, lfs)}px Jost, system-ui, sans-serif`;
        const tw = g.measureText(ltxt).width, ly = 16, rx = X(1) + 6;
        txt(g, ltxt, rx, ly, C.gold, lfs, 'right', 600);
        g.save(); g.strokeStyle = C.gold; g.lineWidth = 1.6; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(rx - tw - 22, ly); g.lineTo(rx - tw - 6, ly); g.stroke(); g.restore();
      }

      /* curve: chairs per worker = output ÷ workers, for every workforce from 1 to 100 */
      if (output > 0) {
        g.save(); g.beginPath(); g.rect(X(0), Y(1) - 3, X(1) - X(0) + 2, Y(0) - Y(1) + 6); g.clip();
        const wStart = Math.max(1, output / yMax), N = 120;
        g.strokeStyle = C.p; g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
        for (let i = 0; i <= N; i++) {
          const wi = wStart + (100 - wStart) * i / N, px = X(wi / 100), py = Y(cl((output / wi) / yMax, 0, 1));
          i ? g.lineTo(px, py) : g.moveTo(px, py);
        }
        g.stroke(); g.restore();
      }

      /* bar and dot at the current workforce */
      const vNow = cl(prod / yMax, 0, 1), bx = X(wk / 100), by = Y(vNow), bw = small ? 13 : 17;
      const bxBar = cl(bx, X(0) + bw / 2, X(1) - bw / 2);
      bar(g, bxBar, Y(0), by, bw, C.g, 0.25, 4);
      dot(g, P, wk / 100, vNow, C.gold, small ? 4.5 : 5);

      /* value label beside the dot, kept inside the plot */
      const lab = `${pf(prod)} chairs/worker`, lfs = small ? 11 : 12;
      g.font = `700 ${Math.max(12, lfs)}px Jost, system-ui, sans-serif`;
      const tw = g.measureText(lab).width;
      let al = 'left', lx = bx + 10;
      if (lx + tw > w - pad.r - 2) { al = 'right'; lx = bx - 10; }
      if (al === 'right' && lx - tw < pad.l + 2) { al = 'left'; lx = Math.min(bx + 10, w - pad.r - tw - 2); }
      let ly = vNow > 0.82 ? by + 16 : by - 15;
      ly = cl(ly, pad.t + 10, Y(0) - 10);
      txtOn(g, lab, lx, ly, C.ink, lfs, al, 700);
    }

    function drawMethod(g, x0, y0, pw, ph, small) {
      const M = METHOD[S.method], fs = small ? 11.5 : 12;
      txt(g, 'Production method: ' + M.name, x0, y0 + 9, C.ink, fs, 'left', 700);
      txt(g, 'Illustrative', x0 + pw, y0 + 9, C.ink3, fs - 1.5, 'right', 600);

      /* small diagram: one bespoke item / groups of identical items / a continuous line */
      const dy = y0 + 39, dx = x0 + 2;
      g.save();
      if (S.method === 'job') {
        g.fillStyle = C.g; g.globalAlpha = 0.16; rr(g, dx + 18, dy - 15, 36, 30, 7); g.fill();
        g.globalAlpha = 1; g.strokeStyle = C.g; g.lineWidth = 1.6; rr(g, dx + 18, dy - 15, 36, 30, 7); g.stroke();
        txt(g, '1', dx + 36, dy + 0.5, C.g, 14, 'center', 700);
      } else if (S.method === 'batch') {
        for (let i = 0; i < 3; i++) {
          const gx = dx + 6 + i * 24;
          g.fillStyle = C.blue; g.globalAlpha = 0.08; rr(g, gx, dy - 15, 21, 30, 5); g.fill();
          g.globalAlpha = 0.9; g.strokeStyle = C.blue; g.lineWidth = 1.3; rr(g, gx, dy - 15, 21, 30, 5); g.stroke();
          g.globalAlpha = 0.85; g.fillStyle = C.blue; rr(g, gx + 2.5, dy - 3.5, 7, 7, 1.5); g.fill(); rr(g, gx + 11.5, dy - 3.5, 7, 7, 1.5); g.fill();
        }
      } else {
        g.globalAlpha = 0.9; g.strokeStyle = C.ink3; g.lineWidth = 1.6; g.lineCap = 'round'; g.lineJoin = 'round';
        g.beginPath(); g.moveTo(dx + 4, dy); g.lineTo(dx + 68, dy); g.stroke();
        g.beginPath(); g.moveTo(dx + 68, dy - 4); g.lineTo(dx + 74, dy); g.lineTo(dx + 68, dy + 4); g.stroke();
        g.globalAlpha = 0.85; g.fillStyle = C.g;
        [11, 28, 45, 62].forEach(cx => { rr(g, dx + cx - 5.5, dy - 5.5, 11, 11, 2.5); g.fill(); });
      }
      g.restore();
      const cfs = small ? 10.5 : 11;
      CAPTION[S.method].forEach((line, i) => txt(g, line, dx + 88, dy + (i - 0.5) * 13, C.ink2, cfs, 'left', 500));

      /* illustrative characteristic bars: volume, variety, customisation (1–3) */
      const rows = [['Volume', M.vol, M.volT, C.g], ['Variety', M.var, M.varT, C.blue], ['Customisation', M.cus, M.cusT, C.p]];
      const top = y0 + 62, rowH = (ph - 62 - 4) / 3, lfs = small ? 10.5 : 11.5, lw = small ? 84 : 90, vw = 34;
      const tx0 = x0 + lw, tx1 = x0 + pw - vw;
      rows.forEach(([lab, lvl, val, col], i) => {
        const mid = top + i * rowH + rowH / 2;
        txt(g, lab, x0, mid, C.ink, lfs, 'left', 600);
        g.save(); g.fillStyle = C.line; rr(g, tx0, mid - 4.5, tx1 - tx0, 9, 4.5); g.fill(); g.restore();
        g.save(); g.fillStyle = col; g.globalAlpha = 0.9; rr(g, tx0, mid - 4.5, Math.max(4, cl(lvl / 3, 0, 1) * (tx1 - tx0)), 9, 4.5); g.fill(); g.restore();
        txt(g, val, x0 + pw, mid, C.ink, lfs, 'right', 700);
      });
    }

    function drawStock(g, x0, y0, pw, ph, small) {
      const K = STOCK[S.stock], fs = small ? 11.5 : 12;
      txt(g, 'Stock: ' + K.head, x0, y0 + 9, C.ink, fs, 'left', 700);
      txt(g, 'Illustrative', x0 + pw, y0 + 9, C.ink3, fs - 1.5, 'right', 600);

      /* illustrative trade-off bars: storage, capital tied up, supply risk */
      const rows = [['Storage', K.bars[0], K.labels[0], C.blue], ['Capital tied up', K.bars[1], K.labels[1], C.gold], ['Supply risk', K.bars[2], K.labels[2], C.red]];
      const top = y0 + 26, rowH = (ph - 26 - 6) / 3, lfs = small ? 10.5 : 11.5, lw = small ? 90 : 92, vw = 32;
      const tx0 = x0 + lw, tx1 = x0 + pw - vw;
      rows.forEach(([lab, lvl, val, col], i) => {
        const mid = top + i * rowH + rowH / 2;
        txt(g, lab, x0, mid, C.ink, lfs, 'left', 600);
        g.save(); g.fillStyle = C.line; rr(g, tx0, mid - 4.5, tx1 - tx0, 9, 4.5); g.fill(); g.restore();
        g.save(); g.fillStyle = col; g.globalAlpha = 0.9; rr(g, tx0, mid - 4.5, Math.max(4, cl(lvl, 0, 1) * (tx1 - tx0)), 9, 4.5); g.fill(); g.restore();
        txt(g, val, x0 + pw, mid, C.ink, lfs, 'right', 700);
      });
    }

    function draw() {
      C = dark() ? C_NIGHT : C_DAY;
      const w0 = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
      const wide = w0 >= 560, H = wide ? 360 : 500;
      const { g, w, h } = cv(canvas, H);
      g.clearRect(0, 0, w, h);
      const rule = (x1, y1, x2, y2) => { g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); };
      if (wide) {
        drawProd(g, w, 208, false);
        rule(16, 214, w - 16, 214);
        const total = w - 32, lw = total * 0.54, y0 = 222, ph = h - y0 - 8;
        drawMethod(g, 16, y0, lw - 7, ph, false);
        rule(16 + lw, y0, 16 + lw, y0 + ph - 6);
        drawStock(g, 16 + lw + 7, y0, total - lw - 7, ph, false);
      } else {
        drawProd(g, w, 200, true);
        rule(14, 206, w - 14, 206);
        drawMethod(g, 14, 214, w - 28, 132, true);
        rule(14, 350, w - 14, 350);
        drawStock(g, 14, 358, w - 28, h - 358 - 6, true);
      }
    }

    /* ---------- read-out, pill states and canvas all rebuilt from S ---------- */
    function ui() {
      C = dark() ? C_NIGHT : C_DAY;
      out(body, 'output', f0(S.output));
      out(body, 'workers', f0(S.workers));
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', String(b.dataset.v) === String(val)));
      });
      const prod = S.output / S.workers, atCase = S.output === 12000 && S.workers === 40;
      const pNote = S.output === 0
        ? 'No chairs are being made, so labour productivity is zero. Raise total output to lift it.'
        : prod > 300 ? 'Above the lesson case’s 300 chairs per worker. Higher productivity lowers unit costs and improves competitiveness.'
          : prod === 300 ? 'The same as the lesson case. Higher productivity lowers unit costs and improves competitiveness.'
            : 'Below the lesson case’s 300 chairs per worker. Higher productivity lowers unit costs and improves competitiveness.';
      const caseHtml = atCase
        ? '<b>Lesson case:</b> the furniture factory makes 12,000 chairs a month with 40 production workers: 12,000 ÷ 40 = 300 chairs per worker.'
        : '<b>Lesson case:</b> 12,000 chairs a month ÷ 40 workers = 300 chairs per worker.';
      const M = METHOD[S.method], K = STOCK[S.stock];
      read.innerHTML = `<div class="prd-sec">
          <span><b>Labour productivity</b> = total output ÷ number of workers (or worker-hours)</span>
          <span class="big">${pf(prod)} chairs per worker</span>
          <span class="eqn">${f0(S.output)} chairs ÷ ${f0(S.workers)} ${workerWord(S.workers)} = ${pf(prod)}</span>
          <span>${pNote}</span>
          <span style="font-size:13.5px"><b>Efficiency:</b> producing more from the same resources. If output rises without adding workers, productivity increases; automation, better training, improved layout and reduced waste can all help.</span>
          <span class="prd-case">${caseHtml}</span>
        </div>
        <div class="prd-sec">
          <span class="prd-lab">Production method</span>
          <span class="big" style="font-size:24px;line-height:1.15">${M.full}</span>
          <span>${M.trait}</span>
          <span><b>Characteristics:</b> volume ${M.volT.toLowerCase()} · variety ${M.varT.toLowerCase()} · customisation ${M.cusT.toLowerCase()} <span style="font-size:12.5px">(bars are illustrative)</span></span>
          <span style="font-size:13.5px"><b>Exam tip:</b> uniqueness points to job, low volume/variety to batch, mass demand to flow.</span>
        </div>
        <div class="prd-sec">
          <span class="prd-lab">Stock system</span>
          <span class="big" style="font-size:24px;line-height:1.15">${K.name}</span>
          <span>${K.text}</span>
          <span><b>Trade-off:</b> ${K.trade} Bars are illustrative.</span>
          <span><b>Kaizen:</b> continuous improvement driven by workers.</span>
        </div>`;
      draw();
    }

    /* Listeners sit on .fig-body, which models.js's redraw replaces, so they cannot stack up. */
    body.addEventListener('input', e => {
      const k = e.target.dataset && e.target.dataset.k; if (!k) return;
      S[k] = +e.target.value; ui();
    });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const grp = b.parentElement;
      S[grp.dataset.seg] = b.dataset.v;
      ui();
    });

    ui();
  }, ['l4-1']);
})();
