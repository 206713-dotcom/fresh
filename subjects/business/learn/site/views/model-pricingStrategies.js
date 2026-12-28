/* EcBiz Business — pricing strategies (0264 Price; attached to the lesson that carries the Price sheet).
 *
 * One product on one downward demand line. Picking a strategy sets its starting price from the strategy's rule
 * and explains why; the price, unit cost, markup, competitor (going rate) and demand-adjustment sliders then
 * move the figures. Switching strategies keeps the previous strategy's price and profit beside the new ones.
 * All figures are illustrative, not real market data. Registered through Models.register() like the other
 * standalone models, so Models.mount() and Models.clear() treat it the same way. */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Same chart palette as models.js, picked at draw time so Midnight (html.dark) stays readable. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  const TAU = Math.PI * 2, cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const f0 = x => Math.round(x).toLocaleString('en-GB'), f1 = x => (Math.round(x * 10) / 10).toFixed(1), f2 = x => (Math.round(x * 100) / 100).toFixed(2);
  const money = x => (x < 0 ? '−£' : '£') + f0(Math.abs(x));
  const gbp = x => { const r = Math.round(x * 100) / 100; return (r < 0 ? '−£' : '£') + (Math.abs(r - Math.round(r)) < 0.005 ? f0(Math.abs(r)) : f2(Math.abs(r))); };
  const r50 = x => Math.max(1, Math.round(x * 2) / 2);

  const CASES = {
    bakery: {
      label: 'Local bakery', biz: 'Hearth & Grain Bakery', otherDesc: 'global electronics manufacturer',
      defaults: { strategy: 'costPlus', price: 15, cost: 10, markup: 50, comp: 16, demand: 25 },
      ranges: { price: [2, 45, 0.5], cost: [2, 25, 0.5], markup: [0, 100, 5], comp: [5, 40, 0.5], demand: [-40, 100, 5] },
      demand: { A: 1200, B: 30, QMAX: 1200 },
      keywords: ['bakery', 'local', 'price', 'margin', 'loyalty', 'customers'],
      rubric: [
        'Links the small local customer base and demand response to why price cuts add limited volume',
        'Uses a case figure such as unit cost, selling price, going rate or units sold',
        'Explains the effect on margin per unit versus total profit',
      ],
      modelAnswer: (s, p, penPrice) => `Hearth & Grain Bakery is a small local shop with unit costs of ${gbp(s.cost)} and a small local demand line (only 30 more units sold per £1 price cut). At ${gbp(p.price)} under ${STRAT[s.strategy].name.toLowerCase()} it sells ${f0(p.q)} units with a ${f1(p.margin)}% margin and ${money(p.prof)} profit. Dropping to a penetration price of ${gbp(penPrice)} adds too few extra local buyers to make up for a thinner margin per item, so cost-plus or matching the going rate (${gbp(s.comp)}) protects margin better. A global electronics manufacturer faces a far larger market where price moves shift tens of thousands of units.`,
    },
    electronics: {
      label: 'Global electronics manufacturer', biz: 'VoltCore Electronics', otherDesc: 'small local bakery',
      defaults: { strategy: 'costPlus', price: 142.5, cost: 95, markup: 50, comp: 180, demand: 20 },
      ranges: { price: [40, 400, 0.5], cost: [20, 220, 0.5], markup: [0, 100, 5], comp: [60, 350, 0.5], demand: [-40, 100, 5] },
      demand: { A: 90000, B: 200, QMAX: 90000 },
      keywords: ['electronics', 'manufacturer', 'global', 'market share', 'volume', 'skimming'],
      rubric: [
        'Links the manufacturer’s large global demand and price sensitivity (200 units per £1 change) to volume response',
        'Uses a case figure such as unit cost, selling price, competitor price or units sold',
        'Explains how the strategy’s margin–volume trade-off differs from a small local bakery',
      ],
      modelAnswer: (s, p, penPrice) => `VoltCore Electronics is a global electronics manufacturer with unit costs of ${gbp(s.cost)} selling on a large demand line (200 more units sold per £1 price cut). Under ${STRAT[s.strategy].name.toLowerCase()} at ${gbp(p.price)} it sells ${f0(p.q)} units at a ${f1(p.margin)}% margin for ${money(p.prof)} profit. Because its global market is huge, penetration at ${gbp(penPrice)} can chase large market-share gains while skimming at high launch prices can capture early high-budget buyers — a margin–volume choice that looks very different for Hearth & Grain Bakery’s tiny local demand.`,
    },
  };

  const STRAT = {
    costPlus: {
      name: 'Cost-plus pricing', short: 'Cost-plus',
      price: s => r50(s.cost * (1 + s.markup / 100)),
      why: (s, p, start, auto) => `Cost-plus pricing is unit cost plus a markup: ${gbp(s.cost)} + ${s.markup}%. ${priceNote(s, p, start, auto)}`
    },
    competitive: {
      name: 'Competitive pricing', short: 'Competitive',
      price: s => r50(s.comp),
      why: (s, p, start, auto) => `Competitive pricing matches the going rate of ${gbp(s.comp)}. ${priceNote(s, p, start, auto)}`
    },
    penetration: {
      name: 'Penetration pricing', short: 'Penetration',
      price: s => r50(s.comp * 0.8),
      why: (s, p, start, auto) => `Penetration pricing sits below the going rate to win share: 20% under ${gbp(s.comp)}. ${priceNote(s, p, start, auto)}`
    },
    skimming: {
      name: 'Price skimming', short: 'Skimming',
      price: s => r50(Math.max(s.comp * 1.75, s.cost * 2.5)),
      why: (s, p, start, auto) => `Skimming starts high and falls: start at ${gbp(start)} to capture buyers willing to pay more, then lower the price over time.${auto ? '' : ` The price slider is at ${gbp(p.price)}.`}`
    },
    dynamic: {
      name: 'Dynamic pricing', short: 'Dynamic',
      price: s => r50(s.comp * (1 + s.demand / 100)),
      why: (s, p, start, auto) => `Dynamic pricing moves the price with demand, time and conditions: ${s.demand >= 0 ? '+' : ''}${s.demand}% against the going rate of ${gbp(s.comp)} (common for tickets and travel fares). ${priceNote(s, p, start, auto)}`
    }
  };
  const ORDER = ['costPlus', 'competitive', 'penetration', 'skimming', 'dynamic'];
  function priceNote(s, p, start, auto) {
    return auto ? `That gives a starting price of ${gbp(p.price)}.` : `Starting price ${gbp(start)}; the price slider is set to ${gbp(p.price)}.`;
  }
  const CSS = `
.ps-why { margin: -2px 0 0; font-size: 13.5px; line-height: 1.45; color: var(--ink-2); }
.ps-reset { min-height: 36px; padding: 6px 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--card, #fff); color: var(--ink); font: 500 13.5px var(--display, sans-serif); cursor: pointer; }
.ps-reset:hover { border-color: var(--ink-3); }
.ps-out { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 2px 0 4px; }
.ps-cell { display: grid; gap: 2px; padding: 7px 9px; border-radius: 8px; background: color-mix(in srgb, var(--ink) 4.5%, transparent); }
.ps-cell span { font-size: 12.5px; color: var(--ink-2); }
.ps-cell b { font-size: 17px; font-weight: 600; color: var(--ink); font-variant-numeric: tabular-nums; }
.ps-cell b.is-loss { color: var(--bad, #c2483c); }
.ps-trade { display: block; padding-top: 6px; border-top: 1px dashed var(--line-2); font-size: 13.5px; line-height: 1.45; color: var(--ink); }
.ps-compare { padding: 12px 14px; border-radius: 12px; background: var(--card, #fff); border: 1px solid var(--line-2); color: var(--ink-2); font-size: 13.5px; line-height: 1.45; display: grid; gap: 8px; }
.ps-ch { font-weight: 600; color: var(--ink); font-size: 14px; }
.ps-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.ps-col { display: grid; gap: 2px; align-content: start; padding: 8px 10px; border-radius: 10px; background: color-mix(in srgb, var(--ink) 4%, transparent); min-width: 0; }
.ps-col.is-now { background: color-mix(in srgb, var(--g, #2f7a55) 10%, transparent); border: 1px solid color-mix(in srgb, var(--fresh, #2f7a55) 35%, transparent); padding: 7px 9px; }
.ps-col .ps-lab { font-size: 12px; color: var(--ink-3, var(--ink-2)); }
.ps-col .ps-sname { font-weight: 600; color: var(--ink); font-size: 13px; line-height: 1.3; overflow-wrap: anywhere; }
.ps-col .ps-kv { display: flex; justify-content: space-between; gap: 6px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.ps-col .ps-kv b { color: var(--ink); font-weight: 600; }
.ps-delta { font-size: 13px; color: var(--ink-2); }
@media (min-width: 700px) {
  .fig .ps-split:has(> .ctl > label:nth-of-type(5)) > .ps-ctl { grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 28px; }
}`;
  if (!document.getElementById('bm-pricingStrategies-css')) {
    const st = document.createElement('style'); st.id = 'bm-pricingStrategies-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  function cv(canvas, h) { const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(1, canvas.clientWidth || canvas.parentElement.clientWidth || 600); canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h }; }
  function inside(g, s, x, al) { const m = g.getTransform(), n = g.measureText(s).width, l = al === 'center' ? x - n / 2 : al === 'right' ? x - n : x; return x + cl(l, 3, Math.max(3, g.canvas.width / m.a - 3 - n)) - l; }
  function txt(g, s, x, y, col, px = 12, al = 'left', w = 500) { g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, inside(g, s, x, al), y); }
  function txtOn(g, s, x, y, col, px = 12, al = 'center', w = 700) { g.save(); g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.lineWidth = 3.4; g.lineJoin = 'round'; g.strokeStyle = C_CUR.surface; x = inside(g, s, x, al); g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
  let C_CUR = C_DAY;
  function dot(g, x, y, col, r = 5) { g.save(); g.globalAlpha = 0.16; g.fillStyle = col; g.beginPath(); g.arc(x, y, r * 2.3, 0, TAU); g.fill(); g.restore(); g.fillStyle = C_CUR.surface; g.beginPath(); g.arc(x, y, r + 2, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }

  window.Models.register('pricingStrategies', 'Pricing strategies', function (root, addKill) {
    const MC = window.Models.cases;
    MC.injectCss();
    root.className = 'fig';
    let caseKey = CASES[root.dataset.case] ? root.dataset.case : 'bakery';
    root.dataset.case = caseKey;
    /* Keep every strategy's starting price inside the case's price slider range so the slider and the figures agree. */
    const startPrice = (key, s) => { const r = CASES[caseKey].ranges.price; return cl(STRAT[key].price(s), r[0], r[1]); };
    /* Demand line per case: units sold = A − B × price (illustrative), formula unchanged. */
    let A = CASES[caseKey].demand.A, B = CASES[caseKey].demand.B, QMAX = CASES[caseKey].demand.QMAX;
    const unitsAt = p => Math.max(0, Math.round(A - B * p));
    let S0 = Object.assign({}, CASES[caseKey].defaults);
    const S = Object.assign({}, S0);
    let auto = true, prev = null, uidBase = 'bmps' + Math.random().toString(36).slice(2, 7) + '-';

    const slider = (label, min, max, step, val, key) => { const i = uidBase + key; return `<label for="${i}"><span>${label} <b data-out="${key}"></b></span><input id="${i}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`; };
    const stratItems = ORDER.map(k => [k, STRAT[k].name]);
    const lid = uidBase + 'lstrategy';
    const pick = `<div class="cf-field"><span class="cf-flab" id="${lid}">Pricing strategy (0264)</span><div class="seg" role="group" aria-labelledby="${lid}" data-seg="strategy">${stratItems.map(([v, t]) => `<button type="button" data-v="${v}"${v === S0.strategy ? ' class="is-on"' : ''}>${t}</button>`).join('')}</div></div>`;
    const r0 = CASES[caseKey].ranges;

    root.innerHTML = `<div class="fig-head"><h3>Pricing strategies</h3><span class="live-dot">Live</span></div>
      ${MC.topHTML(CASES, caseKey)}
      <div class="fig-body"><div class="fig-split ps-split">
        <canvas role="img" aria-label="Demand curve showing price and units sold"></canvas>
        <div class="ctl ps-ctl">
          ${pick}
          <p class="ps-why" data-ps-why></p>
          ${slider('Selling price', ...r0.price, S.price, 'price')}
          ${slider('Unit cost', ...r0.cost, S.cost, 'cost')}
          ${slider('Markup percent', ...r0.markup, S.markup, 'markup')}
          ${slider('Competitor price', ...r0.comp, S.comp, 'comp')}
          ${slider('Demand adjustment', ...r0.demand, S.demand, 'demand')}
          <button type="button" class="ps-reset" data-ps-reset>Reset</button>
          <div class="read">
            <div class="ps-out">
              <div class="ps-cell"><span>Price</span><b data-out="rPrice"></b></div>
              <div class="ps-cell"><span>Units sold</span><b data-out="rUnits"></b></div>
              <div class="ps-cell"><span>Revenue</span><b data-out="rRev"></b></div>
              <div class="ps-cell"><span>Total cost</span><b data-out="rCost"></b></div>
              <div class="ps-cell"><span>Profit</span><b data-out="rProfit" data-ps-profit></b></div>
              <div class="ps-cell"><span>Margin</span><b data-out="rMargin"></b></div>
            </div>
            <span class="ps-trade" data-ps-trade></span>
          </div>
          <div class="ps-compare" data-ps-compare>
            <span class="ps-ch">Same product, different strategy</span>
            <div class="ps-cols">
              <div class="ps-col" data-ps-prev>
                <span class="ps-lab">Previous strategy</span>
                <b class="ps-sname" data-ps-prev-name>Not chosen yet</b>
                <div class="ps-kv"><span>Price</span><b data-ps-prev-price>—</b></div>
                <div class="ps-kv"><span>Profit</span><b data-ps-prev-profit>—</b></div>
              </div>
              <div class="ps-col is-now" data-ps-now>
                <span class="ps-lab">Now</span>
                <b class="ps-sname" data-ps-now-name></b>
                <div class="ps-kv"><span>Price</span><b data-ps-now-price></b></div>
                <div class="ps-kv"><span>Profit</span><b data-ps-now-profit></b></div>
              </div>
            </div>
            <span class="ps-delta" data-ps-delta>Switch strategy to compare its price and profit with this one.</span>
          </div>
        </div>
      </div></div>
      <p class="fig-note" data-ps-note>Illustrative figures, not real market data. One product on a simple downward demand line; total cost = unit cost × units sold, and margin = profit ÷ revenue. Strategy names follow the 0264 syllabus (cost-plus, competitive, penetration, skimming and dynamic pricing).</p>`;
    root.insertAdjacentHTML('beforeend', MC.answerHTML());

    const body = root.querySelector('.fig-body'), split = body.querySelector('.fig-split'), rail = body.querySelector('.ctl');
    const c = body.querySelector('canvas'), whyEl = body.querySelector('[data-ps-why]'), tradeEl = body.querySelector('[data-ps-trade]');
    const put = (sel, v) => { const el = body.querySelector(sel); if (el) el.textContent = v; };
    const out = (k, v) => put(`[data-out="${k}"]`, v);
    const calc = (p = S.price, s = S) => { const q = unitsAt(p), rev = p * q, tc = s.cost * q, prof = rev - tc; return { price: p, q, rev, tc, prof, margin: rev > 0 ? prof / rev * 100 : 0 }; };

    function draw(p) {
      C_CUR = dark() ? C_NIGHT : C_DAY; const C = C_CUR;
      const twoCol = split && window.getComputedStyle ? getComputedStyle(split).gridTemplateColumns.split(' ').length > 1 : (body.clientWidth || 0) > 700;
      const { g, w, h } = cv(c, twoCol ? Math.max(380, Math.min(500, rail.offsetHeight || 420)) : (c.clientWidth > 560 ? 320 : 300));
      const small = w < 340, pad = { l: small ? 42 : 50, r: 14, t: 26, b: 44 };
      g.clearRect(0, 0, w, h);
      const pMax = Math.max(40, Math.ceil(Math.max(p.price, S.comp, S.cost) * 1.18 / 10) * 10), yStep = pMax <= 50 ? 10 : pMax <= 120 ? 20 : pMax <= 260 ? 50 : 100;
      const X = q => pad.l + (cl(q, 0, QMAX) / QMAX) * (w - pad.l - pad.r), Y = v => h - pad.b - (cl(v, 0, pMax) / pMax) * (h - pad.t - pad.b);

      g.save(); g.strokeStyle = C.line; g.lineWidth = 1;
      for (let v = 0; v <= pMax + 1e-6; v += yStep) { g.beginPath(); g.moveTo(pad.l, Y(v)); g.lineTo(w - pad.r, Y(v)); g.stroke(); txt(g, '£' + v, pad.l - 6, Y(v), C.ink3, 12, 'right'); }
      for (let q = 0; q <= QMAX + 1e-6; q += QMAX / 4) { g.beginPath(); g.moveTo(X(q), pad.t); g.lineTo(X(q), Y(0)); g.stroke(); txt(g, small && q >= 1000 ? (+(q / 1000).toFixed(1)) + 'k' : f0(q), X(q), Y(0) + 14, C.ink3, 12, 'center'); }
      g.restore();
      g.strokeStyle = C.ink2; g.lineWidth = 1.6; g.beginPath(); g.moveTo(pad.l, pad.t - 4); g.lineTo(pad.l, Y(0)); g.lineTo(w - pad.r + 4, Y(0)); g.stroke();
      txt(g, 'Price (£)', pad.l + 4, 12, C.ink2, 12, 'left', 600);
      txt(g, small ? 'Units' : 'Units sold', w - pad.r, h - 10, C.ink2, 12, 'right', 600);

      /* Profit rectangle: (price − unit cost) per unit over units sold, drawn behind the lines. */
      if (p.q > 0 && Math.abs(p.price - S.cost) > 0.01) {
        g.save(); g.globalAlpha = 0.09; g.fillStyle = p.prof >= 0 ? C.g : C.red;
        g.fillRect(X(0), Y(Math.max(p.price, S.cost)), X(p.q) - X(0), Y(Math.min(p.price, S.cost)) - Y(Math.max(p.price, S.cost))); g.restore();
      }

      /* The downward demand line, clipped to the plot box. */
      g.save(); g.beginPath(); g.rect(pad.l, Y(pMax), X(QMAX) - pad.l, Y(0) - Y(pMax)); g.clip();
      g.strokeStyle = C.g; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(X(0), Y(A / B)); g.lineTo(X(QMAX), Y(0)); g.stroke(); g.restore();

      /* Going rate (competitor price) as a reference line. */
      g.save(); g.strokeStyle = C.blue; g.lineWidth = 1.6; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(pad.l, Y(S.comp)); g.lineTo(w - pad.r, Y(S.comp)); g.stroke(); g.restore();
      txtOn(g, small ? 'Going ' + gbp(S.comp) : 'Going rate ' + gbp(S.comp), w - pad.r - 4, Y(S.comp) - 11, C.blue, 12, 'right', 600);
      txtOn(g, 'Demand', X(QMAX * 0.18), Y((A - B * QMAX * 0.18) / B) - 15, C.g, 12, 'center', 700);

      /* Previous strategy's point on the same demand line, kept visible after switching. */
      let prevBox = null;
      if (prev) {
        const px = X(prev.q), py = Y(prev.price);
        g.save(); g.fillStyle = C.surface; g.strokeStyle = C.lav; g.lineWidth = 2.6; g.beginPath(); g.arc(px, py, 5.5, 0, TAU); g.fill(); g.stroke(); g.restore();
        const lbl = small ? 'Prev' : `Prev ${gbp(prev.price)}`;
        g.font = '700 12px Jost, system-ui, sans-serif'; const tw = g.measureText(lbl).width + 4;
        const cands = [[px - 10, py - 14, 'right'], [px + 10, py - 14, 'left'], [px - 10, py + 15, 'right'], [px + 10, py + 15, 'left']];
        const spot = cands.find(([lx, ly, al]) => { const l = al === 'left' ? lx : al === 'right' ? lx - tw : lx - tw / 2; return l >= pad.l + 2 && l + tw <= w - pad.r - 2; }) || cands[1];
        txtOn(g, lbl, spot[0], spot[1], C.lav, 12, spot[2], 700);
        const l = spot[2] === 'left' ? spot[0] : spot[2] === 'right' ? spot[0] - tw : spot[0] - tw / 2;
        prevBox = [l - 3, spot[1] - 10, l + tw + 3, spot[1] + 10];
      }

      /* Current point and its guides to the axes. */
      const cx = X(p.q), cy = Y(p.price);
      g.save(); g.strokeStyle = C.ink3; g.lineWidth = 1.2; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(cx, Y(0)); g.lineTo(cx, cy); g.lineTo(pad.l, cy); g.stroke(); g.restore();
      dot(g, cx, cy, p.prof < 0 ? C.red : C.gold, 6);
      const tag = small ? gbp(p.price) : `${gbp(p.price)} · ${f0(p.q)} sold`;
      g.font = '700 12px Jost, system-ui, sans-serif'; const tw = g.measureText(tag).width + 4;
      const opts = [[cx + 12, cy - 15, 'left'], [cx - 12, cy - 15, 'right'], [cx + 12, cy + 17, 'left'], [cx - 12, cy + 17, 'right']];
      const free = opts.filter(([lx, ly, al]) => { const l = al === 'left' ? lx : al === 'right' ? lx - tw : lx - tw / 2; return l >= pad.l + 2 && l + tw <= w - pad.r - 2 && ly > pad.t + 4 && ly < h - pad.b - 4; });
      const clear = b => !prevBox || b[0] > prevBox[2] || b[2] < prevBox[0] || b[1] > prevBox[3] || b[3] < prevBox[1];
      const best = free.find(([lx, ly, al]) => { const l = al === 'left' ? lx : lx - tw; return clear([l - 2, ly - 10, l + tw + 2, ly + 10]); }) || free[0] || [cx + 10, cy - 15, 'left'];
      txtOn(g, tag, best[0], best[1], C.ink, 12, best[2], 700);

      /* Skimming starts high and falls: show where price can move next along demand. */
      if (S.strategy === 'skimming' && p.price > S.cost + 4) {
        const nx = Math.max(S.cost + 2, p.price * 0.68), nq = unitsAt(nx);
        if (nq > p.q + 20) {
          g.save(); g.strokeStyle = C.p; g.lineWidth = 2; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(cx + 4, cy + 6); g.lineTo(X(nq), Y(nx)); g.stroke(); g.restore();
          dot(g, X(nq), Y(nx), C.p, 3.5);
          txtOn(g, small ? 'Falls' : 'Falls later', X(nq), Y(nx) + 15, C.p, 12, 'center', 700);
        }
      }
      c.setAttribute('aria-label', `Demand line: at ${gbp(p.price)} the business sells ${f0(p.q)} units and makes ${money(p.prof)} profit (illustrative). Going rate ${gbp(S.comp)}.`);
    }

    let lastQ = '';
    function ui() {
      const cfg = CASES[caseKey], start = startPrice(S.strategy, S), p = calc();
      MC.syncCaseBar(root, caseKey);
      const noteEl = root.querySelector('[data-ps-note]');
      if (noteEl) noteEl.textContent = `Illustrative figures for ${cfg.biz}, not real market data. One product on a simple downward demand line (units sold = ${f0(A)} − ${B} × price); total cost = unit cost × units sold, and margin = profit ÷ revenue. Strategy names follow the 0264 syllabus.`;
      lastQ = `Question for ${cfg.biz} (illustrative): ${STRAT[S.strategy].name} gives a price of ${gbp(p.price)} and ${f0(p.q)} units sold — why is the answer different for this business from a ${cfg.otherDesc}?`;
      MC.setQuestion(root, lastQ);
      body.querySelectorAll('[data-seg]').forEach(grp => { const val = S[grp.dataset.seg]; [...grp.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', String(b.dataset.v) === String(val))); });
      out('price', gbp(S.price)); out('cost', gbp(S.cost)); out('markup', S.markup + '%'); out('comp', gbp(S.comp)); out('demand', (S.demand >= 0 ? '+' : '') + S.demand + '%');
      body.querySelectorAll('input[type=range][data-k]').forEach(i => { const k = i.dataset.k; if (+i.value !== S[k]) i.value = S[k]; const o = i.parentElement.querySelector('b'); if (o) i.setAttribute('aria-valuetext', o.textContent); });

      whyEl.textContent = STRAT[S.strategy].why(S, p, start, auto);
      out('rPrice', gbp(p.price)); out('rUnits', f0(p.q)); out('rRev', money(p.rev)); out('rCost', money(p.tc)); out('rProfit', money(p.prof)); out('rMargin', f1(p.margin) + '%');
      const profEl = body.querySelector('[data-ps-profit]'); if (profEl) profEl.classList.toggle('is-loss', p.prof < 0);

      let trade;
      if (p.q === 0) trade = 'At this price nothing sells, so a high margin per unit earns no profit at all.';
      else if (p.price <= S.cost) trade = 'Price is at or below unit cost, so every unit sold loses money — cutting price further cannot fix it.';
      else trade = `Higher price means more profit per unit (${gbp(p.price - S.cost)}) but fewer buyers: ${f0(p.q)} units give ${money(p.prof)} profit at a ${f1(p.margin)}% margin.`;
      tradeEl.textContent = trade;

      put('[data-ps-now-name]', STRAT[S.strategy].name); put('[data-ps-now-price]', gbp(p.price)); put('[data-ps-now-profit]', money(p.prof));
      if (prev) {
        put('[data-ps-prev-name]', prev.name); put('[data-ps-prev-price]', gbp(prev.price)); put('[data-ps-prev-profit]', money(prev.profit));
        const d = Math.round((p.prof - prev.profit) * 100) / 100;
        put('[data-ps-delta]', `Previous ${prev.short} ${gbp(prev.price)} → now ${STRAT[S.strategy].short} ${gbp(p.price)}: profit is ${money(Math.abs(d))} ${Math.abs(d) < 0.5 ? 'unchanged' : d > 0 ? 'higher' : 'lower'}.`);
      } else {
        put('[data-ps-prev-name]', 'Not chosen yet'); put('[data-ps-prev-price]', '—'); put('[data-ps-prev-profit]', '—');
        put('[data-ps-delta]', 'Switch strategy to compare its price and profit with this one.');
      }
      draw(p);
    }

    function syncRanges() {
      const rs = CASES[caseKey].ranges;
      Object.keys(rs).forEach(k => { const i = body.querySelector(`input[data-k="${k}"]`), r = rs[k]; if (i && r) { i.min = r[0]; i.max = r[1]; i.step = r[2]; } });
    }
    body.addEventListener('input', e => {
      const k = e.target.dataset && e.target.dataset.k; if (!k) return;
      S[k] = +e.target.value;
      if (k === 'price') auto = false; else if (auto) S.price = startPrice(S.strategy, S);
      ui();
    });
    body.addEventListener('click', e => {
      if (e.target.closest('[data-ps-reset]')) {
        Object.keys(S).forEach(k => delete S[k]); Object.assign(S, S0); auto = true; prev = null; ui(); return;
      }
      const b = e.target.closest('[data-seg="strategy"] button'); if (!b) return;
      const key = b.dataset.v; if (!STRAT[key] || key === S.strategy) { ui(); return; }
      const leaving = calc();
      prev = { key: S.strategy, name: STRAT[S.strategy].name, short: STRAT[S.strategy].short, price: leaving.price, q: leaving.q, profit: leaving.prof };
      S.strategy = key; auto = true; S.price = startPrice(key, S); ui();
    });
    MC.wireCaseBar(root, key => {
      if (!CASES[key]) return;
      caseKey = key; root.dataset.case = key;
      const cfg = CASES[key], d = cfg.demand;
      A = d.A; B = d.B; QMAX = d.QMAX;
      S0 = Object.assign({}, cfg.defaults);
      Object.keys(S).forEach(k => delete S[k]); Object.assign(S, S0);
      auto = true; prev = null;
      syncRanges(); ui();
    });
    MC.wireAnswer(root.querySelector('[data-mc-answer]'), () => ({
      questionText: lastQ,
      modelAnswer: CASES[caseKey].modelAnswer(S, calc(), startPrice('penetration', S)),
      rubric: CASES[caseKey].rubric,
      caseStem: `${CASES[caseKey].biz} (${CASES[caseKey].label}, illustrative figures): ${STRAT[S.strategy].name}, unit cost ${gbp(S.cost)}, selling price ${gbp(S.price)}, competitor going rate ${gbp(S.comp)}, demand units = ${A} − ${B} × price. At the current settings ${f0(calc().q)} units sell, giving profit ${money(calc().prof)} and margin ${f1(calc().margin)}%.`,
      keywords: CASES[caseKey].keywords,
    }));

    /* Repaint when Daylight/Midnight flips html.dark while the model is on screen. */
    if (typeof MutationObserver !== 'undefined' && window.addEventListener) {
      const mo = new MutationObserver(() => { if (root.isConnected) draw(calc()); });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
      const kill = () => mo.disconnect();
      if (typeof addKill === 'function') addKill(kill);
    }

    ui();
  }, ['l3-3']);
})();
