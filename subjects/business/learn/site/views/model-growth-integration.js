/* EcBiz Business — routes to growth and integration (IGCSE Business 0264, syllabus 1.3).
 *
 * Four ways a business can grow: internal growth (develop new products or new markets), buying a supplier
 * (backward vertical integration), buying a competitor (horizontal integration) and merging with an
 * unrelated firm (conglomerate integration / diversification). Picking a route updates owner control,
 * core production capacity, cost per unit and risk, alongside the finance cost and a plain-words trade-off,
 * with a side-by-side comparison of all four routes. Illustrative figures, not real market data.
 * Registered through Models.register() like the other standalone models. */
(function () {
  'use strict';
  if (typeof window === 'undefined' || !window.Models || typeof window.Models.register !== 'function') return;

  const f0 = x => Math.round(x).toLocaleString('en-GB');
  const gbp2 = x => '£' + (Math.round(x * 100) / 100).toFixed(2);
  const money0 = x => (x < 0 ? '−£' : '£') + f0(Math.abs(x));

  const ORDER = ['internal', 'supplier', 'competitor', 'unrelated'];
  const ROUTES = {
    internal: {
      btn: 'Grow internally', short: 'Grow internally', tag: 'Internal growth',
      control: 100, capacity: 1500, unitCost: 18, riskScore: 2, riskLabel: 'Low (2/5)',
      finance: 40000, financeText: 'investment financed from retained profit (or borrowing)',
      controlNote: 'Full owner control over your own decisions; no extra control over suppliers.',
      capNote: 'Up from 1,000 units: new machinery adds output gradually.',
      costNote: 'from £20.00 (−£2.00): modest economies of scale.',
      riskNote: 'Familiar industry and customers, so the risk is low.',
      detail: 'Internal growth (organic growth from within the business) means choosing to develop new products or develop new markets, financed from retained profit or borrowing. It is slower but familiar: capacity rises by 500 units and modest economies of scale trim unit cost to £18.00, while you keep 100% owner control and avoid takeover debt.',
      trade: 'Growing internally keeps control and spreads spending out, but adds capacity slowly compared with a takeover.'
    },
    supplier: {
      btn: 'Buy a supplier', short: 'Buy a supplier', tag: 'Vertical integration (backward)',
      control: 85, capacity: 1000, unitCost: 16, riskScore: 3, riskLabel: 'Medium (3/5)',
      finance: 90000, financeText: 'takeover cost to buy the supplier business',
      controlNote: 'Owner control diluted to 85%, but strong control over supplies and inputs.',
      capNote: 'Unchanged at 1,000 units: a supplier makes inputs, not your product.',
      costNote: 'from £20.00 (−£4.00): cheaper inputs and no supplier markup.',
      riskNote: 'Supply is more secure, but running a new stage adds complexity.',
      detail: 'External growth by takeover: buying a supplier is Vertical integration — specifically backward vertical integration, because a supplier is at an earlier stage of production in the same industry. You gain control over supplies and input costs (unit cost falls to £16.00), but core product capacity stays at 1,000 units and managing an extra stage adds complexity.',
      trade: 'Buying a supplier cuts input costs and secures supply, but adds another stage of the business to manage without boosting output scale.'
    },
    competitor: {
      btn: 'Buy a competitor', short: 'Buy a competitor', tag: 'Horizontal integration',
      control: 70, capacity: 2000, unitCost: 14, riskScore: 4, riskLabel: 'High (4/5)',
      finance: 160000, financeText: 'takeover price to buy the rival business',
      controlNote: 'Owner/manager control over decisions diluted to 70% by merger terms or takeover finance.',
      capNote: 'Doubled from 1,000 to 2,000 units: combines your capacity and the rival’s.',
      costNote: 'from £20.00 (−£6.00): strongest economies of scale and shared overheads.',
      riskNote: 'High: large purchase price plus the risk of integrating two firms.',
      detail: 'External growth by takeover: buying a competitor is Horizontal integration — a merger or takeover of a business at the same stage of production in the same industry. It combines capacity (1,000 → 2,000 units) and market share, and economies of scale cut unit cost to £14.00, but the large purchase cost (£160,000), integrating two firms and diluted control (70%) add risk.',
      trade: 'Buying a competitor brings the biggest jump in scale and lowest unit cost, at a high takeover price and with less owner control.'
    },
    unrelated: {
      btn: 'Merge with an unrelated firm', short: 'Unrelated merger', tag: 'Conglomerate integration (diversification)',
      control: 75, capacity: 1000, unitCost: 20, riskScore: 3, riskLabel: 'Medium (3/5)',
      finance: 150000, financeText: 'merger cost to join with the unrelated firm',
      controlNote: 'Control over core decisions diluted to 75%, and less control in an unfamiliar industry.',
      capNote: 'Core capacity unchanged at 1,000 units: the other firm makes a different product.',
      costNote: 'from £20.00 (unchanged): no synergy in your core product.',
      riskNote: 'Market risk spread across industries, but unfamiliar-industry risk rises.',
      detail: 'External growth through Conglomerate integration (diversification) — merging with a business in a completely different industry. Conglomerate integration spreads risk across industries but adds neither synergy nor economies of scale in the core business: core capacity stays at 1,000 units and unit cost stays at £20.00, while managing an unfamiliar industry adds complexity and reduces control.',
      trade: 'An unrelated merger spreads risk into another industry, but brings no scale or cost synergy to your core product and adds complexity.'
    }
  };

  const CSS = `
.fig .gr-ctl { gap: 10px; }
.fig .gr-toprow { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 10px 14px; min-width: 0; }
.fig .gr-toprow .cf-field { flex: 1 1 280px; min-width: 0; }
.fig .seg { display: flex; flex-wrap: wrap; max-width: 100%; border-radius: 14px; background: color-mix(in srgb, var(--ink) 7%, transparent); }
.fig .seg button { height: auto; min-height: 34px; padding: 7px 12px; border-radius: 10px; font-weight: 500; font-size: 13.5px; line-height: 1.3; white-space: normal; color: var(--ink-2); background: none; border: 0; cursor: pointer; }
.fig .seg button.is-on { background: var(--card, #fff); color: var(--ink); box-shadow: 0 1px 3px rgba(10, 50, 100, .16); }
html.dark .fig .seg { background: rgba(232, 240, 235, .07); }
html.dark .fig .seg button:not(.is-on) { background: transparent; color: var(--ink-2); }
html.dark .fig .seg button.is-on { background: var(--card); color: var(--ink); }
.fig .gr-reset { flex: 0 0 auto; background: var(--card); color: var(--ink); border: 1px solid var(--line); border-radius: 999px; min-height: 36px; padding: 6px 14px; font: 500 13.5px var(--display, sans-serif); cursor: pointer; }
.fig .gr-reset:hover { border-color: var(--ink-3); }
.fig .gr-out { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; min-width: 0; }
.fig .gr-cell { display: grid; gap: 3px; align-content: start; min-width: 0; padding: 9px 10px; border-radius: 9px; background: color-mix(in srgb, var(--ink) 4.5%, transparent); }
.fig .gr-cell > span { font-size: 12.5px; font-weight: 500; color: var(--ink-2); }
.fig .gr-cell > b { font-size: 20px; font-weight: 600; line-height: 1.2; color: var(--ink); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.fig .gr-cell > small { font-size: 12px; line-height: 1.4; color: var(--ink-2); }
.fig .gr-trade { display: block; padding-top: 8px; border-top: 1px dashed var(--line-2); font-size: 13.5px; line-height: 1.45; color: var(--ink); }
.fig .gr-detail { margin: 2px 0 0; font-size: 14px; line-height: 1.5; color: var(--ink-2); }
.fig .gr-fin { margin: 0; font-size: 13px; line-height: 1.45; color: var(--ink); font-weight: 500; }
.fig .gr-compare { display: grid; gap: 8px; min-width: 0; padding: 12px 14px; border-radius: 12px; background: var(--card, #fff); border: 1px solid var(--line-2); }
.fig .gr-cmp-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 4px 10px; }
.fig .gr-cmp-title { font-size: 14px; font-weight: 600; color: var(--ink); }
.fig .gr-cmp-hint { font-size: 12px; color: var(--ink-3, var(--ink-2)); }
.fig .gr-rows { display: grid; gap: 7px; min-width: 0; }
.fig .gr-row { display: grid; gap: 6px; min-width: 0; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--line-2); background: var(--card, #fff); }
.fig .gr-row.is-on { border-color: var(--fresh, var(--good, #2f7a55)); background: color-mix(in srgb, var(--fresh, var(--good, #2f7a55)) 8%, var(--card, #fff)); box-shadow: inset 3px 0 0 var(--fresh, var(--good, #2f7a55)); }
.fig .gr-row-top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 8px; align-items: baseline; }
.fig .gr-row-name { font-size: 13px; font-weight: 600; color: var(--ink); }
.fig .gr-row-tag { font-size: 12px; color: var(--ink-2); }
.fig .gr-bars { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; min-width: 0; }
.fig .gr-bar { display: grid; gap: 4px; min-width: 0; align-content: start; }
.fig .gr-bar-lab { font-size: 12px; line-height: 1.3; color: var(--ink-2); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.fig .gr-track { height: 7px; border-radius: 99px; background: color-mix(in srgb, var(--ink) 10%, transparent); overflow: hidden; }
.fig .gr-fill { display: block; height: 100%; border-radius: 99px; }
.fig .gr-fill.is-cap { background: var(--fresh, var(--good, #2f7a55)); }
.fig .gr-fill.is-cost { background: var(--accent, #0b5fca); }
.fig .gr-fill.is-risk { background: var(--sun, #b8672f); }
@media (max-width: 720px) {
  .fig .gr-out { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}`;

  window.Models.register('growthIntegration', 'Routes to growth and integration', function (root, addKill) {
    if (typeof document !== 'undefined' && document.head && !document.getElementById('bm-growthIntegration-css')) {
      const st = document.createElement('style');
      st.id = 'bm-growthIntegration-css';
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    root.className = 'fig';
    const S = root._grState && ROUTES[root._grState.route] ? root._grState : (root._grState = { route: 'internal' });
    const lid = 'gr-route-' + Math.random().toString(36).slice(2, 8);

    const segBtns = ORDER.map(k => `<button type="button" data-v="${k}"${k === S.route ? ' class="is-on"' : ''}>${ROUTES[k].btn}</button>`).join('');
    const cmpRows = ORDER.map(k => {
      const r = ROUTES[k];
      return `<div class="gr-row${k === S.route ? ' is-on' : ''}" data-gr-row="${k}"${k === S.route ? ' aria-current="true"' : ''}>
        <div class="gr-row-top"><span class="gr-row-name">${r.short}</span><span class="gr-row-tag">${r.tag}</span></div>
        <div class="gr-bars">
          <div class="gr-bar"><span class="gr-bar-lab">Capacity: ${f0(r.capacity)} units</span><span class="gr-track"><i class="gr-fill is-cap" style="width:${(r.capacity / 2000 * 100).toFixed(1)}%"></i></span></div>
          <div class="gr-bar"><span class="gr-bar-lab">Unit cost: ${gbp2(r.unitCost)}</span><span class="gr-track"><i class="gr-fill is-cost" style="width:${(r.unitCost / 22 * 100).toFixed(1)}%"></i></span></div>
          <div class="gr-bar"><span class="gr-bar-lab">Risk: ${r.riskLabel}</span><span class="gr-track"><i class="gr-fill is-risk" style="width:${(r.riskScore / 5 * 100).toFixed(1)}%"></i></span></div>
        </div>
      </div>`;
    }).join('');

    root.innerHTML = `<div class="fig-head"><h3>Routes to growth and integration</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="ctl gr-ctl">
          <div class="gr-toprow">
            <div class="cf-field">
              <span class="cf-flab" id="${lid}">Route to growth</span>
              <div class="seg" role="group" aria-labelledby="${lid}" data-seg="route">${segBtns}</div>
            </div>
            <button type="button" class="gr-reset" data-gr-reset>Reset</button>
          </div>
        </div>
        <div class="read">
          <div class="gr-out">
            <div class="gr-cell"><span>Owner control</span><b data-gr-out="control"></b><small data-gr-note="control"></small></div>
            <div class="gr-cell"><span>Capacity (a year)</span><b data-gr-out="capacity"></b><small data-gr-note="capacity"></small></div>
            <div class="gr-cell"><span>Cost per unit</span><b data-gr-out="unitCost"></b><small data-gr-note="unitCost"></small></div>
            <div class="gr-cell"><span>Risk</span><b data-gr-out="risk"></b><small data-gr-note="risk"></small></div>
          </div>
          <span class="gr-trade" data-gr-trade></span>
          <p class="gr-detail" data-gr-detail></p>
          <p class="gr-fin" data-gr-finance></p>
        </div>
        <div class="gr-compare">
          <div class="gr-cmp-head">
            <span class="gr-cmp-title">Compare the four routes (baseline: 1,000 units, £20.00 per unit)</span>
            <span class="gr-cmp-hint">Highlighted row = selected route; longer bar = higher level</span>
          </div>
          <div class="gr-rows">${cmpRows}</div>
        </div>
      </div>
      <p class="fig-note">Syllabus 1.3 (Cambridge IGCSE Business 0264): businesses can grow internally (develop new products, develop new markets) or externally (mergers and takeovers). Integration terms follow the glossary — Horizontal Integration (buying a competitor at the same stage), Vertical Integration (buying a supplier at an earlier stage — backward vertical integration, or a retailer at a later stage — forward vertical integration) and Conglomerate Integration (Diversification) (merging with a firm in a different industry). All figures are illustrative; capacity and unit cost refer to your core product.</p>`;

    const body = root.querySelector('.fig-body');
    const put = (sel, v) => { const el = body.querySelector(sel); if (el) el.textContent = v; };

    function ui() {
      const r = ROUTES[S.route] || ROUTES.internal;
      body.querySelectorAll('[data-seg="route"] button').forEach(b => {
        const on = String(b.dataset.v) === String(S.route);
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      body.querySelectorAll('[data-gr-row]').forEach(row => {
        const on = row.getAttribute('data-gr-row') === S.route;
        row.classList.toggle('is-on', on);
        if (on) row.setAttribute('aria-current', 'true'); else row.removeAttribute('aria-current');
      });
      put('[data-gr-out="control"]', r.control + '%');
      put('[data-gr-out="capacity"]', f0(r.capacity) + ' units');
      put('[data-gr-out="unitCost"]', gbp2(r.unitCost));
      put('[data-gr-out="risk"]', r.riskLabel);
      put('[data-gr-note="control"]', r.controlNote);
      put('[data-gr-note="capacity"]', r.capNote);
      put('[data-gr-note="unitCost"]', r.costNote);
      put('[data-gr-note="risk"]', r.riskNote);
      put('[data-gr-trade]', r.trade);
      put('[data-gr-detail]', r.detail);
      put('[data-gr-finance]', 'Expansion finance cost: ' + money0(r.finance) + ' — ' + r.financeText + '.');
    }

    body.addEventListener('click', e => {
      if (e.target.closest('[data-gr-reset]')) { S.route = 'internal'; ui(); return; }
      const b = e.target.closest('[data-seg="route"] button');
      if (!b) return;
      const v = String(b.dataset.v);
      if (ROUTES[v]) { S.route = v; ui(); }
    });

    ui();
  }, ['l1-2']);
})();
