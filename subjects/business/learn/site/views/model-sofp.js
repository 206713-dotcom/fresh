/* EcBiz Business — Statement of financial position (Cambridge IGCSE Business 0264, syllabus 5.4).
 *
 * Two statement columns — Assets on the left, Equity plus liabilities on the right — balanced from an opening
 * £80,000 position. Students select an item chip (data-item) and click a column's placement button (data-sofp-col)
 * to add one tranche. Every committed placement follows double entry so total assets always equal total equity
 * plus liabilities; wrong-column placements, adding cash from nowhere, over-spending cash and unaffordable removals
 * are refused with an exact £ explanation in [data-sofp-status] while the statement itself stays balanced.
 *
 * Tranche rule: every chip has a fixed £ tranche except Bank loan (data-item="loan"), whose tranche is the current
 * "Bank loan amount" range slider value (data-k="loanAmt", default £10,000), also shown live on the chip.
 *
 * Removal rules (data-remove, symmetric double entry, always balanced):
 *   land, machinery, inventory, receivables  -> sell at book value for cash: item −amt, Cash +amt on the left
 *   capital                                 -> refund capital: Share capital −amt, Cash −amt
 *   loan                                    -> repay loan: Bank loans −amt, Cash −amt (same as Repay button)
 *   payables                                -> pay supplier: Trade payables −amt, Cash −amt
 *   overdraft                               -> clear overdraft: Overdraft −amt, Cash −amt
 * where amt = min(tranche, current balance of that row). Removals that would push Cash below £0 are refused with
 * the exact £ shortfall explained; removing a row already at £0 leaves everything unchanged.
 *
 * Bank loan tranche placement (chip on right, or Take bank loan button): Bank loans +amt and Cash +amt together.
 * Repay bank loan button: requires both Bank loans and Cash to cover the full slider amount, else refused in £.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  const f0 = x => Math.round(x).toLocaleString('en-GB');
  const money = x => (x < 0 ? '−£' : '£') + f0(Math.abs(x));

  const ITEMS = {
    land: { label: 'Land and buildings', chip: 'Land and buildings', group: 'nca', col: 'assets', tranche: 10000, lower: 'land and buildings' },
    machinery: { label: 'Machinery', chip: 'Machinery', group: 'nca', col: 'assets', tranche: 5000, lower: 'machinery' },
    inventory: { label: 'Inventory', chip: 'Inventory', group: 'ca', col: 'assets', tranche: 2500, lower: 'inventory' },
    receivables: { label: 'Trade receivables', chip: 'Trade receivables', group: 'ca', col: 'assets', tranche: 2000, lower: 'trade receivables' },
    cash: { label: 'Cash', chip: 'Cash', group: 'ca', col: 'assets', tranche: 2500, lower: 'cash' },
    capital: { label: 'Share capital', chip: 'Share capital', group: 'eq', col: 'right', tranche: 5000, lower: 'share capital' },
    loan: { label: 'Bank loans', chip: 'Bank loan', group: 'ncl', col: 'right', tranche: 10000, lower: 'bank loan' },
    payables: { label: 'Trade payables', chip: 'Trade payables', group: 'cl', col: 'right', tranche: 2500, lower: 'trade payables' },
    overdraft: { label: 'Overdraft', chip: 'Overdraft', group: 'cl', col: 'right', tranche: 2500, lower: 'overdraft' }
  };
  const ORDER_LEFT = ['land', 'machinery', 'inventory', 'receivables', 'cash'];
  const ORDER_RIGHT = ['capital', 'loan', 'payables', 'overdraft'];
  const PALETTE = ['land', 'machinery', 'inventory', 'receivables', 'cash', 'capital', 'loan', 'payables', 'overdraft'];

  const openingAmounts = () => ({
    land: 30000, machinery: 20000, inventory: 10000, receivables: 6000, cash: 14000,
    capital: 48000, loan: 20000, payables: 12000, overdraft: 0
  });

  /* Pure totals helper, also exported as window.BizSofpCalc for tests. */
  function calc(s) {
    const a = s && s.amounts ? s.amounts : s;
    const sum = keys => keys.reduce((t, k) => t + (a[k] || 0), 0);
    const nca = sum(['land', 'machinery']);
    const ca = sum(['inventory', 'receivables', 'cash']);
    const eq = sum(['capital']);
    const ncl = sum(['loan']);
    const cl = sum(['payables', 'overdraft']);
    const ta = nca + ca, te = eq + ncl + cl;
    return { nca, ca, eq, ncl, cl, ta, te, wc: ca - cl, ce: eq + ncl, totalLiab: ncl + cl };
  }
  window.BizSofpCalc = {
    items: ITEMS,
    opening: openingAmounts,
    totals: calc,
    tranche: (key, loanAmt) => (key === 'loan' ? (loanAmt || 10000) : ITEMS[key].tranche)
  };

  const CSS = `
.sofp-wrap { display: grid; gap: 12px; min-width: 0; color: var(--ink); font-family: var(--display, sans-serif); }
.sofp-wrap p { margin: 0; }
.sofp-panel { display: grid; gap: 8px; padding: 10px 12px; border: 1px solid var(--line-2); border-radius: 12px; background: var(--card, #fff); min-width: 0; }
.sofp-lab { font-size: 13px; font-weight: 600; color: var(--ink); line-height: 1.35; }
.sofp-chips { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 6px; }
.sofp-chip { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 3px 6px; min-width: 0; min-height: 36px; padding: 6px 9px; border-radius: 10px; border: 1px solid var(--line); background: var(--card, #fff); color: var(--ink); font: 500 12.5px/1.25 var(--display, sans-serif); text-align: left; white-space: normal; overflow-wrap: break-word; cursor: pointer; }
.sofp-chip .sofp-chip-name { font-size: 12.5px; font-weight: 500; color: var(--ink); }
.sofp-chip .sofp-chip-tr { font-size: 12px; font-weight: 600; color: var(--ink-2); font-variant-numeric: tabular-nums; }
.sofp-chip:hover { border-color: var(--ink-3, var(--ink-2)); }
.sofp-chip.is-on { border-color: var(--fresh, #203e32); background: color-mix(in srgb, var(--fresh, #203e32) 13%, var(--card, #fff)); box-shadow: inset 3px 0 0 var(--fresh, #203e32); }
.sofp-chip.is-on span { color: var(--ink); }
.sofp-hint { font-size: 12.5px; line-height: 1.4; color: var(--ink-2); }
.sofp-prompt { font-size: 13px; font-weight: 500; color: var(--ink-2); line-height: 1.4; }
.sofp-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: start; }
.sofp-col { display: grid; gap: 8px; align-content: start; min-width: 0; padding: 8px; border: 1px solid var(--line); border-radius: 12px; background: var(--card, #fff); }
.sofp-col-btn { display: grid; gap: 3px; width: 100%; min-width: 0; min-height: 48px; padding: 8px 9px; border-radius: 10px; border: 1px solid var(--line); background: color-mix(in srgb, var(--fresh, #203e32) 8%, var(--card, #fff)); color: var(--ink); text-align: left; cursor: pointer; font-family: var(--display, sans-serif); white-space: normal; }
.sofp-col-btn:hover { border-color: var(--fresh, #203e32); }
.sofp-col-btn .sofp-col-title { font-size: 13.5px; font-weight: 700; line-height: 1.25; color: var(--ink); overflow-wrap: break-word; }
.sofp-col-btn .sofp-col-sub { font-size: 12px; font-weight: 500; line-height: 1.25; color: var(--ink-2); }
.sofp-cols.is-armed .sofp-col-btn { border-color: color-mix(in srgb, var(--fresh, #203e32) 65%, var(--line)); box-shadow: 0 0 0 2px color-mix(in srgb, var(--fresh, #203e32) 18%, transparent); }
.sofp-rows { display: grid; gap: 0; min-width: 0; }
.sofp-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; min-width: 0; padding: 5px 0; border-bottom: 1px dashed var(--line-2); }
.sofp-rinfo { display: grid; gap: 1px; min-width: 0; }
.sofp-rname { font-size: 12px; line-height: 1.25; color: var(--ink-2); overflow-wrap: break-word; }
.sofp-ramt { font-size: 13px; font-weight: 600; line-height: 1.25; color: var(--ink); font-variant-numeric: tabular-nums; }
.sofp-rm { flex: none; width: 32px; min-width: 32px; min-height: 36px; padding: 0; border-radius: 8px; border: 1px solid var(--line); background: var(--card, #fff); color: var(--ink); font: 600 16px/1 var(--display, sans-serif); cursor: pointer; }
.sofp-rm:hover { border-color: var(--ink-3, var(--ink-2)); background: color-mix(in srgb, var(--ink) 6%, var(--card, #fff)); }
.sofp-group { display: grid; gap: 4px; padding-top: 4px; min-width: 0; }
.sofp-sub { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 2px 8px; padding: 6px 8px; border-radius: 8px; background: color-mix(in srgb, var(--ink) 4.5%, transparent); min-width: 0; }
.sofp-sub span { font-size: 12px; font-weight: 500; line-height: 1.25; color: var(--ink-2); overflow-wrap: break-word; min-width: 0; }
.sofp-sub b { font-size: 12.5px; font-weight: 600; color: var(--ink); font-variant-numeric: tabular-nums; margin-left: auto; }
.sofp-total { display: grid; gap: 2px; min-width: 0; padding: 8px 9px; border-radius: 10px; border-top: 2px solid var(--ink); background: color-mix(in srgb, var(--fresh, #203e32) 10%, var(--card, #fff)); }
.sofp-total span { font-size: 12px; font-weight: 600; line-height: 1.25; color: var(--ink-2); overflow-wrap: break-word; }
.sofp-total b { font-size: 16px; font-weight: 700; line-height: 1.2; color: var(--ink); font-variant-numeric: tabular-nums; }
.sofp-status { padding: 11px 13px; border-radius: 12px; border: 1px solid var(--line-2); border-left: 4px solid var(--fresh, #2f7a55); background: color-mix(in srgb, var(--fresh, #2f7a55) 9%, var(--card, #fff)); color: var(--ink); font-size: 13.5px; line-height: 1.45; overflow-wrap: break-word; }
.sofp-status.is-warn { border-left-color: var(--bad, #c2483c); background: color-mix(in srgb, var(--bad, #c2483c) 9%, var(--card, #fff)); }
.sofp-ctl { background: var(--card, #fff); border: 1px solid var(--line-2); border-radius: 12px; padding: 12px; }
.sofp-btnrow { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.sofp-btn { min-height: 36px; padding: 6px 12px; border-radius: 999px; border: 1px solid var(--line); background: var(--card, #fff); color: var(--ink); font: 500 13px/1.25 var(--display, sans-serif); white-space: normal; text-align: center; cursor: pointer; }
.sofp-btn:hover { border-color: var(--ink-3, var(--ink-2)); }
.sofp-btn.sofp-primary { background: var(--fresh, #203e32); border-color: var(--fresh, #203e32); color: #f4f7e8; }
.sofp-btn.sofp-primary:hover { filter: brightness(1.1); }
html.dark .sofp-btn.sofp-primary { color: #f4f7e8; background: color-mix(in srgb, var(--fresh, #2f7a55) 55%, var(--card, #16211c)); border-color: var(--fresh, #2f7a55); }
.sofp-reset { justify-self: start; }
.sofp-out { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.sofp-cell { display: grid; gap: 2px; min-width: 0; padding: 8px 9px; border-radius: 8px; background: color-mix(in srgb, var(--ink) 4.5%, transparent); }
.sofp-cell span { font-size: 12px; line-height: 1.25; color: var(--ink-2); }
.sofp-cell b { font-size: 16px; font-weight: 600; color: var(--ink); font-variant-numeric: tabular-nums; overflow-wrap: break-word; }
.sofp-trade { display: block; padding-top: 8px; border-top: 1px dashed var(--line-2); font-size: 13px; line-height: 1.45; color: var(--ink); }
@media (max-width: 480px) {
  .sofp-chips { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sofp-cols { gap: 6px; }
  .sofp-col { padding: 6px; gap: 6px; }
  .sofp-col-btn { padding: 7px; }
  .sofp-col-btn .sofp-col-title { font-size: 12.5px; }
}`;
  if (!document.getElementById('bm-sofp-css')) {
    const st = document.createElement('style');
    st.id = 'bm-sofp-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  window.Models.register('statementOfFinancialPosition', 'Statement of financial position', function (root, addKill) {
    root.className = 'fig';
    const uidBase = 'bmsofp' + Math.random().toString(36).slice(2, 8) + '-';
    const loanId = uidBase + 'loanAmt';
    const freshState = () => ({
      amounts: openingAmounts(),
      loanAmt: 10000,
      selected: null,
      bad: false,
      note: 'Opening position: every item sits on its proper side of the statement.'
    });

    /* Persist state on the root element so Models.mount's ResizeObserver redraw keeps placed items and settings. */
    const S = root._sofpS || (root._sofpS = freshState());
    if (!S.amounts || typeof S.loanAmt !== 'number') root._sofpS = S = Object.assign(S, freshState());

    const chipHtml = k => {
      const it = ITEMS[k];
      return `<button type="button" class="sofp-chip" data-item="${k}" aria-pressed="false"><span class="sofp-chip-name">${it.chip}</span><span class="sofp-chip-tr" data-chip-tr="${k}">${money(k === 'loan' ? S.loanAmt : it.tranche)}</span></button>`;
    };
    const rowHtml = k => {
      const it = ITEMS[k];
      return `<div class="sofp-row"><div class="sofp-rinfo"><span class="sofp-rname">${it.label}</span><b class="sofp-ramt" data-amt="${k}"></b></div><button type="button" class="sofp-rm" data-remove="${k}" aria-label="Remove ${money(k === 'loan' ? S.loanAmt : it.tranche)} of ${it.label}">−</button></div>`;
    };
    const subHtml = (label, key) => `<div class="sofp-sub"><span>${label}</span><b data-sofp-sub="${key}"></b></div>`;

    root.innerHTML = `<div class="fig-head"><h3>Statement of financial position</h3><span class="live-dot">Live</span></div>
      <div class="fig-body"><div class="sofp-wrap">
        <div class="sofp-panel">
          <span class="sofp-lab">1. Pick an item to place (click once to select)</span>
          <div class="sofp-chips" role="group" aria-label="Statement items to place">${PALETTE.map(chipHtml).join('')}</div>
          <p class="sofp-hint" data-sofp-hint></p>
        </div>
        <p class="sofp-prompt">2. Choose where to place it: click <b>Assets</b> or <b>Equity plus liabilities</b> below. Each click places one tranche — or click <b>−</b> on a line to remove one.</p>
        <div class="sofp-cols" data-sofp-cols>
          <section class="sofp-col" aria-label="Assets">
            <button type="button" class="sofp-col-btn" data-sofp-col="assets"><span class="sofp-col-title">Assets</span><span class="sofp-col-sub">Place selected item here</span></button>
            <div class="sofp-rows">
              <div class="sofp-group">${ORDER_LEFT.filter(k => ITEMS[k].group === 'nca').map(rowHtml).join('')}${subHtml('Non-current assets', 'nca')}</div>
              <div class="sofp-group">${ORDER_LEFT.filter(k => ITEMS[k].group === 'ca').map(rowHtml).join('')}${subHtml('Current assets', 'ca')}</div>
            </div>
            <div class="sofp-total"><span>Total assets</span><b data-sofp-total="assets"></b></div>
          </section>
          <section class="sofp-col" aria-label="Equity plus liabilities">
            <button type="button" class="sofp-col-btn" data-sofp-col="right"><span class="sofp-col-title">Equity plus liabilities</span><span class="sofp-col-sub">Place selected item here</span></button>
            <div class="sofp-rows">
              <div class="sofp-group">${rowHtml('capital')}${subHtml('Share capital (equity)', 'eq')}</div>
              <div class="sofp-group">${rowHtml('loan')}${subHtml('Non-current liabilities', 'ncl')}</div>
              <div class="sofp-group">${ORDER_RIGHT.filter(k => ITEMS[k].group === 'cl').map(rowHtml).join('')}${subHtml('Current liabilities', 'cl')}</div>
            </div>
            <div class="sofp-total"><span>Total equity plus liabilities</span><b data-sofp-total="eqliab"></b></div>
          </section>
        </div>
        <div class="sofp-status" data-sofp-status role="status" aria-live="polite"></div>
        <div class="ctl sofp-ctl">
          <label for="${loanId}"><span>Bank loan amount <b data-out="loanAmt"></b></span><input id="${loanId}" data-k="loanAmt" type="range" min="5000" max="40000" step="5000" value="${S.loanAmt}"></label>
          <div class="sofp-btnrow">
            <button type="button" class="sofp-btn sofp-primary" data-sofp-loan="take">Take bank loan</button>
            <button type="button" class="sofp-btn" data-sofp-loan="repay">Repay bank loan</button>
          </div>
          <button type="button" class="sofp-btn sofp-reset" data-sofp-reset>Reset</button>
          <div class="read">
            <div class="sofp-out">
              <div class="sofp-cell"><span>Working capital (CA − CL)</span><b data-sofp-wc></b></div>
              <div class="sofp-cell"><span>Capital employed (equity + NCL)</span><b data-sofp-ce></b></div>
              <div class="sofp-cell"><span>Total current assets</span><b data-sofp-ca></b></div>
              <div class="sofp-cell"><span>Total current liabilities</span><b data-sofp-cl></b></div>
            </div>
            <span class="sofp-trade" data-sofp-trade></span>
          </div>
        </div>
      </div></div>
      <p class="fig-note">All figures in pounds (£). A statement of financial position shows what a business owns (assets) and how those assets are financed (equity plus liabilities) at one point in time: the two totals must always match. Working capital = current assets − current liabilities; capital employed = share capital (equity) + non-current liabilities.</p>`;

    const body = root.querySelector('.fig-body');
    const put = (sel, v) => { const el = body.querySelector(sel); if (el) el.textContent = v; };
    const unchanged = () => { const t = calc(S.amounts); return `The statement is unchanged at ${money(t.ta)} on both sides.`; };

    function ui() {
      const t = calc(S.amounts);
      Object.keys(ITEMS).forEach(k => put(`[data-amt="${k}"]`, money(S.amounts[k])));
      ['nca', 'ca', 'eq', 'ncl', 'cl'].forEach(g => put(`[data-sofp-sub="${g}"]`, money(t[g])));
      put('[data-sofp-total="assets"]', money(t.ta));
      put('[data-sofp-total="eqliab"]', money(t.te));
      put('[data-sofp-wc]', money(t.wc));
      put('[data-sofp-ce]', money(t.ce));
      put('[data-sofp-ca]', money(t.ca));
      put('[data-sofp-cl]', money(t.cl));

      const sliderEl = body.querySelector('input[data-k="loanAmt"]');
      if (sliderEl && +sliderEl.value !== S.loanAmt) sliderEl.value = S.loanAmt;
      if (sliderEl) sliderEl.setAttribute('aria-valuetext', money(S.loanAmt));
      body.querySelectorAll('b[data-out="loanAmt"]').forEach(o => { o.textContent = money(S.loanAmt); });

      body.querySelectorAll('[data-item]').forEach(b => {
        const k = b.dataset.item, on = S.selected === k;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      body.querySelectorAll('[data-chip-tr]').forEach(el => {
        const k = el.dataset.chipTr;
        el.textContent = money(k === 'loan' ? S.loanAmt : ITEMS[k].tranche);
      });
      body.querySelectorAll('[data-remove]').forEach(b => {
        const k = b.dataset.remove, it = ITEMS[k];
        const tr = k === 'loan' ? S.loanAmt : it.tranche;
        b.setAttribute('aria-label', `Remove ${money(Math.min(tr, S.amounts[k]))} of ${it.label}`);
      });
      const colsEl = body.querySelector('[data-sofp-cols]');
      if (colsEl) colsEl.classList.toggle('is-armed', !!S.selected);
      put('[data-sofp-hint]', S.selected
        ? `Selected: ${ITEMS[S.selected].chip} (${money(S.selected === 'loan' ? S.loanAmt : ITEMS[S.selected].tranche)}) — choose a column to place it`
        : 'Nothing selected yet — click a chip above to choose an item.');

      const st = body.querySelector('[data-sofp-status]');
      st.classList.toggle('is-warn', !!S.bad);
      st.textContent = S.bad
        ? S.note
        : `Balanced: total assets ${money(t.ta)} = total equity plus liabilities ${money(t.te)}. ${S.note}`;

      let trade;
      if (t.wc < 0) {
        trade = 'Negative working capital means short-term debts exceed liquid assets, so taking a loan buys time but adds repayment risk.';
      } else if (S.amounts.overdraft > 0) {
        trade = 'An overdraft bridges short cash gaps quickly, but interest is costly and the bank can ask for repayment on demand.';
      } else if (S.amounts.loan > 20000) {
        trade = 'Taking a bank loan adds cash now without diluting ownership, but higher debt raises interest costs and repayment pressure.';
      } else {
        trade = 'Taking a bank loan adds cash now without diluting ownership, but increases debt and future interest payments.';
      }
      put('[data-sofp-trade]', trade);
    }

    /* Apply a committed double entry (deltas on the nine item keys) and record a positive note. */
    function commit(deltas, note) {
      Object.keys(deltas).forEach(k => { S.amounts[k] = (S.amounts[k] || 0) + deltas[k]; });
      S.bad = false;
      S.note = note;
    }
    function refuse(note) { S.bad = true; S.note = note; }

    function takeLoan(amt) {
      commit({ loan: amt, cash: amt },
        `Bank loan of ${money(amt)} added to both sides: Cash +${money(amt)} under current assets and Bank loans +${money(amt)} under non-current liabilities.`);
    }

    function place(key, col) {
      if (!key || !ITEMS[key]) {
        refuse(`Choose an item chip first, then click a column to place it. ${unchanged()}`);
        ui(); return;
      }
      const it = ITEMS[key];
      const tr = key === 'loan' ? S.loanAmt : it.tranche;
      const t = calc(S.amounts);

      /* Wrong side: refuse and state exact £ imbalance the one-sided entry would create. */
      if (col !== it.col) {
        const colWord = col === 'assets' ? 'assets' : 'equity plus liabilities';
        let msg;
        if (col === 'assets') {
          msg = `Out of balance by ${money(tr)}: putting ${money(tr)} of ${it.lower} under assets would make total assets ${money(t.ta + tr)} while equity plus liabilities stays ${money(t.te)} — assets would exceed equity plus liabilities by ${money(tr)}.`;
        } else {
          msg = `Out of balance by ${money(tr)}: putting ${money(tr)} of ${it.lower} under equity plus liabilities would make equity plus liabilities ${money(t.te + tr)} while the assets total stays ${money(t.ta)} — equity plus liabilities would exceed assets by ${money(tr)}.`;
        }
        const guide = {
          land: `${it.label} is a non-current asset, so place it in the Assets column — it will swap ${money(tr)} of Cash for ${money(tr)} of ${it.label} on the left.`,
          machinery: `${it.label} is a non-current asset, so place it in the Assets column — it swaps Cash for machinery on the same side.`,
          inventory: `Inventory is a current asset and belongs under Assets; to buy stock on credit, place Trade payables on the equity and liabilities side instead.`,
          receivables: `Trade receivables are amounts owed to the business, a current asset that belongs under Assets on the left.`,
          cash: `Cash belongs on the Assets side — to raise new cash with a matching entry on the right, select Bank loan, Share capital or Trade payables.`,
          capital: `Share capital belongs in equity on the equity and liabilities side, bringing ${money(tr)} into Cash on the assets side at the same time.`,
          loan: `A bank loan belongs on the equity and liabilities side, with Cash rising by ${money(tr)} on both sides together.`,
          payables: `Trade payables are owed to suppliers (a current liability) and belong on the equity and liabilities side, paired with extra Inventory.`,
          overdraft: `An overdraft is a current liability owed to the bank and belongs on the equity and liabilities side, paired with extra Cash.`
        };
        refuse(`${msg} ${guide[key] || ''} ${unchanged()}`.trim());
        ui(); return;
      }

      /* Right column, on its proper side. */
      if (it.col === 'right') {
        if (key === 'loan') takeLoan(tr);
        else if (key === 'capital') {
          commit({ capital: tr, cash: tr },
            `Share capital issued of ${money(tr)} added to both sides: Cash +${money(tr)} under current assets and Share capital +${money(tr)} in equity.`);
        } else if (key === 'payables') {
          commit({ payables: tr, inventory: tr },
            `Bought ${money(tr)} of inventory on credit: Inventory +${money(tr)} under current assets and Trade payables +${money(tr)} under current liabilities.`);
        } else if (key === 'overdraft') {
          commit({ overdraft: tr, cash: tr },
            `Overdraft of ${money(tr)} drawn: Cash +${money(tr)} under current assets and Overdraft +${money(tr)} under current liabilities.`);
        }
        ui(); return;
      }

      /* Left column (assets), on its proper side. */
      if (key === 'cash') {
        refuse(`Cannot place ${money(tr)} of cash from nowhere: extra Cash on the asset side needs an equal ${money(tr)} source on the equity and liabilities side. Select Bank loan, Share capital or Trade payables (or click Take bank loan) so both sides rise together. ${unchanged()}`);
      } else {
        /* Buying a non-cash asset with cash: asset +tr, Cash −tr on the left. */
        if (S.amounts.cash < tr) {
          refuse(`Not enough cash: Cash is ${money(S.amounts.cash)}, so spending ${money(tr)} on ${it.lower} would leave Cash ${money(tr - S.amounts.cash)} short. Take a bank loan or issue share capital first so both sides grow, then place ${it.lower}. ${unchanged()}`);
        } else {
          commit({ [key]: tr, cash: -tr },
            `Bought ${money(tr)} of ${it.lower} for cash: ${it.label} +${money(tr)} and Cash −${money(tr)}. Only the asset mix changed, so both totals stay ${money(t.ta)}.`);
        }
      }
      ui();
    }

    function removeItem(key) {
      const it = ITEMS[key];
      if (!it) return;
      const cur = S.amounts[key] || 0;
      if (cur <= 0) {
        refuse(`${it.label} is already ${money(0)}, so nothing was removed. ${unchanged()}`);
        ui(); return;
      }
      const tr = key === 'loan' ? S.loanAmt : it.tranche;
      const amt = Math.min(tr, cur);
      const shortCash = () => {
        if (S.amounts.cash >= amt) return false;
        refuse(`Not enough cash for ${money(amt)} of ${it.lower}: Cash is ${money(S.amounts.cash)}, which is ${money(amt - S.amounts.cash)} short of the ${money(amt)} cash needed. Take a bank loan first or reduce the amount. ${unchanged()}`);
        return true;
      };
      if (key === 'land' || key === 'machinery' || key === 'inventory' || key === 'receivables') {
        commit({ [key]: -amt, cash: amt },
          `Sold ${money(amt)} of ${it.lower} for cash at book value: ${it.label} −${money(amt)} and Cash +${money(amt)} on the asset side.`);
      } else if (key === 'loan') {
        if (shortCash()) { ui(); return; }
        commit({ loan: -amt, cash: -amt },
          `Repaid ${money(amt)} of bank loan on both sides: Bank loans −${money(amt)} under non-current liabilities and Cash −${money(amt)} under current assets.`);
      } else if (key === 'capital') {
        if (shortCash()) { ui(); return; }
        commit({ capital: -amt, cash: -amt },
          `Returned ${money(amt)} of share capital to shareholders: Share capital −${money(amt)} in equity and Cash −${money(amt)} on the asset side.`);
      } else if (key === 'payables') {
        if (shortCash()) { ui(); return; }
        commit({ payables: -amt, cash: -amt },
          `Paid suppliers ${money(amt)}: Trade payables −${money(amt)} under current liabilities and Cash −${money(amt)} under current assets.`);
      } else if (key === 'overdraft') {
        if (shortCash()) { ui(); return; }
        commit({ overdraft: -amt, cash: -amt },
          `Cleared ${money(amt)} of overdraft: Overdraft −${money(amt)} under current liabilities and Cash −${money(amt)} under current assets.`);
      }
      ui();
    }

    function repayLoan() {
      const amt = S.loanAmt, s = S.amounts, t = calc(s);
      if (s.loan < amt || s.cash < amt) {
        const reasons = [];
        if (s.loan < amt) reasons.push(`Bank loans total only ${money(s.loan)} (${money(amt - s.loan)} short of the repayment)`);
        if (s.cash < amt) reasons.push(`Cash is only ${money(s.cash)} (${money(amt - s.cash)} short of the cash needed)`);
        refuse(`Cannot repay a bank loan of ${money(amt)} in full: ${reasons.join(' and ')}. Reduce the bank loan amount slider to a covered figure. ${unchanged()}`);
        ui(); return;
      }
      commit({ loan: -amt, cash: -amt },
        `Bank loan of ${money(amt)} repaid from both sides: Bank loans −${money(amt)} under non-current liabilities and Cash −${money(amt)} under current assets (totals now ${money(t.ta - amt)}).`);
      ui();
    }

    body.addEventListener('input', e => {
      const k = e.target && e.target.dataset && e.target.dataset.k;
      if (k !== 'loanAmt') return;
      S.loanAmt = +e.target.value || 10000;
      ui();
    });

    body.addEventListener('click', e => {
      const t = e.target;
      if (!t || typeof t.closest !== 'function') return;
      const resetBtn = t.closest('[data-sofp-reset]');
      if (resetBtn) {
        const clean = freshState();
        Object.keys(S).forEach(k => { delete S[k]; });
        Object.assign(S, clean);
        root._sofpS = S;
        const sliderEl = body.querySelector('input[data-k="loanAmt"]');
        if (sliderEl) sliderEl.value = S.loanAmt;
        ui();
        return;
      }
      const chip = t.closest('[data-item]');
      if (chip) { S.selected = chip.dataset.item; ui(); return; }
      const rm = t.closest('[data-remove]');
      if (rm) { removeItem(rm.dataset.remove); return; }
      const loanBtn = t.closest('[data-sofp-loan]');
      if (loanBtn) {
        if (loanBtn.dataset.sofpLoan === 'take') takeLoan(S.loanAmt);
        else repayLoan();
        ui(); return;
      }
      const colBtn = t.closest('[data-sofp-col]');
      if (colBtn) { place(S.selected, colBtn.dataset.sofpCol); }
    });

    ui();
  }, ['l5-4']);
})();
