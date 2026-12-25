/* EcBiz Business — the 3D lab: a walkable bakery room for lesson 1.1, as a pricing decision.
 *
 * Three stations, three calls: at the ingredients shelf the student buys a recipe and packaging
 * within a £1.25 bought-in budget; at the bakery counter they set the selling price on a slider;
 * at the oven they bake. The readout then becomes a result: bought-in, selling price, added value
 * per loaf and how many loaves sell on a simple downward demand line, with margin and volume side
 * by side, one plain-words trade-off line and a reset. Budget blocks over-spending with its reason.
 *
 * three.js is pinned to 0.187.0 through the import map in lab/index.html — the same pin and the same
 * loaf.png poster fallback as the lesson's configurator in site/views/added-value-3d.js. If the
 * module, the .glb or WebGL fails, the canvas is swapped for the poster and the page keeps its
 * heading, note and link back to the lesson.
 *
 * Movement: eye height 1.6 m, 2.2 m/s, no jumping, no falling. Desktop is WASD/arrows plus mouse look
 * through pointer lock (click to enter, Esc to release); phone is drag-to-look plus a thumbstick,
 * and neither may scroll the page. Collision is a simple AABB test against the walls and the solid
 * furniture (counter, oven, shelf, stack, bench) plus every floor-standing prop, so nothing can be
 * walked through.
 */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const stage = $('labStage'), canvas = $('labCanvas'), poster = $('labPoster');
  const loadBox = $('labLoad'), loadTxt = $('labLoadTxt'), barI = $('labBarI');
  const enterBtn = $('labEnter'), hud = $('labHud'), readBox = $('labRead'), promptBox = $('labPrompt'), promptBtn = $('labPromptBtn');
  const budgetBox = $('labBudget'), spentEl = $('labSpent'), leftLbl = $('labLeftLbl'), leftEl = $('labLeft');
  const budgetFill = $('labBudgetFill'), budgetMsg = $('labBudgetMsg');
  const cardBox = $('labCard'), stick = $('labStick'), knob = $('labStickKnob'), pill = $('labPill');
  const guideBox = $('labGuide'), guideBtn = $('labGuideBtn'), summaryBox = $('labSummary');

  /* Money is whole pence so the sums are exact. The student buys inputs within £1.25 at the shelf,
     sets a selling price at the counter, and bakes at the oven. Added value per loaf is selling price
     minus bought-in materials; energy (£0.10) and wages are running costs, never deducted. */
  const PRICE_DEFAULT = 250, MIN_PRICE = 120, MAX_PRICE = 360, PRICE_STEP = 5, BUDGET = 125, WAGES = 55, ENERGY = 10;
  const SENTENCE = 'Added value is the selling price minus the cost of bought-in materials and components.';
  const WAGES_LINE = 'Wages are a running cost, not a bought-in material. Take them off the list so only bought-in inputs use the budget.';
  const OPTIONS = {
    ing: { items: [
      { id: 'plain', name: 'Plain flour mix', short: 'Plain', cost: 80 },
      { id: 'seeded', name: 'Seeded flour mix', short: 'Seeded', cost: 95 },
      { id: 'sourdough', name: 'Sourdough starter mix', short: 'Sourdough', cost: 105 },
    ] },
    pack: { items: [
      { id: 'bag', name: 'Paper bag', short: 'paper bag', cost: 20 },
      { id: 'box', name: 'Printed box', short: 'printed box', cost: 35 },
      { id: 'tin', name: 'Gift tin', short: 'gift tin', cost: 90 },
    ] },
  };
  const STATIONS = [
    { id: 'ingredients', solid: 'shelf', title: 'Ingredients shelf', kicker: 'Step 1 · Buy inputs within budget',
      prompt: 'Ingredients shelf · buy batch inputs' },
    { id: 'counter', solid: 'counter', title: 'Bakery counter', kicker: 'Step 2 · Set the selling price',
      prompt: 'Bakery counter · set your price' },
    { id: 'oven', solid: 'oven', title: 'The oven', kicker: 'Step 3 · Bake and see the result',
      prompt: 'The oven · bake this batch' },
  ];
  const GLB = '../site/models/bakery.glb?v=lab-8', POSTER = '../site/models/loaf.png?v=lab-1';
  const ROOM = { hx: 6, hz: 4.5 }, R = 0.3, EYE = 1.6, SPEED = 2.2, REACH = 2.2, FACING = 0.5;
  const SPAWN = { x: 0, z: 0, yaw: 40 * Math.PI / 180, pitch: -10 * Math.PI / 180 };
  const money = p => '£' + (p / 100).toFixed(2);
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const BOARD = { w: 512, h: 176, title: 'HEARTH & GRAIN', price: money(PRICE_DEFAULT) };
  const isTouch = () => !!(window.matchMedia && (matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints || 0) > 0));
  const sheetMode = () => !!(window.matchMedia && matchMedia('(max-width: 699.98px)').matches);
  const reduce = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- state: inputs at the shelf, price at the counter, result at the oven ---------- */
  const pick = { ing: null, pack: null };
  let wages = false, energySeen = false, lastChoice = null;
  let price = PRICE_DEFAULT, result = null;
  let open = null;                       /* station id: 'ingredients' | 'counter' | 'oven' | null */
  let fb = { refuse: '' };
  let sheetOpen = false;

  function opt(cat, id) { return OPTIONS[cat].items.find(i => i.id === id) || null; }
  function costOf(cat, id) { const o = opt(cat, id); return o ? o.cost : 0; }
  function boughtIn() { return costOf('ing', pick.ing) + costOf('pack', pick.pack); }
  function bothInputs() { return !!(pick.ing && pick.pack && boughtIn() <= BUDGET); }
  /* Downward demand line (illustrative): quantity demanded falls as the selling price rises, from
     96 loaves at £1.20 to 0 loaves at about £3.34. Linear, simple, and monotonic downward. */
  function soldAt(pPence) { return Math.max(0, Math.round((15000 - pPence * 45) / 100)); }
  function pctOf(av, p) { return p > 0 ? Math.round(av / p * 100) : 0; }

  function summaryHTML() {
    return `<h2>Last bake result</h2><div class="lab-summary-inner">
      <div><h3 style="margin:0 0 6px;font-size:14px;font-weight:500">Demand curve at the selling price</h3>${demandSvg(result)}
        <p style="margin:4px 0 0;font-size:13px">Inputs: ${opt('ing', result.ing).short} + ${opt('pack', result.pack).short.toLowerCase()}. Energy (${money(ENERGY)}) is not deducted.</p></div>
      <div>${resultBlockHTML(result, `<div class="lab-actions"><button type="button" class="lab-reset" data-reset>Reset</button></div>`, true)}</div></div>`;
  }

  function tradeLine(r) {
    if (r.av <= 0) return `At ${money(r.price)} the price barely covers (or misses) the ${money(r.bought)} inputs: the margin has collapsed even though ${r.q} loaves sell.`;
    if (r.q <= 8) return `At ${money(r.price)} each loaf adds ${money(r.av)}, but only ${r.q} loaves sell: the high price drives buyers away.`;
    return `At ${money(r.price)} ${r.q} loaves sell with ${money(r.av)} added value each — a lower price sells more loaves on a thinner margin, a higher price the reverse.`;
  }

  /* ---------- readout, budget bar and result blocks ---------- */
  function readout() {
    readBox.classList.toggle('has-result', !!result);
    if (result) {
      const r = result;
      const stale = r.price !== price || r.bought !== boughtIn();
      readBox.setAttribute('aria-label', `Last bake: bought-in ${money(r.bought)}, selling price ${money(r.price)}, added value per loaf ${money(r.av)}, ${r.q} loaves sold on the demand line.`);
      readBox.innerHTML = `<div class="lab-read-full">
        <span class="lab-r-row"><span>Bought-in</span><b>${money(r.bought)}</b></span>
        <span class="lab-r-row"><span>Selling price</span><b>${money(r.price)}</b></span>
        <div class="lab-pair">
          <div class="lab-p-cell"><span>Added value / loaf</span><b class="${r.av < 0 ? 'bad' : ''}" data-lab-av>${money(r.av)}</b><small>${pctOf(r.av, r.price)}% margin</small></div>
          <div class="lab-p-cell"><span>Loaves sold</span><b data-lab-sold>${f0q(r.q)}</b><small>demand line</small></div>
        </div>
        ${stale ? '<span class="lab-stale">Settings changed — bake again for a new result.</span>' : ''}
      </div>
      <div class="lab-read-bar" aria-hidden="true"><b class="lab-b-av">AV ${money(r.av)}</b><span class="lab-b-pct">· ${r.q} sold</span></div>`;
      return;
    }
    const b = boughtIn(), estAv = price - b;
    readBox.setAttribute('aria-label', `Draft: selling price ${money(price)}, bought-in ${money(b)}. Bake at the oven to find how many loaves sell.`);
    readBox.innerHTML = `<div class="lab-read-full">
      <span class="lab-r-row"><span>Selling price</span><b>${money(price)}</b></span>
      <span class="lab-r-row"><span>Bought-in</span><b>${money(b)}</b></span>
      <span class="lab-r-row"><span>Draft margin / loaf</span><b>${money(estAv)}</b></span>
      <span class="lab-r-ticks"><span>Bake at the oven for loaves sold</span></span>
    </div>
    <div class="lab-read-bar" aria-hidden="true"><span class="lab-b-num">${money(price)}</span><span class="lab-b-op">−</span><span class="lab-b-num">${money(b)}</span><span class="lab-b-op">=</span><b class="lab-b-av">${money(estAv)}</b></div>`;
  }
  function f0q(q) { return String(q); }

  function budgetBar() {
    const s = boughtIn(), over = s > BUDGET;
    budgetBox.classList.toggle('over', over || wages);
    spentEl.textContent = money(s);
    leftLbl.textContent = over ? 'Over by' : 'Left';
    leftEl.textContent = money(over ? s - BUDGET : BUDGET - s);
    budgetFill.style.width = Math.min(100, s / BUDGET * 100) + '%';
    budgetMsg.hidden = !wages;
    budgetMsg.innerHTML = wages ? `${WAGES_LINE} <button type="button" data-wages="remove">Remove it</button>` : '';
  }

  function syncBar() {
    if (budgetBox.hidden || hud.hidden) return;
    const h = Math.ceil(budgetBox.getBoundingClientRect().height);
    if (h > 0) stage.style.setProperty('--bar-h', h + 'px');
    if (!readBox.hidden && readBox.getBoundingClientRect().height > 0 && !sheetMode()) {
      const top = Math.ceil(readBox.getBoundingClientRect().bottom - stage.getBoundingClientRect().top + 8);
      if (top > 0) stage.style.setProperty('--guide-top', top + 'px');
    }
  }

  /* ---------- the guide: every input choice with its price, always in step with the stations ---------- */
  function afford(cat, id) {
    const otherCat = cat === 'ing' ? 'pack' : 'ing';
    const total = costOf(cat, id) + (pick[otherCat] ? costOf(otherCat, pick[otherCat]) : 0);
    return { total, ok: total <= BUDGET };
  }
  function whyNot(cat, id, total) {
    const otherCat = cat === 'ing' ? 'pack' : 'ing';
    const other = opt(otherCat, pick[otherCat]);
    return other
      ? `With ${other.short} that is ${money(total)}, over the ${money(BUDGET)} budget.`
      : money(total) + ' is over the ' + money(BUDGET) + ' budget.';
  }
  function guideHTML() {
    let h = `<div class="lab-sheet-head"><span>Batch choices</span><button type="button" class="lab-sheet-close" data-gclose>Close</button></div>
      <p class="lab-guide-kicker">Batch inputs · budget ${money(BUDGET)}</p>`;
    for (const [cat, label] of [['ing', 'Ingredients'], ['pack', 'Packaging']]) {
      h += `<div class="lab-guide-group" role="group" aria-label="${label}"><span class="lab-guide-head">${label}</span>`;
      for (const it of OPTIONS[cat].items) {
        const chosen = pick[cat] === it.id;
        const a = afford(cat, it.id);
        const off = !chosen && !a.ok;
        h += `<button type="button" class="lab-g-row${chosen ? ' sel' : ''}${off ? ' off' : ''}" data-gpick="${cat}:${it.id}" aria-pressed="${chosen}"${off ? ' disabled' : ''}>`
          + `<span class="lab-g-name">${it.short}${chosen ? ' <i aria-hidden="true">✓</i>' : ''}</span><b class="lab-g-cost">${money(it.cost)}</b>`
          + (off ? `<span class="lab-g-why">${whyNot(cat, it.id, a.total)}</span>` : '')
          + `</button>`;
      }
      h += `</div>`;
    }
    h += `<p class="lab-card-lead" style="margin:2px 0 0">Counter price: <b data-guide-price>${money(price)}</b><br>Oven: <b>${result ? 'baked — see result' : 'not baked yet'}</b></p>`;
    return h;
  }
  function guide() { guideBox.innerHTML = guideHTML(); }

  function syncGuide() {
    const phone = sheetMode();
    if (!phone) sheetOpen = false;
    guideBox.classList.toggle('open', sheetOpen);
    guideBtn.setAttribute('aria-expanded', sheetOpen ? 'true' : 'false');
    guideBtn.hidden = !phone || !!open || sheetOpen || hud.hidden || dead;
  }
  function openSheet() { if (!sheetMode() || open) return; sheetOpen = true; syncGuide(); }
  function closeSheet() { if (!sheetOpen) return; sheetOpen = false; syncGuide(); }

  function resultRowsHTML(r) {
    return `<span class="lab-w-row"><span>Bought-in (inputs)</span><b>${money(r.bought)}</b></span>
      <span class="lab-w-row"><span>Selling price</span><b>${money(r.price)}</b></span>`;
  }
  function resultBlockHTML(r, actions, noSvg) {
    const pct = pctOf(r.av, r.price);
    return `<div class="lab-working" data-lab-result>
      ${resultRowsHTML(r)}
      <div class="lab-pair">
        <div class="lab-p-cell"><span>Added value per loaf</span><b class="${r.av < 0 ? 'bad' : ''}" data-lab-av>${money(r.av)}</b><small>margin: ${pct}% of price</small></div>
        <div class="lab-p-cell"><span>Loaves sold</span><b data-lab-sold>${r.q}</b><small>on the demand line</small></div>
      </div>
      ${noSvg ? '' : demandSvg(r)}
      <span class="lab-w-row lab-w-total"><span>Added value across loaves sold</span><b class="${r.av * r.q < 0 ? 'bad' : ''}">${money(r.av * r.q)}</b></span>
    </div>
    <p class="lab-trade" data-lab-trade>${tradeLine(r)}</p>
    ${actions || ''}`;
  }
  function demandSvg(r) {
    const x0 = 34, x1 = 336, y0 = 94, y1 = 14, pMin = 120, pMax = 360, qMax = 100;
    const X = p => x0 + (cl(p, pMin, pMax) - pMin) / (pMax - pMin) * (x1 - x0);
    const Y = q => y0 - cl(q, 0, qMax) / qMax * (y0 - y1);
    const choke = 15000 / 45;
    return `<svg class="lab-demand" viewBox="0 0 360 118" role="img" aria-label="Downward demand line: at ${money(r.price)} customers buy ${r.q} loaves">
      <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="currentColor" opacity=".35"/>
      <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="currentColor" opacity=".35"/>
      <line x1="${X(120)}" y1="${Y(soldAt(120))}" x2="${X(choke)}" y2="${Y(0)}" stroke="var(--lab-green)" stroke-width="3" stroke-linecap="round"/>
      <line x1="${X(r.price)}" y1="${y0}" x2="${X(r.price)}" y2="${Y(r.q)}" stroke="currentColor" stroke-dasharray="3 3" opacity=".4"/>
      <circle cx="${X(r.price)}" cy="${Y(r.q)}" r="5" fill="${r.av < 0 || r.q === 0 ? 'var(--lab-red)' : 'var(--lab-green)'}"/>
      <text x="${x0}" y="110" font-size="10.5" fill="currentColor">£1.20</text>
      <text x="${x1}" y="110" font-size="10.5" text-anchor="end" fill="currentColor">price £3.60</text>
      <text x="${x0 - 8}" y="${y1 + 4}" font-size="10.5" text-anchor="end" fill="currentColor">loaves</text>
    </svg>`;
  }
  function renderAll() {
    readout(); budgetBar(); guide();
    if (open) cardBox.innerHTML = stationHTML(STATIONS.find(s => s.id === open) || STATIONS[0]);
    summaryBox.hidden = !result;
    summaryBox.innerHTML = result ? summaryHTML() : '';
    syncBar(); syncGuide();
  }

  /* ---------- station panels ---------- */
  function pickGroup(cat, label) {
    let h = `<div class="lab-guide-head" style="margin:6px 0 4px">${label}</div><div class="lab-choices" role="group" aria-label="${label}">`;
    for (const it of OPTIONS[cat].items) {
      const sel = pick[cat] === it.id;
      h += `<button type="button" class="lab-choice${sel ? ' sel' : ''}" data-pick="${cat}:${it.id}" aria-pressed="${sel}"${!sel && !afford(cat, it.id).ok ? ' disabled style="opacity:.55;cursor:not-allowed"' : ''}>
        <span>${it.short}${sel ? ' ✓' : ''}</span><b>${money(it.cost)}</b></button>`;
    }
    return h + `</div>`;
  }
  function priceControlHTML() {
    return `<div class="lab-price-ctl">
      <div class="lab-price-head"><span>Selling price</span><b data-price-val>${money(price)}</b></div>
      <div class="lab-price-row">
        <button type="button" class="lab-price-step" data-price-step="-5" aria-label="Lower price by 5p">−</button>
        <input type="range" id="labPriceRange" data-price-range min="${MIN_PRICE}" max="${MAX_PRICE}" step="${PRICE_STEP}" value="${price}" aria-label="Selling price per loaf">
        <button type="button" class="lab-price-step" data-price-step="5" aria-label="Raise price by 5p">+</button>
      </div>
      <div class="lab-price-scale"><span>£1.20 (low)</span><span>£3.60 (high)</span></div>
    </div>`;
  }
  function stationHTML(s) {
    let h = `<p class="lab-card-kicker">${s.kicker}</p><h2>${s.title}</h2>`;
    if (s.id === 'ingredients') {
      h += `<p class="lab-card-lead">Choose the ingredient and packaging for the batch. Bought-in cost changes with your recipe and packaging. Spent: <b>${money(boughtIn())}</b> of ${money(BUDGET)}.</p>`;
      h += pickGroup('ing', 'Ingredient for the batch') + pickGroup('pack', 'Packaging bought in');
      if (pick.ing || pick.pack) h += `<p style="margin:0 0 6px"><button type="button" class="lab-undo" data-undo="ing">Clear ingredient</button> · <button type="button" class="lab-undo" data-undo="pack">Clear packaging</button></p>`;
      if (fb.refuse) h += `<p class="lab-refuse" role="alert">${fb.refuse}</p>`;
      h += `<div class="lab-decoy${wages ? ' counted' : ''}">
          <div><span class="lab-decoy-title">Baker's wages card</span><span class="lab-decoy-sub">${money(WAGES)} · a bought-in material?</span></div>
          ${wages ? '<button type="button" class="lab-decoy-btn" data-wages="remove">Remove it</button>' : '<button type="button" class="lab-decoy-btn" data-wages="add">Add to budget</button>'}
        </div>`;
      if (wages) h += `<p class="lab-wages-note" role="alert">${WAGES_LINE}</p>`;
      if (bothInputs()) h += `<button type="button" class="lab-see" data-open-station="counter">Next: set the price at the counter →</button>`;
      h += `<button type="button" class="lab-close" data-close>Close</button>`;
      return h;
    }
    if (s.id === 'counter') {
      const estAv = price - boughtIn(), estQ = soldAt(price);
      h += `<p class="lab-card-lead">Set the selling price for your batch. Bought-in inputs cost <b>${money(boughtIn())}</b>${bothInputs() ? '' : ' (choose an ingredient and packaging at the shelf)'}. Demand falls as price rises.</p>`;
      h += priceControlHTML();
      h += `<div class="lab-working">
        <span class="lab-w-row"><span>Margin per loaf at ${money(price)}</span><b data-price-margin class="${estAv < 0 ? 'bad' : ''}">${money(estAv)}</b></span>
        <span class="lab-w-row"><span>Loaves that would sell</span><b data-price-sold>${estQ}</b></span>
      </div>`;
      if (result) h += `<p class="lab-card-lead">Last bake was at <b>${money(result.price)}</b> (${result.q} loaves sold). Bake again at the oven to apply your new settings.</p>`;
      h += `<button type="button" class="lab-see" data-open-station="oven">Next: bake at the oven →</button>`;
      h += `<button type="button" class="lab-close" data-close>Close</button>`;
      return h;
    }
    /* The oven: bake, then read the result rather than a sum. Energy is a running cost, not deducted. */
    h += `<p class="lab-card-lead">Oven energy is ${money(ENERGY)} per loaf — a running cost paid out of added value, never taken off as bought-in.</p>`;
    h += `<button type="button" class="lab-bake" data-bake${bothInputs() ? '' : ' disabled'}>Bake this batch at ${money(price)}</button>`;
    if (!bothInputs()) h += `<p class="lab-refuse">Choose an ingredient and packaging within ${money(BUDGET)} at the shelf before baking.</p>`;
    if (result) h += resultBlockHTML(result, `<div class="lab-actions"><button type="button" class="lab-reset" data-reset>Reset</button><button type="button" class="lab-see" style="margin:0" data-close>Close</button></div>`);
    else h += `<p class="lab-card-sentence">${SENTENCE}</p>`;
    return h;
  }

  function revealCard() {
    cardBox.hidden = false; promptBox.hidden = true; stick.hidden = true; hidePill(); closeSheet();
    if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock();
  }

  /* ---------- the bottom-centre "Click to look around" pill (desktop, after a card closes) ---------- */
  let pillTimer = 0, pillFade = 0, everIn = false;
  function hidePill() {
    clearTimeout(pillTimer); clearTimeout(pillFade);
    pill.hidden = true; pill.classList.remove('fade');
  }
  function showPill() {
    if (isTouch()) return;
    clearTimeout(pillTimer); clearTimeout(pillFade);
    pill.hidden = false; pill.classList.remove('fade');
    pillTimer = setTimeout(() => {
      pill.classList.add('fade');
      pillFade = setTimeout(() => { pill.hidden = true; pill.classList.remove('fade'); }, reduce() ? 0 : 750);
    }, 4000);
  }

  function openStation(idOrObj) {
    const s = typeof idOrObj === 'string' ? STATIONS.find(x => x.id === idOrObj) : idOrObj;
    if (!s) return;
    open = s.id; fb = { refuse: '' };
    if (s.id === 'oven') energySeen = true;
    renderAll(); cardBox.scrollTop = 0; revealCard();
  }
  function closeCard() {
    open = null; fb = { refuse: '' }; cardBox.hidden = true;
    if (isTouch()) stick.hidden = false; else showPill();
    syncGuide();
  }
  function attempt(cat, id) {
    const nI = cat === 'ing' ? id : pick.ing, nP = cat === 'pack' ? id : pick.pack;
    const total = costOf('ing', nI) + costOf('pack', nP);
    if (total > BUDGET) {
      fb = { refuse: `${money(costOf('ing', nI))} + ${money(costOf('pack', nP))} = ${money(total)}, over the ${money(BUDGET)} input budget. Choose a cheaper option.` };
      renderAll(); return;
    }
    pick[cat] = id; lastChoice = { cat, id };
    fb = { refuse: '' };
    renderAll();
  }
  function undo(cat) { pick[cat] = null; fb = { refuse: '' }; renderAll(); }
  function setWages(on) { wages = on; renderAll(); }

  function setPrice(p, fromSlider) {
    price = cl(Math.round(p / PRICE_STEP) * PRICE_STEP, MIN_PRICE, MAX_PRICE);
    BOARD.price = money(price);
    if (typeof refreshBoardTexture === 'function') refreshBoardTexture();
    if (fromSlider) {
      readout();
      const gp = guideBox.querySelector('[data-guide-price]'); if (gp) gp.textContent = money(price);
      const pv = cardBox.querySelector('[data-price-val]'); if (pv) pv.textContent = money(price);
      const pm = cardBox.querySelector('[data-price-margin]'); if (pm) { pm.textContent = money(price - boughtIn()); pm.classList.toggle('bad', price - boughtIn() < 0); }
      const ps = cardBox.querySelector('[data-price-sold]'); if (ps) ps.textContent = String(soldAt(price));
      const ri = cardBox.querySelector('[data-price-range]'); if (ri && +ri.value !== price) ri.value = String(price);
      syncBar();
      return;
    }
    renderAll();
  }

  function bake() {
    if (!bothInputs()) return;
    const b = boughtIn();
    result = { ing: pick.ing, pack: pick.pack, bought: b, price, av: price - b, q: soldAt(price) };
    open = 'oven';
    renderAll(); cardBox.scrollTop = 0; revealCard();
  }
  function reset() {
    pick.ing = null; pick.pack = null; wages = false; energySeen = false; lastChoice = null;
    price = PRICE_DEFAULT; result = null; BOARD.price = money(price);
    if (typeof refreshBoardTexture === 'function') refreshBoardTexture();
    fb = { refuse: '' }; open = null; cardBox.hidden = true;
    player.x = SPAWN.x; player.z = SPAWN.z; player.yaw = SPAWN.yaw; player.pitch = SPAWN.pitch;
    renderAll();
    if (isTouch()) stick.hidden = false; else showPill();
  }

  cardBox.addEventListener('click', e => {
    const stepBtn = e.target.closest('[data-price-step]');
    if (stepBtn) { setPrice(price + +stepBtn.dataset.priceStep, false); return; }
    if (e.target.closest('[data-bake]')) { bake(); return; }
    const openBtn = e.target.closest('[data-open-station]');
    if (openBtn) { openStation(openBtn.dataset.openStation); return; }
    const pickBtn = e.target.closest('[data-pick]');
    if (pickBtn && !pickBtn.disabled) { const [cat, id] = pickBtn.dataset.pick.split(':'); attempt(cat, id); return; }
    const undoBtn = e.target.closest('[data-undo]');
    if (undoBtn) { undo(undoBtn.dataset.undo); return; }
    const wagesBtn = e.target.closest('[data-wages]');
    if (wagesBtn) { setWages(wagesBtn.dataset.wages === 'add'); return; }
    if (e.target.closest('[data-reset]')) { reset(); return; }
    if (e.target.closest('[data-close]')) closeCard();
  });
  cardBox.addEventListener('input', e => {
    if (e.target.matches && e.target.matches('[data-price-range]')) setPrice(+e.target.value, true);
  });
  summaryBox.addEventListener('click', e => { if (e.target.closest('[data-reset]')) reset(); });
  budgetBox.addEventListener('click', e => {
    const wagesBtn = e.target.closest('[data-wages]');
    if (wagesBtn) setWages(wagesBtn.dataset.wages === 'add');
  });
  guideBox.addEventListener('click', e => {
    if (e.target.closest('[data-gclose]')) { closeSheet(); return; }
    const row = e.target.closest('[data-gpick]');
    if (!row || row.disabled) return;
    const [cat, id] = row.dataset.gpick.split(':');
    if (pick[cat] === id) { undo(cat); return; }
    const a = afford(cat, id);
    if (!a.ok) return;
    attempt(cat, id);
  });
  guideBtn.addEventListener('click', () => { if (sheetOpen) closeSheet(); else openSheet(); });

  /* ---------- three.js: imported only when the page starts ---------- */
  let THREE = null, renderer = null, scene = null, camera = null;
  let colliders = [], stationBoxes = {}, raf = 0, dead = false;
  const player = { x: SPAWN.x, z: SPAWN.z, yaw: SPAWN.yaw, pitch: SPAWN.pitch };
  const keys = {}; let stickVec = { x: 0, y: 0 }, bob = 0, bobPhase = 0, near = null;
  let locked = false, frames = 0, fpsT = 0, fps = 0;

  function fallback() {
    dead = true; cancelAnimationFrame(raf);
    canvas.hidden = true; loadBox.hidden = true; enterBtn.hidden = true; stick.hidden = true;
    promptBox.hidden = true; hud.hidden = true; readBox.hidden = true; cardBox.hidden = true; summaryBox.hidden = true; hidePill();
    sheetOpen = false; guideBox.hidden = true; guideBox.classList.remove('open'); guideBtn.hidden = true;
    poster.src = POSTER; poster.hidden = false;
  }

  /* A soft contact-shadow sprite drawn once at 128 px (well under the 256 px texture budget):
     grounds every floor-standing piece on phones, where real shadow maps are off. */
  function shadowTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(64, 64, 8, 64, 64, 62);
    grad.addColorStop(0, 'rgba(18,10,4,0.55)');
    grad.addColorStop(0.55, 'rgba(18,10,4,0.28)');
    grad.addColorStop(1, 'rgba(18,10,4,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /* The price board face: one 512 px canvas texture, redrawn in place when the counter price changes. */
  let boardTex = null, boardCtx = null;
  function drawBoardFace() {
    if (!boardCtx) return;
    const g = boardCtx, w = BOARD.w, h = BOARD.h;
    g.fillStyle = '#1c4632'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#c6da90'; g.fillRect(13, 12, w - 26, 28);
    g.fillStyle = '#173a29'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '600 20px Georgia, "Times New Roman", serif';
    g.fillText(BOARD.title, w / 2, 27);
    g.fillStyle = '#f8f1dd';
    const label = 'LOAVES ' + BOARD.price;
    let px = 66;
    for (;;) { g.font = `700 ${px}px Georgia, "Times New Roman", serif`; if (g.measureText(label).width <= w - 44 || px <= 24) break; px -= 2; }
    g.fillText(label, w / 2, 112);
  }
  function refreshBoardTexture() { drawBoardFace(); if (boardTex) boardTex.needsUpdate = true; }
  function boardTexture() {
    if (boardTex) return boardTex;
    const c = document.createElement('canvas'); c.width = BOARD.w; c.height = BOARD.h;
    boardCtx = c.getContext('2d'); drawBoardFace();
    boardTex = new THREE.CanvasTexture(c);
    boardTex.colorSpace = THREE.SRGBColorSpace;
    boardTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    boardTex.minFilter = THREE.LinearMipmapLinearFilter;
    boardTex.magFilter = THREE.LinearFilter;
    return boardTex;
  }

  function buildScene(gltf) {
    scene = gltf.scene;
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, toneMapped: false, opacity: 0.85 });
    const shadowGeo = new THREE.PlaneGeometry(1, 1); shadowGeo.rotateX(-Math.PI / 2);

    const box = new THREE.Box3();
    scene.traverse(o => {
      if (!o.isMesh) return;
      const nm = String(o.name || (o.parent && o.parent.name) || '');
      const isShell = /^(floor|floor_seams|ceiling|beams|wall_|wainscot|window_|door$|door_frame|door_glass|door_plate|price_board|price_board_frame|price_board_header|price_board_title|price_board_line|lamp_|prop_clock|prop_menu|prop_wall_|prop_door_)/.test(nm);
      o.castShadow = !isShell;
      o.receiveShadow = !/^(floor_seams|lamp_|prop_clock|prop_menu)/.test(nm);
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach(m => {
        if (!m) return;
        const mn = String(m.name || '');
        if (m.emissive && m.emissive.getHex() !== 0) {
          m.emissiveIntensity = mn === 'oven-glow' ? 2.2 : mn === 'lamp-glow' ? 2.6 : 1.5;
        }
        if (mn === 'brass') { m.metalness = 0.55; m.roughness = 0.3; }
        if (mn === 'daylight') { m.roughness = 0.3; }
      });

      box.setFromObject(o);
      const w = box.max.x - box.min.x, d = box.max.z - box.min.z, h = box.max.y - box.min.y;
      const cx = (box.min.x + box.max.x) / 2, cz = (box.min.z + box.max.z) / 2;
      const isSolid = /^(counter|oven|shelf|stack)$/.test(nm) || /^solid[-_]/.test(nm);
      const isFloorProp = /^prop[-_]/.test(nm) && box.min.y < 0.08 && h > 0.15;
      if (isSolid || isFloorProp) {
        const b = { name: nm, minX: box.min.x, maxX: box.max.x, minZ: box.min.z, maxZ: box.max.z };
        colliders.push(b);
        if (/^(shelf|stack|oven|counter)$/.test(nm)) stationBoxes[nm] = b;
        if (isFloorProp || /^(counter|shelf|oven|solid_front_bench)$/.test(nm)) {
          const sh = new THREE.Mesh(shadowGeo, shadowMat);
          sh.position.set(cx, 0.018, cz);
          sh.scale.set(Math.max(w * 1.22, 0.35), Math.max(d * 1.22, 0.35), 1);
          sh.renderOrder = 1;
          scene.add(sh);
        }
      }
    });
    for (const s of STATIONS) {
      if (!stationBoxes[s.solid]) throw new Error('bakery.glb is missing ' + s.solid);
    }
    if (!colliders.length) throw new Error('bakery.glb has no colliders');

    /* One warm key light (from the front left, casting shadows on desktop), a soft fill from the
       front right so the shelf front (+X) and oven front (+Z) both read, one hemisphere fill, and
       low warm point lights under the three pendant lamps that now hang over the counter. The oven
       mouth, pendant bulbs and window panes carry their own emissive glow in the model. */
    scene.add(new THREE.HemisphereLight(0xfff3e2, 0x6b4f35, 0.95));
    const key = new THREE.DirectionalLight(0xffd9ad, 2.2);
    key.position.set(-3.6, 3.1, 3.4);
    key.target.position.set(0.2, 0.7, -0.9); scene.add(key.target);
    if (!isTouch()) {
      key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
      key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
      const c = key.shadow.camera; c.left = -8; c.right = 8; c.top = 7; c.bottom = -7; c.near = 0.5; c.far = 18;
    }
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffe4c4, 0.9);
    fill.position.set(4.2, 2.6, 2.6);
    fill.target.position.set(-0.8, 0.9, -0.4); scene.add(fill.target); scene.add(fill);
    [[2.475, -0.25], [2.475, 1.25], [2.475, 2.75]].forEach(([x, z]) => {
      const p = new THREE.PointLight(0xffc98a, 2.6, 4.0, 2);
      p.position.set(x, 2.28, z); scene.add(p);
    });

    /* the price board face: the 512 px canvas texture on a plane just in front of the board */
    const boardFace = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.031),
      new THREE.MeshStandardMaterial({ map: boardTexture(), roughness: 0.86, metalness: 0 }));
    boardFace.name = 'price_board_lettering';
    boardFace.position.set(-0.45, 2.35, -4.428);
    scene.add(boardFace);

    camera = new THREE.PerspectiveCamera(70, stage.clientWidth / stage.clientHeight, 0.05, 60);
    camera.position.set(player.x, EYE, player.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.set(player.pitch, player.yaw, 0);
  }

  async function start() {
    let t, lo;
    try {
      const mods = await Promise.all([import('three'), import('three/addons/loaders/GLTFLoader.js')]);
      t = mods[0]; lo = mods[1];
    } catch (e) { console.error('3D lab: three.js did not load', e); return fallback(); }
    THREE = t;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
    catch (e) { console.error('3D lab: WebGL is unavailable', e); return fallback(); }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));   /* capped: quality drops before frame rate */
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    if (!isTouch()) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; }

    let gltf;
    try {
      gltf = await new lo.GLTFLoader().loadAsync(GLB, xhr => {
        if (xhr && xhr.lengthComputable) { const p = Math.round(xhr.loaded / xhr.total * 100); barI.style.width = p + '%'; loadTxt.textContent = 'Opening the bakery… ' + p + '%'; }
      });
    } catch (e) { console.error('3D lab: the bakery model did not load', e); return fallback(); }
    if (dead) return;
    try { buildScene(gltf); } catch (e) { console.error('3D lab: the bakery model is incomplete', e); return fallback(); }

    /* A small procedural environment so the brass and oak pick up soft reflections (one-off cost). */
    try {
      const envMod = await import('three/addons/environments/RoomEnvironment.js');
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new envMod.RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.32;
      pmrem.dispose();
    } catch (e) { /* reflections are a bonus, never a reason to fail */ }

    /* Desktop: pointer lock gives mouse look, Esc releases it. Touch: drag and thumbstick. */
    if (!isTouch()) {
      document.addEventListener('pointerlockchange', () => {
        locked = document.pointerLockElement === canvas;
        if (locked) { everIn = true; hidePill(); enterBtn.hidden = true; }
        else if (!open) { if (everIn) showPill(); else enterBtn.hidden = false; }
      });
      document.addEventListener('mousemove', e => {
        if (!locked) return;
        player.yaw -= (e.movementX || 0) * 0.0022;
        player.pitch = cl(player.pitch - (e.movementY || 0) * 0.0022, -1.15, 1.15);
      });
    }

    loadBox.hidden = true; hud.hidden = false; readBox.hidden = false; guideBox.hidden = false;
    renderAll();
    if (isTouch()) stick.hidden = false; else enterBtn.hidden = false;
    loop();
  }

  function requestLock() {
    if (isTouch() || !canvas.requestPointerLock) return;
    try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => { }); } catch (e) { }
  }

  /* ---------- walking: keys and thumbstick in, AABB collision out ---------- */
  function hits(x, z) {
    for (const b of colliders) if (x > b.minX - R && x < b.maxX + R && z > b.minZ - R && z < b.maxZ + R) return true;
    return false;
  }
  function boxDist(b, x, z) {
    const dx = Math.max(b.minX - x, 0, x - b.maxX), dz = Math.max(b.minZ - z, 0, z - b.maxZ);
    return Math.hypot(dx, dz);
  }
  function step(dt) {
    let fw = 0, sd = 0;
    if (!open) {
      if (keys.w || keys.arrowup) fw += 1;
      if (keys.s || keys.arrowdown) fw -= 1;
      if (keys.a || keys.arrowleft) sd -= 1;
      if (keys.d || keys.arrowright) sd += 1;
      fw += -stickVec.y; sd += stickVec.x;
    }
    const raw = Math.hypot(fw, sd), mag = Math.min(1, raw);
    if (mag > 0.01) {
      const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw);
      const nx = (-sy * fw + cy * sd) / raw;
      const nz = (-cy * fw - sy * sd) / raw;
      let x = player.x + nx * SPEED * mag * dt, z = player.z + nz * SPEED * mag * dt;
      x = cl(x, -ROOM.hx + R, ROOM.hx - R); z = cl(z, -ROOM.hz + R, ROOM.hz - R);
      if (hits(x, player.z)) x = player.x;
      if (hits(x, z)) z = player.z;
      player.x = x; player.z = z;
      if (reduce()) bob = 0;
      else { bobPhase += dt * 9; bob += (Math.sin(bobPhase) * 0.028 - bob) * Math.min(1, dt * 10); }
    } else bob += (0 - bob) * Math.min(1, dt * 8);

    camera.position.set(player.x, EYE + bob, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0);

    /* The station the player is facing within the 2.2 m reach: turning towards a station is enough
       to bring up its prompt, no walking needed. Each station's nearest point on its box gives the
       direction; the most directly faced station wins, and a station behind or beside the view is
       ignored until the player turns towards it. */
    near = null;
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    let best = -Infinity;
    for (const s of STATIONS) {
      const b = stationBoxes[s.solid]; if (!b) continue;
      const d = boxDist(b, player.x, player.z);
      if (d > REACH) continue;
      const px = cl(player.x, b.minX, b.maxX), pz = cl(player.z, b.minZ, b.maxZ);
      let dx = px - player.x, dz = pz - player.z;
      const m = Math.hypot(dx, dz);
      if (m < 1e-6) { dx = fx; dz = fz; } else { dx /= m; dz /= m; }
      const dot = fx * dx + fz * dz;
      if (dot < FACING) continue;
      const score = dot * 2 - d * 0.25;
      if (score > best) { best = score; near = s; }
    }
    if (near && !open) {
      promptBox.hidden = false;
      promptBtn.textContent = (isTouch() ? '' : 'E · ') + promptText(near) + (isTouch() ? ' — tap' : '');
    } else promptBox.hidden = true;
  }

  /* The prompt in the room reflects the choice made for that station, whether it came from the
     station panel or from the guide. */
  function promptText(s) {
    if (s.id === 'ingredients') return bothInputs() ? `Ingredients shelf · inputs ${money(boughtIn())} chosen ✓` : 'Ingredients shelf · buy inputs (£1.25 budget)';
    if (s.id === 'counter') return `Bakery counter · selling price ${money(price)}`;
    if (s.id === 'oven') return result && result.price === price && result.bought === boughtIn() ? `The oven · baked at ${money(result.price)} (${result.q} sold)` : `The oven · bake at ${money(price)}`;
    return s.prompt;
  }

  function loop() {
    let last = performance.now();
    const tick = now => {
      if (dead) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      if (!document.hidden) {
        step(dt);
        renderer.render(scene, camera);
        frames++;
        if (now - fpsT >= 1000) { fps = Math.round(frames * 1000 / (now - fpsT)); frames = 0; fpsT = now; }
      }
      raf = requestAnimationFrame(tick);
    };
    fpsT = performance.now();
    raf = requestAnimationFrame(tick);
  }

  /* ---------- input: keyboard, pointer lock, touch drag and thumbstick ---------- */
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      if (k === 'escape') { if (open) closeCard(); else if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock(); }
      return;
    }
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    if (k === 'e') { if (open) closeCard(); else if (near) openStation(near); return; }
    if (k === 'escape') { if (sheetOpen) { closeSheet(); return; } if (open) closeCard(); else if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock(); return; }
    keys[k] = true;
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  enterBtn.addEventListener('click', requestLock);
  pill.addEventListener('click', requestLock);
  canvas.addEventListener('click', () => { if (!isTouch() && !open) requestLock(); });
  promptBtn.addEventListener('click', e => { e.preventDefault(); if (near) openStation(near); });

  let look = null;
  canvas.addEventListener('pointerdown', e => {
    if (isTouch() && !look && !open) { look = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { canvas.setPointerCapture(e.pointerId); } catch (err) { } }
  });
  canvas.addEventListener('pointermove', e => {
    if (!look || e.pointerId !== look.id) return;
    player.yaw -= (e.clientX - look.x) * 0.0045;
    player.pitch = cl(player.pitch - (e.clientY - look.y) * 0.0045, -1.15, 1.15);
    look.x = e.clientX; look.y = e.clientY;
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  const endLook = e => { if (look && e.pointerId === look.id) look = null; };
  canvas.addEventListener('pointerup', endLook); canvas.addEventListener('pointercancel', endLook);

  let move = null;
  stick.addEventListener('pointerdown', e => { move = { id: e.pointerId }; try { stick.setPointerCapture(e.pointerId); } catch (err) { } e.preventDefault(); });
  stick.addEventListener('pointermove', e => {
    if (!move || e.pointerId !== move.id) return;
    const r = stick.getBoundingClientRect();
    let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const m = Math.hypot(dx, dy), lim = r.width / 2 - 10;
    if (m > lim) { dx = dx / m * lim; dy = dy / m * lim; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    stickVec = { x: dx / lim, y: dy / lim };
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  const endMove = e => { if (move && e.pointerId === move.id) { move = null; stickVec = { x: 0, y: 0 }; knob.style.transform = ''; } };
  stick.addEventListener('pointerup', endMove); stick.addEventListener('pointercancel', endMove);

  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      if (!renderer || !camera) return;
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      syncBar();
    }).observe(stage);
  }
  addEventListener('pagehide', () => {
    dead = true; cancelAnimationFrame(raf);
    if (renderer) { try { renderer.dispose(); } catch (e) { } try { renderer.forceContextLoss(); } catch (e) { } }
  });

  /* A tiny read-only handle for the site's own browser checks (never shown to students). */
  window.__lab = {
    get pos() { return { x: +player.x.toFixed(3), z: +player.z.toFixed(3), yaw: +player.yaw.toFixed(3), pitch: +player.pitch.toFixed(3) }; },
    get fps() { return fps; },
    get near() { return near ? near.id : null; },
    get open() { return open; },
    get colliders() { return colliders.length; },
    get boxes() { return colliders.map(b => ({ name: b.name, minX: +b.minX.toFixed(3), maxX: +b.maxX.toFixed(3), minZ: +b.minZ.toFixed(3), maxZ: +b.maxZ.toFixed(3) })); },
    get spawn() { return { x: SPAWN.x, z: SPAWN.z, yaw: +SPAWN.yaw.toFixed(3), pitch: +SPAWN.pitch.toFixed(3) }; },
    get board() { return { width: BOARD.w, height: BOARD.h, price: BOARD.price, title: BOARD.title }; },
    get pill() { return { hidden: pill.hidden, fade: pill.classList.contains('fade'), text: pill.innerText.trim(), opacity: pill.hidden ? 0 : +getComputedStyle(pill).opacity }; },
    get guide() {
      const rows = [...guideBox.querySelectorAll('.lab-g-row')].map(b => ({ pick: b.dataset.gpick, chosen: b.classList.contains('sel'), off: b.classList.contains('off'), disabled: b.disabled, name: b.querySelector('.lab-g-name').innerText.trim(), cost: b.querySelector('.lab-g-cost').innerText.trim(), why: b.querySelector('.lab-g-why') ? b.querySelector('.lab-g-why').innerText.trim() : '' }));
      const ocEl = guideBox.querySelector('.lab-guide-oc p');
      return { hidden: guideBox.hidden, open: guideBox.classList.contains('open'), sheetMode: sheetMode(), rows, oc: ocEl ? ocEl.innerText.trim() : '', text: guideBox.innerText.replace(/\n+/g, ' | ') };
    },
    get guideBtn() { const b = guideBtn.getBoundingClientRect(); return { hidden: guideBtn.hidden, text: guideBtn.innerText.trim(), expanded: guideBtn.getAttribute('aria-expanded'), x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height), right: Math.round(b.right), bottom: Math.round(b.bottom) }; },
    get prompt() { return promptBox.hidden ? '' : promptBtn.innerText.trim(); },
    get energySeen() { return energySeen; },
    get reach() { return REACH; },
    get facing() { return FACING; },
    get sheet() { return sheetOpen; },
    get touch() { return isTouch(); },
    get shadows() { return renderer ? renderer.shadowMap.enabled : null; },
    get pixelRatio() { return renderer ? renderer.getPixelRatio() : null; },
    get state() { return { ing: pick.ing, pack: pick.pack, price: price, spent: boughtIn(), baked: !!result, sold: result ? result.q : null, result: result ? Object.assign({}, result) : null, wages: wages, open: open, card: cardBox.hidden ? '' : cardBox.innerText }; },
  };

  if (window.matchMedia) {
    const mq = matchMedia('(max-width: 699.98px)');
    if (mq.addEventListener) mq.addEventListener('change', () => { syncGuide(); syncBar(); });
  }

  start();
})();
