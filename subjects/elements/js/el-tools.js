/* Elements — the tools beside a question: a scientific calculator and a graphing calculator, in one panel that
   slides in from the right (from the bottom on a phone). Both read expressions with EL.parse, so they understand
   2x, 3(x + 1), sin, cos, tan, their inverses, ln, log, √, ∛, π, e, powers and factorials. One angle setting
   (degrees or radians) serves both, and is remembered. In a non-calculator test both are switched off.
   API: EL.tools.open('calc' | 'graph'), close(), toggle(tab), allow(bool), plot(expr), buttons() → HTML. */
(function () {
  const EL = window.EL, esc = EL.esc;
  const RAD = Math.PI / 180;
  const st = Object.assign({ deg: true, sd: false, hist: [], fx: ['x^2 - 2x - 3', ''] }, EL.get('el-tools', {}));
  const keep = () => EL.put('el-tools', { deg: st.deg, sd: st.sd, hist: st.hist.slice(-12), fx: st.fx.slice(0, 6) });
  let allowed = true, panel = null, tab = 'calc', ans = 0;

  /* functions in degrees: tan is undefined at odd multiples of 90° */
  const DEG = Object.assign({}, EL.FN, {
    sin: (x) => Math.sin(x * RAD), cos: (x) => Math.cos(x * RAD),
    tan: (x) => { const m = ((x % 180) + 180) % 180; return Math.abs(m - 90) < 1e-9 ? NaN : Math.tan(x * RAD); },
    sec: (x) => 1 / Math.cos(x * RAD), cosec: (x) => 1 / Math.sin(x * RAD), csc: (x) => 1 / Math.sin(x * RAD), cot: (x) => 1 / Math.tan(x * RAD),
    arcsin: (x) => Math.asin(x) / RAD, arccos: (x) => Math.acos(x) / RAD, arctan: (x) => Math.atan(x) / RAD
  });
  /* sin 180° comes out as 1.2e-16 in floating point; snap such dust to zero after degree trig */
  const fns = () => (st.deg ? DEG : EL.FN);
  const prep = (s) => String(s).replace(/ans/gi, `(${ans})`).replace(/sin⁻¹/g, 'arcsin').replace(/cos⁻¹/g, 'arccos').replace(/tan⁻¹/g, 'arctan')
    .replace(/×10\^/g, '*10^').replace(/[×]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁻¹/g, '^(-1)');
  function evaluate(src) {
    const f = EL.parse(prep(src), fns()); if (!f) return NaN;
    try { const v = f({}); return Math.abs(v) < 1e-13 ? 0 : v; } catch (e) { return NaN; }
  }
  /* the nearest fraction p/q (q up to 10 000) that agrees to ten significant figures, or null */
  function toFrac(x) {
    if (!isFinite(x) || Math.abs(x) > 1e9 || Number.isInteger(x)) return null;
    let h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = x;
    for (let i = 0; i < 30; i++) {
      const a = Math.floor(b); [h1, h0] = [a * h1 + h0, h1]; [k1, k0] = [a * k1 + k0, k1];
      if (Math.abs(x - h1 / k1) <= 1e-10 * Math.max(1, Math.abs(x))) break;
      b = 1 / (b - a); if (!isFinite(b) || k1 > 1e5) return null;
    }
    return k1 > 1 && k1 <= 10000 ? [h1, k1] : null;
  }
  function fmt(v) {
    if (!isFinite(v)) return null;
    const s = Number(v.toPrecision(10));
    if (s !== 0 && (Math.abs(s) >= 1e10 || Math.abs(s) < 1e-5)) { const [m, e] = s.toExponential(9).split('e'); return `${String(Number(m))} \\times 10^{${Number(e)}}`; }
    return String(s).replace('-', '−');
  }
  const fracTex = ([p, q]) => `${p < 0 ? '-' : ''}\\dfrac{${Math.abs(p)}}{${q}}`;

  /* ---------- the panel ---------- */
  const ICON = {
    calc: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="8" y="5.5" width="8" height="3.5" rx="1" fill="currentColor" opacity=".55"/><g fill="currentColor"><circle cx="9" cy="12.5" r="1.1"/><circle cx="12" cy="12.5" r="1.1"/><circle cx="15" cy="12.5" r="1.1"/><circle cx="9" cy="16" r="1.1"/><circle cx="12" cy="16" r="1.1"/><circle cx="15" cy="16" r="1.1"/></g></svg>',
    graph: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3v17h17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M6 17c3-9 6-11 8-6s4 3 6-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };
  EL.tools = {};
  EL.tools.icon = ICON;
  EL.tools.buttons = () => `<span class="tb">${[['calc', 'Calculator'], ['graph', 'Graph']].map(([k, l]) => `<button type="button" class="tb-b" data-tool="${k}" title="${l}"${allowed ? '' : ' disabled'}>${ICON[k]}<span>${l}</span></button>`).join('')}</span>`;
  const KEYS = [
    ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['ln', 'ln('], ['log', 'log('],
    ['sin⁻¹', 'sin⁻¹('], ['cos⁻¹', 'cos⁻¹('], ['tan⁻¹', 'tan⁻¹('], ['eˣ', 'e^('], ['10ˣ', '10^('],
    ['x²', '^2'], ['xʸ', '^'], ['√', '√('], ['∛', '∛('], ['x⁻¹', '^(-1)'],
    ['(', '('], [')', ')'], ['π', 'π'], ['e', 'e'], ['n!', '!'],
    ['7', '7', 'n'], ['8', '8', 'n'], ['9', '9', 'n'], ['⌫', 'DEL', 'fn'], ['AC', 'AC', 'fn'],
    ['4', '4', 'n'], ['5', '5', 'n'], ['6', '6', 'n'], ['×', '×', 'op'], ['÷', '÷', 'op'],
    ['1', '1', 'n'], ['2', '2', 'n'], ['3', '3', 'n'], ['+', '+', 'op'], ['−', '−', 'op'],
    ['0', '0', 'n'], ['.', '.', 'n'], ['×10ˣ', '×10^(', 'op'], ['Ans', 'Ans', 'op'], ['=', '=', 'eq']
  ];
  function build() {
    panel = document.createElement('aside');
    panel.className = 'tl'; panel.id = 'tl'; panel.hidden = true; panel.setAttribute('aria-label', 'Calculators');
    panel.innerHTML = `
      <header class="tl-h">
        <div class="tl-tabs" role="tablist">
          <button type="button" role="tab" data-t="calc">${ICON.calc}Calculator</button>
          <button type="button" role="tab" data-t="graph">${ICON.graph}Graph</button>
        </div>
        <button type="button" class="tl-ang" title="Angles in degrees or radians" aria-label="Angle unit"></button>
        <button type="button" class="tl-x" aria-label="Close the calculators">×</button>
      </header>
      <p class="tl-off" hidden>Calculators are switched off for this test.</p>
      <section class="tl-calc" role="tabpanel" aria-label="Calculator">
        <div class="cx-d">
          <input class="cx-in" type="text" spellcheck="false" autocomplete="off" aria-label="Calculation" placeholder="0">
          <div class="cx-out" aria-live="polite"><span class="cx-r">0</span><button type="button" class="cx-sd" title="Fraction or decimal">S⇔D</button></div>
          <p class="cx-alt"></p>
        </div>
        <div class="cx-k">${KEYS.map(([l, v, c]) => `<button type="button" class="cx-b ${c || 'f'}" data-v="${esc(v)}">${l}</button>`).join('')}</div>
        <ol class="cx-h" aria-label="Earlier answers"></ol>
      </section>
      <section class="tl-graph" role="tabpanel" aria-label="Graph" hidden>
        <div class="gx-c"><canvas class="gx-cv" aria-label="Graph of the functions below"></canvas>
          <div class="gx-z"><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="out" aria-label="Zoom out">−</button><button type="button" data-z="home" aria-label="Fit the graphs">⌂</button></div>
          <p class="gx-tip" hidden></p></div>
        <ol class="gx-list"></ol>
        <button type="button" class="gx-add">+ Add a graph</button>
        <p class="gx-help">Type y = … in x, like 2x^2 − 3, sin x or 1/(x − 2), or x = 3 for a vertical line. Drag to move, scroll or pinch to zoom, and point at a graph to read it. Roots, turning points and crossings are marked.</p>
      </section>`;
    document.body.appendChild(panel);
    panel.querySelectorAll('.tl-tabs button').forEach((b) => (b.onclick = () => show(b.dataset.t)));
    panel.querySelector('.tl-x').onclick = () => EL.tools.close();
    const ang = panel.querySelector('.tl-ang');
    const setAng = () => { ang.textContent = st.deg ? 'DEG' : 'RAD'; };
    ang.onclick = () => { st.deg = !st.deg; keep(); setAng(); live(); G.draw(true); };
    setAng();
    calcInit(); G.init();
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel && !panel.hidden && panel.contains(document.activeElement)) EL.tools.close(); });
  }
  function show(t) {
    tab = t;
    panel.querySelectorAll('.tl-tabs button').forEach((b) => b.setAttribute('aria-selected', b.dataset.t === t));
    panel.querySelector('.tl-calc').hidden = t !== 'calc' || !allowed;
    panel.querySelector('.tl-graph').hidden = t !== 'graph' || !allowed;
    panel.querySelector('.tl-off').hidden = allowed;
    if (t === 'graph') requestAnimationFrame(() => G.draw(true));
    if (t === 'calc' && allowed && matchMedia('(pointer: fine)').matches) setTimeout(() => panel.querySelector('.cx-in').focus({ preventScroll: true }), 30);
  }
  EL.tools.open = (t) => { if (!panel) build(); panel.hidden = false; document.body.classList.add('tl-open'); show(t || tab); requestAnimationFrame(() => panel.classList.add('in')); };
  EL.tools.close = () => { if (!panel) return; panel.classList.remove('in'); document.body.classList.remove('tl-open'); setTimeout(() => { if (!panel.classList.contains('in')) panel.hidden = true; }, 220); };
  EL.tools.toggle = (t) => { if (panel && !panel.hidden && tab === (t || tab)) EL.tools.close(); else EL.tools.open(t); };
  EL.tools.isOpen = () => !!panel && !panel.hidden;
  EL.tools.allow = (on) => {
    allowed = !!on;
    document.querySelectorAll('[data-tool]').forEach((b) => (b.disabled = !allowed));
    if (panel) show(tab);
  };
  EL.tools.plot = (src) => { EL.tools.open('graph'); st.fx = [src].concat(st.fx.filter((s) => s && s !== src)).slice(0, 6); keep(); G.list(); G.home(); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-tool]'); if (b && !b.disabled) { e.preventDefault(); EL.tools.toggle(b.dataset.tool); } });

  /* ---------- the calculator ---------- */
  let inp, outR, alt;
  function live() {
    if (!inp) return;
    const s = inp.value.trim();
    if (!s) { outR.innerHTML = EL.tex('0'); alt.textContent = ''; return; }
    const v = evaluate(s);
    render(v, true);
  }
  function render(v, preview) {
    const f = toFrac(v), d = fmt(v);
    panel.querySelector('.cx-out').classList.toggle('pre', !!preview);
    if (d == null) { outR.textContent = preview ? '…' : 'Math ERROR'; alt.textContent = ''; return; }
    const showFrac = f && st.sd;
    outR.innerHTML = EL.tex(showFrac ? fracTex(f) : d);
    alt.innerHTML = f ? (showFrac ? '= ' + EL.tex(d) : '= ' + EL.tex(fracTex(f))) : '';
  }
  function calcInit() {
    inp = panel.querySelector('.cx-in'); outR = panel.querySelector('.cx-r'); alt = panel.querySelector('.cx-alt');
    if (!matchMedia('(pointer: fine)').matches) inp.setAttribute('inputmode', 'none');
    const put = (v) => {
      const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a;
      inp.value = inp.value.slice(0, a) + v + inp.value.slice(b); const c = a + v.length; inp.setSelectionRange(c, c); live();
    };
    const equals = () => {
      const s = inp.value.trim(); if (!s) return;
      const v = evaluate(s); render(v, false);
      if (isFinite(v)) { ans = v; st.hist.push([s, v]); if (st.hist.length > 12) st.hist.shift(); keep(); hist(); }
    };
    panel.querySelector('.cx-k').addEventListener('click', (e) => {
      const b = e.target.closest('.cx-b'); if (!b) return;
      const v = b.dataset.v;
      if (v === '=') equals();
      else if (v === 'AC') { inp.value = ''; live(); }
      else if (v === 'DEL') { const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a; if (a !== z) inp.value = inp.value.slice(0, a) + inp.value.slice(z); else if (a > 0) { inp.value = inp.value.slice(0, a - 1) + inp.value.slice(a); inp.setSelectionRange(a - 1, a - 1); } live(); }
      else put(v);
      if (matchMedia('(pointer: fine)').matches) inp.focus({ preventScroll: true });
    });
    inp.addEventListener('input', live);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); equals(); } });
    panel.querySelector('.cx-sd').onclick = () => { st.sd = !st.sd; keep(); const s = inp.value.trim(); if (s) render(evaluate(s), false); };
    panel.querySelector('.cx-h').addEventListener('click', (e) => { const li = e.target.closest('li'); if (!li) return; put(li.dataset.v); });
    hist(); live();
  }
  function hist() {
    const h = panel.querySelector('.cx-h');
    h.innerHTML = st.hist.slice().reverse().slice(0, 6).map(([s, v]) => { const d = fmt(v); return d == null ? '' : `<li data-v="${esc(String(Number(v.toPrecision(10))))}" title="Use this answer"><span>${esc(s)}</span><b>${EL.tex(d)}</b></li>`; }).join('');
  }

  /* ---------- the graphing calculator ---------- */
  const COL = ['#2997ff', '#ff6b5f', '#30d158', '#ffb340', '#bf5af2', '#64d2ff'];
  const G = {
    cv: null, ctx: null, W: 0, H: 0, v: { x0: -6, x1: 6, y0: -5, y1: 5 }, fs: [], marks: [], drag: null, ptrs: new Map(), tip: null,
    init() {
      this.cv = panel.querySelector('.gx-cv'); this.ctx = this.cv.getContext('2d'); this.tip = panel.querySelector('.gx-tip');
      this.list(); this.home();
      const cv = this.cv;
      cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); this.ptrs.set(e.pointerId, [e.offsetX, e.offsetY]); this.drag = { x: e.offsetX, y: e.offsetY, v: Object.assign({}, this.v), moved: false, d: this.pinch() }; });
      cv.addEventListener('pointermove', (e) => {
        if (this.ptrs.has(e.pointerId)) this.ptrs.set(e.pointerId, [e.offsetX, e.offsetY]);
        if (this.drag && this.ptrs.size >= 2) { const d = this.pinch(); if (this.drag.d && d) { const k = this.drag.d / d, [cx, cy] = this.mid(); this.zoomAt(cx, cy, k, this.drag.v); } return; }
        if (this.drag && this.ptrs.size === 1) {
          const dx = e.offsetX - this.drag.x, dy = e.offsetY - this.drag.y; if (Math.abs(dx) + Math.abs(dy) > 3) this.drag.moved = true;
          const o = this.drag.v, sx = (o.x1 - o.x0) / this.W, sy = (o.y1 - o.y0) / this.H;
          this.v = { x0: o.x0 - dx * sx, x1: o.x1 - dx * sx, y0: o.y0 + dy * sy, y1: o.y1 + dy * sy }; this.draw(); return;
        }
        if (e.pointerType === 'mouse') this.hover(e.offsetX, e.offsetY);
      });
      const up = (e) => { const tap = this.drag && !this.drag.moved && this.ptrs.size === 1; this.ptrs.delete(e.pointerId); if (this.ptrs.size < 2 && this.drag) { this.drag = this.ptrs.size ? { x: [...this.ptrs.values()][0][0], y: [...this.ptrs.values()][0][1], v: Object.assign({}, this.v), moved: true } : null; this.findMarks(); this.draw(); } if (tap) this.hover(e.offsetX, e.offsetY, true); };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
      cv.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !this.drag) { this.tip.hidden = true; this.draw(); } });
      cv.addEventListener('wheel', (e) => { e.preventDefault(); this.zoomAt(e.offsetX, e.offsetY, Math.exp(e.deltaY * 0.0015), this.v); clearTimeout(this.wt); this.wt = setTimeout(() => { this.findMarks(); this.draw(); }, 120); }, { passive: false });
      panel.querySelector('.gx-z').onclick = (e) => { const z = e.target.closest('button'); if (!z) return; if (z.dataset.z === 'home') this.home(); else { this.zoomAt(this.W / 2, this.H / 2, z.dataset.z === 'in' ? 0.6 : 1 / 0.6, this.v); this.findMarks(); this.draw(); } };
      panel.querySelector('.gx-add').onclick = () => { if (st.fx.length >= 6) return; st.fx.push(''); keep(); this.list(); const ins = panel.querySelectorAll('.gx-in'); ins[ins.length - 1].focus(); };
      new ResizeObserver(() => { if (!panel.hidden && tab === 'graph') this.draw(true); }).observe(cv);
    },
    pinch() { const p = [...this.ptrs.values()]; return p.length >= 2 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) : 0; },
    mid() { const p = [...this.ptrs.values()]; return [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2]; },
    zoomAt(px, py, k, o) {
      const x = o.x0 + (px / this.W) * (o.x1 - o.x0), y = o.y1 - (py / this.H) * (o.y1 - o.y0);
      k = EL.clamp(k, 0.02, 50); const w = (o.x1 - o.x0) * k, h = (o.y1 - o.y0) * k;
      if (w < 1e-6 || w > 1e7) return;
      this.v = { x0: x - (px / this.W) * w, x1: x + (1 - px / this.W) * w, y1: y + (py / this.H) * h, y0: y - (1 - py / this.H) * h };
      this.draw();
    },
    list() {
      const ol = panel.querySelector('.gx-list');
      if (!st.fx.length) st.fx = [''];
      ol.innerHTML = st.fx.map((s, i) => `<li><span class="gx-dot" style="background:${COL[i % COL.length]}"></span><label class="gx-l"><span class="sr">Graph ${i + 1}</span><span class="gx-y" aria-hidden="true">y =</span><input class="gx-in" data-i="${i}" value="${esc(s)}" spellcheck="false" autocomplete="off" placeholder="e.g. x^2 − 4"></label><button type="button" class="gx-rm" data-i="${i}" aria-label="Remove graph ${i + 1}">×</button></li>`).join('');
      ol.querySelectorAll('.gx-in').forEach((el) => el.addEventListener('input', () => { st.fx[+el.dataset.i] = el.value; keep(); this.compile(); this.findMarks(); this.draw(); }));
      ol.querySelectorAll('.gx-rm').forEach((b) => (b.onclick = () => { st.fx.splice(+b.dataset.i, 1); keep(); this.list(); this.compile(); this.findMarks(); this.draw(); }));
      this.compile();
    },
    /* each line becomes { f(x) } or a vertical line { vx } */
    compile() {
      this.fs = st.fx.map((s, i) => {
        const src = String(s || '').trim(); let el = panel.querySelectorAll('.gx-in')[i];
        if (!src) { if (el) el.classList.remove('bad'); return null; }
        let body = src.replace(/^\s*(y|f\s*\(\s*x\s*\))\s*=\s*/i, '');
        const vert = /^\s*x\s*=\s*(.+)$/i.exec(src);
        if (vert) { const v = evaluate(vert[1]); if (el) el.classList.toggle('bad', !isFinite(v)); return isFinite(v) ? { vx: v, col: COL[i % COL.length] } : null; }
        const f = EL.parse(prep(body), fns());
        if (el) el.classList.toggle('bad', !f);
        if (!f) return null;
        const fn = (x) => { try { const y = f({ x }); return Math.abs(y) < 1e-13 ? 0 : y; } catch (e) { return NaN; } };
        return { f: fn, col: COL[i % COL.length], src: body };
      });
    },
    /* a view that shows the interesting part of the graphs */
    home() {
      this.compile();
      const trig = st.fx.some((s) => /sin|cos|tan/i.test(s || '')), wide = st.deg && trig;
      this.v = wide ? { x0: -400, x1: 400, y0: -3, y1: 3 } : { x0: -6, x1: 6, y0: -5, y1: 5 };
      const ys = []; const fs = this.fs.filter((g) => g && g.f);
      fs.forEach((g) => { for (let k = 0; k <= 200; k++) { const x = this.v.x0 + ((this.v.x1 - this.v.x0) * k) / 200, y = g.f(x); if (isFinite(y)) ys.push(y); } });
      if (ys.length > 20 && !wide) {
        ys.sort((a, b) => a - b); let lo = ys[Math.floor(ys.length * 0.06)], hi = ys[Math.floor(ys.length * 0.94)];
        lo = Math.min(lo, 0); hi = Math.max(hi, 0); const pad = Math.max(1, (hi - lo) * 0.15); this.v.y0 = lo - pad; this.v.y1 = hi + pad;
      }
      this.fitAspect(); this.findMarks(); this.draw(true);
    },
    fitAspect() { /* keep the canvas's shape: stretch y to match */ this.size(); },
    size() {
      const r = this.cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      if (!r.width) return false;
      this.W = r.width; this.H = r.height;
      const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; }
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return true;
    },
    X(x) { return ((x - this.v.x0) / (this.v.x1 - this.v.x0)) * this.W; },
    Y(y) { return this.H - ((y - this.v.y0) / (this.v.y1 - this.v.y0)) * this.H; },
    step(range, px) { const raw = range / Math.max(2, px / 80), p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; },
    draw(resize) {
      if (!this.cv || panel.hidden || tab !== 'graph') return;
      if (!this.size()) return;
      const c = this.ctx, { x0, x1, y0, y1 } = this.v, W = this.W, H = this.H;
      c.clearRect(0, 0, W, H); c.fillStyle = '#0c0d10'; c.fillRect(0, 0, W, H);
      const sx = this.step(x1 - x0, W), sy = this.step(y1 - y0, H);
      c.lineWidth = 1;
      const grid = (minor) => {
        const kx = minor ? sx / 5 : sx, ky = minor ? sy / 5 : sy; c.strokeStyle = minor ? 'rgba(255,255,255,.035)' : 'rgba(255,255,255,.08)'; c.beginPath();
        for (let x = Math.ceil(x0 / kx) * kx; x <= x1; x += kx) { const X = Math.round(this.X(x)) + 0.5; c.moveTo(X, 0); c.lineTo(X, H); }
        for (let y = Math.ceil(y0 / ky) * ky; y <= y1; y += ky) { const Y = Math.round(this.Y(y)) + 0.5; c.moveTo(0, Y); c.lineTo(W, Y); }
        c.stroke();
      };
      grid(true); grid(false);
      const ax = EL.clamp(this.Y(0), 0, H), ay = EL.clamp(this.X(0), 0, W);
      c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, Math.round(ax) + 0.5); c.lineTo(W, Math.round(ax) + 0.5); c.moveTo(Math.round(ay) + 0.5, 0); c.lineTo(Math.round(ay) + 0.5, H); c.stroke();
      c.fillStyle = '#8e8e93'; c.font = '11px -apple-system, BlinkMacSystemFont, InterVariable, system-ui, sans-serif';
      const lab = (v, s) => { const t = Number(v.toPrecision(6)); return Math.abs(t) < s * 1e-6 ? '0' : String(t).replace('-', '−'); };
      c.textAlign = 'center'; c.textBaseline = 'top';
      for (let x = Math.ceil(x0 / sx) * sx; x <= x1; x += sx) { if (Math.abs(x) < sx * 1e-6) continue; const X = this.X(x); if (X < 14 || X > W - 14) continue; const ty = ax > H - 18 ? ax - 16 : ax + 4; c.fillText(lab(x, sx), X, ty); }
      c.textAlign = 'right'; c.textBaseline = 'middle';
      for (let y = Math.ceil(y0 / sy) * sy; y <= y1; y += sy) { if (Math.abs(y) < sy * 1e-6) continue; const Y = this.Y(y); if (Y < 8 || Y > H - 8) continue; const tx = ay < 30 ? ay + 30 : ay - 5; c.fillText(lab(y, sy), tx, Y); }
      /* curves, with the pen lifted at gaps and across asymptotes */
      this.fs.forEach((g) => {
        if (!g) return;
        c.strokeStyle = g.col; c.lineWidth = 2.4; c.lineJoin = 'round'; c.beginPath();
        if (g.vx != null) { const X = this.X(g.vx); c.moveTo(X, 0); c.lineTo(X, H); c.stroke(); return; }
        this.curve(c, g.f);
        c.stroke();
      });
      this.marks.forEach((m) => { const X = this.X(m.x), Y = this.Y(m.y); if (X < -5 || X > W + 5 || Y < -5 || Y > H + 5) return; c.fillStyle = '#0c0d10'; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.6; c.beginPath(); c.arc(X, Y, 3.6, 0, 7); c.fill(); c.stroke(); });
      if (this.hot) { const { x, y, col } = this.hot; c.fillStyle = col; c.beginPath(); c.arc(this.X(x), this.Y(y), 5.5, 0, 7); c.fill(); }
    },
    /* one curve, sampled twice a pixel and refined where it bends sharply or jumps: a piece is split in half until it
       is nearly straight on screen, so a steep curve stays smooth, a branch runs right off the top or bottom at an
       asymptote (tan x, 1/x) instead of stopping short, a jump (floor x) is never joined by a false vertical line,
       and a curve starts exactly where it is first defined (√x, ln x) */
    curve(c, f) {
      const { x0, x1 } = this.v, W = this.W, H = this.H, span = x1 - x0, tiny = span * 1e-10;
      const X = (x) => ((x - x0) / span) * W, Yc = (y) => EL.clamp(this.Y(y), -2 * H, 3 * H);
      let pen = false, budget = 60000;
      const put = (x, y) => { if (pen) c.lineTo(X(x), Yc(y)); else { c.moveTo(X(x), Yc(y)); pen = true; } };
      const line = (a, ya, b, yb) => { if (!pen) put(a, ya); put(b, yb); };
      const off = (Y) => (Y < -H * 0.05 ? -1 : Y > H * 1.05 ? 1 : 0);
      /* the edge of where f is defined, between a (defined) and b (not) */
      const edge = (a, ya, b) => { for (let k = 0; k < 40; k++) { const m = (a + b) / 2, ym = f(m); if (isFinite(ym)) { a = m; ya = ym; } else b = m; } return [a, ya]; };
      const seg = (a, ya, b, yb, depth) => {
        const Ya = this.Y(ya), Yb = this.Y(yb), oa = off(Ya), ob = off(Yb);
        if (oa && oa === ob) { pen = false; return; }   // wholly above or below the screen
        if (Math.abs(Yb - Ya) < 1.5 || depth > 48 || budget-- <= 0) {
          if (b - a < tiny * 4 && Math.abs(Yb - Ya) > 1.5) { pen = false; return; }   // still a jump at the finest scale: lift the pen
          line(a, ya, b, yb); return;
        }
        const m = (a + b) / 2, ym = f(m);
        if (!isFinite(ym)) { const [e, ye] = edge(a, ya, m); seg(a, ya, e, ye, depth + 1); pen = false; const [e2, ye2] = edge(b, yb, m); seg(e2, ye2, b, yb, depth + 1); return; }
        const Ym = this.Y(ym);
        /* nearly straight and short: draw it */
        if (Math.abs(Ym - (Ya + Yb) / 2) < 0.35 && Math.abs(Yb - Ya) < H * 0.25 && (b - a) * W / span < 3) { line(a, ya, m, ym); put(b, yb); return; }
        seg(a, ya, m, ym, depth + 1); seg(m, ym, b, yb, depth + 1);
      };
      const n = Math.ceil(W * 2);
      let px = x0, py = f(x0);
      for (let i = 1; i <= n; i++) {
        const x = x0 + (span * i) / n, y = f(x);
        if (isFinite(py) && isFinite(y)) seg(px, py, x, y, 0);
        else if (isFinite(py)) { const [e, ye] = edge(px, py, x); seg(px, py, e, ye, 0); pen = false; }
        else if (isFinite(y)) { const [e, ye] = edge(x, y, px); pen = false; seg(e, ye, x, y, 0); }
        px = x; py = y;
      }
    },
    /* roots, turning points, y-intercepts and crossings in view */
    findMarks() {
      const { x0, x1 } = this.v, N = 600, out = [], fs = this.fs.filter((g) => g && g.f);
      const bis = (h, a, b) => { let fa = h(a); for (let k = 0; k < 60; k++) { const m = (a + b) / 2, fm = h(m); if (!isFinite(fm)) return null; if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
      const scan = (h, kind, g) => {
        let px = x0, pv = h(x0);
        for (let i = 1; i <= N; i++) {
          const x = x0 + ((x1 - x0) * i) / N, v = h(x);
          if (isFinite(v) && isFinite(pv) && (pv < 0) !== (v < 0)) {
            const r = bis(h, px, x);
            if (r != null) { const y = g(r); if (isFinite(y) && Math.abs(h(r)) < 1e-6 * Math.max(1, Math.abs(y))) out.push({ x: r, y, kind }); }
          } else if (isFinite(v) && v === 0) out.push({ x, y: g(x), kind });
          px = x; pv = v;
        }
      };
      fs.forEach((g) => {
        scan(g.f, 'root', g.f);
        const d = (x) => { const e = Math.max(1e-6, Math.abs(x) * 1e-6); return (g.f(x + e) - g.f(x - e)) / (2 * e); };
        const before = out.length; scan(d, 'turn', g.f);
        for (let k = before; k < out.length; k++) { const m = out[k], e = (x1 - x0) / 400, a = g.f(m.x - e), b = g.f(m.x + e); m.kind = a > m.y && b > m.y ? 'min' : a < m.y && b < m.y ? 'max' : 'stat'; if (!isFinite(a) || !isFinite(b)) m.drop = 1; }
        const y0 = g.f(0); if (isFinite(y0) && x0 < 0 && x1 > 0) out.push({ x: 0, y: y0, kind: 'y-intercept' });
      });
      for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) { const a = fs[i], b = fs[j]; scan((x) => a.f(x) - b.f(x), 'crossing', a.f); }
      /* a root that is also a turning point (a touch) is kept once */
      const seen = [], ok = out.filter((m) => !m.drop && isFinite(m.y)), px = (x1 - x0) / Math.max(1, this.W || 300);
      /* where the curve wiggles faster than the eye can follow (sin 1/x near 0), its marks would pile up: leave them out */
      const crowded = (m) => ok.some((o) => o !== m && o.kind === m.kind && Math.abs(o.x - m.x) < 9 * px);
      this.marks = ok.filter((m) => !crowded(m)).filter((m) => { const key = seen.find((s) => Math.abs(s.x - m.x) < (x1 - x0) / 300 && Math.abs(s.y - m.y) < (this.v.y1 - this.v.y0) / 300); if (key) return false; seen.push(m); return true; }).slice(0, 60);
    },
    hover(px, py, tap) {
      const near = this.marks.map((m) => [Math.hypot(this.X(m.x) - px, this.Y(m.y) - py), m]).sort((a, b) => a[0] - b[0])[0];
      const rd = (v) => { const t = Number(v.toPrecision(4)); return (Math.abs(t) < 1e-9 ? 0 : t).toString().replace('-', '−'); };
      const NAME = { root: 'Root', min: 'Minimum', max: 'Maximum', stat: 'Stationary point', 'y-intercept': 'y-intercept', crossing: 'Crossing' };
      this.hot = null;
      if (near && near[0] < (tap ? 18 : 12)) { const m = near[1]; this.tipAt(px, py, `${NAME[m.kind]} (${rd(m.x)}, ${rd(m.y)})`); this.hot = { x: m.x, y: m.y, col: '#fff' }; this.draw(); return; }
      const x = this.v.x0 + (px / this.W) * (this.v.x1 - this.v.x0);
      let best = null;
      this.fs.forEach((g) => { if (!g || !g.f) return; const y = g.f(x); if (!isFinite(y)) return; const d = Math.abs(this.Y(y) - py); if (d < (tap ? 30 : 22) && (!best || d < best.d)) best = { d, y, col: g.col }; });
      if (best) { this.tipAt(px, py, `(${rd(x)}, ${rd(best.y)})`); this.hot = { x, y: best.y, col: best.col }; }
      else this.tip.hidden = true;
      this.draw();
    },
    tipAt(px, py, text) { const t = this.tip; t.textContent = text; t.hidden = false; t.style.left = EL.clamp(px, 60, this.W - 60) + 'px'; t.style.top = Math.max(4, py - 40) + 'px'; }
  };
  EL.tools._g = G; /* test hook */
  EL.tools._eval = evaluate; EL.tools._frac = toFrac; EL.tools._fmt = fmt;
})();
