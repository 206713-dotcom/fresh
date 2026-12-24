/* EcBiz Business — the 3D lab: a walkable bakery room for lesson 1.1, as a decision exercise.
 *
 * A teaching tool, not a game: no score, no timer, no XP, no collectibles, nothing to win. The room
 * (site/models/bakery.glb) is the hook; the job is to spend £1.25 per loaf on bought-in materials
 * to build a £2.50 loaf that earns at least £1.20 of added value. Plain (£0.80) plus the paper bag
 * (£0.20) and Sourdough (£1.05) plus the paper bag (£0.20) both fit and clear the target; Seeded
 * (£0.95) plus the printed box (£0.35) is £1.30 and is refused with its reason, which is the
 * trade-off the exercise wants. The wages card on the shelf (£0.55) is a decoy: it is not a
 * bought-in material, and counting it turns the budget bar red until it is removed. Energy (£0.10)
 * is a running cost: once the oven has been visited the working shows it as "Energy (not deducted)"
 * and it never counts towards bought-in.
 *
 * One working spot: the player stands at the centre of a 4 m x 4 m clear patch, turned 40 degrees
 * left of the old straight-at-the-oven view: ingredients shelf and its wages card on the left, the
 * counter and price board ahead, the oven glow at the right edge. The station reach is 2.2 m and
 * only the station being faced opens, so a station is reached by turning towards it (no walking
 * needed). The guide lists all six choices with prices: always visible on wide screens (docked left
 * under the readout), a bottom sheet from the Choices button under 700 px. Selecting in the guide
 * or in a station panel updates the same state (guide, readout, budget bar, station panel, prompt);
 * both stay in step.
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
  const guideBox = $('labGuide'), guideBtn = $('labGuideBtn');

  /* The lesson's own numbers (data/lessons.json 1.1): price £2.50, buyer's budget £1.25 per loaf for
     bought-in materials, target at least £1.20 of added value. Money in whole pence so the working is
     exact. Energy (£0.10) is a running cost, never bought in, so it is never deducted. */
  const PRICE = 250, BUDGET = 125, TARGET = 120, WAGES = 55, ENERGY = 10;
  const SENTENCE = 'Added value is the selling price minus the cost of bought-in materials and components.';
  const WAGES_LINE = 'Wages are not a bought-in material. Added value is selling price minus bought-in materials and components only, so wages, rent, energy and advertising are never deducted.';
  const OPTIONS = {
    ing: { items: [
      { id: 'plain', name: 'Plain', cost: 80 },
      { id: 'seeded', name: 'Seeded', cost: 95 },
      { id: 'sourdough', name: 'Sourdough', cost: 105 },
    ] },
    pack: { items: [
      { id: 'bag', name: 'paper bag', cost: 20 },
      { id: 'box', name: 'printed box', cost: 35 },
      { id: 'tin', name: 'gift tin', cost: 90 },
    ] },
  };
  const STATIONS = [
    { id: 'ingredients', solid: 'shelf', title: 'Ingredients shelf', kicker: 'Syllabus 1.1 · Bought-in materials',
      prompt: 'Ingredients shelf · from £0.80' },
    { id: 'packaging', solid: 'stack', title: 'Packaging stack', kicker: 'Syllabus 1.1 · Bought-in materials',
      prompt: 'Packaging stack · from £0.20' },
    { id: 'energy', solid: 'oven', title: 'The oven', kicker: 'Syllabus 1.1 · Added value',
      prompt: 'The oven · energy £0.10 (not bought-in)' },
  ];
  const GLB = '../site/models/bakery.glb?v=lab-8', POSTER = '../site/models/loaf.png?v=lab-1';
  const ROOM = { hx: 6, hz: 4.5 }, R = 0.3, EYE = 1.6, SPEED = 2.2, REACH = 2.2, FACING = 0.5;
  /* One working spot: spawn at the centre of the 4 m x 4 m clear patch (x,z in -2..2). The old
     spawn faced -Z straight at the oven; the yaw is turned 40 degrees left of that, keeping the
     position, so the first frame is the ingredients shelf and its wages card on the left, the
     counter and price board ahead and the oven glow at the right edge. The shelf sits 2.00 m to the
     left, the packaging stack 2.02 m to the right (on the counter) and the oven 2.08 m ahead, so
     every station is inside the 2.2 m reach from here and opens by turning towards it. The slight
     downward pitch keeps the floor and the oven base in frame. */
  const SPAWN = { x: 0, z: 0, yaw: 40 * Math.PI / 180, pitch: -10 * Math.PI / 180 };
  /* The price board face: one 512 px wide canvas, drawn once. One big line, "ALL LOAVES £2.50",
     larger than the shop name above it, so nothing in the room contradicts the £2.50 price. */
  const BOARD = { w: 512, h: 176, title: 'HEARTH & GRAIN', price: 'ALL LOAVES £2.50' };
  const isTouch = () => !!(window.matchMedia && (matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints || 0) > 0));
  /* Under 700 px the guide is a bottom sheet opened from the Choices button; at 700 px and up it is
     always visible in the corner. The same CSS breakpoint switches the readout to its bottom bar. */
  const sheetMode = () => !!(window.matchMedia && matchMedia('(max-width: 699.98px)').matches);
  const reduce = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const money = p => '£' + (p / 100).toFixed(2);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- the decision: one ingredient, one packaging, and the wages decoy ---------- */
  const pick = { ing: null, pack: null };
  let wages = false, energySeen = false, lastChoice = null;
  let open = null;                       /* the station whose panel is open, or 'decision' */
  let fb = { refuse: '', oc: '' };       /* the feedback lines shown in the open station panel */

  function opt(cat, id) { return OPTIONS[cat].items.find(i => i.id === id) || null; }
  function costOf(cat, id) { const o = opt(cat, id); return o ? o.cost : 0; }
  function spent() { return costOf('ing', pick.ing) + costOf('pack', pick.pack) + (wages ? WAGES : 0); }
  function bothDone() { return !!(pick.ing && pick.pack && spent() <= BUDGET); }

  /* The opportunity cost of a choice: what was given up, the next best alternative, with the pounds
     that make the reason plain, all against the £1.25 budget. At £1.25 Plain + bag (£1.00) and
     Sourdough + bag (£1.25) are both working answers; Seeded + printed box (£1.30) is refused. */
  function ocLine(cat, id) {
    const I = cat === 'ing' ? id : pick.ing;
    const P = cat === 'pack' ? id : pick.pack;
    if (cat === 'ing') {
      if (id === 'sourdough') {
        if (P === 'bag') return 'You gave up Seeded. With the paper bag it would have been £1.15, £0.10 under budget and £0.10 more added value.';
        if (P === 'box') return 'You gave up the paper bag. With Sourdough the paper bag would have been £1.25, exactly the budget; the printed box takes it to £1.40.';
        if (P === 'tin') return 'You gave up the paper bag. With Sourdough the paper bag would have been £1.25, exactly the budget; the gift tin takes it to £1.95.';
        return 'You gave up Seeded. At £1.05 Sourdough leaves £0.20 for packaging — exactly enough for the paper bag.';
      }
      if (id === 'plain') {
        if (P === 'bag') return 'You gave up Seeded. With the paper bag it would have been £1.15, still within the £1.25 budget.';
        if (P === 'box') return 'You gave up Seeded. With the printed box it would have been £1.30, over the £1.25 budget.';
        if (P === 'tin') return 'You gave up Seeded. With the gift tin it would have been £1.85, over the £1.25 budget.';
        return 'You gave up Seeded. At £0.95 it leaves £0.30 for packaging, so with the paper bag it would have been £1.15.';
      }
      if (id === 'seeded') {
        if (P === 'bag') return 'You gave up Sourdough. With the paper bag it would have been £1.25, exactly the budget.';
        if (P === 'box') return 'You gave up the paper bag. With Seeded it would have been £1.15, within the £1.25 budget; the printed box takes it to £1.30.';
        if (P === 'tin') return 'You gave up the paper bag. With Seeded it would have been £1.15, within the £1.25 budget; the gift tin takes it to £1.85.';
        return 'You gave up Sourdough. At £1.05 it leaves £0.20 for packaging — exactly enough for the paper bag.';
      }
    } else {
      if (id === 'tin') {
        if (!I) return 'You gave up the printed box. At £0.35 the box would have left £0.90 for ingredients, enough for Plain; the gift tin at £0.90 leaves only £0.35.';
        return 'You gave up the printed box. At £0.90 the gift tin leaves only £0.35 for ingredients, and Plain alone is £0.80.';
      }
      if (id === 'box') {
        if (!I) return 'You gave up the paper bag. At £0.20 the bag would have left £1.05 for ingredients, enough for Sourdough; the box leaves only £0.90.';
        if (I === 'plain') return 'You gave up the paper bag. With Plain it would have been £1.00, leaving £0.25 of budget and £0.15 more added value.';
        if (I === 'seeded') return 'You gave up the paper bag. With Seeded it would have been £1.15, within the £1.25 budget; the printed box takes it to £1.30.';
        if (I === 'sourdough') return 'You gave up the paper bag. With Sourdough it would have been £1.25, exactly the budget; the printed box takes it to £1.40.';
      }
      if (id === 'bag') {
        if (!I) return 'You gave up the printed box. At £0.35 the box would have left £0.90 for ingredients, enough for Plain only; the bag leaves £1.05, enough for Sourdough.';
        if (I === 'plain') return 'You gave up the printed box. With Plain it would have been £1.15, still within the £1.25 budget.';
        if (I === 'seeded') return 'You gave up the printed box. With Seeded it would have been £1.30, over the £1.25 budget.';
        if (I === 'sourdough') return 'You gave up the printed box. With Sourdough it would have been £1.40, over the £1.25 budget.';
      }
    }
    return '';
  }

  /* ---------- the corner working and the budget bar ---------- */
  function readout() {
    const bought = spent(), av = PRICE - bought, pct = Math.round(av / PRICE * 100);
    const i = opt('ing', pick.ing), p = opt('pack', pick.pack);
    /* The same numbers in two shapes: the full corner panel on wide screens, and a single-line bar
       at the bottom of the stage on screens under 700 px (CSS chooses which one is shown). */
    readBox.setAttribute('aria-label', `Selling price ${money(PRICE)}, bought-in ${money(bought)}, added value ${money(av)}, ${pct}% of price.`
      + ` Ingredients: ${i ? cap(i.name) : 'not chosen'}. Packaging: ${p ? cap(p.name) : 'not chosen'}.`
      + (energySeen ? ` Energy ${money(ENERGY)} not deducted.` : '')
      + (wages ? ` Wages counted ${money(WAGES)} — not bought-in.` : ''));
    readBox.innerHTML = `<div class="lab-read-full">
      <span class="lab-r-row"><span>Selling price</span><b>${money(PRICE)}</b></span>
      <span class="lab-r-row${wages ? ' lab-r-bad' : ''}"><span>Bought-in</span><b>${money(bought)}</b></span>
      <span class="lab-r-row lab-r-big"><span>Added value</span><b>${money(av)}</b></span>
      <span class="lab-r-row"><span>Added value % of price</span><b>${pct}%</b></span>
      <span class="lab-r-ticks">
        <span class="${i ? 'on' : ''}">${i ? '✓ Ingredients: ' + cap(i.name) + ' ' + money(i.cost) : '○ Ingredients not chosen'}</span>
        <span class="${p ? 'on' : ''}">${p ? '✓ Packaging: ' + cap(p.name) + ' ' + money(p.cost) : '○ Packaging not chosen'}</span>
        ${energySeen ? '<span class="on">✓ Energy (not deducted)</span>' : ''}
        ${wages ? `<span class="bad">✗ Wages counted ${money(WAGES)} — not bought-in</span>` : ''}
      </span>
    </div>
    <div class="lab-read-bar" aria-hidden="true"><span class="lab-b-num">${money(PRICE)}</span><span class="lab-b-op">−</span><span class="lab-b-num${wages ? ' bad' : ''}">${money(bought)}</span><span class="lab-b-op">=</span><b class="lab-b-av">${money(av)}</b><span class="lab-b-pct">${pct}%</span><span class="lab-b-dots"><i class="${i ? 'on' : ''}"></i><i class="${p ? 'on' : ''}"></i><i class="${energySeen ? 'on' : ''}"></i><i class="${wages ? 'bad' : ''}"></i></span></div>`;
  }

  function budgetBar() {
    const s = spent(), over = s > BUDGET, red = over || wages;
    budgetBox.classList.toggle('over', red);
    spentEl.textContent = money(s);
    leftLbl.textContent = over ? 'Over by' : 'Left';
    leftEl.textContent = money(over ? s - BUDGET : BUDGET - s);
    budgetFill.style.width = Math.min(100, s / BUDGET * 100) + '%';
    budgetMsg.hidden = !wages;
    budgetMsg.innerHTML = wages ? `${WAGES_LINE} <button type="button" data-wages="remove">Remove it</button>` : '';
  }

  /* Keep the open card below the budget bar, whatever height the bar is (it grows when wages are
     counted), and keep the left-docked guide under the readout as the readout grows a tick line. */
  function syncBar() {
    if (budgetBox.hidden || hud.hidden) return;
    const h = Math.ceil(budgetBox.getBoundingClientRect().height);
    if (h > 0) stage.style.setProperty('--bar-h', h + 'px');
    if (!readBox.hidden && readBox.getBoundingClientRect().height > 0) {
      const top = Math.ceil(readBox.getBoundingClientRect().bottom - stage.getBoundingClientRect().top + 8);
      if (top > 0) stage.style.setProperty('--guide-top', top + 'px');
    }
  }

  /* ---------- the guide: every choice with its price, always in step with the station panels ---------- */
  /* What picking (cat, id) would make bought-in in total: the choice itself, whatever is chosen in
     the other group, and the wages decoy if it has been counted. Over £1.25 means the row is greyed
     out in the guide and the station panel refuses it with the same arithmetic. */
  function afford(cat, id) {
    const otherCat = cat === 'ing' ? 'pack' : 'ing';
    const total = costOf(cat, id) + (pick[otherCat] ? costOf(otherCat, pick[otherCat]) : 0) + (wages ? WAGES : 0);
    return { total, ok: total <= BUDGET };
  }
  function whyNot(cat, id, total) {
    const otherCat = cat === 'ing' ? 'pack' : 'ing';
    const other = opt(otherCat, pick[otherCat]);
    const bits = [];
    if (other) bits.push(cap(other.name) + ' ' + money(other.cost));
    if (wages) bits.push('wages ' + money(WAGES));
    if (!bits.length) return money(total) + ' on its own is over the ' + money(BUDGET) + ' budget.';
    return 'With ' + bits.join(' + ') + ': ' + money(total) + ', over the ' + money(BUDGET) + ' budget.';
  }
  function guideHTML() {
    let h = `<div class="lab-sheet-head"><span>Choices</span><button type="button" class="lab-sheet-close" data-gclose>Close</button></div>
      <p class="lab-guide-kicker">Choices</p>`;
    for (const [cat, label] of [['ing', 'Ingredients'], ['pack', 'Packaging']]) {
      h += `<div class="lab-guide-group" role="group" aria-label="${label}"><span class="lab-guide-head">${label}</span>`;
      for (const it of OPTIONS[cat].items) {
        const chosen = pick[cat] === it.id;
        const a = afford(cat, it.id);
        const off = !chosen && !a.ok;
        h += `<button type="button" class="lab-g-row${chosen ? ' sel' : ''}${off ? ' off' : ''}" data-gpick="${cat}:${it.id}" aria-pressed="${chosen}"${off ? ' disabled' : ''}>`
          + `<span class="lab-g-name">${cap(it.name)}${chosen ? ' <i aria-hidden="true">✓</i>' : ''}</span><b class="lab-g-cost">${money(it.cost)}</b>`
          + (off ? `<span class="lab-g-why">${whyNot(cat, it.id, a.total)}</span>` : '')
          + `</button>`;
      }
      h += `</div>`;
    }
    h += `<div class="lab-guide-oc"${fb.oc ? '' : ' hidden'}><span class="lab-oc-label">Opportunity cost · next best alternative forgone</span><p>${fb.oc || ''}</p></div>`;
    return h;
  }
  function guide() { guideBox.innerHTML = guideHTML(); }

  let sheetOpen = false;
  function syncGuide() {
    const phone = sheetMode();
    if (!phone) sheetOpen = false;
    guideBox.classList.toggle('open', sheetOpen);
    guideBtn.setAttribute('aria-expanded', sheetOpen ? 'true' : 'false');
    guideBtn.hidden = !phone || !!open || sheetOpen || hud.hidden || dead;
  }
  function openSheet() {
    if (!sheetMode() || open) return;
    sheetOpen = true; syncGuide();
  }
  function closeSheet() {
    if (!sheetOpen) return;
    sheetOpen = false; syncGuide();
  }

  function renderAll() {
    readout(); budgetBar(); guide();
    if (open) cardBox.innerHTML = open === 'decision' ? decisionHTML() : stationHTML(open);
    syncBar(); syncGuide();
  }

  /* ---------- the station panel ---------- */
  function stationHTML(s) {
    let h = `<p class="lab-card-kicker">${s.kicker}</p><h2>${s.title}</h2>`;
    if (s.id === 'energy') {
      h += `<p class="lab-card-cost">£0.10 per loaf</p>
        <p>Energy is not bought in: it is a running cost, paid out of the added value like wages and rent.</p>
        <p class="lab-card-sentence">${SENTENCE}</p>
        <p>Wages, rent, energy and advertising are never deducted when calculating added value — they are paid out of it.</p>
        <button type="button" class="lab-close" data-close>Close</button>`;
      return h;
    }
    const cat = s.id === 'ingredients' ? 'ing' : 'pack';
    const chosen = pick[cat];
    const soFar = spent();
    h += `<p class="lab-card-lead">Choose one ${cat === 'ing' ? 'ingredient' : 'piece of packaging'} for your loaf. You can change it at any time. Bought-in so far: <b>${money(soFar)}</b> of ${money(BUDGET)}.</p>
      <div class="lab-choices" role="group" aria-label="${s.title}">`;
    for (const it of OPTIONS[cat].items) {
      const sel = chosen === it.id;
      h += `<button type="button" class="lab-choice${sel ? ' sel' : ''}" data-pick="${cat}:${it.id}" aria-pressed="${sel}">
        <span>${cap(it.name)}${sel ? ' ✓' : ''}</span><b>${money(it.cost)}</b></button>`;
    }
    h += `</div>`;
    if (chosen) h += `<button type="button" class="lab-undo" data-undo="${cat}">Undo this choice</button>`;
    if (fb.refuse) h += `<p class="lab-refuse" role="alert">${fb.refuse}</p>`;
    if (fb.oc) h += `<div class="lab-oc"><span class="lab-oc-label"><span class="lab-oc-long">Opportunity cost · the value of the next best alternative forgone</span><span class="lab-oc-short">Opportunity cost · next best alternative forgone</span></span><p>${fb.oc}</p></div>`;
    if (cat === 'ing') {
      h += `<div class="lab-decoy${wages ? ' counted' : ''}">
        <div><span class="lab-decoy-title">Wages card on the shelf</span><span class="lab-decoy-sub">${money(WAGES)} · is it a bought-in material?</span></div>
        ${wages ? '<button type="button" class="lab-decoy-btn" data-wages="remove">Remove it</button>' : '<button type="button" class="lab-decoy-btn" data-wages="add">Count it</button>'}
      </div>`;
      if (wages) h += `<p class="lab-wages-note" role="alert">${WAGES_LINE}</p>`;
    }
    if (bothDone()) h += `<button type="button" class="lab-see" data-decision>See your decision →</button>`;
    h += `<button type="button" class="lab-close" data-close>Close</button>`;
    return h;
  }

  /* ---------- the decision panel ---------- */
  function decisionHTML() {
    const i = opt('ing', pick.ing), p = opt('pack', pick.pack);
    const bought = i.cost + p.cost, av = PRICE - bought, pct = Math.round(av / PRICE * 100);
    const clears = av >= TARGET, diff = av - TARGET;
    const oc = fb.oc || (lastChoice ? ocLine(lastChoice.cat, lastChoice.id) : '');
    return `<p class="lab-card-kicker">Decision · Syllabus 1.1</p>
      <h2>Your loaf</h2>
      <p class="lab-card-lead">You spent <b>${money(bought)}</b> of the ${money(BUDGET)} budget on bought-in materials.</p>
      <div class="lab-working">
        <span class="lab-w-row"><span>Selling price</span><b>${money(PRICE)}</b></span>
        <span class="lab-w-row"><span>Less ingredients (${cap(i.name)})</span><b>− ${money(i.cost)}</b></span>
        <span class="lab-w-row"><span>Less packaging (${p.name})</span><b>− ${money(p.cost)}</b></span>
        <span class="lab-w-row lab-w-energy${energySeen ? '' : ' lab-w-skipped'}"><span>${energySeen ? 'Energy (not deducted)' : 'Energy — oven not visited (not deducted)'}</span><b>${energySeen ? money(ENERGY) : '—'}</b></span>
        <span class="lab-w-row lab-w-total"><span>Bought-in materials</span><b>${money(bought)}</b></span>
        <span class="lab-w-row lab-w-big"><span>Added value = ${money(PRICE)} − ${money(bought)}</span><b>${money(av)}</b></span>
        <span class="lab-w-row"><span>Added value % of price = ${money(av)} ÷ ${money(PRICE)}</span><b>${pct}%</b></span>
        <span class="lab-w-row ${clears ? 'lab-w-pass' : 'lab-w-fail'}"><span>Target: at least ${money(TARGET)}</span><b>${clears ? 'Clears it by ' + money(diff) + ' ✓' : 'Short by ' + money(-diff)}</b></span>
      </div>
      ${oc ? `<div class="lab-oc"><span class="lab-oc-label"><span class="lab-oc-long">What you gave up · the value of the next best alternative forgone</span><span class="lab-oc-short">What you gave up · next best alternative forgone</span></span><p>${oc}</p></div>` : ''}
      <div class="lab-actions">
        <button type="button" class="lab-reset" data-reset>Reset</button>
        <a class="lab-decision-back" href="../index.html#l1-1">← Back to lesson 1.1</a>
      </div>
      <button type="button" class="lab-close lab-close-quiet" data-close>Close and keep exploring</button>`;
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

  function openCard(s) {
    open = s; fb = { refuse: '', oc: '' };
    if (s.id === 'energy') energySeen = true;
    if (s.id === 'ingredients' && pick.ing) fb.oc = ocLine('ing', pick.ing);
    if (s.id === 'packaging' && pick.pack) fb.oc = ocLine('pack', pick.pack);
    renderAll(); cardBox.scrollTop = 0; revealCard();
  }
  function closeCard() {
    open = null; fb = { refuse: '', oc: '' }; cardBox.hidden = true;
    if (isTouch()) stick.hidden = false; else showPill();   /* desktop: small pill, fades after 4 s */
    syncGuide();
  }
  function showDecision() {
    open = 'decision';
    if (!fb.oc && lastChoice) fb.oc = ocLine(lastChoice.cat, lastChoice.id);
    renderAll(); cardBox.scrollTop = 0; revealCard();
  }

  function attempt(cat, id) {
    const nI = cat === 'ing' ? id : pick.ing, nP = cat === 'pack' ? id : pick.pack;
    const total = costOf('ing', nI) + costOf('pack', nP) + (wages ? WAGES : 0);
    const oc = ocLine(cat, id);
    if (total > BUDGET) {
      fb = { refuse: `That takes bought-in to ${money(total)}, over the ${money(BUDGET)} budget. Choose something cheaper or undo another choice.`, oc };
      renderAll();
      return;
    }
    pick[cat] = id; lastChoice = { cat, id };
    fb = { refuse: '', oc };
    if (bothDone()) { open = 'decision'; renderAll(); cardBox.scrollTop = 0; revealCard(); return; }
    renderAll();
  }
  function undo(cat) {
    pick[cat] = null; fb = { refuse: '', oc: '' };
    /* undoing from the guide while the decision panel is open closes it: the pair is no longer complete */
    if (open === 'decision') { open = null; cardBox.hidden = true; if (isTouch()) stick.hidden = false; else showPill(); }
    renderAll();
  }
  function setWages(on) {
    wages = on;
    if (on) {
      fb.refuse = '';
      if (open && open.id === 'ingredients') fb.oc = pick.ing ? ocLine('ing', pick.ing) : '';
      renderAll();
      return;
    }
    fb.refuse = '';
    if (bothDone()) {
      open = 'decision';
      fb.oc = lastChoice ? ocLine(lastChoice.cat, lastChoice.id) : '';
      renderAll(); cardBox.scrollTop = 0; revealCard();
      return;
    }
    renderAll();
  }
  function reset() {
    pick.ing = null; pick.pack = null; wages = false; energySeen = false; lastChoice = null;
    fb = { refuse: '', oc: '' }; open = null; cardBox.hidden = true;
    player.x = SPAWN.x; player.z = SPAWN.z; player.yaw = SPAWN.yaw; player.pitch = SPAWN.pitch;
    renderAll();
    if (isTouch()) stick.hidden = false; else showPill();
  }

  cardBox.addEventListener('click', e => {
    const pickBtn = e.target.closest('[data-pick]');
    if (pickBtn) { const [cat, id] = pickBtn.dataset.pick.split(':'); attempt(cat, id); return; }
    const undoBtn = e.target.closest('[data-undo]');
    if (undoBtn) { undo(undoBtn.dataset.undo); return; }
    const wagesBtn = e.target.closest('[data-wages]');
    if (wagesBtn) { setWages(wagesBtn.dataset.wages === 'add'); return; }
    if (e.target.closest('[data-reset]')) { reset(); return; }
    if (e.target.closest('[data-decision]')) { showDecision(); return; }
    if (e.target.closest('[data-close]')) closeCard();
  });
  budgetBox.addEventListener('click', e => {
    const wagesBtn = e.target.closest('[data-wages]');
    if (wagesBtn) setWages(wagesBtn.dataset.wages === 'add');
  });
  /* the guide: a row picks that option (or undoes it if already chosen); greyed rows are disabled */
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
    promptBox.hidden = true; hud.hidden = true; readBox.hidden = true; cardBox.hidden = true; hidePill();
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

  /* The price board face: one 512 px wide canvas texture, drawn once. A lime header with the shop
     name, then one big line, "ALL LOAVES £2.50", larger than the rest so the board never contradicts
     the £2.50 selling price the maths uses. Anisotropic filtering keeps it crisp at close range. */
  function boardTexture() {
    const c = document.createElement('canvas'); c.width = BOARD.w; c.height = BOARD.h;
    const g = c.getContext('2d');
    g.fillStyle = '#1c4632'; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = '#c6da90'; g.fillRect(13, 12, c.width - 26, 28);
    g.fillStyle = '#173a29'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '600 20px Georgia, "Times New Roman", serif';
    g.fillText(BOARD.title, c.width / 2, 27);
    g.fillStyle = '#f8f1dd';
    let px = 66;
    for (;;) { g.font = `700 ${px}px Georgia, "Times New Roman", serif`; if (g.measureText(BOARD.price).width <= c.width - 44 || px <= 24) break; px -= 2; }
    g.fillText(BOARD.price, c.width / 2, 112);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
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
    if (s.id === 'ingredients') { const o = opt('ing', pick.ing); if (o) return `Ingredients shelf · ${cap(o.name)} ${money(o.cost)} chosen ✓`; }
    if (s.id === 'packaging') { const o = opt('pack', pick.pack); if (o) return `Packaging stack · ${cap(o.name)} ${money(o.cost)} chosen ✓`; }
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
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    if (k === 'e') { if (open) closeCard(); else if (near) openCard(near); return; }
    if (k === 'escape') { if (sheetOpen) { closeSheet(); return; } if (open) closeCard(); else if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock(); return; }
    keys[k] = true;
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  enterBtn.addEventListener('click', requestLock);
  pill.addEventListener('click', requestLock);
  canvas.addEventListener('click', () => { if (!isTouch() && !open) requestLock(); });
  promptBtn.addEventListener('click', e => { e.preventDefault(); if (near) openCard(near); });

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
    get open() { return open === 'decision' ? 'decision' : (open ? open.id : null); },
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
    get state() { return { ing: pick.ing, pack: pick.pack, wages: wages, spent: spent(), open: this.open, card: cardBox.hidden ? '' : cardBox.innerText }; },
  };

  if (window.matchMedia) {
    const mq = matchMedia('(max-width: 699.98px)');
    if (mq.addEventListener) mq.addEventListener('change', () => { syncGuide(); });
  }

  start();
})();
