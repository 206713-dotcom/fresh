/* EcBiz Business — Automation and sustainable production (lesson 4.2).
 *
 * One live model. Drag the automation level to see the illustrative effects on the business and on
 * employees, and switch four sustainable-production measures on and off to see the illustrative
 * trade-off between upfront investment and long-run saving and reputation. All figures are made up
 * to show the lesson's points and are labelled "Illustrative figures" on the canvas. Registered
 * through Models.register() so Models.clear() and the ResizeObserver redraw treat it like every
 * other model.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Chart palette, same values as models.js: picked at draw time because theme-shop.js applies
     html.dark after this script has been parsed. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  let C = dark() ? C_NIGHT : C_DAY;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const f0 = x => Math.round(x).toLocaleString('en-GB');
  const segOn = (value, state) => String(value) === String(state);
  let uid = 0;
  const id = p => `bmt${++uid}-${p}`;

  function cv(canvas, h) {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h };
  }
  const slider = (label, min, max, step, val, key) => { const i = id(key); return `<label for="${i}"><span>${label} <b data-out="${key}"></b></span><input id="${i}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`; };
  const out = (body, k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };
  function txt(g, s, x, y, col = C.ink, px = 13, al = 'left', w = 500) { g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function tw(g, s, px, wt = 600) { g.save(); g.font = `${wt} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; const m = g.measureText(s).width; g.restore(); return m; }
  /* A value label that may sit over a line: the canvas colour behind the glyphs keeps it readable. */
  function txtOn(g, s, x, y, col, px, al = 'center', w = 700) { g.save(); g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.lineWidth = 3.4; g.lineJoin = 'round'; g.strokeStyle = C.surface; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
  function dot(g, x, y, col, r = 4.5) { g.save(); g.globalAlpha = 0.16; g.fillStyle = col; g.beginPath(); g.arc(x, y, r * 2.3, 0, Math.PI * 2); g.fill(); g.restore(); g.fillStyle = C.surface; g.beginPath(); g.arc(x, y, r + 2, 0, Math.PI * 2); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
  function bar(g, x, y0, y1, w, col, a = 1, r = 6) { const top = Math.min(y0, y1), hh = Math.abs(y1 - y0); g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, top, w, Math.max(1, hh), r) : g.rect(x - w / 2, top, w, hh); g.fill(); g.restore(); }

  /* Only what the shared .fig CSS does not already cover: compact On/Off rows for the four
     sustainability measures. Everything uses the shared CSS variables, so Midnight comes for free. */
  const CSS = `
.tech-tog { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-width: 0; }
.tech-tog .cf-flab { min-width: 0; }
.tech-tog .seg { flex: 0 0 auto; }
.tech-tog .seg button { height: 28px; padding: 0 12px; font-size: 13px; }`;
  if (!document.getElementById('bm-technology-css')) {
    const st = document.createElement('style'); st.id = 'bm-technology-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  /* Illustrative curves and bars (0–100 index), shaped to show the lesson's points: automation raises
     output per worker and cuts unit cost, while training need and downtime risk rise; each
     sustainability measure adds to upfront investment, long-run saving and reputation. */
  const outV = a => 40 + 60 * Math.pow(a, 0.85);
  const costV = a => 55 + 45 * Math.pow(1 - a, 1.2);
  const trainV = a => 10 + 80 * Math.pow(a, 1.1);
  const downV = a => 8 + 78 * Math.pow(a, 1.25);
  /* [key, label, upfront investment, long-run saving, reputation] — made-up weights. */
  const MEASURES = [
    ['ren', 'Renewable energy', 26, 22, 16],
    ['waste', 'Reduce waste', 16, 22, 16],
    ['reuse', 'Reuse &amp; recycle', 14, 16, 16],
    ['pack', 'Eco-friendly packaging', 22, 12, 26]
  ];
  const sustVals = st => {
    let up = 12, save = 6, rep = 8;
    MEASURES.forEach(m => { if (st[m[0]]) { up += m[2]; save += m[3]; rep += m[4]; } });
    return [up, save, rep];
  };

  window.Models.register('technology', 'Automation and sustainable production', function (root) {
    const S = { auto: 40, ren: 0, waste: 0, reuse: 0, pack: 0 };
    const tog = (key, label) => { const lid = id('l' + key); return `<div class="cf-field tech-tog"><span class="cf-flab" id="${lid}">${label}</span><div class="seg" role="group" aria-labelledby="${lid}" data-seg="${key}"><button type="button" data-v="1" class="${segOn(1, S[key]) ? 'is-on' : ''}">On</button><button type="button" data-v="0" class="${segOn(0, S[key]) ? 'is-on' : ''}">Off</button></div></div>`; };

    /* The same frame every model builds: head, body, note. */
    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>Automation and sustainable production</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="fig-split">
          <canvas role="img" aria-label="Illustrative charts. Top: as automation rises, output per worker rises and unit cost falls. Middle: training need and downtime risk rise with automation. Bottom: upfront investment, long-run saving and reputation bars grow as sustainable production measures are switched on."></canvas>
          <div class="ctl">
            ${slider('Automation level', 0, 100, 5, S.auto, 'auto')}
            ${MEASURES.map(m => tog(m[0], m[1])).join('')}
            <div class="read"></div>
          </div>
        </div>
      </div>
      <p class="fig-note">Automation uses machinery with minimal human intervention; CAM uses computers to control machines; 3D printing builds products layer by layer from digital designs. In services, contactless payments, self-check-in and online booking improve speed and convenience but depend on reliable systems and can reduce personal service. All chart figures are illustrative indices, not real data. <b>Exam tip:</b> separate the effects on costs and output from the effects on jobs and skills.</p>`;

    const body = root.querySelector('.fig-body'), read = body.querySelector('.read'), c = body.querySelector('canvas');

    const BUS = [
      'labour-intensive, so output per worker is low and unit costs are high (illustrative).',
      'machinery and CAM are taking on more tasks, raising productivity and consistency and helping to cut unit costs; training needs are growing.',
      'high automation raises productivity and consistency and cuts unit costs (illustrative), but the business must manage expensive training and downtime risk.'
    ];
    const EMP = [
      'most work is still done by people, so few new skills are needed.',
      'roles change as computers control machines, so staff need training.',
      'some workers may be displaced while others need retraining; job insecurity and disruption during installation can affect staff.'
    ];
    const SUS_SAY = [
      'Switch a measure on to see the illustrative trade-off: sustainability can cut long-run costs, satisfy customers and regulations and build reputation, but may require upfront investment and higher material prices.',
      'The illustrative bars show upfront investment rising with long-run saving and reputation as measures are added.',
      'The illustrative bars show upfront investment rising with long-run saving and reputation as measures are added.',
      'The illustrative bars show upfront investment rising with long-run saving and reputation as measures are added.',
      'All four measures are on: illustrative upfront investment is at its highest, alongside long-run saving and reputation.'
    ];

    function ui() {
      C = dark() ? C_NIGHT : C_DAY;
      out(body, 'auto', S.auto + '%');
      /* One rule for every group, read from S on every render, so a pill cannot disagree with the chart. */
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', segOn(b.dataset.v, val)));
      });
      const u = S.auto / 100, lvl = u < 0.34 ? 0 : u < 0.67 ? 1 : 2;
      const onNames = MEASURES.filter(m => S[m[0]]).map(m => m[1].replace(/&amp;/g, '&'));
      const n = onNames.length;
      read.innerHTML = `<span>Automation level</span>
        <span class="big">${S.auto}%</span>
        <span><b>Effects on the business:</b> ${BUS[lvl]}</span>
        <span><b>Effects on employees:</b> ${EMP[lvl]}</span>
        <span><b>Sustainable production: ${n} of 4 measures on</b>${n ? ' — ' + onNames.join(', ') : ' — none'}</span>
        <span>${SUS_SAY[n]}</span>
        <span><b>Reasons:</b> cut long-run costs; satisfy customers and regulations; build reputation.</span>
        <span><b>Drawbacks:</b> may require upfront investment and higher material prices.</span>`;
      draw();
    }

    function draw() {
      C = dark() ? C_NIGHT : C_DAY;
      const H = 500, { g, w, h } = cv(c, H), small = w < 480, u = S.auto / 100;
      g.clearRect(0, 0, w, h);

      /* ---- effects of automation: output per worker and unit cost lines ---- */
      const P = { l: small ? 34 : 42, r: 20, t: 46, b: 226 };
      const X = a => P.l + a * (w - P.l - P.r);
      const Y = v => P.b - cl(v, 0, 100) * (P.b - P.t) / 100;
      txt(g, 'Effects of automation', 14, 15, C.ink, small ? 12.5 : 13.5, 'left', 700);
      txt(g, 'Illustrative figures', w - 14, 15, C.ink3, small ? 10 : 11, 'right', 500);

      const lf = small ? 10.5 : 11.5, l1 = 'Output per worker', l2 = 'Unit cost';
      let lx = 14;
      g.save(); g.strokeStyle = C.g; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(lx, 33); g.lineTo(lx + 14, 33); g.stroke(); g.restore();
      txt(g, l1, lx + 19, 33, C.ink2, lf, 'left', 600);
      lx += 19 + tw(g, l1, lf, 600) + 14;
      g.save(); g.strokeStyle = C.p; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(lx, 33); g.lineTo(lx + 14, 33); g.stroke(); g.restore();
      txt(g, l2, lx + 19, 33, C.ink2, lf, 'left', 600);

      g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath();
      [25, 50, 75, 100].forEach(v => { g.moveTo(X(0), Y(v)); g.lineTo(X(1), Y(v)); });
      [25, 50, 75].forEach(a => { g.moveTo(X(a / 100), Y(0)); g.lineTo(X(a / 100), Y(100)); });
      g.stroke(); g.restore();
      g.save(); g.strokeStyle = C.ink2; g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(X(0), Y(100)); g.lineTo(X(0), Y(0)); g.lineTo(X(1) + 3, Y(0)); g.stroke(); g.restore();
      [0, 50, 100].forEach(v => txt(g, String(v), X(0) - 6, Y(v), C.ink3, small ? 9.5 : 10.5, 'right'));
      (small ? [0, 50, 100] : [0, 25, 50, 75, 100]).forEach(a => txt(g, a + '%', X(a / 100), P.b + 12, C.ink3, small ? 9.5 : 10.5, 'center'));
      txt(g, 'Automation level', P.l + (w - P.l - P.r) / 2, P.b + 26, C.ink2, small ? 10 : 10.5, 'center', 600);

      const curve = (fn, col) => { g.save(); g.strokeStyle = col; g.lineWidth = 3; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 100; i++) { const a = i / 100; i ? g.lineTo(X(a), Y(fn(a))) : g.moveTo(X(a), Y(fn(a))); } g.stroke(); g.restore(); };
      curve(outV, C.g); curve(costV, C.p);

      g.save(); g.strokeStyle = C.ink3; g.lineWidth = 1.2; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(u), Y(0)); g.lineTo(X(u), Y(100)); g.stroke(); g.restore();
      const xo = X(u), yo = Y(outV(u)), yc = Y(costV(u));
      dot(g, xo, yo, C.g); dot(g, xo, yc, C.p);
      const al = u < 0.14 ? 'left' : u > 0.86 ? 'right' : 'center';
      const lx2 = u < 0.14 ? xo + 8 : u > 0.86 ? xo - 8 : xo;
      txtOn(g, 'Output ' + f0(outV(u)), lx2, cl(yo + (yo <= yc ? -13 : 13), P.t + 8, P.b - 8), C.g, small ? 10 : 11, al);
      txtOn(g, 'Cost ' + f0(costV(u)), lx2, cl(yc + (yo <= yc ? 13 : -13), P.t + 8, P.b - 8), C.p, small ? 10 : 11, al);

      /* ---- training need and downtime risk rise with automation ---- */
      txt(g, small ? 'At this level' : 'At this automation level', 14, 276, C.ink, small ? 12.5 : 13.5, 'left', 700);
      txt(g, 'Illustrative figures', w - 14, 276, C.ink3, small ? 10 : 11, 'right', 500);
      const labelW = small ? 88 : 110, bx0 = 14 + labelW, bxMax = Math.max(60, w - 14 - 28 - bx0);
      const hbar = (label, val, y, col) => {
        txt(g, label, 14, y + 7, C.ink2, small ? 10.5 : 11.5, 'left', 600);
        bar(g, bx0 + bxMax / 2, y, y + 14, bxMax, C.line, 1, 7);
        const fw = Math.max(4, bxMax * cl(val, 0, 100) / 100);
        bar(g, bx0 + fw / 2, y, y + 14, fw, col, 0.95, 7);
        txt(g, String(Math.round(val)), bx0 + fw + 6, y + 7, col, small ? 10.5 : 11.5, 'left', 700);
      };
      hbar('Training need', trainV(u), 292, C.lav);
      hbar('Downtime risk', downV(u), 314, C.red);

      /* ---- sustainable production: upfront investment, long-run saving, reputation ---- */
      g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(14, 340); g.lineTo(w - 14, 340); g.stroke(); g.restore();
      txt(g, small ? 'Sustainable measures' : 'Sustainable production measures', 14, 356, C.ink, small ? 12.5 : 13.5, 'left', 700);
      txt(g, 'Illustrative figures', w - 14, 356, C.ink3, small ? 10 : 11, 'right', 500);
      const vals = sustVals(S), cols = [C.p, C.g, C.lav];
      const names = small ? [['Upfront', 'investment'], ['Long-run', 'saving'], ['Reputation']] : [['Upfront investment'], ['Long-run saving'], ['Reputation']];
      const base = 456, topY = 398, colW = (w - 28) / 3;
      g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(14, base); g.lineTo(w - 14, base); g.stroke(); g.restore();
      vals.forEach((v, i) => {
        const cx = 14 + colW * (i + 0.5), bw = Math.min(small ? 46 : 68, colW * 0.46);
        const bh = Math.max(2, cl(v, 0, 100) / 100 * (base - topY));
        bar(g, cx, base, topY, bw, C.line, 1, 6);
        bar(g, cx, base, base - bh, bw, cols[i], 0.92, 6);
        txt(g, String(v), cx, base - bh - 10, cols[i], small ? 11 : 12, 'center', 700);
        names[i].forEach((line, j) => txt(g, line, cx, base + 14 + j * 12, C.ink2, small ? 10.5 : 11.5, 'center', 600));
      });
    }

    /* The same data-k / data-seg conventions models.js redraw restores. Listeners sit on .fig-body,
       which the redraw replaces, so they cannot stack up. */
    body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const grp = b.parentElement; [...grp.children].forEach(x => x.classList.toggle('is-on', x === b));
      S[grp.dataset.seg] = +b.dataset.v; ui();
    });
    ui();
  }, ['l4-2']);
})();
