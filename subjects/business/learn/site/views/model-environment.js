/* EcBiz Business — environmental costs and business responses (lesson 6.3).
 *
 * One live model: drag the production level, switch business responses on and off, and choose an
 * environmental-law option. Paired bars compare private costs (paid by the firm) with external costs
 * (borne by society). The numbers are illustrative only — they are labelled as such on the canvas —
 * and the read-out explains each state using the lesson's own points. Registered through
 * Models.register() so Models.clear() and the ResizeObserver redraw treat it like every other model.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Chart palette, same values as models.js: picked at draw time because theme-shop.js applies
     html.dark after this script has been parsed. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

  function cv(canvas, h) {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h };
  }
  function txt(g, s, x, y, col, px = 13, al = 'left', w = 500) { g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function bar(g, x, y0, y1, w, col, a = 1, r = 6) {
    const top = Math.min(y0, y1), hh = Math.abs(y1 - y0); if (hh < 0.5) return;
    g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath();
    g.roundRect ? g.roundRect(x - w / 2, top, w, Math.max(1, hh), r) : g.rect(x - w / 2, top, w, hh);
    g.fill(); g.restore();
  }

  /* Illustrative responses: [key, label, upfront cost per unit of production, long-run saving per unit,
     share cut from external costs]. All figures are made up to show the trade-off. */
  const RESP = [
    ['renew', 'Renewable energy', 0.20, 0.06, 0.30],
    ['waste', 'Reduce waste', 0.10, 0.03, 0.18],
    ['recycle', 'Reuse &amp; recycle', 0.10, 0.02, 0.15],
    ['pack', 'Eco-friendly packaging', 0.09, 0, 0.12],
    ['audit', 'Audit suppliers', 0.07, 0, 0.15]
  ];

  /* Only what the shared .fig CSS does not already cover: compact On/Off rows and the two read-out
     colours (with Midnight overrides so both themes stay legible). */
  const CSS = `
.env-grp { margin: 2px 0 -4px; font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--ink-3, #4f6759); }
.env-tog { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-width: 0; }
.env-tog .cf-flab { min-width: 0; }
.env-tog .seg { flex: 0 0 auto; }
.env-tog .seg button { height: 28px; padding: 0 12px; font-size: 13px; }
.env-law { display: grid; gap: 4px; min-width: 0; }
.env-law .seg { display: flex; flex-wrap: wrap; }
.read .big.env-num { font-size: 30px; }
.read .big.env-p { color: #2f7a55; }
.read .big.env-e { color: #b8672f; }
html.dark .read .big.env-p { color: #6fc394; }
html.dark .read .big.env-e { color: #e59a63; }`;
  if (!document.getElementById('bm-environment-css')) {
    const st = document.createElement('style'); st.id = 'bm-environment-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  window.Models.register('environment', 'Environmental costs and business responses', function (root) {
    let uid = 0;
    const id = p => `bm-env${++uid}-${p}`;
    const slider = (label, min, max, step, val, key) => { const i = id(key); return `<label for="${i}"><span>${label} <b data-out="${key}"></b></span><input id="${i}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`; };
    const tog = (key, label) => { const lid = id('l-' + key); return `<div class="env-tog"><span class="cf-flab" id="${lid}">${label}</span><div class="seg" role="group" aria-labelledby="${lid}" data-seg="${key}"><button type="button" data-v="0" class="is-on">Off</button><button type="button" data-v="1">On</button></div></div>`; };

    /* Default state is the lesson's practice case: no responses and no law, so untreated dye goes into
       the river and the external cost is borne by residents while the firm pays nothing for that damage. */
    const S = { prod: 60, renew: 0, waste: 0, recycle: 0, pack: 0, audit: 0, law: 'none' };

    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>Environmental costs and business responses</h3><span class="live-dot">Live</span></div>
      <div class="fig-body"><div class="fig-split">
        <canvas aria-label="Illustrative paired bars comparing private costs paid by the firm with external costs borne by society." role="img"></canvas>
        <div class="ctl">
          ${slider('Production level', 0, 100, 5, S.prod, 'prod')}
          <p class="env-grp">Business responses</p>
          ${tog('renew', 'Renewable energy')}
          ${tog('waste', 'Reduce waste')}
          ${tog('recycle', 'Reuse &amp; recycle')}
          ${tog('pack', 'Eco-friendly packaging')}
          ${tog('audit', 'Audit suppliers')}
          <div class="env-law"><span class="cf-flab" id="${id('law')}">Environmental law</span><div class="seg" role="group" aria-labelledby="${id('law')}" data-seg="law"><button type="button" data-v="none" class="is-on">None</button><button type="button" data-v="fines">Fines</button><button type="button" data-v="compliance">Compliance costs</button></div></div>
          <div class="read"></div>
        </div>
      </div></div>
      <p class="fig-note">Illustrative figures only. Private costs are paid by the firm (including fixed costs such as rent, which remain even at zero output); external costs are borne by society. In the lesson’s case, untreated dye discharged into a river harms local residents while the business pays nothing for that damage — an external cost. Environmental law can impose fines or compliance costs, internalising the cost, with benefits of cleaner outcomes and a level playing field.</p>`;

    const body = root.querySelector('.fig-body'), c = body.querySelector('canvas'), read = body.querySelector('.read'), rail = body.querySelector('.ctl');
    /* Beside the chart the control rail is tall, so the chart grows to fill its column; stacked on a
       phone it keeps its own height. */
    const ch = (body.clientWidth || 0) > 700 ? Math.max(340, Math.min(480, rail.offsetHeight - 64)) : 300;
    const { g, w, h } = cv(c, ch);

    const out = (k, val) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = val; };
    const K = x => '£' + Math.round(x) + 'k';
    /* Illustrative fixed costs (rent, equipment): paid by the firm even when output is 0%. */
    const FIXED = 12;

    function calc() {
      const p = S.prod, varP = 0.60 * p, baseE = 0.55 * p;
      let fP = 1, fE = 1, save = 0; const on = [];
      RESP.forEach(([key, , up, sv, cut]) => { if (S[key]) { fP += up - sv; fE *= (1 - cut); save += sv; on.push(key); } });
      const pvBase = FIXED + varP * fP, before = baseE * fE;
      let ex = before, lawCost = 0;
      if (S.law === 'fines') lawCost = 0.45 * before;
      else if (S.law === 'compliance') { lawCost = 0.28 * p; ex = before * 0.55; }
      return { p, baseE, pvBase, ex, lawCost, pv: pvBase + lawCost, saveAmt: varP * save, on, count: on.length };
    }

    function draw() {
      const P = dark() ? C_NIGHT : C_DAY;
      const { g, w, h } = cv(c, ch);
      const v = calc(), small = w < 460;
      const pad = { l: small ? 44 : 50, r: small ? 10 : 18, t: 36, b: 50 };
      const base = h - pad.b, top = pad.t, MAX = 150;
      const Y = val => base - cl(val, 0, MAX) / MAX * (base - top);
      const X = u => pad.l + u * (w - pad.l - pad.r);
      g.clearRect(0, 0, w, h);

      [0, 30, 60, 90, 120, 150].forEach(t => {
        const y = Y(t);
        g.save(); g.strokeStyle = t === 0 ? P.ink2 : P.line; g.lineWidth = t === 0 ? 1.5 : 1;
        g.beginPath(); g.moveTo(pad.l, y); g.lineTo(w - pad.r, y); g.stroke(); g.restore();
        txt(g, t === 0 ? '£0' : '£' + t + 'k', pad.l - 5, y, P.ink3, small ? 10 : 11, 'right', 500);
      });
      txt(g, 'Cost (£k)', pad.l, 15, P.ink3, small ? 10.5 : 11.5, 'left', 600);
      txt(g, 'Illustrative figures', w - pad.r, 15, P.ink3, small ? 10.5 : 11.5, 'right', 600);

      const bw = Math.min(small ? 60 : 92, (w - pad.l - pad.r) * 0.27);
      const cx1 = X(0.27), cx2 = X(0.73);

      /* Faint outline: external cost before any response or law, so the fall is visible. */
      if (v.baseE > v.ex + 0.5) {
        g.save(); g.globalAlpha = 0.14; g.fillStyle = P.p;
        g.beginPath(); g.rect(cx2 - bw * 0.58, Y(v.baseE), bw * 1.16, base - Y(v.baseE)); g.fill(); g.restore();
        g.save(); g.strokeStyle = P.ink3; g.lineWidth = 1.2; g.setLineDash([4, 4]);
        g.beginPath(); g.moveTo(cx2 - bw * 0.58, Y(v.baseE)); g.lineTo(cx2 + bw * 0.58, Y(v.baseE)); g.stroke(); g.restore();
        txt(g, 'without action', cx2, Y(v.baseE) - 11, P.ink3, small ? 9.5 : 10.5, 'center', 600);
      }

      /* Private costs bar: operating and response cost in green, law cost stacked on top. */
      bar(g, cx1, base, Y(v.pvBase), bw, P.g, 0.92, 5);
      if (v.lawCost > 0.5) {
        bar(g, cx1, Y(v.pvBase), Y(v.pv), bw, S.law === 'fines' ? P.red : P.lav, 0.95, 5);
        if (Y(v.pvBase) - Y(v.pv) >= 15) txt(g, S.law === 'fines' ? 'fine' : 'compliance', cx1, (Y(v.pvBase) + Y(v.pv)) / 2, P.on, small ? 9.5 : 10.5, 'center', 700);
      }
      /* External costs bar. */
      bar(g, cx2, base, Y(v.ex), bw, P.p, 0.92, 5);

      txt(g, K(v.pv), cx1, Math.max(26, Y(v.pv) - 12), P.ink, small ? 12.5 : 14, 'center', 700);
      txt(g, K(v.ex), cx2, Math.max(26, Y(v.ex) - 12), P.ink, small ? 12.5 : 14, 'center', 700);

      txt(g, 'Private costs', cx1, base + (small ? 16 : 18), P.ink, small ? 11 : 12.5, 'center', 700);
      txt(g, 'paid by the firm', cx1, base + (small ? 29 : 33), P.ink2, small ? 10 : 11, 'center', 500);
      txt(g, 'External costs', cx2, base + (small ? 16 : 18), P.ink, small ? 11 : 12.5, 'center', 700);
      txt(g, 'borne by society', cx2, base + (small ? 29 : 33), P.ink2, small ? 10 : 11, 'center', 500);
    }

    function ui() {
      out('prod', S.prod + '%');
      /* One rule for every group, read from S on every render: the selected option is the one the model
         is using, so buttons cannot disagree with the bars or the read-out. */
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', String(b.dataset.v) === String(val)));
      });
      const v = calc();
      let eqn, say, rep = '';
      if (v.p === 0) {
        eqn = `Fixed costs ${K(FIXED)} still paid at zero output · no variable production costs or pollution`;
        say = `At zero production the factory is idle and causes no pollution, so external costs are ${K(0)}. It still pays fixed costs of ${K(FIXED)} (such as rent and equipment) — fixed costs do not vanish when output falls to zero. Raise production to see variable private costs and external costs grow.`;
      } else {
        eqn = S.law === 'fines' ? `Private ${K(v.pvBase)} + fine ${K(v.lawCost)} = ${K(v.pv)} · External still ${K(v.ex)}`
          : S.law === 'compliance' ? `Private ${K(v.pvBase)} + compliance ${K(v.lawCost)} = ${K(v.pv)} · External ${K(v.ex)}`
          : `Private ${K(v.pv)} paid by the firm · External ${K(v.ex)} borne by society`;
        if (S.law === 'fines') say = 'Fines internalise the external cost: the firm now pays for some of the damage it causes, so private costs rise. Pollution — and the external cost borne by society — continues unless the firm changes how it produces.';
        else if (S.law === 'compliance') say = 'Compliance costs (clean-up equipment, monitoring, permits) raise the firm’s private costs, but external costs fall: cleaner outcomes. Because every firm must meet the same rules, there is a level playing field.';
        else if (v.count === 0) say = 'Untreated dye into a river: residents lose clean water and the factory pays nothing. This is an external cost borne by society — the damage is not part of the firm’s private costs. Turn on a response or use environmental law to see the cost change.';
        else say = 'Business responses raise private costs (upfront investment), but they cut external costs and protect reputation, meet customer expectations and can reduce long-run costs through energy efficiency.';
        const names = v.on.map(k => RESP.find(r => r[0] === k)[1]).join(', ');
        rep = `<span><b>Responses on:</b> ${v.count ? names : 'none'}</span><span><b>Reputation:</b> ${v.count === 0 ? 'at risk — no action taken to protect it' : v.count < 3 ? 'better protected — some action taken' : 'well protected — action taken to meet customer expectations'}${v.saveAmt > 0.5 ? `. <b>Long-run saving:</b> ${K(v.saveAmt)} a year from energy efficiency and less waste (illustrative).` : '.'}</span>`;
      }
      read.innerHTML = `<span>Private costs (paid by the firm)</span><span class="big env-num env-p">${K(v.pv)}</span><span>External costs (borne by society)</span><span class="big env-num env-e">${K(v.ex)}</span><span class="eqn">${eqn}</span><span>${say}</span>${rep}`;
      draw();
    }

    /* Listeners sit on .fig-body, which Models.mount's redraw replaces, so they never stack up; the
       data-k / data-seg conventions are the ones the redraw replays. */
    body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const grp = b.parentElement, raw = b.dataset.v;
      S[grp.dataset.seg] = isNaN(+raw) ? raw : +raw;
      ui();
    });

    ui();
  }, ['l6-3']);
})();
