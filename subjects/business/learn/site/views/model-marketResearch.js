/* EcBiz Business — Market research and sampling (lesson 3.2).
 * A live model registered through Models.register() (models.js): a target population of 100 people, a sample
 * drawn from it (representative or biased), the research method chosen, and an illustrative question-wording
 * bar split. Every number on screen is illustrative; the teaching points come from lesson 3.2.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  const TAU = Math.PI * 2;
  /* Same palette as models.js: Daylight on white, Midnight (html.dark) on dark. Picked at draw time. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  const segOn = (value, state) => String(value) === String(state);

  /* Canvas helper with device-pixel scaling, the same shape models.js uses. */
  function cv(canvas, h) {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function txt(g, s, x, y, col, px = 12, al = 'left', w = 500) {
    g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y);
  }
  function rrect(g, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    if (g.roundRect) { g.roundRect(x, y, w, h, rr); return; }
    g.moveTo(x + rr, y); g.lineTo(x + w - rr, y); g.quadraticCurveTo(x + w, y, x + w, y + rr);
    g.lineTo(x + w, y + h - rr); g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    g.lineTo(x + rr, y + h); g.quadraticCurveTo(x, y + h, x, y + h - rr);
    g.lineTo(x, y + rr); g.quadraticCurveTo(x, y, x + rr, y); g.closePath();
  }

  /* The 100 dots are a 10 x 10 grid, index = row * 10 + col. A representative sample takes dots spread as
     widely as possible across the whole grid (farthest-point order), so every sample size reaches all areas.
     A biased sample fills only the left eight columns, so it is clustered in one part of the population. */
  const REP_ORDER = (function () {
    const pts = []; for (let i = 0; i < 100; i++) pts.push([i % 10, Math.floor(i / 10)]);
    const used = new Array(100).fill(false), chosen = [], order = [];
    for (let k = 0; k < 100; k++) {
      let best = 0, bestD = -1;
      for (let i = 0; i < 100; i++) {
        if (used[i]) continue;
        let d = 0;
        if (chosen.length) { d = Infinity; for (let j = 0; j < chosen.length; j++) { const dx = pts[i][0] - chosen[j][0], dy = pts[i][1] - chosen[j][1], dd = dx * dx + dy * dy; if (dd < d) d = dd; } }
        if (d > bestD) { bestD = d; best = i; }
      }
      used[best] = true; chosen.push(pts[best]); order.push(best);
    }
    return order;
  })();
  const BIAS_ORDER = (function () {
    const a = []; for (let col = 0; col < 8; col++) for (let row = 0; row < 10; row++) a.push(row * 10 + col);
    return a;
  })();

  /* Lesson 3.2: primary methods and secondary sources, with the lesson's own notes where it gives them. */
  const METHODS = {
    primary: [
      ['quest', 'Questionnaire', 'A large survey is better for measuring a market.'],
      ['int', 'Interview', 'Asks customers questions to collect new data.'],
      ['focus', 'Focus group', 'Detailed reactions and reasons from a small group of relevant customers, at moderate cost.'],
      ['obs', 'Observation', 'Collects new data by watching and recording what customers do.']
    ],
    secondary: [
      ['web', 'Competitor websites', 'Existing information published by competitors.'],
      ['gov', 'Government statistics', 'Existing official statistics published by government.'],
      ['report', 'Market report', 'An existing report about a market.'],
      ['trade', 'Trade magazine', 'An existing magazine for people in a trade or industry.']
    ]
  };
  const TRAIT = {
    primary: 'Specific and current, but can be expensive and biased.',
    secondary: 'Often quicker and cheaper, but may be outdated or not specific.'
  };
  /* Illustrative question wording and response splits (not real data). */
  const WORDING = [
    { name: 'Neutral', q: 'How would you rate the price of this product?', agree: 42 },
    { name: 'Leading', q: 'Wouldn’t you agree this product is great value?', agree: 76 }
  ];

  window.Models.register('marketResearch', 'Market research and sampling', function (root) {
    /* One scoped style: Midnight's control pills need a dark surface for unselected buttons, and the read-out
       uses a hairline between its blocks. Daylight is untouched. */
    if (!document.getElementById('bm-marketResearch-css')) {
      const st = document.createElement('style');
      st.id = 'bm-marketResearch-css';
      st.textContent = '.mr-body .read .mr-sep { border-top: 1px solid var(--line-2); padding-top: 8px; margin-top: 2px; }'
        + 'html.dark .mr-body .ctl .seg { background: rgba(232,240,235,.06); }'
        + 'html.dark .mr-body .ctl .seg button:not(.is-on) { background: var(--card); color: var(--ink); border-color: var(--line); }';
      document.head.appendChild(st);
    }

    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>Market research and sampling</h3><span class="live-dot">Live</span></div>
      <div class="fig-body mr-body"></div>
      <p class="fig-note">Market research reduces the risk of launching a product customers do not want: it can identify customer needs, estimate demand, test prices and monitor competitors. Primary research collects new data that is specific and current but can be expensive and biased; secondary research uses existing data that is quicker and cheaper but may be outdated or not specific. A larger, more representative sample improves reliability, and leading questions can distort responses. Sample, reliability and response figures are illustrative.</p>`;
    const body = root.querySelector('.fig-body');
    const S = { n: 24, bias: 0, rtype: 'primary', method: 'quest', wording: 0 };

    const slider = (label, min, max, step, val, key) => `<label for="bm-mr-${key}"><span>${label} <b data-out="${key}"></b></span><input id="bm-mr-${key}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
    const pick = (label, list, on, key) => `<div class="cf-field"><span class="cf-flab" id="bm-mr-l${key}">${label}</span><div class="seg" role="group" aria-labelledby="bm-mr-l${key}" data-seg="${key}">${list.map(([v, t]) => `<button type="button" data-v="${v}" class="${segOn(v, on) ? 'is-on' : ''}">${t}</button>`).join('')}</div></div>`;
    const items = t => METHODS[t].map(m => [m[0], m[1]]);

    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">
        ${slider('Sample size', 5, 80, 1, S.n, 'n')}
        ${pick('Sample', [[0, 'Representative'], [1, 'Biased']], S.bias, 'bias')}
        ${pick('Research type', [['primary', 'Primary'], ['secondary', 'Secondary']], S.rtype, 'rtype')}
        ${pick('Method', items(S.rtype), S.method, 'method')}
        ${pick('Question wording', [[0, 'Neutral'], [1, 'Leading']], S.wording, 'wording')}
        <div class="read"></div></div></div>`;

    const c = body.querySelector('canvas'), read = body.querySelector('.read'), rail = body.querySelector('.ctl');
    let { g, w, h } = cv(c, 486);
    const wide = w >= 430;
    const out = (k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };

    function sampleSet() {
      const order = S.bias ? BIAS_ORDER : REP_ORDER, set = new Set();
      for (let i = 0; i < S.n && i < order.length; i++) set.add(order[i]);
      return set;
    }
    function relInfo(C) {
      if (S.bias) return { label: 'Low — biased sample', col: C.red, note: 'The sample is clustered in one part of the population, so it is not representative and the results may be misleading.' };
      if (S.n < 15) return { label: 'Low', col: C.red, note: 'A small sample is less likely to represent the target population.' };
      if (S.n < 40) return { label: 'Moderate', col: C.gold, note: 'A larger, more representative sample improves reliability.' };
      return { label: 'Higher', col: C.g, note: 'A large, representative sample improves reliability.' };
    }

    function drawGrid(C, sel, col, gx, gy, s) {
      const r = s * 0.29, hr = s * 0.43;
      for (let i = 0; i < 100; i++) {
        const cx = gx + (i % 10) * s + s / 2, cy = gy + Math.floor(i / 10) * s + s / 2;
        if (sel.has(i)) {
          g.save(); g.globalAlpha = 0.16; g.fillStyle = col; g.beginPath(); g.arc(cx, cy, hr, 0, TAU); g.fill(); g.restore();
          g.fillStyle = col; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill();
        } else {
          g.fillStyle = C.line; g.beginPath(); g.arc(cx, cy, r * 0.82, 0, TAU); g.fill();
        }
      }
    }
    function drawLegend(C, col, x, y) {
      g.fillStyle = col; g.beginPath(); g.arc(x + 4, y, 4.5, 0, TAU); g.fill();
      txt(g, 'In sample (' + S.n + ')', x + 13, y, C.ink2, 11, 'left', 500);
      const x2 = x + 122;
      g.fillStyle = C.line; g.beginPath(); g.arc(x2 + 4, y, 4.5, 0, TAU); g.fill();
      txt(g, 'Not in sample (' + (100 - S.n) + ')', x2 + 13, y, C.ink2, 11, 'left', 500);
    }
    function drawBarLegend(C, x, y) {
      g.save(); g.fillStyle = C.g; rrect(g, x, y - 5, 10, 10, 3); g.fill();
      g.globalAlpha = 0.3; g.fillStyle = C.ink3; rrect(g, x + 62, y - 5, 10, 10, 3); g.fill(); g.restore();
      txt(g, 'Agree', x + 15, y, C.ink2, 10.5, 'left', 500);
      txt(g, 'Disagree', x + 77, y, C.ink2, 10.5, 'left', 500);
    }
    /* Two stacked bars (Neutral and Leading wording); the selected wording is full strength with an outline. */
    function drawWording(C, x, yTop, bw, barH, extras) {
      const act = S.wording ? 1 : 0;
      for (let i = 0; i < 2; i++) {
        const W = WORDING[i], on = i === act, yl = yTop + 8 + i * 52, yb = yTop + 16 + i * 52;
        txt(g, W.name, x, yl, on ? C.ink : C.ink3, 12, 'left', on ? 700 : 500);
        if (on) txt(g, 'selected', x + bw, yl, C.ink3, 10.5, 'right', 500);
        const a = bw * W.agree / 100;
        g.save(); g.globalAlpha = (on ? 1 : 0.34) * 0.3; g.fillStyle = C.ink3; rrect(g, x, yb, bw, barH, 6); g.fill(); g.restore();
        g.save(); g.globalAlpha = on ? 1 : 0.34; rrect(g, x, yb, bw, barH, 6); g.clip(); g.fillStyle = C.g; g.fillRect(x, yb, a, barH); g.restore();
        g.save(); g.globalAlpha = on ? 1 : 0.34;
        if (a >= 30) txt(g, W.agree + '%', x + a / 2, yb + barH / 2, C.on, 11, 'center', 700);
        if (bw - a >= 30) txt(g, (100 - W.agree) + '%', x + a + (bw - a) / 2, yb + barH / 2, C.ink, 11, 'center', 700);
        g.restore();
        if (on) { g.save(); g.strokeStyle = C.ink2; g.lineWidth = 1.4; rrect(g, x - 1, yb - 1, bw + 2, barH + 2, 7); g.stroke(); g.restore(); }
      }
      if (extras) {
        const ly = yTop + 134;
        drawBarLegend(C, x, ly);
        txt(g, 'A leading question can', x, ly + 26, C.ink2, 11.5, 'left', 500);
        txt(g, 'distort responses.', x, ly + 42, C.ink2, 11.5, 'left', 500);
      }
    }

    function draw() {
      const C = dark() ? C_NIGHT : C_DAY;
      g.clearRect(0, 0, w, h);
      const sel = sampleSet(), col = S.bias ? C.red : C.g;
      if (wide) {
        /* Side by side: population grid on the left, question wording on the right, both centred vertically. */
        const gw = Math.min(270, w - 194), s = Math.floor(gw / 10), gridW = s * 10, gx = 14;
        const blockH = 30 + gridW + 26, top = Math.max(14, (h - blockH) / 2);
        txt(g, 'Target population: 100 people', gx, top + 8, C.ink, 13, 'left', 700);
        drawGrid(C, sel, col, gx, top + 26, s);
        drawLegend(C, col, gx + 4, top + 26 + gridW + 16);
        const xr = gx + gridW + 16, bw = w - 14 - xr;
        const y0 = Math.max(16, (h - 220) / 2);
        txt(g, 'Question wording effect', xr, y0, C.ink, 12.5, 'left', 700);
        txt(g, 'Illustrative responses', xr, y0 + 16, C.ink3, 10.5, 'left', 500);
        drawWording(C, xr, y0 + 30, bw, 22, true);
      } else {
        /* Stacked: population grid on top, wording bars below. */
        const s = 25, gridW = 250, gx = (w - gridW) / 2, gy = 36, small = w < 340, tiny = w < 320;
        txt(g, small ? 'Population: 100 people' : 'Target population: 100 people', 14, 18, C.ink, small ? 12 : 13, 'left', 700);
        txt(g, 'Sample: ' + S.n, w - 14, 18, C.ink2, 12, 'right', 600);
        drawGrid(C, sel, col, gx, gy, s);
        drawLegend(C, col, gx + 6, 302);
        g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(14, 318); g.lineTo(w - 14, 318); g.stroke(); g.restore();
        txt(g, tiny ? 'Wording effect' : 'Question wording effect', 14, 338, C.ink, 12.5, 'left', 700);
        txt(g, tiny ? 'Illustrative' : 'Illustrative responses', w - 14, 338, C.ink3, 10.5, 'right', 500);
        drawWording(C, 14, 352, w - 28, 22, false);
        drawBarLegend(C, (w - 125) / 2, 458);
        txt(g, 'Illustrative figures only — not real data.', w / 2, 474, C.ink3, 10.5, 'center', 500);
      }
    }

    function ui() {
      const C = dark() ? C_NIGHT : C_DAY;
      out('n', S.n + ' of 100');
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', segOn(b.dataset.v, val)));
      });
      const rel = relInfo(C), list = METHODS[S.rtype];
      const m = list.find(x => x[0] === S.method) || list[0];
      const wd = WORDING[S.wording ? 1 : 0];
      const wnote = S.wording
        ? 'Leading questions can distort responses.'
        : 'Neutral wording does not push the customer towards one answer.';
      const wsec = S.rtype === 'secondary' ? ' Wording applies when the business writes its own questions (primary research).' : '';
      read.innerHTML = `<span>Sample drawn from the target population</span>
        <span class="big">${S.n} of 100</span>
        <span><b>Reliability:</b> <b style="color:${rel.col}">${rel.label}</b> <span style="font-size:12px;color:var(--ink-3)">(illustrative)</span><br>${rel.note}</span>
        <span class="mr-sep"><b>${S.rtype === 'primary' ? 'Primary' : 'Secondary'} research: ${m[1]}</b><br>${TRAIT[S.rtype]}<br>${m[2]}</span>
        <span class="mr-sep"><b>Question wording: ${wd.name}</b><br>“${wd.q}” ${wnote}${wsec}</span>
        <span class="mr-sep"><b>Accuracy depends on:</b> sample size, sample bias, question wording, timing and the age of the data.</span>
        <span style="font-size:12px;color:var(--ink-3)">Sample, reliability bands and response splits are illustrative figures, not real data.</span>`;
      draw();
    }

    /* The listeners sit on .fig-body, so Models.mount's redraw replaces them along with the markup. */
    body.addEventListener('input', e => {
      const k = e.target && e.target.dataset && e.target.dataset.k;
      if (!k) return;
      S[k] = +e.target.value;
      ui();
    });
    body.addEventListener('click', e => {
      const b = e.target && e.target.closest && e.target.closest('[data-seg] button');
      if (!b) return;
      const group = b.parentElement, key = group.dataset.seg;
      const v = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v;
      S[key] = v;
      /* Switching research type swaps the Method options; keep the stored method valid and rebuild the buttons. */
      if (key === 'rtype') {
        const list = METHODS[v];
        if (!list.some(m => m[0] === S.method)) S.method = list[0][0];
        const segEl = body.querySelector('[data-seg="method"]');
        if (segEl) segEl.innerHTML = list.map(m => `<button type="button" data-v="${m[0]}">${m[1]}</button>`).join('');
      }
      ui();
    });

    ui();
    /* On the wide split layout the control rail is tall; grow the canvas to balance the two columns. */
    if (wide) {
      const target = Math.max(380, Math.min(720, rail.offsetHeight || 380));
      if (Math.abs(target - h) > 10) { const d = cv(c, target); g = d.g; w = d.w; h = d.h; draw(); }
    }
  }, ['l3-2']);
})();
