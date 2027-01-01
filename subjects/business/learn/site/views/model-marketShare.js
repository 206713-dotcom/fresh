/* EcBiz Business — live model for lesson 3.1: market share and market segments.
 *
 * Registered through Models.register() (models.js), so Models.mount() builds it, the ResizeObserver redraw
 * replays its sliders and buttons, and Models.clear() tears it down like every built-in model. The two sliders
 * start at the lesson's PureFlow case (£2.4m of a £12m market = 20%); every other setting is illustrative.
 * Every fact and definition here comes from lesson 3.1 (and its 0264 syllabus point).
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  const TAU = Math.PI * 2;
  /* Chart palette, identical to models.js. Chosen inside draw(), so Midnight (html.dark) paints light inks on
     the dark canvas and Daylight keeps the original values. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  const f1 = x => (Math.round(x * 10) / 10).toFixed(1);

  let uid = 0;
  const id = p => `bm-ms${++uid}-${p}`;
  /* The same slider / pick markup models.js uses, so the shared .ctl and .seg styles apply unchanged. */
  const slider = (label, min, max, step, val, key) => { const i = id(key); return `<label for="${i}"><span>${label} <b data-out="${key}"></b></span><input id="${i}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`; };
  const pick = (label, items, on, key) => { const lid = id('l' + key); return `<div class="cf-field"><span class="cf-flab" id="${lid}">${label}</span><div class="seg" role="group" aria-labelledby="${lid}" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${String(v) === String(on) ? 'is-on' : ''}">${t}</button>`).join('')}</div></div>`; };

  /* Like models.js cv(): CSS width of the canvas (min 280), DPR-scaled backing store, fixed CSS height. */
  function cv(canvas, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h };
  }
  function txt(g, s, x, y, col, px, al = 'left', w = 500) { g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  const out = (body, k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };

  /* £ in millions, trimming a trailing .0 so £12m stays £12m and £2.4m keeps its decimal. */
  const fmtM = v => '£' + (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : f1(v)) + 'm';
  /* A percentage that never shows a fake ".0": 20%, 33.3%, 0.2%, 100%. */
  function pct(s) {
    if (s >= 99.95) return '100%';
    const r = Math.round(s);
    if (Math.abs(s - r) < 0.049) return r + '%';
    return (s >= 10 ? Math.round(s * 10) / 10 : Math.round(s * 100) / 100) + '%';
  }

  /* Lesson 3.1, concept "Mass versus niche markets". */
  const MARKET = {
    mass: { name: 'Mass market', text: 'sells to a large audience, with high volume and economies of scale.' },
    niche: { name: 'Niche market', text: 'targets a small, specialised segment, with less competition but limited volume.' }
  };
  /* Lesson 3.1, concept "Segmentation": the five bases. The examples are illustrative and labelled as such. */
  const SEG = {
    age: { name: 'age', text: 'Illustrative example — a drinks brand promotes one product to teenagers and another to older shoppers.' },
    income: { name: 'income', text: 'Illustrative example — a fashion retailer sells a basic range and a premium range at different prices.' },
    location: { name: 'location', text: 'Illustrative example — a gym opens a city-centre branch for office workers and a suburban branch for families.' },
    gender: { name: 'gender', text: 'Illustrative example — a clothing brand designs and markets separate men’s and women’s ranges.' },
    lifestyle: { name: 'lifestyle', text: 'Illustrative example — an outdoor brand targets keen hikers with lightweight equipment.' }
  };

  window.Models.register('marketShare', 'Market share and market segments', function (root) {
    /* ---------- the frame, the same shape models.js builds for every live model ---------- */
    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>Market share and market segments</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="fig-split">
          <canvas role="img" aria-label="Doughnut chart: the business's share of total market sales revenue compared with the rest of the market"></canvas>
          <div class="ctl">
            ${slider('Business sales revenue', 0.1, 10, 0.1, 2.4, 'biz')}
            ${slider('Total market sales revenue', 0.1, 50, 0.1, 12, 'total')}
            ${pick('Market type', [['mass', 'Mass'], ['niche', 'Niche']], 'mass', 'market')}
            ${pick('Segmentation base', [['age', 'Age'], ['income', 'Income'], ['location', 'Location'], ['gender', 'Gender'], ['lifestyle', 'Lifestyle']], 'age', 'base')}
            <div class="read"></div>
          </div>
        </div>
      </div>
      <p class="fig-note">Market share = sales revenue of the business ÷ total market sales revenue × 100. Total market sales revenue cannot be smaller than the business’s own sales revenue (the slider stops at that value). The sliders start at the lesson’s PureFlow case (£2.4m of £12m = 20%); any other setting is illustrative figures. Market share shows competitive strength, but not necessarily profitability.</p>`;

    const S = { biz: 2.4, total: 12, market: 'mass', base: 'age' };
    const body = root.querySelector('.fig-body'), c = body.querySelector('canvas'), read = body.querySelector('.read');
    const { g, w, h } = cv(c, 300);

    /* Market share is based on sales revenue. The total-market slider's minimum is kept at the business's
       own revenue, so the displayed input and this calculation always agree and share never exceeds 100%. */
    function calc() {
      const biz = S.biz, total = Math.max(biz, S.total);
      return { biz, total, eff: total, share: biz / total * 100, rest: total - biz };
    }
    const isCase = () => Math.abs(S.biz - 2.4) < 1e-9 && Math.abs(S.total - 12) < 1e-9;

    /* ---------- the chart: a doughnut of the business's share against the rest of the market ---------- */
    function draw() {
      const C = dark() ? C_NIGHT : C_DAY, v = calc(), small = w < 480, cx = w / 2, share = v.share;
      g.clearRect(0, 0, w, h);
      txt(g, small ? 'Share of market sales revenue' : 'Share of total market sales revenue', cx, small ? 18 : 20, C.ink2, small ? 11.5 : 12.5, 'center', 600);

      const R = small ? Math.min(w * 0.27, 74) : Math.min(w * 0.26, 92), ring = small ? 26 : 32, cy = small ? 116 : 128, rad = R - ring / 2, a0 = -Math.PI / 2;
      g.save();
      g.lineWidth = ring; g.lineCap = 'round';
      if (share >= 99.95) {
        g.strokeStyle = C.g; g.beginPath(); g.arc(cx, cy, rad, 0, TAU); g.stroke();
      } else {
        const gap = small ? 0.04 : 0.032, bus = TAU * share / 100;
        /* Rest of the market first, muted, then the business's share in green on top. */
        g.globalAlpha = 0.45; g.strokeStyle = C.p;
        const r0 = a0 + bus + gap / 2, r1 = a0 + TAU - gap / 2;
        g.beginPath(); if (r1 - r0 > 0.004) g.arc(cx, cy, rad, r0, r1); else { const m = a0 + bus + gap; g.arc(cx, cy, rad, m, m + 0.001); } g.stroke();
        g.globalAlpha = 1; g.strokeStyle = C.g;
        const b0 = a0 + gap / 2, b1 = a0 + bus - gap / 2;
        g.beginPath(); if (b1 - b0 > 0.004) g.arc(cx, cy, rad, b0, b1); else { const m = a0 + bus / 2; g.arc(cx, cy, rad, m, m + 0.001); } g.stroke();
      }
      g.restore();

      txt(g, pct(share), cx, cy - (small ? 3 : 4), C.ink, small ? 27 : 34, 'center', 600);
      txt(g, 'market share', cx, cy + (small ? 20 : 25), C.ink2, small ? 10.5 : 11.5, 'center', 500);

      const fs = small ? 12 : 13;
      const row = (y, col, alpha, label, val) => {
        g.font = `500 ${Math.max(12, fs)}px Jost, system-ui, sans-serif`; const wl = g.measureText(label).width;
        g.font = `700 ${Math.max(12, fs)}px Jost, system-ui, sans-serif`; const wv = g.measureText(val).width;
        const sw = 11, tot = sw + 7 + wl + 10 + wv; let x = cx - tot / 2;
        g.save(); g.globalAlpha = alpha; g.fillStyle = col; g.beginPath(); if (g.roundRect) g.roundRect(x, y - 5.5, sw, sw, 3); else g.rect(x, y - 5.5, sw, sw); g.fill(); g.restore();
        txt(g, label, x + sw + 7, y, C.ink, fs, 'left', 500);
        txt(g, val, x + sw + 7 + wl + 10, y, C.ink, fs, 'left', 700);
      };
      const y1 = small ? 222 : 246, y2 = small ? 248 : 272;
      row(y1, C.g, 1, isCase() ? (small ? 'PureFlow' : 'PureFlow (lesson case)') : 'This business', fmtM(v.biz));
      row(y2, C.p, 0.45, 'Rest of market', fmtM(v.rest));
      txt(g, 'Based on sales revenue, not profit or customers', cx, small ? 276 : 292, C.ink3, small ? 10.5 : 11.5, 'center', 500);
    }

    /* ---------- read-out and chart, rebuilt from S on every change ---------- */
    function ui() {
      /* Total market revenue cannot be less than this business's own revenue: cap the slider so the label,
         slider position and calculation always show the same figure. */
      const totalInput = body.querySelector('input[data-k="total"]');
      if (totalInput) totalInput.min = String(S.biz);
      if (S.total < S.biz - 1e-9) S.total = S.biz;
      const v = calc(), mt = MARKET[S.market], sb = SEG[S.base], kase = isCase();
      out(body, 'biz', fmtM(S.biz)); out(body, 'total', fmtM(v.total));
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', String(b.dataset.v) === String(val)));
      });
      read.innerHTML = `<span>Market share of the business</span>
        <span class="big">${pct(v.share)}</span>
        <span class="eqn">${fmtM(v.biz)} ÷ ${fmtM(v.eff)} × 100 = ${pct(v.share)}</span>
        <span><b>Market share</b> = sales revenue of the business ÷ total market sales revenue × 100</span>
        ${Math.abs(v.total - v.biz) < 1e-9
          ? `<span style="font-size:13.5px"><b>100% share:</b> total market sales revenue equals the business’s own sales revenue (${fmtM(v.biz)}). Raise total market revenue or lower the business’s revenue to see a share below 100%.</span>`
          : kase
            ? `<span style="font-size:13.5px"><b>Lesson case — PureFlow:</b> sales revenue of £2.4m in a market worth £12m gives £2.4m ÷ £12m × 100 = 20%.</span>`
            : `<span style="font-size:13.5px"><b>Illustrative figures.</b> The lesson case is PureFlow: £2.4m ÷ £12m × 100 = 20%.</span>`}
        <span style="font-size:13.5px">Market share shows <b>competitive strength</b> but not necessarily <b>profitability</b>. It is based on sales revenue, not profit or the number of customers.</span>
        <span style="font-size:13.5px"><b>Role of marketing:</b> identifies and satisfies customer needs, builds customer loyalty and relationships, and anticipates changes in what customers want.</span>
        <span style="font-size:13.5px"><b>Market type — ${mt.name}:</b> ${mt.text}</span>
        <span style="font-size:13.5px"><b>Segmentation by ${sb.name}:</b> ${sb.text}</span>
        <span style="font-size:13.5px">Segmentation — by age, income, location, gender or lifestyle — improves targeting but can raise research and production costs.</span>`;
      /* The number beside each slider is the value a screen reader should hear, not a bare slider position. */
      body.querySelectorAll('input[type=range][data-k]').forEach(i => { const o = i.parentElement.querySelector('b'); if (o) i.setAttribute('aria-valuetext', o.textContent); });
      draw();
    }

    /* ---------- controls: the data-k / data-seg conventions Models.mount's redraw restores. Listeners sit on
       .fig-body, which the redraw replaces, so they never stack up. ---------- */
    body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const grp = b.parentElement; [...grp.children].forEach(x => x.classList.toggle('is-on', x === b));
      S[grp.dataset.seg] = b.dataset.v; ui();
    });

    ui();
  }, ['l3-1']);
})();
