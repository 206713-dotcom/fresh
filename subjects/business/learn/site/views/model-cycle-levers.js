/* EcBiz Business — The business cycle with interest rate and tax rate levers (0264 syllabus 6.1).
 *
 * Extends the existing M.cycle model in place (window.BizCycleLevers.mount is called by M.cycle).
 * At neutral settings (interest rate 5%, tax rate 20%) demand shift is 0 and the curve, labels, dot and
 * stage readout match the original model. Moving either lever shifts the demand pressure, and the cycle
 * position (and stage) responds to it:
 *   pressure = (5 - rate) * 0.33 + (20 - tax) * 0.09   (positive = stimulus, negative = contraction)
 * Higher interest rates raise borrowing costs for households and firms, reducing consumer spending and
 * business investment. Higher taxes reduce disposable income and retained profit, doing the same. */
(function () {
  'use strict';

  const ST = {
    growth: ['Growth', 'GDP is rising; sales improve.', 'Firms may invest and hire.', 0.12],
    boom: ['Boom', 'Sales are high and unemployment is low.', 'Costs may rise; capacity is stretched.', 0.3],
    recession: ['Recession', 'Demand and profit fall.', 'Firms may cut output and jobs.', 0.5],
    slump: ['Slump', 'A deep downturn; weak demand persists.', 'Unemployment is high; confidence is low.', 0.72]
  };
  const ORDER = ['growth', 'boom', 'recession', 'slump'];
  const DEF = { st: 'growth', rate: 5, tax: 20 };

  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  const TAU = Math.PI * 2, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const f0 = x => Math.round(x).toLocaleString('en-GB');
  const money = x => (x < 0 ? '−£' : '£') + f0(Math.abs(x));
  const fmtRate = r => (Math.round(r * 10) / 10).toString() + '%';
  const gdp = u => 0.25 + u * 0.35 + 0.2 * Math.sin(u * TAU * 1.25 - 0.6);

  function stageFromU(u) {
    return u < 0.21 ? 'growth' : u < 0.4 ? 'boom' : u < 0.61 ? 'recession' : 'slump';
  }

  const ACT = { slump: 0, recession: 1, growth: 2, boom: 3 };

  function calc(s) {
    s = s || {};
    const st = ST[s.st] ? s.st : 'growth';
    const rate = cl(Number.isFinite(+s.rate) ? +s.rate : DEF.rate, 0, 15);
    const tax = cl(Number.isFinite(+s.tax) ? +s.tax : DEF.tax, 0, 45);
    /* Positive pressure = extra demand stimulus (pulls activity toward boom); negative = weaker demand. */
    const pressure = (DEF.rate - rate) * 0.33 + (DEF.tax - tax) * 0.09;
    const score = ACT[st] + pressure;
    const stageKey = score >= 2.5 ? 'boom' : score >= 1.5 ? 'growth' : score >= 0.5 ? 'recession' : 'slump';
    /* Anchor on the effective stage (ST anchors satisfy stageFromU), so default uTarget === ST[st][3] and
       the dot glides smoothly along the curve to the effective stage's position. */
    const uTarget = ST[stageKey][3];
    const borrowCost = Math.round(20000 * rate / 100);
    /* Illustrative annual £ amounts: strictly decreasing in both rate and tax across their full slider ranges. */
    const consumerSpending = Math.round(24000 * (1 - (rate - DEF.rate) * 0.025 - (tax - DEF.tax) * 0.006));
    const businessInvestment = Math.round(8000 * (1 - (rate - DEF.rate) * 0.04 - (tax - DEF.tax) * 0.012));
    return { rate, tax, borrowCost, consumerSpending, businessInvestment, uTarget, stageKey, pressure, shift: pressure };
  }

  const CSS = `
.cy-reset { justify-self: start; min-height: 36px; padding: 6px 16px; border-radius: 999px; border: 1px solid var(--line); background: var(--card, #fff); color: var(--ink); font: 500 13.5px var(--display, sans-serif); cursor: pointer; }
.cy-reset:hover { border-color: var(--ink-3, var(--ink-2)); }
.cy-lever-out { display: grid; gap: 6px; margin-top: 4px; padding-top: 8px; border-top: 1px solid var(--line-2); }
.cy-row { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; font-size: 13.5px; color: var(--ink-2); }
.cy-row span { min-width: 0; }
.cy-row small { font-size: 12px; }
.cy-row b { font-weight: 600; color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
.cy-trade { display: block; margin-top: 4px; padding-top: 8px; border-top: 1px dashed var(--line-2); font-size: 13.5px; line-height: 1.45; color: var(--ink); }
.cy-move { font-size: 13px; color: var(--ink); }
.cy-link { margin: 0; font-size: 13px; line-height: 1.45; color: var(--ink-2); }`;

  function injectCss() {
    if (typeof document === 'undefined' || document.getElementById('bm-cycle-levers-css')) return;
    const st = document.createElement('style'); st.id = 'bm-cycle-levers-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  function cv(canvas, h) { const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || (canvas.parentElement && canvas.parentElement.clientWidth) || 600); canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h }; }
  function inside(g, s, x, al) { const m = g.getTransform(), n = g.measureText(s).width, l = al === 'center' ? x - n / 2 : al === 'right' ? x - n : x; return x + cl(l, 3, Math.max(3, g.canvas.width / m.a - 3 - n)) - l; }
  function txt(g, C, s, x, y, col = C.ink, px = 13, al = 'left', w = 500) { g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, inside(g, s, x, al), y); }
  function plot(g, C, w, h, xl, yl, pad = { l: 52, r: 24, t: 22, b: 36 }) {
    const X = u => pad.l + u * (w - pad.l - pad.r), Y = v => h - pad.b - v * (h - pad.t - pad.b);
    g.clearRect(0, 0, w, h);
    g.save(); g.strokeStyle = 'rgba(47,122,85,.08)'; g.lineWidth = 1; g.beginPath();
    for (let i = 1; i < 5; i++) { g.moveTo(X(i / 5), Y(0)); g.lineTo(X(i / 5), Y(1)); g.moveTo(X(0), Y(i / 5)); g.lineTo(X(1), Y(i / 5)); }
    g.stroke(); g.strokeStyle = C.ink2; g.fillStyle = C.ink2; g.lineWidth = 1.6; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(X(0), Y(1.03)); g.lineTo(X(0), Y(0)); g.lineTo(X(1.03), Y(0)); g.stroke();
    g.beginPath(); g.moveTo(X(0), Y(1.03) - 7); g.lineTo(X(0) - 4, Y(1.03) + 1); g.lineTo(X(0) + 4, Y(1.03) + 1); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(X(1.03) + 7, Y(0)); g.lineTo(X(1.03) - 1, Y(0) - 4); g.lineTo(X(1.03) - 1, Y(0) + 4); g.closePath(); g.fill(); g.restore();
    txt(g, C, yl, X(0) + 10, Y(1.04), C.ink2, 12, 'left', 600); txt(g, C, xl, X(1.03), Y(0) + 22, C.ink2, 12, 'right', 600);
    return { X, Y };
  }
  function ln(g, P, x1, y1, x2, y2, col, w = 3, dash) { g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(P.X(x1), P.Y(y1)); g.lineTo(P.X(x2), P.Y(y2)); g.stroke(); g.restore(); }
  function dot(g, P, x, y, C, col = C.gold, r = 5) { const px = P.X(x), py = P.Y(y); g.save(); g.globalAlpha = 0.16; g.fillStyle = col; g.beginPath(); g.arc(px, py, r * 2.3, 0, TAU); g.fill(); g.restore(); g.fillStyle = C.surface; g.beginPath(); g.arc(px, py, r + 2, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(px, py, r, 0, TAU); g.fill(); }
  const ease = (o, k, target, dt) => { o[k] += (target - o[k]) * cl(dt * 7); return o[k]; };
  const reduce = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function loop(canvas, step, addKill) {
    let on = false, raf = 0, last = 0, dead = false; const still = reduce();
    const tick = t => { if (!on || dead) return; const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; step(dt, t / 1000); raf = requestAnimationFrame(tick); };
    let io = null;
    if (still || !window.IntersectionObserver) {
      if (still) setTimeout(() => { if (!dead) step(1, 0); }, 0);
      else { on = true; last = performance.now(); raf = requestAnimationFrame(tick); }
    } else {
      io = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !on) { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } else if (!v) { on = false; cancelAnimationFrame(raf); } });
      io.observe(canvas);
    }
    const kill = () => { dead = true; on = false; cancelAnimationFrame(raf); if (io) io.disconnect(); };
    if (typeof addKill === 'function') addKill(kill);
    return { poke: () => { if (still && !dead) step(1, 0); }, kill };
  }

  function mount(root, addKill) {
    injectCss();
    const uid = 'bmcl' + Math.random().toString(36).slice(2, 7) + '-';
    const S = Object.assign({}, DEF);
    const slider = (label, min, max, step, val, key) => `<label for="${uid + key}"><span>${label} <b data-out="${key}"></b></span><input id="${uid + key}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
    const segHtml = `<div class="seg" role="group" data-seg="st">${ORDER.map(k => `<button type="button" data-v="${k}"${k === S.st ? ' class="is-on"' : ''}>${ST[k][0]}</button>`).join('')}</div>`;

    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>The business cycle</h3><span class="live-dot">Live</span></div><div class="fig-body"><div class="fig-split"><canvas role="img" aria-label="Business cycle curve showing real GDP over time"></canvas><div class="ctl">${segHtml}${slider('Interest rate', 0, 15, 0.5, DEF.rate, 'rate')}${slider('Tax rate', 0, 45, 1, DEF.tax, 'tax')}<button type="button" class="cy-reset" data-cy-reset>Reset</button><div class="read"><span>Stage</span><span class="big" data-cy-big></span><span data-cy-desc></span><span data-cy-biz></span><span class="cy-move" data-cy-move hidden></span><div class="cy-lever-out"><div class="cy-row"><span>Borrowing cost <small>(annual interest on a £20,000 loan)</small></span><b data-cy-out="borrow"></b></div><div class="cy-row"><span>Consumer spending <small>(per year, illustrative)</small></span><b data-cy-out="spend"></b></div><div class="cy-row"><span>Business investment <small>(per year, illustrative)</small></span><b data-cy-out="invest"></b></div></div><span class="cy-trade" data-cy-trade></span></div><p class="cy-link">Higher interest rates make borrowing dearer for households and firms; higher taxes on income and profits leave people less to spend and businesses less retained profit to invest.</p></div></div></div><p class="fig-note">Economies grow, boom, fall into recession and sometimes slump before growing again. Pick a stage to see what usually happens to businesses.</p>`;

    const body = root.querySelector('.fig-body');
    const c = body.querySelector('canvas'), readBig = body.querySelector('[data-cy-big]'), readDesc = body.querySelector('[data-cy-desc]'), readBiz = body.querySelector('[data-cy-biz]'), moveEl = body.querySelector('[data-cy-move]'), tradeEl = body.querySelector('[data-cy-trade]');
    let cvBox = cv(c, 300);
    const sh = { u: ST[S.st][3] };

    function draw(dt) {
      const C = dark() ? C_NIGHT : C_DAY;
      const { g, w, h } = cvBox;
      const res = calc(S), targetU = res.uTarget, effKey = res.stageKey;
      const u = ease(sh, 'u', targetU, dt), P = plot(g, C, w, h, 'Time', 'Real GDP'), at = x => P.Y(0.25 + x * 0.35);
      ln(g, P, 0, 0.25, 1, 0.6, C.ink3, 1.6, [6, 5]); txt(g, C, 'Trend growth', P.X(0.17), at(0.17) + 13, C.ink3, 12, 'left', 600);
      g.save(); g.strokeStyle = C.g; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i <= 120; i++) { const v = i / 120; i ? g.lineTo(P.X(v), P.Y(gdp(v))) : g.moveTo(P.X(v), P.Y(gdp(v))); } g.stroke(); g.restore();
      [0.21, 0.4, 0.61].forEach(b => ln(g, P, b, 0, b, 0.97, C.line, 1, [3, 5]));
      ORDER.forEach(k => { const s = ST[k]; txt(g, C, s[0], P.X(s[3] === 0.12 ? 0.105 : s[3]), P.Y(0.92), k === effKey ? C.ink : C.ink3, 12, 'center', k === effKey ? 700 : 500); });
      dot(g, P, u, gdp(u), C);
    }

    const L = loop(c, dt => draw(dt), addKill);

    function ui() {
      const res = calc(S), baseS = ST[S.st], effS = ST[res.stageKey], shifted = Math.abs(res.shift) > 1e-9;
      /* Highlight the stage actually being shown (after the interest/tax levers shift the cycle position). */
      body.querySelectorAll('[data-seg="st"] button').forEach(b => b.classList.toggle('is-on', b.dataset.v === res.stageKey));
      body.querySelectorAll('input[data-k]').forEach(i => {
        const k = i.dataset.k; if (+i.value !== S[k]) i.value = S[k];
        const o = body.querySelector(`[data-out="${k}"]`);
        if (o) o.textContent = fmtRate(S[k]);
        i.setAttribute('aria-valuetext', fmtRate(S[k]));
      });
      readBig.textContent = effS[0];
      readDesc.textContent = effS[1];
      readBiz.innerHTML = `<b>Businesses:</b> ${effS[2]}`;
      if (shifted) {
        moveEl.hidden = false;
        if (res.stageKey !== S.st) {
          const cause = S.rate !== DEF.rate && S.tax !== DEF.tax ? 'interest rates and taxes' : S.rate !== DEF.rate ? 'interest rates' : 'taxes';
          const how = res.shift < 0 ? `pulled back by higher ${cause}` : `lifted by lower ${cause}`;
          moveEl.textContent = `Cycle position: ${baseS[0]} → ${effS[0]} (${how})`;
        } else {
          moveEl.textContent = res.shift > 0 ? 'Lower borrowing costs and taxes are boosting spending and investment.' : 'Higher borrowing costs and taxes are holding spending and investment back.';
        }
      } else moveEl.hidden = true;

      body.querySelector('[data-cy-out="borrow"]').textContent = money(res.borrowCost);
      body.querySelector('[data-cy-out="spend"]').textContent = money(res.consumerSpending);
      body.querySelector('[data-cy-out="invest"]').textContent = money(res.businessInvestment);

      if (res.shift < -0.01) tradeEl.textContent = 'Raising interest and tax rates cools demand to control inflation, but slows growth and can push the economy into recession.';
      else if (res.shift > 0.01) tradeEl.textContent = 'Cutting interest and tax rates boosts spending and jobs, but too much demand can push prices and inflation up.';
      else tradeEl.textContent = 'Lower interest and tax rates can boost spending and investment, but too much demand can overheat the economy into a boom.';

      L.poke();
    }

    body.addEventListener('input', e => {
      const k = e.target.dataset && e.target.dataset.k; if (!k || (k !== 'rate' && k !== 'tax')) return;
      S[k] = +e.target.value; ui();
    });
    body.addEventListener('click', e => {
      if (e.target.closest('[data-cy-reset]')) { Object.assign(S, DEF); ui(); return; }
      const b = e.target.closest('[data-seg="st"] button'); if (!b || !ST[b.dataset.v]) return;
      S.st = b.dataset.v; ui();
    });

    if (typeof MutationObserver !== 'undefined') {
      const mo = new MutationObserver(() => { draw(0); });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
      if (typeof addKill === 'function') addKill(() => mo.disconnect());
      else body.addEventListener('DOMNodeRemoved', () => mo.disconnect(), { once: true });
    }

    ui();
    draw(1);
  }

  if (typeof window !== 'undefined') window.BizCycleLevers = { mount, calc };
})();
