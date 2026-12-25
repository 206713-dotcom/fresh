/* Fresh Beyond: interactive maths labs on the lecture pages (new in Beyond; Quilio's chemistry simulations are gone).
   tangent  function explorer: drag a point along a curve, see the secant, the tangent and the derivative
   riemann  Riemann sums: n rectangles, left / right / midpoint / trapezoid, against the exact integral
   taylor   Taylor polynomials: degree and centre sliders, the polynomial written out, the error at a point
   series   partial sums and terms of a series, against its sum
   limit    zoom towards a point and read the values from both sides
   surface  z = f(x, y) in 3D: turn it, with level curves, the tangent plane and the gradient at a point (Calculus 3)
   Every lab draws only when something changes (no animation loop). Functions are typed through BMath (no eval). */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tx = (s, d) => window.GC ? GC.tex(s, d) : esc(s);
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = v => !isFinite(v) ? 'undefined' : Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-4 && v !== 0) ? v.toExponential(3) : String(+v.toFixed(Math.abs(v) < 1 ? 5 : 4));
  const K = { ink: '#13251f', dim: '#6a7d71', grid: 'rgba(19,37,31,.07)', axis: 'rgba(19,37,31,.45)', gold: '#a8741c', gold2: '#d9a441', blue: '#2b6aa8', rose: '#b9483c', green: '#23805a', fill: 'rgba(217,164,65,.22)', rect: 'rgba(47,107,79,.16)' };
  const PI = Math.PI;

  /* ---------- a plot on a canvas ---------- */
  function plotter(canvas, onDraw) {
    const g = canvas.getContext('2d'); let w = 0, h = 0, raf = 0;
    const P = { g, v: { x: [-4, 4], y: [-3, 3] }, pad: { l: 44, r: 14, t: 14, b: 28 },
      X: x => P.pad.l + (x - P.v.x[0]) / (P.v.x[1] - P.v.x[0]) * (w - P.pad.l - P.pad.r),
      Y: y => P.pad.t + (1 - (y - P.v.y[0]) / (P.v.y[1] - P.v.y[0])) * (h - P.pad.t - P.pad.b),
      ix: px => P.v.x[0] + (px - P.pad.l) / (w - P.pad.l - P.pad.r) * (P.v.x[1] - P.v.x[0]),
      get w() { return w; }, get h() { return h; },
      redraw() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; size(); g.clearRect(0, 0, w, h); onDraw(P); }); },
    };
    function size() { const dpr = Math.min(window.devicePixelRatio || 1, 2), cw = canvas.clientWidth || 600; w = cw; h = Math.round(cw * (cw < 520 ? 0.78 : 0.56)); if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); canvas.style.height = h + 'px'; } g.setTransform(dpr, 0, 0, dpr, 0, 0); }
    P.axes = () => {
      const step = (span, n) => { const raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; };
      const sx = step(P.v.x[1] - P.v.x[0], w < 500 ? 5 : 8), sy = step(P.v.y[1] - P.v.y[0], 6), L = P.pad.l, R = w - P.pad.r, T = P.pad.t, B = h - P.pad.b;
      g.lineWidth = 1; g.strokeStyle = K.grid; g.beginPath();
      for (let x = Math.ceil(P.v.x[0] / sx) * sx; x <= P.v.x[1] + 1e-12; x += sx) { g.moveTo(P.X(x), T); g.lineTo(P.X(x), B); }
      for (let y = Math.ceil(P.v.y[0] / sy) * sy; y <= P.v.y[1] + 1e-12; y += sy) { g.moveTo(L, P.Y(y)); g.lineTo(R, P.Y(y)); }
      g.stroke(); g.strokeStyle = K.axis; g.lineWidth = 1.3; g.beginPath(); const ay = cl(P.Y(0), T, B), ax = cl(P.X(0), L, R); g.moveTo(L, ay); g.lineTo(R, ay); g.moveTo(ax, T); g.lineTo(ax, B); g.stroke();
      g.fillStyle = K.dim; g.font = '12px Jost, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top'; const lab = v => String(+v.toPrecision(4)).replace('-', '−');
      for (let x = Math.ceil(P.v.x[0] / sx) * sx; x <= P.v.x[1] + 1e-12; x += sx) if (Math.abs(x) > sx / 2) g.fillText(lab(x), P.X(x), Math.min(B + 6, ay + 5));
      g.textAlign = 'right'; g.textBaseline = 'middle'; for (let y = Math.ceil(P.v.y[0] / sy) * sy; y <= P.v.y[1] + 1e-12; y += sy) if (Math.abs(y) > sy / 2) g.fillText(lab(y), Math.max(L - 4, ax - 5), P.Y(y));
    };
    P.curve = (f, col, wd, dash) => {
      const n = Math.max(200, Math.round(w)), span = P.v.y[1] - P.v.y[0]; g.save(); g.beginPath(); g.rect(P.pad.l, P.pad.t, w - P.pad.l - P.pad.r, h - P.pad.t - P.pad.b); g.clip();
      g.strokeStyle = col; g.lineWidth = wd || 2.4; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); let pen = false, py = 0;
      for (let k = 0; k <= n; k++) { const x = P.v.x[0] + (P.v.x[1] - P.v.x[0]) * k / n; let y; try { y = f(x); } catch (e) { y = NaN; } if (!isFinite(y) || Math.abs(y) > 1e6 || (pen && Math.abs(y - py) > 3 * span)) { pen = false; py = y; continue; } const X = P.X(x), Y = P.Y(y); if (pen) g.lineTo(X, Y); else g.moveTo(X, Y); pen = true; py = y; }
      g.stroke(); g.restore();
    };
    P.dot = (x, y, r, col, hollow) => { if (!isFinite(x) || !isFinite(y)) return; g.beginPath(); g.arc(P.X(x), P.Y(y), r, 0, 7); if (hollow) { g.fillStyle = '#fff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = col; g.stroke(); } else { g.fillStyle = col; g.fill(); } };
    P.line = (x1, y1, x2, y2, col, wd, dash) => { g.save(); g.beginPath(); g.rect(P.pad.l, P.pad.t, w - P.pad.l - P.pad.r, h - P.pad.t - P.pad.b); g.clip(); g.strokeStyle = col; g.lineWidth = wd || 2; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(P.X(x1), P.Y(y1)); g.lineTo(P.X(x2), P.Y(y2)); g.stroke(); g.restore(); };
    let ro = null; if (window.ResizeObserver) { ro = new ResizeObserver(() => P.redraw()); ro.observe(canvas); }
    P.destroy = () => { if (ro) ro.disconnect(); cancelAnimationFrame(raf); };
    return P;
  }
  function autoY(f, x0, x1, lo, hi) {
    const ys = []; for (let k = 0; k <= 240; k++) { const y = f(x0 + (x1 - x0) * k / 240); if (isFinite(y)) ys.push(y); }
    if (!ys.length) return [-3, 3]; ys.sort((a, b) => a - b); let a = ys[Math.floor(ys.length * 0.03)], b = ys[Math.ceil(ys.length * 0.97) - 1];
    a = Math.min(a, 0); b = Math.max(b, 0); if (b - a < 1e-6) { a -= 1; b += 1; } const p = (b - a) * 0.14; return [cl(a - p, lo || -60, 0), cl(b + p, 0, hi || 60)];
  }
  function simpson(f, a, b, n) { n = n || 2000; const h = (b - a) / n; let s = 0; for (let k = 0; k <= n; k++) { let y = f(a + k * h); if (!isFinite(y)) y = (f(a + k * h + h * 1e-4) + f(a + k * h - h * 1e-4)) / 2; s += (k === 0 || k === n ? 1 : k % 2 ? 4 : 2) * (isFinite(y) ? y : 0); } return s * h / 3; }
  // a fraction close to v, for writing Taylor coefficients (1/120 rather than 0.00833)
  function frac(v) {
    if (!isFinite(v)) return null; if (Math.abs(v) < 1e-14) return [0, 1]; let h1 = 1, h0 = 0, k1 = 0, k0 = 1, x = Math.abs(v);
    for (let i = 0; i < 30; i++) { const a = Math.floor(x), h2 = a * h1 + h0, k2 = a * k1 + k0; h0 = h1; h1 = h2; k0 = k1; k1 = k2; if (k1 > 4e7) return null; if (Math.abs(h1 / k1 - Math.abs(v)) < 1e-11 * Math.max(1, Math.abs(v))) return [Math.sign(v) * h1, k1]; x = 1 / (x - a); if (!isFinite(x)) break; }
    return null;
  }
  function polyTex(c, a) {
    const xa = Math.abs(a) < 1e-12 ? 'x' : `(x ${a > 0 ? '-' : '+'} ${fmtShort(Math.abs(a))})`; let s = '';
    c.forEach((v, k) => {
      if (!isFinite(v) || Math.abs(v) < 1e-13) return; const fr = frac(v), neg = v < 0, mag = Math.abs(v);
      let coef = fr ? (fr[1] === 1 ? String(Math.abs(fr[0])) : `\\tfrac{${Math.abs(fr[0])}}{${fr[1]}}`) : fmtShort(mag);
      const pow = k === 0 ? '' : k === 1 ? xa : `${xa}^{${k}}`; if (k > 0 && coef === '1') coef = '';
      s += (s ? (neg ? ' - ' : ' + ') : (neg ? '-' : '')) + coef + pow;
    });
    return s || '0';
  }
  const fmtShort = v => String(+v.toPrecision(5));

  /* ---------- shared controls ---------- */
  function fnPicker(id, presets, onPick, vars) {
    const html = `<div class="lab-fns" role="group" aria-label="Choose a function">${presets.map((p, i) => `<button type="button" class="chip${i ? '' : ' is-on'}" data-fi="${i}">${tx(p[1], false)}</button>`).join('')}</div>
      <label class="lab-own"><span>Or type your own</span><span class="lab-own-row"><input id="${id}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. x^3 - 2x" aria-describedby="${id}-p"><button type="button" class="btn small" data-own>Plot</button></span><span class="lab-pre" id="${id}-p" aria-live="polite"></span></label>`;
    const bind = root => {
      const inp = $('#' + id, root), pre = $('#' + id + '-p', root);
      const pickBtn = b => { $$('.lab-fns .chip', root).forEach(x => x.classList.toggle('is-on', x === b)); };
      root.addEventListener('click', e => { const b = e.target.closest('[data-fi]'); if (b) { pickBtn(b); inp.value = ''; pre.textContent = ''; onPick(presets[+b.dataset.fi]); } if (e.target.closest('[data-own]')) own(); });
      const own = () => { const s = inp.value.trim(); if (!s) return; try { const f = BMath.fn(s, vars || ['x']); pre.innerHTML = tx((vars && vars[0] === 'n' ? 'a_n = ' : vars && vars.length > 1 ? 'f(x,y) = ' : 'f(x) = ') + f.tex(), false); pickBtn(null); onPick([s, f.tex()]); } catch (er) { pre.innerHTML = `<span class="mx-err">${esc(er.message)}</span>`; } };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); own(); } });
      inp.addEventListener('input', () => { const s = inp.value.trim(); if (!s) { pre.textContent = ''; return; } try { pre.innerHTML = tx(BMath.toTex(s, { vars: vars || ['x'] }), false); } catch (er) { pre.innerHTML = `<span class="mx-err">${esc(er.message)}</span>`; } });
    };
    return { html, bind };
  }
  const slider = (id, lab, min, max, step, val) => `<label class="lab-sl" for="${id}"><span>${lab} <b id="${id}-v"></b></span><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
  function frame(el, title, note, ctl) {
    el.className = 'lab'; let uid = 'L' + Math.random().toString(36).slice(2, 7);
    el.innerHTML = `<div class="lab-head"><span class="lab-tag">Lab</span><h3>${title}</h3></div><div class="lab-body"><div class="lab-plot"><canvas aria-hidden="true"></canvas><p class="lab-read" aria-live="polite"></p></div><div class="lab-ctl">${ctl(uid)}</div></div><p class="lab-note">${note}</p>`;
    return { uid, canvas: $('canvas', el), read: $('.lab-read', el), ctl: $('.lab-ctl', el) };
  }

  /* ---------- tangent: the function explorer ---------- */
  function tangent(el) {
    const PRE = [['x^2', 'x^2', [-3, 3]], ['x^3 - 3x', 'x^3-3x', [-2.6, 2.6]], ['sin(x)', '\\sin x', [-6.5, 6.5]], ['e^x', 'e^x', [-3, 2.2]], ['ln(x)', '\\ln x', [-0.5, 6]], ['abs(x)', '|x|', [-3, 3]]];
    let f = BMath.fn(PRE[0][0]), xr = PRE[0][2], a = 1, hh = 1, showD = false, showS = true;
    const F = frame(el, 'Function explorer', 'Drag the point along the curve (or use the slider). The dashed line is the secant to a point h further on; as h shrinks it turns into the tangent, whose slope is the derivative.', id => fnPicker(id + 'f', PRE.map(p => [p[0], p[1]]), p => setF(p[0]), ['x']).html + slider(id + 'a', 'Point a =', -3, 3, 0.01, 1) + slider(id + 'h', 'Secant step h =', 0.001, 2, 0.001, 1) + `<div class="lab-tg"><label><input type="checkbox" data-tg="s" checked> secant</label><label><input type="checkbox" data-tg="d"> graph of f′</label></div>`);
    const ia = $('#' + F.uid + 'a', el), ih = $('#' + F.uid + 'h', el);
    fnPicker(F.uid + 'f', PRE.map(p => [p[0], p[1]]), p => setF(p[0]), ['x']).bind(F.ctl);
    function setF(src) { try { f = BMath.fn(src); } catch (e) { return; } const pr = PRE.find(p => p[0] === src); xr = pr ? pr[2] : [-4, 4]; ia.min = xr[0]; ia.max = xr[1]; a = cl(a, xr[0], xr[1]); if (!isFinite(f(a))) a = (xr[0] + xr[1]) / 2 + 0.37; ia.value = a; P.v = { x: xr.slice(), y: autoY(f, xr[0], xr[1]) }; P.redraw(); }
    const P = plotter(F.canvas, P => {
      P.axes(); if (showD) P.curve(x => f.d(x), K.blue, 1.8, [6, 5]); P.curve(f, K.ink, 2.6);
      const y = f(a), m = f.d(a), b = a + hh, yb = f(b);
      if (showS && isFinite(yb) && isFinite(y)) { const s = (yb - y) / hh; P.line(P.v.x[0], y + s * (P.v.x[0] - a), P.v.x[1], y + s * (P.v.x[1] - a), K.rose, 1.6, [7, 6]); P.dot(b, yb, 4.5, K.rose); }
      if (isFinite(m) && isFinite(y)) P.line(P.v.x[0], y + m * (P.v.x[0] - a), P.v.x[1], y + m * (P.v.x[1] - a), K.gold, 2.4);
      P.dot(a, y, 7, K.gold2); P.dot(a, y, 3, '#fff');
      $('#' + F.uid + 'a-v', el).textContent = fmt(a); $('#' + F.uid + 'h-v', el).textContent = fmt(hh);
      F.read.innerHTML = `${tx(`f(${fmtShort(a)}) = ${isFinite(y) ? fmtShort(y) : '\\text{undefined}'}`, false)} · ${tx(`f'(${fmtShort(a)}) ${isFinite(m) ? '= ' + fmtShort(m) : '\\text{ does not exist}'}`, false)}${showS && isFinite(yb) && isFinite(y) ? ` · secant slope ${tx(`\\frac{f(a+h)-f(a)}{h} = ${fmtShort((yb - y) / hh)}`, false)}` : ''}`;
    });
    ia.addEventListener('input', () => { a = +ia.value; P.redraw(); }); ih.addEventListener('input', () => { hh = +ih.value; P.redraw(); });
    F.ctl.addEventListener('change', e => { const t = e.target.closest('[data-tg]'); if (!t) return; if (t.dataset.tg === 'd') showD = t.checked; else showS = t.checked; P.redraw(); });
    // drag the point: horizontal drags move it; vertical swipes still scroll the page on a phone
    let drag = false; F.canvas.style.touchAction = 'pan-y';
    F.canvas.addEventListener('pointerdown', e => { const r = F.canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, y = f(a); if (Math.hypot(px - P.X(a), py - P.Y(y)) < 34 || e.pointerType === 'mouse') { drag = true; try { F.canvas.setPointerCapture(e.pointerId); } catch (er) { } move(e); } });
    const move = e => { if (!drag) return; const r = F.canvas.getBoundingClientRect(); a = cl(P.ix(e.clientX - r.left), +ia.min, +ia.max); ia.value = a; P.redraw(); };
    F.canvas.addEventListener('pointermove', move); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => F.canvas.addEventListener(ev, () => { drag = false; }));
    setF(PRE[0][0]); return () => P.destroy();
  }

  /* ---------- riemann sums ---------- */
  function riemann(el) {
    const PRE = [['x^2', 'x^2', 0, 2], ['sin(x)', '\\sin x', 0, PI], ['e^x', 'e^x', 0, 1], ['1/x', '\\tfrac1x', 1, 3], ['sqrt(1-x^2)', '\\sqrt{1-x^2}', -1, 1]];
    let f = BMath.fn('x^2'), A = 0, B = 2, n = 8, how = 'left', exact = 0;
    const F = frame(el, 'Riemann sums', 'Rectangles under the curve: their total area is a Riemann sum. As n grows the sum approaches the definite integral, the exact signed area.', id => fnPicker(id + 'f', PRE.map(p => [p[0], p[1]]), p => setF(p[0]), ['x']).html + `<div class="lab-ab"><label>a <input id="${id}A" type="text" inputmode="decimal" value="0"></label><label>b <input id="${id}B" type="text" inputmode="decimal" value="2"></label></div>` + slider(id + 'n', 'Rectangles n =', 1, 100, 1, 8) + `<div class="seg" role="group" aria-label="Sample point">${['left', 'right', 'mid', 'trapezoid'].map(m => `<button type="button" data-how="${m}" class="${m === 'left' ? 'is-on' : ''}">${m === 'mid' ? 'midpoint' : m}</button>`).join('')}</div>`);
    fnPicker(F.uid + 'f', PRE.map(p => [p[0], p[1]]), p => setF(p[0]), ['x']).bind(F.ctl);
    const iA = $('#' + F.uid + 'A', el), iB = $('#' + F.uid + 'B', el), iN = $('#' + F.uid + 'n', el);
    function setF(src) { try { f = BMath.fn(src); } catch (e) { return; } const pr = PRE.find(p => p[0] === src); if (pr) { A = pr[2]; B = pr[3]; iA.value = fmtShort(A); iB.value = pr[0] === 'sin(x)' ? 'pi' : fmtShort(B); } view(); }
    function view() { const span = Math.max(0.5, B - A), x0 = Math.min(A, B) - span * 0.25, x1 = Math.max(A, B) + span * 0.25; P.v = { x: [x0, x1], y: autoY(f, x0, x1) }; exact = simpson(f, A, B); P.redraw(); }
    const P = plotter(F.canvas, P => {
      P.axes(); const g = P.g, w = (B - A) / n; let sum = 0;
      for (let i = 0; i < n; i++) {
        const xl = A + i * w, xr = xl + w;
        if (how === 'trapezoid') { const yl = f(xl), yr = f(xr); if (!isFinite(yl) || !isFinite(yr)) continue; sum += (yl + yr) / 2 * w; g.beginPath(); g.moveTo(P.X(xl), P.Y(0)); g.lineTo(P.X(xl), P.Y(yl)); g.lineTo(P.X(xr), P.Y(yr)); g.lineTo(P.X(xr), P.Y(0)); g.closePath(); g.fillStyle = K.rect; g.fill(); g.strokeStyle = 'rgba(47,107,79,.6)'; g.lineWidth = 1; g.stroke(); continue; }
        const xs = how === 'right' ? xr : how === 'mid' ? (xl + xr) / 2 : xl, y = f(xs); if (!isFinite(y)) continue; sum += y * w;
        const X0 = P.X(xl), X1 = P.X(xr), Y0 = P.Y(0), Y1 = P.Y(y); g.fillStyle = K.rect; g.fillRect(Math.min(X0, X1), Math.min(Y0, Y1), Math.abs(X1 - X0), Math.abs(Y1 - Y0)); g.strokeStyle = 'rgba(47,107,79,.6)'; g.lineWidth = 1; g.strokeRect(Math.min(X0, X1), Math.min(Y0, Y1), Math.abs(X1 - X0), Math.abs(Y1 - Y0));
        if (n <= 40) P.dot(xs, y, 2.6, K.blue);
      }
      P.curve(f, K.ink, 2.6);
      $('#' + F.uid + 'n-v', el).textContent = n;
      F.read.innerHTML = `${how} sum with ${n}: <b>${fmt(sum)}</b> · ${tx(`\\int_{${fmtShort(A)}}^{${fmtShort(B)}} f(x)\\,dx \\approx ${fmtShort(exact)}`, false)} · error ${fmt(Math.abs(sum - exact))}`;
    });
    const rd = () => { const a = BMath.number(iA.value), b = BMath.number(iB.value); if (isFinite(a) && isFinite(b) && a !== b) { A = a; B = b; view(); } };
    iA.addEventListener('change', rd); iB.addEventListener('change', rd); iN.addEventListener('input', () => { n = +iN.value; P.redraw(); });
    F.ctl.addEventListener('click', e => { const b = e.target.closest('[data-how]'); if (!b) return; how = b.dataset.how; $$('[data-how]', F.ctl).forEach(x => x.classList.toggle('is-on', x === b)); P.redraw(); });
    setF('x^2'); return () => P.destroy();
  }

  /* ---------- taylor polynomials ---------- */
  function taylor(el) {
    const PRE = [['sin(x)', '\\sin x'], ['cos(x)', '\\cos x'], ['e^x', 'e^x'], ['ln(1+x)', '\\ln(1+x)'], ['1/(1-x)', '\\tfrac{1}{1-x}'], ['atan(x)', '\\arctan x'], ['sqrt(1+x)', '\\sqrt{1+x}']];
    let f = BMath.fn('sin(x)'), a = 0, N = 3, px = 1;
    const F = frame(el, 'Taylor polynomials', 'The Taylor polynomial of degree n matches the function and its first n derivatives at the centre a. Raise the degree and watch where it hugs the curve, and where it does not.', id => fnPicker(id + 'f', PRE, p => setF(p[0]), ['x']).html + slider(id + 'n', 'Degree n =', 0, 15, 1, 3) + slider(id + 'a', 'Centre a =', -2, 2, 0.05, 0) + slider(id + 'x', 'Check at x =', -4, 4, 0.01, 1) + `<div class="lab-poly" aria-live="polite"></div>`);
    fnPicker(F.uid + 'f', PRE, p => setF(p[0]), ['x']).bind(F.ctl);
    const iN = $('#' + F.uid + 'n', el), iA = $('#' + F.uid + 'a', el), iX = $('#' + F.uid + 'x', el), poly = $('.lab-poly', el);
    let coef = [];
    function setF(src) { try { f = BMath.fn(src); } catch (e) { return; } if (!isFinite(f(a))) { a = 0; iA.value = 0; } P.v = { x: [-5, 5], y: autoY(f, -5, 5, -4, 4) }; calc(); }
    function calc() { try { coef = f.taylor(a, N); } catch (e) { coef = []; } poly.innerHTML = coef.length && coef.every(isFinite) ? tx('T_{' + N + '}(x) = ' + polyTex(coef, a), true) : '<span class="mx-err">This function has no Taylor polynomial at this centre.</span>'; P.redraw(); }
    const T = x => { let s = 0, p = 1; for (let k = 0; k < coef.length; k++) { s += coef[k] * p; p *= x - a; } return s; };
    const P = plotter(F.canvas, P => {
      P.axes(); P.curve(f, K.ink, 2.6); if (coef.length && coef.every(isFinite)) P.curve(T, K.gold, 2.6);
      P.dot(a, f(a), 5.5, K.gold2); P.line(px, P.v.y[0], px, P.v.y[1], 'rgba(185,72,60,.5)', 1.2, [4, 5]);
      $('#' + F.uid + 'n-v', el).textContent = N; $('#' + F.uid + 'a-v', el).textContent = fmtShort(a); $('#' + F.uid + 'x-v', el).textContent = fmtShort(px);
      const fx = f(px), tv = T(px); F.read.innerHTML = `at x = ${fmtShort(px)}: f = ${fmt(fx)}, T<sub>${N}</sub> = ${fmt(tv)}, error ${fmt(Math.abs(fx - tv))}`;
    });
    iN.addEventListener('input', () => { N = +iN.value; calc(); }); iA.addEventListener('input', () => { a = +iA.value; calc(); }); iX.addEventListener('input', () => { px = +iX.value; P.redraw(); });
    setF('sin(x)'); return () => P.destroy();
  }

  /* ---------- series ---------- */
  function series(el) {
    const PRE = [['1/n^2', '\\sum \\tfrac{1}{n^2}', 1, PI * PI / 6, '\\tfrac{\\pi^2}{6}'], ['1/n', '\\sum \\tfrac1n', 1, null, '\\text{diverges}'], ['(-1)^(n+1)/n', '\\sum \\tfrac{(-1)^{n+1}}{n}', 1, Math.LN2, '\\ln 2'], ['1/2^n', '\\sum \\tfrac{1}{2^n}', 1, 1, '1'], ['1/n!', '\\sum_{n\\ge0} \\tfrac{1}{n!}', 0, Math.E, 'e'], ['(-1)^n/(2n+1)', '\\sum_{n\\ge0} \\tfrac{(-1)^n}{2n+1}', 0, PI / 4, '\\tfrac{\\pi}{4}']];
    let pre = PRE[0], f = BMath.fn('1/n^2', ['n']), N = 20;
    const F = frame(el, 'Series: partial sums', 'Bars are the terms; gold dots are the partial sums. A series converges when its partial sums settle down to a limit. Terms tending to zero is necessary but, as the harmonic series shows, not enough.', id => fnPicker(id + 'f', PRE.map(p => [p[0], p[1]]), p => setF(p[0]), ['n']).html + slider(id + 'n', 'Terms N =', 1, 200, 1, 20));
    fnPicker(F.uid + 'f', PRE.map(p => [p[0], p[1]]), p => setF(p[0]), ['n']).bind(F.ctl);
    const iN = $('#' + F.uid + 'n', el);
    function setF(src) { try { f = BMath.fn(src, ['n']); } catch (e) { return; } pre = PRE.find(p => p[0] === src) || [src, '', 1, null, '']; P.redraw(); }
    const P = plotter(F.canvas, P => {
      const n0 = pre[2], terms = [], sums = []; let S = 0; for (let n = n0; n < n0 + N; n++) { const v = f(n); terms.push(v); S += isFinite(v) ? v : 0; sums.push(S); }
      const vals = sums.concat(terms, pre[3] != null ? [pre[3]] : [], [0]).filter(isFinite); let lo = Math.min(...vals), hi = Math.max(...vals); if (hi - lo < 1e-9) hi = lo + 1; const pad = (hi - lo) * 0.1;
      P.v = { x: [n0 - 0.8, n0 + N - 0.2], y: [lo - pad, hi + pad] }; P.axes(); const g = P.g, bw = Math.max(1.5, (P.w - 60) / N * 0.5);
      terms.forEach((v, i) => { if (!isFinite(v)) return; g.fillStyle = 'rgba(47,107,79,.45)'; const y0 = P.Y(0), y1 = P.Y(v); g.fillRect(P.X(n0 + i) - bw / 2, Math.min(y0, y1), bw, Math.abs(y1 - y0)); });
      if (pre[3] != null) P.line(P.v.x[0], pre[3], P.v.x[1], pre[3], K.rose, 1.4, [6, 5]);
      g.strokeStyle = 'rgba(168,116,28,.55)'; g.lineWidth = 1.4; g.beginPath(); sums.forEach((s, i) => { const X = P.X(n0 + i), Y = P.Y(s); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.stroke();
      sums.forEach((s, i) => P.dot(n0 + i, s, N > 80 ? 2 : 3.4, K.gold2));
      $('#' + F.uid + 'n-v', el).textContent = N;
      F.read.innerHTML = `${tx(`S_{${n0 + N - 1}} = \\sum_{n=${n0}}^{${n0 + N - 1}} a_n = ${fmtShort(S)}`, false)}${pre[3] != null ? ` · sum ${tx(pre[4], false)} ≈ ${fmtShort(pre[3])} · gap ${fmt(Math.abs(pre[3] - S))}` : pre[4] ? ` · ${tx(pre[4], false)}` : ''}`;
    });
    iN.addEventListener('input', () => { N = +iN.value; P.redraw(); });
    setF('1/n^2'); return () => P.destroy();
  }

  /* ---------- limit zoom ---------- */
  function limit(el) {
    const PRE = [['sin(x)/x', '\\tfrac{\\sin x}{x}', 0], ['(x^2-1)/(x-1)', '\\tfrac{x^2-1}{x-1}', 1], ['(1+x)^(1/x)', '(1+x)^{1/x}', 0], ['(e^x-1)/x', '\\tfrac{e^x-1}{x}', 0], ['(1-cos(x))/x^2', '\\tfrac{1-\\cos x}{x^2}', 0], ['x sin(1/x)', 'x\\sin\\tfrac1x', 0], ['abs(x)/x', '\\tfrac{|x|}{x}', 0]];
    let f = BMath.fn(PRE[0][0]), a = 0, z = 1;
    const F = frame(el, 'Limit zoom', 'Zoom in towards x = a. The function need not be defined at a: the limit is about the values nearby, from both sides. If the two sides disagree, there is no limit.', id => fnPicker(id + 'f', PRE.map(p => [p[0], p[1]]), p => setF(p[0]), ['x']).html + `<div class="lab-ab"><label>a <input id="${id}A" type="text" inputmode="decimal" value="0"></label></div>` + slider(id + 'z', 'Zoom', 0, 3, 0.01, 0) + `<div class="lab-tab" aria-live="polite"></div>`);
    fnPicker(F.uid + 'f', PRE.map(p => [p[0], p[1]]), p => setF(p[0]), ['x']).bind(F.ctl);
    const iA = $('#' + F.uid + 'A', el), iZ = $('#' + F.uid + 'z', el), tab = $('.lab-tab', el);
    function setF(src) { try { f = BMath.fn(src); } catch (e) { return; } const pr = PRE.find(p => p[0] === src); if (pr) { a = pr[2]; iA.value = a; } table(); P.redraw(); }
    const side = s => { const v = [1e-4, 1e-5, 1e-6].map(h => f(a + s * h)).filter(isFinite); return v.length ? v[v.length - 1] : NaN; };
    function table() {
      const hs = [0.1, 0.01, 0.001, 0.0001], L = side(-1), R = side(1), same = isFinite(L) && isFinite(R) && Math.abs(L - R) < 1e-3 * Math.max(1, Math.abs(L));
      tab.innerHTML = `<table><thead><tr><th scope="col">x</th><th scope="col">f(x)</th><th scope="col">x</th><th scope="col">f(x)</th></tr></thead><tbody>${hs.map(h => `<tr><td>${fmtShort(a - h)}</td><td>${fmt(f(a - h))}</td><td>${fmtShort(a + h)}</td><td>${fmt(f(a + h))}</td></tr>`).join('')}</tbody></table><p>${same ? `Both sides approach about <b>${fmtShort((L + R) / 2)}</b>.` : `Left side → ${fmt(L)}, right side → ${fmt(R)}: ${isFinite(L) && isFinite(R) ? 'they differ, so the limit does not exist.' : 'no finite limit.'}`}</p>`;
    }
    const P = plotter(F.canvas, P => {
      const L = side(-1), R = side(1), Lm = isFinite(L) && isFinite(R) ? (L + R) / 2 : isFinite(L) ? L : isFinite(R) ? R : 0, k = Math.pow(10, -z);
      P.v = { x: [a - 4 * k, a + 4 * k], y: [Lm - 2.4 * k, Lm + 2.4 * k] }; P.axes(); P.curve(f, K.ink, 2.6);
      P.line(P.v.x[0], Lm, P.v.x[1], Lm, 'rgba(168,116,28,.45)', 1.2, [4, 5]); P.line(a, P.v.y[0], a, P.v.y[1], 'rgba(185,72,60,.35)', 1.2, [4, 5]);
      if (isFinite(L) && isFinite(R) && Math.abs(L - R) < 1e-3 * Math.max(1, Math.abs(L))) P.dot(a, Lm, 6, K.gold, true); else { P.dot(a, L, 5.5, K.blue, true); P.dot(a, R, 5.5, K.green, true); }
      $('#' + F.uid + 'z-v', el).textContent = '×' + fmtShort(Math.pow(10, z));
      F.read.innerHTML = `window: x from ${fmtShort(P.v.x[0])} to ${fmtShort(P.v.x[1])}`;
    });
    iA.addEventListener('change', () => { const v = BMath.number(iA.value); if (isFinite(v)) { a = v; table(); P.redraw(); } }); iZ.addEventListener('input', () => { z = +iZ.value; P.redraw(); });
    setF(PRE[0][0]); return () => P.destroy();
  }

  /* ---------- surface: z = f(x, y) in 3D, with level curves, the tangent plane and the gradient ---------- */
  function surface(el) {
    const PRE = [['x^2 + y^2', 'x^2+y^2'], ['x^2 - y^2', 'x^2-y^2'], ['sin(x) cos(y)', '\\sin x\\cos y'], ['exp(-(x^2+y^2))', 'e^{-(x^2+y^2)}'], ['x y', 'xy'], ['x^3 - 3 x y^2', 'x^3-3xy^2']];
    let f = BMath.fn(PRE[0][0], ['x', 'y']), a = 0.8, b = 0.5, yaw = -0.75, pit = 0.55, show = { c: true, p: true, g: true };
    const R = 2, N = 24;
    const F = frame(el, 'Surface explorer', 'Drag sideways to turn the surface. The gold plane is the tangent plane at the point; the arrow on the floor is the gradient, which points uphill, across the level curves.', id => fnPicker(id + 'f', PRE, p => setF(p[0]), ['x', 'y']).html + slider(id + 'a', 'Point x =', -R, R, 0.01, a) + slider(id + 'b', 'Point y =', -R, R, 0.01, b) + `<div class="lab-tg"><label><input type="checkbox" data-tg="c" checked> level curves</label><label><input type="checkbox" data-tg="p" checked> tangent plane</label><label><input type="checkbox" data-tg="g" checked> gradient</label></div>`);
    fnPicker(F.uid + 'f', PRE, p => setF(p[0]), ['x', 'y']).bind(F.ctl);
    F.canvas.classList.add('is-3d');
    const ia = $('#' + F.uid + 'a', el), ib = $('#' + F.uid + 'b', el);
    let Z = [], lo = -1, hi = 1;
    const d = (x, y, k) => { const h = 1e-4; return k ? (f(x, y + h) - f(x, y - h)) / (2 * h) : (f(x + h, y) - f(x - h, y)) / (2 * h); };
    function setF(src) { try { f = BMath.fn(src, ['x', 'y']); } catch (e) { return; } Z = []; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const v = f(-R + 2 * R * i / N, -R + 2 * R * j / N); Z.push(isFinite(v) ? v : NaN); } const fin = Z.filter(isFinite).sort((p, q) => p - q); lo = fin[0] ?? -1; hi = fin[fin.length - 1] ?? 1; if (hi - lo < 1e-9) { lo -= 1; hi += 1; } P.redraw(); }
    const nz = z => -0.6 + 1.2 * (cl(z, lo, hi) - lo) / (hi - lo), z0 = -0.75;
    const RAMP = [[24, 74, 56], [116, 168, 110], [228, 238, 178], [232, 189, 98]], ramp = t => { t = cl(t, 0, 1) * 3; const i = Math.min(2, Math.floor(t)), k = t - i; return RAMP[i].map((v, n) => Math.round(v + (RAMP[i + 1][n] - v) * k)); };
    const P = plotter(F.canvas, P => {
      const g = P.g, w = P.w, h = P.h, S = Math.min(w, h * 1.5) * 0.36, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
      const pr = p => { const X = p[0] * cy - p[1] * sy, Y = p[0] * sy + p[1] * cy; return [w / 2 + X * S, h / 2 + 18 - (p[2] * cp + Y * sp) * S, Y * cp - p[2] * sp]; };
      const nx = x => x / R, L3 = [-0.45, -0.55, 0.7];
      g.fillStyle = '#0e221b'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(228,238,178,.08)'; g.lineWidth = 1; g.beginPath(); for (let k = -4; k <= 4; k++) { [[[k / 4, -1, z0], [k / 4, 1, z0]], [[-1, k / 4, z0], [1, k / 4, z0]]].forEach(([p, q]) => { const A = pr(p), B = pr(q); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); }); } g.stroke();
      if (show.c) { g.strokeStyle = 'rgba(228,238,178,.7)'; g.lineWidth = 1.2; g.beginPath(); for (let l = 1; l <= 8; l++) { const lv = lo + (hi - lo) * l / 9; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const v = [Z[j * (N + 1) + i], Z[j * (N + 1) + i + 1], Z[(j + 1) * (N + 1) + i + 1], Z[(j + 1) * (N + 1) + i]]; if (v.some(x => !isFinite(x))) continue; const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], pts = []; for (let e = 0; e < 4; e++) { const p = v[e], q = v[(e + 1) % 4]; if ((p < lv) !== (q < lv)) { const t = (lv - p) / (q - p); pts.push([c[e][0] + (c[(e + 1) % 4][0] - c[e][0]) * t, c[e][1] + (c[(e + 1) % 4][1] - c[e][1]) * t]); } } if (pts.length >= 2) { const A = pr([-1 + 2 * pts[0][0] / N, -1 + 2 * pts[0][1] / N, z0]), B = pr([-1 + 2 * pts[1][0] / N, -1 + 2 * pts[1][1] / N, z0]); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); } } } g.stroke(); }
      const quads = [];
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([p, q]) => { const z = Z[q * (N + 1) + p]; return isFinite(z) ? [-1 + 2 * p / N, -1 + 2 * q / N, nz(z)] : null; }); if (c.some(x => !x)) continue;
        const e1 = [0, 1, 2].map(k => c[1][k] - c[0][k]), e2 = [0, 1, 2].map(k => c[3][k] - c[0][k]), n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]], nl = Math.hypot(...n) || 1, sh = .5 + .5 * Math.abs((n[0] * L3[0] + n[1] * L3[1] + n[2] * L3[2]) / nl);
        const ps = c.map(pr); quads.push([(ps[0][2] + ps[2][2]) / 2, ps, ramp(((c[0][2] + c[2][2]) / 2 + .6) / 1.2).map(v => Math.round(v * sh))]);
      }
      quads.sort((p, q) => q[0] - p[0]); g.lineWidth = .6; g.strokeStyle = 'rgba(10,25,20,.3)';
      quads.forEach(([, ps, col]) => { g.fillStyle = `rgb(${col.join(',')})`; g.beginPath(); ps.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.stroke(); });
      const z = f(a, b), fx = d(a, b, 0), fy = d(a, b, 1);
      if (isFinite(z)) {
        if (show.p && isFinite(fx) && isFinite(fy)) { const r = .45, c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const x = a + u * r, y = b + v * r; return pr([nx(x), nx(y), nz(z + fx * (x - a) + fy * (y - b))]); }); g.fillStyle = 'rgba(232,189,98,.42)'; g.strokeStyle = '#f5dca2'; g.lineWidth = 1.5; g.beginPath(); c.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.stroke(); }
        const A = pr([nx(a), nx(b), nz(z)]), Fl = pr([nx(a), nx(b), z0]); g.setLineDash([4, 5]); g.strokeStyle = 'rgba(245,220,162,.7)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(Fl[0], Fl[1]); g.stroke(); g.setLineDash([]);
        if (show.g && isFinite(fx) && isFinite(fy) && Math.hypot(fx, fy) > 1e-9) { const m = Math.hypot(fx, fy), E = pr([nx(a) + fx / m * .4, nx(b) + fy / m * .4, z0]), an = Math.atan2(E[1] - Fl[1], E[0] - Fl[0]); g.strokeStyle = '#e8bd62'; g.fillStyle = '#e8bd62'; g.lineWidth = 3; g.beginPath(); g.moveTo(Fl[0], Fl[1]); g.lineTo(E[0], E[1]); g.stroke(); g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(E[0] - 11 * Math.cos(an - .42), E[1] - 11 * Math.sin(an - .42)); g.lineTo(E[0] - 11 * Math.cos(an + .42), E[1] - 11 * Math.sin(an + .42)); g.fill(); }
        g.fillStyle = '#f5dca2'; g.beginPath(); g.arc(A[0], A[1], 6, 0, 7); g.fill();
      }
      $('#' + F.uid + 'a-v', el).textContent = fmtShort(a); $('#' + F.uid + 'b-v', el).textContent = fmtShort(b);
      F.read.innerHTML = `${tx(`f(${fmtShort(a)}, ${fmtShort(b)}) = ${isFinite(z) ? fmtShort(z) : '\\text{undefined}'}`, false)} · ${tx(`f_x = ${fmtShort(fx)},\\ f_y = ${fmtShort(fy)},\\ |\\nabla f| = ${fmtShort(Math.hypot(fx, fy))}`, false)}`;
    });
    ia.addEventListener('input', () => { a = +ia.value; P.redraw(); }); ib.addEventListener('input', () => { b = +ib.value; P.redraw(); });
    F.ctl.addEventListener('change', e => { const t = e.target.closest('[data-tg]'); if (!t) return; show[t.dataset.tg] = t.checked; P.redraw(); });
    let drag = null;
    F.canvas.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, yaw, pit]; try { F.canvas.setPointerCapture(e.pointerId); } catch (er) { } });
    F.canvas.addEventListener('pointermove', e => { if (!drag) return; yaw = drag[2] + (e.clientX - drag[0]) * 0.01; if (e.pointerType === 'mouse') pit = cl(drag[3] + (e.clientY - drag[1]) * 0.006, 0.1, 1.3); P.redraw(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => F.canvas.addEventListener(ev, () => { drag = null; }));
    setF(PRE[0][0]); return () => P.destroy();
  }

  const LABS = { tangent, riemann, taylor, series, limit, surface };
  // which lab belongs to a lecture: "lab" in the tree, else the lecture's title
  function kinds(L) {
    if (!L) return []; if (L.lab) return [].concat(L.lab).filter(k => LABS[k]);
    const t = ((L.title || '') + ' ').toLowerCase();
    if (L.stage && L.stage.track === 'olympiad') return [];   // physics: the films carry the pictures
    if (L.stage && L.stage.id === 'calc3') return /partial|gradient|surface|tangent plane|level|contour|lagrange|extrem|maxim|minim|directional|chain rule|differentiab|limit|several variables|functions of two/.test(t) ? ['surface'] : [];
    if (/taylor|maclaurin|power series/.test(t)) return ['taylor'];
    if (/series|convergence test|ratio test|comparison test|integral test|alternating|sequence/.test(t)) return ['series'];
    if (/riemann|definite integral|area under|fundamental theorem|numerical integration|area between/.test(t)) return ['riemann'];
    if (/tangent|derivative|differentiat|chain rule|product rule|quotient rule|rate of change|linear approx|lineari|mean value|newton|extrem|maxim|minim|optimi|concav|curve sketch|increasing/.test(t)) return ['tangent'];
    if (/limit|squeeze|continuity|epsilon/.test(t) && !/infinity/.test(t)) return ['limit'];
    return [];
  }
  function mount(el, kind) {
    const f = LABS[kind]; if (!f || !window.BMath) { el.remove(); return () => { }; }
    try { return f(el) || (() => { }); } catch (e) { console.warn('Beyond lab', kind, e); el.remove(); return () => { }; }
  }
  window.Labs = { mount, kinds, names: Object.keys(LABS), add: (k, f) => { LABS[k] = f; }, frame, slider };   // more labs plug in with add (js/la-labs.js)
})();
