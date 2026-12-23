/* EcBiz Business — sources of finance chooser for lesson 5.1 (Business finance: needs & sources).
 *
 * Pick a finance need and a business type. The timeline places every source by its typical time period
 * (short-term on the left, long-term on the right), highlights the sources that match the chosen need and
 * shows which sources the chosen legal form can use (a sole trader cannot issue shares). The read panel gives
 * one-line suitability notes from the lesson. There is no score and no quiz: the model only explains fit.
 * Registered through Models.register() (models.js) and mounted like every other live model.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  let uid = 0;
  const id = p => `fs${++uid}-${p}`;
  const TAU = Math.PI * 2;
  const FONT = 'Jost, system-ui, sans-serif';

  /* Same chart palette as models.js: Midnight (html.dark) paints on a dark canvas, so the inks are light
     there; Daylight keeps the original values. Picked at draw time, because theme-shop.js applies html.dark
     after this file has been parsed. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  let C = dark() ? C_NIGHT : C_DAY;

  function cv(canvas, h) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function txt(g, s, x, y, col = C.ink, px = 13, al = 'left', w = 500) {
    g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y);
  }
  /* Rounded-rectangle path with a manual fallback for browsers without ctx.roundRect. */
  function rr(g, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    g.beginPath(); g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }

  /* ---------- the lesson's finance needs (lesson 5.1, concepts 1-2 and the practice scenario) ---------- */
  const NEEDS = {
    stock: {
      seg: 'Extra stock (3 months)', term: 'short', title: 'Extra stock for 3 months',
      why: 'Stock is a short-term need: the cash is tied up until the stock is sold.',
      scene: 'Lesson practice: a small sole trader needs £8,000 for extra stock before the holiday season. The stock will be sold within three months, and the owner wants flexibility to repay early.',
      ill: 'Illustrative figures: £8,000 of extra stock, sold within 3 months.',
      wrong: 'Long-term sources, such as a ten-year bank loan, are costly and unnecessary for stock that will be sold within three months.'
    },
    startup: {
      seg: 'Start-up capital', term: 'long', title: 'Start-up capital',
      why: 'Start-up capital is a long-term need: it is raised to set the business up and start trading.',
      ill: '',
      wrong: 'An overdraft funds a temporary cash gap; it is not suitable for long-term start-up capital.'
    },
    machine: {
      seg: 'New machine (10 years)', term: 'long', title: 'New machine for 10 years',
      why: 'Machinery is a long-term need: the machine will be used for years, so the finance must last as long.',
      ill: 'Illustrative figures: a new machine kept for 10 years.',
      wrong: 'An overdraft funds a temporary cash gap; it is not suitable for a ten-year machine.'
    },
    bills: {
      seg: 'Monthly bills', term: 'short', title: 'Monthly bills',
      why: 'Monthly bills are a short-term need: they must be paid in the near future.',
      ill: '',
      wrong: 'Long-term sources such as a ten-year bank loan or share capital are not needed for bills due now; the source should match the short time period.'
    }
  };

  /* ---------- the three legal forms the lesson asks you to consider ---------- */
  const TYPES = {
    sole: { seg: 'Sole trader', full: 'Sole trader', a: 'sole trader', line: 'cannot issue shares to the public, and may struggle to obtain a large unsecured loan.' },
    ltd: { seg: 'Private Ltd', full: 'Private limited company (Ltd)', a: 'private limited company (Ltd)', line: 'can issue shares to investors (not to the public).' },
    plc: { seg: 'Public Plc', full: 'Public limited company (Plc)', a: 'public limited company (Plc)', line: 'can sell shares to the public.' }
  };

  /* ---------- every source named in lesson 5.1, placed by its typical time period ----------
     kind: internal or external (concept 3 and 4). term: short or long (concept 2). avail: legal forms that
     can use it — only companies can issue share capital (concept 5 and the practice explanation). */
  const SOURCES = [
    { key: 'overdraft', name: 'Bank overdraft', chip: 'Bank overdraft', small: 'Overdraft', kind: 'external', term: 'short', avail: ['sole', 'ltd', 'plc'], note: 'short-term, flexible borrowing; suits a temporary cash gap and can be repaid early' },
    { key: 'trade', name: 'Trade credit', chip: 'Trade credit', kind: 'external', term: 'short', avail: ['sole', 'ltd', 'plc'], note: 'short-term credit from suppliers: buy goods now and pay later' },
    { key: 'working', name: 'Working capital', chip: 'Working capital', kind: 'internal', term: 'short', avail: ['sole', 'ltd', 'plc'], note: 'internal day-to-day funds already in the business; avoids interest, but using it can reduce liquidity' },
    { key: 'leasing', name: 'Leasing', chip: 'Leasing', kind: 'external', term: 'long', avail: ['sole', 'ltd', 'plc'], note: 'regular payments to use equipment without buying it; suits a machine used for years' },
    { key: 'hp', name: 'Hire purchase', chip: 'Hire purchase', kind: 'external', term: 'long', avail: ['sole', 'ltd', 'plc'], note: 'buy the asset now and pay in instalments over time' },
    { key: 'loan', name: 'Bank loan', chip: 'Bank loan', kind: 'external', term: 'long', avail: ['sole', 'ltd', 'plc'], note: 'long-term loan repaid with interest over an agreed period', soleNote: 'a small sole trader may struggle to obtain a large unsecured loan' },
    { key: 'owners', name: "Owners' investment", chip: "Owners' investment", kind: 'internal', term: 'long', avail: ['sole', 'ltd', 'plc'], note: 'internal money put in by the owners; avoids interest, but may be limited' },
    { key: 'retained', name: 'Retained profit', chip: 'Retained profit', kind: 'internal', term: 'long', avail: ['sole', 'ltd', 'plc'], note: 'internal profit kept in the business; avoids interest, but may be limited' },
    { key: 'assets', name: 'Sale of unwanted assets', chip: 'Sale of unwanted assets', small: 'Sale of assets', kind: 'internal', term: 'long', avail: ['sole', 'ltd', 'plc'], note: 'internal cash from selling assets the business no longer needs; avoids interest, but may be limited' },
    { key: 'vc', name: 'Venture capital', chip: 'Venture capital', kind: 'external', term: 'long', avail: ['sole', 'ltd', 'plc'], note: 'investors put in long-term money and expect a share of the profits' },
    { key: 'share', name: 'Share capital', chip: 'Share capital', kind: 'external', term: 'long', avail: ['ltd', 'plc'], noteLtd: 'a private limited company (Ltd) can issue shares to investors, but not to the public', notePlc: 'a public limited company (Plc) can sell shares to the public' },
    { key: 'crowd', name: 'Crowdfunding', chip: 'Crowdfunding', kind: 'external', term: 'long', avail: ['sole', 'ltd', 'plc'], note: 'raising small amounts from many people, usually through a website' },
    { key: 'grants', name: 'Grants', chip: 'Grants', kind: 'external', term: 'long', avail: ['sole', 'ltd', 'plc'], note: 'money from government or other organisations that does not have to be repaid' }
  ];

  const NOTE = (s, type) => s.key === 'share'
    ? (type === 'plc' ? s.notePlc : s.noteLtd)
    : (s.soleNote && type === 'sole' ? `${s.note}; ${s.soleNote}` : s.note);
  const STATE = (s, need, type) => !s.avail.includes(type) ? 'off' : (s.term === NEEDS[need].term ? 'fit' : 'wrong');
  const SEG = (items, on, key, label) => {
    const lid = id('l' + key);
    return `<div class="cf-field"><span class="cf-flab" id="${lid}">${label}</span><div class="seg" role="group" aria-labelledby="${lid}" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${String(v) === String(on) ? 'is-on' : ''}">${t}</button>`).join('')}</div></div>`;
  };

  window.Models.register('financeSources', 'Sources of finance chooser', function (root) {
    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>Sources of finance chooser</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="fig-split">
          <canvas role="img" aria-label="Timeline of sources of finance from short-term to long-term. Sources that fit the chosen need are highlighted; sources not available to the chosen business type are dashed."></canvas>
          <div class="ctl">
            ${SEG(Object.keys(NEEDS).map(k => [k, NEEDS[k].seg]), 'stock', 'need', 'Finance need')}
            ${SEG(Object.keys(TYPES).map(k => [k, TYPES[k].seg]), 'sole', 'type', 'Business type')}
            <div class="read" role="status" aria-live="polite"></div>
          </div>
        </div>
      </div>
      <p class="fig-note">Businesses need finance for start-up capital, expansion, replacing non-current assets, new technology and working capital. Match the source to the purpose and the time period: an overdraft funds a temporary cash gap; it is not suitable for a ten-year factory expansion.</p>`;

    const body = root.querySelector('.fig-body'), read = body.querySelector('.read'), c = body.querySelector('canvas'), rail = body.querySelector('.ctl');
    const S = { need: 'stock', type: 'sole' };
    const mctx = document.createElement('canvas').getContext('2d');

    /* ---------- the read panel: suitability notes, built from the lesson only ---------- */
    function readHTML() {
      const nd = NEEDS[S.need], ty = TYPES[S.type];
      const fits = SOURCES.filter(s => s.term === nd.term && s.avail.includes(S.type));
      const ins = fits.filter(s => s.kind === 'internal'), exs = fits.filter(s => s.kind === 'external');
      const rows = arr => arr.length ? arr.map(s => `• <b>${s.name}</b> — ${NOTE(s, S.type)}.`).join('<br>') : 'None of the internal sources fits this need.';
      let h = '';
      h += `<span>Finance need</span><span class="big">${nd.term === 'short' ? 'Short-term' : 'Long-term'}</span>`;
      h += `<span><b>${nd.title}.</b> ${nd.why}</span>`;
      if (nd.scene) h += `<span>${nd.scene}</span>`;
      if (nd.ill) h += `<span style="font-size:12.5px">${nd.ill}</span>`;
      h += `<span><b>Business:</b> ${ty.full} — ${ty.line}</span>`;
      h += `<span><b>Matching internal sources</b></span><span style="font-size:13px">${rows(ins)}</span>`;
      h += `<span><b>Matching external sources</b></span><span style="font-size:13px">${rows(exs)}</span>`;
      h += `<span><b>Wrong time period:</b> ${nd.wrong}</span>`;
      if (S.type === 'sole') h += '<span><b>Not available:</b> share capital — a sole trader cannot issue shares to the public.</span>';
      else if (nd.term === 'short') h += `<span><b>Share capital:</b> available to a ${ty.a}, but it is long-term, so it does not match this short-term need.</span>`;
      if (S.need === 'stock' && S.type === 'sole') h += '<span><b>Lesson practice:</b> the most suitable source is a <b>bank overdraft</b> — it matches the three-month stock cycle, can be repaid early and gives flexibility. A ten-year secured loan is costly and unnecessary.</span>';
      h += '<span style="font-size:12.5px"><b>Choosing a source — consider:</b> business size, legal form, amount, duration, existing loans, cost and purpose.</span>';
      return h;
    }

    /* ---------- timeline layout: measure every chip, pack it into lanes inside its time-period zone ---------- */
    const CHIP_FONT = px => `600 ${Math.max(12, px)}px ${FONT}`;
    function layout(w, minH) {
      const small = w < 480;
      const pad = small ? 12 : 16;
      const fpx = small ? 10.5 : 12, chipH = small ? 22 : 27, gapX = small ? 5 : 7, gapY = small ? 5 : 7, padX = small ? 8 : 11;
      const usable = w - 2 * pad, zg = small ? 5 : 9, xm = pad + usable * 0.4;
      const zones = [
        { term: 'short', x0: pad, x1: xm - zg / 2, lanes: [] },
        { term: 'long', x0: xm + zg / 2, x1: w - pad, lanes: [] }
      ];
      mctx.font = CHIP_FONT(fpx);
      let maxLanes = 0;
      zones.forEach(z => {
        const zw = z.x1 - z.x0;
        SOURCES.filter(s => s.term === z.term).forEach(s => {
          const st = STATE(s, S.need, S.type);
          const label = (st === 'off' ? '× ' : '') + (small && s.small ? s.small : s.chip);
          let px = fpx, tw = Math.ceil(mctx.measureText(label).width) + padX * 2;
          /* A chip is never wider than its zone: a long label on a very narrow canvas steps down a size. */
          if (tw > zw) {
            px = Math.max(8, fpx * (zw - 12) / (tw - padX * 2));
            mctx.font = CHIP_FONT(px); tw = Math.min(zw, Math.ceil(mctx.measureText(label).width) + 12); mctx.font = CHIP_FONT(fpx);
          }
          let ln = z.lanes.find(r => r.used + tw <= zw + 0.5);
          if (!ln) { ln = { used: 0, items: [] }; z.lanes.push(ln); }
          ln.items.push({ s, st, label, px, x: z.x0 + ln.used, w: tw });
          ln.used += tw + gapX;
        });
        maxLanes = Math.max(maxLanes, z.lanes.length);
      });
      const blockH = maxLanes * chipH + (maxLanes - 1) * gapY;
      const subY = small ? 31 : 33, chipsTop0 = small ? 44 : 48;
      /* Legend wraps into rows when the canvas is narrow. */
      const legFont = small ? 10 : 10.5;
      mctx.font = `500 ${Math.max(12, legFont)}px ${FONT}`;
      const sw = 18, sg = 5, ig = small ? 10 : 14;
      const legend = [
        { type: 'dot', col: C.g, text: 'Internal' },
        { type: 'dot', col: C.blue, text: 'External' },
        { type: 'pill', st: 'fit', text: 'Fits this need' },
        { type: 'pill', st: 'wrong', text: 'Wrong time period' },
        { type: 'pill', st: 'off', text: 'Not available' }
      ];
      let lx = 0, lrow = 0;
      legend.forEach(it => {
        const tw = sw + sg + Math.ceil(mctx.measureText(it.text).width);
        if (lx > 0 && lx + tw > usable) { lrow++; lx = 0; }
        it.x = pad + lx; it.row = lrow; lx += tw + ig;
      });
      const legendH = (lrow + 1) * 16;
      const naturalBottom = chipsTop0 + blockH;
      const h = Math.max(minH, naturalBottom + 12 + 20 + legendH + 8);
      const legendTop = h - 8 - legendH, axisY = legendTop - 20;
      const chipsTop = chipsTop0 + Math.max(0, (axisY - 12 - naturalBottom) / 2);
      return { small, pad, fpx, chipH, gapY, xm, zones, chipsTop, axisY, legend, legendTop, legFont, subY, h };
    }

    function drawChip(g, x, y, w, h, label, s, st, fpx) {
      const col = s.kind === 'internal' ? C.g : C.blue, r = h / 2;
      g.save();
      if (st === 'fit') {
        g.globalAlpha = 0.94; g.fillStyle = col; rr(g, x, y, w, h, r); g.fill();
        g.globalAlpha = 1; txt(g, label, x + w / 2, y + h / 2 + 0.5, C.on, fpx, 'center', 600);
      } else if (st === 'wrong') {
        g.globalAlpha = 0.10; g.fillStyle = col; rr(g, x, y, w, h, r); g.fill();
        g.globalAlpha = 0.40; g.strokeStyle = col; g.lineWidth = 1; rr(g, x, y, w, h, r); g.stroke();
        g.globalAlpha = 1; txt(g, label, x + w / 2, y + h / 2 + 0.5, C.ink3, fpx, 'center', 500);
      } else {
        g.globalAlpha = 0.62; g.strokeStyle = C.ink3; g.lineWidth = 1.2; g.setLineDash([3, 3]); rr(g, x, y, w, h, r); g.stroke();
        g.setLineDash([]); g.globalAlpha = 1; txt(g, label, x + w / 2, y + h / 2 + 0.5, C.ink3, fpx, 'center', 500);
      }
      g.restore();
    }

    function draw() {
      C = dark() ? C_NIGHT : C_DAY;
      const cw = Math.max(280, c.clientWidth || (c.parentElement && c.parentElement.clientWidth) || 600);
      /* On a wide screen the control rail is tall, so the chart grows to fill its column. */
      const minH = (body.clientWidth || 0) > 700 ? Math.max(250, Math.min(560, rail.offsetHeight - 64)) : 250;
      const L = layout(cw, minH);
      const { g, w, h } = cv(c, L.h);
      const nd = NEEDS[S.need];
      const { small, pad, fpx, chipH, gapY, xm, zones, chipsTop, axisY, legend, legendTop, legFont, subY } = L;
      g.clearRect(0, 0, w, h);

      /* Tint the time-period half that matches this need, and mark it on the axis. */
      const active = zones.find(z => z.term === nd.term);
      g.save(); g.globalAlpha = 0.07; g.fillStyle = C.g;
      rr(g, active.x0 - 4, 5, active.x1 - active.x0 + 8, axisY - 11, 12); g.fill(); g.restore();
      g.save(); g.strokeStyle = C.ink3; g.globalAlpha = 0.35; g.lineWidth = 1; g.setLineDash([3, 4]);
      g.beginPath(); g.moveTo(xm, 10); g.lineTo(xm, axisY); g.stroke(); g.restore();

      /* Zone headers and their typical needs. */
      const hpx = small ? 11 : 12.5, spx = small ? 9.5 : 10.5;
      g.font = `700 ${Math.max(12, hpx)}px ${FONT}`;
      const shortW = g.measureText('SHORT-TERM').width, longW = g.measureText('LONG-TERM').width;
      const zs = zones[0], zl = zones[1], onS = nd.term === 'short';
      txt(g, 'SHORT-TERM', zs.x0, 16, onS ? C.ink : C.ink2, hpx, 'left', 700);
      txt(g, 'LONG-TERM', zl.x1, 16, onS ? C.ink2 : C.ink, hpx, 'right', 700);
      /* The "this need" tag is dropped if the zone is too narrow for it; the tint and gold axis still mark the half. */
      const tpx = small ? 9.5 : 10.5;
      g.font = `700 ${Math.max(12, tpx)}px ${FONT}`;
      if (onS) { const tg = small ? '● need' : '• this need'; if (zs.x0 + shortW + 7 + g.measureText(tg).width <= zs.x1) txt(g, tg, zs.x0 + shortW + 7, 16, C.gold, tpx, 'left', 700); }
      else { const tg = small ? 'need ●' : 'this need •'; if (zl.x1 - longW - 7 - g.measureText(tg).width >= zl.x0) txt(g, tg, zl.x1 - longW - 7, 16, C.gold, tpx, 'right', 700); }
      txt(g, small ? 'stock · bills' : 'stock · monthly bills', zs.x0, subY, C.ink3, spx, 'left', 500);
      const subFull = 'machinery · buildings · major expansion', subShort = 'machinery · buildings';
      g.font = `500 ${Math.max(12, spx)}px ${FONT}`;
      txt(g, !small && g.measureText(subFull).width <= zl.x1 - zl.x0 ? subFull : subShort, zl.x1, subY, C.ink3, spx, 'right', 500);

      /* Source chips, packed into lanes inside their zone. */
      zones.forEach(z => z.lanes.forEach((ln, li) => ln.items.forEach(it => {
        drawChip(g, it.x, chipsTop + li * (chipH + gapY), it.w, chipH, it.label, it.s, it.st, it.px);
      })));

      /* The time axis: short-term on the left, long-term on the right. */
      g.save(); g.strokeStyle = C.ink3; g.lineWidth = 1.8; g.lineCap = 'round';
      g.beginPath(); g.moveTo(pad, axisY); g.lineTo(w - pad - 2, axisY); g.stroke();
      g.strokeStyle = C.gold; g.lineWidth = 3.2;
      g.beginPath(); g.moveTo(active.x0 + 2, axisY); g.lineTo(active.x1 - 2, axisY); g.stroke();
      g.fillStyle = C.ink3; g.beginPath(); g.moveTo(w - pad + 5, axisY); g.lineTo(w - pad - 4, axisY - 4); g.lineTo(w - pad - 4, axisY + 4); g.closePath(); g.fill();
      g.restore();
      txt(g, 'Typical time period of finance', w / 2, axisY + 11, C.ink3, small ? 9.5 : 10, 'center', 500);

      /* Legend. */
      legend.forEach(it => {
        const cy = legendTop + it.row * 16 + 8, x = it.x;
        g.save();
        if (it.type === 'dot') { g.fillStyle = it.col; g.beginPath(); g.arc(x + 6, cy, 4.2, 0, TAU); g.fill(); }
        else if (it.st === 'fit') { g.globalAlpha = 0.94; g.fillStyle = C.g; rr(g, x, cy - 6, 18, 12, 6); g.fill(); }
        else if (it.st === 'wrong') {
          g.globalAlpha = 0.10; g.fillStyle = C.g; rr(g, x, cy - 6, 18, 12, 6); g.fill();
          g.globalAlpha = 0.45; g.strokeStyle = C.g; g.lineWidth = 1; rr(g, x, cy - 6, 18, 12, 6); g.stroke();
        } else { g.globalAlpha = 0.65; g.strokeStyle = C.ink3; g.lineWidth = 1.2; g.setLineDash([3, 3]); rr(g, x, cy - 6, 18, 12, 6); g.stroke(); }
        g.restore();
        txt(g, it.text, x + 23, cy + 0.5, C.ink2, legFont, 'left', 500);
      });
    }

    function ui() {
      body.querySelectorAll('[data-seg]').forEach(grp => {
        const val = S[grp.dataset.seg];
        [...grp.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', b.dataset.v === String(val)));
      });
      read.innerHTML = readHTML();
      draw();
    }

    /* The listeners sit on .fig-body, which models.js's redraw replaces, so they cannot stack up. */
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const grp = b.parentElement;
      S[grp.dataset.seg] = b.dataset.v;
      ui();
    });

    ui();
  }, ['l5-1']);
})();
