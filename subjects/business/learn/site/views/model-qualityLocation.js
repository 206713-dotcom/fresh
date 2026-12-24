/* EcBiz Business — Quality and location decisions, for lesson 4.4 (Quality & location decisions).
 *
 * One live figure with two views. Quality compares quality control (inspect output at the end, reject
 * defects) with quality assurance (checks at every stage, worker responsibility). Location compares the
 * factors a manufacturer weighs with those a service business weighs, using illustrative importance bars
 * and a trade-off note. Every fact comes from lesson 4.4; the bars are illustrative and labelled so.
 * Registered through Models.register() so Models.mount() sizes, restores and tears it down like every model.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Same chart palette as models.js: Midnight (html.dark) paints on a dark canvas, so the inks are light and
     the fills are lifted a step. Picked at draw time so a theme change is picked up on the next redraw. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };

  /* ---------- canvas helpers, matching models.js ---------- */
  function cv(canvas, h) {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h); return { g, w, h };
  }
  function txt(g, s, x, y, col, px, al, w) {
    g.fillStyle = col; g.font = `${w || 500} ${Math.max(12, px)}px Jost, system-ui, sans-serif`;
    g.textAlign = al || 'left'; g.textBaseline = 'middle'; g.fillText(s, x, y);
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
  function box(g, x, y, w, h, fill, stroke, lw, r, alpha) {
    g.save(); if (alpha != null) g.globalAlpha = alpha;
    rr(g, x, y, w, h, r == null ? 9 : r); if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1.5; g.stroke(); }
    g.restore();
  }
  function pill(g, s, xRight, yMid, col, px) {
    g.save(); g.font = `600 ${Math.max(12, px)}px Jost, system-ui, sans-serif`;
    const tw = g.measureText(s).width + 16, x = xRight - tw, y = yMid - 10;
    g.globalAlpha = 0.16; g.fillStyle = col; rr(g, x, y, tw, 20, 10); g.fill();
    g.globalAlpha = 1; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x + tw / 2, yMid + 0.5);
    g.restore();
  }
  function arrow(g, x1, y1, x2, y2, col, lw) {
    g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw || 2; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    const a = Math.atan2(y2 - y1, x2 - x1), hl = 5.5;
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.55), y2 - hl * Math.sin(a - 0.55)); g.lineTo(x2 - hl * Math.cos(a + 0.55), y2 - hl * Math.sin(a + 0.55)); g.closePath(); g.fill();
    g.restore();
  }
  function polyArrow(g, pts, col, lw) {
    g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw || 2; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); pts.forEach((p, i) => { i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.stroke();
    const n = pts.length, a = Math.atan2(pts[n - 1][1] - pts[n - 2][1], pts[n - 1][0] - pts[n - 2][0]), hl = 5.5, x = pts[n - 1][0], y = pts[n - 1][1];
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - hl * Math.cos(a - 0.55), y - hl * Math.sin(a - 0.55)); g.lineTo(x - hl * Math.cos(a + 0.55), y - hl * Math.sin(a + 0.55)); g.closePath(); g.fill();
    g.restore();
  }
  function check(g, cx, cy, r, col, on) {
    g.save(); g.fillStyle = col; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = on; g.lineWidth = Math.max(1.6, r * 0.32); g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(cx - r * 0.45, cy + r * 0.02); g.lineTo(cx - r * 0.12, cy + r * 0.36); g.lineTo(cx + r * 0.48, cy - r * 0.34); g.stroke();
    g.restore();
  }
  function cross(g, cx, cy, r, col, on) {
    g.save(); g.fillStyle = col; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = on; g.lineWidth = Math.max(1.6, r * 0.32); g.lineCap = 'round';
    const k = r * 0.38; g.beginPath(); g.moveTo(cx - k, cy - k); g.lineTo(cx + k, cy + k); g.moveTo(cx + k, cy - k); g.lineTo(cx - k, cy + k); g.stroke();
    g.restore();
  }
  /* Draw wrapped text; returns the number of lines drawn. */
  function wrap(g, s, x, y, maxW, lh, col, px, weight) {
    g.save(); g.font = `${weight || 500} ${Math.max(12, px)}px Jost, system-ui, sans-serif`;
    const words = s.split(' '), lines = []; let cur = '';
    words.forEach(wd => { const t = cur ? cur + ' ' + wd : wd; if (cur && g.measureText(t).width > maxW) { lines.push(cur); cur = wd; } else cur = t; });
    if (cur) lines.push(cur); g.restore();
    lines.forEach((ln, i) => txt(g, ln, x, y + i * lh, col, px, 'left', weight || 500));
    return lines.length;
  }

  /* ---------- lesson 4.4 content ---------- */
  /* Location factors by business type. val is an illustrative 1–5 importance (not a figure from the lesson);
     read and trade paraphrase only the factors named in lesson 4.4 and its trade-off exam tip. */
  const FACTORS = {
    mfr: {
      name: 'Manufacturer',
      list: [
        { id: 'raw', label: 'Raw materials', short: 'Raw materials', val: 5,
          read: 'Manufacturers weigh <b>proximity to raw materials</b>: a site close to its inputs can cut the cost of moving them.',
          trade: 'A site close to raw materials can be far from customers — transport costs have to be weighed both ways.' },
        { id: 'trans', label: 'Transport', short: 'Transport', val: 5,
          read: 'Good <b>transport</b> links matter for bringing inputs in and sending finished goods out.',
          trade: 'A cheap site with poor transport links can raise the cost of moving inputs and finished goods.' },
        { id: 'lab', label: 'Labour', short: 'Labour', val: 4,
          read: 'Manufacturers need enough <b>labour</b>, with the right skills, available near the site.',
          trade: 'Cheap land where suitable labour is scarce can raise recruitment and training costs.' },
        { id: 'power', label: 'Power and land', short: 'Power & land', val: 4,
          read: 'Manufacturers weigh the supply of <b>power</b> and the cost and space of <b>land</b>.',
          trade: 'Cheap land with an unreliable power supply can disrupt production.' },
        { id: 'comp', label: 'Competitors', short: 'Competitors', val: 3,
          read: 'Manufacturers weigh the location of <b>competitors</b>.',
          trade: 'An area with many rivals is crowded; an isolated site may attract few customers.' },
        { id: 'gov', label: 'Government grants/taxes', short: 'Grants & taxes', val: 3,
          read: '<b>Government grants</b> can lower the cost of a site, while <b>taxes</b> can raise it.',
          trade: 'A grant or low-tax area may still be far from customers and suppliers.' }
      ]
    },
    svc: {
      name: 'Service business',
      list: [
        { id: 'cust', label: 'Customers and footfall', short: 'Customers', val: 5,
          read: 'Service businesses focus on <b>customers</b> and <b>footfall</b> — the number of people passing the site.',
          trade: 'A cheap site far from customers raises transport costs and reduces convenience.' },
        { id: 'access', label: 'Accessibility', short: 'Accessibility', val: 5,
          read: 'Easy <b>accessibility</b> helps customers reach the service.',
          trade: 'A central, accessible site usually costs more than a cheaper site off the beaten track.' },
        { id: 'comp', label: 'Competition', short: 'Competition', val: 3,
          read: 'Service businesses weigh nearby <b>competition</b>.',
          trade: 'Nearby rivals may share the passing trade; a quiet site may mean fewer customers.' },
        { id: 'staff', label: 'Staff availability', short: 'Staff', val: 4,
          read: 'The service needs <b>staff</b> with the right skills available locally.',
          trade: 'A cheap site where suitable staff are hard to find can hurt the service.' },
        { id: 'tech', label: 'Technology', short: 'Technology', val: 4,
          read: 'Service businesses weigh <b>technology</b> links at the site.',
          trade: 'A site without good technology links may limit how the service reaches customers.' },
        { id: 'intl', label: 'International factors', short: 'International', val: 2,
          read: 'Locating internationally adds <b>exchange rates</b> and <b>legal differences</b> to the decision.',
          trade: 'Locating abroad adds exchange-rate risk and legal differences to the cost of the site.' }
      ]
    }
  };

  const QUALITY = {
    qc: {
      name: 'Quality control',
      tag: 'Inspect at the end',
      read: `<span>Approach</span><span class="big">Quality control</span>
        <span><b>How it works:</b> output is inspected at the end of production and defective items are rejected.</span>
        <span><b>Pros:</b> it catches defects before the output reaches customers.</span>
        <span><b>Cons:</b> defects are found only after the work is done, so rejected items become waste — it does not prevent defects.</span>
        <span><b>Effect:</b> waste from rejects; returns fall only for the defects the inspection catches.</span>`
    },
    qa: {
      name: 'Quality assurance',
      tag: 'Checks at every stage',
      read: `<span>Approach</span><span class="big">Quality assurance</span>
        <span><b>How it works:</b> quality is built into every stage through standards, training and worker responsibility.</span>
        <span><b>Pros:</b> it prevents defects from happening in the first place, so there is less waste.</span>
        <span><b>Cons:</b> it needs a supportive quality culture across the whole business.</span>
        <span><b>Effect:</b> fewer defects and returns; consistent quality builds reputation and can justify a higher price.</span>`
    }
  };
  const WHY = 'Quality means meeting customer expectations consistently: it builds reputation, encourages repeat purchase, reduces returns and can justify a higher price.';

  /* ---------- the four-stage production flow, quality view ---------- */
  function drawQuality(g, w, h, s) {
    const C = dark() ? C_NIGHT : C_DAY;
    const small = w < 480, pad = small ? 12 : 18, qc = s.approach === 'qc';
    const acc = qc ? C.p : C.g;
    txt(g, qc ? 'Quality control' : 'Quality assurance', pad, 20, C.ink, small ? 14 : 15.5, 'left', 700);
    pill(g, qc ? 'Inspect at the end' : 'Checks at every stage', w - pad, 20, acc, small ? 10 : 11);

    /* four stages */
    const gap = small ? 12 : 16, n = 4, bw = (w - 2 * pad - gap * (n - 1)) / n, y0 = 52, bh = small ? 56 : 62;
    const xs = [];
    for (let i = 0; i < n; i++) {
      const x = pad + i * (bw + gap), cx = x + bw / 2; xs.push({ x, cx });
      box(g, x, y0, bw, bh, qc ? C.blue : C.g, qc ? C.blue : C.g, 1.6, 9, 0.11);
      txt(g, 'Stage ' + (i + 1), cx, y0 + bh / 2 - 8, C.ink, small ? 10.5 : 12.5, 'center', 700);
      const sub = qc ? (i < 3 ? 'no check' : 'inspected') : 'worker checks';
      txt(g, sub, cx, y0 + bh / 2 + 9, qc && i < 3 ? C.ink3 : acc, small ? 8.8 : 10.5, 'center', 600);
      if (!qc) check(g, x + bw - 7, y0, small ? 6.5 : 7.5, C.g, C.on);
      if (i < n - 1) arrow(g, x + bw + 1.5, y0 + bh / 2, x + bw + gap - 1.5, y0 + bh / 2, C.ink3, 1.8);
    }

    const yG = y0 + bh + 18, gh = 46, yO = yG + gh + 22, oh = 44;
    const cx4 = xs[3].cx;

    if (qc) {
      /* elbow from the final stage to the inspection gate */
      polyArrow(g, [[cx4, y0 + bh + 1], [cx4, y0 + bh + 9], [w / 2, y0 + bh + 9], [w / 2, yG - 1]], C.p, 2);
      const gw = Math.min(220, w - 2 * pad), gx = (w - gw) / 2;
      box(g, gx, yG, gw, gh, C.p, C.p, 1.6, 10, 0.13);
      txt(g, 'Inspect output', w / 2, yG + 16, C.ink, small ? 11.5 : 12.5, 'center', 700);
      txt(g, 'after the final stage', w / 2, yG + 32, C.ink2, small ? 9.8 : 10.8, 'center', 500);
      /* two outcomes: passed or rejected as waste */
      const ow = (w - 2 * pad - 12) / 2, lx = pad, rx = pad + ow + 12, midY = yG + gh + 10;
      polyArrow(g, [[w / 2, yG + gh], [w / 2, midY], [lx + ow / 2, midY], [lx + ow / 2, yO - 1]], C.g, 2);
      polyArrow(g, [[w / 2, yG + gh], [w / 2, midY], [rx + ow / 2, midY], [rx + ow / 2, yO - 1]], C.red, 2);
      box(g, lx, yO, ow, oh, C.g, C.g, 1.6, 10, 0.13);
      check(g, lx + 18, yO + oh / 2, 8, C.g, C.on);
      txt(g, 'Passed', lx + 32, yO + oh / 2 - 7, C.ink, small ? 11.5 : 12.5, 'left', 700);
      txt(g, 'sold on', lx + 32, yO + oh / 2 + 8, C.ink2, small ? 9.8 : 10.5, 'left', 500);
      box(g, rx, yO, ow, oh, C.red, C.red, 1.6, 10, 0.13);
      cross(g, rx + 18, yO + oh / 2, 8, C.red, C.on);
      txt(g, 'Rejected', rx + 32, yO + oh / 2 - 7, C.ink, small ? 11.5 : 12.5, 'left', 700);
      txt(g, 'becomes waste', rx + 32, yO + oh / 2 + 8, C.red, small ? 9.8 : 10.5, 'left', 600);
      txt(g, 'Catches defects, but only after the work is done.', w / 2, h - 36, C.ink2, small ? 10.5 : 11.5, 'center', 500);
      txt(g, 'Rejects become waste — defects are not prevented.', w / 2, h - 20, C.ink2, small ? 10.5 : 11.5, 'center', 500);
    } else {
      /* arrow straight down into the quality band under all four stages */
      arrow(g, cx4, y0 + bh + 1, cx4, yG - 1, C.g, 2);
      box(g, pad, yG, w - 2 * pad, gh, C.g, C.g, 1.6, 10, 0.13);
      txt(g, 'Quality built into every stage', w / 2, yG + 16, C.ink, small ? 11.5 : 12.5, 'center', 700);
      txt(g, 'standards · training · worker responsibility', w / 2, yG + 32, C.ink2, small ? 9.4 : 10.8, 'center', 500);
      /* one centred outcome: defects prevented */
      const ow = Math.min(280, w - 2 * pad), ox = (w - ow) / 2;
      arrow(g, w / 2, yG + gh, w / 2, yO - 1, C.g, 2);
      box(g, ox, yO, ow, oh, C.g, C.g, 1.6, 10, 0.13);
      check(g, ox + 18, yO + oh / 2, 8, C.g, C.on);
      txt(g, 'Quality output', ox + 32, yO + oh / 2 - 7, C.ink, small ? 11.5 : 12.5, 'left', 700);
      txt(g, 'defects prevented early', ox + 32, yO + oh / 2 + 8, C.g, small ? 9.8 : 10.5, 'left', 600);
      if (small) { txt(g, 'Prevents defects by building quality in', w / 2, h - 36, C.ink2, 10.5, 'center', 500); txt(g, 'at every stage; needs a quality culture.', w / 2, h - 20, C.ink2, 10.5, 'center', 500); }
      else { txt(g, 'Prevents defects by building quality in at every stage.', w / 2, h - 36, C.ink2, 11.5, 'center', 500); txt(g, 'Needs a supportive quality culture across the business.', w / 2, h - 20, C.ink2, 11.5, 'center', 500); }
    }
  }

  /* ---------- illustrative importance bars, location view ---------- */
  function drawLocation(g, w, h, s) {
    const C = dark() ? C_NIGHT : C_DAY;
    const small = w < 480, pad = small ? 12 : 18, biz = FACTORS[s.biz], list = biz.list;
    txt(g, 'Factor importance', pad, 18, C.ink, small ? 14 : 15.5, 'left', 700);
    txt(g, biz.name + ' · Illustrative figures', pad, 35, C.ink3, small ? 10.2 : 11.2, 'left', 500);

    const labelW = small ? 94 : 158, rowH = small ? 28 : 30, yR = 54;
    const barX0 = pad + labelW + 8, barX1 = w - pad - (small ? 32 : 36), trackW = barX1 - barX0;
    let cur = null;
    list.forEach((f, i) => {
      if (f.id === s.factor) cur = f;
      const sel = f.id === s.factor, cy = yR + i * rowH + rowH / 2 - 4;
      if (sel) box(g, pad - 5, cy - rowH / 2 + 1, w - 2 * pad + 10, rowH - 2, C.g, null, 0, 7, 0.08);
      txt(g, small ? f.short : f.label, pad, cy, sel ? C.ink : C.ink2, small ? 10.5 : 12, 'left', sel ? 700 : 500);
      box(g, barX0, cy - 6, trackW, 12, C.line, null, 0, 6);
      const fw = trackW * f.val / 5;
      box(g, barX0, cy - 6, Math.max(10, fw), 12, sel ? C.g : C.blue, null, 0, 6, sel ? 0.95 : 0.5);
      txt(g, f.val + '/5', w - pad, cy, sel ? C.g : C.ink3, small ? 10.5 : 11.5, 'right', sel ? 700 : 600);
    });

    /* trade-off note */
    const yT = yR + list.length * rowH + 4, th = h - yT - 10;
    box(g, pad, yT, w - 2 * pad, th, C.gold, C.gold, 1.4, 10, 0.10);
    txt(g, 'Location trade-off', pad + 12, yT + 15, C.gold, small ? 10.8 : 11.8, 'left', 700);
    if (cur) wrap(g, cur.trade, pad + 12, yT + 32, w - 2 * pad - 24, small ? 14 : 15, C.ink, small ? 10.6 : 11.8, 500);
  }

  /* ---------- the model ---------- */
  window.Models.register('qualityLocation', 'Quality and location decisions', function (root) {
    const S = { view: 'quality', approach: 'qc', biz: 'mfr', factor: 'raw' };
    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>Quality and location decisions</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="fig-split">
          <canvas role="img" aria-label="Live diagram: a four-stage production flow for quality, or illustrative importance bars for location factors."></canvas>
          <div class="ctl">
            <div class="cf-field"><span class="cf-flab" id="ql-view-lab">View</span>
              <div class="seg" role="group" aria-labelledby="ql-view-lab" data-seg="view">
                <button type="button" data-v="quality" class="is-on">Quality</button><button type="button" data-v="location">Location</button>
              </div></div>
            <div class="cf-field" data-only="quality"><span class="cf-flab" id="ql-ap-lab">Approach</span>
              <div class="seg" role="group" aria-labelledby="ql-ap-lab" data-seg="approach">
                <button type="button" data-v="qc" class="is-on">Quality control</button><button type="button" data-v="qa">Quality assurance</button>
              </div></div>
            <div class="cf-field" data-only="location"><span class="cf-flab" id="ql-bz-lab">Business</span>
              <div class="seg" role="group" aria-labelledby="ql-bz-lab" data-seg="biz">
                <button type="button" data-v="mfr" class="is-on">Manufacturer</button><button type="button" data-v="svc">Service</button>
              </div></div>
            <div class="cf-field" data-only="location" data-factor-field><span class="cf-flab" id="ql-fc-lab">Factor</span>
              <div class="seg" role="group" aria-labelledby="ql-fc-lab" data-seg="factor"></div>
            </div>
            <div class="read"></div>
          </div>
        </div>
      </div>
      <p class="fig-note">${WHY} Location is always a trade-off: a cheap site may be far from customers, raising transport costs and reducing convenience.</p>`;

    const body = root.querySelector('.fig-body'), c = body.querySelector('canvas'), read = body.querySelector('.read');
    const factorField = body.querySelector('[data-factor-field]'), factorSeg = factorField.querySelector('[data-seg="factor"]');

    /* The factor list depends on the business type: rebuild its buttons only when the type changes, and keep
       S.factor valid. models.js's click handler reads the clicked button before calling ui(), so replacing the
       buttons here is safe; Models.mount's redraw replay clicks biz first and then the factor, which exists. */
    function syncFactor() {
      const list = FACTORS[S.biz].list;
      if (!list.some(f => f.id === S.factor)) S.factor = list[0].id;
      if (factorSeg.dataset.biz === S.biz) return;
      factorSeg.dataset.biz = S.biz;
      factorSeg.innerHTML = list.map(f => `<button type="button" data-v="${f.id}" class="${f.id === S.factor ? 'is-on' : ''}">${f.label}</button>`).join('');
    }

    function ui() {
      /* visibility of the two views' controls */
      body.querySelectorAll('[data-only]').forEach(el => { el.hidden = el.dataset.only !== S.view; });
      syncFactor();
      /* one rule for every group, read from S: the selected pill is the option the model is using */
      body.querySelectorAll('[data-seg]').forEach(grp => {
        const val = S[grp.dataset.seg];
        [...grp.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', String(b.dataset.v) === String(val)));
      });
      if (S.view === 'quality') {
        read.innerHTML = QUALITY[S.approach].read + `<span style="font-size:13px">${WHY}</span>`;
      } else {
        const biz = FACTORS[S.biz], f = biz.list.find(x => x.id === S.factor) || biz.list[0];
        read.innerHTML = `<span>Location factor · ${biz.name}</span><span class="big">${biz.name}</span>
          <span><b>${f.label}:</b> ${f.read}</span>
          <span><b>Trade-off:</b> ${f.trade}</span>
          <span style="font-size:13px">Illustrative figures: the bars show only how much each factor tends to matter.</span>`;
      }
      /* redraw synchronously, picking the palette at draw time */
      if (S.view === 'quality') { const { g, w, h } = cv(c, 300); drawQuality(g, w, h, S); }
      else { const { g, w, h } = cv(c, 326); drawLocation(g, w, h, S); }
    }

    /* Listeners sit on .fig-body, which Models.mount's redraw replaces, so they cannot stack up. */
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const grp = b.parentElement, key = grp.dataset.seg;
      S[key] = b.dataset.v;
      if (key === 'biz') { const list = FACTORS[S.biz].list; if (!list.some(f => f.id === S.factor)) S.factor = list[0].id; }
      ui();
    });

    ui();
  }, ['l4-4']);
})();
