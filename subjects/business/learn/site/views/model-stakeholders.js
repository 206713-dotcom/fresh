/* EcBiz Business — Objectives and stakeholder conflicts (lesson 1.4).
 * Pick a business decision and move the size of the change: diverging bars show, illustratively, which
 * internal and external stakeholder groups gain and which lose, while the read-out names the conflict,
 * each side's objective and the trade-off. Registered through Models.register() (models.js). */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* The same chart palette as models.js, picked at draw time because theme-shop.js applies html.dark
     after this file is parsed. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  let C = dark() ? C_NIGHT : C_DAY;

  function cv(canvas, h) { const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600); canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h }; }
  function txt(g, s, x, y, col = C.ink, px = 13, al = 'left', w = 500) { g.fillStyle = col; g.font = `${w} ${px}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function hbar(g, x0, x1, y, th, col) { const l = Math.min(x0, x1), len = Math.abs(x1 - x0); if (len < 0.6) return; g.save(); g.fillStyle = col; g.beginPath(); if (g.roundRect) g.roundRect(l, y - th / 2, len, th, Math.min(4.5, len / 2)); else g.rect(l, y - th / 2, len, th); g.fill(); g.restore(); }
  const out = (body, k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };

  /* Internal stakeholders first, then external, matching lesson 1.4. The short names are used when the
     canvas is phone-width so nothing overlaps or clips. */
  const GROUPS = [
    { id: 'owners', name: 'Owners', short: 'Owners', type: 'internal' },
    { id: 'managers', name: 'Managers', short: 'Managers', type: 'internal' },
    { id: 'employees', name: 'Employees', short: 'Employees', type: 'internal' },
    { id: 'customers', name: 'Customers', short: 'Customers', type: 'external' },
    { id: 'suppliers', name: 'Suppliers', short: 'Suppliers', type: 'external' },
    { id: 'lenders', name: 'Lenders', short: 'Lenders', type: 'external' },
    { id: 'government', name: 'Government', short: 'Government', type: 'external' },
    { id: 'community', name: 'Local community', short: 'Community', type: 'external' }
  ];
  const SECTIONS = [['Internal stakeholders', 'internal'], ['External stakeholders', 'external']];

  /* Qualitative impacts at 100% change: positive = gains, negative = loses, 0 = neutral. They are
     illustrative only and are scaled by the slider, so at 0% every group is neutral. */
  const DECISIONS = {
    wages: {
      label: 'Raise wages', verb: 'raise wages', conflict: 'Employees vs owners',
      impact: { owners: -0.9, managers: -0.3, employees: 0.95, customers: -0.25, suppliers: 0, lenders: 0, government: 0.45, community: 0 },
      lines: [
        '<b>Employees</b> (internal) want higher pay and job security. A pay rise raises pay and may improve motivation — they gain.',
        '<b>Owners</b> (internal) want profit. Higher wage costs reduce profit — they lose.',
        '<b>Also affected:</b> government (external) wants tax revenue and gains as higher wages generate more tax; customers (external) want value and may lose if the higher costs are passed on in prices.'
      ],
      tradeoff: 'Raising wages may improve motivation but reduces profit.'
    },
    prices: {
      label: 'Cut prices', verb: 'cut prices', conflict: 'Customers vs owners',
      impact: { owners: -0.9, managers: -0.35, employees: -0.3, customers: 0.95, suppliers: 0, lenders: -0.2, government: 0, community: 0 },
      lines: [
        '<b>Customers</b> (external) want value. Lower prices attract customers — they gain.',
        '<b>Owners</b> (internal) want profit. Cutting prices squeezes margins — they lose.',
        '<b>Also affected:</b> managers (internal) want responsibility or bonuses, and employees (internal) want higher pay and job security; squeezed margins can put bonuses, pay and jobs under pressure. Lenders (external) want repayment and may lose if lower profit weakens it.'
      ],
      tradeoff: 'Cutting prices may attract customers but squeezes margins.'
    },
    automate: {
      label: 'Automate the factory', verb: 'automate the factory', conflict: 'Owners and managers vs employees and the local community',
      impact: { owners: 0.9, managers: 0.55, employees: -0.95, customers: 0.25, suppliers: 0, lenders: 0.3, government: 0, community: -0.85 },
      lines: [
        '<b>Owners</b> (internal) want profit and <b>managers</b> (internal) want responsibility or bonuses. Automation cuts unit costs — they gain.',
        '<b>Employees</b> (internal) want higher pay and job security. Automation makes workers redundant — they lose. In the lesson’s clothing factory, 40 workers are made redundant.',
        '<b>Local community</b> (external) wants minimal disruption. It is worried about unemployment — it loses.',
        '<b>Also affected:</b> customers (external) want value and may gain if lower unit costs feed through to prices; lenders (external) want repayment and gain from lower unit costs and stronger profit.'
      ],
      tradeoff: 'Automation cuts unit costs but makes workers redundant and worries the local community.'
    },
    factory: {
      label: 'Build a new factory', verb: 'build a new factory', conflict: 'Local community vs owners, managers, employees and suppliers',
      impact: { owners: 0.55, managers: 0.5, employees: 0.8, customers: 0.35, suppliers: 0.65, lenders: 0.35, government: 0.65, community: -0.85 },
      lines: [
        '<b>Owners</b> (internal) want profit and growth, and <b>managers</b> (internal) want responsibility or bonuses. A new factory expands the business — they gain, though building it is costly.',
        '<b>Employees</b> (internal) want higher pay and job security. A new factory creates jobs — they gain.',
        '<b>Local community</b> (external) wants minimal disruption. A factory may create jobs but causes pollution — the community loses.',
        '<b>Also affected:</b> suppliers (external) want reliable payment and gain from larger orders; government (external) wants tax revenue and gains; customers (external) want value and gain from greater supply. Lenders (external) want repayment and gain from a growing business.'
      ],
      tradeoff: 'A factory may create jobs but causes pollution.'
    }
  };

  window.Models.register('stakeholders', 'Objectives and stakeholder conflicts', function (root) {
    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>Objectives and stakeholder conflicts</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="fig-split">
          <canvas role="img" aria-label="Diverging bar chart of stakeholder gains and losses"></canvas>
          <div class="ctl">
            <div class="cf-field"><span class="cf-flab" id="bm-sk-decl">Decision</span>
              <div class="seg" role="group" aria-labelledby="bm-sk-decl" data-seg="dec">
                <button type="button" data-v="wages" class="is-on">Raise wages</button>
                <button type="button" data-v="prices">Cut prices</button>
                <button type="button" data-v="automate">Automate the factory</button>
                <button type="button" data-v="factory">Build a new factory</button>
              </div>
            </div>
            <label for="bm-sk-size"><span>Size of the change <b data-out="size"></b></span><input id="bm-sk-size" data-k="size" type="range" min="0" max="100" step="5" value="60"></label>
            <div class="read"></div>
          </div>
        </div>
      </div>
      <p class="fig-note">Common objectives are survival, profit, growth and a larger market share. Internal stakeholders work inside the business (owners, managers, employees); external stakeholders are outside it (customers, suppliers, lenders, government, local community). A decision that helps one group may hurt another. Bar lengths are illustrative only — they show who gains and who loses, not measured amounts.</p>`;

    const body = root.querySelector('.fig-body'), read = body.querySelector('.read'), c = body.querySelector('canvas');
    const S = { dec: 'wages', size: 60 };
    const H = 326;

    /* Diverging horizontal bars: zero in the middle of the plot, losses to the left in red, gains to the
       right in green, and a fixed status column so a long bar never collides with its label. */
    function draw() {
      const { g, w, h } = cv(c, H);
      C = dark() ? C_NIGHT : C_DAY;
      const small = w < 480;
      const leftW = small ? 88 : 134, statW = small ? 50 : 64;
      const plotL = leftW, plotR = w - statW - (small ? 2 : 8);
      const x0 = (plotL + plotR) / 2, half = (plotR - plotL) / 2;
      const rowH = small ? 27 : 28, hdrH = 17, gap = 6;
      const u = S.size / 100, D = DECISIONS[S.dec], imp = D.impact;
      const fs = small ? 10 : 11, statX = w - statW + (small ? 2 : 4);
      g.clearRect(0, 0, w, h);
      txt(g, 'Loses', plotL + half / 2, 12, C.ink3, fs, 'center', 600);
      txt(g, 'Gains', x0 + half / 2, 12, C.ink3, fs, 'center', 600);
      txt(g, 'Effect', statX, 12, C.ink3, fs, 'left', 600);
      let y = 26;
      SECTIONS.forEach(([title, type], si) => {
        if (si) y += gap;
        const hy = y + 8, label = title.toUpperCase();
        txt(g, label, 2, hy, C.ink3, small ? 10 : 10.5, 'left', 700);
        g.save(); g.font = `700 ${small ? 10 : 10.5}px Jost, system-ui, sans-serif`;
        const tw = g.measureText(label).width;
        g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(2 + tw + 8, hy); g.lineTo(plotR, hy); g.stroke(); g.restore();
        y += hdrH;
        GROUPS.forEach(gr => {
          if (gr.type !== type) return;
          const cy = y + rowH / 2, v = (imp[gr.id] || 0) * u, len = v * half;
          txt(g, small ? gr.short : gr.name, 2, cy, C.ink, small ? 11.5 : 13, 'left', 600);
          if (Math.abs(len) > 0.6) hbar(g, x0, x0 + len, cy, small ? 11 : 13, v > 0 ? C.g : C.red);
          else { g.save(); g.fillStyle = C.ink3; g.globalAlpha = 0.5; g.beginPath(); g.arc(x0, cy, 2.6, 0, Math.PI * 2); g.fill(); g.restore(); }
          const on = v > 0.0001, off = v < -0.0001;
          txt(g, on ? 'Gains' : off ? 'Loses' : 'Neutral', statX, cy, on ? C.g : off ? C.red : C.ink3, small ? 10.5 : 11.5, 'left', 600);
          y += rowH;
        });
      });
      const axisY = y + 10;
      g.save(); g.strokeStyle = C.ink3; g.globalAlpha = 0.35; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, 22); g.lineTo(x0, axisY); g.stroke(); g.restore();
      g.save(); g.strokeStyle = C.ink2; g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(plotL, axisY); g.lineTo(plotR, axisY);
      [plotL, x0, plotR].forEach(x => { g.moveTo(x, axisY - 4); g.lineTo(x, axisY + 4); }); g.stroke(); g.restore();
      txt(g, 'Loses', (plotL + x0) / 2, axisY + 13, C.ink2, fs, 'center', 600);
      txt(g, '0', x0, axisY + 13, C.ink2, fs, 'center', 600);
      txt(g, 'Gains', (x0 + plotR) / 2, axisY + 13, C.ink2, fs, 'center', 600);
    }

    function ui() {
      out(body, 'size', S.size + '%');
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', String(b.dataset.v) === String(val)));
      });
      const D = DECISIONS[S.dec], u = S.size / 100, gains = [], loses = [];
      GROUPS.forEach(gr => { const v = (D.impact[gr.id] || 0) * u; if (v > 0.0001) gains.push(gr.name); else if (v < -0.0001) loses.push(gr.name); });
      c.setAttribute('aria-label', S.size === 0
        ? `Diverging bar chart for ${D.label} at 0% change: every stakeholder is neutral.`
        : `Illustrative diverging bar chart for ${D.label} at ${S.size}% change. Gain: ${gains.join(', ')}. Lose: ${loses.join(', ')}.`);
      const strength = S.size < 35 ? 'a small change: the effects are muted' : S.size < 70 ? 'a moderate change: the gains and losses are clear' : 'a large change: the effects are at full strength';
      const illus = '<span style="font-size:12.5px;color:var(--ink-3)">Illustrative only: bar lengths are qualitative, not measured figures.</span>';
      if (S.size === 0) {
        read.innerHTML = `<span class="big">${D.label}</span>
          <span><b>Size of the change: 0%</b> — all stakeholders are neutral. No group gains and no group loses.</span>
          <span>Move the slider to see who gains and who loses when the business decides to ${D.verb}.</span>
          ${illus}`;
      } else {
        read.innerHTML = `<span class="big">${D.label}</span>
          <span><b>Conflict:</b> ${D.conflict}</span>
          <span><b>Size of the change:</b> ${S.size}% — ${strength}.</span>
          ${D.lines.map(l => `<span>${l}</span>`).join('')}
          <span><b>Trade-off:</b> ${D.tradeoff}</span>
          ${illus}`;
      }
      draw();
    }

    /* Listeners on .fig-body, the same data-k / data-seg conventions Models.mount's redraw restores. */
    body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const s = b.parentElement; [...s.children].forEach(x => x.classList.toggle('is-on', x === b));
      S[s.dataset.seg] = b.dataset.v; ui();
    });

    ui();
  }, ['l1-4']);
})();
