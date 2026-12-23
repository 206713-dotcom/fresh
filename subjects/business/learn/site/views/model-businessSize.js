/* EcBiz Business — measuring business size (lesson 1.2).
 *
 * Two firms, A and B, compared on the three measures the syllabus accepts: number of employees, sales value and
 * capital employed. Each measure is drawn on its own scale, so the larger firm can change from row to row: A can look
 * larger by employees while B looks larger by sales value. Profit is deliberately absent — it is not a size measure.
 * Starting employees and sales value are the lesson's bakery case (A: 45 staff, £1.2m sales; B: 20 staff, £2.4m);
 * capital employed figures are illustrative. Registered through Models.register() like views/added-value-3d.js, so
 * Models.mount() and Models.clear() treat it as any other live model.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* The same chart palette as models.js. Midnight (html.dark) paints on a dark canvas, so the inks are light there
     and the fills are lifted a step. Picked at draw time, not at script load, because theme-shop.js applies
     html.dark after this file has been parsed. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  const f0 = x => Math.round(x).toLocaleString('en-GB'), f1 = x => (Math.round(x * 10) / 10).toFixed(1);
  /* Slider values are strings such as "1.2", so equal settings give identical floats; the epsilon guards the rest. */
  const cm = (x, y) => x > y + 1e-9 ? 1 : y > x + 1e-9 ? -1 : 0;
  const list = a => a.length <= 1 ? a.join('') : a.length === 2 ? `${a[0]} and ${a[1]}` : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
  const money = v => '£' + f1(v) + 'm';
  let uid = 0;

  function cv(canvas, h) { const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600); canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h }; }
  function txt(g, s, x, y, col, px, al = 'left', w = 500) { g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function rr(g, x, y, w, h, r, col, a = 1) { if (w <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, Math.min(r, h / 2, w / 2)); else g.rect(x, y, w, h); g.fill(); g.restore(); }

  window.Models.register('businessSize', 'Measuring business size', function (root) {
    root.className = 'fig';
    const sid = p => `bmbs${++uid}-${p}`;
    const slider = (label, min, max, step, val, key) => { const i = sid(key); return `<label for="${i}"><span>${label} <b data-out="${key}"></b></span><input id="${i}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`; };
    root.innerHTML = `<div class="fig-head"><h3>Measuring business size</h3><span class="live-dot">Live</span></div>
      <div class="fig-body"><div class="fig-split">
        <canvas role="img" aria-label="Horizontal bar chart comparing Firm A and Firm B by employees, sales value and capital employed"></canvas>
        <div class="ctl">
          ${slider('Firm A employees', 0, 200, 1, 45, 'aEmp')}
          ${slider('Firm A sales value', 0, 5, 0.1, 1.2, 'aSales')}
          ${slider('Firm A capital employed (illustrative)', 0, 5, 0.1, 0.8, 'aCap')}
          ${slider('Firm B employees', 0, 200, 1, 20, 'bEmp')}
          ${slider('Firm B sales value', 0, 5, 0.1, 2.4, 'bSales')}
          ${slider('Firm B capital employed (illustrative)', 0, 5, 0.1, 1, 'bCap')}
          <div class="read"></div>
        </div>
      </div></div>
      <p class="fig-note">Business size can be measured by the number of employees, the value or volume of output and sales, or capital employed. No single measure is perfect: a labour-intensive firm may look large by employees but small by sales value, and vice versa. Profit is not a measure of business size. Starting employees and sales value are the lesson's bakery case; capital employed figures are illustrative.</p>`;
    const body = root.querySelector('.fig-body'), c = root.querySelector('canvas'), read = root.querySelector('.read');
    const S = { aEmp: 45, aSales: 1.2, aCap: 0.8, bEmp: 20, bSales: 2.4, bCap: 1 };
    const w0 = c.clientWidth || c.parentElement.clientWidth || 600;
    const { g, w, h } = cv(c, w0 < 480 ? 340 : 360);
    const PHRASE = { employees: 'employees', sales: 'sales value', capital: 'capital employed' };
    const out = (k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };
    /* Each measure carries its own full-scale value (200 employees, £5m of sales or capital), so every row is read on
       its own scale: that is what lets the ranking differ from row to row. */
    const measures = () => [
      { key: 'employees', name: 'Employees', read: 'Employees', a: S.aEmp, b: S.bEmp, max: 200, f: v => f0(v) },
      { key: 'sales', name: 'Sales value', read: 'Sales value', a: S.aSales, b: S.bSales, max: 5, f: v => money(v) },
      { key: 'capital', name: 'Capital employed', read: 'Capital employed (illustrative)', a: S.aCap, b: S.bCap, max: 5, f: v => money(v) }
    ];

    function draw() {
      const C = dark() ? C_NIGHT : C_DAY;
      g.clearRect(0, 0, w, h);
      const small = w < 480, top = 8, gh = (h - 16) / 3;
      /* Right-hand reserve keeps the value label inside the canvas even when a bar is at full scale. */
      const x0 = small ? 24 : 140, rpad = small ? 8 : 12, res = small ? 56 : 62;
      const maxW = Math.max(40, w - x0 - rpad - res), barH = small ? 22 : 24;
      measures().forEach((d, i) => {
        const gy = top + i * gh, mid = gy + gh / 2, r = cm(d.a, d.b), win = r > 0 ? 'A' : r < 0 ? 'B' : '';
        const vcol = win === 'A' ? C.g : win === 'B' ? C.p : C.ink2, verdict = win ? win + ' larger' : 'Level';
        if (i) { g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(8, gy); g.lineTo(w - 8, gy); g.stroke(); g.restore(); }
        /* Phone width: the measure name heads the row. Wider: it sits in a left column, centred on the two bars. */
        if (small) { txt(g, d.name, 8, gy + 13, C.ink, 12.5, 'left', 700); txt(g, verdict, w - 8, gy + 13, vcol, 12, 'right', 700); }
        else { txt(g, d.name, 12, mid - 10, C.ink, 12.5, 'left', 600); txt(g, verdict, 12, mid + 9, vcol, 12.5, 'left', 700); }
        const yA = small ? gy + 44 : mid - 16, yB = small ? gy + 74 : mid + 16;
        [['A', d.a, yA, C.g], ['B', d.b, yB, C.p]].forEach(([k, v, y, col]) => {
          const isWin = win === k, tie = !win, al = isWin ? 1 : tie ? 0.72 : 0.42;
          rr(g, x0, y - barH / 2, maxW, barH, 6, C.line, 1);
          const len = v <= 0 ? 0 : Math.max(3, maxW * Math.min(1, v / d.max));
          if (len > 0) rr(g, x0, y - barH / 2, len, barH, 6, col, al);
          txt(g, k, small ? 6 : x0 - 12, y, isWin ? col : C.ink3, small ? 11.5 : 12.5, small ? 'left' : 'right', 700);
          txt(g, d.f(v), x0 + len + (small ? 6 : 8), y, isWin ? col : tie ? C.ink : C.ink3, small ? (isWin ? 11.5 : 11) : (isWin ? 12.5 : 12), 'left', isWin ? 700 : 500);
        });
      });
    }

    function ui() {
      out('aEmp', f0(S.aEmp)); out('aSales', money(S.aSales)); out('aCap', money(S.aCap));
      out('bEmp', f0(S.bEmp)); out('bSales', money(S.bSales)); out('bCap', money(S.bCap));
      const M = measures();
      const lines = M.map(d => {
        const r = cm(d.a, d.b);
        return `<span><b>${d.read}:</b> ${r ? `Firm ${r > 0 ? 'A' : 'B'} is larger (A ${d.f(d.a)} · B ${d.f(d.b)})` : `level at ${d.f(d.a)}`}</span>`;
      }).join('');
      const aW = M.filter(d => cm(d.a, d.b) > 0).map(d => PHRASE[d.key]);
      const bW = M.filter(d => cm(d.a, d.b) < 0).map(d => PHRASE[d.key]);
      const ti = M.filter(d => cm(d.a, d.b) === 0).map(d => PHRASE[d.key]);
      let head, say;
      if (aW.length && bW.length) {
        head = 'Split verdict';
        const parts = [`Firm A is larger by ${list(aW)}`, `Firm B is larger by ${list(bW)}`];
        if (ti.length) parts.push(`the firms are level on ${list(ti)}`);
        say = `The measures conflict: ${parts.join('; ')}. No single measure is perfect.`;
      } else if (aW.length || bW.length) {
        const wf = aW.length ? 'A' : 'B', wl = aW.length ? aW : bW;
        head = `Firm ${wf} leads`;
        say = wl.length === 3 ? `All three measures agree: Firm ${wf} is larger here, though no single measure is perfect.` : `Firm ${wf} is larger by ${list(wl)}, and the firms are level on ${list(ti)}.`;
      } else {
        head = 'Level';
        say = 'The two firms are level on all three measures.';
      }
      read.innerHTML = `<span>Which firm is larger?</span><span class="big">${head}</span>${lines}<span>${say}</span><span><b>Profit is not a measure of business size.</b></span><span style="font-size:13px">The lesson's bakery case sets the starting employees and sales value; capital employed figures are illustrative.</span>`;
      body.querySelectorAll('input[type=range][data-k]').forEach(i => { const o = i.parentElement.querySelector('b'); if (o) i.setAttribute('aria-valuetext', o.textContent); });
      draw();
    }

    /* Listeners sit on .fig-body, the same data-k / data-seg conventions models.js's redraw restores. */
    body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const sg = b.parentElement; [...sg.children].forEach(x => x.classList.toggle('is-on', x === b));
      S[sg.dataset.seg] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; ui();
    });
    ui();
  }, ['l1-2']);
})();
